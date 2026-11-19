/**
 * Premium Auth (Decompiled by Studio DNA Engine v3.0 — Vite JSX Decompiler)
 * Author: dhileepkumargm
 * Source: https://21st.dev/@dhileepkumargm/components/premium-auth
 * Detected Dependencies: react, react-dom, lucide-react, next-themes
 * Discovered Symbols: cn, AuthForm
 * Note: Extracted from public 21st.dev interactive preview bundle for reference & design-system study.
 */

'use client';

export function cn(...s){return vy(q0(s))}

const by=i(s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),"toKebabCase"),py=i(s=>s.replace(/^([A-Z])|[\s-_]+(\w)/g,(T,A,r)=>r?r.toUpperCase():A.toLowerCase()),"toCamelCase"),Cd=i(s=>{const T=py(s);return T.charAt(0).toUpperCase()+T.slice(1)},"toPascalCase"),Pd=i((...s)=>s.filter((T,A,r)=>!!T&&T.trim()!==""&&r.indexOf(T)===A).join(" ").trim(),"mergeClasses"),Sy=i(s=>{for(const T in s)if(T.startsWith("aria-")||T==="role"||T==="title")return!0},"hasA11yProp");

var xy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};

const Ty=Ot.forwardRef(({color:s="currentColor",size:T=24,strokeWidth:A=2,absoluteStrokeWidth:r,className:p="",children:j,iconNode:U,...V},D)=>Ot.createElement("svg",{ref:D,...xy,width:T,height:T,stroke:s,strokeWidth:r?Number(A)*24/Number(T):A,className:Pd("lucide",p),...!j&&!Sy(V)&&{"aria-hidden":"true"},...V},[...U.map(([E,R])=>Ot.createElement(E,R)),...Array.isArray(j)?j:[j]]));

const Bl=i((s,T)=>{const A=Ot.forwardRef(({className:r,...p},j)=>Ot.createElement(Ty,{ref:j,iconNode:T,className:Pd(`lucide-${by(Cd(s))}`,`lucide-${s}`,r),...p}));return A.displayName=Cd(s),A},"createLucideIcon");

const Ay=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],qd=Bl("eye-off",Ay);

const Ey=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Bd=Bl("eye",Ey);

const zy=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],Yd=Bl("key-round",zy);

const My=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],xf=Bl("loader-circle",My);

const _y=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Ny=Bl("lock",_y);

const Oy=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],Tf=Bl("mail",Oy);

const Dy=[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]],Ry=Bl("phone",Dy);

const Uy=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],jy=Bl("shield",Uy);

const Hy=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],ql=Bl("triangle-alert",Hy);

const wy=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Cy=Bl("user",wy),Id=i(s=>{const T={length:s.length>=8,uppercase:/[A-Z]/.test(s),lowercase:/[a-z]/.test(s),number:/\d/.test(s),special:/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(s)},A=Object.values(T).filter(Boolean).length,r=[];return T.length||r.push("At least 8 characters"),T.uppercase||r.push("One uppercase letter"),T.lowercase||r.push("One lowercase letter"),T.number||r.push("One number"),T.special||r.push("One special character"),{score:A,feedback:r,requirements:T}},"calculatePasswordStrength"),qy=i(({password:s})=>{const T=Id(s),A=i(p=>p<=1?"text-destructive":p<=2?"text-orange-500":p<=3?"text-yellow-500":p<=4?"text-blue-500":"text-primary","getStrengthColor"),r=i(p=>p<=1?"Very Weak":p<=2?"Weak":p<=3?"Fair":p<=4?"Good":"Strong","getStrengthText");return s?<div className="mt-2 space-y-2 animate-in fade-in-50 slide-in-from-bottom-1">
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
        <div className={`h-full ${A(T.score)} bg-current rounded-full`} style={{width:`${T.score/5*100}%`}} />
      </div>
      <span className="text-xs text-muted-foreground min-w-[60px]">{r(T.score)}</span>
    </div>
    {T.feedback.length>0&&<div className="grid grid-cols-2 gap-1">
        {T.feedback.map((p,j)=><div key={j} className="flex items-center gap-1 text-xs text-amber-500 dark:text-amber-400">
            <ql className="h-3 w-3" />
            <span>{p}</span>
          </div>)}
      </div>}
  </div>:null},"PasswordStrengthIndicator");

