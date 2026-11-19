/**
 * Research Report (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: aadixc0de
 * Source: https://21st.dev/@aadixc0de/components/research-report
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: getLogicalSide, getOffsetData, useAnchorPositioning, useAnchorPositioningWithHook, isRef, getDisabledMountTransitionStyles, usePositioner, getSourceDomain, researchReportToMarkdown, getChatcnScrollParent, useChatcnResearchToc, plainText, blockText, countWords, StreamingCaret, citationNumbers, useCoarsePointer, SourceTile, highlight, buttonVariants, createIcon, Button, CopyButton, Citation, renderInline, CopyMarkdownButton, slugify, ReportBlock, ResearchReport, FitFrame, ResearchReportDemo, MoreOn, ResearchReportPreview
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

const GS=i(a=>({name:"arrow",options:a,async fn(u){const{x:r,y:s,placement:f,rects:h,platform:m,elements:y,middlewareData:v}=u,{element:p,padding:x=0}=Dl(a,u)||{};if(p==null)return{};const S=xp(x),R={x:r,y:s},O=of(f),T=rf(O),z=await m.getDimensions(p),M=O==="y",q=M?"top":"left",B=M?"bottom":"right",Q=M?"clientHeight":"clientWidth",ee=h.reference[T]+h.reference[O]-R[O]-h.floating[T],$=R[O]-h.reference[O],Y=y.floating[Q]||h.floating[T],I=ee/2-$/2,G=Y/2-z[T]/2-1,ie=Math.min(S[q],G),re=Math.min(S[B],G),ye=ie,pe=Y-z[T]-re,de=Y/2-z[T]/2+I,ce=bp(ye,de,pe),K=!v.arrow&&zn(f)!=null&&de!==ce&&h.reference[T]/2-(de<ye?ie:re)-z[T]/2<0,w=K?de<ye?de-ye:de-pe:0;return{[O]:R[O]+w,data:{[O]:ce,centerOffset:de-ce-w,...K&&{alignmentOffset:w}},reset:K}}}),"baseArrow"),VS=i((a,u)=>{const{name:r,fn:s}=GS(a);return{name:r,fn:s,options:[a,u]}},"arrow"),XS={name:"hide",async fn(a){const{width:u,height:r,x:s,y:f}=a.rects.reference,h=u===0&&r===0&&s===0&&f===0,m=await a.platform.detectOverflow(a,{elementContext:"reference"});return{data:{referenceHidden:m.top-r>=0||m.right-u>=0||m.bottom-r>=0||m.left-u>=0||h}}}},QS={sideX:"left",sideY:"top"},ZS="--available-width",KS="--available-height",JS="--anchor-width",$S="--anchor-height",PS="--transform-origin",Xg=ZS,Qg=KS;

export function getLogicalSide(a,u,r){const s=a==="inline-start"||a==="inline-end";return{top:"top",right:s?r?"inline-start":"inline-end":"right",bottom:"bottom",left:s?r?"inline-end":"inline-start":"left"}[u]}

export function getOffsetData(a,u,r){const{rects:s,placement:f}=a;return{side:t0(u,Kt(f),r),align:zn(f)||"center",anchor:{width:s.reference.width,height:s.reference.height},positioner:{width:s.floating.width,height:s.floating.height}}}

export function useAnchorPositioning(a){return IS(a,kS)}

export function useAnchorPositioningWithHook(a,u){var oa,sa;const{anchor:r,positionMethod:s="absolute",side:f="bottom",sideOffset:h=0,align:m="center",alignOffset:y=0,collisionBoundary:v,collisionPadding:p=5,sticky:x=!1,arrowPadding:S=5,disableAnchorTracking:R=!1,inline:O,keepMounted:T=!1,floatingRootContext:z,mounted:M,collisionAvoidance:q,shift:B,nodeId:Q,adaptiveOrigin:ee,lazyFlip:$=!1,externalTree:Y}=a,I=q.side||"flip",G=q.align||"flip",ie=q.fallbackAxisSide||"end",re=(B==null?void 0:B.crossAxis)??!1,ye=B==null?void 0:B.rootBoundary,pe=typeof r=="function"?r:void 0,de=Xe(pe),ce=pe?de:r,K=Mn(r),w=Mn(M),_=YS()==="rtl",[ae,b]=j.useState(null);!M&&ae!==null&&b(null);const N=$==="placement",F=ae?Kt(ae):null,J=ae&&N?zn(ae)||"center":null,X=F||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":_?"left":"right","inline-start":_?"right":"left"}[f],le=J||m,te=le==="center"?X:`${X}-${le}`;let ne=p;typeof ne=="number"?ne={top:ne,right:ne,bottom:ne,left:ne}:ne&&(ne={top:ne.top||0,right:ne.right||0,bottom:ne.bottom||0,left:ne.left||0});const ge=1,Ae=f==="bottom"?ge:0,Le=f==="top"?ge:0,Fe=f==="right"?ge:0,Ot=f==="left"?ge:0,Ct={boundary:v==="clipping-ancestors"?"clippingAncestors":v,padding:ne},Mt=j.useRef(null),vn=Mn(h),Lt=Mn(y),vt=typeof h!="function"?h:0,Ul=typeof y!="function"?y:0,kt=[];O&&kt.push(O),kt.push(ES(we=>{const ht=Zg(we,f,_),lt=typeof vn.current=="function"?vn.current(ht):vn.current,De=typeof Lt.current=="function"?Lt.current(ht):Lt.current;return{mainAxis:lt,crossAxis:De,alignmentAxis:De}},[vt,Ul,_,f]));const jl=G==="none"&&I!=="shift",_n=!jl&&(x||re||I==="shift"),ua=I==="none"?null:AS({...Ct,padding:{top:ne.top+ge+Ae,right:ne.right+ge+Ot,bottom:ne.bottom+ge+Le,left:ne.left+ge+Fe},mainAxis:!re&&I==="flip",crossAxis:G==="flip"?"alignment":!1,fallbackAxisSideDirection:ie}),Hl=jl?null:TS({...Ct,rootBoundary:ye,mainAxis:G!=="none",crossAxis:_n,limiter:x||re?void 0:RS(we=>{if(!Mt.current)return{};const{width:ht,height:lt}=Mt.current.getBoundingClientRect(),De=rn(Kt(we.placement)),Pe=De==="y"?ht:lt,mt=De==="y"?ne.left+ne.right:ne.top+ne.bottom;return{offset:Pe/2+mt/2}})},[Ct,x,re,ye,ne,G]);I==="shift"||G==="shift"||le==="center"?kt.push(Hl,ua):kt.push(ua,Hl),kt.push(wS({...Ct,apply({elements:{floating:we},availableWidth:ht,availableHeight:lt,rects:De}){if(!w.current)return;const Pe=we.style;Pe.setProperty(Xg,`${ht}px`),Pe.setProperty(Qg,`${lt}px`);const mt=wt(we).devicePixelRatio||1,{x:ll,y:al,width:fa,height:on}=De.reference,_t=(Math.round((ll+fa)*mt)-Math.round(ll*mt))/mt,Un=(Math.round((al+on)*mt)-Math.round(al*mt))/mt;Pe.setProperty(JS,`${_t}px`),Pe.setProperty($S,`${Un}px`)}}),VS(we=>({element:Mt.current||Nl(we.elements.floating).createElement("div"),padding:Mt.current?S:0}),[S]),{name:"transformOrigin",fn(we){var il,jn,at,ni,li,Tn;const{elements:{floating:ht},middlewareData:lt,placement:De,platform:Pe,rects:mt,y:ll}=we,al=Kt(De),fa=zn(De),on=rn(al)==="y",_t=Mt.current,Un=typeof h=="function"?h(Zg(we,f,_)):h;let sn;if(!_t&&fa&&Math.abs(on?((il=lt.shift)==null?void 0:il.x)||0:((jn=lt.shift)==null?void 0:jn.y)||0)<=1)sn=fa==="start"===(on&&((at=Pe.isRTL)==null?void 0:at.call(Pe,ht))===!0)?"100%":"0%";else{const cl=on?((ni=lt.arrow)==null?void 0:ni.x)||0:((li=lt.arrow)==null?void 0:li.y)||0,ar=on?(_t==null?void 0:_t.clientWidth)||0:(_t==null?void 0:_t.clientHeight)||0;sn=`${cl+ar/2}px`}let En=al==="top"||al==="left"?`calc(100% + ${Un}px)`:`${-Un}px`;return _n&&on&&Math.abs(((Tn=lt.shift)==null?void 0:Tn.y)||0)>Un&&(En=`${mt.reference.y+mt.reference.height/2-ll}px`),ht.style.setProperty(PS,on?`${sn} ${En}`:`${En} ${sn}`),{}}},XS,ee),Ze(()=>{!M&&z&&z.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[M,z]);const Bl=j.useMemo(()=>({ancestorScroll:!R,elementResize:!R&&typeof ResizeObserver<"u",layoutShift:!R&&typeof IntersectionObserver<"u"}),[R]),{refs:ue,elements:he,x:je,y:Ke,middlewareData:ke,update:Jt,placement:$t,context:zt,isPositioned:bt,floatingStyles:bn}=u({rootContext:z,open:T?M:void 0,placement:te,middleware:kt,strategy:s,whileElementsMounted:T?void 0:(...we)=>Yg(...we,Bl),nodeId:Q,externalTree:Y}),{sideX:Pt,sideY:Nn}=ke.adaptiveOrigin||QS,Wt=bt?s:"fixed",ra=j.useMemo(()=>{let we;return bt?ee?we={position:Wt,[Pt]:je,[Nn]:Ke}:we={...bn,position:Wt}:we={position:Wt,top:0,left:0},we[Xg]="100vw",we[Qg]="100vh",bt||(we.opacity=0),we},[ee,Wt,Pt,je,Nn,Ke,bn,bt]),Dn=j.useRef(null);Ze(()=>{if(!M)return;const we=K.current,ht=typeof we=="function"?we():we,De=(Kg(ht)?ht.current:ht)||null||null;De!==Dn.current&&(ue.setPositionReference(De),Dn.current=De)},[M,ue,ce,K]),j.useEffect(()=>{if(!M)return;const we=K.current;typeof we!="function"&&Kg(we)&&we.current!==Dn.current&&(ue.setPositionReference(we.current),Dn.current=we.current)},[M,ue,ce,K]),j.useEffect(()=>{if(T&&M&&he.reference&&he.floating)return Yg(he.reference,he.floating,Jt,Bl)},[T,M,he,Jt,Bl]);const xn=Kt($t),nl=t0(f,xn,_),Sn=zn($t)||"center",oc=!!((oa=ke.hide)!=null&&oa.referenceHidden);Ze(()=>{$&&M&&bt&&(xn!==X||N&&Sn!==le)&&b($t)},[$,N,M,bt,$t,xn,Sn,X,le]);const ei=j.useMemo(()=>{var we,ht;return{position:"absolute",top:(we=ke.arrow)==null?void 0:we.y,left:(ht=ke.arrow)==null?void 0:ht.x}},[ke.arrow]),ti=((sa=ke.arrow)==null?void 0:sa.centerOffset)!==0;return j.useMemo(()=>({positionerStyles:ra,arrowStyles:ei,arrowRef:Mt,arrowUncentered:ti,side:nl,align:Sn,physicalSide:xn,anchorHidden:oc,refs:ue,context:zt,isPositioned:bt,update:Jt}),[ra,ei,Mt,ti,nl,Sn,xn,oc,ue,zt,bt,Jt])}

export function isRef(a){return a!=null&&"current"in a}

export function getDisabledMountTransitionStyles(a){return a==="starting"?k1:Bt}

export function usePositioner(a,u,{styles:r,transitionStatus:s,props:f,refs:h,hidden:m,inert:y=!1}){const v={...r};return y&&(v.pointerEvents="none"),Iu("div",a,{state:u,ref:h,props:[{role:"presentation",hidden:m,style:v},n0(s),f],stateAttributesMapping:gp})}

const eE=j.forwardRef(i(function(u,r){const{render:s,className:f,anchor:h,positionMethod:m="absolute",side:y="bottom",align:v="center",sideOffset:p=0,alignOffset:x=0,collisionBoundary:S="clipping-ancestors",collisionPadding:R=5,arrowPadding:O=5,sticky:T=!1,disableAnchorTracking:z=!1,collisionAvoidance:M=q1,style:q,...B}=u,Q=rc(),ee=DS(),$=Q1(),Y=Q.useState("open"),I=Q.useState("mounted"),G=Q.useState("floatingRootContext"),ie=Q.useState("instantType"),re=Q.useState("transitionStatus"),ye=Q.useState("adaptiveOrigin"),pe=Q.context.inlineRectCoordsRef,de=WS({anchor:h,floatingRootContext:G,positionMethod:m,mounted:I,side:y,sideOffset:p,align:v,alignOffset:x,arrowPadding:O,collisionBoundary:S,collisionPadding:R,sticky:T,disableAnchorTracking:z,keepMounted:ee,nodeId:$,collisionAvoidance:M,adaptiveOrigin:ye,inline:lx(pe)}),ce=de.update;Ze(()=>{Y&&I&&ce()},[Y,I,ce]);const K={open:Y,side:de.side,align:de.align,anchorHidden:de.anchorHidden,instant:ie},w=FS(u,K,{styles:de.positionerStyles,transitionStatus:re,props:B,refs:[r,Q.useStateSetter("positionerElement")],hidden:!I,inert:!Y});return <e0.Provider value={de}><FloatingNode id={$}>{w}</FloatingNode></e0.Provider>},"PreviewCardPositioner2")),tE=j.forwardRef(i(function(u,r){const{className:s,render:f,style:h,...m}=u,y=rc(),{side:v,align:p}=LS(),x=y.useState("open"),S=y.useState("instantType"),R=y.useState("transitionStatus"),O=y.useState("popupProps"),T=y.useState("floatingRootContext"),z=y.useState("closeDelay");return Lp({open:x,ref:y.context.popupRef,onComplete(){var B,Q;x&&((Q=(B=y.context).onOpenChangeComplete)==null||Q.call(B,!0))}}),Hx(T,{closeDelay:z}),Iu("div",u,{state:{open:x,side:v,align:p,instant:S,transitionStatus:R},ref:[r,y.context.popupRef,y.useStateSetter("popupElement")],props:[sx,O,n0(R),m],stateAttributesMapping:Ib})},"PreviewCardPopup2")),nE=":root{--chatcn-accent:var(--chatcn-gray-1000);--chatcn-alpha-500:oklch(0 0 0 / 0.14);--chatcn-alpha-600:oklch(0 0 0 / 0.2);--chatcn-bg:oklch(1 0 0);--chatcn-border:var(--chatcn-gray-400);--chatcn-border-strong:var(--chatcn-gray-600);--chatcn-card:oklch(1 0 0);--chatcn-ease-out:cubic-bezier(0.23, 1, 0.32, 1);--chatcn-ease-out-soft:cubic-bezier(0.25, 0.46, 0.45, 0.94);--chatcn-ease-standard:ease;--chatcn-fg:var(--chatcn-gray-1000);--chatcn-fg-faint:var(--chatcn-gray-700);--chatcn-fg-muted:var(--chatcn-gray-900);--chatcn-fg-subtle:var(--chatcn-gray-800);--chatcn-fill:var(--chatcn-gray-100);--chatcn-fill-active:var(--chatcn-gray-300);--chatcn-fill-hover:var(--chatcn-gray-200);--chatcn-gray-100:oklch(0.970 0 0);--chatcn-gray-1000:oklch(0.145 0 0);--chatcn-gray-200:oklch(0.950 0 0);--chatcn-gray-300:oklch(0.930 0 0);--chatcn-gray-400:oklch(0.910 0 0);--chatcn-gray-600:oklch(0.800 0 0);--chatcn-gray-700:oklch(0.700 0 0);--chatcn-gray-800:oklch(0.525 0 0);--chatcn-gray-900:oklch(0.440 0 0);--chatcn-press-scale:0.97;--chatcn-press-scale-icon:0.94;--chatcn-primary:var(--chatcn-gray-1000);--chatcn-primary-fg:var(--chatcn-bg);--chatcn-primary-hover:var(--chatcn-gray-900);--chatcn-radius-lg:12px;--chatcn-radius-md:8px;--chatcn-radius-sm:6px;--chatcn-radius-xl:16px;--chatcn-radius-xs:4px;--chatcn-scrollbar:var(--chatcn-alpha-500);--chatcn-scrollbar-hover:var(--chatcn-alpha-600);--chatcn-shadow-md:0 0 0 1px oklch(0 0 0 / 0.06), 0 2px 4px -1px oklch(0 0 0 / 0.06), 0 8px 16px -4px oklch(0 0 0 / 0.08);--chatcn-shadow-sm:0 0 0 1px oklch(0 0 0 / 0.06), 0 1px 2px -1px oklch(0 0 0 / 0.06), 0 2px 4px oklch(0 0 0 / 0.04);--chatcn-shadow-xs:0 0 0 1px oklch(0 0 0 / 0.08), 0 1px 2px oklch(0 0 0 / 0.04);--chatcn-surface:oklch(1 0 0)}.dark{--chatcn-accent:var(--chatcn-gray-1000);--chatcn-alpha-500:oklch(1 0 0 / 0.16);--chatcn-alpha-600:oklch(1 0 0 / 0.24);--chatcn-bg:oklch(0.145 0 0);--chatcn-border:var(--chatcn-gray-400);--chatcn-border-strong:var(--chatcn-gray-600);--chatcn-card:oklch(0.175 0 0);--chatcn-fg:var(--chatcn-gray-1000);--chatcn-fg-faint:var(--chatcn-gray-700);--chatcn-fg-muted:var(--chatcn-gray-900);--chatcn-fg-subtle:var(--chatcn-gray-800);--chatcn-fill:var(--chatcn-gray-100);--chatcn-fill-active:var(--chatcn-gray-300);--chatcn-fill-hover:var(--chatcn-gray-200);--chatcn-gray-100:oklch(0.195 0 0);--chatcn-gray-1000:oklch(0.970 0 0);--chatcn-gray-200:oklch(0.225 0 0);--chatcn-gray-300:oklch(0.255 0 0);--chatcn-gray-400:oklch(0.285 0 0);--chatcn-gray-600:oklch(0.410 0 0);--chatcn-gray-700:oklch(0.500 0 0);--chatcn-gray-800:oklch(0.620 0 0);--chatcn-gray-900:oklch(0.720 0 0);--chatcn-primary:var(--chatcn-gray-1000);--chatcn-primary-fg:var(--chatcn-bg);--chatcn-primary-hover:var(--chatcn-gray-900);--chatcn-scrollbar:var(--chatcn-alpha-500);--chatcn-scrollbar-hover:var(--chatcn-alpha-600);--chatcn-shadow-md:0 0 0 1px oklch(1 0 0 / 0.09), inset 0 1px 0 oklch(1 0 0 / 0.04), 0 8px 16px -4px oklch(0 0 0 / 0.5);--chatcn-shadow-sm:0 0 0 1px oklch(1 0 0 / 0.08), inset 0 1px 0 oklch(1 0 0 / 0.03), 0 2px 4px oklch(0 0 0 / 0.4);--chatcn-shadow-xs:0 0 0 1px oklch(1 0 0 / 0.08), 0 1px 2px oklch(0 0 0 / 0.4);--chatcn-surface:oklch(0.205 0 0)}.chatcn-focus{}.chatcn-focus:focus-visible{outline: 2px solid var(--chatcn-accent); outline-offset: 2px;}.chatcn-scroll{scrollbar-width: thin; scrollbar-color: var(--chatcn-scrollbar) transparent;}.chatcn-scroll:hover{scrollbar-color: var(--chatcn-scrollbar-hover) transparent;}.chatcn-scroll::-webkit-scrollbar{width: 10px; height: 10px;}.chatcn-scroll::-webkit-scrollbar-track, .chatcn-scroll::-webkit-scrollbar-corner{background: transparent;}.chatcn-scroll::-webkit-scrollbar-thumb{background-color: var(--chatcn-scrollbar); background-clip: content-box; border: 3px solid transparent; border-radius: 9999px;}.chatcn-scroll::-webkit-scrollbar-thumb:hover{background-color: var(--chatcn-scrollbar-hover);}@media (prefers-reduced-motion: reduce){:root{--chatcn-press-scale:1;--chatcn-press-scale-icon:1;--chatcn-enter-scale:1}}";

if(typeof document<"u"&&!document.getElementById("chatcn-research-report")){const a=document.createElement("style");a.id="chatcn-research-report",a.textContent=nE,document.head.appendChild(a)}

export function getSourceDomain(a){try{return new URL(a).hostname.replace(/^www\./,"")}catch{return a}}

export function researchReportToMarkdown({title:a,dek:u,sections:r,sources:s}){const f=[`# ${a}`,""];u&&f.push(u,"");for(const h of r){f.push(`## ${h.title}`,"");for(const m of h.blocks)if(typeof m=="string")f.push(m,"");else if(m.type==="p")f.push(m.text,"");else if(m.type==="h3")f.push(`### ${m.text}`,"");else if(m.type==="quote")f.push(`> ${m.text}${m.cite?`
>
> ${m.cite}`:""}`,"");else if(m.type==="list")f.push(...m.items.map((y,v)=>`${m.ordered?`${v+1}.`:"-"} ${y}`),"");else if(m.type==="table"){const y=i(v=>`| ${v.map(p=>p.replace(/\|/g,"\\|")).join(" | ")} |`,"row");f.push(y(m.head),y(m.head.map(()=>"---")),...m.rows.map(y),"")}else m.markdown&&f.push(m.markdown,"")}return s.length>0&&(f.push("## Sources",""),s.forEach((h,m)=>{const y=h.title??nr(h.url);f.push(`${m+1}. [${y}](${h.url})${h.byline?`, ${h.byline}`:""}`)}),f.push("")),f.join(`
`)}

export function getChatcnScrollParent(a){let u=(a==null?void 0:a.parentElement)??null;for(;u&&u!==document.body&&u!==document.documentElement;){const{overflowY:r}=getComputedStyle(u);if(r==="auto"||r==="scroll")return u;u=u.parentElement}return null}

export function useChatcnResearchToc({ids:a,getElement:u,offset:r=.2,enabled:s=!0}){const[f,h]=j.useState(a[0]),m=j.useRef(null),y=a.join(`
`),v=j.useRef(u);v.current=u,j.useEffect(()=>{if(!s||a.length===0)return;const x=i(q=>{var B;return((B=v.current)==null?void 0:B.call(v,q))??document.getElementById(q)},"find"),S=x(a[0]),R=aE(S),O=R??window;let T=0;const z=i(()=>{if(T=0,m.current&&performance.now()<m.current.until)return;m.current=null;const q=R?R.getBoundingClientRect().top:0,B=R?R.clientHeight:window.innerHeight,Q=q+B*r,ee=R?R.scrollTop+R.clientHeight>=R.scrollHeight-2:window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2;let $=a[0];if(ee)$=a[a.length-1];else for(const Y of a){const I=x(Y);if(I)if(I.getBoundingClientRect().top<=Q)$=Y;else break}h(Y=>Y===$?Y:$)},"measure"),M=i(()=>{T||(T=requestAnimationFrame(z))},"onScroll");return z(),O.addEventListener("scroll",M,{passive:!0}),window.addEventListener("resize",M),()=>{O.removeEventListener("scroll",M),window.removeEventListener("resize",M),T&&cancelAnimationFrame(T)}},[y,r,s]);const p=j.useCallback(x=>{m.current={id:x,until:performance.now()+900},h(x)},[]);return{activeId:f&&a.includes(f)?f:a[0],setActiveId:p}}

export function plainText(a){return a.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,"$1").replace(/\s*\[\d+(?:\s*,\s*\d+)*\]/g,"").replace(/\*\*|`|\*/g,"")}

