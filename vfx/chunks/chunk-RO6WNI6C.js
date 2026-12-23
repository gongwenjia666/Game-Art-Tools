import{J as E}from"./chunk-2IJQVXZP.js";import{A as P,Ba as y,C as g,E as S,Ea as M,F as w,K as V,L as _,O as A,da as B,f as N,h as C,ha as D,i as F}from"./chunk-NWZ6C47M.js";var J=`
  float hash3(vec3 p){
    p=fract(p*.1031);p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float rock(vec3 p){
    vec3 a=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    vec3 d=vec3(1.,0.,0.);
    return mix(mix(mix(hash3(a),hash3(a+d.xyy),f.x),mix(hash3(a+d.yxy),hash3(a+d.xxy),f.x),f.y),
               mix(mix(hash3(a+d.yyx),hash3(a+d.xyx),f.x),mix(hash3(a+d.yxx),hash3(a+1.),f.x),f.y),f.z);
  }
`;function oe(i,t){let[v,u,c]=t.colors.map(e=>new A(e)),r=t.lod<2&&t.quality!=="eco",s={time:{value:0},fade:{value:1},low:{value:v},mid:{value:u},hot:{value:c},grain:{value:t.turbulence??1},salt:{value:t.seed%127*.123}},l=new Map;function m(e){if(l.has(e))return l.get(e);let a=e==="glow",n=e==="shadow",d=a||n,o=E({uniforms:s,transparent:!0,side:N,forceSinglePass:!0,depthWrite:!d,blending:a?F:C,vertex:`
      varying vec3 pos,norm,eye;
      void main(){
        vec3 n=normal;
        vec4 p=vec4(position,1.);
        #ifdef USE_INSTANCING
          mat3 m=mat3(instanceMatrix);
          n=m*(n/max(vec3(.0000001),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
          p=instanceMatrix*p;
        #endif
        vec4 v=modelViewMatrix*p;
        pos=position;norm=normalMatrix*n;eye=-v.xyz;
        gl_Position=projectionMatrix*v;
      }`,fragment:`
      varying vec3 pos,norm,eye;
      uniform float time,fade,grain,salt;
      uniform vec3 low,mid,hot;
      ${J}
      void main(){
        vec3 p=pos*3.1+salt;
        float a=fade;
        vec3 col;
        ${d?`
          float d=length(pos.xy)*2.;
          float v=smoothstep(0.,1.,1.-d);
          ${n?"col=vec3(.002,.003,.006);a*=v*.86;":"col=mix(mid,hot,v*v*v);a*=v*v*.68;"}
        `:`
          vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.),v=normalize(eye);
          float broad=rock(p*2.);
          float grit=${r?"rock(p*18.)":"broad"};
          n=normalize(n+vec3(broad-.5,grit-.5,broad-grit)*grain*.136);
          vec3 l=normalize(vec3(-.51,.79,.43));
          float diffuse=max(0.,dot(n,l));
          float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
          float spec=pow(max(0.,dot(n,normalize(l+v))),34.);
          float stripe=reflect(-v,n).y;
          float env=exp(-abs(stripe-.29)*9.)+.52*exp(-abs(stripe+.54)*19.);
          float ao=.74+.25*broad+.13*grit;
          ${e==="bronze"||e==="dark"?`
            vec3 alloy=mix(vec3(.64,.28,.062),mid,.24);
            col=(alloy*(.048+.74*diffuse+env*.86)+hot*(spec*1.52+.22*rim))*ao;
            ${e==="dark"?"col*=vec3(.21,.32,.49);":""}
          `:e==="light"?`
            col=mix(mid,hot,.31+.57*diffuse+.1*grit)*(.91+rim*.65+spec);
          `:e==="jewel"?`
            col=low*.46+mid*(.14+diffuse*.39+env*.58)+hot*(rim*.67+spec*1.7);
          `:`
            float f=rock(p*1.31+grain*(broad-.5)+time*.14)+.13*(grit-.5);
            float seam=1.-smoothstep(.004,.068,abs(f-.51));
            float heat=${e==="plasma"?"smoothstep(.21,.81,f)*.8+seam*.55":"seam*seam*.87"};
            col=mix(vec3(.015,.011,.019),low,.35)*(.44+diffuse*1.5)*ao;
            col+=mid*(heat+.27*rim+.1*diffuse)+hot*(spec*.42+heat*heat*.49+.21*rim);
          `}
        `}
        if(a<.003)discard;
        gl_FragColor=vec4(col,a);
      }`});return l.set(e,o),o}function f(e,a,n){return a.renderOrder=n==="shadow"?0:n==="glow"?8:2,e.add(a),a}function R(e,a,n,d=0){let o=f(e,new B(a,m(n)),n);return o.position.y=d,o}function p(e,a,n,d=i){let o=f(d,new D(e,m(a),n),a);o.frustumCulled=!1;let U=new w,$=new w,Y=new _,k=new S,Z=new V,x={start:0,count:0};return o.instanceMatrix.setUsage(P),{begin(){o.count=0,x.count=0,o.instanceMatrix.clearUpdateRanges()},add(j,q,O,h,G=h,I=h,Q=0,W=0,H=0){h<=1e-5||G<=1e-5||I<=1e-5||o.count>=n||(o.count||(o.instanceMatrix.updateRanges.push(x),o.instanceMatrix.needsUpdate=!0),U.set(j,q,O),$.set(h,G,I),k.setFromEuler(Y.set(Q,W,H)),o.setMatrixAt(o.count++,Z.compose(U,k,$)),x.count=16*o.count)}}}let b=p(new M,"shadow",18),z=p(new M,"glow",24);function X(e,a){s.time.value=e,s.fade.value=t.loop?1:g.smoothstep(a,0,.064)*(1-g.smoothstep(a,.84,1)),b.begin(),z.begin()}return{mesh:R,batch:p,fine:r,start:X,shade:b,glow:z}}var T=new Map([[1,null],[2,null],[5,null],[6,null]]);function K(i){if(!T.has(i))return new y(1,i);let t=T.get(i);return t||(t=new y(1,i),T.set(i,t)),t.clone()}function te(i,t,v=.16){let u=K(i),c=u.attributes.position;for(let r=0;r<c.count;r++){let s=c.getX(r),l=c.getY(r),m=c.getZ(r),f=1+v*(Math.sin(s*5.2+t+m*2)*Math.cos(l*7.7-t)+.54*Math.cos(m*9+s*3+t)+.24*Math.sin(s*23+l*19));c.setXYZ(r,s*f,l*f,m*f)}return u.computeVertexNormals(),u}export{oe as a,te as b};
