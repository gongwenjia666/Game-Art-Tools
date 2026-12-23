import{d as N,g as nt}from"./chunk-XWRPBVID.js";import{a as F,b as tt,c as et,d as at,e as ot,f as R,g as it,h as rt,i as st}from"./chunk-PM4GKQD3.js";import{c as J,f as Q}from"./chunk-MMRAEGR4.js";import"./chunk-TCE2HQOO.js";import"./chunk-NILJDG6C.js";import{b as E,c as wt}from"./chunk-XORA44DK.js";import{A as bt,J as j,e as vt,l as ut,m as gt,v as xt,x as yt}from"./chunk-2IJQVXZP.js";import{Ba as pt,D as ft,Da as mt,Ea as D,H as Y,Ha as ht,O as I,W as H,Y as dt,da as O,f as B,ga as W,h as lt,i as ct}from"./chunk-NWZ6C47M.js";import"./chunk-6UW75IXT.js";function U(m,e){let x=R(m),l=x?N(m):null;return e.map(v=>{let h=x?tt(1-st(l,m,v.hit,v.uv[0],v.uv[1]),0,1):1,y=0;for(let u of e){if(u.passes||u===v||Math.abs(u.hit-v.hit)>=.288)continue;let w=(u.hit-v.hit)/.177,M=u.uv[0]-v.uv[0],T=u.uv[1]-v.uv[1];y+=Math.exp(-w*w-.44*(M*M+T*T))}let b=x&&!v.passes&&h<=0,P=(b?1.52:1)/Math.sqrt(1+.77*y);return{gain:v.passes?0:P,breach:b,rest:h}})}var Ft=(m,e)=>`// A converging helix is released into the first third of the actual
      // flight curve. The launch glow dies behind the advancing arrow.
      float growth=smoothstep(.014,.22,dt);
      float open=smoothstep(.185,.34,dt);
      float flight=phase*(1.-u);
      vec3 dir=forward(flight);
      vec3 side=normalize(cross(dir,abs(dir.y)>.92?vec3(.0,.0,1.):vec3(.0,1.,.0)));
      vec3 vertical=cross(dir,side);
      float a=tau*(i/${m}.+1.48*u+.5*growth)+seq;
      float radius=(.138+.866*u)*unit*(1.12-.66*growth+.32*open);
      vec3 radial=cos(a)*side+sin(a)*vertical;
      point=travel(flight)+radial*radius-dir*(.06+.71*u*(1.-open))*unit;
      derivative=radius*tau*1.48*(-sin(a)*side+cos(a)*vertical)-dir*(.71+6.*phase)+radial*.52;
      size=.099*unit*max(.001,sin(u*3.141593));
      vis=smoothstep(.01,.123,dt)*(1.-smoothstep(.184,.34,dt))*${e?".5":"1."};
      arcType=2.;`,Nt=m=>`// Broken, curling shock fronts expand along the surface. The return
      // front bends toward the caster, not back through the shield.
      float v=sat(age-${m>1?"order0*.074":".0"});
      float bend=1.-exp(-v*4.6);
      float a=tau*u+angle+.57*bend;
      float fluting=sin(9.*a+v*5.)+.72*cos(14.*a-v*8.);
      float radius=(.075+bend*(2.08-.53*order0))*(1.+.037*fluting*chaos)*(.79+.32*unit+.19*crack);
      vec3 radial=tangent*cos(a)+binormal*sin(a);
      float height=.072+(.177+.13*fluting)*bend+order0*.68*bend;
      point=anchor+radial*radius+n*height;
      derivative=binormal*cos(a)-tangent*sin(a);
      size=max(.015,.081+.257*(1.-bend)+.052*fluting)*(.73+.34*crack);
      vis=(.61+.28*cos(a*7.+angle+5.*v))*smoothstep(.0,.113,v)*(1.-smoothstep(.162,.87,v))*stress;
      arcType=0.;`,Ot=(m,e,x)=>`// Ballistic launch in the reflected half-space. Long, bright strokes
      // become thinner as they corkscrew away and settle under gravity.
      float lag=r3*.074;
      float lifespan=.49+.47*r2;
      float v=sat((age-lag)/lifespan);
      float f=max(0.,v-u*(.12+.32*r1)*(.58+.42*(1.-v)));
      float expansion=1.-exp(-f*2.83);
      float yaw=phi+expansion*${m?"2.1":e?".56":".315"}*(r3-.28)*chaos;
      vec3 radial=tangent*cos(yaw)+binormal*sin(yaw);
      vec3 scatter=reflect(incoming,n);
      vec3 dir=radial*(.47+1.03*r3)+n*(.17+.73*r2)+scatter*(.31+.47*r0);
      float speed=(1.27+1.87*r1)*(.75+.33*unit+.34*crack);
      float gravity=${e?"2.95":m?".23":"1.42"};
      point=anchor+expansion*dir*speed;
      point.y+=f*(.36-f*gravity);
      point.xz+=wind*(.039*f*f);
      ${x?"point+=.088*radial*chaos*(hash(floor(u*14.+clock*11.)+seq+i)-.5);":""}
      derivative=dir*(2.83*(1.-expansion)*speed);
      derivative.y+=.36-f*2.*gravity;
      size=(.031+.138*r0*r0)*unit*(1.-.86*u)*(.99+.83*crack);
      float cut=smoothstep(.0,.055,f)*(1.-smoothstep(.26,1.,v));
      vis=cut*stress*(.73+.33*r1);
      arcType=1.;`;function kt(m,e,x){let{guard:l,gates:v}=x,h=e.quality==="eco"?Math.max(2,e.lod|0):e.lod|0,y=e.style==="cinematic",b=e.style==="natural",P=e.element==="Water"||e.element==="Ice",u=e.element==="Lightning",w=e.element==="Air"||e.element==="Arcane"||e.element==="Cosmos",M=["Fire","Earth","Metal"].includes(e.element),T=Math.max(1,e.count||1),A=Math.min(1.7,Math.max(.15,e.density??1)),c=Math.max(4,Math.round((y?13:9)*A*Math.min(1,Math.sqrt(12/T)))),g=["#48d5ff","#b599ff","#ffbf56","#78d8ef","#c26dff"],z="vec3("+new I(g[["honeycomb","glass","sigil","frost","lattice"].indexOf(e.target)]||e.colors[1]).toArray().map(a=>a.toFixed(5)).join(",")+")",f=`
    float stress=glyph.x,crack=glyph.y;
    vec3 anchor=travel(1.);
    vec3 incoming=forward(1.);
    vec3 n=${l?"normalize(vec3(-.6,.0,.8))":"-incoming"};
    vec3 tangent=normalize(cross(n,abs(n.y)>.9?vec3(1.,0.,0.):vec3(0.,1.,0.)));
    vec3 binormal=cross(n,tangent);
    float hitTime=clock-glyph.w;
    float age=hitTime/min(.96,norm*.301);
  `,d=h===0?2:1,o=h>1?1:3,i=h>1?3:c,t=m(new D(1,1,[60,42,26,15][h],1),d+i+o,`
    ${f}
    bool charging=order0>=${d+i}.;
    if(charging?(dt<.01||dt>.34):(age<=0.||age>=1.||stress<=.0)){
      vis=0.;gl_Position=vec4(2.,2.,2.,1.);return;
    }
    float u=uv.x,across=uv.y*2.-1.;
    float i=order0-${d}.;
    float r0=hash(21.*seq+.382*i),r1=hash(56.*seq+i*31.1+11.);
    float r2=hash(9.*seq+i*3.4+3.01),r3=hash(15.*seq+i*8.01+18.);
    float phi=(i+.78*r0)*tau/${i}.;
    vec3 point,derivative;
    float size,arcType;
    if(i>=${i}.){
      ${Ft(o,v)}
    }else if(i<0.){
      ${Nt(d)}
    }else{
      ${Ot(w,P,u)}
    }
    vec4 projected=modelViewMatrix*vec4(point,1.);
    vec2 h=(modelViewMatrix*vec4(derivative,.0)).xy;
    vec2 perp=vec2(-h.y,h.x)/max(.0001,length(h));
    projected.xy+=perp*size*across*length(modelViewMatrix[0].xyz);
    vis*=smoothstep(.0,.23,point.y)*${b?".69":"1."};
    vState=vec4(u,across,arcType,r3);
    gl_Position=projectionMatrix*projected;
  `,`
    float r=abs(vState.y),u=vState.x;
    float roll=exp(-r*r*5.),core=exp(-r*9.);
    if(vState.z<.5){
      vec2 uv0=polar(tau*u)*4.1-clock*.94;
      float flame=${h<2?"cloud(uv0+vState.y*.43)":"grain(uv0)"};
      float contour=abs(vState.y+(flame-.51)*.68);
      float caustic=.92*exp(-contour*14.)+.26*exp(-contour*3.);
      alpha=caustic*(.21+1.18*flame)*(1.-smoothstep(.68,1.,r));
      col=mix(${z},c2,.24+.19*core)*1.61;
    }else{
      float taper=1.-smoothstep(.11,.98,u);
      float drop=exp(-pow(9.*u,2.)-r*r*4.);
      float jet=(.71*roll+.72*core)*taper;
      alpha=vState.z>1.5?(.18*roll+.65*core)*sin(3.141592*u):jet+.54*drop;
      col=mix(c1,c2,.32+.43*core)*(1.36+.56*vState.w+drop);
      ${l?"if(vState.z<1.5&&vState.w>.54)col=mix(col,"+z+"*1.66,.73);":""}
    }
  `,{order:7,additive:!0});t.name="Reflected pressure · spiral charge",h<2&&_t(m,{lod:h,smoke:M,color:z,pressure:f})}function _t(m,{lod:e,smoke:x,color:l,pressure:v}){let h=m(new D(1,1),2,`
    ${v}
    bool trail=order0<.5;
    if(!trail&&(age<=0.||age>=1.||stress<=.0)){vis=0.;gl_Position=vec4(2.,2.,2.,1.);return;}
    float t=sat(age);
    float surge=(1.-exp(-t*7.7));
    vec3 center=trail?travel(phase):anchor;
    float height=max(.1,center.y);
    float radius=trail?1.18+height*.18:1.04+surge*(1.64+.88*crack);
    float modulation=1./(1.+.15*height*height);
    vec2 stretch=vec2(.9,1.39);
    vec2 spot=position.xy*2.*stretch*radius;
    center.xz+=vec2(.8*spot.x-.6*spot.y,.6*spot.x+.8*spot.y);
    center.y=.085;
    vis=trail?life*modulation*(.18+.21*charge)/sqrt(number):
      stress*smoothstep(.0,.09,t)*(1.-smoothstep(.17,.95,t))*(.32+.54*modulation)/max(1.,sqrt(number*.54));
    vState.x=order0;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(center,1.);
  `,`
    float g=grain(p*7.+seed+clock*.61);
    float glow=exp(-d*d*5.7);
    float band=exp(-abs(d-.54+.054*g)*21.);
    float ripple=exp(-abs(d-.53+.075*g)*5.);
    alpha=(.56*glow+.076*band+.139*ripple)*(.66+.51*g)*(1.-smoothstep(.71,.99,d));
    col=vState.x<.5?mix(c1,c2,.25):mix(c1,${l},.58);
  `,{order:1,additive:!0});h.name="Incident and reflected caustics";let y=e===0?7:4,b=m(new D(1,1),y,`
    ${v}
    if(age<=0.||age>=1.||stress<=.0){vis=0.;gl_Position=vec4(2.,2.,2.,1.);return;}
    float id=seq*37.+order0;
    float time=sat(age);
    float turn=tau*(order0/${y}.+.15*hash(id)+.066*time);
    float reach=.19+(1.-exp(-time*3.7))*(.83+hash(id+1.1));
    float size=(.31+.91*time)*(.64+.55*hash(id+2.4))*(.71+.28*unit+.22*crack);
    vec3 P=anchor+reach*(cos(turn)*tangent+sin(turn)*binormal+n*.38);
    P.xz+=wind*.097*time*time;
    P.y+=time*(.17+.74*hash(id+3.1));
    vec4 proj=modelViewMatrix*vec4(P,1.);
    proj.xy+=position.xy*2.*size*length(modelViewMatrix[0].xyz);
    vis=stress*smoothstep(.005,.14,time)*(1.-smoothstep(.23,.99,time))*smoothstep(.0,.23,P.y);
    vState=vec4(hash(id),time,turn,crack);
    gl_Position=projectionMatrix*proj;
  `,`
    vec2 world=p*1.47+vState.x*39.-vec2(.29,.83)*vState.y;
    float billow=cloud(world-.37*grain(world*2.1));
    float sd=d-.39-(billow-.39)*.84;
    float frost0=1.-smoothstep(-.24,.32,sd);
    alpha=frost0*mix(.113,.49,billow)*(.75+.26*vState.w)*(1.-smoothstep(.71,1.,d));
    vec3 fog=${x?"mix(c0*.096,vec3(.13,.135,.18),billow)":"mix(c0*.43,"+l+"*.48,billow)"};
    vec3 highlight=mix(c1,c2,.54);
    col=fog+highlight*(.06+.42*exp(-abs(sd+.036)*13.))*exp(-vState.y*2.);
  `,{order:6,additive:!1});b.name="Rolling wake",b.userData.afterContact=!0}var Gt=m=>m===1?`
        m=.34*grid+.066*fine+.045*rnd+.088*pow(1.-sat(border*2.),5.);
        float relay=smoothstep(.86,1.,sin(tick*5.-3.2*r+5.1*rnd));
        m+=relay*(.052+.41*grid);
        ornament=.25*step(.91,rnd)*ink(length(hex)-.3,.018);
      `:m===2?`
        m=.028*grid+.045*pow(.5+.5*sin(P.x*5.-3.*P.y+v0*.5),7.)+.135*pow(.5+.5*cos(P.x-1.6*P.y),53.);
        float facets=grain(P*1.72+v0*.62);
        m+=.096*exp(-abs(facets-.51)*21.)+.036*facets;
        ornament=.4*ink(clip+.21,.006)+.09*ink(clip+.27,.003);
      `:m===3?`
        float tile=abs(fract(a*4.45634)-.5);
        float glyph=abs(tile-.22)+abs(r-1.93)*1.1;
        m=.46*ink(glyph-.116,.009)+.23*ink(r-1.74,.01)+.37*ink(r-2.12,.01)+.09*grid;
        float seal=cos(6.*a+tick*1.28)*.39+1.23;
        ornament=.68*ink(r-seal,.011)+.36*ink(r-.55,.016);
        vec2 filigree=vec2(abs(fract(a*.95493+tick*.03395)-.5),r);
        ornament+=.34*ink(abs(filigree.x*.72)+abs(r-.67)-.34,.009);
      `:m===4?`
        float iceVein=grain(P*2.7+v0*1.47);
        m=.071+.16*pow(v1,3.)+.57*ink(iceVein-.44,.018)+.12*grid+.22*pow(1.-sat(-clip*1.8),4.);
        m+=.19*pow(sat(1.-abs(iceVein-.39)*4.),3.);
        ornament=.09*pow(abs(sin(17.*P.y+18.*iceVein)),9.);
      `:`
        float strands=abs(fract(P.x*2.+P.y+v0*.14)-.5);
        float crossbar=abs(fract(P.x*2.-P.y-v0*.14)-.5);
        m=.14*ink(strands,.012)+.23*ink(crossbar,.009)+.035*fine;
        ornament=.46*ink(strands+crossbar-.113,.022);
      `,Wt=`float loss=0.,shock=0.,sizzle=0.,scar=0.,pulse=0.;
      float arcLight=0.,incoming=0.,feedback=0.,breach=0.;
      float arrivalWidth=.102*base;
      float cellWidth=max(.006,.82*fwidth(r));
      float reachSquared=reach*reach;
      float arcWidth=.014+cellWidth;
      float seamWidth=.004+cellWidth;
      float forkWidth=.006+cellWidth;
      float rippleGrain=.7*v0+.52*v1;
      for(int i=0;i<${F};++i){
        if(float(i)>=amount)break;
        vec4 eventData=contacts[i];
        float age=tick-eventData.z;
        if(age< -arrivalWidth)break;
        vec2 vec=P-eventData.xy;
        float r2=dot(vec,vec),u=r2/reachSquared;
        float radius=sqrt(r2);
        // A contracting iris catches reflected light from the approaching
        // tip. No fracture, recoil or integrity update until actual impact.
        if(age<0.){
          float t=-age/arrivalWidth;
          float d=abs(radius-(.14+1.12*t));
          incoming+=(1.-t)*(exp(-d*32.)*.91+exp(-d*7.)*.28+grid*exp(-r2*2.7));
          continue;
        }
        float one=power*exp(-1.42*u)*exp(-age*repair);
        loss+=one;
        if(eventData.w>63.){
          float hole=(.14+.24*smoothstep(.0,.16,age))*(1.-.49*smoothstep(.19,.62,age));
          breach=max(breach,(1.-smoothstep(hole*.72,hole,u))*exp(-repair*age*2.7));
        }
        if(age<.68){
          float front=age*6.92;
          float first=abs(radius-front),second=abs(radius-.66*front);
          feedback+=exp(-age*3.4)*exp(-first*1.62);
          float damper=exp(-age*5.62);
          shock+=damper*(1.31*exp(-first*28.)+.57*exp(-second*18.));
          float strobe=abs(second-.18*v0-.041*v1);
          arcLight+=exp(-strobe/arcWidth)*exp(-age*3.44);
          arcLight+=exp(-abs(radius-front-.11*v1)*8.)*damper*rippleGrain;
          pulse+=damper*exp(-r2*7.9)*1.84;
          sizzle+=grid*exp(-first*5.82)*damper*1.53;
        }
        if(u<3.86){
          float dir=atan(vec.y,vec.x+.0001);
          float angle=dir*1.59155+eventData.w*.578+.25*v1+v0*.61+.068*sin(37.*radius);
          float fissure=abs(fract(angle)-.5)*radius;
          float fork=abs(fract(angle+.36*v0+.097*sin(radius*24.))-.5)*radius;
          float seam=exp(-fissure/seamWidth)+.39*exp(-fork/forkWidth);
          scar+=one*3.12*seam*smoothstep(.0,.08,age-.057*radius);
        }
      }`;function zt(m,e,{square:x,type:l,simple:v}){return j({uniforms:m,transparent:!0,side:B,forceSinglePass:!0,depthWrite:!1,toneMapped:!1,fragmentChunks:["sat","hash21_e"],vertex:`
    varying vec2 P;
    varying float edgeLight;
    void main(){
      P=(uv-.5)*4.72;
      vec4 mv=modelViewMatrix*vec4(position,1.);
      edgeLight=pow(1.-clamp(abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz))),.0,1.),2.);
      gl_Position=projectionMatrix*mv;
    }`,fragment:`
    varying vec2 P;
    varying float edgeLight;
    uniform vec4 contacts[${F}];
    uniform float tick,amount,power,repair,reach,base;
    uniform vec3 tint,wound,white;
    ${yt}
    float ink(float d,float w){
      float a=max(.001,.7*fwidth(d));
      return (1.-smoothstep(max(.0,w-a),w+a,abs(d)))*min(1.,1.98*w/a);
    }
    float gleam(float d,float w){return w/(abs(d)+w);}
    void main(){
      // Build the field from its natural boundary inwards. Only optics
      // animate. The physical face stays fixed for picking and ballistics.
      float r=length(P),a=atan(P.y,P.x+.00001);
      vec2 q=abs(P)-vec2(2.07);
      float clip=${x?"length(max(q,vec2(0.)))+min(max(q.x,q.y),0.)-.28":"r-2.345"};
      if(clip>.001)discard;
      vec2 pq=P*${l===5?"4.2":"3.19"};
      vec2 cell=vec2(1.,1.7320508);
      vec2 h1=mod(pq,cell)-.5*cell,h2=mod(pq+.5*cell,cell)-.5*cell;
      vec2 hex=dot(h1,h1)<dot(h2,h2)?h1:h2;
      vec2 center=pq-hex;
      float rnd=hash(floor(center*3.1));
      vec2 d=abs(hex);
      float border=.5-max(d.x,dot(d,vec2(.5,.8660254)));
      float grid=ink(border,.009);
      float fine=ink(border-.078,.005);
      float v0=grain(P*6.6);
      float v1=${v?"v0":"grain(P*21.+v0*1.72)"};
      float ornament=0.;
      float m=0.;
      ${Gt(l)}
      float rim=ink(clip+.036,.019)+.41*ink(clip+.128,.008)+.24*gleam(clip+.05,.052);
      rim+=step(-.166,clip)*step(.77,fract((a+3.141592)*15.2789))*.27;
      ${Wt}
      float broken=loss+(.106*v1+.052*rnd-.079)*min(1.,loss);
      float lip=exp(-abs(broken-1.)*15.);
      float torn=max(smoothstep(.968,1.031,broken),breach*smoothstep(.48,.82,loss));
      float energy=max(.0,1.-loss);
      float edge=rim+ornament;
      // Opposite travelling sweeps partition the rim into a luminous rail
      // and a denser inner seal, with highlights relayed from each hit.
      float hotArc=pow(.5+.5*cos(a*3.+tick*2.63),10.);
      float trail=exp(-abs(clip+.075)*7.)*(.25+hotArc);
      float depth=exp(-abs(clip+.22)*5.);
      float reflectBand=exp(-abs(dot(P,vec2(.55,.835))+sin(tick*1.34)*2.1)*6.);
      float activation=smoothstep(.0,.187,tick/base);
      float arrival=2.85*activation;
      float scan=exp(-abs(clip+arrival)*12.)*(1.-activation);
      float engage=smoothstep(.0,.1,activation)*(.12+.88*smoothstep(.0,.36,clip+arrival+.16));
      float glow=.109+edge*.79+.47*edgeLight+1.24*m;
      float fracture=sat(scar+lip+(1.-energy)*grid*.82);
      vec3 ice=tint*(.31+glow*.84)+vec3(.016,.038,.071);
      vec3 col=mix(ice,vec3(.012,.009,.038),sat(loss)*.88);
      col+=tint*(shock+sizzle)*.94+vec3(.73,.92,1.)*rim*.39;
      col+=mix(wound,white,.43)*(fracture*1.17+min(.9,pulse));
      col+=white*min(1.05,shock)*.41;
      col+=tint*(.61*trail+.21*depth+.17*reflectBand)+vec3(.69,.85,.98)*rim*hotArc*.56;
      col+=tint*(.21+.83*m+.47*rim)*min(1.,feedback);
      col+=mix(tint,white,.48)*(min(1.,arcLight)*.89+scan*2.14);
      col+=mix(wound,tint,.64)*min(1.,incoming)*1.02;
      float alpha=sat(.092+.136*edgeLight+m+edge+.17*(1.-energy)+.6*fracture+.64*shock+sizzle+pulse)*(1.-torn);
      alpha=sat(alpha+.14*trail+.11*depth+.065*reflectBand+.52*scan+
        min(.81,.29*feedback+.68*arcLight+.49*incoming)*(1.-torn))*(1.-torn*.27);
      alpha*=engage*(1.-smoothstep(-.018,.001,clip))*(1.-torn);
      col*=.84+.16*engage;
      ${e.style==="toon"?"col=floor(col*4.+.45)/4.;alpha=ceil(alpha*6.)/6.;":""}
      ${e.style==="natural"?"alpha*=.85;col*=.91;":""}
      gl_FragColor=vec4(col,alpha);
    }`})}function Mt(m,e,x,l){let v=wt({count:2}),h=new O(v,j({uniforms:e,transparent:!0,side:B,forceSinglePass:!0,depthWrite:!1,fragmentChunks:["sat"],vertex:`
      varying vec2 uv0;
      varying float front;
      void main(){
        front=float(gl_InstanceID);
        uv0=3.12*position.xy;
        vec3 p=vec3(${et.map(y=>y.toFixed(4)).join(",")});
        p+=vec3(.8*uv0.x,uv0.y,.6*uv0.x)+vec3(-.6,.0,.8)*mix(-.22,.14,front);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragment:`
      varying vec2 uv0;
      varying float front;
      uniform float tick,base,flare;
      uniform vec3 tint,white;
      float stroke(float x,float w){
        float aa=max(.002,.67*fwidth(x));
        return min(1.,w*1.7/aa)*(1.-smoothstep(max(.0,w-aa),w+aa,abs(x)));
      }
      void main(){
        vec2 P=uv0;
        float a=atan(P.y,P.x+1.e-5);
        vec2 box=abs(P)-vec2(2.07);
        float h=${x?"length(max(box,vec2(0.)))+min(max(box.x,box.y),0.)-.28":"length(P)-2.345"};
        float d=h-mix(.068,.164,front);
        float u=a/6.2831853+.5;
        float on=smoothstep(.04,.16,tick/base);
        // Rigid quads on glass, running tessellations around the curved
        // shields. Counter-rotation is purely emissive.
        float cell=fract(u*${x?"8.":"12."}+.5${x?"":"+.135*tick*(2.*front-1.)"});
        float glyph=abs(cell-.5);
        float spark=pow(.5+.5*cos(3.*a+tick*3.1),8.);
        float window=1.-smoothstep(.295,.397,glyph);
        float rail=stroke(d,.009)*(.24+.54*window);
        float trim=stroke(d-.066,.006)*window;
        float label=stroke(abs(d-.034)+.42*glyph-.078,.013);
        float fringe=stroke(glyph-.326,.021)*(1.-smoothstep(.105,.18,abs(d)));
        float timer=abs(fract(u*96.)-.5);
        float ticks=(1.-smoothstep(.04,.17,timer))*(1.-smoothstep(.028,.052,abs(d-.033)));
        float halo=exp(-abs(d)*11.);
        float fire=pow(.5+.5*cos(6.*a-${l===3?"2.6":"4.2"}*tick+front*2.7),15.);
        float sparkEdge=halo*(.18+.48*spark+.61*fire);
        float border=rail+.57*trim+.36*fringe+.42*ticks;
        float opacity=sat(border+label+.34*sparkEdge);
        if(h<-.046||opacity<.005)discard;
        vec3 cold=mix(.29*tint,.64*tint+.22*white,front);
        vec3 hot=mix(tint,white,.48);
        vec3 col=cold*(.42+.67*border+.56*sparkEdge)+hot*(.46*label+.53*fire+.76*flare);
        gl_FragColor=vec4(col,opacity*on);
      }`}));h.name="Pressure rail",h.renderOrder=3,h.frustumCulled=!1,m.add(h)}function $t(m,e,x=U(e,N(e))){let l=[64,48,32,20][e.lod]||48,v=at,h=["glass","frost"].includes(e.target),y=J.indexOf(e.target),b=new D(2*v,2*v,l,l),P=b.attributes.position,u=[0,0,0];for(let p=0;p<P.count;p++)ot(P.getX(p),P.getY(p),e.target,u),P.setXYZ(p,u[0],u[1],u[2]);b.computeVertexNormals();let w=N(e).filter(p=>!p.passes),M=Array.from({length:F},(p,$)=>{let q=w[$];return q?new Y(...q.uv,q.hit,$+(x[q.i].breach?64:0)):new Y(0,0,1e4,0)}),T=["#5dd4ff","#5dd4ff","#9a8aff","#ffd177","#95efed","#ca87ff"][y],A=p=>({value:p}),c={tick:A(0),flare:A(0),base:A(w[0].base),contacts:A(M),amount:A(w.length),power:A(e.damagePerHit??.39),repair:A(e.healing??0),reach:A(e.woundRadius??.68),tint:A(new I(T)),wound:A(new I(e.colors[1])),white:A(new I(e.colors[2]))},g=e.lod>1||e.quality==="eco";g||Mt(m,c,h,y);let k=zt(c,e,{square:h,type:y,simple:g}),z=new O(b,k);z.userData.pickShield=!0,z.name="Localized impact surface",z.renderOrder=2,m.add(z);let f=g?9:Math.round(22*Rt(e.density)),d=w.length*f,o=new Float32Array(d),i=new Float32Array(4*d),t=new Float32Array(d),a=0;for(let p of w){let $=x[p.i],q=($.breach?2.36:1.04)+.24*$.gain;for(let S=0;S<f;S++,a++)o[a]=S+31.7*p.i,i.set(p.end,a*4),i[a*4+3]=p.hit,t[a]=q}let r=E(new mt(1),o.length,{mass:[t,1],sparkID:[o,1],origin:[i,4]}),s=j({uniforms:c,transparent:!0,depthWrite:!1,side:B,forceSinglePass:!0,vertex:`
    attribute float sparkID,mass;attribute vec4 origin;
    uniform float tick;varying float strength;varying vec3 shade;
    void main(){
      float t=tick-origin.w;
      if(t<0.||t>1.){gl_Position=vec4(2.,2.,2.,1.);strength=0.;shade=vec3(0.);return;}
      float a=fract(sin(sparkID*29.+3.)*4375.4),b=fract(cos(sparkID*20.)*8725.3),angle=6.283*a;
      vec3 v=vec3(.8*cos(angle)-.62,sin(angle)+.54,.6*cos(angle)+.92)*(1.8+2.42*b);
      vec3 loc=origin.xyz+t*v;loc.y-=5.81*t*t;
      float life=1.-smoothstep(.15,.55+.45*b,t);
      vec3 delta=position*vec3(.056,.178,.034)*(.45+.56*b)*life*mass;
      float turn=angle+7.*t;
      mat2 spin=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
      delta.xy=spin*delta.xy;delta.xz=spin*delta.xz;
      shade=vec3(a,b,normal.z*.5+.5);
      strength=smoothstep(.0,.11,loc.y)*life;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(loc+delta,1.);
    }`,fragment:`
      uniform vec3 tint,white;
      varying vec3 shade;varying float strength;
      void main(){
        vec3 glass=mix(tint*.16,mix(tint,white,.48),shade.z);
        gl_FragColor=vec4(glass*(.62+1.41*shade.y),strength);
      }`}),n=new O(r,s);return n.name="Ejected prisms",n.frustumCulled=!1,n.renderOrder=8,m.add(n),p=>{c.tick.value=p,n.visible=p>=w[0].hit&&p<w.at(-1).hit+1;let $=0;for(let q of w){let S=p-q.hit;if(!(S>.71)){if(S<0)break;$+=x[q.i].gain*Math.exp(-S*5.7)}}c.flare.value=Math.min(1,$)}}var Rt=m=>Math.max(.5,Math.min(1.7,m??1));var Et=`
    uniform vec3 c0,c1,c2;
    uniform vec2 wind;
    uniform float clock,start,gap,duration,number,formation,chaos,variant,seed;
    const float tau=6.28318530718;
    ${gt}
    ${vt}
    varying vec2 coord;
    varying vec3 vLocal,vEye,vNormal;
    varying vec4 vState;
    varying float vis,age0;
  `;function Pt(m,{guide:e,gates:x,film:l}){let[v,h,y]=nt(m).map(u=>u.toFixed(5)),b=`
    attribute vec4 originData,bendA,bendB,endData;
    #ifdef ACTION_ENDPOINTS
      attribute vec4 actorOrigin,actorTarget;
    #else
      const vec4 actorOrigin=vec4(0.), actorTarget=vec4(0.);
    #endif
    attribute float index0;
    attribute vec4 glyph;
    float dt,phase,seq=0.,angle=0.,bias=0.,norm,unit,charge,life,impact,archetype;
    vec3 authored(float t){
      float curve=4.*t*(1.-t);
${e?`
      float extra=max(0.,t-1.);t=min(1.,t);curve=max(.0,curve);
      float g=1.-t;
      vec3 p=originData.xyz*(g*g*g)+bendA.xyz*(3.*g*g*t)+bendB.xyz*(3.*g*t*t)+endData.xyz*(t*t*t);
      p+=normalize(endData.xyz-bendB.xyz)*extra*8.;
      float phi=angle+tau*t*bendB.w;
      p.x+=.019*wind.x*curve;
      p.y+=curve*(sin(phi)*bendA.w+.047*chaos*sin(8.7*t+seq*13.));
      p.z+=curve*(cos(phi)*bendA.w+.027*wind.y);
    `:`
      float lift=.88+.16*mod(variant,5.);
      vec3 p;
      // Casting hand on the left. The camera sees the entire ballistic arc.
      if(formation<.5){
        p=vec3(mix(-3.17,3.01,t)-.21*abs(bias)*t,
          1.77+lift*curve+(1.46*t+.26)*bias,
          (.24+.86*t)*sin(angle));
      }else if(formation<1.5){
        p=vec3(mix(-3.21,3.08,t),mix(1.84,.39,t)+lift*curve,0.);
        p.y+=bias*(.97-.48*t);
        p.z+=sin(angle)*.52;
      }else if(formation<2.5){
        float a=angle+t*tau*(1.15+.16*mod(variant,4.));
        vec2 loop=polar(a)*(.6+.49*curve);
        p=vec3(mix(-3.13,3.11,t),1.87+.64*curve+loop.y,loop.x);
      }else if(formation<3.5){
        p=vec3(2.94*bias-1.42*(1.-t)+.67*curve,
          5.38*(1.-t)+.19+.26*curve,
          .99*sin(angle)+.48*cos(angle+2.2*t)*curve);
        p.x=clamp(p.x,-3.84,3.84);
      }else if(formation<4.5){
        float a=angle+t*5.7;
        p=vec3(mix(-3.01,2.93,t)+.45*sin(a*1.63)*curve,
           mix(2.36,1.39,t)+.7*curve+sin(a)*(1.-t)*1.62,
           cos(a)*1.62*(1.-t));
      }else{
        float a=angle-2.95*smoothstep(0.,.61,t);
        float radius=1.81*(1.-smoothstep(.22,1.,t));
        p=vec3(cos(a)*radius+mix(-.75,2.48,smoothstep(.13,1.,t)),
          mix(2.42,.84,smoothstep(.16,1.,t))+sin(a)*radius,
          sin(a+.83)*.72*curve+.4*bias);
      }
      ${x?`
        float totalCols=min(5.,number);
        float row=step(4.5,seq);
        float cols=row>.5?number-5.:totalCols;
        float offset=seq-row*5.-.5*(cols-1.);
        float pitch=offset/max(1.,.5*(cols-1.));
        float crown=number>5.?3.88-row*1.83:3.31;
        float span=offset*min(1.71,6.42/max(1.,cols-1.));
        vec3 portal=vec3(span,crown-.42*pitch*pitch,-1.58+.21*abs(pitch));
        vec3 target=vec3(-2.87+2.42*bias,.29+.57*abs(sin(angle)),1.71);
        if(formation<.5)target.x=2.73*bias-.83;
        else if(formation<1.5)target.x=-.41+1.36*bias;
        else if(formation<2.5)target=vec3(-1.32,.19,1.76);
        else if(formation<3.5)target.x=span-1.47;
        else if(formation<4.5)target.x=.34*bias;
        else target.x=-2.24*bias;
        p=mix(portal,target,t);
        vec2 swirl=polar(angle+t*tau*1.4);
        if(formation>1.5&&formation<2.5)p.xy+=swirl*curve*.54;
        if(formation>3.5)p.xz+=swirl*curve*.48;
        p.x-=curve*(.54+.19*cos(angle));
        p.y+=curve*.26;
      `:""}
      float speed=.014+.007*mod(variant,3.);
      float scatter=hash(seq+seed*3.47);
      p.yz+=(vec2(scatter,hash(14.1+seq))-.5)*curve*.73;
      if(variant==17.)p.yz+=polar(2.1*angle+t*8.7+seed)*curve*.64;
      if(variant==26.)p.y-=.72*curve*(.59+scatter);
      if(variant==20.)p.z+=curve*.54*sin(seq*3.74+seed+t*3.14159);
      p.xz+=wind*(speed*t*t+.029*curve);
      p.xz=clamp(p.xz,vec2(-3.92,-1.97),vec2(3.92,1.97));
      p.y+=chaos*.071*sin(8.7*t+seq*13.+variant)*curve;
    `}
      return p;
    }
    vec3 travel(float t){
      vec3 p=authored(t);
      if(actorTarget.w>.5){
        // Keep the formation's bend relative to its original chord. The two
        // new endpoints are the actual socket at release and torso at impact.
        vec3 a=${e?"originData.xyz":"authored(0.)"};
        vec3 b=${e?"endData.xyz":"authored(1.)"};
        vec3 offset=p-mix(a,b,t);
        float rise=4.*t*(1.-t);
        offset.y=max(.17*rise,offset.y+.41*rise);
        return mix(mix(a,actorOrigin.xyz,actorOrigin.w),actorTarget.xyz,t)+offset;
      }
      // Rejoin the authored formation gradually. The impact and ricochet stay fixed.
      return mix(p,actorOrigin.xyz,actorOrigin.w*(1.-smoothstep(0.,.54,t)));
    }
    float progress(float u){
      ${e?"if(u>1.&&endData.w>.5)return 1.+(u-1.)*1.41;":""}
      float h=sat(u);
      return h*(${v}+h*(${h}+h*${y}));
    }
    vec3 forward(float at){
      vec3 delta=travel(${e?"endData.w>.5?at+.002:min(at+.002,1.)":"min(at+.002,1.)"})-travel(max(at-.002,0.));
      if(dot(delta.xy,delta.xy)<1e-12)delta.x=.00001;
      return normalize(delta);
    }
    void schedule(){
      seq=index0;
      bias=number>1.?2.*index0/(number-1.)-1.:0.;
      angle=index0*tau/number+.16*variant;
      norm=max(.12,duration-start-gap*(number-1.));
      dt=(clock-start-originData.w)/norm;
      phase=progress((dt-.184)/.515);
      charge=smoothstep(.0,.158,dt)*(1.-smoothstep(.18,.263,dt));
      impact=sat((dt-.699)/.301);
      life=smoothstep(.016,.14,dt)*(1.-smoothstep(.699,.756,dt));
      ${x?`
        float castTime=(clock-start)/norm;
        life=smoothstep(.013,.16,castTime-seq*.004)*(1.-smoothstep(.699,.756,dt));
        charge*=.24;
      `:""}
      ${e?"if(endData.w>.5){impact=0.;life=smoothstep(.016,.14,dt)*(1.-smoothstep(.88,.993,dt));}":""}
      unit=max(.515,1.12-.41*sqrt((number-1.)/9.));
      archetype=hash(seq+variant);
      vState=vec4(phase,charge,impact,archetype);
      age0=dt;
      coord=uv;
      vis=1.;
      vLocal=position;vNormal=normal;vEye=position;
    }
  `,P=`
    ${ut}
    ${xt}
    ${bt}
    vec3 heat(float v){
      ${m.style==="toon"?"v=floor(v*4.)*.25;":""}
      vec3 ramp=mix(c0,c1,smoothstep(.05,.56,v));
      ramp=mix(ramp,c2,smoothstep(.51,1.02,v));
      ramp=mix(ramp,vec3(1.),smoothstep(.87,1.5,v)*.41);
      return ramp*(.46+smoothstep(.06,.68,v)*.69+${l?"3.71":"1.1"}*smoothstep(.71,1.74,v));
    }
  `;return{common:Et,paths:b,shade:P}}function Tt(m,e,{guide:x,gates:l,chart:v,flight:h},{common:y,paths:b,shade:P}){let u=c=>Float32Array.from(h.flatMap(c)),w={originData:u(c=>[...c.p0,c.delay]),glyph:u(c=>[v[c.i].gain,+v[c.i].breach,v[c.i].rest,c.hit])};x&&(w.bendA=u(c=>[...c.p1,c.wave]),w.bendB=u(c=>[...c.p2,c.spin]),w.endData=u(c=>[...c.end,+c.passes]));let M=[];function T(c){let g;return k=>{if(!k&&!g)return;let z=!g;g??=new Float32Array(h.length*4);let f=g.length,d=0;for(let o=0;o<h.length;o++){let i=k?.[o],t=o*4,a=i?Math.fround(i.x):0,r=i?Math.fround(i.y):0,s=i?Math.fround(i.z):0,n=i?1:0;g[t]===a&&g[t+1]===r&&g[t+2]===s&&g[t+3]===n||(g[t]=a,g[t+1]=r,g[t+2]=s,g[t+3]=n,f=Math.min(f,t),d=t+4)}if(!(!d&&!z))for(let[o,i]of M){let{geometry:t,material:a}=o;if(!t.attributes.actorOrigin){if(!k)continue;for(let n of["actorOrigin","actorTarget"])t.setAttribute(n,new W(new Float32Array(h.length*4),4,!1,i));a.defines={...a.defines,ACTION_ENDPOINTS:1},a.needsUpdate=!0}if(!d)continue;let r=t.attributes[c];for(let n=f;n<d;n++)r.array[n]=g[n];let s=r.updateRanges[0];if(s){let n=Math.max(d,s.start+s.count);s.start=Math.min(f,s.start),s.count=n-s.start}else r.addUpdateRange(f,d-f);r.needsUpdate=!0}}}m.userData.setVolleyOrigins=T("actorOrigin"),m.userData.setVolleyTargets=T("actorTarget");function A(c,g,k,z,{order:f=4,additive:d=!1,attribs:o=""}={}){let i=E(c),t=new Float32Array(g*h.length),a=new Float32Array(g*h.length);for(let n=0;n<t.length;n++)t[n]=Math.floor(n/g),a[n]=n%g;i.setAttribute("index0",new W(t,1)),i.setAttribute("order0",new W(a,1));for(let[n,p]of Object.entries(w))n==="glyph"&&!k.includes("glyph.")||i.setAttribute(n,new W(p.slice(),4,!1,g));i.instanceCount=g;let r=j({uniforms:e,transparent:!0,side:B,depthWrite:f===5,forceSinglePass:!0,toneMapped:!1,blending:d?ct:lt,chunks:["sat"],vertex:y+b+"attribute float order0;"+o+`
void main(){schedule();if(dt>1.||`+(l?"clock<start":"dt<0.")+"){vis=0.;gl_Position=vec4(3.,3.,3.,1.);return;}"+k+"}",fragment:y+P+`
        void main(){
          if(vis<.002) discard;
          vec3 col=c1;
          float alpha=1.;
          vec2 p=coord*2.-1.;
          float d=length(p);
          ${z}
          float opacity0=sat(alpha*vis);
          if(opacity0<.003) discard;
          gl_FragColor=vec4(col,opacity0);
        }`}),s=new O(i,r);return s.frustumCulled=!1,s.renderOrder=f,m.add(s),M.push([s,g]),s}return{layers:M,part:A}}function qt(m,e,{tri:x,bar:l}){let{sin:v,cos:h,PI:y}=Math,b=e<2,P=e===3,u=[14,12,8,6][e]||12,w=m==="bolt",M=w?.058:.036,T=w?-.73:-1.17,A={hawk:[[.17,.063],[.07,.166],[.44,.102],[.75,.001]],broadhead:[[.16,.077],[.004,.197],[.42,.162],[.75,.001]],piercer:[[.17,.063],[.29,.073],[.65,.035],[.75,.001]],leaf:[[.17,.05],[.21,.117],[.34,.174],[.47,.149],[.61,.083],[.75,.001]],bolt:[[.17,.126],[.32,.145],[.49,.129],[.75,.001]],moon:[[.16,.087],[.01,.22],[.36,.157],[.59,.07],[.75,.001]],thorn:[[.18,.081],[.06,.158],[.39,.082],[.28,.157],[.55,.09],[.75,.001]],crystal:[[.16,.056],[.31,.155],[.62,.08],[.75,.001]]}[m]||[[.17,.061],[.3,.14],[.75,.001]];l({ax:T,bx:.17,ay:M,by:M*.92,az:M,bz:M*.92,sides:u,material:.24}),l({ax:.032,bx:.19,ay:M*1.25,by:M*1.73,az:M*1.25,bz:M*1.73,sides:u,material:.86}),l({ax:T-.071,bx:T,ay:.021,by:M*1.23,az:.021,bz:M*1.22,sides:u,material:.68});for(let k of[T+.014,T+.103,-.026,.108]){let z=M*1.44;l({ax:k,bx:k+.025,ay:z,by:z,az:z,bz:z,sides:u,material:.95})}if(b)for(let k=0;k<7;k++){let z=.023*k-.25;l({ax:z,bx:z+.012,ay:M*1.11,by:M*1.09,az:M*1.11,bz:M*1.09,sides:7,material:.64})}function c(k,z,f,d,o){x(k,z,f,o),x(z,d,f,o)}let g=m==="piercer"||m==="crystal"?4:m==="bolt"?3:2;for(let k=0;k<g;k++){let i=function([a,r]){let s=Math.min(.073,Math.abs(.75-a)*.29);return{back:o(a,0,-s),lower:o(a,r*.7,-.35*s),edge:o(a,r,0),upper:o(a,r*.7,.35*s),front:o(a,0,s)}},z=y*2*k/g,f=h(z),d=v(z),o=(a,r,s)=>[a,r*f-s*d,r*d+s*f],t=i(A[0]);for(let a=1;a<A.length;a++){let r=i(A[a]);c(t.back,t.lower,r.back,r.lower,.42),c(t.lower,t.edge,r.lower,r.edge,.96),c(t.front,t.upper,r.front,r.upper,.66),c(t.upper,t.edge,r.upper,r.edge,.96),t=r}}l({ax:.19,bx:.75,ay:.045,by:.001,az:.045,bz:.001,sides:5,material:.82});for(let k=0;k<3;k++){let z=k*y*2/3+.21,f=(s,n,p)=>[s,(M+n)*h(z+p),(M+n)*v(z+p)],d=P?3:b?15:7,o=w?.292:.482,i=s=>f(T+.137+o*s,0,.24*s),t=s=>f(T+.067+o*s,.123*(1-s**1.72)+.021*v(y*s),.24*s),a=i(0),r=t(0);for(let s=0;s<d;s++){let n=(s+1)/d,p=t(n),$=i(n);x(a,r,p,s%4?.64:.84),x(a,p,$,s%4?.54:.88),b&&x(a,r,t(s/d+.016),.98),a=$,r=p}}}function Ut({variant:m,detail:e,r:x,tri:l,bar:v}){let h=m===12,y=m===20,b=Math.min(3,Math.max(0,Math.floor(x.lod||0))),P=e&&b<2,u=b>1?6:P?10:8,w=h?1.57:y?1.44:1.75,T=(h?[[-.21,.117,.069],[-.046,.204,.085],[.059,.146,.067],[.177,.194,.073],[.26,.139,.064],[.63,.151,.055],[.79,.139,.043],[.93,.051,.022],[1,0,0]]:y?[[-.21,.123,.064],[-.045,.24,.093],[.08,.226,.083],[.129,.161,.071],[.19,.197,.073],[.69,.176,.059],[.82,.158,.053],[.89,.083,.027],[1,0,0]]:[[-.21,.113,.067],[.01,.159,.077],[.16,.101,.056],[.58,.079,.047],[.64,.162,.065],[.68,.125,.061],[.72,.143,.057],[.92,.059,.028],[1,0,0]]).map(([o,i,t])=>[o<0?o:o*w,i,t]),A=[[0,.59],[.069,.6],[.164,.61],[.287,1],[.704,.72],[1,.008]],c=(o,i,t,a,r)=>{l(o,i,t,r),l(t,i,a,r)};for(let o of[-1,1])for(let i of[-1,1]){let t=([a,r,s],n)=>[a,r*o*A[n][0],s*i*A[n][1]];for(let a=1;a<T.length;a++)for(let r=0;r<A.length-1;r++){let s=T[a-1],n=T[a],p=[2,1,3,4,5][r],$=t(s,r),q=t(s,r+1),S=t(n,r),C=t(n,r+1);l($,q,S,p),n[1]&&l(S,q,C,p)}}function g(o,i,t=6){let a=o.map(([r,s,n,p],$)=>{let q=o[Math.max(0,$-1)],S=o[Math.min(o.length-1,$+1)],C=Math.hypot(S[1]-q[1],S[0]-q[0]),V=n*(S[1]-q[1])/C,G=n*(q[0]-S[0])/C;return[[r-V,(s-G)*i,0],[r-.2*V,(s-.2*G)*i,p],[r+V,(s+G)*i,0],[r-.2*V,(s-.2*G)*i,-p]]});for(let r=1;r<a.length;r++)for(let s=0;s<4;s++){let n=a[r-1],p=a[r],$=(s+1)%4,q=s===0||s===3?t:t===6?7:6;l(n[s],n[$],p[s],q),o[r][2]&&l(p[s],n[$],p[$],q)}}for(let o of[-1,1])if(g(h?[[-.222,0,.079,.085],[-.228,.16,.098,.091],[-.188,.31,.063,.065],[-.058,.465,.05,.044],[.139,.575,0,0]]:y?[[-.22,0,.12,.113],[-.24,.19,.102,.094],[-.272,.32,.073,.079],[-.238,.452,.089,.057],[-.078,.552,0,0]]:[[-.206,0,.101,.083],[-.191,.157,.068,.071],[-.232,.26,.061,.061],[-.356,.402,.043,.039],[-.56,.511,0,0]],o),g([[-.193,.046,.069,.096],[-.112,.187,.055,.079],[.027,.255,.047,.063],[h?.281:y?.212:.362,h?.411:y?.336:.263,0,0]],o,7),g([[-.23,.09,.059,.071],[-.347,.175,.057,.058],[-.407,.25,.04,.034],[h?-.392:y?-.541:-.661,h?.413:.322,0,0]],o),b<3)for(let i of[-1,1]){let t=(q,S,C)=>[q,S*o,C*i],a=t(-.182,.03,.111),r=t(.044,.144,.078),s=t(.104,.091,.092),n=t(.347,.037,.074),p=t(.104,.068,.089),$=t(.023,.096,.088);c(a,r,$,s,6),c($,s,p,n,10),P&&(l(t(.14,.059,.088),t(.238,.015,.066),t(.447,.015,.064),10),l(t(-.054,.16,.071),t(.071,.169,.054),t(.213,.13,.057),7))}function k(o,i,t,a,r=6){for(let s of[-1,1]){let n=(p,$,q)=>[o+i*$*Math.cos(p*2*Math.PI/r),t*$*Math.sin(p*2*Math.PI/r),s*a*q];for(let p=0;p<r;p++)c(n(p,1,.38),n(p+1,1,.38),n(p,.73,.77),n(p+1,.73,.77),p%2?7:6),c(n(p,.73,.77),n(p+1,.73,.77),n(p,.57,.81),n(p+1,.57,.81),10),l(n(p,.57,.81),n(p+1,.57,.81),[o,0,s*a],8)}}v({ax:-.866,bx:-.328,ay:.057,by:.074,az:.054,bz:.071,sides:u,material:9}),v({ax:-.39,bx:-.349,ay:.075,by:.088,az:.073,bz:.083,sides:u,material:6}),v({ax:-.348,bx:-.289,ay:.085,by:.133,az:.085,bz:.119,sides:u,material:7}),v({ax:-.289,bx:-.108,ay:.133,by:.111,az:.117,bz:.093,sides:u,material:6}),v({ax:-.9,bx:-.831,ay:.085,by:.061,az:.078,bz:.061,sides:u,material:7});let z=h?8:y?7:10,f=(o,i)=>{let t=.062+(i+.842)*.032;return[i,t*Math.cos(o),t*Math.sin(o)]},d=z*(P?10:6);for(let o=0;o<d;o++){let i=o*2*Math.PI*z/d,t=(o+1)*2*Math.PI*z/d,a=-.839+.432*o/d,r=a+.432/d;c(f(i,a),f(i,a+.023),f(t,r),f(t,r+.023),10)}if(k(-.213,.199,.171,.172,y?8:6),k(-.902,.108,.122,.115,4),v({ax:-1.073,bx:-.95,ay:.002,by:.066,az:.002,bz:.067,sides:6,material:6}),P&&y)for(let o of[-1,1])for(let i of[-1,1])for(let t=0;t<4;t++){let a=.41+t*.13,r=i*(.071-t*.002);l([a,.049*o,r],[a+.084,.066*o,r],[a+.018,.079*o,r],10)}}function At({r:m,variant:e,body:x,shape:l,sword:v,ice:h,knife:y,detail:b,spin:P,round:u,stone:w,arrow:M}){let T=[],A=[];function c(f,d,o,i){T.push(...f,...d,...o),A.push(i,0,i,.5,i,1)}function g({ax:f,bx:d,ay:o,by:i,az:t,bz:a,sides:r=6,material:s=.65}){let n=P?0:Math.PI/r,p=($,q,S,C)=>{let V=C*Math.PI*2/r+n;return[$,Math.cos(V)*q,Math.sin(V)*S]};for(let $=0;$<r;$++){let q=p(f,o,t,$),S=p(f,o,t,$+1),C=p(d,i,a,$),V=p(d,i,a,$+1);c(q,S,C,s),c(C,S,V,s),c([f,0,0],S,q,s*.46),c([d,0,0],C,V,s*.72)}}function k(f,d,o,i,t){let a=[...f,-i],r=[...d,0],s=[...o,0],n=[...f,i];c(a,r,s,t),c(n,s,r,t),c(n,r,a,t*.67),c(a,s,n,t*.78)}if(v)Ut({variant:e,detail:b,r:m,tri:c,bar:g});else if(u){let f=w?new pt(.348,b?5:1):new ht(.31,b?32:14,b?22:9),d=f.attributes.position;for(let o=0;o<d.count;o++){let i=d.getX(o),t=d.getY(o),a=d.getZ(o),r=w?1+.16*Math.cos(17.27*i+3.1*e)*Math.sin(29*t-7*a)+.091*Math.cos(27*a+19*i):1;l==="drop"&&(r=.9+i*.91),d.setXYZ(o,i*(l==="drop"?1.65:1),t*r,a*r)}return f.computeVertexNormals(),f}else if(P)if(l==="crescent")for(let f=0;f<20;f++){let d=(f/20-.5)*Math.PI*1.35,o=((f+1)/20-.5)*Math.PI*1.35,i=a=>[(Math.cos(a)-.42)*.28-.073,Math.sin(a)*.43,0],t=a=>[(Math.cos(a)-.42)*.54,Math.sin(a)*.54,0];c(t(d),t(o),i(d),.97),c(i(d),t(o),i(o),.82)}else{let f=l==="star"?x.variant===13?5:x.variant===28?7:9:18,d=l==="star"?.57:.44,o=(i,t,a=0)=>[Math.cos(i*Math.PI*2/f)*t,Math.sin(i*Math.PI*2/f)*t,a];for(let i=0;i<f;++i){let t=o(i,.18),a=o(i+.5,d),r=o(i+1,.18),s=o(i+.64,.18,.116),n=o(i+.64,.18,-.116);c(t,a,s,.91),c(t,n,a,.91),c(r,s,a,.63),c(r,a,n,.63),c(t,r,s,.43),c(t,n,r,.43)}}else if(M)qt(x.head??(x.variant===17?"bolt":"hawk"),m.lod??0,{tri:c,bar:g});else if(y)g({ax:-.68,bx:-.24,ay:.058,by:.068,az:.058,bz:.068,sides:8,material:.16}),g({ax:-.72,bx:-.63,ay:.092,by:.092,az:.092,bz:.092,sides:8,material:.78}),g({ax:-.27,bx:-.18,ay:.27,by:.25,az:.081,bz:.055,sides:8,material:.82}),g({ax:-.18,bx:.12,ay:.13,by:.162,az:.051,bz:.041,sides:4,material:.63}),g({ax:.12,bx:.77,ay:.162,by:.001,az:.041,bz:.001,sides:4,material:.88});else if(h){g({ax:-.68,bx:-.31,ay:.055,by:.23,az:.04,bz:.18,sides:6,material:.47}),g({ax:-.31,bx:.94,ay:.23,by:.001,az:.18,bz:.001,sides:6,material:.83});for(let f of[-1,1])k([-.31,0],[-.61,f*.29],[.16,0],.115,.62),k([-.18,0],[-.29,f*.21],[.59,0],.072,.96)}else{let f=l==="dagger"||l==="needle",d=l==="spike"||l==="shard"||l==="thorn",o=d?.256:l==="needle"?.045:f?.123:.161,i=f?.51:d?.55:.84;if(g({ax:-i,bx:-.16,ay:.025,by:o,az:.025,bz:o*.7,sides:d?6:4,material:.49}),g({ax:-.16,bx:i,ay:o,by:.002,az:o*.7,bz:.002,sides:d?6:4,material:.76}),!d&&l!=="needle"){g({ax:-.38,bx:-.24,ay:.069,by:.081,az:.069,bz:.081,sides:8,material:.12});for(let t of[-1,1])k([-.18,0],[-.34,t*.29],[.2,0],.079,.8)}if(l==="thorn"||l==="spike")for(let t=0;t<4;t++){let a=t%2?1:-1;k([-.29+.085*t,0],[-.39+.08*t,a*(.26+.032*t)],[.18,0],.087,.86)}}let z=new dt;return z.setAttribute("position",new H(T,3)),z.setAttribute("uv",new H(A,2)),z.computeVertexNormals(),z}function St(m){let{r:e,variant:x,guide:l,body:v,shape:h,gates:y,sword:b,ice:P,knife:u,film:w,detail:M,spin:T,round:A,stone:c,arrow:g,point:k,part:z,toon:f,paint:d,natural:o}=m,i=b?x===12?1.57:x===20?1.44:1.75:g?.75:P?.94:u?.77:h==="spear"||h==="lance"?.84:.535,t=At(m);k&&t.computeBoundingBox();let a=k?t.boundingBox.max.x*(f&&!l?1.13:1):0;z(t,1,`
    vec3 loc=travel(phase),dir=forward(phase);
    vec3 side=normalize(cross(dir,vec3(.0,.0,1.)));
    vec3 up=cross(side,dir);
    ${y?`
      vec3 launch=${l?"dir":"actorTarget.w>.5?dir:normalize(vec3(-.69+.14*cos(angle),-.54,.67))"};
      float depart=smoothstep(.001,.27,phase);
      dir=normalize(mix(launch,dir,depart));
      loc+=launch*unit*.61*(1.-depart)*(1.-actorTarget.w);
      side=normalize(cross(dir,vec3(.0,.0,1.)));
      up=cross(side,dir);
    `:""}
    float tilt=clock*${T?"13.5":c?"4.2":k?".69":"1.4"}+seq;
    ${b?"tilt=.12*sin(seq+clock*2.9);":""}
    float c=cos(tilt),s=sin(tilt);
    mat3 turn=${T?"mat3(vec3(c,s,0.),vec3(-s,c,0.),vec3(0.,0.,1.))":"mat3(vec3(1.,0.,0.),vec3(0.,c,s),vec3(0.,-s,c))"};
    mat3 basis=mat3(dir,-side,up)*turn;
    float factor=unit*life*(1.+.19*charge)*${f?"1.25":d?"1.12":o?".86":"1."};
    ${y?"factor*=1.32;":""}
    vec3 local=position;
    ${g&&v.variant===17?"local.yz*=1.46;local.y+=.063*sin(9.*local.x+clock*5.)*(1.-actorTarget.w*smoothstep(.57,.75,local.x));":""}
    ${f&&!l?"local.xy*=vec2(1.13,1.);":""}
    ${k?`
      if(actorTarget.w>.5){
        local.x-=${a.toFixed(5)};
        factor*=.52+.48*smoothstep(.0,.32,phase);
      }${l?`else local.x-=${i.toFixed(3)}*smoothstep(.15,.83,phase);`:""}`:""}
    vec3 P=loc+basis*local*factor;
    vLocal=position;vNormal=normalMatrix*basis*normal;
    vec4 mv=modelViewMatrix*vec4(P,1.);
    vEye=-mv.xyz;
    vis=life;
    ${k?"if(actorTarget.w>.5&&dt<.18399)vis=0.;":""}
    gl_Position=projectionMatrix*mv;
  `,`
    vec3 V=normalize(vEye);
    vec3 N=normalize(vNormal);
    float facing=abs(dot(N,V));
    float spec=pow(max(0.,dot(N,normalize(vec3(-.25,.36,.91)))),28.);
    float edge=pow(1.-facing,2.);
    vec2 grid=(vLocal.xy+vec2(.4,.51)*vLocal.z)*6.1+variant;
    float light=dot(N,normalize(vec3(-.21,.71,.67)))*.5+.5;
    float ore=${M?"cloud(grid+clock*.31)":"grain(grid)"};
    float grain2=${w?"cloud(grid*5.+ore*1.7)":d?"grain(vec2(grid.x,grid.y*5.))":"grain(grid*3.)"};
    float line=exp(-abs(ore-.51)*34.);
    float intensity=.31+.44*light+.28*edge;
    ${A?`
      float spinNoise=cloud(grid*.69+vec2(1.,.51)*clock+grain2*1.26);
      intensity=.28+.64*spinNoise+.28*line+.31*edge;
      ${c?"intensity=.03+.24*light+.54*line+.28*grain2+.31*edge;":""}
      ${h==="shadow"?"intensity=.084+.81*edge+.23*line;":""}
    `:"intensity=.83*coord.x+.26*light+.33*edge+.23*grain2-.18;"}
    ${f?"intensity=mix(.18,.84,step(.49,light))+.11*step(.81,light);intensity=mix(intensity,.017,step(.79,edge));":""}
    ${d?"intensity=.76*intensity+.37*smoothstep(.35,.76,grain2);":""}
    col=heat(intensity+spec*.36)+c2*(spec*.42+edge*.25);
    ${P?`
      vec3 frostColor=mix(vec3(.012,.13,.52),vec3(.53,.87,1.),sat(light*.64+spec+line*.29));
      col=frostColor*(.26+coord.x*.79)+vec3(.17,.43,.84)*edge+col*.038;
    `:""}
    ${u?`
      vec3 metal=mix(vec3(.065,.13,.21),vec3(.87,.94,1.),light*light);
      col=vLocal.x<-.18?col*.49:metal+c2*(.11+.65*spec)+edge*.29;
    `:""}
    ${e.payload==="rock"?`
      float fissure=smoothstep(.46,.93,line)*(.5+grain2);
      col=vec3(.031,.024,.021)+vec3(.14,.11,.08)*light+col*.12+c1*(fissure+.16*edge);
    `:""}
    ${b?`
      // The planes of the fuller, spine and cutting edge each reflect a
      // different band of a virtual studio sky. Use two-sided face normals
      // since the mirrored sections have opposite winding.
      vec3 n=dot(N,V)<0.?-N:N;
      vec3 R=reflect(-V,n);
      float mat=coord.x;
      float sunBand=pow(max(0.,dot(R,normalize(vec3(-.2,.53,.73)))),17.);
      float stripe=pow(.5+.5*cos(R.y*8.4+R.z*2.7+vLocal.x*1.1),5.);
      float brushed=grain(vec2(vLocal.x*19.,vLocal.y*361.+vLocal.z*46.));
      float sheen=sat(.21+.53*R.y+.27*R.z+.17*stripe+.36*sunBand+.09*brushed);
      float fire=pow(.5+.5*sin(vLocal.x*7.1-clock*6.8+vState.w*3.1),7.);
      float ridge=step(.0,vLocal.y);
      vec3 shade=mix(vec3(.016,.022,.038),vec3(.22,.31,.43),sheen);
      vec3 ivory=mix(vec3(.22,.26,.36),vec3(.81,.89,1.),sheen);
      vec3 yellow=mix(c1,c2,.19);
      vec3 gold=mix(c0*.33,yellow,.29+.57*sheen)+c2*(.22*stripe+.43*sunBand);
      vec3 gem=variant<15.?vec3(.17,.007,.5):variant<25.?vec3(.0,.28,.36):vec3(.59,.006,.052);
      if(mat<1.5)col=shade*.31;
      else if(mat<2.5)col=yellow*(1.16+.86*fire)+c2*.21;
      else if(mat<3.5)col=mix(gold*.66,shade,.43);
      else if(mat<4.5){
        col=mix(shade,ivory,.19+.52*ridge+.19*sheen);
        if(variant>25.)col=mix(shade*.72,col,.29);
        if(variant<15.)col=mix(col,gold,.19);
        col+=vec3(.11,.15,.22)*stripe+c2*sunBand*.38;
      }
      else if(mat<5.5)col=ivory*(.87+.28*(1.-ridge))+c2*(.14+.27*fire);
      else if(mat<6.5)col=gold*1.18;
      else if(mat<7.5)col=mix(c0*.28,gold,.32+.27*stripe);
      else if(mat<8.5)col=gem*(.26+2.42*sheen+1.6*fire)+vec3(.42,.63,1.)*pow(stripe,4.)*.52;
      else if(mat<9.5)col=mix(vec3(.012,.008,.013),c0*.27,brushed);
      else col=gold*.91+c2*(.11+.18*sheen);
      col+=c2*.17*pow(1.-facing,3.);
      ${f?"col=mix(vec3(.045,.018,.006),floor(col*5.+.42)*.2,step(.18,facing));":""}
      ${d?"col*=.73+.54*step(.48,sheen);":""}
    `:""}
    ${g?`
      vec3 nn=faceforward(N,-V,N);
      vec3 reflection=reflect(-V,nn);
      float polish=pow(sat(.5+.5*reflection.y),6.)+.27*pow(sat(.5+.5*reflection.x),4.);
      float fibre=grain(vec2(vLocal.x*4.,vLocal.y*245.+vLocal.z*103.));
      vec3 shaft=mix(c0*.33,vec3(.19,.084,.036),fibre)*(.5+light);
      vec3 steel=mix(vec3(.048,.09,.16),vec3(.76,.87,.94),sat(light*.79+polish));
      steel+=c2*(.22+spec)*coord.x+edge*c1*.7;
      float gold=step(.73,coord.x);
      float feathers=1.-step(-.4,vLocal.x);
      col=mix(shaft,mix(steel,mix(c1,c2,.4)*(.74+light),feathers),step(.29,coord.x));
      col=mix(col,mix(c1,c2,.24+.46*light)*(1.+polish),gold);
      col+=c2*step(.91,coord.x)*(.23+.62*spec);
      ${v.variant===17?"col=mix(c0*.28,c1,.23+edge*.69)+c2*(line+pow(facing,6.)*.92);":""}
    `:""}
    ${o?"col=mix(col,vec3(dot(col,vec3(.24,.68,.08))),.24)*.73;":""}
  `,{order:5})}function Ct({gates:m,part:e,toon:x,paint:l,natural:v}){m&&e(new D(1,1),1,`
      vec3 center=travel(0.);
      float load=(clock-start)/norm-.009*seq;
      float open=smoothstep(.0,.118,load)*(1.-smoothstep(.192,.416,dt));
      float radius=(1.34+.033*sin(clock*4.+seq))*unit*open;
      vec4 mv=modelViewMatrix*vec4(center,1.);
      mv.xy+=position.xy*2.*radius*length(modelViewMatrix[0].xyz);
      vis=open;
      gl_Position=projectionMatrix*mv;
    `,`
      float a=atan(p.y,p.x+.0001);
      float u=a/tau+.5;
      float s0=clock*1.31+vState.w*7.;
      vec2 m=vec2(cos(a+s0),sin(a+s0));
      float vort=cloud(m*4.+d*4.5+s0*.72);
      float volume=cloud(m*9.1+s0*1.62+vort*1.47+d*14.);
      float edge=d-.69+.042*(vort-.51);
      float field=1.-smoothstep(.54,.727,d);
      float rim=exp(-abs(edge)*93.);
      float flare=exp(-abs(edge)*13.);
      float rail=exp(-abs(d-.56)*145.)+exp(-abs(d-.77)*162.);
      float ticks=step(.84,fract(u*84.+s0*.74))*smoothstep(.57,.61,d)*(1.-smoothstep(.64,.67,d));
      float tooth=abs(fract(u*12.+s0*.13)-.5);
      float diamond=exp(-abs(.26*tooth+abs(d-.766)-.069)*133.);
      float swirl=exp(-abs(volume-.53)*18.)*field*smoothstep(.29,.64,d);
      float glyph=ticks*.34+rail*.45+.69*diamond;
      float heat0=rim+flare*vort*.87+glyph+swirl*.38;
      col=mix(vec3(.011,.003,.001),c0*.27,volume)+heat(.14+heat0)*heat0;
      alpha=sat(.87*field+flare*.55+glyph+.86*rim);
      ${x?`
        float rays=abs(fract(u*8.+s0*.16)-.5);
        float prism=step(abs(d-.83+.33*rays),.041);
        float edgeInk=step(abs(d-.57),.048);
        alpha=step(d,.612)+prism;
        col=heat(.068+prism*.76+edgeInk*.72+.11*step(.25,fract(6.*d+s0)));
      `:l?`
        float brush=grain(vec2(u*19.,d*48.+s0))*.59+vort*.41;
        float sweep=step(abs(d-.64),.034+.18*brush);
        alpha=.74*field+.83*sweep;
        col=heat(.18+.19*vort+sweep*(.29+brush*.59));
      `:v?`
        alpha=sat(.21*field+.71*flare+.42*swirl);
        col=heat(.21+.21*vort+.36*swirl+.47*flare);
      `:""}
    `,{order:1})}function Vt({r:m,gates:e,film:x,detail:l,electric:v,arrow:h,point:y,density:b,part:P,toon:u,paint:w,natural:M}){let T=u||M?2:w?4:Math.max(3,Math.round(4*b));P(new D(1,1,m.lod>=2?28:l?86:46,1),T,`
    float knot=uv.x;
    float previous=(dt-.184)/.515-knot*${u?".43":M?".34":w?".632":".52"};
    float z=progress(previous);
    vec3 loc=travel(z),dir=forward(z);
    ${h?"loc-=dir*unit*(.42+.96*smoothstep(.15,.83,z))*(1.-smoothstep(.62,.724,dt));":""}
    float rad=order0>0.?(.14+.09*hash(order0+seq)):.0;
    float theta=tau*order0/${T}.+clock*5.+knot*10.+variant;
    float reach=sin(knot*3.141592);
    vec3 offs=vec3(.04*sin(theta*1.23),cos(theta),sin(theta));
    if(variant==17.){
      float branch=mod(order0,2.)*2.-1.;
      float fracture=hash(floor(knot*27.)+floor(clock*19.)+seq)-.5;
      loc.yz+=vec2(branch,.66*cos(theta))*reach*(.32+.22*fracture);
    }else if(variant==26.||variant==14.){
      loc.y-=reach*(.47+.28*sin(theta+seq));
      loc.z+=reach*sin(theta*.51)*.39;
    }else if(variant==12.||variant==20.||variant==29.){
      loc.yz+=unit*reach*offs.yz*(.22+.12*sin(21.*knot+seed));
    }else if(variant==0.||variant==1.){
      loc.y+=reach*(.14+.26*hash(floor(19.*knot)+seq+order0));
    }
    loc+=rad*unit*reach*offs*(.93+.26*chaos*sin(knot*14.-clock*4.));
    loc.xz+=wind*.068*knot*knot;
    loc.y+=knot*knot*.33*chaos*sin(4.5*clock+seq);
    ${v?"loc+=reach*(hash(floor(knot*33.)+seq+floor(clock*13.))-.5)*vec3(.14,.29,.2);":""}
    vec4 mv=modelViewMatrix*vec4(loc,1.);
    vec2 side=(modelViewMatrix*vec4(dir,.0)).yx*vec2(-1.,1.);
    side/=max(.001,length(side));
    float size=unit*(order0<.5?${y?".172":".331"}:.061)*(1.-knot*.93);
    ${h?"size*=.66;":""}
    if(variant==17.)size*=1.68;
    if(variant==0.||variant==1.)size*=2.38*(.81+.38*sin(theta));
    if(variant==14.||variant==26.)size*=1.8;
    ${e?"size*=1.55;":""}
    ${w?"size*=1.53;":u?"size*=1.32;":M?"size*=.76;":""}
    mv.xy+=side*(uv.y*2.-1.)*size*length(modelViewMatrix[0].xyz);
    vis=smoothstep(-.02,.054,previous)*(1.-smoothstep(.95,1.05,previous))
      *(1.-smoothstep(.684,.91,dt))*(1.-smoothstep(.33,1.,knot));
    ${h?"vis*=.63;":""}
    vState.w=order0;
    gl_Position=projectionMatrix*mv;
  `,`
    float f=coord.x;
    float q=abs(p.y);
    float flame=exp(-q*6.);
    ${x?`
      float scroll=cloud(vec2(f*6.41-clock*3.7,p.y*2.7+variant));
      float eddy=cloud(vec2(f*12.7-clock*4.1,p.y*6.3+scroll*2.21*chaos));
      float dist=abs(p.y+.48*(scroll-.5)*chaos);
      float tip=exp(-dist*26.);
      float trail=exp(-dist*(3.+1.86*f));
      float incandescence=smoothstep(.21,.76,eddy)*(1.-smoothstep(.11,.96,q));
      float vein=exp(-abs(eddy-.53)*24.)*trail;
      float core=.53*trail+.42*vein+.39*tip+.51*incandescence;
      col=heat(core+.21+tip*.61);
      alpha=(core+.19*trail+tip*.69)*(.88+.21*scroll);
      if(vState.w>.5)alpha*=.61;
      if(variant==17.){
        float prong=exp(-19.*abs(dist-.31));
        col=mix(c1,c2,sat(prong+tip));alpha=(prong*.94+tip+trail*.22)*(.63+.77*scroll);
      }else if(variant==14.||variant==26.){
        col=mix(c0*.22,c1,smoothstep(.12,.87,dist));
        col+=c2*exp(-abs(dist-.58)*19.);
        alpha=(1.-smoothstep(.48,.97,dist))*smoothstep(.12,.56,eddy);
      }else if(variant==0.||variant==1.){
        col=mix(c0*.38,c1*1.32,scroll)+c2*pow(max(0.,eddy),4.);
        alpha*=.4+1.3*smoothstep(.29,.64,eddy);
      }
    `:w?`
      float plumes=grain(vec2(f*6.6-clock*2.21,p.y*18.+variant));
      float brush=abs(p.y+(grain(vec2(f*6.-clock,p.y*.31))-.5)*.49);
      float dry=step(brush,.53+.4*plumes);
      float hot=smoothstep(.32,.68,plumes)*dry;
      col=heat(.23+.61*hot+.39*flame+.25*coord.y);
      alpha=dry*(.23+.6*plumes)+flame*.16;
    `:u?`
      float line=step(q,.74);
      col=heat(.21+.41*step(q,.49)+.39*step(q,.16));
      alpha=line;
    `:`
      float s=cloud(vec2(f*7.-clock,p.y*2.4));
      alpha=pow(max(0.,1.-q),1.41)*s*.86;
      col=heat(.46+flame*.31+.21*s);
    `}
  `,{order:3})}function Dt({flight:m,guide:e,guard:x,film:l,detail:v,density:h,part:y,toon:b,paint:P,natural:u}){y(new D(1,1),3,`
    vec3 pos=travel(order0<.5?0.:order0<1.5?phase:1.);
    float radius=order0<.5?.71+charge:order0<1.5?.86:1.04+impact*1.95;
    radius*=unit*${u?".71":b?".64":"1."};
    vis=order0<.5?charge:order0<1.5?life*.71:step(.699,dt)*pow(1.-impact,2.1);
    ${e?"if(endData.w>.5&&order0>1.5)vis=0.;":""}
    vec4 mv=modelViewMatrix*vec4(pos,1.);
    mv.xy+=position.xy*2.*radius*length(modelViewMatrix[0].xyz);
    ${x?"if(order0>1.5)vis*=.54;":""}
    vState.x=order0;
    gl_Position=projectionMatrix*mv;
  `,`
    float halo=pow(max(.0,1.-d),3.);
    float rim=exp(-abs(d-.56)*135.);
    float flare=exp(-abs(p.y)*93.-abs(p.x)*4.);
    float spark=exp(-abs(p.x)*94.-abs(p.y)*7.);
    float pulse=exp(-d*11.);
    float contact=step(1.5,vState.x);
    float castPulse=1.-step(.5,vState.x);
    ${b?`
      float flash=step(abs(p.x*p.y)*12.+d,.65);
      alpha=.17*halo+flash*.72+step(abs(d-.55),.026)*(contact+castPulse);
      col=heat(.87);
    `:`
      float a=atan(p.y,p.x+.00001);
      float rays=pow(grain(vec2(67.*sin(a),71.*cos(a))),5.)*contact*halo;
      float seal=rim*(.57+.39*sin(a*29.+clock*8.))*castPulse;
      alpha=(pulse*.89+halo*.37+seal*.62+rays+(.51*flare+.19*spark)*(castPulse+contact))*(1.-smoothstep(.86,1.,d));
      col=heat(.47+pulse*.78+.31*flare+.48*seal+.15*halo);
    `}
  `,{order:4,additive:!b}),y(new D(1,1),1,`
    vec3 center=travel(1.);
    float rad=unit*(.06+sqrt(impact)*1.61);
    vec4 mv=modelViewMatrix*vec4(center,1.);
    if(actorTarget.w<.5&&(${e?"false":"formation>2.5&&formation<3.5||formation>.5&&formation<1.5"})){
      center.y=.088;
      center.xz+=position.xy*rad*2.;
      mv=modelViewMatrix*vec4(center,1.);
    }else{
      mv.xy+=position.xy*rad*2.*length(modelViewMatrix[0].xyz);
    }
    vis=smoothstep(.0,.08,impact)*(1.-smoothstep(.28,1.,impact));
    ${x?"vis*=.25;":""}
    gl_Position=projectionMatrix*mv;
  `,`
    float grain1=${v?"cloud(p*7.+variant+clock*.7)":"grain(p*6.+clock)"};
    float off=abs(d-.77+(grain1-.5)*${b?".012":".187"});
    float light=exp(-off*29.);
    col=heat(.29+.81*light+.31*grain1);
    alpha=${b?"step(off,.04)":"(.62*light+smoothstep(.39,.73,grain1)*.34)*(1.-smoothstep(.71,.95,d))"};
  `,{order:4});let w=Math.max(12,Math.round((l?126:P?64:u?76:32)*h*Math.min(1,13/m.length)));y(new D(1,1),w,`
    float k=seq*211.+order0;
    float a=hash(k+17.);
    float b=hash(k+7.);
    float c=hash(k+2.);
    float d=hash(k+47.);
    float yaw=tau*a;
    vec3 axis=normalize(vec3(cos(yaw),2.*b-1.,sin(yaw)));
    vec3 source;
    vec3 velocity;
    float size=.028+.044*pow(c,2.);
    if(order0<${(w*.36).toFixed(2)}){
      float f=impact;
      velocity=axis*(.84+2.35*d);
      velocity.y+=.91;
      source=travel(1.)+unit*f*velocity;
      source.y-=unit*f*f*.98;
      source.xz+=.057*f*f*wind;
      vis=step(.699,dt)*(1.-smoothstep(.0,.97,f));
      ${e?"if(endData.w>.5)vis=0.;":""}
      size*=1.33;
    }else if(order0<${(w*.5).toFixed(2)}){
      float f=sat((.227-dt)*4.);
      source=travel(0.)+unit*axis*f*(.4+1.23*d);
      velocity=-axis;
      vis=charge;
    }else{
      float trailAge=(.061+.43*a);
      float past=(dt-.184)/.515-trailAge;
      float prior=progress(past);
      source=travel(prior);
      velocity=source-travel(prior+.01);
      velocity=normalize(velocity+axis*.02);
      source+=unit*axis*(.09+trailAge*(.42+.7*d));
      source.xz+=.18*wind*trailAge;
      source.y+=trailAge*(1.27*d-.36);
      vis=smoothstep(-.025,.068,past)*(1.-smoothstep(.95,1.07,past))*(1.-smoothstep(.67,.92,dt));
      vis*=1.-trailAge*1.48;
    }
    vec4 mv=modelViewMatrix*vec4(source,1.);
    vec2 heading=(modelViewMatrix*vec4(velocity,0.)).xy;
    heading/=max(.01,length(heading));
    vec2 side=vec2(-heading.y,heading.x);
    float elongate=${b?"1.":P?"1.25+d*2.3":"1.+d*d*3.61"};
    mv.xy+=(position.x*side+position.y*heading*elongate)*size*unit*length(modelViewMatrix[0].xyz)*${b?"1.63":"1."};
    vState.x=c;
    gl_Position=projectionMatrix*mv;
  `,`
    float core=${b?"step(abs(p.x)+abs(p.y),.82)":"exp(-4.51*p.x*p.x-3.1*p.y*p.y)"};
    alpha=core*1.19;
    col=heat(.51+.36*vState.x+.5*core);
  `,{order:7,additive:!b})}function Ve(m,e){let x=Math.max(0,Math.min(29,Math.trunc(e.variant??0))),l=N(e),v=it(e),h=R(e),y=U(e,l),b=h?$t(m,e,y):null,P=Q(e),{shape:u}=P,w=rt(e),M=w&&P.native,T=e.payload==="icicle",A=e.payload==="dagger",c=e.style==="cinematic",g=c||e.style==="natural",k=["disk","star","crescent"].includes(u),z=["orb","drop","stone","lava","shadow"].includes(u),f=u==="stone"||u==="lava",d=x===10||x===11,o=!M&&(u==="arrow"||u==="bolt"),i=!k&&!z,t=e.density??1,a=L=>({value:L}),r=e.colors||["#992300","#ff901c","#fff0ad"],s={clock:a(0),wind:a(new ft),start:a(0),gap:a(0),number:a(1),formation:a(1),duration:a(3),chaos:a(e.turbulence??1),variant:a(x),seed:a((e.seed||e.id||1001)*.61803%29),c0:a(new I(r[0])),c1:a(new I(r[1])),c2:a(new I(r[2]))},n=e.style==="toon",p=e.style==="stylized",$=e.style==="natural",q=Pt(e,{guide:v,gates:w,film:c}),{layers:S,part:C}=Tt(m,s,{guide:v,gates:w,chart:y,flight:l},q),V={r:e,variant:x,guide:v,body:P,shape:u,gates:w,sword:M,ice:T,knife:A,film:c,detail:g,spin:k,round:z,stone:f,arrow:o,point:i,part:C,toon:n,paint:p,natural:$,electric:d,density:t,flight:l,guard:h};St(V),Ct(V),Vt(V),Dt(V),kt(C,e,{guard:h,gates:w});let G=["fan","line","helix","rain","swarm","orbit"];return(L,It=0,Bt=0)=>{let Z=Math.max(1,Math.min(F,Math.round(e.count||1))),K=Math.max(.16,e.duration||3),jt=Math.min(.25,Math.max(0,e.interval||0));b?.(L),s.number.value=Z,s.gap.value=jt,s.clock.value=L,s.duration.value=K,s.formation.value=Math.max(0,G.indexOf(e.pattern)),s.wind.value.set(It,Bt);for(let[X,Lt]of S)X.visible=L>=0&&L<K&&(!X.userData.afterContact||L>=l[0].hit),X.geometry.instanceCount=Z*Lt}}export{Ve as volley};
