/**
 * Sidebar (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: wensity
 * Source: https://21st.dev/@wensity/components/sidebar
 * Detected Dependencies: react, react-dom, framer-motion, lucide-react, next-themes
 * Discovered Symbols: cn$1, useSidebarContext, useSidebar, useResizableWidth, FadingLabel, ActivePill, cn, CountBadge, WorkspaceMark, UserFooter, UsageSparkline, DashboardPane, SidebarPreview, Demo
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn$1(...a){return Zv(Nv(a))}

const Xy="wensity-sidebar-styles",wM=`
/* ── Sidebar nav: idle-hidden, visible while scrolling ─────── */
.sidebar-nav {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
.sidebar-nav::-webkit-scrollbar {
  width: 4px;
}
.sidebar-nav::-webkit-scrollbar-track {
  background: transparent;
}
.sidebar-nav::-webkit-scrollbar-thumb {
  background-color: transparent;
  border-radius: 9999px;
  transition: background-color 0.45s ease;
}
.sidebar-nav.is-scrolling {
  scrollbar-color: rgba(255, 255, 255, 0.11) transparent;
}
.sidebar-nav.is-scrolling::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.11);
}
`;

if(typeof document<"u"&&!document.getElementById(Xy)){const a=document.createElement("style");a.id=Xy,a.textContent=wM,document.head.appendChild(a)}

const vr=[.23,1,.32,1],Kf=j.createContext(null);

export function useSidebarContext(){const a=j.useContext(Kf);if(!a)throw new Error("Sidebar compound components must be used within <Sidebar>");return a}

export function useSidebar(){const{variant:a,collapsed:i,toggleCollapsed:r}=Aa();return{variant:a,collapsed:i,toggleCollapsed:r}}

export function useResizableWidth(a,i,r){const[u,f]=j.useState(a),[d,y]=j.useState(!1),p=j.useRef(null),h=j.useCallback(T=>Math.min(r,Math.max(i,T)),[i,r]),g=j.useCallback(T=>{T.preventDefault(),T.target.setPointerCapture(T.pointerId),p.current={startX:T.clientX,startWidth:u},y(!0)},[u]);j.useEffect(()=>{if(!d)return;const T=s(R=>{if(!p.current)return;const k=R.clientX-p.current.startX;f(h(p.current.startWidth+k))},"onPointerMove"),C=s(()=>{p.current=null,y(!1)},"onPointerUp");return document.addEventListener("pointermove",T),document.addEventListener("pointerup",C),()=>{document.removeEventListener("pointermove",T),document.removeEventListener("pointerup",C)}},[d,h]);const v=j.useCallback(T=>{const C=T.shiftKey?48:16;T.key==="ArrowLeft"?(T.preventDefault(),f(R=>h(R-C))):T.key==="ArrowRight"?(T.preventDefault(),f(R=>h(R+C))):T.key==="Home"?(T.preventDefault(),f(i)):T.key==="End"&&(T.preventDefault(),f(r))},[h,i,r]),S=j.useCallback(()=>f(a),[a]);return{width:u,isDragging:d,onPointerDown:g,onKeyDown:v,reset:S}}

const Qv=Ft("group/sidebar-item relative flex w-full items-center gap-2.5 rounded-[var(--primitive-radius-item,0.625rem)] px-3 py-[7px]","text-[13.5px] font-medium leading-none outline-none select-none whitespace-nowrap","transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]","focus-visible:ring-2 focus-visible:ring-[color:var(--primitive-ring,color-mix(in_srgb,var(--foreground)_45%,transparent))] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]","disabled:pointer-events-none disabled:opacity-40"),Pv=Ft("text-[color:var(--primitive-text-secondary,color-mix(in_srgb,var(--foreground)_72%,transparent))]","hover:text-[var(--foreground)]","hover:bg-[color:var(--primitive-surface-hover,color-mix(in_srgb,var(--foreground)_4%,transparent))]"),Jv="text-[var(--foreground)]",of=Ft("pointer-events-none absolute inset-0 rounded-[var(--primitive-radius-item,0.625rem)]","bg-[color:var(--primitive-surface-selected,color-mix(in_srgb,var(--foreground)_6%,transparent))]"),Fv=j.forwardRef(({variant:a="default",collapsed:i,defaultCollapsed:r=!1,onCollapsedChange:u,width:f=260,collapsedWidth:d=60,minWidth:y=180,maxWidth:p=400,className:h,children:g,"aria-label":v="Sidebar",style:S,...T},C)=>{const R=j.useId(),k=Nr(),G=a==="collapsible",X=a==="icon-rail",F=a==="resizable",[Q,W]=j.useState(r),Y=i!==void 0,P=X?!0:G?Y?i:Q:!1,lt=j.useCallback(()=>{if(!G)return;const Bt=!P;Y||W(Bt),u==null||u(Bt)},[G,P,Y,u]),B=CM(f,y,p),ct=P?d:F?B.width:f,Ct=j.useMemo(()=>({variant:a,collapsed:P,toggleCollapsed:lt,navId:`sidebar-${R}`}),[a,P,lt,R]);return <Kf.Provider value={Ct}>
    <nav data-wensity-primitive="" ref={C} aria-label={v} data-slot="sidebar" data-variant={a} data-collapsed={P?"true":"false"} data-dragging={B.isDragging?"true":void 0} style={{...S,width:ct,flexShrink:0,transition:B.isDragging||k?"none":"width 240ms cubic-bezier(0.23,1,0.32,1)"}} className={Ft("relative isolate flex h-full flex-col overflow-hidden","bg-[var(--background)] text-[var(--foreground)]",a==="floating"?Ft("m-3 h-[calc(100%-1.5rem)] rounded-[var(--primitive-radius-surface,1rem)]","border border-[var(--border)]","bg-[color:var(--primitive-surface-elevated,var(--card))]","[box-shadow:var(--primitive-shadow-raised,0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_-12px_rgba(0,0,0,0.12))]"):"border-r border-[var(--border)]",B.isDragging&&"select-none",h)} {...T}>
      {g}
      {F&&<div role="separator" tabIndex={0} aria-orientation="vertical" aria-label="Resize sidebar" aria-valuemin={y} aria-valuemax={p} aria-valuenow={Math.round(B.width)} data-slot="sidebar-resize-handle" onPointerDown={B.onPointerDown} onKeyDown={B.onKeyDown} onDoubleClick={B.reset} className={Ft("absolute inset-y-0 right-0 z-20 w-1.5 cursor-col-resize outline-none","after:absolute after:inset-y-0 after:right-0 after:w-[2px]","after:bg-transparent after:transition-colors after:duration-150","hover:after:bg-[color-mix(in_srgb,var(--foreground)_18%,transparent)]","focus-visible:after:bg-[color-mix(in_srgb,var(--foreground)_25%,transparent)]",B.isDragging&&"after:bg-[color-mix(in_srgb,var(--foreground)_30%,transparent)]")} />}
    </nav>
  </Kf.Provider>});

Fv.displayName="Sidebar";

export function FadingLabel({show:a,className:i,children:r}){const u=Nr();return <L0 initial={!1}>
    {a&&<wr.span initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:u?0:.12,ease:vr}} className={i}>{r}</wr.span>}
  </L0>}

const Wv=j.forwardRef(({className:a,children:i,onClick:r,...u},f)=>{const{collapsed:d,variant:y,toggleCollapsed:p}=Aa(),h=y==="collapsible",g=d?j.Children.toArray(i).filter(v=>!(j.isValidElement(v)&&v.type===Qf)):i;return <div ref={f} data-slot="sidebar-header" data-collapsed={d?"true":"false"} role={d&&h?"button":void 0} tabIndex={d&&h?0:void 0} aria-label={d&&h?"Expand sidebar":void 0} onClick={s(v=>{r==null||r(v),d&&h&&p()},"onClick")} onKeyDown={s(v=>{d&&h&&(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),p())},"onKeyDown")} className={Ft("flex shrink-0 items-center",d?Ft("flex-col justify-center gap-2 px-0 py-3",h&&Ft("cursor-pointer select-none outline-none rounded-[var(--primitive-radius-item,0.625rem)]","[transition:background-color_150ms_cubic-bezier(0.23,1,0.32,1),transform_120ms_cubic-bezier(0.23,1,0.32,1)]","hover:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)]","focus-visible:ring-2 focus-visible:ring-[color:var(--primitive-ring,color-mix(in_srgb,var(--foreground)_45%,transparent))] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]","active:[transform:scale(0.97)]","motion-reduce:active:[transform:none]")):"h-[52px] gap-2.5 px-[18px]",a)} {...u}>{g}</div>});

Wv.displayName="SidebarHeader";

const $v=j.forwardRef(({className:a,children:i,...r},u)=>{const{navId:f}=Aa();return <div ref={u} id={f} data-slot="sidebar-nav" className={Ft("min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-y-contain py-2",a)} {...r}>{i}</div>});

$v.displayName="SidebarNav";

const uf=j.forwardRef(({className:a,label:i,children:r,...u},f)=>{const{collapsed:d}=Aa();return <div ref={f} data-slot="sidebar-section" role="group" aria-label={i} className={Ft("py-1",a)} {...u}>
    {i&&<div className="flex h-[26px] items-end px-[18px] pb-1.5">
        <FadingLabel show={!d} className={Ft("text-[10.5px] font-medium uppercase leading-none tracking-[0.08em]","text-[var(--muted-foreground)] whitespace-nowrap")}>{i}</FadingLabel>
      </div>}
    <div className="flex flex-col gap-px px-2">{r}</div>
  </div>});

uf.displayName="SidebarSection";

export function ActivePill({navId:a}){return Nr()?<span aria-hidden="true" className={of} />:<wr.span aria-hidden="true" layoutId={`${a}-active-pill`} transition={{type:"spring",stiffness:520,damping:42}} className={of} />}

const br=j.forwardRef(({className:a,icon:i,active:r=!1,href:u,external:f=!1,badge:d,asChild:y=!1,children:p,disabled:h,...g},v)=>{const{collapsed:S,navId:T}=Aa(),C=Ft(Qv,r?Jv:Pv,a),R=S&&typeof p=="string"?p:void 0,k=y&&j.isValidElement(p)?p:null,G=CE({enabled:!!k,ref:v,render:k??void 0,props:{"data-slot":"sidebar-item","data-active":r?"true":void 0,"aria-current":r?"page":void 0,title:R,className:C,...g}});if(G)return G;const X=<>
    {r?<ActivePill navId={T} />:null}
    {i?<span data-slot="sidebar-item-icon" className={Ft("relative z-10 flex size-5 shrink-0 items-center justify-center",r?"text-[var(--foreground)]":"text-[var(--muted-foreground)] transition-colors duration-150 group-hover/sidebar-item:text-[var(--foreground)]")}>{i}</span>:null}
    <FadingLabel show={!S} className="relative z-10 min-w-0 flex-1 truncate text-left">{p}</FadingLabel>
    {d?<FadingLabel show={!S} className="relative z-10 flex shrink-0 items-center">{d}</FadingLabel>:null}
  </>;return u?<a ref={v} data-slot="sidebar-item" data-active={r?"true":void 0} aria-current={r?"page":void 0} href={u} target={f?"_blank":void 0} rel={f?"noopener noreferrer":void 0} title={R} className={C} {...g}>{X}</a>:<button ref={v} type="button" data-slot="sidebar-item" data-active={r?"true":void 0} aria-current={r?"page":void 0} disabled={h} title={R} className={C} {...g}>{X}</button>});

br.displayName="SidebarItem";

const OM=j.forwardRef(({icon:a,label:i,open:r,defaultOpen:u=!1,onOpenChange:f,active:d=!1,children:y},p)=>{const{collapsed:h}=Aa(),g=Nr(),v=j.useId(),[S,T]=j.useState(u),C=r!==void 0,R=C?r:S,k=j.useCallback(()=>{const X=!R;C||T(X),f==null||f(X)},[R,C,f]),G=`sidebar-nested-content-${v}`;return <div ref={p} data-slot="sidebar-nested" className="flex flex-col">
    <button type="button" data-slot="sidebar-nested-trigger" data-open={R?"true":"false"} data-active={d?"true":void 0} aria-expanded={R} aria-controls={G} onClick={k} title={h?i:void 0} className={Ft(Qv,d&&h?Jv:Pv)}>
      {d&&h&&<span aria-hidden="true" className={of} />}
      {a&&<span data-slot="sidebar-nested-icon" className={Ft("relative z-10 flex size-5 shrink-0 items-center justify-center","text-[var(--muted-foreground)] group-hover/sidebar-item:text-[var(--foreground)] transition-colors duration-150")}>{a}</span>}
      <FadingLabel show={!h} className="relative z-10 min-w-0 flex-1 truncate text-left">{i}</FadingLabel>
      <FadingLabel show={!h} className="relative z-10 flex shrink-0 items-center">
        <wr.span aria-hidden="true" animate={{rotate:R?90:0}} transition={{duration:g?0:.2,ease:vr}} className="flex items-center justify-center text-[var(--muted-foreground)]"><NE className="size-3.5" stroke={2} /></wr.span>
      </FadingLabel>
    </button>
    <L0 initial={!1}>
      {R&&!h&&<wr.div id={G} data-slot="sidebar-nested-content" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{height:{duration:g?0:.24,ease:vr},opacity:{duration:g?0:.16,ease:vr}}} className="overflow-hidden">
          <div className={Ft("relative ml-[21px] flex flex-col gap-px py-0.5 pl-2.5","before:absolute before:inset-y-1 before:left-0 before:w-px","before:bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)]")}>{y}</div>
        </wr.div>}
    </L0>
  </div>});

OM.displayName="SidebarNested";

const Iv=j.forwardRef(({className:a,children:i,...r},u)=>{const{collapsed:f}=Aa();return <div ref={u} data-slot="sidebar-footer" data-collapsed={f?"true":"false"} className={Ft("flex shrink-0 items-center py-3","border-t border-[var(--border)]",f?"justify-center px-0":"gap-2.5 px-[18px]",a)} {...r}>{i}</div>});

Iv.displayName="SidebarFooter";

const Qf=j.forwardRef(({className:a,children:i,collapsed:r,onToggle:u,...f},d)=>{const y=j.useContext(Kf),p=(y==null?void 0:y.variant)==="collapsible",h=p?y.collapsed:r,g=p?y.toggleCollapsed:u;return h===void 0||!g?null:<button ref={d} type="button" data-slot="sidebar-toggle" data-collapsed={h?"true":"false"} onClick={g} aria-label={h?"Expand sidebar":"Collapse sidebar"} aria-expanded={!h} className={Ft("flex size-7 shrink-0 items-center justify-center rounded-[var(--primitive-radius-control-sm,0.625rem)] outline-none","text-[var(--muted-foreground)]","hover:bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)] hover:text-[var(--foreground)]","focus-visible:ring-2 focus-visible:ring-[color:var(--primitive-ring,color-mix(in_srgb,var(--foreground)_45%,transparent))] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]","[transition:transform_120ms_cubic-bezier(0.23,1,0.32,1),color_150ms_ease,background-color_150ms_ease]","active:[transform:scale(0.96)]","motion-reduce:active:[transform:none]",a)} {...f}>
    {typeof i=="function"?i({collapsed:h}):i??(h?<KE className="size-[17px]" stroke={1.75} />:<XE className="size-[17px]" stroke={1.75} />)}
  </button>});

Qf.displayName="SidebarToggle";

export function cn(...a){return Zv(Nv(a))}

const _M=Kl("relative isolate overflow-hidden rounded-2xl","border"),VM=Kl("border-black/[0.08] bg-[#f4f4f5]","[box-shadow:0_1px_2px_rgba(0,0,0,.06),0_8px_24px_-12px_rgba(0,0,0,.08)]"),NM=Kl(_M,VM,"dark:border-white/[0.06] dark:bg-[#0a0a0b] dark:[box-shadow:0_1px_2px_rgba(0,0,0,.4),0_8px_24px_-12px_rgba(0,0,0,.6)]"),UM=Kl(NM,"flex w-full overflow-hidden text-left");

export function CountBadge({children:a}){return <span className="rounded-md bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] px-1.5 py-0.5 text-[10.5px] font-medium leading-none text-[var(--muted-foreground)] tabular-nums">{a}</span>}

export function WorkspaceMark(){const{collapsed:a}=Kv();return <div className="flex min-w-0 items-center gap-2.5">
    <div className="flex size-6 shrink-0 items-center justify-center rounded-[7px] bg-[color:var(--color-brand,var(--primary))] text-[12px] font-bold text-[color:var(--color-brand-foreground,var(--primary-foreground))]">W</div>
    {!a&&<span className="truncate text-[13.5px] font-semibold leading-none">Wensity</span>}
  </div>}

export function UserFooter(){const{collapsed:a}=Kv();return <>
    <img src="https://cdn.21st.dev/assets/mirror/88/88eff84004a86794f7aa26759831cc1655b43e729e9a074e9093415d2266d1f7.webp" alt="" className="size-6 shrink-0 rounded-full object-cover" />
    {!a&&<div className="min-w-0 flex-1">
        <div className="truncate text-[12.5px] font-medium leading-tight">Parth Sharma</div>
        <div className="truncate text-[11px] leading-tight text-[var(--muted-foreground)]">parth@wensity.com</div>
      </div>}
  </>}

const hr=[{day:"Mon",requests:2400},{day:"Tue",requests:3100},{day:"Wed",requests:2870},{day:"Thu",requests:3900},{day:"Fri",requests:4300},{day:"Sat",requests:3600},{day:"Sun",requests:4100}];

export function UsageSparkline(){const a=Math.max(...hr.map(u=>u.requests)),r=hr.map((u,f)=>[f/(hr.length-1)*100,40-u.requests/a*34]).map(([u,f])=>`${u},${f}`).join(" ");return <div className="flex flex-col gap-2">
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-[160px] w-full">
      <defs>
        <linearGradient id="usage-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--primitive-chart-1, var(--chart-1))" stopOpacity="0.3" />
          <stop offset="100%" stopColor="var(--primitive-chart-1, var(--chart-1))" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,40 ${r} 100,40`} fill="url(#usage-fill)" />
      <polyline points={r} fill="none" stroke="var(--primitive-chart-1, var(--chart-1))" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
    <div className="flex justify-between text-[11px] text-[var(--muted-foreground)]">{hr.map(u=><span key={u.day}>{u.day}</span>)}</div>
  </div>}