export function blockText(a){if(typeof a=="string")return ec(a);switch(a.type){case"p":case"h3":return ec(a.text);case"quote":return ec(`${a.text} ${a.cite??""}`);case"list":return a.items.map(ec).join(" ");case"table":return[...a.head,...a.rows.flat()].map(ec).join(" ");case"node":return a.markdown??""}}

export function countWords(a,u=""){return`${u} ${a.map(s=>`${s.title} ${s.blocks.map(cE).join(" ")}`).join(" ")}`.split(/\s+/).filter(Boolean).length}

export function StreamingCaret({status:a="streaming",activity:u,idleMs:r=600,className:s,...f}){const[h,m]=j.useState(!1),y=u!==void 0&&a==="streaming";if(j.useEffect(()=>{if(!y)return;m(!1);const p=window.setTimeout(()=>m(!0),r);return()=>window.clearTimeout(p)},[u,y,r]),a==="done")return null;const v=a==="waiting"||y&&h;return <span aria-hidden="true" data-slot="streaming-caret" data-caret-state={v?"waiting":"streaming"} className={$e("bg-(color:--chatcn-accent) ms-0.5 inline-block size-[0.55em] translate-y-[0.04em] rounded-[0.12em] align-baseline forced-colors:bg-[CanvasText]",v&&"animate-[chatcn-caret-blink_1.2s_steps(1,end)_infinite] motion-reduce:animate-none",s)} {...f} />}

