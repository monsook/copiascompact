/**
 * pricing (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: uilayout.contact
 * Source: https://21st.dev/@uilayout.contact/components/pricing
 * Detected Dependencies: react, react-dom, framer-motion, lucide-react, next-themes
 * Discovered Symbols: roundAxis, roundBox, shouldAnimatePositionOnly, checkNodeWasScrollRoot, handleHoverEvent, HoverGesture, FocusGesture, handlePressEvent, PressGesture, initIntersectionObserver, observeIntersection, InViewFeature, hasViewportOptionChanged, initPrefersReducedMotion, updateMotionValuesFromProps, VisualElement, DOMVisualElement, renderHTML, getComputedStyle$1, HTMLVisualElement, renderSVG, SVGVisualElement, X, nt, J, Q, W, L, N, R, B, D, NumberFlowElement, splitProps, NumberFlowImpl, PricingSection5, DemoOne
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function roundAxis(e){e.min=ux(e.min),e.max=ux(e.max)}

function Y$(e){cx(e.x),cx(e.y)}

export function shouldAnimatePositionOnly(e,n,a){return e==="position"||e==="preserve-aspect"&&!WB(nx(n),nx(a),.2)}

function q$(e){var n;return e!==e.root&&((n=e.scroll)==null?void 0:n.wasRoot)}

const X$=NA({attachResizeListener:r((e,n)=>ho(e,"resize",n),"attachResizeListener"),measureScroll:r(()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),"measureScroll"),checkIsScrollRoot:r(()=>!0,"checkIsScrollRoot")}),Mh={current:void 0},_A=NA({measureScroll:r(e=>({x:e.scrollLeft,y:e.scrollTop}),"measureScroll"),defaultParent:r(()=>{if(!Mh.current){const e=new X$({});e.mount(window),e.setOptions({layoutScroll:!0}),Mh.current=e}return Mh.current},"defaultParent"),resetTransform:r((e,n)=>{e.style.transform=n!==void 0?n:"none"},"resetTransform"),checkIsScrollRoot:r(e=>window.getComputedStyle(e).position==="fixed","checkIsScrollRoot")}),K$={pan:{Feature:Rd},drag:{Feature:Dd,ProjectionNode:_A,MeasureLayout:OA}};

export function handleHoverEvent(e,n,a){const{props:o}=e;e.animationState&&o.whileHover&&e.animationState.setActive("whileHover",a==="Start");const u="onHover"+a,f=o[u];f&&kt.postRender(()=>f(n,Ao(n)))}

// Component: HoverGesture
const Sp=class Sp extends vn{mount(){const{current:n}=this.node;n&&(this.unmount=B3(n,(a,o)=>(fx(this.node,o,"Start"),u=>fx(this.node,u,"End"))))}unmount(){}};

let Bd=Sp;

// Component: FocusGesture
const Tp=class Tp extends vn{constructor(){super(...arguments),this.isActive=!1}onFocus(){let n=!1;try{n=this.node.current.matches(":focus-visible")}catch{n=!0}!n||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=xo(ho(this.node.current,"focus",()=>this.onFocus()),ho(this.node.current,"blur",()=>this.onBlur()))}unmount(){}};

let $d=Tp;

export function handlePressEvent(e,n,a){const{props:o}=e;if(e.current instanceof HTMLButtonElement&&e.current.disabled)return;e.animationState&&o.whileTap&&e.animationState.setActive("whileTap",a==="Start");const u="onTap"+(a==="End"?"":a),f=o[u];f&&kt.postRender(()=>f(n,Ao(n)))}

// Component: PressGesture
const Ap=class Ap extends vn{mount(){const{current:n}=this.node;n&&(this.unmount=L3(n,(a,o)=>(hx(this.node,o,"Start"),(u,{success:f})=>hx(this.node,u,f?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}};

let zd=Ap;

const jd=new WeakMap,wh=new WeakMap,Z$=r(e=>{const n=jd.get(e.target);n&&n(e)},"fireObserverCallback"),Q$=r(e=>{e.forEach(Z$)},"fireAllObserverCallbacks");

function F$({root:e,...n}){const a=e||document;wh.has(a)||wh.set(a,{});const o=wh.get(a),u=JSON.stringify(n);return o[u]||(o[u]=new IntersectionObserver(Q$,{root:e,...n})),o[u]}

function J$(e,n,a){const o=F$(n);return jd.set(e,a),o.observe(e),()=>{jd.delete(e),o.unobserve(e)}}

// Component: InViewFeature
const W$={some:0,all:1},Mp=class Mp extends vn{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:n={}}=this.node.getProps(),{root:a,margin:o,amount:u="some",once:f}=n,p={root:a?a.current:void 0,rootMargin:o,threshold:typeof u=="number"?u:W$[u]},d=r(m=>{const{isIntersecting:g}=m;if(this.isInView===g||(this.isInView=g,f&&!g&&this.hasEnteredView))return;g&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",g);const{onViewportEnter:y,onViewportLeave:v}=this.node.getProps(),x=g?y:v;x&&x(m)},"onIntersectionUpdate");return J$(this.node.current,p,d)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:n,prevProps:a}=this.node;["amount","margin","root"].some(I$(n,a))&&this.startObserver()}unmount(){}};

let Ld=Mp;

function I$({viewport:e={}},{viewport:n={}}={}){return a=>e[a]!==n[a]}

const t4={inView:{Feature:Ld},tap:{Feature:zd},focus:{Feature:$d},hover:{Feature:Bd}},e4={layout:{ProjectionNode:_A,MeasureLayout:OA}},Nd={current:null},kA={current:!1};

export function initPrefersReducedMotion(){if(kA.current=!0,!!wm)if(window.matchMedia){const e=window.matchMedia("(prefers-reduced-motion)"),n=r(()=>Nd.current=e.matches,"setReducedMotionPreferences");e.addListener(n),n()}else Nd.current=!1}

const i4=new WeakMap;

export function updateMotionValuesFromProps(e,n,a){for(const o in n){const u=n[o],f=a[o];if(ye(u))e.addValue(o,u);else if(ye(f))e.addValue(o,Ea(u,{owner:e}));else if(f!==u)if(e.hasValue(o)){const p=e.getValue(o);p.liveStyle===!0?p.jump(u):p.hasAnimated||p.set(u)}else{const p=e.getStaticValue(o);e.addValue(o,Ea(p!==void 0?p:u,{owner:e}))}}for(const o in a)n[o]===void 0&&e.removeValue(o);return n}

// Component: VisualElement
const dx=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],wp=class wp{scrapeMotionValuesFromProps(n,a,o){return{}}constructor({parent:n,props:a,presenceContext:o,reducedMotionConfig:u,blockInitialAnimation:f,visualState:p},d={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=lo,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const x=De.now();this.renderScheduledAt<x&&(this.renderScheduledAt=x,kt.render(this.render,!1,!0))};const{latestValues:m,renderState:g}=p;this.latestValues=m,this.baseTarget={...m},this.initialValues=a.initial?{...m}:{},this.renderState=g,this.parent=n,this.props=a,this.presenceContext=o,this.depth=n?n.depth+1:0,this.reducedMotionConfig=u,this.options=d,this.blockInitialAnimation=!!f,this.isControllingVariants=Du(a),this.isVariantNode=lA(a),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(n&&n.current);const{willChange:y,...v}=this.scrapeMotionValuesFromProps(a,{},this);for(const x in v){const A=v[x];m[x]!==void 0&&ye(A)&&A.set(m[x],!1)}}mount(n){this.current=n,i4.set(n,this),this.projection&&!this.projection.instance&&this.projection.mount(n),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((a,o)=>this.bindToMotionValue(o,a)),kA.current||n4(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:Nd.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){this.projection&&this.projection.unmount(),bi(this.notifyUpdate),bi(this.render),this.valueSubscriptions.forEach(n=>n()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const n in this.events)this.events[n].clear();for(const n in this.features){const a=this.features[n];a&&(a.unmount(),a.isMounted=!1)}this.current=null}bindToMotionValue(n,a){this.valueSubscriptions.has(n)&&this.valueSubscriptions.get(n)();const o=ja.has(n);o&&this.onBindTransform&&this.onBindTransform();const u=a.on("change",d=>{this.latestValues[n]=d,this.props.onUpdate&&kt.preRender(this.notifyUpdate),o&&this.projection&&(this.projection.isTransformDirty=!0)}),f=a.on("renderRequest",this.scheduleRender);let p;window.MotionCheckAppearSync&&(p=window.MotionCheckAppearSync(this,n,a)),this.valueSubscriptions.set(n,()=>{u(),f(),p&&p(),a.owner&&a.stop()})}sortNodePosition(n){return!this.current||!this.sortInstanceNodePosition||this.type!==n.type?0:this.sortInstanceNodePosition(this.current,n.current)}updateFeatures(){let n="animation";for(n in Da){const a=Da[n];if(!a)continue;const{isEnabled:o,Feature:u}=a;if(!this.features[n]&&u&&o(this.props)&&(this.features[n]=new u(this)),this.features[n]){const f=this.features[n];f.isMounted?f.update():(f.mount(),f.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Zt()}getStaticValue(n){return this.latestValues[n]}setStaticValue(n,a){this.latestValues[n]=a}update(n,a){(n.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=n,this.prevPresenceContext=this.presenceContext,this.presenceContext=a;for(let o=0;o<dx.length;o++){const u=dx[o];this.propEventSubscriptions[u]&&(this.propEventSubscriptions[u](),delete this.propEventSubscriptions[u]);const f="on"+u,p=n[f];p&&(this.propEventSubscriptions[u]=this.on(u,p))}this.prevMotionValues=s4(this,this.scrapeMotionValuesFromProps(n,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(n){return this.props.variants?this.props.variants[n]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(n){const a=this.getClosestVariantNode();if(a)return a.variantChildren&&a.variantChildren.add(n),()=>a.variantChildren.delete(n)}addValue(n,a){const o=this.values.get(n);a!==o&&(o&&this.removeValue(n),this.bindToMotionValue(n,a),this.values.set(n,a),this.latestValues[n]=a.get())}removeValue(n){this.values.delete(n);const a=this.valueSubscriptions.get(n);a&&(a(),this.valueSubscriptions.delete(n)),delete this.latestValues[n],this.removeValueFromRenderState(n,this.renderState)}hasValue(n){return this.values.has(n)}getValue(n,a){if(this.props.values&&this.props.values[n])return this.props.values[n];let o=this.values.get(n);return o===void 0&&a!==void 0&&(o=Ea(a===null?void 0:a,{owner:this}),this.addValue(n,o)),o}readValue(n,a){let o=this.latestValues[n]!==void 0||!this.current?this.latestValues[n]:this.getBaseTargetFromProps(this.props,n)??this.readValueFromInstance(this.current,n,this.options);return o!=null&&(typeof o=="string"&&(pT(o)||yT(o))?o=parseFloat(o):!_3(o)&&xi.test(a)&&(o=IT(n,a)),this.setBaseTarget(n,ye(o)?o.get():o)),ye(o)?o.get():o}setBaseTarget(n,a){this.baseTarget[n]=a}getBaseTarget(n){var f;const{initial:a}=this.props;let o;if(typeof a=="string"||typeof a=="object"){const p=Fm(this.props,a,(f=this.presenceContext)==null?void 0:f.custom);p&&(o=p[n])}if(a&&o!==void 0)return o;const u=this.getBaseTargetFromProps(this.props,n);return u!==void 0&&!ye(u)?u:this.initialValues[n]!==void 0&&o===void 0?void 0:this.baseTarget[n]}on(n,a){return this.events[n]||(this.events[n]=new io),this.events[n].add(a)}notify(n,...a){this.events[n]&&this.events[n].notify(...a)}};

let Ud=wp;

// Component: DOMVisualElement
const Ep=class Ep extends Ud{constructor(){super(...arguments),this.KeyframeResolver=gd}sortInstanceNodePosition(n,a){return n.compareDocumentPosition(a)&2?1:-1}getBaseTargetFromProps(n,a){return n.style?n.style[a]:void 0}removeValueFromRenderState(n,{vars:a,style:o}){delete a[n],delete o[n]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:n}=this.props;ye(n)&&(this.childSubscription=n.on("change",a=>{this.current&&(this.current.textContent=`${a}`)}))}};

let du=Ep;

export function renderHTML(e,{style:n,vars:a},o,u){Object.assign(e.style,n,u&&u.getProjectionStyles(o));for(const f in a)e.style.setProperty(f,a[f])}

export function getComputedStyle$1(e){return window.getComputedStyle(e)}

// Component: HTMLVisualElement
const Dp=class Dp extends du{constructor(){super(...arguments),this.type="html",this.renderInstance=PA}readValueFromInstance(n,a){var o;if(ja.has(a))return(o=this.projection)!=null&&o.isProjecting?od(a):JO(n,a);{const u=a4(n),f=($m(a)?u.getPropertyValue(a):u[a])||0;return typeof f=="string"?f.trim():f}}measureInstanceViewportBox(n,{transformPagePoint:a}){return RA(n,a)}build(n,a,o){Km(n,a,o.transformTemplate)}scrapeMotionValuesFromProps(n,a,o){return Jm(n,a,o)}};

let _d=Dp;

const HA=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);

export function renderSVG(e,n,a,o){PA(e,n,void 0,o);for(const u in n.attrs)e.setAttribute(HA.has(u)?u:Xm(u),n.attrs[u])}

// Component: SVGVisualElement
const Rp=class Rp extends du{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Zt}getBaseTargetFromProps(n,a){return n[a]}readValueFromInstance(n,a){if(ja.has(a)){const o=WT(a);return o&&o.default||0}return a=HA.has(a)?a:Xm(a),n.getAttribute(a)}scrapeMotionValuesFromProps(n,a,o){return vA(n,a,o)}build(n,a,o){mA(n,a,this.isSVGTag,o.transformTemplate,o.style)}renderInstance(n,a,o,u){r4(n,a,o,u)}mount(n){this.isSVGTag=gA(n.tagName),super.mount(n)}};

let kd=Rp;

const o4=r((e,n)=>Qm(e)?new kd(n):new _d(n,{allowProjection:e!==k.Fragment}),"createDomVisualElement"),l4=xB({...YB,...t4,...K$,...e4},o4),u4=q3(l4),GA=k.forwardRef(({children:e,reverse:n=!1,transition:a={type:"spring",stiffness:190,damping:22},splitBy:o="words",staggerDuration:u=.2,staggerFrom:f="first",containerClassName:p,wordLevelClassName:d,elementLevelClassName:m,onClick:g,onStart:y,onComplete:v,autoStart:x=!0,...A},M)=>{const D=k.useRef(null),C=typeof e=="string"?e:(e==null?void 0:e.toString())||"",[B,G]=k.useState(!1),L=r(z=>{if(typeof Intl<"u"&&"Segmenter"in Intl){const I=new Intl.Segmenter("en",{granularity:"grapheme"});return Array.from(I.segment(z),({segment:ct})=>ct)}return Array.from(z)},"splitIntoCharacters"),X=k.useMemo(()=>{const z=C.split(" ");return o==="characters"?z.map((I,ct)=>({characters:L(I),needsSpace:ct!==z.length-1})):o==="words"?C.split(" "):o==="lines"?C.split(`
`):C.split(o)},[C,o]),U=k.useCallback(z=>{const I=o==="characters"?X.reduce((ct,St)=>ct+(typeof St=="string"?1:St.characters.length+(St.needsSpace?1:0)),0):X.length;if(f==="first")return z*u;if(f==="last")return(I-1-z)*u;if(f==="center"){const ct=Math.floor(I/2);return Math.abs(ct-z)*u}if(f==="random"){const ct=Math.floor(Math.random()*I);return Math.abs(ct-z)*u}return Math.abs(f-z)*u},[X.length,f,u]),Z=k.useCallback(()=>{G(!0),y==null||y()},[y]);k.useImperativeHandle(M,()=>({startAnimation:Z,reset:r(()=>G(!1),"reset")})),k.useEffect(()=>{x&&Z()},[x]);const it={hidden:{y:n?"-100%":"100%"},visible:r(z=>({y:0,transition:{...a,delay:((a==null?void 0:a.delay)||0)+U(z)}}),"visible")};return <span className={Je(p,"flex flex-wrap whitespace-pre-wrap",o==="lines"&&"flex-col")} onClick={g} ref={D} {...A}>
    <span className="sr-only">{C}</span>
    {(o==="characters"?X:X.map((z,I)=>({characters:[z],needsSpace:I!==X.length-1}))).map((z,I,ct)=>{const St=ct.slice(0,I).reduce((Mt,Qt)=>Mt+Qt.characters.length,0);return <span key={I} aria-hidden="true" className={Je("inline-flex overflow-hidden",d)}>
        {z.characters.map((Mt,Qt)=><span key={Qt} className={Je(m,"whitespace-pre-wrap relative")}>
            <u4.span custom={St+Qt} initial="hidden" animate={B?"visible":"hidden"} variants={it} onAnimationComplete={I===X.length-1&&Qt===z.characters.length-1?v:void 0} className="inline-block">{Mt}</u4.span>
          </span>)}
        {z.needsSpace&&<span> </span>}
      </span>})}
  </span>});

GA.displayName="VerticalCutReveal";

const gi=r((e,n,a)=>{const o=document.createElement(e),[u,f]=Array.isArray(n)?[void 0,n]:[n,a];return u&&Object.assign(o,u),f==null||f.forEach(p=>o.appendChild(p)),o},"u"),c4=r((e,n)=>{var a;return n==="left"?e.offsetLeft:(((a=e.offsetParent instanceof HTMLElement?e.offsetParent:null)==null?void 0:a.offsetWidth)??0)-e.offsetWidth-e.offsetLeft},"F"),f4=r(e=>e.offsetWidth>0&&e.offsetHeight>0,"H"),h4=r((e,n)=>{!customElements.get(e)&&customElements.define(e,n)},"st");

export function X(e,n,{reverse:a=!1}={}){const o=e.length;for(let u=a?o-1:0;a?u>=0:u<o;a?u--:u++)n(e[u],u)}

export function nt(e,n,a,o){const u=n.formatToParts(e);a&&u.unshift({type:"prefix",value:a}),o&&u.push({type:"suffix",value:o});const f=[],p=[],d=[],m=[],g={},y=r(D=>`${D}:${g[D]=(g[D]??-1)+1}`,"p");let v="",x=!1,A=!1;for(const D of u){v+=D.value;const C=D.type==="minusSign"||D.type==="plusSign"?"sign":D.type;C==="integer"?(x=!0,p.push(...D.value.split("").map(B=>({type:C,value:parseInt(B)})))):C==="group"?p.push({type:C,value:D.value}):C==="decimal"?(A=!0,d.push({type:C,value:D.value,key:y(C)})):C==="fraction"?d.push(...D.value.split("").map(B=>({type:C,value:parseInt(B),key:y(C),pos:-1-g[C]}))):(x||A?m:f).push({type:C,value:D.value,key:y(C)})}const M=[];for(let D=p.length-1;D>=0;D--){const C=p[D];M.unshift(C.type==="integer"?{...C,key:y(C.type),pos:g[C.type]}:{...C,key:y(C.type)})}return{pre:f,integer:M,fraction:d,post:m,valueAsString:v,value:typeof e=="string"?parseFloat(e):e}}

const p4=String.raw,g4=(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0})(),y4=typeof CSS<"u"&&CSS.supports&&CSS.supports("line-height","mod(1,1)"),mx=typeof matchMedia<"u"?matchMedia("(prefers-reduced-motion: reduce)"):null,mu="--_number-flow-d-opacity",Im="--_number-flow-d-width",pu="--_number-flow-dx",tp="--_number-flow-d",v4=(()=>{try{return CSS.registerProperty({name:mu,syntax:"<number>",inherits:!1,initialValue:"0"}),CSS.registerProperty({name:pu,syntax:"<length>",inherits:!0,initialValue:"0px"}),CSS.registerProperty({name:Im,syntax:"<number>",inherits:!1,initialValue:"0"}),CSS.registerProperty({name:tp,syntax:"<number>",inherits:!0,initialValue:"0"}),!0}catch{return!1}})(),b4="var(--number-flow-char-height, 1em)",pi="var(--number-flow-mask-height, 0.25em)",px=`calc(${pi} / 2)`,Pd="var(--number-flow-mask-width, 0.5em)",Gi=`calc(${Pd} / var(--scale-x))`,Xl="#000 0, transparent 71%",gx=p4`:host{display:inline-block;direction:ltr;white-space:nowrap;isolation:isolate;line-height:${b4} !important}.number,.number__inner{display:inline-block;transform-origin:left top}:host([data-will-change]) :is(.number,.number__inner,.section,.digit,.digit__num,.symbol){will-change:transform}.number{--scale-x:calc(1 + var(${Im}) / var(--width));transform:translateX(var(${pu})) scaleX(var(--scale-x));margin:0 calc(-1 * ${Pd});position:relative;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 ${Gi},#000 calc(100% - ${Gi}),transparent ),linear-gradient(to bottom,transparent 0,#000 ${pi},#000 calc(100% - ${pi}),transparent 100% ),radial-gradient(at bottom right,${Xl}),radial-gradient(at bottom left,${Xl}),radial-gradient(at top left,${Xl}),radial-gradient(at top right,${Xl});-webkit-mask-size:100% calc(100% - ${pi} * 2),calc(100% - ${Gi} * 2) 100%,${Gi} ${pi},${Gi} ${pi},${Gi} ${pi},${Gi} ${pi};-webkit-mask-position:center,center,top left,top right,bottom right,bottom left;-webkit-mask-repeat:no-repeat}.number__inner{padding:${px} ${Pd};transform:scaleX(calc(1 / var(--scale-x))) translateX(calc(-1 * var(${pu})))}:host > :not(.number){z-index:5}.section,.symbol{display:inline-block;position:relative;isolation:isolate}.section::after{content:'\200b';display:inline-block}.section--justify-left{transform-origin:center left}.section--justify-right{transform-origin:center right}.section > [inert],.symbol > [inert]{margin:0 !important;position:absolute !important;z-index:-1}.digit{display:inline-block;position:relative;--c:var(--current) + var(${tp})}.digit__num,.number .section::after{padding:${px} 0}.digit__num{display:inline-block;--offset-raw:mod(var(--length) + var(--n) - mod(var(--c),var(--length)),var(--length));--offset:calc( var(--offset-raw) - var(--length) * round(down,var(--offset-raw) / (var(--length) / 2),1) );--y:clamp(-100%,var(--offset) * 100%,100%);transform:translateY(var(--y))}.digit__num[inert]{position:absolute;top:0;left:50%;transform:translateX(-50%) translateY(var(--y))}.digit:not(.is-spinning) .digit__num[inert]{display:none}.symbol__value{display:inline-block;mix-blend-mode:plus-lighter;white-space:pre}.section--justify-left .symbol > [inert]{left:0}.section--justify-right .symbol > [inert]{right:0}.animate-presence{opacity:calc(1 + var(${mu}))}`,x4=HTMLElement,S4=y4&&g4&&v4;

let Kl;

// Component: J
const Cp=class Cp extends x4{constructor(){super(),this.created=!1,this.batched=!1;const{animated:n,...a}=this.constructor.defaultProps;this._animated=this.computedAnimated=n,Object.assign(this,a)}get animated(){return this._animated}set animated(n){var a;this.animated!==n&&(this._animated=n,(a=this.shadowRoot)==null||a.getAnimations().forEach(o=>o.finish()))}set data(n){var a;if(n==null)return;const{pre:o,integer:u,fraction:f,post:p,value:d}=n;if(this.created){const m=this._data;this._data=n,this.computedTrend=typeof this.trend=="function"?this.trend(m.value,d):this.trend,this.computedAnimated=S4&&this._animated&&(!this.respectMotionPreference||!(mx!=null&&mx.matches))&&f4(this),(a=this.plugins)==null||a.forEach(g=>{var y;return(y=g.onUpdate)==null?void 0:y.call(g,n,m,this)}),this.batched||this.willUpdate(),this._pre.update(o),this._num.update({integer:u,fraction:f}),this._post.update(p),this.batched||this.didUpdate()}else{this._data=n,this.attachShadow({mode:"open"});try{this._internals??(this._internals=this.attachInternals()),this._internals.role="img"}catch{}if(typeof CSSStyleSheet<"u"&&this.shadowRoot.adoptedStyleSheets)Kl||(Kl=new CSSStyleSheet,Kl.replaceSync(gx)),this.shadowRoot.adoptedStyleSheets=[Kl];else{const m=document.createElement("style");m.textContent=gx,this.shadowRoot.appendChild(m)}this._pre=new bu(this,o,{justify:"right",part:"left"}),this.shadowRoot.appendChild(this._pre.el),this._num=new Hd(this,u,f),this.shadowRoot.appendChild(this._num.el),this._post=new bu(this,p,{justify:"left",part:"right"}),this.shadowRoot.appendChild(this._post.el),this.created=!0}try{this._internals.ariaLabel=n.valueAsString}catch{}}willUpdate(){this._pre.willUpdate(),this._num.willUpdate(),this._post.willUpdate()}didUpdate(){if(!this.computedAnimated)return;this._abortAnimationsFinish?this._abortAnimationsFinish.abort():this.dispatchEvent(new Event("animationsstart")),this._pre.didUpdate(),this._num.didUpdate(),this._post.didUpdate();const n=new AbortController;Promise.all(this.shadowRoot.getAnimations().map(a=>a.finished)).then(()=>{n.signal.aborted||(this.dispatchEvent(new Event("animationsfinish")),this._abortAnimationsFinish=void 0)}),this._abortAnimationsFinish=n}};

let gu=Cp;

gu.defaultProps={transformTiming:{duration:900,easing:"linear(0,.005,.019,.039,.066,.096,.129,.165,.202,.24,.278,.316,.354,.39,.426,.461,.494,.526,.557,.586,.614,.64,.665,.689,.711,.731,.751,.769,.786,.802,.817,.831,.844,.856,.867,.877,.887,.896,.904,.912,.919,.925,.931,.937,.942,.947,.951,.955,.959,.962,.965,.968,.971,.973,.976,.978,.98,.981,.983,.984,.986,.987,.988,.989,.99,.991,.992,.992,.993,.994,.994,.995,.995,.996,.996,.9963,.9967,.9969,.9972,.9975,.9977,.9979,.9981,.9982,.9984,.9985,.9987,.9988,.9989,1)"},spinTiming:void 0,opacityTiming:{duration:450,easing:"ease-out"},animated:!0,trend:r((e,n)=>Math.sign(n-e),"trend"),respectMotionPreference:!0,plugins:void 0,digits:void 0};

// Component: Q
const Vp=class Vp{constructor(n,a,o,{className:u,...f}={}){this.flow=n,this._integer=new vu(n,a,{justify:"right",part:"integer"}),this._fraction=new vu(n,o,{justify:"left",part:"fraction"}),this._inner=gi("span",{className:"number__inner"},[this._integer.el,this._fraction.el]),this.el=gi("span",{...f,part:"number",className:`number ${u??""}`},[this._inner])}willUpdate(){this._prevWidth=this.el.offsetWidth,this._prevLeft=this.el.getBoundingClientRect().left,this._integer.willUpdate(),this._fraction.willUpdate()}update({integer:n,fraction:a}){this._integer.update(n),this._fraction.update(a)}didUpdate(){const n=this.el.getBoundingClientRect();this._integer.didUpdate(),this._fraction.didUpdate();const a=this._prevLeft-n.left,o=this.el.offsetWidth,u=this._prevWidth-o;this.el.style.setProperty("--width",String(o)),this.el.animate({[pu]:[`${a}px`,"0px"],[Im]:[u,0]},{...this.flow.transformTiming,composite:"accumulate"})}};

let Hd=Vp;

// Component: W
const Op=class Op{constructor(n,a,{justify:o,className:u,...f},p){this.flow=n,this.children=new Map,this.onCharRemove=m=>()=>{this.children.delete(m)},this.justify=o;const d=a.map(m=>this.addChar(m).el);this.el=gi("span",{...f,className:`section section--justify-${o} ${u??""}`},p?p(d):d)}addChar(n,{startDigitsAtZero:a=!1,...o}={}){const u=n.type==="integer"||n.type==="fraction"?new Su(this,n.type,a?0:n.value,n.pos,{...o,onRemove:this.onCharRemove(n.key)}):new Gd(this,n.type,n.value,{...o,onRemove:this.onCharRemove(n.key)});return this.children.set(n.key,u),u}unpop(n){n.el.removeAttribute("inert"),n.el.style.top="",n.el.style[this.justify]=""}pop(n){n.forEach(a=>{a.el.style.top=`${a.el.offsetTop}px`,a.el.style[this.justify]=`${c4(a.el,this.justify)}px`}),n.forEach(a=>{a.el.setAttribute("inert",""),a.present=!1})}addNewAndUpdateExisting(n){const a=new Map,o=new Map,u=this.justify==="left",f=u?"prepend":"append";if(d4(n,p=>{let d;this.children.has(p.key)?(d=this.children.get(p.key),o.set(p,d),this.unpop(d),d.present=!0):(d=this.addChar(p,{startDigitsAtZero:!0,animateIn:!0}),a.set(p,d)),this.el[f](d.el)},{reverse:u}),this.flow.computedAnimated){const p=this.el.getBoundingClientRect();a.forEach(d=>{d.willUpdate(p)})}a.forEach((p,d)=>{p.update(d.value)}),o.forEach((p,d)=>{p.update(d.value)})}willUpdate(){const n=this.el.getBoundingClientRect();this._prevOffset=n[this.justify],this.children.forEach(a=>a.willUpdate(n))}didUpdate(){const n=this.el.getBoundingClientRect();this.children.forEach(u=>u.didUpdate(n));const a=n[this.justify],o=this._prevOffset-a;o&&this.children.size&&this.el.animate({transform:[`translateX(${o}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"})}};

let yu=Op;

// Component: L
const Bp=class Bp extends yu{update(n){const a=new Map;this.children.forEach((o,u)=>{n.find(f=>f.key===u)||a.set(u,o),this.unpop(o)}),this.addNewAndUpdateExisting(n),a.forEach(o=>{o instanceof Su&&o.update(0)}),this.pop(a)}};

let vu=Bp;

// Component: N
const $p=class $p extends yu{update(n){const a=new Map;this.children.forEach((o,u)=>{n.find(f=>f.key===u)||a.set(u,o)}),this.pop(a),this.addNewAndUpdateExisting(n)}};

let bu=$p;

// Component: R
const zp=class zp{constructor(n,a,{onRemove:o,animateIn:u=!1}={}){this.flow=n,this.el=a,this._present=!0,this._remove=()=>{var f;this.el.remove(),(f=this._onRemove)==null||f.call(this)},this.el.classList.add("animate-presence"),this.flow.computedAnimated&&u&&this.el.animate({[mu]:[-.9999,0]},{...this.flow.opacityTiming,composite:"accumulate"}),this._onRemove=o}get present(){return this._present}set present(n){if(this._present!==n){if(this._present=n,n?this.el.removeAttribute("inert"):this.el.setAttribute("inert",""),!this.flow.computedAnimated){n||this._remove();return}this.el.style.setProperty("--_number-flow-d-opacity",n?"0":"-.999"),this.el.animate({[mu]:n?[-.9999,0]:[.999,0]},{...this.flow.opacityTiming,composite:"accumulate"}),n?this.flow.removeEventListener("animationsfinish",this._remove):this.flow.addEventListener("animationsfinish",this._remove,{once:!0})}}};

let mo=zp;

// Component: B
const jp=class jp extends mo{constructor(n,a,o,u){super(n.flow,o,u),this.section=n,this.value=a,this.el=o}};

let xu=jp;

// Component: D
const Lp=class Lp extends xu{constructor(n,a,o,u,f){var p,d;const m=(((d=(p=n.flow.digits)==null?void 0:p[u])==null?void 0:d.max)??9)+1,g=Array.from({length:m}).map((v,x)=>{const A=gi("span",{className:"digit__num"},[document.createTextNode(String(x))]);return x!==o&&A.setAttribute("inert",""),A.style.setProperty("--n",String(x)),A}),y=gi("span",{part:`digit ${a}-digit`,className:"digit"},g);y.style.setProperty("--current",String(o)),y.style.setProperty("--length",String(m)),super(n,o,y,f),this.pos=u,this._onAnimationsFinish=()=>{this.el.classList.remove("is-spinning")},this._numbers=g,this.length=m}willUpdate(n){const a=this.el.getBoundingClientRect();this._prevValue=this.value;const o=a[this.section.justify]-n[this.section.justify],u=a.width/2;this._prevCenter=this.section.justify==="left"?o+u:o-u}update(n){this.el.style.setProperty("--current",String(n)),this._numbers.forEach((a,o)=>o===n?a.removeAttribute("inert"):a.setAttribute("inert","")),this.value=n}didUpdate(n){const a=this.el.getBoundingClientRect(),o=a[this.section.justify]-n[this.section.justify],u=a.width/2,f=this.section.justify==="left"?o+u:o-u,p=this._prevCenter-f;p&&this.el.animate({transform:[`translateX(${p}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"});const d=this.getDelta();d&&(this.el.classList.add("is-spinning"),this.el.animate({[tp]:[-d,0]},{...this.flow.spinTiming??this.flow.transformTiming,composite:"accumulate"}),this.flow.addEventListener("animationsfinish",this._onAnimationsFinish,{once:!0}))}getDelta(){var n;if(this.flow.plugins)for(const u of this.flow.plugins){const f=(n=u.getDelta)==null?void 0:n.call(u,this.value,this._prevValue,this);if(f!=null)return f}const a=this.value-this._prevValue,o=this.flow.computedTrend||Math.sign(a);return o<0&&this.value>this._prevValue?this.value-this.length-this._prevValue:o>0&&this.value<this._prevValue?this.length-this._prevValue+this.value:a}};

let Su=Lp;

const Np=class Np extends xu{constructor(n,a,o,u){const f=gi("span",{className:"symbol__value",textContent:o});super(n,o,gi("span",{part:`symbol ${a}`,className:"symbol"},[f]),u),this.type=a,this._children=new Map,this._onChildRemove=p=>()=>{this._children.delete(p)},this._children.set(o,new mo(this.flow,f,{onRemove:this._onChildRemove(o)}))}willUpdate(n){if(this.type==="decimal")return;const a=this.el.getBoundingClientRect();this._prevOffset=a[this.section.justify]-n[this.section.justify]}update(n){if(this.value!==n){const a=this._children.get(this.value);a&&(a.present=!1);const o=this._children.get(n);if(o)o.present=!0;else{const u=gi("span",{className:"symbol__value",textContent:n});this.el.appendChild(u),this._children.set(n,new mo(this.flow,u,{animateIn:!0,onRemove:this._onChildRemove(n)}))}}this.value=n}didUpdate(n){if(this.type==="decimal")return;const a=this.el.getBoundingClientRect()[this.section.justify]-n[this.section.justify],o=this._prevOffset-a;o&&this.el.animate({transform:[`translateX(${o}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"})}};

let Gd=Np;

var xx;

// Component: NumberFlowElement
const T4=parseInt((xx=k.version.match(/^(\d+)\./))==null?void 0:xx[1]),ep=T4>=19,A4=["data","digits"],Up=class Up extends gu{attributeChangedCallback(n,a,o){this[n]=JSON.parse(o)}};

let po=Up;

po.observedAttributes=ep?[]:A4;

h4("number-flow-react",po);

const Eh={},yx=ep?e=>e:JSON.stringify;

export function splitProps(e){const{transformTiming:n,spinTiming:a,opacityTiming:o,animated:u,respectMotionPreference:f,trend:p,plugins:d,...m}=e;return[{transformTiming:n,spinTiming:a,opacityTiming:o,animated:u,respectMotionPreference:f,trend:p,plugins:d},m]}

// Component: NumberFlowImpl
const _p=class _p extends k.Component{updateProperties(n){if(!this.el)return;this.el.batched=!this.props.isolate;const[a]=vx(this.props);Object.entries(a).forEach(([o,u])=>{this.el[o]=u??po.defaultProps[o]}),n!=null&&n.onAnimationsStart&&this.el.removeEventListener("animationsstart",n.onAnimationsStart),this.props.onAnimationsStart&&this.el.addEventListener("animationsstart",this.props.onAnimationsStart),n!=null&&n.onAnimationsFinish&&this.el.removeEventListener("animationsfinish",n.onAnimationsFinish),this.props.onAnimationsFinish&&this.el.addEventListener("animationsfinish",this.props.onAnimationsFinish)}componentDidMount(){this.updateProperties(),ep&&this.el&&(this.el.digits=this.props.digits,this.el.data=this.props.data)}getSnapshotBeforeUpdate(n){var a;if(this.updateProperties(n),n.data!==this.props.data){if(this.props.group)return this.props.group.willUpdate(),()=>{var o;return(o=this.props.group)==null?void 0:o.didUpdate()};if(!this.props.isolate)return(a=this.el)==null||a.willUpdate(),()=>{var o;return(o=this.el)==null?void 0:o.didUpdate()}}return null}componentDidUpdate(n,a,o){o==null||o()}handleRef(n){this.props.innerRef&&(this.props.innerRef.current=n),this.el=n}render(){const[n,{innerRef:a,className:o,data:u,willChange:f,isolate:p,group:d,digits:m,onAnimationsStart:g,onAnimationsFinish:y,...v}]=vx(this.props);return k.createElement("number-flow-react",{ref:this.handleRef,"data-will-change":f?"":void 0,class:o,...v,dangerouslySetInnerHTML:{__html:""},suppressHydrationWarning:!0,digits:yx(m),data:yx(u)})}constructor(n){super(n),this.handleRef=this.handleRef.bind(this)}};

let Yd=_p;

const M4=k.forwardRef(r(function({value:n,locales:a,format:o,prefix:u,suffix:f,...p},d){k.useImperativeHandle(d,()=>m.current,[]);const m=k.useRef(),g=k.useContext(w4);g==null||g.useRegister(m);const y=k.useMemo(()=>a?JSON.stringify(a):"",[a]),v=k.useMemo(()=>o?JSON.stringify(o):"",[o]),x=k.useMemo(()=>{var M;const A=Eh[M=`${y}:${v}`]??(Eh[M]=new Intl.NumberFormat(a,o));return m4(n,A,u,f)},[n,y,v,u,f]);return k.createElement(Yd,{...p,group:g,data:x,innerRef:m})},"NumberFlow")),w4=k.createContext(void 0);

const E4=r(e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),"toKebabCase"),D4=r(e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(n,a,o)=>o?o.toUpperCase():a.toLowerCase()),"toCamelCase"),bx=r(e=>{const n=D4(e);return n.charAt(0).toUpperCase()+n.slice(1)},"toPascalCase"),YA=r((...e)=>e.filter((n,a,o)=>!!n&&n.trim()!==""&&o.indexOf(n)===a).join(" ").trim(),"mergeClasses"),R4=r(e=>{for(const n in e)if(n.startsWith("aria-")||n==="role"||n==="title")return!0},"hasA11yProp");

var C4={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};

const V4=k.forwardRef(({color:e="currentColor",size:n=24,strokeWidth:a=2,absoluteStrokeWidth:o,className:u="",children:f,iconNode:p,...d},m)=>k.createElement("svg",{ref:m,...C4,width:n,height:n,stroke:e,strokeWidth:o?Number(a)*24/Number(n):a,className:YA("lucide",u),...!f&&!R4(d)&&{"aria-hidden":"true"},...d},[...p.map(([g,y])=>k.createElement(g,y)),...Array.isArray(f)?f:[f]]));

const Ru=r((e,n)=>{const a=k.forwardRef(({className:o,...u},f)=>k.createElement(V4,{ref:f,iconNode:n,className:YA(`lucide-${E4(bx(e))}`,`lucide-${e}`,o),...u}));return a.displayName=bx(e),a},"createLucideIcon");

const O4=[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]],Dh=Ru("briefcase",O4);

const B4=[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]],$4=Ru("check-check",B4);

const z4=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],Rh=Ru("database",z4);

const j4=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]],Ch=Ru("server",j4),L4=[{name:"Starter",description:"Great for small businesses and startups looking to get started with AI",price:12,yearlyPrice:99,buttonText:"Get started",buttonVariant:"outline",features:[{text:"Up to 10 boards per workspace",icon:<Dh size={20} />},{text:"Up to 10GB storage",icon:<Rh size={20} />},{text:"Limited analytics",icon:<Ch size={20} />}],includes:["Free includes:","Unlimted Cards","Custom background & stickers","2-factor authentication","Up to 2 individual users","Up to 2 workspaces"]},{name:"Business",description:"Best value for growing businesses that need more advanced features",price:48,yearlyPrice:399,buttonText:"Get started",buttonVariant:"default",popular:!0,features:[{text:"Unlimted boards",icon:<Dh size={20} />},{text:"Storage (250MB/file)",icon:<Rh size={20} />},{text:"100 workspace command runs",icon:<Ch size={20} />}],includes:["Everything in Starter, plus:","Advanced checklists","Custom fields","Servedless functions","Up to 10 individual users","Up to 10 workspaces"]},{name:"Enterprise",description:"Advanced plan with enhanced security and unlimited access for large teams",price:96,yearlyPrice:899,buttonText:"Get started",buttonVariant:"outline",features:[{text:"Unlimited board",icon:<Dh size={20} />},{text:"Unlimited storage ",icon:<Rh size={20} />},{text:"Unlimited workspaces",icon:<Ch size={20} />}],includes:["Everything in Business, plus:","Multi-board management","Multi-board guest","Attachment permissions","Custom roles","Custom boards"]}],N4=r(({onSwitch:e,className:n})=>{const[a,o]=k.useState("0"),u=r(f=>{o(f),e(f)},"handleSwitch");return <div className={Je("flex justify-center",n)}>
    <div className="relative z-10 mx-auto flex w-fit rounded-xl bg-neutral-50 border border-gray-200 p-1">
      <button onClick={r(()=>u("0"),"onClick")} className={Je("relative z-10 w-fit cursor-pointer h-12 rounded-xl sm:px-6 px-3 sm:py-2 py-1 font-medium transition-colors sm:text-base text-sm",a==="0"?"text-white":"text-muted-foreground hover:text-black")}>
        {a==="0"&&<td.span layoutId="switch" className="absolute top-0 left-0  h-12 w-full rounded-xl border-4 shadow-sm shadow-orange-600 border-orange-600 bg-gradient-to-t from-orange-500 via-orange-400 to-orange-600" transition={{type:"spring",stiffness:500,damping:30}} />}
        <span className="relative">Monthly Billing</span>
      </button>
      <button onClick={r(()=>u("1"),"onClick")} className={Je("relative z-10 w-fit cursor-pointer h-12 flex-shrink-0 rounded-xl sm:px-6 px-3 sm:py-2 py-1 font-medium transition-colors sm:text-base text-sm",a==="1"?"text-white":"text-muted-foreground hover:text-black")}>
        {a==="1"&&<td.span layoutId="switch" className="absolute top-0 left-0  h-12 w-full rounded-xl border-4 shadow-sm shadow-orange-600 border-orange-600 bg-gradient-to-t from-orange-500 via-orange-400 to-orange-600" transition={{type:"spring",stiffness:500,damping:30}} />}
        <span className="relative flex items-center gap-2">
          Yearly Billing
          <span className="rounded-full bg-orange-50 px-2 py-0.5 text-xs font-medium text-black">Save 20%</span>
        </span>
      </button>
    </div>
  </div>},"PricingSwitch");

export function PricingSection5(){const[e,n]=k.useState(!1),a=k.useRef(null),o={visible:r(f=>({y:0,opacity:1,filter:"blur(0px)",transition:{delay:f*.4,duration:.5}}),"visible"),hidden:{filter:"blur(10px)",y:-20,opacity:0}},u=r(f=>n(Number.parseInt(f)===1),"togglePricingPeriod");return <div className="px-4 pt-20 min-h-screen max-w-7xl mx-auto relative" ref={a}>
    <article className="text-left mb-6 space-y-4 max-w-2xl">
      <h2 className="md:text-6xl text-4xl capitalize font-medium text-gray-900 mb-4">
        <GA splitBy="words" staggerDuration={.15} staggerFrom="first" reverse={!0} containerClassName="justify-start" transition={{type:"spring",stiffness:250,damping:40,delay:0}}>We've got a plan that's perfect for you</GA>
      </h2>
      <hh as="p" animationNum={0} timelineRef={a} customVariants={o} className="md:text-base text-sm text-gray-600 w-[80%]">
        Trusted by millions, We help teams all around the world, Explore which option is right for you.
      </hh>
      <hh as="div" animationNum={1} timelineRef={a} customVariants={o}><N4 onSwitch={u} className="w-fit" /></hh>
    </article>
    <div className="grid md:grid-cols-3 gap-4 py-6">
      {L4.map((f,p)=><hh key={f.name} as="div" animationNum={2+p} timelineRef={a} customVariants={o}>
          <$x className={`relative border border-neutral-200 ${f.popular?"ring-2 ring-orange-500 bg-orange-50":"bg-white "}`}>
            <zx className="text-left ">
              <div className="flex justify-between">
                <h3 className="xl:text-3xl md:text-2xl text-3xl font-semibold text-gray-900 mb-2">
                  {f.name}
                   Plan
                </h3>
                {f.popular&&<div className="">
                    <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">Popular</span>
                  </div>}
              </div>
              <p className="xl:text-sm md:text-xs text-sm text-gray-600 mb-4">{f.description}</p>
              <div className="flex items-baseline">
                <span className="text-4xl font-semibold text-gray-900">
                  $
                  <M4 format={{currency:"USD"}} value={e?f.yearlyPrice:f.price} className="text-4xl font-semibold" />
                </span>
                <span className="text-gray-600 ml-1">
                  /
                  {e?"year":"month"}
                </span>
              </div>
            </zx>
            <jx className="pt-0">
              <button className={`w-full mb-6 p-4 text-xl rounded-xl ${f.popular?"bg-gradient-to-t from-orange-500 to-orange-600  shadow-lg shadow-orange-500 border border-orange-400 text-white":f.buttonVariant==="outline"?"bg-gradient-to-t from-neutral-900 to-neutral-600  shadow-lg shadow-neutral-900 border border-neutral-700 text-white":""}`}>{f.buttonText}</button>
              <button className="w-full mb-6 p-4 text-xl rounded-xl bg-white text-black border border-gray-200 shadow-lg shadow-gray-200">Click to Sale</button>
              <div className="space-y-3 pt-4 border-t border-neutral-200">
                <h2 className="text-xl font-semibold uppercase text-gray-900 mb-3">Features</h2>
                <h4 className="font-medium text-base text-gray-900 mb-3">{f.includes[0]}</h4>
                <ul className="space-y-2 font-semibold">
                  {f.includes.slice(1).map((d,m)=><li key={m} className="flex items-center">
                      <span className="h-6 w-6 bg-white border border-orange-500 rounded-full grid place-content-center mt-0.5 mr-3"><$4 className="h-4 w-4 text-orange-500 " /></span>
                      <span className="text-sm text-gray-600">{d}</span>
                    </li>)}
                </ul>
              </div>
            </jx>
          </$x>
        </hh>)}
    </div>
  </div>}

export function DemoOne(){return <div className="w-full bg-neutral-100"><PricingSection5 /></div>}

export function App(){const n=new URL(window.location.href).searchParams.get("theme");return <DE defaultTheme={n||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </DE>}
