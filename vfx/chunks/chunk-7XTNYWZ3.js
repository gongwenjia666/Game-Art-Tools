import{b as E,c as N}from"./chunk-XORA44DK.js";import{J as $,d as R}from"./chunk-2IJQVXZP.js";import{D as W,Ea as U,O as Y,da as S,f as _,fa as G,ga as L,i as j,m as B,p as I,x as O}from"./chunk-NWZ6C47M.js";import{a as k,e as V,g as C}from"./chunk-Z6D47EXR.js";function D(a){let e=new Uint8Array(131072),s=typeof a=="function"?a:null,y=s?0:a|0;for(let r=0;r<256;r++){let d=r*512,w=(r-17&255)*512+1;for(let i=0;i<256;i++){let v=s?s():(y=C(y))>>>24;e[d+2*i]=e[w+2*(i-37&255)]=v}}return e}function F(a){let e=new G(a,256,256,O);return e.magFilter=e.minFilter=I,e.wrapS=e.wrapT=B,e.needsUpdate=!0,e}function Z(a){return{noise:F(D(a)),random:V(a,16)}}function le(a){return F(D(()=>a()*256))}var J=`
  float slab(sampler2D source,vec3 p){
    vec3 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    vec2 samplePair=texture2D(source,(i.xy+f.xy+i.z*vec2(37.,17.)+.5)/256.).rg;
    return mix(samplePair.x,samplePair.y,f.z);
  }
  float billow(sampler2D source,vec3 p){
    const mat3 shear=mat3(.00,.8,.60,-.8,.36,-.48,-.60,-.48,.64);
    vec3 tilted=shear*p*2.15+11.7;
    return .57*slab(source,p)+.29*slab(source,tilted)+.14*slab(source,shear*tilted*2.17);
  }
`;function ie(a,e,s,y,{cataclysm:r=!1}={}){if(!s.length)return;let d=Math.max(0,Math.min(3,e.lod|0)),i=e.quality==="eco"||e.style==="toon"||e.style==="stylized"?5:[13,10,7,5][d],v=e.element==="Fire",m=["Ice","Water","Air"].includes(e.element),h=["Shadow","Cosmos"].includes(e.element),p=["Metal","Earth"].includes(e.element)&&!r,u=E(new U(2,2)),t=(o,l)=>u.setAttribute(o,new L(new Float32Array(s.flatMap(l)),4));t("eventAt",({point:o,at:l})=>[...o,l]),t("pulse",({power:o,ground:l},q)=>[Math.sqrt(o),l?1:0,((e.seed||e.id)+q*31.7)%73,r?.32:l?.38:.235]),u.instanceCount=s.length;let x=o=>({value:o}),[z,g,n]=e.colors.map(o=>x(new Y(o))),c={ink:z,mid:g,tip:n,atlas:x(y),phase:x(0),wind:x(new W),curl:x(e.turbulence??1)},b=`
    varying vec3 observer,through;
    varying vec4 state;
    uniform vec2 wind;
    uniform float phase,curl;
  `,M=$({transparent:!0,depthWrite:!1,uniforms:c,vertex:b+`
      attribute vec4 eventAt,pulse;
      void main(){
        float age=(phase-eventAt.w)/pulse.w;
        if(age<=.0||age>=1.){
          gl_Position=vec4(3.,3.,1.,1.);
          return;
        }
        float travel=1.-exp(-4.2*age);
        float extent=pulse.x*(.12+travel)*${r?"4.46":"2.82"};
        vec3 o=eventAt.xyz;
        o.xz+=wind*(.044+.19*age)*age*age;
        o.y+=extent*(.14*age+.11*pulse.y);
        vec4 mv=modelViewMatrix*vec4(o,1.);
        float scale=length(modelViewMatrix[0].xyz);
        vec3 offset=vec3(position.xy*extent*scale,0.);
        mat3 toLocal=transpose(mat3(modelViewMatrix))/scale;
        float compensation=min(1.59,1.+.82*pow(scale*extent/max(.01,length(mv.xyz)),2.));
        mv.xyz+=compensation*offset;
        observer=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        observer=(observer-o)/extent;
        through=toLocal*mv.xyz;
        state=vec4(age,pulse.y,pulse.z,o.y/extent);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:b+J+`
      uniform vec3 ink,mid,tip;
      uniform sampler2D atlas;
      ${R}
      void main(){
        float age=state.x,earth=state.y;
        vec3 ray=normalize(through);
        // Intersect in characteristic radii. Avoid far-camera cancellation
        // by measuring the closest point instead of subtracting squared terms.
        vec3 radii=vec3(.99,mix(.92,.69+.26*age,earth),.99);
        vec3 ro=observer/radii,rd=normalize(ray/radii);
        float centre=-dot(ro,rd);
        vec3 closest=ro+rd*centre;
        float bound=1.-dot(closest,closest);
        if(bound<=0.)discard;
        float span=sqrt(bound);
        float first=max(-span,-centre);
        float last=span;
        float floorY=-state.w/radii.y;
        if(rd.y>.00001)first=max(first,(floorY-closest.y)/rd.y);
        if(rd.y<-.00001)last=min(last,(floorY-closest.y)/rd.y);
        if(last<=first)discard;
        float stepSize=(last-first)/float(${i});
        float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        float t=first+stepSize*(.18+.64*dither);
        float fuel=exp(-age*${v?"3.15":p?"6.5":"4.25"});
        float flowScale=2.84+age*.82;
        vec3 shift=vec3(state.z,-age*2.96,age*.36);
        float shellPower=pow(max(.0,1.-age),3.);
        vec3 total=vec3(0.);
        float trans=1.;
        for(int i=0;i<${i};i++,t+=stepSize){
          vec3 q=closest+rd*t;
          float d=length(q);
          vec3 advect=q*flowScale+shift;
          vec2 crossSection=vec2(length(q.xz)-.61,q.y-.077*earth);
          float toroid=length(crossSection);
          float f=slab(atlas,advect*.91);
          vec3 eddy=q*(f-.5)*curl;
          float high=${i>6?"billow(atlas,advect+eddy*2.72)":"slab(atlas,advect*1.53+eddy*2.72)"};
          float n=.46*f+.54*high;
          float chips=slab(atlas,advect*2.19+.67*eddy);
          n+=.21*(chips-.5);
          float rim=.59+.89*(n-.5)-d;
          float front=.19+(n-.5)*.69-toroid;
          float mask=max(rim,mix(-.29,front,earth));
          float mass=smoothstep(-.116,.165,mask)*(1.-smoothstep(.73,1.,d));
          float fire=unit((1.04-.93*d+1.67*(n-.51))*fuel);
          float shell=exp(-abs(mask-.027)*26.)*unit(n+.14);
          float density=(.61+.82*chips)*mass*${p?"3.2":"2.52"}+shell*.79;
          float alpha=1.-exp(-density*stepSize);
          float light=unit(.41-.41*q.x+.46*q.y+(n-.5)*.92);
          vec3 smoke=${p?"mix(vec3(.045,.033,.026),vec3(.334,.261,.181),light)":m?"mix(mid*.31,tip*.67,light)":"mix(ink*.28,mid*.31,light)"};
          vec3 scatter=smoke*(.46+.76*light)+tip*(.048+.34*shell)*light*light;
          vec3 burn=mix(mid,tip,smoothstep(.23,.66,fire))*fire*(1.12+3.6*fire+2.6*shell);
          burn+=mid*shell*shellPower*chips*2.7;
          ${h?"burn*=smoothstep(.19,.62,d);scatter*=.24+shell;":""}
          ${m?"burn+=tip*shell*.34;":""}
          total+=trans*alpha*(scatter+burn);
          trans*=1.-alpha;
        }
        float opacity=(1.-trans)*smoothstep(0.,.048,age)*(1.-smoothstep(.33,1.,age));
        if(opacity<.002)discard;
        vec3 col=total/max(.0001,1.-trans);
        ${e.style==="toon"?"col=floor(col*5.+.45)/5.;":""}
        gl_FragColor=vec4(col,opacity*${e.style==="natural"?".59":r?".92":".82"});
      }`}),f=new S(u,M);f.name="Impact front · volume",f.frustumCulled=!1,f.renderOrder=5,a.add(f);let A=K(a,e,s,c,d,r);return(o,l,q)=>{f.visible=!1;for(let T=0;T<s.length;T++){let{at:P,ground:X}=s[T];if(o>P&&o<P+(r?.32:X?.38:.235)){f.visible=!0;break}}A.visible=f.visible,c.phase.value=o,c.wind.value.set(l,q)}}function K(a,e,s,y,r,d){let w=Math.max(9,Math.round((d?196:74)*Math.sqrt(e.density??1)*(e.quality==="eco"?.49:1))),i=s.map(n=>Math.ceil(w*(.43+.4*n.power))),v=4*i.reduce((n,c)=>n+c,0),m=new Float32Array(v),h=new Float32Array(v),p=new Float32Array(v),u=k(e.seed),t=0;for(let n=0;n<s.length;n++){let{point:c,at:b,power:M,ground:f}=s[n],A=Math.sqrt(M),o=d?.32:f?.38:.235;for(let l=0;l<i[n];l++,t+=4)m[t]=c[0],m[t+1]=c[1],m[t+2]=c[2],m[t+3]=b,h[t]=A,h[t+1]=f?1:0,h[t+2]=o*(.61+u()*.39),h[t+3]=l*2.39996,p[t]=u(),p[t+1]=u(),p[t+2]=u(),p[t+3]=u()}let x=N({segX:[18,13,9,5][r],segY:1,count:m.length/4,attributes:{eventAt:[m,4],pulse:[h,4],scatter:[p,4]}}),z=$({uniforms:y,transparent:!0,side:_,depthWrite:!1,forceSinglePass:!0,blending:j,vertex:`
      attribute vec4 eventAt,pulse,scatter;
      uniform float phase,curl;
      uniform vec2 wind;
      varying vec4 traceData;
      void main(){
        float age=(phase-eventAt.w)/pulse.z-scatter.x*.094;
        if(age<.0||age>1.){
          gl_Position=vec4(3.,3.,1.,1.);
          return;
        }
        float tail=pow(scatter.z,4.);
        float d=max(.0,age-uv.x*(.031+.24*tail));
        float a=pulse.w+1.54*scatter.w;
        float slope=mix(-.83+1.77*scatter.y,.06+.93*scatter.y*scatter.y,pulse.y);
        vec3 axis=vec3(cos(a),0.,sin(a))*sqrt(max(.0,1.-slope*slope));
        axis.y=slope;
        float impulse=${d?"7.82":"4.66"}*pulse.x*(.47+.61*scatter.x);
        float force=exp(-2.87*d);
        float drop=${d?"5.83":"3.12"}*(.41+.76*scatter.x);
        vec3 p=eventAt.xyz+axis*impulse*(1.-force);
        p.y-=drop*d*d;
        p.xz+=wind*(.19+.52*scatter.y)*d*d;
        float wobble=sin(7.*d+scatter.w*13.);
        p.xz+=vec2(axis.z,-axis.x)*curl*.44*wobble*d;
        vec3 velocity=axis*(impulse*2.87*force);
        velocity.y-=2.*d*drop;
        vec2 screen=(mat3(modelViewMatrix)*velocity).xy;
        vec2 across=vec2(-screen.y,screen.x)/max(.0001,length(screen));
        float width=(.012+.033*scatter.w*scatter.w)*(1.-age*.71)*(1.12-.76*uv.x);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.xy+=across*width*position.y*length(modelViewMatrix[0].xyz);
        float envelope=smoothstep(.01,.08,age)*(1.-smoothstep(.16,1.,age))*smoothstep(-.04,.077,p.y);
        traceData=vec4(position.y,uv.x,scatter.w,envelope);
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform vec3 mid,tip;
      varying vec4 traceData;
      void main(){
        float s=traceData.y;
        float width=abs(traceData.x);
        float coverage=.21/(.21+.53*fwidth(width));
        float centre=exp(-width*width*11.);
        float core=(centre*.79+.21*exp(-width*width*3.))*coverage;
        float alpha=core*traceData.w*(1.-smoothstep(.0,.97,s));
        vec3 col=mix(mid,tip,smoothstep(.19,.89,traceData.z+.28*centre)*(1.-s));
        gl_FragColor=vec4(col*(.98+1.58*centre),alpha);
      }`}),g=new S(x,z);return g.name="Odpryski · smugi balistyczne",g.frustumCulled=!1,g.renderOrder=9,a.add(g),g}export{D as a,F as b,Z as c,le as d,J as e,ie as f};
