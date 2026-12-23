import{F as g}from"./chunk-2IJQVXZP.js";import{H as S,I as T,pa as P}from"./chunk-NWZ6C47M.js";var m=new WeakMap,x=new WeakSet,y=`
uniform highp sampler2D uParticleDepth;
uniform vec4 uParticleProjection;
uniform float uSoftDistance;
float particleDistance(float raw) {
  #ifdef USE_REVERSED_DEPTH_BUFFER
    float z=raw;
  #else
    float z=raw*2.-1.;
  #endif
  vec4 p=uParticleProjection;
  return (p.y-z*p.w)/(p.x-z*p.z);
}
float particleContact(){
  if(uSoftDistance<=0.)return 1.;
  float z=texelFetch(uParticleDepth,ivec2(gl_FragCoord.xy),0).r;
  #ifdef USE_REVERSED_DEPTH_BUFFER
    if(z<=0.)return 1.;
  #else
    if(z>=1.)return 1.;
  #endif
  float gap=particleDistance(z)-particleDistance(gl_FragCoord.z);
  return smoothstep(0.,uSoftDistance,gap);
}
`;function w(r,t,e,a){return m.get(r)?.sample(t,e,a)??!1}function _(r){r.traverse(t=>{let e=t.material,a=t.geometry;if(!e?.isShaderMaterial||x.has(e)||!e.transparent||e.depthWrite||!e.depthTest||e.uniforms.uParticleDepth||!g.test(e.fragmentShader)||!e.fragmentShader.includes("gl_FragColor")||e.fragmentShader.includes("gl_FragDepth"))return;let u=t.isPoints||a?.isInstancedBufferGeometry&&a.attributes.position?.count<=8,n=e.userData.softDistance??(u?.12:0);if(!(n>0))return;let p={value:null},f={value:new S},d={value:0};x.add(e);let l=e.premultipliedAlpha?"gl_FragColor":"gl_FragColor.a",c=e.onBeforeCompile,s=e.customProgramCacheKey();e.customProgramCacheKey=()=>s+"|particleDepth|"+l,e.onBeforeCompile=function(i,h){c.call(this,i,h),i.uniforms={...i.uniforms,uParticleDepth:p,uParticleProjection:f,uSoftDistance:d},i.fragmentShader=y+i.fragmentShader.replace(g,"void particleSurface()")+`
void main(){particleSurface();`+l+`*=particleContact();}
`};let o=e.onBeforeRender;e.onBeforeRender=function(i,h,D,...v){o.call(this,i,h,D,...v),d.value=w(i,D,p,f)?n:0}})}function z(r,t){let e,a=!1,u=!0,n=new Set;function p(l,c,s){if(!u||r.getRenderTarget()!==t||!t.depthTexture||r.capabilities.logarithmicDepthBuffer)return!1;a||(e??=new T(1,1,{depthTexture:new P(1,1,t.depthTexture.type)}),e.setSize(t.width,t.height),r.initRenderTarget(e),r.copyTextureToTexture(t.depthTexture,e.depthTexture),r.setRenderTarget(t),a=!0);let o=l.projectionMatrix.elements;return s.value.set(o[10],o[14],o[11],o[15]),c.value=e.depthTexture,n.add(c),!0}let f={sample:p};function d(l,c,s=!0){a=!1,u=s,m.set(r,f);try{r.render(l,c)}finally{m.delete(r);for(let o of n)o.value=null;n.clear()}}return{render:d,dispose:()=>e?.dispose()}}export{y as a,w as b,_ as c,z as d};
