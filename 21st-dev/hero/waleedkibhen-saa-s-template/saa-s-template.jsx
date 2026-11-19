/**
 * SaaS Template (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: waleedkibhen
 * Source: https://21st.dev/@waleedkibhen/components/saa-s-template
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: App$1, Component, Demo
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function App$1(){return <div className="w-screen min-h-screen flex justify-center items-center"><Demo /></div>}

const ba=be.forwardRef(({variant:O="default",size:X="default",className:F="",children:g,...Q},J)=>{const fl="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",_l={default:"bg-white text-black hover:bg-gray-100",secondary:"bg-gray-800 text-white hover:bg-gray-700",ghost:"hover:bg-gray-800/50 text-white",gradient:"bg-gradient-to-b from-white via-white/95 to-white/60 text-black hover:scale-105 active:scale-95"},R={default:"h-10 px-4 py-2 text-sm",sm:"h-10 px-5 text-sm",lg:"h-12 px-8 text-base"};return <button ref={J} className={`${fl} ${_l[O]} ${R[X]} ${F}`} {...Q}>{g}</button>});

ba.displayName="Button";

const $y=f(({className:O="",size:X=16})=><svg xmlns="http://www.w3.org/2000/svg" width={X} height={X} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={O}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>,"ArrowRight"),ky=f(({className:O="",size:X=24})=><svg xmlns="http://www.w3.org/2000/svg" width={X} height={X} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={O}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>,"Menu"),Fy=f(({className:O="",size:X=24})=><svg xmlns="http://www.w3.org/2000/svg" width={X} height={X} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={O}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>,"X"),so=be.memo(()=>{const[O,X]=be.useState(!1);return <header className="fixed top-0 w-full z-50 border-b border-gray-800/50 bg-black/80 backdrop-blur-md">
    <nav className="max-w-7xl mx-auto px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="text-xl font-semibold text-white">Logo</div>
        <div className="hidden md:flex items-center justify-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <a href="#getting-started" className="text-sm text-white/60 hover:text-white transition-colors">Getting started</a>
          <a href="#components" className="text-sm text-white/60 hover:text-white transition-colors">Components</a>
          <a href="#documentation" className="text-sm text-white/60 hover:text-white transition-colors">Documentation</a>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <ba type="button" variant="ghost" size="sm">Sign in</ba>
          <ba type="button" variant="default" size="sm">Sign Up</ba>
        </div>
        <button type="button" className="md:hidden text-white" onClick={f(()=>X(!O),"onClick")} aria-label="Toggle menu">{O?<Fy size={24} />:<ky size={24} />}</button>
      </div>
    </nav>
    {O&&<div className="md:hidden bg-black/95 backdrop-blur-md border-t border-gray-800/50 animate-[slideDown_0.3s_ease-out]">
        <div className="px-6 py-4 flex flex-col gap-4">
          <a href="#getting-started" className="text-sm text-white/60 hover:text-white transition-colors py-2" onClick={f(()=>X(!1),"onClick")}>Getting started</a>
          <a href="#components" className="text-sm text-white/60 hover:text-white transition-colors py-2" onClick={f(()=>X(!1),"onClick")}>Components</a>
          <a href="#documentation" className="text-sm text-white/60 hover:text-white transition-colors py-2" onClick={f(()=>X(!1),"onClick")}>Documentation</a>
          <div className="flex flex-col gap-2 pt-4 border-t border-gray-800/50">
            <ba type="button" variant="ghost" size="sm">Sign in</ba>
            <ba type="button" variant="default" size="sm">Sign Up</ba>
          </div>
        </div>
      </div>}
  </header>});

so.displayName="Navigation";

const oo=be.memo(()=><section className="relative min-h-screen flex flex-col items-center justify-start px-6 py-20 md:py-24" style={{animation:"fadeIn 0.6s ease-out"}}>
    <style>
      {`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
        
        * {
          font-family: 'Poppins', sans-serif;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}
    </style>
    <aside className="mb-8 inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full border border-gray-700 bg-gray-800/50 backdrop-blur-sm max-w-full">
      <span className="text-xs text-center whitespace-nowrap" style={{color:"#9ca3af"}}>New version of template is out!</span>
      <a href="#new-version" className="flex items-center gap-1 text-xs hover:text-white transition-all active:scale-95 whitespace-nowrap" style={{color:"#9ca3af"}} aria-label="Read more about the new version">
        Read more
        <$y size={12} />
      </a>
    </aside>
    <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-center max-w-3xl px-6 leading-tight mb-6" style={{background:"linear-gradient(to bottom, #ffffff, #ffffff, rgba(255, 255, 255, 0.6))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",letterSpacing:"-0.05em"}}>
      Give your big idea 
      <br />
      the website it deserves
    </h1>
    <p className="text-sm md:text-base text-center max-w-2xl px-6 mb-10" style={{color:"#9ca3af"}}>
      Landing page kit template with React, Shadcn/ui and Tailwind 
      <br />
      that you can copy/paste into your project.
    </p>
    <div className="flex items-center gap-4 relative z-10 mb-16">
      <ba type="button" variant="gradient" size="lg" className="rounded-lg flex items-center justify-center" aria-label="Get started with the template">Get started</ba>
    </div>
    <div className="w-full max-w-5xl relative pb-20">
      <div className="absolute left-1/2 w-[90%] pointer-events-none z-0" style={{top:"-23%",transform:"translateX(-50%)"}} aria-hidden="true">
        <img src="https://cdn.21st.dev/assets/mirror/ab/abe6d8090cc14780b846eee062024e4e03274c99d38188554239cd312a7180fa.png" alt="" className="w-full h-auto" loading="eager" />
      </div>
      <div className="relative z-10">
        <img src="https://cdn.21st.dev/assets/mirror/a9/a9c7043f8f41ca34d70f771cba29b4ba6d11ef8f5f51c90d21f220fea109d6af.png" alt="Dashboard preview showing analytics and metrics interface" className="w-full h-auto rounded-lg shadow-2xl" loading="eager" />
      </div>
    </div>
  </section>);

oo.displayName="Hero";

export function Component(){return <main className="min-h-screen bg-black text-white">
    <so />
    <oo />
  </main>}

export function Demo(){return <Component />}

export function App(){const X=new URL(window.location.href).searchParams.get("theme");return <wy defaultTheme={X||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </wy>}
