/**
 * Hero (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: beratberkayg
 * Source: https://21st.dev/@beratberkayg/components/hero-1
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: cn, Hero, DemoOne
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn(...o){return Ry(Yd(o))}

const Uy=Wh("inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-destructive-foreground hover:bg-destructive/90",outline:"border border-input bg-background hover:bg-accent hover:text-accent-foreground",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-10 px-4 py-2",sm:"h-9 rounded-md px-3",lg:"h-11 rounded-md px-8",icon:"h-10 w-10"}},defaultVariants:{variant:"default",size:"default"}}),kd=Tt.forwardRef(({className:o,variant:S,size:p,asChild:r=!1,...E},O)=>{const N=r?wh:"button";return <initTailwindMerge className={Dy(Uy({variant:S,size:p,className:o}))} ref={O} {...E} />});

kd.displayName="Button";

export function Hero({eyebrow:o="Innovate Without Limits",title:S,subtitle:p,ctaLabel:r="Explore Now",ctaHref:E="#"}){return <section id="hero" className={`relative mx-auto w-full pt-40 px-6 text-center md:px-8 
      min-h-[calc(100vh-40px)] overflow-hidden 
      bg-[linear-gradient(to_bottom,#fff,#ffffff_50%,#e8e8e8_88%)]  
      dark:bg-[linear-gradient(to_bottom,#000,#0000_30%,#898e8e_78%,#ffffff_99%_50%)] 
      rounded-b-xl`}>
    <div className={`absolute -z-10 inset-0 opacity-80 h-[600px] w-full 
        bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] 
        dark:bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)]
        bg-[size:6rem_5rem] 
        [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]`} />
    <div className={`absolute left-1/2 top-[calc(100%-90px)] lg:top-[calc(100%-150px)] 
        h-[500px] w-[700px] md:h-[500px] md:w-[1100px] lg:h-[750px] lg:w-[140%] 
        -translate-x-1/2 rounded-[100%] border-[#B48CDE] bg-white dark:bg-black 
        bg-[radial-gradient(closest-side,#fff_82%,#000000)] 
        dark:bg-[radial-gradient(closest-side,#000_82%,#ffffff)] 
        animate-fade-up`} />
    {o&&<a href="#" className="group">
        <span className={`text-sm text-gray-600 dark:text-gray-400 font-geist mx-auto px-5 py-2 
            bg-gradient-to-tr from-zinc-300/5 via-gray-400/5 to-transparent  
            border-[2px] border-gray-300/20 dark:border-white/5 
            rounded-3xl w-fit tracking-tight uppercase flex items-center justify-center`}>
          {o}
          <Xh className="inline w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </a>}
    <h1 className={`animate-fade-in -translate-y-4 text-balance 
        bg-gradient-to-br from-black from-30% to-black/40 
        bg-clip-text py-6 text-5xl font-semibold leading-none tracking-tighter 
        text-transparent opacity-0 sm:text-6xl md:text-7xl lg:text-8xl 
        dark:from-white dark:to-white/40`}>{S}</h1>
    <p className={`animate-fade-in mb-12 -translate-y-4 text-balance 
        text-lg tracking-tight text-gray-600 dark:text-gray-400 
        opacity-0 md:text-xl`}>{p}</p>
    {r&&<div className="flex justify-center">
        <kd asChild={!0} className="mt-[-20px] w-fit md:w-52 z-20 font-geist tracking-tighter text-center text-lg"><a href={E}>{r}</a></kd>
      </div>}
    <div className={`animate-fade-up relative mt-32 opacity-0 [perspective:2000px] 
        after:absolute after:inset-0 after:z-50 
        after:[background:linear-gradient(to_top,hsl(var(--background))_10%,transparent)]`} />
  </section>}

export function DemoOne(){return <Hero title="Build smarter tools for modern teams" subtitle="Streamline your workflow and boost productivity with intuitive solutions. Security, speed, and simplicity—all in one platform." eyebrow="Next-Gen Productivity" ctaLabel="Get Started" ctaHref="#" />}

export function App(){const S=new URL(window.location.href).searchParams.get("theme");return <Uh defaultTheme={S||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </Uh>}
