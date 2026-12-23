import{a as $e}from"./chunk-N5BITUOW.js";import"./chunk-MUELU7UQ.js";import"./chunk-RO6WNI6C.js";import"./chunk-XRMZZSG4.js";import{c as ke,d as we}from"./chunk-MSGRNQMA.js";import"./chunk-TCE2HQOO.js";import"./chunk-NILJDG6C.js";import{c as oe}from"./chunk-XORA44DK.js";import{J as Ve,a as je,c as Ae,i as Ce,r as Ue}from"./chunk-2IJQVXZP.js";import{D as Te,Ea as Ie,F as he,O as te,da as Me,f as qe,h as ze,i as Pe}from"./chunk-NWZ6C47M.js";import"./chunk-6UW75IXT.js";var G=e=>Math.max(0,Math.min(1,e));function Q(e,a){let t=G((a-e.cine.launch)/(e.cine.hit-e.cine.launch));return t*(.65+.35*t)}function X(e,a,t=[]){let i=e.cine,n=a*i.turn+i.angle,o=Math.sin(Math.PI*a)*i.lateral;return t[0]=o*Math.cos(n),t[1]=i.height*(1-a),t[2]=o*Math.sin(n),t}function _e(e,a){return X(e,Q(e,a))}function ae(e,a){let{hit:t,wave:i}=e.cine;return 13.6*(1-Math.exp(-.72*Math.max(0,(a-t)/(i-t))))}function j(e,a,t){let i=G((t-e)/(a-e));return i*i*(3-2*i)}var{sin:K,cos:Fe,PI:ne}=Math,ie=ne*2,pe;function Re(e){let a=e%311*.43;if(pe?.salt===a)return pe;let t=[];function i(n){if(t[n]!==void 0)return t[n];let o=K(n*17.73+a)*8234.82,c=o-Math.floor(o);return n>=0&&n<2048&&(t[n]=c),c}return pe={salt:a,random:i,rail:new Float64Array(344),point:[]}}function Xe(e){let a=[];for(let t=0;t<29;t++){let i=ie*e(t+23),n=2+e(t)*4,o=new Float64Array(28);for(let c=1;c<=14;c++){let l=i+.29*(e(c+t*27)-.5);o[2*c-2]=Fe(l),o[2*c-1]=K(l)}a.push({reach:n,points:o})}return a}function Se(e,a,t){let i=t.paths??=Xe(t.random);e.beginPath();for(let{reach:n,points:o}of i){let c=Math.min(a,n);e.moveTo(0,.1);for(let l=1;l<=14;l++)e.lineTo(c*l/14*o[l*2-2],.1+.19*c*l/14*o[l*2-1])}}function He(e,a,t,i,n){let{rail:o,point:c}=n,l=e.cine.form;for(let v=0;v<=i;v++){let r=a*v/i,s=v*4,[m,d,g]=X(e,r,c),k=K(ne*r);switch(o[s]=m,o[s+1]=d-g*.094,o[s+2]=r,l){case 1:o[s+3]=1.81*k+.03;break;case 2:o[s+3]=1.42*k+.08;break;case 3:o[s+3]=2.1-.43*k;break;case 4:o[s+3]=.76*k+.44*K(r*38.1-t*6.66);break;default:o[s+3]=.32+.38*k}}return o}function Ne(e,{form:a,t,rail:i,steps:n,count:o},c){e.beginPath();let l=ie*c/o;for(let v=0;v<=n;v++){let r=v*4,s=i[r+2],m=c<0?0:i[r+3],d;switch(a){case 1:d=ne*c+s*ne*1.72;break;case 2:d=ie*c/3+s*21-3.2*t;break;case 3:d=ie*c/6+t*.53;break;case 4:d=l+15*s-4*t+3*K(s*13);break;default:d=l+15*s-4*t}e.lineTo(i[r]+m*Fe(d),i[r+1]-m*.13*K(d))}}var{sin:B,cos:Y,PI:ue,exp:me,abs:bt,max:We,min:Ye}=Math,O=2*ue;function Je(e,a,t,i=0,n=0){let o=a.cine,c=o.height,l=t/a.duration,v=Q(a,l),[r,s,m]=a.colors,[d,g,k]=X(a,v),w=ae(a,l),T=(l-o.hit)*a.duration,h=(l-o.echo)*a.duration,u=(z,P)=>j(z,P,l),p=u(0,.1)*(1-u(o.hit+.012,o.hit+.155)),f=u(.044,.17),b=u(o.launch*.43,o.launch-.022)*(1-u(o.launch,o.hit)),x=p*u(.072,o.launch*.57)*(1-u(o.hit-.08,o.hit+.083)),C=o.form===4&&h>=0?me(-h*3.7):0,A=T<0?0:me(-T*3.1),H=u(o.launch-.014,o.launch+.016)*(1-u(o.hit+.028,o.hit+.106))+C,_=t*(o.school===7?-.51:.19)+.59*u(o.launch*.65,o.launch+.022),F=e.globalAlpha*(1-u(.84,.997))*(a.style==="natural"?.78:1),U=a.style==="toon"?1.68:a.style==="stylized"?1.22:1,y=a.lod>1,M=o.order,$=Re(a.seed??a.id),{random:N}=$;e.save(),e.lineWidth=.016,e.lineJoin="round",e.lineCap="round",e.globalCompositeOperation="lighter";let R=(z,P,q)=>{e.globalAlpha=G(P*F),e.strokeStyle=z,e.lineWidth=q*U,e.stroke()},W=(z,P,q,I,L)=>{q<=0||L<=0||(e.beginPath(),e.arc(z,P,q,0,O),e.globalAlpha=G(L*F),e.fillStyle=I,e.fill())},E=(z,P,q,I,L)=>{if(L<.002||q<.001)return;let S=e.createRadialGradient(z,P,0,z,P,q);S.addColorStop(0,I),S.addColorStop(.21,I+"90"),S.addColorStop(.52,I+"36"),S.addColorStop(1,I+"00"),W(z,P,q,S,L)},V=(z,P,q,I,{color:L,alpha:S,width:Z,angle:ee=0})=>{q<=0||S<=.001||(e.beginPath(),e.ellipse(z,P,q,q*I,ee,0,O),R(L,S,Z))},D=(z,P,q,I)=>{e.moveTo(z,P),e.lineTo(q,I)},fe={ctx:e,s:a,c:o,t,H:c,p:l,f:v,hx:d,hy:g,hz:k,front:w,dt:T,echo:h,echoHit:C,flash:A,thrust:H,charge:b,flow:x,lid:p,on:f,spin:_,order:M,low:y,ink:r,amber:s,white:m,wx:i,wz:n,cache:$,random:N,draw:R,dot:W,ring:V,glow:E,line:D,burst:(z,P,q,I,L=m)=>{E(z,P,q*1.32,r,I*.44),E(z,P,q,s,I*.66),E(z,P,q*.48,L,I*.89),o.school===3?(e.globalCompositeOperation="source-over",W(z,P,q*.15,"#070419",I),e.globalCompositeOperation="lighter",V(z,P,q*.15,1,{color:m,alpha:I,width:.022})):W(z,P,q*.084,m,I),e.beginPath();for(let S=0;S<18;S++){let Z=S*O/18+_,ee=(.22+N(S)*.56)*q;D(z,P,z+ee*Y(Z),P+ee*B(Z))}R(s,I*.18,.013*q),e.beginPath(),D(z-q,P,z+q,P),D(z,P-q*.61,z,P+q*.61),R(m,I*.61,q*.006),R(s,I*.11,q*.031),V(z,P,q*.36,.51,{color:m,alpha:I*.73,width:.018,angle:_*.46})},S:u};p>.002&&Ke(fe),v>0&&H>.001&&Qe(fe),T>=0&&Ze(fe),e.restore()}function Oe(e,a,t,i){if(e.moveTo(4.44,0),e.lineTo(4.82,i*.123),e.lineTo(5.43,0),e.moveTo(3.83,0),t===0||t===6)e.lineTo(1.15,i*.85),e.lineTo(3.47,i*.063),t===6&&e.rect(1.6,-.32,1.59,.64);else if(t===1||t===2){a(1.1,0,3.81,0);for(let n=0;n<3;n++)a(1.3+.67*n,0,2.15+.67*n,i*.76)}else e.bezierCurveTo(3.47,1.23*i,1.71,i*(.66+.23*(t%4)),1.28,0),e.quadraticCurveTo(2.42,-.19*i,3.19,.67*i)}function Ke({ctx:e,s:a,c:t,t:i,H:n,p:o,S:c,lid:l,on:v,flow:r,spin:s,order:m,low:d,ink:g,amber:k,white:w,random:T,draw:h,ring:u,dot:p,glow:f,line:b,burst:x,charge:C,thrust:A}){e.save(),e.translate(0,n),e.scale(1,.77-.53*c(t.launch-.035,t.launch+.043));let H=.39+.61*c(0,.113);e.scale(H,H),f(0,0,5.75,g,l*.55);for(let y of[1.25,1.43,2.97,3.83,4.03,4.53,4.64])u(0,0,y,1,{color:k,alpha:l*.94,width:.022}),u(0,0,y,1,{color:g,alpha:l*.37,width:.12});e.save(),e.rotate(s);for(let y=0;y<m;y++){e.rotate(O/m);let M=l*j(0,.075,o-.044*(y/m));e.beginPath(),Oe(e,b,t.school,-1),Oe(e,b,t.school,1),h(k,M,.024),h(g,M*.19,.093),u(3.43,0,.146,1,{color:g,alpha:M,width:.054}),p(3.43,0,.071,w,M)}e.restore(),e.save(),e.rotate(-.65*s),e.beginPath();for(let y=0;y<80;y++){e.rotate(O/80);let M=T(y)<.52?1:-1;b(4.18,0,4.4,0),b(4.39,0,4.3,.076*M),b(4.29,.076*M,4.23,-.075*M),T(y+42)>.5&&b(4.18,0,4.26,.072*M)}h(w,l*v,.034),e.beginPath();for(let y=0;y<216;y++)e.rotate(O/216),b(4.69,0,y%5?4.78:4.86,0);h(g,l*.68,.037),e.restore();let _=m*(d?1:2),F=d?24:60;for(let y=0;y<_;y++){let M=T(y),$=O*y/_+s,N=0,R=0,W=V=>{let D=$-V*(3.46+M*1.5)-V*V*1.66,ce=(1-V)*4.53+.03;N=ce*Y(D),R=ce*B(D)};e.beginPath();for(let V=0;V<=F;V++)W(V/F),e.lineTo(N,R);h(y%3?k:g,r*.52,.025),h(y%3?k:g,r*.095,.105);let E=(i*(.75+M*.17)+M*8)%1;W(E),f(N,R,.27,k,r),e.beginPath();for(let V=0;V<=10;V++)W(We(0,E-V*.015)),e.lineTo(N,R);h(w,r*.72,.034)}let U=Math.max(22,Math.round((d?105:340)*(a.density??1)));for(let y=0;y<U;y++){let M=T(y),$=T(y+47),N=(M+i*(.23+.46*$))%1,R=O*T(y+32)+s-N*N*4.9,W=(1-N)*(3.48+2.01*$);p(W*Y(R),W*B(R),.008+.025*$*$,y%3?w:g,r*B(N*ue))}e.restore(),x(0,n,1.12+C*2.15,l*G(.16+.87*C+A))}function Qe({ctx:e,s:a,c:t,t:i,f:n,cache:o,hx:c,hy:l,hz:v,low:r,dt:s,thrust:m,ink:d,amber:g,white:k,draw:w,burst:T}){let h=t.form===1?2:t.form===2?3:t.form===3?6:9,u=r?35:85,p={form:t.form,t:i,steps:u,count:h,rail:He(a,n,i,u,o)};for(let f=-1;f<h;f++)Ne(e,p,f),f<0?(w(d,m*.16,1.3),w(g,m*.34,.68),w(g,m*.97,.31),w(k,m,.17)):(w(f%2?d:g,m*.47,.11),w(k,m*.52,.025));T(c,l-v*.094,1.97,m*(1-j(0,.12,s)))}function Ze(e){let{ctx:a,s:t,c:i,dt:n,front:o,echo:c,echoHit:l,flash:v,low:r,wx:s,wz:m,cache:d,random:g,ring:k,draw:w,line:T,glow:h,burst:u,ink:p,amber:f,white:b}=e,x=1-j(.37,1.39,n);k(0,.19,o,.18,{color:b,alpha:x,width:.054}),k(0,.19,o,.18,{color:p,alpha:x*.52,width:.31}),k(0,.19,.94*o,.18,{color:f,alpha:x*.71,width:.086}),i.form===4&&c>0&&k(0,.19,11*c,.18,{color:b,alpha:l,width:.145}),Se(a,o,d),w(f,.84,.019),w(p,.26,.079);let C=We(32,Math.round((r?193:615)*(t.density??1)));for(let A=0;A<C;A++){let H=O*g(A),_=g(A+71),F=g(A+94),U=n-.19*F;if(U<0)continue;let y=(.12+U/(1+.62*U))*(1.9+7.86*_),M=y*Y(H)+s*.078*U*U,$=.14+U*(1.52+7.89*F-5.8*U)-.11*(y*B(H)+m*.08*U*U);$<0||(A%6===0?(a.beginPath(),a.ellipse(M,$,.043,.19,F*6+U*3,0,O),w(p,.64,.029)):(a.beginPath(),T(M,$,M+.21*_*Y(H),$+.034*(1.52+7.8*F-11.6*U)),w(A%2?f:b,.73,.027)),A<31&&h(M,$,.51+U,f,x*.073))}i.school&&n<2.1&&et(e),n<.98&&tt(e,x),u(0,.35+j(0,.49,n),3.36+3.33*j(0,.35,n),G(v*1.3+l+.34*x)),h(0,.39,4.31,p,.44*me(-n*.83))}function et({ctx:e,c:a,t,dt:i,ink:n,amber:o,white:c,dot:l,draw:v,ring:r,random:s}){let m=Math.floor(t*16);for(let d=0;d<15;d++){let g=O*d/15,k=s(d+17),w=s(d+233),T=i-.174*k;if(T<=0)continue;let h=j(.03,.46+w*.17,T),u=h*(1-j(.8+k*.49,2.1,T)),p=Y(g),f=B(g)*.18,b=(1.87+w*4.68)*h;if(e.beginPath(),a.school===1){let x=(1.26+2.71*k)*p;e.moveTo(x-.37,2*f),e.lineTo(x+p*b*.46,b),e.lineTo(x+.37,2*f)}else if(a.school===2)for(let x=0;x<=16;x++){let C=x/16;e.lineTo(p*(1.93+4.3*k)*(1-.68*C)+s(d+x+m)-.5,C*(2.5+5.22*w))}else if(a.school===3){if(!d){l(0,2.52*h,2.77*h,"#070419",u);continue}r(0,2.52*h,(2.81+w*.99)*h,.22,{color:o,alpha:u*.54,width:.047,angle:.55*B(g*7+t*.6)});continue}else a.school===4?(e.moveTo(p*.42,0),e.quadraticCurveTo(p*2.7,b*1.16,p*h*5.12,b*.43),e.quadraticCurveTo(p*2.7,b*.72,p*.42,0)):a.school===5?(e.moveTo(p*3.63-.43,f*3),e.lineTo(p*3.63-.43,b*.77),e.lineTo(p*3.63,b),e.lineTo(p*3.63+.43,b*.77),e.lineTo(p*3.63+.43,f*3)):a.school===6?(e.moveTo(p*1.22,0),e.quadraticCurveTo(p*3.3,b*1.3,p*(2.57+3.62*w),b*.39)):(e.moveTo(p*4.61-.76,2*f),e.quadraticCurveTo(p*3.2,b*.75,p*4.09,b*.49),e.lineTo(p*4.61+.76,2*f));v(n,u*.4,.26),v(o,u*.82,.089),v(c,u*.67,.016)}}function tt({ctx:e,c:a,dt:t,amber:i,white:n,draw:o,random:c},l){let v=Ye(1,t*1.88+.12),r=a.school===5?1.46:.93;for(let s=0;s<18;s++){let m=c(s)*O,d=c(36+s);e.beginPath();for(let g=0;g<=24;g++){let k=g/24,w=v*k,T=w*(2.08+5.33*d)*Y(m+.15*w*B(7*w+m)),h=(1-.84*d)*6.3*B(ue*w)*r+.2;e.lineTo(T,h)}o(i,l*.26,.086),o(n,l*.63,.022)}}var se=`
uniform vec3 ink,amber,white;
uniform vec2 wind;
uniform vec3 head;
uniform float zt,p,school,form,orderNo,H,spin,charge,seal,thrust,flight,age,echo,front,burst,flow,opening,afterlight,seed,styleMode,grain;
uniform vec3 curve;
const float PI=3.14159265359,TAU=6.28318530718;
vec2 unit(float a){return vec2(cos(a),sin(a));}
${je}
${Ae}
${Ce}
${Ue}
float mist(vec2 q){
  float n=.5*noise2(q); q=mat2(1.71,-1.27,1.27,1.71)*q+3.1;
  n+=.25*noise2(q);q=mat2(1.1,-1.81,1.81,1.1)*q+6.3;
  n+=.15*noise2(q)+.1*noise2(q*2.35);
  return n;
}
vec3 path(float f){
  vec2 xz=unit(curve.z+f*curve.y)*sin(PI*f)*curve.x;
  return vec3(xz.x,H*(1.-f),xz.y);
}
vec3 grade(vec3 col){
  if(styleMode==1.)return mix(col,vec3(dot(col,vec3(.25,.65,.1))),.25)*.79;
  if(styleMode==2.)return col*1.14;
  if(styleMode==3.)return floor(col*5.+.42)/5.;
  return col;
}
`,J=`
  #include <colorspace_fragment>
`,de=`
  varying vec2 uv0;
  void main(){
    uv0=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;var ot=`
    if(school==1.){
      // Prismatic stalagmites for the frost scripts.
      float radius=(.34+.44*b)*(1.-pow(y,4.))*(.84+.16*step(.22,y));
      float h=(1.87+q*4.68)*t;
      vec2 xz=unit(a)*(1.26+2.71*b+y*h*.46)+unit(phi+a)*radius*t;
      loc=vec3(xz.x,h*y-.13,xz.y);
    }else if(school==2.){
      // Each discharge forks several times with a short return stroke.
      float jitter=floor(zt*16.);
      float fork=hash(vec2(floor(y*17.),k+jitter))-.5;
      float radius=(1.93+4.3*b)*(1.-y*.68)+fork*(1.-y)*1.61;
      a+=.29*sin(7.*y+q*TAU)+.13*fork;
      vec2 xz=unit(a)*radius+unit(a+PI*.5)*x*(.027+.17*q);
      loc=vec3(xz.x,.06+y*(2.5+5.22*q),xz.y);
      vis*=pow(hash(vec2(jitter,k)),2.);
    }else if(school==3.){
      // Rotating accretion lanes around the dark core of an eclipse.
      if(k<.5){
        float rad=(1.18+1.89*t)*sin(y*PI);
        loc=vec3(rad*cos(phi),2.52*t+cos(y*PI)*(1.18+1.89*t),rad*sin(phi));
      }else{
        float theta=a+zt*2.7+TAU*y;
        float rad=(2.84+.94*q+.37*x*sin(PI*y))*t;
        float bank=.64*sin(a*7.+zt*.6);
        loc=vec3(rad*cos(theta),2.52*t+rad*bank*sin(theta),rad*cos(bank)*sin(theta));
      }
    }else if(school==4.){
      // Long translucent petals blossom sequentially and drift open.
      float bend=(.47+q*.43)*pace;
      float rad=(.57+3.33*y+1.2*y*y+1.21*b)*t;
      float broad=sin(y*PI)*(.55+.57*b)*(1.-.33*y);
      vec2 xz=unit(a)*rad+unit(a+PI*.5)*broad*x;
      float h=(.32+3.98*y+1.8*sin(y*PI)-3.4*y*y*bend)*(1.-.69*q);
      loc=vec3(xz.x,t*(h-.25*x*x*broad),xz.y);
    }else if(school==5.){
      // Lancet windows rise from the contact plane, then lose coherence.
      float radius=3.63+.38*floor(k/12.);
      float tx=(a+.24*x*(1.-pow(y,7.)));
      vec2 xz=unit(tx)*radius;
      loc=vec3(xz.x,.12+y*(3.28+2.83*b)*t,xz.y);
    }else if(school==6.){
      // Broad sheets of ejecta with a rough, rapidly collapsing lip.
      float width=(.34+.47*b)*sin(y*PI);
      float rad=1.22+t*y*(2.57+3.62*q);
      vec2 xz=unit(a)*rad+unit(a+PI*.5)*width*x;
      float h=(1.56+4.69*b)*sin(y*2.58)*t;
      loc=vec3(xz.x,max(.03,h*(1.-smoothstep(.4,1.03,d))),xz.y);
      vis*=1.-smoothstep(.63,1.13,d);
    }else{
      // A curling, continuous ring of translucent water with frothy ridges.
      float theta=a+.34*x;
      float curl=sin(y*PI-.27);
      float rad=1.8+3.16*pace+curl*(.74+.75*q);
      vec2 xz=unit(theta)*rad;
      float h=(1.23+1.6*b+.53*sin(theta*9.+zt*4.)+.39*cos(theta*12.-zt))*y*t;
      loc=vec3(xz.x,h*(1.-smoothstep(.47,1.47,d)),xz.y);
      vis*=1.-smoothstep(.84,1.5,d);
    }
