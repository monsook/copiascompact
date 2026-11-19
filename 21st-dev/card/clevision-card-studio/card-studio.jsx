/**
 * Card Studio (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: clevision
 * Source: https://21st.dev/@clevision/components/card-studio
 * Detected Dependencies: react, react-dom, lucide-react, @radix-ui/react-primitives, next-themes
 * Discovered Symbols: cn, setRef, composeRefs, createSlot, createSlotClone, isSlottable, mergeProps, getElementRef, createContextScope, composeContextScopes, useCallbackRef, requireUseSyncExternalStoreShim_production, requireShim, useIsHydrated, subscribe, resolveLoadingStatus, useImageLoadingStatus, Badge, DemoOne, App$1
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn(...f){return J0(sm(f))}

const Tl=Z.forwardRef(({className:f,...m},d)=><div ref={d} className={nl("rounded-lg border bg-card text-card-foreground shadow-sm",f)} {...m} />);

Tl.displayName="Card";

const Dl=Z.forwardRef(({className:f,...m},d)=><div ref={d} className={nl("flex flex-col space-y-1.5 p-6",f)} {...m} />);

Dl.displayName="CardHeader";

const zl=Z.forwardRef(({className:f,...m},d)=><h3 ref={d} className={nl("text-2xl font-semibold leading-none tracking-tight",f)} {...m} />);

zl.displayName="CardTitle";

const De=Z.forwardRef(({className:f,...m},d)=><p ref={d} className={nl("text-sm text-muted-foreground",f)} {...m} />);

De.displayName="CardDescription";

const Ml=Z.forwardRef(({className:f,...m},d)=><div ref={d} className={nl("p-6 pt-0",f)} {...m} />);

Ml.displayName="CardContent";

const Ie=Z.forwardRef(({className:f,...m},d)=><div ref={d} className={nl("flex items-center p-6 pt-0",f)} {...m} />);

Ie.displayName="CardFooter";

const W0=i(()=><Tl className="border-primary max-w-md gap-0 bg-transparent shadow-none">
    <Dl><zl>Creative Clash</zl></Dl>
    <Ml>
      Step into a space where design skills are tested, ideas come alive, and only the boldest concepts win the spotlight.
    </Ml>
  </Tl>,"CardOutlineDemo"),$0=Object.freeze(Object.defineProperty({__proto__:null,default:W0},Symbol.toStringTag,{value:"Module"})),F0=i(()=><Tl className="bg-primary/20 max-w-md gap-0">
    <Dl><zl>Design Throwdown</zl></Dl>
    <Ml>
      Where passion, pressure, and pixels collide—push your creativity to the edge and show what you are made of.
    </Ml>
  </Tl>,"CardSoftDemo"),I0=Object.freeze(Object.defineProperty({__proto__:null,default:F0},Symbol.toStringTag,{value:"Module"}));

export function setRef(f,m){if(typeof f=="function")return f(m);f!=null&&(f.current=m)}

export function composeRefs(...f){return m=>{let d=!1;const r=f.map(A=>{const T=Id(A,m);return!d&&typeof T=="function"&&(d=!0),T});if(d)return()=>{for(let A=0;A<r.length;A++){const T=r[A];typeof T=="function"?T():Id(f[A],null)}}}}

export function createSlot(f){const m=ly(f),d=Z.forwardRef((r,A)=>{const{children:T,...j}=r,H=Z.Children.toArray(T),_=H.find(ay);if(_){const p=_.props.children,U=H.map(q=>q===_?Z.Children.count(p)>1?Z.Children.only(null):Z.isValidElement(p)?p.props.children:null:q);return <is {...j} ref={A}>{Z.isValidElement(p)?Z.cloneElement(p,void 0,U):null}</is>}return <is {...j} ref={A}>{T}</is>});return d.displayName=`${f}.Slot`,d}

var ty=Sm("Slot");

export function createSlotClone(f){const m=Z.forwardRef((d,r)=>{const{children:A,...T}=d;if(Z.isValidElement(A)){const j=uy(A),H=ny(T,A.props);return A.type!==Z.Fragment&&(H.ref=r?P0(r,j):j),Z.cloneElement(A,H)}return Z.Children.count(A)>1?Z.Children.only(null):null});return m.displayName=`${f}.SlotClone`,m}

var ey=Symbol("radix.slottable");

export function isSlottable(f){return Z.isValidElement(f)&&typeof f.type=="function"&&"__radixId"in f.type&&f.type.__radixId===ey}

export function mergeProps(f,m){const d={...m};for(const r in m){const A=f[r],T=m[r];/^on[A-Z]/.test(r)?A&&T?d[r]=(...H)=>{const _=T(...H);return A(...H),_}:A&&(d[r]=A):r==="style"?d[r]={...A,...T}:r==="className"&&(d[r]=[A,T].filter(Boolean).join(" "))}return{...f,...d}}

export function getElementRef(f){var r,A;let m=(r=Object.getOwnPropertyDescriptor(f.props,"ref"))==null?void 0:r.get,d=m&&"isReactWarning"in m&&m.isReactWarning;return d?f.ref:(m=(A=Object.getOwnPropertyDescriptor(f,"ref"))==null?void 0:A.get,d=m&&"isReactWarning"in m&&m.isReactWarning,d?f.props.ref:f.props.ref||f.ref)}

const Pd=i(f=>typeof f=="boolean"?`${f}`:f===0?"0":f,"falsyToString"),tm=sm,Lf=i((f,m)=>d=>{var r;if((m==null?void 0:m.variants)==null)return tm(f,d==null?void 0:d.class,d==null?void 0:d.className);const{variants:A,defaultVariants:T}=m,j=Object.keys(A).map(p=>{const U=d==null?void 0:d[p],q=T==null?void 0:T[p];if(U===null)return null;const L=Pd(U)||Pd(q);return A[p][L]}),H=d&&Object.entries(d).reduce((p,U)=>{let[q,L]=U;return L===void 0||(p[q]=L),p},{}),_=m==null||(r=m.compoundVariants)===null||r===void 0?void 0:r.reduce((p,U)=>{let{class:q,className:L,...ct}=U;return Object.entries(ct).every(I=>{let[P,ot]=I;return Array.isArray(ot)?ot.includes({...T,...H}[P]):{...T,...H}[P]===ot})?[...p,q,L]:p},[]);return tm(f,j,_,d==null?void 0:d.class,d==null?void 0:d.className)},"cva"),iy=Lf("inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-destructive-foreground hover:bg-destructive/90",outline:"border border-input bg-background hover:bg-accent hover:text-accent-foreground",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-10 px-4 py-2",sm:"h-9 rounded-md px-3",lg:"h-11 rounded-md px-8",icon:"h-10 w-10"}},defaultVariants:{variant:"default",size:"default"}}),Yl=Z.forwardRef(({className:f,variant:m,size:d,asChild:r=!1,...A},T)=>{const j=r?ty:"button";return <initTailwindMerge className={nl(iy({variant:m,size:d,className:f}))} ref={T} {...A} />});

Yl.displayName="Button";

const cy=i(()=><Tl className="max-w-lg py-0 sm:flex-row sm:gap-0">
    <Ml className="grow-1 px-0">
      <img src="https://cdn.21st.dev/assets/mirror/bc/bc34b62dfeb6fed58b6207a07900c2c9290ebe3fac311c6a1228e84a9a7d3d3c.png" alt="Banner" className="size-full rounded-l-xl" />
    </Ml>
    <div className="sm:min-w-54">
      <Dl className="pt-6">
        <zl>Dreamy Colorwave Gradient</zl>
        <De>A smooth blend of vibrant pinks, purples, and blues for a magical touch.</De>
      </Dl>
      <Ie className="gap-3 py-6">
        <Yl className="bg-transparent bg-gradient-to-br from-purple-500 to-pink-500 text-white focus-visible:ring-pink-600/20">Explore More</Yl>
      </Ie>
    </div>
  </Tl>,"CardHorizontalDemo"),fy=Object.freeze(Object.defineProperty({__proto__:null,default:cy},Symbol.toStringTag,{value:"Module"}));

const sy=i(f=>f.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),"toKebabCase"),ry=i(f=>f.replace(/^([A-Z])|[\s-_]+(\w)/g,(m,d,r)=>r?r.toUpperCase():d.toLowerCase()),"toCamelCase"),lm=i(f=>{const m=ry(f);return m.charAt(0).toUpperCase()+m.slice(1)},"toPascalCase"),xm=i((...f)=>f.filter((m,d,r)=>!!m&&m.trim()!==""&&r.indexOf(m)===d).join(" ").trim(),"mergeClasses"),oy=i(f=>{for(const m in f)if(m.startsWith("aria-")||m==="role"||m==="title")return!0},"hasA11yProp");

var dy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};

const my=Z.forwardRef(({color:f="currentColor",size:m=24,strokeWidth:d=2,absoluteStrokeWidth:r,className:A="",children:T,iconNode:j,...H},_)=>Z.createElement("svg",{ref:_,...dy,width:m,height:m,stroke:f,strokeWidth:r?Number(d)*24/Number(m):d,className:xm("lucide",A),...!T&&!oy(H)&&{"aria-hidden":"true"},...H},[...j.map(([p,U])=>Z.createElement(p,U)),...Array.isArray(T)?T:[T]]));

const si=i((f,m)=>{const d=Z.forwardRef(({className:r,...A},T)=>Z.createElement(my,{ref:T,iconNode:m,className:xm(`lucide-${sy(lm(f))}`,`lucide-${f}`,r),...A}));return d.displayName=lm(f),d},"createLucideIcon");

const hy=[["path",{d:"M12 2a10 10 0 0 1 7.38 16.75",key:"175t95"}],["path",{d:"M12 8v8",key:"napkw2"}],["path",{d:"M16 12H8",key:"1fr5h0"}],["path",{d:"M2.5 8.875a10 10 0 0 0-.5 3",key:"1vce0s"}],["path",{d:"M2.83 16a10 10 0 0 0 2.43 3.4",key:"o3fkw4"}],["path",{d:"M4.636 5.235a10 10 0 0 1 .891-.857",key:"1szpfk"}],["path",{d:"M8.644 21.42a10 10 0 0 0 7.631-.38",key:"9yhvd4"}]],vy=si("circle-fading-plus",hy);

const yy=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]],gy=si("heart",yy);

const by=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Vn=si("star",by);

const py=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Sy=si("x",py),xy=i(()=>{const[f,m]=Z.useState(!0);return f?<Tl className="relative max-w-lg shadow-none">
    <Yl variant="ghost" size="icon" onClick={i(()=>m(!1),"onClick")} className="absolute top-2 right-2 rounded-full">
      <Sy />
      <span className="sr-only">Close</span>
    </Yl>
    <Dl><zl className="text-center">Have a project in mind</zl></Dl>
    <Ml className="flex flex-col gap-4 text-center">
      <p>
        Let's discuss! Our Assistant team is excited to hear about your projects, ideas and questions. 
      </p>
      <Yl>Contact Our Team</Yl>
    </Ml>
  </Tl>:null},"CardActionDemo"),Ay=Object.freeze(Object.defineProperty({__proto__:null,default:xy},Symbol.toStringTag,{value:"Module"})),Ey=i(()=><Tl className="max-w-md pt-0">
    <Ml className="px-0">
      <img src="https://cdn.21st.dev/assets/mirror/18/186d37aed4cc8ad6ec5fd29501accafb216915415e607b2a17759d017387bd0f.png" alt="Banner" className="aspect-video h-70 rounded-t-xl object-cover" />
    </Ml>
    <Dl>
      <zl>Ethereal Swirl Gradient</zl>
      <De>Smooth, flowing gradients blending rich reds and blues in an abstract swirl.</De>
    </Dl>
    <Ie className="gap-3 max-sm:flex-col max-sm:items-stretch">
      <Yl>Explore More</Yl>
      <Yl variant="outline">Download Now</Yl>
    </Ie>
  </Tl>,"CardTopImageDemo"),_y=Object.freeze(Object.defineProperty({__proto__:null,default:Ey},Symbol.toStringTag,{value:"Module"})),Ty=i(()=><Tl className="max-w-md pb-0">
    <Dl>
      <zl>Fluid Gradient Flow</zl>
      <De>A vibrant and abstract background with smooth gradient curves.</De>
    </Dl>
    <Ml className="px-0">
      <img src="https://cdn.21st.dev/assets/mirror/c4/c42f8a5ef909381b7bdcec2504764dce0d99a75267eac2225ecf84879e39eb31.png" alt="Banner" className="aspect-video h-70 rounded-b-xl object-cover" />
    </Ml>
  </Tl>,"CardBottomImageDemo"),zy=Object.freeze(Object.defineProperty({__proto__:null,default:Ty},Symbol.toStringTag,{value:"Module"}));

export function createContextScope(f,m=[]){let d=[];function r(T,j){const H=Z.createContext(j),_=d.length;d=[...d,j];const p=i(q=>{var Gt;const{scope:L,children:ct,...I}=q,P=((Gt=L==null?void 0:L[f])==null?void 0:Gt[_])||H,ot=Z.useMemo(()=>I,Object.values(I));return <P.Provider value={ot}>{ct}</P.Provider>},"Provider");p.displayName=T+"Provider";function U(q,L){var P;const ct=((P=L==null?void 0:L[f])==null?void 0:P[_])||H,I=Z.useContext(ct);if(I)return I;if(j!==void 0)return j;throw new Error(`\`${q}\` must be used within \`${T}\``)}return i(U,"useContext2"),[p,U]}i(r,"createContext3");const A=i(()=>{const T=d.map(j=>Z.createContext(j));return i(function(H){const _=(H==null?void 0:H[f])||T;return Z.useMemo(()=>({[`__scope${f}`]:{...H,[f]:_}}),[H,_])},"useScope")},"createScope");return A.scopeName=f,[r,Oy(A,...m)]}

export function composeContextScopes(...f){const m=f[0];if(f.length===1)return m;const d=i(()=>{const r=f.map(A=>({useScope:A(),scopeName:A.scopeName}));return i(function(T){const j=r.reduce((H,{useScope:_,scopeName:p})=>{const q=_(T)[`__scope${p}`];return{...H,...q}},{});return Z.useMemo(()=>({[`__scope${m.scopeName}`]:j}),[j])},"useComposedScopes")},"createScope");return d.scopeName=m.scopeName,d}

export function useCallbackRef(f){const m=Z.useRef(f);return Z.useEffect(()=>{m.current=f}),Z.useMemo(()=>(...d)=>{var r;return(r=m.current)==null?void 0:r.call(m,...d)},[])}

var Bf=globalThis!=null&&globalThis.document?Z.useLayoutEffect:()=>{};

cm();

var jy=["a","button","div","form","h2","h3","img","input","label","li","nav","ol","p","select","span","svg","ul"],ri=jy.reduce((f,m)=>{const d=Sm(`Primitive.${m}`),r=Z.forwardRef((A,T)=>{const{asChild:j,...H}=A,_=j?d:m;return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),<checkIfSnapshotChanged {...H} ref={T} />});return r.displayName=`Primitive.${m}`,{...f,[m]:r}},{}),Uf={exports:{}},Cf={};

var em;

export function requireUseSyncExternalStoreShim_production(){if(em)return Cf;em=1;var f=fi();function m(q,L){return q===L&&(q!==0||1/q===1/L)||q!==q&&L!==L}i(m,"is");var d=typeof Object.is=="function"?Object.is:m,r=f.useState,A=f.useEffect,T=f.useLayoutEffect,j=f.useDebugValue;function H(q,L){var ct=L(),I=r({inst:{value:ct,getSnapshot:L}}),P=I[0].inst,ot=I[1];return T(function(){P.value=ct,P.getSnapshot=L,_(P)&&ot({inst:P})},[q,ct,L]),A(function(){return _(P)&&ot({inst:P}),q(function(){_(P)&&ot({inst:P})})},[q]),j(ct),ct}i(H,"useSyncExternalStore$2");function _(q){var L=q.getSnapshot;q=q.value;try{var ct=L();return!d(q,ct)}catch{return!0}}i(_,"checkIfSnapshotChanged");function p(q,L){return L()}i(p,"useSyncExternalStore$1");var U=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?p:H;return Cf.useSyncExternalStore=f.useSyncExternalStore!==void 0?f.useSyncExternalStore:U,Cf}

var am;

export function requireShim(){return am||(am=1,Uf.exports=Ry()),Uf.exports}

var Uy=Dy();

export function useIsHydrated(){return Uy.useSyncExternalStore(Hy,()=>!0,()=>!1)}

export function subscribe(){return()=>{}}

var Zf="Avatar",[wy,ig]=My(Zf),[qy,Am]=wy(Zf),Em=Z.forwardRef((f,m)=>{const{__scopeAvatar:d,...r}=f,[A,T]=Z.useState("idle");return <qy scope={d} imageLoadingStatus={A} onImageLoadingStatusChange={T}><ri.span {...r} ref={m} /></qy>});

Em.displayName=Zf;

var _m="AvatarImage",Tm=Z.forwardRef((f,m)=>{const{__scopeAvatar:d,src:r,onLoadingStatusChange:A=i(()=>{},"onLoadingStatusChange"),...T}=f,j=Am(_m,d),H=By(r,T),_=Ny(p=>{A(p),j.onImageLoadingStatusChange(p)});return Bf(()=>{H!=="idle"&&_(H)},[H,_]),H==="loaded"?<ri.img {...T} ref={m} src={r} />:null});

Tm.displayName=_m;

var zm="AvatarFallback",Mm=Z.forwardRef((f,m)=>{const{__scopeAvatar:d,delayMs:r,...A}=f,T=Am(zm,d),[j,H]=Z.useState(r===void 0);return Z.useEffect(()=>{if(r!==void 0){const _=window.setTimeout(()=>H(!0),r);return()=>window.clearTimeout(_)}},[r]),j&&T.imageLoadingStatus!=="loaded"?<ri.span {...A} ref={m} />:null});

Mm.displayName=zm;

export function resolveLoadingStatus(f,m){return f?m?(f.src!==m&&(f.src=m),f.complete&&f.naturalWidth>0?"loaded":"loading"):"error":"idle"}

export function useImageLoadingStatus(f,{referrerPolicy:m,crossOrigin:d}){const r=Cy(),A=Z.useRef(null),T=r?(A.current||(A.current=new window.Image),A.current):null,[j,H]=Z.useState(()=>nm(T,f));return Bf(()=>{H(nm(T,f))},[T,f]),Bf(()=>{const _=i(q=>()=>{H(q)},"updateStatus");if(!T)return;const p=_("loaded"),U=_("error");return T.addEventListener("load",p),T.addEventListener("error",U),m&&(T.referrerPolicy=m),typeof d=="string"&&(T.crossOrigin=d),()=>{T.removeEventListener("load",p),T.removeEventListener("error",U)}},[T,d,m]),j}

var Om=Em,Nm=Tm,jm=Mm;

const Ga=Z.forwardRef(({className:f,...m},d)=><Om ref={d} className={nl("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",f)} {...m} />);

Ga.displayName=Om.displayName;

const Ya=Z.forwardRef(({className:f,...m},d)=><Nm ref={d} className={nl("aspect-square h-full w-full",f)} {...m} />);

Ya.displayName=Nm.displayName;

const Xa=Z.forwardRef(({className:f,...m},d)=><jm ref={d} className={nl("flex h-full w-full items-center justify-center rounded-full bg-muted",f)} {...m} />);

Xa.displayName=jm.displayName;

const Gy=[{src:"https://cdn.21st.dev/assets/mirror/2f/2fcafa6e39ea7272850e186aa5d39db75cba438a6a1194b908bc5a1385dd41bf.png",fallback:"OS",name:"Olivia Sparks"},{src:"https://cdn.21st.dev/assets/mirror/79/79d0a07346424d3ca0fd8850624b410cf9c115262b36426ef875f6dfda226242.png",fallback:"HL",name:"Howard Lloyd"},{src:"https://cdn.21st.dev/assets/mirror/ec/ec81be4cc810190ce4d240fcc57295965c5cebaa8751558595ade91eb62c09a4.png",fallback:"HR",name:"Hallie Richards"},{src:"https://cdn.21st.dev/assets/mirror/7c/7ceb72f7fcb0798a3d72f071c2bfe1251de0d16007bc9ad20f246dde57d5d092.png",fallback:"JW",name:"Jenny Wilson"}],Yy=i(()=><Tl className="max-w-md">
    <Dl>
      <zl>Meeting Notes</zl>
      <De>Transcript from the meeting with the client.</De>
    </Dl>
    <Ml className="text-sm">
      <p>Client requested dashboard redesign with focus on mobile responsiveness.</p>
      <ol className="mt-4 flex list-decimal flex-col gap-2 pl-6">
        <li>New analytics widgets for daily/weekly metrics</li>
        <li>Simplified navigation menu</li>
        <li>Dark mode support</li>
        <li>Timeline: 6 weeks</li>
        <li>Follow-up meeting scheduled for next Tuesday</li>
      </ol>
    </Ml>
    <Ie>
      <div className="flex -space-x-2 hover:space-x-1">
        {Gy.map((f,m)=><Ga key={m} className="ring-background ring-2 transition-all duration-300 ease-in-out">
            <Ya src={f.src} alt={f.name} />
            <Xa className="text-xs">{f.fallback}</Xa>
          </Ga>)}
      </div>
    </Ie>
  </Tl>,"CardMeetingNotesDemo"),Xy=Object.freeze(Object.defineProperty({__proto__:null,default:Yy},Symbol.toStringTag,{value:"Module"})),Qy=i(()=><Tl className="w-full max-w-lg">
    <Dl><zl>Meeting Notes</zl></Dl>
    <Ml className="grid gap-4 sm:grid-cols-2">
      <div className="flex items-center gap-4">
        <vy />
        <span className="text-sm font-semibold">Invite Member </span>
      </div>
      <div className="flex items-center gap-4">
        <Ga>
          <Ya src="https://cdn.21st.dev/assets/mirror/ec/ec81be4cc810190ce4d240fcc57295965c5cebaa8751558595ade91eb62c09a4.png" alt="Hallie Richards" />
          <Xa className="text-xs">JA</Xa>
        </Ga>
        <div className="flex flex-col">
          <span className="text-sm font-semibold">Jimmy Androson </span>
          <span className="text-muted-foreground text-sm">UI Designer</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Ga>
          <Ya src="https://cdn.21st.dev/assets/mirror/ae/ae6a92c60e520aa6a3fe089f29762926b8851effbc1d39107437dae04aa88ae3.png" alt="Hallie Richards" />
          <Xa className="text-xs">DA</Xa>
        </Ga>
        <div className="flex flex-col">
          <span className="text-sm font-semibold">Dean Ambrose </span>
          <span className="text-muted-foreground text-sm">UX Designer</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Ga>
          <Ya src="https://cdn.21st.dev/assets/mirror/2f/2fcafa6e39ea7272850e186aa5d39db75cba438a6a1194b908bc5a1385dd41bf.png" alt="Hallie Richards" />
          <Xa className="text-xs">HR</Xa>
        </Ga>
        <div className="flex flex-col">
          <span className="text-sm font-semibold">Anita John</span>
          <span className="text-muted-foreground text-sm">Branding</span>
        </div>
      </div>
      <div />
      <div />
    </Ml>
  </Tl>,"CardInviteCardDemo"),Ly=Object.freeze(Object.defineProperty({__proto__:null,default:Qy},Symbol.toStringTag,{value:"Module"})),Zy=Lf("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",{variants:{variant:{default:"border-transparent bg-primary text-primary-foreground hover:bg-primary/80",secondary:"border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",destructive:"border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",outline:"text-foreground"}},defaultVariants:{variant:"default"}});

export function Badge({className:f,variant:m,...d}){return <div className={nl(Zy({variant:m}),f)} {...d} />}

const Vy=i(()=>{const[f,m]=Z.useState(!1);return <div className="relative max-w-md rounded-xl bg-gradient-to-r from-neutral-600 to-violet-300 pt-0 shadow-lg">
    <div className="flex h-60 items-center justify-center">
      <img src="https://cdn.21st.dev/assets/mirror/b5/b53e247c16c9009c0c84b479f179878b30db90aa2b6c483b5317f9c3cc185ba1.png" alt="Shoes" className="w-75" />
    </div>
    <Yl size="icon" onClick={i(()=>m(!f),"onClick")} className="bg-primary/10 hover:bg-primary/20 absolute top-4 right-4 rounded-full">
      <gy className={nl("size-4",f?"fill-destructive stroke-destructive":"stroke-white")} />
      <span className="sr-only">Like</span>
    </Yl>
    <Tl className="border-none">
      <Dl>
        <zl>Nike Jordan Air Rev</zl>
        <De className="flex items-center gap-2">
          <Badge variant="outline">EU38</Badge>
          <Badge variant="outline">Black and White</Badge>
        </De>
      </Dl>
      <Ml>
        <p>
          Crossing hardwood comfort with off-court flair. '80s-Inspired construction, bold details and nothin'-but-net style.
        </p>
      </Ml>
      <Ie className="justify-between gap-3 max-sm:flex-col max-sm:items-stretch">
        <div className="flex flex-col">
          <span className="text-sm font-medium uppercase">Price</span>
          <span className="text-xl font-semibold">$69.99</span>
        </div>
        <Yl size="lg">Add to cart</Yl>
      </Ie>
    </Tl>
  </div>},"CardProductDemo"),Ky=Object.freeze(Object.defineProperty({__proto__:null,default:Vy},Symbol.toStringTag,{value:"Module"})),ky=i(()=><Tl className="max-w-md border-none">
    <Ml>
      <p>
        Incredible time-saver! shadcn/studio has made UI development a breeze. The pre build components are not only
         
        <span className="bg-primary/10">visually appealing but also highly customizable</span>
        , fitting seamlessly into my projects. With a wide array of options to choose from, I can easily match.
      </p>
    </Ml>
    <Ie className="justify-between gap-3 max-sm:flex-col max-sm:items-stretch">
      <div className="flex items-center gap-3">
        <Ga className="ring-ring ring-2">
          <Ya src="https://cdn.21st.dev/assets/mirror/ec/ec81be4cc810190ce4d240fcc57295965c5cebaa8751558595ade91eb62c09a4.png" alt="Hallie Richards" />
          <Xa className="text-xs">SG</Xa>
        </Ga>
        <div className="flex flex-col gap-0.5">
          <zl className="flex items-center gap-1 text-sm">Sam Green</zl>
          <De>@SamG11</De>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <Vn className="size-5 fill-amber-500 stroke-amber-500 dark:fill-amber-400 dark:stroke-amber-400" />
        <Vn className="size-5 fill-amber-500 stroke-amber-500 dark:fill-amber-400 dark:stroke-amber-400" />
        <Vn className="size-5 fill-amber-500 stroke-amber-500 dark:fill-amber-400 dark:stroke-amber-400" />
        <Vn className="size-5 fill-amber-500 stroke-amber-500 dark:fill-amber-400 dark:stroke-amber-400" />
        <Vn className="size-5 stroke-amber-500 dark:stroke-amber-400" />
      </div>
    </Ie>
  </Tl>,"CardTestimonialDemo"),Jy=Object.freeze(Object.defineProperty({__proto__:null,default:ky},Symbol.toStringTag,{value:"Module"})),Gf=Z.forwardRef(({className:f,type:m,...d},r)=><input type={m} className={nl("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",f)} ref={r} {...d} />);

Gf.displayName="Input";

var Wy="Label",Rm=Z.forwardRef((f,m)=><ri.label {...f} ref={m} onMouseDown={i(d=>{var A;d.target.closest("button, input, select, textarea")||((A=f.onMouseDown)==null||A.call(f,d),!d.defaultPrevented&&d.detail>1&&d.preventDefault())},"onMouseDown")} />);

Rm.displayName=Wy;

var Dm=Rm;

const $y=Lf("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"),Yf=Z.forwardRef(({className:f,...m},d)=><Dm ref={d} className={nl($y(),f)} {...m} />);

Yf.displayName=Dm.displayName;

const Fy=i(()=><Tl className="w-full max-w-md">
    <Dl>
      <zl>Login to your account</zl>
      <De>Enter your email below to login to your account</De>
    </Dl>
    <Ml>
      <form>
        <div className="flex flex-col gap-6">
          <div className="grid gap-2">
            <Yf htmlFor="email">Email</Yf>
            <Gf id="email" type="email" placeholder="m@example.com" />
          </div>
          <div className="grid gap-2">
            <div className="flex items-center">
              <Yf htmlFor="password">Password</Yf>
              <a href="#" className="ml-auto inline-block text-sm underline-offset-4 hover:underline">Forgot your password?</a>
            </div>
            <Gf id="password" type="password" />
          </div>
        </div>
      </form>
    </Ml>
    <Ie className="flex-col gap-2">
      <Yl type="submit" className="w-full">Login</Yl>
      <Yl variant="outline" className="w-full">Continue with Google</Yl>
      <div className="mt-4 text-center text-sm">
        Don't have an account?
         
        <a href="#" className="underline underline-offset-4">Sign up</a>
      </div>
    </Ie>
  </Tl>,"CardDemo");

export function DemoOne(){return <Fy />}

const Py=Object.freeze(Object.defineProperty({__proto__:null,default:Iy},Symbol.toStringTag,{value:"Module"})),tg=Object.assign({"./demos/Card Eight.tsx":$0,"./demos/Card Seven.tsx":I0,"./demos/Card Six.tsx":fy,"./demos/Cta Dialog.tsx":Ay,"./demos/Ethereal Swirl Gradient Card.tsx":_y,"./demos/Fluid Gradient Flow Card.tsx":zy,"./demos/Meeting Notes Card.tsx":Xy,"./demos/Meeting Notes One.tsx":Ly,"./demos/Product Card.tsx":Ky,"./demos/Rating Card.tsx":Jy,"./demos/default.tsx":Py}),lg=Object.entries(tg).reduce((f,[m,d])=>{const{default:r}=d,A=m.split("/").pop()||"";return r!==void 0&&(f[A]=r),f},{}),Xf=i(f=>typeof f=="function","isReactComponentCandidate"),eg=i((f,m)=>{const d=f.displayName||f.name||m,r=/^[A-Z]/.test(d)||d.toLowerCase().includes("demo");return{name:d,isValid:r&&Xf(f)}},"getComponentNameAndValidate");

export function App$1(){const f=[],m=new Set,[d,r]=Z.useState(void 0),A=i((_,p)=>{if(!_||m.has(_))return;const{name:U,isValid:q}=eg(_,p);q&&Xf(_)&&(f.push({key:`${p}_${U.replace(/\s+/g,"_")}`,label:p,Component:_}),m.add(_))},"addDemo");Z.useEffect(()=>{f.length>0&&!d&&r(f[0])},[f,d]);const T=i(_=>{const p=_.target.value,U=f.find(q=>q.key===p);r(U)},"handleDemoChange"),{default:j,...H}=lg;return j!==void 0&&(Xf(j)?A(j,"default"):Array.isArray(j)?j.forEach((_,p)=>{A(_,`default_array_${p}`)}):typeof j=="object"&&j!==null&&Object.entries(j).forEach(([_,p])=>{A(p,`default_object_${_}`)})),Object.entries(H).forEach(([_,p])=>{A(p,_)}),<>
    {f.length>0&&<div className="fixed top-4 left-4 z-10">
        <select value={d==null?void 0:d.key} onChange={T} className="appearance-none h-8 max-w-[200px] text-sm leading-tight rounded-lg pl-3 pr-7 py-0 border bg-background focus:outline-none focus:ring-0">{f.map(({key:_,label:p})=><option key={_} value={_}>{p}</option>)}</select>
        <div className="absolute top-1/2 transform -translate-y-1/2 right-2 pointer-events-none">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path d="M5.516 7.548c.436-.446 1.043-.48 1.576 0L10 10.405l2.908-2.857c.533-.48 1.14-.446 1.576 0 .436.445.408 1.197 0 1.615l-3.734 3.705c-.533.534-1.39.534-1.923 0l-3.734-3.705c-.408-.418-.436-1.17 0-1.615z" />
          </svg>
        </div>
      </div>}
    <div className="w-screen min-h-screen flex justify-center items-center">
      {f.length===0?<div>Add exports in demo.tsx to preview</div>:d&&<noop.Component key={d.key} />}
    </div>
  </>}

export function App(){const m=new URL(window.location.href).searchParams.get("theme");return <h0 defaultTheme={m||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </h0>}
