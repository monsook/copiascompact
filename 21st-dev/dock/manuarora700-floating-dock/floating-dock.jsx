/**
 * Floating Dock (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: manuarora700
 * Source: https://21st.dev/@manuarora700/components/floating-dock
 * Detected Dependencies: react, react-dom, framer-motion, lucide-react, next-themes
 * Discovered Symbols: AnimationFeature, ExitAnimationFeature, extractEventInfo, addPointerEvent, distance2D, PanSession, transformPoint, subtractPoint, getPanInfo, startDevicePoint, lastDevicePoint, getVelocity, applyConstraints, calcRelativeAxisConstraints, calcRelativeConstraints, calcViewportAxisConstraints, calcViewportConstraints, calcOrigin, rebaseAxisConstraints, resolveDragElastic, resolveAxisElastic, resolvePointElastic, VisualElementDragControls, skipFirstCall, startResizeObservers, shouldDrag, getCurrentDirection, DragGesture, PanGesture, MeasureLayoutWithContext, MeasureLayout, handleHoverEvent, HoverGesture, FocusGesture, handlePressEvent, PressGesture, initIntersectionObserver, observeIntersection, InViewFeature, hasViewportOptionChanged, useMotionValue, useCombineMotionValues, useComputed, useTransform, useListTransform, useMapTransform, useFollowValue, useSpring, IconContainer, FloatingDockDemo
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

// Component: AnimationFeature
const DE=s((i,a)=>a.isSVG??Xf(i)?new ef(a):new tf(a,{allowProjection:i!==K.Fragment}),"createDomVisualElement"),ud=class ud extends nn{constructor(a){super(a),a.animationState||(a.animationState=cA(a))}updateAnimationControlsSubscription(){const{animate:a}=this.node.getProps();Lo(a)&&(this.unmountControls=a.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:a}=this.node.getProps(),{animate:r}=this.node.prevProps||{};a!==r&&this.updateAnimationControlsSubscription()}unmount(){var a;this.node.animationState.reset(),(a=this.unmountControls)==null||a.call(this)}};

let of=ud,RE=0;

// Component: ExitAnimationFeature
const cd=class cd extends nn{constructor(){super(...arguments),this.id=RE++,this.isExitComplete=!1}update(){var d;if(!this.node.presenceContext)return;const{isPresent:a,onExitComplete:r}=this.node.presenceContext,{isPresent:o}=this.node.prevPresenceContext||{};if(!this.node.animationState||a===o)return;if(a&&o===!1){if(this.isExitComplete){const{initial:p,custom:m}=this.node.getProps();if(typeof p=="string"||typeof p=="object"&&p!==null&&!Array.isArray(p)){const g=Ei(this.node,p,m);if(g){const{transition:y,transitionEnd:v,...S}=g;for(const T in S)(d=this.node.getValue(T))==null||d.jump(S[T])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const f=this.node.animationState.setActive("exit",!a);r&&!a&&f.then(()=>{this.isExitComplete=!0,r(this.id)})}mount(){const{register:a,onExitComplete:r}=this.node.presenceContext||{};r&&r(this.id),a&&(this.unmount=a(this.id))}unmount(){}};

let rf=cd;

const wE={animation:{Feature:of},exit:{Feature:rf}};

export function extractEventInfo(i){return{point:{x:i.pageX,y:i.pageY}}}

const CE=s(i=>a=>Lf(a)&&i(a,Xl(a)),"addPointerInfo");

export function addPointerEvent(i,a,r,o){return Hl(i,a,CE(r),o)}

const Nv=s(({current:i})=>i?i.ownerDocument.defaultView:null,"getContextWindow"),Ug=s((i,a)=>Math.abs(i-a),"distance");

export function distance2D(i,a){const r=Ug(i.x,a.x),o=Ug(i.y,a.y);return Math.sqrt(r**2+o**2)}

// Component: PanSession
const Bg=new Set(["auto","scroll"]),fd=class fd{constructor(a,r,{transformPagePoint:o,contextWindow:f=window,dragSnapToOrigin:d=!1,distanceThreshold:p=3,element:m}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=D=>{this.handleScroll(D.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=co(this.lastRawMoveEventInfo,this.transformPagePoint));const D=Sc(this.lastMoveEventInfo,this.history),U=this.startEvent!==null,B=OE(D.offset,{x:0,y:0})>=this.distanceThreshold;if(!U&&!B)return;const{point:j}=D,{timestamp:Q}=se;this.history.push({...j,timestamp:Q});const{onStart:Y,onMove:X}=this.handlers;U||(Y&&Y(this.lastMoveEvent,D),this.startEvent=this.lastMoveEvent),X&&X(this.lastMoveEvent,D)},this.handlePointerMove=(D,U)=>{this.lastMoveEvent=D,this.lastRawMoveEventInfo=U,this.lastMoveEventInfo=co(U,this.transformPagePoint),wt.update(this.updatePoint,!0)},this.handlePointerUp=(D,U)=>{this.end();const{onEnd:B,onSessionEnd:j,resumeAnimation:Q}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&Q&&Q(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const Y=Sc(D.type==="pointercancel"?this.lastMoveEventInfo:co(U,this.transformPagePoint),this.history);this.startEvent&&B&&B(D,Y),j&&j(D,Y)},!Lf(a))return;this.dragSnapToOrigin=d,this.handlers=r,this.transformPagePoint=o,this.distanceThreshold=p,this.contextWindow=f||window;const g=Xl(a),y=co(g,this.transformPagePoint),{point:v}=y,{timestamp:S}=se;this.history=[{...v,timestamp:S}];const{onSessionStart:T}=r;T&&T(a,Sc(y,this.history));const M={passive:!0,capture:!0};this.removeListeners=kl(Vl(this.contextWindow,"pointermove",this.handlePointerMove,M),Vl(this.contextWindow,"pointerup",this.handlePointerUp,M),Vl(this.contextWindow,"pointercancel",this.handlePointerUp,M)),m&&this.startScrollTracking(m)}startScrollTracking(a){let r=a.parentElement;for(;r;){const o=getComputedStyle(r);(Bg.has(o.overflowX)||Bg.has(o.overflowY))&&this.scrollPositions.set(r,{x:r.scrollLeft,y:r.scrollTop}),r=r.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(a){const r=this.scrollPositions.get(a);if(!r)return;const o=a===window,f=o?{x:window.scrollX,y:window.scrollY}:{x:a.scrollLeft,y:a.scrollTop},d={x:f.x-r.x,y:f.y-r.y};d.x===0&&d.y===0||(o?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=d.x,this.lastMoveEventInfo.point.y+=d.y):this.history.length>0&&(this.history[0].x-=d.x,this.history[0].y-=d.y),this.scrollPositions.set(a,f),wt.update(this.updatePoint,!0))}updateHandlers(a){this.handlers=a}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Tn(this.updatePoint)}};

let Uo=fd;

export function transformPoint(i,a){return a?{point:a(i.point)}:i}

export function subtractPoint(i,a){return{x:i.x-a.x,y:i.y-a.y}}

export function getPanInfo({point:i},a){return{point:i,delta:_g(i,Lv(a)),offset:_g(i,zE(a)),velocity:VE(a,.1)}}

export function startDevicePoint(i){return i[0]}

export function lastDevicePoint(i){return i[i.length-1]}

export function getVelocity(i,a){if(i.length<2)return{x:0,y:0};let r=i.length-1,o=null;const f=Lv(i);for(;r>=0&&(o=i[r],!(f.timestamp-o.timestamp>we(a)));)r--;if(!o)return{x:0,y:0};o===i[0]&&i.length>2&&f.timestamp-o.timestamp>we(a)*2&&(o=i[1]);const d=je(f.timestamp-o.timestamp);if(d===0)return{x:0,y:0};const p={x:(f.x-o.x)/d,y:(f.y-o.y)/d};return p.x===1/0&&(p.x=0),p.y===1/0&&(p.y=0),p}

export function applyConstraints(i,{min:a,max:r},o){return a!==void 0&&i<a?i=o?Bt(a,i,o.min):Math.max(i,a):r!==void 0&&i>r&&(i=o?Bt(r,i,o.max):Math.min(i,r)),i}

export function calcRelativeAxisConstraints(i,a,r){return{min:a!==void 0?i.min+a:void 0,max:r!==void 0?i.max+r-(i.max-i.min):void 0}}

export function calcRelativeConstraints(i,{top:a,left:r,bottom:o,right:f}){return{x:Ng(i.x,r,f),y:Ng(i.y,a,o)}}

export function calcViewportAxisConstraints(i,a){let r=a.min-i.min,o=a.max-i.max;return a.max-a.min<i.max-i.min&&([r,o]=[o,r]),{min:r,max:o}}

export function calcViewportConstraints(i,a){return{x:Lg(i.x,a.x),y:Lg(i.y,a.y)}}

export function calcOrigin(i,a){let r=.5;const o=de(i),f=de(a);return f>o?r=Ul(a.min,a.max-o,i.min):o>f&&(r=Ul(i.min,i.max-f,a.min)),en(0,1,r)}

export function rebaseAxisConstraints(i,a){const r={};return a.min!==void 0&&(r.min=a.min-i.min),a.max!==void 0&&(r.max=a.max-i.min),r}

const uf=.35;

export function resolveDragElastic(i=uf){return i===!1?i=0:i===!0&&(i=uf),{x:jg(i,"left","right"),y:jg(i,"top","bottom")}}

export function resolveAxisElastic(i,a,r){return{min:Hg(i,a),max:Hg(i,r)}}

export function resolvePointElastic(i,a){return typeof i=="number"?i:i[a]||0}

// Component: VisualElementDragControls
const HE=new WeakMap,dd=class dd{constructor(a){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Wt(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=a}start(a,{snapToCursor:r=!1,distanceThreshold:o}={}){const{presenceContext:f}=this.visualElement;if(f&&f.isPresent===!1)return;const d=s(S=>{r&&this.snapToCursor(Xl(S).point),this.stopAnimation()},"onSessionStart"),p=s((S,T)=>{const{drag:M,dragPropagation:D,onDragStart:U}=this.getProps();if(M&&!D&&(this.openDragLock&&this.openDragLock(),this.openDragLock=b2(M),!this.openDragLock))return;this.latestPointerEvent=S,this.latestPanInfo=T,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),$e(j=>{let Q=this.getAxisMotionValue(j).get()||0;if(tn.test(Q)){const{projection:Y}=this.visualElement;if(Y&&Y.layout){const X=Y.layout.layoutBox[j];X&&(Q=de(X)*(parseFloat(Q)/100))}}this.originPoint[j]=Q}),U&&wt.update(()=>U(S,T),!1,!0),qc(this.visualElement,"transform");const{animationState:B}=this.visualElement;B&&B.setActive("whileDrag",!0)},"onStart"),m=s((S,T)=>{this.latestPointerEvent=S,this.latestPanInfo=T;const{dragPropagation:M,dragDirectionLock:D,onDirectionLock:U,onDrag:B}=this.getProps();if(!M&&!this.openDragLock)return;const{offset:j}=T;if(D&&this.currentDirection===null){this.currentDirection=GE(j),this.currentDirection!==null&&U&&U(this.currentDirection);return}this.updateAxis("x",T.point,j),this.updateAxis("y",T.point,j),this.visualElement.render(),B&&wt.update(()=>B(S,T),!1,!0)},"onMove"),g=s((S,T)=>{this.latestPointerEvent=S,this.latestPanInfo=T,this.stop(S,T),this.latestPointerEvent=null,this.latestPanInfo=null},"onSessionEnd"),y=s(()=>{const{dragSnapToOrigin:S}=this.getProps();(S||this.constraints)&&this.startAnimation({x:0,y:0})},"resumeAnimation"),{dragSnapToOrigin:v}=this.getProps();this.panSession=new Uo(a,{onSessionStart:d,onStart:p,onMove:m,onSessionEnd:g,resumeAnimation:y},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:v,distanceThreshold:o,contextWindow:Nv(this.visualElement),element:this.visualElement.current})}stop(a,r){const o=a||this.latestPointerEvent,f=r||this.latestPanInfo,d=this.isDragging;if(this.cancel(),!d||!f||!o)return;const{velocity:p}=f;this.startAnimation(p);const{onDragEnd:m}=this.getProps();m&&wt.postRender(()=>m(o,f))}cancel(){this.isDragging=!1;const{projection:a,animationState:r}=this.visualElement;a&&(a.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:o}=this.getProps();!o&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),r&&r.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(a,r,o){const{drag:f}=this.getProps();if(!o||!fo(a,f,this.currentDirection))return;const d=this.getAxisMotionValue(a);let p=this.originPoint[a]+o[a];this.constraints&&this.constraints[a]&&(p=UE(p,this.constraints[a],this.elastic[a])),d.set(p)}resolveConstraints(){var d;const{dragConstraints:a,dragElastic:r}=this.getProps(),o=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(d=this.visualElement.projection)==null?void 0:d.layout,f=this.constraints;a&&pa(a)?this.constraints||(this.constraints=this.resolveRefConstraints()):a&&o?this.constraints=BE(o.layoutBox,a):this.constraints=!1,this.elastic=jE(r),f!==this.constraints&&!pa(a)&&o&&this.constraints&&!this.hasMutatedConstraints&&$e(p=>{this.constraints!==!1&&this.getAxisMotionValue(p)&&(this.constraints[p]=LE(o.layoutBox[p],this.constraints[p]))})}resolveRefConstraints(){const{dragConstraints:a,onMeasureDragConstraints:r}=this.getProps();if(!a||!pa(a))return!1;const o=a.current,{projection:f}=this.visualElement;if(!f||!f.layout)return!1;f.root&&(f.root.scroll=void 0,f.root.updateScroll());const d=J2(o,f.root,this.visualElement.getTransformPagePoint());let p=_E(f.layout.layoutBox,d);if(r){const m=r(Q2(p));this.hasMutatedConstraints=!!m,m&&(p=lv(m))}return p}startAnimation(a){const{drag:r,dragMomentum:o,dragElastic:f,dragTransition:d,dragSnapToOrigin:p,onDragTransitionEnd:m}=this.getProps(),g=this.constraints||{},y=$e(v=>{if(!fo(v,r,this.currentDirection))return;let S=g&&g[v]||{};(p===!0||p===v)&&(S={min:0,max:0});const T=f?200:1e6,M=f?40:1e7,D={type:"inertia",velocity:o?a[v]:0,bounceStiffness:T,bounceDamping:M,timeConstant:750,restDelta:1,restSpeed:10,...d,...S};return this.startAxisValueAnimation(v,D)});return Promise.all(y).then(m)}startAxisValueAnimation(a,r){const o=this.getAxisMotionValue(a);return qc(this.visualElement,a),o.start(Vf(a,o,0,r,this.visualElement,!1))}stopAnimation(){$e(a=>this.getAxisMotionValue(a).stop())}getAxisMotionValue(a){const r=`_drag${a.toUpperCase()}`,f=this.visualElement.getProps()[r];return f||this.visualElement.getValue(a,this.visualElement.latestValues[a]??0)}snapToCursor(a){$e(r=>{const{drag:o}=this.getProps();if(!fo(r,o,this.currentDirection))return;const{projection:f}=this.visualElement,d=this.getAxisMotionValue(r);if(f&&f.layout){const{min:p,max:m}=f.layout.layoutBox[r],g=d.get()||0;d.set(a[r]-Bt(p,m,.5)+g)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:a,dragConstraints:r}=this.getProps(),{projection:o}=this.visualElement;if(!pa(r)||!o||!this.constraints)return;this.stopAnimation();const f={x:0,y:0};$e(p=>{const m=this.getAxisMotionValue(p);if(m&&this.constraints!==!1){const g=m.get();f[p]=NE({min:g,max:g},this.constraints[p])}});const{transformTemplate:d}=this.visualElement.getProps();this.visualElement.current.style.transform=d?d({},""):"none",o.root&&o.root.updateScroll(),o.updateLayout(),this.constraints=!1,this.resolveConstraints(),$e(p=>{if(!fo(p,a,null))return;const m=this.getAxisMotionValue(p),{min:g,max:y}=this.constraints[p];m.set(Bt(g,y,f[p]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;HE.set(this.visualElement,this);const a=this.visualElement.current,r=Vl(a,"pointerdown",y=>{const{drag:v,dragListener:S=!0}=this.getProps(),T=y.target,M=T!==a&&M2(T);v&&S&&!M&&this.start(y)});let o;const f=s(()=>{const{dragConstraints:y}=this.getProps();pa(y)&&y.current&&(this.constraints=this.resolveRefConstraints(),o||(o=kE(a,y.current,()=>this.scalePositionWithinConstraints())))},"measureDragConstraints"),{projection:d}=this.visualElement,p=d.addEventListener("measure",f);d&&!d.layout&&(d.root&&d.root.updateScroll(),d.updateLayout()),wt.read(f);const m=Hl(window,"resize",()=>this.scalePositionWithinConstraints()),g=d.addEventListener("didUpdate",({delta:y,hasLayoutChanged:v})=>{this.isDragging&&v&&($e(S=>{const T=this.getAxisMotionValue(S);T&&(this.originPoint[S]+=y[S].translate,T.set(T.get()+y[S].translate))}),this.visualElement.render())});return()=>{m(),r(),p(),g&&g(),o&&o()}}getProps(){const a=this.visualElement.getProps(),{drag:r=!1,dragDirectionLock:o=!1,dragPropagation:f=!1,dragConstraints:d=!1,dragElastic:p=uf,dragMomentum:m=!0}=a;return{...a,drag:r,dragDirectionLock:o,dragPropagation:f,dragConstraints:d,dragElastic:p,dragMomentum:m}}};

let cf=dd;

export function skipFirstCall(i){let a=!0;return()=>{if(a){a=!1;return}i()}}

export function startResizeObservers(i,a,r){const o=Qy(i,kg(r)),f=Qy(a,kg(r));return()=>{o(),f()}}

export function shouldDrag(i,a,r){return(a===!0||a===i)&&(r===null||r===i)}

export function getCurrentDirection(i,a=10){let r=null;return Math.abs(i.y)>a?r="y":Math.abs(i.x)>a&&(r="x"),r}

// Component: DragGesture
const hd=class hd extends nn{constructor(a){super(a),this.removeGroupControls=He,this.removeListeners=He,this.controls=new cf(a)}mount(){const{dragControls:a}=this.node.getProps();a&&(this.removeGroupControls=a.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||He}update(){const{dragControls:a}=this.node.getProps(),{dragControls:r}=this.node.prevProps||{};a!==r&&(this.removeGroupControls(),a&&(this.removeGroupControls=a.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}};

let ff=hd;

// Component: PanGesture
const Tc=s(i=>(a,r)=>{i&&wt.update(()=>i(a,r),!1,!0)},"asyncHandler"),md=class md extends nn{constructor(){super(...arguments),this.removePointerDownListener=He}onPointerDown(a){this.session=new Uo(a,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Nv(this.node)})}createPanHandlers(){const{onPanSessionStart:a,onPanStart:r,onPan:o,onPanEnd:f}=this.node.getProps();return{onSessionStart:Tc(a),onStart:Tc(r),onMove:Tc(o),onEnd:s((d,p)=>{delete this.session,f&&wt.postRender(()=>f(d,p))},"onEnd")}}mount(){this.removePointerDownListener=Vl(this.node.current,"pointerdown",a=>this.onPointerDown(a))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}};

let df=md,xc=!1;

// Component: MeasureLayoutWithContext
const pd=class pd extends K.Component{componentDidMount(){const{visualElement:a,layoutGroup:r,switchLayoutGroup:o,layoutId:f}=this.props,{projection:d}=a;d&&(r.group&&r.group.add(d),o&&o.register&&f&&o.register(d),xc&&d.root.didUpdate(),d.addEventListener("animationComplete",()=>{this.safeToRemove()}),d.setOptions({...d.options,layoutDependency:this.props.layoutDependency,onExitComplete:s(()=>this.safeToRemove(),"onExitComplete")})),To.hasEverUpdated=!0}getSnapshotBeforeUpdate(a){const{layoutDependency:r,visualElement:o,drag:f,isPresent:d}=this.props,{projection:p}=o;return p&&(p.isPresent=d,a.layoutDependency!==r&&p.setOptions({...p.options,layoutDependency:r}),xc=!0,f||a.layoutDependency!==r||r===void 0||a.isPresent!==d?p.willUpdate():this.safeToRemove(),a.isPresent!==d&&(d?p.promote():p.relegate()||wt.postRender(()=>{const m=p.getStack();(!m||!m.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:a,layoutAnchor:r}=this.props,{projection:o}=a;o&&(o.options.layoutAnchor=r,o.root.didUpdate(),Nf.postRender(()=>{!o.currentAnimation&&o.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:a,layoutGroup:r,switchLayoutGroup:o}=this.props,{projection:f}=a;xc=!0,f&&(f.scheduleCheckAfterUnmount(),r&&r.group&&r.group.remove(f),o&&o.deregister&&o.deregister(f))}safeToRemove(){const{safeToRemove:a}=this.props;a&&a()}render(){return null}};

let hf=pd;

export function MeasureLayout(i){const[a,r]=Dv(),o=K.useContext(Tf);return <hf {...i} layoutGroup={o} switchLayoutGroup={K.useContext(Bv)} isPresent={a} safeToRemove={r} />}

const YE={pan:{Feature:df},drag:{Feature:ff,ProjectionNode:Mv,MeasureLayout:jv}};

export function handleHoverEvent(i,a,r){const{props:o}=i;i.animationState&&o.whileHover&&i.animationState.setActive("whileHover",r==="Start");const f="onHover"+r,d=o[f];d&&wt.postRender(()=>d(a,Xl(a)))}

// Component: HoverGesture
const yd=class yd extends nn{mount(){const{current:a}=this.node;a&&(this.unmount=T2(a,(r,o)=>(Gg(this.node,o,"Start"),f=>Gg(this.node,f,"End"))))}unmount(){}};

let mf=yd;

// Component: FocusGesture
const gd=class gd extends nn{constructor(){super(...arguments),this.isActive=!1}onFocus(){let a=!1;try{a=this.node.current.matches(":focus-visible")}catch{a=!0}!a||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=kl(Hl(this.node.current,"focus",()=>this.onFocus()),Hl(this.node.current,"blur",()=>this.onBlur()))}unmount(){}};

let pf=gd;

export function handlePressEvent(i,a,r){const{props:o}=i;if(i.current instanceof HTMLButtonElement&&i.current.disabled)return;i.animationState&&o.whileTap&&i.animationState.setActive("whileTap",r==="Start");const f="onTap"+(r==="End"?"":r),d=o[f];d&&wt.postRender(()=>d(a,Xl(a)))}

// Component: PressGesture
const vd=class vd extends nn{mount(){const{current:a}=this.node;if(!a)return;const{globalTapTarget:r,propagate:o}=this.node.props;this.unmount=R2(a,(f,d)=>(Yg(this.node,d,"Start"),(p,{success:m})=>Yg(this.node,p,m?"End":"Cancel")),{useGlobalTarget:r,stopPropagation:(o==null?void 0:o.tap)===!1})}unmount(){}};

let yf=vd;

const gf=new WeakMap,Ac=new WeakMap,qE=s(i=>{const a=gf.get(i.target);a&&a(i)},"fireObserverCallback"),XE=s(i=>{i.forEach(qE)},"fireAllObserverCallbacks");

export function initIntersectionObserver({root:i,...a}){const r=i||document;Ac.has(r)||Ac.set(r,{});const o=Ac.get(r),f=JSON.stringify(a);return o[f]||(o[f]=new IntersectionObserver(XE,{root:i,...a})),o[f]}

export function observeIntersection(i,a,r){const o=ZE(a);return gf.set(i,r),o.observe(i),()=>{gf.delete(i),o.unobserve(i)}}

// Component: InViewFeature
const KE={some:0,all:1},bd=class bd extends nn{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var g;(g=this.stopObserver)==null||g.call(this);const{viewport:a={}}=this.node.getProps(),{root:r,margin:o,amount:f="some",once:d}=a,p={root:r?r.current:void 0,rootMargin:o,threshold:typeof f=="number"?f:KE[f]},m=s(y=>{const{isIntersecting:v}=y;if(this.isInView===v||(this.isInView=v,d&&!v&&this.hasEnteredView))return;v&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",v);const{onViewportEnter:S,onViewportLeave:T}=this.node.getProps(),M=v?S:T;M&&M(y)},"onIntersectionUpdate");this.stopObserver=QE(this.node.current,p,m)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:a,prevProps:r}=this.node;["amount","margin","root"].some(PE(a,r))&&this.startObserver()}unmount(){var a;(a=this.stopObserver)==null||a.call(this),this.hasEnteredView=!1,this.isInView=!1}};

let vf=bd;

export function hasViewportOptionChanged({viewport:i={}},{viewport:a={}}={}){return r=>i[r]!==a[r]}

const JE={inView:{Feature:vf},tap:{Feature:yf},focus:{Feature:pf},hover:{Feature:mf}},FE={layout:{ProjectionNode:Mv,MeasureLayout:jv}},WE={...wE,...JE,...YE,...FE},$E=ME(WE,DE);

export function useMotionValue(i){const a=Mi(()=>Ri(i)),{isStatic:r}=K.useContext(ql);if(r){const[,o]=K.useState(i);K.useEffect(()=>a.on("change",o),[])}return a}

export function useCombineMotionValues(i,a){const r=Zf(a()),o=s(()=>r.set(a()),"updateValue");return o(),Bo(()=>{const f=s(()=>wt.preRender(o,!1,!0),"scheduleUpdate"),d=i.map(p=>p.on("change",f));return()=>{d.forEach(p=>p()),Tn(o)}}),r}

export function useComputed(i){Ol.current=[],i();const a=Hv(Ol.current,i);return Ol.current=void 0,a}

export function useTransform(i,a,r,o){if(typeof i=="function")return IE(i);if(r!==void 0&&!Array.isArray(r)&&typeof a!="function")return tM(i,a,r,o);const p=typeof a=="function"?a:L2(a,r,o),m=Array.isArray(i)?qg(i,p):qg([i],([y])=>p(y)),g=Array.isArray(i)?void 0:i.accelerate;return g&&!g.isTransformed&&typeof a!="function"&&Array.isArray(r)&&(o==null?void 0:o.clamp)!==!1&&(m.accelerate={...g,times:a,keyframes:r,isTransformed:!0}),m}

export function useListTransform(i,a){const r=Mi(()=>[]);return Hv(i,()=>{r.length=0;const o=i.length;for(let f=0;f<o;f++)r[f]=i[f].get();return a(r)})}

export function useMapTransform(i,a,r,o){const f=Mi(()=>Object.keys(r)),d=Mi(()=>({}));for(const p of f)d[p]=Si(i,a,r[p],o);return d}

export function useFollowValue(i,a={}){const{isStatic:r}=K.useContext(ql),o=s(()=>$t(i)?i.get():i,"getFromSource");if(r)return Si(o);const f=Zf(o());return K.useInsertionEffect(()=>j2(f,i,a),[f,JSON.stringify(a)]),f}

export function useSpring(i,a={}){return eM(i,{type:"spring",...a})}

const ba=$E,nM=s(({items:i,desktopClassName:a,mobileClassName:r})=><>
    <aM items={i} className={a} />
    <iM items={i} className={r} />
  </>,"FloatingDock"),iM=s(({items:i,className:a})=>{const[r,o]=K.useState(!1);return <div className={n0("relative block md:hidden",a)}>
    <Rv>
      {r&&<ba.div layoutId="nav" className="absolute inset-x-0 bottom-full mb-2 flex flex-col gap-2">
          {i.map((f,d)=><ba.div key={f.title} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:10,transition:{delay:d*.05}}} transition={{delay:(i.length-1-d)*.05}}>
              <a key={f.title} href={f.href} className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 dark:bg-neutral-900"><div className="h-4 w-4">{f.icon}</div></a>
            </ba.div>)}
        </ba.div>}
    </Rv>
    <button onClick={s(()=>o(!r),"onClick")} className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 dark:bg-neutral-800"><pT className="h-5 w-5 text-neutral-500 dark:text-neutral-400" /></button>
  </div>},"FloatingDockMobile"),aM=s(({items:i,className:a})=>{let r=Zf(1/0);return <ba.div onMouseMove={s(o=>r.set(o.pageX),"onMouseMove")} onMouseLeave={s(()=>r.set(1/0),"onMouseLeave")} className={n0("mx-auto hidden h-16 items-end gap-4 rounded-2xl bg-gray-50 px-4 pb-3 md:flex dark:bg-neutral-900",a)}>{i.map(o=><IconContainer key={o.title} mouseX={r} {...o} />)}</ba.div>},"FloatingDockDesktop");

export function IconContainer({mouseX:i,title:a,icon:r,href:o}){let f=K.useRef(null),d=Si(i,B=>{var Q;let j=((Q=f.current)==null?void 0:Q.getBoundingClientRect())??{x:0,width:0};return B-j.x-j.width/2}),p=Si(d,[-150,0,150],[40,80,40]),m=Si(d,[-150,0,150],[40,80,40]),g=Si(d,[-150,0,150],[20,40,20]),y=Si(d,[-150,0,150],[20,40,20]),v=ho(p,{mass:.1,stiffness:150,damping:12}),S=ho(m,{mass:.1,stiffness:150,damping:12}),T=ho(g,{mass:.1,stiffness:150,damping:12}),M=ho(y,{mass:.1,stiffness:150,damping:12});const[D,U]=K.useState(!1);return <a href={o}>
    <ba.div ref={f} style={{width:v,height:S}} onMouseEnter={s(()=>U(!0),"onMouseEnter")} onMouseLeave={s(()=>U(!1),"onMouseLeave")} className="relative flex aspect-square items-center justify-center rounded-full bg-gray-200 dark:bg-neutral-800">
      <Rv>
        {D&&<ba.div initial={{opacity:0,y:10,x:"-50%"}} animate={{opacity:1,y:0,x:"-50%"}} exit={{opacity:0,y:2,x:"-50%"}} className="absolute -top-8 left-1/2 w-fit rounded-md border border-gray-200 bg-gray-100 px-2 py-0.5 text-xs whitespace-pre text-neutral-700 dark:border-neutral-900 dark:bg-neutral-800 dark:text-white">{a}</ba.div>}
      </Rv>
      <ba.div style={{width:T,height:M}} className="flex items-center justify-center">{r}</ba.div>
    </ba.div>
  </a>}

export function FloatingDockDemo(){const i=[{title:"Home",icon:<hT className="h-full w-full text-neutral-500 dark:text-neutral-300" />,href:"#"},{title:"Products",icon:<bT className="h-full w-full text-neutral-500 dark:text-neutral-300" />,href:"#"},{title:"Components",icon:<gT className="h-full w-full text-neutral-500 dark:text-neutral-300" />,href:"#"},{title:"Aceternity UI",icon:<img src="https://cdn.21st.dev/assets/mirror/b0/b01d86a4b524d129b752a71ca8faf20c4f89447742e65315f1b8bc3e5e72745d.png" width={20} height={20} alt="Aceternity Logo" />,href:"#"},{title:"Changelog",icon:<fT className="h-full w-full text-neutral-500 dark:text-neutral-300" />,href:"#"},{title:"Twitter",icon:<uT className="h-full w-full text-neutral-500 dark:text-neutral-300" />,href:"#"},{title:"GitHub",icon:<oT className="h-full w-full text-neutral-500 dark:text-neutral-300" />,href:"#"}];return <div className="flex h-[35rem] w-full items-center justify-center"><nM mobileClassName="translate-y-20" items={i} /></div>}

export function App(){const a=new URL(window.location.href).searchParams.get("theme");return <xS defaultTheme={a||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </xS>}
