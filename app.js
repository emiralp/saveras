(()=>{var u=`(()=>{var RM=Object.create;var by=Object.defineProperty;var PM=Object.getOwnPropertyDescriptor;var IM=Object.getOwnPropertyNames;var NM=Object.getPrototypeOf,LM=Object.prototype.hasOwnProperty;var Mr=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var DM=(r,e,t,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of IM(e))!LM.call(r,o)&&o!==t&&by(r,o,{get:()=>e[o],enumerable:!(s=PM(e,o))||s.enumerable});return r};var Gi=(r,e,t)=>(t=r!=null?RM(NM(r)):{},DM(e||!r||!r.__esModule?by(t,"default",{value:r,enumerable:!0}):t,r));var Ly=Mr(nt=>{"use strict";var bp=Symbol.for("react.transitional.element"),kM=Symbol.for("react.portal"),FM=Symbol.for("react.fragment"),UM=Symbol.for("react.strict_mode"),OM=Symbol.for("react.profiler"),zM=Symbol.for("react.consumer"),BM=Symbol.for("react.context"),HM=Symbol.for("react.forward_ref"),VM=Symbol.for("react.suspense"),GM=Symbol.for("react.memo"),Ty=Symbol.for("react.lazy"),WM=Symbol.for("react.activity"),XM=Symbol.for("react.view_transition"),Sy=Symbol.iterator;function qM(r){return r===null||typeof r!="object"?null:(r=Sy&&r[Sy]||r["@@iterator"],typeof r=="function"?r:null)}var Ey={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ay=Object.assign,Cy={};function ra(r,e,t){this.props=r,this.context=e,this.refs=Cy,this.updater=t||Ey}ra.prototype.isReactComponent={};ra.prototype.setState=function(r,e){if(typeof r!="object"&&typeof r!="function"&&r!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,r,e,"setState")};ra.prototype.forceUpdate=function(r){this.updater.enqueueForceUpdate(this,r,"forceUpdate")};function Ry(){}Ry.prototype=ra.prototype;function Sp(r,e,t){this.props=r,this.context=e,this.refs=Cy,this.updater=t||Ey}var xp=Sp.prototype=new Ry;xp.constructor=Sp;Ay(xp,ra.prototype);xp.isPureReactComponent=!0;var xy=Array.isArray;function _p(){}var $t={H:null,A:null,T:null,S:null},Py=Object.prototype.hasOwnProperty;function Mp(r,e,t){var s=t.ref;return{$$typeof:bp,type:r,key:e,ref:s!==void 0?s:null,props:t}}function $M(r,e){return Mp(r.type,e,r.props)}function wp(r){return typeof r=="object"&&r!==null&&r.$$typeof===bp}function YM(r){var e={"=":"=0",":":"=2"};return"$"+r.replace(/[=:]/g,function(t){return e[t]})}var My=/\\/+/g;function yp(r,e){return typeof r=="object"&&r!==null&&r.key!=null?YM(""+r.key):e.toString(36)}function jM(r){switch(r.status){case"fulfilled":return r.value;case"rejected":throw r.reason;default:switch(typeof r.status=="string"?r.then(_p,_p):(r.status="pending",r.then(function(e){r.status==="pending"&&(r.status="fulfilled",r.value=e)},function(e){r.status==="pending"&&(r.status="rejected",r.reason=e)})),r.status){case"fulfilled":return r.value;case"rejected":throw r.reason}}throw r}function ia(r,e,t,s,o){var l=typeof r;(l==="undefined"||l==="boolean")&&(r=null);var c=!1;if(r===null)c=!0;else switch(l){case"bigint":case"string":case"number":c=!0;break;case"object":switch(r.$$typeof){case bp:case kM:c=!0;break;case Ty:return c=r._init,ia(c(r._payload),e,t,s,o)}}if(c)return o=o(r),c=s===""?"."+yp(r,0):s,xy(o)?(t="",c!=null&&(t=c.replace(My,"$&/")+"/"),ia(o,e,t,"",function(m){return m})):o!=null&&(wp(o)&&(o=$M(o,t+(o.key==null||r&&r.key===o.key?"":(""+o.key).replace(My,"$&/")+"/")+c)),e.push(o)),1;c=0;var d=s===""?".":s+":";if(xy(r))for(var p=0;p<r.length;p++)s=r[p],l=d+yp(s,p),c+=ia(s,e,t,l,o);else if(p=qM(r),typeof p=="function")for(r=p.call(r),p=0;!(s=r.next()).done;)s=s.value,l=d+yp(s,p++),c+=ia(s,e,t,l,o);else if(l==="object"){if(typeof r.then=="function")return ia(jM(r),e,t,s,o);throw e=String(r),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return c}function gc(r,e,t){if(r==null)return r;var s=[],o=0;return ia(r,s,"","",function(l){return e.call(t,l,o++)}),s}function ZM(r){if(r._status===-1){var e=r._result,t=e();t.then(function(s){(r._status===0||r._status===-1)&&(r._status=1,r._result=s,t.status===void 0&&(t.status="fulfilled",t.value=s))},function(s){(r._status===0||r._status===-1)&&(r._status=2,r._result=s,t.status===void 0&&(t.status="rejected",t.reason=s))}),r._status===-1&&(r._status=0,r._result=t)}if(r._status===1)return r._result.default;throw r._result}var wy=typeof reportError=="function"?reportError:function(r){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof r=="object"&&r!==null&&typeof r.message=="string"?String(r.message):String(r),error:r});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",r);return}console.error(r)};function Iy(r){var e=$t.T,t={};t.types=e!==null?e.types:null,$t.T=t;try{var s=r(),o=$t.S;o!==null&&o(t,s),typeof s=="object"&&s!==null&&typeof s.then=="function"&&s.then(_p,wy)}catch(l){wy(l)}finally{e!==null&&t.types!==null&&(e.types=t.types),$t.T=e}}function Ny(r){var e=$t.T;if(e!==null){var t=e.types;t===null?e.types=[r]:t.indexOf(r)===-1&&t.push(r)}else Iy(Ny.bind(null,r))}var JM={map:gc,forEach:function(r,e,t){gc(r,function(){e.apply(this,arguments)},t)},count:function(r){var e=0;return gc(r,function(){e++}),e},toArray:function(r){return gc(r,function(e){return e})||[]},only:function(r){if(!wp(r))throw Error("React.Children.only expected to receive a single React element child.");return r}};nt.Activity=WM;nt.Children=JM;nt.Component=ra;nt.Fragment=FM;nt.Profiler=OM;nt.PureComponent=Sp;nt.StrictMode=UM;nt.Suspense=VM;nt.ViewTransition=XM;nt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=$t;nt.__COMPILER_RUNTIME={__proto__:null,c:function(r){return $t.H.useMemoCache(r)}};nt.addTransitionType=Ny;nt.cache=function(r){return function(){return r.apply(null,arguments)}};nt.cacheSignal=function(){return null};nt.cloneElement=function(r,e,t){if(r==null)throw Error("The argument must be a React element, but you passed "+r+".");var s=Ay({},r.props),o=r.key;if(e!=null)for(l in e.key!==void 0&&(o=""+e.key),e)!Py.call(e,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&e.ref===void 0||(s[l]=e[l]);var l=arguments.length-2;if(l===1)s.children=t;else if(1<l){for(var c=Array(l),d=0;d<l;d++)c[d]=arguments[d+2];s.children=c}return Mp(r.type,o,s)};nt.createContext=function(r){return r={$$typeof:BM,_currentValue:r,_currentValue2:r,_threadCount:0,Provider:null,Consumer:null},r.Provider=r,r.Consumer={$$typeof:zM,_context:r},r};nt.createElement=function(r,e,t){var s,o={},l=null;if(e!=null)for(s in e.key!==void 0&&(l=""+e.key),e)Py.call(e,s)&&s!=="key"&&s!=="__self"&&s!=="__source"&&(o[s]=e[s]);var c=arguments.length-2;if(c===1)o.children=t;else if(1<c){for(var d=Array(c),p=0;p<c;p++)d[p]=arguments[p+2];o.children=d}if(r&&r.defaultProps)for(s in c=r.defaultProps,c)o[s]===void 0&&(o[s]=c[s]);return Mp(r,l,o)};nt.createRef=function(){return{current:null}};nt.forwardRef=function(r){return{$$typeof:HM,render:r}};nt.isValidElement=wp;nt.lazy=function(r){return{$$typeof:Ty,_payload:{_status:-1,_result:r},_init:ZM}};nt.memo=function(r,e){return{$$typeof:GM,type:r,compare:e===void 0?null:e}};nt.startTransition=Iy;nt.unstable_useCacheRefresh=function(){return $t.H.useCacheRefresh()};nt.use=function(r){return $t.H.use(r)};nt.useActionState=function(r,e,t){return $t.H.useActionState(r,e,t)};nt.useCallback=function(r,e){return $t.H.useCallback(r,e)};nt.useContext=function(r){return $t.H.useContext(r)};nt.useDebugValue=function(){};nt.useDeferredValue=function(r,e){return $t.H.useDeferredValue(r,e)};nt.useEffect=function(r,e){return $t.H.useEffect(r,e)};nt.useEffectEvent=function(r){return $t.H.useEffectEvent(r)};nt.useId=function(){return $t.H.useId()};nt.useImperativeHandle=function(r,e,t){return $t.H.useImperativeHandle(r,e,t)};nt.useInsertionEffect=function(r,e){return $t.H.useInsertionEffect(r,e)};nt.useLayoutEffect=function(r,e){return $t.H.useLayoutEffect(r,e)};nt.useMemo=function(r,e){return $t.H.useMemo(r,e)};nt.useOptimistic=function(r,e){return $t.H.useOptimistic(r,e)};nt.useReducer=function(r,e,t){return $t.H.useReducer(r,e,t)};nt.useRef=function(r){return $t.H.useRef(r)};nt.useState=function(r){return $t.H.useState(r)};nt.useSyncExternalStore=function(r,e,t){return $t.H.useSyncExternalStore(r,e,t)};nt.useTransition=function(){return $t.H.useTransition()};nt.version="19.3.1"});var Ss=Mr((h3,Dy)=>{"use strict";Dy.exports=Ly()});var Tb=Mr(gd=>{"use strict";var MC=Symbol.for("react.transitional.element"),wC=Symbol.for("react.fragment");function wb(r,e,t){var s=null;if(t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),"key"in e){t={};for(var o in e)o!=="key"&&(t[o]=e[o])}else t=e;return e=t.ref,{$$typeof:MC,type:r,key:s,ref:e!==void 0?e:null,props:t}}gd.Fragment=wC;gd.jsx=wb;gd.jsxs=wb});var su=Mr((jN,Eb)=>{"use strict";Eb.exports=Tb()});var Cb=Mr(Ab=>{"use strict";var Fa=Ss();function TC(r,e){return r===e&&(r!==0||1/r===1/e)||r!==r&&e!==e}var EC=typeof Object.is=="function"?Object.is:TC,AC=Fa.useState,CC=Fa.useEffect,RC=Fa.useLayoutEffect,PC=Fa.useDebugValue;function IC(r,e){var t=e(),s=AC({inst:{value:t,getSnapshot:e}}),o=s[0].inst,l=s[1];return RC(function(){o.value=t,o.getSnapshot=e,$m(o)&&l({inst:o})},[r,t,e]),CC(function(){return $m(o)&&l({inst:o}),r(function(){$m(o)&&l({inst:o})})},[r]),PC(t),t}function $m(r){var e=r.getSnapshot;r=r.value;try{var t=e();return!EC(r,t)}catch{return!0}}function NC(r,e){return e()}var LC=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?NC:IC;Ab.useSyncExternalStore=Fa.useSyncExternalStore!==void 0?Fa.useSyncExternalStore:LC});var Pb=Mr((JN,Rb)=>{"use strict";Rb.exports=Cb()});var Nb=Mr(Ib=>{"use strict";var vd=Ss(),DC=Pb();function kC(r,e){return r===e&&(r!==0||1/r===1/e)||r!==r&&e!==e}var FC=typeof Object.is=="function"?Object.is:kC,UC=DC.useSyncExternalStore,OC=vd.useRef,zC=vd.useEffect,BC=vd.useMemo,HC=vd.useDebugValue;Ib.useSyncExternalStoreWithSelector=function(r,e,t,s,o){var l=OC(null);if(l.current===null){var c={hasValue:!1,value:null};l.current=c}else c=l.current;l=BC(function(){function p(y){if(!m){if(m=!0,v=y,y=s(y),o!==void 0&&c.hasValue){var x=c.value;if(o(x,y))return _=x}return _=y}if(x=_,FC(v,y))return x;var C=s(y);return o!==void 0&&o(x,C)?(v=y,x):(v=y,_=C)}var m=!1,v,_,b=t===void 0?null:t;return[function(){return p(e())},b===null?void 0:function(){return p(b())}]},[e,t,s,o]);var d=UC(r,l[0],l[1]);return zC(function(){c.hasValue=!0,c.value=d},[d]),HC(d),d}});var Db=Mr((QN,Lb)=>{"use strict";Lb.exports=Nb()});var tS=Mr(Zt=>{"use strict";function Jm(r,e){var t=r.length;r.push(e);e:for(;0<t;){var s=t-1>>>1,o=r[s];if(0<yd(o,e))r[s]=e,r[t]=o,t=s;else break e}}function Ir(r){return r.length===0?null:r[0]}function bd(r){if(r.length===0)return null;var e=r[0],t=r.pop();if(t!==e){r[0]=t;e:for(var s=0,o=r.length,l=o>>>1;s<l;){var c=2*(s+1)-1,d=r[c],p=c+1,m=r[p];if(0>yd(d,t))p<o&&0>yd(m,d)?(r[s]=m,r[p]=t,s=p):(r[s]=d,r[c]=t,s=c);else if(p<o&&0>yd(m,t))r[s]=m,r[p]=t,s=p;else break e}}return e}function yd(r,e){var t=r.sortIndex-e.sortIndex;return t!==0?t:r.id-e.id}Zt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(qb=performance,Zt.unstable_now=function(){return qb.now()}):(Ym=Date,$b=Ym.now(),Zt.unstable_now=function(){return Ym.now()-$b});var qb,Ym,$b,ts=[],Fs=[],qC=1,ji=null,ri=3,Km=!1,ou=!1,au=!1,Qm=!1,Zb=typeof setTimeout=="function"?setTimeout:null,Jb=typeof clearTimeout=="function"?clearTimeout:null,Yb=typeof setImmediate<"u"?setImmediate:null;function _d(r){for(var e=Ir(Fs);e!==null;){if(e.callback===null)bd(Fs);else if(e.startTime<=r)bd(Fs),e.sortIndex=e.expirationTime,Jm(ts,e);else break;e=Ir(Fs)}}function eg(r){if(au=!1,_d(r),!ou)if(Ir(ts)!==null)ou=!0,Oa||(Oa=!0,Ua());else{var e=Ir(Fs);e!==null&&tg(eg,e.startTime-r)}}var Oa=!1,lu=-1,Kb=5,Qb=-1;function eS(){return Qm?!0:!(Zt.unstable_now()-Qb<Kb)}function jm(){if(Qm=!1,Oa){var r=Zt.unstable_now();Qb=r;var e=!0;try{e:{ou=!1,au&&(au=!1,Jb(lu),lu=-1),Km=!0;var t=ri;try{t:{for(_d(r),ji=Ir(ts);ji!==null&&!(ji.expirationTime>r&&eS());){var s=ji.callback;if(typeof s=="function"){ji.callback=null,ri=ji.priorityLevel;var o=s(ji.expirationTime<=r);if(r=Zt.unstable_now(),typeof o=="function"){ji.callback=o,_d(r),e=!0;break t}ji===Ir(ts)&&bd(ts),_d(r)}else bd(ts);ji=Ir(ts)}if(ji!==null)e=!0;else{var l=Ir(Fs);l!==null&&tg(eg,l.startTime-r),e=!1}}break e}finally{ji=null,ri=t,Km=!1}e=void 0}}finally{e?Ua():Oa=!1}}}var Ua;typeof Yb=="function"?Ua=function(){Yb(jm)}:typeof MessageChannel<"u"?(Zm=new MessageChannel,jb=Zm.port2,Zm.port1.onmessage=jm,Ua=function(){jb.postMessage(null)}):Ua=function(){Zb(jm,0)};var Zm,jb;function tg(r,e){lu=Zb(function(){r(Zt.unstable_now())},e)}Zt.unstable_IdlePriority=5;Zt.unstable_ImmediatePriority=1;Zt.unstable_LowPriority=4;Zt.unstable_NormalPriority=3;Zt.unstable_Profiling=null;Zt.unstable_UserBlockingPriority=2;Zt.unstable_cancelCallback=function(r){r.callback=null};Zt.unstable_forceFrameRate=function(r){0>r||125<r?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Kb=0<r?Math.floor(1e3/r):5};Zt.unstable_getCurrentPriorityLevel=function(){return ri};Zt.unstable_next=function(r){switch(ri){case 1:case 2:case 3:var e=3;break;default:e=ri}var t=ri;ri=e;try{return r()}finally{ri=t}};Zt.unstable_requestPaint=function(){Qm=!0};Zt.unstable_runWithPriority=function(r,e){switch(r){case 1:case 2:case 3:case 4:case 5:break;default:r=3}var t=ri;ri=r;try{return e()}finally{ri=t}};Zt.unstable_scheduleCallback=function(r,e,t){var s=Zt.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?s+t:s):t=s,r){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=t+o,r={id:qC++,callback:e,priorityLevel:r,startTime:t,expirationTime:o,sortIndex:-1},t>s?(r.sortIndex=t,Jm(Fs,r),Ir(ts)===null&&r===Ir(Fs)&&(au?(Jb(lu),lu=-1):au=!0,tg(eg,t-s))):(r.sortIndex=o,Jm(ts,r),ou||Km||(ou=!0,Oa||(Oa=!0,Ua()))),r};Zt.unstable_shouldYield=eS;Zt.unstable_wrapCallback=function(r){var e=ri;return function(){var t=ri;ri=e;try{return r.apply(this,arguments)}finally{ri=t}}}});var ng=Mr((sL,nS)=>{"use strict";nS.exports=tS()});var an=Gi(Ss(),1);var Jt=Gi(Ss()),mS=Gi(Ss());var l_=0,em=1,u_=2;var tm=0,mo=1,Ra=2,Ls=3,Ds=0,ui=1,qi=2,go=0,Pa=1,nm=2,im=3,rm=4,xf=5;var vo=100,c_=101,f_=102,d_=103,h_=104,p_=200,m_=201,g_=202,Mf=203,sm=204,om=205,v_=206,y_=207,__=208,wf=209,b_=210,S_=211,x_=212,M_=213,w_=214,Vc=0,Gc=1,Wc=2,ba=3,Xc=4,qc=5,$c=6,Yc=7,am=0,T_=1,E_=2,$i=0,lm=1,um=2,cm=3,ql=4,fm=5,dm=6,hm=7;var pm=300,yo=301,Ia=302,Tf=303,Ef=304,jc=1e3,Tr=1001,Zc=1002,Ln=1003,A_=1004;var $l=1005;var mn=1006,Af=1007;var Kr=1008;var ci=1009,mm=1010,gm=1011,Na=1012,Cf=1013,lr=1014,Yi=1015,ur=1016,Rf=1017,Pf=1018,_o=1020,vm=35902,ym=35899,_m=1021,bm=1022,Ni=1023,Yr=1026,Qr=1027,La=1028,If=1029,ks=1030,Nf=1031;var Lf=1033,Yl=33776,jl=33777,Zl=33778,Jl=33779,Df=35840,kf=35841,Ff=35842,Uf=35843,Of=36196,zf=37492,Bf=37496,Hf=37488,Vf=37489,Kl=37490,Gf=37491,Wf=37808,Xf=37809,qf=37810,$f=37811,Yf=37812,jf=37813,Zf=37814,Jf=37815,Kf=37816,Qf=37817,ed=37818,td=37819,nd=37820,id=37821,rd=36492,sd=36494,od=36495,ad=36283,ld=36284,Ql=36285,ud=36286;var Al=2300,Jc=2301,Bc=2302,$p=2303,Yp=2400,jp=2401,Zp=2402;var C_=3200;var Sm=0,R_=1,es="",ei="srgb",lo="srgb-linear",Cl="linear",Ft="srgb";var Hc=7680;var P_=519,I_=512,N_=513,L_=514,xm=515,D_=516,k_=517,Mm=518,wm=519,F_=35044;var Tm="300 es",Xi=2e3,Rl=2001;function KM(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function QM(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Pl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function U_(){let r=Pl("canvas");return r.style.display="block",r}var ky={},Sa=null;function Em(...r){let e="THREE."+r.shift();Sa?Sa("log",e,...r):console.log(e,...r)}function O_(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Je(...r){r=O_(r);let e="THREE."+r.shift();if(Sa)Sa("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?t.getError(e):[...r]}}function et(...r){r=O_(r);let e="THREE."+r.shift();if(Sa)Sa("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function El(...r){let e=r.join(" ");e in ky||(ky[e]=!0,Je(...r))}function z_(r,e,t){return new Promise(function(s,o){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}var B_={[Vc]:Vc,[Wc]:$c,[Xc]:Xc,[ba]:qc,[Gc]:Gc,[$c]:Wc,[Yc]:Yc,[qc]:ba},Er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){let s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){let s=this._listeners;if(s===void 0)return;let o=s[e];if(o!==void 0){let l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let s=t[e.type];if(s!==void 0){e.target=this;let o=s.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tp=Math.PI/180,Kc=180/Math.PI;function eu(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Kn[r&255]+Kn[r>>8&255]+Kn[r>>16&255]+Kn[r>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[s&255]+Kn[s>>8&255]+Kn[s>>16&255]+Kn[s>>24&255]).toLowerCase()}function Mt(r,e,t){return Math.max(e,Math.min(t,r))}function ew(r,e){return(r%e+e)%e}function Ep(r,e,t){return(1-t)*r+t*e}function H_(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Am(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tw(r,e){if(e.constructor===Float32Array)return r;let t=Am(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function nw(r,e){if(e.constructor===Float32Array)return r;let t=Am(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Nm=class Nm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Mt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(Mt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*s-c*o+e.x,this.y=l*o+c*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nm.prototype.isVector2=!0;var vt=Nm,Ar=class{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,c,d){let p=s[o+0],m=s[o+1],v=s[o+2],_=s[o+3],b=l[c+0],y=l[c+1],x=l[c+2],C=l[c+3];if(_!==C||p!==b||m!==y||v!==x){let S=p*b+m*y+v*x+_*C;S<0&&(b=-b,y=-y,x=-x,C=-C,S=-S);let g=1-d;if(S<.9995){let A=Math.acos(S),L=Math.sin(A);g=Math.sin(g*A)/L,d=Math.sin(d*A)/L,p=p*g+b*d,m=m*g+y*d,v=v*g+x*d,_=_*g+C*d}else{p=p*g+b*d,m=m*g+y*d,v=v*g+x*d,_=_*g+C*d;let A=1/Math.sqrt(p*p+m*m+v*v+_*_);p*=A,m*=A,v*=A,_*=A}}e[t]=p,e[t+1]=m,e[t+2]=v,e[t+3]=_}static multiplyQuaternionsFlat(e,t,s,o,l,c){let d=s[o],p=s[o+1],m=s[o+2],v=s[o+3],_=l[c],b=l[c+1],y=l[c+2],x=l[c+3];return e[t]=d*x+v*_+p*y-m*b,e[t+1]=p*x+v*b+m*_-d*y,e[t+2]=m*x+v*y+d*b-p*_,e[t+3]=v*x-d*_-p*b-m*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let s=e._x,o=e._y,l=e._z,c=e._order,d=Math.cos,p=Math.sin,m=d(s/2),v=d(o/2),_=d(l/2),b=p(s/2),y=p(o/2),x=p(l/2);switch(c){case"XYZ":this._x=b*v*_+m*y*x,this._y=m*y*_-b*v*x,this._z=m*v*x+b*y*_,this._w=m*v*_-b*y*x;break;case"YXZ":this._x=b*v*_+m*y*x,this._y=m*y*_-b*v*x,this._z=m*v*x-b*y*_,this._w=m*v*_+b*y*x;break;case"ZXY":this._x=b*v*_-m*y*x,this._y=m*y*_+b*v*x,this._z=m*v*x+b*y*_,this._w=m*v*_-b*y*x;break;case"ZYX":this._x=b*v*_-m*y*x,this._y=m*y*_+b*v*x,this._z=m*v*x-b*y*_,this._w=m*v*_+b*y*x;break;case"YZX":this._x=b*v*_+m*y*x,this._y=m*y*_+b*v*x,this._z=m*v*x-b*y*_,this._w=m*v*_-b*y*x;break;case"XZY":this._x=b*v*_-m*y*x,this._y=m*y*_-b*v*x,this._z=m*v*x+b*y*_,this._w=m*v*_+b*y*x;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,s=t[0],o=t[4],l=t[8],c=t[1],d=t[5],p=t[9],m=t[2],v=t[6],_=t[10],b=s+d+_;if(b>0){let y=.5/Math.sqrt(b+1);this._w=.25/y,this._x=(v-p)*y,this._y=(l-m)*y,this._z=(c-o)*y}else if(s>d&&s>_){let y=2*Math.sqrt(1+s-d-_);this._w=(v-p)/y,this._x=.25*y,this._y=(o+c)/y,this._z=(l+m)/y}else if(d>_){let y=2*Math.sqrt(1+d-s-_);this._w=(l-m)/y,this._x=(o+c)/y,this._y=.25*y,this._z=(p+v)/y}else{let y=2*Math.sqrt(1+_-s-d);this._w=(c-o)/y,this._x=(l+m)/y,this._y=(p+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let s=this.angleTo(e);if(s===0)return this;let o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let s=e._x,o=e._y,l=e._z,c=e._w,d=t._x,p=t._y,m=t._z,v=t._w;return this._x=s*v+c*d+o*m-l*p,this._y=o*v+c*p+l*d-s*m,this._z=l*v+c*m+s*p-o*d,this._w=c*v-s*d-o*p-l*m,this._onChangeCallback(),this}slerp(e,t){let s=e._x,o=e._y,l=e._z,c=e._w,d=this.dot(e);d<0&&(s=-s,o=-o,l=-l,c=-c,d=-d);let p=1-t;if(d<.9995){let m=Math.acos(d),v=Math.sin(m);p=Math.sin(p*m)/v,t=Math.sin(t*m)/v,this._x=this._x*p+s*t,this._y=this._y*p+o*t,this._z=this._z*p+l*t,this._w=this._w*p+c*t,this._onChangeCallback()}else this._x=this._x*p+s*t,this._y=this._y*p+o*t,this._z=this._z*p+l*t,this._w=this._w*p+c*t,this.normalize();return this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lm=class Lm{constructor(e=0,t=0,s=0){this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fy.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fy.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,s=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*c,this}applyQuaternion(e){let t=this.x,s=this.y,o=this.z,l=e.x,c=e.y,d=e.z,p=e.w,m=2*(c*o-d*s),v=2*(d*t-l*o),_=2*(l*s-c*t);return this.x=t+p*m+c*_-d*v,this.y=s+p*v+d*m-l*_,this.z=o+p*_+l*v-c*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Mt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let s=e.x,o=e.y,l=e.z,c=t.x,d=t.y,p=t.z;return this.x=o*p-l*d,this.y=l*c-s*p,this.z=s*d-o*c,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Ap.copy(this).projectOnVector(e),this.sub(Ap)}reflect(e){return this.sub(Ap.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(Mt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){let o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lm.prototype.isVector3=!0;var Q=Lm,Ap=new Q,Fy=new Ar,Dm=class Dm{constructor(e,t,s,o,l,c,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,c,d,p,m)}set(e,t,s,o,l,c,d,p,m){let v=this.elements;return v[0]=e,v[1]=o,v[2]=d,v[3]=t,v[4]=l,v[5]=p,v[6]=s,v[7]=c,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,o=t.elements,l=this.elements,c=s[0],d=s[3],p=s[6],m=s[1],v=s[4],_=s[7],b=s[2],y=s[5],x=s[8],C=o[0],S=o[3],g=o[6],A=o[1],L=o[4],R=o[7],D=o[2],N=o[5],M=o[8];return l[0]=c*C+d*A+p*D,l[3]=c*S+d*L+p*N,l[6]=c*g+d*R+p*M,l[1]=m*C+v*A+_*D,l[4]=m*S+v*L+_*N,l[7]=m*g+v*R+_*M,l[2]=b*C+y*A+x*D,l[5]=b*S+y*L+x*N,l[8]=b*g+y*R+x*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],d=e[5],p=e[6],m=e[7],v=e[8];return t*c*v-t*d*m-s*l*v+s*d*p+o*l*m-o*c*p}invert(){let e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],d=e[5],p=e[6],m=e[7],v=e[8],_=v*c-d*m,b=d*p-v*l,y=m*l-c*p,x=t*_+s*b+o*y;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/x;return e[0]=_*C,e[1]=(o*m-v*s)*C,e[2]=(d*s-o*c)*C,e[3]=b*C,e[4]=(v*t-o*p)*C,e[5]=(o*l-d*t)*C,e[6]=y*C,e[7]=(s*p-m*t)*C,e[8]=(c*t-s*l)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,c,d){let p=Math.cos(l),m=Math.sin(l);return this.set(s*p,s*m,-s*(p*c+m*d)+c+e,-o*m,o*p,-o*(-m*c+p*d)+d+t,0,0,1),this}scale(e,t){return El("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cp.makeScale(e,t)),this}rotate(e){return El("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cp.makeRotation(-e)),this}translate(e,t){return El("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Dm.prototype.isMatrix3=!0;var tt=Dm,Cp=new tt,Uy=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oy=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iw(){let r={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(o,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===Ft&&(o.r=$r(o.r),o.g=$r(o.g),o.b=$r(o.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Ft&&(o.r=_a(o.r),o.g=_a(o.g),o.b=_a(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===es?Cl:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,c){return o.copy(this.spaces[c].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[lo]:{primaries:e,whitePoint:s,transfer:Cl,toXYZ:Uy,fromXYZ:Oy,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:s,transfer:Ft,toXYZ:Uy,fromXYZ:Oy,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),r}var gt=iw();function $r(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function _a(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var sa,Qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{sa===void 0&&(sa=Pl("canvas")),sa.width=e.width,sa.height=e.height;let o=sa.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),s=sa}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pl("canvas");t.width=e.width,t.height=e.height;let s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);let o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=$r(l[c]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){let t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor($r(t[s]/255)*255):t[s]=$r(t[s]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rw=0,xa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rw++}),this.uuid=eu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,d=o.length;c<d;c++)o[c].isDataTexture?l.push(Rp(o[c].image)):l.push(Rp(o[c]))}else l=Rp(o);s.url=l}return t||(e.images[this.uuid]=s),s}};function Rp(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Qc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var sw=0,Pp=new Q,Wn=class r extends Er{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,s=Tr,o=Tr,l=mn,c=Kr,d=Ni,p=ci,m=r.DEFAULT_ANISOTROPY,v=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sw++}),this.uuid=eu(),this.name="",this.source=new xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pp).x}get height(){return this.source.getSize(Pp).y}get depth(){return this.source.getSize(Pp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let s=e[t];if(s===void 0){Je(\`Texture.setValues(): parameter '\${t}' has value of undefined.\`);continue}let o=this[t];if(o===void 0){Je(\`Texture.setValues(): property '\${t}' does not exist.\`);continue}o&&s&&o.isVector2&&s.isVector2||o&&s&&o.isVector3&&s.isVector3||o&&s&&o.isMatrix3&&s.isMatrix3?o.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jc:e.x=e.x-Math.floor(e.x);break;case Tr:e.x=e.x<0?0:1;break;case Zc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jc:e.y=e.y-Math.floor(e.y);break;case Tr:e.y=e.y<0?0:1;break;case Zc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=pm;Wn.DEFAULT_ANISOTROPY=1;var km=class km{constructor(e=0,t=0,s=0,o=1){this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,s=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*s+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*s+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*s+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*s+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l,p=e.elements,m=p[0],v=p[4],_=p[8],b=p[1],y=p[5],x=p[9],C=p[2],S=p[6],g=p[10];if(Math.abs(v-b)<.01&&Math.abs(_-C)<.01&&Math.abs(x-S)<.01){if(Math.abs(v+b)<.1&&Math.abs(_+C)<.1&&Math.abs(x+S)<.1&&Math.abs(m+y+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let L=(m+1)/2,R=(y+1)/2,D=(g+1)/2,N=(v+b)/4,M=(_+C)/4,P=(x+S)/4;return L>R&&L>D?L<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(L),o=N/s,l=M/s):R>D?R<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(R),s=N/o,l=P/o):D<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(D),s=M/l,o=P/l),this.set(s,o,l,t),this}let A=Math.sqrt((S-x)*(S-x)+(_-C)*(_-C)+(b-v)*(b-v));return Math.abs(A)<.001&&(A=1),this.x=(S-x)/A,this.y=(_-C)/A,this.z=(b-v)/A,this.w=Math.acos((m+y+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(Mt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};km.prototype.isVector4=!0;var on=km,ef=class extends Er{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t),this.textures=[];let o=s.count;for(let l=0;l<o;l++)this.textures[l]=new Wn({width:e,height:t,depth:s.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=s,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let o=Object.assign({},e.textures[t].image);this.textures[t].source=new xa(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends ef{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}},Il=class extends Wn{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tf=class extends Wn{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Sf=class Sf{constructor(e,t,s,o,l,c,d,p,m,v,_,b,y,x,C,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,c,d,p,m,v,_,b,y,x,C,S)}set(e,t,s,o,l,c,d,p,m,v,_,b,y,x,C,S){let g=this.elements;return g[0]=e,g[4]=t,g[8]=s,g[12]=o,g[1]=l,g[5]=c,g[9]=d,g[13]=p,g[2]=m,g[6]=v,g[10]=_,g[14]=b,g[3]=y,g[7]=x,g[11]=C,g[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sf().fromArray(this.elements)}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){let t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,s=e.elements,o=1/oa.setFromMatrixColumn(e,0).length(),l=1/oa.setFromMatrixColumn(e,1).length(),c=1/oa.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*c,t[9]=s[9]*c,t[10]=s[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,s=e.x,o=e.y,l=e.z,c=Math.cos(s),d=Math.sin(s),p=Math.cos(o),m=Math.sin(o),v=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){let b=c*v,y=c*_,x=d*v,C=d*_;t[0]=p*v,t[4]=-p*_,t[8]=m,t[1]=y+x*m,t[5]=b-C*m,t[9]=-d*p,t[2]=C-b*m,t[6]=x+y*m,t[10]=c*p}else if(e.order==="YXZ"){let b=p*v,y=p*_,x=m*v,C=m*_;t[0]=b+C*d,t[4]=x*d-y,t[8]=c*m,t[1]=c*_,t[5]=c*v,t[9]=-d,t[2]=y*d-x,t[6]=C+b*d,t[10]=c*p}else if(e.order==="ZXY"){let b=p*v,y=p*_,x=m*v,C=m*_;t[0]=b-C*d,t[4]=-c*_,t[8]=x+y*d,t[1]=y+x*d,t[5]=c*v,t[9]=C-b*d,t[2]=-c*m,t[6]=d,t[10]=c*p}else if(e.order==="ZYX"){let b=c*v,y=c*_,x=d*v,C=d*_;t[0]=p*v,t[4]=x*m-y,t[8]=b*m+C,t[1]=p*_,t[5]=C*m+b,t[9]=y*m-x,t[2]=-m,t[6]=d*p,t[10]=c*p}else if(e.order==="YZX"){let b=c*p,y=c*m,x=d*p,C=d*m;t[0]=p*v,t[4]=C-b*_,t[8]=x*_+y,t[1]=_,t[5]=c*v,t[9]=-d*v,t[2]=-m*v,t[6]=y*_+x,t[10]=b-C*_}else if(e.order==="XZY"){let b=c*p,y=c*m,x=d*p,C=d*m;t[0]=p*v,t[4]=-_,t[8]=m*v,t[1]=b*_+C,t[5]=c*v,t[9]=y*_-x,t[2]=x*_-y,t[6]=d*v,t[10]=C*_+b}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ow,e,aw)}lookAt(e,t,s){let o=this.elements;return Ci.subVectors(e,t),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),xs.crossVectors(s,Ci),xs.lengthSq()===0&&(Math.abs(s.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),xs.crossVectors(s,Ci)),xs.normalize(),vc.crossVectors(Ci,xs),o[0]=xs.x,o[4]=vc.x,o[8]=Ci.x,o[1]=xs.y,o[5]=vc.y,o[9]=Ci.y,o[2]=xs.z,o[6]=vc.z,o[10]=Ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,o=t.elements,l=this.elements,c=s[0],d=s[4],p=s[8],m=s[12],v=s[1],_=s[5],b=s[9],y=s[13],x=s[2],C=s[6],S=s[10],g=s[14],A=s[3],L=s[7],R=s[11],D=s[15],N=o[0],M=o[4],P=o[8],X=o[12],F=o[1],H=o[5],k=o[9],q=o[13],z=o[2],J=o[6],oe=o[10],U=o[14],re=o[3],W=o[7],ne=o[11],le=o[15];return l[0]=c*N+d*F+p*z+m*re,l[4]=c*M+d*H+p*J+m*W,l[8]=c*P+d*k+p*oe+m*ne,l[12]=c*X+d*q+p*U+m*le,l[1]=v*N+_*F+b*z+y*re,l[5]=v*M+_*H+b*J+y*W,l[9]=v*P+_*k+b*oe+y*ne,l[13]=v*X+_*q+b*U+y*le,l[2]=x*N+C*F+S*z+g*re,l[6]=x*M+C*H+S*J+g*W,l[10]=x*P+C*k+S*oe+g*ne,l[14]=x*X+C*q+S*U+g*le,l[3]=A*N+L*F+R*z+D*re,l[7]=A*M+L*H+R*J+D*W,l[11]=A*P+L*k+R*oe+D*ne,l[15]=A*X+L*q+R*U+D*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],c=e[1],d=e[5],p=e[9],m=e[13],v=e[2],_=e[6],b=e[10],y=e[14],x=e[3],C=e[7],S=e[11],g=e[15],A=p*y-m*b,L=d*y-m*_,R=d*b-p*_,D=c*y-m*v,N=c*b-p*v,M=c*_-d*v;return t*(C*A-S*L+g*R)-s*(x*A-S*D+g*N)+o*(x*L-C*D+g*M)-l*(x*R-C*N+S*M)}determinantAffine(){let e=this.elements,t=e[0],s=e[4],o=e[8],l=e[1],c=e[5],d=e[9],p=e[2],m=e[6],v=e[10];return t*(c*v-d*m)-s*(l*v-d*p)+o*(l*m-c*p)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){let o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){let e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],c=e[4],d=e[5],p=e[6],m=e[7],v=e[8],_=e[9],b=e[10],y=e[11],x=e[12],C=e[13],S=e[14],g=e[15],A=t*d-s*c,L=t*p-o*c,R=t*m-l*c,D=s*p-o*d,N=s*m-l*d,M=o*m-l*p,P=v*C-_*x,X=v*S-b*x,F=v*g-y*x,H=_*S-b*C,k=_*g-y*C,q=b*g-y*S,z=A*q-L*k+R*H+D*F-N*X+M*P;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/z;return e[0]=(d*q-p*k+m*H)*J,e[1]=(o*k-s*q-l*H)*J,e[2]=(C*M-S*N+g*D)*J,e[3]=(b*N-_*M-y*D)*J,e[4]=(p*F-c*q-m*X)*J,e[5]=(t*q-o*F+l*X)*J,e[6]=(S*R-x*M-g*L)*J,e[7]=(v*M-b*R+y*L)*J,e[8]=(c*k-d*F+m*P)*J,e[9]=(s*F-t*k-l*P)*J,e[10]=(x*N-C*R+g*A)*J,e[11]=(_*R-v*N-y*A)*J,e[12]=(d*X-c*H-p*P)*J,e[13]=(t*H-s*X+o*P)*J,e[14]=(C*L-x*D-S*A)*J,e[15]=(v*D-_*L+b*A)*J,this}scale(e){let t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let s=Math.cos(t),o=Math.sin(t),l=1-s,c=e.x,d=e.y,p=e.z,m=l*c,v=l*d;return this.set(m*c+s,m*d-o*p,m*p+o*d,0,m*d+o*p,v*d+s,v*p-o*c,0,m*p-o*d,v*p+o*c,l*p*p+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,c){return this.set(1,s,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){let o=this.elements,l=t._x,c=t._y,d=t._z,p=t._w,m=l+l,v=c+c,_=d+d,b=l*m,y=l*v,x=l*_,C=c*v,S=c*_,g=d*_,A=p*m,L=p*v,R=p*_,D=s.x,N=s.y,M=s.z;return o[0]=(1-(C+g))*D,o[1]=(y+R)*D,o[2]=(x-L)*D,o[3]=0,o[4]=(y-R)*N,o[5]=(1-(b+g))*N,o[6]=(S+A)*N,o[7]=0,o[8]=(x+L)*M,o[9]=(S-A)*M,o[10]=(1-(b+C))*M,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){let o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];let l=this.determinantAffine();if(l===0)return s.set(1,1,1),t.identity(),this;let c=oa.set(o[0],o[1],o[2]).length(),d=oa.set(o[4],o[5],o[6]).length(),p=oa.set(o[8],o[9],o[10]).length();l<0&&(c=-c),rr.copy(this);let m=1/c,v=1/d,_=1/p;return rr.elements[0]*=m,rr.elements[1]*=m,rr.elements[2]*=m,rr.elements[4]*=v,rr.elements[5]*=v,rr.elements[6]*=v,rr.elements[8]*=_,rr.elements[9]*=_,rr.elements[10]*=_,t.setFromRotationMatrix(rr),s.x=c,s.y=d,s.z=p,this}makePerspective(e,t,s,o,l,c,d=Xi,p=!1){let m=this.elements,v=2*l/(t-e),_=2*l/(s-o),b=(t+e)/(t-e),y=(s+o)/(s-o),x,C;if(p)x=l/(c-l),C=c*l/(c-l);else if(d===Xi)x=-(c+l)/(c-l),C=-2*c*l/(c-l);else if(d===Rl)x=-c/(c-l),C=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=b,m[12]=0,m[1]=0,m[5]=_,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=x,m[14]=C,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,t,s,o,l,c,d=Xi,p=!1){let m=this.elements,v=2/(t-e),_=2/(s-o),b=-(t+e)/(t-e),y=-(s+o)/(s-o),x,C;if(p)x=1/(c-l),C=c/(c-l);else if(d===Xi)x=-2/(c-l),C=-(c+l)/(c-l);else if(d===Rl)x=-1/(c-l),C=-l/(c-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=0,m[12]=b,m[1]=0,m[5]=_,m[9]=0,m[13]=y,m[2]=0,m[6]=0,m[10]=x,m[14]=C,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){let t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}};Sf.prototype.isMatrix4=!0;var Vt=Sf,oa=new Q,rr=new Vt,ow=new Q(0,0,0),aw=new Q(1,1,1),xs=new Q,vc=new Q,Ci=new Q,zy=new Vt,By=new Ar,Cs=class r{constructor(e=0,t=0,s=0,o=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){let o=e.elements,l=o[0],c=o[4],d=o[8],p=o[1],m=o[5],v=o[9],_=o[2],b=o[6],y=o[10];switch(t){case"XYZ":this._y=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(b,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(b,-1,1)),Math.abs(b)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-c,m)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-Mt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(b,y),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-c,m));break;case"YZX":this._z=Math.asin(Mt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(b,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-v,y),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return zy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zy,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return By.setFromEuler(this),this.setFromQuaternion(By,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cs.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lw=0,Hy=new Q,aa=new Ar,Hr=new Vt,yc=new Q,_l=new Q,uw=new Q,cw=new Ar,Vy=new Q(1,0,0),Gy=new Q(0,1,0),Wy=new Q(0,0,1),Xy={type:"added"},fw={type:"removed"},la={type:"childadded",child:null},Ip={type:"childremoved",child:null},Pi=class r extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lw++}),this.uuid=eu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new Q,t=new Cs,s=new Ar,o=new Q(1,1,1);function l(){s.setFromEuler(t,!1)}function c(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Vt},normalMatrix:{value:new tt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(Vy,e)}rotateY(e){return this.rotateOnAxis(Gy,e)}rotateZ(e){return this.rotateOnAxis(Wy,e)}translateOnAxis(e,t){return Hy.copy(e).applyQuaternion(this.quaternion),this.position.add(Hy.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vy,e)}translateY(e){return this.translateOnAxis(Gy,e)}translateZ(e){return this.translateOnAxis(Wy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hr.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?yc.copy(e):yc.set(e,t,s);let o=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hr.lookAt(_l,yc,this.up):Hr.lookAt(yc,_l,this.up),this.quaternion.setFromRotationMatrix(Hr),o&&(Hr.extractRotation(o.matrixWorld),aa.setFromRotationMatrix(Hr),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xy),la.child=e,this.dispatchEvent(la),la.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fw),Ip.child=e,this.dispatchEvent(Ip),Ip.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xy),la.child=e,this.dispatchEvent(la),la.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){let c=this.children[s].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);let o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,e,uw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,cw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,s=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*s-l[8]*o,l[13]+=s-l[1]*t-l[5]*s-l[9]*o,l[14]+=o-l[2]*t-l[6]*s-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t,s=!1){let o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),t===!0){let l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0,s)}}toJSON(e){let t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);let d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){let p=d.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){let _=p[m];l(e.shapes,_)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(l(e.materials,this.material[p]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){let p=this.animations[d];o.animations.push(l(e.animations,p))}}if(t){let d=c(e.geometries),p=c(e.materials),m=c(e.textures),v=c(e.images),_=c(e.shapes),b=c(e.skeletons),y=c(e.animations),x=c(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),_.length>0&&(s.shapes=_),b.length>0&&(s.skeletons=b),y.length>0&&(s.animations=y),x.length>0&&(s.nodes=x)}return s.object=o,s;function c(d){let p=[];for(let m in d){let v=d[m];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){let o=e.children[s];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pi.DEFAULT_UP=new Q(0,1,0);Pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qr=class extends Pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},dw={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,c=null,d=this._targetRay,p=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){c=!0;for(let C of e.hand.values()){let S=t.getJointPose(C,s),g=this._getHandJoint(m,C);S!==null&&(g.matrix.fromArray(S.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=S.radius),g.visible=S!==null}let v=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],b=v.position.distanceTo(_.position),y=.02,x=.005;m.inputState.pinching&&b>y+x?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&b<=y-x&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(dw)))}return d!==null&&(d.visible=o!==null),p!==null&&(p.visible=l!==null),m!==null&&(m.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let s=new qr;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}},V_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},_c={h:0,s:0,l:0};function Np(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var xt=class{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){let o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,s,o=gt.workingColorSpace){return this.r=e,this.g=t,this.b=s,gt.colorSpaceToWorking(this,o),this}setHSL(e,t,s,o=gt.workingColorSpace){if(e=ew(e,1),t=Mt(t,0,1),s=Mt(s,0,1),t===0)this.r=this.g=this.b=s;else{let l=s<=.5?s*(1+t):s+t-s*t,c=2*s-l;this.r=Np(c,l,e+1/3),this.g=Np(c,l,e),this.b=Np(c,l,e-1/3)}return gt.colorSpaceToWorking(this,o),this}setStyle(e,t=ei){function s(l){l!==void 0&&parseFloat(l)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\\w+)\\(([^\\)]*)\\)/.exec(e)){let l,c=o[1],d=o[2];switch(c){case"rgb":case"rgba":if(l=/^\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)\\s*(?:,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\%\\s*,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\%\\s*,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\%\\s*(?:,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\\s*([+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+))\\s*,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\%\\s*,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\%\\s*(?:,\\s*(\\d+(?:\\.\\d+)?|\\.\\d+)\\s*)?$/.exec(d))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(o=/^\\#([A-Fa-f\\d]+)$/.exec(e)){let l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){let s=V_[e.toLowerCase()];return s!==void 0?this.setHex(s,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return gt.workingToColorSpace(Qn.copy(this),e),Math.round(Mt(Qn.r*255,0,255))*65536+Math.round(Mt(Qn.g*255,0,255))*256+Math.round(Mt(Qn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Qn.copy(this),t);let s=Qn.r,o=Qn.g,l=Qn.b,c=Math.max(s,o,l),d=Math.min(s,o,l),p,m,v=(d+c)/2;if(d===c)p=0,m=0;else{let _=c-d;switch(m=v<=.5?_/(c+d):_/(2-c-d),c){case s:p=(o-l)/_+(o<l?6:0);break;case o:p=(l-s)/_+2;break;case l:p=(s-o)/_+4;break}p/=6}return e.h=p,e.s=m,e.l=v,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=ei){gt.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,s=Qn.g,o=Qn.b;return e!==ei?\`color(\${e} \${t.toFixed(3)} \${s.toFixed(3)} \${o.toFixed(3)})\`:\`rgb(\${Math.round(t*255)},\${Math.round(s*255)},\${Math.round(o*255)})\`}offsetHSL(e,t,s){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(_c);let s=Ep(Ms.h,_c.h,t),o=Ep(Ms.s,_c.s,t),l=Ep(Ms.l,_c.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new xt;xt.NAMES=V_;var uo=class extends Pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cs,this.environmentIntensity=1,this.environmentRotation=new Cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},sr=new Q,Vr=new Q,Lp=new Q,Gr=new Q,ua=new Q,ca=new Q,qy=new Q,Dp=new Q,kp=new Q,Fp=new Q,Up=new on,Op=new on,zp=new on,As=class r{constructor(e=new Q,t=new Q,s=new Q){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),sr.subVectors(e,t),o.cross(sr);let l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){sr.subVectors(o,t),Vr.subVectors(s,t),Lp.subVectors(e,t);let c=sr.dot(sr),d=sr.dot(Vr),p=sr.dot(Lp),m=Vr.dot(Vr),v=Vr.dot(Lp),_=c*m-d*d;if(_===0)return l.set(0,0,0),null;let b=1/_,y=(m*p-d*v)*b,x=(c*v-d*p)*b;return l.set(1-y-x,x,y)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,Gr)===null?!1:Gr.x>=0&&Gr.y>=0&&Gr.x+Gr.y<=1}static getInterpolation(e,t,s,o,l,c,d,p){return this.getBarycoord(e,t,s,o,Gr)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,Gr.x),p.addScaledVector(c,Gr.y),p.addScaledVector(d,Gr.z),p)}static getInterpolatedAttribute(e,t,s,o,l,c){return Up.setScalar(0),Op.setScalar(0),zp.setScalar(0),Up.fromBufferAttribute(e,t),Op.fromBufferAttribute(e,s),zp.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(Up,l.x),c.addScaledVector(Op,l.y),c.addScaledVector(zp,l.z),c}static isFrontFacing(e,t,s,o){return sr.subVectors(s,t),Vr.subVectors(e,t),sr.cross(Vr).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sr.subVectors(this.c,this.b),Vr.subVectors(this.a,this.b),sr.cross(Vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return r.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let s=this.a,o=this.b,l=this.c,c,d;ua.subVectors(o,s),ca.subVectors(l,s),Dp.subVectors(e,s);let p=ua.dot(Dp),m=ca.dot(Dp);if(p<=0&&m<=0)return t.copy(s);kp.subVectors(e,o);let v=ua.dot(kp),_=ca.dot(kp);if(v>=0&&_<=v)return t.copy(o);let b=p*_-v*m;if(b<=0&&p>=0&&v<=0&&p-v>0)return c=p/(p-v),t.copy(s).addScaledVector(ua,c);Fp.subVectors(e,l);let y=ua.dot(Fp),x=ca.dot(Fp);if(x>=0&&y<=x)return t.copy(l);let C=y*m-p*x;if(C<=0&&m>=0&&x<=0)return d=m/(m-x),t.copy(s).addScaledVector(ca,d);let S=v*x-y*_;if(S<=0&&_-v>=0&&y-x>=0)return qy.subVectors(l,o),d=(_-v)/(_-v+(y-x)),t.copy(o).addScaledVector(qy,d);let g=1/(S+C+b);return c=C*g,d=b*g,t.copy(s).addScaledVector(ua,c).addScaledVector(ca,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cr=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(or.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(or.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let s=or.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let s=e.geometry;if(s!==void 0){let l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,d=l.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,or):or.fromBufferAttribute(l,c),or.applyMatrix4(e.matrixWorld),this.expandByPoint(or);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),bc.copy(s.boundingBox)),bc.applyMatrix4(e.matrixWorld),this.union(bc)}let o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,or),or.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bl),Sc.subVectors(this.max,bl),fa.subVectors(e.a,bl),da.subVectors(e.b,bl),ha.subVectors(e.c,bl),ws.subVectors(da,fa),Ts.subVectors(ha,da),ro.subVectors(fa,ha);let t=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-ro.z,ro.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,ro.z,0,-ro.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-ro.y,ro.x,0];return!Bp(t,fa,da,ha,Sc)||(t=[1,0,0,0,1,0,0,0,1],!Bp(t,fa,da,ha,Sc))?!1:(xc.crossVectors(ws,Ts),t=[xc.x,xc.y,xc.z],Bp(t,fa,da,ha,Sc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,or).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(or).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wr=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],or=new Q,bc=new Cr,fa=new Q,da=new Q,ha=new Q,ws=new Q,Ts=new Q,ro=new Q,bl=new Q,Sc=new Q,xc=new Q,so=new Q;function Bp(r,e,t,s,o){for(let l=0,c=r.length-3;l<=c;l+=3){so.fromArray(r,l);let d=o.x*Math.abs(so.x)+o.y*Math.abs(so.y)+o.z*Math.abs(so.z),p=e.dot(so),m=t.dot(so),v=s.dot(so);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>d)return!1}return!0}var xn=new Q,Mc=new vt,hw=0,Nn=class extends Er{constructor(e,t,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=F_,this.updateRanges=[],this.gpuType=Yi,this.version=0,this._normalizationScale=e!==void 0?Am(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Mc.fromBufferAttribute(this,t),Mc.applyMatrix3(e),this.setXY(t,Mc.x,Mc.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,t,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tw(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nw(e,this.array)}};var Nl=class extends Nn{constructor(e,t,s){super(new Uint16Array(e),t,s)}};var Ll=class extends Nn{constructor(e,t,s){super(new Uint32Array(e),t,s)}};var wn=class extends Nn{constructor(e,t,s){super(new Float32Array(e),t,s)}},pw=new Cr,Sl=new Q,Hp=new Q,Zr=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let s=this.center;t!==void 0?s.copy(t):pw.setFromPoints(e).getCenter(s);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sl.subVectors(e,this.center);let t=Sl.lengthSq();if(t>this.radius*this.radius){let s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(Sl,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sl.copy(e.center).add(Hp)),this.expandByPoint(Sl.copy(e.center).sub(Hp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mw=0,Wi=new Vt,Vp=new Pi,pa=new Q,Ri=new Cr,xl=new Cr,In=new Q,Xn=class r extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mw++}),this.uuid=eu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(KM(e)?Ll:Nl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let l=new tt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wi.makeRotationFromQuaternion(e),this.applyMatrix4(Wi),this}rotateX(e){return Wi.makeRotationX(e),this.applyMatrix4(Wi),this}rotateY(e){return Wi.makeRotationY(e),this.applyMatrix4(Wi),this}rotateZ(e){return Wi.makeRotationZ(e),this.applyMatrix4(Wi),this}translate(e,t,s){return Wi.makeTranslation(e,t,s),this.applyMatrix4(Wi),this}scale(e,t,s){return Wi.makeScale(e,t,s),this.applyMatrix4(Wi),this}lookAt(e){return Vp.lookAt(e),Vp.updateMatrix(),this.applyMatrix4(Vp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];s.push(c.x,c.y,c.z||0)}this.setAttribute("position",new wn(s,3))}else{let s=Math.min(e.length,t.count);for(let o=0;o<s;o++){let l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let l=t[s];Ri.setFromBufferAttribute(l),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let s=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){let d=t[l];xl.setFromBufferAttribute(d),this.morphTargetsRelative?(In.addVectors(Ri.min,xl.min),Ri.expandByPoint(In),In.addVectors(Ri.max,xl.max),Ri.expandByPoint(In)):(Ri.expandByPoint(xl.min),Ri.expandByPoint(xl.max))}Ri.getCenter(s);let o=0;for(let l=0,c=e.count;l<c;l++)In.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(In));if(t)for(let l=0,c=t.length;l<c;l++){let d=t[l],p=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)In.fromBufferAttribute(d,m),p&&(pa.fromBufferAttribute(e,m),In.add(pa)),o=Math.max(o,s.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=t.position,o=t.normal,l=t.uv,c=this.getAttribute("tangent");(c===void 0||c.count!==s.count)&&(c=new Nn(new Float32Array(4*s.count),4),this.setAttribute("tangent",c));let d=[],p=[],m=new Uint8Array(s.count);for(let X=0;X<s.count;X++)d[X]=new Q,p[X]=new Q;let v=new Q,_=new Q,b=new Q,y=new vt,x=new vt,C=new vt,S=new Q,g=new Q;function A(X,F,H){m[X]=m[F]=m[H]=1,v.fromBufferAttribute(s,X),_.fromBufferAttribute(s,F),b.fromBufferAttribute(s,H),y.fromBufferAttribute(l,X),x.fromBufferAttribute(l,F),C.fromBufferAttribute(l,H),_.sub(v),b.sub(v),x.sub(y),C.sub(y);let k=1/(x.x*C.y-C.x*x.y);isFinite(k)&&(S.copy(_).multiplyScalar(C.y).addScaledVector(b,-x.y).multiplyScalar(k),g.copy(b).multiplyScalar(x.x).addScaledVector(_,-C.x).multiplyScalar(k),d[X].add(S),d[F].add(S),d[H].add(S),p[X].add(g),p[F].add(g),p[H].add(g))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let X=0,F=L.length;X<F;++X){let H=L[X],k=H.start,q=H.count;for(let z=k,J=k+q;z<J;z+=3)A(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let R=new Q,D=new Q,N=new Q,M=new Q;function P(X){N.fromBufferAttribute(o,X),M.copy(N);let F=d[X];R.copy(F),R.sub(N.multiplyScalar(N.dot(F))).normalize(),D.crossVectors(M,F);let k=D.dot(p[X])<0?-1:1;c.setXYZW(X,R.x,R.y,R.z,k)}for(let X=0,F=s.count;X<F;++X)m[X]&&P(X);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==t.count)s=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let b=0,y=s.count;b<y;b++)s.setXYZ(b,0,0,0);let o=new Q,l=new Q,c=new Q,d=new Q,p=new Q,m=new Q,v=new Q,_=new Q;if(e)for(let b=0,y=e.count;b<y;b+=3){let x=e.getX(b+0),C=e.getX(b+1),S=e.getX(b+2);o.fromBufferAttribute(t,x),l.fromBufferAttribute(t,C),c.fromBufferAttribute(t,S),v.subVectors(c,l),_.subVectors(o,l),v.cross(_),d.fromBufferAttribute(s,x),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,S),d.add(v),p.add(v),m.add(v),s.setXYZ(x,d.x,d.y,d.z),s.setXYZ(C,p.x,p.y,p.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let b=0,y=t.count;b<y;b+=3)o.fromBufferAttribute(t,b+0),l.fromBufferAttribute(t,b+1),c.fromBufferAttribute(t,b+2),v.subVectors(c,l),_.subVectors(o,l),v.cross(_),s.setXYZ(b+0,v.x,v.y,v.z),s.setXYZ(b+1,v.x,v.y,v.z),s.setXYZ(b+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(d,p){let m=d.array,v=d.itemSize,_=d.normalized,b=new m.constructor(p.length*v),y=0,x=0;for(let C=0,S=p.length;C<S;C++){d.isInterleavedBufferAttribute?y=p[C]*d.data.stride+d.offset:y=p[C]*v;for(let g=0;g<v;g++)b[x++]=m[y++]}return new Nn(b,v,_)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,s=this.index.array,o=this.attributes;for(let d in o){let p=o[d],m=e(p,s);t.setAttribute(d,m)}let l=this.morphAttributes;for(let d in l){let p=[],m=l[d];for(let v=0,_=m.length;v<_;v++){let b=m[v],y=e(b,s);p.push(y)}t.morphAttributes[d]=p}t.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let d=0,p=c.length;d<p;d++){let m=c[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let p=this.parameters;for(let m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let s=this.attributes;for(let p in s){let m=s[p];e.data.attributes[p]=m.toJSON(e.data)}let o={},l=!1;for(let p in this.morphAttributes){let m=this.morphAttributes[p],v=[];for(let _=0,b=m.length;_<b;_++){let y=m[_];v.push(y.toJSON(e.data))}v.length>0&&(o[p]=v,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));let d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let s=e.index;s!==null&&this.setIndex(s.clone());let o=e.attributes;for(let m in o){let v=o[m];this.setAttribute(m,v.clone(t))}let l=e.morphAttributes;for(let m in l){let v=[],_=l[m];for(let b=0,y=_.length;b<y;b++)v.push(_[b].clone(t));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;let c=e.groups;for(let m=0,v=c.length;m<v;m++){let _=c[m];this.addGroup(_.start,_.count,_.materialIndex)}let d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());let p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gp=new Q,gw=new Q,vw=new tt,ar=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){let o=Gp.subVectors(s,t).cross(gw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,s=!0){let o=e.delta(Gp),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let c=-(e.start.dot(this.normal)+this.constant)/l;return s===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(o,c)}intersectsLine(e){let t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let s=t||vw.getNormalMatrix(e),o=this.coplanarPoint(Gp).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yw=0,Rs=class extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yw++}),this.uuid=eu(),this.name="",this.type="Material",this.blending=Pa,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sm,this.blendDst=om,this.blendEquation=vo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=P_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hc,this.stencilZFail=Hc,this.stencilZPass=Hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let s=e[t];if(s===void 0){Je(\`Material: parameter '\${t}' has value of undefined.\`);continue}let o=this[t];if(o===void 0){Je(\`Material: '\${t}' is not a property of THREE.\${this.type}.\`);continue}o&&o.isColor?o.set(s):o&&o.isVector2&&s&&s.isVector2||o&&o.isEuler&&s&&s.isEuler||o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){let c=[];for(let d in l){let p=l[d];delete p.metadata,c.push(p)}return c}if(t){let l=o(e.textures),c=o(e.images);l.length>0&&(s.textures=l),c.length>0&&(s.images=c)}return s}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new ar().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new vt().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,s=null;if(t!==null){let o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xr=new Q,Wp=new Q,wc=new Q,Tc=new Q,wa=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xr.copy(this.origin).addScaledVector(this.direction,t),Xr.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){Wp.copy(e).add(t).multiplyScalar(.5),wc.copy(t).sub(e).normalize(),Tc.copy(this.origin).sub(Wp);let l=e.distanceTo(t)*.5,c=-this.direction.dot(wc),d=Tc.dot(this.direction),p=-Tc.dot(wc),m=Tc.lengthSq(),v=Math.abs(1-c*c),_,b,y,x;if(v>0)if(_=c*p-d,b=c*d-p,x=l*v,_>=0)if(b>=-x)if(b<=x){let C=1/v;_*=C,b*=C,y=_*(_+c*b+2*d)+b*(c*_+b+2*p)+m}else b=l,_=Math.max(0,-(c*b+d)),y=-_*_+b*(b+2*p)+m;else b=-l,_=Math.max(0,-(c*b+d)),y=-_*_+b*(b+2*p)+m;else b<=-x?(_=Math.max(0,-(-c*l+d)),b=_>0?-l:Math.min(Math.max(-l,-p),l),y=-_*_+b*(b+2*p)+m):b<=x?(_=0,b=Math.min(Math.max(-l,-p),l),y=b*(b+2*p)+m):(_=Math.max(0,-(c*l+d)),b=_>0?l:Math.min(Math.max(-l,-p),l),y=-_*_+b*(b+2*p)+m);else b=c>0?-l:l,_=Math.max(0,-(c*b+d)),y=-_*_+b*(b+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(Wp).addScaledVector(wc,b),y}intersectSphere(e,t){if(e.radius<0)return null;Xr.subVectors(e.center,this.origin);let s=Xr.dot(this.direction),o=Xr.dot(Xr)-s*s,l=e.radius*e.radius;if(o>l)return null;let c=Math.sqrt(l-o),d=s-c,p=s+c;return p<0?null:d<0?this.at(p,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){let s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,c,d,p,m=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,b=this.origin;return m>=0?(s=(e.min.x-b.x)*m,o=(e.max.x-b.x)*m):(s=(e.max.x-b.x)*m,o=(e.min.x-b.x)*m),v>=0?(l=(e.min.y-b.y)*v,c=(e.max.y-b.y)*v):(l=(e.max.y-b.y)*v,c=(e.min.y-b.y)*v),s>c||l>o||((l>s||isNaN(s))&&(s=l),(c<o||isNaN(o))&&(o=c),_>=0?(d=(e.min.z-b.z)*_,p=(e.max.z-b.z)*_):(d=(e.max.z-b.z)*_,p=(e.min.z-b.z)*_),s>p||d>o)||((d>s||s!==s)&&(s=d),(p<o||o!==o)&&(o=p),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,Xr)!==null}intersectTriangle(e,t,s,o,l){let c=this.origin,d=this.direction,p=d.x,m=d.y,v=d.z,_=e.x-c.x,b=e.y-c.y,y=e.z-c.z,x=t.x-c.x,C=t.y-c.y,S=t.z-c.z,g=s.x-c.x,A=s.y-c.y,L=s.z-c.z,R=Math.abs(p),D=Math.abs(m),N=Math.abs(v),M,P,X,F,H,k,q,z,J,oe,U,re;if(R>=D&&R>=N?(X=p,k=_,J=x,re=g,p>=0?(M=m,P=v,F=b,H=y,q=C,z=S,oe=A,U=L):(M=v,P=m,F=y,H=b,q=S,z=C,oe=L,U=A)):D>=N?(X=m,k=b,J=C,re=A,m>=0?(M=v,P=p,F=y,H=_,q=S,z=x,oe=L,U=g):(M=p,P=v,F=_,H=y,q=x,z=S,oe=g,U=L)):(X=v,k=y,J=S,re=L,v>=0?(M=p,P=m,F=_,H=b,q=x,z=C,oe=g,U=A):(M=m,P=p,F=b,H=_,q=C,z=x,oe=A,U=g)),X===0)return null;let W=M/X,ne=P/X,le=1/X,me=F-W*k,ge=H-ne*k,K=q-W*J,ve=z-ne*J,Ie=oe-W*re,We=U-ne*re,Le=Ie*ve-We*K,Ke=me*We-ge*Ie,Tt=K*ge-ve*me;if(o){if(Le<0||Ke<0||Tt<0)return null}else if((Le<0||Ke<0||Tt<0)&&(Le>0||Ke>0||Tt>0))return null;let Ge=Le+Ke+Tt;if(Ge===0)return null;let ut=le*(Le*k+Ke*J+Tt*re);return(Ge>0?ut<0:ut>0)?null:this.at(ut/Ge,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nf=class extends Rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.combine=am,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$y=new Vt,oo=new wa,Ec=new Zr,Yy=new Q,Ac=new Q,Cc=new Q,Rc=new Q,Xp=new Q,Pc=new Q,jy=new Q,Ic=new Q,ti=class extends Pi{constructor(e=new Xn,t=new nf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){let o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){let d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){let s=this.geometry,o=s.attributes.position,l=s.morphAttributes.position,c=s.morphTargetsRelative;t.fromBufferAttribute(o,e);let d=this.morphTargetInfluences;if(l&&d){Pc.set(0,0,0);for(let p=0,m=l.length;p<m;p++){let v=d[p],_=l[p];v!==0&&(Xp.fromBufferAttribute(_,e),c?Pc.addScaledVector(Xp,v):Pc.addScaledVector(Xp.sub(t),v))}t.add(Pc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Ec.copy(s.boundingSphere),Ec.applyMatrix4(l),oo.copy(e.ray).recast(e.near),!(Ec.containsPoint(oo.origin)===!1&&(oo.intersectSphere(Ec,Yy)===null||oo.origin.distanceToSquared(Yy)>(e.far-e.near)**2))&&($y.copy(l).invert(),oo.copy(e.ray).applyMatrix4($y),!(s.boundingBox!==null&&oo.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,oo)))}_computeIntersections(e,t,s){let o,l=this.geometry,c=this.material,d=l.index,p=l.attributes.position,m=l.attributes.uv,v=l.attributes.uv1,_=l.attributes.normal,b=l.groups,y=l.drawRange;if(d!==null)if(Array.isArray(c))for(let x=0,C=b.length;x<C;x++){let S=b[x],g=c[S.materialIndex],A=Math.max(S.start,y.start),L=Math.min(d.count,Math.min(S.start+S.count,y.start+y.count));for(let R=A,D=L;R<D;R+=3){let N=d.getX(R),M=d.getX(R+1),P=d.getX(R+2);o=Nc(this,g,e,s,m,v,_,N,M,P),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{let x=Math.max(0,y.start),C=Math.min(d.count,y.start+y.count);for(let S=x,g=C;S<g;S+=3){let A=d.getX(S),L=d.getX(S+1),R=d.getX(S+2);o=Nc(this,c,e,s,m,v,_,A,L,R),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(p!==void 0)if(Array.isArray(c))for(let x=0,C=b.length;x<C;x++){let S=b[x],g=c[S.materialIndex],A=Math.max(S.start,y.start),L=Math.min(p.count,Math.min(S.start+S.count,y.start+y.count));for(let R=A,D=L;R<D;R+=3){let N=R,M=R+1,P=R+2;o=Nc(this,g,e,s,m,v,_,N,M,P),o&&(o.faceIndex=Math.floor(R/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{let x=Math.max(0,y.start),C=Math.min(p.count,y.start+y.count);for(let S=x,g=C;S<g;S+=3){let A=S,L=S+1,R=S+2;o=Nc(this,c,e,s,m,v,_,A,L,R),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}};function _w(r,e,t,s,o,l,c,d){let p;if(e.side===ui?p=s.intersectTriangle(c,l,o,!0,d):p=s.intersectTriangle(o,l,c,e.side===Ds,d),p===null)return null;Ic.copy(d),Ic.applyMatrix4(r.matrixWorld);let m=t.ray.origin.distanceTo(Ic);return m<t.near||m>t.far?null:{distance:m,point:Ic.clone(),object:r}}function Nc(r,e,t,s,o,l,c,d,p,m){r.getVertexPosition(d,Ac),r.getVertexPosition(p,Cc),r.getVertexPosition(m,Rc);let v=_w(r,e,t,s,Ac,Cc,Rc,jy);if(v){let _=new Q;As.getBarycoord(jy,Ac,Cc,Rc,_),o&&(v.uv=As.getInterpolatedAttribute(o,d,p,m,_,new vt)),l&&(v.uv1=As.getInterpolatedAttribute(l,d,p,m,_,new vt)),c&&(v.normal=As.getInterpolatedAttribute(c,d,p,m,_,new Q),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));let b={a:d,b:p,c:m,normal:new Q,materialIndex:0};As.getNormal(Ac,Cc,Rc,b.normal),v.face=b,v.barycoord=_}return v}var Dl=class extends Wn{constructor(e=null,t=1,s=1,o,l,c,d,p,m=Ln,v=Ln,_,b){super(null,c,d,p,m,v,o,l,_,b),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var co=class extends Nn{constructor(e,t,s,o=1){super(e,t,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ma=new Vt,Zy=new Vt,Lc=[],Jy=new Cr,bw=new Vt,Ml=new ti,wl=new Zr,kl=class extends ti{constructor(e,t,s){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new co(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<s;o++)this.setMatrixAt(o,bw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<t;s++)this.getMatrixAt(s,ma),Jy.copy(e.boundingBox).applyMatrix4(ma),this.boundingBox.union(Jy)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<t;s++)this.getMatrixAt(s,ma),wl.copy(e.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(wl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let s=t.morphTargetInfluences,o=this.morphTexture.source.data.data,l=s.length+1,c=e*l+1;for(let d=0;d<s.length;d++)s[d]=o[c+d]}raycast(e,t){let s=this.matrixWorld,o=this.count;if(Ml.geometry=this.geometry,Ml.material=this.material,Ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(s),e.ray.intersectsSphere(wl)!==!1))for(let l=0;l<o;l++){this.getMatrixAt(l,ma),Zy.multiplyMatrices(s,ma),Ml.matrixWorld=Zy,Ml.raycast(e,Lc);for(let c=0,d=Lc.length;c<d;c++){let p=Lc[c];p.instanceId=l,p.object=this,t.push(p)}Lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new co(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let s=t.morphTargetInfluences,o=s.length+1;this.morphTexture===null&&(this.morphTexture=new Dl(new Float32Array(o*this.count),o,this.count,La,Yi));let l=this.morphTexture.source.data.data,c=0;for(let m=0;m<s.length;m++)c+=s[m];let d=this.geometry.morphTargetsRelative?1:1-c,p=o*e;return l[p]=d,l.set(s,p+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ao=new Zr,Sw=new vt(.5,.5),Dc=new Q,fo=class{constructor(e=new ar,t=new ar,s=new ar,o=new ar,l=new ar,c=new ar){this.planes=[e,t,s,o,l,c]}set(e,t,s,o,l,c){let d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(s),d[3].copy(o),d[4].copy(l),d[5].copy(c),this}copy(e){let t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Xi,s=!1){let o=this.planes,l=e.elements,c=l[0],d=l[1],p=l[2],m=l[3],v=l[4],_=l[5],b=l[6],y=l[7],x=l[8],C=l[9],S=l[10],g=l[11],A=l[12],L=l[13],R=l[14],D=l[15];if(o[0].setComponents(m-c,y-v,g-x,D-A).normalize(),o[1].setComponents(m+c,y+v,g+x,D+A).normalize(),o[2].setComponents(m+d,y+_,g+C,D+L).normalize(),o[3].setComponents(m-d,y-_,g-C,D-L).normalize(),s)o[4].setComponents(p,b,S,R).normalize(),o[5].setComponents(m-p,y-b,g-S,D-R).normalize();else if(o[4].setComponents(m-p,y-b,g-S,D-R).normalize(),t===Xi)o[5].setComponents(m+p,y+b,g+S,D+R).normalize();else if(t===Rl)o[5].setComponents(p,b,S,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ao.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(e){ao.center.set(0,0,0);let t=Sw.distanceTo(e.center);return ao.radius=.7071067811865476+t,ao.applyMatrix4(e.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(e){let t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){let t=this.planes;for(let s=0;s<6;s++){let o=t[s];if(Dc.x=o.normal.x>0?e.max.x:e.min.x,Dc.y=o.normal.y>0?e.max.y:e.min.y,Dc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ky=new Vt,rf=class r{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,s=this._frustums;for(let o=0;o<t.length;o++){let l=t[o];Ky.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),s[o]===void 0&&(s[o]=new fo),s[o].setFromProjectionMatrix(Ky,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,s=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new fo),t[o].copy(s[o]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Ta=class extends Rs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sf=new Q,of=new Q,Qy=new Vt,Tl=new wa,kc=new Zr,qp=new Q,e_=new Q,Fl=class extends Pi{constructor(e=new Xn,t=new Ta){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,s=[0];for(let o=1,l=t.count;o<l;o++)sf.fromBufferAttribute(t,o-1),of.fromBufferAttribute(t,o),s[o]=s[o-1],s[o]+=sf.distanceTo(of);e.setAttribute("lineDistance",new wn(s,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let s=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,c=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),kc.copy(s.boundingSphere),kc.applyMatrix4(o),kc.radius+=l,e.ray.intersectsSphere(kc)===!1)return;Qy.copy(o).invert(),Tl.copy(e.ray).applyMatrix4(Qy);let d=l/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=this.isLineSegments?2:1,v=s.index,b=s.attributes.position;if(v!==null){let y=Math.max(0,c.start),x=Math.min(v.count,c.start+c.count);for(let C=y,S=x-1;C<S;C+=m){let g=v.getX(C),A=v.getX(C+1),L=Fc(this,e,Tl,p,g,A,C);L&&t.push(L)}if(this.isLineLoop){let C=v.getX(x-1),S=v.getX(y),g=Fc(this,e,Tl,p,C,S,x-1);g&&t.push(g)}}else{let y=Math.max(0,c.start),x=Math.min(b.count,c.start+c.count);for(let C=y,S=x-1;C<S;C+=m){let g=Fc(this,e,Tl,p,C,C+1,C);g&&t.push(g)}if(this.isLineLoop){let C=Fc(this,e,Tl,p,x-1,y,x-1);C&&t.push(C)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){let o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){let d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}};function Fc(r,e,t,s,o,l,c){let d=r.geometry.attributes.position;if(sf.fromBufferAttribute(d,o),of.fromBufferAttribute(d,l),t.distanceSqToSegment(sf,of,qp,e_)>s)return;qp.applyMatrix4(r.matrixWorld);let m=e.ray.origin.distanceTo(qp);if(!(m<e.near||m>e.far))return{distance:m,point:e_.clone().applyMatrix4(r.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:r}}var Ul=class extends Wn{constructor(e=[],t=yo,s,o,l,c,d,p,m,v){super(e,t,s,o,l,c,d,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ol=class extends Wn{constructor(e,t,s,o,l,c,d,p,m){super(e,t,s,o,l,c,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jr=class extends Wn{constructor(e,t,s=lr,o,l,c,d=Ln,p=Ln,m,v=Yr,_=1){if(v!==Yr&&v!==Qr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let b={width:e,height:t,depth:_};super(b,o,l,c,d,p,v,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zl=class extends Jr{constructor(e,t=lr,s=yo,o,l,c=Ln,d=Ln,p,m=Yr){let v={width:e,height:e,depth:1},_=[v,v,v,v,v,v];super(e,e,t,s,o,l,c,d,p,m),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Bl=class extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ea=class r extends Xn{constructor(e=1,t=1,s=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:c};let d=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);let p=[],m=[],v=[],_=[],b=0,y=0;x("z","y","x",-1,-1,s,t,e,c,l,0),x("z","y","x",1,-1,s,t,-e,c,l,1),x("x","z","y",1,1,e,s,t,o,c,2),x("x","z","y",1,-1,e,s,-t,o,c,3),x("x","y","z",1,-1,e,t,s,o,l,4),x("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(p),this.setAttribute("position",new wn(m,3)),this.setAttribute("normal",new wn(v,3)),this.setAttribute("uv",new wn(_,2));function x(C,S,g,A,L,R,D,N,M,P,X){let F=R/M,H=D/P,k=R/2,q=D/2,z=N/2,J=M+1,oe=P+1,U=0,re=0,W=new Q;for(let ne=0;ne<oe;ne++){let le=ne*H-q;for(let me=0;me<J;me++){let ge=me*F-k;W[C]=ge*A,W[S]=le*L,W[g]=z,m.push(W.x,W.y,W.z),W[C]=0,W[S]=0,W[g]=N>0?1:-1,v.push(W.x,W.y,W.z),_.push(me/M),_.push(1-ne/P),U+=1}}for(let ne=0;ne<P;ne++)for(let le=0;le<M;le++){let me=b+le+J*ne,ge=b+le+J*(ne+1),K=b+(le+1)+J*(ne+1),ve=b+(le+1)+J*ne;p.push(me,ge,ve),p.push(ge,K,ve),re+=6}d.addGroup(y,re,X),y+=re,b+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ho=class r extends Xn{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};let l=e/2,c=t/2,d=Math.floor(s),p=Math.floor(o),m=d+1,v=p+1,_=e/d,b=t/p,y=[],x=[],C=[],S=[];for(let g=0;g<v;g++){let A=g*b-c;for(let L=0;L<m;L++){let R=L*_-l;x.push(R,-A,0),C.push(0,0,1),S.push(L/d),S.push(1-g/p)}}for(let g=0;g<p;g++)for(let A=0;A<d;A++){let L=A+m*g,R=A+m*(g+1),D=A+1+m*(g+1),N=A+1+m*g;y.push(L,R,N),y.push(R,D,N)}this.setIndex(y),this.setAttribute("position",new wn(x,3)),this.setAttribute("normal",new wn(C,3)),this.setAttribute("uv",new wn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Hl=class r extends Xn{constructor(e=.5,t=1,s=32,o=1,l=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:s,phiSegments:o,thetaStart:l,thetaLength:c},s=Math.max(3,s),o=Math.max(1,o);let d=[],p=[],m=[],v=[],_=e,b=(t-e)/o,y=new Q,x=new vt;for(let C=0;C<=o;C++){for(let S=0;S<=s;S++){let g=l+S/s*c;y.x=_*Math.cos(g),y.y=_*Math.sin(g),p.push(y.x,y.y,y.z),m.push(0,0,1),x.x=(y.x/t+1)/2,x.y=(y.y/t+1)/2,v.push(x.x,x.y)}_+=b}for(let C=0;C<o;C++){let S=C*(s+1);for(let g=0;g<s;g++){let A=g+S,L=A,R=A+s+1,D=A+s+2,N=A+1;d.push(L,R,N),d.push(R,D,N)}}this.setIndex(d),this.setAttribute("position",new wn(p,3)),this.setAttribute("normal",new wn(m,3)),this.setAttribute("uv",new wn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Vl=class r extends Xn{constructor(e=1,t=32,s=16,o=0,l=Math.PI*2,c=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:o,phiLength:l,thetaStart:c,thetaLength:d},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));let p=Math.min(c+d,Math.PI),m=0,v=[],_=new Q,b=new Q,y=[],x=[],C=[],S=[];for(let g=0;g<=s;g++){let A=[],L=g/s,R=c+L*d,D=e*Math.cos(R),N=Math.sqrt(e*e-D*D),M=0;g===0&&c===0?M=.5/t:g===s&&p===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let X=P/t,F=o+X*l;_.x=-N*Math.cos(F),_.y=D,_.z=N*Math.sin(F),x.push(_.x,_.y,_.z),b.copy(_).normalize(),C.push(b.x,b.y,b.z),S.push(X+M,1-L),A.push(m++)}v.push(A)}for(let g=0;g<s;g++)for(let A=0;A<t;A++){let L=v[g][A+1],R=v[g][A],D=v[g+1][A],N=v[g+1][A+1];(g!==0||c>0)&&y.push(L,R,N),(g!==s-1||p<Math.PI)&&y.push(R,D,N)}this.setIndex(y),this.setAttribute("position",new wn(x,3)),this.setAttribute("normal",new wn(C,3)),this.setAttribute("uv",new wn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function bo(r){let e={};for(let t in r){e[t]={};for(let s in r[t]){let o=r[t][s];if(t_(o))o.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone();else if(Array.isArray(o))if(t_(o[0])){let l=[];for(let c=0,d=o.length;c<d;c++)l[c]=o[c].clone();e[t][s]=l}else e[t][s]=o.slice();else e[t][s]=o}}return e}function ii(r){let e={};for(let t=0;t<r.length;t++){let s=bo(r[t]);for(let o in s)e[o]=s[o]}return e}function t_(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function xw(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Cm(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var G_={clone:bo,merge:ii},Mw=\`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}\`,ww=\`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}\`,ni=class extends Rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mw,this.fragmentShader=ww,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bo(e.uniforms),this.uniformsGroups=xw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let o in this.uniforms){let c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let s={};for(let o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let s in e.uniforms){let o=e.uniforms[s];switch(this.uniforms[s]={},o.type){case"t":this.uniforms[s].value=t[o.value]||null;break;case"c":this.uniforms[s].value=new xt().setHex(o.value);break;case"v2":this.uniforms[s].value=new vt().fromArray(o.value);break;case"v3":this.uniforms[s].value=new Q().fromArray(o.value);break;case"v4":this.uniforms[s].value=new on().fromArray(o.value);break;case"m3":this.uniforms[s].value=new tt().fromArray(o.value);break;case"m4":this.uniforms[s].value=new Vt().fromArray(o.value);break;default:this.uniforms[s].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},af=class extends ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var lf=class extends Rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=C_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uf=class extends Rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ga(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Uc(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Ps=class{constructor(e,t,s,o){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new t.constructor(s),this.sampleValues=t,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,s=this._cachedIndex,o=t[s],l=t[s-1];e:{t:{let c;n:{i:if(!(e<o)){for(let d=s+2;;){if(o===void 0){if(e<l)break i;return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===d)break;if(l=o,o=t[++s],e<o)break t}c=t.length;break n}if(!(e>=l)){let d=t[1];e<d&&(s=2,l=d);for(let p=s-2;;){if(l===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===p)break;if(o=l,l=t[--s-1],e>=l)break t}c=s,s=0;break n}break e}for(;s<c;){let d=s+c>>>1;e<t[d]?c=d:s=d+1}if(o=t[s],l=t[s-1],l===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,l,o)}return this.interpolate_(s,l,e,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o;for(let c=0;c!==o;++c)t[c]=s[l+c];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cf=class extends Ps{constructor(e,t,s,o){super(e,t,s,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yp,endingEnd:Yp}}intervalChanged_(e,t,s){let o=this.parameterPositions,l=e-2,c=e+1,d=o[l],p=o[c];if(d===void 0)switch(this.getSettings_().endingStart){case jp:l=e,d=2*t-s;break;case Zp:l=o.length-2,d=t+o[l]-o[l+1];break;default:l=e,d=s}if(p===void 0)switch(this.getSettings_().endingEnd){case jp:c=e,p=2*s-t;break;case Zp:c=1,p=s+o[1]-o[0];break;default:c=e-1,p=t}let m=(s-t)*.5,v=this.valueSize;this._weightPrev=m/(t-d),this._weightNext=m/(p-s),this._offsetPrev=l*v,this._offsetNext=c*v}interpolate_(e,t,s,o){let l=this.resultBuffer,c=this.sampleValues,d=this.valueSize,p=e*d,m=p-d,v=this._offsetPrev,_=this._offsetNext,b=this._weightPrev,y=this._weightNext,x=(s-t)/(o-t),C=x*x,S=C*x,g=-b*S+2*b*C-b*x,A=(1+b)*S+(-1.5-2*b)*C+(-.5+b)*x+1,L=(-1-y)*S+(1.5+y)*C+.5*x,R=y*S-y*C;for(let D=0;D!==d;++D)l[D]=g*c[v+D]+A*c[m+D]+L*c[p+D]+R*c[_+D];return l}},ff=class extends Ps{constructor(e,t,s,o){super(e,t,s,o)}interpolate_(e,t,s,o){let l=this.resultBuffer,c=this.sampleValues,d=this.valueSize,p=e*d,m=p-d,v=(s-t)/(o-t),_=1-v;for(let b=0;b!==d;++b)l[b]=c[m+b]*_+c[p+b]*v;return l}},df=class extends Ps{constructor(e,t,s,o){super(e,t,s,o)}interpolate_(e){return this.copySampleValue_(e-1)}},hf=class extends Ps{interpolate_(e,t,s,o){let l=this.resultBuffer,c=this.sampleValues,d=this.valueSize,p=e*d,m=p-d,v=this.inTangents,_=this.outTangents;if(!v||!_){let x=(s-t)/(o-t),C=1-x;for(let S=0;S!==d;++S)l[S]=c[m+S]*C+c[p+S]*x;return l}let b=d*2,y=e-1;for(let x=0;x!==d;++x){let C=c[m+x],S=c[p+x],g=y*b+x*2,A=_[g],L=_[g+1],R=e*b+x*2,D=v[R],N=v[R+1],M=Ew(s,t,A,D,o);l[x]=W_(M,C,L,N,S)}return l}};function W_(r,e,t,s,o){let l=1-r;return l*l*l*e+3*l*l*r*t+3*l*r*r*s+r*r*r*o}function Tw(r,e,t,s,o){let l=1-r;return 3*l*l*(t-e)+6*l*r*(s-t)+3*r*r*(o-s)}function Ew(r,e,t,s,o){let l=(r-e)/(o-e);for(let c=0;c<8;c++){let d=W_(l,e,t,s,o)-r;if(Math.abs(d)<1e-10)break;let p=Tw(l,e,t,s,o);if(Math.abs(p)<1e-10)break;l=Math.max(0,Math.min(1,l-d/p))}return l}var Ii=class{constructor(e,t,s,o){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ga(t,this.TimeBufferType),this.values=ga(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,s;if(t.toJSON!==this.toJSON)s=t.toJSON(e);else{s={name:e.name,times:ga(e.times,Array),values:ga(e.values,Array)};let o=e.getInterpolation();o!==e.DefaultInterpolation&&(s.interpolation=o),Uc(e.settings)&&(s.settings={inTangents:ga(e.settings.inTangents,Array),outTangents:ga(e.settings.outTangents,Array)})}return s.type=e.ValueTypeName,s}InterpolantFactoryMethodDiscrete(e){return new df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ff(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Al:t=this.InterpolantFactoryMethodDiscrete;break;case Jc:t=this.InterpolantFactoryMethodLinear;break;case Bc:t=this.InterpolantFactoryMethodSmooth;break;case $p:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return Je("KeyframeTrack:",s),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Al;case this.InterpolantFactoryMethodLinear:return Jc;case this.InterpolantFactoryMethodSmooth:return Bc;case this.InterpolantFactoryMethodBezier:return $p}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let s=0,o=t.length;s!==o;++s)t[s]+=e;Uc(this.settings)&&(n_(this.settings.inTangents,e),n_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let s=0,o=t.length;s!==o;++s)t[s]*=e;Uc(this.settings)&&(i_(this.settings.inTangents,e),i_(this.settings.outTangents,e))}return this}trim(e,t){let s=this.times,o=s.length,l=0,c=o-1;for(;l!==o&&s[l]<e;)++l;for(;c!==-1&&s[c]>t;)--c;if(++c,l!==0||c!==o){l>=c&&(c=Math.max(c,1),l=c-1);let d=this.getValueSize();this.times=s.slice(l,c),this.values=this.values.slice(l*d,c*d)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let s=this.times,o=this.values,l=s.length;l===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let c=null;for(let d=0;d!==l;d++){let p=s[d];if(typeof p=="number"&&isNaN(p)){et("KeyframeTrack: Time is not a valid number.",this,d,p),e=!1;break}if(c!==null&&c>p){et("KeyframeTrack: Out of order keys.",this,d,p,c),e=!1;break}c=p}if(o!==void 0&&QM(o))for(let d=0,p=o.length;d!==p;++d){let m=o[d];if(isNaN(m)){et("KeyframeTrack: Value is not a valid number.",this,d,m),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===Bc,l=e.length-1,c=1;for(let d=1;d<l;++d){let p=!1,m=e[d],v=e[d+1];if(m!==v&&(d!==1||m!==e[0]))if(o)p=!0;else{let _=d*s,b=_-s,y=_+s;for(let x=0;x!==s;++x){let C=t[_+x];if(C!==t[b+x]||C!==t[y+x]){p=!0;break}}}if(p){if(d!==c){e[c]=e[d];let _=d*s,b=c*s;for(let y=0;y!==s;++y)t[b+y]=t[_+y]}++c}}if(l>0){e[c]=e[l];for(let d=l*s,p=c*s,m=0;m!==s;++m)t[p+m]=t[d+m];++c}return c!==e.length?(this.times=e.slice(0,c),this.values=t.slice(0,c*s)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),s=this.constructor,o=new s(this.name,e,t);return o.createInterpolant=this.createInterpolant,Uc(this.settings)&&(o.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),o}};function n_(r,e){for(let t=0,s=r.length;t!==s;t+=2)r[t]+=e}function i_(r,e){for(let t=0,s=r.length;t!==s;t+=2)r[t]*=e}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Jc;var Is=class extends Ii{constructor(e,t,s){super(e,t,s)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Al;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends Ii{constructor(e,t,s,o){super(e,t,s,o)}};pf.prototype.ValueTypeName="color";var mf=class extends Ii{constructor(e,t,s,o){super(e,t,s,o)}};mf.prototype.ValueTypeName="number";var gf=class extends Ps{constructor(e,t,s,o){super(e,t,s,o)}interpolate_(e,t,s,o){let l=this.resultBuffer,c=this.sampleValues,d=this.valueSize,p=(s-t)/(o-t),m=e*d;for(let v=m+d;m!==v;m+=4)Ar.slerpFlat(l,0,c,m-d,c,m,p);return l}},Gl=class extends Ii{constructor(e,t,s,o){super(e,t,s,o)}InterpolantFactoryMethodLinear(e){return new gf(this.times,this.values,this.getValueSize(),e)}};Gl.prototype.ValueTypeName="quaternion";Gl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends Ii{constructor(e,t,s){super(e,t,s)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Al;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends Ii{constructor(e,t,s,o){super(e,t,s,o)}};vf.prototype.ValueTypeName="vector";var yf=class{constructor(e,t,s){let o=this,l=!1,c=0,d=0,p,m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=s,this._abortController=null,this.itemStart=function(v){d++,l===!1&&o.onStart!==void 0&&o.onStart(v,c,d),l=!0},this.itemEnd=function(v){c++,o.onProgress!==void 0&&o.onProgress(v,c,d),c===d&&(l=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(v){o.onError!==void 0&&o.onError(v)},this.resolveURL=function(v){return v=v.normalize("NFC"),p?p(v):v},this.setURLModifier=function(v){return p=v,this},this.addHandler=function(v,_){return m.push(v,_),this},this.removeHandler=function(v){let _=m.indexOf(v);return _!==-1&&m.splice(_,2),this},this.getHandler=function(v){for(let _=0,b=m.length;_<b;_+=2){let y=m[_],x=m[_+1];if(y.global&&(y.lastIndex=0),y.test(v))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},X_=new yf,_f=class{constructor(e){this.manager=e!==void 0?e:X_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let s=this;return new Promise(function(o,l){s.load(e,o,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_f.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oc=new Q,zc=new Ar,wr=new Q,po=class extends Pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oc,zc,wr),wr.x===1&&wr.y===1&&wr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,zc,wr.set(1,1,1)).invert()}updateWorldMatrix(e,t,s=!1){super.updateWorldMatrix(e,t,s),this.matrixWorld.decompose(Oc,zc,wr),wr.x===1&&wr.y===1&&wr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,zc,wr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Es=new Q,r_=new vt,s_=new vt,ai=class extends po{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kc*2*Math.atan(Math.tan(Tp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,r_,s_),t.subVectors(s_,r_)}setViewOffset(e,t,s,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tp*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o,c=this.view;if(this.view!==null&&this.view.enabled){let p=c.fullWidth,m=c.fullHeight;l+=c.offsetX*o/p,t-=c.offsetY*s/m,o*=c.width/p,s*=c.height/m}let d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Aa=class extends po{constructor(e=-1,t=1,s=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,l=s-e,c=s+e,d=o+t,p=o-t;if(this.view!==null&&this.view.enabled){let m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,c=l+m*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(l,c,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var va=-90,ya=1,Ca=class extends Pi{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new ai(va,ya,e,t);o.layers=this.layers,this.add(o);let l=new ai(va,ya,e,t);l.layers=this.layers,this.add(l);let c=new ai(va,ya,e,t);c.layers=this.layers,this.add(c);let d=new ai(va,ya,e,t);d.layers=this.layers,this.add(d);let p=new ai(va,ya,e,t);p.layers=this.layers,this.add(p);let m=new ai(va,ya,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[s,o,l,c,d,p]=t;for(let m of t)this.remove(m);if(e===Xi)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Rl)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[l,c,d,p,m,v]=this.children,_=e.getRenderTarget(),b=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let C=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(s,0,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(s,1,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(s,2,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(s,3,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(s,4,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),s.texture.mipmapsAutoUpdate=C,e.setRenderTarget(s,5,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,v),e.setRenderTarget(_,b,y),e.xr.enabled=x,s.texture.needsPMREMUpdate=!0}},bf=class extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Rm="\\\\[\\\\]\\\\.:\\\\/",Aw=new RegExp("["+Rm+"]","g"),Pm="[^"+Rm+"]",Cw="[^"+Rm.replace("\\\\.","")+"]",Rw=/((?:WC+[\\/:])*)/.source.replace("WC",Pm),Pw=/(WCOD+)?/.source.replace("WCOD",Cw),Iw=/(?:\\.(WC+)(?:\\[(.+)\\])?)?/.source.replace("WC",Pm),Nw=/\\.(WC+)(?:\\[(.+)\\])?/.source.replace("WC",Pm),Lw=new RegExp("^"+Rw+Pw+Iw+Nw+"$"),Dw=["material","materials","bones","map"],Jp=class{constructor(e,t,s){let o=s||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,o)}getValue(e,t){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];o!==void 0&&o.getValue(e,t)}setValue(e,t){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,l=s.length;o!==l;++o)s[o].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].unbind()}},Yt=class r{constructor(e,t,s){this.path=t,this.parsedPath=s||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,s){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,s):new r(e,t,s)}static sanitizeNodeName(e){return e.replace(/\\s/g,"_").replace(Aw,"")}static parseTrackName(e){let t=Lw.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let s={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let l=s.nodeName.substring(o+1);Dw.indexOf(l)!==-1&&(s.nodeName=s.nodeName.substring(0,o),s.objectName=l)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return s}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let s=e.skeleton.getBoneByName(t);if(s!==void 0)return s}if(e.children){let s=function(l){for(let c=0;c<l.length;c++){let d=l[c];if(d.name===t||d.uuid===t)return d;let p=s(d.children);if(p)return p}return null},o=s(e.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let s=this.resolvedProperty;for(let o=0,l=s.length;o!==l;++o)e[t++]=s[o]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let s=this.resolvedProperty;for(let o=0,l=s.length;o!==l;++o)s[o]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let s=this.resolvedProperty;for(let o=0,l=s.length;o!==l;++o)s[o]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let s=this.resolvedProperty;for(let o=0,l=s.length;o!==l;++o)s[o]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,s=t.objectName,o=t.propertyName,l=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let m=t.objectIndex;switch(s){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let v=0;v<e.length;v++)if(e[v].name===m){m=v;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[s]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[s]}if(m!==void 0){if(e[m]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[m]}}let c=e[o];if(c===void 0){let m=t.nodeName;et("PropertyBinding: Trying to update property for track: "+m+"."+o+" but it wasn't found.",e);return}let d=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?d=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(d=this.Versioning.MatrixWorldNeedsUpdate);let p=this.BindingType.Direct;if(l!==void 0){if(o==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[l]!==void 0&&(l=e.morphTargetDictionary[l])}p=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=l}else c.fromArray!==void 0&&c.toArray!==void 0?(p=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(p=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=o;this.getValue=this.GetterByBindingType[p],this.setValue=this.SetterByBindingTypeAndVersioning[p][d]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Jp;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p3=new Float32Array(1);var o_=new Vt,Wl=class{constructor(e,t,s=0,o=1/0){this.ray=new wa(e,t),this.near=s,this.far=o,this.camera=null,this.layers=new jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return o_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(o_),this}intersectObject(e,t=!0,s=[]){return Kp(e,this,s,t),s.sort(a_),s}intersectObjects(e,t=!0,s=[]){for(let o=0,l=e.length;o<l;o++)Kp(e[o],this,s,t);return s.sort(a_),s}};function a_(r,e){return r.distance-e.distance}function Kp(r,e,t,s){let o=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(o=!1),o===!0&&s===!0){let l=r.children;for(let c=0,d=l.length;c<d;c++)Kp(l[c],e,t,!0)}}var Xl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Je("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Fm=class Fm{constructor(e,t,s,o){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,s,o)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let s=0;s<4;s++)this.elements[s]=e[s+t];return this}set(e,t,s,o){let l=this.elements;return l[0]=e,l[2]=t,l[1]=s,l[3]=o,this}};Fm.prototype.isMatrix2=!0;var Qp=Fm;function Im(r,e,t,s){let o=kw(s);switch(t){case _m:return r*e;case La:return r*e/o.components*o.byteLength;case If:return r*e/o.components*o.byteLength;case ks:return r*e*2/o.components*o.byteLength;case Nf:return r*e*2/o.components*o.byteLength;case bm:return r*e*3/o.components*o.byteLength;case Ni:return r*e*4/o.components*o.byteLength;case Lf:return r*e*4/o.components*o.byteLength;case Yl:case jl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Zl:case Jl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case kf:case Uf:return Math.max(r,16)*Math.max(e,8)/4;case Df:case Ff:return Math.max(r,8)*Math.max(e,8)/2;case Of:case zf:case Hf:case Vf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Bf:case Kl:case Gf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Wf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Xf:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case qf:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case $f:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Yf:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case jf:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Zf:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Jf:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Kf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Qf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ed:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case td:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case nd:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case id:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case rd:case sd:case od:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ad:case ld:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ql:case ud:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(\`Unable to determine texture byte length for \${t} format.\`)}function kw(r){switch(r){case ci:case mm:return{byteLength:1,components:1};case Na:case gm:case ur:return{byteLength:2,components:1};case Rf:case Pf:return{byteLength:2,components:4};case lr:case Cf:case Yi:return{byteLength:4,components:1};case vm:case ym:return{byteLength:4,components:3}}throw new Error(\`THREE.TextureUtils: Unknown texture type \${r}.\`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function hb(){let r=null,e=!1,t=null,s=null;function o(l,c){s=r.requestAnimationFrame(o),t(l,c)}return{start:function(){e!==!0&&t!==null&&r!==null&&(s=r.requestAnimationFrame(o),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function Uw(r){let e=new WeakMap;function t(d,p){let m=d.array,v=d.usage,_=m.byteLength,b=r.createBuffer();r.bindBuffer(p,b),r.bufferData(p,m,v),d.onUploadCallback();let y;if(m instanceof Float32Array)y=r.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=r.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?y=r.HALF_FLOAT:y=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=r.SHORT;else if(m instanceof Uint32Array)y=r.UNSIGNED_INT;else if(m instanceof Int32Array)y=r.INT;else if(m instanceof Int8Array)y=r.BYTE;else if(m instanceof Uint8Array)y=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:b,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:_}}function s(d,p,m){let v=p.array,_=p.updateRanges;if(r.bindBuffer(m,d),_.length===0)r.bufferSubData(m,0,v);else{_.sort((y,x)=>y.start-x.start);let b=0;for(let y=1;y<_.length;y++){let x=_[b],C=_[y];C.start<=x.start+x.count+1?x.count=Math.max(x.count,C.start+C.count-x.start):(++b,_[b]=C)}_.length=b+1;for(let y=0,x=_.length;y<x;y++){let C=_[y];r.bufferSubData(m,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);let p=e.get(d);p&&(r.deleteBuffer(p.buffer),e.delete(d))}function c(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){let v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}let m=e.get(d);if(m===void 0)e.set(d,t(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:o,remove:l,update:c}}var Ow=\`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif\`,zw=\`#ifdef USE_ALPHAHASH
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
#endif\`,Bw=\`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif\`,Hw=\`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif\`,Vw=\`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif\`,Gw=\`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif\`,Ww=\`#ifdef USE_AOMAP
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
#endif\`,Xw=\`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif\`,qw=\`#ifdef USE_BATCHING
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
#endif\`,$w=\`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif\`,Yw=\`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif\`,jw=\`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif\`,Zw=\`float G_BlinnPhong_Implicit( ) {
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
} // validated\`,Jw=\`#ifdef USE_IRIDESCENCE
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
#endif\`,Kw=\`#ifdef USE_BUMPMAP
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
#endif\`,Qw=\`#if NUM_CLIPPING_PLANES > 0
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
#endif\`,eT=\`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif\`,tT=\`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif\`,nT=\`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif\`,iT=\`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif\`,rT=\`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif\`,sT=\`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif\`,oT=\`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif\`,aT=\`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated\`,lT=\`vec3 transformedNormal = objectNormal;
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
#endif\`,uT=\`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif\`,cT=\`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif\`,fT=\`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif\`,dT=\`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif\`,hT="gl_FragColor = linearToOutputTexel( gl_FragColor );",pT=\`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}\`,mT=\`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif\`,gT=\`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif\`,vT=\`#ifdef USE_ENVMAP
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
#endif\`,yT=\`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif\`,_T=\`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif\`,bT=\`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif\`,ST=\`#ifdef USE_FOG
	varying float vFogDepth;
#endif\`,xT=\`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif\`,MT=\`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif\`,wT=\`#ifdef USE_GRADIENTMAP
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
}\`,TT=\`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif\`,ET=\`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;\`,AT=\`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert\`,CT=\`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>\`,RT=\`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif\`,PT=\`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;\`,IT=\`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon\`,NT=\`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;\`,LT=\`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong\`,DT=\`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif\`,kT=\`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}\`,FT=\`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif\`,UT=\`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif\`,OT=\`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif\`,zT=\`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif\`,BT=\`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif\`,HT=\`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif\`,VT=\`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif\`,GT=\`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif\`,WT=\`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif\`,XT=\`#ifdef USE_MAP
	uniform sampler2D map;
#endif\`,qT=\`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif\`,$T=\`#if defined( USE_POINTS_UV )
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
#endif\`,YT=\`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif\`,jT=\`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif\`,ZT=\`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif\`,JT=\`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif\`,KT=\`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif\`,QT=\`#ifdef USE_MORPHTARGETS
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
#endif\`,eE=\`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif\`,tE=\`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;\`,nE=\`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif\`,iE=\`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif\`,rE=\`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif\`,sE=\`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif\`,oE=\`#ifdef USE_NORMALMAP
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
#endif\`,aE=\`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif\`,lE=\`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif\`,uE=\`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif\`,cE=\`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif\`,fE=\`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );\`,dE=\`vec3 packNormalToRGB( const in vec3 normal ) {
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
}\`,hE=\`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif\`,pE=\`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;\`,mE=\`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif\`,gE=\`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif\`,vE=\`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif\`,yE=\`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif\`,_E=\`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif\`,bE=\`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif\`,SE=\`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif\`,xE=\`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}\`,ME=\`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif\`,wE=\`#ifdef USE_SKINNING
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
#endif\`,TE=\`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif\`,EE=\`#ifdef USE_SKINNING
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
#endif\`,AE=\`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif\`,CE=\`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif\`,RE=\`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif\`,PE=\`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }\`,IE=\`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif\`,NE=\`#ifdef USE_TRANSMISSION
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
#endif\`,LE=\`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif\`,DE=\`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif\`,kE=\`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif\`,FE=\`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif\`,UE=\`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}\`,OE=\`uniform sampler2D t2D;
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
}\`,zE=\`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}\`,BE=\`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}\`,HE=\`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}\`,VE=\`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}\`,GE=\`#include <common>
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
}\`,WE=\`#if DEPTH_PACKING == 3200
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
}\`,XE=\`#define DISTANCE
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
}\`,qE=\`#define DISTANCE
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
void main() {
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
}\`,$E=\`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}\`,YE=\`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}\`,jE=\`uniform float scale;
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
}\`,ZE=\`uniform vec3 diffuse;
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
}\`,JE=\`#include <common>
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
}\`,KE=\`uniform vec3 diffuse;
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
}\`,QE=\`#define LAMBERT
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
}\`,eA=\`#define LAMBERT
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
}\`,tA=\`#define MATCAP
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
}\`,nA=\`#define MATCAP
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
}\`,iA=\`#define NORMAL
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
}\`,rA=\`#define NORMAL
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
}\`,sA=\`#define PHONG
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
}\`,oA=\`#define PHONG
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
}\`,aA=\`#define STANDARD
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
}\`,lA=\`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}\`,uA=\`#define TOON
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
}\`,cA=\`#define TOON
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
}\`,fA=\`uniform float size;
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
}\`,dA=\`uniform vec3 diffuse;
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
}\`,hA=\`#include <common>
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
}\`,pA=\`uniform vec3 color;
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
}\`,mA=\`uniform float rotation;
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
}\`,gA=\`uniform vec3 diffuse;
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
}\`,ft={alphahash_fragment:Ow,alphahash_pars_fragment:zw,alphamap_fragment:Bw,alphamap_pars_fragment:Hw,alphatest_fragment:Vw,alphatest_pars_fragment:Gw,aomap_fragment:Ww,aomap_pars_fragment:Xw,batching_pars_vertex:qw,batching_vertex:$w,begin_vertex:Yw,beginnormal_vertex:jw,bsdfs:Zw,iridescence_fragment:Jw,bumpmap_pars_fragment:Kw,clipping_planes_fragment:Qw,clipping_planes_pars_fragment:eT,clipping_planes_pars_vertex:tT,clipping_planes_vertex:nT,color_fragment:iT,color_pars_fragment:rT,color_pars_vertex:sT,color_vertex:oT,common:aT,defaultnormal_vertex:lT,displacementmap_pars_vertex:uT,displacementmap_vertex:cT,emissivemap_fragment:fT,emissivemap_pars_fragment:dT,colorspace_fragment:hT,colorspace_pars_fragment:pT,envmap_fragment:mT,envmap_common_pars_fragment:gT,envmap_pars_fragment:vT,envmap_pars_vertex:yT,envmap_physical_pars_fragment:RT,envmap_vertex:_T,fog_vertex:bT,fog_pars_vertex:ST,fog_fragment:xT,fog_pars_fragment:MT,gradientmap_pars_fragment:wT,lightmap_pars_fragment:TT,lights_lambert_fragment:ET,lights_lambert_pars_fragment:AT,lights_pars_begin:CT,lights_toon_fragment:PT,lights_toon_pars_fragment:IT,lights_phong_fragment:NT,lights_phong_pars_fragment:LT,lights_physical_fragment:DT,lights_physical_pars_fragment:kT,lights_fragment_begin:FT,lights_fragment_maps:UT,lights_fragment_end:OT,lightprobes_pars_fragment:zT,logdepthbuf_fragment:BT,logdepthbuf_pars_fragment:HT,logdepthbuf_pars_vertex:VT,logdepthbuf_vertex:GT,map_fragment:WT,map_pars_fragment:XT,map_particle_fragment:qT,map_particle_pars_fragment:$T,metalnessmap_fragment:YT,metalnessmap_pars_fragment:jT,morphinstance_vertex:ZT,morphcolor_vertex:JT,morphnormal_vertex:KT,morphtarget_pars_vertex:QT,morphtarget_vertex:eE,normal_fragment_begin:tE,normal_fragment_maps:nE,normal_pars_fragment:iE,normal_pars_vertex:rE,normal_vertex:sE,normalmap_pars_fragment:oE,clearcoat_normal_fragment_begin:aE,clearcoat_normal_fragment_maps:lE,clearcoat_pars_fragment:uE,iridescence_pars_fragment:cE,opaque_fragment:fE,packing:dE,premultiplied_alpha_fragment:hE,project_vertex:pE,dithering_fragment:mE,dithering_pars_fragment:gE,roughnessmap_fragment:vE,roughnessmap_pars_fragment:yE,shadowmap_pars_fragment:_E,shadowmap_pars_vertex:bE,shadowmap_vertex:SE,shadowmask_pars_fragment:xE,skinbase_vertex:ME,skinning_pars_vertex:wE,skinning_vertex:TE,skinnormal_vertex:EE,specularmap_fragment:AE,specularmap_pars_fragment:CE,tonemapping_fragment:RE,tonemapping_pars_fragment:PE,transmission_fragment:IE,transmission_pars_fragment:NE,uv_pars_fragment:LE,uv_pars_vertex:DE,uv_vertex:kE,worldpos_vertex:FE,background_vert:UE,background_frag:OE,backgroundCube_vert:zE,backgroundCube_frag:BE,cube_vert:HE,cube_frag:VE,depth_vert:GE,depth_frag:WE,distance_vert:XE,distance_frag:qE,equirect_vert:$E,equirect_frag:YE,linedashed_vert:jE,linedashed_frag:ZE,meshbasic_vert:JE,meshbasic_frag:KE,meshlambert_vert:QE,meshlambert_frag:eA,meshmatcap_vert:tA,meshmatcap_frag:nA,meshnormal_vert:iA,meshnormal_frag:rA,meshphong_vert:sA,meshphong_frag:oA,meshphysical_vert:aA,meshphysical_frag:lA,meshtoon_vert:uA,meshtoon_frag:cA,points_vert:fA,points_frag:dA,shadow_vert:hA,shadow_frag:pA,sprite_vert:mA,sprite_frag:gA},Fe={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Pr={basic:{uniforms:ii([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:ii([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:ii([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:ii([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:ii([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new xt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:ii([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:ii([Fe.points,Fe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:ii([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:ii([Fe.common,Fe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:ii([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:ii([Fe.sprite,Fe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:ii([Fe.common,Fe.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:ii([Fe.lights,Fe.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Pr.physical={uniforms:ii([Pr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var cd={r:0,b:0,g:0},vA=new Vt,pb=new tt;pb.set(-1,0,0,0,1,0,0,0,1);function yA(r,e,t,s,o,l){let c=new xt(0),d=o===!0?0:1,p,m,v=null,_=0,b=null;function y(A){let L=A.isScene===!0?A.background:null;if(L&&L.isTexture){let R=A.backgroundBlurriness>0;L=e.get(L,R)}return L}function x(A){let L=!1,R=y(A);R===null?S(c,d):R&&R.isColor&&(S(R,1),L=!0);let D=r.xr.getEnvironmentBlendMode();D==="additive"?t.buffers.color.setClear(0,0,0,1,l):D==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(r.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function C(A,L){let R=y(L);R&&R.isCubeTexture?(m===void 0&&(m=new ti(new Ea(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:bo(Pr.backgroundCube.uniforms),vertexShader:Pr.backgroundCube.vertexShader,fragmentShader:Pr.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(D,N,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=R,m.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(vA.makeRotationFromEuler(L.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(pb),m.material.toneMapped=gt.getTransfer(R.colorSpace)!==Ft,(v!==R||_!==R.version||b!==r.toneMapping)&&(m.material.needsUpdate=!0,v=R,_=R.version,b=r.toneMapping),m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null)):R&&R.isTexture&&(p===void 0&&(p=new ti(new ho(2,2),new ni({name:"BackgroundMaterial",uniforms:bo(Pr.background.uniforms),vertexShader:Pr.background.vertexShader,fragmentShader:Pr.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=R,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.toneMapped=gt.getTransfer(R.colorSpace)!==Ft,R.matrixAutoUpdate===!0&&R.updateMatrix(),p.material.uniforms.uvTransform.value.copy(R.matrix),(v!==R||_!==R.version||b!==r.toneMapping)&&(p.material.needsUpdate=!0,v=R,_=R.version,b=r.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null))}function S(A,L){A.getRGB(cd,Cm(r)),t.buffers.color.setClear(cd.r,cd.g,cd.b,L,l)}function g(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return c},setClearColor:function(A,L=1){c.set(A),d=L,S(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(A){d=A,S(c,d)},render:x,addToRenderList:C,dispose:g}}function _A(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},o=b(null),l=o,c=!1;function d(H,k,q,z,J){let oe=!1,U=_(H,z,q,k);l!==U&&(l=U,m(l.object)),oe=y(H,z,q,J),oe&&x(H,z,q,J),J!==null&&e.update(J,r.ELEMENT_ARRAY_BUFFER),(oe||c)&&(c=!1,R(H,k,q,z),J!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function p(){return r.createVertexArray()}function m(H){return r.bindVertexArray(H)}function v(H){return r.deleteVertexArray(H)}function _(H,k,q,z){let J=z.wireframe===!0,oe=s[k.id];oe===void 0&&(oe={},s[k.id]=oe);let U=H.isInstancedMesh===!0?H.id:0,re=oe[U];re===void 0&&(re={},oe[U]=re);let W=re[q.id];W===void 0&&(W={},re[q.id]=W);let ne=W[J];return ne===void 0&&(ne=b(p()),W[J]=ne),ne}function b(H){let k=[],q=[],z=[];for(let J=0;J<t;J++)k[J]=0,q[J]=0,z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:z,object:H,attributes:{},index:null}}function y(H,k,q,z){let J=l.attributes,oe=k.attributes,U=0,re=q.getAttributes();for(let W in re)if(re[W].location>=0){let le=J[W],me=oe[W];if(me===void 0&&(W==="instanceMatrix"&&H.instanceMatrix&&(me=H.instanceMatrix),W==="instanceColor"&&H.instanceColor&&(me=H.instanceColor)),le===void 0||le.attribute!==me||me&&le.data!==me.data)return!0;U++}return l.attributesNum!==U||l.index!==z}function x(H,k,q,z){let J={},oe=k.attributes,U=0,re=q.getAttributes();for(let W in re)if(re[W].location>=0){let le=oe[W];le===void 0&&(W==="instanceMatrix"&&H.instanceMatrix&&(le=H.instanceMatrix),W==="instanceColor"&&H.instanceColor&&(le=H.instanceColor));let me={};me.attribute=le,le&&le.data&&(me.data=le.data),J[W]=me,U++}l.attributes=J,l.attributesNum=U,l.index=z}function C(){let H=l.newAttributes;for(let k=0,q=H.length;k<q;k++)H[k]=0}function S(H){g(H,0)}function g(H,k){let q=l.newAttributes,z=l.enabledAttributes,J=l.attributeDivisors;q[H]=1,z[H]===0&&(r.enableVertexAttribArray(H),z[H]=1),J[H]!==k&&(r.vertexAttribDivisor(H,k),J[H]=k)}function A(){let H=l.newAttributes,k=l.enabledAttributes;for(let q=0,z=k.length;q<z;q++)k[q]!==H[q]&&(r.disableVertexAttribArray(q),k[q]=0)}function L(H,k,q,z,J,oe,U){U===!0?r.vertexAttribIPointer(H,k,q,J,oe):r.vertexAttribPointer(H,k,q,z,J,oe)}function R(H,k,q,z){C();let J=z.attributes,oe=q.getAttributes(),U=k.defaultAttributeValues;for(let re in oe){let W=oe[re];if(W.location>=0){let ne=J[re];if(ne===void 0&&(re==="instanceMatrix"&&H.instanceMatrix&&(ne=H.instanceMatrix),re==="instanceColor"&&H.instanceColor&&(ne=H.instanceColor)),ne!==void 0){let le=ne.normalized,me=ne.itemSize,ge=e.get(ne);if(ge===void 0)continue;let K=ge.buffer,ve=ge.type,Ie=ge.bytesPerElement,We=ve===r.INT||ve===r.UNSIGNED_INT||ne.gpuType===Cf;if(ne.isInterleavedBufferAttribute){let Le=ne.data,Ke=Le.isInterleavedBuffer===!0?Le.stride:Le.itemSize,Tt=ne.offset;if(Le.isInstancedInterleavedBuffer||Le.isInstancedBufferAttribute){for(let Ge=0;Ge<W.locationSize;Ge++)g(W.location+Ge,Le.meshPerAttribute);H.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let Ge=0;Ge<W.locationSize;Ge++)S(W.location+Ge);r.bindBuffer(r.ARRAY_BUFFER,K);for(let Ge=0;Ge<W.locationSize;Ge++)L(W.location+Ge,me/W.locationSize,ve,le,Ke*Ie,(Tt+me/W.locationSize*Ge)*Ie,We)}else{if(ne.isInstancedBufferAttribute){for(let Le=0;Le<W.locationSize;Le++)g(W.location+Le,ne.meshPerAttribute);H.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Le=0;Le<W.locationSize;Le++)S(W.location+Le);r.bindBuffer(r.ARRAY_BUFFER,K);for(let Le=0;Le<W.locationSize;Le++)L(W.location+Le,me/W.locationSize,ve,le,me*Ie,me/W.locationSize*Le*Ie,We)}}else if(U!==void 0){let le=U[re];if(le!==void 0)switch(le.length){case 2:r.vertexAttrib2fv(W.location,le);break;case 3:r.vertexAttrib3fv(W.location,le);break;case 4:r.vertexAttrib4fv(W.location,le);break;default:r.vertexAttrib1fv(W.location,le)}}}}A()}function D(){X();for(let H in s){let k=s[H];for(let q in k){let z=k[q];for(let J in z){let oe=z[J];for(let U in oe)v(oe[U].object),delete oe[U];delete z[J]}}delete s[H]}}function N(H){if(s[H.id]===void 0)return;let k=s[H.id];for(let q in k){let z=k[q];for(let J in z){let oe=z[J];for(let U in oe)v(oe[U].object),delete oe[U];delete z[J]}}delete s[H.id]}function M(H){for(let k in s){let q=s[k];for(let z in q){let J=q[z];if(J[H.id]===void 0)continue;let oe=J[H.id];for(let U in oe)v(oe[U].object),delete oe[U];delete J[H.id]}}}function P(H){for(let k in s){let q=s[k],z=H.isInstancedMesh===!0?H.id:0,J=q[z];if(J!==void 0){for(let oe in J){let U=J[oe];for(let re in U)v(U[re].object),delete U[re];delete J[oe]}delete q[z],Object.keys(q).length===0&&delete s[k]}}}function X(){F(),c=!0,l!==o&&(l=o,m(l.object))}function F(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:X,resetDefaultState:F,dispose:D,releaseStatesOfGeometry:N,releaseStatesOfObject:P,releaseStatesOfProgram:M,initAttributes:C,enableAttribute:S,disableUnusedAttributes:A}}function bA(r,e,t){let s;function o(p){s=p}function l(p,m){r.drawArrays(s,p,m),t.update(m,s,1)}function c(p,m,v){v!==0&&(r.drawArraysInstanced(s,p,m,v),t.update(m,s,v))}function d(p,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,v);let b=0;for(let y=0;y<v;y++)b+=m[y];t.update(b,s,1)}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function SA(r,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");o=r.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(M){return!(M!==Ni&&s.convert(M)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(M){let P=M===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==ci&&M!==Yi&&!P&&s.convert(M)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function p(M){if(M==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp",v=p(m);v!==m&&(Je("WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);let _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),b=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let y=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=r.getParameter(r.MAX_TEXTURE_SIZE),S=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),A=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),L=r.getParameter(r.MAX_VARYING_VECTORS),R=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),D=r.getParameter(r.MAX_SAMPLES),N=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:p,textureFormatReadable:c,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:b,reversedDepthBuffer:_,maxTextures:y,maxVertexTextures:x,maxTextureSize:C,maxCubemapSize:S,maxAttributes:g,maxVertexUniforms:A,maxVaryings:L,maxFragmentUniforms:R,maxSamples:D,samples:N}}function xA(r){let e=this,t=null,s=0,o=!1,l=!1,c=new ar,d=new tt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,b){let y=_.length!==0||b||s!==0||o;return o=b,s=_.length,y},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,b){t=v(_,b,0)},this.setState=function(_,b,y){let x=_.clippingPlanes,C=_.clipIntersection,S=_.clipShadows,g=r.get(_);if(!o||x===null||x.length===0||l&&!S)l?v(null):m();else{let A=l?0:s,L=A*4,R=g.clippingState||null;p.value=R,R=v(x,b,L,y);for(let D=0;D!==L;++D)R[D]=t[D];g.clippingState=R,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=A}};function m(){p.value!==t&&(p.value=t,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(_,b,y,x){let C=_!==null?_.length:0,S=null;if(C!==0){if(S=p.value,x!==!0||S===null){let g=y+C*4,A=b.matrixWorldInverse;d.getNormalMatrix(A),(S===null||S.length<g)&&(S=new Float32Array(g));for(let L=0,R=y;L!==C;++L,R+=4)c.copy(_[L]).applyMatrix4(A,d),c.normal.toArray(S,R),S[R+3]=c.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,S}}var iu=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new Ul(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:\`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			\`,fragmentShader:\`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			\`},o=new Ea(5,5,5),l=new ni({name:"CubemapFromEquirect",uniforms:bo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ui,blending:go});l.uniforms.tEquirect.value=t;let c=new ti(o,l),d=t.minFilter;return t.minFilter===Kr&&(t.minFilter=mn),new Ca(1,10,this).update(e,c),t.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,s=!0,o=!0){let l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,s,o);e.setRenderTarget(l)}},q_=256,MA=3,wA=20,mb=256,gb=16,TA=3,EA=new Q,AA=new xt,dd=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ca(1,10,null),this._boxMesh=new ti(new Ea(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,s=.1,o=100,l={}){let{size:c=256,position:d=EA}=l,p=this._renderer;this._setSize(c);let m=this._allocateTarget(),v=this._getSourceTarget(!0);t>0&&(v.texture.mipmapsAutoUpdate=!1);let _=p.autoClear,b=p.autoClearColor,y=p.autoClearDepth,x=p.autoClearStencil,C=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,C===null&&(e.background=p.getClearColor(AA));let S=new Ca(s,o,v);return S.position.copy(d),S.update(p,e),p.autoClear=_,p.autoClearColor=b,p.autoClearDepth=y,p.autoClearStencil=x,e.background=C,t>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(m,t)),this._applyPMREM(m),m}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Y_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(q_,H_(e))}_fromTexture(e,t){e.mapping===yo||e.mapping===Ia?this._setSize(e.image.length===0?q_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let s=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){let e=this._cubeSize,t=$_(e,!1,!1),s=Math.log2(e)-MA;for(let o=0;o<=s;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==t||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=$_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,s){let o=this._boxMesh,l=this._cubeCamera;o.material=s,l.renderTarget=e,l.activeMipmapLevel=t;let c=e.width>>t;e.viewport.set(0,0,c,c),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===yo||e.mapping===Ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=j_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Y_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=CA(),this._integrationMaterial=RA());let t=this._cubeSize,s=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;let l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/gb);for(let c=0;c<=s;c++){let d=r.lodToRoughness(c,s);if(c>s-TA)l.roughness.value=d,this._renderCube(e,c,this._integrationMaterial);else{let p=d>0?Math.log2(t)+.5*Math.log2(6/(mb*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=p,this._renderCube(e,c,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=PA());let s=this._blurMaterial,o=s.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._renderCube(e,0,s),o.envMap.value=e.texture,this._renderCube(l,0,s)}};function $_(r,e,t){return new iu(r,{minFilter:Kr,generateMipmaps:e,type:ur,colorSpace:lo,depthBuffer:t})}function ru(r,e,t){return new ni({name:r,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:ui,blending:go,depthTest:!1,depthWrite:!1})}function CA(){return ru("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},\`

		#define GGX_SAMPLES \${mb}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	\`)}function RA(){return ru("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gb}},\`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	\`)}function PA(){return ru("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},\`

		#define SAMPLES \${wA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	\`)}function Y_(){return ru("PMREMEquirectangularToCubemap",{envMap:{value:null}},\`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	\`)}function j_(){return ru("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},\`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	\`)}function IA(r){let e=new WeakMap,t=new WeakMap,s=null;function o(b,y=!1){return b==null?null:y?c(b):l(b)}function l(b){if(b&&b.isTexture){let y=b.mapping;if(y===Tf||y===Ef)if(e.has(b)){let x=e.get(b).texture;return d(x,b.mapping)}else{let x=b.image;if(x&&x.height>0){let C=new iu(x.height);return C.fromEquirectangularTexture(r,b),e.set(b,C),b.addEventListener("dispose",m),d(C.texture,b.mapping)}else return null}}return b}function c(b){if(b&&b.isTexture&&b.isPMREMTexture!==!0){let y=b.mapping,x=y===Tf||y===Ef,C=y===yo||y===Ia;if(x||C){let S=t.get(b),g=S!==void 0?S.texture.pmremVersion:0;if(b.isRenderTargetTexture&&b.pmremVersion!==g)return s===null&&(s=new dd(r)),S=x?s.fromEquirectangular(b,S):s.fromCubemap(b,S),S.texture.pmremVersion=b.pmremVersion,t.set(b,S),S.texture;if(S!==void 0)return S.texture;{let A=b.image;return x&&A&&A.height>0||C&&A&&p(A)?(s===null&&(s=new dd(r)),S=x?s.fromEquirectangular(b):s.fromCubemap(b),S.texture.pmremVersion=b.pmremVersion,t.set(b,S),b.addEventListener("dispose",v),S.texture):null}}}return b}function d(b,y){return y===Tf?b.mapping=yo:y===Ef&&(b.mapping=Ia),b}function p(b){let y=0,x=6;for(let C=0;C<x;C++)b[C]!==void 0&&y++;return y===x}function m(b){let y=b.target;y.removeEventListener("dispose",m);let x=e.get(y);x!==void 0&&(e.delete(y),x.dispose())}function v(b){let y=b.target;y.removeEventListener("dispose",v);let x=t.get(y);x!==void 0&&(t.delete(y),x.dispose())}function _(){e=new WeakMap,t=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:o,dispose:_}}function NA(r){let e={};function t(s){if(e[s]!==void 0)return e[s];let o=r.getExtension(s);return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){let o=t(s);return o===null&&El("WebGLRenderer: "+s+" extension not supported."),o}}}function LA(r,e,t,s){let o={},l=new WeakMap,c=new FinalizationRegistry(x=>delete o[x]);function d(x){p(x.target)}function p(x){x.index!==null&&e.remove(x.index);for(let S in x.attributes)e.remove(x.attributes[S]);x.removeEventListener("dispose",d),delete o[x.id],c.unregister(x);let C=l.get(x);C&&(e.remove(C),l.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function m(x,C){return o[C.id]!==void 0||(C.addEventListener("dispose",d),o[C.id]=new WeakRef(C),c.register(C,C.id,C),t.memory.geometries++),C}function v(x){let C=x.attributes;for(let S in C)e.update(C[S],r.ARRAY_BUFFER)}function _(x){let C=x.index,S=x.attributes.position,g=0;if(S===void 0)return;let A=C!==null?C.array.length:S.array.length/3-1,L=S.count>=65535?Ll:Nl,R=new L(Math.ceil(A/3)*6,1),D=R.array;if(C!==null){let M=C.array;g=C.version;for(let P=0,X=0;P<A;P+=3){let F=M[P+0],H=M[P+1],k=M[P+2];D[X++]=F,D[X++]=H,D[X++]=H,D[X++]=k,D[X++]=k,D[X++]=F}}else{g=S.version;for(let M=0,P=0;M<A;M+=3){let X=M+0,F=M+1,H=M+2;D[P++]=X,D[P++]=F,D[P++]=F,D[P++]=H,D[P++]=H,D[P++]=X}}R.version=g;let N=l.get(x);N&&e.remove(N),l.set(x,R)}function b(x){let C=l.get(x);if(C){let S=x.index;S!==null&&C.version<S.version&&_(x)}else _(x);return l.get(x)}function y(){for(let x in o){let C=o[x].deref();C!==void 0&&p(C)}}return{get:m,update:v,getWireframeAttribute:b,dispose:y}}function DA(r,e,t){let s;function o(_){s=_}let l,c;function d(_){l=_.type,c=_.bytesPerElement}function p(_,b){r.drawElements(s,b,l,_*c),t.update(b,s,1)}function m(_,b,y){y!==0&&(r.drawElementsInstanced(s,b,l,_*c,y),t.update(b,s,y))}function v(_,b,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,b,0,l,_,0,y);let C=0;for(let S=0;S<y;S++)C+=b[S];t.update(C,s,1)}this.setMode=o,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=v}function kA(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,c,d){switch(t.calls++,c){case r.TRIANGLES:t.triangles+=d*(l/3);break;case r.LINES:t.lines+=d*(l/2);break;case r.LINE_STRIP:t.lines+=d*(l-1);break;case r.LINE_LOOP:t.lines+=d*l;break;case r.POINTS:t.points+=d*l;break;default:et("WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function FA(r,e,t){let s=new WeakMap,o=new on;function l(c,d,p){let m=c.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0,b=s.get(d);if(b===void 0||b.count!==_){let X=function(){M.dispose(),s.delete(d),d.removeEventListener("dispose",X)};b!==void 0&&b.texture.dispose();let y=d.morphAttributes.position!==void 0,x=d.morphAttributes.normal!==void 0,C=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],g=d.morphAttributes.normal||[],A=d.morphAttributes.color||[],L=0;y===!0&&(L=1),x===!0&&(L=2),C===!0&&(L=3);let R=d.attributes.position.count*L,D=1;R>e.maxTextureSize&&(D=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let N=new Float32Array(R*D*4*_),M=new Il(N,R,D,_);M.type=Yi,M.needsUpdate=!0;let P=L*4;for(let F=0;F<_;F++){let H=S[F],k=g[F],q=A[F],z=R*D*4*F;for(let J=0;J<H.count;J++){let oe=J*P;y===!0&&(o.fromBufferAttribute(H,J),N[z+oe+0]=o.x,N[z+oe+1]=o.y,N[z+oe+2]=o.z,N[z+oe+3]=0),x===!0&&(o.fromBufferAttribute(k,J),N[z+oe+4]=o.x,N[z+oe+5]=o.y,N[z+oe+6]=o.z,N[z+oe+7]=0),C===!0&&(o.fromBufferAttribute(q,J),N[z+oe+8]=o.x,N[z+oe+9]=o.y,N[z+oe+10]=o.z,N[z+oe+11]=q.itemSize===4?o.w:1)}}b={count:_,texture:M,size:new vt(R,D)},s.set(d,b),d.addEventListener("dispose",X)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",c.morphTexture,t);else{let y=0;for(let C=0;C<m.length;C++)y+=m[C];let x=d.morphTargetsRelative?1:1-y;p.getUniforms().setValue(r,"morphTargetBaseInfluence",x),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",b.texture,t),p.getUniforms().setValue(r,"morphTargetsTextureSize",b.size)}return{update:l}}function UA(r,e,t,s,o){let l=new WeakMap;function c(m){let v=o.render.frame,_=m.geometry,b=e.get(m,_);if(l.get(b)!==v&&(e.update(b),l.set(b,v)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),l.get(m)!==v&&(t.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&t.update(m.instanceColor,r.ARRAY_BUFFER),l.set(m,v))),m.isSkinnedMesh){let y=m.skeleton;l.get(y)!==v&&(y.update(),l.set(y,v))}return b}function d(){l=new WeakMap}function p(m){let v=m.target;v.removeEventListener("dispose",p),s.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:c,dispose:d}}var OA={[lm]:"LINEAR_TONE_MAPPING",[um]:"REINHARD_TONE_MAPPING",[cm]:"CINEON_TONE_MAPPING",[ql]:"ACES_FILMIC_TONE_MAPPING",[dm]:"AGX_TONE_MAPPING",[hm]:"NEUTRAL_TONE_MAPPING",[fm]:"CUSTOM_TONE_MAPPING"};function zA(r,e,t,s,o,l){let c=new li(e,t,{type:r,depthBuffer:o,stencilBuffer:l,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),d=null,p=null,m=null,v=new Xn;v.setAttribute("position",new wn([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new wn([0,2,0,0,2,0],2));let _=new af({uniforms:{tDiffuse:{value:null}},vertexShader:\`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}\`,fragmentShader:\`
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
			}\`,depthTest:!1,depthWrite:!1}),b=new ti(v,_),y=new Aa(-1,1,1,-1,0,1),x=null,C=null,S=!1,g,A=null,L=[],R=!1;this.setSize=function(D,N){c.setSize(D,N),d!==null&&d.setSize(D,N),p!==null&&p.setSize(D,N);for(let M=0;M<L.length;M++){let P=L[M];P.setSize&&P.setSize(D,N)}},this.setEffects=function(D){L=D,R=L.length>0&&L[0].isRenderPass===!0;let N=c.width,M=c.height;L.length>0&&d===null&&(d=new li(N,M,{type:ur,depthBuffer:!1,stencilBuffer:!1}),p=new li(N,M,{type:ur,depthBuffer:!1,stencilBuffer:!1}));let P=o===!0&&L.some(X=>X.needsDepthTexture===!0);P!==(c.depthTexture!==null)&&(P===!0&&m===null&&(m=new Jr(N,M),l===!0&&(m.format=Qr,m.type=_o)),c.dispose(),c.depthTexture=P?m:null,c.resolveDepthBuffer=P,c.storeMultisampledDepthBuffer=P);for(let X=0;X<L.length;X++){let F=L[X];F.setSize&&F.setSize(N,M),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(m)}},this.begin=function(D,N){if(S||D.toneMapping===$i&&L.length===0)return!1;if(A=N,N!==null){let M=N.width,P=N.height;(c.width!==M||c.height!==P)&&this.setSize(M,P)}return R===!1&&D.setRenderTarget(c),g=D.toneMapping,D.toneMapping=$i,!0},this.hasRenderPass=function(){return R},this.end=function(D,N){D.toneMapping=g,S=!0;let M=c,P=d;for(let X=0;X<L.length;X++){let F=L[X];F.enabled!==!1&&(F.render(D,P,M,N),F.needsSwap!==!1&&(M=P,P=P===d?p:d))}if(x!==D.outputColorSpace||C!==D.toneMapping){x=D.outputColorSpace,C=D.toneMapping,_.defines={},gt.getTransfer(x)===Ft&&(_.defines.SRGB_TRANSFER="");let X=OA[C];X&&(_.defines[X]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=M.texture,D.setRenderTarget(A),D.render(b,y),A=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){c.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),v.dispose(),_.dispose()}}var vb=new Wn,yb=new Jr(1,1),_b=new zl(1),bb=new Il,Sb=new tf,xb=new Ul,Z_=[],J_=[],K_=new Float32Array(16),Q_=new Float32Array(9),eb=new Float32Array(4);function ka(r,e,t){let s=r[0];if(s<=0||s>0)return r;let o=e*t,l=Z_[o];if(l===void 0&&(l=new Float32Array(o),Z_[o]=l),e!==0){s.toArray(l,0);for(let c=1,d=0;c!==e;++c)d+=t,r[c].toArray(l,d)}return l}function Tn(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function En(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function pd(r,e){let t=J_[e];t===void 0&&(t=new Int32Array(e),J_[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function BA(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function HA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;r.uniform2fv(this.addr,e),En(t,e)}}function VA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;r.uniform3fv(this.addr,e),En(t,e)}}function GA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;r.uniform4fv(this.addr,e),En(t,e)}}function WA(r,e){let t=this.cache,s=e.elements;if(s===void 0){if(Tn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,s))return;eb.set(s),r.uniformMatrix2fv(this.addr,!1,eb),En(t,s)}}function XA(r,e){let t=this.cache,s=e.elements;if(s===void 0){if(Tn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,s))return;Q_.set(s),r.uniformMatrix3fv(this.addr,!1,Q_),En(t,s)}}function qA(r,e){let t=this.cache,s=e.elements;if(s===void 0){if(Tn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,s))return;K_.set(s),r.uniformMatrix4fv(this.addr,!1,K_),En(t,s)}}function $A(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function YA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;r.uniform2iv(this.addr,e),En(t,e)}}function jA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;r.uniform3iv(this.addr,e),En(t,e)}}function ZA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;r.uniform4iv(this.addr,e),En(t,e)}}function JA(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function KA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;r.uniform2uiv(this.addr,e),En(t,e)}}function QA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;r.uniform3uiv(this.addr,e),En(t,e)}}function e2(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;r.uniform4uiv(this.addr,e),En(t,e)}}function md(r){return r.version===0&&(r.compareFunction=wm,r.needsUpdate=!0),r}function t2(r,e,t){let s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_2D_SHADOW?l=md(yb):l=vb,t.setTexture2D(e||l,o)}function n2(r,e,t){let s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||Sb,o)}function i2(r,e,t){let s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_CUBE_SHADOW?l=md(_b):l=xb,t.setTextureCube(e||l,o)}function r2(r,e,t){let s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||bb,o)}function s2(r){switch(r){case 5126:return BA;case 35664:return HA;case 35665:return VA;case 35666:return GA;case 35674:return WA;case 35675:return XA;case 35676:return qA;case 5124:case 35670:return $A;case 35667:case 35671:return YA;case 35668:case 35672:return jA;case 35669:case 35673:return ZA;case 5125:return JA;case 36294:return KA;case 36295:return QA;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return r2}}function o2(r,e){r.uniform1fv(this.addr,e)}function a2(r,e){let t=ka(e,this.size,2);r.uniform2fv(this.addr,t)}function l2(r,e){let t=ka(e,this.size,3);r.uniform3fv(this.addr,t)}function u2(r,e){let t=ka(e,this.size,4);r.uniform4fv(this.addr,t)}function c2(r,e){let t=ka(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function f2(r,e){let t=ka(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function d2(r,e){let t=ka(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function h2(r,e){r.uniform1iv(this.addr,e)}function p2(r,e){r.uniform2iv(this.addr,e)}function m2(r,e){r.uniform3iv(this.addr,e)}function g2(r,e){r.uniform4iv(this.addr,e)}function v2(r,e){r.uniform1uiv(this.addr,e)}function y2(r,e){r.uniform2uiv(this.addr,e)}function _2(r,e){r.uniform3uiv(this.addr,e)}function b2(r,e){r.uniform4uiv(this.addr,e)}function S2(r,e,t){let s=this.cache,o=e.length,l=pd(t,o);Tn(s,l)||(r.uniform1iv(this.addr,l),En(s,l));let c;this.type===r.SAMPLER_2D_SHADOW?c=md(yb):c=vb;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||c,l[d])}function x2(r,e,t){let s=this.cache,o=e.length,l=pd(t,o);Tn(s,l)||(r.uniform1iv(this.addr,l),En(s,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||Sb,l[c])}function M2(r,e,t){let s=this.cache,o=e.length,l=pd(t,o);Tn(s,l)||(r.uniform1iv(this.addr,l),En(s,l));let c;this.type===r.SAMPLER_CUBE_SHADOW?c=md(_b):c=xb;for(let d=0;d!==o;++d)t.setTextureCube(e[d]||c,l[d])}function w2(r,e,t){let s=this.cache,o=e.length,l=pd(t,o);Tn(s,l)||(r.uniform1iv(this.addr,l),En(s,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||bb,l[c])}function T2(r){switch(r){case 5126:return o2;case 35664:return a2;case 35665:return l2;case 35666:return u2;case 35674:return c2;case 35675:return f2;case 35676:return d2;case 5124:case 35670:return h2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return v2;case 36294:return y2;case 36295:return _2;case 36296:return b2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return x2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return w2}}var zm=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=s2(t.type)}},Bm=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T2(t.type)}},Hm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){let o=this.seq;for(let l=0,c=o.length;l!==c;++l){let d=o[l];d.setValue(e,t[d.id],s)}}},Um=/(\\w+)(\\])?(\\[|\\.)?/g;function tb(r,e){r.seq.push(e),r.map[e.id]=e}function E2(r,e,t){let s=r.name,o=s.length;for(Um.lastIndex=0;;){let l=Um.exec(s),c=Um.lastIndex,d=l[1],p=l[2]==="]",m=l[3];if(p&&(d=d|0),m===void 0||m==="["&&c+2===o){tb(t,m===void 0?new zm(d,r,e):new Bm(d,r,e));break}else{let _=t.map[d];_===void 0&&(_=new Hm(d),tb(t,_)),t=_}}}var Da=class{constructor(e,t){this.seq=[],this.map={};let s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){let d=e.getActiveUniform(t,c),p=e.getUniformLocation(t,d.name);E2(d,p,this)}let o=[],l=[];for(let c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(c):l.push(c);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,s,o){let l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){let o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,c=t.length;l!==c;++l){let d=t[l],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,o)}}static seqWithValue(e,t){let s=[];for(let o=0,l=e.length;o!==l;++o){let c=e[o];c.id in t&&s.push(c)}return s}};function nb(r,e,t){let s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}var A2=37297,C2=0;function R2(r,e){let t=r.split(\`
\`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){let d=c+1;s.push(\`\${d===e?">":" "} \${d}: \${t[c]}\`)}return s.join(\`
\`)}var ib=new tt;function P2(r){gt._getMatrix(ib,gt.workingColorSpace,r);let e=\`mat3( \${ib.elements.map(t=>t.toFixed(4))} )\`;switch(gt.getTransfer(r)){case Cl:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function rb(r,e,t){let s=r.getShaderParameter(e,r.COMPILE_STATUS),l=(r.getShaderInfoLog(e)||"").trim();if(s&&l==="")return"";let c=/ERROR: 0:(\\d+)/.exec(l);if(c){let d=parseInt(c[1]);return t.toUpperCase()+\`

\`+l+\`

\`+R2(r.getShaderSource(e),d)}else return l}function I2(r,e){let t=P2(e);return[\`vec4 \${r}( vec4 value ) {\`,\`	return \${t[1]}( vec4( \${t[0]} * value.rgb, value.a ) );\`,"}"].join(\`
\`)}var N2={[lm]:"Linear",[um]:"Reinhard",[cm]:"Cineon",[ql]:"ACESFilmic",[dm]:"AgX",[hm]:"Neutral",[fm]:"Custom"};function L2(r,e){let t=N2[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fd=new Q;function D2(){gt.getLuminanceCoefficients(fd);let r=fd.x.toFixed(4),e=fd.y.toFixed(4),t=fd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",\`	const vec3 weights = vec3( \${r}, \${e}, \${t} );\`,"	return dot( weights, rgb );","}"].join(\`
\`)}function k2(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nu).join(\`
\`)}function F2(r){let e=[];for(let t in r){let s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(\`
\`)}function U2(r,e){let t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){let l=r.getActiveAttrib(e,o),c=l.name,d=1;l.type===r.FLOAT_MAT2&&(d=2),l.type===r.FLOAT_MAT3&&(d=3),l.type===r.FLOAT_MAT4&&(d=4),t[c]={type:l.type,location:r.getAttribLocation(e,c),locationSize:d}}return t}function nu(r){return r!==""}function sb(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ob(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var O2=/^[ \\t]*#include +<([\\w\\d./]+)>/gm;function Vm(r){return r.replace(O2,z2)}function z2(r,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vm(t)}var B2=/#pragma unroll_loop_start\\s+for\\s*\\(\\s*int\\s+i\\s*=\\s*(\\d+)\\s*;\\s*i\\s*<\\s*(\\d+)\\s*;\\s*i\\s*\\+\\+\\s*\\)\\s*{([\\s\\S]+?)}\\s+#pragma unroll_loop_end/g;function ab(r){return r.replace(B2,H2)}function H2(r,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\\[\\s*i\\s*\\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function lb(r){let e=\`precision \${r.precision} float;
	precision \${r.precision} int;
	precision \${r.precision} sampler2D;
	precision \${r.precision} samplerCube;
	precision \${r.precision} sampler3D;
	precision \${r.precision} sampler2DArray;
	precision \${r.precision} sampler2DShadow;
	precision \${r.precision} samplerCubeShadow;
	precision \${r.precision} sampler2DArrayShadow;
	precision \${r.precision} isampler2D;
	precision \${r.precision} isampler3D;
	precision \${r.precision} isamplerCube;
	precision \${r.precision} isampler2DArray;
	precision \${r.precision} usampler2D;
	precision \${r.precision} usampler3D;
	precision \${r.precision} usamplerCube;
	precision \${r.precision} usampler2DArray;
	\`;return r.precision==="highp"?e+=\`
#define HIGH_PRECISION\`:r.precision==="mediump"?e+=\`
#define MEDIUM_PRECISION\`:r.precision==="lowp"&&(e+=\`
#define LOW_PRECISION\`),e}var V2={[mo]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function G2(r){return V2[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W2={[Ia]:"ENVMAP_MODE_REFRACTION"};function X2(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":W2[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var q2={[am]:"ENVMAP_BLENDING_MULTIPLY",[T_]:"ENVMAP_BLENDING_MIX",[E_]:"ENVMAP_BLENDING_ADD"};function $2(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":q2[r.combine]||"ENVMAP_BLENDING_NONE"}function Y2(r,e,t,s){let o=r.getContext(),l=t.defines,c=t.vertexShader,d=t.fragmentShader,p=G2(t),m=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=X2(t),_=$2(t),b=k2(t),y=F2(l),x=o.createProgram(),C,S,g=t.glslVersion?"#version "+t.glslVersion+\`
\`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(nu).join(\`
\`),C.length>0&&(C+=\`
\`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(nu).join(\`
\`),S.length>0&&(S+=\`
\`)):(C=[lb(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",\`
\`].filter(nu).join(\`
\`),S=[lb(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+v:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?ft.tonemapping_pars_fragment:"",t.toneMapping!==$i?L2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,I2("linearToOutputTexel",t.outputColorSpace),D2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",\`
\`].filter(nu).join(\`
\`)),c=Vm(c),c=sb(c,t),c=ob(c,t),d=Vm(d),d=sb(d,t),d=ob(d,t),c=ab(c),d=ab(d),t.isRawShaderMaterial!==!0&&(g=\`#version 300 es
\`,C=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(\`
\`)+\`
\`+C,S=["#define varying in",t.glslVersion===Tm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(\`
\`)+\`
\`+S);let A=g+C+c,L=g+S+d,R=nb(o,o.VERTEX_SHADER,A),D=nb(o,o.FRAGMENT_SHADER,L);o.attachShader(x,R),o.attachShader(x,D),t.index0AttributeName!==void 0?o.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function N(F){if(r.debug.checkShaderErrors){let H=o.getProgramInfoLog(x)||"",k=o.getShaderInfoLog(R)||"",q=o.getShaderInfoLog(D)||"",z=H.trim(),J=k.trim(),oe=q.trim(),U=!0,re=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,x,R,D);else{let W=rb(o,R,"vertex"),ne=rb(o,D,"fragment");et("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+\`

Material Name: \`+F.name+\`
Material Type: \`+F.type+\`

Program Info Log: \`+z+\`
\`+W+\`
\`+ne)}else z!==""?Je("WebGLProgram: Program Info Log:",z):(J===""||oe==="")&&(re=!1);re&&(F.diagnostics={runnable:U,programLog:z,vertexShader:{log:J,prefix:C},fragmentShader:{log:oe,prefix:S}})}o.deleteShader(R),o.deleteShader(D),M=new Da(o,x),P=U2(o,x)}let M;this.getUniforms=function(){return M===void 0&&N(this),M};let P;this.getAttributes=function(){return P===void 0&&N(this),P};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=o.getProgramParameter(x,A2)),X},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=D,this}var j2=0,Gm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,s){let o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){let t=this.shaderCache,s=t.get(e);return s===void 0&&(s=new Wm(e),t.set(e,s)),s}},Wm=class{constructor(e){this.id=j2++,this.code=e,this.usedTimes=0}};function Z2(r){return r===ks||r===Kl||r===Ql}function J2(r,e,t,s,o,l){let c=new jr,d=new Gm,p=new Set,m=[],v=new Map,_=s.logarithmicDepthBuffer,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return p.add(M),M===0?"uv":\`uv\${M}\`}function x(M,P,X,F,H,k){let q=F.fog,z=H.geometry,J=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,U=e.get(M.envMap||J,oe),re=b[M.type],W=s.precision;M.precision!==null&&(W=s.getMaxPrecision(M.precision),W!==M.precision&&Je("WebGLProgram.getParameters:",M.precision,"not supported, using",W,"instead."));let ne=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,le=ne!==void 0?ne.length:0,me=0;z.morphAttributes.position!==void 0&&(me=1),z.morphAttributes.normal!==void 0&&(me=2),z.morphAttributes.color!==void 0&&(me=3);let ge,K,ve,Ie;if(re){let Pe=Pr[re];ge=Pe.vertexShader,K=Pe.fragmentShader}else{ge=M.vertexShader,K=M.fragmentShader;let Pe=d.getVertexShaderStage(M),Ct=d.getFragmentShaderStage(M);d.update(M,Pe,Ct),ve=Pe.id,Ie=Ct.id}let We=r.getRenderTarget(),Le=r.state.buffers.depth.getReversed(),Ke=H.isInstancedMesh===!0,Tt=H.isBatchedMesh===!0,Ge=!!M.map,ut=!!M.matcap,it=!!U,st=it&&U.isPMREMTexture===!0,Gt=!!M.aoMap,Lt=!!M.lightMap,Wt=!!M.bumpMap&&M.wireframe===!1,Dt=!!M.normalMap,Yn=!!M.displacementMap,Bt=!!M.emissiveMap,ln=!!M.metalnessMap,kn=!!M.roughnessMap,jn=M.anisotropy>0,G=M.clearcoat>0,Fn=M.diffuseRoughness>0,At=M.dispersion>0,at=M.retroreflectivity>0,Re=M.iridescence>0,un=M.sheen>0,qe=M.transmission>0,Ye=jn&&!!M.anisotropyMap,I=G&&!!M.clearcoatMap,T=G&&!!M.clearcoatNormalMap,j=G&&!!M.clearcoatRoughnessMap,pe=Fn&&!!M.diffuseRoughnessMap,de=Re&&!!M.iridescenceMap,Te=Re&&!!M.iridescenceThicknessMap,Ce=un&&!!M.sheenColorMap,ue=un&&!!M.sheenRoughnessMap,ce=!!M.specularMap,Ee=!!M.specularColorMap,B=!!M.specularIntensityMap,fe=qe&&!!M.transmissionMap,ae=qe&&!!M.thicknessMap,Ae=!!M.gradientMap,Se=!!M.alphaMap,Me=M.alphaTest>0,Ve=!!M.alphaHash,ot=!!M.extensions,ye=$i;M.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(ye=r.toneMapping);let Xe=st?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,rt={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:ge,fragmentShader:K,defines:M.defines,customVertexShaderID:ve,customFragmentShaderID:Ie,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:W,batching:Tt,batchingColor:Tt&&H._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&H.instanceColor!==null,instancingMorph:Ke&&H.morphTexture!==null,outputColorSpace:We===null?r.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ge,matcap:ut,envMap:it,envMapMode:it&&U.mapping,envMapPMREM:st,envMapMaxLod:st?Xe.length-1:null,envMapSize:st?Xe[0].width:null,aoMap:Gt,lightMap:Lt,bumpMap:Wt,normalMap:Dt,displacementMap:Yn,emissiveMap:Bt,normalMapObjectSpace:Dt&&M.normalMapType===R_,normalMapTangentSpace:Dt&&M.normalMapType===Sm,packedNormalMap:Dt&&M.normalMapType===Sm&&Z2(M.normalMap.format),metalnessMap:ln,roughnessMap:kn,anisotropy:jn,anisotropyMap:Ye,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:Fn,diffuseRoughnessMap:pe,dispersion:At,retroreflection:at,iridescence:Re,iridescenceMap:de,iridescenceThicknessMap:Te,sheen:un,sheenColorMap:Ce,sheenRoughnessMap:ue,specularMap:ce,specularColorMap:Ee,specularIntensityMap:B,transmission:qe,transmissionMap:fe,thicknessMap:ae,gradientMap:Ae,opaque:M.transparent===!1&&M.blending===Pa&&M.alphaToCoverage===!1,alphaMap:Se,alphaTest:Me,alphaHash:Ve,combine:M.combine,mapUv:Ge&&y(M.map.channel),aoMapUv:Gt&&y(M.aoMap.channel),lightMapUv:Lt&&y(M.lightMap.channel),bumpMapUv:Wt&&y(M.bumpMap.channel),normalMapUv:Dt&&y(M.normalMap.channel),displacementMapUv:Yn&&y(M.displacementMap.channel),emissiveMapUv:Bt&&y(M.emissiveMap.channel),metalnessMapUv:ln&&y(M.metalnessMap.channel),roughnessMapUv:kn&&y(M.roughnessMap.channel),anisotropyMapUv:Ye&&y(M.anisotropyMap.channel),clearcoatMapUv:I&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&y(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&y(M.diffuseRoughnessMap.channel),iridescenceMapUv:de&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:ue&&y(M.sheenRoughnessMap.channel),specularMapUv:ce&&y(M.specularMap.channel),specularColorMapUv:Ee&&y(M.specularColorMap.channel),specularIntensityMapUv:B&&y(M.specularIntensityMap.channel),transmissionMapUv:fe&&y(M.transmissionMap.channel),thicknessMapUv:ae&&y(M.thicknessMap.channel),alphaMapUv:Se&&y(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Dt||jn),vertexNormals:!!z.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!z.attributes.uv&&(Ge||Se),fog:!!q,useFog:M.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||z.attributes.normal===void 0&&Dt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Le,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:me,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:k.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&X.length>0,shadowMapType:r.shadowMap.type,toneMapping:ye,decodeVideoTexture:Ge&&M.map.isVideoTexture===!0&&gt.getTransfer(M.map.colorSpace)===Ft,decodeVideoTextureEmissive:Bt&&M.emissiveMap.isVideoTexture===!0&&gt.getTransfer(M.emissiveMap.colorSpace)===Ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qi,flipSided:M.side===ui,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ot&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&M.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return rt.vertexUv1s=p.has(1),rt.vertexUv2s=p.has(2),rt.vertexUv3s=p.has(3),p.clear(),rt}function C(M){let P=[];if(M.shaderID?P.push(M.shaderID):(P.push(M.customVertexShaderID),P.push(M.customFragmentShaderID)),M.defines!==void 0)for(let X in M.defines)P.push(X),P.push(M.defines[X]);return M.isRawShaderMaterial===!1&&(S(P,M),g(P,M),P.push(r.outputColorSpace)),P.push(M.customProgramCacheKey),P.join()}function S(M,P){M.push(P.precision),M.push(P.outputColorSpace),M.push(P.envMapMode),M.push(P.envMapPMREM),M.push(P.envMapMaxLod),M.push(P.envMapSize),M.push(P.mapUv),M.push(P.alphaMapUv),M.push(P.lightMapUv),M.push(P.aoMapUv),M.push(P.bumpMapUv),M.push(P.normalMapUv),M.push(P.displacementMapUv),M.push(P.emissiveMapUv),M.push(P.metalnessMapUv),M.push(P.roughnessMapUv),M.push(P.anisotropyMapUv),M.push(P.clearcoatMapUv),M.push(P.clearcoatNormalMapUv),M.push(P.clearcoatRoughnessMapUv),M.push(P.diffuseRoughnessMapUv),M.push(P.iridescenceMapUv),M.push(P.iridescenceThicknessMapUv),M.push(P.sheenColorMapUv),M.push(P.sheenRoughnessMapUv),M.push(P.specularMapUv),M.push(P.specularColorMapUv),M.push(P.specularIntensityMapUv),M.push(P.transmissionMapUv),M.push(P.thicknessMapUv),M.push(P.combine),M.push(P.fogExp2),M.push(P.sizeAttenuation),M.push(P.morphTargetsCount),M.push(P.numSunLights),M.push(P.numDirLights),M.push(P.numPointLights),M.push(P.numSpotLights),M.push(P.numSpotLightMaps),M.push(P.numHemiLights),M.push(P.numRectAreaLights),M.push(P.numSunLightShadows),M.push(P.numDirLightShadows),M.push(P.numPointLightShadows),M.push(P.numSpotLightShadows),M.push(P.numSpotLightShadowsWithMaps),M.push(P.numLightProbes),M.push(P.numLightProbeGrids),M.push(P.shadowMapType),M.push(P.toneMapping),M.push(P.numClippingPlanes),M.push(P.numClipIntersection),M.push(P.depthPacking)}function g(M,P){c.disableAll(),P.instancing&&c.enable(0),P.instancingColor&&c.enable(1),P.instancingMorph&&c.enable(2),P.matcap&&c.enable(3),P.envMap&&c.enable(4),P.normalMapObjectSpace&&c.enable(5),P.normalMapTangentSpace&&c.enable(6),P.clearcoat&&c.enable(7),P.iridescence&&c.enable(8),P.alphaTest&&c.enable(9),P.vertexColors&&c.enable(10),P.vertexAlphas&&c.enable(11),P.vertexUv1s&&c.enable(12),P.vertexUv2s&&c.enable(13),P.vertexUv3s&&c.enable(14),P.vertexTangents&&c.enable(15),P.anisotropy&&c.enable(16),P.alphaHash&&c.enable(17),P.batching&&c.enable(18),P.dispersion&&c.enable(19),P.retroreflection&&c.enable(24),P.diffuseRoughness&&c.enable(25),P.batchingColor&&c.enable(20),P.gradientMap&&c.enable(21),P.packedNormalMap&&c.enable(22),P.vertexNormals&&c.enable(23),M.push(c.mask),c.disableAll(),P.fog&&c.enable(0),P.useFog&&c.enable(1),P.flatShading&&c.enable(2),P.logarithmicDepthBuffer&&c.enable(3),P.reversedDepthBuffer&&c.enable(4),P.skinning&&c.enable(5),P.morphTargets&&c.enable(6),P.morphNormals&&c.enable(7),P.morphColors&&c.enable(8),P.premultipliedAlpha&&c.enable(9),P.shadowMapEnabled&&c.enable(10),P.doubleSided&&c.enable(11),P.flipSided&&c.enable(12),P.useDepthPacking&&c.enable(13),P.dithering&&c.enable(14),P.transmission&&c.enable(15),P.sheen&&c.enable(16),P.opaque&&c.enable(17),P.pointsUvs&&c.enable(18),P.decodeVideoTexture&&c.enable(19),P.decodeVideoTextureEmissive&&c.enable(20),P.alphaToCoverage&&c.enable(21),P.numLightProbeGrids>0&&c.enable(22),P.hasPositionAttribute&&c.enable(23),M.push(c.mask)}function A(M){let P=b[M.type],X;if(P){let F=Pr[P];X=G_.clone(F.uniforms)}else X=M.uniforms;return X}function L(M,P){let X=v.get(P);return X!==void 0?++X.usedTimes:(X=new Y2(r,P,M,o),m.push(X),v.set(P,X)),X}function R(M){if(--M.usedTimes===0){let P=m.indexOf(M);m[P]=m[m.length-1],m.pop(),v.delete(M.cacheKey),M.destroy()}}function D(M){d.remove(M)}function N(){d.dispose()}return{getParameters:x,getProgramCacheKey:C,getUniforms:A,acquireProgram:L,releaseProgram:R,releaseShaderCache:D,programs:m,dispose:N}}function K2(){let r=new WeakMap;function e(c){return r.has(c)}function t(c){let d=r.get(c);return d===void 0&&(d={},r.set(c,d)),d}function s(c){r.delete(c)}function o(c,d,p){r.get(c)[d]=p}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function Q2(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function ub(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function cb(){let r=[],e=0,t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function c(b){let y=0;return b.isInstancedMesh&&(y+=2),b.isSkinnedMesh&&(y+=1),y}function d(b,y,x,C,S,g){let A=r[e];return A===void 0?(A={id:b.id,object:b,geometry:y,material:x,materialVariant:c(b),groupOrder:C,renderOrder:b.renderOrder,z:S,group:g},r[e]=A):(A.id=b.id,A.object=b,A.geometry=y,A.material=x,A.materialVariant=c(b),A.groupOrder=C,A.renderOrder=b.renderOrder,A.z=S,A.group=g),e++,A}function p(b,y,x,C,S,g,A){A.reversedDepth===!0&&(S=-S);let L=d(b,y,x,C,S,g);x.transmission>0?s.push(L):x.transparent===!0?o.push(L):t.push(L)}function m(b,y,x,C,S,g){let A=d(b,y,x,C,S,g);x.transmission>0?s.unshift(A):x.transparent===!0?o.unshift(A):t.unshift(A)}function v(b,y){t.length>1&&t.sort(b||Q2),s.length>1&&s.sort(y||ub),o.length>1&&o.sort(y||ub)}function _(){for(let b=e,y=r.length;b<y;b++){let x=r[b];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:p,unshift:m,finish:_,sort:v}}function eC(){let r=new WeakMap;function e(s,o){let l=r.get(s),c;return l===void 0?(c=new cb,r.set(s,[c])):o>=l.length?(c=new cb,l.push(c)):c=l[o],c}function t(){r=new WeakMap}return{get:e,dispose:t}}function tC(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new xt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return r[e.id]=t,t}}}function nC(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var iC=0;function rC(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function sC(r){let e=new tC,t=nC(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new Q);let o=new Q,l=new Vt,c=new Vt;function d(m){let v=0,_=0,b=0;for(let k=0;k<9;k++)s.probe[k].set(0,0,0);let y=0,x=0,C=0,S=0,g=0,A=0,L=0,R=0,D=0,N=0,M=0,P=0,X=0,F=0;m.sort(rC);for(let k=0,q=m.length;k<q;k++){let z=m[k],J=z.color,oe=z.intensity,U=z.distance,re=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===ks?re=z.shadow.map.texture:re=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)v+=J.r*oe,_+=J.g*oe,b+=J.b*oe;else if(z.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(z.sh.coefficients[W],oe);F++}else if(z.isSunLight){let W=e.get(z);if(W.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ne=z.shadow,le=t.get(z);le.shadowIntensity=ne.intensity,le.shadowBias=ne.bias,le.shadowNormalBias=ne.normalBias,le.shadowRadius=ne.radius,le.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),s.sunShadow[x]=le,s.sunShadowMap[x]=re;let me=ne.getViewportCount();for(let ge=0;ge<me;ge++)s.sunShadowMatrix[C+ge]=ne.getMatrix(ge),s.sunShadowCascade[C+ge]=ne._cascadeData[ge];C+=me,x++}s.sun[y]=W,y++}else if(z.isDirectionalLight){let W=e.get(z);if(W.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ne=z.shadow,le=t.get(z);le.shadowIntensity=ne.intensity,le.shadowBias=ne.bias,le.shadowNormalBias=ne.normalBias,le.shadowRadius=ne.radius,le.shadowMapSize=ne.mapSize,s.directionalShadow[S]=le,s.directionalShadowMap[S]=re,s.directionalShadowMatrix[S]=z.shadow.matrix,D++}s.directional[S]=W,S++}else if(z.isSpotLight){let W=e.get(z);W.position.setFromMatrixPosition(z.matrixWorld),W.color.copy(J).multiplyScalar(oe),W.distance=U,W.coneCos=Math.cos(z.angle),W.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),W.decay=z.decay,s.spot[A]=W;let ne=z.shadow;if(z.map&&(s.spotLightMap[P]=z.map,P++,ne.updateMatrices(z),z.castShadow&&X++),s.spotLightMatrix[A]=ne.matrix,z.castShadow){let le=t.get(z);le.shadowIntensity=ne.intensity,le.shadowBias=ne.bias,le.shadowNormalBias=ne.normalBias,le.shadowRadius=ne.radius,le.shadowMapSize=ne.mapSize,s.spotShadow[A]=le,s.spotShadowMap[A]=re,M++}A++}else if(z.isRectAreaLight){let W=e.get(z);W.color.copy(J).multiplyScalar(oe),W.halfWidth.set(z.width*.5,0,0),W.halfHeight.set(0,z.height*.5,0),s.rectArea[L]=W,L++}else if(z.isPointLight){let W=e.get(z);if(W.color.copy(z.color).multiplyScalar(z.intensity),W.distance=z.distance,W.decay=z.decay,z.castShadow){let ne=z.shadow,le=t.get(z);le.shadowIntensity=ne.intensity,le.shadowBias=ne.bias,le.shadowNormalBias=ne.normalBias,le.shadowRadius=ne.radius,le.shadowMapSize=ne.mapSize,le.shadowCameraNear=ne.camera.near,le.shadowCameraFar=ne.camera.far,s.pointShadow[g]=le,s.pointShadowMap[g]=re,s.pointShadowMatrix[g]=z.shadow.matrix,N++}s.point[g]=W,g++}else if(z.isHemisphereLight){let W=e.get(z);W.skyColor.copy(z.color).multiplyScalar(oe),W.groundColor.copy(z.groundColor).multiplyScalar(oe),s.hemi[R]=W,R++}}L>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Fe.LTC_FLOAT_1,s.rectAreaLTC2=Fe.LTC_FLOAT_2):(s.rectAreaLTC1=Fe.LTC_HALF_1,s.rectAreaLTC2=Fe.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=_,s.ambient[2]=b;let H=s.hash;(H.sunLength!==y||H.directionalLength!==S||H.pointLength!==g||H.spotLength!==A||H.rectAreaLength!==L||H.hemiLength!==R||H.numSunShadows!==x||H.numDirectionalShadows!==D||H.numPointShadows!==N||H.numSpotShadows!==M||H.numSpotMaps!==P||H.numLightProbes!==F)&&(s.sun.length=y,s.directional.length=S,s.spot.length=A,s.rectArea.length=L,s.point.length=g,s.hemi.length=R,s.sunShadow.length=x,s.sunShadowMap.length=x,s.sunShadowMatrix.length=C,s.sunShadowCascade.length=C,s.directionalShadow.length=D,s.directionalShadowMap.length=D,s.directionalShadowMatrix.length=D,s.pointShadow.length=N,s.pointShadowMap.length=N,s.pointShadowMatrix.length=N,s.spotShadow.length=M,s.spotShadowMap.length=M,s.spotLightMatrix.length=M+P-X,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=X,s.numLightProbes=F,H.sunLength=y,H.directionalLength=S,H.pointLength=g,H.spotLength=A,H.rectAreaLength=L,H.hemiLength=R,H.numSunShadows=x,H.numDirectionalShadows=D,H.numPointShadows=N,H.numSpotShadows=M,H.numSpotMaps=P,H.numLightProbes=F,s.version=iC++)}function p(m,v){let _=0,b=0,y=0,x=0,C=0,S=0,g=v.matrixWorldInverse;for(let A=0,L=m.length;A<L;A++){let R=m[A];if(R.isSunLight){let D=s.sun[_];D.direction.setFromMatrixPosition(R.matrixWorld),D.direction.transformDirection(g),_++}else if(R.isDirectionalLight){let D=s.directional[b];D.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(g),b++}else if(R.isSpotLight){let D=s.spot[x];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(g),D.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(o),D.direction.transformDirection(g),x++}else if(R.isRectAreaLight){let D=s.rectArea[C];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(g),c.identity(),l.copy(R.matrixWorld),l.premultiply(g),c.extractRotation(l),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),D.halfWidth.applyMatrix4(c),D.halfHeight.applyMatrix4(c),C++}else if(R.isPointLight){let D=s.point[y];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(g),y++}else if(R.isHemisphereLight){let D=s.hemi[S];D.direction.setFromMatrixPosition(R.matrixWorld),D.direction.transformDirection(g),S++}}}return{setup:d,setupView:p,state:s}}function fb(r){let e=new sC(r),t=[],s=[],o=[];function l(_){v.camera=_,t.length=0,s.length=0,o.length=0}function c(_){_.isLightProbeGrid?o.push(_):t.push(_)}function d(_){s.push(_)}function p(){e.setup(t),o.sort((_,b)=>_.priority-b.priority||_.id-b.id)}function m(_){e.setupView(t,_)}let v={lightsArray:t,shadowsArray:s,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:v,setupLights:p,setupLightsView:m,pushLight:c,pushShadow:d}}function oC(r){let e=new WeakMap;function t(o,l=0){let c=e.get(o),d;return c===void 0?(d=new fb(r),e.set(o,[d])):l>=c.length?(d=new fb(r),c.push(d)):d=c[l],d}function s(){e=new WeakMap}return{get:t,dispose:s}}var aC=\`void main() {
	gl_Position = vec4( position, 1.0 );
}\`,lC=\`uniform sampler2D shadow_pass;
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
}\`,uC=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],cC=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],db=new Vt,tu=new Q,Om=new Q;function fC(r,e,t){let s=new fo,o=new vt,l=new vt,c=new on,d=new lf,p=new uf,m={},v=t.maxTextureSize,_={[Ds]:ui,[ui]:Ds,[qi]:qi},b=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:aC,fragmentShader:lC}),y=b.clone();y.defines.HORIZONTAL_PASS=1;let x=new Xn;x.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new ti(x,b),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let g=this.type;this.render=function(N,M,P){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||N.length===0)return;this.type===Ra&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);let X=r.getRenderTarget(),F=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),k=r.state;k.setBlending(go),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let q=g!==this.type;q&&M.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(J=>J.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,J=N.length;z<J;z++){let oe=N[z],U=oe.shadow;if(U===void 0){Je("WebGLShadowMap:",oe,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;o.copy(U.mapSize);let re=U.getFrameExtents();o.multiply(re),l.copy(U.mapSize),(o.x>v||o.y>v)&&(o.x>v&&(l.x=Math.floor(v/re.x),o.x=l.x*re.x,U.mapSize.x=l.x),o.y>v&&(l.y=Math.floor(v/re.y),o.y=l.y*re.y,U.mapSize.y=l.y));let W=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||q===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ls){if(oe.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new li(o.x,o.y,{format:ks,type:ur,minFilter:mn,magFilter:mn,generateMipmaps:!1}),U.map.texture.name=oe.name+".shadowMap",U.map.depthTexture=new Jr(o.x,o.y,Yi),U.map.depthTexture.name=oe.name+".shadowMapDepth",U.map.depthTexture.format=Yr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ln,U.map.depthTexture.magFilter=Ln}else oe.isPointLight?(U.map=new iu(o.x),U.map.depthTexture=new zl(o.x,lr)):(U.map=new li(o.x,o.y),U.map.depthTexture=new Jr(o.x,o.y,lr)),U.map.depthTexture.name=oe.name+".shadowMap",U.map.depthTexture.format=Yr,this.type===mo?(U.map.depthTexture.compareFunction=W?Mm:xm,U.map.depthTexture.minFilter=mn,U.map.depthTexture.magFilter=mn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ln,U.map.depthTexture.magFilter=Ln);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==o.x||U.map.height!==o.y)&&U.map.setSize(o.x,o.y);let ne=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();oe.isPointLight!==!0&&U.updateMatrices(oe,P);let le=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:P.layers;for(let me=0;me<ne;me++){let ge=U.getCamera(me);if(oe.isPointLight){let K=U.camera,ve=U.matrix,Ie=oe.distance||K.far;Ie!==K.far&&(K.far=Ie,K.updateProjectionMatrix()),tu.setFromMatrixPosition(oe.matrixWorld),K.position.copy(tu),Om.copy(K.position),Om.add(uC[me]),K.up.copy(cC[me]),K.lookAt(Om),K.updateMatrixWorld(),ve.makeTranslation(-tu.x,-tu.y,-tu.z),db.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),U._frustum.setFromProjectionMatrix(db,K.coordinateSystem,K.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,me),r.clear();else{me===0&&(r.setRenderTarget(U.map),r.clear());let K=U.getViewport(me);c.set(l.x*K.x,l.y*K.y,l.x*K.z,l.y*K.w),k.viewport(c)}s=U.getFrustum(me),R(M,P,ge,oe,le,this.type)}U.isPointLightShadow!==!0&&this.type===Ls&&A(U,P),U.needsUpdate=!1}g=this.type,S.needsUpdate=!1,r.setRenderTarget(X,F,H)};function A(N,M){let P=e.update(C);b.defines.VSM_SAMPLES!==N.blurSamples&&(b.defines.VSM_SAMPLES=N.blurSamples,y.defines.VSM_SAMPLES=N.blurSamples,b.needsUpdate=!0,y.needsUpdate=!0),N.mapPass===null?N.mapPass=new li(o.x,o.y,{format:ks,type:ur}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),b.uniforms.shadow_pass.value=N.map.depthTexture,b.uniforms.resolution.value.set(N.map.width,N.map.height),b.uniforms.radius.value=N.radius,r.setRenderTarget(N.mapPass),r.clear(),r.renderBufferDirect(M,null,P,b,C,null),y.uniforms.shadow_pass.value=N.mapPass.texture,y.uniforms.resolution.value.set(N.map.width,N.map.height),y.uniforms.radius.value=N.radius,r.setRenderTarget(N.map),r.clear(),r.renderBufferDirect(M,null,P,y,C,null)}function L(N,M,P,X){let F=null,H=P.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(H!==void 0)F=H;else if(F=P.isPointLight===!0?p:d,r.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let k=F.uuid,q=M.uuid,z=m[k];z===void 0&&(z={},m[k]=z);let J=z[q];J===void 0&&(J=F.clone(),z[q]=J,M.addEventListener("dispose",D)),F=J}if(F.visible=M.visible,F.wireframe=M.wireframe,X===Ls?F.side=M.shadowSide!==null?M.shadowSide:M.side:F.side=M.shadowSide!==null?M.shadowSide:_[M.side],F.alphaMap=M.alphaMap,F.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,F.map=M.map,F.clipShadows=M.clipShadows,F.clippingPlanes=M.clippingPlanes,F.clipIntersection=M.clipIntersection,F.displacementMap=M.displacementMap,F.displacementScale=M.displacementScale,F.displacementBias=M.displacementBias,F.wireframeLinewidth=M.wireframeLinewidth,F.linewidth=M.linewidth,P.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let k=r.properties.get(F);k.light=P}return F}function R(N,M,P,X,F,H){if(N.visible===!1)return;if(N.layers.test(F)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&H===Ls)&&(!N.frustumCulled||N.intersectsFrustum(s))){N.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,N.matrixWorld);let z=e.update(N),J=N.material;if(Array.isArray(J)){let oe=z.groups;for(let U=0,re=oe.length;U<re;U++){let W=oe[U],ne=J[W.materialIndex];if(ne&&ne.visible){let le=L(N,ne,X,H);N.onBeforeShadow(r,N,M,P,z,le,W),r.renderBufferDirect(P,null,z,le,N,W),N.onAfterShadow(r,N,M,P,z,le,W)}}}else if(J.visible){let oe=L(N,J,X,H);N.onBeforeShadow(r,N,M,P,z,oe,null),r.renderBufferDirect(P,null,z,oe,N,null),N.onAfterShadow(r,N,M,P,z,oe,null)}}let q=N.children;for(let z=0,J=q.length;z<J;z++)R(q[z],M,P,X,F,H)}function D(N){N.target.removeEventListener("dispose",D);for(let P in m){let X=m[P],F=N.target.uuid;F in X&&(X[F].dispose(),delete X[F])}}}function dC(r,e){function t(){let B=!1,fe=new on,ae=null,Ae=new on(0,0,0,0);return{setMask:function(Se){ae!==Se&&!B&&(r.colorMask(Se,Se,Se,Se),ae=Se)},setLocked:function(Se){B=Se},setClear:function(Se,Me,Ve,ot,ye){ye===!0&&(Se*=ot,Me*=ot,Ve*=ot),fe.set(Se,Me,Ve,ot),Ae.equals(fe)===!1&&(r.clearColor(Se,Me,Ve,ot),Ae.copy(fe))},reset:function(){B=!1,ae=null,Ae.set(-1,0,0,0)}}}function s(){let B=!1,fe=!1,ae=null,Ae=null,Se=null;return{setReversed:function(Me){if(fe!==Me){let Ve=e.get("EXT_clip_control");Me?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),fe=Me;let ot=Se;Se=null,this.setClear(ot)}},getReversed:function(){return fe},setTest:function(Me){Me?Le(r.DEPTH_TEST):Ke(r.DEPTH_TEST)},setMask:function(Me){ae!==Me&&!B&&(r.depthMask(Me),ae=Me)},setFunc:function(Me){if(fe&&(Me=B_[Me]),Ae!==Me){switch(Me){case Vc:r.depthFunc(r.NEVER);break;case Gc:r.depthFunc(r.ALWAYS);break;case Wc:r.depthFunc(r.LESS);break;case ba:r.depthFunc(r.LEQUAL);break;case Xc:r.depthFunc(r.EQUAL);break;case qc:r.depthFunc(r.GEQUAL);break;case $c:r.depthFunc(r.GREATER);break;case Yc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ae=Me}},setLocked:function(Me){B=Me},setClear:function(Me){Se!==Me&&(Se=Me,fe&&(Me=1-Me),r.clearDepth(Me))},reset:function(){B=!1,ae=null,Ae=null,Se=null,fe=!1}}}function o(){let B=!1,fe=null,ae=null,Ae=null,Se=null,Me=null,Ve=null,ot=null,ye=null;return{setTest:function(Xe){B||(Xe?Le(r.STENCIL_TEST):Ke(r.STENCIL_TEST))},setMask:function(Xe){fe!==Xe&&!B&&(r.stencilMask(Xe),fe=Xe)},setFunc:function(Xe,rt,Pe){(ae!==Xe||Ae!==rt||Se!==Pe)&&(r.stencilFunc(Xe,rt,Pe),ae=Xe,Ae=rt,Se=Pe)},setOp:function(Xe,rt,Pe){(Me!==Xe||Ve!==rt||ot!==Pe)&&(r.stencilOp(Xe,rt,Pe),Me=Xe,Ve=rt,ot=Pe)},setLocked:function(Xe){B=Xe},setClear:function(Xe){ye!==Xe&&(r.clearStencil(Xe),ye=Xe)},reset:function(){B=!1,fe=null,ae=null,Ae=null,Se=null,Me=null,Ve=null,ot=null,ye=null}}}let l=new t,c=new s,d=new o,p={},m=new WeakMap,v={},_={},b={},y=new WeakMap,x=[],C=null,S=!1,g=null,A=null,L=null,R=null,D=null,N=null,M=null,P=new xt(0,0,0),X=0,F=!1,H=null,k=null,q=null,z=null,J=null,oe=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,re=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\\d)/.exec(W)[1]),U=re>=1):W.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\\d)/.exec(W)[1]),U=re>=2);let ne=null,le={},me=r.getParameter(r.SCISSOR_BOX),ge=r.getParameter(r.VIEWPORT),K=new on().fromArray(me),ve=new on().fromArray(ge);function Ie(B,fe,ae,Ae){let Se=new Uint8Array(4),Me=r.createTexture();r.bindTexture(B,Me),r.texParameteri(B,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(B,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ve=0;Ve<ae;Ve++)B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?r.texImage3D(fe,0,r.RGBA,1,1,Ae,0,r.RGBA,r.UNSIGNED_BYTE,Se):r.texImage2D(fe+Ve,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Se);return Me}let We={};We[r.TEXTURE_2D]=Ie(r.TEXTURE_2D,r.TEXTURE_2D,1),We[r.TEXTURE_CUBE_MAP]=Ie(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[r.TEXTURE_2D_ARRAY]=Ie(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),We[r.TEXTURE_3D]=Ie(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),d.setClear(0),Le(r.DEPTH_TEST),c.setFunc(ba),Wt(!1),Dt(em),Le(r.CULL_FACE),Gt(go);function Le(B){v[B]!==!0&&(r.enable(B),v[B]=!0)}function Ke(B){v[B]!==!1&&(r.disable(B),v[B]=!1)}function Tt(B,fe){return b[B]!==fe?(r.bindFramebuffer(B,fe),b[B]=fe,B===r.DRAW_FRAMEBUFFER&&(b[r.FRAMEBUFFER]=fe),B===r.FRAMEBUFFER&&(b[r.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ge(B,fe){let ae=x,Ae=!1;if(B){ae=y.get(fe),ae===void 0&&(ae=[],y.set(fe,ae));let Se=B.textures;if(ae.length!==Se.length||ae[0]!==r.COLOR_ATTACHMENT0){for(let Me=0,Ve=Se.length;Me<Ve;Me++)ae[Me]=r.COLOR_ATTACHMENT0+Me;ae.length=Se.length,Ae=!0}}else ae[0]!==r.BACK&&(ae[0]=r.BACK,Ae=!0);Ae&&r.drawBuffers(ae)}function ut(B){return C!==B?(r.useProgram(B),C=B,!0):!1}let it={[vo]:r.FUNC_ADD,[c_]:r.FUNC_SUBTRACT,[f_]:r.FUNC_REVERSE_SUBTRACT};it[d_]=r.MIN,it[h_]=r.MAX;let st={[p_]:r.ZERO,[m_]:r.ONE,[g_]:r.SRC_COLOR,[sm]:r.SRC_ALPHA,[b_]:r.SRC_ALPHA_SATURATE,[__]:r.DST_COLOR,[v_]:r.DST_ALPHA,[Mf]:r.ONE_MINUS_SRC_COLOR,[om]:r.ONE_MINUS_SRC_ALPHA,[wf]:r.ONE_MINUS_DST_COLOR,[y_]:r.ONE_MINUS_DST_ALPHA,[S_]:r.CONSTANT_COLOR,[x_]:r.ONE_MINUS_CONSTANT_COLOR,[M_]:r.CONSTANT_ALPHA,[w_]:r.ONE_MINUS_CONSTANT_ALPHA};function Gt(B,fe,ae,Ae,Se,Me,Ve,ot,ye,Xe){if(B===go){S===!0&&(Ke(r.BLEND),S=!1);return}if(S===!1&&(Le(r.BLEND),S=!0),B!==xf){if(B!==g||Xe!==F){if((A!==vo||D!==vo)&&(r.blendEquation(r.FUNC_ADD),A=vo,D=vo),Xe)switch(B){case Pa:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case nm:r.blendFunc(r.ONE,r.ONE);break;case im:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case rm:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:et("WebGLState: Invalid blending: ",B);break}else switch(B){case Pa:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case nm:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case im:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rm:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",B);break}L=null,R=null,N=null,M=null,P.set(0,0,0),X=0,g=B,F=Xe}return}Se=Se||fe,Me=Me||ae,Ve=Ve||Ae,(fe!==A||Se!==D)&&(r.blendEquationSeparate(it[fe],it[Se]),A=fe,D=Se),(ae!==L||Ae!==R||Me!==N||Ve!==M)&&(r.blendFuncSeparate(st[ae],st[Ae],st[Me],st[Ve]),L=ae,R=Ae,N=Me,M=Ve),(ot.equals(P)===!1||ye!==X)&&(r.blendColor(ot.r,ot.g,ot.b,ye),P.copy(ot),X=ye),g=B,F=!1}function Lt(B,fe){B.side===qi?Ke(r.CULL_FACE):Le(r.CULL_FACE);let ae=B.side===ui;fe&&(ae=!ae),Wt(ae),B.blending===Pa&&B.transparent===!1?Gt(go):Gt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),c.setFunc(B.depthFunc),c.setTest(B.depthTest),c.setMask(B.depthWrite),l.setMask(B.colorWrite);let Ae=B.stencilWrite;d.setTest(Ae),Ae&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Bt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Le(r.SAMPLE_ALPHA_TO_COVERAGE):Ke(r.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(B){H!==B&&(B?r.frontFace(r.CW):r.frontFace(r.CCW),H=B)}function Dt(B){B!==l_?(Le(r.CULL_FACE),B!==k&&(B===em?r.cullFace(r.BACK):B===u_?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ke(r.CULL_FACE),k=B}function Yn(B){B!==q&&(U&&r.lineWidth(B),q=B)}function Bt(B,fe,ae){B?(Le(r.POLYGON_OFFSET_FILL),(z!==fe||J!==ae)&&(z=fe,J=ae,c.getReversed()&&(fe=-fe,ae=-ae),r.polygonOffset(fe,ae))):Ke(r.POLYGON_OFFSET_FILL)}function ln(B){B?Le(r.SCISSOR_TEST):Ke(r.SCISSOR_TEST)}function kn(B){B===void 0&&(B=r.TEXTURE0+oe-1),ne!==B&&(r.activeTexture(B),ne=B)}function jn(B,fe,ae){ae===void 0&&(ne===null?ae=r.TEXTURE0+oe-1:ae=ne);let Ae=le[ae];Ae===void 0&&(Ae={type:void 0,texture:void 0},le[ae]=Ae),(Ae.type!==B||Ae.texture!==fe)&&(ne!==ae&&(r.activeTexture(ae),ne=ae),r.bindTexture(B,fe||We[B]),Ae.type=B,Ae.texture=fe)}function G(){let B=le[ne];B!==void 0&&B.type!==void 0&&(r.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Fn(){try{r.compressedTexImage2D(...arguments)}catch(B){et("WebGLState:",B)}}function At(){try{r.compressedTexImage3D(...arguments)}catch(B){et("WebGLState:",B)}}function at(){try{r.texSubImage2D(...arguments)}catch(B){et("WebGLState:",B)}}function Re(){try{r.texSubImage3D(...arguments)}catch(B){et("WebGLState:",B)}}function un(){try{r.compressedTexSubImage2D(...arguments)}catch(B){et("WebGLState:",B)}}function qe(){try{r.compressedTexSubImage3D(...arguments)}catch(B){et("WebGLState:",B)}}function Ye(){try{r.texStorage2D(...arguments)}catch(B){et("WebGLState:",B)}}function I(){try{r.texStorage3D(...arguments)}catch(B){et("WebGLState:",B)}}function T(){try{r.texImage2D(...arguments)}catch(B){et("WebGLState:",B)}}function j(){try{r.texImage3D(...arguments)}catch(B){et("WebGLState:",B)}}function pe(B){return _[B]!==void 0?_[B]:r.getParameter(B)}function de(B,fe){_[B]!==fe&&(r.pixelStorei(B,fe),_[B]=fe)}function Te(B){K.equals(B)===!1&&(r.scissor(B.x,B.y,B.z,B.w),K.copy(B))}function Ce(B){ve.equals(B)===!1&&(r.viewport(B.x,B.y,B.z,B.w),ve.copy(B))}function ue(B,fe){let ae=m.get(fe);ae===void 0&&(ae=new WeakMap,m.set(fe,ae));let Ae=ae.get(B);Ae===void 0&&(Ae=r.getUniformBlockIndex(fe,B.name),r.uniformBlockBinding(fe,Ae,Ae),ae.set(B,Ae))}function ce(B,fe,ae){let Se=m.get(fe).get(B);p[Se]!==ae&&(r.bindBufferBase(r.UNIFORM_BUFFER,Se,ae),p[Se]=ae)}function Ee(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),c.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),v={},_={},ne=null,le={},b={},p={},y=new WeakMap,x=[],C=null,S=!1,g=null,A=null,L=null,R=null,D=null,N=null,M=null,P=new xt(0,0,0),X=0,F=!1,H=null,k=null,q=null,z=null,J=null,K.set(0,0,r.canvas.width,r.canvas.height),ve.set(0,0,r.canvas.width,r.canvas.height),l.reset(),c.reset(),d.reset()}return{buffers:{color:l,depth:c,stencil:d},enable:Le,disable:Ke,bindFramebuffer:Tt,drawBuffers:Ge,useProgram:ut,setBlending:Gt,setMaterial:Lt,setFlipSided:Wt,setCullFace:Dt,setLineWidth:Yn,setPolygonOffset:Bt,setScissorTest:ln,activeTexture:kn,bindTexture:jn,unbindTexture:G,compressedTexImage2D:Fn,compressedTexImage3D:At,texImage2D:T,texImage3D:j,pixelStorei:de,getParameter:pe,updateUBOMapping:ue,uniformBlockBinding:ce,texStorage2D:Ye,texStorage3D:I,texSubImage2D:at,texSubImage3D:Re,compressedTexSubImage2D:un,compressedTexSubImage3D:qe,scissor:Te,viewport:Ce,reset:Ee}}function hC(r,e,t,s,o,l,c){let d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new vt,v=new WeakMap,_=new Set,b,y=new WeakMap,x=new Set,C=new FinalizationRegistry(I=>x.delete(I)),S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return S?new OffscreenCanvas(I,T):Pl("canvas")}function A(I,T,j){let pe=1,de=Ye(I);if((de.width>j||de.height>j)&&(pe=j/Math.max(de.width,de.height)),pe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Te=Math.floor(pe*de.width),Ce=Math.floor(pe*de.height);b===void 0&&(b=g(Te,Ce));let ue=T?g(Te,Ce):b;return ue.width=Te,ue.height=Ce,ue.getContext("2d").drawImage(I,0,0,Te,Ce),Je("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Te+"x"+Ce+")."),ue}else return"data"in I&&Je("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),I;return I}function L(I){return I.generateMipmaps}function R(I){r.generateMipmap(I)}function D(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function N(I,T,j,pe,de,Te=!1){if(I!==null){if(r[I]!==void 0)return r[I];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ce;pe&&(Ce=e.get("EXT_texture_norm16"),Ce||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=T;if(T===r.RED&&(j===r.FLOAT&&(ue=r.R32F),j===r.HALF_FLOAT&&(ue=r.R16F),j===r.UNSIGNED_BYTE&&(ue=r.R8),j===r.UNSIGNED_SHORT&&Ce&&(ue=Ce.R16_EXT),j===r.SHORT&&Ce&&(ue=Ce.R16_SNORM_EXT)),T===r.RED_INTEGER&&(j===r.UNSIGNED_BYTE&&(ue=r.R8UI),j===r.UNSIGNED_SHORT&&(ue=r.R16UI),j===r.UNSIGNED_INT&&(ue=r.R32UI),j===r.BYTE&&(ue=r.R8I),j===r.SHORT&&(ue=r.R16I),j===r.INT&&(ue=r.R32I)),T===r.RG&&(j===r.FLOAT&&(ue=r.RG32F),j===r.HALF_FLOAT&&(ue=r.RG16F),j===r.UNSIGNED_BYTE&&(ue=r.RG8),j===r.UNSIGNED_SHORT&&Ce&&(ue=Ce.RG16_EXT),j===r.SHORT&&Ce&&(ue=Ce.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(j===r.UNSIGNED_BYTE&&(ue=r.RG8UI),j===r.UNSIGNED_SHORT&&(ue=r.RG16UI),j===r.UNSIGNED_INT&&(ue=r.RG32UI),j===r.BYTE&&(ue=r.RG8I),j===r.SHORT&&(ue=r.RG16I),j===r.INT&&(ue=r.RG32I)),T===r.RGB_INTEGER&&(j===r.UNSIGNED_BYTE&&(ue=r.RGB8UI),j===r.UNSIGNED_SHORT&&(ue=r.RGB16UI),j===r.UNSIGNED_INT&&(ue=r.RGB32UI),j===r.BYTE&&(ue=r.RGB8I),j===r.SHORT&&(ue=r.RGB16I),j===r.INT&&(ue=r.RGB32I)),T===r.RGBA_INTEGER&&(j===r.UNSIGNED_BYTE&&(ue=r.RGBA8UI),j===r.UNSIGNED_SHORT&&(ue=r.RGBA16UI),j===r.UNSIGNED_INT&&(ue=r.RGBA32UI),j===r.BYTE&&(ue=r.RGBA8I),j===r.SHORT&&(ue=r.RGBA16I),j===r.INT&&(ue=r.RGBA32I)),T===r.RGB&&(j===r.UNSIGNED_SHORT&&Ce&&(ue=Ce.RGB16_EXT),j===r.SHORT&&Ce&&(ue=Ce.RGB16_SNORM_EXT),j===r.UNSIGNED_INT_5_9_9_9_REV&&(ue=r.RGB9_E5),j===r.UNSIGNED_INT_10F_11F_11F_REV&&(ue=r.R11F_G11F_B10F)),T===r.RGBA){let ce=Te?Cl:gt.getTransfer(de);j===r.FLOAT&&(ue=r.RGBA32F),j===r.HALF_FLOAT&&(ue=r.RGBA16F),j===r.UNSIGNED_BYTE&&(ue=ce===Ft?r.SRGB8_ALPHA8:r.RGBA8),j===r.UNSIGNED_SHORT&&Ce&&(ue=Ce.RGBA16_EXT),j===r.SHORT&&Ce&&(ue=Ce.RGBA16_SNORM_EXT),j===r.UNSIGNED_SHORT_4_4_4_4&&(ue=r.RGBA4),j===r.UNSIGNED_SHORT_5_5_5_1&&(ue=r.RGB5_A1)}return(ue===r.R16F||ue===r.R32F||ue===r.RG16F||ue===r.RG32F||ue===r.RGBA16F||ue===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function M(I,T){let j;return I?T===null||T===lr||T===_o?j=r.DEPTH24_STENCIL8:T===Yi?j=r.DEPTH32F_STENCIL8:T===Na&&(j=r.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===lr||T===_o?j=r.DEPTH_COMPONENT24:T===Yi?j=r.DEPTH_COMPONENT32F:T===Na&&(j=r.DEPTH_COMPONENT16),j}function P(I,T){return L(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ln&&I.minFilter!==mn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function X(I){let T=new WeakRef(I);s.get(I).__ref=T,x.add(T),C.register(I,T,T)}function F(I){let T=s.get(I).__ref;T!==void 0&&(x.delete(T),C.unregister(T))}function H(I){q(I.target)}function k(I){z(I.target)}function q(I){I.removeEventListener("dispose",H),F(I),oe(I),I.isVideoTexture&&v.delete(I),I.isHTMLTexture&&_.delete(I)}function z(I){I.removeEventListener("dispose",k),F(I),re(I)}function J(){for(let I of x){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):q(T))}x.clear(),_.clear()}function oe(I){let T=s.get(I);if(T.__webglInit===void 0)return;let j=I.source,pe=y.get(j);if(pe){let de=pe[T.__cacheKey];de.usedTimes--,de.usedTimes===0&&U(I),Object.keys(pe).length===0&&y.delete(j)}s.remove(I)}function U(I){let T=s.get(I);r.deleteTexture(T.__webglTexture);let j=I.source,pe=y.get(j);delete pe[T.__cacheKey],c.memory.textures--}function re(I){let T=s.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=I.depthTexture;if(j&&j.renderTarget===I&&q(j),I.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let Te=0;Te<T.__webglFramebuffer[de].length;Te++)r.deleteFramebuffer(T.__webglFramebuffer[de][Te]);else r.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)r.deleteFramebuffer(T.__webglFramebuffer[de]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let pe=I.textures;for(let de=0,Te=pe.length;de<Te;de++){let Ce=s.get(pe[de]);Ce.__webglTexture&&(r.deleteTexture(Ce.__webglTexture),c.memory.textures--),s.remove(pe[de])}s.remove(I)}let W=0;function ne(){W=0}function le(){return W}function me(I){W=I}function ge(){let I=W;return I>=o.maxTextures&&Je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+o.maxTextures),W+=1,I}function K(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ve(I,T){let j=s.get(I);if(I.isVideoTexture&&un(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&j.__version!==I.version){let pe=I.image;if(pe===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(j,I,T);return}}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,j.__webglTexture,r.TEXTURE0+T)}function Ie(I,T){let j=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){Lt(j,I,T);return}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,j.__webglTexture,r.TEXTURE0+T)}function We(I,T){let j=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){Lt(j,I,T);return}t.bindTexture(r.TEXTURE_3D,j.__webglTexture,r.TEXTURE0+T)}function Le(I,T){let j=s.get(I);if(I.version>0&&j.__version!==I.version){Wt(j,I,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture,r.TEXTURE0+T)}let Ke={[jc]:r.REPEAT,[Tr]:r.CLAMP_TO_EDGE,[Zc]:r.MIRRORED_REPEAT},Tt={[Ln]:r.NEAREST,[A_]:r.NEAREST_MIPMAP_NEAREST,[$l]:r.NEAREST_MIPMAP_LINEAR,[mn]:r.LINEAR,[Af]:r.LINEAR_MIPMAP_NEAREST,[Kr]:r.LINEAR_MIPMAP_LINEAR},Ge={[I_]:r.NEVER,[wm]:r.ALWAYS,[N_]:r.LESS,[xm]:r.LEQUAL,[L_]:r.EQUAL,[Mm]:r.GEQUAL,[D_]:r.GREATER,[k_]:r.NOTEQUAL};function ut(I,T){if(T.type===Yi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===mn||T.magFilter===Af||T.magFilter===$l||T.magFilter===Kr||T.minFilter===mn||T.minFilter===Af||T.minFilter===$l||T.minFilter===Kr)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,Ke[T.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,Ke[T.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,Ke[T.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,Tt[T.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,Tt[T.minFilter]),T.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,Ge[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ln||T.minFilter!==$l&&T.minFilter!==Kr||T.type===Yi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function it(I,T){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",H),X(T));let pe=T.source,de=y.get(pe);de===void 0&&(de={},y.set(pe,de));let Te=K(T);if(Te!==I.__cacheKey){de[Te]===void 0&&(de[Te]={texture:r.createTexture(),usedTimes:0},c.memory.textures++,j=!0),de[Te].usedTimes++;let Ce=de[I.__cacheKey];Ce!==void 0&&(de[I.__cacheKey].usedTimes--,Ce.usedTimes===0&&U(T)),I.__cacheKey=Te,I.__webglTexture=de[Te].texture}return j}function st(I,T,j){return Math.floor(Math.floor(I/j)/T)}function Gt(I,T,j,pe){let Te=I.updateRanges;if(Te.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,j,pe,T.data);else{Te.sort((B,fe)=>B.start-fe.start);let Ce=0;for(let B=1;B<Te.length;B++){let fe=Te[Ce],ae=Te[B],Ae=fe.start+fe.count,Se=st(ae.start,T.width,4),Me=st(fe.start,T.width,4);ae.start<=Ae+1&&Se===Me&&st(ae.start+ae.count-1,T.width,4)===Se?fe.count=Math.max(fe.count,ae.start+ae.count-fe.start):(++Ce,Te[Ce]=ae)}Te.length=Ce+1;let ue=t.getParameter(r.UNPACK_ROW_LENGTH),ce=t.getParameter(r.UNPACK_SKIP_PIXELS),Ee=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let B=0,fe=Te.length;B<fe;B++){let ae=Te[B],Ae=Math.floor(ae.start/4),Se=Math.ceil(ae.count/4),Me=Ae%T.width,Ve=Math.floor(Ae/T.width),ot=Se,ye=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(r.TEXTURE_2D,0,Me,Ve,ot,ye,j,pe,T.data)}I.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,ue),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ee)}}function Lt(I,T,j){let pe=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=r.TEXTURE_3D);let de=it(I,T),Te=T.source;t.bindTexture(pe,I.__webglTexture,r.TEXTURE0+j);let Ce=s.get(Te);if(Te.version!==Ce.__version||de===!0){if(t.activeTexture(r.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ye=gt.getPrimaries(gt.workingColorSpace),Xe=T.colorSpace===es?null:gt.getPrimaries(T.colorSpace),rt=T.colorSpace===es||ye===Xe?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let ce=A(T.image,!1,o.maxTextureSize);ce=qe(T,ce);let Ee=l.convert(T.format,T.colorSpace),B=l.convert(T.type),fe=N(T.internalFormat,Ee,B,T.normalized,T.colorSpace,T.isVideoTexture);ut(pe,T);let ae,Ae=T.mipmaps,Se=T.isVideoTexture!==!0,Me=Ce.__version===void 0||de===!0,Ve=Te.dataReady,ot=P(T,ce);if(T.isDepthTexture)fe=M(T.format===Qr,T.type),Me&&(Se?t.texStorage2D(r.TEXTURE_2D,1,fe,ce.width,ce.height):t.texImage2D(r.TEXTURE_2D,0,fe,ce.width,ce.height,0,Ee,B,null));else if(T.isDataTexture)if(Ae.length>0){Se&&Me&&t.texStorage2D(r.TEXTURE_2D,ot,fe,Ae[0].width,Ae[0].height);for(let ye=0,Xe=Ae.length;ye<Xe;ye++)ae=Ae[ye],Se?Ve&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,ae.width,ae.height,Ee,B,ae.data):t.texImage2D(r.TEXTURE_2D,ye,fe,ae.width,ae.height,0,Ee,B,ae.data);T.generateMipmaps=!1}else Se?(Me&&t.texStorage2D(r.TEXTURE_2D,ot,fe,ce.width,ce.height),Ve&&Gt(T,ce,Ee,B)):t.texImage2D(r.TEXTURE_2D,0,fe,ce.width,ce.height,0,Ee,B,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&Me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ot,fe,Ae[0].width,Ae[0].height,ce.depth);for(let ye=0,Xe=Ae.length;ye<Xe;ye++)if(ae=Ae[ye],T.format!==Ni)if(Ee!==null)if(Se){if(Ve)if(T.layerUpdates.size>0){let rt=Im(ae.width,ae.height,T.format,T.type);for(let Pe of T.layerUpdates){let Ct=ae.data.subarray(Pe*rt/ae.data.BYTES_PER_ELEMENT,(Pe+1)*rt/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,Pe,ae.width,ae.height,1,Ee,Ct)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,ae.width,ae.height,ce.depth,Ee,ae.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,fe,ae.width,ae.height,ce.depth,0,ae.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ve&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,ae.width,ae.height,ce.depth,Ee,B,ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,fe,ae.width,ae.height,ce.depth,0,Ee,B,ae.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Se&&Me&&t.texStorage2D(r.TEXTURE_2D,ot,fe,Ae[0].width,Ae[0].height);for(let ye=0,Xe=Ae.length;ye<Xe;ye++)ae=Ae[ye],T.format!==Ni?Ee!==null?Se?Ve&&t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,ae.width,ae.height,Ee,ae.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,fe,ae.width,ae.height,0,ae.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ve&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,ae.width,ae.height,Ee,B,ae.data):t.texImage2D(r.TEXTURE_2D,ye,fe,ae.width,ae.height,0,Ee,B,ae.data)}else if(T.isDataArrayTexture)if(Se){if(Me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ot,fe,ce.width,ce.height,ce.depth),Ve)if(T.layerUpdates.size>0){let ye=Im(ce.width,ce.height,T.format,T.type);for(let Xe of T.layerUpdates){let rt=ce.data.subarray(Xe*ye/ce.data.BYTES_PER_ELEMENT,(Xe+1)*ye/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Xe,ce.width,ce.height,1,Ee,B,rt)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ee,B,ce.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,fe,ce.width,ce.height,ce.depth,0,Ee,B,ce.data);else if(T.isData3DTexture)Se?(Me&&t.texStorage3D(r.TEXTURE_3D,ot,fe,ce.width,ce.height,ce.depth),Ve&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ee,B,ce.data)):t.texImage3D(r.TEXTURE_3D,0,fe,ce.width,ce.height,ce.depth,0,Ee,B,ce.data);else if(T.isFramebufferTexture){if(Me)if(Se)t.texStorage2D(r.TEXTURE_2D,ot,fe,ce.width,ce.height);else{let ye=ce.width,Xe=ce.height;for(let rt=0;rt<ot;rt++)t.texImage2D(r.TEXTURE_2D,rt,fe,ye,Xe,0,Ee,B,null),ye>>=1,Xe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){let ye=r.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),ce.parentNode!==ye){ye.appendChild(ce),_.add(T),ye.onpaint=Xe=>{let rt=Xe.changedElements;for(let Pe of _)rt.includes(Pe.image)&&(Pe.needsUpdate=!0)},ye.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ce);else{let rt=r.RGBA,Pe=r.RGBA,Ct=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,rt,Pe,Ct,ce)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Se&&Me){let ye=Ye(Ae[0]);t.texStorage2D(r.TEXTURE_2D,ot,fe,ye.width,ye.height)}for(let ye=0,Xe=Ae.length;ye<Xe;ye++)ae=Ae[ye],Se?Ve&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,Ee,B,ae):t.texImage2D(r.TEXTURE_2D,ye,fe,Ee,B,ae);T.generateMipmaps=!1}else if(Se){if(Me){let ye=Ye(ce);t.texStorage2D(r.TEXTURE_2D,ot,fe,ye.width,ye.height)}Ve&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ee,B,ce)}else t.texImage2D(r.TEXTURE_2D,0,fe,Ee,B,ce);L(T)&&T.mipmapsAutoUpdate===!0&&R(pe),Ce.__version=Te.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Wt(I,T,j){if(T.image.length!==6)return;let pe=it(I,T),de=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+j);let Te=s.get(de);if(de.version!==Te.__version||pe===!0){t.activeTexture(r.TEXTURE0+j);let Ce=gt.getPrimaries(gt.workingColorSpace),ue=T.colorSpace===es?null:gt.getPrimaries(T.colorSpace),ce=T.colorSpace===es||Ce===ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,fe=[];for(let Pe=0;Pe<6;Pe++)!Ee&&!B?fe[Pe]=A(T.image[Pe],!0,o.maxCubemapSize):fe[Pe]=B?T.image[Pe].image:T.image[Pe],fe[Pe]=qe(T,fe[Pe]);let ae=fe[0],Ae=l.convert(T.format,T.colorSpace),Se=l.convert(T.type),Me=N(T.internalFormat,Ae,Se,T.normalized,T.colorSpace),Ve=T.isVideoTexture!==!0,ot=Te.__version===void 0||pe===!0,ye=de.dataReady,Xe=P(T,ae);ut(r.TEXTURE_CUBE_MAP,T);let rt;if(T.isDepthTexture){if(Me=M(T.format===Qr,T.type),ot)if(Ve)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Me,ae.width,ae.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Me,ae.width,ae.height,0,Ae,Se,null)}else if(Ee){Ve&&ot&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Xe,Me,ae.width,ae.height);for(let Pe=0;Pe<6;Pe++){rt=fe[Pe].mipmaps;for(let Ct=0;Ct<rt.length;Ct++){let dn=rt[Ct];T.format!==Ni?Ae!==null?Ve?ye&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ct,0,0,dn.width,dn.height,Ae,dn.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ct,Me,dn.width,dn.height,0,dn.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ct,0,0,dn.width,dn.height,Ae,Se,dn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ct,Me,dn.width,dn.height,0,Ae,Se,dn.data)}}}else{if(rt=T.mipmaps,Ve&&ot){rt.length>0&&Xe++;let Pe=Ye(fe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Xe,Me,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(B){Ve?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,fe[Pe].width,fe[Pe].height,Ae,Se,fe[Pe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Me,fe[Pe].width,fe[Pe].height,0,Ae,Se,fe[Pe].data);for(let Ct=0;Ct<rt.length;Ct++){let yi=rt[Ct].image[Pe].image;Ve?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ct+1,0,0,yi.width,yi.height,Ae,Se,yi.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ct+1,Me,yi.width,yi.height,0,Ae,Se,yi.data)}}else{Ve?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Ae,Se,fe[Pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Me,Ae,Se,fe[Pe]);for(let Ct=0;Ct<rt.length;Ct++){let dn=rt[Ct];Ve?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ct+1,0,0,Ae,Se,dn.image[Pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ct+1,Me,Ae,Se,dn.image[Pe])}}}L(T)&&T.mipmapsAutoUpdate===!0&&R(r.TEXTURE_CUBE_MAP),Te.__version=de.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Dt(I,T,j,pe,de,Te){let Ce=l.convert(j.format,j.colorSpace),ue=l.convert(j.type),ce=N(j.internalFormat,Ce,ue,j.normalized,j.colorSpace),Ee=s.get(T),B=s.get(j);if(B.__renderTarget=T,!Ee.__hasExternalTextures){let fe=Math.max(1,T.width>>Te),ae=Math.max(1,T.height>>Te);de===r.TEXTURE_3D||de===r.TEXTURE_2D_ARRAY?t.texImage3D(de,Te,ce,fe,ae,T.depth,0,Ce,ue,null):t.texImage2D(de,Te,ce,fe,ae,0,Ce,ue,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),Re(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pe,de,B.__webglTexture,0,at(T)):(de===r.TEXTURE_2D||de>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,pe,de,B.__webglTexture,Te),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Yn(I,T,j){if(r.bindRenderbuffer(r.RENDERBUFFER,I),T.depthBuffer){let pe=T.depthTexture,de=pe&&pe.isDepthTexture?pe.type:null,Te=M(T.stencilBuffer,de),Ce=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Re(T)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,at(T),Te,T.width,T.height):j?r.renderbufferStorageMultisample(r.RENDERBUFFER,at(T),Te,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Te,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ce,r.RENDERBUFFER,I)}else{let pe=T.textures;for(let de=0;de<pe.length;de++){let Te=pe[de],Ce=l.convert(Te.format,Te.colorSpace),ue=l.convert(Te.type),ce=N(Te.internalFormat,Ce,ue,Te.normalized,Te.colorSpace);Re(T)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,at(T),ce,T.width,T.height):j?r.renderbufferStorageMultisample(r.RENDERBUFFER,at(T),ce,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ce,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Bt(I,T,j){let pe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=s.get(T.depthTexture);de.__renderTarget=T;let Te=pe?T.depthTexture.image[0]:T.depthTexture.image;(!de.__webglTexture||Te.width!==T.width||Te.height!==T.height)&&(Te.width=T.width,Te.height=T.height,T.depthTexture.needsUpdate=!0),pe?Le(T.depthTexture,0):ve(T.depthTexture,0);let Ce=de.__webglTexture,ue=at(T),ce=pe?r.TEXTURE_CUBE_MAP_POSITIVE_X+j:r.TEXTURE_2D,Ee=T.depthTexture.format===Qr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Yr)Re(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ee,ce,Ce,0,ue):r.framebufferTexture2D(r.FRAMEBUFFER,Ee,ce,Ce,0);else if(T.depthTexture.format===Qr)Re(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ee,ce,Ce,0,ue):r.framebufferTexture2D(r.FRAMEBUFFER,Ee,ce,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(I){let T=s.get(I),j=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let pe=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){let de=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",de)};pe.addEventListener("dispose",de),T.__depthDisposeCallback=de}T.__boundDepthTexture=pe}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let pe=0;pe<6;pe++)Bt(T.__webglFramebuffer[pe],I,pe);else I.texture.mipmaps.length>0?Bt(T.__webglFramebuffer[0],I,0):Bt(T.__webglFramebuffer,I,0);else if(j){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=r.createRenderbuffer(),Yn(T.__webglDepthbuffer[pe],I,!1);else{let de=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer[pe];r.bindRenderbuffer(r.RENDERBUFFER,Te),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,Te)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Yn(T.__webglDepthbuffer,I,!1);else{let de=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Te),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,Te)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function kn(I,T,j){let pe=s.get(I);T!==void 0&&Dt(pe.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),j!==void 0&&ln(I)}function jn(I){let T=I.texture,j=s.get(I),pe=s.get(T);I.addEventListener("dispose",k),X(I);let de=I.textures,Te=I.isWebGLCubeRenderTarget===!0,Ce=de.length>1;if(Ce||(pe.__webglTexture===void 0&&(pe.__webglTexture=r.createTexture()),pe.__version=T.version,c.memory.textures++),Te){j.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0){j.__webglFramebuffer[ue]=[];for(let ce=0;ce<T.mipmaps.length;ce++)j.__webglFramebuffer[ue][ce]=r.createFramebuffer()}else j.__webglFramebuffer[ue]=r.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)j.__webglFramebuffer[ue]=r.createFramebuffer()}else j.__webglFramebuffer=r.createFramebuffer();if(Ce)for(let ue=0,ce=de.length;ue<ce;ue++){let Ee=s.get(de[ue]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=r.createTexture(),c.memory.textures++)}if(I.samples>0&&Re(I)===!1){j.__webglMultisampledFramebuffer=r.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ue=0;ue<de.length;ue++){let ce=de[ue];j.__webglColorRenderbuffer[ue]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,j.__webglColorRenderbuffer[ue]);let Ee=l.convert(ce.format,ce.colorSpace),B=l.convert(ce.type),fe=N(ce.internalFormat,Ee,B,ce.normalized,ce.colorSpace,I.isXRRenderTarget===!0),ae=at(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,fe,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,j.__webglColorRenderbuffer[ue])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=r.createRenderbuffer(),Yn(j.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Te){t.bindTexture(r.TEXTURE_CUBE_MAP,pe.__webglTexture),ut(r.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)Dt(j.__webglFramebuffer[ue][ce],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ce);else Dt(j.__webglFramebuffer[ue],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);L(T)?R(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let ue=0,ce=de.length;ue<ce;ue++){let Ee=de[ue],B=s.get(Ee),fe=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(fe=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(fe,B.__webglTexture),ut(fe,Ee),Dt(j.__webglFramebuffer,I,Ee,r.COLOR_ATTACHMENT0+ue,fe,0),L(Ee)&&R(fe)}t.unbindTexture()}else{let ue=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ue,pe.__webglTexture),ut(ue,T),T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)Dt(j.__webglFramebuffer[ce],I,T,r.COLOR_ATTACHMENT0,ue,ce);else Dt(j.__webglFramebuffer,I,T,r.COLOR_ATTACHMENT0,ue,0);L(T)?R(ue):T.mipmaps.length>0&&r.texParameteri(ue,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ln(I)}function G(I){let T=I.textures;for(let j=0,pe=T.length;j<pe;j++){let de=T[j];if(L(de)&&de.mipmapsAutoUpdate===!0){let Te=D(I),Ce=s.get(de).__webglTexture;t.bindTexture(Te,Ce),R(Te),t.unbindTexture()}}}let Fn=[];function At(I){if(I.samples>0){if(Re(I)===!1){let T=I.textures,j=I.width,pe=I.height,de=r.COLOR_BUFFER_BIT,Te=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ce=s.get(I),ue=T.length>1;if(ue)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ee,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ee,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(de|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(de|=r.STENCIL_BUFFER_BIT)),ue){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);let B=s.get(T[Ee]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,B,0)}r.blitFramebuffer(0,0,j,pe,0,0,j,pe,de,r.NEAREST),p===!0&&(Fn.length=0,Fn.push(r.COLOR_ATTACHMENT0+Ee),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Fn.push(Te),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Fn))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ue)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ee,r.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);let B=s.get(T[Ee]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ce.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ee,r.TEXTURE_2D,B,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&p){let T=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function at(I){return Math.min(o.maxSamples,I.samples)}function Re(I){let T=s.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function un(I){let T=c.render.frame;v.get(I)!==T&&(v.set(I,T),I.update())}function qe(I,T){let j=I.colorSpace,pe=I.format,de=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==lo&&j!==es&&(gt.getTransfer(j)===Ft?(pe!==Ni||de!==ci)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",j)),T}function Ye(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(m.width=I.naturalWidth||I.width,m.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(m.width=I.displayWidth,m.height=I.displayHeight):(m.width=I.width,m.height=I.height),m}this.allocateTextureUnit=ge,this.resetTextureUnits=ne,this.getTextureUnits=le,this.setTextureUnits=me,this.setTexture2D=ve,this.setTexture2DArray=Ie,this.setTexture3D=We,this.setTextureCube=Le,this.rebindTextures=kn,this.setupRenderTarget=jn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Re,this.dispose=J}function pC(r,e){function t(s,o=es){let l,c=gt.getTransfer(o);if(s===ci)return r.UNSIGNED_BYTE;if(s===Rf)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Pf)return r.UNSIGNED_SHORT_5_5_5_1;if(s===vm)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===ym)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===mm)return r.BYTE;if(s===gm)return r.SHORT;if(s===Na)return r.UNSIGNED_SHORT;if(s===Cf)return r.INT;if(s===lr)return r.UNSIGNED_INT;if(s===Yi)return r.FLOAT;if(s===ur)return r.HALF_FLOAT;if(s===_m)return r.ALPHA;if(s===bm)return r.RGB;if(s===Ni)return r.RGBA;if(s===Yr)return r.DEPTH_COMPONENT;if(s===Qr)return r.DEPTH_STENCIL;if(s===La)return r.RED;if(s===If)return r.RED_INTEGER;if(s===ks)return r.RG;if(s===Nf)return r.RG_INTEGER;if(s===Lf)return r.RGBA_INTEGER;if(s===Yl||s===jl||s===Zl||s===Jl)if(c===Ft)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===Yl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Zl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===Yl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===jl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Zl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Jl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Df||s===kf||s===Ff||s===Uf)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===Df)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===kf)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Ff)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Uf)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Of||s===zf||s===Bf||s===Hf||s===Vf||s===Kl||s===Gf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===Of||s===zf)return c===Ft?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===Bf)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(s===Hf)return l.COMPRESSED_R11_EAC;if(s===Vf)return l.COMPRESSED_SIGNED_R11_EAC;if(s===Kl)return l.COMPRESSED_RG11_EAC;if(s===Gf)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Wf||s===Xf||s===qf||s===$f||s===Yf||s===jf||s===Zf||s===Jf||s===Kf||s===Qf||s===ed||s===td||s===nd||s===id)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===Wf)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Xf)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===qf)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===$f)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Yf)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===jf)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Zf)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Jf)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Kf)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Qf)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===ed)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===td)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===nd)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===id)return c===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===rd||s===sd||s===od)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===rd)return c===Ft?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===sd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===od)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===ad||s===ld||s===Ql||s===ud)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===ad)return l.COMPRESSED_RED_RGTC1_EXT;if(s===ld)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ql)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===ud)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===_o?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}var mC=\`
void main() {

	gl_Position = vec4( position, 1.0 );

}\`,gC=\`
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

}\`,Xm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let s=new Bl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,s=new ni({vertexShader:mC,fragmentShader:gC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ti(new ho(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qm=class extends Er{constructor(e,t){super();let s=this,o=null,l=1,c=null,d="local-floor",p=1,m=null,v=null,_=null,b=null,y=null,x=null,C=typeof XRWebGLBinding<"u",S=new Xm,g={},A=t.getContextAttributes(),L=null,R=null,D=[],N=[],M=new vt,P=null,X=null,F=new ai;F.viewport=new on;let H=new ai;H.viewport=new on;let k=[F,H],q=new bf,z=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ve=D[K];return ve===void 0&&(ve=new Ma,D[K]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(K){let ve=D[K];return ve===void 0&&(ve=new Ma,D[K]=ve),ve.getGripSpace()},this.getHand=function(K){let ve=D[K];return ve===void 0&&(ve=new Ma,D[K]=ve),ve.getHandSpace()};function oe(K){let ve=N.indexOf(K.inputSource);if(ve===-1)return;let Ie=D[ve];Ie!==void 0&&(Ie.update(K.inputSource,K.frame,m||c),Ie.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){o.removeEventListener("select",oe),o.removeEventListener("selectstart",oe),o.removeEventListener("selectend",oe),o.removeEventListener("squeeze",oe),o.removeEventListener("squeezestart",oe),o.removeEventListener("squeezeend",oe),o.removeEventListener("end",U),o.removeEventListener("inputsourceschange",re);for(let K=0;K<D.length;K++){let ve=N[K];ve!==null&&(N[K]=null,D[K].disconnect(ve))}z=null,J=null,S.reset();for(let K in g)delete g[K];if(e.setRenderTarget(L),y=null,b=null,_=null,o=null,R=null,ge.stop(),s.isPresenting=!1,e.setPixelRatio(P),e.setSize(M.width,M.height,!1),X!==null){let K=X.camera;K.fov=X.fov,K.zoom=X.zoom,K.updateProjectionMatrix(),X=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){l=K,s.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){d=K,s.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||c},this.setReferenceSpace=function(K){m=K},this.getBaseLayer=function(){return b!==null?b:y},this.getBinding=function(){return _===null&&C&&(_=new XRWebGLBinding(o,t)),_},this.getFrame=function(){return x},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(L=e.getRenderTarget(),o.addEventListener("select",oe),o.addEventListener("selectstart",oe),o.addEventListener("selectend",oe),o.addEventListener("squeeze",oe),o.addEventListener("squeezestart",oe),o.addEventListener("squeezeend",oe),o.addEventListener("end",U),o.addEventListener("inputsourceschange",re),A.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(M),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,We=null,Le=null;A.depth&&(Le=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=A.stencil?Qr:Yr,We=A.stencil?_o:lr);let Ke={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:l};_=this.getBinding(),b=_.createProjectionLayer(Ke),o.updateRenderState({layers:[b]}),e.setPixelRatio(1),e.setSize(b.textureWidth,b.textureHeight,!1),R=new li(b.textureWidth,b.textureHeight,{format:Ni,type:ci,depthTexture:new Jr(b.textureWidth,b.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}else{let Ie={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(o,t,Ie),o.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),R=new li(y.framebufferWidth,y.framebufferHeight,{format:Ni,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(p),m=null,c=await o.requestReferenceSpace(d),ge.setContext(o),ge.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function re(K){for(let ve=0;ve<K.removed.length;ve++){let Ie=K.removed[ve],We=N.indexOf(Ie);We>=0&&(N[We]=null,D[We].disconnect(Ie))}for(let ve=0;ve<K.added.length;ve++){let Ie=K.added[ve],We=N.indexOf(Ie);if(We===-1){for(let Ke=0;Ke<D.length;Ke++)if(Ke>=N.length){N.push(Ie),We=Ke;break}else if(N[Ke]===null){N[Ke]=Ie,We=Ke;break}if(We===-1)break}let Le=D[We];Le&&Le.connect(Ie)}}function W(K,ve){ve===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ve.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let ve=K.near,Ie=K.far;S.texture!==null&&(S.depthNear>0&&(ve=S.depthNear),S.depthFar>0&&(Ie=S.depthFar)),q.near=H.near=F.near=ve,q.far=H.far=F.far=Ie,(z!==q.near||J!==q.far)&&(o.updateRenderState({depthNear:q.near,depthFar:q.far}),z=q.near,J=q.far),q.layers.mask=K.layers.mask|6,F.layers.mask=q.layers.mask&-5,H.layers.mask=q.layers.mask&-3;let We=K.parent,Le=q.cameras;W(q,We);for(let Ke=0;Ke<Le.length;Ke++)W(Le[Ke],We);q.projectionMatrix.copy(F.projectionMatrix),q.projectionMatrixInverse.copy(F.projectionMatrixInverse),X===null&&K.isPerspectiveCamera&&(X={camera:K,fov:K.fov,zoom:K.zoom}),ne(K,q,We)};function ne(K,ve,Ie){Ie===null?K.matrix.copy(ve.matrixWorld):(K.matrix.copy(Ie.matrixWorld),K.matrix.invert(),K.matrix.multiply(ve.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ve.projectionMatrix),K.projectionMatrixInverse.copy(ve.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Kc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(b===null&&y===null))return p},this.setFoveation=function(K){p=K,b!==null&&(b.fixedFoveation=K),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=K)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(q)},this.getCameraTexture=function(K){return g[K]};let le=null;function me(K,ve){if(v=ve.getViewerPose(m||c),x=ve,v!==null){let Ie=v.views;y!==null&&(e.setRenderTargetFramebuffer(R,y.framebuffer),e.setRenderTarget(R));let We=!1;Ie.length!==q.cameras.length&&(q.cameras.length=0,We=!0);for(let Ge=0;Ge<Ie.length;Ge++){let ut=Ie[Ge],it=null;if(y!==null)it=y.getViewport(ut);else{let Gt=_.getViewSubImage(b,ut);it=Gt.viewport,Ge===0&&(e.setRenderTargetTextures(R,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(R))}let st=k[Ge];st===void 0&&(st=new ai,st.layers.enable(Ge),st.viewport=new on,k[Ge]=st),st.matrix.fromArray(ut.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ut.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(it.x,it.y,it.width,it.height),Ge===0&&(q.matrix.copy(st.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),We===!0&&q.cameras.push(st)}let Le=o.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&C){_=s.getBinding();let Ge=_.getDepthInformation(Ie[0]);Ge&&Ge.isValid&&Ge.texture&&S.init(Ge,o.renderState)}if(Le&&Le.includes("camera-access")&&C){e.state.unbindTexture(),_=s.getBinding();for(let Ge=0;Ge<Ie.length;Ge++){let ut=Ie[Ge].camera;if(ut){let it=g[ut];it||(it=new Bl,g[ut]=it);let st=_.getCameraImage(ut);it.sourceTexture=st}}}}for(let Ie=0;Ie<D.length;Ie++){let We=N[Ie],Le=D[Ie];We!==null&&Le!==void 0&&Le.update(We,ve,m||c)}le&&le(K,ve),ve.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ve}),x=null}let ge=new hb;ge.setAnimationLoop(me),this.setAnimationLoop=function(K){le=K},this.dispose=function(){}}},vC=new Vt,Mb=new tt;Mb.set(-1,0,0,0,1,0,0,0,1);function yC(r,e){function t(S,g){S.matrixAutoUpdate===!0&&S.updateMatrix(),g.value.copy(S.matrix)}function s(S,g){g.color.getRGB(S.fogColor.value,Cm(r)),g.isFog?(S.fogNear.value=g.near,S.fogFar.value=g.far):g.isFogExp2&&(S.fogDensity.value=g.density)}function o(S,g,A,L,R){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?l(S,g):g.isMeshLambertMaterial?(l(S,g),g.envMap&&(S.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(l(S,g),_(S,g)):g.isMeshPhongMaterial?(l(S,g),v(S,g),g.envMap&&(S.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(l(S,g),b(S,g),g.isMeshPhysicalMaterial&&y(S,g,R)):g.isMeshMatcapMaterial?(l(S,g),x(S,g)):g.isMeshDepthMaterial?l(S,g):g.isMeshDistanceMaterial?(l(S,g),C(S,g)):g.isMeshNormalMaterial?l(S,g):g.isLineBasicMaterial?(c(S,g),g.isLineDashedMaterial&&d(S,g)):g.isPointsMaterial?p(S,g,A,L):g.isSpriteMaterial?m(S,g):g.isShadowMaterial?(S.color.value.copy(g.color),S.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function l(S,g){S.opacity.value=g.opacity,g.color&&S.diffuse.value.copy(g.color),g.emissive&&S.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(S.map.value=g.map,t(g.map,S.mapTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,t(g.alphaMap,S.alphaMapTransform)),g.bumpMap&&(S.bumpMap.value=g.bumpMap,t(g.bumpMap,S.bumpMapTransform),S.bumpScale.value=g.bumpScale,g.side===ui&&(S.bumpScale.value*=-1)),g.normalMap&&(S.normalMap.value=g.normalMap,t(g.normalMap,S.normalMapTransform),S.normalScale.value.copy(g.normalScale),g.side===ui&&S.normalScale.value.negate()),g.displacementMap&&(S.displacementMap.value=g.displacementMap,t(g.displacementMap,S.displacementMapTransform),S.displacementScale.value=g.displacementScale,S.displacementBias.value=g.displacementBias),g.emissiveMap&&(S.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,S.emissiveMapTransform)),g.specularMap&&(S.specularMap.value=g.specularMap,t(g.specularMap,S.specularMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest);let A=e.get(g),L=A.envMap,R=A.envMapRotation;L&&(S.envMap.value=L,S.envMapRotation.value.setFromMatrix4(vC.makeRotationFromEuler(R)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(Mb),S.reflectivity.value=g.reflectivity,S.ior.value=g.ior,S.refractionRatio.value=g.refractionRatio),g.lightMap&&(S.lightMap.value=g.lightMap,S.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,S.lightMapTransform)),g.aoMap&&(S.aoMap.value=g.aoMap,S.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,S.aoMapTransform))}function c(S,g){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,g.map&&(S.map.value=g.map,t(g.map,S.mapTransform))}function d(S,g){S.dashSize.value=g.dashSize,S.totalSize.value=g.dashSize+g.gapSize,S.scale.value=g.scale}function p(S,g,A,L){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,S.size.value=g.size*A,S.scale.value=L*.5,g.map&&(S.map.value=g.map,t(g.map,S.uvTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,t(g.alphaMap,S.alphaMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest)}function m(S,g){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,S.rotation.value=g.rotation,g.map&&(S.map.value=g.map,t(g.map,S.mapTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,t(g.alphaMap,S.alphaMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest)}function v(S,g){S.specular.value.copy(g.specular),S.shininess.value=Math.max(g.shininess,1e-4)}function _(S,g){g.gradientMap&&(S.gradientMap.value=g.gradientMap)}function b(S,g){S.metalness.value=g.metalness,g.metalnessMap&&(S.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,S.metalnessMapTransform)),S.roughness.value=g.roughness,g.roughnessMap&&(S.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,S.roughnessMapTransform)),g.envMap&&(S.envMapIntensity.value=g.envMapIntensity)}function y(S,g,A){S.ior.value=g.ior,g.diffuseRoughness>0&&(S.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),g.sheen>0&&(S.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),S.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(S.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,S.sheenColorMapTransform)),g.sheenRoughnessMap&&(S.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,S.sheenRoughnessMapTransform))),g.clearcoat>0&&(S.clearcoat.value=g.clearcoat,S.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(S.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,S.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(S.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ui&&S.clearcoatNormalScale.value.negate())),g.dispersion>0&&(S.dispersion.value=g.dispersion),g.retroreflectivity>0&&(S.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(S.iridescence.value=g.iridescence,S.iridescenceIOR.value=g.iridescenceIOR,S.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(S.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,S.iridescenceMapTransform)),g.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),g.transmission>0&&(S.transmission.value=g.transmission,S.transmissionSamplerMap.value=A.texture,S.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(S.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,S.transmissionMapTransform)),S.thickness.value=g.thickness,g.thicknessMap&&(S.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=g.attenuationDistance,S.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(S.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(S.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=g.specularIntensity,S.specularColor.value.copy(g.specularColor),g.specularColorMap&&(S.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,S.specularColorMapTransform)),g.specularIntensityMap&&(S.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,S.specularIntensityMapTransform))}function x(S,g){g.matcap&&(S.matcap.value=g.matcap)}function C(S,g){let A=e.get(g).light;S.referencePosition.value.setFromMatrixPosition(A.matrixWorld),S.nearDistance.value=A.shadow.camera.near,S.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function _C(r,e,t,s){let o={},l={};function c(A,L){let R=L.program;s.uniformBlockBinding(A,R,o[A.id])}function d(A,L){let R=o[A.id];R===void 0&&(x(A),R=p(A),o[A.id]=R,A.addEventListener("dispose",S));let D=L.program;s.updateUBOMapping(A,D);let N=e.render.frame;l[A.id]!==N&&(m(A),l[A.id]=N)}function p(A){let L=r.createBuffer(),R=A.__size,D=A.usage;return r.bindBuffer(r.UNIFORM_BUFFER,L),r.bufferData(r.UNIFORM_BUFFER,R,D),r.bindBuffer(r.UNIFORM_BUFFER,null),L}function m(A){let L=o[A.id],R=A.uniforms,D=A.__cache;r.bindBuffer(r.UNIFORM_BUFFER,L);for(let N=0,M=R.length;N<M;N++){let P=R[N];if(Array.isArray(P))for(let X=0,F=P.length;X<F;X++)v(P[X],N,X,D);else v(P,N,0,D)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function v(A,L,R,D){if(b(A,L,R,D)===!0){let N=A.__offset,M=A.value;if(Array.isArray(M)){let P=0;for(let X=0;X<M.length;X++){let F=M[X],H=C(F,!0);_(F,A.__data,P),P+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else _(M,A.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,N,A.__data)}}function _(A,L,R){typeof A=="number"||typeof A=="boolean"?L[R]=A:A.isMatrix3?(L[R]=A.elements[0],L[R+1]=A.elements[1],L[R+2]=A.elements[2],L[R+3]=0,L[R+4]=A.elements[3],L[R+5]=A.elements[4],L[R+6]=A.elements[5],L[R+7]=0,L[R+8]=A.elements[6],L[R+9]=A.elements[7],L[R+10]=A.elements[8],L[R+11]=0):ArrayBuffer.isView(A)?L.set(A.subarray(0,L.length-R),R):A.toArray(L,R)}function b(A,L,R,D){let N=A.value,M=L+"_"+R;if(Array.isArray(N)){D[M]===void 0&&(D[M]=[]);let P=D[M],X=!1;for(let F=0;F<N.length;F++)y(N[F],P,F)===!0&&(X=!0);return X}return y(N,D,M)}function y(A,L,R){if(L[R]===void 0)return typeof A=="number"||typeof A=="boolean"?L[R]=A:ArrayBuffer.isView(A)?L[R]=A.slice():L[R]=A.clone(),!0;{let D=L[R];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return L[R]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(D.equals(A)===!1)return D.copy(A),!0}}return!1}function x(A){let L=A.uniforms,R=0,D=16;for(let M=0,P=L.length;M<P;M++){let X=Array.isArray(L[M])?L[M]:[L[M]];for(let F=0,H=X.length;F<H;F++){let k=X[F],q=Array.isArray(k.value)?k.value:[k.value],z=Array.isArray(L[M])||Array.isArray(k.value),J=R;for(let U=0,re=q.length;U<re;U++){let W=q[U],ne=C(W,z),le=R%D,me=le%ne.boundary,ge=le+me;R+=me,ge!==0&&D-ge<ne.storage&&(R+=D-ge),U===0&&(J=R),R+=ne.storage}let oe=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new oe((R-J)/Float32Array.BYTES_PER_ELEMENT),k.__offset=J}}let N=R%D;return N>0&&(R+=D-N),A.__size=R,A.__cache={},this}function C(A,L){let R={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(R.boundary=4,R.storage=4):A.isVector2?(R.boundary=8,R.storage=8):A.isVector3||A.isColor?(R.boundary=16,R.storage=12):A.isVector4?(R.boundary=16,R.storage=16):A.isMatrix3?(R.boundary=16,R.storage=48):A.isMatrix4?(R.boundary=16,R.storage=64):A.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(R.boundary=16,R.storage=A.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",A),L===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function S(A){let L=A.target;L.removeEventListener("dispose",S),r.deleteBuffer(o[L.id]),delete o[L.id],delete l[L.id]}function g(){for(let A in o)r.deleteBuffer(o[A]);o={},l={}}return{bind:c,update:d,dispose:g}}var bC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rr=null;function SC(){return Rr===null&&(Rr=new Dl(bC,16,16,ks,ur),Rr.name="DFG_LUT",Rr.minFilter=mn,Rr.magFilter=mn,Rr.wrapS=Tr,Rr.wrapT=Tr,Rr.generateMipmaps=!1,Rr.needsUpdate=!0),Rr}var hd=class{constructor(e={}){let{canvas:t=U_(),context:s=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:b=!1,outputBufferType:y=ci}=e;this.isWebGLRenderer=!0;let x;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=s.getContextAttributes().alpha}else x=c;let C=y,S=new Set([Lf,Nf,If]),g=new Set([ci,lr,Na,_o,Rf,Pf]),A=new Uint32Array(4),L=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]},D=null,N=null,M=[],P=[],X=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,H=!1,k=null,q=null,z=null,J=null;this._outputColorSpace=ei;let oe=0,U=0,re=null,W=-1,ne=null,le=new on,me=new on,ge=null,K=new xt(0),ve=0,Ie=t.width,We=t.height,Le=1,Ke=null,Tt=null,Ge=new on(0,0,Ie,We),ut=new on(0,0,Ie,We),it=!1,st=new fo,Gt=new rf,Lt=!1,Wt=!1,Dt=new Vt,Yn=new Q,Bt=new on,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kn=!1;function jn(){return re===null?Le:1}let G=s;function Fn(E,V){return t.getContext(E,V)}let At,at,Re,un,qe,Ye,I,T,j,pe,de,Te,Ce,ue,ce,Ee,B,fe,ae,Ae,Se,Me,Ve;try{let E={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",\`three.js r\${"187"}\`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),G===null){let V="webgl2";if(G=Fn(V,E),G===null)throw Fn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(E){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),et("WebGLRenderer: "+E.message),E}function ot(){At=new NA(G),At.init(),Se=new pC(G,At),at=new SA(G,At,e,Se),Re=new dC(G,At),at.reversedDepthBuffer&&b&&Re.buffers.depth.setReversed(!0),q=G.createFramebuffer(),z=G.createFramebuffer(),J=G.createFramebuffer(),un=new kA(G),qe=new K2,Ye=new hC(G,At,Re,qe,at,Se,un),I=new IA(F),T=new Uw(G),Me=new _A(G,T),j=new LA(G,T,un,Me),pe=new UA(G,j,T,Me,un),fe=new FA(G,at,Ye),ce=new xA(qe),de=new J2(F,I,At,at,Me,ce),Te=new yC(F,qe),Ce=new eC,ue=new oC(At),B=new yA(F,I,Re,pe,x,p),Ee=new fC(F,pe,at),Ve=new _C(G,un,at,Re),ae=new bA(G,At,un),Ae=new DA(G,At,un),un.programs=de.programs,F.capabilities=at,F.extensions=At,F.properties=qe,F.renderLists=Ce,F.shadowMap=Ee,F.state=Re,F.info=un}C!==ci&&(X=new zA(C,t.width,t.height,d,o,l));let ye=new qm(F,G);this.xr=ye,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=At.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=At.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(E){E!==void 0&&(Le=E,this.setSize(Ie,We,!1))},this.getSize=function(E){return E.set(Ie,We)},this.setSize=function(E,V,te=!0){if(ye.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=E,We=V,t.width=Math.floor(E*Le),t.height=Math.floor(V*Le),te===!0&&(t.style.width=E+"px",t.style.height=V+"px"),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(Ie*Le,We*Le).floor()},this.setDrawingBufferSize=function(E,V,te){Ie=E,We=V,Le=te,t.width=Math.floor(E*te),t.height=Math.floor(V*te),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(C===ci){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(le)},this.getViewport=function(E){return E.copy(Ge)},this.setViewport=function(E,V,te,Y){E.isVector4?Ge.set(E.x,E.y,E.z,E.w):Ge.set(E,V,te,Y),Re.viewport(le.copy(Ge).multiplyScalar(jn()).round())},this.getScissor=function(E){return E.copy(ut)},this.setScissor=function(E,V,te,Y){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,V,te,Y),Re.scissor(me.copy(ut).multiplyScalar(jn()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(E){Re.setScissorTest(it=E)},this.setOpaqueSort=function(E){Ke=E},this.setTransparentSort=function(E){Tt=E},this.getClearColor=function(E){return E.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,te=!0){let Y=0;if(E){let Z=!1;if(re!==null){let xe=re.texture.format;Z=S.has(xe)}if(Z){let xe=re.texture.type,De=g.has(xe),we=B.getClearColor(),ke=B.getClearAlpha(),He=we.r,Oe=we.g,ct=we.b;De?(A[0]=He,A[1]=Oe,A[2]=ct,A[3]=ke,G.clearBufferuiv(G.COLOR,0,A)):(L[0]=He,L[1]=Oe,L[2]=ct,L[3]=ke,G.clearBufferiv(G.COLOR,0,L))}else Y|=G.COLOR_BUFFER_BIT}V&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),B.dispose(),Ce.dispose(),ue.dispose(),Ye.dispose(),qe.dispose(),I.dispose(),pe.dispose(),j.dispose(),Me.dispose(),Ve.dispose(),de.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",zs),ye.removeEventListener("sessionend",Bs),Ji.stop()};function Xe(E){E.preventDefault(),Em("WebGLRenderer: Context Lost."),H=!0}function rt(){Em("WebGLRenderer: Context Restored."),H=!1;let E=un.autoReset,V=Ee.enabled,te=Ee.autoUpdate,Y=Ee.needsUpdate,Z=Ee.type;ot(),un.autoReset=E,Ee.enabled=V,Ee.autoUpdate=te,Ee.needsUpdate=Y,Ee.type=Z}function Pe(E){et("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ct(E){let V=E.target;V.removeEventListener("dispose",Ct),dn(V)}function dn(E){yi(E),qe.remove(E)}function yi(E){let V=qe.get(E).programs;V!==void 0&&(V.forEach(function(te){de.releaseProgram(te)}),E.isShaderMaterial&&de.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,te,Y,Z,xe){V===null&&(V=ln);let De=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,we=Gs(E,V,te,Y,Z);Re.setMaterial(Y,De);let ke=te.index,He=1;if(Y.wireframe===!0){if(ke=j.getWireframeAttribute(te),ke===void 0)return;He=2}let Oe=te.drawRange,ct=te.attributes.position,ze=Oe.start*He,dt=(Oe.start+Oe.count)*He;xe!==null&&(ze=Math.max(ze,xe.start*He),dt=Math.min(dt,(xe.start+xe.count)*He)),ke!==null?(ze=Math.max(ze,0),dt=Math.min(dt,ke.count)):ct!=null&&(ze=Math.max(ze,0),dt=Math.min(dt,ct.count));let Qt=dt-ze;if(Qt<0||Qt===1/0)return;Me.setup(Z,Y,we,te,ke);let Ot,It=ae;if(ke!==null&&(Ot=T.get(ke),It=Ae,It.setIndex(Ot)),Z.isMesh)Y.wireframe===!0?(Re.setLineWidth(Y.wireframeLinewidth*jn()),It.setMode(G.LINES)):It.setMode(G.TRIANGLES);else if(Z.isLine){let vn=Y.linewidth;vn===void 0&&(vn=1),Re.setLineWidth(vn*jn()),Z.isLineSegments?It.setMode(G.LINES):Z.isLineLoop?It.setMode(G.LINE_LOOP):It.setMode(G.LINE_STRIP)}else Z.isPoints?It.setMode(G.POINTS):Z.isSprite&&It.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(At.get("WEBGL_multi_draw"))It.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let vn=Z._multiDrawStarts,Be=Z._multiDrawCounts,Nt=Z._multiDrawCount,$e=ke?T.get(ke).bytesPerElement:1,Di=qe.get(Y).currentProgram.getUniforms();for(let cn=0;cn<Nt;cn++)Di.setValue(G,"_gl_DrawID",cn),It.render(vn[cn]/$e,Be[cn])}else if(Z.isInstancedMesh)It.renderInstances(ze,Qt,Z.count);else if(te.isInstancedBufferGeometry){let vn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Be=Math.min(te.instanceCount,vn);It.renderInstances(ze,Qt,Be)}else It.render(ze,Qt)};function Zi(E,V,te,Y){k!==null&&E.isNodeMaterial&&k.setObject(Y,E),Lt===!0&&ce.setState(E,te,!1),E.transparent===!0&&E.side===qi&&E.forceSinglePass===!1?(E.side=ui,E.needsUpdate=!0,di(E,V,Y),E.side=Ds,E.needsUpdate=!0,di(E,V,Y),E.side=qi):di(E,V,Y)}this.compile=function(E,V,te=null){te===null&&(te=E),k!==null&&k.renderStart(E,V,te),N=ue.get(te),N.init(V),P.push(N),te.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(N.pushLight(Z),Z.castShadow&&N.pushShadow(Z))}),E!==te&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(N.pushLight(Z),Z.castShadow&&N.pushShadow(Z))}),N.setupLights(),k!==null&&k.updateLights(N.state.lightsArray),Wt=this.localClippingEnabled,Lt=ce.init(this.clippingPlanes,Wt),Lt===!0&&ce.setGlobalState(this.clippingPlanes,V),k!==null&&Ee.render(N.state.shadowsArray,te,V);let Y=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let xe=Z.material;if(xe)if(Array.isArray(xe))for(let De=0;De<xe.length;De++){let we=xe[De];Zi(we,te,V,Z),Y.add(we)}else Zi(xe,te,V,Z),Y.add(xe)}),N=P.pop(),k!==null&&k.renderEnd(),Y},this.compileAsync=function(E,V,te=null){let Y=this.compile(E,V,te);return new Promise(Z=>{function xe(){if(Y.forEach(function(De){let ke=qe.get(De).currentProgram;(ke===void 0||ke.isReady())&&Y.delete(De)}),Y.size===0){Z(E);return}setTimeout(xe,10)}At.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let is=null;function _u(E){is&&is(E)}function zs(){Ji.stop()}function Bs(){Ji.start()}let Ji=new hb;Ji.setAnimationLoop(_u),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(E){is=E,ye.setAnimationLoop(E),E===null?Ji.stop():Ji.start()},ye.addEventListener("sessionstart",zs),ye.addEventListener("sessionend",Bs),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;k!==null&&k.renderStart(E,V);let te=ye.enabled===!0&&ye.isPresenting===!0,Y=X!==null&&(re===null||te)&&X.begin(F,re);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(V),V=ye.getCamera()),E.isScene===!0&&E.onBeforeRender(F,E,V,re),N=ue.get(E,P.length),N.init(V),N.state.textureUnits=Ye.getTextureUnits(),P.push(N),Dt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Gt.setFromArrayCamera(V):st.setFromProjectionMatrix(Dt,Xi,V.reversedDepth),Wt=this.localClippingEnabled,Lt=ce.init(this.clippingPlanes,Wt),D=Ce.get(E,M.length),D.init(),M.push(D),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let De=F.xr.getDepthSensingMesh();De!==null&&Ki(De,V,-1/0,F.sortObjects)}Ki(E,V,0,F.sortObjects),D.finish(),k!==null&&k.updateLights(N.state.lightsArray),F.sortObjects===!0&&D.sort(Ke,Tt),kn=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,kn&&B.addToRenderList(D,E),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&ce.beginShadows();let Z=N.state.shadowsArray;if(Ee.render(Z,E,V),Lt===!0&&ce.endShadows(),(Y&&X.hasRenderPass())===!1){let De=D.opaque,we=D.transmissive;if(N.setupLights(),V.isArrayCamera){let ke=V.cameras;if(we.length>0)for(let He=0,Oe=ke.length;He<Oe;He++){let ct=ke[He];Hs(De,we,E,ct)}kn&&B.render(E);for(let He=0,Oe=ke.length;He<Oe;He++){let ct=ke[He];qa(D,E,ct,ct.viewport)}}else we.length>0&&Hs(De,we,E,V),kn&&B.render(E),qa(D,E,V)}re!==null&&U===0&&(Ye.updateMultisampleRenderTarget(re),Ye.updateRenderTargetMipmap(re)),Y&&X.end(F),E.isScene===!0&&E.onAfterRender(F,E,V),Me.resetDefaultState(),W=-1,ne=null,P.pop(),P.length>0?(N=P[P.length-1],Ye.setTextureUnits(N.state.textureUnits),Lt===!0&&ce.setGlobalState(F.clippingPlanes,N.state.camera)):N=null,M.pop(),M.length>0?D=M[M.length-1]:D=null,k!==null&&k.renderEnd()};function Ki(E,V,te,Y){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)te=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)N.pushLight(E),E.castShadow&&N.pushShadow(E);else if(E.isSprite){let De=V.isArrayCamera?Gt:st;if(!E.frustumCulled||E.intersectsFrustum(De)){Y&&Bt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Dt);let we=pe.update(E),ke=E.material;ke.visible&&D.push(E,we,ke,te,Bt.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let De=V.isArrayCamera?Gt:st;if(!E.frustumCulled||E.intersectsFrustum(De)){let we=pe.update(E),ke=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Bt.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Bt.copy(we.boundingSphere.center)),Bt.applyMatrix4(E.matrixWorld).applyMatrix4(Dt)),Array.isArray(ke)){let He=we.groups;for(let Oe=0,ct=He.length;Oe<ct;Oe++){let ze=He[Oe],dt=ke[ze.materialIndex];dt&&dt.visible&&D.push(E,we,dt,te,Bt.z,ze,V)}}else ke.visible&&D.push(E,we,ke,te,Bt.z,null,V)}}}let xe=E.children;for(let De=0,we=xe.length;De<we;De++)Ki(xe[De],V,te,Y)}function qa(E,V,te,Y){let{opaque:Z,transmissive:xe,transparent:De}=E;N.setupLightsView(te),Lt===!0&&ce.setGlobalState(F.clippingPlanes,te),Y&&Re.viewport(le.copy(Y)),Z.length>0&&rs(Z,V,te),xe.length>0&&rs(xe,V,te),De.length>0&&rs(De,V,te),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Hs(E,V,te,Y){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[Y.id]===void 0){let ze=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[Y.id]=new li(1,1,{generateMipmaps:!0,type:ze?ur:ci,minFilter:Kr,samples:Math.max(4,at.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let xe=N.state.transmissionRenderTarget[Y.id],De=Y.viewport||le;xe.setSize(De.z*F.transmissionResolutionScale,De.w*F.transmissionResolutionScale);let we=F.getRenderTarget(),ke=F.getActiveCubeFace(),He=F.getActiveMipmapLevel();F.setRenderTarget(xe),F.getClearColor(K),ve=F.getClearAlpha(),ve<1&&F.setClearColor(16777215,.5),F.clear(),kn&&B.render(te);let Oe=F.toneMapping;F.toneMapping=$i;let ct=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),N.setupLightsView(Y),Lt===!0&&ce.setGlobalState(F.clippingPlanes,Y),rs(E,te,Y),Ye.updateMultisampleRenderTarget(xe),Ye.updateRenderTargetMipmap(xe),At.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let dt=0,Qt=V.length;dt<Qt;dt++){let Ot=V[dt],{object:It,geometry:vn,material:Be,group:Nt}=Ot;if(Be.side===qi&&It.layers.test(Y.layers)){let $e=Be.side;Be.side=ui,Be.needsUpdate=!0,Eo(It,te,Y,vn,Be,Nt),Be.side=$e,Be.needsUpdate=!0,ze=!0}}ze===!0&&(Ye.updateMultisampleRenderTarget(xe),Ye.updateRenderTargetMipmap(xe))}F.setRenderTarget(we,ke,He),F.setClearColor(K,ve),ct!==void 0&&(Y.viewport=ct),F.toneMapping=Oe}function rs(E,V,te){let Y=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,xe=E.length;Z<xe;Z++){let De=E[Z],{object:we,geometry:ke,group:He}=De,Oe=De.material;Oe.allowOverride===!0&&Y!==null&&(Oe=Y),we.layers.test(te.layers)&&Eo(we,V,te,ke,Oe,He)}}function Eo(E,V,te,Y,Z,xe){k!==null&&Z.isNodeMaterial&&k.setObject(E,Z),E.onBeforeRender(F,V,te,Y,Z,xe),E.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(F,V,te,Y,E,xe),Z.transparent===!0&&Z.side===qi&&Z.forceSinglePass===!1?(Z.side=ui,Z.needsUpdate=!0,F.renderBufferDirect(te,V,Y,Z,E,xe),Z.side=Ds,Z.needsUpdate=!0,F.renderBufferDirect(te,V,Y,Z,E,xe),Z.side=qi):F.renderBufferDirect(te,V,Y,Z,E,xe),E.onAfterRender(F,V,te,Y,Z,xe)}function Qi(E){let V=0;for(let te of E)te.texture!==null&&V++;return V}function di(E,V,te){V.isScene!==!0&&(V=ln);let Y=qe.get(E),Z=N.state.lights,xe=N.state.shadowsArray,De=Z.state.version,we=de.getParameters(E,Z.state,xe,V,te,N.state.lightProbeGridArray),ke=de.getProgramCacheKey(we),He=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let Oe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=I.get(E.envMap||Y.environment,Oe),Y.envMapRotation=Y.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",Ct),He=new Map,Y.programs=He,Y.programVariants=new Map);let ct=He.get(ke);if(ct!==void 0){if(Y.currentProgram===ct&&Y.lightsStateVersion===De)return ss(E,we),ct}else we.uniforms=de.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,te,we),E.onBeforeCompile(we,F),ct=de.acquireProgram(we,ke),He.set(ke,ct),Y.uniforms=we.uniforms;let ze=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ze.clippingPlanes=ce.uniform),ss(E,we),Y.needsLights=Su(E),Y.lightsStateVersion=De,Y.needsLights&&(ze.ambientLightColor.value=Z.state.ambient,ze.lightProbe.value=Z.state.probe,ze.sunLights.value=Z.state.sun,ze.sunLightShadows.value=Z.state.sunShadow,ze.directionalLights.value=Z.state.directional,ze.directionalLightShadows.value=Z.state.directionalShadow,ze.spotLights.value=Z.state.spot,ze.spotLightShadows.value=Z.state.spotShadow,ze.rectAreaLights.value=Z.state.rectArea,ze.ltc_1.value=Z.state.rectAreaLTC1,ze.ltc_2.value=Z.state.rectAreaLTC2,ze.pointLights.value=Z.state.point,ze.pointLightShadows.value=Z.state.pointShadow,ze.hemisphereLights.value=Z.state.hemi,ze.sunShadowMatrix.value=Z.state.sunShadowMatrix,ze.sunShadowCascade.value=Z.state.sunShadowCascade,ze.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ze.spotLightMatrix.value=Z.state.spotLightMatrix,ze.spotLightMap.value=Z.state.spotLightMap,ze.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Qi(N.state.lightProbeGridArray),Y.currentProgram=ct,Y.uniformsList=null,ct}function Vs(E,V,te,Y,Z){let xe=qe.get(E),De=xe.currentProgram.id+","+Y+","+Z,we=xe.programVariants.get(De);return we===void 0?(we=di(E,V,te),xe.programVariants.set(De,we)):(xe.currentProgram=we,xe.uniformsList=null,xe.outputColorSpace=Y,xe.toneMapping=Z),we}function Ao(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=Da.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function ss(E,V){let te=qe.get(E);te.outputColorSpace=V.outputColorSpace,te.batching=V.batching,te.batchingColor=V.batchingColor,te.instancing=V.instancing,te.instancingColor=V.instancingColor,te.instancingMorph=V.instancingMorph,te.skinning=V.skinning,te.morphTargets=V.morphTargets,te.morphNormals=V.morphNormals,te.morphColors=V.morphColors,te.morphTargetsCount=V.morphTargetsCount,te.numClippingPlanes=V.numClippingPlanes,te.numIntersection=V.numClipIntersection,te.vertexAlphas=V.vertexAlphas,te.vertexTangents=V.vertexTangents,te.toneMapping=V.toneMapping}function Gs(E,V,te,Y,Z){V.isScene!==!0&&(V=ln),Ye.resetTextureUnits();let xe=V.fog,De=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,we=re===null?F.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:gt.workingColorSpace,ke=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,He=I.get(Y.envMap||De,ke),Oe=Y.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ct=!!te.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ze=!!te.morphAttributes.position,dt=!!te.morphAttributes.normal,Qt=!!te.morphAttributes.color,Ot=$i;Y.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ot=F.toneMapping);let It=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,vn=It!==void 0?It.length:0,Be=qe.get(Y),Nt=N.state.lights;if(Lt===!0&&(Wt===!0||E!==ne)){let Xt=E===ne&&Y.id===W;ce.setState(Y,E,Xt)}let $e=!1,Di=!1;Y.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Nt.state.version||Z.isBatchedMesh&&Be.batching===!1||!Z.isBatchedMesh&&Be.batching===!0||Z.isBatchedMesh&&Be.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Be.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Be.instancing===!1||!Z.isInstancedMesh&&Be.instancing===!0||Z.isSkinnedMesh&&Be.skinning===!1||!Z.isSkinnedMesh&&Be.skinning===!0||Z.isInstancedMesh&&Be.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Be.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Be.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Be.instancingMorph===!1&&Z.morphTexture!==null||Be.envMap!==He||Y.fog===!0&&Be.fog!==xe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ce.numPlanes||Be.numIntersection!==ce.numIntersection)||Be.vertexAlphas!==Oe||Be.vertexTangents!==ct||Be.morphTargets!==ze||Be.morphNormals!==dt||Be.morphColors!==Qt||Be.morphTargetsCount!==vn||Be.numLightProbeGrids!==Qi(N.state.lightProbeGridArray)?$e=!0:(Be.outputColorSpace!==we||Be.toneMapping!==Ot)&&(Di=!0):($e=!0,Be.__version=Y.version);let cn=Be.currentProgram;($e===!0||Di===!0)&&(cn=Di===!0?Vs(Y,V,Z,we,Ot):di(Y,V,Z),k&&Y.isNodeMaterial&&k.onUpdateProgram(Y,cn,Be));let Nr=!1,ki=!1,Un=!1,pt=cn.getUniforms(),hn=Be.uniforms;if(Re.useProgram(cn.program)&&(Nr=!0,ki=!0,Un=!0),Y.id!==W&&(W=Y.id,ki=!0),Nr||ne!==E){Re.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),pt.setValue(G,"projectionMatrix",E.projectionMatrix),pt.setValue(G,"viewMatrix",E.matrixWorldInverse);let pn=pt.map.cameraPosition;pn!==void 0&&pn.setValue(G,Yn.setFromMatrixPosition(E.matrixWorld)),at.logarithmicDepthBuffer&&pt.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&pt.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),ne!==E&&(ne=E,ki=!0,Un=!0)}if(Be.needsLights&&(Nt.state.sunShadowMap.length>0&&pt.setValue(G,"sunShadowMap",Nt.state.sunShadowMap,Ye),Nt.state.directionalShadowMap.length>0&&pt.setValue(G,"directionalShadowMap",Nt.state.directionalShadowMap,Ye),Nt.state.spotShadowMap.length>0&&pt.setValue(G,"spotShadowMap",Nt.state.spotShadowMap,Ye),Nt.state.pointShadowMap.length>0&&pt.setValue(G,"pointShadowMap",Nt.state.pointShadowMap,Ye)),Z.isSkinnedMesh){pt.setOptional(G,Z,"bindMatrix"),pt.setOptional(G,Z,"bindMatrixInverse");let Xt=Z.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),pt.setValue(G,"boneTexture",Xt.boneTexture,Ye))}Z.isBatchedMesh&&(pt.setOptional(G,Z,"batchingTexture"),pt.setValue(G,"batchingTexture",Z._matricesTexture,Ye),pt.setOptional(G,Z,"batchingIdTexture"),pt.setValue(G,"batchingIdTexture",Z._indirectTexture,Ye),pt.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&pt.setValue(G,"batchingColorTexture",Z._colorsTexture,Ye));let si=te.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&fe.update(Z,te,cn),(ki||Be.receiveShadow!==Z.receiveShadow)&&(Be.receiveShadow=Z.receiveShadow,pt.setValue(G,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(hn.envMapIntensity.value=V.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=SC()),ki){if(pt.setValue(G,"toneMappingExposure",F.toneMappingExposure),Be.needsLights&&bu(hn,Un),xe&&Y.fog===!0&&Te.refreshFogUniforms(hn,xe),Te.refreshMaterialUniforms(hn,Y,Le,We,N.state.transmissionRenderTarget[E.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Xt=R,pn=0;for(let Fi of N.state.lightProbeGridArray)Fi.texture!==null&&(Xt.textures[pn]=Fi.texture,Xt.min[pn]=Fi.boundingBox.min,Xt.max[pn]=Fi.boundingBox.max,Xt.resolution[pn]=Fi.resolution,pn++);for(let Fi in Xt)Xt[Fi].length=pn;hn.probesSH.value=Xt.textures,hn.probesMin.value=Xt.min,hn.probesMax.value=Xt.max,hn.probesResolution.value=Xt.resolution}Da.upload(G,Ao(Be),hn,Ye)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Da.upload(G,Ao(Be),hn,Ye),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&pt.setValue(G,"center",Z.center),pt.setValue(G,"modelViewMatrix",Z.modelViewMatrix),pt.setValue(G,"normalMatrix",Z.normalMatrix),pt.setValue(G,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Xt=Y.uniformsGroups;for(let pn=0,Fi=Xt.length;pn<Fi;pn++){let Ya=Xt[pn];Ve.update(Ya,cn),Ve.bind(Ya,cn)}}return cn}function bu(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function Su(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(E,V,te){let Y=qe.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),qe.get(E.texture).__webglTexture=V,qe.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:te,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let te=qe.get(E);te.__webglFramebuffer=V,te.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,te=0){re=E,oe=V,U=te;let Y=null,Z=!1,xe=!1;if(E){let we=qe.get(E);if(we.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(G.FRAMEBUFFER,we.__webglFramebuffer),le.copy(E.viewport),me.copy(E.scissor),ge=E.scissorTest,Re.viewport(le),Re.scissor(me),Re.setScissorTest(ge),W=-1;return}else if(we.__webglFramebuffer===void 0)Ye.setupRenderTarget(E);else if(we.__hasExternalTextures)Ye.rebindTextures(E,qe.get(E.texture).__webglTexture,qe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Oe=E.depthTexture;if(we.__boundDepthTexture!==Oe){if(Oe!==null&&qe.has(Oe)&&(E.width!==Oe.image.width||E.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(E)}}let ke=E.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(xe=!0);let He=qe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[V])?Y=He[V][te]:Y=He[V],Z=!0):E.samples>0&&Ye.useMultisampledRTT(E)===!1?Y=qe.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?Y=He[te]:Y=He,le.copy(E.viewport),me.copy(E.scissor),ge=E.scissorTest}else le.copy(Ge).multiplyScalar(Le).floor(),me.copy(ut).multiplyScalar(Le).floor(),ge=it;if(te!==0&&(Y=q),Re.bindFramebuffer(G.FRAMEBUFFER,Y)&&Re.drawBuffers(E,Y),Re.viewport(le),Re.scissor(me),Re.setScissorTest(ge),Z){let we=qe.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,we.__webglTexture,te)}else if(xe){let we=V;for(let ke=0;ke<E.textures.length;ke++){let He=qe.get(E.textures[ke]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+ke,He.__webglTexture,te,we)}}else if(E!==null&&te!==0){let we=qe.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,we.__webglTexture,te)}W=-1};function $a(E){let V=qe.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=at.textureFormatReadable(E.format),V.__typeReadable=at.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,te,Y,Z,xe,De,we=0){if(!(E&&E.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=qe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De],Array.isArray(ke)&&(ke=ke[0])),ke){Re.bindFramebuffer(G.FRAMEBUFFER,ke);try{let He=E.textures[we],Oe=He.format,ct=He.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+we);let ze=$a(He);if(ze.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-Y&&te>=0&&te<=E.height-Z&&G.readPixels(V,te,Y,Z,Se.convert(Oe),Se.convert(ct),xe)}finally{let He=re!==null?qe.get(re).__webglFramebuffer:null;Re.bindFramebuffer(G.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,V,te,Y,Z,xe,De,we=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=qe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De],Array.isArray(ke)&&(ke=ke[0])),ke)if(V>=0&&V<=E.width-Y&&te>=0&&te<=E.height-Z){Re.bindFramebuffer(G.FRAMEBUFFER,ke);let He=E.textures[we],Oe=He.format,ct=He.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+we);let ze=$a(He);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,dt),G.bufferData(G.PIXEL_PACK_BUFFER,xe.byteLength,G.STREAM_READ),G.readPixels(V,te,Y,Z,Se.convert(Oe),Se.convert(ct),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Qt=re!==null?qe.get(re).__webglFramebuffer:null;Re.bindFramebuffer(G.FRAMEBUFFER,Qt);let Ot=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await z_(G,Ot,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,dt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,xe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(dt),G.deleteSync(Ot),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,te=0){let Y=Math.pow(2,-te),Z=Math.floor(E.image.width*Y),xe=Math.floor(E.image.height*Y),De=V!==null?V.x:0,we=V!==null?V.y:0;Ye.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,te,0,0,De,we,Z,xe),Re.unbindTexture()},this.copyTextureToTexture=function(E,V,te=null,Y=null,Z=0,xe=0){let De,we,ke,He,Oe,ct,ze,dt,Qt,Ot=E.isCompressedTexture?E.mipmaps[xe]:E.image;if(te!==null)De=te.max.x-te.min.x,we=te.max.y-te.min.y,ke=te.isBox3?te.max.z-te.min.z:1,He=te.min.x,Oe=te.min.y,ct=te.isBox3?te.min.z:0;else{let pt=Math.pow(2,-Z);De=Math.floor(Ot.width*pt),we=Math.floor(Ot.height*pt),E.isDataArrayTexture?ke=Ot.depth:E.isData3DTexture?ke=Math.floor(Ot.depth*pt):ke=1,He=0,Oe=0,ct=0}Y!==null?(ze=Y.x,dt=Y.y,Qt=Y.z):(ze=0,dt=0,Qt=0);let It=Se.convert(V.format),vn=Se.convert(V.type),Be;V.isData3DTexture?(Ye.setTexture3D(V,0),Be=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ye.setTexture2DArray(V,0),Be=G.TEXTURE_2D_ARRAY):(Ye.setTexture2D(V,0),Be=G.TEXTURE_2D),Re.activeTexture(G.TEXTURE0),Re.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),Re.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Re.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let Nt=Re.getParameter(G.UNPACK_ROW_LENGTH),$e=Re.getParameter(G.UNPACK_IMAGE_HEIGHT),Di=Re.getParameter(G.UNPACK_SKIP_PIXELS),cn=Re.getParameter(G.UNPACK_SKIP_ROWS),Nr=Re.getParameter(G.UNPACK_SKIP_IMAGES);Re.pixelStorei(G.UNPACK_ROW_LENGTH,Ot.width),Re.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ot.height),Re.pixelStorei(G.UNPACK_SKIP_PIXELS,He),Re.pixelStorei(G.UNPACK_SKIP_ROWS,Oe),Re.pixelStorei(G.UNPACK_SKIP_IMAGES,ct);let ki=E.isDataArrayTexture||E.isData3DTexture,Un=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let pt=qe.get(E),hn=qe.get(V),si=qe.get(pt.__renderTarget),Xt=qe.get(hn.__renderTarget);Re.bindFramebuffer(G.READ_FRAMEBUFFER,si.__webglFramebuffer),Re.bindFramebuffer(G.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let pn=0;pn<ke;pn++)ki&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qe.get(E).__webglTexture,Z,ct+pn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qe.get(V).__webglTexture,xe,Qt+pn)),G.blitFramebuffer(He,Oe,He+De,Oe+we,ze,dt,ze+De,dt+we,G.DEPTH_BUFFER_BIT,G.NEAREST);Re.bindFramebuffer(G.READ_FRAMEBUFFER,null),Re.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||qe.has(E)){let pt=qe.get(E),hn=qe.get(V);Re.bindFramebuffer(G.READ_FRAMEBUFFER,z),Re.bindFramebuffer(G.DRAW_FRAMEBUFFER,J);for(let si=0;si<ke;si++)ki?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pt.__webglTexture,Z,ct+si):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pt.__webglTexture,Z),Un?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,hn.__webglTexture,xe,Qt+si):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,hn.__webglTexture,xe),Z!==0?G.blitFramebuffer(He,Oe,He+De,Oe+we,ze,dt,ze+De,dt+we,G.COLOR_BUFFER_BIT,G.NEAREST):Un?G.copyTexSubImage3D(Be,xe,ze,dt,Qt+si,He,Oe,De,we):G.copyTexSubImage2D(Be,xe,ze,dt,He,Oe,De,we);Re.bindFramebuffer(G.READ_FRAMEBUFFER,null),Re.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Un?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Be,xe,ze,dt,Qt,De,we,ke,It,vn,Ot.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(Be,xe,ze,dt,Qt,De,we,ke,It,Ot.data):G.texSubImage3D(Be,xe,ze,dt,Qt,De,we,ke,It,vn,Ot):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,xe,ze,dt,De,we,It,vn,Ot.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,xe,ze,dt,Ot.width,Ot.height,It,Ot.data):G.texSubImage2D(G.TEXTURE_2D,xe,ze,dt,De,we,It,vn,Ot);Re.pixelStorei(G.UNPACK_ROW_LENGTH,Nt),Re.pixelStorei(G.UNPACK_IMAGE_HEIGHT,$e),Re.pixelStorei(G.UNPACK_SKIP_PIXELS,Di),Re.pixelStorei(G.UNPACK_SKIP_ROWS,cn),Re.pixelStorei(G.UNPACK_SKIP_IMAGES,Nr),xe===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(Be),Re.unbindTexture()},this.initRenderTarget=function(E){qe.get(E).__webglFramebuffer===void 0&&Ye.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ye.setTextureCube(E,0):E.isData3DTexture?Ye.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ye.setTexture2DArray(E,0):Ye.setTexture2D(E,0),Re.unbindTexture()},this.resetState=function(){oe=0,U=0,re=null,Re.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Rd=Gi(su());var Ob=Gi(Ss(),1),zb=Gi(Db(),1);var kb=r=>{let e,t=new Set,s=(m,v)=>{let _=typeof m=="function"?m(e):m;if(!Object.is(_,e)){let b=e;e=v??(typeof _!="object"||_===null)?_:Object.assign({},e,_),t.forEach(y=>y(e,b))}},o=()=>e,d={setState:s,getState:o,getInitialState:()=>p,subscribe:m=>(t.add(m),()=>t.delete(m))},p=e=r(s,o,d);return d},Fb=(r=>r?kb(r):kb);var{useSyncExternalStoreWithSelector:VC}=zb.default,GC=r=>r;function WC(r,e=GC,t){let s=VC(r.subscribe,r.getState,r.getInitialState,e,t);return Ob.default.useDebugValue(s),s}var Ub=(r,e)=>{let t=Fb(r),s=(o,l=e)=>WC(t,o,l);return Object.assign(s,t),s},Bb=((r,e)=>r?Ub(r,e):Ub);var XC=r=>typeof r=="object"&&typeof r.then=="function",So=[];function Hb(r,e,t=(s,o)=>s===o){if(r===e)return!0;if(!r||!e)return!1;let s=r.length;if(e.length!==s)return!1;for(let o=0;o<s;o++)if(!t(r[o],e[o]))return!1;return!0}function Vb(r,e=null,t=!1,s={}){e===null&&(e=[r]);for(let l of So)if(Hb(e,l.keys,l.equal)){if(t)return;if(Object.prototype.hasOwnProperty.call(l,"error"))throw l.error;if(Object.prototype.hasOwnProperty.call(l,"response"))return s.lifespan&&s.lifespan>0&&(l.timeout&&clearTimeout(l.timeout),l.timeout=setTimeout(l.remove,s.lifespan)),l.response;if(!t)throw l.promise}let o={keys:e,equal:s.equal,remove:()=>{let l=So.indexOf(o);l!==-1&&So.splice(l,1)},promise:(XC(r)?r:r(...e)).then(l=>{o.response=l,s.lifespan&&s.lifespan>0&&(o.timeout=setTimeout(o.remove,s.lifespan))}).catch(l=>o.error=l)};if(So.push(o),!t)throw o.promise}var Gb=(r,e,t)=>Vb(r,e,!1,t),Wb=(r,e,t)=>{Vb(r,e,!0,t)};var Xb=r=>{if(r===void 0||r.length===0)So.splice(0,So.length);else{let e=So.find(t=>Hb(r,t.keys,t.equal));e&&e.remove()}};var qn=Gi(ng());var mg=((r,e)=>typeof window<"u"&&(((r=window.document)==null?void 0:r.createElement)||((e=window.navigator)==null?void 0:e.product)==="ReactNative"))()?Jt.useLayoutEffect:Jt.useEffect;function $C(r){let e=Jt.useRef(r);return mg(()=>{e.current=r},[r]),e}function gg(r){let e=r.root;for(;e.getState().previousRoot;)e=e.getState().previousRoot;return e}var gS=r=>r&&r.isOrthographicCamera;var YC=r=>r!=null&&(typeof r=="string"||typeof r=="number"||r.isColor),iS=()=>{};function vg(r){var e;let t=typeof window<"u"?(e=window.devicePixelRatio)!=null?e:2:1;return Array.isArray(r)?Math.min(Math.max(r[0],t),r[1]):r}function jC(r){if(typeof window>"u"||typeof window.matchMedia!="function"||!window.devicePixelRatio)return()=>{};let e,t=()=>{try{var l,c;e=window.matchMedia(\`(resolution: \${window.devicePixelRatio}dppx)\`),typeof((l=e)==null?void 0:l.addEventListener)=="function"?e.addEventListener("change",o):(c=e)==null||c.addListener==null||c.addListener(o)}catch{e=void 0}},s=()=>{var l,c;typeof((l=e)==null?void 0:l.removeEventListener)=="function"?e.removeEventListener("change",o):(c=e)==null||c.removeListener==null||c.removeListener(o),e=void 0},o=()=>{s(),t(),r()};return t(),s}var gn={obj:r=>r===Object(r)&&!gn.arr(r)&&typeof r!="function",fun:r=>typeof r=="function",str:r=>typeof r=="string",num:r=>typeof r=="number",boo:r=>typeof r=="boolean",und:r=>r===void 0,nul:r=>r===null,arr:r=>Array.isArray(r),equ(r,e,{arrays:t="shallow",objects:s="reference",strict:o=!0}={}){if(typeof r!=typeof e||!!r!=!!e)return!1;if(gn.str(r)||gn.num(r)||gn.boo(r))return r===e;let l=gn.obj(r);if(l&&s==="reference")return r===e;let c=gn.arr(r);if(c&&t==="reference")return r===e;if((c||l)&&r===e)return!0;let d;for(d in r)if(!(d in e))return!1;if(l&&t==="shallow"&&s==="shallow"){for(d in o?e:r)if(!gn.equ(r[d],e[d],{strict:o,objects:"reference"}))return!1}else for(d in o?e:r)if(r[d]!==e[d])return!1;if(gn.und(d)){if(c&&r.length===0&&e.length===0||l&&Object.keys(r).length===0&&Object.keys(e).length===0)return!0;if(r!==e)return!1}return!0}};function vS(r){let e={nodes:{},materials:{},meshes:{}};return r&&r.traverse(t=>{t.name&&(e.nodes[t.name]=t),t.material&&!e.materials[t.material.name]&&(e.materials[t.material.name]=t.material),t.isMesh&&!e.meshes[t.name]&&(e.meshes[t.name]=t)}),e}function yS(r){r.type!=="Scene"&&(r.dispose==null||r.dispose());for(let e in r){let t=r[e];t?.type!=="Scene"&&(t==null||t.dispose==null||t.dispose())}}var _S=["children","key","ref"];function ug(r){let e={};for(let t in r)_S.includes(t)||(e[t]=r[t]);return e}function Md(r,e,t,s){let o=r,l=o?.__r3f;return l||(l={root:e,type:t,parent:null,children:[],props:ug(s),object:o,eventCount:0,handlers:{},previousVisible:void 0,isHidden:!1},o&&(o.__r3f=l)),l}function fu(r,e){if(!e.includes("-"))return{root:r,key:e,target:r[e]};if(e in r)return{root:r,key:e,target:r[e]};let t=r,s=e.split("-");for(let o of s){if(typeof t!="object"||t===null){if(t!==void 0){let l=s.slice(s.indexOf(o)).join("-");return{root:t,key:l,target:void 0}}return{root:r,key:e,target:void 0}}e=o,r=t,t=t[e]}return{root:r,key:e,target:t}}var rS=/-\\d+$/;function wd(r,e){if(gn.str(e.props.attach)){if(rS.test(e.props.attach)){let o=e.props.attach.replace(rS,""),{root:l,key:c}=fu(r.object,o);Array.isArray(l[c])||(l[c]=[])}let{root:t,key:s}=fu(r.object,e.props.attach);e.previousAttach=t[s],t[s]=e.object}else gn.fun(e.props.attach)&&(e.previousAttach=e.props.attach(r.object,e.object))}function Td(r,e){if(gn.str(e.props.attach)){let{root:t,key:s}=fu(r.object,e.props.attach),o=e.previousAttach;o===void 0?delete t[s]:t[s]=o}else e.previousAttach==null||e.previousAttach(r.object,e.object);delete e.previousAttach}var cg=[..._S,"args","dispose","attach","object","onUpdate","dispose"],sS=new Map;function ZC(r){let e=sS.get(r.constructor);try{e||(e=new r.constructor,sS.set(r.constructor,e))}catch{}return e}function JC(r,e){let t={};for(let s in e)if(!cg.includes(s)&&!gn.equ(e[s],r.props[s])){t[s]=e[s];for(let o in e)o.startsWith(\`\${s}-\`)&&(t[o]=e[o])}for(let s in r.props){if(cg.includes(s)||e.hasOwnProperty(s))continue;let{root:o,key:l}=fu(r.object,s);if(o.constructor&&o.constructor.length===0){let c=ZC(o);gn.und(c)||(t[s]=c[l])}else t[s]=0}return t}var KC=["map","emissiveMap","sheenColorMap","specularColorMap","envMap"],QC=/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;function Us(r,e){var t;let s=r.__r3f,o=s&&gg(s).getState(),l=s?.eventCount;for(let d in e){let p=e[d];if(cg.includes(d))continue;if(s&&QC.test(d)){typeof p=="function"?s.handlers[d]=p:delete s.handlers[d],s.eventCount=Object.keys(s.handlers).length;continue}if(p===void 0)continue;if(d==="visible"&&s!=null&&s.isHidden&&s.previousVisible!==void 0){s.previousVisible=p;continue}let{root:m,key:v,target:_}=fu(r,d);if(_===void 0&&(typeof m!="object"||m===null))throw Error(\`R3F: Cannot set "\${d}". Ensure it is an object before setting "\${v}".\`);if(_ instanceof jr&&p instanceof jr)_.mask=p.mask;else if(_ instanceof xt&&YC(p))_.set(p);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&typeof _.copy=="function"&&p!=null&&p.constructor&&_.constructor===p.constructor)_.copy(p);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&Array.isArray(p))typeof _.fromArray=="function"?_.fromArray(p):_.set(...p);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&typeof p=="number")typeof _.setScalar=="function"?_.setScalar(p):_.set(p);else if(m instanceof ni&&v==="uniforms"&&gn.obj(p)){gn.obj(m.uniforms)||(m.uniforms={});let b=m.uniforms,y=p;for(let x in y){let C=y[x],S=b[x];S?Object.assign(S,C):b[x]={...C}}}else{var c;m[v]=p,o&&!o.linear&&KC.includes(v)&&(c=m[v])!=null&&c.isTexture&&m[v].format===Ni&&m[v].type===ci&&(m[v].colorSpace=ei)}}if(s!=null&&s.parent&&o!=null&&o.internal&&(t=s.object)!=null&&t.isObject3D&&l!==s.eventCount){let d=s.object,p=o.internal.interaction.indexOf(d);p>-1&&o.internal.interaction.splice(p,1),s.eventCount&&d.raycast!==null&&o.internal.interaction.push(d)}return s&&s.props.attach===void 0&&(s.object.isBufferGeometry?s.props.attach="geometry":s.object.isMaterial&&(s.props.attach="material")),s&&hu(s),r}function hu(r){var e;if(!r.parent)return;r.props.onUpdate==null||r.props.onUpdate(r.object);let t=(e=r.root)==null||e.getState==null?void 0:e.getState();t&&t.internal.frames===0&&t.invalidate()}function eR(r,e){r.manual||(gS(r)?(r.left=e.width/-2,r.right=e.width/2,r.top=e.height/2,r.bottom=e.height/-2):r.aspect=e.width/e.height,r.updateProjectionMatrix())}var fi=r=>r?.isObject3D;function tR(r){return(r.eventObject||r.object).uuid+"/"+r.index+r.instanceId}function nR(r,e,t,s){let o=t.get(e);o&&(t.delete(e),t.size===0&&(r.delete(s),o.target.releasePointerCapture(s)))}function iR(r,e,t){let{internal:s}=r.getState();for(let o=0;o<s.interaction.length;o++)s.interaction[o]===e&&(s.interaction[o]=t);for(let o=0;o<s.initialHits.length;o++)s.initialHits[o]===e&&(s.initialHits[o]=t);s.hovered.forEach((o,l)=>{if(o.eventObject===e||o.object===e){s.hovered.delete(l);let c={...o,eventObject:o.eventObject===e?t:o.eventObject,object:o.object===e?t:o.object};s.hovered.set(tR(c),c)}}),s.capturedMap.forEach(o=>{for(let[l,c]of Array.from(o)){let{intersection:d}=c;l!==e&&d.object!==e&&d.eventObject!==e||(l===e&&o.delete(l),o.set(l===e?t:l,{...c,intersection:{...d,object:d.object===e?t:d.object,eventObject:d.eventObject===e?t:d.eventObject}}))}})}function rR(r,e){let{internal:t}=r.getState();t.interaction=t.interaction.filter(s=>s!==e),t.initialHits=t.initialHits.filter(s=>s!==e),t.hovered.forEach((s,o)=>{(s.eventObject===e||s.object===e)&&t.hovered.delete(o)}),t.capturedMap.forEach((s,o)=>{nR(t.capturedMap,e,s,o)})}var yg=r=>typeof r?.then=="function",sR=r=>Object.assign(Promise.resolve(r),{status:"fulfilled",value:r}),oR=r=>{let e=Promise.reject(r);return e.catch(()=>{}),Object.assign(e,{status:"rejected",reason:r})},aR=()=>{let r,e,t=new Promise((s,o)=>{r=l=>{Object.assign(t,{status:"fulfilled",value:l}),s(l)},e=l=>{Object.assign(t,{status:"rejected",reason:l}),o(l)}});return t.status="pending",t.catch(()=>{}),{promise:t,resolve:r,reject:e}},_g=r=>!!(r!=null&&r.render);function lR(r,e){let t={canvas:r,powerPreference:"high-performance",antialias:!0,alpha:!0};return typeof e=="function"?e(t):_g(e)?e:new hd({...t,...e})}function uR(r){if((r.hasInitialized==null?void 0:r.hasInitialized())===!1)return;let e=cu(()=>{var t;return r.dispose?r.dispose():(t=r.renderLists)==null||t.dispose==null?void 0:t.dispose()});if(yg(e))return Promise.resolve(e).catch(t=>console.warn("[R3F] Error disposing renderer",t)).then(()=>cu(()=>r.forceContextLoss==null?void 0:r.forceContextLoss()));cu(()=>r.forceContextLoss==null?void 0:r.forceContextLoss())}function cR(r,e){if(r){if(e)return uR(r);cu(()=>{var t;return(t=r.renderLists)==null||t.dispose==null?void 0:t.dispose()}),cu(()=>r.forceContextLoss==null?void 0:r.forceContextLoss())}}function cu(r){try{return r()}catch(e){}}var bg=Jt.createContext(null),fR=(r,e)=>{let t=Bb((d,p)=>{let m=new Q,v=new Q,_=new Q;function b(g=p().camera,A=v,L=p().size){let{width:R,height:D,top:N,left:M}=L,P=R/D;A.isVector3?_.copy(A):_.set(...A);let X=g.getWorldPosition(m).distanceTo(_);if(gS(g))return{width:R/g.zoom,height:D/g.zoom,top:N,left:M,factor:1,distance:X,aspect:P};{let F=g.fov*Math.PI/180,H=2*Math.tan(F/2)*X,k=H*(R/D);return{width:k,height:H,top:N,left:M,factor:R/k,distance:X,aspect:P}}}let y,x=g=>d(A=>({performance:{...A.performance,current:g}})),C=new vt;return{set:d,get:p,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},scene:null,xr:null,invalidate:(g=1)=>r(p(),g),advance:(g,A)=>e(g,A,p()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new Xl,pointer:C,mouse:C,frameloop:"always",onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{let g=p();y&&clearTimeout(y),g.performance.current!==g.performance.min&&x(g.performance.min),y=setTimeout(()=>x(p().performance.max),g.performance.debounce)}},size:{width:0,height:0,top:0,left:0},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:b},setEvents:g=>d(A=>({...A,events:{...A.events,...g}})),setSize:(g,A,L=0,R=0)=>{let D=p().camera,N={width:g,height:A,top:L,left:R};d(M=>({size:N,viewport:{...M.viewport,...b(D,v,N)}}))},setDpr:g=>d(A=>{let L=vg(g);return{viewport:{...A.viewport,dpr:L,initialDpr:A.viewport.initialDpr||L}}}),setFrameloop:(g="always")=>{let A=p().clock;A.stop(),A.elapsedTime=0,g!=="never"&&(A.start(),A.elapsedTime=0),d(()=>({frameloop:g}))},previousRoot:void 0,internal:{interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,lastEvent:Jt.createRef(),active:!1,frames:0,priority:0,subscribe:(g,A,L)=>{let R=p().internal;return R.priority=R.priority+(A>0?1:0),R.subscribers.push({ref:g,priority:A,store:L}),R.subscribers=R.subscribers.sort((D,N)=>D.priority-N.priority),()=>{let D=p().internal;D!=null&&D.subscribers&&(D.priority=D.priority-(A>0?1:0),D.subscribers=D.subscribers.filter(N=>N.ref!==g))}}}}}),s=t.getState(),o=s.size,l=s.viewport.dpr,c=s.camera;return t.subscribe(()=>{let{camera:d,size:p,viewport:m,gl:v,set:_}=t.getState();if(p.width!==o.width||p.height!==o.height||m.dpr!==l){o=p,l=m.dpr,eR(d,p),m.dpr>0&&v.setPixelRatio(m.dpr);let b=typeof HTMLCanvasElement<"u"&&v.domElement instanceof HTMLCanvasElement;v.setSize(p.width,p.height,b)}d!==c&&(c=d,_(b=>({viewport:{...b.viewport,...b.viewport.getCurrentViewport(d)}})))}),t.subscribe(d=>r(d)),t};function Sg(){let r=Jt.useContext(bg);if(!r)throw new Error("R3F: Hooks can only be used within the Canvas component!");return r}function Pd(r=t=>t,e){return Sg()(r,e)}function xg(r,e=0){let t=Sg(),s=t.getState().internal.subscribe,o=$C(r);return mg(()=>s(o,e,t),[e,s,t]),null}var oS=new WeakMap,dR=r=>{var e;return typeof r=="function"&&(r==null||(e=r.prototype)==null?void 0:e.constructor)===r};function bS(r,e){return function(t,...s){let o;return dR(t)?(o=oS.get(t),o||(o=new t,oS.set(t,o))):o=t,r&&r(o),Promise.all(s.map(l=>new Promise((c,d)=>o.load(l,p=>{fi(p?.scene)&&Object.assign(p,vS(p.scene)),c(p)},e,p=>d(new Error(\`Could not load \${l}: \${p?.message}\`))))))}}function Mg(r,e,t,s){let o=Array.isArray(e)?e:[e],l=Gb(bS(t,s),[r,...o],{equal:gn.equ});return Array.isArray(e)?l:l[0]}Mg.preload=function(r,e,t){let s=Array.isArray(e)?e:[e];return Wb(bS(t),[r,...s])};Mg.clear=function(r,e){let t=Array.isArray(e)?e:[e];return Xb([r,...t])};var hR=1,aS=8,xd=32,lS=2,pR=268435456,mR={objects:"shallow"};function gR(r,e){if(!e&&typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement&&r.parentElement){let{width:t,height:s,top:o,left:l}=r.parentElement.getBoundingClientRect();return{width:t,height:s,top:o,left:l}}else if(!e&&typeof OffscreenCanvas<"u"&&r instanceof OffscreenCanvas)return{width:r.width,height:r.height,top:0,left:0};return{width:0,height:0,top:0,left:0,...e}}function vR({store:r,configuration:e},t,s){let{gl:o,scene:l,camera:c,shadows:d=!1,linear:p=!1,flat:m=!1,legacy:v=!1,frameloop:_="always",dpr:b=[1,2],performance:y,onPointerMissed:x}=s,C=gR(t,s.size),S={...s,shadows:d,linear:p,flat:m,legacy:v,frameloop:_,size:C},g=r.getState(),A=g.gl,L=e.previous,R=F=>!L||!gn.equ(S[F],L[F],mR);e.previous=void 0;let D=g.raycaster;if(D||g.set({raycaster:D=new Wl}),R("raycaster")){var N;let{params:F,...H}=(N=s.raycaster)!=null?N:{};Us(D,{...H,params:{...D.params,...F}})}if(!g.camera||g.camera===e.camera&&R("camera")){e.camera=c;let F=c?.isCamera,H=F?c:s.orthographic?new Aa(0,0,0,0,.1,1e3):new ai(75,0,.1,1e3);F||(H.position.z=5,c&&(Us(H,c),H.manual||("aspect"in c||"left"in c||"right"in c||"bottom"in c||"top"in c)&&(H.manual=!0,H.updateProjectionMatrix())),!g.camera&&!(c!=null&&c.rotation)&&H.lookAt(0,0,0)),g.set({camera:H}),D.camera=H}if(!g.scene){let F;l!=null&&l.isScene?(F=l,Md(F,r,"",{})):(F=new uo,Md(F,r,"",{}),l&&Us(F,l)),g.set({scene:F})}if(s.events&&!g.events.handlers&&g.set({events:s.events(r)}),R("size")&&g.setSize(C.width,C.height,C.top,C.left),g.viewport.dpr!==vg(b)&&g.setDpr(b),R("frameloop")&&g.setFrameloop(_),R("onPointerMissed")&&g.set({onPointerMissed:x}),y&&R("performance")&&g.set(F=>({performance:{...F.performance,...y}})),!g.xr){var M;let F=(q,z)=>{let J=r.getState();J.frameloop!=="never"&&Cg(q,!0,J,z)},H=()=>{let q=r.getState();q.gl.xr.enabled=q.gl.xr.isPresenting,q.gl.xr.setAnimationLoop(q.gl.xr.isPresenting?F:null),q.gl.xr.isPresenting||Nd(q)},k={connect(){let q=r.getState().gl;q.xr.addEventListener("sessionstart",H),q.xr.addEventListener("sessionend",H)},disconnect(){let q=r.getState().gl;q.xr.removeEventListener("sessionstart",H),q.xr.removeEventListener("sessionend",H)}};typeof((M=A.xr)==null?void 0:M.addEventListener)=="function"&&k.connect(),g.set({xr:k})}if(A.shadowMap&&R("shadows")){let F=A.shadowMap.enabled,H=A.shadowMap.type;if(A.shadowMap.enabled=!!d,gn.boo(d))A.shadowMap.type=Ra;else if(gn.str(d)){var P;let k={basic:tm,percentage:mo,soft:Ra,variance:Ls};A.shadowMap.type=(P=k[d])!=null?P:Ra}else gn.obj(d)&&Object.assign(A.shadowMap,d);(F!==A.shadowMap.enabled||H!==A.shadowMap.type)&&(A.shadowMap.needsUpdate=!0)}let X=o&&!gn.fun(o)&&!_g(o)?o:void 0;R("legacy")&&(gt.enabled=!v,g.set({legacy:v})),R("linear")&&(X?.outputColorSpace===void 0&&(A.outputColorSpace=p?lo:ei),g.set({linear:p})),R("flat")&&(X?.toneMapping===void 0&&(A.toneMapping=m?$i:ql),g.set({flat:m})),X&&R("gl")&&Us(A,X),e.previous=S}function yR(r){let e=()=>{var o;return(o=r.store.getState().gl)==null?void 0:o.xr},t=()=>{var o,l,c,d;let p=r.store.getState();if((o=e())!=null&&o.isPresenting||(l=e())!=null&&l.getSession!=null&&l.getSession()){e().addEventListener("sessionend",t);return}(c=e())==null||c.removeEventListener==null||c.removeEventListener("sessionend",t);let m=r.configuration.previous;if(!m)return;let v=(d=m.dpr)!=null?d:[1,2];p.viewport.dpr!==vg(v)&&p.setDpr(v)},s=jC(t);return()=>{var o;s(),(o=e())==null||o.removeEventListener==null||o.removeEventListener("sessionend",t)}}var _R={name:"@react-three/fiber",version:"9.8.2",description:"A React renderer for Threejs",keywords:["react","renderer","fiber","three","threejs"],author:"Paul Henschel (https://github.com/drcmda)",license:"MIT",maintainers:["Josh Ellis (https://github.com/joshuaellis)","Cody Bennett (https://github.com/codyjasonbennett)","Kris Baumgarter (https://github.com/krispya)"],bugs:{url:"https://github.com/pmndrs/react-three-fiber/issues"},homepage:"https://github.com/pmndrs/react-three-fiber#readme",repository:{type:"git",url:"git+https://github.com/pmndrs/react-three-fiber.git"},collective:{type:"opencollective",url:"https://opencollective.com/react-three-fiber"},main:"dist/react-three-fiber.cjs.js",module:"dist/react-three-fiber.esm.js",types:"dist/react-three-fiber.cjs.d.ts","react-native":"native/dist/react-three-fiber-native.cjs.js",files:["dist","native","react-reconciler","CHANGELOG.md"],sideEffects:!1,preconstruct:{entrypoints:["index.tsx","native.tsx"]},scripts:{prebuild:"cp ../../readme.md readme.md"},devDependencies:{"@types/react-reconciler":"^0.33.0","react-reconciler":"^0.34.0"},dependencies:{"@babel/runtime":"^7.17.8","@types/webxr":"*","base64-js":"^1.5.1",buffer:"^6.0.3","its-fine":"^2.1.1","react-use-measure":"^2.1.7",scheduler:"^0.28.0","suspend-react":"^0.1.3","use-sync-external-store":"^1.4.0",zustand:"^5.0.3"},peerDependencies:{expo:">=43.0","expo-asset":">=8.4","expo-file-system":">=11.0","expo-gl":">=11.0",react:">=19 <19.4","react-dom":">=19 <19.4","react-native":">=0.78",three:">=0.156"},peerDependenciesMeta:{"react-dom":{optional:!0},"react-native":{optional:!0},expo:{optional:!0},"expo-asset":{optional:!0},"expo-file-system":{optional:!0},"expo-gl":{optional:!0}}};function bR(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var uS={exports:{}},fg={exports:{}};fg.exports;var cS;function SR(){return cS||(cS=1,(function(r){r.exports=function(e){function t(n,i,a,u){return new vx(n,i,a,u)}function s(){}function o(n){var i="https://react.dev/errors/"+n;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(n){for(var i=n,a=i;a&&!a.alternate;)i=a,(i.flags&4098)!==0&&(n=i.return),a=i.return;for(;i.return;)i=i.return;return i.tag===3?n:null}function c(n){if(l(n)!==n)throw Error(o(188))}function d(n){var i=n.alternate;if(!i){if(i=l(n),i===null)throw Error(o(188));return i!==n?null:n}for(var a=n,u=i;;){var f=a.return;if(f===null)break;var h=f.alternate;if(h===null){if(u=f.return,u!==null){a=u;continue}break}if(f.child===h.child){for(h=f.child;h;){if(h===a)return c(f),n;if(h===u)return c(f),i;h=h.sibling}throw Error(o(188))}if(a.return!==u.return)a=f,u=h;else{for(var w=!1,O=f.child;O;){if(O===a){w=!0,a=f,u=h;break}if(O===u){w=!0,u=f,a=h;break}O=O.sibling}if(!w){for(O=h.child;O;){if(O===a){w=!0,a=h,u=f;break}if(O===u){w=!0,u=h,a=f;break}O=O.sibling}if(!w)throw Error(o(189))}}if(a.alternate!==u)throw Error(o(190))}if(a.tag!==3)throw Error(o(188));return a.stateNode.current===a?n:i}function p(n){var i=n.tag;if(i===5||i===26||i===27||i===6)return n;for(n=n.child;n!==null;){if(i=p(n),i!==null)return i;n=n.sibling}return null}function m(n){var i=n.tag;if(i===5||i===26||i===27||i===6)return n;for(n=n.child;n!==null;){if(n.tag!==4&&(i=m(n),i!==null))return i;n=n.sibling}return null}function v(n){return n===null||typeof n!="object"?null:(n=Fv&&n[Fv]||n["@@iterator"],typeof n=="function"?n:null)}function _(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===wx?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Uo:return"Fragment";case Fh:return"Profiler";case Dv:return"StrictMode";case Oh:return"Suspense";case zh:return"SuspenseList";case Hh:return"Activity";case Vh:return"ViewTransition"}if(typeof n=="object")switch(n.$$typeof){case Fo:return"Portal";case kr:return n.displayName||"Context";case kv:return(n._context.displayName||"Context")+".Consumer";case Uh:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Bh:return i=n.displayName||null,i!==null?i:_(n.type)||"Memo";case cs:i=n._payload,n=n._init;try{return _(n(i))}catch{}}return null}function b(n){return{current:n}}function y(n){0>Bo||(n.current=Zh[Bo],Zh[Bo]=null,Bo--)}function x(n,i){Bo++,Zh[Bo]=n.current,n.current=i}function C(n){return n>>>=0,n===0?32:31-(fM(n)/dM|0)|0}function S(n){var i=n&42;if(i!==0)return i;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&-n;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function g(n,i,a){var u=n.pendingLanes;if(u===0)return 0;var f=0,h=n.suspendedLanes,w=n.pingedLanes;n=n.warmLanes;var O=u&134217727;return O!==0?(u=O&~h,u!==0?f=S(u):(w&=O,w!==0?f=S(w):a||(a=O&~n,a!==0&&(f=S(a))))):(O=u&~h,O!==0?f=S(O):w!==0?f=S(w):a||(a=u&~n,a!==0&&(f=S(a)))),f===0?0:i!==0&&i!==f&&(i&h)===0&&(h=f&-f,a=i&-i,h>=a||h===32&&(a&4194048)!==0)?i:f}function A(n,i){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&i)===0}function L(n,i){(i&8)!==0&&(i|=i&32);var a=n.entangledLanes;if(a!==0)for(n=n.entanglements,a&=i;0<a;){var u=31-xi(a),f=1<<u;i|=n[u],a&=~f}return i}function R(n,i){switch(n){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function D(){var n=Yu;return Yu<<=1,(Yu&62914560)===0&&(Yu=4194304),n}function N(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function M(n,i){n.pendingLanes|=i,i!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function P(n,i,a,u,f,h){var w=n.pendingLanes;n.pendingLanes=a,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=a,n.entangledLanes&=a,n.errorRecoveryDisabledLanes&=a,n.shellSuspendCounter=0;var O=n.entanglements,ie=n.expirationTimes,he=n.hiddenUpdates;for(a=w&~a;0<a;){var _e=31-xi(a),Ne=1<<_e;O[_e]=0,ie[_e]=-1;var Ue=he[_e];if(Ue!==null)for(he[_e]=null,_e=0;_e<Ue.length;_e++){var mt=Ue[_e];mt!==null&&(mt.lane&=-536870913)}a&=~Ne}u!==0&&X(n,u,0),h!==0&&f===0&&n.tag!==0&&(n.suspendedLanes|=h&~(w&~i))}function X(n,i,a){n.pendingLanes|=i,n.suspendedLanes&=~i;var u=31-xi(i);n.entangledLanes|=i,n.entanglements[u]=n.entanglements[u]|1073741824|a&261930}function F(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var u=31-xi(a),f=1<<u;f&i|n[u]&i&&(n[u]|=i),a&=~f}}function H(n,i){var a=i&-i;return a=(a&42)!==0?1:k(a),(a&(n.suspendedLanes|i))!==0?0:a}function k(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function q(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function z(n){if(typeof vM=="function"&&yM(n),Mi&&typeof Mi.setStrictMode=="function")try{Mi.setStrictMode(al,n)}catch{}}function J(n,i){if(n.name!=null&&n.name!=="auto")return n.name;if(i.autoName!==null)return i.autoName;n=ir.identifierPrefix;var a=_M++;return n="_"+n+"t_"+a.toString(32)+"_",i.autoName=n}function oe(n){var i;if(n==null||typeof n=="string")return n;var a=null,u=na;if(u!==null)for(var f=0;f<u.length;f++){var h=n[u[f]];if(h!=null){if(h==="none")return"none";a=a==null?h:a+(" "+h)}}return(i=a)!=null?i:n.default}function U(n,i){return n=oe(n),i=oe(i),i==null?n==="auto"?null:n:i==="auto"?null:i}function re(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}function W(n){if(Qh===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\\n( *(at )?)/);Qh=i&&i[1]||"",fy=-1<a.stack.indexOf(\`
    at\`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return\`
\`+Qh+n+fy}function ne(n,i){if(!n||ep)return"";ep=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var u={DetermineComponentFrameRoot:function(){try{if(i){var Ne=function(){throw Error()};if(Object.defineProperty(Ne.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Ne,[])}catch(Et){var Ue=Et}Reflect.construct(n,[],Ne)}else{try{Ne.call()}catch(Et){Ue=Et}Ne=!1;try{var mt=Object.getOwnPropertyDescriptor(n.prototype,"props");Object.defineProperty(n.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Ne=!0,new n}finally{Ne&&(mt!==void 0?Object.defineProperty(n.prototype,"props",mt):delete n.prototype.props)}}}else{try{throw Error()}catch(Et){Ue=Et}(Ne=n())&&typeof Ne.catch=="function"&&Ne.catch(function(){})}}catch(Et){if(Et&&Ue&&typeof Et.stack=="string")return[Et.stack,Ue.stack]}return[null,null]}};u.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(u.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(u.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=u.DetermineComponentFrameRoot(),w=h[0],O=h[1];if(w&&O){var ie=w.split(\`
\`),he=O.split(\`
\`);for(f=u=0;u<ie.length&&!ie[u].includes("DetermineComponentFrameRoot");)u++;for(;f<he.length&&!he[f].includes("DetermineComponentFrameRoot");)f++;if(u===ie.length||f===he.length)for(u=ie.length-1,f=he.length-1;1<=u&&0<=f&&ie[u]!==he[f];)f--;for(;1<=u&&0<=f;u--,f--)if(ie[u]!==he[f]){if(u!==1||f!==1)do if(u--,f--,0>f||ie[u]!==he[f]){var _e=\`
\`+ie[u].replace(" at new "," at ");return n.displayName&&_e.includes("<anonymous>")&&(_e=_e.replace("<anonymous>",n.displayName)),_e}while(1<=u&&0<=f);break}}}finally{ep=!1,Error.prepareStackTrace=a}return(a=n?n.displayName||n.name:"")?W(a):""}function le(n,i){switch(n.tag){case 26:case 27:case 5:return W(n.type);case 16:return W("Lazy");case 13:return n.child!==i&&i!==null?W("Suspense Fallback"):W("Suspense");case 19:return W("SuspenseList");case 0:case 15:return ne(n.type,!1);case 11:return ne(n.type.render,!1);case 1:return ne(n.type,!0);case 31:return W("Activity");case 30:return W("ViewTransition");default:return""}}function me(n){try{var i="",a=null;do i+=le(n,a),a=n,n=n.return;while(n);return i}catch(u){return\`
Error generating stack: \`+u.message+\`
\`+u.stack}}function ge(n,i){if(typeof n=="object"&&n!==null){var a=dy.get(n);return a!==void 0?a:(i={value:n,source:i,stack:me(i)},dy.set(n,i),i)}return{value:n,source:i,stack:me(i)}}function K(n,i){Vo[Go++]=ll,Vo[Go++]=Zu,Zu=n,ll=i}function ve(n,i,a){zi[Bi++]=vr,zi[Bi++]=yr,zi[Bi++]=fs,fs=n;var u=vr;n=yr;var f=32-xi(u)-1;u&=~(1<<f),a+=1;var h=32-xi(i)+f;if(30<h){var w=f-f%5;h=(u&(1<<w)-1).toString(32),u>>=w,f-=w,vr=1<<32-xi(i)+f|a<<f|u,yr=h+n}else vr=1<<h|a<<f|u,yr=n}function Ie(n){n.return!==null&&(K(n,1),ve(n,1,0))}function We(n){for(;n===Zu;)Zu=Vo[--Go],Vo[Go]=null,ll=Vo[--Go],Vo[Go]=null;for(;n===fs;)fs=zi[--Bi],zi[Bi]=null,yr=zi[--Bi],zi[Bi]=null,vr=zi[--Bi],zi[Bi]=null}function Le(n,i){zi[Bi++]=vr,zi[Bi++]=yr,zi[Bi++]=fs,vr=i.id,yr=i.overflow,fs=n}function Ke(n,i){x(ds,i),x(ul,n),x(Hn,null),n=Ax(i),y(Hn),x(Hn,n)}function Tt(){y(Hn),y(ul),y(ds)}function Ge(n){var i=n.memoizedState;i!==null&&(i=i.memoizedState,mr?Ur._currentValue=i:Ur._currentValue2=i,x(Ju,n)),i=Hn.current;var a=Cx(i,n.type);i!==a&&(x(ul,n),x(Hn,a))}function ut(n){ul.current===n&&(y(Hn),y(ul)),Ju.current===n&&(y(Ju),mr?Ur._currentValue=Oo:Ur._currentValue2=Oo)}function it(n){var i=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Yn(ge(i,n)),tp}function st(n,i){if(!Bn)throw Error(o(175));V1(n.stateNode,n.type,n.memoizedProps,i,n)||it(n,!0)}function Gt(n){for(Cn=n.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Hi=!1;return;case 27:case 3:Hi=!0;return;default:Cn=Cn.return}}function Lt(n){if(!Bn||n!==Cn)return!1;if(!ht)return Gt(n),ht=!0,!1;var i=n.tag;if(tn?i!==3&&i!==27&&(i!==5||Qv(n.type)&&!Gu(n.type,n.memoizedProps))&&jt&&it(n):i!==3&&(i!==5||Qv(n.type)&&!Gu(n.type,n.memoizedProps))&&jt&&it(n),Gt(n),i===13){if(!Bn)throw Error(o(316));if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(317));jt=$1(n)}else if(i===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(317));jt=q1(n)}else jt=tn&&i===27?N1(n.type,jt):Cn?Kv(n.stateNode):null;return!0}function Wt(){Bn&&(jt=Cn=null,ht=!1)}function Dt(){var n=hs;return n!==null&&(vi===null?vi=n:vi.push.apply(vi,n),hs=null),n}function Yn(n){hs===null?hs=[n]:hs.push(n)}function Bt(n,i,a){mr?(x(Ku,i._currentValue),i._currentValue=a):(x(Ku,i._currentValue2),i._currentValue2=a)}function ln(n){var i=Ku.current;mr?n._currentValue=i:n._currentValue2=i,y(Ku)}function kn(n,i,a){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===a)break;n=n.return}}function jn(n,i,a,u){var f=n.child;for(f!==null&&(f.return=n);f!==null;){var h=f.dependencies;if(h!==null){var w=f.child;h=h.firstContext;e:for(;h!==null;){var O=h;h=f;for(var ie=0;ie<i.length;ie++)if(O.context===i[ie]){h.lanes|=a,O=h.alternate,O!==null&&(O.lanes|=a),kn(h.return,a,n),u||(w=null);break e}h=O.next}}else if(f.tag===18){if(w=f.return,w===null)throw Error(o(341));w.lanes|=a,h=w.alternate,h!==null&&(h.lanes|=a),kn(w,a,n),w=null}else f.tag===13&&f.memoizedState!==null&&f.memoizedState.dehydrated===null?(f.lanes|=a,w=f.alternate,w!==null&&(w.lanes|=a),kn(f.return,a,n),w=f.child,w=w!==null?w.sibling:null):w=f.child;if(w!==null)w.return=f;else for(w=f;w!==null;){if(w===n){w=null;break}if(f=w.sibling,f!==null){f.return=w.return,w=f;break}w=w.return}f=w}}function G(n,i,a,u){n=null;for(var f=i,h=!1;f!==null;){if(!h){if((f.flags&524288)!==0)h=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var w=f.alternate;if(w===null)throw Error(o(387));if(w=w.memoizedProps,w!==null){var O=f.type;wi(f.pendingProps.value,w.value)||(n!==null?n.push(O):n=[O])}}else if(f===Ju.current){if(w=f.alternate,w===null)throw Error(o(387));w.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(n!==null?n.push(Ur):n=[Ur])}f=f.return}return n!==null&&jn(i,n,a,u),i.flags|=262144,n!==null}function Fn(n){for(n=n.firstContext;n!==null;){var i=n.context;if(!wi(mr?i._currentValue:i._currentValue2,n.memoizedValue))return!0;n=n.next}return!1}function At(n){$s=n,Or=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function at(n){return un($s,n)}function Re(n,i){return $s===null&&At(n),un(n,i)}function un(n,i){var a=mr?i._currentValue:i._currentValue2;if(i={context:i,memoizedValue:a,next:null},Or===null){if(n===null)throw Error(o(308));Or=i,n.dependencies={lanes:0,firstContext:i},n.flags|=524288}else Or=Or.next=i;return a}function qe(){return{controller:new SM,data:new Map,refCount:0}}function Ye(n){n.refCount--,n.refCount===0&&xM(MM,function(){n.controller.abort()})}function I(n,i){if((n.pendingLanes&4194048)!==0){var a=n.transitionTypes;for(a===null&&(a=n.transitionTypes=[]),n=0;n<i.length;n++){var u=i[n];a.indexOf(u)===-1&&a.push(u)}}}function T(n){var i=n.transitionTypes;return n.transitionTypes=null,i}function j(){}function pe(n){n!==Xo&&n.next===null&&(Xo===null?Wo=Xo=n:Xo=Xo.next=n),Qu=!0,np||(np=!0,B())}function de(n,i){if(!ip&&Qu){ip=!0;do for(var a=!1,u=Wo;u!==null;){if(!i)if(n!==0){var f=u.pendingLanes;if(f===0)var h=0;else{var w=u.suspendedLanes,O=u.pingedLanes;h=(1<<31-xi(42|n)+1)-1,h&=f&~(w&~O),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(a=!0,Ee(u,h))}else h=St,h=g(u,u===Ht?h:0,u.cancelPendingCommit!==null||u.timeoutHandle!==qs),(h&3)===0||A(u,h)||(a=!0,Ee(u,h));u=u.next}while(a);ip=!1}}function Te(){Ce()}function Ce(){Qu=np=!1;var n=0;Ys!==0&&Ux()&&(n=Ys);for(var i=pi(),a=null,u=Wo;u!==null;){var f=u.next,h=ue(u,i);h===0?(u.next=null,a===null?Wo=f:a.next=f,f===null&&(Xo=a)):(a=u,(n!==0||(h&3)!==0)&&(Qu=!0)),u=f}rn!==0&&rn!==5||de(n,!1),Ys!==0&&(Ys=0)}function ue(n,i){for(var a=n.suspendedLanes,u=n.pingedLanes,f=n.expirationTimes,h=n.pendingLanes&-62914561;0<h;){var w=31-xi(h),O=1<<w,ie=f[w];ie===-1?((O&a)===0||(O&u)!==0)&&(f[w]=R(O,i)):ie<=i&&(n.expiredLanes|=O),h&=~O}if(i=Ht,a=St,a=g(n,n===i?a:0,n.cancelPendingCommit!==null||n.timeoutHandle!==qs),u=n.callbackNode,a===0||n===i&&(Ut===2||Ut===9)||n.cancelPendingCommit!==null)return u!==null&&u!==null&&Jh(u),n.callbackNode=null,n.callbackPriority=0;if((a&3)===0||A(n,a)){if(i=a&-a,i===n.callbackPriority)return i;switch(u!==null&&Jh(u),q(a)){case 2:case 8:a=mM;break;case 32:a=Kh;break;case 268435456:a=gM;break;default:a=Kh}return u=ce.bind(null,n),a=ju(a,u),n.callbackPriority=i,n.callbackNode=a,i}return u!==null&&u!==null&&Jh(u),n.callbackPriority=2,n.callbackNode=null,2}function ce(n,i){if(rn!==0&&rn!==5)return n.callbackNode=null,n.callbackPriority=0,null;var a=n.callbackNode;if(il()&&n.callbackNode!==a)return null;var u=St;return u=g(n,n===Ht?u:0,n.cancelPendingCommit!==null||n.timeoutHandle!==qs),u===0?null:(hv(n,u,i),ue(n,pi()),n.callbackNode!=null&&n.callbackNode===a?ce.bind(null,n):null)}function Ee(n,i){if(il())return null;hv(n,i,!0)}function B(){Xx?qx(function(){(_t&6)!==0?ju(uy,Te):Ce()}):ju(uy,Te)}function fe(){if(Ys===0){var n=js;n===0&&(n=qu,qu<<=1,(qu&261888)===0&&(qu=256)),Ys=n}return Ys}function ae(n,i){if(fl===null){var a=fl=[];rp=0,js=fe(),qo={status:"pending",value:void 0,then:function(u){a.push(u)}}}return rp++,i.then(Ae,Ae),i}function Ae(){if(--rp===0&&(cl=null,fl!==null)){qo!==null&&(qo.status="fulfilled");var n=fl;fl=null,js=0,qo=null;for(var i=0;i<n.length;i++)(0,n[i])()}}function Se(n,i){var a=[],u={status:"pending",value:null,reason:null,then:function(f){a.push(f)}};return n.then(function(){u.status="fulfilled",u.value=i;for(var f=0;f<a.length;f++)(0,a[f])(i)},function(f){for(u.status="rejected",u.reason=f,f=0;f<a.length;f++)(0,a[f])(void 0)}),u}function Me(){var n=Zs.current;return n!==null?n:Ht.pooledCache}function Ve(n,i){i===null?x(Zs,Zs.current):x(Zs,i.pool)}function ot(){var n=Me();return n===null?null:{parent:mr?nn._currentValue:nn._currentValue2,pool:n}}function ye(n,i){if(wi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),u=Object.keys(i);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var f=a[u];if(!bM.call(i,f)||!wi(n[f],i[f]))return!1}return!0}function Xe(n){return n=n.status,n==="fulfilled"||n==="rejected"}function rt(n,i,a){switch(a=n[a],a===void 0?n.push(i):a!==i&&(i.then(j,j),i=a),i.status){case"fulfilled":return i.value;case"rejected":throw n=i.reason,dn(n),n===void 0&&!("reason"in i)?Error(o(600)):n;default:if(typeof i.status=="string")i.then(j,j);else{if(n=Ht,n!==null&&100<n.shellSuspendCounter)throw Error(o(482));n=i,n.status="pending",n.then(function(u){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=u}},function(u){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=u}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw n=i.reason,dn(n),n}throw Js=i,$o}}function Pe(n){try{var i=n._init;return i(n._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Js=a,$o):a}}function Ct(){if(Js===null)throw Error(o(459));var n=Js;return Js=null,n}function dn(n){if(n===$o||n===ec)throw Error(o(483))}function yi(n){var i=dl;return dl+=1,Yo===null&&(Yo=[]),rt(Yo,n,i)}function Zi(n,i){i=i.props.ref,n.ref=i!==void 0?i:null}function is(n,i){throw i.$$typeof===bx?Error(o(525)):(n=Object.prototype.toString.call(i),Error(o(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n)))}function _u(n){function i(ee,$){if(n){var se=ee.deletions;se===null?(ee.deletions=[$],ee.flags|=16):se.push($)}}function a(ee,$){if(!n)return null;for(;$!==null;)i(ee,$),$=$.sibling;return null}function u(ee){for(var $=new Map;ee!==null;)ee.key===null?$.set(ee.index,ee):$.set(ee.key,ee),ee=ee.sibling;return $}function f(ee,$){return ee=Dr(ee,$),ee.index=0,ee.sibling=null,ee}function h(ee,$,se){return ee.index=se,n?(se=ee.alternate,se!==null?(se=se.index,se<$?(ee.flags|=2,$):se):(ee.flags|=134217730,$)):(ee.flags|=1048576,$)}function w(ee){return n&&ee.alternate===null&&(ee.flags|=134217730),ee}function O(ee,$,se,be){return $===null||$.tag!==6?($=Nh(se,ee.mode,be),$.return=ee,$):($=f($,se),$.return=ee,$)}function ie(ee,$,se,be){var Ze=se.type;return Ze===Uo?(ee=_e(ee,$,se.props.children,be,se.key),Zi(ee,se),ee):$!==null&&($.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===cs&&Pe(Ze)===$.type)?($=f($,se.props),Zi($,se),$.return=ee,$):($=Bu(se.type,se.key,se.props,null,ee.mode,be),Zi($,se),$.return=ee,$)}function he(ee,$,se,be){return $===null||$.tag!==4||$.stateNode.containerInfo!==se.containerInfo||$.stateNode.implementation!==se.implementation?($=Lh(se,ee.mode,be),$.return=ee,$):($=f($,se.children||[]),$.return=ee,$)}function _e(ee,$,se,be,Ze){return $===null||$.tag!==7?($=Xs(se,ee.mode,be,Ze),$.return=ee,$):($=f($,se),$.return=ee,$)}function Ne(ee,$,se){if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return $=Nh(""+$,ee.mode,se),$.return=ee,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case Hu:return se=Bu($.type,$.key,$.props,null,ee.mode,se),Zi(se,$),se.return=ee,se;case Fo:return $=Lh($,ee.mode,se),$.return=ee,$;case cs:return $=Pe($),Ne(ee,$,se)}if(Vu($)||v($))return $=Xs($,ee.mode,se,null),$.return=ee,$;if(typeof $.then=="function")return Ne(ee,yi($),se);if($.$$typeof===kr)return Ne(ee,Re(ee,$),se);is(ee,$)}return null}function Ue(ee,$,se,be){var Ze=$!==null?$.key:null;if(typeof se=="string"&&se!==""||typeof se=="number"||typeof se=="bigint")return Ze!==null?null:O(ee,$,""+se,be);if(typeof se=="object"&&se!==null){switch(se.$$typeof){case Hu:return se.key===Ze?ie(ee,$,se,be):null;case Fo:return se.key===Ze?he(ee,$,se,be):null;case cs:return se=Pe(se),Ue(ee,$,se,be)}if(Vu(se)||v(se))return Ze!==null?null:_e(ee,$,se,be,null);if(typeof se.then=="function")return Ue(ee,$,yi(se),be);if(se.$$typeof===kr)return Ue(ee,$,Re(ee,se),be);is(ee,se)}return null}function mt(ee,$,se,be,Ze){if(typeof be=="string"&&be!==""||typeof be=="number"||typeof be=="bigint")return ee=ee.get(se)||null,O($,ee,""+be,Ze);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case Hu:return ee=ee.get(be.key===null?se:be.key)||null,ie($,ee,be,Ze);case Fo:return ee=ee.get(be.key===null?se:be.key)||null,he($,ee,be,Ze);case cs:return be=Pe(be),mt(ee,$,se,be,Ze)}if(Vu(be)||v(be))return ee=ee.get(se)||null,_e($,ee,be,Ze,null);if(typeof be.then=="function")return mt(ee,$,se,yi(be),Ze);if(be.$$typeof===kr)return mt(ee,$,se,Re($,be),Ze);is($,be)}return null}function Et(ee,$,se,be){for(var Ze=null,sn=null,Qe=$,Pt=$=0,Sn=null;Qe!==null&&Pt<se.length;Pt++){Qe.index>Pt?(Sn=Qe,Qe=null):Sn=Qe.sibling;var wt=Ue(ee,Qe,se[Pt],be);if(wt===null){Qe===null&&(Qe=Sn);break}n&&Qe&&wt.alternate===null&&i(ee,Qe),$=h(wt,$,Pt),sn===null?Ze=wt:sn.sibling=wt,sn=wt,Qe=Sn}if(Pt===se.length)return a(ee,Qe),ht&&K(ee,Pt),Ze;if(Qe===null){for(;Pt<se.length;Pt++)Qe=Ne(ee,se[Pt],be),Qe!==null&&($=h(Qe,$,Pt),sn===null?Ze=Qe:sn.sibling=Qe,sn=Qe);return ht&&K(ee,Pt),Ze}for(Qe=u(Qe);Pt<se.length;Pt++)Sn=mt(Qe,ee,Pt,se[Pt],be),Sn!==null&&(n&&(wt=Sn.alternate,wt!==null&&Qe.delete(wt.key===null?Pt:wt.key)),$=h(Sn,$,Pt),sn===null?Ze=Sn:sn.sibling=Sn,sn=Sn);return n&&Qe.forEach(function(bs){return i(ee,bs)}),ht&&K(ee,Pt),Ze}function _s(ee,$,se,be){if(se==null)throw Error(o(151));for(var Ze=null,sn=null,Qe=$,Pt=$=0,Sn=null,wt=se.next();Qe!==null&&!wt.done;Pt++,wt=se.next()){Qe.index>Pt?(Sn=Qe,Qe=null):Sn=Qe.sibling;var bs=Ue(ee,Qe,wt.value,be);if(bs===null){Qe===null&&(Qe=Sn);break}n&&Qe&&bs.alternate===null&&i(ee,Qe),$=h(bs,$,Pt),sn===null?Ze=bs:sn.sibling=bs,sn=bs,Qe=Sn}if(wt.done)return a(ee,Qe),ht&&K(ee,Pt),Ze;if(Qe===null){for(;!wt.done;Pt++,wt=se.next())wt=Ne(ee,wt.value,be),wt!==null&&($=h(wt,$,Pt),sn===null?Ze=wt:sn.sibling=wt,sn=wt);return ht&&K(ee,Pt),Ze}for(Qe=u(Qe);!wt.done;Pt++,wt=se.next())wt=mt(Qe,ee,Pt,wt.value,be),wt!==null&&(n&&(Sn=wt.alternate,Sn!==null&&Qe.delete(Sn.key===null?Pt:Sn.key)),$=h(wt,$,Pt),sn===null?Ze=wt:sn.sibling=wt,sn=wt);return n&&Qe.forEach(function(CM){return i(ee,CM)}),ht&&K(ee,Pt),Ze}function io(ee,$,se,be){if(typeof se=="object"&&se!==null&&se.type===Uo&&se.key===null&&se.props.ref===void 0&&(se=se.props.children),typeof se=="object"&&se!==null){switch(se.$$typeof){case Hu:e:{for(var Ze=se.key;$!==null;){if($.key===Ze){if(Ze=se.type,Ze===Uo){if($.tag===7){a(ee,$.sibling),be=f($,se.props.children),Zi(be,se),be.return=ee,ee=be;break e}}else if($.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===cs&&Pe(Ze)===$.type){a(ee,$.sibling),be=f($,se.props),Zi(be,se),be.return=ee,ee=be;break e}a(ee,$);break}else i(ee,$);$=$.sibling}se.type===Uo?(be=Xs(se.props.children,ee.mode,be,se.key),Zi(be,se),be.return=ee,ee=be):(be=Bu(se.type,se.key,se.props,null,ee.mode,be),Zi(be,se),be.return=ee,ee=be)}return w(ee);case Fo:e:{for(Ze=se.key;$!==null;){if($.key===Ze)if($.tag===4&&$.stateNode.containerInfo===se.containerInfo&&$.stateNode.implementation===se.implementation){a(ee,$.sibling),be=f($,se.children||[]),be.return=ee,ee=be;break e}else{a(ee,$);break}else i(ee,$);$=$.sibling}be=Lh(se,ee.mode,be),be.return=ee,ee=be}return w(ee);case cs:return se=Pe(se),io(ee,$,se,be)}if(Vu(se))return Et(ee,$,se,be);if(v(se)){if(Ze=v(se),typeof Ze!="function")throw Error(o(150));return se=Ze.call(se),_s(ee,$,se,be)}if(typeof se.then=="function")return io(ee,$,yi(se),be);if(se.$$typeof===kr)return io(ee,$,Re(ee,se),be);is(ee,se)}return typeof se=="string"&&se!==""||typeof se=="number"||typeof se=="bigint"?(se=""+se,$!==null&&$.tag===6?(a(ee,$.sibling),be=f($,se),be.return=ee,ee=be):(a(ee,$),be=Nh(se,ee.mode,be),be.return=ee,ee=be),w(ee)):a(ee,$)}return function(ee,$,se,be){try{dl=0;var Ze=io(ee,$,se,be);return Yo=null,Ze}catch(Qe){if(Qe===$o||Qe===ec)throw Qe;var sn=t(29,Qe,null,ee.mode);return sn.lanes=be,sn.return=ee,sn}}}function zs(){for(var n=jo,i=op=jo=0;i<n;){var a=Vi[i];Vi[i++]=null;var u=Vi[i];Vi[i++]=null;var f=Vi[i];Vi[i++]=null;var h=Vi[i];if(Vi[i++]=null,u!==null&&f!==null){var w=u.pending;w===null?f.next=f:(f.next=w.next,w.next=f),u.pending=f}h!==0&&qa(a,f,h)}}function Bs(n,i,a,u){Vi[jo++]=n,Vi[jo++]=i,Vi[jo++]=a,Vi[jo++]=u,op|=u,n.lanes|=u,n=n.alternate,n!==null&&(n.lanes|=u)}function Ji(n,i,a,u){return Bs(n,i,a,u),Hs(n)}function Ki(n,i){return Bs(n,null,null,i),Hs(n)}function qa(n,i,a){n.lanes|=a;var u=n.alternate;u!==null&&(u.lanes|=a);for(var f=!1,h=n.return;h!==null;)h.childLanes|=a,u=h.alternate,u!==null&&(u.childLanes|=a),h.tag===22&&(n=h.stateNode,n===null||n._visibility&1||(f=!0)),n=h,h=h.return;return n.tag===3?(h=n.stateNode,f&&i!==null&&(f=31-xi(a),n=h.hiddenUpdates,u=n[f],u===null?n[f]=[i]:u.push(i),i.lane=a|536870912),h):null}function Hs(n){if(50<yl)throw yl=0,mc=null,Error(o(185));for(var i=n.return;i!==null;)n=i,i=n.return;return n.tag===3?n.stateNode:null}function rs(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Eo(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function Qi(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function di(n,i,a){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(_t&2)!==0){var f=u.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),u.pending=i,i=Hs(n),qa(n,null,a),i}return Bs(n,u,i,a),Hs(n)}function Vs(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194048)!==0)){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,F(n,a)}}function Ao(n,i){var a=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var f=null,h=null;if(a=a.firstBaseUpdate,a!==null){do{var w={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};h===null?f=h=w:h=h.next=w,a=a.next}while(a!==null);h===null?f=h=i:h=h.next=i}else f=h=i;a={baseState:u.baseState,firstBaseUpdate:f,lastBaseUpdate:h,shared:u.shared,callbacks:u.callbacks},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function ss(){if(ap){var n=qo;if(n!==null)throw n}}function Gs(n,i,a,u){ap=!1;var f=n.updateQueue;ps=!1;var h=f.firstBaseUpdate,w=f.lastBaseUpdate,O=f.shared.pending;if(O!==null){f.shared.pending=null;var ie=O,he=ie.next;ie.next=null,w===null?h=he:w.next=he,w=ie;var _e=n.alternate;_e!==null&&(_e=_e.updateQueue,O=_e.lastBaseUpdate,O!==w&&(O===null?_e.firstBaseUpdate=he:O.next=he,_e.lastBaseUpdate=ie))}if(h!==null){var Ne=f.baseState;w=0,_e=he=ie=null,O=h;do{var Ue=O.lane&-536870913,mt=Ue!==O.lane;if(mt?(St&Ue)===Ue:(u&Ue)===Ue){Ue!==0&&Ue===js&&(ap=!0),_e!==null&&(_e=_e.next={lane:0,tag:O.tag,payload:O.payload,callback:null,next:null});e:{var Et=n,_s=O;Ue=i;var io=a;switch(_s.tag){case 1:if(Et=_s.payload,typeof Et=="function"){Ne=Et.call(io,Ne,Ue);break e}Ne=Et;break e;case 3:Et.flags=Et.flags&-65537|128;case 0:if(Et=_s.payload,Ue=typeof Et=="function"?Et.call(io,Ne,Ue):Et,Ue==null)break e;Ne=kh({},Ne,Ue);break e;case 2:ps=!0}}Ue=O.callback,Ue!==null&&(n.flags|=64,mt&&(n.flags|=8192),mt=f.callbacks,mt===null?f.callbacks=[Ue]:mt.push(Ue))}else mt={lane:Ue,tag:O.tag,payload:O.payload,callback:O.callback,next:null},_e===null?(he=_e=mt,ie=Ne):_e=_e.next=mt,w|=Ue;if(O=O.next,O===null){if(O=f.shared.pending,O===null)break;mt=O,O=mt.next,mt.next=null,f.lastBaseUpdate=mt,f.shared.pending=null}}while(!0);_e===null&&(ie=Ne),f.baseState=ie,f.firstBaseUpdate=he,f.lastBaseUpdate=_e,h===null&&(f.shared.lanes=0),vs|=w,n.lanes=w,n.memoizedState=Ne}}function bu(n,i){if(typeof n!="function")throw Error(o(191,n));n.call(i)}function Su(n,i){var a=n.callbacks;if(a!==null)for(n.callbacks=null,n=0;n<a.length;n++)bu(a[n],i)}function $a(n,i){n=Br,x(nc,n),x(ms,i),Br=n|i.baseLanes}function E(){x(nc,Br),x(ms,ms.current)}function V(){Br=nc.current,y(ms),y(nc)}function te(n){var i=n.alternate;x(Gn,Gn.current&1),x(Vn,n),oi===null&&(i===null||ms.current!==null||i.memoizedState!==null)&&(oi=n)}function Y(n){x(Gn,Gn.current),x(Vn,n),oi===null&&(oi=n)}function Z(n){n.tag===22?(x(Gn,Gn.current),x(Vn,n),oi===null&&(oi=n)):xe()}function xe(){x(Gn,Gn.current),x(Vn,Vn.current)}function De(n){y(Vn),oi===n&&(oi=null),y(Gn)}function we(n,i){x(Vn,Vn.current),x(Gn,i)}function ke(n){y(Gn),y(Vn),oi===n&&(oi=null)}function He(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||qh(a)||$h(a)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!=="independent"){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function Oe(){throw Error(o(321))}function ct(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!wi(n[a],i[a]))return!1;return!0}function ze(n,i,a,u,f,h){return zr=h,lt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,je.H=n===null||n.memoizedState===null?my:gy,Qs=!1,h=a(u,f),Qs=!1,Zo&&(h=Qt(i,a,u,f)),dt(n),h}function dt(n){je.H=sc;var i=zt!==null&&zt.next!==null;if(zr=0,yn=zt=lt=null,ic=!1,hl=0,Jo=null,i)throw Error(o(300));n===null||_n||(n=n.dependencies,n!==null&&Fn(n)&&(_n=!0))}function Qt(n,i,a,u){lt=n;var f=0;do{if(Zo&&(Jo=null),hl=0,Zo=!1,25<=f)throw Error(o(301));if(f+=1,yn=zt=null,n.updateQueue!=null){var h=n.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}je.H=TM,h=i(a,u)}while(Zo);return h}function Ot(){var n=je.H,i=n.useState()[0];return i=typeof i.then=="function"?cn(i):i,n=n.useState()[0],(zt!==null?zt.memoizedState:null)!==n&&(lt.flags|=1024),i}function It(){var n=rc!==0;return rc=0,n}function vn(n,i,a){i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~a}function Be(n){if(ic){for(n=n.memoizedState;n!==null;){var i=n.queue;i!==null&&(i.pending=null),n=n.next}ic=!1}zr=0,yn=zt=lt=null,Zo=!1,hl=rc=0,Jo=null}function Nt(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return yn===null?lt.memoizedState=yn=n:yn=yn.next=n,yn}function $e(){if(zt===null){var n=lt.alternate;n=n!==null?n.memoizedState:null}else n=zt.next;var i=yn===null?lt.memoizedState:yn.next;if(i!==null)yn=i,zt=n;else{if(n===null)throw lt.alternate===null?Error(o(467)):Error(o(310));zt=n,n={memoizedState:zt.memoizedState,baseState:zt.baseState,baseQueue:zt.baseQueue,queue:zt.queue,next:null},yn===null?lt.memoizedState=yn=n:yn=yn.next=n}return yn}function Di(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function cn(n){var i=hl;return hl+=1,Jo===null&&(Jo=[]),n=rt(Jo,n,i),i=lt,(yn===null?i.memoizedState:yn.next)===null&&(i=i.alternate,je.H=i===null||i.memoizedState===null?my:gy),n}function Nr(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return cn(n);if(n.$$typeof===Mx)return;if(n.$$typeof===kr)return at(n)}throw Error(o(438,String(n)))}function ki(n){var i=null,a=lt.updateQueue;if(a!==null&&(i=a.memoCache),i==null){var u=lt.alternate;u!==null&&(u=u.updateQueue,u!==null&&(u=u.memoCache,u!=null&&(i={data:u.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),a===null&&(a=Di(),lt.updateQueue=a),a.memoCache=i,a=i.data[i.index],a===void 0)for(a=i.data[i.index]=Array(n),u=0;u<n;u++)a[u]=xx;return i.index++,a}function Un(n,i){return typeof i=="function"?i(n):i}function pt(n){var i=$e();return hn(i,zt,n)}function hn(n,i,a){var u=n.queue;if(u===null)throw Error(o(311));u.lastRenderedReducer=a;var f=n.baseQueue,h=u.pending;if(h!==null){if(f!==null){var w=f.next;f.next=h.next,h.next=w}i.baseQueue=f=h,u.pending=null}if(h=n.baseState,f===null)n.memoizedState=h;else{i=f.next;var O=w=null,ie=null,he=i,_e=!1;do{var Ne=he.lane&-536870913;if(Ne!==he.lane?(St&Ne)===Ne:(zr&Ne)===Ne){var Ue=he.revertLane;if(Ue===0)ie!==null&&(ie=ie.next={lane:0,revertLane:0,gesture:null,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null}),Ne===js&&(_e=!0);else if((zr&Ue)===Ue){he=he.next,Ue===js&&(_e=!0);continue}else Ne={lane:0,revertLane:he.revertLane,gesture:null,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null},ie===null?(O=ie=Ne,w=h):ie=ie.next=Ne,lt.lanes|=Ue,vs|=Ue;Ne=he.action,Qs&&a(h,Ne),h=he.hasEagerState?he.eagerState:a(h,Ne)}else Ue={lane:Ne,revertLane:he.revertLane,gesture:he.gesture,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null},ie===null?(O=ie=Ue,w=h):ie=ie.next=Ue,lt.lanes|=Ne,vs|=Ne;he=he.next}while(he!==null&&he!==i);if(ie===null?w=h:ie.next=O,!wi(h,n.memoizedState)&&(_n=!0,_e&&(a=qo,a!==null)))throw a;n.memoizedState=h,n.baseState=w,n.baseQueue=ie,u.lastRenderedState=h}return f===null&&(u.lanes=0),[n.memoizedState,u.dispatch]}function si(n){var i=$e(),a=i.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=n;var u=a.dispatch,f=a.pending,h=i.memoizedState;if(f!==null){a.pending=null;var w=f=f.next;do h=n(h,w.action),w=w.next;while(w!==f);wi(h,i.memoizedState)||(_n=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),a.lastRenderedState=h}return[h,u]}function Xt(n,i,a){var u=lt,f=$e(),h=ht;if(h){if(a===void 0)throw Error(o(407));a=a()}else a=i();var w=!wi((zt||f).memoizedState,a);if(w&&(f.memoizedState=a,_n=!0),f=f.queue,Bd(Ya.bind(null,u,f,n),[n]),n=f.getSnapshot!==i||w||yn!==null&&(yn.memoizedState.tag&1)!==0,Co(n?9:8,{destroy:void 0},Fi.bind(null,u,f,a,i),null),n){if(u.flags|=2048,Ht===null)throw Error(o(349));h||(zr&127)!==0||pn(u,i,a)}return a}function pn(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=lt.updateQueue,i===null?(i=Di(),lt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Fi(n,i,a,u){i.value=a,i.getSnapshot=u,Bg(i)&&Hg(n)}function Ya(n,i,a){return a(function(){Bg(i)&&Hg(n)})}function Bg(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!wi(n,a)}catch{return!0}}function Hg(n){var i=Ki(n,2);i!==null&&hi(i,n,2)}function Od(n){var i=Nt();if(typeof n=="function"){var a=n;if(n=a(),Qs){z(!0);try{a()}finally{z(!1)}}}return i.memoizedState=i.baseState=n,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Un,lastRenderedState:n},i}function Vg(n,i,a,u){return n.baseState=a,hn(n,zt,typeof u=="function"?u:Un)}function $S(n,i,a,u,f){if(wu(n))throw Error(o(485));if(n=i.action,n!==null){var h={payload:f,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(w){h.listeners.push(w)}};je.T!==null?a(!0):h.isTransition=!1,u(h),a=i.pending,a===null?(h.next=i.pending=h,Gg(i,h)):(h.next=a.next,i.pending=a.next=h)}}function Gg(n,i){var a=i.action,u=i.payload,f=n.state;if(i.isTransition){var h=je.T,w={};w.types=h!==null?h.types:null,je.T=w;try{var O=a(f,u),ie=je.S;ie!==null&&ie(w,O),Wg(n,i,O)}catch(he){zd(n,i,he)}finally{h!==null&&w.types!==null&&(h.types=w.types),je.T=h}}else try{h=a(f,u),Wg(n,i,h)}catch(he){zd(n,i,he)}}function Wg(n,i,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(u){Xg(n,i,u)},function(u){return zd(n,i,u)}):Xg(n,i,a)}function Xg(n,i,a){i.status="fulfilled",i.value=a,qg(i),n.state=a,i=n.pending,i!==null&&(a=i.next,a===i?n.pending=null:(a=a.next,i.next=a,Gg(n,a)))}function zd(n,i,a){var u=n.pending;if(n.pending=null,u!==null){u=u.next;do i.status="rejected",i.reason=a,qg(i),i=i.next;while(i!==u)}n.action=null}function qg(n){n=n.listeners;for(var i=0;i<n.length;i++)(0,n[i])()}function $g(n,i){return i}function Yg(n,i){if(ht){var a=Ht.formState;if(a!==null){e:{var u=lt;if(ht){if(jt){var f=P1(jt,Hi);if(f){jt=Kv(f),u=I1(f);break e}}it(u)}u=!1}u&&(i=a[0])}}a=Nt(),a.memoizedState=a.baseState=i,u={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$g,lastRenderedState:i},a.queue=u,a=d0.bind(null,lt,u),u.dispatch=a,u=Od(!1);var h=Wd.bind(null,lt,!1,u.queue);return u=Nt(),f={state:i,dispatch:null,action:n,pending:null},u.queue=f,a=$S.bind(null,lt,f,h,a),f.dispatch=a,u.memoizedState=n,[i,a,!1]}function jg(n){var i=$e();return Zg(i,zt,n)}function Zg(n,i,a){if(i=hn(n,i,$g)[0],n=pt(Un)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var u=cn(i)}catch(w){throw w===$o?ec:w}else u=i;i=$e();var f=i.queue,h=f.dispatch;return a!==i.memoizedState&&(lt.flags|=2048,Co(9,{destroy:void 0},YS.bind(null,f,a),null)),[u,h,n]}function YS(n,i){n.action=i}function Jg(n){var i=$e(),a=zt;if(a!==null)return Zg(i,a,n);$e(),i=i.memoizedState,a=$e();var u=a.queue.dispatch;return a.memoizedState=n,[i,u,!1]}function Co(n,i,a,u){return n={tag:n,create:a,deps:u,inst:i,next:null},i=lt.updateQueue,i===null&&(i=Di(),lt.updateQueue=i),a=i.lastEffect,a===null?i.lastEffect=n.next=n:(u=a.next,a.next=n,n.next=u,i.lastEffect=n),n}function Kg(){return $e().memoizedState}function xu(n,i,a,u){var f=Nt();lt.flags|=n,f.memoizedState=Co(1|i,{destroy:void 0},a,u===void 0?null:u)}function Mu(n,i,a,u){var f=$e();u=u===void 0?null:u;var h=f.memoizedState.inst;zt!==null&&u!==null&&ct(u,zt.memoizedState.deps)?f.memoizedState=Co(i,h,a,u):(lt.flags|=n,f.memoizedState=Co(1|i,h,a,u))}function Qg(n,i){xu(8390656,8,n,i)}function Bd(n,i){Mu(2048,8,n,i)}function jS(n){lt.flags|=4;var i=lt.updateQueue;if(i===null)i=Di(),lt.updateQueue=i,i.events=[n];else{var a=i.events;a===null?i.events=[n]:a.push(n)}}function e0(n){var i=$e().memoizedState;return jS({ref:i,nextImpl:n}),function(){if((_t&2)!==0)throw Error(o(440));return i.impl.apply(void 0,arguments)}}function t0(n,i){return Mu(4,2,n,i)}function n0(n,i){return Mu(4,4,n,i)}function i0(n,i){if(typeof i=="function"){n=n();var a=i(n);return function(){typeof a=="function"?a():i(null)}}if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function r0(n,i,a){a=a!=null?a.concat([n]):null,Mu(4,4,i0.bind(null,i,n),a)}function Hd(){}function s0(n,i){var a=$e();i=i===void 0?null:i;var u=a.memoizedState;return i!==null&&ct(i,u[1])?u[0]:(a.memoizedState=[n,i],n)}function o0(n,i){var a=$e();i=i===void 0?null:i;var u=a.memoizedState;if(i!==null&&ct(i,u[1]))return u[0];if(u=n(),Qs){z(!0);try{n()}finally{z(!1)}}return a.memoizedState=[u,i],u}function Vd(n,i,a){return a===void 0||(zr&1073741824)!==0&&(St&261930)===0?n.memoizedState=i:(n.memoizedState=a,n=dv(),lt.lanes|=n,vs|=n,a)}function a0(n,i,a,u){return wi(a,i)?a:ms.current!==null?(n=Vd(n,a,u),wi(n,i)||(_n=!0),n):(zr&106)===0||(zr&1073741824)!==0&&(St&261930)===0?(_n=!0,n.memoizedState=a):(n=dv(),lt.lanes|=n,vs|=n,i)}function l0(n,i,a,u,f){var h=Fr();An(h!==0&&8>h?h:8);var w=je.T,O={};O.types=w!==null?w.types:null,je.T=O,Wd(n,!1,i,a);try{var ie=f(),he=je.S;if(he!==null&&he(O,ie),ie!==null&&typeof ie=="object"&&typeof ie.then=="function"){var _e=Se(ie,u);ja(n,i,_e,bi(n))}else ja(n,i,u,bi(n))}catch(Ne){ja(n,i,{then:function(){},status:"rejected",reason:Ne},bi())}finally{An(h),w!==null&&O.types!==null&&(w.types=O.types),je.T=w}}function u0(n){var i=n.memoizedState;if(i!==null)return i;i={memoizedState:Oo,baseState:Oo,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Un,lastRenderedState:Oo},next:null};var a={};return i.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Un,lastRenderedState:a},next:null},n.memoizedState=i,n=n.alternate,n!==null&&(n.memoizedState=i),i}function Gd(){return at(Ur)}function c0(){return $e().memoizedState}function f0(){return $e().memoizedState}function ZS(n){for(var i=n.return;i!==null;){switch(i.tag){case 24:case 3:var a=bi();n=Qi(a);var u=di(i,n,a);u!==null&&(hi(u,i,a),Vs(u,i,a)),i={cache:qe()},n.payload=i;return}i=i.return}}function JS(n,i,a){var u=bi();a={lane:u,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},wu(n)?h0(i,a):(a=Ji(n,i,a,u),a!==null&&(hi(a,n,u),p0(a,i,u)))}function d0(n,i,a){var u=bi();ja(n,i,a,u)}function ja(n,i,a,u){var f={lane:u,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(wu(n))h0(i,f);else{var h=n.alternate;if(n.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var w=i.lastRenderedState,O=h(w,a);if(f.hasEagerState=!0,f.eagerState=O,wi(O,w))return Bs(n,i,f,0),Ht===null&&zs(),!1}catch{}if(a=Ji(n,i,f,u),a!==null)return hi(a,n,u),p0(a,i,u),!0}return!1}function Wd(n,i,a,u){if(u={lane:2,revertLane:fe(),gesture:null,action:u,hasEagerState:!1,eagerState:null,next:null},wu(n)){if(i)throw Error(o(479))}else i=Ji(n,a,u,2),i!==null&&hi(i,n,2)}function wu(n){var i=n.alternate;return n===lt||i!==null&&i===lt}function h0(n,i){Zo=ic=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function p0(n,i,a){if((a&4194048)!==0){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,F(n,a)}}function Xd(n,i,a,u){i=n.memoizedState,a=a(u,i),a=a==null?i:kh({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}function m0(n,i,a,u,f,h,w){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,h,w):i.prototype&&i.prototype.isPureReactComponent?!ye(a,u)||!ye(f,h):!0}function g0(n,i,a,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,u),i.state!==n&&lp.enqueueReplaceState(i,i.state,null)}function Ws(n,i){var a=i;if("ref"in i){a={};for(var u in i)u!=="ref"&&(a[u]=i[u])}if(n=n.defaultProps){a===i&&(a=kh({},a));for(var f in n)a[f]===void 0&&(a[f]=n[f])}return a}function Tu(n,i){try{var a=n.onUncaughtError;a(i.value,{componentStack:i.stack})}catch(u){setTimeout(function(){throw u})}}function v0(n,i,a){try{var u=n.onCaughtError;u(a.value,{componentStack:a.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function qd(n,i,a){return a=Qi(a),a.tag=3,a.payload={element:null},a.callback=function(){Tu(n,i)},a}function y0(n){return n=Qi(n),n.tag=3,n}function _0(n,i,a,u){var f=a.type.getDerivedStateFromError;if(typeof f=="function"){var h=u.value;n.payload=function(){return f(h)},n.callback=function(){v0(i,a,u)}}var w=a.stateNode;w!==null&&typeof w.componentDidCatch=="function"&&(n.callback=function(){v0(i,a,u),typeof f!="function"&&(ys===null?ys=new Set([this]):ys.add(this));var O=u.stack;this.componentDidCatch(u.value,{componentStack:O!==null?O:""})})}function KS(n,i,a,u,f){if(a.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){if(i=a.alternate,i!==null&&G(i,a,f,!0),a=Vn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return oi===null?Ou():a.alternate===null&&fn===0&&(fn=3),a.flags&=-257,a.flags|=65536,a.lanes=f,u===tc?a.flags|=16384:(i=a.updateQueue,i===null?a.updateQueue=new Set([u]):i.add(u),Ph(n,u,f)),!1;case 22:return a.flags|=65536,u===tc?a.flags|=16384:(i=a.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([u])},a.updateQueue=i):(a=i.retryQueue,a===null?i.retryQueue=new Set([u]):a.add(u)),Ph(n,u,f)),!1}throw Error(o(435,a.tag))}return Ph(n,u,f),Ou(),!1}if(ht)return i=Vn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,u!==tp&&(n=Error(o(422),{cause:u}),Yn(ge(n,a)))):(u!==tp&&(i=Error(o(423),{cause:u}),Yn(ge(i,a))),n=n.current.alternate,n.flags|=65536,f&=-f,n.lanes|=f,u=ge(u,a),f=qd(n.stateNode,u,f),Ao(n,f),fn!==4&&(fn=2)),!1;var h=Error(o(520),{cause:u});if(h=ge(h,a),gl===null?gl=[h]:gl.push(h),fn!==4&&(fn=2),i===null)return!0;u=ge(u,a),a=i;do{switch(a.tag){case 3:return a.flags|=65536,n=f&-f,a.lanes|=n,n=qd(a.stateNode,u,n),Ao(a,n),!1;case 1:if(i=a.type,h=a.stateNode,(a.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(ys===null||!ys.has(h))))return a.flags|=65536,f&=-f,a.lanes|=f,f=y0(f),_0(f,n,a,u),Ao(a,f),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}function Mn(n,i,a,u){i.child=n===null?py(i,null,a,u):Ks(i,n.child,a,u)}function b0(n,i,a,u,f){a=a.render;var h=i.ref;if("ref"in u){var w={};for(var O in u)O!=="ref"&&(w[O]=u[O])}else w=u;return At(i),u=ze(n,i,a,w,h,f),O=It(),n!==null&&!_n?(vn(n,i,f),Lr(n,i,f)):(ht&&O&&Ie(i),i.flags|=1,Mn(n,i,u,f),i.child)}function S0(n,i,a,u,f){if(n===null){var h=a.type;return typeof h=="function"&&!Ih(h)&&h.defaultProps===void 0&&a.compare===null?(i.tag=15,i.type=h,x0(n,i,h,u,f)):(n=Bu(a.type,null,u,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(h=n.child,!Qd(n,f)){var w=h.memoizedProps;if(a=a.compare,a=a!==null?a:ye,a(w,u)&&n.ref===i.ref)return Lr(n,i,f)}return i.flags|=1,n=Dr(h,u),n.ref=i.ref,n.return=i,i.child=n}function x0(n,i,a,u,f){if(n!==null){var h=n.memoizedProps;if(ye(h,u)&&n.ref===i.ref)if(_n=!1,i.pendingProps=u=h,Qd(n,f))(n.flags&131072)!==0&&(_n=!0);else return i.lanes=n.lanes,Lr(n,i,f)}return $d(n,i,a,u,f)}function M0(n,i,a,u){var f=u.children,h=n!==null?n.memoizedState:null;if(n===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),u.mode==="hidden"){if((i.flags&128)!==0){if(h=h!==null?h.baseLanes|a:a,n!==null){for(u=i.child=n.child,f=0;u!==null;)f=f|u.lanes|u.childLanes,u=u.sibling;u=f&~h}else u=0,i.child=null;return w0(n,i,h,a,u)}if((a&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},n!==null&&Ve(i,h!==null?h.cachePool:null),h!==null?$a(i,h):E(),Z(i);else return u=i.lanes=536870912,w0(n,i,h!==null?h.baseLanes|a:a,a,u)}else h!==null?(Ve(i,h.cachePool),$a(i,h),xe(),i.memoizedState=null):(n!==null&&Ve(i,null),E(),xe());return Mn(n,i,f,a),i.child}function Za(n,i){return n!==null&&n.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function w0(n,i,a,u,f){var h=Me();return h=h===null?null:{parent:mr?nn._currentValue:nn._currentValue2,pool:h},i.memoizedState={baseLanes:a,cachePool:h},n!==null&&Ve(i,null),E(),Z(i),n!==null&&G(n,i,u,!0),i.childLanes=f,null}function Eu(n,i){return i=Au({mode:i.mode,children:i.children},n.mode),i.ref=n.ref,n.child=i,i.return=n,i}function T0(n,i,a){return Ks(i,n.child,null,a),n=Eu(i,i.pendingProps),n.flags|=2,De(i),i.memoizedState=null,n}function QS(n,i,a){var u=i.pendingProps,f=(i.flags&128)!==0;if(i.flags&=-129,n===null){if(ht){if(u.mode==="hidden")return n=Eu(i,u),i.lanes=536870912,n.memoizedState={baseLanes:0,cachePool:null},Za(null,n);if(Y(i),(n=jt)?(n=B1(n,Hi),n!==null&&(i.memoizedState={dehydrated:n,treeContext:fs!==null?{id:vr,overflow:yr}:null,retryLane:536870912,hydrationErrors:null},a=Cv(n),a.return=i,i.child=a,Cn=i,jt=null)):n=null,n===null)throw it(i);return i.lanes=536870912,null}return Eu(i,u)}var h=n.memoizedState;if(h!==null){var w=h.dehydrated;if(Y(i),f)if(i.flags&256)i.flags&=-257,i=T0(n,i,a);else if(i.memoizedState!==null)i.child=n.child,i.flags|=128,i=null;else throw Error(o(558));else if(_n||G(n,i,a,!1),f=(a&n.childLanes)!==0,_n||f){if(ms.current===null){if(u=Ht,u!==null&&(w=H(u,a),w!==0&&w!==h.retryLane))throw h.retryLane=w,Ki(n,w),hi(u,n,w),up;Ou()}i=T0(n,i,a)}else n=h.treeContext,Bn&&(jt=k1(w),Cn=i,ht=!0,hs=null,Hi=!1,n!==null&&Le(i,n)),i=Eu(i,u),i.flags|=134221824;return i}return n=Dr(n.child,{mode:u.mode,children:u.children}),n.ref=i.ref,i.child=n,n.return=i,n}function Ro(n,i){var a=i.ref;if(a===null)n!==null&&n.ref!==null&&(i.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(o(284));(n===null||n.ref!==a)&&(i.flags|=4194816)}}function $d(n,i,a,u,f){return At(i),a=ze(n,i,a,u,void 0,f),u=It(),n!==null&&!_n?(vn(n,i,f),Lr(n,i,f)):(ht&&u&&Ie(i),i.flags|=1,Mn(n,i,a,f),i.child)}function E0(n,i,a,u,f,h){return At(i),i.updateQueue=null,a=Qt(i,u,a,f),dt(n),u=It(),n!==null&&!_n?(vn(n,i,h),Lr(n,i,h)):(ht&&u&&Ie(i),i.flags|=1,Mn(n,i,a,h),i.child)}function A0(n,i,a,u,f){if(At(i),i.stateNode===null){var h=Ho,w=a.contextType;typeof w=="object"&&w!==null&&(h=at(w)),h=new a(u,h),i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=lp,i.stateNode=h,h._reactInternals=i,h=i.stateNode,h.props=u,h.state=i.memoizedState,h.refs={},rs(i),w=a.contextType,h.context=typeof w=="object"&&w!==null?at(w):Ho,h.state=i.memoizedState,w=a.getDerivedStateFromProps,typeof w=="function"&&(Xd(i,a,w,u),h.state=i.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(w=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),w!==h.state&&lp.enqueueReplaceState(h,h.state,null),Gs(i,u,h,f),ss(),h.state=i.memoizedState),typeof h.componentDidMount=="function"&&(i.flags|=4194308),u=!0}else if(n===null){h=i.stateNode;var O=i.memoizedProps,ie=Ws(a,O);h.props=ie;var he=h.context,_e=a.contextType;w=Ho,typeof _e=="object"&&_e!==null&&(w=at(_e));var Ne=a.getDerivedStateFromProps;_e=typeof Ne=="function"||typeof h.getSnapshotBeforeUpdate=="function",O=i.pendingProps!==O,_e||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(O||he!==w)&&g0(i,h,u,w),ps=!1;var Ue=i.memoizedState;h.state=Ue,Gs(i,u,h,f),ss(),he=i.memoizedState,O||Ue!==he||ps?(typeof Ne=="function"&&(Xd(i,a,Ne,u),he=i.memoizedState),(ie=ps||m0(i,a,ie,u,Ue,he,w))?(_e||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(i.flags|=4194308)):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=he),h.props=u,h.state=he,h.context=w,u=ie):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{h=i.stateNode,Eo(n,i),w=i.memoizedProps,_e=Ws(a,w),h.props=_e,Ne=i.pendingProps,Ue=h.context,he=a.contextType,ie=Ho,typeof he=="object"&&he!==null&&(ie=at(he)),O=a.getDerivedStateFromProps,(he=typeof O=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(w!==Ne||Ue!==ie)&&g0(i,h,u,ie),ps=!1,Ue=i.memoizedState,h.state=Ue,Gs(i,u,h,f),ss();var mt=i.memoizedState;w!==Ne||Ue!==mt||ps||n!==null&&n.dependencies!==null&&Fn(n.dependencies)?(typeof O=="function"&&(Xd(i,a,O,u),mt=i.memoizedState),(_e=ps||m0(i,a,_e,u,Ue,mt,ie)||n!==null&&n.dependencies!==null&&Fn(n.dependencies))?(he||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(u,mt,ie),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(u,mt,ie)),typeof h.componentDidUpdate=="function"&&(i.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof h.componentDidUpdate!="function"||w===n.memoizedProps&&Ue===n.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||w===n.memoizedProps&&Ue===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=mt),h.props=u,h.state=mt,h.context=ie,u=_e):(typeof h.componentDidUpdate!="function"||w===n.memoizedProps&&Ue===n.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||w===n.memoizedProps&&Ue===n.memoizedState||(i.flags|=1024),u=!1)}return h=u,Ro(n,i),u=(i.flags&128)!==0,h||u?(h=i.stateNode,a=u&&typeof a.getDerivedStateFromError!="function"?null:h.render(),i.flags|=1,n!==null&&u?(i.child=Ks(i,n.child,null,f),i.child=Ks(i,null,a,f)):Mn(n,i,a,f),i.memoizedState=h.state,n=i.child):n=Lr(n,i,f),n}function C0(n,i,a,u){return Wt(),i.flags|=256,Mn(n,i,a,u),i.child}function Yd(n){return{baseLanes:n,cachePool:ot()}}function jd(n,i,a){return n=n!==null?n.childLanes&~a:0,i&&(n|=Ai),n}function R0(n,i,a){var u=i.pendingProps,f=!1,h=(i.flags&128)!==0,w;if((w=h)||(w=n!==null&&n.memoizedState===null?!1:(Gn.current&2)!==0),w&&(f=!0,i.flags&=-129),w=(i.flags&32)!==0,i.flags&=-33,n===null){if(ht){if(f?te(i):xe(),(n=jt)?(n=H1(n,Hi),n!==null&&(i.memoizedState={dehydrated:n,treeContext:fs!==null?{id:vr,overflow:yr}:null,retryLane:536870912,hydrationErrors:null},a=Cv(n),a.return=i,i.child=a,Cn=i,jt=null)):n=null,n===null)throw it(i);return $h(n)?i.lanes=32:i.lanes=536870912,null}return h=u.children,u=u.fallback,f?(xe(),f=i.mode,h=Au({mode:"hidden",children:h},f),u=Xs(u,f,a,null),h.return=i,u.return=i,h.sibling=u,i.child=h,u=i.child,u.memoizedState=Yd(a),u.childLanes=jd(n,w,a),i.memoizedState=cp,Za(null,u)):(te(i),Zd(i,h))}var O=n.memoizedState;if(O!==null){var ie=O.dehydrated;if(ie!==null)return ex(n,i,h,w,u,ie,O,a)}return f?(xe(),f=u.fallback,h=i.mode,O=n.child,ie=O.sibling,u=Dr(O,{mode:"hidden",children:u.children}),u.subtreeFlags=O.subtreeFlags&1206910976,ie!==null?f=Dr(ie,f):(f=Xs(f,h,a,null),f.flags|=2),f.return=i,u.return=i,u.sibling=f,i.child=u,Za(null,u),u=i.child,f=n.child.memoizedState,f===null?f=Yd(a):(h=f.cachePool,h!==null?(O=mr?nn._currentValue:nn._currentValue2,h=h.parent!==O?{parent:O,pool:O}:h):h=ot(),f={baseLanes:f.baseLanes|a,cachePool:h}),u.memoizedState=f,u.childLanes=jd(n,w,a),i.memoizedState=cp,Za(n.child,u)):(te(i),a=n.child,n=a.sibling,a=Dr(a,{mode:"visible",children:u.children}),a.return=i,a.sibling=null,n!==null&&(w=i.deletions,w===null?(i.deletions=[n],i.flags|=16):w.push(n)),i.child=a,i.memoizedState=null,a)}function Zd(n,i){return i=Au({mode:"visible",children:i},n.mode),i.return=n,n.child=i}function Au(n,i){return n=t(22,n,null,i),n.lanes=0,n}function Cu(n,i,a){return Ks(i,n.child,null,a),n=Zd(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function ex(n,i,a,u,f,h,w,O){if(a)return i.flags&256?(te(i),i.flags&=-257,Cu(n,i,O)):i.memoizedState!==null?(xe(),i.child=n.child,i.flags|=128,null):(xe(),h=f.fallback,w=i.mode,f=Au({mode:"visible",children:f.children},w),h=Xs(h,w,O,null),h.flags|=2,f.return=i,h.return=i,f.sibling=h,i.child=f,Ks(i,n.child,null,O),f=i.child,f.memoizedState=Yd(O),f.childLanes=jd(n,u,O),i.memoizedState=cp,Za(null,f));if(te(i),$h(h))return u=C1(h).digest,u!==""&&(f=Error(o(419)),f.stack="",f.digest=u,Yn({value:f,source:null,stack:null})),Cu(n,i,O);if(_n||G(n,i,O,!1),u=(O&n.childLanes)!==0,_n||u){if(ms.current!==null)return Cu(n,i,O);if(u=Ht,u!==null&&(f=H(u,O),f!==0&&f!==w.retryLane))throw w.retryLane=f,Ki(n,f),hi(u,n,f),up;return qh(h)||Ou(),Cu(n,i,O)}return qh(h)?(i.flags|=192,i.child=n.child,null):(n=w.treeContext,Bn&&(jt=F1(h),Cn=i,ht=!0,hs=null,Hi=!1,n!==null&&Le(i,n)),i=Zd(i,f.children),i.flags|=134221824,i)}function P0(n,i,a){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),kn(n.return,i,a)}function I0(n){for(var i=null;n!==null;){var a=n.alternate;a!==null&&He(a)===null&&(i=n),n=n.sibling}return i}function Ru(n,i,a,u,f,h){var w=n.memoizedState;w===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:f,treeForkCount:h}:(w.isBackwards=i,w.rendering=null,w.renderingStartTime=0,w.last=u,w.tail=a,w.tailMode=f,w.treeForkCount=h)}function Jd(n){var i=n.child;for(n.child=null;i!==null;){var a=i.sibling;i.sibling=n.child,n.child=i,i=a}}function Kd(n,i,a){var u=i.pendingProps,f=u.revealOrder,h=u.tail;u=u.children;var w=Gn.current;if(i.flags&128)return we(i,w),null;var O=(w&2)!==0;if(O?(w=w&1|2,i.flags|=128):w&=1,we(i,w),f==="backwards"&&n!==null?(Jd(n),Mn(n,i,u,a),Jd(n)):Mn(n,i,u,a),u=ht?ll:0,!O&&n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&P0(n,a,i);else if(n.tag===19)P0(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(f){case"backwards":a=I0(i.child),a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null,Jd(i)),Ru(i,!0,f,null,h,u);break;case"unstable_legacy-backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&He(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}Ru(i,!0,a,null,h,u);break;case"together":Ru(i,!1,null,null,void 0,u);break;case"independent":i.memoizedState=null;break;default:a=I0(i.child),a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),Ru(i,!1,f,a,h,u)}return i.child}function N0(n,i,a){var u=i.pendingProps;return Bt(i,i.type,u.value),Mn(n,i,u.children,a),i.child}function Lr(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),vs|=i.lanes,(a&i.childLanes)===0)if(n!==null){if(G(n,i,a,!1),(a&i.childLanes)===0)return null}else return null;if(n!==null&&i.child!==n.child)throw Error(o(153));if(i.child!==null){for(n=i.child,a=Dr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Dr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function Qd(n,i){return(n.lanes&i)!==0?!0:(n=n.dependencies,!!(n!==null&&Fn(n)))}function tx(n,i,a){switch(i.tag){case 3:Ke(i,i.stateNode.containerInfo),Bt(i,nn,n.memoizedState.cache),Wt();break;case 27:case 5:Ge(i);break;case 4:Ke(i,i.stateNode.containerInfo);break;case 10:Bt(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,Y(i),null;break;case 13:var u=i.memoizedState;if(u!==null){if(u.dehydrated!==null)return te(i),i.flags|=128,null;u=G(n,i,a,!1);var f=i.child.childLanes;return u||(a&f)!==0?R0(n,i,a):(te(i),n=Lr(n,i,a),n!==null?n.sibling:null)}te(i);break;case 19:if(i.flags&128)return Kd(n,i,a);if(f=(n.flags&128)!==0,u=(a&i.childLanes)!==0,u||(G(n,i,a,!1),u=(a&i.childLanes)!==0),f){if(u)return Kd(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),we(i,Gn.current),u)break;return null;case 22:return i.lanes=0,M0(n,i,a,i.pendingProps);case 24:Bt(i,nn,n.memoizedState.cache)}return Lr(n,i,a)}function L0(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps)_n=!0;else{if(!Qd(n,a)&&(i.flags&128)===0)return _n=!1,tx(n,i,a);_n=(n.flags&131072)!==0}else _n=!1,ht&&(i.flags&1048576)!==0&&ve(i,ll,i.index);switch(i.lanes=0,i.tag){case 16:e:{var u=i.pendingProps;if(n=Pe(i.elementType),i.type=n,typeof n=="function")Ih(n)?(u=Ws(n,u),i.tag=1,i=A0(null,i,n,u,a)):(i.tag=0,i=$d(null,i,n,u,a));else{if(n!=null){var f=n.$$typeof;if(f===Uh){i.tag=11,i=b0(null,i,n,u,a);break e}else if(f===Bh){i.tag=14,i=S0(null,i,n,u,a);break e}else if(f===kr){i.tag=10,i.type=n,i=N0(null,i,a);break e}}throw i=_(n)||n,Error(o(306,i,""))}}return i;case 0:return $d(n,i,i.type,i.pendingProps,a);case 1:return u=i.type,f=Ws(u,i.pendingProps),A0(n,i,u,f,a);case 3:e:{if(Ke(i,i.stateNode.containerInfo),n===null)throw Error(o(387));var h=i.pendingProps;f=i.memoizedState,u=f.element,Eo(n,i),Gs(i,h,null,a);var w=i.memoizedState;if(h=w.cache,Bt(i,nn,h),h!==f.cache&&jn(i,[nn],a,!0),ss(),h=w.element,Bn&&f.isDehydrated)if(f={element:h,isDehydrated:!1,cache:w.cache},i.updateQueue.baseState=f,i.memoizedState=f,i.flags&256){i=C0(n,i,h,a);break e}else if(h!==u){u=ge(Error(o(424)),i),Yn(u),i=C0(n,i,h,a);break e}else for(Bn&&(jt=D1(i.stateNode.containerInfo),Cn=i,ht=!0,hs=null,Hi=!0),a=py(i,null,h,a),i.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Wt(),h===u){i=Lr(n,i,a);break e}Mn(n,i,h,a)}i=i.child}return i;case 26:if(Oi)return Ro(n,i),n===null?(a=ty(i.type,null,i.pendingProps,null))?i.memoizedState=a:ht||(i.stateNode=ry(i.type,i.pendingProps,ds.current,i)):i.memoizedState=ty(i.type,n.memoizedProps,i.pendingProps,n.memoizedState),null;case 27:if(tn)return Ge(i),n===null&&tn&&ht&&(u=i.stateNode=oy(i.type,i.pendingProps,ds.current,Hn.current,!1),Cn=i,Hi=!0,jt=U1(i.type,u,jt)),Mn(n,i,i.pendingProps.children,a),Ro(n,i),n===null&&(i.flags|=4194304),i.child;case 5:return n===null&&ht&&(rM(i.type,i.pendingProps,Hn.current),(f=u=jt)&&(u=O1(u,i.type,i.pendingProps,Hi),u!==null?(i.stateNode=u,Cn=i,jt=L1(u),Hi=!1,f=!0):f=!1),f||it(i)),Ge(i),f=i.type,h=i.pendingProps,w=n!==null?n.memoizedProps:null,u=h.children,Gu(f,h)?u=null:w!==null&&Gu(f,w)&&(i.flags|=32),i.memoizedState!==null&&(f=ze(n,i,Ot,null,null,a),mr?Ur._currentValue=f:Ur._currentValue2=f),Ro(n,i),Mn(n,i,u,a),i.child;case 6:return n===null&&ht&&(sM(i.pendingProps,Hn.current),(n=a=jt)&&(a=z1(a,i.pendingProps,Hi),a!==null?(i.stateNode=a,Cn=i,jt=null,n=!0):n=!1),n||it(i)),null;case 13:return R0(n,i,a);case 4:return Ke(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=Ks(i,null,u,a):Mn(n,i,u,a),i.child;case 11:return b0(n,i,i.type,i.pendingProps,a);case 7:return u=i.pendingProps,Ro(n,i),Mn(n,i,u,a),i.child;case 8:return Mn(n,i,i.pendingProps.children,a),i.child;case 12:return Mn(n,i,i.pendingProps.children,a),i.child;case 10:return N0(n,i,a);case 9:return f=i.type._context,u=i.pendingProps.children,At(i),f=at(f),u=u(f),i.flags|=1,Mn(n,i,u,a),i.child;case 14:return S0(n,i,i.type,i.pendingProps,a);case 15:return x0(n,i,i.type,i.pendingProps,a);case 19:return Kd(n,i,a);case 31:return QS(n,i,a);case 22:return M0(n,i,a,i.pendingProps);case 24:return At(i),u=at(nn),n===null?(f=Me(),f===null&&(f=Ht,h=qe(),f.pooledCache=h,h.refCount++,h!==null&&(f.pooledCacheLanes|=a),f=h),i.memoizedState={parent:u,cache:f},rs(i),Bt(i,nn,f)):((n.lanes&a)!==0&&(Eo(n,i),Gs(i,null,null,a),ss()),f=n.memoizedState,h=i.memoizedState,f.parent!==u?(f={parent:u,cache:u},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),Bt(i,nn,u)):(u=h.cache,Bt(i,nn,u),u!==f.cache&&jn(i,[nn],a,!0))),Mn(n,i,i.pendingProps.children,a),i.child;case 30:return i.stateNode===null&&(i.stateNode={autoName:null,paired:null,clones:null,ref:null}),u=i.pendingProps,u.name!=null&&u.name!=="auto"?i.flags|=n===null?18882560:18874368:ht&&Ie(i),n!==null&&n.memoizedProps.name!==u.name?i.flags|=4194816:Ro(n,i),Mn(n,i,u.children,a),i.child;case 29:throw i.pendingProps}throw Error(o(156,i.tag))}function er(n){n.flags|=4}function Pu(n){gr&&(n.flags|=8)}function D0(n,i){if(n!==null&&n.child===i.child)return!1;if((i.flags&16)!==0)return!0;for(n=i.child;n!==null;){if((n.flags&8218)!==0||(n.subtreeFlags&8218)!==0)return!0;n=n.sibling}return!1}function eh(n,i,a,u){if(en)for(a=i.child;a!==null;){if(a.tag===5||a.tag===6)Gh(n,a.stateNode);else if(!(a.tag===4||tn&&a.tag===27)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}else if(gr)for(var f=i.child;f!==null;){if(f.tag===5){var h=f.stateNode;a&&u&&(h=Zv(h,f.type,f.memoizedProps)),Gh(n,h)}else if(f.tag===6)h=f.stateNode,a&&u&&(h=Jv(h,f.memoizedProps)),Gh(n,h);else if(f.tag!==4){if(f.tag===22&&f.memoizedState!==null)h=f.child,h!==null&&(h.return=f),eh(n,f,!0,!0);else if(f.child!==null){f.child.return=f,f=f.child;continue}}if(f===i)break;for(;f.sibling===null;){if(f.return===null||f.return===i)return;f=f.return}f.sibling.return=f.return,f=f.sibling}}function k0(n,i,a,u){var f=!1;if(gr)for(var h=i.child;h!==null;){if(h.tag===5){var w=h.stateNode;a&&u&&(w=Zv(w,h.type,h.memoizedProps)),Yv(n,w)}else if(h.tag===6)w=h.stateNode,a&&u&&(w=Jv(w,h.memoizedProps)),Yv(n,w);else if(h.tag!==4){if(h.tag===22&&h.memoizedState!==null)f=h.child,f!==null&&(f.return=h),k0(n,h,!0,!0),f=!0;else if(h.child!==null){h.child.return=h,h=h.child;continue}}if(h===i)break;for(;h.sibling===null;){if(h.return===null||h.return===i)return f;h=h.return}h.sibling.return=h.return,h=h.sibling}return f}function F0(n,i){if(gr&&D0(n,i)){n=i.stateNode;var a=n.containerInfo,u=$v();k0(u,i,!1,!1),n.pendingChildren=u,er(i),A1(a,u)}}function th(n,i,a,u){if(en)n.memoizedProps!==u&&er(i);else if(gr){var f=n.stateNode,h=n.memoizedProps;if((n=D0(n,i))||h!==u){var w=Hn.current;h=E1(f,a,h,u,!n,null),h===f?i.stateNode=f:(Pu(i),zv(h,a,u,w)&&er(i),i.stateNode=h,n&&eh(h,i,!1,!1))}else i.stateNode=f}}function nh(n,i,a,u,f){if((n.mode&32)!==0&&(a===null?zx(i,u):Bx(i,a,u))){if(n.flags|=16777216,(f&335544128)===f||Wh(i,u))if(Hv(n.stateNode,i,u))n.flags|=8192;else if(vv())n.flags|=8192;else throw Js=tc,sp}else n.flags&=-16777217}function U0(n,i){if(lM(i)){if(n.flags|=16777216,!sy(i))if(vv())n.flags|=8192;else throw Js=tc,sp}else n.flags&=-16777217}function Iu(n,i){i!==null&&(n.flags|=4),n.flags&16384&&(i=n.tag!==22?D():536870912,n.lanes|=i,Qo|=i)}function Ja(n,i){if(!ht)switch(n.tailMode){case"visible":break;case"collapsed":for(var a=n.tail,u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null;break;default:for(i=n.tail,a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null}}function qt(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,u=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,u|=f.subtreeFlags&1206910976,u|=f.flags&1206910976,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,u|=f.subtreeFlags,u|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=u,n.childLanes=a,i}function nx(n,i,a){var u=i.pendingProps;switch(We(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qt(i),null;case 1:return qt(i),null;case 3:return a=i.stateNode,u=null,n!==null&&(u=n.memoizedState.cache),i.memoizedState.cache!==u&&(i.flags|=2048),ln(nn),Tt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(n===null||n.child===null)&&(Lt(i)?er(i):n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Dt())),F0(n,i),qt(i),null;case 26:if(Oi){var f=i.type,h=i.memoizedState;return n===null?(er(i),h!==null?(qt(i),U0(i,h)):(qt(i),nh(i,f,null,u,a))):h?h!==n.memoizedState?(er(i),qt(i),U0(i,h)):(qt(i),i.flags&=-16777217):(h=n.memoizedProps,en?h!==u&&er(i):th(n,i,f,u),qt(i),nh(i,f,h,u,a)),null}case 27:if(tn){if(ut(i),a=ds.current,f=i.type,n!==null&&i.stateNode!=null)en?n.memoizedProps!==u&&er(i):th(n,i,f,u);else{if(!u){if(i.stateNode===null)throw Error(o(166));return qt(i),i.subtreeFlags&=-33554433,null}n=Hn.current,Lt(i)?st(i,n):(n=oy(f,u,a,n,!0),i.stateNode=n,er(i))}return qt(i),i.subtreeFlags&=-33554433,null}case 5:if(ut(i),f=i.type,n!==null&&i.stateNode!=null)th(n,i,f,u);else{if(!u){if(i.stateNode===null)throw Error(o(166));return qt(i),i.subtreeFlags&=-33554433,null}if(h=Hn.current,Lt(i))st(i,h),K1(i.stateNode,f,u,h)&&(i.flags|=64);else{var w=Ix(f,u,ds.current,h,i);Pu(i),eh(w,i,!1,!1),i.stateNode=w,zv(w,f,u,h)&&er(i)}}return qt(i),i.subtreeFlags&=-33554433,nh(i,i.type,n===null?null:n.memoizedProps,i.pendingProps,a),null;case 6:if(n&&i.stateNode!=null)a=n.memoizedProps,en?a!==u&&er(i):gr&&(a!==u?(n=ds.current,a=Hn.current,Pu(i),i.stateNode=Bv(u,n,a,i)):i.stateNode=n.stateNode);else{if(typeof u!="string"&&i.stateNode===null)throw Error(o(166));if(n=ds.current,a=Hn.current,Lt(i)){if(!Bn)throw Error(o(176));if(n=i.stateNode,a=i.memoizedProps,u=null,f=Cn,f!==null)switch(f.tag){case 27:case 5:u=f.memoizedProps}G1(n,a,i,u)||it(i,!0)}else Pu(i),i.stateNode=Bv(u,n,a,i)}return qt(i),null;case 31:if(a=i.memoizedState,n===null||n.memoizedState!==null){if(u=Lt(i),a!==null){if(n===null){if(!u)throw Error(o(318));if(!Bn)throw Error(o(556));if(n=i.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(557));W1(n,i)}else Wt(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;qt(i),n=!1}else a=Dt(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=a),n=!0;if(!n)return i.flags&256?(De(i),i):(De(i),null);if((i.flags&128)!==0)throw Error(o(558))}return qt(i),null;case 13:if(u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(f=Lt(i),u!==null&&u.dehydrated!==null){if(n===null){if(!f)throw Error(o(318));if(!Bn)throw Error(o(344));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(o(317));X1(f,i)}else Wt(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;qt(i),f=!1}else f=Dt(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(De(i),i):(De(i),null)}return De(i),(i.flags&128)!==0?(i.lanes=a,i):(a=u!==null,n=n!==null&&n.memoizedState!==null,a&&(u=i.child,f=null,u.alternate!==null&&u.alternate.memoizedState!==null&&u.alternate.memoizedState.cachePool!==null&&(f=u.alternate.memoizedState.cachePool.pool),h=null,u.memoizedState!==null&&u.memoizedState.cachePool!==null&&(h=u.memoizedState.cachePool.pool),h!==f&&(u.flags|=2048)),a!==n&&a&&(i.child.flags|=8192),Iu(i,i.updateQueue),qt(i),null);case 4:return Tt(),F0(n,i),n===null&&kx(i.stateNode.containerInfo),i.flags|=67108864,qt(i),null;case 10:return ln(i.type),qt(i),null;case 19:if(ke(i),u=i.memoizedState,u===null)return qt(i),null;if(f=(i.flags&128)!==0,h=u.rendering,h===null)if(f)Ja(u,!1);else{if(fn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(h=He(n),h!==null){for(i.flags|=128,Ja(u,!1),n=h.updateQueue,i.updateQueue=n,Iu(i,n),i.subtreeFlags=0,n=a,a=i.child;a!==null;)Av(a,n),a=a.sibling;return we(i,Gn.current&1|2),ht&&K(i,u.treeForkCount),i.child}n=n.sibling}u.tail!==null&&pi()>vl&&(i.flags|=128,f=!0,Ja(u,!1),i.lanes=4194304)}else{if(!f)if(n=He(h),n!==null){if(i.flags|=128,f=!0,n=n.updateQueue,i.updateQueue=n,Iu(i,n),Ja(u,!0),u.tail===null&&u.tailMode!=="collapsed"&&u.tailMode!=="visible"&&!h.alternate&&!ht)return qt(i),null}else 2*pi()-u.renderingStartTime>vl&&a!==536870912&&(i.flags|=128,f=!0,Ja(u,!1),i.lanes=4194304);u.isBackwards?(h.sibling=i.child,i.child=h):(n=u.last,n!==null?n.sibling=h:i.child=h,u.last=h)}if(u.tail!==null){n=u.tail;e:{for(a=n;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return u.rendering=n,u.tail=n.sibling,u.renderingStartTime=pi(),n.sibling=null,h=Gn.current,h=f?h&1|2:h&1,u.tailMode==="visible"||u.tailMode==="collapsed"||!a||ht?we(i,h):(a=h,x(Vn,i),x(Gn,a),oi===null&&(oi=i)),ht&&K(i,u.treeForkCount),n}return qt(i),null;case 22:case 23:return De(i),V(),u=i.memoizedState!==null,n!==null?n.memoizedState!==null!==u&&(i.flags|=8192):u&&(i.flags|=8192),u?(a&536870912)!==0&&(i.flags&128)===0&&(qt(i),i.subtreeFlags&6&&(i.flags|=8192)):qt(i),a=i.updateQueue,a!==null&&Iu(i,a.retryQueue),a=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),u=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(u=i.memoizedState.cachePool.pool),u!==a&&(i.flags|=2048),n!==null&&y(Zs),null;case 24:return a=null,n!==null&&(a=n.memoizedState.cache),i.memoizedState.cache!==a&&(i.flags|=2048),ln(nn),qt(i),null;case 25:return null;case 30:return i.flags|=33554432,qt(i),null}throw Error(o(156,i.tag))}function ix(n,i){switch(We(i),i.tag){case 1:return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return ln(nn),Tt(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 26:case 27:case 5:return ut(i),null;case 31:if(i.memoizedState!==null){if(De(i),i.alternate===null)throw Error(o(340));Wt()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 13:if(De(i),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(o(340));Wt()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return ke(i),n=i.flags,n&65536?(i.flags=n&-65537|128,n=i.memoizedState,n!==null&&(n.rendering=null,n.tail=null),i.flags|=4,i):null;case 4:return Tt(),null;case 10:return ln(i.type),null;case 22:case 23:return De(i),V(),n!==null&&y(Zs),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 24:return ln(nn),null;case 25:return null;default:return null}}function O0(n,i){switch(We(i),i.tag){case 3:ln(nn),Tt();break;case 26:case 27:case 5:ut(i);break;case 4:Tt();break;case 31:i.memoizedState!==null&&De(i);break;case 13:De(i);break;case 19:ke(i);break;case 10:ln(i.type);break;case 22:case 23:De(i),V(),n!==null&&y(Zs);break;case 24:ln(nn)}}function Ka(n,i){try{var a=i.updateQueue,u=a!==null?a.lastEffect:null;if(u!==null){var f=u.next;a=f;do{if((a.tag&n)===n){u=void 0;var h=a.create,w=a.inst;u=h(),w.destroy=u}a=a.next}while(a!==f)}}catch(O){Rt(i,i.return,O)}}function os(n,i,a){try{var u=i.updateQueue,f=u!==null?u.lastEffect:null;if(f!==null){var h=f.next;u=h;do{if((u.tag&n)===n){var w=u.inst,O=w.destroy;if(O!==void 0){w.destroy=void 0,f=i;var ie=a,he=O;try{he()}catch(_e){Rt(f,ie,_e)}}}u=u.next}while(u!==h)}}catch(_e){Rt(i,i.return,_e)}}function z0(n){var i=n.updateQueue;if(i!==null){var a=n.stateNode;try{Su(i,a)}catch(u){Rt(n,n.return,u)}}}function B0(n,i,a){a.props=Ws(n.type,n.memoizedProps),a.state=n.memoizedState;try{a.componentWillUnmount()}catch(u){Rt(n,i,u)}}function dr(n,i){try{var a=n.ref;if(a!==null){switch(n.tag){case 26:case 27:case 5:var u=rl(n.stateNode);break;case 30:var f=n.stateNode,h=J(n.memoizedProps,f);(f.ref===null||f.ref.name!==h)&&(f.ref=Xv(h)),u=f.ref;break;case 7:n.stateNode===null&&(n.stateNode=M1(n)),u=n.stateNode;break;default:u=n.stateNode}typeof a=="function"?n.refCleanup=a(u):a.current=u}}catch(w){Rt(n,i,w)}}function On(n,i){var a=n.ref,u=n.refCleanup;if(a!==null)if(typeof u=="function")try{u()}catch(f){Rt(n,i,f)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(f){Rt(n,i,f)}else a.current=null}function H0(){var n=Jn;return Jn=!1,n}function Qa(n,i){if((n.tag===5||n.tag===27||n.tag===6)&&n.alternate===null&&i!==null)for(var a=0;a<i.length;a++)qv(n.stateNode,i[a])}function V0(n){for(var i=n.return;i!==null&&(rh(i)&&qv(n.stateNode,i.stateNode),!ih(i));)i=i.return}function el(n){for(var i=n.return;i!==null&&(rh(i)&&T1(n.stateNode,i.stateNode),!ih(i));)i=i.return}function ih(n){return n.tag===5||n.tag===3||(tn?n.tag===27:!1)}function rh(n){return n&&n.tag===7&&n.stateNode!==null}function sh(n){var i=n.type,a=n.memoizedProps,u=n.stateNode;try{n1(u,i,a,n)}catch(f){Rt(n,n.return,f)}}function oh(n,i,a){try{i1(n.stateNode,n.type,a,i,n)}catch(u){Rt(n,n.return,u)}}function G0(n){return n.tag===5||n.tag===3||(Oi?n.tag===26:!1)||(tn?n.tag===27&&zo(n.type):!1)||n.tag===4}function ah(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||G0(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(tn&&n.tag===27&&zo(n.type)||n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function lh(n,i,a,u){var f=n.tag;if(f===5||f===6)f=n.stateNode,i?s1(a,f,i):e1(a,f),Qa(n,u),Jn=!0;else if(f!==4&&(tn&&f===27&&(Qa(n,u),u=null,zo(n.type)&&(a=n.stateNode,i=null)),n=n.child,n!==null))for(lh(n,i,a,u),n=n.sibling;n!==null;)lh(n,i,a,u),n=n.sibling}function Nu(n,i,a,u){var f=n.tag;if(f===5||f===6)f=n.stateNode,i?r1(a,f,i):Qx(a,f),Qa(n,u),Jn=!0;else if(f!==4&&(tn&&f===27&&(Qa(n,u),u=null,zo(n.type)&&(a=n.stateNode)),n=n.child,n!==null))for(Nu(n,i,a,u),n=n.sibling;n!==null;)Nu(n,i,a,u),n=n.sibling}function uh(n,i){if(n.tag===5||tn&&n.tag===27)Qa(n,i);else if(n.tag!==4&&(n=n.child,n!==null))for(uh(n,i),n=n.sibling;n!==null;)uh(n,i),n=n.sibling}function W0(n,i,a){n=n.containerInfo;try{jv(n,a)}catch(u){Rt(i,i.return,u)}}function X0(n){var i=n.stateNode,a=n.memoizedProps;try{cM(n.type,a,i,n)}catch(u){Rt(n,n.return,u)}}function q0(n){(n.tag===30||(n.subtreeFlags&33554432)!==0)&&(oc=!0)}function $0(){var n=_r;return _r=null,n}function Po(n,i,a,u,f){return mi=0,Y0(n.child,i,a,u,f)}function Y0(n,i,a,u,f){if(!en)return!1;for(var h=!1;n!==null;){if(n.tag===5){var w=n.stateNode;if(u!==null){var O=Xh(w);u.push(O),Wu(O)&&(h=!0)}else h||Wu(Xh(w))&&(h=!0);oc=!0,Wv(w,mi===0?i:i+"_"+mi,a),mi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&f||Y0(n.child,i,a,u,f)&&(h=!0));n=n.sibling}return h}function hr(n,i){if(en)for(;n!==null;)n.tag===5?d1(n.stateNode,n.memoizedProps):(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&i||hr(n.child,i)),n=n.sibling}function Lu(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if((n.tag!==22||n.memoizedState===null)&&(Lu(n),n.tag===30&&(n.flags&18874368)!==0&&n.stateNode.paired)){var i=n.memoizedProps;if(i.name==null||i.name==="auto")throw Error(o(544));var a=i.name;i=U(i.default,i.share),i!=="none"&&(Po(n,a,i,null,!1)||hr(n.child,!1))}n=n.sibling}}function ch(n,i){if(n.tag===30){var a=n.stateNode,u=n.memoizedProps,f=J(u,a),h=U(u.default,a.paired?u.share:u.enter);h!=="none"?Po(n,f,h,null,!1)?(Lu(n),a.paired||i||Lo(n,u.onEnter)):hr(n.child,!1):Lu(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)ch(n,i),n=n.sibling;else Lu(n)}function fh(n){if(Ti!==null&&Ti.size!==0){var i=Ti;if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var a=n.memoizedProps,u=a.name;if(u!=null&&u!=="auto"){var f=i.get(u);if(f!==void 0){var h=U(a.default,a.share);if(h!=="none"&&(Po(n,u,h,null,!1)?(h=n.stateNode,f.paired=h,h.paired=f,Lo(n,a.onShare)):hr(n.child,!1)),i.delete(u),i.size===0)break}}}fh(n)}n=n.sibling}}}function dh(n){if(n.tag===30){var i=n.memoizedProps,a=J(i,n.stateNode),u=Ti!==null?Ti.get(a):void 0,f=U(i.default,u!==void 0?i.share:i.exit);f!=="none"&&(Po(n,a,f,null,!1)?u!==void 0?(f=n.stateNode,u.paired=f,f.paired=u,Ti.delete(a),Lo(n,i.onShare)):Lo(n,i.onExit):hr(n.child,!1)),Ti!==null&&fh(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)dh(n),n=n.sibling;else Ti!==null&&fh(n)}function j0(n){for(n=n.child;n!==null;){if(n.tag===30){var i=n.memoizedProps,a=J(i,n.stateNode);i=U(i.default,i.update),n.flags&=-5,i!=="none"&&Po(n,a,i,n.memoizedState=[],!1)}else(n.subtreeFlags&33554432)!==0&&j0(n);n=n.sibling}}function hh(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var i=n.stateNode;i.paired!==null&&(i.paired=null,hr(n.child,!1))}hh(n)}n=n.sibling}}function Du(n){if(n.tag===30)n.stateNode.paired=null,hr(n.child,!1),hh(n);else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)Du(n),n=n.sibling;else hh(n)}function Z0(n){for(n=n.child;n!==null;)n.tag===30?hr(n.child,!1):(n.subtreeFlags&33554432)!==0&&Z0(n),n=n.sibling}function ph(n,i,a,u,f,h,w){if(!en)return!1;for(var O=!1;i!==null;){if(i.tag===5){var ie=i.stateNode;if(h!==null&&mi<h.length){var he=h[mi],_e=Xh(ie);(Wu(he)||Wu(_e))&&(O=!0),(n.flags&4)===0&&v1(he,_e)&&(n.flags|=4),y1(he,_e)&&(n.flags|=32)}else n.flags|=32;(n.flags&4)!==0&&Wv(ie,mi===0?a:a+"_"+mi,f),O&&(n.flags&4)!==0||(_r===null&&(_r=[]),_r.push(ie,mi===0?u:u+"_"+mi,i.memoizedProps)),mi++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&w?n.flags|=i.flags&32:ph(n,i.child,a,u,f,h,w)&&(O=!0));i=i.sibling}return O}function J0(n,i){for(n=n.child;n!==null;){if(n.tag===30){var a=n.memoizedProps,u=n.stateNode,f=J(a,u),h=U(a.default,a.update);if(i){u=u.clones;var w=u===null?null:u.map(g1)}else w=n.memoizedState,n.memoizedState=null;u=n;var O=n.child;mi=0,f=ph(u,O,f,f,h,w,!1),(n.flags&4)!==0&&f&&(i||Lo(n,a.onUpdate))}else(n.subtreeFlags&33554432)!==0&&J0(n,i);n=n.sibling}}function rx(n,i,a){for(Rx(n.containerInfo),n=(a&335544064)===a,Pn=i,i=n?9270:1024;Pn!==null;){if(a=Pn,n){var u=a.deletions;if(u!==null)for(var f=0;f<u.length;f++)n&&dh(u[f])}if(a.alternate===null&&(a.flags&2)!==0)n&&q0(a),ku(n);else{if(a.tag===22){if(u=a.alternate,a.memoizedState!==null){u!==null&&u.memoizedState===null&&n&&dh(u),ku(n);continue}else if(u!==null&&u.memoizedState!==null){n&&q0(a),ku(n);continue}}u=a.child,(a.subtreeFlags&i)!==0&&u!==null?(u.return=a,Pn=u):(n&&j0(a),ku(n))}}Ti=null}function ku(n){for(;Pn!==null;){var i=Pn,a=n,u=i.alternate,f=i.flags;switch(i.tag){case 0:case 11:case 15:break;case 1:if((f&1024)!==0&&u!==null){a=void 0,f=u.memoizedProps,u=u.memoizedState;var h=i.stateNode;try{var w=Ws(i.type,f);a=h.getSnapshotBeforeUpdate(w,u),h.__reactInternalSnapshotBeforeUpdate=a}catch(O){Rt(i,i.return,O)}}break;case 3:(f&1024)!==0&&en&&x1(i.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&u!==null&&(a=J(u.memoizedProps,u.stateNode),f=i.memoizedProps,f=U(f.default,f.update),f!=="none"&&Po(u,a,f,u.memoizedState=[],!0));break;default:if((f&1024)!==0)throw Error(o(163))}if(u=i.sibling,u!==null){u.return=i.return,Pn=u;break}Pn=i.return}}function K0(n,i,a){var u=a.flags;switch(a.tag){case 0:case 11:case 15:pr(n,a),u&4&&Ka(5,a);break;case 1:if(pr(n,a),u&4)if(n=a.stateNode,i===null)try{n.componentDidMount()}catch(w){Rt(a,a.return,w)}else{var f=Ws(a.type,i.memoizedProps);i=i.memoizedState;try{n.componentDidUpdate(f,i,n.__reactInternalSnapshotBeforeUpdate)}catch(w){Rt(a,a.return,w)}}u&64&&z0(a),u&512&&dr(a,a.return);break;case 3:if(pr(n,a),u&64&&(u=a.updateQueue,u!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=rl(a.child.stateNode);break;case 1:n=a.child.stateNode}try{Su(u,n)}catch(w){Rt(a,a.return,w)}}break;case 27:tn&&i===null&&u&4&&X0(a);case 26:case 5:if(pr(n,a),i===null){if(u&4)sh(a);else if(u&64){n=a.type,i=a.memoizedProps,f=a.stateNode;try{Y1(f,n,i,a)}catch(w){Rt(a,a.return,w)}}}u&512&&dr(a,a.return);break;case 12:pr(n,a);break;case 31:pr(n,a),u&4&&tv(n,a);break;case 13:pr(n,a),u&4&&nv(n,a),u&64&&(u=a.memoizedState,u!==null&&(u=u.dehydrated,u!==null&&(a=px.bind(null,a),R1(u,a))));break;case 22:if(u=a.memoizedState!==null||Rn,!u){var h=i!==null&&i.memoizedState!==null||kt;i=Rn,f=kt,Rn=u,(kt=h)&&!f?(u=tn?2:0,(a.subtreeFlags&8772)!==0&&(u|=1),tr(n,a,u)):pr(n,a),Rn=i,kt=f}break;case 30:pr(n,a),u&512&&dr(a,a.return);break;case 7:u&512&&dr(a,a.return);default:pr(n,a)}}function mh(n,i){if(en)for(n=n.child;n!==null;)Q0(n,i),n=n.sibling}function Q0(n,i){if(en)switch(n.tag){case 5:case 26:try{var a=n.stateNode;i?l1(a):c1(n.stateNode,n.memoizedProps)}catch(h){Rt(n,n.return,h)}gh(n,i);break;case 6:try{var u=n.stateNode;i?u1(u):f1(u,n.memoizedProps),Jn=!0}catch(h){Rt(n,n.return,h)}break;case 18:try{var f=n.stateNode;i?nM(f):iM(n.stateNode)}catch(h){Rt(n,n.return,h)}break;case 22:case 23:n.memoizedState===null&&mh(n,i);break;default:mh(n,i)}}function gh(n,i){if(en&&n.subtreeFlags&67108864)for(n=n.child;n!==null;){var a=n,u=i;if(en)switch(a.tag){case 4:Q0(a,u);break;case 22:a.memoizedState===null&&gh(a,u);break;default:gh(a,u)}n=n.sibling}}function ev(n){var i=n.alternate;i!==null&&(n.alternate=null,ev(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&Ox(i)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function _i(n,i,a){for(a=a.child;a!==null;)vh(n,i,a),a=a.sibling}function vh(n,i,a){if(Mi&&typeof Mi.onCommitFiberUnmount=="function")try{Mi.onCommitFiberUnmount(al,a)}catch{}switch(a.tag){case 26:if(Oi){kt||On(a,i),_i(n,i,a),a.memoizedState?iy(a.memoizedState):a.stateNode&&(kt||jh(a.stateNode));break}case 27:if(tn){kt||On(a,i),el(a);var u=bn,f=gi;zo(a.type)&&(bn=a.stateNode,gi=!1),_i(n,i,a),ay(a.stateNode,a.type,a.memoizedProps),bn=u,gi=f;break}case 5:kt||On(a,i),el(a);case 6:if(a.tag===6&&el(a),en){if(u=bn,f=gi,bn=null,_i(n,i,a),bn=u,gi=f,bn!==null)if(gi)try{a1(bn,a.stateNode),Jn=!0}catch(h){Rt(a,i,h)}else try{o1(bn,a.stateNode),Jn=!0}catch(h){Rt(a,i,h)}}else _i(n,i,a);break;case 18:en&&bn!==null&&(gi?tM(bn,a.stateNode):eM(bn,a.stateNode));break;case 4:en?(u=bn,f=gi,bn=a.stateNode.containerInfo,gi=!0,_i(n,i,a),bn=u,gi=f):(gr&&W0(a.stateNode,a,$v()),_i(n,i,a));break;case 0:case 11:case 14:case 15:os(2,a,i),kt||os(4,a,i),_i(n,i,a);break;case 1:kt||(On(a,i),u=a.stateNode,typeof u.componentWillUnmount=="function"&&B0(a,i,u)),_i(n,i,a);break;case 21:_i(n,i,a);break;case 22:kt=(u=kt)||a.memoizedState!==null,_i(n,i,a),kt=u;break;case 30:On(a,i),_i(n,i,a);break;case 7:kt||On(a,i),_i(n,i,a);break;default:_i(n,i,a)}}function tv(n,i){if(Bn&&i.memoizedState===null&&(n=i.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{Z1(n)}catch(a){Rt(i,i.return,a)}}}function nv(n,i){if(Bn&&i.memoizedState===null&&(n=i.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{J1(n)}catch(a){Rt(i,i.return,a)}}function sx(n){switch(n.tag){case 31:case 13:case 19:var i=n.stateNode;return i===null&&(i=n.stateNode=new vy),i;case 22:return n=n.stateNode,i=n._retryCache,i===null&&(i=n._retryCache=new vy),i;default:throw Error(o(435,n.tag))}}function Fu(n,i){var a=sx(n);i.forEach(function(u){if(!a.has(u)){a.add(u);var f=mx.bind(null,n,u);u.then(f,f)}})}function zn(n,i,a){var u=i.deletions;if(u!==null)for(var f=0;f<u.length;f++){var h=u[f],w=n,O=i;if(en){var ie=O;e:for(;ie!==null;){switch(ie.tag){case 27:if(tn){if(zo(ie.type)){bn=ie.stateNode,gi=!1;break e}break}case 5:bn=ie.stateNode,gi=!1;break e;case 3:case 4:bn=ie.stateNode.containerInfo,gi=!0;break e}ie=ie.return}if(bn===null)throw Error(o(160));vh(w,O,h),bn=null,gi=!1}else vh(w,O,h);w=h.alternate,w!==null&&(w.return=null),h.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)iv(i,n,a),i=i.sibling}function iv(n,i,a){var u=n.alternate,f=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(f&4&&(u=n.updateQueue,u=u!==null?u.events:null,u!==null))for(var h=0;h<u.length;h++){var w=u[h];w.ref.impl=w.nextImpl}zn(i,n,a),Zn(n),f&4&&(os(3,n,n.return),Ka(3,n),os(5,n,n.return));break;case 1:zn(i,n,a),Zn(n),f&512&&(kt||u===null||On(u,u.return)),f&64&&Rn&&(n=n.updateQueue,n!==null&&(i=n.callbacks,i!==null&&(f=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=f===null?i:f.concat(i))));break;case 26:if(Oi){h=nr,zn(i,n,a),Zn(n),f&512&&(kt||u===null||On(u,u.return)),f&4&&(a=u!==null?u.memoizedState:null,f=n.memoizedState,u===null?f===null?n.stateNode===null?n.stateNode=Rn?ry(n.type,n.memoizedProps,i.containerInfo,n):oM(h,n.type,n.memoizedProps,n):Rn||Yh(h,n.type,n.stateNode):n.stateNode=ny(h,f,n.memoizedProps):a!==f?(a===null?(i=u.stateNode,i===null||kt||jh(i)):iy(a),f===null?Rn||Yh(h,n.type,n.stateNode):ny(h,f,n.memoizedProps)):f===null&&n.stateNode!==null&&oh(n,n.memoizedProps,u.memoizedProps));break}case 27:if(tn){zn(i,n,a),Zn(n),f&512&&(kt||u===null||On(u,u.return)),u!==null&&f&4&&oh(n,n.memoizedProps,u.memoizedProps);break}case 5:if(h=br,br=!1,zn(i,n,a),br=h,Zn(n),f&512&&(kt||u===null||On(u,u.return)),en){if(n.flags&32){i=n.stateNode;try{Gv(i),Jn=!0}catch(_e){Rt(n,n.return,_e)}}f&4&&n.stateNode!=null&&(i=n.memoizedProps,oh(n,i,u!==null?u.memoizedProps:i)),f&1024&&(fp=!0)}else gr&&n.alternate!==null&&(n.alternate.stateNode=n.stateNode);break;case 6:if(zn(i,n,a),Zn(n),f&4&&en){if(n.stateNode===null)throw Error(o(162));i=n.memoizedProps,f=u!==null?u.memoizedProps:i,a=n.stateNode;try{t1(a,f,i),Jn=!0}catch(_e){Rt(n,n.return,_e)}}break;case 3:if(Jn=!1,Oi?(aM(),h=nr,nr=Xu(i.containerInfo),zn(i,n,a),nr=h):zn(i,n,a),Zn(n),f&4){if(en&&Bn&&u!==null&&u.memoizedState.isDehydrated)try{j1(i.containerInfo)}catch(_e){Rt(n,n.return,_e)}if(gr){f=i.containerInfo,i=i.pendingChildren;try{jv(f,i),Jn=!0}catch(_e){Rt(n,n.return,_e)}}}fp&&(fp=!1,rv(n)),Jn=!1;break;case 4:u=br,br=Rn,h=H0(),Oi?(w=nr,nr=Xu(n.stateNode.containerInfo),zn(i,n,a),Zn(n),nr=w):(zn(i,n,a),Zn(n)),Jn&&pl&&(ac=!0),Jn=h,br=u,f&4&&gr&&W0(n.stateNode,n,n.stateNode.pendingChildren);break;case 12:zn(i,n,a),Zn(n);break;case 31:zn(i,n,a),Zn(n),f&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,Fu(n,i)));break;case 13:zn(i,n,a),Zn(n),n.child.flags&8192&&n.memoizedState!==null!=(u!==null&&u.memoizedState!==null)&&(hc=pi()),f&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,Fu(n,i)));break;case 22:h=n.memoizedState!==null,w=u!==null&&u.memoizedState!==null;var O=Rn,ie=kt,he=br;Rn=O||h,br=he||h,kt=ie||w,zn(i,n,a),kt=ie,br=he,Rn=O,Zn(n),f&8192&&(i=n.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,!h||u===null||w||Rn||kt||(i=tn?2:0,a=w||kt,u=Rn,w=kt,Rn=h||Rn,kt=a,as(n,i),Rn=u,kt=w),en&&(h||!br)&&mh(n,h)),f&4&&(i=n.updateQueue,i!==null&&(f=i.retryQueue,f!==null&&(i.retryQueue=null,Fu(n,f))));break;case 19:zn(i,n,a),Zn(n),f&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,Fu(n,i)));break;case 30:f&512&&(kt||u===null||On(u,u.return)),f=H0(),h=pl,w=(a&335544064)===a,O=n.memoizedProps,pl=w&&U(O.default,O.update)!=="none",zn(i,n,a),Zn(n),w&&u!==null&&Jn&&(n.flags|=4),pl=h,Jn=f;break;case 21:break;case 7:f&512&&(kt||u===null||On(u,u.return)),u&&u.stateNode!==null&&w1(n,u.stateNode);default:zn(i,n,a),Zn(n)}}function Zn(n){var i=n.flags;if(i&2){try{for(var a,u=n.return;u!==null;){if(G0(u)){a=u;break}u=u.return}u=null;for(var f=n.return;f!==null;){if(rh(f)){var h=f.stateNode;u===null?u=[h]:u.push(h)}if(ih(f))break;f=f.return}var w=u;if(en){if(a==null)throw Error(o(160));switch(a.tag){case 27:if(tn){var O=a.stateNode,ie=ah(n);Nu(n,ie,O,w);break}case 5:var he=a.stateNode;a.flags&32&&(Gv(he),a.flags&=-33);var _e=ah(n);Nu(n,_e,he,w);break;case 3:case 4:var Ne=a.stateNode.containerInfo,Ue=ah(n);lh(n,Ue,Ne,w);break;default:throw Error(o(161))}}else uh(n,w)}catch(mt){Rt(n,n.return,mt)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function rv(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var i=n;rv(i),i.tag===5&&i.flags&1024&&Wx(i.stateNode),n=n.sibling}}function Io(n,i){if(i.subtreeFlags&9270)for(i=i.child;i!==null;)sv(i,n),i=i.sibling;else J0(i,!1)}function sv(n,i){var a=n.alternate;if(a===null)ch(n,!1);else switch(n.tag){case 3:if(dp=Sr=!1,$0(),Io(i,n),!Sr&&!ac){if(n=_r,n!==null)for(var u=0;u<n.length;u+=3)h1(n[u],n[u+1],n[u+2]);p1(i.containerInfo),dp=!0}_r=null;break;case 5:Io(i,n);break;case 4:u=Sr,Sr=!1,Io(i,n),Sr&&(ac=!0),Sr=u;break;case 22:n.memoizedState===null&&(a.memoizedState!==null?ch(n,!1):Io(i,n));break;case 30:u=Sr;var f=$0();Sr=!1,Io(i,n),Sr&&(n.flags|=4);var h=n.memoizedProps,w=n.stateNode;i=J(h,w),w=J(a.memoizedProps,w);var O=U(h.default,h.update);O==="none"?a=!1:(h=a.memoizedState,a.memoizedState=null,a=n.child,mi=0,a=ph(n,a,i,w,O,h,!0),mi!==(h===null?0:h.length)&&(n.flags|=32)),(n.flags&4)!==0&&a?(Lo(n,n.memoizedProps.onUpdate),_r=f):f!==null&&(f.push.apply(f,_r),_r=f),Sr=(n.flags&32)!==0?!0:u;break;default:Io(i,n)}}function pr(n,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)K0(n,i.alternate,i),i=i.sibling}function as(n,i){for(n=n.child;n!==null;){var a=n,u=i;switch(a.tag){case 0:case 11:case 14:case 15:os(4,a,a.return),as(a,u);break;case 1:On(a,a.return);var f=a.stateNode;typeof f.componentWillUnmount=="function"&&B0(a,a.return,f),as(a,u);break;case 27:tn&&(u&2)!==0&&ay(a.stateNode,a.type,a.memoizedProps);case 5:On(a,a.return),a.tag!==5&&a.tag!==27||el(a),as(a,u);break;case 6:el(a);break;case 26:On(a,a.return),Oi&&(f=a.stateNode,a.memoizedState!==null||f===null||kt||jh(f)),as(a,u);break;case 22:a.memoizedState===null&&as(a,u);break;case 30:On(a,a.return),as(a,u);break;case 7:On(a,a.return);default:as(a,u)}n=n.sibling}}function tr(n,i,a){for(a=(i.subtreeFlags&8772)!==0?a:a&-2,i=i.child;i!==null;){var u=i.alternate,f=n,h=i,w=h.flags,O=(a&1)!==0;switch(h.tag){case 0:case 11:case 15:tr(f,h,a),Ka(4,h);break;case 1:if(tr(f,h,a),u=h,f=u.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(_e){Rt(u,u.return,_e)}if(u=h,f=u.updateQueue,f!==null){var ie=u.stateNode;try{var he=f.shared.hiddenCallbacks;if(he!==null)for(f.shared.hiddenCallbacks=null,f=0;f<he.length;f++)bu(he[f],ie)}catch(_e){Rt(u,u.return,_e)}}O&&w&64&&z0(h),dr(h,h.return);break;case 27:tn&&(a&2)!==0&&X0(h);case 5:h.tag!==5&&h.tag!==27||V0(h),tr(f,h,a),O&&u===null&&w&4&&sh(h),dr(h,h.return);break;case 6:V0(h);break;case 26:Oi&&(ie=h.stateNode,h.memoizedState!==null||ie===null||Rn||Yh(Xu(ie.ownerDocument),h.type,ie)),tr(f,h,a),O&&u===null&&w&4&&sh(h),dr(h,h.return);break;case 12:tr(f,h,a);break;case 31:tr(f,h,a),O&&w&4&&tv(f,h);break;case 13:tr(f,h,a),O&&w&4&&nv(f,h);break;case 22:h.memoizedState===null&&tr(f,h,a),dr(h,h.return);break;case 30:tr(f,h,a),dr(h,h.return);break;case 7:dr(h,h.return);default:tr(f,h,a)}i=i.sibling}}function yh(n,i){var a=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),n=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(n=i.memoizedState.cachePool.pool),n!==a&&(n!=null&&n.refCount++,a!=null&&Ye(a))}function _h(n,i){n=null,i.alternate!==null&&(n=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==n&&(i.refCount++,n!=null&&Ye(n))}function Ui(n,i,a,u){var f=(a&335544064)===a;if(i.subtreeFlags&(f?10262:10256))for(i=i.child;i!==null;)ov(n,i,a,u),i=i.sibling;else f&&Z0(i)}function ov(n,i,a,u){var f=(a&335544064)===a;f&&i.alternate===null&&i.return!==null&&i.return.alternate!==null&&Du(i);var h=i.flags;switch(i.tag){case 0:case 11:case 15:Ui(n,i,a,u),h&2048&&Ka(9,i);break;case 1:Ui(n,i,a,u);break;case 3:Ui(n,i,a,u),f&&en&&dp&&m1(n.containerInfo),h&2048&&(n=null,i.alternate!==null&&(n=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==n&&(i.refCount++,n!=null&&Ye(n)));break;case 12:if(h&2048){Ui(n,i,a,u),n=i.stateNode;try{var w=i.memoizedProps,O=w.id,ie=w.onPostCommit;typeof ie=="function"&&ie(O,i.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(he){Rt(i,i.return,he)}}else Ui(n,i,a,u);break;case 31:Ui(n,i,a,u);break;case 13:Ui(n,i,a,u);break;case 23:break;case 22:w=i.stateNode,O=i.alternate,i.memoizedState!==null?(f&&O!==null&&O.memoizedState===null&&Du(O),w._visibility&2?Ui(n,i,a,u):tl(n,i)):(f&&O!==null&&O.memoizedState!==null&&Du(i),w._visibility&2?Ui(n,i,a,u):(w._visibility|=2,No(n,i,a,u,(i.subtreeFlags&10256)!==0||!1))),h&2048&&yh(O,i);break;case 24:Ui(n,i,a,u),h&2048&&_h(i.alternate,i);break;case 30:f&&(f=i.alternate,f!==null&&(hr(f.child,!0),hr(i.child,!0))),Ui(n,i,a,u);break;default:Ui(n,i,a,u)}}function No(n,i,a,u,f){for(f=f&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var h=n,w=i,O=a,ie=u,he=w.flags;switch(w.tag){case 0:case 11:case 15:No(h,w,O,ie,f),Ka(8,w);break;case 23:break;case 22:var _e=w.stateNode;w.memoizedState!==null?_e._visibility&2?No(h,w,O,ie,f):tl(h,w):(_e._visibility|=2,No(h,w,O,ie,f)),f&&he&2048&&yh(w.alternate,w);break;case 24:No(h,w,O,ie,f),f&&he&2048&&_h(w.alternate,w);break;default:No(h,w,O,ie,f)}i=i.sibling}}function tl(n,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var a=n,u=i,f=u.flags;switch(u.tag){case 22:tl(a,u),f&2048&&yh(u.alternate,u);break;case 24:tl(a,u),f&2048&&_h(u.alternate,u);break;default:tl(a,u)}i=i.sibling}}function ls(n,i,a){if(n.subtreeFlags&eo)for(n=n.child;n!==null;)av(n,i,a),n=n.sibling}function av(n,i,a){switch(n.tag){case 26:if(ls(n,i,a),n.flags&eo)if(n.memoizedState!==null)uM(a,nr,n.memoizedState,n.memoizedProps);else{var u=n.stateNode,f=n.type;n=n.memoizedProps,((i&335544128)===i||Wh(f,n))&&Vv(a,u,f,n)}break;case 5:ls(n,i,a),n.flags&eo&&(u=n.stateNode,f=n.type,n=n.memoizedProps,((i&335544128)===i||Wh(f,n))&&Vv(a,u,f,n));break;case 3:case 4:Oi?(u=nr,nr=Xu(n.stateNode.containerInfo),ls(n,i,a),nr=u):ls(n,i,a);break;case 22:n.memoizedState===null&&(u=n.alternate,u!==null&&u.memoizedState!==null?(u=eo,eo=16777216,ls(n,i,a),eo=u):ls(n,i,a));break;case 30:(n.flags&eo)!==0&&(u=n.memoizedProps.name,u!=null&&u!=="auto"&&(f=n.stateNode,f.paired=null,Ti===null&&(Ti=new Map),Ti.set(u,f))),ls(n,i,a);break;default:ls(n,i,a)}}function lv(n){var i=n.alternate;if(i!==null&&(n=i.child,n!==null)){i.child=null;do i=n.sibling,n.sibling=null,n=i;while(n!==null)}}function nl(n){var i=n.deletions;if((n.flags&16)!==0){if(i!==null)for(var a=0;a<i.length;a++){var u=i[a];Pn=u,cv(u,n)}lv(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)uv(n),n=n.sibling}function uv(n){switch(n.tag){case 0:case 11:case 15:nl(n),n.flags&2048&&os(9,n,n.return);break;case 3:nl(n);break;case 12:nl(n);break;case 22:var i=n.stateNode;n.memoizedState!==null&&i._visibility&2&&(n.return===null||n.return.tag!==13)?(i._visibility&=-3,Uu(n)):nl(n);break;default:nl(n)}}function Uu(n){var i=n.deletions;if((n.flags&16)!==0){if(i!==null)for(var a=0;a<i.length;a++){var u=i[a];Pn=u,cv(u,n)}lv(n)}for(n=n.child;n!==null;){switch(i=n,i.tag){case 0:case 11:case 15:os(8,i,i.return),Uu(i);break;case 22:a=i.stateNode,a._visibility&2&&(a._visibility&=-3,Uu(i));break;default:Uu(i)}n=n.sibling}}function cv(n,i){for(;Pn!==null;){var a=Pn;switch(a.tag){case 0:case 11:case 15:os(8,a,i);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var u=a.memoizedState.cachePool.pool;u!=null&&u.refCount++}break;case 24:Ye(a.memoizedState.cache)}if(u=a.child,u!==null)u.return=a,Pn=u;else e:for(a=n;Pn!==null;){u=Pn;var f=u.sibling,h=u.return;if(ev(u),u===a){Pn=null;break e}if(f!==null){f.return=h,Pn=f;break e}Pn=h}}}function bh(n){var i=Dx(n);if(i!=null){if(typeof i.memoizedProps["data-testname"]!="string")throw Error(o(364));return i}if(n=$x(n),n===null)throw Error(o(362));return n.stateNode.current}function Sh(n,i){var a=n.tag;switch(i.$$typeof){case lc:if(n.type===i.value)return!0;break;case uc:e:{for(i=i.value,n=[n,0],a=0;a<n.length;){var u=n[a++],f=u.tag,h=n[a++],w=i[h];if(f!==5&&f!==26&&f!==27||!ol(u)){for(;w!=null&&Sh(u,w);)h++,w=i[h];if(h===i.length){i=!0;break e}else for(u=u.child;u!==null;)n.push(u,h),u=u.sibling}}i=!1}return i;case cc:if((a===5||a===26||a===27)&&Zx(n.stateNode,i.value))return!0;break;case dc:if((a===5||a===6||a===26||a===27)&&(n=jx(n),n!==null&&0<=n.indexOf(i.value)))return!0;break;case fc:if((a===5||a===26||a===27)&&(n=n.memoizedProps["data-testname"],typeof n=="string"&&n.toLowerCase()===i.value.toLowerCase()))return!0;break;default:throw Error(o(365))}return!1}function xh(n){switch(n.$$typeof){case lc:return"<"+(_(n.value)||"Unknown")+">";case uc:return":has("+(xh(n)||"")+")";case cc:return'[role="'+n.value+'"]';case dc:return'"'+n.value+'"';case fc:return'[data-testname="'+n.value+'"]';default:throw Error(o(365))}}function fv(n,i){var a=[];n=[n,0];for(var u=0;u<n.length;){var f=n[u++],h=f.tag,w=n[u++],O=i[w];if(h!==5&&h!==26&&h!==27||!ol(f)){for(;O!=null&&Sh(f,O);)w++,O=i[w];if(w===i.length)a.push(f);else for(f=f.child;f!==null;)n.push(f,w),f=f.sibling}}return a}function Mh(n,i){if(!sl)throw Error(o(363));n=bh(n),n=fv(n,i),i=[],n=Array.from(n);for(var a=0;a<n.length;){var u=n[a++],f=u.tag;if(f===5||f===26||f===27)ol(u)||i.push(u.stateNode);else for(u=u.child;u!==null;)n.push(u),u=u.sibling}return i}function bi(){return(_t&2)!==0&&St!==0?St&-St:je.T!==null?fe():Fx()}function dv(){if(Ai===0)if((St&536870912)===0||ht){var n=$u;$u<<=1,($u&3932160)===0&&($u=262144),Ai=n}else Ai=536870912;return n=Vn.current,n!==null&&(n.flags|=32),Ai}function Lo(n,i){if(i!=null){var a=n.stateNode,u=a.ref;u===null&&(u=a.ref=Xv(J(n.memoizedProps,a))),ta===null&&(ta=[]),ta.push(i.bind(null,u))}}function hi(n,i,a){(n===Ht&&(Ut===2||Ut===9)||n.cancelPendingCommit!==null)&&(Do(n,0),us(n,St,Ai,!1)),M(n,a),((_t&2)===0||n!==Ht)&&(n===Ht&&((_t&2)===0&&(to|=a),fn===4&&us(n,St,Ai,!1)),pe(n))}function hv(n,i,a){if((_t&6)!==0)throw Error(o(327));var u=!a&&(i&127)===0&&(i&n.expiredLanes)===0||A(n,i),f=u?lx(n,i):Th(n,i,!0),h=u;do{if(f===0){Ko&&!u&&us(n,i,0,!1);break}else{if(a=n.current.alternate,h&&!ox(a)){f=Th(n,i,!1),h=!1;continue}if(f===2){if(h=i,n.errorRecoveryDisabledLanes&h)var w=0;else w=n.pendingLanes&-536870913,w=w!==0?w:w&536870912?536870912:0;if(w!==0){i=w;e:{var O=n;f=gl;var ie=Bn&&O.current.memoizedState.isDehydrated;if(ie&&(Do(O,w).flags|=256),w=Th(O,w,!1),w!==2&&w!==6){if(hp&&!ie){O.errorRecoveryDisabledLanes|=h,to|=h,f=4;break e}h=vi,vi=f,h!==null&&(vi===null?vi=h:vi.push.apply(vi,h))}f=w}if(h=!1,f!==2)continue}}if(f===1){Do(n,0),us(n,i,0,!0);break}e:{switch(u=n,h=f,h){case 0:case 1:throw Error(o(345));case 4:if((i&4194048)!==i&&(i&62914560)!==i)break;case 6:us(u,i,Ai,!gs);break e;case 2:vi=null;break;case 3:case 5:break;default:throw Error(o(329))}if((i&62914560)===i&&(f=hc+300-pi(),10<f)){if(us(u,i,Ai,!gs),g(u,0,!0)!==0)break e;xr=i,u.timeoutHandle=Nx(pv.bind(null,u,a,vi,pc,mp,i,Ai,to,Qo,gs,h,"Throttled",-0,0),f);break e}pv(u,a,vi,pc,mp,i,Ai,to,Qo,gs,h,null,-0,0)}}break}while(!0);pe(n)}function pv(n,i,a,u,f,h,w,O,ie,he,_e,Ne,Ue,mt){n.timeoutHandle=qs;var Et=i.subtreeFlags,_s=(h&335544064)===h;if(Ne=null,(_s||Et&8192||(Et&16785408)===16785408)&&(Ne=Hx(),Ti=null,av(i,h,Ne),_s&&Vx(Ne,n.containerInfo),Et=(h&62914560)===h?hc-pi():(h&4194048)===h?yy-pi():0,Et=Gx(Ne,Et),Et!==null)){xr=h,n.cancelPendingCommit=Et(Mv.bind(null,n,i,h,a,u,f,w,O,ie,he,_e,Ne,null,Ue,mt)),us(n,h,w,!he);return}Mv(n,i,h,a,u,f,w,O,ie,he,_e,Ne)}function ox(n){for(var i=n;;){var a=i.tag;if((a===0||a===11||a===15)&&i.flags&16384&&(a=i.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var u=0;u<a.length;u++){var f=a[u],h=f.getSnapshot;f=f.value;try{if(!wi(h(),f))return!1}catch{return!1}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function us(n,i,a,u){i=L(n,i),i&=~pp,i&=~to,n.suspendedLanes|=i,n.pingedLanes&=~i,u&&(n.warmLanes|=i),u=n.expirationTimes;for(var f=i;0<f;){var h=31-xi(f),w=1<<h;u[h]=-1,f&=~w}a!==0&&X(n,a,i)}function mv(){return(_t&6)===0?(de(0,!1),!1):!0}function wh(){if(bt!==null){if(Ut===0)var n=bt.return;else n=bt,Or=$s=null,Be(n),Yo=null,dl=0,n=bt;for(;n!==null;)O0(n.alternate,n),n=n.return;bt=null}}function Do(n,i){var a=n.timeoutHandle;return a!==qs&&(n.timeoutHandle=qs,Lx(a)),a=n.cancelPendingCommit,a!==null&&(n.cancelPendingCommit=null,a()),xr=0,wh(),Ht=n,bt=a=Dr(n.current,null),St=i,Ut=0,Ei=null,gs=!1,Ko=A(n,i),hp=!1,Qo=Ai=pp=to=vs=fn=0,vi=gl=null,mp=!1,Br=L(n,i),zs(),a}function gv(n,i){lt=null,je.H=sc,i===$o||i===ec?(i=Ct(),Ut=3):i===sp?(i=Ct(),Ut=4):Ut=i===up?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,Ei=i,bt===null&&(fn=1,Tu(n,ge(i,n.current)))}function vv(){var n=Vn.current;return n===null?!0:(St&4194048)===St?oi===null:(St&62914560)===St||(St&536870912)!==0?n===oi:!1}function yv(){var n=je.H;return je.H=sc,n===null?sc:n}function _v(){var n=je.A;return je.A=EM,n}function Ou(){fn=4,gs||(St&4194048)!==St&&Vn.current!==null||(Ko=!0),(vs&134217727)===0&&(to&134217727)===0||Ht===null||us(Ht,St,Ai,!1)}function Th(n,i,a){var u=_t;_t|=2;var f=yv(),h=_v();(Ht!==n||St!==i)&&(pc=null,Do(n,i)),i=!1;var w=fn;e:do try{if(Ut!==0&&bt!==null){var O=bt,ie=Ei;switch(Ut){case 8:wh(),w=6;break e;case 3:case 2:case 9:case 6:Vn.current===null&&(i=!0);var he=Ut;if(Ut=0,Ei=null,ko(n,O,ie,he),a&&Ko){w=0;break e}break;default:he=Ut,Ut=0,Ei=null,ko(n,O,ie,he)}}ax(),w=fn;break}catch(_e){gv(n,_e)}while(!0);return i&&n.shellSuspendCounter++,Or=$s=null,_t=u,je.H=f,je.A=h,bt===null&&(Ht=null,St=0,zs()),w}function ax(){for(;bt!==null;)bv(bt)}function lx(n,i){var a=_t;_t|=2;var u=yv(),f=_v();Ht!==n||St!==i?(pc=null,vl=pi()+500,Do(n,i)):Ko=A(n,i);e:do try{if(Ut!==0&&bt!==null){i=bt;var h=Ei;t:switch(Ut){case 1:Ut=0,Ei=null,ko(n,i,h,1);break;case 2:case 9:if(Xe(h)){Ut=0,Ei=null,Sv(i);break}i=function(){Ut!==2&&Ut!==9||Ht!==n||(Ut=7),pe(n)},h.then(i,i);break e;case 3:Ut=7;break e;case 4:Ut=5;break e;case 7:Xe(h)?(Ut=0,Ei=null,Sv(i)):(Ut=0,Ei=null,ko(n,i,h,7));break;case 5:var w=null;switch(bt.tag){case 26:w=bt.memoizedState;case 5:case 27:var O=bt,ie=O.type,he=O.pendingProps;if(w?sy(w):Hv(O.stateNode,ie,he)){Ut=0,Ei=null;var _e=O.sibling;if(_e!==null)bt=_e;else{var Ne=O.return;Ne!==null?(bt=Ne,zu(Ne)):bt=null}break t}}Ut=0,Ei=null,ko(n,i,h,5);break;case 6:Ut=0,Ei=null,ko(n,i,h,6);break;case 8:wh(),fn=6;break e;default:throw Error(o(462))}}ux();break}catch(Ue){gv(n,Ue)}while(!0);return Or=$s=null,je.H=u,je.A=f,_t=a,bt!==null?0:(Ht=null,St=0,zs(),fn)}function ux(){for(;bt!==null&&!hM();)bv(bt)}function bv(n){var i=L0(n.alternate,n,Br);n.memoizedProps=n.pendingProps,i===null?zu(n):bt=i}function Sv(n){var i=n,a=i.alternate;switch(i.tag){case 15:case 0:i=E0(a,i,i.pendingProps,i.type,void 0,St);break;case 11:i=E0(a,i,i.pendingProps,i.type.render,i.ref,St);break;case 5:Be(i);var u=i;Bn&&u===Cn&&(ht?(Gt(u),u.tag===5&&u.stateNode!=null&&(jt=u.stateNode)):(Gt(u),ht=!0));default:O0(a,i),i=bt=Av(i,Br),i=L0(a,i,Br)}n.memoizedProps=n.pendingProps,i===null?zu(n):bt=i}function ko(n,i,a,u){Or=$s=null,Be(i),Yo=null,dl=0;var f=i.return;try{if(KS(n,f,i,a,St)){fn=1,Tu(n,ge(a,n.current)),bt=null;return}}catch(h){if(f!==null)throw bt=f,h;fn=1,Tu(n,ge(a,n.current)),bt=null;return}i.flags&32768?(ht||u===1?n=!0:Ko||(St&536870912)!==0?n=!1:(gs=n=!0,(u===2||u===9||u===3||u===6)&&(u=Vn.current,u!==null&&u.tag===13&&(u.flags|=16384))),xv(i,n)):zu(i)}function zu(n){var i=n;do{if((i.flags&32768)!==0){xv(i,gs);return}n=i.return;var a=nx(i.alternate,i,Br);if(a!==null){bt=a;return}if(i=i.sibling,i!==null){bt=i;return}bt=i=n}while(i!==null);fn===0&&(fn=5)}function xv(n,i){do{var a=ix(n.alternate,n);if(a!==null){a.flags&=32767,bt=a;return}if(a=n.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!i&&(n=n.sibling,n!==null)){bt=n;return}bt=n=a}while(n!==null);fn=6,bt=null}function Mv(n,i,a,u,f,h,w,O,ie,he,_e,Ne){n.cancelPendingCommit=null;do il();while(rn!==0);if((_t&6)!==0)throw Error(o(327));if(i!==null){if(i===n.current)throw Error(o(177));n===Ht&&(bt=Ht=null,St=0),no=i,ir=n,xr=a,vp=f,_y=u,cx(n,i,a,w,O,ie,Ne)}}function cx(n,i,a,u,f,h,w){var O=i.lanes|i.childLanes;if(gp=O,O|=op,P(n,a,O,u,f,h),ta=null,(a&335544064)===a?(na=T(n),u=10262):(na=null,u=10256),(i.subtreeFlags&u)!==0||(i.flags&u)!==0?(n.callbackNode=null,n.callbackPriority=0,gx(Kh,function(){return Rh(),null})):(n.callbackNode=null,n.callbackPriority=0),oc=!1,u=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||u){u=je.T,je.T=null,f=Fr(),An(2),h=_t,_t|=4;try{rx(n,i,a)}finally{_t=h,An(f),je.T=u}}rn=1,oc?ea=_1(w,n.containerInfo,na,Eh,Ah,dx,Ch,Rh,fx,null,null):(Eh(),Ah(),Ch())}function fx(n){if(rn!==0){var i=ir.onRecoverableError;i(n,{componentStack:null})}}function dx(){rn===3&&(rn=0,sv(no,ir),rn=4)}function Eh(){if(rn===1){rn=0;var n=ir,i=no,a=xr,u=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||u){u=je.T,je.T=null;var f=Fr();An(2);var h=_t;_t|=4;try{pl=ac=!1,iv(i,n,a),Px(n.containerInfo)}finally{_t=h,An(f),je.T=u}}n.current=i,rn=2}}function Ah(){if(rn===2){rn=0;var n=ir,i=no,a=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||a){a=je.T,je.T=null;var u=Fr();An(2);var f=_t;_t|=4;try{K0(n,i.alternate,i)}finally{_t=f,An(u),je.T=a}}rn=3}}function Ch(){if(rn===4||rn===3){rn=0;var n=ea;ea=null,pM();var i=ir,a=no,u=xr,f=_y,h=(u&335544064)===u?10262:10256;if((a.subtreeFlags&h)!==0||(a.flags&h)!==0?rn=5:(rn=0,no=ir=null,wv(i,i.pendingLanes)),h=i.pendingLanes,h===0&&(ys=null),q(u),a=a.stateNode,Mi&&typeof Mi.onCommitFiberRoot=="function")try{Mi.onCommitFiberRoot(al,a,void 0,(a.current.flags&128)===128)}catch{}if(f!==null){a=je.T,h=Fr(),An(2),je.T=null;try{for(var w=i.onRecoverableError,O=0;O<f.length;O++){var ie=f[O];w(ie.value,{componentStack:ie.stack})}}finally{je.T=a,An(h)}}if(f=ta,w=na,na=null,f!==null&&(ta=null,w===null&&(w=[]),n!==null))for(ie=0;ie<f.length;ie++)a=(0,f[ie])(w),a!==void 0&&S1(n,a);(xr&3)!==0&&il(),pe(i),h=i.pendingLanes,(u&261930)!==0&&(h&42)!==0?i===mc?yl++:(yl=0,mc=i):(yl=0,mc=null),Bn&&Q1(),de(0,!1)}}function wv(n,i){(n.pooledCacheLanes&=i)===0&&(i=n.pooledCache,i!=null&&(n.pooledCache=null,Ye(i)))}function il(){return ea!==null&&(b1(ea),ea=null),Eh(),Ah(),Ch(),Rh()}function Rh(){if(rn!==5)return!1;var n=ir,i=gp;gp=0;var a=q(xr),u=32>a?32:a;a=je.T;var f=Fr();try{An(u),je.T=null,u=vp,vp=null;var h=ir,w=xr;if(rn=0,no=ir=null,xr=0,(_t&6)!==0)throw Error(o(331));var O=_t;if(_t|=4,uv(h.current),ov(h,h.current,w,u),_t=O,de(0,!1),Mi&&typeof Mi.onPostCommitFiberRoot=="function")try{Mi.onPostCommitFiberRoot(al,h)}catch{}return!0}finally{An(f),je.T=a,wv(n,i)}}function Tv(n,i,a){i=ge(a,i),i=qd(n.stateNode,i,2),n=di(n,i,2),n!==null&&(M(n,2),pe(n))}function Rt(n,i,a){if(n.tag===3)Tv(n,n,a);else for(;i!==null;){if(i.tag===3){Tv(i,n,a);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(ys===null||!ys.has(u))){n=ge(a,n),a=y0(2),u=di(i,a,2),u!==null&&(_0(a,u,i,n),M(u,2),pe(u));break}}i=i.return}}function Ph(n,i,a){var u=n.pingCache;if(u===null){u=n.pingCache=new AM;var f=new Set;u.set(i,f)}else f=u.get(i),f===void 0&&(f=new Set,u.set(i,f));f.has(a)||(hp=!0,f.add(a),n=hx.bind(null,n,i,a),i.then(n,n))}function hx(n,i,a){var u=n.pingCache;u!==null&&u.delete(i),n.pingedLanes|=n.suspendedLanes&a,n.warmLanes&=~a,Ht===n&&(St&a)===a&&((fn===4||fn===3&&(St&62914560)===St&&300>pi()-hc)&&(_t&2)===0?Do(n,0):pp|=a,Qo===St&&(Qo=0)),pe(n)}function Ev(n,i){i===0&&(i=D()),n=Ki(n,i),n!==null&&(M(n,i),pe(n))}function px(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Ev(n,a)}function mx(n,i){var a=0;switch(n.tag){case 31:case 13:var u=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:u=n.stateNode;break;case 22:u=n.stateNode._retryCache;break;default:throw Error(o(314))}u!==null&&u.delete(i),Ev(n,a)}function gx(n,i){return ju(n,i)}function vx(n,i,a,u){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ih(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Dr(n,i){var a=n.alternate;return a===null?(a=t(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&1206910976,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a.refCleanup=n.refCleanup,a}function Av(n,i){n.flags&=1206910978;var a=n.alternate;return a===null?(n.childLanes=0,n.lanes=i,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=a.childLanes,n.lanes=a.lanes,n.child=a.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=a.memoizedProps,n.memoizedState=a.memoizedState,n.updateQueue=a.updateQueue,n.type=a.type,i=a.dependencies,n.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),n}function Bu(n,i,a,u,f,h){var w=0;if(u=n,typeof u=="function")Ih(u)&&(w=1);else if(typeof u=="string")w=Oi&&tn?ey(n,a,Hn.current)?26:ly(n)?27:5:Oi?ey(n,a,Hn.current)?26:5:tn&&ly(n)?27:5;else e:switch(u){case Hh:return n=t(31,a,i,f),n.elementType=Hh,n.lanes=h,n;case Uo:return Xs(a.children,f,h,i);case Dv:w=8,f|=24;break;case Fh:return n=t(12,a,i,f|2),n.elementType=Fh,n.lanes=h,n;case Oh:return n=t(13,a,i,f),n.elementType=Oh,n.lanes=h,n;case zh:return n=t(19,a,i,f),n.elementType=zh,n.lanes=h,n;case Sx:case Vh:return n=f|32,n=t(30,a,i,n),n.elementType=Vh,n.lanes=h,n.stateNode={autoName:null,paired:null,clones:null,ref:null},n;default:if(typeof u=="object"&&u!==null)switch(u.$$typeof){case kr:w=10;break e;case kv:w=9;break e;case Uh:w=11;break e;case Bh:w=14;break e;case cs:w=16,u=null;break e}w=29,a=Error(o(130,n===null?"null":typeof n,"")),u=null}return i=t(w,a,i,f),i.elementType=n,i.type=u,i.lanes=h,i}function Xs(n,i,a,u){return n=t(7,n,u,i),n.lanes=a,n}function Nh(n,i,a){return n=t(6,n,null,i),n.lanes=a,n}function Cv(n){var i=t(18,null,null,0);return i.stateNode=n,i}function Lh(n,i,a){return i=t(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function yx(n,i,a,u,f,h,w,O,ie){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=qs,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=N(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=N(0),this.hiddenUpdates=N(null),this.identifierPrefix=u,this.onUncaughtError=f,this.onCaughtError=h,this.onRecoverableError=w,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=ie,this.transitionTypes=null,this.incompleteTransitions=new Map}function Rv(n,i,a,u,f,h,w,O,ie,he,_e,Ne){return n=new yx(n,i,a,w,ie,he,_e,Ne,O),i=1,h===!0&&(i|=24),h=t(3,null,null,i),n.current=h,h.stateNode=n,i=qe(),i.refCount++,n.pooledCache=i,i.refCount++,h.memoizedState={element:u,isDehydrated:a,cache:i},rs(h),n}function Pv(n){return n?(n=Ho,n):Ho}function Iv(n){var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(o(188)):(n=Object.keys(n).join(","),Error(o(268,n)));return n=d(i),n=n!==null?p(n):null,n===null?null:rl(n.stateNode)}function Nv(n,i,a,u,f,h){f=Pv(f),u.context===null?u.context=f:u.pendingContext=f,u=Qi(i),u.payload={element:a},h=h===void 0?null:h,h!==null&&(u.callback=h),a=di(n,u,i),a!==null&&(hi(a,n,i),Vs(a,n,i))}function Lv(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Dh(n,i){Lv(n,i),(n=n.alternate)&&Lv(n,i)}var yt={},_x=mS.default,Si=qn.default,kh=Object.assign,bx=Symbol.for("react.element"),Hu=Symbol.for("react.transitional.element"),Fo=Symbol.for("react.portal"),Uo=Symbol.for("react.fragment"),Dv=Symbol.for("react.strict_mode"),Fh=Symbol.for("react.profiler"),kv=Symbol.for("react.consumer"),kr=Symbol.for("react.context"),Uh=Symbol.for("react.forward_ref"),Oh=Symbol.for("react.suspense"),zh=Symbol.for("react.suspense_list"),Bh=Symbol.for("react.memo"),cs=Symbol.for("react.lazy"),Hh=Symbol.for("react.activity"),Sx=Symbol.for("react.legacy_hidden"),xx=Symbol.for("react.memo_cache_sentinel"),Vh=Symbol.for("react.view_transition"),Mx=Symbol.for("react.recoverable"),Fv=Symbol.iterator,Uv=Symbol.for("react.optimistic_key"),wx=Symbol.for("react.client.reference"),Vu=Array.isArray,je=_x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Tx=e.rendererVersion,Ex=e.rendererPackageName,Ov=e.extraDevToolsConfig,rl=e.getPublicInstance,Ax=e.getRootHostContext,Cx=e.getChildHostContext,Rx=e.prepareForCommit,Px=e.resetAfterCommit,Ix=e.createInstance;e.cloneMutableInstance;var Gh=e.appendInitialChild,zv=e.finalizeInitialChildren,Gu=e.shouldSetTextContent,Bv=e.createTextInstance;e.cloneMutableTextInstance;var Nx=e.scheduleTimeout,Lx=e.cancelTimeout,qs=e.noTimeout,mr=e.isPrimaryRenderer;e.warnsIfNotActing;var en=e.supportsMutation,gr=e.supportsPersistence,Bn=e.supportsHydration,Dx=e.getInstanceFromNode;e.beforeActiveInstanceBlur;var kx=e.preparePortalMount;e.prepareScopeUpdate,e.getInstanceFromScope;var An=e.setCurrentUpdatePriority,Fr=e.getCurrentUpdatePriority,Fx=e.resolveUpdatePriority;e.trackSchedulerEvent,e.resolveEventType,e.resolveEventTimeStamp;var Ux=e.shouldAttemptEagerTransition,Ox=e.detachDeletedInstance;e.requestPostPaintCallback;var zx=e.maySuspendCommit,Bx=e.maySuspendCommitOnUpdate,Wh=e.maySuspendCommitInSyncRender,Hv=e.preloadInstance,Hx=e.startSuspendingCommit,Vv=e.suspendInstance,Vx=e.suspendOnActiveViewTransition,Gx=e.waitForCommitToBeReady;e.getSuspendedCommitReason;var Oo=e.NotPendingTransition,Ur=e.HostTransitionContext,Wx=e.resetFormInstance;e.bindToConsole;var Xx=e.supportsMicrotasks,qx=e.scheduleMicrotask,sl=e.supportsTestSelectors,$x=e.findFiberRoot,Yx=e.getBoundingRect,jx=e.getTextContent,ol=e.isHiddenSubtree,Zx=e.matchAccessibilityRole,Jx=e.setFocusIfFocusable,Kx=e.setupIntersectionObserver,Qx=e.appendChild,e1=e.appendChildToContainer,t1=e.commitTextUpdate,n1=e.commitMount,i1=e.commitUpdate,r1=e.insertBefore,s1=e.insertInContainerBefore,o1=e.removeChild,a1=e.removeChildFromContainer,Gv=e.resetTextContent,l1=e.hideInstance,u1=e.hideTextInstance,c1=e.unhideInstance,f1=e.unhideTextInstance,Wv=e.applyViewTransitionName,d1=e.restoreViewTransitionName,h1=e.cancelViewTransitionName,p1=e.cancelRootViewTransitionName,m1=e.restoreRootViewTransitionName;e.cloneRootViewTransitionContainer,e.removeRootViewTransitionClone;var Xh=e.measureInstance,g1=e.measureClonedInstance,Wu=e.wasInstanceInViewport,v1=e.hasInstanceChanged,y1=e.hasInstanceAffectedParent,_1=e.startViewTransition;e.startGestureTransition;var b1=e.stopViewTransition,S1=e.addViewTransitionFinishedListener;e.getCurrentGestureOffset;var Xv=e.createViewTransitionInstance,x1=e.clearContainer,M1=e.createFragmentInstance,w1=e.updateFragmentInstanceFiber,qv=e.commitNewChildToFragmentInstance,T1=e.deleteChildFromFragmentInstance,E1=e.cloneInstance,$v=e.createContainerChildSet,Yv=e.appendChildToContainerChildSet,A1=e.finalizeContainerChildren,jv=e.replaceContainerChildren,Zv=e.cloneHiddenInstance,Jv=e.cloneHiddenTextInstance,qh=e.isSuspenseInstancePending,$h=e.isSuspenseInstanceFallback,C1=e.getSuspenseInstanceFallbackErrorDetails,R1=e.registerSuspenseInstanceRetry,P1=e.canHydrateFormStateMarker,I1=e.isFormStateMarkerMatching,Kv=e.getNextHydratableSibling,N1=e.getNextHydratableSiblingAfterSingleton,L1=e.getFirstHydratableChild,D1=e.getFirstHydratableChildWithinContainer,k1=e.getFirstHydratableChildWithinActivityInstance,F1=e.getFirstHydratableChildWithinSuspenseInstance,U1=e.getFirstHydratableChildWithinSingleton,O1=e.canHydrateInstance,z1=e.canHydrateTextInstance,B1=e.canHydrateActivityInstance,H1=e.canHydrateSuspenseInstance,V1=e.hydrateInstance,G1=e.hydrateTextInstance,W1=e.hydrateActivityInstance,X1=e.hydrateSuspenseInstance,q1=e.getNextHydratableInstanceAfterActivityInstance,$1=e.getNextHydratableInstanceAfterSuspenseInstance,Y1=e.commitHydratedInstance,j1=e.commitHydratedContainer,Z1=e.commitHydratedActivityInstance,J1=e.commitHydratedSuspenseInstance,K1=e.finalizeHydratedChildren,Q1=e.flushHydrationEvents;e.clearActivityBoundary;var eM=e.clearSuspenseBoundary;e.clearActivityBoundaryFromContainer;var tM=e.clearSuspenseBoundaryFromContainer,nM=e.hideDehydratedBoundary,iM=e.unhideDehydratedBoundary,Qv=e.shouldDeleteUnhydratedTailInstances;e.diffHydratedPropsForDevWarnings,e.diffHydratedTextForDevWarnings,e.describeHydratableInstanceForDevWarnings;var rM=e.validateHydratableInstance,sM=e.validateHydratableTextInstance,Oi=e.supportsResources,ey=e.isHostHoistableType,Xu=e.getHoistableRoot,ty=e.getResource,ny=e.acquireResource,iy=e.releaseResource,oM=e.hydrateHoistable,Yh=e.mountHoistable,jh=e.unmountHoistable,ry=e.createHoistableInstance,aM=e.prepareToCommitHoistables,lM=e.mayResourceSuspendCommit,sy=e.preloadResource,uM=e.suspendResource,tn=e.supportsSingletons,oy=e.resolveSingletonInstance,cM=e.acquireSingletonInstance,ay=e.releaseSingletonInstance,ly=e.isHostSingletonType,zo=e.isSingletonScope,Zh=[],Bo=-1,Ho={},xi=Math.clz32?Math.clz32:C,fM=Math.log,dM=Math.LN2,qu=256,$u=262144,Yu=4194304,ju=Si.unstable_scheduleCallback,Jh=Si.unstable_cancelCallback,hM=Si.unstable_shouldYield,pM=Si.unstable_requestPaint,pi=Si.unstable_now,uy=Si.unstable_ImmediatePriority,mM=Si.unstable_UserBlockingPriority,Kh=Si.unstable_NormalPriority,gM=Si.unstable_IdlePriority,vM=Si.log,yM=Si.unstable_setDisableYieldValue,al=null,Mi=null,_M=0,wi=typeof Object.is=="function"?Object.is:re,cy=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},bM=Object.prototype.hasOwnProperty,Qh,fy,ep=!1,dy=new WeakMap,Vo=[],Go=0,Zu=null,ll=0,zi=[],Bi=0,fs=null,vr=1,yr="",Hn=b(null),ul=b(null),ds=b(null),Ju=b(null),Cn=null,jt=null,ht=!1,hs=null,Hi=!1,tp=Error(o(519)),Ku=b(null),$s=null,Or=null,SM=typeof AbortController<"u"?AbortController:function(){var n=[],i=this.signal={aborted:!1,addEventListener:function(a,u){n.push(u)}};this.abort=function(){i.aborted=!0,n.forEach(function(a){return a()})}},xM=Si.unstable_scheduleCallback,MM=Si.unstable_NormalPriority,nn={$$typeof:kr,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0},cl=null,Wo=null,Xo=null,np=!1,Qu=!1,ip=!1,Ys=0,fl=null,rp=0,js=0,qo=null,hy=je.S;je.S=function(n,i){if(yy=pi(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&ae(n,i),cl!==null)for(var a=Wo;a!==null;)I(a,cl),a=a.next;if(a=n.types,a!=null){for(var u=Wo;u!==null;)I(u,a),u=u.next;if(js!==0){u=cl,u===null&&(u=cl=[]);for(var f=0;f<a.length;f++){var h=a[f];u.indexOf(h)===-1&&u.push(h)}}}hy!==null&&hy(n,i)};var Zs=b(null),$o=Error(o(460)),sp=Error(o(474)),ec=Error(o(542)),tc={then:function(){}},Js=null,Yo=null,dl=0,Ks=_u(!0),py=_u(!1),Vi=[],jo=0,op=0,ps=!1,ap=!1,ms=b(null),nc=b(0),Vn=b(null),oi=null,Gn=b(0),zr=0,lt=null,zt=null,yn=null,ic=!1,Zo=!1,Qs=!1,rc=0,hl=0,Jo=null,wM=0,sc={readContext:at,use:Nr,useCallback:Oe,useContext:Oe,useEffect:Oe,useImperativeHandle:Oe,useLayoutEffect:Oe,useInsertionEffect:Oe,useMemo:Oe,useReducer:Oe,useRef:Oe,useState:Oe,useDebugValue:Oe,useDeferredValue:Oe,useTransition:Oe,useSyncExternalStore:Oe,useId:Oe,useHostTransitionStatus:Oe,useFormState:Oe,useActionState:Oe,useOptimistic:Oe,useMemoCache:Oe,useCacheRefresh:Oe,useEffectEvent:Oe},my={readContext:at,use:Nr,useCallback:function(n,i){return Nt().memoizedState=[n,i===void 0?null:i],n},useContext:at,useEffect:Qg,useImperativeHandle:function(n,i,a){a=a!=null?a.concat([n]):null,xu(4194308,4,i0.bind(null,i,n),a)},useLayoutEffect:function(n,i){return xu(4194308,4,n,i)},useInsertionEffect:function(n,i){xu(4,2,n,i)},useMemo:function(n,i){var a=Nt();i=i===void 0?null:i;var u=n();if(Qs){z(!0);try{n()}finally{z(!1)}}return a.memoizedState=[u,i],u},useReducer:function(n,i,a){var u=Nt();if(a!==void 0){var f=a(i);if(Qs){z(!0);try{a(i)}finally{z(!1)}}}else f=i;return u.memoizedState=u.baseState=f,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:f},u.queue=n,n=n.dispatch=JS.bind(null,lt,n),[u.memoizedState,n]},useRef:function(n){var i=Nt();return n={current:n},i.memoizedState=n},useState:function(n){n=Od(n);var i=n.queue,a=d0.bind(null,lt,i);return i.dispatch=a,[n.memoizedState,a]},useDebugValue:Hd,useDeferredValue:function(n,i){var a=Nt();return Vd(a,n,i)},useTransition:function(){var n=Od(!1);return n=l0.bind(null,lt,n.queue,!0,!1),Nt().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,i,a){var u=lt,f=Nt();if(ht){if(a===void 0)throw Error(o(407));a=a()}else{if(a=i(),Ht===null)throw Error(o(349));(St&127)!==0||pn(u,i,a)}f.memoizedState=a;var h={value:a,getSnapshot:i};return f.queue=h,Qg(Ya.bind(null,u,h,n),[n]),u.flags|=2048,Co(9,{destroy:void 0},Fi.bind(null,u,h,a,i),null),a},useId:function(){var n=Nt(),i=Ht.identifierPrefix;if(ht){var a=yr,u=vr;a=(u&~(1<<32-xi(u)-1)).toString(32)+a,i="_"+i+"R_"+a,a=rc++,0<a&&(i+="H"+a.toString(32)),i+="_"}else a=wM++,i="_"+i+"r_"+a.toString(32)+"_";return n.memoizedState=i},useHostTransitionStatus:Gd,useFormState:Yg,useActionState:Yg,useOptimistic:function(n){var i=Nt();i.memoizedState=i.baseState=n;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=a,i=Wd.bind(null,lt,!0,a),a.dispatch=i,[n,i]},useMemoCache:ki,useCacheRefresh:function(){return Nt().memoizedState=ZS.bind(null,lt)},useEffectEvent:function(n){var i=Nt(),a={impl:n};return i.memoizedState=a,function(){if((_t&2)!==0)throw Error(o(440));return a.impl.apply(void 0,arguments)}}},gy={readContext:at,use:Nr,useCallback:s0,useContext:at,useEffect:Bd,useImperativeHandle:r0,useInsertionEffect:t0,useLayoutEffect:n0,useMemo:o0,useReducer:pt,useRef:Kg,useState:function(){return pt(Un)},useDebugValue:Hd,useDeferredValue:function(n,i){var a=$e();return a0(a,zt.memoizedState,n,i)},useTransition:function(){var n=pt(Un)[0],i=$e().memoizedState;return[typeof n=="boolean"?n:cn(n),i]},useSyncExternalStore:Xt,useId:c0,useHostTransitionStatus:Gd,useFormState:jg,useActionState:jg,useOptimistic:function(n,i){var a=$e();return Vg(a,zt,n,i)},useMemoCache:ki,useCacheRefresh:f0,useEffectEvent:e0},TM={readContext:at,use:Nr,useCallback:s0,useContext:at,useEffect:Bd,useImperativeHandle:r0,useInsertionEffect:t0,useLayoutEffect:n0,useMemo:o0,useReducer:si,useRef:Kg,useState:function(){return si(Un)},useDebugValue:Hd,useDeferredValue:function(n,i){var a=$e();return zt===null?Vd(a,n,i):a0(a,zt.memoizedState,n,i)},useTransition:function(){var n=si(Un)[0],i=$e().memoizedState;return[typeof n=="boolean"?n:cn(n),i]},useSyncExternalStore:Xt,useId:c0,useHostTransitionStatus:Gd,useFormState:Jg,useActionState:Jg,useOptimistic:function(n,i){var a=$e();return zt!==null?Vg(a,zt,n,i):(a.baseState=n,[n,a.queue.dispatch])},useMemoCache:ki,useCacheRefresh:f0,useEffectEvent:e0},lp={enqueueSetState:function(n,i,a){n=n._reactInternals;var u=bi(),f=Qi(u);f.payload=i,a!=null&&(f.callback=a),i=di(n,f,u),i!==null&&(hi(i,n,u),Vs(i,n,u))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var u=bi(),f=Qi(u);f.tag=1,f.payload=i,a!=null&&(f.callback=a),i=di(n,f,u),i!==null&&(hi(i,n,u),Vs(i,n,u))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=bi(),u=Qi(a);u.tag=2,i!=null&&(u.callback=i),i=di(n,u,a),i!==null&&(hi(i,n,a),Vs(i,n,a))}},up=Error(o(461)),_n=!1,cp={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},Jn=!1,oc=!1,Ti=null,_r=null,mi=0,Rn=!1,kt=!1,br=!1,fp=!1,vy=typeof WeakSet=="function"?WeakSet:Set,Pn=null,Sr=!1,pl=!1,ac=!1,dp=!1,bn=null,gi=!1,nr=null,eo=8192,EM={getCacheForType:function(n){var i=at(nn),a=i.data.get(n);return a===void 0&&(a=n(),i.data.set(n,a)),a},cacheSignal:function(){return at(nn).controller.signal}},lc=0,uc=1,cc=2,fc=3,dc=4;if(typeof Symbol=="function"&&Symbol.for){var ml=Symbol.for;lc=ml("selector.component"),uc=ml("selector.has_pseudo_class"),cc=ml("selector.role"),fc=ml("selector.test_id"),dc=ml("selector.text")}var AM=typeof WeakMap=="function"?WeakMap:Map,_t=0,Ht=null,bt=null,St=0,Ut=0,Ei=null,gs=!1,Ko=!1,hp=!1,Br=0,fn=0,vs=0,to=0,pp=0,Ai=0,Qo=0,gl=null,vi=null,mp=!1,hc=0,yy=0,vl=1/0,pc=null,ys=null,rn=0,ir=null,no=null,xr=0,gp=0,vp=null,_y=null,ea=null,ta=null,na=null,yl=0,mc=null;return yt.attemptContinuousHydration=function(n){if(n.tag===13||n.tag===31){var i=Ki(n,67108864);i!==null&&hi(i,n,67108864),Dh(n,67108864)}},yt.attemptHydrationAtCurrentPriority=function(n){if(n.tag===13||n.tag===31){var i=bi();i=k(i);var a=Ki(n,i);a!==null&&hi(a,n,i),Dh(n,i)}},yt.attemptSynchronousHydration=function(n){switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var i=S(n.pendingLanes);if(i!==0){for(n.pendingLanes|=2,n.entangledLanes|=2;i;){var a=1<<31-xi(i);n.entanglements[1]|=a,i&=~a}pe(n),(_t&6)===0&&(vl=pi()+500,de(0,!1))}}break;case 31:case 13:i=Ki(n,2),i!==null&&hi(i,n,2),mv(),Dh(n,2)}},yt.batchedUpdates=function(n,i){return n(i)},yt.createComponentSelector=function(n){return{$$typeof:lc,value:n}},yt.createContainer=function(n,i,a,u,f,h,w,O,ie,he){return Rv(n,i,!1,null,a,u,h,null,w,O,ie,he)},yt.createHasPseudoClassSelector=function(n){return{$$typeof:uc,value:n}},yt.createHydrationContainer=function(n,i,a,u,f,h,w,O,ie,he,_e,Ne,Ue,mt){var Et;return n=Rv(a,u,!0,n,f,h,O,mt,ie,he,_e,Ne),n.context=Pv(null),a=n.current,u=bi(),u=k(u),f=Qi(u),f.callback=(Et=i)!=null?Et:null,di(a,f,u),i=u,n.current.lanes=i,M(n,i),pe(n),n},yt.createPortal=function(n,i,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Fo,key:u==null?null:u===Uv?Uv:""+u,children:n,containerInfo:i,implementation:a}},yt.createRoleSelector=function(n){return{$$typeof:cc,value:n}},yt.createTestNameSelector=function(n){return{$$typeof:fc,value:n}},yt.createTextSelector=function(n){return{$$typeof:dc,value:n}},yt.defaultOnCaughtError=function(n){console.error(n)},yt.defaultOnRecoverableError=function(n){cy(n)},yt.defaultOnUncaughtError=function(n){cy(n)},yt.deferredUpdates=function(n){var i=je.T,a=Fr();try{return An(32),je.T=null,n()}finally{An(a),je.T=i}},yt.discreteUpdates=function(n,i,a,u,f){var h=je.T,w=Fr();try{return An(2),je.T=null,n(i,a,u,f)}finally{An(w),je.T=h,_t===0&&(vl=pi()+500)}},yt.findAllNodes=Mh,yt.findBoundingRects=function(n,i){if(!sl)throw Error(o(363));i=Mh(n,i),n=[];for(var a=0;a<i.length;a++)n.push(Yx(i[a]));for(i=n.length-1;0<i;i--){a=n[i];for(var u=a.x,f=u+a.width,h=a.y,w=h+a.height,O=i-1;0<=O;O--)if(i!==O){var ie=n[O],he=ie.x,_e=he+ie.width,Ne=ie.y,Ue=Ne+ie.height;if(u>=he&&h>=Ne&&f<=_e&&w<=Ue){n.splice(i,1);break}else if(u!==he||a.width!==ie.width||Ue<h||Ne>w){if(!(h!==Ne||a.height!==ie.height||_e<u||he>f)){he>u&&(ie.width+=he-u,ie.x=u),_e<f&&(ie.width=f-he),n.splice(i,1);break}}else{Ne>h&&(ie.height+=Ne-h,ie.y=h),Ue<w&&(ie.height=w-Ne),n.splice(i,1);break}}}return n},yt.findHostInstance=Iv,yt.findHostInstanceWithNoPortals=function(n){return n=d(n),n=n!==null?m(n):null,n===null?null:rl(n.stateNode)},yt.findHostInstanceWithWarning=function(n){return Iv(n)},yt.flushPassiveEffects=il,yt.flushSyncFromReconciler=function(n){var i=_t;_t|=1;var a=je.T,u=Fr();try{if(An(2),je.T=null,n)return n()}finally{An(u),je.T=a,_t=i,(_t&6)===0&&de(0,!1)}},yt.flushSyncWork=mv,yt.focusWithin=function(n,i){if(!sl)throw Error(o(363));for(n=bh(n),i=fv(n,i),i=Array.from(i),n=0;n<i.length;){var a=i[n++],u=a.tag;if(!ol(a)){if((u===5||u===26||u===27)&&Jx(a.stateNode))return!0;for(a=a.child;a!==null;)i.push(a),a=a.sibling}}return!1},yt.getFindAllNodesFailureDescription=function(n,i){if(!sl)throw Error(o(363));var a=0,u=[];n=[bh(n),0];for(var f=0;f<n.length;){var h=n[f++],w=h.tag,O=n[f++],ie=i[O];if((w!==5&&w!==26&&w!==27||!ol(h))&&(Sh(h,ie)&&(u.push(xh(ie)),O++,O>a&&(a=O)),O<i.length))for(h=h.child;h!==null;)n.push(h,O),h=h.sibling}if(a<i.length){for(n=[];a<i.length;a++)n.push(xh(i[a]));return\`findAllNodes was able to match part of the selector:
  \`+(u.join(" > ")+\`

No matching component was found for:
  \`)+n.join(" > ")}return null},yt.getPublicRootInstance=function(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 27:case 5:return rl(n.child.stateNode);default:return n.child.stateNode}},yt.injectIntoDevTools=function(){var n={bundleType:0,version:Tx,rendererPackageName:Ex,currentDispatcherRef:je,reconcilerVersion:"19.3.0"};if(Ov!==null&&(n.rendererConfig=Ov),typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u")n=!1;else{var i=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(i.isDisabled||!i.supportsFiber)n=!0;else{try{al=i.inject(n),Mi=i}catch{}n=!!i.checkDCE}}return n},yt.isAlreadyRendering=function(){return(_t&6)!==0},yt.observeVisibleRects=function(n,i,a,u){if(!sl)throw Error(o(363));n=Mh(n,i);var f=Kx(n,a,u).disconnect;return{disconnect:function(){f()}}},yt.shouldError=function(){return null},yt.shouldSuspend=function(){return!1},yt.startHostTransition=function(n,i,a,u){if(n.tag!==5)throw Error(o(476));var f=u0(n).queue;l0(n,f,i,Oo,a===null?s:function(){var h=u0(n);return h.next===null&&(h=n.alternate.memoizedState),ja(n,h.next.queue,{},bi()),a(u)})},yt.updateContainer=function(n,i,a,u){var f=i.current,h=bi();return Nv(f,h,n,i,a,u),h},yt.updateContainerSync=function(n,i,a,u){return Nv(i.current,2,n,i,a,u),2},yt},r.exports.default=r.exports,Object.defineProperty(r.exports,"__esModule",{value:!0})})(fg)),fg.exports}var xR={exports:{}};xR.exports;var fS;function MR(){return fS||(fS=1,uS.exports=SR()),uS.exports}var wR=MR(),TR=bR(wR),Ed={},ER=0,Id=r=>\`\${r[0].toUpperCase()}\${r.slice(1)}\`;function AR(r){return r in Ed}function wg(r){return Ed[r]}function Tg(r){if(typeof r=="function"){let e=\`\${ER++}\`;return Ed[e]=r,e}else Object.assign(Ed,r)}function CR(r){let e=TR(r);return e.injectIntoDevTools(),e}var SS=0,RR=/^three(?=[A-Z])/;function xS(r,e){let t=Id(r),s=wg(t);if(r!=="primitive"&&!s)throw new Error(\`R3F: \${t} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively\`);if(r==="primitive"&&!e.object)throw new Error("R3F: Primitives without 'object' are invalid!");if(e.args!==void 0&&!Array.isArray(e.args))throw new Error("R3F: The args prop must be an array!")}function PR(r,e,t){var s;return r=AR(Id(r))?r:r.replace(RR,""),xS(r,e),r==="primitive"&&(s=e.object)!=null&&s.__r3f&&delete e.object.__r3f,Md(e.object,t,r,e)}function IR(r){if(!r.isHidden){var e;r.props.attach&&(e=r.parent)!=null&&e.object?Td(r.parent,r):fi(r.object)&&(r.previousVisible=r.object.visible,r.object.visible=!1),r.isHidden=!0,hu(r)}}function MS(r){if(r.isHidden){var e;if(r.props.attach&&(e=r.parent)!=null&&e.object)wd(r.parent,r);else if(fi(r.object)){var t;r.object.visible=(t=r.previousVisible)!=null?t:!0}r.previousVisible=void 0,r.isHidden=!1,hu(r)}}function Eg(r,e,t){let s=e.root.getState();if(!(!r.parent&&r.object!==s.scene)){if(!e.object){var o,l;let c=wg(Id(e.type));e.object=(o=e.props.object)!=null?o:new c(...(l=e.props.args)!=null?l:[]),e.object.__r3f=e}if(Us(e.object,e.props),e.props.attach)wd(r,e);else if(fi(e.object)&&fi(r.object)){let c=r.object.children.indexOf(t?.object);if(t&&c!==-1){let d=r.object.children.indexOf(e.object);if(d!==-1){r.object.children.splice(d,1);let p=d<c?c-1:c;r.object.children.splice(p,0,e.object)}else e.object.parent=r.object,r.object.children.splice(c,0,e.object),e.object.dispatchEvent({type:"added"}),r.object.dispatchEvent({type:"childadded",child:e.object})}else r.object.add(e.object)}for(let c of e.children)Eg(e,c);hu(e)}}function ig(r,e){if(e){if(e.parent===r){let t=r.children.indexOf(e);t!==-1&&r.children.splice(t,1)}e.parent=r,r.children.push(e),Eg(r,e)}}function dS(r,e,t){if(!e||!t)return;if(e.parent===r){let o=r.children.indexOf(e);o!==-1&&r.children.splice(o,1)}e.parent=r;let s=r.children.indexOf(t);s!==-1?r.children.splice(s,0,e):r.children.push(e),Eg(r,e,t)}function wS(r){if(typeof r.dispose=="function"){let e=()=>{try{r.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT<"u"?e():(0,qn.unstable_scheduleCallback)(qn.unstable_IdlePriority,e)}}function dg(r,e,t){if(!e)return;let s=!!e.parent;e.parent=null;let o=r.children.indexOf(e);o!==-1&&r.children.splice(o,1),e.props.attach?Td(r,e):fi(e.object)&&fi(r.object)&&(r.object.remove(e.object),rR(gg(e),e.object));let l=e.props.dispose!==null&&t!==!1;for(let d=e.children.length-1;d>=0;d--){let p=e.children[d];dg(e,p,l)}if(e.children.length=0,delete e.object.__r3f,l&&e.type!=="primitive"&&e.object.type!=="Scene"&&wS(e.object),t===void 0&&s){var c;let d=(c=e.root)==null||c.getState==null?void 0:c.getState();d&&d.internal.frames===0&&d.invalidate()}}function NR(r,e){for(let t of[r,r.alternate])if(t!==null)if(typeof t.ref=="function"){t.refCleanup==null||t.refCleanup();let s=t.ref(e);typeof s=="function"&&(t.refCleanup=s)}else t.ref&&(t.ref.current=e)}var du=[];function LR(){if(du.length!==0)try{DR()}finally{du.length=0}}function DR(){for(let[t]of du){let s=t.parent;if(s){t.props.attach?Td(s,t):fi(t.object)&&fi(s.object)&&s.object.remove(t.object);for(let o of t.children)o.props.attach?Td(t,o):fi(o.object)&&fi(t.object)&&t.object.remove(o.object)}t.isHidden&&MS(t),t.object.__r3f&&delete t.object.__r3f,t.type!=="primitive"&&wS(t.object)}for(let[t,s,o]of du){t.props=s;let l=t.parent;if(l){var r,e;let c=wg(Id(t.type)),d=t.object;t.object=(r=t.props.object)!=null?r:new c(...(e=t.props.args)!=null?e:[]),t.object.__r3f=t,NR(o,t.object),iR(gg(t),d,t.object),Us(t.object,t.props),t.props.attach?wd(l,t):fi(t.object)&&fi(l.object)&&l.object.add(t.object);for(let p of t.children)p.props.attach?wd(t,p):fi(p.object)&&fi(t.object)&&t.object.add(p.object);hu(t)}}}var rg=()=>{},hS={},Sd=SS;function kR(r){switch(r){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return lS;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return aS;case"message":switch((0,qn.unstable_getCurrentPriorityLevel)()){case qn.unstable_ImmediatePriority:return lS;case qn.unstable_UserBlockingPriority:return aS;case qn.unstable_NormalPriority:case qn.unstable_LowPriority:return xd;case qn.unstable_IdlePriority:return pR;default:return xd}default:return xd}}function FR(r){typeof queueMicrotask=="function"?queueMicrotask(r):typeof Promise<"u"?Promise.resolve().then(r).catch(e=>{setTimeout(()=>{throw e})}):setTimeout(r)}var xo=CR({isPrimaryRenderer:!1,warnsIfNotActing:!1,supportsMutation:!0,supportsPersistence:!1,supportsHydration:!1,createInstance:PR,removeChild:dg,appendChild:ig,appendInitialChild:ig,insertBefore:dS,appendChildToContainer(r,e){let t=r.getState().scene.__r3f;!e||!t||ig(t,e)},removeChildFromContainer(r,e){let t=r.getState().scene.__r3f;!e||!t||dg(t,e)},insertInContainerBefore(r,e,t){let s=r.getState().scene.__r3f;!e||!t||!s||dS(s,e,t)},getRootHostContext:()=>hS,getChildHostContext:()=>hS,commitUpdate(r,e,t,s,o){var l,c,d;xS(e,s);let p=!1;if((r.type==="primitive"&&t.object!==s.object||((l=s.args)==null?void 0:l.length)!==((c=t.args)==null?void 0:c.length)||(d=s.args)!=null&&d.some((m,v)=>{var _;return m!==((_=t.args)==null?void 0:_[v])}))&&(p=!0),p)du.push([r,ug(s),o]);else{let m=JC(r,s),v=r.props.attach;r.props=ug(s),v!==void 0?r.props.attach=v:delete r.props.attach,Object.keys(m).length&&Us(r.object,m)}},finalizeInitialChildren:()=>!1,commitMount(){},getPublicInstance:r=>r?.object,prepareForCommit:()=>null,preparePortalMount:r=>Md(r.getState().scene,r,"",{}),resetAfterCommit:LR,shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance:IR,unhideInstance:MS,createTextInstance:rg,hideTextInstance:rg,unhideTextInstance:rg,supportsMicrotasks:!0,scheduleMicrotask:FR,scheduleTimeout:typeof setTimeout=="function"?setTimeout:void 0,cancelTimeout:typeof clearTimeout=="function"?clearTimeout:void 0,noTimeout:-1,getInstanceFromNode:()=>null,beforeActiveInstanceBlur(){},afterActiveInstanceBlur(){},detachDeletedInstance(){},prepareScopeUpdate(){},getInstanceFromScope:()=>null,shouldAttemptEagerTransition:()=>!1,trackSchedulerEvent:()=>{},resolveEventType:()=>null,resolveEventTimeStamp:()=>-1.1,requestPostPaintCallback(){},maySuspendCommit:()=>!1,preloadInstance:()=>!0,suspendInstance(){},waitForCommitToBeReady:()=>null,NotPendingTransition:null,HostTransitionContext:Jt.createContext(null),setCurrentUpdatePriority(r){Sd=r},getCurrentUpdatePriority(){return Sd},resolveUpdatePriority(){var r;if(Sd!==SS)return Sd;let e=typeof window<"u"?(r=window.event)==null?void 0:r.type:void 0;return e===void 0?xd:kR(e)},resetFormInstance(){},rendererPackageName:"@react-three/fiber",rendererVersion:_R.version,applyViewTransitionName(r,e,t){},restoreViewTransitionName(r,e){},cancelViewTransitionName(r,e,t){},cancelRootViewTransitionName(r){},restoreRootViewTransitionName(r){},InstanceMeasurement:null,measureInstance:r=>null,wasInstanceInViewport:r=>!0,hasInstanceChanged:(r,e)=>!1,hasInstanceAffectedParent:(r,e)=>!1,suspendOnActiveViewTransition(r,e){},startViewTransition(r,e,t,s,o,l,c,d,p,m,v){return s(),o(),v?.(),c(),null},startGestureTransition(r,e,t,s,o,l,c,d,p,m){return c(),d(),m?.(),null},stopViewTransition(r){},addViewTransitionFinishedListener(r,e){e()},createViewTransitionInstance:r=>null,getCurrentGestureOffset(r){throw new Error("startGestureTransition is not yet supported in react-three-fiber.")},cloneMutableInstance(r,e){return r},cloneMutableTextInstance(r){return r},cloneRootViewTransitionContainer(r){throw new Error("Not implemented.")},removeRootViewTransitionClone(r,e){throw new Error("Not implemented.")},createFragmentInstance:r=>null,updateFragmentInstanceFiber(r,e){},commitNewChildToFragmentInstance(r,e){},deleteChildFromFragmentInstance(r,e){},measureClonedInstance:r=>null,maySuspendCommitOnUpdate:(r,e,t)=>!1,maySuspendCommitInSyncRender:(r,e)=>!1,startSuspendingCommit:()=>null,getSuspendedCommitReason:(r,e)=>null});var ns=new Map;function Ad(r,e){let t=r.state;switch(e.type){case"use":return t.status==="disposed"?!1:(r.state={status:"open"},!0);case"unmount":return t.status==="disposed"?!1:(r.state={status:"closing",token:e.token},!0);case"dispose":return t.status!=="closing"||t.token!==e.token?!1:(r.state={status:"disposed"},!0)}}function Ag(r){let e=ns.get(r),t=e?.fiber,s=e?.store,o=typeof reportError=="function"?reportError:console.error,l=s||fR(Nd,Cg),c=t||xo.createContainer(l,hR,null,!1,null,"",o,o,o,null),d=e||{fiber:c,store:l,state:{status:"open"},ready:sR(void 0),configuration:{},ownsRenderer:!1};e||ns.set(r,d);let p=!1;return{get ready(){return d.ready},configure(m={}){if(!Ad(d,{type:"use"}))return oR(new Error("R3F: Cannot configure a root after disposal has started."));let v=d.ready,{promise:_,resolve:b,reject:y}=aR();d.ready=_;let x=S=>{let g=l.getState();g.gl||(d.ownsRenderer=!_g(m.gl),g.set({gl:S})),vR(d,r,m),!d.unwatchDpr&&(m.dpr===void 0||Array.isArray(m.dpr))&&(d.unwatchDpr=yR(d)),b(this)},C=()=>{try{var S;let g=(S=l.getState().gl)!=null?S:lR(r,m.gl);yg(g)?Promise.resolve(g).then(x).catch(y):x(g)}catch(g){y(g)}};return v.status==="pending"?v.then(C,y):C(),_},render(m){if(!Ad(d,{type:"use"}))return l;if(!l.getState().gl&&d.ready.status==="fulfilled"&&this.configure(),d.ready.status==="rejected")throw d.ready.reason;let v=()=>{var _;if(d.state.status!=="open"||d.ready.status==="rejected")return;if(d.ready.status==="pending"){d.ready.then(v,o);return}let b=(_=d.configuration.previous)==null?void 0:_.onCreated,y=(0,Rd.jsx)(UR,{store:l,children:m,onCreated:b,rootElement:r});if(p){xo.updateContainer(y,c,null,iS);return}p=!0,xo.updateContainerSync(y,c,null,iS),xo.flushSyncWork()};return v(),l},unmount(){ns.get(r)===d&&TS(r)}}}function UR({store:r,children:e,onCreated:t,rootElement:s}){return mg(()=>{let o=r.getState();o.set(l=>({internal:{...l.internal,active:!0}})),t&&t(o),r.getState().events.connected||o.events.connect==null||o.events.connect(s)},[]),(0,Rd.jsx)(bg.Provider,{value:r,children:e})}function uu(r){try{return r()}catch(e){}}function TS(r,e){let t=ns.get(r),s=Symbol("unmount");if(!t||!Ad(t,{type:"unmount",token:s}))return;let o=()=>{var l;if(t.ready.status==="pending"){t.ready.then(o,o);return}if(!Ad(t,{type:"dispose",token:s}))return;ns.delete(r);let c=t.store.getState();c.internal.active=!1,uu(()=>t.unwatchDpr==null?void 0:t.unwatchDpr()),uu(()=>c.events.disconnect==null?void 0:c.events.disconnect()),(l=c.gl)!=null&&l.xr&&uu(()=>c.xr.disconnect()),c.scene&&uu(()=>yS(c.scene));let d=uu(()=>cR(c.gl,t.ownsRenderer));yg(d)?d.then(()=>e?.(r)):e?.(r)};xo.updateContainer(null,t.fiber,null,()=>{t.state.status!=="closing"||t.state.token!==s||xo.updateContainer(null,t.fiber,null,o)})}var OR=new Set,zR=new Set,BR=new Set;function sg(r,e){if(r.size)for(let{callback:t}of r.values())t(e)}function Ba(r,e){switch(r){case"before":return sg(OR,e);case"after":return sg(zR,e);case"tail":return sg(BR,e)}}var og,ag;function hg(r,e,t){let s=e.clock.getDelta();e.frameloop==="never"&&typeof r=="number"&&(s=r-e.clock.elapsedTime,e.clock.oldTime=e.clock.elapsedTime,e.clock.elapsedTime=r),og=e.internal.subscribers;for(let o=0;o<og.length;o++)ag=og[o],ag.ref.current(ag.store.getState(),s,t);return!e.internal.priority&&e.gl.render&&e.gl.render(e.scene,e.camera),e.internal.frames=Math.max(0,e.internal.frames-1),e.frameloop==="always"?1:e.internal.frames}var Cd=!1,pg=!1,lg,pS,za;function ES(r){pS=requestAnimationFrame(ES),Cd=!0,lg=0,Ba("before",r),pg=!0;for(let t of ns.values()){var e;za=t.store.getState(),za.internal.active&&(za.frameloop==="always"||za.internal.frames>0)&&!((e=za.gl.xr)!=null&&e.isPresenting)&&(lg+=hg(r,za))}if(pg=!1,Ba("after",r),lg===0)return Ba("tail",r),Cd=!1,cancelAnimationFrame(pS)}function Nd(r,e=1){var t;if(!r)return ns.forEach(s=>Nd(s.store.getState(),e));(t=r.gl.xr)!=null&&t.isPresenting||!r.internal.active||r.frameloop==="never"||(e>1?r.internal.frames=Math.min(60,r.internal.frames+e):pg?r.internal.frames=2:r.internal.frames=1,Cd||(Cd=!0,requestAnimationFrame(ES)))}function Cg(r,e=!0,t,s){if(e&&Ba("before",r),t)hg(r,t,s);else for(let o of ns.values())hg(r,o.store.getState());e&&Ba("after",r)}var Os=Gi(Ss());var AS=Gi(su());var SL=Gi(ng());var Mo=(r,e,t,s=t)=>\`M\${r-t} \${e}A\${t} \${s} 0 1 1 \${r+t} \${e}A\${t} \${s} 0 1 1 \${r-t} \${e}Z\`,HR=(r,e)=>Array.from({length:r},(t,s)=>Mo(...e(s/(r-1)),7)),Rg=[[{coat:0,fat:13,d:["M112 250L132 520"]},{coat:1,fat:18,d:["M66 92C52 150 58 214 92 262C130 300 190 300 232 330C300 380 350 470 440 504C510 528 610 530 634 508C642 494 618 474 580 452C520 418 486 372 446 336C350 340 200 270 126 84C112 60 74 64 66 92Z"]},{coat:0,fat:16,on:!0,puff:.3,d:["M500 396C524 418 550 436 580 452C618 474 642 494 634 508C610 530 510 528 462 512C450 470 464 424 500 396Z"]},{coat:0,fat:8,on:!0,d:["M430 372L372 336L372 408ZM430 372L488 336L488 408Z",Mo(430,372,10)]}],[{coat:2,fat:12,d:["M20 470L590 130","M590 130L520 132M590 130L558 192","M20 470L14 408M20 470L78 494M62 445L56 383M62 445L120 469"]},{coat:0,fat:20,d:["M300 530C130 410 60 310 70 210C82 100 230 70 300 190C370 70 518 100 530 210C540 310 470 410 300 530Z"]}],[{coat:1,fat:12,cell:2,d:HR(15,r=>[300-118*Math.cos(Math.PI*r),262-178*Math.sin(Math.PI*r)])},{coat:0,fat:20,puff:.8,quilt:92,cell:3,d:["M96 258L504 258C530 340 546 430 540 508C536 540 64 540 60 508C54 430 70 340 96 258Z"]},{coat:0,fat:14,on:!0,puff:.4,d:["M96 252L504 252C512 330 410 392 300 396C190 392 88 330 96 252Z"]},{coat:2,fat:12,on:!0,d:[Mo(300,396,26)]}],[{coat:0,fat:11,d:["M116 284L40 176M194 246L136 96M300 236L300 62M406 246L464 96M484 284L560 176"]},{coat:1,fat:18,puff:.7,d:["M40 330C130 180 470 180 560 330C470 480 130 480 40 330Z"]},{coat:2,fat:10,on:!0,puff:.45,d:[Mo(300,326,92)]},{coat:0,fat:8,on:!0,puff:.5,d:[Mo(300,326,46)]}],[{coat:2,fat:14,puff:.8,d:["M246 330L246 130C250 84 326 30 352 52C358 60 354 200 354 330Z"]},{coat:1,fat:14,d:["M214 290L386 290L386 400L214 400Z"]},{coat:0,fat:16,d:["M188 390L412 390L412 590L188 590Z"]}],[{coat:2,fat:11,d:["M300 150C230 110 170 130 130 186"]},{coat:0,fat:16,d:[Mo(104,232,52,62)]},{coat:2,fat:10,d:["M104 300L104 400M104 340L84 404M104 340L124 404"]},{coat:1,fat:18,d:["M300 250C430 250 500 330 500 420C500 500 440 560 400 572L200 572C160 560 100 500 130 400C150 310 210 250 300 250Z"]},{coat:0,fat:13,d:["M262 188L338 188L338 254L262 254Z",Mo(300,138,34)]},{coat:0,fat:9,on:!0,puff:.5,d:["M300 350L362 420L300 490L238 420Z"]}],[{coat:1,fat:14,d:["M250 290C280 262 320 262 350 290"]},{coat:1,fat:22,puff:.7,d:["M14 214C90 226 200 224 258 262C282 330 240 430 150 430C70 430 44 340 14 214Z","M586 214C510 226 400 224 342 262C318 330 360 430 450 430C530 430 556 340 586 214Z"]},{coat:0,fat:6,on:!0,puff:.5,d:["M62 252C120 262 190 262 232 288C246 340 212 398 152 398C98 398 78 330 62 252Z","M538 252C480 262 410 262 368 288C354 340 388 398 448 398C502 398 522 330 538 252Z"]}]];var VR=58,GR=1,{abs:Ld,atan2:Ig,ceil:Ga,cos:WR,exp:Pg,floor:CS,hypot:pu,max:Dn,min:$n,sin:Ha,sqrt:Va,PI:Ng}=Math;function XR(r){let e=[],t,s,o,l=(p,m,v,_,b,y)=>{let x=Dn(1,Ga((pu(p-t,m-s)+pu(v-p,_-m)+pu(b-v,y-_))/14));for(let C=1;C<=x;C++){let S=C/x,g=1-S,A=g*g*g,L=3*g*g*S,R=3*g*S*S,D=S*S*S;e.push([A*t+L*p+R*v+D*b,A*s+L*m+R*_+D*y])}[t,s]=[b,y]},c=(p,m)=>l(t+(p-t)/3,s+(m-s)/3,t+(p-t)*2/3,s+(m-s)*2/3,p,m),d=(p,m,v,_,b,y,x)=>{let C=(t-y)/2/p,S=(s-x)/2/m,g=$n(1,pu(C,S)),A=(_===b?-1:1)*Va(1-g*g)/g,L=(t+y)/2+A*S*p,R=(s+x)/2-A*C*m,D=Ig((s-R)/m,(t-L)/p),N=Ig((x-R)/m,(y-L)/p)-D;b&&N<=0&&(N+=2*Ng),!b&&N>=0&&(N-=2*Ng);let M=Dn(1,Ga(Ld(N)*Dn(p,m)/14));for(let P=1;P<=M;P++)e.push([L+p*WR(D+N*P/M),R+m*Ha(D+N*P/M)]);[t,s]=[y,x]};for(let[,p,m]of r.matchAll(/([MLCAZ])([^MLCAZ]*)/g)){let v=(m.match(/-?[\\d.]+/g)??[]).map(Number);if(p==="M"&&e.push(o=[t,s]=v),p==="L")for(let _=0;_<v.length;_+=2)c(v[_],v[_+1]);if(p==="C")for(let _=0;_<v.length;_+=6)l(...v.slice(_,_+6));if(p==="A")for(let _=0;_<v.length;_+=7)d(...v.slice(_,_+7));p==="Z"&&c(...o)}return e}function qR(r){let e=[];for(let{d:t,closed:s}of r){let o=0;XR(t).reduce((l,c)=>(e.push([...l,...c,o,s]),o+=pu(c[0]-l[0],c[1]-l[1]),c))}return e}function RS(r,{fat:e=VR,puff:t=GR,cell:s=5,quilt:o=0,ground:l=()=>0}={}){let c=$n(9,e*.3),d=qR(r),p=e+s*2,m=$n(...d.map(U=>$n(U[0],U[2])))-p,v=Dn(...d.map(U=>Dn(U[0],U[2])))+p,_=$n(...d.map(U=>$n(U[1],U[3])))-p,b=Dn(...d.map(U=>Dn(U[1],U[3])))+p,y=Ga((v-m)/s)+1,x=Ga((b-_)/s)+1,C=e+s*2,S=new Float32Array(y*x).fill(C*C),g=new Float32Array(y*x),A=new Uint8Array(y*x);for(let[U,re,W,ne,le,me]of d){let ge=W-U,K=ne-re,ve=ge*ge+K*K,Ie=Dn(0,Ga(($n(U,W)-C-m)/s)),We=$n(y-1,(Dn(U,W)+C-m)/s),Le=Dn(0,Ga(($n(re,ne)-C-_)/s)),Ke=$n(x-1,(Dn(re,ne)+C-_)/s);for(let Tt=Le;Tt<=Ke;Tt++){let Ge=_+Tt*s;for(let ut=Ie;ut<=We;ut++){let it=m+ut*s,st=Tt*y+ut,Gt=ve?Dn(0,$n(1,((it-U)*ge+(Ge-re)*K)/ve)):0,Lt=it-U-ge*Gt,Wt=Ge-re-K*Gt,Dt=Lt*Lt+Wt*Wt;Dt<S[st]&&(S[st]=Dt,g[st]=le+Va(ve)*Gt+e*Ig(Wt,Lt))}if(me&&re>Ge!=ne>Ge){let ut=(U+ge*(Ge-re)/K-m)/s;for(let it=0;it<ut;it++)A[Tt*y+it]^=1}}}let L=S.map((U,re)=>e+(A[re]?Va(U):-Va(U))),R=new Float32Array(y*x),D=[[],[]];L.forEach((U,re)=>{U>c&&D[(re%y+(re/y|0))%2].push(re)});for(let U=0;U<120;U++)for(let re of D)for(let W of re)R[W]+=1.9*((R[W-1]+R[W+1]+R[W-y]+R[W+y]+s*s)/4-R[W]);let N=U=>{let re=L[U]-c,W=g[U],ne=.5+.5*Ha(W*.13+2.1*Ha(W*.037));if(re<=0)return 1.5;let le=Va(2*Dn(R[U],0))*$n(1,Va(re/s)),me=1.5+t*le*(1-.3*ne*Pg(-re/16));if(!o)return me;let ge=U%y*s,K=(U/y|0)*s,ve=Ie=>Ld(Ha(Ie*Ng/o));return me-13*Pg(-7*$n(ve(ge+K),ve(ge-K)))*$n(1,re/30)},M=U=>1.6*Ha(g[U]*.13+2.1*Ha(g[U]*.037))*Pg(-Dn(0,L[U]-c)/6),P=new Float32Array(y*x);for(let U=0;U<y*x;U++)L[U]>0&&(P[U]=N(U));let X=[],F=[],H=new Int32Array(y*x).fill(-1),k=H.slice(),q=new Map,z=(U,re,W)=>X.push(U,-re,W+l(U,re))/3-1;for(let U=0;U<y*x;U++)if(L[U]>0){let re=m+U%y*s,W=_+(U/y|0)*s,ne=M(U);H[U]=z(re,W,ne+P[U]),k[U]=z(re,W,ne-P[U])}let J=(U,re)=>{let W=$n(U,re)*2+(Ld(U-re)===1?0:1);if(!q.has(W)){let ne=L[U]/(L[U]-L[re]),le=(me,ge)=>me+(ge-me)*ne;q.set(W,z(m+le(U%y,re%y)*s,_+le(U/y|0,re/y|0)*s,M(L[U]>0?U:re)))}return q.get(W)};for(let U=0;U<x-1;U++)for(let re=0;re<y-1;re++){let W=U*y+re,ne=[W,W+y,W+y+1,W+1],le=[],me=[];ne.forEach((ge,K)=>{let ve=ne[(K+1)%4];if(L[ge]>0&&(le.push(H[ge]),me.push(k[ge])),L[ge]>0!=L[ve]>0){let Ie=J(ge,ve);le.push(Ie),me.push(Ie)}});for(let ge=2;ge<le.length;ge++)F.push(le[0],le[ge-1],le[ge],me[0],me[ge],me[ge-1])}return{points:X,faces:F,top:(U,re)=>{let W=(U-m)/s,ne=(re-_)/s,le=CS(W),me=CS(ne),ge=me*y+le,K=W-le,ve=ne-me;return le<0||me<0||le>y-2||me>x-2?0:l(U,re)+(P[ge]*(1-K)+P[ge+1]*K)*(1-ve)+(P[ge+y]*(1-K)+P[ge+y+1]*K)*ve},box:[m+2*s,_+2*s,v-2*s,b-2*s]}}function PS(r,e,t){let s=$n(...r.map(({box:x})=>x[0])),o=$n(...r.map(({box:x})=>x[1])),l=Dn(...r.map(({box:x})=>x[2])),c=Dn(...r.map(({box:x})=>x[3])),d=e?Dn(l-s,c-o):c-o,p=[],m=[],v=[];r.forEach((x,C)=>{let S=p.length/3;for(let g of x.faces)m.push(S+g);for(let g=0;g<x.points.length;g+=3)p.push((x.points[g]-(s+l)/2)/d,(x.points[g+1]+(o+c)/2)/d,x.points[g+2]/d),t&&v.push(t[C])});let _=0,b=x=>p[x+1]+.12*Ld(p[x]);for(let x=0;x<p.length;x+=3)b(x)<b(_)&&(_=x);let y=new Xn;return y.userData.foot=new Q(p[_],p[_+1],0),y.setAttribute("position",new Nn(new Float32Array(p),3)),t&&y.setAttribute("coat",new Nn(new Float32Array(v),1)),y.setIndex(m),y.computeVertexNormals(),y}var IS=(r,e)=>PS([RS(r,{cell:5*e})]);function NS(r,e){let t=()=>0,s=r.map(({d:o,fat:l,puff:c,quilt:d,on:p,cell:m=4})=>{let v=t,_=RS(o.flatMap(b=>b.match(/M[^M]+/g)).map(b=>({d:b,closed:/z/i.test(b)})),{fat:l,puff:c,quilt:d,cell:m*e,ground:p?v:void 0});return t=(b,y)=>Dn(v(b,y),_.top(b,y)),_});return PS(s,!0,r.map(({coat:o})=>o))}var Dd=.42,$R=.2,YR=.42,jR=.014,ZR=.004,JR="varying vec2 at; void main() { at = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0, 1); }",Lg=\`
  varying vec2 at; uniform sampler2D map, blurred; uniform vec2 size, focus; uniform float strength, seed;
  float away() {   // 0 in the square, 1 in the full blur
    vec2 p = at * size - focus; float l = max(size.x, size.y);
    p = vec2(\${Math.cos(Dd)} * p.x + \${Math.sin(Dd)} * p.y, \${Math.cos(Dd)} * p.y - \${Math.sin(Dd)} * p.x) / l;
    return smoothstep(0., 1., length(max(abs(p) - \${$R}, 0.)) / \${YR});
  }\`,KR=\`\${Lg}
  void main() {
    vec2 d = .5 / size;
    gl_FragColor = vec4((texture2D(map, at + d).r + texture2D(map, at - d).r + texture2D(map, at + vec2(d.x, -d.y)).r + texture2D(map, at + vec2(-d.x, d.y)).r) / 4.);
  }\`,LS=(r,e)=>\`\${Lg}   // the mean over a disc, like a round aperture
  void main() {
    vec2 r = mix(\${ZR}, \${jR}, away()) * strength * max(size.x, size.y) * \${e.toFixed(2)} / size; float sum = 0.;
    for (float i = .5; i < \${r}.; i++) sum += texture2D(map, at + r * sqrt(i / \${r}.) * vec2(cos(i * 2.39996), sin(i * 2.39996))).r;
    gl_FragColor = vec4(sum / \${r}.);
  }\`,QR=\`\${Lg}
  void main() {
    float grey = texture2D(map, at).r, soft = texture2D(blurred, at).r;
    grey = mix(grey, soft, smoothstep(0., .3, away()) * strength);
    grey += max(soft - grey, 0.) * .4 * strength;
    grey *= 1. - .13 * strength * smoothstep(.45, .95, length(at - .5) * 1.4);
    vec3 n = fract(vec3(gl_FragCoord.xyx) * .1031 + seed); n += dot(n, n.yzx + 33.33);
    gl_FragColor = vec4(vec3(grey + (fract((n.x + n.y) * n.z) - .5) * .055 * strength), 1);
  }\`;function DS(r){let e=S=>new li(1,1,{format:La,minFilter:mn,magFilter:mn,depthBuffer:!1,...S}),t=e({depthBuffer:!0,samples:4}),s=e(),o=e(),l={size:{value:new vt},focus:{value:new vt},strength:{value:0},seed:{value:0},blurred:{value:s.texture}},c=(S,g)=>new ni({vertexShader:JR,fragmentShader:S,uniforms:{...l,map:{value:g.texture}},depthTest:!1,depthWrite:!1}),d=c(KR,t),p=c(LS(26,1),s),m=c(LS(12,.42),o),v=c(QR,t),_=new uo,b=new po,y=new Xn;y.setAttribute("position",new Nn(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let x=new ti(y,v);x.frustumCulled=!1,_.add(x);let C=(S,g)=>{x.material=S,r.setRenderTarget(g),r.render(_,b)};return{full:t,resize(S,g,A){l.size.value.set(S,g),t.setSize(Math.round(S*A),Math.round(g*A));for(let L of[s,o])L.setSize(Math.ceil(S/2),Math.ceil(g/2))},shoot(S,g,A,L,R,D){let{size:N,focus:M,seed:P}=l;M.value.set(N.value.x/2+A,N.value.y/2+L),l.strength.value=R,P.value=Math.random(),r.setClearColor("#fff",1),r.setRenderTarget(t),r.render(S,g),R&&(C(d,s),C(p,o),C(m,s)),D||C(v,null)}}}var kS="data:image/webp;base64,UklGRghaAABXRUJQVlA4WAoAAAAgAAAAPwEAvwMASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggGlgAAHAiAp0BKkABwAM+GQqEQaEFOik/BABhLSfXVA32z/t6AMixex2clGIIgz4h0gHkC/1fAv+y/9T0D/2Hzhf/37qn7Mf//9/PlL/gH7//v/avkW3AOdrAD9ANWehB2NiC5GnA3NRZz0+Sg98s/+nodtE/QPdp3Ia4X/Y1Qfnnb4/6PHXeR/1PjjvN/+D0l6AP1l/s9kDzS8Xw9F9eHoD/e//d+9nwH/4Dznv///tPgB+0v///7/wf/uUKW3SQ+GM0IEv30fnr+Xh+rdrl7hkD0XtnT+DtCXB8DGtq4Z75Jd9xHGKWaZaLIdrVqe48Iilxm/7XA0icsf05a2RlQXCgTr2fAobrL+1n1wuMMBEvnMVEO1I65VMJF6uoyyAOpEBDngnLmeeXc2hJ/9G5EypvnIE9WwU9EUXeH/3dhiu/m8WltHRZloN//P69LsyVspcZdHWJcVu9uVWg0myGtOAxl2L4mI50Bt/QnwVDR3SAtqIcjE5E+Gk7iZDv4LFU5/EB1PYWaMshbrRBU0y7at7NZ7E+4+3MZ5JxGgw9SqZuv4BgzjG9lHDRMEOoV9byUxrhVa6gaQKKDm3KSGVGftNlTDIIvYC33edzitQqT7dAiwKheUaTTB5fyZm6NYdUW17y4E4Xw8LY/iNcGTqcDubJb3ck9ruiCg8kEEOsN/t6f8nnGsF3sGlx+i2NbrjoQvKSz8h7SBo9IwIAsLNVeQPxQU1P35FDkft/qWnJ61edMdxaJa7GuLflxYVZ/Vq0MjExWH00pZ9Xzo38tUFlzH6D21uUaIVun+FioQ4uTm3rNrg/AzTo0ZFzCm1fpw5N/1Bxlumo6qlDqoSPT4bZ0Dw55j+hCq8y+BrxreOi/jOFReI4PKfhi7Jukb6KSW2Bp4/Uw3th0df9zSIfzH4I0VAbJJ6RicOdCGk6D40ObF/SrLmYuhVtcpIhQyzyJsD8HqR98cXzDDLgOOKSCOB5HHYPmK35MEWaCsH7I8ZQsn5Wt8qi1Nk+Kr/P5J4+s6q90AaXc/t8I6LwopGQro4CDfR/rp5l3ROK23KMUEkXXa+nFW6Qxtm1vbBhVBnvKdNf6YYjD0kiAgosM6As9ZKyo8vXxSmcBevs2+ijwvs1CSzpN5YVrSlRgRcp7JGTzHJ89nsL/xib4c7eRxg1yErIWSVAJYVUT6gHlRpRRHqIq635PHwIpIgApYn6BumvndW+ukFN9BTlDCgd/VV4oqWpiRTiybctc6IlwGWLI1fpSON2SGHlT0st+LACfk+IAqeJyVPQbppjmqdAabBJukTON5N4bvNSM5KxKciRbBTGeQ2ZIXxQ18Qn6zdZCm+7GcCnctxI0jviTReMz+WKT5iwzWehMicrCXgmsCAt11710HvyL/muThu30cUTsiH1tVfk6cwZfIw//9AcHAQXiafTAZrh5mrPN56SAZ/XAwXUWbobQPJuPyCXs5DYGKBI3lQrM8raIfeJj1W9ybZUOycUCWS6vSzxsFqxZfuxkTaJfgHCk2WCdEMJ1vXcXdonAR6f9ONYaE9hdNFMjIAIkoHw3vXvqo5/J9VW22lUZBdUohQZkjwgPf7fyREnBl3C5G0tPds+1VXB1avTAJHbuj2WmWtIBWDvFdH/7HdgbiEjrYT8WdANVhRqv5CSmEYl3q7j4AuTr1VyYU5gBcRZn5IDBwuBPv2KryC2At4zaO9uSdRv4KDh1FZsg7IuML+LcPi7U5OtvpqMxPg9X8dZ3/gvgSbxjX/JSHuuD0xA+TL0SEZ2haXjNmxDw3+3k5HcDRDkUnkSkLug7GE43guE8KLrcX8NvxZfHybgY+zMcXTMUg/2Vw/dGp1HHPMYC5I8vzPvwKMLMk/Be4DUT02Wm3LZQUK092Og0PC/ehUiW8oHM5YwFdVKEjjXghJbGuUDMPm0UYBmcJLUOCDYAHq9EEamdJUwPQ14AD13iJRd66g52VrfZJzd0WT6Z7joFM0P6nQaPKRpwKDPkx1sZ5u+8ZyUUWsdpceLGUmmiwHyeHptxfDOuD9FRQgg+TSOQLMsC1IHDcdqfcOVZc5D7R5pNoQFjp2pItp5Z1TQonGOvkHRinKhUXAfBDpeCtb6//jXYzVvc8xNQNBxp2ok9DdEWDhMqH3La5vfqinD0dgn+9gNlpMnknW/zLulxNCQwal0D7X3i1rKbGZXhgwn0+4X+Ew4t/C0uM7CKOOackTkPWawu9TzIdJe2E4OzNKLVz5Cpl3GiHNNJ8TQ7DuIN3NP7hWfdwUk7ivq1AujI14zoCDznOBtD4ar282SuhTAUvwr0rmRhvuZRija6tXpWd+2rCSlQ/G4Sf76BrOE7z/ddsOtTfiifTM6I3dlWOKRcvjNq+RALVJjxVYwzGjwbew/vlQJipyTb7OwO0+6OedH26NEIj5P/4IO0f/7NeX/1iAg9bDXAsXy/WuF755LzS4JVp5S44xEk2X9UzeWIBt/gSqH+CS4cWdhq9GTT2Tz/t0txvmWOQuGqd3O1I69EInFN3X95NrtnXBA6Drr/9vV5SCmQgecoHNNvfd+KbelPmJ6A8gZo+q0/z8BkvnXlC5jIdgnUjN/fEn98c88PAl/VsjZGW6wczVrJ96ET7aTWYAwV3PgnLTFaFWvgnIAFFwLtHllpFq1NDRf5Za9mh5JOrA27N+unpixqeriGab7OhVXseg2ZLb366kofmatZHAAIXeJD8ObaQ65TVLqygEFA+54k6iCvUTYyVAtJlgJh+o0pqLgp18HKJHtdcm5BDprPHQCdCVgZ2DJBB4WrMPzUHK8Bb5PX6fg5ecHfk5YkLkQR06zT+skCN90BU/sjiNUcETtht/eFS+DqjcypmBCBnuSmPdAA2l2EgYh64z3Ud2qQM0LLFQAv3uB3Y2IglCCj4s4L137tvPIxnyhxAUixs6PFk2krzWGeSEk8S4RVN02Je880wRoV6z9gNEjOOIVWCSsyVXtEGrRY8jjYaub4gjNllN9u2Z6sjqJ5i2EThk0p/PJMRrgRGO99aORKGyoubANmSDGJr6vEhF/tYiLOYlummeRQPYNZBqUPCkUuY2keKQxkSXVEaV+PTihnrOIa6x7fIvP3nsSpW2oEOQ6MRD3aZnlAyh2sQ9TRLin5/bOnK214Z5hZc3GEZIe4hZ1ejhFVbTUfkG8Hwl+NJgbca9gzUynnLpNA+zpgJj8uQ9botebB37nYFbTArW+cGyu+IFAyt52/DZM5kPL/PexbFPz0tMgqZ/7JiE1xl+fT5HrEZwIVTXY10VBbsOFeXzSoP9JBdQMQoo5/wwk3AgHpYXJgz/Y0ADL7SVDIiq9dqFoAFSmppOZ6iGfr+pcMWZUWu6l0zB8VIWQurOrosscFX8JvDQK6V7cnvrzp3MDEY9y9DHQh5aSQuobAPcbLoSzRxpdiDgGG8Hik91TGT7PosTngGbZUnLPlIezElfxt2CsyuRuX8J4JJFZb/xW8cfhKH1ViNEFF7SMC5OX4Yj38oBfJWwTrAUawQ5MveXm6AKlsRchFMqDaa3Imuv1/Jx3P/gkLLjDNnQV5jifXc4RQHTAD9yIqJeHP+xw/1hZILpE9DBu3jN5fwrYajG4kggzgZUDXHjpCnCEmNlfK4eKXKI8JG42nupr3Aml7NWBiEEJag9AZmBQUUPivqJ9yJ9Dt0JUB/sW9cOYcPxIKvcY/AMceQQymBbthVL1P9ZKGLPObHGU5WGn52R6pqrZtb3o6ncSJ/4WvN3KXzrVp4OvLqqXR1kHs4ttZw7jSioqAyGrfSbV1XC94ZQA7rJIDnD73Q49zrP8I4yBnPG+4Kr6fpfYzmEdKeS+VYXb2r8Hf/r/WmsAmQHMHbovv5T23Yn0O/Y7wKniO6f5zODxyk7z4Mjmxy5tluIDOanciryXpZ8E3Lfxy4q7TvikB1D7c848zh/doWEzsZxHet8cvluqmxfjwL6Rhcsf7HKEVmcUfeZMOhes44IK7wy+S9wfPwhb0mTVrM8AP0ZWbykOK6GmoAK1S6I37Ch2YiI00RU+1s9dlIDcOys/o/IDNL/YwTl1YIoDQVZ0roBjHBwkQ1YZlXULd4VNnm79brYquBUg8mlADOxzQTGiU5fxjY8Wi3Wgg6H6RRdXIoIi2ILAReeOGLQDIWwB1lqIFYT/uXdxXbq/JAihfiwQAkEOGxcpq7TDZEuY3UJEbwV/5+mZHLZYt/fGNPwJqpkLLZR3tpQT+X8HNHjMcSIHJ+tkyJ4x7faigZgpl0ZPyWSgZVczUS1rGg5MYFSn9lBURprzoIFJ9L/+d0bknwUtTwFGx2schzOmXP+ZYUR+fvmxB5xJ2d5UFSNkcJ/CvE20uzDuIKmTMsmGRkrdHhd6d9d1XpB7AVWlInyOCimw6vawEtdsUwHc4ret5jq+XM288d5uXK9/nhy5lE5BC/y2e0rYBvRkrJzgmol1xXGAAGn0Vq6RmTxQ7kyn838g4fzApP9VkBy/fezb4trXhFxjmHacsgEcRiOjk/iVLl8HFWg4XZpw/Ntyg+XoB5rDrplQTenKHeSaTkKXHDOAdNDHQYshehkHu7z0/i4lcztJuupRV4+CV0dMDTQb79JGmc+AQsPFZ1aFZ75L4HQgeDw4LilTBP5fe6B6GQW53UzqryxWW+pVQ3SYXoJKoZWFk/lwxBBgo13YRMX8AGqN2g5x4Ql+sVjqWlyYCZigb5oSlRme6nKfY+HNxwuuRF9xR1pO8Thf5gLh6U3/sx2KXfu5Js20MQKafLsAzkKEYWleIoQX0shxcH3u0HTyTFoX+ZhUoFe3adYztM4ZZYbxS9lcSkpGzYsjhn+pi/CcHc09aodBf0MtVD/jTUGKlGESrt6mW8mHZZHPrV84YhN0r1zMk1JD/6LxUgUT8ZRJ4HbingmwEtm/TS+C+6A1U/3UJz4efhGxgCE67//Apt9uWjjtMg5zposcA9gYm3kScpCqYPAxRIp/NlAcW+a915Sq5wErWqyUdZ88RnHdyDmUlXrQDcHTdY3lWSLgkjJwNlLs8X15TW5/ei3gEQWDxZtMwWynnC20nnH4DhWE7kz+sGeO8TrnWYDAAbYJmTJEnZh2vZspMrCy7n12TxRcml5e3zXdUmjPjaJLu+2C+XYUkH0YFy1mts7HTyEkuGW6MFdJjDYdaUVTZtm36pMTGz6+WvgxizR4a0CT41apBNKbasa91rQ9Iw45sHoj8mnF734swcRJoLh/mxCvpfF7pOVxGyyPIbmAN949b99drAE29qyJS+3cK08FT4aX4hmB+4U9af/s2z3XxQw89Gz/bDa+rYYv3VqsNb/Zgcrlxcx4DFD/9TKyok9dtVqN46g9Gsz4eP/wU1oLibtYYgv3s3/wB2HlbozhAoNCumT2mYdnAJzHGnrG+opayB4Ktu5ZvtHkmkYw0ndeRx2mpRaIwRnFRpUpEjcUD1U4IUssIDOSjwM1hUtOFuSTm9x9NZxxo8QOR9gWDJ0pCKKvcTh3An+9esrm8gshEqFcFliktd3pozQp8Ju4pOysAS+yM7abzdOfJfxKGfBKJlz5ph1GdgdBZ0FaIgJJJS+1of1N2bE+lzTjxLekFWTSV37VOGYeGiyqJnAUvbwefbUKMiVuw2fXMYCZFhuRbMgpW8iSzm2lSUAOdqTntvLtSMo2TgLmxMLz9i8rpxX+nO4HtRF2b20tE0uBiBbhxT1NBsUD8RGNm2SRTZAXGiXLbFtnWlfQKSkwNBTBOLaj0lKfUz243+b/82SPYEUeIcCqpSD0e3jWRY8GsGTeEveOHx9rHRv1ZeV/wj0EUbXOf8W2wou7p9Xg136LMJ+lDP9tMk1F0u10DgLHsCiFBGv/j1jrE7ueAAD+//ovvzU+KXmv1TWGtwg138QYlGAqkJK4ll4J/HyNnWewQJpZGLeexr7yZn3G3iD5fm3yEyoEKHutOnJnPFkRT97MriCAAJg9mrvtoKBBPgOUmIscPmRZFIA2F+nAo4mTxhvBw3q+pSzdF3sXoC+Ytgq8UFhd2KayJjVtX8RPbBHdzMJlH5CCcwKmtsdKsHgX3oMQtM0y5r5zw0riCvDIG8fg0CldPUjPh06V/f/4UlUlkrzSB0o+eCctmTrBA9XOIpjocIT01gEe/gpqkTKtjSY+bIQMgq6uj1tBb2qMO0hYmVJ+TA7yjgPBXFJU8QVGJIJhM3O7xGwdgO3CabPO+R/OYH0sz0Od2FIDFp7SUYoBLgkMMBcZTYMKqj5k1Kv0oWCyF/XE9NZhfjFLDr0JnBiHY6FPYxGKxcXucC8P4bpglmgX/P4vtDjl/vwTMwmLP59oNiCmRct3xpcHKJPH8aOGApq/oZBe1NxF9yGt7RFQ1GB368QFrhqa0zThbvPNtfgnvEuiyf1+EmEvM5ONaRl0jjRVdXOb5it9frAU8J9mW17aDLmyQCvy5SZOPtwxqb7lbxNQRwz9RkNCFPyZAgNtHm0mvzWK6XtpdRRK59Knkz+s5zDL0qmXvDEQ2fwPGLXJglJzq2jzdqdJIjhsrL39WXxwkw1NbZp2lH0qWWbpABQxJL5oefWThfE0U9zzTPko9uV3ZZJXY3m6rluUzA70+zlJvDP6/1c4/4lGlG2pvhx5yVOU6C7rXNmT/o21uWSNRSsOC0D6EqUc+qVaYvVZ1t8DNCaUVgSeW4tYFTBSXU1R/ZZcZR/Kgf0vxLQdQ6fHtRFDm5XgFPcR3A0j/FYTqTtEAQ1iCuTrZMHFf2V6saGbtrMuJ1AMLZ0KtCP66KWMoaT++vIKdNlg6nJSPEOndJuBdQVksew8GRUBqUhwU2OhTOOoxoiDoc7NqLURGz2KGuw5Bkfx3yaxX6stfHR4bF5lJk25Ex8OME/ha9TnIduHvcQS5NWu/LFetV3TW6IpBzm5Dhco4087S5FrKy3XX1e2qh7dq7Sjpcntio0Ov6sjjfRnRLFdaY376AvhwlLW/qORdnmdlPJd2u4jjTQS/QmLjLUDvt8rlqXj8j5nXtEqCW9zcgpzXvMiIVdTlsgZ+d8npEwqLCUwdBpp9ILkEdai9BiCT0Y5828a7IEI6M+mFuxF5Q8jz8sACm8Ijt3b7xye2Fc0Nu142dvlFKH2VdVBj6d4zSZnEhCaBD/MjMtR6/XO1WlUaHfh9cGAoHfoXO4bS9NTwIRSpgE4XrerNuLQMIEvhI6qj++8ZkIXzwgujD4habD0CujUN4KaazDXE0bBLNmPAhrDH6LFoUaxcnIB73WCPxScYDXa3/LMVplDBWwyL3obIREou+artNkSibaVjYm3IV8yYvpMS8EtfKrKUeWk0KSCRrbHx+Oc8NL1DlobQP2dPJMoR0gpDCy5eOkWhE2JAPrPkI/BP1K6LLzMo4DHZ1ebmBhbELe1aDAo6/4AAX2l23DydTGuCDbYMp0LFhuXmnuwP47EYmibXKTAgFO5jll4JvTVeALxPFdSOuuFC+JLg6O4sGMJ16a7c2dC8Nbaj6XKt3c9Xgz48L/vV1YNtZfPXklNLiIpiXRAwb5DRYoLQbVJt/rhWbk96j433nUgTRsPNv8jSQ+bgFyU90FvKATRUg9fBQuqRouiqfdVQmbLO1Z00JWa6lDQeOdQ+FJux7m7voFTXTjgPzwjDfn22zMgbMTXkv9Uk8O/uWqFxJhwuwH/W7frJWs7xlwV/Wa4PkMKnGW9kcfWHZX/9PsRteoY0czzT20/Ri2jz0UYnieROg90LaPlzcBK9xSLgzqFKFQr4SnXz8MRl+OU9S89EpqtZWs8UyeRJ3GVC3aDsYPMvYixVshESvaPcS4TC2pyDxrksqKtbrpMUqdzqeohEsyR+OXD1+1f28KIFakd1Xwhk5pbywCs4vGIkCwXycNCsMESoDxRqdy2yDGYm6K4ecF8cM7bOiD+S4LQUHF7Vp1utIhPVs8G7rOyHE+Sc2wHAaGAg3Lg/aUdl5PLs4CKMbLf9viSwEaPOIPcW1vs17i7EE+ahraPQlILL7jNPw+OACGpPUS+42rxg0maQWhFCBt6+AdWB8KAFCkN6z42NeoynILDX5xCKx35T/5p8I9nTzBoeclKHKN9utM1JG8+c8a0rhH0BG8qgBGIxNbihjt6vv5Q4cOv5Otxu3TePz1YysKXBX8As4dsuoPs3J3CAOM0QqvZ0NOdzAhDAt6JBbwCXI9sSmSLdbYTkF01z/C3PoZQ/+b72rqxH8j0Gugq7IP6R9E0627chgkXu/JQBOpWGvJ6FwxMVS0Pcau2Pa5bSQsCvNEt/HxoM65qKcBLwFxhkEbz07hWIWRvj+5mrdqBaxpPMhVxnozLBgNDauLWL4WvlAHLAFKJQpi4foMutqD9txGzL4gseZCEQdNoRZA5CwWwVEaRheGql/Wt4BOs6JE9nPCqI2wq8WcLquLtn6eP0EtuMmJbmNjm6AjsbjjcpoWEVyfZg0az5wjQJ/Ajw4LHL6wyUnlPfl0KqIXIP9xuS/QtAUdVX6eaEFqJQYit3jbR8fu88XboDSmCCKjPCDAHKwx9rXsu24PSBkSZu9pQCvr/D7TsROyYXSDZxJoFZQBGlBm+Lt1sxTUxyP10GESDY93zE+ZqFBK34vMbsDc2xcbq/1rLkVKsnmF6n/SBsQXXd22RKzOzTBAbv53SSO4OKxksFS1xMnjjOcfT/tEkV5KC3UJoVRFFHd6bWCclW/LuHd2yL4MvGR9ha+eiXT7oshNBNW69YucFkmCMiRQfMmY2eHzaGoiRzQU6yvsjzR+ApcyqaBAtONDgLwb62QelYsjOp7dcHRd4b2opor0mQrDWM5+yJR44VtarEDcuCEkKuvRPgJTFXvP1tlTzM2YpBmKwFNB4cyzeJl0qtk5Qzc5KpMQpOtPXNINqB2zPSXjsuKEFc3F/EnunuvRS50lJXWL8/k7w5+iTB06qnzvxz8mA4uwRZ6wfc9Q64jP0SsRjmsjLCeHtnwni6S7C+QDx0hMRbILGc3/2BE8WtweunBSmi+S4xLPX0b2sNNCgQaGT+P9XEiPFFCTGbvrEak4+akdnpIZofKXKfh30a0/8ohiUTYrhJpOq3MYhcGuMl/6xXLOmOwWIPu279F+w8U4cdDjCNoilSxb5ZqMUchVJVfdk10q6xZJ2Y9Og4vIfDGktQ5lF1/sz6BgdXlQbisE6xjsoXz8DQl77IQKq/nFSPJALRx0f1c7/uAzCQe+w0xU2ltn2PRQU4udEXlXpNrNn5zbrb3CvgWBE8shIcvjI8HKIEZE0Z96d5HImj8QQjNkT/aHYlxmiQAmUC0wAFDygYbHvjO3n6Qv8IReR70Nqjr43jyLQMuI1FYo+yrsbJ+W7sumob+47kLhMgYCXUQWYDzRmvRYb+xw6IsIajqmLqVqIeWGHvFW5csLULLEgc0g3Proe7bOGRmycQzJiFFuPvzZXRPFh1nyOp/GEwfZXlNGy81tyClRiFVif0eKkmotMBEcmf4uA5MElZeX5yTZ4cWv0ZCrepD2jzXKmq+GOZbUFWuETEZbhPF/QqmX/t94i3vnXqgy7RFGg2dOslwY/iKP64WwJXgK6DpmdK0h7i+D1X9BDG91H/uQyjtXCS4E1POsb/qQkP2nk4c5UMoMaUBvEE2CfmhFHFYATOhVx/6gRJu8oQJjTX2yIiZpnT5TvePzrRD6IU+TSaeA0IawdWBG+QQHss+LrYZ38JW4/vHQMW/jZ9rSSAAWI0OUx/dXGvWAFb4589fkhnA2YWq9CQC2x92q8Xs/dADR459PFhcgP9BN3FzEpOxmiFuI+0GZSXwvP2rgBAbI5NbNp6IQmrx9kJWRejQK5UnEY8eXEX8zbEX81xhWzLqpnYs4F+NFjDp+esp7bGWYdOVFqBgUDUti9bkBhW1wPA1EGtzAgYjUEjnQievO9fo6YLgoQCSyWFw7t8jy0CvJsYv4pG5hbAjYtIYzZ+xoE9d5ab88B2UJaorWg3abmCRKCoRj4cX09hw1uX4w4ITN48oNzAJBwrmbxrbaRkYXOVqRhJoaRV5itPR+z+BMXOprCB8OFKwpW/8G5j9GYN7OkhsYyuX0rSKRBSzxEAeOItAhpsepW46G6q3Jn3a7Z5wJT+KYCuNNjYrrGxN1jLdtFBnkQMV3jyVNZt7xwy3r3VrvPohJ0ORFyuFrt7LDTueZ1Rz3GiifM1CBI3KRPsLfuySCR2LZqN9VUJ6JG9mBEk7UcFZ1iBon98TtfVoXPYeu3ZQGmZc9bfT2/8bxsUu/vOVsj56vEG67GdyL4za7O8hzUcP+4FyPVwln/1oYuTRlx4WzqO4RhFPCeIcmJeG/WXUwoih+hpF/LUVxXu1ez/SW8rBADcQpUn8seJJyk7B4G1t9tFasbTZNVinUjdtvpkh4UfK+6KuKKqWB77v6qP8ZmShnhxaPB7ZgvofTwTiICfSaIQW3lWyybR/Zr4hcAFq0OTo3Ein3eGoto8L3KE+ZfizOBvY1OEfcCcU23P6wPP/ihqguK66DOT93fHhhrNsk9+3C3CJapm0jl+nB06KxIraKOzeXEYJc2UNB4TWHnb1r+4YWv0UoJnODJi4RBhXZnBrUv/S7Fo2XLuBpE2E+2prLPL1VTNj94c5+zPetB8T5Oa8U3JK6FDCj3hdYW1eI/At5bzvvGpydwKJR/0z0ekT69vkTa4l5ngjCxmGR1j6Wfnf+f+JOR6cDwrNJN/AnrnQIy5drKKLasfGS9t+v9pl0XYIdnlsEF9tnZGTV/V69nybWrVsE1fHzHQfsIQUOZyBtV2UBW9ScQACTRCB2h6PjE6sKN6eYvWy48Nz0+/NZ0phaK8N5rR6u5mku5UmAv6MZn+b8AD+WU6xIiuO2qmmof36mfpaValSBaw6700Erg2fFgUWiG8hIFoWKZdMOHpb1eoSJnL9NA+9srKl2wcBx8iszQebyQLCIEr9ZGcM4tSZZ5KYh4OmeUXAi7RGwPUOvX01UPRBW/F9UDJm7kdq15TqyfTAIITWMo0M3unrZpFAQlYcBufVi7zO9EcWv7Z4JkrK59l/yiRiWVZnebX/rCZQ/BKz5N0CWK9kIZE2EjgxyHI+VPrMgGBqR/ZiHM4PtQxwnjdLK7NjLQjMKgRlqSPR7dv++7LJ3CqDrML7gqoDbo9WGN99x/nz7RQPcuklqmlx7V0waMx7lejTckLoU122hUQqzoX/8DACEqkOVKox9gDYl3FQTE5FpvpPLwBme1TaaNJgr0T8oY8OMPyA0YY8xF6Z2D5kIUU0IVX4BHAnwhR0Z9AcBlhZeR0Hz/31UCn/4xa00Us7m/ef0p6AMYbcdOzxsOXE6g9prEm+TfukhVS1bwKaoa4sVfXXvoOV3UxNt7eWhqisxZZJGFlRZr+UnLoYBkPIW8746X5cFdlkUA2gfWabyT5lchQeTaU+VWb2CTjClF54W6LWM+OIjmfvFWDMe4SFrSkOnh9eGA4DpfxSO4V2HG1IKd/WmpfGk852m95lX11tYFEUSqCEzrVDK+evAKIoZFpgtrIcxQnx93/pdhB7aJS6YbXrYW4jUuFWx9DOFf/gIU4Dq7NnAz4Jq/w/bM3AcEnaYnaMusNuAgjVHmnGZ5Q5AjyyCKPhRkXZNuwKizZBBYhTtvJ4PgZ4XaBKcHTbKXkZyJsu2QRFi2AB095bYdVwxLHDPEZKIf3nrQ/BfY2wgDHCLTQj2XQZSEo4JQgfvHeiKbsJN3yz5eZMp9wRNU9a6Wukpa7xM+xRvGoChgyiaIMSZCckuOdY90e2V0JqqdmsGOqOcdoZjfzNrWNNRX7hXDM2zkSbEeChaTXZSwkKLHn6ycPkv9bN3H3QumOT0BMcySi4VMeQwV2hx5s3uovMmeXYKdAsVbhYHdyRQbYAxpL3+7F9vL2f2j6VqaK3mxwaX+B+Ou2h9VDrzjiM69zFaOOR3LhKLeiICYo909zVZCvhrkY5AaAtji1CAruO2KqhzBf4yOca7nfxO9V8R5ePXwnxERP81uxLNa327UyoI/paYnLPH6ZYnkX+ZIhoQzzK+DRriFg0U3s+h+fZ+N6Qnzs5wGKxC/jvr6LOdEBdy5B2JKGMkxvGEH0hgw2y9uBYMTtABdvwEFVT4fc8FaJonpsUjsBc8pOACFg1m92xsYQyiStWb/arWjzhrXhAPydi06ZcoXzMG6nAEnwvO5zbmgM2i2g7yXpm85qwiPT/AmF1vwWquwO0bDlaWFI/Ag8kIE1ZI2cQUMZrpUp3/KiJcNv57BbJ2aPSJQyvaOWGclmFpb+rPu+bfFgzUwUUm1J+Q2RMUXvo30NTQqsNv9oeJAYibbbZgA/BXgTJ7Opq48fenWlG13GQlei6VYP3yzb1QmpB2kKQ2w53xFCO/SA1HkGS08eQWgT5qILBXg4JcPsvty6zDvGYvxu3mWWfM8VAQicu4qdDQhI7za4Ba2SGqKVPW4LvS2dQ3CLf/feIjFQaUTKXxoaPfDmsTr0I9Yc5gKTBaEyZ2/ushuAaoGwBszjTod+1NYsHnG5x2NQx7ismahieztIuCnD7j8s+/JfqyyDulFluaEBAvUijzSx9lZksjYYHJXZDiikodtAvfAMxVcyRSzumqGNF5hPJhNlCDGEWsujIw2FGCxLZyLG1O4ezi7RSjxA32LHMpl801KHJNvQhilYrwkGD+P9BUTqWoFSYVrtNhX8ZEXMbNGSQnKWN7z8rvym08Ct10XMQjz4tqwI90VtoMrBey8nGYqjB8QGDKb7+DqEyBM7NXEGXPAwmHLxs0yKXDcuNW7UEkBz7EeAUe0g+IwSGXUQ0hYiwPFdem02KFwP/BOAbzieLp+Re/yprrT5HO2CxbeixUlo+yhksm6hRx7kNZKelDYgRC9w5DGtxnNHZohL9FirMc4mMCm7k33cq86kycyyBaE9Whs0gmGqDFmZsN9fA5DBqZbzHA2WOTkZwERbaBPjbremt8pwVHTXRu52oMhH8LIeryOCy+TrsTYSaeOPMiXiWLWjyiWYP4fU0S20eXxWRcam4qM9xSf637H7/7aKjv6smFAHYu28Jz+hsMI64gP+pbaDvnp0u+AEPzqeke9WWCQSR8xZHNRR/AOhlaSeHdz24ixwIbl5C1TBaoBAN/kfEz4nQHsZcmWbLALrjjMCjAZPImsNS9p2fTZfkp3wb5Pte2JCotrhJEkQEPJQ9cd7bM+y0Ny1CvpP0Sg0aGkNyPijW6hTCnlC+2R6REnzrxbSqJfQ+1zCrX8Rz1P6tIDVy12AeH4iKXglfcjXyKMWzj+Rmxgj4vVah+1tvQduB29gMfseC1pkGh3bWF8jOC0PfhrsZUp1olG4sGgLGzpFQXnTIdjaYZpihZ/TYTFBygzD6e4TkRW3JtfGwiWRxcfxyyvW+/xrv17k2Xn+jTFVGTsu/NOtjkbSXs8HGJrjBK2dK6FKlspwKAk8/I6yQo2WYzgRrHabW7hhoa/Avf0l8rcCm+OlrGdzFdn8DRIg6SSoxLcAIzexpc4AB1gM+AxNHhLDW7dVnMaVnIbKO5fjdWSQOCyBesAkhi4vw6iAZnrlxFDO9guq3IaDkrk2Jf+1qBh8Df4qVfS66uZrizFd0zNO9GBxOzi55uancAY9BtMcktTkb/6l/PQw2NEt4MJmUnJx+HNonYm1FXbRggrMN5YmuYlueyncqX6tBj4NQRMVjTKsbkzvm5y+NhGfdbznsbj6SiFfXiSTe4Dy9LUFdi8sUzVOuSJZcu2DOvyoKwnWBZS5DldK3gG529BrSwq8vzM7IBOznvJ63PXIVm/urfn5pWRsUKN0qFaIgQIgi8WqTH513pqcQBK/Z9eeGoQgskDknBi92DlRwwA27oqbQKB6KxyUCb4yDYIwy+QQWtRKT2VIOQ8r9Sh1tnYaJirVSTLoEhWUCosMpEJqW8jCXYXLPZKGnfrrynwYMiAT3vUFIOM6qzKZUnnOJrnuXTpr7GliJagHDu6zZH8EhtsjiGFuJ3UCzcUfibq5AClBUXJ2kzLLazNrkp06oCWwZkGNGVZiskuYYqKpucnZXq93OFXLCObIp5DYWw6ZL8GCZa46+Z87HeJWzG88AflgjNb1YgoG5jZhJrFl1BSGpULm386MJzi1oDHI/1yvE5KaFUdvUjXclUIIIUzQzGJIaMpO8MzgkwcorpY8A44yMNYaisGbjHhmPd0sH2/EZqXqxhcmmtzoEzoOQ+9V0fc4n2PP1ubgYiwOgCsNQmWUlW1Q1WyArkL8DeayylrauFXEwQGuMsdInDs8Cm9kq0RtIlrpR7VNDv6KOkhqZDHdRgqkqwiRnGgLmLN1gUq9hsYYTF1YgxUS/JgzeO/Zpw50HmwRJ5khfNE7ZsKDyuPcaEIy0xkqOBAAc++yJBe+5Xn607GVyOwGFElm8dzstvL8ihhxSt9kKuYISHVozIm6biChz+03nF3PLPOg2aD5R0+TU1IVIIcHKaHEhWzECb8XyGDvvGHAg8uPQfgE2WBPVCd29Xm062E6ONKjuuQo73PedHQExq/hztpfHRY3gtdNqIDnOOvS6ZZglSig1i8Tj0ltwKdwsRtGj3VBFgN+NH4DzURFiTEW50ow/OTpNONlmRJDBfO1qe/AgauYFUyNNXG1UTVixq/VwfNO6JOVdn4abJ9stznyLxK1bAK4fmGcZC1hOkIm2yGKiyDenNNIQTVsv8tMOSrfQ2Ih0lqL5nA0a73xX9rsY7lkd44i90ivBX83hQykq+zSlybImSnpfImDnRgw7k1SS0SLyDkgvPl5IoV/ZeAM+Fc9QI6FKazdoqSBl59GF/z7m9V2ODoReTWV3c2dwuiUY3zXyZEfWCtAwrReLcokILTE48LZuMIdCdmFnJth4xeBrkDwAlPXPKP7QB3X/ZFG4Ax1FLpzhrkh1RgYRDeMQ5RJfACMc3qALPjLUpur0Ac3Je6TLqD0obgIaNViBXz9zsCylm5xu4WmbUpogYxBsEzpDsfHmREyOsMEyM+tBzKj2uZ5hGVupkKtO8hmkylLGfGNTBcC8E5sFJtshQErBriH5bZhZB/azTuUiail1D3Ky59rEJyqvIRuIa+3W4L8sfCcqEEMWpSZudyfd1/YypT6XcseU7nLa0T/Hc7Ih9y+2acHxhKjGs5hW5AcO+Dnt953qvUZ3xUokN3bogQmjuxkv5SR2frr6sMQSjgCgS6Zck/Ct7Ri5ZrSuwrvXBSqWD1KyNOejmCPmPPPByVwb7ipLTjI2nmFUkTzb6Vvez4AYS0A11oQWgtiwMYjgPBuD+xNQz4GW34boM5lpJlEn2z4yZ1Fqe45vbOi6wEnw9F3ixhDvoZ/aQJkFFKVd72H1EPJnpQxpOH8IEwCjsf0nuDfNUZAADYAGwLxAgeBXIAPuBv1cW4AEVYBphWMEB49DeM4I0AEjzSACIB9HRNvyuLfcJ2uEzDWen0B5rmMwAC8eXYXiM54v02okdCWCIXpCay69hyaoSoJuwPo6VsHH24L5cAQgK7YAHmCfi16gBKjQALUCyMAOEjnwACpm70AgYcS2AJ09VxT9WstNP4PMAxeTXVAlEiCGMb0xGnvz8gVSnPymGf2lTupxom8OyXHWYn1HdTf9FI94IvZLZMd6M/la5Yi2QJPWJQONRSyWALRqifxGHAAUIl2jhC8A4gAUgGVsQQhtF3H7kzZ5kmYCmKkWdyj/kpvXV3s2Lcnf/XW5C2c9FgMWdSkI1OcR//L0urkYkBLLwctODhIH/wMGe1A4aiEWSLHTwGMR48ACpMJVoAOYBuYABDAGIwAVrv1lkmmYc86LuVQvasGg/ymyge1Vc6hDGJBTiv5+6DmxuMg9LcG38KjD6e40F5Gw2oXqhRreQbcAg5oejaaikW35wIPvVtH1bPkv1BzHItQYQnrnuAX1lKoOQKA8Cmmi1vueNrSEBM4ghdJLsBIs+yI/lXCFLJ7eR+5sFos4D+NBuV3Stf9vJ3cX8SEICfsIgOTLIIuY62gK5j+QZ12d7KUi8mdN8FEC/iQFB8BxD2QL92QTPmbMZ0GHeYkkyOgzMhnglIXm9nI8FCanfYtGPJ+Yopt4zjkdX+243oh3V66Mu/i6F58nhEe+Q9thBU8Dz+5/IZDlaGOI8bIl/0NXt7WxCssScynspQQAGejx5vnNQ6qGQv3NAuCyn9GPR3NvNIKl/XlHMZ7yhyGxSjBU8k6VApQ8tDGiG6c0ZHYKlXXPI3GtIbwTGryZfgd5A/mDQcwsbAXHlvLmFhb0E+QaxjS7UMJMiuWTDSLxxgf8UHJxV9aUurqL8njoHRz8wbHj8J87Ol2N6rs+ylwxdgaVn4UTpFu6GkCUNCTHHVBTe91kt7XrkmEkJqFPi7E60ySY6m47hjvr6y0+L2OdlnibLsZ8DxYHH1zJYmYlKZ8dQjZfRfJ79OTm8jreuzfJcz9pLlyOjI9BXWSsIjhiJ4nsVZB7wEYGgOJNVn2ZCV2XMItFoiwAnVazxQDlr8F1XvxkLw2lji+3yRkALVSY4v7GmcBVDEXhr4sPMhP+Qvc5CGfeNJfgybbW/fPP4KEOWk+QJzgPOa0O9CPsj7I+xuPKbGJ6qV0PNFfRXITnQ9G3s/2YGsMPyQ30WEZDOth/pDuFtZu1YOkT3BOcXj8NwpTKsJIzaJ14PUughDp0H7JGJCG8Mt9po5WvbqvIIRBkwnnulJiAjrbOrG2+/IakkgqrkFlx5ClvI/TgP+xjesiu12J+Es69hsEo8Q82dEXhe9ZZexrPXiusBDrQ1RMBvZlhgjgn1zRiRgBjpXW3fMeuMThxCk+uUR8Q/y6ZIGKbq9G1TEdehYwlhXd1IbxbBSVPTkaqhejvS4ngkvJd/zEvBIrQ/Xet8iWEiK/+f6uRT35fCARqR9PVRZ9VBMO6/6Z13KZUPnbmK9Vjn8ezbt+R/7FFHdp1cSiXdACjQ0KZd9aI4CpJl71i1I8+auMIzrYkvJeCTfsZBBMYvj4C6g6omdIXIar3Qu5/LRsqu+Rn23AJ4S1oqMb2Rn8C5AzwlxQB9jcOLjpkKDUkLl40nItSOlBL8XNP90syYqES+PPd2AGFFQfI0jKCR+7uhcBi+aSe0F9x+6KJmNCM1Q9ZaHaiVbla6qkNHGJhhqNRNGEh+V00F/ohad5xJI1pgfa7wMhYL03zhUhQpEMOWNfc24RowehWYqh2el9wX66HeZ8jy/JXC5mOXrd15S7iR2rEM+B+BOAB2gPACTJfmBi2rYHz07N0wfqhVBQQ7kS0Qg4lsu8afvU8o/wBohTVZ5pw73HhS1q4w3IizcoYQxM5q7zj5+/vvqLG+YiAixzsgcxQryhXqx85tXH20O/I1aUxO5VH+hOuSb4A5yoVAMN4mw7nbU5Pd37iVdLhnpF9orBbxr6c65Z8YrR4CVFB3EmTtYVoXQcfnmyfIFmTH6zLM7kTH/qz4CBciEp8gLW84S2QuUpS1gqlrQ+sZrY4r4Yko/DUPJiHaZadrtBofMSSKFz9HZEV+yi/ShBOmNKP6MahIyafAcIZsNjRuQSoFcBRu6kmATb1shj49ZAK+ah/CePqQgTVw2Zf/c+ChxnvN5Je79uKktuKAlIAWVtG7OZ7pfZOmh12rb7NSfvVQZXfN5BUc74vjMf8gJI/+aBCKP9BMMcHxCRcr1bPcL3yjvtDaMLJy3+qpqIaaJyGAJS/trxlb8gi1dcTD7C49UMMptv2Jn7rWBib3ew9HRjUXVBpOUCKH53qKbQPXeRw+S9kLaCe8eENTLu2iq9Qb9GmhDN4GWYJ9+WCWICiBEMQIWVibAAlQClYATICTwR55iPQAtbLLZQBAKI7PFa5Chink/uar8X9oaWXSlBbUi3pYB7nhyMhcIcoF2+639LsCY/MNMJoL+/DJbIdv1khcLigvPNl2BZQkzKM02Ca8and92VB3oN4ZJMyjXpbL2BH7Ohz4a+RT187lBfPZO8Fmx2teAw0UdOozlbhcfHoix7EJcmH7WSEBw0Xpx/mE6XGxYxngYODHoigc4rypAAvgChhwUwFAAsxfb4ADhADeAaGPSiBnIALoE6oEdiAJYEArBHIgKlA+GgAkAOBGgLiAgR2dA/AGLpVQBwsHEVQy4tBPZJKK/oAHQH/pAj0ACbl5uDWLfju6BVTNtNpC02ldxRoQh7GbP1rkTYU0xmtg80EyACJ6VPNtQXn84nNptUtcIdmQ/2qXhenwojEz0C6bIJq632HRb0DRiq9Yl25Zq+1mPlNdXDTwwFksBfwoAGTAgQX4DhgM8HKQGLALkgRNAAKcA4GBLyQJiwSCAMDLF6HABME7TEAgCA2SjPTSsCBMgAUC9AlQAKBdjBggAoEeJAAWGpQF9Qi8AbnAVQLw6geAABVY8eyw0m85IBFk0AjTIt2+h11J4VClVB586eAiyRSWtyUI+ffqHuI7XFgMViM7BAAZIDUACdACMACJAT8AJDAdAIoA+ABV0N8gLwABIAKBEQBXIhgIAKBTwA7B1AgAoE9AYJgA1gBGpVgeyMKAuchgIEAwc/AbCgFClbGx0BNkVgAAooGKEBF4FPIk6gGmDRhluU4IBIThCbhQPrmtCm9rdIQSSeayxhPWmET1l2GvbeQxn+eAb95iOHq6/0XHvW4yT9xzbj1aMe4UjMApAVTOCM3wEPSDuqI8gAEmCDXB1DHJC4tCGDgoAWqR2hJkIF7K4wk5MkihZJkCXsEu36hY12mU/3sxbM3Fq2TaMxyZYHdodHlPvlzutIkqnUrWdrv3JePypCQivLl3/PxBnsv/jE/BOk72GALYls042XEqpp9Qufdp2Rs/l0aYpyAHLedbTQv1snKY39TEiWGTW23Sm2ej6fPt/9Z//3TNwpLIY/ZLFaj9itms+WwXRKp35zEDB1n6B5S/26EdUlYnjZTaBqNlVwhFlWSQAjSp155Thpb8l+jklntVUPOnyGV3E1Qo4/HdyHEdBVIdR0lelgsCv/1cFJvP/iTOLbLQ/eojvioLUaZPaYqbUWdc1R/VVh8WqJL5KUSn59/R6BQtJ4Ma7Q809sPn2awvvgYLzKTpCU4i/4cwQFvzciSgjp8YGut006Rp9Xe1JnEuxXJRC63RA8m2TjohF+ALULh8Ge2bekckdN014boWt3MDmTaI9H0msNtGtqjiabek4jHwr3EoZM32Bap/nj3RSEZVkKF95fZkfHt9y7BNNpFj6wQKcIcmo1THKdg2jSBp2WVi58B5SkLqwwgP6fOAbg1rC66HQFULibPTPP//XKVNNGof45u/Tpfx888Oc8dKmXe0vGQ7xVDdem8Mgi7UnW6mXEIFv0UE8zW1TVeCnYHW3KOj64l3XCAtH9Bj5JzFvWMXpmyF1FC6OjZ8VeDPCCgtLhz3pSBUpLcSXDyojBbpRNxLHd8JiIdngiHBQs2mQWTwyKDvI9XLQxwQWKZrHm0+yvd/R5l+YY/7Ck0GKC6fND7QyyEPtDCkT6pYtkKOS9Goe/hN6W8VLo1vS2VOCUf7gPSRvuekPz4ufjYs3kpj1MnqyV6oEE54u+DpXH6b4tL8yENhf9JQMQVAQcsKJ4ip7paefmsuXPv7ZUBuuAjEkFDY2ue5fhw8wZQO0eoAEcavFap4VZtLKPEECbOdxoK0gTxwVMDMShM2cbX5wEA9fwAvEFfYJ2XGZ7x97LTz9/RqEOvfr14a+QNsKw6GxxEIEzscnx6e7OqlIjZ1ndtUobwWBN2Bx0jyQmvEalem3c9kcg44q+67ZRH0m8S9tbqp/mS0Z8qe9I8hSQ0nDarX/Y4sRxOLIuSpZr1yDUgWAB0QNY+WZVXYpLZBzukIBINFCmjSXuqdBOhgh9NViXNnCLK4wJ9LEZMP9kDNTkF7HetWGna7GgQttI/MI7hqQ2cBGryMGBp0z7Y+ZnGONQ0HPPuO3J78FItLZOxBGSCcNXIHDHIxmbd3cBdtNQz/peqUQ0kRt7XrAP1ttNmWfsTjDrml7lS/QD1ey0sd0sVLP562jvYyC8OYFcTW4RC5MOJKXB5wgx9n2zatmIp0tc7aDMRYjxMBwH9pU6btfNZNapyfn+ArR3iKdLXO2gzEWeTux+l2Rwt3kw66WCqEEodJK7fVqwZYF/SNw5f8/QsuO+KCDXo6ZjAu7zhnIFzGrktICuDj97lEcxAeAr9v0/JxFI7bHXbTLkLUvSCmvzSJou34rUzna2ZpsySvju3E39yhGy6vxtvJ/qBxzQ4gJJO+4T5p6Ed0J7tEHRZXLbeT/TobvCrayClLCAY5ILl3XiZEqVf5cMVcm1ThzkEb6zgfS0tqXqIvt4wT0EeC7HHO0YgIPHOFXRRuto0yXgN9yxG44NG+OvPpUEtB5vHxljRVp6LHtlCkzPSsw8ZZNPk91dZQ6rgPOYw+MhkY/IPcmYwzHX03nXz+Advc4wnxZurFr0Uwp/gz2O9HpP1keQxs61JchZT0qR8nJsh+3FwJxHrlIWBfv24/nJ31ykA3P3Ji3JfX1KivreMeBV9P1AfLOoz7+wsncetmDc+8CNiQ91ZE8MW1nFcL5B89ocX7H0ktOIYaszfX8weMYAg41TSSK/MyHJs35RlNbYIe5P3pP5iZ5svuK1qTiskPiaVvn6hXobtHL1HgQ5jjb2cwCqzGyp8wu5ZnWfKq84oanmdn83v9EJx7Ht3+H1LZuXPo16h9+iezoIE+d//NJP4eQh12gVVmV7asHjwn8kmZS4F8wWy5cKTKhrOT/0QecKloLPPc7gRYj8H6T9ov+bC3Tg0puac2wpRbLn5kcBCRmtoCYOaWo3koizvFHEgMNo8IIOzozUtEK0ndFRTlw8/JdLBnlJA/uSOtxNBmnWJ+kJS7FJsBT2wn4s6KvaD5iiKNCqU/eZv1Ae9zRvLhJn9t5o9/x7xIbG6Io3M7G4DSzsBfOK3iEiwcn5PU0f231EgavCDBwRhZAp7a/4h6SCoNwm3w7lPcVJF7QYF09WFUG1s7F0pfWaDjj4D+0nkNbt+eN3ev+4gkg9Xytex5HN9z2yTtIg44+A2+C1r+Rsg8o1rrlkhzc+g3Y/Gr5uos2MozG8r+xkgDT3u+LC9WjYNqWjfEZ4NOhFXxyTtaQcouudhb/qKd2EoxZ3KyWcyGZ6VPC4ErNyiGUjSVP8U8J8wQnUVmqhqfDyD0Px5NzjxSw4uPXB71sPvARFeE8uzy1uKCysi/xe7S2CkrZfEQCN7jBAb//DwmR66Q5TuvYkX35sD1Z+DcB94hk/MPlAtpLSKywGp/n1GpD41i6ruzGUzvAq0PWkCEz2efLdarlpdIe8ETFLtDlZSqZpJ8/wYDqCnKzsE+1il2CnZedk5ehKSv3UrTmzYTH6SiDizWftbLQgA8btn7iwldf6Xku7K0zn0fb/1PGYSVRhg+82e2rbSlDJoOadGKTHzEEjqUSrwfiArizx42GoA8bNKkdcOo8+axB3Pdi9XFuFBY0j67El9T1LoIeTxNj4VCck5QIuJ2U+3FlsxiExb3Fk55QE1eaLlfDJGryKTAqRtQhcGh5VUQ7wAKPuvvtvhWBJSVZOwaKTdsBUxJW+j3aLHFoHqIxqnIPrjPKpTCvZ71z0Rv1mH2DEKIG+NW8b4wDwum3zK2aqJ6q3FGVHn9yPFUXOsCSYd6WJlrBY3fg5ibWLXGDVq0ay9MbInSzh1mxi0LWTpP7/awFmlGVsI9MIYhzH73Crr78vklC3Cslev5w4E4vF6FitX8c4gZNDOseJ91Bs7RPTIqkZXlNieenWq8qwcwJvb+rCG1RNBycMnfkXEI1Xap8UDQnMCb0xMZN6x/TYo7pMwWpc8ckm3oNrbn0HL+ceFQiCokrFxssrHugfDGKCHjnxAH7Sfzr6zb2wIxfcIHkTYhxdZkyjsWKhUhUBajElOsLi82MkXFfhqC7EwvtNSfLbmmwOaEywFX6dOxwzkQMFDGy52S44dLsYcSeEXKhXnNTvdGIcx9OOWQ2AUG6Rd/lN080F1NTvP3BBHqMWQxORDOVdpg4wu62b5RWWO2Mn+DuYByzGjFS4LC8nNqw8s/tlBTmsrEfjPXGVdFQp6pMMNVUgI905vjki8NYgxma/3VFk2wQcgiWVwqOBORccxiBEEmYv0aeD32f2DxKMPnkLwKEuW+5A3GGf8ri64Fv/0o4lGSR3YIcqw28r3fnUeQj77YiNiNcO9dlisLepV07a0zNbNpZj6he9EwS282ENxwq3l5j4iyFlPRt0SAHltqpB5+L7l4K29XWGZgLREAW/1eMLWrryIRzrwNt5kWmhK5tEMsVG+3HD5CrlwXDj3WrCZzvW05/NtF+QtPQ9DIFZ3dZfrEP23fUQng1zjUXDTgYKg5C6x18n+oKLoS6+h4L1xxHDk4qTwbXUqX6/x/0cOXogBiISWzYhZ3Hx/PtEx6mQ7/Sbv1d7zYAKdk7Y+kG/PqJzPJEE7eNdByZicGd+6h6yGkwfIz7l0oa97+sz1p+Pyvai96MQI64foSo8b3hfCuOmyQDQAFWkEOyVNJhmUB8UObEVdRnLCbcvoh6RDrbgav2L34z+rF8oRWRHonwRjOj6yK09MSmHmNsdzNg8TB/FuoCktAZOMI5x2ocXN2pwySQag1KDLbB5l1kPd316oexo8GNAFKac+wyt/hLGTrP4afntgbsRbJA7JGb7grdvIdsh2NEj0dee/9y8OZ6Ob3hcu1Ri6l/rGymna2vLZR+P/wxDDXjVud2/acFAojhAs1mgLaB/RBRdQt4eTTLK4JL5O6NtD2BtP0vBL/j2O+4atI74kYSRUMjTp+8GfEnt6OfvazdHJwslSv4UiHuUw7EiRdrpWKcstRdqcJi/dhDBWLIn4/wg/Q+xLcN3USYdWV+FEds/j7L8Xg6V4tVJB0Rf/XHN340jsOo5DFvYUOKZS04RSc4aOK2tFeADDxUsRcEUH812QJBh1G6Yon0gSl62PEzMZt6NCYHqXDDLkVi6396rbcI+uzeMjw7oIncQk/2HCtLEFg9xWY9DQeBoCnHHl/D7RYdLsc3qIkVCrutzML2+ECfGSNWfv3FSgk9nVt+RGP4pf4P+6/tlwQmgVPXcWXzgxSUf3bOTDilwQD+iKlR8ZLutPKKz+p+kt9BGIcPpAmIw2SwUwED/q88aWmXXzZgllJhpTteKfL9Gmj+AliGde2RE6un7Vyd3KPxHkv39aQqCqrFVFn25IadR+a5ga337n2dZIKZ5eMDU64Kkf+XEZ2LnWrBge6384Ge3W+KcG14u/dr8Eg0epnlRXQ3TuBzi6LmIa3Rd9pp3qHxGbVcaKvSGNHrSDhISxpcoyE0oVobNYRJuAXC7pHaEVM+glkR7LKAWKh4iekUS8XCHsm0dfuGdfkBPl7/XnrQNap/IVRfMS0t41xuBBu6JWgCjiNJpvffAkurNYvxlgwPSpApzRvmXn2t1EcoFzlrQDpIj9JkqGrgEInYa+VHhIVefUfju1L7LjwMMomjuS6gXkG3tm14A2eAAc/pAmnFxeId+sTxRaoPvXq1BJD54OLYfZwEv4bIlbKTOz19J45d8SZeIFEZSQd6ndKiB62qPO9w5/M9MCHevGmB+ced6dV7/t/3zU7K9jgKxNt0Ael1UtSs9K77JRY0+Es+6iIxeQnpZHLcz2lX8PNck/CPJpHEQzTElsioCoOJutvzuScrhXzTz0h3Wcl75M8gNmZccKzfMtDkebKOX7YtRieW2nkl0oCaEpHUEQbFx6k1n8QloQ4MvRyjT0w1zOjp1xZxor4d6EAXdhWhjSS0eOhDcFZKzXeTtFGNaD2Ivk+P8WcvklfpjRZs72TfVCiDsXyxrkDNL5vbwA/h8d/NNayorMAX/rG/bWb8NZo/zl3c9mN6E0+/tmM5umeLDEGjItoIbrWUKmi71Q5hwSPFcOjrD9FRQECfRKWC0Gb+fy0pBUU5SGOOdC96SPtKfUnYtej5VKlsXtjnusef4Fpr23lIC9NVVU4DMzslquO41hVBiqeltOhvADD2aWL8JEne2v46Y94PDdmDoKDKBvvBH9dEkjCSajMJl8M80nrnwH8I8mE1Hy8s3avzHwIhRe53d9RqKqzHqBn2CbYvJqojorlqGzsy9jkG3y1t2/4tvBwcH/ci54u8pZ8znuvgVjKE0fl+ijm71Dk8cbn3xqNkaNWu0Qc0zAl9Je4iEcda71yJXbV9l4k4hFkKdafBAYXmomOAQsaEARCt1o1hcPEdI9x7/2HvmPt9s3EkBpCd7nzxlrnqpCM2BpCiB0/9FZ8J9bNMd2Zrp7BAZZ1sMPZaGNF1qZa4aUMP+vFukJYTbxFbgSPdVJ/SQLAxBBxpeRYn05NUIxL/3FlyTKINdK+altDxsideK76rnvd1OLAeSwoITMcHvIPVsC/4VS1UoWuyz9umALU4pyC7gKqXL29LWOZXnueDwNDGqBTk1/+2e+lEmSso9wSZSHAW5UophApVld4AB+CR5fvrG/TwtDW/mLIW62CBwMu3KxTUrpf6KrqkscUfpDRi9rHmoodARmVhIe16qwnTUz8bQ0e9Gam4u/ikjRGrSq50SPmR7/AOlSjvmMSjLSLKirrFI2xjaoFeW2ibZCQXLZaBlzKmG9kF29Elnl2bGPodAhDKgX07/P05yTJc+IyUScXdwvANzAfisIWJzqZHEoosCgqmqUQpdyfUGj8BdPSL3vXVyFOqCAJ3Sxg6L8hcjtEVd0oTnlCGlbHGxpnnsBF9UgA4f0vCVkgslHA2pMZht+rV8iJDeN35VAOCeGOzLDs5C0QfNWmFAivZsLNyRHRI/R+ged7PKkvjJDMpiv2GOxaFx9/NK0P2vmOJ1La8DaogIt6AKoqHARboTa0dQUq0PxxAIylFEOR+5QJNbqe5B3yPKtx4rB9t6ZxcOWvVCQUqjed06BQG1wT9R/0zKSzvCP1Z875PYkADBeMX3/TS9VEqtCHcoqOvZsuNFsHXWDAnq3jyMT67Q+bfCxL9QArLG3i4NZnj5oKoA0yBUZQnD9kBND7NYhDBbuZLSEq6VGtWizPnop0HBMm3iC+NOyGfSviVcaXIvCRZeIU3WHu11vlDIPNVzJz66NHzq02yuoPaIxQr0OpNttgbN+haoRaVyo6+7Om6vVUbUHV1JWHW85wsmx+PHaHXx1A3WTUnnL7YeOoFBe4e+bZSO1+3jmv9gbjUiwGXaaV4e2QDwEDkNBdrrH6NRZxQOqPA1P7AAZR3UWnZW+uyL9+UkivnGSVNboL/KV80lHXIAZGiRcBhNscQsMwtlY82wBMErEFAvWXfI9m0Q1BZubNPiFmw3cQXF2tUlvEP3ezMq0xojrFLTQj2TnYYnja4lRUlIgkvbFG0RjOb2tklOe3CQu9vgVWr0aTVbzSFXhKXYi5iek9rkwD5jZO3393HD7EdQhwM/6NawMCLs1rqImyiFU/KXHlLwL7iV+5qwyiJntUPOp7UhN0ulsplbOj6L8Kj7fMV1OzZTjOVDl6VsR1qF65mwf6Evs/UVFUUxivIePGORC1P0qHsTM9sJakDzKMf7p6HVIGXd+kBT1ZaJtg0XR3X/kygY83mOnKvd5trbttZe6tWW9g5+MneWofISN2CsFSW/8RKCjPvqHJYRvsG72aOjqc86ReXExDIJPnH+qBPCF0QM+e2AKYypsArCuv+4hkbqDKuJvFRvUY1/yEmsOGmwtZI7hSsmYseIt+ADNhM1Z0AbtpJVjM3Qt9Eqqmy+nk8G/pFeYWnNAg2Gjug9SVDTwWy6B9516b1CFf39V3OxtASYKFNxHzOfEDhIiNjE86ln1RN+qFgJkQNxKlgRf6sxSembVa15zjDLHYKxEaYP0kAqQCRr73H7W2dQ0za0SbhtbcKk+0C23Q1npdzULisKtxkhsNJCwVeJIZFpY3G5uYxwmCaz10VHxB/FbiQfG/0DJrVbmF4bJ30eiLWkxqujTxIPTfwV5RrcXEA1BPrtHI3jgtUtRQn4OV+FsMgecRCQ3j88wwZaQHpPf62+y5y/imKo86oL5sT2OupYcRLJeFeAL5lyHd0hqBKVdFsxsjVp6DU6TxyTkJZHetlmEWeo0JVhGACpqCcp5yo6ByFM7ZHqNwA7F6Olk6lGDep++KHuBT3Q0PfiPLZENXpJO6TPX+Eq4qyLrhbUsz25jvnPARv+28HtCNB7B7Ma2AwJaVCpPrUylCON6VD/FVTJ0ydK+NmvcA1rUNlgXjWNvzxI6uh9tiiDkBmF7CKyxAgByVYNkQpesfrsf+p0Lqw2oLm10P2iz3JhLrQLXW1ISdnun0BZAG5l03PW3hcnOuibM6zV+YT2rtqd4rLUjol99RmdktT+T+4jPZCZDIYHzzt/ScL9pzPs+Dminn+U0nt9r4KKkUABXnHErGK6aL5MSdqTk/MynonPIJye6xj4Fgr7b6JuHcbJTrg8Lzr93atVIB6RB2FKVbNsY7zDIpFEmJtvcr17tWHWzerUR6Knr+EBtPeipfR8cb1Gw0d7GJF3IgwU41a54XeIE9K00CUSJwiiPcxMp/5p7AcpQ4Q+3QKBr3GRUvBI+N8CSqtwgaOAyc9Lz5GfZJrlgImdt6kM7z+mRoV1HNTYW8yBWqR9f+8/a+UDBpNvoEMRAyiJ/+2Ap59LruNGhqnbvLWDnakYimtx/J+a4y882HaERw9Gcwoc5vSgNa31dP3EaZ0FA7I+x8VjorNpgc48MkVt3Kif2yQKnXBIz0Ssf1wLseOwOtipmG3MexicdfiwEbANSw+1Gy4bGIVDCBUW9CxZ8bZCzFI+MgfxwBvGhC8GdqqPJguuyeUbYSuxhiw2RJUGIZu59qWwufn1GugFkc5PKJqwCf9BVczL1r4dP62kw/rMYG8iGg9j8/sy1ly12Sc+ST+iGoHfaVU8+77nu73XkGeOIagRu8qeM2jkWihW76hflkPylhza9y2bQU7ZxwNZdEWTzjMliArPjCBKc+ymIEk7kTqTRH23m+X6+xxC7YAQ6HMe9O/xY7Veb2KdscCirx7lRW6zPmHbExYpn9Lu4b8I00jmhQe9SMbHTOoP4pm0hRlSlp7Cp434zhkUb73DBRSecUI08LzCTnORfEOTRKaNjX6we/wKGV8SLRnXQIi3XiT9Pvqq/PDYfBS7DclmlQqxQ4UteM/WOSMrEq0I2IZ6C5wvnXrLOjs0KTH8N4m/hBwenbuNVfYosgU8eEfL3F3yFd9y59lOJVgr+1zgVcjAzK47RcsMGXU7a1Hbf6YoqSVm6N0yt1eHnDhFcepiN5tbfEmUnNpYNkKKd0fhTzI3UDb38rWtEy7meDe+kHIg+8mwsNwG1uvx55vKxyq2+hzU1J0QqrsRGvUJDEpPMXka8nBQrvPt483zQ8CxExGlxEbTqsvpFnAYRqAZ8fZcSD6+HhIUt6THo+9tYFblN7cgIqpsP1xJXq3UmxBwk/t0IV98wDYFCWqsb8kCYJMYDd8/HiWR0pVXzSadsUCAl29mluJj5JFQypOdX3BQ0SP6CUYvLF5wAODY8ghNBK1bNNH+aH25OmjrMq6LrJb0y0hAbD8Y8cGC2TH8Y79xiEhriJHrAIAPGw1AHjeRwT2lOwoBhna6HDFU0mln0Nlq0zPnrFkk39ND1AhUswIksr8p5bLUtdD2J/PG8fUwm/ZYeNbvAhlpr0iIp/Z9QdD48lzeBWXJuW6DK5BZETdbBQFZ816yX63trc+pcmqQys00JRGKqPaDy32jT26gcUDD/PNkFQAZeApduCxsOrvqpsXqz72NbYCAkhwJeXfWmeK18pi1naZXYd0kCZ43cPm3htTtuLkpBoogKosHOjyNWLzP0BI6ER9WzGo4h6zMojSzK0gG1MpA657rMOTO2Yb3LudZmT7JTu32PigzGK/Yko+KnCL4pARGlHkaHpRMID/d23Od0epcyRSK/dDcsL6VFBoyJoSR2PxR/visAbvqr6s0TYhgNIgxaxkXVNVa2vgqXlKG+GJXMbkMt160NUQSm+dcZqmTJFvTOxi/Nd9JevausUlwRLyXnqcJE0tQeiKWn88zse+eEtKlZIDL8Epim0tZeUqumACW/oF1C1ymhCQLlbtbP3ZK0Ykib+HApkfkhg4KokdYycavoQP6mCzBt8LjQ4vLhSm9NJM1MvQRsAoaT6pQ8RTYhpNe7af7u6rZAyQKI/qZQQMsug5gB/u8+UDDXXbacKzCrLjLJ9ApKnFpiN0ebZ77qs1+WC6KSD4a6Ypcbfj57foJdPYg1ftK+nLuhpjPHP1Xq7MpS22XgaZCu4eTseEqDe+uL9tMpQGjdYoUyvRWgmydgH3AP8J4AMYXRIuaX/2pR5fxGztYvit8zELWmPOAIpFFgMA4Eh4KhoxNDoR9FwR3N6jslPFHUGVsN8Qsx1u/+kPqbt9u3wfNhg1Y/vC5wz15qoaGEqSPo0zQUZrJ4hjuco7sG/G8IQXLa5wpNL12ZghcCX+0nhmkPQ5QQuVKtest1B1oYacxk+VaA819ohh0XfXX2XIFfVgsJJrb1JSF2WMpdJwYd2hQzprULFBTowdm5prhBYMbMD0G5nAlJ/v1GLmCZIQejYlkfL2VkXF0YOHGNQizhmom65bMEkjX5eK8G5WfEcwnNkmyqpuchTyP/v87P2+FZZ7yXXwVxB0618zC7yAvjZcDCagLFwp5YzXA446dRneX8vTYwowPJsh4Xsmdcq0bv7356K9/K5hCkm20m6NXwTF9yMC8MsDC1Z/eIOOxcPrj0O8SylNyHbvi8TD0hReeOBz8IW++N325Ye8hY3ngXeMmUkrSPyjJw2/Ke2nEQdfY3h60UMsvfR1N5mtvJvyvLIEkcXm0RYvAz+RzJ6YtU3e0RYu/7JrVS+/thq6K8sgSRxWol5ZA92G8HUoxF/8bJTu32Bf7+UDapDiaKJNWa3cMUa6ldttdBz+VHR0ge1GdhancDH587k6ISjbLpDtyDuJY1soLgLU2DNTyQf5AvZnytcq98zCQ98S5QROwdDH/Z6R+MhfmtHlAs7Pyuzg22fQcMkgFQCV6sXxBFpjxDk/bmPl4S/2mKgigQcgzR38l0cyEiQAnJWwKTQfqyjrbdI0qYjB4Nw/epqPrmOnba1wQJzD6p20mOFVvlZ5B0p9kdVtRKTx5eA2cIq6LADElawImouBf48TpMChdLqbPdcKU4F8GxyHUa2aYC6NT1QX+lTxRCls0kSjrnyaZgYvGSA5zjsST6g9uyyjtoqu7Ddzn1VFj7nu9eJP96J629/XKmerGUi2uedFi9oj27odORYcBH8wCeq1qNFsvZYxzi0STeOkIpI1s+Ds2QsPn2OK5ZR+Zj2ZGx9PIJasu/CLUCxYy42w0XsJYQWOwAERxOxTAXdzXcHmU+PsPQSXytvo67XkkXryO4ERXPSAyxtGQ5e10cxffwMWL5DfWoOzDXFy/xeMGNhrBMxW4o8KaDunPeGncYlTd/1HMV/B9KoXXK7l4MY698m5hI9PelDtxAW0PeSSF2Y4VUYBY9nqGkjI8rzlORnfaOMXnrOxnO6UZCdXnb39uy8dhgNhQKS5Yelu16wInbahDDctYeriIdn8Ta2B5+m8+5QYUNNDpRRmgsmLRV2sCQvmpcZ8wD4l4Xjdwgymr2k6ueomjNqy9rC668FDi+elSUQiKKR+iDtcg9nIOV7r+talK0uFwwUfgwFUGw5mFnJt+9wv0WtN/EXuI2vT9pWE89z51eMKIyeqqXaZ1gaINGUG4YFGQwzYdJtuZH1bvoP0J+d0xy3BRhdPYwcuylpFxXdQ0LQrPbk9NRBuFUCHjqO87KbE46R9opz4V8TKwcW9FMpYU7fn1e02INb+iyhn228kAoPnDE/N6ujeSUF0UMejrZQ2nhnJGi2ZKekAY96vejdEy9Da4VSwIC0T8p6MOip+YsZ+WZzF0FAJYhSJ2F6FxPVQbhvTxmqiR9aPmW0/MouTFAkIjOpLbcRhoLFgihdCNp0sGzI387Z3ZilPQnX5TcynE3QGhlsLwJS24TB8hkyWpw602eEd5yeOv8oWTvFm/WgCHD3poqmV+cFxiMxUe+JZH65rCOp93Z0gD1ViY1EhjhZBHyduRX78kdWMzYGtlfGCZrQQbjmXsKaPc2UVDw8pLliIDjkxPCs65mwQp0vEwXF/aWJo8jTSEo/QKLWg8E5eFuMq75AHC3Ur+2eA5uo4h3NrvsAAAA==";var Kt=Gi(su(),1);Tg({BufferGeometry:Xn,Group:qr,InstancedBufferAttribute:co,InstancedMesh:kl,LineBasicMaterial:Ta,Mesh:ti,PlaneGeometry:ho,RingGeometry:Hl,ShaderMaterial:ni,SphereGeometry:Vl,Thread:Fl});var HS=24,mu=10,n3=6,Dg=24,i3=3,FS=8e3,VS={S:{stems:[0,1,2],lines:[0,1]},A:{stems:[3],lines:[2,3,4,5]},V:{stems:[4],lines:[6,7,8]},E:{stems:[5,8],lines:[9,10,11],accent:!0},R:{stems:[9,10,11],lines:[12,13,14]}},GS=[["S",0,438,0],["A",453,1104,1],["V",1022,1697,1],["E",1710,2206,0],["R",2259,2861,1],["A",2884,3535,0],["S",3582,4020,1]],{abs:kg,cos:kd,exp:Fd,hypot:Ud,max:gu,min:yu,random:cr,sin:fr,tan:r3,PI:WS}=Math,wo=(r,e,t)=>yu(t,gu(e,r)),Fg=GS.map(([,r,e])=>(r+e)/2/4020),Li,To,Xa={hand(){},shown(){},resize(){}},s3={},XS=(r,e)=>s3[r]??=e(yu(Li.width,Li.height)<600?1.4:1),US=r=>XS(r,e=>{let[t,s,o]=Li.drawing.map(({d:c})=>c.match(/M[^M]+/g)),l=VS[r];return IS([...l.stems.map(c=>({d:t[c],closed:!0})),...l.lines.map(c=>({d:s[c],closed:!1})),...l.accent?[{d:o[0],closed:!0}]:[]],e)}),OS=r=>XS(r,e=>NS(Rg[r],e)),Ug=Object.assign(new Wn,{minFilter:mn,generateMipmaps:!1,flipY:!1}),o3=\`
  varying vec3 facing, eye; varying float shade;
  #if defined(COAT)
    attribute float coat;
  #elif !defined(USE_INSTANCING)
    uniform float coat;
  #endif
  void main() {
    vec4 place = vec4(position, 1.);
    facing = normal;
    #ifdef USE_INSTANCING
      place = instanceMatrix * place; facing = mat3(instanceMatrix) * facing; shade = instanceColor.x;
    #else
      shade = coat;
    #endif
    place = modelViewMatrix * place;
    facing = normalMatrix * facing;
    eye = place.xyz;
    gl_Position = projectionMatrix * place;
  }\`,a3=\`
  varying vec3 facing, eye; varying float shade; uniform sampler2D studio;
  void main() {
    vec3 n = normalize(facing) * (gl_FrontFacing ? 1. : -1.), h = normalize(reflect(normalize(eye), n) + vec3(0, 0, 1.001));
    vec2 at = (h.xy * .493 + .5 + vec2(0, shade)) / vec2(1, 3);
    gl_FragColor = texture2D(studio, vec2(at.x, 1. - at.y));
  }\`,qS=({own:r,...e})=>{let t=(0,an.useMemo)(()=>({studio:{value:Ug},coat:{value:0}}),[]);return(0,Kt.jsx)("shaderMaterial",{vertexShader:o3,fragmentShader:a3,uniforms:t,defines:r?{COAT:1}:{},...e})};function l3({ref:r}){let{size:e,viewport:{dpr:t}}=Pd(),{map:s,place:o,scale:l}=(0,an.useMemo)(()=>{let c=Li.mark,d=c.width/4020,p=Math.round(c.left)-2,m=Math.round(c.top)-2,v=Math.ceil(c.width)+4,_=Math.ceil(c.height)+4,b=self.OffscreenCanvas?new OffscreenCanvas(v*t,_*t):Object.assign(document.createElement("canvas"),{width:v*t,height:_*t}),y=b.getContext("2d");y.setTransform(d*t,0,0,d*t,2*t,2*t),y.fillStyle=y.strokeStyle="#fff",y.lineWidth=Li.line/d;for(let{d:C,line:S}of Li.drawing)y[S?"stroke":"fill"](new Path2D(C));return{map:Object.assign(new Ol(b),{minFilter:mn,generateMipmaps:!1}),place:[p+v/2-e.width/2,e.height/2-m-_/2,0],scale:[v,_,1]}},[e,t]);return(0,an.useEffect)(()=>()=>s.dispose(),[s]),(0,Kt.jsxs)("mesh",{ref:r,position:o,scale:l,renderOrder:1e9,frustumCulled:!1,children:[(0,Kt.jsx)("planeGeometry",{}),(0,Kt.jsx)("shaderMaterial",{uniforms:{map:{value:s}},depthTest:!1,transparent:!0,blending:xf,blendSrc:wf,blendDst:Mf,vertexShader:"varying vec2 at; void main() { at = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 at; uniform sampler2D map; void main() { gl_FragColor = vec4(texture2D(map, at).a); }"},s.uuid)]})}function u3(){let{gl:r,scene:e,camera:t,size:s,invalidate:o,viewport:{dpr:l}}=Pd(),c=(0,an.useRef)([]),d=(0,an.useRef)({x:0,y:0,vx:0,vy:0,here:!1,held:null,count:0,shown:!0}).current,p=(0,an.useMemo)(()=>DS(r),[r]),m=(0,an.useRef)({x:0,y:0,strength:0}).current,v=(0,an.useMemo)(()=>new Q,[]),_=(0,an.useRef)(null),b=(0,an.useRef)(null),y=(0,an.useRef)(null);t.position.z=s.height/2/r3(HS*WS/360),t.far=t.position.z*3,t.updateProjectionMatrix(),(0,an.useLayoutEffect)(()=>{p.resize(s.width,s.height,l)},[p,s,l]),(0,an.useEffect)(()=>{let C,S,g=!1,A;function L(){for(let F of c.current)F.held=!1;d.held=null,o()}function R(F,H,k,q,z,J,oe,U){let re=c.current.slice(F,F+mu),W=re.find(ne=>!ne.alive)??re.reduce((ne,le)=>ne.y>le.y?ne:le);return Object.assign(W,{alive:!0,held:!0,tall:k,age:-U,air:0,gust:0,seed:cr()*9,x:q,y:z,vx:0,vy:0,homeX:J,homeY:oe,rx:0,ry:(cr()-.5)*.5,rz:(cr()-.5)*.1,sx:0,sy:0,sz:0}),W.mesh.geometry=H,W.mesh.renderOrder=++d.count,W.string.renderOrder=d.count-.5,W}function D(F){if(d.held?.letter===F)return;L();let{width:H,height:k,mark:q}=Li,[z,,,J]=GS[F],oe=yu(k*.7,H*.86),U=gu(0,H/2-oe*.4),re=H>k,W=q.left+q.width*Fg[F]-H/2,ne=k/2-q.top-q.height*.6,le=wo(W,-U,U),me=oe*.48,ge=(d.count>>1)%2?-1:1,K=H>k?oe*(le>0?-.56:.56):(cr()-.5)*H*.5,ve=H/2-me*.55,Ie=k/2-me*.55;R(mu,OS(F),me,le,ne,wo(le+K,-ve,ve),wo(ne+ge*oe*(H>k?.47:.76),-Ie,Ie),.12),d.held=R(0,US(z),oe,W,ne,le,ne,0),d.held.letter=F,d.held.mesh.material.uniforms.coat.value=J,_.current.pop(W,ne,oe,[J,2,0]),b.current.pop(W,ne,oe,[1])}function N(){D(i3),S=setTimeout(L,1300)}function M(){d.here=!1,o(),d.held?L():N()}function P({x:F,y:H,down:k,touch:q,link:z}){let{width:J,height:oe,mark:U}=Li,re=F-J/2,W=oe/2-H,ne=d.held;clearTimeout(C),clearTimeout(S),C=setTimeout(M,FS),k||(d.vx+=re-d.x,d.vy+=W-d.y),d.x=re,d.y=W,d.here=!0;let le=q?!z:H>U.top-20&&H<U.top+U.height+20,me=(F-U.left)/U.width;le?D(Fg.reduce((ge,K,ve)=>kg(K-me)<kg(Fg[ge]-me)?ve:ge,0)):ne&&Ud(re-ne.x,W-ne.y)>ne.tall*.42&&L(),o()}async function X(){let F=()=>new Promise(q=>setTimeout(q)),H=()=>p.shoot(e,t,0,0,1,!0);r.setRenderTarget(p.full),await r.compileAsync(e,t);let k=[...Object.keys(VS).map(q=>[0,()=>US(q)]),...Rg.map((q,z)=>[mu,()=>OS(z)])];for(let[q,z]of k){await F();let{mesh:J,string:oe}=c.current[q];J.geometry=z(),J.scale.setScalar(Li.height*.7),await F(),J.visible=oe.visible=!0,H(),J.visible=oe.visible=!1}for(let{current:q}of[_,b])q.pop(0,0,Li.height*.7,[1]);for(let{current:q}of[_,b])q.fall(1/60,Li.height);H();for(let{current:q}of[_,b])q.clear();g=!0,A?P(A):(N(),C=setTimeout(M,FS))}return Xa.hand=F=>{if(A=F,!!g){if(F)return P(F);d.here=!1,L()}},Xa.shown=()=>{d.shown=!0,o()},Xa.resize=L,X(),()=>{clearTimeout(C),clearTimeout(S)}},[r,e,t,p,d,o]),xg((C,S)=>{let g=yu(S,.03333333333333333),A=c.current.filter(k=>k.alive);for(let k of A){if(k.age+=g,k.age<0)continue;k.gust+=((1-k.air)*120-k.gust*11)*g,k.air+=k.gust*g;let q=fr(k.age*1.7+k.seed)*160-k.vx*1.2,z=s.height*1.5-k.vy*1.5;k.held&&(q=(k.homeX+fr(k.age*.9+k.seed)*8-k.x)*26-k.vx*7,z=(k.homeY+fr(k.age*1.3+k.seed)*10-k.y)*26-k.vy*7);let J=gu(0,1-Ud(k.x-d.x,k.y-d.y)/(k.tall*.7))*34;q+=d.vx*J,z+=d.vy*J;for(let me of A)if(me!==k&&me.tall>=k.tall){let ge=k.x-me.x,K=k.y-me.y,ve=Ud(ge,K)+1,Ie=gu(0,(k.tall+me.tall)*.34-ve)*9;q+=ge/ve*Ie,z+=K/ve*Ie*.4}k.vx+=q*g,k.vy+=z*g,k.x+=k.vx*g,k.y+=k.vy*g;let oe=wo(-k.vy*5e-4,-.4,.4),U=wo(k.vx*.0016,-.5,.5)+fr(k.age*.7+k.seed)*.22,re=wo(-k.vx*.0011,-.35,.35)+fr(k.age+k.seed)*.05;k.sx+=((oe-k.rx)*30-k.sx*5)*g,k.rx+=k.sx*g,k.sy+=((U-k.ry)*22-k.sy*5)*g,k.ry+=k.sy*g,k.sz+=((re-k.rz)*30-k.sz*5)*g,k.rz+=k.sz*g;let W=k.tall*(.3+.7*k.air);k.mesh.position.set(k.x,k.y,0),k.mesh.rotation.set(k.rx,k.ry,k.rz),k.mesh.scale.set(W,W,W*gu(.03,k.air)),k.mesh.updateMatrixWorld(),v.copy(k.mesh.geometry.userData.foot).applyMatrix4(k.mesh.matrixWorld);let ne=k.string.geometry.attributes.position,le=k.tall*.9*wo(k.air,0,1);for(let me=0;me<Dg;me++){let ge=me/(Dg-1),K=fr(k.age*2.2-ge*5+k.seed)*k.tall*.035-k.vx*.12*ge;ne.setXYZ(me,v.x+K*ge,v.y-le*ge,v.z)}ne.needsUpdate=!0,k.mesh.visible=k.string.visible=k.alive=k.y-k.tall*1.5<s.height/2}d.vx*=Fd(-g*14),d.vy*=Fd(-g*14);let R=[_,b].map(({current:k})=>k.fall(g,s.height)).includes(!0)||A.length>0,D=d.here?d:d.held??m,N=d.here||R?1:0;m.strength||(m.x=D.x,m.y=D.y);let M=D.x-m.x,P=D.y-m.y,X=N-m.strength,F=1-Fd(-g*7);m.x+=M*F,m.y+=P*F,m.strength=kg(X)<.004?N:m.strength+X*(1-Fd(-g*4));let H=!R&&!m.strength;!H&&d.shown&&(d.shown=!1,To({lens:!0})),H&&!d.shown&&To({lens:!1}),y.current.visible=!d.shown,p.shoot(e,t,m.x,m.y,m.strength),(R||m.strength!==N||Ud(M,P)>.3)&&o()},1);let x=(C,S)=>g=>{g&&(c.current[C]={...c.current[C],[S]:g})};return(0,Kt.jsxs)(Kt.Fragment,{children:[Array.from({length:mu*2},(C,S)=>(0,Kt.jsxs)("group",{children:[(0,Kt.jsx)("mesh",{visible:!1,frustumCulled:!1,ref:x(S,"mesh"),onBeforeRender:g=>g.clearDepth(),children:(0,Kt.jsx)(qS,{own:S>=mu})}),(0,Kt.jsxs)("thread",{visible:!1,frustumCulled:!1,ref:x(S,"string"),children:[(0,Kt.jsx)("bufferGeometry",{"attributes-position":new Nn(new Float32Array(Dg*3),3)}),(0,Kt.jsx)("lineBasicMaterial",{color:"#000",depthTest:!1})]})]},S)),(0,Kt.jsx)(l3,{ref:y}),(0,Kt.jsx)(zS,{ref:_,burst:95,smallest:.01,largest:.03,children:(0,Kt.jsx)("ringGeometry",{args:[.2,1,20]})}),(0,Kt.jsx)(zS,{ref:b,burst:40,smallest:.008,largest:.02,children:(0,Kt.jsx)("sphereGeometry",{args:[1,18,12]})})]})}function zS({ref:r,burst:e,smallest:t,largest:s,children:o}){let l=(0,an.useRef)(null),c=(0,an.useRef)(0),d=e*n3,p=(0,an.useMemo)(()=>Array.from({length:d},()=>({size:0})),[d]);return(0,an.useImperativeHandle)(r,()=>({pop(m,v,_,b){for(let y=0;y<e;y++){let x=c.current++%d,C=cr()*2*WS,S=_*(1.2+3.6*cr()**1.5);Object.assign(p[x],{x:m+kd(C)*_*.12,y:v+fr(C)*_*.12,vx:kd(C)*S,vy:fr(C)*S+_*.5,age:0,seed:cr()*9,rx:cr()*6,ry:cr()*6,spin:4+cr()*9,size:_*(t+(s-t)*cr()**2)}),l.current.instanceColor.setX(x,b[y%b.length])}l.current.instanceColor.needsUpdate=!0},clear(){for(let m of p)m.size=0;l.current.instanceMatrix.array.fill(0),l.current.instanceMatrix.needsUpdate=!0,l.current.visible=!1},fall(m,v){let{instanceMatrix:_}=l.current,b=_.array,y=!1;return p.forEach((x,C)=>{if(!x.size)return;y=!0,x.age+=m,x.vx+=(fr(x.age*5+x.seed)*260-x.vx*3)*m,x.vy+=(-v*1.5-x.vy*3)*m,x.x+=x.vx*m,x.y+=x.vy*m,x.rx+=x.spin*m,x.ry+=x.spin*.6*m,x.y<-v/2-20&&(x.size=0);let S=x.size*yu(1,x.age*12),g=kd(x.rx)*S,A=fr(x.rx)*S,L=kd(x.ry),R=fr(x.ry);b.set([L*S,A*R,-g*R,0,0,g,A,0,R*S,-A*L,g*L,0,x.x,x.y,0,1],C*16)}),_.needsUpdate=l.current.visible=y,y}}),[p,d,e,t,s]),(0,an.useLayoutEffect)(()=>{l.current.instanceMatrix.array.fill(0)},[]),(0,Kt.jsxs)("instancedMesh",{ref:l,args:[void 0,void 0,d],visible:!1,frustumCulled:!1,children:[o,(0,Kt.jsx)("instancedBufferAttribute",{attach:"instanceColor",args:[new Float32Array(d*3),3]}),(0,Kt.jsx)(qS,{side:qi})]})}var Og;async function zg(){let{width:r,height:e,dpr:t}=Li;await Og.configure({frameloop:"demand",dpr:t,camera:{fov:HS},flat:!0,gl:{antialias:!1,alpha:!1},size:{width:r,height:e,top:0,left:0}}),Og.render((0,Kt.jsx)(u3,{}))}async function c3(r){try{Ug.image=await createImageBitmap(await(await fetch(kS)).blob()),Ug.needsUpdate=!0,Og=Ag(r),await zg()}catch{return To({failed:!0})}r.addEventListener("webglcontextlost",()=>To({lens:!1,lost:!0})),r.addEventListener("webglcontextrestored",()=>{To({lost:!1}),zg()})}function BS(r){r.page&&(Li=r.page),r.canvas?c3(r.canvas):r.page?(Xa.resize(),zg()):r.shown?Xa.shown():Xa.hand(r.hand)}self.document?self.sky=r=>(To=r,BS):(To=r=>postMessage(r),onmessage=({data:r})=>BS(r));})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

use-sync-external-store/cjs/use-sync-external-store-shim.production.js:
  (**
   * @license React
   * use-sync-external-store-shim.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js:
  (**
   * @license React
   * use-sync-external-store-shim/with-selector.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

@react-three/fiber/dist/events-e51d7528.esm.js:
  (**
   * @license React
   * react-reconciler-constants.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
  (**
  * @license React
  * react-reconciler.production.js
  *
  * Copyright (c) Meta Platforms, Inc. and affiliates.
  *
  * This source code is licensed under the MIT license found in the
  * LICENSE file in the root directory of this source tree.
  *)
  (**
  * @license React
  * react-reconciler.development.js
  *
  * Copyright (c) Meta Platforms, Inc. and affiliates.
  *
  * This source code is licensed under the MIT license found in the
  * LICENSE file in the root directory of this source tree.
  *)
*/
`;var s=document.querySelector("h1 svg"),_=[...s.children],c=s.querySelector(".hairline"),f=matchMedia("(prefers-reduced-motion: reduce)"),p=()=>URL.createObjectURL(new Blob([u],{type:"text/javascript"})),a,n=()=>{},d=!1;function o(){let{left:t,top:i,width:r,height:e}=s.getBoundingClientRect();return{width:innerWidth,height:innerHeight,dpr:Math.min(2,Math.max(1,devicePixelRatio)),mark:{left:t,top:i,width:r,height:e},line:parseFloat(getComputedStyle(c).strokeWidth),drawing:_.map(l=>({d:l.getAttribute("d"),line:l===c}))}}function m({lens:t,lost:i,failed:r}){if(r)return a.remove();i!==void 0&&(a.hidden=i),t!==void 0&&(d=t,t||(s.style.opacity=""),requestAnimationFrame(()=>{t?requestAnimationFrame(()=>{d&&(s.style.opacity=0)}):n({shown:!0})}))}function g(){a?.remove(),a=document.body.appendChild(Object.assign(document.createElement("canvas"),{id:"sky",ariaHidden:"true"}))}function h(){g();let t=document.head.appendChild(Object.assign(document.createElement("script"),{src:p()}));t.onload=()=>{n=self.sky(m),n({canvas:a,page:o()})}}function y(){if(g(),!a.transferControlToOffscreen||!self.Worker)return h();let t=new Worker(p()),i=a.transferControlToOffscreen(),r=()=>{t.terminate(),h()};t.onerror=r,t.onmessage=({data:e})=>e.failed?r():m(e),n=e=>t.postMessage(e),t.postMessage({canvas:i,page:o()},[i])}function S(){y();let t=e=>{e.isPrimary&&n({hand:{x:e.clientX,y:e.clientY,down:e.type==="pointerdown",touch:e.pointerType!=="mouse",link:!!e.target.closest?.("a")}})},i=()=>n({hand:null}),r=e=>{e.pointerType!=="mouse"&&i()};for(let e of["pointerdown","pointermove"])addEventListener(e,t,{passive:!0});for(let e of["pointerup","pointercancel"])addEventListener(e,r);document.documentElement.addEventListener("pointerleave",i),addEventListener("blur",i),addEventListener("resize",()=>n({page:o()}))}f.addEventListener("change",()=>location.reload());!f.matches&&!matchMedia("(forced-colors: active)").matches&&requestAnimationFrame(()=>setTimeout(S));})();
