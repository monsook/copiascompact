/**
 * Ruixen Bento Cards (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: ruixen.ui
 * Source: https://21st.dev/@ruixen.ui/components/ruixen-bento-cards
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: cn, RuixenBentoCards, DemoOne
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn(...o){return sy(D0(o))}

const ry=i(({href:o,children:O,...x})=><a href={o} {...x}>{O}</a>,"Link"),Nu=[{title:"Beautiful Components",description:"Ruixen UI provides stunning, ready-made components built with consistent design and performance in mind."},{title:"Developer Friendly",description:"Simple APIs and excellent documentation make it easy to integrate and customize Ruixen UI in your apps."},{title:"Flexible Layouts",description:"Design dynamic, responsive layouts using our grid utilities and flex-based helpers. Whether you're building dashboards, landing pages, or nested components, Ruixen UI provides composable layout primitives that scale beautifully across screen sizes. With mobile-first defaults, built-in breakpoints, and utilities like col-span, row-span, gap control, and responsive spacing, your UI adapts effortlessly to every device."},{title:"Dark Mode Support",description:"Every component is thoughtfully designed to work seamlessly in both light and dark themes."},{title:"Fast & Lightweight",description:"Built for speed and performance, Ruixen UI ensures quick load times without sacrificing quality."}],Hu=i(({className:o="",title:O,description:x})=><div className={oy("relative border border-dashed border-zinc-400 dark:border-zinc-700 rounded-lg p-6 bg-white dark:bg-zinc-950 min-h-[200px]","flex flex-col justify-between",o)}>
    <ry href="https://ruixen.com/?utm_source=21stdev&utm_medium=button&utm_campaign=ruixen_bento_cards">
      <dy />
      <div className="relative z-10 space-y-2">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{O}</h3>
        <p className="text-gray-700 dark:text-gray-300">{x}</p>
      </div>
    </ry>
  </div>,"PlusCard"),dy=i(()=><>
    <Fn className="absolute -top-3 -left-3" />
    <Fn className="absolute -top-3 -right-3" />
    <Fn className="absolute -bottom-3 -left-3" />
    <Fn className="absolute -bottom-3 -right-3" />
  </>,"CornerPlusIcons"),Fn=i(({className:o})=><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={24} height={24} strokeWidth="1" stroke="currentColor" className={`dark:text-white text-black size-6 ${o}`}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" /></svg>,"PlusIcon");

export function RuixenBentoCards(){return <section className="bg-white dark:bg-black dark:bg-transparent border border-gray-200 dark:border-gray-800">
    <div className="mx-auto container border border-gray-200 dark:border-gray-800 py-12 border-t-0 px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 auto-rows-auto gap-4">
        <Hu {...Nu[0]} className="lg:col-span-3 lg:row-span-2" />
        <Hu {...Nu[1]} className="lg:col-span-2 lg:row-span-2" />
        <Hu {...Nu[2]} className="lg:col-span-4 lg:row-span-1" />
        <Hu {...Nu[3]} className="lg:col-span-2 lg:row-span-1" />
        <Hu {...Nu[4]} className="lg:col-span-2 lg:row-span-1" />
      </div>
      <div className="max-w-2xl ml-auto text-right px-4 mt-6 lg:-mt-20">
        <h2 className="text-4xl md:text-6xl font-bold text-black dark:text-white mb-4">Built for performance. Designed for flexibility.</h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Ruixen UI gives you the tools to build beautiful, high-performing websites with lightning speed. Each component is thoughtfully designed to be flexible, reusable, and accessible.
        </p>
      </div>
    </div>
  </section>}

export function DemoOne(){return <RuixenBentoCards />}

export function App(){const O=new URL(window.location.href).searchParams.get("theme");return <O0 defaultTheme={O||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </O0>}
