var ne=`
  vec3 q=p;
  q.xz+=.15*sin(vec2(5.,3.)*q.y+uClock);
  vec3 f=warp(q*2.35-vec3(.3,1.2,.18)*uClock);
  float d=length(q*vec3(1.,1.16,1.)+f*.42);
  float billow=.68-d+.32*f.y+.09*f.x;
  float opacity=smoothstep(-.13,.14,billow);
  float sun=saturate(.48+.42*f.z+.18*q.y+.15*sin(8.*q.x-4.*q.y));
  vec3 rgb=mix(dark,light,pow(sun,1.6));
  rgb=mix(rgb,accent,flash*exp(-2.2*d)*1.5);
  return vec4(rgb,opacity*3.8);`,ie=`
  float d=length(p);
  vec3 q=p;
  q.xy=spin(q.xy,uClock*.72-1.6*d);
  vec3 n=warp(q*3.6+vec3(0.,-.64*uClock,uClock*.37));
  float shell=.61-d+.17*n.r+.08*n.g;
  float veins=1.-smoothstep(.01,.08,abs(n.r+.47*n.g));
  float m=smoothstep(-.04,.05,shell);
  float curl=pow(max(0.,1.-abs(n.b+.14)*2.8),3.);
  vec3 rgb=mix(dark,mid,smoothstep(-.09,.07,shell));
  rgb=mix(rgb,high*1.98,smoothstep(.09,.24,shell+.23*n.b));
  rgb+=high*(veins*.63+curl*.65)*smoothstep(-.08,.12,shell);
  float rays=max(0.,n.b+.24)*(1.-smoothstep(.46,.69,d-.14*n.x));
  return vec4(rgb,11.*m+1.4*rays);`,ce=`
  float depth=p.x;
  float r=length(p.zy);
  float a=atan(p.y,p.z+.00001);
  float arc=a+side*2.9*uClock+depth*4.-r*4.5;
  vec3 n=warp(vec3(cos(arc),sin(arc),r+depth)*2.2+vec3(0.,0.,-uClock));
  float radius=.54+.21*depth+.12*n.y;
  float shell=abs(r-radius-.11*n.z);
  float f=1.-smoothstep(.01,.159,shell);
  float bands=pow(.5+.5*sin(6.*arc+9.*n.x),3.);
  float fray=smoothstep(.18,.7,.5+n.z);
  vec3 color=side>0.?vec3(.06,.68,.49):vec3(.085,.29,.95);
  vec3 rgb=mix(.045*color,color*.81,f)+vec3(.62,.95,1.)*(bands+.21*fray)*f;
  return vec4(rgb,7.3*f*(.24+fray)*(1.-smoothstep(.38,.93,abs(depth))));`,le={steam:`vec3 light=vec3(1.09,1.3,1.5),accent=vec3(1.8,1.22,.7);
    float flash=1.-smoothstep(.04,.45,phase);`+ne,dust:`vec3 light=vec3(.34,.48,.69),accent=vec3(2.,.84,.22);
    float flash=1.-smoothstep(.02,.37,phase);`+ne,haze:`vec3 light=high*.58,accent=mid;
    float flash=.1;`+ne,sun:ie,storm:ie,crystal:ie,gates:ce,horizon:`
    float r=length(p.xy),d=length(p);
    if(d<.335)return vec4(.0003,.0009,.003,170.);
    vec2 polar=spin(p.xy,(1.6*uClock+1.5)*.8+3.1/(r+.04));
    vec3 n=warp(vec3(polar*4.3,p.z*4.-uClock*.44));
    float torus=length(vec2(r-.39-.04*n.x,p.z*1.42));
    float rings=exp(-92.*abs(torus-.024));
    float ribbons=pow(.5+.5*sin(42.*r+6.*n.g+3.*uClock),3.);
    float dust=(1.-smoothstep(.08,.51,torus))*(.4+ribbons)*smoothstep(-.38,.29,n.y);
    vec3 rgb=mix(vec3(.023,.037,.13),vec3(.54,.77,1.4),ribbons+.28*n.z);
    return vec4(rgb+vec3(2.4,2.1,2.)*rings,14.*rings+4.4*dust);`,breaker:`
    float h=p.y*.5+.5;
    float u=saturate((h-.095)*1.22);
    float a=atan(p.z,p.x+.00001)+yaw;
    float r=length(p.xz);
    float head=smoothstep(0.,.56,phase)*1.12;
    float curl=smoothstep(.55,1.,u);
    float path=turns*u*6.28318+.18*sin(u*7.-uClock*2.);
    float arc=sin(.5*(a-path));
    float radial=.66-.34*u+.16*curl;
    vec3 n=warp(vec3(p.x*3.,u*6.-1.9*uClock,p.z*3.));
    float shell=length(vec2(r-radial+.086*n.y,arc*.32+.042*n.x));
    float strength=smoothstep(.0,.11,head-u)*(1.-smoothstep(.6,.98,phase)*(1.-smoothstep(.05,.69,u)));
    float crest=.17+.062*sin(u*4.7)+.055*n.r;
    float fill=smoothstep(-.03,.034,crest-shell)*strength*smoothstep(.05,.14,h)*(1.-smoothstep(.84,.98,h));
    float vein=pow(1.-saturate(abs(n.b-.43*n.r)*2.),6.);
    float top=smoothstep(.13,.21,shell+.055*n.y);
    vec3 rgb=mix(dark,mid,.38+.32*n.x+.24*sin(8.*u-1.65*uClock));
    rgb=mix(rgb,high*(.82+.24*n.y),saturate(top*.29+vein*.39+.21*curl));
    rgb+=vec3(1.,.51,.18)*pow(u,3.)*sin(phase*3.14159)*.52;
    return vec4(rgb,fill*10.);`,collision:`
    float age=smoothstep(.02,.24,phase);
    float compress=smoothstep(.54,.74,phase);
    float explosion=smoothstep(.75,.99,phase);
    vec3 q=p;
    q.x+=.052*sin(uClock*6.)*(1.-compress);
    float r=length(q.yz);
    vec3 n=warp(vec3(q.yz*3.7,abs(q.x)*2.8+uClock*2.4));
    float radius=(.59-.31*abs(q.x))*(1.-compress*.83)*age;
    float impact=max(abs(q.x)-.56,r-radius)+.17*n.y;
    float nova=length(q)-(.065+.18*compress+.68*explosion+.06*n.x);
    float f=1.-smoothstep(-.05,.08,min(impact,nova));
    float edge=saturate(.28+.7*n.b+.46*r);
    vec3 hot=mix(vec3(2.4,.76,.19),vec3(1.32,.126,.024),edge);
    vec3 cold=mix(vec3(.28,1.3,2.2),vec3(.14,.08,1.4),edge);
    vec3 rgb=mix(hot,cold,smoothstep(-.09,.09,q.x+.11*n.x));
    rgb+=vec3(1.,.89,.58)*(3.1*exp(-17.*abs(q.x))+.54*n.r+2.6*explosion);
    return vec4(rgb,f*6.2);`,mantle:`
    vec3 n=warp(p*vec3(4.,2.,4.)-vec3(0.,2.8*uClock,0.));
    float h=.5+.5*p.y;
    float r=length(p.xz+.14*n.xy);
    float fire=1.-smoothstep(.04,.22,abs(r-.52+.21*n.x)+.14*h);
    vec3 rgb=mix(vec3(.9,.06,.008),vec3(2.8,1.17,.23),saturate(.96-h+.52*n.y));
    return vec4(rgb,fire*4.*smoothstep(-.91,-.37,p.y)*(1.-smoothstep(.05,.96,p.y+.53*n.z))*(1.-smoothstep(-.2,.23,p.z)));`,ion:`
    vec3 n=warp(vec3(p.xy*3.,p.z*8.-uClock*4.));
    float d=length(p.xy+.36*n.xy);
    float s=1.-smoothstep(.14,.7,d);
    return vec4(mix(mid,high,s*s*.46),s*(.47+.35*n.z)*(1.-smoothstep(.68,.98,abs(p.z))));`,fault:`
    float r=length(p.xz);
    vec3 n=warp(p*5.-uClock);
    float d=abs(r-.72+.16*n.x);
    float h=.34+.32*n.g+.25*sin(23.*atan(p.z,p.x+.00001));
    float a=(1.-smoothstep(.03,.24,d))*smoothstep(-.7,-.5,p.y)*(1.-smoothstep(-.38,h+.05,p.y));
    return vec4(mix(mid,high,saturate(.41+.67*n.x)),a*3.);`,glass:`
    vec3 n=warp(vec3(p.xy*3.,p.z-uClock));
    float f=abs(length(p.xy)-.55+.05*n.y);
    float k=1.-smoothstep(.01,.07,abs(p.z+.08*n.x));
    float pulse=1.-smoothstep(.0,.08,abs(length(p.xy)-fract(phase*3.)));
    return vec4(mix(mid,high,saturate(.4+n.x)),k*(.3+1.3*pulse+2.*exp(-14.*f))*(1.-smoothstep(.56,.8,length(p.xy))));`,script:`
    vec3 n=warp(vec3(spin(p.xy,uClock*.58)*4.,p.z*3.));
    float f=abs(length(p.xy)-.57+.064*n.b);
    return vec4(mix(mid,high,.45+.37*n.g),exp(-9.*f-5.*abs(p.z))*(.85+.9*n.x));`,edge:`
    vec3 n=warp(p*3.+vec3(uClock*2.,0.,0.));
    float d=length(p.xy+.08*n.xy);
    float f=abs(d-.54+.09*n.y);
    return vec4(mix(mid,high,saturate(.42+n.r)),(1.-smoothstep(.35,.8,d))*exp(-7.*abs(p.z)-9.*f)*4.);`};var L={stone:4280421,ice:15923711,stoneGlow:1319474,warmTrail:16751138,coldTrail:6473983,flash:5504987,warm:16751926,cold:6082303},U=(s,e,o)=>{let t=Math.max(0,Math.min(1,(o-s)/(e-s)));return t*t*(3-2*t)};function re(s,e){let o=e.medium;if(!["ice","intercept","recoil","wake","collision","fault","splinters","ion","glass","lance"].includes(o))return null;let{T:t,group:x}=s,n=s.jumpRng(524),D=Math.ceil((o==="ice"?28:o==="collision"?112:84)*s.lodFactor),Y=Array.from({length:D},()=>[n(),n(),n(),n()]),M=o==="collision"||o==="fault"||o==="splinters",$=M?new t.DodecahedronGeometry(1):new t.OctahedronGeometry(1),W=o==="lance"||o==="glass"||o==="wake"&&parseInt(s.palette[1].slice(1,3),16)>154,_=new t.MeshStandardMaterial({roughness:M?.74:.18,metalness:M?.15:.32,color:M?L.stone:L.ice,flatShading:!0,emissive:M?L.stoneGlow:W?L.warmTrail:L.coldTrail,emissiveIntensity:M?.38:.77}),m=new t.InstancedMesh($,_,D);m.frustumCulled=!1,m.name="kinetic-"+o,m.instanceMatrix.setUsage(t.DynamicDrawUsage),x.add(m);let h=o==="recoil"?new t.Mesh(new t.TorusGeometry(1,.047,8,56),new t.MeshBasicMaterial({color:L.flash,transparent:!0,depthWrite:!1,blending:t.AdditiveBlending})):null;h&&(h.name="palm-pressure",x.add(h));let A=new t.Object3D,V=new t.Vector3,q=new t.Vector3,E=new t.Vector3,Q=new t.Vector3(0,0,1),v=new t.Vector3,Z=new t.Vector3,K=o==="glass"?new t.Quaternion().setFromEuler(new t.Euler(-(e.pitch??0)*Math.PI/180,(e.yaw??0)*Math.PI/180,0,"YXZ")):null,se=new t.Color,l=new t.Color(L.warm),w=new t.Color(L.cold);M||m.setColorAt(0,w);let a=Array.from({length:10},()=>new t.Vector3),z=new t.Vector3,B=new t.Vector3,ee,p,b=(r,u,i,g,ae,R)=>{let I=u&&s.anchors?.sample?.(u,Math.max(0,i));return I?x.worldToLocal(r.fromArray(I)):r.set(g,ae,R)};function N(r,u){let i=u.tScene??r,g=Math.min(1,Math.max(0,r/s.duration)),ae=U(0,.055,g)*(1-U(.79,1,g));if(b(V,e.from,i,-4,1.3,0),b(q,e.to,i,4,1.3,0),o==="recoil"&&b(V,e.palm,i,0,1.4,0),o!=="wake"&&ee===r&&p===i&&z.equals(V)&&B.equals(q))return;if(ee=r,p=i,z.copy(V),B.copy(q),o==="wake")for(let P=0;P<a.length;P++){let G=P/9*e.trailSpan;b(a[P],e.from,i-G,Math.sin((i-G)*3)*3,1.35,Math.cos((i-G)*3)*2)}let R=(g-.59)/.41;h&&(h.position.copy(V),h.position.x-=Math.max(0,R)*1.15,h.rotation.y=Math.PI*.5,h.scale.setScalar(.08+.68*U(0,1,R)),h.material.opacity=U(0,.14,R)*(1-U(.56,1,R)));let I=0;for(let P=0;P<D;P++){let[G,S,F,f]=Y[P],oe=Math.PI*2*G,H=Math.cos(oe),X=Math.sin(oe),y=A.position,j=.08,d=.02,O=.5;if(o==="ice"){let c=(g-.26*G)/.72;if(c<0||c>=1)continue;y.set((.8-c)*e.length,1.18+e.radius*(S-.5)*2.1,e.radius*(f-.5)*2.6),v.set(-1,(.5-S)*.16,(.5-f)*.18),d=(.028+.065*F)*Math.sin(Math.PI*c),j=d*(4+7*f),O=0}else if(o==="intercept"){let c=P%2,J=(g-(c?.815:.475))*s.duration;if(E.lerpVectors(V,q,c?.64:.5),E.y+=c?.45:-.02,J<0){let C=1+J/(.38+S*.13);if(C<=0||P%4>1)continue;y.lerpVectors(q,E,C),y.y+=X*(1-C)*.65,y.z+=H*(1-C)*.98,v.subVectors(E,q),d=.029*Math.sin(C*Math.PI),j=d*12,O=0}else{let C=J/(.44+.32*F);if(C>=1)continue;v.set(H,X,f*2-1).normalize(),y.copy(E).addScaledVector(v,(2+5*S)*C),y.y-=1.1*C*C,d=(.018+.046*f)*(1-C),j=d*8,O=f>.19?1:0}}else if(o==="wake"){let c=Math.min(8,Math.floor(f*9)),k=f*9-c;y.lerpVectors(a[c],a[c+1],k),v.subVectors(a[c],a[c+1]),y.y+=X*f*e.width-.21*f*f,y.z+=H*f*e.width,d=e.width*(.01+.045*F)*(1-.67*f),j=d*(1.5+4*S),O=W?1:0}else if(o==="glass"){let c=g-(e.impactAt??.43)-S*((e.lastImpactAt??.61)-(e.impactAt??.43));if(c<0||c>.27)continue;let k=c/.27;v.set(H,X,.08+.56*F).normalize().applyQuaternion(K),y.copy(v).multiplyScalar((.32+k)*e.radius),y.y-=k*k*.27,d=(.01+.033*f)*(1-k),j=d*3,O=S>.43?1:0}else if(o==="recoil"){if(R<=0)continue;y.copy(V).addScaledVector(v.set(-1.3,H,X),R*(.43+.75*F)),d=(1-R)*.025,j=d*6,O=0}else if(M){let c=o==="collision"?.54:.045,k=(g-c-.13*F)/(1-c);if(k<=0)continue;o==="collision"?E.lerpVectors(V,q,.5):E.set(0,0,0),v.set(H,.17+1.6*S,X);let J=o==="fault"?e.maxRadius:o==="collision"?10:4,C=o==="fault"?.17+.84*F:k*(.49+.96*f);y.copy(E).addScaledVector(v,J*C),y.y=E.y+Math.max(0,(o==="fault"?2.9:6.8)*k*(1.44-k*1.72)*(S+.24)),d=(.05+.24*F)*U(0,.09,k)*(1-U(.69,1,k)),j=d*(.54+1.15*G)}else{let c=o==="lance"?U(.08,.24,g):1;y.lerpVectors(V,q,f*c),v.subVectors(q,V),Z.set(Math.cos(oe+i*6),X,Math.sin(oe+i*6)),y.addScaledVector(Z,(o==="lance"?e.radius:e.width)*(.5+F*1.7)),d=(o==="lance"?.008:.015)*(1+S)*U(.085,.18,g),j=d*(3+11*F),O=o==="lance"?1:0}d<=0||(M?A.rotation.set(3*G+i*f,4*f+i*S,5*S+3*i*F):v.lengthSq()>1e-6?A.quaternion.setFromUnitVectors(Q,v.normalize()):A.quaternion.identity(),A.scale.set(d,d*(.5+.65*f),j).multiplyScalar(ae),A.updateMatrix(),m.setMatrixAt(I,A.matrix),M||m.setColorAt(I,se.copy(w).lerp(l,O)),I++)}m.count=I,I&&(te(m.instanceMatrix,I),m.instanceColor&&te(m.instanceColor,I))}function te(r,u){r.clearUpdateRanges(),r.addUpdateRange(0,u*r.itemSize),r.needsUpdate=!0}return{update:N,dispose(){m.removeFromParent(),m.dispose(),_.dispose(),$.dispose(),h&&(h.removeFromParent(),h.geometry.dispose(),h.material.dispose())}}}var pe=`
  varying vec3 vEye,vExit;
  void main(){
    vExit=position;
    vEye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;function ue(s){let e=s.T,o=s.jumpRng(617),t=new Uint8Array(1024*32*4);for(let n=0;n<t.length;n++)t[n]=o()*255;let x=new e.Data3DTexture(t,32,32,32);return x.minFilter=x.magFilter=e.LinearFilter,x.wrapS=x.wrapT=x.wrapR=e.RepeatWrapping,x.needsUpdate=!0,x}var he=(s,e)=>`
  uniform highp sampler3D fieldMap;
  uniform mat4 modelViewMatrix,projectionMatrix;
  uniform float phase,opacity,uClock,offset,side,yaw,turns;
  uniform vec3 dark,mid,high;
  varying vec3 vEye,vExit;
  float saturate(float x){return clamp(x,0.,1.);}
  vec2 spin(vec2 p,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*p;}
  vec3 flow(vec3 p){return texture(fieldMap,(p+offset)/32.).xyz-.5;}
  vec3 warp(vec3 p){
    vec3 n=flow(p);
    vec3 m=flow(p*2.35+2.18*n+vec3(0.,uClock*.4,0.));
    return n+.58*m+.30*flow(p*5.73+1.79*m+2.1*n);
  }
  vec4 field(vec3 p){
    ${le[s]}
  }
  void main(){
    vec3 ray=normalize(vExit-vEye);
    vec3 inv=1./(ray+.000001);
    vec3 plane=min((-1.-vEye)*inv,(1.-vEye)*inv);
    float start=max(0.,max(plane.x,max(plane.y,plane.z)));
    float stepSize=max(.00001,length(vExit-vEye)-start)/float(${e});
    vec3 delta=ray*stepSize;
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec3 p=vEye+ray*start+delta*(.35+.3*jitter);
    vec3 first=p;
    vec4 sum=vec4(0.);
    for(int i=0;i<${e};i++,p+=delta){
      float edge=max(abs(p.x),max(abs(p.y),abs(p.z)));
      vec4 f=field(p);
      float a=1.-exp(-max(0.,f.a)*stepSize*(1.-smoothstep(.88,1.,edge)));
      if(sum.a<.036)first=p;
      sum+=(1.-sum.a)*vec4(f.rgb*a,a);
      if(sum.a>.987)break;
    }
    if(sum.a*opacity<.005)discard;
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(first,1.);
    gl_FragDepth=.5+.5*clip.z/clip.w;
    gl_FragColor=vec4(sum.rgb/max(sum.a,.0001),sum.a*opacity);
  }`,T=(s,e,o)=>{let t=Math.max(0,Math.min(1,(o-s)/(e-s)));return t*t*(3-2*t)},fe=new Set(["sun","storm","crystal","steam","dust","haze","horizon","gates","mantle"]);function ye(s,e,o){let{T:t,group:x}=s,n=e.medium,D=fe.has(n)||n==="ice"?null:o(s,e),Y=re(s,e);if(!Object.hasOwn(le,n))return{update(l,w){D?.update(l,w),Y?.update(l,w)},dispose(){D?.dispose(),Y?.dispose()}};let M=ue(s),$=new t.BoxGeometry(2,2,2);$.computeBoundingSphere();let W=()=>new t.Vector3,_=W(),m=W(),h=W(),A=W(),V=new t.Vector3(1,0,0),q=new t.Vector3(0,0,1),E=["sun","storm","crystal","breaker","collision","mantle","gates"].includes(n),Q=l=>new t.Color(s.palette[l]);function v(l){let w={fieldMap:{value:M},uClock:{value:0},phase:{value:0},opacity:{value:0},side:{value:l},offset:{value:s.seed%409/23},dark:{value:Q(0)},mid:{value:Q(1)},high:{value:Q(2)},yaw:{value:(e.yaw??0)*Math.PI/180},turns:{value:e.turns??1}},a=s.material({vertex:pe,fragment:he(n,[46,34,22,14][s.lod]),uniforms:w,side:t.BackSide,transparent:!0,depthWrite:!1,blending:t.NormalBlending}),z=new t.Mesh($,a);return z.name="volume-"+n,z.renderOrder=n==="breaker"?6:n==="glass"||n==="script"?2:8,x.add(z),{mesh:z,uniforms:w,side:l}}let Z=n==="gates"?[v(-1),v(1)]:[v(1)],K=(l,w,a)=>{if(!l)return!1;let z=s.anchors?.sample?.(l,a)??s.anchors?.get?.(l);return z?(x.worldToLocal(w.fromArray(z)),!0):!1};function se(l,w={}){D?.update(l,w),Y?.update(l,w);let a=Math.max(0,Math.min(1,l/s.duration)),z=w.tScene??l,B=T(0,.32,a),ee=T(0,.09,a)*(1-T(.73,1,a)),p=e.radius??e.maxRadius??1;for(let{mesh:b,uniforms:N,side:te}of Z){let r=b.position,u=b.scale;r.set(0,0,0);let i=ee;switch(n){case"steam":case"dust":case"haze":{let g=p*(.23+1.64*T(0,.68,a));r.set(.22*p*Math.sin(a*3.1),e.rise*a*.72,.24*p*a),u.set(g,g*.93,g),i*=Math.min(1,e.density);break}case"sun":case"storm":case"crystal":r.y=1.3,u.setScalar(p*(.09+1.57*T(0,.87,a))),i=T(0,.05,a)*(1-T(.88,1,a));break;case"horizon":r.y=1.4,u.setScalar(e.coreRadius*3.2*(.04+T(0,.44,a))),b.rotation.set(.15,.16*Math.sin(l*2),-.24);break;case"gates":r.set(0,1.4,te*e.separation*(.18+.32*B)),u.set(e.vortexDepth*.41,e.vortexRadius*1.27,e.vortexRadius*1.27).multiplyScalar(.16+.84*B);break;case"breaker":u.set(p*1.5,e.coilHeight*.67,p*1.5),r.y=e.coilHeight*.54,i*=.84;break;case"mantle":u.set(p*1.65,p*2.15,p*1.65).multiplyScalar(.31+B*.69),r.y=p*.79,i*=.74;break;case"ion":case"collision":case"edge":{K(e.from,_,z)||_.set(-3,1.4,0),K(e.to,m,z)||m.set(3,1.4,0),h.subVectors(m,_);let g=Math.max(.001,h.length());r.lerpVectors(_,m,n==="edge"?T(0,.65,a):n==="collision"?e.clashRatio+.06*Math.sin(a*Math.PI*6):.5),n==="ion"?(b.quaternion.setFromUnitVectors(q,h.normalize()),u.set(e.width*4,e.width*4,g*.55)):n==="collision"?(b.quaternion.setFromUnitVectors(V,h.normalize()),u.setScalar(e.sphereRadius*(1.9+1.46*T(.72,.96,a))),i=T(0,.16,a)*(1-T(.93,1,a))):(b.quaternion.setFromUnitVectors(q,h.normalize()),u.set(p*1.7,p*1.7,p*.55));break}case"fault":u.set(p*1.15,2.4,p*1.15).multiplyScalar(.08+.92*B),r.y=u.y*.5;break;case"glass":case"script":u.set(p*1.56,p*1.56,p*.56).multiplyScalar(.09+.91*B),b.rotation.set((e.pitch??(e.tiltX??90)-90)*Math.PI/180,(e.yaw??e.tiltY??0)*Math.PI/180,0,"YXZ");break}N.uClock.value=l,N.phase.value=a,N.opacity.value=i,b.visible=i>.001,b.visible&&E&&(x.localToWorld(A.copy(r)),s.emitLight({position:A.toArray(),color:s.palette[1],intensity:i*u.x*6,distance:8+u.x}))}}return{update:se,dispose(){D?.dispose?.(),Y?.dispose();for(let{mesh:l}of Z)l.removeFromParent(),l.material.dispose();$.dispose(),M.dispose()}}}export{pe as a,ue as b,ye as c};
