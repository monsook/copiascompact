/**
 * Pricing Card (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: efferd
 * Source: https://21st.dev/@efferd/components/pricing-card
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: cn, setRef, composeRefs, createSlot, createSlotClone, isSlottable, mergeProps, getElementRef, Card, Header, Plan, PlanName, Badge, Price, MainPrice, Period, OriginalPrice, Body, List, ListItem, Separator, Default, Page
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn(...o){return yv(Xd(o))}

export function setRef(o,v){if(typeof o=="function")return o(v);o!=null&&(o.current=v)}

export function composeRefs(...o){return v=>{let p=!1;const s=o.map(z=>{const O=Nd(z,v);return!p&&typeof O=="function"&&(p=!0),O});if(p)return()=>{for(let z=0;z<s.length;z++){const O=s[z];typeof O=="function"?O():Nd(o[z],null)}}}}

export function createSlot(o){const v=Sv(o),p=Tl.forwardRef((s,z)=>{const{children:O,...N}=s,Q=Tl.Children.toArray(O),R=Q.find(Av);if(R){const T=R.props.children,H=Q.map(k=>k===R?Tl.Children.count(T)>1?Tl.Children.only(null):Tl.isValidElement(T)?T.props.children:null:k);return <formatProdErrorMessage {...N} ref={z}>{Tl.isValidElement(T)?Tl.cloneElement(T,void 0,H):null}</formatProdErrorMessage>}return <formatProdErrorMessage {...N} ref={z}>{O}</formatProdErrorMessage>});return p.displayName=`${o}.Slot`,p}

var pv=bv("Slot");

export function createSlotClone(o){const v=Tl.forwardRef((p,s)=>{const{children:z,...O}=p;if(Tl.isValidElement(z)){const N=zv(z),Q=Ev(O,z.props);return z.type!==Tl.Fragment&&(Q.ref=s?gv(s,N):N),Tl.cloneElement(z,Q)}return Tl.Children.count(z)>1?Tl.Children.only(null):null});return v.displayName=`${o}.SlotClone`,v}

var Tv=Symbol("radix.slottable");

export function isSlottable(o){return Tl.isValidElement(o)&&typeof o.type=="function"&&"__radixId"in o.type&&o.type.__radixId===Tv}

export function mergeProps(o,v){const p={...v};for(const s in v){const z=o[s],O=v[s];/^on[A-Z]/.test(s)?z&&O?p[s]=(...Q)=>{const R=O(...Q);return z(...Q),R}:z&&(p[s]=z):s==="style"?p[s]={...z,...O}:s==="className"&&(p[s]=[z,O].filter(Boolean).join(" "))}return{...o,...p}}

export function getElementRef(o){var s,z;let v=(s=Object.getOwnPropertyDescriptor(o.props,"ref"))==null?void 0:s.get,p=v&&"isReactWarning"in v&&v.isReactWarning;return p?o.ref:(v=(z=Object.getOwnPropertyDescriptor(o,"ref"))==null?void 0:z.get,p=v&&"isReactWarning"in v&&v.isReactWarning,p?o.props.ref:o.props.ref||o.ref)}

const Hd=i(o=>typeof o=="boolean"?`${o}`:o===0?"0":o,"falsyToString"),qd=Xd,xv=i((o,v)=>p=>{var s;if((v==null?void 0:v.variants)==null)return qd(o,p==null?void 0:p.class,p==null?void 0:p.className);const{variants:z,defaultVariants:O}=v,N=Object.keys(z).map(T=>{const H=p==null?void 0:p[T],k=O==null?void 0:O[T];if(H===null)return null;const $=Hd(H)||Hd(k);return z[T][$]}),Q=p&&Object.entries(p).reduce((T,H)=>{let[k,$]=H;return $===void 0||(T[k]=$),T},{}),R=v==null||(s=v.compoundVariants)===null||s===void 0?void 0:s.reduce((T,H)=>{let{class:k,className:$,...Al}=H;return Object.entries(Al).every(fl=>{let[gl,pl]=fl;return Array.isArray(pl)?pl.includes({...O,...Q}[gl]):{...O,...Q}[gl]===pl})?[...T,k,$]:T},[]);return qd(o,N,R,p==null?void 0:p.class,p==null?void 0:p.className)},"cva"),Mv=xv("inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-destructive-foreground hover:bg-destructive/90",outline:"border border-input bg-background hover:bg-accent hover:text-accent-foreground",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-10 px-4 py-2",sm:"h-9 rounded-md px-3",lg:"h-11 rounded-md px-8",icon:"h-10 w-10"}},defaultVariants:{variant:"default",size:"default"}}),Fd=Tl.forwardRef(({className:o,variant:v,size:p,asChild:s=!1,...z},O)=>{const N=s?pv:"button";return <initTailwindMerge className={Jl(Mv({variant:v,size:p,className:o}))} ref={O} {...z} />});

Fd.displayName="Button";

export function Card({className:o,...v}){return <div className={Jl("bg-card relative w-full max-w-xs rounded-xl dark:bg-transparent","p-1.5 shadow-xl backdrop-blur-xl","dark:border-border/80 border",o)} {...v} />}

export function Header({className:o,children:v,glassEffect:p=!0,...s}){return <div className={Jl("bg-muted/80 dark:bg-muted/50 relative mb-4 rounded-xl border p-4",o)} {...s}>
    {p&&<div aria-hidden="true" className="absolute inset-x-0 top-0 h-48 rounded-[inherit]" style={{background:"linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 40%, rgba(0,0,0,0) 100%)"}} />}
    {v}
  </div>}

export function Plan({className:o,...v}){return <div className={Jl("mb-8 flex items-center justify-between",o)} {...v} />}

export function PlanName({className:o,...v}){return <div className={Jl("text-muted-foreground flex items-center gap-2 text-sm font-medium [&_svg:not([class*='size-'])]:size-4",o)} {...v} />}

export function Badge({className:o,...v}){return <span className={Jl("border-foreground/20 text-foreground/80 rounded-full border px-2 py-0.5 text-xs",o)} {...v} />}

export function Price({className:o,...v}){return <div className={Jl("mb-3 flex items-end gap-1",o)} {...v} />}

export function MainPrice({className:o,...v}){return <span className={Jl("text-3xl font-extrabold tracking-tight",o)} {...v} />}

export function Period({className:o,...v}){return <span className={Jl("text-foreground/80 pb-1 text-sm",o)} {...v} />}

export function OriginalPrice({className:o,...v}){return <span className={Jl("text-muted-foreground mr-1 ml-auto text-lg line-through",o)} {...v} />}

export function Body({className:o,...v}){return <div className={Jl("space-y-6 p-3",o)} {...v} />}

export function List({className:o,...v}){return <ul className={Jl("space-y-3",o)} {...v} />}

export function ListItem({className:o,...v}){return <li className={Jl("text-muted-foreground flex items-start gap-3 text-sm",o)} {...v} />}

export function Separator({children:o="Upgrade to access",className:v,...p}){return <div className={Jl("text-muted-foreground flex items-center gap-3 text-sm",v)} {...p}>
    <span className="bg-muted-foreground/40 h-[1px] flex-1" />
    <span className="text-muted-foreground shrink-0">{o}</span>
    <span className="bg-muted-foreground/40 h-[1px] flex-1" />
  </div>}

const Yv=i(o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),"toKebabCase"),Gv=i(o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(v,p,s)=>s?s.toUpperCase():p.toLowerCase()),"toCamelCase"),Cd=i(o=>{const v=Gv(o);return v.charAt(0).toUpperCase()+v.slice(1)},"toPascalCase"),Pd=i((...o)=>o.filter((v,p,s)=>!!v&&v.trim()!==""&&s.indexOf(v)===p).join(" ").trim(),"mergeClasses"),Xv=i(o=>{for(const v in o)if(v.startsWith("aria-")||v==="role"||v==="title")return!0},"hasA11yProp");

var Qv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};

const Zv=Tl.forwardRef(({color:o="currentColor",size:v=24,strokeWidth:p=2,absoluteStrokeWidth:s,className:z="",children:O,iconNode:N,...Q},R)=>Tl.createElement("svg",{ref:R,...Qv,width:v,height:v,stroke:o,strokeWidth:s?Number(p)*24/Number(v):p,className:Pd("lucide",z),...!O&&!Xv(Q)&&{"aria-hidden":"true"},...Q},[...N.map(([T,H])=>Tl.createElement(T,H)),...Array.isArray(O)?O:[O]]));

const zf=i((o,v)=>{const p=Tl.forwardRef(({className:s,...z},O)=>Tl.createElement(Zv,{ref:O,iconNode:v,className:Pd(`lucide-${Yv(Cd(o))}`,`lucide-${o}`,s),...z}));return p.displayName=Cd(o),p},"createLucideIcon");

const Vv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],wv=zf("circle-check",Vv);

const Lv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],Kv=zf("circle-x",Lv);

const Jv=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]],kv=zf("users",Jv);

export function Default(){const o=i(s=>{alert(`Selected ${s} plan!`)},"handleClick"),v=["Up to 3 projects","Basic templates","Community support","1GB storage"],p=["Unlimited projects","Premium templates","Priority support"];return <Card>
    <Header>
      <Plan>
        <PlanName>
          <kv aria-hidden="true" />
          <span className="text-muted-foreground">Starter</span>
        </PlanName>
        <Badge>For Individuals</Badge>
      </Plan>
      <Price>
        <MainPrice>$10</MainPrice>
        <Period>/ month</Period>
        <OriginalPrice className="ml-auto">$12</OriginalPrice>
      </Price>
      <Fd className={Jl("w-full font-semibold text-white","bg-gradient-to-b from-orange-500 to-orange-600 shadow-[0_10px_25px_rgba(255,115,0,0.3)]")} onClick={i(()=>o("Starter"),"onClick")}>Get Started</Fd>
    </Header>
    <Body>
      <List>
        {v.map(s=><ListItem>
            <span className="mt-0.5"><wv className="h-4 w-4 text-green-500" aria-hidden="true" /></span>
            <span>{s}</span>
          </ListItem>)}
      </List>
      <Separator>Pro features</Separator>
      <List>
        {p.map(s=><ListItem className="opacity-75">
            <span className="mt-0.5"><Kv className="text-destructive h-4 w-4" aria-hidden="true" /></span>
            <span>{s}</span>
          </ListItem>)}
      </List>
    </Body>
  </Card>}

function $v(){return <main className={Jl("relative min-h-svh w-full overflow-hidden","flex items-center justify-center p-4")}>
    <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{backgroundImage:"radial-gradient(rgba(255,255,255,0.08) 0.8px, transparent 0.8px)",backgroundSize:"14px 14px",maskImage:"radial-gradient( circle at 50% 10%, rgba(0,0,0,1), rgba(0,0,0,0.2) 40%, rgba(0,0,0,0) 70% )"}} />
    <div aria-hidden="true" className={Jl("pointer-events-none absolute -top-1/2 left-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 rounded-full","bg-[radial-gradient(ellipse_at_center,--theme(--color-foreground/.1),transparent_50%)]","blur-[30px]")} />
    <Default />
  </main>}

export function App(){const v=new URL(window.location.href).searchParams.get("theme");return <jh defaultTheme={v||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </jh>}
