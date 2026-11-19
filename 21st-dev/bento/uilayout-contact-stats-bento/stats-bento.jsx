/**
 * Stats Bento (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: uilayout.contact
 * Source: https://21st.dev/@uilayout.contact/components/stats-bento
 * Detected Dependencies: react, react-dom, next-themes
 * Discovered Symbols: sanitize, asValues, decodeHash, App$1, StatsBentoDemo
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function sanitize(_,X){if(_===null)return null;const C=typeof _;if(C==="boolean")return _;if(C==="number")return Number.isFinite(_)?_:void 0;if(C==="string")return _.slice(0,Py);if(X>=ky)return;if(Array.isArray(_)){const Y=[];for(const w of _.slice(0,Iy)){const gl=ai(w,X+1);gl!==void 0&&Y.push(gl)}return Y}if(C!=="object")return;const r={};let G=0;for(const Y of Object.keys(_)){if(G>=Fy)break;if(!l1.test(Y)||t1.indexOf(Y)!==-1)continue;const w=ai(_[Y],X+1);w!==void 0&&(r[Y]=w,G+=1)}return r}

export function asValues(_){const X=ai(_,0);return!X||typeof X!="object"||Array.isArray(X)?null:X}

export function decodeHash(){try{const _=window.location.hash.replace(/^#/,""),X=/(?:^|&)c=([^&]*)/.exec(_);if(!X||!X[1])return{};let C=decodeURIComponent(X[1]).replace(/-/g,"+").replace(/_/g,"/");for(;C.length%4!==0;)C+="=";const r=atob(C),G=new Uint8Array(r.length);for(let Y=0;Y<r.length;Y+=1)G[Y]=r.charCodeAt(Y);return so(JSON.parse(new TextDecoder().decode(G)))||{}}catch{return{}}}

const u1=n1;

export function App$1(){const[_,X]=xu.useState(co),[C,r]=xu.useState(0);return xu.useEffect(()=>{const G=f(gl=>{const R=gl.data;if(!(!R||typeof R!="object")){if(R.type==="21st-controls:set"){const A=so(R.values);A&&X(A),typeof R.remountToken=="number"&&Number.isFinite(R.remountToken)&&r(R.remountToken);return}R.type==="21st-controls:reset"&&(X({}),r(A=>A+1))}},"onMessage"),Y=f(()=>X(co()),"onHashChange");window.addEventListener("message",G),window.addEventListener("hashchange",Y);let w;try{w=new ResizeObserver(()=>{window.dispatchEvent(new Event("resize"))}),w.observe(document.documentElement)}catch{}try{parent.postMessage({type:"21st-controls:ready",version:Wy,tag:$y},"*")}catch{}return()=>{window.removeEventListener("message",G),window.removeEventListener("hashchange",Y),w==null||w.disconnect()}},[]),<div className="w-screen min-h-screen flex justify-center items-center"><u1 key={C} {..._} /></div>}

const e1=f(()=><section className="min-h-screen bg-background flex flex-col justify-center">
    <div className="grid grid-cols-1 md:grid-cols-6 md:grid-rows-2 gap-4 max-w-7xl mx-auto">
      <div className="md:col-span-3 md:row-span-2 bg-primary rounded-3xl p-10 flex flex-col justify-between overflow-hidden relative">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[repeating-linear-gradient(45deg,#808080_0px_1px,transparent_1px_10px)] opacity-30 mask-[radial-gradient(ellipse_80%_50%_at_100%_0%,#000_70%,transparent_110%)] pointer-events-none" />
        <div>
          <span className="inline-block px-3 py-1 bg-primary-foreground/10 rounded-full text-[10px] font-semibold text-primary-foreground/60 uppercase tracking-widest mb-6">Market Share</span>
          <h3 className="text-6xl tracking-tighter text-primary-foreground ">64%</h3>
        </div>
        <p className="text-primary-foreground/60 text-sm max-w-xs">Dominating the cloud-native infrastructure market for venture-backed startups.</p>
      </div>
      <div className="md:col-span-3 bg-muted rounded-3xl p-8 border border-border flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Growth</p>
          <p className="text-3xl text-foreground ">+240%</p>
        </div>
        <div className="flex gap-1 items-end h-8">
          {[10,20,40,30,60,50,80,70,90,100,110].map((_,X)=><div key={X} className="w-1.5 bg-foreground rounded-full" style={{height:`${_}%`}} />)}
        </div>
      </div>
      <div className="md:col-span-1 bg-card rounded-3xl p-6 border border-border flex flex-col justify-center text-center">
        <p className="text-2xl text-foreground">12</p>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Awards</p>
      </div>
      <div className="md:col-span-2 bg-muted rounded-3xl p-6 flex items-center gap-4">
        <div className="size-10 text-2xl rounded-full bg-background text-foreground flex items-center justify-center shrink-0 shadow-sm font-semibold">★</div>
        <div>
          <p className="text-sm text-foreground leading-none">4.9 / 5.0</p>
          <p className="text-xs font-semibold text-muted-foreground mt-1">G2 Peer Reviews</p>
        </div>
      </div>
    </div>
  </section>,"StatsBento");

export function StatsBentoDemo(){return <e1 />}

export function App(){const X=new URL(window.location.href).searchParams.get("theme");return <wy defaultTheme={X||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </wy>}
