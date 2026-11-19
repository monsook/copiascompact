/**
 * Phosphor 30 (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: xordev
 * Source: https://21st.dev/@xordev/components/phosphor-30
 * Detected Dependencies: react, react-dom, next-themes
 * Discovered Symbols: App$1, safeCompile, safeLink, drawError, ShaderCanvas, Component, DemoOne
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function App$1(){return <div className="w-screen min-h-screen flex justify-center items-center"><DemoOne /></div>}

const Wr=`#version 300 es
precision highp float;

out vec4 fragColor;
in vec2 v_uv;

uniform vec3  iResolution;   // (width, height, dpr)
uniform float iTime;         // seconds
uniform int   iFrame;        // frame counter
uniform vec4  iMouse;        // (x, y, L, R)

void mainImage(out vec4 fragColor, in vec2 fragCoord)
{
    vec2  r  = iResolution.xy;
    float t  = iTime;
    vec3  FC = vec3(fragCoord, t);
    vec4  o  = vec4(0.0);

    // ====== твой шейдер (1-в-1) ======
    float s = 0.0;
    for (float i = 0.0, z = 0.0, d = 0.0; i++ < 8e1; o += (cos(s + vec4(0.0, 1.0, 8.0, 0.0)) + 1.0) / d)
    {
        vec3 p = z * normalize(FC.rgb * 2.0 - r.xyy);
        vec3 a = normalize(cos(vec3(5.0, 0.0, 1.0) + t - d * 4.0));
        p.z += 5.0;

        a = a * dot(a, p) - cross(a, p);
        for (d = 1.0; d++ < 9.0; )
            a -= sin(a * d + t).zxy / d;

        z += d = 0.1 * abs(length(p) - 3.0) + 0.07 * abs(cos(s = a.y));
    }
    o = tanh(o / 5e3);

    fragColor = vec4(o.rgb, 1.0);
}

void main(){
  mainImage(fragColor, gl_FragCoord.xy);
}
`,$r=`#version 300 es
precision highp float;
layout(location=0) in vec2 a_pos;
out vec2 v_uv;
void main(){
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

export function safeCompile(O,w,W){const r=O.createShader(w);O.shaderSource(r,W),O.compileShader(r);const X=O.getShaderParameter(r,O.COMPILE_STATUS),Q=O.getShaderInfoLog(r)||"";return{shader:X?r:null,log:Q}}

export function safeLink(O,w,W){const r=O.createProgram();O.attachShader(r,w),O.attachShader(r,W),O.linkProgram(r);const X=O.getProgramParameter(r,O.LINK_STATUS),Q=O.getProgramInfoLog(r)||"";return{program:X?r:null,log:Q}}

export function drawError(O,w){console.error(w),O.bindFramebuffer(O.FRAMEBUFFER,null),O.clearColor(.2,0,0,1),O.clear(O.COLOR_BUFFER_BIT)}

export function ShaderCanvas({fragSource:O,pixelRatio:w}){const W=Ut.useRef(null),r=Ut.useRef(null),X=Ut.useRef(0),Q=Ut.useRef(0),I=Ut.useRef({x:0,y:0,l:0,r:0});return Ut.useEffect(()=>{const j=W.current,_=j.getContext("webgl2",{premultipliedAlpha:!1});if(!_)return;let z=!1,H=null,P=null,$=null,hl=null,Sl=!1,Cl=!1,Ml=!1;const At=f(b=>{const D=j.getBoundingClientRect(),M=b.clientX-D.left,N=b.clientY-D.top;I.current.x=Math.max(0,Math.min(M,D.width)),I.current.y=Math.max(0,Math.min(D.height-N,D.height))},"onMove"),ft=f(b=>{b.button===0&&(I.current.l=1),b.button===2&&(I.current.r=1)},"onDown"),Al=f(b=>{b.button===0&&(I.current.l=0),b.button===2&&(I.current.r=0)},"onUp"),Zl=f(b=>b.preventDefault(),"onCtxMenu"),k=f(b=>{b.preventDefault(),r.current&&cancelAnimationFrame(r.current),r.current=null},"onContextLost"),Yl=f(()=>{Ll(),X.current=performance.now(),Q.current=0,r.current||(r.current=requestAnimationFrame(ll))},"onContextRestored"),Bl=f(()=>{const b=window.devicePixelRatio||1;return Math.max(1,Math.min(2,w??b))},"getDpr");function xl(){if(Sl=!1,z||!_)return;const b=Bl(),D=Math.max(1,j.clientWidth|0),M=Math.max(1,j.clientHeight|0),N=Math.max(1,Math.floor(D*b)),L=Math.max(1,Math.floor(M*b));(j.width!==N||j.height!==L)&&(j.width=N,j.height=L,_.viewport(0,0,N,L))}f(xl,"applySize");function Ll(){Sl||(Sl=!0,requestAnimationFrame(xl))}if(f(Ll,"scheduleSize"),H=_.createVertexArray(),P=_.createBuffer(),!H||!P)return be(_,"Failed to create VAO/VBO"),o;_.bindVertexArray(H),_.bindBuffer(_.ARRAY_BUFFER,P),_.bufferData(_.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),_.STATIC_DRAW),_.enableVertexAttribArray(0),_.vertexAttribPointer(0,2,_.FLOAT,!1,0,0);const{shader:mt,log:gt}=iv(_,_.VERTEX_SHADER,$r);if(!mt)return be(_,`Vertex compile error:
${gt}`),o;const{shader:bl,log:Ht}=iv(_,_.FRAGMENT_SHADER,O);if(!bl)return be(_,`Fragment compile error:
${Ht}`),_.deleteShader(mt),o;const St=kr(_,mt,bl);if(_.deleteShader(mt),_.deleteShader(bl),!St.program)return be(_,`Program link error:
${St.log}`),o;$=St.program;const zl=_.getUniformLocation($,"iResolution"),S=_.getUniformLocation($,"iTime"),R=_.getUniformLocation($,"iFrame"),q=_.getUniformLocation($,"iMouse");hl=new ResizeObserver(Ll),hl.observe(j),Ll(),j.addEventListener("mousemove",At),j.addEventListener("mousedown",ft),j.addEventListener("mouseup",Al),j.addEventListener("contextmenu",Zl),Cl=!0,j.addEventListener("webglcontextlost",k),j.addEventListener("webglcontextrestored",Yl),Ml=!0,X.current=performance.now(),Q.current=0;function ll(b){if(z)return;if(_.isContextLost()){r.current=requestAnimationFrame(ll);return}const D=(b-X.current)/1e3;Q.current+=1;try{Sl&&xl(),_.useProgram($);const M=Bl(),N=j.width,L=j.height;if(zl&&_.uniform3f(zl,N,L,M),S&&_.uniform1f(S,D),R&&_.uniform1i(R,Q.current),q){const x=I.current;_.uniform4f(q,x.x*M,x.y*M,x.l,x.r)}_.bindVertexArray(H),_.drawArrays(_.TRIANGLES,0,3)}catch(M){be(_,(M==null?void 0:M.message)??String(M))}r.current=requestAnimationFrame(ll)}f(ll,"tick"),r.current=requestAnimationFrame(ll);function o(){if(z=!0,r.current&&(cancelAnimationFrame(r.current),r.current=null),Cl&&(j.removeEventListener("mousemove",At),j.removeEventListener("mousedown",ft),j.removeEventListener("mouseup",Al),j.removeEventListener("contextmenu",Zl),Cl=!1),Ml&&(j.removeEventListener("webglcontextlost",k),j.removeEventListener("webglcontextrestored",Yl),Ml=!1),hl){try{hl.disconnect()}catch{}hl=null}if(_){if(P){try{_.deleteBuffer(P)}catch{}P=null}if(H){try{_.deleteVertexArray(H)}catch{}H=null}if($){try{_.deleteProgram($)}catch{}$=null}}}return f(o,"cleanup"),o},[O,w]),<div style={{position:"absolute",inset:0}}><canvas ref={W} style={{width:"100%",height:"100%",display:"block"}} /></div>}

export function Component(){return <div style={{position:"fixed",inset:0,width:"100vw",height:"100dvh",background:"black",overflow:"hidden"}}><ShaderCanvas fragSource={Wr} /></div>}

export function DemoOne(){return <Component />}

export function App(){const w=new URL(window.location.href).searchParams.get("theme");return <Jr defaultTheme={w||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </Jr>}
