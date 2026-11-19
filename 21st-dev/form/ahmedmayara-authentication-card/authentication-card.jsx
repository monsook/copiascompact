/**
 * Authentication Card (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: ahmedmayara
 * Source: https://21st.dev/@ahmedmayara/components/authentication-card
 * Detected Dependencies: react, react-dom, lucide-react, @radix-ui/react-primitives, next-themes
 * Discovered Symbols: cn, setRef, composeRefs, useComposedRefs, createContextScope, composeContextScopes, composeEventHandlers, useControllableState, useUncontrolledState, isFunction$1, usePrevious, useSize, useStateMachine, usePresence, getAnimationName, getElementRef$1, createSlot, createSlotClone, isSlottable, mergeProps, getElementRef, CheckboxProvider, isFunction, isIndeterminate, getState, isValidOrientation, DemoOne
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn(...f){return $0(Id(f))}

const rm=q.forwardRef(({className:f,...s},m)=><div ref={m} className={Tl("rounded-lg border bg-card text-card-foreground shadow-sm",f)} {...s} />);

rm.displayName="Card";

const sm=q.forwardRef(({className:f,...s},m)=><div ref={m} className={Tl("flex flex-col space-y-1.5 p-6",f)} {...s} />);

sm.displayName="CardHeader";

const dm=q.forwardRef(({className:f,...s},m)=><h3 ref={m} className={Tl("text-2xl font-semibold leading-none tracking-tight",f)} {...s} />);

dm.displayName="CardTitle";

const mm=q.forwardRef(({className:f,...s},m)=><p ref={m} className={Tl("text-sm text-muted-foreground",f)} {...s} />);

mm.displayName="CardDescription";

const hm=q.forwardRef(({className:f,...s},m)=><div ref={m} className={Tl("p-6 pt-0",f)} {...s} />);

hm.displayName="CardContent";

const F0=q.forwardRef(({className:f,...s},m)=><div ref={m} className={Tl("flex items-center p-6 pt-0",f)} {...s} />);

F0.displayName="CardFooter";

export function setRef(f,s){if(typeof f=="function")return f(s);f!=null&&(f.current=s)}

export function composeRefs(...f){return s=>{let m=!1;const r=f.map(y=>{const x=Vd(y,s);return!m&&typeof x=="function"&&(m=!0),x});if(m)return()=>{for(let y=0;y<r.length;y++){const x=r[y];typeof x=="function"?x():Vd(f[y],null)}}}}

export function useComposedRefs(...f){return q.useCallback(vm(...f),f)}

export function createContextScope(f,s=[]){let m=[];function r(x,O){const C=q.createContext(O),T=m.length;m=[...m,O];const b=i(B=>{var rt;const{scope:w,children:P,...F}=B,lt=((rt=w==null?void 0:w[f])==null?void 0:rt[T])||C,ft=q.useMemo(()=>F,Object.values(F));return <lt.Provider value={ft}>{P}</lt.Provider>},"Provider");b.displayName=x+"Provider";function N(B,w){var lt;const P=((lt=w==null?void 0:w[f])==null?void 0:lt[T])||C,F=q.useContext(P);if(F)return F;if(O!==void 0)return O;throw new Error(`\`${B}\` must be used within \`${x}\``)}return i(N,"useContext2"),[b,N]}i(r,"createContext3");const y=i(()=>{const x=m.map(O=>q.createContext(O));return i(function(C){const T=(C==null?void 0:C[f])||x;return q.useMemo(()=>({[`__scope${f}`]:{...C,[f]:T}}),[C,T])},"useScope")},"createScope");return y.scopeName=f,[r,I0(y,...s)]}

export function composeContextScopes(...f){const s=f[0];if(f.length===1)return s;const m=i(()=>{const r=f.map(y=>({useScope:y(),scopeName:y.scopeName}));return i(function(x){const O=r.reduce((C,{useScope:T,scopeName:b})=>{const B=T(x)[`__scope${b}`];return{...C,...B}},{});return q.useMemo(()=>({[`__scope${s.scopeName}`]:O}),[O])},"useComposedScopes")},"createScope");return m.scopeName=s.scopeName,m}

export function composeEventHandlers(f,s,{checkForDefaultPrevented:m=!0}={}){return i(function(y){if(f==null||f(y),m===!1||!y.defaultPrevented)return s==null?void 0:s(y)},"handleEvent")}

var ei=globalThis!=null&&globalThis.document?q.useLayoutEffect:()=>{},ty=i0[" useInsertionEffect ".trim().toString()]||ei;

export function useControllableState({prop:f,defaultProp:s,onChange:m=i(()=>{},"onChange"),caller:r}){const[y,x,O]=ey({defaultProp:s,onChange:m}),C=f!==void 0,T=C?f:y;{const N=q.useRef(f!==void 0);q.useEffect(()=>{const B=N.current;B!==C&&console.warn(`${r} is changing from ${B?"controlled":"uncontrolled"} to ${C?"controlled":"uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`),N.current=C},[C,r])}const b=q.useCallback(N=>{var B;if(C){const w=ay(N)?N(f):N;w!==f&&((B=O.current)==null||B.call(O,w))}else x(N)},[C,f,x,O]);return[T,b]}

export function useUncontrolledState({defaultProp:f,onChange:s}){const[m,r]=q.useState(f),y=q.useRef(m),x=q.useRef(s);return ty(()=>{x.current=s},[s]),q.useEffect(()=>{var O;y.current!==m&&((O=x.current)==null||O.call(x,m),y.current=m)},[m,y]),[m,r,x]}

export function isFunction$1(f){return typeof f=="function"}

export function usePrevious(f){const s=q.useRef({value:f,previous:f});return q.useMemo(()=>(s.current.value!==f&&(s.current.previous=s.current.value,s.current.value=f),s.current.previous),[f])}

export function useSize(f){const[s,m]=q.useState(void 0);return ei(()=>{if(f){m({width:f.offsetWidth,height:f.offsetHeight});const r=new ResizeObserver(y=>{if(!Array.isArray(y)||!y.length)return;const x=y[0];let O,C;if("borderBoxSize"in x){const T=x.borderBoxSize,b=Array.isArray(T)?T[0]:T;O=b.inlineSize,C=b.blockSize}else O=f.offsetWidth,C=f.offsetHeight;m({width:O,height:C})});return r.observe(f,{box:"border-box"}),()=>r.unobserve(f)}else m(void 0)},[f]),s}

export function useStateMachine(f,s){return q.useReducer((m,r)=>s[m][r]??m,f)}

var ym=i(f=>{const{present:s,children:m}=f,r=cy(s),y=typeof m=="function"?m({present:r.isPresent}):q.Children.only(m),x=Cf(r.ref,fy(y));return typeof m=="function"||r.isPresent?q.cloneElement(y,{ref:x}):null},"Presence");

ym.displayName="Presence";

export function usePresence(f){const[s,m]=q.useState(),r=q.useRef(null),y=q.useRef(f),x=q.useRef("none"),O=f?"mounted":"unmounted",[C,T]=iy(O,{mounted:{UNMOUNT:"unmounted",ANIMATION_OUT:"unmountSuspended"},unmountSuspended:{MOUNT:"mounted",ANIMATION_END:"unmounted"},unmounted:{MOUNT:"mounted"}});return q.useEffect(()=>{const b=Iu(r.current);x.current=C==="mounted"?b:"none"},[C]),ei(()=>{const b=r.current,N=y.current;if(N!==f){const w=x.current,P=Iu(b);f?T("MOUNT"):P==="none"||(b==null?void 0:b.display)==="none"?T("UNMOUNT"):T(N&&w!==P?"ANIMATION_OUT":"UNMOUNT"),y.current=f}},[f,T]),ei(()=>{if(s){let b;const N=s.ownerDocument.defaultView??window,B=i(P=>{const lt=Iu(r.current).includes(CSS.escape(P.animationName));if(P.target===s&&lt&&(T("ANIMATION_END"),!y.current)){const ft=s.style.animationFillMode;s.style.animationFillMode="forwards",b=N.setTimeout(()=>{s.style.animationFillMode==="forwards"&&(s.style.animationFillMode=ft)})}},"handleAnimationEnd"),w=i(P=>{P.target===s&&(x.current=Iu(r.current))},"handleAnimationStart");return s.addEventListener("animationstart",w),s.addEventListener("animationcancel",B),s.addEventListener("animationend",B),()=>{N.clearTimeout(b),s.removeEventListener("animationstart",w),s.removeEventListener("animationcancel",B),s.removeEventListener("animationend",B)}}else T("ANIMATION_END")},[s,T]),{isPresent:["mounted","unmountSuspended"].includes(C),ref:q.useCallback(b=>{r.current=b?getComputedStyle(b):null,m(b)},[])}}

export function getAnimationName(f){return(f==null?void 0:f.animationName)||"none"}

export function getElementRef$1(f){var r,y;let s=(r=Object.getOwnPropertyDescriptor(f.props,"ref"))==null?void 0:r.get,m=s&&"isReactWarning"in s&&s.isReactWarning;return m?f.ref:(s=(y=Object.getOwnPropertyDescriptor(f,"ref"))==null?void 0:y.get,m=s&&"isReactWarning"in s&&s.isReactWarning,m?f.props.ref:f.props.ref||f.ref)}

Fd();

export function createSlot(f){const s=ry(f),m=q.forwardRef((r,y)=>{const{children:x,...O}=r,C=q.Children.toArray(x),T=C.find(dy);if(T){const b=T.props.children,N=C.map(B=>B===T?q.Children.count(b)>1?q.Children.only(null):q.isValidElement(b)?b.props.children:null:B);return <formatProdErrorMessage {...O} ref={y}>{q.isValidElement(b)?q.cloneElement(b,void 0,N):null}</formatProdErrorMessage>}return <formatProdErrorMessage {...O} ref={y}>{x}</formatProdErrorMessage>});return m.displayName=`${f}.Slot`,m}

var oy=gm("Slot");

export function createSlotClone(f){const s=q.forwardRef((m,r)=>{const{children:y,...x}=m;if(q.isValidElement(y)){const O=hy(y),C=my(x,y.props);return y.type!==q.Fragment&&(C.ref=r?vm(r,O):O),q.cloneElement(y,C)}return q.Children.count(y)>1?q.Children.only(null):null});return s.displayName=`${f}.SlotClone`,s}

var sy=Symbol("radix.slottable");

export function isSlottable(f){return q.isValidElement(f)&&typeof f.type=="function"&&"__radixId"in f.type&&f.type.__radixId===sy}

export function mergeProps(f,s){const m={...s};for(const r in s){const y=f[r],x=s[r];/^on[A-Z]/.test(r)?y&&x?m[r]=(...C)=>{const T=x(...C);return y(...C),T}:y&&(m[r]=y):r==="style"?m[r]={...y,...x}:r==="className"&&(m[r]=[y,x].filter(Boolean).join(" "))}return{...f,...m}}

export function getElementRef(f){var r,y;let s=(r=Object.getOwnPropertyDescriptor(f.props,"ref"))==null?void 0:r.get,m=s&&"isReactWarning"in s&&s.isReactWarning;return m?f.ref:(s=(y=Object.getOwnPropertyDescriptor(f,"ref"))==null?void 0:y.get,m=s&&"isReactWarning"in s&&s.isReactWarning,m?f.props.ref:f.props.ref||f.ref)}

var vy=["a","button","div","form","h2","h3","img","input","label","li","nav","ol","p","select","span","svg","ul"],qn=vy.reduce((f,s)=>{const m=gm(`Primitive.${s}`),r=q.forwardRef((y,x)=>{const{asChild:O,...C}=y,T=O?m:s;return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),<findCurrentFiberUsingSlowPath {...C} ref={x} />});return r.displayName=`Primitive.${s}`,{...f,[s]:r}},{}),ai="Checkbox",[yy,Qy]=P0(ai),[gy,Hf]=yy(ai);

export function CheckboxProvider(f){const{__scopeCheckbox:s,checked:m,children:r,defaultChecked:y,disabled:x,form:O,name:C,onCheckedChange:T,required:b,value:N="on",internal_do_not_use_render:B}=f,[w,P]=ly({prop:m,defaultProp:y??!1,onChange:T,caller:ai}),[F,lt]=q.useState(null),[ft,rt]=q.useState(null),St=q.useRef(!1),At=F?!!O||!!F.closest("form"):!0,Rt={checked:w,disabled:x,setChecked:P,control:F,setControl:lt,name:C,form:O,value:N,hasConsumerStoppedPropagationRef:St,required:b,defaultChecked:Oe(y)?!1:y,isFormControl:At,bubbleInput:ft,setBubbleInput:rt};return <gy scope={s} {...Rt}>{py(B)?B(Rt):r}</gy>}

var bm="CheckboxTrigger",pm=q.forwardRef(({__scopeCheckbox:f,onKeyDown:s,onClick:m,...r},y)=>{const{control:x,value:O,disabled:C,checked:T,required:b,setControl:N,setChecked:B,hasConsumerStoppedPropagationRef:w,isFormControl:P,bubbleInput:F}=Hf(bm,f),lt=Cf(y,N),ft=q.useRef(T);return q.useEffect(()=>{const rt=x==null?void 0:x.form;if(rt){const St=i(()=>B(ft.current),"reset");return rt.addEventListener("reset",St),()=>rt.removeEventListener("reset",St)}},[x,B]),<qn.button type="button" role="checkbox" aria-checked={Oe(T)?"mixed":T} aria-required={b} data-state={Tm(T)} data-disabled={C?"":void 0} disabled={C} value={O} {...r} ref={lt} onKeyDown={Ld(s,rt=>{rt.key==="Enter"&&rt.preventDefault()})} onClick={Ld(m,rt=>{B(St=>Oe(St)?!0:!St),F&&P&&(w.current=rt.isPropagationStopped(),w.current||rt.stopPropagation())})} />});

pm.displayName=bm;

var jf=q.forwardRef((f,s)=>{const{__scopeCheckbox:m,name:r,checked:y,defaultChecked:x,required:O,disabled:C,value:T,onCheckedChange:b,form:N,...B}=f;return <CheckboxProvider __scopeCheckbox={m} checked={y} defaultChecked={x} disabled={C} required={O} onCheckedChange={b} name={r} form={N} value={T} internal_do_not_use_render={i(({isFormControl:w})=><>
      <pm {...B} ref={s} __scopeCheckbox={m} />
      {w&&<Am __scopeCheckbox={m} />}
    </>,"internal_do_not_use_render")} />});

jf.displayName=ai;

var Sm="CheckboxIndicator",xm=q.forwardRef((f,s)=>{const{__scopeCheckbox:m,forceMount:r,...y}=f,x=Hf(Sm,m);return <ym present={r||Oe(x.checked)||x.checked===!0}>
    <qn.span data-state={Tm(x.checked)} data-disabled={x.disabled?"":void 0} {...y} ref={s} style={{pointerEvents:"none",...f.style}} />
  </ym>});

xm.displayName=Sm;

var Em="CheckboxBubbleInput",Am=q.forwardRef(({__scopeCheckbox:f,...s},m)=>{const{control:r,hasConsumerStoppedPropagationRef:y,checked:x,defaultChecked:O,required:C,disabled:T,name:b,value:N,form:B,bubbleInput:w,setBubbleInput:P}=Hf(Em,f),F=Cf(m,P),lt=ny(x),ft=uy(r);q.useEffect(()=>{const St=w;if(!St)return;const At=window.HTMLInputElement.prototype,I=Object.getOwnPropertyDescriptor(At,"checked").set,Mt=!y.current;if(lt!==x&&I){const Ut=new Event("click",{bubbles:Mt});St.indeterminate=Oe(x),I.call(St,Oe(x)?!1:x),St.dispatchEvent(Ut)}},[w,lt,x,y]);const rt=q.useRef(Oe(x)?!1:x);return <qn.input type="checkbox" aria-hidden={!0} defaultChecked={O??rt.current} required={C} disabled={T} name={b} value={N} form={B} {...s} tabIndex={-1} ref={F} style={{...s.style,...ft,position:"absolute",pointerEvents:"none",opacity:0,margin:0,transform:"translateX(-100%)"}} />});

Am.displayName=Em;

export function isFunction(f){return typeof f=="function"}

export function isIndeterminate(f){return f==="indeterminate"}

export function getState(f){return Oe(f)?"indeterminate":f?"checked":"unchecked"}

const Sy=i(f=>f.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),"toKebabCase"),xy=i(f=>f.replace(/^([A-Z])|[\s-_]+(\w)/g,(s,m,r)=>r?r.toUpperCase():m.toLowerCase()),"toCamelCase"),Kd=i(f=>{const s=xy(f);return s.charAt(0).toUpperCase()+s.slice(1)},"toPascalCase"),zm=i((...f)=>f.filter((s,m,r)=>!!s&&s.trim()!==""&&r.indexOf(s)===m).join(" ").trim(),"mergeClasses"),Ey=i(f=>{for(const s in f)if(s.startsWith("aria-")||s==="role"||s==="title")return!0},"hasA11yProp");

var Ay={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};

const Ty=q.forwardRef(({color:f="currentColor",size:s=24,strokeWidth:m=2,absoluteStrokeWidth:r,className:y="",children:x,iconNode:O,...C},T)=>q.createElement("svg",{ref:T,...Ay,width:s,height:s,stroke:f,strokeWidth:r?Number(m)*24/Number(s):m,className:zm("lucide",y),...!x&&!Ey(C)&&{"aria-hidden":"true"},...C},[...O.map(([b,N])=>q.createElement(b,N)),...Array.isArray(x)?x:[x]]));

const qf=i((f,s)=>{const m=q.forwardRef(({className:r,...y},x)=>q.createElement(Ty,{ref:x,iconNode:s,className:zm(`lucide-${Sy(Kd(f))}`,`lucide-${f}`,r),...y}));return m.displayName=Kd(f),m},"createLucideIcon");

const zy=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],My=qf("check",zy);

const Oy=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],_y=qf("eye-off",Oy);

const Ry=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Ny=qf("eye",Ry),Mm=q.forwardRef(({className:f,...s},m)=><jf ref={m} className={Tl("peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",f)} {...s}>
    <xm className={Tl("flex items-center justify-center text-current")}><My className="h-4 w-4" /></xm>
  </jf>);

Mm.displayName=jf.displayName;

const Rf=q.forwardRef(({className:f,type:s,...m},r)=><input type={s} className={Tl("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",f)} ref={r} {...m} />);

Rf.displayName="Input";

var Dy="Label",Om=q.forwardRef((f,s)=><qn.label {...f} ref={s} onMouseDown={i(m=>{var y;m.target.closest("button, input, select, textarea")||((y=f.onMouseDown)==null||y.call(f,m),!m.defaultPrevented&&m.detail>1&&m.preventDefault())},"onMouseDown")} />);

Om.displayName=Dy;

var _m=Om;

const kd=i(f=>typeof f=="boolean"?`${f}`:f===0?"0":f,"falsyToString"),Jd=Id,Rm=i((f,s)=>m=>{var r;if((s==null?void 0:s.variants)==null)return Jd(f,m==null?void 0:m.class,m==null?void 0:m.className);const{variants:y,defaultVariants:x}=s,O=Object.keys(y).map(b=>{const N=m==null?void 0:m[b],B=x==null?void 0:x[b];if(N===null)return null;const w=kd(N)||kd(B);return y[b][w]}),C=m&&Object.entries(m).reduce((b,N)=>{let[B,w]=N;return w===void 0||(b[B]=w),b},{}),T=s==null||(r=s.compoundVariants)===null||r===void 0?void 0:r.reduce((b,N)=>{let{class:B,className:w,...P}=N;return Object.entries(P).every(F=>{let[lt,ft]=F;return Array.isArray(ft)?ft.includes({...x,...C}[lt]):{...x,...C}[lt]===ft})?[...b,B,w]:b},[]);return Jd(f,O,T,m==null?void 0:m.class,m==null?void 0:m.className)},"cva"),Uy=Rm("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"),ti=q.forwardRef(({className:f,...s},m)=><_m ref={m} className={Tl(Uy(),f)} {...s} />);

ti.displayName=_m.displayName;

var Cy="Separator",Wd="horizontal",Hy=["horizontal","vertical"],Nm=q.forwardRef((f,s)=>{const{decorative:m,orientation:r=Wd,...y}=f,x=jy(r)?r:Wd,C=m?{role:"none"}:{"aria-orientation":x==="vertical"?x:void 0,role:"separator"};return <qn.div data-orientation={x} {...C} {...y} ref={s} />});

Nm.displayName=Cy;

export function isValidOrientation(f){return Hy.includes(f)}

var Dm=Nm;

const Um=q.forwardRef(({className:f,orientation:s="horizontal",decorative:m=!0,...r},y)=><Dm ref={y} decorative={m} orientation={s} className={Tl("shrink-0 bg-border",s==="horizontal"?"h-[1px] w-full":"h-full w-[1px]",f)} {...r} />);

Um.displayName=Dm.displayName;

const qy=Rm("inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-destructive-foreground hover:bg-destructive/90",outline:"border border-input bg-background hover:bg-accent hover:text-accent-foreground",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-10 px-4 py-2",sm:"h-9 rounded-md px-3",lg:"h-11 rounded-md px-8",icon:"h-10 w-10"}},defaultVariants:{variant:"default",size:"default"}}),Nf=q.forwardRef(({className:f,variant:s,size:m,asChild:r=!1,...y},x)=>{const O=r?oy:"button";return <initTailwindMerge className={Tl(qy({variant:s,size:m,className:f}))} ref={x} {...y} />});

Nf.displayName="Button";

const By=i(({color:f="currentColor",size:s=24,className:m,...r})=>li.createElement("svg",{viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",width:s,height:s,fill:f,...r,className:"remixicon "+(m||"")},li.createElement("path",{d:"M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22H4ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13Z"})),"Of"),Yy=i(()=>{const[f,s]=q.useState(!1),m=i(()=>s(r=>!r),"toggleVisibility");return <rm className="flex w-full max-w-[440px] shadow-none flex-col gap-6 p-5 md:p-8">
    <sm className="flex flex-col items-center gap-2">
      <div className="relative flex size-[68px] shrink-0 items-center justify-center rounded-full backdrop-blur-xl md:size-24 before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-b before:from-neutral-500 before:to-transparent before:opacity-10">
        <div className="relative z-10 flex size-12 items-center justify-center rounded-full bg-background dark:bg-muted/80 shadow-xs ring-1 ring-inset ring-border md:size-16"><By className="size-6 text-muted-foreground/80 md:size-8" /></div>
      </div>
      <div className="flex flex-col space-y-1.5 text-center">
        <dm className="md:text-xl font-medium">Sign in to your account</dm>
        <mm className="tracking-[-0.006em]">Enter your credentials to access your account.</mm>
      </div>
    </sm>
    <Um />
    <hm className="p-0">
      <form className="flex flex-col gap-4">
        <div className="flex flex-col gap-2.5">
          <ti htmlFor="email">Email</ti>
          <Rf id="email" placeholder="Enter your email" className="rounded-lg" />
        </div>
        <div className="flex flex-col gap-2.5">
          <ti htmlFor="password">Password</ti>
          <div className="relative">
            <Rf id="password" className="pe-9 rounded-lg" placeholder="Password" type={f?"text":"password"} />
            <button className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" type="button" onClick={m} aria-label={f?"Hide password":"Show password"} aria-pressed={f} aria-controls="password">{f?<_y size={16} aria-hidden="true" />:<Ny size={16} aria-hidden="true" />}</button>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-start gap-2">
            <Mm id="keep-me-logged-in" />
            <ti htmlFor="keep-me-logged-in" className="block cursor-pointer">Keep me logged in</ti>
          </div>
          <Nf variant="link" size="sm" className="p-0">Forgot password?</Nf>
        </div>
        <Nf type="button" className="w-full">Continue</Nf>
      </form>
    </hm>
  </rm>},"Component");

export function DemoOne(){return <Yy />}

export function App(){const s=new URL(window.location.href).searchParams.get("theme");return <v0 defaultTheme={s||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </v0>}
