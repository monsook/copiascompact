/**
 * Tailwind CSS Background Snippet (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: ibelick
 * Source: https://21st.dev/@ibelick/components/tailwind-css-background-snippet
 * Detected Dependencies: react, react-dom, next-themes
 * Discovered Symbols: cn, HeroDemo
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn(...r){return iy(Oh(r))}

const fy=i(()=><div className={cy("w-full relative h-screen")}>
    <div className="absolute inset-0">
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]" />
    </div>
  </div>,"Hero");

export function HeroDemo(){return <fy />}

export function App(){const D=new URL(window.location.href).searchParams.get("theme");return <Eh defaultTheme={D||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </Eh>}
