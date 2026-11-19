/**
 * Thumbnail image viewer (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: ibrandify
 * Source: https://21st.dev/@ibrandify/components/thumbnail-image-viewer
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: sanitize, asValues, decodeHash, App$1, useStateValue, ChevronLeft, ChevronRight, ThumbnailImageViewer, showcase, Demo
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function sanitize(z,x){if(z===null)return null;const U=typeof z;if(U==="boolean")return z;if(U==="number")return Number.isFinite(z)?z:void 0;if(U==="string")return z.slice(0,th);if(x>=Iv)return;if(Array.isArray(z)){const q=[];for(const J of z.slice(0,lh)){const dl=ni(J,x+1);dl!==void 0&&q.push(dl)}return q}if(U!=="object")return;const y={};let Y=0;for(const q of Object.keys(z)){if(Y>=Pv)break;if(!uh.test(q)||ah.indexOf(q)!==-1)continue;const J=ni(z[q],x+1);J!==void 0&&(y[q]=J,Y+=1)}return y}

export function asValues(z){const x=ni(z,0);return!x||typeof x!="object"||Array.isArray(x)?null:x}

export function decodeHash(){try{const z=window.location.hash.replace(/^#/,""),x=/(?:^|&)c=([^&]*)/.exec(z);if(!x||!x[1])return{};let U=decodeURIComponent(x[1]).replace(/-/g,"+").replace(/_/g,"/");for(;U.length%4!==0;)U+="=";const y=atob(U),Y=new Uint8Array(y.length);for(let q=0;q<y.length;q+=1)Y[q]=y.charCodeAt(q);return rd(JSON.parse(new TextDecoder().decode(Y)))||{}}catch{return{}}}

const eh=hh;

export function App$1(){const[z,x]=Mt.useState(od),[U,y]=Mt.useState(0);return Mt.useEffect(()=>{const Y=f(dl=>{const R=dl.data;if(!(!R||typeof R!="object")){if(R.type==="21st-controls:set"){const A=rd(R.values);A&&x(A),typeof R.remountToken=="number"&&Number.isFinite(R.remountToken)&&y(R.remountToken);return}R.type==="21st-controls:reset"&&(x({}),y(A=>A+1))}},"onMessage"),q=f(()=>x(od()),"onHashChange");window.addEventListener("message",Y),window.addEventListener("hashchange",q);let J;try{J=new ResizeObserver(()=>{window.dispatchEvent(new Event("resize"))}),J.observe(document.documentElement)}catch{}try{parent.postMessage({type:"21st-controls:ready",version:kv,tag:Fv},"*")}catch{}return()=>{window.removeEventListener("message",Y),window.removeEventListener("hashchange",q),J==null||J.disconnect()}},[]),<div className="w-screen min-h-screen flex justify-center items-center"><eh key={U} {...z} /></div>}

const Yn=f((z,x,U)=>`data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${z}" />
          <stop offset="100%" stop-color="${x}" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)" />
      <circle cx="400" cy="210" r="75" fill="white" fill-opacity="0.15" />
      <path d="M0,380 L220,250 L440,390 L600,290 L800,410 L800,500 L0,500 Z" fill="white" fill-opacity="0.18" />
      <path d="M0,430 L310,330 L520,435 L800,355 L800,500 L0,500 Z" fill="white" fill-opacity="0.24" />
      <text x="400" y="472" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="white" fill-opacity="0.75" text-anchor="middle" letter-spacing="3">${U}</text>
    </svg>`)}`,"createPlaceholder"),fh=[{src:Yn("#1e293b","#334155","ALPINE WATERS"),alt:"A still alpine lake reflecting mountains and a small lakeside cabin",title:"A quieter kind of morning.",location:"Alpine waters / 01",credit:"Studio Six"},{src:Yn("#0f172a","#1e3a8a","HIGH COUNTRY"),alt:"An alpine valley and mountain peaks beneath scattered clouds",title:"Above the ordinary.",location:"High country / 02",credit:"Studio Six"},{src:Yn("#064e3b","#0f766e","OPEN WATER"),alt:"Ocean waves flowing toward a rugged coastline",title:"Where the land lets go.",location:"Open water / 03",credit:"Studio Six"},{src:Yn("#4c1d95","#312e81","VALLEY LIGHT"),alt:"Deer grazing in a meadow beneath a granite mountain",title:"A moment, undisturbed.",location:"Valley light / 04",credit:"Studio Six"}];

export function useStateValue(z,x,U){const[y,Y]=Mt.useState(z),q=x??y;return[q,f(dl=>{const R={...q,...dl};Y(R),U==null||U(R)},"set")]}

const ih=f((z,x,U)=>Math.max(x,Math.min(U,Number.isFinite(z)?z:x)),"clamp");

export function ChevronLeft({className:z="w-4 h-4"}){return <svg className={z} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>}

export function ChevronRight({className:z="w-4 h-4"}){return <svg className={z} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>}

export function ThumbnailImageViewer({title:z="Somewhere, slower.",subtitle:x="Field notes from the places in between.",images:U=fh,state:y,onStateChange:Y,onAction:q,seeking:J=!1,className:dl=""}){const[R,A]=ch({active:0},y,Y),N=ih(R.active??0,0,Math.max(0,U.length-1)),L=U[N],ul=Mt.useRef(null),Tl=Mt.useId().replace(/:/g,""),El=f(hl=>{var pl;const tl=(hl+U.length)%Math.max(1,U.length);A({active:tl}),q==null||q(((pl=U[tl])==null?void 0:pl.title)??"")},"choose");return <section className={`w-full max-w-[760px] mx-auto rounded-2xl border border-border bg-card text-card-foreground p-6 sm:p-8 shadow-sm transition-colors ${dl}`} data-seeking={J}>
    <header className="flex items-start justify-between gap-4 mb-6">
      <div>
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Collected / Vol. 01</span>
        <h2 className="text-2xl sm:text-[26px] font-semibold tracking-tight text-foreground mt-1 mb-1">{z}</h2>
        <p className="text-xs text-muted-foreground max-w-[380px] leading-relaxed">{x}</p>
      </div>
      <div className="font-mono text-xs font-semibold text-foreground bg-muted/80 px-2.5 py-1 rounded-md border border-border/50 shrink-0">
        {String(N+1).padStart(2,"0")}
        <span className="text-muted-foreground font-normal">
           
          / 
          {String(U.length).padStart(2,"0")}
        </span>
      </div>
    </header>
    <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-muted isolate group shadow-inner border border-border/40" id={`${Tl}-panel`} role="tabpanel" aria-labelledby={`${Tl}-tab-${N}`}>
      {L?<img key={L.src} src={L.src} alt={L.alt} draggable={!1} className="w-full h-full object-cover select-none transition-all duration-300" />:<div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">No images to display.</div>}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
      {(L==null?void 0:L.location)&&<span className="absolute left-4 sm:left-5 bottom-4 sm:bottom-5 text-white/90 text-[11px] sm:text-xs font-medium tracking-wide z-10 drop-shadow">{L.location}</span>}
      <div className="absolute right-4 bottom-4 flex items-center gap-1.5 z-10">
        <button type="button" aria-label="Previous image" disabled={U.length<2} onClick={f(()=>El(N-1),"onClick")} className="w-8 h-8 rounded-full bg-background/90 text-foreground backdrop-blur-sm shadow flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-40 disabled:pointer-events-none border border-border/30"><ChevronLeft className="w-4 h-4" /></button>
        <button type="button" aria-label="Next image" disabled={U.length<2} onClick={f(()=>El(N+1),"onClick")} className="w-8 h-8 rounded-full bg-background/90 text-foreground backdrop-blur-sm shadow flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-40 disabled:pointer-events-none border border-border/30"><ChevronRight className="w-4 h-4" /></button>
      </div>
    </div>
    <div className="flex items-center justify-between gap-4 my-4" aria-live="polite">
      <h3 className="text-sm sm:text-base font-semibold tracking-tight text-foreground">{L==null?void 0:L.title}</h3>
      <span className="text-[11px] text-muted-foreground whitespace-nowrap">
        Photograph / 
        {(L==null?void 0:L.credit)??"Collection"}
      </span>
    </div>
    <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-1 pt-1" role="tablist" aria-label="Choose photograph" ref={ul} onKeyDown={f(hl=>{var pl,nt;let tl=N;if(hl.key==="ArrowRight")tl=(N+1)%U.length;else if(hl.key==="ArrowLeft")tl=(N-1+U.length)%U.length;else if(hl.key==="Home")tl=0;else if(hl.key==="End")tl=U.length-1;else return;hl.preventDefault(),El(tl),(nt=(pl=ul.current)==null?void 0:pl.querySelectorAll("button")[tl])==null||nt.focus()},"onKeyDown")}>
      {U.map((hl,tl)=>{const pl=N===tl;return <button key={hl.src||tl} type="button" id={`${Tl}-tab-${tl}`} role="tab" aria-selected={pl} aria-controls={`${Tl}-panel`} aria-label={hl.title} tabIndex={pl?0:-1} onClick={f(()=>El(tl),"onClick")} className={`relative flex-1 min-w-[55px] max-w-[150px] aspect-[3/2] rounded-lg overflow-hidden transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring ${pl?"ring-2 ring-primary ring-offset-2 ring-offset-background opacity-100 shadow-sm":"opacity-50 hover:opacity-85 border border-border/60"}`}>
          <img src={hl.src} alt="" draggable={!1} className="w-full h-full object-cover" />
          <span className="absolute bottom-1 left-1.5 text-[9px] font-mono font-semibold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">{String(tl+1).padStart(2,"0")}</span>
        </button>})}
    </div>
    <footer className="flex items-center justify-between gap-4 flex-wrap mt-6 pt-4 border-t border-border text-[11px] text-muted-foreground">
      <span>A small collection of open spaces.</span>
      <span>Use thumbnails or arrow keys</span>
    </footer>
  </section>}

const rh={title:"Somewhere, slower."},ei=6;

export function showcase(z){const x=(z%ei+ei)%ei;return{active:x<1.2?0:x<2.4?1:x<3.6?2:x<4.8?3:0}}

export function Demo(z={}){const{showcaseTime:x,...U}=z,y={...rh,...U};return <div className="w-full min-h-[460px] flex items-center justify-center p-4 sm:p-6 bg-background">
    <ThumbnailImageViewer {...y} state={x===void 0?U.state:vh(x)} seeking={x!==void 0||U.seeking} />
  </div>}

export function App(){const x=new URL(window.location.href).searchParams.get("theme");return <$v defaultTheme={x||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </$v>}
