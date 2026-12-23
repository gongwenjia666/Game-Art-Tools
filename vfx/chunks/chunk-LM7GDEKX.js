import{J as Z}from"./chunk-2IJQVXZP.js";import{C as I,D as N,Da as j,F as l,Ha as G,O as W,R as X,Wa as R,ba as _,da as q,f as U,ga as S,h as B,i as M}from"./chunk-NWZ6C47M.js";function ee(x,e){let p=(e.impactX||0)*2,y=2.73+(e.impactY||0)*2,a=new l(p,y,Number.isFinite(e.impactZ)?e.impactZ:0),t=new l(0,0,1);if(!["impact","break"].includes(e.shieldMode))return{p:a,n:t};let o=new l,i=new X,u=x.attributes.position,f=x.index.array,m=new _(new l(p,y,11),new l(0,0,-1)),g=Number.isFinite(e.impactZ),v=1/0,s=-1/0,n=a.clone();for(let r=0;r<f.length;r+=3)if(i.a.fromBufferAttribute(u,f[r]),i.b.fromBufferAttribute(u,f[r+1]),i.c.fromBufferAttribute(u,f[r+2]),!g&&m.intersectTriangle(i.a,i.b,i.c,!1,o))o.z>s&&(n.copy(o),s=o.z,i.getNormal(t));else if(s===-1/0){i.closestPointToPoint(a,o);let d=o.distanceToSquared(a);d<v&&(n.copy(o),v=d,i.getNormal(t))}return t.lengthSq()<.1&&t.set(0,0,1),t.dot(new l(n.x,n.y-2.2,n.z*1.8))<0&&t.negate(),!g&&t.z<0&&t.negate(),{p:n,n:t}}var h=`
  uniform float seconds,span,reach,stamp;
  uniform vec3 ink,middle,pearl;
  uniform vec2 gust;
  varying vec4 settings;
  varying vec3 posView,localCoord;
  float noise1(float x){return fract(sin(x*1.39+stamp)*313.26);}
  float cap(float x){return clamp(x,0.,1.);}
  const float TAU=6.28318530718;
`,O=`
  attribute vec4 originTime,axisPower;
  attribute float order;
  vec3 axisX(vec3 n){
    return normalize(cross(abs(n.y)>.96?vec3(1.,0.,0.):vec3(0.,1.,0.),n));
  }
  void submit(vec3 world){
    posView=(modelViewMatrix*vec4(world,1.)).xyz;
    gl_Position=projectionMatrix*vec4(posView,1.);
  }
`,H=h+O+`
  void main(){
    float t=seconds-originTime.w;
    float x=noise1(order),y=noise1(order+9.3),z=noise1(order*3.4+45.7);
    float power=axisPower.w,age=t-.124*y*y;
    float life=.5+.68*y+.28*min(1.59,power);
    if(age<0.||age>life){gl_Position=vec4(0.,0.,-2.,1.);return;}
    vec3 n=axisPower.xyz,u=axisX(n),v=cross(n,u);
    float turn=TAU*x;
    vec3 ray=u*cos(turn)+v*sin(turn);
    float arc=1.38*z-.46;
    vec3 direction=normalize(ray+n*arc);
    float force=(1.1+4.4*y)*pow(power,.69);
    vec3 speed=direction*force;
    speed.y+=.88;
    float flight=1.-exp(-2.16*age);
    vec3 center=originTime.xyz+speed*(flight*.76)*reach;
    center.xz+=gust*.077*age*age;
    center.y-=3.78*age*age;
    float opacity=smoothstep(.0,.034,age)*(1.-smoothstep(.41,1.,age/life));
    opacity*=smoothstep(.03,.24,center.y)*(1.-smoothstep(.936,1.,seconds/span));
    float size=(.016+.103*z*z)*(.59+.45*power)*sqrt(opacity);
    float a=turn+age*(z*8.-4.);
    vec3 W=normalize(direction+.38*cos(a*3.)*n);
    vec3 U=axisX(W),V=cross(W,U);
    vec2 foot=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy*vec2(.91,.42);
    vec3 loc=W*(position.z*2.35)+U*foot.x+V*foot.y;
    localCoord=position;
    settings=vec4(opacity,age,x,y);
    submit(center+loc*size);
  }
`,J=h+`
  void main(){
    vec3 n=normalize(cross(dFdx(posView),dFdy(posView))+vec3(.000001));
    vec3 eye=normalize(-posView);
    float fres=pow(max(0.,1.-abs(dot(n,eye))),2.);
    float shine=pow(abs(dot(normalize(eye+vec3(-.31,.86,.54)),n)),21.);
    float seam=exp(-19.*min(abs(localCoord.x),abs(localCoord.y)));
    float core=exp(-settings.y*4.6);
    vec3 base=mix(ink,middle,.16+.52*abs(n.y)+.24*settings.w);
    vec3 c=base*(.58+1.3*fres)+pearl*(core*.83+.27*seam+shine*2.81);
    gl_FragColor=vec4(c,settings.x*.92);
  }
`,K=h+O+`
  void main(){
    float t=seconds-originTime.w;
    float power=axisPower.w;
    float u=cap(t/(.57+.32*power));
    if(u<=0.||u>=1.){gl_Position=vec4(-2.,-2.,0.,1.);return;}
    vec3 n=axisPower.xyz,U=axisX(n),V=cross(n,U);
    float a=(1.-exp(-u*3.8))*reach;
    float front=(.94+1.52*power)*a;
    float warp=sin(dot(position,vec3(4.,12.,7.))+order-4.*u);
    warp+=.57*sin(dot(position,vec3(12.,-7.,15.))+2.*u+order);
    warp+=.27*cos(29.*position.y+12.*position.z-3.*u);
    vec3 d=U*position.x+V*position.y+n*position.z*.69;
    vec3 at=originTime.xyz+(d*(1.+warp*.066*u)+n*.16)*front;
    at.xz+=gust*.046*u*u;
    localCoord=position;
    settings=vec4(u,power,warp,smoothstep(.0,.14,at.y));
    submit(at);
  }
`,L=h+`
  void main(){
    float t=settings.x;
    vec3 n=normalize(cross(dFdx(posView),dFdy(posView))+vec3(.00001));
    float shell=1.-abs(dot(normalize(-posView),n));
    float thickness=smoothstep(.08,.99,shell);
    float folds=sin(18.*localCoord.z+settings.z*1.47+t*7.)*.5+.5;
    float lobe=exp(-abs(localCoord.z-.07-.055*settings.z)*13.);
    float spark=pow(folds,6.)*thickness;
    float scattering=.21*shell+.34*lobe+.43*thickness+spark*.55;
    float life=smoothstep(.0,.052,t)*(1.-smoothstep(.11,.96,t));
    float exposure=settings.y*life*settings.w*(1.-smoothstep(.936,1.,seconds/span));
    vec3 col=mix(ink,middle,.47+.41*folds)+pearl*(.32*spark+.76*lobe+.26*thickness);
    gl_FragColor=vec4(col,cap(scattering*exposure*.73));
  }
`;function oe(x,e,p,y){let a=e.quality==="eco"?3:e.lod|0;if(!p.length)return()=>{};let t=I.clamp(e.spall??1,0,2)*(e.density??1)*[1,.74,.46,.24][a],o=s=>({value:s}),[i,u,f]=e.colors.map(s=>o(new W(s))),m={...y,seconds:o(0),stamp:o((e.seed??e.id)%101*.013),gust:o(new N),span:o(e.duration),reach:o(e.shockRadius??1),ink:i,middle:u,pearl:f},g=[];function v(s,n,r,d,c){let C=[],P=[],z=[],D=0;for(let{point:T,n:V,at:k,power:F}of p){let E=c?1:Math.round((18+51*F)*t);for(let A=0;A<E;A++)C.push(...T,k*e.duration),P.push(...V,F),z.push(D++)}let b=new R().copy(n);n.dispose(),b.instanceCount=z.length;for(let[T,V,k]of[["originTime",C,4],["axisPower",P,4],["order",z,1]])b.setAttribute(T,new S(new Float32Array(V),k));let Y=Z({uniforms:m,transparent:!0,side:U,forceSinglePass:!0,depthWrite:!1,blending:c?M:B,vertex:r,fragment:d}),w=new q(b,Y);w.frustumCulled=!1,w.name=s,w.renderOrder=c?6:7,x.add(w),g.push(w)}return a<3&&v("Compression shell",new G(1,[48,32,20][a],[28,20,12][a]),K,L,!0),t>0&&v("Refractive spall",new j(1),H,J,!1),(s,n,r)=>{let d=p.some(c=>s>=c.at*e.duration&&s<c.at*e.duration+1.86);for(let c of g)c.visible=d;m.seconds.value=s,m.gust.value.set(n,r)}}export{ee as a,oe as b};
