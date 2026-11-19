/**
 * Hills Landscape Footer with Call to Action (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: kedhareswer
 * Source: https://21st.dev/@kedhareswer/components/meadow-rise-footer
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: sanitize, asValues, decodeHash, App$1, mrfRng, mrfHex, mrfClamp, mrfSmooth, mrfEase, mrfNoiseTable, mrfSample, mrfLayerSpec, mrfCrestAt, mrfSeamAt, mrfShade, mrfPaintLayer, mrfMistBand, mrfArrival, mrfIsEmail, mrfParseHeading, mrfBotany, PetalMark, Arrow, MeadowRiseFooter, Demo
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function sanitize(y,z){if(y===null)return null;const M=typeof y;if(M==="boolean")return y;if(M==="number")return Number.isFinite(y)?y:void 0;if(M==="string")return y.slice(0,r1);if(z>=i1)return;if(Array.isArray(y)){const R=[];for(const q of y.slice(0,s1)){const W=es(q,z+1);W!==void 0&&R.push(W)}return R}if(M!=="object")return;const o={};let D=0;for(const R of Object.keys(y)){if(D>=f1)break;if(!o1.test(R)||m1.indexOf(R)!==-1)continue;const q=es(y[R],z+1);q!==void 0&&(o[R]=q,D+=1)}return o}

export function asValues(y){const z=es(y,0);return!z||typeof z!="object"||Array.isArray(z)?null:z}

export function decodeHash(){try{const y=window.location.hash.replace(/^#/,""),z=/(?:^|&)c=([^&]*)/.exec(y);if(!z||!z[1])return{};let M=decodeURIComponent(z[1]).replace(/-/g,"+").replace(/_/g,"/");for(;M.length%4!==0;)M+="=";const o=atob(M),D=new Uint8Array(o.length);for(let R=0;R<o.length;R+=1)D[R]=o.charCodeAt(R);return L0(JSON.parse(new TextDecoder().decode(D)))||{}}catch{return{}}}

const d1=Y1;

export function App$1(){const[y,z]=Ft.useState(X0),[M,o]=Ft.useState(0);return Ft.useEffect(()=>{const D=c(W=>{const O=W.data;if(!(!O||typeof O!="object")){if(O.type==="21st-controls:set"){const S=L0(O.values);S&&z(S),typeof O.remountToken=="number"&&Number.isFinite(O.remountToken)&&o(O.remountToken);return}O.type==="21st-controls:reset"&&(z({}),o(S=>S+1))}},"onMessage"),R=c(()=>z(X0()),"onHashChange");window.addEventListener("message",D),window.addEventListener("hashchange",R);let q;try{q=new ResizeObserver(()=>{window.dispatchEvent(new Event("resize"))}),q.observe(document.documentElement)}catch{}try{parent.postMessage({type:"21st-controls:ready",version:n1,tag:c1},"*")}catch{}return()=>{window.removeEventListener("message",D),window.removeEventListener("hashchange",R),q==null||q.disconnect()}},[]),<div className="w-screen min-h-screen flex justify-center items-center"><d1 key={M} {...y} /></div>}

const wc={meadow:{sky:["#f4f4ef","#e9ece3"],haze:"#e3e7dc",glow:"#fffbef",hills:[["#b7c2ab","#9fac95"],["#a3b384","#7d8f63"],["#93a964","#677c42"],["#829a52","#556a33"],["#6c8240","#415325"],["#4d5d2c","#283318"]],ground:"#253019",ink:"#11140d",sub:"#3b4234",pill:"#ffffff",pillInk:"#11140d",text:"#eef1e6",muted:"#a9b49c",line:"rgba(238, 241, 230, 0.16)"},golden:{sky:["#f7eee2","#f1dcc0"],haze:"#ecd6b9",glow:"#ffe2b0",hills:[["#cdb79d","#b49f88"],["#bba774","#968653"],["#a99f57","#7c743a"],["#94904a","#64622c"],["#767839","#4a4c20"],["#4f5126","#2b2c14"]],ground:"#272712",ink:"#1d140b",sub:"#4d3f2d",pill:"#fffaf2",pillInk:"#1d140b",text:"#f6efe0",muted:"#bdb294",line:"rgba(246, 239, 224, 0.16)"},moonlit:{sky:["#121a26","#27324a"],haze:"#2a3549",glow:"#c9d8ff",hills:[["#3b4859","#2e3a4a"],["#33443f","#253432"],["#2d3f33","#1f2d25"],["#26382b","#19281e"],["#1e2e22","#132017"],["#162319","#0c150f"]],ground:"#0d1510",ink:"#eef0e8",sub:"#b4bdb0",pill:"#eef0e8",pillInk:"#0d1510",text:"#e7ebe1",muted:"#8d9a8a",line:"rgba(231, 235, 225, 0.13)",night:!0}},v1=[{title:"Navigate",links:[{label:"Home"},{label:"About"},{label:"Stories"},{label:"Services"}]},{title:"Company",links:[{label:"Careers"},{label:"Press"},{label:"Partners"}]},{title:"Support",links:[{label:"Contact"},{label:"FAQs"}]}],y1=[{icon:"linkedin"},{icon:"instagram"},{icon:"facebook"},{icon:"x"}],g1=[{label:"Privacy Policy"},{label:"Terms of Use"}],b1={linkedin:"LinkedIn",instagram:"Instagram",facebook:"Facebook",x:"X",youtube:"YouTube"},S1='"Inter Tight", "Inter", "Inter Variable", "Geist", "Helvetica Neue", Arial, system-ui, sans-serif',p1='"Instrument Serif", "Cormorant Garamond", "Playfair Display", "Iowan Old Style", "Palatino Linotype", Georgia, serif';

export function mrfRng(y){let z=(y|0)^2654435769;return()=>{z=z+1831565813|0;let M=z;return M=Math.imul(M^M>>>15,M|1),M^=M+Math.imul(M^M>>>7,M|61),((M^M>>>14)>>>0)/4294967296}}

export function mrfHex(y){const z=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((y||"").trim());if(!z)return null;let M=z[1];M.length===3&&(M=M[0]+M[0]+M[1]+M[1]+M[2]+M[2]);const o=parseInt(M,16);return[o>>16&255,o>>8&255,o&255]}

export function mrfClamp(y){return y<0?0:y>1?1:y}

export function mrfSmooth(y,z,M){const o=pe((M-y)/(z-y));return o*o*(3-2*o)}

export function mrfEase(y){const z=pe(y);return 1-(1-z)*(1-z)*(1-z)*(1-z)}

export function mrfNoiseTable(y){const z=Jc(y*7919+17),M=32,o=new Float32Array(M*M);for(let R=0;R<o.length;R++)o[R]=z();const D=new Float32Array(65536);for(let R=0;R<256;R++){const q=R/8,W=Math.floor(q),O=q-W,S=O*O*(3-2*O),N=W%M*M,C=(W+1)%M*M;for(let L=0;L<256;L++){const Mt=L/8,At=Math.floor(Mt),Wt=Mt-At,Nt=Wt*Wt*(3-2*Wt),Dt=At%M,Lt=(At+1)%M,Ht=o[N+Dt]+(o[N+Lt]-o[N+Dt])*Nt,B=o[C+Dt]+(o[C+Lt]-o[C+Dt])*Nt;D[R<<8|L]=Ht+(B-Ht)*S}}return D}

export function mrfSample(y,z,M){const o=z|0,D=M|0,R=z-o,q=M-D,W=o&255,O=o+1&255,S=(D&255)<<8,N=(D+1&255)<<8,C=y[S|W]+(y[S|O]-y[S|W])*R,L=y[N|W]+(y[N|O]-y[N|W])*R;return C+(L-C)*q}

export function mrfLayerSpec(y,z,M){const o=z>1?y/(z-1):1,D=Jc(M*977+y*131+7),R=o>.9?2:3+Math.floor(D()*1.6),q=[],W=2.8/R,O=y%2?1:-1;for(let N=0;N<R;N++){const C=-1.4+(N+.15+D()*.7)*W;q.push({c:C,w:(.3+D()*.32)*(1+o*.7),h:.42+D()*.42+.16*Math.max(0,Math.min(1,.5+C*O*.6))})}return{q:o,base:.68+o*.29,amp:.27-o*.17,domes:q,waves:[{f:1.6+D()*1.4,p:D()*6.2832,a:.07},{f:4.5+D()*3,p:D()*6.2832,a:.025}],depth:.16+o*.3,haze:.03+.5*Math.pow(1-o,1.7)}}

export function mrfCrestAt(y,z,M,o){const D=(z-M/2)/1e3;let R=0;for(let O=0;O<y.domes.length;O++){const S=y.domes[O],N=(D-S.c)/S.w;R+=Math.exp(14*S.h*Math.exp(-N*N))}const q=Math.log(R)/14;let W=0;for(let O=0;O<y.waves.length;O++){const S=y.waves[O];W+=S.a*Math.sin(D*S.f*6.2832+S.p)}return o*(y.base-y.amp*(q+W))}

export function mrfSeamAt(y,z,M){const o=(z-M/2)/1e3;let D=0,R=0;for(let W=0;W<y.domes.length;W++){const O=y.domes[W],S=(o-O.c)/O.w,N=O.h*Math.exp(-S*S);N>D?(R=D,D=N):N>R&&(R=N)}const q=(D-R)/.07;return R>.12?Math.exp(-q*q):0}

const as=(()=>{const y=[.42,.78,.46],z=Math.hypot(y[0],y[1],y[2]);return[y[0]/z,y[1]/z,y[2]/z]})();

export function mrfShade(y,z){const M=Math.pow(pe(z),.6),o=y*2.4*(1-M),D=1-M+.18,R=.22+M*1.15,q=Math.hypot(o,D,R),W=(o*as[0]+D*as[1]+R*as[2])/q;return pe(.12+.88*W)}

const Nu=64;

export function mrfPaintLayer(y,z,M,o,D=0,R=z){const{s:q,mx:W,top:O,W:S,H:N,spec:C,lit:L,shadow:Mt,haze:At,noise:Wt}=o,Nt=new Uint32Array(y.buffer,y.byteOffset,z*M),Dt=C.q,Lt=Math.max(1,C.depth*N),Ht=.32+.2*Dt,B=.08+.2*Dt,Z=.05+.13*Dt,F=Dt*97+4096,tt=Math.max(0,Math.min(M,Math.ceil((o.detailTo-O)*q))),nt=Math.ceil(Lt*q)+2,ct=new Float32Array(nt),zt=new Uint8Array(nt),gt=new Float32Array(nt),it=new Float32Array(nt);for(let _=0;_<nt;_++){const G=_/q,K=pe(G/Lt);ct[_]=pe(C.haze+.16*(1-Dt)*Math.exp(-G/9)+.2*(1-Dt)*K*K),zt[_]=Math.round(K*(Nu-1)),gt[_]=1-.3*K*K,it[_]=.38*(1-K*.7)}const Gt=new Float32Array(128*Nu);for(let _=0;_<128;_++){const G=_/127*4-2;for(let K=0;K<Nu;K++)Gt[_*Nu+K]=A1(G,K/(Nu-1))}const bt=Mt[0],mt=Mt[1],p=Mt[2],H=L[0]-bt,Q=L[1]-mt,ht=L[2]-p,r=At[0],A=At[1],Y=At[2];for(let _=Math.max(0,D);_<Math.min(z,R);_++){const G=(_+.5)/q-W,K=Yn(C,G,S,N),J=(Yn(C,G+1/q,S,N)-Yn(C,G-1/q,S,N))*q/2,ol=E1(C,G,S),St=Math.round((Math.max(-2,Math.min(2,J))+2)*31.75)*Nu,Ml=(K-O)*q,ha=Math.max(0,Math.floor(Ml)-1),_t=G*.045+F,wa=G*.3+4096,Ea=(ha+.5)/q+O;for(let Gl=ha;Gl<M;Gl++){const Aa=Gl+.5-Ml,xe=Aa+.5;if(xe<=0)continue;const yl=Aa<0?0:Aa>=nt?nt-1:Aa|0,Me=Gt[St+zt[yl]]*gt[yl]*(1-ol*it[yl]);let aa=bt+H*Me,ea=mt+Q*Me,Xl=p+ht*Me;if(Gl<tt){const k=Aa/q,pt=Ea+(Gl-ha)/q,Ot=Q0(Wt,_t,k*.09+pt*.02+F)-.5,vt=Q0(Wt,wa,k*1.25+F)-.5;let w=Math.imul(_+7919,374761393)^Math.imul(Gl+104729,668265263);w=Math.imul(w^w>>>13,1274126177);const Vt=((w^w>>>16)>>>0)/4294967296-.5,Dl=1+Ot*Ht+vt*B+Vt*Z;aa*=Dl,ea*=Dl,Xl*=Dl}const Va=ct[yl];aa+=(r-aa)*Va,ea+=(A-ea)*Va,Xl+=(Y-Xl)*Va;const Ze=xe>=1?255:xe*255|0;Nt[Gl*z+_]=(Ze<<24|(Xl>255?255:Xl<0?0:Xl|0)<<16|(ea>255?255:ea<0?0:ea|0)<<8|(aa>255?255:aa<0?0:aa|0))>>>0}}}

export function mrfMistBand(y,z,M){const o=new Float32Array(z*M);for(let D=0;D<M;D++){const R=(D+.5)/M,q=Math.exp(-Math.pow((R-.55)/.22,2));for(let W=0;W<z;W++){const O=W*256/z,S=y[(D*96/M|0)<<8|(O|0)],N=y[(D*40/M|0)+128<<8|(O*2|0)&255];o[D*z+W]=pe((S*.65+N*.35-.36)*2.6)*q}}return o}

export function mrfArrival(y,z,M){const o=Math.max(0,M-z);return pe((M-y)/Math.max(1,M-o))}

export function mrfIsEmail(y){return/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(y.trim())}

export function mrfParseHeading(y){return y.split(`
`).map(z=>{const M=[];return z.split("*").forEach((o,D)=>{for(const R of o.split(/\s+/))R&&M.push({text:R,accent:D%2===1})}),M})}

const j=c(y=>(Math.round(y*10)/10).toString(),"f1");

export function mrfBotany(y,z){const M=Jc(y*31+5),o=[],D=420;for(let R=0;R<z;R++){const q=70+(R+.2+M()*.6)*(1060/z),W=150+M()*230,O=(M()-.5)*110,S=q,N=D,C=q+O,L=D-W,Mt=q+O*.1+(M()-.5)*40,At=D-W*.55,Wt=c(B=>[(1-B)*(1-B)*S+2*(1-B)*B*Mt+B*B*C,(1-B)*(1-B)*N+2*(1-B)*B*At+B*B*L],"at"),Nt=c(B=>{const Z=2*(1-B)*(Mt-S)+2*B*(C-Mt),F=2*(1-B)*(At-N)+2*B*(L-At),tt=Math.hypot(Z,F)||1;return[Z/tt,F/tt]},"tan"),Dt=[],Lt=2+Math.floor(M()*3);for(let B=0;B<Lt;B++){const Z=.14+B*(.55/Lt)+M()*.05,[F,tt]=Wt(Z),[nt,ct]=Nt(Z),gt=.75*(B%2?1:-1),it=nt*Math.cos(gt)-ct*Math.sin(gt),Gt=nt*Math.sin(gt)+ct*Math.cos(gt),bt=26+M()*30,mt=F+it*bt,p=tt+Gt*bt,H=-Gt*bt*.28,Q=it*bt*.28,ht=(F+mt)/2,r=(tt+p)/2;Dt.push("M"+j(F)+" "+j(tt)+"Q"+j(ht+H)+" "+j(r+Q)+" "+j(mt)+" "+j(p)+"Q"+j(ht-H)+" "+j(r-Q)+" "+j(F)+" "+j(tt)+"M"+j(F+it*bt*.15)+" "+j(tt+Gt*bt*.15)+"L"+j(F+it*bt*.75)+" "+j(tt+Gt*bt*.75))}const Ht=Math.floor(M()*4);if(Ht===0){const B=15+M()*9,Z=M()*6.28;for(let tt=0;tt<6;tt++){const nt=Z+tt/6*6.2832,ct=Math.cos(nt),zt=Math.sin(nt),gt=C+ct*B*.22,it=L+zt*B*.22,Gt=C+ct*B,bt=L+zt*B,mt=B*.42;Dt.push("M"+j(gt)+" "+j(it)+"C"+j(gt+ct*B*.3-zt*mt)+" "+j(it+zt*B*.3+ct*mt)+" "+j(Gt-zt*mt*.6)+" "+j(bt+ct*mt*.6)+" "+j(Gt)+" "+j(bt)+"C"+j(Gt+zt*mt*.6)+" "+j(bt-ct*mt*.6)+" "+j(gt+ct*B*.3+zt*mt)+" "+j(it+zt*B*.3-ct*mt)+" "+j(gt)+" "+j(it))}const F=B*.2;Dt.push("M"+j(C-F)+" "+j(L)+"a"+j(F)+" "+j(F)+" 0 1 0 "+j(F*2)+" 0a"+j(F)+" "+j(F)+" 0 1 0 "+j(-F*2)+" 0")}else if(Ht===1){const B=16+M()*8,Z=16;let F="";for(let tt=0;tt<Z;tt++){const nt=tt/Z*6.2832+M()*.15,ct=Math.cos(nt),zt=Math.sin(nt),gt=C+ct*B,it=L+zt*B;F+="M"+j(C+ct*2)+" "+j(L+zt*2)+"L"+j(gt)+" "+j(it),F+="M"+j(gt-zt*2.6)+" "+j(it+ct*2.6)+"L"+j(gt+zt*2.6)+" "+j(it-ct*2.6)}Dt.push(F)}else if(Ht===2){const[B,Z]=Nt(1);for(let F=0;F<6;F++){const tt=F*7,nt=C-B*tt,ct=L-Z*tt;for(const zt of[-1,1]){const gt=.5*zt,it=B*Math.cos(gt)-Z*Math.sin(gt),Gt=B*Math.sin(gt)+Z*Math.cos(gt),bt=10-F*.6,mt=nt+it*bt,p=ct+Gt*bt;Dt.push("M"+j(nt)+" "+j(ct)+"Q"+j(nt+it*bt*.5-Gt*2.5*zt)+" "+j(ct+Gt*bt*.5+it*2.5*zt)+" "+j(mt)+" "+j(p))}}}else{const[B,Z]=Nt(1),F=18+M()*8,tt=F*.42,nt=C+B*F,ct=L+Z*F;Dt.push("M"+j(C)+" "+j(L)+"C"+j(C-Z*tt)+" "+j(L+B*tt)+" "+j(nt-Z*tt*.5)+" "+j(ct+B*tt*.5)+" "+j(nt)+" "+j(ct)+"C"+j(nt+Z*tt*.5)+" "+j(ct-B*tt*.5)+" "+j(C+Z*tt)+" "+j(L-B*tt)+" "+j(C)+" "+j(L),"M"+j(C-Z*7)+" "+j(L+B*7)+"Q"+j(C+B*4)+" "+j(L+Z*4)+" "+j(C+Z*7)+" "+j(L-B*7))}o.push({stem:"M"+j(S)+" "+j(N)+"Q"+j(Mt)+" "+j(At)+" "+j(C)+" "+j(L),parts:Dt,x:S,order:R/Math.max(1,z-1)})}return o}

const N1={linkedin:<path fill="currentColor" d="M5 3.6a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.2 9.4h3.6V20.6H3.2V9.4Zm5.9 0h3.45v1.53h.05c.48-.9 1.66-1.85 3.41-1.85 3.65 0 4.32 2.4 4.32 5.52v6H16.7v-5.32c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.81v5.41H9.1V9.4Z" />,instagram:<g fill="none" stroke="currentColor" strokeWidth="1.7">
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.8" />
    <circle cx="12" cy="12" r="3.9" />
    <circle cx="17.2" cy="6.8" r="0.4" fill="currentColor" />
  </g>,facebook:<path fill="currentColor" d="M13.6 21v-7.6h2.55l.4-3h-2.95V8.5c0-.86.25-1.45 1.48-1.45h1.57V4.36A21 21 0 0 0 14.36 4.2c-2.27 0-3.82 1.39-3.82 3.93v2.27H8v3h2.54V21h3.06Z" />,x:<path fill="currentColor" d="M17.2 3.75h2.9l-6.34 7.25 7.46 9.25h-5.84l-4.57-5.66-5.23 5.66H2.68l6.78-7.75L2.3 3.75h5.99l4.13 5.2 4.78-5.2Zm-1.02 14.84h1.6L7.39 5.32H5.66l10.52 13.27Z" />,youtube:<path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 0 0-1.77-1.77C18.27 5 12 5 12 5s-6.27 0-7.83.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.77 1.77C5.73 19 12 19 12 19s6.27 0 7.83-.43a2.5 2.5 0 0 0 1.77-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />};

export function PetalMark(){return <svg className="mrf-mark" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
    <circle className="mrf-draw" cx="16" cy="16" r="14.6" pathLength={1} style={{"--d":1250}} />
    <g className="mrf-petals">
      {[0,1,2,3,4,5,6,7].map(y=><ellipse key={y} className="mrf-draw" cx="16" cy="10.4" rx="2.9" ry="5.6" pathLength={1} transform={"rotate("+y*45+" 16 16)"} style={{"--d":1330+y*55}} />)}
    </g>
    <circle className="mrf-draw" cx="16" cy="16" r="2.2" pathLength={1} style={{"--d":1800}} />
  </svg>}

export function Arrow({className:y}){return <svg className={y} viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>}

const j1=`
.mrf-root {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  background: var(--mrf-ground);
  color: var(--mrf-text);
  font-family: var(--mrf-sans);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}
.mrf-root *, .mrf-root *::before, .mrf-root *::after { box-sizing: border-box; }
.mrf-scene {
  position: absolute;
  inset: 0 0 auto 0;
  height: var(--mrf-hero);
  z-index: 0;
  pointer-events: none;
}
.mrf-scene canvas {
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
}
.mrf-hero {
  position: relative;
  z-index: 2;
  height: var(--mrf-hero);
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: clamp(64px, 13%, 132px) 20px 0;
  text-align: center;
  transform: translate3d(0, calc((1 - var(--mrf-k, 1)) * 56px), 0);
}
.mrf-h {
  margin: 0;
  max-width: 15ch;
  font-family: var(--mrf-sans);
  font-weight: 450;
  font-size: clamp(38px, 6.3vw, 92px);
  line-height: 1.02;
  letter-spacing: -0.042em;
  color: var(--mrf-ink);
  text-wrap: balance;
}
.mrf-line { display: block; white-space: normal; }
.mrf-w {
  display: inline-block;
  overflow: hidden;
  padding: 0.04em 0.06em 0.16em;
  margin: -0.04em -0.06em -0.16em;
  vertical-align: top;
}
.mrf-wi {
  display: inline-block;
  transform: translate3d(0, 108%, 0) rotate(4deg);
  transform-origin: 0 100%;
  transition: transform 1150ms cubic-bezier(.16, 1, .3, 1);
  transition-delay: calc(var(--d, 0) * 1ms);
}
.mrf-acc .mrf-wi {
  font-family: var(--mrf-serif);
  font-style: italic;
  font-weight: 400;
  font-size: 1.07em;
  letter-spacing: -0.02em;
  padding-right: 0.04em;
  transform: translate3d(-0.08em, 0, 0) skewX(-10deg);
  clip-path: inset(-20% 100% -30% -5%);
  filter: blur(6px);
  opacity: 0.2;
  transition: clip-path 1400ms cubic-bezier(.65, 0, .25, 1), transform 1600ms cubic-bezier(.16, 1, .3, 1), filter 1100ms ease, opacity 900ms ease;
  transition-delay: calc(var(--d, 0) * 1ms);
}
.mrf-in .mrf-wi { transform: none; }
.mrf-in .mrf-acc .mrf-wi { clip-path: inset(-20% -10% -30% -5%); filter: blur(0); opacity: 1; }
.mrf-sub {
  margin: clamp(16px, 2.2vw, 26px) 0 0;
  max-width: 44ch;
  font-size: clamp(13px, 1.1vw, 15px);
  line-height: 1.5;
  letter-spacing: -0.005em;
  color: var(--mrf-sub);
}
.mrf-r {
  opacity: 0;
  transform: translate3d(0, 14px, 0);
  filter: blur(4px);
  transition: opacity 900ms ease, transform 1100ms cubic-bezier(.16, 1, .3, 1), filter 900ms ease;
  transition-delay: calc(var(--d, 0) * 1ms);
}
.mrf-in .mrf-r { opacity: 1; transform: none; filter: blur(0); }
.mrf-cta-wrap { margin-top: clamp(20px, 2.6vw, 30px); }
.mrf-cta {
  --mx: 0px;
  --my: 0px;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 8px 0 18px;
  border-radius: 999px;
  background: var(--mrf-pill);
  color: var(--mrf-pill-ink);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: -0.01em;
  text-decoration: none;
  overflow: hidden;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.6) inset, 0 10px 30px -12px rgba(20, 30, 10, 0.45), 0 2px 6px -2px rgba(20, 30, 10, 0.25);
  transform: translate3d(var(--mx), var(--my), 0);
  transition: transform 500ms cubic-bezier(.2, .9, .3, 1.2), color 450ms ease, box-shadow 450ms ease;
}
.mrf-cta::before {
  content: "";
  position: absolute;
  left: var(--fx, 50%);
  top: var(--fy, 50%);
  width: 260px;
  height: 260px;
  margin: -130px 0 0 -130px;
  border-radius: 50%;
  background: var(--mrf-ground);
  transform: scale(0);
  transition: transform 650ms cubic-bezier(.16, 1, .3, 1);
}
.mrf-cta > * { position: relative; }
.mrf-cta-arrow {
  position: relative;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--mrf-ground);
  color: var(--mrf-pill);
  overflow: hidden;
  transition: background 450ms ease, color 450ms ease;
}
.mrf-cta-arrow svg { grid-area: 1 / 1; transition: transform 520ms cubic-bezier(.65, 0, .25, 1); }
.mrf-cta-arrow .mrf-a2 { transform: translate(-150%, 150%); }
.mrf-cta:hover, .mrf-cta:focus-visible { color: var(--mrf-text); }
.mrf-cta:hover::before, .mrf-cta:focus-visible::before { transform: scale(1); }
.mrf-cta:hover .mrf-cta-arrow, .mrf-cta:focus-visible .mrf-cta-arrow { background: var(--mrf-pill); color: var(--mrf-ground); }
.mrf-cta:hover .mrf-a1, .mrf-cta:focus-visible .mrf-a1 { transform: translate(150%, -150%); }
.mrf-cta:hover .mrf-a2, .mrf-cta:focus-visible .mrf-a2 { transform: none; }
.mrf-cta:focus-visible { outline: 2px solid var(--mrf-ink); outline-offset: 3px; }

.mrf-body {
  position: relative;
  z-index: 1;
  flex: 1 0 auto;
  display: flex;
  flex-direction: column;
}
.mrf-botany {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: max(100%, 1100px);
  height: 92%;
  transform: translateX(-50%);
  max-width: none;
  color: var(--mrf-text);
  opacity: 0.085;
  pointer-events: none;
  z-index: 0;
}
.mrf-stem {
  transform-box: view-box;
  animation: mrf-sway 9s ease-in-out infinite alternate;
  animation-delay: calc(var(--sd, 0) * -1s);
}
@keyframes mrf-sway {
  from { transform: rotate(-0.9deg); }
  to { transform: rotate(1.1deg); }
}
.mrf-draw {
  fill: none;
  stroke: currentColor;
  stroke-width: 1;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 2400ms cubic-bezier(.45, 0, .2, 1);
  transition-delay: calc(var(--d, 0) * 1ms);
}
.mrf-botany .mrf-draw { vector-effect: non-scaling-stroke; stroke-width: 1.15; }
.mrf-in .mrf-draw { stroke-dashoffset: 0; }

.mrf-wrap {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: var(--mrf-max);
  margin: 0 auto;
  padding: clamp(28px, 4vw, 52px) clamp(20px, 3.4vw, 44px) 26px;
  display: flex;
  flex: 1 0 auto;
  flex-direction: column;
}
.mrf-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 44px;
}
@media (min-width: 860px) {
  .mrf-grid { grid-template-columns: minmax(260px, 1.1fr) minmax(0, 1.9fr); gap: 56px; }
}
.mrf-brand { max-width: 340px; }
.mrf-logo {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  color: var(--mrf-text);
  text-decoration: none;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.025em;
  border-radius: 8px;
}
.mrf-logo:focus-visible { outline: 2px solid var(--mrf-text); outline-offset: 4px; }
.mrf-mark { flex: none; overflow: visible; }
.mrf-mark .mrf-draw { stroke-width: 1.1; }
.mrf-petals {
  transform-origin: 16px 16px;
  transition: transform 1100ms cubic-bezier(.16, 1, .3, 1);
}
.mrf-logo:hover .mrf-petals { transform: rotate(45deg) scale(1.08); }
.mrf-tag {
  margin: 18px 0 0;
  font-size: 13px;
  line-height: 1.55;
  color: var(--mrf-muted);
  max-width: 30ch;
}
.mrf-form {
  position: relative;
  margin-top: 26px;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 46px;
  max-width: 330px;
}
.mrf-form::before, .mrf-form::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
}
.mrf-form::before { background: var(--mrf-line); }
.mrf-form::after {
  background: var(--mrf-text);
  transform: scaleX(0);
  transform-origin: 0 50%;
  transition: transform 700ms cubic-bezier(.16, 1, .3, 1);
}
.mrf-form:focus-within::after { transform: scaleX(1); }
.mrf-form[data-state="error"]::after { background: #e8a48f; transform: scaleX(1); }
.mrf-form[data-state="error"] { animation: mrf-shake 420ms cubic-bezier(.36, .07, .19, .97); }
@keyframes mrf-shake {
  20%, 60% { transform: translateX(-5px); }
  40%, 80% { transform: translateX(5px); }
}
.mrf-form > svg { flex: none; color: var(--mrf-muted); }
.mrf-input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: 0;
  padding: 0;
  background: transparent;
  color: var(--mrf-text);
  font: inherit;
  font-size: 13px;
  letter-spacing: -0.005em;
}
.mrf-input::placeholder { color: var(--mrf-muted); opacity: 0.75; }
.mrf-input:disabled { opacity: 1; }
.mrf-send {
  flex: none;
  position: relative;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--mrf-text);
  color: var(--mrf-ground);
  cursor: pointer;
  overflow: hidden;
  transition: transform 450ms cubic-bezier(.2, .9, .3, 1.3), background 300ms ease;
}
.mrf-send:hover { transform: scale(1.1); }
.mrf-send:focus-visible { outline: 2px solid var(--mrf-text); outline-offset: 3px; }
.mrf-send > * { grid-area: 1 / 1; transition: transform 500ms cubic-bezier(.65, 0, .25, 1), opacity 300ms ease; }
.mrf-send .mrf-a2 { transform: translate(-150%, 150%); }
.mrf-send:hover .mrf-a1 { transform: translate(150%, -150%); }
.mrf-send:hover .mrf-a2 { transform: none; }
.mrf-spin, .mrf-check { opacity: 0; transform: scale(0.4); }
.mrf-spin { animation: mrf-rot 800ms linear infinite; }
@keyframes mrf-rot { to { rotate: 360deg; } }
.mrf-form[data-state="sending"] .mrf-a1, .mrf-form[data-state="sending"] .mrf-a2,
.mrf-form[data-state="done"] .mrf-a1, .mrf-form[data-state="done"] .mrf-a2 { opacity: 0; transform: scale(0.4); }
.mrf-form[data-state="sending"] .mrf-spin { opacity: 1; transform: none; }
.mrf-form[data-state="done"] .mrf-check { opacity: 1; transform: none; }
.mrf-form[data-state="done"] .mrf-send { cursor: default; transform: none; }
.mrf-check path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 500ms 150ms ease; }
.mrf-form[data-state="done"] .mrf-check path { stroke-dashoffset: 0; }
.mrf-msg {
  position: absolute;
  left: 0;
  top: calc(100% + 9px);
  margin: 0;
  font-size: 12px;
  line-height: 1.4;
  color: var(--mrf-muted);
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 400ms ease, transform 500ms cubic-bezier(.16, 1, .3, 1);
}
.mrf-msg[data-show="true"] { opacity: 1; transform: none; }
.mrf-form[data-state="error"] .mrf-msg { color: #e8a48f; }
.mrf-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.mrf-cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 36px 24px;
}
@media (min-width: 640px) {
  .mrf-cols { grid-template-columns: repeat(var(--mrf-n), minmax(0, 1fr)); }
}
.mrf-col h3 {
  margin: 0 0 18px;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--mrf-text);
}
.mrf-col ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 11px;
}
.mrf-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  font-size: 13px;
  line-height: 1.35;
  color: var(--mrf-muted);
  text-decoration: none;
  border-radius: 4px;
  transition: color 350ms ease, transform 500ms cubic-bezier(.16, 1, .3, 1);
}
.mrf-link::before {
  content: "";
  position: absolute;
  left: -13px;
  top: 50%;
  width: 6px;
  height: 6px;
  margin-top: -3px;
  border-radius: 6px 0;
  background: var(--mrf-text);
  opacity: 0;
  transform: scale(0.2) rotate(-45deg);
  transition: opacity 300ms ease, transform 500ms cubic-bezier(.16, 1, .3, 1);
}
.mrf-link:hover, .mrf-link:focus-visible { color: var(--mrf-text); transform: translateX(8px); }
.mrf-link:hover::before, .mrf-link:focus-visible::before { opacity: 1; transform: none; }
.mrf-link:focus-visible { outline: 2px solid var(--mrf-text); outline-offset: 3px; }
.mrf-social { display: flex; flex-wrap: wrap; gap: 6px; margin: -7px 0 0 -7px; }
.mrf-icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  color: var(--mrf-muted);
  transition: color 300ms ease, background 300ms ease, transform 450ms cubic-bezier(.2, .9, .3, 1.4);
}
.mrf-icon:hover, .mrf-icon:focus-visible { color: var(--mrf-text); background: var(--mrf-line); transform: translateY(-3px); }
.mrf-icon:focus-visible { outline: 2px solid var(--mrf-text); outline-offset: 2px; }

.mrf-bottom {
  position: relative;
  margin-top: auto;
  padding-top: 22px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
  font-size: 12px;
  color: var(--mrf-muted);
}
.mrf-rule {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--mrf-line);
  transform: scaleX(0);
  transform-origin: 0 50%;
  transition: transform 1800ms cubic-bezier(.65, 0, .25, 1) 1500ms;
}
.mrf-in .mrf-rule { transform: none; }
.mrf-bottom p { margin: 0; }
.mrf-legal { list-style: none; margin: 0; padding: 0; display: flex; gap: 28px; }
.mrf-legal .mrf-link { font-size: 12px; }
.mrf-spacer { flex: 1 0 clamp(48px, 9vw, 120px); }

@media (prefers-reduced-motion: reduce) {
  .mrf-hero { transform: none; }
  .mrf-wi, .mrf-acc .mrf-wi, .mrf-r, .mrf-draw, .mrf-rule, .mrf-cta, .mrf-link, .mrf-petals {
    transition: none !important;
  }
  .mrf-stem, .mrf-form[data-state="error"] { animation: none; }
}
`;

export function MeadowRiseFooter({name:y="Serenica",brandHref:z="#",logo:M,heading:o,subheading:D="Confidential, compassionate support is just one click away.",cta:R={label:"Contact Support",href:"#"},tagline:q="Join our community for mindful insights and gentle guidance.",newsletter:W=!0,placeholder:O="Enter your email",onSubscribe:S,successMessage:N="Welcome in. Your first note arrives Sunday.",columns:C=v1,socialTitle:L="Social",socials:Mt=y1,copyright:At,legal:Wt=g1,preset:Nt="auto",palette:Dt,seed:Lt=3,mist:Ht=.55,drift:B=1,interactive:Z=!0,scrollParallax:F=!0,botanicals:tt=!0,height:nt="1040px",heroHeight:ct="clamp(460px, 64svh, 680px)",maxWidth:zt="1240px",fontFamily:gt=S1,serifFamily:it=p1,className:Gt=""}){const bt=Ft.useRef(null),mt=Ft.useRef(null),p=Ft.useRef(null),H=Ft.useRef(null),Q=Ft.useRef(null),[ht,r]=Ft.useState(!1),[A,Y]=Ft.useState(!1),[_,G]=Ft.useState(""),[K,J]=Ft.useState("idle"),[ol,St]=Ft.useState(""),Ml="mrf-email-"+Ft.useId().replace(/:/g,""),ha=Nt==="auto"?A?wc.moonlit:wc.meadow:wc[Nt]||wc.meadow,_t={...ha,...Dt||{}},wa=_t.hills&&_t.hills.length>=2?_t.hills:ha.hills,Ea=Ft.useRef({mist:Ht,drift:B,interactive:Z,scrollParallax:F});Ea.current={mist:Ht,drift:B,interactive:Z,scrollParallax:F};const Gl=[Lt,_t.sky.join(),_t.haze,_t.glow,_t.ground,_t.night?1:0,wa.map(k=>k.join()).join()].join("|");Ft.useEffect(()=>{if(Nt!=="auto")return;const k=c(()=>{const Ot=bt.current;Y(document.documentElement.classList.contains("dark")||!!(Ot&&Ot.closest(".dark")))},"read");k();const pt=new MutationObserver(k);return pt.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),()=>pt.disconnect()},[Nt]),Ft.useEffect(()=>{const k=bt.current,pt=mt.current,Ot=p.current,vt=H.current;if(!k||!pt||!Ot||!vt)return;const w=vt.getContext("2d");if(!w)return;const Vt=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Dl=c((lt,et)=>x1(lt)||et,"rgb"),Hu=Dl(_t.sky[0],[244,244,239]),ju=Dl(_t.sky[1],[233,236,227]),za=Dl(_t.haze,ju),va=Dl(_t.glow,[255,251,239]),ua=Dl(_t.ground,[37,48,25]),Ka=Dl(_t.ink,[17,20,13]),Kt=c((lt,et)=>"rgba("+lt[0]+","+lt[1]+","+lt[2]+","+et+")","css"),Le=wa.map(lt=>[Dl(lt[0],[120,140,80]),Dl(lt[1],[80,100,50])]),kl=!!_t.night,Rl=Le.length,we=M1(Lt),na=Le.map((lt,et)=>T1(et,Rl,Lt)),_a=40;let Bt=1,Xt=1,Tl=1,ya=1,Ja=1,qu=na.map(()=>null),il=Rl,ul="",fl=null,gl=new Float32Array(0),Te=0,Ve=0,Ke=0,Oa=0,ca=0,ka=1,Ul=1,Da=-1,ia=!0,Nl=null,wt=0,Yu=0;const Bu=c(()=>{Bt=Math.max(1,Ot.clientWidth),Xt=Math.max(1,pt.offsetHeight);const lt=Math.max(0,k.offsetHeight-Xt);ya=Math.round(Math.min(340,Math.max(160,lt*.6))),Tl=Xt+ya,Ot.style.height=Tl+"px",Ja=Math.min(window.devicePixelRatio||1,2);const et=Math.round(Bt*Ja),$=Math.round(Tl*Ja);(vt.width!==et||vt.height!==$)&&(vt.width=et,vt.height=$);const It=Bt+"x"+Xt+"x"+Tl;if(It!==ul){window.clearTimeout(Te);const Pt=ul==="";ul=It;const Qt=c(()=>{il=0,dt=null,Cn(),Wc(),bl()},"go");Pt?Qt():Te=window.setTimeout(Qt,140)}},"measure");let dt=null;const Wa=c(lt=>{const et=na[lt];let $=1/0;for(let jl=-_a;jl<=Bt+_a;jl+=3)$=Math.min($,Yn(et,jl,Bt,Xt));const It=Math.floor($-4),Pt=Math.min(window.devicePixelRatio||1,et.q>.5?1.25:1),Qt=Math.ceil((Bt+_a*2)*Pt),Jt=Math.ceil((Tl-It)*Pt),Hl=document.createElement("canvas"),ga=Jt>0?Hl.getContext("2d"):null;if(!ga)return qu[lt]=null,null;Hl.width=Qt,Hl.height=Jt;let ml=Xt+ya*.8;if(lt+1<Rl){let jl=-1/0;for(let sa=-_a;sa<=Bt+_a;sa+=3)jl=Math.max(jl,Yn(na[lt+1],sa,Bt,Xt));ml=Math.min(ml,jl+70)}const Ae={s:Pt,mx:_a,top:It,W:Bt,H:Xt,spec:et,lit:Le[lt][0],shadow:Le[lt][1],haze:za,noise:we,detailTo:ml};return{i:lt,c:Hl,g:ga,img:ga.createImageData(Qt,Jt),o:Ae,w:Qt,h:Jt,col:0}},"startJob"),kc=c(lt=>{const et=performance.now();for(;il<Rl&&performance.now()-et<lt;){if(dt||(dt=Wa(il)),!dt){il++;continue}const $=Math.min(dt.w,dt.col+40);z1(dt.img.data,dt.w,dt.h,dt.o,dt.col,$),dt.col=$,dt.col>=dt.w&&(dt.g.putImageData(dt.img,0,0),qu[dt.i]={c:dt.c,top:dt.o.top,w:dt.w/dt.o.s,h:dt.h/dt.o.s},dt=null,il++)}},"work"),Bn=c(()=>il>=Rl?1:(il+(dt?dt.col/dt.w:0))/Rl,"progress"),Cn=c(()=>{const $=_1(we,320,64),It=document.createElement("canvas");It.width=320,It.height=64;const Pt=It.getContext("2d");if(!Pt)return;const Qt=Pt.createImageData(320,64);for(let Jt=0;Jt<$.length;Jt++)Qt.data[Jt*4]=za[0],Qt.data[Jt*4+1]=za[1],Qt.data[Jt*4+2]=za[2],Qt.data[Jt*4+3]=$[Jt]*255;Pt.putImageData(Qt,0,0),fl=It},"makeMist"),Wc=c(()=>{if(!kl)return;const lt=Jc(Lt+404),et=Math.round(Bt*Xt/5200);gl=new Float32Array(et*4);for(let $=0;$<et;$++)gl[$*4]=lt()*Bt,gl[$*4+1]=Math.pow(lt(),1.4)*Xt*.62,gl[$*4+2]=.5+lt()*lt()*1.3,gl[$*4+3]=lt()*6.28},"makeStars"),$a=c(lt=>{const et=Ea.current,$=Q.current===null?-1:lt-Q.current;w.setTransform(Ja,0,0,Ja,0,0);const It=w.createLinearGradient(0,0,0,Xt*.8);It.addColorStop(0,Kt(Hu,1)),It.addColorStop(1,Kt(ju,1)),w.fillStyle=It,w.fillRect(0,0,Bt,Tl);const Pt=Bt*((kl?.84:.7)+Oa*.3),Qt=Xt*(kl?.1:.14)+ca*Xt*.08,Jt=$<0?0:Vc(0,1600,$);if(kl)for(let Tt=0;Tt<gl.length;Tt+=4){const El=Vt?.8:.55+.45*Math.sin(lt*.0013+gl[Tt+3]);w.fillStyle=Kt([236,240,255],.75*El*Jt);const _l=gl[Tt+2];w.fillRect(gl[Tt]-_l/2+Oa*6,gl[Tt+1]-_l/2,_l,_l)}const Hl=Math.max(Bt,Xt)*.62,ga=w.createRadialGradient(Pt,Qt,0,Pt,Qt,Hl);if(ga.addColorStop(0,Kt(va,(kl?.24:.85)*Jt)),ga.addColorStop(.35,Kt(va,(kl?.08:.32)*Jt)),ga.addColorStop(1,Kt(va,0)),w.fillStyle=ga,w.fillRect(0,0,Bt,Tl),kl&&(w.fillStyle=Kt([244,246,255],.92*Jt),w.beginPath(),w.arc(Pt,Qt,15,0,Math.PI*2),w.fill(),w.fillStyle=Kt(Hu,.2*Jt),w.beginPath(),w.arc(Pt-4,Qt-3,4,0,Math.PI*2),w.arc(Pt+5,Qt+4,2.5,0,Math.PI*2),w.fill()),$<1400&&($>=0||Nl!==null)){const Tt=$>=0?1:Math.min(Bn(),ls((lt-(Nl||lt))/900)),El=ls(Tt)*Bt*.78,_l=(1-($<0?0:Vc(150,1100,$)))*.42;if(_l>0&&El>.5){const We=Math.round(Xt*na[0].base),ba=w.createLinearGradient(Bt/2-El/2,0,Bt/2+El/2,0);ba.addColorStop(0,Kt(Ka,0)),ba.addColorStop(.5,Kt(Ka,_l)),ba.addColorStop(1,Kt(Ka,0)),w.fillStyle=ba,w.fillRect(Bt/2-El/2,We,El,1)}}const ml=et.scrollParallax&&!Vt?1-Ul:0,Ae=et.mist>0;for(let Tt=0;Tt<($<0?0:Rl);Tt++){const El=qu[Tt];if(!El)continue;const We=(1-($<0?0:ls(($-150-Tt*120)/1700)))*Xt*(.2+.07*Tt),ba=ml*(10+Tt*22),$e=-Oa*(2+Tt*5),Gu=-ca*(1+Tt*2);if(w.drawImage(El.c,-_a+$e,El.top+We+ba+Gu,El.w,El.h),Ae&&fl&&(Tt===1||Tt===3)&&Tt+1<Rl){const Fe=Bt*1.7,Xu=Xt*(Tt===1?.26:.2),Ie=(Tt===1?7:11)*et.drift,Pe=Vt?0:lt*Ie/1e3%Fe,tu=Xt*na[Tt+1].base-Xu*.62+We*.6+ba;w.globalAlpha=et.mist*(Tt===1?.9:.65)*($<0?0:Vc(900,2600,$)),w.drawImage(fl,-Pe+$e*1.4,tu,Fe,Xu),w.drawImage(fl,Fe-Pe+$e*1.4,tu,Fe,Xu),w.globalAlpha=1}}w.globalCompositeOperation="soft-light";const jl=w.createRadialGradient(Pt,Xt*.7,0,Pt,Xt*.7,Bt*.5);jl.addColorStop(0,Kt(va,(kl?.3:.45)*Jt)),jl.addColorStop(1,Kt(va,0)),w.fillStyle=jl,w.fillRect(0,0,Bt,Tl),w.globalCompositeOperation="source-over";const sa=$<0?1:1-Vc(100,2100,$);if(sa>0){const Tt=w.createLinearGradient(0,0,0,Tl);Tt.addColorStop(0,Kt(Hu,sa)),Tt.addColorStop(1,Kt(ju,sa)),w.fillStyle=Tt,w.fillRect(0,0,Bt,Tl)}const ra=w.createLinearGradient(0,Xt-ya*.05,0,Tl);ra.addColorStop(0,Kt(ua,0)),ra.addColorStop(.55,Kt(ua,.72)),ra.addColorStop(1,Kt(ua,1)),w.fillStyle=ra,w.fillRect(0,Xt-ya*.05,Bt,Tl-Xt+ya*.05+1)},"draw"),Fa=c(lt=>{wt=0;const et=Ea.current,$=il<Rl;if($&&kc(Q.current===null?14:ia?8:6),Q.current===null&&Nl!==null&&il>=Rl&&(Vt||lt-Nl>650)&&(Q.current=Vt?-1e9:lt,r(!0)),!ia){$&&(wt=requestAnimationFrame(Fa));return}if(et.scrollParallax&&!Vt){const Hl=k.getBoundingClientRect();ka=O1(Hl.top,Hl.height,window.innerHeight)}else ka=1;const It=et.interactive&&!Vt;Oa+=((It?Ve:0)-Oa)*.06,ca+=((It?Ke:0)-ca)*.06,Ul+=(ka-Ul)*.1,Math.abs(Ul-Da)>8e-4&&(Da=Ul,k.style.setProperty("--mrf-k",Ul.toFixed(4)));const Pt=Math.abs((It?Ve:0)-Oa)>.001||Math.abs((It?Ke:0)-ca)>.001||Math.abs(ka-Ul)>.001,Qt=Q.current===null&&Nl!==null||Q.current!==null&&lt-Q.current<3e3,Jt=!Vt&&(et.mist>0&&et.drift>0||kl);($||Qt||Pt||lt-Yu>33)&&($a(lt),Yu=lt),($||Qt||Pt||Jt)&&(wt=requestAnimationFrame(Fa))},"tick"),bl=c(()=>{!wt&&(ia||il<Rl)&&(wt=requestAnimationFrame(Fa))},"wake"),Je=c(lt=>{const et=Ot.getBoundingClientRect();Ve=Math.max(-.5,Math.min(.5,(lt.clientX-et.left)/Math.max(1,et.width)-.5)),Ke=Math.max(-.5,Math.min(.5,(lt.clientY-et.top)/Math.max(1,et.height)-.5)),bl()},"onMove"),Cu=c(()=>{Ve=0,Ke=0,bl()},"onLeave"),fa=c(()=>bl(),"onScroll");Bu(),$a(performance.now()),k.addEventListener("pointermove",Je),k.addEventListener("pointerleave",Cu),window.addEventListener("scroll",fa,{passive:!0}),window.addEventListener("resize",fa);const Ee=new ResizeObserver(()=>{Bu(),$a(performance.now()),bl()});Ee.observe(k),Ee.observe(pt);const ke=new IntersectionObserver(lt=>{const et=lt[0];et&&(ia=et.isIntersecting,et.isIntersecting&&et.intersectionRatio>=.12&&Nl===null&&(Nl=performance.now()),ia&&bl())},{threshold:[0,.12,.3]});return ke.observe(k),bl(),()=>{cancelAnimationFrame(wt),window.clearTimeout(Te),Ee.disconnect(),ke.disconnect(),k.removeEventListener("pointermove",Je),k.removeEventListener("pointerleave",Cu),window.removeEventListener("scroll",fa),window.removeEventListener("resize",fa)}},[Gl]);const Aa=c(k=>{const pt=k.currentTarget,Ot=pt.getBoundingClientRect(),vt=k.clientX-Ot.left,w=k.clientY-Ot.top;pt.style.setProperty("--fx",vt+"px"),pt.style.setProperty("--fy",w+"px"),!(!Z||window.matchMedia("(prefers-reduced-motion: reduce)").matches)&&(pt.style.setProperty("--mx",((vt/Ot.width-.5)*10).toFixed(2)+"px"),pt.style.setProperty("--my",((w/Ot.height-.5)*8).toFixed(2)+"px"))},"onCtaMove"),xe=c(k=>{k.currentTarget.style.setProperty("--mx","0px"),k.currentTarget.style.setProperty("--my","0px")},"onCtaLeave"),yl=c(async k=>{if(k.preventDefault(),!(K==="sending"||K==="done")){if(!D1(_)){J("idle"),requestAnimationFrame(()=>{J("error"),St(_.trim()?"That address looks incomplete.":"Add your email to join.")});return}J("sending"),St("");try{S?await S(_.trim()):await new Promise(pt=>setTimeout(pt,900)),J("done"),St(N)}catch{J("error"),St("Something went wrong. Please try again.")}}},"submit"),Me=new Date().getFullYear(),aa=At??"© "+Me+" "+y+". All rights reserved.",ea=R1(o??`Take the *first step*
with `+y+" today.");let Xl=0;const Va=Ft.useMemo(()=>tt?U1(Lt,9):[],[tt,Lt]),Ze=C.length+(Mt.length?1:0);return <footer ref={bt} className={"mrf-root"+(ht?" mrf-in":"")+(Gt?" "+Gt:"")} style={{minHeight:nt,"--mrf-hero":ct,"--mrf-ground":_t.ground,"--mrf-ink":_t.ink,"--mrf-sub":_t.sub,"--mrf-pill":_t.pill,"--mrf-pill-ink":_t.pillInk,"--mrf-text":_t.text,"--mrf-muted":_t.muted,"--mrf-line":_t.line,"--mrf-n":Math.max(1,Ze),"--mrf-max":zt,"--mrf-sans":gt,"--mrf-serif":it}}>
    <style>{j1}</style>
    <div ref={p} className="mrf-scene"><canvas ref={H} aria-hidden="true" /></div>
    <div ref={mt} className="mrf-hero">
      <h2 className="mrf-h">
        {ea.map((k,pt)=><span key={pt} className="mrf-line">
            {k.map((Ot,vt)=>{const w=(Ot.accent?900:520)+Xl++*75;return <>
                {vt>0?" ":null}
                <span className={"mrf-w"+(Ot.accent?" mrf-acc":"")}><span className="mrf-wi" style={{"--d":w}}>{Ot.text}</span></span>
              </>})}
          </span>)}
      </h2>
      {D?<p className="mrf-sub mrf-r" style={{"--d":1150}}>{D}</p>:null}
      {R?<div className="mrf-cta-wrap mrf-r" style={{"--d":1300}}>
          <a className="mrf-cta" href={R.href||"#"} onPointerMove={Aa} onPointerLeave={xe}>
            <span>{R.label}</span>
            <span className="mrf-cta-arrow">
              <Arrow className="mrf-a1" />
              <Arrow className="mrf-a2" />
            </span>
          </a>
        </div>:null}
    </div>
    <div className="mrf-body">
      {Va.length?<svg className="mrf-botany" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          {Va.map((k,pt)=><g key={pt} className="mrf-stem" style={{transformOrigin:k.x+"px 420px","--sd":pt*1.7}}>
              <path className="mrf-draw" d={k.stem} pathLength={1} style={{"--d":1400+k.order*900}} />
              {k.parts.map((Ot,vt)=><path key={vt} className="mrf-draw" d={Ot} pathLength={1} style={{"--d":2100+k.order*900+vt*90}} />)}
            </g>)}
        </svg>:null}
      <div className="mrf-wrap">
        <div className="mrf-grid">
          <div className="mrf-brand">
            <a className="mrf-logo mrf-r" href={z} style={{"--d":1250}}>
              {M??<PetalMark />}
              <span>{y}</span>
            </a>
            {q?<p className="mrf-tag mrf-r" style={{"--d":1380}}>{q}</p>:null}
            {W?<form className="mrf-form mrf-r" style={{"--d":1500}} data-state={K} onSubmit={yl} noValidate={!0}>
                <label className="mrf-sr" htmlFor={Ml}>Email address</label>
                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                  <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M4.5 7.5l7.5 5.5 7.5-5.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <input id={Ml} className="mrf-input" type="email" inputMode="email" autoComplete="email" placeholder={O} value={_} disabled={K==="sending"||K==="done"} aria-invalid={K==="error"} aria-describedby={Ml+"-msg"} onChange={c(k=>{G(k.target.value),K==="error"&&(J("idle"),St(""))},"onChange")} />
                <button className="mrf-send" type="submit" aria-label={K==="done"?"Subscribed":"Subscribe"}>
                  <Arrow className="mrf-a1" />
                  <Arrow className="mrf-a2" />
                  <svg className="mrf-spin" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                    <path d="M8 2.2a5.8 5.8 0 1 1-5.6 4.3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <svg className="mrf-check" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                    <path d="M3.5 8.4l3 3 6-6.6" pathLength={1} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <p id={Ml+"-msg"} className="mrf-msg" data-show={ol?"true":"false"} aria-live="polite">{ol}</p>
              </form>:null}
          </div>
          <nav className="mrf-cols" aria-label="Footer">
            {C.map((k,pt)=><div key={k.title+pt} className="mrf-col">
                <h3 className="mrf-r" style={{"--d":1300+pt*90}}>{k.title}</h3>
                <ul>
                  {k.links.map((Ot,vt)=><li key={Ot.label+vt} className="mrf-r" style={{"--d":1380+pt*90+vt*55}}><a className="mrf-link" href={Ot.href||"#"}>{Ot.label}</a></li>)}
                </ul>
              </div>)}
            {Mt.length?<div className="mrf-col">
                {L?<h3 className="mrf-r" style={{"--d":1300+C.length*90}}>{L}</h3>:null}
                <ul className="mrf-social">
                  {Mt.map((k,pt)=><li key={k.icon+pt} className="mrf-r" style={{"--d":1400+C.length*90+pt*60}}>
                      <a className="mrf-icon" href={k.href||"#"} aria-label={k.label||b1[k.icon]}>
                        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">{N1[k.icon]}</svg>
                      </a>
                    </li>)}
                </ul>
              </div>:null}
          </nav>
        </div>
        <div className="mrf-spacer" />
        <div className="mrf-bottom">
          <span className="mrf-rule" aria-hidden="true" />
          <p className="mrf-r" style={{"--d":1700}}>{aa}</p>
          {Wt.length?<ul className="mrf-legal mrf-r" style={{"--d":1800}}>
              {Wt.map((k,pt)=><li key={k.label+pt}><a className="mrf-link" href={k.href||"#"}>{k.label}</a></li>)}
            </ul>:null}
        </div>
      </div>
    </div>
  </footer>}

export function Demo(){return <div className="w-full"><MeadowRiseFooter /></div>}

export function App(){const z=new URL(window.location.href).searchParams.get("theme");return <u1 defaultTheme={z||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </u1>}
