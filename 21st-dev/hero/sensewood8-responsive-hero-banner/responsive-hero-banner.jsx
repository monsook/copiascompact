/**
 * Responsive Hero Banner (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: sensewood8
 * Source: https://21st.dev/@sensewood8/components/responsive-hero-banner
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: App$1
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function App$1(){return <div className="w-screen min-h-screen flex justify-center items-center"><wh /></div>}

const Jh=f(({logoUrl:O="https://cdn.21st.dev/assets/mirror/c4/c4d5f159140e3ccc35a8bd4f043453cb9e2692f700206e43855ff598c171b924.png",backgroundImageUrl:I="https://cdn.21st.dev/assets/mirror/a8/a8cf38f65f7315f95eba8c803c4a80a9d78cb2ea36fbfee49828396e4a0b9737.jpg",navLinks:$=[{label:"Home",href:"#",isActive:!0},{label:"Missions",href:"#"},{label:"Destinations",href:"#"},{label:"Technology",href:"#"},{label:"Book Flight",href:"#"}],ctaButtonText:g="Reserve Seat",ctaButtonHref:X="#",badgeLabel:K="New",badgeText:il="First Commercial Flight to Mars 2026",title:Ml="Journey Beyond Earth",titleLine2:x="Into the Cosmos",description:A="Experience the cosmos like never before. Our advanced spacecraft and cutting-edge technology make interplanetary travel accessible, safe, and unforgettable.",primaryButtonText:R="Book Your Journey",primaryButtonHref:nl="#",secondaryButtonText:tl="Watch Launch",secondaryButtonHref:Dl="#",partnersTitle:Ul="Partnering with leading space agencies worldwide",partners:Kl=[{logoUrl:"https://cdn.21st.dev/assets/mirror/96/964eca0b0415aebc2718799b530b39d6f552b39634f3fb2072e769df17c6668f.png",href:"#"},{logoUrl:"https://cdn.21st.dev/assets/mirror/90/900ad16bdb8bd723836996d2283c47420e719ba8c9a4f7d24ff67e59056e88fe.png",href:"#"},{logoUrl:"https://cdn.21st.dev/assets/mirror/1b/1b66b155997cb81da3bdabeb8da22771b07f4ac5273d6a19d629c77cf75a861f.png",href:"#"},{logoUrl:"https://cdn.21st.dev/assets/mirror/cb/cb112906d9fa8a57380201b1385c5534075020542dab48d5f29f2e35a3e19bc1.png",href:"#"},{logoUrl:"https://cdn.21st.dev/assets/mirror/f6/f68e2933c2f24ef4b28fb81328350831eb56bf42244dee50e2b7f6efd7497783.png",href:"#"}]})=>{const[pl,_t]=Se.useState(!1);return <section className="w-full isolate min-h-screen overflow-hidden relative">
    <img src={I} alt="" className="w-full h-full object-cover absolute top-0 right-0 bottom-0 left-0" />
    <div className="pointer-events-none absolute inset-0 ring-1 ring-black/30" />
    <header className="z-10 xl:top-4 relative">
      <div className="mx-6">
        <div className="flex items-center justify-between pt-4">
          <a href="#" className="inline-flex items-center justify-center bg-center w-[100px] h-[40px] bg-cover rounded" style={{backgroundImage:`url(${O})`}} />
          <nav className="hidden md:flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-full bg-white/5 px-1 py-1 ring-1 ring-white/10 backdrop-blur">
              {$.map((Hl,gl)=><a key={gl} href={Hl.href} className={`px-3 py-2 text-sm font-medium hover:text-white font-sans transition-colors ${Hl.isActive?"text-white/90":"text-white/80"}`}>{Hl.label}</a>)}
              <a href={X} className="ml-1 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-medium text-neutral-900 hover:bg-white/90 font-sans transition-colors">
                {g}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
            </div>
          </nav>
          <button onClick={f(()=>_t(!pl),"onClick")} className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 backdrop-blur" aria-expanded={pl} aria-label="Toggle menu">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-white/90">
              <path d="M4 5h16" />
              <path d="M4 12h16" />
              <path d="M4 19h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
    <div className="z-10 relative">
      <div className="sm:pt-28 md:pt-32 lg:pt-40 max-w-7xl mx-auto pt-28 px-6 pb-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-white/10 px-2.5 py-2 ring-1 ring-white/15 backdrop-blur animate-fade-slide-in-1">
            <span className="inline-flex items-center text-xs font-medium text-neutral-900 bg-white/90 rounded-full py-0.5 px-2 font-sans">{K}</span>
            <span className="text-sm font-medium text-white/90 font-sans">{il}</span>
          </div>
          <h1 className="sm:text-5xl md:text-6xl lg:text-7xl leading-tight text-4xl text-white tracking-tight font-instrument-serif font-normal animate-fade-slide-in-2">
            {Ml}
            <br className="hidden sm:block" />
            {x}
          </h1>
          <p className="sm:text-lg animate-fade-slide-in-3 text-base text-white/80 max-w-2xl mt-6 mx-auto">{A}</p>
          <div className="flex flex-col sm:flex-row sm:gap-4 mt-10 gap-3 items-center justify-center animate-fade-slide-in-4">
            <a href={nl} className="inline-flex items-center gap-2 hover:bg-white/15 text-sm font-medium text-white bg-white/10 ring-white/15 ring-1 rounded-full py-3 px-5 font-sans transition-colors">
              {R}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <a href={Dl} className="inline-flex items-center gap-2 rounded-full bg-transparent px-5 py-3 text-sm font-medium text-white/90 hover:text-white font-sans transition-colors">
              {tl}
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="mx-auto mt-20 max-w-5xl">
          <p className="animate-fade-slide-in-1 text-sm text-white/70 text-center">{Ul}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 animate-fade-slide-in-2 text-white/70 mt-6 items-center justify-items-center gap-4">
            {Kl.map((Hl,gl)=><a key={gl} href={Hl.href} className="inline-flex items-center justify-center bg-center w-[120px] h-[36px] bg-cover rounded-full opacity-80 hover:opacity-100 transition-opacity" style={{backgroundImage:`url(${Hl.logoUrl})`}} />)}
          </div>
        </div>
      </div>
    </div>
  </section>},"ResponsiveHeroBanner"),wh=f(()=><Jh badgeLabel="New" badgeText="First Commercial Flight to Mars 2026" title="Journey Beyond Earth" titleLine2="Into the Cosmos" description="Experience the cosmos like never before. Our advanced spacecraft and cutting-edge technology make interplanetary travel accessible, safe, and unforgettable." primaryButtonText="Book Your Journey" secondaryButtonText="Watch Launch" ctaButtonText="Reserve Seat" partnersTitle="Partnering with leading space agencies worldwide" />,"HeroDemo");

export function App(){const I=new URL(window.location.href).searchParams.get("theme");return <Lh defaultTheme={I||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </Lh>}
