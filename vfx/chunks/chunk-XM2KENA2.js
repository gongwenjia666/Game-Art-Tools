import{a as Je}from"./chunk-4LNE7MCG.js";import{h as vt}from"./chunk-TAZLUANW.js";import{b as ie}from"./chunk-HUD3MJJR.js";import{c as te}from"./chunk-XORA44DK.js";import{J as X}from"./chunk-2IJQVXZP.js";import{A as Ie,Ba as dt,C as K,D as J,Da as Ue,E as Se,Ea as ee,F as P,H as he,Ia as Xe,K as fe,M as Ge,N as de,O as G,Pa as ut,Qa as pt,T as Ke,W as Ve,Y as Ae,ca as ge,da as U,e as rt,f as Z,fa as lt,ga as qe,h as it,ha as De,i as Q,p as st,sa as ft,y as ct}from"./chunk-NWZ6C47M.js";import{a as D,c as je}from"./chunk-Z6D47EXR.js";var Ft=(r,e)=>r.dot(e)+.043*Math.sin(13*r.x+7*r.y-9*r.z)+.022*Math.sin(19*r.z-27*r.y)+.014*Math.sin(34*r.x-17*r.z+8*r.y),mt=`
  varying vec3 vSurface;
  uniform vec4 uCutPlane;
  uniform vec3 uCutHue;
  float cutEdge(vec3 p){
    return dot(uCutPlane.xyz,p)+.043*sin(13.*p.x+7.*p.y-9.*p.z)
      +.022*sin(19.*p.z-27.*p.y)+.014*sin(34.*p.x-17.*p.z+8.*p.y);
  }
`;function _t(r){let e=new fe().copy(r.matrixWorld).invert(),s=new fe,i=new P,c=new P,o=new P,a=[],t=0;return r.traverseVisible(f=>{if(!f.isMesh||f.material.side===rt||f.name.startsWith("dummy_shadow"))return;let{index:n,attributes:{position:p}}=f.geometry,l=Math.floor((n??p).count/3),d=new Float64Array(l);s.multiplyMatrices(e,f.matrixWorld);let u=(v,m)=>v.fromBufferAttribute(p,n?n.getX(m):m).applyMatrix4(s);for(let v=0;v<l;v++)u(i,3*v),u(c,3*v+1),u(o,3*v+2),t+=c.sub(i).cross(o.sub(i)).length(),d[v]=t;l&&a.push({mesh:f,cumulative:d,total:t})}),{batches:a,total:t}}function Wt(r,e){let s=0,i=r.length-1;for(;s<i;){let c=s+i>>1;r[c].total>e?i=c:s=c+1}return r[s]}function ht(r,e,s){r.updateWorldMatrix(!0,!0);let{batches:i,total:c}=_t(r),o=D(s),a=new Map;for(let t=0;t<e;t++){let f=o()*c,{mesh:n,cumulative:p}=Wt(i,f),l=0,d=p.length-1;for(;l<d;){let y=l+d>>1;p[y]>f?d=y:l=y+1}let u=n.geometry.index,v=y=>u?u.getX(3*l+y):3*l+y,m=Math.sqrt(o()),h=o()*m;a.has(n)||a.set(n,[]),a.get(n).push({i:t,a:v(0),b:v(1),c:v(2),u:1-m,v:h,w:m-h})}return a}function Bt(r,e){let s=new fe().copy(r.matrixWorld).invert(),i=new fe,c=new P,o=1/0,a=-1/0;return r.traverseVisible(t=>{if(!t.isMesh||t.name.startsWith("dummy_shadow"))return;i.multiplyMatrices(s,t.matrixWorld);let f=t.geometry.attributes.position;for(let n=0;n<f.count;n++){let p=c.fromBufferAttribute(f,n).applyMatrix4(i).dot(e);o=Math.min(o,p),a=Math.max(a,p)}}),[o-.13,a+.13]}function gt(r,e,s,i){let c=r.group,o=new fe,a=new fe,t=new P,f=new Float64Array(s*3),n=new Float32Array(s),p=new Float32Array(s*8),l=[],d=6,u=new P,v=Array.from(e,([h,y])=>({mesh:h,points:y.slice(),left:0}));function m(h,y,b,w,z){let{mesh:V,points:x}=h,M=V.geometry.attributes.position;a.multiplyMatrices(o,V.matrixWorld);let k=0;for(;k<h.left;){let E=x[k],{i:L,u:$,v:le,w:oe,a:B,b:O,c:W}=E,I=3*L;t.set(M.getX(B)*$+M.getX(O)*le+M.getX(W)*oe,M.getY(B)*$+M.getY(O)*le+M.getY(W)*oe,M.getZ(B)*$+M.getZ(O)*le+M.getZ(W)*oe).applyMatrix4(a);let Y=(Ft(t,u)-z)*(y?-1:1);if(t.applyMatrix4(c.matrix),w&&(Y>=0||w===d)){let ae=(y*s+L)*4,re=Y<=0?1:K.clamp(-n[L]/(Y-n[L]),0,1),ve=f[I],F=f[I+1],g=f[I+2];p[ae]=ve+(t.x-ve)*re,p[ae+1]=F+(t.y-F)*re,p[ae+2]=g+(t.z-g)*re,p[ae+3]=b+.28*(w-1+re)/d,x[k]=x[--h.left],x[h.left]=E}else f[I]=t.x,f[I+1]=t.y,f[I+2]=t.z,n[L]=Y,k++}}for(let h of[0,1]){let y=h?.58:.14;i(y+.14),c.updateWorldMatrix(!0,!0),o.copy(c.matrixWorld).invert(),u.setFromMatrixPosition(r.sockets.weapon_tip.matrixWorld).applyMatrix4(o),u.y-=.91,u.length()<.05&&u.set(-.35,1,.3),u.normalize();let[b,w]=Bt(c,u),z=new he(u.x,u.y,u.z,0),V=x=>z.setW(K.lerp(b,w,h?x:1-x));for(let x of v)x.left=x.points.length;for(let x=0;x<=d;x++){let M=x/d;i(y+.28*M),c.updateWorldMatrix(!0,!0),o.copy(c.matrixWorld).invert();let k=V(M).w;for(let E of v)E.left&&m(E,h,y,x,k)}l.push(V)}return{anchors:p,planes:l}}var{clamp:yt}=K;function jt(r,e,s){let i={value:new he(0,0,0,10)},c={value:new fe},o=new Set,a=new Set,t=new ut({depthPacking:ct}),f=new pt;function n(d){d.isMesh&&(d.name.startsWith("dummy_shadow")?a.add(d.material):o.add(d.material),d.castShadow&&(d.customDepthMaterial=t,d.customDistanceMaterial=f))}r.traverse(n),e.forEach(n);let p=r.getObjectByName("dummy_torso").material;function l(){p.removeEventListener("dispose",l),t.dispose(),f.dispose()}p.addEventListener("dispose",l);for(let d of[...o,t,f]){let u=d.onBeforeCompile,v=d.customProgramCacheKey();d.customProgramCacheKey=()=>v+"-surface-cut",d.onBeforeCompile=function(m,h){u.call(this,m,h),Object.assign(m.uniforms,{uCutPlane:i,uToActor:c,uCutHue:{value:s}}),m.vertexShader=`uniform mat4 uToActor; varying vec3 vSurface;
`+m.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vSurface=(uToActor*modelMatrix*vec4(transformed,1.)).xyz;
        `),m.fragmentShader=mt+m.fragmentShader.replace("#include <clipping_planes_fragment>",`
          #include <clipping_planes_fragment>
          float cutGap=uCutPlane.w-cutEdge(vSurface);
          if(cutGap<0.)discard;
        `).replace("#include <tonemapping_fragment>",`
          float lip=1.-smoothstep(.013,.031,cutGap);
          float seam=1.-smoothstep(.026,.085,cutGap);
          gl_FragColor.rgb*=1.-.86*seam;
          gl_FragColor.rgb+=uCutHue*(2.6*lip+.42*exp(-19.*cutGap))+
            vec3(1.,.92,.76)*(1.-smoothstep(.002,.012,cutGap));
          #include <tonemapping_fragment>
        `)}}return(d,u)=>{let v=d>=.5?1:0,m=yt((d-(v?.58:.14))/.28,0,1);if(d<=.14||d>=.86){i.value.set(0,0,0,10);return}r.updateWorldMatrix(!0,!1),c.value.copy(r.matrixWorld).invert(),i.value.copy(u[v](m));let h=v?m:1-m;for(let y of a)y.opacity*=h;for(let y of e)y.visible=h>0}}function It(r,e,s,i,c){let o=new qe(new Float32Array(e*8),4),a=new qe(new Float32Array(e*8),4),t=D(s^353261);for(let u=0;u<e;u++){let v=6.28318*t(),m=t(),h=t();a.setXYZW(u,v,m,h,1),a.setXYZW(u+e,v,m,h,-1)}let f=te({count:2*e,attributes:{anchor:o,spin:a}}),n={hue:{value:i},phase:{value:0},trails:{value:c?0:1}},p=X({uniforms:n,transparent:!0,depthWrite:!1,blending:Q,vertex:`
      attribute vec4 anchor,spin;
      uniform float phase,trails;
      varying vec2 uvFlake;
      varying float energy,turn;
      void main(){
        float age=(phase-anchor.w)*spin.w;
        float life=.18+.23*spin.y;
        float f=clamp(age/life,0.,1.);
        float arc=spin.x+f*(1.9+spin.z*1.6);
        float radius=f*(.32+.94*spin.y);
        float rise=f*(.34+1.23*spin.z)*clamp(.65*(2.76-anchor.y),.16,1.)-.19*f*f;
        vec3 p=anchor.xyz+vec3(radius*cos(arc),rise,radius*sin(arc));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float angle=spin.x+f*5.7;
        float s=sin(angle),c=cos(angle);
        turn=abs(sin(spin.x+f*12.));
        uvFlake=position.xy;
        float size=(.013+.038*spin.z*spin.z)*length(modelMatrix[0].xyz);
        energy=step(0.,age)*(1.-smoothstep(.04,.98,f))*(.45+.55*turn);
        vec2 stretch=vec2(.51+.49*turn,1.24+trails*1.53*sin(f*3.14159));
        mv.xy+=mat2(c,s,-s,c)*(position.xy*stretch)*size;
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform vec3 hue;
      varying vec2 uvFlake;
      varying float energy,turn;
      void main(){
        float d=abs(uvFlake.x)+abs(uvFlake.y);
        float glint=1.-smoothstep(.07,.55,d);
        vec3 tint=hue*(1.24+turn)+vec3(.95,.74,.45)*glint;
        gl_FragColor=vec4(tint,energy*(glint+.58*exp(-3.*dot(uvFlake,uvFlake))));
      }`}),l=new U(f,p);l.name="Surface flakes",l.frustumCulled=!1,l.renderOrder=8,r.add(l);let d;return(u,v)=>{l.visible=u>.14&&u<.86,l.visible&&(d!==v&&(d=v,o.array.set(v.anchors),o.needsUpdate=!0),n.phase.value=u)}}function Gt(r,e,s){let c=new qe(new Float32Array(28),4),o=new qe(new Float32Array(28),4),a={value:0},t=te({count:7,segX:48,attributes:{origin:c,target:o}}),f=X({uniforms:{phase:a,hue:{value:s}},transparent:!0,depthWrite:!1,side:Z,forceSinglePass:!0,blending:Q,vertex:`
      attribute vec4 origin,target;
      uniform float phase;
      varying vec2 uvLine;
      varying float alive;
      vec3 path(float u,float n){
        float a=u*4.9+n*2.39996;
        float radius=sin(3.141593*u)*(.61+.056*n);
        vec3 p=mix(origin.xyz,target.xyz,u);
        p+=radius*vec3(sin(a),.73+.54*cos(a),cos(a));
        return (modelViewMatrix*vec4(p,1.)).xyz;
      }
      void main(){
        float n=float(gl_InstanceID);
        float age=(phase-origin.w)/(target.w-origin.w);
        alive=smoothstep(0.,.11,age)*(1.-smoothstep(.88,1.,age));
        float u=clamp(1.42*age-.42*(1.-uv.x),0.,1.);
        vec3 p=path(u,n);
        vec2 d=path(u+.01,n).xy-p.xy;
        vec2 axis=normalize(vec2(-d.y,d.x)+vec2(.000001,0.));
        float width=(.018-.00125*n)*length(modelMatrix[0].xyz);
        p.xy+=axis*(width*position.y);
        gl_Position=projectionMatrix*vec4(p,1.);
        uvLine=vec2(uv.x,position.y);
      }`,fragment:`
      uniform vec3 hue;
      varying vec2 uvLine;
      varying float alive;
      void main(){
        float center=1.-abs(uvLine.y);
        float tip=smoothstep(.72,.93,uvLine.x);
        float fade=uvLine.x*(1.-smoothstep(.94,1.,uvLine.x));
        gl_FragColor=vec4(hue*(1.+tip)+vec3(.86,.64,.34)*tip,alive*fade*center*center);
      }`}),n=new U(t,f);n.name="Portal threads",n.frustumCulled=!1,n.renderOrder=7,r.add(n);let p;return(l,d)=>{if(n.visible=l>.14&&l<.86,a.value=l,!(!n.visible||p===d)){p=d;for(let u=0;u<7;u++){let v=Math.floor(u*e/7)*4;c.array.set(d.anchors.subarray(v,v+4),u*4);let m=v+e*4;o.array.set(d.anchors.subarray(m,m+4),u*4)}c.needsUpdate=!0,o.needsUpdate=!0}}}function xt(r,e,s,i,{seed:c,hue:o,compact:a}){let t=a?64:384;i[0](.28);let f=ht(e.group,t,c),n=i.map(u=>gt(e,f,t,u)),p=jt(e.group,s,o),l=It(r,t,c,o,a),d=a?null:Gt(r,t,o);return(u,v)=>{let m=n[v];p(u,m.planes),l(u,m),d?.(u,m)}}function vo(r,e){let s=new de;s.scale.setScalar(2.42),r.add(s);let i=vt({as:"Dissolve subject",rotation:[0,-.56,0],rig:{weapon:"katana",cloak:!0,style:"archmage_dusk",motions:[{clip:"idle_ready",at:[0,1]}]}});s.add(i.group);let c=a=>{i.update(a*e.duration,e.duration),i.group.visible=a<.42||a>.58},o=xt(s,i,[],[c],{seed:e.seed,hue:new G(e.colors[0]),compact:e.lod>=2});return a=>{let t=yt(a/e.duration,0,1);c(t),o(t,0)}}function mo(r,e,s,i,c=[]){let o=e.beats.map(n=>p=>s.poseHero(n.start+p*(n.ready-n.start),n)),{seed:a,compact:t}=e.config,f=xt(r,s.hero.rig,c,o,{seed:a,compact:t,hue:i[1]});return(n,p)=>f(p?.u??1,p?.b.i??0)}var H=32,Le=16*H+4,Me=H*H,Pe=K.clamp;function Dt(r,e){let s=new Float32Array(Me),i=e%1231*.063,c=r==="split",o=r==="strip";for(let a=0;a<Me;a++){let t=a%H-16,f=(a>>5)-16,n=.78*Math.sin(t*1.14+f*.44+i)+.58*Math.cos(f*1.5-t*.71)+.47*Math.sin(t*2+f*2.08),p=14.6-Math.hypot(t,f*1.24);o&&(p=Math.min(p,4.7-Math.abs(f-3.1*Math.sin(t*.26)))),c&&(p=Math.min(p,Math.abs(t)-2.9)),r==="island"&&(p=Math.min(p,Math.hypot(t*1.05,f)-5.6)),s[a]=r==="dry"?0:Pe(.5+(p+n)*.34,0,1)}return s}function Ut(r){if(r[Le]<.5)return[];let e=new Float32Array(Me).fill(1/0),s=new Int32Array(Me).fill(-1),i=new Set([Le]);e[Le]=0;let c=Le,o=1/0;for(let t=0;t<Me&&i.size;t++){let f=-1;for(let d of i)(f<0||e[d]<e[f])&&(f=d);i.delete(f);let n=f%H,p=f>>5,l=Math.hypot(28-n,16-p);if(l<o&&(o=l,c=f),!l)break;for(let d=-1;d<=1;d++)for(let u=-1;u<=1;u++){if(n+u<0||n+u>=H||p+d<0||p+d>=H)continue;let v=f+u+d*H;if(r[v]<.5||r[f+u]<.5||r[f+d*H]<.5)continue;let m=e[f]+(d&&u?1.414:1)*(1+5*(1-r[v]));m>=e[v]||(s[v]=f,e[v]=m,i.add(v))}}let a=[];for(let t=c;t>=0&&a.length<Me;t=s[t])a.push([t%H,t>>5]);return a.reverse()}function Xt(r,e,s,i){let c=D(s^989),o=r.map(([t,f],n)=>{let p=n&&n<r.length-1?.69:0;return[t+p*(c()-.5),f+p*(c()-.5),n/(r.length-1),1]}),a=[o];for(let t=0;t<(i?1:10);t++){let f=Pe(Math.round((.23+t*.38196%.62)*(o.length-1)),0,o.length-1),n=[o[f]],p=1.13+Math.PI*t+.45*Math.sin(f);for(let l=1;l<=7;l++){let d=p+1.6*(c()-.5),[u,v,m]=n.at(-1),h=u+Math.cos(d),y=v+Math.sin(d);if((e[Math.round(y)*H+Math.round(h)]??0)<.58)break;n.push([h,y,m+.024,.73-l*.068])}a.push(n)}return a}function et(r,e,s){let i=Dt(r,e),c=Ut(i),o=s?128:256,a=o/H,t=new Uint8Array(o*o*4);for(let n=0;n<o;n++)for(let p=0;p<o;p++){let l=Pe(p/a-.5,0,30.99),d=Pe(n/a-.5,0,30.99),u=(d|0)*H+(l|0),v=l%1,m=d%1,h=(i[u]*(1-v)+i[u+1]*v)*(1-m)+(i[u+H]*(1-v)+i[u+H+1]*v)*m;t[(n*o+p)*4]=Math.round(255*h)}if(c.length>1)for(let n of Xt(c,i,e,s))for(let p=1;p<n.length;p++){let[l,d,u]=n[p-1],[v,m,h,y]=n[p],b=v-l,w=m-d;for(let z=Math.floor((d-3)*a);z<=(d+4)*a;z++)for(let V=Math.floor((l-3)*a);V<=(l+4)*a;V++){if(z<0||V<0||V>=o||z>=o)continue;let x=(V+.5)/a-.5-l,M=(z+.5)/a-.5-d,k=Pe((x*b+M*w)/Math.max(.001,b*b+w*w),0,1),E=Math.round(255*(1-Math.hypot(x-b*k,M-w*k)/2.3)),L=(z*o+V)*4;E<=t[L+1]||(t[L+1]=E,t[L+2]=Math.min(255,Math.round((u+(h-u)*k)*225)),t[L+3]=Math.round(y*255))}}let f=new lt(t,o,o);return f.magFilter=f.minFilter=st,f.needsUpdate=!0,{tex:f,route:c}}var pe=r=>({value:r}),Lt=new J(4.5/32,16.5/32),xe=`
  uniform vec3 deep,arc,hot;
  uniform float age,opacity,clock;
`;function Oe(r,e,s,i,c){let o=new U(s,X({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:Z,...i}));return o.frustumCulled=!1,o.renderOrder=c,o.name=e,r.add(o),o}function Ot(r,e,s){let i=new ee(1,1);Oe(r,"Conductive waterline",i,{uniforms:e,fragmentChunks:["hash21_a","noise2d","tau"],vertex:`
      varying vec2 p;
      uniform vec2 source,span;
      void main(){
        p=uv;
        vec2 ground=(p-source)*span;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(ground.x,0.,ground.y,1.);
      }`,fragment:xe+`
      uniform vec2 source,span;
      uniform sampler2D field;
      varying vec2 p;
      void main(){
        vec4 m=texture2D(field,p);
        float w=clock*TAU;
        float g=noise(p*57.+.4*vec2(cos(w),sin(w)));
        float wet=m.r+.19*(g-.5);
        float border=smoothstep(.35,.55,wet);
        if(border<.005)discard;
        float rim=exp(-abs(wet-.56)*16.);
        float d=length((p-source)*span);
        float flow=noise(p*vec2(13.,43.)+vec2(.34*sin(w),.45*cos(w)));
        float ridge=smoothstep(.72,.99,flow+.08*g);
        vec2 cell=p*vec2(10.,7.);
        float drop=fract(2.*clock+hash(floor(cell)));
        float circles=exp(-63.*abs(length(fract(cell)-.5)-.43*drop))*sin(drop*3.14159);
        vec3 col=vec3(.003,.011,.024)+deep*(.034+.14*flow)+arc*(.024*flow+.052*ridge);
        col+=hot*(ridge*.12+.21*rim+.26*circles);
        float pulse=max(0.,age);
        float front=age*3.24;
        float alive=smoothstep(m.b-.06,m.b+.03,front)*(1.-smoothstep(.33,.9,age));
        float voltage=.76+.24*cos(clock*106.81+m.b*12.);
        float spark=alive*(voltage+1.6*exp(-abs(m.b-front)*18.)+1.27*exp(-abs(m.b+front-1.83)*24.));
        float wire=pow(m.g,18.);
        float spec=pow(m.g,3.);
        float ripple=abs(d-.11-6.1*pulse+.035*g);
        float wave=(exp(-ripple*32.)+.37*exp(-abs(ripple-.19)*38.))*step(0.,age)*(1.-smoothstep(.13,.74,age));
        float hit=exp(-d*3.1-9.*abs(age))*(1.+3.*step(0.,age));
        col+=deep*(wave+.2*hit+spec*alive)*1.5;
        col+=arc*(.32*wave+hit+spark*m.a*(spec*.96+wire*1.1));
        col+=hot*(spark*m.a*wire*3.9+rim*(wave+.36*hit)+.23*hit);
        ${s?"":"col+=arc*spec*spark*ridge*.64+hot*pow(m.g,45.)*spark*m.a;"}
        gl_FragColor=vec4(col,border*opacity*.94);
      }`},2)}function Yt(r,e,s,i,c,o){let a=D(s),t=[],f=[],n=[];function p(u,v,m,h,y,b){let w=[];for(let z=0;z<=m;z++){let V=z/m,x=Math.sin(Math.PI*V),M=u.clone().lerp(v,V);M.x+=x*h*(Math.sin(V*11+b)*.72+a()-.5),M.z+=x*h*(Math.cos(V*15+b)*.57+a()-.5);let k=t.length/3;for(let E of[-1,1])t.push(M.x,M.y,M.z),n.push(E,y*(1-.58*V),M.y/i,x*h);z&&f.push(k-2,k-1,k,k,k-1,k+1),w.push(M)}return w}let l=p(new P,new P(o?i*.26:0,i,o?.1:0),40,i*.118,1,a()*6);for(let u=0;u<(c?2:9);u++){let v=l[4+Math.floor(a()*32)],m=v.clone().add(new P((u%2?.21:-.21)*i,.08*i,(a()-.5)*i*.2));p(v,m,13,i*.045,.46,a()*6)}let d=new Ae().setIndex(f);return d.setAttribute("position",new Ve(t,3)),d.setAttribute("branch",new Ve(n,4)),Oe(r,"Rain leader",d,{uniforms:e,blending:Q,vertex:xe+`
      attribute vec4 branch;
      varying vec3 v;
      void main(){
        vec3 a=position;
        a.x+=sin(clock*144.5+branch.z*7.)*branch.w*.45;
        vec4 eye=modelViewMatrix*vec4(a,1.);
        eye.x+=branch.x*.22*branch.y;
        v=branch.xyz;
        gl_Position=projectionMatrix*eye;
      }`,fragment:xe+`
      varying vec3 v;
      void main(){
        float x=abs(v.x);
        float front=smoothstep(-.108,-.075,age+.074*v.z);
        float back=1.-smoothstep(.115,.47,age);
        float rise=exp(-9.*abs(v.z-7.6*age));
        float flash=(.82+.18*cos(clock*131.))*(.36+1.6*exp(-abs(age)*11.)+rise);
        float core=1.-smoothstep(.06,.17+min(.46,fwidth(v.x)*.45),x);
        gl_FragColor=vec4(hot*core*2.35+arc*exp(-x*3.65),opacity*flash*front*back*v.y);
      }`},8)}function Et(r,e,s,i){if(s.length<3)return;let c=D(i^912),o=[],a=[],t=[],f=e.span.value;for(let p=0;p<8;p++){let l=Math.floor((p+.22*c())*(s.length-1)/8),d=Math.min(s.length-1,l+2+Math.floor(c()*4)),u=f.y*(.024+.076*c());for(let v=0;v<=12;v++){let m=v/12,h=l+(d-l)*m,y=Math.floor(h),b=s[y],w=s[Math.min(s.length-1,y+1)],z=(b[0]-4+(w[0]-b[0])*(h-y))*f.x/32,V=(b[1]-16+(w[1]-b[1])*(h-y))*f.y/32,x=u*Math.sin(Math.PI*m)*(.75+.4*c()),M=o.length/3,k=h/(s.length-1);o.push(z,x+.01,V,z,x+.01,V),t.push(-1,k,p,1,k,p),v&&a.push(M-2,M-1,M,M,M-1,M+1)}}let n=new Ae().setIndex(a);return n.setAttribute("position",new Ve(o,3)),n.setAttribute("trail",new Ve(t,3)),Oe(r,"Surface streamers",n,{uniforms:e,blending:Q,vertex:xe+`
      attribute vec3 trail;
      varying vec3 path;
      void main(){
        vec3 p=position;
        p.y*=1.+.21*sin(age*34.+trail.z);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        eye.y+=.052*trail.x;
        path=trail;
        gl_Position=projectionMatrix*eye;
      }`,fragment:xe+`
      varying vec3 path;
      void main(){
        float d=abs(path.x);
        float light=age*3.45-path.y;
        float transmit=smoothstep(-.05,.03,light)*(1.-smoothstep(.09,.54,light));
        float reverse=exp(-6.*abs(path.y+age*3.45-2.));
        float spark=.81+.19*cos(age*41.+path.z);
        gl_FragColor=vec4(mix(arc,hot,exp(-8.*d)),(transmit+reverse)*spark*opacity*exp(-3.4*d));
      }`},7)}function $t(r,e,s,i){let c=i?33:135,o=D(s^712),a=[];for(let t=0;t<c;t++)a.push(o(),o(),o(),o());Oe(r,"Rain and corona",te({count:c,attributes:{drop:[a,4]}}),{uniforms:e,blending:Q,vertex:xe+`
      uniform vec2 span,source;
      attribute vec4 drop;
      varying vec2 q;
      varying float strength;
      void main(){
        float f=fract(clock*3.+drop.z);
        vec2 xy=(drop.xy-source)*span;
        vec3 point=vec3(xy.x+(f-1.)*.22,3.8*(1.-f),xy.y);
        vec2 size=vec2(.009,.17)*(.5+drop.w);
        strength=.39*f*f;
        if(drop.w<.46){
          float a=drop.x*6.283185,u=max(0.,age-drop.z*.048);
          point=vec3(cos(a)*u*(1.+3.*drop.z),max(0.,u*(1.+4.*drop.y-10.*u)),sin(a)*u*2.);
          size=vec2(.021,.055)*(.5+drop.y);
          strength=step(.01,point.y)*exp(-4.*u)*2.;
        }
        vec4 eye=modelViewMatrix*vec4(point,1.);
        q=position.xy;
        eye.xy+=q*size;
        gl_Position=projectionMatrix*eye;
      }`,fragment:xe+`
      varying vec2 q;
      varying float strength;
      void main(){gl_FragColor=vec4(mix(arc,hot,.68),strength*opacity*max(0.,1.-dot(q,q)));}
    `},9)}function bt(r,e,s,{seed:i,compact:c,event:o,origin:a}){let t=new de,f=!o;t.name=f?"Charged puddle":"Ground current "+o.id;let n={age:pe(0),opacity:pe(1),clock:pe(0),deep:pe(s[0]),arc:pe(s[1]),hot:pe(s[2]),source:pe(Lt),span:pe(f?new J(8.9,6.7):new J(4.85,2.38)),field:pe(e?.tex)};r.add(t),f?t.position.set(-3.18,.025,-.09):(t.position.set(o.end.x,.03,o.end.z),t.rotation.y=Math.atan2(o.end.z-a[2],a[0]-o.end.x)),e&&Ot(t,n,c);let p=e&&!c&&Et(t,n,e.route,i),l=Yt(t,n,i,f?4.7:Math.max(.2,o.end.y-.03),c,f);return(f||!c)&&$t(t,n,i,c),(d,u)=>{let v=f?1:K.smoothstep(d,-.55,-.13)*(1-K.smoothstep(d,.46,.88));t.visible=v>.001,l.visible=d>=(f?-.18:0)&&d<.47,p&&(p.visible=d>=0&&d<.86),n.age.value=d,n.clock.value=u,n.opacity.value=v}}function To(r,e){let s=e.lod>=2,i=e.wetPath??"island",c=i==="dry"?null:et(i,e.seed,s),o=bt(r,c,e.colors.map(a=>new G(a)),{seed:e.seed,compact:s});return a=>{let t=a/e.duration%1;o((t-.34)*e.duration,t)}}function zo(r,e,s,i){let{compact:c,seed:o,wetPath:a="island"}=e.config;if(a==="dry")return()=>{};let t=e.events.filter(p=>p.damage>0&&p.defense==="hit"&&!p.groupWard);if(!t.length)return()=>{};let f=et(a,o,c),n=t.map(p=>bt(r,f,i,{seed:p.seed,compact:c,event:p,origin:e.beats[p.beat].stance}));return p=>{for(let l=0;l<t.length;l++)n[l](p-t[l].contact,p)}}var tt=new P(0,0,1);function wt(r,e,s,i){let{opponent:c,field:o,plate:a,wall:t}=r;o?(s.copy(e.end),i.setFromUnitVectors(tt,s.clone().sub(o.center).normalize())):a?(a.getWorldQuaternion(i),a.localToWorld(s.set(0,.04,.13))):t?(s.copy(t.root.position),i.copy(t.root.quaternion)):(s.copy(c.ward),i.setFromUnitVectors(tt,c.front))}function Ye(r,e,s=!1){let i=[],c=new P,o=new Se;function a(t,f,n=null){if(!f.length)return;let p=f[0].defense==="guard",l=p?t.rig.group.getObjectByName("weapon_shield"):null;if(p&&!l)return;let d=f[0].barrier?t.reactionPanel:null,u=d?.radius??(p?.43:1.2),v={opponent:t,field:n,plate:l,wall:d,radius:u,hits:[]};for(let m of f){e.update(m.contact);let h=new P,y=new Se;d?(h.copy(t.ward),y.setFromUnitVectors(tt,t.front)):wt(v,m,h,y);let b=c.copy(m.end).sub(h).applyQuaternion(o.copy(y).invert()),w=!!(m.barrier?.breaks||m.groupWard?.breaks);v.hits.push({event:m,point:h,rotation:y,uv:new J(b.x,b.y),broken:w})}i.push(v)}for(let t of e.opponents){let f=[],n=[];for(let p of t.events)p.groupWard||(p.defense==="ward"?f.push(p):s&&p.defense==="guard"&&n.push(p));a(t,f),s&&a(t,n)}if(r.groupWard){let t=r.events.filter(f=>f.groupWard?.primary).sort((f,n)=>f.contact-n.contact||f.id-n.id);a(null,t,r.groupWard)}return i.length&&e.update(0),i}function Ee(r,e,s,i){let{event:c,broken:o}=e,{opponent:a,field:t,wall:f,plate:n}=r,p=s-c.contact;return t||o?(i.position.copy(e.point),i.quaternion.copy(e.rotation)):wt(r,c,i.position,i.quaternion),o?1-ie((p-c.hold)/.095):t||n?1:f?Number(f.root.visible&&f.panel.visible):a.defending?a.guardWeight:0}function $e(r,e,s,i,c,o){let{wall:a,field:t,radius:f,plate:n,solo:p}=e,l=a?.panel.geometry.attributes,d=t?o?7:16:1,u=l?te({count:l.aCentre.count,attributes:{aCentre:l.aCentre,aContact:l.aContact}}):new ee(2,2,d,d),v=a?a.panel.material.uniforms.uCell.value:f,m=X({uniforms:{...i,span:{value:v},sphere:{value:t?.radius??0}},side:Z,transparent:!0,forceSinglePass:!0,depthWrite:!1,vertex:`
      uniform float span,sphere;
      varying vec2 coord,patchXY;
      varying float height;
      ${l?"attribute vec2 aCentre;attribute vec3 aContact;":""}
      void main(){
        patchXY=position.xy;
        coord=patchXY*span;
        float z=.012;
        ${l?"coord+=aCentre;z=span*(.031-.065*aContact.z);":""}
        vec3 p=vec3(coord,z);
        if(sphere>0.)p=normalize(vec3(coord,sphere))*(sphere+.018)-vec3(0.,0.,sphere);
        height=(modelMatrix*vec4(p,1.)).y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,fragmentChunks:["hash21_a","noise2d","fbm3"],fragment:`
      uniform float span;
      varying vec2 coord,patchXY;
      varying float height;
      ${c}
      void main(){
        vec2 a=abs(patchXY);
        ${l?"if(max(a.x,dot(a,vec2(.5,.866025)))>.84)discard;":""}
        ${n?"if(patchXY.y>.78||patchXY.y<-.86||a.x>.64-.54*pow(max(0.,.26-patchXY.y),2.))discard;":""}
        ${!l&&!n&&!p?"if(length(a)>1.||height<.01)discard;":""}
        gl_FragColor=shade(coord);
      }
    `}),h=new U(u,m);return h.name=s,h.renderOrder=10,h.frustumCulled=!1,r.add(h),h}var Mt=`
  uniform float t,start,origin,seed;
  float arrival(vec2 q){
    float d=distance(vec2((q.x-origin)*.129,q.y*.16),vec2(0.,.119));
    return start+d*(1.+.093*sin(q.x*24.+q.y*16.)+.035*cos(q.y*47.-q.x*51.));
  }
  float stopped(float now,float contact){
    float gap=max(.026-abs(now-contact),0.);
    return min(now,contact)-gap*gap/.104;
  }
  vec3 swell(vec2 q,float phase){
    float x=q.x,v=q.y;
    float rim=sin(x*14.+phase*21.+seed)+.44*sin(33.*x-phase*26.)+.21*sin(x*74.-phase*11.);
    float rise=smoothstep(.02,.39,phase);
    float taper=pow(max(0.,1.-x*x),.62);
    float radius=(.27+1.79*taper+.15*sin(x*6.+1.3)+rim*.067)*(.24+.76*rise);
    float roll=v*(1.79+3.03*smoothstep(.05,.81,phase)+.17*rim+.25*x);
    float bias=.46*sin(2.42*x+phase*3.14)+.13*rim*v;
    float y=.081+radius*(1.-cos(roll))+.11*v*rim;
    float z=-1.52+4.05*phase-radius*sin(roll)+bias+.31*x*x;
    vec3 p=vec3(x*4.68+.21*sin(roll+x*2.)*v,y,z);
    p.xz=mat2(.91,.4146,-.4146,.91)*p.xz;
    return p;
  }
`,ot=r=>`
  uniform vec3 base,blue,white;
  vec3 crystal(vec2 xy,float facing){
    vec2 cell=floor(xy),sub=fract(xy);
    float first=10.,second=10.,tone=0.;
    vec2 local=vec2(0.);
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
      vec2 b=vec2(float(i),float(j));
      float phase=hash(cell+b);
      vec2 seed=vec2(phase,hash(cell+b+94.));
      vec2 d=b+.16+.68*seed-sub;
      float r=dot(d,d);
      if(r<first){second=first;first=r;local=d;tone=phase;}
      else second=min(second,r);
    }
    float seam=sqrt(second)-sqrt(first);
    float width=clamp(.65*fwidth(seam),.018,.074);
    float line=1.-smoothstep(.0,.032+width,abs(seam-.068));
    float inner=1.-smoothstep(.0,.032+width,seam);
    float split=.5+.5*sign(local.x+.41*local.y-.05);
    float facet=.06+.48*tone+.16*split+.32*abs(local.y);
    vec3 col=mix(base*.088,blue*.45,clamp(facet,0.,1.));
    col=mix(col,white,.14*facet+.23*pow(facing,2.));
    col+=white*(line*.42+.43*step(.93,tone)*split);
    col*=1.-.85*inner;
    ${r?"":`
      float trapped=1.-smoothstep(.0,.038,length(local));
      float grain=noise(xy*6.6);
      float filigree=exp(-abs(local.x+.27*local.y+.028*grain)*120.);
      col+=white*(trapped+filigree*.25+smoothstep(.69,.94,grain)*.2);
    `}
    return col;
  }
`;function Rt(r){return{vertex:`
      ${Mt}
      varying vec2 q;
      varying vec3 eye;
      varying float localTime,age;
      void main(){
        q=vec2(uv.x*2.-1.,uv.y);
        float contact=arrival(q);
        age=t-contact;
        localTime=stopped(t,contact);
        vec4 mv=modelViewMatrix*vec4(swell(q,localTime),1.);
        eye=mv.xyz;
        gl_Position=projectionMatrix*mv;
      }
    `,fragment:`
      varying vec2 q;
      varying vec3 eye;
      varying float localTime,age;
      uniform float gain;
      ${ot(r)}
      void main(){
        vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
        float fres=1.-abs(dot(n,normalize(eye)));
        float sky=clamp(.65+n.y*.33+n.x*.17,0.,1.);
        float lip=smoothstep(.79,.99,q.y);
        vec2 st=q*vec2(14.,8.);
        float band=fbm(vec2(st.x*2.7,st.y*.62-localTime*6.));
        float lace=fbm(st*2.65+vec2(band,localTime*-16.));
        float foam=smoothstep(.62,.85,lace*.71+lip*.48+band*.37);
        float glint=pow(max(0.,dot(n,normalize(vec3(-.2,.64,.74)))),28.);
        vec3 col=mix(base*.14,blue*.68,clamp(.11+fres*.47+sky*.14+.31*band,0.,1.));
        col+=white*(.74*glint+.26*pow(fres,2.)+.84*foam+.18*lip);
        float frost=smoothstep(-.012,.013,age+.011*(lace-.4));
        float line=exp(-90.*abs(age+.011*(lace-.4)));
        vec3 glass=crystal(st*vec2(.77,1.15)+.15*band,sky*.48+fres*.52);
        col=mix(col,glass,frost)+white*(.99*line+.32*smoothstep(.966,.999,q.y));
        float fade=smoothstep(.0,.055,q.y)*(1.-smoothstep(.93,1.,abs(q.x)));
        float opacity=mix(.55+.35*foam+.15*sky,.94,frost);
        gl_FragColor=vec4(col,gain*fade*min(1.,opacity+line));
      }
    `}}function Zt(r,e){let s=D(e),i=je(4*r,s);return{geometry:te({count:r,attributes:{seed4:[i,4]}}),vertex:`
      ${Mt}
      attribute vec4 seed4;
      varying vec2 disc;
      varying float alpha;
      void main(){
        vec2 q=vec2(seed4.x*1.93-.965,.92+seed4.w*.08);
        float contact=arrival(q);
        float cycle=fract(seed4.y+8.8*t);
        float dt=cycle*.42;
        float startTime=t-cycle/8.8;
        vec3 p=swell(q,min(startTime,contact));
        p+=dt*vec3(q.x*1.74,1.47+seed4.z*2.16-4.905*dt,2.86*seed4.w);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.xy+=position.xy*(.008+.032*seed4.z)*vec2(.79,1.37);
        gl_Position=projectionMatrix*mv;
        alpha=smoothstep(.11,.29,t)*smoothstep(0.,.09,cycle)*(1.-smoothstep(.48,1.,cycle));
        alpha*=1.-smoothstep(-.02,.0,startTime-contact);
        disc=position.xy;
      }
    `,fragment:`
      varying vec2 disc;
      varying float alpha;
      uniform vec3 white;
      uniform float gain;
      void main(){
        gl_FragColor=vec4(white*1.72,gain*alpha*(1.-smoothstep(.23,1.,length(disc))));
      }
    `}}var Nt={vertex:`
    varying vec2 p;
    void main(){
      p=position.xy;
      vec2 xz=mat2(.91,.4146,-.4146,.91)*p*vec2(5.58,4.35);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(xz.x,.048,xz.y,1.);
    }
  `,fragment:`
    varying vec2 p;
    uniform float t,gain;
    uniform vec3 blue,white;
    void main(){
      float r=length(p);
      float rip=fbm(p*vec2(16.,28.)-vec2(0.,t*5.));
      float edge=1.-smoothstep(.61,.97,r+.17*(rip-.54));
      float rings=pow(.5+.5*cos(r*62.+rip*6.-t*22.),7.);
      float trail=exp(-4.2*abs(p.y-.05));
      gl_FragColor=vec4(blue*.28+white*(rings*.33+.14*rip),gain*edge*(.23+.6*trail));
    }
  `};function Tt(r,e){let s=e.lod>=2,i={base:{value:new G(e.colors[0])},blue:{value:new G(e.colors[1])},white:{value:new G(e.colors[2])},gain:{value:0},t:{value:0},start:{value:e.freezeAt??.5},origin:{value:e.freezeX??-.35},seed:{value:(e.seed??0)*.021%6.28}};function c(a,t,f,n){let p=X({uniforms:i,fragmentChunks:["hash21_a","noise2d","fbm3"],vertex:f.vertex,fragment:f.fragment,transparent:!0,depthWrite:!1,forceSinglePass:!0,side:Z}),l=new U(t,p);l.frustumCulled=!1,l.name=a,l.renderOrder=n,r.add(l)}c("Foam wash",new ee(2,2),Nt,2),c("Frozen crest",new ee(2,2,s?72:164,s?40:96),Rt(s),4);let o=Zt(s?80:720,e.seed);return c("Airborne foam",o.geometry,o,6),a=>{let t=a/e.duration;i.t.value=t,i.gain.value=ie(t/.124)*(1-ie((t-.91)/.09))}}var Xo=Tt;function Qt(r,e,s,i){let{hits:c,field:o,radius:a}=e,t=c.findLastIndex(z=>z.broken);if(t<1)return null;let f=c[0],n=c[t],p=n.event.contact-f.event.contact,l=new P(f.uv.x,f.uv.y,0),d=Math.min(.8*a,Math.max(0,p-.046)*4);if(d===0)return null;let u=D(n.event.seed),v=[];for(let z=0;z<(i?5:28);z++){let V=u()*6.283185,x=d*Math.sqrt(u()),M=l.x+Math.cos(V)*x,k=l.y+Math.sin(V)*x;Math.hypot(M,k)>.93*a||v.push(M,k,u(),u())}if(!v.length)return null;let m=te({count:v.length/4,attributes:{seed4:[v,4]}}),h={value:0},y=X({uniforms:{age:h,body:{value:s[1]},hot:{value:s[3]},sphere:{value:o?.radius??0}},side:Z,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertex:`
      attribute vec4 seed4;
      uniform float age,sphere;
      varying vec2 q;
      varying float alive,turn;
      void main(){
        float t=age,theta=seed4.z*6.28;
        q=position.xy;
        vec3 p=vec3(seed4.xy,.01);
        if(sphere>0.)p=normalize(vec3(p.xy,sphere))*sphere-vec3(0.,0.,sphere);
        p+=vec3(seed4.xy*1.65+vec2(cos(theta),1.2+sin(theta)*2.),.38+seed4.w*3.)*t;
        p.y-=4.905*t*t;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float ang=theta+t*(2.+seed4.w*9.);
        vec2 axis=vec2(cos(ang),sin(ang));
        mv.xy+=(axis*q.x*.074+vec2(-axis.y,axis.x)*q.y*.21)*(.45+seed4.z);
        turn=cos(ang*1.72);
        alive=(1.-smoothstep(.19,.62,t))*smoothstep(-.01,.12,(modelMatrix*vec4(p,1.)).y);
        gl_Position=projectionMatrix*mv;
      }
    `,fragment:`
      uniform vec3 hot,body;
      varying vec2 q;
      varying float alive,turn;
      void main(){
        float cut=abs(q.x)+abs(q.y-.21*q.x);
        if(cut>1.)discard;
        float side=.23+.38*step(0.,q.x+q.y*.11)+.34*turn;
        vec3 facet=mix(body*.46,hot,clamp(side,0.,1.));
        gl_FragColor=vec4(facet+hot*step(.81,cut),alive);
      }
    `}),b=new U(m,y);b.name="Broken rime";let w=o?f:n;return b.position.copy(w.point),b.quaternion.copy(w.rotation),b.frustumCulled=!1,b.renderOrder=11,r.add(b),z=>{h.value=z-n.event.contact-n.event.hold,b.visible=h.value>=0&&h.value<.62}}function Ht(r,e,s,i){let{hits:c,field:o,radius:a}=e,t=c[0],f=new J().copy(t.uv),n={t:{value:0},gain:{value:0},origin:{value:f},reach:{value:a},damage:{value:0},base:{value:s[0]},blue:{value:s[1]},white:{value:s[3]}},p=$e(r,e,"Frost contact",n,`
    uniform vec2 origin;
    uniform float t,gain,reach,damage;
    ${ot(i)}
    vec4 shade(vec2 xy){
      vec2 p=xy-origin;
      float r=length(p);
      float noiseEdge=fbm(p*8.4);
      float front=r+.16*(noiseEdge-.48)-min(t*4.4,reach*.93);
      float glaze=1.-smoothstep(-.085,.033,front);
      float edge=exp(-abs(front)*32.)*(1.-smoothstep(.32,.54,t));
      vec3 ice=crystal(p*3.1,.42+noiseEdge*.5);
      float crack=abs(sin(atan(p.y,p.x)*4.5+.14*noiseEdge*8.));
      ice*=1.-damage*(1.-smoothstep(.02,.13,crack));
      float relief=.29+.58*noiseEdge;
      return vec4(ice+white*edge*1.3,gain*min(1.,glaze*relief+edge));
    }
  `,i),l=Qt(r,e,s,i);return d=>{l?.(d);let u=c.findLastIndex(h=>h.event.contact<=d);if(p.visible=u>=0,!p.visible)return;let v=c[u],m=Ee(e,v,d,p);o&&(p.position.copy(t.point),p.quaternion.copy(t.rotation)),n.t.value=d-t.event.contact,n.damage.value=u?Math.min(1,(d-v.event.contact)*26):0,n.gain.value=m*ie((d-t.event.contact)/.038),p.visible=n.gain.value>.001}}function Kt(r,e){if(!r.field)return[r];let{hits:s,field:i,radius:c}=r,o=[];for(let a of s){if(a.broken){for(let f of o){let n=a.point.distanceTo(f[0].point),p=Math.max(0,n/i.radius-.22)/3.48*(e/1e3);f.push({...a,event:{...a.event,contact:a.event.contact+p}})}break}let t=o.find(f=>a.point.distanceTo(f[0].point)<c*.72);t?t.push(a):o.push([a])}return o.map(a=>({...r,hits:a}))}function Lo(r,e,s,i){let c=Ye(e,s).flatMap(o=>Kt(o,e.config.fractureMs)).map(o=>Ht(r,o,i,e.config.compact));return o=>{for(let a of c)a(o)}}function Jt(r,e,s){let i=e.rotation.clone().invert(),c=(e.event.contact-r.cutStart)/(r.cutEnd-r.cutStart),o=r.path,a=new J,t=new J,f=new P,n=new P,p=e.uv.clone(),l=1/0,d=!1;for(let u=0;u<o.length;u++){let v=Math.abs(u/(o.length-1)-c);if(v>.17)continue;f.copy(o[u].base).sub(e.point).applyQuaternion(i),n.copy(o[u].tip).sub(e.point).applyQuaternion(i);let m=Math.abs(f.z-n.z)>1e-6?f.z/(f.z-n.z):.85,h=m>=0&&m<=1,y=f.lerp(n,h?m:.85);t.set(y.x,y.y),d||(a.copy(t),d=!0),h&&v<l&&(l=v,p.copy(t))}return t.sub(a),t.lengthSq()<1e-7&&t.set(Math.cos(r.tilt),Math.sin(r.tilt)),t.normalize(),p.clampLength(0,.68*s),{centre:p,direction:t}}function eo(r,e,s){if(!r)return e.centre.clone();let i=r.centre.clone().sub(e.centre),c=e.direction.cross(r.direction);if(Math.abs(c)<1e-4)return e.centre.clone();let o=i.cross(r.direction)/c,a=i.cross(e.direction)/c;return Math.max(Math.abs(o),Math.abs(a))<s?e.centre.clone().addScaledVector(e.direction,o):e.centre.clone()}var to=`
  uniform vec4 lineA,lineB;
  uniform vec3 hot,body;
  uniform float age,priorAge,gain,halfLength,steel;
  vec3 groove(vec2 p,vec4 stroke,float clock){
    if(clock<0.)return vec3(0.);
    vec2 d=(p-stroke.xy)/halfLength;
    float x=dot(d,stroke.zw);
    float y=dot(d,vec2(-stroke.w,stroke.z));
    float tooth=noise(vec2(78.*x,62.))-.5;
    y+=tooth*.008;
    float reach=mix(-.27,1.04,smoothstep(0.,.072,clock));
    float alive=(1.-smoothstep(.85,1.,abs(x)))*(1.-smoothstep(reach-.21,reach,x));
    float width=.024*(1.15-.74*x*x);
    float aa=clamp(fwidth(y),.004,.068);
    float edge=1.-smoothstep(width*.18,width*.73+aa,abs(y-width*1.1));
    float channel=1.-smoothstep(width,width+aa,abs(y));
    float glow=exp(-6.*clock);
    float plume=exp(-9.*abs(y))*glow;
    float flash=exp(-11.*abs(x-reach+.18)-13.*abs(y)-9.*clock);
    return vec3(channel,edge*(.44+1.18*glow),plume+1.85*flash)*alive;
  }
  vec4 shade(vec2 p){
    vec3 cut=max(groove(p,lineA,age),groove(p,lineB,priorAge));
    vec3 col=vec3(.004,.008,.018)+hot*cut.y*(1.22-.39*steel)+body*cut.z*1.94;
    return vec4(col,gain*min(1.,cut.x+.95*cut.y+1.6*cut.z));
  }
`;function oo(r,e,s,i,c){let o=i?4:c?67:42,a=D(s),t=je(4*o,a),f=te({count:o,attributes:{seed4:[t,4]}}),n={hot:{value:e[2]},body:{value:e[1]},age:{value:0},direction:{value:new J},breaking:{value:0},scale:{value:1}},p=X({uniforms:n,transparent:!0,depthWrite:!1,blending:Q,side:Z,forceSinglePass:!0,vertex:`
      attribute vec4 seed4;
      uniform float age,scale,breaking;
      uniform vec2 direction;
      varying vec2 uv0;
      varying float chip,alpha;
      void main(){
        chip=mod(float(gl_InstanceID),4.)<.1?1.:0.;
        vec4 r=seed4;
        float dt=max(0.,age-.032*r.w);
        float speed=(3.3+6.6*r.x)*(1.-.52*chip);
        float spread=(r.y-.5)*(1.26+chip*2.5);
        vec2 travel=direction*cos(spread)+vec2(-direction.y,direction.x)*sin(spread);
        vec3 velocity=vec3(travel,.12+1.08*r.z)*speed;
        float lifetime=(.26+.32*r.z)*mix(1.,1.4,chip);
        alpha=smoothstep(.0,.013,dt)*(1.-smoothstep(lifetime*.3,lifetime,dt))*mix(1.,breaking,chip);
        vec3 p=velocity*dt*(1.-.42*dt);
        p.y-=5.8*dt*dt;
        vec4 mv=modelViewMatrix*vec4(p*scale,1.);
        vec3 v=velocity*(1.-.84*dt)-vec3(0.,11.6*dt,0.);
        vec2 axis=normalize((modelViewMatrix*vec4(v,0.)).xy+vec2(.0001));
        if(chip>.5)axis=vec2(cos(dt*14.+r.w),sin(dt*14.+r.w));
        float w=mix(.008+.012*r.y,.039+.076*r.y,chip);
        float len=mix((.04+.18*r.x)*(1.-.71*dt),.12+.07*r.z,chip);
        mv.xy+=scale*(axis*position.x*len+vec2(-axis.y,axis.x)*position.y*w);
        uv0=position.xy;
        gl_Position=projectionMatrix*mv;
      }
    `,fragment:`
      uniform vec3 hot,body;
      varying vec2 uv0;
      varying float chip,alpha;
      void main(){
        float fac=(1.-smoothstep(.16,1.,abs(uv0.y)))*smoothstep(-1.,.62,uv0.x);
        if(chip>.5)fac=(1.-step(.92,abs(uv0.x)+abs(uv0.y)))*(.38+.55*step(.0,uv0.x+uv0.y));
        vec3 color=mix(body,hot,clamp(.65+.45*uv0.x-.34*chip,0.,1.));
        gl_FragColor=vec4(color*mix(2.42,1.31,chip),fac*alpha);
      }
    `}),l=new U(f,p);return l.name="Tangential parry sparks",l.frustumCulled=!1,l.renderOrder=11,r.add(l),(d,u,v)=>{l.visible=!!d&&u-d.event.contact<.85,l.visible&&(n.age.value=u-d.event.contact,n.scale.value=v,n.breaking.value=Number(d.broken),n.direction.value.copy(d.line.direction),l.position.copy(d.origin),l.quaternion.copy(d.rotation))}}function zt(r,e,s,i,c){let{hits:o,radius:a,solo:t}=e,f=a*.86,n={hot:{value:s[2]},body:{value:s[1]},gain:{value:0},steel:{value:Number(c)},age:{value:-1},priorAge:{value:-1},lineA:{value:new he},lineB:{value:new he},halfLength:{value:f}},p=$e(r,e,"Etched guard",n,to,i),l=oo(r,s,o[0].event.seed,i,c);for(let[d,u]of o.entries()){let{centre:v,direction:m}=u.line;u.stroke=new he(v.x,v.y,m.x,m.y);let h=o[d-1]?.line;e.field&&(h=null);let y=u.broken?eo(h,u.line,f):v;u.origin=new P(y.x,y.y,.03).applyQuaternion(u.rotation).add(u.point)}return d=>{let u=o.findLastIndex(b=>b.event.contact<=d),v=o[u],m=e.field?null:o[u-1];if(l(v,d,t?1.48:1),p.visible=!!v,!v)return;let h=d-v.event.contact,y=t?1:Ee(e,v,d,p);p.visible=y>.001,n.age.value=h,n.gain.value=y,n.lineA.value.copy(v.stroke),n.priorAge.value=m?d-m.event.contact:-1,m&&n.lineB.value.copy(m.stroke)}}function No(r,e,s,i){let c=Ye(e,s,!0).map(o=>{let a=!!o.plate||e.config.guardSurface==="steel";for(let t of o.hits)t.line=Jt(e.beats[t.event.beat],t,o.radius);return zt(r,o,i,e.config.compact,a)});return o=>{for(let a of c)a(o)}}function Qo(r,e){let s=e.lod>=2,i=e.guardSurface==="steel",c=new de;c.name="Parry study",c.position.y=2.48,c.rotation.set(-.06,.36,-.09),r.add(c);let o=2.08,a=e.colors.map(u=>new G(u)),t=[.46,.8].map((u,v)=>({event:{contact:u*e.duration,seed:e.seed},point:new P,rotation:new Se,broken:!i&&v===1,line:{centre:new J,direction:new J(v?-.88:.82,v?.48:.57).normalize()}})),f=zt(c,{radius:o,solo:!0,hits:t},a,s,i),n={clock:{value:0},age:{value:-1},steel:{value:Number(i)},hot:{value:a[2]},body:{value:a[0]},alpha:{value:1}},p=X({uniforms:n,transparent:!0,depthWrite:!1,side:Z,forceSinglePass:!0,fragmentChunks:["hash21_a","noise2d","fbm3"],vertex:`
      varying vec2 q;
      void main(){
        q=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragment:`
      varying vec2 q;
      uniform vec3 body,hot;
      uniform float steel,age,alpha,clock;
      void main(){
        float r=length(q)/2.08,theta=atan(q.y,q.x);
        float b=abs(fract(theta*1.90986+.5)-.5);
        float edge=r*cos(b*.5236);
        float inside=1.-smoothstep(.966,.975,edge);
        float flare=age<0.?0.:exp(-8.*age);
        float ring=exp(-abs(r-.3-age*2.8)*63.)*step(0.,age)*flare;
        float glint=pow(.5+.5*cos(theta*3.+clock*2.),9.);
        float bright=exp(-abs(edge-.958)*92.)*(.54+glint*2.);
        float rune=step(.49,fract(theta*9.5493))*exp(-abs(edge-.848)*90.);
        float petal=abs(r-(.42+.18*cos(theta*12.)));
        float petals=exp(-petal*93.)*(1.-steel)*.63;
        float bands=bright+rune+exp(-abs(edge-.782)*170.)*.65+petals;
        float brush=noise(vec2(r*212.,theta*4.));
        vec3 metal=vec3(.15,.23,.32)*(.35+glint+.31*brush);
        vec3 glass=vec3(.013,.109,.19)*(.4+2.*b+.35*glint);
        vec3 base=mix(glass,metal,steel)+body*pow(r,3.)*.28;
        vec3 col=inside*(base+body*bands*.55)+hot*(bright+.36*rune+2.35*ring);
        col+=hot*(flare*exp(-5.*r)*3.+.16*petals);
        float strength=inside*mix(.48+.69*b,.96,steel)+bright+ring;
        gl_FragColor=vec4(col,alpha*min(1.,strength));
      }
    `}),l=new U(new ee(7.5,7.5),p);l.name="Parry receiver",l.renderOrder=4,c.add(l);let d=new U(new Xe(o,.066,s?3:7,12),new ge({color:i?"#8b9baf":"#eab16d",transparent:!0,depthWrite:!1}));return d.position.z=-.064,d.name="Parry bevel",d.renderOrder=3,c.add(d),u=>{let v=t.findLast(h=>h.event.contact<=u),m=v?u-v.event.contact:-1;n.clock.value=u,n.age.value=m,n.alpha.value=ie(u/.25)*(1-ie((u/e.duration-.87)/.13)),d.material.opacity=.85*n.alpha.value,c.rotation.y=.36+.14*Math.sin(u*1.68)+(v?.12*Math.exp(-10*m)*Math.sin(28*m):0),f(u)}}var Fe=2*Math.PI,{smoothstep:ao,clamp:at}=K,ce=(r,e,s)=>ao(r,e,s),se=()=>new P,kt=Array.from({length:73},(r,e)=>Math.sin(e/72*Math.PI));function no(r,e){if(r.defense==="evade"||!r.damage&&!r.absorbed)return null;let s=r.contact+.045,i=r.end.distanceTo(r.origin),c=!!r.absorbed,o=c?.38:at(i/e,.18,.94);return{start:s,duration:o,arrival:s+o,blocked:c}}function Re(r,e,s){let i={value:0},c={value:0},o=X({uniforms:{tint:{value:e},gain:i,age:c},transparent:!0,depthWrite:!1,blending:Q,vertex:`varying vec2 xy;
      void main(){
        xy=uv*2.-1.;
        vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);
        mv.xy+=position.xy*vec2(length(modelViewMatrix[0].xyz),length(modelViewMatrix[1].xyz));
        gl_Position=projectionMatrix*mv;
      }`,fragment:`varying vec2 xy;
      uniform float gain,age;
      uniform vec3 tint;
      void main(){
        float r=length(xy),a=atan(xy.y,xy.x);
        float star=pow(abs(cos(a*3.+age*.72)),18.)*exp(-r*6.);
        float rim=exp(-abs(r-.33-.22*age)*83.)*(.45+.4*cos(a*14.-age*3.));
        float w=exp(-r*r*5.)*.26+star*1.1+rim*.83;
        gl_FragColor=vec4((tint*w+vec3(1.,.91,.73)*exp(-r*r*55.))*gain,1.);
      }`}),a=new U(new ee(2,2),o);return a.name="Return pulse",a.renderOrder=10,r.add(a),(t,f,n,p)=>{a.visible=n>.008,a.visible&&(a.position.copy(t),a.scale.setScalar(f*(s?.87:1)),i.value=n,c.value=p)}}function St(r,e,s,i,c){let o=s?1:c?2+Math.round(3*(c.density-.62)):3,a=s?24:72,t=new Ke(new Float32Array(o*(a+1)*6),3).setUsage(Ie),f=new Ke(new Float32Array(o*(a+1)*4),2),n=new Ae,p=[];for(let B=0;B<o;B++)for(let O=0;O<=a;O++){let W=(B*(a+1)+O)*2;f.setXY(W,O/a,2*B),f.setXY(W+1,O/a,2*B+1),O<a&&p.push(W,W+1,W+2,W+1,W+3,W+2)}n.setAttribute("position",t).setAttribute("uv",f).setIndex(p);let l={value:0},d={value:0},u={value:0},v=X({uniforms:{phase:l,clock:d,gain:u,tint:{value:e}},side:Z,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:it,vertex:`varying vec2 coord;
      void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragment:`varying vec2 coord;
      uniform vec3 tint;
      uniform float phase,clock,gain;
      void main(){
        float u=coord.x,v=mod(coord.y,2.)*2.-1.;
        float core=1.-step(1.5,coord.y);
        float line=exp(-abs(v-.14*sin(23.*u-clock*3.))*15.);
        float w=exp(-pow(abs(u-phase)*17.,2.));
        float tail=exp(-abs(u-phase+.053)*10.)*smoothstep(-.03,.03,phase-u);
        float border=exp(-abs(abs(v)-.74)*24.);
        float crossfall=smoothstep(.03,.52,1.-abs(v));
        float grain=.53+.47*sin(90.*u-clock*15.+v*3.);
        vec3 c=tint*(.17+.84*line+border*(.7+grain)+w*2.+tail*.8);
        c+=vec3(.88,1.,1.)*(line+.24*grain)*w*3.;
        float alpha=(.45+.22*core+.3*line+.54*w+.42*border)*crossfall*gain;
        gl_FragColor=vec4(c,clamp(alpha,0.,1.));
      }`}),m=new U(n,v);m.frustumCulled=!1,m.renderOrder=8,m.name="Returning current",r.add(m);let h=Array.from({length:73},se),y=new Float32Array(73),b=se(),w=se(),z=se(),V=se(),x=se(),M=se(),k=new Ge,E=D(c?.seed??2291),L=Array.from({length:s?0:i?54:15},()=>[E(),E()*Fe,E()]),$=s?null:new De(new Ue(1),new ge({color:16777215,transparent:!0,depthWrite:!1,blending:Q}),L.length);$&&($.frustumCulled=!1,$.renderOrder=9,r.add($));let le=Re(r,e,s);function oe(B,O){let W=y[72]*at(B,0,1),I=1,Y=72;for(;I<Y;){let ae=I+Y>>1;y[ae]<W?I=ae+1:Y=ae}return O.lerpVectors(h[Y-1],h[Y],(W-y[Y-1])/Math.max(1e-6,y[Y]-y[Y-1]))}return(B,O,W,I,Y,ae)=>{let re=Y>.003;if(m.visible=re,$&&($.visible=re),!re){le(O,0,0,0);return}l.value=I,d.value=B,u.value=Y,z.subVectors(W,O).normalize(),b.set(0,1,0).cross(z),b.lengthSq()<1e-6&&b.set(1,0,0),b.normalize(),w.crossVectors(z,b).normalize();for(let F=0;F<=72;F++){let g=F/72,C=kt[F],S=h[F].lerpVectors(O,W,g);S.addScaledVector(w,C*(ae+.18*Math.sin(B*2-g*Fe))),S.addScaledVector(b,C*.42*(c?.depth??1)*Math.sin(B*2+g*Fe+(c?.spin??0))),F&&(y[F]=y[F-1]+S.distanceTo(h[F-1]))}for(let F=0;F<=a;F++){let g=F/a,C=kt[s?3*F:F],S=g*11-B*2.7,T=Math.exp(-((g-I)**2)*210);oe(g,V);for(let q=0;q<o;q++){let N=c?S*c.turbulence+Fe*q/Math.max(1,o-1):S+Math.PI*q,me=Math.sin(N);x.copy(V),q&&x.addScaledVector(b,C*.42*Math.cos(N)).addScaledVector(w,C*.38*me);let ze=(q?.042:.112)*(i?1:.76)*(.55+.55*C+T*1.25);M.copy(w).addScaledVector(b,.62*me).normalize().multiplyScalar(ze);let be=(q*(a+1)+F)*2;x.sub(M).toArray(t.array,3*be),x.addScaledVector(M,2).toArray(t.array,3*be+3)}}t.needsUpdate=!0;let ve=ce(I,-.04,.06)*(1-ce(I,.94,1.06))*Y;if(le(oe(I,x),i?.96:.61,2.1*ve,I),!!$){k.quaternion.setFromUnitVectors(M.set(0,0,1),z);for(let F=0;F<L.length;F++){let[g,C,S]=L[F],T=at(I-g*.37,0,1),q=g*(i?.54:.3),N=C+g*7+B*4;oe(T,k.position).addScaledVector(b,q*Math.sin(N)).addScaledVector(w,q*Math.cos(N)),k.scale.setScalar(ve*(1-g)*(.013+S*.044)),k.scale.z*=2.6,k.updateMatrix(),$.setMatrixAt(F,k.matrix)}$.material.color.copy(e).multiplyScalar(2.8),$.instanceMatrix.needsUpdate=!0}}}function ea(r,e,s,i){let{compact:c,transferSpeed:o}=e.config,a=se(),t=e.events.flatMap(f=>{let n=no(f,o);if(!n)return[];let p=new de;p.name=n.blocked?"Ward absorption":"Mana return",r.add(p);let l=new G().copy(s.opponents[f.target].torso.material.color),d=n.blocked?null:St(p,l,c,!1),u=Re(p,l,c);return[v=>{let m=v-n.start,h=m/n.duration;if(p.visible=m>=0&&v<n.arrival+.17,!p.visible)return;if(n.blocked){l.set("#4fcaff"),u(f.end,.55+.55*h,1.3*(1-ce(h,.18,1)),h);return}let y=s.hero.point("hand_R",a);l.copy(s.opponents[f.target].torso.material.color).lerp(i[2],.24).multiplyScalar(1.65),d(v,f.end,y,h,ce(h,0,.065)*(1-ce(h,.96,1.14)),.88),u(y,.78,1.75*ce(h,.96,1)*(1-ce(v-n.arrival,0,.17)),h)}]});return f=>{for(let n of t)n(f)}}function Ct(r,e,s){let i=new de;r.add(i);let c={value:0},o=X({uniforms:{tint:{value:e},amount:c},vertex:`varying vec3 nv,viewRay,local;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        nv=normalMatrix*normal;viewRay=-mv.xyz;local=position;
        gl_Position=projectionMatrix*mv;
      }`,fragment:`uniform float amount;uniform vec3 tint;
      varying vec3 nv,viewRay,local;
      void main(){
        float edge=pow(1.-abs(dot(normalize(nv),normalize(viewRay))),2.);
        float level=local.y-.07*sin(8.*local.x+4.*local.z)-(amount-.5)*1.02;
        float seam=exp(-abs(level)*50.);
        float fluid=1.-smoothstep(-.03,.03,level);
        vec3 col=tint*(.08+edge*2.+seam*1.7+fluid*(.5+.78*amount));
        gl_FragColor=vec4(col+vec3(.44,.8,.99)*(edge*edge+seam),1.);
      }`}),a=new U(new dt(.55,s?1:3),o);i.add(a);let t=new ge({transparent:!0,opacity:.83,depthWrite:!1,blending:Q}),f=Array.from({length:s?1:3},(n,p)=>{let l=new U(new Xe(.74+p*.137,.014,5,s?32:84,5.3),t);return i.add(l),l});return(n,p,l)=>{i.position.copy(n),c.value=p,a.rotation.y=l,t.color.copy(e).multiplyScalar(.7+p*.8),f.forEach((d,u)=>d.rotation.set(.63*Math.cos(l+u*1.8),.9*Math.sin(l+u),u*1.8+l))}}function ta(r,e){let s=e.lod>=2,i=new G(e.colors[1]),c=new G(e.colors[2]),o=Ct(r,i,s),a=Ct(r,c,s),t=Re(r,c,s),f=Re(r,i,s),n=e.variationProfile,p=St(r,c,s,!0,n&&{...n,seed:e.seed}),l=se(),d=se();return u=>{let v=u/e.duration%1,m=v*Fe;l.set(3.1+.36*Math.sin(m),2.65+.54*Math.cos(m),.47*Math.sin(m)),d.set(-3.1+.27*Math.cos(m),1.9+.48*Math.sin(m),-.6*Math.cos(m));let h=(v*2%1-.18)*e.duration*.5,y=6.6/(e.transferSpeed??12),b=h/y,w=ce(h,1.08,1.58),z=ce(h,-.08,.04)*(1-w),V=ce(h,y-.03,y+.08)*(1-w);a(l,.9-.76*z,m),o(d,.13+.78*V,-m),t(l,1.84,.5+1.24*(1-z),1-z),f(d,1.96,.28+1.71*V,V),p(u,l,d,b,.53+.46*z,1.1*(n?.density??1))}}var Ze=2*Math.PI,{smoothstep:ye,clamp:Vt}=K,Te=()=>new P;function At(r,e,s){let i=[],c=[],o=new Set,a=new Set,t=l=>l.defense==="hit"&&l.damage>0&&!l.groupWard&&!l.barrier;for(let l of r)t(l)||o.add(l.id);function f(l,d){let u=Math.min(l,d),v=Math.max(l,d);for(let m of o)if(m>u&&m<v)return!0;return!1}let n;for(let l of r.slice().sort((d,u)=>d.contact-u.contact||d.id-u.id)){if(!t(l)){n=null;continue}let d=new P(l.end.x,.034,l.end.z),u=i.find(v=>v.p.distanceToSquared(d)<.12);if(!u){let v=e==="meadow"||e==="mixed"&&Math.sin(d.x*1.73+d.z*2.35)>.05;u={p:d,start:l.contact,seed:l.seed,soilWet:v,hits:[],index:i.length},i.push(u)}if(u.hits.push(l.contact),n&&n.beat===l.beat&&u!==n.site&&u.soilWet&&n.site.soilWet&&u.p.distanceTo(n.site.p)<4.2&&!f(l.id,n.id)){let v=u.index,m=n.site.index,h=Math.min(v,m)*r.length+Math.max(v,m);a.has(h)||(a.add(h),c.push({a:n.site,b:u,start:l.contact}))}n={site:u,id:l.id,beat:l.beat}}let p=i.slice(1,-1).sort((l,d)=>d.hits.length-l.hits.length)[0];for(let l of i)l.grow=l.soilWet&&(!s||l===i[0]||l===p||l===i.at(-1));return{sites:i,links:c.filter(l=>l.a.grow&&l.b.grow)}}function ro(r){let e=new ee(1,1,r?2:6,r?4:10),{position:s,uv:i}=e.attributes;for(let c=0;c<s.count;c++){let o=i.getX(c)*2-1,a=i.getY(c),t=Math.pow(Math.max(2e-5,Math.sin(Math.PI*a)),.73)*(.68+.5*a);s.setXYZ(c,o*t,a,.28*Math.sin(a*4.1)+.14*o*o*t)}return e}function qt(r,e,s,i,c,o){let{sites:a,links:t}=e;if(!a.length)return()=>{};let f=X({side:Z,vertex:`varying vec2 q;
      varying vec3 dye,world;
      void main(){
        q=uv;dye=instanceColor;
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
        world=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragment:`varying vec2 q;
      varying vec3 dye,world;
      void main(){
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));
        float side=abs(q.x*2.-1.);
        float vein=exp(-side*36.);
        float rim=smoothstep(.83,1.,side);
        float fine=pow(max(0.,cos(q.y*48.-side*4.)),12.)*.12;
        float mixLight=.38+.51*abs(dot(n,normalize(vec3(.4,.8,-.4))));
        vec3 c=dye*(mixLight*(.59+.83*q.y)+.65*vein+fine+rim*.82);
        gl_FragColor=vec4(c+vec3(.17,.18,.06)*smoothstep(.76,1.,q.y),1.);
      }`}),n=[];for(let g of a){let C=g.index%2?-1:1;if(n.push({...g,bend:c?0:C*.72}),!c&&!s&&g.grow)for(let S=1;S<Math.min(g.hits.length,3);S++)n.push({...g,start:g.hits[S],hits:g.hits.slice(S),seed:g.seed+S*1249,bend:S===1?-.82*C:.42,secondary:S})}let p=n.filter(g=>g.grow).length;function l(g,C,S,T){let q=new De(C,S,Math.max(1,T));return q.name=g,q.count=0,q.frustumCulled=!1,q.instanceMatrix.setUsage(Ie),r.add(q),q}let d=l("Folded calyx and petals",ro(s),f,p*(s?9:30)),u=l("Vine joints",new ft(.76,1,1,s?4:7),new ge,t.length*12+p*5),v=l("Seed and pollen",new Ue(1),new ge({transparent:!0,blending:Q,depthWrite:!1}),n.length+p*(s?1:19)),m=[d,u,v],h=new Ge,y=new P(0,1,0),b=Te(),w=Te(),z=Te(),V=Te(),x=Te(),M=Te(),k=new G,E=new G("#ffbf43"),L=new G("#8dffab").lerp(o[1],.38),$=new G("#11825a").lerp(o[0],.35),le=new G("#ff9c8b").lerp(o[2],.18),oe=s?3:7,B=s?6:11,O=s?6:18;for(let g of n){let C=D(g.seed);g.angle=C()*Ze,g.height=(.55+C()*.54)*i*(g.secondary?.72:1),g.outerTint=.17+.19*Math.sin(g.angle),g.leaves=Array.from({length:oe},(S,T)=>({tilt:1.2-.32*Math.sin(T*2.13),spin:g.angle+2.39996*T,length:.43+.2*Math.sin(T+g.angle),weight:.14+.38*T/oe})),g.petals=Array.from({length:O},(S,T)=>g.angle+T*Ze/(T>=B?7:B)),g.dust=Array.from({length:s?0:16},()=>[C(),C()*Ze,C()])}function W(g,C,S,T,q,N){h.position.copy(C),h.scale.set(S,T,q),h.updateMatrix(),g.setMatrixAt(g.count,h.matrix),g.setColorAt(g.count++,N)}function I(g,C,S,T){b.subVectors(C,g);let q=b.length();q<.001||T<.001||(h.quaternion.setFromUnitVectors(y,b.normalize()),W(u,M.lerpVectors(g,C,.5),S,q,S,k.copy($).lerp(L,T*.65)))}function Y(g,C){let S=ye(C-g.start,.025,.5),T=s?5:12;if(S){V.copy(g.a.p);for(let q=1;q<=T;q++){let N=q/T*S,me=Math.sin(N*Math.PI);x.lerpVectors(g.a.p,g.b.p,N),x.y+=.13*i*me*(.8+.4*Math.sin(N*11)),x.z+=.13*i*me*Math.sin(10*N),I(V,x,.016*i,S),V.copy(x)}}}function ae(g,C,S,T){let q=C-g.start;if(q<0)return;let N=q,me=0;for(let _ of g.hits)_<=C&&(N=C-_,me++);let ze=1-ye(N,0,.37),be=c?1-ye(C,4.55,5.46):1-ye(N,1.3,2.1);if(!be)return;h.quaternion.identity();let Ne=(.046+.082*ze)*i*be;if(W(v,g.p,Ne,Ne*1.34,Ne,k.copy(E).multiplyScalar(1.7+ze*3)),!g.grow)return;let ke=c?q*.69:q,we=ye(ke,.07,.63)*be;if(we<.002)return;let R=i*we,_e=g.angle,We=g.height*we*(1+.04*Math.min(me,4)),nt=.13*Math.sin(_e+C*2.3)+.036*Vt(S,-6,6);z.copy(g.p);for(let _=1;_<=4;_++){let A=_*.25;w.copy(g.p),w.x+=We*(.145*Math.sin(A*5+_e)*A+nt*A*A)+g.bend*we*ye(A,0,.8),w.z+=We*(.1*Math.sin(_e+A*3)*A+.028*Vt(T,-6,6)*A*A)+(g.secondary===2?.77:0)*we*A,w.y+=We*A,I(z,w,.023*R,we),z.copy(w)}let Ce=ye(ke,.29,.88),Pt=ye(ke,.42,.8);for(let _=0;_<oe;_++){let{tilt:A,spin:ne,length:j,weight:Be}=g.leaves[_];h.rotation.set(A+nt*.23,ne,0,"YXZ"),x.lerpVectors(g.p,w,.03+.36*_/oe),W(d,x,.13*R,j*R,.36*R,k.copy($).lerp(L,Be))}for(let _=0;_<O;_++){let A=_>=B,ne=g.petals[_];h.rotation.set(.16+Ce*(A?.73:1.21)+.05*Math.cos(ne+C*3),ne,0,"YXZ");let j=R*(A?.74:1)*(.35+Ce*.65);(_===0||_===B)&&k.copy(L).lerp(le,Pt*(A?.97:g.outerTint)).multiplyScalar(.57+.57*Ce+.24*ze),W(d,w,j*(s?.13:.11),j*.39,j*.24,k)}let Qe=(.068+.037*Ce)*R;W(v,w,Qe,Qe*1.34,Qe,k.copy(E).multiplyScalar(2.4+1.6*Ce));for(let _=0;!s&&_<3;_++){let A=(ke-.97-.085*_)/1.21;if(A<=0||A>=1)continue;let ne=_e+A*4+_*Ze/3,j=Math.sin(A*Math.PI);x.copy(w),x.x+=R*((.35+.47*A)*Math.cos(ne)+.095*S*A),x.z+=R*((.35+.32*A)*Math.sin(ne)+.095*T*A),x.y=Math.max(.045,x.y+j*.24*R-A*A*We),h.rotation.set(1.3+Math.sin(ne),ne,2.1*A,"YXZ"),W(d,x,.06*R*j,.21*R*j,.16*R*j,le)}for(let[_,A,ne]of g.dust){let j=(ke-.42-ne*.42)/1.31;if(j<=0||j>=1)continue;let Be=(.18+.45*_)*R*(.5+j);x.copy(w),x.x+=Be*Math.cos(A+j*3)+.08*S*j*R,x.z+=Be*Math.sin(A+j*3)+.08*T*j*R,x.y+=R*(1.9*j*(1-j)+j*_*.56);let He=(.009+.022*_)*Math.sin(j*Math.PI)*R;W(v,x,He,He*1.9,He,k.copy(L).lerp(E,ne).multiplyScalar(2.1))}}let re,ve,F;return(g,C=1,S=0)=>{if(!(g===re&&C===ve&&S===F)){re=g,ve=C,F=S;for(let T of m)T.count=0;for(let T of t)(c?g<5.4:g-T.start<1.6)&&Y(T,g);for(let T of n)ae(T,g,C,S);for(let T of m)T.visible=T.count>0,T.visible&&(Je(T.instanceMatrix,T.count),Je(T.instanceColor,T.count))}}}function ia(r,e){let i=[[-3.4,.15],[-1.85,-.91],[0,.32],[1.73,-.84],[3.25,.25]].map(([o,a],t)=>({id:t,beat:0,defense:"hit",damage:1,end:{x:o,z:a},contact:.16+.37*t,seed:e.seed+613*t})),c=qt(r,At(i,e.soil??"meadow",e.lod>=2),e.lod>=2,2.04,!0,e.colors.map(o=>new G(o)));return(o,a,t)=>c(o/e.duration*5.55,a,t)}function sa(r,e,s,i){let{soil:c,compact:o}=e.config;return qt(r,At(e.events,c,o),o,1.12,!1,i)}export{vo as a,mo as b,To as c,zo as d,Xo as e,Lo as f,No as g,Qo as h,ea as i,ta as j,ia as k,sa as l};
