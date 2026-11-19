/**
 * Interactive Tech Stack Bento Grid with Hover Effects (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: themeocean
 * Source: https://21st.dev/@themeocean/components/interactive-tech-stack-bento-grid-with-hover-effects
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: sanitize, asValues, decodeHash, App$1, cx, useAnimatedNumber, initialSeries, toSmoothPath, Icon, GlowCard, CardTitle, LiveBadge, LatencyCard, TerminalCard, LighthouseCard, ThroughputCard, StackCard, TechStackBento, DemoOne
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function sanitize(S,_){if(S===null)return null;const O=typeof S;if(O==="boolean")return S;if(O==="number")return Number.isFinite(S)?S:void 0;if(O==="string")return S.slice(0,rh);if(_>=fh)return;if(Array.isArray(S)){const D=[];for(const Y of S.slice(0,oh)){const F=rf(Y,_+1);F!==void 0&&D.push(F)}return D}if(O!=="object")return;const d={};let z=0;for(const D of Object.keys(S)){if(z>=sh)break;if(!dh.test(D)||hh.indexOf(D)!==-1)continue;const Y=rf(S[D],_+1);Y!==void 0&&(d[D]=Y,z+=1)}return d}

export function asValues(S){const _=rf(S,0);return!_||typeof _!="object"||Array.isArray(_)?null:_}

export function decodeHash(){try{const S=window.location.hash.replace(/^#/,""),_=/(?:^|&)c=([^&]*)/.exec(S);if(!_||!_[1])return{};let O=decodeURIComponent(_[1]).replace(/-/g,"+").replace(/_/g,"/");for(;O.length%4!==0;)O+="=";const d=atob(O),z=new Uint8Array(d.length);for(let D=0;D<d.length;D+=1)z[D]=d.charCodeAt(D);return S0(JSON.parse(new TextDecoder().decode(z)))||{}}catch{return{}}}

const vh=Nh;

export function App$1(){const[S,_]=Tl.useState(m0),[O,d]=Tl.useState(0);return Tl.useEffect(()=>{const z=c(F=>{const R=F.data;if(!(!R||typeof R!="object")){if(R.type==="21st-controls:set"){const p=S0(R.values);p&&_(p),typeof R.remountToken=="number"&&Number.isFinite(R.remountToken)&&d(R.remountToken);return}R.type==="21st-controls:reset"&&(_({}),d(p=>p+1))}},"onMessage"),D=c(()=>_(m0()),"onHashChange");window.addEventListener("message",z),window.addEventListener("hashchange",D);let Y;try{Y=new ResizeObserver(()=>{window.dispatchEvent(new Event("resize"))}),Y.observe(document.documentElement)}catch{}try{parent.postMessage({type:"21st-controls:ready",version:ch,tag:ih},"*")}catch{}return()=>{window.removeEventListener("message",z),window.removeEventListener("hashchange",D),Y==null||Y.disconnect()}},[]),<div className="w-screen min-h-screen flex justify-center items-center"><vh key={O} {...S} /></div>}

const mh={indigo:"129, 140, 248",cyan:"34, 211, 238",emerald:"52, 211, 153",fuchsia:"232, 121, 249",amber:"251, 191, 36"},gh="linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",x0=40,Cn=1200,of=[{name:"US East",base:24},{name:"EU West",base:48},{name:"São Paulo",base:71},{name:"Singapore",base:94}],Xn=[{type:"cmd",text:"pnpm install"},{type:"ok",text:"312 packages installed in 2.1s"},{type:"cmd",text:"pnpm build"},{type:"info",text:"Compiling routes and components…"},{type:"ok",text:"Compiled successfully in 4.2s"},{type:"ok",text:"Type check passed, 0 errors"},{type:"ok",text:"24 static pages generated"},{type:"cmd",text:"deploy --prod"},{type:"info",text:"Uploading 18 files…"},{type:"ok",text:"Deployed to production"},{type:"url",text:"https://app.example.dev"}],bh=11,Sh={cmd:{mark:"$",markClass:"text-fuchsia-300",textClass:"text-slate-100"},ok:{mark:"✓",markClass:"text-emerald-300",textClass:"text-slate-300"},info:{mark:"›",markClass:"text-slate-500",textClass:"text-slate-400"},url:{mark:"●",markClass:"text-cyan-300",textClass:"text-cyan-300 underline underline-offset-2"}},xh=[{label:"Perf",score:98},{label:"A11y",score:100},{label:"Best",score:96},{label:"SEO",score:100}];

export function cx(...S){return S.filter(Boolean).join(" ")}

const Qn=c((S,_,O)=>Math.min(Math.max(S,_),O),"clamp");

export function useAnimatedNumber(S,_=700){const[O,d]=Tl.useState(S),z=Tl.useRef(S);return Tl.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){z.current=S,d(S);return}const D=z.current,Y=performance.now();let F=0;const R=c(p=>{const j=Math.min((p-Y)/_,1),I=1-Math.pow(1-j,3);z.current=D+(S-D)*I,d(z.current),j<1&&(F=requestAnimationFrame(R))},"tick");return F=requestAnimationFrame(R),()=>cancelAnimationFrame(F)},[S,_]),O}

export function initialSeries(){return Array.from({length:x0},(S,_)=>40+Math.sin(_*.5)*9+_*37%7)}

export function toSmoothPath(S){return S.reduce((_,O,d)=>{if(d===0)return`M ${O.x} ${O.y}`;const z=S[d-1],D=(z.x+O.x)/2;return`${_} C ${D} ${z.y}, ${D} ${O.y}, ${O.x} ${O.y}`},"")}

const ph=c(S=>S<60?{dot:"bg-emerald-400",text:"text-emerald-300"}:S<100?{dot:"bg-amber-400",text:"text-amber-300"}:{dot:"bg-rose-400",text:"text-rose-300"},"statusOf");

export function Icon({children:S}){return <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{S}</svg>}

const g0=[{id:"react",name:"React",version:"19",desc:"React 19 · Component-driven user interfaces",rgb:"97, 218, 251",icon:<Icon>
    <ellipse cx="16" cy="16" rx="12" ry="4.6" />
    <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(60 16 16)" />
    <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(120 16 16)" />
    <circle cx="16" cy="16" r="1.8" fill="currentColor" />
  </Icon>},{id:"next",name:"Next.js",version:"15",desc:"Next.js 15 · Routing, rendering and server actions",rgb:"226, 232, 240",icon:<Icon>
    <circle cx="16" cy="16" r="12" />
    <path d="M12 21V11l9 11" />
    <path d="M20.5 11v6" />
  </Icon>},{id:"ts",name:"TypeScript",version:"5.6",desc:"TypeScript 5.6 · Typed code from the database to the UI",rgb:"96, 165, 250",icon:<Icon>
    <rect x="4" y="4" width="24" height="24" rx="5" />
    <path d="M10 13h8M14 13v10" />
    <path d="M24 14.5c-.8-1-2-1.3-3-1-1.7.5-1.6 2.5.2 3.1l1.6.6c1.8.7 1.6 2.9-.2 3.3-1.2.3-2.4-.1-3.2-1.2" />
  </Icon>},{id:"tailwind",name:"Tailwind",version:"3.4",desc:"Tailwind 3.4 · Utility-first styling and design tokens",rgb:"56, 189, 248",icon:<Icon>
    <path d="M5 11c2-4 5-6 9-5 2.2.6 3.2 2.2 5 3.5 2 1.4 4.3 1.5 8-.5-2 4-5 6-9 5-2.2-.6-3.2-2.2-5-3.5-2-1.4-4.3-1.5-8 .5Z" />
    <path d="M5 20c2-4 5-6 9-5 2.2.6 3.2 2.2 5 3.5 2 1.4 4.3 1.5 8-.5-2 4-5 6-9 5-2.2-.6-3.2-2.2-5-3.5-2-1.4-4.3-1.5-8 .5Z" />
  </Icon>},{id:"node",name:"Node.js",version:"22",desc:"Node.js 22 · API routes, workers and background jobs",rgb:"74, 222, 128",icon:<Icon>
    <path d="m16 3 11 6.5v13L16 29 5 22.5v-13Z" />
    <circle cx="16" cy="16" r="3.4" />
  </Icon>},{id:"postgres",name:"Postgres",version:"16",desc:"PostgreSQL 16 · Primary database with row-level security",rgb:"129, 140, 248",icon:<Icon>
    <ellipse cx="16" cy="8" rx="10" ry="4" />
    <path d="M6 8v8c0 2.2 4.5 4 10 4s10-1.8 10-4V8" />
    <path d="M6 16v8c0 2.2 4.5 4 10 4s10-1.8 10-4v-8" />
  </Icon>},{id:"redis",name:"Redis",version:"7",desc:"Redis 7 · Caching, rate limits and queues",rgb:"248, 113, 113",icon:<Icon>
    <path d="m16 5 11 5-11 5-11-5Z" />
    <path d="m5 15 11 5 11-5" />
    <path d="m5 20 11 5 11-5" />
  </Icon>},{id:"docker",name:"Docker",version:"27",desc:"Docker 27 · Identical builds from laptop to production",rgb:"59, 130, 246",icon:<Icon>
    <rect x="5" y="12" width="5" height="5" rx="1" />
    <rect x="11.5" y="12" width="5" height="5" rx="1" />
    <rect x="18" y="12" width="5" height="5" rx="1" />
    <rect x="11.5" y="6" width="5" height="5" rx="1" />
    <path d="M3 19h23.5c1.2-3 3-3.5 3-3.5-.4 5-4.5 10-13 10C8 25.5 3 22.5 3 19Z" />
  </Icon>}];

export function GlowCard({accent:S,className:_="",children:O}){const[d,z]=Tl.useState({x:0,y:0}),[D,Y]=Tl.useState(!1),F=mh[S],R=c((K,hl,Al)=>{const P=Al.getBoundingClientRect();z({x:K-P.left,y:hl-P.top})},"moveTo"),p=c(K=>R(K.clientX,K.clientY,K.currentTarget),"handleMouseMove"),j=c(K=>{const hl=K.touches[0];hl&&(R(hl.clientX,hl.clientY,K.currentTarget),Y(!0))},"handleTouch"),I=`radial-gradient(220px circle at ${d.x}px ${d.y}px, black, transparent 75%)`;return <div onMouseMove={p} onMouseEnter={c(()=>Y(!0),"onMouseEnter")} onMouseLeave={c(()=>Y(!1),"onMouseLeave")} onTouchStart={j} onTouchMove={j} onTouchEnd={c(()=>Y(!1),"onTouchEnd")} onFocus={c(()=>Y(!0),"onFocus")} onBlur={c(K=>{K.currentTarget.contains(K.relatedTarget)||Y(!1)},"onBlur")} className={zt("relative rounded-3xl",_)}>
    <div aria-hidden="true" className="absolute inset-0 rounded-3xl bg-white/10" />
    <div aria-hidden="true" className={zt("absolute inset-0 rounded-3xl transition-opacity duration-500",D?"opacity-100":"opacity-0")} style={{background:`radial-gradient(240px circle at ${d.x}px ${d.y}px, rgba(${F}, 0.95), transparent 70%)`}} />
    <div aria-hidden="true" className="absolute inset-px overflow-hidden rounded-[23px] bg-[#0b0d15]">
      <div className={zt("absolute inset-0 transition-opacity duration-500",D?"opacity-100":"opacity-0")} style={{background:`radial-gradient(380px circle at ${d.x}px ${d.y}px, rgba(${F}, 0.14), transparent 65%)`}} />
      <div className={zt("absolute inset-0 transition-opacity duration-500",D?"opacity-100":"opacity-0")} style={{backgroundImage:gh,backgroundSize:"26px 26px",maskImage:I,WebkitMaskImage:I}} />
    </div>
    <div className="relative z-10 flex h-full flex-col p-5 sm:p-6">{O}</div>
  </div>}

export function CardTitle({children:S,right:_}){return <div className="mb-4 flex items-center justify-between gap-3">
    <h3 className="text-sm font-medium text-slate-300">{S}</h3>
    {_}
  </div>}

export function LiveBadge(){return <span className="flex items-center gap-1.5 text-xs text-emerald-300">
    <span className="tb-pulse h-1.5 w-1.5 rounded-full bg-emerald-400" />
    Live
  </span>}

export function LatencyCard(){const[S,_]=Tl.useState(Th),[O,d]=Tl.useState(()=>of.map(P=>P.base)),[z,D]=Tl.useState(null);Tl.useEffect(()=>{const P=window.setInterval(()=>{_(ul=>[...ul.slice(1),Qn(ul[ul.length-1]+(Math.random()-.5)*16,22,88)]),d(of.map(ul=>Math.round(Qn(ul.base+(Math.random()-.5)*14,8,140))))},Cn);return()=>window.clearInterval(P)},[]);const Y=Math.round(S[S.length-1]),F=Math.round(S.reduce((P,ul)=>P+ul,0)/S.length),R=Math.round(Math.max(...S)),p=T0(Y,500),j=S.map((P,ul)=>({x:ul/(S.length-1)*100,y:95-P/100*85})),I=Eh(j),K=`${I} L 100 100 L 0 100 Z`,hl=z??S.length-1,Al=c(P=>{const ul=P.currentTarget.getBoundingClientRect(),nt=Qn((P.clientX-ul.left)/ul.width,0,1);D(Math.round(nt*(S.length-1)))},"handleChartMove");return <GlowCard accent="indigo" className="min-h-[420px] sm:col-span-2 lg:row-span-2">
    <CardTitle right={<LiveBadge />}>Server latency</CardTitle>
    <div className="mb-3 flex flex-wrap items-end gap-x-5 gap-y-2">
      <div className="flex items-end gap-1.5">
        <span className="text-5xl font-semibold leading-none tracking-tight text-white [font-variant-numeric:tabular-nums]">{Math.round(p)}</span>
        <span className="mb-1 text-sm text-slate-500">ms</span>
      </div>
      <div className="mb-1 flex gap-4 text-xs text-slate-400">
        <span>
          avg 
          <b className="font-medium text-slate-200">
            {F}
            ms
          </b>
        </span>
        <span>
          peak 
          <b className="font-medium text-slate-200">
            {R}
            ms
          </b>
        </span>
      </div>
    </div>
    <div className="relative min-h-[130px] flex-1 cursor-crosshair" onMouseMove={Al} onMouseLeave={c(()=>D(null),"onMouseLeave")}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" role="img" aria-label="Server latency over the last minute">
        <defs>
          <linearGradient id="tb-lat-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[25,50,75].map(P=><line key={P} x1="0" x2="100" y1={P} y2={P} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />)}
        <path d={K} fill="url(#tb-lat-fill)" />
        <path d={I} fill="none" stroke="#a5b4fc" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{filter:"drop-shadow(0 0 6px rgba(129,140,248,0.7))"}} />
        {z!==null&&<line x1={j[z].x} x2={j[z].x} y1="0" y2="100" stroke="rgba(165,180,252,0.45)" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />}
      </svg>
      <span aria-hidden="true" className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-indigo-200 bg-indigo-500 shadow-[0_0_12px_rgba(129,140,248,0.9)]" style={{left:`${j[hl].x}%`,top:`${j[hl].y}%`}} />
      {z!==null&&<div aria-hidden="true" className="pointer-events-none absolute -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-white/10 bg-[#161a2b]/95 px-2.5 py-1.5 text-xs shadow-xl backdrop-blur-md" style={{left:`clamp(48px, ${j[z].x}%, calc(100% - 48px))`,top:`calc(${j[z].y}% - 14px)`}}>
          <div className="text-slate-400">
            {Math.round((S.length-1-z)*Cn/1e3)}
            s ago
          </div>
          <div className="font-medium text-white">
            {Math.round(S[z])}
             ms
          </div>
        </div>}
    </div>
    <div className="mt-2 flex justify-between text-[11px] text-slate-500">
      <span>
        {Math.round(x0*Cn/1e3)}
        s ago
      </span>
      <span>now</span>
    </div>
    <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
      {of.map((P,ul)=>{const nt=ph(O[ul]);return <li key={P.name} className="flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm transition-colors duration-200 hover:bg-white/[0.05]">
          <span className={zt("h-2 w-2 shrink-0 rounded-full",nt.dot)} />
          <span className="flex-1 text-slate-300">{P.name}</span>
          <span className={zt("text-xs [font-variant-numeric:tabular-nums]",nt.text)}>
            {O[ul]}
             ms
          </span>
        </li>})}
    </ul>
  </GlowCard>}

export function TerminalCard(){const[S,_]=Tl.useState(1);Tl.useEffect(()=>{const D=window.setInterval(()=>{_(Y=>Y>=Xn.length+4?1:Y+1)},850);return()=>window.clearInterval(D)},[]);const O=Math.min(S,Xn.length),d=Math.max(0,O-bh),z=Xn.slice(d,O);return <GlowCard accent="fuchsia" className="min-h-[340px] sm:col-span-2 lg:col-span-1 lg:row-span-2">
    <CardTitle right={<span className="flex items-center gap-1.5" aria-hidden="true">
      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
    </span>}>deploy.sh</CardTitle>
    <div className="flex flex-1 flex-col justify-end gap-1.5 overflow-hidden rounded-xl border border-white/5 bg-black/30 p-4 font-mono text-xs leading-relaxed" aria-label="Deploy log" role="log">
      {z.map((D,Y)=>{const F=Sh[D.type],R=d+Y===O-1;return <div key={d+Y} className="tb-slide flex gap-2">
          <span className={zt("w-3 shrink-0 text-center",F.markClass)}>{F.mark}</span>
          <span className={zt("min-w-0 break-words",F.textClass)}>
            {D.text}
            {R&&O<Xn.length&&<span className="tb-blink ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-fuchsia-300" />}
          </span>
        </div>})}
    </div>
  </GlowCard>}

export function LighthouseCard(){const _=2*Math.PI*20;return <GlowCard accent="emerald" className="min-h-[200px]">
    <CardTitle>Lighthouse</CardTitle>
    <div className="flex flex-1 items-center justify-between gap-1">
      {xh.map(O=><div key={O.label} className="group flex flex-col items-center gap-2">
          <div className="relative h-14 w-14">
            <svg viewBox="0 0 50 50" className="h-full w-full -rotate-90" aria-hidden="true">
              <circle cx="25" cy="25" r={20} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
              <circle cx="25" cy="25" r={20} fill="none" stroke="#34d399" strokeWidth="4" strokeLinecap="round" strokeDasharray={_} className="tb-ring transition-[filter] duration-300 group-hover:[filter:drop-shadow(0_0_5px_#34d399)]" style={{"--from":`${_}`,"--to":`${_*(1-O.score/100)}`}} />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-white">{O.score}</span>
          </div>
          <span className="text-[11px] text-slate-500">{O.label}</span>
        </div>)}
    </div>
  </GlowCard>}

export function ThroughputCard(){const[S,_]=Tl.useState(()=>Array.from({length:16},(D,Y)=>1500+Math.sin(Y*.8)*300+Y*53%5*40));Tl.useEffect(()=>{const D=window.setInterval(()=>{_(Y=>[...Y.slice(1),Qn(Y[Y.length-1]+(Math.random()-.45)*420,900,2600)])},Cn);return()=>window.clearInterval(D)},[]);const O=S[S.length-1],d=T0(O,600),z=Math.max(...S);return <GlowCard accent="cyan" className="min-h-[200px]">
    <CardTitle right={<LiveBadge />}>Requests / sec</CardTitle>
    <div className="text-4xl font-semibold leading-none tracking-tight text-white [font-variant-numeric:tabular-nums]">{Math.round(d).toLocaleString("en-US")}</div>
    <div className="mt-auto flex h-14 items-end gap-1" aria-hidden="true">
      {S.map((D,Y)=><span key={Y} className={zt("flex-1 rounded-sm transition-all duration-700 ease-out",Y===S.length-1?"bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.8)]":"bg-cyan-400/30")} style={{height:`${Math.max(D/z*100,8)}%`}} />)}
    </div>
  </GlowCard>}

export function StackCard(){const[S,_]=Tl.useState(null),O=g0.find(d=>d.id===S);return <GlowCard accent="amber" className="min-h-[200px] sm:col-span-2 lg:col-span-4">
    <CardTitle>Tech stack</CardTitle>
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
      {g0.map(d=>{const z=d.id===S;return <li key={d.id}>
          <button type="button" onMouseEnter={c(()=>_(d.id),"onMouseEnter")} onMouseLeave={c(()=>_(null),"onMouseLeave")} onFocus={c(()=>_(d.id),"onFocus")} onBlur={c(()=>_(null),"onBlur")} aria-label={`${d.name} ${d.version}`} className="flex w-full flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300" style={{color:z?`rgb(${d.rgb})`:"#94a3b8",borderColor:z?`rgba(${d.rgb}, 0.55)`:"rgba(255,255,255,0.08)",background:z?`rgba(${d.rgb}, 0.1)`:"rgba(255,255,255,0.03)",transform:z?"translateY(-3px)":"translateY(0)",boxShadow:z?`0 10px 30px -10px rgba(${d.rgb}, 0.5)`:"none"}}>
            {d.icon}
            <span className={zt("text-xs font-medium transition-colors duration-300",z?"text-white":"text-slate-300")}>{d.name}</span>
            <span className="text-[10px] text-slate-500">
              v
              {d.version}
            </span>
          </button>
        </li>})}
    </ul>
    <p className="mt-4 min-h-[20px] text-sm text-slate-400" aria-live="polite">
      {O?<span key={O.id} className="tb-fade">{O.desc}</span>:"Hover or tab to a tool to see what we use it for."}
    </p>
  </GlowCard>}

export function TechStackBento(){return <>
    <style>
      {`
        /* Pulsing "live" dot */
        @keyframes tb-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        .tb-pulse { animation: tb-pulse 1.6s ease-in-out infinite; }

        /* Terminal lines slide up as they appear */
        @keyframes tb-slide {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .tb-slide { animation: tb-slide 0.3s ease both; }

        /* Blinking terminal cursor */
        @keyframes tb-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        .tb-blink { animation: tb-blink 1s steps(2, start) infinite; }

        /* Score rings fill up */
        @keyframes tb-ring { from { stroke-dashoffset: var(--from); } to { stroke-dashoffset: var(--to); } }
        .tb-ring { animation: tb-ring 1.2s cubic-bezier(0.4, 0, 0.2, 1) both; }

        /* Description text fades in */
        @keyframes tb-fade {
          from { opacity: 0; transform: translateY(3px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .tb-fade { display: inline-block; animation: tb-fade 0.3s ease both; }

        /* Reduced motion: show everything in its final state */
        @media (prefers-reduced-motion: reduce) {
          .tb-pulse, .tb-slide, .tb-blink, .tb-ring, .tb-fade { animation: none; }
        }
      `}
    </style>
    <section className="w-full bg-[#07080d] px-4 py-14 text-slate-200 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-amber-300">Tech stack</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Built on tools we trust, watched in real time</h2>
          <p className="mt-3 text-slate-400">
            Live numbers from production, the pipeline that ships it and the stack underneath.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[210px] lg:grid-cols-4">
          <LatencyCard />
          <TerminalCard />
          <LighthouseCard />
          <ThroughputCard />
          <StackCard />
        </div>
      </div>
    </section>
  </>}

export function DemoOne(){return <TechStackBento />}

export function App(){const _=new URL(window.location.href).searchParams.get("theme");return <nh defaultTheme={_||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </nh>}