`.trim(),at=`
  attribute vec4 organ;
  varying vec2 localUV;
  varying vec3 objectPoint;
  varying float opacity;
  varying float flank;
  void main(){
    float a=organ.x,q=organ.y,b=organ.z,k=organ.w;
    float d=age-.174*b;
    float t=smoothstep(.03,.46+q*.17,d);
    float pace=smoothstep(.13,1.34,d);
    float y=uv.y,x=uv.x*2.-1.,phi=uv.x*TAU;
    localUV=vec2(x,y);
    vec3 loc=vec3(0.);
    float vis=smoothstep(-.012,.11,d)*(1.-smoothstep(.8+b*.49,2.1,d));
    if(vis==0.||afterlight==0.){gl_Position=vec4(0.,0.,2.,1.);return;}
    ${ot}
    loc.xz+=wind*.02*pace*y;
    opacity=vis*afterlight;
    objectPoint=loc;
    flank=k;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(loc,1.);
  }`,it=`
  varying vec2 localUV;
  varying vec3 objectPoint;
  varying float opacity;
  varying float flank;
  void main(){
    vec3 n=normalize(cross(dFdx(objectPoint),dFdy(objectPoint))+vec3(.000001));
    float x=abs(localUV.x),y=localUV.y;
    float vis=opacity;
    if(vis<.001)discard;
    float noise0=noise2(objectPoint.xy*4.7+objectPoint.zy*8.48);
    vec3 col=amber;
    if(school==1.){
      float cuts=abs(fract(localUV.x*3.)-.5);
      float spec=pow(abs(dot(n,normalize(vec3(.39,.21,.93)))),7.);
      float facets=.19+.81*sq(n.y+n.x*.67);
      col=ink*(.16+.42*y)+amber*(.07+.52*facets)+white*(spec*.58+pow(2.*cuts,9.)*.72+noise0*.09);
      vis*=.19+.23*y;
    }else if(school==2.){
      col=ink+white*1.92*exp(-x*8.);
      vis*=(1.-x)*sin(y*PI)*1.46;
    }else if(school==3.){
      if(flank<.5){
        float rim=pow(1.-abs(n.z),2.);
        col=ink*(.11+.77*rim)+amber*rim+.04*white*noise0;
      }else{
        col=amber+white*.47;
        vis*=(1.-x)*sin(PI*y)*(.1+.44*noise0);
      }
    }else if(school==4.){
      float veins=pow(.5+.5*cos(y*72.-x*5.44),9.)*(1.-x);
      col=mix(ink,amber,y)+white*(.42*veins+.93*pow(x,17.)+.51*exp(-x*11.));
      vis*=.41+.38*x;
    }else if(school==5.){
      float arch=abs(length(vec2(x*.36,y-.58))-.37);
      float lattice=exp(-19.*abs(fract((x+y*4.)*2.)-.5));
      col=amber+white*(exp(-arch*157.)+pow(x,23.)+.17*lattice);
      vis*=.13+.56*pow(x,11.)+.57*exp(-arch*151.)+.15*lattice;
    }else if(school==6.){
      float lip=mist(localUV*vec2(2.,6.)-zt*.66);
      col=ink+amber*(.48+lip)+white*.39*sq(lip);
      vis*=smoothstep(.17,.56,lip+.28*(1.-x))*sin(y*PI)*.57;
    }else{
      float rim=pow(y,8.);
      float water=mist(localUV*vec2(3.2,1.77)-zt*1.3);
      col=ink*.34+amber*water+white*rim*(.23+1.36*noise0);
      vis*=(1.-sq(x))*(.29+.29*y);
    }
    gl_FragColor=vec4(grade(col),max(.0,vis));
    ${J}
  }`;function Le(e,a,t,i){let n=[0,17,31,11,18,12,23,15][a.school],o=t>=2?17:37,c=[0,6,2,48,8,11,6,17][a.school],l=new Float32Array(n*4);for(let r=0;r<n;r++){let s=4*r;l[s]=2*Math.PI*r/n,l[s+1]=i(233+r),l[s+2]=i(17+r),l[s+3]=r}let v=oe({width:1,height:1,segX:c,segY:o,count:n,attributes:{organ:[l,4]}});return e("Elemental recoil",v,at,it,5)}var nt=`
  float aa=.003;
  float line(float d,float w){return (1.-smoothstep(w,w+aa,abs(d)))*min(1.,(w+.003)*3./aa);}
  float seg(vec2 p,vec2 a,vec2 b){
    vec2 d=b-a;
    return length(p-a-d*sat(dot(p-a,d)/dot(d,d)));
  }
  float glyph(vec2 q,float k){
    vec2 a=vec2(0.,.115),b=vec2(0.,-.115),c=vec2(.082,.036);
    float d=seg(q,a,b);
    q.x*=mod(k,2.)<1.?-1.:1.;
    if(mod(k,4.)<2.) d=min(d,seg(q,a,c));
    else d=min(d,seg(q,c,vec2(-.063,.078)));
    if(mod(k,8.)<4.)d=min(d,seg(q,c,vec2(-.067,-.061)));
    else d=min(d,seg(q,vec2(.057,.055),b));
    if(k>7.)d=min(d,seg(q,b,vec2(-.071,-.034)));
    if(k>11.)d=min(d,seg(q,vec2(-.071,-.034),vec2(.042,.083)));
    return line(d,.011);
  }
