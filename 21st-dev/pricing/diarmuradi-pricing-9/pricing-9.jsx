/**
 * Toggleable Add-on Pricing (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: diarmuradi
 * Source: https://21st.dev/@diarmuradi/components/pricing-9
 * Detected Dependencies: react, react-dom, framer-motion, lucide-react, @radix-ui/react-primitives, next-themes
 * Discovered Symbols: copyInitialProps, mutablyMergeInto, isEventHandler, isPropsGetter, resolvePropsGetter, mergeEventHandlers, wrapEventHandler, makeEventPreventable, mergeClassNames, isSyntheticEvent, createFormatErrorMessage, useCompositeRootContext, useFocusableWhenDisabled, dispatchClickWithModifiers, useButton, isButtonElement, isValidLinkElement, useMergedRefs, useMergedRefsN, createForkRef, didChange, didChangeN, update, isReactVersionAtLeast, getReactElementRef, getStateAttributesProps, resolveClassName, resolveStyle, useRenderElement, useRenderElementProps, resolveRenderFunctionProps, unwrapLazyRenderProp, evaluateRenderProp, renderTag, toLucideIconData, isDefined, buildLucideIconNode, buildLucideIconForReact, createLucideIcon, Pricing, PricingDemo
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function copyInitialProps(n){const a={...n};for(const o in a){const r=a[o];Pb(o,r)&&(a[o]=$b(r))}return a}

export function mutablyMergeInto(n,a){if(!a)return n;for(const o in a){const r=a[o];switch(o){case"style":{n[o]=Bf(n.style,r);break}case"className":{n[o]=Wb(n.className,r);break}default:Pb(o,r)?n[o]=uR(n[o],r):n[o]=r}}return n}

export function isEventHandler(n,a){const o=n.charCodeAt(0),r=n.charCodeAt(1),c=n.charCodeAt(2);return o===111&&r===110&&c>=65&&c<=90&&(typeof a=="function"||typeof a>"u")}

export function isPropsGetter(n){return typeof n=="function"}

export function resolvePropsGetter(n,a){return Ad(n)?n(a):n??xd}

export function mergeEventHandlers(n,a){return a?n?(...o)=>{const r=o[0];if(Fb(r)){const d=r;Ho(d);const m=a(...o);return d.baseUIHandlerPrevented||n==null||n(...o),m}const c=a(...o);return n==null||n(...o),c}:$b(a):n}

function $b(n){return n&&((...a)=>{const o=a[0];return Fb(o)&&Ho(o),n(...a)})}

export function makeEventPreventable(n){return n.preventBaseUIHandler=()=>{n.baseUIHandlerPrevented=!0},n}

export function mergeClassNames(n,a){return a?n?a+" "+n:a:n}

export function isSyntheticEvent(n){return n!=null&&typeof n=="object"&&"nativeEvent"in n}

export function createFormatErrorMessage(n,a){return l(function(r,...c){const d=new URL(n);return d.searchParams.set("code",r.toString()),c.forEach(m=>d.searchParams.append("args[]",m)),`${a} error #${r}; visit ${d} for the full message.`},"formatErrorMessage")}

const fR=cR("https://base-ui.com/production-error","Base UI"),dR=O.createContext(void 0);

export function useCompositeRootContext(n=!1){const a=O.useContext(dR);if(a===void 0&&!n)throw new Error(fR(16));return a}

export function useFocusableWhenDisabled(n){const{focusableWhenDisabled:a,disabled:o,composite:r=!1,tabIndex:c=0,isNativeButton:d}=n,m=r&&a!==!1,h=r&&a===!1;return{props:O.useMemo(()=>{const p={onKeyDown(v){o&&a&&v.key!=="Tab"&&v.preventDefault()}};return r||(p.tabIndex=c,!d&&o&&(p.tabIndex=a?c:-1)),(d&&(a||m)||!d&&o)&&(p["aria-disabled"]=o),d&&(!a||h)&&(p.disabled=o),p},[r,o,a,m,h,d,c])}}

export function dispatchClickWithModifiers(n,a,{detail:o=0}={}){n.dispatchEvent(new(Zb(n)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,shiftKey:a.shiftKey,ctrlKey:a.ctrlKey,altKey:a.altKey,metaKey:a.metaKey}))}

export function useButton(n={}){const{disabled:a=!1,focusableWhenDisabled:o,tabIndex:r=0,native:c=!0,composite:d}=n,m=O.useRef(null),h=hR(!0),g=d??h!==void 0,{props:p}=mR({focusableWhenDisabled:o,disabled:a,composite:g,tabIndex:r,isNativeButton:c}),v=O.useCallback(()=>{const E=m.current;Vc(E)&&g&&a&&p.disabled===void 0&&E.disabled&&(E.disabled=!1)},[a,p.disabled,g]);sR(v,[v]);const S=O.useCallback((E={})=>{const{onClick:A,onMouseDown:_,onKeyUp:z,onKeyDown:j,onPointerDown:Z,...G}=E;return Td({onClick(B){if(a){B.preventDefault();return}A==null||A(B)},onMouseDown(B){a||_==null||_(B)},onKeyDown(B){if(a||(Ho(B),j==null||j(B),B.baseUIHandlerPrevented))return;const Q=B.target===B.currentTarget,I=B.currentTarget,K=Vc(I),k=!c&&gR(I),F=Q&&(c?K:!k),gt=B.key==="Enter",yt=B.key===" ",ct=I.getAttribute("role"),Dt=(ct==null?void 0:ct.startsWith("menuitem"))||ct==="option"||ct==="gridcell";if(Q&&g&&yt){if(B.defaultPrevented&&Dt)return;B.preventDefault(),(!c||K)&&(B.preventBaseUIHandler(),_c(I,B));return}if(!F||c||!yt&&!gt){Q&&k&&yt&&B.preventDefault();return}B.defaultPrevented||(B.preventDefault(),gt&&(B.preventBaseUIHandler(),_c(I,B)))},onKeyUp(B){if(!a){if(Ho(B),z==null||z(B),B.target===B.currentTarget&&c&&g&&Vc(B.currentTarget)&&B.key===" "){B.preventDefault();return}B.baseUIHandlerPrevented||B.target===B.currentTarget&&!c&&!g&&!B.defaultPrevented&&B.key===" "&&(B.preventBaseUIHandler(),_c(B.currentTarget,B))}},onPointerDown(B){if(a){B.preventDefault();return}Z==null||Z(B)}},c?{type:"button"}:{role:"button"},p,G)},[a,p,g,c]),x=eR(E=>{m.current=E,v()});return{getButtonProps:S,buttonRef:x}}

export function isButtonElement(n){return Kb(n)&&n.tagName==="BUTTON"}

export function isValidLinkElement(n){return Kb(n)&&n.tagName==="A"&&!!n.href}

export function useMergedRefs(n,a,o,r){const c=Sd(Ib).current;return vR(c,n,a,o,r)&&t1(c,[n,a,o,r]),c.callback}

export function useMergedRefsN(n){const a=Sd(Ib).current;return bR(a,n)&&t1(a,n),a.callback}

export function createForkRef(){return{callback:null,cleanup:null,refs:[]}}

export function didChange(n,a,o,r,c){return n.refs[0]!==a||n.refs[1]!==o||n.refs[2]!==r||n.refs[3]!==c}

export function didChangeN(n,a){return n.refs.length!==a.length||n.refs.some((o,r)=>o!==a[r])}

export function update(n,a){if(n.refs=a,a.every(o=>o==null)){n.callback=null;return}n.callback=o=>{if(n.cleanup&&(n.cleanup(),n.cleanup=null),o!=null){const r=Array(a.length).fill(null);for(let c=0;c<a.length;c+=1){const d=a[c];if(d!=null)switch(typeof d){case"function":{const m=d(o);typeof m=="function"&&(r[c]=m);break}case"object":{d.current=o;break}}}n.cleanup=()=>{for(let c=0;c<a.length;c+=1){const d=a[c];if(d!=null)switch(typeof d){case"function":{const m=r[c];typeof m=="function"?m():d(null);break}case"object":{d.current=null;break}}}}}}}

const SR=parseInt(O.version,10);

export function isReactVersionAtLeast(n){return SR>=n}

export function getReactElementRef(n){if(!O.isValidElement(n))return null;const a=n,o=a.props;return(xR(19)?o==null?void 0:o.ref:a.ref)??null}

const zs=Object.freeze({});

export function getStateAttributesProps(n,a){const o={};for(const r in n){const c=n[r];if(a!=null&&a.hasOwnProperty(r)){const d=a[r](c);d!=null&&Object.assign(o,d);continue}c===!0?o[`data-${r.toLowerCase()}`]="":c&&(o[`data-${r.toLowerCase()}`]=c.toString())}return o}

export function resolveClassName(n,a){return typeof n=="function"?n(a):n}

export function resolveStyle(n,a){return typeof n=="function"?n(a):n}

export function useRenderElement(n,a,o={}){let r=a.render;o.enabled!==!1&&(r=CR(r));const c=MR(a,o,r);if(o.enabled===!1)return null;const d=o.state??zs;return zR(n,r,c,d)}

export function useRenderElementProps(n,a,o){const{className:r,style:c}=n,{state:d=zs,ref:m,props:h,stateAttributesMapping:g,enabled:p=!0}=a,v=p?AR(r,d):void 0,S=p?ER(c,d):void 0,x=p?TR(d,g):zs,E=p&&h?RR(h):void 0,A=p?Bf(x,E)??{}:zs;return typeof document<"u"&&(p?Array.isArray(m)?A.ref=yR([A.ref,Dv(o),...m]):A.ref=Rv(A.ref,Dv(o),m):Rv(null,null)),p?(v!==void 0&&(A.className=Wb(A.className,v)),S!==void 0&&(A.style=Bf(A.style,S)),A):zs}

export function resolveRenderFunctionProps(n){return Array.isArray(n)?lR(n):Td(void 0,n)}

const DR=Symbol.for("react.lazy");

export function unwrapLazyRenderProp(n){if((n==null?void 0:n.$$typeof)!==DR)return n;const a=O.Children.toArray(n)[0];return O.isValidElement(a)?a:n}

export function evaluateRenderProp(n,a,o,r){if(a){if(typeof a=="function")return a(o,r);const c=Td(o,a.props);return c.ref=o.ref,O.cloneElement(a,c)}return OR(n,o)}

export function renderTag(n,a){return O.createElement("button",{type:"button",...a,key:a.key})}

const _R=O.forwardRef(l(function(a,o){const{render:r,className:c,disabled:d=!1,focusableWhenDisabled:m=!1,nativeButton:h=!0,style:g,...p}=a,{getButtonProps:v,buttonRef:S}=pR({disabled:d,focusableWhenDisabled:m,native:h});return wR("button",a,{state:{disabled:d},ref:[o,S],props:[p,v]})},"Button2")),VR=cd(["group/button relative inline-flex shrink-0 items-center justify-center rounded-lg bg-clip-padding text-sm font-medium whitespace-nowrap transition duration-200 ease-out outline-none select-none focus-visible:outline-none","bg-primary text-primary-foreground ring-1 ring-primary","dark:bg-foreground dark:text-background dark:ring-foreground","disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground disabled:ring-0 disabled:before:hidden disabled:after:hidden","enabled:aria-invalid:bg-destructive enabled:aria-invalid:text-white enabled:aria-invalid:ring-destructive","[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4","**:relative **:z-10 [&_svg]:relative [&_svg]:z-10","before:pointer-events-none before:absolute before:inset-0 before:z-10 before:rounded-[inherit] before:bg-linear-to-b before:from-white/12 before:to-transparent before:mask-[linear-gradient(#fff_0_0),linear-gradient(#fff_0_0)] before:mask-exclude before:[mask-clip:content-box,border-box] before:p-px before:content-[''] before:[-webkit-mask-composite:xor]","dark:before:from-muted-foreground/30 dark:before:to-transparent","after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-linear-to-b after:from-white after:to-transparent after:opacity-[.16] after:transition after:duration-200 after:ease-out after:content-['']","hover:after:opacity-[.24] focus-visible:after:opacity-[.24] active:after:opacity-[.24]"],{variants:{size:{default:"h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",xs:"h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3",sm:"h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3.5",lg:"h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",icon:"size-8","icon-xs":"size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3","icon-sm":"size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg","icon-lg":"size-9"}},defaultVariants:{size:"default"}}),e1=O.forwardRef(l(function({className:a,size:o="default",render:r,nativeButton:c,children:d,...m},h){const g=!!r;return <_R ref={h} data-slot="fancy-button" nativeButton={g?!1:c} render={r} className={Gs(VR({size:o}),a)} {...m}>{d}</_R>},"FancyButton2"));

e1.displayName="FancyButton";

const NR=l(n=>n==null?void 0:n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),"toKebabCase");

export function toLucideIconData(n,a,o=[]){if(a==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:NR(n),size:24,node:a,...o.length>0?{aliases:o}:{}}}

const UR=l(n=>{let a="",o=!1;for(const r of n){if(r==="-"||r==="_"||r<=" "){o=a.length>0;continue}a.length===0?a+=r.toLowerCase():a+=o?r.toUpperCase():r,o=!1}return a},"toCamelCase");

const jR=l(n=>{const a=UR(n);return a.charAt(0).toUpperCase()+a.slice(1)},"toPascalCase");

const Uf=l((...n)=>n.filter((a,o,r)=>!!a&&a.trim()!==""&&r.indexOf(a)===o).join(" ").trim(),"mergeClasses");

const Ai={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};

export function isDefined(n){return n!=null}

export function buildLucideIconNode(n,a={}){var x,E;const o=a.attributeNames??{},r=l(A=>o[A]??A,"getAttributeName"),c=n.size??n.width??Ai.width,d=n.size??n.height??Ai.height,m=((x=n.aliases)==null?void 0:x.filter(A=>typeof A=="string"&&A.trim()!=="").map(A=>`lucide-${A}`))??[],h=[...n.name?[`lucide-${n.name}`]:[],...m],g=((E=a.className)==null?void 0:E.split(" ").filter(Boolean))??[],p=a.includeDefaultClasses===!1?Uf(...g):Uf("lucide",...h,...g),v=a.absoluteStrokeWidth?Number(a.strokeWidth??Ai["stroke-width"])*Number(n.size??n.width??Ai.width)/Number(a.size??a.width??Ai.width):a.strokeWidth??Ai["stroke-width"];return["svg",{...Object.entries(Ai).reduce((A,[_,z])=>(A[r(_)]=z,A),{}),..."color"in a&&a.color&&{[r("stroke")]:a.color},..."size"in a&&Nc(a.size)&&{[r("width")]:a.size,[r("height")]:a.size},..."width"in a&&Nc(a.width)&&{[r("width")]:a.width},..."height"in a&&Nc(a.height)&&{[r("height")]:a.height},[r("stroke-width")]:v,...p&&{[r("class")]:p},[r("viewBox")]:`0 0 ${c} ${d}`,...a.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in a&&a.attributes},n.node.map(A=>{const[_,z,j]=A,Z=a.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...z}:z;return j?[_,Z,j]:[_,Z]})]}

export function buildLucideIconForReact(n,a={}){return LR(n,{...a,attributeNames:{...a.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}

const HR=l(n=>{for(const a in n)if(a.startsWith("aria-")||a==="role"||a==="title")return!0;return!1},"hasA11yProp"),YR=O.createContext({}),GR=l(()=>O.useContext(YR),"useLucideContext"),qR=O.forwardRef(({color:n,size:a,width:o,height:r,strokeWidth:c,absoluteStrokeWidth:d,nonScalingStroke:m,className:h="",children:g,iconNode:p=[],icon:v={node:p,aliases:[],size:24},...S},x)=>{const{size:E=24,strokeWidth:A=2,absoluteStrokeWidth:_=!1,nonScalingStroke:z=!1,color:j="currentColor",className:Z=""}=GR()??{},G=!!g||HR(S),[B,Q,I=[]]=kR(v,{color:n??j,width:o??a??E,height:r??a??E,strokeWidth:c??A,absoluteStrokeWidth:d??_,nonScalingStroke:m??z,className:Uf(Z,h),hasA11yProp:G,attributes:S});return O.createElement(B,{ref:x,...Q},[...I.map(([K,k])=>O.createElement(K,k)),...Array.isArray(g)?g:[g]])});

export function createLucideIcon(n,a=[],o=[]){const r=typeof n=="string"?BR(n,a,o):n,c=O.forwardRef(({className:d,...m},h)=>O.createElement(qR,{ref:h,icon:r,className:d,...m}));return r.name&&(c.displayName=jR(r.name)),c}

const n1={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};

n1.node;

const XR=ni(n1);

const i1={name:"chart-line",size:24,node:[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"m19 9-5 5-4-4-3 3",key:"2osh9i"}]],aliases:["line-chart"]};

i1.node;

const ZR=ni(i1);

const a1={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};

a1.node;

const KR=ni(a1);

const s1={name:"code",size:24,node:[["path",{d:"m16 18 6-6-6-6",key:"eg8j8"}],["path",{d:"m8 6-6 6 6 6",key:"ppft3o"}]]};

s1.node;

const QR=ni(s1);

const l1={name:"database",size:24,node:[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]};

l1.node;

const PR=ni(l1);

const o1={name:"lock",size:24,node:[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]};

o1.node;

const JR=ni(o1);

const r1={name:"repeat",size:24,node:[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}]]};

r1.node;

const $R=ni(r1);

const u1={name:"settings",size:24,node:[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};

u1.node;

const WR=ni(u1),FR={initial:{opacity:0,y:10,filter:"blur(4px)",scale:.98},animate:l(n=>({opacity:1,y:0,filter:"blur(0px)",scale:1,transition:{delay:n*.03,type:"spring",damping:22,stiffness:280}}),"animate"),exit:{opacity:0,y:-10,filter:"blur(4px)",scale:.98,transition:{duration:.14}}},IR=[{id:"analytics",label:"Analytics engine",icon:<ZR className="size-4" />,price:15,enabled:!0},{id:"api",label:"API gateway",icon:<QR className="size-4" />,price:20,enabled:!0},{id:"storage",label:"Cloud storage (100 GB)",icon:<PR className="size-4" />,price:10,enabled:!1},{id:"automation",label:"Workflow automation",icon:<$R className="size-4" />,price:25,enabled:!1},{id:"security",label:"Advanced security",icon:<JR className="size-4" />,price:30,enabled:!1},{id:"custom",label:"Custom integrations",icon:<WR className="size-4" />,price:20,enabled:!1}],tD=["Unlimited team members","Core dashboard access","Email support","5 GB base storage"],Bc=29;

export function Pricing(){const[n,a]=O.useState(IR),o=Bc+n.filter(d=>d.enabled).reduce((d,m)=>d+m.price,0),r=o.toString().split(""),c=l(d=>{a(m=>m.map(h=>h.id===d?{...h,enabled:!h.enabled}:h))},"toggleFeature");return <section aria-label="Pricing" className="mx-auto w-full max-w-4xl">
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-4 text-center">
        <Badge variant="secondary" className="w-fit">Build your plan</Badge>
        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Only pay for what you need</h2>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Start with a base plan and add modules as your infrastructure grows. Full flexibility, zero waste.
        </p>
      </div>
      <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-6 rounded-4xl bg-card p-8 shadow-elevated-lg">
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-medium text-foreground">Add-on modules</h3>
            <p className="text-sm text-muted-foreground">Toggle the features you need. Price updates in real-time.</p>
          </div>
          <div className="flex flex-col gap-4">
            {n.map(d=><div key={d.id} className="flex items-center justify-between gap-4 rounded-lg p-2">
                <zb type="button" variant="ghost" onClick={l(()=>c(d.id),"onClick")} className="h-auto flex-1 justify-start rounded-lg px-0 py-0 hover:bg-transparent">
                  <div className="flex items-center gap-3 text-left">
                    <div className={`flex size-9 items-center justify-center rounded-full transition-colors ${d.enabled?"bg-primary text-primary-foreground":"bg-muted text-muted-foreground"}`}>{d.icon}</div>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-foreground">{d.label}</span>
                      <span className="text-start text-xs text-muted-foreground">
                        +$
                        {d.price}
                        /mo
                      </span>
                    </div>
                  </div>
                </zb>
                <Xb checked={d.enabled} onCheckedChange={l(()=>c(d.id),"onCheckedChange")} />
              </div>)}
          </div>
        </div>
        <div className="flex flex-col gap-6 rounded-4xl bg-muted p-8">
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-medium text-foreground">Your plan</h3>
            <p className="text-sm text-muted-foreground">
              Base plan + 
              {n.filter(d=>d.enabled).length}
               add-ons selected
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-baseline gap-1">
              <span className="text-7xl font-semibold tracking-tight text-foreground">$</span>
              <j2 mode="popLayout">
                {r.map((d,m)=><Uw.span key={`${o}-${d}-${m}`} variants={FR} initial="initial" animate="animate" exit="exit" custom={m} className="inline-block text-7xl font-semibold tracking-tight text-foreground">{d}</Uw.span>)}
              </j2>
              <span key="period" className="text-xl text-muted-foreground">/month</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Base: $
              {Bc}
               + Add-ons: $
              {o-Bc}
            </p>
          </div>
          <e1 size="lg" className="w-full">
            Start free trial
            <XR />
          </e1>
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-foreground">Always included</p>
            <ul className="flex flex-col gap-3">
              {tD.map(d=><li key={d} className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary"><KR className="size-3 text-primary-foreground" /></div>
                  <span className="text-sm text-muted-foreground">{d}</span>
                </li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>}

export function PricingDemo(){return <div className="flex min-h-screen w-full items-center justify-center bg-background p-8"><Pricing /></div>}

export function App(){const a=new URL(window.location.href).searchParams.get("theme");return <Zx defaultTheme={a||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </Zx>}
