import{a as O}from"./chunk-GOPSVBBW.js";import"./chunk-OL4LW6HG.js";import{a as y,b as u}from"./chunk-ECTZFI5T.js";import"./chunk-HL5FKDRK.js";import{c as d,d as g}from"./chunk-MSGRNQMA.js";import"./chunk-NILJDG6C.js";import{b as M}from"./chunk-XORA44DK.js";import{J as q}from"./chunk-2IJQVXZP.js";import{D as k,Da as T,Ea as b,O as l,da as z,f as h,h as x,i as w}from"./chunk-NWZ6C47M.js";import"./chunk-Z6D47EXR.js";import"./chunk-6UW75IXT.js";function C(c,e){let m=!!e.typhoon||e.variant===72,f=O(c,e,(t,o)=>y(m?"j4 K13 c49":e.script||u()[t].script,o),{psy:!0});if(!m)return f;let r={p:{value:0},gust:{value:new k},tint:{value:new l(e.colors[1])},rim:{value:new l(e.colors[2])},mode:{value:["cinematic","natural","stylized","toon"].indexOf(e.style)}},i=Math.min(3,e.lod|0);function p(t,o,a,F,n){let _=M(t,o,{layer:[Float32Array.from({length:o},(D,P)=>P),1]}),v=`
      uniform vec3 tint,rim;
      uniform float p,mode;
      uniform vec2 gust;
      varying vec4 v;
    `,s=new z(_,q({uniforms:r,transparent:!0,side:h,forceSinglePass:!0,depthWrite:n,blending:n?x:w,chunks:["hash11_psyche"],vertex:v+"attribute float layer;"+a,fragment:v+F.replace("DONE","")}));s.frustumCulled=!1,s.renderOrder=n?6:9,c.add(s)}return p(new b(2,2,[92,68,46,26][i],1),[43,31,24,16][i],`
    void main(){
      float f=uv.x,k=hash(layer),s=position.y;
      float grow=smoothstep(.04,.44,p)*(1.-smoothstep(.65,.94,p));
      float a=layer*2.39+f*10.51-17.*p;
      float height=fract(layer*.163+p*.27);
      float y=(.11+3.1*height+1.86*f+.24*sin(a*2.+layer))*grow;
      float r=(.57+.56*k+1.61*pow(y*.19,2.1))*grow;
      float bend=.28*sin(y*1.41+p*4.)+.022*y*gust.x;
      vec3 q=vec3(r*cos(a)+bend,.12+y,r*sin(a));
      q.y+=s*(.035+.31*k*k)*sin(f*3.14159);
      q.xz+=gust*.021*y;
      v=vec4(f,s,k, grow*sin(height*3.14159));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
    }`,`
    void main(){
      float edge=abs(v.y);
      float noise=.51+.49*sin(52.*v.x+sin(11.*v.x+12.*p)*8.+v.z*38.);
      float stripe=exp(-19.*abs(edge-.63));
      float a=(.21-.2*edge+stripe*.59)*v.w*sin(v.x*3.14159);
      if(mode==3.)a=step(.16,a)*.57;
      vec3 c=mix(tint,rim,.15+stripe*.47);
      gl_FragColor=vec4(c,a*(.54+.51*noise));DONE
    }`,!1),p(new T(1,0),[135,95,64,34][i],`
    void main(){
      float age=fract(layer*.457+p*1.61);
      float a=layer*2.39+11.*age-22.*p;
      float grow=smoothstep(.11,.36,p)*(1.-smoothstep(.67,.96,p));
      float y=4.8*age*grow;
      float radius=(.81+1.3*hash(layer)+.91*age)*grow;
      vec3 q=vec3(radius*cos(a),y+.09,radius*sin(a));
      q.xz+=gust*.17*age;
      float size=(.039+.142*pow(hash(layer+.25),4.))*sin(age*3.14)*grow;
      vec3 rock=position*vec3(1.,.51,1.96)*size;
      rock.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*rock.xz;
      q+=rock;
      v=vec4((modelViewMatrix*vec4(q,1.)).xyz,grow);
      gl_Position=projectionMatrix*vec4(v.xyz,1.);
    }`,`
    void main(){
      vec3 n=normalize(cross(dFdx(v.xyz),dFdy(v.xyz)));
      float gleam=max(0.,dot(n,normalize(vec3(-.6,.8,.2))));
      gl_FragColor=vec4(vec3(.021,.036,.048)+tint*.19*gleam+rim*pow(gleam,5.),v.w);DONE
    }`,!0),(t,o=0,a=0)=>{f(t,o,a),r.p.value=t/e.duration,r.gust.value.set(o,a)}}var K=g({key:"psyche",kinds:[d({kind:"psyche",render:C,camera:{rig:"force"}})]});export{K as default};
