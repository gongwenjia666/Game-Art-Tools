import{a as Y}from"./chunk-6NRNPTHO.js";import{c as D,d as A}from"./chunk-MSGRNQMA.js";import{b as I,c as W}from"./chunk-XORA44DK.js";import{J as T}from"./chunk-2IJQVXZP.js";import{Ca as S,D as F,Ea as O,O as C,W as V,Y as G,da as M,f as P,h as E,i as _}from"./chunk-NWZ6C47M.js";import{a as B,c as N}from"./chunk-Z6D47EXR.js";import"./chunk-6UW75IXT.js";function L(d,t){let x=[],f=[],y=[];function s(e,c){let u=e==="s"||e==="k",m=e==="h"||e==="a",i=e==="d"?-.91:e==="l"||e==="b"?-1.49:-1.35,b=e==="p"||e==="t"||m?-2.64:i-.7;function o(a,...l){let w=x.length/3;for(let g=0;g<l.length;g++){let[j,h,r,z]=l[g];for(let p=0;p<4;p++){if(x.push(j,h+(p===0?r:p===2?-r:0),p===1?z:p===3?-z:0),f.push(c,a,p),!g)continue;let v=w+g*4+p,k=w+g*4+(p+1)%4;y.push(v-4,k-4,v,v,k-4,k)}}}if(o(1,[b-.14,0,.001,.001],[b,0,.126,.126],[b+.14,0,.06,.06],[i,0,.06,.06]),t)for(let a=0;a<6;a++){let l=b+.12+a*.077;o(2,[l,0,.064,.064],[l+.033,0,.074,.074],[l+.052,0,.064,.064])}if(!m){let a=e==="d"?.23:e==="r"?.37:.43;o(2,[i-.14,0,.001,.001],[i-.031,0,a*.71,.136],[i+.072,0,a,.074],[i+.16,0,.09,.062]);for(let l of[-1,1])o(3,[i,.014*l,.01,.09],[i+.04,l*a*.7,.067,.111],[i+.26,l*a*1.14,.001,.001])}if(e==="a")o(2,[i,0,.067,.067],[-.62,0,.071,.071],[-.2,0,.12,.099],[.48,0,.072,.088]),o(0,[-.89,0,.001,.001],[-.47,0,.71,.094],[-.13,0,.83,.138],[.14,0,.63,.11],[.37,0,.08,.019]),o(3,[-.46,0,.001,.149],[-.16,0,.52,.16],[.09,0,.002,.131]);else if(e==="h")o(2,[i,0,.057,.066],[-.52,0,.073,.085],[-.16,0,.22,.11]),o(0,[-.78,0,.49,.136],[-.66,0,.66,.28],[.11,0,.69,.28],[.28,0,.47,.136]),o(3,[-.51,0,.57,.304],[-.39,0,.64,.325],[-.33,0,.67,.324]);else{let a={d:.12,r:.066,s:.14,k:.16,l:.16,p:.167,t:.101,f:.125,b:.263}[e],l=e==="p"?.94:e==="d"?.37:.68,w=[],g=[],j=e==="f"?t?52:26:u?t?24:14:9;for(let h=0;h<=j;h++){let r=h/j,z=i+(l-i)*r,p=u?(e==="k"?.32:.19)*r*(r-.56)*3:e==="f"?.076*Math.sin(r*19):0,v=a*(.96-.19*r)*Math.min(1,5*(1-r));e==="p"&&(v*=.37+.79*Math.sin(Math.PI*r*r)),e==="b"&&(v*=1+.17*Math.sin(r*21)),e==="k"&&(v*=.68+r*.85);let k=v*.43+.008;w.push([z,p,v,k]),g.push([z,p,v*.18,k+.019])}if(o(0,...w),o(3,...g),e==="t")for(let h of[-1,1])o(0,[-.98,0,.038,.047],[-.57,.29*h,.093,.053],[.13,.34*h,.072,.049],[.58,.29*h,.001,.001]);e==="k"&&o(3,[.15,.22,.056,.042],[.45,.42,.094,.069],[.51,.05,.001,.001])}}s(d[0],1),s(d[1],-1);let n=new G;return n.setAttribute("position",new V(x,3)),n.setAttribute("traits",new V(f,3)),n.setIndex(y),n.computeVertexNormals(),n}function $(d,t,x,f){if(!t.loop&&(t.lod|0)<3){let y=Math.max(16,Math.round((t.density??1)*(f?129:68))),s=N(y*3,B(t.seed??t.id)),n=W({count:y,attributes:{jitter:[s,3]}}),e=T({uniforms:x,transparent:!0,depthWrite:!1,blending:_,vertex:`
        uniform float phase,angle;
        uniform vec2 drift;
        attribute vec3 jitter;
        varying vec4 v;
        void main(){
          float t=(phase-.444)*${t.duration.toFixed(5)};
          float age=(t-.055*jitter.z)/(.21+.41*jitter.y);
          if(age<0.||age>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
          float a=angle+6.2831853*jitter.x;
          vec3 force=vec3(cos(a),sin(a),jitter.z-.5)*(.48+1.93*jitter.y);
          vec3 p=vec3(0.,2.46,.57)+force*(age*1.74-.74*age*age);
          p.y-=1.11*age*age;
          p.xz+=drift*.055*age*age;
          vec4 mv=modelViewMatrix*vec4(p,1.);
          vec3 vel=force*(1.74-1.48*age)-vec3(0.,2.22*age,0.);
          vec2 dir=normalize((mat3(modelViewMatrix)*vel).xy+.00001);
          vec2 size=vec2(.007+.015*jitter.x,.016+.16*jitter.z*(1.-age));
          mv.xy+=mat2(dir.y,-dir.x,dir.x,dir.y)*(position.xy*size)*length(modelViewMatrix[0].xyz);
          gl_Position=projectionMatrix*mv;
          v=vec4(position.xy,jitter.x,1.-smoothstep(.22,1.,age));
        }`,fragment:`
        uniform vec3 first,second;
        varying vec4 v;
        void main(){
          float d=length(v.xy);
          float a=1.-smoothstep(.08,.98,d);
          vec3 col=mix(first,second,v.z)+vec3(1.,.86,.49)*exp(-3.1*d);
          gl_FragColor=vec4(2.36*col,a*v.w);
        }`}),c=new M(n,e);c.name="Duel · collision sparks",c.frustumCulled=!1,c.renderOrder=10,d.add(c)}if(t.variant===24||t.variant===68){let s=function(n,e,c,u,m=!1){let i=Float32Array.from({length:e},(l,w)=>w),b=I(n,e,{layer:[i,1]}),o=`
        uniform float phase,angle,style;
        uniform vec2 drift;
        uniform vec3 first,second;
        varying vec4 v;
      `,a=new M(b,T({uniforms:x,transparent:!0,side:P,forceSinglePass:!0,depthWrite:m,blending:m?E:_,chunks:["hash11_duel"],vertex:o+"attribute float layer;"+c,fragment:o+u.replace("DONE","")}));a.frustumCulled=!1,a.renderOrder=m?8:9,d.add(a)};if(t.variant===24){let n=new S([[0,-.61],[.22,-.57],[.23,.29],[.51,.3],[.58,.44],[.49,.62],[.16,.71],[0,.71]].map(e=>new F(...e)),8);s(n,f?36:20,`
        varying float cap;
        void main(){
          float t=clamp((phase-.417-.053*hash(layer))/.394,0.,1.);
          float a=layer*2.39+.34*hash(layer+.31);
          float rad=(1.-pow(1.-t,2.))*(1.72+2.14*hash(layer+.41));
          vec3 p=vec3(cos(a)*rad,2.46+sin(a)*rad+1.46*t-2.71*t*t,.51+1.7*t*sin(layer*37.));
          p.xz+=drift*.18*t*t;
          vec3 b=position*(.096+.196*hash(layer+.33))*sin(t*3.14159);
          float twist=a+t*7.;
          b.xy=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*b.xy;
          b.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*b.xz;
          vec4 mv=modelViewMatrix*vec4(p+b,1.);
          cap=position.y;
          v=vec4(mv.xyz,1.-smoothstep(.59,1.,t));
          gl_Position=projectionMatrix*mv;
        }`,`
        varying float cap;
        void main(){
          vec3 n=normalize(cross(dFdx(v.xyz),dFdy(v.xyz)));
          float key=clamp(dot(n,normalize(vec3(-.6,.57,.53))),0.,1.);
          vec3 pigment=cap>.28?vec3(.94,.49,.15):vec3(.49,.61,.82);
          vec3 col=pigment*(.24+.84*key)+pow(key,13.)*1.35;
          if(cap>.43&&cap<.52)col+=vec3(.86,.21,.03);
          gl_FragColor=vec4(col,v.w);DONE
        }`,!0),s(new O(2,2,f?74:36,1),10,`
        void main(){
          float f=uv.x;
          float t=clamp((phase-.419-.009*layer)/.32,0.,1.);
          float a=layer*2.39+f*2.79+t*1.81;
          float r=(1.-pow(1.-t,2.))*(1.91+.91*hash(layer))+.078*sin(14.*f+layer);
          r+=position.y*(.023+.082*hash(layer+1.));
          vec3 p=vec3(cos(a)*r,2.46+sin(a)*r,.63+.51*sin(a));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
          v=vec4(uv.x,position.y,hash(layer),sin(t*3.14159));
        }`,`
        void main(){
          float glow=pow(max(0.,1.-abs(v.y)),1.6);
          gl_FragColor=vec4(mix(vec3(1.,.26,.04),vec3(1.,.84,.43),glow)*1.76,glow*v.w*sin(v.x*3.14));DONE
        }`)}else s(new O(2,2,f?96:44,1),f?18:11,`
        vec2 endpoint(float side,float x){
          float recoil=smoothstep(.51,.91,phase);
          float spring=sin(76.*max(0.,phase-.444))*exp(-19.*abs(phase-.444));
          float attack=smoothstep(.04,.44,phase);
          float angle0=angle+(side<0.?2.08:0.)+side*(.92*(1.-attack+.36*recoil)-.09*exp(-abs(phase-.444)*31.)-.45*recoil);
          return vec2(0.,2.46+.33*recoil)+vec2(cos(angle0),sin(angle0))*(x-1.51*(1.-attack)-1.08*recoil-.18*spring);
        }
        void main(){
          float f=uv.x,k=hash(layer);
          float rise=sin(f*3.14159);
          float signY=mod(layer,2.)<.5?1.:-1.;
          float end=signY>0.?.94:-2.57;
          vec2 p=mix(endpoint(-1.,end),endpoint(1.,end),f);
          float noise=hash(floor(phase*39.)+floor(f*36.)+layer*81.);
          p.y+=signY*rise*(.79+1.62*k+.15*sin(7.*f+layer+phase*24.));
          p.xy+=.32*rise*vec2(cos(47.*f+layer+phase*8.),noise-.5);
          p.x+=position.y*(.022+.063*k)+drift.x*.032*rise;
          vec3 pt=vec3(p,.64+rise*sin(f*6.+layer)*.51);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
          v=vec4(f,position.y,k,smoothstep(.23,.45,phase)*(1.-smoothstep(.66,.86,phase)));
        }`,`
        void main(){
          float edge=pow(max(0.,1.-abs(v.y)),1.35);
          float surge=pow(.5+.5*cos(v.x*27.-phase*71.),5.);
          vec3 c=mix(vec3(.12,.45,1.),vec3(.71,.34,1.),v.z)+.68*surge;
          gl_FragColor=vec4(c*1.61,edge*v.w*(.53+.47*surge));DONE
        }`)}}function q(d,t){let x=Y(d,t,{mode:2}),f=(t.lod|0)<2,y=L(t.arms||"ll",f),s={phase:{value:0},angle:{value:(t.tilt||0)*Math.PI/180},hold:{value:t.loop?1:0},drift:{value:new F},first:{value:new C(t.colors[1])},second:{value:new C(t.colors[0])},style:{value:["cinematic","natural","stylized","toon"].indexOf(t.style)}},n=T({uniforms:s,transparent:!0,side:P,forceSinglePass:!0,depthWrite:!1,vertex:`
      uniform float phase,angle,hold;
      attribute vec3 traits;
      varying vec3 n,tag;
      varying vec4 edge;
      void main(){
        float cycle=sin(phase*6.283185);
        float t=hold>.5?.452+.062*cycle:phase;
        float attack=smoothstep(.04,.44,t);
        float recoil=smoothstep(.51,.91,t);
        float s=traits.x;
        float delta=t-.444;
        float hit=exp(-abs(delta)*31.);
        float spring=sin(76.*max(0.,delta))*exp(-19.*abs(delta));
        float sweep=1.-attack+.36*recoil;
        float theta=angle+(s<0.?2.08:0.)+s*(.92*sweep-.09*hit-.45*recoil);
        mat2 turn=mat2(cos(theta),sin(theta),-sin(theta),cos(theta));
        vec3 p=position;
        p.x-=1.51*(1.-attack)+1.08*recoil+.18*spring;
        p.xy=turn*p.xy;
        p.z+=.39+s*(.136-.086*hit)+.1*(1.-attack);
        p.y+=2.46+.33*recoil;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        n=normalMatrix*vec3(turn*normal.xy,normal.z);
        tag=traits;
        float alpha=smoothstep(.015,.23,t)*(1.-smoothstep(.59,.87,t));
        edge=vec4(position.x,position.y,alpha,hit);
      }`,fragment:`
      uniform vec3 first,second;
      uniform float phase,style;
      varying vec3 n,tag;
      varying vec4 edge;
      void main(){
        if(edge.z<.004)discard;
        vec3 pigment=tag.x>0.?first:second;
        vec3 normal=n/max(length(n),.00001);
        float side=abs(dot(normal,normalize(vec3(.2,.8,.55))));
        float gleam=pow(side,16.);
        float horizon=reflect(vec3(0.,0.,-1.),normal).y;
        float metal=smoothstep(-.17,.094,horizon);
        float bevel=pow(max(0.,1.-abs(normal.z)),2.6);
        float polish=.5+.5*sin(edge.x*76.+sin(edge.x*18.+tag.x*5.)*2.7);
        float stripe=exp(-26.*abs(edge.x+2.55-5.*phase));
        float strike=edge.w*exp(-abs(edge.x)*6.);
        float flame=.73+.24*sin(edge.x*8.-phase*35.);
        vec3 color=mix(vec3(.025,.038,.055),pigment,.18+.61*side);
        color+=vec3(.086,.11,.14)*side+vec3(gleam*.83);
        color*=.63+.59*metal+.059*polish;
        color+=vec3(.56,.71,.87)*bevel+vec3(.73,.97,1.)*exp(-31.*abs(horizon-.064));
        if(tag.y>.5)color=vec3(.057,.032,.031)+.063*side;
        if(tag.y>1.5)color=vec3(.83,.44,.16)*(.31+side)+gleam;
        if(tag.y>2.5)color=pigment*(flame*2.56)+vec3(.09,.13,.17);
        color+=vec3(1.,.96,.79)*(1.73*stripe+3.16*strike);
        if(style>1.5)color=floor(color*4.)*.25;
        gl_FragColor=vec4(color,edge.z);
      }`}),e=new M(y,n);return e.frustumCulled=!1,e.renderOrder=7,e.name="Duel · forged pair",d.add(e),$(d,t,s,f),(c,u=0,m=0)=>{x(c,u,m),s.drift.value.set(u,m),s.phase.value=t.loop?c/t.duration%1:c/t.duration}}var se=A({key:"duel",kinds:[D({kind:"duel",render:q,camera:{rig:"elemental"}})]});export{se as default};
