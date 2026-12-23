import{a as ae,b as le,c as j,d as fe,e as be,f as P,g as k,h as T,i as Me,k as Ve,l as Ie,m as Ce,o as pe,p as y,q as V,r as ne,s as M}from"./chunk-XNUVXJ5T.js";import{a as Le,b as Ge}from"./chunk-ZNG2KN6G.js";import{a as F,e as ye}from"./chunk-5KSHM2KI.js";import{J as me}from"./chunk-2IJQVXZP.js";F({...V("blk-spark-burst"),build(e,o){let a=T(e),i=e.T,r=Math.max(8,Math.round(o.count*e.lodFactor)),v=e.geo.seededArray(r,4,e.jumpRng(151)),l=e.geo.instancedPlane({count:r,attributes:{aSeed:[v,4]}}),s={...P(e),uSpeed:{value:o.speed},uSpread:{value:o.spread},uGravity:{value:o.gravity},uDrag:{value:o.drag},uSize:{value:o.sparkSize},uWind:{value:new i.Vector2}};s.uIntensity.value=o.intensity;let u=y(e,{uniforms:s,vertex:`
        uniform float uTime, uPhase, uSpeed, uSpread, uGravity, uDrag, uSize;
        uniform vec2 uWind;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vHeat;
        ${ne}
        void main(){
          vUv = uv;
          float az = aSeed.x * 6.2831853;
          float polar = aSeed.y * uSpread;
          vec3 dir = vec3(sin(polar) * cos(az), cos(polar) * 0.85 + 0.25, sin(polar) * sin(az));
          dir = normalize(dir);
          float spd = uSpeed * (0.45 + 0.8 * aSeed.z);
          float age = uTime;
          float teff = uDrag > 0.01 ? (1.0 - exp(-uDrag * age)) / uDrag : age;
          vec3 vel = dir * spd * exp(-uDrag * age) + vec3(uWind.x, -uGravity * teff, uWind.y);
          vec3 p = vec3(0.0, 1.2, 0.0) + dir * spd * teff + vec3(0.5 * uWind.x * teff * teff, -0.5 * uGravity * teff * teff, 0.5 * uWind.y * teff * teff);
          if(p.y < 0.03){
            p.y = 0.03 + abs(0.03 - p.y) * 0.35;
            vel.y = abs(vel.y) * 0.4;
          }
          vHeat = (1.0 - smoothstep(0.25, 0.96, uPhase + aSeed.w * 0.2)) * smoothstep(0.0, 0.04, uPhase);
          float sz = uSize * (0.55 + 0.7 * aSeed.w);
          gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.22, sz * (0.8 + 0.18 * length(vel)));
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uIntensity, uLook;
        varying vec2 vUv;
        varying float vHeat;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.8);
          vec3 col = rampPalette(vHeat, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vHeat));
        }
      `});a.mesh("spark-burst",l,u,6);let m=ye(e,1.2);return{update(n,t={}){let c=k(n,e,o,"once");s.uTime.value=c.t,s.uPhase.value=c.p,s.uEnv.value=c.env;let f=m();s.uWind.value.set((f.wind?.[0]??0)+(t.wx??0),(f.wind?.[1]??0)+(t.wz??0))},dispose:()=>a.dispose()}}});F({...V("blk-ember-stream"),build(e,o){let a=T(e),i=e.T,r=Math.max(8,Math.round(o.count*e.lodFactor)),v=e.geo.seededArray(r,4,e.jumpRng(161)),l=e.geo.instancedPlane({count:r,attributes:{aSeed:[v,4]}}),s={...P(e),uRise:{value:o.riseSpeed},uRadius:{value:o.radius},uHeight:{value:o.height},uSwirl:{value:o.swirl},uSize:{value:o.emberSize},uWind:{value:new i.Vector2}};s.uIntensity.value=o.intensity;let u=y(e,{uniforms:s,vertex:`
        uniform float uTime, uRise, uRadius, uHeight, uSwirl, uSize;
        uniform vec2 uWind;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vHeat;
        ${ne}
        void main(){
          vUv = uv;
          float h = fract(aSeed.x + uTime * (uRise / max(0.5, uHeight)) * (0.75 + 0.5 * aSeed.y));
          float ang = aSeed.z * 6.2831853 + h * uSwirl * 4.5 + uTime * 0.9;
          float r = uRadius * (0.25 + 0.85 * aSeed.w) * (0.65 + 0.65 * h);
          vec3 p = vec3(
            cos(ang) * r + uWind.x * h * 0.75,
            0.08 + h * uHeight,
            sin(ang) * r + uWind.y * h * 0.75
          );
          vec3 vel = vec3(-sin(ang) * uSwirl + uWind.x, uRise, cos(ang) * uSwirl + uWind.y);
          vHeat = sin(h * 3.14159265) * (0.65 + 0.35 * sin(uTime * 8.0 + aSeed.z * 20.0));
          float sz = uSize * (0.6 + 0.8 * aSeed.y);
          gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.55, sz * 1.45);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vHeat;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.5);
          vec3 col = rampPalette(vHeat, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vHeat * uEnv));
        }
      `});a.mesh("ember-stream",l,u,5);let m=ye(e,1.2);return{update(n,t={}){let c=k(n,e,o,"loop");s.uTime.value=c.t,s.uPhase.value=c.p,s.uEnv.value=c.env;let f=m();s.uWind.value.set((f.wind?.[0]??0)+(t.wx??0),(f.wind?.[1]??0)+(t.wz??0))},dispose:()=>a.dispose()}}});F({...V("blk-fire-stream"),build(e,o){let a=T(e),i=e.T,r=Math.max(2,Math.min(8,Math.round(o.sheetCount*e.lodFactor+.4))),v=Math.max(8,Math.round(24*e.lodFactor)),l=Math.tan(o.coneAngle*fe),s={...P(e),uLength:{value:o.length},uCone:{value:l},uTurb:{value:o.turbulence}};s.uIntensity.value=o.intensity;let u=new i.Group;u.rotation.y=Math.PI*.38,a.add(u);let m=new i.PlaneGeometry(1,1,1,v).rotateX(Math.PI*.5).translate(0,0,.5);for(let n=0;n<r;n++){let t=n/r*Math.PI,c=y(e,{uniforms:s,vertex:`
          uniform float uTime, uPhase, uLength, uCone, uTurb, uSeed;
          varying vec2 vUv;
          void main(){
            vUv = uv;
            float z = position.z;
            float reach = smoothstep(0.0, 0.25, uPhase);
            float spread = 0.18 + z * uLength * uCone;
            float sway = sin(z * 7.0 - uTime * 9.5 + ${(n*1.7).toFixed(2)} + uSeed) * 0.22 * uTurb * z;
            vec3 local = vec3(position.x * spread * 2.0 + sway, sin(z * 5.0 - uTime * 7.0 + ${(n*2.1).toFixed(2)}) * 0.15 * uTurb * z, z * uLength * reach);
            float c = cos(${t.toFixed(3)}), s = sin(${t.toFixed(3)});
            vec3 rotP = vec3(local.x * c - local.y * s, local.x * s + local.y * c, local.z);
            rotP += vec3(0.0, 1.2, -uLength * 0.38);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(rotP, 1.0);
          }
        `,fragment:`
          uniform vec3 uShadow, uMid, uHigh;
          uniform float uTime, uPhase, uEnv, uIntensity, uLook, uTurb, uSeed;
          varying vec2 vUv;
          ${M}
          void main(){
            float z = vUv.y;
            float across = 1.0 - abs(vUv.x - 0.5) * 2.0;
            float n = fbm(vec2(vUv.x * 4.0, z * 5.5 - uTime * 6.5) + uSeed + ${(n*3.1).toFixed(1)});
            float flame = smoothstep(0.18, 0.85, across * (0.65 + 0.55 * n) - z * 0.25);
            float fadeEnds = smoothstep(0.0, 0.12, z) * (1.0 - smoothstep(0.7, 1.0, z));
            float heat = sat((1.0 - z * 0.72) * across + n * 0.2);
            vec3 col = rampPalette(heat, uShadow, uMid, uHigh);
            gl_FragColor = vec4(col * uIntensity, sat(flame * fadeEnds * uEnv * 0.85));
          }
        `});a.mesh("fire-sheet-"+n,m,c,4+n,u)}return{update(n){let t=k(n,e,o,"once");s.uTime.value=t.t,s.uPhase.value=t.p,s.uEnv.value=t.env},dispose:()=>a.dispose()}}});var qe=`
  varying vec3 vEye,vBack;
  void main(){
    vEye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
    vBack=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,Ye=e=>`
  uniform highp sampler3D uCloud;
  uniform mat4 modelViewMatrix,projectionMatrix;
  uniform vec3 uShadow,uMid,uHigh;
  uniform vec2 uDrift;
  uniform float uTime,uPhase,uSeed,uEnv,uDensity,uRim,uTurbulence,uFrequency,uMedium;
  varying vec3 vEye,vBack;
  vec4 field(vec3 p){return texture(uCloud,p*(1./32.));}

  // The head rolls around a thin rising feeder. Coarse velocity displaces
  // both the silhouette and the coordinates of the smaller turbulent folds.
  vec4 sampleCloud(vec3 p,vec3 sun){
    float h=p.y*.5+.5;
    float edge=max(abs(p.y),max(abs(p.x),abs(p.z)));
    p.xz-=uDrift*h*h;
    vec3 advect=vec3(.39,-2.86,.33)*uTime;
    vec3 q=p*uFrequency+advect+uSeed;
    vec4 curl=field(q*.64)-.5;
    vec3 folded=q+curl.xyz*(1.68*uTurbulence);
    vec4 billow=field(folded);
    vec3 v=p+curl.xyz*(.32*uTurbulence);
    float column=.247+.21*h+.052*sin(q.y*2.7)-length(v.xz);
    float cap=.62-length(vec3(v.x,(v.y-.29)*1.08,v.z));
    float fold=.36-length(vec3(length(v.xz)-.37,v.y-.16-.19*curl.r,0.));
    cap=max(cap,fold);
    float stem=min(column,.39-v.y);
    float d=max(stem,cap);
    if(d<-.34)return vec4(0.);
    vec4 flecks=${e?"field(folded*2.71+billow.xyz*1.82-advect*.73)":"billow.gbar"};
    float turbulence=(billow.r-.5)*.48+(flecks.r-.5)*.34+curl.w*.36;
    d+=turbulence*(.61+.46*uTurbulence);
    float weight=smoothstep(-.07,.15,d)*(1.-smoothstep(.832,.998,edge));
    if(weight<.003)return vec4(0.);

    // Probe optical density a short distance towards the incident light.
    float lit=field(folded+sun*.49).r;
    float sunlight=clamp(.39+1.83*(billow.r-lit)+.62*dot(v,sun)-d*.76,.0,1.);
    float air=1.-smoothstep(-.03,.22,d);
    float scatter=clamp(.71*sunlight+.49*(flecks.g-.43)+.42*curl.g,.0,1.);
    float rim=(.095+.905*scatter)*air*uRim;
    vec3 shadow=mix(uShadow,vec3(.016,.022,.035),.33);
    vec3 soot=mix(shadow*.55,uMid,.018+.17*scatter);
    vec3 color=soot*(.21+.84*scatter)+uHigh*(rim*.31+scatter*scatter*.36);
    if(uMedium<.5){
      float fire=h+.42*turbulence+.29*length(v.xz)+.16*flecks.b;
      float heat=(1.-smoothstep(.25,.68,fire))*(1.-smoothstep(.37,.88,uPhase));
      color+=uMid*(1.49*heat*heat+.17*heat)+uHigh*(.42*pow(heat,5.));
      color+=uMid*.31*rim*(1.-h);
    }
    else if(uMedium<1.5)color=mix(color,uHigh,.32+.33*scatter);
    else if(uMedium<2.5)color=mix(color,uMid,.18+.14*air);
    else color=mix(soot,uHigh,.21+.35*sunlight);
    return vec4(color,weight);
  }
