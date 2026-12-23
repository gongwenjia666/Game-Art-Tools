import{a as fo,b as E,c as I}from"./chunk-OL4LW6HG.js";import{d as lo}from"./chunk-NILJDG6C.js";import{c as ro}from"./chunk-XORA44DK.js";import{J as co,x as ao}from"./chunk-2IJQVXZP.js";import{D as io,O as so,da as no,f as oo,h as to,i as eo}from"./chunk-NWZ6C47M.js";import{a as J}from"./chunk-Z6D47EXR.js";var{PI:D,cos:K,sin:S,pow:To,abs:q,max:X,min:G}=Math,$=D*2,Po=[64,48,32,16];function Vo(s,e,o,{width:t,skin:i,key:n,motion:a,salt:c,bias:r}){let h=s.reserve(2*(o+1)),{position:R,along:j,attrs:k,modes:P}=s.data,l=e[0],d=e[o],x=o>3&&q(d[0]-l[0])<1e-5&&q(d[1]-l[1])<1e-5&&q(d[2]-l[2])<1e-5;for(let f=0;f<=o;f++){let w=e[f],p=e[f===0&&x?o-1:X(0,f-1)],y=e[f===o&&x?1:G(f+1,o)],g=y[0]-p[0],v=y[1]-p[1],z=y[2]-p[2],M=1/X(1e-6,Math.hypot(g,v,z)),b=f/o,V=t*(w[3]??1),F=h+2*f;for(let _=0;_<2;_++){let L=F+_;E(R,L,w[0],w[1],w[2]),E(j,L,g*M,v*M,z*M),I(k,L,b,_?1:-1,V,i),I(P,L,n,a,c,r)}f<o&&lo(s.index,F)}}function po({lod:s,quality:e,random:o}){let t=fo({position:3,along:3,attrs:4,modes:4}),i=[],n=0;function a(l,d,x,f,w,{bias:p=0,mode:y=0}={}){let g=y===1?l:X(3,Math.round(l*e)),v=[];for(let b=0;b<=g;b++)v.push(w(b/g));let z=o();Vo(t,v,g,{width:d,skin:x,key:n,motion:f,salt:z,bias:p});let M=G(9,Math.ceil(l));for(let b=0;b<M;b++){let V=Math.round((b+.5)*g/M),F=v[V];i.push(F[0],F[1],F[2],n,f,z,p,V/g)}}function c(l,d,x=.047,f=0,w=0){a(2,x,f,w,p=>[l[0]+(d[0]-l[0])*p,l[1]+(d[1]-l[1])*p,l[2]+(d[2]-l[2])*p],{mode:1})}function r([l,d,x],[f,w,p],y,{skin:g=0,motion:v=0,start:z=0,angle:M=$,roll:b=0}={}){let V=q(M),F=K(b),_=S(b);a(X(18,(80+G(44,X(f,w,p)*17))*V/$),y,g,v,L=>{let Y=z+M*L,W=f*K(Y),Z=w*S(Y);return[l+W*F-Z*_,d+Z*F+W*_,x+p*S(Y),V<6.27?.1+.96*S(D*L):1]})}function h(l,d,x,{rotation:f=0,width:w=.046,motion:p=2,z:y=0,flat:g=!1,skip:v=1,x:z=0}={}){function M(b){let V=$*b/l+f;return[z+K(V)*d,x+(g?0:S(V)*d),y+(g?S(V)*d:0)]}for(let b=0;b<l;b++)c(M(b),M(b+v),w,0,p)}function R(l,d,x,f,w,{bow:p=0,depth:y=0,bias:g=0}={}){a(q(p)+q(y)>.3?37:26,x,f,w,v=>{let z=S(v*D);return[l[0]+(d[0]-l[0])*v+p*z,l[1]+(d[1]-l[1])*v,l[2]+(d[2]-l[2])*v+y*z,.014+To(X(0,z),.63)*(1.43-.78*v)]},{bias:g})}function j(l,d,x,f,w=0){a(2,f,4,w,p=>[l+f*(p-.5)*2,d,x,1],{mode:1})}function k(l,d,x,f=0,w=.24){let p=[l];p[64]=d;let y=w;for(let g=32;g>=1;g/=2){for(let v=g;v<64;v+=g*2){let z=p[v-g],M=p[v+g];p[v]=[.5*(z[0]+M[0])+(o()-.5)*y,.5*(z[1]+M[1])+(o()-.5)*y*.48,.5*(z[2]+M[2])+(o()-.5)*y,.71+.54*o()]}y*=.648}a(Po[s],x,0,f,g=>p[Math.round(g*64)],{mode:1})}return{tools:{line:c,lance:R,flare:j,poly:h,oval:r,path:a,bolt:k,random:o},ribbon:t,dust:i,select(l){n=l}}}function mo({line:s,lance:e,flare:o,poly:t,oval:i,path:n,bolt:a,random:c}){return{line:s,lance:(r,h,R,j,k,P=0,l=0,d=0)=>e(r,h,R,j,k,{bow:P,depth:l,bias:d}),flare:o,poly:(r,h,R,j=0,k,P,l,d,x,f)=>t(r,h,R,{rotation:j,width:k,motion:P,z:l,flat:d,skip:x,x:f}),oval:(r,h,R,j,k,P,l,d=0,x,f,w,p)=>i([r,h,R],[j,k,P],l,{skin:d,motion:x,start:f,angle:w,roll:p}),path:(r,h,R,j,k,P=0,l=0)=>n(r,h,R,j,k,{bias:P,mode:l}),bolt:a,random:c}}var{PI:A,cos:u,sin:m,abs:B}=Math,T=A*2,C=[-1,1];function uo({flare:s,lance:e},o){let t=o==="void";for(let i of C){let n=t?7:13;for(let a=0;a<n;a++){let c=a/(n-1),r=[i*(.14+.92*(1-c)),2.42+.59*(1-c),.25*(c-.5)],h=[i*(1.12+2.03*u(c*1.52)+.22*m(c*A)),1.09+3.99*(1-c)+.31*m(c*T),-.22-.69*m(c*A)];e(r,h,t?.47:.19,t?2:1,5,{bow:i*.51,depth:.51,bias:c*.088}),t?e(r,h,.038,0,5,{bow:i*.51,depth:.48,bias:c*.088}):a%2===0&&e([i*.09,2.4,.37],[h[0]*.7,h[1]*.77+.38,.54],.116,1,5,{bow:i*.25,depth:.23})}e([i*.05,2.33,0],[i*3.13,5.08,-.24],.13,0,5,{bow:i*.91,depth:.42})}s(0,2.4,0,.68)}function ho({lance:s,random:e},o){let t=o==="flock";for(let i=0;i<23;i++){let n=i/22*2.85-1.42,a=t?(e()-.5)*6.9:.33*m(n),c=t?.27+e()*3.86:1.04,r=t?a+.56*m(i):3.36*m(n),h=t?c+.91:1.17+3.67*u(n);s([a,c,.33*u(i)],[r,h,-.37*u(i*.68)],t?.107:.194,1,t?4:5,{bow:.21*u(i*2),depth:.34})}}function Ao({line:s,oval:e,poly:o}){for(let t of[1.32,2.08,2.34])e([0,.106,0],[t,0,t],.05,{motion:1});o(7,2.03,.12,{rotation:.17,width:.047,motion:1,flat:!0,skip:3});for(let t=0;t<24;t++){let i=T*t/24;s([1.76*u(i),.12,1.76*m(i)],[1.97*u(i),.12,1.97*m(i)],.04,5,1)}}function xo({path:s},e){let o=e==="basin";for(let t=0;t<4;t++)s(106,o?.115:.18,0,1,i=>{let n=t*A/2+i*(o?9:6.79),a=o?.16+i*2.36:.73+m(A*i)*.82;return[a*u(n),o?.11+.39*(1-i):.1+5.33*i,a*m(n),m(A*i)]})}function Co({path:s}){for(let e=0;e<6;e++)s(90,.114+e*.022,3,7,o=>{let t=o*T,i=1.84+e*.29;return[i*u(t),.16+.25*e+.27*u(3*t+e*.48),i*m(t),.6+.43*m(8*t)]})}function Fo({path:s}){for(let e=0;e<14;e++){let o=T*e/14;s(26,.29,1,1,t=>{let i=1.96*m(t*1.6);return[i*u(o),.08+(1.45+.56*(e%2))*t*t,i*m(o),m(t*A)]})}}function go({lance:s},e){let o=e==="wolf";for(let t of C)for(let i=0;i<7;i++){let n=i/6;o?s([(n-.5)*4,2.5+t*(1.64-.6*B(n-.5)),0],[(n-.5)*3.56,2.5+t*(.82-.7*(i%2)),0],.21,5,8,{bow:.12*t,depth:.46}):s([t*(.35+.3*n),.13,-1+2*n],[t*(1.08+n),1.69+n*2.3,-1+2*n],.161,5,8,{bow:t*(1.2-.46*n),depth:.34})}}function _o({bolt:s,flare:e,random:o}){for(let t=0;t<12;t++){let i=T*t/12,n=2.2+o()*1.55;s([0,.09,0],[n*u(i),.082,n*m(i)],.038,7,.35)}e(0,.13,0,1.7)}function Lo({lance:s}){for(let e of C){s([0,.12,0],[e*.39,4.26,-.46],.13,0,4,{bow:.27*e,depth:.3});for(let o=0;o<8;o++){let t=.53+o*.39,i=e*(2.43-.16*o);s([0,t,0],[i,t+1.6,u(o)],.076,0,4,{bow:e*.4,depth:-.23}),s([i*.57,t+.55,u(o)*.63],[i*.65,t+1.74,u(o)],.17,1,4,{bow:e*.19,depth:.11})}}}function So({lance:s,oval:e}){for(let o=0;o<8;o++){let t=T*o/8,i=2.12,n=i*u(t),a=i*m(t),c=2.94+.72*u(o*A);s([n,.11,a],[n,c,a],.2,5,1),e([n,c,a],[.3,0,.3],.04,{motion:1})}}function Xo({line:s,oval:e}){for(let o=0;o<8;o++){let t=-2.72+o*.76,i=.13+o*.49,n=1.44-o*.4;e([t,i,n],[.67,0,.43],.074,{motion:4}),s([t-.57,i,n],[t+.57,i,n],.086,2,4)}}function qo({lance:s,line:e,oval:o}){for(let t of C)e([t*1.83,.08,-.4],[t*1.83,3.38,-.4],.11,5),o([0,3.38,-.4],[1.84,1.84,0],.09,{angle:A}),s([t*2.18,.15,-.6],[0,5.73,-.6],.14,1,0,{bow:t*.97,depth:.31})}function vo({oval:s,path:e},o){let t=o==="hour";for(let i=0;i<12;i++)e(44,.069,t?5:0,1,n=>{let a=T*i/12+n*(t?2.88:.84),c=t?.11+1.84*B(2*n-1):.28+1.69*m(n*A);return[c*u(a),.28+4.81*n,c*m(a)]});for(let i of[.3,5.1])s([0,i,0],[t?2.12:.51,0,t?2.12:.51],.09,{skin:5})}function Bo({lance:s,oval:e}){e([0,3.12,0],[1.63,0,1.63],.105,{skin:5,motion:1});for(let o=0;o<15;o++){let t=o*T/15;s([1.63*u(t),3.12,1.63*m(t)],[2.13*u(t),4.09+.59*u(t*5),2.13*m(t)],.21,5,1)}}function Oo({lance:s,line:e}){e([-1.63,.15,0],[1.32,4.55,-.52],.081,5,6),s([1,4.19,-.49],[2.11,5.82,-.63],.267,5,6);for(let o of C)s([1.27,4.49,-.5],[1.27+o*.78,4.49-o*.51,-.5],.11,1,6)}function Yo({lance:s,line:e}){for(let o of C)s([1.26,2.65,0],[-.65,2.65+o*2.46,0],.151,1,0,{bow:.31,depth:.16}),e([-.65,2.65+o*2.46,0],[-2.23,2.65,.13],.033);e([-2.23,2.65,.13],[2.35,2.65,0],.055,5,6),s([1.39,2.65,0],[2.72,2.65,0],.162,5,6)}function wo({flare:s,lance:e,line:o},t){let i=t==="blades";for(let n=0;n<(i?12:8);n++){let a=T*n/(i?12:8),c=u(a),r=m(a),h=i?2.33:2.73-.88*(n%2);e([c*(i?.88:0),2.67+r*(i?.88:0),0],[c*h,2.67+r*h,0],i?.128:.084,i?5:0,2,{bow:i?.29:0,depth:i?.31:0}),i&&o([c-.21*r,2.67+r+.21*c,0],[c+.21*r,2.67+r-.21*c,0],.041,5,2)}s(0,2.67,0,.84)}function ko({flare:s,lance:e,oval:o,random:t},i){let n=i==="eclipse",a=n?1.54:1.21;o([0,2.61,-.31],[a,a,0],.119,{motion:2}),s(0,2.61,-.42,n?1.56:2.03,n?9:0);for(let c=0;c<28;c++){let r=T*c/28,h=a*(1.19+.44*t());e([a*u(r),2.61+a*m(r),-.3],[h*u(r+.095),2.61+h*m(r+.095),-.34],n?.037:.078,n?3:0,2)}}function Eo({oval:s,poly:e}){for(let o=0;o<9;o++){let t=o*T/9;s([1.17*u(t),2.56+1.17*m(t),0],[1.013,.44,.49],.079,{motion:2,roll:t})}e(9,1.14,2.56,{width:.043,skip:2})}function yo({line:s,oval:e},o){let t=o==="moon";e([0,2.56,.23],[2.03,2.03,0],t?.53:.317,{skin:t?2:5,motion:t?0:2,start:t?.97:.76,angle:t?4.49:3.47}),t||s([-1.93,2.4,.14],[2.36,.32,.11],.06,5,2)}function Io({flare:s,oval:e}){for(let o=0;o<5;o++){let t=o*A/5;e([0,2.58,0],[2.15,.82,1.09],.073,{motion:1,roll:t}),s(2.15*u(t),2.58+2.15*m(t),0,.41,1)}}function Ko({line:s,poly:e}){for(let o=-2;o<=2;o++)for(let t=-2;t<=2;t++){let i=.83*t,n=(o+.5*B(t%2))*.97;if(i*i+n*n>4.17)continue;let a=1.36-.19*(i*i+n*n);e(6,.548,2.61+n,{width:.031,motion:0,z:a,x:i}),s([i-.37,2.61+n,a],[i+.37,2.61+n,a],.44,2)}}function $o({lance:s,line:e}){for(let o of C)s([0,.52,0],[o*1.47,4.95,0],.16,5,0,{bow:o*1.01,depth:.26});for(let o=-6;o<=6;o++){let t=o*.224;e([t,.67+B(t)*.73,.12],[t,4.34+.3*u(t*3.71),.12],.021,0)}e([-1.77,4.33,0],[1.77,4.33,0],.086,5)}function Do({line:s}){for(let e=0;e<11;e++){let o=e*T/11,t=1.96*u(o),i=1.96*m(o),n=2.47+.96*m(o*2);s([t-.32,n,i],[t+.32,n,i],.49,2,1);for(let a=-2;a<=2;a++)s([t-.19,n+.132*a,i+.031],[t+.19,n+.132*a,i+.031],.018,0,1)}}function Go({oval:s}){for(let e of C)for(let o=-7;o<=7;o++)s([o*.419,2.51+e*o*.291,.17*m(o)],[.31,o%2?.129:.058,.12],.039,{skin:5,motion:2,roll:e*.62})}function Ho({flare:s,lance:e}){for(let o=-5;o<=5;o++){let t=.129*o;e([t,6.41,0],[t*.41,.035,0],o===0?.292:.072,o%2?3:0,3,{bow:.04*o,depth:.13*m(o)})}s(0,.26,0,1.71)}function No({bolt:s}){for(let e=0;e<9;e++){let o=e*T/9;s([.62*u(o),5.62,.62*m(o)],[2.81*u(o),.12,2.81*m(o)],.04,3,.89)}}function Qo({bolt:s}){for(let e of C){s([-.79,.18,0],[.73,5.36,0],.093,0,.67);for(let o=0;o<5;o++)s([0,2.66,.08],[e*(.48+o*.34),.6+o*.91,-.14],.032,7,.51)}}function Uo({flare:s,lance:e}){for(let o=-5;o<=5;o++)e([-3.37,5.99,o*.21],[.64,.51,0],o===0?.26:.103,o%2?0:3,3,{bow:-.74+.08*o,depth:.37});s(.57,.48,0,1.4,3)}function Wo({lance:s}){for(let e of C)s([-e*2.48,.46,-.25],[e*2.48,4.95,.35],.146,0,6)}function H({lance:s,random:e},o){let t=o==="arrow",i=o==="veil";for(let n=0;n<(i?37:24);n++){let a=i?(n-18)*.126:(e()-.5)*5.89,c=.11+e()*.91,r=e()*2.49-.74,h=t?1.31+e():e()*.42;s([a-h,c+(t?1.86:i?4.12:.29),r],[a,c,r],t?.06:i?.119:.04,i?3:0,o==="embers"?4:3,{bow:i?.19:0,depth:.16,bias:e()*.11})}}var N={wings:uo,void:uo,flock:ho,feathers:ho,altar:Ao,basin:xo,spiral:xo,tide:Co,lilies:Fo,hands:go,wolf:go,fault:_o,tree:Lo,shrine:So,steps:Xo,arch:qo,nest:vo,hour:vo,crown:Bo,spear:Oo,bow:Yo,blades:wo,star:wo,sun:ko,eclipse:ko,rose:Eo,moon:yo,sickle:yo,sphere:Io,shield:Ko,harp:$o,books:Do,chains:Go,smite:Ho,storm:No,rip:Qo,comet:Uo,cross:Wo,arrow:H,embers:H,veil:H};var O=`
    uniform vec3 ink,mid,tip;
    uniform vec2 drift;
    uniform float clock,phase,theme,style,turbo,sustain,load;
    const float tau=6.28318530718;
    mat2 roll(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    ${ao}
    float ageAt(float k,float bias){
      if(sustain>.5)return .45+.17*sin(phase*tau-k*1.52-bias*8.);
      float offset=k==0.?0.:k==1.?.088:k==2.?.29:.505;
      float length0=k==0.?.61:k==1.?.74:k==2.?.62:.495;
      return sat((phase-offset-bias)/(length0-bias));
    }
    float envelope(float age){return smoothstep(.0,.148,age)*(1.-smoothstep(.62,.999,age));}
    vec3 warp(vec3 p,float motion,float age,float k,float rnd,float u){
      float a=smoothstep(.0,.51,age),f=k*.91+clock;
      float exit0=smoothstep(.58,1.,age);
      if(motion==1.)p.xz=roll(f*.63)*p.xz;
      if(motion==2.)p.xy=vec2(0.,2.61)+roll((a-.83)*.69+.38*f*mix(1.,-1.,mod(k,2.)))*(p.xy-vec2(0.,2.61));
      if(motion==3.)p.y+=1.77*(1.-a)-exit0*1.37+.11*sin(f*3.1+rnd*7.);
      if(motion==4.)p.y+=.39*sin(f*1.75+rnd*.42)+exit0*1.12-.46*(1.-a);
      if(motion==5.){
        float sweep=sin(4.44*clock+.35*p.y)*.48-.57*(1.-a);
        p.xy=vec2(0.,2.43)+roll(sweep*.42*sign(p.x))*(p.xy-vec2(0.,2.43));
        p.z+=sweep*abs(p.x)*1.18;
        p.x*=.36+.64*a;
      }
      if(motion==6.)p+=vec3(.8,.21,1.3)*(a-.83+exit0*.94);
      if(motion==7.)p.xz*=.26+.65*a+.39*exit0;
      if(motion==8.)p.xz*=1.51-.54*a-.86*exit0;
      p.xz+=drift*.019*max(0.,p.y)*(.24+.54*u);
      p.xz+=.022*turbo*vec2(sin(f*2.7+p.y*3.),cos(f*2.1-p.x*2.1));
      if(theme==2.){
        if(motion==10.){
          p.y=max(.064,p.y)*(.18+.82*a);
          p.xz+=u*vec2(sin(p.y*3.1-clock*4.6+rnd*7.),cos(p.y*2.7-clock*3.1+rnd*5.))*.17;
        }else if(motion==11.){
          p.xz*=.61+.56*a;
          p.y=.068;
        }else if(motion==12.){
          p.y=max(.1,p.y-4.9*(1.-a)+.43*exit0);
        }else if(motion==13.){
          p.y=2.6+(p.y-2.6)*(1.-.75*a+.64*exit0);
          p.xz*=1.1-.78*a+1.15*exit0;
        }else p.y+=(.18*sin(clock*2.+p.y*1.7)+exit0*.55)*u;
      }
      return p;
    }
  `;function bo(s){let e=O+`
    attribute vec3 along;
    attribute vec4 attrs,modes;
    varying vec4 uvw,info;
    void main(){
      float u=attrs.x,w=attrs.y,k=modes.x,m=modes.y,rnd=modes.z;
      float age=ageAt(k,modes.w);
      float a=envelope(age);
      vec3 p=warp(position,m,age,k,rnd,u);
      vec3 q=warp(position+along*.024,m,age,k,rnd,u);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec2 axis=(modelViewMatrix*vec4(q-p,0.)).xy;
      vec2 normal=normalize(vec2(-axis.y,axis.x)+vec2(.0000001));
      float size=attrs.z*length(modelViewMatrix[0].xyz);
      if(attrs.w!=4.)size*=style==3.?1.54:style==2.?1.29:style==1.?.78:1.;
      size*=.4+.6*a;
      if(attrs.w==4.){
        // Camera-facing flare remains circular at every orbit angle.
        vec3 center=position-vec3((2.*u-1.)*attrs.z,0.,0.);
        mv=modelViewMatrix*vec4(warp(center,m,age,k,rnd,.5),1.);
        mv.xy+=vec2(2.*u-1.,w)*size;
      }else mv.xy+=normal*size*w;
      gl_Position=projectionMatrix*mv;
      uvw=vec4(u,w,rnd,attrs.w);
      info=vec4(age,k,m,a);
    }`,o=O+`
    varying vec4 uvw,info;
    void main(){
      float u=uvw.x,w=uvw.y,rnd=uvw.z,skin=uvw.w;
      float age=info.x,k=info.y,m=info.z,a=info.w;
      float g=abs(w);
      float aa=clamp(.47*fwidth(w),.012,.29);
      float fade=1.-smoothstep(.83-aa,1.,g);
      if(sustain<.5&&skin!=4.)a*=1.-smoothstep(age*4.8-.21,age*4.8+.02,u);
      if(a<.006)discard;
      float pulse=sin(6.283*(u*1.44-age*2.3-rnd*.61));
      float speck=grain(vec2(u*19.+rnd*17.-clock*1.53,w*3.8));
      float braid=sin(64.*w+u*41.-clock*6.86);
      ${s?`
      vec2 thread=vec2(u*15.-clock*2.83+rnd*7.,w*4.+speck*1.21);
      float grain2=grain(thread*vec2(2.15,3.8));
      float silk=grain(vec2(thread.x*.48,thread.y*4.3+grain2*1.26));
      float fineLine=1.-smoothstep(.008,.025+aa,abs(w-.46+.22*(speck-.5)+.055*grain2));
      float ripple=exp(-abs(silk-.56)*27.)*(1.-smoothstep(.065,.19,aa));
      `:"float fineLine=.0,ripple=.0,grain2=speck;"}
      float glow=.34+.31*(1.-g)+.23*pulse;
      float hot=exp(-g*8.)*(1.+.42*pulse);
      vec3 color=mix(ink,mid,sat(glow));
      float opacity=1.;
      if(skin<.5){
        float streak=pow(max(0.,1.-g),1.23);
        color=mid*(.23+streak*1.24)+tip*(hot*2.29+.48*fineLine+.34*ripple);
        color+=tip*.58*pow(max(0.,pulse),7.)*grain2;
        opacity=fade*(.22+.78*streak)*(.68+.32*speck);
      }else if(skin<1.5){
        float rib=abs(fract(u*28.-g*2.8+.25+.12*speck)-.5);
        float hairs=sin((u*38.-g*4.71)*tau)*(1.-smoothstep(.12,.59,fwidth(u)*38.));
        float barbs=smoothstep(.22,.62,grain2)*smoothstep(.45,.87,g);
        float taper=1.-smoothstep(.53,1.,g)*(.5+.5*step(.23,rib));
        color=mix(ink,mid,sat(.42+.24*sign(w)+.36*speck+.12*hairs));
        color+=tip*(hot*1.41+(.36+.2*pulse)*smoothstep(.32,.44,rib));
        opacity=taper*fade*(.77+.23*speck)*(1.-.37*barbs);
      }else if(skin<2.5){
        float rim=smoothstep(.65,.97,g);
        float glint=pow(max(.0,pulse),12.);
        float caustic=exp(-abs(w+.48*cos(4.2*u+clock*.83+rnd*3.))*17.);
        opacity=(.19+.57*rim+.16*speck+.18*caustic)*(1.-smoothstep(.93-aa*.51,1.,g));
        color=mix(ink,mid,.13+.47*speck)+tip*(.58*rim+.18*glint+.32*caustic+.15*ripple);
      }else if(skin<3.5){
        float edge=pow(max(.0,1.-g),1.65);
        color=mid*(.83+.47*speck)+tip*hot*.44;
        opacity=edge*(.29+.48*speck+.11*braid);
      }else if(skin<4.5){
        vec2 st=vec2(u*2.-1.,w);
        float dist=length(st);
        if(abs(m-9.)<.5){
          float halo=.89+.044*(speck-.5);
          float rim=exp(-abs(dist-halo)*29.);
          color=ink*.07+mid*rim*.69+tip*rim*rim;
          opacity=1.-smoothstep(.88,1.,dist);
        }else{
          float beam=exp(-39.*min(abs(st.x),abs(st.y)))*(1.-smoothstep(.08,.98,dist));
          color=mid*1.43+tip*(1.93*beam+2.67*exp(-dist*16.));
          float impact=exp(-abs(age-(m==3.?.47:.21))*21.)*(1.-sustain);
          float echo=exp(-abs(dist-.51-.092*speck)*43.)*impact;
          color+=tip*(.33*impact+.51*echo);
          opacity=pow(max(.0,1.-dist),3.12)+beam*.49+echo*.56;
        }
      }else if(skin>5.5){
        float plasma=grain(vec2(w*2.3+1.42*speck,u*5.-clock*1.73+rnd*12.));
        float line=exp(-19.*abs(g-.63+.34*(plasma-.5)));
        color=ink*.15+mid*(.28*speck+1.1*line)+tip*line*line*.72;
        opacity=fade*smoothstep(.04,.44,plasma+.15-g*.22);
        if(skin>6.5){
          color=ink*.19+mid*(plasma*.41+line*.35);
          opacity*=.41;
        }
      }else{
        float spec=pow(max(.0,cos(14.*u+clock*1.8+w*2.31)),12.);
        color=mix(ink,mid,sat(.22+.39*speck+.38*step(.0,w)));
        color+=tip*(hot*.87+spec*.68+.41*step(.79,g));
        opacity=fade;
      }
      if(theme==2.)color=mix(color,ink*.11,.52*smoothstep(.21,.82,g));
      if(skin>5.5)color+=mid*(ripple*.34+fineLine*.36)*fade;
      if(skin<3.5&&sustain<.5){
        float head=exp(-abs(u-(age*4.8-.17))*31.);
        color+=tip*head*fade*.87;
      }
      if(theme==1.)color+=tip*.15*step(.65,g)*step(.89,speck);
      if(style==0.)color+=mid*.27*speck;
      if(style==1.){
        color=mix(color,vec3(dot(color,vec3(.22,.62,.16))),.24)*.74;
        opacity*=.76+.34*speck;
      }
      if(style==2.)color+=.42*tip*pow(.5+.5*braid,6.);
      if(style==3.){
        color=g>.76?ink*.47:floor(color*3.5+.25)/3.5;
        opacity=floor(opacity*4.8+.4)/4.;
      }
      float fadeK=k==1.?1.:k==3.?.86:.8;
      gl_FragColor=vec4(max(vec3(.0),color),sat(opacity*a*fadeK));
    }`;return{vertex:e,fragment:o}}var zo=bo(!0),Mo=bo(!1),Ro={vertex:O+`
    attribute vec4 seed4,origin4,anchor4;
    varying vec4 point;
    void main(){
      float age=ageAt(origin4.w,anchor4.z);
      float f=fract(clock*(.28+seed4.x*.4)+seed4.y);
      float dir=seed4.z*tau;
      vec3 velocity=vec3(cos(dir),seed4.x*2.33+.18,sin(dir));
      velocity.xz+=drift*.16;
      vec3 p=warp(origin4.xyz,anchor4.x,age,origin4.w,anchor4.y,anchor4.w)+velocity*f*seed4.w;
      p.y-=(theme==2.?.3:2.1)*f*f*seed4.w;
      p.xz+=.16*vec2(cos(clock+5.*p.y),sin(p.x+clock))*turbo*f;
      float size=(.006+.026*seed4.w*seed4.w)*(.53+.81*sin(3.14*f));
      if(style==3.)size*=1.52;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec2 heading=(modelViewMatrix*vec4(velocity-vec3(.0,3.8*f,0.),0.)).xy;
      vec2 along=normalize(heading+vec2(.00001));
      mv.xy+=(position.x*vec2(along.y,-along.x)+position.y*along*(.92+2.41*seed4.w))*size*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
      point=vec4(position.xy,seed4.x,envelope(age)*sin(3.14159265*f));
    }`,fragment:O+`
    varying vec4 point;
    void main(){
      float g=length(point.xy);
      float a=style==3.?step(abs(point.x)+abs(point.y),.72):(.29*exp(-2.6*g*g)+.86*exp(-8.*g*g))*(1.-smoothstep(.72,1.,g));
      gl_FragColor=vec4(mix(mid,tip,point.z)*(style==0.?3.:1.45),a*point.w);
    }`};var{min:Q,max:U}=Math;function Zo(s,e,o){let t;s.forEach((i,n)=>{if(e.select(n),typeof i=="string"&&Object.hasOwn(N,i)){N[i](e.tools,i);return}if(t??=mo(e.tools),!o||!o(i,{...t,key:n}))throw Error("Unknown celestial cue "+i)})}function Jo(s,e,o){let t=new Float32Array(o*4),i=new Float32Array(o*4),n=new Float32Array(o*4);for(let a=0;a<o;a++){let c=Math.floor(e()*s.length/8)*8;for(let r=0;r<4;r++)t[4*a+r]=e(),i[4*a+r]=s[c+r],n[4*a+r]=s[c+r+4]}return ro({count:o,attributes:{seed4:[t,4],origin4:[i,4],anchor4:[n,4]}})}function jo(s,e,o,t,i,n=!1){let a=co({uniforms:e,side:oo,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:n?eo:to,chunks:["sat","hash21_i"],...t}),c=new no(o,a);c.frustumCulled=!1,c.renderOrder=i,s.add(c)}function dt(s,e,o,{fallback:t,school:i=0}={}){let n=e.score||t()[e.variant||0].score,a={cinematic:0,natural:1,stylized:2,toon:3}[e.style]??0,c=U(0,Q(3,e.lod||0)),r=[1,.77,.53,.32][c]*(a===3?.8:1),h=c<2&&a<2,R=J(e.seed||e.id||3101),j=e.density??1,k=p=>({value:p}),[P,l,d]=e.colors.map(p=>k(new so(p))),x={ink:P,mid:l,tip:d,clock:k(0),phase:k(0),drift:k(new io),theme:k(i),style:k(a),turbo:k(e.turbulence??1),sustain:k(e.loop?1:0),load:k(Q(1.3,j))},f=po({lod:c,quality:r,random:R});Zo(n,f,o),jo(s,x,f.ribbon.finish(),h?zo:Mo,7);let w=Math.floor((a===0?1024:a===3?346:612)*U(.12,j)*r);return jo(s,x,Jo(f.dust,R,w),Ro,9,a!==3),(p,y=0,g=0)=>{let v=p/U(.02,e.duration);x.phase.value=e.loop?v%1:Q(1,v),x.clock.value=p*(a===1?.79:1),x.drift.value.set(y,g)}}export{dt as a};
