import{a as z}from"./chunk-MUELU7UQ.js";import{c as P}from"./chunk-XORA44DK.js";import{D as q,J as T,i as y,p as M}from"./chunk-2IJQVXZP.js";import{Ea as b,Ha as w,O as l,da as x,f as u,h,i as g}from"./chunk-NWZ6C47M.js";function O(d,o,s=!1){let C=z(d,o),_=o.element==="Fire",t=o.lod<2&&o.quality!=="eco",{sin:m,cos:S}=Math,i={age:{value:0},seed:{value:(o.seed??o.id)%97},force:{value:o.turbulence??1},span:{value:s?1:o.cine.radius},lift:{value:s?.49:_?1:.81},low:{value:new l(o.colors[0])},mid:{value:new l(o.colors[1])},hot:{value:new l(o.colors[2])}},v=`
    uniform float age,seed,force,span,lift;
    uniform vec3 low,mid,hot;
    varying vec3 space;
    varying float power;
    ${y}
    ${M}
    ${q(t)}
  `,r=(e,c,p,j,B=!0)=>{let G=T({uniforms:i,transparent:!0,side:u,forceSinglePass:!0,depthWrite:!1,blending:B?g:h,vertex:v+"void main(){"+c+"}",fragment:v+"void main(){"+p+"}"}),a=new x(e,G);return a.frustumCulled=!1,a.renderOrder=j,d.add(a),a},k=r(new w(1,t?104:48,t?43:19,0,Math.PI*2,0,Math.PI*.56),`
    float u=1.-exp(-age*3.82);
    vec3 n=position;
    space=n;
    float lobes=fbm(n.xz*4.74+n.y*3.2-.46*age+seed);
    power=lobes;
    float swell=(1.+(.63*lobes-.27)*force);
    vec3 q=n*(.21+3.03*u)*swell*span;
    q.y*=lift;
    q.y+=.19+u*age*(lift*.83+.52*lobes);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
  `,`
    vec2 p=space.xz*4.8+space.y*vec2(2.23,-4.7)+seed;
    float fire=fbm(p+2.6*power+vec2(age,-1.41*age));
    float flow=fbm(p*2.7+fire*4.4-1.6*age);
    float h=.6*fire+.26*flow+.32*power;
    float life=1.-smoothstep(.19,1.58,age);
    float flame=smoothstep(.22,.74,h-.24*(1.-life));
    float edge=exp(-19.*abs(h-.64));
    float hole=smoothstep(.32,.68,h+(1.-life)*.41);
    float alpha=(.27+.79*flame)*life*mix(1.,hole,smoothstep(.03,.25,age));
    vec3 c=mix(low*.62,mid*1.72,flame*flame)+hot*(.46*edge+pow(flame,6.)+1.93*exp(-age*11.));
    gl_FragColor=vec4(c,alpha*.67);
  `,4),F=r(new b(19,19),`
    space=position;power=1.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,.082,position.y,1.);
  `,`
    vec2 p=space.xy;
    float d=length(p);
    float front=7.6*(1.-exp(-age*2.65));
    if(d>front+1.23)discard;
    float n=fbm(p*1.63+seed);
    float b=fbm(p*4.4+3.1*n);
    float edge=d-front+(n-.5)*1.44+(b-.5)*.51;
    float heat=exp(-abs(edge)*7.)+.24*exp(-abs(edge)*1.63);
    float rim=exp(-abs(d-2.37*span+(n-.5)*1.38)*3.);
    vec2 w=p+.26*(b-.5);
    float a=atan(w.y,w.x+.00001)*1.59155+.37*n;
    float crack=abs(fract(a+.36*noise(vec2(floor(a),d*2.)))-.5);
    float fault=exp(-crack*(18.+8.*d))*(.4+1.7*b);
    float end=1.-smoothstep(1.38,2.85,age);
    float c=(fault+rim*b)*smoothstep(0.,.39,front-d)*end;
    vec3 lava=mix(vec3(.82,.084,.012),mid,.38);
    vec3 rgb=(mid+hot*.33)*heat*(1.-smoothstep(.23,.82,age))*(1.72*n+.17)
            +lava*c*1.73+hot*c*c*.41;
    gl_FragColor=vec4(rgb,1.-smoothstep(5.78,8.35,d));
  `,3),n=[];for(let e=0;e<(t?64:31);e++)n.push(e*2.39996,.5+.5*S(e*63.3+o.seed),.5+.5*m(e*41.7),.5+.5*m(e*2.83));let V=P({width:1,height:1,count:n.length/4,attributes:{orbit:[n,4]}}),f=r(V,`
    float a0=orbit.x,q=orbit.y,k=orbit.z;
    float u=max(0.,age-.19*q);
    float radius=(3.47+3.68*k)*(1.-exp(-u*(2.88+2.*q)));
    vec3 p=vec3(cos(a0)*radius,.14+u*(.24+.88*orbit.w),sin(a0)*radius);
    vec4 v=modelViewMatrix*vec4(p,1.);
    float size=(.78+1.88*q)*smoothstep(.0,.41,u);
    v.xy+=position.xy*size*vec2(1.54,1.)*length(modelViewMatrix[0].xyz);
    power=(1.-smoothstep(.44,1.72+q,u))*smoothstep(.0,.21,u);
    space=vec3(position.xy*2.,a0);
    gl_Position=projectionMatrix*v;
  `,`
    vec2 p=space.xy;
    float n=fbm(p*2.69+vec2(space.z,-age*.67));
    float d=length(p)+.69*(n-.47);
    float a=power*(1.-smoothstep(.19,.97,d))*.63;
    vec3 c=mix(vec3(.023,.018,.024),mid*.32,n)*(1.+2.8*exp(-age*4.));
    gl_FragColor=vec4(c,a);
  `,5,!1);return f.material.vertexShader=`attribute vec4 orbit;
`+f.material.vertexShader,(e,c)=>{let p=i.span.value;C(e,c,0,0,p*(s?1.42:1.23)),i.age.value=e,k.visible=e>=0&&e<1.58,f.visible=e>=0&&e<2.72,F.visible=e>=0&&e<2.85}}export{O as a};
