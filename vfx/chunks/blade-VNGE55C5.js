import{b as A,d as bt}from"./chunk-QPX6Z5JV.js";import{d as gt,f as xt}from"./chunk-7XTNYWZ3.js";import{a as rt}from"./chunk-FEINFLOD.js";import"./chunk-TCE2HQOO.js";import{a as vt}from"./chunk-NILJDG6C.js";import"./chunk-XORA44DK.js";import{J as mt,c as ft,x as ut}from"./chunk-2IJQVXZP.js";import{D as dt,O as ht,f as pt}from"./chunk-NWZ6C47M.js";import{a as lt}from"./chunk-Z6D47EXR.js";import"./chunk-6UW75IXT.js";var{sin:$,cos:O,sqrt:Y,max:Q,pow:yt,PI:Et}=Math,W=2*Et,D=[0,0,0],It=[0,1,2,0,2,3,0,3,1,4,1,3,4,3,2,4,2,1];function kt({accent:b,film:a,real:u,rnd:n}){let t={p:[],uv:[],vel:[],span:[],info:[],i:[]},m={p:[],v:[],s:[],b:[],i:[]},L=n();function T(v,g,l,e,f,r){let p=m.p.length/3,k=b===4?2.16:1.04+r*.84;for(let c=0;c<5;c++)m.p.push(v[0],v[1],v[2]),m.v.push(g[0],g[1],g[2]),m.s.push(l,e,f,r);m.b.push(.13,k,.15,1,-.14,.42,.43,.17,-.87,-.81,.03,-.21,-.33,-.77,.16);for(let c of It)m.i.push(p+c)}function i(v){let g=v===2&&(a||u);return function(e,f,r,p,k,c=1){let w=n(),j=n();if(g)return T(e,f,r,p,k,w);let z=t.p.length/3;for(let E=0;E<4;E++)t.p.push(e[0],e[1],e[2]),t.vel.push(f[0],f[1],f[2]),t.span.push(r,p,v,k),t.info.push(w,j,c,L);t.uv.push(-1,-1,1,-1,1,1,-1,1),t.i.push(z,z+1,z+2,z,z+2,z+3)}}return{sprites:t,chips:m,spark:i(0),dust:i(1),shard:i(2),streak:i(3),flash:i(4),ring:i(5),flare:i(6),pulse:i(7),glow:i(8)}}function wt(b,a,u){let{rnd:n,random:t,shape:m,unshape:L,nearest:T,accent:i,mirror:v,arcFlash:g,spirit:l,real:e,paint:f,ink:r,density:p}=b,k=[],c=[1,1.1,1,1.22,.97,.94,1.3,1,.94,1.1][i],w=i===3&&!g;function j(d,y,x,V,o,F){let s=p*x*(e?.72:f?.76:r?.42:1.04);for(let q=0;q<Math.ceil((g?79:98)*s);q++){let P=n()*W,h=yt(n(),.71),_=t(o?.09:-.83,1),M=Y(Q(0,1-_*_)),I=(1.34+5.51*h)*Y(x),tt=[O(P)*M*I+V[0]*2.62*v,_*I+V[1]*2.36+(o?1.46:1.12),$(P)*M*I*.69+V[2]],et=d+yt(n(),3)*.061,U=t(.14,.41)*c;a.spark(y,tt,et,U,t(.009,.029)*(r?1.58:1),t(.7,1.37))}for(let q=0;q<Math.ceil((o?20:7)*s*(w?1.57:1));q++){let P=W*n(),h=t(1.3,4)*x,_=o?t(1.1,5.3):t(.6,2.7),M=t(.026,.093)*x*(w?1.32:1);a.shard(y,[O(P)*h+V[0]*v,_,$(P)*h*.63],d+t(0,.058),t(.25,.55),M,t(.63,1.09))}let S=o?25:g?7:13;for(let q=0;q<Math.ceil(S*Q(.5,s));q++){let P=W*n(),h=t(.82,3.8)*Y(x);a.dust(y,[O(P)*h+V[0]*v,o?t(.41,2.1):t(-.6,.93),$(P)*h*.85],d+t(-.01,.082),t(.25,.59),t(.31,.77)*(w?1.22:1)*F,o?1:.64)}}function z(d,y,x,V,o){if(V&&x>.66){let F=3+Math.floor(6*x);for(let s=0;s<F;s++){let S=W*s/F+t(-.14,.14),q=t(.74,1.96)*Y(x);u(d,.102,.016+x*.027,P=>{let h=q*P,_=S+.15*$(16*P+2.6*s);return[y[0]+h*O(_),.038,y[2]+h*$(_)]},{role:3,decay:.47,count:12})}}if(o&&g||l||r){let F=r?17:11;for(let s=0;s<F;s++){let S=W*(s+n()*.44)/F,q=t(.67,1.96)*x;u(d-.001,.105,t(.018,.054)*(r?1.63:1),P=>{let h=(.16+.84*P)*q;return[y[0]+O(S)*h,y[1]+(V?Math.abs($(S)):$(S))*h,y[2]+.16*P]},{role:2,decay:.17,count:5})}}}function E(d,y=[0,2.14,0],x=1,V=D,o=y[1]<.35){let F=T(d);F&&(y=L(F.sample(.5,.86)),o&&(y[1]=.035));let s=m(y),S=x>1.18;k.push({at:d,point:s,power:x,ground:o});let q=x*(e?.82:r?1.13:1);if(a.flash([s[0],Q(.24,s[1]),s[2]],D,d-.015,.168,.83*q,x),a.flare([s[0],Q(.25,s[1]),s[2]],D,d-.012,.245,.82*q,1),j(d,s,x,V,o,q),g||S||o){let P=o?a.ring:a.pulse;for(let h=0;h<(g?2:1);h++)P(s,D,d+h*.062,o?.32:.26,q*(h?1.18:1.64),1)}if(z(d,y,x,o,S),i===9&&(a.flash([s[0],s[1],s[2]+.09],D,d+.118,.13,.71*x),a.pulse(s,D,d+.12,.27,1.21*x)),i===4||i===0&&g)for(let P=0;P<10;P++){let h=t(.16,2.96),_=t(.81,1.42)*x;u(d,.12,P%2?.054:.025,M=>[y[0]+_*M*O(h),y[1]+1.25*_*M*$(h),y[2]+.33*M],{role:2,decay:.28,count:4})}}function R(d,y,x,V=1){let o=m(d);a.glow(o,D,y,Q(.061,x-y),V);for(let F=0;F<Math.ceil((g?57:22)*p);F++){let s=n()*W,S=t(.52,1.91)*V,q=n();a.streak(o,[O(s)*S,$(s)*S,t(-1,1)*V],y+q*(x-y)*.55,(1-.48*q)*(x-y),t(.012,.036)*(r?1.42:1))}}return{contacts:k,hit:E,charge:R}}var{sin:C,cos:B,hypot:zt,max:H,min:qt,pow:Rt,PI:N}=Math,Z=2*N,At={};function Mt(b,a,u){let n=a===1||a===4||a===7||a===9?-1:1,t=[1,.94,1.065,1.02,.92,1,.98,.89,1.05,1.1][a]*(u?.91:1),m=[1,1.07,.95,.91,1.03,1.08,.96,1.03,.96,1.01][a];function L([v,g,l],e=[0,0,0]){return e[0]=v*n*t,e[1]=H(.035,g*m),e[2]=l+(a===1?v*.12:a===5?-.14*v:0),e}return{mirror:n,shape:L,unshape:([v,g,l])=>{let e=v/(n*t);return[e,g/m,l-(a===1?e*.12:a===5?-.14*e:0)]},nearest:v=>b.bladePaths?.reduce((g,l)=>Math.abs(l.at-v)<Math.abs(g.at-v)?l:g)}}function Pt(b){let{rnd:a,random:u,shape:n,accent:t,arcFlash:m,film:L,ink:T,real:i,paint:v,lodFactor:g,turb:l}=b,e={p:[],dir:[],uv:[],span:[],info:[],i:[]},f=[.21,.49,.42,.94,.33,.23,.44,.73,.81,.56][t],r=[.94,.68,1.52,1.84,.93,.87,.61,1.11,1.74,1.26][t],p=[0,0,0],k=[0,0,0],c=[0,0,0];function w(j,z,E,R,{role:d=0,decay:y=0,curl:x=0,count:V=42}=At){let o=a(),F=y||(m?.312:.218)*(i?.66:T?1.02:1.15),s=d===0||d===4,q=H(4,Math.round(V*(s?T?1:1.55:d===5?1:.95)*g)),P=E*(d===3?1:i?.68:L?1:v?1.22:1.31),h=null;for(let _=0;_<=q;_++){let M=_/q,I=H(0,C(N*M)),tt=R(M),et=C(21*M+o*17)*.011*I*l;if(n(tt,p),d===1||d===5){let G=(d===5?.13:.041)*l,K=(d===5?u(-1,1):C(M*13+o*26))*G,ct=x*(.69+.45*C(5.2*M+o*8)),ot=t===7?4:1;p[0]+=I*(K+.09*x*B(M*6*ot+o)),p[1]+=I*(K+ct*B(M*4*ot+o*6)),p[2]+=I*ct*C(M*4*ot+o*6)}if(s){let G=C(M*73+o*31)+.44*C(M*153+o*6),K=C(M*Z+o*9);p[2]+=et+I*(f*K+.15*G*l),(t===4||t===6||t===1&&m)&&(p[1]+=.12*G*I*l),(t===3||t===8)&&(p[1]+=.37*I*K)}n(R(H(0,M-.003)),k),n(R(qt(1,M+.003)),c);let U=c[0]-k[0],nt=c[1]-k[1],it=c[2]-k[2],at=H(1e-5,zt(U,nt,it)),Tt=1+.13*C(M*41+o*19)+.066*B(M*87+o),jt=d===3?1-.91*M:Rt(I,T?.73:v?.86:.62)*r*Tt,X=e.p.length/3;for(let G=-1;G<=1;G+=2)e.p.push(p[0],p[1],p[2]),e.dir.push(U/at,nt/at,it/at),e.uv.push(M,G),e.span.push(j,z,F,P*jt),e.info.push(o,d,1,x);h!==null&&e.i.push(h,h+1,X,h+1,X+1,X),h=X}}return{trace:w,lines:e}}function st(b,a,u){return n=>{let t=(1-n)**2,m=2*n*(1-n),L=n*n;return[b[0]*t+m*a[0]+L*u[0],b[1]*t+m*a[1]+L*u[1],b[2]*t+m*a[2]+L*u[2]]}}function Ft(b,a,u){let{rnd:n,random:t,shape:m,unshape:L,nearest:T,accent:i,arcFlash:v,spirit:g,film:l,ink:e,real:f,paint:r,density:p}=b;function k(c,w,j,z,E=!1){let R=j*(v?1.12:1)*(E?1.16:1),d=(e?.78:r?1.09:f?.9:1)*w,y=T(c+w*.65);if(y){c=y.start,d=y.end-c;let o=z,F=o(.5);z=s=>{let S=L(y.sample(s,.78)),q=o(s),P=.078*C(N*s);for(let h=0;h<3;h++)S[h]+=P*(q[h]-F[h]);return S}}u(c,d,R,z,{role:E?4:0,decay:E?.378:0,count:E?64:44});let x=f||e?2:r?4:Math.min(7,3+Math.round(p*1.72));for(let o=0;o<x;o++){let F=(o%2===0?1:-1)*t(.58,1.48)*R,s=i===6&&o%2?5:1;u(c+t(-.02,.043),d*t(.85,1.22),R*t(.026,.12),z,{role:s,decay:t(.083,.24),curl:F,count:29})}if((i===5||i===8||i===7||g&&E)&&u(c+(i===8?.064:.031),d*(i===8?1.23:.86),R*(i===8?.47:.21),F=>{let s=z(F),S=(i===7?C(Z*F*3):1)*R*1.34;return[s[0]-.12,s[1]+S,s[2]-.26]},{role:1,decay:.24,curl:i===7?.46:.12,count:36}),i===6||i===1&&v)for(let o=0;o<2;o++)u(c+o*.035,d,.029,z,{role:5,decay:.175,curl:(o?1:-1)*.31,count:46});let V=Math.ceil((e?7:l?38:f?14:22)*p*(E?1.48:1));for(let o=0;o<V;o++){let F=n(),s=m(z(F)),S=m(z(qt(1,F+.007))),q=S[0]-s[0],P=S[1]-s[1],h=S[2]-s[2],_=t(.4,2.77)/H(1e-4,zt(q,P,h)),M=c+d*F+t(0,.05),I=i===2?t(1.22,3.6):t(-.26,1.37);a.spark(s,[_*q+t(-.81,.81),P*_+I,h*_+t(-.73,.73)],M,t(.12,.33),t(.009,.023)*(e?1.94:1),.76),o%4===0&&!e&&a.dust(s,[_*q*.4,I*.48,_*h*.4],M,t(.16,.33),t(.17,.4),i===2?.82:.41)}}return $t(k,u,n,t)}function $t(b,a,u,n){function t(l,e,{extent:f,rise:r,depth:p,width:k=.23,curve:c=.49}){b(l,e,k,w=>[f*(2*w-1),2.21+r*(2*w-1)+c*C(N*w),p+1.15*C(N*w)])}function m(l,e,{angle:f,finish:r,height:p,rise:k,radius:c,width:w}){b(l,e,w,j=>{let z=f+(r-f)*j;return[c*C(z),p+k*j+.31*B(z),c*.62*B(z)]})}let L=(l=.12,e=1)=>b(l,.22,.38*e,st([-1.83,4.46,-.84],[2.28,4.19,.76],[0,.09,.08]),!0),T=(l,e,f=1,r=1)=>b(l,.134,.18*f,st([-2.8*r,e,-1.31],[.05,e+.18,0],[2.51*r,e+.09,1.08]));function i(l,e=[0,2.14,0],f=12){for(let r=0;r<f;r++){let p=Z*(u()+r)/f,k=1.46+1.75*u(),c=B(p)*k,w=C(p)*k,j=n(-1.25,1.25);a(l+.041*u(),n(.075,.143),n(.013,.062),z=>[e[0]+c*z,e[1]+w*z,e[2]+j*z],{role:2,decay:.212,count:9})}}return{cut:b,quad:st,round:m,swing:L,slash:t,lunge:T,crescent:(l,e,f,r,p,k=0)=>b(l,.15,p,c=>{let w=(c-.5)*N*1.23;return[r+f*e*(B(w)-.41)+k*C(w),2.44+e*C(w),.45-.77*B(w)]},!0),leap:(l,e,f,r)=>b(l,e,.226,p=>{let k=p*Z*1.83+r,c=1.09+C(p*N)*.91;return[c*B(k),.25+f*p,c*.79*C(k)]}),shower:i}}var J=`
    uniform vec3 shade,hue,hot;
    uniform float clock,tempo,blast,mode,arcFlash,eclipse,variant;
    uniform vec2 breeze;
    const float tau=6.28318530718;
    ${ft}
    ${ut}
    float fb(vec2 p){return .54*grain(p)+.28*grain(p*2.08+3.)+.18*grain(p*4.3);}
    float gate(){return smoothstep(0.,.017,clock)*(1.-smoothstep(.88,1.,clock));}
  `,Lt=J+`
    attribute vec3 tangent3;
    attribute vec4 span,info;
    varying vec4 v,l;
    void main(){
      float t=clock-span.x;
      float age=(t-span.y*uv.x)/span.z;
      float f=sat(age);
      vec3 p=position;
      if(info.y!=3.){
        p.xz+=breeze*sq(f)*.027;
        p.y+=f*.082;
      }
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec3 along=normalize(mat3(modelViewMatrix)*tangent3);
      vec2 side=vec2(-along.y,along.x);
      float drift=sin(uv.x*13.+info.x*9.+clock*11.);
      float trail=1.-.49*f;
      float ww=span.w*uv.y*trail*(1.+.061*drift*blast);
      mv.xy+=side/max(.002,length(side))*ww*length(modelViewMatrix[0].xyz);
      v=vec4(uv,age,info.x);
      l=vec4(info.y,t,span.y,span.w);
      gl_Position=projectionMatrix*mv;
      if(t<-.012||t>span.y+span.z+.017)gl_Position=vec4(3.,3.,1.,1.);
    }`,Bt=`
      if(mode<.5){
        float trail=smoothstep(.22,.89,grainy+.38*(1.-band));
        float glare=exp(-5.3*band);
        vec3 tint=mix(hue,vec3(.86,.91,.98),.54);
        c=mix(tint,hot,glare)*(.73+.23*tip);
        alpha=(1.-smoothstep(.06,.98,band))*trail*(.51+.39*glare);
      }else if(mode<1.5){
        float filament=exp(-17.*abs(x+.16+warp));
        float caustic=exp(-6.*band);
        float loose=smoothstep(.19,.89,grainy);
        float wake=caustic+filament+.32*tip;
        vec3 color=mix(shade,hue,.44+.44*loose);
        c=mix(color,hot,sat(wake*.72));
        c*=.81+1.98*wake+.54*grainy+1.69*tip;
        alpha=(1.-smoothstep(.13+.11*loose,.88+.1*n,band))*(.46+.47*loose+.42*wake);
        if(core>.5){
          float etch=abs(x-.52+.17*grainy);
          c+=hue*(.68+tip)*exp(-23.*etch);
          alpha+=.52*exp(-19.*etch);
        }
      }else if(mode<2.5){
        float brush=n*.19+grainy*.153;
        float bristles=smoothstep(.41,.72,grainy+sin(18.*x+.61*n)*.09);
        c=mix(shade,hue,smoothstep(.18,.93,1.-band+.33*brush));
        c=mix(c,hot,smoothstep(.56,.82,1.-band+brush*.5));
        alpha=(1.-smoothstep(.49+brush,.69+brush,band))*(.63+.37*bristles);
      }else{
        band=abs(x+.16*step(.61,n)*sin(q*14.));
        float aa=min(.062,max(.009,fwidth(band)));
        c=mix(shade,hue,1.-smoothstep(.57,.57+aa,band));
        c=mix(c,hot,1.-smoothstep(.19,.19+aa,abs(x+.07)));
        alpha=1.-smoothstep(.84,.84+aa,band);
      }`,Gt=`
      // A broken leading edge, dragged pigment and a hairline reflection
      // run at different speeds along the blade. Filter subpixel lines.
      if(core>.5&&mode<2.5&&eclipse<.5){
        float u=q*5.2-clock*4.8+seed*11.;
        float curved=x+.15*(n-.5)+.086*sin(q*9.+clock*2.);
        float aa=clamp(fwidth(curved),.009,.41);
        float glint=1.-smoothstep(.006,.029+aa,abs(curved-.61));
        float stria=sin(curved*34.+2.1*grainy+u*.86)*.5+.5;
        float fiber=smoothstep(.74,.97,stria)*smoothstep(.23,.71,grainy);
        float edgeLight=glint*.041/(.041+aa)+.36*fiber*(1.-smoothstep(.62,.95,band));
        c+=mix(hue,hot,.76)*edgeLight*(mode<.5?.6:1.41)*(1.+tip);
        c*=.81+.22*grainy+.11*stria;
        alpha=sat(alpha*(.92+.11*fiber)+glint*.21*(1.-fwidth(q)));
        // A narrow displaced shadow separates specular threads from
        // the outer edge, including in bright exposures.
        float shadow=exp(-abs(curved+.43+.096*grainy)*23.);
        float groove=exp(-abs(curved-.14+.057*stria)*29.);
        c*=1.-.52*shadow;
        c+=hot*groove*.76;
        alpha=sat(alpha+.17*groove);
        float bleed=exp(-abs(curved+.68)*11.)*grainy;
        alpha+=bleed*.23;
      }`,Ot=`
      if(core<.5){
        c=mix(hue,hot,(.41+.37*n)*(1.-.91*eclipse))*(mode==1.?1.89:1.);
        alpha=(1.-smoothstep(.13,1.,band))*(role==2.?1.:.77);
      }else if(eclipse>.5){
        float shadow=abs(x+.12)+.074*grainy;
        c=mix(shade*.44,hue*(mode==1.?3.:1.),1.-smoothstep(.12,.34,shadow));
        c+=hot*exp(-42.*abs(x+.14))*(mode==1.?2.:.62);
        c+=hue*exp(-21.*abs(shadow-.82))*(mode==1.?1.4:.6);
        alpha=1.-smoothstep(.74,.97,shadow);
      }
      if(mode==3.)a=step(.24,a)*(.83+.17*step(.61,a));
      if(role==5.)c+=hot*.78;
      if(core>.5&&mode<2.5){
        float nick=x+.24*(grainy-.5);
        float wire=exp(-49.*abs(abs(nick)-.68))+.64*exp(-61.*abs(nick-.19));
        float channel=smoothstep(.23,.81,abs(nick));
        if(variant==3.||variant==8.||variant==9.){
          c=mix(shade*.28,hue,channel)*(.61+grainy)+hot*(wire*1.76+tip*.34);
          alpha*=.74+.26*grainy;
        }else if(variant==2.){
          c=mix(shade,hue,smoothstep(.19,.62,grainy))+hot*(.46*wire+tip);
          alpha*=smoothstep(.21,.56,grainy+.16*(1.-band));
        }else if(variant==4.||variant==6.){
          alpha*=.42+.58*step(.39,grainy);c+=hot*wire*1.31;
        }else{
          c*=.53+.47*channel;c+=hot*wire;
        }
      }
      gl_FragColor=vec4(c*power,sat(a*alpha));
    }`;function St(b){return J+`
    varying vec4 v,l;
    void main(){
      float q=v.x,x=v.y,age=v.z,seed=v.w,role=floor(l.x+.5);
      if(age<-.038||age>1.) discard;
      float a=smoothstep(-.037,.004,age)*(1.-smoothstep(.24,1.,age))*gate();
      float tip=1.-smoothstep(.0,.14,abs(age));
      vec2 coord=vec2(8.*q-clock*6.,x*2.7+seed*44.);
      float n=grain(coord);
      if(role==3.){
        float w=abs(x+(.5-n)*.46);
        float ember=exp(-19.*w*w);
        vec3 col=mix(vec3(.006,.004,.004),hue*1.14,ember*(1.-smoothstep(.01,.56,age)));
        gl_FragColor=vec4(col,a*(1.-smoothstep(.22,.97,w)));
        return;
      }
      float core=role==0.||role==4.?1.:0.;
      float power=role==4.?1.21:1.;
      float warp=(n-.5)*.136;
      float band=abs(x+warp*blast);
      float grainy=grain(coord*vec2(1.13,3.8));
      ${b?"grainy+=grain(coord*vec2(2.2,9.3))*.37;":"grainy+=.19;"}
      vec3 c;
      float alpha;`+Bt+Gt+Ot}var Dt={vertex:Lt,fragment:St(!0)},Nt={vertex:Lt,fragment:St(!1)},_t=b=>b>.6?Dt:Nt,Vt={vertex:J+`
    attribute vec3 launch,corner;
    attribute vec4 timing;
    varying vec3 vPos;
    varying vec2 vLife;
    void main(){
      float t=(clock-timing.x)/timing.y,u=sat(t),dt=u*timing.y*tempo;
      float s=timing.z*(1.-smoothstep(.72,1.,u)),phase=timing.w;
      float g=15.,h=max(.001,position.y);
      float impact=(launch.y+sqrt(sq(launch.y)+2.*g*h))/g;
      float after=max(0.,dt-impact);
      vec3 p=position;
      p.xz+=launch.xz*(min(dt,impact)*(1.-.19*min(dt,impact))+.26*after);
      p.y+=launch.y*dt-.5*g*dt*dt;
      if(after>0.)p.y=max(.0,after*((g*impact-launch.y)*.31-.5*g*after));
      p.y+=s*.64;
      p.xz+=breeze*.018*sq(dt);
      float roll=tau*phase+(dt-.84*after)*(6.43+phase*11.3);
      vec3 q=corner;
      q.xy=rot(roll)*q.xy;
      q.yz=rot(roll*.739)*q.yz;
      vPos=p+s*q;
      vLife=vec2(phase,u);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(vPos,1.);
      if(t<0.||t>1.)gl_Position=vec4(3.,3.,1.,1.);
    }`,fragment:J+`
    varying vec3 vPos;
    varying vec2 vLife;
    void main(){
      vec3 n=normalize(cross(dFdx(vPos),dFdy(vPos)));
      vec3 v=normalize(cameraPosition-vPos);
      float sun=sat(dot(n,normalize(vec3(-.72,1.,.51))));
      float rim=pow(sat(1.-dot(n,v)),2.);
      float spark=pow(sat(1.-vLife.y),2.3);
      vec3 stone=mix(vec3(.017,.016,.018),vec3(.18,.15,.13),.71*sun+.29*vLife.x);
      vec3 shard=mix(shade,hue,.19+.61*sun)+hot*rim*.53;
      vec3 c=arcFlash>.5||variant==4.?shard:stone;
      c+=hue*spark*(.22+rim*.98);
      gl_FragColor=vec4(c,gate());
    }`},Wt=`
      if(kind<.5||kind==2.){
        float gravity=kind==2.?14.6:8.;
        float age=dt*(1.-.24*u);
        p+=vel*age;
        p.y-=.5*gravity*dt*dt;
        vel.y-=gravity*dt;
        p.xz+=breeze*sq(dt)*(kind==2.?.024:.143);
        if(p.y<.021){
          p.y=.028+min(.26,-.26*p.y);
          vel.y=abs(vel.y)*.27;
          alpha*=.48;
        }
        if(variant==3.&&arcFlash>.5){
          p.xz=rot(dt*1.88)*p.xz;
          p.y+=dt*dt*2.7;
        }
        if(kind==2.)px=rot(a+dt*(6.+13.*phase))*uv*sz*vec2(.78,1.3);
      }else if(kind==1.){
        p+=vel*dt*(1.-.46*u);
        p.y=max(.048,p.y+.54*dt*dt);
        p.xz+=breeze*.2*dt*dt;
        px=rot(a+u*(phase-.5)*2.)*px*(.29+1.1*u);
        alpha*=smoothstep(.0,.16,u);
      }else if(kind==3.){
        p+=vel*sq(1.-u);
        p.xz+=.033*breeze*(1.-u);
        vel=-vel*2.;
        alpha=sin(3.141593*u);
      }else if(kind==4.){
        px*=1.24-.72*u;
        alpha*=1.-smoothstep(.14,.83,u);
      }else if(kind==5.||kind==7.){
        float r=sz*(1.-pow(1.-u,2.4));
        if(kind==5.)q=vec3(uv.x*r,.007,uv.y*r);
        px=kind==5.?vec2(.0):uv*r;
        alpha*=smoothstep(.0,.07,u);
      }else if(kind==6.){
        px=rot((phase-.5)*.23)*(px*vec2(2.43,.151));
      }else{
        px*=.43+.64*u;
        alpha=sin(3.141593*u);
      }`,Ct={vertex:J+`
    attribute vec3 velocity;
    attribute vec4 span,info;
    varying vec4 v,l;
    void main(){
      float t=(clock-span.x)/span.y,u=sat(t),kind=span.z,sz=span.w;
      float dt=u*span.y*tempo;
      float k=info.x,phase=info.y,alpha=1.-smoothstep(.47,1.,u);
      float a=k*tau;
      vec3 p=position,vel=velocity;
      vec2 px=uv*sz;
      vec3 q=vec3(0.);`+Wt+`
      vec4 mv=modelViewMatrix*vec4(p+q,1.);
      if(kind==0.||kind==3.){
        vec2 speed=(mat3(modelViewMatrix)*vel).xy;
        float L=length(speed);
        vec2 dir=speed/max(L,.001);
        float len=sz*(1.+min(10.,1.24*L))*(1.-.69*u);
        px=dir*uv.x*len+vec2(-dir.y,dir.x)*uv.y*sz*(1.-.42*u);
      }
      mv.xy+=px*length(modelViewMatrix[0].xyz);
      v=vec4(uv,u,kind);
      l=vec4(k,phase,alpha*info.z*gate(),dt);
      gl_Position=projectionMatrix*mv;
      if(t<0.||t>1.)gl_Position=vec4(3.,3.,1.,1.);
    }`,fragment:J+`
    varying vec4 v,l;
    void main(){
      vec2 p=v.xy;
      float u=v.z,kind=floor(v.w+.5),k=l.x,phase=l.y,a=l.z,d=length(p);
      vec3 col=vec3(.0);
      if(kind==0.||kind==3.){
        float streak=length(vec2(p.x-clamp(p.x,-.54,.48),p.y));
        float core=1.-smoothstep(.0,.49,streak);
        vec3 tone=arcFlash>.5?hue:mix(hue,vec3(1.,.51,.116),.53);
        col=mix(tone,hot,.35+.65*core);
        col*=mode==1.?1.59+2.86*core:1.;
        a*=mode==3.?1.-step(.89,abs(p.x)+abs(p.y)):1.-smoothstep(.04,1.,d);
        a*=.84+.16*cos(clock*47.+k*71.);
      }else if(kind==1.){
        if(d>1.)discard;
        float n=fb(3.13*p+vec2(k*67.,u*.71));
        float strength=sat(.78-d+(n-.42)*.83);
        if(mode==3.)strength=.53*step(.31,strength);
        if(mode==2.)strength=smoothstep(.13,.74,strength);
        vec3 dust=mix(vec3(.073,.057,.044),vec3(.316,.252,.197),n);
        vec3 energy=mix(shade*.76,hue,n*n*.43);
        col=mix(dust,energy,.19+.76*arcFlash);
        if(variant==2.)col+=hue*strength*sq(1.-u)*1.6;
        a*=strength*(mode==1.?.84:.68);
      }else if(kind==2.){
        float chisel=abs(p.y+p.x*.18)+.42*abs(p.x);
        if(chisel>.94||abs(p.x+.14*p.y)>.78)discard;
        float light=.48+.51*abs(sin(k*35.+u*12.));
        float face=step(-.25,p.x+p.y*.57);
        col=mix(vec3(.031,.026,.022),vec3(.24,.194,.151),light*face);
        col+=hue*step(.66,chisel)*sq(1.-u);
        if(arcFlash>.5||variant==4.)col=mix(shade,hue,.22+.61*light*face)+hot*.62*step(.77,chisel);
        if(mode==3.&&chisel>.68)col=shade*.31;
      }else if(kind==5.||kind==7.){
        float n=grain(vec2(atan(p.y,p.x)*4.7,k*33.));
        vec2 axis=p/max(d,.001);
        float erosion=fb(axis*4.73+vec2(k*27.,u*2.13));
        float veil=grain(axis*19.+p*11.41+4.57*erosion);
        float ring=abs(d-.78+.13*(erosion-.5)+.063*(veil-.5));
        float w=.021+.16*(1.-u);
        float detail=1.-smoothstep(.0,.008+fwidth(d),abs(ring-.069-.095*(1.-u)));
        float lace=exp(-abs(ring-.047*erosion)*77.)*veil;
        a*=sat(1.-smoothstep(.0,w,ring)+detail*.54*smoothstep(.14,.83,n)+lace*.64);
        a*=smoothstep(.13,.64,.33*veil+.67*erosion);
        col=mix(hue,hot,.31+u*.36+detail*.29);
        if(arcFlash<.5){col=mix(col,vec3(.41,.35,.29),.72);a*=.56;}
        if(mode==1.)col*=1.03+.69*lace;
      }else{
        float center=exp(-d*(kind==6.?6.5:5.7));
        float radial=1.-smoothstep(.0,1.,d);
        float star=pow(sat(1.-abs(p.x*p.y)*14.-d*.96),4.);
        col=mix(hue,hot,sat(center*3.+star))*((mode==1.)?2.+9.*center:1.);
        a*=mode==3.?step(.13,star+center):sat(.33*radial+2.18*center+star);
      }
      if(a<.003)discard;
      gl_FragColor=vec4(col,sat(a));
    }`};function Ht(b,a,{lines:u,chips:n,sprites:t,lodFactor:m}){function L(T,i,v,g,l){if(!g.length)return;let e=vt(v,g),f=mt({uniforms:a,transparent:!0,side:pt,depthWrite:!1,forceSinglePass:!0,chunks:["sat","hash21_f","rot"],vertex:l.vertex,fragment:l.fragment});bt(b,e,f,T,i)}L("Ostrze i smugi",7,{position:[u.p,3],tangent3:[u.dir,3],uv:[u.uv,2],span:[u.span,4],info:[u.info,4]},u.i,_t(m)),L("Shards",8,{position:[n.p,3],launch:[n.v,3],timing:[n.s,4],corner:[n.b,3]},n.i,Vt),L("Recoil, debris and pressure wave",6,{position:[t.p,3],velocity:[t.vel,3],uv:[t.uv,2],span:[t.span,4],info:[t.info,4]},t.i,Ct)}function Jt(b,a,u,{family:n,accent:t,mode:m,arcFlash:L,spirit:T,turb:i}){let v=m===0,g=m===1,l=m===2,e=m===3,f=lt(a.seed??a.id??0),r=(x,V)=>x+(V-x)*f(),p=(a.density??1)*(a.quality==="eco"?.49:a.quality==="ultra"?1.35:1),k=[1,.82,.59,.405][a.lod]??1,c={...Mt(a,t,v),rnd:f,random:r,density:p,lodFactor:k,accent:t,arcFlash:L,spirit:T,turb:i,real:v,film:g,paint:l,ink:e},w=kt(c),{trace:j,lines:z}=Pt(c),{hit:E,charge:R,contacts:d}=wt(c,w,j),y=Ft(c,w,j);return rt(n,{hit:E,charge:R,trace:j,...y}),Ht(b,u,{lines:z,chips:w.chips,sprites:w.sprites,lodFactor:k}),xt(b,a,d,gt(f))}function re(b,a){let u=a.variant??(a.id||1981)-1981,n=Math.floor(u/10),t=u%10,m=n>=16,L=n>=25,T=L&&t===9,i=["natural","cinematic","stylized","toon"].indexOf(a.style),v=a.duration||2,g=a.turbulence??1,l=a.colors.map(r=>new ht(r)),e={shade:A(l[0]),hue:A(l[1]),hot:A(l[2]),clock:A(0),tempo:A(v),breeze:A(new dt),blast:A(g),mode:A(Math.max(0,i)),arcFlash:A(m?1:0),eclipse:A(T?1:0),variant:A(t)},f=Jt(b,a,e,{family:n,accent:t,mode:i,arcFlash:m,spirit:L,turb:g});return(r,p=0,k=0)=>{let c=r/v;f?.(c,p,k),b.visible=r>=0&&r<v,e.clock.value=Math.max(0,Math.min(c,1)),e.breeze.value.set(p,k)}}export{re as blade};
