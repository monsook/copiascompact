/**
 * Motion Blur Text (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: asanshay
 * Source: https://21st.dev/@asanshay/components/motion-blur-text
 * Detected Dependencies: react, react-dom, next-themes
 * Discovered Symbols: App$1, MotionBlurText, Default
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function App$1(){return <div className="w-screen min-h-screen flex justify-center items-center"><Default /></div>}

export function MotionBlurText({children:O,blurAmount:I=100,color:w="white",angle:S=135,opacity:X=.05,bidirectional:L=!0,className:cl}){const _l=f(()=>{const H=[],A=S*Math.PI/180,N=Math.cos(A),el=Math.sin(A);for(let K=1;K<=I;K++){if(K%5!==0)continue;const Tl=X,Ml=Tl/(I+2),Xl=Tl-K*Ml,Dl=N*K,gt=el*K,at=(K+5)/5;H.push(`${Dl.toFixed(3)}px ${gt.toFixed(3)}px ${at}px rgba(${w==="white"?"255,255,255":"0,0,0"}, ${Xl.toFixed(3)})`),L&&H.push(`${(-Dl).toFixed(3)}px ${(-gt).toFixed(3)}px ${at}px rgba(${w==="white"?"255,255,255":"0,0,0"}, ${Xl.toFixed(3)})`)}return H.join(", ")},"getShadows");return <div className={cl} style={{textShadow:_l(),lineHeight:1.2,position:"relative"}}>{O}</div>}

export function Default(){return <div className="flex min-h-[320px] w-full items-center justify-center bg-white p-8">
    <MotionBlurText color="black" className="text-6xl font-semibold tracking-tight text-black">Motion Blur Text</MotionBlurText>
  </div>}

export function App(){const I=new URL(window.location.href).searchParams.get("theme");return <V1 defaultTheme={I||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </V1>}
