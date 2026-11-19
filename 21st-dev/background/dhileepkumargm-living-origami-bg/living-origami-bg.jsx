/**
 * LivingOrigami bg (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: dhileepkumargm
 * Source: https://21st.dev/@dhileepkumargm/components/living-origami-bg
 * Detected Dependencies: react, react-dom, next-themes
 * Discovered Symbols: App$1, DemoOne
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function App$1(){return <div className="w-screen min-h-screen flex justify-center items-center"><DemoOne /></div>}

const K1=f(()=>{const O=f((k,J)=>Math.random()*(J-k)+k,"random");return <main className="hero-section w-full h-screen">
    {[...Array(15)].map((k,J)=>{const S=O(20,40),x=O(-40,0),L=O(.2,.8);return <div key={J} className="drifter-container" style={{"--y-start":`${O(-30,30)}vh`,"--y-end":`${O(-30,30)}vh`,"--r-start":`${O(-30,30)}deg`,"--r-end":`${O(-30,30)}deg`,animationDuration:`${S}s`,animationDelay:`${x}s`}}>
        <div className="origami-crane" style={{transform:`scale(${L})`,animationDelay:`${O(-4,0)}s`}}>
          <div className="crane-part body" />
          <div className="crane-part wing-left" />
          <div className="crane-part wing-right" />
          <div className="crane-part tail" />
        </div>
      </div>})}
    <div className="relative z-10 text-center p-8 max-w-2xl" />
  </main>},"Component");

export function DemoOne(){return <K1 />}

export function App(){const k=new URL(window.location.href).searchParams.get("theme");return <V1 defaultTheme={k||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </V1>}
