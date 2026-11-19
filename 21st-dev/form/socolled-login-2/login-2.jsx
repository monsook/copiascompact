/**
 * Login 2 (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: socolled
 * Source: https://21st.dev/@socolled/components/login-2
 * Detected Dependencies: react, react-dom, @radix-ui/react-primitives, next-themes
 * Discovered Symbols: cn, isValidOrientation, DemoOne
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

function $n(...o){return Rv(Zd(o))}

const Dv=Vd("inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-destructive-foreground hover:bg-destructive/90",outline:"border border-input bg-background hover:bg-accent hover:text-accent-foreground",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-10 px-4 py-2",sm:"h-9 rounded-md px-3",lg:"h-11 rounded-md px-8",icon:"h-10 w-10"}},defaultVariants:{variant:"default",size:"default"}}),Ef=Sl.forwardRef(({className:o,variant:S,size:b,asChild:s=!1,...A},_)=>{const N=s?wh:"button";return <initTailwindMerge className={$n(Dv({variant:S,size:b,className:o}))} ref={_} {...A} />});

Ef.displayName="Button";

const Af=Sl.forwardRef(({className:o,type:S,...b},s)=><input type={S} className={$n("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",o)} ref={s} {...b} />);

Af.displayName="Input";

jd();

var Uv=["a","button","div","form","h2","h3","img","input","label","li","nav","ol","p","select","span","svg","ul"],lm=Uv.reduce((o,S)=>{const b=Xd(`Primitive.${S}`),s=Sl.forwardRef((A,_)=>{const{asChild:N,...X}=A,R=N?b:S;return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),<findCurrentFiberUsingSlowPath {...X} ref={_} />});return s.displayName=`Primitive.${S}`,{...o,[S]:s}},{}),Nv="Label",tm=Sl.forwardRef((o,S)=><lm.label {...o} ref={S} onMouseDown={i(b=>{var A;b.target.closest("button, input, select, textarea")||((A=o.onMouseDown)==null||A.call(o,b),!b.defaultPrevented&&b.detail>1&&b.preventDefault())},"onMouseDown")} />);

tm.displayName=Nv;

var em=tm;

const Hv=Vd("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"),zf=Sl.forwardRef(({className:o,...S},b)=><em ref={b} className={$n(Hv(),o)} {...S} />);

zf.displayName=em.displayName;

var qv="Separator",Yd="horizontal",Cv=["horizontal","vertical"],am=Sl.forwardRef((o,S)=>{const{decorative:b,orientation:s=Yd,...A}=o,_=Bv(s)?s:Yd,X=b?{role:"none"}:{"aria-orientation":_==="vertical"?_:void 0,role:"separator"};return <lm.div data-orientation={_} {...X} {...A} ref={S} />});

am.displayName=qv;

export function isValidOrientation(o){return Cv.includes(o)}

var um=am;

const nm=Sl.forwardRef(({className:o,orientation:S="horizontal",decorative:b=!0,...s},A)=><um ref={A} decorative={b} orientation={S} className={$n("shrink-0 bg-border",S==="horizontal"?"h-[1px] w-full":"h-full w-[1px]",o)} {...s} />);

nm.displayName=um.displayName;

const Yv=i(o=><svg fill="currentColor" viewBox="0 0 24 24" {...o}>
    <path d="M3.06364 7.50914C4.70909 4.24092 8.09084 2 12 2C14.6954 2 16.959 2.99095 18.6909 4.60455L15.8227 7.47274C14.7864 6.48185 13.4681 5.97727 12 5.97727C9.39542 5.97727 7.19084 7.73637 6.40455 10.1C6.2045 10.7 6.09086 11.3409 6.09086 12C6.09086 12.6591 6.2045 13.3 6.40455 13.9C7.19084 16.2636 9.39542 18.0227 12 18.0227C13.3454 18.0227 14.4909 17.6682 15.3864 17.0682C16.4454 16.3591 17.15 15.3 17.3818 14.05H12V10.1818H21.4181C21.5364 10.8363 21.6 11.5182 21.6 12.2273C21.6 15.2727 20.5091 17.8363 18.6181 19.5773C16.9636 21.1046 14.7 22 12 22C8.09084 22 4.70909 19.7591 3.06364 16.4909C2.38638 15.1409 2 13.6136 2 12C2 10.3864 2.38638 8.85911 3.06364 7.50914Z" />
  </svg>,"GoogleIcon"),Gv=i(()=><div className="flex items-center justify-center min-h-screen">
    <div className="flex flex-1 flex-col justify-center px-4 py-10 lg:px-6">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="text-center text-xl font-semibold text-foreground">Log in or create account</h2>
        <form action="#" method="post" className="mt-6 space-y-4">
          <div>
            <zf htmlFor="email-login-02" className="text-sm font-medium text-foreground dark:text-foreground">Email</zf>
            <Af type="email" id="email-login-02" name="email-login-02" autoComplete="email" placeholder="ephraim@blocks.so" className="mt-2" />
          </div>
          <div>
            <zf htmlFor="password-login-02" className="text-sm font-medium text-foreground dark:text-foreground">Password</zf>
            <Af type="password" id="password-login-02" name="password-login-02" autoComplete="password" placeholder="**************" className="mt-2" />
          </div>
          <Ef type="submit" className="mt-4 w-full py-2 font-medium">Sign in</Ef>
        </form>
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center"><nm className="w-full" /></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-background px-2 text-muted-foreground">or with</span></div>
        </div>
        <Ef variant="outline" className="flex w-full items-center justify-center space-x-2 py-2" asChild={!0}>
          <a href="#">
            <Yv className="size-5" aria-hidden={!0} />
            <span className="text-sm font-medium">Sign in with Google</span>
          </a>
        </Ef>
        <p className="mt-4 text-xs text-muted-foreground dark:text-muted-foreground">
          By signing in, you agree to our
           
          <a href="#" className="underline underline-offset-4">terms of service</a>
           
          and
           
          <a href="#" className="underline underline-offset-4">privacy policy</a>
          .
        </p>
      </div>
    </div>
  </div>,"Login2");

export function DemoOne(){return <Gv />}

export function App(){const S=new URL(window.location.href).searchParams.get("theme");return <Qh defaultTheme={S||"light"} enableSystem={!0}>
    <div className="w-screen min-h-screen flex justify-center items-center"><App$1 /></div>
  </Qh>}
