/**
 * Footer column (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: mvp_Subha
 * Source: https://21st.dev/@mvp_Subha/components/footer-column
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: FooterNewsletter, FooterGlow, Footer4Col, DemoOne, App$1
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

const I1=c(S=>S.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),"toKebabCase"),P1=c(S=>S.replace(/^([A-Z])|[\s-_]+(\w)/g,(_,U,v)=>v?v.toUpperCase():U.toLowerCase()),"toCamelCase"),or=c(S=>{const _=P1(S);return _.charAt(0).toUpperCase()+_.slice(1)},"toPascalCase"),dr=c((...S)=>S.filter((_,U,v)=>!!_&&_.trim()!==""&&v.indexOf(_)===U).join(" ").trim(),"mergeClasses"),lh=c(S=>{for(const _ in S)if(_.startsWith("aria-")||_==="role"||_==="title")return!0},"hasA11yProp");

var th={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};

const eh=bt.forwardRef(({color:S="currentColor",size:_=24,strokeWidth:U=2,absoluteStrokeWidth:v,className:Y="",children:Z,iconNode:k,...bl},N)=>bt.createElement("svg",{ref:N,...th,width:_,height:_,stroke:S,strokeWidth:v?Number(U)*24/Number(_):U,className:dr("lucide",Y),...!Z&&!lh(bl)&&{"aria-hidden":"true"},...bl},[...k.map(([A,R])=>bt.createElement(A,R)),...Array.isArray(Z)?Z:[Z]]));

const _t=c((S,_)=>{const U=bt.forwardRef(({className:v,...Y},Z)=>bt.createElement(eh,{ref:Z,iconNode:_,className:dr(`lucide-${I1(or(S))}`,`lucide-${S}`,v),...Y}));return U.displayName=or(S),U},"createLucideIcon");

const ah=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94",key:"hpej1"}],["path",{d:"M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32",key:"1tr44o"}],["path",{d:"M8.56 2.75c4.37 6 6 9.42 8 17.72",key:"kbh691"}]],uh=_t("dribbble",ah);

const nh=[["path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",key:"1jg4f8"}]],ch=_t("facebook",nh);

const fh=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],ih=_t("github",fh);

const sh=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],hr=_t("instagram",sh);

const oh=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],rh=_t("linkedin",oh);

const dh=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],hh=_t("mail",dh);

const mh=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],vh=_t("map-pin",mh);

const yh=[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]],gh=_t("phone",yh);

const bh=[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]],mr=_t("twitter",bh);

const Sh=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],xh=_t("youtube",Sh),ph=[{title:"Solutions",links:["Business Automation","Cloud Services","Analytics","Integrations","Support"]},{title:"Resources",links:["Documentation","Case Studies","Blog","Webinars","Community"]},{title:"Company",links:["About Us","Careers","Contact","Partners","Press"]}],Ah=["Terms of Service","Privacy Policy","Cookie Settings","Accessibility"],Th=[{icon:<hr className="h-5 w-5" />,href:"#"},{icon:<mr className="h-5 w-5" />,href:"#"},{icon:<rh className="h-5 w-5" />,href:"#"},{icon:<xh className="h-5 w-5" />,href:"#"}];

export function FooterNewsletter(){return <footer className="bg-background text-foreground relative w-full pt-20 pb-10">
    <div className="pointer-events-none absolute top-0 left-0 z-0 h-full w-full overflow-hidden">
      <div className="bg-primary absolute top-1/3 left-1/4 h-64 w-64 rounded-full opacity-10 blur-3xl" />
      <div className="bg-primary absolute right-1/4 bottom-1/4 h-80 w-80 rounded-full opacity-10 blur-3xl" />
    </div>
    <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="glass-effect mb-16 rounded-2xl p-8 md:p-12">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-4 text-2xl font-bold md:text-3xl">Stay ahead with Acme Inc.</h3>
            <p className="text-foreground/70 mb-6">
              Join thousands of professionals who trust Acme Inc. for innovative business solutions.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <input type="email" placeholder="Enter your email" className="border-foreground/20 bg-background focus:ring-primary rounded-lg border px-4 py-3 focus:ring-2 focus:outline-none" />
              <button className="bg-primary text-primary-foreground shadow-primary/20 hover:shadow-primary/30 rounded-lg px-6 py-3 font-medium shadow-lg transition">Subscribe Now</button>
            </div>
          </div>
          <div className="hidden justify-end md:flex">
            <div className="relative">
              <div className="bg-primary/20 absolute inset-0 rotate-6 rounded-xl" />
              <img src="https://cdn.21st.dev/assets/mirror/5f/5f8be9b79a1b224be1b30877135401f81a0aed375a10c55593e70b72c0668643.jpg" alt="Acme Inc. team" className="relative w-80 rounded-xl object-cover" />
            </div>
          </div>
        </div>
      </div>
      <div className="mb-16 grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
        <div className="col-span-2 lg:col-span-1">
          <div className="mb-6 flex items-center space-x-2">
            <div className="bg-primary flex h-10 w-10 items-center justify-center rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="text-primary-foreground h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold">Acme Inc.</span>
          </div>
          <p className="text-foreground/60 mb-6">Empowering businesses with reliable, scalable, and innovative solutions.</p>
          <div className="flex space-x-4">
            {Th.map((S,_)=><a key={_} href={S.href} className="glass-effect hover:bg-primary/10 flex h-10 w-10 items-center justify-center rounded-full transition">{S.icon}</a>)}
          </div>
        </div>
        {ph.map(S=><div key={S.title}>
            <h4 className="mb-4 text-lg font-semibold">{S.title}</h4>
            <ul className="space-y-3">
              {S.links.map(_=><li key={_}>
                  <a href="#" className="text-foreground/60 hover:text-foreground transition">{_}</a>
                </li>)}
            </ul>
          </div>)}
      </div>
      <div className="border-foreground/10 flex flex-col items-center justify-between border-t pt-8 md:flex-row">
        <p className="text-foreground/60 mb-4 text-sm md:mb-0">© 2023 Acme Inc. All rights reserved.</p>
        <div className="flex flex-wrap justify-center gap-6">
          {Ah.map(S=><a key={S} href="#" className="text-foreground/60 hover:text-foreground text-sm">{S}</a>)}
        </div>
      </div>
    </div>
  </footer>}

const zh=Object.freeze(Object.defineProperty({__proto__:null,default:Eh},Symbol.toStringTag,{value:"Module"}));

export function FooterGlow(){return <footer className="relative z-10 mt-8 w-full overflow-hidden pt-16 pb-8">
    <style jsx={!0} global={!0}>
      {`
        .glass {
          backdrop-filter: blur(3px) saturate(180%);
          background: radial-gradient(circle, #fff9 0%, #ffdce64d 60%, #f9f2f4 100%);
          border: 1px solid #ff96b41a;
          justify-content: center;
          align-items: center;
          transition: all .3s;
          display: flex;
        }
        .glass:where(.dark, .dark *) {
          display: flex
          backdrop-filter: blur(2px) !important;
          background: radial-gradient(circle, #ffffff1a 0%, #1e00001a 60%, #2a0e0e 100%) !important;
          border: 1px solid #ffffff0d !important;
          border-radius: 16px !important;
          justify-content: center !important;
          align-items: center !important;
        }
      `}
    </style>
    <div className="pointer-events-none absolute top-0 left-1/2 z-0 h-full w-full -translate-x-1/2 select-none">
      <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-rose-600/20 blur-3xl" />
      <div className="absolute right-1/4 -bottom-24 h-80 w-80 rounded-full bg-rose-600/20 blur-3xl" />
    </div>
    <div className="glass relative mx-auto flex max-w-6xl flex-col items-center gap-8 rounded-2xl px-6 py-10 md:flex-row md:items-start md:justify-between md:gap-12">
      <div className="flex flex-col items-center md:items-start">
        <a href="#" className="mb-4 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-rose-700 text-2xl font-extrabold text-white shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" className="h-5 w-5" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </span>
          <span className="bg-gradient-to-br from-rose-200 to-rose-500 bg-clip-text text-xl font-semibold tracking-tight text-transparent">Mvpblocks</span>
        </a>
        <p className="text-foreground mb-6 max-w-xs text-center text-sm md:text-left">
          Mvpblocks provides a set of reusable components and utilities to help you create beautiful and responsive user interfaces quickly and efficiently.
        </p>
        <div className="mt-2 flex gap-3 text-rose-400">
          <a href="#" aria-label="Twitter" className="hover:text-foreground transition">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.633 7.997c.013.176.013.353.013.53 0 5.387-4.099 11.605-11.604 11.605A11.561 11.561 0 010 18.29c.373.044.734.074 1.12.074a8.189 8.189 0 005.065-1.737 4.102 4.102 0 01-3.834-2.85c.25.04.5.065.765.065.37 0 .734-.049 1.08-.147A4.092 4.092 0 01.8 8.582v-.05a4.119 4.119 0 001.853.522A4.099 4.099 0 01.812 5.847c0-.02 0-.042.002-.062a11.653 11.653 0 008.457 4.287A4.62 4.62 0 0122 5.924a8.215 8.215 0 002.018-.559 4.108 4.108 0 01-1.803 2.268 8.233 8.233 0 002.368-.648 8.897 8.897 0 01-2.062 2.112z" />
            </svg>
          </a>
          <a href="#" aria-label="GitHub" className="hover:text-foreground transition">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 .29a12 12 0 00-3.797 23.401c.6.11.82-.26.82-.577v-2.17c-3.338.726-4.042-1.415-4.042-1.415-.546-1.387-1.332-1.756-1.332-1.756-1.09-.744.084-.729.084-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.809 1.306 3.495.999.106-.775.418-1.307.76-1.608-2.665-.301-5.466-1.332-5.466-5.933 0-1.31.469-2.381 1.236-3.222-.123-.303-.535-1.523.117-3.176 0 0 1.007-.322 3.301 1.23a11.502 11.502 0 016.002 0c2.292-1.552 3.297-1.23 3.297-1.23.654 1.653.242 2.873.119 3.176.77.841 1.235 1.912 1.235 3.222 0 4.61-2.805 5.629-5.476 5.925.429.369.813 1.096.813 2.211v3.285c0 .32.217.694.825.576A12 12 0 0012 .29" />
            </svg>
          </a>
          <a href="#" aria-label="LinkedIn" className="hover:text-foreground transition">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5v-14a5 5 0 00-5-5zm-11 19h-3v-9h3zm-1.5-10.268a1.752 1.752 0 110-3.505 1.752 1.752 0 010 3.505zm15.5 10.268h-3v-4.5c0-1.07-.02-2.450-1.492-2.450-1.495 0-1.725 1.166-1.725 2.372v4.578h-3v-9h2.88v1.23h.04a3.157 3.157 0 012.847-1.568c3.042 0 3.605 2.003 3.605 4.612v4.726z" />
            </svg>
          </a>
        </div>
      </div>
      <nav className="flex w-full flex-col gap-9 text-center md:w-auto md:flex-row md:justify-end md:text-left">
        <div>
          <div className="mb-3 text-xs font-semibold tracking-widest text-rose-400 uppercase">Product</div>
          <ul className="space-y-2">
            <li><a href="#" className="text-foreground/70">Features</a></li>
            <li><a href="#" className="text-foreground/70">Pricing</a></li>
            <li><a href="#" className="text-foreground/70">Integrations</a></li>
            <li><a href="#" className="text-foreground/70">Updates</a></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-xs font-semibold tracking-widest text-rose-400 uppercase">Company</div>
          <ul className="space-y-2">
            <li><a href="#" className="text-foreground/70">About</a></li>
            <li><a href="#" className="text-foreground/70">Careers</a></li>
            <li><a href="#" className="text-foreground/70">Blog</a></li>
            <li><a href="#" className="text-foreground/70">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-xs font-semibold tracking-widest text-rose-400 uppercase">Resources</div>
          <ul className="space-y-2">
            <li><a href="#" className="text-foreground/70">Docs</a></li>
            <li><a href="#" className="text-foreground/70">Community</a></li>
            <li><a href="#" className="text-foreground/70">Support</a></li>
            <li><a href="#" className="text-foreground/70">Security</a></li>
          </ul>
        </div>
      </nav>
    </div>
    <div className="text-foreground relative z-10 mt-10 text-center text-xs"><span>© 2025 Mvpblocks. All rights reserved.</span></div>
  </footer>}

const Nh=Object.freeze(Object.defineProperty({__proto__:null,default:_h},Symbol.toStringTag,{value:"Module"})),Mh=c(({href:S,children:_,...U})=><a href={S} {...U}>{_}</a>,"Link"),hl={facebookLink:"https://facebook.com/mvpblocks",instaLink:"https://instagram.com/mvpblocks",twitterLink:"https://twitter.com/mvpblocks",githubLink:"https://github.com/mvpblocks",dribbbleLink:"https://dribbble.com/mvpblocks",services:{webdev:"/web-development",webdesign:"/web-design",marketing:"/marketing",googleads:"/google-ads"},about:{history:"/company-history",team:"/meet-the-team",handbook:"/employee-handbook",careers:"/careers"},help:{faqs:"/faqs",support:"/support",livechat:"/live-chat"},contact:{email:"hello@mvpblocks.com",phone:"+91 8637373116",address:"Kolkata, West Bengal, India"},company:{name:"Mvpblocks",description:"Building beautiful and functional web experiences with modern technologies. We help startups and businesses create their digital presence.",logo:"/logo.webp"}},Oh=[{icon:ch,label:"Facebook",href:hl.facebookLink},{icon:hr,label:"Instagram",href:hl.instaLink},{icon:mr,label:"Twitter",href:hl.twitterLink},{icon:ih,label:"GitHub",href:hl.githubLink},{icon:uh,label:"Dribbble",href:hl.dribbbleLink}],Dh=[{text:"Company History",href:hl.about.history},{text:"Meet the Team",href:hl.about.team},{text:"Employee Handbook",href:hl.about.handbook},{text:"Careers",href:hl.about.careers}],jh=[{text:"Web Development",href:hl.services.webdev},{text:"Web Design",href:hl.services.webdesign},{text:"Marketing",href:hl.services.marketing},{text:"Google Ads",href:hl.services.googleads}],Uh=[{text:"FAQs",href:hl.help.faqs},{text:"Support",href:hl.help.support},{text:"Live Chat",href:hl.help.livechat,hasIndicator:!0}],Rh=[{icon:hh,text:hl.contact.email},{icon:gh,text:hl.contact.phone},{icon:vh,text:hl.contact.address,isAddress:!0}];

export function Footer4Col(){return <footer className="bg-secondary dark:bg-secondary/20 mt-16 w-full place-self-end rounded-t-xl">
    <div className="mx-auto max-w-screen-xl px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-24">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div>
          <div className="text-primary flex justify-center gap-2 sm:justify-start">
            <img src={hl.company.logo} alt="logo" className="h-8 w-8 rounded-full" />
            <span className="text-2xl font-semibold">{hl.company.name}</span>
          </div>
          <p className="text-foreground/50 mt-6 max-w-md text-center leading-relaxed sm:max-w-xs sm:text-left">{hl.company.description}</p>
          <ul className="mt-8 flex justify-center gap-6 sm:justify-start md:gap-8">
            {Oh.map(({icon:S,label:_,href:U})=><li key={_}>
                <Mh href={U} className="text-primary hover:text-primary/80 transition">
                  <span className="sr-only">{_}</span>
                  <checkDCE className="size-6" />
                </Mh>
              </li>)}
          </ul>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 lg:col-span-2">
          <div className="text-center sm:text-left">
            <p className="text-lg font-medium">About Us</p>
            <ul className="mt-8 space-y-4 text-sm">
              {Dh.map(({text:S,href:_})=><li key={S}><a className="text-secondary-foreground/70 transition" href={_}>{S}</a></li>)}
            </ul>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-lg font-medium">Our Services</p>
            <ul className="mt-8 space-y-4 text-sm">
              {jh.map(({text:S,href:_})=><li key={S}><a className="text-secondary-foreground/70 transition" href={_}>{S}</a></li>)}
            </ul>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-lg font-medium">Helpful Links</p>
            <ul className="mt-8 space-y-4 text-sm">
              {Uh.map(({text:S,href:_,hasIndicator:U})=><li key={S}>
                  <a href={_} className={`${U?"group flex justify-center gap-1.5 sm:justify-start":"text-secondary-foreground/70 transition"}`}>
                    <span className="text-secondary-foreground/70 transition">{S}</span>
                    {U&&<span className="relative flex size-2">
                        <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
                        <span className="bg-primary relative inline-flex size-2 rounded-full" />
                      </span>}
                  </a>
                </li>)}
            </ul>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-lg font-medium">Contact Us</p>
            <ul className="mt-8 space-y-4 text-sm">
              {Rh.map(({icon:S,text:_,isAddress:U})=><li key={_}>
                  <a className="flex items-center justify-center gap-1.5 sm:justify-start" href="#">
                    <checkDCE className="text-primary size-5 shrink-0 shadow-sm" />
                    {U?<address className="text-secondary-foreground/70 -mt-0.5 flex-1 not-italic transition">{_}</address>:<span className="text-secondary-foreground/70 flex-1 transition">{_}</span>}
                  </a>
                </li>)}
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t pt-6">
        <div className="text-center sm:flex sm:justify-between sm:text-left">
          <p className="text-sm"><span className="block sm:inline">All rights reserved.</span></p>
          <p className="text-secondary-foreground/70 mt-4 text-sm transition sm:order-first sm:mt-0">
            © 2025 
            {hl.company.name}
          </p>
        </div>
      </div>
    </div>
  </footer>}

export function DemoOne(){return <Footer4Col />}

const Bh=Object.freeze(Object.defineProperty({__proto__:null,default:qh},Symbol.toStringTag,{value:"Module"})),Yh=Object.assign({"./demos/Footer with Newsletter.tsx":zh,"./demos/Glowing Footer.tsx":Nh,"./demos/default.tsx":Bh}),Ch=Object.entries(Yh).reduce((S,[_,U])=>{const{default:v}=U,Y=_.split("/").pop()||"";return v!==void 0&&(S[Y]=v),S},{}),ni=c(S=>typeof S=="function","isReactComponentCandidate"),Gh=c((S,_)=>{const U=S.displayName||S.name||_,v=/^[A-Z]/.test(U)||U.toLowerCase().includes("demo");return{name:U,isValid:v&&ni(S)}},"getComponentNameAndValidate");

export function App$1(){const S=[],_=new Set,[U,v]=bt.useState(void 0),Y=c((N,A)=>{if(!N||_.has(N))return;const{name:R,isValid:ll}=Gh(N,A);ll&&ni(N)&&(S.push({key:`${A}_${R.replace(/\s+/g,"_")}`,label:A,Component:N}),_.add(N))},"addDemo");bt.useEffect(()=>{S.length>0&&!U&&v(S[0])},[S,U]);const Z=c(N=>{const A=N.target.value,R=S.find(ll=>ll.key===A);v(R)},"handleDemoChange"),{default:k,...bl}=Ch;return k!==void 0&&(ni(k)?Y(k,"default"):Array.isArray(k)?k.forEach((N,A)=>{Y(N,`default_array_${A}`)}):typeof k=="object"&&k!==null&&Object.entries(k).forEach(([N,A])=>{Y(A,`default_object_${N}`)})),Object.entries(bl).forEach(([N,A])=>{Y(A,N)}),<>
    {S.length>0&&<div className="fixed top-4 left-4 z-10">
        <select value={U==null?void 0:U.key} onChange={Z} className="appearance-none h-8 max-w-[200px] text-sm leading-tight rounded-lg pl-3 pr-7 py-0 border bg-background focus:outline-none focus:ring-0">{S.map(({key:N,label:A})=><option key={N} value={N}>{A}</option>)}</select>
        <div className="absolute top-1/2 transform -translate-y-1/2 right-2 pointer-events-none">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path d="M5.516 7.548c.436-.446 1.043-.48 1.576 0L10 10.405l2.908-2.857c.533-.48 1.14-.446 1.576 0 .436.445.408 1.197 0 1.615l-3.734 3.705c-.533.534-1.39.534-1.923 0l-3.734-3.705c-.408-.418-.436-1.17 0-1.615z" />
          </svg>
        </div>
      </div>}
    <div className="w-screen min-h-screen flex justify-center items-center">
      {S.length===0?<div>Add exports in demo.tsx to preview</div>:U&&<noop.Component key={U.key} />}
    </div>
  </>}

export function App(){const _=new URL(window.location.href).searchParams.get("theme");return <F1 defaultTheme={_||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </F1>}
