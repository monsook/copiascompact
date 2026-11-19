/**
 * Stat Card (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: aadixc0de
 * Source: https://21st.dev/@aadixc0de/components/stat-card
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: cn, StatCardGroup, formatValue, createIcon, Sparkline, StatCard, seriesAt, FitFrame, MoreOn, StatCardPreview
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn(...o){return xy(V0(o))}

const zy=":root{--chatcn-border:var(--chatcn-gray-400);--chatcn-card:oklch(1 0 0);--chatcn-chart-1:oklch(0.560 0.170 255);--chatcn-fg:var(--chatcn-gray-1000);--chatcn-fg-faint:var(--chatcn-gray-700);--chatcn-fg-muted:var(--chatcn-gray-900);--chatcn-fg-subtle:var(--chatcn-gray-800);--chatcn-fill:var(--chatcn-gray-100);--chatcn-gray-100:oklch(0.970 0 0);--chatcn-gray-1000:oklch(0.145 0 0);--chatcn-gray-400:oklch(0.910 0 0);--chatcn-gray-700:oklch(0.700 0 0);--chatcn-gray-800:oklch(0.525 0 0);--chatcn-gray-900:oklch(0.440 0 0);--chatcn-green:oklch(0.530 0.130 150);--chatcn-radius-lg:12px;--chatcn-radius-xs:4px;--chatcn-red:oklch(0.560 0.200 27);--chatcn-shadow-sm:0 0 0 1px oklch(0 0 0 / 0.06), 0 1px 2px -1px oklch(0 0 0 / 0.06), 0 2px 4px oklch(0 0 0 / 0.04)}.dark{--chatcn-border:var(--chatcn-gray-400);--chatcn-card:oklch(0.175 0 0);--chatcn-chart-1:oklch(0.700 0.150 252);--chatcn-fg:var(--chatcn-gray-1000);--chatcn-fg-faint:var(--chatcn-gray-700);--chatcn-fg-muted:var(--chatcn-gray-900);--chatcn-fg-subtle:var(--chatcn-gray-800);--chatcn-fill:var(--chatcn-gray-100);--chatcn-gray-100:oklch(0.195 0 0);--chatcn-gray-1000:oklch(0.970 0 0);--chatcn-gray-400:oklch(0.285 0 0);--chatcn-gray-700:oklch(0.500 0 0);--chatcn-gray-800:oklch(0.620 0 0);--chatcn-gray-900:oklch(0.720 0 0);--chatcn-green:oklch(0.760 0.150 152);--chatcn-red:oklch(0.700 0.175 22);--chatcn-shadow-sm:0 0 0 1px oklch(1 0 0 / 0.08), inset 0 1px 0 oklch(1 0 0 / 0.03), 0 2px 4px oklch(0 0 0 / 0.4)}";

if(typeof document<"u"&&!document.getElementById("chatcn-stat-card")){const o=document.createElement("style");o.id="chatcn-stat-card",o.textContent=zy,document.head.appendChild(o)}

export function StatCardGroup({className:o,children:T,...b}){return <div data-slot="stat-card-group" role="group" className={Me("rounded-(--chatcn-radius-lg) bg-(color:--chatcn-card) shadow-(--chatcn-shadow-sm) flex min-w-0 flex-wrap overflow-hidden","[&>[data-slot=stat-card]]:-ms-px [&>[data-slot=stat-card]]:-mt-px [&>[data-slot=stat-card]]:flex-[1_1_11rem]","[&>[data-slot=stat-card]]:border-(color:--chatcn-border) [&>[data-slot=stat-card]]:border-s [&>[data-slot=stat-card]]:border-t","[&>[data-slot=stat-card]]:rounded-none [&>[data-slot=stat-card]]:shadow-none",o)} {...b}>{T}</div>}

export function formatValue(o,T="number",{currency:b="USD",locale:s="en-US",signed:z=!1}={}){const O=T==="currency"?{style:"currency",currency:b,minimumFractionDigits:0,maximumFractionDigits:2}:T==="percent"?{style:"percent",maximumFractionDigits:1}:T==="compact"?{notation:"compact",maximumFractionDigits:1}:{maximumFractionDigits:2};return new Intl.NumberFormat(s,{...O,...z?{signDisplay:"exceptZero"}:{}}).format(o)}

const _y=c(o=>o.split("-").map(T=>T.charAt(0).toUpperCase()+T.slice(1)).join(""),"toPascal");

export function createIcon(o,T){const b=Ft.forwardRef(c(function({size:z=24,strokeWidth:O=1.5,absoluteStrokeWidth:U=!1,color:w="currentColor",title:x,className:S,children:H,...K},W){const ct=U?Number(O)*24/Number.parseFloat(String(z)):O,I=!!(x||K["aria-label"]||K["aria-labelledby"]);return Ft.createElement("svg",{ref:W,xmlns:"http://www.w3.org/2000/svg",width:z,height:z,viewBox:"0 0 24 24",fill:"none",stroke:w,strokeWidth:ct,strokeLinecap:"round",strokeLinejoin:"round","data-slot":"icon",className:S?`chatcn-icon chatcn-icon-${o} ${S}`:`chatcn-icon chatcn-icon-${o}`,...I?{role:"img"}:{"aria-hidden":!0},...K},x?Ft.createElement("title",null,x):null,...T.map(([ot,rt],Mt)=>Ft.createElement(ot,{key:Mt,...rt})),H)},"ChatcnIcon"));return b.displayName=`${_y(o)}Icon`,b}

const Oy=[["path",{d:"M5 12h14"}]],Dy=Df("minus",Oy),Ry=[["path",{d:"M7 7h7.5A2.5 2.5 0 0 1 17 9.5V17"}],["path",{d:"m7 17 6.46-6.46"}]],Uy=Df("arrow-up-right",Ry),Ny=[["path",{d:"M17 7v7.5a2.5 2.5 0 0 1-2.5 2.5H7"}],["path",{d:"m7 7 6.46 6.46"}]],Hy=Df("arrow-down-right",Ny),qy=" ";

export function Sparkline({values:o,area:T=!0,className:b,...s}){const z=o.filter(ct=>Number.isFinite(ct));if(z.length<2)return <svg aria-hidden="true" className={Me("h-8 w-24",b)} {...s} />;const O=Math.min(...z),w=Math.max(...z)-O||1,x=z.map((ct,I)=>[I/(z.length-1)*94+3,29-(ct-O)/w*26]),S=x.map(([ct,I],ot)=>`${ot===0?"M":"L"}${ct},${I}`).join(""),[H,K]=x[x.length-1],[W]=x[0];return <svg aria-hidden="true" viewBox="0 0 100 32" preserveAspectRatio="none" data-slot="sparkline" className={Me("h-8 w-24 overflow-visible",b)} {...s}>
    {T?<path d={`${S}L${H},32L${W},32Z`} fill="var(--chatcn-chart-1)" opacity="0.12" />:null}
    <path d={S} fill="none" stroke="var(--chatcn-chart-1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    <path d={`M${H},${K}h0`} stroke="var(--chatcn-card)" strokeWidth="9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    <path d={`M${H},${K}h0`} stroke="var(--chatcn-chart-1)" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
  </svg>}

export function StatCard({label:o,value:T,format:b="number",unit:s,currency:z,locale:O,delta:U,goodDirection:w="up",trend:x,hint:S,loading:H=!1,streaming:K=!1,size:W="default",variant:ct="card",className:I,...ot}){const rt=T!=null&&T!=="",Mt=typeof T=="number"?Fn(T,b,{currency:z,locale:O}):String(T??""),wt=H||!rt&&K;let Tt="text-(color:--chatcn-fg-muted)",Dt=Dy,$="No change";if(U&&U.value!==0){const X=U.value>0;Dt=X?Uy:Hy,$=X?"Up":"Down",w!=="neutral"&&(Tt=w==="up"===X?"text-(color:--chatcn-green) font-medium":"text-(color:--chatcn-red)")}const At=U?Fn(U.value,U.format??"percent",{currency:z,locale:O,signed:!0}):"",Rt=x&&x.length>1?`Trend over ${x.length} periods, from ${Fn(x[0],b,{currency:z,locale:O})} to ${Fn(x[x.length-1],b,{currency:z,locale:O})}.`:void 0;return <div data-slot="stat-card" aria-busy={wt||void 0} className={Me("text-[0.875rem]/[1.25rem] tracking-[-0.003em] text-(color:--chatcn-fg) flex min-w-0 flex-col gap-1",ct==="card"&&"rounded-(--chatcn-radius-lg) bg-(color:--chatcn-card) shadow-(--chatcn-shadow-sm) p-4",I)} {...ot}>
    <div className="text-[0.8125rem]/[1.25rem] text-(color:--chatcn-fg-subtle) flex min-w-0 items-center gap-2"><span className="truncate">{o}</span></div>
    <div className="flex min-w-0 items-end justify-between gap-3">
      {wt?<span aria-hidden="true" className={Me("bg-(color:--chatcn-fill) rounded-(--chatcn-radius-xs) block",W==="lg"?"my-1.5 h-8 w-28":"my-1 h-6 w-20")} />:<span data-slot="stat-card-value" className={Me("text-(color:--chatcn-fg) shrink-0 font-semibold tracking-tight whitespace-nowrap tabular-nums",W==="lg"?"text-[2.5rem]/[2.75rem] tracking-[-0.035em]":"text-[1.5rem]/[2rem] tracking-[-0.022em]")}>
          {rt?Mt:"-"}
          {s&&rt?<span className="text-[0.875rem]/[1.25rem] tracking-[-0.003em] text-(color:--chatcn-fg-subtle) ms-0.5 font-normal tracking-normal">
              {qy}
              {s}
            </span>:null}
        </span>}
      {x&&x.length>1?<>
          <Sparkline values={x} className={Me("mb-1 min-w-6 flex-1",W==="lg"?"h-10 max-w-32":"h-7 max-w-20")} />
          <span className="sr-only">{Rt}</span>
        </>:null}
    </div>
    {U?<span className={Me("text-[0.8125rem]/[1.25rem] flex min-w-0 items-center gap-1 tabular-nums",Tt)}>
        <advanceTimers aria-hidden="true" className="size-3.5 shrink-0" />
        <span className="sr-only">{$}</span>
        <span className="shrink-0 font-medium">{At}</span>
        {U.label?<span className="text-(color:--chatcn-fg-subtle) truncate">{U.label}</span>:null}
      </span>:wt?<span aria-hidden="true" className="bg-(color:--chatcn-fill) rounded-(--chatcn-radius-xs) my-1 block h-3 w-24" />:null}
    {S?<p className="text-[0.75rem]/[1rem] text-(color:--chatcn-fg-subtle) text-pretty">{S}</p>:null}
  </div>}

const By=c(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,"reducedMotion"),Gy=1100,jd=12,Tf=c(o=>Math.exp(-((o-14)**2)/10),"spike"),Ef=c((o,T)=>{const b=Math.sin(o*12.9898+T*78.233)*43758.5453;return b-Math.floor(b)-.5},"wobble");

export function seriesAt(o){const T=c(b=>Array.from({length:jd},(s,z)=>b(o+z-jd)),"make");return{requests:T(b=>124e4+b*9e3-Tf(b)*42e4+Ef(b,1)*3e4),latency:T(b=>128+Tf(b)*340+Ef(b,2)*14),errors:T(b=>.0031+Tf(b)*.021+Ef(b,3)*8e-4)}}

const Cy="html,body{overflow:hidden}[data-fit-small] [data-fit-hide]{display:none!important}";

export function FitFrame({children:o,mode:T="scale",hideBelow:b=360,minWidth:s}){const z=Ft.useRef(null),[O,U]=Ft.useState(!1);Ft.useLayoutEffect(()=>{const x=z.current;if(!x)return;const S=c(()=>{const ct=window.innerWidth,I=window.innerHeight;x.toggleAttribute("data-fit-small",I<b);const ot=Math.max(x.offsetWidth,x.scrollWidth),rt=Math.max(x.offsetHeight,x.scrollHeight),Mt=T==="scale"?Math.min(1,ct/ot,I/rt):1;x.style.transform=Mt<1?`scale(${Mt})`:"",U(T==="crop"&&rt>I+1)},"measure");S();const H=new ResizeObserver(S);H.observe(x);let K=0;const W=new MutationObserver(()=>{cancelAnimationFrame(K),K=requestAnimationFrame(S)});return W.observe(x,{subtree:!0,childList:!0,characterData:!0}),window.addEventListener("resize",S),()=>{H.disconnect(),W.disconnect(),cancelAnimationFrame(K),window.removeEventListener("resize",S)}},[T,b]);const w="linear-gradient(to bottom, #000 calc(100% - 40px), transparent)";return <div className="flex w-full justify-center overflow-hidden" style={{height:"100dvh",alignItems:T==="crop"?"flex-start":"center",maskImage:O?w:void 0,WebkitMaskImage:O?w:void 0}}>
    <style>{Cy}</style>
    <div ref={z} className="w-full shrink-0" style={{transformOrigin:T==="crop"?"top center":"center",minWidth:s}}>{o}</div>
  </div>}

export function MoreOn({slug:o,children:T}){return <p data-fit-hide={!0} className="text-[0.75rem]/[1rem] text-(color:--chatcn-fg-faint) text-center text-balance">
    {T}
     
    <a href={`https://chatcn.dev/docs/components/${o}`} target="_blank" rel="noopener" className="text-(color:--chatcn-fg-subtle) hover:text-(color:--chatcn-fg) underline underline-offset-2">chatcn.dev</a>
  </p>}

export function StatCardPreview(){const[o,T]=Ft.useState(10);Ft.useEffect(()=>{if(By())return;const O=window.setInterval(()=>T(U=>U>=30?4:U+1),Gy);return()=>window.clearInterval(O)},[]);const b=jy(o),s=c(O=>O[O.length-1],"last"),z=c(O=>(s(O)-O[0])/O[0],"change");return <FitFrame minWidth="34rem">
    <div className="flex w-full flex-col items-center justify-center gap-5 p-6">
      <div className="w-full max-w-xl">
        <StatCardGroup>
          <StatCard size="lg" label="Requests" value={Math.round(s(b.requests))} format="compact" delta={{value:z(b.requests),label:"in 12 min"}} trend={b.requests} />
          <StatCard size="lg" label="p95 latency" value={Math.round(s(b.latency))} unit="ms" delta={{value:z(b.latency),label:"in 12 min"}} goodDirection="down" trend={b.latency} />
          <StatCard size="lg" label="Error rate" value={s(b.errors)} format="percent" delta={{value:s(b.errors)-b.errors[0],format:"percent",label:"pts"}} goodDirection="down" trend={b.errors} />
        </StatCardGroup>
      </div>
      <MoreOn slug="stat-card">Figures with deltas, sparklines and good or bad tone. On</MoreOn>
    </div>
  </FitFrame>}

export function App(){const T=new URL(window.location.href).searchParams.get("theme");return <q0 defaultTheme={T||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </q0>}
