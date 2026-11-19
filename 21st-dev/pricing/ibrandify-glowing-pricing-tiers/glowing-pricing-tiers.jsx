/**
 * Glowing Pricing Tiers (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: ibrandify
 * Source: https://21st.dev/@ibrandify/components/glowing-pricing-tiers
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: sanitize, asValues, decodeHash, App$1, Component, PlanContent, Demo
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function sanitize(_,x){if(_===null)return null;const Z=typeof _;if(Z==="boolean")return _;if(Z==="number")return Number.isFinite(_)?_:void 0;if(Z==="string")return _.slice(0,ly);if(x>=Fv)return;if(Array.isArray(_)){const B=[];for(const W of _.slice(0,Iv)){const gl=ai(W,x+1);gl!==void 0&&B.push(gl)}return B}if(Z!=="object")return;const y={};let G=0;for(const B of Object.keys(_)){if(G>=Pv)break;if(!ty.test(B)||uy.indexOf(B)!==-1)continue;const W=ai(_[B],x+1);W!==void 0&&(y[B]=W,G+=1)}return y}

export function asValues(_){const x=ai(_,0);return!x||typeof x!="object"||Array.isArray(x)?null:x}

export function decodeHash(){try{const _=window.location.hash.replace(/^#/,""),x=/(?:^|&)c=([^&]*)/.exec(_);if(!x||!x[1])return{};let Z=decodeURIComponent(x[1]).replace(/-/g,"+").replace(/_/g,"/");for(;Z.length%4!==0;)Z+="=";const y=atob(Z),G=new Uint8Array(y.length);for(let B=0;B<y.length;B+=1)G[B]=y.charCodeAt(B);return dd(JSON.parse(new TextDecoder().decode(G)))||{}}catch{return{}}}

const ay=iy;

export function App$1(){const[_,x]=ru.useState(id),[Z,y]=ru.useState(0);return ru.useEffect(()=>{const G=f(gl=>{const R=gl.data;if(!(!R||typeof R!="object")){if(R.type==="21st-controls:set"){const A=dd(R.values);A&&x(A),typeof R.remountToken=="number"&&Number.isFinite(R.remountToken)&&y(R.remountToken);return}R.type==="21st-controls:reset"&&(x({}),y(A=>A+1))}},"onMessage"),B=f(()=>x(id()),"onHashChange");window.addEventListener("message",G),window.addEventListener("hashchange",B);let W;try{W=new ResizeObserver(()=>{window.dispatchEvent(new Event("resize"))}),W.observe(document.documentElement)}catch{}try{parent.postMessage({type:"21st-controls:ready",version:$v,tag:kv},"*")}catch{}return()=>{window.removeEventListener("message",G),window.removeEventListener("hashchange",B),W==null||W.disconnect()}},[]),<div className="w-screen min-h-screen flex justify-center items-center"><ay key={Z} {..._} /></div>}

const ny=f(()=><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>,"CheckIcon"),fy=[{id:"basic",name:"Basic",description:"For individuals and small side projects.",monthlyPrice:15,yearlyPrice:12,features:["1 Project","Basic analytics","Community support"]},{id:"pro",name:"Pro",description:"For professional creators and small teams.",monthlyPrice:49,yearlyPrice:39,features:["Unlimited projects","Advanced analytics","24/7 priority support","Custom domains"],isPopular:!0},{id:"enterprise",name:"Enterprise",description:"For large organizations with complex needs.",monthlyPrice:199,yearlyPrice:149,features:["Everything in Pro","Dedicated account manager","SSO & Advanced Security","Custom SLAs"]}];

export function Component({plans:_=fy}){const[x,Z]=ru.useState(!1);return <div className="w-full max-w-6xl mx-auto px-4 py-16 font-sans">
    <style dangerouslySetInnerHTML={{__html:`
        @keyframes border-spin {
          100% { transform: rotate(360deg); }
        }
      `}} />
    <div className="flex flex-col items-center mb-16 text-center">
      <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-8">Simple, transparent pricing</h2>
      <div className="relative flex items-center p-1.5 bg-muted rounded-full border border-border">
        <button onClick={f(()=>Z(!1),"onClick")} className={`relative w-32 py-2.5 text-sm font-bold rounded-full z-10 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${x?"text-muted-foreground":"text-background"}`}>Monthly</button>
        <button onClick={f(()=>Z(!0),"onClick")} className={`relative w-32 py-2.5 text-sm font-bold rounded-full z-10 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${x?"text-background":"text-muted-foreground"}`}>Yearly</button>
        <div className="absolute top-1.5 bottom-1.5 w-32 bg-foreground rounded-full transition-transform duration-300 ease-in-out z-0 shadow-sm" style={{transform:x?"translateX(100%)":"translateX(0)"}} />
      </div>
      <div className="mt-6 text-sm font-bold bg-muted text-muted-foreground px-4 py-1.5 rounded-full border border-border shadow-sm">Save 20% with yearly</div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {_.map(y=><div key={y.id} className="relative h-full">
          {y.isPopular?<div className="group relative h-full rounded-[2.5rem] p-[3px] overflow-hidden shadow-xl transition-all duration-500 hover:shadow-[0_0_40px_-10px_rgba(204,35,102,0.5)] hover:-translate-y-2">
              <div className="absolute inset-0 bg-[#bc1888] transition-opacity duration-500 group-hover:opacity-0" />
              <div className="absolute inset-[-1000%] animate-[border-spin_1.5s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[conic-gradient(from_90deg_at_50%_50%,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)]" />
              <div className="relative flex flex-col h-full bg-background rounded-[2.3rem] p-6 lg:p-8">
                <div className="absolute top-6 right-6 lg:top-8 lg:right-8">
                  <span className="bg-foreground text-background text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm">Most Popular</span>
                </div>
                <PlanContent plan={y} isYearly={x} />
              </div>
            </div>:<div className="flex flex-col h-full bg-background rounded-[2.5rem] p-6 lg:p-8 border border-border shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2"><PlanContent plan={y} isYearly={x} /></div>}
        </div>)}
    </div>
  </div>}

export function PlanContent({plan:_,isYearly:x}){return <>
    <div className="mb-6 mt-2">
      <h3 className="text-2xl font-extrabold text-foreground mb-2">{_.name}</h3>
      <p className="text-muted-foreground text-sm h-10">{_.description}</p>
    </div>
    <div className="mb-8 flex items-baseline gap-1">
      <span className="text-4xl xl:text-5xl font-black tracking-tighter text-foreground">
        $
        {x?_.yearlyPrice:_.monthlyPrice}
      </span>
      <span className="text-muted-foreground font-semibold text-lg">/mo</span>
    </div>
    <button className={`w-full py-4 rounded-2xl font-bold mb-8 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${_.isPopular?"bg-primary text-primary-foreground shadow-lg hover:opacity-90":"bg-transparent text-foreground border-2 border-border hover:border-foreground"}`}>Get Started</button>
    <div className="flex-1">
      <p className="text-xs font-black text-muted-foreground mb-6 uppercase tracking-widest">What's included</p>
      <ul className="space-y-4">
        {_.features.map((Z,y)=><li key={y} className="flex items-start gap-3 text-foreground/90 text-sm font-semibold">
            <div className="mt-0.5 shrink-0 text-foreground"><ny /></div>
            <span>{Z}</span>
          </li>)}
      </ul>
    </div>
  </>}

export function Demo(){return <div className="min-h-[800px] w-full bg-background flex items-center justify-center p-4 md:p-8"><Component /></div>}

export function App(){const x=new URL(window.location.href).searchParams.get("theme");return <Wv defaultTheme={x||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </Wv>}
