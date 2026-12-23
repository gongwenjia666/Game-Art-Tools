import{a as R,b as X}from"./chunk-LM7GDEKX.js";import{c as G}from"./chunk-XORA44DK.js";import{J as ee}from"./chunk-2IJQVXZP.js";import{C as H,D as B,O as j,U as W,V as J,W as N,Y as Q,da as Z,f as Y,h as E,i as K}from"./chunk-NWZ6C47M.js";function te(r,t,e,i,a){let c=r(t,`
    attribute float part;
    void main(){
      P=position;tile=uv;groupID=part;
      vec3 center=vec3(0.,2.71,0.);
      vec3 v=center+(P-center)*vec3(.972,.972,.935);
      ${e?"":"v.z-=.178;"}
      gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
    }`,`
    float band(float p,float w){return 1.-smoothstep(w,w+fwidth(p)+.003,abs(p));}
    void main(){
      vec2 uv0=P.xy-vec2(0.,2.73);
      float r=length(uv0);
      float theta=atan(uv0.y,uv0.x+.00001);
      float dist=length(P-site);
      float front=step(0.,hit)*force*exp(-abs(dist-max(0.,hit)*5.1*reach)*3.1)*exp(-max(0.,hit)*1.6);
      float depth=.5+.5*cos(P.x*5.-clock+P.z*4.2);
      vec2 margin=min(tile,1.-tile);
      float border=${e?"margin.y":"min(margin.x,margin.y)"};
      float weave=sin(P.y*8.46+P.z*3.1+depth*2.-clock*2.);
      float lobe=sin(theta*8.+clock);
      float d=r-1.42-.35*lobe;
      float mark=band(d,.012)+band(abs(d)-.115,.005);
      float outline=band(border-.028,.003)+.66*band(border-.046,.003);
      float nodes=band(abs(sin(theta*16.+clock*2.)),.081)*exp(-abs(d)*4.7);
      float flow=.36+.64*pow(.5+.5*weave,3.);
      float damage=smoothstep(.15,.83,crack)*exp(-dist*.84);
      float fade=shine*(1.-damage);
      ${i?"fade*=smoothstep(.0,.3,build-.64*P.y/6.);":""}
      ${a?"fade*=1.-smoothstep(.07,.53,fracture);":""}
      vec3 tint=mix(a,b,.42+.3*depth);
      float glass=.034+flow*.073+front*.22;
      float light=.15*outline+${e?".047":".19"}*mark+.33*nodes;
      gl_FragColor=vec4(tint+c*light,fade*sat(light+glass));
    }`,2);c.name="Subsurface inlay"}var ae=`
  vec3 curve(float s,float lane){
    vec3 n=surfaceNormal;
    vec3 U=normalize(cross(abs(n.y)>.94?vec3(1.,0.,0.):vec3(0.,1.,0.),n));
    vec3 V=cross(n,U);
    float turn=lane*2.4+s*15.-clock*3.;
    float swirl=step(.5,lane)*(.11+.043*lane)*sin(s*2.14);
    float side=mod(floor(seed),2.)<.5?-1.:1.;
    vec3 offset=U*(side*4.17*s)+V*(1.15*s+.46*sin(2.81*s))+n*3.51*s;
    offset+=swirl*(U*cos(turn)+V*sin(turn));
    return site+offset;
  }
`,oe=ae+`
  attribute float instanceKey;
  varying vec4 ray;
  void main(){
    float lane=instanceKey;
    float t=1.+hit*.98;
    float f=t*(.54+.46*t);
    float along=max(.0,1.-f+(1.-uv.x)*.54);
    float flare=step(lane,.1);
    float span=mix(.029,.196,flare)*(.17+.83*uv.x);
    vec3 center=curve(along,lane);
    vec3 dir=mat3(modelViewMatrix)*(curve(along+.003,lane)-center);
    vec4 mv=modelViewMatrix*vec4(center,1.);
    mv.xy+=normalize(vec2(-dir.y,dir.x)+vec2(.0001))*span*position.y*length(modelViewMatrix[0].xyz);
    gl_Position=projectionMatrix*mv;
    float opacity=smoothstep(-1.04,-.73,hit)*(1.-smoothstep(.0,.22,hit));
    ray=vec4(uv.x,position.y,opacity*sat(force),flare);
  }
`,ie=`
  varying vec4 ray;
  void main(){
    float core=exp(-abs(ray.y)*8.);
    float edge=1.-smoothstep(.21,.98,abs(ray.y));
    float brightness=ray.z*pow(ray.x,1.43);
    vec3 color=mix(c,b,.48)*(.77+.73*core)+c*core*.75;
    gl_FragColor=vec4(color,brightness*edge*(.57+ray.w*.38));
  }
`,re=ae+`
  attribute float layerIndex;
  varying vec3 localView;
  varying vec3 enamel;
  void main(){
    float t=1.+hit*.98;
    float f=t*(.54+.46*t);
    float along=max(.0,1.-f);
    float alpha=smoothstep(-1.04,-.73,hit)*(1.-smoothstep(.0,.089,hit));
    float size=alpha*(.54+.46*sat(force));
    float z=uv.y;
    float vane=step(.5,layerIndex);
    float tail=mix(.88,1.29,vane);
    vec3 dir=normalize(curve(along+.001,.0)-curve(along,.0)+vec3(.00001));
    vec3 U=normalize(cross(abs(dir.y)>.94?vec3(1.,0.,0.):vec3(0.,1.,0.),dir));
    vec3 V=cross(dir,U);
    float phi=6.2831853*uv.x;
    float turn=layerIndex*2.094395+clock*2.7+z*2.12;
    vec3 radial=cos(turn)*U+sin(turn)*V;
    vec3 side=cross(dir,radial);
    float taper=pow(max(0.,sin(3.1415926*z)),.63);
    vec3 core=.126*(U*cos(phi)+V*sin(phi))*taper*min(1.,z*3.);
    vec3 blade=taper*(radial*(.071+.18*z+.055*cos(phi))+side*.022*sin(phi));
    vec3 p=curve(along,.0)+size*(mix(core,blade,vane)+dir*tail*z);
    localView=(modelViewMatrix*vec4(p,1.)).xyz;
    enamel=vec3(z,vane,alpha);
    gl_Position=projectionMatrix*vec4(localView,1.);
  }
`,se=`
  varying vec3 localView;
  varying vec3 enamel;
  void main(){
    vec3 N=normalize(cross(dFdx(localView),dFdy(localView))+vec3(.00001));
    float rim=pow(1.-sat(abs(dot(normalize(-localView),N))),2.);
    float rings=exp(-78.*abs(fract(enamel.x*5.)-.46));
    float spec=pow(abs(dot(N,normalize(-localView)+vec3(-.2,.3,.1))),12.);
    vec3 metal=mix(a,b,.19+.45*rim)+c*(.26+min(1.,spec)+rings);
    vec3 energy=mix(b,c,.52+.29*rim)*(.87+rim*.81+rings);
    gl_FragColor=vec4(mix(energy,metal,enamel.y),enamel.z*sat(force)*(gl_FrontFacing?.79:.28));
  }
`;var{sin:d,cos:f,PI:v,abs:S,sqrt:le,pow:ce}=Math,_=2*v,y=(r,t,e)=>[t*d(r),e,t*f(r)],C=(r,t,e)=>[t*d(r),2.85+t*f(r),e],T=(r,t,e,i)=>[t*f(r)+i*d(r),e,i*f(r)-t*d(r)],ne=(r,t)=>f(v/t)/f(r%(_/t)-v/t),be=new Set([0,3,4,5,13,16,17,19,25,27,29,31,33,34,35,36]),fe=[1,1,1,1,1,1,2,1,5,12,16,6,6,1,8,2,1,3,2,1,1,2,20,4,8,1,7,1,6,1,9,1,8,8,2,12,1,8,1,24],q=fe.map((r,t)=>({count:r,wrap:be.has(t),closed:t!==16,columns:t===35?10:t===33?46:112/Math.sqrt(r),rows:t===16?48:32/Math.sqrt(r)+9,flatColumns:t===35?8:t===33?21:null}));function O(r,t,e,i){let a=t*2-1,c=e*2-1,o=_*t,p=_*e,n=5.1*e+.14,g=fe[r],s=_*i/g,l=i?1:-1;switch(r){case 0:return C(o,e*2.52,.83*(1-e*e));case 1:return[a*2.21*ce(e+.001,.61)*(1+.17*d(v*e)),n+.28*e*f(a*v*2),1-.91*S(a)];case 2:return[3.7*a,n,.13*(1-a*a)];case 3:case 34:return y(o,(3.66-i*.6)*f(e*1.57),.04+(3.87-i*.46)*d(e*1.57));case 4:return y(o,2.77*f(c*1.57),2.84+2.77*d(c*1.57));case 5:return y(o,2.38,n);case 6:return[l*(.12+3.46*t),.47+3.48*e+1.6*t-.55*t*S(d(6*t*v))*(1-e),.62-1.6*t*t];case 7:return[2.26*a,.11+e*(3.25+2.2*le(1-a*a)),.5-.44*a*a];case 8:return T((i-2)*.516,a*.78*(1-.46*ce(S(c),6)),.18+n-S(i-2)*.28,2.9+.08*f(a*2));case 9:return[(i-5.5)*.62+.37*a*(1-e**7)+.42*e,.07+(4.5+.91*f(i*2.8))*e,.4*f(i*4)+.32*(1-S(a))];case 10:return y(s+a*.094,1.3+1.43*d(v*e),n);case 11:return T(s,a*1.5,n*.84,2.64);case 12:return i<4?T(s*1.5,a*2.1,n*.82,2.1):[2.1*a,i===4?.12:4.29,2.1*c];case 13:return y(o,.82+1.86*c*c,n);case 14:return T(s,a*1.45*d(e*v),n,.68+1.88*d(v*e)-.55*a*a);case 15:return y(s+e*_*1.59,2.35+.24*f(a*1.57),.64+4.5*e+.63*a);case 16:return y(o,2.32+.94*d(p),2.51+.94*f(p));case 17:return T(s,d(o)*2.85,2.92+2.85*f(o),.34*c);case 18:return[l*t*3.23,n-.76*t,2.24-3.54*t];case 19:return C(o,(2.43+.32*f(12*o))*e,.4*(1-e));case 20:return y(a*1.52,2.97+.39*f(e*v),n+.21*d(6*a)*e);case 21:return[l*(.23+2.71*d(e*v)*(1-.28*t)-1.12*t*d(e*v)),n,.33*d(p)+t*.47];case 22:return y(s+a*.15*(1-e**4),2.28+.81*e,.12+e*(i%2?3.47:5.33));case 23:return T(s,a*3.03*(1-e),n,3.03*(1-e));case 24:return T(s*2,a*2.4*(1-e),2.79+(i<4?-1:1)*2.67*e,2.4*(1-e));case 25:return y(o,.72+2.99*e*e*e,.07+4.36*d(e*2.12));case 26:return[a*2.6,.59+4.43*(1-(i+e)/7)+.31*f(a*1.54),1.37-.86*a*a+.48*e];case 27:return C(o,ne(o,8)*2.81*e,-.9*(1-e)**2);case 28:return T(s,1.34*a,.11+e*(5.83-1.94*S(a)**1.39),2.44+.08*f(a*3));case 29:return y(o+3*e,.65+2.67*le(e),n+.53*e*d(3*o));case 30:return[2.5*d(a*1.54),.12+4.25*f(a*1.54),(i-4)*.69+.22*c];case 31:return y(o,2.33+c*f(o*.5),2.85+c*d(o*.5)+1.15*f(o));case 32:return[3.37*a,.41+i*.62+.28*c,.36*c+.52*(1-a*a)];case 33:return i===0?C(o,1.06*e,.52*(1-e*e)):[1.95*d(_*i/7)+.85*e*d(o),2.91+1.95*f(_*i/7)+.85*e*f(o),-.25+.38*(1-e*e)];case 35:return[(i-5.5)*.61+.57*d(o)*(1-e**6),.07+(4.42+.87*d(i*7))*e,.48*f(i*2.1)+e+.59*f(o)*(1-e**6)];case 36:return y(o,3.56*e,4.92-2.37*e*e+.23*e*f(12*o));case 37:return C(s+t*.779+.95*e,.37+e*2.31,.46*t);case 38:return[3.38*a,.11+2.49*(1-f(e*3.89)),2.51*d(e*3.89)+.34*f(a*4)];case 39:return C(s+t*.256,(.01+2.73*e)*ne(s+t*.256,8),.64*(1-e))}}function de(r,t){let{count:e,columns:i,rows:a}=q[r],c=new Q,o=[1,.72,.48,.29][t]||1,p=Math.max(6,Math.ceil(o*i)),n=Math.max(4,Math.ceil(o*a)),g=e*(p+1)*(n+1),s=new N(g*3,3),l=new N(g*2,2),P=new N(g,1),h=g>65535?J:W,$=new h(6*e*p*n,1),b=s.array,k=l.array,V=P.array,x=$.array,m=0,z=0;for(let F=0;F<e;F++)for(let M=0;M<=n;M++)for(let w=0;w<=p;w++,m++){let A=w/p,L=M/n,u=O(r,A,L,F);b[m*3]=u[0],b[m*3+1]=u[1],b[m*3+2]=u[2],k[m*2]=A,k[m*2+1]=L,V[m]=F,!(!M||!w)&&(x[z++]=m-1,x[z++]=m-p-2,x[z++]=m,x[z++]=m,x[z++]=m-p-2,x[z++]=m-p-1)}return c.setAttribute("position",s),c.setAttribute("uv",l),c.setAttribute("part",P),c.setIndex($),c}function pe(r,{form:t,simple:e,attack:i,wrap:a}){let{count:c,closed:o}=q[t],p=Math.max(.15,r.density??1),n=Math.max(9,Math.floor((e?34:88)*p)),g=i?Math.floor((e?46:149)*p*(r.spall??1)):0,s=n+g,l=new Float32Array(s*4),P=h=>h-Math.floor(h);for(let h=0;h<s;h++){let $=P(.377+h*.61803398875),b=P(.186+h*.754877666),k=h%4,V=O(t,h<n&&!a&&k===0?0:$,h<n&&k===1&&o?1:b,h%c),x=4*h;l[x]=V[0],l[x+1]=V[1],l[x+2]=V[2],l[x+3]=h<n?-h-1:h+1}return G({width:1,height:1,count:s,attributes:{anchor:[l,4]}})}function he(r){let t=r?3:7,e=Float32Array.from({length:t},(i,a)=>a);return G({count:t,segX:r?24:72,attributes:{instanceKey:[e,1]}})}function me(){return G({width:1,height:1,segX:44,segY:18,count:4,attributes:{layerIndex:[[0,1,2,3],1]}})}var Pe=new Set([3,4,5,9,10,12,16,17,26,34,35]),ue=["float plate=0.36*edge+.57*cellLight;float trim=smoothstep(.64,.79,cellLight)*.16;",`float z=radius*3.; float orbit=fract(z-.2);
   float letters=abs(sin(theta*30.+floor(z)*43.+sin(clock))*sin(z*16.+sin(theta*27.)*2.6));
   float plate=.82*exp(-abs(orbit-.12)*43.)+.54*smoothstep(.55,.69,letters)*smoothstep(.0,.13,.29-abs(orbit-.58));
   float trim=.78*exp(-abs(length(p)-1.9)*69.)+.19*cellLight;`,`float lines=sin(14.*P.y+sin(P.x*1.72+clock)*2.+sin(P.z*3.-clock)+clock*3.);
   float plate=.39*pow(.5+.5*lines,4.)+.24*pow(.5+.5*cos(P.y*71.+lines*4.-clock*4.),7.);
   float trim=.35*edge;`,`float diamonds=abs(fract((P.x+P.z+P.y)*2.)-.5)+abs(fract((P.x+P.z-P.y)*2.)-.5);
   float plate=.82*exp(-diamonds*9.)+.36*exp(-abs(diamonds-.48)*43.);
   float trim=.48*edge+pow(.5+.5*cos(P.y*12.+clock),14.)*.5;`,`float plate=.19+.31*id+.47*cellLight+.25*sin(2.*theta+P.y*2.+clock);
   float trim=pow(sat(dot(normal,normalize(vec3(sin(clock),.8,.47)))),5.)*.9;`,`float lines=.5+.5*cos(theta*12.+radius*8.+sin(3.*P.y+clock)*3.+4.*clock);
   float plate=.65*pow(lines,5.)+.17*step(.46,lines);float trim=.35*cellLight+.32*edge;`],ge=["P.y*.36+.083*floor(field.x)+.026*field.y","radius*.67+theta*.31830989","P.y*.51+.087*sin(P.x*2.7+P.z+clock)","(P.x+P.z)*.37+abs(P.y-2.67)*.31","P.y*.26-P.x*.42+.075*id","theta*.47746483+radius*.44+.061*sin(3.*P.y-clock)"];function ke({finish:r,raise:t,breaking:e}){return`
      // Short bright leading rail, a broader wake, and a counter-flow in
      // the cell boundaries. Each finish has its own propagation direction.
      float path=${ge[r]||ge[0]};
      float band=abs(fract(path-2.*cycle+.5)-.5);
      float lead=1.-smoothstep(.007,.036+min(.045,fwidth(path)),band);
      float trail=exp(-14.*band);
      float runner=pow(.5+.5*cos(6.283185*(tile.x+tile.y+groupID*.23)-clock*3.),8.);
      float nodes=exp(-length(q)*18.)*pow(.5+.5*sin(clock*3.+id*31.),6.);
      float inkTrace=trail*(.17+.41*plate+.33*trim)+lead*(.18+.36*cellLight);
      bright+=inkTrace+edge*(.15+.95*runner)+nodes*.83;
      bright+=.08*sin(clock*2.+P.y+P.x*.42)*plate;
      ${t?`
      float delay=.052+.69*sat((P.y+.21*P.x+.28*P.z)/6.43)+id*.13;
      delay*=1.-edge*.42;
      visibility=smoothstep(max(0.,delay-.05),delay+.094,build);
      bright+=1.17*exp(-abs(delay-build)*29.);
      `:""}
      ${e?`
      float release=.096+.46*sat(radius*.26)+.32*id+.08*hash(vec2(groupID,seed));
      visibility=1.-smoothstep(release-.041,release+.02,fracture);
      bright+=.91*exp(-abs(release-fracture)*39.);
      `:""}
      if(visibility<.002)discard;
      `}function xe(r,t,e,{form:i,steady:a,wrap:c,impact:o,raise:p,breaking:n}){let g=e.finish??0;return r(t,`
    varying vec3 viewer;
    attribute float part;
    void main(){
      P=position;tile=uv;groupID=part;
      // Rigid in world space. Only released fragments can separate.
      vec3 pos=P;
      ${i===39&&(a||e.shieldMode==="powered")?"pos.xy+=(P.xy-vec2(0.,2.73))*(.21+hash(vec2(part))*.32)*crack*crack;pos.z+=sin(part*53.)*crack;":""}
      vec4 mv=modelViewMatrix*vec4(pos,1.);
      viewer=-mv.xyz*mat3(modelViewMatrix);
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec3 viewer;
    ${e.variationProfile?"uniform vec2 cellPattern;":""}
    float glow(float d,float width){return width/(abs(d)+width);}
    void main(){
      vec2 p=P.xy-vec2(0.,2.73);
      vec3 normal=normalize(cross(dFdx(P),dFdy(P))+vec3(.000001));
      vec3 eye=normalize(viewer);
      float fres=pow(max(0.,1.-abs(dot(normal,eye))),2.);
      vec3 reflected=reflect(-eye,normal);
      float sky=smoothstep(-.3,.7,reflected.y);
      float sun=pow(sat(dot(normalize(vec3(-.31,.53,.74)),reflected)),17.);
      float gleam=exp(-abs(reflected.y+.12+reflected.x*.23)*12.);
      float rim=exp(-abs(reflected.x-.79)*19.);
      float radius=length(p)+.0001,theta=atan(p.y,p.x+.00001);
      vec2 field=vec2(P.x+P.z*.577,P.y-P.z*.352)*2.65;
      ${e.variationProfile?"field=rot(cellPattern.y)*field*cellPattern.x;":""}
      vec2 scale=vec2(1.,1.732);
      vec2 g=mod(field,scale)-scale*.5,h=mod(field+scale*.5,scale)-scale*.5;
      vec2 q=dot(g,g)<dot(h,h)?g:h;
      float id=hash(floor((field-q)*3.+seed));
      q=abs(q);
      float hexd=.5-max(dot(q,vec2(.5,.866)),q.x);
      float cellLight=exp(-abs(hexd)*32.)*(.44+.36*sin(id*55.+clock*2.+P.y));
      vec2 sides=min(tile,1.-tile)/max(fwidth(tile),vec2(.0001));
      float edge=${!a&&c?i===16?"0.":"exp(-.81*sides.y)":"exp(-.81*min(sides.x,sides.y))"};
      ${ue[e.finish]||ue[0]}
      vec3 offset=P-site;
      radius=length(offset)+.0001;
      theta=atan(offset.y,offset.x+.00001);
      float age=max(hit,0.);
      float ring=step(0.,hit)*exp(-age*1.67)*force;
      float shockDistance=radius/max(.25,reach);
      float front=shockDistance-age*6.4;
      float ignite=ring*exp(-abs(front)*3.6);
      float shock=ring*(1.06*glow(front,.071)+.56*glow(shockDistance-age*4.,.12)+1.71*exp(-radius*3.3));
      shock+=ignite*(.61*cellLight+.36*plate+.19*id)+ring*cellLight*glow(front+.71,.16);
      float relight=${o?"smoothstep(.61,.79,cycle)*(1.-smoothstep(.89,.99,cycle))":"0."};
      shock+=relight*glow(radius-16.*(.96-cycle),.134)*(.4+.58*cellLight);
      float damage=crack*smoothstep(-.6,.25,age*8.*reach-radius);
      float split=0.;
      if(damage>.001){
        float w=theta*2.069+seed+.096*sin(9.*radius+theta*7.)+.083*sin(19.*radius+theta*3.);
        float d=abs(fract(w)-.5)*radius;
        float crackLine=glow(d,.012+.24*min(.068,fwidth(d)))*smoothstep(1.3,1.9,damage+hash(vec2(floor(w),seed))+.6-.13*radius);
        float fissure=1.-smoothstep(.009,.058,hexd);
        split=damage*(crackLine*2.6+fissure*.56*step(.45,id));
        if(id>.94-.18*damage && hexd>.022 && radius<3.6*damage && age>.25+id*.43)discard;
      }
      float edgeGlint=(.13+.41*fres)*gleam+.35*sun+.13*rim;
      float bright=.057+.57*plate+.53*trim+.71*edge+.38*fres+.095*id+shock+split;
      bright+=.055*sky+edgeGlint+.33*cellLight*edgeGlint;
      float visibility=1.;
      ${a?"":ke({finish:g,raise:p,breaking:n})}

      ${e.style==="toon"?"bright=floor(bright*4.)*.31;":e.style==="natural"?"bright*=.77;":e.style==="stylized"?"bright=.26*floor(4.*bright)+.12;":""}
      float pane=pow(sat(1.-2.*hexd),3.);
      vec3 rgb=mix(a,b,sat(bright*1.36))+c*(.32*trim+max(0.,bright-.65)*1.03);
      rgb+=c*(sun*.41+.14*gleam+.12*pane)+mix(a,b,.56)*sky*.23;
      rgb*=1.-.52*damage*exp(-radius*1.7);
      float glass=${Pe.has(i)?".82":"1."};
      gl_FragColor=vec4(rgb,sat(bright*.73)*shine*visibility*(gl_FrontFacing?.93:.72)*glass);
    }`,4)}function ye(r,t,e,i){r(t,`attribute vec4 anchor;
    varying vec3 info;
    void main(){
      float sid=abs(anchor.w),ra=hash(vec2(sid,seed)),rb=hash(vec2(sid,seed+57.));
      vec3 p=anchor.xyz;
      float rad=length(p-site);
      float pin=step(anchor.w,0.);
      float alpha=.0,angle=.0;
      vec2 extent;
      if(pin>.5){
        float pulse=pow(.5+.5*cos(clock*3.+ra*6.283185+2.7*p.y),10.);
        alpha=(.11+.87*pulse)*smoothstep(.09+.69*sat(p.y/6.),.19+.69*sat(p.y/6.),build);
        alpha*=1.-smoothstep(.05,.46,fracture);
        extent=vec2(.125+.29*pulse)*(.49+.72*rb);
      }else{
        float detach=${e?`(.079+.029*rad+ra*.111)*${i.toFixed(5)}`:"ra*.21"};
        float age=hit-detach;
        float t=max(age,0.),theta=rb*6.283;
        vec3 direction=normalize(p-site+vec3(.001));
        vec3 vel=(vec3(sin(theta),cos(theta),ra*.5+.09)*(1.+3.*ra)+direction*.87)*force;
        ${e?"vel*=.63;vel.y+=.74;":"p=mix(site,p,.043);"}
        p+=vel*t*reach;
        p.xz+=.09*clamp(flow,vec2(-7.),vec2(7.))*t*t;
        p.y-=3.57*t*t;
        alpha=shine*(1.-smoothstep(.19,1.+rb,t))*step(0.,age)*smoothstep(0.,.11,p.y);
        angle=theta+t*5.;
        extent=vec2(.045+.112*ra,.17+.18*ra)*alpha*${e?"1.61":"1."};
      }
      info=vec3(alpha,pin,rb);tile=uv;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      mv.xy+=rot(angle)*(position.xy*extent)*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
    }`,`varying vec3 info;
    void main(){
      if(info.x<.006)discard;
      vec2 p=tile*2.-1.;
      float d=length(p);
      vec3 color=mix(c*1.41,b,tile.y);
      float opacity=info.x;
      if(info.y>.5){
        float core=exp(-d*d*39.);
        float rays=exp(-min(abs(p.x),abs(p.y))*18.)*(1.-smoothstep(.07,.96,d));
        opacity*=core+.43*rays+.36*exp(-d*4.);
        color=c*(1.17+core)+b*.46;
      }else{
        float shape=max(abs(tile.x-.5)-tile.y*.52,tile.y-.93+.11*p.x);
        shape=max(shape,abs(p.x)*.51+tile.y*.36-.68);
        opacity*=1.-smoothstep(-.014,.02+min(.19,fwidth(shape)),shape);
        float edge=exp(-abs(shape)*52.);
        color=mix(a,b,.21+.52*smoothstep(-.018,.018,p.x)+.18*info.z)+c*(.23+edge);
        opacity*=.88;
      }
      gl_FragColor=vec4(color,opacity);
    }`,5)}var ve=`
uniform float clock,cycle,crack,hit,force,shine,seed,build,fracture;
uniform vec3 a,b,c,site,surfaceNormal;
uniform float reach;
uniform vec2 flow,target;
varying vec3 P;
varying vec2 tile;
varying float groupID;
`,{smoothstep:D}=H,ze=new Set([3,4,5,13,16,19,25,29,31,34,36]);function Ne(r,t){let e=t.variant,i=t.lod>=2,a=!t.shieldMode||t.shieldMode==="still",c=t.shieldMode==="impact",o=t.shieldMode==="break",p=t.shieldMode==="raise",n=t.duration||6,{wrap:g}=q[e],s=w=>({value:w}),l={build:s(1),fracture:s(0),clock:s(0),cycle:s(0),crack:s(0),shine:s(0),hit:s(-1),force:s(t.force??1),seed:s((t.seed??t.id??0)%999*.313),flow:s(new B),target:s(new B((t.impactX??0)*2,(t.impactY??0)*2)),a:s(new j(t.colors[0])),b:s(new j(t.colors[1])),c:s(new j(t.colors[2]))};t.variationProfile&&(l.cellPattern=s(new B(t.variationProfile.density,t.variationProfile.spin)));let P=de(e,t.lod),{p:h,n:$}=R(P,t);l.site=s(h),l.surfaceNormal=s($),l.reach=s(t.shockRadius??1);function b(w,A,L,u){let I=ee({uniforms:l,transparent:!0,side:Y,depthTest:!0,depthWrite:!1,forceSinglePass:!0,blending:K,chunks:["sat","hash21_a","rot"],vertex:ve+A,fragment:ve+L}),U=new Z(w,I);return U.userData.pickShield=u===4,U.frustumCulled=!1,U.renderOrder=u,r.add(U),U}let k=xe(b,P,t,{form:e,steady:a,wrap:g,impact:c,raise:p,breaking:o});k.name="Rigid contact surface",r.userData.setGuarded=()=>{k.material.blending=E};let V=()=>{k.material.blending=K},x=ze.has(e);if(i||te(b,P,x,p,o),a)return l.clock.value=0,l.hit.value=1.6,l.force.value=0,l.crack.value=t.damage,l.shine.value=1,V;let m=(c||o)&&(t.force??1)>0,z,F,M;return m&&(F=b(he(i),oe,ie,5),F.name="Converging lance",i||(M=b(me(),re,se,6),M.name="Helical lance head"),z=X(r,t,[{point:h.toArray(),n:$.toArray(),power:(t.force??1)*(o?1.32:.93),at:.36}],l)),ye(b,pe(t,{form:e,simple:i,attack:m,wrap:g}),o,n),(w,A=0,L=0)=>{V();let u=c||t.shieldMode==="powered"?w/n%1:Math.min(1,w/n);if((c||o)&&l.flow.value.set(A,L),l.clock.value=u*2*Math.PI,l.cycle.value=u,l.hit.value=c||o?(u-.36)*n:1.6,m){let I=l.hit.value;F.visible=I>=-1.05&&I<=.23,M&&(M.visible=I>=-1.05&&I<=.097),z(u*n,A,L)}!c&&!o&&(l.force.value=0),l.crack.value=c||o?Math.max(o?.82:.13,t.damage??0)*D(u,.36,.52)*(c?1-D(u,.72,.98):1):t.damage??0,l.shine.value=o?1-D(u,.78,1):1,l.build.value=p?D(u,0,.24)*(1-D(u,.8,1)):1,l.fracture.value=o?D(u,.39,.77):0}}export{q as a,O as b,Ne as c};
