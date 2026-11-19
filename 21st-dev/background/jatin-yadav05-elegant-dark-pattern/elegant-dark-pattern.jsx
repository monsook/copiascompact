/**
 * Elegant Dark Pattern (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: jatin-yadav05
 * Source: https://21st.dev/@jatin-yadav05/components/elegant-dark-pattern
 * Detected Dependencies: react, react-dom, next-themes
 * Discovered Symbols: App$1, DarkGradientBg, Home
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function App$1(){return <div className="w-screen min-h-screen flex justify-center items-center"><Home /></div>}

export function DarkGradientBg({children:O,className:P}){return <div className="relative min-h-screen w-full bg-black w-full overflow-hidden">
    <div className="absolute inset-0">
      <div className="absolute inset-0 opacity-100" style={{background:"radial-gradient(100% 100% at 0% 0%, rgb(46, 46, 46) 0%, rgb(0, 0, 0) 100%)",mask:"radial-gradient(125% 100% at 0% 0%, rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0.224) 88.2883%, rgba(0, 0, 0, 0) 100%)"}}>
        <div className="absolute inset-0 opacity-20" style={{background:"linear-gradient(rgb(0, 207, 255) 0%, rgba(0, 207, 255, 0) 100%)",mask:"linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 20%, rgba(0, 0, 0, 0) 36%, rgb(0, 0, 0) 55%, rgba(0, 0, 0, 0.13) 67%, rgb(0, 0, 0) 78%, rgba(0, 0, 0, 0) 97%)",transform:"skewX(45deg)"}} />
        <div className="absolute inset-0 opacity-20" style={{background:"linear-gradient(rgb(0, 207, 255) 0%, rgba(0, 207, 255, 0) 100%)",mask:"linear-gradient(90deg, rgba(0, 0, 0, 0) 11%, rgb(0, 0, 0) 25%, rgba(0, 0, 0, 0.55) 41%, rgba(0, 0, 0, 0.13) 67%, rgb(0, 0, 0) 78%, rgba(0, 0, 0, 0) 97%)",transform:"skewX(45deg)"}} />
        <div className="absolute inset-0 opacity-20" style={{background:"linear-gradient(rgb(0, 207, 255) 0%, rgba(0, 207, 255, 0) 100%)",mask:"linear-gradient(90deg, rgba(0, 0, 0, 0) 9%, rgb(0, 0, 0) 20%, rgba(0, 0, 0, 0.55) 28%, rgba(0, 0, 0, 0.424) 40%, rgb(0, 0, 0) 48%, rgba(0, 0, 0, 0.267) 54%, rgba(0, 0, 0, 0.13) 78%, rgb(0, 0, 0) 88%, rgba(0, 0, 0, 0) 97%)",transform:"skewX(45deg)"}} />
        <div className="absolute inset-0 opacity-20" style={{background:"linear-gradient(rgb(0, 207, 255) 0%, rgba(0, 207, 255, 0) 100%)",mask:"linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 17%, rgba(0, 0, 0, 0.55) 26%, rgb(0, 0, 0) 35%, rgba(0, 0, 0, 0) 47%, rgba(0, 0, 0, 0.13) 69%, rgb(0, 0, 0) 79%, rgba(0, 0, 0, 0) 97%)",transform:"skewX(45deg)"}} />
        <div className="absolute inset-0 opacity-20" style={{background:"linear-gradient(rgb(0, 207, 255) 0%, rgba(0, 207, 255, 0) 100%)",mask:"linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 20%, rgba(0, 0, 0, 0.55) 27%, rgb(0, 0, 0) 42%, rgba(0, 0, 0, 0) 48%, rgba(0, 0, 0, 0.13) 67%, rgb(0, 0, 0) 74%, rgb(0, 0, 0) 82%, rgba(0, 0, 0, 0.47) 88%, rgba(0, 0, 0, 0) 97%)",transform:"skewX(45deg)"}} />
      </div>
    </div>
    <div className="absolute inset-0 opacity-5 bg-repeat" style={{backgroundImage:'url("https://cdn.21st.dev/assets/mirror/f5/f55dfc553c100e6da0ad95258a042b4100f0ff4bb03a5313d1f541984275e262.png")',backgroundSize:"149.76px"}} />
    <div className="absolute inset-0 opacity-20" style={{backgroundImage:"radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)",backgroundSize:"20px 20px"}} />
    <div className="absolute inset-0 bg-gradient-radial from-slate-800/20 via-transparent to-transparent" />
    <div className="relative z-10">{O}</div>
  </div>}

export function Home(){return <DarkGradientBg>
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center space-y-6 p-8">
        <h1 className="text-4xl font-bold text-white">Dark Gradient Background</h1>
        <p className="text-lg text-gray-300 max-w-md">A clean, dark gradient background with subtle patterns and textures.</p>
      </div>
    </div>
  </DarkGradientBg>}

export function App(){const P=new URL(window.location.href).searchParams.get("theme");return <V1 defaultTheme={P||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </V1>}