`.trim(),st=`
    // A different architectural motif for each family.
    float inside=0.,motif=0.;
    vec2 tip0=vec2(3.83,0.);
    if(school==0.){
      // Long interlacing sun-spokes over a six-petal rosette.
      float q=length(arm-vec2(1.52,1.99));
      motif=line(q-2.27,.013)+.69*line(q-2.16,.007);
      inside+=line(seg(arm,tip0,vec2(1.15,.85)),.016)+.55*line(seg(arm,tip0,vec2(1.22,.71)),.007);
      accents+=line(length(arm-vec2(3.39,0.))-.16,.015);
      hot+=line(length(arm-vec2(3.39,0.)),.056);
    }else if(school==1.){
      motif=line(arm.y,.026)+line(arm.y-.11,.01);
      float y=abs(arm.x-arm.y*.87-2.15);
      inside=line(y,.026)+line(y-.32,.01)+line(arm.x-arm.y*.91-1.11,.018);
      accents+=line(abs(arm.x-3.)+.66*arm.y-.53,.022);
    }else if(school==2.){
      float x=arm.x-.24*sin(5.*arm.y)-.41*arm.y;
      motif=line(fract(x*.93)-.5,.015);
      inside=line(seg(arm,vec2(.08,.99),tip0),.04)+line(arm.y-.06,.011);
      hot+=line(x-2.-sin(zt*7.)*.2,.04);
    }else if(school==3.){
      float crescent=length(unit(d*k+r*1.68)*vec2(.09,.18)+vec2(r-2.62,0.));
      motif=line(crescent-.73,.014);
      inside=line(fract(arm.x*.67+arm.y*.77)-.5,.009)+line(r-2.07,.062);
      hot+=line(r-1.97,.018);
    }else if(school==4.){
      float leaf=length(arm-vec2(2.5,1.07));
      motif=line(leaf-1.69,.019)+line(leaf-1.45,.013);
      inside=line(length(arm-vec2(2.4,-1.01))-1.61,.028);
      accents+=line(arm.y,.012)*step(r,3.8);
    }else if(school==5.){
      float arch=length(arm-vec2(2.48,-.59));
      motif=line(arch-1.4,.032)+line(arch-1.28,.01);
      inside=line(arm.y-.37,.02)+line(length(arm-vec2(2.82,0.))-.38,.025);
      hot+=line(abs(arm.x-3.15)+arm.y-.22,.013);
    }else if(school==6.){
      motif=line(max(arm.y-.34,abs(arm.x-2.6)-.87),.017);
      inside=line(arm.y-.13,.014)+line(abs(arm.x-2.34)-.65,.025);
      hot+=line(arm.y,.048)*step(2.98,r)*step(r,3.56);
    }else{
      float wv=cos(k*d+3.7*r-zt);
      motif=line(r-2.43-.87*wv,.026)+line(r-2.56-.88*wv,.009);
      inside=line(r-3.07+.45*wv,.013)+line(r-1.95+.56*wv,.019);
      accents+=line(length(arm-vec2(3.18,.37))-.31,.018);
    }
