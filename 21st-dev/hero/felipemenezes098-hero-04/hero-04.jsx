/**
 * Editorial Collage Hero (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: felipemenezes098
 * Source: https://21st.dev/@felipemenezes098/components/hero-04
 * Detected Dependencies: react, react-dom, framer-motion, next-themes
 * Discovered Symbols: cn, setRef, composeRefs, useComposedRefs, createSlot, mergeProps, getElementRef, isSlottable, isLazyComponent, isPromiseLike, Cta, ArtCollage, Reveal, Hero04, Hero04Demo
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn(...i){return Z2(O0(i))}

const jg=s(i=>typeof i=="boolean"?`${i}`:i===0?"0":i,"falsyToString"),Lg=O0,k0=s((i,a)=>r=>{var o;if((a==null?void 0:a.variants)==null)return Lg(i,r==null?void 0:r.class,r==null?void 0:r.className);const{variants:f,defaultVariants:d}=a,y=Object.keys(f).map(p=>{const v=r==null?void 0:r[p],S=d==null?void 0:d[p];if(v===null)return null;const T=jg(v)||jg(S);return f[p][T]}),m=r&&Object.entries(r).reduce((p,v)=>{let[S,T]=v;return T===void 0||(p[S]=T),p},{}),g=a==null||(o=a.compoundVariants)===null||o===void 0?void 0:o.reduce((p,v)=>{let{class:S,className:T,...R}=v;return Object.entries(R).every(M=>{let[_,j]=M;return Array.isArray(j)?j.includes({...d,...m}[_]):{...d,...m}[_]===j})?[...p,S,T]:p},[]);return Lg(i,y,g,r==null?void 0:r.class,r==null?void 0:r.className)},"cva");

export function setRef(i,a){if(typeof i=="function")return i(a);i!=null&&(i.current=a)}

export function composeRefs(...i){return a=>{let r=!1;const o=i.map(f=>{const d=Hg(f,a);return!r&&typeof d=="function"&&(r=!0),d});if(r)return()=>{for(let f=0;f<o.length;f++){const d=o[f];typeof d=="function"?d():Hg(i[f],null)}}}}

export function useComposedRefs(...i){return tt.useCallback(Q2(...i),i)}

export function createSlot(i){const a=tt.forwardRef((r,o)=>{let{children:f,...d}=r,y=null,m=!1;const g=[];kg(f)&&typeof ro=="function"&&(f=ro(f._payload)),tt.Children.forEach(f,T=>{var R;if(tM(T)){m=!0;const M=T;let _="child"in M.props?M.props.child:M.props.children;kg(_)&&typeof ro=="function"&&(_=ro(_._payload)),y=F2(M,_),g.push((R=y==null?void 0:y.props)==null?void 0:R.children)}else g.push(T)}),y?y=tt.cloneElement(y,void 0,g):!m&&tt.Children.count(f)===1&&tt.isValidElement(f)&&(y=f);const p=y?I2(y):void 0,v=K2(o,p);if(!y){if(f||f===0)throw new Error(m?aM(i):iM(i));return f}const S=$2(d,y.props??{});return y.type!==tt.Fragment&&(S.ref=o?v:p),tt.cloneElement(y,S)});return a.displayName=`${i}.Slot`,a}

var J2=P2("Slot"),W2=Symbol.for("radix.slottable"),F2=s((i,a)=>{if("child"in i.props){const r=i.props.child;return tt.isValidElement(r)?tt.cloneElement(r,void 0,i.props.children(r.props.children)):null}return tt.isValidElement(a)?a:null},"getSlottableElementFromSlottable");

function $2(i,a){const r={...a};for(const o in a){const f=i[o],d=a[o];/^on[A-Z]/.test(o)?f&&d?r[o]=(...m)=>{const g=d(...m);return f(...m),g}:f&&(r[o]=f):o==="style"?r[o]={...f,...d}:o==="className"&&(r[o]=[f,d].filter(Boolean).join(" "))}return{...i,...r}}

export function getElementRef(i){var o,f;let a=(o=Object.getOwnPropertyDescriptor(i.props,"ref"))==null?void 0:o.get,r=a&&"isReactWarning"in a&&a.isReactWarning;return r?i.ref:(a=(f=Object.getOwnPropertyDescriptor(i,"ref"))==null?void 0:f.get,r=a&&"isReactWarning"in a&&a.isReactWarning,r?i.props.ref:i.props.ref||i.ref)}

export function isSlottable(i){return tt.isValidElement(i)&&typeof i.type=="function"&&"__radixId"in i.type&&i.type.__radixId===W2}

var eM=Symbol.for("react.lazy");

export function isLazyComponent(i){return i!=null&&typeof i=="object"&&"$$typeof"in i&&i.$$typeof===eM&&"_payload"in i&&nM(i._payload)}

export function isPromiseLike(i){return typeof i=="object"&&i!==null&&"then"in i}

var iM=s(i=>`${i} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,"createSlotError"),aM=s(i=>`${i} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,"createSlottableError"),ro=mS[" use ".trim().toString()];

const lM=k0("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",{variants:{variant:{default:"bg-primary text-primary-foreground shadow hover:bg-primary/90",destructive:"bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",outline:"border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",secondary:"bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2",sm:"h-8 rounded-md px-3 text-xs",lg:"h-10 rounded-md px-8",icon:"h-9 w-9"}},defaultVariants:{variant:"default",size:"default"}}),hf=tt.forwardRef(({className:i,variant:a,size:r,asChild:o=!1,...f},d)=>{const y=o?J2:"button";return <initTailwindMerge className={Ai(lM({variant:a,size:r,className:i}))} ref={d} {...f} />});

hf.displayName="Button";

const qg=k0("w-fit rounded-full px-4",{variants:{invert:{true:"bg-white! text-zinc-900! border-transparent! hover:bg-zinc-100!",false:""}},defaultVariants:{invert:!1}});

export function Cta({cta:i,className:a,invert:r}){if(!(i!=null&&i.ctaEnabled))return null;const o=i.variant??(r?"secondary":"default");return i!=null&&i.link?<hf className={Ai(qg({invert:r}),a)} variant={o} asChild={!0} size={(i==null?void 0:i.size)??"default"}>
    <a href={i.link} target="_blank" rel="noopener noreferrer" aria-label={i==null?void 0:i.text}>
      {i==null?void 0:i.text}
      <span className="sr-only">{`${i==null?void 0:i.text} (opens in new tab)`}</span>
    </a>
  </hf>:<hf className={Ai(qg({invert:r}),a)} variant={o} size={(i==null?void 0:i.size)??"default"} aria-label={i==null?void 0:i.text} type="button">{i==null?void 0:i.text}</hf>}

export function ArtCollage({primaryImage:i,secondaryImage:a,primaryAlt:r="",secondaryAlt:o=""}){return <div className="relative mx-auto w-full max-w-md sm:max-w-lg">
    <div aria-hidden={!0} className="bg-primary/10 pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-40 blur-3xl dark:opacity-25" />
    <div className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-2xl shadow-xl outline outline-black/10 dark:outline-white/10">
      <img src={i} alt={r} decoding="async" className="size-full object-cover" />
      <div className="from-background/20 absolute inset-0 bg-gradient-to-t to-transparent" />
    </div>
    <div className="absolute -right-2 bottom-6 aspect-square w-[42%] rotate-3 overflow-hidden rounded-xl shadow-lg outline outline-black/10 sm:-right-4 dark:outline-white/10"><img src={a} alt={o} decoding="async" className="size-full object-cover" /></div>
  </div>}

const oM={standard:{section:"py-20 sm:py-28",title:"text-3xl sm:text-4xl md:text-5xl",description:"max-w-md text-sm sm:text-base",header:"gap-5",grid:"gap-12 lg:gap-16"},compact:{section:"py-14 sm:py-20",title:"text-2xl sm:text-3xl md:text-4xl",description:"max-w-sm text-sm",header:"gap-4",grid:"gap-10 lg:gap-12"}},rM={hidden:{},visible:{transition:{staggerChildren:.1,delayChildren:.05}}},uM={hidden:{opacity:0,y:12,filter:"blur(6px)"},visible:{opacity:1,y:0,filter:"blur(0px)",transition:{duration:.5,ease:[.22,1,.36,1]}}},cM={hidden:{opacity:0,y:24,filter:"blur(8px)"},visible:{opacity:1,y:0,filter:"blur(0px)",transition:{duration:.6,ease:[.22,1,.36,1]}}};

export function Reveal({active:i,variants:a,className:r,children:o}){return i?<D0.div variants={a??uM} className={r}>{o}</D0.div>:<div className={r}>{o}</div>}

export function Hero04({title:i,titleLine2:a,description:r,washImage:o,primaryImage:f,secondaryImage:d,primaryAlt:y="",secondaryAlt:m="",animation:g="none",primaryCTA:p,secondaryCTA:v,variant:S="standard"}){const T=n2(),R=g==="subtle"&&!T,M=oM[S],_=o&&<div aria-hidden={!0} className="pointer-events-none absolute inset-0 z-0 aspect-2/3 mask-radial-[75%_100%] mask-radial-from-45% mask-radial-to-75% mask-radial-at-top opacity-75 blur-xl md:aspect-square lg:aspect-video dark:opacity-5"><img src={o} alt="" className="h-full w-full object-cover object-top" /></div>,j=i&&<h1 className={Ai("text-foreground font-serif font-normal tracking-tight text-balance",M.title)}>
    <pc>{i}</pc>
    {a&&<>
        <br />
        <pc>{a}</pc>
      </>}
  </h1>,q=r&&<p className={Ai("text-muted-foreground",M.description)}><pc>{r}</pc></p>,Z=((p==null?void 0:p.ctaEnabled)||(v==null?void 0:v.ctaEnabled))&&<div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-3">
    {(p==null?void 0:p.ctaEnabled)&&<Cta cta={p} />}
    {(v==null?void 0:v.ctaEnabled)&&<Cta cta={{...v,variant:v.variant??"link"}} />}
  </div>,Y=<ArtCollage primaryImage={f} secondaryImage={d} primaryAlt={y} secondaryAlt={m} />;return <section className="bg-background relative isolate w-full overflow-hidden">
    {_}
    <D0.div className={Ai("relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center px-6 lg:grid-cols-2",M.section,M.grid)} variants={R?rM:void 0} initial={R?"hidden":!1} whileInView={R?"visible":void 0} viewport={{once:!0,margin:"-80px"}}>
      <Reveal active={R} className={Ai("flex flex-col items-start",M.header)}>
        {j}
        {q}
        {Z}
      </Reveal>
      <Reveal active={R} variants={cM} className="w-full">{Y}</Reveal>
    </D0.div>
  </section>}

const dM={title:"A gallery for the work",titleLine2:"you are proud of.",description:"Collect, arrange, and publish your art in a space that feels like a studio, not a spreadsheet.",washImage:"https://cdn.21st.dev/assets/mirror/a1/a17b190eb8f6463b5d28be076a83f47ac86f2a759fb2295a763ad6b8616a610b.jpg",primaryImage:"https://cdn.21st.dev/assets/mirror/83/839c9582581e0c20b8fbd2ad66e9c87c31206f709d28534d411674d10c913757.jpg",secondaryImage:"https://cdn.21st.dev/assets/mirror/18/18129f9729d7e9fd5393c61d23efb785da4320478b3a878a3e6dd084d86a229d.jpg",primaryAlt:"Featured artwork",secondaryAlt:"Abstract artwork",animation:"subtle",primaryCTA:{ctaEnabled:!0,text:"Start your gallery",link:"",variant:"default",size:"default"},secondaryCTA:{ctaEnabled:!0,text:"See examples",link:"",variant:"link"}};

export function Hero04Demo(){return <Hero04 {...dM} />}

export function App(){const a=new URL(window.location.href).searchParams.get("theme");return <ES defaultTheme={a||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </ES>}
