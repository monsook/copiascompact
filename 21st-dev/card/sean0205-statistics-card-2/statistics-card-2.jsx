/**
 * Statistics Card 2 (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: sean0205
 * Source: https://21st.dev/@sean0205/components/statistics-card-2
 * Detected Dependencies: react, react-dom, lucide-react, @radix-ui/react-primitives, next-themes
 * Discovered Symbols: getOpenState, isIndeterminate, getCheckedState, focusFirst, wrapArray, getNextMatch, isPointInPolygon, isPointerInGraceArea, whenMouse, Badge, Button, Card, CardHeader, CardContent, CardToolbar, CardTitle, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, formatNumber, StatisticCard2
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

xs.displayName=bS;

var Ss="MenuPortal",[xS,bg]=ba(Ss,{forceMount:void 0}),xg=i(l=>{const{__scopeMenu:u,forceMount:s,children:c,container:f}=l,m=xa(Ss,u);return <xS scope={u} forceMount={s}><Rr present={s||m.open}><Nh asChild={!0} container={f}>{c}</Nh></Rr></xS>},"MenuPortal");

xg.displayName=Ss;

var jt="MenuContent",[SS,Es]=ba(jt),Sg=w.forwardRef((l,u)=>{const s=bg(jt,l.__scopeMenu),{forceMount:c=s.forceMount,...f}=l,m=xa(jt,l.__scopeMenu),h=Nr(jt,l.__scopeMenu);return <wr.Provider scope={l.__scopeMenu}>
    <Rr present={c||m.open}>
      <wr.Slot scope={l.__scopeMenu}>{h.modal?<ES {...f} ref={u} />:<wS {...f} ref={u} />}</wr.Slot>
    </Rr>
  </wr.Provider>}),ES=w.forwardRef((l,u)=>{const s=xa(jt,l.__scopeMenu),c=w.useRef(null),f=mt(u,c);return w.useEffect(()=>{const m=c.current;if(m)return O1(m)},[]),<ws {...l} ref={f} trapFocus={s.open} disableOutsidePointerEvents={s.open} disableOutsideScroll={!0} onFocusOutside={Me(l.onFocusOutside,m=>m.preventDefault(),{checkForDefaultPrevented:!1})} onDismiss={i(()=>s.onOpenChange(!1),"onDismiss")} />}),wS=w.forwardRef((l,u)=>{const s=xa(jt,l.__scopeMenu);return <ws {...l} ref={u} trapFocus={!1} disableOutsidePointerEvents={!1} disableOutsideScroll={!1} onDismiss={i(()=>s.onOpenChange(!1),"onDismiss")} />}),AS=xr("MenuContent.ScrollLock"),ws=w.forwardRef((l,u)=>{const{__scopeMenu:s,loop:c=!1,trapFocus:f,onOpenAutoFocus:m,onCloseAutoFocus:h,disableOutsidePointerEvents:p,onEntryFocus:y,onEscapeKeyDown:g,onPointerDownOutside:b,onFocusOutside:S,onInteractOutside:M,onDismiss:O,disableOutsideScroll:H,...R}=l,j=xa(jt,s),k=Nr(jt,s),J=ho(s),V=pg(s),Q=hS(s),[X,ee]=w.useState(null),W=w.useRef(null),K=mt(u,W,j.onContentChange),ue=w.useRef(0),he=w.useRef(""),we=w.useRef(0),se=w.useRef(null),Ee=w.useRef("right"),ye=w.useRef(0),me=H?Gh:w.Fragment,N=H?{as:AS,allowPinchZoom:!0}:void 0,Z=i(F=>{var de,Te;const E=he.current+F,G=Q().filter(je=>!je.disabled),P=document.activeElement,$=(de=G.find(je=>je.ref.current===P))==null?void 0:de.textValue,I=G.map(je=>je.textValue),fe=HS(I,E,$),re=(Te=G.find(je=>je.textValue===fe))==null?void 0:Te.ref.current;i(function je(ot){he.current=ot,window.clearTimeout(ue.current),ot!==""&&(ue.current=window.setTimeout(()=>je(""),1e3))},"updateSearch")(E),re&&setTimeout(()=>re.focus())},"handleTypeaheadSearch");w.useEffect(()=>()=>window.clearTimeout(ue.current),[]),Vb();const B=w.useCallback(F=>{var G,P;return Ee.current===((G=se.current)==null?void 0:G.side)&&LS(F,(P=se.current)==null?void 0:P.area)},[]);return <SS scope={s} searchRef={he} onItemEnter={w.useCallback(F=>{B(F)&&F.preventDefault()},[B])} onItemLeave={w.useCallback(F=>{var E;B(F)||((E=W.current)==null||E.focus(),ee(null))},[B])} onTriggerLeave={w.useCallback(F=>{B(F)&&F.preventDefault()},[B])} pointerGraceTimerRef={we} onPointerGraceIntentChange={w.useCallback(F=>{se.current=F},[])}>
    <requestHostTimeout {...N}>
      <Oh asChild={!0} trapped={f} onMountAutoFocus={Me(m,F=>{var E;F.preventDefault(),(E=W.current)==null||E.focus({preventScroll:!0})})} onUnmountAutoFocus={h}>
        <Rh asChild={!0} disableOutsidePointerEvents={p} onEscapeKeyDown={g} onPointerDownOutside={b} onFocusOutside={S} onInteractOutside={M} onDismiss={O}>
          <cS asChild={!0} {...V} dir={k.dir} orientation="vertical" loop={c} currentTabStopId={X} onCurrentTabStopIdChange={ee} onEntryFocus={Me(y,F=>{k.isUsingKeyboardRef.current||F.preventDefault()})} preventScrollOnEntryFocus={!0}>
            <Wx role="menu" aria-orientation="vertical" data-state={Bg(j.open)} data-radix-menu-content="" dir={k.dir} {...J} {...R} ref={K} style={{outline:"none",...R.style}} onKeyDown={Me(R.onKeyDown,F=>{const G=F.target.closest("[data-radix-menu-content]")===F.currentTarget,P=F.ctrlKey||F.altKey||F.metaKey,$=F.key.length===1;G&&(F.key==="Tab"&&F.preventDefault(),!P&&$&&Z(F.key));const I=W.current;if(F.target!==I||!dS.includes(F.key))return;F.preventDefault();const re=Q().filter(de=>!de.disabled).map(de=>de.ref.current);hg.includes(F.key)&&re.reverse(),US(re)})} onBlur={Me(l.onBlur,F=>{F.currentTarget.contains(F.target)||(window.clearTimeout(ue.current),he.current="")})} onPointerMove={Me(l.onPointerMove,Ar(F=>{const E=F.target,G=ye.current!==F.clientX;if(F.currentTarget.contains(E)&&G){const P=F.clientX>ye.current?"right":"left";Ee.current=P,ye.current=F.clientX}}))} />
          </cS>
        </Rh>
      </Oh>
    </requestHostTimeout>
  </SS>});

Sg.displayName=jt;

var MS="MenuGroup",As=w.forwardRef((l,u)=>{const{__scopeMenu:s,...c}=l;return <rt.div role="group" {...c} ref={u} />});

As.displayName=MS;

var TS="MenuLabel",Eg=w.forwardRef((l,u)=>{const{__scopeMenu:s,...c}=l;return <rt.div {...c} ref={u} />});

Eg.displayName=TS;

var oo="MenuItem",lh="menu.itemSelect",go=w.forwardRef((l,u)=>{const{disabled:s=!1,onSelect:c,...f}=l,m=w.useRef(null),h=Nr(oo,l.__scopeMenu),p=Es(oo,l.__scopeMenu),y=mt(u,m),g=w.useRef(!1),b=i(()=>{const S=m.current;if(!s&&S){const M=new CustomEvent(lh,{bubbles:!0,cancelable:!0});S.addEventListener(lh,O=>c==null?void 0:c(O),{once:!0}),Eh(S,M),M.defaultPrevented?g.current=!1:h.onClose()}},"handleSelect");return <wg {...f} ref={y} disabled={s} onClick={Me(l.onClick,b)} onPointerDown={i(S=>{var M;(M=l.onPointerDown)==null||M.call(l,S),g.current=!0},"onPointerDown")} onPointerUp={Me(l.onPointerUp,S=>{var M;g.current||(M=S.currentTarget)==null||M.click()})} onKeyDown={Me(l.onKeyDown,S=>{const M=p.searchRef.current!=="";s||M&&S.key===" "||is.includes(S.key)&&(S.currentTarget.click(),S.preventDefault())})} />});

go.displayName=oo;

var wg=w.forwardRef((l,u)=>{const{__scopeMenu:s,disabled:c=!1,textValue:f,...m}=l,h=Es(oo,s),p=pg(s),y=w.useRef(null),g=mt(u,y),[b,S]=w.useState(!1),[M,O]=w.useState("");return w.useEffect(()=>{const H=y.current;H&&O((H.textContent??"").trim())},[m.children]),<wr.ItemSlot scope={s} disabled={c} textValue={f??M}>
    <sS asChild={!0} {...p} focusable={!c}>
      <rt.div role="menuitem" data-highlighted={b?"":void 0} aria-disabled={c||void 0} data-disabled={c?"":void 0} {...m} ref={g} onPointerMove={Me(l.onPointerMove,Ar(H=>{c?h.onItemLeave(H):(h.onItemEnter(H),H.defaultPrevented||H.currentTarget.focus({preventScroll:!0}))}))} onPointerLeave={Me(l.onPointerLeave,Ar(H=>h.onItemLeave(H)))} onFocus={Me(l.onFocus,()=>S(!0))} onBlur={Me(l.onBlur,()=>S(!1))} />
    </sS>
  </wr.ItemSlot>}),RS="MenuCheckboxItem",Ag=w.forwardRef((l,u)=>{const{checked:s=!1,onCheckedChange:c,...f}=l;return <Og scope={l.__scopeMenu} checked={s}>
    <go role="menuitemcheckbox" aria-checked={uo(s)?"mixed":s} {...f} ref={u} data-state={Ts(s)} onSelect={Me(f.onSelect,()=>c==null?void 0:c(uo(s)?!0:!s),{checkForDefaultPrevented:!1})} />
  </Og>});

Ag.displayName=RS;

var Mg="MenuRadioGroup",[_S,OS]=ba(Mg,{value:void 0,onValueChange:i(()=>{},"onValueChange")}),Tg=w.forwardRef((l,u)=>{const{value:s,onValueChange:c,...f}=l,m=bn(c);return <_S scope={l.__scopeMenu} value={s} onValueChange={m}><As {...f} ref={u} /></_S>});

Tg.displayName=Mg;

var Rg="MenuRadioItem",_g=w.forwardRef((l,u)=>{const{value:s,...c}=l,f=OS(Rg,l.__scopeMenu),m=s===f.value;return <Og scope={l.__scopeMenu} checked={m}>
    <go role="menuitemradio" aria-checked={m} {...c} ref={u} data-state={Ts(m)} onSelect={Me(c.onSelect,()=>{var h;return(h=f.onValueChange)==null?void 0:h.call(f,s)},{checkForDefaultPrevented:!1})} />
  </Og>});

_g.displayName=Rg;

var Ms="MenuItemIndicator",[Og,CS]=ba(Ms,{checked:!1}),Cg=w.forwardRef((l,u)=>{const{__scopeMenu:s,forceMount:c,...f}=l,m=CS(Ms,s);return <Rr present={c||uo(m.checked)||m.checked===!0}><rt.span {...f} ref={u} data-state={Ts(m.checked)} /></Rr>});

Cg.displayName=Ms;

var NS="MenuSeparator",Ng=w.forwardRef((l,u)=>{const{__scopeMenu:s,...c}=l;return <rt.div role="separator" aria-orientation="horizontal" {...c} ref={u} />});

Ng.displayName=NS;

var DS="MenuArrow",Dg=w.forwardRef((l,u)=>{const{__scopeMenu:s,...c}=l,f=ho(s);return <Px {...f} {...c} ref={u} />});

Dg.displayName=DS;

var zS="MenuSub",[gE,zg]=ba(zS),br="MenuSubTrigger",Ug=w.forwardRef((l,u)=>{const s=xa(br,l.__scopeMenu),c=Nr(br,l.__scopeMenu),f=zg(br,l.__scopeMenu),m=Es(br,l.__scopeMenu),h=w.useRef(null),{pointerGraceTimerRef:p,onPointerGraceIntentChange:y}=m,g={__scopeMenu:l.__scopeMenu},b=w.useCallback(()=>{h.current&&window.clearTimeout(h.current),h.current=null},[]);return w.useEffect(()=>b,[b]),w.useEffect(()=>{const S=p.current;return()=>{window.clearTimeout(S),y(null)}},[p,y]),<xs asChild={!0} {...g}>
    <wg id={f.triggerId} aria-haspopup="menu" aria-expanded={s.open} aria-controls={f.contentId} data-state={Bg(s.open)} {...l} ref={co(u,f.onTriggerChange)} onClick={i(S=>{var M;(M=l.onClick)==null||M.call(l,S),!(l.disabled||S.defaultPrevented)&&(S.currentTarget.focus(),s.open||s.onOpenChange(!0))},"onClick")} onPointerMove={Me(l.onPointerMove,Ar(S=>{m.onItemEnter(S),!S.defaultPrevented&&!l.disabled&&!s.open&&!h.current&&(m.onPointerGraceIntentChange(null),h.current=window.setTimeout(()=>{s.onOpenChange(!0),b()},100))}))} onPointerLeave={Me(l.onPointerLeave,Ar(S=>{var O,H;b();const M=(O=s.content)==null?void 0:O.getBoundingClientRect();if(M){const R=(H=s.content)==null?void 0:H.dataset.side,j=R==="right",k=j?-5:5,J=M[j?"left":"right"],V=M[j?"right":"left"];m.onPointerGraceIntentChange({area:[{x:S.clientX+k,y:S.clientY},{x:J,y:M.top},{x:V,y:M.top},{x:V,y:M.bottom},{x:J,y:M.bottom}],side:R}),window.clearTimeout(p.current),p.current=window.setTimeout(()=>m.onPointerGraceIntentChange(null),300)}else{if(m.onTriggerLeave(S),S.defaultPrevented)return;m.onPointerGraceIntentChange(null)}}))} onKeyDown={Me(l.onKeyDown,S=>{var O;const M=m.searchRef.current!=="";l.disabled||M&&S.key===" "||mS[c.dir].includes(S.key)&&(s.onOpenChange(!0),(O=s.content)==null||O.focus(),S.preventDefault())})} />
  </xs>});

Ug.displayName=br;

var jg="MenuSubContent",Hg=w.forwardRef((l,u)=>{const s=bg(jt,l.__scopeMenu),{forceMount:c=s.forceMount,...f}=l,m=xa(jt,l.__scopeMenu),h=Nr(jt,l.__scopeMenu),p=zg(jg,l.__scopeMenu),y=w.useRef(null),g=mt(u,y);return <wr.Provider scope={l.__scopeMenu}>
    <Rr present={c||m.open}>
      <wr.Slot scope={l.__scopeMenu}>
        <ws id={p.contentId} aria-labelledby={p.triggerId} {...f} ref={g} align="start" side={h.dir==="rtl"?"left":"right"} disableOutsidePointerEvents={!1} disableOutsideScroll={!1} trapFocus={!1} onOpenAutoFocus={i(b=>{var S;h.isUsingKeyboardRef.current&&((S=y.current)==null||S.focus()),b.preventDefault()},"onOpenAutoFocus")} onCloseAutoFocus={i(b=>b.preventDefault(),"onCloseAutoFocus")} onFocusOutside={Me(l.onFocusOutside,b=>{b.target!==p.trigger&&m.onOpenChange(!1)})} onEscapeKeyDown={Me(l.onEscapeKeyDown,b=>{h.onClose(),b.preventDefault()})} onKeyDown={Me(l.onKeyDown,b=>{var O;const S=b.currentTarget.contains(b.target),M=vS[h.dir].includes(b.key);S&&M&&(m.onOpenChange(!1),(O=p.trigger)==null||O.focus(),b.preventDefault())})} />
      </wr.Slot>
    </Rr>
  </wr.Provider>});

Hg.displayName=jg;

export function getOpenState(l){return l?"open":"closed"}

export function isIndeterminate(l){return l==="indeterminate"}

export function getCheckedState(l){return uo(l)?"indeterminate":l?"checked":"unchecked"}

export function focusFirst(l){const u=document.activeElement;for(const s of l)if(s===u||(s.focus(),document.activeElement!==u))return}

export function wrapArray(l,u){return l.map((s,c)=>l[(u+c)%l.length])}

export function getNextMatch(l,u,s){const f=u.length>1&&Array.from(u).every(g=>g===u[0])?u[0]:u,m=s?l.indexOf(s):-1;let h=jS(l,Math.max(m,0));f.length===1&&(h=h.filter(g=>g!==s));const y=h.find(g=>g.toLowerCase().startsWith(f.toLowerCase()));return y!==s?y:void 0}

export function isPointInPolygon(l,u){const{x:s,y:c}=l;let f=!1;for(let m=0,h=u.length-1;m<u.length;h=m++){const p=u[m],y=u[h],g=p.x,b=p.y,S=y.x,M=y.y;b>c!=M>c&&s<(S-g)*(c-b)/(M-b)+g&&(f=!f)}return f}

export function isPointerInGraceArea(l,u){if(!u)return!1;const s={x:l.clientX,y:l.clientY};return BS(s,u)}

export function whenMouse(l){return u=>u.pointerType==="mouse"?l(u):void 0}

var GS=yg,kS=xs,YS=xg,qS=Sg,VS=As,XS=Eg,QS=go,ZS=Ag,KS=Tg,JS=_g,$S=Cg,FS=Ng,WS=Dg,PS=Ug,IS=Hg,po="DropdownMenu",[e2,pE]=Tr(po,[gg]),it=gg(),[t2,Lg]=e2(po),Gg=i(l=>{const{__scopeDropdownMenu:u,children:s,dir:c,open:f,defaultOpen:m,onOpenChange:h,modal:p=!0}=l,y=it(u),g=w.useRef(null),[b,S]=Ah({prop:f,defaultProp:m??!1,onChange:h,caller:po});return <t2 scope={u} triggerId={Ic()} triggerRef={g} contentId={Ic()} open={b} onOpenChange={S} onOpenToggle={w.useCallback(()=>S(M=>!M),[S])} modal={p}><GS {...y} open={b} onOpenChange={S} dir={c} modal={p}>{s}</GS></t2>},"DropdownMenu$1");

Gg.displayName=po;

var kg="DropdownMenuTrigger",Yg=w.forwardRef((l,u)=>{const{__scopeDropdownMenu:s,disabled:c=!1,...f}=l,m=Lg(kg,s),h=it(s);return <kS asChild={!0} {...h}>
    <rt.button type="button" id={m.triggerId} aria-haspopup="menu" aria-expanded={m.open} aria-controls={m.open?m.contentId:void 0} data-state={m.open?"open":"closed"} data-disabled={c?"":void 0} disabled={c} {...f} ref={co(u,m.triggerRef)} onPointerDown={Me(l.onPointerDown,p=>{!c&&p.button===0&&p.ctrlKey===!1&&(m.onOpenToggle(),m.open||p.preventDefault())})} onKeyDown={Me(l.onKeyDown,p=>{c||(["Enter"," "].includes(p.key)&&m.onOpenToggle(),p.key==="ArrowDown"&&m.onOpenChange(!0),["Enter"," ","ArrowDown"].includes(p.key)&&p.preventDefault())})} />
  </kS>});

Yg.displayName=kg;

var n2="DropdownMenuPortal",qg=i(l=>{const{__scopeDropdownMenu:u,...s}=l,c=it(u);return <YS {...c} {...s} />},"DropdownMenuPortal");

qg.displayName=n2;

var Vg="DropdownMenuContent",Xg=w.forwardRef((l,u)=>{const{__scopeDropdownMenu:s,...c}=l,f=Lg(Vg,s),m=it(s),h=w.useRef(!1);return <qS id={f.contentId} aria-labelledby={f.triggerId} {...m} {...c} ref={u} onCloseAutoFocus={Me(l.onCloseAutoFocus,p=>{var y;h.current||(y=f.triggerRef.current)==null||y.focus(),h.current=!1,p.preventDefault()})} onInteractOutside={Me(l.onInteractOutside,p=>{const y=p.detail.originalEvent,g=y.button===0&&y.ctrlKey===!0,b=y.button===2||g;(!f.modal||b)&&(h.current=!0)})} style={{...l.style,"--radix-dropdown-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-dropdown-menu-content-available-width":"var(--radix-popper-available-width)","--radix-dropdown-menu-content-available-height":"var(--radix-popper-available-height)","--radix-dropdown-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-dropdown-menu-trigger-height":"var(--radix-popper-anchor-height)"}} />});

Xg.displayName=Vg;

var a2="DropdownMenuGroup",l2=w.forwardRef((l,u)=>{const{__scopeDropdownMenu:s,...c}=l,f=it(s);return <VS {...f} {...c} ref={u} />});

l2.displayName=a2;

var r2="DropdownMenuLabel",i2=w.forwardRef((l,u)=>{const{__scopeDropdownMenu:s,...c}=l,f=it(s);return <XS {...f} {...c} ref={u} />});

i2.displayName=r2;

var o2="DropdownMenuItem",Qg=w.forwardRef((l,u)=>{const{__scopeDropdownMenu:s,...c}=l,f=it(s);return <QS {...f} {...c} ref={u} />});

Qg.displayName=o2;

var u2="DropdownMenuCheckboxItem",c2=w.forwardRef((l,u)=>{const{__scopeDropdownMenu:s,...c}=l,f=it(s);return <ZS {...f} {...c} ref={u} />});

c2.displayName=u2;

var s2="DropdownMenuRadioGroup",f2=w.forwardRef((l,u)=>{const{__scopeDropdownMenu:s,...c}=l,f=it(s);return <KS {...f} {...c} ref={u} />});

f2.displayName=s2;

var d2="DropdownMenuRadioItem",m2=w.forwardRef((l,u)=>{const{__scopeDropdownMenu:s,...c}=l,f=it(s);return <JS {...f} {...c} ref={u} />});

m2.displayName=d2;

var v2="DropdownMenuItemIndicator",h2=w.forwardRef((l,u)=>{const{__scopeDropdownMenu:s,...c}=l,f=it(s);return <$S {...f} {...c} ref={u} />});

h2.displayName=v2;

var g2="DropdownMenuSeparator",Zg=w.forwardRef((l,u)=>{const{__scopeDropdownMenu:s,...c}=l,f=it(s);return <FS {...f} {...c} ref={u} />});

Zg.displayName=g2;

var p2="DropdownMenuArrow",y2=w.forwardRef((l,u)=>{const{__scopeDropdownMenu:s,...c}=l,f=it(s);return <WS {...f} {...c} ref={u} />});

y2.displayName=p2;

var b2="DropdownMenuSubTrigger",x2=w.forwardRef((l,u)=>{const{__scopeDropdownMenu:s,...c}=l,f=it(s);return <PS {...f} {...c} ref={u} />});

x2.displayName=b2;

var S2="DropdownMenuSubContent",E2=w.forwardRef((l,u)=>{const{__scopeDropdownMenu:s,...c}=l,f=it(s);return <IS {...f} {...c} ref={u} style={{...l.style,"--radix-dropdown-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-dropdown-menu-content-available-width":"var(--radix-popper-available-width)","--radix-dropdown-menu-content-available-height":"var(--radix-popper-available-height)","--radix-dropdown-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-dropdown-menu-trigger-height":"var(--radix-popper-anchor-height)"}} />});

E2.displayName=S2;

var w2=Gg,A2=Yg,M2=qg,T2=Xg,R2=Qg,_2=Zg;

const O2=Mr("inline-flex items-center justify-center border border-transparent font-medium focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 [&_svg]:-ms-px [&_svg]:shrink-0",{variants:{variant:{primary:"bg-primary text-primary-foreground",secondary:"bg-secondary text-secondary-foreground",success:"bg-[var(--color-success-accent,var(--color-green-500))] text-[var(--color-success-foreground,var(--color-white))]",warning:"bg-[var(--color-warning-accent,var(--color-yellow-500))] text-[var(--color-warning-foreground,var(--color-white))]",info:"bg-[var(--color-info-accent,var(--color-violet-500))] text-[var(--color-info-foreground,var(--color-white))]",outline:"bg-transparent border border-border text-secondary-foreground",destructive:"bg-destructive text-destructive-foreground"},appearance:{default:"",light:"",outline:"",ghost:"border-transparent bg-transparent"},disabled:{true:"opacity-50 pointer-events-none"},size:{lg:"rounded-md px-[0.5rem] h-7 min-w-7 gap-1.5 text-xs [&_svg]:size-3.5",md:"rounded-md px-[0.45rem] h-6 min-w-6 gap-1.5 text-xs [&_svg]:size-3.5 ",sm:"rounded-sm px-[0.325rem] h-5 min-w-5 gap-1 text-[0.6875rem] leading-[0.75rem] [&_svg]:size-3",xs:"rounded-sm px-[0.25rem] h-4 min-w-4 gap-1 text-[0.625rem] leading-[0.5rem] [&_svg]:size-3"},shape:{default:"",circle:"rounded-full"}},compoundVariants:[{variant:"primary",appearance:"light",className:"text-[var(--color-primary-accent,var(--color-blue-700))] bg-[var(--color-primary-soft,var(--color-blue-50))] dark:bg-[var(--color-primary-soft,var(--color-blue-950))] dark:text-[var(--color-primary-soft,var(--color-blue-600))]"},{variant:"secondary",appearance:"light",className:"bg-secondary dark:bg-secondary/50 text-secondary-foreground"},{variant:"success",appearance:"light",className:"text-[var(--color-success-accent,var(--color-green-800))] bg-[var(--color-success-soft,var(--color-green-100))] dark:bg-[var(--color-success-soft,var(--color-green-950))] dark:text-[var(--color-success-soft,var(--color-green-600))]"},{variant:"warning",appearance:"light",className:"text-[var(--color-warning-accent,var(--color-yellow-700))] bg-[var(--color-warning-soft,var(--color-yellow-100))] dark:bg-[var(--color-warning-soft,var(--color-yellow-950))] dark:text-[var(--color-warning-soft,var(--color-yellow-600))]"},{variant:"info",appearance:"light",className:"text-[var(--color-info-accent,var(--color-violet-700))] bg-[var(--color-info-soft,var(--color-violet-100))] dark:bg-[var(--color-info-soft,var(--color-violet-950))] dark:text-[var(--color-info-soft,var(--color-violet-400))]"},{variant:"destructive",appearance:"light",className:"text-[var(--color-destructive-accent,var(--color-red-700))] bg-[var(--color-destructive-soft,var(--color-red-50))] dark:bg-[var(--color-destructive-soft,var(--color-red-950))] dark:text-[var(--color-destructive-soft,var(--color-red-600))]"},{variant:"primary",appearance:"outline",className:"text-[var(--color-primary-accent,var(--color-blue-700))] border-[var(--color-primary-soft,var(--color-blue-100))] bg-[var(--color-primary-soft,var(--color-blue-50))] dark:bg-[var(--color-primary-soft,var(--color-blue-950))] dark:border-[var(--color-primary-soft,var(--color-blue-900))] dark:text-[var(--color-primary-soft,var(--color-blue-600))]"},{variant:"success",appearance:"outline",className:"text-[var(--color-success-accent,var(--color-green-700))] border-[var(--color-success-soft,var(--color-green-200))] bg-[var(--color-success-soft,var(--color-green-50))] dark:bg-[var(--color-success-soft,var(--color-green-950))] dark:border-[var(--color-success-soft,var(--color-green-900))] dark:text-[var(--color-success-soft,var(--color-green-600))]"},{variant:"warning",appearance:"outline",className:"text-[var(--color-warning-accent,var(--color-yellow-700))] border-[var(--color-warning-soft,var(--color-yellow-200))] bg-[var(--color-warning-soft,var(--color-yellow-50))] dark:bg-[var(--color-warning-soft,var(--color-yellow-950))] dark:border-[var(--color-warning-soft,var(--color-yellow-900))] dark:text-[var(--color-warning-soft,var(--color-yellow-600))]"},{variant:"info",appearance:"outline",className:"text-[var(--color-info-accent,var(--color-violet-700))] border-[var(--color-info-soft,var(--color-violet-100))] bg-[var(--color-info-soft,var(--color-violet-50))] dark:bg-[var(--color-info-soft,var(--color-violet-950))] dark:border-[var(--color-info-soft,var(--color-violet-900))] dark:text-[var(--color-info-soft,var(--color-violet-400))]"},{variant:"destructive",appearance:"outline",className:"text-[var(--color-destructive-accent,var(--color-red-700))] border-[var(--color-destructive-soft,var(--color-red-100))] bg-[var(--color-destructive-soft,var(--color-red-50))] dark:bg-[var(--color-destructive-soft,var(--color-red-950))] dark:border-[var(--color-destructive-soft,var(--color-red-900))] dark:text-[var(--color-destructive-soft,var(--color-red-600))]"},{variant:"primary",appearance:"ghost",className:"text-primary"},{variant:"secondary",appearance:"ghost",className:"text-secondary-foreground"},{variant:"success",appearance:"ghost",className:"text-[var(--color-success-accent,var(--color-green-500))]"},{variant:"warning",appearance:"ghost",className:"text-[var(--color-warning-accent,var(--color-yellow-500))]"},{variant:"info",appearance:"ghost",className:"text-[var(--color-info-accent,var(--color-violet-500))]"},{variant:"destructive",appearance:"ghost",className:"text-destructive"},{size:"lg",appearance:"ghost",className:"px-0"},{size:"md",appearance:"ghost",className:"px-0"},{size:"sm",appearance:"ghost",className:"px-0"},{size:"xs",appearance:"ghost",className:"px-0"}],defaultVariants:{variant:"primary",appearance:"default",size:"md"}});

export function Badge({className:l,variant:u,size:s,appearance:c,shape:f,asChild:m=!1,disabled:h,...p}){const y=m?Sh:"span";return <findCurrentFiberUsingSlowPath data-slot="badge" className={Pt(O2({variant:u,size:s,appearance:c,shape:f,disabled:h}),l)} {...p} />}

const N2=i(l=>l.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),"toKebabCase"),D2=i(l=>l.replace(/^([A-Z])|[\s-_]+(\w)/g,(u,s,c)=>c?c.toUpperCase():s.toLowerCase()),"toCamelCase"),rh=i(l=>{const u=D2(l);return u.charAt(0).toUpperCase()+u.slice(1)},"toPascalCase"),Kg=i((...l)=>l.filter((u,s,c)=>!!u&&u.trim()!==""&&c.indexOf(u)===s).join(" ").trim(),"mergeClasses"),z2=i(l=>{for(const u in l)if(u.startsWith("aria-")||u==="role"||u==="title")return!0},"hasA11yProp");

var U2={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};

const j2=w.forwardRef(({color:l="currentColor",size:u=24,strokeWidth:s=2,absoluteStrokeWidth:c,className:f="",children:m,iconNode:h,...p},y)=>w.createElement("svg",{ref:y,...U2,width:u,height:u,stroke:l,strokeWidth:c?Number(s)*24/Number(u):s,className:Kg("lucide",f),...!m&&!z2(p)&&{"aria-hidden":"true"},...p},[...h.map(([g,b])=>w.createElement(g,b)),...Array.isArray(m)?m:[m]]));

const Wn=i((l,u)=>{const s=w.forwardRef(({className:c,...f},m)=>w.createElement(j2,{ref:m,iconNode:u,className:Kg(`lucide-${N2(rh(l))}`,`lucide-${l}`,c),...f}));return s.displayName=rh(l),s},"createLucideIcon");

const H2=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],B2=Wn("arrow-down",H2);

const L2=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],G2=Wn("arrow-up",L2);

const k2=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],Y2=Wn("ellipsis",k2);

const q2=[["path",{d:"M12 17v5",key:"bb1du9"}],["path",{d:"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",key:"1nkz8b"}]],V2=Wn("pin",q2);

const X2=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Q2=Wn("settings",X2);

const Z2=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],K2=Wn("share-2",Z2);

const J2=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}]],$2=Wn("trash",J2);

const F2=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],W2=Wn("triangle-alert",F2),P2=Mr("cursor-pointer group whitespace-nowrap focus-visible:outline-hidden inline-flex items-center justify-center has-data-[arrow=true]:justify-between whitespace-nowrap text-sm font-medium ring-offset-background transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-60 [&_svg]:shrink-0",{variants:{variant:{primary:"bg-primary text-primary-foreground hover:bg-primary/90 data-[state=open]:bg-primary/90",mono:"bg-zinc-950 text-white dark:bg-zinc-300 dark:text-black hover:bg-zinc-950/90 dark:hover:bg-zinc-300/90 data-[state=open]:bg-zinc-950/90 dark:data-[state=open]:bg-zinc-300/90",destructive:"bg-destructive text-destructive-foreground hover:bg-destructive/90 data-[state=open]:bg-destructive/90",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/90 data-[state=open]:bg-secondary/90",outline:"bg-background text-accent-foreground border border-input hover:bg-accent data-[state=open]:bg-accent",dashed:"text-accent-foreground border border-input border-dashed bg-background hover:bg-accent hover:text-accent-foreground data-[state=open]:text-accent-foreground",ghost:"text-accent-foreground hover:bg-accent hover:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",dim:"text-muted-foreground hover:text-foreground data-[state=open]:text-foreground",foreground:"",inverse:""},appearance:{default:"",ghost:""},underline:{solid:"",dashed:""},underlined:{solid:"",dashed:""},size:{lg:"h-10 rounded-md px-4 text-sm gap-1.5 [&_svg:not([class*=size-])]:size-4",md:"h-8.5 rounded-md px-3 gap-1.5 text-[0.8125rem] leading-(--text-sm--line-height) [&_svg:not([class*=size-])]:size-4",sm:"h-7 rounded-md px-2.5 gap-1.25 text-xs [&_svg:not([class*=size-])]:size-3.5",icon:"size-8.5 rounded-md [&_svg:not([class*=size-])]:size-4 shrink-0"},autoHeight:{true:"",false:""},shape:{default:"",circle:"rounded-full"},mode:{default:"focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",icon:"focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",link:"text-primary h-auto p-0 bg-transparent rounded-none hover:bg-transparent data-[state=open]:bg-transparent",input:`
            justify-start font-normal hover:bg-background [&_svg]:transition-colors [&_svg]:hover:text-foreground data-[state=open]:bg-background 
            focus-visible:border-ring focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-ring/30 
            [[data-state=open]>&]:border-ring [[data-state=open]>&]:outline-hidden [[data-state=open]>&]:ring-[3px] 
            [[data-state=open]>&]:ring-ring/30 
            aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10 dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20
            in-data-[invalid=true]:border-destructive/60 in-data-[invalid=true]:ring-destructive/10  dark:in-data-[invalid=true]:border-destructive dark:in-data-[invalid=true]:ring-destructive/20
          `},placeholder:{true:"text-muted-foreground",false:""}},compoundVariants:[{variant:"ghost",mode:"default",className:"[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-60"},{variant:"outline",mode:"default",className:"[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-60"},{variant:"dashed",mode:"default",className:"[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-60"},{variant:"secondary",mode:"default",className:"[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-60"},{variant:"outline",mode:"input",className:"[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-60"},{variant:"outline",mode:"icon",className:"[&_svg:not([role=img]):not([class*=text-]):not([class*=opacity-])]:opacity-60"},{size:"md",autoHeight:!0,className:"h-auto min-h-8.5"},{size:"sm",autoHeight:!0,className:"h-auto min-h-7"},{size:"lg",autoHeight:!0,className:"h-auto min-h-10"},{variant:"primary",mode:"default",appearance:"default",className:"shadow-xs shadow-black/5"},{variant:"mono",mode:"default",appearance:"default",className:"shadow-xs shadow-black/5"},{variant:"secondary",mode:"default",appearance:"default",className:"shadow-xs shadow-black/5"},{variant:"outline",mode:"default",appearance:"default",className:"shadow-xs shadow-black/5"},{variant:"dashed",mode:"default",appearance:"default",className:"shadow-xs shadow-black/5"},{variant:"destructive",mode:"default",appearance:"default",className:"shadow-xs shadow-black/5"},{variant:"primary",mode:"icon",appearance:"default",className:"shadow-xs shadow-black/5"},{variant:"mono",mode:"icon",appearance:"default",className:"shadow-xs shadow-black/5"},{variant:"secondary",mode:"icon",appearance:"default",className:"shadow-xs shadow-black/5"},{variant:"outline",mode:"icon",appearance:"default",className:"shadow-xs shadow-black/5"},{variant:"dashed",mode:"icon",appearance:"default",className:"shadow-xs shadow-black/5"},{variant:"destructive",mode:"icon",appearance:"default",className:"shadow-xs shadow-black/5"},{variant:"primary",mode:"link",underline:"solid",className:"font-medium text-primary hover:text-primary/90 [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-solid"},{variant:"primary",mode:"link",underline:"dashed",className:"font-medium text-primary hover:text-primary/90 [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-dashed decoration-1"},{variant:"primary",mode:"link",underlined:"solid",className:"font-medium text-primary hover:text-primary/90 [&_svg:not([role=img]):not([class*=text-])]:opacity-60 underline underline-offset-4 decoration-solid"},{variant:"primary",mode:"link",underlined:"dashed",className:"font-medium text-primary hover:text-primary/90 [&_svg]:opacity-60 underline underline-offset-4 decoration-dashed decoration-1"},{variant:"inverse",mode:"link",underline:"solid",className:"font-medium text-inherit [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-solid"},{variant:"inverse",mode:"link",underline:"dashed",className:"font-medium text-inherit [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-dashed decoration-1"},{variant:"inverse",mode:"link",underlined:"solid",className:"font-medium text-inherit [&_svg:not([role=img]):not([class*=text-])]:opacity-60 underline underline-offset-4 decoration-solid"},{variant:"inverse",mode:"link",underlined:"dashed",className:"font-medium text-inherit [&_svg:not([role=img]):not([class*=text-])]:opacity-60 underline underline-offset-4 decoration-dashed decoration-1"},{variant:"foreground",mode:"link",underline:"solid",className:"font-medium text-foreground [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-solid"},{variant:"foreground",mode:"link",underline:"dashed",className:"font-medium text-foreground [&_svg:not([role=img]):not([class*=text-])]:opacity-60 hover:underline hover:underline-offset-4 hover:decoration-dashed decoration-1"},{variant:"foreground",mode:"link",underlined:"solid",className:"font-medium text-foreground [&_svg:not([role=img]):not([class*=text-])]:opacity-60 underline underline-offset-4 decoration-solid"},{variant:"foreground",mode:"link",underlined:"dashed",className:"font-medium text-foreground [&_svg:not([role=img]):not([class*=text-])]:opacity-60 underline underline-offset-4 decoration-dashed decoration-1"},{variant:"primary",appearance:"ghost",className:"bg-transparent text-primary/90 hover:bg-primary/5 data-[state=open]:bg-primary/5"},{variant:"destructive",appearance:"ghost",className:"bg-transparent text-destructive/90 hover:bg-destructive/5 data-[state=open]:bg-destructive/5"},{variant:"ghost",mode:"icon",className:"text-muted-foreground"},{size:"sm",mode:"icon",className:"w-7 h-7 p-0 [[&_svg:not([class*=size-])]:size-3.5"},{size:"md",mode:"icon",className:"w-8.5 h-8.5 p-0 [&_svg:not([class*=size-])]:size-4"},{size:"icon",className:"w-8.5 h-8.5 p-0 [&_svg:not([class*=size-])]:size-4"},{size:"lg",mode:"icon",className:"w-10 h-10 p-0 [&_svg:not([class*=size-])]:size-4"},{mode:"input",placeholder:!0,variant:"outline",className:"font-normal text-muted-foreground"},{mode:"input",variant:"outline",size:"sm",className:"gap-1.25"},{mode:"input",variant:"outline",size:"md",className:"gap-1.5"},{mode:"input",variant:"outline",size:"lg",className:"gap-1.5"}],defaultVariants:{variant:"primary",mode:"default",size:"md",shape:"default",appearance:"default"}});

export function Button({className:l,selected:u,variant:s,shape:c,appearance:f,mode:m,size:h,autoHeight:p,underlined:y,underline:g,asChild:b=!1,placeholder:S=!1,...M}){const O=b?Sh:"button";return <O data-slot="button" className={Pt(P2({variant:s,size:h,shape:c,appearance:f,mode:m,autoHeight:p,placeholder:S,underlined:y,underline:g,className:l}),b&&M.disabled&&"pointer-events-none opacity-50")} {...u&&{"data-state":"open"}} {...M} />}

const Jg=w.createContext({variant:"default"}),$g=i(()=>{const l=w.useContext(Jg);if(!l)throw new Error("useCardContext must be used within a Card component");return l},"useCardContext"),eE=Mr("flex flex-col items-stretch text-card-foreground rounded-xl",{variants:{variant:{default:"bg-card border border-border shadow-xs black/5",accent:"bg-muted shadow-xs p-1"}},defaultVariants:{variant:"default"}}),tE=Mr("flex items-center justify-between flex-wrap px-5 min-h-14 gap-2.5",{variants:{variant:{default:"border-b border-border",accent:""}},defaultVariants:{variant:"default"}}),nE=Mr("grow p-5",{variants:{variant:{default:"",accent:"bg-card rounded-t-xl [&:last-child]:rounded-b-xl"}},defaultVariants:{variant:"default"}});

export function Card({className:l,variant:u="default",...s}){return <Jg.Provider value={{variant:u||"default"}}><div data-slot="card" className={Pt(eE({variant:u}),l)} {...s} /></Jg.Provider>}

export function CardHeader({className:l,...u}){const{variant:s}=$g();return <div data-slot="card-header" className={Pt(tE({variant:s}),l)} {...u} />}

export function CardContent({className:l,...u}){const{variant:s}=$g();return <div data-slot="card-content" className={Pt(nE({variant:s}),l)} {...u} />}

export function CardToolbar({className:l,...u}){return <div data-slot="card-toolbar" className={Pt("flex items-center gap-2.5",l)} {...u} />}

export function CardTitle({className:l,...u}){return <h3 data-slot="card-title" className={Pt("text-base font-semibold leading-none tracking-tight",l)} {...u} />}

export function DropdownMenu({...l}){return <w2 data-slot="dropdown-menu" {...l} />}

export function DropdownMenuTrigger({...l}){return <A2 className="select-none" data-slot="dropdown-menu-trigger" {...l} />}

export function DropdownMenuContent({className:l,sideOffset:u=4,...s}){return <M2>
    <T2 data-slot="dropdown-menu-content" sideOffset={u} className={Pt("space-y-0.5 z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover p-2 text-popover-foreground shadow-md shadow-black/5 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",l)} {...s} />
  </M2>}

export function DropdownMenuItem({className:l,inset:u,variant:s,...c}){return <R2 data-slot="dropdown-menu-item" className={Pt("text-foreground relative flex cursor-default select-none items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-hidden transition-colors data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([role=img]):not([class*=text-])]:opacity-60 [&_svg:not([class*=size-])]:size-4 [&_svg]:shrink-0","focus:bg-accent focus:text-foreground","data-[active=true]:bg-accent data-[active=true]:text-accent-foreground",u&&"ps-8",s==="destructive"&&"text-destructive hover:text-destructive focus:text-destructive hover:bg-destructive/5 focus:bg-destructive/5 data-[active=true]:bg-destructive/5",l)} {...c} />}

export function DropdownMenuSeparator({className:l,...u}){return <_2 data-slot="dropdown-menu-separator" className={Pt("-mx-2 my-1.5 h-px bg-muted",l)} {...u} />}

const dE=[{title:"Total Sales",value:8922e5,delta:.2,lastMonth:8891e5,positive:!0,prefix:"$",suffix:"M",format:i(l=>`$${(l/1e6).toFixed(1)}M`,"format"),lastFormat:i(l=>`$${(l/1e6).toFixed(1)}M`,"lastFormat"),bg:"bg-zinc-950",svg:<svg className="absolute right-0 top-0 h-full w-2/3 pointer-events-none" viewBox="0 0 300 200" fill="none" style={{zIndex:0}}>
    <circle cx="220" cy="100" r="90" fill="#fff" fillOpacity="0.08" />
    <circle cx="260" cy="60" r="60" fill="#fff" fillOpacity="0.10" />
    <circle cx="200" cy="160" r="50" fill="#fff" fillOpacity="0.07" />
    <circle cx="270" cy="150" r="30" fill="#fff" fillOpacity="0.12" />
  </svg>},{title:"New Customers",value:12800,delta:3.1,lastMonth:12400,positive:!0,prefix:"",suffix:"",bg:"bg-fuchsia-600",svg:<svg className="absolute right-0 top-0 w-48 h-48 pointer-events-none" viewBox="0 0 200 200" fill="none" style={{zIndex:0}}>
    <defs>
      <filter id="blur2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10" /></filter>
    </defs>
    <ellipse cx="170" cy="60" rx="40" ry="18" fill="#fff" fillOpacity="0.13" filter="url(#blur2)" />
    <rect x="120" y="20" width="60" height="20" rx="8" fill="#fff" fillOpacity="0.10" />
    <polygon points="150,0 200,0 200,50" fill="#fff" fillOpacity="0.07" />
    <circle cx="180" cy="100" r="14" fill="#fff" fillOpacity="0.16" />
  </svg>},{title:"Refunds",value:320,delta:-1.2,lastMonth:340,positive:!1,prefix:"",suffix:"",bg:"bg-blue-600",svg:<svg className="absolute right-0 top-0 w-48 h-48 pointer-events-none" viewBox="0 0 200 200" fill="none" style={{zIndex:0}}>
    <defs>
      <filter id="blur3" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12" /></filter>
    </defs>
    <rect x="120" y="0" width="70" height="70" rx="35" fill="#fff" fillOpacity="0.09" filter="url(#blur3)" />
    <ellipse cx="170" cy="80" rx="28" ry="12" fill="#fff" fillOpacity="0.12" />
    <polygon points="200,0 200,60 140,0" fill="#fff" fillOpacity="0.07" />
    <circle cx="150" cy="30" r="10" fill="#fff" fillOpacity="0.15" />
  </svg>},{title:"Churn Rate",value:2.3,delta:-.1,lastMonth:2.4,positive:!1,prefix:"",suffix:"%",bg:"bg-teal-600",svg:<svg className="absolute right-0 top-0 w-48 h-48 pointer-events-none" viewBox="0 0 200 200" fill="none" style={{zIndex:0}}>
    <defs>
      <filter id="blur4" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16" /></filter>
    </defs>
    <polygon points="200,0 200,100 100,0" fill="#fff" fillOpacity="0.09" />
    <ellipse cx="170" cy="40" rx="30" ry="18" fill="#fff" fillOpacity="0.13" filter="url(#blur4)" />
    <rect x="140" y="60" width="40" height="18" rx="8" fill="#fff" fillOpacity="0.10" />
    <circle cx="150" cy="30" r="14" fill="#fff" fillOpacity="0.18" />
    <line x1="120" y1="0" x2="200" y2="80" stroke="#fff" strokeOpacity="0.08" strokeWidth="6" />
  </svg>}];

export function formatNumber(l){return l>=1e6?(l/1e6).toFixed(1)+"M":l>=1e3?l.toLocaleString():l.toString()}

export function StatisticCard2(){return <div className="min-h-screen flex items-center justify-center p-6 lg:p-8">
    <div className="grow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {dE.map((l,u)=><Card key={u} className={`relative overflow-hidden ${l.bg} text-white`}>
          <CardHeader className="border-0 z-10 relative">
            <CardTitle className="text-white/90 text-sm font-medium">{l.title}</CardTitle>
            <CardToolbar>
              <DropdownMenu>
                <DropdownMenuTrigger asChild={!0}>
                  <Button variant="dim" size="sm" mode="icon" className="-me-1.5 text-white/80 hover:text-white"><Y2 /></Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" side="bottom">
                  <DropdownMenuItem>
                    <Q2 />
                     Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <W2 />
                     Add Alert
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <V2 />
                     Pin to Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <K2 />
                     Share
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    <$2 />
                     Remove
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardToolbar>
          </CardHeader>
          <CardContent className="space-y-2.5 z-10 relative">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl font-semibold tracking-tight">{l.format?l.format(l.value):l.prefix+ih(l.value)+l.suffix}</span>
              <Badge className="bg-white/20 font-semibold">
                {l.delta>0?<G2 />:<B2 />}
                {l.delta}
                %
              </Badge>
            </div>
            <div className="text-xs text-white/80 mt-2 border-t border-white/20 pt-2.5">
              Vs last month:
               
              <span className="font-medium text-white">{l.lastFormat?l.lastFormat(l.lastMonth):l.prefix+ih(l.lastMonth)+l.suffix}</span>
            </div>
          </CardContent>
        </Card>)}
    </div>
  </div>}

export function App(){const u=new URL(window.location.href).searchParams.get("theme");return <_y defaultTheme={u||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </_y>}