const rE=/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|((?:\s*\[\d+(?:\s*,\s*\d+)*\])+)|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*\s][^*]*)\*/g;

export function citationNumbers(a){return Array.from(a.matchAll(/\d+/g),u=>Number(u[0]))}

export function useCoarsePointer(){const[a,u]=j.useState(!1);return j.useEffect(()=>{const r=window.matchMedia("(pointer: coarse)"),s=i(()=>u(r.matches),"update");return s(),r.addEventListener("change",s),()=>r.removeEventListener("change",s)},[]),a}

export function SourceTile({source:a,className:u,...r}){const[s,f]=j.useState(!1),m=(a.domain??nr(a.url)).replace(/^[^a-z0-9]+/i,"").charAt(0).toUpperCase()||"?";return <span data-slot="source-tile" aria-hidden="true" className={$e("bg-(color:--chatcn-fill-active) text-(color:--chatcn-fg-muted) rounded-(--chatcn-radius-xs) relative grid size-[1.125rem] shrink-0 place-items-center overflow-hidden","text-[0.75rem]/[1rem] leading-none font-medium select-none",u)} {...r}>
    {a.favicon&&!s?<img src={a.favicon} alt="" width={18} height={18} loading="lazy" onError={i(()=>f(!0),"onError")} className="size-full object-cover" />:m}
  </span>}

