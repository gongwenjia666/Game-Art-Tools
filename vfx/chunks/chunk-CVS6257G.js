import{a as tt}from"./chunk-U55SOMZH.js";import{b as vt}from"./chunk-XORA44DK.js";import{J as dt}from"./chunk-2IJQVXZP.js";import{Ca as ct,D as $,Da as pt,Ea as ft,F as nt,O as B,W as rt,Y as it,da as lt,f as ot,h as st,i as at}from"./chunk-NWZ6C47M.js";import{a as et}from"./chunk-Z6D47EXR.js";var ht=`
    void main(){
      float q=age(at1.xy),strength=dt(q);
      if(strength<.001){gl_Position=vec4(3.,3.,3.,1.);return;}
      float type=at1.z;
      float radius=at0.w*(.14+.86*(1.-pow(1.-smoothstep(.0,.64,q),3.)));
      vec3 p=at0.xyz;
      if(type==13.)radius*=.8+q;
      if(type==15.)radius=at0.w*(.14+.86*(1.-pow(1.-q,3.8)));
      if(type==2.)p.y+=.24*sin(q*TAU);
      if(type==3.)p.y+=.47*sin(q*TAU);
      p.xz+=wind*.02*q;
      vec2 uv=position.xy;
      if(type==14.){
        uv=rot(at2.y)*uv;
        p.xz+=wind*.08*q;
      }
      vec4 mv=modelViewMatrix*vec4(p,1.);
      if(type==5.||at2.x>.5){
        p.xz+=rot(q*3.14*(.4+at2.y))*uv*radius;
        mv=modelViewMatrix*vec4(p,1.);
      }else mv.xy+=uv*radius*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
      uv0=position.xy;
      vt=vec4(q,strength,type,at1.w);
    }`,W=[["sun",1,`if(key<.5){
        float sphere=1.-smoothstep(.53,.61,d+.09*(b-.5));
        float flares=exp(-abs(d-.54+.19*(b-.5))*6.)*(.44+f);
        v=sphere*(.31+.46*b+.56*glow)+flares*.34;
        m=sphere+flares;hot=1.36*glow+flares*.44;
      }`],["void",1,`if(key<1.5){
        float event=.34+.048*sin(t*3.);
        vec2 uv=rot(1.65/(d+.16)-t)*p;
        float disk=silk(vec2(uv.x*2.,uv.y*13.));
        float curve=exp(-8.*abs(d-event));
        m=curve+disk*glow*.91;hot=.51*band(d-event,.015);
        v=curve*(.34+.43*disk)+.21*disk;
        opaque=1.-smoothstep(event-.025,event,d);
      }`],["clock",2,`if(key<2.5){
        float marks=band(sin(a*30.),.14)*step(.699,d)*step(d,.764);
        vec2 h=rot(t*3.73)*p,g=rot(t*.73)*p;
        float hands=band(h.x,.009)*step(.0,h.y)*step(h.y,.64)+band(g.x,.02)*step(.0,g.y)*step(g.y,.42);
        m=marks+band(d-.79,.009)+band(d-.65,.003)+hands;
        v=.36+.36*m;hot=.42*hands+.14*marks;
      }`],["pearl",2,`if(key<3.5){
        float rim=exp(-abs(d-.52)*23.);
        v=.18+.74*glow+.56*rim;
        m=smoothstep(.0,.26,.68-d)+rim;
        hot=pow(max(0.,1.-length(p-vec2(-.21,.26))),18.)*2.;
      }`],["veil",1,`if(key<4.5){
        m=1.9*pow(max(.0,b*1.12-.12),1.5)*(1.-d);
        v=b*.62+.25*f;
        hot=.42*pow(hash(floor(p*81.)),132.);
      }`],["seal",2,`if(key<5.5||key>11.5&&key<12.5){
        float s=a+t*inscription.y;
        float rings=band(d-.81,.006)+band(d-.72,.003)+band(d-.57,.012)+band(d-.39,.004);
        vec2 tile=vec2(fract(s*5.73)-.5,(d-.655)*16.);
        float runes=band(abs(tile.x)+.31*abs(tile.y)-.23,.037)*step(abs(tile.y),.7);
        float star=band(d-(.3+.14*cos(s*inscription.x)),.007);
        float bars=band(sin(6.*s),.024)*step(.44,d)*step(d,.81);
        m=rings+runes+star+bars;
        if(key==12.){
          float arc=a-t*.61;
          float span=fract(arc*3.82)-.5;
          float code=floor(arc*3.82)+inscription.z;
          vec2 letter=vec2(span,(d-.897)*5.8);
          float serif=band(abs(letter.x+.22)+.38*letter.y,.049);
          float base=band(letter.y-.21*sin(code*7.),.041)*step(abs(letter.x),.24);
          float diagonal=band(letter.y+sin(7.*code)*letter.x,.044)*step(abs(letter.x),.23);
          m+=(serif+base+diagonal)*step(abs(letter.y),.29)*step(abs(letter.x),.34);
          if(lod<2.){
            float polarAngle=a+t*inscription.y*.73;
            float center=cos(polarAngle*inscription.x);
            float art=band(d-(.237+.162*center),.004)*step(.15,d);
            float orbit=exp(-abs(d-.873)*44.)*pow(max(0.,cos(polarAngle*3.)),14.);
            m+=.72*art+.51*orbit;
          }
          m+=band(d-.959,.002)+band(d-.982,.004)*step(.3,cos(arc*24.));
        }
        v=.32+.57*m;hot=m*.49;
      }`],["gate",1,`if(key<6.5){
        float depth=1./(.23+d);
        float tunnel=pow(max(.0,sin(8.*depth+chrono*5.+.36*b)),13.);
        float r=pow(.5+.5*cos(a*9.+depth*.38-chrono*.69),6.);
        v=.17+(.42*r+.56*tunnel)*d;
        m=(.46+.34*tunnel+.32*r)*(1.-smoothstep(.54,.91,d));
        hot=.57*band(d-.72,.012);
        opaque=.63*(1.-smoothstep(.01,.67,d));
      }`],["eye",1,`if(key<7.5){
        float lid=length(p*vec2(1.,2.52))+.26*abs(p.x*p.y);
        v=.4+.5*smoothstep(.04,.31,d)+.2*b;
        m=band(lid-.85,.019)+band(d-.27,.021)+.56*(1.-smoothstep(.18,.28,d));
        opaque=1.-smoothstep(.07,.1,abs(p.x)+p.y*p.y);
        hot=1.4*band(d-.26,.006);
      }`],["heal",1,`if(key<8.5){
        float c=min(max(abs(p.x)-.12,abs(p.y)-.52),max(abs(p.y)-.12,abs(p.x)-.5));
        m=1.-smoothstep(.0,.027,c)+.29*exp(-abs(c)*7.);
        v=.33+.43*b+.41*glow;
        hot=band(c,.009)*1.13;
      }`],["star",2,`if(key<9.5){
        float ray=exp(-abs(p.x*p.y)*101.)*(1.-d);
        v=.5+.46*ray;m=.4*glow+ray;hot=2.1*pow(glow,2.)+ray;
      }`],["lune",1,`if(key<10.5){
        float moon=max(d-.71,.636-length(p-vec2(.28,.11)));
        m=1.-smoothstep(.0,.032,moon);
        v=.26+.43*b+.37*d;hot=.94*band(moon,.009);
      }`],["glyph",2,`if(key<11.5){
        vec2 u=rot(-t*.51)*p;
        float a0=abs(max(abs(u.x),abs(u.y))-.46);
        float b0=abs(abs(p.x)+abs(p.y)-.67);
        m=band(a0,.009)+band(b0,.011)+band(d-.72,.005)+band(d-.31,.016);
        m+=step(.44,d)*step(d,.66)*band(sin(a*8.+t),.054);
        v=.36+.38*m;hot=.54*m;
      }`],["script",2,""],["detonate",4,`if(key<13.5){
        vec2 fil=rot(.36*b-.19*f)*p;
        float soot=silk(fil*(11.7-q*5.2)+f*.87+vec2(0.,-q*2.6));
        float breaking=lod<2.?n(fil*34.68+vec2(soot*2.,-q*5.3)):.5;
        float d0=d+.42*(b-.5)+.21*(f-.5)+.15*(soot-.5)+.081*(breaking-.5);
        float shell=exp(-abs(d0-.71*q-.13)*13.);
        float embers=smoothstep(.35,.68,soot+.4*f-.17);
        v=.1+.68*pow(max(.0,1.-d0),1.33)+.24*embers;
        m=(1.-smoothstep(.39,.91,d0))*(.65+.5*f);
        opaque=smoothstep(.33,.86,q)*smoothstep(.43,.69,soot+.17*f)*(1.-smoothstep(.53,.89,d0));
        hot=(.37+1.17*embers)*shell+(.36+.72*(1.-q))*glow;
      }else{
        vec2 plume=vec2(p.x*3.1,p.y*1.6-t*2.);
        float heat=silk(plume+vec2(f*.26,0.));
        float tongues=silk(plume*vec2(4.,1.4)+heat*.67);
        if(lod<2.){
          float curls=n(plume*vec2(8.7,2.1)+vec2(tongues,heat)*2.8);
          tongues+=.24*(curls-.5);
          heat+=.12*(tongues-.5);
        }
        float w=abs(p.x+(heat-.5)*.81)+.42*(p.y+.39)-.33*(tongues-.5);
        m=(1.-smoothstep(.36,.64,w))*(1.-smoothstep(.66,.95,d));
        v=(.18+.48*heat+.32*tongues)*(1.-.67*w);
        hot=smoothstep(.43,.88,v)*.41*m;
        m*=.49+.54*heat;
        glow*=.19;
      }`]],mt=Object.freeze(W.map(([t])=>t)),ut=`      if(key>14.5){
        float flow=silk(p*8.6+vec2(t*.67,k*87.));
        float r=d+.15*(flow-.5);
        float shock=exp(-abs(r-.76)*29.);
        float halo=exp(-abs(d-.68)*6.8);
        float dust=smoothstep(.28,.65,flow)*halo;
        float scatter=.27+.61*pow(abs(sin(a*12.+flow+t*.53)),8.);
        float hot=shock*(.47+flow)+.41*dust+scatter*band(r-.61,.014);
        vec3 col=grade(.27+.39*hot+.19*flow);
        gl_FragColor=vec4(col*(.66+.85*hot),vt.y*sat(hot+dust*.28)*(1.-smoothstep(.55,1.,q))*(1.-smoothstep(.76,1.,d)));
      }else{
`,kt=`      vec2 st=rot(.36*t)*p;
      float b=silk(3.7*st+vec2(t*.28,jitter));
      float f=silk(17.*p+vec2(-.61*t,k*93.));
`;function wt(t){let o=W.filter(([,e,i])=>t&e&&i).map(([,,e])=>e).join("else ");return`
    void main(){
      vec2 p=uv0;
      float q=vt.x,t=chrono,d=length(p),a=atan(p.y,p.x+.00001),key=vt.z,k=vt.w;
      if(d>1.)discard;
${t&4?ut:""}${t&5?kt:""}      float v=.0,m=.0,hot=.0,opaque=.0;
      float glow=pow(1.-d,2.);
      ${o}
      vec3 col=grade(v+.22*hot)*(.87+hot)+light*hot*.6;
      float alpha=sat(m+.14*glow+hot)*vt.y;
      if(style>2.5)alpha=smoothstep(.2,.22,alpha);
      gl_FragColor=vec4(mix(col,dark*.06,opaque),sat(alpha+opaque*vt.y));
      ${t&4?"}":""}
    }`}var zt=[];function xt(t){let o=0;for(let e=6;e<t.length;e+=12){let i=t[e];o|=i>=14?4:W[i][1]}return zt[o]??=wt(o)}var{sin:s,cos:a,pow:R,PI:f,abs:J,max:qt,min:Tt}=Math,c=2*f,d=(t,o,e,i=o)=>[a(t)*o,e,s(t)*i],At=["core","field","teeth","hail","gear","rupture","halo","bladeRain"],Mt=["rain","pyre","soul","dust","wave","blast","fog","embers"],It=new Map([["bird",[30,.128,.16,(t,o,e,i)=>{let z=o/30,g=s(t*f);return[i*(.12+t*(3.92-2.23*z)),1.78+t*(3.76-4.9*z)+g*.69,.51*s(e+t*3)-.47*t]}]],["ark",[18,.05,.43,(t,o,e)=>d(e+.3*s(f*t),3.12*a(t*1.57),.11+4.43*s(t*1.57))]],["lotus",[16,.147,1.6,(t,o,e)=>d(e+.22*s(c*t),(1.72+o%2*.8)*s(f*t),.3+2.88*t+.47*s(f*t))]],["shell",[5,.12,.17,(t,o,e)=>[2.62*t*a(13*t+.28*o),2.3+2.25*t*s(13*t+.28*o),.6*s(e)+t*.8]]],["cross",[4,.13,0,(t,o,e)=>[a(e+.57)*4.4*(t-.5)*2,2.54+s(e+.57)*(t-.5)*5.5,.4*a(f*o)]]],["stream",[12,.087,.09,(t,o,e)=>[(t-.5)*8,1.5+s(t*7.7+.3*o)*.79+.41*a(e),s(9*t+e)*1.13]]],["roots",[19,.083,.15,(t,o,e)=>d(e+s(7*t+o)*.175,3.41*(1-t),.087+.08*J(s(22*t))+.58*R(t,7))]],["helix",[6,.127,2,(t,o,e,i)=>d(i*f*.5+14*t+.076*o,.63+1.18*s(t*f),.12+5.25*t)]],["sweep",[5,.19,.28,(t,o,e)=>[8*(t-.5),1.41+.34*o+s(f*t)*.82,1-7*(t-.5)**2]]],["arch",[6,.082,.14,(t,o,e)=>[(2.04+.154*o)*a(t*f),.12+(3.91+o*.224)*s(t*f),.41*s(e)]]],["launch",[14,.078,.48,(t,o,e)=>d(e+.84*t,(.23+.6*(o%3))*R(1-t,2)+.07*t,.11+5.74*t)]],["shower",[15,.079,.01,(t,o,e)=>[4.3*a(e)*(.65+.35*t)+1.4*(1-t),.07+(5+.8*s(e*3))*(1-t),1.4*s(e)]]],["grid",[14,.026,.55,(t,o,e,i)=>[i===1?o/2-3:6*t-3,.29+4.54*(i===1?t:(o-1)/12),.37*s(6*t+e)]]],["rays",[29,.065,.09,(t,o,e)=>[(.31+t*3.86)*a(e),2.63+(.21+t*2.35)*s(e),.8*s(3*e)*t]]],["lace",[4,.108,1.18,(t,o,e)=>[2.36*s(3*c*t+e*.15),2.43+2.15*s(2*c*t),1.12*a(5*c*t+e)]]],["cage",[15,.068,-1.37,(t,o,e)=>d(e+t*1.33,.21+s(f*t)*2.12,.06+4.93*t)]],["snake",[7,.138,.37,(t,o,e)=>[2.27*s(t*9)+.36*a(e),.15+t*4.97+.19*s(e),1.51*a(t*9)+.33*s(e)]]],["shock",[4,.137,-.91,(t,o,e)=>d(t*c,1.48+o*.63,.16+.15*o+.09*s(t*33+o))]],["flame",[20,.134,.79,(t,o,e)=>d(e+.44*s(9*t+e),(.43+.49*(o%4))*(1-t*.8),.07+t*(2.5+2.31*s(e*5)**2))]],["spokes",[22,.066,1.22,(t,o,e)=>d(e,.32+3.26*t,.17+.36*(o%3)+.28*t)]],["horizon",[32,.153,.47,(t,o,e)=>[o*.21-3.25,.25+t*(3.21+s(o*.28)),1.29*a(o*.24)+.17*s(t*5)]]],["arms",[10,.099,2.8,(t,o,e)=>d(e+6.2*t,.23+3.45*t,2.27+t*s(e)*1.26+.53*a(t*6))]],["bolt",[9,.04,.64,(t,o,e)=>d(e+.4*s(71*t+e),2.85*(1-t)**2+.33*s(t*55+o),5.87-5.73*t)]],["cannon",[11,.122,.01,(t,o,e)=>[(.18+.36*s(t*9))*s(e+t*9),2.79+.23*a(e+t*7)-.85*t,-4.76+8.37*t]]],["sword",[8,.103,.38,(t,o,e,i)=>o<6?[i*(.18+.12*(o%3))*J(s(f*t))**.52,.23+5.12*t,.22*a(e)]:[i*1.36*t,4.27-.4*t,.03]]],["feather",[22,.079,-.4,(t,o,e)=>[3.4*a(e)+.72*s(t*5+e),4.4-3.93*t+.31*s(e),1.49*s(e+t*.44)]]],["snow",[18,.093,.23,(t,o,e,i)=>{let z=c*Math.floor(o/3)/6+.14,g=o%3,n=g?1.19+.57*t:2.33*t,A=(g-1.5)*t*(g?1.36:0);return[a(z)*n+s(z)*A,2.56+s(z)*n-a(z)*A,0]}]],["scale",[9,.069,.29,(t,o,e,i)=>o===0?[0,.17+4.96*t,0]:o<3?[i*2.56*t,4.54-i*.31*t,0]:o<7?[i*(2.56+.82*a(e*3)*t),4.54-i*.31-3*t,0]:[2.56*i+a(t*c)*1.01,1.54-i*.31-.41*s(f*t)**2,s(t*c)]]],["portal",[8,.061,.17,(t,o)=>[(1.55+o*.129)*a(t*c),2.51+(1.38+o*.149)*s(t*c),-1.4+o*.357]]],["harp",[16,.034,.44,(t,o,e)=>[(o-7.5)*.28+.18*s(t*12+e),.22+t*(3.78+1.3*s(e)),.52*s(e)]]],["orbit",[5,.055,1.33,(t,o,e)=>[2.61*a(c*t),2.51+s(e)*s(c*t)*2.12,2.13*a(e)*s(c*t)]]],["scythe",[3,.19,.11,(t,o,e)=>[2.92*a(t*4.16-.46),2.44+2.22*s(t*4.16-.46)+o*.12,1.22*s(f*t)]]],["fan",[14,.083,.34,(t,o,e)=>[(o-6.5)*.6*t,.24+t*(3.55+1.76*s(o*.238)),s(e)*t]]],["coil",[4,.081,2.4,(t,o,e)=>d(e+13*t,.2+3.14*t,.14+.64*(1-t))]],["jet",[18,.129,.15,(t,o,e,i)=>[i*(.46+2.99*t)+.31*a(3*e+9*t),4.09-3.85*t+.44*s(9*t+e)*t,.72*s(e)+t*.82]]],["whip",[5,.19,-.12,(t,o,e)=>[(t-.5)*8,2.55+s(11*t+o*.22)*1.44,.69*a(15*t+e)+t]]],["ink",[4,.25,.22,(t,o,e)=>[3.28*s(6.7*t+.14*o)*a(3*t),2.57+2.18*a(9*t+.06*o),1.31*s(11*t+e*.06)]]],["inferno",[24,.181,-2.36,(t,o,e)=>d(e+t*5.7+.31*s(t*13+o),(.4+o%5*.42)*(.91+.42*s(9*t+e)),.07+t*(5.17+1.1*a(4*e)))]],["vortex",[16,.116,1.22,(t,o,e)=>[2.26*a(e+2.39*t)*(1+.26*t),2.66+2.02*s(e+2.39*t)*(1+.21*t),.6*s(6*t+e)]]],["pump",[15,.115,-.32,(t,o,e)=>d(e+s(22*t)*.047,2.1-.39*a(3*e),.16+t*(4.15+1.38*a(3*e)))]],["wavefront",[16,.13,.14,(t,o,e)=>[3.28*a(e),.19+t*(3.74+.84*a(2*e)),s(e)+2.71*s(3.91*t-.29)]]],["burst",[29,.145,.83,(t,o,e)=>d(e+.38*t,.14+t*(2.83+.77*s(7*e)),.21+(1.51+s(e*8)*.68)*t*(8-7.58*t))]],["prongs",[6,.25,-.2,(t,o,e,i)=>[i*(.6+.54*(o%3)+s(f*t)*1.58),4.58-t*4.32,.5-2*t+2*s(3.56*t)]]],["blaze",[26,.13,.91,(t,o,e)=>d(e+.41*s(4.6*t),.38+2.96*R(t,2),4.44-4.37*t+.3*s(6*t+e))]],["firewall",[26,.16,.29,(t,o,e)=>[.27*o-3.45+.22*s(12*t+2*e),.15+t*(2.79+2.4*s(5*e)**2),s(e+t*2)]]],["meteor",[12,.11,.08,(t,o,e)=>[4.13*(1-t)+.59*a(9*t+e),5.72-5.31*t,-2.67+2.9*t+.58*s(e+9*t)]]],["pyramid",[12,.068,.59,(t,o,e)=>d(f*.5*(o%4),3.14*(1-t),.21+t*(4.71-.51*Math.floor(o/4)))]],["crown",[14,.1,-.77,(t,o,e)=>d(e+t*c/14,1.8+1.33*s(f*t),2.13+(1.36+o%2*.87)*s(f*t))]],["lacework",[10,.071,.04,(t,o,e)=>[2.45*s(f*t)*a(e+.55*s(6.28*t)),2.67+2.45*s(f*t)*s(e+.55*s(6.28*t)),.37*a(t*c)]]],["starseal",[7,.083,.05,(t,o,e)=>[2.43*(a(e)*(1-t)+a(e+c*3/7)*t),2.67+2.43*(s(e)*(1-t)+s(e+c*3/7)*t),.04]]],["orrery",[7,.073,-1.37,(t,o,e)=>[3*a(t*c)*a(e)-s(e)*s(t*c),2.61+2.17*s(t*c),3*a(t*c)*s(e)+a(e)*s(t*c)]]],["thorn",[24,.116,1.34,(t,o,e)=>d(e+.36*s(t*f),2.68-.71*t*t,.05+(.7+t)*(2.18+1.12*(o%2))*t)]],["sigils",[24,.055,.87,(t,o,e)=>d(e+.19*(t-.5),2.32+.34*s(9.42*t),1.47+.84*a(6.28*t)+1.61*(o%2))]],["rings",[7,.063,-.42,(t,o,e)=>d(c*t,1.43+1.29*s(f*o/6),.17+o*.7)]],["spire",[8,.095,1.2,(t,o,e)=>d(e+1.71*t,.28+2.18*J(2*t-1)**4,.09+t*5.82)]]]);function bt(t,{kind:o,style:e,eco:i,pathSegments:z,density:g,random:n}){let A=[],D=[],_=[],L=[],U=[],O=[],C=[],w=[],F=tt(o),K=(m,S,y,u,V)=>{let[x,M]=F[m],q=z,k=e===3?1.26:e===2?1.18:e===1?.79:1;for(let r=0;r<S;r++){let p=r%2===0?1:-1,l=n(),h=c*r/S,v=V(0,r,h,p),T=v,H=Math.ceil((9+58*Tt(1,y*6))*g),G=L.length/3,P=x+l*.035*M;for(let I=0;I<=q;I++){let j=I/q,E=I===q?v:V((I+1)/q,r,h,p);for(let b=-1;b<=1;b+=2)L.push(...v),U.push(E[0]-T[0],E[1]-T[1],E[2]-T[2]),O.push(j,b,y*k,l),C.push(P,M-.035*M,u,m);if(I<q){let b=G+I*2;w.push(b,b+1,b+2,b+2,b+1,b+3)}T=v,v=E}for(let I=0;I<H;I++){let j=n(),E=V(j,r,h,p);A.push(...E,.008+.028*n()**3,P,M,u,j,n(),n(),n(),0)}}};function N(m,S){let[y,u]=F[S],V={bolt:.39,meteor:.39,bladeRain:.5,detonate:.13,shock:.19,teeth:.13}[m];if(V){let r=m==="detonate"?4.87:m==="bolt"?2.46:3.47,p=V-.038;_.push(0,.078,0,r,y+p*u,u*.48,15,n(),1,-.4,0,0)}let x=mt.indexOf(m),M=At.indexOf(m),q=Mt.indexOf(m);if(["flame","inferno","firewall","blaze","jet"].includes(m)){let r=(p,l,h,v)=>_.push(p,l,-.55,h,y,u,14,n(),0,v,0,0);m==="jet"?(r(-1.88,2.18,2.51,-.67),r(1.88,2.18,2.51,.67)):m==="firewall"?(r(-1.81,1.88,2.12,.15),r(1.81,1.88,2.12,-.15),i||r(0,2.1,2.37,0)):r(0,2.29,m==="inferno"?3.26:2.52,0)}if(x!==-1){let r=[1.49,1.84,2.1,1.11,2.7,3.8,2.41,2,1.95,2.5,2,2.15,2.5,3.15][x],p=x===5?.08:x===8?1.89:x===4?3.11:x===13?2.16:2.55;if(_.push(0,p,-.46,r,y,u,x,n(),0,1,1,0),x===13)for(let l=0;l<268*g;l++){let h=c*n(),v=.61+.73*n();A.push(v*a(h),1.81,v*s(h),.024+.036*n(),y,u,0,n(),n(),n(),n(),6)}if(x===12)for(let l=0;l<3;l++)_.push(0,.15+1.58*l,-.05,r*(.76+l*.12),y+u*l*.052,u*(1-l*.052),12,n(),1,-1+l,2,l);if(x===0||x===1||x===2||x===6||x===12)for(let l=0;l<155*g;l++){let h=n()*c,v=r*(.55+.47*n());A.push(a(h)*v,p+s(h)*v,.23,.015+.02*n(),y,u,0,n(),n(),n(),n(),x===1?9:0)}return}if(M!==-1){let r=M===0?1:qt(6,Math.round([1,15,24,46,16,112,25,11][M]*(M===4?1:g)));for(let p=0;p<r;p++){let l=c*p/r,h=n();D.push(l,h,n(),n(),y,u,M,p/r,n(),n(),n(),n())}return}if(q!==-1){let r=[440,580,511,306,620,702,58,760][q];for(let p=0;p<r*g;p++){let l=n()*c,h=n(),v=n();A.push(a(l)*h,q===5?1.68:0,s(l)*h,q===6?.75:.016+.043*v*v,y,u,0,n(),n(),n(),v,q+1)}return}let k=It.get(m);if(!k)throw Error("Unknown mythos cue "+m);K(S,...k)}return t.split(" ").forEach((m,S)=>m.split("+").forEach(y=>N(y,S))),{stars:A,stones:D,masks:_,points:L,dirs:U,uvs:O,states:C,indices:w}}var Q=`
    uniform float lod,chrono,phase,turb,style,jitter,culture;
    uniform vec2 wind;
    uniform vec3 dark,tint,light,inscription;
    varying vec4 vt;
    varying vec2 uv0;
    const float TAU=6.28318530718;
    float age(vec2 s){return sat((phase-s.x)/s.y);}
    float dt(float x){return smoothstep(.0,.13,x)*(1.-smoothstep(.59,1.,x));}
  `,yt=`
    float n(vec2 p){
      vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    float silk(vec2 p){
      float a=n(p);
      if(lod>=3.)return a;
      float b=n(mat2(1.74,1.43,-1.43,1.74)*p+.45);
      if(lod>=2.)return .64*a+.36*b;
      return .51*a+.31*b+.18*n(5.41*p+1.);
    }
    float band(float d,float w){float f=clamp(fwidth(d)*.69,.0005,.021);return 1.-smoothstep(w-f,w+f,abs(d));}
    vec3 grade(float x){
      x=sat(x);
      if(style>2.5)x=floor(x*3.99)/3.;
      vec3 col=mix(mix(dark,tint,smoothstep(.03,.52,x)),light,smoothstep(.51,1.,x));
      return col * (style==0.?1.45:style==1.?.84:1.04);
    }
  `,X={vertex:`
      attribute vec4 ribbon,schedule;
      attribute vec3 neighbour;
      void main(){
        float q=age(schedule.xy),u=ribbon.x,k=ribbon.w;
        float hit=dt(q);
        if(hit<.0001){gl_Position=vec4(3.,3.,3.,1.);return;}
        float tip=smoothstep(.0,.48,q)*1.12;
        float tail=smoothstep(.51,1.,q);
        float extent=smoothstep(-.05,.08,tip-u)*smoothstep(-.045,.14,u-tail);
        vec3 p=position;
        float rotation=schedule.z*(q-.43);
        p.xz=rot(rotation)*p.xz;
        p.xz*=.67+.33*smoothstep(.0,.42,q);
        p.xz+=wind*(.018*q+.021*q*q)*p.y*.45;
        vec3 dp=neighbour;
        dp.xz=rot(rotation)*dp.xz*(.67+.33*smoothstep(.0,.42,q));
        dp.xz+=wind*(.018*q+.021*q*q)*dp.y*.45;
        float flutter=.033*turb*sin(21.*u-chrono*4.+k*TAU)*sin(3.14*u);
        p.xz+=vec2(flutter,-flutter*.62);
        if(culture==1.){
          p.y+=.24*turb*sin(7.*u+chrono*6.8+k)*smoothstep(.0,.4,q);
          p.x+=turb*.087*sin(33.*u-chrono*7.+k*24.);
        }
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec2 tangent=(modelViewMatrix*vec4(dp,0.)).xy;
        vec2 across=vec2(-tangent.y,tangent.x)/max(.0001,length(tangent));
        float halfWidth=ribbon.z*(.33+.67*sqrt(max(.0,sin(u*3.14))))*sqrt(extent);
        mv.xy+=across*ribbon.y*halfWidth*length(modelViewMatrix[0].xyz)*1.62;
        gl_Position=projectionMatrix*mv;
        uv0=ribbon.xy;
        vt=vec4(q,hit*extent,k,schedule.w);
      }`,fragment:`
      void main(){
        vec2 p=uv0;
        float u=p.x;
        float d=abs(p.y);
        float k=vt.z;
        float grain=silk(vec2(u*19.-chrono*2.9,p.y*2.+k*91.));
        // A hot, displaced plasma filament lies inside a wider translucent sheath.
        float bend=.21*(grain-.5);
        float filament=band(p.y+bend,.041);
        float lightLeak=0.;
        if(lod<2.&&style<2.){
          float ion=n(vec2(u*45.-chrono*5.7,p.y*5.+k*34.8));
          float edge=abs(p.y+1.23*bend+.14*(ion-.5));
          float curl=.39+.21*sin(15.*u+4.1*chrono+k*23.);
          lightLeak=band(edge-curl,.013)*(.19+.58*ion)*grain;
          d=mix(d,edge,.49+.22*d);
        }
        float stroke=1.-smoothstep(.01,.91,d);
        float crown=pow(.5+.5*cos(u*13.+k*21.-chrono*5.81),4.);
        float f=pow(stroke,2.)*(.46+.43*grain)+filament*.66;
        if(culture==1.){
          float tongue=silk(vec2(u*6.-chrono*2.15,p.y*3.+k*59.));
          f=sat(f*1.03+smoothstep(.43,.64,tongue)*(.81-.87*d));
          filament*=.45;
        }
        if(style==1.)f*=.18+grain;
        if(style==2.)f=step(d,.53)*(.38+.45*stroke)+.24*filament;
        if(style==3.)f=step(d,.58)*(.55+.45*step(d,.24));
        vec3 col=grade(f+.22*grain+.13*crown)*(.56+.63*crown+filament);
        if(culture==1.&&style<2.){
          col=grade(.61*f+.14*grain+.13*crown)*(.56+.66*crown+filament);
        }
        col+=light*lightLeak*1.57;
        if(style==3.)col=mix(dark,col,step(d,.49));
        float alpha=vt.y*sat(.74*f+.24*stroke+.49*lightLeak)*(1.-smoothstep(.77,1.,abs(p.y)));
        if(style==3.)alpha=vt.y*step(d,.58);
        gl_FragColor=vec4(col,alpha);
      }`},Y={vertex:`
    void main(){
      float q=age(at1.xy),strength=dt(q);
      if(strength<.001){gl_Position=vec4(3.,3.,3.,1.);return;}
      float a=at0.x,b=at0.y,c=at0.z,d=at0.w,key=at1.z,h=at1.w;
      vec3 p=vec3(.0),size=vec3(.24,.83,.24);
      float az=.0,elevation=.0;
      if(key<.5){
        p.y=1.9+.72*sin(3.14*q);
        size=vec3(.81,1.94,.72);az=q*TAU;elevation=.18*cos(chrono*2.);
      }else if(key<1.5){
        float rr=1.33+b*1.72;
        p=vec3(cos(a)*rr,.5+.74*c+.93*sin(q*3.14),sin(a)*rr);
        size*=.78+d*.51;az=a+q*1.11;elevation=.35*sin(a);
      }else if(key<2.5){
        float rr=1.4+1.66*b;
        p=vec3(cos(a)*rr,.1,sin(a)*rr);
        size=vec3(.34,1.04+2.35*d,.38);
        az=-a;elevation=.48;
      }else if(key<3.5){
        p=vec3(3.8*cos(a)+.11*wind.x*q,5.95-6.4*pow(q,1.32)+1.4*b,1.66*sin(a));
        size=vec3(.053,.43,.06)*(.48+c);
        az=chrono*2.;elevation=-.3;
      }else if(key<4.5){
        float u=a+3.1*q;
        p=vec3(cos(u)*1.8,2.4+sin(u)*1.8,.14);
        size=vec3(.19,.62,.22);elevation=u-1.57;
      }else if(key<5.5){
        float rr=4.*q*(.35+c);
        p=vec3(cos(a)*rr,2.05+q*6.57*(b-.18)-4.85*q*q,sin(a)*rr);
        p.xz+=wind*.19*q*q;
        size=vec3(.083,.218,.14)*(.31+d);
        elevation=q*(6.+5.1*b);az=q*8.;
      }else if(key<6.5){
        float u=a+q*4.85;
        p=vec3(2.74*cos(u),2.37+.65*sin(3.*u),1.87*sin(u));
        size=vec3(.12,.29,.135)*(.42+c);az=u*2.;elevation=.4+b;
      }else{
        p=vec3(cos(a)*2.19,5.1-4.24*smoothstep(.15,.55,q),sin(a)*2.19);
        size=vec3(.1,1.4,.09);az=a;
      }
      vec3 v=position*size*(.32+.68*strength);
      v.xy=rot(elevation)*v.xy;v.xz=rot(az)*v.xz;
      vec3 norm=normal;
      norm.xy=rot(elevation)*norm.xy;norm.xz=rot(az)*norm.xz;
      float lux=dot(norm,normalize(vec3(.32,.68,.71)))*.5+.5;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p+v,1.);
      uv0=position.xy;vt=vec4(lux,strength,position.z,d);
    }`,fragment:`
    void main(){
      float d=max(abs(vt.z),max(abs(uv0.x),abs(uv0.y)));
      float v=.23+.38*vt.x+.27*d+.18*sin(vt.w*TAU);
      float sparkle=pow(sat(vt.x),14.)*1.9;
      if(lod<2.&&style<2.){
        float strata=sin(21.*uv0.y+13.*vt.z+7.*vt.w+4.2*vt.x);
        v+=.064*strata+.077*silk(uv0*7.2);
        sparkle+=.56*pow(max(0.,strata),16.)*sat(vt.x);
      }
      float fissure=band(silk(uv0*4.3+vt.w*43.)-.5,.011);
      vec3 c=grade(v)*(v+.28*smoothstep(.84,1.,d))+light*(sparkle+.24*fissure);
      gl_FragColor=vec4(c,vt.y*.93);
    }`},Z={vertex:`
    void main(){
      float q=age(at1.xy),strength=dt(q);
      if(strength<.001){gl_Position=vec4(3.,3.,3.,1.);return;}
      vec3 p=at0.xyz;
      float a=at2.x,b=at2.y,c=at2.z,d=at1.w,key=at2.w;
      float stepTime=sat((q-.3*d)/.67);
      float u=stepTime;
      vec2 rs=vec2(1.);
      vec2 radial=vec2(cos(TAU*a),sin(TAU*a));
      if(key<.5||key==9.){
        p.xz=rot(at1.z*(q-.43))*p.xz;
        p.xz+=radial*u*(.11+.53*c);
        p.y+=u*(b-.26)*.96;
        if(key>7.5)p=mix(p,vec3(0.,2.52,.11),smoothstep(.0,.91,u));
        rs=vec2(.67,1.43);
      }else if(key<1.5){
        p.xz*=4.;p.y=5.81*(1.-u)+.09;
        rs=vec2(.43,3.8);
      }else if(key==8.){
        p.xz=rot(1.76*u)*p.xz*(2.33-.96*u);
        p.y=.19+u*(2.31+3.46*b);
        rs=vec2(.68,3.98);
      }else if(key<2.5){
        p.xz*=1.53+u;
        p.y=.12+u*(1.22+4.16*b);
        rs=vec2(.46,2.42);
      }else if(key<3.5){
        p.xz=rot(q*4.72)*p.xz*(2.84-u*1.75);
        p.y=.07+u*5.44;rs=vec2(.75,1.7);
      }else if(key<4.5){
        p.xz*=1.+3.*u;p.y=.08+.84*b+u*.58;
      }else if(key<5.5){
        p.xz*=1.+3.6*u;p.y=.18+u*(2.9+5.*b)*(1.-u);
        rs=vec2(.69,1.46);
      }else if(key<6.5){
        p.xz*=.3+4.*u;p.y+=6.94*u*(b-.17)-4.85*u*u;
        rs=vec2(.59,2.51);
      }else{
        p.xz*=3.62;p.y=.23+u*(.33+.94*b);rs=vec2(1.63,.69);
      }
      p.xz+=wind*(.26*u*u)*(.4+b);
      p.xz+=.15*turb*vec2(cos(b*42.+u*8.),sin(a*67.+u*6.));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      rs*=at0.w*(style>2.5?1.36:1.)*length(modelViewMatrix[0].xyz);
      mv.xy+=rot((a-.5)*(key==6.?TAU:1.04))*position.xy*rs;
      gl_Position=projectionMatrix*mv;
      uv0=position.xy;
      vt=vec4(q,strength*dt(u),key,c);
    }`,fragment:`
    void main(){
      float d=length(uv0),k=vt.w;
      float inner=exp(-5.*d);
      float alpha=sat(inner*1.33+.32*(1.-smoothstep(.0,1.,d)));
      vec3 c=grade(.34+.27*k+.42*inner)*(1.+2.8*inner);
      if(vt.z==7.){
        float grain=silk(uv0*2.7+vec2(k*81.,chrono*.26));
        float rim=sat(1.-d+.37*(grain-.5));
        float glint=sat((.38+.53*grain)+.22*uv0.y-.13*uv0.x);
        c=grade(.12+.57*glint);alpha=.21*grain*rim*rim*(1.-smoothstep(.72,1.,d));
      }else if(style==3.)alpha=step(abs(uv0.x)+abs(uv0.y),.77);
      gl_FragColor=vec4(c,vt.y*alpha);
    }`};var gt=()=>new ft(2,2);function Et(t,o){if(t>=2||o>=2)return new pt(1);let e=new ct([[0,-1],[.71,-.58],[.99,-.39],[.84,.47],[.69,.55],[0,1]].map(([z,g])=>new $(z,g)),t===0?8:6),i=e.toNonIndexed();return e.dispose(),i.computeVertexNormals(),i}function Kt(t,o,{fallback:e,culture:i=0}={}){let{max:z,min:g}=Math,n=["cinematic","natural","stylized","toon"].indexOf(o.style),A=o.quality==="eco",{variant:D=0,score:_=e()[D].score}=o,L=et(o.seed||o.id),U=z(.1,g(1.7,o.density??1))*(A?.67:1),O=g(3,z(A?2:0,o.lod|0)),C=[o.quality==="ultra"?116:86,65,41,26][O],w=k=>({value:k}),F={inscription:w(new nt(...o.inscription||[5,.36,0])),lod:w(O),chrono:w(0),phase:w(0),wind:w(new $),turb:w(o.turbulence??1),dark:w(new B(o.colors[0])),tint:w(new B(o.colors[1])),light:w(new B(o.colors[2])),style:w(n),jitter:w(L()*68),culture:w(i)};function K(k,r,p,l,h=!0){let v=dt({uniforms:F,transparent:!0,side:ot,chunks:["sat","rot","hash21_b"],vertex:Q+r,fragment:Q+yt+p,blending:h&&n!==3?at:st,depthWrite:!1,forceSinglePass:!0}),T=new lt(k,v);T.frustumCulled=!1,T.renderOrder=l,t.add(T)}function N(k,r,p,l,h,v=!0){if(!r.length)return;let T=r.length/12,H=new Float32Array(T*4),G=new Float32Array(T*4),P=new Float32Array(T*4);for(let j=0,E=0;j<r.length;j+=12,E+=4)for(let b=0;b<4;b++)H[E+b]=r[j+b],G[E+b]=r[j+b+4],P[E+b]=r[j+b+8];let I=vt(k(),T,{at0:[H,4],at1:[G,4],at2:[P,4]});K(I,`attribute vec4 at0,at1,at2;
`+p,l,h,v)}let{stars:m,stones:S,masks:y,points:u,dirs:V,uvs:x,states:M,indices:q}=bt(_,{kind:o.kind,style:n,eco:A,pathSegments:C,density:U,random:L});if(u.length){let k=new it;k.setIndex(q);for(let[r,p,l]of[["position",u,3],["neighbour",V,3],["ribbon",x,4],["schedule",M,4]])k.setAttribute(r,new rt(p,l));K(k,X.vertex,X.fragment,9)}return y.length&&N(gt,y,ht,xt(y),4,!1),N(()=>Et(O,n),S,Y.vertex,Y.fragment,6,!1),N(gt,m,Z.vertex,Z.fragment,11),(k,r=0,p=0)=>{let l=k;F.chrono.value=l,F.phase.value=Math.max(0,Math.min(1,l/o.duration)),F.wind.value.set(r,p)}}export{Kt as a};
