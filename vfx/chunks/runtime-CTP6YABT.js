import{a as V}from"./chunk-OA6WG5WZ.js";import{a as R}from"./chunk-GOPSVBBW.js";import"./chunk-OL4LW6HG.js";import{a as T,b as _}from"./chunk-BSE2IBWT.js";import"./chunk-HL5FKDRK.js";import{c as P,d as S}from"./chunk-MSGRNQMA.js";import"./chunk-NILJDG6C.js";import{J as H}from"./chunk-2IJQVXZP.js";import{da as G,f as E}from"./chunk-NWZ6C47M.js";import"./chunk-Z6D47EXR.js";import"./chunk-6UW75IXT.js";function A(g,w){let B=w.lod??0,x=B<2&&w.quality!=="eco",{sin:D,PI:I}=Math,b=I*2,{foil:m,node:v,track:L,frame:z,add:s,finish:N}=V(x),O=g.children.length,F=R(g,w,(C,a)=>{let $=w.script||_()[C].script,M={...a},h=(r,c)=>{M[r]=(...i)=>(c(...i),a[r](...i))};if(h("rock",(r,c,i,o=.43,e=49)=>m(r,c,s(c,i),o,e)),h("line",(r,c,i,o=.12,e=13)=>{L(r,c,i,o,e),e<=8&&v(r+e,i,Math.min(.46,.19+o),20)}),h("zap",(r,c,i,o=1)=>{let[e,t]=z(c,i),n=s(i,c,-1),f=x?7:4;for(let d=0;d<f;d++){let u=d/f,p=d%2?1:-1,y=s(c,n,u),l=s(c,n,u+.94/f);m(r+10*u,s(y,e,.21*p*o),s(s(l,e,-.21*p*o),t,.3*o),.104*o,21,2)}v(r+10,i,.31*o)}),h("path",(r,c,i,o)=>{let e=x?10:5;for(let t=0;t<e;t++){let n=t/e,f=o(n),d=o(n+.85/e);m(r+c*n,f,d,i*.69,21,2)}}),h("hit",(r,c=a.G,i=1)=>{let o=x?9:5;for(let e=0;e<o;e++){let t=e*b/o,n=a.face(c,t,.29*i,.04),f=a.face(c,t+.18,(e%2?1.06:1.44)*i,.59*D(t*3));m(r,n,f,.122*i,19,3)}}),h("spiral",(r,c,i,o,e,t=1.7,n=30,f=.11,d=0,u=0)=>{let p=x?18:8,y=l=>a.ring(a.mix(c,i,l),u+b*t*l,o+(e-o)*l);for(let l=0;l<p;l+=2)m(r+l/p*n,y(l/p),y((l+1)/p),f*.93,24,2)}),h("wall",(r,c,i,o,e)=>{for(let t=0;t<o;t++)v(r+t,a.face(c,b*t/o+e,i,-.21),.34)}),C===24){let r=[-2.86,4.35,-.3],c=[2.86,4.35,-.3],i=[a.A,a.H,a.B,a.L,c];for(let e=0;e<4;e++){let t=i[e],n=i[e+1],[f,d]=z(t,n),u=a.mix(t,n,.32),p=a.mix(t,n,.68);m(11+e*6,s(t,d,.24),s(u,f,.43),.23,26),m(13+e*6,s(u,f,.43),s(p,f,-.34),.16,26),m(15+e*6,s(p,f,-.34),s(n,d,.24),.21,26)}v(31,r,.51,25),v(36,c,.51,25),v(42,a.C,.62,21);let o=[a.G,[-.98,.61,.59],[.83,1.08,.32],[-.65,1.58,.44],a.C];for(let e=0;e<4;e++){let t=o[e],n=o[e+1];m(42+2.25*e,t,n,.23,26,2),v(42+2.25*e,t,.18,21)}for(let e=-2;e<=2;e++){let t=a.plus(a.H,1.42*e,0);m(51,a.C,t,.18,24,2),v(63,t,.25,17)}}T($,M)},{prism:!0}),j=N();if(!j)return F;let U=g.children[O].material.uniforms,W=H({uniforms:U,side:E,transparent:!0,depthWrite:!0,forceSinglePass:!0,vertex:`
      attribute vec3 pivot,bary;
      attribute vec4 clockFace;
      uniform float phase,time;
      uniform vec2 gust;
      varying vec3 uvw,local;
      varying vec4 info;
      void main(){
        float f=clamp((phase-clockFace.x)/clockFace.y,0.,1.);
        float role=clockFace.z;
        float start=role<.5?.29:role>2.5?.24:.13;
        float reveal=smoothstep(0.,start,f)*(1.-smoothstep(.71,1.,f));
        vec3 p=pivot+(position-pivot)*reveal;
        if(role>2.5){
          p+=normalize(position-pivot+vec3(.001))*f*f*.85;
          p.xz+=gust*.021*f*f;
        }
        uvw=bary;local=p;
        info=vec4(clockFace.w,role,f,reveal);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        if(reveal<.001)gl_Position=vec4(3.,3.,1.,1.);
      }
    `,fragment:`
      uniform vec3 dusk,accent,tip;
      uniform float time,phase,mode;
      varying vec3 uvw,local;
      varying vec4 info;
      void main(){
        vec3 d=uvw/max(fwidth(uvw),vec3(.00001));
        float distanceEdge=min(d.x,min(d.y,d.z));
        float edge=1.-smoothstep(.14,1.03,distanceEdge);
        vec3 normal=normalize(cross(dFdx(local),dFdy(local))+vec3(1e-7));
        float light=dot(normal,normalize(vec3(-.32,.68,.69)))*.5+.5;
        float tone=.69*info.x+.31*light;
        float cell=floor(tone*5.)*.25;
        vec3 enamel=mix(dusk,accent,.086+.76*cell);
        vec3 facets=mix(enamel,tip,.84*smoothstep(.57,.85,tone));
        float lead=pow(max(0.,1.-info.z),3.);
        float flash=exp(-abs(uvw.z+.37*uvw.x+info.z*2.-1.03)*27.);
        float stripe=step(.51,info.x)*smoothstep(.53,.87,uvw.z);
        vec3 col=facets*(.63+.51*cell)+tip*(.58*flash+.43*stripe+.36*lead);
        vec3 rim=mix(dusk*.57,tip*1.32,smoothstep(.47,.67,info.x));
        col=mix(col,rim,edge*.84);
        ${x?`
        float notch=abs(uvw.z+.25*uvw.y-.58);
        float foil=1.-smoothstep(.004,.023+fwidth(notch),notch);
        col+=tip*foil*.32*step(.49,info.x);
        `:""}
        if(mode==0.)col=mix(col,vec3(dot(col,vec3(.27,.62,.11))),.21)*.79;
        if(mode==3.)col=mix(floor(col*4.+.39)*.25,dusk*.21,step(.66,edge));
        float fade=smoothstep(.0,.16,info.w)*(1.-smoothstep(86.,100.,phase));
        if(fade<.005)discard;
        gl_FragColor=vec4(col,fade*(info.y>1.5?.85:.96));
      }
    `}),k=new G(j,W);return k.frustumCulled=!1,k.renderOrder=4,k.name="Prism · folded optics",g.add(k),F}var oe=S({key:"prism",kinds:[P({kind:"prism",render:A,camera:{rig:"crystal"}})]});export{oe as default};
