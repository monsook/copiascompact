/**
 * Text Reveal (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: cnippet-dev
 * Source: https://21st.dev/@cnippet-dev/components/text-reveal
 * Detected Dependencies: react, react-dom, framer-motion, next-themes
 * Discovered Symbols: cn, splitText, SegmentItem, TextReveal, TextRevealHero
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn(...i){return D2(QE(i))}

const w2={char:.03,line:.1,word:.05},fa={exit:{transition:{staggerChildren:.05,staggerDirection:-1}},hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:.05}}},C2={exit:{opacity:0},hidden:{opacity:0},visible:{opacity:1}},O2={blur:{container:fa,item:{exit:{filter:"blur(12px)",opacity:0},hidden:{filter:"blur(12px)",opacity:0},visible:{filter:"blur(0px)",opacity:1}}},fade:{container:fa,item:{exit:{opacity:0},hidden:{opacity:0},visible:{opacity:1}}},"fade-in-blur":{container:fa,item:{exit:{filter:"blur(12px)",opacity:0,y:20},hidden:{filter:"blur(12px)",opacity:0,y:20},visible:{filter:"blur(0px)",opacity:1,y:0}}},scale:{container:fa,item:{exit:{opacity:0,scale:0},hidden:{opacity:0,scale:0},visible:{opacity:1,scale:1}}},slide:{container:fa,item:{exit:{opacity:0,y:20},hidden:{opacity:0,y:20},visible:{opacity:1,y:0}}}};

export function splitText(i,l){return l==="line"?i.split(`
`):i.split(/(\s+)/)}

export function SegmentItem({segment:i,variants:l,per:u,wrapperClassName:o}){const f=u==="line"?<Ml.span className="block" variants={l}>{i}</Ml.span>:u==="word"?<Ml.span aria-hidden="true" className="inline-block whitespace-pre" variants={l}>{i}</Ml.span>:<Ml.span className="inline-block whitespace-pre">
    {i.split("").map((d,p)=><Ml.span key={p} aria-hidden="true" className="inline-block whitespace-pre" variants={l}>{d}</Ml.span>)}
  </Ml.span>;return o?<span className={R2(u==="line"?"block":"inline-block",o)}>{f}</span>:f}

export function TextReveal({children:i,per:l="word",as:u="p",variants:o,className:f,preset:d="fade",delay:p=0,speedReveal:m=1,speedSegment:g=1,trigger:y=!0,onAnimationComplete:b,onAnimationStart:S,segmentWrapperClassName:x,containerTransition:R,segmentTransition:M,style:U}){const B=z2(i,l),H=Ml[u],Z=d?O2[d]:{container:fa,item:C2},G=w2[l]/m,X=.3/g,k={...Z.container,visible:{...Z.container.visible,transition:{delayChildren:p,staggerChildren:G,...R}}},it={...Z.item,visible:{...Z.item.visible,transition:{duration:X,...M}}},lt=o?{container:{...k,...o.container},item:{...it,...o.item}}:{container:k,item:it};return <KA mode="popLayout">
    {y&&<ComponentDummy animate="visible" className={f} exit="exit" initial="hidden" onAnimationComplete={b} onAnimationStart={S} style={U} variants={lt.container}>
        {l!=="line"?<span className="sr-only">{i}</span>:null}
        {B.map((N,F)=><SegmentItem key={`${l}-${F}-${N}`} per={l} segment={N} variants={lt.item} wrapperClassName={x} />)}
      </ComponentDummy>}
  </KA>}

export function TextRevealHero(){return <div className="flex min-h-50 items-center justify-center px-6">
    <TextReveal as="h1" className="max-w-2xl text-center font-bold text-4xl text-foreground tracking-tight sm:text-5xl" per="word" preset="fade-in-blur" speedReveal={1.2}>Build beautiful interfaces that move with purpose</TextReveal>
  </div>}

export function App(){const l=new URL(window.location.href).searchParams.get("theme");return <fS defaultTheme={l||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </fS>}