`.trim(),ve=`
  varying vec2 uv0;
  ${nt}
  void main(){
    vec2 xy=uv0;
    float r=length(xy)+.0001, a=atan(xy.y,xy.x+.00001);
    aa=clamp(fwidth(r)*.82,.002,.07);
    if(r>5.85)discard;
    float k=orderNo;
    float d=a+spin;
    float w=(fract(d*k/TAU+.5)-.5)*TAU/k;
    vec2 arm=unit(w)*r;
    arm.y=abs(arm.y);
    float fade=smoothstep(.0,.082,p-.046*r/5.-.027*sin(d*3.))*seal;
    float wheel=0.,runes=0.,accents=0.,hot=.0;
    // The exposed extremities finish as lancet points with small satellite diamonds.
    vec2 tip=arm-vec2(4.79,0.);
    float diamond=abs(tip.x)*.31+tip.y;
    wheel+=line(diamond-.115,.015)+line(diamond-.062,.01);
    hot+=1.13*line(tip.y,.014)*smoothstep(4.43,4.87,r)*(1.-smoothstep(4.94,5.6,r));
    wheel+=line(r-4.64,.018)+line(r-4.53,.014)+line(r-4.03,.024)+line(r-3.93,.009);
    float marks=abs(fract((a-spin)*216./TAU)-.5);
    accents+=line(r-4.72,.048)*smoothstep(.2,.48,marks)*.7;
    wheel+=.8*line(r-3.83,.031)*step(.3,fract((a+spin*.57)*k*4./TAU));
    if(abs(r-4.289)<.226){
      float i=(a-spin*.65)*80./TAU;
      float index=floor(fract(floor(i)/80.)*80.+.1);
      runes=glyph(vec2((fract(i)-.5)*.338,(r-4.289)*.76),floor(16.*hash(vec2(index,seed))));
    }
    ${st}
    float mask=smoothstep(1.04,1.49,r)*(1.-smoothstep(3.77,3.94,r));
    float crossline=cos((fract((a-spin)*k/TAU)-.5)*TAU/k)*r;
    wheel+=line(r-1.25,.019)+line(r-1.42,.012)+line(r-2.97,.008)+mask*(.53*motif+.68*inside);
    accents+=mask*(.42*line(crossline-2.4,.016)+.68*line(crossline-3.43,.013));
    float draw=smoothstep(.4,.99,opening+.25*cos(a*3.));
    float sparkle=pow(.5+.5*cos(d*k),13.);
    accents+=draw*(line(r-4.57,.013)+line(r-3.61,.039)*sparkle);
    vec3 circuit=amber*(wheel*.62+hot*.43)+white*(runes*.8+hot*.61)+ink*(accents*2.16+.42*runes);
    vec3 aura=amber*(exp(-abs(r-4.58)*15.)*.26+exp(-abs(r-1.32)*7.)*.17);
    float halo=mist(xy*.8+unit(d*2.)*1.33-zt*.17);
    float swirl=pow(.5+.5*cos(17.*a+1.6*log(r)+zt*2.77),10.);
    vec3 fog=ink*(.16+.84*halo*halo+.43*swirl)*(.6+.22*charge)*(1.-smoothstep(3.82,5.48,r));
    vec3 col=grade(circuit*(1.04+.48*sparkle+.31*charge)+fog+aura)*fade;
    float vis=max(col.r,max(col.g,col.b));
    if(vis<.001)discard;
    float opacity=min(1.,vis*1.8);
    gl_FragColor=vec4(col/opacity,opacity);
    ${J}
  }`;var lt=`
  vec3 place(float u,float kind,float i,float a,float q){
    if(kind==0.){
      float r=(1.-u)*4.53+.03, phi=a+spin-u*(3.46+q*1.5)-u*u*1.66;
      float amp=sin(PI*u);
      vec2 xz=unit(phi)*r;
      float y=H-amp*(.31+1.23*q)+.17*amp*sin(zt*4.+u*12.+a);
      return vec3(xz.x,y,xz.y);
    }
    if(kind==1.){
      float r=3.+q*1.81;
      float phi=a+u*TAU+spin*(i<2.?-1.:1.);
      float hang=sin(phi+zt*.77+a);
      vec2 xz=unit(phi)*r;
      return vec3(xz.x,H+((i<2.?-.85:.83)+.39*hang)*opening,xz.y);
    }
    if(kind==2.){
      float f=u*flight;
      vec3 center=path(f);
      vec2 offset=vec2(0.);
      if(i>.1){
        float spread=.24+.37*sq(sin(PI*f));
        float angle=a+f*(14.5+q*3.)-zt*4.;
        if(form==1.){angle=PI*mod(i,2.)+f*PI*1.72;spread=1.81*sin(PI*f)+.03;}
        if(form==2.){angle=TAU*mod(i,3.)/3.+f*21.-zt*3.2;spread=1.42*sin(PI*f)+.08;}
        if(form==3.){angle=TAU*mod(i,6.)/6.+zt*.53;spread=2.1-.43*sin(PI*f);}
        if(form==4.){angle+=3.*sin(f*13.);spread=.76*sin(PI*f)+.44*sin(f*38.1-zt*6.66);}
        if(school==2.)spread+=.26*grain*(noise2(vec2(f*34.,i+floor(zt*13.)))-.5);
        if(school==7.)spread+=.21*sin(29.*f-zt*5.);
        float shear=noise2(vec2(f*23.+zt*4.,i+seed))-.5;
        float tear=noise2(vec2(f*67.-zt*7.,q*16.))-.5;
        angle+=grain*(shear*.94+tear*.46);
        spread*=1.+grain*(shear*.78+tear*.29);
        offset=unit(angle)*spread;
      }
      return center+vec3(offset.x,0.,offset.y);
    }
    if(kind==3.){
      float angle=a+u*TAU;
      float radial=front*(.94+.08*q)+.16*sin(angle*11.+i+zt)+.07*sin(angle*28.-zt*6.);
      float y=.18+.49*q+.25*sin(angle*13.+i*3.);
      vec2 xz=unit(angle)*radial;
      return vec3(xz.x,y,xz.y);
    }
    float d=max(age,0.);
    float start=clamp(.65*d-.36,0.,1.),end=clamp(d*1.88+.12,0.,1.);
    float h=mix(start,end,u);
    float v=(school==5.||school==1.)?1.46:.93;
    float radius=h*(2.08+5.33*q);
    radius+=grain*(noise2(vec2(h*14.,a+zt))-.5)*.51;
    float y=(1.-.84*q)*3.76*sin(PI*h)*v+.2+.3*h*sin(a*7.+h*3.);
    vec2 xz=unit(a+.15*h*sin(7.*h+a))*radius;
    return vec3(xz.x,y,xz.y);
  }
