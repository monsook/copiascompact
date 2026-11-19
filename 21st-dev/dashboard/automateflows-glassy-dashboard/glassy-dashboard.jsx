/**
 * Glassy Dashboard (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: automateflows
 * Source: https://21st.dev/@automateflows/components/glassy-dashboard
 * Detected Dependencies: react, react-dom, lucide-react, gsap, next-themes
 * Discovered Symbols: Counter, Legend, StackChart, curve, RevenueChart, DeviceChart, Panel, Metric, Badge, Activity, CommandView, AnalyticsMetrics, AnalyticsView, OperationsView, useNavigationReducedMotion, routeFromHash, saveCsv, Dock, Dialog, QuickActions, GlassyDashboard, useWorkspaceTheme, GlassyDashboardDemo
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function Counter({value:g,format:l="number"}){const r=Of[l](g);return <>
    <span data-gd-count={g} data-format={l} aria-hidden="true">{r}</span>
    <span className="gd-sr">{r}</span>
  </>}

export function Legend({entries:g}){return <div className="gd-legend">
    {g.map(({label:l,tone:r})=><span key={l}>
        <i data-tone={r} aria-hidden="true" />
        {l}
      </span>)}
  </div>}

export function StackChart({items:g,labels:l,tones:r,format:i,title:c}){const[o,d]=ut.useState(null),h=Math.max(1,...g.map(p=>p.lower+p.upper))*1.11,v=o===null?void 0:g[o];return <figure className="gd-stack" aria-label={c}>
    <div className="gd-stack-meta">
      <Legend entries={l.map((p,y)=>({label:p,tone:r[y]}))} />
      {v&&<span className="gd-chart-readout">
          {v.label}
           · 
          {i(v.lower+v.upper)}
        </span>}
    </div>
    <div className="gd-stack-plot" style={{"--gd-series-count":g.length}} onMouseLeave={s(()=>d(null),"onMouseLeave")}>
      {g.map((p,y)=><button key={p.label} type="button" className="gd-stack-column" aria-label={`${p.label}: ${i(p.lower)} ${l[0]}, ${i(p.upper)} ${l[1]}`} aria-pressed={o===y} onFocus={s(()=>d(y),"onFocus")} onBlur={s(()=>d(null),"onBlur")} onMouseEnter={s(()=>d(y),"onMouseEnter")} onClick={s(()=>d(y),"onClick")}>
          <span className="gd-stack-track" aria-hidden="true">
            <span className="gd-stack-bar" style={{height:`${(p.lower+p.upper)/h*100}%`}}>
              <i data-tone={r[1]} style={{flexGrow:p.upper}} />
              <i data-tone={r[0]} style={{flexGrow:p.lower}} />
            </span>
          </span>
          <span className="gd-stack-label" aria-hidden="true">{p.label}</span>
        </button>)}
    </div>
  </figure>}

export function curve(g){return g.reduce((l,[r,i],c)=>{if(c===0)return`M ${r} ${i}`;const[o,d]=g[c-1],h=(r+o)/2;return`${l} C ${h} ${d}, ${h} ${i}, ${r} ${i}`},"")}

export function RevenueChart({labels:g,revenue:l,costs:r}){const i=`revenue-fill-${ut.useId().replace(/[^a-zA-Z0-9_-]/g,"")}`,[c,o]=ut.useState(null),d=204,h=600,v=Math.ceil(Math.max(...l,...r)*1.14/2.5)*2.5,p=s(Y=>Y.map((H,L)=>[L*h/Math.max(1,Y.length-1),d-H/v*d]),"points"),y=p(l),z=p(r),M=O0(y),O=(y.length-1)*h/Math.max(1,y.length-1),N=c===null?void 0:y[c],S=c===null?void 0:z[c],k=[v,v*.75,v*.5,v*.25,0];return <figure className="gd-revenue-chart" aria-label="Revenue and operating costs by date">
    <div className="gd-revenue-main">
      <div className="gd-chart-y" aria-hidden="true">{k.map(Y=><span key={Y}>{Y===0?"0":`$${Number(Y.toFixed(1))}k`}</span>)}</div>
      <div className="gd-line-plot" onMouseLeave={s(()=>o(null),"onMouseLeave")}>
        <svg viewBox={`0 0 ${h} ${d}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={i} x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox">
              <stop offset="0" stopColor="var(--gd-coral)" stopOpacity=".30" />
              <stop offset="1" stopColor="var(--gd-coral)" stopOpacity=".025" />
            </linearGradient>
          </defs>
          {k.map((Y,H)=><line key={Y} className="gd-grid-line" x1="0" x2={h} y1={d*H/4} y2={d*H/4} />)}
          <g className="gd-line-reveal">
            <path d={`${M} L ${O} ${d} H 0 Z`} fill={`url(#${i})`} />
            <path className="gd-chart-path" data-tone="coral" d={M} />
            <path className="gd-chart-path" data-tone="ink" d={O0(z)} />
          </g>
          {N&&S&&<g>
              <line className="gd-line-cursor" x1={N[0]} x2={N[0]} y1="0" y2={d} />
              <circle cx={N[0]} cy={N[1]} r="4" fill="var(--gd-coral)" />
              <circle cx={S[0]} cy={S[1]} r="4" fill="var(--gd-graph-ink)" />
            </g>}
        </svg>
        <div className="gd-chart-zones">
          {g.map((Y,H)=><button key={Y} type="button" aria-label={`${Y}, revenue ${qn(l[H]*1e3)}, operating costs ${qn(r[H]*1e3)}`} aria-pressed={c===H} onFocus={s(()=>o(H),"onFocus")} onBlur={s(()=>o(null),"onBlur")} onMouseEnter={s(()=>o(H),"onMouseEnter")} onClick={s(()=>o(H),"onClick")} />)}
        </div>
        {c!==null&&<div className="gd-line-tooltip" style={{"--gd-tooltip-x":`${c/(g.length-1)*100}%`}}>
            <strong>{g[c]}</strong>
            <span>
              Revenue 
              <b>{qn(l[c]*1e3)}</b>
            </span>
            <span>
              Costs 
              <b>{qn(r[c]*1e3)}</b>
            </span>
          </div>}
      </div>
    </div>
    <div className="gd-chart-axis" aria-hidden="true">{g.map(Y=><span key={Y}>{Y}</span>)}</div>
  </figure>}

const Yi=["Desktop","Mobile","Tablet"],of=["coral","ink","teal"];

export function DeviceChart({mix:g,visitors:l}){const r=`gd-ring-${ut.useId().replace(/[^a-zA-Z0-9_-]/g,"")}`,[i,c]=ut.useState(null);return <div className="gd-device" aria-label="Visitors by device">
    <div className="gd-device-ring">
      <svg viewBox="0 0 124 124" aria-hidden="true">
        <defs>
          <mask id={r}>
            <circle className="gd-donut-draw" cx="62" cy="62" r="47" fill="none" stroke="white" strokeWidth="15" pathLength="100" strokeDasharray="100 0" transform="rotate(-90 62 62)" />
          </mask>
        </defs>
        <circle cx="62" cy="62" r="47" fill="none" stroke="var(--gd-track)" strokeWidth="14" />
        <g mask={`url(#${r})`} transform="rotate(-90 62 62)">
          {g.map((o,d)=><circle key={Yi[d]} cx="62" cy="62" r="47" pathLength="100" fill="none" strokeWidth="14" data-tone={of[d]} className="gd-device-segment" data-muted={i!==null&&d!==i} strokeDasharray={`${Math.max(0,o-1.1)} 100`} strokeDashoffset={-g.slice(0,d).reduce((h,v)=>h+v,0)} />)}
        </g>
      </svg>
      <div className="gd-device-total">
        <strong>{i===null?<Counter value={l} />:Pf.format(Math.round(l*g[i]/100))}</strong>
        <span>{i===null?"Visitors":Yi[i]}</span>
      </div>
    </div>
    <div className="gd-device-list">
      {g.map((o,d)=><button key={Yi[d]} type="button" aria-pressed={i===d} aria-label={`${Yi[d]}, ${o}% of visitors`} onClick={s(()=>c(i===d?null:d),"onClick")}>
          <span>
            <i data-tone={of[d]} aria-hidden="true" />
            {Yi[d]}
          </span>
          <span className="gd-mix-track" aria-hidden="true"><i className="gd-fill" data-tone={of[d]} style={{width:`${o}%`}} /></span>
          <strong>
            {o}
            %
          </strong>
        </button>)}
    </div>
  </div>}

export function Panel({title:g,subtitle:l,action:r,className:i="",children:c}){return <section className={`gd-panel ${i}`} data-gd-enter={!0}>
    <header className="gd-panel-head">
      <div>
        <h2>{g}</h2>
        {l&&<p>{l}</p>}
      </div>
      {r}
    </header>
    {c}
  </section>}

export function Metric({title:g,icon:l,value:r,format:i,change:c,detail:o,tone:d}){return <article className="gd-metric" data-tone={d} data-gd-enter={!0}>
    <div className="gd-metric-head">
      <span>{g}</span>
      <span className="gd-metric-icon" aria-hidden="true">{l}</span>
    </div>
    <strong className="gd-metric-value"><Counter value={r} format={i} /></strong>
    <div className="gd-metric-caption">
      {c&&<span className="gd-delta" data-attention={d==="coral"}>
          {c.startsWith("−")?<Tr aria-hidden="true" />:<Li aria-hidden="true" />}
          {c}
        </span>}
      <span>{o??"vs prior period"}</span>
    </div>
  </article>}

export function Badge({status:g}){const l=g==="Complete"||g==="Running"?"teal":g==="Needs review"||g==="Exceptions"?"coral":"ink";return <span className="gd-status" data-state={l}>
    <i aria-hidden="true" />
    {g}
  </span>}

export function Activity(){const[g,l]=ut.useState(""),[r,i]=ut.useState("All statuses"),c=I_.filter(o=>[o.event,o.source,o.status].join(" ").toLowerCase().includes(g.trim().toLowerCase())&&(r==="All statuses"||o.status===r));return <Panel title="Recent activity" className="gd-activity" action={<div className="gd-table-tools">
    <label className="gd-search">
      <Nf aria-hidden="true" />
      <input type="search" placeholder="Search activity" aria-label="Search activity" value={g} onChange={s(o=>l(o.target.value),"onChange")} />
    </label>
    <label className="gd-filter">
      <H0 aria-hidden="true" />
      <select aria-label="Filter activity" value={r} onChange={s(o=>i(o.target.value),"onChange")}>
        {["All statuses","Complete","Needs review","Scheduled","Exceptions"].map(o=><option key={o}>{o}</option>)}
      </select>
    </label>
  </div>}>
    <div className="gd-table-scroll">
      <table>
        <thead>
          <tr>
            <th scope="col">Activity</th>
            <th scope="col">Source</th>
            <th scope="col">Status</th>
            <th scope="col">Time</th>
          </tr>
        </thead>
        <tbody>
          {c.map(o=><tr key={o.id}>
              <td>{o.event}</td>
              <td>{o.source}</td>
              <td><Badge status={o.status} /></td>
              <td>{o.time}</td>
            </tr>)}
        </tbody>
      </table>
    </div>
    {c.length===0&&<p className="gd-empty" role="status">No matching activity.</p>}
  </Panel>}

export function CommandView({period:g,open:l}){const r=kr[g],c=[{label:"Subscriptions",ratio:.686},{label:"Services",ratio:.208},{label:"Add-ons",ratio:.106}].map(({label:o,ratio:d})=>({label:o,value:Math.round(r.revenue*d)}));return <div className="gd-command-grid">
    <Panel title="Total revenue" className="gd-balance" action={<span className="gd-unit">USD</span>}>
      <div className="gd-balance-number"><Counter value={r.revenue} format="usd" /></div>
      <div className="gd-balance-change">
        <span className="gd-delta">
          <Li aria-hidden="true" />
          {r.revenueChange}
        </span>
        <span>vs prior period</span>
      </div>
      <div className="gd-balance-actions">
        <button type="button" className="gd-primary" onClick={s(()=>l("trends"),"onClick")}>
          View trends 
          <Li aria-hidden="true" />
        </button>
        <button type="button" className="gd-secondary" onClick={s(()=>l("metrics"),"onClick")}>
          View metrics 
          <U0 aria-hidden="true" />
        </button>
      </div>
      <div className="gd-streams" aria-label="Revenue sources">
        {c.map(o=><div key={o.label}>
            <span>{o.label}</span>
            <strong>{qn(o.value)}</strong>
          </div>)}
      </div>
    </Panel>
    <div className="gd-summary">
      <Metric title="Automations run" icon={<Rf />} value={r.automation} change="+9.6%" tone="teal" />
      <Metric title="Subscribers" icon={<Ay />} value={r.subscribers} change="+124" detail="this month" />
      <Metric title="Churn rate" icon={<Tr />} value={4.2} format="percent" change="+0.6%" tone="coral" />
      <Metric title="Open tickets" icon={<Df />} value={12} detail="9 resolved today" />
    </div>
    <Panel title="Automation activity" subtitle="Completed and sent to review · last 7 days" className="gd-command-chart">
      <StackChart items={F_.map(o=>({label:o.label,lower:o.complete,upper:o.review}))} labels={["Complete","Review"]} tones={["ink","teal"]} format={Pf.format} title="Automation runs by day" />
    </Panel>
    <div className="gd-command-side">
      <Panel title="Automation capacity" className="gd-capacity">
        <div className="gd-capacity-track" role="meter" aria-label="Monthly automation capacity" aria-valuenow={1284} aria-valuemin={0} aria-valuemax={2200}><span className="gd-fill" style={{width:`${1284/2200*100}%`}} /></div>
        <div className="gd-capacity-label">
          <span>
            <strong>1,284</strong>
             used
          </span>
          <span>2,200 monthly runs</span>
        </div>
      </Panel>
      <Panel title="Approvals" subtitle="Decisions that need an owner" className="gd-approvals">
        <div className="gd-approval-content">
          <span className="gd-list-icon"><B0 aria-hidden="true" /></span>
          <div>
            <strong>Owner review</strong>
            <small>Refunds and renewal campaigns</small>
          </div>
          <button type="button" className="gd-icon-button" aria-label="Open Premium Operations" onClick={s(()=>l("operations"),"onClick")}><Li aria-hidden="true" /></button>
        </div>
      </Panel>
    </div>
    <Activity />
  </div>}

export function AnalyticsMetrics({period:g,trend:l}){const r=kr[g],i=Math.round(r.costs.reduce((o,d)=>o+d,0)*1e3),c=(r.revenue-i)/r.revenue*100;return <div className="gd-metric-grid">
    <Metric title="Revenue" icon={<hf />} value={r.revenue} format="compact" change={r.revenueChange} tone="teal" />
    {l?<>
        <Metric title="Operating costs" icon={<Tr />} value={i} format="compact" detail="in this period" />
        <Metric title="Net revenue" icon={<Qv />} value={r.revenue-i} format="compact" detail="after operating costs" />
        <Metric title="Operating margin" icon={<hf />} value={c} format="percent" detail="of revenue" />
      </>:<>
        <Metric title="Orders" icon={<vy />} value={r.orders} change={r.orderChange} />
        <Metric title="Visitors" icon={<ry />} value={r.visitors} change={r.visitorChange} />
        <Metric title="Refunds" icon={<Tr />} value={r.refunds} change={r.refundChange} />
      </>}
  </div>}

export function AnalyticsView({period:g,type:l,download:r}){const i=kr[g],c=l==="trends";return <div className="gd-analytics">
    <AnalyticsMetrics period={g} trend={c} />
    <div className="gd-analytics-grid">
      <Panel title={c?"Revenue vs operating costs":"Revenue by device"} subtitle={c?"Compare revenue and costs across the selected period":"Desktop and mobile revenue across the selected period"} action={c&&<Legend entries={[{label:"Revenue",tone:"coral"},{label:"Costs",tone:"ink"}]} />}>
        {c?<RevenueChart labels={i.axis} revenue={i.collected} costs={i.costs} />:<StackChart title="Revenue by device and date" labels={["Desktop","Mobile"]} tones={["ink","coral"]} format={qn} items={i.axis.map((o,d)=>{const h=i.collected[d]*1e3,v=Math.round(h*i.desktop[d]/100);return{label:o,lower:v,upper:h-v}})} />}
      </Panel>
      <Panel title="Traffic by device" className="gd-device-panel"><DeviceChart mix={i.devices} visitors={i.visitors} /></Panel>
    </div>
    {c?<Panel title="Reporting snapshot" className="gd-statement">
        <div className="gd-approval-content">
          <span className="gd-list-icon"><q0 aria-hidden="true" /></span>
          <div>
            <strong>Revenue and operating costs</strong>
            <small>
              {g}
               · 
              {i.axis[0]}
               to 
              {i.axis.at(-1)}
            </small>
          </div>
          <button type="button" className="gd-icon-button" aria-label="Download revenue and expense CSV" onClick={r}><ny aria-hidden="true" /></button>
        </div>
      </Panel>:<Activity />}
  </div>}

const j0={"Needs review":{icon:<Df />,tone:"coral"},Scheduled:{icon:<q0 />,tone:"ochre"},Running:{icon:<Rf />,tone:"teal"},Exceptions:{icon:<Ty />,tone:"ink"}};

export function OperationsView({work:g,inspect:l}){const[r,i]=ut.useState("All lanes"),c=g.filter(h=>h.status==="Needs review").length,o=new Set(g.map(h=>h.tool)).size,d=r==="All lanes"?E0:[r];return <div className="gd-analytics">
    <div className="gd-metric-grid">
      <Metric title="Revenue at work" icon={<hf />} value={126100} format="compact" detail="last 90 days" tone="teal" />
      <Metric title="Active work items" icon={<Rf />} value={g.length} detail="in the operations queue" />
      <Metric title="Needs approval" icon={<Df />} value={c} detail="waiting for an owner" />
      <Metric title="Connected systems" icon={<B0 />} value={o} detail="represented in the queue" />
    </div>
    <Panel title="Active work board" subtitle="Track queued actions, approvals, and connector exceptions." className="gd-board" action={<label className="gd-filter">
      <H0 aria-hidden="true" />
      <select aria-label="Filter operations lanes" value={r} onChange={s(h=>i(h.target.value),"onChange")}>{["All lanes",...E0].map(h=><option key={h}>{h}</option>)}</select>
    </label>}>
      <div className="gd-lanes" data-filtered={r!=="All lanes"}>
        {d.map(h=>{const v=g.filter(p=>p.status===h);return <section key={h} className="gd-lane" aria-label={h}>
            <header>
              <i data-tone={j0[h].tone} aria-hidden="true">{j0[h].icon}</i>
              <h3>{h}</h3>
              <span>{v.length}</span>
            </header>
            {v.map(p=><button key={p.id} className="gd-work-item" type="button" onClick={s(()=>l(p),"onClick")}>
                <span className="gd-work-titlerow">
                  <strong>{p.name}</strong>
                  <iy aria-hidden="true" />
                </span>
                <span className="gd-work-detail">{p.description}</span>
                <span className="gd-work-meta">
                  <span>{p.tool}</span>
                  <span>{p.timestamp}</span>
                </span>
              </button>)}
            {v.length===0&&<p className="gd-empty">Queue clear.</p>}
          </section>})}
      </div>
    </Panel>
  </div>}

export function useNavigationReducedMotion(g){const[l,r]=ut.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);return ut.useEffect(()=>{const i=window.matchMedia("(prefers-reduced-motion: reduce)"),c=s(()=>r(i.matches),"update");return i.addEventListener("change",c),c(),()=>i.removeEventListener("change",c)},[]),l||!1}

Un.registerPlugin(eu);

const Cr=[{id:"command",label:"Command Center",short:"Command",icon:fy,description:"Revenue, automations, and what needs your attention.",prompt:"Show me what needs attention."},{id:"trends",label:"Trends",short:"Trends",icon:by,description:"Compare operating costs and revenue over time.",prompt:"How is revenue trending this month?"},{id:"metrics",label:"Metrics",short:"Metrics",icon:$v,description:"Track orders, traffic, and device performance.",prompt:"Show me traffic by device."},{id:"operations",label:"Premium Operations",short:"Operations",icon:Kv,description:"Manage approvals, schedules, and exceptions across systems.",prompt:"Which actions are waiting for review?"}],sx=Cr.map(g=>g.id);

export function routeFromHash(){if(typeof location>"u")return"command";const g=location.hash.slice(1);return sx.find(l=>l===g)??"command"}

export function saveCsv(g,l){const r=l.map(o=>o.map(d=>`"${String(d).replaceAll('"','""')}"`).join(",")).join(`\r
`),i=URL.createObjectURL(new Blob([r],{type:"text/csv;charset=utf-8"})),c=document.createElement("a");c.href=i,c.download=g,c.click(),setTimeout(()=>URL.revokeObjectURL(i),0)}

export function Dock({active:g,side:l=!1,select:r}){const i=ut.useRef(null),c=ut.useRef(null);ut.useEffect(()=>{const d=i.current,h=c.current;if(!d||!h)return;const v=s(()=>{const y=d.querySelector('[aria-current="page"]');y&&(h.style.width=`${y.offsetWidth}px`,h.style.height=`${y.offsetHeight}px`,h.style.transform=`translate(${y.offsetLeft}px, ${y.offsetTop}px)`,h.dataset.ready="true")},"adjust"),p=new ResizeObserver(v);return p.observe(d),d.querySelectorAll("a").forEach(y=>p.observe(y)),v(),()=>p.disconnect()},[g]);const o=s((d,h)=>{d.altKey||d.ctrlKey||d.metaKey||d.shiftKey||(d.preventDefault(),r(h))},"onSelect");return <nav ref={i} className={l?"gd-dock gd-dock-side":"gd-dock gd-dock-bottom"} aria-label={l?"Workspace shortcuts":"Workspace views"}>
    <span ref={c} className="gd-dock-indicator" aria-hidden="true" />
    {Cr.map(({id:d,label:h,short:v,icon:p})=><a key={d} href={`#${d}`} aria-label={h} aria-current={g===d?"page":void 0} onClick={s(y=>o(y,d),"onClick")}>
        <findCurrentHostFiberImpl aria-hidden="true" />
        <span className="gd-dock-text" aria-hidden="true">{h}</span>
        <span className="gd-dock-short" aria-hidden="true">{v}</span>
        {l&&<span className="gd-dock-tip" aria-hidden="true">{h}</span>}
      </a>)}
  </nav>}

export function Dialog({title:g,children:l,close:r}){const i=ut.useRef(null),c=ut.useId();return ut.useEffect(()=>{var d;const o=i.current;o==null||o.showModal(),(d=o==null?void 0:o.querySelector("input"))==null||d.focus()},[]),<dialog className="gd-dialog" ref={i} aria-labelledby={c} onClose={r} onClick={s(o=>{o.target===o.currentTarget&&o.currentTarget.close()},"onClick")}>
    <section className="gd-dialog-inner">
      <header>
        <h2 id={c}>{g}</h2>
        <button type="button" className="gd-icon-button" aria-label="Close dialog" onClick={s(()=>{var o;return(o=i.current)==null?void 0:o.close()},"onClick")}><Ey aria-hidden="true" /></button>
      </header>
      {l}
    </section>
  </dialog>}

export function QuickActions({workspaceName:g,select:l,close:r}){const[i,c]=ut.useState(""),o=i.toLowerCase().trim().split(/\s+/).filter(Boolean),d=Cr.filter(h=>o.every(v=>`${h.label} ${h.description} ${h.prompt}`.toLowerCase().includes(v)));return <Dialog title={"Search "+g} close={r}>
    <label className="gd-search gd-command-input">
      <Nf aria-hidden="true" />
      <input type="search" aria-label="Find a dashboard view" placeholder="Find a view or report" value={i} onChange={s(h=>c(h.target.value),"onChange")} />
    </label>
    <div className="gd-quick-list">
      {d.map(({label:h,id:v,description:p,icon:y})=><button key={v} type="button" onClick={s(()=>{r(),l(v)},"onClick")}>
          <y aria-hidden="true" />
          <div>
            <strong>{h}</strong>
            <small>{p}</small>
          </div>
          <Fv aria-hidden="true" />
        </button>)}
      {d.length===0&&<p className="gd-empty" role="status">No matching views.</p>}
    </div>
  </Dialog>}

export function GlassyDashboard({backgroundImage:g=M0,backgroundCredit:l=g===M0?{label:"Photo by GoodLifeConstruction",href:"https://unsplash.com/photos/e0oJLc5FYsg"}:void 0,workspaceName:r="ATLAS",panelFrost:i=12,initialTheme:c="light"}={}){const[o,d]=ut.useState(w0),[h,v]=ut.useState(o),[p,y]=ut.useState("30 days"),[z,M]=ut.useState(c);ut.useEffect(()=>M(c),[c]);const[O,N]=ut.useState(null),[S,k]=ut.useState(P_),[Y,H]=ut.useState(!1),L=ut.useRef(null),V=ut.useRef(null),U=ut.useRef(null),P=ut.useRef(o),Q=ut.useRef(null),$=rx(),{contextSafe:J}=eu({scope:L}),nt=J(K=>{var T;if(P.current!==K){if(P.current=K,v(K),(T=Q.current)==null||T.kill(),$||!U.current){d(K);return}if(K===o){Q.current=Un.to(U.current,{opacity:1,filter:"blur(0px)",duration:.18,clearProps:"opacity,filter"});return}Q.current=Un.to(U.current,{opacity:0,filter:"blur(8px)",duration:.14,ease:"power1.in",onComplete:s(()=>d(K),"onComplete")})}});function mt(K){location.hash!==`#${K}`&&history.pushState(null,"",`#${K}`),nt(K)}s(mt,"selectView"),ut.useEffect(()=>{const K=s(()=>nt(w0()),"restore");return addEventListener("popstate",K),addEventListener("hashchange",K),()=>{removeEventListener("popstate",K),removeEventListener("hashchange",K)}},[nt]),ut.useEffect(()=>{var K;(K=V.current)==null||K.scrollTo({top:0}),L.current&&L.current.getBoundingClientRect().top<-20&&L.current.scrollIntoView({block:"start"})},[o]),eu(()=>{const K=U.current;if(!K)return;const T=K.querySelectorAll("[data-gd-count]");if(Un.set(K,{clearProps:"opacity,filter"}),$){T.forEach(lt=>{lt.textContent=Of[lt.dataset.format](Number(lt.dataset.gdCount))});return}const B=Un.timeline({defaults:{ease:"power3.out"}});B.fromTo(K,{opacity:.55,filter:"blur(5px)"},{opacity:1,filter:"blur(0px)",clearProps:"opacity,filter",duration:.32},0),B.from("[data-gd-enter]",{y:18,opacity:0,stagger:.045,duration:.5,clearProps:"transform,opacity"},.035);const W=K.querySelectorAll(".gd-stack-bar"),F=K.querySelector(".gd-line-reveal"),tt=K.querySelector(".gd-donut-draw"),ot=K.querySelectorAll(".gd-fill");W.length&&B.from(W,{scaleY:0,stagger:.034,duration:.46,clearProps:"transform"},.17),F&&B.fromTo(F,{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0% 0 0)",duration:.74,clearProps:"clipPath"},.14),tt&&B.fromTo(tt,{attr:{"stroke-dasharray":"0 100"}},{attr:{"stroke-dasharray":"100 0"},duration:.76},.16),ot.length&&B.from(ot,{scaleX:0,duration:.58,stagger:.045,clearProps:"transform"},.18),T.forEach((lt,de)=>{const Rt=Number(lt.dataset.gdCount),na=Of[lt.dataset.format],Ln={value:0};B.to(Ln,{value:Rt,duration:.75,onUpdate:s(()=>{lt.textContent=na(Ln.value)},"onUpdate")},.09+de*.02)})},{scope:U,dependencies:[o,p,$],revertOnUpdate:!0});const ct=Cr.find(K=>K.id===o),ft=typeof O=="object"&&O?S.find(K=>K.id===O.itemId):void 0,bt=S.filter(K=>K.status==="Needs review").length,ht=s(()=>N(null),"close"),C=s(K=>N({itemId:K.id}),"inspect"),Z=s(()=>{const K=kr[p];D0(`atlas-trends-${p.replace(" ","-")}.csv`,[["Period ending","Revenue (USD)","Operating costs (USD)"],...K.axis.map((T,B)=>[T,Math.round(K.collected[B]*1e3),Math.round(K.costs[B]*1e3)])])},"downloadReport"),I=s(()=>D0("atlas-operations.csv",[["ID","Workflow","System","Owner","Status","Time"],...S.map(K=>[K.id,K.name,K.tool,K.owner,K.status,K.timestamp])]),"downloadWork");return <div className="gd-app" data-theme={z} ref={L} style={{"--gd-panel-frost":Math.max(0,Math.min(36,i))+"px"}}>
    <style>{$_}</style>
    <img className="gd-background" src={g} alt="" aria-hidden="true" fetchPriority="high" />
    <div className="gd-surround">
      <header className="gd-top">
        <div className="gd-brand">
          <span className="gd-logo" aria-hidden="true">
            <svg viewBox="0 0 28 28" fill="none">
              <path d="m5 22 7.4-16h3.2L23 22h-4l-5-11.4L9 22H5Z" fill="currentColor" />
              <path d="M10 18h8l1.4 3h-10.8l1.4-3Z" fill="currentColor" />
            </svg>
          </span>
          <div>
            <strong>{r}</strong>
            <small>Workspace</small>
          </div>
        </div>
        <button type="button" className="gd-ask" aria-label={"Search "+r+" views"} onClick={s(()=>N("search"),"onClick")}>
          <span className="gd-orb" aria-hidden="true" />
          <span key={o} className="gd-prompt">{ct.prompt}</span>
          <Nf aria-hidden="true" className="gd-ask-search" />
        </button>
        <div className="gd-top-actions">
          <button title={z==="light"?"Switch to dark theme":"Switch to light theme"} type="button" className="gd-icon-button" aria-label={z==="light"?"Switch to dark theme":"Switch to light theme"} onClick={s(()=>M(z==="light"?"dark":"light"),"onClick")}>{z==="light"?<hy aria-hidden="true" />:<_y aria-hidden="true" />}</button>
          <button type="button" className="gd-icon-button gd-notices" aria-label="Notifications" onClick={s(()=>{H(!0),N("notifications")},"onClick")}>
            <i0 aria-hidden="true" />
            {!Y&&bt>0&&<i aria-hidden="true" />}
          </button>
        </div>
      </header>
      <div className="gd-stage-wrap">
        <Dock active={h} side={!0} select={mt} />
        <main className="gd-stage">
          <div className="gd-stage-scroll" ref={V}>
            <header className="gd-view-head">
              <div>
                <h1>{ct.label}</h1>
                <p>{ct.description}</p>
              </div>
              <div className="gd-view-actions">
                {o!=="operations"&&<div className="gd-period" role="group" aria-label="Reporting period">
                    {W_.map(K=><button key={K} type="button" aria-pressed={K===p} onClick={s(()=>y(K),"onClick")}>{K}</button>)}
                  </div>}
                {(o==="operations"||o==="trends")&&<button type="button" className="gd-primary gd-export" onClick={o==="operations"?I:Z}>
                    <Yv aria-hidden="true" />
                    Export CSV
                  </button>}
              </div>
            </header>
            <div key={o} className="gd-content" ref={U} data-view={o}>
              {o==="command"&&<CommandView period={p} open={mt} />}
              {(o==="trends"||o==="metrics")&&<AnalyticsView period={p} type={o} download={Z} />}
              {o==="operations"&&<OperationsView work={S} inspect={C} />}
            </div>
          </div>
        </main>
        <Dock active={h} select={mt} />
      </div>
      <footer className="gd-footer">
        <span>Sample workspace</span>
        {l&&<a href={l.href} target="_blank" rel="noreferrer">
            {l.label}
            <Li aria-hidden="true" />
          </a>}
      </footer>
    </div>
    {O==="search"&&<QuickActions workspaceName={r} select={mt} close={ht} />}
    {O==="notifications"&&<Dialog title="Notifications" close={ht}>
        <div className="gd-quick-list">
          {S.filter(K=>K.status==="Needs review").map(K=><button key={K.id} type="button" onClick={s(()=>{mt("operations"),C(K)},"onClick")}>
              <i0 aria-hidden="true" />
              <div>
                <strong>{K.name}</strong>
                <small>{K.description}</small>
              </div>
              <U0 aria-hidden="true" />
            </button>)}
          {bt===0&&<p className="gd-empty">You’re all caught up.</p>}
        </div>
      </Dialog>}
    {ft&&<Dialog key={ft.id} title={ft.name} close={ht}>
        <Badge status={ft.status} />
        <p className="gd-work-dialog-description">{ft.description}</p>
        <dl className="gd-work-facts">
          <div>
            <dt>System</dt>
            <dd>{ft.tool}</dd>
          </div>
          <div>
            <dt>Owner</dt>
            <dd>{ft.owner}</dd>
          </div>
          <div>
            <dt>Reference</dt>
            <dd>{ft.id}</dd>
          </div>
        </dl>
        {ft.status==="Needs review"&&<button type="button" className="gd-primary" onClick={s(()=>{k(K=>K.map(T=>T.id===ft.id?{...T,status:"Scheduled"}:T)),ht()},"onClick")}>
            Mark reviewed 
            <ey aria-hidden="true" />
          </button>}
      </Dialog>}
  </div>}

const ox={workspaceName:"ATLAS",panelFrost:12};

export function useWorkspaceTheme(){const[g,l]=ut.useState(!1);return ut.useEffect(()=>{const r=document.documentElement,i=matchMedia("(prefers-color-scheme: dark)"),c=s(()=>{r.classList.contains("dark")||r.dataset.theme==="dark"?l(!0):r.classList.contains("light")||r.dataset.theme==="light"?l(!1):l(i.matches)},"update"),o=new MutationObserver(c);return o.observe(r,{attributes:!0,attributeFilter:["class","data-theme"]}),i.addEventListener("change",c),c(),()=>{o.disconnect(),i.removeEventListener("change",c)}},[]),g}

export function GlassyDashboardDemo(g={}){const l={...ox,...g},r=dx();return <>
    <style>#root .w-screen:has(.gd-app) {'{'{'}'} width: 100%; min-width: 0; {'}'}</style>
    <GlassyDashboard workspaceName={l.workspaceName} panelFrost={l.panelFrost} initialTheme={r?"dark":"light"} />
  </>}

export function App(){const l=new URL(window.location.href).searchParams.get("theme");return <Tv defaultTheme={l||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </Tv>}
