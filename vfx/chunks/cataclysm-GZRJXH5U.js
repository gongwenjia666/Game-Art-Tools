import{a as Kt}from"./chunk-DJLCKGO5.js";import{a as Wt}from"./chunk-WGYKPCVB.js";import{c as Zt,f as Jt}from"./chunk-7XTNYWZ3.js";import{e as It}from"./chunk-WFWB26ZS.js";import"./chunk-FEINFLOD.js";import"./chunk-MMRAEGR4.js";import"./chunk-RO6WNI6C.js";import"./chunk-TCE2HQOO.js";import"./chunk-NILJDG6C.js";import{b as Gt}from"./chunk-XORA44DK.js";import{J as Ot}from"./chunk-2IJQVXZP.js";import{A as Bt,D as Ht,Ea as $t,O as xt,da as Nt,f as Vt,ga as Ut,h as Rt,i as _t}from"./chunk-NWZ6C47M.js";import"./chunk-Z6D47EXR.js";import"./chunk-ZLAYEM7F.js";import"./chunk-6UW75IXT.js";function Lo(r){return r("Seals",3,92,`
    vec3 n=normalize(aFinish.xyz);
    vec3 x=normalize(cross(abs(n.y)>.96?vec3(0.,0.,1.):vec3(0.,1.,0.),n));
    vec3 y=cross(n,x);
    vec2 p=rot(aParam.w)*position.xy*aStart.w;
    mv=modelViewMatrix*vec4(aStart.xyz+x*p.x+y*p.y,1.);
  `,`
    float r=length(q);
    if(r>1.) discard;
    float a=atan(q.y,q.x+.00001);
    float d=r-.825;
    if(modeX<.5){
      float point=.52+.48*cos(floor(a*8./tau+.5)*3.14159);
      float y=abs(fract(a*8./tau+.5)-.5);
      float graphic=step(abs(r-.74),.033)+step(.68,r)*step(r,.93-y*.61)*point;
      graphic+=step(abs(r-.55),.014)+step(abs(d),.008);
      if(s>1.5)graphic=step(.3,r)*step(r,.92-.64*y);
      col=mix(midX,lightX,step(.753,r));
      alpha=.84*graphic*step(r,.95);
    }else if(modeX<1.5){
      vec2 paint=rot(5.*r-t*.63)*q;
      float grain=fb(paint*6.8+vec2(startX,-t*.47));
      float brush=.78+.22*sin(a*3.+t*.84);
      float stroke=ink(d+(grain-.48)*.17*brush,.062*brush);
      float trace=ink(d+.131+(grain-.52)*.11,.018*brush);
      float edge=ink(d+.215-.068*sin(a*4.-1.4*t),.013);
      col=mix(midX,lightX,smoothstep(.71,.91,r))*(.77+.36*grain);
      alpha=stroke+.76*trace+edge*.79;
      if(s>1.5)alpha=pow(max(0.,1.-r),2.);
    }else{
    float k=styleX.y;
    if(s<.5){
      float count=10.+2.*mod(affinityX,4.);
      float phi=fract(a*count/tau+.5)-.5;
      float theta=(abs(phi)-.5)*tau/count;
      float teeth=step(.24,fract(a*count*3./tau));
      float radial=r*cos(theta);
      float seg=ink(d,.004)+ink(r-.781,.003)+ink(r-.708,.0025);
      seg+=ink(radial-.76,.003)+ink(radial-.49,.003);
      seg+=teeth*ink(r-.799,.006);
      float ring=ink(length(vec2(phi*.31,r-.643))-.048,.0035);
      float ray=ink(phi*.25,.003)*(step(.54,r)-step(.725,r));
      float mark=ink(abs(phi)*.33+abs(r-.635)-.091,.004);
      float center=ink(r-.28,.004)+ink(r*cos((abs(fract(a*3./tau+.5)-.5))*tau/3.)-.226,.003)*step(r,.5);
      float light=.92*seg+.74*mark+.56*ring+.71*ray+.67*center;
      float veil=halo(d,11.)+halo(r-.635,12.)*.64;
      col=midX*(.62+veil)+lightX*light*1.56;
      alpha=.11*veil+.74*light;
    }else if(s<1.5){
      float u=fb(rot(r*1.13-t*.43)*q*6.+t*.41);
      float f=fb(q*21.+u*1.83);
      d+=fluxX*(u-.5)*.084;
      float stripe=halo(d,77.)+.39*halo(d+(f-.5)*.073,48.);
      float foam=sat(.49+1.4*(f-.47))*halo(d,10.);
      #if CALDERA_DETAIL
        float shear=n2(q*58.+f*1.77+vec2(.73*t,u));
        float curl=d+.064+.086*(f-.5)+.011*(shear-.5);
        float echo=ink(curl,.0035)+.25*halo(curl,38.);
        stripe+=echo*(.23+.46*shear);
        foam*=.6+.77*shear;
      #endif
      col=midX*(.89+foam)+lightX*stripe*1.8;
      alpha=(.19*foam+stripe*.95+.11*max(0.,-d))*smoothstep(.0,.45,r);
    }else if(s<2.5){
      float n=fb(q*8.+startX);
      float f=fb(q*29.+n);
      float v=sin(a*11.+3.7*n+f*1.38);
      float cut=halo(v,24.)+halo(sin(a*23.+6.2*f),64.)*.32;
      float rift=halo(d+.17*(f-.5),54.)+.43*halo(d+.08+n*.22,67.);
      col=darkX*.46+midX*1.49*(cut+rift)+lightX*1.4*cut;
      alpha=(.28*n+cut+rift)*(1.-smoothstep(.67,.99,r));
    }else{
      float w=fb(q*4.2-t*.31);
      float glint=exp(-r*r*5.);
      col=mix(midX,lightX,glint*.64);
      alpha=glint*(.62+.44*w);
    }
    }
    alpha*=1.-smoothstep(.9,1.,r);
  `)}function Qt(r){let i=Lo(r),h=r("Cores",5,42,`
    mv.xy+=unit*position.xy*aStart.w*1.44;
    uvX*=1.44;
    localX=vec3(modelViewMatrix[0].z,modelViewMatrix[1].z,modelViewMatrix[2].z)/max(.001,unit);
  `,`
    float r=length(q);
    if(r>1.44)discard;
    float z=sqrt(max(0.,1.-r*r));
    vec2 p=rot(.36*t+styleX.w)*q;
    float c=fb(p*3.+vec2(startX-t*.3,z*1.47+localX.x));
    float l=fb(10.*p+vec2(z*2.7,c*1.67)-t*.41);
    float d=r-1.+.11*(c-.5)*fluxX;
    float edge=halo(d,21.);
    float zone=1.-smoothstep(-.03,.026,d);
    float white=halo(d+.062*(l-.47),71.);
    #if CALDERA_DETAIL
      vec2 uv=rot(t*.18+1.47*z)*p;
      float mist=n2(uv*16.+vec2(c*3.1,l*2.7));
      float lace=d+.04*(l-.47)+.095*(mist-.28);
      white+=.57*ink(lace,.0047)+.42*halo(lace,39.);
      edge*=.73+.52*mist;
    #endif
    vec2 f=rot(z*3.1+2.*c-t*.7)*p;
    float g=fb(f*9.+vec2(1.6*l,t*.85));
    float threads=halo(g+.46*c-.68,32.);
    vec3 coat=midX*.89*edge+lightX*(.66*white+.63*threads*edge);
    if(s<.5){
      col=darkX*.4+midX*(.43+.64*c+.67*g*g)+lightX*(2.71*exp(-r*4.7)+.75*threads)*z;
    }else if(s<1.5){
      vec3 n=normalize(vec3(q,z)+vec3(l,c,g)*.26-.13);
      float diffuse=max(0.,dot(n,normalize(vec3(-.72,.42,.3))));
      float fissure=halo(l+.36*c-.67,98.)+.33*halo(c-.53,61.);
      col=vec3(.11,.097,.083)*(.18+.82*diffuse)*(.41+g)+darkX*.08;
      col+=((1.05+styleX.y)*midX+(.15+.54*styleX.y)*lightX)*fissure;
      coat*=.65;
    }else{
      float ripples=halo(sin(27.*r+12.*c+t),4.);
      col=darkX*.031+midX*(.17*ripples*edge);
      coat+=midX*.47*halo(d,6.);
    }
    alpha=zone+sat(edge*1.5+white)*(1.-smoothstep(1.,1.41,r));
    col+=coat;
    if(modeX<.5){
      float sky=dot(vec3(p,z),vec3(-.64,.72,.24));
      vec3 cel=mix(darkX*.29,midX,step(-.16,sky));
      cel=mix(cel,lightX,step(.66,sky));
      if(s>1.5)cel=mix(darkX*.18,midX*.47,step(.6,sky));
      col=mix(cel,vec3(.006,.007,.013),step(.931,r));
      col=mix(col,lightX,step(.994,r));
      alpha=1.-smoothstep(1.02,1.04,r);
    }else if(modeX<1.5){
      float angle=atan(p.y,p.x+.0001)+r*2.7;
      float brush=sin(angle*4.+c*4.+l*.87);
      float hull=r-1.+.084*(l-.59)+.08*brush;
      float light=.48+.68*dot(vec3(p,z),vec3(-.64,.51,.2))+.18*brush;
      col=mix(darkX*.47,midX,sat(light));
      if(s>1.5)col*=.24;
      col+=lightX*(.79*ink(hull,.032)+.47*ink(brush+.13,.103));
      col+=midX*.76*ink(hull+.11,.026);
      alpha=1.-smoothstep(-.01,.04,hull);
    }else if(modeX<2.5){
      float fine=fb(p*35.+c*2.+l*.81);
      float crag=fb(p*63.+vec2(l,c)+fine*.83);
      vec3 n=normalize(vec3(q,z)+vec3(fine,crag,c)*.32-.16);
      float daylight=sat(dot(n,normalize(vec3(-.68,.7,.34))));
      vec3 soot=mix(vec3(.016,.017,.021),darkX*.39+vec3(.137,.136,.128),daylight);
      vec3 stone=soot*(.12+1.23*crag+fine*.71);
      col=col*(s<.5?.71:.46)+stone*zone*(s>1.5?.15:1.);
      alpha=max(zone,alpha*.83);
    }
  `,{blend:!1}),m=r("Light crowns",10,144,`
    mv.xy+=unit*position.xy*aStart.w;
  `,`
    float r=length(q);
    float core=exp(-31.*r*r);
    float veil=exp(-r*3.6)*(1.-smoothstep(.75,1.,r));
    float streak=styleX.w*exp(-abs(q.y)*121.-abs(q.x)*4.7);
    col=mix(midX,lightX,sat(core+streak))*(.36+1.86*core+1.92*streak);
    alpha=.42*veil+.67*core+streak;
    #if CALDERA_DETAIL
      if(s<3.&&modeX>1.5){
        vec2 axis=q/max(.001,r);
        float corona=n2(axis*13.+startX);
        float glint=pow(corona,5.)*veil;
        col+=lightX*glint*.81;alpha+=.67*glint;
      }
    #endif
    if(s>3.){
      float a=fb(q*3.7+startX-vec2(.18*t,t*.76));
      float b=fb(q*8.+a*1.6-vec2(.24*t,.16*t));
      col=mix(vec3(.062,.065,.067),midX*.39,sat(a+b-.36));
      alpha=smoothstep(.27,.94,a+.44*b)*(1.-smoothstep(.16,1.04,r));
    }
    if(modeX<.5){
      float spikes=length(q)*.91+sqrt(abs(q.x*q.y))*3.6;
      alpha=step(spikes,.63);
      col=mix(lightX,midX,step(.42,spikes));
    }else if(modeX<1.5)alpha*=.76;
    else if(modeX<2.5&&s<3.)alpha*=.48;
  `,{noise:!0});return{glyphs:i,globe:h,flash:m}}function Po({random:r,peak:i,height:h},m,f,X,x){for(let g=0;g<m.length;g+=4)m[g]=r(),m[g+1]=r(),m[g+2]=r(),f[g]=r(),f[g+1]=r(),f[g+2]=r(),m[g+3]=r()*.98+.018,f[g+3]=r()**3,X[g]=X[g+1]=X[g+2]=1,x[g]=i,x[g+1]=h}function Yt(r,{quality:i,lod:h,cut:m,density:f,rain:X}){let x=r("Tory energii",7,172,`
    vec3 a=aStart.xyz,b=aFinish.xyz;
    vec3 c=.5*(a+b)+aHint.xyz;
    float f=uv.x,k=aParam.x;
    vec3 pos=mix(mix(a,c,f),mix(c,b,f),f);
    vec3 v=mat3(modelViewMatrix)*mix(c-a,b-c,f);
    vec2 side=normalize(vec2(-v.y,v.x)+vec2(.0001));
    float size=aStart.w;
    float pulse=max(0.,sin(f*3.14159265));
    float N=t*3.82+aParam.w;
    float amp=fluxX*size*pulse;
    float n=sin(f*13.+N)+.6*sin(f*24.-N*1.63)+.25*sin(f*41.+2.4*N);
    float curve=amp*n*(k<.5?.24:k>2.5?.54:0.);
    if(k>2.5&&k<3.5)curve+=amp*1.32*sin(f*9.+N);
    if(k>3.5)curve=0.;
    mv=modelViewMatrix*vec4(pos,1.);
    mv.xy+=unit*side*(size*position.y+curve);
    uvX.x=f;
    localX=vec3(length(b-a),size,aHint.w);
  `,`
    float f=q.x,d=abs(q.y),phi=styleX.w;
    float weight=styleX.y;
    float cap=smoothstep(.0,.06,f)*(1.-smoothstep(.93,1.,f));
    if(s<.5){
      float g=fb(vec2(f*5.-3.2*t,d*3.7)+phi);
      float y=q.y+.33*(g-.5)*fluxX;
      float w=fb(vec2(9.*f-t*6.,q.y*11.)+g*1.7);
      float plume=halo(y,4.2)*pow(g+.36,3.);
      float stripe=halo(y,22.);
      float tendril=halo(y-.31*sin(f*16.-t*4.+g*2.7),39.);
      float cloud=.29*halo(d,2.13)*w*w;
      if(modeX>1.5&&modeX<2.5){
        tendril*=.18;
        stripe*=.61;
        plume=halo(y,2.46)*pow(w+.31,3.);
      }
      float core=stripe+.69*tendril+cloud;
      #if CALDERA_DETAIL
        if(modeX>1.5){
          float fiber=n2(vec2(f*23.-t*5.,q.y*17.+phi)+w);
          float edge=y+.53*(g-.48)-.22*sin(f*15.+phi-t*3.2);
          float twist=ink(edge,.016)*(.38+.78*fiber);
          float filigree=halo(edge+.085*(fiber-.5),31.);
          plume*=.72+.57*fiber;
          core+=.33*twist+.34*filigree;
        }
      #endif
      if(modeX<1.5){
        float panel=.18+.085*sin(f*12.-t*9.+phi)+.045*sin(f*37.+t*9.);
        cloud=ink(y+.25*sin(12.*f+t*4.),.023);
        core=ink(y,panel)+.6*cloud;plume=ink(y,panel+.11);
      }
      alpha=cap*(core+.72*plume+.08*cloud);
      col=midX*(.69+plume)+lightX*core*2.33;
    }else if(s<2.5){
      bool blade=s>1.5;
      float boundary=blade?mix(.09,.194,smoothstep(.74,.77,f)):.94;
      boundary*=smoothstep(.0,blade?.118:.57,f);
      if(blade){
        boundary+=.71*max(0.,1.-abs(f-.795)*27.);
        boundary-=.126*smoothstep(.814,.86,f);
        boundary+=.097*max(0.,1.-abs(f-.966)*29.);
      }else{
        boundary*=1.-.33*f;
        boundary*=1.-smoothstep(.94,1.,f);
      }
      if(modeX<.5)boundary*=1.+.16*step(.6,f);
      float grad=fb(vec2(f*5.7,q.y*2.7)+phi);
      float ridge=blade?.0:.26*sin(phi)*boundary;
      float outline=ink(d-boundary,.018);
      float bevel=1.-smoothstep(-.012,.012+min(.18,fwidth(q.y)),q.y-ridge);
      float sharp=halo(q.y-ridge,22.);
      float split=halo(grad-.47,39.);
      float light=bevel*.34+.21*sharp+.37*split;
      col=mix(darkX*.92,midX*1.14,light)+lightX*(.83*outline+.38*sharp+.67*pow(grad,7.));
      if(blade)col+=midX*.35+lightX*.26*bevel;
      #if CALDERA_DETAIL
        if(modeX>1.5){
          float grain=n2(vec2(f*(blade?18.:38.),q.y*(blade?47.:21.))+phi);
          float spark=halo(grad-.62+grain*.14,35.);
          col*=.81+.34*grain;
          col+=lightX*(blade?sharp*.5:.19*spark);
        }
      #endif
      if(modeX<.5)col=mix(midX*.29,lightX,step(d,boundary*.46));
      float aa=clamp(.56*fwidth(d-boundary),.014,.18);
      alpha=1.-smoothstep(boundary-aa,boundary+aa,d);
    }else if(s<3.5){
      float filament=halo(q.y,8.82);
      #if CALDERA_DETAIL
        float fork=.28*sin(23.*f+phi+t*2.)*sin(f*3.14159);
        filament+=.38*ink(q.y+fork,.023)*n2(vec2(f*22.-t*3.,phi));
      #endif
      col=midX*1.1+lightX*filament*3.86;
      alpha=(filament*1.7+.23*halo(d,3.8))*cap;
    }else{
      float w=pow(max(0.,sin(3.141593*f)),.58);
      float g=fb(vec2(f*3.-t*2.,q.y*6.)+phi);
      float edge=modeX<1.5?.036:.27;
      float v=.29+.43*g;
      float crest=halo(q.y-v*w,21.);
      col=midX*(.68+g)+lightX*(.66*crest+1.65*halo(d,6.));
      alpha=cap*(1.-smoothstep(w*v-edge,w*v+edge,d))*(.36+g);
    }
    if(modeX<.5&&(s<.5||s>2.5)){
      float shape=sin(f*3.141593)*.52+step(.71,f)*.24;
      float radius=abs(q.y-.16*sign(sin(21.*f+phi)));
      vec3 cel=mix(lightX,midX,step(shape*.47,radius));
      col=mix(cel,vec3(.014,.007,.023),step(shape,radius));
      alpha=1.-smoothstep(shape+.103,shape+.12,radius);
    }
    alpha*=1.-smoothstep(.81,1.,d);
  `,{parts:(i===2?[74,54,34,21]:[48,38,27,17])[h],blend:!m}),g=Math.max(78,Math.floor(f*(m?180:i===2?1670:i===1?830:440)));return r("Shard rain",11,g,`
    float age=phaseX,peak=aHint.x;
    float delay=aStart.w*.092;
    float a=aStart.x*6.2831853;
    float speed=aStart.y;
    float vertical=aStart.z;
    float fall=max(.0,age-peak-delay);
    float flight=sat(fall/(.213+.19*speed));
    float gather=1.-smoothstep(.0,peak+.04,age+delay*.35);
    float arc=a+gather*(1.9+3.1*speed)+flight*.46;
    float spread=(1.-exp(-4.3*flight))*(.69+4.21*speed);
    float radius=gather*(1.23+4.2*speed)+spread;
    radius+=aFinish.w*(1.-flight)*(.83+1.1*(1.-gather));
    float h=aHint.y*(1.-flight)*(1.-gather)+gather*(.23+vertical*5.8)+flight*(1.-flight)*(1.+16.*vertical*vertical);
    h+=(1.-flight)*(1.-gather)*(vertical-.18)*aFinish.w*3.;
    if(affinityX==3.)h+=.88*sin(arc*2.1)*flight;
    if(affinityX==8.)arc+=.84*sin(4.*age)*flight;
    if(affinityX==10.)h+=2.2*flight;
    vec3 p=vec3(cos(arc)*radius,max(.045,h),sin(arc)*radius*.68);
    vec3 d=vec3(cos(arc),(.5-flight)*vertical*3.4,sin(arc));
    if(flight<.0001)d=vec3(-sin(arc)*radius-cos(arc),.41-vertical,cos(arc)*radius-sin(arc));
    p.xz+=windX*.055*(gather+flight);
    mv=modelViewMatrix*vec4(p,1.);
    vec2 x=normalize((mat3(modelViewMatrix)*d).xy+.0001);
    float scale=.0035+.009*aFinish.y*aFinish.y;
    float trail=(.48+gather*1.7+(1.-flight)*4.2);
    if(modeX<.5){scale*=4.68;trail*=.87;}
    if(modeX>.5&&modeX<1.5)trail*=2.6;
    if(modeX>1.5&&modeX<2.5)trail*=.55;
    mv.xy+=scale*unit*(x*position.x*trail+vec2(-x.y,x.x)*position.y);
    styleX.z=(1.-smoothstep(.22,1.,flight))*(.38+.66*aFinish.z)*(.72+.28*sin(t*9.1+a*59.));
    localX=vec3(aFinish.xyz);
  `,`
    float r=dot(q,q);
    float core=modeX<.5?step(abs(q.x)+abs(q.y),.8):exp(-4.*r);
    col=mix(midX,lightX,localX.y)*(.74+1.65*core);
    alpha=core;
  `,{noise:!1,initialize:Po.bind(null,X)}),{beams:x}}function to(r,i,h,{fine:m,quality:f,lod:X,cut:x,density:g,rain:y}){let k=`
    #define CALDERA_DETAIL ${m?1:0}
    uniform vec3 darkX,midX,lightX;
    uniform vec2 windX;
    uniform float clockX,phaseX,startX,vitalX,fluxX,modeX,affinityX;
    const float tau=6.28318530718;
    varying vec2 uvX;
    varying vec4 styleX;
    varying vec3 localX;
  `,d=`
    uniform sampler2D noiseX;
    float n2(vec2 p){
      vec2 f=fract(p);
      return texture2D(noiseX,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
    }
    float fb(vec2 p){
      mat2 m=mat2(1.71,1.27,-1.27,1.71);
      float v=n2(p);p=m*p+.84;
      #if CALDERA_DETAIL
        v=.56*v+.27*n2(p);p=m*p+.74;
        return v+.17*n2(p);
      #else
        return .67*v+.33*n2(p);
      #endif
    }
    float halo(float d,float v){return exp(-abs(d)*v);}
    float ink(float d,float w){
      float a=clamp(.65*fwidth(d),.00065,.036);
      return 1.-smoothstep(w-a,w+a,abs(d));
    }
  `,u=[];function s(o,e,n,t,a,{blend:p=!0,parts:v=1,extra:A="",noise:D=!0,initialize:S}={}){let L=Gt(new $t(2,2,v,1)),J=["aStart","aFinish","aParam","aHint"].map(C=>{let I=new Ut(new Float32Array(n*4),4);return I.setUsage(Bt),L.setAttribute(C,I),I});L.instanceCount=0;let G=Ot({uniforms:i,transparent:!0,side:Vt,depthWrite:!1,forceSinglePass:!0,blending:p?_t:Rt,chunks:["sat","rot"],vertex:k+`
        attribute vec4 aStart,aFinish,aParam,aHint;
        ${A}
        void main(){
          styleX=aParam;
          uvX=position.xy;localX=vec3(0.);
          float t=clockX;
          vec4 mv=modelViewMatrix*vec4(aStart.xyz,1.);
          float unit=length(modelViewMatrix[0].xyz);
          ${t}
          gl_Position=projectionMatrix*mv;
        }`,fragment:k+(D?d:"")+`
        void main(){
          vec2 q=uvX;
          float t=clockX,s=styleX.x;
          vec3 col=midX;
          float alpha=1.;
          ${a}
          alpha*=styleX.z*vitalX;
          if(alpha<.0014)discard;
          if(modeX<.5){
            alpha=floor(alpha*5.+.68)*.2;
            col=floor(min(col,vec3(1.25))*5.+.32)/5.;
          }else if(modeX<1.5)col=min(col*1.12,vec3(1.46));
          gl_FragColor=vec4(clamp(col,vec3(0.),vec3(8.)),sat(alpha));
        }`}),B=new Nt(L,G);B.name="VFX · "+o,B.frustumCulled=!1,B.renderOrder=e,r.add(B);let[H,F,N,ot]=J.map(C=>C.array),K={n:0,finish(){if(B.visible=this.n>0,L.instanceCount=this.n,!!this.n)for(let C of J)C.clearUpdateRanges(),C.addUpdateRange(0,this.n*4),C.needsUpdate=!0},write(C,I,W,ct,Z,ht,mt=0,bt=0,rt=h,ut=0){if(W<.001||ht<.002||this.n>=n)return;let E=4*this.n++;H[E]=C[0],H[E+1]=C[1],H[E+2]=C[2],H[E+3]=W,F[E]=I[0],F[E+1]=I[1],F[E+2]=I[2],F[E+3]=bt,N[E]=ct,N[E+1]=Z,N[E+2]=ht,N[E+3]=mt,ot[E]=rt[0],ot[E+1]=rt[1],ot[E+2]=rt[2],ot[E+3]=ut}};return S?(S(H,F,N,ot),K.n=n,K.finish()):u.push(K),K}let c=Qt(s),l=Yt(s,{quality:f,lod:X,cut:x,density:g,rain:y});return{pools:u,...c,...l}}var{sin:V,cos:_,max:Fo,floor:Io,PI:wt}=Math,yt=2*wt;function oo({flavor:r,ease:i,out:h,pulse:m,mix:f,shards:X,flare:x,rays:g,shock:y,impact:k,burst:d,bodies:u}){return(s,c,l,o)=>{u.moons(s,c,o);let e=[0,2.6,0],n=s-o;if(x(e,2.67,m(s,o,.024)*1.5,1),n>0)for(let t=0;t<20;t++){let a=t*2.4,p=X[t],v=h(n/.23)*(.55+3.26*p[0]),A=[(p[1]-.5)*v*.74,2.6+_(a)*v,V(a)*v];g(f(e,A,.58),A,.027+.11*p[2],1-i(n/.18),r===2?3:1,a)}d(e,(s-o)/.39,1.36,37),k(e,(s-o)/.43,1.6),y(e,(s-o)/.29,4.6,.41,[.18,.71,.67])}}function eo({out:r,origin:i,polar:h,mix:m,dir:f,flare:X,rays:x,glyph:g,impact:y,burst:k}){return(d,u,s,c)=>{for(let e=0;e<5;e++){let n=s(e*.046,.76-e*.041),t=5.81-e*.83,a=(3.91-e*.49)*r((d-e*.046)*4.6);g([0,t,0],[.1*V(u+e),1,.13],a,n,f*u*(e%2?.6:-.6)),e>0&&x([0,t,0],[0,t+.89,0],.37,n);for(let p=0;p<3;p++){let v=u*.6+p*yt/3+e*.42;X(h(v,a*.833,t),.74,n,.38)}}let l=[0,5.87,0],o=r((d-.27)/.27);x(l,m(l,i,o),1.17,s(.27,.83),0,u),X([0,5.72,0],2.42,s(.13,.74),.66),y(i,(d-c)/.46,1.68),k(i,(d-c)/.41,1.2)}}function ao({flavor:r,ease:i,fine:h,origin:m,shift:f,mix:X,shards:x,flow:g,dir:y,rays:k,impact:d,burst:u,bodies:s}){return(c,l,o,e)=>{s.begin(l,c);let n=Io(g*21);for(let v=0;v<n;v++){let A=x[v],D=(c-.39*A[0]-.01)/.279;if(D<0)continue;let S=[(A[1]-.5)*8.71,.075,(A[2]-.5)*5.7],L=.115+.256*A[3];if(D<1){let J=s.fall(v,D,A,S,y);s.stone(J,L,l,v);let G=s.fall(v,Fo(0,D-.34),A,S,y);k(J,G,L*(r===6?1.39:1.06),.79,r===2?3:0,v,[.26*V(v),.18*_(l+v),.29]),h&&k(J,f(G,.38*V(v),-.29,.25*_(v)),L*.27,.55,0,v+3)}d(S,(D-1)*1.6,L*1.88)}let t=i((c-.35)/.32),a=[-2.67*y,6.55,-.86],p=X(a,m,t);s.stone(p,.93*o(.32,.71),l,11),k(a,p,.53,o(.35,.69),0,2,[.24,.59,-.57]),d(m,(c-e)/.33,1.87),u(m,(c-e)/.32,1.23)}}function so({sat:r,ease:i,origin:h,polar:m,shift:f,dir:X,flare:x,rays:g,impact:y,burst:k}){return(d,u,s,c)=>{for(let o=0;o<15;o++){let e=yt*o/15,n=.27+o*.014,t=(1-r((d-n)/.124)**2)*(3.66+.48*_(3*e)),a=m(e+.85*X*(1-i(d/.4)),2.81,.048,.73),p=f(a,0,t,0);g(p,f(p,.43*_(e),1.87,.43*V(e)),.63,s(.009*o,.83),2,e),x(p,.65,s(.036,.63),.14),y(a,(d-n-.124)/.23,.56)}let l=[0,4.35*(1-r((d-.46)/.18)**2),0];g(l,f(l,0,4.35,0),1.32,s(.36,.86),2),g(l,[0,6.17,0],.59,s(.38,.69)),y(h,(d-c)/.36,1.64),k(h,(d-c)/.31)}}function lo({ease:r,pulse:i,front:h,shift:m,shards:f,dir:X,sphere:x,flare:g,rays:y,disc:k,shock:d,burst:u}){return(s,c,l,o)=>{let e=[0,2.8,0],n=l(0,.68),t=(.32+1.24*r(s/.39))*(1-r((s-.52)/.13));x(e,t,1,2);for(let a=0;a<4;a++)k(e,[.18,.88,.27+a*.09],t*(1.64+a*.41),n*.72,1,c*.87+a);for(let a=0;a<26;a++){let p=f[a],v=c*X*(.36+p[1]*.83)+a*2.399,A=1-r((s-.15*p[3])/(.64-.15*p[3])),D=(2.51+2.48*p[1])*A,S=m(e,D*_(v),A*(p[2]-.5)*4,D*.51*V(v));y(S,m(S,.44*V(v),.69*A,.41*_(v)),.217*A,n,1,v),a%3===0&&y(S,e,.21,n,4,v,[V(v),1.26*p[2],_(v)])}g(e,3.54,i(s,.65,.061)*1.83,.77),u(e,(s-o)/.35,1.13,32),d(e,(s-o)/.28,5.3,1.19,h)}}function no({ease:r,front:i,shift:h,shards:m,dir:f,sphere:X,flare:x,rays:g,glyph:y,shock:k,burst:d}){return(u,s,c,l)=>{let o=[0,3.21,0],e=c(0,.82);X(o,1.57,e,0),X([3.62*f*(1-r(u/.54)),3.21,.26],1.61,e,2),y(o,i,2.78,e,s*.26);for(let n=0;n<24;n++){let t=s*.22+n*yt/24,a=c(.015*n,.79);g(h(o,1.63*_(t),1.63*V(t),0),h(o,(1.8+m[n][1])*_(t),(1.8+m[n][1])*V(t),.02),.096,a,4,n)}g([-5.22,3.21,.1],[5.22,3.21,.1],.38,c(.49,.81),0,1.2),x(o,2.97,c(.46,.79),1.25),d(o,(u-l)/.4,1.32),k(o,(u-l)/.43,5.42,1.24)}}function io({out:r,up:i,origin:h,mix:m,dir:f,sphere:X,flare:x,rays:g,glyph:y,impact:k,burst:d}){return(u,s,c,l)=>{for(let e=0;e<7;e++){let n=e*wt/6,t=[4.26*_(n),1.31+3.68*V(n),-.8],a=[-.4*_(n),-.33*V(n),1],p=c(.036*e,.79-e*.018);y(t,a,1.16,p,s*f*(e%2?1:-1)),X(t,.31*p,1,0),x(t,1.23,p);let v=.29+.04*e;g(t,m(t,h,r((u-v)/.092)),.38,c(v,.765),0,e)}let o=c(.27,.75);y(h,i,3.7,o,s*.7),x(h,2.54,o,.66),d(h,(u-l)/.39,1.37),k(h,(u-l)/.38,1.51)}}function co({ease:r,up:i,front:h,origin:m,sphere:f,flare:X,rays:x,glyph:g,shock:y,burst:k}){return(d,u,s,c)=>{let l=r(d/c),o=s(0,.73),e=.29+4.06*l,n=[0,e,0];for(let t of[-1,1]){let a=m;for(let p=1;p<=16;p++){let v=p/16,A=u*2.8+v*yt*1.67,D=V(wt*v)*t*(2.15-.67*l),S=[_(A)*D,e*v,V(A)*D];x(a,S,.31,o,4,p),p%3===0&&X(S,.81,o*.66),a=S}}f(n,.38+.71*l,o,0),g(n,i,1.42+l,o,u),y(n,(d-c)/.29,4.1,1,h),k(n,(d-c)/.3,1.24)}}var{sin:O,cos:it,min:Vo,PI:tt}=Math,dt=2*tt;function ro({ease:r,out:i,up:h,origin:m,polar:f,shards:X,rays:x,glyph:g,impact:y,burst:k}){return(d,u,s,c)=>{for(let o=0;o<23;o++){let e=o*dt/23,n=f(e,3.75,.026,.55),t=.21*X[o][0],a=i((d-t)/.25),p=r((d-.36)/.27),v=.38+2.63*a+X[o][1],A=f(e,4.43-3.97*p,v*a,.57);x(A,n,.39+.26*X[o][2],s(t,.83),1,e),y(n,(d-t)/.33,.41)}let l=4.94*i((d-.22)/.42);x([0,l,0],m,1.24,s(.16,.88),1,u*.21),g([0,l*.74,0],h,2.86,s(.29,.83),u*.24),k([0,3.73,0],(d-c)/.36,1.16),y(m,(d-c)/.37,1.66)}}function fo({ease:r,out:i,up:h,front:m,origin:f,polar:X,sphere:x,flare:g,rays:y,glyph:k,shock:d,burst:u}){return(s,c,l,o)=>{let e=r((s-.23)/.42);for(let t=0;t<12;t++){let a=t*dt/12,p=X(a,3.41,.03,.69),v=X(a,3.41*(1-e),i((s-.018*t)*4)*(5.17-2.24*e),.69);y(p,v,.26,l(.018*t,.84),0,a,[e*2.21*it(a),e*2.11,e*2.21*O(a)]),g(v,1.07,l(.015*t,.74),.19),t%3===0&&k(p,h,1.26,l(.05,.81),c*.43)}k(f,h,4.11,l(0,.83),c*.38);let n=[0,2.91,0];x(n,e*.87,l(.44,.8),2),u(n,(s-o)/.35,1.09),d(n,(s-o)/.32,4.64,.97,m)}}function ho({out:r,up:i,origin:h,shift:m,dir:f,sphere:X,rays:x,glyph:g,impact:y,burst:k}){return(d,u,s,c)=>{for(let l=0;l<9;l++){let o=l*dt/9,e=[(l-4)*1.06,.042,1.32*O(o*2)],n=l*.037,t=.199+l*.04;g(e,i,1.25,s(n,t+.18),u*f+o);let a=m(e,.18*it(o),.13+3.4*r((d-t)/.11),.18*O(o));x(e,a,.37,s(t,t+.19),0,o),x(a,[0,1.17,0],.12,s(.424+l*.018,.67),3,l),y(e,(d-t)/.211,.53)}X([0,1.17,0],.68,s(.44,.68),0),y(h,(d-c)/.34,1.49),k([0,1.17,0],(d-c)/.31)}}function mo({sat:r,ease:i,origin:h,shift:m,mix:f,dir:X,sphere:x,rays:g,glyph:y,impact:k,burst:d}){return(u,s,c,l)=>{let o=i((u-.42)/.24),e=c(0,.72),n=[0,2.71,0];for(let a of[-1,1]){let p=m(n,0,a*2.45*it(o*tt),O(o*tt)*a*2.45),v=[0,it(o*tt),O(o*tt)];y(p,v,3.4,e,s*a);for(let A=0;A<12;A++){let D=A*dt/12+X*s*.61,S=m(p,2.58*it(D),-2.58*O(D)*v[2],2.58*O(D)*v[1]);g(S,n,.135,e,4,D);let L=f(S,n,.52+.42*O(u*6+D));g(L,m(L,.14,.38,0),.14,e,1,D)}}let t=m(n,0,-2.62*r((u-.53)/.15)**2,0);x(t,.71,c(0,.73),1,u),k(h,(u-l)/.32,1.69),d(h,(u-l)/.31)}}function uo({ease:r,up:i,sphere:h,flare:m,rays:f,disc:X,glyph:x,impact:g,burst:y}){return(k,d,u,s)=>{let c=r(k/.74),l=u(0,.81),o=[-3.63+7.26*c,5.47,-.74],e=[-4.3+8.56*c,.04,1.48*O(c*tt*5)];x(o,[0,.82,.59],1.44,l,-d),h(o,.47,l,1,1.71),f(o,e,.54,l),x(e,i,1.56,l,d),m(e,1.83,l,.39);for(let t=0;t<13;t++){let a=t/12,p=[-4.3+8.56*a,.05,1.48*O(a*tt*5)];g(p,(c-a)/.28,.58),a<c&&X(p,i,.84,u(0,.84),2,d*.06)}let n=[4.21,.06,0];g(n,(k-s)/.3,1.51),y(n,(k-s)/.28,1.09)}}function po({ease:r,up:i,origin:h,polar:m,dir:f,sphere:X,flare:x,rays:g,glyph:y,impact:k,burst:d}){return(u,s,c,l)=>{let o=r(u/l),e=c(0,.72);for(let n=0;n<3;n++){let t;for(let a=0;a<=17;a++){let p=a/17,v=f*(s*1.26-2.81*p)+n*dt/3,A=(1.34+2.66*O(tt*o))*(1-r((o-.67)*3.1-p*.61)),D=m(v,A,.14+(1-o)*3.73+1.02*(1+it(2*v))*p,.72);t&&g(t,D,.38*(1-p)+.061,e,4,a),a===0&&(X(D,.34,e,0),x(D,1.14,e)),t=D}}y(h,i,3.46,c(.19,.74),s*.71),k(h,(u-l)/.32,1.58),d(h,(u-l)/.33,1.41)}}function vo({sat:r,ease:i,up:h,origin:m,polar:f,shift:X,shards:x,dir:g,sphere:y,rays:k,glyph:d,shock:u,impact:s,burst:c}){return(l,o,e,n)=>{let t=i(l/.42);for(let a=0;a<21;a++){let p=a*2.39996,v=x[a],A=.18+t*(.69+v[0]*2.46)+3.79*r((l-.48-v[1]*.093)/.23)**2,D=e(v[1]*.12,.73+v[2]*.031),S=f(p+g*.42*o*(1-t),1.02+2.89*v[2],A,.67);y(S,.17+v[3]*.27,D,1,t),k(S,X(S,0,-Vo(A-.03,1.84),0),.14,D,0,a),a%4===0&&s([S[0],.03,S[2]],(l-v[1]*.14)/.28,.51)}d(m,h,4.46,e(.01,.84),-o*.3),k(m,[0,6.1,0],1.17,e(.43,.88),0),c([0,3.47,0],(l-n)/.33,1.46),u(m,(l-n)/.35,4.67)}}var{sin:lt,cos:nt,floor:Ro,PI:go}=Math,At=2*go;function Xo({sat:r,front:i,origin:h,shift:m,flare:f,rays:X,glyph:x,shock:g,impact:y,burst:k}){return(d,u,s,c)=>{let o=[0,.03+3.54*(1-r((d-.31)/.24)**3),0],e=m(o,0,5.87,0);x([0,4.41,-.09],i,2.79,s(0,.78),u*.23),X(o,e,2.48,s(0,.81),2),X(m(o,0,.4,0),e,.23,s(0,.85),0),f(o,1.93,s(.13,.68),.72),y(h,(d-c)/.45,1.55),X([-4.72,.23,0],[4.72,.23,0],.54,s(.57,.74)),k([0,1.98,0],(d-.71)/.29,1.36,34),g(h,(d-.71)/.29,5.19)}}function xo({ease:r,front:i,origin:h,shift:m,sphere:f,flare:X,rays:x,glyph:g,impact:y,burst:k}){return(d,u,s,c)=>{let l=s(.03,.71),o=[0,2.44,0],e=1-r((d-.47)/.16),n=[];for(let t=0;t<11;t++){let a=t*At/11+u*.23,p=m(o,4.32*nt(a)*e,2.27*lt(a)*e,1.28*nt(3*a)*e);n.push(p),X(p,1.43,s(t*.02,.68),.74),f(p,.148,s(t*.02,.67),0)}for(let t=0;t<11;t++)x(n[t],n[(t+4)%11],.088,s(.072+t*.021,.69),0,t),t%2===0&&x(n[t],o,.113,s(.28,.69),3,t);g(o,i,2.16,l,u),x(o,h,.99,s(.56,.78)),k(o,(d-c)/.36,1.31),y(h,(d-c)/.37,1.37)}}function yo({out:r,up:i,origin:h,shift:m,shards:f,flare:X,rays:x,disc:g,impact:y,burst:k}){return(d,u,s,c)=>{for(let l=0;l<18;l++){let o=Ro(l*.5),e=l%2?1:-1,n=o*.041,a=[e*(.84+2.87*lt(o*.36)),.049,2.32-o*.58],p=s(n,n+.43),v=(1.79+f[o][1]*2.53)*r((d-n)*7.4),A=m(a,e*.44,v,0);g(a,i,1.58,p,2,u*.07),x(a,A,.39,p,0,o),X(A,.84,p),y(a,(d-n)/.33,.46)}x(h,[0,6.2,0],1.73,s(.43,.79)),k(h,(d-c)/.34,1.57,42),y(h,(d-c)/.34,1.81)}}function bo({ease:r,out:i,pulse:h,shift:m,shards:f,sphere:X,flare:x,rays:g,disc:y,shock:k,burst:d}){return(u,s,c,l)=>{let o=[0,2.91,0],n=(.63+1.27*r(u/.39))*(1-r((u-.39)/.17))*(.91+.09*lt(s*9.6));X(o,n,1,0);for(let t=0;t<3;t++){let a=t*At/3+s*.42;y(o,[nt(a),.61,lt(a)],1.26*n,c(0,.59),1,s*t)}x(o,3.48,h(u,l,.078)*1.36,.87);for(let t=0;t<25;t++){let a=At*t/25,p=i((u-l)/.34),v=4.72*p,A=m(o,nt(a)*v,lt(a)*v*.69,f[t][1]*p*2.4);g(o,A,.11+f[t][3]*.21,c(l,.89),4,t,[lt(a)*.41,nt(a)*.31,0])}d(o,(u-l)/.44,1.35,34);for(let t=0;t<3;t++)k(o,(u-l-t*.051)/.33,4.22+t*.48,1.14,[.36*t,.19*t,1])}}function ko({sat:r,up:i,front:h,origin:m,shift:f,mix:X,sphere:x,flare:g,rays:y,glyph:k,impact:d,burst:u}){return(s,c,l,o)=>{let e=[0,3.51,-.66],n=l(0,.73);x(e,1.54,n,2),k(e,h,2.66,n,c*.28);for(let a=0;a<9;a++){let p=a*go/8,v=[4.34*nt(p),1.16+4.48*lt(p),-1.11],A=l(a*.023,.66+a*.012);k(v,h,.89,A,-c+a);let D=[v[0]*.78,.036,.13],S=X(v,D,r((s-.19-a*.028)/.18)**2);y(S,f(S,.4*nt(p),2.11,0),.56,A,2),y(v,S,.19,A),d(D,(s-.37-a*.028)/.26,.5)}let t=[0,1.3,.03];for(let a of[-1,1])y([a*4.85,5.63,.02],t,1.01,l(.49,.78),0,a);g(t,3.1,l(.54,.77),.79),k(m,i,4.02,l(.21,.88),-c*.43),u(t,(s-o)/.33,1.4,42),d(m,(s-o)/.32,1.78)}}var _o=[oo,eo,ao,so,lo,no,io,co,ro,fo,ho,mo,uo,po,vo,Xo,xo,yo,bo,ko],Bo=[-1,1].map(r=>Array.from({length:52},(i,h)=>{let m=h*2.39996+r*.06;return[Math.cos(m),Math.sin(m)]})),qo=Array.from({length:13},(r,i)=>{let h=2*Math.PI*i/13;return{angle:h,x:Math.cos(h),z:Math.sin(h)}});function ie(r,i){let h=i.variant??i.id-1501,m=Math.floor(h/12),f=h%12,{sin:X,cos:x,exp:g,max:y,min:k,floor:d,PI:u}=Math,s=2*u,c=q=>y(0,k(1,q)),l=q=>c(q)**2*(3-2*c(q)),o=q=>1-(1-c(q))**3,e=(q,b,M)=>g(-((q-b)**2)/(M*M)),n=i.style==="cinematic",t=i.style==="toon",a=i.quality==="eco"?0:n?2:1,p=y(0,k(3,i.lod|0)),v=a>0&&p<2,A=(i.seed??i.id)>>>0,{noise:D,random:S}=Zt(A^2904274034),L=[0,1,0],J=[0,0,1],G=[0,.036,0],B=[0,0,0],{point:H,shift:F,mix:N,reset:ot}=Kt(),K=(q,b,M,j=1)=>H(b*x(q),M,b*X(q)*j),C=q=>({value:q}),I={clockX:C(0),phaseX:C(0),windX:C(new Ht),startX:C(S()*9.7),vitalX:C(1),darkX:C(new xt(i.colors[0])),midX:C(new xt(i.colors[1])),lightX:C(new xt(i.colors[2])),noiseX:C(D),fluxX:C(i.turbulence??1),modeX:C(t?0:n?3:i.style==="natural"?2:1),affinityX:C(f)},{peak:W,height:ct,shards:Z,bend:ht}=It(i,S),{pools:mt,glyphs:bt,globe:rt,flash:ut,beams:E}=to(r,I,B,{fine:v,quality:a,lod:p,cut:t,density:i.density??1,rain:{random:S,peak:W,height:ct}}),kt=t,qt=i.style==="stylized",ft=i.style==="natural",zo=ft?.73:kt?.93:1,Mt=(a===2?1:.8)*(.66+.34*k(1.7,i.density??1)),Tt=f%2?1:-1,wo=Bo[f%2?1:0],Ao=kt?1.32:qt?1.13:ft?.81:1,Dt=(q,b,M=1,j=0,w=1,z=0)=>rt.write(q,B,b,j,w,M,z),pt=(q,b,M=1,j=.17)=>ut.write(q,B,b,0,0,M,j),Q=(q,b,M,j=1,w=0,z=0,T=B)=>E.write(q,b,M*Ao,w,1,j,z,0,T),et=(q,b,M,j=1,w=0,z=0)=>bt.write(q,b,M,w,0,j,z),St=(q,b,M,j,w)=>et(q,b,M,j*(ft?.38:1),ft?1:0,w),jt=(q,b=1,M=G)=>et(M,L,q,b,3),vt=(q,b,M=3.9,j=1,w=L)=>{b<=0||b>=1||et(q,w,M*o(b),j*(1-b)*1.23,1,.65*b)};function Mo(q,b,M=1,j=1){if(b<0||b>1)return;let w=j*(1-b);pt(q,M*(.59+2.42*o(b*4)),w*(.48+Ct(b)*1.27),.37);let z=H(q[0],.047,q[2]);jt(M*3,w*.75,z),vt(z,b*1.1,M*2.8,w),M>.71&&(et(z,L,M*2.6*o(b*6),w*.93,2,0),vt(z,b*1.27-.23,3.7*M,w*.73))}let Ct=q=>g(-6*q);function To(q,b,M=1,j=26){if(b<=0||b>=1)return;let w=y(6,d(j*Mt));for(let z=0;z<w;z++){let T=Z[z%48],R=wo[z],P=c(b-T[1]*.047),$=(1-g(-P*5.4))*M*(1.3+T[0]*2.91),at=R[1]*$*(.47+.46*T[3]),Y=F(q,R[0]*$,at+3.9*P*(1-P)*T[2],$*.77*(T[1]*2-1));Y[1]=y(.073,Y[1]);let st=N(q,Y,.28+.66*o(P*1.23));Q(st,Y,(.043+T[2]*.147)*M,(1-P)**2*(.64+.62*T[0]),qt?4:f===2?3:0,z*3.8),T[2]>.77&&pt(Y,.17+.28*T[1],1-P,.1)}}function Do(q,b,M){if(b<=0||b>=1)return;let j=(1-b)**1.37;if(f===3||f===6)for(let w=0;w<4;w++)vt(f===3?q:G,b*1.4-w*.092,4.14+w*.31,.78,f===3?[x(w),.25+w*.09,X(w)]:L);else if(f===5){let w=X(u*b)*1.4;Dt(F(G,0,1.29,0),w,j,2),et(q,J,3.2*(1-b),j,1,M)}else if(f===8)for(let w=0;w<3;w++)St(F(q,0,w*.57,0),[.13*x(M),1,.21*X(M)],2+b*1.6,j,M*Tt+w*.7);else if(f===7)et(G,L,5*o(b*6),j*1.36,2,1.58);else for(let w=0;w<qo.length;w++){let z=Z[w],{angle:T,x:R,z:P}=qo[w],$=1.6+1.66*z[0],at=H($*R,.07,$*P*.63),Y=(.51+1.9*z[1])*X(u*c((b-z[2]*.14)*1.17)),st=F(at,R*Y*.28,Y,P*Y*.28);if(f===1)Q(st,at,.094+z[3]*.28,j,1,T);else if(f===2)Q(q,st,.069,j,3,T,[.21,.97,0]);else if(f===9||f===4)Q(F(at,0,3.2*Ct(b),0),F(st,0,.78,0),.38,j,f===9?2:0,T);else if(f===10)Q(at,st,.164,j,4,T,H(X(M+T)*.81,.47,R));else{let zt=N(q,st,c(b*3));Q(N(at,zt,.44),zt,.093,j,4,T,H(.21*P,.73,.14)),f===0&&pt(zt,.47,j*.56)}}}let So=m===0||m===2?Wt(r,i,f):null,jo=_o[m]({flavor:f,ease:l,out:o,pulse:e,mix:N,shards:Z,flare:pt,rays:Q,shock:vt,impact:Mo,burst:To,bodies:So,origin:G,polar:K,dir:Tt,glyph:St,fine:v,shift:F,flow:Mt,sat:c,front:J,sphere:Dt,disc:et,up:L}),gt=[0,ct,0],Co=Jt(r,i,[{point:gt,at:W,power:1,ground:ct<.57}],D,{cataclysm:!0}),U=0,Lt,Pt,Et,Ft,Xt=(q,b)=>l((U-q)/.073)*(1-l((U-b+.083)/.083));return(q,b=0,M=0)=>{if(q===Lt&&b===Pt&&M===Et&&Ft===i.duration)return;ot();let j=c(q/(i.duration||6));U=c(j+ht*X(j*s));let w=q+I.startX.value;I.clockX.value=w,Co(U,b,M),I.phaseX.value=U,I.windX.value.set(b,M),I.vitalX.value=zo*l(U/.043)*(1-l((U-.874)/.126));for(let z of mt)z.n=0;if(jo(U,w,Xt,W),Do(gt,(U-W)/(1-W),w),jt(3.21,Xt(0,.94)*.39),ft){let z=l((U-W+.12)*7.4);for(let T=0;T<12;T++){let R=s*T/12,P=Z[T],$=K(R,.36+(1.46+P[1]*2.05)*z,.08+(P[0]+.43)*z,.69);ut.write(F($,b*.116*z,0,M*.116*z),B,(.31+1.24*z)*(.51+P[2]),4,0,Xt(.03,.96)*(.16+.51*z))}}else if(kt){let z=X(u*c((U-W+.05)/.21));for(let T=0;T<20;T++){let R=T*s/20,P=z*(3.25+Z[T][1]*1.42),$=F(gt,P*x(R),P*X(R)*.76,Z[T][0]*.27);Q(N(gt,$,.29),$,.24*z,z,4,T)}}else if(qt)for(let z=0;z<8;z++){let T=w*.59+z*s/8,R=K(T,3.8,.24+Z[z][2]*.94,.72),P=K(T+1.63,3.44,2.52+Z[z][1],.72);Q(R,P,.34,Xt(.01+z*.031,.78+z*.018)*.61,4,z,[.92*x(T),.13,.77*X(T)])}for(let z of mt)z.finish();Lt=q,Pt=b,Et=M,Ft=i.duration}}export{ie as cataclysm};