`.trim(),ge=`
  attribute vec4 info;
  varying vec2 uv0;
  varying vec3 color;
  varying float alpha;
  varying float layer;
  ${lt}
  void main(){
    float u=uv.x,k=info.x,i=info.y,a=info.z,q=info.w;
    // Inactive strips have zero width along their entire length.
    if((k==2.&&flight<.0001)||(k==3.&&age<=.0)||(k==4.&&(age<=.0||age>=1.))){gl_Position=vec4(0.,0.,2.,1.);return;}
    float width=0.;
    uv0=vec2(u,(uv.y-.5)*2.);
    layer=k;
    vec3 loc=place(u,k,i,a,q);
    vec3 pos=(modelViewMatrix*vec4(loc,1.)).xyz;
    vec3 diff=mat3(modelViewMatrix)*(place(u+.001,k,i,a,q)-loc);
    vec2 normal=vec2(-diff.y,diff.x)/max(.000001,length(diff.xy));
    color=amber;
    alpha=0.;
    if(k==0.){
      float packet=exp(-sq((u-fract(zt*(.75+q*.17)+q*8.))/.074));
      float ripple=pow(.5+.5*cos(u*21.-zt*16.+i*11.),4.);
      width=(.033+.043*ripple+.103*packet)*(.57+.74*charge)*(.56+.54*opening);
      color=mod(i,3.)<.1?ink*1.84:mix(amber,white,.19*packet);
      alpha=flow*sat(.19+ripple*.63+packet)*sin(PI*u)*.73;
    }else if(k==1.){
      width=.029+.024*q;
      color=i<2.?ink*1.6:amber;
      alpha=seal*opening*(.33+.46*sin(u*PI))*(.56+.4*cos(66.*u+zt*2.7));
    }else if(k==2.){
      float mainRay=1.-step(.5,i);
      width=(mainRay>.5?.388+.15*grain*noise2(vec2(u*5.,zt*12.)):.039+.111*q);
      if(form>0.&&i>.5)width*=1.22;
      if(form==3.&&i>.5)width*=1.5;
      if(mainRay>.5&&form==0.)width*=1.19;
      width*=(.64+.32*thrust+.27*burst)*(.69+.51*noise2(vec2(i+seed,u*34.-zt*9.)));
      color=mainRay>.5?amber:mix(ink*1.4,white,q*.66);
      alpha=thrust*(mainRay>.5?1.:.49+.46*q)*smoothstep(0.,.068,flight);
    }else if(k==3.){
      width=.021+.062*q;
      color=mod(i,2.)<.5?amber:ink*1.7;
      alpha=smoothstep(.04,.18,age)*(1.-smoothstep(.42,1.31,age))*(.39+.17*sin(a+u*84.+zt*7.));
    }else{
      width=(.021+.081*pow(q,3.))*max(.0,sin(u*PI));
      color=mix(amber,white,q*.51);
      alpha=smoothstep(0.,.053,age)*(1.-smoothstep(.12,1.,age))*(.56+.3*q);
    }
    pos.xy+=normal*width*uv0.y*length(modelViewMatrix[0].xyz);
    gl_Position=projectionMatrix*vec4(pos,1.);
  }`,ye=`
  varying vec2 uv0;
  varying vec3 color;
  varying float alpha;
  varying float layer;
  void main(){
    if(alpha<.00001)discard;
    float d=abs(uv0.y);
    float thin=exp(-d*d*17.);
    float rim=exp(-sq((d-.55)/.12));
    float speck=1.+.53*noise2(uv0*vec2(144.,6.)-zt*12.);
    vec3 col=color*speck*(.85*thin+.22*rim+.37*(1.-d));
    col+=white*sq(thin)*.72;
    if(layer==2.)col*=.61+.28*noise2(vec2(uv0.x*86.-zt*18.,uv0.y*4.));
    if(layer>=3.)col*=smoothstep(.21,.72,noise2(uv0*vec2(47.,2.)-zt));
    gl_FragColor=vec4(grade(col),max(0.,alpha));
    ${J}
  }`;var be=`
  varying vec2 uv0;
  void main(){
    float r=length(uv0)+.0001;
    float theta=atan(uv0.y,uv0.x+.0001);
    float n=mist(uv0*1.3+seed),grit=noise2(uv0*13.+seed);
    float front0=r-front+.72*(n-.5);
    float pulse=exp(-abs(front0)*4.7)+.21*exp(-abs(front0)*1.36);
    float burn=exp(-.19*r)*(1.-smoothstep(front-.5,front+.14,r));
    float crevice=1.;
    float branches=1.;
    float wobble=.6*(n-.5)/(.5+r),branchWave=.07*sin(8.*r);
    for(int j=0;j<2;j++){
      float k=float(j);
      float x=(theta+.43*k+wobble+.027*sin(r*3.1+k))/(2.*PI)*(16.+k*13.);
      float split=abs(fract(x)-.5)*r;
      float gate=hash(vec2(floor(x),k+seed));
      crevice=min(crevice,split+smoothstep(.01,.53,r*.27-gate*1.84));
      branches=min(branches,abs(fract(x-branchWave)-.62)*r);
    }
    float lava=exp(-crevice*18.)*(.46+.85*grit)+exp(-branches*36.)*.4*step(.44,n);
    float rim=exp(-abs(r-2.32+(n-.44)*1.9)*5.);
    float rays=pow(.5+.5*sin(theta*orderNo*2.+n*1.8),6.);
    float smoke=mist(uv0*.77-zt*.66-.035*wind*age);
    float ripple=.37*exp(-abs(r-front*.81+n-.5)*7.);
    float earthshine=(.43+.4*rays)*exp(-r*.47)*(.34+.99*burst);
    vec3 col=ink*(.19+.45*rays)*burn+amber*(lava*2.08+.52*rim+earthshine)*burn;
    col+=(amber+white*.58)*(pulse+ripple)*(.24+1.23*smoke)*(1.-smoothstep(.54,1.5,age));
    col+=white*(.24*sq(lava)+.18*rim)*burn;
    if(form==4.)col+=(amber*1.3+white*.4)*exp(-abs(r-echo*11.+n*.34)*4.8)*step(.0,echo)*(1.-smoothstep(.4,1.27,echo));
    if(school==3.)col*=smoothstep(.6,2.1,r);
    float op=min(1.,max(max(col.x,col.y),col.z)*2.);
    if(op<.001)discard;
    gl_FragColor=vec4(grade(col)/op,afterlight*op);
    ${J}
  }`;var rt=`
    if(k==0.){
      extent=vec2(1.14+charge*2.37+.11*sin(zt*12.));
      alpha=seal*sat(.13+.86*charge+thrust);
    }else if(k==1.){
      loc=head;
      extent=vec2(2.23,2.4);
      alpha=thrust*smoothstep(.0,.04,flight)*(1.-smoothstep(.0,.12,age));
    }else if(k==2.||k==3.){
      float tt=k==2.?age:echo;
      loc.y=.22+.72*smoothstep(.0,.19,tt);
      extent=vec2(8.67,7.44)*(.35+.91*smoothstep(.0,.41,tt));
      if(k==3.)extent*=.77;
      alpha=.49*step(0.,tt)*(1.-smoothstep(.03,.91,tt));
    }