export function highlight(a,u){if(!u)return a;const r=a.toLowerCase().indexOf(u.toLowerCase());return r<0?a:<>
    {a.slice(0,r)}
    <mark className="bg-(color:--chatcn-fill-active) text-(color:--chatcn-fg) rounded-(--chatcn-radius-xs) box-decoration-clone px-0.5 py-px">{a.slice(r,r+u.length)}</mark>
    {a.slice(r+u.length)}
  </>}

const dE=$e("chatcn-focus inline-flex shrink-0 items-center justify-center gap-1.5 font-medium whitespace-nowrap select-none","ease-(--chatcn-ease-standard) transition-[background-color,color,box-shadow,scale] duration-150","active:scale-(--chatcn-press-scale) active:duration-100 disabled:pointer-events-none disabled:opacity-50","[&_svg]:pointer-events-none [&_svg]:shrink-0"),hE={solid:"bg-(color:--chatcn-primary) text-(color:--chatcn-primary-fg) hover:bg-(color:--chatcn-primary-hover)",outline:"bg-(color:--chatcn-card) text-(color:--chatcn-fg) shadow-(--chatcn-shadow-xs) hover:bg-(color:--chatcn-fill-hover)",ghost:"text-(color:--chatcn-fg-muted) hover:bg-(color:--chatcn-fill-hover) hover:text-(color:--chatcn-fg)",subtle:"bg-(color:--chatcn-fill) text-(color:--chatcn-fg) hover:bg-(color:--chatcn-fill-hover)"},mE={xs:"h-6 rounded-(--chatcn-radius-sm) px-2 text-[0.75rem]/[1rem] [&_svg]:size-3.5",sm:"h-7 rounded-(--chatcn-radius-sm) px-2.5 text-[0.8125rem]/[1.25rem] [&_svg]:size-3.5",md:"h-8 rounded-(--chatcn-radius-md) px-3 text-[0.875rem]/[1.25rem] tracking-[-0.003em] [&_svg]:size-4",lg:"h-9 rounded-(--chatcn-radius-md) px-3.5 text-[0.875rem]/[1.25rem] tracking-[-0.003em] [&_svg]:size-4","icon-xs":"size-6 rounded-(--chatcn-radius-sm) active:scale-(--chatcn-press-scale-icon) [&_svg]:size-3.5","icon-sm":"size-7 rounded-(--chatcn-radius-sm) active:scale-(--chatcn-press-scale-icon) [&_svg]:size-3.5","icon-md":"size-8 rounded-(--chatcn-radius-md) active:scale-(--chatcn-press-scale-icon) [&_svg]:size-4","icon-lg":"size-9 rounded-(--chatcn-radius-md) active:scale-(--chatcn-press-scale-icon) [&_svg]:size-4"};

export function buttonVariants({variant:a="ghost",size:u="md"}={}){return $e(dE,hE[a],mE[u])}

const gE=i(a=>a.split("-").map(u=>u.charAt(0).toUpperCase()+u.slice(1)).join(""),"toPascal");

export function createIcon(a,u){const r=j.forwardRef(i(function({size:f=24,strokeWidth:h=1.5,absoluteStrokeWidth:m=!1,color:y="currentColor",title:v,className:p,children:x,...S},R){const O=m?Number(h)*24/Number.parseFloat(String(f)):h,T=!!(v||S["aria-label"]||S["aria-labelledby"]);return j.createElement("svg",{ref:R,xmlns:"http://www.w3.org/2000/svg",width:f,height:f,viewBox:"0 0 24 24",fill:"none",stroke:y,strokeWidth:O,strokeLinecap:"round",strokeLinejoin:"round","data-slot":"icon",className:p?`chatcn-icon chatcn-icon-${a} ${p}`:`chatcn-icon chatcn-icon-${a}`,...T?{role:"img"}:{"aria-hidden":!0},...S},v?j.createElement("title",null,v):null,...u.map(([z,M],q)=>j.createElement(z,{key:q,...M})),x)},"ChatcnIcon"));return r.displayName=`${gE(a)}Icon`,r}

