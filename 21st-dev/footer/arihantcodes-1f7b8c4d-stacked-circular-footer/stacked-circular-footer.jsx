/**
 * Stacked Circular Footer (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: arihantcodes_1f7b8c4d
 * Source: https://21st.dev/@arihantcodes_1f7b8c4d/components/stacked-circular-footer
 * Detected Dependencies: react, react-dom, framer-motion, lucide-react, next-themes
 * Discovered Symbols: cn, Card, ChipsVisual, PersonVisual, StrikeVisual, ReviewVisual, BentoMiniUI, BentoMiniUIDemo
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn(...i){return rw(RM(i))}

const Fs=[.42,0,0,1];

export function Card({title:i,body:a,children:o}){const r=ot.useRef(null),f=SM(r,{once:!0,amount:.6});return <div ref={r} className="flex flex-col overflow-hidden rounded-[12px] border border-white/[0.08] bg-[#111c33]">
    <div className="relative flex h-[260px] items-center justify-center overflow-hidden px-6">{o(f)}</div>
    <div className="px-7 pb-7">
      <h3 className="font-serif text-[24px] font-light leading-[1.2] text-white">{i}</h3>
      <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed text-white/55">{a}</p>
    </div>
  </div>}

export function ChipsVisual({on:i,items:a,highlight:o}){const r=[{x:-150,y:0},{x:0,y:-52},{x:140,y:30}];return <div className="relative h-[180px] w-full">
    {a.slice(0,3).map((f,d)=><li.div key={f} className="absolute left-1/2 top-1/2 w-[190px] rounded-[8px] border border-white/10 bg-[#1a2846] p-3" style={{marginLeft:-95,marginTop:-30}} initial={{opacity:0,x:r[d].x,y:r[d].y+30}} animate={i?{opacity:1,x:r[d].x,y:r[d].y}:{}} transition={{duration:.9,ease:Fs,delay:.1+d*.1}}>
        <p className="text-[13px] text-white/85">{f}</p>
        <span className="mt-2 block h-1.5 w-3/4 rounded-full bg-white/10" />
        <span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-white/10" />
      </li.div>)}
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
      <li.span className="rounded-[6px] bg-[#f2b24c] px-2.5 py-1 text-[12px] text-[#0b1424]" initial={{opacity:0,scale:.6}} animate={i?{opacity:1,scale:[.6,1.12,1]}:{}} transition={{duration:.6,delay:.75}}>{o}</li.span>
    </div>
  </div>}

export function PersonVisual({on:i,name:a,role:o,photo:r,line:f}){return <li.div className="w-[280px] rounded-[10px] border border-white/10 bg-[#1a2846] p-4" initial={{opacity:0,y:40}} animate={i?{opacity:1,y:0}:{}} transition={{duration:.9,ease:Fs}}>
    <div className="flex items-center gap-3">
      <img src={r} alt="" className="size-11 rounded-[8px] object-cover" />
      <div>
        <p className="text-[14px] text-white">{a}</p>
        <p className="text-[12px] text-white/50">{o}</p>
      </div>
    </div>
    <li.div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-[13px] text-white/80" initial={{opacity:0}} animate={i?{opacity:1}:{}} transition={{delay:.7,duration:.5}}>
      <vd className="size-3.5 text-[#f2b24c]" strokeWidth={2.4} />
      {f}
    </li.div>
  </li.div>}

export function StrikeVisual({on:i,title:a,keep:o,strike:r}){return <li.div className="w-[300px] rounded-[10px] border border-white/10 bg-[#1a2846] p-4" initial={{opacity:0,y:40}} animate={i?{opacity:1,y:0}:{}} transition={{duration:.9,ease:Fs}}>
    <p className="pb-2 text-[12px] text-white/50">{a}</p>
    <p className="flex items-center gap-2 border-t border-white/10 py-2.5 text-[14px] text-white">
      <vd className="size-3.5 text-[#f2b24c]" strokeWidth={2.4} />
      {o}
    </p>
    {r.map((f,d)=><p key={f} className="relative w-fit border-t border-white/10 py-2.5 pl-[22px] text-[14px] text-white/35">
        {f}
        <li.span className="absolute left-[22px] right-0 top-1/2 h-px origin-left bg-white/45" initial={{scaleX:0}} animate={i?{scaleX:1}:{}} transition={{duration:.5,ease:Fs,delay:.8+d*.25}} />
      </p>)}
  </li.div>}

export function ReviewVisual({on:i,title:a,rows:o,flag:r}){const[f,d]=ot.useState(!1);return ot.useEffect(()=>{if(!i)return;const g=setTimeout(()=>d(!0),2200);return()=>clearTimeout(g)},[i]),<li.div className="w-[320px] rounded-[10px] border border-white/10 bg-[#1a2846] p-4" initial={{opacity:0,y:40}} animate={i?{opacity:1,y:0}:{}} transition={{duration:.9,ease:Fs}}>
    <p className="pb-2 text-[12px] text-white/50">{a}</p>
    {o.map((g,h)=><div key={g} className="flex items-center justify-between gap-3 border-t border-white/10 py-2.5 text-[14px] text-white/85">
        <span className="flex items-center gap-2">
          {h===1&&!f?<span className="size-3.5 rounded-full border border-[#f2b24c]" />:<vd className="size-3.5 text-[#f2b24c]" strokeWidth={2.4} />}
          {g}
        </span>
        {h===1&&<li.span className={Ub("rounded-[4px] px-1.5 py-0.5 text-[11px]",f?"bg-white/10 text-white/70":"bg-[#f2b24c] text-[#0b1424]")} initial={{opacity:0,scale:.7}} animate={i?{opacity:1,scale:1}:{}} transition={{delay:.9,duration:.4}}>{f?"Resolved":r}</li.span>}
      </div>)}
  </li.div>}

export function BentoMiniUI({title:i="A small team with a partner on every file",person:a={name:"Amara Okoye",role:"Founding partner",photo:""},className:o}){return <section className={Ub("w-full bg-[#0b1424] px-6 py-20 md:px-10 md:py-28",o)}>
    <div className="mx-auto max-w-[1312px]">
      <h2 className="max-w-[16ch] font-serif text-[clamp(34px,3.8vw,54px)] font-light leading-[1.08] tracking-[-0.015em] text-white">{i}</h2>
      <div className="mt-14 grid gap-4 md:grid-cols-2">
        <Card title="Built for complex lives" body="Founders, families and growing teams, often all at once. We keep the whole picture in one place.">
          {l(r=><ChipsVisual on={r} items={["Private clients","Founders","Growing teams"]} highlight="One adviser" />,"children")}
        </Card>
        <Card title="You always know who to call" body="The partner who takes your first call stays on your file until the very last signature.">
          {l(r=><PersonVisual on={r} {...a} line="Your file, start to finish" />,"children")}
        </Card>
        <Card title="Senior people on the detail" body="No hand-offs to juniors you have never met. The people you meet are the people doing the work.">
          {l(r=><StrikeVisual on={r} title="Who handles your file" keep="A senior partner" strike={["A junior associate","A call centre"]} />,"children")}
        </Card>
        <Card title="Problems caught early" body="Small details become expensive later. We check everything before anything is filed.">
          {l(r=><ReviewVisual on={r} title="Before we file" rows={["Documents checked","Dates and history","Final sign-off"]} flag="Needs a look" />,"children")}
        </Card>
      </div>
    </div>
  </section>}

const mw="https://cdn.jsdelivr.net/gh/rm-sjent/21st-assets@v1/img/";

export function BentoMiniUIDemo(){return <div className="w-full bg-white" style={{fontFamily:"Geist, ui-sans-serif, system-ui, sans-serif"}}>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300..600&family=Newsreader:ital,opsz,wght@0,6..72,300..500;1,6..72,300..400&display=swap" precedence="default" />
    <style>
      .font-serif{'{'{'}'}font-family:"Newsreader","Iowan Old Style","Palatino Linotype",Georgia,serif{'}'}
    </style>
    <BentoMiniUI person={{name:"Amara Okoye",role:"Founding partner",photo:`${mw}person-amara.jpg`}} />
  </div>}

export function App(){const a=new URL(window.location.href).searchParams.get("theme");return <hT defaultTheme={a||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </hT>}
