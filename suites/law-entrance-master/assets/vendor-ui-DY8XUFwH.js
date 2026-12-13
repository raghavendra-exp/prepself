function pt(d){return d&&d.__esModule&&Object.prototype.hasOwnProperty.call(d,"default")?d.default:d}var ce={exports:{}},f={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var me;function yt(){if(me)return f;me=1;var d=Symbol.for("react.transitional.element"),s=Symbol.for("react.portal"),_=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),E=Symbol.for("react.profiler"),S=Symbol.for("react.consumer"),P=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),z=Symbol.for("react.suspense"),$=Symbol.for("react.memo"),D=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),q=Symbol.for("react.view_transition"),j=Symbol.iterator;function C(e){return e===null||typeof e!="object"?null:(e=j&&e[j]||e["@@iterator"],typeof e=="function"?e:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,O={};function x(e,a,o){this.props=e,this.context=a,this.refs=O,this.updater=o||T}x.prototype.isReactComponent={},x.prototype.setState=function(e,a){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,a,"setState")},x.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function B(){}B.prototype=x.prototype;function U(e,a,o){this.props=e,this.context=a,this.refs=O,this.updater=o||T}var V=U.prototype=new B;V.constructor=U,g(V,x.prototype),V.isPureReactComponent=!0;var Q=Array.isArray;function Y(){}var M={H:null,A:null,T:null,S:null},ne=Object.prototype.hasOwnProperty;function X(e,a,o){var r=o.ref;return{$$typeof:d,type:e,key:a,ref:r!==void 0?r:null,props:o}}function re(e,a){return X(e.type,a,e.props)}function ee(e){return typeof e=="object"&&e!==null&&e.$$typeof===d}function oe(e){var a={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(o){return a[o]})}var te=/\/+/g;function Z(e,a){return typeof e=="object"&&e!==null&&e.key!=null?oe(""+e.key):a.toString(36)}function ae(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Y,Y):(e.status="pending",e.then(function(a){e.status==="pending"&&(e.status="fulfilled",e.value=a)},function(a){e.status==="pending"&&(e.status="rejected",e.reason=a)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function F(e,a,o,r,i){var u=typeof e;(u==="undefined"||u==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(u){case"bigint":case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case d:case s:l=!0;break;case D:return l=e._init,F(l(e._payload),a,o,r,i)}}if(l)return i=i(e),l=r===""?"."+Z(e,0):r,Q(i)?(o="",l!=null&&(o=l.replace(te,"$&/")+"/"),F(i,a,o,"",function(w){return w})):i!=null&&(ee(i)&&(i=re(i,o+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(te,"$&/")+"/")+l)),a.push(i)),1;l=0;var m=r===""?".":r+":";if(Q(e))for(var y=0;y<e.length;y++)r=e[y],u=m+Z(r,y),l+=F(r,a,o,u,i);else if(y=C(e),typeof y=="function")for(e=y.call(e),y=0;!(r=e.next()).done;)r=r.value,u=m+Z(r,y++),l+=F(r,a,o,u,i);else if(u==="object"){if(typeof e.then=="function")return F(ae(e),a,o,r,i);throw a=String(e),Error("Objects are not valid as a React child (found: "+(a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.")}return l}function J(e,a,o){if(e==null)return e;var r=[],i=0;return F(e,r,"","",function(u){return a.call(o,u,i++)}),r}function se(e){if(e._status===-1){var a=e._result,o=a();o.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r,o.status===void 0&&(o.status="fulfilled",o.value=r))},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r,o.status===void 0&&(o.status="rejected",o.reason=r))}),e._status===-1&&(e._status=0,e._result=o)}if(e._status===1)return e._result.default;throw e._result}var n=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function t(e){var a=M.T,o={};o.types=a!==null?a.types:null,M.T=o;try{var r=e(),i=M.S;i!==null&&i(o,r),typeof r=="object"&&r!==null&&typeof r.then=="function"&&r.then(Y,n)}catch(u){n(u)}finally{a!==null&&o.types!==null&&(a.types=o.types),M.T=a}}function c(e){var a=M.T;if(a!==null){var o=a.types;o===null?a.types=[e]:o.indexOf(e)===-1&&o.push(e)}else t(c.bind(null,e))}var h={map:J,forEach:function(e,a,o){J(e,function(){a.apply(this,arguments)},o)},count:function(e){var a=0;return J(e,function(){a++}),a},toArray:function(e){return J(e,function(a){return a})||[]},only:function(e){if(!ee(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};return f.Activity=N,f.Children=h,f.Component=x,f.Fragment=_,f.Profiler=E,f.PureComponent=U,f.StrictMode=k,f.Suspense=z,f.ViewTransition=q,f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=M,f.__COMPILER_RUNTIME={__proto__:null,c:function(e){return M.H.useMemoCache(e)}},f.addTransitionType=c,f.cache=function(e){return function(){return e.apply(null,arguments)}},f.cacheSignal=function(){return null},f.cloneElement=function(e,a,o){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var r=g({},e.props),i=e.key;if(a!=null)for(u in a.key!==void 0&&(i=""+a.key),a)!ne.call(a,u)||u==="key"||u==="__self"||u==="__source"||u==="ref"&&a.ref===void 0||(r[u]=a[u]);var u=arguments.length-2;if(u===1)r.children=o;else if(1<u){for(var l=Array(u),m=0;m<u;m++)l[m]=arguments[m+2];r.children=l}return X(e.type,i,r)},f.createContext=function(e){return e={$$typeof:P,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:S,_context:e},e},f.createElement=function(e,a,o){var r,i={},u=null;if(a!=null)for(r in a.key!==void 0&&(u=""+a.key),a)ne.call(a,r)&&r!=="key"&&r!=="__self"&&r!=="__source"&&(i[r]=a[r]);var l=arguments.length-2;if(l===1)i.children=o;else if(1<l){for(var m=Array(l),y=0;y<l;y++)m[y]=arguments[y+2];i.children=m}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)i[r]===void 0&&(i[r]=l[r]);return X(e,u,i)},f.createRef=function(){return{current:null}},f.forwardRef=function(e){return{$$typeof:L,render:e}},f.isValidElement=ee,f.lazy=function(e){return{$$typeof:D,_payload:{_status:-1,_result:e},_init:se}},f.memo=function(e,a){return{$$typeof:$,type:e,compare:a===void 0?null:a}},f.startTransition=t,f.unstable_useCacheRefresh=function(){return M.H.useCacheRefresh()},f.use=function(e){return M.H.use(e)},f.useActionState=function(e,a,o){return M.H.useActionState(e,a,o)},f.useCallback=function(e,a){return M.H.useCallback(e,a)},f.useContext=function(e){return M.H.useContext(e)},f.useDebugValue=function(){},f.useDeferredValue=function(e,a){return M.H.useDeferredValue(e,a)},f.useEffect=function(e,a){return M.H.useEffect(e,a)},f.useEffectEvent=function(e){return M.H.useEffectEvent(e)},f.useId=function(){return M.H.useId()},f.useImperativeHandle=function(e,a,o){return M.H.useImperativeHandle(e,a,o)},f.useInsertionEffect=function(e,a){return M.H.useInsertionEffect(e,a)},f.useLayoutEffect=function(e,a){return M.H.useLayoutEffect(e,a)},f.useMemo=function(e,a){return M.H.useMemo(e,a)},f.useOptimistic=function(e,a){return M.H.useOptimistic(e,a)},f.useReducer=function(e,a,o){return M.H.useReducer(e,a,o)},f.useRef=function(e){return M.H.useRef(e)},f.useState=function(e){return M.H.useState(e)},f.useSyncExternalStore=function(e,a,o){return M.H.useSyncExternalStore(e,a,o)},f.useTransition=function(){return M.H.useTransition()},f.version="19.3.0",f}var ve;function mt(){return ve||(ve=1,ce.exports=yt()),ce.exports}var W=mt();const zt=pt(W);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=d=>d==null?void 0:d.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function kt(d,s,_=[]){if(s==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:vt(d),size:24,node:s,..._.length>0?{aliases:_}:{}}}/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=d=>{let s="",_=!1;for(const k of d){if(k==="-"||k==="_"||k<=" "){_=s.length>0;continue}s.length===0?s+=k.toLowerCase():s+=_?k.toUpperCase():k,_=!1}return s};/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mt=d=>{const s=gt(d);return s.charAt(0).toUpperCase()+s.slice(1)};/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=(...d)=>d.filter((s,_,k)=>!!s&&s.trim()!==""&&k.indexOf(s)===_).join(" ").trim();/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function ue(d){return d!=null}function _t(d,s={}){var q,j;const _=s.attributeNames??{},k=C=>_[C]??C,E=d.size??d.width??K.width,S=d.size??d.height??K.height,P=((q=d.aliases)==null?void 0:q.filter(C=>typeof C=="string"&&C.trim()!=="").map(C=>`lucide-${C}`))??[],L=[...d.name?[`lucide-${d.name}`]:[],...P],z=((j=s.className)==null?void 0:j.split(" ").filter(Boolean))??[],$=s.includeDefaultClasses===!1?le(...z):le("lucide",...L,...z),D=s.absoluteStrokeWidth?Number(s.strokeWidth??K["stroke-width"])*Number(d.size??d.width??K.width)/Number(s.size??s.width??K.width):s.strokeWidth??K["stroke-width"];return["svg",{...Object.entries(K).reduce((C,[T,g])=>(C[k(T)]=g,C),{}),..."color"in s&&s.color&&{[k("stroke")]:s.color},..."size"in s&&ue(s.size)&&{[k("width")]:s.size,[k("height")]:s.size},..."width"in s&&ue(s.width)&&{[k("width")]:s.width},..."height"in s&&ue(s.height)&&{[k("height")]:s.height},[k("stroke-width")]:D,...$&&{[k("class")]:$},[k("viewBox")]:`0 0 ${E} ${S}`,...s.hasA11yProp===!1?{[k("aria-hidden")]:"true"}:{},..."attributes"in s&&s.attributes},d.node.map(C=>{const[T,g,O]=C,x=s.nonScalingStroke?{[k("vector-effect")]:"non-scaling-stroke",...g}:g;return O?[T,x,O]:[T,x]})]}/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function wt(d,s={}){return _t(d,{...s,attributeNames:{...s.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ct=d=>{for(const s in d)if(s.startsWith("aria-")||s==="role"||s==="title")return!0;return!1},bt=W.createContext({}),Et=()=>W.useContext(bt),xt=W.forwardRef(({color:d,size:s,width:_,height:k,strokeWidth:E,absoluteStrokeWidth:S,nonScalingStroke:P,className:L="",children:z,iconNode:$=[],icon:D={node:$,aliases:[],size:24},...N},q)=>{const{size:j=24,strokeWidth:C=2,absoluteStrokeWidth:T=!1,nonScalingStroke:g=!1,color:O="currentColor",className:x=""}=Et()??{},B=!!z||Ct(N),[U,V,Q=[]]=wt(D,{color:d??O,width:_??s??j,height:k??s??j,strokeWidth:E??C,absoluteStrokeWidth:S??T,nonScalingStroke:P??g,className:le(x,L),hasA11yProp:B,attributes:N});return W.createElement(U,{ref:q,...V},[...Q.map(([Y,M])=>W.createElement(Y,M)),...Array.isArray(z)?z:[z]])});/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function p(d,s=[],_=[]){const k=typeof d=="string"?kt(d,s,_):d,E=W.forwardRef(({className:S,...P},L)=>W.createElement(xt,{ref:L,icon:k,className:S,...P}));return k.name&&(E.displayName=Mt(k.name)),E}/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ke={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};ke.node;const Tt=p(ke);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ge={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};ge.node;const At=p(ge);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Me={name:"award",size:24,node:[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]};Me.node;const Rt=p(Me);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _e={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]]};_e.node;const St=p(_e);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const we={name:"bookmark-plus",size:24,node:[["path",{d:"M12 7v6",key:"lw1j43"}],["path",{d:"M15 10H9",key:"o6yqo3"}],["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}]]};we.node;const Pt=p(we);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ce={name:"bookmark",size:24,node:[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}]]};Ce.node;const $t=p(Ce);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be={name:"calculator",size:24,node:[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]};be.node;const Dt=p(be);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee={name:"calendar",size:24,node:[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}]]};Ee.node;const jt=p(Ee);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xe={name:"chart-no-axes-column",size:24,node:[["path",{d:"M5 21v-6",key:"1hz6c0"}],["path",{d:"M12 21V3",key:"1lcnhd"}],["path",{d:"M19 21V9",key:"unv183"}]],aliases:["bar-chart-2"]};xe.node;const It=p(xe);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ze={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};ze.node;const Lt=p(ze);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Te={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};Te.node;const Nt=p(Te);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ae={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};Ae.node;const Ot=p(Ae);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Re={name:"circle-alert",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],aliases:["alert-circle"]};Re.node;const Ht=p(Re);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Se={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};Se.node;const qt=p(Se);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pe={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};Pe.node;const Bt=p(Pe);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $e={name:"clock",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]]};$e.node;const Ft=p($e);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const De={name:"compass",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]]};De.node;const Wt=p(De);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};je.node;const Ut=p(je);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie={name:"file-spreadsheet",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]};Ie.node;const Vt=p(Ie);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le={name:"file-text",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]};Le.node;const Yt=p(Le);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ne={name:"flame",size:24,node:[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]]};Ne.node;const Zt=p(Ne);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oe={name:"graduation-cap",size:24,node:[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]};Oe.node;const Gt=p(Oe);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const He={name:"heart",size:24,node:[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]]};He.node;const Kt=p(He);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qe={name:"highlighter",size:24,node:[["path",{d:"m9 11-6 6v3h9l3-3",key:"1a3l36"}],["path",{d:"m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4",key:"14a9rk"}]]};qe.node;const Qt=p(qe);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be={name:"house",size:24,node:[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],aliases:["home"]};Be.node;const Jt=p(Be);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe={name:"languages",size:24,node:[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]]};Fe.node;const Xt=p(Fe);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const We={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};We.node;const en=p(We);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ue={name:"map-pin",size:24,node:[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]};Ue.node;const tn=p(Ue);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ve={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};Ve.node;const nn=p(Ve);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ye={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};Ye.node;const an=p(Ye);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ze={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};Ze.node;const rn=p(Ze);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ge={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};Ge.node;const on=p(Ge);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ke={name:"scale",size:24,node:[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"m19 8 3 8a5 5 0 0 1-6 0zV7",key:"zcdpyk"}],["path",{d:"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1",key:"1yorad"}],["path",{d:"m5 8 3 8a5 5 0 0 1-6 0zV7",key:"eua70x"}],["path",{d:"M7 21h10",key:"1b0cd5"}]]};Ke.node;const sn=p(Ke);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qe={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};Qe.node;const cn=p(Qe);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]};Je.node;const un=p(Je);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xe={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};Xe.node;const ln=p(Xe);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const et={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};et.node;const dn=p(et);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tt={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]};tt.node;const hn=p(tt);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nt={name:"triangle-alert",size:24,node:[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["alert-triangle"]};nt.node;const fn=p(nt);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};at.node;const pn=p(at);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rt={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};rt.node;const yn=p(rt);/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ot={name:"zap",size:24,node:[["path",{d:"M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",key:"1v7up4"}]]};ot.node;const mn=p(ot);var de={};(function d(s,_,k,E){var S=!!(s.Worker&&s.Blob&&s.Promise&&s.OffscreenCanvas&&s.OffscreenCanvasRenderingContext2D&&s.HTMLCanvasElement&&s.HTMLCanvasElement.prototype.transferControlToOffscreen&&s.URL&&s.URL.createObjectURL),P=typeof Path2D=="function"&&typeof DOMMatrix=="function",L=(function(){if(!s.OffscreenCanvas)return!1;try{var n=new OffscreenCanvas(1,1),t=n.getContext("2d");t.fillRect(0,0,1,1);var c=n.transferToImageBitmap();t.createPattern(c,"no-repeat")}catch{return!1}return!0})();function z(){}function $(n){var t=_.exports.Promise,c=t!==void 0?t:s.Promise;return typeof c=="function"?new c(n):(n(z,z),null)}var D=(function(n,t){return{transform:function(c){if(n)return c;if(t.has(c))return t.get(c);var h=new OffscreenCanvas(c.width,c.height),e=h.getContext("2d");return e.drawImage(c,0,0),t.set(c,h),h},clear:function(){t.clear()}}})(L,new Map),N=(function(){var n=Math.floor(16.666666666666668),t,c,h={},e=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(t=function(a){var o=Math.random();return h[o]=requestAnimationFrame(function r(i){e===i||e+n-1<i?(e=i,delete h[o],a()):h[o]=requestAnimationFrame(r)}),o},c=function(a){h[a]&&cancelAnimationFrame(h[a])}):(t=function(a){return setTimeout(a,n)},c=function(a){return clearTimeout(a)}),{frame:t,cancel:c}})(),q=(function(){var n,t,c={};function h(e){function a(o,r){e.postMessage({options:o||{},callback:r})}e.init=function(r){var i=r.transferControlToOffscreen();e.postMessage({canvas:i},[i])},e.fire=function(r,i,u){if(t)return a(r,null),t;var l=Math.random().toString(36).slice(2);return t=$(function(m){function y(w){w.data.callback===l&&(delete c[l],e.removeEventListener("message",y),t=null,D.clear(),u(),m())}e.addEventListener("message",y),a(r,l),c[l]=y.bind(null,{data:{callback:l}})}),t},e.reset=function(){e.postMessage({reset:!0});for(var r in c)c[r](),delete c[r]}}return function(){if(n)return n;if(!k&&S){var e=["var CONFETTI, SIZE = {}, module = {};","("+d.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{n=new Worker(URL.createObjectURL(new Blob([e])))}catch(a){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",a),null}h(n)}return n}})(),j={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function C(n,t){return t?t(n):n}function T(n){return n!=null}function g(n,t,c){return C(n&&T(n[t])?n[t]:j[t],c)}function O(n){return n<0?0:Math.floor(n)}function x(n,t){return Math.floor(Math.random()*(t-n))+n}function B(n){return parseInt(n,16)}function U(n){return n.map(V)}function V(n){var t=String(n).replace(/[^0-9a-f]/gi,"");return t.length<6&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]),{r:B(t.substring(0,2)),g:B(t.substring(2,4)),b:B(t.substring(4,6))}}function Q(n){var t=g(n,"origin",Object);return t.x=g(t,"x",Number),t.y=g(t,"y",Number),t}function Y(n){n.width=document.documentElement.clientWidth,n.height=document.documentElement.clientHeight}function M(n){var t=n.getBoundingClientRect();n.width=t.width,n.height=t.height}function ne(n){var t=document.createElement("canvas");return t.style.position="fixed",t.style.top="0px",t.style.left="0px",t.style.pointerEvents="none",t.style.zIndex=n,t}function X(n,t,c,h,e,a,o,r,i){n.save(),n.translate(t,c),n.rotate(a),n.scale(h,e),n.arc(0,0,1,o,r,i),n.restore()}function re(n){var t=n.angle*(Math.PI/180),c=n.spread*(Math.PI/180);return{x:n.x,y:n.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:n.startVelocity*.5+Math.random()*n.startVelocity,angle2D:-t+(.5*c-Math.random()*c),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:n.color,shape:n.shape,tick:0,totalTicks:n.ticks,decay:n.decay,drift:n.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:n.gravity*3,ovalScalar:.6,scalar:n.scalar,flat:n.flat}}function ee(n,t){t.x+=Math.cos(t.angle2D)*t.velocity+t.drift,t.y+=Math.sin(t.angle2D)*t.velocity+t.gravity,t.velocity*=t.decay,t.flat?(t.wobble=0,t.wobbleX=t.x+10*t.scalar,t.wobbleY=t.y+10*t.scalar,t.tiltSin=0,t.tiltCos=0,t.random=1):(t.wobble+=t.wobbleSpeed,t.wobbleX=t.x+10*t.scalar*Math.cos(t.wobble),t.wobbleY=t.y+10*t.scalar*Math.sin(t.wobble),t.tiltAngle+=.1,t.tiltSin=Math.sin(t.tiltAngle),t.tiltCos=Math.cos(t.tiltAngle),t.random=Math.random()+2);var c=t.tick++/t.totalTicks,h=t.x+t.random*t.tiltCos,e=t.y+t.random*t.tiltSin,a=t.wobbleX+t.random*t.tiltCos,o=t.wobbleY+t.random*t.tiltSin;if(n.fillStyle="rgba("+t.color.r+", "+t.color.g+", "+t.color.b+", "+(1-c)+")",n.beginPath(),P&&t.shape.type==="path"&&typeof t.shape.path=="string"&&Array.isArray(t.shape.matrix))n.fill(F(t.shape.path,t.shape.matrix,t.x,t.y,Math.abs(a-h)*.1,Math.abs(o-e)*.1,Math.PI/10*t.wobble));else if(t.shape.type==="bitmap"){var r=Math.PI/10*t.wobble,i=Math.abs(a-h)*.1,u=Math.abs(o-e)*.1,l=t.shape.bitmap.width*t.scalar,m=t.shape.bitmap.height*t.scalar,y=new DOMMatrix([Math.cos(r)*i,Math.sin(r)*i,-Math.sin(r)*u,Math.cos(r)*u,t.x,t.y]);y.multiplySelf(new DOMMatrix(t.shape.matrix));var w=n.createPattern(D.transform(t.shape.bitmap),"no-repeat");w.setTransform(y),n.globalAlpha=1-c,n.fillStyle=w,n.fillRect(t.x-l/2,t.y-m/2,l,m),n.globalAlpha=1}else if(t.shape==="circle")n.ellipse?n.ellipse(t.x,t.y,Math.abs(a-h)*t.ovalScalar,Math.abs(o-e)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI):X(n,t.x,t.y,Math.abs(a-h)*t.ovalScalar,Math.abs(o-e)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI);else if(t.shape==="star")for(var v=Math.PI/2*3,b=4*t.scalar,A=8*t.scalar,R=t.x,H=t.y,G=5,I=Math.PI/G;G--;)R=t.x+Math.cos(v)*A,H=t.y+Math.sin(v)*A,n.lineTo(R,H),v+=I,R=t.x+Math.cos(v)*b,H=t.y+Math.sin(v)*b,n.lineTo(R,H),v+=I;else n.moveTo(Math.floor(t.x),Math.floor(t.y)),n.lineTo(Math.floor(t.wobbleX),Math.floor(e)),n.lineTo(Math.floor(a),Math.floor(o)),n.lineTo(Math.floor(h),Math.floor(t.wobbleY));return n.closePath(),n.fill(),t.tick<t.totalTicks}function oe(n,t,c,h,e){var a=t.slice(),o=n.getContext("2d"),r,i,u=$(function(l){function m(){r=i=null,o.clearRect(0,0,h.width,h.height),D.clear(),e(),l()}function y(){k&&!(h.width===E.width&&h.height===E.height)&&(h.width=n.width=E.width,h.height=n.height=E.height),!h.width&&!h.height&&(c(n),h.width=n.width,h.height=n.height),o.clearRect(0,0,h.width,h.height),a=a.filter(function(w){return ee(o,w)}),a.length?r=N.frame(y):m()}r=N.frame(y),i=m});return{addFettis:function(l){return a=a.concat(l),u},canvas:n,promise:u,reset:function(){r&&N.cancel(r),i&&i()}}}function te(n,t){var c=!n,h=!!g(t||{},"resize"),e=!1,a=g(t,"disableForReducedMotion",Boolean),o=S&&!!g(t||{},"useWorker"),r=o?q():null,i=c?Y:M,u=n&&r?!!n.__confetti_initialized:!1,l=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,m;function y(v,b,A){for(var R=g(v,"particleCount",O),H=g(v,"angle",Number),G=g(v,"spread",Number),I=g(v,"startVelocity",Number),st=g(v,"decay",Number),it=g(v,"gravity",Number),ct=g(v,"drift",Number),he=g(v,"colors",U),ut=g(v,"ticks",Number),fe=g(v,"shapes"),lt=g(v,"scalar"),dt=!!g(v,"flat"),pe=Q(v),ye=R,ie=[],ht=n.width*pe.x,ft=n.height*pe.y;ye--;)ie.push(re({x:ht,y:ft,angle:H,spread:G,startVelocity:I,color:he[ye%he.length],shape:fe[x(0,fe.length)],ticks:ut,decay:st,gravity:it,drift:ct,scalar:lt,flat:dt}));return m?m.addFettis(ie):(m=oe(n,ie,i,b,A),m.promise)}function w(v){var b=a||g(v,"disableForReducedMotion",Boolean),A=g(v,"zIndex",Number);if(b&&l)return $(function(I){I()});c&&m?n=m.canvas:c&&!n&&(n=ne(A),document.body.appendChild(n)),h&&!u&&i(n);var R={width:n.width,height:n.height};r&&!u&&r.init(n),u=!0,r&&(n.__confetti_initialized=!0);function H(){if(r){var I={getBoundingClientRect:function(){if(!c)return n.getBoundingClientRect()}};i(I),r.postMessage({resize:{width:I.width,height:I.height}});return}R.width=R.height=null}function G(){m=null,h&&(e=!1,s.removeEventListener("resize",H)),c&&n&&(document.body.contains(n)&&document.body.removeChild(n),n=null,u=!1)}return h&&!e&&(e=!0,s.addEventListener("resize",H,!1)),r?r.fire(v,R,G):y(v,R,G)}return w.reset=function(){r&&r.reset(),m&&m.reset()},w}var Z;function ae(){return Z||(Z=te(null,{useWorker:!0,resize:!0})),Z}function F(n,t,c,h,e,a,o){var r=new Path2D(n),i=new Path2D;i.addPath(r,new DOMMatrix(t));var u=new Path2D;return u.addPath(i,new DOMMatrix([Math.cos(o)*e,Math.sin(o)*e,-Math.sin(o)*a,Math.cos(o)*a,c,h])),u}function J(n){if(!P)throw new Error("path confetti are not supported in this browser");var t,c;typeof n=="string"?t=n:(t=n.path,c=n.matrix);var h=new Path2D(t),e=document.createElement("canvas"),a=e.getContext("2d");if(!c){for(var o=1e3,r=o,i=o,u=0,l=0,m,y,w=0;w<o;w+=2)for(var v=0;v<o;v+=2)a.isPointInPath(h,w,v,"nonzero")&&(r=Math.min(r,w),i=Math.min(i,v),u=Math.max(u,w),l=Math.max(l,v));m=u-r,y=l-i;var b=10,A=Math.min(b/m,b/y);c=[A,0,0,A,-Math.round(m/2+r)*A,-Math.round(y/2+i)*A]}return{type:"path",path:t,matrix:c}}function se(n){var t,c=1,h="#000000",e='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof n=="string"?t=n:(t=n.text,c="scalar"in n?n.scalar:c,e="fontFamily"in n?n.fontFamily:e,h="color"in n?n.color:h);var a=10*c,o=""+a+"px "+e,r=new OffscreenCanvas(a,a),i=r.getContext("2d");i.font=o;var u=i.measureText(t),l=Math.ceil(u.actualBoundingBoxRight+u.actualBoundingBoxLeft),m=Math.ceil(u.actualBoundingBoxAscent+u.actualBoundingBoxDescent),y=2,w=u.actualBoundingBoxLeft+y,v=u.actualBoundingBoxAscent+y;l+=y+y,m+=y+y,r=new OffscreenCanvas(l,m),i=r.getContext("2d"),i.font=o,i.fillStyle=h,i.fillText(t,w,v);var b=1/c;return{type:"bitmap",bitmap:r.transferToImageBitmap(),matrix:[b,0,0,b,-l*b/2,-m*b/2]}}_.exports=function(){return ae().apply(this,arguments)},_.exports.reset=function(){ae().reset()},_.exports.create=te,_.exports.shapeFromPath=J,_.exports.shapeFromText=se})((function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}})(),de,!1);const vn=de.exports;de.exports.create;export{Rt as A,St as B,Wt as C,Pt as D,Ut as E,Yt as F,Gt as G,Jt as H,Nt as I,tn as J,hn as K,Xt as L,nn as M,Kt as N,rn as P,zt as R,sn as S,fn as T,pn as V,yn as X,mn as Z,W as a,cn as b,dn as c,an as d,en as e,ln as f,pt as g,It as h,Ft as i,Vt as j,un as k,$t as l,Bt as m,qt as n,jt as o,Ht as p,Ot as q,mt as r,At as s,Lt as t,Qt as u,on as v,vn as w,Tt as x,Dt as y,Zt as z};