`.trim(),ct=`
    if(k>=8.){
      float d0=max(.0,age-q*.18);
      float radius0=front*(.3+.64*q);
      if(k==9.)radius0*=.26;
      vec2 plume=unit(a)*radius0+wind*.098*d0*d0;
      loc=vec3(plume.x,.12+(.12+1.82*b)*d0,plume.y);
      float ext=.21+smoothstep(.0,1.1,d0)*(1.08+q*1.92);
      extent=vec2(ext,ext*(.62+q*.5));
      if(k==9.){loc.y+=1.36*d0;extent.y*=1.46;}
      turn=a+d0*.37;
      alpha=smoothstep(.0,.21,d0)*(1.-smoothstep(.49,2.52,d0))*.58*afterlight;
      color=mix(ink,amber,q);
    }else{
      float d=max(.0,age-.17*sq(b));
      float speed=1.89+q*7.9;
      float up=1.53+7.86*b;
      float radius=(.12+d/(1.+.62*d))*speed;
      if(school==1.)up*=1.24;
      if(school==4.)radius*=.81;
      if(school==5.){up*=1.41;radius*=.71;}
      if(school==7.)radius*=1.29;
      float g=school==4.?3.7:5.82;
      float altitude=.14+d*(up-g*d);
      vec2 xz=radius*unit(a)+wind*.078*d*d;
      loc=vec3(xz.x,altitude,xz.y);
      float op=step(.0,age-.17*sq(b))*smoothstep(-.01,.26,altitude)*afterlight;
      if(k==6.){
        extent=vec2(.01+.043*sq(b),.088+.38*sq(q))*(1.-smoothstep(.15,.64,d)*.78);
        color=b>.24?mix(amber,white,.6*b):ink*2.;
        vec3 velocity=mat3(modelViewMatrix)*vec3(cos(a)*speed,up-2.*g*d,sin(a)*speed);
        turn=-atan(velocity.x,velocity.y+.00001);
        alpha=op;
      }else{
        extent=vec2(.028+.131*q,.074+.276*b);
        if(school==1.)extent.y*=1.64;
        turn=a+7.4*d*q;
        color=mix(amber,ink,b);
        alpha=op;
      }
    }