const pE=[["path",{d:"M10.5 6.5h-4a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-4"}],["path",{d:"M14.5 3.5H18A2.5 2.5 0 0 1 20.5 6v3.5"}],["path",{d:"m10.5 13.5 6.46-6.46"}]],yE=lr("external-link",pE);

export function Button({variant:a="ghost",size:u="md",type:r="button",className:s,...f}){return <button type={r} data-slot="button" data-variant={a} className={$e(a0({variant:a,size:u}),s)} {...f} />}

const vE=[["path",{d:"M11.5 9h7a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 9 18.5v-7A2.5 2.5 0 0 1 11.5 9"}],["path",{d:"M6 15h-.5A2.5 2.5 0 0 1 3 12.5v-7A2.5 2.5 0 0 1 5.5 3h7A2.5 2.5 0 0 1 15 5.5V6"}]],$s=lr("copy",vE),bE=[["path",{d:"m4.5 12.75 3.23 3.23a2.5 2.5 0 0 0 3.54 0l8.48-8.48"}]],Ps=lr("check",bE);

export function CopyButton({value:a,label:u="Copy",onCopy:r,onClick:s,children:f,size:h="icon-sm",className:m,...y}){const[v,p]=j.useState(0),[x,S]=j.useState(!1);j.useEffect(()=>{if(!v)return;S(!0);const O=window.setTimeout(()=>S(!1),1500);return()=>window.clearTimeout(O)},[v]);const R=$e("ease-(--chatcn-ease-out) absolute transition-[opacity,scale,filter] duration-150","motion-reduce:scale-100 motion-reduce:blur-none motion-reduce:transition-opacity");return <Button {...y} size={h} aria-label={f?void 0:x?"Copied":u} onClick={i(O=>{var z;if(s==null||s(O),O.defaultPrevented)return;const T=typeof a=="function"?a():a;(z=navigator.clipboard)==null||z.writeText(T).then(()=>{p(M=>M+1),r==null||r(T)}).catch(()=>{})},"onClick")} className={$e("relative",m)}>
    {f?<>
        <span className="relative grid size-3.5 place-items-center">
          <$s className={$e(R,x?"scale-75 opacity-0 blur-[2px]":"scale-100 opacity-100")} />
          <Ps className={$e(R,x?"scale-100 opacity-100":"scale-75 opacity-0 blur-[2px]")} />
        </span>
        {f}
      </>:null}
    {f?null:<>
        <$s className={$e(R,x?"scale-75 opacity-0 blur-[2px]":"scale-100 opacity-100")} />
        <Ps className={$e(R,x?"scale-100 opacity-100":"scale-75 opacity-0 blur-[2px]")} />
      </>}
    <span aria-live="polite" className="sr-only">{x?"Copied":""}</span>
  </Button>}

export function Citation({index:a,source:u,variant:r="inline",open:s,defaultOpen:f=!1,onOpenChange:h,className:m,onClick:y,...v}){const[p,x]=j.useState(f),S=s??p,R=i(q=>{s===void 0&&x(q),h==null||h(q)},"setOpen"),O=sE(),T=u.domain??nr(u.url),z=u.title??T,M=<BS href={u.url} target="_blank" rel="noreferrer" delay={200} closeDelay={100} aria-label={`Source ${a}: ${z}`} data-slot="citation" data-variant={r} onClick={i(q=>{y==null||y(q),O&&!S&&(q.preventDefault(),R(!0))},"onClick")} className={$e("chatcn-focus relative tabular-nums no-underline select-none","ease-(--chatcn-ease-standard) transition-[color,background-color] duration-150","after:absolute after:-inset-1 after:content-[''] pointer-coarse:after:-inset-3",r==="inline"?$e("rounded-(--chatcn-radius-xs) bg-(color:--chatcn-fill) text-(color:--chatcn-fg-muted) ms-1 inline-flex h-[1.125rem] min-w-[1.125rem] items-center justify-center px-1","text-[0.75rem]/[1rem] relative -top-px align-baseline leading-none font-medium","hover:bg-(color:--chatcn-fill-active) hover:text-(color:--chatcn-fg) data-[popup-open]:bg-(color:--chatcn-fill-active) data-[popup-open]:text-(color:--chatcn-fg)"):$e("rounded-(--chatcn-radius-xs) text-[0.75rem]/[1rem] text-(color:--chatcn-fg-subtle) ms-px px-px leading-none font-medium","hover:text-(color:--chatcn-fg) data-[popup-open]:text-(color:--chatcn-fg)"),m)} {...v}>{a}</BS>;return <NS open={S} onOpenChange={R}>
    {r==="superscript"?<sup className="top-[-0.4em]">{M}</sup>:M}
    <jS>
      <eE side="top" sideOffset={6} collisionPadding={8} className="z-50">
        <tE data-slot="citation-card" className={$e("rounded-(--chatcn-radius-lg) bg-(color:--chatcn-surface) shadow-(--chatcn-shadow-md) w-80 max-w-[calc(100vw-1rem)] origin-(--transform-origin) p-3","ease-(--chatcn-ease-out) transition-[opacity,scale] duration-180","data-[starting-style]:scale-96 data-[starting-style]:opacity-0","data-[ending-style]:scale-98 data-[ending-style]:opacity-0 data-[ending-style]:duration-140","data-[instant]:transition-none motion-reduce:transition-opacity")}>
          <div className="flex min-w-0 items-center gap-2">
            <SourceTile source={u} className="size-4" />
            <span className="text-[0.75rem]/[1rem] text-(color:--chatcn-fg-subtle) min-w-0 flex-1 truncate">{T}</span>
            <span className="text-[0.75rem]/[1rem] text-(color:--chatcn-fg-subtle) font-medium tabular-nums">{a}</span>
          </div>
          <p className="text-[0.875rem]/[1.25rem] tracking-[-0.003em] text-(color:--chatcn-fg) mt-2 line-clamp-2 font-medium text-balance">{z}</p>
          {u.snippet?<p className="text-[0.8125rem]/[1.25rem] text-(color:--chatcn-fg-muted) mt-1 line-clamp-4 text-pretty">{fE(u.snippet,u.quote)}</p>:null}
          <div className="border-(color:--chatcn-border) -mx-1.5 mt-3 -mb-1.5 flex items-center gap-1 border-t pt-1.5">
            <a href={u.url} target="_blank" rel="noreferrer" className={$e(a0({variant:"ghost",size:"xs"}),"me-auto")}>
              <yE />
              Open source
            </a>
            <CopyButton value={u.url} label="Copy link" size="icon-xs" />
          </div>
        </tE>
      </eE>
    </jS>
  </NS>}

export function renderInline(a,u){const r=[];let s=0,f=0;for(const h of a.matchAll(rE)){const m=h.index??0;m>s&&r.push(a.slice(s,m)),s=m+h[0].length;const[,y,v,p,x,S,R]=h;if(y&&v)r.push(<a key={f++} href={v} target="_blank" rel="noreferrer" className={$e("text-(color:--chatcn-fg) decoration-(color:--chatcn-border-strong) underline decoration-1 underline-offset-[0.22em]","ease-(--chatcn-ease-standard) hover:decoration-(color:--chatcn-fg) chatcn-focus rounded-[2px] transition-[text-decoration-color] duration-150")}>{y}</a>);else if(p){const O=oE(p);r.push(<span key={f++} className="whitespace-nowrap">
    {O.map((T,z)=>{const M=u.sources[T-1],q=z>0?<sup aria-hidden="true" className="text-[0.75rem]/[1rem] text-(color:--chatcn-fg-subtle) top-[-0.4em]">,</sup>:null;return M?<>
        {q}
        <Citation index={T} source={M} variant="superscript" onClick={i(B=>u.onCite(T,B),"onClick")} />
      </>:<>
        {q}
        <sup>{T}</sup>
      </>})}
  </span>)}else x?r.push(<strong key={f++} className="text-(color:--chatcn-fg) font-semibold">{x}</strong>):S?r.push(<code key={f++} className="bg-(color:--chatcn-fill) rounded-(--chatcn-radius-xs) px-1 py-px font-mono text-[0.875em] whitespace-nowrap">{S}</code>):R&&r.push(<em key={f++}>{R}</em>)}return s<a.length&&r.push(a.slice(s)),r}