export function AuthForm({onSuccess:s,onClose:T,initialMode:A="login",className:r}){const[p,j]=Ot.useState(A),[U,V]=Ot.useState("details"),[D,E]=Ot.useState(!1),[R,k]=Ot.useState(!1),[I,pt]=Ot.useState(!1),[mt,St]=Ot.useState(""),[F,Zt]=Ot.useState({name:"",email:"",password:"",confirmPassword:"",phone:"",agreeToTerms:!1,rememberMe:!1,verificationCode:""}),[J,xt]=Ot.useState({}),[wt,tt]=Ot.useState({});Ot.useEffect(()=>{const Q=localStorage.getItem("userEmail"),P=localStorage.getItem("rememberMe")==="true";Q&&p==="login"&&Zt(ft=>({...ft,email:Q,rememberMe:P}))},[p]);const Tt=Ot.useCallback((Q,P)=>{let ft="";switch(Q){case"name":typeof P=="string"&&p==="signup"&&!P.trim()&&(ft="Name is required");break;case"email":!P||typeof P=="string"&&!P.trim()?ft="Email is required":typeof P=="string"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(P)&&(ft="Please enter a valid email address");break;case"password":P?typeof P=="string"&&(P.length<8?ft="Password must be at least 8 characters":p==="signup"&&Id(P).score<3&&(ft="Password is too weak")):ft="Password is required";break;case"confirmPassword":p==="signup"&&P!==F.password&&(ft="Passwords do not match");break;case"phone":typeof P=="string"&&P&&!/^\+?[\d\s\-()]+$/.test(P)&&(ft="Please enter a valid phone number");break;case"verificationCode":typeof P=="string"&&p==="signup"&&U==="verification"&&!/^\d{6}$/.test(P)&&(ft="Verification code must be 6 digits");break;case"agreeToTerms":p==="signup"&&!P&&(ft="You must agree to the terms and conditions");break}return ft},[F.password,p,U]),gt=Ot.useCallback((Q,P)=>{if(Zt(ft=>({...ft,[Q]:P})),wt[Q]){const ft=Tt(Q,P);xt(rt=>({...rt,[Q]:ft||void 0}))}},[wt,Tt]),B=Ot.useCallback(Q=>{tt(rt=>({...rt,[Q]:!0}));const P=F[Q],ft=Tt(Q,P);xt(rt=>({...rt,[Q]:ft||void 0}))},[F,Tt]),Ut=Ot.useCallback(()=>{const Q={},P=["email","password"];return p==="signup"&&P.push("name","confirmPassword","agreeToTerms"),U==="verification"&&P.push("verificationCode"),P.forEach(ft=>{const rt=Tt(ft,F[ft]);rt&&(Q[ft]=rt)}),xt(Q),Object.keys(Q).length===0},[p,U,F,Tt]),_l=i(async Q=>{if(Q.preventDefault(),!!Ut()){pt(!0),xt({});try{await new Promise(P=>setTimeout(P,1e3)),p==="login"?(F.rememberMe&&(localStorage.setItem("userEmail",F.email),localStorage.setItem("rememberMe","true")),St("Login successful"),s==null||s({email:F.email})):p==="signup"?U==="details"?(V("verification"),St("Account created! Please verify your email.")):U==="verification"&&(V("complete"),St("Email verified successfully!"),s==null||s({email:F.email,name:F.name})):p==="reset"&&(St("Password reset email sent!"),setTimeout(()=>j("login"),2e3))}catch{xt({general:"Authentication failed. Please try again."})}finally{pt(!1)}}},"handleSubmit"),ll=i(()=>p==="reset"?<div className="space-y-4 animate-in fade-in-50 slide-in-from-right-5">
    <div className="text-center mb-6">
      <Yd className="h-12 w-12 text-primary mx-auto mb-3" />
      <h3 className="text-xl font-semibold mb-2">Password Recovery</h3>
      <p className="text-muted-foreground text-sm">Enter your email address and we'll send you a link to reset your password.</p>
    </div>
    <div>
      <div className="relative">
        <Tf className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <input type="email" placeholder="Email Address" value={F.email} onChange={i(Q=>gt("email",Q.target.value),"onChange")} onBlur={i(()=>B("email"),"onBlur")} className={cl("w-full pl-10 pr-4 py-3 bg-muted/50 border rounded-xl placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all",J.email?"border-destructive":"border-input")} aria-label="Email Address" aria-describedby={J.email?"email-error":void 0} />
        {J.email&&<p id="email-error" className="text-destructive text-xs mt-1 flex items-center gap-1">
            <ql className="h-3 w-3" />
            {J.email}
          </p>}
      </div>
    </div>
    <button type="submit" disabled={I||!F.email} className={cl("w-full relative bg-primary text-primary-foreground font-medium py-3 px-6 rounded-xl transition-all","hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/20","disabled:opacity-50")}>
      <span className="flex items-center justify-center gap-2">
        {I?<xf className="h-5 w-5 animate-spin" />:<>
            <Yd className="h-5 w-5" />
            Send Reset Link
          </>}
      </span>
    </button>
    <div className="text-center">
      <button type="button" onClick={i(()=>j("login"),"onClick")} className="text-primary hover:text-primary/80 text-sm transition-colors">Back to Login</button>
    </div>
  </div>:p==="signup"&&U==="verification"?<div className="space-y-4 animate-in fade-in-50 slide-in-from-right-5">
    <div className="text-center mb-6">
      <Tf className="h-12 w-12 text-primary mx-auto mb-3" />
      <h3 className="text-xl font-semibold mb-2">Verify Your Email</h3>
      <p className="text-muted-foreground text-sm">
        We've sent a 6-digit code to 
        <span className="font-medium">{F.email}</span>
      </p>
    </div>
    <div>
      <div className="relative">
        <input type="text" placeholder="Enter 6-digit code" value={F.verificationCode} onChange={i(Q=>{const P=Q.target.value.replace(/\D/g,"").slice(0,6);gt("verificationCode",P)},"onChange")} onBlur={i(()=>B("verificationCode"),"onBlur")} className={cl("w-full text-center py-3 px-4 bg-muted/50 border rounded-xl text-2xl font-mono tracking-widest placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all",J.verificationCode?"border-destructive":"border-input")} maxLength={6} aria-label="Verification Code" aria-describedby={J.verificationCode?"code-error":void 0} />
        {J.verificationCode&&<p id="code-error" className="text-destructive text-xs mt-1 flex items-center gap-1 justify-center">
            <ql className="h-3 w-3" />
            {J.verificationCode}
          </p>}
      </div>
    </div>
    <button type="submit" disabled={I||F.verificationCode.length!==6} className={cl("w-full relative bg-primary text-primary-foreground font-medium py-3 px-6 rounded-xl transition-all","hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/20","disabled:opacity-50")}>
      <span className="flex items-center justify-center gap-2">{I?<xf className="h-5 w-5 animate-spin" />:"Verify Email"}</span>
    </button>
    <div className="text-center">
      <button type="button" onClick={i(()=>V("details"),"onClick")} className="text-primary hover:text-primary/80 text-sm transition-colors">Back to Details</button>
    </div>
  </div>:p==="signup"&&U==="complete"?<div className="text-center space-y-6 animate-in fade-in-50 slide-in-from-right-5">
    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400">
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    </div>
    <div>
      <h3 className="text-2xl font-bold mb-2">Welcome Aboard!</h3>
      <p className="text-muted-foreground">Your account has been created successfully.</p>
    </div>
    <button onClick={T} className={cl("w-full bg-primary text-primary-foreground font-medium py-3 px-6 rounded-xl","hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/20")}>Get Started</button>
  </div>:<div className="space-y-4 animate-in fade-in-50 slide-in-from-right-5">
    {p==="signup"&&<div>
        <div className="relative">
          <Cy className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input type="text" placeholder="Full Name" value={F.name} onChange={i(Q=>gt("name",Q.target.value),"onChange")} onBlur={i(()=>B("name"),"onBlur")} className={cl("w-full pl-10 pr-4 py-3 bg-muted/50 border rounded-xl placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all",J.name?"border-destructive":"border-input")} aria-label="Full Name" aria-describedby={J.name?"name-error":void 0} />
          {J.name&&<p id="name-error" className="text-destructive text-xs mt-1 flex items-center gap-1">
              <ql className="h-3 w-3" />
              {J.name}
            </p>}
        </div>
      </div>}
    <div>
      <div className="relative">
        <Tf className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <input type="email" placeholder="Email Address" value={F.email} onChange={i(Q=>gt("email",Q.target.value),"onChange")} onBlur={i(()=>B("email"),"onBlur")} className={cl("w-full pl-10 pr-4 py-3 bg-muted/50 border rounded-xl placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all",J.email?"border-destructive":"border-input")} aria-label="Email Address" aria-describedby={J.email?"email-error":void 0} />
        {J.email&&<p id="email-error" className="text-destructive text-xs mt-1 flex items-center gap-1">
            <ql className="h-3 w-3" />
            {J.email}
          </p>}
      </div>
    </div>
    <div>
      <div className="relative">
        <Ny className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <input type={D?"text":"password"} placeholder="Password" value={F.password} onChange={i(Q=>gt("password",Q.target.value),"onChange")} onBlur={i(()=>B("password"),"onBlur")} className={cl("w-full pl-10 pr-12 py-3 bg-muted/50 border rounded-xl placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all",J.password?"border-destructive":"border-input")} aria-label="Password" aria-describedby={J.password?"password-error":void 0} />
        <button type="button" onClick={i(()=>E(!D),"onClick")} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors" aria-label={D?"Hide password":"Show password"}>{D?<qd className="h-5 w-5" />:<Bd className="h-5 w-5" />}</button>
        {J.password&&<p id="password-error" className="text-destructive text-xs mt-1 flex items-center gap-1">
            <ql className="h-3 w-3" />
            {J.password}
          </p>}
      </div>
      {p==="signup"&&<qy password={F.password} />}
    </div>
    {p==="signup"&&<div>
        <div className="relative">
          <jy className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input type={R?"text":"password"} placeholder="Confirm Password" value={F.confirmPassword} onChange={i(Q=>gt("confirmPassword",Q.target.value),"onChange")} onBlur={i(()=>B("confirmPassword"),"onBlur")} className={cl("w-full pl-10 pr-12 py-3 bg-muted/50 border rounded-xl placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all",J.confirmPassword?"border-destructive":"border-input")} aria-label="Confirm Password" aria-describedby={J.confirmPassword?"confirm-password-error":void 0} />
          <button type="button" onClick={i(()=>k(!R),"onClick")} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors" aria-label={R?"Hide confirm password":"Show confirm password"}>{R?<qd className="h-5 w-5" />:<Bd className="h-5 w-5" />}</button>
          {J.confirmPassword&&<p id="confirm-password-error" className="text-destructive text-xs mt-1 flex items-center gap-1">
              <ql className="h-3 w-3" />
              {J.confirmPassword}
            </p>}
        </div>
      </div>}
    {p==="signup"&&<div>
        <div className="relative">
          <Ry className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input type="tel" placeholder="Phone Number (Optional)" value={F.phone} onChange={i(Q=>gt("phone",Q.target.value),"onChange")} onBlur={i(()=>B("phone"),"onBlur")} className={cl("w-full pl-10 pr-4 py-3 bg-muted/50 border rounded-xl placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all",J.phone?"border-destructive":"border-input")} aria-label="Phone Number" aria-describedby={J.phone?"phone-error":void 0} />
          {J.phone&&<p id="phone-error" className="text-destructive text-xs mt-1 flex items-center gap-1">
              <ql className="h-3 w-3" />
              {J.phone}
            </p>}
        </div>
      </div>}
    <div className="flex items-center justify-between">
      {p==="login"?<>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={F.rememberMe} onChange={i(Q=>gt("rememberMe",Q.target.checked),"onChange")} aria-label="Remember me" className="w-4 h-4 rounded border-input bg-muted text-primary focus:ring-primary focus:ring-offset-0" />
            <span className="text-sm text-muted-foreground">Remember me</span>
          </label>
          <button type="button" onClick={i(()=>j("reset"),"onClick")} className="text-sm text-primary hover:text-primary/80 transition-colors">Forgot password?</button>
        </>:<label className="flex items-start gap-2 cursor-pointer">
          <input type="checkbox" checked={F.agreeToTerms} onChange={i(Q=>gt("agreeToTerms",Q.target.checked),"onChange")} className="w-4 h-4 mt-0.5 rounded border-input bg-muted text-primary focus:ring-primary focus:ring-offset-0" aria-describedby={J.agreeToTerms?"terms-error":void 0} />
          <span className="text-sm text-muted-foreground">
            I agree to the
             
            <a href="#" className="text-primary hover:underline transition-colors">Terms of Service</a>
             
            and
             
            <a href="#" className="text-primary hover:underline transition-colors">Privacy Policy</a>
          </span>
        </label>}
    </div>
    {J.agreeToTerms&&<p id="terms-error" className="text-destructive text-xs flex items-center gap-1">
        <ql className="h-3 w-3" />
        {J.agreeToTerms}
      </p>}
    <button type="submit" disabled={I} className={cl("w-full relative bg-primary text-primary-foreground font-medium py-3 px-6 rounded-xl transition-all","hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/20","disabled:opacity-50")}>
      <span className="flex items-center justify-center gap-2">
        {I?<xf className="h-5 w-5 animate-spin" />:p==="login"?"Sign In":"Create Account"}
      </span>
    </button>
  </div>,"renderAuthContent");return <div className={cl("p-6",r)} role="dialog" aria-modal="true" aria-labelledby="auth-title">
    {mt&&<div className="mb-4 p-3 bg-green-500/20 border border-green-400/30 rounded-xl flex items-center gap-2 animate-in fade-in-0 slide-in-from-top-5">
        <svg className="h-4 w-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        <span className="text-green-700 dark:text-green-300 text-sm">{mt}</span>
      </div>}
    {J.general&&<div className="mb-4 p-3 bg-destructive/20 border border-destructive/30 rounded-xl flex items-center gap-2 animate-in fade-in-0 slide-in-from-top-5">
        <ql className="h-4 w-4 text-destructive" />
        <span className="text-destructive text-sm">{J.general}</span>
      </div>}
    <div className="text-center mb-8">
      <h2 id="auth-title" className="text-2xl font-bold mb-2">{p==="login"?"Welcome Back":p==="reset"?"Reset Password":"Create Account"}</h2>
      <p className="text-muted-foreground">
        {p==="login"?"Sign in to your account":p==="reset"?"Recover your account access":"Create a new account"}
      </p>
    </div>
    {p!=="reset"&&<div className="flex bg-muted rounded-xl p-1 mb-6">
        <button onClick={i(()=>j("login"),"onClick")} className={cl("flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all",p==="login"?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground")} type="button">Login</button>
        <button onClick={i(()=>{j("signup"),V("details")},"onClick")} className={cl("flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all",p==="signup"?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground")} type="button">Sign Up</button>
      </div>}
    <form onSubmit={_l}>{ll()}</form>
    {p!=="reset"&&U==="details"&&<div className="text-center mt-6">
        <p className="text-muted-foreground text-sm">
          {p==="login"?"Don't have an account? ":"Already have an account? "}
          <button type="button" onClick={i(()=>j(p==="login"?"signup":"login"),"onClick")} className="text-primary hover:text-primary/80 font-medium transition-colors">{p==="login"?"Sign up":"Sign in"}</button>
        </p>
      </div>}
  </div>}

const Yy=i(()=><AuthForm />,"DemoOne"),Gy=Object.freeze(Object.defineProperty({__proto__:null,DemoOne:Yy},Symbol.toStringTag,{value:"Module"})),Mf=i(s=>typeof s=="function","isReactComponentCandidate"),Xy=i((s,T)=>{const A=s.displayName||s.name||T,r=/^[A-Z]/.test(A)||A.toLowerCase().includes("demo");return{name:A,isValid:r&&Mf(s)}},"getComponentNameAndValidate");

export function App(){const s=[],T=new Set,[A,r]=Ot.useState(void 0),p=i((R,k)=>{if(!R||T.has(R))return;const{name:I,isValid:pt}=Xy(R,k);pt&&Mf(R)&&(s.push({key:`${k}_${I.replace(/\s+/g,"_")}`,label:I,Component:R}),T.add(R))},"addDemo");Ot.useEffect(()=>{s.length>0&&!A&&r(s[0])},[s,A]);const j=i(R=>{const k=R.target.value,I=s.find(pt=>pt.key===k);r(I)},"handleDemoChange"),{default:U,...V}=Gy;U!==void 0&&(Mf(U)?p(U,"default"):Array.isArray(U)?U.forEach((R,k)=>{p(R,`default_array_${k}`)}):typeof U=="object"&&U!==null&&Object.entries(U).forEach(([R,k])=>{p(k,`default_object_${R}`)})),Object.entries(V).forEach(([R,k])=>{p(k,`named_${R}`)});const E=new URL(window.location.href).searchParams.get("theme");return <C0 defaultTheme={E||"light"} enableSystem={!0}>
    {s.length>0&&<div className="fixed top-4 left-4 z-10">
        <select value={A==null?void 0:A.key} onChange={j} className="appearance-none h-8 max-w-[200px] text-sm leading-tight rounded-lg pl-3 pr-7 py-0 border bg-background focus:outline-none focus:ring-0">{s.map(({key:R,label:k})=><option key={R} value={R}>{k}</option>)}</select>
        <div className="absolute top-1/2 transform -translate-y-1/2 right-2 pointer-events-none">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path d="M5.516 7.548c.436-.446 1.043-.48 1.576 0L10 10.405l2.908-2.857c.533-.48 1.14-.446 1.576 0 .436.445.408 1.197 0 1.615l-3.734 3.705c-.533.534-1.39.534-1.923 0l-3.734-3.705c-.408-.418-.436-1.17 0-1.615z" />
          </svg>
        </div>
      </div>}
    <div className="w-screen min-h-screen flex justify-center items-center">
      {s.length===0?<div>Add exports in demo.tsx to preview</div>:A&&<noop.Component key={A.key} />}
    </div>
  </C0>}
