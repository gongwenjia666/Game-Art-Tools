import{a as O,b as W,c as z,d as Y,e as $}from"./chunk-LHFDFB22.js";import{c as R}from"./chunk-E33EVPLC.js";import{a as K,b as L}from"./chunk-MTDMSAZT.js";import{a as G,c as A}from"./chunk-BW3YB7JS.js";import"./chunk-EBVXX6WF.js";import{c as T,d as U}from"./chunk-MSGRNQMA.js";import"./chunk-TCE2HQOO.js";import"./chunk-NILJDG6C.js";import"./chunk-XORA44DK.js";import"./chunk-2IJQVXZP.js";import{C as _,Ea as B,H as j,Ha as H,N}from"./chunk-NWZ6C47M.js";import"./chunk-Z6D47EXR.js";import"./chunk-6UW75IXT.js";var{min:no,max:co,sin:g,cos:so,PI:D}=Math,q=2*D,fo=(e,o,a)=>no(1,co(0,(e-o)/(a-o))),V=(e,o,a)=>{let t=fo(e,o,a);return t*t*(3-2*t)},mo=(e,o,a)=>e+(o-e)*a;function vo(e,o){let a=e.shotProfile??{},t=!!a.fire,c=a.centre??2.4,p=!!a.flat,i=!!a.wide,r=g(o*D)**2,l=c+g(o*q)*(t?.17:.09),f=p?.61+.36*r:t?.19-.082*r:.38-.23*r,w=(i?14.05:12.41)-r*(t?1.36:1.59),x=e.loop?.46*g(q*o):mo(-.52,.62,V(o,0,1)),h=(a.hit??0)*V(o,.48,.64)*(1-V(o,.64,.78)),b=G(l,f,w-h*2.7,x,37.5);return A(b,.015*g(q*o),h*.35)}function po(e,o){let a=e.shotProfile??{},t=o*e.duration;return L(e,o,a.lightY??1.08,(a.lightPower??16)*(1+.086*g(t*9.74)+.069*so(t*7.19)))}var E={story:!0,study:!0,rail:!0,shots:K,frame:vo,light:po};var ho=`  vec3 skin(vec3 p,float t,float depth){
    float lat=p.y;
    p.xz=spin(.39*t+.73*lat+.13*sin(t+6.*lat)+offset)*p.xz;
    p.xz-=.056*gust*lat;
    vec3 loc=p*vec3(3.43,1.67,3.43);
    loc.y-=t*1.08;
    loc.x+=jitter;
    vec2 a=flow(loc*.91+vec3(0.,.39*t,0.))-.5;
    vec2 b=flow(loc*1.85+vec3(a.x,.057*t,a.y)*1.78)-.5;
    loc.xz+=(a*1.21+b*.36)*(.52+.53*swirl);
    vec2 c=flow(loc*2.7+vec3(b.x,.04*t,b.y)*1.23)-.5;
    vec2 d=flow(loc*5.6+vec3(c.y,.37*t,c.x)*1.14)-.5;
    vec2 fine=flow(loc*13.9+vec3(d.x,.71*t,d.y)*1.71)-.5;
    float contour=a.y+.47*b.x+.23*c.x+.102*d.y+.05*fine.x;
    float weight=1.-smoothstep(.0,.075,abs(contour-.027));
    float crack=1.-smoothstep(.0,.033,abs(.74*c.y+.39*b.y+d.x*.31-.094));
    float gate=smoothstep(-.079,.33,a.x+.56*b.y+.17*c.x);
    float ribbon=smoothstep(.15,.43,a.x+.66*b.y+.13*d.x);
    float lower=1.-smoothstep(-.93,.16,lat);
    float vein=weight*gate+crack*sq(gate)*.59;
    float filament=1.-smoothstep(.002,.031,abs(contour+.17*c.y+.07*fine.y));
    vein+=.97*filament*gate;
    float glint=smoothstep(.4,.68,gate)*smoothstep(.12,.48,b.y+.49*c.y+.26*d.x);
    float plasma=.29*ribbon+vein+.22*glint+.08*gate;
    vec3 color=ash*(.072+.39*gate+.17*ribbon)+fire*(.87*plasma+2.35*vein+glint*1.4);
    color+=core*(.48*sq(vein)+.73*glint);
    return color*(.43+.58*lower+.29*depth);
  }`,J=[`
  varying vec3 eye,point;
  void main(){
    point=position;
    eye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,`
  varying vec3 eye,point;
  uniform float offset,opacity;
${ho}
  void main(){
    vec3 dir=normalize(point-eye);
    vec3 foot=eye-dot(eye,dir)*dir;
    float edge=1.-dot(foot,foot);
    float aa=max(.009,fwidth(edge)*1.08);
    float coverage=smoothstep(-aa,aa,edge);
    vec3 n=normalize(foot-dir*sqrt(max(edge,0.)));
    float facing=sat(dot(n,-dir));
    vec3 through=refract(dir,n,.78);
    vec3 farSide=n-2.*through*dot(through,n);
    float rim=1.-facing;
    float burn=mode==0.?smoothstep(.872,.974,phase):0.;
    float d=flow(4.*n+vec3(jitter,-seconds*.48,0.)).x;
    float erode=1.-smoothstep(.09+.79*d,.21+.79*d,burn);
    float t=.69*seconds;
    vec3 frontColor=skin(n,t,1.);
    vec3 innerColor=skin(farSide,t*.71,0.);
    float base=1.-smoothstep(-.71,.19,n.y);
    float occult=mode==1.?1.:mode==5.?.71:0.;
    float innerMask=.12+.54*smoothstep(-.34,.73,n.y)+.41*rim;
    float glassy=mode==0.?.53:1.;
    vec3 color=vec3(.003,.002,.006)+ash*.012;
    color+=(frontColor*(.16+.96*rim+.52*base)+innerColor*innerMask)*(1.-.94*occult);
    // Warm sky reflection across the curved top, and a narrow Fresnel lip.
    float crescent=smoothstep(.14,.94,n.y+.39*n.x);
    color+=fire*sq(rim)*(.16+.65*crescent+.51*base);
    color+=core*pow(rim,4.)*(.08+.17*crescent);
    color+=fire*sq(crescent)*(.066+.29*rim)*(1.-occult);
    color+=ash*(.62+.97*base)*sq(rim);
    color*=glassy;
    color+=flash*(core*.41+1.23*fire)*(.23+.75*rim+base);
    color+=burn*(1.-erode)*3.1*fire;
    float alpha=mix(.931,.996,occult)+.047*rim-.048*crescent;
    gl_FragColor=vec4(tone(color),coverage*opacity*erode*alpha);
    FINISH
  }
`],Q=[`
  attribute vec4 lot;
  varying vec2 patchUV;
  varying vec3 flicker;
  uniform float offset,opacity;
  void main(){
    float u=.5+.5*position.x,v=position.y;
    float t=.63*seconds;
    float life=fract(t*(.37+.7*lot.x)+lot.y);
    float bloom=sin(3.141593*life);
    float bend=sin(3.141593*u);
    float longitude=TAU*lot.z-.29*t+offset;
    float lat=mode==0.?-.77+.43*lot.x:-1.17+1.68*lot.x;
    float height=(mode==0.?.37:mode==1.?.98:.52)*(.21+.83*lot.w);
    float arc=mode==0.?.47+.28*lot.y:.42+.32*lot.y;
    lat+=u*arc+bend*(.092+.18*lot.y);
    longitude+=u*(.21+.53*lot.x)+v*(.028+.099*lot.w)*bend;
    float flare=sin(13.*u+12.*life+lot.z*17.)+.44*sin(25.*u-9.*life);
    float radius=.993+bend*height*(.45+.55*bloom)+.031*flare*bend*swirl;
    vec3 pos=vec3(polar(longitude)*cos(lat),sin(lat)).xzy*radius;
    if(mode==0.){
      // Narrow incandescent tongues lick the near side of the glass.
      radius-=.087*bend;
      pos=vec3(polar(longitude)*cos(lat),sin(lat)).xzy*radius;
    }
    if(mode==5.){
      float a=longitude+2.*u;
      vec2 dir=polar(a);
      float r=1.02+.83*lot.x+v*(.028+.064*lot.z)*bend;
      pos=vec3(r*dir.x,.075*(lot.w-.5)+.011*flare,dir.y*r);
      pos.xy=spin(.25+.16*cycle)*pos.xy;
    }
    vec3 eye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
    vec3 view=normalize(eye-pos);
    float side=dot(view,pos);
    float visible=smoothstep(.936,1.035,length(pos-view*min(side,0.)));
    patchUV=vec2(u,v);
    flicker=vec3(bloom*visible*opacity*(mode==0.?.79:1.),lot.y,t);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
  }
`,`
  varying vec2 patchUV;
  varying vec3 flicker;
  void main(){
    float u=patchUV.x,v=patchUV.y;
    vec3 rolled=vec3(4.4*u-3.1*flicker.z,1.93*v,flicker.y*109.);
    vec2 n=flow(rolled);
    vec2 m=flow(rolled*3.1+n.x*1.62);
    float thread=abs(v+.94*(n.x-.5)+.42*(m.y-.5));
    float w=exp2(-17.*thread);
    float glow=exp2(-2.61*thread);
    float weight=(1.-v*v)*sin(u*3.141593)*(.24+.77*n.y);
    vec3 c=ash*glow+fire*(1.36*glow+2.48*w)+core*(1.82*w+.078*m.x);
    gl_FragColor=vec4(c,weight*flicker.x);
    FINISH
  }
`],X=[`
  varying vec2 q;
  void main(){
    q=position.xy;
    vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
    center.xy+=position.xy*length(modelViewMatrix[0].xyz)*1.95;
    gl_Position=projectionMatrix*center;
  }
`,`
  varying vec2 q;
  uniform float opacity;
  void main(){
    float r=length(q);
    float aura=exp2(-13.*abs(r-.52))+.17*exp2(-8.*sq(r));
    vec3 c=mix(ash,fire,.33+.5*flash);
    gl_FragColor=vec4(c,aura*(.21+.37*flash)*opacity*(1.-smoothstep(.83,1.,r)));
    FINISH
  }
`],Z=[`
  attribute vec4 lot;
  varying vec2 q;
  varying vec3 life;
  void main(){
    float age=fract(lot.x+seconds*(.18+.26*lot.w));
    float turn=TAU*lot.y+.37*age;
    vec2 foot=polar(turn)*(1.47+age*(1.29+1.31*lot.z)+.91*flash);
    foot+=gust*age*age*1.58;
    vec3 p=vec3(foot.x,.29+age*age*(.57+.75*lot.w),foot.y);
    vec4 center=modelViewMatrix*vec4(p,1.);
    float size=.55+age*.71+.31*lot.y;
    center.xy+=spin(turn+1.33*age)*position.xy*length(modelViewMatrix[0].xyz)*size;
    gl_Position=projectionMatrix*center;
    q=position.xy;
    life=vec3(sin(3.141593*age)*fade,lot.z,age);
  }
`,`
  varying vec2 q;
  varying vec3 life;
  void main(){
    vec3 loc=vec3(q*2.71,life.y*83.+life.z);
    vec2 d=flow(loc),m=flow(loc*2.51+d.y);
    float cloud=smoothstep(.05,.81,d.x+.39*m.x-.14);
    float alpha=(1.-smoothstep(.0,.95,dot(q,q)))*life.x*cloud;
    vec3 c=vec3(.008,.006,.013)+ash*.031+fire*flash*.57;
    gl_FragColor=vec4(c,.71*alpha);
    FINISH
  }
`];var n=_.smoothstep,{sin:C,cos:F,PI:oo}=Math;function yo(e,o,a,t,c){let p=F(2*oo*t);if(o===0){let i=.46+.54*n(t,0,.067)+.061*Math.exp(-((t-.067)**2)/59e-5);return e.set(0,1.85*i,0,2.45*i)}if(o===1)return e.set(0,3.04-.37*p,0,1.87);if(o===2){let i=(a?oo:0)+c*.78+t*t*4.68,r=2.89-.99*n(t,.62,.94);return e.set(F(i)*r,2.83+C(i)*1.12,C(i)*r*.62,a?1.13:1.45)}if(o===3){let i=n(t,.31,.64),r=n(t,.55,.644);return e.set(0,3.67-3.23*i,0,1.34+.87*n(t,0,.31)-2.11*r)}if(o===4){let i=t-.14*a;return e.set((a-1)*2.71+.28*C(c*1.6+a),.64+n(i,0,.56)*(a===1?3.15:2.08),.5*F(c+a),a===1?1.12:.9)}return e.set(0,2.94,0,1.91)}function to(e,o){if(o.variant>=6)return $(e,o);let{uniforms:a,layer:t,copies:c,lod:p,update:i,density:r,variant:l}=O(o,o.variant),f=l===2?2:l===4?3:1,w=l===0||l===3,x=[],h=[64,48,36,24][p],b=Math.max(9,Math.ceil((l===5?139:l===0?91:72)*r/Math.sqrt(f))),P=new B(2,2),eo=new H(1.05,h,h*.5),ao=c(b,h*.5,2),lo=f>1?c(Math.ceil(323*r)):null;for(let y=0;y<f;y++){let d=new N;e.add(d);let m={offset:{value:y*7.9},opacity:{value:1}},s=new j;x.push({root:d,body:s,controls:m}),t(d,"Backscatter",P,X,1,{uniforms:m,add:!0}),t(d,"Flowing obsidian",eo,J,3,{uniforms:m}),t(d,"Coronal loops",ao,Q,4,{uniforms:m,two:!0,add:!0}),f>1&&t(e,"Orbiting embers",lo,z,5,{uniforms:{body:{value:s},fade:m.opacity},add:!0})}return f===1&&t(e,"Radiant embers",c(Math.ceil(827*r)),z,5,{add:!0}),t(e,"Molten scar",P,W,0,{two:!0}).scale.set(4.86,1,4.86),l===0&&Y(e,t,o,p),w&&t(e,"Carbon plume",c(14+Math.round(43*r)),Z,2),(y,d=0,m=0)=>{let s=i(y,d,m),k=o.loop?1:n(s,0,.026)*(1-n(s,.9,.998));a.fade.value=l===3?k*n(s,.53,.65):k;for(let u=0;u<f;u++){let{root:M,body:v,controls:I}=x[u];yo(v,l,u,s,y);let S=l===4?s-.14*u:s,io=l===0||o.loop?1:.14+.86*n(S,0,.15),ro=l===3?1-n(s,.634,.72):1;v.w*=io,M.position.set(v.x,v.y,v.z),M.scale.setScalar(v.w),I.opacity.value=k*ro*(l===4?n(S,0,.07):1),M.visible=I.opacity.value>.001,u||a.body.value.copy(v)}}}var To=U({key:"kiln",kinds:[T({kind:"kiln",render:to,flat:R,camera:E,loopRestart:!0})]});export{To as default};