export function CopyMarkdownButton({getValue:a,onCopy:u}){const[r,s]=j.useState(!1);j.useEffect(()=>{if(!r)return;const h=window.setTimeout(()=>s(!1),1500);return()=>window.clearTimeout(h)},[r]);const f="absolute transition-[opacity,scale,filter] duration-150 ease-(--chatcn-ease-out)";return <Button size="sm" variant="outline" className="pointer-coarse:h-11" onClick={i(()=>{var m;const h=a();if(u){u(h),s(!0);return}(m=navigator.clipboard)==null||m.writeText(h).then(()=>s(!0))},"onClick")}>
    <span className="relative grid size-3.5 place-items-center">
      <$s className={$e(f,r?"scale-75 opacity-0 blur-[2px]":"scale-100 opacity-100")} />
      <Ps className={$e(f,r?"scale-100 opacity-100":"scale-75 opacity-0 blur-[2px]")} />
    </span>
    Copy as Markdown
    <span aria-live="polite" className="sr-only">{r?"Copied":""}</span>
  </Button>}

export function slugify(a){return a.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,64)||"report"}

const RE=[["path",{d:"M3.5 15v2.5a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3V15"}],["path",{d:"m7.5 10.5 3.09 3.09a2 2 0 0 0 2.82 0l3.09-3.09"}],["path",{d:"M12 3.5v7"}]],AE=lr("download",RE);

export function ReportBlock({block:a,ctx:u,caret:r}){if(typeof a=="string"||a.type==="p"){const s=typeof a=="string"?a:a.text;return <p className="text-pretty">
    {Ka(s,u)}
    {r}
  </p>}switch(a.type){case"h3":return <h3 className="text-[1rem]/[1.5rem] tracking-[-0.01em] text-(color:--chatcn-fg) mt-8 font-semibold text-balance">
    {a.text}
    {r}
  </h3>;case"list":{const s=a.ordered?"ol":"ul";return <updateCoordsIfClosed className={$e("flex flex-col gap-2 ps-6",a.ordered?"marker:text-(color:--chatcn-fg-subtle) list-decimal marker:tabular-nums":"marker:text-(color:--chatcn-fg-faint) list-disc")}>
    {a.items.map((f,h)=><li key={h} className="ps-1 text-pretty">
        {Ka(f,u)}
        {h===a.items.length-1?r:null}
      </li>)}
  </updateCoordsIfClosed>}case"quote":return <figure className="border-(color:--chatcn-border-strong) border-s-2 ps-5">
    <blockquote className="text-(color:--chatcn-fg) text-pretty [hanging-punctuation:first]">
      {Ka(a.text,u)}
      {a.cite?null:r}
    </blockquote>
    {a.cite?<figcaption className="text-[0.8125rem]/[1.25rem] text-(color:--chatcn-fg-subtle) mt-2">
        {Ka(a.cite,u)}
        {r}
      </figcaption>:null}
  </figure>;case"table":return <figure className="chatcn-scroll -mx-1 overflow-x-auto px-1">
    <table className="text-[0.875rem]/[1.25rem] tracking-[-0.003em] w-full border-collapse text-start tabular-nums">
      {a.caption?<caption className="text-[0.8125rem]/[1.25rem] text-(color:--chatcn-fg-subtle) mb-2 text-start">{a.caption}</caption>:null}
      <thead>
        <tr className="border-(color:--chatcn-border-strong) border-b">
          {a.head.map(s=><th key={s} scope="col" className="text-[0.8125rem]/[1.25rem] text-(color:--chatcn-fg-muted) py-2 pe-4 text-start align-bottom font-medium last:pe-0">{s}</th>)}
        </tr>
      </thead>
      <tbody>
        {a.rows.map((s,f)=><tr key={f} className="border-(color:--chatcn-border) border-b last:border-b-0">
            {s.map((h,m)=><td key={m} className={$e("py-2.5 pe-4 align-top text-pretty last:pe-0",m===0?"text-(color:--chatcn-fg) font-medium":"text-(color:--chatcn-fg-muted)")}>{Ka(h,u)}</td>)}
          </tr>)}
      </tbody>
    </table>
    {r}
  </figure>;case"node":return <div>{a.node}</div>}}