`.trim(),le=`
  attribute vec4 info;
  varying vec2 uv0;
  varying float type;
  varying vec3 color;
  varying float alpha;
  varying float spin0;
  void main(){
    float k=info.x,a=info.y,q=info.z,b=info.w;
    type=k;
    uv0=(uv-.5)*2.;
    vec3 loc=vec3(0.,H,0.);
    color=amber;
    alpha=0.;
    spin0=a;
    float turn=0.;
    vec2 extent=vec2(0.);
    ${rt}
    else if(k==4.){
      // Dust coalescing among the engraved rings.
      float u=fract(q+zt*(.23+.46*b));
      float phase=a+spin-4.9*u*u;
      float r=(1.-u)*(3.48+2.01*b);
      vec2 flat0=unit(phase)*r;
      loc=vec3(flat0.x,H-(.12+q)*sin(u*PI)*1.79+.14*sin(a),flat0.y);
      alpha=flow*sin(u*PI);
      extent=vec2(.029+.071*b*b);
      color=mod(a,2.)<.6?ink*1.94:white;
    }else if(k==5.){
      float u=fract(q+zt*(.82+.58*b));
      loc=path(flight*u);
      vec2 xz=unit(a+zt)*(.43+.82*b);
      loc.xz+=xz;
      alpha=thrust*sin(u*PI);
      extent=vec2(.013+.034*b,.044+.44*q);
      color=q<.42?ink*1.91:white;
    }else ${ct}
    // Per-instance alpha is identical at all four corners.
    if(alpha==0.){gl_Position=vec4(0.,0.,2.,1.);return;}
    vec4 mv=modelViewMatrix*vec4(loc,1.);
    float c=cos(turn),s=sin(turn);
    mv.xy+=mat2(c,s,-s,c)*(uv0*extent)*length(modelViewMatrix[0].xyz);
    gl_Position=projectionMatrix*mv;
  }`,ft=`
    if(type<1.5){
      float n=mist(q*4.44+unit(3.*a+zt*2.)*.46-zt);
      float rays=pow(max(.0,cos(14.*a+spin)),9.)*(1.-r);
      float edge=r-.118-.064*(n-.5);
      float corona=exp(-abs(edge)*23.);
      float orb=smoothstep(.0,.03,-edge);
      float streak=exp(-abs(q.y)*131.)*pow(1.-abs(q.x),2.)+.5*exp(-abs(q.x)*111.)*sq(1.-abs(q.y));
      float arch=abs(length(q*vec2(.81,1.91))-.293+.061*sin(2.*a+zt*4.5));
      float trace=exp(-arch*128.);
      col=(.03+.56*n)*(amber+ink)*exp(-r*4.74)*1.71;
      col+=white*(.39*trace+1.34*streak+.81*corona);
      col+=amber*(.77*corona+.54*rays*n+.6*trace)+ink*.28*streak;
      col+=ink*exp(-abs(r-.22+.11*(n-.5))*47.)*(.44+.91*n);
      col+=orb*(white*2.1+amber);
      if(school==3.)col*=smoothstep(.12,.18,r);
      if(type==1.)col+=white*(.37*exp(-abs(q.x)*33.))+.26*ink*exp(-abs(r-.41)*41.);
      op*=1.-smoothstep(.68,1.,r);
    }else if(type<3.5){
      float d=type==2.?age:echo;
      float n=mist(q*4.31+unit(3.*a+1.)*.61-d*1.3);
      float flames=mist(q*8.01+2.31*n+unit(a)*2.-d*3.);
      float f=sat((.51+n*.61+flames*.41)*(.82-r)*1.38);
      float spikes=pow(.5+.5*cos(orderNo*2.*a+.67*sin(a*7.)),12.)*sq(1.-r);
      float streak=exp(-abs(q.y)*96.)*(1.-r);
      float t0=1.-smoothstep(.03,.76,d);
      float edge=.19+.42*sat(d*1.2);
      float crown=exp(-abs(r-edge+.21*(flames-.5))*21.);
      col=(ink*.35+amber*.82)*f*f*flames*1.12;
      col+=white*(t0*t0*pow(f,4.)*1.44+1.06*streak+.27*crown*flames);
      col+=amber*(1.94*spikes+streak+crown)*flames;
      if(school==3.)col*=smoothstep(.13,.41,r+.12*n);
      op*=1.-smoothstep(.54,.91,r);
    }
