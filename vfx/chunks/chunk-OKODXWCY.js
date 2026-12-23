import{d as b}from"./chunk-EFVB4ZRY.js";import{a as _,c as q}from"./chunk-XRMZZSG4.js";import{c as u}from"./chunk-XORA44DK.js";import{J as V}from"./chunk-2IJQVXZP.js";import{C as g,D as h,Ea as S,F as T,N as M,O as P,da as k,f as z}from"./chunk-NWZ6C47M.js";import{a as y}from"./chunk-Z6D47EXR.js";var p=i=>({value:i}),C=`
  uniform float age,offset,fade;
  uniform vec2 momentum;
  uniform vec3 hot;
  float waterDepth(vec2 p){
    return offset-p.x+.074*sin(6.*p.y)+.045*sin(15.*p.y);
  }
  float wet(vec2 p){return smoothstep(-.09,.09,waterDepth(p));}
`;function x(i,e,n,{uniforms:r,vertex:s,fragment:l},t){let a=V({uniforms:r,chunks:["hash21_a","noise2d","tau"],vertex:C+s,fragment:C+l,side:z,transparent:!0,depthWrite:!1,forceSinglePass:!0}),o=new k(n,a);return o.frustumCulled=!1,o.name=e,o.renderOrder=t,i.add(o),o}function W(i,e){return x(i,"Tidal boundary",new S(4.6,4.6),{uniforms:e,vertex:`
    varying vec2 ground;
    void main(){
      ground=position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(ground.x,0.,ground.y,1.);
    }`,fragment:`
    varying vec2 ground;
    void main(){
      float r=length(ground),d=waterDepth(ground);
      if(r>2.3||d<-.21)discard;
      float time=max(age,0.);
      float rings=r*23.-time*19.;
      float grain=noise(ground*vec2(12.,37.)+vec2(age*.19,age*1.22));
      float ripple=noise(ground*vec2(6.,16.)+grain*.19-age*.24);
      float depth=d+.021*sin(ground.y*29.-age*3.2)+.066*(grain-.5);
      float power=smoothstep(.0,.075,age)*(1.-smoothstep(.59,1.98,age));
      float distanceToWave=r-(2.22-2.22*exp(-2.66*time))+.049*ripple;
      float crest=exp(-19.*abs(distanceToWave))*power;
      float wash=exp(-44.*abs(distanceToWave+.16))*power;
      float foam=smoothstep(.22,.75,grain+.24*sin(rings));
      float lip=exp(-18.*abs(depth));
      float reflections=smoothstep(.67,.99,ripple+.22*grain+.073*sin(rings));
      vec3 water=mix(vec3(.004,.016,.047),vec3(.041,.276,.371),clamp(.65*ripple+.31*power,0.,1.));
      vec3 ice=vec3(.69,1.08,1.39);
      water+=ice*(.085*reflections+lip*(.13+.54*foam)+crest*(.64+.65*foam)+wash*.33);
      water+=hot*exp(-2.3*r-3.1*abs(age))*(.51+1.49*reflections);
      float scorch=exp(-8.*abs(depth+.042))*step(0.,age)*exp(-time*1.23);
      float front=smoothstep(-.088,.036,depth);
      vec3 rock=vec3(.01,.014,.021)+hot*(.26+grain)*scorch;
      vec3 col=mix(rock,water,front);
      float alpha=max(.98*front,smoothstep(-.21,-.055,d)*power);
      gl_FragColor=vec4(col,alpha*fade*(1.-smoothstep(1.77,2.29,r)));
    }`},6)}function D(i,e,n,r){let s=n.flatMap(t=>[t.angle,t.wet]),l=u({count:n.length,segX:r?13:14,segY:r?6:14,attributes:{sector:[s,2]}});return x(i,"Shore crown",l,{uniforms:e,vertex:`
    attribute vec2 sector;
    uniform float span;
    varying vec3 water;
    varying vec3 viewPoint;
    varying float energy;
    void main(){
      float v=uv.y,a=sector.x+span*(uv.x-.5);
      vec2 dir=vec2(cos(a),sin(a));
      float momentumGain=.92+.22*dot(dir,momentum);
      float k=.5+.5*sin(a*6.+.61*sin(a*13.));
      float flute=.55+.43*k+.128*sin(a*17.)+.052*sin(61.*a);
      float h=max(0.,age-.012);
      float lift=clamp(h*(3.92-3.45*h),0.,1.);
      float reach=1.-exp(-h*3.22);
      float lip=.78*pow(v,3.)*lift;
      float r=.37+.73*reach+.11*v*reach+lip*flute-.14*sin(v*4.)*lift;
      float roll=a+.12*sin(4.*a+v*4.)*v*lift;
      vec2 edge=vec2(cos(roll),sin(roll))*r+momentum*(.21*lift*v*v);
      float y=sin(v*1.87)*lift*flute*momentumGain*.96;
      vec3 p=vec3(edge.x,y,edge.y);
      vec4 view=modelViewMatrix*vec4(p,1.);
      viewPoint=view.xyz;
      water=vec3(a,v,k);
      energy=wet(dir*.77)*(.67+.33*sector.y)*smoothstep(.014,.09,age)*(1.-smoothstep(.48,1.12,h));
      gl_Position=projectionMatrix*view;
    }`,fragment:`
    varying vec3 water;
    varying vec3 viewPoint;
    varying float energy;
    void main(){
      if(energy<.012)discard;
      float u=water.x,v=water.y;
      vec2 p=vec2(sin(u),cos(u));
      float n=noise(p*27.+v*3.-age*4.);
      float f=noise(p*84.+v*12.+.73*n);
      float lace=n*.68+.41*f;
      float open=smoothstep(.17,.48,lace+.49-v*v*.66);
      float froth=smoothstep(.62,1.05,.44*lace+.74*v);
      float rim=exp(-26.*abs(v-.92+.11*n));
      vec3 normal=normalize(cross(dFdx(viewPoint),dFdy(viewPoint)));
      float edge=pow(1.-clamp(abs(dot(normal,normalize(-viewPoint))),0.,1.),2.);
      float glint=pow(abs(dot(normal,normalize(vec3(.72,.19,.68)))),9.);
      float bubbles=smoothstep(.62,.95,noise(p*114.+v*38.-age*2.));
      vec3 col=mix(vec3(.005,.042,.109),vec3(.036,.4,.52),.61*edge+.47*n);
      col+=hot*(.035+.15*glint)*exp(-1.85*age);
      col+=vec3(.52,1.02,1.16)*(froth*.69+glint*.42+rim*.98+bubbles*.32);
      gl_FragColor=vec4(col,clamp(energy*open*(.6+.39*froth+.31*edge+.18*lace),0.,1.));
    }`},7)}function G(i,e,n){let r=y(n^813),s=530,l=[];for(let t=0;t<s;t++)l.push(r()*2*Math.PI,r(),r(),t%23===0?1:0);return x(i,"Salt spray and steam",u({count:s,attributes:{drop:[l,4]}}),{uniforms:e,vertex:`
    attribute vec4 drop;
    varying vec2 q;
    varying vec3 value;
    void main(){
      float a=drop.x,steam=drop.w,h=max(0.,age-.13*drop.y-.069*steam);
      vec2 dir=vec2(cos(a),sin(a));
      float wetness=wet(dir*.77);
      float r=.54+h*(1.11+1.96*drop.z);
      float y=h*(2.14+2.35*drop.y-4.1*h);
      float power=step(.02,y)*(1.-smoothstep(.49,1.19,h));
      float size=.004+.012*drop.z*drop.z;
      if(steam>.5){
        y=h*(.45+.53*drop.z);
        r=.29+drop.y*.58+h*.23;
        size=.23+h*.25;
        power=smoothstep(.03,.34,h)*(1.-smoothstep(.52,1.83,h))*.29;
      }
      vec2 edge=dir*r+momentum*h*(.42+.37*drop.y);
      vec4 eye=modelViewMatrix*vec4(edge.x,max(0.,y),edge.y,1.);
      eye.xy+=position.xy*vec2(1.,mix(1.48,.93,steam))*size*length(modelViewMatrix[0].xyz);
      q=position.xy;
      value=vec3(power*wetness,steam,a);
      gl_Position=projectionMatrix*eye;
    }`,fragment:`
    varying vec2 q;
    varying vec3 value;
    void main(){
      if(value.x<.006)discard;
      float d=length(q);
      vec3 col=vec3(.59,1.21,1.57)+hot*.42;
      float alpha=1.-smoothstep(.36,1.,d);
      if(value.y>.5){
        float n=noise(3.2*q+vec2(value.z,-age*1.66));
        float flow=noise(q*7.+2.*n+value.z);
        float cloud=.74*n+.26*flow;
        alpha=1.-smoothstep(.12,1.,d+.66*(.52-cloud));
        col=mix(vec3(.08,.14,.21),vec3(.83,.94,1.),cloud)+hot*(.54*exp(-age*2.7));
      }
      gl_FragColor=vec4(col,alpha*value.x*fade);
    }`},8)}function F(i,{shore:e,compact:n,seed:r,origin:s,axis:l,radius:t,hot:a}){let o=new M;o.name="Shoreline impact",o.position.set(s.x,.094,s.z),o.scale.setScalar(t),i.add(o);let m=q(e,n),c={age:p(0),offset:p(_(e)),fade:p(1),hot:p(a),momentum:p(l.normalize()),span:p(2*Math.PI/m.length)};W(o,c);let v=D(o,c,m,n),f=n?null:G(o,c,r);return(d,w)=>{o.visible=w>.001,v.visible=d>.012&&d<1.14,f&&(f.visible=d>0&&d<2.1),c.age.value=d,c.fade.value=w}}function Y(i,e){let n=e.shore??0;if(n<=-1)return()=>{};let r=e.cine.hit*e.duration,[s,,l]=b(e,e.cine.hit-.01),t=F(i,{shore:n,compact:e.lod>=2,seed:e.seed,origin:new T,axis:new h(-s,-l),radius:e.cine.radius*3.12,hot:new P(e.colors[1])});return a=>{let o=g.smoothstep(a/e.duration,.31,.52)*(1-g.smoothstep(a/e.duration,.91,1));t(a-r,o)}}function B(i,e,n,r){let{compact:s,shore:l=0}=e.config;if(l<=-1)return()=>{};let t=e.events.filter(c=>!c.index&&!c.groupWard);if(!t.length)return()=>{};let a=t[0],o=new h(a.landing.x-a.origin.x,a.landing.z-a.origin.z),m=F(i,{shore:l,compact:s,seed:a.seed,origin:a.landing,axis:o,radius:2.44*(.81+.19*e.config.force/100),hot:r[1]});return c=>{let v=t.length-1;for(;v>0&&t[v].launch>c;)v--;let f=t[v];o.set(f.landing.x-f.origin.x,f.landing.z-f.origin.z).normalize(),m(c-f.strike,g.smoothstep(c,a.launch-.45,a.launch))}}export{Y as a,B as b};