export function ResearchReport({title:a,dek:u,sections:r,sources:s,date:f,sourcesRead:h,streaming:m=!1,density:y="comfortable",toc:v=!0,actions:p,filename:x,onCopyMarkdown:S,onDownload:R,wordsPerMinute:O=230,className:T,...z}){const M=j.useId().replace(/:/g,""),q=j.useRef(null),B=i(b=>`${M}-${b}`,"sectionDomId"),Q=`${M}-sources`,ee=j.useMemo(()=>[...r.map(b=>b.id),...s.length>0&&!m?["__sources"]:[]],[r,s.length,m]),$=j.useCallback(b=>document.getElementById(b==="__sources"?Q:B(b)),[M,Q]),{activeId:Y,setActiveId:I}=iE({ids:ee,getElement:$,enabled:v}),[G,ie]=j.useState();j.useEffect(()=>{if(G===void 0)return;const b=window.setTimeout(()=>ie(void 0),1600);return()=>window.clearTimeout(b)},[G]);const re=j.useMemo(()=>uE(r,u),[r,u]),ye=Math.max(1,Math.round(re/O)),pe=i(()=>lE({title:a,dek:u,sections:r,sources:s}),"markdown"),de=i(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,"reduced"),ce=i((b,N)=>{b&&(b.scrollIntoView({behavior:N||de()?"auto":"smooth",block:"start"}),b.focus({preventScroll:!0}))},"jumpTo"),K={sources:s,onCite:i((b,N)=>{if(N.metaKey||N.ctrlKey||N.shiftKey||N.button!==0)return;N.preventDefault();const F=document.getElementById(`${M}-source-${b}`);ce(F,N.detail===0),ie(b)},"onCite")},w=r.length-1,P=i((b,N,F)=>m&&b===w&&N===F-1?<StreamingCaret activity={r} />:null,"caretFor"),_=y==="comfortable"?"text-[1rem]/[1.5rem] tracking-[-0.01em] leading-[1.625rem]":"text-[0.9375rem]/[1.5rem] tracking-[-0.006em]",ae=[...r.map(b=>({id:b.id,title:b.title})),...s.length>0&&!m?[{id:"__sources",title:"Sources"}]:[]];return <article ref={q} data-slot="research-report" data-streaming={m||void 0} aria-busy={m||void 0} className={$e("text-(color:--chatcn-fg) @container min-w-0",T)} {...z}>
    <div className={$e("grid min-w-0 grid-cols-1 gap-x-10",v&&"@3xl:grid-cols-[11rem_minmax(0,1fr)]")}>
      {v?<nav aria-label="Contents" data-slot="research-report-toc" className="sticky top-8 hidden self-start @3xl:block">
          <p className="text-[0.75rem]/[1rem] text-(color:--chatcn-fg-subtle) mb-3 font-medium">Contents</p>
          <ol className="flex flex-col">
            {ae.map(b=>{const N=b.id===Y;return <li key={b.id} className="ease-(--chatcn-ease-out-soft) transition-opacity duration-150 starting:opacity-0">
                <a href={`#${b.id==="__sources"?Q:B(b.id)}`} aria-current={N?"location":void 0} onClick={i(F=>{F.preventDefault(),I(b.id),ce($(b.id),F.detail===0)},"onClick")} className={$e("chatcn-focus text-[0.8125rem]/[1.25rem] -ms-px block border-s py-1.5 ps-3 text-pretty","ease-(--chatcn-ease-standard) transition-[color,border-color] duration-150",N?"border-(color:--chatcn-accent) text-(color:--chatcn-fg) font-medium":"border-(color:--chatcn-border) text-(color:--chatcn-fg-subtle) hover:text-(color:--chatcn-fg-muted) hover:border-(color:--chatcn-border-strong)")}>{b.title}</a>
              </li>})}
          </ol>
        </nav>:null}
      <div className="max-w-[68ch] min-w-0">
        <header className="flex flex-col gap-4 pb-2">
          <h1 className="text-[2rem]/[2.5rem] tracking-[-0.028em] text-(color:--chatcn-fg) font-semibold text-balance">{a}</h1>
          {u?<p className="text-[1.125rem]/[1.625rem] tracking-[-0.015em] text-(color:--chatcn-fg-muted) text-pretty">{Ka(u,K)}</p>:null}
          <div className="border-(color:--chatcn-border) mt-2 flex flex-wrap items-center gap-x-4 gap-y-3 border-y py-3">
            <p className="text-[0.8125rem]/[1.25rem] text-(color:--chatcn-fg-subtle) me-auto flex flex-wrap gap-x-1.5 tabular-nums">
              <span>{m?"Writing":`${ye} min read`}</span>
              <span aria-hidden="true">·</span>
              <span>
                {s.length}
                 
                {s.length===1?"source":"sources"}
                 cited
                {h&&h>s.length?` of ${h} read`:""}
              </span>
              {f?<>
                  <span aria-hidden="true">·</span>
                  <span>{f}</span>
                </>:null}
            </p>
            <div className="flex items-center gap-1.5">
              <CopyMarkdownButton getValue={pe} onCopy={S} />
              <Button size="sm" variant="outline" disabled={m} className="pointer-coarse:h-11" onClick={i(()=>{const b=pe();if(R)return R(b);const N=URL.createObjectURL(new Blob([b],{type:"text/markdown"})),F=document.createElement("a");F.href=N,F.download=`${x??TE(a)}.md`,F.click(),window.setTimeout(()=>URL.revokeObjectURL(N),1e3)},"onClick")}>
                <AE />
                Download
              </Button>
              {p}
            </div>
          </div>
        </header>
        <div className={$e(_,"text-(color:--chatcn-fg)")}>
          {r.map((b,N)=><section key={b.id} aria-labelledby={B(b.id)} className="ease-(--chatcn-ease-out-soft) transition-opacity duration-150 starting:opacity-0">
              <h2 id={B(b.id)} tabIndex={-1} className="text-[1.25rem]/[1.75rem] tracking-[-0.018em] text-(color:--chatcn-fg) mt-10 mb-4 scroll-mt-8 font-semibold text-balance outline-none">{b.title}</h2>
              <div className="flex flex-col gap-5">
                {b.blocks.map((F,J)=><ReportBlock key={J} block={F} ctx={K} caret={P(N,J,b.blocks.length)} />)}
                {m&&N===w&&b.blocks.length===0?<p><StreamingCaret status="waiting" /></p>:null}
              </div>
            </section>)}
        </div>
        {s.length>0&&!m?<section aria-labelledby={Q} className="mt-12">
            <h2 id={Q} tabIndex={-1} className="text-[1.25rem]/[1.75rem] tracking-[-0.018em] text-(color:--chatcn-fg) mb-3 scroll-mt-8 font-semibold outline-none">Sources</h2>
            <ol className="flex flex-col">
              {s.map((b,N)=>{const F=N+1,J=b.domain??nr(b.url);return <li key={b.id??b.url}>
                  <a id={`${M}-source-${F}`} href={b.url} target="_blank" rel="noreferrer" data-flash={G===F||void 0} className={$e("chatcn-focus rounded-(--chatcn-radius-md) -mx-2 grid scroll-mt-8 grid-cols-[1.5rem_1fr] gap-x-2 px-2 py-2.5","ease-(--chatcn-ease-standard) transition-colors duration-150","hover:bg-(color:--chatcn-fill-hover) data-[flash]:bg-(color:--chatcn-fill-active)")}>
                    <span className="text-[0.8125rem]/[1.25rem] text-(color:--chatcn-fg-subtle) pt-px text-end font-medium tabular-nums">{F}</span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-[0.875rem]/[1.25rem] tracking-[-0.003em] text-(color:--chatcn-fg) font-medium text-pretty">{b.title??J}</span>
                      <span className="flex min-w-0 items-center gap-1.5">
                        <SourceTile source={b} className="size-4" />
                        <span className="text-[0.75rem]/[1rem] text-(color:--chatcn-fg-subtle) truncate">{b.byline?`${b.byline} · ${J}`:J}</span>
                      </span>
                    </span>
                  </a>
                </li>})}
            </ol>
          </section>:null}
      </div>
    </div>
  </article>}

const CE="html,body{overflow:hidden}[data-fit-small] [data-fit-hide]{display:none!important}";

export function FitFrame({children:a,mode:u="scale",hideBelow:r=360,minWidth:s}){const f=j.useRef(null),[h,m]=j.useState(!1);j.useLayoutEffect(()=>{const v=f.current;if(!v)return;const p=i(()=>{const O=window.innerWidth,T=window.innerHeight;v.toggleAttribute("data-fit-small",T<r);const z=Math.max(v.offsetWidth,v.scrollWidth),M=Math.max(v.offsetHeight,v.scrollHeight),q=u==="scale"?Math.min(1,O/z,T/M):1;v.style.transform=q<1?`scale(${q})`:"",m(u==="crop"&&M>T+1)},"measure");p();const x=new ResizeObserver(p);x.observe(v);let S=0;const R=new MutationObserver(()=>{cancelAnimationFrame(S),S=requestAnimationFrame(p)});return R.observe(v,{subtree:!0,childList:!0,characterData:!0}),window.addEventListener("resize",p),()=>{x.disconnect(),R.disconnect(),cancelAnimationFrame(S),window.removeEventListener("resize",p)}},[u,r]);const y="linear-gradient(to bottom, #000 calc(100% - 40px), transparent)";return <div className="flex w-full justify-center overflow-hidden" style={{height:"100dvh",alignItems:u==="crop"?"flex-start":"center",maskImage:h?y:void 0,WebkitMaskImage:h?y:void 0}}>
    <style>{CE}</style>
    <div ref={f} className="w-full shrink-0" style={{transformOrigin:u==="crop"?"top center":"center",minWidth:s}}>{a}</div>
  </div>}

