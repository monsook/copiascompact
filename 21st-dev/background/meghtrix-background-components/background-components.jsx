/**
 * Background Components (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: meghtrix
 * Source: https://21st.dev/@meghtrix/components/background-components
 * Detected Dependencies: react, react-dom, next-themes
 * Discovered Symbols: App$1, DemoOne
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function App$1(){return <div className="w-screen min-h-screen flex justify-center items-center"><DemoOne /></div>}

const K1=f(()=>{const[_,P]=ge.useState(0);return <div className="min-h-screen w-full relative bg-white">
    <div className="absolute inset-0 z-0" style={{backgroundImage:`
        radial-gradient(circle at center, #FFF991 0%, transparent 70%)
      `,opacity:.6,mixBlendMode:"multiply"}} />
  </div>},"Component");

export function DemoOne(){return <K1 />}

export function App(){const P=new URL(window.location.href).searchParams.get("theme");return <V1 defaultTheme={P||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </V1>}
