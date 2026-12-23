import{b as ce,d as E,e as se,f as H,h as Se,i as ie,k as je}from"./chunk-5ZWPM6BK.js";import{b as Fe}from"./chunk-LM7GDEKX.js";import"./chunk-XQCVOCIB.js";import"./chunk-I2XUXQST.js";import"./chunk-J75L53QK.js";import"./chunk-ZNG2KN6G.js";import{b as Q,c as _,d as xe,e as N}from"./chunk-OUAG77BO.js";import"./chunk-5YLYFE7K.js";import"./chunk-JYAUAH5N.js";import"./chunk-LMONRUTI.js";import"./chunk-BSE2IBWT.js";import"./chunk-ECTZFI5T.js";import"./chunk-O5IWUQ2W.js";import"./chunk-O7A2QGPQ.js";import"./chunk-RXZVCUJN.js";import"./chunk-Z6CYUSD3.js";import"./chunk-HL5FKDRK.js";import"./chunk-3OZDZRRJ.js";import"./chunk-RPMSTSVE.js";import"./chunk-D5DQO3MI.js";import"./chunk-EFVB4ZRY.js";import"./chunk-3WPK2XIC.js";import"./chunk-RRC7HRDS.js";import"./chunk-C3P5HTQH.js";import"./chunk-5KSHM2KI.js";import"./chunk-HUD3MJJR.js";import"./chunk-2FKXON4T.js";import"./chunk-EE4L55LN.js";import"./chunk-UDKI4PVW.js";import"./chunk-S6ZFC2BG.js";import"./chunk-U55SOMZH.js";import"./chunk-XWRPBVID.js";import"./chunk-PM4GKQD3.js";import"./chunk-WFWB26ZS.js";import"./chunk-FEINFLOD.js";import"./chunk-MMRAEGR4.js";import{b as ae,c as oe}from"./chunk-BW3YB7JS.js";import"./chunk-EBVXX6WF.js";import"./chunk-ZRQRGXWT.js";import{c as ue,d as ye}from"./chunk-MSGRNQMA.js";import"./chunk-TCE2HQOO.js";import"./chunk-NILJDG6C.js";import{b as le}from"./chunk-XORA44DK.js";import{J as Ae,a as Pe,g as Ye,o as Ve}from"./chunk-2IJQVXZP.js";import{D as ke,Da as Xe,Ea as te,H as Te,O as ee,da as Me,f as we,ga as re,h as be,i as ze}from"./chunk-NWZ6C47M.js";import"./chunk-Z6D47EXR.js";import"./chunk-ZLAYEM7F.js";import"./chunk-6UW75IXT.js";var{PI:$,sin:L,cos:W,sqrt:fe,exp:De,abs:pe,floor:Oe,max:qe,min:it}=Math,G=$*2,Re=new Map,Ce=([t,e,u])=>[t-.08*u,e-.153*u];function nt(t){let e=Re.get(t);if(e)return e;let{nodes:u,paths:y,hits:V,cine:s}=N(t),g={mounts:u.map(({kind:f,o:m,r:P,tilt:h,mode:S})=>{let T=V.filter(Y=>Math.hypot(Y.o[0]-m[0],Y.o[1]-m[1],Y.o[2]-m[2])<(f==="wall"?2.36:.73)),j=S&&T.length?T.at(-1).at:s.hit+.122;return{kind:f,origin:Ce(m),r:P,tilt:h,mode:S,end:j}}),paths:y,hits:V,cine:s};return Number.isInteger(t)&&t>=0&&t<40&&Re.set(t,g),g}var rt=new Set(["arc","beam","vortex"]),lt=new Set(["shard","bolt","lance"]);function Ie(t,e,u,y=0,V=0){let{paths:s,mounts:d,hits:g,cine:f}=nt(e.variant),[m,P,h]=e.colors,S=u/e.duration,T=t.globalAlpha,j=l=>{let a=L(l*31.618+(e.seed??e.id)*.033)*8921.207;return a-Oe(a)},Y=e.lod<2?1:.56,C=it(1.6,e.density??1)*Y,A=l=>{t.globalAlpha=Q(l)*T},F=(l,a,n=1)=>{t.lineWidth=a,t.strokeStyle=l,A(n),t.stroke()},k=(l,a=1)=>{t.fillStyle=l,A(a),t.fill()},M=(l,a,n,v=0,w=G)=>{t.beginPath(),t.arc(l,a,n,v,w)},I=(l,a,n,v,w)=>{M(l,a,n),k(v,w)},D=(l,a,n,v,w)=>{let r=t.createRadialGradient(l,a,0,l,a,n);r.addColorStop(0,v),r.addColorStop(.24,v+"85"),r.addColorStop(.57,v+"21"),r.addColorStop(1,v+"00"),A(w),t.fillStyle=r,t.fillRect(l-n,a-n,2*n,2*n)},i=(l,a,n,v)=>{t.moveTo(l,a),t.lineTo(n,v)},o=(l,a,n,v,w)=>{t.beginPath();for(let r=0;r<v;r++)t.lineTo(l+n*W(w+r*G/v),a+n*L(w+r*G/v));t.closePath()},p=(l,a,n,v,w)=>{D(l,a,n*1.98,v,w*.84),D(l,a,n*.54,h,w),t.beginPath(),i(l-n,a,l+n,a),i(l,a-n*.64,l,a+n*.64),F(h,.022,w*.66),I(l,a,n*.123,"#ffffff",w)};t.save(),t.globalCompositeOperation="lighter";let z={ctx:t,ink:m,mid:P,tip:h,hash:j,nDots:C,detail:Y,stroke:F,fill:k,arc:M,dot:I,glow:D,link:i,poly:o,flash:p},c={s:e,t:u,f:S,wx:y,wz:V,cine:f};ct(z,c,d),ft(z,c,s),pt(z,c,g),t.restore()}function ct(t,{s:e,t:u,f:y},V){let{ctx:s,ink:d,mid:g,tip:f,hash:m,nDots:P,stroke:h,fill:S,arc:T,dot:j,glow:Y,link:C,poly:A,flash:F}=t;for(let[k,{kind:M,origin:I,r:D,tilt:i,mode:o,end:p}]of V.entries()){let[z,c]=I,l=.014+k*.009,a=_(y,l,l+.081)*(1-_(y,p,p+.155));if(a<.001)continue;if(s.save(),s.translate(z,c),M==="cannon"){s.rotate(i);for(let r=0;r<8;r++){let x=D*(.84+.23*L(r*.7)),X=D*.76*W(u*2.7+r*G/8);s.beginPath(),s.moveTo(-x,X),s.lineTo(-x*.27,X+.08),s.lineTo(x*.67,X),s.lineTo(-x*.64,X-.08),s.closePath(),S("#795335",a*.79),h(f,.014,a*.81)}}let n=M==="cannon"?.43:W(i);s.scale(D*n,M==="mine"?D*.27:D);let v=M==="wall",w=v?"#5adfff":g;s.globalCompositeOperation="source-over",j(0,0,.98,d,a*.48),s.globalCompositeOperation="lighter",Y(0,0,1.43,w,a*(v?.28:.67)),T(0,0,1),h(w,.069,.57*a),h(f,.012,a);for(let r=0;r<4;r++){let x=r*$*.5+(v?0:u*.61);T(0,0,.892,x,x+1.33),h(w,.042,a)}s.beginPath();for(let r=0;r<60;r++){let x=r*G/60+(v?0:-.33*u),X=r%5===0?.8:.91;C(.986*W(x),.986*L(x),X*W(x),X*L(x))}if(h(f,.017,a*.81),v){let x=.092*fe(3);for(let X=-6;X<=6;X++)for(let O=-7;O<=7;O++){let U=x*(X+(O&1)*.5),q=1.5*.092*O;if(U*U+q*q>.715)continue;let b=qe(0,y-p)*e.duration,R=.52+.47*L(11*q-u*3+U*4),Z=o?1-_(b,(U*U+q*q)*.31,(U*U+q*q)*.31+.084):1;A(U,q,.092,6,$*.5),h(w,.009,a*Z*R),S(w,.23*R*Z*a)}}else{let r=M==="well";for(let x=0;x<3;x++)A(0,0,.72,x===0?6:3,-.6*u+x*$/3),h(f,.022,a*.7),T(0,0,.332+x*.174),h(w,.04,a*.79);r?(s.globalCompositeOperation="source-over",j(0,0,.41,"#060612",a),s.globalCompositeOperation="lighter",T(0,0,.434),h(f,.036,a)):F(0,0,.4,w,a);for(let x=0;x<9;x++){let X=u*.66+x*G/9;A(W(X),L(X),.115,4,X),S("#c49453",a),h(f,.016,a)}}for(let r=0;r<36*P;r++){let x=r*2.39+u*.51,X=(m(k*151+r)+u*.34)%1,O=1.16+.63*(1-X);j(W(x)*O,L(x)*O,.018,f,a*L(X*$))}s.restore()}}function ft(t,{s:e,t:u,f:y,wx:V,wz:s},d){let{ctx:g,mid:f,tip:m,hash:P,nDots:h,detail:S,stroke:T,fill:j,dot:Y,link:C,flash:A}=t,F=[0,0],k=new Float64Array(78),M=e.variant>=15&&e.variant<20||e.variant>=25&&e.variant<30;for(let[I,D]of d.entries()){let X=function(b){let R=4*b*(1-b),Z=G*(b*n+.195*I),B=i[2]+(o[2]-i[2])*b+R*(a+.63*pe(n)*W(Z)+.013*s);return F[0]=i[0]+(o[0]-i[0])*b+R*.011*V-.08*B,F[1]=i[1]+(o[1]-i[1])*b+R*(l+L(Z)*.63*pe(n))-.153*B,F},{a:i,b:o,from:p,to:z,kind:c,arc:l,bank:a,curl:n,width:v}=D,w=(y-p)/(z-p),r=M?1-_(y,.71,.81):1-_(w,1,1.47);if(r<=0||w<0)continue;let x=Q(w),[O,U]=X(x),q=M?0:qe(0,w-(rt.has(c)?1.5:.55));for(let b=0;b<=38;b++){let[R,Z]=X(q+(x-q)*b/38);k[b*2]=R,k[b*2+1]=Z}for(let b=0;b<(S===1?5:3);b++){g.beginPath();for(let R=0;R<=38;R++){let Z=q+(x-q)*R/38,B=k[R*2],ne=k[R*2+1],st=c==="arc"?P(Oe(u*21)*73+R+b)*.34-.17:0,me=4*Z*(1-Z)*(b?.12+.037*b:0),ve=8*Z+b*1.61-4*u;g.lineTo(B+me*.73*W(ve),ne+me*L(ve)+st*L($*Z))}b===0?(T(f,.29*v,r*.18),T(f,.116*v,r*.67),T(m,.035*v,r)):T(b%2?f:m,.017*v,r*.78)}for(let b=0;b<58*h;b++){let R=P(b*32+I),Z=(w-R)*(z-p)*e.duration;if(Z<0||Z>.56)continue;let[B,ne]=X(R);Y(B+.051*V*Z+Z*L(b*17),ne+Z*W(b*17),.019+.019*P(b),m,(1-Z/.56)*r)}if(lt.has(c)){let[b,R]=X(x-.007);g.save(),g.translate(O,U),g.rotate(Math.atan2(U-R,O-b)),g.scale(v,v),g.beginPath(),C(0,0,-.92,.133),g.lineTo(-.77,0),g.lineTo(-.92,-.13),g.closePath(),j(f,r*.61),T(m,.021,r),g.beginPath(),C(-1.63,0,0,0),C(-1.2,.19,-.87,0),C(-1.2,-.19,-.87,0),T(m,.034,r),g.restore()}A(O,U,v*.47,f,r)}}function pt(t,{s:e,t:u,wx:y,cine:V},s){let{ctx:d,mid:g,tip:f,hash:m,nDots:P,stroke:h,arc:S,link:T,flash:j}=t;for(let[Y,{at:C,o:A,power:F}]of s.entries()){let k=u-C*e.duration;if(k<0||k>2.42)continue;let[M,I]=Ce(A),D=F>1;d.save(),d.translate(M,I);let i=1-_(k,.19,1.37);for(let o=0;o<3;o++){let p=F*(.48+2.17*fe(k))*(1-o*.13);S(0,0,p),h(g,.091,i*.21),h(f,.02,i*.66)}for(let o=0;o<(D?278:81)*P;o++){let p=m(o+61*Y)*G,z=m(Y+o*353),c=Q(k/(.43+z*1.26)),l=F*(.96+3.1*m(o+37))*(1-De(-k*3.4)),a=l*W(p)+y*.062*c*c,n=l*(A[1]<.37?pe(L(p)):L(p))-2.3*c*c;n+I<.03||c>=1||(d.beginPath(),T(a,n,a-.27*(1-c)*W(p),n-.27*(1-c)*L(p)),h(o%3===0?g:f,.018+.022*z,1-c))}if(D){let o=u-V.wave*e.duration;o>0&&(d.save(),d.scale(1,.23),S(0,0,.6+5.25*fe(o)),h(g,.29,1-_(o,.13,.98)),h(f,.057,1-_(o,.11,.73)),d.restore())}j(0,0,.61+F*1.21,g,De(-k*4.8)),d.restore()}}var{sin:J,cos:ht,PI:K,max:de,min:Vt,exp:Ue,abs:Ze}=Math,dt=2*K,he=new Map;function ge(t){return he.has(t.variant)||he.set(t.variant,N(t.variant)),he.get(t.variant)}function Le(t,e,u){let{paths:y}=ge(t),[V,s]=Se(t,u),d=0,g=0,f=0,m=0;for(let P=0;P<y.length;P++){let h=y[P],{from:S,to:T,a:j,b:Y,arc:C,curl:A,bank:F}=h,k=de(S-e,e-T,0);if(k>.14)continue;let M=ce(e,S,T),I=Ue(-k*38)*Math.sqrt(h.width),D=4*M*(1-M),i=dt*(M*A+.195*P);g+=I*(se(j[0],Y[0],M)+V*.023*.49*D),f+=I*(se(j[1],Y[1],M)+D*(C+J(i)*Ze(A)*.63)),m+=I*(se(j[2],Y[2],M)+D*(F+ht(i)*Ze(A)*.63+s*.027*.48)),d+=I}return d>.001?[g/d,f/d,m/d]:t.cine.origin}var gt=["Shield interception","Battery crossing","Overhead target","Mirror relay","Seal puncture","Relay tracking","Through the gate","Core approach"];function mt(t){let{cine:e,hinge:u}=ge(t);return je([[0,"Establishing shot"],[e.launch,"Payload pursuit"],[u,gt[Math.floor(t.variant/5)]],[e.hit,"Impact cut"],[e.wave,"Pullback"]])}function vt(t,e,u){let{cine:y,hinge:V}=ge(t),s=Math.floor(t.variant/5),d=E(e,0,y.launch),g=ce(e,y.launch,V),f=E(e,V,y.hit),m=t.variant%2?-1:1,P=s===1||s===3||s===5||s===7,h=Le(t,e,u),S=H(ie,h,(P?.36:.68)*d),T=J(K*g)**2;if(e<V){let k=s===2?3.68:s===4?-.5:1.45,M=ae(S,m*(-.34-.18*d+.43*g),2.52+(k-2.52)*d+.47*T,15.26-(P?1.82:4.08)*d,39+4*g);return oe(M,.05*m*T,.46*T)}if(e<y.hit){let k=E(e,de(V,y.hit-.09),y.hit),M=s===0||s===4,I=H(H(ie,h,M?.74:.4),y.focus,k*.65),D=[-.76,.41,.69,-.27,-.54,.18,.52,-.65][s],i=s===2||s===5?4.7:s===6?-.12:1.71,o=ae(I,D*(1-f*.66),i+2*J(K*f),(M?8.66:12.81)+2.38*f,44-.8*f);return oe(o,m*.039*(1-f),.48*J(K*f))}let j=1-Ue(-(e-y.hit)*9.3),Y=E(e,y.hit,y.wave+.11),C=E(e,y.wave,1),A=H(y.focus,ie,j);A[1]=de(1.25,A[1]);let F=ae(A,m*(.48-.34*Y+.16*C),1.16+4.03*Y+1.38*C,8.17+6.6*j+1.36*C,51-10*Y);return oe(F,-.051*m*(1-Y),.71*J(K*Y))}function ut(t,e,u){return{point:Le(t,e,u),power:(5+13*E(e,0,t.cine.launch))*(1-E(e,t.cine.hit,.92))}}var We={battle:()=>!0,shots:mt,frame:vt,source:ut,cuts:t=>[t.cine.launch,t.phases?.[2]?.[0],t.cine.hit]};var _e=`
  varying vec3 bodyNormal;
  void main(){
    float type=a1.x,tilt=a1.y;
    float release=(phase-a2.x)*duration;
    float gain=smoothstep(-1.16,-.04,release)*(1.-smoothstep(.0,.48,release));
    float onset=smoothstep(a1.z,a1.z+.125,phase);
    float off=type==0.&&a2.y>.5
      ?1.-smoothstep(a1.w,a1.w+.073,phase)
      :1.-smoothstep(a1.w+.014,a1.w+.15,phase);
    float fade=onset*off;
    if(fade<.0001){gl_Position=vec4(-2.,-2.,0.,1.);return;}
    vec3 X=vec3(cos(tilt),0.,-sin(tilt)),Y=vec3(0.,1.,0.);
    if(type==1.){
      vec3 n=normalize(vec3(cos(tilt),sin(tilt),.31));
      X=rightOf(n);Y=normalize(cross(n,X));
    }
    else if(type==3.){X=vec3(1.,0.,0.);Y=vec3(0.,0.,-1.);}
    vec3 Z=cross(X,Y);
    float angle=uv.x*TAU;
    float z=uv.y;
    float radius=1.,axial=.0;
    if(type==0.){
      radius=.968+.046*sin(z*3.141593);
      axial=mix(-.196,.041,z)-.23*cos(angle)*cos(angle);
    }else if(type==1.){
      radius=.36+.51*pow(abs(z-.62)*1.61,1.3)+.04*sin(z*21.);
      radius*=.9+.08*cos(angle*8.-elapsed*2.7+z*2.);
      float recoil=smoothstep(0.,.078,release)*(1.-smoothstep(.08,.47,release));
      axial=mix(-.89,1.31,z)*(.68+.48*onset)-.12*gain-.38*recoil;
    }else if(type==4.){
      radius=.414+.26*sin(z*3.141593)+.19*pow(abs(z-.5)*2.,2.);
      axial=-.61+1.23*z;
    }else if(type==3.){
      radius=.21+.71*z*z;
      axial=.047+.39*z;
    }else{
      radius=.93-.38*sin(z*3.141593)+.069*cos(angle*6.+z*4.2+elapsed);
      axial=(z-.55)*(type==5.?1.:.77);
    }
    vec3 ring=(X*cos(angle)+Y*sin(angle));
    vec3 center=a0.xyz+(radius*ring+axial*Z)*a0.w;
    bodyNormal=mat3(modelViewMatrix)*ring;
    tile=uv;data=vec4(type,fade,gain,release);
    extra=vec4(angle,a2.z,0.,0.);
    place(center);
  }
`,Be=`
  varying vec3 bodyNormal;
  void main(){
    float a=extra.x,z=tile.y,type=data.x,gain=data.z;
    float rail=peak(z-.953,74.)+.74*peak(z-.052,68.)+.51*peak(z-.79,89.);
    float edge=smoothstep(.0,.032,z)*(1.-smoothstep(.968,1.,z));
    float thread=fract((a/TAU)*12.+(type==0.?0.:1.76*z+.27*elapsed));
    float twist=peak(thread-.5,36.);
    float rings=peak(fract(z*8.)-.5,13.);
    float pulse=peak(z-.99-data.w*1.77,12.);
    float fres=pow(max(0.,1.-abs(normalize(bodyNormal).z)),1.6);
    float depth=.39+.61*pow(.5+.5*cos(a*3.+z*1.86+extra.y),3.);
    vec3 col=type==0.?mix(tint,vec3(.024,.47,.91),.73):tint;
    float bands=.32*twist+.51*rail+.12*rings+.19*fres+.45*pulse;
    if(type==1.){
      float corkscrew=pow(.5+.5*cos(a*3.+z*8.-elapsed*10.),15.);
      bands+=corkscrew*gain*.87;
    }
    float energy=type==0.?.81:1.+1.06*gain;
    float hot=energy*bands*depth;
    vec3 metal=mix(dark*.24,col*.37,depth)+bright*(fres*.11);
    vec3 body=metal+col*hot+bright*hot*hot*.72;
    outputLight(body,edge*data.y*sat(.28+hot*.85));
  }
`,Ee=`
  varying vec3 localView;
  void main(){
    float tilt=a1.y;
    vec3 X=vec3(cos(tilt),0.,-sin(tilt)),Y=vec3(0.,1.,0.),Z=cross(X,Y);
    float age=(phase-a1.z)*duration;
    float fade=smoothstep(.0,.64,age)*(1.-smoothstep(a1.w+.022,a1.w+.16,phase));
    tile=position.xy*1.09;
    float back=a3.x;
    vec3 P=a0.xyz+(X*tile.x+Y*tile.y+Z*(-.23*tile.x*tile.x-back*.176))*a0.w;
    localView=(modelViewMatrix*vec4(P,1.)).xyz;
    data=vec4(fade,(phase-a2.w)*duration,a2.y,back);
    extra=vec4(a0.w,tilt,0.,0.);
    place(P);
  }
`,Ge=`
  uniform vec4 wallScars[8];
  varying vec3 localView;
  void main(){
    vec2 p=tile;
    float r=length(p),a=atan(p.y,p.x+.00001);
    if(r>1.045||data.x<.001)discard;
    vec3 n=normalize(cross(dFdx(localView),dFdy(localView))+vec3(.000001));
    float fres=pow(1.-sat(abs(dot(normalize(-localView),n))),2.);
    vec2 grid=p*6.,pitch=vec2(1.,1.732051);
    vec2 h0=mod(grid,pitch)-pitch*.5,h1=mod(grid+pitch*.5,pitch)-pitch*.5;
    vec2 cell=dot(h0,h0)<dot(h1,h1)?h0:h1;
    float salt=hash(dot(floor((grid-cell)*8.),vec2(17.,31.)));
    vec2 q=abs(cell);
    float border=.5-max(q.x,dot(q,vec2(.5,.866025)));
    float aa=clamp(fwidth(border),.015,.15);
    float edge=1.-smoothstep(.006,.036+aa,abs(border));
    float ripple=0.,charred=0.,split=0.,pressure=0.,nearby=0.;
    for(int i=0;i<8;i++){
      vec4 hit=wallScars[i];
      if(hit.w<.001)break;
      float dt=(phase-hit.z)*duration;
      if(dt<0.)continue;
      vec2 off=(p-hit.xy)*extra.x;
      float d=length(off);
      float front=d-dt*5.7*blastReach;
      float force=exp(-dt*2.23)*hit.w;
      float scar=exp(-d*1.95)*hit.w*smoothstep(.0,.29,dt);
      // Both envelopes are exactly zero beyond their outer thresholds.
      if(d<2.4&&dt<1.82){
        float az=atan(off.y,off.x+.0001);
        float vein=abs(fract(az*1.91+.084*cos(12.*d+az*5.)+.08*sin(4.*d+az*17.))-.5);
        float crack=peak(vein*d,54.)*(1.-smoothstep(.76,2.4,d));
        split+=crack*hit.w*smoothstep(0.,.11,dt)*(1.-smoothstep(.74,1.82,dt));
      }
      charred+=scar;
      pressure+=force*peak(front,4.);
      ripple+=force*(peak(front,15.)+.38*peak(front+.29,10.));
      nearby+=force*peak(d,2.17);
    }
    float fade=data.x*(1.-smoothstep(.975,1.03,r));
    float burn=data.y;
    if(data.z>.5&&burn>0.){
      float crack=r*.36+salt*.076;
      fade*=1.-smoothstep(crack,crack+.093,burn);
      ripple+=peak(burn-crack,33.)*1.81;
    }
    float rim=peak(r-.973,115.)+peak(r-.923,171.)*.6+peak(r-.803,80.)*.26;
    float veil=.5+.5*cos(16.*p.y+5.*p.x-3.*elapsed+.73*salt);
    float inlay=peak(r-.855-.018*sin(19.*a+elapsed),121.);
    float rib=pow(.5+.5*sin(a*24.+3.*elapsed),8.)*peak(r-.9,12.);
    float energy=edge*(.29+.21*veil+.55*pressure)+.17*veil+.14*salt;
    energy+=.97*rim+.25*inlay+.39*rib+.24*fres;
    float high=ripple+.59*nearby+.84*split;
    float back=data.w;
    if(back>.5){
      energy=.1+.39*edge+.41*rim+rib*.35;
      fade*=.48;
    }
    float loss=1.-.84*sat(charred);
    vec3 ice=mix(tint,vec3(.018,.54,.91),.81);
    vec3 body=mix(dark*.16,ice,energy)*(.41+energy)*loss;
    vec3 emissive=tint*high+bright*(max(0.,energy-.57)*.57+.56*high);
    outputLight(body+emissive,fade*sat(.23+energy*.71+high));
  }
`;var Ne=`
void main(){
  float type=a1.x,tilt=a1.y,age=(phase-a1.z)*duration;
  float radius=a0.w;
  float fade=smoothstep(.0,.54,age)*(1.-smoothstep(a1.w-.021,a1.w+.163,phase));
  vec3 origin=a0.xyz;
  tile=position.xy*1.13;
  data=vec4(type,age,fade,a2.x);
  extra=vec4((phase-a2.z)*duration,(phase-a2.w)*duration,a2.y,a3.y);
  vec3 X=vec3(cos(tilt),0.,-sin(tilt)),Y=vec3(0.,1.,0.);
  if(type==1.){
    vec3 n=vec3(cos(tilt),sin(tilt),.31);
    n=normalize(n);
    X=rightOf(n);Y=normalize(cross(n,X));
    origin+=n*a3.x;
  }
  if(type==5.)origin+=cross(X,Y)*a3.x;
  if(type==3.||type==7.){X=vec3(1.,0.,0.);Y=vec3(0.,0.,1.);}
  if(type>=6.){
    float u=sat((phase-a1.z)/(a1.w-a1.z));
    data.z=step(0.,age)*(1.-smoothstep(.42,1.,u));
    data.w=u;
    if(type==6.||type==8.){
      float a=type==8.?1.21:.12;
      X=vec3(cos(a*.17),sin(a*.17),.01);Y=vec3(-sin(a*.17)*cos(a),cos(a),sin(a));
    }
    radius*=blastReach*(type==7.?6.13:type==8.?4.6:2.13)*(.15+.85*sqrt(u));
  }
  place(origin+(X*tile.x+Y*tile.y)*radius);
}
`,$e=`
float radialTicks(vec2 p,float count,float center,float span){
  float angle=atan(p.y,p.x+.00001)*count/TAU;
  return band(fract(angle+.5)-.5,.053)*band(length(p)-center,span);
}
void main(){
  if(data.z<.002)discard;
  float type=data.x,age=data.y,fade=data.z;
  vec2 p=tile;
  float r=length(p);
  float a=atan(p.y,p.x+.00001);
  float edge=smoothstep(0.,.042,1.09-r);
  if(edge<=0.)discard;
  if(type>=6.){
    float u=data.w;
    float ripple=.018*sin(19.*a-4.*age)+.012*sin(a*37.+9.*age)+.006*sin(a*86.);
    float d=r-.911+ripple;
    float fronts=peak(d,103.)+peak(d+.091+.014*sin(31.*a),67.)*.31;
    float wake=peak(d+.077,12.)*(.54+.33*sin(49.*r+6.*a+sin(a*41.)*3.-21.*age));
    float rays=pow(.5+.5*cos(a*71.+sin(a*24.)*2.7),15.)*(1.-r);
    float blast=type==6.?peak(r,6.)*2.8*(1.-u):0.;
    float k=fronts+wake*.72+blast+rays*.63;
    if(type==7.){
      float cracks=abs(fract(a*3.018+.12*sin(14.*r+a*3.)+.064*sin(31.*r+a*9.))-.5);
      k+=peak(cracks*r,177.)*step(r,.93)*.94;
    }
    outputLight(tint*(.29+1.37*k)+bright*(blast+fronts)*.81,fade*edge*sat(k));
    return;
  }
  float burn=max(0.,extra.x);
  float pulse=step(0.,extra.x)*exp(-burn*2.16);
  float sweep=age*1.064+data.w*.12;
  float aperture=1.-smoothstep(.81,1.,r);
  float rim=peak(r-.973,79.)+peak(r-.923,103.)*.6+peak(r-.806,63.)*.38;
  float bands=radialTicks(rot(sweep*.13)*p,72.,.884,.044)+radialTicks(rot(-sweep*.12)*p,12.,.848,.111);
  float ink=0.,body=.1,mask=0.,flare=0.;
  float cooler=step(type,.2);
  vec3 base=mix(tint,vec3(.018,.54,.91),cooler*.69);
  float run=pow(.5+.5*sin(a*3.-sweep*4.),4.);
  vec2 z=rot(sweep*.22)*p;
  if(type==4.){
    float lens=a+1.29*log(r+.051)+sweep*1.07;
    float grain=pow(.5+.5*sin(lens*32.+sin(lens*7.)*3.+r*34.),4.);
    ink=grain*peak(r-.59,6.)*.73+peak(r-.475,61.)*1.89+peak(r-.479,12.)*.68;
    body=.36*step(.47,r);
    mask=.88;
    flare=pulse*(peak(r,.91)+peak(r-burn*2.2,36.));
  }else{
    // Rotary apertures, interlocking hand-cut teeth and engraved lettering.
    float fold=6.+mod(variety,5.);
    float w=(a+sweep*.19)*fold/TAU;
    vec2 cell=vec2(fract(w)-.5,r-.637);
    float glyph=abs(abs(cell.x)*.46+abs(cell.y)-.122);
    float x=cos(a*fold-sweep*.54);
    float rose=abs(r-(.469+.17*x));
    ink=band(glyph,.007)+.86*band(rose,.005)+.73*band(r-.32,.009)+.43*band(rose-.064,.006);
    ink+=radialTicks(z,30.,.42,.045);
    body=.16+.18*sin(12.*a+7.*r+sweep);
    mask=.34;
    if(type==5.){
      float spiral=r*.87-.2*sweep+a/TAU;
      ink+=pow(.5+.5*sin(spiral*31.416+sin(a*14.)),5.)*.46;
      mask=.92;body*=r;
    }
    if(type==1.)ink+=peak(r,9.)*(1.6+pow(.5+.5*cos(elapsed*3.),5.)*3.);
    if(type==2.)ink=ink*.81+peak(abs(z.x)+abs(z.y)-.53,52.)+.44*peak(r,4.);
    flare=pulse*(peak(r-burn*2.,29.)+peak(r,3.)*1.65);
  }
  float high=rim*(1.12+.63*run)+bands*.78+ink+flare;
  float light=(.41+body+high)*(.89+.11*run);
  vec3 albedo=mix(dark*.29,base,sat(light*.81))*(body+.27+high);
  if(type==4.&&r<.452)albedo*=.042;
  outputLight(albedo+bright*(max(0.,high-.63)*.81+flare),fade*edge*sat(aperture*mask+high));
}
`;var He=`
varying vec3 loc;
void main(){
  vec3 p;
  float opacity=1.,gem=0.;
  if(a3.w<.5){
    float size=a0.w,type=a1.x,tilt=a1.y;
    float angle=TAU*a2.x/a2.y;
    float speed=(type==0.?0.:type==4.?1.5:.33);
    angle+=elapsed*speed;
    vec3 X=vec3(cos(tilt),0.,-sin(tilt)),Y=vec3(0.,1.,0.);
    if(type==1.){
      vec3 n=normalize(vec3(cos(tilt),sin(tilt),.31));
      X=rightOf(n);Y=normalize(cross(n,X));
    }
    vec3 Z=cross(X,Y),R=cos(angle)*X+sin(angle)*Y,T=cross(Z,R);
    float h=mod(a2.x,2.);
    vec3 shape=position*vec3(.069,.14+h*.12,.058);
    float distance=1.;
    if(type==1.){
      shape=position*vec3(.154,.102,.94-h*.34);
      distance=.71+.065*sin(elapsed*3.);
      shape.z-=.12;
    }else if(type==4.){
      shape=position*vec3(.091,.39,.146);distance=1.07;
      shape.x+=shape.y*.21;shape.z+=.34*sin(angle*2.);
      gem=1.;
    }else if(type==5.){
      shape=position*vec3(.115,.17,.42);shape.z-=.19;
    }
    opacity=smoothstep(a1.z,a1.z+.09,phase)*(1.-smoothstep(a1.w+.014,a1.w+.15,phase));
    shape*=opacity;
    p=a0.xyz+(T*shape.x+R*(distance+shape.y)+Z*shape.z)*size;
  }else{
    float f=(phase-a0.w)/(a1.w-a0.w),u=sat(f),id=a3.x;
    vec3 head=flight(u);
    vec3 D=normalize(flight(u+.005)-flight(u-.005)+vec3(.000001));
    vec3 X=rightOf(D),Y=cross(D,X);
    float a=TAU*a3.z/a3.w+elapsed*2.7;
    vec3 R=cos(a)*X+sin(a)*Y,T=cross(D,R);
    float wing=step(.5,a3.z);
    opacity=smoothstep(-.13,.015,f)*(1.-smoothstep(1.,1.053,f));
    vec3 shape=position*mix(vec3(.092,.123,.93),vec3(.031,.083,.32),wing);
    if(id==2.)shape=position*.24;
    else if(id==5.){shape.z*=.66;gem=1.;}
    float s=a2.w*opacity;
    float tail=mix(-.51,-.89,wing);
    if(id==2.)p=head+s*(T*shape.x+R*shape.y+D*shape.z);
    else p=head+s*(T*shape.x+R*(shape.y+wing*(.14-shape.z*.29))+D*(shape.z+tail));
  }
  loc=(modelViewMatrix*vec4(p,1.)).xyz;
  tile=position.xy;data=vec4(opacity,gem,position.z,0.);
  place(p);
}
`,Je=`
varying vec3 loc;
void main(){
  vec3 n=normalize(cross(dFdx(loc),dFdy(loc))+vec3(.000001));
  vec3 v=normalize(-loc),h=normalize(v+vec3(-.2,.7,.51));
  float spec=pow(abs(dot(n,h)),17.);
  float fres=pow(max(0.,1.-abs(dot(n,v))),3.);
  float facet=.7+.3*n.y;
  float seam=peak(tile.y,34.)+.6*peak(abs(tile.y)-.23,47.);
  vec3 metal=mix(vec3(.106,.066,.049),tint*.45,data.y);
  vec3 c=metal*facet+vec3(1.,.72,.39)*(.18*facet+spec*1.3)+bright*(fres+.39*seam);
  c*=.77+.22*sin(data.z*24.);
  outputLight(c,data.x);
}
`,Ke=`
void main(){
  float type=a3.x,index=a3.z;
  float f=(phase-a0.w)/(a1.w-a0.w);
  float thick=step(index,.5),filament=1.-thick;
  float wide=type==1.||type==6.?1.63:type==7.?1.08:.53;
  bool chain=(variety>=15.&&variety<20.)||(variety>=25.&&variety<30.);
  float q=chain?uv.x*sat(f):sat(f-(1.-uv.x)*wide);
  vec3 p=flight(q);
  vec3 D=normalize(flight(q+.004)-flight(q-.004)+vec3(.000001));
  vec3 X=rightOf(D),Y=cross(D,X);
  float offset=a3.y*3.+index*1.61;
  float turn=offset+q*(type==7.?15.:8.)-elapsed*4.4;
  float curve=4.*q*(1.-q);
  float radius=filament*(.045+.15*hash(index))*(type==7.?1.77:1.);
  p+=curve*radius*(cos(turn)*X+sin(turn)*Y);
  if(type==6.){
    float k=floor(elapsed*21.)*17.+floor(q*36.);
    p+=curve*(X*(hash(k+offset)-.5)+Y*(hash(k+offset+43.)-.5))*(.21+filament*.32);
  }
  float width=mix(.018,.138,thick)*a2.w*(type==6.?.84:type==7.?1.25:1.);
  vec3 dv=mat3(modelViewMatrix)*D;
  vec2 normal=normalize(vec2(-dv.y,dv.x)+vec2(.0001));
  vec4 mv=modelViewMatrix*vec4(p,1.);
  mv.xy+=normal*position.y*width*length(modelViewMatrix[0].xyz)*(.23+.77*uv.x);
  float alive=smoothstep(0.,.038,f)*(1.-smoothstep(1.,type==1.?1.54:1.42,f));
  if(chain)alive=max(alive,.73*smoothstep(0.,.13,f)*(1.-smoothstep(.71,.81,phase)));
  data=vec4(type,thick,alive,q);
  tile=vec2(uv.x,position.y);
  extra=vec4(offset,f,0.,0.);
  gl_Position=projectionMatrix*mv;
}
`,Qe=`
void main(){
  float d=abs(tile.y),k=data.y;
  float pulse=.68+.32*cos(data.w*42.-elapsed*28.+extra.x);
  float edge=(1.-smoothstep(.19,1.,d))*(.58+.42*pulse);
  float core=(1.-smoothstep(.013,.23,d))*k;
  float power=data.z*(.14+.86*smoothstep(.04,.77,tile.x));
  outputLight(mix(tint,bright,.38+pulse*.29)*(edge*(1.+k)+core*2.)+vec3(core),power*(edge+core));
}
`,yt=`float f=(phase-a0.w)/(a1.w-a0.w);
    float birth=a3.x/max(a3.w,1.);
    float age=(f-birth)*(a1.w-a0.w)*duration;
    vec3 scatter=vec3(sin(angle),cos(angle),z-.5);
    float flare=step(a3.x,.1);
    p=flight(mix(birth,sat(f),flare));
    p+=scatter*(.012+age*(.37+1.6*x))*(1.-flare);
    p.xz+=wind*age*age*(1.-flare);
    strength=step(0.,age)*(1.-smoothstep(.08,.51,age))*(1.-flare)
      +flare*step(0.,f)*(1.-smoothstep(.98,1.08,f));
    size=mix(.043+.054*z,(.36+.24*a2.w),flare);`,xt=`float hero=step(1.,a0.w),flare=step(a1.w,1.);
    float age=(phase-a1.y)*duration;
    float life=.31+z*.82+hero*.45;
    float f=sat(age/life);
    float az=TAU*z;
    vec3 dir=vec3(cos(angle)*cos(az),sin(angle),cos(angle)*sin(az));
    vec3 velocity=dir*(1.46+x*3.67)*(.46+a0.w*.79);
    if(a0.y<.37)velocity.y=abs(velocity.y)+1.;
    float drag=(1.-exp(-2.41*max(0.,age)))*.41;
    p=a0.xyz+velocity*drag*1.88*(1.-flare);
    p.y-=f*f*3.71*(1.-flare);
    p.xz+=wind*f*f*(1.-flare);
    size=(.034+.078*z)*(.94-.48*f)*(1.+hero*.24);
    stretch=1.+(1.-f)*5.7*x;
    twist=atan(velocity.y-5.73*f,velocity.x+.0001);
    strength=step(.0,age)*(1.-smoothstep(.27,1.,f))*smoothstep(-.04,.14,p.y);
    if(flare>.5){
      strength=step(0.,age)*exp(-age*6.4);
      size=1.32*(.24+a0.w);stretch=a1.w==0.?1.:4.56;
      twist=.141;
    }`,et=`
void main(){
  float i=a3.z>.5?a3.x+a3.y*81.:a1.w+a2.y*127.;
  float x=hash(i),y=hash(i+83.),z=hash(i+209.);
  float angle=TAU*y;
  float strength=0.,size=.031,stretch=1.,twist=angle;
  vec3 p;
  if(a3.z>.5){
    ${yt}
  }else if(a1.x<.5){
    float age=elapsed*(.28+z*.31)+y;
    float f=fract(age);
    float a=TAU*x+f*1.82;
    vec3 scatter=vec3(cos(a),sin(a),z-.5);
    p=a0.xyz+scatter*a0.w*(1.71-1.42*f);
    strength=smoothstep(a1.y,a1.y+.06,phase)*(1.-smoothstep(a1.z,a1.z+.09,phase))*sin(f*3.14159);
    size=.023+.064*z;
  }else if(a1.x>1.5){
    float age=(phase-a1.y)*duration;
    float f=sat(age/(1.59+.69*x));
    float reach=(.86+z*2.88)*(1.-exp(-4.3*max(age,0.)));
    p=a0.xyz+vec3(cos(angle),.64*x,sin(angle))*reach;
    p.xz+=wind*f*f*3.2;
    p.y+=f*.96;
    size=(.32+.77*z)*(.48+f);
    strength=step(0.,age)*smoothstep(0.,.17,age)*(1.-smoothstep(.21,.98,f))*.16;
  }else{
    ${xt}
  }
  if(strength<.00001){gl_Position=vec4(-2.,-2.,0.,1.);return;}
  vec4 mv=modelViewMatrix*vec4(p,1.);
  mv.xy+=rot(-twist)*(position.xy*vec2(stretch,1./sqrt(stretch)))*size*length(modelViewMatrix[0].xyz);
  tile=position.xy;data=vec4(strength,size,x,z);extra.x=a3.z>.5?0.:a1.x;
  gl_Position=projectionMatrix*mv;
}
`,tt=`
void main(){
  if(extra.x>1.5){
    float w=atan(tile.y,tile.x+.001);
    float d=length(tile)+.072*sin(5.*w+elapsed*2.+4.*data.z)+.073*sin(11.*w+data.w*7.-elapsed)+.033*sin(27.*w);
    float a=peak(d-.59,9.)+.36*peak(d-.4,7.);
    outputLight(tint*.76+bright*.21,data.x*a*(1.-smoothstep(.77,1.,d)));
    return;
  }
  float d=length(tile),core=exp(-23.*d*d);
  float fog=peak(d,3.)*(1.-smoothstep(.58,1.,d));
  float point=peak(min(abs(tile.x),abs(tile.y)),42.)*(1.-smoothstep(.12,.83,d));
  float bloom=step(.71,data.y);
  vec3 col=mix(tint,bright,.19+.69*data.z);
  vec3 light=col*(1.22+core*2.7)+bright*(point+core)*1.47;
  outputLight(light,data.x*(core*.83+fog*.58+point*.31)*(1.-.39*bloom));
}
`;function wt(t,e){if(!e.length)return t.dispose(),null;let u=le(t,e.length);for(let y=0;y<e[0].length/4;y++){let V=new re(new Float32Array(e.length*4),4),s=4*y;for(let d=0;d<e.length;d++){let g=e[d];V.setXYZW(d,g[s],g[s+1],g[s+2],g[s+3])}u.setAttribute("a"+y,V)}return u}function bt(t,e){let u=e.reduce((m,P)=>m+P.count,0);if(!u)return t.dispose(),null;let y=le(t,u),[V,s,d,g]=Array.from({length:4},(m,P)=>{let h=new re(new Float32Array(u*4),4);return y.setAttribute("a"+P,h),h}),f=0;for(let{count:m,index:P,origin:h,size:S,path:T,id:j,time:Y,end:C}of e)for(let A=0;A<m;A++,f++)if(V.setXYZW(f,h[0],h[1],h[2],S),T){let{b:F,to:k,arc:M,bank:I,curl:D,width:i}=T;s.setXYZW(f,F[0],F[1],F[2],k),d.setXYZW(f,M,I,D,i),g.setXYZW(f,A,P,1,m)}else s.setXYZW(f,j,Y,C,A),d.setXYZW(f,m,P,0,0);return y}function ot(t,e){let{nodes:u,paths:y,hits:V,cine:s}=N(e.variant),d=[1,.77,.53,.29][e.lod]??1,g=Array.from({length:8},()=>new Te(0,0,0,0)),f={wallScars:{value:g},blastReach:{value:e.shockRadius??1},phase:{value:0},wind:{value:new ke},elapsed:{value:0},duration:{value:e.duration},variety:{value:e.variant},seed:{value:(e.seed??e.id)%379},styleID:{value:["cinematic","natural","stylized","toon"].indexOf(e.style)},tint:{value:new ee(e.colors[1])},bright:{value:new ee(e.colors[2])},dark:{value:new ee(e.colors[0])}};function m(i,o,p,z,c,{order:l,additive:a=!0,pack:n=wt}){let v=n(o,p);if(!v)return;let w=Ae({uniforms:f,transparent:!0,side:we,depthWrite:!1,forceSinglePass:!0,blending:a?ze:be,colorspace:!1,vertex:at+zt+z,fragment:at+kt+c}),r=new Me(v,w);r.name=i,r.renderOrder=l,r.frustumCulled=!1,t.add(r)}let P=i=>new te(2,2,i||1,1),h=[],S=[],T=[],j=[],Y=[],C=[],A=["wall","cannon","lens","mine","well","gate"],F=(i,o)=>Math.hypot(i[0]-o[0],i[1]-o[1],i[2]-o[2]),k=Math.max(.16,Math.min(1.6,e.density??1)),M=(i,o,{id:p,at:z,dt:c,count:l,index:a})=>{S.push({origin:i,size:o,id:p,time:z,end:c,index:a,count:l})};u.forEach(({kind:i,o,r:p,tilt:z,mode:c},l)=>{let a=l*.009+.014,n=A.indexOf(i);n===1&&o[0]>0&&Math.cos(z)>0&&(z=Math.PI-z);let v=V.filter(q=>F(q.o,o)<(n===0?2.36:.73)),w=v.at(-1),x=v[0]?.at??s.hit,X=c&&w?w.at:s.hit+.122,O=[...o,p,n,z,a,X,l,c,x,w?.at??.953,0,0,0,0],U=y.find(q=>F(q.a,o)<p*.98)?.from??x;if(C.push([...o,p,n,z,a,X,U,c,l,0,0,0,0,0]),n===0?(Y.push(O),d>.53&&Y.push([...O.slice(0,12),1,0,0,0]),v.slice(0,8).forEach(({at:q,power:b,o:R},Z)=>{let B=(R[0]-o[0])*Math.cos(z)-(R[2]-o[2])*Math.sin(z);g[Z].set(B/p,(R[1]-o[1])/p,q,b)})):h.push(O),n!==3){let q=[20,12,8,0,7,12][n];for(let b=0;b<q;b++)j.push([...o,p,n,z,a,X,b,q,c,x,0,0,0,0]);(n===1||n===5)&&h.push([...o,p*.79,n,z,a+.043,X,l,c,x,w?.at??.953,-.41,1,0,0])}M(o,p,{id:0,at:a,dt:X,count:Math.ceil(k*(n===0?86:39)),index:l})}),y.forEach(({a:i,b:o,from:p,to:z,kind:c,arc:l,bank:a,curl:n,width:v},w)=>{let r=xe.indexOf(c),x=(c==="arc"?5:c==="vortex"?4:c==="lance"?3:4)+(d>.72?2:0);for(let O=0;O<x;O++)T.push([...i,p,...o,z,l,a,n,v,r,w,O,x]);let X=Math.ceil(54*k*v*(.42+.58*d));if(S.push({origin:i,size:p,path:y[w],index:w,count:X}),c==="lance"||c==="shard"||c==="bolt"||c==="shell"){let O=c==="lance"?6:c==="shard"?4:1;for(let U=0;U<O;U++)j.push([...i,p,...o,z,l,a,n,v,r,w,U,O])}}),V.forEach(({at:i,o,power:p},z)=>{let c=p>1;h.push([...o,p,6,0,i,i+.213,z,0,0,0,0,0,0,0]),(c||o[1]<.35)&&h.push([o[0],.053,o[2],p,7,0,i,i+.32,z,0,0,0,0,0,0,0]),c&&h.push([...o,p,8,0,s.wave,s.wave+.2,z,0,0,0,0,0,0,0]),M(o,p,{id:1,at:i,dt:1,count:Math.ceil(k*(c?428:101)*(.48+.52*d)),index:z}),c&&M(o,p,{id:2,at:i,dt:1,count:Math.ceil(34*k*(.4+.6*d)),index:z})});let I=V.map(({at:i,o,power:p})=>{let z=o[1]<.37,c=u.find(a=>a.kind==="wall"&&F(a.o,o)<2.36),l=c?[Math.sin(c.tilt),0,Math.cos(c.tilt)]:z?[0,1,0]:[0,0,1];return{at:i,point:o,n:l,power:p}}),D=Fe(t,e,I,f);return Y.length&&m("Layered siege glass",new te(2,2,Math.ceil(d*44),3),Y,Ee,Ge,{order:3,additive:!1}),m("Aperture induction coils",new te(1,1,Math.ceil(24+d*62),Math.ceil(4+d*8)),C,_e,Be,{order:2,additive:!1}),m("Etched firing apertures",P(),h,Ne,$e,{order:3,additive:!1}),m("Inlaid metal and crystalline warheads",new Xe(1,0),j,He,Je,{order:4,additive:!1}),m("Guided plasma and braided wakes",P(Math.ceil(24+59*d)),T,Ke,Qe,{order:5}),m("Plasma droplets and impact fragments",P(),S,et,tt,{order:6,pack:bt}),(i,o=0,p=0)=>{f.phase.value=Math.min(1,Math.max(0,i/e.duration)),f.elapsed.value=i,f.wind.value.set(o*.023,p*.027),D(i,o,p)}}var at=`
uniform float phase,elapsed,duration,variety,seed,styleID,blastReach;
uniform vec2 wind;
uniform vec3 tint,dark,bright;
varying vec2 tile;
varying vec4 data,extra;
const float TAU=6.28318530718;
${Pe}
${Ve}
${Ye}
float peak(float d,float s){return exp(-abs(d)*s);}
`,zt=`
attribute vec4 a0,a1,a2,a3;
vec3 flight(float u){
  vec3 p=mix(a0.xyz,a1.xyz,u);
  float e=4.*u*(1.-u),z=a2.z;
  float a=TAU*(u*z+.195*a3.y);
  p.yz+=(a2.xy+vec2(sin(a),cos(a))*abs(z)*.63+vec2(0.,wind.y*.48))*e;
  p.x+=wind.x*e*.49;
  return p;
}
vec3 rightOf(vec3 dir){
  return normalize(cross(dir,abs(dir.y)<.94?vec3(0.,1.,0.):vec3(1.,0.,0.)));
}
void place(vec3 pos){gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);}
`,kt=`
float band(float x,float w){return 1.-smoothstep(w,w+max(.0001,fwidth(x)),abs(x));}
void outputLight(vec3 color,float strength){
  strength*=1.-smoothstep(.943,1.,phase);
  if(strength<.001)discard;
  if(styleID>2.5)color=floor(color*4.+.39)*.26;
  else if(styleID>1.5)color=pow(max(color,vec3(0.)),vec3(.86));
  else if(styleID>.5)color*=.84;
  gl_FragColor=vec4(color,sat(strength));
  #include <colorspace_fragment>
}
`;var Nt=ye({key:"siege",kinds:[ue({kind:"siege",render:ot,flat:Ie,camera:We})]});export{Nt as default};
