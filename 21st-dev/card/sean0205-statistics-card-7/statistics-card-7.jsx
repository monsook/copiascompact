/**
 * Statistics Card 7 (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: sean0205
 * Source: https://21st.dev/@sean0205/components/statistics-card-7
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: cn, setRef, composeRefs, createSlot, createSlotClone, isSlottable, mergeProps, getElementRef, Badge, Card, CardContent, StatisticCard7
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn(...r){return yy(jd(r))}

const Hd=c(r=>typeof r=="boolean"?`${r}`:r===0?"0":r,"falsyToString"),Cd=jd,Ef=c((r,S)=>p=>{var o;if((S==null?void 0:S.variants)==null)return Cd(r,p==null?void 0:p.class,p==null?void 0:p.className);const{variants:E,defaultVariants:O}=S,U=Object.keys(E).map(x=>{const H=p==null?void 0:p[x],k=O==null?void 0:O[x];if(H===null)return null;const W=Hd(H)||Hd(k);return E[x][W]}),w=p&&Object.entries(p).reduce((x,H)=>{let[k,W]=H;return W===void 0||(x[k]=W),x},{}),R=S==null||(o=S.compoundVariants)===null||o===void 0?void 0:o.reduce((x,H)=>{let{class:k,className:W,...Tl}=H;return Object.entries(Tl).every(fl=>{let[gl,pl]=fl;return Array.isArray(pl)?pl.includes({...O,...w}[gl]):{...O,...w}[gl]===pl})?[...x,k,W]:x},[]);return Cd(r,U,R,p==null?void 0:p.class,p==null?void 0:p.className)},"cva");

export function setRef(r,S){if(typeof r=="function")return r(S);r!=null&&(r.current=S)}

export function composeRefs(...r){return S=>{let p=!1;const o=r.map(E=>{const O=qd(E,S);return!p&&typeof O=="function"&&(p=!0),O});if(p)return()=>{for(let E=0;E<o.length;E++){const O=o[E];typeof O=="function"?O():qd(r[E],null)}}}}

export function createSlot(r){const S=py(r),p=Sl.forwardRef((o,E)=>{const{children:O,...U}=o,w=Sl.Children.toArray(O),R=w.find(xy);if(R){const x=R.props.children,H=w.map(k=>k===R?Sl.Children.count(x)>1?Sl.Children.only(null):Sl.isValidElement(x)?x.props.children:null:k);return <formatProdErrorMessage {...U} ref={E}>{Sl.isValidElement(x)?Sl.cloneElement(x,void 0,H):null}</formatProdErrorMessage>}return <formatProdErrorMessage {...U} ref={E}>{O}</formatProdErrorMessage>});return p.displayName=`${r}.Slot`,p}

var by=gy("Slot");

export function createSlotClone(r){const S=Sl.forwardRef((p,o)=>{const{children:E,...O}=p;if(Sl.isValidElement(E)){const U=Ay(E),w=Ty(O,E.props);return E.type!==Sl.Fragment&&(w.ref=o?hy(o,U):U),Sl.cloneElement(E,w)}return Sl.Children.count(E)>1?Sl.Children.only(null):null});return S.displayName=`${r}.SlotClone`,S}

var Sy=Symbol("radix.slottable");

export function isSlottable(r){return Sl.isValidElement(r)&&typeof r.type=="function"&&"__radixId"in r.type&&r.type.__radixId===Sy}

export function mergeProps(r,S){const p={...S};for(const o in S){const E=r[o],O=S[o];/^on[A-Z]/.test(o)?E&&O?p[o]=(...w)=>{const R=O(...w);return E(...w),R}:E&&(p[o]=E):o==="style"?p[o]={...E,...O}:o==="className"&&(p[o]=[E,O].filter(Boolean).join(" "))}return{...r,...p}}

export function getElementRef(r){var o,E;let S=(o=Object.getOwnPropertyDescriptor(r.props,"ref"))==null?void 0:o.get,p=S&&"isReactWarning"in S&&S.isReactWarning;return p?r.ref:(S=(E=Object.getOwnPropertyDescriptor(r,"ref"))==null?void 0:E.get,p=S&&"isReactWarning"in S&&S.isReactWarning,p?r.props.ref:r.props.ref||r.ref)}

const Ey=Ef("inline-flex items-center justify-center border border-transparent font-medium focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 [&_svg]:-ms-px [&_svg]:shrink-0",{variants:{variant:{primary:"bg-primary text-primary-foreground",secondary:"bg-secondary text-secondary-foreground",success:"bg-[var(--color-success-accent,var(--color-green-500))] text-[var(--color-success-foreground,var(--color-white))]",warning:"bg-[var(--color-warning-accent,var(--color-yellow-500))] text-[var(--color-warning-foreground,var(--color-white))]",info:"bg-[var(--color-info-accent,var(--color-violet-500))] text-[var(--color-info-foreground,var(--color-white))]",outline:"bg-transparent border border-border text-secondary-foreground",destructive:"bg-destructive text-destructive-foreground"},appearance:{default:"",light:"",outline:"",ghost:"border-transparent bg-transparent"},disabled:{true:"opacity-50 pointer-events-none"},size:{lg:"rounded-md px-[0.5rem] h-7 min-w-7 gap-1.5 text-xs [&_svg]:size-3.5",md:"rounded-md px-[0.45rem] h-6 min-w-6 gap-1.5 text-xs [&_svg]:size-3.5 ",sm:"rounded-sm px-[0.325rem] h-5 min-w-5 gap-1 text-[0.6875rem] leading-[0.75rem] [&_svg]:size-3",xs:"rounded-sm px-[0.25rem] h-4 min-w-4 gap-1 text-[0.625rem] leading-[0.5rem] [&_svg]:size-3"},shape:{default:"",circle:"rounded-full"}},compoundVariants:[{variant:"primary",appearance:"light",className:"text-[var(--color-primary-accent,var(--color-blue-700))] bg-[var(--color-primary-soft,var(--color-blue-50))] dark:bg-[var(--color-primary-soft,var(--color-blue-950))] dark:text-[var(--color-primary-soft,var(--color-blue-600))]"},{variant:"secondary",appearance:"light",className:"bg-secondary dark:bg-secondary/50 text-secondary-foreground"},{variant:"success",appearance:"light",className:"text-[var(--color-success-accent,var(--color-green-800))] bg-[var(--color-success-soft,var(--color-green-100))] dark:bg-[var(--color-success-soft,var(--color-green-950))] dark:text-[var(--color-success-soft,var(--color-green-600))]"},{variant:"warning",appearance:"light",className:"text-[var(--color-warning-accent,var(--color-yellow-700))] bg-[var(--color-warning-soft,var(--color-yellow-100))] dark:bg-[var(--color-warning-soft,var(--color-yellow-950))] dark:text-[var(--color-warning-soft,var(--color-yellow-600))]"},{variant:"info",appearance:"light",className:"text-[var(--color-info-accent,var(--color-violet-700))] bg-[var(--color-info-soft,var(--color-violet-100))] dark:bg-[var(--color-info-soft,var(--color-violet-950))] dark:text-[var(--color-info-soft,var(--color-violet-400))]"},{variant:"destructive",appearance:"light",className:"text-[var(--color-destructive-accent,var(--color-red-700))] bg-[var(--color-destructive-soft,var(--color-red-50))] dark:bg-[var(--color-destructive-soft,var(--color-red-950))] dark:text-[var(--color-destructive-soft,var(--color-red-600))]"},{variant:"primary",appearance:"outline",className:"text-[var(--color-primary-accent,var(--color-blue-700))] border-[var(--color-primary-soft,var(--color-blue-100))] bg-[var(--color-primary-soft,var(--color-blue-50))] dark:bg-[var(--color-primary-soft,var(--color-blue-950))] dark:border-[var(--color-primary-soft,var(--color-blue-900))] dark:text-[var(--color-primary-soft,var(--color-blue-600))]"},{variant:"success",appearance:"outline",className:"text-[var(--color-success-accent,var(--color-green-700))] border-[var(--color-success-soft,var(--color-green-200))] bg-[var(--color-success-soft,var(--color-green-50))] dark:bg-[var(--color-success-soft,var(--color-green-950))] dark:border-[var(--color-success-soft,var(--color-green-900))] dark:text-[var(--color-success-soft,var(--color-green-600))]"},{variant:"warning",appearance:"outline",className:"text-[var(--color-warning-accent,var(--color-yellow-700))] border-[var(--color-warning-soft,var(--color-yellow-200))] bg-[var(--color-warning-soft,var(--color-yellow-50))] dark:bg-[var(--color-warning-soft,var(--color-yellow-950))] dark:border-[var(--color-warning-soft,var(--color-yellow-900))] dark:text-[var(--color-warning-soft,var(--color-yellow-600))]"},{variant:"info",appearance:"outline",className:"text-[var(--color-info-accent,var(--color-violet-700))] border-[var(--color-info-soft,var(--color-violet-100))] bg-[var(--color-info-soft,var(--color-violet-50))] dark:bg-[var(--color-info-soft,var(--color-violet-950))] dark:border-[var(--color-info-soft,var(--color-violet-900))] dark:text-[var(--color-info-soft,var(--color-violet-400))]"},{variant:"destructive",appearance:"outline",className:"text-[var(--color-destructive-accent,var(--color-red-700))] border-[var(--color-destructive-soft,var(--color-red-100))] bg-[var(--color-destructive-soft,var(--color-red-50))] dark:bg-[var(--color-destructive-soft,var(--color-red-950))] dark:border-[var(--color-destructive-soft,var(--color-red-900))] dark:text-[var(--color-destructive-soft,var(--color-red-600))]"},{variant:"primary",appearance:"ghost",className:"text-primary"},{variant:"secondary",appearance:"ghost",className:"text-secondary-foreground"},{variant:"success",appearance:"ghost",className:"text-[var(--color-success-accent,var(--color-green-500))]"},{variant:"warning",appearance:"ghost",className:"text-[var(--color-warning-accent,var(--color-yellow-500))]"},{variant:"info",appearance:"ghost",className:"text-[var(--color-info-accent,var(--color-violet-500))]"},{variant:"destructive",appearance:"ghost",className:"text-destructive"},{size:"lg",appearance:"ghost",className:"px-0"},{size:"md",appearance:"ghost",className:"px-0"},{size:"sm",appearance:"ghost",className:"px-0"},{size:"xs",appearance:"ghost",className:"px-0"}],defaultVariants:{variant:"primary",appearance:"default",size:"md"}});

export function Badge({className:r,variant:S,size:p,appearance:o,shape:E,asChild:O=!1,disabled:U,...w}){const R=O?by:"span";return <findCurrentFiberUsingSlowPath data-slot="badge" className={Af(Ey({variant:S,size:p,appearance:o,shape:E,disabled:U}),r)} {...w} />}

const $d=Sl.createContext({variant:"default"}),My=c(()=>{const r=Sl.useContext($d);if(!r)throw new Error("useCardContext must be used within a Card component");return r},"useCardContext"),_y=Ef("flex flex-col items-stretch text-card-foreground rounded-xl",{variants:{variant:{default:"bg-card border border-border shadow-xs black/5",accent:"bg-muted shadow-xs p-1"}},defaultVariants:{variant:"default"}}),Oy=Ef("grow p-5",{variants:{variant:{default:"",accent:"bg-card rounded-t-xl [&:last-child]:rounded-b-xl"}},defaultVariants:{variant:"default"}});

export function Card({className:r,variant:S="default",...p}){return <$d.Provider value={{variant:S||"default"}}><div data-slot="card" className={Af(_y({variant:S}),r)} {...p} /></$d.Provider>}

export function CardContent({className:r,...S}){const{variant:p}=My();return <div data-slot="card-content" className={Af(Oy({variant:p}),r)} {...S} />}

const Ny=c(r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),"toKebabCase"),Uy=c(r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(S,p,o)=>o?o.toUpperCase():p.toLowerCase()),"toCamelCase"),Bd=c(r=>{const S=Uy(r);return S.charAt(0).toUpperCase()+S.slice(1)},"toPascalCase"),Fd=c((...r)=>r.filter((S,p,o)=>!!S&&S.trim()!==""&&o.indexOf(S)===p).join(" ").trim(),"mergeClasses"),Hy=c(r=>{for(const S in r)if(S.startsWith("aria-")||S==="role"||S==="title")return!0},"hasA11yProp");

var Cy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};

const qy=Sl.forwardRef(({color:r="currentColor",size:S=24,strokeWidth:p=2,absoluteStrokeWidth:o,className:E="",children:O,iconNode:U,...w},R)=>Sl.createElement("svg",{ref:R,...Cy,width:S,height:S,stroke:r,strokeWidth:o?Number(p)*24/Number(S):p,className:Fd("lucide",E),...!O&&!Hy(w)&&{"aria-hidden":"true"},...w},[...U.map(([x,H])=>Sl.createElement(x,H)),...Array.isArray(O)?O:[O]]));

const zf=c((r,S)=>{const p=Sl.forwardRef(({className:o,...E},O)=>Sl.createElement(qy,{ref:O,iconNode:S,className:Fd(`lucide-${Ny(Bd(r))}`,`lucide-${r}`,o),...E}));return p.displayName=Bd(r),p},"createLucideIcon");

const By=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Yy=zf("arrow-up-right",By);

const Gy=[["polyline",{points:"22 17 13.5 8.5 8.5 13.5 2 7",key:"1r2t7k"}],["polyline",{points:"16 17 22 17 22 11",key:"11uiuu"}]],jy=zf("trending-down",Gy);

const wy=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]],Xy=zf("user-plus",wy),Qy=[{title:"Total Sales & Cost",subtitle:"Last 60 days",value:"$956.82k",valueColor:"text-green-600",badge:{color:"bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-400",icon:Yy,iconColor:"text-green-500",text:"+5.4%"},subtext:<span className="text-green-600 font-medium">
    +8.20k 
    <span className="text-muted-foreground font-normal">vs prev. 60 days</span>
  </span>},{title:"New Customers",subtitle:"This quarter",value:"1,245",valueColor:"text-blue-600",badge:{color:"bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400",icon:Xy,iconColor:"text-blue-500",text:"+3.2%"},subtext:<span className="text-blue-600 font-medium">
    +39 
    <span className="text-muted-foreground font-normal">vs last quarter</span>
  </span>},{title:"Churn Rate",subtitle:"Last 30 days",value:"2.8%",valueColor:"text-red-500",badge:{color:"bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400",icon:jy,iconColor:"text-red-500",text:"-1.1%"},subtext:<span className="text-red-500 font-medium">
    -0.3% 
    <span className="text-muted-foreground font-normal">vs prev. 30 days</span>
  </span>}];

export function StatisticCard7(){return <div className="w-full max-w-5xl min-h-screen flex items-center justify-center p-6 lg:p-12">
    <div className="@container grow w-full">
      <div className="grid grid-cols-1 @3xl:grid-cols-3 bg-background overflow-hidden rounded-xl border border-border">
        {Qy.map((r,S)=><Card key={S} className="border-0 shadow-none rounded-none border-y @3xl:border-x @3xl:border-y-0 border-border last:border-0 first:border-0">
            <CardContent className="flex flex-col h-full space-y-6 justify-between">
              <div className="space-y-0.25">
                <div className="text-lg font-semibold text-foreground">{r.title}</div>
                <div className="text-sm text-muted-foreground">{r.subtitle}</div>
              </div>
              <div className="flex-1 flex flex-col gap-1.5 justify-between grow">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold tracking-tight">{r.value}</span>
                  <Badge className={`${r.badge.color} px-2 py-1 rounded-full text-sm font-medium flex items-center gap-1 shadow-none`}>
                    <checkDCE.badge.icon className={`w-3 h-3 ${r.badge.iconColor}`} />
                    {r.badge.text}
                  </Badge>
                </div>
                <div className="text-sm">{r.subtext}</div>
              </div>
            </CardContent>
          </Card>)}
      </div>
    </div>
  </div>}

export function App(){const S=new URL(window.location.href).searchParams.get("theme");return <C0 defaultTheme={S||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </C0>}
