import{d as Fe}from"./chunk-BVWDUEH5.js";import"./chunk-6BS2RBXP.js";import"./chunk-MZCY2EUK.js";import"./chunk-OKODXWCY.js";import"./chunk-VAQYZ2EW.js";import{a as ge,b as Te}from"./chunk-4LCAYFM4.js";import{a as te,b as ce,c as R,d as K,e as ke,f as B,g as O,h as N,i as re,j as se,k as j,l as fe,m as he,n as pe,p as z,q as D,r as Y,s as W}from"./chunk-XNUVXJ5T.js";import"./chunk-YKHBRT6Q.js";import"./chunk-MGD2HXCP.js";import"./chunk-QRXRSYB7.js";import"./chunk-LM7GDEKX.js";import"./chunk-XM2KENA2.js";import"./chunk-ADIQJIKP.js";import{a as Re,b as Ve}from"./chunk-ZNFU4F4U.js";import"./chunk-ZS2NG4IF.js";import"./chunk-5A2EHPNQ.js";import"./chunk-OFKAOY36.js";import"./chunk-XPVNUKTS.js";import"./chunk-RQLDM6GY.js";import"./chunk-FPQSOPM6.js";import"./chunk-6H44QS5I.js";import"./chunk-4LNE7MCG.js";import"./chunk-TAZLUANW.js";import"./chunk-XQCVOCIB.js";import"./chunk-I2XUXQST.js";import"./chunk-J75L53QK.js";import"./chunk-ZNG2KN6G.js";import"./chunk-ISJT2N7T.js";import"./chunk-OUAG77BO.js";import"./chunk-5YLYFE7K.js";import"./chunk-JYAUAH5N.js";import"./chunk-LMONRUTI.js";import"./chunk-BSE2IBWT.js";import"./chunk-ECTZFI5T.js";import"./chunk-O5IWUQ2W.js";import"./chunk-O7A2QGPQ.js";import"./chunk-RXZVCUJN.js";import"./chunk-Z6CYUSD3.js";import"./chunk-HL5FKDRK.js";import"./chunk-3OZDZRRJ.js";import"./chunk-RPMSTSVE.js";import"./chunk-D5DQO3MI.js";import"./chunk-EFVB4ZRY.js";import"./chunk-3WPK2XIC.js";import"./chunk-RRC7HRDS.js";import"./chunk-C3P5HTQH.js";import{a as q,c as xe,i as Pe,k as ze,m as Ge,n as Be}from"./chunk-5KSHM2KI.js";import"./chunk-HUD3MJJR.js";import"./chunk-2FKXON4T.js";import"./chunk-EE4L55LN.js";import"./chunk-UDKI4PVW.js";import"./chunk-S6ZFC2BG.js";import"./chunk-U55SOMZH.js";import"./chunk-XWRPBVID.js";import"./chunk-PM4GKQD3.js";import"./chunk-WFWB26ZS.js";import"./chunk-FEINFLOD.js";import"./chunk-MMRAEGR4.js";import"./chunk-XRMZZSG4.js";import"./chunk-EBVXX6WF.js";import"./chunk-ZRQRGXWT.js";import"./chunk-MSGRNQMA.js";import"./chunk-TCE2HQOO.js";import"./chunk-NILJDG6C.js";import"./chunk-XORA44DK.js";import{I as me}from"./chunk-2IJQVXZP.js";import"./chunk-NWZ6C47M.js";import"./chunk-Z6D47EXR.js";import"./chunk-ZLAYEM7F.js";import"./chunk-6UW75IXT.js";function je(e,o,a,t,r,n){let i=(e-.5)*Math.PI*1.35,f=Math.cos(t),l=Math.sin(t),u=Math.max(.2,o-a*1.35),v=o,d=Math.sin(i),p=Math.cos(i)-.25,s=Math.sin(i*.85)*l*.95,m=p*l*.48;r[0]=d*u,r[1]=1.25+s-m*.35,r[2]=p*u*f,n[0]=d*v,n[1]=1.25+s+m*.35,n[2]=p*v*f}q({...D("blk-ribbon-slash"),build(e,o){let a=N(e),t=Math.max(10,Math.round(48*e.lodFactor)),r=he(e,t),n=fe(e),i={...B(e),uWidth:{value:o.width},uArc:{value:o.arcAngle*K}};i.uIntensity.value=o.intensity;let f=z(e,{uniforms:i,vertex:`
        attribute float aEdge;
        varying vec2 vUv;
        varying float vEdge;
        void main(){
          vUv = uv;
          vEdge = aEdge;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        varying float vEdge;
        ${W}
        void main(){
          float u = vUv.x;
          float v = vEdge;
          float headFade = smoothstep(0.0, 0.72, u);
          float tipFade = 1.0 - smoothstep(0.92, 1.0, u);
          float n = fbm(vec2(u * 6.0 - uTime * 3.2, v * 4.5 + uSeed));
          float bladeCore = smoothstep(0.28, 0.96, v);
          float razor = pow(sat(v), 5.0) * smoothstep(0.35, 0.98, u);
          float wisp = smoothstep(0.18, 0.85, n + v * 0.55 - (1.0 - u) * 0.45);
          float alpha = sat((bladeCore * 0.75 + wisp * 0.65) * headFade * tipFade) * uEnv;
          vec3 col = rampPalette(u * 0.45 + v * 0.55 + n * 0.15, uShadow, uMid, uHigh);
          col = mix(col, uHigh * 1.45 + vec3(0.25), razor * 0.85);
          gl_FragColor = vec4(col * uIntensity, sat(alpha));
        }
      `});a.mesh("ribbon-slash",r.geometry,f,4);let l=Math.max(0,Math.round(o.sparkCount*e.lodFactor)),u=null;if(l>0){let h=e.jumpRng(11),b=e.geo.seededArray(l,4,h);u=e.geo.dynamicAttribute(l,4);let P=e.geo.instancedPlane({count:l,attributes:{aSeed:[b,4],aPos:u}}),k=z(e,{uniforms:i,vertex:`
          uniform float uTime, uPhase;
          attribute vec4 aSeed, aPos;
          varying vec2 vUv;
          varying float vHeat;
          ${Y}
          void main(){
            vUv = uv;
            vHeat = aPos.w;
            float sz = (0.04 + 0.08 * aSeed.z) * vHeat;
            vec3 vel = vec3(aSeed.x - 0.5, 0.4 + aSeed.y * 0.6, aSeed.w - 0.5);
            gl_Position = projectionMatrix * streakMV(aPos.xyz, vel, position.xy, sz * 0.6, sz * 3.2);
          }
        `,fragment:`
          uniform vec3 uShadow, uMid, uHigh;
          uniform float uEnv, uIntensity, uLook;
          varying vec2 vUv;
          varying float vHeat;
          ${W}
          void main(){
            vec2 d = (vUv - 0.5) * 2.0;
            float m = exp(-dot(d, d) * 3.8);
            vec3 col = rampPalette(vHeat, uShadow, uMid, uHigh);
            gl_FragColor = vec4(col * uIntensity * 1.4, sat(m * vHeat * uEnv));
          }
        `});a.mesh("ribbon-sparks",P,k,5)}let v=Array.from({length:t+1},()=>[0,0,0]),d=Array.from({length:t+1},()=>[0,0,0]),p=o.tilt*K,s=e.jumpRng(23),m=Array.from({length:l},()=>{let h=s(),b=s(),P=s(),k=Math.min(t,Math.floor(h*t)),F=(1-k/t)*.45;return{a:v[k],b:d[k],mix:.55+.45*b,x:(P-.5)*F,y:F*(.2+b*.5),z:(h-.5)*F,heat:R(.04,.3,k/t)}}),c;return{update(h,b={}){let P=O(h,e,o,"once");if(i.uTime.value=P.t,i.uPhase.value=P.p,i.uEnv.value=P.env,!o.from&&!o.to&&P.p===c)return;c=P.p;let k=b.tScene??P.t,F=Math.max(.02,o.trailSpan),y=P.dur,U=o.arcAngle/180;o.from&&o.to&&n.refresh();for(let V=0;V<=t;V++){let w=V/t,x=Math.max(0,k-(1-w)*F),S=j(e,o.from,x,null),T=j(e,o.to,x,null);if(S&&T)n.write(v[V],S),n.write(d[V],T);else{let M=te(P.p-(1-w)*F/y,0,1),g=R(.08,.88,M)*U+(.5-U*.5);je(g,o.radius,o.width,p,v[V],d[V])}}if(pe(r,v,d),u){let V=u.array,w=R(.05,.25,P.p),x=1-R(.85,1,P.p);for(let S=0;S<l;S++){let T=m[S],{a:M,b:g,mix:C}=T;V[S*4]=M[0]+(g[0]-M[0])*C+T.x,V[S*4+1]=M[1]+(g[1]-M[1])*C+T.y,V[S*4+2]=M[2]+(g[2]-M[2])*C+T.z,V[S*4+3]=T.heat*w*x}u.needsUpdate=!0}},dispose:()=>a.dispose()}}});q({...D("blk-crescent-wave"),build(e,o){let a=N(e),t=Math.max(12,Math.round(36*e.lodFactor)),r=[],n=[],i=[];for(let k=0;k<=t;k++){let F=k/t,y=(F-.5)*Math.PI*.95,U=Math.sin(F*Math.PI),V=o.radius,w=Math.max(.05,o.radius-o.thickness*1.45*Math.pow(U,.6)),x=Math.sin(y)*V,S=Math.cos(y)*V*.65,T=Math.cos(y)*V*.45,M=Math.sin(y)*w,g=Math.cos(y)*w*.65,C=Math.cos(y)*w*.45-o.thickness*.65*U;r.push(M,g,C,x,S,T),n.push(F,0,F,1),i.push(0,1)}let f=e.geo.buildGeometry({position:[r,3],uv:[n,2],aEdge:[i,1]},e.geo.stripIndices(t)),l={...B(e)};l.uIntensity.value=o.intensity;let u=z(e,{uniforms:l,vertex:`
        uniform float uPhase;
        attribute float aEdge;
        varying vec2 vUv;
        varying float vEdge;
        void main(){
          vUv = uv;
          vEdge = aEdge;
          vec3 p = position;
          p *= 0.85 + 0.35 * smoothstep(0.0, 0.35, uPhase);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        varying float vEdge;
        ${W}
        void main(){
          float horn = sin(vUv.x * 3.14159265);
          float n = fbm(vec2(vUv.x * 7.0, vEdge * 4.0 - uTime * 4.5 + uSeed));
          float front = pow(sat(vEdge), 3.6) * horn;
          float wake = smoothstep(0.1, 0.85, n * 0.55 + vEdge * 0.65) * horn;
          vec3 col = rampPalette(vEdge * 0.75 + n * 0.2, uShadow, uMid, uHigh);
          col = mix(col, uHigh * 1.6, front * 0.75);
          float alpha = sat((wake * 0.85 + front) * uEnv);
          gl_FragColor = vec4(col * uIntensity, alpha);
        }
      `}),v=new e.T.Group;a.add(v),a.mesh("crescent-blade",f,u,4,v);let d=Math.max(6,Math.round(28*e.lodFactor)),p=e.geo.seededArray(d,4,e.jumpRng(41)),s=e.geo.instancedPlane({count:d,attributes:{aSeed:[p,4]}}),m=z(e,{uniforms:l,vertex:`
        uniform float uTime, uPhase;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        ${Y}
        void main(){
          vUv = uv;
          float ang = (aSeed.x - 0.5) * 2.6;
          float r = ${o.radius.toFixed(2)} * (0.7 + 0.3 * aSeed.y);
          float lag = fract(aSeed.z + uPhase * 2.2);
          vec3 p = vec3(sin(ang) * r, cos(ang) * r * 0.36, cos(ang) * r * 0.7 - lag * 1.35);
          vFade = (1.0 - lag) * sin(aSeed.x * 3.14159);
          float sz = 0.05 + 0.07 * aSeed.w;
          gl_Position = projectionMatrix * streakMV(p, vec3(0.0, 0.0, 1.0), position.xy, sz * 0.7, sz * 2.6);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vFade;
        ${W}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.5);
          vec3 col = rampPalette(vFade, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});a.mesh("crescent-wake",s,m,5,v);let c=new e.T.Vector3,h=new e.T.Vector3,b=new e.T.Vector3(0,0,1),P=D("blk-crescent-wave").events.find(k=>k.type==="impact").at;return{update(k,F={}){let y=O(k,e,o,"once");if(l.uTime.value=y.t,l.uPhase.value=y.p,l.uEnv.value=y.env,o.from&&o.to){let{actor:w,schedule:x}=F,S=g=>w&&x?x.displayToSim((w.at[0]+g*(w.at[1]-w.at[0]))*x.duration):g*y.dur,T=j(e,o.from,S(0)),M=j(e,o.to,S(Math.max(P,y.p)));if(T&&M){e.group.worldToLocal(c.fromArray(T)),e.group.worldToLocal(h.fromArray(M)),v.position.lerpVectors(c,h,Math.min(1,y.p/P)),v.quaternion.setFromUnitVectors(b,h.sub(c).normalize()),v.rotateZ(o.tilt*K),l.uEnv.value*=1-R(P,1,y.p);return}}let U=te(y.p*o.speed,0,1.2),V=-o.travel*.4+o.travel*U;v.position.set(V*.75,1.25,V*.45),v.rotation.set(0,Math.PI*.32,o.tilt*K)},dispose:()=>a.dispose()}}});function Ue(e,o,a){let{T:t}=e,r=o.trailSpan,n=Math.max(12,Math.ceil(r*36*e.lodFactor)),i=Math.max(10,Math.round(22*e.lodFactor)),f=Array.from({length:n+1},()=>new t.Vector3),l=new t.Vector3,u=new t.Vector3,v=new t.Vector3,d=new t.Vector3,p=new t.Quaternion,s=new t.Vector3,m=new t.Matrix4,c=new t.Vector3,h=Array.from({length:i+1},(T,M)=>{let g=2*Math.PI*M/i;return{cos:Math.cos(g),sin:Math.sin(g),third:g*3,seventh:g*7}}),b=new t.BufferGeometry,P=[],k=(n+1)*(i+1),F=e.geo.dynamicAttribute(k,3),y=e.geo.dynamicAttribute(k,3),U=new t.BufferAttribute(new Float32Array(2*k),2);for(let T=0;T<=n;T++)for(let M=0;M<=i;M++){let g=T*(i+1)+M,C=g+i+1;U.setXY(g,T/n,M/i),T<n&&M<i&&P.push(g,C,g+1,C,C+1,g+1)}b.setAttribute("position",F).setAttribute("uv",U).setAttribute("radial",y).setIndex(P);let V=B(e);V.uIntensity.value=o.intensity;let w=z(e,{uniforms:V,vertex:`
      attribute vec3 radial;
      varying vec2 coord;
      varying float facing;
      void main(){
        coord=uv;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        facing=abs(dot(normalize(normalMatrix*radial),normalize(-mv.xyz)));
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform vec3 uShadow,uMid,uHigh;
      uniform float uEnv,uIntensity,uSeed,uTime;
      varying vec2 coord;
      varying float facing;
      void main(){
        float age=coord.x;
        float a=coord.y*6.2831853+age*2.7+.23*sin(age*7.-uTime*4.);
        vec2 ring=vec2(cos(a),sin(a));
        float n=fbm(3.2*ring+vec2(age*2.-uTime*1.6,uSeed+age*1.7));
        float stream=.5+.5*cos(a*8.+5.*n+age*3.);
        float line=pow(stream,14.);
        float rim=pow(1.-sat(facing),2.2);
        float tendril=smoothstep(.15,.55,n+.18*line-.57*age);
        float life=(1.-smoothstep(.58,1.,age))*(.64+.36*smoothstep(.0,.063,age));
        vec3 col=mix(uShadow,uMid,.56+.42*n);
        col=mix(col,uHigh,.42*line+.33*rim);
        float density=(.11+.95*rim+.58*line+.18*stream)*(.25+.75*tendril);
        gl_FragColor=vec4(col*uIntensity,density*life*uEnv*(1.-age*.64));
      }`}),x=a.mesh("flight-aura",b,w,4),S;return{update(T,M={}){let g=M.tScene??T;e.group.updateWorldMatrix(!0,!1),m.copy(e.group.matrixWorld).invert();let C=S!==g,L=0;for(let I=0;I<=n;I++){let Q=g-r*I/n,J=j(e,o.from,Math.max(0,Q));J?c.fromArray(J).applyMatrix4(m):c.set(2.4*Math.sin(Q*2.6),1.6+.7*Math.sin(Q*5.2),1.3*Math.cos(Q*2.6)),!C&&!f[I].equals(c)&&(C=!0),f[I].copy(c),I&&(L+=f[I].distanceTo(f[I-1]))}let _=L/r,$=T/e.duration,X=M.actor?R(0,.045,$)*(1-R(.89,1,$)):1;if(V.uTime.value=g,V.uEnv.value=R(.09,1.8,_)*X,x.visible=V.uEnv.value>1e-4,!x.visible){S=void 0;return}if(!C)return;S=g,u.set(0,0,1),v.set(0,1,0);let A=o.width*(.7+.3*R(.5,8,_));for(let I=0;I<=n;I++){l.subVectors(f[Math.min(n,I+1)],f[Math.max(0,I-1)]),l.lengthSq()<1e-8?l.copy(u):l.normalize(),p.setFromUnitVectors(u,l),v.applyQuaternion(p).normalize(),d.crossVectors(v,l).normalize(),u.copy(l);let Q=I/n,J=A*(.67+.39*R(0,.15,Q))*(1-.83*Q),ae=o.spread*(.15+.52*Q);for(let oe=0;oe<=i;oe++){let H=I*(i+1)+oe,E=h[oe],ee=Math.sin(E.third+g*5-Q*8)+.54*Math.sin(E.seventh-g*7+Q*13);s.copy(v).multiplyScalar(E.cos).addScaledVector(d,E.sin),y.setXYZ(H,s.x,s.y,s.z),s.multiplyScalar(J*(1+ae*ee)).add(f[I]),F.setXYZ(H,s.x,s.y,s.z)}}F.needsUpdate=y.needsUpdate=!0},dispose:()=>a.dispose()}}q({...D("blk-motion-trail"),build(e,o){let a=N(e);if(o.aura)return Ue(e,o,a);let t=Math.max(12,Math.round(Math.min(44,Math.ceil(o.trailSpan*60))*e.lodFactor)),r=Math.max(1,Math.min(5,Math.round(o.ribbonCount*(e.lod>=3?.5:1)))),n={...B(e)};n.uIntensity.value=o.intensity;let i=z(e,{uniforms:n,vertex:`
        attribute float aEdge;
        varying vec2 vUv;
        varying float vEdge;
        void main(){
          vUv = uv;
          vEdge = aEdge;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        varying float vEdge;
        ${W}
        void main(){
          float u = vUv.x;
          float center = 1.0 - abs(vEdge * 2.0 - 1.0);
          float streak = fbm(vec2(u * 5.0 - uTime * 3.8, vEdge * 2.5 + uSeed));
          float alpha = sat(pow(u, 1.35) * (1.0 - smoothstep(0.92, 1.0, u)) * pow(center, 0.7) * (0.55 + 0.65 * streak)) * uEnv;
          vec3 col = rampPalette(u * 0.65 + center * 0.35, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, alpha);
        }
      `}),f=fe(e),l=[];for(let u=0;u<r;u++){let v=he(e,t);a.mesh("motion-ribbon-"+u,v.geometry,i,3+u);let d=Array.from({length:t+1},()=>[0,0,0]),p=Array.from({length:t+1},()=>[0,0,0]);l.push({rib:v,fromPts:d,toPts:p,phase:u*2.094,sign:u%2===0?1:-1})}return{update(u,v={}){let d=O(u,e,o,"loop");n.uTime.value=d.t,n.uPhase.value=d.p,n.uEnv.value=d.env;let p=v.tScene??d.t,s=Math.max(.04,o.trailSpan);o.from&&f.refresh();for(let m=0;m<=t;m++){let c=m/t,h=Math.max(0,p-(1-c)*s),b=j(e,o.from,h,null),P=j(e,o.to,h,null);for(let k=0;k<l.length;k++){let{fromPts:F,toPts:y,phase:U,sign:V}=l[k],w=k===0?0:o.spread*(.5+.4*(k/r));if(b&&P){let x=Math.cos(h*5+U)*w,S=Math.sin(h*4+U)*w*.6;f.write(F[m],b,x,S),f.write(y[m],P,x,S)}else if(b){let x=o.width*(.5+.5*c),S=Math.sin(h*4.2+U)*w;f.write(F[m],b,-x*.5,S),f.write(y[m],b,x*.5,S)}else{let x=h*3.6+U*.25,S=Math.sin(x)*1.7,T=1.25+Math.sin(x*2)*.42+V*w*.5,M=Math.cos(x)*1.25,g=o.width*(.35+.65*c);F[m][0]=S,F[m][1]=T-g*.5,F[m][2]=M,y[m][0]=S,y[m][1]=T+g*.5,y[m][2]=M}}}for(let{rib:m,fromPts:c,toPts:h}of l)pe(m,c,h)},dispose:()=>a.dispose()}}});q({...D("blk-impact-flash"),build(e,o){let a=N(e),t={...B(e),uRays:{value:o.rays},uFlash:{value:o.flashPower},uSize:{value:o.size}};t.uIntensity.value=o.flashPower;let r=new e.T.PlaneGeometry(2,2),n=z(e,{uniforms:t,vertex:`
        uniform float uPhase, uSize;
        varying vec2 vUv;
        ${Y}
        void main(){
          vUv = uv;
          float pop = smoothstep(0.0, 0.08, uPhase) * (1.0 - smoothstep(0.18, 0.85, uPhase));
          float s = uSize * (0.65 + 1.45 * pop);
          gl_Position = projectionMatrix * billboardMV(vec3(0.0, 1.2, 0.0), position.xy * s);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uPhase, uRays, uFlash, uLook;
        varying vec2 vUv;
        ${W}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float a = atan(p.y, p.x);
          float cross = exp(-abs(p.x) * 18.0) * exp(-abs(p.y) * 2.6) + exp(-abs(p.y) * 18.0) * exp(-abs(p.x) * 2.6);
          float star = pow(abs(cos(a * uRays * 0.5)), 12.0) * exp(-r * 3.8);
          float core = exp(-r * r * 14.0);
          float ring = exp(-pow((r - (0.25 + 0.55 * uPhase)) * 10.0, 2.0)) * 0.7;
          float fade = smoothstep(0.0, 0.06, uPhase) * (1.0 - smoothstep(0.22, 0.92, uPhase));
          float val = (core * 1.3 + cross * 0.95 + star * 0.9 + ring) * fade;
          vec3 col = rampPalette(sat(core + star * 0.5), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uFlash, sat(val));
        }
      `});a.mesh("impact-flare",r,n,6);let i=Math.max(10,Math.round(24*e.lodFactor)),f=new e.T.SphereGeometry(1,i,Math.max(8,Math.round(i*.7))),l=z(e,{uniforms:t,vertex:`
        uniform float uPhase, uSize;
        varying vec3 vNorm, vView;
        void main(){
          vNorm = normalize(normalMatrix * normal);
          float rad = uSize * (0.25 + 1.45 * (1.0 - pow(1.0 - sat(uPhase), 3.0)));
          vec3 wp = position * rad + vec3(0.0, 1.2, 0.0);
          vec4 mv = modelViewMatrix * vec4(wp, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uPhase, uFlash, uLook;
        varying vec3 vNorm, vView;
        ${W}
        void main(){
          float fres = pow(1.0 - abs(dot(normalize(vNorm), normalize(vView))), 2.6);
          float fade = (1.0 - smoothstep(0.08, 0.7, uPhase)) * smoothstep(0.0, 0.04, uPhase);
          vec3 col = rampPalette(fres, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uFlash, sat(fres * fade * 0.85));
        }
      `});a.mesh("impact-shell",f,l,5);let u=Math.max(4,Math.round(o.sparkCount*e.lodFactor)),v=e.geo.seededArray(u,4,e.jumpRng(55)),d=e.geo.instancedPlane({count:u,attributes:{aSeed:[v,4]}}),p=z(e,{uniforms:t,vertex:`
        uniform float uPhase, uSize;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vHeat;
        ${Y}
        void main(){
          vUv = uv;
          float theta = aSeed.x * 6.2831853;
          float phi = acos(2.0 * aSeed.y - 1.0);
          vec3 dir = vec3(sin(phi) * cos(theta), cos(phi), sin(phi) * sin(theta));
          float speed = (1.6 + 2.6 * aSeed.z) * uSize;
          float t = sat(uPhase);
          vec3 p = vec3(0.0, 1.2, 0.0) + dir * speed * (1.0 - pow(1.0 - t, 2.2));
          vHeat = (1.0 - smoothstep(0.25, 0.95, t)) * smoothstep(0.0, 0.05, t);
          float sz = (0.04 + 0.05 * aSeed.w) * uSize;
          gl_Position = projectionMatrix * streakMV(p, dir, position.xy, sz * 0.6, sz * 4.5);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uFlash, uLook;
        varying vec2 vUv;
        varying float vHeat;
        ${W}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.8);
          vec3 col = rampPalette(vHeat, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uFlash, sat(m * vHeat));
        }
      `});a.mesh("impact-sparks",d,p,7);let s="#"+new e.T.Color(e.palette[2]).getHexString();return{update(m){let c=O(m,e,o,"once");t.uTime.value=c.t,t.uPhase.value=c.p,t.uEnv.value=c.env;let h=R(0,.06,c.p)*(1-R(.12,.75,c.p));o.lightIntensity>0&&h>.005&&e.emitLight({color:s,position:[0,1.2,0],intensity:o.lightIntensity*h,distance:8*o.size})},dispose:()=>a.dispose()}}});function We(e,o,a,t){let r=e.geo.instancedPlane({count:t,attributes:{aTail:[new Float32Array(t*3),3,!0],aHead:[new Float32Array(t*4),4,!0]}}),n=z(e,{uniforms:a,vertex:`
      uniform float uRadius;
      attribute vec3 aTail;
      attribute vec4 aHead;
      varying vec2 vUv;
      varying float vVisible;
      void main(){
        vUv = uv;
        vVisible = aHead.w;
        vec4 a = modelViewMatrix * vec4(aTail, 1.0);
        vec4 b = modelViewMatrix * vec4(aHead.xyz, 1.0);
        vec2 axis = b.xy - a.xy;
        vec2 lateral = length(axis) < 0.0001 ? vec2(0.,1.) : normalize(vec2(-axis.y,axis.x));
        vec4 pos = mix(a,b,uv.x);
        pos.xy += lateral * (position.y * 3.2 * uRadius);
        gl_Position = projectionMatrix * pos;
      }
    `,fragment:`
      uniform vec3 uMid,uHigh;
      uniform float uIntensity;
      varying vec2 vUv;
      varying float vVisible;
      void main(){
        float x = vUv.x;
        float w = (0.10 + 0.90 * x) * sqrt(max(0.001,1.0-smoothstep(0.944,1.0,x)));
        float r = abs(2.0*vUv.y-1.0)/w;
        float core = 1.0-smoothstep(0.14,0.31,r);
        float halo = exp(-r*r*5.0);
        float wake = smoothstep(0.0,0.76,x);
        float nose = smoothstep(0.78,0.97,x);
        vec3 col = mix(uMid,uHigh,core*x) + nose*halo*vec3(0.46);
        gl_FragColor = vec4(col * uIntensity, sat(core+0.38*halo+nose*halo) * wake * vVisible);
      }
    `});return o.mesh("barrage-bolts",r,n,5),r.attributes}function $e(e,o,a,t){let r=Math.max(9,Math.round(32*e.lodFactor)),n=t*r,i=new e.T.InstancedBufferAttribute(new Float32Array(t*4),4,!1,r);i.setUsage(e.T.DynamicDrawUsage);let f=e.geo.instancedPlane({count:n,attributes:{aHit:i,aSeed:[e.geo.seededArray(n,4,e.jumpRng(418)),4]}}),l=z(e,{uniforms:a,vertex:`
      uniform vec3 uRight,uUp,uNormal;
      uniform float uRadius;
      attribute vec4 aHit,aSeed;
      varying vec2 vUv;
      varying float vFlash,vAlpha;
      void main(){
        vUv = uv;
        float age = max(0.,aHit.w);
        float life = age / (0.18+0.28*aSeed.z);
        vAlpha = step(0.,aHit.w) * (1.-smoothstep(0.10,1.,life));
        vFlash = step(aSeed.w,0.09);
        float angle = aSeed.x * 6.2831853;
        vec3 lateral = uRight*cos(angle)+uUp*sin(angle);
        vec3 velocity = (lateral*(0.6+0.4*aSeed.w)+uNormal*(0.08+1.15*aSeed.y))*(2.5+4.1*aSeed.z);
        vec4 mv = modelViewMatrix*vec4(aHit.xyz+velocity*age*(1.-vFlash),1.);
        vec2 arrow = (modelViewMatrix * vec4(velocity,0.)).xy;
        vec2 dir = length(arrow)>0.0001 ? normalize(arrow) : vec2(0.,1.);
        float sz = max(0.025,uRadius);
        vec2 extent = mix(vec2(0.16+0.24*aSeed.w,1.3+1.85*aSeed.z),vec2(4.5),vFlash);
        mv.xy += (dir*position.y*extent.y+vec2(dir.y,-dir.x)*position.x*extent.x)*sz*(1.-sat(life));
        gl_Position = projectionMatrix * mv;
      }
    `,fragment:`
      uniform vec3 uMid,uHigh;
      uniform float uIntensity;
      varying vec2 vUv;
      varying float vAlpha,vFlash;
      void main(){
        vec2 q = 2.*vUv-1.;
        float m = mix(1.-smoothstep(0.24,1.,abs(q.x)+abs(q.y)),exp(-dot(q,q)*4.),vFlash);
        gl_FragColor = vec4(mix(uHigh,uMid,0.58*vFlash)*uIntensity,vAlpha*m);
      }
    `});return o.mesh("barrage-impact",f,l,6),i}function De(e,o,a){let t={value:new e.T.Vector3},r={value:new e.T.Vector3},n={...a,uA:t,uB:r,uLead:{value:0}},i=`
    uniform vec3 uA,uB;
    uniform float uLead;
    vec3 sideAxis(){
      vec2 d = uB.xz - uA.xz;
      return length(d)>0.001 ? normalize(vec3(-d.y,0.,d.x)) : vec3(1.,0.,0.);
    }
  `,f=z(e,{uniforms:n,blending:e.T.NormalBlending,vertex:`
      ${i}
      varying vec2 vUv;
      void main(){
        vUv = uv;
        vec3 p = mix(uA,uB,uv.x) + sideAxis()*position.y*0.68;
        gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,fragment:`
      uniform float uLead,uPhase,uSeed;
      varying vec2 vUv;
      void main(){
        float grit = fbm(vUv*vec2(180.,7.)+uSeed);
        float edge = abs(vUv.y*2.-1.)+grit*0.46;
        float fade = smoothstep(0.,0.04,uLead-vUv.x)*(1.-smoothstep(0.82,1.,uPhase));
        vec3 soil = mix(vec3(0.018,0.011,0.008),vec3(0.125,0.085,0.04),grit);
        gl_FragColor = vec4(soil,(1.-smoothstep(0.66,0.96,edge))*fade);
      }
    `});o.mesh("barrage-furrow",new e.T.PlaneGeometry(2,2),f,2);let l=Math.max(16,Math.round(148*e.lodFactor)),u=e.geo.instancedPlane({count:l,attributes:{aSeed:[e.geo.seededArray(l,4,e.jumpRng(493)),4]}}),v=z(e,{uniforms:n,blending:e.T.NormalBlending,vertex:`
      ${i}
      attribute vec4 aSeed;
      varying vec2 vUv;
      varying float vLife,vDust;
      void main(){
        vUv = uv;
        vDust = step(0.64,aSeed.w);
        float age = (uLead-aSeed.x)*(2.0+1.6*aSeed.y);
        float t = sat(age);
        vLife = step(0.,age)*(1.-smoothstep(0.38,1.,t));
        vec3 p = mix(uA,uB,aSeed.x) + sideAxis()*(aSeed.z-0.5)*(0.66+t*2.35);
        p.y += t*(1.9+aSeed.y*1.6)*(1.-t)+0.05;
        vec4 mv = viewMatrix*vec4(p,1.);
        float a = t*6.28+aSeed.z*9.;
        vec2 s = mix(vec2(0.016,0.064),vec2(0.3+t*0.38),vDust);
        mv.xy += mat2(cos(a),sin(a),-sin(a),cos(a))*(s*position.xy);
        gl_Position = projectionMatrix*mv;
      }
    `,fragment:`
      varying vec2 vUv;
      varying float vLife,vDust;
      void main(){
        float r = length(vUv*2.-1.);
        float opacity = mix(1.-smoothstep(0.65,0.95,r),0.32*exp(-r*r*4.),vDust);
        gl_FragColor=vec4(mix(vec3(0.13,0.21,0.028),vec3(0.28,0.22,0.16),vDust),opacity*vLife);
      }
    `});return o.mesh("barrage-sod",u,v,3),(d,p,s)=>{t.value.set(d.x,.018,d.z),r.value.set(p.x,.018,p.z),n.uLead.value=s}}function Xe(e,o){let a=e.schedule,t=e.actor;if(a&&t){let[r,n]=t.at;return i=>a.displayToSim((r+(n-r)*i/Math.max(1e-5,t.speed??1))*a.duration)}return r=>(e.tScene??o.t)+(r-o.p)*o.dur}function we(e,o,a,t,r){if(!r){let n=e.array,i=o*e.itemSize;r=n[i]!==Math.fround(a.x)||n[i+1]!==Math.fround(a.y)||n[i+2]!==Math.fround(a.z)||e.itemSize===4&&n[i+3]!==Math.fround(t)}return e.itemSize===4?e.setXYZW(o,a.x,a.y,a.z,t):e.setXYZ(o,a.x,a.y,a.z),r}q({...D("blk-zoltraak-barrage"),build(e,o){let a=e.T,t=N(e),r=ge(a,o.yaw,o.pitch),n=new a.Vector3(1,0,0).applyQuaternion(r),i=new a.Vector3(0,1,0).applyQuaternion(r),f=new a.Vector3(0,0,1).applyQuaternion(r),l={...B(e),uRadius:{value:o.radius},uRight:{value:new a.Vector3},uUp:{value:new a.Vector3},uNormal:{value:new a.Vector3}};l.uIntensity.value=o.intensity;let u=Te(o),{aTail:v,aHead:d}=We(e,t,l,u.length),p=o.shieldSplash?$e(e,t,l,u.length):null,s=o.groundFurrow?De(e,t,l):null,m=new a.Matrix4,c=new a.Vector3,h=new a.Vector3,b=new a.Vector3,P=f.clone().multiplyScalar(4).add(new a.Vector3(0,1.2,0)).toArray(),k=f.clone().multiplyScalar(-4).add(new a.Vector3(0,1.2,0)).toArray();return{update(F,y={}){let U=O(F,e,o),V=Xe(y,U);e.group.updateWorldMatrix(!0,!1),m.copy(e.group.matrixWorld).invert(),l.uRight.value.copy(n).transformDirection(m),l.uUp.value.copy(i).transformDirection(m),l.uNormal.value.copy(f).transformDirection(m),l.uTime.value=F,l.uPhase.value=U.p;let w=!1,x=!1,S=!1;for(let T=0;T<u.length;T++){let M=u[T],g=M.at-o.impactAt,C=(U.p-g)/o.impactAt,L=(U.p-M.at)*U.dur,_=j(e,o.from,V(g)),$=o.shieldSplash?Math.max(M.at,U.p):M.at,X=j(e,o.to,V($));c.fromArray(_??P),h.fromArray(X??k),_||c.applyMatrix4(e.group.matrixWorld),X||h.applyMatrix4(e.group.matrixWorld),h.addScaledVector(n,M.x).addScaledVector(i,M.y),T===0&&s&&s(c,h,C);let A=o.trailLength/Math.max(.001,c.distanceTo(h)),I=R(0,.03,C)*(1-R(0,.09,L));if(y.mist&&C>0){if(L<0)y.mist.trail(c,h,.38+o.radius*2,.88*I,te(C-A,0,1),C);else if(L<.42){let Q=R(0,.42,L),J=A*(1-R(0,.1,L))+.085*Q;y.mist.trail(h,c,.38+o.radius*2+Q,.88*(1-Q),0,Math.min(1,J))}}c.applyMatrix4(m),h.applyMatrix4(m),p&&(S=we(p,T,h,L,S)),b.lerpVectors(c,h,te(C-A,0,1)),w=we(v,T,b,0,w),b.lerpVectors(c,h,te(C,0,1)),x=we(d,T,b,I,x)}w&&(v.needsUpdate=!0),x&&(d.needsUpdate=!0),S&&(p.needsUpdate=!0)},dispose:()=>t.dispose()}}});var Ce=`
  uniform float uLength, uDashed, uSoot;
  float dashMask(float t, float z){
    float p = fract(z * uLength * 1.65 - t * 9.0);
    return mix(1.0, smoothstep(0.,0.035,p)*(1.-smoothstep(0.69,0.75,p)), uDashed);
  }
`,qe={vertex:`
    uniform float uTime,uPhase,uRadius,uLength;
    attribute vec4 aSeed;
    varying vec2 vUv;
    varying vec4 vSeed;
    ${Y}
    void main(){
      vUv = uv;
      vSeed = aSeed;
      float angle = aSeed.x * 6.2831853 + uTime * 2.5;
      float offset = fract(aSeed.y + uTime * 1.2);
      float z = uLength * smoothstep(0.08,0.24,uPhase) * offset;
      float ring = uRadius * (0.6 + aSeed.w);
      vec3 p = vec3(vec2(cos(angle),sin(angle))*ring,z);
      vec2 size = vec2(0.4+0.65*aSeed.z,0.18+0.25*aSeed.w) * uRadius;
      gl_Position = projectionMatrix * streakMV(p,vec3(0.,0.,1.),position.xy,size.y,size.x);
    }
  `,fragment:`
    uniform float uEnv,uSoot,uPhase;
    uniform vec3 uShadow;
    varying vec2 vUv;
    varying vec4 vSeed;
    void main(){
      vec2 p = vUv*2.-1.;
      float noise = fbm(p*3.+vSeed.xy*9.);
      float ash = 1.-smoothstep(0.2,0.94,length(p)+noise*0.36);
      vec3 col = mix(vec3(0.005,0.,0.),uShadow,noise);
      gl_FragColor = vec4(col,ash*uSoot*uEnv*smoothstep(0.08,0.2,uPhase));
    }
  `},Oe={vertex:`
    uniform float uPhase,uLength,uRadius;
    attribute float aRing;
    void main(){
      float front = uLength*smoothstep(0.08,0.24,uPhase);
      vec3 p = position * (1.45 + aRing*0.6)*uRadius;
      p.z += max(0.,front-uRadius*(0.6+1.65*aRing));
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
    }
  `,fragment:`
    uniform vec3 uMid;
    uniform float uEnv,uPhase,uSoot;
    void main(){
      gl_FragColor=vec4(uMid+vec3(0.20,0.09,0.03),uSoot*uEnv*smoothstep(0.10,0.22,uPhase)*0.63);
    }
  `},Ne=e=>({vertex:`
    uniform float uPhase, uRadius, uLength;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    void main(){
      vUv = uv;
      float charge = smoothstep(0.0, 0.14, uPhase);
      float pulse = 1.0 + 0.08 * sin(uv.y * 18.0 - uPhase * 32.0);
      float rad = uRadius * 0.42 * charge * pulse * (1.0 - smoothstep(0.84, 1.0, uPhase));
      ${e?"rad *= 0.46 + 0.36 * position.z;":""}
      float reach = uLength * smoothstep(0.08, 0.24, uPhase);
      vec3 p = vec3(position.x * rad, position.y * rad, position.z * reach);
      vNorm = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uEnv, uIntensity, uLook, uCoreGlow;
    ${Ce}
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    ${W}
    void main(){
      float fres = abs(dot(normalize(vNorm), normalize(vView)));
      float beam = pow(sat(fres), 0.72);
      float filament = exp(-pow(1.0 - sat(fres), 2.0) * 14.0) * uCoreGlow;
      float flow = fbm(vec2(vUv.x * 4.0, vUv.y * 12.0 - uTime * 11.0));
      vec3 col = mix(uMid, uHigh * 1.65 + vec3(0.3), sat(beam * 0.78 + flow * 0.22)) + vec3(1.0, 0.99, 0.96) * filament;
      col = mix(col, uMid + vec3(0.32,0.06,0.025)*filament, uSoot);
      gl_FragColor = vec4(col * uIntensity, sat((beam + filament * 0.65) * uEnv)*dashMask(uTime,vUv.y));
    }
  `}),Ye=e=>({vertex:`
    uniform float uTime, uPhase, uRadius, uLength;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    void main(){
      vUv = uv;
      float fire = smoothstep(0.08, 0.22, uPhase) * (1.0 - smoothstep(0.8, 1.0, uPhase));
      float swell = 1.0 + 0.16 * sin(uv.y * 16.0 - uTime * 14.0);
      float rad = uRadius * 1.18 * swell * fire;
      ${e?"rad *= 0.54 + 0.32 * position.z;":""}
      vec3 p = vec3(position.x * rad, position.y * rad, position.z * uLength * smoothstep(0.08, 0.24, uPhase));
      vNorm = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uEnv, uIntensity, uLook, uSeed;
    ${Ce}
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    ${W}
    void main(){
      float rim = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
      float n = fbm(vec2(vUv.x * 5.0 + uTime * 1.4, vUv.y * 8.0 - uTime * 7.5 + uSeed));
      float shockRing = pow(0.5 + 0.5 * sin(vUv.y * 22.0 - uTime * 24.0), 3.0);
      float band = smoothstep(0.18, 0.9, n + (1.0 - rim) * 0.35 + shockRing * 0.45);
      vec3 col = rampPalette(1.0 - rim * 0.65 + n * 0.2 + shockRing * 0.35, uShadow, uMid, uHigh);
      col += uHigh * shockRing * 0.65;
      col = mix(col, uMid * (0.68-0.42*rim), uSoot);
      float fade = mix(1.,0.16,uDashed)*dashMask(uTime,vUv.y);
      ${e?"col = mix(uShadow, uMid, 0.4 + 0.48 * n) + uHigh * shockRing * 0.12; fade *= 0.57;":""}
      gl_FragColor = vec4(col * uIntensity, sat(band * (0.45 + 0.55 * rim + 0.35 * shockRing) * uEnv)*fade);
    }
  `}),Qe={vertex:`
    uniform float uTime, uPhase, uLength;
    varying vec2 vUv;
    void main(){
      vUv = uv;
      float spin = uTime * 6.5;
      float c = cos(spin), s = sin(spin);
      float reach = uLength * smoothstep(0.08, 0.24, uPhase);
      vec3 p = vec3(position.x * c - position.y * s, position.x * s + position.y * c, position.z * reach);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uPhase, uEnv, uIntensity, uLook;
    varying vec2 vUv;
    ${W}
    void main(){
      float streak = smoothstep(0.15, 0.85, sin(vUv.x * 16.0 - uTime * 12.0) * 0.5 + 0.5);
      float fire = smoothstep(0.12, 0.26, uPhase) * (1.0 - smoothstep(0.8, 0.98, uPhase));
      vec3 col = rampPalette(0.4 + 0.6 * streak, uShadow, uMid, uHigh);
      gl_FragColor = vec4(col * uIntensity, sat((0.4 + 0.6 * streak) * fire * uEnv));
    }
  `},Ze={vertex:`
    uniform float uPhase, uRadius;
    varying vec2 vUv;
    void main(){
      vUv = uv;
      float r = uRadius * 3.8 * smoothstep(0.0, 0.16, uPhase);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * r, 0.05, 1.0);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uEnv, uIntensity, uLook, uCoreGlow;
    varying vec2 vUv;
    ${W}
    void main(){
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      float a = atan(p.y, p.x) + uTime * 2.6;
      float ring = exp(-pow((r - 0.78) * 16.0, 2.0)) + exp(-pow((r - 0.52) * 18.0, 2.0)) * 0.85 + exp(-pow((r - 0.30) * 20.0, 2.0)) * 0.6;
      float ticks = smoothstep(0.3, 0.9, cos(a * 12.0)) * smoothstep(0.55, 0.85, r) * (1.0 - smoothstep(0.84, 0.96, r));
      float spikes = pow(abs(cos(a * 3.0)), 14.0) * exp(-r * 3.4);
      float core = exp(-r * r * 10.0) * (0.95 + 0.35 * uCoreGlow);
      vec3 col = rampPalette(sat(core + ticks * 0.5 + spikes * 0.4), uShadow, uMid, uHigh) + vec3(1.0, 0.98, 0.92) * core * 0.5;
      gl_FragColor = vec4(col * uIntensity, sat((ring + ticks + spikes + core) * uEnv));
    }
  `},Ke={vertex:`
    uniform float uPhase, uRadius, uLength;
    varying vec2 vUv;
    ${Y}
    void main(){
      vUv = uv;
      float reach = uLength * smoothstep(0.08, 0.24, uPhase);
      float act = smoothstep(0.16, 0.28, uPhase) * (1.0 - smoothstep(0.84, 1.0, uPhase));
      float sz = uRadius * 4.2 * act;
      gl_Position = projectionMatrix * billboardMV(vec3(0.0, 0.0, reach), position.xy * sz);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uEnv, uIntensity, uLook, uCoreGlow;
    varying vec2 vUv;
    ${W}
    void main(){
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      float a = atan(p.y, p.x) - uTime * 3.2;
      float rays = pow(abs(cos(a * 4.0)), 10.0) * exp(-r * 2.6) + pow(abs(cos(a * 2.0 + 0.78)), 16.0) * exp(-r * 2.1);
      float halo = exp(-pow((r - 0.56) * 10.0, 2.0)) * 0.7;
      float core = exp(-r * r * 7.5) * (1.0 + 0.3 * uCoreGlow);
      vec3 col = rampPalette(sat(core + rays * 0.45 + halo * 0.3), uShadow, uMid, uHigh) + vec3(1.0, 0.98, 0.94) * core * 0.55;
      gl_FragColor = vec4(col * uIntensity, sat((core + rays + halo) * uEnv));
    }
  `};function Je(e,o,a,t,r){let n=Math.max(42,Math.round(320*e.lodFactor)),i=e.geo.instancedPlane({count:n,attributes:{aSeed:[e.geo.seededArray(n,4,e.jumpRng(583)),4]}}),f=z(e,{uniforms:t,blending:e.T.NormalBlending,...qe});o.mesh("beam-cinders",i,f,3,a);let l=e.geo.instancedFromOwned(new e.T.TorusGeometry(1,.036,5,r),2,{aRing:[[0,1],1]}),u=z(e,{uniforms:t,...Oe});o.mesh("beam-compression",l,u,6,a)}q({...D("blk-beam-tube"),build(e,o){let a=N(e),t=e.T,r=Math.max(10,Math.round(28*e.lodFactor)),n={...B(e),uRadius:{value:o.radius},uLength:{value:o.length},uDashed:{value:o.dashed},uSoot:{value:o.sootSheath},uCoreGlow:{value:o.coreGlow??1.4}};n.uIntensity.value=o.intensity*(e.pathMotion?.42:1);let i=new t.Group;a.add(i);let f=new t.CylinderGeometry(1,1,1,r,e.bendPath?64:1,!0).rotateX(Math.PI*.5).translate(0,0,.5),l=z(e,{uniforms:n,side:t.FrontSide,...Ne(e.pathMotion)});a.mesh("beam-core",f,l,4,i);let u=new t.CylinderGeometry(1,1,1,r,e.bendPath?64:12,!0).rotateX(Math.PI*.5).translate(0,0,.5),v=z(e,{uniforms:n,side:t.FrontSide,...Ye(e.pathMotion)});a.mesh("beam-sheath",u,v,5,i),o.sootSheath>0&&Je(e,a,i,n,r);let d=Math.max(0,Math.min(4,Math.round(o.helixCount*(1-o.dashed)*(e.lod>=3?.5:1))));if(d>0){let T=Math.max(24,Math.round((e.bendPath?128:64)*e.lodFactor)),M=e.pathMotion?o.length:1,g=z(e,{uniforms:n,...Qe});for(let C=0;C<d;C++){let L=C/d*Math.PI*2,_=[];for(let A=0;A<=T;A++){let I=A/T,Q=L+I*Math.PI*6,J=o.radius*(e.pathMotion?1.12:1.4);_.push(new t.Vector3(Math.cos(Q)*J,Math.sin(Q)*J,I*M))}let $=new t.CatmullRomCurve3(_),X=new t.TubeGeometry($,T,o.radius*.11,Math.max(4,Math.round(6*e.lodFactor)),!1);e.pathMotion&&X.scale(1,1,1/M),a.mesh("beam-helix-"+C,X,g,6,i)}}let p=new t.PlaneGeometry(2,2),s=z(e,{uniforms:n,...Ze});a.mesh("beam-muzzle",p,s,6,i);let m=new t.PlaneGeometry(2,2),c=z(e,{uniforms:n,...Ke});a.mesh("beam-impact-flare",m,c,7,i);let h="#"+new t.Color(e.palette[2]).getHexString(),b=new t.Vector3,P=new t.Vector3,k=new t.Vector3,F=new t.Vector3,y=new t.Vector3,U=new t.Vector3(0,0,1),V=new t.Quaternion,w=new t.Group,x=new t.Vector3(0,0,1).applyQuaternion(ge(t,o.normalYaw,o.normalPitch)),S=new t.Vector3;return o.reflectLength>0&&(a.add(w),a.mesh("beam-reflection-core",f,l,4,w),a.mesh("beam-reflection-sheath",u,v,5,w)),{update(T,M={}){let g=O(T,e,o,"once");n.uTime.value=g.t,n.uPhase.value=g.p,n.uEnv.value=g.env,n.uCoreGlow.value=(o.coreGlow??1.4)*(e.pathMotion?.5:1);let C=M.tScene??g.t,L=j(e,o.from,C,null),_=j(e,o.to,C,null);if(e.pathMotion&&!L&&!_){let A=o.length*R(.08,.24,g.p);i.position.set(0,0,-A),i.quaternion.identity(),n.uLength.value=o.length,w.visible=!1,e.group.getWorldPosition(P),e.emitLight({color:h,position:P.toArray(),intensity:g.env*o.radius*4,distance:5});return}if(L&&_)b.set(L[0],L[1],L[2]),P.set(_[0],_[1],_[2]);else if(L&&!_){let A=o.yaw*K,I=o.pitch*K;y.set(Math.sin(A)*Math.cos(I),Math.sin(I),Math.cos(A)*Math.cos(I)).normalize(),b.set(L[0],L[1],L[2]),P.copy(b).addScaledVector(y,o.length)}else{let A=o.yaw*K,I=o.pitch*K;y.set(Math.sin(A)*Math.cos(I),Math.sin(I),Math.cos(A)*Math.cos(I)).normalize(),b.set(0,1.25,0).addScaledVector(y,-o.length*.45),P.copy(b).addScaledVector(y,o.length)}se(e.group,b,k),se(e.group,P,F),y.subVectors(F,k);let $=Math.max(1e-4,y.length());if(y.divideScalar($),V.setFromUnitVectors(U,y),i.position.copy(k),i.quaternion.copy(V),n.uLength.value=$,o.reflectLength>0){let A=R(.24,.36,g.p);w.visible=A>0,S.subVectors(P,b).normalize().reflect(x),S.multiplyScalar(o.reflectLength).add(P),M.mist?.trail(P,S,.39+o.radius,.75*g.env*A,0,A),se(e.group,S,y).sub(F),w.position.copy(F),w.scale.z=A*y.length()/$,w.quaternion.setFromUnitVectors(U,y.normalize())}let X=R(.05,.22,g.p)*(1-R(.84,1,g.p));if(X>.01){let A=R(.08,.24,g.p);y.lerpVectors(b,P,A),M.mist?.trail(b,y,.43+o.radius,.84*X*A);let I=Math.min(5.5,o.radius*o.radius*62)*X;e.emitLight({color:h,position:[y.x,y.y,y.z],intensity:I,distance:10})}},dispose:()=>a.dispose()}}});function ye(e,o,a,{left:t,right:r,steam:n=!1}){let i=e.T,f={uLeft:t,uRight:r,uProgress:{value:0},uClock:{value:0},uOpacity:{value:0},uSteam:{value:Number(n)}},l=z(e,{uniforms:f,side:i.FrontSide,blending:i.NormalBlending,vertex:`
      varying vec3 vEntry,vEye;
      void main(){
        vEntry=position;
        vEye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragment:`
      varying vec3 vEntry,vEye;
      uniform mat4 modelViewMatrix,projectionMatrix;
      uniform vec3 uLeft,uRight;
      uniform float uClock,uProgress,uOpacity,uSteam;
      float unite(float a,float b,float k){
        float h=clamp(.5+.5*(b-a)/k,0.,1.);
        return mix(b,a,h)-k*h*(1.-h);
      }
      float field(vec3 p){
        float phase=uProgress;
        float lock=smoothstep(.04,.44,phase);
        float vent=smoothstep(.54,.97,phase);
        float ripple=dot(sin(5.3*p.yzx+uClock*vec3(3.,-4.,2.)),cos(4.4*p+uClock*2.7));
        vec3 q=p;
        q.x+=ripple*(.035+.035*lock);
        float shift=1.02-.84*lock;
        vec3 d=vec3(shift,.11*sin(uClock*6.),0.);
        float r=.29+.35*smoothstep(.0,.32,phase)-vent*.41;
        vec3 k=vec3(.76+.87*lock,1.,1.);
        float lobes=unite(length(k*(q+d))-r,length(k*(q-d))-r,.39);
        float roll=length(q.yz);
        float radius=.17+lock*(.57+.065*ripple)+.52*vent;
        float rim=length(vec2(q.x*1.35,roll-radius))-(.12+.11*lock-.16*vent);
        float sheet=length(q*vec3(2.4,1.,1.))-(.13+.69*lock-.9*vent);
        float skin=unite(unite(lobes*.66,sheet*.42,.16),rim*.73,.13);
        return skin+.026*ripple+.016*sin(19.*roll-uClock*10.)+.045*vent;
      }
      void main(){
        vec3 ray=normalize(vEntry-vEye);
        vec3 p=vEntry;
        float mist=0.,d=1.;
        for(int i=0;i<${e.lodFactor<.7?19:32};i++){
          d=field(p);
          mist+=max(.0,.13-d)*.27;
          if(d<.009)break;
          p+=ray*d*.88;
          if(any(greaterThan(abs(p),vec3(1.82))))break;
        }
        if(d>.018)discard;
        vec2 e=vec2(.014,-.014);
        vec3 n=normalize(e.xyy*field(p+e.xyy)+e.yyx*field(p+e.yyx)+e.yxy*field(p+e.yxy)+e.xxx*field(p+e.xxx));
        float fres=pow(1.-abs(dot(ray,n)),2.);
        float turb=fbm(vec2(p.y+p.z*.47,p.x-p.z*.44)*6.+vec2(-1.9,1.3)*uClock);
        float seam=p.x+.32*(turb-.5)+.055*sin(18.*p.y+uClock*8.);
        float heat=exp(-abs(seam)*14.);
        float smoke=uSteam*smoothstep(.38,.93,uProgress)*(.55+.43*turb);
        vec3 hue=mix(uLeft,uRight,smoothstep(-.2,.2,seam));
        vec3 plasma=hue*(.48+turb*1.12+fres*1.65)+vec3(1.,.88,.75)*heat*(.62+mist);
        vec3 steamColor=mix(vec3(.18,.29,.37),vec3(.97,.98,1.),sat(fres+turb*.7));
        vec3 col=mix(plasma,steamColor,smoke);
        vec4 clip=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_FragDepth=.5+.5*clip.z/clip.w;
        gl_FragColor=vec4(col,uOpacity*sat(.79+.16*turb+.15*fres-.32*smoke));
      }
    `}),u=o.mesh("contact-smooth-union",new i.BoxGeometry(3.6,3.6,3.6),l,15,a);return n&&(u.rotation.y=-Math.PI*.5),(v,d,p,s)=>(u.visible=d>0&&d<1&&s>0&&p>.001,u.visible&&(f.uProgress.value=d,f.uClock.value=v,f.uOpacity.value=s*R(0,.1,d)*(1-R(.82,1,d)),u.scale.setScalar(p)),u)}var eo=e=>({vertex:`
    uniform float uTime, uPhase, uClashX, uSpan, uBeamR;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    void main(){
      vUv = uv;
      float startX = ${e<0?"-uSpan * 0.5":"uSpan * 0.5"};
      float len = abs(uClashX - startX);
      float midX = (startX + uClashX) * 0.5;
      float x = midX + position.x * len;
      // Grow both cylinders from the exact socket instead of an open rim.
      float nozzle = smoothstep(0.0, 0.24 * len, abs(x - startX));
      float r = uBeamR * nozzle * (1.0 + 0.16 * sin(uv.y * 16.0 - uTime * 14.0));
      vec3 p = vec3(x, position.y * r, position.z * r);
      vNorm = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh, uLeftColor, uRightColor;
    uniform float uTime, uEnv, uIntensity, uLook;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    ${W}
    void main(){
      float fres = abs(dot(normalize(vNorm), normalize(vView)));
      float n = fbm(vec2(vUv.x * 4.0, vUv.y * 10.0 - uTime * 11.0 * ${e<0?"1.0":"-1.0"}));
      float shock = pow(0.5 + 0.5 * sin(vUv.y * 20.0 - uTime * 22.0 * ${e<0?"1.0":"-1.0"}), 3.0);
      float core = exp(-pow(1.0 - sat(fres), 2.0) * 10.0);
      vec3 sideCol = ${e<0?"uLeftColor":"uRightColor"};
      vec3 hotCore = ${e<0?"vec3(1.0, 0.92, 0.66)":"mix(vec3(0.68, 0.92, 1.0), vec3(0.72, 0.56, 1.0), 0.38)"};
      vec3 col = mix(sideCol, hotCore, sat(pow(sat(fres), 4.0) * 0.8 + n * 0.08 + shock * 0.12)) + vec3(1.0, 0.98, 0.94) * core * 0.12;
      gl_FragColor = vec4(col * uIntensity, sat((0.42 + 0.48 * fres + 0.22 * shock) * uEnv));
    }
  `}),oo=e=>({vertex:`
    uniform float uTime, uClashX, uSpan, uBeamR;
    varying vec2 vUv;
    void main(){
      vUv = uv;
      float startX = ${e<0?"-uSpan * 0.5":"uSpan * 0.5"};
      float along = clamp(position.x, 0.0, 1.0);
      float xPos = mix(startX, uClashX, along);
      float spin = uTime * 7.5 * ${e<0?"1.0":"-1.0"};
      float c = cos(spin), s = sin(spin);
      float r = uBeamR * 1.65 * smoothstep(0.0, 0.24, along);
      vec2 yz = vec2(position.y * c - position.z * s, position.y * s + position.z * c) * r;
      vec3 p = vec3(xPos, yz.x, yz.y);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }
  `,fragment:`
    uniform vec3 uLeftColor, uRightColor, uHigh;
    uniform float uTime, uEnv, uIntensity;
    varying vec2 vUv;
    void main(){
      float streak = smoothstep(0.15, 0.9, sin(vUv.x * 18.0 - uTime * 14.0) * 0.5 + 0.5);
      vec3 base = ${e<0?"uLeftColor":"uRightColor"};
      vec3 col = mix(base, vec3(1.0, 0.98, 0.95), streak * 0.65);
      gl_FragColor = vec4(col * uIntensity, sat((0.22 + 0.30 * streak) * uEnv));
    }
  `}),to={vertex:`
    uniform float uPhase, uClashX, uSphereR;
    varying vec2 vUv;
    ${Y}
    void main(){
      vUv = uv;
      float climax = 1.0 + 1.45 * smoothstep(0.52, 0.84, uPhase);
      float r = uSphereR * 2.8 * climax;
      gl_Position = projectionMatrix * billboardMV(vec3(uClashX, 0.0, 0.0), position.xy * r);
    }
  `,fragment:`
    uniform vec3 uLeftColor, uRightColor, uHigh;
    uniform float uTime, uPhase, uEnv, uIntensity;
    varying vec2 vUv;
    void main(){
      vec2 d = (vUv - 0.5) * 2.0;
      float r = length(d);
      float a = atan(d.y, d.x) + uTime * 1.8;
      float rays = pow(abs(cos(a * 6.0)), 12.0) * exp(-r * 2.2) + pow(abs(cos(a * 3.0 + 0.5)), 18.0) * exp(-r * 1.7);
      float core = exp(-r * r * 9.0);
      vec3 sideTint = mix(uLeftColor, uRightColor, smoothstep(-0.35, 0.35, d.x));
      vec3 col = mix(sideTint, vec3(1.0, 0.99, 0.95), sat(core * 0.85 + rays * 0.45));
      float climaxBoost = 0.19 + 0.47 * smoothstep(0.64, 0.9, uPhase);
      gl_FragColor = vec4(col * uIntensity * climaxBoost, sat((rays * 0.58 + core*0.68) * uEnv)*(1.-smoothstep(0.72,1.,r)));
    }
  `},ao={vertex:`
    uniform float uPhase, uClashX, uSphereR;
    varying vec2 vUv;
    void main(){
      vUv = uv;
      float r = uSphereR * (1.9 + 1.6 * smoothstep(0.4, 0.9, uPhase));
      vec3 p = vec3(uClashX, 0.0, 0.0) + position * r;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uEnv, uIntensity, uLook;
    varying vec2 vUv;
    ${W}
    void main(){
      vec2 d = (vUv - 0.5) * 2.0;
      float r = length(d);
      float a = atan(d.y, d.x) + uTime * 4.5;
      float ring = exp(-pow((r - 0.68) * 9.0, 2.0)) * (0.7 + 0.3 * sin(a * 10.0));
      float ray = pow(abs(cos(a * 6.0)), 6.0) * exp(-r * 2.2);
      vec3 col = rampPalette(sat(ring + ray * 0.5), uShadow, uMid, uHigh);
      gl_FragColor = vec4(col * uIntensity, sat((ring + ray * 0.75) * uEnv));
    }
  `},io={vertex:`
    uniform float uTime, uClashX, uSphereR;
    attribute vec4 aSeed;
    varying vec2 vUv;
    varying float vFade;
    varying float vSide;
    ${Y}
    void main(){
      vUv = uv;
      vSide = aSeed.w;
      float a = aSeed.x * 6.2831853;
      float life = fract(aSeed.y + uTime * (1.2 + aSeed.z));
      float r = uSphereR * (0.6 + life * 2.8);
      vec3 dir = vec3((aSeed.w - 0.5) * 0.9, cos(a), sin(a));
      vec3 p = vec3(uClashX, 0.0, 0.0) + dir * r;
      vFade = 1.0 - life;
      float sz = 0.05 + 0.06 * aSeed.z;
      gl_Position = projectionMatrix * streakMV(p, dir, position.xy, sz * 0.6, sz * 3.8);
    }
  `,fragment:`
    uniform vec3 uLeftColor, uRightColor, uHigh;
    uniform float uEnv, uIntensity;
    varying vec2 vUv;
    varying float vFade;
    varying float vSide;
    void main(){
      vec2 d = (vUv - 0.5) * 2.0;
      float m = exp(-dot(d, d) * 3.6);
      vec3 col = mix(mix(uLeftColor, uRightColor, step(0.5, vSide)), vec3(1.0, 0.99, 0.95), vFade * 0.65);
      gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
    }
  `};q({...D("blk-beam-clash"),build(e,o){let a=N(e),t=e.T,r=Math.max(10,Math.round(24*e.lodFactor)),n=o.leftColor||"#ff9828",i=o.rightColor||"#2cc6ff",f={...B(e),uClashX:{value:0},uSpan:{value:o.span},uBeamR:{value:o.beamRadius},uSphereR:{value:o.sphereRadius},uLeftColor:{value:new t.Color(n)},uRightColor:{value:new t.Color(i)}};f.uIntensity.value=o.intensity;let l=new t.Group;l.position.set(0,1.2,0),a.add(l);let u=new t.CylinderGeometry(1,1,1,r,8,!0).rotateZ(Math.PI*.5),v=$=>z(e,{uniforms:f,side:t.FrontSide,blending:t.NormalBlending,...eo($)});a.mesh("clash-beam-left",u,v(-1),4,l),a.mesh("clash-beam-right",u,v(1),4,l);let d=e.lod>=3||o.sphereRadius<.45?1:2,p=Math.max(18,Math.round(48*e.lodFactor)),s=Math.max(4,Math.round(6*e.lodFactor));for(let $ of[-1,1]){let X=z(e,{uniforms:f,...oo($)});for(let A=0;A<d;A++){let I=A/d*Math.PI*2+($>0?Math.PI*.5:0),Q=[];for(let oe=0;oe<=p;oe++){let H=oe/p,E=I+H*Math.PI*5*$;Q.push(new t.Vector3(H,Math.cos(E),Math.sin(E)))}let J=new t.CatmullRomCurve3(Q),ae=new t.TubeGeometry(J,p,.03,s,!1);a.mesh(`clash-helix-${$<0?"L":"R"}-${A}`,ae,X,5,l)}}let m=ye(e,a,l,{left:f.uLeftColor,right:f.uRightColor}),c=new t.PlaneGeometry(2,2),h=z(e,{uniforms:f,...to});a.mesh("clash-supernova",c,h,7,l);let b=new t.PlaneGeometry(2,2).rotateY(Math.PI*.5),P=z(e,{uniforms:f,...ao});a.mesh("clash-disc",b,P,6,l);let k=Math.max(8,Math.round(52*e.lodFactor)),F=e.geo.seededArray(k,4,e.jumpRng(71)),y=e.geo.instancedPlane({count:k,attributes:{aSeed:[F,4]}}),U=z(e,{uniforms:f,...io});a.mesh("clash-sparks",y,U,7,l);let V="#"+new t.Color(e.palette[2]).getHexString(),w=new t.Vector3,x=new t.Vector3,S=new t.Vector3,T=new t.Vector3,M=new t.Vector3,g=new t.Vector3,C=new t.Vector3,L=new t.Vector3(1,0,0),_=new t.Quaternion;return{update($,X={}){let A=O($,e,o,"once");f.uTime.value=A.t,f.uPhase.value=A.p,f.uEnv.value=A.env;let I=o.leftColor||n,Q=o.rightColor||i;f.uLeftColor.value.set(I),f.uRightColor.value.set(Q);let J=X.tScene??A.t,ae=j(e,o.from,J,null),oe=j(e,o.to,J,null),H=o.span;ae&&oe?(w.set(ae[0],ae[1],ae[2]),x.set(oe[0],oe[1],oe[2]),se(e.group,w,S),se(e.group,x,T),g.subVectors(T,S),H=Math.max(1e-4,g.length()),g.divideScalar(H),M.addVectors(S,T).multiplyScalar(.5),_.setFromUnitVectors(L,g),l.position.copy(M),l.quaternion.copy(_),f.uSpan.value=H):(l.position.set(0,1.2,0),l.quaternion.identity(),f.uSpan.value=o.span,w.set(-o.span*.5,1.2,0),x.set(o.span*.5,1.2,0));let E=Math.sin(A.p*Math.PI*6)*.06,ee=te(o.clashRatio+E,.05,.95),G=(ee-.5)*H;f.uClashX.value=G,m(A.t,A.p,Math.min(H*.31,o.sphereRadius*1.12),A.env).position.x=G,C.lerpVectors(w,x,ee);let Z=R(.55,.78,A.p)*(1-R(.84,1,A.p)),ie=R(.05,.2,A.p)*(1-R(.86,1,A.p))*Math.min(1,o.sphereRadius**2);ie>.01&&(e.emitLight({color:I,position:[w.x,w.y,w.z],intensity:(3.2+2.4*Z)*ie,distance:10}),e.emitLight({color:Q,position:[x.x,x.y,x.z],intensity:(3.2+2.4*Z)*ie,distance:10}),e.emitLight({color:V,position:[C.x,C.y,C.z],intensity:(5+6*Z)*ie,distance:13})),Z>.01&&e.emitPost({whiteout:o.whiteoutPeak*Z,bloomSpike:o.bloomPeak*Z,exposureBoost:1+.55*Z})},dispose:()=>a.dispose()}}});var no={vertex:`
    uniform vec3 uFrom, uTo;
    uniform float uJagged, uWidth, uStep, uSeed;
    attribute vec4 aSeed;
    varying vec2 vUv;
    varying float vBranch;
    void main(){
      vUv = uv;
      // Bolt index 0 is main trunk; others branch off mid-way
      float trunkFlag = step(0.15, aSeed.w);
      vBranch = trunkFlag;
      float u = position.x + 0.5;
      vec3 baseFrom = mix(uFrom, mix(uFrom, uTo, 0.2 + 0.5 * aSeed.x), trunkFlag);
      vec3 branchEnd = mix(uFrom, uTo, 0.55 + 0.45 * aSeed.y) + vec3((aSeed.z - 0.5) * 2.4, -0.3, (aSeed.w - 0.5) * 2.4);
      vec3 baseTo = mix(uTo, branchEnd, trunkFlag);
      vec3 axis = baseTo - baseFrom;
      float len = max(0.1, length(axis));
      vec3 dir = axis / len;
      vec3 side = normalize(cross(dir, abs(dir.y) > 0.92 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0)));
      vec3 up = cross(side, dir);
      float pin = sin(u * 3.14159265);
      float jx = (hash(vec2(floor(u * 14.0), uStep + aSeed.x * 31.0 + uSeed)) - 0.5) * 2.0;
      float jy = (hash(vec2(floor(u * 14.0) + 19.0, uStep + aSeed.y * 27.0 + uSeed)) - 0.5) * 2.0;
      float amp = uJagged * pin * (trunkFlag > 0.5 ? 0.65 : 1.0);
      vec3 center = mix(baseFrom, baseTo, u) + side * (jx * amp) + up * (jy * amp);
      float w = uWidth * 1.25 * (trunkFlag > 0.5 ? 0.6 : 1.0) * (1.0 - 0.35 * u * trunkFlag);
      vec4 mv = modelViewMatrix * vec4(center, 1.0);
      vec3 vDir = (modelViewMatrix * vec4(dir, 0.0)).xyz;
      vec2 n2 = length(vDir.xy) > 1e-4 ? normalize(vec2(-vDir.y, vDir.x)) : vec2(1.0, 0.0);
      mv.xy += n2 * (position.y * w);
      gl_Position = projectionMatrix * mv;
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uEnv, uIntensity, uLook;
    varying vec2 vUv;
    varying float vBranch;
    ${W}
    void main(){
      float d = abs(vUv.y - 0.5) * 2.0;
      float core = exp(-d * d * 13.0);
      float corona = exp(-d * 2.35) * 0.85;
      float dim = mix(1.0, 0.72, vBranch);
      vec3 col = mix(rampPalette(sat(core + 0.3), uShadow, uMid, uHigh), vec3(1.0, 0.99, 1.0) * 1.5, sat(core * 0.88));
      gl_FragColor = vec4(col * uIntensity * dim, sat((core * 1.15 + corona) * dim * uEnv));
    }
  `},ro={vertex:`
    uniform vec3 uTo;
    uniform float uWidth;
    varying vec2 vUv;
    ${Y}
    void main(){
      vUv = uv;
      float sz = uWidth * 5.2;
      gl_Position = projectionMatrix * billboardMV(uTo, position.xy * sz);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uEnv, uIntensity, uLook;
    varying vec2 vUv;
    ${W}
    void main(){
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      float g = exp(-r * r * 5.5);
      vec3 col = mix(rampPalette(g, uShadow, uMid, uHigh), vec3(1.0, 0.99, 1.0) * 1.4, g * 0.7);
      gl_FragColor = vec4(col * uIntensity, sat(g * uEnv));
    }
  `};q({...D("blk-arc-lightning"),build(e,o){let a=N(e),t=e.T,r=Math.max(12,Math.round(36*e.lodFactor)),i=1+Math.max(0,Math.round(o.branches*e.lodFactor)),f=e.geo.seededArray(i,4,e.jumpRng(83)),l=e.geo.instancedPlane({width:1,height:1,segX:r,segY:1,count:i,attributes:{aSeed:[f,4]}}),u={...B(e),uFrom:{value:new t.Vector3(0,2.6,0)},uTo:{value:new t.Vector3(0,.1,0)},uJagged:{value:o.jaggedness},uWidth:{value:o.width},uStep:{value:0}};u.uIntensity.value=o.intensity;let v=z(e,{uniforms:u,...no});a.mesh("arc-bolts",l,v,6);let d=new t.PlaneGeometry(2,2),p=z(e,{uniforms:u,...ro});a.mesh("arc-corona",d,p,7);let s="#"+new t.Color(e.palette[2]).getHexString(),m=new t.Vector3,c=new t.Vector3,h=new t.Vector3;return{update(b,P={}){let k=O(b,e,o,"once");u.uTime.value=k.t,u.uPhase.value=k.p,u.uEnv.value=k.env,u.uStep.value=Math.floor(k.t*o.flickerHz);let F=P.tScene??k.t,y=j(e,o.from,F,null),U=j(e,o.to,F,null);if(y&&U)m.set(y[0],y[1],y[2]),c.set(U[0],U[1],U[2]);else if(y&&!U){let w=(o.yaw??0)*K,x=(o.pitch??-25)*K;h.set(Math.sin(w)*Math.cos(x),Math.sin(x),Math.cos(w)*Math.cos(x)).normalize(),m.set(y[0],y[1],y[2]),c.copy(m).addScaledVector(h,o.length)}else m.set(0,.4+o.length*.45,0),c.set(0,.1,0);se(e.group,m,u.uFrom.value),se(e.group,c,u.uTo.value);let V=.65+.35*Math.sin(u.uStep.value*13.7);k.env>.02&&e.emitLight({color:s,position:[c.x,c.y+.4,c.z],intensity:6*k.env*V,distance:10})},dispose:()=>a.dispose()}}});var so={vertex:`
    uniform float uTime, uPhase, uRadius, uPower;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    void main(){
      vUv = uv;
      float grow = pow(smoothstep(0.0, 0.88, uPhase), 1.12);
      float pulse = 1.0 + 0.08 * sin(uTime * 16.0);
      float rad = uRadius * (0.055 + 1.025 * grow) * pulse;
      vec3 p = position * rad + vec3(0.0, 1.3, 0.0);
      vNorm = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uEnv, uIntensity, uLook, uSeed;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    ${W}
    void main(){
      float ndv = abs(dot(normalize(vNorm), normalize(vView)));
      float fres = 1.0 - ndv;
      float n = fbm(vUv * 5.0 + vec2(uTime * 2.5, -uTime * 1.9 + uSeed));
      vec3 col = rampPalette(sat(ndv * 0.75 + n * 0.3), uShadow, uMid, uHigh);
      gl_FragColor = vec4(col * uIntensity, sat((0.55 + 0.45 * fres + ndv * 0.3) * uEnv));
    }
  `},lo={vertex:`
    uniform float uTime, uPhase, uRadius;
    attribute vec4 aSeed;
    varying vec2 vUv;
    varying float vFade;
    ${Y}
    void main(){
      vUv = uv;
      float life = fract(aSeed.x + uTime * (0.9 + 0.7 * aSeed.y));
      float r = mix(uRadius * 4.2, uRadius * 0.3, life);
      float a = aSeed.z * 6.2831853 + life * 4.5;
      float phi = (aSeed.w - 0.5) * 2.4;
      vec3 dir = vec3(cos(a) * cos(phi), sin(phi), sin(a) * cos(phi));
      vec3 p = vec3(0.0, 1.3, 0.0) + dir * r;
      vFade = sin(life * 3.14159265);
      float sz = (0.05 + 0.05 * aSeed.y) * uRadius;
      gl_Position = projectionMatrix * streakMV(p, -dir, position.xy, sz * 0.6, sz * 4.2);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uEnv, uIntensity, uLook;
    varying vec2 vUv;
    varying float vFade;
    ${W}
    void main(){
      vec2 d = (vUv - 0.5) * 2.0;
      float m = exp(-dot(d, d) * 3.6);
      vec3 col = rampPalette(vFade, uShadow, uMid, uHigh);
      gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
    }
  `},uo={vertex:`
    uniform float uTime, uPhase, uRadius;
    uniform vec4 uRing;
    varying vec2 vUv;
    void main(){
      vUv = uv;
      float s = uRadius * (1.5 + uRing.x * 0.65) * (.21 + .82*smoothstep(.02,.58,uPhase) - .32*smoothstep(.7,1.,uPhase));
      float a = uTime * uRing.y + uRing.z;
      float c = cos(a), si = sin(a);
      vec2 q = vec2(position.x * c - position.y * si, position.x * si + position.y * c) * s;
      vec3 p = vec3(q.x, 1.3 + q.y*.065 + uRadius*uRing.w, q.y*.997);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uEnv, uIntensity, uLook, uGlyphCount;
    varying vec2 vUv;
    ${W}
    void main(){
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      float a = atan(p.y, p.x);
      float band = exp(-pow((r - 0.78) * 18.0, 2.0)) + exp(-pow((r - 0.64) * 22.0, 2.0)) * 0.5;
      float glyphs = smoothstep(0.25, 0.9, cos(a * uGlyphCount)) * exp(-pow((r - 0.71) * 16.0, 2.0));
      vec3 col = rampPalette(sat(band + glyphs * 0.4), uShadow, uMid, uHigh);
      gl_FragColor = vec4(col * uIntensity, sat((band + glyphs) * uEnv));
    }
  `};q({...D("blk-charge-orb"),build(e,o){let a=N(e),t=e.T,r=Math.max(10,Math.round(26*e.lodFactor)),n={...B(e),uRadius:{value:o.radius},uPower:{value:o.condensePower}};n.uIntensity.value=o.intensity;let i=new t.SphereGeometry(1,r,Math.max(8,Math.round(r*.75))),f=z(e,{uniforms:n,...so});a.mesh("charge-core",i,f,5);let l=Math.max(4,Math.round(o.filamentCount*e.lodFactor)),u=e.geo.seededArray(l,4,e.jumpRng(97)),v=e.geo.instancedPlane({count:l,attributes:{aSeed:[u,4]}}),d=z(e,{uniforms:n,...lo});a.mesh("charge-filaments",v,d,6);let p=Math.max(1,Math.min(4,o.ringCount|0)),s=new t.PlaneGeometry(2,2);for(let c=0;c<p;c++){let h=new t.Vector4(c,c%2===0?1.3:-1.6,+(c*.9).toFixed(2),+(c*.36-.55).toFixed(2)),b=z(e,{uniforms:n,...uo});me(b,{uRing:{value:h},uGlyphCount:{value:8+c*4}}),a.mesh("charge-ring-"+c,s,b,4+c)}let m="#"+new t.Color(e.palette[2]).getHexString();return{update(c){let h=O(c,e,o,"once");n.uTime.value=h.t,n.uPhase.value=h.p,n.uEnv.value=h.env;let b=R(.05,.88,h.p)*(1-R(.9,1,h.p));b>.01&&o.lightIntensity>0&&e.emitLight({color:m,position:[0,1.3,0],intensity:o.lightIntensity*b,distance:8})},dispose:()=>a.dispose()}}});var Ee=Math.PI*2;function co(e,o,a,t,r){let n=e/o*Ee+a()*.7,i=1.1+a()*.75,f=.45+.55*a(),l=a()*Math.PI;return(u,v)=>{let d=Math.sin(u*Math.PI),p=n+u*i*Ee;v[0]=Math.cos(p)*r*d*f,v[1]=1.35+Math.sin(p*1.15+l)*r*.68*d+d*.55,v[2]=(u-.45)*t}}var vo={vertex:`
    attribute float aEdge, aStrand;
    varying vec2 vUv;
    varying float vEdge, vStrand;
    void main(){
      vUv = uv;
      vEdge = aEdge;
      vStrand = aStrand;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uPhase, uEnv, uIntensity, uLook, uHeadU;
    varying vec2 vUv;
    varying float vEdge, vStrand;
    ${W}
    void main(){
      float u = vUv.x;
      float head = clamp(uHeadU - vStrand * 0.08, 0.0, 1.06);
      if(u > head) discard;
      float trail = smoothstep(max(-0.1, head - 0.52), head, u);
      float headHot = exp(-pow((u - head) * 18.0, 2.0));
      float across = 1.0 - abs(vEdge - 0.5) * 2.0;
      float spine = pow(sat(across), 1.8);
      float core = exp(-pow((vEdge - 0.5) * 4.5, 2.0));
      float shimmer = 0.78 + 0.22 * sin(u * 30.0 - uTime * 16.0 + vStrand * 9.0);
      vec3 wakeCol = rampPalette(sat(trail * 0.65 + core * 0.35), uShadow, uMid, uHigh);
      vec3 col = mix(wakeCol, vec3(1.0, 0.98, 0.88) * 1.65, sat(headHot * 0.88 + core * 0.4));
      float alpha = sat((trail * spine * 0.85 + headHot * core * 1.1) * shimmer * uEnv);
      gl_FragColor = vec4(col * uIntensity, alpha);
    }
  `},mo={vertex:`
    uniform float uTime, uPhase;
    attribute vec4 aHead, aSeed;
    varying vec2 vUv;
    varying float vAct;
    ${Y}
    void main(){
      vUv = uv;
      vAct = aHead.w;
      float sz = (0.34 + 0.14 * aSeed.x) * vAct;
      gl_Position = projectionMatrix * billboardMV(aHead.xyz, position.xy * sz);
    }
  `,fragment:`
    uniform vec3 uMid, uHigh;
    uniform float uTime, uEnv, uIntensity;
    varying vec2 vUv;
    varying float vAct;
    void main(){
      vec2 d = (vUv - 0.5) * 2.0;
      float r = length(d);
      float a = atan(d.y, d.x) + uTime * 4.0;
      float rays = pow(abs(cos(a * 2.0)), 10.0) * exp(-r * 3.0);
      float core = exp(-r * r * 7.5);
      vec3 col = mix(uHigh, vec3(1.0, 0.99, 0.92) * 1.8, sat(core * 0.85 + rays * 0.4));
      gl_FragColor = vec4(col * uIntensity, sat((core + rays * 0.7) * vAct * uEnv));
    }
  `},fo={vertex:`
    uniform float uTime, uHeadU;
    attribute vec4 aSeed;
    attribute vec3 aBase, aVel;
    varying vec2 vUv;
    varying float vHeat, vTint;
    ${Y}
    void main(){
      vUv = uv;
      vTint = aSeed.w;
      float birth = aSeed.x + aSeed.y * 0.08;
      float age = max(0.0, uHeadU - birth) * 2.2;
      float alive = step(birth, uHeadU);
      vec3 p = aBase + aVel * age + vec3(0.0, -4.4 * age * age, 0.0);
      vec3 vel = aVel + vec3(0.0, -8.8 * age, 0.0);
      if(p.y < 0.04){
        p.y = 0.04 + abs(0.04 - p.y) * 0.42;
        vel.y = abs(vel.y) * 0.48;
      }
      vHeat = alive * smoothstep(0.0, 0.06, age) * (1.0 - smoothstep(0.55, 1.35, age));
      float sz = (0.06 + 0.06 * aSeed.z) * alive;
      gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.55, sz * 3.8);
    }
  `,fragment:`
    uniform vec3 uMid, uHigh;
    uniform float uEnv, uIntensity;
    varying vec2 vUv;
    varying float vHeat, vTint;
    void main(){
      vec2 d = (vUv - 0.5) * 2.0;
      float m = exp(-dot(d, d) * 3.8);
      vec3 goldCol = mix(uMid, vec3(1.0, 0.96, 0.72) * 1.4, vHeat);
      vec3 iceCol = vec3(0.52, 0.88, 1.0) * 1.35;
      vec3 col = mix(goldCol, iceCol, step(0.62, vTint));
      gl_FragColor = vec4(col * uIntensity, sat(m * vHeat * uEnv));
    }
  `};function ho(e,o,a,t){let r=(a+1)*2,n=o.length*r*2,i=new Float32Array(n*3),f=new Float32Array(n*2),l=new Float32Array(n),u=new Float32Array(n),v=[],d=[0,0,0],p=[0,0,0],s=[0,0,1],m=[0,1,0],c=[0,1,0];function h(b,P,k,F,y,U,V){let w=b*3;i[w]=d[0]-F*V,i[w+1]=d[1]-y*V,i[w+2]=d[2]-U*V,i[w+3]=d[0]+F*V,i[w+4]=d[1]+y*V,i[w+5]=d[2]+U*V,f[2*b]=f[2*b+2]=P,f[2*b+3]=l[b+1]=1,u[b]=u[b+1]=k}for(let b=0;b<o.length;b++){let P=o[b],k=b/(o.length-1),F=b*r*2;for(let y=0;y<=a;y++){let U=y/a;P(U,d),P(Math.min(1,U+.015),p),s[0]=p[0]-d[0],s[1]=p[1]-d[1],s[2]=p[2]-d[2];let V=Math.hypot(s[0],s[1],s[2])||1;s[0]/=V,s[1]/=V,s[2]/=V;let w=s[1]*m[2]-s[2]*m[1],x=s[2]*m[0]-s[0]*m[2],S=s[0]*m[1]-s[1]*m[0],T=Math.hypot(w,x,S);T>1e-4?(w/=T,x/=T,S/=T):(w=1,x=0,S=0),c[0]=x*s[2]-S*s[1],c[1]=S*s[0]-w*s[2],c[2]=w*s[1]-x*s[0];let M=t*(.45+.85*Math.sin(U*Math.PI))*(1-.25*U),g=F+y*2;h(g,U,k,w,x,S,M),h(g+r,U,k,c[0],c[1],c[2],M)}v.push(...e.stripIndices(a,F),...e.stripIndices(a,F+r))}return e.buildGeometry({position:[i,3],uv:[f,2],aEdge:[l,1],aStrand:[u,1]},v)}q({...D("blk-homing-ribbons"),build(e,o){let a=N(e),t=e.T,r=Math.max(2,Math.min(14,Math.round((o.strandCount??6)*e.lodFactor))),n=Math.max(18,Math.round(56*e.lodFactor)),i=o.span??8.5,f=o.loopAmp??2.2,l=(o.width??.14)*.5,u=e.jumpRng(351),v=Array.from({length:r},(H,E)=>co(E,r,u,i,f)),d={...B(e),uHeadU:{value:0},uYaw:{value:(o.yaw??0)*K}};d.uIntensity.value=o.intensity??2;let p=new t.Group;p.rotation.y=(o.yaw??0)*K,a.add(p);let s=ho(e.geo,v,n,l),m=z(e,{uniforms:d,...vo});a.mesh("homing-ribbons",s,m,5,p);let c=e.geo.dynamicAttribute(r,4),h=e.geo.seededArray(r,4,e.jumpRng(353)),b=e.geo.instancedPlane({count:r,attributes:{aHead:c,aSeed:[h,4]}}),P=z(e,{uniforms:d,...mo});a.mesh("homing-heads",b,P,6,p);let k=Math.max(8,Math.round((o.sparkCount??96)*e.lodFactor)),F=e.jumpRng(359),y=new Float32Array(k*4),U=new Float32Array(k*3),V=new Float32Array(k*3),w=[0,0,0];for(let H=0;H<k;H++){let E=H%r,ee=.08+.84*F();v[E](ee,w),U[H*3]=w[0],U[H*3+1]=w[1],U[H*3+2]=w[2],V[H*3]=(F()-.5)*2.4,V[H*3+1]=.8+F()*2.2,V[H*3+2]=(F()-.5)*2.4,y[H*4]=ee,y[H*4+1]=E/Math.max(1,r-1),y[H*4+2]=.4+.6*F(),y[H*4+3]=F()}let x=e.geo.instancedPlane({count:k,attributes:{aSeed:[y,4],aBase:[U,3],aVel:[V,3]}}),S=z(e,{uniforms:d,...fo});a.mesh("homing-sparks",x,S,6,p);let T=re(e,"#"+new t.Color(e.palette[2]).getHexString(),12),M=[0,0,0],g=new t.Vector3,C=new t.Vector3,L=new t.Vector3,_=new t.Vector3,$=new t.Vector3,X=[0,0,0],A=new t.Vector3(0,0,1),I=new t.Vector3,Q=new t.Vector3,J=Float64Array.from(v,(H,E)=>E/(r-1)*.08),ae;function oe(H,E){if(!E&&H===ae)return;E&&p.updateWorldMatrix(!0,!1);let ee=c.array,G=R(.02,.12,H)*(1-R(.84,1,H)),Z=0,ie=0,le=0;for(let ne=0;ne<r;ne++){let ve=J[ne],de=R(ve,.88+ve*.5,H);v[ne](de,M),ee[ne*4]=M[0],ee[ne*4+1]=M[1],ee[ne*4+2]=M[2],ee[ne*4+3]=G,E&&G>0&&(v[ne](Math.max(0,de-.085),X),_.fromArray(X).applyMatrix4(p.matrixWorld),$.fromArray(M).applyMatrix4(p.matrixWorld),E.trail(_,$,.49,.8*G)),Z+=M[0],ie+=M[1],le+=M[2]}H!==ae&&(c.needsUpdate=!0),ae=H,Q.set(Z/r,ie/r,le/r)}return{update(H,E={}){let ee=j(e,o.from,E.tScene??H),G=j(e,o.to,E.tScene??H);ee&&G&&(e.group.worldToLocal(C.fromArray(ee)),e.group.worldToLocal(L.fromArray(G)).sub(C),p.scale.z=L.length()/i,p.quaternion.setFromUnitVectors(A,L.normalize()),I.set(0,1.35,-.45*i).multiply(p.scale).applyQuaternion(p.quaternion),p.position.copy(C).sub(I));let Z=O(H,e,o,"once");d.uTime.value=Z.t,d.uPhase.value=Z.p,d.uEnv.value=Z.env;let ie=R(0,.88,Z.p);d.uHeadU.value=ie,oe(Z.p,E.mist),Z.env>.02&&(g.copy(Q).multiply(p.scale).applyQuaternion(p.quaternion).add(p.position),T(g,6*Z.env))},dispose:()=>a.dispose()}}});var Me=`
  uniform float uTime,uEnv,uReach,uWidth,uPressure,uCut,uSeed;
  uniform vec3 uWake,uRise;
  vec3 spine(float u){
    float fold=u*3.141593;
    vec3 travel=uWake*(4.*u*(1.-u));
    vec2 eddy=vec2(sin(5.2*u-uTime*4.1+uSeed),cos(7.7*u-uTime*5.2+uSeed));
    return vec3(eddy*(.22*uWidth*sin(fold)),u*uReach)+travel+
      uRise*(.17*uWidth*sin(fold));
  }
  float breadth(float u){
    float inlet=.095+.33*smoothstep(.0,.32,u);
    float billow=.48*smoothstep(.18,.85,u);
    return uWidth*(inlet+billow+uPressure*.39*smoothstep(.57,.98,u));
  }`,po=`
      vec3 p=q*uHalf+vec3(0.,0.,.5*uReach);
      float u=sat(p.z/uReach);
      vec3 rel=p-spine(u);
      float rad=breadth(u);
      float axial=abs(rel.z)/(p.z<0.?.52:.83);
      float d=length(vec3(rel.xy,axial))/rad;
      if(d>2.12||u<uCut-.17)continue;
      float time=uTime;
      vec3 w=vec3(rel.xy,p.z)*vec3(2.05,2.05,.96);
      w.z-=time*5.45;
      w+=uSeed;
      vec3 n=flow(w*.56+vec3(time*.21,0.,0.));
      vec3 m=flow(w*1.45+n*3.18+vec3(.0,time*.53,.0));
      vec3 f=flow(w*3.42+3.1*m+2.1*n);
      float turb=dot(n,vec3(.85,.76,.61))+dot(m,vec3(.57,.48,.41))+.4*f.r;
      float curl=length(rel.xy/rad+.88*n.xy+.38*m.yz);
      float ridge=length(vec2(curl,axial/rad));
      float ripple=.09*sin(p.z*4.3-9.2*time+5.*m.g);
      float fill=.94-ridge+.78*turb+ripple;
      float hot=fill+.12*(1.-u)+.29*f.b+.045*uPressure;
      float gate=smoothstep(uCut-.16,uCut+.06,u);
      float flame=smoothstep(-.035,.10,fill)*gate;
      float soot=smoothstep(-.36,-.10,fill+.45*n.g)*smoothstep(.16,.64,u)*gate;
      float density=flame*8.+soot*(2.15-1.97*uPressure);
      if(density<.003)continue;`,go=`
      vec3 coal=mix(uShadow*.19,uMid*.25,smoothstep(-.08,.12,hot)) + uPressure*uMid*.31;
      vec3 ember=mix(uMid*.66,uMid*1.76+uHigh*.07,smoothstep(.14,.28,hot));
      vec3 fire=mix(ember,uHigh*1.77+vec3(.34,.09,.015),smoothstep(.42,.59,hot));
      float white=smoothstep(.78,1.17,hot)*(1.-u*.8);
      vec3 rgb=mix(coal,fire,smoothstep(.015,.14,hot)) + white*vec3(1.3,1.06,.43);
      float contact=length(p-uCoolant.xyz)/max(.01,uCoolant.w);
      float quenched=uPressure*(uCoolant.w>0.?1.-smoothstep(.55,1.52,contact+.38*n.r):smoothstep(.74,1.,u));
      float vapor=quenched*smoothstep(-.22,.13,fill+.54*n.b+.35*m.r)*smoothstep(.39,.91,u);
      rgb=mix(rgb,vec3(1.08,.96,.85)+n.g*.34,vapor);
      density*=1.-.89*quenched*smoothstep(.3,.86,1.-contact);
      density*=1.-.76*uPressure*smoothstep(.65,.97,u);
      density*=1.-.93*uPressure*(1.-smoothstep(-.22,.09,fill));
      float a=1.-exp(-density*ds);
      if(sum.a<.08)first=q;
      sum+=(1.-sum.a)*vec4(rgb*a,a);
      if(sum.a>.984)break;`,yo=e=>`
  varying vec3 vEye,vExit;
  uniform mat4 modelViewMatrix,projectionMatrix;
  uniform vec3 uHalf,uMid,uHigh,uShadow;
  uniform vec4 uCoolant;
  uniform float uIntensity;
  uniform highp sampler3D uEddies;
  ${Me}
  vec3 flow(vec3 p){
    return texture(uEddies,p/32.).xyz-.5;
  }
  void main(){
    vec3 ray=normalize(vExit-vEye);
    vec3 inv=1./(ray+vec3(0.000001));
    vec3 nearT=min((-1.-vEye)*inv,(1.-vEye)*inv);
    float start=max(0.,max(nearT.x,max(nearT.y,nearT.z)));
    float span=max(.00001,length(vExit-vEye)-start);
    vec3 delta=ray*span/float(${e});
    float ds=length(delta*uHalf)/max(.04,uWidth);
    float jitter=fract(52.982*.999*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec3 q=vEye+ray*start+delta*(.35+.3*jitter);
    vec4 sum=vec4(0.);
    vec3 first=q;
    for(int i=0;i<${e};i++,q+=delta){`+po+go+`
    }
    if(sum.a<.009)discard;
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(first,1.);
    gl_FragDepth=.5+.5*clip.z/clip.w;
    gl_FragColor=vec4(sum.rgb/max(.001,sum.a)*uIntensity,sum.a*uEnv);
  }`,wo=[56,40,28,18].map(yo),Le=e=>wo[e];function Mo(e,o,a,t,r){let n=e.geo.seededArray(r,4,e.jumpRng(618)),i=e.geo.instancedPlane({count:r,attributes:{aSeed:[n,4]}}),f=z(e,{uniforms:t,vertex:`
      attribute vec4 aSeed;
      varying vec2 vUv;
      varying float vHeat;
      ${Me}
      ${Y}
      void main(){
        float life=fract(uTime*(.59+.67*aSeed.y)+aSeed.x);
        float u=min(1.,life*(.83+.5*aSeed.y));
        float angle=aSeed.z*TAU+life*1.8;
        vec3 dir=vec3(cos(angle),sin(angle),0.);
        float fly=life*life;
        vec3 p=spine(u)+dir*breadth(u)*(.54+aSeed.w+.65*fly)+uRise*fly*uWidth*.72;
        vec3 vel=vec3(0.,0.,1.)+dir*(.2+.65*fly)+uRise*.5*fly;
        vHeat=sin(life*3.141593)*smoothstep(uCut-.1,uCut+.1,u);
        vUv=uv;
        float w=uWidth*(.002+.012*aSeed.w);
        gl_Position=projectionMatrix*streakMV(p,vel,position.xy,w,w*(2.+6.*aSeed.y));
      }`,fragment:`
      varying vec2 vUv;
      varying float vHeat;
      uniform float uEnv;
      uniform vec3 uHigh,uMid;
      void main(){
        float mask=1.-smoothstep(.14,1.,length((vUv-.5)*2.));
        gl_FragColor=vec4(mix(uMid,uHigh,vHeat)*3.,mask*uEnv*vHeat);
      }`});o.mesh("furnace-embers",i,f,9,a)}var So=Array.from({length:28},(e,o)=>{let a=(o+1)/28,t=R(.64,1,a);return{u:a,radial:.98-.48*a+.23*t,height:Math.pow(a,.85)-.12*t,size:.34+.42*Math.sin(Math.PI*a)}});function bo(e,o,{holder:a,inv:t,tmp:r}){let n=new e.T.Matrix4,i,f,l=u=>u.as===f;return function({schedule:v,tDisplay:d,tScene:p},s,m,c){if(c.set(0,0,0,0),i!==o.quenchSource){i=o.quenchSource;let g=i.indexOf(".");f=g===-1?i:i.slice(0,g)}let h=v?.actors.find(l),b=h?.doc?.render?.params;if(!b||h.muted||!Number.isFinite(b.coilHeight)||!Number.isFinite(d))return 0;let[P,k]=h.at,F=(d/v.duration-P)/Math.max(1e-6,k-P)*h.speed;if(F<=0||F>=1)return 0;let y=j(e,h.anchor,p,h.position);if(!y)return 0;let{radius:U=2.4,coilHeight:V,turns:w=2.2,yaw:x=0}=b,S=R(0,.56,F)*1.12,T=F*(h.doc.duration??2.5);e.group.updateWorldMatrix(!0,!1),n.copy(e.group.matrixWorld).invert();let M=0;for(let g of So){let C=g.u,L=R(-.02,.16,S-C);if(L<=0)break;let _=C*w*Math.PI*2+Math.sin(7*C-T*2)*.18-x*K,$=U*g.radial*h.scale,X=(.11+V*g.height)*h.scale,A=U*h.scale*g.size*L;r.set(y[0]+$*Math.cos(_),y[1]+X,y[2]+$*Math.sin(_)),r.applyMatrix4(n).sub(a.position).applyQuaternion(t);let I=te(r.z,0,s),Q=Math.hypot(r.x,r.y,r.z-I)-A-m*(.1+.77*I/s),J=L*R(-.05,1.1,-Q);c.x+=r.x*J,c.y+=r.y*J,c.z+=r.z*J,c.w+=A*J,M+=J}return M>0&&c.multiplyScalar(1/M),R(0,3.8,M)*(1-R(.85,1,F))}}function Ae(e,o){let{T:a}=e,t=N(e),r=t.add(new a.Group),n=Ve(e),i={...B(e),uReach:{value:1},uWidth:{value:1},uCut:{value:0},uWake:{value:new a.Vector3},uRise:{value:new a.Vector3},uPressure:{value:0},uEddies:{value:n},uHalf:{value:new a.Vector3},uCoolant:{value:new a.Vector4}};i.uIntensity.value=o.intensity;let f=z(e,{uniforms:i,side:a.BackSide,blending:a.NormalBlending,vertex:Re,fragment:Le(e.lod)}),l=t.mesh("furnace-breath",new a.BoxGeometry(2,2,2),f,6,r);Mo(e,t,r,i,Math.max(20,Math.round(220*e.lodFactor)));let u=new a.Vector3(0,0,1),v=new a.Vector3,d=new a.Vector3,p=o.yaw*K,s=o.pitch*K,m=new a.Vector3(Math.sin(p)*Math.cos(s),Math.sin(s),Math.cos(p)*Math.cos(s)),c=new a.Quaternion,h=new a.Vector3,b=bo(e,o,{holder:r,inv:c,tmp:h});return{update(P,k={}){let F=O(P,e,o),y=F.p,U=k.tScene??P,V=j(e,o.from,U),w=j(e,o.to,U);V?e.group.worldToLocal(r.position.fromArray(V)):r.position.set(0,1.6,0).addScaledVector(m,-o.plumeReach*.38),w?e.group.worldToLocal(d.fromArray(w)):d.copy(r.position).addScaledVector(m,o.plumeReach),v.subVectors(d,r.position);let x=v.length();x>.001?v.normalize():v.copy(m),r.quaternion.setFromUnitVectors(u,v),c.copy(r.quaternion).invert();let S=R(.06,.52,y),T=Math.max(.08,x*(.012+.988*S)),M=o.radius*(.04+.96*R(.02,.4,y))*(1+.055*Math.sin(P*12)+.047*Math.sin(P*19.1))*Math.min(1,.54+T*.073),g=o.quenchSource?b(k,T,M,i.uCoolant.value):o.quenchAt<1?R(o.quenchAt,o.quenchAt+.13,y):0,C=T*(1-.22*g),L=i.uWake.value,_=V&&j(e,o.from,Math.max(0,U-.34));_?(e.group.worldToLocal(L.fromArray(_)).sub(r.position).applyQuaternion(c),L.z=0,L.clampLength(0,Math.min(M*.85,C*.38))):L.set(0,0,0),i.uRise.value.set(0,1,0).applyQuaternion(c),i.uReach.value=C,i.uWidth.value=M*(1-.31*g),i.uPressure.value=g,i.uTime.value=P,i.uCut.value=-.1+1.24*R(.835,1,y),i.uEnv.value=F.env,l.scale.set(3.2*M,3.2*M,C*.5+2.2*M),l.position.z=C*.5,i.uHalf.value.copy(l.scale),F.env>.001&&(h.copy(r.position).addScaledVector(v,C*.63),e.group.localToWorld(h),e.emitLight({position:h.toArray(),color:e.palette[1],intensity:F.env*M*16,distance:11+M*2}))},dispose:()=>t.dispose()}}var xo={vertex:`
    uniform float uTime, uPhase, uReach, uRadius;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    void main(){
      vUv = uv;
      float z = position.z;
      float surge = smoothstep(0.0, 0.24, uPhase) * (1.0 - smoothstep(0.84, 1.0, uPhase));
      float rScale = uRadius * 0.42 * (0.6 + 0.65 * z) * (1.0 + 0.14 * sin(z * 16.0 - uTime * 15.0)) * surge;
      vec3 p = vec3(position.x * rScale, position.y * rScale, z * uReach * smoothstep(0.0, 0.22, uPhase));
      vNorm = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uEnv, uIntensity, uSeed;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    void main(){
      float ndv = abs(dot(normalize(vNorm), normalize(vView)));
      float z = vUv.y;
      float n = fbm(vec2(vUv.x * 5.0, z * 7.0 - uTime * 9.5) + uSeed);
      float core = pow(sat(ndv), 0.7) * (1.0 - z * 0.45);
      float fade = 1.0 - smoothstep(0.90, 1.0, z);
      vec3 furnace = mix(uMid, vec3(1.0, 0.82, 0.42), sat(core * 0.68 + n * 0.18));
      gl_FragColor = vec4(furnace * uIntensity, sat((core * 0.62 + n * 0.22) * fade * uEnv));
    }
  `},Po=e=>({vertex:`
    uniform float uTime, uPhase, uReach, uRadius, uSeed;
    uniform vec4 uShell;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    void main(){
      vUv = uv;
      float z = position.z;
      float grow = smoothstep(0.0, 0.26, uPhase);
      float twist = z * uShell.x - uTime * uShell.y + uShell.z;
      float c = cos(twist), s = sin(twist);
      float fringe = fbm(vec2(uv.x * 10.,z * 6. - uTime * 4.));
      float ripple = 0.7 + 0.68*fringe + 0.24 * sin(uv.x * 18.8495 + z * 8.0 - uTime * 11.0);
      // Apply the sheet scale last, as in the folded literal program.
      float r = uRadius * ripple * grow * uShell.w;
      vec2 xy = vec2(position.x * c - position.y * s, position.x * s + position.y * c) * r;
      vec3 p = vec3(xy.x, xy.y, z * uReach * grow);
      vNorm = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uEnv, uIntensity, uLook, uSeed;
    uniform float uFlowOffset, uShellWeight;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    ${W}
    void main(){
      float z = vUv.y;
      float fres = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
      vec2 stream = vec2(vUv.x*6.0 + uTime*1.6, z*6.5-uTime*8.5) + uSeed + ${e};
      float flow = fbm(stream);
      float n = fbm(stream*vec2(2.1,1.3)+vec2(flow*1.9,-flow*1.8))*.52+flow*.48;
      float tongue = smoothstep(0.48,0.75,n + (1.-z)*.19 + fres*.23);
      float fade = smoothstep(0.0, 0.08, z) * (1.0 - smoothstep(0.80, 1.0, z));
      float heat = sat((1.-z*.76)*.47 + n*.56 + .09*sin(28.*z-16.*uTime+n*8.));
      vec3 col = rampPalette(heat,uShadow,uMid,uHigh);
      col += uHigh * smoothstep(.66,.82,n)*1.5;
      gl_FragColor = vec4(col * uIntensity, sat(tongue * fade * uEnv * uShellWeight));
    }
  `}),zo={vertex:`
    uniform float uTime, uPhase, uReach, uRadius;
    attribute vec4 aSeed;
    varying vec2 vUv;
    varying float vLife;
    varying vec4 vSeed;
    ${Y}
    void main(){
      vUv = uv;
      vSeed = aSeed;
      float stagger = aSeed.x * 0.32;
      float life = sat((uPhase - stagger) / max(0.2, 1.0 - stagger));
      vLife = life;
      float z = (0.65 + 0.36 * aSeed.y) * uReach * smoothstep(0.0, 0.26, uPhase);
      float ang = aSeed.z * 6.2831853 + life * 1.4;
      float r = uRadius * (0.45 + 0.65 * aSeed.w) * (0.35 + 0.85 * life);
      vec3 p = vec3(cos(ang) * r, sin(ang) * r, z);
      float sz = uRadius * (0.42 + 0.46 * aSeed.w) * (0.42 + 0.9 * life);
      gl_Position = projectionMatrix * billboardMV(p, position.xy * sz);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uEnv, uIntensity, uSeed;
    varying vec2 vUv;
    varying float vLife;
    varying vec4 vSeed;
    void main(){
      vec2 d = (vUv - 0.5) * 2.0;
      float r = length(d);
      if(r > 1.0) discard;
      float n = fbm(vUv * 4.5 + vSeed.xy * 9.0 + uSeed);
      float puff = 1.-smoothstep(0.2, 0.95, r + (n - 0.5) * 0.38);
      float rim = pow(sat(r), 1.7) * (1.0 - vLife * 0.5);
      vec3 soot = vec3(0.06, 0.055, 0.065) + vec3(0.14) * n;
      vec3 col = mix(soot, uMid * 0.76, rim * 0.28) + uHigh * pow(sat(1.0 - r), 2.5) * 0.2 * (1.0 - vLife);
      float alpha = puff * 0.76 * smoothstep(0.0, 0.14, vLife) * (1.0 - smoothstep(0.68, 1.0, vLife)) * uEnv;
      gl_FragColor = vec4(col, sat(alpha));
    }
  `};q({...D("blk-inferno-plume"),build(e,o){if(o.breath)return Ae(e,o);let a=N(e),t=e.T,r=o.plumeReach??6.5,n=o.radius??2.2,i=Math.max(3,Math.min(12,Math.round((o.flameSheets??7)*e.lodFactor))),f=Math.max(12,Math.round(28*e.lodFactor)),l=Math.max(8,Math.round(16*e.lodFactor)),u={...B(e),uReach:{value:r},uRadius:{value:n}};u.uIntensity.value=o.intensity??2.1;let v=new t.Group,d=(o.yaw??0)*K,p=(o.pitch??-28)*K,s=new t.Vector3(Math.sin(d)*Math.cos(p),Math.sin(p),Math.cos(d)*Math.cos(p)).normalize();v.position.set(0,1.6,0).addScaledVector(s,-r*.25),v.quaternion.setFromUnitVectors(new t.Vector3(0,0,1),s),a.add(v);let m=new t.CylinderGeometry(.82,.095,1,f,l,!0).rotateX(Math.PI*.5).translate(0,0,.5),c=z(e,{uniforms:u,...xo});a.mesh("inferno-furnace-core",m,c,5,v);let h=new t.CylinderGeometry(1,.22,1,f,l,!0).rotateX(Math.PI*.5).translate(0,0,.5),b={value:+(2.4/i).toFixed(4)};for(let g=0;g<i;g++){let L=.48+g/Math.max(1,i-1)*.62,_=g%2===0?1:-1,$=new t.Vector4(3.8*_,5.4*_,+(g*1.1).toFixed(2),+L.toFixed(3)),X=+(g*2.3).toFixed(1),A=X!==0&&Number.isInteger(X)?X.toFixed(1):"uFlowOffset",I=z(e,{uniforms:u,side:t.FrontSide,...Po(A)});me(I,{uShell:{value:$},uFlowOffset:{value:X},uShellWeight:b}),a.mesh("inferno-shell-"+g,h,I,4+g,v)}let P=Math.max(6,Math.round((o.smokePuffs??28)*e.lodFactor)),k=e.geo.seededArray(P,4,e.jumpRng(367)),F=e.geo.instancedPlane({count:P,attributes:{aSeed:[k,4]}}),y=z(e,{uniforms:u,blending:t.NormalBlending,...zo});a.mesh("inferno-smoke-puffs",F,y,4+i,v);let U=re(e,"#"+new t.Color(e.palette[1]).getHexString(),13,.5),V=new t.Vector3,w=new t.Vector3(0,0,1),x=o.quenchAt<1?ye(e,a,v,{left:u.uMid,right:{value:new t.Color(o.quenchColor)},steam:!0}):null,S=v.position.clone(),T=s.clone(),M=new t.Vector3;return{update(g,C={}){let L=O(g,e,o,"once");u.uTime.value=L.t,u.uPhase.value=L.p,u.uEnv.value=L.env;let _=j(e,o.from,C.tScene??g),$=j(e,o.to,C.tScene??g);if(_?e.group.worldToLocal(v.position.fromArray(_)):v.position.copy(S),$?(e.group.worldToLocal(M.fromArray($)),s.subVectors(M,v.position),u.uReach.value=s.length(),s.normalize()):(u.uReach.value=r,s.copy(T)),v.quaternion.setFromUnitVectors(w,s),x){let X=te((L.p-o.quenchAt)/(1-o.quenchAt),0,1),A=R(.04,.79,X);u.uReach.value*=1-.14*A;let I=x(L.t,X,n*(.44+.36*A),L.env);I.position.z=u.uReach.value-.3*n}L.env>.02&&(V.copy(v.position).addScaledVector(s,u.uReach.value*.48*R(0,.26,L.p)),U(V,6.8*L.env))},dispose:()=>a.dispose()}}});var Ie=`
  uniform float uTime,uPhase,uRadius,uCoilH,uTurns;
  vec3 waterAt(float u,float a,float launch){
    float front=smoothstep(.0,.56,uPhase)*1.12;
    float curl=smoothstep(.64,1.,u);
    float theta=u*uTurns+sin(7.*u-uTime*2.)*.18;
    float signWave=sin(a),side=cos(a);
    vec3 outwards=vec3(cos(theta),0.,sin(theta));
    float flow=u*37.-uTime*7.;
    float chop=sin(flow+1.3*sin(13.*u-uTime*2.7))*.58+
      .3*sin(2.4*flow+a*3.)+.12*sin(5.6*flow-2.*a);
    float wave=.9+.2*sin(12.*u-uTime*3.4)+.19*chop;
    float taper=.5+.5*sin(u*3.14159);
    float r=uRadius*(.98-.48*u+.23*curl+.047*chop);
    float strength=smoothstep(-.02,.16,front-u)*taper;
    float breadth=uRadius*strength*wave;
    r+=breadth*(.19*side+.16*signWave+.16*pow(max(signWave,0.),4.));
    float y=.11+uCoilH*(pow(max(0.,u),.85)-.12*curl);
    y+=breadth*(.4*signWave+.09*chop+.06*sin(3.*a+flow));
    vec3 p=outwards*r;
    p.y=max(.055,y)+launch;
    return p;
  }
`;function He(e,o,a,t,r,n){let i=e.T;t.uTurns={value:n*Math.PI*2};let f=Math.max(9,Math.ceil(18*e.lodFactor)),l=new i.PlaneGeometry(1,1,r*2,f),u=z(e,{uniforms:t,blending:i.NormalBlending,vertex:Ie+`
      varying vec3 vPoint;
      varying vec2 vUV;
      void main(){
        vUV=uv;
        vec3 p=waterAt(uv.x,uv.y*6.283185,0.);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vPoint=mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform float uTime,uPhase,uIntensity,uEnv,uSeed;
      uniform vec3 uShadow,uMid,uHigh;
      varying vec3 vPoint;
      varying vec2 vUV;
      void main(){
        float u=vUV.x,a=vUV.y*6.283185;
        float head=smoothstep(0.,.56,uPhase)*1.12;
        float mask=smoothstep(0.,.052,head-u)*smoothstep(-.08,.09,u-.8*smoothstep(.58,1.,uPhase));
        vec3 n=normalize(cross(dFdx(vPoint),dFdy(vPoint)));
        vec3 v=normalize(-vPoint);
        float crest=sin(a);
        vec2 st=vec2(23.*u-3.1*uTime,3.*cos(a)+.77*sin(19.*u-uTime));
        float folds=fbm(st+uSeed);
        float grain=fbm(st*vec2(3.4,6.1)+folds*3.+vec2(0.,uTime));
        float veins=pow(sat(1.-7.*abs(folds-grain)),2.);
        float foam=smoothstep(.79,1.05,crest+.72*(grain-.52)+.24*sin(55.*u-uTime*6.));
        float fres=pow(1.-sat(abs(dot(n,v))),2.1);
        vec3 normal=normalize(n+.17*vec3(grain-.5,folds-.5,veins));
        float glint=pow(sat(dot(normal,normalize(v+vec3(-.25,.78,.47)))),21.);
        float thin=sat(.26+crest*.17+.16*folds+.34*veins+.3*fres);
        vec3 body=mix(uShadow*.84,uMid,thin*thin);
        vec3 tint=mix(body,uHigh,sat(.77*foam+.49*fres+.16*veins));
        vec3 spec=uHigh*(glint*2.5+veins*foam*.83+fres*.43);
        gl_FragColor=vec4((tint+spec)*uIntensity,sat((.6+fres*.29+.28*foam)*mask*uEnv));
      }`});o.mesh("water-serpent-coil",l,u,5,a);let v=Math.max(100,Math.round(940*e.lodFactor)),d=e.geo.instancedPlane({count:v,attributes:{aSeed:[e.geo.seededArray(v,4,e.jumpRng(381)),4]}}),p=z(e,{uniforms:t,vertex:Ie+Y+`
      attribute vec4 aSeed;
      varying vec2 vUV;
      varying float vLight;
      void main(){
        vUV=uv;
        float t=fract(aSeed.y+uTime*(.8+1.25*aSeed.w));
        float u=fract(aSeed.x+uTime*.15);
        float a=1.57+(aSeed.z-.5)*1.8;
        vec3 p=waterAt(u,a,0.);
        vec3 flow=normalize(waterAt(u+.002,a,0.)-p);
        vec3 outward=normalize(vec3(p.x,.01,p.z));
        p+=uRadius*(outward*t*.34*aSeed.y+flow*t*.21);
        p.y+=uRadius*t*(.96*aSeed.w-1.09*t);
        vLight=sin(t*3.14159)*smoothstep(0.,.11,smoothstep(.0,.56,uPhase)*1.12-u);
        float size=uRadius*(.0028+.009*aSeed.z);
        gl_Position=projectionMatrix*streakMV(p,flow+vec3(0.,1.-t*3.,0.),position.xy,size,size*(1.9+2.*aSeed.w));
      }`,fragment:`
      uniform float uEnv,uIntensity;
      uniform vec3 uHigh;
      varying vec2 vUV;
      varying float vLight;
      void main(){
        vec2 q=vUV*2.-1.;
        float drop=1.-smoothstep(.15,.95,dot(q,q));
        gl_FragColor=vec4(uHigh*2.1*uIntensity,drop*vLight*uEnv);
      }`});o.mesh("water-serpent-whitecaps",d,p,7,a)}var ko=Math.PI*2,To={vertex:`
    uniform float uPhase, uRadius;
    varying vec2 vUv;
    void main(){
      vUv = uv;
      float r = uRadius * (0.45 + 0.85 * smoothstep(0.0, 0.38, uPhase));
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * r, 0.04, position.z * r, 1.0);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uEnv, uIntensity, uLook, uSeed;
    varying vec2 vUv;
    ${W}
    void main(){
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      if(r > 1.0) discard;
      float a = atan(p.y, p.x);
      float c1 = fbm(p * 4.0 + vec2(uTime * 1.4, -uTime * 1.1) + uSeed);
      float c2 = fbm(p * 4.5 - vec2(uTime * 1.2, uTime * 1.5));
      float caustic = pow(sat(1.0 - abs(c1 - c2) * 3.8), 2.4);
      float waveRing = exp(-pow((r - 0.82) * 10.0, 2.0)) + exp(-pow((r - 0.56) * 12.0, 2.0)) * 0.65;
      float foam = smoothstep(0.35, 0.9, waveRing + caustic * 0.5 + 0.15 * sin(a * 10.0 - uTime * 5.0));
      vec3 col = rampPalette(sat(caustic * 0.6 + foam * 0.55), uShadow, uMid, uHigh);
      gl_FragColor = vec4(col * uIntensity, sat((waveRing * 0.8 + caustic * 0.45) * (1.0 - smoothstep(0.86, 1.0, r)) * uEnv));
    }
  `},Ro=e=>({vertex:`
    uniform float uTime, uPhase, uRadius, uCoilH;
    attribute vec4 aSeed;
    varying vec2 vUv;
    varying float vFade;
    ${Y}
    void main(){
      vUv = uv;
      float u = fract(aSeed.x + uTime * (0.45 + 0.35 * aSeed.y));
      float a = u * ${(e*ko).toFixed(4)} + (aSeed.z - 0.5) * 1.1;
      float r = uRadius * (0.95 - 0.45 * u) * (0.85 + 0.35 * aSeed.w);
      float y = 0.12 + pow(u, 0.85) * uCoilH + (aSeed.w - 0.5) * 0.45;
      vec3 p = vec3(cos(a) * r, y, sin(a) * r);
      vec3 vel = vec3(-sin(a) * r, uCoilH * 0.5, cos(a) * r);
      vFade = sin(u * 3.14159265) * smoothstep(0.02, 0.18, uPhase);
      float sz = 0.055 + 0.06 * aSeed.y;
      gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.65, sz * 2.6);
    }
  `,fragment:`
    uniform vec3 uMid, uHigh;
    uniform float uEnv, uIntensity;
    varying vec2 vUv;
    varying float vFade;
    void main(){
      vec2 d = (vUv - 0.5) * 2.0;
      float m = exp(-dot(d, d) * 3.8);
      vec3 col = mix(uMid, vec3(0.95, 0.99, 1.0) * 1.3, m * 0.7);
      gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
    }
  `});q({...D("blk-water-serpent"),build(e,o){let a=N(e),t=e.T,r=o.radius??2.4,n=o.coilHeight??3.2,i=o.turns??2.2,f=Math.max(24,Math.round(88*e.lodFactor)),l={...B(e),uRadius:{value:r},uCoilH:{value:n}};l.uIntensity.value=o.intensity??1.75;let u=new t.Group;u.rotation.y=(o.yaw??0)*K,a.add(u);let v=new t.PlaneGeometry(2,2).rotateX(-Math.PI*.5),d=z(e,{uniforms:l,...To});a.mesh("water-serpent-ring",v,d,3,u),He(e,a,u,l,f,i);let p=Math.max(8,Math.round((o.dropletCount??84)*e.lodFactor)),s=e.geo.seededArray(p,4,e.jumpRng(373)),m=e.geo.instancedPlane({count:p,attributes:{aSeed:[s,4]}}),c=z(e,{uniforms:l,...Ro(i)});a.mesh("water-serpent-droplets",m,c,6,u);let h=re(e,"#"+new t.Color(e.palette[1]).getHexString(),11),b=new t.Vector3;return{update(P){let k=O(P,e,o,"once");l.uTime.value=k.t,l.uPhase.value=k.p,l.uEnv.value=k.env,k.env>.02&&(b.set(0,n*.55,0),h(b,5.2*k.env))},dispose:()=>a.dispose()}}});var Vo=(e,o,a)=>({vertex:`
    uniform float uTime, uPhase, uVRad, uVDepth;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    void main(){
      vUv = uv;
      float rise = smoothstep(0.0, 0.24, uPhase);
      float spin = uTime * ${(5.2*e).toFixed(2)} + uv.y * ${(5.5*e).toFixed(2)};
      float c = cos(spin), s = sin(spin);
      float rib = 1.0 + 0.14 * sin(uv.x * 37.699 + uv.y * 8.0 - uTime * 9.0);
      float r = uVRad * rib * (0.75 + 0.25 * rise);
      vec2 xz = vec2(position.x * c - position.z * s, position.x * s + position.z * c) * r;
      vec3 p = vec3(${o.toFixed(3)} + xz.x, position.y * uVDepth * rise, xz.y);
      vNorm = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,fragment:`
    uniform vec3 uLeftColor, uRightColor, uHigh;
    uniform float uTime, uEnv, uIntensity, uSeed;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    void main(){
      float fres = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
      float spiral = smoothstep(0.25, 0.92, sin(vUv.x * 25.1327 + vUv.y * 12.0 * ${e.toFixed(1)} - uTime * 11.0) * 0.5 + 0.5);
      float n = fbm(vec2(vUv.x * 6.0, vUv.y * 5.0 - uTime * 4.5) + uSeed);
      float vFade = smoothstep(0.0, 0.14, vUv.y) * (1.0 - smoothstep(0.76, 1.0, vUv.y));
      vec3 base = ${a};
      vec3 col = mix(base, vec3(0.95, 0.99, 1.0) * 1.45, sat(spiral * 0.6 + fres * 0.45));
      gl_FragColor = vec4(col * uIntensity, sat((spiral * 0.72 + n * 0.35 + fres * 0.4) * vFade * uEnv));
    }
  `}),Fo=(e,o,a)=>({vertex:`
    uniform float uTime, uPhase, uVRad, uVDepth;
    varying vec2 vUv;
    void main(){
      vUv = uv;
      float rise = smoothstep(0.0, 0.2, uPhase);
      float spin = uTime * ${(8.4*e).toFixed(2)} + uv.y * ${(7.5*e).toFixed(2)};
      float c = cos(spin), s = sin(spin);
      float r = uVRad * (0.85 + 0.15 * sin(uv.y * 14.0 - uTime * 14.0));
      vec2 xz = vec2(position.x * c - position.z * s, position.x * s + position.z * c) * r;
      vec3 p = vec3(${o.toFixed(3)} + xz.x, position.y * uVDepth * 0.95 * rise, xz.y);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }
  `,fragment:`
    uniform vec3 uLeftColor, uRightColor;
    uniform float uTime, uEnv, uIntensity;
    varying vec2 vUv;
    void main(){
      float streak = pow(0.5 + 0.5 * sin(vUv.x * 18.8495 + vUv.y * 16.0 - uTime * 15.0), 2.5);
      float vFade = smoothstep(0.0, 0.15, vUv.y) * (1.0 - smoothstep(0.72, 1.0, vUv.y));
      vec3 col = mix(${a}, vec3(1.0, 0.99, 1.0) * 1.5, streak * 0.72);
      gl_FragColor = vec4(col * uIntensity, sat(streak * 0.78 * vFade * uEnv));
    }
  `}),Uo=(e,o,a)=>({vertex:`
    uniform float uPhase, uVRad;
    varying vec2 vUv;
    void main(){
      vUv = uv;
      float r = uVRad * (0.65 + 0.55 * smoothstep(0.0, 0.3, uPhase));
      gl_Position = projectionMatrix * modelViewMatrix * vec4(${o.toFixed(3)} + position.x * r, 0.04, position.z * r, 1.0);
    }
  `,fragment:`
    uniform vec3 uLeftColor, uRightColor;
    uniform float uTime, uEnv, uIntensity;
    varying vec2 vUv;
    void main(){
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      if(r > 1.0) discard;
      float a = atan(p.y, p.x) + r * 6.0 * ${e.toFixed(1)} - uTime * 6.0 * ${e.toFixed(1)};
      float ring = exp(-pow((r - 0.65) * 8.0, 2.0)) * (0.6 + 0.4 * sin(a * 4.0));
      vec3 col = mix(${a}, vec3(1.0), ring * 0.45);
      gl_FragColor = vec4(col * uIntensity, sat(ring * uEnv));
    }
  `}),Co={vertex:`
    uniform float uTime, uPhase, uSep, uVRad, uVDepth;
    attribute vec4 aSeed;
    varying vec2 vUv;
    varying float vFade, vSide;
    ${Y}
    void main(){
      vUv = uv;
      vSide = step(0.5, aSeed.w);
      float side = vSide > 0.5 ? 1.0 : -1.0;
      float spinSign = -side;
      float h = fract(aSeed.x + uTime * (0.45 + 0.45 * aSeed.y));
      float a = aSeed.z * 6.2831853 + uTime * 6.5 * spinSign + h * 7.0 * spinSign;
      float r = uVRad * mix(0.28, 1.15, h) * (0.75 + 0.35 * aSeed.y);
      vec3 p = vec3(side * uSep * 0.5 + cos(a) * r, 0.1 + h * uVDepth, sin(a) * r);
      vec3 vel = vec3(-sin(a) * spinSign, 0.45, cos(a) * spinSign);
      vFade = sin(h * 3.14159265) * smoothstep(0.02, 0.18, uPhase);
      float sz = 0.055 + 0.065 * aSeed.y;
      gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.55, sz * 4.2);
    }
  `,fragment:`
    uniform vec3 uLeftColor, uRightColor;
    uniform float uEnv, uIntensity;
    varying vec2 vUv;
    varying float vFade, vSide;
    void main(){
      vec2 d = (vUv - 0.5) * 2.0;
      float m = exp(-dot(d, d) * 3.6);
      vec3 base = mix(uLeftColor, uRightColor, vSide);
      vec3 col = mix(base, vec3(0.98, 0.99, 1.0) * 1.4, m * 0.55);
      gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
    }
  `};q({...D("blk-twin-vortex"),build(e,o){let a=N(e),t=e.T,r=o.separation??3.6,n=o.vortexRadius??1.85,i=o.vortexDepth??3.4,f=o.leftColor||"#3888ff",l=o.rightColor||"#36f0b0",u=Math.max(12,Math.round(32*e.lodFactor)),v=Math.max(6,Math.round(14*e.lodFactor)),d={...B(e),uSep:{value:r},uVRad:{value:n},uVDepth:{value:i},uLeftColor:{value:new t.Color(f)},uRightColor:{value:new t.Color(l)}};d.uIntensity.value=o.intensity??1.9;let p=new t.Group;p.rotation.y=(o.yaw??0)*K,a.add(p);let s=new t.CylinderGeometry(1,.22,1,u,v,!0).translate(0,.5,0),m=new t.CylinderGeometry(.56,.1,1,u,v,!0).translate(0,.5,0),c=new t.PlaneGeometry(2,2).rotateX(-Math.PI*.5);for(let x of[-1,1]){let S=x<0?1:-1,T=x*r*.5,M=x<0?"uLeftColor":"uRightColor",g=x<0?"left":"right",C=z(e,{uniforms:d,...Vo(S,T,M)});a.mesh(`twin-vortex-outer-${g}`,s,C,4,p);let L=z(e,{uniforms:d,...Fo(S,T,M)});a.mesh(`twin-vortex-inner-${g}`,m,L,5,p);let _=z(e,{uniforms:d,...Uo(S,T,M)});a.mesh(`twin-vortex-base-${g}`,c,_,3,p)}let h=Math.max(8,Math.round(56*e.lodFactor)),b=e.geo.seededArray(h,4,e.jumpRng(389)),P=e.geo.instancedPlane({count:h,attributes:{aSeed:[b,4]}}),k=z(e,{uniforms:d,...Co});a.mesh("twin-vortex-wisps",P,k,6,p);let F=new t.Vector3(0,1,0),y=new t.Vector3,U=new t.Vector3,V=re(e,f,10),w=re(e,l,10);return{update(x){let S=O(x,e,o,"once");d.uTime.value=S.t,d.uPhase.value=S.p,d.uEnv.value=S.env;let T=o.leftColor||f,M=o.rightColor||l;if(d.uLeftColor.value.set(T),d.uRightColor.value.set(M),S.env>.02){let g=(o.yaw??0)*K;y.set(-r*.5,i*.48,0).applyAxisAngle(F,g),U.set(r*.5,i*.48,0).applyAxisAngle(F,g),V(y,5*S.env,T),w(U,5*S.env,M)}},dispose:()=>a.dispose()}}});var Eo=Math.PI*2;function Lo(e){let o=e.T,a=48,t=new Uint8Array(a*a*a),r=e.jumpRng(71);for(let i=0;i<t.length;i++)t[i]=Math.floor(r()*256);let n=new o.Data3DTexture(t,a,a,a);return n.format=o.RedFormat,n.minFilter=n.magFilter=o.LinearFilter,n.wrapS=n.wrapT=n.wrapR=o.RepeatWrapping,n.unpackAlignment=1,n.needsUpdate=!0,n}var ue=`
  uniform highp sampler3D uVolume;
  uniform float uTime,uEnv,uIntensity,uAir,uRadius,uLift,uHeat,uWake,uOpen;
  uniform float uCloudY,uCloudR,uWave,uSteam,uMist,uCore;
  uniform vec3 uShadow,uMid,uHigh;
  float field(vec3 p){return texture(uVolume,p*(1./48.)).r;}
  float vapour(vec3 p){
    return .55*field(p)+.275*field(2.17*p.yzx+7.13)
      +.125*field(4.41*p.zxy-2.6)+.05*field(p*9.3);
  }
  float bell(float v){return exp(-v*v);}
`,Ao=ue+`
  varying vec3 vSurface,vSight;
  void main(){
    vec3 n=position;
    vec3 d=n*3.9-vec3(.11,uTime*1.35,.2);
    float swell=vapour(d)-.5;
    float eddies=field(n*13.+swell*2.7-uTime*.66)-.5;
    float reach=1.+(.27*swell+.083*eddies)*(.62+.38*uAir);
    vec3 p=n*uRadius*reach;
    p.y=p.y*(.92+.08*uAir)+uLift;
    // Keep an unbroken rising column under the cap, even from a low camera.
    float stem=smoothstep(.12,.98,-n.y)*uAir;
    p.xz*=1.-.52*stem;
    p.y=mix(p.y,-.35,stem);
    vSurface=n*reach;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    vSight=vec3(dot(-mv.xyz,modelViewMatrix[0].xyz),dot(-mv.xyz,modelViewMatrix[1].xyz),dot(-mv.xyz,modelViewMatrix[2].xyz));
    gl_Position=projectionMatrix*mv;
  }
`;function Io(e){return ue+`
    varying vec3 vSurface,vSight;
    void main(){
      vec3 n=normalize(vSurface),eye=normalize(vSight);
      float mu=sat(dot(n,eye));
      float limb=1.-mu;
      float alpha=uEnv*uCore*(1.-smoothstep(.89,1.,limb)*.38);
      if(alpha<.012)discard;
      vec3 flow=vec3(.17,-2.14,.28)*uTime;
      vec3 p=vSurface*vec3(4.4,6.1,4.4)+flow;
      float plume=vapour(p*.69);
      float curl=field(p*1.23+plume*2.8);
      vec3 shear=vec3(curl-plume,plume-.5,.49-curl);
      p+=shear*2.1;
      float grain=vapour(p*2.45-flow*1.2);
      float fissure=1.-smoothstep(.0,.075,abs(grain-.54));
      // Integrate an incandescent core behind several moving folds of soot.
      float transmittance=1.,light=0.;
      for(int i=0;i<${e};i++){
        float depth=(float(i)+.5)/${e}.;
        vec3 q=p-depth*eye*(.75+2.6*mu)+depth*shear;
        float density=.62*field(q)+.26*field(q*2.34)+.12*field(q*5.31);
        float extinction=smoothstep(.35,.68,density+limb*.09)*${(2.35/e).toFixed(4)};
        light+=transmittance*extinction*sat(.28+depth*.46+grain*.34);
        transmittance*=1.-extinction;
      }
      float source=light+transmittance;
      float roll=vapour(p*1.47+grain*1.7);
      float charred=smoothstep(.51,.76,roll*.53+curl*.24+grain*.23+.19*limb);
      float arc=bell((mu-.69+(plume-.5)*.49+(grain-.5)*.23)*8.);
      float intensity=.16+source*.68+mu*.17+(grain-.5)*.66+(plume-.5)*.49;
      intensity+=.1*fissure+.095*arc+.11*uHeat-.54*charred;
      intensity-=.036+.08*uAir+.17*limb-.066*mu;
      intensity-=uAir*smoothstep(.24,.91,-n.y)*(.21+.48*uWake);
      intensity+=.17*(1.-uAir)*(1.-smoothstep(.0,.34,n.y));
      vec3 soot=vec3(.055,.007,.004)+.19*uShadow;
      vec3 flame=mix(soot,vec3(.71,.055,.005),smoothstep(.13,.41,intensity));
      flame=mix(flame,mix(vec3(1.11,.29,.034),uMid,.21),smoothstep(.39,.64,intensity));
      flame=mix(flame,vec3(1.38,.83,.37),smoothstep(.55,.82,intensity));
      flame=mix(flame,vec3(1.96,1.6,1.26),smoothstep(.76,1.02,intensity));
      flame+=uHigh*.41*fissure*smoothstep(.52,.81,intensity);
      // Fine, intermittent discharges live only in the cooler outer rind.
      if(uAir>0.0 && charred>.22){
        float charge=floor(uTime*12.)*.19;
        float strand=abs(field(p*.91+charge)+.18*grain-.603);
        float discharge=bell(strand*104.)*smoothstep(.22,.63,charred)*uAir;
        flame+=vec3(.39,.21,1.4)*discharge;
      }
      gl_FragColor=vec4(flame*clamp(uIntensity,.41,1.65),alpha);
    }
  `}var Ho=ue+`
  varying vec2 vXZ;
  varying float vLift;
  void main(){
    vec2 xz=position.xz*uCloudR;
    float r=length(xz),k=length(position.xz);
    float rim=bell((r-uOpen-1.6)*.17);
    float n=vapour(vec3(xz*.084,uTime*.17));
    float billow=field(vec3(xz*.25,n*2.+uTime*.23));
    vLift=.64*n+.36*billow;
    float y=uCloudY-3.1*k*k+5.4*(vLift-.51)+rim*(1.9+3.1*n);
    vXZ=xz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(xz.x,y,xz.y,1.);
  }
`,_o=ue+`
  varying vec2 vXZ;
  varying float vLift;
  void main(){
    float r=length(vXZ);
    if(r>uCloudR)discard;
    vec2 direction=vXZ/max(.01,r);
    vec2 pushed=direction*(r-uOpen*.46);
    float ridge=bell((r-uOpen-2.)*.096);
    pushed+=vec2(-direction.y,direction.x)*ridge*(3.2+uTime*.54);
    vec3 coord=vec3(pushed*.105,uTime*.142);
    float bank=vapour(coord);
    vec3 rolling=vec3(pushed*.29,bank*2.91-uTime*.46);
    float lobe=vapour(rolling+bank*1.91);
    float fine=vapour(rolling*3.74+lobe*2.8);
    float texture0=.42*bank+.35*lobe+.23*fine;
    float cut=r-uOpen+(bank-.5)*11.+(lobe-.5)*6.8+(fine-.5)*3.1;
    float hole=mix(1.,smoothstep(-1.3,1.1,cut),smoothstep(.0,3.5,uOpen));
    float edge=1.-smoothstep(.74,1.,r/uCloudR);
    float alpha=uEnv*uMist*edge*hole;
    if(alpha<.015)discard;
    float shadow=field(rolling+vec3(direction*.59,.31)+bank*1.91);
    float shade=sat(.49+2.5*(texture0-.5)+.78*(vLift-.51)+.43*(lobe-shadow));
    vec3 sky=mix(vec3(.019,.011,.036)+.19*uShadow,vec3(.245,.19,.28),shade);
    vec3 soot=mix(vec3(.054,.012,.013),vec3(.43,.11,.041),shade);
    vec3 radiance=mix(vec3(.85,.16,.032),vec3(1.4,.74,.34),shade);
    float fire=bell(r/(uRadius+6.3))*(1.-smoothstep(.46,.69,uWake));
    float cliff=bell((cut-2.5)*.16)*smoothstep(.15,.55,uWake);
    float lining=exp(-abs(cut-.31)*.72)*smoothstep(.31,.77,texture0);
    float flame=bell((r-uWave)*.195)*uSteam;
    float rim=sat(fire+cliff*.87+flame*.65);
    vec3 col=mix(sky,soot,sat(rim*1.48+flame*.24));
    col+=radiance*(fire*(.07+.74*shade)+cliff*(.08+.61*shade)+flame*shade*.76);
    col+=uHigh*(1.07*lining+.23*bell((cut-4.)*.52)*fine)*smoothstep(.34,.61,uWake);
    col+=vec3(.16,.066,.028)*exp(-r*.027)*smoothstep(.46,.79,uWake);
    gl_FragColor=vec4(col,alpha*(.84+.16*shade));
  }
`,Go=ue+`
  varying vec2 vRadial;
  varying float vBand;
  void main(){
    float band=(length(position.xz)-1.)*3.;
    vec2 axis=normalize(position.xz);
    float curl=field(vec3(axis*7.,uTime*.79))-.5;
    float fold=field(vec3(axis*19.,band-uTime*.66))-.5;
    float radius=uWave*(1.+.06*curl+.028*fold)+band*min(8.,uWave*.39);
    vBand=band;
    vRadial=axis*radius;
    float crest=bell((band+.11)*2.)*(.92+1.17*curl+.72*fold);
    float height=mix(.14+.97*crest,uCloudY+1.24+2.55*crest+fold*1.2,uAir);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(vRadial.x,height,vRadial.y,1.);
  }
`,Bo=ue+`
  varying vec2 vRadial;
  varying float vBand;
  void main(){
    vec3 sheet=vec3(vRadial*.48,vBand*2.7-uTime*1.8);
    float eddy=vapour(sheet);
    float lace=vapour(sheet*2.9+eddy*2.);
    float fold=vBand+(eddy-.5)*.51+(lace-.5)*.26;
    float pressure=bell(fold*8.)+.42*bell((fold+.27)*12.);
    float vapor=bell(fold*2.15)*smoothstep(.21,.76,.58*eddy+.42*lace);
    float alpha=uEnv*uSteam*(.86*vapor+.54*pressure*lace)*(1.-smoothstep(.68,.98,abs(vBand)));
    if(alpha<.012)discard;
    vec3 hot=mix(vec3(.44,.07,.015),vec3(1.48,.61,.23),lace);
    vec3 steam=mix(hot,vec3(1.32,.93,.58),sat(pressure*.65+vapor*.68));
    steam=mix(steam,vec3(.23,.084,.043),smoothstep(.13,.41,fold)*.84);
    gl_FragColor=vec4(steam*clamp(uIntensity,.52,1.43),alpha);
  }
`;function jo(e,o,a){let t=e.T,r=Math.max(51,Math.round(270*e.lodFactor)),n=e.jumpRng(361),i=new Float32Array(16*r),f=new Float32Array(8*r),l=new Float32Array(12*r),u=new Uint16Array(6*r);for(let p=0;p<r;p++){let s=[p*.61803399%1,n(),n(),p%3===0?-n():n()];for(let c=0;c<4;c++)i.set(s,16*p+4*c);f.set([0,0,1,0,1,1,0,1],8*p);let m=4*p;u.set([m,m+1,m+2,m,m+2,m+3],6*p)}let v=e.geo.buildGeometry({position:[l,3],uv:[f,2],aSeed:[i,4]},u),d=z(e,{uniforms:a,blending:t.NormalBlending,vertex:ue+Y+`
      attribute vec4 aSeed;
      varying vec2 vPosition;
      varying vec4 vState;
      void main(){
        float smoke=step(aSeed.w,0.);
        float age=fract(uTime*(.59+.47*aSeed.z)+abs(aSeed.w));
        float a=6.283185*aSeed.x+.086*age;
        float slope=mix(.03,1.42,aSeed.y*aSeed.y);
        vec3 axis=vec3(cos(a)*cos(slope),sin(slope),sin(a)*cos(slope));
        float size=uRadius*(.91+age*(.49+.41*aSeed.z));
        size=mix(size,uRadius*(1.015+.25*age),smoke);
        vec3 pos=axis*size+vec3(0.,uLift,0.);
        vec3 v=axis;
        pos.y+=age*(1.-age)*uRadius*.43;
        v.y+=.21-.48*age;
        float fade=smoothstep(.0,.13,age)*(1.-smoothstep(.52,1.,age));
        vec3 sight=normalize((modelViewMatrix*vec4(pos,1.)).xyz);
        vec3 radial=normalize((modelViewMatrix*vec4(axis,0.)).xyz);
        // Keep soft vapour on the silhouette. Near the core a billboard
        // cutting through a solid front would show an artificial straight seam.
        fade*=1.-smoke*.79*smoothstep(.49,.85,abs(dot(sight,radial)));
        float width=uRadius*mix(.0016,.0062,aSeed.z);
        float len=width*(2.+7.*aSeed.y);
        vec2 corner=uv*2.-1.;
        float scale=length(modelViewMatrix[0].xyz);
        vec4 mv=streakMV(pos,v,corner,width*scale,len*scale);
        vec4 haze=billboardMV(pos,corner*uRadius*scale*mix(.138,.38,age));
        vState=vec4(age,smoke,fade,aSeed.z);
        vPosition=corner;
        gl_Position=projectionMatrix*mix(mv,haze,smoke);
      }
    `,fragment:ue+`
      varying vec2 vPosition;
      varying vec4 vState;
      void main(){
        float r=length(vPosition);
        if(r>1.)discard;
        float age=vState.x,alpha;
        vec3 color;
        if(vState.y>.5){
          vec3 plume=vec3(vPosition*2.,age*1.6)+vState.w*36.;
          float folds=vapour(plume);
          float detail=vapour(plume*3.4+folds*2.3);
          float density=.64*folds+.36*detail-r*.38;
          float hot=smoothstep(.26,.65,density+.07-.24*age);
          color=mix(vec3(.039,.007,.004),vec3(.84,.13,.017),hot);
          color+=uHigh*(hot*hot*.54+smoothstep(.61,.86,detail)*.1);
          alpha=smoothstep(.09,.36,density)*(1.-smoothstep(.24,1.,r))*.84;
        }else{
          float ember=smoothstep(.11,.41,vState.w);
          color=mix(vec3(.041,.009,.006),vec3(2.4,1.01,.26)+uHigh*(1.-r),ember);
          alpha=smoothstep(.0,.3,1.-r)*(.82+.18*ember);
        }
        alpha*=vState.z*uEnv*uCore;
        if(alpha<.009)discard;
        gl_FragColor=vec4(color,alpha);
      }
    `});return o.mesh("blast-ejecta",v,d,8)}q({...D("blk-cloud-parting-blast"),build(e,o){let a=N(e),t=e.T,r=o.domeRadius??16,n=o.cloudRadius??95,i=o.cloudAltitude??20,f=o.partRadius??46,l=o.peakAt??.26,u=o.whiteoutPeak??.12,v=Math.max(16,Math.round(46*e.lodFactor)),d=e.lodFactor<=.2,p=Lo(e),s={...B(e),uVolume:{value:p},uCloudR:{value:n},uCloudY:{value:i},uAir:{value:0},uRadius:{value:0},uLift:{value:0},uHeat:{value:0},uWake:{value:0},uOpen:{value:0},uWave:{value:0},uSteam:{value:0},uMist:{value:0},uCore:{value:1}};s.uIntensity.value=o.intensity??1.35;let m=a.mesh("blast-ground-dome",new t.SphereGeometry(1,v,Math.round(v*.52),0,Eo,0,Math.PI),z(e,{uniforms:s,side:t.FrontSide,blending:t.NormalBlending,depthWrite:!0,vertex:Ao,fragment:Io(e.lodFactor>.6?4:2)}),6),c=Math.max(15,Math.round(v*.91)),h=a.mesh("blast-cloud-sea",new t.PlaneGeometry(2,2,c,c).rotateX(-Math.PI*.5),z(e,{uniforms:s,blending:t.NormalBlending,depthWrite:!0,vertex:Ho,fragment:_o}),5),b=d?null:a.mesh("blast-wilson-ring",new t.RingGeometry(2/3,4/3,Math.max(32,v*2),6).rotateX(-Math.PI*.5),z(e,{uniforms:s,blending:t.NormalBlending,vertex:Go,fragment:Bo}),7),P=d?null:jo(e,a,s),k=re(e,"#"+new t.Color(e.palette[2]).getHexString(),Math.max(24,r*2.8)),F=new t.Vector3(0,Math.max(3,i*.65),0);return{update(y){let{t:U,p:V,env:w}=O(y,e,o,"once"),x=te((V-l)/(1-l),0,1),S=R(.014,.19,x),T=R(.015,.39,x),M=Math.min(r,i*.87)*(.19+.86*Math.sqrt(R(0,l*.84,V))),g=Math.min(13.9,r*.77)*(.34+.68*Math.sqrt(T)),C=ke(V-l,.08);s.uTime.value=U,s.uPhase.value=V,s.uEnv.value=w,s.uAir.value=S,s.uWake.value=x,s.uHeat.value=ce(.42+.55*C,.73+.24*T,S),s.uCore.value=1-R(.452,.49,x),s.uRadius.value=ce(M,g,S),s.uLift.value=S*(i+1.22+1.19*T),s.uMist.value=R(.01,.08,x),s.uOpen.value=f*R(.245,.88,x),s.uWave.value=ce(M*1.12,g*.91+f*.91*R(.046,.59,x),S),s.uSteam.value=ce(1,R(.046,.2,x)*(1-R(.46,.79,x)),S),m.visible=w>.001&&s.uCore.value>.001,h.visible=w>.001&&s.uMist.value>.001&&(!d||!m.visible),b&&(b.visible=w>.001&&s.uSteam.value>.001),P&&(P.visible=m.visible),C>.03&&u>.01&&e.emitPost&&e.emitPost({whiteout:C*u,bloomSpike:C*1.4,exposureBoost:1+C*.35}),w>.02&&k(F,(3.2+9*C)*w)},dispose:()=>a.dispose()}}});var Se=Math.PI*2;function _e(e,o,a,t,r,n){let i=1-r,f=i*i*i,l=3*i*i*r,u=3*i*r*r,v=r*r*r;return n[0]=e[0]*f+o[0]*l+a[0]*u+t[0]*v,n[1]=e[1]*f+o[1]*l+a[1]*u+t[1]*v,n[2]=e[2]*f+o[2]*l+a[2]*u+t[2]*v,n}function Wo(e,o){let a=new e.Shape;a.moveTo(0,.022),a.bezierCurveTo(o*.085,.095,o*.175,.068,o*.16,.002),a.bezierCurveTo(o*.145,-.028,o*.115,-.042,o*.125,-.072),a.bezierCurveTo(o*.105,-.12,o*.038,-.1,0,-.042),a.closePath();let t=a.getPoints(10).map(i=>new e.Vector3(i.x,0,-i.y)),r=new e.TubeGeometry(new e.CatmullRomCurve3(t),38,.0016,4,!1),n=new e.ShapeGeometry(a,12).rotateX(-Math.PI*.5);return{contour:r,surface:n}}var $o={vertex:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragment:`
    uniform float uEnv;
    varying vec2 vUv;
    void main(){
      float fold = pow(sat(1.-abs(vUv.x*2.-1.)),6.);
      vec3 col = mix(vec3(0.025,0.065,0.027),vec3(0.18,0.29,0.11),vUv.x*0.52+fold*0.42+vUv.y*0.2);
      gl_FragColor = vec4(col, sat(uEnv));
    }
  `},Do={vertex:`
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uEnv, uIntensity;
    varying vec2 vUv;
    void main(){
      float tip = sat(vUv.y);
      float vein = pow(0.5 + 0.5 * cos((vUv.x - 0.5) * 32.0), 4.0) * 0.14;
      vec3 deepViolet = vec3(0.048, 0.012, 0.15);
      vec3 softViolet = vec3(0.30, 0.16, 0.67);
      vec3 rimLilac = vec3(0.62, 0.45, 0.89);
      vec3 col = mix(deepViolet, softViolet, sat(tip * 0.75 + vein));
      col = mix(col, rimLilac, pow(tip, 3.6) * 0.32);
      gl_FragColor = vec4(col * clamp(uIntensity, 0.55, 0.96), sat(uEnv));
    }
  `},Xo={vertex:"void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragment:"uniform float uEnv; void main(){ gl_FragColor = vec4(0.92, 0.78, 0.34, sat(uEnv)); }"},qo={vertex:"void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragment:"uniform float uEnv; void main(){ gl_FragColor = vec4(0.77, 0.83, 0.95, sat(uEnv * 0.7)); }"},Oo={vertex:`
    varying vec2 vLocal;
    void main(){
      vLocal = position.xz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragment:`
    uniform float uEnv, uIntensity;
    varying vec2 vLocal;
    void main(){
      float rx = abs(vLocal.x) / 0.165;
      float ry = (vLocal.y + 0.045) / 0.145;
      float r = length(vec2(rx, ry * 0.82));
      float ang = atan(vLocal.y, abs(vLocal.x) + 0.004);
      float radialVein = pow(sat(0.5 + 0.5 * sin(ang * 16.0 + r * 4.2)), 17.0);
      float crossVein = pow(sat(0.5 + 0.5 * cos(r * 18.0 + sin(ang*8.))), 15.0) * 0.68;
      float filigree = sat((radialVein + crossVein) * smoothstep(0.02, 0.45, r));
      vec3 col = vec3(0.71, 0.76, 0.96) * uIntensity;
      float alpha = sat((0.14 + filigree * 0.64) * uEnv);
      if(alpha < 0.015) discard;
      gl_FragColor = vec4(col, alpha);
    }
  `};q({...D("blk-butterfly-flower"),build(e,o){let a=N(e),t=e.T,r=o.flowerScale??1,n=o.butterflyScale??1,i=o.approachHeight??.85,f=o.approachSpread??1.15,l=o.landAt??.48,u=o.flapHz??8.5,v={...B(e)};v.uIntensity.value=o.intensity??.95;let d=new t.Group;d.name="violet-wildflower",d.scale.setScalar(r),a.add(d);let p=z(e,{uniforms:v,blending:t.NormalBlending,depthWrite:!0,...$o}),s=new t.PlaneGeometry(.037,.135,4,8).translate(0,.0675,0),m=s.attributes.position;for(let E=0;E<m.count;E++){let ee=m.getY(E),G=te(ee/.135,0,1);m.setX(E,m.getX(E)*Math.sin(Math.PI*G)),m.setZ(E,.059*G*G+Math.abs(m.getX(E))*.47)}s.computeVertexNormals();for(let E=0;E<6;E++){let ee=E/6*Se+.3,G=a.mesh("flower-grass-"+E,s,p,3,d);G.position.set(0,.005,0),G.rotation.set(.6+E%3*.22,ee,0,"YXZ"),G.scale.setScalar(.73+E%3*.13)}let c=new t.PlaneGeometry(.048,.078,5,7),h=c.attributes.position;for(let E=0;E<h.count;E++){let ee=h.getX(E),G=h.getY(E)+.039,Z=te(G/.078,0,1),ie=Math.sin(Math.pow(Z,1.14)*Math.PI)**.65,le=.012*Math.sin(Z*Math.PI)-ee*ee*3.2;h.setXYZ(E,ee*ie*1.28,G,le)}c.computeVertexNormals();let b=z(e,{uniforms:v,blending:t.NormalBlending,depthWrite:!0,...Do}),P=.009,k=.004,F=new t.SphereGeometry(P,14,10),y=z(e,{uniforms:v,blending:t.NormalBlending,depthWrite:!0,...Xo}),U=new t.Vector3(-.027,.224,.021),V=new t.CubicBezierCurve3(new t.Vector3,new t.Vector3(.015,.093,.006),new t.Vector3(.022,.269,-.005),U);a.mesh("flower-stem",new t.TubeGeometry(V,22,.0037,8,!1),p,3,d);let w=new t.Group;w.position.copy(U),w.rotation.set(.88,-.62,.44),d.add(w);for(let E=0;E<5;E++)a.mesh("petal-"+E,c,b,4,w).rotation.set(-1.06+.09*Math.sin(E*7.2),E/5*Se+.25,0,"YXZ");let x=a.mesh("stamen",F,y,5,w);x.position.set(0,.006,0);let S=new t.Group;S.name="white-butterfly",S.scale.setScalar(n*.58),a.add(S);let T=new t.CapsuleGeometry(k,.068,4,8).rotateX(Math.PI*.5),M=z(e,{uniforms:v,blending:t.NormalBlending,...qo});a.mesh("butterfly-body",T,M,6,S);let g=z(e,{uniforms:v,...Oo}),C=new t.Group;C.name="butterfly-wing-L",S.add(C);let L=new t.Group;L.name="butterfly-wing-R",S.add(L);for(let[E,ee,G]of[[C,"L",1],[L,"R",-1]]){let{contour:Z,surface:ie}=Wo(t,G);a.mesh("wing-contour",Z,M,7,E),a.mesh("wing-mesh-"+ee,ie,g,7,E)}let _=new t.Vector3,$=new t.Vector3,X=new t.Quaternion,A=new t.Quaternion().setFromAxisAngle(new t.Vector3(0,1,0),1.33),I=[-f*.48,U.y*r+i*.38,.08],Q=[-f*.29,U.y*r+i*.074,-.07],J=[0,0,0],ae=[0,0,0],oe=[0,0,0],H=[0,0,0];return{update(E,ee={}){let G=O(E,e,o,"once");v.uTime.value=G.t,v.uPhase.value=G.p,v.uEnv.value=ee.actor?R(0,.06,G.p):G.env;let Z=Math.max(0,G.p-l)*G.dur;d.rotation.z=Math.sin(G.t*1.6)*.028+.028*Math.sin(Z*12)*Math.exp(-5*Z),d.rotation.x=Math.cos(G.t*1.3)*.02,X.multiplyQuaternions(d.quaternion,w.quaternion),$.set(0,1,0).applyQuaternion(X),_.copy(x.position).applyQuaternion(w.quaternion).add(U).multiplyScalar(r).applyQuaternion(d.quaternion).addScaledVector($,P*r+k*S.scale.y),_.toArray(ae),J[0]=ae[0]-f*.09,J[1]=ae[1]+i*.17,J[2]=ae[2]+f*.095;let ie=R(.06,l,G.p);_e(I,Q,J,ae,ie,oe);let le=R(l*.72,l,G.p),ne=Math.sin(G.t*u*1.4)*.014*(1-le);S.position.set(oe[0],oe[1]+ne,oe[2]),_e(I,Q,J,ae,Math.min(1,ie+.025),H),S.rotation.set(.22,Math.atan2(H[0]-oe[0],H[2]-oe[2]),Math.sin(G.p*10)*.15),S.quaternion.slerp(X.multiply(A),le);let ve=.15+Math.sin(G.t*Se*u)*.92,de=.96+.32*R(0,.6,Z)+.055*Math.sin(Z*5.5)*Math.exp(-Z*.68),be=ce(ve,de,le);C.rotation.z=be,L.rotation.z=-be},dispose:()=>a.dispose()}}});var No=new Set(["Forked ground fissures","Expanding dust bank","Ejected basalt"]);q({...D("blk-angelic-strike"),build(e,o){let{T:a,group:t}=e,r=ze({...o,seed:e.seed,colors:e.palette,lod:e.lod}),n=Fe(r);n.angel.setOptions({wingSpan:o.wingSpan,wingMotion:o.wingMotion,wings:o.wings,halos:o.halos,impactFx:o.impactFx,hostVisible:o.hostVisible});let i=new a.Group;i.name="Angelic Strike",i.scale.setScalar(o.sceneScale),t.add(i),i.add(n.group);for(let s of n.group.children){let m=s.name,c=m==="Attacker"?"attacker":m.startsWith("Opponent")?"target":m.startsWith("angel-wing")?"wings":m==="Angelic target halos"?"target-halos":m==="Impact terrain"?"crater":m==="Angelic Strike impact"?"impact":s.isInstancedMesh?"sparks":s.material?.isMeshBasicMaterial?"shadows":"details";s.traverse(h=>{!h.geometry||h.userData.renderPart||(h.userData.renderPart=c==="impact"&&No.has(h.name)?h.name:c)})}let f=[n.cast.hero,...n.cast.opponents].map(s=>{let m=s.rig.group,c=[];return m.traverse(h=>{h.name.startsWith("dummy_shadow_")&&c.push(h)}),{actor:m,shadows:c,baseScale:m.scale.clone()}}),l=0,u=new a.Vector3,v=s=>u.fromArray(s).applyMatrix4(i.matrixWorld).toArray(),d=s=>{let m=n.getCamera(l,s);return i.updateWorldMatrix(!0,!1),{...m,eye:v(m.eye),aim:v(m.aim)}};t.userData.blockCamera=d,t.userData.attachMist=(s,m)=>{if(!r.mist||(n.attachRenderer(s,m),!n.atmosphere))return;let c={matrixWorld:new a.Matrix4,projectionMatrixInverse:null};return{apply(h,b){for(let P=i;P;P=P.parent)if(!P.visible)return h;return c.matrixWorld.copy(i.matrixWorld).invert().multiply(b.matrixWorld),c.projectionMatrixInverse=b.projectionMatrixInverse,n.atmosphere.apply(h,c)}}};function p(s){l=te(s/e.duration,0,1)*n.duration,i.matrixWorldAutoUpdate=!1,i.matrixWorld.identity();try{for(let{actor:m,baseScale:c}of f)m.scale.copy(c);n.update(l);for(let{actor:m,baseScale:c,shadows:h}of f){c.copy(m.scale),m.scale.multiplyScalar(o.bodyScale);for(let b of h)b.visible||(b.position.set(0,0,0),b.rotation.set(0,0,0),b.scale.setScalar(1))}if(o.bodyScale!==1)for(let m of n.angel.roots){let c=f[0].actor.position;m.position.sub(c).multiplyScalar(o.bodyScale).add(c)}}finally{i.matrixWorldAutoUpdate=!0,i.matrixWorldNeedsUpdate=!0}for(let m of n.getLights())e.emitLight({...m,position:m.position.map(c=>c*o.sceneScale),distance:m.distance*o.sceneScale});o.impactFx&&e.emitPost(n.getPostFx())}return p(0),{take:n,update:p,dispose(){t.userData.blockCamera===d&&delete t.userData.blockCamera,delete t.userData.attachMist,n.dispose(),i.removeFromParent()}}}});xe(Pe());export{Ge as BLOCK_CATALOG,Be as BLOCK_IDS,Pe as allBlocks,xe as registerBlockRuntime};
