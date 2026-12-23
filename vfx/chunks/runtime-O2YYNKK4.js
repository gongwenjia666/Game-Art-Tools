import{a as Ee}from"./chunk-DJLCKGO5.js";import{a as Se}from"./chunk-S6ZFC2BG.js";import{d as be}from"./chunk-U55SOMZH.js";import{c as Ve,d as Ce}from"./chunk-MSGRNQMA.js";import"./chunk-TCE2HQOO.js";import{b as Ge}from"./chunk-NILJDG6C.js";import{b as $e}from"./chunk-XORA44DK.js";import{J as De}from"./chunk-2IJQVXZP.js";import{C as Ue,D as je,Ea as ze,F as ge,O as _e,T as Le,Y as ye,da as Ne,f as Fe,ga as Oe,h as Ie,i as Pe}from"./chunk-NWZ6C47M.js";import{a as Te,c as Ae}from"./chunk-Z6D47EXR.js";import"./chunk-6UW75IXT.js";function Je(E,A,{mode:U,lod:F,detail:i}){let[k,x,j]=A.colors.map(l=>new _e(l)),p=l=>({value:l}),M={ink:p(k),ray:p(x),star:p(j),t:p(0),phase:p(0),mode:p(U),chaos:p(A.turbulence??1),strength:p(1),air:p(new je),center:p(new ge),level:p(F)},q=`
    uniform vec3 ink,ray,star,center;
    uniform vec2 air;
    uniform float t,phase,mode,chaos,strength,level;
    float field(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                 mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
  `;function g(l,e,t,n,u=Pe){let r=De({uniforms:M,side:Fe,transparent:!0,forceSinglePass:!0,depthWrite:!1,blending:u,chunks:["sat","hash21_a","rotateBy"],vertex:q+e,fragment:q+t.replace("FINAL","")}),o=new Ne(l,r);return o.renderOrder=n,o.frustumCulled=!1,E.add(o),o}let I=new ye,V=new ye;function z(l,e,t,n){let u=Ge(t,n);return l.setAttribute(e,u),u.array}let T=z(I,"position",72,3),$=z(I,"gateInfo",72,4),J=ht(g,I),{streams:b,xyz:Y,dir:D,style:a,cap:K}=bt(g,V,z,i);return yt(g,A,U),{uni:M,gateGeo:I,streamGeo:V,gates:J,streams:b,gp:T,guv:$,xyz:Y,dir:D,style:a,cap:K}}var ut=`float age=sat((phase-.526)*4.1);
        vec2 st=rotateBy(q,.11*t+.19*sin(7.*d-t*2.));
        float grit=field(st*8.-.84*age);
        if(level<2.)grit=.61*grit+.39*field(st*19.+grit-.79*age);
        float r=d-.72+.18*(grit-.5);
        float upper=exp(-abs(r)*27.);
        float foam=exp(-abs(r+.13)*8.6)*smoothstep(.41,.69,grit);
        float jet=pow(abs(cos(a*16.+grit*3.)),14.);
        float f=upper+foam*(.42+.92*jet);
        vec3 col=mix(ink,ray,.52+grit*.39)+star*(.58*upper+.49*foam);
        if(mode==3.)f=step(.51,f);
        gl_FragColor=vec4(col*(.91+f),sat(f*p.w*strength)*(1.-smoothstep(.82,1.,d)));`,mt=`vec2 uv=rotateBy(q*.95+.112*eye.xy,1.9*d-.24*t-.34*sin(t*.39+d));
      vec2 neb=uv*3.1+.2*vec2(sin(t*.4),cos(t*.3));
      float warp=field(neb)+.5*field(neb*2.5)+.25*field(neb*6.2);
      if(level<2.)warp+=.12*field(neb*14.)+.0625*field(neb*31.);
      float dust=sat((warp-.63)*1.59);
      float arm=exp(-abs(uv.y+.14*sin(uv.x*3.8))*3.8);
      vec3 col=ink*(.18+.47*dust)+ray*(dust*dust*.35+.32*arm*dust)+star*(arm*pow(dust,3.)*.45);
      vec2 farUV=rotateBy(q+.18*eye.xy,t*.053)*41.;
      float seed=hash(floor(farUV)),r=length(fract(farUV)-.5);
      float stars=step(.876,seed)*exp(-r*r*87.)*(.44+.4*sin(27.*seed+2.6*t));
      if(level<2.){
        vec2 nearUV=rotateBy(q+.38*eye.xy,-t*.04)*16.;
        float v=hash(floor(nearUV));
        vec2 delta=abs(fract(nearUV)-.5);
        stars+=step(.93,v)*exp(-20.*min(delta.x,delta.y)-6.*max(delta.x,delta.y))*(1.9+sin(v*74.+t));
      }
      col+=mix(ray,star,.84)*stars*2.7;`;function ht(E,A){return E(A,`
    attribute vec4 gateInfo; varying vec4 p; varying vec3 eye;
    void main(){
      p=gateInfo;
      vec4 mv=modelViewMatrix*vec4(position,1.);
      eye=normalize(-mv.xyz)*mat3(modelViewMatrix);
      gl_Position=projectionMatrix*mv;
    }
  `,`
    varying vec4 p;varying vec3 eye;
    void main(){
      vec2 q=p.xy;
      float type=p.z;
      float d=length(q),a=atan(q.y,q.x+.00001);
      if(type==5.){
        ${ut}
      }else{
      if(type==1.)d=max(abs(q.x),abs(q.y))+.21*min(abs(q.x),abs(q.y));
      else if(type==2.)d=abs(q.x)+abs(q.y);
      else if(type==3.)d=length(vec2(q.x,q.y+.12*sin(5.*q.x+t)+.071*sin(14.*q.x-t*2.)));
      else if(type==4.)d+=.12*cos(a*7.+t*.67);
      float rimNoise=field(q*8.+t*.43)-.5;
      d+=rimNoise*(.036+.052*chaos);
      if(d>1.17)discard;
      ${mt}
      float edge=abs(d-.88);
      float aa=max(.002,.49*fwidth(d));
      float line=exp(-edge/(.009+aa))+.52*exp(-abs(d-.98)/(.006+aa));
      if(level<2.&&mode<2.){
        float swirl=field(rotateBy(q,t*.37+d*2.)*31.);
        float peel=abs(d-.925-.029*sin(12.*a+2.*t)-.071*(swirl-.5));
        line+=.44*exp(-peel/(.003+aa))*(.48+swirl);
      }
      float fire=exp(-edge*7.7)*(.29+.94*field(q*22.-t*1.9));
      float bright=pow(abs(sin(a*12.+t*1.4+d*3.)),14.);
      if(mode==3.){
        col=floor(col*8.)/8.;
        line=step(edge,.032);
        fire=step(.43,fire)*.36;
      }
      col+=ray*fire*1.6+star*line*(1.28+bright*1.44);
      if(mode==2.)col+=ray*.18*(.5+.5*cos(d*51.-6.*t));
      else if(mode==1.)col*=.77;
      gl_FragColor=vec4(col,(1.-smoothstep(.97,1.15,d))*p.w*strength);
      } FINAL
    }
  `,4,Ie)}function bt(E,A,U,F){let i=F?5632:3072,k=U(A,"position",i*2,3),x=U(A,"flow",i*2,3),j=U(A,"paint",i*2,4),p=new Uint16Array(i*6);for(let q=0;q<i-1;q++){let g=q*2,I=6*q;p[I]=g,p[I+1]=g+1,p[I+2]=g+2,p[I+3]=g+2,p[I+4]=g+1,p[I+5]=g+3}return A.setIndex(new Le(p,1)),{streams:E(A,`
    attribute vec3 flow;
    attribute vec4 paint;
    varying vec4 shape;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      vec2 d=(mat3(modelViewMatrix)*flow).xy;
      vec2 side=vec2(-d.y,d.x)/max(.00001,length(d));
      float w=paint.y*(mode==1.?.79:mode==2.?1.21:1.);
      mv.xy+=side*w*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
      shape=paint;
    }
  `,`
    varying vec4 shape;
    void main(){
      float u=shape.z,y=shape.x;
      float d=abs(y),f=shape.w;
      float power=abs(f);
      float spark=0.;
      if(f<0.){
        d=length(vec2(y,u*2.-1.));
        spark=exp(-18.*d)*3.;
        d*=1.24;
      }else if(power>1.5){
        float n=field(vec2(u*19.-t*3.,y*5.+t))-.5;
        d=abs(y+.18*chaos*n);
        float band=sin(55.*u-18.*t+14.*n+y*19.);
        float aa=sat(1.-fwidth(band)*.57);
        spark=exp(-abs(band)*4.8)*.55*aa+exp(-d*19.)*1.52;
        if(level<2.&&mode<2.){
          float curl=field(vec2(31.*u-t*5.,y*3.6+n*2.));
          float skin=abs(y+.13*n+.18*(curl-.5));
          float thread=abs(skin-.37-.082*sin(u*26.+t*7.));
          spark+=exp(-thread*35.)*(.44+.51*curl);
          d=mix(d,skin,.6);
        }
        d=max(.0,d+n*.078);
        power*=.49;
      }
      float core=exp(-d*6.8);
      if(f>0.&&level<2.&&mode<2.){
        float stream=field(vec2(u*15.-4.7*t,y*3.27));
        d=abs(d+.13*(stream-.5));
        power*=.78+.34*stream;
        spark+=.14*stream*exp(-abs(.55-d)*16.);
      }
      float glow=pow(max(0.,1.-d),2.);
      float flicker=.88+.093*sin(46.*u-4.1*t+.93*sin(32.*u+3.*t));
      vec3 c=mix(ray,star,sat(core+spark*.59))*(1.31+core*2.+spark);
      if(mode==1.)c=mix(c,ray,.52);
      if(mode==2.)glow*=.76+.24*cos(d*15.+u*2.);
      if(mode==3.){glow=step(d,.37);c=mix(ray,star,step(d,.13));}
      gl_FragColor=vec4(c,sat(glow*power*flicker*strength));FINAL
    }
  `,9),xyz:k,dir:x,style:j,cap:i}}function yt(E,A,U){let F=$e(new ze(2,2)),i=Math.max(32,Math.round((A.density??1)*(U===0?635:U===3?126:342)));F.instanceCount=i,F.setAttribute("particle",new Oe(Ae(4*i,Te(A.seed??A.id)),4)),E(F,`
    attribute vec4 particle;
    varying vec4 light;
    void main(){
      float x=particle.x,y=particle.y,z=particle.z,w=particle.w;
      float a=6.283*y;
      float age=fract(x+.143*t);
      vec3 p,v;
      if(z<.65){
        age=sat((phase-.526-.082*x)/(.32+.19*z));
        v=vec3(cos(a)*(.6+3.*w),1.2+5.*x,sin(a)*(.6+3.*w));
        p=center+v*age;
        float ground=p.y-age*age*5.7;
        p.y=max(0.,ground)+.14*max(0.,-ground)*exp(-abs(ground));
        v.y-=11.4*age;
        if(ground<0.)v.y*=-.14;
      }else{
        a+=2.*age+t*.32;
        float rad=(1.-age)*3.95;
        p=vec3(rad*cos(a),.13+4.8*age,rad*sin(a));
        v=vec3(-sin(a),1.41,cos(a));
      }
      p.xz+=.12*air*age*age+.063*chaos*sin(p.yx*4.+t);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec2 dir=(mat3(modelViewMatrix)*v).xy;dir/=max(.001,length(dir));
      float size=(mode==3.?.021:.005)+.023*w*w;
      mv.xy+=(dir*position.y*(2.5+3.*z)+position.x*vec2(-dir.y,dir.x))*size*length(modelViewMatrix[0].xyz);
      light=vec4(position.xy,clamp(sin(age*3.14159),0.,1.),w);
      gl_Position=projectionMatrix*mv;
    }
  `,`
    varying vec4 light;
    void main(){
      float d=abs(light.x)+light.y*light.y;
      if(mode<2.)d=mix(d,length(vec2(light.x,light.y*.82)),.43);
      float a=mode==3.?step(d,.86):exp(-3.3*d);
      gl_FragColor=vec4(mix(ray,star,light.w)*3.5,a*light.z*strength);FINAL
    }
  `,11)}var{sin:Z,cos:xe,PI:re}=Math,Ke=2*re;function Qe(E){let{frame:A,scene:U,steps:F,add:i,polar:k,each:x,both:j,down:p,portal:M,path:q,line:g,arc:I,rune:V,links:z,shard:T,floor:$,up:J,left:b,right:Y}=E;return function(a,K){let{t:l}=A,e=J,t=$,n=1-.42*K,u=l*.41;switch(U.source){case"sun":M(e,1.56*a,1.56*a,{type:0,spin:0,tilt:.53}),V(e,1.71*a,u,.53),x(16,(r,o)=>T(k(e,1.57*a,r+u,.53),k(e,(o%2?2.16:1.88)*a,r+u,.53),.046));break;case"fault":e=[-.32,3.86,-.65],t=[1.29,.17,.42],M(e,a*3.47,a*.85*n,{type:3,spin:.18}),j(r=>q(F,.073,1.02,o=>i(e,(o-.5)*7.8*a,((o-.5)*1.45+.91*r*Z(o*re)+.23*Z(o*27+l))*a),.84));break;case"twins":e=b,t=Y,j(r=>{let o=r<0?e:t;M(o,1.25*a,1.25*a,{type:0,spin:0,tilt:.14*r}),V(o,1.33*a,u*r,.14*r),I(o,1.62*a,u*r,4.31,.11,{tilt:.14*r,bright:.88,fade:.84})});break;case"tidal":e=[-2.76,.46,0],t=[2.76,.46,0],j(r=>{let o=r<0?e:t;M(o,1.67*a,1.61*a,{type:0,spin:0,tilt:1.24}),x(3,(f,C)=>I(i(o,0,C*.14),a*(1.9-C*.24),f+l*r,4,.082,{tilt:1.26,bright:.94,fade:.87}))});break;case"iris":e=[0,3.62,-.52],M(e,a*2.15,1.43*a*n,{type:0,spin:0,tilt:.1}),j(r=>q(F,.154,1,o=>i(e,(o-.5)*5.82*a,r*a*Z(o*re)*1.49*n),.87)),M(i(e,.25*Z(l),0,.21),.34*a,1.27*a*n,{type:2});break;case"locks":e=[0,3.69,-.38],M(e,a*1.58,a*1.58,{type:1,spin:re/4}),V(e,a*1.73,u),j(r=>{let o=i(e,r*1.44*a,0,.12);z(i(e,r*4.44*a,1.56,.16),o,.9*(1-K)),T(o,i(o,r*.45,.67),.11)});break;case"lily":e=[0,3.6,-.61],M(e,1.66*a,1.66*a,{type:4}),x(7,(r,o)=>q(Math.floor(F*.55),.072,.96,f=>k(e,a*(.76+1.6*Z(f*re)),r+.59*(f-.5)+u*.67,.12),.65));break;case"abyss":e=[0,3.62,-.75],M(e,a*1.86,a*1.86),x(5,r=>q(F,.125,.79,o=>k(e,a*(1.67+o*1.42),r+o*2.74-l,.25*Z(5*o)),.94));break;case"kite":e=[-1.6,3.55,-.39],t=[1.71,.26,.45],M(e,1.93*a,2.21*a,{type:2}),x(4,(r,o)=>{let f=k(e,a*(o%2?2.13:1.87),r);g(f,k(e,a*(o%2?1.87:2.13),r+p),.068),T(f,k(e,a*2.46,r),.08)});break;case"furnace":e=[0,3.82,-.56];for(let r=3;r>=0;r--){let o=i(e,0,r*.53),f=a*(1.16+r*.23-.19*Z(l*2+r));r===0&&M(o,f,f,{type:0,spin:0,tilt:1.08}),I(o,f,0,Ke,.14,{tilt:1.08}),I(o,f*1.13,u*(r%2?1:-1),4.4,.046,{tilt:1.08})}break;case"spire":e=[-2.2,4.66,-.34],t=[1.6,.14,.12],M(e,a,a,{type:2}),j(r=>{g(i(e,r*1.04*a,-4.55),e,.097);for(let o=1;o<=4;o++)T(i(e,r*.23*o*a,-o),i(e,r*.41*o*a,-o+.66),.092)});break;case"steps":e=[-1.9,4.31,-.62],t=[1.64,.21,.13],M(e,a*1.13,a*1.13,{type:1});for(let r=0;r<7;r++){let o=i(e,0,-.96-.47*r,r*.16);x(4,f=>g(k(o,(1.27+r*.31)*a,f+.69,p),k(o,(1.27+r*.31)*a,f+.69+p,p),.065))}break;case"roots":e=[-2.44,1.68,-.35],t=[1.58,.22,.46],M(e,1.16*a,1.32*a,{type:4}),x(9,(r,o)=>q(22,.081,.88,f=>i(e,(.45+1.35*f)*xe(r)*a+.089*Z(f*9+o+l),-1.62*f,1.35*Z(r)*f),.61));break;case"moon":e=[1.22,3.77,-.7],t=[-1.26,.51,.28],M(e,1.9*a,1.9*a),j(r=>I(i(e,r*.34,0,.12),a*1.71,.63+u*r,3.91,.28,{tilt:.26,bright:.92,fade:1}));break;case"eclipse":e=[0,3.58,-.8],M(e,1.92*a,1.92*a),M(i(e,.46*xe(u),.21,.16),1.53*a,1.53*a),x(4,(r,o)=>I(e,a*(2.08+o*.1),r-u,2.4,.11,{tilt:.17,bright:.85,fade:.96})),q(28,.086,.78,r=>i(e,(r-.5)*8.73*a),1);break;case"horns":M(e,1.27*a,1.27*a,{type:1,spin:.785}),j(r=>{for(let o=0;o<3;o++)q(32,.11-o*.025,.93,f=>i(e,r*a*(.37+(2.56+o*.22)*f),1.46*f-1.57*Z(f*re),.47*f),.86)});break;case"pendulum":e=[1.71*Z(u*2),3.35+.53*Math.abs(xe(u*2)),-.38],z([0,5.97,-.53],e,.16),M(e,1.19*a,1.22*a,{type:2,spin:u}),V(e,1.24*a,u),t=[-.83*e[0],.22,.44];break;case"basin":e=[0,4.21,-.59],M(e,2.84*a,2.84*a,{type:0,spin:0,tilt:1.2});for(let r=0;r<5;r++)I(i(e,0,.26*r),a*(2.91-.17*r),0,Ke,.052,{tilt:1.2});break;case"pylons":e=[-2.52,3.94,-.5],t=[2.52,1.19,.28],j(r=>{let o=i($,r*2.52);T(o,i(o,0,5.22*a),.46);let f=r<0?e:t;M(f,a*1.11,a*1.11,{type:2});for(let C=0;C<4;C++)I(i(o,0,.63+1.19*C),a*.71,u,5.5,.072,{tilt:p})});break;case"wheel":e=[1.38,3.45,-.41],t=[-1.76,.18,.64],M(e,1.42*a,1.42*a),V(e,2.12*a,u),x(12,r=>g(k(e,1.24*a,u+r),k(e,2.1*a,u+r+.13),.089));break}return[e,t]}}var{sin:v,cos:W,PI:G,min:xt}=Math,Ye=2*G;function He(E){let{frame:A,scene:U,detail:F,steps:i,u:k,add:x,between:j,polar:p,each:M,both:q,down:g,portal:I,path:V,line:z,flare:T,arc:$,rayBeam:J,links:b,shard:Y}=E;return function(a,K,l,e){let{t,h:n,wx:u,wz:r}=A;if(e<.002)return;let o=j(a,K,l),f=s=>j(a,K,s*l),C=.41*e;switch(T(a,.48+e*.91,1.22),U.flight){case"lance":J(a,o,C*1.41),q(s=>V(i,.09,.89,c=>x(f(c),s*c*.58*e,.12*v(c*12+t),.24*W(c*8)),.78));break;case"braid":q(s=>V(i,C*.68,2.1,c=>x(f(c),s*.7*v(c*10-3*t)*v(c*G),0,s*.7*W(c*10-3*t)*v(c*G)),.47));for(let s=1;s<5;s++)$(f(s/5),.67*v(G*s/5),s+t,4.19,.042,{tilt:g});break;case"zig":{let s=Math.floor(t*13)+.91*k(t*13%1,.52,1),c=(m,L)=>x(f(m),v(m*G)*v(m*67+s+L)*.38,v(m*G)*W(m*39-s+L)*.31,.2*v(m*117+s));if(V(F?78:39,C*.37,2.12,m=>c(m,0)),V(27,C*1.47,.43,m=>c(m,0)),F)for(let m=0;m<5;m++)V(12,.054,.78,L=>x(c((m+.5+L*.63)/6,0),L*.56*v(m+s),L*.78*W(2*m+s)),.73);break}case"arch":M(5,(s,c)=>V(i,C*(c?.19:.82),c?.83:1.9,m=>{let L=m*l,Q=v(L*G);return x(f(m),.32*Q*W(s+t),Q*(2.5+.51*v(s+t)),Q*v(s+t))},.37));break;case"bite":q(s=>{let c=x(f(.48),1.29*s,.57);Y(a,c,C*.63),Y(c,o,C*.85),V(i,C*.53,.86,m=>x(f(m),s*1.38*v(m*G),.57*v(m*G)),.83)});break;case"chain":b(a,o,.23+.24*v(t*3),.207),q(s=>z(x(a,s*.3),o,.074*e,.64)),Y(f(.77),o,.24);break;case"flute":J(a,o,C*.61);for(let s=0;s<9;s++){let c=(s+t*3)%9/9;$(f(c),(.31+c*1.11)*e,0,Ye,.022+.087*c,{tilt:1.21,bright:.89})}break;case"spiral":M(3,s=>V(i,C*.48,1.8,c=>p(f(c),e*(1.29-.99*c),s+c*10-t*2.7,1.31),.83));break;case"arc":{let s=Math.atan2(o[1]-a[1],o[0]-a[0]),c=p(o,-1.62,s);for(let m=0;m<4;m++)$(c,1.62-m*.15,s-1.42,2.84,m?.045:C,{tilt:.24,bright:m?.9:1.93,fade:1});q(m=>z(a,p(c,1.62,s+m*1.41),.066*e,.69));break}case"drill":J(a,o,C),M(3,s=>V(i,C*.42,2.05,c=>p(f(c),e*(1-c)*1.53,s+c*18-t*4,1.31),.42));break;case"refract":{let s=f(.32);J(a,s,C),M(6,c=>{let m=p(f(.71),1.24*e,c+t,.72);z(s,m,.11*e,1.03),z(m,o,.15*e,1.21),T(m,.62*e)});break}case"rake":for(let s=0;s<7;s++){let c=v(n*15-.13*s),m=x(o,1.78*c,.01,.77*W(n*15-.13*s));s?z(a,m,.09*e,.83-s*.09):J(a,m,C*.82),T(m,.49*e)}break;case"vein":V(i,C*.63,1.89,s=>x(f(s),.29*v(s*9+t)*v(s*G),.33*v(s*12)*v(s*G)),.61);for(let s=0;s<8;s++){let c=(s+.5)/9,m=x(f(c),.29*v(c*9+t)*v(c*G),.33*v(c*12)*v(c*G));V(18,.052*e,.91,L=>x(m,L*.84*v(s*4),L*1.27+.11*v(L*10),L*.34),.75)}break;case"orbit":M(3,(s,c)=>{let m=Q=>p(f(Q),1.33*v(Q*G),s+7*Q+t*1.86,.99);V(i,C*.27,.92,m,.53);let L=m(.24+.54*(.5+.5*v(t+s)));I(L,.27*e,.27*e),T(L,.62*e)});break;case"cut":V(i,C*.63,1.86,s=>x(f(s),.53*v(s*G),0,.41*v(s*G)),.81);for(let s=0;s<5;s++){let c=f(.14+.17*s),m=(-.63+.23*v(s))*(s%2?1:-1);V(22,C*(s===2?.76:.27),1.22,L=>p(c,e*(2*L-1)*(2.66-.37*s),m+.19*(L-.5)),.98)}break;case"spear":Y(a,o,C*.91),q(s=>{Y(f(.74),x(f(.51),.64*s),C*.26),z(x(f(.36),.17*s),o,.045*e,.89)}),$(f(.74),.67*e,t,Ye,.087,{tilt:1.15});break;case"pendulum":{let s=x(o,1.39*v(t*2.7),.71*(1-W(t*2.7)));b(a,s,.18),I(s,.49*e,.49*e,{type:2,spin:t}),$(a,Math.hypot(s[0]-a[0],s[1]-a[1]),-2.42,1.88,C*.38,{tilt:.15,bright:.95,fade:.97});break}case"rain":for(let s=0;s<(F?51:26);s++){let c=(t*.63+s*.174)%1,m=v(s*52)*1.81,L=W(s*41)*1.33;z(x(f(c),m,0,L),x(f(xt(1,c+.17)),m+.046*u,0,L+.045*r),(.034+.036*(s%3))*e,.93)}break;case"ribbon":for(let s=-6;s<=6;s++)V(i,.042*e,.71,c=>x(f(c),(.47*s/6+1.12*v(c*8-t*2))*v(G*c),.092*s*v(G*c)*v(c*5),.66*W(c*8-t*2)),.82);break}T(o,1.28*e,1.07)}}var{sin:X,cos:pe,PI:le}=Math,ke=2*le;function Xe(E){let{frame:A,scene:U,steps:F,add:i,polar:k,each:x,both:j,down:p,portal:M,path:q,line:g,flare:I,arc:V,rune:z,shard:T}=E;return function(J,b,Y){let{t:D,wx:a,wz:K}=A;if(b<.003)return;let l=b*(1+Y*.72),e=i(J,0,.071);switch(I(J,1.64*b,.91),U.impact){case"crater":for(let t=0;t<4;t++)V(e,(2.21-.35*t)*l,D+t,5.6,.15-t*.029,{tilt:p,bright:.83,fade:.43});x(14,t=>g(k(e,1.72*l,t,p),k(e,2.61*l,t+.083,p),.068*b));break;case"petals":x(11,(t,n)=>q(27,.077*b,.87,u=>k(i(e,0,.65*b*X(u*le)),l*2.27*X(u*le),t+.59*(u-.5)+.37*D,1.1),.83));break;case"fence":for(let t=-7;t<=7;t++){let n=t*.34*l;q(13,.081*b,.91,u=>i(e,n+.092*X(u*37+t+D*20),u*(1.26+.73*X(t+D))*b,.23*X(t*3)),.54)}break;case"wave":for(let t=0;t<6;t++)q(F,.093*b,.8,n=>k(i(e,0,.093*X(n*31+D*3)),l*(.81+.41*t+.19*X(n*12+D)),ke*n,p),.49);break;case"cuts":for(let t=-2;t<=2;t++)q(17,.133*b,1.74,n=>i(e,(t*.79+1.47*(n-.5))*l,.07+n*1.36*b,(n-.5)*1.26),.96);break;case"prison":x(9,t=>q(23,.088*b,.95,n=>k(i(e,0,n*2.26*b),l*1.41*(1-.83*n**3),t+n*.54,p),.31)),z(e,1.54*l,D,p);break;case"well":M(e,l*1.73,l*1.73,{type:0,spin:0,tilt:1.39}),x(5,t=>q(F,.139*b,1,n=>k(e,(2.57-2.28*n)*l,t+n*4.11-D,1.42),.91));break;case"wings":j(t=>{for(let n=0;n<9;n++)T(e,i(e,t*l*(1.31+n*.15),b*(2.63-.23*n),.34*pe(n)),.087*b)});break;case"lava":x(10,(t,n)=>q(21,.12*b,1,u=>k(e,2.36*u*l,t+.12*X(u*24+n),p),.62));break;case"shard":x(12,(t,n)=>{let u=k(e,l*.57,t,p);T(u,k(i(e,0,(1.98+.78*X(n*13))*b),1.4*l,t+.26,p),.15*b)});break;case"wall":for(let t=-4;t<=4;t++){let n=.53*t*l,u=(1.74+.48*X(t*4))*b;j(r=>g(i(e,n+.19*r*l),i(e,n+.19*r*l,u),.081*b)),g(i(e,n-.19*l,u),i(e,n+.19*l,u),.083*b)}break;case"tree":for(let t=0;t<8;t++){let n=i(e,0,(1.59-.14*t)*b),u=(t%2?1:-1)*l,r=i(n,u*(.64+.13*t),.76*b,.47*pe(t));T(e,n,.096*b),T(n,r,.061*b),j(o=>g(r,i(r,.37*o*l,.51*b),.045*b))}break;case"halo":z(i(e,0,1.37*b),l*1.53,D*.66,.9),x(3,t=>V(i(e,0,1.37*b),l*1.83,t+D,1.86,.13,{tilt:.9,bright:.95,fade:.82}));break;case"rift":M(i(e,0,1.09*b,.42),2.71*l,.94*b,{type:3,spin:-.17}),j(t=>q(F,.089*b,.91,n=>i(e,5.95*l*(n-.5),b*(1.04-(n-.5)+t*X(le*n)*.97+.19*pe(n*23+D)),.44),.84));break;case"cross":x(4,t=>T(e,k(e,2.46*l,t+le*.24,1.31),.19*b)),V(e,1.14*l,D,ke,.062,{tilt:1.31});break;case"net":x(9,t=>g(e,k(e,2.03*l,t,p),.043*b));for(let t=1;t<5;t++)x(9,n=>g(k(e,.51*t*l,n,p),k(e,.51*t*l,n+ke/9,p),.036*b));break;case"crown":z(e,1.49*l,D,p),x(10,(t,n)=>{let u=k(e,1.43*l,t,p),r=k(i(e,0,b*(n%2?1.32:1.91)),1.71*l,t,p);T(u,r,.21*b),I(r,.32*b)});break;case"veil":for(let t=-12;t<=12;t++)q(28,.057*b,.63,n=>i(e,.194*t*l+.18*X(8*n+D+t*.34)+.054*a*n*n,b*n*2.57,.54*pe(t*.39)+.052*K*n*n),.76);break}}}function Ze(E,A){let{sin:U,cos:F,abs:i,PI:k,min:x,max:j}=Math,p=2*k,M=A.variant%100,q=A.source&&A.flight&&A.impact?A:Se()[M],g={natural:1,stylized:2,toon:3}[A.style]||0,I=x(3,j(0,A.lod|0)),V=I<2&&A.quality!=="eco",z=[V?A.quality==="ultra"?108:84:42,62,42,27][I],T=(d,h,y)=>Ue.smoothstep(d,h,y),{uni:$,gateGeo:J,streamGeo:b,gates:Y,streams:D,gp:a,guv:K,xyz:l,dir:e,style:t,cap:n}=Je(E,A,{mode:g,lod:I,detail:V}),u=0,r=0,o=0,f=0,C=0,s=0,{shift:c,mix:m,reset:L}=Ee();function Q(d,h,y,S=0){let P=h*U(y);return c(d,h*F(y),P*F(S),P*U(S))}let we=(d,h)=>{for(let y=0;y<d;y++)h(y*p/d,y,y/d)},de=d=>{d(-1),d(1)},ue=k/2;function ve(d,h,y,{type:S=0,spin:P=0,tilt:_=0,opacity:w=1}={}){if(o>=72||h<.002||y<.002||w<.005)return;let B=F(P),N=U(P),O=F(_),R=U(_);for(let H=0;H<6;H++){let te=H===0||H>=4?-1.21:1.21,ie=H<2||H===5?-1.21:1.21,se=te*h,ne=ie*y,ce=se*N+ne*B;a[3*o]=d[0]+se*B-ne*N,a[3*o+1]=d[1]+ce*O,a[3*o+2]=d[2]+ce*R,K[4*o]=te,K[4*o+1]=ie,K[4*o+2]=S,K[4*o+3]=w,o++}}function me(d,h,y,S,P,_){let w=6*f,B=8*f;l[w]=l[w+3]=h[0],l[w+1]=l[w+4]=h[1],l[w+2]=l[w+5]=h[2],e[w]=e[w+3]=y[0]-d[0],e[w+1]=e[w+4]=y[1]-d[1],e[w+2]=e[w+5]=y[2]-d[2],t[B]=-1,t[B+1]=-P,t[B+4]=1,t[B+5]=P,t[B+2]=t[B+6]=S,t[B+3]=t[B+7]=_,f++}function ae(d,h,y,S,P=0){if(f+d+4>=n||h<2e-4||i(y)<.005)return;let _=S(0),w=_;for(let B=0;B<=d;B++){let N=B===d?w:S((B+1)/d),O=B/d,R=(1-P+P*4*O*(1-O))*h;B||me(_,w,N,O,0,y),me(_,w,N,O,R,y),B===d&&me(_,w,N,O,0,y),_=w,w=N}}let ee=(d,h,y=.045,S=.88)=>ae(1,y,S,P=>P?h:d),Me=(d,h,y=.87)=>ae(1,h,-y,S=>c(d,0,(2*S-1)*h));function fe(d,h,y=0,S=p,P=.048,{tilt:_=0,bright:w=.92,fade:B=0}={}){let N=F(_),O=U(_);ae(j(6,Math.ceil(z*i(S)/p)),P,w,R=>{let H=y+S*R,te=h*U(H);return c(d,h*F(H),te*N,te*O)},B)}function Re(d,h,y=0,S=0){let P={tilt:S};fe(d,h,0,p,.041,P),fe(d,h*.91,0,p,.019,P);let _=V?36:18;we(_,(w,B)=>{let N=w+y;if(B%3===0){let O=Q(d,h*1.14,N,S);ee(Q(d,h*.92,N,S),O,.054),Me(O,.16),fe(d,h*1.064,N+.06,3*p/_-.12,.022,P)}else ee(Q(d,h*.94,N,S),Q(d,h*1.039,N+.031,S),.023)})}function We(d,h,y=.36){ee(d,h,y*1.91,.24),ee(d,h,y,2.1),V&&de(S=>ae(39,y*.127,.86,P=>c(m(d,h,P),S*y*(.48+.38*U(13*P+u*4))*U(k*P),0,y*.3*F(10*P-u)),.89))}function et(d,h,y=.51,S=.15){let P=Math.hypot(d[0]-h[0],d[1]-h[1],d[2]-h[2]),_=j(3,Math.floor(P/(S*1.51))),w=B=>c(m(d,h,B),0,-y*U(B*k),.11*U(B*p)*F(u));ae(_,.25,.25,w);for(let B=0;B<_;B++){let N=w(B/_),O=w((B+1)/_),R=m(N,O,.5),H=Math.atan2(O[1]-N[1],O[0]-N[0]),te=F(H),ie=U(H);ae(V?12:7,.039,.93,se=>{let ne=U(p*se)*S*(B%2?.42:.73),ce=F(p*se)*S*1.18;return c(R,te*ce-ie*ne,ie*ce+te*ne,U(p*se)*S*(B%2?.72:.24))})}}function tt(d,h,y=.21){let S=Math.atan2(h[1]-d[1],h[0]-d[0]),P=m(d,h,.36);ee(d,h,y*1.68,.74),de(_=>{let w=Q(P,y*_,S+ue);ee(d,w,.042),ee(w,h,.042)})}let at=[0,.092,0],st=[0,4.36,-.62],rt=[-2.85,3.98,-.4],ot=[2.6,.83,.5],oe={t:u,h:r,wx:C,wz:s},he={frame:oe,scene:q,steps:z,detail:V,u:T,add:c,between:m,polar:Q,each:we,both:de,down:ue,portal:ve,path:ae,line:ee,flare:Me,arc:fe,rune:Re,rayBeam:We,links:et,shard:tt,floor:at,up:st,left:rt,right:ot},it=Qe(he),nt=He(he),ct=Xe(he),lt=Object.values(J.attributes),ft=Object.values(b.attributes),pt=["crater","wall","lava","wave","cuts","shard","cross","prison","fence"].includes(q.impact);function qe(d,h){for(let y of d)y.clearUpdateRanges(),h>0&&(y.addUpdateRange(0,h*y.itemSize),y.needsUpdate=!0)}let Be=!1;return(d,h=0,y=0)=>{if(Be&&d===u&&h===C&&y===s)return;L(),u=d,r=x(1,j(0,d/A.duration)),C=h,s=y,f=o=0,oe.t=u,oe.h=r,oe.wx=C,oe.wz=s,$.t.value=u,$.phase.value=r,$.air.value.set(C,s),$.strength.value=T(r,0,.12)*(1-T(r,.82,1));let S=T(r,.49,.79),P=T(r,.01,.26)*(1-.79*T(r,.67,.95)),[_,w]=it(P,S);if($.center.value.set(...w),nt(_,w,T(r,.29,be),T(r,.17,.37)*(1-T(r,.64,.82))),ct(w,T(r,.49,.65),T(r,.59,.9)),pt){let B=N=>{let O=(r-be+.024-N)/.245;if(O<=0||O>=1)return;let R=(N?3.5:4.7)*(1-(1-O)**3);ve(c(w,0,.066),R,R,{type:5,spin:.17*u,tilt:ue,opacity:T(O,0,.1)*(1-T(O,.12,.95))*(N?.61:1)})};B(0),(q.impact==="wall"||q.impact==="crater")&&B(.1)}J.setDrawRange(0,o),b.setDrawRange(0,j(0,f-1)*6),Y.visible=o>0,D.visible=f>0,qe(lt,o),qe(ft,f*2),Be=!0}}var _t=Ce({key:"babylon",kinds:[Ve({kind:"babylon",render:Ze,camera:{rig:"formation",shot:"rise"}})]});export{_t as default};
