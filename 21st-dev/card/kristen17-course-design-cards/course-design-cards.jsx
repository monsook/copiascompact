/**
 * Course Design Cards (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: kristen17
 * Source: https://21st.dev/@kristen17/components/course-design-cards
 * Detected Dependencies: react, react-dom, next-themes
 * Discovered Symbols: App$1
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function App$1(){return <div className="w-screen min-h-screen flex justify-center items-center"><Wy /></div>}

const Ky=f(()=><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
    <path fillRule="evenodd" d="M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0" clipRule="evenodd" />
  </svg>,"EllipsisIcon"),Jy=f(()=><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
    <path fillRule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
  </svg>,"AddIcon"),wy=f(({data:O})=>{const{colorClass:w,date:F,title:g,description:G,progressPercent:K,progressValue:cl,imgSrc1:El,imgAlt1:N,imgSrc2:A,imgAlt2:p,countdownText:el}=O;return <div className={`card ${w}`}>
    <div className="card-header">
      <div className="date">{F}</div>
      <Ky />
    </div>
    <div className="card-body">
      <h3>{g}</h3>
      <p>{G}</p>
      <div className="progress">
        <span>Progress</span>
        <div className="progress-bar" />
        <span>{cl}</span>
      </div>
    </div>
    <div className="card-footer">
      <ul>
        {El&&<li><img src={El} alt={N||"user avatar"} /></li>}
        {A&&<li><img src={A} alt={p||"user avatar"} /></li>}
        <li><a href="#" className="btn-add"><Jy /></a></li>
      </ul>
      <a href="#" className="btn-countdown">{el}</a>
    </div>
  </div>},"Card"),Wy=f(()=>{const O=[{id:1,colorClass:"green",date:"Feb 2, 2021",title:"web designing",description:"Prototyping",progressPercent:"90%",progressValue:"90%",imgSrc1:"https://cdn.21st.dev/assets/mirror/7f/7fd6c9c03ca80e37fe8b9d2c0a7bbcb0cfc0efb7ddfee804eae550721823b005.jpg",imgAlt1:"User 1",imgSrc2:"https://cdn.21st.dev/assets/mirror/fa/fa7717cc596a4e9f046857063a32bf2b02e92641715dee729e2193845a3c96c3.jpg",imgAlt2:"User 2",countdownText:"2 days left"},{id:2,colorClass:"orange",date:"Feb 05, 2021",title:"mobile app",description:"Shopping",progressPercent:"30%",progressValue:"30%",imgSrc1:"https://cdn.21st.dev/assets/mirror/59/5911e3cc75c7ccb3d3aa8e030ddc10a7b1a1532d82cab7be99c3bbd83ded4abb.jpg",imgAlt1:"User 3",imgSrc2:"https://cdn.21st.dev/assets/mirror/f3/f30731edbee626b0eb8d9947a19135e4e3a40fe631d389dd56394eeb3a91aca1.jpg",imgAlt2:"User 4",countdownText:"3 weeks left"},{id:3,colorClass:"red",date:"March 03, 2021",title:"dashboard",description:"Medical",progressPercent:"50%",progressValue:"50%",imgSrc1:"https://cdn.21st.dev/assets/mirror/6c/6c74ebf6a7ebba867538b0cd8825a794ea694b8139da9956cba027e7f5207434.jpg",imgAlt1:"User 5",imgSrc2:"https://cdn.21st.dev/assets/mirror/10/1015230f2eaf20e3d9619739b198b48c285fef16f1f0af2a55c576bd61a56673.jpg",imgAlt2:"User 6",countdownText:"3 weeks left"},{id:4,colorClass:"blue",date:"March 08, 2021",title:"web designing",description:"Wireframing",progressPercent:"20%",progressValue:"20%",imgSrc1:"https://cdn.21st.dev/assets/mirror/fe/febd67023dbd4cf096b58a7280ae6ab72e1ac7a65af8703804d2e3456821c423.jpg",imgAlt1:"Erik Longman",imgSrc2:"https://cdn.21st.dev/assets/mirror/fe/fe20984132fd0a93863e766e8e7374e03b971cd8eb621d44772edb75aec35c0f.jpg",imgAlt2:"Jane Doe",countdownText:"3 weeks left"}];return <section>{O.map(w=><wy key={w.id} data={w} />)}</section>},"DefaultDemo");

function $y(){const w=new URL(window.location.href).searchParams.get("theme");return <Vy defaultTheme={w||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </Vy>}
