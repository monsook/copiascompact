/**
 * Truncating Navbar (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: maxim.bort.devel
 * Source: https://21st.dev/@maxim.bort.devel/components/truncating-navbar
 * Detected Dependencies: react, react-dom, next-themes
 * Discovered Symbols: _objectWithoutProperties, _objectWithoutPropertiesLoose, _extends, ownKeys, _objectSpread, _defineProperty, _toPropertyKey, _toPrimitive, Tree2Element, GenIcon, IconBase, FaBars, FaCompressArrowsAlt, FaSearch, FaTerminal
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

var gr={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},dr=ga.createContext&&ga.createContext(gr),tv=["attr","size","title"];

export function _objectWithoutProperties(b,x){if(b==null)return{};var O=uv(b,x),d,j;if(Object.getOwnPropertySymbols){var Z=Object.getOwnPropertySymbols(b);for(j=0;j<Z.length;j++)d=Z[j],!(x.indexOf(d)>=0)&&Object.prototype.propertyIsEnumerable.call(b,d)&&(O[d]=b[d])}return O}

export function _objectWithoutPropertiesLoose(b,x){if(b==null)return{};var O={};for(var d in b)if(Object.prototype.hasOwnProperty.call(b,d)){if(x.indexOf(d)>=0)continue;O[d]=b[d]}return O}

export function _extends(){return Yn=Object.assign?Object.assign.bind():function(b){for(var x=1;x<arguments.length;x++){var O=arguments[x];for(var d in O)Object.prototype.hasOwnProperty.call(O,d)&&(b[d]=O[d])}return b},Yn.apply(this,arguments)}

export function ownKeys(b,x){var O=Object.keys(b);if(Object.getOwnPropertySymbols){var d=Object.getOwnPropertySymbols(b);x&&(d=d.filter(function(j){return Object.getOwnPropertyDescriptor(b,j).enumerable})),O.push.apply(O,d)}return O}

export function _objectSpread(b){for(var x=1;x<arguments.length;x++){var O=arguments[x]!=null?arguments[x]:{};x%2?vr(Object(O),!0).forEach(function(d){ev(b,d,O[d])}):Object.getOwnPropertyDescriptors?Object.defineProperties(b,Object.getOwnPropertyDescriptors(O)):vr(Object(O)).forEach(function(d){Object.defineProperty(b,d,Object.getOwnPropertyDescriptor(O,d))})}return b}

export function _defineProperty(b,x,O){return x=nv(x),x in b?Object.defineProperty(b,x,{value:O,enumerable:!0,configurable:!0,writable:!0}):b[x]=O,b}

export function _toPropertyKey(b){var x=cv(b,"string");return typeof x=="symbol"?x:x+""}

export function _toPrimitive(b,x){if(typeof b!="object"||!b)return b;var O=b[Symbol.toPrimitive];if(O!==void 0){var d=O.call(b,x);if(typeof d!="object")return d;throw new TypeError("@@toPrimitive must return a primitive value.")}return(x==="string"?String:Number)(b)}

export function Tree2Element(b){return b&&b.map((x,O)=>ga.createElement(x.tag,Bn({key:O},x.attr),br(x.child)))}

export function GenIcon(b){return x=>ga.createElement(fv,Yn({attr:Bn({},b.attr)},x),br(b.child))}

export function IconBase(b){var x=c(O=>{var{attr:d,size:j,title:Z}=b,$=av(b,tv),yl=j||O.size||"1em",H;return O.className&&(H=O.className),b.className&&(H=(H?H+" ":"")+b.className),ga.createElement("svg",Yn({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},O.attr,d,$,{className:H,style:Bn(Bn({color:b.color||O.color},O.style),b.style),height:yl,width:yl,xmlns:"http://www.w3.org/2000/svg"}),Z&&ga.createElement("title",null,Z),b.children)},"elem");return dr!==void 0?ga.createElement(dr.Consumer,null,O=>x(O)):x(gr)}

export function FaBars(b){return Gn({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z"},child:[]}]})(b)}

export function FaCompressArrowsAlt(b){return Gn({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M200 288H88c-21.4 0-32.1 25.8-17 41l32.9 31-99.2 99.3c-6.2 6.2-6.2 16.4 0 22.6l25.4 25.4c6.2 6.2 16.4 6.2 22.6 0L152 408l31.1 33c15.1 15.1 40.9 4.4 40.9-17V312c0-13.3-10.7-24-24-24zm112-64h112c21.4 0 32.1-25.9 17-41l-33-31 99.3-99.3c6.2-6.2 6.2-16.4 0-22.6L481.9 4.7c-6.2-6.2-16.4-6.2-22.6 0L360 104l-31.1-33C313.8 55.9 288 66.6 288 88v112c0 13.3 10.7 24 24 24zm96 136l33-31.1c15.1-15.1 4.4-40.9-17-40.9H312c-13.3 0-24 10.7-24 24v112c0 21.4 25.9 32.1 41 17l31-32.9 99.3 99.3c6.2 6.2 16.4 6.2 22.6 0l25.4-25.4c6.2-6.2 6.2-16.4 0-22.6L408 360zM183 71.1L152 104 52.7 4.7c-6.2-6.2-16.4-6.2-22.6 0L4.7 30.1c-6.2 6.2-6.2 16.4 0 22.6L104 152l-33 31.1C55.9 198.2 66.6 224 88 224h112c13.3 0 24-10.7 24-24V88c0-21.3-25.9-32-41-16.9z"},child:[]}]})(b)}

export function FaSearch(b){return Gn({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z"},child:[]}]})(b)}

export function FaTerminal(b){return Gn({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M257.981 272.971L63.638 467.314c-9.373 9.373-24.569 9.373-33.941 0L7.029 444.647c-9.357-9.357-9.375-24.522-.04-33.901L161.011 256 6.99 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L257.981 239.03c9.373 9.372 9.373 24.568 0 33.941zM640 456v-32c0-13.255-10.745-24-24-24H312c-13.255 0-24 10.745-24 24v32c0 13.255 10.745 24 24 24h304c13.255 0 24-10.745 24-24z"},child:[]}]})(b)}

const ov=c(({icon:b,appName:x,routes:O,homeRoute:d="/",scrolledBg:j="#151419",outlineColor:Z="#403d4d",mobileBg:$="#111014",shortcutKey:yl="K",onShortcut:H,fontSize:A="0.875rem",desktopThreshold:D=910,searchFontSizeDesktop:L="1rem",searchFontSizeMobile:I="0.875rem",searchPlaceholderText:ml="Search components...",zIndex:ql=10,onOpenSearch:_l,defaultTextColor:Sl="#aaa",hoverTextColor:zt="#fff",hoverBgColor:bt="#23232c",searchBtnBg:vl="#23232c",searchBtnText:Gl="#f4f4f5",searchBtnOutline:K="#403d4d",searchBtnHoverBg:Vl="#33333c",searchBtnHoverText:Ll="#fff",mobileMenuBg:Xl="#111014",mobileMenuText:Kl="#aaa",mobileMenuHoverBg:Kt="#23232c",mobileMenuHoverText:it="#fff",logoTextColor:El="#fff",logoHoverColor:xt="#fff"})=>{const[pl,xl]=Pl.useState(!1),[S,_]=Pl.useState(!1),[R,al]=Pl.useState(!1),[o,p]=Pl.useState(!1),U=yl.toUpperCase(),M=Pl.useCallback(()=>{xl(window.innerWidth<D),pl||_(!1)},[D,pl]),Y=Pl.useCallback(()=>{window.scrollY===0&&R?al(!1):window.scrollY>8&&!R&&al(!0)},[R]),F=Pl.useCallback(sl=>{(sl.metaKey||sl.ctrlKey)&&sl.key.toUpperCase()===U&&(sl.preventDefault(),H&&H(),_l&&_l())},[U,H,_l]);Pl.useEffect(()=>(M(),window.addEventListener("resize",M),window.addEventListener("scroll",Y),window.addEventListener("keydown",F),()=>{window.removeEventListener("resize",M),window.removeEventListener("scroll",Y),window.removeEventListener("keydown",F)}),[M,Y,F]);const Q={background:pl?R?j:$:R?j:"transparent",border:pl?R?`1px solid ${Z}`:"none":`1px solid ${R?Z:"transparent"}`,borderRadius:R?"8px":"0",height:pl?R?"52px":"56px":R?"52px":"64px",top:pl?R?"8px":"0":R?"16px":"0",marginTop:pl?R?"8px":"0":R?"16px":"0",paddingLeft:pl?R?"12px":"0":R?"24px":"0",paddingRight:pl?R?"12px":"0":R?"24px":"0",boxShadow:R?"0 2px 16px 0 rgba(0,0,0,0.08)":"none",transition:"all 0.2s cubic-bezier(.4,0,.2,1)",zIndex:ql,position:"sticky",display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",boxSizing:"border-box",minWidth:"0",left:"0",right:"0"};return <>
    <nav className={`resizable-navbar${R?" scrolled":""}${pl?" mobile":""}`} style={Q}>
      <a className="navbar-logo" href={d}>
        <img src={b} alt="logo" width="32" height="32" />
        <span className="app-name">{x}</span>
      </a>
      {!pl&&<>
          <div className="nav-items">
            {O.map((sl,nl)=><a key={nl} href={sl.link} target="_blank" rel="noopener noreferrer" className="nav-link"><span className="nav-link-text" style={{fontSize:A}}>{sl.name}</span></a>)}
          </div>
          <button className="navbar-search-btn" style={{outline:`1px solid ${K}`,fontSize:L,background:vl,color:Gl}} onClick={c(()=>_l&&_l(),"onClick")} type="button" onMouseEnter={c(()=>p(!0),"onMouseEnter")} onMouseLeave={c(()=>p(!1),"onMouseLeave")}>
            <FaSearch size={18} color={Sl} />
            <span className={`search-placeholder${o?" hovered":""}`}>{ml}</span>
            <span className="search-shortcut" style={{outline:`1px solid ${K}`,background:vl}}>
              <FaTerminal size={16} color={Sl} />
              <span>{U}</span>
            </span>
          </button>
        </>}
      {pl&&<button className="mobile-nav-toggle" onClick={c(()=>_(!S),"onClick")} aria-label="Open navigation"><FaBars size={26} color={El} /></button>}
    </nav>
    {S&&<div className="mobile-nav-overlay" onClick={c(sl=>{sl.target===sl.currentTarget&&_(!1)},"onClick")}>
        <div className="mobile-nav-menu">
          <div className="mobile-nav-header">
            <a className="navbar-logo" href={d}>
              <img src={b} alt="logo" width="32" height="32" />
              <span className="app-name">{x}</span>
            </a>
            <button className="mobile-nav-close" onClick={c(()=>_(!1),"onClick")} aria-label="Close menu"><FaCompressArrowsAlt size={26} color={Kl} /></button>
          </div>
          <div className="mobile-nav-links">
            {O.map((sl,nl)=><a key={nl} href={sl.link} target="_blank" rel="noopener noreferrer" className="mobile-nav-link">{sl.name}</a>)}
          </div>
          <button className="navbar-search-btn mobile" style={{outline:`1px solid ${K}`,fontSize:I,background:vl,color:Gl}} onClick={c(()=>{_l&&_l(),_(!1)},"onClick")} type="button" onMouseEnter={c(()=>p(!0),"onMouseEnter")} onMouseLeave={c(()=>p(!1),"onMouseLeave")}>
            <FaSearch size={18} color={Sl} />
            <span className={`search-placeholder${o?" hovered":""}`}>{ml}</span>
            <span className="search-shortcut" style={{outline:`1px solid ${K}`,background:vl}}>
              <FaTerminal size={16} color={Sl} />
              <span>{U}</span>
            </span>
          </button>
        </div>
      </div>}
    <style jsx={!0}>
      {`
        .resizable-navbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          background: transparent;
          border-bottom: 1px solid transparent;
          box-sizing: border-box;
          min-width: 0;
          left: 0;
          right: 0;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: ${El};
          font-weight: 600;
          font-size: 1.2rem;
          letter-spacing: 0.02em;
          transition: color 0.2s;
        }
        .navbar-logo:hover {
          color: ${xt};
        }
        .app-name {
          font-size: 1rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: ${El};
          transition: color 0.2s;
        }
        .nav-items {
          display: flex;
          flex: 1 1 0;
          justify-content: center;
          transition: gap 0.2s;
        }
        .nav-link {
          color: ${Sl};
          text-decoration: none;
          font-size: 1rem;
          padding: 8px 18px;
          border-radius: 6px;
          position: relative;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          display: flex;
          align-items: center;
          transition: color 0.3s, background 0.3s, font-size 0.2s;
        }
        .nav-link:hover {
          background: ${bt};
          color: ${zt};
        }
        .nav-link .nav-link-text {
          width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          transition: font-size 0.2s;
        }
        .navbar-search-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          background: ${vl};
          color: ${Gl};
          border-radius: 8px;
          border: none;
          outline: 1px solid ${K};
          padding: 7px 16px 7px 12px;
          font-size: 1rem;
          cursor: pointer;
          min-width: 210px;
          transition: outline 0.2s, background 0.2s, color 0.2s;
          margin-left: auto;
        }
        .navbar-search-btn:hover {
          background: ${Vl};
          color: ${Ll};
        }
        .navbar-search-btn:active,
        .navbar-search-btn:focus {
          outline-width: 2px;
        }
        .search-placeholder {
          flex: 1;
          text-align: left;
          color: ${Sl};
          transition: color 0.3s;
          cursor: pointer;
        }
        .search-placeholder.hovered {
          color: ${zt};
        }
        .search-shortcut {
          display: flex;
          align-items: center;
          gap: 2px;
          margin-left: 10px;
          font-size: 14.4px;
          border-radius: 8px;
          padding: 2px 7px;
          outline: 1px solid ${K};
          background: ${vl};
          transition: outline 0.2s, background 0.2s;
        }
        .search-shortcut svg {
          border-radius: 6px;
          margin-right: 2px;
        }
        .search-shortcut span:last-child {
          color: ${Gl};
          margin-left: 2px;
        }
        .mobile-nav-toggle {
          display: none;
        }
        @media (max-width: 909px) {
          .nav-items {
            display: none !important;
          }
          .navbar-search-btn {
            display: none !important;
          }
          .mobile-nav-toggle {
            display: block;
            margin-left: 0;
            font-size: 2rem;
            color: ${El};
            background: none;
            border: none;
            cursor: pointer;
            padding: 0;
            transition: color 0.2s;
          }
        }
        .mobile-nav-overlay {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: ${Xl};
          display: flex;
          align-items: flex-start;
          justify-content: center;
          transition: background 0.2s;
        }
        .mobile-nav-menu {
          width: 100vw;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          padding: 18px 23px 23px 23px;
          z-index: 100;
          animation: fade-in 0.2s;
          background: ${Xl};
          color: ${Kl};
        }
        .mobile-nav-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2rem;
        }
        .mobile-nav-close {
          background: none;
          border: none;
          color: ${Kl};
          cursor: pointer;
          padding: 0 2px;
          transition: color 0.2s;
          display: flex;
          align-items: center;
        }
        .mobile-nav-close:hover {
          color: ${it};
        }
        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .mobile-nav-link {
          padding: 10px;
          border-radius: 6px;
          background: transparent;
          cursor: pointer;
          transition: background 0.15s;
          display: flex;
          flex-direction: column;
          gap: 2px;
          color: ${Kl};
          font-size: 1.1rem;
          text-decoration: none;
        }
        .mobile-nav-link:hover {
          background: ${Kt};
          color: ${it};
        }
        .navbar-search-btn.mobile {
          display: flex !important;
          width: 100%;
          margin-top: 10px;
        }
        .fade-enter-active,
        .fade-leave-active {
          transition: opacity 0.2s;
        }
        .fade-enter-from,
        .fade-leave-to {
          opacity: 0;
        }
      `}
    </style>
  </>},"TruncatingNavbar$1"),rv=[{name:"Vue Version",link:"https://namer-ui-for-vue.netlify.app",external:!0},{name:"Made by",link:"https://maxim-bortnikov.netlify.app/",external:!0},{name:"Credit",link:"https://ui.aceternity.com/components/resizable-navbar",external:!0}],dv=c(()=><div className="w-full min-h-[300vh] px-6 mt-20">
    <ov icon="https://cdn.21st.dev/assets/mirror/a2/a27ef1dfd97e3a3d21ba10e1efe16e7fd959dcefa3547a9fa11eb7e18279d025.png" appName="Namer" routes={rv} homeRoute="https://namer-ui.netlify.app/" scrolledBg="var(--truncating-navbar-bg-scrolled)" mobileBg="var(--truncating-navbar-bg-mobile)" outlineColor="var(--truncating-navbar-outline)" searchPlaceholderText="Search..." shortcutKey="M" onOpenSearch={c(()=>console.log("Search button clicked!"),"onOpenSearch")} zIndex={1} defaultTextColor="var(--truncating-navbar-text)" hoverTextColor="var(--truncating-navbar-text-hover)" hoverBgColor="var(--truncating-navbar-bg-hover)" searchBtnBg="var(--truncating-navbar-search-bg)" searchBtnText="var(--truncating-navbar-search-text)" searchBtnOutline="var(--truncating-navbar-search-outline)" searchBtnHoverBg="var(--truncating-navbar-search-bg-hover)" searchBtnHoverText="var(--truncating-navbar-search-text-hover)" mobileMenuBg="var(--truncating-navbar-bg-mobile-menu)" mobileMenuText="var(--truncating-navbar-mobile-menu-text)" mobileMenuHoverBg="var(--truncating-navbar-mobile-menu-bg-hover)" mobileMenuHoverText="var(--truncating-navbar-mobile-menu-text-hover)" logoTextColor="var(--truncating-navbar-logo-text)" logoHoverColor="var(--truncating-navbar-logo-text-hover)" />
    <div className="mt-12 w-full text-center text-base text-gray-500 font-medium">Scroll down to see the navbar change!</div>
  </div>,"TruncatingNavbar"),vv=Object.freeze(Object.defineProperty({__proto__:null,TruncatingNavbar:dv},Symbol.toStringTag,{value:"Module"})),fi=c(b=>typeof b=="function","isReactComponentCandidate"),hv=c((b,x)=>{const O=b.displayName||b.name||x,d=/^[A-Z]/.test(O)||O.toLowerCase().includes("demo");return{name:O,isValid:d&&fi(b)}},"getComponentNameAndValidate");

export function App(){const b=[],x=new Set,[O,d]=Pl.useState(void 0),j=c((D,L)=>{if(!D||x.has(D))return;const{name:I,isValid:ml}=hv(D,L);ml&&fi(D)&&(b.push({key:`${L}_${I.replace(/\s+/g,"_")}`,label:I,Component:D}),x.add(D))},"addDemo");Pl.useEffect(()=>{b.length>0&&!O&&d(b[0])},[b,O]);const Z=c(D=>{const L=D.target.value,I=b.find(ml=>ml.key===L);d(I)},"handleDemoChange"),{default:$,...yl}=vv;$!==void 0&&(fi($)?j($,"default"):Array.isArray($)?$.forEach((D,L)=>{j(D,`default_array_${L}`)}):typeof $=="object"&&$!==null&&Object.entries($).forEach(([D,L])=>{j(L,`default_object_${D}`)})),Object.entries(yl).forEach(([D,L])=>{j(L,`named_${D}`)});const A=new URL(window.location.href).searchParams.get("theme");return <lv defaultTheme={A||"light"} enableSystem={!0}>
    {b.length>0&&<div className="fixed top-4 left-4 z-10">
        <select value={O==null?void 0:O.key} onChange={Z} className="appearance-none h-8 max-w-[200px] text-sm leading-tight rounded-lg pl-3 pr-7 py-0 border bg-background focus:outline-none focus:ring-0">{b.map(({key:D,label:L})=><option key={D} value={D}>{L}</option>)}</select>
        <div className="absolute top-1/2 transform -translate-y-1/2 right-2 pointer-events-none">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path d="M5.516 7.548c.436-.446 1.043-.48 1.576 0L10 10.405l2.908-2.857c.533-.48 1.14-.446 1.576 0 .436.445.408 1.197 0 1.615l-3.734 3.705c-.533.534-1.39.534-1.923 0l-3.734-3.705c-.408-.418-.436-1.17 0-1.615z" />
          </svg>
        </div>
      </div>}
    <div className="w-screen min-h-screen flex justify-center items-center">
      {b.length===0?<div>Add exports in demo.tsx to preview</div>:O&&<noop.Component key={O.key} />}
    </div>
  </lv>}
