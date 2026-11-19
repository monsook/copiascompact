/**
 * Notification Button (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: ruixen.ui
 * Source: https://21st.dev/@ruixen.ui/components/notification-button
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: cn, Badge, NotificationButton, DemoNotificationButton
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn(...o){return Ev(Gd(o))}

const zv=jd("inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-colors outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring/70 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",{variants:{variant:{default:"bg-primary text-primary-foreground shadow-sm shadow-black/5 hover:bg-primary/90",destructive:"bg-destructive text-destructive-foreground shadow-sm shadow-black/5 hover:bg-destructive/90",outline:"border border-input bg-background shadow-sm shadow-black/5 hover:bg-accent hover:text-accent-foreground",secondary:"bg-secondary text-secondary-foreground shadow-sm shadow-black/5 hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2",sm:"h-8 rounded-lg px-3 text-xs",lg:"h-10 rounded-lg px-8",icon:"h-9 w-9"}},defaultVariants:{variant:"default",size:"default"}}),$d=pl.forwardRef(({className:o,variant:p,size:S,asChild:s=!1,...E},x)=>{const N=s?G0:"button";return <initTailwindMerge className={Hu(zv({variant:p,size:S,className:o}))} ref={x} {...E} />});

$d.displayName="Button";

const Mv=jd("inline-flex items-center justify-center rounded-full border px-1.5 text-xs font-medium leading-normal transition-colors outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring/70",{variants:{variant:{default:"border-transparent bg-primary text-primary-foreground",secondary:"border-transparent bg-secondary text-secondary-foreground",destructive:"border-transparent bg-destructive text-destructive-foreground",outline:"text-foreground"}},defaultVariants:{variant:"default"}});

export function Badge({className:o,variant:p,...S}){return <div className={Hu(Mv({variant:p}),o)} {...S} />}

const xv=i(o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),"toKebabCase"),_v=i(o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(p,S,s)=>s?s.toUpperCase():S.toLowerCase()),"toCamelCase"),Bd=i(o=>{const p=_v(o);return p.charAt(0).toUpperCase()+p.slice(1)},"toPascalCase"),Fd=i((...o)=>o.filter((p,S,s)=>!!p&&p.trim()!==""&&s.indexOf(p)===S).join(" ").trim(),"mergeClasses"),Rv=i(o=>{for(const p in o)if(p.startsWith("aria-")||p==="role"||p==="title")return!0},"hasA11yProp");

var Dv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};

const Uv=pl.forwardRef(({color:o="currentColor",size:p=24,strokeWidth:S=2,absoluteStrokeWidth:s,className:E="",children:x,iconNode:N,...Q},R)=>pl.createElement("svg",{ref:R,...Dv,width:p,height:p,stroke:o,strokeWidth:s?Number(S)*24/Number(p):S,className:Fd("lucide",E),...!x&&!Rv(Q)&&{"aria-hidden":"true"},...Q},[...N.map(([T,H])=>pl.createElement(T,H)),...Array.isArray(x)?x:[x]]));

const Nv=i((o,p)=>{const S=pl.forwardRef(({className:s,...E},x)=>pl.createElement(Uv,{ref:x,iconNode:p,className:Fd(`lucide-${xv(Bd(o))}`,`lucide-${o}`,s),...E}));return S.displayName=Bd(o),S},"createLucideIcon");

const Hv=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],qv=Nv("bell",Hv),Bv={sm:{padding:"p-2",icon:"w-4 h-4",badge:"text-xs h-4 min-w-[1rem]"},md:{padding:"p-3",icon:"w-5 h-5",badge:"text-sm h-5 min-w-[1.25rem]"},lg:{padding:"p-4",icon:"w-6 h-6",badge:"text-sm h-5 min-w-[1.25rem]"}};

export function NotificationButton({count:o,icon:p,size:S="md",className:s,...E}){const x=Bv[S];return <$d className={Hu("relative inline-flex items-center justify-center rounded-full",x.padding,s)} {...E}>
    {p??<qv className={Hu(x.icon)} />}
    {o!==void 0&&o>0&&<span className="absolute -top-1 -right-1"><Badge className={Hu(x.badge,"p-1")}>{o}</Badge></span>}
  </$d>}

export function DemoNotificationButton(){return <div className="flex gap-4">
    <NotificationButton count={5} />
    <NotificationButton count={12} size="lg" />
    <NotificationButton count={0} />
  </div>}

export function App(){const p=new URL(window.location.href).searchParams.get("theme");return <q0 defaultTheme={p||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </q0>}
