/**
 * Shader Animation (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: designali-in
 * Source: https://21st.dev/@designali-in/components/shader-animation
 * Detected Dependencies: react, react-dom, three, next-themes
 * Discovered Symbols: ShaderAnimation, DemoOne
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

let Fd=Hp;

export function ShaderAnimation(){const o=Mr.useRef(null),e=Mr.useRef(null);return Mr.useEffect(()=>{if(!o.current)return;const i=o.current,r=`
      void main() {
        gl_Position = vec4( position, 1.0 );
      }
    `,l=`
      #define TWO_PI 6.2831853072
      #define PI 3.14159265359

      precision highp float;
      uniform vec2 resolution;
      uniform float time;

      void main(void) {
        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
        float t = time*0.05;
        float lineWidth = 0.002;

        vec3 color = vec3(0.0);
        for(int j = 0; j < 3; j++){
          for(int i=0; i < 5; i++){
            color[j] += lineWidth*float(i*i) / abs(fract(t - 0.01*float(j)+float(i)*0.01)*5.0 - length(uv) + mod(uv.x+uv.y, 0.2));
          }
        }
        
        gl_FragColor = vec4(color[0],color[1],color[2],1.0);
      }
    `,f=new Vo;f.position.z=1;const d=new bd,p=new ko(2,2),g={time:{type:"f",value:1},resolution:{type:"v2",value:new Le}},m=new _i({uniforms:g,vertexShader:r,fragmentShader:l}),_=new ai(p,m);d.add(_);const S=new Fd({antialias:!0});S.setPixelRatio(window.devicePixelRatio),i.appendChild(S.domElement);const M=u(()=>{const R=i.clientWidth,w=i.clientHeight;S.setSize(R,w),g.resolution.value.x=S.domElement.width,g.resolution.value.y=S.domElement.height},"onWindowResize");M(),window.addEventListener("resize",M,!1);const E=u(()=>{const R=requestAnimationFrame(E);g.time.value+=.05,S.render(d,f),e.current&&(e.current.animationId=R)},"animate");return e.current={camera:f,scene:d,renderer:S,uniforms:g,animationId:0},E(),()=>{window.removeEventListener("resize",M),e.current&&(cancelAnimationFrame(e.current.animationId),i&&e.current.renderer.domElement&&i.removeChild(e.current.renderer.domElement),e.current.renderer.dispose(),p.dispose(),m.dispose())}},[]),<div ref={o} className="w-full h-screen" style={{background:"#000",overflow:"hidden"}} />}

export function DemoOne(){return <div className="relative flex h-[650px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border bg-blue-700">
    <ShaderAnimation />
    <span className="absolute pointer-events-none z-10 text-center text-7xl leading-none font-semibold tracking-tighter whitespace-pre-wrap text-white">Shader Animation</span>
  </div>}

export function App(){const e=new URL(window.location.href).searchParams.get("theme");return <tM defaultTheme={e||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </tM>}