export function DashboardPane(){return <div className="flex min-w-0 flex-1 flex-col gap-4 p-5">
    <div>
      <div className="text-[14px] font-semibold leading-none">Overview</div>
      <div className="mt-1.5 text-[12px] text-[var(--muted-foreground)]">API requests · last 7 days</div>
    </div>
    <UsageSparkline />
  </div>}

export function SidebarPreview(){const[a,i]=j.useState("dashboard"),r=[{id:"dashboard",label:"Dashboard",icon:<YE className="size-[18px]" stroke={1.75} />},{id:"analytics",label:"Analytics",icon:<_E className="size-[18px]" stroke={1.75} />},{id:"projects",label:"Projects",icon:<LE className="size-[18px]" stroke={1.75} />},{id:"inbox",label:"Inbox",icon:<kE className="size-[18px]" stroke={1.75} />,badge:"12"}];return <div className={Kl(UM,"h-[420px] max-w-2xl")}>
    <Fv variant="collapsible" width={228} aria-label="Main navigation">
      <Wv>
        <WorkspaceMark />
        <Qf className="ml-auto" />
      </Wv>
      <$v>
        <uf label="Workspace">
          {r.map(u=><br key={u.id} icon={u.icon} active={a===u.id} badge={u.badge?<CountBadge>{u.badge}</CountBadge>:void 0} onClick={s(()=>i(u.id),"onClick")}>{u.label}</br>)}
        </uf>
        <uf label="Settings">
          <br icon={<PE className="size-[18px]" stroke={1.75} />} active={a==="members"} onClick={s(()=>i("members"),"onClick")}>Members</br>
          <br icon={<jE className="size-[18px]" stroke={1.75} />} active={a==="billing"} onClick={s(()=>i("billing"),"onClick")}>Billing</br>
        </uf>
      </$v>
      <Iv><UserFooter /></Iv>
    </Fv>
    <DashboardPane />
  </div>}

export function Demo(){return <SidebarPreview />}

export function App(){const i=new URL(window.location.href).searchParams.get("theme");return <jS defaultTheme={i||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </jS>}