`,Ke=e=>`
  void main(){
    vec3 ray=normalize(vBack-vEye);
    vec3 inv=1./(ray+vec3(.000001));
    vec3 nearFace=min((-1.-vEye)*inv,(1.-vEye)*inv);
    float start=max(0.,max(nearFace.x,max(nearFace.y,nearFace.z)));
    float finish=length(vBack-vEye);
    float viewRate=max(.00001,-(modelViewMatrix*vec4(ray,0.)).z);
    float occluder=finish+1.;
    if(uSoftDistance>0.){
      float z=texelFetch(uParticleDepth,ivec2(gl_FragCoord.xy),0).r;
      occluder=particleDistance(z)/viewRate;
      finish=min(finish,occluder);
    }
    if(finish<=start)discard;
    float stride=(finish-start)/${e}.;
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    float t=start+stride*(.28+.44*jitter);
    float extinction=stride*6.4*uDensity*uEnv;
    vec3 sun=normalize(vec3(-.69,.84,.38));
    vec4 volume=vec4(0.);
    float surface=finish;
    for(int i=0;i<${e};i++,t+=stride){
      vec4 cloud=sampleCloud(vEye+ray*t,sun);
      if(cloud.a<=0.)continue;
      float contact=smoothstep(.0,max(.0001,uSoftDistance),(occluder-t)*viewRate);
      float absorb=1.-exp(-cloud.a*extinction*contact);
      if(absorb>.001)surface=min(surface,t);
      volume+=(1.-volume.a)*absorb*vec4(cloud.rgb,1.);
      if(volume.a>.986)break;
    }
    if(volume.a<.004)discard;
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(vEye+ray*surface,1.);
    #ifdef USE_REVERSED_DEPTH_BUFFER
      gl_FragDepth=clip.z/clip.w;
    #else
      gl_FragDepth=.5+.5*clip.z/clip.w;
    #endif
    gl_FragColor=vec4(volume.rgb/volume.a,volume.a);
  }`,Ae=[22,15,10,6].map((e,o)=>({samples:e,vertex:qe,fragment:Le+Ye(o<2)+Ke(e)}));var he;function Qe(e){if(!he){let o=new Uint8Array(131072),a=1554085929;for(let i=0;i<o.length;i++)a^=a<<13,a^=a>>>17,a^=a<<5,o[i]=a>>>24;he=new e.Data3DTexture(o,32,32,32),he.format=e.RGBAFormat,he.minFilter=he.magFilter=e.LinearFilter,he.wrapS=he.wrapT=he.wrapR=e.RepeatWrapping,he.unpackAlignment=1}return he.clone()}function He(e,o){let{T:a,lod:i}=e,r=T(e),v=Qe(a),l={steam:1,dust:2,haze:3}[o.medium]??0,{samples:s,vertex:u,fragment:m}=Ae[i],n=Math.max(.1,o.height||o.rise),t={...P(e),uCloud:{value:v},uRim:{value:o.rimGlow},uTurbulence:{value:o.turbulence},uDrift:{value:new a.Vector2},uDensity:{value:o.density*[1,.68,.85,.39][l]},uMedium:{value:l},uFrequency:{value:2.41+.082*o.puffCount},uParticleDepth:{value:null},uParticleProjection:{value:new a.Vector4},uSoftDistance:{value:0}},c=e.material({vertex:u,fragment:m,uniforms:t,side:a.BackSide,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:a.NormalBlending});c.userData.volumeSamples=s,c.onBeforeRender=(g,S,G)=>{let I=Ge(g,G,t.uParticleDepth,t.uParticleProjection);t.uSoftDistance.value=I?.16:0};let f=new a.BoxGeometry(2,2,2);f.computeBoundingBox(),f.computeBoundingSphere();let d=r.mesh("volume-plume",f,c,3);d.frustumCulled=!0;let h={position:[0,0,0],color:e.palette[1],distance:o.radius*2.7,intensity:0};function p(g,{wx:S=0,wz:G=0}={}){let{p:I,t:O,env:N}=k(g,e,o);d.visible=N>1e-4;let L=1-Math.pow(1-I,o.speed),X=.27+.73*j(0,.61,L),C=j(0,.77,L),A=o.radius*X,E=n*(.13+.37*C),x=j(.45,1,L);d.scale.set(A,E,A),d.position.y=E+x*n*.22,t.uDrift.value.set(S,G).multiplyScalar(.121*C).clampLength(0,.32),t.uTime.value=O*o.speed,t.uPhase.value=L,t.uEnv.value=N*(1-.83*x),!l&&N>0&&(h.position[1]=d.position.y-.57*E,h.intensity=2.3*o.density*N*(1-j(.33,.86,L)),e.emitLight(h))}return p(0),{update:p,dispose:()=>r.dispose()}}He.handlesMedium=!0;F({...V("blk-volume-plume"),build:He});F({...V("blk-water-splash"),build(e,o){let a=T(e),i=e.T,r=Math.max(16,Math.round(44*e.lodFactor)),v=Math.max(4,Math.round(10*e.lodFactor)),l=new i.CylinderGeometry(1,.55,1,r,v,!0).translate(0,.5,0),s={...P(e),uRadius:{value:o.radius},uHeight:{value:o.height},uLobes:{value:o.crownLobes}};s.uIntensity.value=o.intensity;let u=y(e,{uniforms:s,vertex:`
        uniform float uPhase, uRadius, uHeight, uLobes;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float a = uv.x * 6.2831853;
          float rise = sin(sat(uPhase) * 3.14159265);
          float lobe = 0.72 + 0.38 * pow(abs(cos(a * uLobes * 0.5)), 2.0);
          float rad = uRadius * (0.35 + 0.75 * smoothstep(0.0, 0.75, uPhase)) * mix(0.6, 1.15, uv.y);
          vec3 p = vec3(position.x * rad, position.y * uHeight * rise * lobe, position.z * rad);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float fres = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
          float n = fbm(vec2(vUv.x * 8.0, vUv.y * 4.0 - uTime * 3.0) + uSeed);
          float foam = smoothstep(0.45, 0.92, vUv.y * 0.7 + n * 0.5);
          vec3 col = rampPalette(sat(fres * 0.5 + foam * 0.6), uShadow, uMid, uHigh);
          float alpha = sat((0.3 + 0.55 * fres + 0.5 * foam) * (1.0 - smoothstep(0.75, 1.0, uPhase)) * uEnv);
          gl_FragColor = vec4(col * uIntensity, alpha);
        }
      `});a.mesh("splash-crown",l,u,4);let m=new i.PlaneGeometry(2,2).rotateX(-Math.PI*.5),n=y(e,{uniforms:s,vertex:`
        uniform float uPhase, uRadius;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          float r = uRadius * (0.5 + 1.1 * smoothstep(0.0, 0.85, uPhase));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * r, 0.04, position.z * r, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        ${M}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if(r > 1.0) discard;
          float ring = exp(-pow((r - 0.72) * 8.0, 2.0)) + exp(-pow((r - 0.44) * 10.0, 2.0)) * 0.6;
          float n = fbm(p * 4.5 - uTime * 2.0 + uSeed);
          vec3 col = rampPalette(sat(ring + n * 0.3), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((ring + n * 0.25 * (1.0 - r)) * uEnv));
        }
      `});a.mesh("splash-foam",m,n,3);let t=Math.max(8,Math.round(o.dropletCount*e.lodFactor)),c=e.geo.seededArray(t,4,e.jumpRng(181)),f=e.geo.instancedPlane({count:t,attributes:{aSeed:[c,4]}}),d=y(e,{uniforms:s,vertex:`
        uniform float uPhase, uRadius, uHeight;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        ${ne}
        void main(){
          vUv = uv;
          float a = aSeed.x * 6.2831853;
          float t = sat(uPhase * (0.9 + 0.4 * aSeed.y));
          float vRad = uRadius * (0.6 + 0.9 * aSeed.z);
          float vUp = uHeight * (1.4 + 0.9 * aSeed.w);
          vec3 p = vec3(cos(a) * vRad * t, max(0.03, vUp * t - 4.9 * t * t * 0.65), sin(a) * vRad * t);
          vec3 vel = vec3(cos(a) * vRad, vUp - 9.8 * t * 0.65, sin(a) * vRad);
          vFade = (1.0 - smoothstep(0.65, 1.0, t)) * smoothstep(0.0, 0.06, t);
          float sz = 0.05 + 0.06 * aSeed.z;
          gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.65, sz * 1.9);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vFade;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.6);
          vec3 col = rampPalette(0.45 + 0.55 * vFade, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});return a.mesh("splash-spray",f,d,6),{update(h){let p=k(h,e,o,"once");s.uTime.value=p.t,s.uPhase.value=p.p,s.uEnv.value=p.env},dispose:()=>a.dispose()}}});F({...V("blk-ice-ribbons"),build(e,o){let a=T(e),i=e.T,r=Math.max(1,Math.round(o.ribbonCount*e.lodFactor)),v=Math.max(12,Math.round(36*e.lodFactor)),l={...P(e),uLength:{value:o.length},uRadius:{value:o.radius}};l.uIntensity.value=o.intensity;let s=[],u=[],m=[],n=[],t=0;for(let X=0;X<r;X++){let C=X/r*Math.PI*2;for(let A=0;A<=v;A++){let E=A/v,x=C+E*Math.PI*2.4,Q=o.radius*(.35+.65*Math.sin(E*Math.PI)),J=Math.cos(x)*Q,Y=1+Math.sin(x)*Q*.75,ee=-o.length*.45+E*o.length,oe=.14*(1-.45*E)+.04,te=-Math.sin(x),re=Math.cos(x);s.push(J-te*oe,Y-re*oe,ee,J+te*oe,Y+re*oe,ee),u.push(Math.cos(x),Math.sin(x),.2,Math.cos(x),Math.sin(x),-.2),m.push(E,0,E,1)}n.push(...e.geo.stripIndices(v,t)),t+=(v+1)*2}let c=e.geo.buildGeometry({position:[s,3],normal:[u,3],uv:[m,2]},n),f=y(e,{uniforms:l,vertex:`
        uniform float uPhase;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float grow = smoothstep(0.0, 0.45, uPhase);
          vec3 p = position;
          p.z = mix(-2.0, position.z, grow);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uPhase, uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float fres = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
          float facet = abs(sin(vUv.x * 24.0)) * 0.35 + fres * 0.75;
          float reveal = step(vUv.x, smoothstep(0.0, 0.55, uPhase) * 1.05);
          vec3 col = rampPalette(sat(facet), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((0.45 + 0.55 * fres) * reveal * uEnv));
        }
      `}),d=new i.Group;d.rotation.order="YXZ",d.rotation.y=(o.yaw??63)*fe,d.rotation.x=(o.pitch??0)*fe,a.add(d),a.mesh("ice-ribbons",c,f,4,d);let h=Math.max(2,Math.round(o.spearCount*e.lodFactor)),p=pe(e,3.6,191),g=e.geo.seededArray(h,4,e.jumpRng(193)),S=e.geo.instancedFromOwned(p,h,{aSeed:[g,4]}),G=y(e,{uniforms:l,blending:i.NormalBlending,depthWrite:!0,vertex:`
        uniform float uPhase, uLength, uRadius;
        attribute vec4 aSeed;
        varying vec3 vNorm, vView;
        varying float vTip;
        void main(){
          float thrust = smoothstep(0.06 + aSeed.x * 0.16, 0.40 + aSeed.x * 0.18, uPhase);
          float a = aSeed.y * 6.2831853;
          float rad = uRadius * (0.25 + 0.8 * aSeed.z);
          vec3 base = vec3(cos(a) * rad, 1.0 + sin(a) * rad * 0.65, -uLength * 0.4 + thrust * uLength * (0.62 + 0.42 * aSeed.w));
          float sz = (0.12 + 0.15 * aSeed.w) * smoothstep(0.0, 0.25, thrust);
          vec3 local = vec3(position.x * sz * 0.72, position.z * sz * 0.72, position.y * sz * 2.1);
          vTip = sat(position.y * 0.4 + 0.5);
          vec3 wp = base + local;
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(wp, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec3 vNorm, vView;
        varying float vTip;
        ${M}
        void main(){
          float fres = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
          float spec = pow(sat(dot(normalize(vNorm), normalize(vec3(0.4, 0.8, 0.4)))), 6.0);
          float tipHot = pow(vTip, 2.2);
          vec3 col = rampPalette(sat(0.35 + fres * 0.45 + spec * 0.6 + tipHot * 0.35), uShadow, uMid, uHigh);
          col = mix(col, vec3(0.96, 0.99, 1.0) * 1.45, sat(tipHot * 0.78 + spec * 0.35));
          gl_FragColor = vec4(col * uIntensity, sat((0.84 + 0.16 * fres) * uEnv));
        }
      `});a.mesh("ice-spears",S,G,5,d);let I=Math.max(4,Math.round(h*2*e.lodFactor)),O=e.geo.seededArray(I,4,e.jumpRng(197)),N=e.geo.instancedPlane({count:I,attributes:{aSeed:[O,4]}}),L=y(e,{uniforms:l,vertex:`
        uniform float uTime, uPhase, uLength, uRadius;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        ${ne}
        void main(){
          vUv = uv;
          float thrust = fract(aSeed.x + uPhase * (1.8 + 0.8 * aSeed.y));
          float a = aSeed.z * 6.2831853;
          float rad = uRadius * (0.2 + 0.95 * aSeed.w);
          vec3 p = vec3(cos(a) * rad, 1.0 + sin(a) * rad * 0.7, -uLength * 0.45 + thrust * uLength * 1.15);
          vFade = sin(thrust * 3.14159265) * smoothstep(0.05, 0.2, uPhase) * (1.0 - smoothstep(0.82, 1.0, uPhase));
          float sz = 0.04 + 0.04 * aSeed.y;
          gl_Position = projectionMatrix * streakMV(p, vec3(0.0, 0.0, 1.0), position.xy, sz * 0.45, sz * 9.5);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vFade;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-d.x * d.x * 8.0) * exp(-d.y * d.y * 2.2);
          vec3 col = mix(uMid, vec3(0.95, 0.99, 1.0) * 1.5, m);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});return a.mesh("ice-speed-lines",N,L,6,d),{update(X){let C=k(X,e,o,"once");l.uTime.value=C.t,l.uPhase.value=C.p,l.uEnv.value=C.env},dispose:()=>a.dispose()}}});F({...V("blk-ground-wave"),build(e,o){let a=T(e),i=e.T,r=Math.max(16,Math.round(48*e.lodFactor)),v=Math.max(6,Math.round(14*e.lodFactor)),l={...P(e),uMaxR:{value:o.maxRadius},uBand:{value:o.bandWidth},uHeight:{value:o.height},uLobes:{value:o.lobes}};l.uIntensity.value=o.intensity;let s=new i.RingGeometry(.15,1,r,v).rotateX(-Math.PI*.5),u=y(e,{uniforms:l,vertex:`
        uniform float uPhase, uMaxR, uBand, uHeight, uLobes;
        varying vec2 vPosXZ;
        varying float vDist;
        void main(){
          float front = 0.25 + (uMaxR - 0.25) * (1.0 - pow(1.0 - sat(uPhase), 2.1));
          float r = length(position.xz);
          float a = atan(position.z, position.x);
          float lobe = 1.0 + 0.14 * sin(a * uLobes + uPhase * 4.0);
          float worldR = r * uMaxR * lobe;
          float dFront = abs(worldR - front) / max(0.1, uBand);
          float crest = exp(-dFront * dFront * 2.2);
          vDist = (worldR - front) / max(0.1, uBand);
          vec3 p = vec3(position.x * uMaxR * lobe, 0.04 + crest * uHeight * (1.0 - uPhase * 0.4), position.z * uMaxR * lobe);
          vPosXZ = p.xz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vPosXZ;
        varying float vDist;
        ${M}
        void main(){
          float n = fbm(vPosXZ * 1.4 - normalize(vPosXZ + 0.001) * uTime * 2.0 + uSeed);
          float frontGlow = exp(-vDist * vDist * 2.8);
          float wake = smoothstep(-2.4, 0.15, vDist) * (1.0 - smoothstep(0.15, 0.85, vDist));
          float ragged = smoothstep(0.18, 0.85, wake * (0.65 + 0.65 * n));
          vec3 col = rampPalette(sat(frontGlow * 0.85 + n * 0.25), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((frontGlow * 0.8 + ragged * 0.7) * uEnv));
        }
      `});return a.mesh("ground-wave",s,u,3),{update(m,n={}){let t=k(m,e,o,"once");l.uTime.value=t.t,l.uPhase.value=t.p,l.uEnv.value=t.env;let c=.25+(o.maxRadius-.25)*(1-(1-t.p)**2.1);n.mist?.wave(e.group,c,t.env*Math.min(1,o.intensity))},dispose:()=>a.dispose()}}});F({...V("blk-ground-crack"),build(e,o){let a=T(e),i=e.T,r=e.jumpRng(201),v=Math.max(3,Math.round(o.branches*e.lodFactor)),l=Math.max(8,Math.round(20*e.lodFactor)),s=[],u=[],m=[],n=0;for(let p=0;p<v;p++){let g=p/v*Math.PI*2+(r()-.5)*.38,S=o.radius*(.65+.35*r()),G=0,I=0,O=g;for(let N=0;N<=l;N++){let L=N/l,X=S/l;O+=(r()-.5)*.55,N>0&&(G+=Math.cos(O)*X,I+=Math.sin(O)*X);let C=-Math.sin(O),A=Math.cos(O),E=o.crackWidth*(1-L*.72)*Math.min(1,L*5+.25);s.push(G-C*E,.04,I-A*E,G+C*E,.04,I+A*E),u.push(L,0,L,1)}m.push(...e.geo.stripIndices(l,n)),n+=(l+1)*2}let t=e.geo.buildGeometry({position:[s,3],uv:[u,2]},m),c={...P(e),uHeat:{value:o.glowHeat},uFadeTail:{value:o.fadeTail?1:0},uRadius:{value:o.radius}};c.uIntensity.value=o.glowHeat;let f=y(e,{uniforms:c,vertex:`
        varying vec2 vUv;
        void main(){
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uFadeTail, uSeed;
        varying vec2 vUv;
        ${M}
        void main(){
          float etch = smoothstep(0.0, 0.35, uPhase) * 1.08;
          float reveal = 1.0 - smoothstep(etch - 0.08, etch, vUv.x);
          if(reveal <= 0.005) discard;
          float across = 1.0 - abs(vUv.y - 0.5) * 2.0;
          float n = fbm(vec2(vUv.x * 10.0, vUv.y * 4.0) + uSeed);
          float fissure = pow(sat(across), 1.6);
          float pulse = 0.8 + 0.2 * sin(uTime * 4.5 - vUv.x * 8.0);
          float fade = uFadeTail > 0.5 ? uEnv : smoothstep(0.0, 0.08, uPhase);
          vec3 col = rampPalette(sat(fissure * 0.85 + n * 0.2), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity * pulse, sat(fissure * reveal * fade));
        }
      `});a.mesh("ground-cracks",t,f,4);let d=new i.PlaneGeometry(2,2).rotateX(-Math.PI*.5),h=y(e,{uniforms:c,blending:i.NormalBlending,vertex:`
        uniform float uRadius;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * uRadius, 0.035, position.z * uRadius, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uPhase, uEnv, uFadeTail, uSeed;
        varying vec2 vUv;
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if(r > 1.0) discard;
          float n = fbm(p * 4.0 + uSeed);
          float fade = uFadeTail > 0.5 ? uEnv : smoothstep(0.0, 0.1, uPhase);
          float alpha = exp(-r * r * 3.2) * (0.45 + 0.35 * n) * fade;
          gl_FragColor = vec4(uShadow * 0.25, sat(alpha));
        }
      `});return a.mesh("ground-scorch",d,h,2),{update(p){let g=k(p,e,o,"once");c.uTime.value=g.t,c.uPhase.value=g.p,c.uEnv.value=g.env},dispose:()=>a.dispose()}}});F({...V("blk-crater-burst"),build(e,o){let a=T(e),i=e.T,r={...P(e),uRadius:{value:o.radius},uBlastH:{value:o.blastHeight}};r.uIntensity.value=o.intensity;let v=new i.PlaneGeometry(2,2).rotateX(-Math.PI*.5),l=y(e,{uniforms:r,vertex:`
        uniform float uPhase, uRadius;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          float r = uRadius * (0.45 + 0.65 * smoothstep(0.0, 0.22, uPhase));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * r, 0.04, position.z * r, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        ${M}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if(r > 1.0) discard;
          float n = fbm(p * 5.0 + uSeed);
          float rim = exp(-pow((r - 0.72) * 8.0, 2.0));
          float core = exp(-r * r * 5.0) * (1.0 - smoothstep(0.25, 0.85, uPhase));
          vec3 col = rampPalette(sat(core + rim * 0.65 + n * 0.15), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((rim * 0.8 + core) * uEnv));
        }
      `});a.mesh("crater-rim",v,l,3);let s=Math.max(12,Math.round(28*e.lodFactor)),u=new i.CylinderGeometry(.95,.42,1,s,8,!0).translate(0,.5,0),m=y(e,{uniforms:r,vertex:`
        uniform float uPhase, uRadius, uBlastH;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float pop = smoothstep(0.0, 0.18, uPhase) * (1.0 - smoothstep(0.55, 0.96, uPhase));
          float rad = uRadius * 0.58 * (0.65 + 0.55 * pop);
          float h = uBlastH * smoothstep(0.0, 0.25, uPhase) * (1.0 - 0.35 * smoothstep(0.6, 1.0, uPhase));
          vec3 p = vec3(position.x * rad, position.y * h, position.z * rad);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float n = fbm(vec2(vUv.x * 6.0, vUv.y * 5.0 - uTime * 5.0) + uSeed);
          float vFade = smoothstep(0.0, 0.12, vUv.y) * (1.0 - smoothstep(0.6, 1.0, vUv.y));
          float heat = sat((1.0 - vUv.y * 0.65) + n * 0.25);
          vec3 col = rampPalette(heat, uShadow, uMid, uHigh);
          float alpha = vFade * smoothstep(0.2, 0.85, n + 0.3) * (1.0 - smoothstep(0.5, 0.95, uPhase)) * uEnv;
          gl_FragColor = vec4(col * uIntensity, sat(alpha));
        }
      `});a.mesh("crater-blast-column",u,m,5);let n=Math.max(4,Math.round(o.rockCount*e.lodFactor)),t=pe(e,1.2,211),c=e.geo.seededArray(n,4,e.jumpRng(213)),f=e.geo.instancedFromOwned(t,n,{aSeed:[c,4]}),d=y(e,{uniforms:r,blending:i.NormalBlending,depthWrite:!0,vertex:`
        uniform float uTime, uPhase, uRadius, uBlastH;
        attribute vec4 aSeed;
        varying vec3 vNorm;
        varying float vHeat;
        void main(){
          float a = aSeed.x * 6.2831853;
          float t = uTime;
          float vRad = uRadius * (0.7 + 1.2 * aSeed.y);
          float vUp = uBlastH * (1.2 + 1.1 * aSeed.z);
          float spin = t * (3.0 + 5.0 * aSeed.w);
          float c = cos(spin), s = sin(spin);
          float sz = (0.12 + 0.16 * aSeed.w) * (1.0 - smoothstep(0.75, 1.0, uPhase));
          vec3 lp = position * sz;
          lp = vec3(lp.x * c - lp.y * s, lp.x * s + lp.y * c, lp.z);
          vec3 center = vec3(cos(a) * vRad * t, max(0.08, vUp * t - 4.9 * t * t), sin(a) * vRad * t);
          vNorm = normalize(normalMatrix * normal);
          vHeat = 1.0 - smoothstep(0.15, 0.75, uPhase);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(center + lp, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uLook;
        varying vec3 vNorm;
        varying float vHeat;
        ${M}
        void main(){
          float ndl = sat(dot(normalize(vNorm), normalize(vec3(-0.4, 0.85, 0.4))) * 0.6 + 0.4);
          vec3 rock = mix(uShadow * 0.45, uMid * 0.65, ndl) + uHigh * vHeat * 0.45;
          gl_FragColor = vec4(rock, sat(uEnv));
        }
      `});a.mesh("crater-rocks",f,d,4);let h="#"+new i.Color(e.palette[2]).getHexString();return{update(p){let g=k(p,e,o,"once");r.uTime.value=g.t,r.uPhase.value=g.p,r.uEnv.value=g.env;let S=j(.02,.12,g.p)*(1-j(.2,.8,g.p));S>.01&&e.emitLight({color:h,position:[0,1.1,0],intensity:6.5*S,distance:10})},dispose:()=>a.dispose()}}});F({...V("blk-fracture-debris"),build(e,o){let a=T(e),i=e.T,r=Math.max(4,Math.round(o.count*e.lodFactor)),v=pe(e,1.4,221),l=e.geo.seededArray(r,4,e.jumpRng(223)),s=e.geo.instancedFromOwned(v,r,{aSeed:[l,4]}),u={...P(e),uRadius:{value:o.radius},uBlast:{value:o.blastSpeed},uLevitate:{value:o.levitate},uSize:{value:o.shardSize},uSpin:{value:o.spinRate},uGravity:{value:-9.81},uVortexPos:{value:new i.Vector3(0,1.5,0)},uVortexStrength:{value:0}},m=y(e,{uniforms:u,blending:i.NormalBlending,depthWrite:!0,vertex:`
        uniform float uTime, uPhase, uRadius, uBlast, uLevitate, uSize, uSpin, uGravity, uVortexStrength;
        uniform vec3 uVortexPos;
        attribute vec4 aSeed;
        varying vec3 vNorm;
        varying float vRim;
        void main(){
          float a = aSeed.x * 6.2831853;
          float r0 = uRadius * (0.2 + 0.8 * aSeed.y);
          vec3 p0 = vec3(cos(a) * r0, 0.15 + 0.4 * aSeed.z, sin(a) * r0);
          vec3 dir = normalize(vec3(cos(a), 0.7 + 0.9 * aSeed.w, sin(a)));
          float t = uTime;
          // Ballistic path
          vec3 pBall = p0 + dir * (uBlast * (0.5 + 0.6 * aSeed.z)) * t + vec3(0.0, 0.5 * uGravity * t * t, 0.0);
          if(pBall.y < 0.08) pBall.y = 0.08;
          // Levitated / vortex orbital path
          float isLev = step(aSeed.w, uLevitate + clamp(uVortexStrength * 0.25, 0.0, 0.75));
          float orbitA = a + t * (1.2 + uVortexStrength * 0.8);
          float orbitR = mix(r0, max(0.35, r0 * 0.65), smoothstep(0.0, 0.6, uPhase));
          vec3 pOrbit = uVortexPos + vec3(cos(orbitA) * orbitR, (aSeed.z - 0.3) * 1.4 + sin(t * 2.2 + aSeed.x * 8.0) * 0.25, sin(orbitA) * orbitR);
          vec3 center = mix(pBall, pOrbit, isLev);
          float ang = t * uSpin * (0.5 + aSeed.y);
          float c = cos(ang), s = sin(ang);
          float sz = uSize * (0.65 + 0.7 * aSeed.z) * (1.0 - smoothstep(0.84, 1.0, uPhase));
          vec3 lp = position * sz;
          lp = vec3(lp.x * c - lp.z * s, lp.y, lp.x * s + lp.z * c);
          vNorm = normalize(normalMatrix * normal);
          vRim = isLev;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(center + lp, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uLook;
        varying vec3 vNorm;
        varying float vRim;
        ${M}
        void main(){
          float ndl = sat(dot(normalize(vNorm), normalize(vec3(-0.35, 0.85, 0.45))) * 0.65 + 0.35);
          vec3 col = mix(uShadow * 0.55, uMid, ndl) + uHigh * (0.15 + 0.35 * vRim);
          gl_FragColor = vec4(col, sat(uEnv));
        }
      `});a.mesh("fracture-debris",s,m,4);let n=ye(e,.8);return{update(t){let c=k(t,e,o,"once");u.uTime.value=c.t,u.uPhase.value=c.p,u.uEnv.value=c.env;let f=n();if(u.uGravity.value=f.gravity?.[1]??-9.81,f.vortex){let d=f.vortex.position??[0,1.5,0];u.uVortexPos.value.set(d[0],d[1],d[2]),u.uVortexStrength.value=f.vortex.strength??1}else u.uVortexStrength.value=0},dispose:()=>a.dispose()}}});F({...V("blk-vortex-singularity"),build(e,o){let a=T(e),i=e.T,r=Math.max(12,Math.round(32*e.lodFactor)),v={...P(e),uCoreR:{value:o.coreRadius},uHaloR:{value:o.haloRadius},uSwirl:{value:o.swirlSpeed}};v.uIntensity.value=o.intensity;let l=new i.SphereGeometry(1,r,Math.max(8,Math.round(r*.75))),s=y(e,{uniforms:v,blending:i.NormalBlending,depthWrite:!0,vertex:`
        uniform float uPhase, uCoreR;
        varying vec3 vNorm, vView;
        void main(){
          float grow = smoothstep(0.0, 0.22, uPhase) * (1.0 - smoothstep(0.86, 1.0, uPhase));
          float r = uCoreR * (0.3 + 0.75 * grow);
          vec3 p = position * r + vec3(0.0, 1.4, 0.0);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float ndv = abs(dot(normalize(vNorm), normalize(vView)));
          float rim = pow(1.0 - ndv, 4.4);
          float razor = pow(1.0 - ndv, 8.5);
          vec3 abyss = vec3(0.004, 0.004, 0.008);
          vec3 einsteinRim = mix(uMid * 0.9, vec3(1.0, 0.99, 1.0) * 2.4, sat(razor * 1.4));
          vec3 col = mix(abyss, einsteinRim * uIntensity, sat(rim * 1.15));
          gl_FragColor = vec4(col, sat((0.97 + 0.03 * rim) * uEnv));
        }
      `});a.mesh("vortex-core",l,s,4);let u=new i.PlaneGeometry(2,2),m=y(e,{uniforms:v,vertex:`
        uniform float uPhase, uHaloR;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          float r = uHaloR * (0.55 + 0.55 * smoothstep(0.0, 0.3, uPhase));
          vec3 p = vec3(position.x * r, 1.4 + position.y * r * 0.36, position.y * r * 0.93);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSwirl, uSeed;
        varying vec2 vUv;
        ${M}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if(r > 1.0) discard;
          float a = atan(p.y, p.x);
          float swirlA = a + 4.2 / max(0.16, r) - uTime * uSwirl * 3.1;
          float n = fbm(vec2(cos(swirlA) * r * 3.4, sin(swirlA) * r * 3.4) + uSeed);
          float spiralWave = smoothstep(0.28, 0.92, sin(swirlA * 3.0 + n * 2.2) * 0.5 + 0.5);
          float ring = exp(-pow((r - 0.52) * 5.2, 2.0)) * (0.35 + 0.85 * spiralWave);
          float einstein = exp(-pow((r - 0.28) * 14.0, 2.0));
          float doppler = 0.65 + 0.35 * cos(a - 0.8);
          vec3 indigo = mix(uShadow * 0.55, vec3(0.14, 0.18, 0.42), 0.5);
          vec3 silverWhite = mix(uHigh, vec3(0.95, 0.97, 1.0) * 1.45, 0.65);
          vec3 col = mix(indigo, silverWhite, sat(spiralWave * 0.72 + einstein * 0.95));
          col = mix(col, vec3(1.0, 0.99, 1.0) * 1.9, einstein * 0.85);
          float alpha = sat((ring + einstein * 1.15) * doppler * (1.0 - smoothstep(0.84, 1.0, r)) * uEnv);
          gl_FragColor = vec4(col * uIntensity, alpha);
        }
      `});a.mesh("vortex-halo",u,m,5);let n=Math.max(6,Math.round(o.wispCount*e.lodFactor)),t=e.geo.seededArray(n,4,e.jumpRng(231)),c=e.geo.instancedPlane({count:n,attributes:{aSeed:[t,4]}}),f=y(e,{uniforms:v,vertex:`
        uniform float uTime, uCoreR, uHaloR, uSwirl;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        ${ne}
        void main(){
          vUv = uv;
          float life = fract(aSeed.x + uTime * (0.55 + 0.5 * aSeed.y));
          float r = mix(uHaloR * 1.15, uCoreR * 0.8, life);
          float a = aSeed.z * 6.2831853 + life * uSwirl * 3.5;
          float y = 1.4 + (aSeed.w - 0.5) * 1.4 * (1.0 - life);
          vec3 p = vec3(cos(a) * r, y, sin(a) * r);
          vec3 vel = normalize(vec3(-sin(a) * r - cos(a) * 0.8, (1.4 - y) * 0.5, cos(a) * r - sin(a) * 0.8));
          vFade = sin(life * 3.14159265);
          float sz = 0.05 + 0.06 * aSeed.y;
          gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.6, sz * 3.2);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vFade;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.6);
          vec3 col = rampPalette(vFade, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});a.mesh("vortex-wisps",c,f,6);let d="#"+new i.Color(e.palette[1]).getHexString();return{update(h){let p=k(h,e,o,"once");v.uTime.value=p.t,v.uPhase.value=p.p,v.uEnv.value=p.env;let g=j(.65,.82,p.p)*(1-j(.86,1,p.p));p.env>.02&&e.emitLight({color:d,position:[0,1.4,0],intensity:4*p.env,distance:10}),o.postStrength>0&&g>.01&&e.emitPost({whiteout:o.postStrength*.4*g,bloomSpike:o.postStrength*2.4*g,exposureBoost:1+o.postStrength*.6*g})},dispose:()=>a.dispose()}}});F({...V("blk-shockwave-ring"),build(e,o){let a=T(e),i=e.T,r=Math.max(16,Math.round(48*e.lodFactor)),v=Math.max(8,Math.round(14*e.lodFactor)),l={...P(e),uMaxR:{value:o.maxRadius},uTubeR:{value:o.tubeRadius}};l.uIntensity.value=o.intensity;let s=new i.Group;s.position.set(0,1.2,0),s.rotation.set(o.tiltX*fe,0,o.tiltZ*fe),a.add(s);let u=new i.TorusGeometry(1,.12,v,r),m=y(e,{uniforms:l,vertex:`
        uniform float uPhase, uMaxR, uTubeR;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float expand = 0.15 + 0.85 * (1.0 - pow(1.0 - sat(uPhase), 2.8));
          float r = uMaxR * expand;
          float thick = uTubeR * (1.2 - 0.7 * sat(uPhase));
          // Re-extrude torus ring smoothly around unit circle
          vec3 ringPos = normalize(vec3(position.x, position.y, 0.0));
          vec3 offset = position - ringPos;
          vec3 p = ringPos * r + offset * (thick / 0.12);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float fres = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
          float ripple = 0.75 + 0.25 * sin(vUv.x * 37.699 - uTime * 8.0);
          float fade = (1.0 - smoothstep(0.45, 1.0, uPhase)) * smoothstep(0.0, 0.06, uPhase);
          vec3 col = rampPalette(sat(fres * 0.7 + 0.3), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((0.4 + 0.6 * fres) * ripple * fade * uEnv));
        }
      `});a.mesh("shockwave-torus",u,m,5,s);let n=new i.PlaneGeometry(2,2),t=y(e,{uniforms:l,vertex:`
        uniform float uPhase, uMaxR;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          float r = uMaxR * (0.2 + 0.9 * (1.0 - pow(1.0 - sat(uPhase), 2.8)));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * r, 0.0, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uPhase, uEnv, uIntensity, uLook;
        varying vec2 vUv;
        ${M}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float ring = exp(-pow((r - 0.85) * 12.0, 2.0));
          float fade = 1.0 - smoothstep(0.4, 1.0, uPhase);
          vec3 col = rampPalette(ring, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(ring * 0.75 * fade * uEnv));
        }
      `});return a.mesh("shockwave-mach-disc",n,t,4,s),{update(c){let f=k(c,e,o,"once");l.uTime.value=f.t,l.uPhase.value=f.p,l.uEnv.value=f.env},dispose:()=>a.dispose()}}});F({...V("blk-aura-halo"),build(e,o){let a=T(e),i=e.T,r=Math.max(14,Math.round(32*e.lodFactor)),v=Math.max(6,Math.round(12*e.lodFactor)),l={...P(e),uRadius:{value:o.radius},uHeight:{value:o.height},uRise:{value:o.riseSpeed}};l.uIntensity.value=o.intensity;let s=new i.CylinderGeometry(1.18,.85,1,r,v,!0).translate(0,.5,0),u=y(e,{uniforms:l,vertex:`
        uniform float uTime, uRadius, uHeight, uRise;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float flare = 1.0 + 0.1 * sin(uv.y * 8.0 - uTime * uRise * 4.0 + uv.x * 12.566);
          vec3 p = vec3(position.x * uRadius * flare, position.y * uHeight, position.z * uRadius * flare);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook, uRise, uSeed;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float fres = pow(1.0 - abs(dot(normalize(vNorm), normalize(vView))), 1.5);
          float n = fbm(vec2(vUv.x * 7.0, vUv.y * 4.5 - uTime * uRise * 2.2) + uSeed);
          float streaks = smoothstep(0.25, 0.85, n + 0.25 * sin(vUv.x * 24.0 + n * 3.0));
          float vFade = smoothstep(0.0, 0.18, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
          vec3 col = rampPalette(sat(1.0 - vUv.y * 0.6 + n * 0.25), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(streaks * vFade * (0.45 + 0.65 * fres) * uEnv));
        }
      `});a.mesh("aura-cylinder",s,u,4);let m=Math.max(4,Math.round(o.wispCount*e.lodFactor)),n=e.geo.seededArray(m,4,e.jumpRng(241)),t=e.geo.instancedPlane({count:m,attributes:{aSeed:[n,4]}}),c=y(e,{uniforms:l,vertex:`
        uniform float uTime, uRadius, uHeight, uRise;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        ${ne}
        void main(){
          vUv = uv;
          float h = fract(aSeed.x + uTime * uRise * (0.32 + 0.25 * aSeed.y));
          float a = aSeed.z * 6.2831853 + uTime * 0.7;
          float r = uRadius * (0.7 + 0.45 * aSeed.w);
          vec3 p = vec3(cos(a) * r, h * uHeight, sin(a) * r);
          vFade = sin(h * 3.14159265);
          float sz = 0.06 + 0.06 * aSeed.w;
          gl_Position = projectionMatrix * streakMV(p, vec3(0.0, 1.0, 0.0), position.xy, sz * 0.65, sz * 2.8);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vFade;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.6);
          vec3 col = rampPalette(vFade, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});return a.mesh("aura-wisps",t,c,5),{update(f){let d=k(f,e,o,"loop");l.uTime.value=d.t,l.uPhase.value=d.p,l.uEnv.value=d.env},dispose:()=>a.dispose()}}});F({...V("blk-dust-shaft"),build(e,o){let a=T(e),i=e.T,r=Math.max(12,Math.round(28*e.lodFactor)),v={...P(e),uRadius:{value:o.radius},uHeight:{value:o.height}};v.uIntensity.value=o.intensity;let l=new i.Group;l.rotation.z=o.tilt*fe,a.add(l);let s=new i.CylinderGeometry(.45,1.25,1,r,4,!0).translate(0,.5,0),u=y(e,{uniforms:v,vertex:`
        uniform float uRadius, uHeight;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          vec3 p = vec3(position.x * uRadius, position.y * uHeight, position.z * uRadius);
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
        ${M}
        void main(){
          float softEdge = pow(abs(dot(normalize(vNorm), normalize(vView))), 1.45);
          float rays = 0.65 + 0.35 * sin(vUv.x * 25.1327 + uTime * 0.4 + uSeed);
          float vFade = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.65, 1.0, vUv.y));
          vec3 col = rampPalette(sat(vUv.y * 0.5 + 0.4), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(softEdge * rays * vFade * 0.42 * uEnv));
        }
      `});a.mesh("dust-shaft-cone",s,u,3,l);let m=Math.max(4,Math.round(o.moteCount*e.lodFactor)),n=e.geo.seededArray(m,4,e.jumpRng(251)),t=e.geo.instancedPlane({count:m,attributes:{aSeed:[n,4]}}),c=y(e,{uniforms:v,vertex:`
        uniform float uTime, uRadius, uHeight;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vTwinkle;
        ${ne}
        void main(){
          vUv = uv;
          float h = fract(aSeed.x + uTime * 0.06);
          float a = aSeed.y * 6.2831853 + sin(uTime * 0.4 + aSeed.z * 8.0) * 0.4;
          float r = uRadius * mix(1.1, 0.45, h) * (0.15 + 0.8 * aSeed.z);
          vec3 p = vec3(cos(a) * r, h * uHeight, sin(a) * r);
          vTwinkle = 0.45 + 0.55 * sin(uTime * 2.2 + aSeed.w * 20.0);
          float sz = 0.03 + 0.04 * aSeed.w;
          gl_Position = projectionMatrix * billboardMV(p, position.xy * sz);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vTwinkle;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 4.0);
          vec3 col = rampPalette(vTwinkle, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vTwinkle * 0.85 * uEnv));
        }
      `});return a.mesh("dust-shaft-motes",t,c,5,l),{update(f){let d=k(f,e,o,"loop");v.uTime.value=d.t,v.uPhase.value=d.p,v.uEnv.value=d.env},dispose:()=>a.dispose()}}});F({...V("blk-light-pulse"),build(e,o){let a=T(e),i=e.T,r="#"+new i.Color(e.palette[2]).getHexString(),v={...P(e),uFlareSize:{value:o.flareSize}},l=null;if(o.flareSize>.01){let s=new i.PlaneGeometry(2,2),u=y(e,{uniforms:v,vertex:`
          uniform float uFlareSize, uEnv;
          varying vec2 vUv;
          ${ne}
          void main(){
            vUv = uv;
            float sz = uFlareSize * (0.5 + 0.8 * uEnv);
            gl_Position = projectionMatrix * billboardMV(vec3(0.0, ${o.height.toFixed(2)}, 0.0), position.xy * sz);
          }
        `,fragment:`
          uniform vec3 uShadow, uMid, uHigh;
          uniform float uEnv, uLook;
          varying vec2 vUv;
          ${M}
          void main(){
            vec2 d = (vUv - 0.5) * 2.0;
            float r = length(d);
            float m = exp(-r * r * 6.0);
            vec3 col = rampPalette(m, uShadow, uMid, uHigh);
            gl_FragColor = vec4(col * 1.4, sat(m * uEnv));
          }
        `});l=a.mesh("light-pulse-flare",s,u,6)}return{update(s){let u=k(s,e,o,"once"),m=Math.max(.05,Math.min(.9,o.peakAt)),n=j(0,m,u.p),t=1-j(m,1,u.p),c=o.pulseHz>0?.72+.28*Math.sin(u.t*o.pulseHz*Math.PI*2):1,f=n*t*c;v.uTime.value=u.t,v.uPhase.value=u.p,v.uEnv.value=f,l&&(l.visible=f>.005),e.emitLight({color:r,position:[0,o.height,0],intensity:o.intensity*f,distance:o.distance})},dispose:()=>a.dispose()}}});F({...V("blk-post-cue"),build(e,o){let a=T(e),i=e.T,r={...P(e),uGlow:{value:o.markerGlow}},v=null;if(o.markerGlow>.01){let l=new i.PlaneGeometry(2,2),s=y(e,{uniforms:r,vertex:`
          uniform float uEnv;
          varying vec2 vUv;
          ${ne}
          void main(){
            vUv = uv;
            float sz = 0.75 * (0.4 + 0.8 * uEnv);
            gl_Position = projectionMatrix * billboardMV(vec3(0.0, 1.2, 0.0), position.xy * sz);
          }
        `,fragment:`
          uniform vec3 uShadow, uMid, uHigh;
          uniform float uEnv, uGlow, uLook;
          varying vec2 vUv;
          ${M}
          void main(){
            vec2 p = (vUv - 0.5) * 2.0;
            float r = length(p);
            float ring = exp(-pow((r - 0.6) * 8.0, 2.0)) + exp(-r * r * 7.0) * 0.6;
            vec3 col = rampPalette(ring, uShadow, uMid, uHigh);
            gl_FragColor = vec4(col, sat(ring * uGlow * uEnv));
          }
        `});v=a.mesh("post-cue-marker",l,s,6)}return{update(l){let s=k(l,e,o,"once"),u=Math.max(.05,Math.min(.9,o.peakAt)),m=j(0,u,s.p)*(1-j(u,1,s.p));r.uTime.value=s.t,r.uPhase.value=s.p,r.uEnv.value=m,v&&(v.visible=m>.005),e.emitPost({whiteout:o.whiteout*m,bloomSpike:o.bloomSpike*m,exposureBoost:1+(o.exposureBoost-1)*m})},dispose:()=>a.dispose()}}});var ue=`
uniform vec3 uShadow;
uniform vec3 uMid;
uniform vec3 uHigh;
uniform float uTime;
uniform float uPhase;
uniform float uEnv;
uniform float uSeed;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormalV;
varying vec3 vPos;
`;function ve({id:e,description:o,build:a}){let i=V(e),r={};for(let[l,{description:s,...u}]of Object.entries(i.params))u.enum&&(u.enum=u.enum.slice()),r[l]=u;let v=Object.fromEntries(Object.entries(i.anchors).map(([l,s])=>[l,s.slice()]));F({...i,description:o??i.description,params:r,anchors:v,events:i.events.map(l=>({...l})),budgets:void 0,build:a})}ve({id:"blk-aurora-weave",build(e,o){let a=e.T,i=T(e),r=Math.max(1,Math.min(8,Math.round((o.ribbonCount??4)*(e.lod>=2?.5:1)))),v=o.radius??2.2,l=o.height??2.4,s=o.waveSpeed??1.2,u=o.iridescence??.85,m=e.lod>=2?28:56,n=P(e);n.uIrid={value:u};let t=[];for(let c=0;c<r;c++){let f=new a.CylinderGeometry(v*(.65+.14*c),v*(.75+.12*c),l,m,8,!0),d=f.attributes.position;for(let g=0;g<d.count;g++){let S=d.getX(g),G=d.getY(g),I=d.getZ(g),O=Math.atan2(I,S),N=1+.16*Math.sin(O*(3+c)+G*1.4);d.setXYZ(g,S*N,G,I*N)}f.computeVertexNormals();let h=me({uniforms:{...n,uIdx:{value:c}},vertexShader:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;uniform float uTime;uniform float uIdx;void main(){vUv=uv;vPos=position;vec3 p=position;float a=atan(p.z,p.x);p.x+=0.14*sin(a*3.0+uTime*(1.1+0.2*uIdx)+p.y);p.z+=0.14*cos(a*3.0-uTime*0.9);vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}",fragmentShader:ue+`uniform float uIrid;uniform float uIdx;
          void main(){
            float yFade=sin(3.14159*vUv.y);
            float seam=sin(vUv.x*6.28318*(3.0+uIdx)+uTime*1.8+sin(vUv.y*5.0-uTime));
            float w=0.5+0.5*seam;
            float spec=pow(w,2.2)*yFade;
            vec3 prism=0.5+0.5*cos(6.28318*(vUv.x*1.5+vUv.y*0.6+uTime*0.12+vec3(0.0,0.33,0.67)));
            vec3 base=mix(uMid,uHigh,smoothstep(0.25,0.9,w));
            vec3 col=mix(base,prism*uHigh*1.25,uIrid*0.55)*(0.45+spec*1.65)*uIntensity;
            float alpha=clamp(spec*yFade*uEnv*(0.52+0.3*w),0.0,0.95);
            gl_FragColor=vec4(col,alpha);
          }`,transparent:!0,blending:a.AdditiveBlending,depthWrite:!1,side:a.DoubleSide}),p=i.mesh("aurora_ribbon_"+c,f,h,2);p.position.y=l*.48+c*.08,t.push(p)}return{update(c){let f=k(c,e,o,"loop");n.uTime.value=f.t*s,n.uPhase.value=f.p,n.uEnv.value=f.env,n.uIntensity.value=o.intensity??1.5;for(let d=0;d<t.length;d++)t[d].material.uniforms.uTime.value=n.uTime.value,t[d].material.uniforms.uEnv.value=n.uEnv.value,t[d].material.uniforms.uIntensity.value=n.uIntensity.value,t[d].rotation.y=f.t*s*(d%2?.18:-.24)+d*.7},dispose:()=>i.dispose()}}});ve({id:"blk-orbital-helix",description:"Twin counter-rotating luminous energy helices with trailing sparks and core mist inspired by AzureHelix.",build(e,o){let a=e.T,i=T(e),r=o.radius??1.4,v=o.height??2.8,l=o.turns??1.8,s=P(e),u=e.lod>=2?48:96,m=p=>{let g=[];for(let S=0;S<=u;S++){let G=S/u,I=p*G*Math.PI*2*l,O=r*(.45+.55*Math.sin(Math.PI*G));g.push(new a.Vector3(Math.cos(I)*O,.2+G*v,Math.sin(I)*O))}return new a.TubeGeometry(new a.CatmullRomCurve3(g),u,.065,e.lod>=2?5:8,!1)},n=new a.Group;i.add(n);for(let p of[1,-1]){let g=m(p),S=me({uniforms:{...s,uSign:{value:p}},vertexShader:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;void main(){vUv=uv;vPos=position;vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:ue+`uniform float uSign;
          void main(){
            float endFade=sin(3.14159*vUv.x);
            float pulse=0.55+0.45*sin(vUv.x*18.0-uTime*5.0*uSign);
            vec3 c=uSign>0.0?mix(uMid,uHigh,pulse):mix(uShadow*2.0+uMid,uHigh,pulse*0.8);
            float a=clamp(endFade*pulse*uEnv,0.0,1.0);
            gl_FragColor=vec4(c*uIntensity*1.4,a);
          }`,transparent:!0,blending:a.AdditiveBlending,depthWrite:!1});i.mesh(p>0?"helix_a":"helix_b",g,S,3,n)}let t=Math.max(8,Math.round((o.sparkCount??64)*(e.lod>=2?.45:1))),c=new Float32Array(t*3),f=new a.BufferGeometry;for(let p=0;p<t;p++){let g=p/t,S=g*Math.PI*6.2,G=r*(.35+.7*Math.sin(Math.PI*g));c[p*3]=Math.cos(S)*G,c[p*3+1]=.2+g*v,c[p*3+2]=Math.sin(S)*G}f.setAttribute("position",new a.BufferAttribute(c,3));let d=new a.PointsMaterial({color:e.palette[2],size:.11,transparent:!0,blending:a.AdditiveBlending,depthWrite:!1}),h=new a.Points(f,d);return i.trackGeo(f),i.trackMat(d),n.add(h),{update(p){let g=k(p,e,o,"loop");n.rotation.y=g.t*1.65;for(let S of n.children)S.material?.uniforms&&(S.material.uniforms.uTime.value=g.t,S.material.uniforms.uEnv.value=g.env,S.material.uniforms.uIntensity.value=o.intensity??1.6);d.opacity=ae(.85*g.env,0,1)},dispose:()=>i.dispose()}}});ve({id:"blk-astral-bloom",description:"Parametric multi-tier lotus petal surface with luminous vein filigree and pulsing astral star core.",build(e,o){let a=e.T,i=T(e),r=o.radius??2.1,v=ae(Math.round(o.petals??8),4,16),l=o.cupDepth??.85,s=e.lod>=2?10:18,u=e.lod>=2?48:96,m=P(e);m.uLobes={value:v};let n=new a.Group;n.position.y=1.25,i.add(n);for(let t of[0,1]){let c=new a.RingGeometry(.06,r*(t?.74:1),u,s),f=c.attributes.position;for(let h=0;h<f.count;h++){let p=f.getX(h),g=f.getY(h),S=Math.hypot(p,g)/r,G=Math.atan2(g,p),I=Math.cos(v*(G+.38*S)+t*.35),O=l*(t?1.15:.78)*(S*S*(.65+.42*I));f.setXYZ(h,p,O,g)}c.computeVertexNormals();let d=me({uniforms:{...m,uTier:{value:t}},vertexShader:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;void main(){vUv=uv;vPos=position;vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:ue+`uniform float uLobes;uniform float uTier;
          void main(){
            float r=length(vPos.xz)/2.2;
            float a=atan(vPos.z,vPos.x);
            float phase=uTime*1.4;
            float swirl=a+0.48*r+0.12*sin(phase-r*5.0);
            float petal=0.5+0.5*cos(uLobes*swirl+phase*(uTier>0.5?-1.0:1.0));
            float blade=0.22+0.68*pow(petal,0.62);
            float edge=r-blade*(0.92+0.06*sin(phase*2.0));
            float rim=exp(-48.0*abs(edge));
            float vein=exp(-28.0*abs(sin(uLobes*0.5*swirl+phase*0.5)))*smoothstep(0.08,0.28,r);
            float star=exp(-9.0*r)+exp(-65.0*min(abs(vPos.x),abs(vPos.z)))*exp(-2.2*r);
            float lum=(rim*1.2+vein*0.65+star*1.15+0.28*petal*smoothstep(1.0,0.2,r))*uIntensity;
            vec3 tint=mix(uMid,uHigh,clamp(rim+star*0.8,0.0,1.0));
            float alpha=clamp(lum*0.62*uEnv*smoothstep(1.18,0.55,r),0.0,0.96);
            gl_FragColor=vec4(tint*lum,alpha);
          }`,transparent:!0,blending:a.AdditiveBlending,depthWrite:!1,side:a.DoubleSide});i.mesh("petal_tier_"+t,c,d,3+t,n)}return{update(t){let c=k(t,e,o,"loop");n.rotation.y=c.t*(o.spin??.45);for(let f of n.children)f.material.uniforms.uTime.value=c.t,f.material.uniforms.uEnv.value=c.env,f.material.uniforms.uIntensity.value=o.intensity??1.6},dispose:()=>i.dispose()}}});ve({id:"blk-crystal-vein",description:"Erupting faceted crystal spires with internal mineral veins and razor Fresnel specular edges.",build(e,o){let a=e.T,i=T(e),r=Math.max(4,Math.round((o.spireCount??12)*(e.lod>=2?.5:1))),v=o.radius??1.8,l=o.height??2.4,s=P(e),u=me({uniforms:{...s},vertexShader:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;void main(){vUv=uv;vPos=position;vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:ue+`
        void main(){
          float hNorm=clamp(vUv.y,0.0,1.0);
          float vein=0.35/(1.0+pow(24.0*(fract(vPos.x*2.4+vPos.y*1.7)-0.5),2.0));
          float fres=pow(1.0-abs(dot(normalize(vNormalV),vec3(0.0,0.0,1.0))),2.1);
          float gleam=sin(vPos.y*12.0-uTime*4.0)*0.5+0.5;
          vec3 body=mix(uShadow,uMid,hNorm*0.85);
          vec3 col=(body+uHigh*(fres*1.25+vein+0.25*gleam))*uIntensity;
          float a=clamp((0.48+fres*0.5+vein)*uEnv,0.0,0.96);
          gl_FragColor=vec4(col,a);
        }`,transparent:!0,depthWrite:!1,side:a.DoubleSide}),m=[];for(let n=0;n<r;n++){let t=n/r*Math.PI*2+(e.seed+n)%7*.19,c=n===0?0:v*(.22+.78*(n*37%19/19)),f=l*(n===0?1.15:.45+.6*(n*53%17/17)),d=new a.ConeGeometry(.18+.14*(n*11%7/7),f,5,1);d.translate(0,f*.5,0);let h=i.mesh("crystal_"+n,d,u,2);h.position.set(Math.cos(t)*c,0,Math.sin(t)*c),h.rotation.z=n===0?0:(n%2?1:-1)*(.18+.25*(n*13%9/9)),h.rotation.y=t,m.push(h)}return{update(n){let t=k(n,e,o,"once"),c=ae(t.p/.24,.01,1),f=t.p>.82?ae(1-(t.p-.82)/.18,0,1):1,d=c*f;for(let h of m)h.scale.set(d,d,d);s.uTime.value=t.t,s.uEnv.value=t.env*f,s.uIntensity.value=o.intensity??1.6},dispose:()=>i.dispose()}}});ve({id:"blk-solar-lensing",description:"Gravitational black-hole Einstein-ring distortion with warped accretion bands and solar corona flare.",build(e,o){let a=e.T,i=T(e),r=o.coreRadius??.85,v=o.ringRadius??2.8,l=P(e);l.uDoppler={value:o.dopplerBoost??1.35};let s=new a.Group;s.position.y=1.65,i.add(s);let u=new a.SphereGeometry(r,e.lod>=2?16:32,e.lod>=2?12:24),m=y(e,{uniforms:{...l},blending:a.NormalBlending,depthWrite:!0,vertex:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;void main(){vUv=uv;vPos=position;vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragment:ue+`
        void main(){
          float ndv=abs(dot(normalize(vNormalV),vec3(0.0,0.0,1.0)));
          float fres=pow(1.0-ndv,4.2);
          float razor=pow(1.0-ndv,9.0);
          vec3 abyss=vec3(0.004,0.004,0.008);
          vec3 rim=mix(uHigh*1.6,vec3(1.0,0.99,1.0)*2.5,sat(razor*1.4));
          vec3 col=mix(abyss,rim*uIntensity,sat(fres*1.2))*uEnv;
          gl_FragColor=vec4(col,sat(0.98*uEnv));
        }`});i.mesh("event_horizon",u,m,1,s);let n=new a.RingGeometry(r*1.02,v,e.lod>=2?48:96,6);n.rotateX(-Math.PI*.42);let t=y(e,{uniforms:{...l},vertex:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;void main(){vUv=uv;vPos=position;vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragment:ue+`uniform float uDoppler;
        void main(){
          float r=length(vPos.xz);
          float a=atan(vPos.z,vPos.x);
          float normR=clamp((r-0.85)/2.2,0.0,1.0);
          float swirlA=a+3.2/max(0.25,r)-uTime*2.8;
          float wave=smoothstep(0.22,0.92,0.5+0.5*sin(r*14.0-uTime*4.2+swirlA*3.0));
          float doppler=0.75+uDoppler*0.45*sin(a-0.4);
          float einstein=exp(-14.0*normR)*smoothstep(0.0,0.08,normR);
          float ringEdge=exp(-5.0*normR)*smoothstep(0.0,0.14,normR);
          vec3 darkWave=mix(uShadow*0.45,vec3(0.12,0.16,0.38),0.5);
          vec3 silverWave=mix(uHigh,vec3(0.96,0.98,1.0)*1.55,0.65);
          vec3 col=mix(darkWave,silverWave,sat(wave*0.78+einstein*0.95))*doppler*(0.75+1.5*ringEdge)*uIntensity;
          float alpha=clamp((ringEdge*0.92+0.32*wave*(1.0-normR)+einstein*0.65)*uEnv,0.0,0.98);
          gl_FragColor=vec4(col,alpha);
        }`});i.mesh("accretion_disc",n,t,3,s);let c=new a.TorusGeometry(r*1.12,.06,12,e.lod>=2?48:84);return i.mesh("einstein_lens",c,t,4,s),{update(f){let d=k(f,e,o,"loop");l.uTime.value=d.t,l.uEnv.value=d.env,l.uIntensity.value=o.intensity??1.8;for(let h of s.children)h.material?.uniforms&&(h.material.uniforms.uTime.value=l.uTime.value,h.material.uniforms.uEnv.value=l.uEnv.value,h.material.uniforms.uIntensity.value=l.uIntensity.value);e.emitLight({color:e.palette[1],position:[0,1.65,0],intensity:(o.intensity??1.8)*2.4*d.env,distance:10}),e.emitPost({bloomSpike:.55*d.env,exposureBoost:1+.15*d.env})},dispose:()=>i.dispose()}}});ve({id:"blk-rune-shell",description:"Parametric 3D wrapped geometry shell (dome, cone, torus, lotus) with procedural glyph energy veins.",build(e,o){let a=e.T,i=T(e),r=o.shape||"dome",v=o.radius??1.8,l=o.glyphScale??8,s=e.lod>=2?24:48,u;r==="cone"?u=new a.ConeGeometry(v,v*1.6,s,8,!0):r==="torus"?u=new a.TorusGeometry(v*.82,v*.28,16,s):u=new a.SphereGeometry(v,s,Math.max(10,s>>1),0,Math.PI*2,0,Math.PI*.62);let m=P(e);m.uGlyph={value:l};let n=me({uniforms:{...m},vertexShader:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;void main(){vUv=uv;vPos=position;vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:ue+`uniform float uGlyph;
        void main(){
          float fres=pow(1.0-abs(dot(normalize(vNormalV),vec3(0.0,0.0,1.0))),1.7);
          float ring=abs(sin(vUv.y*uGlyph*3.14159-uTime*1.8));
          float spoke=abs(sin(vUv.x*uGlyph*2.0*3.14159+uTime*0.9));
          float runeMask=exp(-12.0*ring)+0.85*exp(-18.0*spoke)*(0.5+0.5*sin(vUv.y*20.0));
          float scan=0.5+0.5*sin(vUv.y*8.0-uTime*4.0);
          vec3 col=mix(uMid,uHigh,clamp(runeMask+fres*0.7,0.0,1.0))*(0.55+scan*0.55)*uIntensity;
          float a=clamp((runeMask*0.78+fres*0.65)*uEnv,0.0,0.92);
          gl_FragColor=vec4(col,a);
        }`,transparent:!0,blending:a.AdditiveBlending,depthWrite:!1,side:a.DoubleSide}),t=i.mesh("rune_shell",u,n,3);return t.position.y=r==="torus"?1.4:.25,{update(c){let f=k(c,e,o,"loop");m.uTime.value=f.t,m.uEnv.value=f.env,m.uIntensity.value=o.intensity??1.5,t.rotation.y=f.t*.55},dispose:()=>i.dispose()}}});function Je(e,{threads:o,needles:a},{steps:i,harmonics:r,hasSockets:v,rad:l},s){let{vA:u,vMid:m,vSide1:n,vSide2:t,vAxis:c,vUp:f,dummy:d}=s,h=new e.Vector3,p=new e.Vector3,g=new e.Vector3,S=new e.Vector3,G=Float64Array.from({length:i+1},(N,L)=>L/i),I=G.map(N=>Math.sin(N*Math.PI*r)),O=o.length;return function(L,X,C,A,E){let x=(.026+.022*C)*(1+.9*Math.sin(X*Math.PI)),Q=t.x*x,J=t.y*x,Y=t.z*x,ee=2.15;for(let oe=0;oe<O;oe++){let te=o[oe],re=te.angle+L.t*.28,ie=te.start,B=j(ie,ie+.18,L.p);if(te.mesh.visible=B>.01&&L.env>.01,v&&oe%2===0)h.copy(u);else{let W=re,K=A*(v?.72:1);h.copy(m).addScaledVector(c,-E).addScaledVector(n,Math.cos(W)*K).addScaledVector(t,Math.sin(W)*K)}let R=re+ee*(oe%2===0?1:-1);p.copy(m).addScaledVector(c,E).addScaledVector(n,Math.cos(R)*A).addScaledVector(t,Math.sin(R)*A),g.subVectors(p,h);let H=Math.max(.05,g.length());g.divideScalar(H),S.crossVectors(g,c),S.lengthSq()<1e-5?S.copy(n):S.normalize();let b=(.085*C+.03*(1-B))*Math.min(1.4,l),_=Math.cos(L.t*26+te.phaseOffset),w=te.rib.posAttr.array;for(let W=0;W<=i;W++){let K=G[W]*B,Z=le(h.x,p.x,K),q=le(h.y,p.y,K),ce=le(h.z,p.z,K),se=(B===1?I[W]:Math.sin(K*Math.PI*r))*_*b,Se=Z+S.x*se,Te=q+S.y*se,xe=ce+S.z*se,ge=te.fromPts[W],de=6*W;w[de]=ge[0]=Se-Q,w[de+1]=ge[1]=Te-J,w[de+2]=ge[2]=xe-Y,w[de+3]=Se+Q,w[de+4]=Te+J,w[de+5]=xe+Y}te.rib.posAttr.needsUpdate=!0;let z=le(h.x,p.x,B),U=le(h.y,p.y,B),$=le(h.z,p.z,B);d.position.set(z,U,$),d.quaternion.setFromUnitVectors(f,g);let D=B>.01?L.env*(1-.7*X):0;d.scale.set(.036*D,.28*D,.036*D),d.updateMatrix(),a.setMatrixAt(oe,d.matrix)}a.instanceMatrix.needsUpdate=!0}}function eo({dustSeeds:e,dustMesh:o},{rad:a},{vMid:i,dummy:r}){let v=e.length;return function(s,u,m){let n=m*.85+Math.sin(u*Math.PI)*1.35;for(let t=0;t<v;t++){let c=e[t],f=c.point,d=f[0],h=f[1],p=f[2];if(u>0){let S=u*c.speed*a*1.65;d=i.x+c.x*S,h=i.y+(c.u-.45)*S*1.2-.9*u*u,p=i.z+c.z*S}else{let S=.14*m*Math.sin(s.t*11+t);d+=c.x*S,h+=.08*m*Math.cos(s.t*9+t),p+=c.z*S}let g=c.size*s.env*n;r.position.set(d,h,p),r.rotation.set(s.t*3+t,c.ang,0),r.scale.setScalar(Math.max(1e-4,g)),r.updateMatrix(),o.setMatrixAt(t,r.matrix)}o.instanceMatrix.needsUpdate=!0}}function Be(e,o,a){let{upperRing:i,lowerRing:r,rosette:v}=o,{hasSockets:l,rad:s}=a,u=new e.Object3D,m=new e.Vector3,n=new e.Vector3,t=new e.Vector3,c=new e.Vector3,f=new e.Vector3,d=new e.Vector3(0,1,0),h=new e.Vector3(1,0,0),p=new e.Vector3,g=new e.Quaternion,S={vA:m,vMid:p,vSide1:c,vSide2:f,vAxis:t,vUp:d,dummy:u},G=Je(e,o,a,S),I=eo(o,a,S),O=new e.Vector3,N=new e.Vector3,L;function X(C,A,E,x){if(C.t===L&&m.equals(O)&&n.equals(N))return;O.copy(m),N.copy(n),L=C.t,t.subVectors(n,m);let Q=Math.max(.35,t.length());t.divideScalar(Q);let J=Math.abs(t.dot(d))>.92?h:d;c.crossVectors(t,J).normalize(),f.crossVectors(t,c).normalize();let Y=l?.82:.5;p.lerpVectors(m,n,Y);let ee=l?Math.min(1.35,Q*.28):Q*.48;g.setFromUnitVectors(d,t),i.position.copy(p).addScaledVector(t,ee),i.quaternion.copy(g),i.rotateY(C.t*1.4),i.scale.set(x,1,x),i.visible=C.env>.01&&A<.75,r.position.copy(p).addScaledVector(t,-ee),r.quaternion.copy(g),r.rotateY(-C.t*1.4),r.scale.set(x*(l?.72:1),1,x*(l?.72:1)),r.visible=i.visible,G(C,A,E,x,ee),I(C,A,E),v.visible=A>.01&&C.env>.01,v.position.copy(p),v.rotation.set(0,C.t*1.8,A*1.2);let oe=s*(.55+1.75*Math.sqrt(A));v.scale.set(oe,oe,oe)}return{vA:m,vB:n,vMid:p,updateGeometry:X}}var Ne={vertex:`
    varying vec2 vUv;
    void main(){
      vUv=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uTime,uEnv,uIntensity,uLook,uTension;
    varying vec2 vUv;
    ${M}
    void main(){
      float band=sin(vUv.y*3.14159265);
      float majorTick=smoothstep(0.82,0.97,cos(vUv.x*TAU*12.0));
      float minorTick=smoothstep(0.90,0.99,cos(vUv.x*TAU*48.0))*0.55;
      float seamLine=exp(-pow(abs(vUv.y-0.5)*7.5,2.0));
      float filigree=seamLine*0.75+(majorTick+minorTick)*band;
      float pulse=0.72+0.28*sin(vUv.x*TAU*3.0-uTime*4.5);
      float a=sat(filigree*band*pulse*(0.45+0.55*uTension)*uEnv);
      if(a<0.01)discard;
      vec3 col=rampPalette(sat(0.35+0.65*filigree),uShadow,uMid,uHigh);
      gl_FragColor=vec4(col*uIntensity*(1.0+0.6*majorTick),a);
    }
  `},je={vertex:`
    attribute float aEdge;
    varying vec2 vUv;
    varying float vEdge;
    void main(){
      vUv=uv;
      vEdge=aEdge;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uTime,uPhase,uEnv,uIntensity,uLook,uHarmonics,uTension,uSnap;
    varying vec2 vUv;
    varying float vEdge;
    ${M}
    void main(){
      float across=1.0-abs(vEdge*2.0-1.0);
      float core=pow(sat(across),2.4);
      float sheen=pow(sat(across),0.75)*0.45;
      float nodeWave=abs(sin(vUv.x*3.14159265*uHarmonics));
      float antinode=0.55+0.75*nodeWave*uTension;
      float travel=0.75+0.35*sin(vUv.x*22.0-uTime*14.0);
      float endFade=smoothstep(0.0,0.06,vUv.x)*smoothstep(1.0,0.93,vUv.x);
      float lum=(core*1.55+sheen)*antinode*travel*(1.0+uSnap*1.4);
      float alpha=sat(lum*endFade*uEnv);
      if(alpha<0.008)discard;
      vec3 col=rampPalette(sat(0.32+core*0.68+uSnap*0.25),uShadow,uMid,uHigh);
      gl_FragColor=vec4(col*uIntensity*lum,alpha);
    }
  `},De={vertex:`
    varying vec3 vLocal;
    void main(){
      vLocal=position;
      vec4 wp=instanceMatrix*vec4(position,1.0);
      gl_Position=projectionMatrix*modelViewMatrix*wp;
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uEnv,uIntensity,uLook;
    varying vec3 vLocal;
    ${M}
    void main(){
      float tip=sat(0.55+0.45*abs(vLocal.y));
      vec3 col=rampPalette(sat(0.55+tip*0.45),uShadow,uMid,uHigh);
      gl_FragColor=vec4(col*uIntensity*1.9,sat(uEnv*0.95));
    }
  `},Oe={vertex:`
    varying vec2 vUv;
    void main(){
      vUv=uv*2.0-1.0;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uSnap,uEnv,uIntensity,uLook;
    varying vec2 vUv;
    ${M}
    void main(){
      float r=length(vUv);
      if(r>1.0||uSnap<0.01)discard;
      float ang=atan(vUv.y,vUv.x);
      float rays=pow(abs(cos(ang*3.0)),14.0)*exp(-r*2.4);
      float crossSlash=pow(abs(cos(ang*2.0+0.52)),26.0)*exp(-r*1.6);
      float ring=exp(-pow((r-0.22-uSnap*0.58)*11.0,2.0))*(1.0-uSnap*0.65);
      float core=exp(-r*9.5)*(1.0-uSnap*0.4);
      float val=(rays*1.3+crossSlash*1.6+ring*1.4+core*1.8)*sin(uSnap*3.14159265);
      float a=sat(val*uEnv);
      if(a<0.01)discard;
      vec3 col=rampPalette(sat(0.4+val*0.5),uShadow,uMid,uHigh);
      gl_FragColor=vec4(col*uIntensity*1.8,a);
    }
  `},$e={vertex:`
    void main(){
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0);
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uEnv,uIntensity,uLook;
    ${M}
    void main(){
      vec3 col=rampPalette(0.82,uShadow,uMid,uHigh);
      gl_FragColor=vec4(col*uIntensity*1.6,sat(uEnv*0.88));
    }
  `};var Xe=Math.PI*2;function oo(e,o,a,{steps:i,stitchCount:r}){let v=e.T,l=Math.max(24,Math.round(56*e.lodFactor)),s=y(e,{uniforms:a,...Ne}),u=new v.CylinderGeometry(1,1,.16,l,1,!0),m=o.mesh("loom-spindle-top",u,s,4),n=o.mesh("loom-spindle-bottom",u,s,4),t=y(e,{uniforms:a,...je}),c=[];for(let C=0;C<r;C++){let A=Ce(e,i),E=o.mesh("loom-thread-"+C,A.geometry,t,5),x=Array.from({length:i+1},()=>[0,0,0]);c.push({rib:A,mesh:E,fromPts:x,phaseOffset:C*.97,angle:C/r*Xe,start:C*(.24/r)})}let f=new v.OctahedronGeometry(1,0),d=y(e,{uniforms:a,...De}),h=o.instances("loom-needles",f,d,r,6),p=new v.PlaneGeometry(2,2),g=y(e,{uniforms:a,...Oe}),S=o.mesh("loom-snap-rosette",p,g,7),G=Math.max(12,Math.round(54*e.lodFactor)),I=e.jumpRng(4201),O=Array.from({length:G},(C,A)=>{let E=.12+.76*I(),x=I()*Xe;return{point:c[A%r].fromPts[Math.min(i,Math.round(E*i))],u:E,ang:x,x:Math.cos(x),z:Math.sin(x),speed:.7+1.3*I(),size:.024+.032*I()}}),N=new v.OctahedronGeometry(1,0),L=y(e,{uniforms:a,...$e}),X=o.instances("loom-pollen",N,L,G,6);return{upperRing:m,lowerRing:n,threads:c,needles:h,rosette:S,dustMesh:X,dustSeeds:O}}F({...V("blk-aether-loom"),build(e,o){let a=T(e),i=e.T,r=Math.max(3,Math.min(12,Math.round((o.stitchCount??6)*(e.lod>=3?.5:1)))),v=Math.max(12,Math.round(28*e.lodFactor)),l=o.radius??1.55,s=o.harmonics??3,u=ae(o.snapAt??.74,.45,.92),m=o.intensity??1.85,n={...P(e),uHarmonics:{value:s},uTension:{value:0},uSnap:{value:0}};n.uIntensity.value=m;let t=!!(o.from||o.to),c=[0,1.4,-2.4],f=[0,1.3,2],d={steps:v,stitchCount:r,rad:l,harmonics:s,hasSockets:t},h=oo(e,a,n,d),{vA:p,vB:g,vMid:S,updateGeometry:G}=Be(i,h,d),I=Ie(e),O=new i.Vector3,N=new i.Vector3,L=[0,0,0],X=[0,0,0],C=Me(e,"#"+new i.Color(e.palette[2]).getHexString(),Math.max(9,l*5.5));return{update(A,E={}){let x=k(A,e,o,"once"),Q=x.p,J=Q<u?0:ae((Q-u)/Math.max(.06,1-u),0,1),Y=j(.18,.42,Q)*(1-j(u,u+.12,Q)),ee=Q<u?1-.12*j(.36,u,Q):le(.88,.06,j(0,.45,J));n.uTime.value=x.t,n.uPhase.value=Q,n.uEnv.value=x.env,n.uTension.value=Y,n.uSnap.value=J,n.uIntensity.value=m;let oe=E.tScene??x.t,te=null,re=null;t?(I.refresh(),te=Ve(e,o.from,oe,c),re=Ve(e,o.to,oe,f),I.write(L,te),I.write(X,re),p.fromArray(L),g.fromArray(X)):(p.set(0,.24,0),g.set(0,2.42,0));let ie=l*ee;G(x,J,Y,ie);let B=be(Q-u,.045);E.mist&&(t&&te&&re?(O.fromArray(te),N.fromArray(re),E.mist.trail(O,N,.48+ie*.35,(.55+.45*B)*x.env,0,Math.min(1,Q*3.2))):E.mist.wave(e.group,ie*1.25,(.45+.55*B)*x.env)),x.env>.02&&C(S,(2.4+3.2*Y+8.5*B)*x.env),B>.08&&e.emitPost&&e.emitPost({whiteout:B*.14,bloomSpike:B*1.25,exposureBoost:1+B*.22})},dispose:()=>a.dispose()}}});var we=Math.PI*2,to={vertex:`
    varying vec2 vUv;
    varying vec3 vNormV;
    void main(){
      vUv=uv;
      vNormV=normalize(normalMatrix*normal);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uTime,uEnv,uIntensity,uLook,uStasis;
    varying vec2 vUv;
    varying vec3 vNormV;
    ${M}
    void main(){
      float edgeRail=smoothstep(0.34,0.46,abs(vUv.y-0.5));
      float ticks60=smoothstep(0.84,0.98,cos(vUv.x*TAU*60.0))*smoothstep(0.38,0.12,abs(vUv.y-0.5));
      float ticks12=smoothstep(0.92,0.995,cos(vUv.x*TAU*12.0));
      float centerSlot=1.0-smoothstep(0.08,0.18,abs(vUv.y-0.5));
      float cutout=edgeRail*0.9+ticks60*0.75+ticks12*1.15+centerSlot*0.28;
      if(cutout<0.12)discard;
      float fres=pow(1.0-abs(vNormV.z),1.8);
      float lockGlow=1.0+0.55*uStasis*ticks12;
      vec3 baseCol=rampPalette(sat(0.28+cutout*0.55+fres*0.25),uShadow,uMid,uHigh);
      vec3 brassTint=vec3(1.0,0.80,0.42);
      vec3 col=mix(baseCol,brassTint*(0.75+0.45*fres),edgeRail*0.62);
      gl_FragColor=vec4(col*uIntensity*lockGlow*(0.88+0.42*fres),sat(cutout*uEnv*0.94));
    }
  `},ao={vertex:`
    varying vec2 vUv;
    void main(){
      vUv=uv*2.0-1.0;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uEnv,uIntensity,uLook,uHandAngle,uStasis;
    varying vec2 vUv;
    ${M}
    void main(){
      float r=length(vUv);
      if(r>1.0)discard;
      float a=atan(vUv.y,vUv.x);
      float chapterRing=exp(-pow((r-0.84)*26.0,2.0))+0.65*exp(-pow((r-0.68)*32.0,2.0));
      float numerals=smoothstep(0.88,0.99,cos(a*12.0))*smoothstep(0.66,0.74,r)*smoothstep(0.88,0.80,r);
      // Minute & hour hands rotating by uHandAngle
      vec2 dMin=vec2(cos(uHandAngle),sin(uHandAngle));
      float projM=clamp(dot(vUv,dMin),0.0,0.80);
      float minHand=smoothstep(0.026,0.006,length(vUv-dMin*projM));
      vec2 dHr=vec2(cos(uHandAngle*0.25+0.8),sin(uHandAngle*0.25+0.8));
      float projH=clamp(dot(vUv,dHr),0.0,0.52);
      float hrHand=smoothstep(0.034,0.008,length(vUv-dHr*projH));
      float hub=exp(-r*16.0);
      float ink=chapterRing*0.75+numerals*1.1+(minHand+hrHand)*1.45+hub*1.6;
      float alpha=sat(ink*uEnv*(0.65+0.35*uStasis));
      if(alpha<0.012)discard;
      vec3 col=rampPalette(sat(0.35+ink*0.5),uShadow,uMid,uHigh);
      gl_FragColor=vec4(col*uIntensity*1.35,alpha);
    }
  `},io={vertex:`
    varying vec3 vN;
    varying vec3 vV;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.0);
      vN=normalize(normalMatrix*normal);
      vV=normalize(-mv.xyz);
      gl_Position=projectionMatrix*mv;
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uTime,uEnv,uIntensity,uLook,uDispersion,uStasis,uRewind;
    varying vec3 vN;
    varying vec3 vV;
    ${M}
    void main(){
      float ndv=sat(abs(dot(vN,vV)));
      float fres=pow(1.0-ndv,3.2);
      float ripple=0.5+0.5*sin((1.0-ndv)*18.0-uTime*3.0);
      vec3 spectrum=0.5+0.5*cos(TAU*(fres*1.35+uTime*0.08+vec3(0.0,0.33,0.67)));
      vec3 base=rampPalette(sat(fres*0.9+0.2),uShadow,uMid,uHigh);
      vec3 col=mix(base,spectrum*uHigh*1.35,sat(uDispersion*0.55));
      float shellAlpha=sat(fres*(0.11+0.34*uStasis+0.18*uRewind)*(0.75+0.25*ripple)*uEnv);
      if(shellAlpha<0.006)discard;
      gl_FragColor=vec4(col*uIntensity*(0.62+0.45*uStasis),shellAlpha);
    }
  `},no={vertex:`
    varying vec3 vN;
    varying vec3 vV;
    varying float vSeed;
    void main(){
      vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.0);
      vN=normalize(normalMatrix*mat3(instanceMatrix)*normal);
      vV=normalize(-mv.xyz);
      vSeed=instanceMatrix[3][0]*0.37+instanceMatrix[3][1]*0.71;
      gl_Position=projectionMatrix*mv;
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uEnv,uIntensity,uLook,uDispersion,uStasis;
    varying vec3 vN;
    varying vec3 vV;
    varying float vSeed;
    ${M}
    void main(){
      float ndv=sat(abs(dot(normalize(vN),normalize(vV))));
      float rim=pow(1.0-ndv,2.1);
      float facet=smoothstep(0.55,0.95,ndv);
      vec3 prism=0.5+0.5*cos(TAU*(ndv*1.4+vSeed+vec3(0.0,0.33,0.67)));
      vec3 glass=rampPalette(sat(0.3+rim*0.65+facet*0.35),uShadow,uMid,uHigh);
      vec3 col=mix(glass,prism*1.25,sat(uDispersion*0.48*rim))*(0.7+1.15*rim+0.75*facet);
      float alpha=sat((0.38+0.58*rim+0.25*uStasis)*uEnv);
      gl_FragColor=vec4(col*uIntensity,alpha);
    }
  `},ro={vertex:`
    varying vec3 vN;
    void main(){
      vN=normalize(normalMatrix*normal);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uEnv,uIntensity,uLook;
    varying vec3 vN;
    ${M}
    void main(){
      float glow=0.55+0.45*abs(vN.z);
      vec3 col=rampPalette(0.88,uShadow,uMid,uHigh);
      gl_FragColor=vec4(col*uIntensity*2.2*glow,sat(uEnv));
    }
  `};F({...V("blk-chrono-astrolabe"),build(e,o){let a=T(e),i=e.T,r=o.radius??1.95,v=ae(o.freezeAt??.26,.12,.45),l=ae(o.rewindAt??.7,Math.max(v+.12,.5),.88),s=o.dispersion??1.15,u=o.intensity??1.8,m=Math.max(12,Math.round((o.shardCount??56)*e.lodFactor)),n={...P(e),uDispersion:{value:s},uStasis:{value:0},uRewind:{value:0},uHandAngle:{value:0}};n.uIntensity.value=u;let t=new i.Group;t.name="astrolabe-gimbal-root",t.position.y=1.42,a.add(t);let c=Math.max(28,Math.round(64*e.lodFactor)),f=y(e,{uniforms:n,...to}),d=[],h=[r,r*.78,r*.58],p=[.2,.16,.13];for(let B=0;B<3;B++){let R=new i.CylinderGeometry(h[B],h[B],p[B],c,1,!0),H=a.mesh("astrolabe-ring-"+B,R,f,4,t);d.push(H)}let g=new i.PlaneGeometry(r*1.5,r*1.5),S=y(e,{uniforms:n,...ao}),G=a.mesh("astrolabe-clock-face",g,S,5,t),I=Math.max(18,Math.round(36*e.lodFactor)),O=new i.SphereGeometry(r*1.04,I,Math.round(I*.65)),N=y(e,{uniforms:n,side:i.FrontSide,...io}),L=a.mesh("astrolabe-stasis-dome",O,N,3,t),X=pe(e,2.35,4301),C=y(e,{uniforms:n,blending:i.NormalBlending,...no}),A=a.instances("astrolabe-chrono-shards",X,C,m,6,t),E=e.jumpRng(4302),x=Array.from({length:m},()=>{let B=E()*we,R=Math.acos(2*E()-1);return{dir:[Math.sin(R)*Math.cos(B),Math.cos(R)*.78,Math.sin(R)*Math.sin(B)],dist:r*(.46+.68*E()),spin:[E()*5-2.5,E()*5-2.5,E()*5-2.5],baseRot:[E()*we,E()*we,E()*we],scale:.056+.088*E(),driftPhase:E()*we}}),Q=new i.OctahedronGeometry(.22,1),J=y(e,{uniforms:n,...ro}),Y=a.mesh("astrolabe-core",Q,J,7,t),ee=new i.Object3D,oe=new i.Vector3,te=Me(e,"#"+new i.Color(e.palette[2]).getHexString(),Math.max(10,r*5)),re;function ie(B,R,H){if(re===B.t)return;re=B.t;let b=j(.02,.16,R);for(let _=0;_<m;_++){let w=x[_],z=H*.022*Math.sin(B.t*2.4+w.driftPhase),U=w.dist*R+z;ee.position.set(w.dir[0]*U,w.dir[1]*U+z*.6,w.dir[2]*U),ee.rotation.set(w.baseRot[0]+w.spin[0]*R,w.baseRot[1]+w.spin[1]*R,w.baseRot[2]+w.spin[2]*R);let $=w.scale*b*B.env;ee.scale.set($*.8,$*1.65,$*.32),ee.updateMatrix(),A.setMatrixAt(_,ee.matrix)}A.instanceMatrix.needsUpdate=!0}return{update(B,R={}){let H=k(B,e,o,"once"),b=H.p,_=0,w=0,z=0,U=0;if(b<v){let Z=b/Math.max(1e-4,v);_=1-Math.pow(1-Z,2.8),U=Math.floor(Z*12)*we/12}else if(b<l){let Z=(b-v)/Math.max(1e-4,l-v),q=Math.exp(-Z*11)*Math.sin(Z*38)*.035;_=1+q,w=1-.15*Z,U=we+q*2.4}else{let Z=(b-l)/Math.max(1e-4,1-l);z=j(0,.3,Z),_=Math.max(0,1-Math.pow(Z,2.1)),U=we*(1-Z*2.5)}n.uTime.value=H.t,n.uPhase.value=b,n.uEnv.value=H.env,n.uStasis.value=w,n.uRewind.value=z,n.uHandAngle.value=U,n.uDispersion.value=s,n.uIntensity.value=u,d[0].rotation.set(.38+_*1.15,_*1.9,.15),d[1].rotation.set(-.62,_*-2.4,.52+_*1.3),d[2].rotation.set(.95-_*1.7,.35,-_*2.8),G.rotation.set(-.28,0,0),L.scale.setScalar(.24+.42*Math.min(1.08,_));let $=be(b-v,.04),D=be(b-.94,.045),W=1+.65*$+1.1*D+.15*Math.sin(H.t*7);Y.scale.setScalar(W),Y.rotation.set(H.t*1.5,U,0),ie(H,_,w),R.mist&&R.mist.wave(e.group,r*(.4+.75*_),(.4+.6*Math.max($,D))*H.env),H.env>.02&&te(oe.set(0,1.42,0),(2.5+2*w+7.5*Math.max($,D))*H.env);let K=Math.max($*.65,D);K>.08&&e.emitPost&&e.emitPost({whiteout:K*.12,bloomSpike:K*1.15,exposureBoost:1+K*.18})},dispose:()=>a.dispose()}}});var ke=Math.PI*2,so={vertex:`
    varying vec2 vXZ;
    void main(){
      vXZ=position.xz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uTime,uEnv,uIntensity,uLook,uRadius,uClear,uPulseRate,uGrowth,uSeed;
    varying vec2 vXZ;
    ${M}
    void main(){
      float r=length(vXZ);
      float maxR=uRadius*uGrowth;
      if(r>maxR||r<uClear*0.75)discard;
      float clearMask=uClear>0.001?smoothstep(uClear*0.75,uClear*1.15,r):1.0;
      float outerMask=smoothstep(maxR,maxR*0.68,r);
      float a=atan(vXZ.y,vXZ.x);
      float warp=fbm(vXZ*1.85+uSeed);
      // Multi-order branching dendritic hyphae filaments with deep forest contrast
      float branch1=pow(abs(cos(a*4.0+r*1.9+(warp-0.5)*3.4)),14.0);
      float branch2=pow(abs(cos(a*9.0-r*2.8+(warp-0.5)*5.0)),18.0)*smoothstep(0.12,0.55,r/max(0.2,uRadius));
      float fine=pow(abs(cos(a*18.0+warp*7.0)),22.0)*0.45;
      float hyphae=sat(branch1+branch2*0.85+fine);
      // Heartbeat bioluminescent nutrient pulse traveling outward along roots
      float beat=0.52+0.48*sin(r*4.2-uTime*uPulseRate*3.6);
      float softGlow=exp(-r*1.55)*0.10*(uClear>0.01?clearMask:1.0);
      float lum=(hyphae*(0.42+0.62*beat)+softGlow)*clearMask*outerMask;
      float alpha=sat(lum*uEnv*0.88);
      if(alpha<0.01)discard;
      vec3 col=rampPalette(sat(0.18+hyphae*0.48+beat*0.28),uShadow,uMid,uHigh);
      gl_FragColor=vec4(col*uIntensity*0.64,alpha);
    }
  `},lo={vertex:`
    varying vec2 vUv;
    void main(){
      vUv=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uTime,uEnv,uIntensity,uLook,uPulseRate,uGrowth;
    varying vec2 vUv;
    ${M}
    void main(){
      if(vUv.x>uGrowth)discard;
      float tipFade=smoothstep(uGrowth,max(0.0,uGrowth-0.18),vUv.x);
      float pulse=0.5+0.5*sin(vUv.x*9.0-uTime*uPulseRate*3.8);
      vec3 col=rampPalette(sat(0.3+0.65*pulse),uShadow,uMid,uHigh);
      gl_FragColor=vec4(col*uIntensity*(0.8+0.9*pulse),sat(tipFade*uEnv*0.88));
    }
  `},uo={vertex:`
    varying vec3 vN;
    varying vec3 vV;
    varying vec3 vLocal;
    void main(){
      vLocal=position;
      vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.0);
      vN=normalize(normalMatrix*mat3(instanceMatrix)*normal);
      vV=normalize(-mv.xyz);
      gl_Position=projectionMatrix*mv;
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uTime,uEnv,uIntensity,uLook,uPulseRate;
    varying vec3 vN;
    varying vec3 vV;
    varying vec3 vLocal;
    ${M}
    void main(){
      float ndv=sat(abs(dot(normalize(vN),normalize(vV))));
      float fres=pow(1.0-ndv,1.85);
      float capZone=smoothstep(0.32,0.54,vLocal.y);
      float a=atan(vLocal.z,vLocal.x);
      float gills=abs(cos(a*14.0))*capZone;
      float breath=0.74+0.26*sin(uTime*uPulseRate*3.2-vLocal.y*4.0);
      vec3 capCol=rampPalette(sat(0.24+capZone*0.38+fres*0.35),uShadow,uMid,uHigh);
      vec3 gillWarm=mix(uMid,vec3(1.0,0.78,0.36),0.65);
      vec3 col=mix(capCol,gillWarm,gills*0.58);
      float lum=(0.42+0.78*fres+0.42*gills)*breath;
      float alpha=sat((0.54+0.42*fres)*uEnv);
      gl_FragColor=vec4(col*uIntensity*lum,alpha);
    }
  `},vo={vertex:`
    varying float vBell;
    varying vec3 vN;
    varying vec3 vV;
    uniform float uTime,uPulseRate;
    void main(){
      vBell=smoothstep(-0.08,0.05,position.y);
      vec3 p=position;
      float swim=sin(uTime*uPulseRate*4.5+instanceMatrix[3][1]*5.0);
      p.xz*=1.0+0.22*(1.0-vBell)*swim;
      p.y+=0.015*vBell*swim;
      vec4 mv=modelViewMatrix*instanceMatrix*vec4(p,1.0);
      vN=normalize(normalMatrix*mat3(instanceMatrix)*normal);
      vV=normalize(-mv.xyz);
      gl_Position=projectionMatrix*mv;
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uEnv,uIntensity,uLook;
    varying float vBell;
    varying vec3 vN;
    varying vec3 vV;
    ${M}
    void main(){
      float fres=pow(1.0-sat(abs(dot(normalize(vN),normalize(vV)))),1.6);
      vec3 col=rampPalette(sat(0.45+0.45*vBell+0.25*fres),uShadow,uMid,uHigh);
      float alpha=sat((0.35+0.62*fres)*uEnv);
      gl_FragColor=vec4(col*uIntensity*(1.1+0.9*fres),alpha);
    }
  `};function co(e,o){let a=[],i=o>=2?14:26,r=[[.022,0],[.02,.14],[.018,.28],[.024,.38],[.065,.44],[.135,.49],[.205,.53],[.245,.545],[.215,.555],[.11,.525],[.03,.48],[0,.465]];for(let[s,u]of r)a.push(new e.Vector2(s,u));let v=new e.LatheGeometry(a,i),l=v.attributes.position;for(let s=0;s<l.count;s++){let u=l.getX(s),m=l.getY(s),n=l.getZ(s),t=Math.atan2(n,u),c=j(.36,.54,m),f=.035*Math.sin(m*4.5),d=1+.08*c*Math.cos(t*7);l.setXYZ(s,u*d+f,m+.012*c*Math.sin(t*7),n*d)}return v.computeVertexNormals(),v}F({...V("blk-mycelium-bloom"),build(e,o){let a=T(e),i=e.T,r=o.radius??2.1,v=Math.max(3,Math.min(20,Math.round((o.capCount??9)*(e.lod>=2?.6:1)))),l=Math.max(8,Math.round((o.sporeCount??36)*e.lodFactor)),s=o.pulseRate??1.25,u=ae(o.clearCenter??0,0,Math.max(0,r*.7)),m=o.intensity??1.65,n=e.loop===!1?"once":"loop",t={...P(e),uRadius:{value:r},uClear:{value:u},uPulseRate:{value:s},uGrowth:{value:1}};t.uIntensity.value=m;let c=new i.PlaneGeometry(r*2.2,r*2.2,1,1).rotateX(-Math.PI*.5);c.translate(0,.018,0);let f=y(e,{uniforms:t,...so});a.mesh("mycelium-hyphae-web",c,f,2);let d=e.lod>=2?4:7,h=e.jumpRng(4401),p=y(e,{uniforms:t,...lo}),g=Math.max(.06,u*.95);for(let R=0;R<d;R++){let H=R/d*ke+h()*.35,b=[],_=e.lod>=2?8:14;for(let z=0;z<=_;z++){let U=z/_,$=le(g,r*(.78+.2*h()),U),D=H+.28*Math.sin(U*5.2+R*1.7),W=.014+.032*Math.sin(U*Math.PI*2)*Math.max(0,1-U*.6);b.push(new i.Vector3(Math.cos(D)*$,W,Math.sin(D)*$))}let w=new i.TubeGeometry(new i.CatmullRomCurve3(b),_*2,.018,e.lod>=2?4:6,!1);a.mesh("mycelium-root-"+R,w,p,3)}let S=co(i,e.lod),G=y(e,{uniforms:t,blending:i.NormalBlending,...uo}),I=a.instances("mycelium-chalices",S,G,v,5),O=u>.01?Math.max(u+.12,r*.32):0,N=Array.from({length:v},(R,H)=>{let b=H===0&&u<=.01,_=H/Math.max(1,v-(u<=.01?1:0))*ke+h()*.42,w=b?.04:le(O,r*.82,.18+.82*(H*.618034%1));return{x:Math.cos(_)*w,z:Math.sin(_)*w,yaw:h()*ke,tilt:(h()-.5)*.22,scale:(b?1.32:.58+.62*h())*Math.min(1.35,.55+r*.32),delay:b?.02:.06+.28*(w/Math.max(.2,r)),phase:h()*ke}}),L=new i.SphereGeometry(.055,e.lod>=2?7:12,e.lod>=2?6:10),X=L.attributes.position;for(let R=0;R<X.count;R++){let H=X.getX(R),b=X.getY(R),_=X.getZ(R);X.setXYZ(R,H*(b<0?1.25:1),b<0?b*1.65:b*.95,_*(b<0?1.25:1))}L.computeVertexNormals();let C=y(e,{uniforms:t,...vo}),A=a.instances("mycelium-medusa-spores",L,C,l,6),E=Array.from({length:l},(R,H)=>{let b=N[H%N.length];return{ox:b.x+(h()-.5)*.24,oz:b.z+(h()-.5)*.24,baseY:.28*b.scale,rise:.85+1.45*h(),phase:h(),swirlR:.08+.24*h(),swirlHz:.8+1.4*h(),size:.65+.75*h()}}),x=new i.Object3D,Q=new i.Vector3,J=Me(e,"#"+new i.Color(e.palette[1]).lerp(new i.Color(e.palette[2]),.5).getHexString(),Math.max(6,r*3.8)),Y,ee,oe,te,re=ye(e,.6);function ie(R){if(R.t!==Y){Y=R.t;for(let H=0;H<v;H++){let b=N[H],_=n==="loop"?1:j(b.delay,b.delay+.24,R.p),w=1+.07*Math.sin(R.t*s*3.2+b.phase),z=b.scale*_*R.env;x.position.set(b.x,0,b.z),x.rotation.set(b.tilt,b.yaw,.05*Math.sin(R.t*1.4+b.phase)),x.scale.set(z*w,Math.max(1e-4,z*(2-w)),z*w),x.updateMatrix(),I.setMatrixAt(H,x.matrix)}I.instanceMatrix.needsUpdate=!0}}function B(R,H,b,_){if(!(R.t===ee&&b===oe&&_===te)){ee=R.t,oe=b,te=_;for(let w=0;w<l;w++){let z=E[w],U=(R.t*.22*s+z.phase)%1,$=Math.sin(U*Math.PI)*H*R.env,D=U*ke*z.swirlHz+z.phase*ke,W=z.ox+Math.cos(D)*z.swirlR+b*U*z.rise,K=z.baseY+U*z.rise,Z=z.oz+Math.sin(D)*z.swirlR+_*U*z.rise;x.position.set(W,K,Z),x.rotation.set(.15*Math.sin(D),D,.15*Math.cos(D));let q=Math.max(1e-4,z.size*$*Math.min(.76,.34+r*.16));x.scale.setScalar(q),x.updateMatrix(),A.setMatrixAt(w,x.matrix)}A.instanceMatrix.needsUpdate=!0}}return{update(R,H={}){let b=k(R,e,o,n),_=n==="loop"?1:j(0,.28,b.p),w=.5+.5*Math.sin(b.t*s*3.2);t.uTime.value=b.t,t.uPhase.value=b.p,t.uEnv.value=b.env,t.uRadius.value=r,t.uClear.value=u,t.uPulseRate.value=s,t.uGrowth.value=_,t.uIntensity.value=m,ie(b);let z=re(),U=(H.wx??z?.wind?.[0]??0)*.16,$=(H.wz??z?.wind?.[1]??0)*.16;B(b,_,U,$),H.mist&&H.mist.wave(e.group,r*_*.95,(.32+.26*w)*b.env),b.env>.02&&J(Q.set(0,.45,0),(1.4+1.3*w)*_*b.env)},dispose:()=>a.dispose()}}});var We=Math.PI*2,mo={vertex:`
    uniform float uTime,uCoreR,uSpikeGain,uSpikeFreq,uCharge,uErupt;
    varying float vSpike;
    varying vec3 vNormV;
    varying vec3 vViewDir;
    varying vec3 vDir;

    float ferroField(vec3 d,float t,float f,vec2 rotation){
      float c=rotation.x,s=rotation.y;
      vec3 r=vec3(d.x*c-d.z*s,d.y,d.x*s+d.z*c);
      float g1=abs(cos(r.x*f)*cos(r.y*f)*cos(r.z*f));
      vec3 q=vec3(r.x*0.72+r.y*0.69,r.z*0.76-r.x*0.65,r.y*0.71-r.z*0.70);
      float g2=abs(cos(q.x*f+t*1.4)*cos(q.y*f-t*1.1)*cos(q.z*f+0.7));
      float raw=max(g1,g2*0.92);
      return pow(sat((raw-0.12)/0.88),2.15);
    }

    void main(){
      vec3 n=normalize(position);
      vDir=n;
      float f=uSpikeFreq*0.92;
      float angle=uTime*1.15;
      vec2 rotation=vec2(cos(angle),sin(angle));
      float spike=ferroField(n,uTime,f,rotation);
      float amp=uSpikeGain*1.32*uCharge*(1.0-0.58*uErupt);
      // A flat field has no normal perturbation. Preserve the authored
      // finite differences at every nonzero displacement.
      vec3 displacedN=n;
      if(amp!=0.0){
        vec3 t1=normalize(abs(n.y)<0.9?cross(n,vec3(0.0,1.0,0.0)):cross(n,vec3(1.0,0.0,0.0)));
        vec3 t2=cross(n,t1);
        float eps=0.028;
        float s1=ferroField(normalize(n+t1*eps),uTime,f,rotation);
        float s2=ferroField(normalize(n+t2*eps),uTime,f,rotation);
        displacedN-=((s1-spike)*t1+(s2-spike)*t2)*(amp*4.8);
      }
      displacedN=normalize(displacedN);

      vSpike=spike;
      float radius=uCoreR*(1.0-0.22*uErupt)+amp*spike;
      vec3 p=n*radius;
      vec4 mv=modelViewMatrix*vec4(p,1.0);
      vNormV=normalize(normalMatrix*displacedN);
      vViewDir=normalize(-mv.xyz);
      gl_Position=projectionMatrix*mv;
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uTime,uEnv,uIntensity,uLook,uCharge,uErupt;
    varying float vSpike;
    varying vec3 vNormV;
    varying vec3 vViewDir;
    varying vec3 vDir;
    ${M}
    void main(){
      vec3 N=normalize(vNormV);
      vec3 V=normalize(vViewDir);
      float ndv=sat(dot(N,V));
      float fres=pow(1.0-ndv,3.4);
      // Studio metallic reflection bands on glossy jet-black ferrofluid thorns
      vec3 R=reflect(-V,N);
      float specKey=pow(sat(dot(R,normalize(vec3(0.45,0.78,0.42)))),18.0)*0.85;
      float skyBand=pow(sat(0.5+0.5*R.y),4.0)*0.22;
      vec3 obsidian=vec3(0.012,0.014,0.022)+vec3(0.24,0.27,0.34)*(skyBand+specKey)+uMid*fres*0.28;

      // Incandescent molten iron strictly inside the narrow deep crevices between thorns
      float crevice=pow(smoothstep(0.14,0.0,vSpike),1.85);
      float vein=pow(sat(1.0-abs(fbm(vDir.xy*5.2+vec2(uTime*0.7,-uTime*0.5))*2.0-1.0)),7.0)*smoothstep(0.35,0.04,vSpike);
      float magmaHeat=sat((crevice*0.95+vein*0.7)*(0.55+0.75*uCharge+0.65*uErupt));
      vec3 magma=rampPalette(sat(0.38+magmaHeat*0.62),uShadow,uMid,uHigh)*uIntensity*(1.15+1.1*magmaHeat);

      vec3 col=mix(obsidian,magma,smoothstep(0.06,0.58,magmaHeat));
      if(isToon(uLook))col=floor(col*4.0+0.25)/4.0;
      gl_FragColor=vec4(col,sat(uEnv));
    }
  `},fo={vertex:`
    varying vec2 vUv;
    void main(){
      vUv=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uTime,uEnv,uIntensity,uLook,uCharge,uErupt;
    varying vec2 vUv;
    ${M}
    void main(){
      float pulse=smoothstep(0.35,0.98,0.5+0.5*sin(vUv.x*TAU*3.0-uTime*9.0));
      float fade=(1.0-uErupt*0.85)*uCharge;
      float a=sat(pulse*fade*uEnv*0.72);
      if(a<0.01)discard;
      vec3 col=rampPalette(sat(0.45+0.5*pulse),uShadow,uMid,uHigh);
      gl_FragColor=vec4(col*uIntensity*1.4,a);
    }
  `},po={vertex:`
    varying vec2 vXZ;
    void main(){
      vXZ=position.xz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uEnv,uIntensity,uLook,uErupt,uSeed;
    varying vec2 vXZ;
    ${M}
    void main(){
      if(uErupt<0.01)discard;
      float r=length(vXZ);
      float front=0.25+0.72*sqrt(uErupt);
      float ring=exp(-pow((r-front)*9.5,2.0));
      float slag=fbm(vXZ*5.5+uSeed)*smoothstep(front+0.08,0.18,r)*(1.0-uErupt*0.55);
      float lum=ring*1.45+slag*0.85;
      float a=sat(lum*(1.0-0.6*uErupt)*uEnv);
      if(a<0.01)discard;
      vec3 col=rampPalette(sat(0.3+ring*0.65),uShadow,uMid,uHigh);
      gl_FragColor=vec4(col*uIntensity*1.6,a);
    }
  `},ho={vertex:`
    varying float vTip;
    void main(){
      vTip=sat(0.5+0.5*position.y);
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0);
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uEnv,uIntensity,uLook,uErupt;
    varying float vTip;
    ${M}
    void main(){
      float cooling=sat(1.15-uErupt*0.75);
      vec3 hot=rampPalette(sat(0.35+vTip*0.65),uShadow,uMid,uHigh)*uIntensity*1.6;
      vec3 darkIron=uShadow*0.22;
      vec3 col=mix(darkIron,hot,sat(vTip*cooling));
      gl_FragColor=vec4(col,sat(uEnv));
    }
  `},go={vertex:`
    void main(){
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0);
    }
  `,fragment:`
    uniform vec3 uShadow,uMid,uHigh;
    uniform float uEnv,uIntensity,uLook;
    ${M}
    void main(){
      vec3 col=rampPalette(0.86,uShadow,uMid,uHigh);
      gl_FragColor=vec4(col*uIntensity*2.1,sat(uEnv));
    }
  `};F({...V("blk-ferro-crucible"),build(e,o){let a=T(e),i=e.T,r=o.coreRadius??.82,v=o.spikeGain??.72,l=o.spikeFreq??6,s=ae(o.eruptAt??.56,.25,.82),u=Math.max(16,Math.round((o.sparkCount??72)*e.lodFactor)),m=o.intensity??2,n=1.42,t={...P(e),uCoreR:{value:r},uSpikeGain:{value:v},uSpikeFreq:{value:l},uCharge:{value:0},uErupt:{value:0}};t.uIntensity.value=m;let c=e.lod===0?4:e.lod===1?3:2,f=new i.IcosahedronGeometry(1,c),d=y(e,{uniforms:t,side:i.FrontSide,blending:i.NormalBlending,depthWrite:!0,...mo}),h=a.mesh("ferro-core",f,d,5);h.position.y=n;let p=new i.Group;p.name="ferro-flux-cage",p.position.y=n,a.add(p);let g=y(e,{uniforms:t,...fo}),S=e.lod>=2?2:4,G=new i.TorusGeometry(r*1.48,.016,6,e.lod>=2?28:48);for(let w=0;w<S;w++){let z=a.mesh("ferro-flux-"+w,G,g,4,p);z.rotation.y=w/S*Math.PI,z.rotation.x=.35*(w%2===0?1:-1)}let I=new i.RingGeometry(.18,1,Math.max(20,Math.round(48*e.lodFactor)),4).rotateX(-Math.PI*.5);I.translate(0,.025,0);let O=y(e,{uniforms:t,...po}),N=a.mesh("ferro-anvil-scorch",I,O,3),L=Math.max(8,Math.round(22*e.lodFactor)),X=pe(e,2.5,4501),C=y(e,{uniforms:t,blending:i.NormalBlending,depthWrite:!0,...ho}),A=a.instances("ferro-slag-wedges",X,C,L,5),E=new i.OctahedronGeometry(1,0),x=y(e,{uniforms:t,...go}),Q=a.instances("ferro-forge-sparks",E,x,u,6),J=e.jumpRng(4502),Y=new i.Object3D,ee=new i.Vector3,oe=new i.Vector3(0,1,0),te=new i.Vector3,re=Array.from({length:L},(w,z)=>{let U=z/L*We+(J()-.5)*.22,$=Math.cos(U),D=Math.sin(U),W=new i.Quaternion().setFromUnitVectors(oe,ee.set($*.65,-.75,D*.65).normalize()),K=r*(1.35+1.85*J());return J(),{x:$,z:D,rotation:W,landR:K,size:.065+.055*J()}}),ie=15.5,B=Array.from({length:u},()=>{let w=J()*We,z=Math.cos(w),U=Math.sin(w),$=2.2+4.8*J(),D=-1.8-3.2*J(),W=D*D+2*ie*(n-.03),K=(D+Math.sqrt(Math.max(0,W)))/ie,Z=.36+.26*J();return{vx:z*$,vz:U*$,vy0:D,startX:z*r*.75,startZ:U*r*.75,tHit:K,vImpact:Math.abs(D-ie*K)*Z,size:.018+.024*J(),delay:J()*.09}}),R,H,b=Me(e,"#"+new i.Color(e.palette[1]).lerp(new i.Color(e.palette[2]),.55).getHexString(),Math.max(10,r*11));function _(w,z){if(R===z&&H===w.env)return;R=z,H=w.env,A.visible=z>.005&&w.env>.01;let U=ae(z*3.4,0,1),$=r+v*.85,D=le(n+.15,.09,U*U),W=1-.45*j(.65,1,z);for(let Z=0;Z<L;Z++){let q=re[Z],ce=le($*.7,q.landR,U);Y.position.set(q.x*ce,D,q.z*ce),Y.quaternion.copy(q.rotation);let se=q.size*w.env*W;Y.scale.set(se*.65,se*2.1,se*.65),Y.updateMatrix(),A.setMatrixAt(Z,Y.matrix)}A.instanceMatrix.needsUpdate=!0,Q.visible=z>.005&&w.env>.01;let K=Math.max(.2,(1-s)*w.dur);for(let Z=0;Z<u;Z++){let q=B[Z],ce=Math.max(0,z-q.delay),se=ce*K,{tHit:Se,vImpact:Te}=q,xe,ge,de,ze=q.vx,Re,Ue=q.vz;if(se<=Se)xe=q.startX+ze*se,de=q.startZ+Ue*se,ge=n+q.vy0*se-.5*ie*se*se,Re=q.vy0-ie*se;else{let Pe=se-Se;ze*=.72,Ue*=.72,xe=q.startX+q.vx*Se+ze*Pe,de=q.startZ+q.vz*Se+Ue*Pe;let _e=.03+Te*Pe-.5*ie*Pe*Pe;_e>=.03?(ge=_e,Re=Te-ie*Pe):(ge=.03,Re=0)}ee.set(ze,Re,Ue);let Ee=ee.length();Ee>.001?ee.divideScalar(Ee):ee.set(0,1,0),Y.position.set(xe,Math.max(.02,ge),de),Y.quaternion.setFromUnitVectors(oe,ee);let Ze=(ce>0?1:0)*(1-j(.55,1,ce))*w.env,Fe=Math.max(1e-4,q.size*Ze);Y.scale.set(Fe*.55,Fe*(1.5+Math.min(5.5,Ee*.55)),Fe*.55),Y.updateMatrix(),Q.setMatrixAt(Z,Y.matrix)}Q.instanceMatrix.needsUpdate=!0}return{update(w,z={}){let U=k(w,e,o,"once"),$=U.p,D=j(.02,s,$),W=$<s?0:ae(($-s)/Math.max(.08,1-s),0,1),K=be($-s,.045);t.uTime.value=U.t,t.uPhase.value=$,t.uEnv.value=U.env,t.uCoreR.value=r,t.uSpikeGain.value=v,t.uSpikeFreq.value=l,t.uCharge.value=D,t.uErupt.value=W,t.uIntensity.value=m;let Z=D*(1-W)*.028;h.position.set(Math.sin(U.t*37)*Z,n+.08*Math.sin(U.t*2.6),Math.cos(U.t*41)*Z),h.rotation.y=U.t*.55,p.position.copy(h.position),p.rotation.y=-U.t*1.9;let q=r*3.6;if(N.visible=W>.01&&U.env>.01,N.scale.set(q,1,q),_(U,W),z.mist){let ce=W>0?r*(1.2+2.6*Math.sqrt(W)):r*1.25;z.mist.wave(e.group,ce,(.35+.65*Math.max(D*.5,K))*U.env)}U.env>.02&&b(te.set(0,W>.2?.65:n,0),(2.2+2.8*D+9.5*K)*U.env),K>.08&&e.emitPost&&e.emitPost({whiteout:K*.15,bloomSpike:K*1.35,exposureBoost:1+K*.24})},dispose:()=>a.dispose()}}});