`.trim(),re=`
  varying vec2 uv0;
  varying float type;
  varying vec3 color;
  varying float alpha;
  varying float spin0;
  void main(){
    if(alpha<.001)discard;
    vec2 q=uv0;
    float r=length(q);
    if(r>1.)discard;
    float a=atan(q.y,q.x+.00001);
    vec3 col=color;
    float op=alpha;
    ${ft}
    else if(type==4.){
      float pin=exp(-min(abs(q.x),abs(q.y))*11.)*(1.-r);
      op*=1.64*exp(-sq(r)*12.)+.73*pin;
    }else if(type==7.){
      vec2 v=abs(q);
      float facet=.67*v.y+v.x;
      if(facet>.66)discard;
      op*=.84;
      col*=.12+.46*step(.0,q.x+q.y*.21)+.53*exp(-abs(facet-.66)*15.);
      col+=.61*white*exp(-abs(facet-.66)*54.);
    }else if(type>7.){
      float n=mist(q*2.3+spin0-zt*.51);
      float s=mist(q*4.67-zt*.34+2.86*n);
      op*=smoothstep(.17,.61,s-.27*r)*(1.-smoothstep(.23,.94,r));
      col=mix(vec3(.019,.024,.044),color*.28,.29+.7*burst)+white*sq(s)*(.06+.31*burst);
    }else{
      op*=exp(-sq(q.x)*6.)*(1.-r)*1.61;
      col+=.66*white*exp(-sq(q.x)*26.);
    }
    gl_FragColor=vec4(grade(col),op);
    ${J}
  }`;var Be=Math.PI*2,pt=[590,160,590,164,43,21];function xe(e,a=1){return oe({width:1,height:1,segX:a,count:e.length/4,attributes:{info:[e,4]}})}function Ee(e,a,t){let i=a<=1,n=[e*(i?2:1),4,i?13:7,i?5:2,i?28:12],o=new Float32Array(4*n.reduce((l,v)=>l+Math.max(0,Math.ceil(v)),0)),c=0;for(let[l,v]of n.entries())for(let r=0;r<v;r++)o[c++]=l,o[c++]=r,o[c++]=Be*r/v,o[c++]=t(r+43*l);return xe(o,[160,112,72,48][a])}function De(e,a,t){let i=Math.min(1.6,Math.max(.15,a)),n=[1,1,1,e===4?1:0,...pt.map((s,m)=>Math.ceil(s*(m<4?i:Math.min(1,i))))],o=n[8]+n[9],c=n.reduce((s,m)=>s+m,0)-o,l=new Float32Array(4*c),v=new Float32Array(4*o),r=0;for(let[s,m]of n.entries()){s===8&&(r=0);let d=s>=8?v:l;for(let g=0;g<m;g++)d[r++]=s,d[r++]=Be*t(g+s*671),d[r++]=t(g+73*s+7),d[r++]=t(g+557*s)}return{dust:xe(v),sparks:xe(l)}}var mt=["zt","p","spin","charge","seal","thrust","flight","age","echo","front","burst","flow","opening","afterlight"];function Ge(e,a){let t=a.cine,i=a.lod|0,n={ink:new te(a.colors[0]),amber:new te(a.colors[1]),white:new te(a.colors[2]),H:t.height,orderNo:t.order,school:t.school,form:t.form,curve:new he(t.lateral,t.turn,t.angle),styleMode:{natural:1,stylized:2,toon:3}[a.style]||0,head:new he,wind:new Te,seed:(a.seed??a.id)%311,grain:a.turbulence??1};for(let h of mt)n[h]=0;let o=Object.fromEntries(Object.entries(n).map(([h,u])=>[h,{value:u}]));function c(h,u,p,f,b,x=!1){let C=Ve({uniforms:o,side:qe,transparent:!0,forceSinglePass:!0,depthWrite:!1,blending:x?ze:Pe,colorspace:!1,vertex:se+p,fragment:se+f}),A=new Me(u,C);return A.name="Judgment / "+h,A.renderOrder=b,A.frustumCulled=!1,e.add(A),A}function l(h,u,p,f,b){let x=c(h,new Ie(u,u),de,f,b);return x.position.y=p,x.rotation.x=Math.PI/2,x}let v=l("Inscription",11.84,t.height,ve,2),r=l("Shock and faults",30,.096,be,3),s=h=>{let u=Math.sin(h*17.73+n.seed*.43)*8234.82;return u-Math.floor(u)};c("Threads, lance and shock",Ee(t.order,i,s),ge,ye,6);let{dust:m,sparks:d}=De(t.form,a.density??1,s),g=$e(e,a,!0),k=t.school>0?Le(c,t,i,s):null,w=c("Pressure dust",m,le,re,4,!0);c("Radiant core and ejecta",d,le,re,7);let T=[];return(h,u=0,p=0)=>{let f=h/a.duration,b=Q(a,f),x=(f-t.hit)*a.duration,C=(f-t.echo)*a.duration;g(x,f);let A=x<0?0:Math.exp(-x*3.1),H=t.form===4&&C>0?Math.exp(-C*3.7):0,_=j(0,.085,f)*(1-j(t.hit+.012,t.hit+.155,f)),F=1-j(.84,.997,f);o.zt.value=h,o.p.value=f,o.age.value=x,o.echo.value=C,o.seal.value=_,o.afterlight.value=F,o.flight.value=b,o.front.value=ae(a,f),o.burst.value=A+H,o.spin.value=h*(t.school===7?-.51:.19)+.59*j(t.launch*.65,t.launch+.022,f),o.flow.value=_*j(.072,t.launch*.57,f)*(1-j(t.hit-.08,t.hit+.083,f)),o.opening.value=j(.045,.19,f),o.charge.value=j(t.launch*.43,t.launch-.022,f)*(1-j(t.launch,t.hit,f)),o.thrust.value=j(t.launch-.014,t.launch+.016,f)*(1-j(t.hit+.028,t.hit+.106,f))+H,o.head.value.fromArray(X(a,b,T)),o.wind.value.set(u,p),v.visible=_>.002,r.visible=x>=0&&F>0,w.visible=r.visible,k&&(k.visible=r.visible&&x<2.31)}}var Qt=we({key:"judgment",kinds:[ke({kind:"judgment",render:Ge,flat:Je,camera:{head:_e}})]});export{Qt as default};
