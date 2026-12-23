import{a as L,c as A,d as T,f as x,g as b,h as R,p as f,q as P,r as C,s as g}from"./chunk-XNUVXJ5T.js";import{a as M}from"./chunk-5KSHM2KI.js";import{I as z}from"./chunk-2IJQVXZP.js";function _(e,t,r){return new e.Quaternion().setFromEuler(new e.Euler(-r*T,t*T,0,"YXZ"))}function G({count:e,spread:t,impactAt:r,lastImpactAt:n}){let u=L(Math.round(e),1,16);return Array.from({length:u},(d,l)=>{let s=(l-1)*Math.PI*2/6+(l>6?Math.PI/6:0),a=l===0?0:t*(l>6?1:.76),v=r+Math.max(0,n-r)*l/Math.max(1,u-1);return{x:Math.cos(s)*a,y:Math.sin(s)*a,at:v}})}var H=`
  float hexDist(vec2 p){
    p = abs(p);
    return max(dot(p, normalize(vec2(1.0, 1.7320508))), p.x);
  }
  vec3 hexCell(vec2 uv){
    vec2 r = vec2(1.0, 1.7320508);
    vec2 h = r * 0.5;
    vec2 a = mod(uv, r) - h;
    vec2 b = mod(uv - h, r) - h;
    vec2 gv = dot(a, a) < dot(b, b) ? a : b;
    float d = 0.5 - hexDist(gv);
    vec2 id = uv - gv;
    return vec3(d, id);
  }
`;function V(e,t){let r=e.T,n=t.shape==="single"?1:13,u=t.radius*(n===1?1:.25),d=new r.Shape;for(let o=0;o<6;o++){let c=Math.PI/6+o*Math.PI/3,i=.953*Math.cos(c),p=.953*Math.sin(c);o===0?d.moveTo(i,p):d.lineTo(i,p)}d.closePath();let l=new r.ExtrudeGeometry(d,{depth:.02,bevelThickness:.015,bevelSize:.025,bevelSegments:1});l.translate(0,0,-.01);let s=new Float32Array(n*2);for(let o=1;o<n;o++){let c=(o-1)*Math.PI/3+(o>6?Math.PI/6:0),i=u*(o>6?3:Math.sqrt(3));s[o*2]=Math.cos(c)*i,s[o*2+1]=Math.sin(c)*i}let a=e.geo.instancedFromOwned(l,n,{aCentre:[s,2],aContact:[new Float32Array(n*3),3,!0]}),v=G(t),m=Array.from({length:n},(o,c)=>v.map(i=>{let p=(i.x-s[c*2])/u,S=(i.y-s[c*2+1])/u,k=Math.hypot(p,S);return{x:p,y:S,at:i.at,delay:Math.max(0,k-.98)*.018,loss:1.6*Math.max(0,k-.7)}})),h=a.attributes.aContact,y;function w(o){if(o===y)return;y=o;let c=!1;for(let i=0;i<n;i++){let p=0,S=0,k=0;for(let F of m[i]){let I=o-F.at-F.delay;if(I<0)continue;let U=Math.exp(-18*I-F.loss);U>p&&(p=U,S=F.x,k=F.y)}let B=i*3,E=h.array;E[B]===Math.fround(S)&&E[B+1]===Math.fround(k)&&E[B+2]===Math.fround(p)||(h.setXYZ(i,S,k,p),c=!0)}c&&(h.needsUpdate=!0)}return{geo:a,cell:u,update:w}}var N=`
    vec2 p = vLocal.xy;
    float r = length(p-vContact.xy);
    float hexR = hexDist(p);
    float rimLine = smoothstep(0.793, 0.84, hexR);
    float innerRim = smoothstep(0.73, 0.76, hexR) * (1.0 - smoothstep(0.76, 0.79, hexR)) * 0.45;
    float crackGrow = smoothstep(uImpactAt, max(uImpactAt + 0.02, uBreachAt), uPhase);
    float ang = atan(p.y, p.x);
    float ray1 = exp(-abs(sin(ang * 5.0 + 0.25 * sin(r * 16.0))) * (18.0 + 26.0 * r));
    float ray2 = exp(-abs(sin(ang * 8.0 + 1.1 - 0.3 * cos(r * 22.0))) * (24.0 + 30.0 * r));
    float webRing1 = exp(-pow((hexR - 0.26) * 42.0, 2.0)) * step(0.35, crackGrow);
    float webRing2 = exp(-pow((hexR - 0.52) * 38.0, 2.0)) * step(0.6, crackGrow);
    float cracks = (ray1 + 0.75 * ray2 + 0.65 * (webRing1 + webRing2)) * (1.0-smoothstep(0.,max(0.001,crackGrow),r)) * uStress * uSingle;
    float centerHit = (exp(-r*r*14.) + 0.15) * vContact.z;
    float breachFade = uBreach > 0.5 ? 1.0 - smoothstep(uBreachAt - 0.02, uBreachAt + 0.08, uPhase) : 1.0;
    vec3 baseCol = rampPalette(sat(0.45 + rimLine * 0.4 + cracks * 0.4), uShadow, uMid, uHigh);
    vec3 col = baseCol * clamp(uIntensity, 0.5, 1.45) + vec3(1.0, 0.96, 0.86) * (centerHit * 1.4 + cracks * 0.85 + rimLine * 0.55);
    float sheen = pow(1.0-sat(abs(dot(vNorm,vView))),2.0);
    float alpha = sat((0.068 + 0.12*sheen + rimLine * 0.63 + innerRim*0.48 + cracks * 0.85 + centerHit * 0.95 + vContact.z*0.24) * breachFade * uEnv);
    if(alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
`,$=`
    float fres = pow(1.0 - abs(dot(normalize(vNorm), normalize(vView))), 2.1);
    vec3 hc = hexCell(vUv * vec2(uHex * 2.0, uHex));
    float hexLine = 1.0 - smoothstep(0.010, 0.042, hc.x);
    float innerBevel = exp(-pow((hc.x - 0.06) * 30.0, 2.0)) * 0.35;
    float facetSeed = hash(hc.yz + uSeed);
    float shimmer = pow(0.5 + 0.5 * sin(uTime * 3.8 + facetSeed * 18.0 + fres * 4.0), 3.0) * 0.24;
    float impactDist = length(vLocal - vec3(0.0, 0.55, 0.78));
    float wave = exp(-pow((impactDist - fract(uTime * 1.4) * 1.8) * 7.5, 2.0)) * uStress;
    float crackNoise = fbm(vUv * 14.0 + uSeed);
    float crackEdge = smoothstep(0.66 - 0.28 * uStress, 0.72 - 0.28 * uStress, crackNoise) * uStress;
    float crackCore = smoothstep(0.72 - 0.28 * uStress, 0.76 - 0.28 * uStress, crackNoise) * uStress;
    float breachFade = uBreach > 0.5 ? 1.0 - smoothstep(uBreachAt, uBreachAt + 0.24, uPhase) : 1.0;
    float lattice = hexLine * 0.88 + innerBevel * 0.28;
    // Crisp translucent anime hex panels so the caster behind remains clearly legible!
    float shell = 0.03 + 0.22 * fres + lattice * 0.78 + shimmer * 0.12 + 0.28 * wave + 0.45 * crackEdge;
    vec3 col = rampPalette(sat(fres * 0.38 + lattice * 0.52 + wave * 0.35 + crackEdge * 0.38), uShadow, uMid, uHigh);
    col += vec3(1.0, 0.97, 0.90) * (hexLine * 0.24 + crackCore * 0.32);
    gl_FragColor = vec4(col * clamp(uIntensity, 0.4, 1.45), sat(shell * breachFade * uEnv));
`,D=e=>({vertex:`
    uniform float uTime, uPhase, uRadius, uStress, uBreach, uBreachAt, uCell;
    ${e?"attribute vec2 aCentre; attribute vec3 aContact;":""}
    varying vec2 vUv;
    varying vec3 vNorm, vView, vLocal;
    ${e?"varying vec3 vContact;":""}
    void main(){
      vUv = uv;
      vLocal = position;
      float raise = smoothstep(0.0, 0.10, uPhase);
      vec3 p;
      ${e?`
        vContact = aContact;
        p = position * uCell * (0.6 + 0.4*raise);
        p.xy += aCentre;
        p.z -= uCell * 0.065 * uStress * aContact.z;
      `:`
        float postBreach = uBreach > 0.5 ? smoothstep(uBreachAt, uBreachAt + 0.22, uPhase) : 0.0;
        float ripple = sin(length(position - vec3(0.0, 0.6, 0.7)) * 12.0 - uTime * 16.0) * 0.04 * uStress;
        p = position * uRadius * (0.85 + 0.15 * raise + ripple);
        p += normal * (postBreach * 0.9 * (0.4 + hash(uv * 17.0)));
        p.y *= raise;
      `}
      vNorm = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uPhase, uEnv, uIntensity, uLook, uStress, uBreach, uBreachAt, uHex, uSeed, uSingle, uImpactAt;
    varying vec2 vUv;
    varying vec3 vNorm, vView, vLocal;
    ${e?"varying vec3 vContact;":""}
    ${H}
    ${g}
    void main(){
      ${e?N:$}
    }
  `}),j={vertex:`
    uniform float uTime, uPhase, uRadius, uBreachAt, uSingle, uCell;
    attribute vec4 aSeed;
    varying vec2 vUv;
    varying float vAlpha;
    ${C}
    void main(){
      vUv = uv;
      float dt = max(0.0, uPhase - uBreachAt);
      vAlpha = step(uBreachAt, uPhase) * (1.0 - smoothstep(0.0, uSingle > 0.5 ? 0.52 : 0.45, dt));
      float ang = aSeed.x * 6.283185;
      float rad0 = (0.12 + 0.72 * sqrt(aSeed.y)) * uRadius;
      vec3 pos;
      if(uCell > 0.0){
        vec2 dir = vec2(cos(ang), sin(ang));
        pos = vec3(dir * (rad0 + dt * (2.6 + 3.8 * aSeed.z)), dt * (3.2 + 4.8 * aSeed.w) - 0.8 * dt * dt);
      }else{
        pos = vec3(cos(ang) * (rad0 + dt * 2.2), (0.3 + 1.1 * aSeed.z) * uRadius - dt * dt * 3.4, sin(ang) * (rad0 + dt * 2.2));
      }
      float spin = aSeed.w * 6.28 + dt * (12.0 + 14.0 * aSeed.x);
      float cs = cos(spin), sn = sin(spin);
      vec2 shape = position.xy * vec2(0.18 + 0.57 * aSeed.x, 0.6 + aSeed.w);
      vec2 rotP = vec2(shape.x * cs - shape.y * sn, shape.x * sn + shape.y * cs);
      float sz = 0.085 * (0.55 + 0.85 * aSeed.z) * max(0.5, uRadius * 0.65);
      gl_Position = projectionMatrix * billboardMV(pos, rotP * sz);
    }
  `,fragment:`
    uniform vec3 uMid, uHigh;
    uniform float uEnv, uIntensity;
    varying vec2 vUv;
    varying float vAlpha;
    void main(){
      if(vAlpha < 0.01) discard;
      vec2 p = (vUv - 0.5) * 2.0;
      float tri = max(abs(p.x) * 0.866 + p.y * 0.5, -p.y);
      if(tri > 0.58) discard;
      float edge = smoothstep(0.36, 0.56, tri);
      vec3 col = mix(uMid, uHigh, 0.55 + 0.45 * edge) * clamp(uIntensity, 0.6, 1.55) + vec3(0.35) * edge;
      gl_FragColor = vec4(col, sat((0.32 + 0.51 * edge) * vAlpha * uEnv));
    }
  `},O={vertex:`
    uniform float uPhase, uRadius;
    varying vec2 vUv;
    void main(){
      vUv = uv;
      float r = uRadius * 1.12 * smoothstep(0.0, 0.15, uPhase);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * r, 0.04, position.z * r, 1.0);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uPhase, uEnv, uIntensity, uLook, uBreach, uBreachAt;
    varying vec2 vUv;
    ${g}
    void main(){
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      float ring = exp(-pow((r - 0.88) * 16.0, 2.0));
      float breachFade = uBreach > 0.5 ? 1.0 - smoothstep(uBreachAt, uBreachAt + 0.22, uPhase) : 1.0;
      vec3 col = rampPalette(ring, uShadow, uMid, uHigh);
      gl_FragColor = vec4(col * uIntensity, sat(ring * breachFade * uEnv));
    }
  `};M({...P("blk-hex-barrier"),build(e,t){let r=R(e),n=e.T,u=Math.max(12,Math.round(32*e.lodFactor)),d=Math.max(6,Math.round(16*e.lodFactor)),l=t.shape||"dome",s=l==="single",a=s||l==="wall"?V(e,t):null,v;a?v=a.geo:l==="prism"?v=new n.CylinderGeometry(1,1,1.55,6,4,!1).translate(0,.775,0):v=new n.SphereGeometry(1,u,d,0,Math.PI*2,0,Math.PI*.58);let m={...x(e),uRadius:{value:t.radius},uStress:{value:t.stress},uBreach:{value:t.breach?1:0},uBreachAt:{value:t.breachAt},uHex:{value:t.hexScale},uCell:{value:a?.cell??0},uImpactAt:{value:t.impactAt},uSingle:{value:s?1:0}};m.uIntensity.value=t.intensity;let h=new n.Group;h.quaternion.copy(_(n,t.yaw,t.pitch)),r.add(h);let y=f(e,{uniforms:m,...D(a)}),w=r.mesh("hex-barrier",v,y,4,h);if(l==="prism"&&(w.rotation.z=.06),t.breach){let o=Math.max(16,Math.round((s?42:64)*e.lodFactor)),c=e.geo.seededArray(o,4,e.jumpRng(307)),i=e.geo.instancedPlane({count:o,attributes:{aSeed:[c,4]}}),p=f(e,{uniforms:m,...j});r.mesh("hex-breach-shards",i,p,6,h)}if(!a){let o=new n.PlaneGeometry(2,2).rotateX(-Math.PI*.5),c=f(e,{uniforms:m,...O});r.mesh("hex-barrier-ring",o,c,3,h)}return{update(o,c={}){let i=b(o,e,t,"once");if(a?.update(i.p),c.mist){let p=A(0,.1,i.p)*(1-A(.86,1,i.p)),S=t.breach?A(t.breachAt,t.breachAt+.08,i.p):0;c.mist.shield(h,t.radius,!!a,p*(1-S))}m.uTime.value=i.t,m.uPhase.value=i.p,m.uEnv.value=i.env},dispose:()=>r.dispose()}}});var X={vertex:`
    uniform float uTime, uRadius, uSpin;
    uniform vec4 uRing;
    varying vec2 vUv;
    void main(){
      vUv = uv;
      float a = uTime * uSpin * uRing.x;
      float c = cos(a), s = sin(a);
      float r = uRadius * uRing.y;
      vec2 xz = vec2(position.x * c - position.z * s, position.x * s + position.z * c) * r;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(xz.x, uRing.z, xz.y, 1.0);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uEnv, uIntensity, uLook, uGlyphs;
    uniform vec4 uRing;
    varying vec2 vUv;
    ${g}
    void main(){
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      if(r > 1.0) discard;
      float a = atan(p.y, p.x);
      float outerBorder = exp(-pow((r - 0.95) * 32.0, 2.0)) + exp(-pow((r - 0.90) * 34.0, 2.0)) * 0.9;
      float outerRing = outerBorder + exp(-pow((r - 0.79) * 26.0, 2.0)) * 0.85;
      float innerRing = exp(-pow((r - 0.58) * 26.0, 2.0)) + exp(-pow((r - 0.44) * 28.0, 2.0)) * 0.75 + exp(-pow((r - 0.30) * 28.0, 2.0)) * 0.65;
      float fineTicks = smoothstep(0.55, 0.95, cos(a * uGlyphs * 4.0)) * smoothstep(0.89, 0.91, r) * (1.0 - smoothstep(0.94, 0.96, r));
      float ticks = smoothstep(0.45, 0.92, cos(a * uGlyphs * 2.0)) * smoothstep(0.79, 0.83, r) * (1.0 - smoothstep(0.87, 0.90, r));
      float glyphBand = smoothstep(0.15, 0.85, sin(a * uGlyphs) * cos(r * 46.0)) * smoothstep(0.60, 0.65, r) * (1.0 - smoothstep(0.75, 0.79, r));
      float calligraphy = smoothstep(0.35, 0.9, sin(a * uGlyphs * 1.5 + sin(r * 30.0))) * smoothstep(0.45, 0.49, r) * (1.0 - smoothstep(0.55, 0.58, r));
      float polyR = 0.56 / max(0.35, cos(mod(a, 6.2831853 / uRing.w) - 3.14159265 / uRing.w));
      float poly = exp(-abs(r - polyR * 0.82) * 34.0) * step(r, 0.60);
      float glow = exp(-pow((r - 0.86) * 8.0, 2.0)) * 0.07;
      float alpha = sat((outerRing * 0.82 + innerRing * 0.72 + fineTicks * 0.82 + ticks * 0.78 + glyphBand * 0.68 + calligraphy * 0.68 + poly * 0.82 + glow) * uEnv);
      vec3 col = rampPalette(sat(outerRing * 0.62 + glyphBand * 0.4 + calligraphy * 0.48 + poly * 0.5), uShadow, uMid, uHigh);
      gl_FragColor = vec4(col * uIntensity, alpha);
    }
  `};function Y(e,t){z(e,{uRing:{value:t}})}M({...P("blk-runic-ring"),build(e,t){let r=R(e),n=e.T,u=Math.max(1,Math.min(6,t.stackCount|0)),d={...x(e),uRadius:{value:t.radius},uGlyphs:{value:t.glyphDensity},uSpin:{value:t.spinSpeed}};d.uIntensity.value=t.intensity;let l=new n.Group;l.rotation.set((t.tiltX??0)*T,(t.tiltY??0)*T,(t.tiltZ??0)*T,"YXZ"),r.add(l);let s=new n.PlaneGeometry(2,2).rotateX(-Math.PI*.5);for(let a=0;a<u;a++){let m=(a%2===0?1:-1)*(1+.28*a),h=1-a*.14,y=.05+a*t.stackSpacing,w=Math.max(4,Math.min(8,4+a)),o=f(e,{uniforms:d,...X});Y(o,new n.Vector4(+m.toFixed(3),+h.toFixed(3),+y.toFixed(3),w)),r.mesh("runic-ring-"+a,s,o,3+a,l)}return{update(a){let v=b(a,e,t,"loop");d.uTime.value=v.t,d.uPhase.value=v.p,d.uEnv.value=v.env},dispose:()=>r.dispose()}}});var q={vertex:`
    uniform float uTime, uRadius, uFlow;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    void main(){
      vUv = uv;
      float wave = sin(uv.x * 18.0 + uTime * uFlow * 2.5) * cos(uv.y * 12.0 - uTime * uFlow * 2.0) * 0.04;
      vec3 p = position * uRadius * (1.0 + wave);
      vNorm = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uEnv, uIntensity, uLook, uFlow, uCaustic, uSeed;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    ${g}
    void main(){
      float fres = pow(1.0 - abs(dot(normalize(vNorm), normalize(vView))), 2.2);
      float c1 = fbm(vUv * vec2(uCaustic * 2.0, uCaustic) + vec2(uTime * uFlow * 0.45, -uTime * uFlow * 0.3));
      float c2 = fbm(vUv * vec2(uCaustic * 2.2, uCaustic * 1.1) - vec2(uTime * uFlow * 0.35, uTime * uFlow * 0.5) + uSeed);
      float caustic = pow(sat(1.0 - abs(c1 - c2) * 3.8), 2.5);
      float runeBand = exp(-pow((vUv.y - 0.35) * 18.0, 2.0)) * (0.4 + 0.6 * sin(vUv.x * 48.0 - uTime * 3.5));
      float alpha = sat((0.18 + 0.72 * fres + 0.65 * caustic + 0.5 * runeBand) * uEnv);
      vec3 col = rampPalette(sat(fres * 0.5 + caustic * 0.7), uShadow, uMid, uHigh);
      gl_FragColor = vec4(col * uIntensity, alpha);
    }
  `},Z={vertex:`
    uniform float uTime, uRadius, uFlow;
    attribute vec4 aSeed;
    varying vec2 vUv;
    varying float vSheen;
    ${C}
    void main(){
      vUv = uv;
      float a = aSeed.x * 6.2831853 + uTime * uFlow * (0.6 + 0.6 * aSeed.y);
      float el = 0.15 + 0.95 * aSeed.z;
      float r = uRadius * (1.03 + 0.12 * sin(uTime * 3.0 + aSeed.w * 6.28));
      vec3 p = vec3(cos(a) * cos(el) * r, sin(el) * r, sin(a) * cos(el) * r);
      vSheen = 0.5 + 0.5 * sin(uTime * 5.0 + aSeed.w * 12.0);
      float sz = 0.05 + 0.06 * aSeed.w;
      gl_Position = projectionMatrix * billboardMV(p, position.xy * sz);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uEnv, uIntensity, uLook;
    varying vec2 vUv;
    varying float vSheen;
    ${g}
    void main(){
      vec2 d = (vUv - 0.5) * 2.0;
      float m = exp(-dot(d, d) * 4.0);
      vec3 col = rampPalette(0.55 + 0.45 * vSheen, uShadow, uMid, uHigh);
      gl_FragColor = vec4(col * uIntensity, sat(m * (0.5 + 0.5 * vSheen) * uEnv));
    }
  `};M({...P("blk-water-barrier"),build(e,t){let r=R(e),n=e.T,u=Math.max(14,Math.round(32*e.lodFactor)),d=Math.max(8,Math.round(18*e.lodFactor)),l=new n.SphereGeometry(1,u,d,0,Math.PI*2,0,Math.PI*.58),s={...x(e),uRadius:{value:t.radius},uFlow:{value:t.flowSpeed},uCaustic:{value:t.causticScale}};s.uIntensity.value=t.intensity;let a=f(e,{uniforms:s,...q});r.mesh("water-barrier-dome",l,a,4);let v=Math.max(4,Math.round(t.dropletCount*e.lodFactor)),m=e.geo.seededArray(v,4,e.jumpRng(121)),h=e.geo.instancedPlane({count:v,attributes:{aSeed:[m,4]}}),y=f(e,{uniforms:s,...Z});return r.mesh("water-barrier-droplets",h,y,5),{update(w){let o=b(w,e,t,"loop");s.uTime.value=o.t,s.uPhase.value=o.p,s.uEnv.value=o.env},dispose:()=>r.dispose()}}});var Q={vertex:`
    uniform float uRadius, uAperture;
    varying vec2 vUv;
    void main(){
      vUv = uv;
      float r = uRadius * uAperture;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * r, 1.6 + position.y * r, 0.0, 1.0);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uEnv, uIntensity, uLook, uSwirl, uSeed;
    varying vec2 vUv;
    ${g}
    void main(){
      vec2 p = (vUv - 0.5) * 2.0;
      float r = length(p);
      if(r > 1.0) discard;
      float a = atan(p.y, p.x);
      float swirlA = a + 3.8 / max(0.18, r + 0.12) - uTime * uSwirl * 2.4;
      float n = fbm(vec2(cos(swirlA) * r * 2.5, sin(swirlA) * r * 2.5) + uSeed);
      float rim = exp(-pow((r - 0.84) * 7.0, 2.0));
      float spiral = smoothstep(0.2, 0.9, sin(swirlA * 3.0) * 0.5 + 0.5) * smoothstep(0.18, 0.85, r);
      float voidCore = smoothstep(0.12, 0.52, r);
      vec3 col = mix(vec3(0.01, 0.005, 0.025), rampPalette(sat(rim + spiral * 0.55 + n * 0.2), uShadow, uMid, uHigh) * uIntensity, sat(voidCore * (0.45 + 0.75 * spiral) + rim));
      float alpha = sat((1.0 - smoothstep(0.88, 1.0, r)) * (0.85 * (1.0 - voidCore * 0.25) + rim)) * uEnv;
      gl_FragColor = vec4(col, alpha);
    }
  `},J={vertex:`
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    void main(){
      vUv = uv;
      vNorm = normalize(normalMatrix * normal);
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vView = normalize(-mv.xyz);
      gl_Position = projectionMatrix * mv;
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uTime, uEnv, uIntensity, uLook, uSwirl;
    varying vec2 vUv;
    varying vec3 vNorm, vView;
    ${g}
    void main(){
      float fres = pow(1.0 - abs(dot(normalize(vNorm), normalize(vView))), 1.8);
      float rune = smoothstep(0.25, 0.85, sin(vUv.x * 62.83185 - uTime * uSwirl * 2.0) * cos(vUv.y * 12.566));
      vec3 col = rampPalette(sat(fres * 0.5 + rune * 0.6), uShadow, uMid, uHigh);
      gl_FragColor = vec4(col * uIntensity, sat((0.35 + 0.65 * fres + 0.7 * rune) * uEnv));
    }
  `},K={vertex:`
    uniform float uTime, uRadius, uSwirl;
    attribute vec4 aSeed;
    varying vec2 vUv;
    varying float vFade;
    ${C}
    void main(){
      vUv = uv;
      float a = aSeed.x * 6.2831853 + uTime * uSwirl * (0.8 + 0.7 * aSeed.y);
      float r = uRadius * (0.88 + 0.24 * aSeed.z);
      vec3 p = vec3(cos(a) * r, 1.6 + sin(a) * r, (aSeed.w - 0.5) * 0.35);
      vec3 tanDir = vec3(-sin(a), cos(a), 0.0);
      vFade = 0.55 + 0.45 * sin(uTime * 4.0 + aSeed.x * 12.0);
      float sz = 0.05 + 0.05 * aSeed.y;
      gl_Position = projectionMatrix * streakMV(p, tanDir, position.xy, sz * 0.6, sz * 3.0);
    }
  `,fragment:`
    uniform vec3 uShadow, uMid, uHigh;
    uniform float uEnv, uIntensity, uLook;
    varying vec2 vUv;
    varying float vFade;
    ${g}
    void main(){
      vec2 d = (vUv - 0.5) * 2.0;
      float m = exp(-dot(d, d) * 3.6);
      vec3 col = rampPalette(vFade, uShadow, uMid, uHigh);
      gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
    }
  `};M({...P("blk-portal-gate"),build(e,t){let r=R(e),n=e.T,u={...x(e),uRadius:{value:t.radius},uSwirl:{value:t.swirlSpeed},uAperture:{value:t.aperture}};u.uIntensity.value=t.intensity;let d=new n.PlaneGeometry(2,2),l=f(e,{uniforms:u,blending:n.NormalBlending,...Q});r.mesh("portal-disc",d,l,3);let s=Math.max(16,Math.round(48*e.lodFactor)),a=Math.max(8,Math.round(14*e.lodFactor)),v=new n.TorusGeometry(t.radius,t.ringThickness,a,s).translate(0,1.6,0),m=f(e,{uniforms:u,...J});r.mesh("portal-torus",v,m,4);let h=Math.max(6,Math.round(32*e.lodFactor)),y=e.geo.seededArray(h,4,e.jumpRng(141)),w=e.geo.instancedPlane({count:h,attributes:{aSeed:[y,4]}}),o=f(e,{uniforms:u,...K});return r.mesh("portal-sparks",w,o,5),{update(c){let i=b(c,e,t,"loop");u.uTime.value=i.t,u.uPhase.value=i.p,u.uEnv.value=i.env},dispose:()=>r.dispose()}}});export{_ as a,G as b};