const zE="How long should a line of text be on screen?",_E="Print typography and screen studies agree more than they seem to. Long lines read slightly faster, shorter lines are preferred and understood just as well, so interfaces should default to about 65 characters.",NE=[{id:"summary",title:"Summary",blocks:["The common advice of 45 to 75 characters per line comes from print, where 66 characters is often called ideal [1]. Accessibility guidance sets a ceiling rather than a target: no more than 80 characters for Latin scripts [2].","Screen studies complicate the picture. Several experiments found that long lines of 95 to 100 characters were read faster [3, 4], yet comprehension did not improve and readers preferred shorter lines [4]. Speed alone is a poor goal for interface text, so comfort and preference should carry more weight.",{type:"list",items:["**Comfort:** readers prefer medium lines and find them easier to follow [4, 5].","**Speed:** long lines can be read slightly faster on screen, mostly because there are fewer line returns [3, 8].","**Comprehension:** most studies find no reliable difference between short and long lines [4, 7]."]}]},{id:"typography",title:"What typographers recommend",blocks:["Bringhurst treats 45 to 75 characters as satisfactory for a single column of text, with 66 characters, counting spaces, as the ideal [1]. Butterick widens the range to 45 to 90 characters and frames it as a limit on what the eye can track, not a precise optimum [6].",{type:"quote",text:"Anything from 45 to 75 characters is widely regarded as a satisfactory length of line for a single-column page set in a serifed text face in a text size.",cite:"Robert Bringhurst, The Elements of Typographic Style [1]"},"Baymard's usability research on retail and content sites lands in the same place and recommends 50 to 75 characters for body text [5]."]},{id:"screen-studies",title:"What the screen studies found",blocks:["Dyson and Haselgrove varied line length and reading speed on screen. A medium length of 55 characters supported comprehension well, while lines of about 100 characters were read faster [3]. An earlier study by Dyson and Kipping also found faster reading at 100 characters than at 25 [8].","Shaikh, Chaparro and Fox tested online news at 35, 55, 75 and 95 characters per line. The longest lines were read fastest, comprehension did not differ, and participants preferred the shorter and medium lengths [4].",{type:"table",caption:"Selected studies of line length on screen",head:["Study","Lengths tested","Read fastest","Takeaway"],rows:[["Dyson and Kipping, 1998 [8]","25 to 100","100","Fewer returns save time"],["Dyson and Haselgrove, 2001 [3]","25, 55, 100","100","55 understood best"],["Shaikh, Chaparro and Fox, 2005 [4]","35 to 95","95","Shorter lines preferred"]]},"Eye movement research explains part of the speed gain. Every line return is a long jump that often lands slightly off and needs a correction [9], so fewer returns save time. The same mechanism explains why very long lines feel tiring: the jump back gets harder to aim."]},{id:"tradeoffs",title:"Speed, comprehension and preference",blocks:["Nanavati and Bias reviewed the literature and concluded that the speed advantage of long lines is real but small, and that comprehension rarely changes with line length [7]. Preference, by contrast, is consistent across studies: people choose moderate lines.","For interface text, reading speed is rarely the bottleneck. People scan, stop and reread, so being able to find your place again matters more than words per minute."]},{id:"recommendations",title:"Recommendations for interfaces",blocks:[{type:"list",ordered:!0,items:["Set long-form prose such as reports and chat answers to about 65 to 70 characters. `max-width: 68ch` gets close, since `1ch` is the width of the zero glyph [10].","Treat 80 characters as a hard ceiling for paragraphs, which also meets WCAG 1.4.8 [2].","Allow shorter measures, down to about 45 characters, in side panels and narrow cards [1, 6].","Add line spacing as the measure grows, so the jump to the next line stays easy to aim [6]."]},"Tailwind's `max-w-prose` utility sets 65ch, a reasonable default that sits inside every range above [11]."]},{id:"open-questions",title:"Open questions",blocks:["Most studies used English text, desktop screens and short sessions. Little is known about long reading sessions on phones, where lines are often shorter than 45 characters by necessity, or about scripts other than Latin, where the WCAG limit halves to 40 glyphs for CJK [2]."]}],DE=[{url:"https://webtypography.net/2.1.2",title:"Choose a comfortable measure",byline:"Robert Bringhurst, The Elements of Typographic Style",snippet:"Anything from 45 to 75 characters is widely regarded as a satisfactory length of line for a single-column page set in a serifed text face in a text size. The 66-character line is widely regarded as ideal.",quote:"The 66-character line is widely regarded as ideal"},{url:"https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html",title:"Understanding Success Criterion 1.4.8: Visual Presentation",byline:"W3C",snippet:"For the visual presentation of blocks of text, a mechanism is available to achieve the following: width is no more than 80 characters or glyphs (40 if CJK).",quote:"width is no more than 80 characters or glyphs"},{url:"https://doi.org/10.1006/ijhc.2000.0442",title:"The influence of reading speed and line length on the effectiveness of reading from screen",byline:"Dyson and Haselgrove, 2001",snippet:"A medium line length of 55 characters per line appears to support effective reading at normal and fast speeds. Longer lines were read faster.",quote:"55 characters per line appears to support effective reading"},{url:"https://usabilitynews.org/the-effect-of-line-length-on-reading-online-news/",title:"The effect of line length on reading online news",byline:"Shaikh, Chaparro and Fox, 2005",snippet:"Passages with 95 characters per line were read fastest. Comprehension did not differ across line lengths, and participants preferred the shorter and medium lengths.",quote:"Comprehension did not differ across line lengths"},{url:"https://baymard.com/blog/line-length-readability",title:"Readability: the optimal line length",byline:"Baymard Institute",snippet:"Lines of text should be 50 to 75 characters long. Lines that are too long make it hard to find the start of the next line.",quote:"50 to 75 characters"},{url:"https://practicaltypography.com/line-length.html",title:"Line length",byline:"Matthew Butterick, Practical Typography",snippet:"Line length should average 45 to 90 characters, including spaces. Longer lines are harder to follow, so they need more line spacing.",quote:"45 to 90 characters"},{url:"https://journals.uc.edu/index.php/vl",title:"Optimal line length in reading: a literature review",byline:"Nanavati and Bias, 2005, Visible Language",snippet:"Across studies, longer lines tend to be read somewhat faster on screen, while comprehension shows little or no change and readers prefer moderate lengths."},{url:"https://journals.uc.edu/index.php/vl/issue/archive",title:"The effects of line length and method of movement on patterns of reading from screen",byline:"Dyson and Kipping, 1998, Visible Language",snippet:"Reading was faster at 100 characters per line than at 25. Fewer, longer lines meant less time spent moving between lines."},{url:"https://doi.org/10.1037/0033-2909.124.3.372",title:"Eye movements in reading and information processing: 20 years of research",byline:"Keith Rayner, 1998, Psychological Bulletin",snippet:"Return sweeps from the end of one line to the start of the next are often inaccurate and followed by a corrective saccade.",quote:"often inaccurate"},{url:"https://developer.mozilla.org/en-US/docs/Web/CSS/length",title:"length, CSS reference",byline:"MDN Web Docs",snippet:"ch represents the width, or more precisely the advance measure, of the glyph 0 (zero) in the element's font."},{url:"https://tailwindcss.com/docs/max-width",title:"max-width",byline:"Tailwind CSS documentation",snippet:"max-w-prose sets max-width: 65ch."}];

export function ResearchReportDemo(){return <section tabIndex={0} aria-label="Report" className="rounded-(--chatcn-radius-xl) bg-(color:--chatcn-card) shadow-(--chatcn-shadow-sm) chatcn-focus chatcn-scroll h-[680px] w-full max-w-5xl overflow-y-auto outline-none">
    <ResearchReport className="px-6 py-10 sm:px-10" title={zE} dek={_E} sections={NE} sources={DE} sourcesRead={64} date="Oct 21, 2026" />
  </section>}

export function MoreOn({slug:a,children:u}){return <p data-fit-hide={!0} className="text-[0.75rem]/[1rem] text-(color:--chatcn-fg-faint) text-center text-balance">
    {u}
     
    <a href={`https://chatcn.dev/docs/components/${a}`} target="_blank" rel="noopener" className="text-(color:--chatcn-fg-subtle) hover:text-(color:--chatcn-fg) underline underline-offset-2">chatcn.dev</a>
  </p>}

export function ResearchReportPreview(){return <FitFrame minWidth="38rem">
    <div className="flex w-full flex-col items-center justify-center gap-4 p-6">
      <div className="flex w-full max-w-2xl justify-center"><ResearchReportDemo /></div>
      <MoreOn slug="research-report">Long research answers with sources and a summary. On</MoreOn>
    </div>
  </FitFrame>}

export function App(){const u=new URL(window.location.href).searchParams.get("theme");return <wv defaultTheme={u||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </wv>}
