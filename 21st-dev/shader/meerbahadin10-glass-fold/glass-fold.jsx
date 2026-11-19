/**
 * Glass Fold (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: meerbahadin10
 * Source: https://21st.dev/@meerbahadin10/components/glass-fold
 * Detected Dependencies: react, react-dom, three, next-themes
 * Discovered Symbols: sanitize, asValues, decodeHash, App$1, hexToVec3, compile, GlassFold, GlassFoldDemo
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function sanitize(z,H){if(z===null)return null;const j=typeof z;if(j==="boolean")return z;if(j==="number")return Number.isFinite(z)?z:void 0;if(j==="string")return z.slice(0,t1);if(H>=Ir)return;if(Array.isArray(z)){const Y=[];for(const K of z.slice(0,l1)){const vl=ei(K,H+1);vl!==void 0&&Y.push(vl)}return Y}if(j!=="object")return;const r={};let q=0;for(const Y of Object.keys(z)){if(q>=Pr)break;if(!u1.test(Y)||a1.indexOf(Y)!==-1)continue;const K=ei(z[Y],H+1);K!==void 0&&(r[Y]=K,q+=1)}return r}

export function asValues(z){const H=ei(z,0);return!H||typeof H!="object"||Array.isArray(H)?null:H}

export function decodeHash(){try{const z=window.location.hash.replace(/^#/,""),H=/(?:^|&)c=([^&]*)/.exec(z);if(!H||!H[1])return{};let j=decodeURIComponent(H[1]).replace(/-/g,"+").replace(/_/g,"/");for(;j.length%4!==0;)j+="=";const r=atob(j),q=new Uint8Array(r.length);for(let Y=0;Y<r.length;Y+=1)q[Y]=r.charCodeAt(Y);return dv(JSON.parse(new TextDecoder().decode(q)))||{}}catch{return{}}}

const e1=o1;

export function App$1(){const[z,H]=Dt.useState(sv),[j,r]=Dt.useState(0);return Dt.useEffect(()=>{const q=f(vl=>{const U=vl.data;if(!(!U||typeof U!="object")){if(U.type==="21st-controls:set"){const T=dv(U.values);T&&H(T),typeof U.remountToken=="number"&&Number.isFinite(U.remountToken)&&r(U.remountToken);return}U.type==="21st-controls:reset"&&(H({}),r(T=>T+1))}},"onMessage"),Y=f(()=>H(sv()),"onHashChange");window.addEventListener("message",q),window.addEventListener("hashchange",Y);let K;try{K=new ResizeObserver(()=>{window.dispatchEvent(new Event("resize"))}),K.observe(document.documentElement)}catch{}try{parent.postMessage({type:"21st-controls:ready",version:kr,tag:Fr},"*")}catch{}return()=>{window.removeEventListener("message",q),window.removeEventListener("hashchange",Y),K==null||K.disconnect()}},[]),<div className="w-screen min-h-screen flex justify-center items-center"><e1 key={j} {...z} /></div>}

const f1=`
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`,c1=`
  precision highp float;

  uniform float u_time;
  uniform vec3 u_color1;
  uniform vec3 u_color2;
  uniform vec3 u_color3;
  uniform float u_scale;
  uniform float u_noise;
  uniform vec2 u_resolution;
  varying vec2 vUv;

  float grain(vec2 st) {
    return fract(sin(dot(st, vec2(12.9898, 78.233))) * 43758.5453);
  }

  // centered coordinates, y in [-0.5, 0.5], x stretched by the aspect ratio
  vec2 centered(vec2 uv) {
    vec2 p = uv - 0.5;
    p.x *= u_resolution.x / max(u_resolution.y, 1.0);
    return p;
  }

  mat2 rot(float a) {
    float s = sin(a);
    float c = cos(a);
    return mat2(c, -s, s, c);
  }

  // panes of glass folded over each other. Each pane has one creased edge
  // that catches the light and thins out to nothing behind it; panes screen
  // over one another, so overlaps get brighter instead of darker.
  vec3 shade(vec2 uv, float time) {
    vec2 q = rot(0.6) * centered(uv) * 2.0 * u_scale;
    float t = time * 0.6;
    float pixel = 2.0 * u_scale / max(u_resolution.y, 1.0);

    vec3 color = mix(u_color2, u_color2 * 0.45, clamp(length(centered(uv)) * 1.3, 0.0, 1.0));

    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      float bend = mod(fi, 2.0) * 2.0 - 1.0;

      float crease = (fi - 2.5) * 0.4
                   + 0.26 * sin(q.x * (1.05 + 0.12 * fi) + fi * 1.9 + t * (0.25 + 0.05 * fi))
                   + 0.1 * bend * q.x * q.x;
      float s = q.y - crease;
      float pane = smoothstep(-pixel, pixel, s);
      float back = max(s, 0.0);

      // thick near the crease, clear further in
      float body = exp(-back * 1.7);
      float fresnel = exp(-back * 8.0);
      // the lit edge, and a fainter line just inside it for the glass's thickness
      float rim = exp(-back * 80.0);
      float inner = exp(-pow((back - 0.045) / 0.014, 2.0));
      float bloom = exp(-abs(s) * 20.0);

      vec3 tint = mix(u_color1, u_color3, clamp(fresnel * 0.6 + 0.08 + 0.14 * sin(fi * 2.1 + q.x * 0.8 + t * 0.2), 0.0, 1.0));
      vec3 light = tint * pane * (body * 0.42 + fresnel * 0.4)
                 + u_color3 * (pane * (rim * 0.6 + inner * 0.12) + bloom * 0.1);

      // screen blend
      color += light * (1.0 - color);
    }

    return clamp(color, 0.0, 1.0);
  }

  void main() {
    vec3 color = shade(vUv, u_time);
    if (u_noise > 0.001) {
      float g = grain(vUv * 200.0 + u_time * 0.1);
      color *= 1.0 - u_noise * 0.4 + u_noise * g * 0.4;
    }
    gl_FragColor = vec4(color, 1.0);
  }
`;

export function hexToVec3(z){const H=z.replace("#",""),j=H.length===3?H.split("").map(q=>q+q).join(""):H,r=parseInt(j,16);return[(r>>16&255)/255,(r>>8&255)/255,(r&255)/255]}

export function compile(z,H,j){const r=z.createShader(H);return z.shaderSource(r,j),z.compileShader(r),r}

export function GlassFold({color1:z="#1e3cc8",color2:H="#06081e",color3:j="#96d7ff",speed:r=.5,scale:q=1,noise:Y=.12,className:K}){const vl=Dt.useRef(null),U=Dt.useRef({color1:z,color2:H,color3:j,speed:r,scale:q,noise:Y});return U.current={color1:z,color2:H,color3:j,speed:r,scale:q,noise:Y},Dt.useEffect(()=>{const T=vl.current;if(!T)return;const O=T.getContext("webgl",{antialias:!1,alpha:!1});if(!O)return;const k=O.createProgram();O.attachShader(k,ov(O,O.VERTEX_SHADER,f1)),O.attachShader(k,ov(O,O.FRAGMENT_SHADER,c1)),O.linkProgram(k),O.useProgram(k);const ll=O.createBuffer();O.bindBuffer(O.ARRAY_BUFFER,ll),O.bufferData(O.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),O.STATIC_DRAW);const Ml=O.getAttribLocation(k,"position");O.enableVertexAttribArray(Ml),O.vertexAttribPointer(Ml,2,O.FLOAT,!1,0,0);const dl=f(rl=>O.getUniformLocation(k,rl),"uniform"),_l={time:dl("u_time"),color1:dl("u_color1"),color2:dl("u_color2"),color3:dl("u_color3"),scale:dl("u_scale"),noise:dl("u_noise"),resolution:dl("u_resolution")},Yl=f(()=>{const rl=Math.min(window.devicePixelRatio||1,2),gl=Math.max(1,Math.round(T.clientWidth*rl)),Tt=Math.max(1,Math.round(T.clientHeight*rl));(T.width!==gl||T.height!==Tt)&&(T.width=gl,T.height=Tt),O.viewport(0,0,gl,Tt)},"resize");let bt=0,kl=null,Tl=0;const Ll=f(rl=>{const gl=U.current;kl!==null&&(bt+=Math.min((rl-kl)/1e3,.1)*gl.speed),kl=rl,Yl(),O.uniform1f(_l.time,bt),O.uniform3fv(_l.color1,ai(gl.color1)),O.uniform3fv(_l.color2,ai(gl.color2)),O.uniform3fv(_l.color3,ai(gl.color3)),O.uniform1f(_l.scale,gl.scale),O.uniform1f(_l.noise,gl.noise),O.uniform2f(_l.resolution,T.width,T.height),O.drawArrays(O.TRIANGLES,0,6)},"draw"),W=window.matchMedia("(prefers-reduced-motion: reduce)").matches,xl=f(rl=>{Ll(rl),W||(Tl=requestAnimationFrame(xl))},"loop");Tl=requestAnimationFrame(xl);const Bl=new ResizeObserver(()=>{W&&Ll(performance.now())});return Bl.observe(T),()=>{cancelAnimationFrame(Tl),Bl.disconnect(),O.deleteBuffer(ll),O.deleteProgram(k)}},[]),<canvas ref={vl} aria-hidden="true" className={K} style={{display:"block",width:"100%",height:"100%"}} />}

const s1={color1:"#1e3cc8",color2:"#06081e",color3:"#96d7ff",speed:.5,scale:1,noise:.12};

export function GlassFoldDemo(z){const H={...s1,...z};return <div className="relative h-screen w-full overflow-hidden bg-black">
    <GlassFold {...H} className="absolute inset-0" />
    <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-6 p-10 text-white">
      <div>
        <h1 className="text-4xl font-medium tracking-tight">Glass fold</h1>
        <p className="mt-2 max-w-sm text-sm text-white/60">One of twenty WebGL shaders from GradFlow. Three colors, no dependencies.</p>
      </div>
      <a href="https://gradflow.meerbahadin.dev" target="_blank" rel="noreferrer" className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-md transition-colors hover:bg-white/20">gradflow.meerbahadin.dev ↗</a>
    </div>
  </div>}

export function App(){const H=new URL(window.location.href).searchParams.get("theme");return <$r defaultTheme={H||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </$r>}
