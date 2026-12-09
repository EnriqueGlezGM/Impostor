(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const g of document.querySelectorAll('link[rel="modulepreload"]'))y(g);new MutationObserver(g=>{for(const S of g)if(S.type==="childList")for(const w of S.addedNodes)w.tagName==="LINK"&&w.rel==="modulepreload"&&y(w)}).observe(document,{childList:!0,subtree:!0});function s(g){const S={};return g.integrity&&(S.integrity=g.integrity),g.referrerPolicy&&(S.referrerPolicy=g.referrerPolicy),g.crossOrigin==="use-credentials"?S.credentials="include":g.crossOrigin==="anonymous"?S.credentials="omit":S.credentials="same-origin",S}function y(g){if(g.ep)return;g.ep=!0;const S=s(g);fetch(g.href,S)}})();function nf(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var Gl={exports:{}},Wr={},Ql={exports:{}},ve={};var Fu;function tf(){if(Fu)return ve;Fu=1;var l=Symbol.for("react.element"),c=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),S=Symbol.for("react.provider"),w=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),E=Symbol.for("react.memo"),I=Symbol.for("react.lazy"),_=Symbol.iterator;function O(m){return m===null||typeof m!="object"?null:(m=_&&m[_]||m["@@iterator"],typeof m=="function"?m:null)}var re={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ee=Object.assign,te={};function X(m,T,pe){this.props=m,this.context=T,this.refs=te,this.updater=pe||re}X.prototype.isReactComponent={},X.prototype.setState=function(m,T){if(typeof m!="object"&&typeof m!="function"&&m!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,m,T,"setState")},X.prototype.forceUpdate=function(m){this.updater.enqueueForceUpdate(this,m,"forceUpdate")};function ie(){}ie.prototype=X.prototype;function K(m,T,pe){this.props=m,this.context=T,this.refs=te,this.updater=pe||re}var Z=K.prototype=new ie;Z.constructor=K,ee(Z,X.prototype),Z.isPureReactComponent=!0;var ne=Array.isArray,oe=Object.prototype.hasOwnProperty,fe={current:null},ge={key:!0,ref:!0,__self:!0,__source:!0};function we(m,T,pe){var ce,he={},me=null,Ee=null;if(T!=null)for(ce in T.ref!==void 0&&(Ee=T.ref),T.key!==void 0&&(me=""+T.key),T)oe.call(T,ce)&&!ge.hasOwnProperty(ce)&&(he[ce]=T[ce]);var Se=arguments.length-2;if(Se===1)he.children=pe;else if(1<Se){for(var Ne=Array(Se),Ve=0;Ve<Se;Ve++)Ne[Ve]=arguments[Ve+2];he.children=Ne}if(m&&m.defaultProps)for(ce in Se=m.defaultProps,Se)he[ce]===void 0&&(he[ce]=Se[ce]);return{$$typeof:l,type:m,key:me,ref:Ee,props:he,_owner:fe.current}}function A(m,T){return{$$typeof:l,type:m.type,key:T,ref:m.ref,props:m.props,_owner:m._owner}}function W(m){return typeof m=="object"&&m!==null&&m.$$typeof===l}function R(m){var T={"=":"=0",":":"=2"};return"$"+m.replace(/[=:]/g,function(pe){return T[pe]})}var F=/\/+/g;function Q(m,T){return typeof m=="object"&&m!==null&&m.key!=null?R(""+m.key):T.toString(36)}function Ce(m,T,pe,ce,he){var me=typeof m;(me==="undefined"||me==="boolean")&&(m=null);var Ee=!1;if(m===null)Ee=!0;else switch(me){case"string":case"number":Ee=!0;break;case"object":switch(m.$$typeof){case l:case c:Ee=!0}}if(Ee)return Ee=m,he=he(Ee),m=ce===""?"."+Q(Ee,0):ce,ne(he)?(pe="",m!=null&&(pe=m.replace(F,"$&/")+"/"),Ce(he,T,pe,"",function(Ve){return Ve})):he!=null&&(W(he)&&(he=A(he,pe+(!he.key||Ee&&Ee.key===he.key?"":(""+he.key).replace(F,"$&/")+"/")+m)),T.push(he)),1;if(Ee=0,ce=ce===""?".":ce+":",ne(m))for(var Se=0;Se<m.length;Se++){me=m[Se];var Ne=ce+Q(me,Se);Ee+=Ce(me,T,pe,Ne,he)}else if(Ne=O(m),typeof Ne=="function")for(m=Ne.call(m),Se=0;!(me=m.next()).done;)me=me.value,Ne=ce+Q(me,Se++),Ee+=Ce(me,T,pe,Ne,he);else if(me==="object")throw T=String(m),Error("Objects are not valid as a React child (found: "+(T==="[object Object]"?"object with keys {"+Object.keys(m).join(", ")+"}":T)+"). If you meant to render a collection of children, use an array instead.");return Ee}function ye(m,T,pe){if(m==null)return m;var ce=[],he=0;return Ce(m,ce,"","",function(me){return T.call(pe,me,he++)}),ce}function ke(m){if(m._status===-1){var T=m._result;T=T(),T.then(function(pe){(m._status===0||m._status===-1)&&(m._status=1,m._result=pe)},function(pe){(m._status===0||m._status===-1)&&(m._status=2,m._result=pe)}),m._status===-1&&(m._status=0,m._result=T)}if(m._status===1)return m._result.default;throw m._result}var ue={current:null},D={transition:null},$={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:D,ReactCurrentOwner:fe};function B(){throw Error("act(...) is not supported in production builds of React.")}return ve.Children={map:ye,forEach:function(m,T,pe){ye(m,function(){T.apply(this,arguments)},pe)},count:function(m){var T=0;return ye(m,function(){T++}),T},toArray:function(m){return ye(m,function(T){return T})||[]},only:function(m){if(!W(m))throw Error("React.Children.only expected to receive a single React element child.");return m}},ve.Component=X,ve.Fragment=s,ve.Profiler=g,ve.PureComponent=K,ve.StrictMode=y,ve.Suspense=x,ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$,ve.act=B,ve.cloneElement=function(m,T,pe){if(m==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+m+".");var ce=ee({},m.props),he=m.key,me=m.ref,Ee=m._owner;if(T!=null){if(T.ref!==void 0&&(me=T.ref,Ee=fe.current),T.key!==void 0&&(he=""+T.key),m.type&&m.type.defaultProps)var Se=m.type.defaultProps;for(Ne in T)oe.call(T,Ne)&&!ge.hasOwnProperty(Ne)&&(ce[Ne]=T[Ne]===void 0&&Se!==void 0?Se[Ne]:T[Ne])}var Ne=arguments.length-2;if(Ne===1)ce.children=pe;else if(1<Ne){Se=Array(Ne);for(var Ve=0;Ve<Ne;Ve++)Se[Ve]=arguments[Ve+2];ce.children=Se}return{$$typeof:l,type:m.type,key:he,ref:me,props:ce,_owner:Ee}},ve.createContext=function(m){return m={$$typeof:w,_currentValue:m,_currentValue2:m,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},m.Provider={$$typeof:S,_context:m},m.Consumer=m},ve.createElement=we,ve.createFactory=function(m){var T=we.bind(null,m);return T.type=m,T},ve.createRef=function(){return{current:null}},ve.forwardRef=function(m){return{$$typeof:j,render:m}},ve.isValidElement=W,ve.lazy=function(m){return{$$typeof:I,_payload:{_status:-1,_result:m},_init:ke}},ve.memo=function(m,T){return{$$typeof:E,type:m,compare:T===void 0?null:T}},ve.startTransition=function(m){var T=D.transition;D.transition={};try{m()}finally{D.transition=T}},ve.unstable_act=B,ve.useCallback=function(m,T){return ue.current.useCallback(m,T)},ve.useContext=function(m){return ue.current.useContext(m)},ve.useDebugValue=function(){},ve.useDeferredValue=function(m){return ue.current.useDeferredValue(m)},ve.useEffect=function(m,T){return ue.current.useEffect(m,T)},ve.useId=function(){return ue.current.useId()},ve.useImperativeHandle=function(m,T,pe){return ue.current.useImperativeHandle(m,T,pe)},ve.useInsertionEffect=function(m,T){return ue.current.useInsertionEffect(m,T)},ve.useLayoutEffect=function(m,T){return ue.current.useLayoutEffect(m,T)},ve.useMemo=function(m,T){return ue.current.useMemo(m,T)},ve.useReducer=function(m,T,pe){return ue.current.useReducer(m,T,pe)},ve.useRef=function(m){return ue.current.useRef(m)},ve.useState=function(m){return ue.current.useState(m)},ve.useSyncExternalStore=function(m,T,pe){return ue.current.useSyncExternalStore(m,T,pe)},ve.useTransition=function(){return ue.current.useTransition()},ve.version="18.3.1",ve}var Wu;function ns(){return Wu||(Wu=1,Ql.exports=tf()),Ql.exports}var Bu;function rf(){if(Bu)return Wr;Bu=1;var l=ns(),c=Symbol.for("react.element"),s=Symbol.for("react.fragment"),y=Object.prototype.hasOwnProperty,g=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,S={key:!0,ref:!0,__self:!0,__source:!0};function w(j,x,E){var I,_={},O=null,re=null;E!==void 0&&(O=""+E),x.key!==void 0&&(O=""+x.key),x.ref!==void 0&&(re=x.ref);for(I in x)y.call(x,I)&&!S.hasOwnProperty(I)&&(_[I]=x[I]);if(j&&j.defaultProps)for(I in x=j.defaultProps,x)_[I]===void 0&&(_[I]=x[I]);return{$$typeof:c,type:j,key:O,ref:re,props:_,_owner:g.current}}return Wr.Fragment=s,Wr.jsx=w,Wr.jsxs=w,Wr}var Uu;function of(){return Uu||(Uu=1,Gl.exports=rf()),Gl.exports}var i=of(),P=ns();const af=nf(P);var aa={},Yl={exports:{}},cn={},Kl={exports:{}},ql={};var Hu;function lf(){return Hu||(Hu=1,(function(l){function c(D,$){var B=D.length;D.push($);e:for(;0<B;){var m=B-1>>>1,T=D[m];if(0<g(T,$))D[m]=$,D[B]=T,B=m;else break e}}function s(D){return D.length===0?null:D[0]}function y(D){if(D.length===0)return null;var $=D[0],B=D.pop();if(B!==$){D[0]=B;e:for(var m=0,T=D.length,pe=T>>>1;m<pe;){var ce=2*(m+1)-1,he=D[ce],me=ce+1,Ee=D[me];if(0>g(he,B))me<T&&0>g(Ee,he)?(D[m]=Ee,D[me]=B,m=me):(D[m]=he,D[ce]=B,m=ce);else if(me<T&&0>g(Ee,B))D[m]=Ee,D[me]=B,m=me;else break e}}return $}function g(D,$){var B=D.sortIndex-$.sortIndex;return B!==0?B:D.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var S=performance;l.unstable_now=function(){return S.now()}}else{var w=Date,j=w.now();l.unstable_now=function(){return w.now()-j}}var x=[],E=[],I=1,_=null,O=3,re=!1,ee=!1,te=!1,X=typeof setTimeout=="function"?setTimeout:null,ie=typeof clearTimeout=="function"?clearTimeout:null,K=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Z(D){for(var $=s(E);$!==null;){if($.callback===null)y(E);else if($.startTime<=D)y(E),$.sortIndex=$.expirationTime,c(x,$);else break;$=s(E)}}function ne(D){if(te=!1,Z(D),!ee)if(s(x)!==null)ee=!0,ke(oe);else{var $=s(E);$!==null&&ue(ne,$.startTime-D)}}function oe(D,$){ee=!1,te&&(te=!1,ie(we),we=-1),re=!0;var B=O;try{for(Z($),_=s(x);_!==null&&(!(_.expirationTime>$)||D&&!R());){var m=_.callback;if(typeof m=="function"){_.callback=null,O=_.priorityLevel;var T=m(_.expirationTime<=$);$=l.unstable_now(),typeof T=="function"?_.callback=T:_===s(x)&&y(x),Z($)}else y(x);_=s(x)}if(_!==null)var pe=!0;else{var ce=s(E);ce!==null&&ue(ne,ce.startTime-$),pe=!1}return pe}finally{_=null,O=B,re=!1}}var fe=!1,ge=null,we=-1,A=5,W=-1;function R(){return!(l.unstable_now()-W<A)}function F(){if(ge!==null){var D=l.unstable_now();W=D;var $=!0;try{$=ge(!0,D)}finally{$?Q():(fe=!1,ge=null)}}else fe=!1}var Q;if(typeof K=="function")Q=function(){K(F)};else if(typeof MessageChannel<"u"){var Ce=new MessageChannel,ye=Ce.port2;Ce.port1.onmessage=F,Q=function(){ye.postMessage(null)}}else Q=function(){X(F,0)};function ke(D){ge=D,fe||(fe=!0,Q())}function ue(D,$){we=X(function(){D(l.unstable_now())},$)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(D){D.callback=null},l.unstable_continueExecution=function(){ee||re||(ee=!0,ke(oe))},l.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<D?Math.floor(1e3/D):5},l.unstable_getCurrentPriorityLevel=function(){return O},l.unstable_getFirstCallbackNode=function(){return s(x)},l.unstable_next=function(D){switch(O){case 1:case 2:case 3:var $=3;break;default:$=O}var B=O;O=$;try{return D()}finally{O=B}},l.unstable_pauseExecution=function(){},l.unstable_requestPaint=function(){},l.unstable_runWithPriority=function(D,$){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var B=O;O=D;try{return $()}finally{O=B}},l.unstable_scheduleCallback=function(D,$,B){var m=l.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?m+B:m):B=m,D){case 1:var T=-1;break;case 2:T=250;break;case 5:T=1073741823;break;case 4:T=1e4;break;default:T=5e3}return T=B+T,D={id:I++,callback:$,priorityLevel:D,startTime:B,expirationTime:T,sortIndex:-1},B>m?(D.sortIndex=B,c(E,D),s(x)===null&&D===s(E)&&(te?(ie(we),we=-1):te=!0,ue(ne,B-m))):(D.sortIndex=T,c(x,D),ee||re||(ee=!0,ke(oe))),D},l.unstable_shouldYield=R,l.unstable_wrapCallback=function(D){var $=O;return function(){var B=O;O=$;try{return D.apply(this,arguments)}finally{O=B}}}})(ql)),ql}var $u;function sf(){return $u||($u=1,Kl.exports=lf()),Kl.exports}var Gu;function uf(){if(Gu)return cn;Gu=1;var l=ns(),c=sf();function s(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var y=new Set,g={};function S(e,n){w(e,n),w(e+"Capture",n)}function w(e,n){for(g[e]=n,e=0;e<n.length;e++)y.add(n[e])}var j=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,E=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,I={},_={};function O(e){return x.call(_,e)?!0:x.call(I,e)?!1:E.test(e)?_[e]=!0:(I[e]=!0,!1)}function re(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ee(e,n,t,r){if(n===null||typeof n>"u"||re(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function te(e,n,t,r,o,a,u){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=a,this.removeEmptyString=u}var X={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){X[e]=new te(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];X[n]=new te(n,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){X[e]=new te(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){X[e]=new te(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){X[e]=new te(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){X[e]=new te(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){X[e]=new te(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){X[e]=new te(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){X[e]=new te(e,5,!1,e.toLowerCase(),null,!1,!1)});var ie=/[\-:]([a-z])/g;function K(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(ie,K);X[n]=new te(n,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(ie,K);X[n]=new te(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(ie,K);X[n]=new te(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){X[e]=new te(e,1,!1,e.toLowerCase(),null,!1,!1)}),X.xlinkHref=new te("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){X[e]=new te(e,1,!1,e.toLowerCase(),null,!0,!0)});function Z(e,n,t,r){var o=X.hasOwnProperty(n)?X[n]:null;(o!==null?o.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(ee(n,t,o,r)&&(t=null),r||o===null?O(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):o.mustUseProperty?e[o.propertyName]=t===null?o.type===3?!1:"":t:(n=o.attributeName,r=o.attributeNamespace,t===null?e.removeAttribute(n):(o=o.type,t=o===3||o===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var ne=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,oe=Symbol.for("react.element"),fe=Symbol.for("react.portal"),ge=Symbol.for("react.fragment"),we=Symbol.for("react.strict_mode"),A=Symbol.for("react.profiler"),W=Symbol.for("react.provider"),R=Symbol.for("react.context"),F=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),Ce=Symbol.for("react.suspense_list"),ye=Symbol.for("react.memo"),ke=Symbol.for("react.lazy"),ue=Symbol.for("react.offscreen"),D=Symbol.iterator;function $(e){return e===null||typeof e!="object"?null:(e=D&&e[D]||e["@@iterator"],typeof e=="function"?e:null)}var B=Object.assign,m;function T(e){if(m===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);m=n&&n[1]||""}return`
`+m+e}var pe=!1;function ce(e,n){if(!e||pe)return"";pe=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(C){var r=C}Reflect.construct(e,[],n)}else{try{n.call()}catch(C){r=C}e.call(n.prototype)}else{try{throw Error()}catch(C){r=C}e()}}catch(C){if(C&&r&&typeof C.stack=="string"){for(var o=C.stack.split(`
`),a=r.stack.split(`
`),u=o.length-1,d=a.length-1;1<=u&&0<=d&&o[u]!==a[d];)d--;for(;1<=u&&0<=d;u--,d--)if(o[u]!==a[d]){if(u!==1||d!==1)do if(u--,d--,0>d||o[u]!==a[d]){var p=`
`+o[u].replace(" at new "," at ");return e.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",e.displayName)),p}while(1<=u&&0<=d);break}}}finally{pe=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?T(e):""}function he(e){switch(e.tag){case 5:return T(e.type);case 16:return T("Lazy");case 13:return T("Suspense");case 19:return T("SuspenseList");case 0:case 2:case 15:return e=ce(e.type,!1),e;case 11:return e=ce(e.type.render,!1),e;case 1:return e=ce(e.type,!0),e;default:return""}}function me(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ge:return"Fragment";case fe:return"Portal";case A:return"Profiler";case we:return"StrictMode";case Q:return"Suspense";case Ce:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case R:return(e.displayName||"Context")+".Consumer";case W:return(e._context.displayName||"Context")+".Provider";case F:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ye:return n=e.displayName||null,n!==null?n:me(e.type)||"Memo";case ke:n=e._payload,e=e._init;try{return me(e(n))}catch{}}return null}function Ee(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return me(n);case 8:return n===we?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function Se(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ne(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ve(e){var n=Ne(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var o=t.get,a=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return o.call(this)},set:function(u){r=""+u,a.call(this,u)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(u){r=""+u},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function N(e){e._valueTracker||(e._valueTracker=Ve(e))}function xe(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=Ne(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Be(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Xe(e,n){var t=n.checked;return B({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function In(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=Se(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function Hr(e,n){n=n.checked,n!=null&&Z(e,"checked",n,!1)}function nr(e,n){Hr(e,n);var t=Se(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?tr(e,n.type,t):n.hasOwnProperty("defaultValue")&&tr(e,n.type,Se(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function $r(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function tr(e,n,t){(n!=="number"||Be(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Un=Array.isArray;function Hn(e,n,t,r){if(e=e.options,n){n={};for(var o=0;o<t.length;o++)n["$"+t[o]]=!0;for(t=0;t<e.length;t++)o=n.hasOwnProperty("$"+e[t].value),e[t].selected!==o&&(e[t].selected=o),o&&r&&(e[t].defaultSelected=!0)}else{for(t=""+Se(t),n=null,o=0;o<e.length;o++){if(e[o].value===t){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}n!==null||e[o].disabled||(n=e[o])}n!==null&&(n.selected=!0)}}function rr(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(s(91));return B({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Gr(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(s(92));if(Un(t)){if(1<t.length)throw Error(s(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:Se(t)}}function Qr(e,n){var t=Se(n.value),r=Se(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Yr(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function Kr(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function or(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?Kr(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var bt,qr=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,o){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,o)})}:e})(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(bt=bt||document.createElement("div"),bt.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=bt.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function mt(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var ht={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},k=["Webkit","ms","Moz","O"];Object.keys(ht).forEach(function(e){k.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),ht[n]=ht[e]})});function V(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||ht.hasOwnProperty(e)&&ht[e]?(""+n).trim():n+"px"}function U(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,o=V(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,o):e[t]=o}}var de=B({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Me(e,n){if(n){if(de[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(s(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(s(61))}if(n.style!=null&&typeof n.style!="object")throw Error(s(62))}}function Fe(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hn=null;function $n(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var $e=null,gt=null,Gn=null;function rs(e){if(e=jr(e)){if(typeof $e!="function")throw Error(s(280));var n=e.stateNode;n&&(n=Co(n),$e(e.stateNode,e.type,n))}}function os(e){gt?Gn?Gn.push(e):Gn=[e]:gt=e}function as(){if(gt){var e=gt,n=Gn;if(Gn=gt=null,rs(e),n)for(e=0;e<n.length;e++)rs(n[e])}}function ls(e,n){return e(n)}function ss(){}var ua=!1;function is(e,n,t){if(ua)return e(n,t);ua=!0;try{return ls(e,n,t)}finally{ua=!1,(gt!==null||Gn!==null)&&(ss(),as())}}function ar(e,n){var t=e.stateNode;if(t===null)return null;var r=Co(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(s(231,n,typeof t));return t}var ca=!1;if(j)try{var lr={};Object.defineProperty(lr,"passive",{get:function(){ca=!0}}),window.addEventListener("test",lr,lr),window.removeEventListener("test",lr,lr)}catch{ca=!1}function sd(e,n,t,r,o,a,u,d,p){var C=Array.prototype.slice.call(arguments,3);try{n.apply(t,C)}catch(b){this.onError(b)}}var sr=!1,Xr=null,Jr=!1,da=null,id={onError:function(e){sr=!0,Xr=e}};function ud(e,n,t,r,o,a,u,d,p){sr=!1,Xr=null,sd.apply(id,arguments)}function cd(e,n,t,r,o,a,u,d,p){if(ud.apply(this,arguments),sr){if(sr){var C=Xr;sr=!1,Xr=null}else throw Error(s(198));Jr||(Jr=!0,da=C)}}function yt(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function us(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function cs(e){if(yt(e)!==e)throw Error(s(188))}function dd(e){var n=e.alternate;if(!n){if(n=yt(e),n===null)throw Error(s(188));return n!==e?null:e}for(var t=e,r=n;;){var o=t.return;if(o===null)break;var a=o.alternate;if(a===null){if(r=o.return,r!==null){t=r;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===t)return cs(o),e;if(a===r)return cs(o),n;a=a.sibling}throw Error(s(188))}if(t.return!==r.return)t=o,r=a;else{for(var u=!1,d=o.child;d;){if(d===t){u=!0,t=o,r=a;break}if(d===r){u=!0,r=o,t=a;break}d=d.sibling}if(!u){for(d=a.child;d;){if(d===t){u=!0,t=a,r=o;break}if(d===r){u=!0,r=a,t=o;break}d=d.sibling}if(!u)throw Error(s(189))}}if(t.alternate!==r)throw Error(s(190))}if(t.tag!==3)throw Error(s(188));return t.stateNode.current===t?e:n}function ds(e){return e=dd(e),e!==null?ps(e):null}function ps(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=ps(e);if(n!==null)return n;e=e.sibling}return null}var fs=c.unstable_scheduleCallback,ms=c.unstable_cancelCallback,pd=c.unstable_shouldYield,fd=c.unstable_requestPaint,Ae=c.unstable_now,md=c.unstable_getCurrentPriorityLevel,pa=c.unstable_ImmediatePriority,hs=c.unstable_UserBlockingPriority,Zr=c.unstable_NormalPriority,hd=c.unstable_LowPriority,gs=c.unstable_IdlePriority,eo=null,Mn=null;function gd(e){if(Mn&&typeof Mn.onCommitFiberRoot=="function")try{Mn.onCommitFiberRoot(eo,e,void 0,(e.current.flags&128)===128)}catch{}}var kn=Math.clz32?Math.clz32:wd,yd=Math.log,vd=Math.LN2;function wd(e){return e>>>=0,e===0?32:31-(yd(e)/vd|0)|0}var no=64,to=4194304;function ir(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function ro(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,o=e.suspendedLanes,a=e.pingedLanes,u=t&268435455;if(u!==0){var d=u&~o;d!==0?r=ir(d):(a&=u,a!==0&&(r=ir(a)))}else u=t&~o,u!==0?r=ir(u):a!==0&&(r=ir(a));if(r===0)return 0;if(n!==0&&n!==r&&(n&o)===0&&(o=r&-r,a=n&-n,o>=a||o===16&&(a&4194240)!==0))return n;if((r&4)!==0&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-kn(n),o=1<<t,r|=e[t],n&=~o;return r}function Cd(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sd(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,a=e.pendingLanes;0<a;){var u=31-kn(a),d=1<<u,p=o[u];p===-1?((d&t)===0||(d&r)!==0)&&(o[u]=Cd(d,n)):p<=n&&(e.expiredLanes|=d),a&=~d}}function fa(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ys(){var e=no;return no<<=1,(no&4194240)===0&&(no=64),e}function ma(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function ur(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-kn(n),e[n]=t}function kd(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var o=31-kn(t),a=1<<o;n[o]=0,r[o]=-1,e[o]=-1,t&=~a}}function ha(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-kn(t),o=1<<r;o&n|e[r]&n&&(e[r]|=n),t&=~o}}var Te=0;function vs(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var ws,ga,Cs,Ss,ks,ya=!1,oo=[],Qn=null,Yn=null,Kn=null,cr=new Map,dr=new Map,qn=[],xd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xs(e,n){switch(e){case"focusin":case"focusout":Qn=null;break;case"dragenter":case"dragleave":Yn=null;break;case"mouseover":case"mouseout":Kn=null;break;case"pointerover":case"pointerout":cr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":dr.delete(n.pointerId)}}function pr(e,n,t,r,o,a){return e===null||e.nativeEvent!==a?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:a,targetContainers:[o]},n!==null&&(n=jr(n),n!==null&&ga(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,o!==null&&n.indexOf(o)===-1&&n.push(o),e)}function _d(e,n,t,r,o){switch(n){case"focusin":return Qn=pr(Qn,e,n,t,r,o),!0;case"dragenter":return Yn=pr(Yn,e,n,t,r,o),!0;case"mouseover":return Kn=pr(Kn,e,n,t,r,o),!0;case"pointerover":var a=o.pointerId;return cr.set(a,pr(cr.get(a)||null,e,n,t,r,o)),!0;case"gotpointercapture":return a=o.pointerId,dr.set(a,pr(dr.get(a)||null,e,n,t,r,o)),!0}return!1}function _s(e){var n=vt(e.target);if(n!==null){var t=yt(n);if(t!==null){if(n=t.tag,n===13){if(n=us(t),n!==null){e.blockedOn=n,ks(e.priority,function(){Cs(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ao(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=wa(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);hn=r,t.target.dispatchEvent(r),hn=null}else return n=jr(t),n!==null&&ga(n),e.blockedOn=t,!1;n.shift()}return!0}function Es(e,n,t){ao(e)&&t.delete(n)}function Ed(){ya=!1,Qn!==null&&ao(Qn)&&(Qn=null),Yn!==null&&ao(Yn)&&(Yn=null),Kn!==null&&ao(Kn)&&(Kn=null),cr.forEach(Es),dr.forEach(Es)}function fr(e,n){e.blockedOn===n&&(e.blockedOn=null,ya||(ya=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,Ed)))}function mr(e){function n(o){return fr(o,e)}if(0<oo.length){fr(oo[0],e);for(var t=1;t<oo.length;t++){var r=oo[t];r.blockedOn===e&&(r.blockedOn=null)}}for(Qn!==null&&fr(Qn,e),Yn!==null&&fr(Yn,e),Kn!==null&&fr(Kn,e),cr.forEach(n),dr.forEach(n),t=0;t<qn.length;t++)r=qn[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<qn.length&&(t=qn[0],t.blockedOn===null);)_s(t),t.blockedOn===null&&qn.shift()}var Rt=ne.ReactCurrentBatchConfig,lo=!0;function jd(e,n,t,r){var o=Te,a=Rt.transition;Rt.transition=null;try{Te=1,va(e,n,t,r)}finally{Te=o,Rt.transition=a}}function Nd(e,n,t,r){var o=Te,a=Rt.transition;Rt.transition=null;try{Te=4,va(e,n,t,r)}finally{Te=o,Rt.transition=a}}function va(e,n,t,r){if(lo){var o=wa(e,n,t,r);if(o===null)za(e,n,r,so,t),xs(e,r);else if(_d(o,e,n,t,r))r.stopPropagation();else if(xs(e,r),n&4&&-1<xd.indexOf(e)){for(;o!==null;){var a=jr(o);if(a!==null&&ws(a),a=wa(e,n,t,r),a===null&&za(e,n,r,so,t),a===o)break;o=a}o!==null&&r.stopPropagation()}else za(e,n,r,null,t)}}var so=null;function wa(e,n,t,r){if(so=null,e=$n(r),e=vt(e),e!==null)if(n=yt(e),n===null)e=null;else if(t=n.tag,t===13){if(e=us(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return so=e,null}function js(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(md()){case pa:return 1;case hs:return 4;case Zr:case hd:return 16;case gs:return 536870912;default:return 16}default:return 16}}var Xn=null,Ca=null,io=null;function Ns(){if(io)return io;var e,n=Ca,t=n.length,r,o="value"in Xn?Xn.value:Xn.textContent,a=o.length;for(e=0;e<t&&n[e]===o[e];e++);var u=t-e;for(r=1;r<=u&&n[t-r]===o[a-r];r++);return io=o.slice(e,1<r?1-r:void 0)}function uo(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function co(){return!0}function Ts(){return!1}function dn(e){function n(t,r,o,a,u){this._reactName=t,this._targetInst=o,this.type=r,this.nativeEvent=a,this.target=u,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(t=e[d],this[d]=t?t(a):a[d]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?co:Ts,this.isPropagationStopped=Ts,this}return B(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=co)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=co)},persist:function(){},isPersistent:co}),n}var Lt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sa=dn(Lt),hr=B({},Lt,{view:0,detail:0}),Td=dn(hr),ka,xa,gr,po=B({},hr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ea,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==gr&&(gr&&e.type==="mousemove"?(ka=e.screenX-gr.screenX,xa=e.screenY-gr.screenY):xa=ka=0,gr=e),ka)},movementY:function(e){return"movementY"in e?e.movementY:xa}}),Ms=dn(po),Md=B({},po,{dataTransfer:0}),Pd=dn(Md),bd=B({},hr,{relatedTarget:0}),_a=dn(bd),Rd=B({},Lt,{animationName:0,elapsedTime:0,pseudoElement:0}),Ld=dn(Rd),Id=B({},Lt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Od=dn(Id),zd=B({},Lt,{data:0}),Ps=dn(zd),Ad={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Fd(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Vd[e])?!!n[e]:!1}function Ea(){return Fd}var Wd=B({},hr,{key:function(e){if(e.key){var n=Ad[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=uo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Dd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ea,charCode:function(e){return e.type==="keypress"?uo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?uo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Bd=dn(Wd),Ud=B({},po,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bs=dn(Ud),Hd=B({},hr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ea}),$d=dn(Hd),Gd=B({},Lt,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qd=dn(Gd),Yd=B({},po,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Kd=dn(Yd),qd=[9,13,27,32],ja=j&&"CompositionEvent"in window,yr=null;j&&"documentMode"in document&&(yr=document.documentMode);var Xd=j&&"TextEvent"in window&&!yr,Rs=j&&(!ja||yr&&8<yr&&11>=yr),Ls=" ",Is=!1;function Os(e,n){switch(e){case"keyup":return qd.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zs(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var It=!1;function Jd(e,n){switch(e){case"compositionend":return zs(n);case"keypress":return n.which!==32?null:(Is=!0,Ls);case"textInput":return e=n.data,e===Ls&&Is?null:e;default:return null}}function Zd(e,n){if(It)return e==="compositionend"||!ja&&Os(e,n)?(e=Ns(),io=Ca=Xn=null,It=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Rs&&n.locale!=="ko"?null:n.data;default:return null}}var ep={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function As(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!ep[e.type]:n==="textarea"}function Ds(e,n,t,r){os(r),n=yo(n,"onChange"),0<n.length&&(t=new Sa("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var vr=null,wr=null;function np(e){ti(e,0)}function fo(e){var n=Vt(e);if(xe(n))return e}function tp(e,n){if(e==="change")return n}var Vs=!1;if(j){var Na;if(j){var Ta="oninput"in document;if(!Ta){var Fs=document.createElement("div");Fs.setAttribute("oninput","return;"),Ta=typeof Fs.oninput=="function"}Na=Ta}else Na=!1;Vs=Na&&(!document.documentMode||9<document.documentMode)}function Ws(){vr&&(vr.detachEvent("onpropertychange",Bs),wr=vr=null)}function Bs(e){if(e.propertyName==="value"&&fo(wr)){var n=[];Ds(n,wr,e,$n(e)),is(np,n)}}function rp(e,n,t){e==="focusin"?(Ws(),vr=n,wr=t,vr.attachEvent("onpropertychange",Bs)):e==="focusout"&&Ws()}function op(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return fo(wr)}function ap(e,n){if(e==="click")return fo(n)}function lp(e,n){if(e==="input"||e==="change")return fo(n)}function sp(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var xn=typeof Object.is=="function"?Object.is:sp;function Cr(e,n){if(xn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var o=t[r];if(!x.call(n,o)||!xn(e[o],n[o]))return!1}return!0}function Us(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Hs(e,n){var t=Us(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Us(t)}}function $s(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?$s(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Gs(){for(var e=window,n=Be();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Be(e.document)}return n}function Ma(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function ip(e){var n=Gs(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&$s(t.ownerDocument.documentElement,t)){if(r!==null&&Ma(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var o=t.textContent.length,a=Math.min(r.start,o);r=r.end===void 0?a:Math.min(r.end,o),!e.extend&&a>r&&(o=r,r=a,a=o),o=Hs(t,a);var u=Hs(t,r);o&&u&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==u.node||e.focusOffset!==u.offset)&&(n=n.createRange(),n.setStart(o.node,o.offset),e.removeAllRanges(),a>r?(e.addRange(n),e.extend(u.node,u.offset)):(n.setEnd(u.node,u.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var up=j&&"documentMode"in document&&11>=document.documentMode,Ot=null,Pa=null,Sr=null,ba=!1;function Qs(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;ba||Ot==null||Ot!==Be(r)||(r=Ot,"selectionStart"in r&&Ma(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Sr&&Cr(Sr,r)||(Sr=r,r=yo(Pa,"onSelect"),0<r.length&&(n=new Sa("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Ot)))}function mo(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var zt={animationend:mo("Animation","AnimationEnd"),animationiteration:mo("Animation","AnimationIteration"),animationstart:mo("Animation","AnimationStart"),transitionend:mo("Transition","TransitionEnd")},Ra={},Ys={};j&&(Ys=document.createElement("div").style,"AnimationEvent"in window||(delete zt.animationend.animation,delete zt.animationiteration.animation,delete zt.animationstart.animation),"TransitionEvent"in window||delete zt.transitionend.transition);function ho(e){if(Ra[e])return Ra[e];if(!zt[e])return e;var n=zt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Ys)return Ra[e]=n[t];return e}var Ks=ho("animationend"),qs=ho("animationiteration"),Xs=ho("animationstart"),Js=ho("transitionend"),Zs=new Map,ei="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Jn(e,n){Zs.set(e,n),S(n,[e])}for(var La=0;La<ei.length;La++){var Ia=ei[La],cp=Ia.toLowerCase(),dp=Ia[0].toUpperCase()+Ia.slice(1);Jn(cp,"on"+dp)}Jn(Ks,"onAnimationEnd"),Jn(qs,"onAnimationIteration"),Jn(Xs,"onAnimationStart"),Jn("dblclick","onDoubleClick"),Jn("focusin","onFocus"),Jn("focusout","onBlur"),Jn(Js,"onTransitionEnd"),w("onMouseEnter",["mouseout","mouseover"]),w("onMouseLeave",["mouseout","mouseover"]),w("onPointerEnter",["pointerout","pointerover"]),w("onPointerLeave",["pointerout","pointerover"]),S("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),S("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),S("onBeforeInput",["compositionend","keypress","textInput","paste"]),S("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),S("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),S("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var kr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),pp=new Set("cancel close invalid load scroll toggle".split(" ").concat(kr));function ni(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,cd(r,n,void 0,e),e.currentTarget=null}function ti(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],o=r.event;r=r.listeners;e:{var a=void 0;if(n)for(var u=r.length-1;0<=u;u--){var d=r[u],p=d.instance,C=d.currentTarget;if(d=d.listener,p!==a&&o.isPropagationStopped())break e;ni(o,d,C),a=p}else for(u=0;u<r.length;u++){if(d=r[u],p=d.instance,C=d.currentTarget,d=d.listener,p!==a&&o.isPropagationStopped())break e;ni(o,d,C),a=p}}}if(Jr)throw e=da,Jr=!1,da=null,e}function be(e,n){var t=n[Ba];t===void 0&&(t=n[Ba]=new Set);var r=e+"__bubble";t.has(r)||(ri(n,e,2,!1),t.add(r))}function Oa(e,n,t){var r=0;n&&(r|=4),ri(t,e,r,n)}var go="_reactListening"+Math.random().toString(36).slice(2);function xr(e){if(!e[go]){e[go]=!0,y.forEach(function(t){t!=="selectionchange"&&(pp.has(t)||Oa(t,!1,e),Oa(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[go]||(n[go]=!0,Oa("selectionchange",!1,n))}}function ri(e,n,t,r){switch(js(n)){case 1:var o=jd;break;case 4:o=Nd;break;default:o=va}t=o.bind(null,n,t,e),o=void 0,!ca||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(n,t,{capture:!0,passive:o}):e.addEventListener(n,t,!0):o!==void 0?e.addEventListener(n,t,{passive:o}):e.addEventListener(n,t,!1)}function za(e,n,t,r,o){var a=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var u=r.tag;if(u===3||u===4){var d=r.stateNode.containerInfo;if(d===o||d.nodeType===8&&d.parentNode===o)break;if(u===4)for(u=r.return;u!==null;){var p=u.tag;if((p===3||p===4)&&(p=u.stateNode.containerInfo,p===o||p.nodeType===8&&p.parentNode===o))return;u=u.return}for(;d!==null;){if(u=vt(d),u===null)return;if(p=u.tag,p===5||p===6){r=a=u;continue e}d=d.parentNode}}r=r.return}is(function(){var C=a,b=$n(t),L=[];e:{var M=Zs.get(e);if(M!==void 0){var H=Sa,Y=e;switch(e){case"keypress":if(uo(t)===0)break e;case"keydown":case"keyup":H=Bd;break;case"focusin":Y="focus",H=_a;break;case"focusout":Y="blur",H=_a;break;case"beforeblur":case"afterblur":H=_a;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":H=Ms;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":H=Pd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":H=$d;break;case Ks:case qs:case Xs:H=Ld;break;case Js:H=Qd;break;case"scroll":H=Td;break;case"wheel":H=Kd;break;case"copy":case"cut":case"paste":H=Od;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":H=bs}var q=(n&4)!==0,De=!q&&e==="scroll",h=q?M!==null?M+"Capture":null:M;q=[];for(var f=C,v;f!==null;){v=f;var z=v.stateNode;if(v.tag===5&&z!==null&&(v=z,h!==null&&(z=ar(f,h),z!=null&&q.push(_r(f,z,v)))),De)break;f=f.return}0<q.length&&(M=new H(M,Y,null,t,b),L.push({event:M,listeners:q}))}}if((n&7)===0){e:{if(M=e==="mouseover"||e==="pointerover",H=e==="mouseout"||e==="pointerout",M&&t!==hn&&(Y=t.relatedTarget||t.fromElement)&&(vt(Y)||Y[On]))break e;if((H||M)&&(M=b.window===b?b:(M=b.ownerDocument)?M.defaultView||M.parentWindow:window,H?(Y=t.relatedTarget||t.toElement,H=C,Y=Y?vt(Y):null,Y!==null&&(De=yt(Y),Y!==De||Y.tag!==5&&Y.tag!==6)&&(Y=null)):(H=null,Y=C),H!==Y)){if(q=Ms,z="onMouseLeave",h="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(q=bs,z="onPointerLeave",h="onPointerEnter",f="pointer"),De=H==null?M:Vt(H),v=Y==null?M:Vt(Y),M=new q(z,f+"leave",H,t,b),M.target=De,M.relatedTarget=v,z=null,vt(b)===C&&(q=new q(h,f+"enter",Y,t,b),q.target=v,q.relatedTarget=De,z=q),De=z,H&&Y)n:{for(q=H,h=Y,f=0,v=q;v;v=At(v))f++;for(v=0,z=h;z;z=At(z))v++;for(;0<f-v;)q=At(q),f--;for(;0<v-f;)h=At(h),v--;for(;f--;){if(q===h||h!==null&&q===h.alternate)break n;q=At(q),h=At(h)}q=null}else q=null;H!==null&&oi(L,M,H,q,!1),Y!==null&&De!==null&&oi(L,De,Y,q,!0)}}e:{if(M=C?Vt(C):window,H=M.nodeName&&M.nodeName.toLowerCase(),H==="select"||H==="input"&&M.type==="file")var J=tp;else if(As(M))if(Vs)J=lp;else{J=op;var ae=rp}else(H=M.nodeName)&&H.toLowerCase()==="input"&&(M.type==="checkbox"||M.type==="radio")&&(J=ap);if(J&&(J=J(e,C))){Ds(L,J,t,b);break e}ae&&ae(e,M,C),e==="focusout"&&(ae=M._wrapperState)&&ae.controlled&&M.type==="number"&&tr(M,"number",M.value)}switch(ae=C?Vt(C):window,e){case"focusin":(As(ae)||ae.contentEditable==="true")&&(Ot=ae,Pa=C,Sr=null);break;case"focusout":Sr=Pa=Ot=null;break;case"mousedown":ba=!0;break;case"contextmenu":case"mouseup":case"dragend":ba=!1,Qs(L,t,b);break;case"selectionchange":if(up)break;case"keydown":case"keyup":Qs(L,t,b)}var le;if(ja)e:{switch(e){case"compositionstart":var se="onCompositionStart";break e;case"compositionend":se="onCompositionEnd";break e;case"compositionupdate":se="onCompositionUpdate";break e}se=void 0}else It?Os(e,t)&&(se="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(se="onCompositionStart");se&&(Rs&&t.locale!=="ko"&&(It||se!=="onCompositionStart"?se==="onCompositionEnd"&&It&&(le=Ns()):(Xn=b,Ca="value"in Xn?Xn.value:Xn.textContent,It=!0)),ae=yo(C,se),0<ae.length&&(se=new Ps(se,e,null,t,b),L.push({event:se,listeners:ae}),le?se.data=le:(le=zs(t),le!==null&&(se.data=le)))),(le=Xd?Jd(e,t):Zd(e,t))&&(C=yo(C,"onBeforeInput"),0<C.length&&(b=new Ps("onBeforeInput","beforeinput",null,t,b),L.push({event:b,listeners:C}),b.data=le))}ti(L,n)})}function _r(e,n,t){return{instance:e,listener:n,currentTarget:t}}function yo(e,n){for(var t=n+"Capture",r=[];e!==null;){var o=e,a=o.stateNode;o.tag===5&&a!==null&&(o=a,a=ar(e,t),a!=null&&r.unshift(_r(e,a,o)),a=ar(e,n),a!=null&&r.push(_r(e,a,o))),e=e.return}return r}function At(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function oi(e,n,t,r,o){for(var a=n._reactName,u=[];t!==null&&t!==r;){var d=t,p=d.alternate,C=d.stateNode;if(p!==null&&p===r)break;d.tag===5&&C!==null&&(d=C,o?(p=ar(t,a),p!=null&&u.unshift(_r(t,p,d))):o||(p=ar(t,a),p!=null&&u.push(_r(t,p,d)))),t=t.return}u.length!==0&&e.push({event:n,listeners:u})}var fp=/\r\n?/g,mp=/\u0000|\uFFFD/g;function ai(e){return(typeof e=="string"?e:""+e).replace(fp,`
`).replace(mp,"")}function vo(e,n,t){if(n=ai(n),ai(e)!==n&&t)throw Error(s(425))}function wo(){}var Aa=null,Da=null;function Va(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Fa=typeof setTimeout=="function"?setTimeout:void 0,hp=typeof clearTimeout=="function"?clearTimeout:void 0,li=typeof Promise=="function"?Promise:void 0,gp=typeof queueMicrotask=="function"?queueMicrotask:typeof li<"u"?function(e){return li.resolve(null).then(e).catch(yp)}:Fa;function yp(e){setTimeout(function(){throw e})}function Wa(e,n){var t=n,r=0;do{var o=t.nextSibling;if(e.removeChild(t),o&&o.nodeType===8)if(t=o.data,t==="/$"){if(r===0){e.removeChild(o),mr(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=o}while(t);mr(n)}function Zn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function si(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var Dt=Math.random().toString(36).slice(2),Pn="__reactFiber$"+Dt,Er="__reactProps$"+Dt,On="__reactContainer$"+Dt,Ba="__reactEvents$"+Dt,vp="__reactListeners$"+Dt,wp="__reactHandles$"+Dt;function vt(e){var n=e[Pn];if(n)return n;for(var t=e.parentNode;t;){if(n=t[On]||t[Pn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=si(e);e!==null;){if(t=e[Pn])return t;e=si(e)}return n}e=t,t=e.parentNode}return null}function jr(e){return e=e[Pn]||e[On],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Vt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function Co(e){return e[Er]||null}var Ua=[],Ft=-1;function et(e){return{current:e}}function Re(e){0>Ft||(e.current=Ua[Ft],Ua[Ft]=null,Ft--)}function Pe(e,n){Ft++,Ua[Ft]=e.current,e.current=n}var nt={},Je=et(nt),on=et(!1),wt=nt;function Wt(e,n){var t=e.type.contextTypes;if(!t)return nt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var o={},a;for(a in t)o[a]=n[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=o),o}function an(e){return e=e.childContextTypes,e!=null}function So(){Re(on),Re(Je)}function ii(e,n,t){if(Je.current!==nt)throw Error(s(168));Pe(Je,n),Pe(on,t)}function ui(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var o in r)if(!(o in n))throw Error(s(108,Ee(e)||"Unknown",o));return B({},t,r)}function ko(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||nt,wt=Je.current,Pe(Je,e),Pe(on,on.current),!0}function ci(e,n,t){var r=e.stateNode;if(!r)throw Error(s(169));t?(e=ui(e,n,wt),r.__reactInternalMemoizedMergedChildContext=e,Re(on),Re(Je),Pe(Je,e)):Re(on),Pe(on,t)}var zn=null,xo=!1,Ha=!1;function di(e){zn===null?zn=[e]:zn.push(e)}function Cp(e){xo=!0,di(e)}function tt(){if(!Ha&&zn!==null){Ha=!0;var e=0,n=Te;try{var t=zn;for(Te=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}zn=null,xo=!1}catch(o){throw zn!==null&&(zn=zn.slice(e+1)),fs(pa,tt),o}finally{Te=n,Ha=!1}}return null}var Bt=[],Ut=0,_o=null,Eo=0,gn=[],yn=0,Ct=null,An=1,Dn="";function St(e,n){Bt[Ut++]=Eo,Bt[Ut++]=_o,_o=e,Eo=n}function pi(e,n,t){gn[yn++]=An,gn[yn++]=Dn,gn[yn++]=Ct,Ct=e;var r=An;e=Dn;var o=32-kn(r)-1;r&=~(1<<o),t+=1;var a=32-kn(n)+o;if(30<a){var u=o-o%5;a=(r&(1<<u)-1).toString(32),r>>=u,o-=u,An=1<<32-kn(n)+o|t<<o|r,Dn=a+e}else An=1<<a|t<<o|r,Dn=e}function $a(e){e.return!==null&&(St(e,1),pi(e,1,0))}function Ga(e){for(;e===_o;)_o=Bt[--Ut],Bt[Ut]=null,Eo=Bt[--Ut],Bt[Ut]=null;for(;e===Ct;)Ct=gn[--yn],gn[yn]=null,Dn=gn[--yn],gn[yn]=null,An=gn[--yn],gn[yn]=null}var pn=null,fn=null,Le=!1,_n=null;function fi(e,n){var t=Sn(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function mi(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,pn=e,fn=Zn(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,pn=e,fn=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=Ct!==null?{id:An,overflow:Dn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Sn(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,pn=e,fn=null,!0):!1;default:return!1}}function Qa(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ya(e){if(Le){var n=fn;if(n){var t=n;if(!mi(e,n)){if(Qa(e))throw Error(s(418));n=Zn(t.nextSibling);var r=pn;n&&mi(e,n)?fi(r,t):(e.flags=e.flags&-4097|2,Le=!1,pn=e)}}else{if(Qa(e))throw Error(s(418));e.flags=e.flags&-4097|2,Le=!1,pn=e}}}function hi(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;pn=e}function jo(e){if(e!==pn)return!1;if(!Le)return hi(e),Le=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Va(e.type,e.memoizedProps)),n&&(n=fn)){if(Qa(e))throw gi(),Error(s(418));for(;n;)fi(e,n),n=Zn(n.nextSibling)}if(hi(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){fn=Zn(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}fn=null}}else fn=pn?Zn(e.stateNode.nextSibling):null;return!0}function gi(){for(var e=fn;e;)e=Zn(e.nextSibling)}function Ht(){fn=pn=null,Le=!1}function Ka(e){_n===null?_n=[e]:_n.push(e)}var Sp=ne.ReactCurrentBatchConfig;function Nr(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(s(309));var r=t.stateNode}if(!r)throw Error(s(147,e));var o=r,a=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===a?n.ref:(n=function(u){var d=o.refs;u===null?delete d[a]:d[a]=u},n._stringRef=a,n)}if(typeof e!="string")throw Error(s(284));if(!t._owner)throw Error(s(290,e))}return e}function No(e,n){throw e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function yi(e){var n=e._init;return n(e._payload)}function vi(e){function n(h,f){if(e){var v=h.deletions;v===null?(h.deletions=[f],h.flags|=16):v.push(f)}}function t(h,f){if(!e)return null;for(;f!==null;)n(h,f),f=f.sibling;return null}function r(h,f){for(h=new Map;f!==null;)f.key!==null?h.set(f.key,f):h.set(f.index,f),f=f.sibling;return h}function o(h,f){return h=ct(h,f),h.index=0,h.sibling=null,h}function a(h,f,v){return h.index=v,e?(v=h.alternate,v!==null?(v=v.index,v<f?(h.flags|=2,f):v):(h.flags|=2,f)):(h.flags|=1048576,f)}function u(h){return e&&h.alternate===null&&(h.flags|=2),h}function d(h,f,v,z){return f===null||f.tag!==6?(f=Fl(v,h.mode,z),f.return=h,f):(f=o(f,v),f.return=h,f)}function p(h,f,v,z){var J=v.type;return J===ge?b(h,f,v.props.children,z,v.key):f!==null&&(f.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===ke&&yi(J)===f.type)?(z=o(f,v.props),z.ref=Nr(h,f,v),z.return=h,z):(z=Xo(v.type,v.key,v.props,null,h.mode,z),z.ref=Nr(h,f,v),z.return=h,z)}function C(h,f,v,z){return f===null||f.tag!==4||f.stateNode.containerInfo!==v.containerInfo||f.stateNode.implementation!==v.implementation?(f=Wl(v,h.mode,z),f.return=h,f):(f=o(f,v.children||[]),f.return=h,f)}function b(h,f,v,z,J){return f===null||f.tag!==7?(f=Mt(v,h.mode,z,J),f.return=h,f):(f=o(f,v),f.return=h,f)}function L(h,f,v){if(typeof f=="string"&&f!==""||typeof f=="number")return f=Fl(""+f,h.mode,v),f.return=h,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case oe:return v=Xo(f.type,f.key,f.props,null,h.mode,v),v.ref=Nr(h,null,f),v.return=h,v;case fe:return f=Wl(f,h.mode,v),f.return=h,f;case ke:var z=f._init;return L(h,z(f._payload),v)}if(Un(f)||$(f))return f=Mt(f,h.mode,v,null),f.return=h,f;No(h,f)}return null}function M(h,f,v,z){var J=f!==null?f.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return J!==null?null:d(h,f,""+v,z);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case oe:return v.key===J?p(h,f,v,z):null;case fe:return v.key===J?C(h,f,v,z):null;case ke:return J=v._init,M(h,f,J(v._payload),z)}if(Un(v)||$(v))return J!==null?null:b(h,f,v,z,null);No(h,v)}return null}function H(h,f,v,z,J){if(typeof z=="string"&&z!==""||typeof z=="number")return h=h.get(v)||null,d(f,h,""+z,J);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case oe:return h=h.get(z.key===null?v:z.key)||null,p(f,h,z,J);case fe:return h=h.get(z.key===null?v:z.key)||null,C(f,h,z,J);case ke:var ae=z._init;return H(h,f,v,ae(z._payload),J)}if(Un(z)||$(z))return h=h.get(v)||null,b(f,h,z,J,null);No(f,z)}return null}function Y(h,f,v,z){for(var J=null,ae=null,le=f,se=f=0,Ye=null;le!==null&&se<v.length;se++){le.index>se?(Ye=le,le=null):Ye=le.sibling;var je=M(h,le,v[se],z);if(je===null){le===null&&(le=Ye);break}e&&le&&je.alternate===null&&n(h,le),f=a(je,f,se),ae===null?J=je:ae.sibling=je,ae=je,le=Ye}if(se===v.length)return t(h,le),Le&&St(h,se),J;if(le===null){for(;se<v.length;se++)le=L(h,v[se],z),le!==null&&(f=a(le,f,se),ae===null?J=le:ae.sibling=le,ae=le);return Le&&St(h,se),J}for(le=r(h,le);se<v.length;se++)Ye=H(le,h,se,v[se],z),Ye!==null&&(e&&Ye.alternate!==null&&le.delete(Ye.key===null?se:Ye.key),f=a(Ye,f,se),ae===null?J=Ye:ae.sibling=Ye,ae=Ye);return e&&le.forEach(function(dt){return n(h,dt)}),Le&&St(h,se),J}function q(h,f,v,z){var J=$(v);if(typeof J!="function")throw Error(s(150));if(v=J.call(v),v==null)throw Error(s(151));for(var ae=J=null,le=f,se=f=0,Ye=null,je=v.next();le!==null&&!je.done;se++,je=v.next()){le.index>se?(Ye=le,le=null):Ye=le.sibling;var dt=M(h,le,je.value,z);if(dt===null){le===null&&(le=Ye);break}e&&le&&dt.alternate===null&&n(h,le),f=a(dt,f,se),ae===null?J=dt:ae.sibling=dt,ae=dt,le=Ye}if(je.done)return t(h,le),Le&&St(h,se),J;if(le===null){for(;!je.done;se++,je=v.next())je=L(h,je.value,z),je!==null&&(f=a(je,f,se),ae===null?J=je:ae.sibling=je,ae=je);return Le&&St(h,se),J}for(le=r(h,le);!je.done;se++,je=v.next())je=H(le,h,se,je.value,z),je!==null&&(e&&je.alternate!==null&&le.delete(je.key===null?se:je.key),f=a(je,f,se),ae===null?J=je:ae.sibling=je,ae=je);return e&&le.forEach(function(ef){return n(h,ef)}),Le&&St(h,se),J}function De(h,f,v,z){if(typeof v=="object"&&v!==null&&v.type===ge&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case oe:e:{for(var J=v.key,ae=f;ae!==null;){if(ae.key===J){if(J=v.type,J===ge){if(ae.tag===7){t(h,ae.sibling),f=o(ae,v.props.children),f.return=h,h=f;break e}}else if(ae.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===ke&&yi(J)===ae.type){t(h,ae.sibling),f=o(ae,v.props),f.ref=Nr(h,ae,v),f.return=h,h=f;break e}t(h,ae);break}else n(h,ae);ae=ae.sibling}v.type===ge?(f=Mt(v.props.children,h.mode,z,v.key),f.return=h,h=f):(z=Xo(v.type,v.key,v.props,null,h.mode,z),z.ref=Nr(h,f,v),z.return=h,h=z)}return u(h);case fe:e:{for(ae=v.key;f!==null;){if(f.key===ae)if(f.tag===4&&f.stateNode.containerInfo===v.containerInfo&&f.stateNode.implementation===v.implementation){t(h,f.sibling),f=o(f,v.children||[]),f.return=h,h=f;break e}else{t(h,f);break}else n(h,f);f=f.sibling}f=Wl(v,h.mode,z),f.return=h,h=f}return u(h);case ke:return ae=v._init,De(h,f,ae(v._payload),z)}if(Un(v))return Y(h,f,v,z);if($(v))return q(h,f,v,z);No(h,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,f!==null&&f.tag===6?(t(h,f.sibling),f=o(f,v),f.return=h,h=f):(t(h,f),f=Fl(v,h.mode,z),f.return=h,h=f),u(h)):t(h,f)}return De}var $t=vi(!0),wi=vi(!1),To=et(null),Mo=null,Gt=null,qa=null;function Xa(){qa=Gt=Mo=null}function Ja(e){var n=To.current;Re(To),e._currentValue=n}function Za(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Qt(e,n){Mo=e,qa=Gt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&n)!==0&&(ln=!0),e.firstContext=null)}function vn(e){var n=e._currentValue;if(qa!==e)if(e={context:e,memoizedValue:n,next:null},Gt===null){if(Mo===null)throw Error(s(308));Gt=e,Mo.dependencies={lanes:0,firstContext:e}}else Gt=Gt.next=e;return n}var kt=null;function el(e){kt===null?kt=[e]:kt.push(e)}function Ci(e,n,t,r){var o=n.interleaved;return o===null?(t.next=t,el(n)):(t.next=o.next,o.next=t),n.interleaved=t,Vn(e,r)}function Vn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var rt=!1;function nl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Si(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Fn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function ot(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(_e&2)!==0){var o=r.pending;return o===null?n.next=n:(n.next=o.next,o.next=n),r.pending=n,Vn(e,t)}return o=r.interleaved,o===null?(n.next=n,el(r)):(n.next=o.next,o.next=n),r.interleaved=n,Vn(e,t)}function Po(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,ha(e,t)}}function ki(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var o=null,a=null;if(t=t.firstBaseUpdate,t!==null){do{var u={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};a===null?o=a=u:a=a.next=u,t=t.next}while(t!==null);a===null?o=a=n:a=a.next=n}else o=a=n;t={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function bo(e,n,t,r){var o=e.updateQueue;rt=!1;var a=o.firstBaseUpdate,u=o.lastBaseUpdate,d=o.shared.pending;if(d!==null){o.shared.pending=null;var p=d,C=p.next;p.next=null,u===null?a=C:u.next=C,u=p;var b=e.alternate;b!==null&&(b=b.updateQueue,d=b.lastBaseUpdate,d!==u&&(d===null?b.firstBaseUpdate=C:d.next=C,b.lastBaseUpdate=p))}if(a!==null){var L=o.baseState;u=0,b=C=p=null,d=a;do{var M=d.lane,H=d.eventTime;if((r&M)===M){b!==null&&(b=b.next={eventTime:H,lane:0,tag:d.tag,payload:d.payload,callback:d.callback,next:null});e:{var Y=e,q=d;switch(M=n,H=t,q.tag){case 1:if(Y=q.payload,typeof Y=="function"){L=Y.call(H,L,M);break e}L=Y;break e;case 3:Y.flags=Y.flags&-65537|128;case 0:if(Y=q.payload,M=typeof Y=="function"?Y.call(H,L,M):Y,M==null)break e;L=B({},L,M);break e;case 2:rt=!0}}d.callback!==null&&d.lane!==0&&(e.flags|=64,M=o.effects,M===null?o.effects=[d]:M.push(d))}else H={eventTime:H,lane:M,tag:d.tag,payload:d.payload,callback:d.callback,next:null},b===null?(C=b=H,p=L):b=b.next=H,u|=M;if(d=d.next,d===null){if(d=o.shared.pending,d===null)break;M=d,d=M.next,M.next=null,o.lastBaseUpdate=M,o.shared.pending=null}}while(!0);if(b===null&&(p=L),o.baseState=p,o.firstBaseUpdate=C,o.lastBaseUpdate=b,n=o.shared.interleaved,n!==null){o=n;do u|=o.lane,o=o.next;while(o!==n)}else a===null&&(o.shared.lanes=0);Et|=u,e.lanes=u,e.memoizedState=L}}function xi(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],o=r.callback;if(o!==null){if(r.callback=null,r=t,typeof o!="function")throw Error(s(191,o));o.call(r)}}}var Tr={},bn=et(Tr),Mr=et(Tr),Pr=et(Tr);function xt(e){if(e===Tr)throw Error(s(174));return e}function tl(e,n){switch(Pe(Pr,n),Pe(Mr,e),Pe(bn,Tr),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:or(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=or(n,e)}Re(bn),Pe(bn,n)}function Yt(){Re(bn),Re(Mr),Re(Pr)}function _i(e){xt(Pr.current);var n=xt(bn.current),t=or(n,e.type);n!==t&&(Pe(Mr,e),Pe(bn,t))}function rl(e){Mr.current===e&&(Re(bn),Re(Mr))}var Ie=et(0);function Ro(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ol=[];function al(){for(var e=0;e<ol.length;e++)ol[e]._workInProgressVersionPrimary=null;ol.length=0}var Lo=ne.ReactCurrentDispatcher,ll=ne.ReactCurrentBatchConfig,_t=0,Oe=null,Ue=null,Ge=null,Io=!1,br=!1,Rr=0,kp=0;function Ze(){throw Error(s(321))}function sl(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!xn(e[t],n[t]))return!1;return!0}function il(e,n,t,r,o,a){if(_t=a,Oe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Lo.current=e===null||e.memoizedState===null?jp:Np,e=t(r,o),br){a=0;do{if(br=!1,Rr=0,25<=a)throw Error(s(301));a+=1,Ge=Ue=null,n.updateQueue=null,Lo.current=Tp,e=t(r,o)}while(br)}if(Lo.current=Ao,n=Ue!==null&&Ue.next!==null,_t=0,Ge=Ue=Oe=null,Io=!1,n)throw Error(s(300));return e}function ul(){var e=Rr!==0;return Rr=0,e}function Rn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ge===null?Oe.memoizedState=Ge=e:Ge=Ge.next=e,Ge}function wn(){if(Ue===null){var e=Oe.alternate;e=e!==null?e.memoizedState:null}else e=Ue.next;var n=Ge===null?Oe.memoizedState:Ge.next;if(n!==null)Ge=n,Ue=e;else{if(e===null)throw Error(s(310));Ue=e,e={memoizedState:Ue.memoizedState,baseState:Ue.baseState,baseQueue:Ue.baseQueue,queue:Ue.queue,next:null},Ge===null?Oe.memoizedState=Ge=e:Ge=Ge.next=e}return Ge}function Lr(e,n){return typeof n=="function"?n(e):n}function cl(e){var n=wn(),t=n.queue;if(t===null)throw Error(s(311));t.lastRenderedReducer=e;var r=Ue,o=r.baseQueue,a=t.pending;if(a!==null){if(o!==null){var u=o.next;o.next=a.next,a.next=u}r.baseQueue=o=a,t.pending=null}if(o!==null){a=o.next,r=r.baseState;var d=u=null,p=null,C=a;do{var b=C.lane;if((_t&b)===b)p!==null&&(p=p.next={lane:0,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null}),r=C.hasEagerState?C.eagerState:e(r,C.action);else{var L={lane:b,action:C.action,hasEagerState:C.hasEagerState,eagerState:C.eagerState,next:null};p===null?(d=p=L,u=r):p=p.next=L,Oe.lanes|=b,Et|=b}C=C.next}while(C!==null&&C!==a);p===null?u=r:p.next=d,xn(r,n.memoizedState)||(ln=!0),n.memoizedState=r,n.baseState=u,n.baseQueue=p,t.lastRenderedState=r}if(e=t.interleaved,e!==null){o=e;do a=o.lane,Oe.lanes|=a,Et|=a,o=o.next;while(o!==e)}else o===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function dl(e){var n=wn(),t=n.queue;if(t===null)throw Error(s(311));t.lastRenderedReducer=e;var r=t.dispatch,o=t.pending,a=n.memoizedState;if(o!==null){t.pending=null;var u=o=o.next;do a=e(a,u.action),u=u.next;while(u!==o);xn(a,n.memoizedState)||(ln=!0),n.memoizedState=a,n.baseQueue===null&&(n.baseState=a),t.lastRenderedState=a}return[a,r]}function Ei(){}function ji(e,n){var t=Oe,r=wn(),o=n(),a=!xn(r.memoizedState,o);if(a&&(r.memoizedState=o,ln=!0),r=r.queue,pl(Mi.bind(null,t,r,e),[e]),r.getSnapshot!==n||a||Ge!==null&&Ge.memoizedState.tag&1){if(t.flags|=2048,Ir(9,Ti.bind(null,t,r,o,n),void 0,null),Qe===null)throw Error(s(349));(_t&30)!==0||Ni(t,n,o)}return o}function Ni(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=Oe.updateQueue,n===null?(n={lastEffect:null,stores:null},Oe.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Ti(e,n,t,r){n.value=t,n.getSnapshot=r,Pi(n)&&bi(e)}function Mi(e,n,t){return t(function(){Pi(n)&&bi(e)})}function Pi(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!xn(e,t)}catch{return!0}}function bi(e){var n=Vn(e,1);n!==null&&Tn(n,e,1,-1)}function Ri(e){var n=Rn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Lr,lastRenderedState:e},n.queue=e,e=e.dispatch=Ep.bind(null,Oe,e),[n.memoizedState,e]}function Ir(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=Oe.updateQueue,n===null?(n={lastEffect:null,stores:null},Oe.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function Li(){return wn().memoizedState}function Oo(e,n,t,r){var o=Rn();Oe.flags|=e,o.memoizedState=Ir(1|n,t,void 0,r===void 0?null:r)}function zo(e,n,t,r){var o=wn();r=r===void 0?null:r;var a=void 0;if(Ue!==null){var u=Ue.memoizedState;if(a=u.destroy,r!==null&&sl(r,u.deps)){o.memoizedState=Ir(n,t,a,r);return}}Oe.flags|=e,o.memoizedState=Ir(1|n,t,a,r)}function Ii(e,n){return Oo(8390656,8,e,n)}function pl(e,n){return zo(2048,8,e,n)}function Oi(e,n){return zo(4,2,e,n)}function zi(e,n){return zo(4,4,e,n)}function Ai(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Di(e,n,t){return t=t!=null?t.concat([e]):null,zo(4,4,Ai.bind(null,n,e),t)}function fl(){}function Vi(e,n){var t=wn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&sl(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function Fi(e,n){var t=wn();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&sl(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function Wi(e,n,t){return(_t&21)===0?(e.baseState&&(e.baseState=!1,ln=!0),e.memoizedState=t):(xn(t,n)||(t=ys(),Oe.lanes|=t,Et|=t,e.baseState=!0),n)}function xp(e,n){var t=Te;Te=t!==0&&4>t?t:4,e(!0);var r=ll.transition;ll.transition={};try{e(!1),n()}finally{Te=t,ll.transition=r}}function Bi(){return wn().memoizedState}function _p(e,n,t){var r=it(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Ui(e))Hi(n,t);else if(t=Ci(e,n,t,r),t!==null){var o=rn();Tn(t,e,r,o),$i(t,n,r)}}function Ep(e,n,t){var r=it(e),o={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ui(e))Hi(n,o);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=n.lastRenderedReducer,a!==null))try{var u=n.lastRenderedState,d=a(u,t);if(o.hasEagerState=!0,o.eagerState=d,xn(d,u)){var p=n.interleaved;p===null?(o.next=o,el(n)):(o.next=p.next,p.next=o),n.interleaved=o;return}}catch{}t=Ci(e,n,o,r),t!==null&&(o=rn(),Tn(t,e,r,o),$i(t,n,r))}}function Ui(e){var n=e.alternate;return e===Oe||n!==null&&n===Oe}function Hi(e,n){br=Io=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function $i(e,n,t){if((t&4194240)!==0){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,ha(e,t)}}var Ao={readContext:vn,useCallback:Ze,useContext:Ze,useEffect:Ze,useImperativeHandle:Ze,useInsertionEffect:Ze,useLayoutEffect:Ze,useMemo:Ze,useReducer:Ze,useRef:Ze,useState:Ze,useDebugValue:Ze,useDeferredValue:Ze,useTransition:Ze,useMutableSource:Ze,useSyncExternalStore:Ze,useId:Ze,unstable_isNewReconciler:!1},jp={readContext:vn,useCallback:function(e,n){return Rn().memoizedState=[e,n===void 0?null:n],e},useContext:vn,useEffect:Ii,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Oo(4194308,4,Ai.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Oo(4194308,4,e,n)},useInsertionEffect:function(e,n){return Oo(4,2,e,n)},useMemo:function(e,n){var t=Rn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=Rn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=_p.bind(null,Oe,e),[r.memoizedState,e]},useRef:function(e){var n=Rn();return e={current:e},n.memoizedState=e},useState:Ri,useDebugValue:fl,useDeferredValue:function(e){return Rn().memoizedState=e},useTransition:function(){var e=Ri(!1),n=e[0];return e=xp.bind(null,e[1]),Rn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=Oe,o=Rn();if(Le){if(t===void 0)throw Error(s(407));t=t()}else{if(t=n(),Qe===null)throw Error(s(349));(_t&30)!==0||Ni(r,n,t)}o.memoizedState=t;var a={value:t,getSnapshot:n};return o.queue=a,Ii(Mi.bind(null,r,a,e),[e]),r.flags|=2048,Ir(9,Ti.bind(null,r,a,t,n),void 0,null),t},useId:function(){var e=Rn(),n=Qe.identifierPrefix;if(Le){var t=Dn,r=An;t=(r&~(1<<32-kn(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=Rr++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=kp++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Np={readContext:vn,useCallback:Vi,useContext:vn,useEffect:pl,useImperativeHandle:Di,useInsertionEffect:Oi,useLayoutEffect:zi,useMemo:Fi,useReducer:cl,useRef:Li,useState:function(){return cl(Lr)},useDebugValue:fl,useDeferredValue:function(e){var n=wn();return Wi(n,Ue.memoizedState,e)},useTransition:function(){var e=cl(Lr)[0],n=wn().memoizedState;return[e,n]},useMutableSource:Ei,useSyncExternalStore:ji,useId:Bi,unstable_isNewReconciler:!1},Tp={readContext:vn,useCallback:Vi,useContext:vn,useEffect:pl,useImperativeHandle:Di,useInsertionEffect:Oi,useLayoutEffect:zi,useMemo:Fi,useReducer:dl,useRef:Li,useState:function(){return dl(Lr)},useDebugValue:fl,useDeferredValue:function(e){var n=wn();return Ue===null?n.memoizedState=e:Wi(n,Ue.memoizedState,e)},useTransition:function(){var e=dl(Lr)[0],n=wn().memoizedState;return[e,n]},useMutableSource:Ei,useSyncExternalStore:ji,useId:Bi,unstable_isNewReconciler:!1};function En(e,n){if(e&&e.defaultProps){n=B({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function ml(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:B({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Do={isMounted:function(e){return(e=e._reactInternals)?yt(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=rn(),o=it(e),a=Fn(r,o);a.payload=n,t!=null&&(a.callback=t),n=ot(e,a,o),n!==null&&(Tn(n,e,o,r),Po(n,e,o))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=rn(),o=it(e),a=Fn(r,o);a.tag=1,a.payload=n,t!=null&&(a.callback=t),n=ot(e,a,o),n!==null&&(Tn(n,e,o,r),Po(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=rn(),r=it(e),o=Fn(t,r);o.tag=2,n!=null&&(o.callback=n),n=ot(e,o,r),n!==null&&(Tn(n,e,r,t),Po(n,e,r))}};function Gi(e,n,t,r,o,a,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,u):n.prototype&&n.prototype.isPureReactComponent?!Cr(t,r)||!Cr(o,a):!0}function Qi(e,n,t){var r=!1,o=nt,a=n.contextType;return typeof a=="object"&&a!==null?a=vn(a):(o=an(n)?wt:Je.current,r=n.contextTypes,a=(r=r!=null)?Wt(e,o):nt),n=new n(t,a),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Do,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=a),n}function Yi(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Do.enqueueReplaceState(n,n.state,null)}function hl(e,n,t,r){var o=e.stateNode;o.props=t,o.state=e.memoizedState,o.refs={},nl(e);var a=n.contextType;typeof a=="object"&&a!==null?o.context=vn(a):(a=an(n)?wt:Je.current,o.context=Wt(e,a)),o.state=e.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(ml(e,n,a,t),o.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(n=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),n!==o.state&&Do.enqueueReplaceState(o,o.state,null),bo(e,t,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Kt(e,n){try{var t="",r=n;do t+=he(r),r=r.return;while(r);var o=t}catch(a){o=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:n,stack:o,digest:null}}function gl(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function yl(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Mp=typeof WeakMap=="function"?WeakMap:Map;function Ki(e,n,t){t=Fn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){$o||($o=!0,Rl=r),yl(e,n)},t}function qi(e,n,t){t=Fn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=n.value;t.payload=function(){return r(o)},t.callback=function(){yl(e,n)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(t.callback=function(){yl(e,n),typeof r!="function"&&(lt===null?lt=new Set([this]):lt.add(this));var u=n.stack;this.componentDidCatch(n.value,{componentStack:u!==null?u:""})}),t}function Xi(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Mp;var o=new Set;r.set(n,o)}else o=r.get(n),o===void 0&&(o=new Set,r.set(n,o));o.has(t)||(o.add(t),e=Up.bind(null,e,n,t),n.then(e,e))}function Ji(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Zi(e,n,t,r,o){return(e.mode&1)===0?(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Fn(-1,1),n.tag=2,ot(t,n,1))),t.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var Pp=ne.ReactCurrentOwner,ln=!1;function tn(e,n,t,r){n.child=e===null?wi(n,null,t,r):$t(n,e.child,t,r)}function eu(e,n,t,r,o){t=t.render;var a=n.ref;return Qt(n,o),r=il(e,n,t,r,a,o),t=ul(),e!==null&&!ln?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~o,Wn(e,n,o)):(Le&&t&&$a(n),n.flags|=1,tn(e,n,r,o),n.child)}function nu(e,n,t,r,o){if(e===null){var a=t.type;return typeof a=="function"&&!Vl(a)&&a.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=a,tu(e,n,a,r,o)):(e=Xo(t.type,null,r,n,n.mode,o),e.ref=n.ref,e.return=n,n.child=e)}if(a=e.child,(e.lanes&o)===0){var u=a.memoizedProps;if(t=t.compare,t=t!==null?t:Cr,t(u,r)&&e.ref===n.ref)return Wn(e,n,o)}return n.flags|=1,e=ct(a,r),e.ref=n.ref,e.return=n,n.child=e}function tu(e,n,t,r,o){if(e!==null){var a=e.memoizedProps;if(Cr(a,r)&&e.ref===n.ref)if(ln=!1,n.pendingProps=r=a,(e.lanes&o)!==0)(e.flags&131072)!==0&&(ln=!0);else return n.lanes=e.lanes,Wn(e,n,o)}return vl(e,n,t,r,o)}function ru(e,n,t){var r=n.pendingProps,o=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((n.mode&1)===0)n.memoizedState={baseLanes:0,cachePool:null,transitions:null},Pe(Xt,mn),mn|=t;else{if((t&1073741824)===0)return e=a!==null?a.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,Pe(Xt,mn),mn|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:t,Pe(Xt,mn),mn|=r}else a!==null?(r=a.baseLanes|t,n.memoizedState=null):r=t,Pe(Xt,mn),mn|=r;return tn(e,n,o,t),n.child}function ou(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function vl(e,n,t,r,o){var a=an(t)?wt:Je.current;return a=Wt(n,a),Qt(n,o),t=il(e,n,t,r,a,o),r=ul(),e!==null&&!ln?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~o,Wn(e,n,o)):(Le&&r&&$a(n),n.flags|=1,tn(e,n,t,o),n.child)}function au(e,n,t,r,o){if(an(t)){var a=!0;ko(n)}else a=!1;if(Qt(n,o),n.stateNode===null)Fo(e,n),Qi(n,t,r),hl(n,t,r,o),r=!0;else if(e===null){var u=n.stateNode,d=n.memoizedProps;u.props=d;var p=u.context,C=t.contextType;typeof C=="object"&&C!==null?C=vn(C):(C=an(t)?wt:Je.current,C=Wt(n,C));var b=t.getDerivedStateFromProps,L=typeof b=="function"||typeof u.getSnapshotBeforeUpdate=="function";L||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(d!==r||p!==C)&&Yi(n,u,r,C),rt=!1;var M=n.memoizedState;u.state=M,bo(n,r,u,o),p=n.memoizedState,d!==r||M!==p||on.current||rt?(typeof b=="function"&&(ml(n,t,b,r),p=n.memoizedState),(d=rt||Gi(n,t,d,r,M,p,C))?(L||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=p),u.props=r,u.state=p,u.context=C,r=d):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Si(e,n),d=n.memoizedProps,C=n.type===n.elementType?d:En(n.type,d),u.props=C,L=n.pendingProps,M=u.context,p=t.contextType,typeof p=="object"&&p!==null?p=vn(p):(p=an(t)?wt:Je.current,p=Wt(n,p));var H=t.getDerivedStateFromProps;(b=typeof H=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(d!==L||M!==p)&&Yi(n,u,r,p),rt=!1,M=n.memoizedState,u.state=M,bo(n,r,u,o);var Y=n.memoizedState;d!==L||M!==Y||on.current||rt?(typeof H=="function"&&(ml(n,t,H,r),Y=n.memoizedState),(C=rt||Gi(n,t,C,r,M,Y,p)||!1)?(b||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,Y,p),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,Y,p)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||d===e.memoizedProps&&M===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&M===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=Y),u.props=r,u.state=Y,u.context=p,r=C):(typeof u.componentDidUpdate!="function"||d===e.memoizedProps&&M===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&M===e.memoizedState||(n.flags|=1024),r=!1)}return wl(e,n,t,r,a,o)}function wl(e,n,t,r,o,a){ou(e,n);var u=(n.flags&128)!==0;if(!r&&!u)return o&&ci(n,t,!1),Wn(e,n,a);r=n.stateNode,Pp.current=n;var d=u&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&u?(n.child=$t(n,e.child,null,a),n.child=$t(n,null,d,a)):tn(e,n,d,a),n.memoizedState=r.state,o&&ci(n,t,!0),n.child}function lu(e){var n=e.stateNode;n.pendingContext?ii(e,n.pendingContext,n.pendingContext!==n.context):n.context&&ii(e,n.context,!1),tl(e,n.containerInfo)}function su(e,n,t,r,o){return Ht(),Ka(o),n.flags|=256,tn(e,n,t,r),n.child}var Cl={dehydrated:null,treeContext:null,retryLane:0};function Sl(e){return{baseLanes:e,cachePool:null,transitions:null}}function iu(e,n,t){var r=n.pendingProps,o=Ie.current,a=!1,u=(n.flags&128)!==0,d;if((d=u)||(d=e!==null&&e.memoizedState===null?!1:(o&2)!==0),d?(a=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),Pe(Ie,o&1),e===null)return Ya(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((n.mode&1)===0?n.lanes=1:e.data==="$!"?n.lanes=8:n.lanes=1073741824,null):(u=r.children,e=r.fallback,a?(r=n.mode,a=n.child,u={mode:"hidden",children:u},(r&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=u):a=Jo(u,r,0,null),e=Mt(e,r,t,null),a.return=n,e.return=n,a.sibling=e,n.child=a,n.child.memoizedState=Sl(t),n.memoizedState=Cl,e):kl(n,u));if(o=e.memoizedState,o!==null&&(d=o.dehydrated,d!==null))return bp(e,n,u,r,d,o,t);if(a){a=r.fallback,u=n.mode,o=e.child,d=o.sibling;var p={mode:"hidden",children:r.children};return(u&1)===0&&n.child!==o?(r=n.child,r.childLanes=0,r.pendingProps=p,n.deletions=null):(r=ct(o,p),r.subtreeFlags=o.subtreeFlags&14680064),d!==null?a=ct(d,a):(a=Mt(a,u,t,null),a.flags|=2),a.return=n,r.return=n,r.sibling=a,n.child=r,r=a,a=n.child,u=e.child.memoizedState,u=u===null?Sl(t):{baseLanes:u.baseLanes|t,cachePool:null,transitions:u.transitions},a.memoizedState=u,a.childLanes=e.childLanes&~t,n.memoizedState=Cl,r}return a=e.child,e=a.sibling,r=ct(a,{mode:"visible",children:r.children}),(n.mode&1)===0&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function kl(e,n){return n=Jo({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Vo(e,n,t,r){return r!==null&&Ka(r),$t(n,e.child,null,t),e=kl(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function bp(e,n,t,r,o,a,u){if(t)return n.flags&256?(n.flags&=-257,r=gl(Error(s(422))),Vo(e,n,u,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(a=r.fallback,o=n.mode,r=Jo({mode:"visible",children:r.children},o,0,null),a=Mt(a,o,u,null),a.flags|=2,r.return=n,a.return=n,r.sibling=a,n.child=r,(n.mode&1)!==0&&$t(n,e.child,null,u),n.child.memoizedState=Sl(u),n.memoizedState=Cl,a);if((n.mode&1)===0)return Vo(e,n,u,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var d=r.dgst;return r=d,a=Error(s(419)),r=gl(a,r,void 0),Vo(e,n,u,r)}if(d=(u&e.childLanes)!==0,ln||d){if(r=Qe,r!==null){switch(u&-u){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|u))!==0?0:o,o!==0&&o!==a.retryLane&&(a.retryLane=o,Vn(e,o),Tn(r,e,o,-1))}return Dl(),r=gl(Error(s(421))),Vo(e,n,u,r)}return o.data==="$?"?(n.flags|=128,n.child=e.child,n=Hp.bind(null,e),o._reactRetry=n,null):(e=a.treeContext,fn=Zn(o.nextSibling),pn=n,Le=!0,_n=null,e!==null&&(gn[yn++]=An,gn[yn++]=Dn,gn[yn++]=Ct,An=e.id,Dn=e.overflow,Ct=n),n=kl(n,r.children),n.flags|=4096,n)}function uu(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Za(e.return,n,t)}function xl(e,n,t,r,o){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:o}:(a.isBackwards=n,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=t,a.tailMode=o)}function cu(e,n,t){var r=n.pendingProps,o=r.revealOrder,a=r.tail;if(tn(e,n,r.children,t),r=Ie.current,(r&2)!==0)r=r&1|2,n.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&uu(e,t,n);else if(e.tag===19)uu(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Pe(Ie,r),(n.mode&1)===0)n.memoizedState=null;else switch(o){case"forwards":for(t=n.child,o=null;t!==null;)e=t.alternate,e!==null&&Ro(e)===null&&(o=t),t=t.sibling;t=o,t===null?(o=n.child,n.child=null):(o=t.sibling,t.sibling=null),xl(n,!1,o,t,a);break;case"backwards":for(t=null,o=n.child,n.child=null;o!==null;){if(e=o.alternate,e!==null&&Ro(e)===null){n.child=o;break}e=o.sibling,o.sibling=t,t=o,o=e}xl(n,!0,t,null,a);break;case"together":xl(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Fo(e,n){(n.mode&1)===0&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Wn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Et|=n.lanes,(t&n.childLanes)===0)return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,t=ct(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=ct(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Rp(e,n,t){switch(n.tag){case 3:lu(n),Ht();break;case 5:_i(n);break;case 1:an(n.type)&&ko(n);break;case 4:tl(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,o=n.memoizedProps.value;Pe(To,r._currentValue),r._currentValue=o;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(Pe(Ie,Ie.current&1),n.flags|=128,null):(t&n.child.childLanes)!==0?iu(e,n,t):(Pe(Ie,Ie.current&1),e=Wn(e,n,t),e!==null?e.sibling:null);Pe(Ie,Ie.current&1);break;case 19:if(r=(t&n.childLanes)!==0,(e.flags&128)!==0){if(r)return cu(e,n,t);n.flags|=128}if(o=n.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Pe(Ie,Ie.current),r)break;return null;case 22:case 23:return n.lanes=0,ru(e,n,t)}return Wn(e,n,t)}var du,_l,pu,fu;du=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}},_l=function(){},pu=function(e,n,t,r){var o=e.memoizedProps;if(o!==r){e=n.stateNode,xt(bn.current);var a=null;switch(t){case"input":o=Xe(e,o),r=Xe(e,r),a=[];break;case"select":o=B({},o,{value:void 0}),r=B({},r,{value:void 0}),a=[];break;case"textarea":o=rr(e,o),r=rr(e,r),a=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=wo)}Me(t,r);var u;t=null;for(C in o)if(!r.hasOwnProperty(C)&&o.hasOwnProperty(C)&&o[C]!=null)if(C==="style"){var d=o[C];for(u in d)d.hasOwnProperty(u)&&(t||(t={}),t[u]="")}else C!=="dangerouslySetInnerHTML"&&C!=="children"&&C!=="suppressContentEditableWarning"&&C!=="suppressHydrationWarning"&&C!=="autoFocus"&&(g.hasOwnProperty(C)?a||(a=[]):(a=a||[]).push(C,null));for(C in r){var p=r[C];if(d=o?.[C],r.hasOwnProperty(C)&&p!==d&&(p!=null||d!=null))if(C==="style")if(d){for(u in d)!d.hasOwnProperty(u)||p&&p.hasOwnProperty(u)||(t||(t={}),t[u]="");for(u in p)p.hasOwnProperty(u)&&d[u]!==p[u]&&(t||(t={}),t[u]=p[u])}else t||(a||(a=[]),a.push(C,t)),t=p;else C==="dangerouslySetInnerHTML"?(p=p?p.__html:void 0,d=d?d.__html:void 0,p!=null&&d!==p&&(a=a||[]).push(C,p)):C==="children"?typeof p!="string"&&typeof p!="number"||(a=a||[]).push(C,""+p):C!=="suppressContentEditableWarning"&&C!=="suppressHydrationWarning"&&(g.hasOwnProperty(C)?(p!=null&&C==="onScroll"&&be("scroll",e),a||d===p||(a=[])):(a=a||[]).push(C,p))}t&&(a=a||[]).push("style",t);var C=a;(n.updateQueue=C)&&(n.flags|=4)}},fu=function(e,n,t,r){t!==r&&(n.flags|=4)};function Or(e,n){if(!Le)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function en(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var o=e.child;o!==null;)t|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)t|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function Lp(e,n,t){var r=n.pendingProps;switch(Ga(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(n),null;case 1:return an(n.type)&&So(),en(n),null;case 3:return r=n.stateNode,Yt(),Re(on),Re(Je),al(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(jo(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_n!==null&&(Ol(_n),_n=null))),_l(e,n),en(n),null;case 5:rl(n);var o=xt(Pr.current);if(t=n.type,e!==null&&n.stateNode!=null)pu(e,n,t,r,o),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(s(166));return en(n),null}if(e=xt(bn.current),jo(n)){r=n.stateNode,t=n.type;var a=n.memoizedProps;switch(r[Pn]=n,r[Er]=a,e=(n.mode&1)!==0,t){case"dialog":be("cancel",r),be("close",r);break;case"iframe":case"object":case"embed":be("load",r);break;case"video":case"audio":for(o=0;o<kr.length;o++)be(kr[o],r);break;case"source":be("error",r);break;case"img":case"image":case"link":be("error",r),be("load",r);break;case"details":be("toggle",r);break;case"input":In(r,a),be("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},be("invalid",r);break;case"textarea":Gr(r,a),be("invalid",r)}Me(t,a),o=null;for(var u in a)if(a.hasOwnProperty(u)){var d=a[u];u==="children"?typeof d=="string"?r.textContent!==d&&(a.suppressHydrationWarning!==!0&&vo(r.textContent,d,e),o=["children",d]):typeof d=="number"&&r.textContent!==""+d&&(a.suppressHydrationWarning!==!0&&vo(r.textContent,d,e),o=["children",""+d]):g.hasOwnProperty(u)&&d!=null&&u==="onScroll"&&be("scroll",r)}switch(t){case"input":N(r),$r(r,a,!0);break;case"textarea":N(r),Yr(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=wo)}r=o,n.updateQueue=r,r!==null&&(n.flags|=4)}else{u=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Kr(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=u.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=u.createElement(t,{is:r.is}):(e=u.createElement(t),t==="select"&&(u=e,r.multiple?u.multiple=!0:r.size&&(u.size=r.size))):e=u.createElementNS(e,t),e[Pn]=n,e[Er]=r,du(e,n,!1,!1),n.stateNode=e;e:{switch(u=Fe(t,r),t){case"dialog":be("cancel",e),be("close",e),o=r;break;case"iframe":case"object":case"embed":be("load",e),o=r;break;case"video":case"audio":for(o=0;o<kr.length;o++)be(kr[o],e);o=r;break;case"source":be("error",e),o=r;break;case"img":case"image":case"link":be("error",e),be("load",e),o=r;break;case"details":be("toggle",e),o=r;break;case"input":In(e,r),o=Xe(e,r),be("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=B({},r,{value:void 0}),be("invalid",e);break;case"textarea":Gr(e,r),o=rr(e,r),be("invalid",e);break;default:o=r}Me(t,o),d=o;for(a in d)if(d.hasOwnProperty(a)){var p=d[a];a==="style"?U(e,p):a==="dangerouslySetInnerHTML"?(p=p?p.__html:void 0,p!=null&&qr(e,p)):a==="children"?typeof p=="string"?(t!=="textarea"||p!=="")&&mt(e,p):typeof p=="number"&&mt(e,""+p):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(g.hasOwnProperty(a)?p!=null&&a==="onScroll"&&be("scroll",e):p!=null&&Z(e,a,p,u))}switch(t){case"input":N(e),$r(e,r,!1);break;case"textarea":N(e),Yr(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Se(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?Hn(e,!!r.multiple,a,!1):r.defaultValue!=null&&Hn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=wo)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return en(n),null;case 6:if(e&&n.stateNode!=null)fu(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=xt(Pr.current),xt(bn.current),jo(n)){if(r=n.stateNode,t=n.memoizedProps,r[Pn]=n,(a=r.nodeValue!==t)&&(e=pn,e!==null))switch(e.tag){case 3:vo(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&vo(r.nodeValue,t,(e.mode&1)!==0)}a&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[Pn]=n,n.stateNode=r}return en(n),null;case 13:if(Re(Ie),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Le&&fn!==null&&(n.mode&1)!==0&&(n.flags&128)===0)gi(),Ht(),n.flags|=98560,a=!1;else if(a=jo(n),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(s(318));if(a=n.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));a[Pn]=n}else Ht(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),a=!1}else _n!==null&&(Ol(_n),_n=null),a=!0;if(!a)return n.flags&65536?n:null}return(n.flags&128)!==0?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,(n.mode&1)!==0&&(e===null||(Ie.current&1)!==0?He===0&&(He=3):Dl())),n.updateQueue!==null&&(n.flags|=4),en(n),null);case 4:return Yt(),_l(e,n),e===null&&xr(n.stateNode.containerInfo),en(n),null;case 10:return Ja(n.type._context),en(n),null;case 17:return an(n.type)&&So(),en(n),null;case 19:if(Re(Ie),a=n.memoizedState,a===null)return en(n),null;if(r=(n.flags&128)!==0,u=a.rendering,u===null)if(r)Or(a,!1);else{if(He!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(u=Ro(e),u!==null){for(n.flags|=128,Or(a,!1),r=u.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)a=t,e=r,a.flags&=14680066,u=a.alternate,u===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=u.childLanes,a.lanes=u.lanes,a.child=u.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=u.memoizedProps,a.memoizedState=u.memoizedState,a.updateQueue=u.updateQueue,a.type=u.type,e=u.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return Pe(Ie,Ie.current&1|2),n.child}e=e.sibling}a.tail!==null&&Ae()>Jt&&(n.flags|=128,r=!0,Or(a,!1),n.lanes=4194304)}else{if(!r)if(e=Ro(u),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),Or(a,!0),a.tail===null&&a.tailMode==="hidden"&&!u.alternate&&!Le)return en(n),null}else 2*Ae()-a.renderingStartTime>Jt&&t!==1073741824&&(n.flags|=128,r=!0,Or(a,!1),n.lanes=4194304);a.isBackwards?(u.sibling=n.child,n.child=u):(t=a.last,t!==null?t.sibling=u:n.child=u,a.last=u)}return a.tail!==null?(n=a.tail,a.rendering=n,a.tail=n.sibling,a.renderingStartTime=Ae(),n.sibling=null,t=Ie.current,Pe(Ie,r?t&1|2:t&1),n):(en(n),null);case 22:case 23:return Al(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&(n.mode&1)!==0?(mn&1073741824)!==0&&(en(n),n.subtreeFlags&6&&(n.flags|=8192)):en(n),null;case 24:return null;case 25:return null}throw Error(s(156,n.tag))}function Ip(e,n){switch(Ga(n),n.tag){case 1:return an(n.type)&&So(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Yt(),Re(on),Re(Je),al(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 5:return rl(n),null;case 13:if(Re(Ie),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ht()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Re(Ie),null;case 4:return Yt(),null;case 10:return Ja(n.type._context),null;case 22:case 23:return Al(),null;case 24:return null;default:return null}}var Wo=!1,nn=!1,Op=typeof WeakSet=="function"?WeakSet:Set,G=null;function qt(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){ze(e,n,r)}else t.current=null}function El(e,n,t){try{t()}catch(r){ze(e,n,r)}}var mu=!1;function zp(e,n){if(Aa=lo,e=Gs(),Ma(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var o=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{t.nodeType,a.nodeType}catch{t=null;break e}var u=0,d=-1,p=-1,C=0,b=0,L=e,M=null;n:for(;;){for(var H;L!==t||o!==0&&L.nodeType!==3||(d=u+o),L!==a||r!==0&&L.nodeType!==3||(p=u+r),L.nodeType===3&&(u+=L.nodeValue.length),(H=L.firstChild)!==null;)M=L,L=H;for(;;){if(L===e)break n;if(M===t&&++C===o&&(d=u),M===a&&++b===r&&(p=u),(H=L.nextSibling)!==null)break;L=M,M=L.parentNode}L=H}t=d===-1||p===-1?null:{start:d,end:p}}else t=null}t=t||{start:0,end:0}}else t=null;for(Da={focusedElem:e,selectionRange:t},lo=!1,G=n;G!==null;)if(n=G,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,G=e;else for(;G!==null;){n=G;try{var Y=n.alternate;if((n.flags&1024)!==0)switch(n.tag){case 0:case 11:case 15:break;case 1:if(Y!==null){var q=Y.memoizedProps,De=Y.memoizedState,h=n.stateNode,f=h.getSnapshotBeforeUpdate(n.elementType===n.type?q:En(n.type,q),De);h.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var v=n.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(z){ze(n,n.return,z)}if(e=n.sibling,e!==null){e.return=n.return,G=e;break}G=n.return}return Y=mu,mu=!1,Y}function zr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var a=o.destroy;o.destroy=void 0,a!==void 0&&El(n,t,a)}o=o.next}while(o!==r)}}function Bo(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function jl(e){var n=e.ref;if(n!==null){var t=e.stateNode;e.tag,e=t,typeof n=="function"?n(e):n.current=e}}function hu(e){var n=e.alternate;n!==null&&(e.alternate=null,hu(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Pn],delete n[Er],delete n[Ba],delete n[vp],delete n[wp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function gu(e){return e.tag===5||e.tag===3||e.tag===4}function yu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||gu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Nl(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=wo));else if(r!==4&&(e=e.child,e!==null))for(Nl(e,n,t),e=e.sibling;e!==null;)Nl(e,n,t),e=e.sibling}function Tl(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Tl(e,n,t),e=e.sibling;e!==null;)Tl(e,n,t),e=e.sibling}var Ke=null,jn=!1;function at(e,n,t){for(t=t.child;t!==null;)vu(e,n,t),t=t.sibling}function vu(e,n,t){if(Mn&&typeof Mn.onCommitFiberUnmount=="function")try{Mn.onCommitFiberUnmount(eo,t)}catch{}switch(t.tag){case 5:nn||qt(t,n);case 6:var r=Ke,o=jn;Ke=null,at(e,n,t),Ke=r,jn=o,Ke!==null&&(jn?(e=Ke,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):Ke.removeChild(t.stateNode));break;case 18:Ke!==null&&(jn?(e=Ke,t=t.stateNode,e.nodeType===8?Wa(e.parentNode,t):e.nodeType===1&&Wa(e,t),mr(e)):Wa(Ke,t.stateNode));break;case 4:r=Ke,o=jn,Ke=t.stateNode.containerInfo,jn=!0,at(e,n,t),Ke=r,jn=o;break;case 0:case 11:case 14:case 15:if(!nn&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var a=o,u=a.destroy;a=a.tag,u!==void 0&&((a&2)!==0||(a&4)!==0)&&El(t,n,u),o=o.next}while(o!==r)}at(e,n,t);break;case 1:if(!nn&&(qt(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(d){ze(t,n,d)}at(e,n,t);break;case 21:at(e,n,t);break;case 22:t.mode&1?(nn=(r=nn)||t.memoizedState!==null,at(e,n,t),nn=r):at(e,n,t);break;default:at(e,n,t)}}function wu(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new Op),n.forEach(function(r){var o=$p.bind(null,e,r);t.has(r)||(t.add(r),r.then(o,o))})}}function Nn(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var o=t[r];try{var a=e,u=n,d=u;e:for(;d!==null;){switch(d.tag){case 5:Ke=d.stateNode,jn=!1;break e;case 3:Ke=d.stateNode.containerInfo,jn=!0;break e;case 4:Ke=d.stateNode.containerInfo,jn=!0;break e}d=d.return}if(Ke===null)throw Error(s(160));vu(a,u,o),Ke=null,jn=!1;var p=o.alternate;p!==null&&(p.return=null),o.return=null}catch(C){ze(o,n,C)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Cu(n,e),n=n.sibling}function Cu(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Nn(n,e),Ln(e),r&4){try{zr(3,e,e.return),Bo(3,e)}catch(q){ze(e,e.return,q)}try{zr(5,e,e.return)}catch(q){ze(e,e.return,q)}}break;case 1:Nn(n,e),Ln(e),r&512&&t!==null&&qt(t,t.return);break;case 5:if(Nn(n,e),Ln(e),r&512&&t!==null&&qt(t,t.return),e.flags&32){var o=e.stateNode;try{mt(o,"")}catch(q){ze(e,e.return,q)}}if(r&4&&(o=e.stateNode,o!=null)){var a=e.memoizedProps,u=t!==null?t.memoizedProps:a,d=e.type,p=e.updateQueue;if(e.updateQueue=null,p!==null)try{d==="input"&&a.type==="radio"&&a.name!=null&&Hr(o,a),Fe(d,u);var C=Fe(d,a);for(u=0;u<p.length;u+=2){var b=p[u],L=p[u+1];b==="style"?U(o,L):b==="dangerouslySetInnerHTML"?qr(o,L):b==="children"?mt(o,L):Z(o,b,L,C)}switch(d){case"input":nr(o,a);break;case"textarea":Qr(o,a);break;case"select":var M=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!a.multiple;var H=a.value;H!=null?Hn(o,!!a.multiple,H,!1):M!==!!a.multiple&&(a.defaultValue!=null?Hn(o,!!a.multiple,a.defaultValue,!0):Hn(o,!!a.multiple,a.multiple?[]:"",!1))}o[Er]=a}catch(q){ze(e,e.return,q)}}break;case 6:if(Nn(n,e),Ln(e),r&4){if(e.stateNode===null)throw Error(s(162));o=e.stateNode,a=e.memoizedProps;try{o.nodeValue=a}catch(q){ze(e,e.return,q)}}break;case 3:if(Nn(n,e),Ln(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{mr(n.containerInfo)}catch(q){ze(e,e.return,q)}break;case 4:Nn(n,e),Ln(e);break;case 13:Nn(n,e),Ln(e),o=e.child,o.flags&8192&&(a=o.memoizedState!==null,o.stateNode.isHidden=a,!a||o.alternate!==null&&o.alternate.memoizedState!==null||(bl=Ae())),r&4&&wu(e);break;case 22:if(b=t!==null&&t.memoizedState!==null,e.mode&1?(nn=(C=nn)||b,Nn(n,e),nn=C):Nn(n,e),Ln(e),r&8192){if(C=e.memoizedState!==null,(e.stateNode.isHidden=C)&&!b&&(e.mode&1)!==0)for(G=e,b=e.child;b!==null;){for(L=G=b;G!==null;){switch(M=G,H=M.child,M.tag){case 0:case 11:case 14:case 15:zr(4,M,M.return);break;case 1:qt(M,M.return);var Y=M.stateNode;if(typeof Y.componentWillUnmount=="function"){r=M,t=M.return;try{n=r,Y.props=n.memoizedProps,Y.state=n.memoizedState,Y.componentWillUnmount()}catch(q){ze(r,t,q)}}break;case 5:qt(M,M.return);break;case 22:if(M.memoizedState!==null){xu(L);continue}}H!==null?(H.return=M,G=H):xu(L)}b=b.sibling}e:for(b=null,L=e;;){if(L.tag===5){if(b===null){b=L;try{o=L.stateNode,C?(a=o.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(d=L.stateNode,p=L.memoizedProps.style,u=p!=null&&p.hasOwnProperty("display")?p.display:null,d.style.display=V("display",u))}catch(q){ze(e,e.return,q)}}}else if(L.tag===6){if(b===null)try{L.stateNode.nodeValue=C?"":L.memoizedProps}catch(q){ze(e,e.return,q)}}else if((L.tag!==22&&L.tag!==23||L.memoizedState===null||L===e)&&L.child!==null){L.child.return=L,L=L.child;continue}if(L===e)break e;for(;L.sibling===null;){if(L.return===null||L.return===e)break e;b===L&&(b=null),L=L.return}b===L&&(b=null),L.sibling.return=L.return,L=L.sibling}}break;case 19:Nn(n,e),Ln(e),r&4&&wu(e);break;case 21:break;default:Nn(n,e),Ln(e)}}function Ln(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(gu(t)){var r=t;break e}t=t.return}throw Error(s(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(mt(o,""),r.flags&=-33);var a=yu(e);Tl(e,a,o);break;case 3:case 4:var u=r.stateNode.containerInfo,d=yu(e);Nl(e,d,u);break;default:throw Error(s(161))}}catch(p){ze(e,e.return,p)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Ap(e,n,t){G=e,Su(e)}function Su(e,n,t){for(var r=(e.mode&1)!==0;G!==null;){var o=G,a=o.child;if(o.tag===22&&r){var u=o.memoizedState!==null||Wo;if(!u){var d=o.alternate,p=d!==null&&d.memoizedState!==null||nn;d=Wo;var C=nn;if(Wo=u,(nn=p)&&!C)for(G=o;G!==null;)u=G,p=u.child,u.tag===22&&u.memoizedState!==null?_u(o):p!==null?(p.return=u,G=p):_u(o);for(;a!==null;)G=a,Su(a),a=a.sibling;G=o,Wo=d,nn=C}ku(e)}else(o.subtreeFlags&8772)!==0&&a!==null?(a.return=o,G=a):ku(e)}}function ku(e){for(;G!==null;){var n=G;if((n.flags&8772)!==0){var t=n.alternate;try{if((n.flags&8772)!==0)switch(n.tag){case 0:case 11:case 15:nn||Bo(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!nn)if(t===null)r.componentDidMount();else{var o=n.elementType===n.type?t.memoizedProps:En(n.type,t.memoizedProps);r.componentDidUpdate(o,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=n.updateQueue;a!==null&&xi(n,a,r);break;case 3:var u=n.updateQueue;if(u!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}xi(n,u,t)}break;case 5:var d=n.stateNode;if(t===null&&n.flags&4){t=d;var p=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":p.autoFocus&&t.focus();break;case"img":p.src&&(t.src=p.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var C=n.alternate;if(C!==null){var b=C.memoizedState;if(b!==null){var L=b.dehydrated;L!==null&&mr(L)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}nn||n.flags&512&&jl(n)}catch(M){ze(n,n.return,M)}}if(n===e){G=null;break}if(t=n.sibling,t!==null){t.return=n.return,G=t;break}G=n.return}}function xu(e){for(;G!==null;){var n=G;if(n===e){G=null;break}var t=n.sibling;if(t!==null){t.return=n.return,G=t;break}G=n.return}}function _u(e){for(;G!==null;){var n=G;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{Bo(4,n)}catch(p){ze(n,t,p)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var o=n.return;try{r.componentDidMount()}catch(p){ze(n,o,p)}}var a=n.return;try{jl(n)}catch(p){ze(n,a,p)}break;case 5:var u=n.return;try{jl(n)}catch(p){ze(n,u,p)}}}catch(p){ze(n,n.return,p)}if(n===e){G=null;break}var d=n.sibling;if(d!==null){d.return=n.return,G=d;break}G=n.return}}var Dp=Math.ceil,Uo=ne.ReactCurrentDispatcher,Ml=ne.ReactCurrentOwner,Cn=ne.ReactCurrentBatchConfig,_e=0,Qe=null,We=null,qe=0,mn=0,Xt=et(0),He=0,Ar=null,Et=0,Ho=0,Pl=0,Dr=null,sn=null,bl=0,Jt=1/0,Bn=null,$o=!1,Rl=null,lt=null,Go=!1,st=null,Qo=0,Vr=0,Ll=null,Yo=-1,Ko=0;function rn(){return(_e&6)!==0?Ae():Yo!==-1?Yo:Yo=Ae()}function it(e){return(e.mode&1)===0?1:(_e&2)!==0&&qe!==0?qe&-qe:Sp.transition!==null?(Ko===0&&(Ko=ys()),Ko):(e=Te,e!==0||(e=window.event,e=e===void 0?16:js(e.type)),e)}function Tn(e,n,t,r){if(50<Vr)throw Vr=0,Ll=null,Error(s(185));ur(e,t,r),((_e&2)===0||e!==Qe)&&(e===Qe&&((_e&2)===0&&(Ho|=t),He===4&&ut(e,qe)),un(e,r),t===1&&_e===0&&(n.mode&1)===0&&(Jt=Ae()+500,xo&&tt()))}function un(e,n){var t=e.callbackNode;Sd(e,n);var r=ro(e,e===Qe?qe:0);if(r===0)t!==null&&ms(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&ms(t),n===1)e.tag===0?Cp(ju.bind(null,e)):di(ju.bind(null,e)),gp(function(){(_e&6)===0&&tt()}),t=null;else{switch(vs(r)){case 1:t=pa;break;case 4:t=hs;break;case 16:t=Zr;break;case 536870912:t=gs;break;default:t=Zr}t=Iu(t,Eu.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Eu(e,n){if(Yo=-1,Ko=0,(_e&6)!==0)throw Error(s(327));var t=e.callbackNode;if(Zt()&&e.callbackNode!==t)return null;var r=ro(e,e===Qe?qe:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||n)n=qo(e,r);else{n=r;var o=_e;_e|=2;var a=Tu();(Qe!==e||qe!==n)&&(Bn=null,Jt=Ae()+500,Nt(e,n));do try{Wp();break}catch(d){Nu(e,d)}while(!0);Xa(),Uo.current=a,_e=o,We!==null?n=0:(Qe=null,qe=0,n=He)}if(n!==0){if(n===2&&(o=fa(e),o!==0&&(r=o,n=Il(e,o))),n===1)throw t=Ar,Nt(e,0),ut(e,r),un(e,Ae()),t;if(n===6)ut(e,r);else{if(o=e.current.alternate,(r&30)===0&&!Vp(o)&&(n=qo(e,r),n===2&&(a=fa(e),a!==0&&(r=a,n=Il(e,a))),n===1))throw t=Ar,Nt(e,0),ut(e,r),un(e,Ae()),t;switch(e.finishedWork=o,e.finishedLanes=r,n){case 0:case 1:throw Error(s(345));case 2:Tt(e,sn,Bn);break;case 3:if(ut(e,r),(r&130023424)===r&&(n=bl+500-Ae(),10<n)){if(ro(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){rn(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Fa(Tt.bind(null,e,sn,Bn),n);break}Tt(e,sn,Bn);break;case 4:if(ut(e,r),(r&4194240)===r)break;for(n=e.eventTimes,o=-1;0<r;){var u=31-kn(r);a=1<<u,u=n[u],u>o&&(o=u),r&=~a}if(r=o,r=Ae()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Dp(r/1960))-r,10<r){e.timeoutHandle=Fa(Tt.bind(null,e,sn,Bn),r);break}Tt(e,sn,Bn);break;case 5:Tt(e,sn,Bn);break;default:throw Error(s(329))}}}return un(e,Ae()),e.callbackNode===t?Eu.bind(null,e):null}function Il(e,n){var t=Dr;return e.current.memoizedState.isDehydrated&&(Nt(e,n).flags|=256),e=qo(e,n),e!==2&&(n=sn,sn=t,n!==null&&Ol(n)),e}function Ol(e){sn===null?sn=e:sn.push.apply(sn,e)}function Vp(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var o=t[r],a=o.getSnapshot;o=o.value;try{if(!xn(a(),o))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ut(e,n){for(n&=~Pl,n&=~Ho,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-kn(n),r=1<<t;e[t]=-1,n&=~r}}function ju(e){if((_e&6)!==0)throw Error(s(327));Zt();var n=ro(e,0);if((n&1)===0)return un(e,Ae()),null;var t=qo(e,n);if(e.tag!==0&&t===2){var r=fa(e);r!==0&&(n=r,t=Il(e,r))}if(t===1)throw t=Ar,Nt(e,0),ut(e,n),un(e,Ae()),t;if(t===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Tt(e,sn,Bn),un(e,Ae()),null}function zl(e,n){var t=_e;_e|=1;try{return e(n)}finally{_e=t,_e===0&&(Jt=Ae()+500,xo&&tt())}}function jt(e){st!==null&&st.tag===0&&(_e&6)===0&&Zt();var n=_e;_e|=1;var t=Cn.transition,r=Te;try{if(Cn.transition=null,Te=1,e)return e()}finally{Te=r,Cn.transition=t,_e=n,(_e&6)===0&&tt()}}function Al(){mn=Xt.current,Re(Xt)}function Nt(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,hp(t)),We!==null)for(t=We.return;t!==null;){var r=t;switch(Ga(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&So();break;case 3:Yt(),Re(on),Re(Je),al();break;case 5:rl(r);break;case 4:Yt();break;case 13:Re(Ie);break;case 19:Re(Ie);break;case 10:Ja(r.type._context);break;case 22:case 23:Al()}t=t.return}if(Qe=e,We=e=ct(e.current,null),qe=mn=n,He=0,Ar=null,Pl=Ho=Et=0,sn=Dr=null,kt!==null){for(n=0;n<kt.length;n++)if(t=kt[n],r=t.interleaved,r!==null){t.interleaved=null;var o=r.next,a=t.pending;if(a!==null){var u=a.next;a.next=o,r.next=u}t.pending=r}kt=null}return e}function Nu(e,n){do{var t=We;try{if(Xa(),Lo.current=Ao,Io){for(var r=Oe.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Io=!1}if(_t=0,Ge=Ue=Oe=null,br=!1,Rr=0,Ml.current=null,t===null||t.return===null){He=1,Ar=n,We=null;break}e:{var a=e,u=t.return,d=t,p=n;if(n=qe,d.flags|=32768,p!==null&&typeof p=="object"&&typeof p.then=="function"){var C=p,b=d,L=b.tag;if((b.mode&1)===0&&(L===0||L===11||L===15)){var M=b.alternate;M?(b.updateQueue=M.updateQueue,b.memoizedState=M.memoizedState,b.lanes=M.lanes):(b.updateQueue=null,b.memoizedState=null)}var H=Ji(u);if(H!==null){H.flags&=-257,Zi(H,u,d,a,n),H.mode&1&&Xi(a,C,n),n=H,p=C;var Y=n.updateQueue;if(Y===null){var q=new Set;q.add(p),n.updateQueue=q}else Y.add(p);break e}else{if((n&1)===0){Xi(a,C,n),Dl();break e}p=Error(s(426))}}else if(Le&&d.mode&1){var De=Ji(u);if(De!==null){(De.flags&65536)===0&&(De.flags|=256),Zi(De,u,d,a,n),Ka(Kt(p,d));break e}}a=p=Kt(p,d),He!==4&&(He=2),Dr===null?Dr=[a]:Dr.push(a),a=u;do{switch(a.tag){case 3:a.flags|=65536,n&=-n,a.lanes|=n;var h=Ki(a,p,n);ki(a,h);break e;case 1:d=p;var f=a.type,v=a.stateNode;if((a.flags&128)===0&&(typeof f.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(lt===null||!lt.has(v)))){a.flags|=65536,n&=-n,a.lanes|=n;var z=qi(a,d,n);ki(a,z);break e}}a=a.return}while(a!==null)}Pu(t)}catch(J){n=J,We===t&&t!==null&&(We=t=t.return);continue}break}while(!0)}function Tu(){var e=Uo.current;return Uo.current=Ao,e===null?Ao:e}function Dl(){(He===0||He===3||He===2)&&(He=4),Qe===null||(Et&268435455)===0&&(Ho&268435455)===0||ut(Qe,qe)}function qo(e,n){var t=_e;_e|=2;var r=Tu();(Qe!==e||qe!==n)&&(Bn=null,Nt(e,n));do try{Fp();break}catch(o){Nu(e,o)}while(!0);if(Xa(),_e=t,Uo.current=r,We!==null)throw Error(s(261));return Qe=null,qe=0,He}function Fp(){for(;We!==null;)Mu(We)}function Wp(){for(;We!==null&&!pd();)Mu(We)}function Mu(e){var n=Lu(e.alternate,e,mn);e.memoizedProps=e.pendingProps,n===null?Pu(e):We=n,Ml.current=null}function Pu(e){var n=e;do{var t=n.alternate;if(e=n.return,(n.flags&32768)===0){if(t=Lp(t,n,mn),t!==null){We=t;return}}else{if(t=Ip(t,n),t!==null){t.flags&=32767,We=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{He=6,We=null;return}}if(n=n.sibling,n!==null){We=n;return}We=n=e}while(n!==null);He===0&&(He=5)}function Tt(e,n,t){var r=Te,o=Cn.transition;try{Cn.transition=null,Te=1,Bp(e,n,t,r)}finally{Cn.transition=o,Te=r}return null}function Bp(e,n,t,r){do Zt();while(st!==null);if((_e&6)!==0)throw Error(s(327));t=e.finishedWork;var o=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var a=t.lanes|t.childLanes;if(kd(e,a),e===Qe&&(We=Qe=null,qe=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||Go||(Go=!0,Iu(Zr,function(){return Zt(),null})),a=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||a){a=Cn.transition,Cn.transition=null;var u=Te;Te=1;var d=_e;_e|=4,Ml.current=null,zp(e,t),Cu(t,e),ip(Da),lo=!!Aa,Da=Aa=null,e.current=t,Ap(t),fd(),_e=d,Te=u,Cn.transition=a}else e.current=t;if(Go&&(Go=!1,st=e,Qo=o),a=e.pendingLanes,a===0&&(lt=null),gd(t.stateNode),un(e,Ae()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)o=n[t],r(o.value,{componentStack:o.stack,digest:o.digest});if($o)throw $o=!1,e=Rl,Rl=null,e;return(Qo&1)!==0&&e.tag!==0&&Zt(),a=e.pendingLanes,(a&1)!==0?e===Ll?Vr++:(Vr=0,Ll=e):Vr=0,tt(),null}function Zt(){if(st!==null){var e=vs(Qo),n=Cn.transition,t=Te;try{if(Cn.transition=null,Te=16>e?16:e,st===null)var r=!1;else{if(e=st,st=null,Qo=0,(_e&6)!==0)throw Error(s(331));var o=_e;for(_e|=4,G=e.current;G!==null;){var a=G,u=a.child;if((G.flags&16)!==0){var d=a.deletions;if(d!==null){for(var p=0;p<d.length;p++){var C=d[p];for(G=C;G!==null;){var b=G;switch(b.tag){case 0:case 11:case 15:zr(8,b,a)}var L=b.child;if(L!==null)L.return=b,G=L;else for(;G!==null;){b=G;var M=b.sibling,H=b.return;if(hu(b),b===C){G=null;break}if(M!==null){M.return=H,G=M;break}G=H}}}var Y=a.alternate;if(Y!==null){var q=Y.child;if(q!==null){Y.child=null;do{var De=q.sibling;q.sibling=null,q=De}while(q!==null)}}G=a}}if((a.subtreeFlags&2064)!==0&&u!==null)u.return=a,G=u;else e:for(;G!==null;){if(a=G,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:zr(9,a,a.return)}var h=a.sibling;if(h!==null){h.return=a.return,G=h;break e}G=a.return}}var f=e.current;for(G=f;G!==null;){u=G;var v=u.child;if((u.subtreeFlags&2064)!==0&&v!==null)v.return=u,G=v;else e:for(u=f;G!==null;){if(d=G,(d.flags&2048)!==0)try{switch(d.tag){case 0:case 11:case 15:Bo(9,d)}}catch(J){ze(d,d.return,J)}if(d===u){G=null;break e}var z=d.sibling;if(z!==null){z.return=d.return,G=z;break e}G=d.return}}if(_e=o,tt(),Mn&&typeof Mn.onPostCommitFiberRoot=="function")try{Mn.onPostCommitFiberRoot(eo,e)}catch{}r=!0}return r}finally{Te=t,Cn.transition=n}}return!1}function bu(e,n,t){n=Kt(t,n),n=Ki(e,n,1),e=ot(e,n,1),n=rn(),e!==null&&(ur(e,1,n),un(e,n))}function ze(e,n,t){if(e.tag===3)bu(e,e,t);else for(;n!==null;){if(n.tag===3){bu(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(lt===null||!lt.has(r))){e=Kt(t,e),e=qi(n,e,1),n=ot(n,e,1),e=rn(),n!==null&&(ur(n,1,e),un(n,e));break}}n=n.return}}function Up(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=rn(),e.pingedLanes|=e.suspendedLanes&t,Qe===e&&(qe&t)===t&&(He===4||He===3&&(qe&130023424)===qe&&500>Ae()-bl?Nt(e,0):Pl|=t),un(e,n)}function Ru(e,n){n===0&&((e.mode&1)===0?n=1:(n=to,to<<=1,(to&130023424)===0&&(to=4194304)));var t=rn();e=Vn(e,n),e!==null&&(ur(e,n,t),un(e,t))}function Hp(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Ru(e,t)}function $p(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(t=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(s(314))}r!==null&&r.delete(n),Ru(e,t)}var Lu;Lu=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||on.current)ln=!0;else{if((e.lanes&t)===0&&(n.flags&128)===0)return ln=!1,Rp(e,n,t);ln=(e.flags&131072)!==0}else ln=!1,Le&&(n.flags&1048576)!==0&&pi(n,Eo,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Fo(e,n),e=n.pendingProps;var o=Wt(n,Je.current);Qt(n,t),o=il(null,n,r,e,o,t);var a=ul();return n.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,an(r)?(a=!0,ko(n)):a=!1,n.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,nl(n),o.updater=Do,n.stateNode=o,o._reactInternals=n,hl(n,r,e,t),n=wl(null,n,r,!0,a,t)):(n.tag=0,Le&&a&&$a(n),tn(null,n,o,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Fo(e,n),e=n.pendingProps,o=r._init,r=o(r._payload),n.type=r,o=n.tag=Qp(r),e=En(r,e),o){case 0:n=vl(null,n,r,e,t);break e;case 1:n=au(null,n,r,e,t);break e;case 11:n=eu(null,n,r,e,t);break e;case 14:n=nu(null,n,r,En(r.type,e),t);break e}throw Error(s(306,r,""))}return n;case 0:return r=n.type,o=n.pendingProps,o=n.elementType===r?o:En(r,o),vl(e,n,r,o,t);case 1:return r=n.type,o=n.pendingProps,o=n.elementType===r?o:En(r,o),au(e,n,r,o,t);case 3:e:{if(lu(n),e===null)throw Error(s(387));r=n.pendingProps,a=n.memoizedState,o=a.element,Si(e,n),bo(n,r,null,t);var u=n.memoizedState;if(r=u.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:u.cache,pendingSuspenseBoundaries:u.pendingSuspenseBoundaries,transitions:u.transitions},n.updateQueue.baseState=a,n.memoizedState=a,n.flags&256){o=Kt(Error(s(423)),n),n=su(e,n,r,t,o);break e}else if(r!==o){o=Kt(Error(s(424)),n),n=su(e,n,r,t,o);break e}else for(fn=Zn(n.stateNode.containerInfo.firstChild),pn=n,Le=!0,_n=null,t=wi(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Ht(),r===o){n=Wn(e,n,t);break e}tn(e,n,r,t)}n=n.child}return n;case 5:return _i(n),e===null&&Ya(n),r=n.type,o=n.pendingProps,a=e!==null?e.memoizedProps:null,u=o.children,Va(r,o)?u=null:a!==null&&Va(r,a)&&(n.flags|=32),ou(e,n),tn(e,n,u,t),n.child;case 6:return e===null&&Ya(n),null;case 13:return iu(e,n,t);case 4:return tl(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=$t(n,null,r,t):tn(e,n,r,t),n.child;case 11:return r=n.type,o=n.pendingProps,o=n.elementType===r?o:En(r,o),eu(e,n,r,o,t);case 7:return tn(e,n,n.pendingProps,t),n.child;case 8:return tn(e,n,n.pendingProps.children,t),n.child;case 12:return tn(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,o=n.pendingProps,a=n.memoizedProps,u=o.value,Pe(To,r._currentValue),r._currentValue=u,a!==null)if(xn(a.value,u)){if(a.children===o.children&&!on.current){n=Wn(e,n,t);break e}}else for(a=n.child,a!==null&&(a.return=n);a!==null;){var d=a.dependencies;if(d!==null){u=a.child;for(var p=d.firstContext;p!==null;){if(p.context===r){if(a.tag===1){p=Fn(-1,t&-t),p.tag=2;var C=a.updateQueue;if(C!==null){C=C.shared;var b=C.pending;b===null?p.next=p:(p.next=b.next,b.next=p),C.pending=p}}a.lanes|=t,p=a.alternate,p!==null&&(p.lanes|=t),Za(a.return,t,n),d.lanes|=t;break}p=p.next}}else if(a.tag===10)u=a.type===n.type?null:a.child;else if(a.tag===18){if(u=a.return,u===null)throw Error(s(341));u.lanes|=t,d=u.alternate,d!==null&&(d.lanes|=t),Za(u,t,n),u=a.sibling}else u=a.child;if(u!==null)u.return=a;else for(u=a;u!==null;){if(u===n){u=null;break}if(a=u.sibling,a!==null){a.return=u.return,u=a;break}u=u.return}a=u}tn(e,n,o.children,t),n=n.child}return n;case 9:return o=n.type,r=n.pendingProps.children,Qt(n,t),o=vn(o),r=r(o),n.flags|=1,tn(e,n,r,t),n.child;case 14:return r=n.type,o=En(r,n.pendingProps),o=En(r.type,o),nu(e,n,r,o,t);case 15:return tu(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,o=n.pendingProps,o=n.elementType===r?o:En(r,o),Fo(e,n),n.tag=1,an(r)?(e=!0,ko(n)):e=!1,Qt(n,t),Qi(n,r,o),hl(n,r,o,t),wl(null,n,r,!0,e,t);case 19:return cu(e,n,t);case 22:return ru(e,n,t)}throw Error(s(156,n.tag))};function Iu(e,n){return fs(e,n)}function Gp(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Sn(e,n,t,r){return new Gp(e,n,t,r)}function Vl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Qp(e){if(typeof e=="function")return Vl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===F)return 11;if(e===ye)return 14}return 2}function ct(e,n){var t=e.alternate;return t===null?(t=Sn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function Xo(e,n,t,r,o,a){var u=2;if(r=e,typeof e=="function")Vl(e)&&(u=1);else if(typeof e=="string")u=5;else e:switch(e){case ge:return Mt(t.children,o,a,n);case we:u=8,o|=8;break;case A:return e=Sn(12,t,n,o|2),e.elementType=A,e.lanes=a,e;case Q:return e=Sn(13,t,n,o),e.elementType=Q,e.lanes=a,e;case Ce:return e=Sn(19,t,n,o),e.elementType=Ce,e.lanes=a,e;case ue:return Jo(t,o,a,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case W:u=10;break e;case R:u=9;break e;case F:u=11;break e;case ye:u=14;break e;case ke:u=16,r=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return n=Sn(u,t,n,o),n.elementType=e,n.type=r,n.lanes=a,n}function Mt(e,n,t,r){return e=Sn(7,e,r,n),e.lanes=t,e}function Jo(e,n,t,r){return e=Sn(22,e,r,n),e.elementType=ue,e.lanes=t,e.stateNode={isHidden:!1},e}function Fl(e,n,t){return e=Sn(6,e,null,n),e.lanes=t,e}function Wl(e,n,t){return n=Sn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Yp(e,n,t,r,o){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ma(0),this.expirationTimes=ma(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ma(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Bl(e,n,t,r,o,a,u,d,p){return e=new Yp(e,n,t,d,p),n===1?(n=1,a===!0&&(n|=8)):n=0,a=Sn(3,null,null,n),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},nl(a),e}function Kp(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:fe,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function Ou(e){if(!e)return nt;e=e._reactInternals;e:{if(yt(e)!==e||e.tag!==1)throw Error(s(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(an(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(s(171))}if(e.tag===1){var t=e.type;if(an(t))return ui(e,t,n)}return n}function zu(e,n,t,r,o,a,u,d,p){return e=Bl(t,r,!0,e,o,a,u,d,p),e.context=Ou(null),t=e.current,r=rn(),o=it(t),a=Fn(r,o),a.callback=n??null,ot(t,a,o),e.current.lanes=o,ur(e,o,r),un(e,r),e}function Zo(e,n,t,r){var o=n.current,a=rn(),u=it(o);return t=Ou(t),n.context===null?n.context=t:n.pendingContext=t,n=Fn(a,u),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=ot(o,n,u),e!==null&&(Tn(e,o,u,a),Po(e,o,u)),u}function ea(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function Au(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Ul(e,n){Au(e,n),(e=e.alternate)&&Au(e,n)}function qp(){return null}var Du=typeof reportError=="function"?reportError:function(e){console.error(e)};function Hl(e){this._internalRoot=e}na.prototype.render=Hl.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));Zo(e,n,null,null)},na.prototype.unmount=Hl.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;jt(function(){Zo(null,e,null,null)}),n[On]=null}};function na(e){this._internalRoot=e}na.prototype.unstable_scheduleHydration=function(e){if(e){var n=Ss();e={blockedOn:null,target:e,priority:n};for(var t=0;t<qn.length&&n!==0&&n<qn[t].priority;t++);qn.splice(t,0,e),t===0&&_s(e)}};function $l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ta(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Vu(){}function Xp(e,n,t,r,o){if(o){if(typeof r=="function"){var a=r;r=function(){var C=ea(u);a.call(C)}}var u=zu(n,r,e,0,null,!1,!1,"",Vu);return e._reactRootContainer=u,e[On]=u.current,xr(e.nodeType===8?e.parentNode:e),jt(),u}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var d=r;r=function(){var C=ea(p);d.call(C)}}var p=Bl(e,0,!1,null,null,!1,!1,"",Vu);return e._reactRootContainer=p,e[On]=p.current,xr(e.nodeType===8?e.parentNode:e),jt(function(){Zo(n,p,t,r)}),p}function ra(e,n,t,r,o){var a=t._reactRootContainer;if(a){var u=a;if(typeof o=="function"){var d=o;o=function(){var p=ea(u);d.call(p)}}Zo(n,u,e,o)}else u=Xp(t,n,e,o,r);return ea(u)}ws=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=ir(n.pendingLanes);t!==0&&(ha(n,t|1),un(n,Ae()),(_e&6)===0&&(Jt=Ae()+500,tt()))}break;case 13:jt(function(){var r=Vn(e,1);if(r!==null){var o=rn();Tn(r,e,1,o)}}),Ul(e,1)}},ga=function(e){if(e.tag===13){var n=Vn(e,134217728);if(n!==null){var t=rn();Tn(n,e,134217728,t)}Ul(e,134217728)}},Cs=function(e){if(e.tag===13){var n=it(e),t=Vn(e,n);if(t!==null){var r=rn();Tn(t,e,n,r)}Ul(e,n)}},Ss=function(){return Te},ks=function(e,n){var t=Te;try{return Te=e,n()}finally{Te=t}},$e=function(e,n,t){switch(n){case"input":if(nr(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var o=Co(r);if(!o)throw Error(s(90));xe(r),nr(r,o)}}}break;case"textarea":Qr(e,t);break;case"select":n=t.value,n!=null&&Hn(e,!!t.multiple,n,!1)}},ls=zl,ss=jt;var Jp={usingClientEntryPoint:!1,Events:[jr,Vt,Co,os,as,zl]},Fr={findFiberByHostInstance:vt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Zp={bundleType:Fr.bundleType,version:Fr.version,rendererPackageName:Fr.rendererPackageName,rendererConfig:Fr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ne.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ds(e),e===null?null:e.stateNode},findFiberByHostInstance:Fr.findFiberByHostInstance||qp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var oa=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!oa.isDisabled&&oa.supportsFiber)try{eo=oa.inject(Zp),Mn=oa}catch{}}return cn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jp,cn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$l(n))throw Error(s(200));return Kp(e,n,null,t)},cn.createRoot=function(e,n){if(!$l(e))throw Error(s(299));var t=!1,r="",o=Du;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),n=Bl(e,1,!1,null,null,t,!1,r,o),e[On]=n.current,xr(e.nodeType===8?e.parentNode:e),new Hl(n)},cn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=ds(n),e=e===null?null:e.stateNode,e},cn.flushSync=function(e){return jt(e)},cn.hydrate=function(e,n,t){if(!ta(n))throw Error(s(200));return ra(null,e,n,!0,t)},cn.hydrateRoot=function(e,n,t){if(!$l(e))throw Error(s(405));var r=t!=null&&t.hydratedSources||null,o=!1,a="",u=Du;if(t!=null&&(t.unstable_strictMode===!0&&(o=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),n=zu(n,null,e,1,t??null,o,!1,a,u),e[On]=n.current,xr(e),r)for(e=0;e<r.length;e++)t=r[e],o=t._getVersion,o=o(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,o]:n.mutableSourceEagerHydrationData.push(t,o);return new na(n)},cn.render=function(e,n,t){if(!ta(n))throw Error(s(200));return ra(null,e,n,!1,t)},cn.unmountComponentAtNode=function(e){if(!ta(e))throw Error(s(40));return e._reactRootContainer?(jt(function(){ra(null,null,e,!1,function(){e._reactRootContainer=null,e[On]=null})}),!0):!1},cn.unstable_batchedUpdates=zl,cn.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!ta(t))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return ra(e,n,t,!1,r)},cn.version="18.3.1-next-f1338f8080-20240426",cn}var Qu;function cf(){if(Qu)return Yl.exports;Qu=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(c){console.error(c)}}return l(),Yl.exports=uf(),Yl.exports}var Yu;function df(){if(Yu)return aa;Yu=1;var l=cf();return aa.createRoot=l.createRoot,aa.hydrateRoot=l.hydrateRoot,aa}var pf=df();const Jl=(l,c,s)=>Math.min(Math.max(l,c),s),ff=l=>{const c=[...l];for(let s=c.length-1;s>0;s-=1){const y=Math.floor(Math.random()*(s+1));[c[s],c[y]]=[c[y],c[s]]}return c},Zl=["#ff6b6b","#f7b801","#6adf7e","#43bccd","#5b7cfa","#9b5de5","#f15bb5","#ff9f1c","#2ec4b6","#e71d36","#3a86ff","#8338ec","#ff006e","#fb5607","#06d6a0"],la=l=>Zl[l%Zl.length],mf=(l,c="Jugador")=>Array.from({length:l},(s,y)=>({name:`${c} ${y+1}`,color:la(y)})),es=(l,c,s="Jugador")=>{const y=Array.isArray(c)?[...c]:[],g=(S,w)=>typeof S=="string"?{name:S,color:la(w)}:S&&typeof S=="object"?{name:S.name||`${s} ${w+1}`,color:S.color||la(w)}:{name:`${s} ${w+1}`,color:la(w)};if(y.length>l)return y.slice(0,l).map(g);for(;y.length<l;)y.push(g(null,y.length));return y.map(g)},sc=l=>Array.from({length:l},(c,s)=>s),hf=(l,c)=>{const s=Math.max(0,Math.min(c,l));return ff(Array.from({length:l},(y,g)=>g)).slice(0,s)},gf=l=>{const c=Math.floor(l/60),s=l%60;return`${c}:${s.toString().padStart(2,"0")}`},yf=l=>{const c=l.includes(";")?";":",";return l.split(c).map(s=>s.trim())},ia=l=>l.replace(/[_-]+/g," ").replace(/\s+/g," ").trim(),vf=l=>{const s=l.replace(/^#|^\/\//,"").trim().match(/^icon\s*[:=]\s*(.+)$/i);return s?s[1].trim():""},ic=(l,c)=>{if(!l)return{entries:[],icon:""};const s=l.split(/\r?\n/).map(w=>w.trim());let y="";const g=s.filter(w=>{if(!w)return!1;if(w.startsWith("#")||w.startsWith("//")){if(!y){const j=vf(w);j&&(y=j)}return!1}return!0});return g.length?{entries:g.map(w=>{const j=yf(w);return{category:c,word:j[0]||"",hint:j[1]||""}}).filter(w=>w.word),icon:y}:{entries:[],icon:y}},uc=l=>{const c=[],s=new Set,y={};return Object.entries(l||{}).forEach(([g,S])=>{const w=g.split("/").pop()||"",j=ia(w.replace(/\.csv$/i,""));if(!j)return;const x=ic(S,j);x.entries.length&&(x.entries.forEach(E=>c.push(E)),s.add(j),x.icon&&(y[j]=x.icon))}),{entries:c,categories:Array.from(s).sort((g,S)=>g.localeCompare(S,"es")),icons:y}},ts=(l,c="es")=>Array.isArray(l)?l.map((s,y)=>{const g=s?.language==="en"?"en":c,S=ia(s?.name||""),w=Array.isArray(s?.rows)?s.rows.map(j=>({word:String(j?.word||"").trim(),hint:String(j?.hint||"").trim()})).filter(j=>j.word):[];return!S||!w.length?null:{id:String(s?.id||`custom-${g}-${y}-${S}`),language:g,name:S,icon:String(s?.icon||"✨").trim()||"✨",rows:w}}).filter(Boolean):[],cc=(l,c="es")=>{const s=ts(l,c).filter(w=>w.language===c),y=[],g=new Set,S={};return s.forEach(w=>{w.rows.forEach(j=>{y.push({category:w.name,word:j.word,hint:j.hint})}),g.add(w.name),S[w.name]=w.icon}),{entries:y,categories:Array.from(g).sort((w,j)=>w.localeCompare(j,c)),icons:S}},dc=(l,c,s="es")=>{const y=new Set(c.categories||[]),g=[...(l.entries||[]).filter(j=>!y.has(j.category)),...c.entries||[]],S=Array.from(new Set([...l.categories||[],...c.categories||[]])).sort((j,x)=>j.localeCompare(x,s)),w={...l.icons||{},...c.icons||{}};return{entries:g,categories:S,icons:w}},Ku=l=>{const c=String(l?.icon||"✨").trim()||"✨",s=Array.isArray(l?.rows)?l.rows:[],y=[`# icon: ${c}`];return s.forEach(g=>{const S=String(g?.word||"").trim();if(!S)return;const w=String(g?.hint||"").trim();y.push(`${S.replace(/[;\r\n]/g," ")};${w.replace(/[;\r\n]/g," ")}`)}),`${y.join(`
`)}
`},Xl=(l,c="")=>{const s=ia(String(c||"").replace(/\.csv$/i,"")),y=ic(l,s||"category");return{name:s,icon:y.icon||"✨",rows:y.entries.map(g=>({word:g.word,hint:g.hint}))}},wf=l=>`${ia(l||"category").replace(/[\\/:*?"<>|]+/g,"").replace(/\s+/g,"_")||"category"}.csv`,Cf=l=>{if(!l.length)return{category:"",word:"",hint:""};const c=Math.floor(Math.random()*l.length);return l[c]},sa=l=>String(l||"").trim().toLocaleLowerCase(),pc=(l,c=[])=>{if(!l.length)return{category:"",word:"",hint:""};const s=new Set(c.map(sa).filter(Boolean)),y=l.filter(g=>!s.has(sa(g.word)));return Cf(y.length?y:l)},Sf=(l=[],c,s=15)=>{const y=sa(c);return y?[String(c),...Array.isArray(l)?l.filter(S=>sa(S)!==y):[]].slice(0,s):Array.isArray(l)?l.slice(0,s):[]},fc="impostor-game-state-v1",qu=2,mc=15,Xu={es:"Jugador",en:"Player"},pt=l=>Xu[l]||Xu.es,Br=(l="es")=>({screen:"home",language:l,playerCount:5,players:mf(5,pt(l)),gameMode:"word",drawAllowColorPick:!0,drawLimitStrokes:!0,word:"",wordHint:"",recentWords:[],hintsEnabled:!0,categoryMode:"all",selectedCategories:[],customCategories:[],timerEnabled:!1,timerSeconds:180,allowMultipleImpostors:!1,impostorCountMode:"fixed",impostorCount:1,impostorIndices:[],dealOrder:[],dealStep:0,drawStartIndex:0,drawStrokes:[],showRole:!1,revealImpostor:!1,alivePlayers:[],winner:null,lastVote:null,voteMode:"public",secretVoteOrder:[],secretVoteStep:0,secretVotes:[],tieCandidates:[]}),kf=()=>{try{const l=localStorage.getItem(fc);if(!l)return Br();const c=JSON.parse(l),s=Jl(c.playerCount||5,3,15),y=c.language==="en"?"en":"es",{useCategory:g,category:S,keepSameImpostor:w,lastImpostorIndex:j,impostorIndex:x,...E}=c,I=c.gameMode==="draw"?"draw":"word",_=typeof c.drawLimitStrokes=="boolean"?c.drawLimitStrokes:!0,O=Array.isArray(c.alivePlayers)?c.alivePlayers.filter(Z=>Number.isInteger(Z)&&Z>=0&&Z<s):[],re=O.length?O:Array.from({length:s},(Z,ne)=>ne),ee=Array.isArray(c.tieCandidates)?c.tieCandidates.filter(Z=>Number.isInteger(Z)&&Z>=0&&Z<s).filter(Z=>re.includes(Z)):[],te=Array.isArray(c.selectedCategories)?c.selectedCategories.filter(Z=>typeof Z=="string"):[],X=Array.isArray(c.impostorIndices)?c.impostorIndices.filter(Z=>Number.isInteger(Z)&&Z>=0&&Z<s):Number.isInteger(x)?[x]:[],ie=Number.isInteger(c.drawStartIndex)&&c.drawStartIndex>=0&&c.drawStartIndex<s?c.drawStartIndex:0,K=Array.isArray(c.drawStrokes)?c.drawStrokes:[];return{...Br(y),...E,language:y,playerCount:s,players:es(s,c.players||[],pt(y)),gameMode:I,drawAllowColorPick:!0,drawLimitStrokes:_,hintsEnabled:typeof c.hintsEnabled=="boolean"?c.hintsEnabled:!0,categoryMode:c.categoryMode==="custom"?"custom":"all",selectedCategories:te,customCategories:ts(c.customCategories,y),wordHint:c.wordHint||"",recentWords:Array.isArray(c.recentWords)?c.recentWords.filter(Z=>typeof Z=="string").slice(0,mc):[],voteMode:c.voteMode==="secret"?"secret":"public",secretVoteOrder:Array.isArray(c.secretVoteOrder)?c.secretVoteOrder:[],secretVoteStep:Number.isInteger(c.secretVoteStep)?c.secretVoteStep:0,secretVotes:Array.isArray(c.secretVotes)?c.secretVotes:[],alivePlayers:re,tieCandidates:ee,allowMultipleImpostors:typeof c.allowMultipleImpostors=="boolean"?c.allowMultipleImpostors:(c.impostorCount||X.length||1)>1,impostorCountMode:c.impostorCountMode==="random"?"random":"fixed",impostorCount:Math.max(1,Math.min(c.impostorCount||X.length||1,s)),impostorIndices:X,drawStartIndex:ie,drawStrokes:K}}catch{return Br()}},hc=P.createContext(null),Ju=(l,c)=>{if(l.winner||l.revealImpostor||!l.alivePlayers.includes(c))return l;const s=l.players[c]?.name||pt(l.language),y=l.players[c]?.color||"#9aa0a6",g=l.alivePlayers.filter(E=>E!==c),S=l.impostorIndices.filter(E=>g.includes(E)).length,w=g.length-S;if(l.impostorIndices.includes(c)){const E=l.impostorIndices.length===l.players.length;let I=S===0?"innocents":null;return E&&g.length<=qu&&(I="impostor"),{...l,alivePlayers:g,winner:I,lastVote:{status:"correct",name:s,index:c,color:y,remainingImpostors:S}}}const x=S>0&&(w===0||g.length<=qu)?"impostor":null;return{...l,alivePlayers:g,winner:x,lastVote:{status:"wrong",name:s,index:c,color:y,remainingInnocents:w}}},xf=(l,c)=>{switch(c.type){case"GO_HOME":return{...l,screen:"home"};case"START_SETUP":return{...l,screen:"setup"};case"SET_PLAYER_COUNT":{const s=Jl(c.payload,3,15);return{...l,playerCount:s,players:es(s,l.players,pt(l.language)),impostorCount:l.allowMultipleImpostors?Math.min(l.impostorCount,s):1}}case"SET_LANGUAGE":{const s=c.payload==="en"?"en":"es",y=pt(l.language),g=pt(s),S=l.players.map((w,j)=>{const x=`${y} ${j+1}`;return w?.name===x?{...w,name:`${g} ${j+1}`}:w});return{...l,language:s,players:S,categoryMode:"all",selectedCategories:[]}}case"SET_PLAYER_NAME":{const{index:s,name:y}=c.payload,g=[...l.players],S=g[s]||{name:"",color:""};return g[s]={...S,name:y},{...l,players:g}}case"SET_PLAYER_COLOR":{const{index:s,color:y}=c.payload,g=[...l.players],S=g[s]||{name:"",color:""};return g[s]={...S,color:y},{...l,players:g}}case"REORDER_PLAYER":{const{from:s,to:y}=c.payload||{};if(!Number.isInteger(s)||!Number.isInteger(y)||s===y||s<0||y<0||s>=l.players.length||y>=l.players.length)return l;const g=[...l.players],[S]=g.splice(s,1);return g.splice(y,0,S),{...l,players:g}}case"SET_GAME_MODE":return{...l,gameMode:c.payload==="draw"?"draw":"word"};case"SET_DRAW_LIMIT_STROKES":return{...l,drawLimitStrokes:c.payload===!0};case"SET_DRAW_STROKES":return{...l,drawStrokes:Array.isArray(c.payload)?c.payload:[]};case"SET_WORD":return{...l,word:c.payload};case"SET_WORD_HINT":return{...l,wordHint:c.payload};case"SET_HINTS_ENABLED":return{...l,hintsEnabled:c.payload};case"SET_CATEGORY_MODE":return{...l,categoryMode:c.payload==="custom"?"custom":"all"};case"SET_SELECTED_CATEGORIES":return{...l,selectedCategories:c.payload};case"SAVE_CUSTOM_CATEGORY":{const s=ts([c.payload],l.language)[0];if(!s)return l;const y=l.customCategories.find(E=>E.id===s.id),g=y?l.customCategories.map(E=>E.id===s.id?s:E):[...l.customCategories,s],S=c.payload?.preserveSelection===!0,w=y?l.selectedCategories.includes(y.name):l.selectedCategories.includes(s.name),j=l.selectedCategories.filter(E=>E!==y?.name),x=S?j.concat(w&&!j.includes(s.name)?[s.name]:[]):l.selectedCategories.filter(E=>E!==y?.name).concat(l.selectedCategories.includes(s.name)?[]:[s.name]);return{...l,categoryMode:"custom",selectedCategories:x,customCategories:g}}case"DELETE_CUSTOM_CATEGORY":{const s=typeof c.payload=="object"&&c.payload!==null?c.payload.id:c.payload,y=typeof c.payload=="object"&&c.payload!==null&&c.payload.preserveSelection===!0,g=l.customCategories.find(S=>S.id===s);return g?{...l,selectedCategories:y?l.selectedCategories:l.selectedCategories.filter(S=>S!==g.name),customCategories:l.customCategories.filter(S=>S.id!==s)}:l}case"SET_TIMER_ENABLED":return{...l,timerEnabled:c.payload};case"SET_TIMER_SECONDS":return{...l,timerSeconds:Jl(c.payload,30,900)};case"SET_ALLOW_MULTIPLE_IMPOSTORS":{const s=c.payload===!0;return{...l,allowMultipleImpostors:s,impostorCountMode:s?l.impostorCountMode:"fixed",impostorCount:s?l.impostorCount:1}}case"SET_IMPOSTOR_COUNT_MODE":return{...l,impostorCountMode:c.payload==="random"?"random":"fixed"};case"SET_IMPOSTOR_COUNT":{const s=Math.max(1,Math.min(c.payload,l.playerCount));return{...l,impostorCount:s}}case"START_GAME":{const s=c.payload?.word?String(c.payload.word):l.word,y=c.payload?.wordHint?String(c.payload.wordHint):"",g=l.allowMultipleImpostors&&l.impostorCountMode==="random"?Math.floor(Math.random()*(l.players.length+1)):l.allowMultipleImpostors?l.impostorCount:1,S=hf(l.players.length,g),w=Math.floor(Math.random()*l.players.length);return{...l,screen:"deal",word:s,wordHint:y,recentWords:Sf(l.recentWords,s,mc),impostorIndices:S,dealOrder:sc(l.players.length),dealStep:0,drawStartIndex:w,drawStrokes:[],showRole:!1,revealImpostor:!1,alivePlayers:Array.from({length:l.players.length},(j,x)=>x),winner:null,lastVote:null,tieCandidates:[],secretVoteOrder:[],secretVoteStep:0,secretVotes:[]}}case"SHOW_ROLE":return{...l,showRole:!0};case"HIDE_ROLE":{const s=l.dealStep+1;return{...l,showRole:!1,dealStep:s,screen:s>=l.dealOrder.length?"round":l.screen}}case"START_ROUND":return{...l,screen:"round",revealImpostor:!1};case"END_ROUND":return{...l,screen:"reveal",revealImpostor:!1};case"REVEAL_IMPOSTOR":return l.winner?l:{...l,revealImpostor:!0};case"PLAY_AGAIN":return l.winner||l.revealImpostor?l:{...l,screen:"round"};case"CAST_VOTE":{const s=c.payload,y=Ju(l,s);return y===l?l:{...y,tieCandidates:[],secretVoteOrder:[],secretVoteStep:0,secretVotes:[]}}case"SET_VOTE_MODE":return{...l,voteMode:c.payload==="secret"?"secret":"public"};case"START_SECRET_VOTE":{if(l.winner||l.revealImpostor)return l;if(l.secretVoteOrder?.length>0&&l.secretVoteStep<l.secretVoteOrder.length)return{...l,voteMode:"secret"};const s=l.alivePlayers.length?l.alivePlayers:Array.from({length:l.players.length},(y,g)=>g);return{...l,voteMode:"secret",secretVoteOrder:[...s],secretVoteStep:0,secretVotes:[],lastVote:null}}case"CANCEL_SECRET_VOTE":return{...l,secretVoteOrder:[],secretVoteStep:0,secretVotes:[]};case"SUBMIT_SECRET_VOTE":{if(l.winner||l.revealImpostor||!l.secretVoteOrder.length)return l;const s=l.secretVoteOrder[l.secretVoteStep];if(s===void 0)return l;const y=c.payload;if(!l.alivePlayers.includes(y))return l;const g=[...l.secretVotes,{voter:s,target:y}],S=l.secretVoteStep+1;if(S<l.secretVoteOrder.length)return{...l,secretVotes:g,secretVoteStep:S};const w=new Map;g.forEach(_=>{w.set(_.target,(w.get(_.target)||0)+1)});let j=0;w.forEach(_=>{_>j&&(j=_)});const x=Array.from(w.entries()).filter(([,_])=>_===j).map(([_])=>_);if(x.length>1)return{...l,secretVoteOrder:[],secretVoteStep:0,secretVotes:[],tieCandidates:x,lastVote:{status:"tie",names:x.map(_=>l.players[_]?.name||pt(l.language)),indices:x}};const E={...l,secretVoteOrder:[],secretVoteStep:0,secretVotes:[]},I=Ju(E,x[0]);return I===l?l:{...I,tieCandidates:[]}}case"RESET_GAME":return{...Br(l.language),playerCount:l.playerCount,players:es(l.playerCount,l.players,pt(l.language)),gameMode:l.gameMode,drawAllowColorPick:!0,drawLimitStrokes:l.drawLimitStrokes,recentWords:l.recentWords,hintsEnabled:l.hintsEnabled,categoryMode:l.categoryMode,selectedCategories:l.selectedCategories,customCategories:l.customCategories,timerEnabled:l.timerEnabled,timerSeconds:l.timerSeconds,voteMode:l.voteMode,allowMultipleImpostors:l.allowMultipleImpostors,impostorCountMode:l.impostorCountMode,impostorCount:l.impostorCount};case"RESET_ALL":return Br(l.language);default:return l}},_f=({children:l})=>{const[c,s]=P.useReducer(xf,void 0,kf);return P.useEffect(()=>{localStorage.setItem(fc,JSON.stringify(c))},[c]),i.jsx(hc.Provider,{value:{state:c,dispatch:s},children:l})},ft=()=>{const l=P.useContext(hc);if(!l)throw new Error("useGame must be used within GameProvider");return l},Zu={es:{common:{playerLabel:"Jugador",colorOf:"Color de"},home:{title:"El Impostor 😈",tagline:"Descubre al impostor.",start:"🎲 Jugar",helpLabel:"Ver instrucciones",themeToLight:"Cambiar a modo claro",themeToDark:"Cambiar a modo oscuro",languageToggle:"Cambiar idioma",languageShort:"ES"},app:{exitConfirm:"¿Terminar y volver al inicio?",endGame:"Ir al inicio",helpTitle:"Cómo jugar",helpSteps:["Elige jugadores, modo y categorías.","Mira tu rol en privado y pasa el móvil.","Da una pista o dibuja por turnos.","Al acabar la ronda, votad.","Descubrid a todos los impostores para ganar."],helpClose:"Entendido",scrollControls:"Controles de desplazamiento",scrollTop:"Volver arriba",scrollBottom:"Ir abajo"},setup:{title:"Preparar partida",subtitle:"Elige cómo jugar.",progressLabel:"Pasos de configuración",steps:{players:"Jugadores",mode:"Modo y reglas",categories:"Categorías"},playerCount:"Jugadores",decreasePlayers:"Disminuir jugadores",increasePlayers:"Aumentar jugadores",players:"Nombres y colores",reorderPlayer:"Reordenar {name}",mode:"Modo",wordMode:"🗣️ Palabra",drawMode:"🎨 Dibujo",drawHelper:"Dibujad por turnos en la misma pizarra.",drawOptions:"Trazos",oneStroke:"✍️ Único",noLimit:"♾️ Sin límite",impostors:"Impostores",oneImpostor:"😈 Uno",manyImpostors:"👥 Varios",impostorHelper:"Activa para ajustar más de un impostor.",impostorCountMode:"Cantidad",fixedImpostors:"🎯 Fijo",randomImpostors:"🎲 Aleatorio",randomImpostorsHelper:"Entre 0 y {count}, en secreto.",impostorCount:"Impostores",decreaseImpostors:"Disminuir impostores",increaseImpostors:"Aumentar impostores",multipleImpostors:"Se permiten varios impostores.",timer:"Temporizador",timerOn:"⏱️ Sí",timerOff:"⏱️ No",duration:"Duración (s)",durationHelper:"30–900 s.",hints:"Pistas",hintsOn:"💡 Sí",hintsOff:"💡 No",hintsHelper:"Solo para el impostor.",categories:"Categorías",all:"🌐 Todas",categoryCount:"{count} categorías · {words} palabras",categoryCollections:"Colecciones",toggleCategoryDetails:"Elegir categorías",selectAllCategories:"Todas",clearCategories:"Ninguna",collections:{easy:"Fácil",medium:"Medio",hard:"Difícil",daily:"Cotidiano",popCulture:"Cultura pop",world:"Mundo y viajes",creative:"Creativa",quickParty:"Clásicas",movieNight:"Noche de cine",gamer:"Gamer",festivities:"Fiestas"},pickCategories:"Selecciona categorías",createCustomCategory:"Crear categoría",customCategoryTitle:"Categoría propia",customCategoryHelper:"Solo en este dispositivo. Puedes exportarla.",customCategoryName:"Nombre",customCategoryIcon:"Icono",customCategoryRows:"Palabras y pistas",customCategoryCsvText:"Texto CSV",customCategoryCsvHelper:"Una fila por palabra: palabra;pista.",customWordPlaceholder:"Palabra",customHintPlaceholder:"Pista",addCustomRow:"Añadir palabra",removeCustomRow:"Quitar palabra",importCustomCategoryFile:"Importar CSV",saveCustomCategory:"Guardar",cancelCustomCategory:"Cancelar",editCustomCategory:"Editar",exportCustomCategory:"Exportar CSV",deleteCustomCategory:"Eliminar",restoreDefaultCategory:"Restaurar original",deleteCustomCategoryConfirm:"¿Eliminar «{name}»?",restoreDefaultCategoryConfirm:"¿Restaurar «{name}» al original?",editedDefaultCategory:"Categoría modificada",userCreatedCategory:"Categoría propia",back:"← Atrás",next:"Siguiente →",start:"🚀 Iniciar",reset:"Restablecer",errors:{players:"Elige entre 3 y 15 jugadores.",words:"Añade palabras a una categoría.",categories:"Elige alguna categoría.",noWords:"Estas categorías no tienen palabras.",names:"Pon nombre a cada jugador.",customCategoryName:"Pon nombre a la categoría.",customCategoryWords:"Añade al menos una palabra.",customCategoryImport:"CSV no válido. Usa filas palabra;pista y, opcionalmente, # icon: ✨."}},deal:{allSet:"Todos listos",allSetText:"Ya podéis empezar.",startDrawing:"Dibujar",startRound:"Empezar",showStarter:"¿Quién empieza?",goVote:"🗳️ Votar",passPhone:"Pasa el móvil",turnOf:"Turno de",noLook:"Mira en privado.",seeRole:"Ver mi rol",impostor:"Impostor",player:"Jugador",youImpostor:"Eres el impostor",impostorHint:"Observa y disimula.",hintLabel:"Pista:",innocent:"Inocente",yourWord:"Tu palabra:",hide:"Ocultar"},round:{drawRound:"Ronda de dibujo",wordRound:"En juego",wordStarterLabel:"Empieza",allDone:"Todos han dibujado su trazo.",allDoneShort:"Listos",turnOf:"Turno de",drawAndNext:"Añade un trazo y pulsa siguiente jugador.",drawAndPass:"Añade un trazo y pasa el móvil.",strokesDone:"Trazos completados: {done}/{total}",strokeReady:"Trazo listo. Pulsa siguiente jugador.",roundCount:"Ronda {round}",canDraw:"Puede dibujar",locked:"Trazo completado",newRound:"Continuar dibujando",clearBoard:"Borrar pizarra",nextPlayer:"Siguiente jugador",nextStroke:"Siguiente trazo",undo:"Deshacer trazo",strokeColor:"Color del trazo",selectColor:"Seleccionar color",colorPalette:"Abrir colores",eraser:"Goma de borrar",eraserOptions:"Opciones de borrado",clearCurrentTurn:"Borrar este turno",fullscreen:"Ampliar pizarra",exitFullscreen:"Reducir pizarra",brushSize:"Grosor",thin:"Fino",medium:"Medio",thick:"Grueso",boardLabel:"Pizarra compartida",endRound:"🗳️ Terminar ronda",goVote:"🗳️ Votar"},reveal:{title:"Votación",intro:"Debatid y votad a un sospechoso.",voteMode:"Votación",public:"🗣️ Pública",secret:"🤫 Secreta",voteFor:"Votar por",selectPlayer:"Elige jugador",confirmVoteLabel:"Confirmar voto",secretIntro:"Votad por turnos y en privado.",startSecret:"Empezar votación",secretTitle:"Votación secreta",passPhoneTo:"Pasa el móvil a",secretNoLook:"Mira en privado.",voteSecret:"Votar",secretVoteTitle:"Voto secreto",correct:"Correcto",wrong:"Fallasteis",tie:"Empate",revealed:"Revelado",impostorLabel:"Impostor",impostorsLabel:"Impostores",innocentsWin:"Ganan los inocentes",impostorsWin:"Ganan los impostores",noImpostorsLabel:"No había impostores",noImpostorsText:"Esta ronda salió sin impostores.",wasImpostor:"Era un impostor.",moreImpostors:"Quedan más impostores.",notImpostor:"Era inocente. Sale",innocentsLeft:"Quedan {count} inocentes.",keepTalking:"Debatid y volved a votar.",wordWas:"Palabra:",hintWas:"Pista:",voteAgainTie:"Votad solo entre los empatados.",eliminated:"Eliminados",playAgain:"Otra ronda",viewBoard:"🎨 Ver pizarra",boardTitle:"Pizarra",closeBoard:"Cerrar",replayPlay:"▶ Reproducir dibujo",replayPause:"⏸ Pausar",replayResume:"▶ Continuar",replayRestart:"↻ Repetir",replaySpeed:"Velocidad",replayFinal:"🖼️ Ver dibujo final",replayAnimation:"🎬 Ver animación",replayFinished:"Dibujo final",replayReady:"Listo para reproducir",replayEmpty:"No quedan trazos visibles.",replayFullscreen:"Pantalla completa",replayExitFullscreen:"Salir de pantalla completa",replayProgress:"Progreso de la reproducción",revealImpostor:"🏁 Terminar y revelar",cancelSecret:"Cancelar votación",newGame:"🔄 Nueva partida",configure:"⚙️ Ajustes",confirmVotePrompt:"¿Expulsar a {name}?",confirmSecret:"¿Confirmar voto?",confirmReveal:"¿Terminar y revelar la palabra y los impostores?",alertWords:"Añade palabras a una categoría.",alertCategories:"Elige alguna categoría.",alertNoWords:"Estas categorías no tienen palabras."},timer:{pause:"Pausar",resume:"Continuar",reset:"Reiniciar",done:"Tiempo agotado. Podéis terminar la ronda."}},en:{common:{playerLabel:"Player",colorOf:"Color for"},home:{title:"The Impostor 😈",tagline:"Find the impostor.",start:"🎲 Play",helpLabel:"View instructions",themeToLight:"Switch to light mode",themeToDark:"Switch to dark mode",languageToggle:"Change language",languageShort:"EN"},app:{exitConfirm:"End game and go home?",endGame:"Go to home",helpTitle:"How to play",helpSteps:["Choose players, mode and categories.","Check your role privately, then pass the phone.","Take turns giving clues or drawing.","Vote when the round ends.","Find all impostors to win."],helpClose:"Got it",scrollControls:"Scroll controls",scrollTop:"Back to top",scrollBottom:"Go to bottom"},setup:{title:"Set up game",subtitle:"Choose how to play.",progressLabel:"Setup steps",steps:{players:"Players",mode:"Mode & rules",categories:"Categories"},playerCount:"Players",decreasePlayers:"Decrease players",increasePlayers:"Increase players",players:"Names and colors",reorderPlayer:"Reorder {name}",mode:"Mode",wordMode:"🗣️ Word",drawMode:"🎨 Drawing",drawHelper:"Take turns on the shared board.",drawOptions:"Strokes",oneStroke:"✍️ Single",noLimit:"♾️ No limit",impostors:"Impostors",oneImpostor:"😈 One",manyImpostors:"👥 Multiple",impostorHelper:"Enable to set more than one impostor.",impostorCountMode:"Count",fixedImpostors:"🎯 Fixed",randomImpostors:"🎲 Random",randomImpostorsHelper:"0–{count}, kept secret.",impostorCount:"Impostors",decreaseImpostors:"Decrease impostors",increaseImpostors:"Increase impostors",multipleImpostors:"Multiple impostors allowed.",timer:"Timer",timerOn:"⏱️ On",timerOff:"⏱️ Off",duration:"Duration (s)",durationHelper:"30–900 s.",hints:"Hints",hintsOn:"💡 On",hintsOff:"💡 Off",hintsHelper:"Only for the impostor.",categories:"Categories",all:"🌐 All",categoryCount:"{count} categories · {words} words",categoryCollections:"Collections",toggleCategoryDetails:"Choose categories",selectAllCategories:"Select all",clearCategories:"Clear all",collections:{easy:"Easy",medium:"Medium",hard:"Hard",daily:"Everyday",popCulture:"Pop culture",world:"World & travel",creative:"Creative",quickParty:"Classics",movieNight:"Movie night",gamer:"Gamer",festivities:"Festivities"},pickCategories:"Select categories",createCustomCategory:"Create category",customCategoryTitle:"Custom category",customCategoryHelper:"On this device only. Export to keep a copy.",customCategoryName:"Name",customCategoryIcon:"Icon",customCategoryRows:"Words and hints",customCategoryCsvText:"CSV text",customCategoryCsvHelper:"One row per word: word;hint.",customWordPlaceholder:"Word",customHintPlaceholder:"Hint",addCustomRow:"Add word",removeCustomRow:"Remove word",importCustomCategoryFile:"Import CSV",saveCustomCategory:"Save",cancelCustomCategory:"Cancel",editCustomCategory:"Edit",exportCustomCategory:"Export CSV",deleteCustomCategory:"Delete",restoreDefaultCategory:"Restore original",deleteCustomCategoryConfirm:"Delete “{name}”?",restoreDefaultCategoryConfirm:"Restore “{name}” to the original?",editedDefaultCategory:"Modified category",userCreatedCategory:"Custom category",back:"← Back",next:"Next →",start:"🚀 Start",reset:"Reset",errors:{players:"Choose 3–15 players.",words:"Add words to a category.",categories:"Choose a category.",noWords:"These categories have no words.",names:"Name every player.",customCategoryName:"Name the category.",customCategoryWords:"Add at least one word.",customCategoryImport:"Invalid CSV. Use word;hint rows and, optionally, # icon: ✨."}},deal:{allSet:"All set",allSetText:"Ready to play.",startDrawing:"Draw",startRound:"Start",showStarter:"Who starts?",goVote:"🗳️ Vote",passPhone:"Pass the phone",turnOf:"Turn of",noLook:"Look in private.",seeRole:"See my role",impostor:"Impostor",player:"Player",youImpostor:"You are the impostor",impostorHint:"You don't have a word. Observe and blend in.",hintLabel:"Hint:",innocent:"Innocent",yourWord:"Your word:",hide:"Hide"},round:{drawRound:"Drawing round",wordRound:"In play",wordStarterLabel:"Starts",allDone:"Everyone has drawn their stroke.",allDoneShort:"Done",turnOf:"Turn of",drawAndNext:"Add a stroke and press next player.",drawAndPass:"Add a stroke and pass the phone.",strokesDone:"Strokes completed: {done}/{total}",strokeReady:"Stroke done. Press next player.",roundCount:"Round {round}",canDraw:"Can draw",locked:"Stroke complete",newRound:"Continue drawing",clearBoard:"Clear board",nextPlayer:"Next player",nextStroke:"Next stroke",undo:"Undo stroke",strokeColor:"Stroke color",selectColor:"Select color",colorPalette:"Open colors",eraser:"Eraser",eraserOptions:"Erase options",clearCurrentTurn:"Clear this turn",fullscreen:"Expand board",exitFullscreen:"Shrink board",brushSize:"Thickness",thin:"Thin",medium:"Medium",thick:"Thick",boardLabel:"Shared board",endRound:"🗳️ End round",goVote:"🗳️ Vote"},reveal:{title:"Voting",intro:"Discuss and vote for a suspect.",voteMode:"Voting",public:"🗣️ Public",secret:"🤫 Secret",voteFor:"Vote for",selectPlayer:"Choose player",confirmVoteLabel:"Confirm vote",secretIntro:"Take turns voting privately.",startSecret:"Start voting",secretTitle:"Secret voting",passPhoneTo:"Pass the phone to",secretNoLook:"Look in private.",voteSecret:"Vote",secretVoteTitle:"Secret vote",correct:"Correct",wrong:"Wrong",tie:"Tie",revealed:"Revealed",impostorLabel:"Impostor",impostorsLabel:"Impostors",innocentsWin:"Innocents win",impostorsWin:"Impostors win",noImpostorsLabel:"No impostors",noImpostorsText:"This round had no impostors.",wasImpostor:"It was an impostor.",moreImpostors:"More impostors remain.",notImpostor:"It wasn't the impostor. Eliminated:",innocentsLeft:"{count} innocents left.",keepTalking:"Discuss and vote again.",wordWas:"Word:",hintWas:"Hint:",voteAgainTie:"Vote only for tied players.",eliminated:"Eliminated",playAgain:"Another round",viewBoard:"🎨 View board",boardTitle:"Board",closeBoard:"Close",replayPlay:"▶ Play drawing",replayPause:"⏸ Pause",replayResume:"▶ Resume",replayRestart:"↻ Replay",replaySpeed:"Speed",replayFinal:"🖼️ View final drawing",replayAnimation:"🎬 Watch animation",replayFinished:"Final drawing",replayReady:"Ready to play",replayEmpty:"No visible strokes remain.",replayFullscreen:"Full screen",replayExitFullscreen:"Exit full screen",replayProgress:"Playback progress",revealImpostor:"🏁 End and reveal",cancelSecret:"Cancel voting",newGame:"🔄 New game",configure:"⚙️ Settings",confirmVotePrompt:"Expel {name}?",confirmSecret:"Confirm vote?",confirmReveal:"End the game and reveal the word and impostors?",alertWords:"Add words to a category.",alertCategories:"Choose a category.",alertNoWords:"These categories have no words."},timer:{pause:"Pause",resume:"Resume",reset:"Reset",done:"Time's up. End the round whenever you want."}}},Pt=l=>Zu[l]||Zu.es,er=(l,c={})=>l.replace(/\{(\w+)\}/g,(s,y)=>Object.prototype.hasOwnProperty.call(c,y)?c[y]:""),Ef=({onShowHelp:l,onToggleTheme:c,isDark:s})=>{const{state:y,dispatch:g}=ft(),S=Pt(y.language),w=y.language==="es";return i.jsx("section",{className:"screen",children:i.jsxs("div",{className:"home-stack",children:[i.jsx("h1",{className:"home-title",children:S.home.title}),i.jsxs("div",{className:"card card--center home-card",children:[i.jsx("p",{className:"muted",children:S.home.tagline}),i.jsx("button",{type:"button",className:"primary home-start",onClick:()=>g({type:"START_SETUP"}),children:S.home.start})]}),i.jsxs("div",{className:"home-actions",children:[i.jsx("button",{type:"button",className:"icon-button",onClick:l,"aria-label":S.home.helpLabel,children:i.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i.jsx("path",{d:"M12 7.5a2.5 2.5 0 0 1 2.5 2.5c0 1.2-.8 1.9-1.6 2.4-.7.5-.9.7-.9 1.6v.5M12 17.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})})}),i.jsx("button",{type:"button",className:"icon-button icon-button--emoji",onClick:()=>g({type:"SET_LANGUAGE",payload:w?"en":"es"}),"aria-label":S.home.languageToggle,children:w?"🇪🇸":"🇬🇧"}),i.jsx("button",{type:"button",className:"icon-button",onClick:c,"aria-pressed":s,"aria-label":s?S.home.themeToLight:S.home.themeToDark,children:s?i.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i.jsx("path",{d:"M12 3v2.25M12 18.75V21M4.219 4.219 5.47 5.47M18.53 18.53l1.25 1.25M3 12h2.25M18.75 12H21M4.219 19.781 5.47 18.53M18.53 5.47l1.25-1.25M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})}):i.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i.jsx("path",{d:"M21 12.79A9 9 0 0 1 11.21 3a7 7 0 1 0 9.79 9.79Z",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})})})]})]})})},gc=`# icon: ⚡
cocinar;delantal
viajar;maleta
conducir;peaje
estudiar;subrayador
trabajar;rutina
dormir;cama
leer;marcador
escribir;tecla
dibujar;lápiz
cantar;micrófono
bailar;discoteca
correr;zapatilla
nadar;gafas
escalar;magnesio
acampar;tienda
pescar;anzuelo
comprar;bolsa
vender;rebaja
llamar;tono
grabar;micrófono
fotografiar;flash
limpiar;guante
ordenar;cajón
planificar;agenda
reservar;confirmación
celebrar;confeti
discutir;tono
negociar;apretón
descansar;hamaca
meditar;silencio
improvisar;sin plan
saltar;charco
reír;contagio
llorar;película
susurrar;secreto
gritar;gol
escuchar;auricular
observar;prismáticos
esconder;escondite
buscar;bolsillos
navegar;pestaña
patinar;pista
volar;ventanilla
bucear;aleta
aplaudir;final
brindar;copas
desayunar;prisa
cenar;tarde
merendar;entre horas
jugar;turno
entrenar;serie
reciclar;contenedor
reparar;parche
decorar;guirnalda
cortar;tabla
`,yc=`# icon: 🐾
perro;correa
gato;bigotes
conejo;zanahoria
hámster;rueda
caballo;herradura
vaca;campana
oveja;lana
cerdo;barro
gallina;corral
pato;charco
águila;altura
búho;noche
paloma;plaza
cuervo;graznido
delfín;salto
tiburón;pez
ballena;eco
pulpo;tinta
medusa;picor
pingüino;traje
koala;abrazo
canguro;bolsillo
zorro;sigilo
lobo;manada
oso;cueva
ciervo;ramas
jirafa;mirador
elefante;memoria
rinoceronte;blindaje
camaleón;cambio
serpiente;zigzag
lagarto;sol
abeja;zumbido
mariposa;aleteo
león;melena
tigre;rayas
puma;sombra
pantera;sigilo
hiena;risita
mono;imitación
gorila;pecho
orangután;bosque
cebra;patrón
hipopótamo;río lento
cocodrilo;orilla
tortuga;paso lento
rana;charco
sapo;jardín
salamandra;piedra húmeda
loro;repetición
canario;jaula
pavo;abanico
avestruz;carrera
flamenco;una pata
erizo;bola
mapache;antifaz
nutria;juego
castor;dique
murciélago;techo
`,vc=`# icon: 🎨
turquesa;mar
carmesí;seda
dorado;tesoro
violeta;flor
esmeralda;piedra
coral;arrecife
ámbar;resina
azul;cielo
rojo;semáforo
verde;bosque
amarillo;sol
naranja;cítrico
rosa;chicle
negro;noche
blanco;nieve
gris;humo
morado;uva
plateado;metal
beige;arena
granate;vino
celeste;mañana
ocre;tierra
índigo;tinta
lima;ácido
magenta;neón
cian;pantalla
lavanda;aroma
marfil;tecla
caqui;uniforme
azabache;brillo
`,wc=`# icon: 🍽️
tortilla;cebolla
sushi;salmón
paella;amarillo
pizza;caja
hamburguesa;doble piso
ensalada;aceite
sándwich;papel aluminio
croqueta;bar
gazpacho;verano
hummus;pan pita
arepa;plancha
empanada;bolsillo
lasaña;capas
risotto;cuchara
taco;mancha
ramen;bol hondo
ceviche;lima
fajita;chisporroteo
curry;olor fuerte
kebab;papel
falafel;bolita
donut;agujero
churro;azúcar
helado;goteo
flan;cuchara
yogur;tapa
queso;tabla
jamón;corte fino
salchicha;mostaza
albóndiga;salsa
pan;bolsa
croissant;migajas
galleta;leche
chocolate;envoltorio
palomita;crujido
granola;crujido
fresa;semillas
plátano;curva
uva;racimo
manzana;crujido
burrito;enrollado
nacho;queso
tiramisú;cuchara pequeña
brownie;dedos
cupcake;cumpleaños
muffin;mañana
pancake;sirope
waffle;cuadrícula
crepe;doblez
macaron;francés
pudding;vasito
cuscús;especias
gnocchi;patata
dumpling;vapor
kimchi;fermentación
edamame;vaina
tofu;plancha
tempura;crujido
sashimi;plato frío
bruschetta;tostado
pesto;verde
guacamole;nachera
pisto;sartén
tostada;crujido
bizcocho;merienda
`,Cc=`# icon: 🏀
fútbol;balón
baloncesto;naranja
tenis;saque
pádel;cristal
boxeo;campana
voleibol;red
balonmano;mano
rugby;contacto
béisbol;guante
hockey;disco
golf;green
atletismo;pista
gimnasia;colchoneta
esgrima;careta
surf;ola
esquí;remonte
snowboard;tabla
patinaje;hielo
ciclismo;pelotón
triatlón;transición
judo;kimono
karate;cinturón
taekwondo;patada
remo;río
yoga;esterilla
`,Sc=`# icon: 😊
nostalgia;recuerdo
euforia;salto
melancolía;lluvia
gratitud;gracias
ansiedad;reloj
ternura;abrazo
asombro;ojos
alegría;risa
tristeza;lágrima
miedo;sombra
ira;puño
vergüenza;mejillas
orgullo;pecho
envidia;mirada
culpa;silencio
alivio;suspiro
esperanza;horizonte
frustración;muro
celos;comparación
calma;respirar
confianza;mano
decepción;caída
curiosidad;pregunta
empatía;escucha
soledad;eco
admiración;aplauso
impaciencia;cola
sorpresa;regalo
serenidad;lago
confusión;laberinto
`,kc=`# icon: 🥂
Nochevieja;balance
Año Nuevo;estreno
campanadas;espera
uvas de la suerte;prisa
cotillón;accesorio
brindis;deseo
champán;presión
cava;bodega
confeti;barrer
serpentinas;enredo
matasuegras;broma
gorro de fiesta;cartón
antifaz;incógnito
fuegos artificiales;distancia
petardo;sobresalto
bengala;pulso
cuenta atrás;nervios
propósitos;pendiente
resaca;persiana
Puerta del Sol;gentío
cuartos;confusión
reloj de la torre;altura
ropa interior roja;superstición
lentejas;despensa
beso de medianoche;cercanía
San Silvestre;frío
agenda nueva;páginas
calendario;pared
balance del año;perspectiva
cena de fin de año;sobremesa
`,xc=`# icon: 🗺️
aeropuerto;cola
estación;andén
biblioteca;silencio
farmacia;ticket
hospital;pasillo
gimnasio;pesas
estadio;gradas
cine;butaca
teatro;escenario
museo;pasos
playa;arena
montaña;sendero
parque;banco
plaza;fuente
mercado;puestos
supermercado;carrito
panadería;cola
cafetería;taza
bar;servilleta
restaurante;cuenta
hotel;recepción
oficina;reunión
escuela;timbre
universidad;campus
iglesia;eco
aparcamiento;ticket
gasolinera;manguera
tienda;probador
peluquería;espejo
lavandería;monedas
zoológico;familia
acuario;cristal
discoteca;luces
auditorio;fila
piscina;cloro
spa;silencio
mirador;atardecer
acantilado;viento
camping;linterna
refugio;chimenea
castillo;muralla
palacio;escalera
puerto;amarre
puente;paso
túnel;eco
autopista;carriles
granja;amanecer
fábrica;turno
almacén;palet
taller;herramienta
laboratorio;bata
tribunal;estrado
comisaría;denuncia
mercadillo;regateo
`,_c=`# icon: ©️
Nike;zapatillas
Apple;diseño
Coca-Cola;burbujas
IKEA;muebles
Netflix;streaming
Ferrari;caballo
McDonald's;arcos
Google;búsqueda
Adidas;rayas
Samsung;pantalla
Microsoft;ventanas
Amazon;paquete
Tesla;eléctrico
Disney;castillo
Lego;ladrillos
Spotify;música
YouTube;vídeo
Instagram;fotos
TikTok;baile
Starbucks;café
Nintendo;consola
PlayStation;mando
Xbox;mando
Rolex;reloj
Zara;ropa
Toyota;coche
Red Bull;alas
Oreo;galleta
Visa;tarjeta
L'Oréal;belleza
`,Ec=`# icon: 🎵
guitarra;cuerdas
rock;amplificador
piano;teclas
batería;baquetas
reggaetón;ritmo
violín;arco
jazz;improvisación
flauta;aire
salsa;baile
rap;rimas
ópera;voz
pop;radio
metal;distorsión
blues;melancolía
electrónica;sintetizador
country;sombrero
hip hop;calle
disco;bola
tango;abrazo
flamenco;palmas
clarinete;caña
trompeta;metal
saxofón;solo
arpa;cuerdas
acordeón;fuelle
coro;voces
micrófono;escenario
concierto;aplausos
orquesta;director
vinilo;aguja
`,jc=`# icon: 🌿
montaña;botas
río;piedras
bosque;bichos
desierto;caliente
océano;profundidad
volcán;caliente
cascada;salto
isla;aislamiento
cueva;oscuridad
glaciar;grieta
tormenta;estruendo
arcoíris;color
nube;avión
viento;cometa
terremoto;grieta
huracán;giro
lago;orilla
selva;humedad
pradera;hierba
acantilado;altura
`,Nc=`# icon: 🎄
Papá Noel;sigilo
Reyes Magos;espera
Melchor;solemnidad
Gaspar;comitiva
Baltasar;desfile
elfo;turno
reno;bosque
Rudolf;animal
trineo;desliz
árbol de Navidad;rincón
belén;miniatura
pesebre;madera
estrella de Oriente;rumbo
pastor;campo
ángel;altura
villancico;estribillo
pandereta;muñeca
zambomba;vibración
espumillón;enredo
guirnalda;curva
luces navideñas;fachada
bola de Navidad;reflejo
corona de Adviento;ciclo
calendario de Adviento;paciencia
muérdago;umbral
calcetín navideño;repisa
regalo;intriga
papel de regalo;pliegue
carta a los Reyes;buzón
carbón dulce;advertencia
turrón;sobremesa
polvorón;sequedad
mazapán;molde
roscón de Reyes;turno
panettone;altura
bastón de caramelo;curva
galleta de jengibre;recorte
Nochebuena;sobremesa
cabalgata;acera
amigo invisible;presupuesto
jersey navideño;estampado
`,Tc=`# icon: 📦
paraguas;chaparrón
linterna;apagón
reloj;segundero
llave;bolsillo
cartera;tarjeta
gafas;huellas
auricular;cable
cargador;cable
teclado;clic
ratón;alfombrilla
monitor;reflejo
impresora;atasco
microondas;pitido
nevera;imanes
horno;guante
sartén;aceite
cuchillo;tabla
tenedor;puntas
cuchara;postre
plato;lavavajillas
vaso;condensación
botella;rosca
mochila;cremallera
maleta;ruedas
casco;hebilla
cepillo;pelos
toalla;ganchito
jabón;espuma
champú;ducha
secador;ruido
plancha;vapor
aspiradora;polvo
ventilador;verano
calefactor;invierno
televisor;mando
martillo;golpe
destornillador;giro
tijera;papel
grapadora;oficina
pegamento;manualidad
cinta;paquete
carpeta;archivos
cuaderno;espiral
bolígrafo;mancha
lapicero;mina
borrador;viruta
regla;línea
calculadora;teclas
termómetro;fiebre
candado;taquilla
silla;respaldo
mesa;esquina
cortina;ventana
almohada;funda
manta;siesta
tostadora;palanca
batidora;ruido
cafetera;goteo
llavero;sonido
radio;sintonía
`,Mc=`# icon: 🌍
Japón;sushi
Brasil;carnaval
Egipto;pirámides
Australia;canguros
Noruega;fiordos
México;tacos
India;especias
Canadá;arce
España;paella
Francia;torre
Italia;pasta
Alemania;autopista
Argentina;tango
Chile;andes
Colombia;café
Perú;machu picchu
China;muralla
Corea del Sur;k-pop
Marruecos;zoco
Grecia;islas
Portugal;azulejos
Estados Unidos;estrellas
Reino Unido;té
Irlanda;trébol
Suiza;reloj
Suecia;ikea
Turquía;bazar
Tailandia;templos
Sudáfrica;safari
Nueva Zelanda;kiwi
`,Pc=`# icon: 🎬
Titanic;iceberg
Matrix;pastilla
Coco;guitarra
Avatar;azul
Gladiator;arena
Inception;sueños
Frozen;nieve
Jurassic Park;ámbar
El Padrino;familia
Star Wars;sable
Harry Potter;andén
El Señor de los Anillos;viaje
Toy Story;juguetes
Buscando a Nemo;océano
Shrek;pantano
La La Land;jazz
Interstellar;espacio
Joker;sonrisa
Rocky;escaleras
Forrest Gump;banco
El Rey León;sabana
Mulan;honor
Aladdin;lámpara
Up;globos
Ratatouille;cocina
Cars;carrera
Black Panther;traje
Los Vengadores;equipo
El Caballero Oscuro;dilema
Piratas del Caribe;brújula
`,bc=`# icon: 🧑‍💼
médico;guardia
enfermero;turno
dentista;guante
abogado;pleito
bombero;sirena
policía;radio
piloto;vuelo
azafato;pasillo
camarero;bandeja
cocinero;delantal
panadero;harina
carpintero;serrín
fontanero;llave inglesa
electricista;fusible
mecánico;grasa
ingeniero;diagrama
programador;commit
diseñador;paleta
arquitecto;maqueta
fotógrafo;enfoque
periodista;titular
profesor;pizarra
psicólogo;consulta
veterinario;jaula
farmacéutico;receta
cajero;código de barras
repartidor;timbre
taxista;parada
jardinero;tijera
actor;ensayo
cirujano;mascarilla
traductor;matiz
contable;cierre
auditor;carpeta
albañil;cemento
soldador;chispa
minero;casco sucio
pescador;amanecer
pastelero;glaseado
frutero;caja
florista;ramo
joyero;lupa
relojero;muelle
científico;hipótesis
investigador;indicio
entrenador;pizarra
árbitro;silbato
socorrista;torre
astronauta;gravedad
meteorólogo;mapa
guía;banderita
locutor;micrófono
barbero;navaja
carnicero;delantal
camionero;kilómetro
`,Rc=`# icon: 📺
Friends;sofá
Stranger Things;bicicletas
Breaking Bad;química
The Office;fotocopiadora
Squid Game;deuda
La Casa de Papel;máscara
Juego de Tronos;linaje
Los Simpson;amarillo
Futurama;reparto
The Mandalorian;casco
Dark;tiempo
Lost;isla
Sherlock;deducción
Peaky Blinders;gorra
The Crown;palacio
Black Mirror;pantalla
Narcos;cartel
The Last of Us;hongo
House;diagnóstico
Dexter;sangre
Modern Family;convivencia
How I Met Your Mother;paraguas
The Walking Dead;zombis
Better Call Saul;abogado
Vikingos;barcos
Euphoria;brillo
Arcane;hextech
The Boys;héroes
Westworld;robots
Doctor Who;cabina
`,Lc=`# icon: 🦸
Spider-Man;telaraña
Batman;cueva
Wolverine;garras
Wonder Woman;lazo
Thanos;guante
Hulk;verde
Flash;relámpago
Superman;capa
Iron Man;armadura
Capitán América;escudo
Thor;martillo
Doctor Strange;hechizos
Aquaman;océano
Catwoman;negra
Loki;engaño
Deadpool;chistes
Black Panther;traje
Ant-Man;pequeño
Viuda Negra;espía
Bruja Escarlata;caos
Green Lantern;anillo
Harley Quinn;martillo
Joker;sonrisa
Magneto;metal
Profesor X;mente
Robin;compañero
Groot;árbol
Rocket;mapache
`,Ic=`# icon: 💻
iphone;costoso
android;robot
internet;red
wifi;clave
bluetooth;emparejar
gps;mapa
contraseña;asteriscos
app;descargar
pantalla táctil;dedo
cámara;foto
selfie;frontal
correo;bandeja
mensaje;burbuja
notificación;campana
cargador;enchufe
batería;porcentaje
auriculares;cable
altavoz;volumen
smart tv;aplicaciones
streaming;serie
videollamada;cara
nube;guardar
usb;conector
memoria;guardar
consola;mandos
juego en línea;partida
redes sociales;deslizar
actualización;reinicio
robot;ayudante
dron;vuelo
`,Oc=`# icon: 🚗
avión;alas
bicicleta;pedales
submarino;profundidad
tren;vías
helicóptero;hélice
patinete;manillar
canoa;río
coche;volante
autobús;paradas
metro;túnel
tranvía;cables
barco;puerto
velero;viento
moto;casco
camión;carga
tractor;campo
ambulancia;sirena
taxi;taxímetro
globo aerostático;cesta
cohete;despegue
ferry;pasajeros
monopatín;tabla
teleférico;cabina
trineo;nieve
limusina;lujo
caravana;viaje
jet ski;olas
funicular;pendiente
dirigible;aire
camello;desierto
`,zc=`# icon: 🎮
Minecraft;bloques
Fortnite;construcción
Mario;seta
Zelda;trifuerza
GTA;ciudad
Tetris;piezas
FIFA;balón
Among Us;impostor
Pokémon;captura
Sonic;anillos
Pac-Man;fantasmas
Street Fighter;hadouken
Mortal Kombat;fatality
Call of Duty;soldado
League of Legends;carril
Valorant;agentes
Overwatch;equipo
Roblox;mundos
Animal Crossing;aldea
Doom;demonios
Halo;anillo
Skyrim;dragón
Elden Ring;runa
The Sims;casa
Portal;laboratorio
Fall Guys;obstáculos
Hades;inframundo
Hollow Knight;insectos
God of War;hacha
Resident Evil;zombis
Uncharted;tesoro
The Last of Us;hongo
Spider-Man;telaraña
Gran Turismo;volante
Horizon;máquinas
Ghost of Tsushima;katana
Bloodborne;cazador
Ratchet & Clank;llave
Crash Bandicoot;cajas
LittleBigPlanet;saco
Final Fantasy VII;materia
Metal Gear Solid;caja
Tekken;puños
Kingdom Hearts;llave espada
Shadow of the Colossus;gigante
`,Ac=`# icon: ⚡
cook;apron
travel;suitcase
drive;toll
study;highlighter
work;routine
sleep;bed
read;bookmark
write;key
draw;pencil
sing;microphone
dance;nightclub
run;sneaker
swim;goggles
climb;chalk
camp;tent
fish;hook
buy;bag
sell;sale
call;ringtone
record;microphone
photograph;flash
clean;glove
tidy;drawer
plan;planner
book;confirmation
celebrate;confetti
argue;tone
negotiate;handshake
rest;hammock
meditate;silence
improvise;no plan
jump;puddle
laugh;no reason
cry;movie
whisper;secret
shout;goal
listen;earbud
observe;binoculars
hide;behind
search;pockets
browse;tab
skate;rink
fly;window seat
dive;fin
clap;finale
toast;glasses
have breakfast;hurry
have dinner;late
snack;between meals
play;turn
train;set
recycle;bin
repair;patch
decorate;garland
cut;cutting board
`,Dc=`# icon: 🐾
dog;leash
cat;whiskers
rabbit;carrot
hamster;wheel
horse;horseshoe
cow;bell
sheep;wool
pig;mud
chicken;coop
duck;puddle
eagle;circles
owl;night
pigeon;square
crow;glint
dolphin;jump
shark;silence
whale;echo
octopus;ink
jellyfish;sting
penguin;suit
koala;hug
kangaroo;pouch
fox;stealth
wolf;pack
bear;cave
deer;branches
giraffe;lookout
elephant;memory
rhinoceros;armor
chameleon;change
snake;zigzag
lizard;sun
bee;buzz
butterfly;flutter
lion;mane
tiger;stripes
puma;shadow
panther;stealth
hyena;giggle
monkey;imitation
gorilla;chest
orangutan;forest
zebra;pattern
hippopotamus;slow river
crocodile;shore
turtle;slow step
frog;puddle
toad;garden
salamander;damp stone
parrot;repeat
canary;cage
turkey;feather
ostrich;race
flamingo;one leg
hedgehog;ball
raccoon;thief
otter;play
beaver;dam
bat;ceiling
`,Vc=`# icon: ©️
Nike;sneakers
Apple;expensive
Coca-Cola;bubbles
IKEA;furniture
Netflix;streaming
Ferrari;horse
McDonald's;arches
Google;search
Adidas;stripes
Samsung;screen
Microsoft;windows
Amazon;package
Tesla;electric
Disney;castle
Lego;bricks
Spotify;music
YouTube;video
Instagram;photos
TikTok;dance
Starbucks;coffee
Nintendo;console
PlayStation;controller
Xbox;controller
Rolex;watch
Zara;clothes
Toyota;car
Red Bull;wings
Oreo;cookie
Visa;card
L'Oréal;beauty
`,Fc=`# icon: 🎄
Santa Claus;stealth
Three Wise Men;anticipation
Melchior;solemnity
Caspar;entourage
Balthazar;parade
elf;shift
reindeer;forest
Rudolph;animal
sleigh;glide
Christmas tree;corner
nativity scene;miniature
manger;wood
Star of Bethlehem;direction
shepherd;countryside
angel;height
Christmas carol;refrain
tambourine;wrist
friction drum;vibration
tinsel;tangle
garland;curve
Christmas lights;facade
bauble;reflection
Advent wreath;cycle
Advent calendar;patience
mistletoe;doorway
Christmas stocking;mantelpiece
present;intrigue
wrapping paper;fold
letter to Santa;mailbox
candy coal;warning
nougat;after dinner
polvorón;dryness
marzipan;mold
king cake;turn
panettone;height
candy cane;curve
gingerbread cookie;cutout
Christmas Eve;after dinner
Three Kings parade;sidewalk
Secret Santa;budget
Christmas jumper;pattern
`,Wc=`# icon: 🎨
turquoise;sea
crimson;silk
golden;treasure
violet;flower
emerald;gem
coral;reef
amber;resin
blue;sky
red;traffic light
green;forest
yellow;sun
orange;citrus
pink;gum
black;night
white;snow
gray;smoke
purple;grape
silver;metal
beige;sand
maroon;wine
sky blue;morning
ochre;earth
indigo;ink
lime;sour
magenta;neon
cyan;screen
lavender;scent
ivory;key
khaki;uniform
jet black;shine
`,Bc=`# icon: 🌍
Japan;sushi
Brazil;carnival
Egypt;pyramids
Australia;kangaroos
Norway;fjords
Mexico;tacos
India;spices
Canada;maple
Spain;paella
France;tower
Italy;pasta
Germany;autobahn
Argentina;tango
Chile;andes
Colombia;coffee
Peru;machu picchu
China;wall
South Korea;k-pop
Morocco;souk
Greece;islands
Portugal;tiles
United States;stars
United Kingdom;tea
Ireland;clover
Switzerland;watch
Sweden;ikea
Turkey;bazaar
Thailand;temples
South Africa;safari
New Zealand;kiwi
`,Uc=`# icon: 😊
nostalgia;memory
euphoria;jump
melancholy;rain
gratitude;thanks
anxiety;clock
tenderness;hug
awe;eyes
joy;laugh
sadness;tear
fear;shadow
anger;fist
embarrassment;cheeks
pride;chest
envy;glance
guilt;silence
relief;sigh
hope;horizon
frustration;wall
jealousy;comparison
calm;breathing
trust;hand
disappointment;fall
curiosity;question
empathy;listening
loneliness;echo
admiration;applause
impatience;queue
surprise;gift
serenity;lake
confusion;maze
`,Hc=`# icon: 🍽️
omelet;onion
sushi;salmon
paella;Sunday
pizza;box
burger;double stack
salad;cold fork
sandwich;foil
croquette;bar
gazpacho;summer
hummus;pita bread
arepa;griddle
empanada;pocket
lasagna;layers
risotto;spoon
taco;stain
ramen;deep bowl
ceviche;lime
fajita;sizzle
curry;strong smell
kebab;paper
falafel;ball
donut;hole
churro;sugar
ice cream;drip
flan;spoon
yogurt;lid
cheese;board
ham;thin slice
sausage;mustard
meatball;sauce
bread;bag
croissant;crumbs
cookie;milk
chocolate;wrapper
popcorn;crunch
granola;crunch
strawberry;seeds
banana;curve
grape;cluster
apple;crunch
burrito;midnight
nacho;cheese
tiramisu;small spoon
brownie;fingers
cupcake;birthday
muffin;morning
pancake;syrup
waffle;hotel
crepe;street stand
macaron;pretty box
pudding;small cup
couscous;spices
gnocchi;lazy Sunday
dumpling;steam
kimchi;weird smell
edamame;bar
tofu;griddle
tempura;crunch
sashimi;cold plate
bruschetta;toast
pesto;green
guacamole;chip bowl
pisto;skillet
toast;crunch
sponge cake;afternoon snack
`,$c=`# icon: 🎬
Titanic;iceberg
Matrix;pill
Coco;guitar
Avatar;blue
Gladiator;arena
Inception;dreams
Frozen;snow
Jurassic Park;dinosaurs
The Godfather;family
Star Wars;lightsaber
Harry Potter;platform
The Lord of the Rings;ring
Toy Story;toys
Finding Nemo;ocean
Shrek;swamp
La La Land;jazz
Interstellar;space
Joker;smile
Rocky;stairs
Forrest Gump;bench
The Lion King;savanna
Mulan;honor
Aladdin;lamp
Up;balloons
Ratatouille;kitchen
Cars;race
Black Panther;suit
The Avengers;team
The Dark Knight;dilemma
Pirates of the Caribbean;compass
`,Gc=`# icon: 🎵
guitar;strings
rock;amplifier
piano;keys
drums;sticks
reggaeton;rhythm
violin;bow
jazz;improvisation
flute;air
salsa;dance
rap;rhymes
opera;voice
pop;radio
metal;distortion
blues;melancholy
electronic;synthesizer
country;hat
hip hop;street
disco;ball
tango;embrace
flamenco;claps
clarinet;reed
trumpet;brass
saxophone;solo
harp;strings
accordion;bellows
choir;voices
microphone;stage
concert;applause
orchestra;conductor
vinyl;needle
`,Qc=`# icon: 🌿
mountain;boots
river;rocks
forest;bugs
desert;hot
ocean;sand
volcano;hot
waterfall;jump
island;surrounded
cave;darkness
glacier;water
storm;water
rainbow;lights
cloud;plane
wind;kite
earthquake;crack
hurricane;spin
lake;shore
jungle;humidity
meadow;grass
cliff;height
`,Yc=`# icon: 🥂
New Year's Eve;reflection
New Year's Day;fresh start
midnight chimes;anticipation
lucky grapes;rush
party favors;accessory
toast;wish
champagne;pressure
cava;cellar
confetti;sweeping
streamers;tangle
party blower;prank
party hat;cardboard
masquerade mask;incognito
fireworks;distance
firecracker;startle
sparkler;steady hand
countdown;nerves
resolutions;unfinished
hangover;blinds
Puerta del Sol;crowd
quarter chimes;confusion
clock tower;height
red underwear;superstition
lentils;pantry
midnight kiss;closeness
San Silvestre race;cold
new planner;pages
calendar;wall
year in review;perspective
New Year's Eve dinner;after-dinner chat
`,Kc=`# icon: 📦
umbrella;downpour
flashlight;power outage
clock;second hand
key;pocket
wallet;card
glasses;smudges
earbud;cable
charger;cable
keyboard;click
mouse;pad
monitor;reflection
printer;jam
microwave;beep
fridge;magnets
oven;mitt
frying pan;oil
knife;cutting board
fork;three prongs
spoon;dessert
plate;dishwasher
glass;condensation
bottle;cap
backpack;zipper
suitcase;wheels
helmet;buckle
brush;hair
towel;hook
soap;foam
shampoo;shower
hair dryer;noise
iron;steam
vacuum;dust
fan;summer
heater;winter
TV;remote
hammer;hit
screwdriver;twist
scissors;paper
stapler;office
glue;craft
tape;package
folder;files
notebook;spiral
pen;stain
pencil;lead
eraser;shavings
ruler;line
calculator;keys
thermometer;fever
padlock;spare key
chair;backrest
table;corner
curtain;window
pillow;couch
blanket;nap
toaster;lever
blender;noise
coffee maker;drip
keychain;sound
radio;dial
`,qc=`# icon: 🗺️
airport;line
station;platform
library;silence
pharmacy;receipt
hospital;hallway
gym;weights
stadium;stands
cinema;seat
theater;stage
museum;footsteps
beach;sand
mountain;trail
park;bench
square;fountain
market;stalls
supermarket;cart
bakery;line
cafe;cup
bar;napkin
restaurant;bill
hotel;reception
office;meeting
school;bell
university;campus
church;echo
parking;ticket
gas station;hose
shop;fitting room
hair salon;mirror
laundromat;coins
zoo;family
aquarium;glass
club;lights
auditorium;row
pool;chlorine
spa;silence
lookout;sunset
cliff;wind
campsite;flashlight
lodge;fireplace
castle;wall
palace;staircase
harbor;moorings
bridge;crossing
tunnel;echo
highway;lanes
farm;sunrise
factory;shift
warehouse;pallet
workshop;tools
laboratory;lab coat
courthouse;bench
police station;report
flea market;bargain
`,Xc=`# icon: 🧑‍💼
doctor;shift
nurse;shift
dentist;glove
lawyer;case
firefighter;siren
police officer;radio
pilot;flight
flight attendant;aisle
waiter;tray
cook;apron
baker;flour
carpenter;sawdust
plumber;wrench
electrician;fuse
mechanic;grease
engineer;diagram
programmer;commit
designer;palette
architect;model
photographer;focus
journalist;headline
teacher;whiteboard
psychologist;session
vet;cage
pharmacist;prescription
cashier;barcode
delivery;doorbell
taxi driver;stand
gardener;shears
actor;rehearsal
surgeon;mask
translator;double text
accountant;closing
auditor;folder
bricklayer;cement
welder;sparks
miner;dirty helmet
fisherman;sunrise
pastry chef;icing
fruit seller;crate
florist;bouquet
jeweler;magnifier
watchmaker;spring
scientist;hypothesis
researcher;note
coach;board
referee;whistle
lifeguard;tower
astronaut;gravity
meteorologist;map
guide;flag
broadcaster;microphone
barber;razor
butcher;apron
truck driver;mile
`,Jc=`# icon: 🏀
soccer;goal
basketball;hoop
tennis;serve
padel;glass
boxing;bell
volleyball;net
handball;hand
rugby;contact
baseball;glove
hockey;puck
golf;green
track and field;track
gymnastics;mat
fencing;mask
surf;wave
skiing;lift
snowboard;board
skating;ice
cycling;peloton
triathlon;transition
judo;gi
karate;belt
taekwondo;kick
rowing;river
yoga;mat
`,Zc=`# icon: 🦸
Spider-Man;web
Batman;bat
Wolverine;claws
Wonder Woman;lasso
Thanos;gauntlet
Hulk;green
Flash;speed
Superman;cape
Iron Man;armor
Captain America;shield
Thor;hammer
Black Widow;spy
Doctor Strange;spells
Aquaman;ocean
Catwoman;cat
Loki;trickery
Deadpool;jokes
Black Panther;suit
Ant-Man;tiny
Scarlet Witch;chaos
Green Lantern;ring
Harley Quinn;mallet
Joker;smile
Magneto;metal
Professor X;mind
Raven;mystery
Robin;sidekick
Groot;tree
Rocket;raccoon
Cyclops;visor
`,ed=`# icon: 📺
Friends;couch
Stranger Things;bikes
Breaking Bad;chemistry
The Office;office
Squid Game;games
Money Heist;mask
Game of Thrones;throne
The Simpsons;yellow
Futurama;delivery
The Mandalorian;helmet
Dark;time
Lost;island
Sherlock;deduction
Peaky Blinders;cap
The Crown;palace
Black Mirror;screen
Narcos;cartel
The Last of Us;fungus
House;diagnosis
Dexter;blood
Modern Family;family
How I Met Your Mother;umbrella
The Walking Dead;walkers
Better Call Saul;lawyer
Vikings;ships
Euphoria;glitter
Arcane;hextech
The Boys;heroes
Westworld;robots
Doctor Who;booth
`,nd=`# icon: 💻
iphone;expensive
android;robot
internet;network
wifi;password
bluetooth;pairing
gps;map
password;secret
app;download
touchscreen;finger
camera;photo
selfie;front
email;inbox
message;bubble
notification;bell
charger;plug
battery;percentage
headphones;cable
speaker;volume
smart tv;apps
streaming;series
video call;face
cloud;save
usb;stick
memory;storage
console;controllers
online game;match
social media;timeline
update;restart
robot;helper
drone;flight
`,td=`# icon: 🚗
airplane;wings
bicycle;pedals
submarine;depth
train;tracks
helicopter;rotor
scooter;handlebar
canoe;river
car;wheel
bus;stops
subway;tunnel
tram;cables
boat;harbor
sailboat;wind
motorcycle;helmet
truck;cargo
tractor;field
ambulance;siren
taxi;meter
hot air balloon;basket
rocket;launch
ferry;passengers
skateboard;deck
cable car;cabin
sled;snow
limousine;luxury
camper van;trip
jet ski;waves
funicular;slope
airship;air
camel;desert
`,rd=`# icon: 🎮
Minecraft;blocks
Fortnite;building
Mario;mushroom
Zelda;triforce
GTA;city
Tetris;pieces
FIFA;ball
Among Us;impostor
Pokémon;capture
Sonic;rings
Pac-Man;ghosts
Street Fighter;hadouken
Mortal Kombat;fatality
Call of Duty;soldier
League of Legends;lane
Valorant;agents
Overwatch;team
Roblox;worlds
Animal Crossing;village
Doom;demons
Halo;ring
Skyrim;dragon
Elden Ring;rune
The Sims;house
Portal;portals
Fall Guys;obstacles
Hades;underworld
Hollow Knight;insects
God of War;axe
Resident Evil;zombies
Uncharted;treasure
The Last of Us;fungus
Spider-Man;web
Gran Turismo;wheel
Horizon;machines
Ghost of Tsushima;katana
Bloodborne;hunter
Ratchet & Clank;wrench
Crash Bandicoot;crates
LittleBigPlanet;sack
Final Fantasy VII;materia
Metal Gear Solid;box
Tekken;fists
Kingdom Hearts;keyblade
Shadow of the Colossus;giant
`,ec=[{id:"festivities",icon:"🎄",categories:{es:["Navidad","Fin de año"],en:["Christmas","New Year"]}},{id:"easy",icon:"🟢",categories:{es:["Animal","Comida","Deporte","Lugar","Profesión","Transporte"],en:["Animal","Food","Sport","Place","Profession","Transport"]}},{id:"medium",icon:"🟡",categories:{es:["Películas","Series","Países","Objeto","Naturaleza","Música","Tecnología","Videojuegos","Superhéroes","Colores"],en:["Movies","TV Shows","Countries","Object","Nature","Music","Technology","Video Games","Superheroes","Colors"]}},{id:"hard",icon:"🔴",categories:{es:["Emociones","Marcas","Colores","Tecnología","Naturaleza","Objeto","Acción"],en:["Emotions","Brands","Colors","Technology","Nature","Object","Action"]}},{id:"daily",icon:"🏠",categories:{es:["Animal","Comida","Deporte","Lugar","Profesión","Transporte","Objeto"],en:["Animal","Food","Sport","Place","Profession","Transport","Object"]}},{id:"popCulture",icon:"🎭",categories:{es:["Películas","Series","Música","Videojuegos","Superhéroes","Marcas"],en:["Movies","TV Shows","Music","Video Games","Superheroes","Brands"]}},{id:"world",icon:"🌍",categories:{es:["Países","Lugar","Transporte","Naturaleza","Comida"],en:["Countries","Place","Transport","Nature","Food"]}},{id:"creative",icon:"✨",categories:{es:["Colores","Emociones","Acción","Naturaleza","Música"],en:["Colors","Emotions","Action","Nature","Music"]}},{id:"quickParty",icon:"⚡",categories:{es:["Animal","Comida","Deporte","Lugar"],en:["Animal","Food","Sport","Place"]}},{id:"movieNight",icon:"🍿",categories:{es:["Películas","Series","Superhéroes","Marcas"],en:["Movies","TV Shows","Superheroes","Brands"]}},{id:"gamer",icon:"🎮",categories:{es:["Videojuegos","Tecnología","Superhéroes","Marcas"],en:["Video Games","Technology","Superheroes","Brands"]}}],nc={es:Object.assign({"../data/categories/es/Acción.csv":gc,"../data/categories/es/Animal.csv":yc,"../data/categories/es/Colores.csv":vc,"../data/categories/es/Comida.csv":wc,"../data/categories/es/Deporte.csv":Cc,"../data/categories/es/Emociones.csv":Sc,"../data/categories/es/Fin de año.csv":kc,"../data/categories/es/Lugar.csv":xc,"../data/categories/es/Marcas.csv":_c,"../data/categories/es/Música.csv":Ec,"../data/categories/es/Naturaleza.csv":jc,"../data/categories/es/Navidad.csv":Nc,"../data/categories/es/Objeto.csv":Tc,"../data/categories/es/Países.csv":Mc,"../data/categories/es/Películas.csv":Pc,"../data/categories/es/Profesión.csv":bc,"../data/categories/es/Series.csv":Rc,"../data/categories/es/Superhéroes.csv":Lc,"../data/categories/es/Tecnología.csv":Ic,"../data/categories/es/Transporte.csv":Oc,"../data/categories/es/Videojuegos.csv":zc}),en:Object.assign({"../data/categories/en/Action.csv":Ac,"../data/categories/en/Animal.csv":Dc,"../data/categories/en/Brands.csv":Vc,"../data/categories/en/Christmas.csv":Fc,"../data/categories/en/Colors.csv":Wc,"../data/categories/en/Countries.csv":Bc,"../data/categories/en/Emotions.csv":Uc,"../data/categories/en/Food.csv":Hc,"../data/categories/en/Movies.csv":$c,"../data/categories/en/Music.csv":Gc,"../data/categories/en/Nature.csv":Qc,"../data/categories/en/New Year.csv":Yc,"../data/categories/en/Object.csv":Kc,"../data/categories/en/Place.csv":qc,"../data/categories/en/Profession.csv":Xc,"../data/categories/en/Sport.csv":Jc,"../data/categories/en/Superheroes.csv":Zc,"../data/categories/en/TV Shows.csv":ed,"../data/categories/en/Technology.csv":nd,"../data/categories/en/Transport.csv":td,"../data/categories/en/Video Games.csv":rd})},jf=(l,c)=>c[l]||"🏷️",tc=l=>({id:`custom-${Date.now()}`,language:l,name:"",icon:"✨",rows:[{word:"",hint:""},{word:"",hint:""},{word:"",hint:""}]}),Nf=()=>{const{state:l,dispatch:c}=ft(),s=Pt(l.language),[y,g]=P.useState([]),[S,w]=P.useState(0),[j,x]=P.useState(null),[E,I]=P.useState(null),[_,O]=P.useState([]),[re,ee]=P.useState(""),[te,X]=P.useState(!1),[ie,K]=P.useState([]),Z=P.useRef(null),ne=P.useRef(null),oe=P.useRef(null),fe=P.useRef(!1),ge=P.useMemo(()=>[{id:"players",label:s.setup.steps.players},{id:"mode",label:s.setup.steps.mode},{id:"categories",label:s.setup.steps.categories}],[s]),we=nc[l.language]||nc.es,A=P.useMemo(()=>uc(we),[we]),W=P.useMemo(()=>cc(l.customCategories,l.language),[l.customCategories,l.language]),R=P.useMemo(()=>dc(A,W,l.language),[W,A,l.language]),F=P.useMemo(()=>R.entries,[R.entries]),Q=P.useMemo(()=>R.categories,[R.categories]),Ce=P.useMemo(()=>R.icons,[R.icons]),ye=P.useMemo(()=>new Set(A.categories),[A.categories]),ke=P.useMemo(()=>l.customCategories.filter(k=>k.language===l.language),[l.customCategories,l.language]),ue=E?l.customCategories.find(k=>k.id===E.id):null,D=E?ye.has(E.name):!1,$=P.useMemo(()=>l.selectedCategories.filter(k=>Q.includes(k)),[Q,l.selectedCategories]),B=P.useMemo(()=>l.categoryMode!=="custom"?F:$.length?F.filter(k=>$.includes(k.category)):[],[$,l.categoryMode,F]),m=l.categoryMode==="custom"?$.length:Q.length,T=l.categoryMode==="custom"?B.length:F.length,pe=m>0&&T>0,ce=ge[S],he=S===0,me=S===ge.length-1,Ee=()=>{g([]),K([]),c({type:"RESET_ALL"})},Se=k=>{{X(!1),K([]),c({type:"SET_CATEGORY_MODE",payload:"all"});return}},Ne=k=>{const V=$.includes(k)?$.filter(U=>U!==k):[...$,k];c({type:"SET_SELECTED_CATEGORIES",payload:V})},Ve=k=>{const U=(k.categories[l.language]||k.categories.es).filter($e=>Q.includes($e));if(!U.length)return;const de=ie.includes(k.id),Me=de?ie.filter($e=>$e!==k.id):[...ie,k.id],Fe=l.categoryMode==="custom"?$:[],hn=new Set(ec.filter($e=>Me.includes($e.id)).flatMap($e=>($e.categories[l.language]||$e.categories.es).filter(Gn=>Q.includes(Gn)))),$n=de?Fe.filter($e=>!U.includes($e)||hn.has($e)):Array.from(new Set([...Fe,...U]));K(Me),c({type:"SET_CATEGORY_MODE",payload:"custom"}),c({type:"SET_SELECTED_CATEGORIES",payload:$n})},N=()=>{if(l.categoryMode!=="custom"){K([]),c({type:"SET_SELECTED_CATEGORIES",payload:Q}),c({type:"SET_CATEGORY_MODE",payload:"custom"}),X(!0);return}X(k=>!k)},xe=()=>{K([]),c({type:"SET_CATEGORY_MODE",payload:"custom"}),c({type:"SET_SELECTED_CATEGORIES",payload:Q})},Be=()=>{K([]),c({type:"SET_CATEGORY_MODE",payload:"custom"}),c({type:"SET_SELECTED_CATEGORIES",payload:[]})},Xe=()=>{g([]),O([]);const k=tc(l.language);I(k)},In=k=>{g([]),O([]);const V={...k,rows:k.rows.length?k.rows:[{word:"",hint:""}]};I(V)},Hr=(k,V)=>{if(V){In(V);return}g([]),O([]);const U=A.entries.filter(de=>de.category===k).map(de=>({word:de.word,hint:de.hint}));I({id:`custom-${l.language}-${Date.now()}-${k}`,language:l.language,name:k,icon:A.icons[k]||"✨",rows:U.length?U:[{word:"",hint:""}]})},nr=(k,V="")=>{const U=Xl(k,V);if(!U.rows.length){O([s.setup.errors.customCategoryImport]);return}O([]),I(de=>({...de||tc(l.language),language:l.language,name:de?.name?.trim()?de.name:U.name,icon:U.icon,rows:U.rows}))},$r=k=>{const V=k.target.files?.[0];if(!V)return;const U=new FileReader;U.onload=()=>{nr(String(U.result||""),V.name),k.target.value=""},U.onerror=()=>{O([s.setup.errors.customCategoryImport]),k.target.value=""},U.readAsText(V)},tr=k=>{if(ee(k),!E||!k.trim())return;const V=Xl(k,E.name);V.rows.length&&(O([]),fe.current=!0,I(U=>U&&{...U,name:U.name.trim()?U.name:V.name,icon:V.icon,rows:V.rows}))},Un=(k,V,U)=>{I(de=>{if(!de)return de;const Me=[...de.rows];return Me[k]={...Me[k],[V]:U},{...de,rows:Me}})},Hn=()=>{I(k=>k&&{...k,rows:[...k.rows,{word:"",hint:""}]})},rr=k=>{I(V=>{if(!V)return V;const U=V.rows.filter((de,Me)=>Me!==k);return{...V,rows:U.length?U:[{word:"",hint:""}]}})},Gr=()=>{if(!E)return;const k=re.trim()?Xl(re,E.name):null;if(k&&!k.rows.length){O([s.setup.errors.customCategoryImport]);return}const V=k?{...E,name:E.name.trim()||k.name,icon:k.icon,rows:k.rows}:E,U=V.rows.map(Me=>({word:Me.word.trim(),hint:Me.hint.trim()})).filter(Me=>Me.word),de=[];V.name.trim()||de.push(s.setup.errors.customCategoryName),U.length||de.push(s.setup.errors.customCategoryWords),O(de),!de.length&&(c({type:"SAVE_CUSTOM_CATEGORY",payload:{...V,language:l.language,name:V.name.trim(),icon:V.icon.trim()||"✨",rows:U,preserveSelection:!!(ue||ye.has(V.name.trim()))}}),I(null))},Qr=k=>{const V=new Blob([Ku(k)],{type:"text/csv;charset=utf-8"}),U=window.URL.createObjectURL(V),de=document.createElement("a");de.href=U,de.download=wf(k.name),document.body.appendChild(de),de.click(),de.remove(),window.URL.revokeObjectURL(U)},Yr=k=>{const V=ye.has(k.name)?s.setup.restoreDefaultCategoryConfirm:s.setup.deleteCustomCategoryConfirm;window.confirm(er(V,{name:k.name}))&&(c({type:"DELETE_CUSTOM_CATEGORY",payload:{id:k.id,preserveSelection:ye.has(k.name)}}),E?.id===k.id&&(I(null),O([])))},Kr=()=>{const k=[];if((l.playerCount<3||l.playerCount>15)&&k.push(s.setup.errors.players),F.length||k.push(s.setup.errors.words),l.categoryMode==="custom"&&($.length?B.length||k.push(s.setup.errors.noWords):k.push(s.setup.errors.categories)),l.players.filter(U=>!U.name.trim()).length&&k.push(s.setup.errors.names),g(k),k.length===0){const U=pc(B.length?B:F,l.recentWords);c({type:"START_GAME",payload:{word:U.word,wordHint:U.hint}})}},or=()=>{g([]),w(k=>Math.min(k+1,ge.length-1))},bt=()=>{g([]),w(k=>Math.max(k-1,0))},qr=()=>{Z.current=null,x(null),ne.current&&(ne.current(),ne.current=null)};P.useEffect(()=>()=>{ne.current?.(),Z.current=null},[]),P.useEffect(()=>{if(fe.current){fe.current=!1;return}ee(E?Ku(E):"")},[E]);const mt=(k,V)=>{if(k.button!==0)return;k.preventDefault(),ne.current?.(),Z.current=V,x(V);const U=Fe=>{const hn=Z.current;!Number.isInteger(hn)||Fe===hn||(c({type:"REORDER_PLAYER",payload:{from:hn,to:Fe}}),Z.current=Fe,x(Fe))},de=Fe=>{const $n=document.elementFromPoint(Fe.clientX,Fe.clientY)?.closest?.("[data-player-index]");if(!$n)return;const $e=Number($n.dataset.playerIndex);Number.isInteger($e)&&U($e)},Me=()=>{qr()};document.addEventListener("pointermove",de),document.addEventListener("pointerup",Me,{once:!0}),document.addEventListener("pointercancel",Me,{once:!0}),ne.current=()=>{document.removeEventListener("pointermove",de),document.removeEventListener("pointerup",Me),document.removeEventListener("pointercancel",Me)}},ht=(k,V)=>{if(k.key!=="ArrowUp"&&k.key!=="ArrowDown")return;k.preventDefault();const U=k.key==="ArrowUp"?-1:1,de=V+U;de<0||de>=l.players.length||(c({type:"REORDER_PLAYER",payload:{from:V,to:de}}),window.requestAnimationFrame(()=>{document.querySelector(`[data-player-handle-index="${de}"]`)?.focus()}))};return i.jsx("section",{className:"screen",children:i.jsxs("div",{className:"setup-shell",children:[i.jsxs("div",{className:"setup-progress",role:"tablist","aria-label":s.setup.progressLabel,style:{"--progress":ge.length>1?S/(ge.length-1):0},children:[i.jsx("div",{className:"progress-track","aria-hidden":"true"}),ge.map((k,V)=>{const U=V===S,de=V<S;return i.jsxs("button",{type:"button",role:"tab","aria-selected":U,"aria-current":U?"step":void 0,className:`progress-step${U?" progress-step--active":""}${de?" progress-step--complete":""}`,onClick:()=>{g([]),w(V)},children:[i.jsx("span",{className:"progress-dot","aria-hidden":"true"}),i.jsx("span",{className:"progress-label",children:k.label})]},k.id)})]}),i.jsxs("div",{className:"card",children:[i.jsx("h2",{children:s.setup.title}),ce.id==="players"&&i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"field",children:[i.jsx("label",{htmlFor:"playerCount",children:s.setup.playerCount}),i.jsxs("div",{className:"stepper",children:[i.jsx("button",{type:"button",className:"stepper__button",onClick:()=>c({type:"SET_PLAYER_COUNT",payload:l.playerCount-1}),"aria-label":s.setup.decreasePlayers,children:"▾"}),i.jsx("input",{id:"playerCount",className:"stepper__input",type:"number",min:3,max:15,value:l.playerCount,onChange:k=>c({type:"SET_PLAYER_COUNT",payload:Number(k.target.value)})}),i.jsx("button",{type:"button",className:"stepper__button",onClick:()=>c({type:"SET_PLAYER_COUNT",payload:l.playerCount+1}),"aria-label":s.setup.increasePlayers,children:"▴"})]})]}),i.jsxs("div",{className:"field",children:[i.jsx("label",{children:s.setup.players}),i.jsx("div",{className:"stack",children:l.players.map((k,V)=>i.jsxs("div",{className:`player-row${j===V?" player-row--dragging":""}`,"data-player-index":V,children:[i.jsxs("button",{type:"button",className:"drag-handle","data-player-handle-index":V,onPointerDown:U=>mt(U,V),onKeyDown:U=>ht(U,V),"aria-label":er(s.setup.reorderPlayer,{name:k.name||`${s.common.playerLabel} ${V+1}`}),children:[i.jsx("span",{"aria-hidden":"true"}),i.jsx("span",{"aria-hidden":"true"}),i.jsx("span",{"aria-hidden":"true"})]}),i.jsx("div",{className:"player-name",children:i.jsx("input",{type:"text",placeholder:`${s.common.playerLabel} ${V+1}`,value:k.name,onChange:U=>c({type:"SET_PLAYER_NAME",payload:{index:V,name:U.target.value}})})}),i.jsx("input",{type:"color",className:"color-input",value:k.color,onChange:U=>c({type:"SET_PLAYER_COLOR",payload:{index:V,color:U.target.value}}),"aria-label":`${s.common.colorOf} ${k.name||`${s.common.playerLabel} ${V+1}`}`})]},V))})]})]}),ce.id==="mode"&&i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"field",children:[i.jsx("label",{children:s.setup.mode}),i.jsxs("div",{className:"toggle",children:[i.jsx("button",{type:"button",className:l.gameMode==="word"?"chip chip--active":"chip",onClick:()=>c({type:"SET_GAME_MODE",payload:"word"}),children:s.setup.wordMode}),i.jsx("button",{type:"button",className:l.gameMode==="draw"?"chip chip--active":"chip",onClick:()=>c({type:"SET_GAME_MODE",payload:"draw"}),children:s.setup.drawMode})]}),l.gameMode==="draw"&&i.jsx("span",{className:"helper",children:s.setup.drawHelper})]}),l.gameMode==="draw"&&i.jsxs("div",{className:"field",children:[i.jsx("label",{children:s.setup.drawOptions}),i.jsx("div",{className:"stack",children:i.jsx("div",{children:i.jsxs("div",{className:"toggle",children:[i.jsx("button",{type:"button",className:l.drawLimitStrokes?"chip chip--active":"chip",onClick:()=>c({type:"SET_DRAW_LIMIT_STROKES",payload:!0}),children:s.setup.oneStroke}),i.jsx("button",{type:"button",className:l.drawLimitStrokes?"chip":"chip chip--active",onClick:()=>c({type:"SET_DRAW_LIMIT_STROKES",payload:!1}),children:s.setup.noLimit})]})})})]}),i.jsxs("div",{className:"field",children:[i.jsx("label",{children:s.setup.impostors}),i.jsxs("div",{className:"toggle",children:[i.jsx("button",{type:"button",className:l.allowMultipleImpostors?"chip":"chip chip--active",onClick:()=>c({type:"SET_ALLOW_MULTIPLE_IMPOSTORS",payload:!1}),children:s.setup.oneImpostor}),i.jsx("button",{type:"button",className:l.allowMultipleImpostors?"chip chip--active":"chip",onClick:()=>c({type:"SET_ALLOW_MULTIPLE_IMPOSTORS",payload:!0}),children:s.setup.manyImpostors})]})]}),l.allowMultipleImpostors&&i.jsxs("div",{className:"field field--danger",children:[i.jsx("label",{children:s.setup.impostorCountMode}),i.jsxs("div",{className:"toggle",children:[i.jsx("button",{type:"button",className:l.impostorCountMode!=="random"?"chip chip--active":"chip",onClick:()=>c({type:"SET_IMPOSTOR_COUNT_MODE",payload:"fixed"}),children:s.setup.fixedImpostors}),i.jsx("button",{type:"button",className:l.impostorCountMode==="random"?"chip chip--active":"chip",onClick:()=>c({type:"SET_IMPOSTOR_COUNT_MODE",payload:"random"}),children:s.setup.randomImpostors})]}),l.impostorCountMode==="random"?i.jsx("span",{className:"helper",children:er(s.setup.randomImpostorsHelper,{count:l.playerCount})}):i.jsxs(i.Fragment,{children:[i.jsx("label",{htmlFor:"impostorCount",children:s.setup.impostorCount}),i.jsxs("div",{className:"stepper",children:[i.jsx("button",{type:"button",className:"stepper__button",onClick:()=>c({type:"SET_IMPOSTOR_COUNT",payload:l.impostorCount-1}),"aria-label":s.setup.decreaseImpostors,children:"▾"}),i.jsx("input",{id:"impostorCount",className:"stepper__input",type:"number",min:1,max:l.playerCount,value:l.impostorCount,onChange:k=>c({type:"SET_IMPOSTOR_COUNT",payload:Number(k.target.value)})}),i.jsx("button",{type:"button",className:"stepper__button",onClick:()=>c({type:"SET_IMPOSTOR_COUNT",payload:l.impostorCount+1}),"aria-label":s.setup.increaseImpostors,children:"▴"})]})]})]}),i.jsxs("div",{className:"field",children:[i.jsx("label",{children:s.setup.timer}),i.jsx("button",{type:"button",className:l.timerEnabled?"chip chip--active":"chip chip--off",onClick:()=>c({type:"SET_TIMER_ENABLED",payload:!l.timerEnabled}),children:l.timerEnabled?s.setup.timerOn:s.setup.timerOff})]}),l.timerEnabled&&i.jsxs("div",{className:"field",children:[i.jsx("label",{htmlFor:"timer",children:s.setup.duration}),i.jsx("input",{id:"timer",type:"number",min:30,max:900,step:30,value:l.timerSeconds,onChange:k=>c({type:"SET_TIMER_SECONDS",payload:Number(k.target.value)})}),i.jsx("span",{className:"helper",children:s.setup.durationHelper})]}),i.jsxs("div",{className:"field",children:[i.jsx("label",{children:s.setup.hints}),i.jsx("button",{type:"button",className:l.hintsEnabled?"chip chip--active":"chip chip--off",onClick:()=>c({type:"SET_HINTS_ENABLED",payload:!l.hintsEnabled}),children:l.hintsEnabled?s.setup.hintsOn:s.setup.hintsOff}),i.jsx("span",{className:"helper",children:s.setup.hintsHelper})]})]}),ce.id==="categories"&&E&&i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"field",children:[i.jsx("label",{children:s.setup.customCategoryTitle}),i.jsx("span",{className:"helper",children:s.setup.customCategoryHelper})]}),i.jsxs("div",{className:"custom-category-editor",children:[i.jsxs("div",{className:"custom-category-meta",children:[i.jsxs("div",{className:"field",children:[i.jsx("label",{htmlFor:"customCategoryName",children:s.setup.customCategoryName}),i.jsx("input",{id:"customCategoryName",type:"text",value:E.name,onChange:k=>I(V=>V&&{...V,name:k.target.value})})]}),i.jsxs("div",{className:"field",children:[i.jsx("label",{htmlFor:"customCategoryIcon",children:s.setup.customCategoryIcon}),i.jsx("input",{id:"customCategoryIcon",type:"text",className:"icon-input",value:E.icon,maxLength:4,onChange:k=>I(V=>V&&{...V,icon:k.target.value})})]})]}),i.jsxs("div",{className:"field",children:[i.jsx("label",{children:s.setup.customCategoryRows}),i.jsx("div",{className:"custom-word-list",children:E.rows.map((k,V)=>i.jsxs("div",{className:"custom-word-row",children:[i.jsx("input",{type:"text",value:k.word,placeholder:s.setup.customWordPlaceholder,onChange:U=>Un(V,"word",U.target.value)}),i.jsx("input",{type:"text",value:k.hint,placeholder:s.setup.customHintPlaceholder,onChange:U=>Un(V,"hint",U.target.value)}),i.jsx("button",{type:"button",className:"icon-button icon-button--soft icon-button--glyph",onClick:()=>rr(V),"aria-label":s.setup.removeCustomRow,title:s.setup.removeCustomRow,children:"×"})]},V))}),i.jsx("button",{type:"button",className:"chip",onClick:Hn,children:s.setup.addCustomRow})]}),i.jsxs("div",{className:"field",children:[i.jsx("label",{htmlFor:"customCategoryCsv",children:s.setup.customCategoryCsvText}),i.jsx("textarea",{id:"customCategoryCsv",className:"csv-textarea",value:re,onChange:k=>tr(k.target.value),spellCheck:!1}),i.jsx("span",{className:"helper",children:s.setup.customCategoryCsvHelper}),i.jsxs("div",{className:"custom-category-editor-actions",children:[i.jsx("button",{type:"button",className:"chip",onClick:()=>oe.current?.click(),children:s.setup.importCustomCategoryFile}),i.jsx("input",{ref:oe,type:"file",accept:".csv,text/csv",className:"visually-hidden",onChange:$r})]})]})]}),_.length>0&&i.jsx("div",{className:"alert",role:"alert",children:_.map(k=>i.jsx("p",{children:k},k))}),ue&&i.jsxs("div",{className:"custom-category-editor-actions",children:[i.jsx("button",{type:"button",className:"chip",onClick:()=>Qr(ue),children:s.setup.exportCustomCategory}),i.jsx("button",{type:"button",className:"chip chip--off",onClick:()=>Yr(ue),children:D?s.setup.restoreDefaultCategory:s.setup.deleteCustomCategory})]})]}),ce.id==="categories"&&!E&&i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"field",children:[i.jsx("label",{children:s.setup.categoryCollections}),i.jsx("div",{className:"collection-grid",children:ec.map(k=>{const U=(k.categories[l.language]||k.categories.es).filter(Me=>Q.includes(Me)),de=ie.includes(k.id);return i.jsxs("button",{type:"button",className:`collection-chip${de?" collection-chip--active":""}`,onClick:()=>Ve(k),disabled:!U.length,"aria-pressed":de,children:[i.jsx("span",{"aria-hidden":"true",children:k.icon}),s.setup.collections[k.id]]},k.id)})})]}),i.jsx("div",{className:"field",children:i.jsx("div",{className:"custom-category-editor-actions",children:i.jsx("button",{type:"button",className:l.categoryMode!=="custom"?"chip chip--active":"chip",onClick:()=>Se(),"aria-pressed":l.categoryMode!=="custom",children:s.setup.all})})}),i.jsxs("div",{className:"category-detail-bar",children:[i.jsx("span",{className:"helper",children:er(s.setup.categoryCount,{count:m||0,words:T||0})}),i.jsx("button",{type:"button",className:"icon-button icon-button--soft",onClick:N,"aria-expanded":l.categoryMode==="custom"&&te,"aria-label":s.setup.toggleCategoryDetails,title:s.setup.toggleCategoryDetails,children:"✎"})]}),l.categoryMode==="custom"&&te?i.jsxs("div",{className:"field",children:[i.jsx("label",{children:s.setup.pickCategories}),i.jsxs("div",{className:"custom-category-editor-actions",children:[i.jsx("button",{type:"button",className:"chip",onClick:xe,children:s.setup.selectAllCategories}),i.jsx("button",{type:"button",className:"chip",onClick:Be,children:s.setup.clearCategories})]}),i.jsxs("div",{className:"category-grid",children:[Q.map(k=>{const V=$.includes(k),U=ke.find(hn=>hn.name===k),de=ye.has(k),Me=!!(U&&de),Fe=!!(U&&!de);return i.jsxs("div",{className:`category-card${V?" category-card--active":""}${Me?" category-card--edited-default":""}${Fe?" category-card--user-created":""}`,children:[i.jsxs("button",{type:"button",className:"category-card__main",onClick:()=>Ne(k),"aria-pressed":V,children:[i.jsx("span",{className:"category-icon","aria-hidden":"true",children:jf(k,Ce)}),(Me||Fe)&&i.jsx("span",{className:`category-status-dot${Fe?" category-status-dot--created":""}`,"aria-label":Fe?s.setup.userCreatedCategory:s.setup.editedDefaultCategory,title:Fe?s.setup.userCreatedCategory:s.setup.editedDefaultCategory}),i.jsx("span",{className:"category-label",children:k})]}),i.jsx("button",{type:"button",className:"category-edit-button",onClick:()=>Hr(k,U),"aria-label":s.setup.editCustomCategory,title:s.setup.editCustomCategory,children:"✎"})]},k)}),i.jsxs("button",{type:"button",className:"category-card category-card--create",onClick:Xe,children:[i.jsx("span",{className:"category-icon","aria-hidden":"true",children:"＋"}),i.jsx("span",{className:"category-label",children:s.setup.createCustomCategory})]})]})]}):null]}),y.length>0&&i.jsx("div",{className:"alert",role:"alert",children:y.map(k=>i.jsx("p",{children:k},k))}),i.jsxs("div",{className:E?"actions":"actions setup-navigation",children:[E&&i.jsx("button",{type:"button",className:"primary",onClick:Gr,children:s.setup.saveCustomCategory}),E&&i.jsx("button",{type:"button",className:"ghost",onClick:()=>{I(null),O([]),ee("")},children:s.setup.cancelCustomCategory}),!E&&he&&i.jsxs("button",{type:"button",className:"ghost",onClick:Ee,children:[i.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:i.jsx("path",{d:"M3 10a9 9 0 1 1 2.6 8.4M3 4v6h6"})}),s.setup.reset]}),!E&&!he&&i.jsx("button",{type:"button",className:"ghost",onClick:bt,"aria-label":s.setup.back,title:s.setup.back,children:i.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:i.jsx("path",{d:"M19 12H5m7-7-7 7 7 7"})})}),!E&&!me&&i.jsx("button",{type:"button",className:"primary",onClick:or,"aria-label":s.setup.next,title:s.setup.next,children:i.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:i.jsx("path",{d:"M5 12h14m-7-7 7 7-7 7"})})}),!E&&me&&i.jsx("button",{type:"button",className:"primary",onClick:Kr,disabled:!pe,children:s.setup.start})]})]})]})})},Tf=()=>{const{state:l,dispatch:c}=ft(),s=Pt(l.language),{dealOrder:y,dealStep:g,players:S,showRole:w,impostorIndices:j,word:x,wordHint:E,hintsEnabled:I}=l;if(P.useEffect(()=>{g>=y.length&&c({type:"START_ROUND"})},[g,y.length,c]),g>=y.length)return null;const _=y[g],O=S[_]||{name:s.common.playerLabel,color:"#9aa0a6"},re=j.includes(_),ee=w?"screen screen--full":"screen";return i.jsx("section",{className:ee,children:w?i.jsxs("div",{className:"card card--center role",children:[re?i.jsxs(i.Fragment,{children:[i.jsx("span",{className:"badge badge--alert",children:s.deal.impostor}),i.jsxs("p",{className:"muted",children:[s.deal.player,":"," ",i.jsx("span",{className:"player-tag",style:{"--player-color":O.color},children:O.name})]}),i.jsx("h2",{children:s.deal.youImpostor}),i.jsx("p",{className:"muted",children:s.deal.impostorHint}),I&&E&&i.jsxs(i.Fragment,{children:[i.jsx("p",{className:"muted",children:s.deal.hintLabel}),i.jsx("p",{className:"word-hint",children:E})]})]}):i.jsxs(i.Fragment,{children:[i.jsx("span",{className:"badge",children:s.deal.innocent}),i.jsxs("p",{className:"muted",children:[s.deal.player,":"," ",i.jsx("span",{className:"player-tag",style:{"--player-color":O.color},children:O.name})]}),i.jsx("h2",{children:s.deal.yourWord}),i.jsx("p",{className:"word",children:x})]}),i.jsx("button",{type:"button",className:"ghost",onClick:()=>c({type:"HIDE_ROLE"}),children:s.deal.hide})]}):i.jsxs("div",{className:"card card--center",children:[i.jsx("h2",{children:s.deal.passPhone}),i.jsxs("p",{className:"muted",children:[s.deal.turnOf," ",i.jsx("strong",{className:"player-tag",style:{"--player-color":O.color},children:O.name}),". ",s.deal.noLook]}),i.jsx("button",{type:"button",className:"primary",onClick:()=>c({type:"SHOW_ROLE"}),children:s.deal.seeRole})]})})},rc=l=>Array.isArray(l)?l.map(c=>({...c,points:Array.isArray(c.points)?c.points.map(s=>({...s})):[]})):[],od=P.forwardRef(({color:l,brushSize:c,ariaLabel:s,canDraw:y=!0,drawStrokes:g=[],onStrokesChange:S,onStrokeEnd:w,ownerId:j,strokeGroup:x,toolMode:E="draw"},I)=>{const _=P.useRef(null),O=P.useRef(null),re=P.useRef(null),ee=P.useRef([]),te=P.useRef(!1),X=P.useRef({width:0,height:0}),ie=()=>{typeof S=="function"&&S(rc(ee.current))},K=()=>{const A=re.current,{width:W,height:R}=X.current;!A||W===0||R===0||(A.clearRect(0,0,W,R),ee.current.forEach(F=>{if(!F.points.length)return;A.globalCompositeOperation=F.mode==="erase"?"destination-out":"source-over",A.strokeStyle=F.color,A.lineWidth=F.size,A.beginPath();const Q=F.points[0];A.moveTo(Q.x*W,Q.y*R),F.points.slice(1).forEach(Ce=>{A.lineTo(Ce.x*W,Ce.y*R)}),A.stroke(),F.points.length===1&&(A.fillStyle=F.color,A.beginPath(),A.arc(Q.x*W,Q.y*R,F.size/2,0,Math.PI*2),A.fill())}),A.globalCompositeOperation="source-over")};P.useImperativeHandle(I,()=>({clear:()=>{ee.current=[],K(),ie()},clearOwner:A=>{const W=ee.current;if(A===void 0||!W.length)return!1;const R=W.filter(F=>F.owner!==A);return R.length===W.length?!1:(ee.current=R,K(),ie(),!0)},clearGroup:A=>{const W=ee.current;if(!A||!W.length)return!1;const R=W.filter(F=>F.group!==A);return R.length===W.length?!1:(ee.current=R,K(),ie(),!0)},undo:A=>{const W=ee.current;if(!W.length)return!1;for(let R=W.length-1;R>=0;R-=1){const F=W[R];if(A===void 0||F.owner===A)return W.splice(R,1),K(),ie(),!0}return!1}})),P.useEffect(()=>{te.current||(ee.current=rc(g),K())},[g]),P.useEffect(()=>{const A=_.current,W=O.current;if(!A||!W)return;const R=()=>{const Q=A.getBoundingClientRect();if(!Q.width||!Q.height)return;const Ce=window.devicePixelRatio||1;W.width=Q.width*Ce,W.height=Q.height*Ce,W.style.width=`${Q.width}px`,W.style.height=`${Q.height}px`;const ye=W.getContext("2d");ye&&(ye.setTransform(Ce,0,0,Ce,0,0),ye.lineCap="round",ye.lineJoin="round",X.current={width:Q.width,height:Q.height},re.current=ye,K())};R();let F;return window.ResizeObserver?(F=new ResizeObserver(R),F.observe(A)):window.addEventListener("resize",R),()=>{F?F.disconnect():window.removeEventListener("resize",R)}},[]);const Z=A=>{const W=O.current;if(!W)return null;const R=W.getBoundingClientRect();if(!R.width||!R.height)return null;const F=(A.clientX-R.left)/R.width,Q=(A.clientY-R.top)/R.height;return{x:Math.min(Math.max(F,0),1),y:Math.min(Math.max(Q,0),1)}},ne=(A,W,R)=>{const F=re.current,{width:Q,height:Ce}=X.current;!F||!W||!R||(F.globalCompositeOperation=A.mode==="erase"?"destination-out":"source-over",F.strokeStyle=A.color,F.lineWidth=A.size,F.beginPath(),F.moveTo(W.x*Q,W.y*Ce),F.lineTo(R.x*Q,R.y*Ce),F.stroke(),F.globalCompositeOperation="source-over")},oe=(A,W)=>{const R=re.current,{width:F,height:Q}=X.current;!R||!W||(R.globalCompositeOperation=A.mode==="erase"?"destination-out":"source-over",R.fillStyle=A.color,R.beginPath(),R.arc(W.x*F,W.y*Q,A.size/2,0,Math.PI*2),R.fill(),R.globalCompositeOperation="source-over")},fe=A=>{if(A.button!==0)return;const W=O.current;if(!W||!y)return;A.preventDefault();const R=Z(A);if(!R)return;W.setPointerCapture(A.pointerId),te.current=!0;const Q={color:l||"#1b1b1b",size:c||6,mode:E==="erase"?"erase":"draw",owner:j,group:x,points:[R]};ee.current.push(Q),oe(Q,R)},ge=A=>{if(!te.current)return;const W=Z(A);if(!W)return;const R=ee.current,F=R[R.length-1];if(!F)return;const Q=F.points[F.points.length-1];F.points.push(W),ne(F,Q,W)},we=A=>{if(te.current){if(te.current=!1,A?.pointerId!==void 0&&O.current&&O.current.releasePointerCapture(A.pointerId),typeof w=="function"){const W=ee.current;w(W[W.length-1])}ie()}};return i.jsx("div",{ref:_,className:`drawing-board${y?"":" drawing-board--disabled"}${E==="erase"?" drawing-board--eraser":""}`,children:i.jsx("canvas",{ref:O,className:"drawing-canvas","aria-label":s,onPointerDown:fe,onPointerMove:ge,onPointerUp:we,onPointerLeave:we,onPointerCancel:we})})});od.displayName="DrawingBoard";const Mf=({seconds:l})=>{const{state:c}=ft(),s=Pt(c.language),[y,g]=P.useState(l),[S,w]=P.useState(!0),j=P.useRef(!1);P.useEffect(()=>{g(l),w(!0),j.current=!1},[l]),P.useEffect(()=>{if(!S||y<=0)return;const E=window.setInterval(()=>{g(I=>Math.max(I-1,0))},1e3);return()=>window.clearInterval(E)},[S,y]),P.useEffect(()=>{if(y!==0||j.current)return;(()=>{try{const I=window.AudioContext||window.webkitAudioContext;if(!I)return;const _=new I,O=_.createOscillator(),re=_.createGain();O.type="square",re.gain.value=1e-4,O.connect(re),re.connect(_.destination);const ee=_.currentTime,te=(K,Z)=>{O.frequency.setValueAtTime(Z,K),re.gain.setValueAtTime(1e-4,K),re.gain.exponentialRampToValueAtTime(.18,K+.02),re.gain.exponentialRampToValueAtTime(1e-4,K+.25)},X=8,ie=.18;for(let K=0;K<X;K+=1)te(ee+K*ie,K%2===0?880:660);O.start(ee),O.stop(ee+X*ie+.1),O.onended=()=>_.close()}catch{}})(),j.current=!0},[y]);const x=()=>{g(l),w(!0),j.current=!1};return i.jsxs("div",{className:"timer",children:[i.jsx("div",{className:`timer__face ${y===0?"timer__face--done":""}`,children:gf(y)}),i.jsxs("div",{className:"timer__actions",children:[i.jsx("button",{type:"button",className:"chip",onClick:()=>w(E=>!E),children:S?s.timer.pause:s.timer.resume}),i.jsx("button",{type:"button",className:"chip",onClick:x,children:s.timer.reset})]}),y===0&&i.jsx("p",{className:"muted",children:s.timer.done})]})},Pf=["#111111",...Zl],bf=(l,c)=>{if(!l.length)return l;const s=(c%l.length+l.length)%l.length;return[...l.slice(s),...l.slice(0,s)]},Rf=()=>{const{state:l,dispatch:c}=ft(),s=Pt(l.language),y=l.gameMode==="draw",g=P.useRef(null),[S,w]=P.useState(8),[j,x]=P.useState(""),[E,I]=P.useState("draw"),[_,O]=P.useState(!1),[re,ee]=P.useState(!1),[te,X]=P.useState(!1),[ie,K]=P.useState(()=>({turnIndex:0,turnId:0,completedPlayers:[],round:1,startIndex:l.drawStartIndex||0})),Z=P.useMemo(()=>{const N=l.alivePlayers.length?l.alivePlayers:l.players.map((xe,Be)=>Be);return new Set(N)},[l.alivePlayers,l.players]),ne=P.useMemo(()=>sc(l.players.length),[l.players.length]),oe=P.useMemo(()=>bf(ne,ie.startIndex).filter(N=>Z.has(N)),[Z,ne,ie.startIndex]),fe=P.useMemo(()=>new Set(ie.completedPlayers),[ie.completedPlayers]),ge=P.useMemo(()=>ie.completedPlayers.filter(N=>Z.has(N)).length,[Z,ie.completedPlayers]),we=oe.length?ie.turnIndex%oe.length:0,A=oe.length?oe[we]:0,W=l.players[A]||{name:s.common.playerLabel,color:"#9aa0a6"},R=j||W.color,F=`drawing-panel${te?" drawing-panel--fullscreen":""}`,Q=fe.has(A),ye=`${ie.round}:${ie.turnId}:${A}`,ke=l.drawStrokes.some(N=>N.group===ye&&N.mode!=="erase"&&N.points?.length>0),ue=y&&ge>=oe.length,D=y&&(ue||l.drawLimitStrokes&&ge===0&&we===0&&l.drawStrokes.length>0),B=y&&!ue&&(!l.drawLimitStrokes||!Q)||y&&E==="erase"&&!ue;P.useEffect(()=>{K({turnIndex:0,turnId:0,completedPlayers:[],round:1,startIndex:l.drawStartIndex||0})},[l.drawStartIndex,l.gameMode,l.players.length]),P.useEffect(()=>{K(N=>{const xe=N.completedPlayers.filter(Be=>Z.has(Be));return xe.length===N.completedPlayers.length?N:{...N,completedPlayers:xe}})},[Z]),P.useEffect(()=>{y&&x(W.color||"#1b1b1b")},[A,W.color,y]);const m=()=>{K(N=>({...N,completedPlayers:N.completedPlayers.filter(xe=>xe!==A)}))},T=N=>{N?.mode!=="erase"&&(!l.drawLimitStrokes||!oe.length||K(xe=>{const Be=oe.length?xe.turnIndex%oe.length:0,Xe=oe.length?oe[Be]:0;return xe.completedPlayers.includes(Xe)?xe:{...xe,completedPlayers:[...xe.completedPlayers,Xe]}}))},pe=(N,xe)=>{if(!oe.length)return-1;for(let Be=1;Be<=oe.length;Be+=1){const Xe=(N+Be)%oe.length,In=oe[Xe];if(!xe.has(In))return Xe}return-1},ce=()=>{!oe.length||!ke||ue||K(N=>{const xe=N.turnIndex%oe.length,Be=oe[xe],Xe=new Set(N.completedPlayers);Xe.add(Be);const In=pe(N.turnIndex,Xe);return In===-1?{...N,completedPlayers:Array.from(Xe)}:{...N,completedPlayers:Array.from(Xe),turnIndex:In,turnId:N.turnId+1}})},he=()=>{I("draw"),K(N=>({turnIndex:0,turnId:0,completedPlayers:[],round:N.round+1,startIndex:N.startIndex}))},me=()=>{g.current?.clear(),ue&&he()},Ee=N=>{c({type:"SET_DRAW_STROKES",payload:N})},Se=()=>{X(!1),c({type:"END_ROUND"})},Ne=()=>{g.current?.clearGroup(ye)&&m(),I("draw"),ee(!1)},Ve=()=>{if(l.drawLimitStrokes){Ne(),O(!1);return}if(E==="erase"){ee(N=>!N);return}I("erase"),O(!1),ee(!1)};return i.jsx("section",{className:"screen",children:i.jsxs("div",{className:"card",children:[!y&&i.jsx("h2",{children:s.round.wordRound}),!y&&i.jsxs("div",{className:"word-starter",children:[i.jsx("span",{className:"badge",children:s.round.wordStarterLabel}),i.jsx("span",{className:"player-tag",style:{"--player-color":W.color},children:W.name})]}),y&&i.jsxs("div",{className:F,children:[i.jsxs("div",{className:"drawing-header drawing-turn-bubble",children:[i.jsxs("div",{className:"drawing-turn-info",children:[ue&&i.jsx("span",{className:"drawing-turn-label",children:s.round.allDoneShort}),!ue&&i.jsx("span",{className:"player-tag",style:{"--player-color":W.color},children:W.name}),l.drawLimitStrokes&&i.jsx("span",{className:`turn-state${Q?" turn-state--locked":""}`,"aria-label":Q?s.round.locked:s.round.canDraw,title:Q?s.round.locked:s.round.canDraw,children:Q?i.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i.jsx("path",{d:"M7 10V8a5 5 0 0 1 10 0v2M6 10h12v10H6V10Z",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})}):i.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i.jsx("path",{d:"m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})})})]}),i.jsxs("div",{className:"drawing-actions",children:[i.jsx("button",{type:"button",className:"icon-button icon-button--soft",onClick:()=>X(N=>!N),"aria-label":te?s.round.exitFullscreen:s.round.fullscreen,title:te?s.round.exitFullscreen:s.round.fullscreen,children:te?i.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i.jsx("path",{d:"M9 9H5V5m0 4 5-5M15 9h4V5m0 4-5-5M9 15H5v4m0-4 5 5M15 15h4v4m0-4-5 5",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})}):i.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i.jsx("path",{d:"M4 9V4h5M4 4l6 6M20 9V4h-5m5 0-6 6M4 15v5h5m-5 0 6-6M20 15v5h-5m5 0-6-6",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})})}),D&&i.jsx("button",{type:"button",className:"icon-button icon-button--soft",onClick:me,"aria-label":s.round.clearBoard,title:s.round.clearBoard,children:i.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i.jsx("path",{d:"M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})})}),ue&&i.jsx("button",{type:"button",className:"icon-button icon-button--soft",onClick:he,"aria-label":s.round.newRound,title:s.round.newRound,children:i.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i.jsx("path",{d:"m8 5 11 7-11 7Z",fill:"currentColor"})})}),!ue&&i.jsx("button",{type:"button",className:"icon-button icon-button--soft",onClick:ce,disabled:!ke,"aria-label":l.drawLimitStrokes?s.round.nextPlayer:s.round.nextStroke,title:l.drawLimitStrokes?s.round.nextPlayer:s.round.nextStroke,children:i.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i.jsx("path",{d:"M5 12h13m0 0-4-4m4 4-4 4",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})})})]})]}),i.jsx(od,{ref:g,color:R,brushSize:S,ariaLabel:s.round.boardLabel,canDraw:B,drawStrokes:l.drawStrokes,onStrokesChange:Ee,onStrokeEnd:T,ownerId:A,strokeGroup:ye,toolMode:E}),i.jsxs("div",{className:"drawing-toolbar drawing-tools-bubble",children:[i.jsxs("div",{className:"drawing-palette-menu",children:[i.jsx("button",{type:"button",className:`icon-button icon-button--soft color-menu-button${E==="draw"?" color-menu-button--active":""}`,onClick:()=>{if(E==="erase"){I("draw"),O(!1),ee(!1);return}ee(!1),O(N=>!N)},"aria-pressed":E==="draw","aria-expanded":_,"aria-label":s.round.colorPalette,title:s.round.colorPalette,children:i.jsx("span",{className:"brush-preview",style:{"--brush-size":`${25+(S-3)/19*75}%`,"--brush-color":R},"aria-hidden":"true"})}),_&&i.jsxs("div",{className:"palette-popover",children:[i.jsx("span",{className:"helper",children:s.round.strokeColor}),i.jsx("div",{className:"palette",children:Pf.map(N=>i.jsx("button",{type:"button",className:`color-swatch${R===N?" color-swatch--active":""}`,style:{"--swatch-color":N},onClick:()=>{x(N),I("draw"),O(!1),ee(!1)},"aria-pressed":R===N,"aria-label":s.round.selectColor},N))})]})]}),i.jsx("div",{className:"brush-control",children:i.jsx("label",{className:"brush-slider",children:i.jsx("input",{type:"range",min:3,max:22,value:S,onChange:N=>w(Number(N.target.value)),"aria-label":s.round.brushSize})})}),i.jsxs("div",{className:"drawing-eraser-menu",children:[i.jsx("button",{type:"button",className:`icon-button icon-button--soft${E==="erase"?" icon-button--active":""}`,onClick:Ve,"aria-pressed":E==="erase","aria-expanded":l.drawLimitStrokes?void 0:re,"aria-label":s.round.eraser,title:s.round.eraser,children:i.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[i.jsx("path",{d:"m4 15 8-8a2.5 2.5 0 0 1 3.5 0L20 11.5a2.5 2.5 0 0 1 0 3.5l-4 4H8l-4-4Z",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"}),i.jsx("path",{d:"m9 10 6 6M7.5 19H21",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.8"})]})}),!l.drawLimitStrokes&&re&&i.jsxs("div",{className:"palette-popover eraser-popover",children:[i.jsx("span",{className:"helper",children:s.round.eraserOptions}),i.jsx("button",{type:"button",className:"chip",onClick:Ne,children:s.round.clearCurrentTurn})]})]})]})]}),l.timerEnabled&&i.jsx(Mf,{seconds:l.timerSeconds}),i.jsx("button",{type:"button",className:"primary",onClick:Se,children:y?s.round.endRound:s.round.goVote})]})})},oc=({value:l,options:c,placeholder:s,onChange:y,disabled:g})=>{const[S,w]=P.useState(!1),j=P.useRef(null),x=P.useId(),E=c.find(_=>String(_.value)===String(l));P.useEffect(()=>{if(!S)return;const _=re=>{j.current?.contains(re.target)||w(!1)},O=re=>{re.key==="Escape"&&w(!1)};return document.addEventListener("pointerdown",_),document.addEventListener("keydown",O),()=>{document.removeEventListener("pointerdown",_),document.removeEventListener("keydown",O)}},[S]);const I=_=>{y?.(_.value),w(!1)};return i.jsxs("div",{className:"color-select",ref:j,children:[i.jsxs("button",{type:"button",className:"color-select__trigger","aria-haspopup":"listbox","aria-expanded":S,"aria-controls":x,onClick:()=>w(_=>!_),disabled:g,children:[E?i.jsx("span",{className:"player-tag",style:{"--player-color":E.color},children:E.label}):i.jsx("span",{className:"color-select__placeholder",children:s}),i.jsx("span",{className:"color-select__chevron","aria-hidden":"true",children:"▾"})]}),S&&i.jsx("div",{className:"color-select__list",role:"listbox",id:x,children:c.map(_=>{const O=String(_.value)===String(l);return i.jsx("button",{type:"button",className:`color-select__option ${O?"color-select__option--selected":""}`,role:"option","aria-selected":O,onClick:()=>I(_),children:i.jsx("span",{className:"player-tag",style:{"--player-color":_.color},children:_.label})},_.value)})})]})},ad=(l,c)=>{const s=document.createElement("canvas");return s.width=l,s.height=c,s},Ur=(l,c,s,y,g=0,S=0)=>{if(!c.points?.length)return;l.lineWidth=c.size||6,l.lineCap="round",l.lineJoin="round",l.strokeStyle=l.fillStyle=c.color||"#111111";const[w,...j]=c.points;l.beginPath(),l.moveTo(w.x*s-g,w.y*y-S);for(const x of j)l.lineTo(x.x*s-g,x.y*y-S);l.stroke(),j.length||(l.beginPath(),l.arc(w.x*s-g,w.y*y-S,l.lineWidth/2,0,Math.PI*2),l.fill())},ac=(l,c,s)=>{const y=(l.size||6)/2+2;let g=c,S=s,w=0,j=0;for(const I of l.points)g=Math.min(g,I.x*c-y),S=Math.min(S,I.y*s-y),w=Math.max(w,I.x*c+y),j=Math.max(j,I.y*s+y);const x=Math.max(0,Math.floor(g)),E=Math.max(0,Math.floor(S));return{x,y:E,width:Math.max(1,Math.ceil(Math.min(c,w))-x),height:Math.max(1,Math.ceil(Math.min(s,j))-E)}},Lf=(l,c)=>l.x<c.x+c.width&&c.x<l.x+l.width&&l.y<c.y+c.height&&c.y<l.y+l.height,If=l=>{const{width:c,height:s}=l,y=l.getContext("2d").getImageData(0,0,c,s).data,g=c+1,S=new Float64Array(g*(s+1));for(let w=0;w<s;w++){let j=0;for(let x=0;x<c;x++)j+=y[(w*c+x)*4+3],S[(w+1)*g+x+1]=S[w*g+x+1]+j}return(w,j,x)=>{const E=Math.max(0,Math.min(c,Math.floor(w-x))),I=Math.max(0,Math.min(c,Math.ceil(w+x))),_=Math.max(0,Math.min(s,Math.floor(j-x))),O=Math.max(0,Math.min(s,Math.ceil(j+x)));return S[O*g+I]-S[_*g+I]-S[O*g+E]+S[_*g+E]>0}},Of=(l,c,s,y=ad)=>{const g=l.filter(x=>x.points?.length),S=g.filter(x=>x.mode==="erase").map(x=>({stroke:x,index:g.indexOf(x),bounds:ac(x,c,s)})),w=[];let j=0;return g.forEach((x,E)=>{if(x.mode==="erase")return;const I=ac(x,c,s),_=y(I.width,I.height),O=_.getContext("2d");Ur(O,x,c,s,I.x,I.y),O.globalCompositeOperation="destination-out";for(const ne of S)ne.index>E&&Lf(I,ne.bounds)&&Ur(O,ne.stroke,c,s,I.x,I.y);O.globalCompositeOperation="source-over";const re=If(_);if(!re(I.width/2,I.height/2,Math.max(I.width,I.height)))return;const ee=[],te=(x.size||6)/2+1;let X=0;const ie=(ne,oe)=>{const fe=(ne.x+oe.x)/2*c-I.x,ge=(ne.y+oe.y)/2*s-I.y;if(!re(fe,ge,te))return;const we=Math.max(1,Math.hypot((oe.x-ne.x)*c,(oe.y-ne.y)*s));ee.push({from:ne,to:oe,start:X,end:X+we}),X+=we},K=x.points;K.length===1&&ie(K[0],K[0]);for(let ne=1;ne<K.length;ne++){const oe=K[ne-1],fe=K[ne],ge=Math.max(1,Math.ceil(Math.hypot((fe.x-oe.x)*c,(fe.y-oe.y)*s)/3));for(let we=0;we<ge;we++){const A=W=>({x:oe.x+(fe.x-oe.x)*W,y:oe.y+(fe.y-oe.y)*W});ie(A(we/ge),A((we+1)/ge))}}if(!ee.length)return;const Z=Math.max(24,X);w.push({stroke:x,bounds:I,image:_,steps:ee,length:X,start:j,end:j+Z}),j+=Z}),{layers:w,duration:j,width:c,height:s,strokes:g}},zf=(l,c,s,y=ad)=>{const g=Math.max(0,Math.min(1,s))*c.duration;if(l.clearRect(0,0,c.width,c.height),s>=1){for(const w of c.strokes)l.globalCompositeOperation=w.mode==="erase"?"destination-out":"source-over",Ur(l,w,c.width,c.height);return l.globalCompositeOperation="source-over",c.layers.at(-1)?.stroke.owner??null}let S=null;for(const w of c.layers){if(g<=w.start)break;S=w.stroke.owner;const{bounds:j}=w;if(g>=w.end){l.drawImage(w.image,j.x,j.y);continue}const x=y(j.width,j.height),E=x.getContext("2d"),I=(g-w.start)/(w.end-w.start)*w.length;for(const _ of w.steps){if(I<=_.start)break;const O=Math.min(1,(I-_.start)/(_.end-_.start)),re={x:_.from.x+(_.to.x-_.from.x)*O,y:_.from.y+(_.to.y-_.from.y)*O};Ur(E,{...w.stroke,points:[_.from,re]},c.width,c.height,j.x,j.y),_.from.x===re.x&&_.from.y===re.y&&Ur(E,{...w.stroke,points:[re]},c.width,c.height,j.x,j.y)}E.globalCompositeOperation="destination-in",E.drawImage(w.image,0,0),l.drawImage(x,j.x,j.y);break}return S},Af=({strokes:l,players:c,t:s,playerLabel:y})=>{const g=P.useRef(null),S=P.useRef(null),[w,j]=P.useState(null),[x,E]=P.useState(1),[I,_]=P.useState(!1),[O,re]=P.useState(null),[ee,te]=P.useState(!1),[X,ie]=P.useState(!1),[K,Z]=P.useState(!0);P.useEffect(()=>{if(!X)return;const R=document.body.style.overflow;document.body.style.overflow="hidden";const F=Q=>{Q.key==="Escape"&&ie(!1)};return window.addEventListener("keydown",F),()=>{window.removeEventListener("keydown",F),document.body.style.overflow=R}},[X]);const ne=()=>ie(R=>!R);P.useEffect(()=>{const R=g.current,F=S.current;let Q=0,Ce=0;const ye=()=>{const ke=R.getBoundingClientRect();if(!ke.width||!ke.height)return;const ue=Math.round(ke.width),D=Math.round(ke.height);if(ue===Q&&D===Ce)return;Q=ue,Ce=D;const $=window.devicePixelRatio||1;F.width=Math.round(ue*$),F.height=Math.round(D*$),F.getContext("2d").setTransform($,0,0,$,0,0),j(Of(l,ue,D))};if(ye(),window.ResizeObserver){const ke=new ResizeObserver(ye);return ke.observe(R),()=>ke.disconnect()}return window.addEventListener("resize",ye),()=>window.removeEventListener("resize",ye)},[l]),P.useEffect(()=>{w&&re(zf(S.current.getContext("2d"),w,x))},[w,x]),P.useEffect(()=>{if(!I||!w?.duration)return;let R,F;const Q=Math.max(3e3,Math.min(18e3,w.duration/140*1e3)),Ce=ye=>{if(F!==void 0){const ke=Math.min(100,ye-F);E(ue=>Math.min(1,ue+ke*2/Q))}F=ye,R=requestAnimationFrame(Ce)};return R=requestAnimationFrame(Ce),()=>cancelAnimationFrame(R)},[I,w]),P.useEffect(()=>{x===1&&_(!1)},[x]);const oe=O===null?null:c[O],fe=w?.layers.length>0,ge=ee&&x===1,we=ge?s.replayRestart:I?s.replayPause:ee?s.replayResume:s.replayPlay,A=X?s.replayExitFullscreen:s.replayFullscreen,W=()=>{x===1&&E(0),te(!0),_(R=>!R)};return i.jsxs("div",{className:"drawing-replay",children:[i.jsxs("div",{className:`drawing-replay__player${K?" drawing-replay__player--static":""}${X?" drawing-replay__player--fullscreen":""}`,children:[i.jsx("div",{ref:g,className:"drawing-board drawing-replay__board",children:i.jsx("canvas",{ref:S,className:"drawing-canvas","aria-label":s.boardTitle})}),!K&&i.jsx("button",{type:"button",className:"drawing-replay__toggle",disabled:!fe,onClick:W,"aria-label":we,title:I?void 0:we,children:!I&&i.jsx("span",{className:"drawing-replay__center-icon","aria-hidden":"true",children:i.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:ge?i.jsx("path",{d:"M3 10a9 9 0 1 1 2.6 8.4M3 4v6h6"}):i.jsx("path",{d:"m9 5 10 7-10 7Z",fill:"currentColor",stroke:"none"})})})}),i.jsx("div",{className:"drawing-replay__caption",children:!K&&fe&&ee&&x<1&&oe?i.jsx("span",{className:"player-tag",style:{"--player-color":oe.color},children:oe.name||y}):fe?null:i.jsx("span",{children:s.replayEmpty})}),i.jsxs("div",{className:"drawing-replay__video-controls",children:[!K&&i.jsx("input",{type:"range",className:"drawing-replay__timeline","aria-label":s.replayProgress,min:"0",max:"1000",value:ee?Math.round(x*1e3):0,disabled:!fe,onChange:R=>{te(!0),E(Number(R.target.value)/1e3)}}),i.jsx("button",{type:"button",className:"drawing-replay__fullscreen",onClick:ne,"aria-label":A,title:A,children:i.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:i.jsx("path",{d:X?"M9 9H5V5m0 4 5-5M15 9h4V5m0 4-5-5M9 15H5v4m0-4 5 5M15 15h4v4m0-4-5 5":"M4 9V4h5M4 4l6 6M20 9V4h-5m5 0-6 6M4 15v5h5m-5 0 6-6M20 15v5h-5m5 0-6-6"})})})]})]}),i.jsx("div",{className:"drawing-replay__footer",children:i.jsx("button",{type:"button",className:"primary",disabled:!fe,onClick:()=>{Z(R=>!R),te(!0),E(K?0:1),_(K)},children:K?s.replayAnimation:s.replayFinal})})]})},lc={es:Object.assign({"../data/categories/es/Acción.csv":gc,"../data/categories/es/Animal.csv":yc,"../data/categories/es/Colores.csv":vc,"../data/categories/es/Comida.csv":wc,"../data/categories/es/Deporte.csv":Cc,"../data/categories/es/Emociones.csv":Sc,"../data/categories/es/Fin de año.csv":kc,"../data/categories/es/Lugar.csv":xc,"../data/categories/es/Marcas.csv":_c,"../data/categories/es/Música.csv":Ec,"../data/categories/es/Naturaleza.csv":jc,"../data/categories/es/Navidad.csv":Nc,"../data/categories/es/Objeto.csv":Tc,"../data/categories/es/Países.csv":Mc,"../data/categories/es/Películas.csv":Pc,"../data/categories/es/Profesión.csv":bc,"../data/categories/es/Series.csv":Rc,"../data/categories/es/Superhéroes.csv":Lc,"../data/categories/es/Tecnología.csv":Ic,"../data/categories/es/Transporte.csv":Oc,"../data/categories/es/Videojuegos.csv":zc}),en:Object.assign({"../data/categories/en/Action.csv":Ac,"../data/categories/en/Animal.csv":Dc,"../data/categories/en/Brands.csv":Vc,"../data/categories/en/Christmas.csv":Fc,"../data/categories/en/Colors.csv":Wc,"../data/categories/en/Countries.csv":Bc,"../data/categories/en/Emotions.csv":Uc,"../data/categories/en/Food.csv":Hc,"../data/categories/en/Movies.csv":$c,"../data/categories/en/Music.csv":Gc,"../data/categories/en/Nature.csv":Qc,"../data/categories/en/New Year.csv":Yc,"../data/categories/en/Object.csv":Kc,"../data/categories/en/Place.csv":qc,"../data/categories/en/Profession.csv":Xc,"../data/categories/en/Sport.csv":Jc,"../data/categories/en/Superheroes.csv":Zc,"../data/categories/en/TV Shows.csv":ed,"../data/categories/en/Technology.csv":nd,"../data/categories/en/Transport.csv":td,"../data/categories/en/Video Games.csv":rd})},Df=()=>{const{state:l,dispatch:c}=ft(),s=Pt(l.language),[y,g]=P.useState(""),[S,w]=P.useState(""),[j,x]=P.useState(!1),[E,I]=P.useState(!1),_=lc[l.language]||lc.es,O=P.useMemo(()=>uc(_),[_]),re=P.useMemo(()=>cc(l.customCategories,l.language),[l.customCategories,l.language]),ee=P.useMemo(()=>dc(O,re,l.language),[re,O,l.language]),te=P.useMemo(()=>ee.entries,[ee.entries]),X=P.useMemo(()=>ee.categories,[ee.categories]),ie=P.useMemo(()=>l.selectedCategories.filter(N=>X.includes(N)),[X,l.selectedCategories]),K=P.useMemo(()=>l.categoryMode!=="custom"?te:ie.length?te.filter(N=>ie.includes(N.category)):[],[ie,l.categoryMode,te]),Z=P.useMemo(()=>(l.impostorIndices||[]).map(N=>({index:N,name:l.players[N]?.name||s.common.playerLabel,color:l.players[N]?.color||"#9aa0a6"})),[l.impostorIndices,l.players,s]),ne=l.hintsEnabled&&l.wordHint?l.wordHint:"",oe=l.allowMultipleImpostors&&l.impostorCountMode==="random",fe=P.useMemo(()=>l.alivePlayers.length?l.alivePlayers:l.players.map((N,xe)=>xe),[l.alivePlayers,l.players]),ge=P.useMemo(()=>l.players.map((N,xe)=>({name:N.name,color:N.color,index:xe})).filter(N=>!fe.includes(N.index)),[fe,l.players]),we=fe.length-(l.impostorIndices||[]).filter(N=>fe.includes(N)).length,A=l.voteMode==="secret",W=l.secretVoteOrder.length>0&&l.secretVoteStep<l.secretVoteOrder.length,R=A&&W&&!l.winner&&!l.revealImpostor,F=l.tieCandidates.length?l.tieCandidates:fe,Q=P.useMemo(()=>F.map(N=>({value:String(N),label:l.players[N]?.name||s.common.playerLabel,color:l.players[N]?.color||"#9aa0a6"})),[l.players,s,F]),Ce=R?l.secretVoteOrder[l.secretVoteStep]:null,ye=Ce!=null?l.players[Ce]:null,ke=ye?.name||"";P.useEffect(()=>{y&&!F.includes(Number(y))&&g(""),S&&!F.includes(Number(S))&&w("")},[y,S,F]),P.useEffect(()=>{x(!1),w("")},[l.secretVoteStep]);const ue=()=>{if(!y)return;const N=Number(y),xe=l.players[N]?.name||s.common.playerLabel;window.confirm(er(s.reveal.confirmVotePrompt,{name:xe}))&&c({type:"CAST_VOTE",payload:N})},D=()=>{if(!S)return;const N=Number(S);window.confirm(s.reveal.confirmSecret)&&(c({type:"SUBMIT_SECRET_VOTE",payload:N}),x(!1),w(""))},$=()=>{window.confirm(s.reveal.confirmReveal)&&c({type:"REVEAL_IMPOSTOR"})},B=()=>{if(!te.length){window.alert(s.reveal.alertWords);return}if(l.categoryMode==="custom"&&!ie.length){window.alert(s.reveal.alertCategories);return}if(l.categoryMode==="custom"&&!K.length){window.alert(s.reveal.alertNoWords);return}const N=pc(K.length?K:te,l.recentWords);c({type:"START_GAME",payload:{word:N.word,wordHint:N.hint}})},m=()=>{if(!l.lastVote||l.revealImpostor||l.lastVote.status==="tie")return null;if(l.lastVote.status==="correct"){if(!l.winner){const N=Number.isInteger(l.lastVote.remainingImpostors)?l.lastVote.remainingImpostors:(l.impostorIndices||[]).filter(xe=>fe.includes(xe)).length;return i.jsxs("div",{className:"reveal",children:[i.jsx("span",{className:"badge",children:s.reveal.correct}),i.jsx("p",{className:"muted",children:s.reveal.wasImpostor}),N>0&&i.jsx("p",{className:"muted",children:s.reveal.moreImpostors})]})}return l.winner!=="innocents"?null:i.jsxs("div",{className:"reveal",children:[i.jsx("span",{className:"badge",children:s.reveal.correct}),i.jsx("h3",{children:s.reveal.innocentsWin}),Z.length>0&&i.jsx("div",{className:"tag-list",children:Z.map(N=>i.jsx("span",{className:"player-tag",style:{"--player-color":N.color},children:N.name},N.index))}),i.jsxs("p",{className:"muted",children:[s.reveal.wordWas," ",l.word]}),ne&&i.jsxs("p",{className:"muted",children:[s.reveal.hintWas," ",ne]})]})}return i.jsxs("div",{className:"reveal reveal--warning",children:[i.jsx("span",{className:"badge badge--alert",children:s.reveal.wrong}),i.jsxs("p",{className:"muted",children:[s.reveal.notImpostor," ",i.jsx("span",{className:"player-tag",style:{"--player-color":l.lastVote.color||"#9aa0a6"},children:l.lastVote.name}),"."]}),!l.winner&&!oe&&i.jsx("p",{className:"muted",children:er(s.reveal.innocentsLeft,{count:Number.isInteger(l.lastVote.remainingInnocents)?l.lastVote.remainingInnocents:we})}),!l.winner&&i.jsx("p",{className:"muted",children:s.reveal.keepTalking})]})},T=()=>{if(l.revealImpostor||!l.lastVote||l.lastVote.status!=="tie")return null;const N=Array.isArray(l.lastVote.indices)?l.lastVote.indices:[];return N.length?i.jsxs("div",{className:"reveal reveal--warning",children:[i.jsx("span",{className:"badge badge--alert",children:s.reveal.tie}),i.jsx("div",{className:"tag-list",children:N.map(xe=>i.jsx("span",{className:"player-tag",style:{"--player-color":l.players[xe]?.color||"#9aa0a6"},children:l.players[xe]?.name||s.common.playerLabel},xe))}),i.jsx("p",{className:"muted",children:s.reveal.voteAgainTie})]}):null},pe=()=>!l.winner||l.winner==="innocents"?null:i.jsxs("div",{className:"reveal reveal--danger",children:[i.jsx("span",{className:"badge badge--alert",children:s.reveal.impostorLabel}),i.jsx("h3",{children:s.reveal.impostorsWin}),i.jsx("div",{className:"tag-list",children:Z.map(N=>i.jsx("span",{className:"player-tag",style:{"--player-color":N.color},children:N.name},N.index))}),i.jsxs("p",{className:"muted",children:[s.reveal.wordWas," ",l.word]}),ne&&i.jsxs("p",{className:"muted",children:[s.reveal.hintWas," ",ne]})]}),ce=()=>!l.revealImpostor||l.winner?null:Z.length===0?i.jsxs("div",{className:"reveal reveal--revealed",children:[i.jsx("span",{className:"badge badge--revealed",children:s.reveal.revealed}),i.jsx("h3",{children:s.reveal.noImpostorsLabel}),i.jsx("p",{className:"muted",children:s.reveal.noImpostorsText}),i.jsxs("p",{className:"muted",children:[s.reveal.wordWas," ",l.word]}),ne&&i.jsxs("p",{className:"muted",children:[s.reveal.hintWas," ",ne]})]}):i.jsxs("div",{className:"reveal reveal--revealed",children:[i.jsx("span",{className:"badge badge--revealed",children:s.reveal.revealed}),i.jsx("h3",{children:s.reveal.impostorsLabel}),i.jsx("div",{className:"tag-list",children:Z.map(N=>i.jsx("span",{className:"player-tag",style:{"--player-color":N.color},children:N.name},N.index))}),i.jsxs("p",{className:"muted",children:[s.reveal.wordWas," ",l.word]}),ne&&i.jsxs("p",{className:"muted",children:[s.reveal.hintWas," ",ne]})]}),he=()=>!R||!ke?null:j?i.jsxs("div",{className:"reveal reveal--secret-vote",children:[i.jsx("span",{className:"badge",children:s.reveal.secretVoteTitle}),i.jsx("h3",{className:"secret-voter-title",children:i.jsx("span",{className:"player-tag",style:{"--player-color":ye?.color||"#9aa0a6"},children:ke})}),i.jsxs("div",{className:"field",children:[i.jsx("label",{htmlFor:"secretVote",children:s.reveal.voteFor}),i.jsx(oc,{value:S,options:Q,placeholder:s.reveal.selectPlayer,onChange:w}),i.jsx("button",{type:"button",className:"primary",onClick:D,disabled:!S,children:s.reveal.confirmVoteLabel})]})]}):i.jsxs("div",{className:"reveal reveal--secret-pass",children:[i.jsx("span",{className:"badge",children:s.reveal.secretTitle}),i.jsxs("h3",{className:"secret-pass-title",children:[i.jsx("span",{children:s.reveal.passPhoneTo}),i.jsx("span",{className:"player-tag",style:{"--player-color":ye?.color||"#9aa0a6"},children:ke})]}),i.jsx("p",{className:"muted",children:s.reveal.secretNoLook}),i.jsx("button",{type:"button",className:"primary",onClick:()=>x(!0),children:s.reveal.voteSecret})]}),me=!l.winner&&!l.revealImpostor,Ee=me&&!A&&!R,Se=me&&A&&!R,Ne=l.gameMode==="draw"&&l.drawStrokes.length>0,Ve=N=>{x(!1),w(""),c({type:"SET_VOTE_MODE",payload:N})};return i.jsxs("section",{className:"screen",children:[i.jsxs("div",{className:"card",children:[i.jsx("h2",{children:s.reveal.title}),i.jsx("p",{className:"muted",children:s.reveal.intro}),me&&i.jsxs("div",{className:"field",children:[i.jsx("label",{children:s.reveal.voteMode}),i.jsxs("div",{className:"toggle",children:[i.jsx("button",{type:"button",className:A?"chip":"chip chip--active",onClick:()=>Ve("public"),children:s.reveal.public}),i.jsx("button",{type:"button",className:A?"chip chip--active":"chip",onClick:()=>Ve("secret"),children:s.reveal.secret})]})]}),Ee&&i.jsxs("div",{className:"field",children:[i.jsx("label",{htmlFor:"vote",children:s.reveal.voteFor}),i.jsx(oc,{value:y,options:Q,placeholder:s.reveal.selectPlayer,onChange:g}),i.jsx("button",{type:"button",className:"primary",onClick:ue,disabled:!y,children:s.reveal.confirmVoteLabel})]}),Se&&i.jsxs("div",{className:"field",children:[i.jsx("p",{className:"muted",children:s.reveal.secretIntro}),i.jsx("button",{type:"button",className:"primary",onClick:()=>c({type:"START_SECRET_VOTE"}),children:s.reveal.startSecret})]}),he(),!R&&T(),!R&&m(),!R&&pe(),!R&&ce(),ge.length>0&&i.jsxs("div",{className:"field",children:[i.jsx("label",{children:s.reveal.eliminated}),i.jsx("div",{className:"tag-list",children:ge.map(N=>i.jsx("span",{className:"player-tag",style:{"--player-color":N.color||"#9aa0a6"},children:N.name||s.common.playerLabel},N.index))})]}),i.jsxs("div",{className:"actions",children:[(l.timerEnabled||l.gameMode==="draw")&&me&&!R&&i.jsx("button",{type:"button",className:"ghost",onClick:()=>c({type:"PLAY_AGAIN"}),children:s.reveal.playAgain}),me&&!R&&i.jsx("button",{type:"button",className:"ghost",onClick:$,children:s.reveal.revealImpostor}),R&&i.jsx("button",{type:"button",className:"ghost",onClick:()=>{x(!1),w(""),c({type:"CANCEL_SECRET_VOTE"})},children:s.reveal.cancelSecret}),Ne&&!R&&i.jsx("button",{type:"button",className:"ghost",onClick:()=>I(!0),children:s.reveal.viewBoard}),i.jsx("button",{type:"button",className:"ghost",onClick:B,children:s.reveal.newGame})]})]}),E&&i.jsx("div",{className:"modal-backdrop",role:"presentation",onClick:()=>I(!1),children:i.jsxs("div",{className:"modal modal--board",role:"dialog","aria-modal":"true","aria-label":s.reveal.boardTitle,onClick:N=>N.stopPropagation(),children:[i.jsx("h2",{children:s.reveal.boardTitle}),i.jsx(Af,{strokes:l.drawStrokes,players:l.players,t:s.reveal,playerLabel:s.common.playerLabel}),i.jsx("div",{className:"modal__actions",children:i.jsx("button",{type:"button",className:"primary",onClick:()=>I(!1),children:s.reveal.closeBoard})})]})})]})},ld="impostor-theme",Vf=()=>{try{const l=window.localStorage.getItem(ld);if(l==="light"||l==="dark")return l}catch{}return"dark"},Ff=({onShowHelp:l,onToggleTheme:c,isDark:s})=>{const{state:y}=ft();switch(y.screen){case"home":return i.jsx(Ef,{onShowHelp:l,onToggleTheme:c,isDark:s});case"deal":return i.jsx(Tf,{});case"round":return i.jsx(Rf,{});case"reveal":return i.jsx(Df,{});default:return i.jsx(Nf,{})}},Wf=()=>{const{state:l,dispatch:c}=ft(),s=Pt(l.language),y=l.screen!=="setup"&&l.screen!=="home",[g,S]=P.useState(Vf),[w,j]=P.useState(!1),[x,E]=P.useState({up:!1,down:!1});P.useEffect(()=>{document.documentElement.dataset.theme=g;try{window.localStorage.setItem(ld,g)}catch{}},[g]),P.useEffect(()=>{const _=()=>{const O=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);E({up:window.scrollY>360,down:O-window.scrollY>360})};return _(),window.addEventListener("scroll",_,{passive:!0}),window.addEventListener("resize",_),()=>{window.removeEventListener("scroll",_),window.removeEventListener("resize",_)}},[]);const I=()=>{c({type:"RESET_GAME"}),c({type:"START_SETUP"})};return i.jsxs("div",{className:"app",children:[i.jsx("main",{className:"app__main",children:i.jsx(Ff,{onShowHelp:()=>j(!0),onToggleTheme:()=>S(_=>_==="dark"?"light":"dark"),isDark:g==="dark"})}),w&&i.jsx("div",{className:"modal-backdrop",role:"presentation",onClick:()=>j(!1),children:i.jsxs("div",{className:"modal",role:"dialog","aria-modal":"true","aria-label":s.app.helpTitle,onClick:_=>_.stopPropagation(),children:[i.jsx("h2",{children:s.app.helpTitle}),i.jsx("ol",{className:"modal__list",children:s.app.helpSteps.map(_=>i.jsx("li",{children:_},_))}),i.jsx("div",{className:"modal__actions",children:i.jsx("button",{type:"button",className:"primary",onClick:()=>j(!1),children:s.app.helpClose})})]})}),i.jsx("footer",{className:"app__footer",children:y&&i.jsx("button",{type:"button",className:"ghost footer-exit",onClick:I,children:s.reveal.configure})}),(x.up||x.down)&&i.jsxs("div",{className:"scroll-buttons","aria-label":s.app.scrollControls,children:[x.up&&i.jsx("button",{type:"button",className:"scroll-button",onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),"aria-label":s.app.scrollTop,title:s.app.scrollTop,children:"↑"}),x.down&&i.jsx("button",{type:"button",className:"scroll-button",onClick:()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"}),"aria-label":s.app.scrollBottom,title:s.app.scrollBottom,children:"↓"})]})]})},Bf=()=>i.jsx(_f,{children:i.jsx(Wf,{})});pf.createRoot(document.getElementById("root")).render(i.jsx(af.StrictMode,{children:i.jsx(Bf,{})}));
