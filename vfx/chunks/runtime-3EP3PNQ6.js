import{b as At}from"./chunk-J75L53QK.js";import{a as U1,b as R1,c as Rt}from"./chunk-JYAUAH5N.js";import{a as io,b as jt}from"./chunk-RO6WNI6C.js";import{c as Jt,d as Qt}from"./chunk-MSGRNQMA.js";import{c as vt}from"./chunk-XORA44DK.js";import{J as Y1,e as ro,t as ao,y as co}from"./chunk-2IJQVXZP.js";import{A as Tt,C as A1,Ca as no,D as W1,Da as so,Ea as H1,F as N1,Ha as ut,Ia as St,Ja as gt,N as dt,O as pt,T as Ct,W as mt,Y as tt,da as E1,f as D1,ga as to,h as lt,i as ft,sa as _t,va as oo,wa as eo}from"./chunk-NWZ6C47M.js";import{a as it}from"./chunk-Z6D47EXR.js";import"./chunk-6UW75IXT.js";var{sin:J,cos:u1,PI:l1}=Math,V1=2*l1,m1=(t,e,c)=>A1.smoothstep(t,e,c),Pt=(t,e=0,c=0,f=0)=>{let m=new dt;return t.add(m),m.position.set(e,c,f),m};function lo(t,e){return new oo(t.map(([c,f])=>new N1(e*c,f,0)))}function ue(t){let e=t*V1/3+l1*.5,c=new eo(new N1,new N1(.82*u1(e),-1.52,.82*J(e)));return new gt(c,2,.017,5,!1)}function ge(t,e){let c=new Map,f=new so(1);return{turn:(x,y,p="bronze",l=0)=>{let i=new no(y.map(([a,n])=>new W1(a,n)),e);if(l){let a=i.attributes.position,n=y.map((o,s)=>l*Math.sin(l1*s/(y.length-1)));for(let o=0;o<a.count;o++){let s=V1*Math.floor(o/y.length)/e,r=1+n[o%y.length]*Math.cos(s*16);a.setXYZ(o,a.getX(o)*r,a.getY(o),a.getZ(o)*r)}i.computeVertexNormals()}return t(x,i,p)},rim:(x,y,p,l,i="bronze")=>{let a=p+"|"+l;c.has(a)||c.set(a,new St(p,l,6,e));let n=t(x,c.get(a),i,y);return n.rotation.x=l1/2,n},gem:(x,y,p,l="jewel")=>{let i=t(x,f,l,y);return i.scale.set(p,p*1.72,p),i},jewelGeometry:f}}function ve({turn:t,rim:e,gem:c,body:f,mesh:m,batch:v,count:g,flecks:x,glow:y,fine:p,jewelGeometry:l},i){t(f,[[.25,1.24],[.31,1.39],[.38,1.52],[.79,1.76],[1,2.01],[1.04,2.35],[1.16,2.58],[1.11,2.58],[.97,2.27],[.81,1.98],[0,1.61]],"dark",.069),t(f,[[.18,1.18],[.3,1.3],[.35,1.46],[.72,1.7],[.91,1.85],[1,2],[.88,1.97]],"bronze",.046),e(f,2.55,1.14,.067),e(f,2.59,1.12,.021,"light"),e(f,2.06,1.02,.054),e(f,2.38,1.063,.041),c(f,.91,.205);let a=m(f,new _t(1.055,.9,.09,g),"plasma",2.45),n=[[1,1.83],[1.38,1.98],[1.61,2.53],[1.45,2.82],[1.17,2.69],[1.3,2.52]];for(let d of[-1,1]){let u=lo(n,d);m(f,new gt(u,34,.083,7,!1),"bronze"),c(f,2.49,.104,"light").position.x=d*1.3}let o=c(f,2.8,.34,"plasma"),s=v(new ut(1,7,5),"light",450,f),r=v(l,"light",12,f);x.begin();for(let d=0;d<16;d++){let u=d*V1/16;x.add(1.03*u1(u),2.235,1.03*J(u),.108,.185,.108,0,-u),x.add(.71*u1(u),1.729,.71*J(u),.078,.36,.078,0,-u,-.89)}return i||r.begin(),(d,u,h)=>{f.position.y=.12+.48*m1(d,0,.26)-.39*m1(d,.72,.95)+.072*J(u*2.35),f.rotation.y=.27*J(u*1.52),a.position.y=2.24+.29*m1(d,.08,.56),s.begin(),i&&r.begin();let w=m1(d,.08,.49)*(1-m1(d,.68,.97)),M=m1(d,.31,.71),k=2.62+1.23*M;if(o.position.y=k,o.scale.setScalar(i?.57*w:.255*w),o.rotation.set(u,u*1.7,.32),i)for(let _=0;_<10;_++){let F=_*l1/5+u*.63;r.add(.76*u1(F)*M,k+.76*J(F)*M,.12*J(3*F),.108*w,(_%2?.26:.86)*w,.098,0,0,F-l1/2)}let z=f.position.y,{arc:C,ribbon:A,hor:P,polar:W,flare:I}=h,U=[0,z+2.55,0],G=[0,z+k,0];if(i)for(let _=0;_<5;_++){let F=u*.63+_*V1/5;A(O=>P(U,(1-O)*1.13,F-O*3.71,(k-2.55)*O),.112*w,3.8,u+_);let S=W(G,1.62*M,F);I(S,.47*w,w),A(O=>W(G,1.54*M*O,F+.67*(1-O),.14*J(l1*O)),.129*w,1.6,u+_)}let V=m1(d,.23,.61),N=m1(d,.67,.982),q=m1(d,.611,.731);for(let _=0;_<9;_++){let F=_*2.4+.22*J(4*u+_)-f.rotation.y,b=.67+.34*J(9*_),S=E=>{let H=N+(V-N)*E;return P(U,1.09+H*b,F+.14*H*J(_+7*H),.45*H-(2.92+z)*H*H)};A(S,(i?.051:.127)*(V-N),2.28,u+_);let O=S(1);if(V>.99){let E=(u*1.18+_*.371)%1;C([O[0],.128,O[2]],.083+.48*E,0,V1,{width:.039,brightness:J(E*l1)*(1-N)*q,tilt:l1/2})}}y.add(0,z+k,.39,w*(i?2.54:1.55)),y.add(0,z+2.67,.62,1.97*w,.73*w);let B=p?42:19;if(d>.24&&d<1)for(let _=0;_<9;_++){let F=_*2.4+.22*J(4*u+_),b=.67+.34*J(9*_);for(let S=0;S<B;S++){let O=(S/B+u*.91+_*.13)%1,E=1.09+O*b+.039*J(31*O+_),H=F+.14*O*J(_+O*7),D=(.047+.017*J(17*O+3*u+_))*(1-O*.68)*m1(d,.24+.31*O,.41+.32*O)*(1-m1(d,.66+.16*O,.94+.06*O));s.add(E*u1(H),2.55+.45*O-(2.92+z)*O*O,E*J(H),D,D*(1+4*O),D)}}let $=1-m1(d,.44,.74);if($)for(let _=0;_<46;_++){let F=(u*.68+_*.619)%1,b=_*4.44+F*3.4,S=(1-F)*(.92+.36*J(_)),O=.056*(.7+.3*J(6*_))*J(l1*F)**.43*$;s.add(S*u1(b),5.05-2.49*F*F,S*J(b),O,O*(1+F*2),O)}}}function he({turn:t,rim:e,gem:c,body:f,base:m,mesh:v,batch:g,flecks:x,glow:y,jewelGeometry:p},l){m.scale.y=1.26,t(f,[[.24,1.43],[.16,1.75],[.12,2.96],[.26,3.36],[.14,3.42],[0,4.52]],"dark",.09);for(let C of[1.61,2.97,3.1,3.35])e(f,C,.192,.041);let i=Pt(f,0,3.46),a=v(f,new St(.35,.068,7,36),"bronze",3.46);a.position.z=.2,c(f,3.46,.21,"light").position.z=.27;let n=[],o=new _t(1,1,1,12),s=g(o,"bronze",32,f),r=[[0,0],[.43,.17],[1.34,.04],[2.12,.14],[2.27,.36]],d=[0,1,2].map(ue);for(let C of[-1,1]){let A=lo(r,C);v(i,new gt(A,24,.096,7,!1),"bronze");let P=Pt(i,C*2.12,.13);n.push(P),t(P,[[0,-1.92],[.28,-1.88],[.68,-1.71],[.85,-1.52],[.81,-1.52],[.54,-1.72],[0,-1.81]],"bronze",.055),e(P,-1.52,.83,.035,"light");for(let W of d)v(P,W,"bronze");if(!l){let W=c(P,-1.18,C<0?.39:.254,C<0?"jewel":"plasma");W.rotation.z=.29*C}}let u=[],h=[],w=[],M=[],k=(C,A,P,W=0)=>[u[C]+A*w[C]-P*M[C],h[C]+A*M[C]+P*w[C],W],z=g(p,"plasma",96,f);return l?z.begin():s.begin(),(C,A,P)=>{let{ribbon:W,flare:I,arc:U,stroke:G,sub:V}=P,N=l?m1(C,.189,.819):m1(C,.31,.63),q=Math.max(0,C-(l?.71:.63)),B=(l?1:-1)*(.288-.596*N+.117*J(42*q)*Math.exp(-9*q));f.rotation.y=.27*J(A*.86);let $=u1(f.rotation.y),_=J(f.rotation.y),F=([b,S,O])=>[b*$+O*_,S,O*$-b*_];i.rotation.z=B,x.begin(),l?s.begin():z.begin();for(let b=0;b<2;b++){let S=b?1:-1,O=n[b];O.rotation.z=-B+.047*J(A*4.28+S)+S*.063*J(23*q)*Math.exp(-9*q);let E=B+O.rotation.z;u[b]=S*2.12*u1(B)-.13*J(B),h[b]=3.46+S*2.12*J(B)+.13*u1(B),w[b]=u1(E),M[b]=J(E);let H=F(k(b,0,-1.15));y.add(...H,1.14,1.14);for(let T=0;T<3;T++){let j=T*V1/3+l1*.5,Y=u1(j),Z=J(j);for(let X=1;X<=15;X++){let K=X/15;x.add(...k(b,.82*K*Y,-1.52*K,.82*K*Z),.037,.061,.035,0,A+T)}}let D=m1(C,.23+.24*b,.43+.24*b);if(U([H[0],.133,H[2]],.56+D,0,V1,{width:.067,brightness:.79*J(l1*D),tilt:l1/2}),l)continue;let L=m1(C,.17,.63);for(let T=0;T<4;T++)W(Y=>{let Z=A*(b?2.36:-.79)+T*l1*.5+Y*3.4,X=(b?.33:.54)*J(l1*Y);return F(k(b,X*u1(Z),-1.71+Y*(b?.47+L*1.77:1.07),X*J(Z)))},b?.077+.092*L:.069,2.52,A+T);if(b){for(let j=0;j<84;j++){let Y=(A*.77+j*.618)%1,Z=j*2.43+Y*3.6,X=.33*(1-Y),K=.066*J(l1*Y);z.add(...k(b,X*u1(Z),-1.59+Y*2.13*L,X*J(Z)),K,K*3.4,K,0,Z,.13*J(j))}I(H,1.03+L*.83,.88);let T=F(k(b,0,-1.71+.47+L*1.77));G(23,.084*L,.76,j=>V(T,-T[0]*j,.88*J(l1*j)+(3.46-T[1])*j,-T[2]*j))}}if(l)for(let b=0;b<19;b++){let S=.08+.029*b,O=m1(C,S,S+.281),E=(b%3-1)*.233,H=.24*J(b*12.32),D=Math.floor(b/3),L=k(0,E,-1.72+.049*(6-D),H),T=k(1,E,-1.72+.049*D,H),j=X=>[L[0]+X*(T[0]-L[0]),L[1]+X*(T[1]-L[1])+J(l1*X)*(2.21+.53*J(b*31)),H+.33*J(l1*X)],Y=j(O);s.add(...Y,.147,.049,.147,.21*J(O*l1)+4*l1*O,b,3*l1*O);let Z=Math.max(0,O-.24);O>0&&O<1&&G(17,.047*J(O*l1),.89,X=>F(j(O*(1-X)+Z*X)),.88),I(F(T),.61,Math.exp(-((C-S-.281)**2)*3151))}}}function fo(t,e){let{mesh:c,batch:f,fine:m,start:v,shade:g,glow:x}=io(t,e),y=e.reliquaryMode,p=y==="cup"||y==="cup-star",l=y==="cup-star",i=y==="tribute",a=Pt(t),n=m?64:32,o=ge(c,n),{turn:s,rim:r}=o,d=f(jt(0,e.id),"light",m?320:100),u=f(jt(0,e.seed),"bronze",150,a),h=s(a,[[0,0],[.86,0],[.89,.07],[.83,.13],[.73,.14],[.68,.22],[.36,.34],[.24,.42],[.15,.62],[.1,1.08],[.17,1.18],[.29,1.27]]);r(a,.145,.755,.022,"light"),r(a,.33,.41,.054);let w={...o,body:a,base:h,mesh:c,batch:f,flecks:u,glow:x,fine:m,count:n},M=p?ve(w,l):he(w,i);return(k,z,C,A)=>{let P=k/e.duration;if(v(k,P),d.begin(),M(P,k,A),g.add(.08,.046,0,3.32,2.47,1,-l1/2),!p)for(let I of[-1,1])g.add(2*I,.04,0,2.6,1.94,1,-l1/2);let W=Math.min(m?285:75,Math.round(185*e.density));for(let I=0;I<W;I++){let U=(k*(.22+.087*u1(I))+I*.618)%1,G=I*17.53+U*(1.14+J(I)),V=(p?.96:1.84)+.4*J(I*4.15+U*6)+U*.8,N=(.012+.009*J(73*I))*J(l1*U);d.add(V*u1(G)+z*.063*U,.14+4.43*U,V*J(G)+C*.07*U,N,N*(2.4+J(I)),N,U,I,G*.15)}}}var{sin:$1,cos:ht,PI:b1}=Math,yt=2*b1;function po(t,e){let c=[],f=[],m=[];function v(a,n,o,s){c.push(a[0],a[1],a[2]),f.push(n,a[3]??0,a[4]??0),m.push(o,s)}function g(a,n,o,s=0){v(a,s,0,0),v(n,s,1,0),v(o,s,0,1)}function x(a,n,o,s,r=0){g(a,n,o,r),g(o,s,a,r)}let y=(a,n,o,s=0,r=0)=>[n*ht(a),o,n*$1(a),s,r];function p(a,n){for(let o=0;o<a;o++)n(o*yt/a,(o+1)*yt/a,o)}p(10,(a,n,o)=>{let r=y(a,.88,.18),d=y(n,.88,.18);g([0,-1.62,0],r,d);let u=y(a+.1*b1,.64,.82),h=y(a,.39,1.22),w=y(n,.39,1.22);g(r,d,u),g(r,u,y(a-.1*b1,.64,.82)),g(h,u,w),g(h,y(a-.1*b1,.64,.82),u),g(h,w,[0,1.72,0])});function l(a,n,o,s,{type:r=1,span:d=yt,start:u=0}={}){let h=Math.ceil([96,72,48,36][t]*d/yt),w=ht(s),M=$1(s),k=C=>{let A=ht(C),P=$1(C),W=(U,G,V)=>{let N=a+o*G;return[A*U,N*w-U*P*M,N*M+U*P*w,C,V/3]},I=n+o*.13;return[W(n,-.5,0),W(I,-.35,1),W(I,.35,2),W(n,.5,3)]},z=k(u);for(let C=1;C<=h;C++){let A=k(u+d*C/h);for(let P=0;P<3;P++)x(z[P],A[P],A[P+1],z[P+1],r);z=A}}l(.22,.965,.16,0),l(.313,.966,.032,0,{type:2}),l(.123,.966,.032,0,{type:2}),l(.07,.908,.063,0),p(10,(a,n,o)=>{let s=o%2===0,r=y(a,.97,.18),d=y(a,s?1.13:1,s?.99:.67),u=y(a,1.093,.393),h=y(a-.131,.968,.34),w=y(a+.131,.968,.34);for(let z of[w,h])g(r,u,z,1),g(z,u,d,1);g(h,w,y(a,.953,-.15),1);for(let z=0;z<4;z++){let C=a+z*.5*b1,A=C+.5*b1,P=d[1],W=I=>[d[0]+.069*ht(I),P,d[2]+.069*$1(I)];g(W(C),W(A),[d[0],P+.13,d[2]],3),g(W(C),W(A),[d[0],P-.09,d[2]],3)}let M=(z,C)=>y(a+(n-a)*z,.98+.021*$1(b1*z),.335+.29*(1-$1(b1*z))+C),k=e?12:6;for(let z=0;z<k;z++)x(M(z/k,0),M(z/k,.036),M((z+1)/k,.036),M((z+1)/k,0),2);if(s){let z=y(a,.552,-.65);for(let C of[-1,1]){let A=y(a+.13*C,.834,-.19);g(r,A,y(a,.916,-.22),1),g(z,A,y(a,.916,-.22),1)}}});for(let a=0;a<2;a++){let n=a?.94:-.94,o=a?b1*.14:b1*1.06;l(.01,1.55,.064,n,{type:4,span:b1*1.59,start:o}),e&&l(.01,1.62,.023,n,{type:4,span:b1*1.47,start:o+.12})}let i=new tt;return i.setAttribute("position",new mt(c,3)),i.setAttribute("finish",new mt(f,3)),i.setAttribute("edge",new mt(m,2)),i}var mo=`
    uniform vec3 ink,amethyst,honey;
    uniform vec2 wind;
    uniform float t,life,h,lock,power,flare,openFan,burst,styleId,lod,noiseLevel;
    const float TAU=6.28318530718;
    const vec3 ice=vec3(.21,.89,1.);
    const vec3 gold=vec3(1.,.51,.115);
    ${ao}
    ${ro}
    vec3 palette(float i){
      vec3 c=i<.5?vec3(.96,.034,.174):i<1.5?vec3(1.,.284,.036):i<2.5?vec3(1.,.76,.132):
        i<3.5?vec3(.009,.96,.43):i<4.5?vec3(.008,.388,1.):vec3(.391,.042,1.);
      return mix(c,mix(amethyst,honey,.27),.15)+.09*ink;
    }
    vec3 grade(vec3 col){
      if(styleId==1.)return mix(col,vec3(dot(col,vec3(.25,.65,.1))),.29)*.81;
      if(styleId==2.)return col*1.14;
      if(styleId==3.)return floor(col*6.+.34)/6.;
      return col;
    }
  `,qt=`
    float unfold(float id){
      float delay=.084*abs(id-2.5);
      return smoothstep(1.86+delay,2.52+delay,t);
    }
    float released(float id){
      float delay=.061*abs(id-2.5);
      float p=sat((t-3.23-delay)/.58);
      return p*p;
    }
    vec3 blade(float id,float f,float x){
      float side=id<3.?-1.:1.;
      float row=abs(id-2.5)-.5;
      float g=unfold(id),fly=released(id);
      float angle=(.91-.525*row)*g+.72*(1.-g)+.034*sin(t*3.+row*2.);
      float bow=sin(3.14159*f);
      float width=(.19+.078*bow)*smoothstep(.0,.11,f)*(1.-pow(f,2.25));
      float dist=.78+(2.98+.27*row)*f*g+6.6*fly;
      float y=.17*row-.14-.51*bow*g+width*x;
      float z=1.-abs(x);
      float bevel=.17*z+.04*smoothstep(.72,.79,abs(x))-.058*smoothstep(.8,1.,abs(x));
      float depth=.38-.35*row+sin(f*3.14)*.23+.46*f*g+1.79*fly;
      vec2 xy=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*vec2(dist,y);
      return vec3(side*xy.x,h+.22+xy.y,depth+bevel*sin(f*3.14159));
    }
  `,ye=`
    vec3 sky(vec3 d){
      float y=d.y*.5+.5;
      float goldCut=exp(-abs(.56*d.x+d.y+.27)*36.);
      float stripe=exp(-abs(.94*d.z+.41*d.y-.21)*14.);
      float skylight=pow(sat(dot(normalize(vec3(-.64,.74,-.31)),d)),19.);
      return mix(ink*.28,amethyst*.62,y*y)+ice*(stripe*.87+skylight*1.3)+honey*goldCut;
    }
    // Intersect a decagonal bicone analytically. The exit and reflected
    // directions sample a studio light field at three wavelengths.
    vec3 trace(vec3 v,vec3 n){
      vec3 p=q*.978;
      vec3 d=refract(-v,n,.613);
      vec3 color=vec3(0.);
      float amount=.79;
      for(int pass=0;pass<3;pass++){
        if(pass>0&&lod>1.)break;
        float dist=20.;
        vec3 hit=vec3(0.,1.,0.);
        for(int i=0;i<10;i++){
          float a=(float(i)+.5)*.62831853;
          vec3 plane=vec3(cos(a),-.465,sin(a));
          float denominator=dot(plane,d);
          if(denominator>.0001){
            float stepLen=(.755-dot(plane,p))/denominator;
            if(stepLen>.0001&&stepLen<dist){dist=stepLen;hit=plane;}
          }
          plane.y=.477;
          denominator=dot(plane,d);
          if(denominator>.0001){
            float stepLen=(.952-dot(plane,p))/denominator;
            if(stepLen>.0001&&stepLen<dist){dist=stepLen;hit=plane;}
          }
        }
        hit=normalize(hit);
        dist=min(dist,2.1);
        p+=d*dist;
        float caustic=exp(-7.*length(p.xz-.11*polar(p.y*4.+t)));
        vec3 exitRay=reflect(d,hit);
        vec3 split=vec3(sky(exitRay+.054*hit).r,sky(exitRay).g,sky(exitRay-.068*hit).b);
        vec3 refraction=refract(d,-hit,1.61);
        if(dot(refraction,refraction)>.1)split+=sky(refraction)*.51;
        color+=amount*(split+caustic*mix(ice,honey,.51)*power*2.7)*exp(-vec3(.32,.44,.11)*dist);
        amount*=.47;
        p*=.991;
        d=exitRay;
      }
      return color;
    }
`.trim();function O1(t,e,c,f,m=!1){return{name:t,order:e,vertex:mo+c,fragment:mo+f,solid:m}}var uo=O1("Lapped crystal and filigree",6,`
    attribute vec3 finish;attribute vec2 edge;
    varying vec3 q,eye,coords;
    varying vec2 bary;
    void main(){
      vec3 p=position;
      if(finish.x>.5){
        float a=finish.x>3.5?-1.31*t+.023*sin(3.*t):-.37*t;
        p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
        p*=1.+(1.-lock)*.17;
        if(finish.x<3.5)p.y+=.67*(1.-lock);
      }
      coords=finish;
      bary=edge;
      q=p;
      vec4 v=modelViewMatrix*vec4(p,1.);
      eye=normalize(-v.xyz)*mat3(modelViewMatrix);
      gl_Position=projectionMatrix*v;
    }
  `,`
    varying vec3 q,eye,coords;
    varying vec2 bary;
    ${ye}
    void main(){
      vec3 n=normalize(cross(dFdx(q),dFdy(q)));
      vec3 v=normalize(eye);
      if(dot(n,v)<0.)n=-n;
      vec3 refl=reflect(-v,n),L=normalize(vec3(-.58,.81,.39));
      float fres=pow(1.-sat(dot(v,n)),3.);
      float hot=pow(sat(dot(refl,L)),45.);
      float border=min(min(bary.x,bary.y),1.-bary.x-bary.y);
      float rim=1.-smoothstep(.0,max(.001,1.1*fwidth(border)),border);
      vec3 col;
      if(coords.x<.5){
        vec3 interior=trace(v,n);
        float beam=exp(-abs(q.x)*9.)*exp(-q.z*q.z*.8);
        float f=1.-smoothstep(.47,1.47,abs(q.y));
        col=mix(ink*.41+interior*(.39+.61*power),sky(refl),.083+.49*fres);
        col+=mix(ice,amethyst,.61)*(.079+fres*.32+beam*power*f*.51)+honey*(hot+rim*.21);
        vec2 prismUV=vec2(q.x*.74+q.z,q.y)+refl.xy*.57;
        float vein=abs(sin(17.*prismUV.x+11.*prismUV.y+3.*cloud(prismUV*6.+.26*t)));
        float facet=pow(sat(.48+.52*sin(5.*refl.x+2.6*refl.y+1.1*t)),3.);
        col*=.38+.59*facet;
        col+=mix(ice,honey,facet)*pow(1.-vein,13.)*.32*power;
        float aurora=exp(-abs(q.y-.49*q.x+.33+.12*sin(t*4.))*16.);
        col+=mix(amethyst,ice,facet)*aurora*power*.46;
        col+=pow(sat(dot(v,normalize(vec3(.17,-q.y,.61)))),22.)*power*ice*.23;
        if(styleId==3.)col=mix(col,ink,.68*rim);
      }else if(coords.x>2.5&&coords.x<3.5){
        col=ice*(.37+fres+.39*power)+amethyst*.69+hot;
      }else{
        float row=coords.z;
        float groove=abs(fract(coords.y*10.1859)-.5);
        float etch=1.-smoothstep(.018,.074,abs(groove-.32*abs(row-.51)*2.));
        float bar=pow(sat(.5+.5*cos(refl.x*12.+refl.z*7.-t*.71)),7.);
        float bright=pow(sat(refl.y*.5+.5),2.);
        vec3 alloy=mix(gold,honey,.16);
        col=alloy*(.23+.46*sat(dot(n,L))+.52*bright+bar*.36)+vec3(1.,.76,.45)*(hot+fres*.22);
        if(coords.x>1.5)col+=gold*.33;
        if(coords.x<1.5&&row>.29&&row<.71)col*=1.-.77*etch;
      }
      col+=flare*.19*mix(ice,honey,.41);
      gl_FragColor=vec4(grade(col),life);
    }
  `,!0),go=O1("Spectral fluted blades",7,qt+`
    attribute float layer;
    varying vec4 data;
    varying vec3 view;
    void main(){
      float f=uv.x,s=position.y,g=unfold(layer);
      vec3 p=blade(layer,f,s);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      view=mv.xyz;
      data=vec4(f,s,layer,g*(1.-smoothstep(.58,1.,released(layer))));
      gl_Position=projectionMatrix*mv;
    }
  `,`
    varying vec4 data;varying vec3 view;
    void main(){
      float f=data.x,s=data.y,x=abs(s);
      if(data.w<.008)discard;
      vec3 n=normalize(cross(dFdx(view),dFdy(view)));
      vec3 v=normalize(-view);
      vec3 reflection=reflect(-v,n);
      float angle=reflection.y*.78+reflection.x;
      float caustic=pow(abs(sin(angle*3.9-2.1*f+t*.82)),9.);
      float fres=pow(1.-abs(dot(n,v)),2.);
      float edge=smoothstep(.81,.9,x);
      float cut=smoothstep(.51,.68,x)*(1.-smoothstep(.79,.82,x));
      float wave=sin(f*57.+4.*sin(4.2*f-2.4*t)+7.*s);
      float catchLight=pow(sat(.48+.52*wave),7.);
      float spine=exp(-19.*x);
      vec3 dye=palette(data.z);
      float v0=.087+.65*sat(.5+.5*angle)+.59*caustic+.37*catchLight;
      vec3 col=dye*(v0+fres*.54+edge*.43);
      col+=mix(dye,vec3(1.),.37)*(spine*.92+edge*1.07+cut*.53+.21*caustic);
      float guard=abs(f-.16-.057*x);
      float stripe=exp(-182.*guard)+exp(-183.*abs(guard-.031));
      float engraving=exp(-42.*abs(x-.24*abs(sin(f*52.))))*step(f,.52);
      col+=gold*(stripe+engraving*.74);
      gl_FragColor=vec4(grade(col),data.w*life*(.81+.16*x));
    }
  `,!0),vo=O1("Dispersed light sheets",9,qt+`
    attribute float layer;
    varying vec4 line;
    void main(){
      float id=mod(layer,6.),row=floor(layer/6.);
      float f=uv.x,g=unfold(id);
      float width=row<.5?.71:row<1.5?.108:.053;
      float offset=row<.5?0.:row<1.5?.31:-.29;
      vec3 p=blade(id,f,0.);
      vec2 d=(mat3(modelViewMatrix)*(blade(id,f+.003,0.)-p)).xy;
      d/=max(.001,length(d));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      float spread=sin(f*3.14159);
      float size=length(modelViewMatrix[0].xyz);
      float s=position.y;
      mv.xy+=vec2(-d.y,d.x)*(width*s+offset+.054*sin(11.*f+t*4.+id))*size*spread;
      line=vec4(f,s,layer,g*(1.-released(id)));
      gl_Position=projectionMatrix*mv;
    }
  `,`
    varying vec4 line;
    void main(){
      float id=mod(line.z,6.),row=floor(line.z/6.);
      float blend=pow(max(0.,1.-abs(line.y)),2.);
      float fog=cloud(vec2(line.x*8.-t*2.,line.y*3.+t));
      float a=blend*line.w*sin(line.x*3.14159)*(.25+.55*fog);
      vec3 c=palette(id);
      if(row>.5)c=mix(c,vec3(1.),.24)*1.3;
      gl_FragColor=vec4(grade(c),a*life);
    }
  `),ho=O1("Light column",8,`
    attribute float layer;
    varying vec4 beam;
    void main(){
      float f=uv.x,s=position.y;
      float angle=layer*1.963+f*7.-t*4.31;
      float drift=.19*smoothstep(.27,1.,f)+.12*sin(f*3.14159);
      float k=mod(layer,3.);
      float coating=layer<.5?.69:layer<1.5?.135:.031;
      vec3 p=vec3(0.,.081+f*(h-.55)*smoothstep(.38,1.26,t),.0);
      if(layer>1.5)p.xz+=polar(angle)*drift*(.46+.41*k);
      if(layer>6.5){
        float id=layer-7.,side=id<3.?-1.:1.;
        float row=abs(id-2.5)-.5;
        p=vec3(side*(.55+f*.79),h-.29+f*(1.46-row*.43),.42);
        coating=.076;
      }
      vec4 mv=modelViewMatrix*vec4(p,1.);
      mv.x+=s*coating*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
      beam=vec4(f,s,layer,coating);
    }
  `,`
    varying vec4 beam;
    void main(){
      float f=beam.x,s=beam.y;
      float gas=cloud(vec2(7.*s+sin(t*3.),f*17.-t*6.));
      float d=abs(s);
      float a=pow(max(0.,1.-d),2.);
      vec3 c=mix(amethyst,ice,.41);
      float amount=smoothstep(.2,1.1,t)*(1.-smoothstep(3.52,4.07,t));
      if(beam.z<.5){a*=.54*gas;}
      else if(beam.z<1.5)c=mix(honey,ice,.42)*2.1;
      else if(beam.z<6.5)c=mix(honey,ice,gas);
      else{c=palette(beam.z-7.);amount=openFan*(1.-smoothstep(3.26,3.55,t));a*=sin(f*3.14159);}
      gl_FragColor=vec4(grade(c),life*a*amount*(.68+gas*.32));
    }
  `),yo=O1("Aperture haze",10,`
    attribute float layer;
    varying vec3 q;
    void main(){
      vec3 p=vec3(0.,h,-.65);
      vec2 extent=vec2(2.93,2.72);
      if(layer==1.){p=vec3(0.,h-1.42,.51);extent=vec2(1.41);}
      if(layer==2.){p=vec3(0.,h+.22,1.06);extent=vec2(2.56,.087);}
      if(layer==3.){p=vec3(0.,h+1.37,.32);extent=vec2(.78);}
      if(layer==4.){p=vec3(0.,.17,.52);extent=vec2(1.48,.24);}
      if(layer==5.){p=vec3(0.,h,.84);extent=vec2(.97+burst*3.69);}
      vec4 mv=modelViewMatrix*vec4(p,1.);
      mv.xy+=position.xy*extent*length(modelViewMatrix[0].xyz);
      q=vec3(position.xy,layer);
      gl_Position=projectionMatrix*mv;
    }
  `,`
    varying vec3 q;
    void main(){
      float d=length(q.xy),a=atan(q.y,q.x+.00001);
      if(d>1.) discard;
      float v=pow(max(0.,1.-d),2.);
      vec3 col=amethyst;
      if(q.z<.5){
        float shaft=cloud(vec2(cos(a),sin(a))*4.+t*.73);
        col=mix(ice,amethyst,.77)*(.51+shaft*.63);
        v+=exp(-abs(d-.74)*84.)*.36*lock;
        v+=exp(-abs(d-.78)*166.)*.54*lock*pow(abs(sin(a*32.-t)),5.);
      }else if(q.z<1.5){
        col=mix(ice,honey,.56);
        v*=power*(.51+1.13*exp(-d*11.))+flare;
      }else if(q.z<2.5){
        col=honey;
        v*=.28*lock+flare*.65;
      }else if(q.z<3.5){
        col=ice;
        v*=.37+flare;
      }else if(q.z<4.5){
        col=mix(ice,amethyst,.72);
        v*=.84;
      }else{
        col=mix(ice,amethyst,.55);
        v=exp(-abs(d-.91)*31.)*burst*(1.-burst)*2.6+v*flare*.38;
      }
      gl_FragColor=vec4(grade(col),v*life);
    }
  `),xo=O1("Focal plane",4,`
    varying vec2 q;
    void main(){
      q=position.xy;
      vec3 p=vec3(q.x*3.1,.088,q.y*3.1);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }
  `,`
    varying vec2 q;
    void main(){
      float r=length(q),a=atan(q.y,q.x+.00001);
      float d=r*(1.46-.49*lock);
      float ring=exp(-abs(d-.54)*152.)+exp(-abs(d-.48)*166.);
      float writing=pow(abs(sin(a*32.-t)),8.)*exp(-abs(d-.51)*94.);
      float wake=exp(-abs(r-.92*burst)*72.)*(1.-burst);
      float alpha=ring*.68+writing+.41*exp(-r*4.2)+wake;
      gl_FragColor=vec4(grade(mix(amethyst,honey,.57)),alpha*life);
    }
  `),wo=O1("Prismatic dust",11,qt+`
    attribute vec4 particle;
    varying vec4 mist;
    varying vec3 color;
    void main(){
      vec4 v=particle;
      float age=fract(v.x+t*(.16+.26*v.z));
      float a=v.y*TAU+t*.74;
      vec3 p,vel;
      float strength=sin(age*3.14159);
      float size=.003+pow(v.z,3.)*.017;
      float glow=0.;
      color=mix(ice,honey,v.w);
      if(v.w<.33){
        float rad=(.47+2.42*v.x)*(.68+.33*sin(age*3.14159));
        p=vec3(rad*cos(a),age*4.67,rad*sin(a));
        vel=vec3(-sin(a),1.4,cos(a));
        glow=step(.93,v.z);
      }else if(v.w<.71){
        float id=floor(v.y*6.);
        p=blade(id,age,(v.x-.5)*3.1);
        p+=vec3(cos(a),sin(a),v.z)*(.12+.46*v.z);
        vel=p-vec3(0.,h,0.);
        strength*=unfold(id)*(1.-released(id));
        color=palette(id)*1.69;
      }else{
        float impact=v.x>.42?3.9:1.26;
        age=sat((t-impact-.15*v.z)/(1.31+v.z*.24));
        vec3 dir=vec3(cos(a),sin(a),v.z-.56);
        float speed=1.61+v.y*2.9;
        p=vec3(0.,h,0.)+dir*(.66+age*speed);
        p.y+=1.36*age-3.91*age*age;
        vel=dir*speed+vec3(0.,1.36-7.82*age,0.);
        strength=smoothstep(.0,.08,age)*(1.-smoothstep(.2,1.,age));
        size*=1.51;
      }
      p.xz+=wind*.19*age*age+noiseLevel*.096*sin(vec2(v.y,v.z)*57.+t*3.);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec2 d=(mat3(modelViewMatrix)*vel).xy;d/=max(.001,length(d));
      float scale=length(modelViewMatrix[0].xyz);
      mv.xy+=(d*position.x*mix(2.24,1.,glow)+vec2(-d.y,d.x)*position.y)*size*scale*(1.+3.*glow);
      gl_Position=projectionMatrix*mv;
      mist=vec4(position.xy,strength*smoothstep(.0,.21,p.y),glow);
    }
  `,`
    varying vec4 mist;varying vec3 color;
    void main(){
      float d=length(mist.xy);
      if(d>1.)discard;
      float ray=min(abs(mist.x),abs(mist.y));
      float a=mix(exp(-3.2*d*d),exp(-5.*d)+exp(-23.*ray-2.7*d),mist.w);
      gl_FragColor=vec4(grade(color)*1.94,a*mist.z*life);
    }
  `);function et(t,e=1,c=1){let f=Float32Array.from({length:t},(m,v)=>v);return vt({count:t,segX:e,segY:c,attributes:{layer:[f,1]}})}function Mo(t,e){let{sin:c,cos:f,PI:m}=Math,v=2*m,g=A1.clamp(e.lod|0,0,3),x=g<2,y={natural:1,stylized:2,toon:3}[e.style]||0,p=z=>({value:z}),[l,i,a]=e.colors.map(z=>new pt(z)),n={ink:p(l),amethyst:p(i),honey:p(a),t:p(0),life:p(0),h:p(2.45),lock:p(0),power:p(0),flare:p(0),openFan:p(0),burst:p(0),styleId:p(y),lod:p(g),wind:p(new W1),noiseLevel:p(e.turbulence??1)};function o(z,{name:C,vertex:A,fragment:P,order:W,solid:I}){let U=Y1({uniforms:n,side:D1,transparent:!0,forceSinglePass:!0,depthWrite:I,blending:I?lt:ft,chunks:["sat","hash21_a"],vertex:A,fragment:P}),G=new E1(z,U);return G.name="Royal prism / "+C,G.renderOrder=W,G.frustumCulled=!1,t.add(G),G}let s=po(g,x),r=o(s,uo);o(et(6,[40,34,26,18][g],x?16:8),go),o(et(18,[44,36,22,18][g]),vo),o(et(13,x?52:24),ho),o(et(6),yo),o(new H1(2,2),xo);let d=Math.max(54,Math.round((e.density??1)*[1250,919,566,324][g])),u=et(d),h=it(e.seed??2733);u.setAttribute("particle",new to(Float32Array.from({length:4*d},h),4)),o(u,wo);let w=A1.smoothstep,M=[0,.12,0],k=[[1.26,1.37],[3.9,2.33]];return(z,C=0,A=0,P)=>{let W=z*5.2/(e.duration||5.2),I=(j,Y)=>w(W,j,Y),U=I(.02,.84),G=I(4.21,5.13),V=I(1.16,1.42),N=V*(1-I(3.88,4.52)),q=1.16+1.24*U+.109*c(W*2.24)+.19*V-.66*G,B=(j,Y)=>Math.exp(-((W-j)**2)/(Y*Y)),$=.13+.87*U-.76*G+.072*B(1.37,.19);n.wind.value.set(C,A),n.life.value=I(.01,.4)*(1-I(4.38,5.19)),n.t.value=W,n.h.value=q,n.lock.value=I(.81,1.72),n.power.value=N,n.openFan.value=I(1.69,2.4),n.burst.value=I(3.88,4.98),n.flare.value=B(1.26,.15)+.37*B(1.72,.1)+.67*B(3.9,.18);let{arc:_,hor:F,flare:b,ribbon:S,seed:O}=P,E=I(.63,1.26)*(1-I(1.98,2.77)),H=I(3.9,4.76),D=[0,q,0],L=.107*E,T=.19*c(H*m);if(L>1e-4||T>1e-4)for(let j=0;j<6;j++){let Y=j*v/6+O*.12+.51*W;L>1e-4&&S(Z=>F(M,(1-Z)*1.36+.39,Y+Z*4.18,Z*q),L,3.56,W+j),T>1e-4&&S(Z=>F(D,.39+Z*3.91*H,Y+.31*Z,c(Z*4+j)*H*1.3),T,2.8,W+j)}for(let[j,Y]of k){let Z=I(j,j+.87);b(D,2.43,B(j,.13)),_([0,.14,0],.62+Y*Z,0,v,{width:.126,brightness:c(Z*m),tilt:m/2})}r.position.y=q,r.rotation.set(.078*f(W*2.3),W*.72+U*1.41+I(3.4,4.91)*1.82,.095*c(W*1.89)),r.scale.setScalar($)}}var{sin:Ft,cos:Vt,abs:zo,PI:we,max:Me,hypot:bo}=Math,Ot=2*we;function Lt(t,e,c=!1){let f=e*6,m=e*2;t[f]=m,t[f+1]=t[f+4]=c?m:m+1,t[f+2]=t[f+3]=c?m:m+2,t[f+5]=c?m:m+3}function ko(t,e,c){let{k:f,sub:m,lerp:v,steps:g}=t,{capacity:x,triCap:y,positions:p,offset:l,amount:i,indices:a,verts:n,types:o,upload:s}=e,r=0,d=0,u=x,h=-1;function w(){r=d=0,u=x,h=-1}function M(){s(r,d,u,h)}function k(q,B,$,_,F=0){if(zo($)<.002||B<=1e-5)return;if(r+q+2>=x)throw Error("Vault stroke budget exceeded: "+f);let b=_(0),S=b;for(let O=0;O<=q;O++){let E=O===q,H=E?S:_((O+1)/q),D=r*6,L=r*8,T=O/q,j=B*(1-F+F*4*T*(1-T));p[D]=p[D+3]=S[0],p[D+1]=p[D+4]=S[1],p[D+2]=p[D+5]=S[2],l[D]=l[D+3]=H[0]-b[0],l[D+1]=l[D+4]=H[1]-b[1],l[D+2]=l[D+5]=H[2]-b[2],i[L]=-1,i[L+1]=-j,i[L+4]=1,i[L+5]=j,i[L+2]=i[L+6]=T,i[L+3]=i[L+7]=$,a[D+1]!==r*2+(E?0:1)&&(Lt(a,r,E),r<u&&(u=r),h=r),r++,b=S,S=H}}function z(q,B,$,_){let F=d*3,b=d*2;n[F]=q,n[F+1]=B,n[F+2]=$,o[b]=_,o[b+1]=1,d++}let C=q=>d+q<=y;function A(q,B,$,_){if(!C(3))throw Error("Vault mesh budget exceeded: "+f);z(q[0],q[1],q[2],_),z(B[0],B[1],B[2],_),z($[0],$[1],$[2],_)}function P(q,B,$,_,{tone:F=.7,edges:b=5,twist:S=0}={}){if($+_<2e-4)return;if(!C(b*6))throw Error("Vault mesh budget exceeded: "+f);let O=B[0]-q[0],E=B[1]-q[1],H=B[2]-q[2],D=bo(O,E,H);if(D<1e-4)return;O/=D,E/=D,H/=D;let L=bo(O,E),T=L>.001?-E/L:1,j=L>.001?O/L:0,Y=-H*j,Z=H*T,X=O*j-E*T,K,Q,n1;function p1(d1){let w1=Vt(d1),h1=Ft(d1);K=T*w1+Y*h1,Q=j*w1+Z*h1,n1=X*h1}p1(S);for(let d1=0;d1<b;d1++){let w1=q[0]+$*K,h1=q[1]+$*Q,J1=q[2]+$*n1;z(w1,h1,J1,F),z(B[0]+_*K,B[1]+_*Q,B[2]+_*n1,F),p1(S+(d1+1)*Ot/b);let Q1=B[0]+_*K,C1=B[1]+_*Q,j1=B[2]+_*n1;z(Q1,C1,j1,F),z(Q1,C1,j1,F),z(q[0]+$*K,q[1]+$*Q,q[2]+$*n1,F),z(w1,h1,J1,F)}}let W=(q,B,$=.034,_=.83)=>k(1,$,_,F=>F?B:q);function I(q,B,$=0,_=Ot,{width:F=.035,brightness:b=.8,tilt:S=0,taper:O=0}={}){let E=Vt(S),H=Ft(S);k(Me(6,Math.ceil(g*zo(_)/Ot)),F,b,D=>{let L=$+D*_,T=B*Ft(L);return m(q,B*Vt(L),T*E,T*H)},O)}function U(q,B,$=1){k(1,B,-$,_=>m(q,0,(_*2-1)*B))}function G(q,B,$=1){U(q,B*4,.94*$),V(m(q,0,-B*1.34),m(q,0,B*1.34),.013,.018,B,$)}function V(q,B,$,_,F,b=.7){let S=v(q,B,.44),O=c?t.t:t.t*.61;P(q,S,$,F,{tone:b,edges:6,twist:O}),P(S,B,F,_,{tone:b*.94,edges:6,twist:O})}function N(q,B,$=.14,_=.76){P(q,B,$,.001,{tone:_,twist:t.t}),W(q,B,$*.55,.36)}return{begin:w,finish:M,stroke:k,line:W,arc:I,flare:U,gem:G,tube:P,spike:N,solid:V,tri:A,fits:C}}var To=`
    uniform vec3 low,gold,shine,spark;
    uniform vec2 force;
    uniform float now,age,strength,periodic,phase,life,noise,mode;
    vec3 tint(float v){return mix(mix(low,gold,smoothstep(.01,.57,v)),shine,smoothstep(.47,1.12,v));}
  `;function Z1(t,e,c,f,m=!1){return{name:t,order:e,vertex:To+c,fragment:To+f,add:m}}var Co=Z1("filigree",8,`
    attribute vec3 tangent3; attribute vec4 amount; varying vec4 style;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      vec2 dir=(mat3(modelViewMatrix)*tangent3).xy;
      vec2 normal=vec2(-dir.y,dir.x)/max(.00001,length(dir));
      bool flare=amount.w<0.;
      float width=amount.y*(flare?1.:(mode==3.?1.18:mode==2.?1.48:mode==1.?.64:1.));
      mv.xy+=normal*width*length(modelViewMatrix[0].xyz);
      style=amount;
      gl_Position=projectionMatrix*mv;
    }
  `,`
    varying vec4 style;
    void main(){
      float d=abs(style.x),s=style.z,f=style.w;
      float wiggle=.5+.5*sin(s*36.-now*4.+3.*sin(s*16.+now*3.));
      float ripple=.5+.5*sin(s*161.+now*10.)*noise;
      float w=clamp(d+.076*wiggle+.047*ripple,.0,1.);
      float intensity=exp(-5.3*w*w);
      float a=pow(max(0.,1.-d),1.2);
      float v=.58+intensity*.39+.13*wiggle;
      vec3 col=tint(v)*(1.26+intensity*1.63);
      if(mode==0.){col+=shine*exp(-d*39.)*2.14; a*=.75+.23*ripple;}
      if(mode==1.){col=mix(low,col,.48);a*=.64+.32*wiggle;}
      if(mode==2.){a*=.73+.27*cos(d*14.+s*7.);col+=tint(.46)*.51;}
      if(mode==3.){a=step(d,.53);col=mix(gold,shine,step(d,.17));}
      if(f<0.){
        float rad=length(vec2(style.x,2.*s-1.));
        a=pow(max(0.,1.-rad),3.)+.18*exp(-abs(2.*s-1.)*80.-abs(style.x)*3.2);
        col=mix(gold,shine,exp(-8.*rad))*(.47+2.7*exp(-rad*14.));
        if(mode==3.)a=floor(a*4.)*.25;
      }
      a*=abs(f)*life*.88;
      if(a<.002) discard;
      gl_FragColor=vec4(col,min(1.,a));
    }
  `,!0),_o=Z1("relief",5,`
    attribute vec2 shading; varying vec3 local,view; varying vec2 tone;
    void main(){local=position;vec4 p=modelViewMatrix*vec4(position,1.);view=p.xyz;tone=shading;gl_Position=projectionMatrix*p;}
  `,`
    varying vec3 local,view;varying vec2 tone;
    void main(){
      float a=tone.y*life;
      if(a<.012)discard;
      vec3 n=normalize(cross(dFdx(view),dFdy(view))+vec3(0.,0.,.0000001));
      vec3 v=normalize(-view),l=normalize(vec3(-.53,.81,.65));
      float rim=pow(1.-sat(dot(v,n)),2.);
      float hot=pow(sat(dot(reflect(-l,n),v)),44.);
      if(tone.x<0.){
        float polish=-tone.x;
        vec3 steel=mix(vec3(.09,.134,.18),shine*.48+vec3(.39,.425,.51),polish);
        vec3 reflection=reflect(-v,n);
        float sky=smoothstep(-.31,.53,reflection.y);
        float band=pow(abs(sin(reflection.x*4.+reflection.y*1.6+now*.5)),17.);
        float pattern=sin(local.y*52.+8.*sin(local.x*6.+local.y*4.)+sin(local.x*31.+local.z*5.));
        vec3 col=steel*(.11+sky*.27+polish*.21+polish*band*.5+.019*pattern)+hot*shine+rim*gold*.24;
        col=mix(col,low,.11);
        if(mode==3.)col=floor(col*8.)/8.;
        gl_FragColor=vec4(col,a);
        return;
      }
      vec3 col;
      float broad=pow(sat(dot(normalize(v+l),n)),14.);
      float engrave=smoothstep(.88,.96,sin(local.y*97.+sin(local.x*32.)+9.*local.z));
      // Faceted enamel and relief pick up a moving strip of sky and the
      // light from the actual collision. The back face stays in shadow.
      vec3 r=reflect(-v,n);
      float strip=pow(sat(.5+.5*cos(r.x*5.+r.y*8.+.33*sin(now))),14.);
      float pointLight=exp(-length(local-spark)*1.44)*strength*exp(-abs(age)*5.);
      if(tone.x>1.){
        float glass=pow(sat(.5+.5*sin(r.x*6.-r.y*3.+tone.x*7.+local.y*1.6)),4.);
        col=mix(low*.27,gold,.19+.48*glass+.23*rim);
        col+=shine*(.82*strip+.36*rim+hot+.17*broad)+gold*pointLight;
        if(tone.x>1.8){
          float ridge=sin(14.*local.y+7.*local.x+3.*sin(4.*local.z+now));
          col+=gold*(.18+smoothstep(.82,.99,ridge)*.29)+shine*(.33*rim+.18*strip);
          a*=.54+.29*rim;
        }
      }else{
        float br=.19+.26*dot(n,l)+tone.x*.5+.14*broad;
        if(mode==3.)br=floor(br*3.)/3.;
        col=tint(br)*(.36+.83*tone.x)+shine*(hot*1.8+broad*.2+rim*.27);
        if(mode==0.)col+=gold*(engrave*.05+rim*.16);
        if(mode!=3.){
          float reflection=.11+.69*smoothstep(-.46,.83,r.y)+.41*strip;
          vec3 alloy=mix(low*.28,gold*.59,clamp(tone.x,.0,1.));
          col=mix(col*.5,alloy*reflection,.53)+shine*(.39*strip+.074*broad+.23*rim+.93*hot);
          col+=gold*(.27*rim+.081*engrave+pointLight)+shine*.12*pointLight;
        }
      }
      if(mode==1.)col*=.72+.1*engrave;
      if(mode==2.)col=mix(col,tint(tone.x),.43);
      if(mode==3.)col=mix(col,low*.15,step(.49,rim));
      gl_FragColor=vec4(col*.74,a);
    }
  `),So=Z1("projected shadow",2,`
      varying float shade;
      void main(){
        float height=max(0.,position.y);
        vec2 p=position.xz+height*vec2(.31,-.23);
        shade=.21*exp(-height*.64);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,.083,p.y,1.);
      }
    `,`
      varying float shade;
      void main(){gl_FragColor=vec4(.001,.002,.006,life*shade);}
    `),Ao=Z1("sparks",11,`
    attribute vec4 props;
    varying vec2 coord;varying vec2 light;
    void main(){
      float x=props.x,y=props.y,z=props.z,w=props.w;
      float eventAge=age;float particleAge=fract(x+mix(now*(.16+.29*z),phase*(1.+floor(z*2.)),periodic));
      vec3 p,vel;
      float a=6.283*y+particleAge*(1.9+z)+now*mix(.4,1.,periodic);
      float rad=(.33+1.97*w)*(.7+.43*sin(particleAge*3.14));
      float f=sin(particleAge*3.14159);
      float width=.004+.018*pow(w,3.);
      if(z<.71&&strength>.01){
        particleAge=sat((eventAge-.081*x)/(.74+.47*z));
        a=6.2831853*y;
        vec3 axis=vec3(cos(a),sin(a),z*2.-.56);
        float speed=(.91+2.88*w)*strength;
        p=spark+axis*speed*particleAge+vec3(0.,2.31*particleAge-3.98*particleAge*particleAge,0.);
        vel=axis*speed+vec3(0.,2.31-7.96*particleAge,0.);
        f=smoothstep(.0,.08,particleAge)*(1.-smoothstep(.15,.98,particleAge));
        p.y=max(.092,p.y);width*=1.33;
      }else{
        p=vec3(rad*cos(a),.12+4.71*particleAge,rad*sin(a))+.36*vec3(spark.x,0.,spark.z);f*=.54;
        vel=vec3(-rad*sin(a),1.7,rad*cos(a));
      }
      p.xz+=force*particleAge*particleAge*.13+noise*.048*vec2(sin(now*4.+y*29.),cos(x*79.+now*5.));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec2 dir=(mat3(modelViewMatrix)*vel).xy;dir/=max(.01,length(dir));
      mv.xy+=(dir*position.y*(mode==3.?1.4:2.2+x*2.5)+vec2(-dir.y,dir.x)*position.x)*width*length(modelViewMatrix[0].xyz)*(mode==3.?2.:1.);
      gl_Position=projectionMatrix*mv;
      coord=position.xy;light=vec2(f,.36+.67*w);
    }
  `,`
    varying vec2 coord;varying vec2 light;
    void main(){
      float d=abs(coord.x)+coord.y*coord.y;
      float a=mode==3.?step(d,.91):exp(-3.2*d);
      gl_FragColor=vec4(tint(light.y)*3.1,light.x*a*life);
    }
  `,!0),jo=`
      uniform float shadow;
      float stoneNoise(vec3 p){
        vec3 a=floor(p),b=fract(p);
        b=b*b*(3.-2.*b);
        float n=dot(a,vec3(1.,57.,113.));
        return mix(mix(mix(hash(n),hash(n+1.),b.x),mix(hash(n+57.),hash(n+58.),b.x),b.y),
          mix(mix(hash(n+113.),hash(n+114.),b.x),mix(hash(n+170.),hash(n+171.),b.x),b.y),b.z);
      }
    `,Po=Z1("globe",5,`
      varying vec3 local,eye,normalV;
      void main(){
        local=position;normalV=normalMatrix*normal;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        eye=-mv.xyz;gl_Position=projectionMatrix*mv;
      }
    `,jo+`
      varying vec3 local,eye,normalV;
      void main(){
        vec3 p=normalize(local),n=normalize(normalV),v=normalize(eye);
        float cloud=stoneNoise(p*3.4)+.48*stoneNoise(p*8.6)+.28*stoneNoise(p*19.4);
        float strata=stoneNoise(p*38.1)+.57*stoneNoise(p*88.3);
        float scar=pow(1.-abs(sin(cloud*13.+p.y*6.)),4.)*strata;
        vec2 rough=vec2(dFdx(strata),dFdy(strata));
        vec3 dent=normalize(n+vec3(rough*(shadow>.5?.76:.17),0.));
        float angle=sat(dot(v,n));
        float edge=pow(1.-angle,3.);
        vec3 L=normalize(vec3(-.92,.36,-.31+.8*(1.-shadow)));
        float light=sat(dot(dent,L));
        float rim=sat(dot(n,normalize(vec3(-.95,.23,-.33))));
        vec3 color;
        if(shadow>.5){
          float ridge=pow(rim,2.4);
          vec3 surface=vec3(.004,.003,.008)+mix(low,gold,.12)*(.03+.19*light)*cloud;
          surface+=low*.21*scar+vec3(.073,.021,.024)*strata*light;
          color=surface+gold*(.18*ridge+edge*(.47+rim))*(.44+cloud*.62);
          color+=shine*pow(1.-angle,8.)*(.25+.64*ridge);
          color+=gold*scar*pow(light,4.)*.52;
        }else{
          float sheen=pow(sat(dot(normalize(v+L),dent)),45.);
          color=mix(low,gold,.17+.36*light+.19*cloud);
          color+=shine*(sheen+.28*edge)+gold*(.06*scar+.38*edge);
        }
        if(mode==3.)color=floor(color*9.)/9.;
        if(mode==1.)color*=.76;
        if(mode==2.)color+=gold*.33*edge;
        gl_FragColor=vec4(color,life);
      }
    `),qo=Z1("halo",4,`
      varying vec2 uv0;
      void main(){
        uv0=position.xy;
        vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);
        mv.xy+=uv0*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*mv;
      }
    `,jo+`
      varying vec2 uv0;
      void main(){
        vec2 u=uv0;
        float r=length(u),a=atan(u.y,u.x+.00001);
        vec3 q=vec3(u/max(.001,r),now*.43);
        float shape=stoneNoise(q*3.4)+.53*stoneNoise(q*7.77)+.31*stoneNoise(q*19.9);
        float sun=stoneNoise(vec3(u*8.7,now*.44))+.41*stoneNoise(vec3(u*22.,now*.91));
        float radius=.529+.006*shape;
        float d=r-radius;
        float halo=exp(-abs(d)*9.)*pow(max(0.,shape),2.);
        float threads=pow(abs(sin(72.*a+shape*17.+now)),9.)*halo;
        float upper=exp(-abs(d)*68.)+exp(-abs(d-.048*shape)*116.)*.59;
        vec3 c=gold*(halo*.54+threads*.32+upper*.92)+shine*exp(-abs(d)*149.)*1.41;
        c+=mix(low,gold,sun)*(.6+sun)*(1.-smoothstep(-.02,.0,d));
        c+=gold*exp(-abs(u.y+.072)*57.)*exp(-abs(d)*5.)*.46;
        float opacity=(1.-smoothstep(.76,1.,r))*life;
        if(mode==3.)c=floor(c*6.)/6.;
        if(mode==1.)c*=.75;
        gl_FragColor=vec4(c,opacity);
      }
    `,!0);function Fo(t,e){Object.assign(e,{age:{value:-1},strength:{value:0},radius:{value:1},grain:{value:0}});let c=Y1({uniforms:e,transparent:!0,side:D1,forceSinglePass:!0,depthWrite:!1,fragmentChunks:["hash21_sin"],vertex:`
      varying vec2 ground;
      void main(){
        ground=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,.078,position.y,1.);
      }`,fragment:`
      uniform vec3 spark,low,gold,shine;
      uniform float now,phase,age,strength,life,radius,grain;
      varying vec2 ground;
      ${co}
      void main(){
        vec2 p=ground-spark.xz;
        float r=length(p),a=atan(p.y,p.x+.00001);
        float n=dust(p*3.+grain)*.65+dust(p*8.)*.26+dust(p*24.)*.09;
        float z=clamp(age,0.,1.4);
        float wave=(1.-exp(-3.3*z))*radius*1.72;
        float dist=r+.23*(n-.5)+.086*sin(a*7.+grain)+.04*sin(17.*a+z*4.)-wave;
        float far=1.-smoothstep(.21,1.3,z);
        float roll=exp(-abs(dist)*6.)*(.25+.75*n);
        float edge=exp(-abs(dist)*31.)*smoothstep(.23,.72,n);
        float pressure=strength*smoothstep(.0,.038,z)*far;
        float rays=pow(abs(sin(a*19.+grain+3.*n)),6.)*exp(-abs(dist+.33)*2.1);
        float bounce=exp(-r*r*.74)*(.3+.23*sin(now*2.)+.54*n);
        float shade=exp(-dot(ground,ground)*.29)*.64;
        vec3 col=low*.027+gold*bounce*.42;
        col+=pressure*(gold*(1.22*roll+rays)+shine*edge);
        float alpha=shade+.28*bounce+pressure*(roll+edge+rays);
        gl_FragColor=vec4(col,life*min(.92,alpha)*(1.-smoothstep(4.8,6.,length(ground))));
      }`}),f=new E1(new H1(12,12),c);f.name="Vault · ground response",f.frustumCulled=!1,f.renderOrder=1,t.add(f)}function Vo({uni:t,random:e,sub:c,hor:f,polar:m,flare:v,stroke:g,line:x,tube:y,each:p,detail:l,k:i},a,n,o,s){let r=s==="cut",d=s==="quake"||s==="blast",u=s==="splash"||s==="wave",h=d?1.26:u?.91:r?.83:.68;if(t.spark.value.set(...a),t.age.value=n,t.strength.value=h,t.radius.value=o,n<0||n>1.5)return;let{min:w,max:M,sin:k,cos:z,exp:C,PI:A}=Math,P=(V,N,q)=>A1.smoothstep(V,N,q),W=C(-n*6.4),I=1-C(-n*4.31),U=1-P(n,.14,1.13),G=(e(83)-.5)*.81;v(a,o*(1.32+I)*h,1.75*W);for(let V of[-1,1]){let N=G+(V<0?A:0);g(9,.16*W,1.16,q=>m(a,o*q*(.4+1.23*I),N),.93)}if(U){p(l?31:15,(V,N)=>{let q=e(N*3),B=e(N+113),$=.39+B*.71,_=w(1,M(0,(n-.096*q)/$));if(!_||_===1)return;let F=r?G+A*(N%2)+.84*(q-.5):V+.32*q,b=o*(.59+1.41*q)*h,S=.18+B*B*(u?2.16:d?1.94:.87),O=D=>{let L=b*D,T=r?m(a,L,F,.91*D*(B-.5)):f(a,L,F+.13*D);return T[1]=M(.085,T[1]+4*D*(1-D)*S-a[1]*D*D),T},E=O(_),H=O(M(0,_-.06));if(x(H,E,.025+B*.04,U*(1-_)*1.48),N%3===0&&v(E,.24*(1-_),.82),d||u){let D=(.021+q*.067)*(1-P(_,.7,1));y(E,c(E,D*z(_*21),D*(.84+k(_*27)),D),D,D*.37,{tone:u?1.45:.34,edges:5,twist:_*17})}});for(let V=0;V<5;V++){let N=1.257*V+G,q=e(V+79),B=o*I;g(22,(.13+.14*q)*U,.87*U,$=>{let _=N+$*(.62+q*.71),F=B*(1+.18*q+.053*k(13*_+i+.8*n));return r?m(a,F,_,.43*k(_*2)):f(a,F,_,.28*k(3*_)*I+.24*U)},.97)}}}var be=new Set([34,70,71,72,75,78,97]);function Lo(t,e){let{sin:c,min:f,max:m}=Math,v=2*Math.PI,g=e.variant??0,x=e.style==="cinematic",y=e.style==="toon",p=e.style==="stylized",l=e.style==="natural",i=m(0,f(3,e.lod|0)),a=[52,38,26,18][i],n=i<2,o=e.density??1,s=T=>({value:T}),[r,d,u]=e.colors.map(T=>new pt(T)),h={low:s(r),gold:s(d),shine:s(u),now:s(0),periodic:s(e.loop?1:0),phase:s(0),life:s(1),spark:s(new N1),force:s(new W1),noise:s(e.turbulence??1),mode:s(y?3:p?2:l?1:0)},w=g===72,M=be.has(g);M&&(h.shadow=s(w?1:0)),Fo(t,h);function k(T,{name:j,order:Y,vertex:Z,fragment:X,add:K}){let Q=Y1({uniforms:h,transparent:!0,side:D1,forceSinglePass:!0,depthWrite:Y===5,blending:K?ft:lt,chunks:["sat","hash11_vault"],vertex:Z,fragment:X}),n1=new E1(T,Q);return n1.name="Vault · "+j,n1.renderOrder=Y,n1.frustumCulled=!1,t.add(n1),n1}let z=new tt,C=new tt,A=[8704,7168,6144,5632][i],P=(g===48?[65536,51072,26880,20736]:[45312,38912,26368,23808])[i],W=new Float32Array(A*6),I=new Float32Array(A*6),U=new Float32Array(A*8),G=new Uint16Array(A*6),V=new Float32Array(P*3),N=new Float32Array(P*2);function q(T,j,Y,Z){T.setAttribute(j,new Ct(Y,Z).setUsage(Tt))}q(z,"position",W,3),q(z,"tangent3",I,3),q(z,"amount",U,4),q(C,"position",V,3),q(C,"shading",N,2);for(let T=0;T<A;T++)Lt(G,T);z.setIndex(new Ct(G,1).setUsage(Tt));let B=k(z,Co),$=k(C,_o);n&&k(C,So);let _=Math.max(42,Math.round((x?418:y?117:243)*o)),F=it(e.seed??2701),b=vt({count:_,attributes:{props:[Float32Array.from({length:4*_},F),4]}});k(b,Ao);let S,O;M&&(S=k(new ut(1,[80,56,40,28][i],[48,36,26,18][i]),Po),w&&(O=k(new H1(2,2),qo)));function E(T,j){S.position.set(...T),S.scale.setScalar(j),S.rotation.y=e.loop?v*h.phase.value:h.now.value*.26,S.rotation.z=.21*c(h.now.value)}let H=Object.values(z.attributes),D=Object.values(C.attributes);function L(T,j,Y,Z){if(z.setDrawRange(0,T*6),C.setDrawRange(0,j),Z>=Y){let X=Y*6,K=(Z+1)*6,Q=z.index.updateRanges[0];if(Q){let n1=m(K,Q.start+Q.count);Q.start=f(X,Q.start),Q.count=n1-Q.start}else z.index.addUpdateRange(X,K-X);z.index.needsUpdate=!0}Oo(H,T*2),Oo(D,j),B.visible=T>0,$.visible=j>0}return{uni:h,steps:a,detail:n,globe:E,corona:O,capacity:A,triCap:P,lines:z,stone:C,positions:W,offset:I,amount:U,indices:G,verts:V,types:N,upload:L}}function Oo(t,e){if(e!==0)for(let c of t){let f=c.updateRanges[0];f?f.count=e*c.itemSize:c.addUpdateRange(0,e*c.itemSize),c.needsUpdate=!0}}function Io({sub:t,lerp:e,polar:c,hor:f,line:m,arc:v,stroke:g,flare:x,gem:y,tube:p,spike:l,rail:i,plate:a,hoop:n,leaf:o,crystal:s,ribbon:r,each:d,sides:u,random:h,detail:w,steps:M}){let{sin:k,cos:z,PI:C,min:A,max:P}=Math,W=2*C;function I(F,b,S=0,O=0){if(b<.012)return;let E=(D,L,T=0)=>t(F,D*z(L),D*k(L)*z(O)-T*k(O),D*k(L)*k(O)+T*z(O));n(F,b,.047*b,{start:S,length:W,tilt:O,tone:.47}),v(F,b*.797,S,W,{width:.023,brightness:.82,tilt:O});let H=b<.55?6:12;d(H,(D,L)=>{let T=D+S,j=E(.85*b,T),Y=E(.98*b,T);if(m(j,Y,.026,.87),m(j,E(.91*b,T+.083),.014,.82),L%2===0&&(m(E(b*.765,T),E(b*.765,T+W/3),.016,.63),y(E(.939*b,T,.071*b),b*.049,.84),b>.62&&v(F,1.08*b,T-.36,.72,{width:.046,brightness:.82,tilt:O,taper:.91})),w&&b>.65)for(let Z=1;Z<=4;Z++)m(E(.89*b,T+Z*.104),E((.956-.04*(Z%2))*b,T+Z*.104),.016,.7)}),x(F,b*.97,.32)}function U(F,b,S,O=16){if(b<.02)return;n(F,b*.795,b*.083,{start:0,length:W,tilt:0,tone:.47}),n(F,b*.578,b*.033,{start:0,length:W,tilt:0,tone:.71});let E=t(F,0,0,.096*b);v(E,b*.759,0,W,{width:.026,brightness:.77}),d(O,(H,D)=>{let L=H+S,T=c(F,b*.801,L),j=c(F,b*.986,L);p(T,j,b*1.72/O,b*1.17/O,{tone:.51,edges:5,twist:C*.21}),D%2===0&&(i(Y=>c(F,b*(.14+.62*Y),L+.37*k(C*Y)),.037*b,.58,9,4),m(c(E,.63*b,L),c(E,.829*b,L),.029,.83),y(c(E,b*.68,L),.04*b))}),p(t(F,0,0,-.17),t(F,0,0,.19),.25*b,.19*b,{tone:.42,edges:12}),s(t(F,0,0,.19),b*.174,S,1.06,8)}function G(F,b,S=.44,O=.125,E=0,H=22){let D=L=>t(e(F,b,L),0,-k(L*C)*S,.18*k(L*C*2+E)*k(C*L));g(H,.13,.14,D);for(let L=0;L<H;L++){let T=D(L/H),j=D((L+1)/H),Y=e(T,j,.5),Z=Math.atan2(j[1]-T[1],j[0]-T[0]),X=K=>{let Q=O*k(K*W)*(L%2?.42:.74),n1=z(W*K),p1=e(T,j,.5+.51*n1);return t(c(p1,O*.35*n1,Z),-k(Z)*Q,z(Z)*Q,O*k(K*W)*(L%2?.88:.21))};i(X,O*.204,.59,w?10:7,4),w&&g(8,O*.159,.79,K=>t(X(K),0,0,O*.18)),L%5===0&&x(Y,.19,.49)}}function V(F,b,S=.06,O=0){if(S<.001)return;let E=H=>{let D=k(H*C);return t(e(F,b,H),D*(.22*k(H*37+O*11)+.089*k(H*138-O*17)),D*.14*z(H*67-O*13),D*.17*k(H*57+O*6))};g(47,S*3.14,.32,E,.69),g(47,S,1.18,E,.47);for(let H=0;H<5;H++){let D=.15+.128*H;g(10,.47*S,.63,L=>t(E(D+L*.21),L*(h(H+44)-.5)*1.37,.11*k(L*7)*L,.43*L),.94)}x(b,6*S)}function N(F,b,S,O=0){let E=t(F,.26*b*S*k(O*2),0,.23);u(H=>{let D=L=>t(F,(L-.5)*b*2,H*b*.55*S*k(C*L),.14*k(C*L));i(D,b*.044,.62,M),g(M,b*.051,.94,L=>t(D(L),0,0,.05),.78),d(11,(L,T,j)=>{T>0&&o(D(j),t(D(j),(j-.5)*.51,H*b*(.15+.19*k(j*C)),.08),.049*b,{bend:H*.079,roll:.32,tone:.71})})}),n(E,.405*b*S,.051*b*S,{start:0,length:W,tilt:0,tone:.84}),d(24,(H,D)=>m(c(E,.19*b*S,H),c(E,(.31+.079*h(D))*b*S,H+.19),.039,.92)),s(E,b*.187*S,O*.25,1.56),x(t(E,0,0,.21),.81*b*S,.98)}function q(F,b,S,O=0){if(!(b<.02)){for(let E of[-.16,0,.13])n(t(F,0,b*E),b,b*(E===0?.12:.049),{start:0,length:W,tilt:C/2,tone:.67});d(10,(E,H)=>{let D=E+.34*O,L=f(F,b,D),T=(.56+.64*S)*(H%2?.61:1)*b,j=f(F,b*(1.55-.61*S),D,T);o(L,j,b*.23,{bend:.061*b,roll:-D+C/2,tone:.86}),s(j,b*.079,0,1.24),i(Y=>f(F,b*(1+.14*k(C*Y)),D+W/10*Y,.23*b+.18*b*z(W*Y)),b*.042,.57,9),y(f(F,1.14*b,D,.046*b),b*.089)})}}function B(F,b,S=1){let O=(E,H)=>t(F,S*(E*z(b)-H*k(b)),S*(E*k(b)+H*z(b)));p(O(0,-1.82),F,.078*S,.126*S,{tone:.29,edges:9});for(let E=0;E<8;E++)p(O(0,-1.72+E*.16),O(0,-1.67+E*.16),.123*S,.12*S,{tone:.76,edges:9});a(F,.73*S,.343*S,b,.26),u(E=>{a(O(.65*E,0),.132*S,.41*S,b,.72),a(O(.41*E,0),.039*S,.371*S,b,.78)}),s(t(F,0,0,.33*S),.183*S,b)}function $(F,b,S){U(F,b,S*.5,24),n(F,.996*b,.031*b);let O=t(F,0,0,.17);d(60,(E,H)=>{let D=H%5===0;m(c(O,b*.95,E),c(O,b*(D?.793:.91),E),D?.046:.018,D?1.12:.59),D&&y(c(O,b*.745,E),.034*b)});for(let[E,H]of[[-2*S,.77],[-S,.52]])o(O,c(O,b*H,E),.062*b,{bend:0,roll:.13,tone:.88});x(O,b*.79,.42)}function _(F,b,S,O,E){let H=(D,L)=>[F+D*O+.13*D*k(E+L*7),b+S*L-.36*D*D,.46*D*z(D*8+E+L*4)];for(let D=0;D<13;D++){let L=D/12;g(23,.026,D%3?.64:1,T=>H(L,T),.22),D!==12&&r(T=>H(L+.04,T),.1,1.62,E+L*2,.48,18)}}return{seal:I,gear:U,chain:G,bolt:V,eye:N,crown:q,hammer:B,timepiece:$,curtain:_}}var{sin:q1,cos:nt,PI:Do,max:Go,min:It,hypot:Wo}=Math,Bt=2*Do,Bo=[0,0,1],Uo=[0,1,0],ke=[.03,0,1];function P1(t,e,c=[]){return c[0]=t[1]*e[2]-t[2]*e[1],c[1]=t[2]*e[0]-t[0]*e[2],c[2]=t[0]*e[1]-t[1]*e[0],c}function st(t){let e=Wo(t[0],t[1],t[2])||1;return t[0]/=e,t[1]/=e,t[2]/=e,t}function Gt(t,e,c=[]){return c[0]=e[0]-t[0],c[1]=e[1]-t[1],c[2]=e[2]-t[2],st(c)}function Ut(t){return Array.from({length:t},(e,c)=>{let f=Bt*c/t;return{cosine:nt(f),sine:q1(f)}})}var Te=Ut(4),Ce=Ut(6);function No({line:t,stroke:e,sub:c,lerp:f,detail:m,steps:v},g){let x=(r,d,u)=>c(r,u*d[0],u*d[1],u*d[2]),y=[[],[]],p=[],l=[],i=[];function a(r,d,u=.62,h=m?22:13,w=m?6:4,M=Bo){if(d<=2e-4)return;let k=w===4?Te:w===6?Ce:Ut(w),z=r(0),C=z;for(let A=0;A<=h;A++){let P=A===h?C:r((A+1)/h);Gt(z,P,i),P1(i,M,p),Wo(p[0],p[1],p[2])<1e-5&&P1(i,Uo,p),st(p),M=st(P1(p,i,l));let W=y[A%2],I=y[1-A%2];for(let U=0;U<w;U++){let G=W[U]??=[],V=d*k[U].cosine,N=d*k[U].sine;G[0]=C[0]+V*p[0]+N*M[0],G[1]=C[1]+V*p[1]+N*M[1],G[2]=C[2]+V*p[2]+N*M[2]}if(A)for(let U=0;U<w;U++){let G=(U+1)%w;g(I[U],I[G],W[G],W[U],u)}z=C,C=P}}function n(r,d,u,{start:h=0,length:w=Bt,tilt:M=0,tone:k=.65}={}){if(d<.002||Math.abs(w)<.002)return;let z=nt(M),C=q1(M),A=P=>{let W=h+w*P,I=d*q1(W);return c(r,d*nt(W),I*z,I*C)};a(A,u,k,Go(5,Math.ceil(v*Math.abs(w)/Bt)),m?6:4,[0,-C,z]),e(v,.33*u,.68,P=>c(A(P),0,-u*C,u*z))}function o(r,d,u,{bend:h=0,roll:w=0,tone:M=.69,vein:k=!0}={}){if(u<5e-4)return;let z=Gt(r,d),C=st(P1(z,Math.abs(z[2])>.94?Uo:Bo)),A=P1(C,z),P=x(C,C,nt(w)-1);C=x(P,A,q1(w));let W=P1(C,z),I,U=m?10:6;for(let G=0;G<=U;G++){let V=G/U,N=q1(Do*V),q=u*N*(.63+.67*V),B=x(f(r,d,V),C,h*N),$=x(B,W,-q*.23),_=[x($,C,-q),x(B,W,q*.45),x($,C,q)];I&&(g(I[0],_[0],_[1],I[1],M*.74),g(I[1],_[1],_[2],I[2],M),g(I[0],I[2],_[2],_[0],M*.46),k&&t(I[1],_[1],It(.024,u*.23),.83)),I=_}}function s(r,d,u,h,w=.8,M=v){if(d<=1e-4||w<=.001)return;let k,z=r(0),C=z,A=P=>h+u*P+.17*q1(8*P+h);for(let P=0;P<=M;P++){let W=P/M,I=P===M?C:r((P+1)/M);Gt(z,I,i);let U=st(P1(i,ke,p)),G=P1(U,i,l),V=A(W),N=d*Math.sqrt(Go(0,4*W*(1-W)))*(.92+.079*q1(W*19+h)),q=x(x([0,0,0],U,N*nt(V)),G,N*q1(V)),B=[x(C,q,-1),x(C,G,N*.38),x(C,q,1)];k&&(g(k[0],k[1],B[1],B[0],1.86),g(k[1],k[2],B[2],B[1],2.08),t(B[2],k[2],It(.047,d*.28),w),t(B[0],k[0],It(.028,d*.15),w*.61)),k=B,z=C,C=I}e(M,d*.43,w*.65,r,.94)}return{rail:a,hoop:n,leaf:o,ribbon:s}}var{sin:L1,cos:Dt,PI:I1,max:_e,min:X1}=Math,Se=2*I1;function Eo(t){let{tri:e,line:c,tube:f,gem:m,flare:v,stroke:g,sub:x,lerp:y,polar:p,hor:l,each:i,detail:a,random:n}=t,o=(w,M,k,z,C)=>{e(w,M,k,C),e(w,k,z,C)};function s(w,M,k,z=0,C=.48,A=X1(.32,k*.67)){if(X1(M,k,A)<.001)return;let P=Dt(z),W=L1(z),I=(_,F,b)=>x(w,_*P-F*W,_*W+F*P,b),U=(_,F,b)=>{let S=X1(_,F)*.29;return[I(-_+S,-F,b),I(_-S,-F,b),I(_,-F+S,b),I(_,F-S,b),I(_-S,F,b),I(-_+S,F,b),I(-_,F-S,b),I(-_,-F+S,b)]},G=X1(.08,M*.18,k*.26),V=U(M,k,A*.69),N=U(M,k,-A),q=U(M-G,k-G,A),B=I(0,0,A+.009),$=I(0,0,-A);for(let _=0;_<8;_++){let F=(_+1)%8;o(N[_],N[F],V[F],V[_],C*.72),o(V[_],V[F],q[F],q[_],.82),e(q[_],q[F],B,C),e(N[F],N[_],$,C*.55)}if(M>.23&&k>.052)for(let _ of[-1,1]){let F=_*(k-G)*.74;c(I(-M*.8,F,A+.012),I(M*.8,F,A+.012),X1(.022,.11*k),.7)}}function r(w,M,k=0,z=1,C=6){if(M<.002)return;let A=p(w,M*1.25*z,k+I1/2),P=p(w,-M*z,k+I1/2),W=I=>p(w,.71*M*Dt(I),k,.71*M*L1(I));i(C,(I,U)=>{let G=W(I),V=W(I+Se/C);e(G,V,A,1.22+.33*n(U)),e(V,G,P,1.08+.31*n(U+1)),U%2===0&&c(G,A,X1(.035,.12*M),.72)}),v(A,.56*M,.84)}function d(w,M,k,z=9,C=1){i(z,(A,P)=>{let W=M*(.83+.24*n(P)),I=.59+.59*n(P+33),U=(q,B)=>{let $=A+k+.53*I*q+1.79*B*C*L1(I1*q*.81)/z,_=.57*Dt(A*3+k)*q+q*(1-C)+.39*L1(I1*q)+.17*B*B*q-.18*q**4;return p(w,W*q*(1-.19*B*B),$,M*_)},G=a?13:7,V=q=>[U(q,-1),U(q,-.5),U(q,0),U(q,.5),U(q,1)],N=V(0);for(let q=0;q<G;q++){let B=q/G,$=V((q+1)/G);for(let _=0;_<4;_++){let F=_*.5-1,b=.41+.28*(1-F*F)+.27*B;o(N[_],$[_],$[_+1],N[_+1],b)}c(N[0],$[0],.027*M,.87),c(N[4],$[4],.021*M,.63),c(N[2],$[2],.019*M,.84),N=$}v(N[2],.19*M,.71)}),m(x(w,0,0,.24*M),.19*M)}function u(w,M,k,z,C,A){if(k<.001)return;let P=N=>{let q=L1(I1*N);return x(y(w,M,N),-C*z*q*.26,-z*q,.29*q+.08*q*L1(A+N*7))},W=(N,q,B)=>{let $=k*Math.pow(_e(0,L1(I1*N)),.64)*(.8+.24*N);return x(B,-C*q*$*.32,q*$,-$*(.41+.34*q))},I=a?20:9,U=[],G=[],V=[];for(let N=0;N<=I;N++){let q=N/I,B=P(q);if(U.push(B),G.push(W(q,-1,B)),V.push(W(q,1,B)),!N)continue;let $=N-1;if(o(U[$],G[$],G[N],B,.79),o(U[$],V[$],V[N],B,.47),a&&$>1&&$<I-2){let _=P($/I-.074);c(_,G[N],.011,.51),c(_,V[N],.011,.51)}}g(I,k*.16,.98,N=>U[Math.round(N*I)],.77),g(I,k*.21,.92,N=>V[Math.round(N*I)],.81)}function h(w,M,k,z=0){if(k<.02)return;let C=A=>x(w,0,A*k);f(w,C(1),M,M*.83,{tone:.32,edges:10,twist:z});for(let A of[.06,.19,.84,.97])f(C(A-.026),C(A+.026),M*1.26,M*1.26,{tone:.78,edges:10,twist:z});i(5,A=>c(l(C(.1),M,A+z),l(C(.91),M*.87,A+z),M*.09,.62)),r(C(1.02),M*.87,0,1.48)}return{...No(t,o),plate:s,crystal:r,bloom:d,column:h,quad:o,feather:u}}var{sin:K1,cos:Wt,PI:xt}=Math,Nt=2*xt;function Ho(t){Object.assign(t,Eo(t)),Object.assign(t,Io(t));let{k:e,sub:c,polar:f,each:m,sides:v,detail:g,arc:x,flare:y,gem:p,tube:l,spike:i,tri:a,fits:n,line:o,plate:s,hoop:r,leaf:d}=t,u=(U,G,V=0)=>{x(U,G,0,Nt,{width:.11,brightness:.41,tilt:xt/2}),x(U,G*.88,V,5.1,{width:.035,brightness:.9,tilt:xt/2}),G>.2&&r(U,.973*G,.026*G,{start:0,length:Nt,tilt:xt/2})};function h(U,G,V=1){let{t:N}=t,q=e%3,B=.25*K1(N*1.77+e),$=Wt(G),_=K1(G),F=Wt(B),b=K1(B),S=(L,T,j=0)=>{let Y=L*F-j*b;return c(U,V*(Y*$-T*_),V*(Y*_+T*$),V*(L*b+j*F))},O=q===2?1.13:q===1?.93:1,E=[[-1,0,.98],[-.76,.66,.63],[-.38,.86,.92],[-.27,.52,.09],[.27,.52,.78],[.38,.86,.36],[.76,.66,.99],[1,0]],H=[[-.95,.148],[-.76,.242],[-.56,.216],[-.49,q===1?.155:.196],[.97,.153],[1.44,.119],[1.78,0]];v(L=>{let T;for(let[X,K]of H){let Q=E.map(([n1,p1])=>S(n1*O*K,X,p1*K*.42*L));if(T)for(let n1=0;n1<7&&n(6);n1++){let p1=-E[n1][2];a(T[n1],Q[n1],Q[n1+1],p1),a(Q[n1+1],T[n1+1],T[n1],p1)}T=Q}let j=S(.59*L,-.66),Y=S(.42*L,-.87),Z=S(.29*L,-.92);l(S(0,-.96),Z,.137*V,.102*V,{tone:.49,edges:6}),l(Z,Y,.106*V,.071*V,{tone:.72,edges:6}),l(Y,j,.103*V,0,{tone:.79,edges:5}),l(Z,S(.32*L,-.63),.081*V,.009*V,{tone:.82,edges:4}),l(Y,S(.51*L,-1.07),.073*V,.001*V,{tone:.62,edges:5}),o(S(.13*L,-.96,.14),S(.39*L,-.89,.09),.018*V,.93),p(S(.41*L,-.86,.079),.044*V,.8);for(let X=0;X<4;X++){let K=H[X+2],Q=H[X+3];o(S(K[1]*O*L,K[0]),S(Q[1]*O*L,Q[0]),.016*V,.55)}if(g)for(let X=0;X<7;X++){let K=-1.57+X*.079;o(S(-.056,K,.049*L),S(.056,K+.059,.05*L),V*.012,.57)}}),l(S(0,-1.69),S(0,-.96),.065*V,.086*V,{tone:-.15,edges:8});for(let L of[-1.63,-1.56,-1.15,-1.08])l(S(0,L),S(0,L+.031),.09*V,.09*V,{tone:.61,edges:9});l(S(0,-1.89),S(0,-1.73),.001*V,.13*V,{tone:.55,edges:6}),l(S(0,-1.73),S(0,-1.62),.13*V,.053*V,{tone:.81,edges:6}),l(S(0,-1.16),S(0,-.92),0,.211*V,{tone:.44,edges:6}),l(S(0,-.92),S(0,-.53),.211*V,.002*V,{tone:.68,edges:6}),p(S(0,-1.74,.117),.054*V),p(S(0,-.91,.198),.108*V);let D=(L,T)=>S(L*O,T,.047-T*.011);if(o(D(0,.39),S(0,1.58,.027),.021*V,.6),g)for(let L=0;L<6;L++){let T=-.52+.148*L,j=L%2?1:-1;o(D(0,T),D(.035*j,T+.047),.015*V,.9),o(D(.035*j,T+.047),D(0,T+.109),.014*V,.9),o(D(-.033*j,T+.089),D(.028*j,T+.037),.013*V,.9)}y(S(0,1.78),.32*V,.52+.34*K1(N*5))}function w(U,G){l(c(U,0,-.8*G),c(U,0,.78*G),.12*G,.06*G,{tone:.68}),s(c(U,0,.4*G),G*.42,.068*G),x(c(U,0,G),G*.18,0,Nt,{width:.056,brightness:1}),v(V=>{let N=c(U,0,-.76*G),q=c(U,.64*V*G,-.4*G);l(N,q,.13*G,.06*G,{tone:.75}),i(c(q,-.18*G*V,-.07*G),c(q,.057*V*G,.24*G),.135*G)})}function M(U,G,V){s(U,G,.54*G,V,.34);for(let N=0;N<5;N++){let q=c(U,-.12*K1(V)*(N-2),.12*Wt(V)*(N-2),.41*G);o(f(q,-G*.78,V),f(q,G*(.55+.18*K1(N)),V),.023)}}return{ring:u,sword:h,anchor:w,tablet:M,pin:(U,G)=>{p(U,G),o(c(U,-G*2),c(U,G*2),G*.14,1.08)},star:(U,G,V)=>m(5,N=>d(U,f(U,G,N+V),G*.164,{bend:.08*G,roll:.36,tone:.91})),pedestal:(U,G)=>{let V=[0,G,0];l(V,c(V,0,.19),U,U*.91,{tone:.38,edges:16}),l(c(V,0,.19),c(V,0,.2),U*.91,0,{tone:.27,edges:16}),u(c(V,0,.21),U*.86,t.t)},low:[0,.41,0],up:[0,4.84,0],left:[-2.32,2.5,0],right:[2.32,2.5,0]}}var{sin:i1,cos:M1,PI:f1,max:Ae,exp:Et}=Math,g1=2*f1;function je({sub:t,lerp:e,sides:c,low:f,pulse:m,crystal:v,seal:g,chain:x,crown:y,t:p,w:l,a:i,b:a,c:n,kick:o}){let s=[0,.74+1.94*i-.18*a+.12*o,0],r=.64+.71*i;g(f,1.98,-l,f1/2),y(s,r,a,p),c(d=>{let u=t(s,d*r,0,0),h=e(u,[d*2.56,.39,.2],n);x([d*2.89,.25,-.72],h,.12+.38*a,.093,p,15),v(h,.16,d*.29)}),m(s)}function Pe({sub:t,sides:e,o:c,pulse:f,hoop:m,crystal:v,seal:g,chain:x,t:y,w:p,v:l,b:i,kick:a}){e(n=>{let o=[-3.1*n,.59,-.34],s=[(2.07+i)*n,3.8+.67*i,.45];x(o,s,1.42*(1-i)+.09+.13*a,.173,y,29);for(let r of[o,s])m(r,.31,.069,{start:.4,length:5.25,tilt:.39*n}),v(t(r,0,.24),.146)}),g(c,1.57-.54*i+.17*a,.41*p),v(c,.87-.32*i,.31*l),f(c)}function qe({sub:t,sides:e,o:c,flare:f,pulse:m,crystal:v,ribbon:g,seal:x,w:y,v:p,z:l,b:i,c:a}){e(n=>{let o=[n*(1.93-.54*i+.49*a),2.48,.33*n*p];v(o,.76,n*.29*l),x(o,1.01,y*n,.39*n),g(s=>[n*(2.37*i1(f1*s)+1.42*a),2.51+i1(g1*s)*1.51*(1-.32*i),n*.72*M1(g1*s)+.19*p],.24-.12*a,4.7*n,y+n),f(t(o,0,.84),.55)}),m(c)}function Fe({sub:t,sides:e,u:c,ring:f,anchor:m,low:v,pulse:g,pivot:x,chain:y,bolt:p,t:l,h:i,w:a,v:n,z:o,a:s,b:r,c:d,kick:u}){let h=[.33*n,1.19+2.32*s-.46*r-.88*d+.14*u,.26*o];m(h,1.01),y(v,t(h,0,-.7),.12,.129,l,13);let w=c(i,.21,x)*(1-c(i,.49,.79));e(M=>p(t(h,M*(1.74+.31*i1(l)),2.35),t(h,0,1),.115*w,l+M)),p(h,v,.146*w,l),f(v,.58+1.71*d,a),g(v,2)}function Ve({sub:t,each:e,o:c,u:f,pulse:m,plate:v,hoop:g,crystal:x,ribbon:y,chain:p,t:l,h:i}){e(3,(a,n)=>{let o=(n-1)*1.92,s=f(i,.31+.15*n,.44+.15*n),r=[o,2.52+.21*i1(l+n)-1.81*s,0];p([o,5.05,0],t(r,.31*s,.57),.22,.11,l,14),v(r,.59,.5,.18*s),g(t(r,.49*s,.48),.43,.083,{start:-.12+s,length:f1*1.17,tilt:.54*s}),x(t(r,0,0,.37),.19+.13*s),y(d=>t(r,.49*i1(d*7+l+n)*d,3.54*d*s,.37*M1(d*6+l)),.31*s,3.2,l+n)}),m(c)}function Oe({sub:t,each:e,sides:c,left:f,pulse:m,leaf:v,ribbon:g,chain:x,t:y,w:p,v:l,z:i,b:a,c:n}){let o=[-2.65+5.14*a-4.23*n,2.38+.53*l,.36*i];x(f,o,.44+.38*i,.111,y,19),c(s=>v(o,t(o,.91,.39*s),.146,{bend:.23*s,roll:.26,tone:.81})),e(3,(s,r)=>g(d=>[6.9*d-3.45,1.03+.41*r+(.36+.61*a)*i1(7*d+p+r),r*.42-.66+.34*M1(p+5*d)],.41,2.63,y+r)),m([2.62,2.15,0],1.61)}function Le({hor:t,each:e,sides:c,u:f,ring:m,low:v,pulse:g,rail:x,leaf:y,bloom:p,chain:l,t:i,h:a,w:n,b:o}){l([-2,.55,.13],[2,.55,.13],-.82,.13,i,19),m(v,1.92,n),c(s=>{let r=d=>t(v,.57+.31*i1(f1*d),s*(d*6.28+n),3.22*o*d);x(r,.096*o,.42),e(7,(d,u,h)=>y(r(h),t(r(h),1.01*o,d+n,.47*o),.24*o,{bend:.3*o,roll:d}))}),p([0,.52+3.19*o,0],.24+1.17*f(a,.36,.78),n,11,o),g([0,3.69,0])}function Ie({sub:t,each:e,sides:c,stroke:f,flare:m,pin:v,plate:g,crystal:x,ribbon:y,column:p,chain:l,t:i,w:a,v:n,z:o}){let s=d=>[-2.91+5.82*d,3.29-i1(f1*d)*(1.23+.32*n),.34*i1(5*d+a)];c(d=>{p([d*2.91,.1,0],.24,3.64+.16*n),l([-2.91,3.29,.56*d],[2.91,3.29,.56*d],1.23+.32*n,.143,i,24)}),e(15,(d,u)=>g(s(u/14),.205,.113,.2*i1(u+a),.48,.49));let r=d=>t(s(.5+.5*M1(a-d*1.38)),0,.39);v(r(0),.29),y(r,.211,2.72,i),m(r(0),1.69,1.53),c(d=>{f(41,.044,.88,h=>t(s(h),0,.19,.41*d));let u=t(s(d>0?1:0),0,.67);x(u,.31,.14*n),m(u,1.31,.45+.64*(1+d*o)*.5)})}function Ge({sub:t,lerp:e,sides:c,stroke:f,left:m,pulse:v,hoop:g,leaf:x,ribbon:y,t:p,w:l,b:i,c:a}){let n=r=>[-2.51+5.02*r,2.49-.33*M1(9*g1*r),.32*i1(9*g1*r)];c(r=>y(d=>[5.46*d-2.73,2.47+r*(.29-.18*a)+.09*i1(d*9+p),.09*r],.18,2.71,l)),f(113,.043,1,r=>n(r*i));let o=n(i);x(t(o,.68,1.96),o,.087,{bend:.013,roll:.15,tone:.87});let s=t(o,.68,1.96);g(s,.145,.028),y(r=>t(e(s,m,r),0,.41*i1(r*9+l)*i1(r*f1),.64*i1(r*f1)),.079,3,p),v(o)}function Be({seed:t,hor:e,each:c,stroke:f,pin:m,low:v,pulse:g,rail:x,leaf:y,b:p,c:l}){let i=a=>e(v,1.91-a*.98,a*14+t,1.44*a);x(i,.119,.45,72),f(86,.11,1,a=>i(a*p)),m(i(p),.26),c(13,a=>{let n=e(v,2.21,a);y(n,e(v,2.71-2.24*l,a+.34,1.02+2.26*l),.25,{bend:-.47,roll:a,tone:.89})}),g(i(1))}function Ue({sub:t,polar:e,each:c,sides:f,line:m,tablet:v,pin:g,pulse:x,plate:y,hoop:p,ribbon:l,seal:i,t:a,w:n,v:o,b:s}){f(d=>{let u=[d*.91,1.41,0];v(u,1.06,d*(.56-.34*s));for(let h=0;h<4;h++)y(t(u,0,.32+h*.041,.12),.943,.046,d*(.62-.36*s+.057*h),.65);l(h=>[d*(1.62*h+.19*i1(6*h+n)),1.78+1.74*h*s,.47*i1(h*5+a)],.103*s,3,n)});let r=[0,1.67+1.59*s,0];c(9,(d,u)=>{let h=M=>e(r,s*(1.11+.47*i1(5*M)),M,.4*M1(3*M+a)),w=d+.52*a;g(h(w),.113*s),m(h(w),h(w+g1/9),.026*s)}),p(r,1.88*s,.051,{start:0,length:g1,tilt:.46*o}),i(r,.63*s,-n,.31),x(r)}function De({sub:t,polar:e,each:c,o:f,stroke:m,flare:v,pulse:g,rail:x,plate:y,leaf:p,crystal:l,h:i,w:a,v:n}){let o=Et(-((i-.292)**2)*284)+Et(-((i-.68)**2)*271),s=r=>{let d=r*g1,u=.066+.024*o;return t(f,16*u*i1(d)**3,u*(13*M1(d)-5*M1(2*d)-2*M1(3*d)-M1(4*d)),.16*M1(d*3))};c(12,(r,d)=>{let u=r+.24*n,h=e(f,1.43+.51*o,u,.29*M1(r*3+a));y(h,.398,.181,u+f1/2+.92*o),p(h,e(f,2+.53*o,u+.32),.127,{bend:.16,roll:u}),l(t(h,0,0,.18),.097,u)}),x(s,.101,.84,52),m(55,.13,1,s),l(f,.45+.25*o,.28*n),v(f,2.18,o),g(f)}function We({sub:t,hor:e,lerp:c,each:f,line:m,arc:v,flare:g,gem:x,rail:y,hoop:p,crystal:l,ribbon:i,cycle:a,chain:n,t:o,h:s,v:r,z:d}){let u=[1.36*r,2.43+r*r*.41,.36*d],h=[u[0]+r*1.44,.15,.29*d];n([0,5.46,0],t(u,0,.81),.14,.095,o,13),l(u,.77,.31*r,1.08,9);for(let w of[-1,1])p(t(u,0,w*.53),.53,.084,{start:0,length:g1,tilt:f1/2});f(6,w=>y(M=>e(u,.52+.19*i1(f1*M),w,-.53+1.06*M),.046,.56,10)),f(9,(w,M)=>{let k=e(h,1.21,w);m(u,k,.21,.11),i(C=>c(u,k,C),.21,1.6,o+w,.11,19);let z=a(s*3+M*.618);x(c(u,k,z),.071*i1(f1*z))}),g(u,1.33),g(h,1.59,.48),v(h,1.27,0,g1,{width:.071,brightness:.66,tilt:f1/2})}function Ne({random:t,polar:e,lerp:c,each:f,o:m,line:v,tri:g,u:x,sword:y,pulse:p,pivot:l,hoop:i,crystal:a,h:n,v:o,b:s,c:r}){let d=[0,2.54,-1.45+1.45*s+.91*r];y(d,f1+.31*o,1.14),i(m,2.02,.126),f(14,(u,h)=>{let w=x(n,l,l+.18+.176*t(h)),M=e(m,1.51+1.1*w,u+w*.24,(.3+t(h))*w),k=c(m,M,w);g(k,e(M,.58,u+f1/2+w),e(M,-.58,u+f1/2+w),1.23+.34*t(h)),v(k,M,.021,.64),a(M,.139+w*.061,u+w*3)}),p(m)}function Ee({hor:t,each:e,tube:c,u:f,pedestal:m,low:v,pulse:g,hoop:x,ribbon:y,eye:p,t:l,h:i,w:a,b:n}){m(.92,.12);let o=[0,1.46,0];c(v,o,.18,.61,{tone:.41,edges:14}),x(o,.68,.079,{start:0,length:g1,tilt:f1/2}),e(5,(s,r)=>y(d=>t(o,.49+.26*d*i1(a+d*7),s+l+5*d,2.14*n*d),.19*n,3.51,l+r)),p([0,3.63,0],1.83,f(i,.28,.61),l),g([0,3.63,0])}function He({hor:t,each:e,arc:c,tube:f,u:m,low:v,pulse:g,pivot:x,ribbon:y,t:p,h:l}){let i=m(l,.09,.68),a=t(v,1.89,g1*i,1.16);f(v,a,.08,.159,{tone:.59,edges:9}),e(6,(n,o)=>y(s=>t(a,.33*(1-s),n+s*6-p*2,1.46*s),.142,3,p+o)),c(v,1.91,0,g1*i,{width:.14,brightness:1,tilt:f1/2}),e(21,(n,o,s)=>{let r=m(i,s,s+.08);y(d=>t(v,1.93+.18*i1(6*d+p*3),n+d*.27,d*(.76+.31*i1(4*p+o))*r),.16*r,2,p+o)}),g(t(v,1.9,g1*m(x,.09,.68)))}function Ye({hor:t,each:e,arc:c,gem:f,tube:m,u:v,up:g,pulse:x,hoop:y,leaf:p,w:l,lag:i}){let a=[1.94,2.02,2.16,2.35,3.46,3.98,4.27,4.36],n=[1.43,1.44,1.29,1.16,1.02,.83,.47,.12];for(let s=1;s<a.length;s++)m([0,a[s-1],0],[0,a[s],0],n[s-1],n[s],{tone:.53,edges:26});for(let s of[1,3,5,6])y([0,a[s],0],n[s],.063,{start:0,length:g1,tilt:f1/2});e(12,s=>p(t([0,2.34,0],1.17,s),t([0,3.78,0],.94,s),.146,{bend:.19,roll:s}));let o=[1.13*i1(l)*Et(-Ae(0,i)*5),1.82,0];m(g,o,.062,.088,{tone:.36}),f(o,.32),e(5,(s,r)=>{let d=v(i,.052*r,.59+.052*r);c([0,1.89-1.74*d,0],1.27+2.26*d,0,g1,{width:.09,brightness:i1(f1*d),tilt:f1/2})}),x([1.13,1.92,0])}function $e({sub:t,tube:e,u:c,pedestal:f,pulse:m,plate:v,hoop:g,seal:x,gear:y,h:p,w:l,b:i,c:a,kick:n}){let o=[0,3.71-2.83*i+1.35*a+.16*n,0];f(1.98,.14),g(t(o,0,.94),.96,.171),y(o,.71,l*.4),v(o,1.16,.33),e(t(o,0,-.31),t(o,0,-.54),.9,1.17,{tone:.46,edges:14}),x([0,.389,0],1.74*c(p,.48,.67),.32*l,f1/2),m([0,.38,0],1.97)}function Ze({hor:t,each:e,sides:c,pulse:f,rail:m,leaf:v,crystal:g,bloom:x,t:y,b:p,c:l}){c(i=>{g([i*(.43+.94*p),1.34-.28*p,0],.83,-i*.63*p);let a=n=>[i*i1(n*6)*.46,1.22+2.91*n*p,.23*M1(n*7)];m(a,.086*p,.51),e(7,(n,o,s)=>v(a(s),t(a(s),1.07*p,n,.51*p),.21*p,{bend:.29*p,roll:n}))}),x([0,1.22+p*2.91,0],.16+1.03*l,.37*y),f([0,1.41,0])}var Yo={0:je,1:Pe,2:qe,3:Fe,4:Ve,5:Oe,6:Le,7:Ie,8:Ge,9:Be,11:Ue,12:De,13:We,14:Ne,15:Ee,16:He,17:Ye,18:$e,19:Ze};var{sin:s1,cos:k1,abs:Xe,PI:R}=Math,F1=2*R;function Ke({sub:t,polar:e,o:c,arc:f,leaf:m,seal:v,gear:g,timepiece:x,w:y}){x(c,2.27,-y);for(let p of[-1,1])g(t(c,p*1.04,-.46,-.22),.571,p*y*2,12);m(t(c,0,0,.25),e(c,1.56,6*y,.25),.061,{bend:.12,roll:.15}),f(c,2.44,y,5.74,{width:.073,brightness:.95,tilt:0,taper:.65}),v(t(c,0,0,.31),.48,-y,.28)}function Je({sub:t,each:e,o:c,tube:f,pin:m,cycle:v,pulse:g,plate:x,h:y,b:p}){let l=R*p,i=(a,n=0,o=0)=>t(c,n*k1(l)-a*s1(l),a*k1(l)+n*s1(l),o);for(let a of[-1,1]){let n=i(1.86*a);x(n,1.13,.124,l,.51,.51);for(let s of[-1,1])f(i(-1.85,.89*a,.31*s),i(1.85,.89*a,.31*s),.084,.086,{tone:.51,edges:8});let o=i(a*.17);f(n,i(a*1.32),.73,.67,{tone:1.34,edges:14}),f(i(a*1.32),o,.67,.085,{tone:1.51,edges:14}),f(o,c,.085,.081,{tone:.79,edges:9})}e(85,(a,n,o)=>{let s=1.69-3.38*v(o+y*2.7),r=.23*s*s,d=i(s,.72*r*k1(a),.18+.43*Xe(s)+.07*s1(a));m(d,.041*s1(R*v(o+y*2.7)))}),g(c)}function Qe({sub:t,polar:e,lerp:c,each:f,o:m,gem:v,u:g,pulse:x,plate:y,hoop:p,leaf:l,crystal:i,ribbon:a,t:n,h:o,v:s}){p(m,2.19,.079);let r=2.1*n;l(m,e(m,2.12,r),.14,{bend:.11,roll:.08,tone:.91}),f(12,(d,u,h)=>{let w=g(o,.1+h*.51,.42+h*.43),M=e(m,1.89-1.42*w,d+w*4+s*.28,.51*w*s1(d+n)),k=e(m,.34,d+3*w);y(M,.151,.208,d+w,.57),v(t(M,0,0,.19),.067),a(z=>t(c(M,k,z),.29*s1(R*z)*k1(d),.29*s1(R*z)*s1(d),.36*s1(R*z)),.118*w,2.31,n+d)}),i(m,.43,-n),x(m)}function Re({random:t,sub:e,each:c,o:f,line:m,arc:v,u:g,low:x,pulse:y,crystal:p,timepiece:l,h:i,c:a}){let n=g(i,.06,.33),o=g(i,.61,.81);l(f,1.53,R*(n+o)),c(26,(s,r,d)=>{let u=1.31+t(r)*2.59,h=[(d-.49)*6.21,5.16-(5.16-u)*n-(u-.37)*o,1.37*s1(s*4)];p(h,.12+.17*t(r+61),s+n*2+o*4,1.49),m(h,e(h,0,.39*s1(R*o)),.067),r%4===0&&v([h[0],.14,h[2]],.78*a,0,F1,{width:.041,brightness:1-a,tilt:R/2})}),y(x,2.2)}function tn({polar:t,each:e,line:c,flare:f,tube:m,plate:v,hoop:g,crystal:x,ribbon:y,w:p}){v([0,4.91,0],2.65,.132),e(9,(l,i,a)=>{let n=[(a-.45)*5.11,4.89,.81*s1(3*a)],o=2.2+1.79*a,s=d=>t(n,o,-R*.5+.61*s1((p-d)*(2+i)),.39*k1((p-d)*(2+i))),r=s(0);m(n,r,.019,.019,{tone:.69,edges:6}),c(n,r,.022),g(n,.116,.032),x(r,.29+.067*s1(i*3),.19*s1(p)),f(r,1.07),y(d=>s(.19*d),.094,1.2,i+p)})}function on({polar:t,o:e,flare:c,u:f,sword:m,pulse:v,pivot:g,ribbon:x,t:y,h:p}){let l=i=>-1.64+2.86*(f(i,.061,.49)-f(i,.49,.87));for(let i=5;i>=0;i--){let a=p-.024*i,n=l(a),o=s=>t(e,2.02+.061*i,l(a-.23*s),.081*i-.44*s);i||m(e,n-R/2,1.17),x(o,.32-.038*i,2.54,y+.17*i,.91-.12*i),c(o(0),.57,.96-.11*i)}v(t(e,2.02,l(g)))}function en({sub:t,polar:e,lerp:c,sides:f,o:m,pin:v,pulse:g,leaf:x,ribbon:y,bolt:p,timepiece:l,t:i,w:a,a:n,b:o,c:s}){f(r=>{let d=[r*1.74,2.51,0];l(d,1.31,a*r);let u=t(d,-3.48*o*r,r*.36*s1(R*o),.33);x(u,e(u,1.14,a*2),.093,{bend:0,roll:.21}),v(u,.17),y(h=>t(c(d,u,h),0,r*.47*s1(R*h),.26*s1(6*h)),.15*s1(R*o),2,a)}),p([-1.74,2.51,0],[1.74,2.51,0],.093*n*(1-s),i),g(m)}function nn({random:t,polar:e,each:c,line:f,flare:m,u:v,pin:g,cycle:x,plate:y,leaf:p,gear:l,chain:i,t:a,h:n,w:o}){let s=Math.floor(n*12)+v(x(n*12),.45,.82);l([-.88,2.43,0],1.61,s*F1/24,24),l([1.62,2.43,0],1.06,R/16-s*F1/16,16);let r=[-.88+.24*k1(o*12),4.12+.32*(.5+.5*s1(o*12)),0];y([-.88,5.04,0],1.07,.154),p([-.88,5.07,0],r,.25,{bend:.18,roll:0,tone:.61}),g(r,.14);let d=.5-.5*s1(o*12);m(r,1.31,.94*d),c(9,(u,h)=>f(r,e(r,d*(.37+.39*t(h)),u),.054,d)),i([2.31,4.99,-.17],[2.28,3.21,-.19],.19,.093,a,11)}function sn({polar:t,each:e,arc:c,hoop:f,crystal:m,ribbon:v,seal:g,chain:x,t:y,w:p}){let l=i=>t([0,4.58,0],2.51,-R/2+.92*s1(p*2-i*1.3),.54*k1(p*2-i*1.3));x([0,4.58,0],l(0),.12,.084,y,14),e(10,(i,a,n)=>{let o=l(n);c(o,.92,0,F1,{width:.079,brightness:1-.94*n,tilt:.38*k1(y+n)}),a||(f(o,.88,.082),m(o,.54,p),g(o,.66,-p))}),v(l,.21,4.1,p)}function rn({sub:t,polar:e,hor:c,lerp:f,each:m,line:v,flare:g,gem:x,pedestal:y,pulse:p,leaf:l,ribbon:i,seal:a,t:n,w:o,b:s}){let r=[0,1.37,0];y(1.83,.17),a(r,2.17,o,1.18),l(r,[.32,2.85,.44],.33,{bend:.16,roll:.28});let d=e(r,3.98,.36+1.22*s);i(u=>t(f(d,r,u),.19*s1(R*u),0,.41*s1(R*u)),.239,2.57,n),v(d,r,.116,.93),g(d,.96),m(13,(u,h)=>x(c(r,2.13,u),.077)),p(r)}function an({sub:t,polar:e,sides:c,o:f,line:m,low:v,up:g,pulse:x,plate:y,hoop:p,leaf:l,gear:i,w:a,a:n,b:o,c:s}){c(u=>{let h=[u*(1.22+1.72*s),2.43,-.36];y(h,2.23,1.18,R/2,.27);for(let w of[-1.52,0,1.52])y(t(h,0,w,.27),1.16,.114);for(let w of[-.93,.93])y(t(h,w,0,.33),2.09,.084,R/2)}),i(f,1.52*(1-.82*s),a),p(f,1.78*(1-.82*s),.095);let r=[0,2.41,1.63-.93*n],d=e(r,1.08,R/2+R*o);p(d,.464,.107,{start:0,length:F1,tilt:.24*a}),y(r,1.04,.086,R/2+R*o),l(e(r,-.99,R/2+R*o),e(r,-1.13,R/2+R*o+.41),.13),m(v,g,.23*s),x(f)}function cn({sub:t,hor:e,lerp:c,each:f,sides:m,pulse:v,plate:g,crystal:x,ribbon:y,gear:p,t:l,w:i,b:a,c:n}){let o=[0,1.08,0],s=[-1.34+1.34*k1(a*1.74),1.73+1.34*s1(a*1.74),0];g(o,1.49,.62,0,.33,.79),g(s,1.5,.183,a*1.74,.43,.83),m(d=>g(t(o,d*1.09,0,.81),.61,.12,R/2)),p(t(o,0,0,.86),.47,-i,10);let r=[0,1.19+2.37*n+.49*s1(R*n),0];x(r,.79,i*.27,1.34,9),f(4,(d,u)=>y(h=>e(c(o,r,h),.79*s1(R*h),d+l+5*h),.16*n,4,l+u)),v(t(o,0,.64))}function ln({hor:t,each:e,flare:c,globe:f,low:m,hoop:v,leaf:g,ribbon:x,w:y,v:p}){let l=3.31+.46*p;e(14,(i,a,n)=>{let o=(n-.46)*2;g(m,[2.46*o,1.25+1.27*k1(o*1.58),-1.34+.63*o*o],.42,{bend:o*.31,roll:o,tone:1.3+.14*s1(i)}),g(m,[2.46*o,.41+.23*k1(o*2),1.47-.71*o*o],.36,{bend:o*.21,roll:-o,tone:1.31})}),e(5,(i,a)=>x(n=>t(m,.39+.26*s1(n*9+y),i+y+n*5,(l-.52)*n),.19,3.79,y+a)),f([0,l,0],.84),v([0,l,0],1.09,.035,{start:0,length:F1,tilt:1.18+p*.37}),c([0,l,.77],.84)}function fn({polar:t,each:e,sides:c,floor:f,u:m,low:v,pulse:g,rail:x,crystal:y,column:p,bolt:l,t:i,h:a,b:n,c:o}){let s=[0,1.13,0],r=d=>t(s,2.21,R*d);x(r,.153,.49,36),c(d=>p([2.21*d,.1,0],.192,1.07)),e(12,(d,u,h)=>{let w=r(h);y(w,.166,R*h-R/2),l(w,r(h+1/12),.095*m(n,h,h+.08)*(1-o),u+i)}),l(r(.5),f,.167*m(a,.39,.45)*(1-m(a,.51,.81)),i),g(v,2.22)}function dn({sub:t,hor:e,each:c,sides:f,o:m,line:v,u:g,low:x,up:y,pulse:p,plate:l,crystal:i,ribbon:a,t:n,h:o,b:s}){f(r=>c(5,(d,u,h)=>{let w=g(o,.16+h*.08,.48+h*.17),M=[r*(.35+h*3.47+w*1.54),2.37+.18*s1(u+n),-.41*u];l(M,2.32,.37,R/2,.31);for(let k of[-1,0,1])i(t(M,0,k*1.32,.38),.21,0,1.76)})),c(4,(r,d)=>a(u=>e(x,(.92-.55*u)*s,r+n+u*5,u*4.62),.26*s,3,n+d)),v(x,y,.25*s,.93),p(m)}function pn({random:t,sub:e,hor:c,each:f,sides:m,o:v,arc:g,tube:x,pulse:y,crystal:p,hammer:l,t:i,b:a,c:n}){m(o=>l([o*(2.94-2.46*a+1.51*n),2.38,0],o*R/2,1.12)),p(v,.42*(1-n),i),f(21,(o,s)=>{let r=n*(.48+.52*t(s)),d=c(v,r*3.36,o,1.52*s1(r*R)-1.86*n);x(d,e(d,0,.089*n),.19*n,.19*n,{tone:.82,edges:10}),g(d,.163*n,0,F1,{width:.036,brightness:.87,tilt:R/2})}),y(v,1.97)}function mn({sub:t,hor:e,each:c,flare:f,gem:m,cycle:v,low:g,pulse:x,rail:y,hoop:p,leaf:l,ribbon:i,t:a,h:n,a:o,b:s}){let r=u=>[1.49-2.83*u,4.11-1.02*u+.29*s1(u*R),.51*u];c(15,(u,h,w)=>p(r(w),.12+.82*w,.103,{start:0,length:F1,tilt:R*.321,tone:.61})),y(r,.173,.51),c(5,(u,h)=>{let w=M=>e(r(M),.12+.78*M,6.1*M+u,.39*M*s1(6*M+u));y(w,.049,.65),l(w(.83),t(w(1),.29*k1(u),-.46,.36*s1(u)),.154,{bend:.18,roll:u})});let d=u=>e([-1.26+u*3.1,3.1-u*u*2.83,0],.49,a+u*7);i(d,.237,4.2,a),f(d(1),1.17,s),c(31,(u,h,w)=>{let M=v(w+n*1.33),k=e([-1.32+M*3.1,3.1-M*M*2.8,0],.63,a+M*7),z=s1(R*M)*o;l(k,e(k,.46*z,h+a,.41*z),.158*z,{bend:.13,roll:h}),m(k,.093*z)}),x(g)}function un({sub:t,hor:e,lerp:c,each:f,o:m,u:v,pin:g,plate:x,leaf:y,crystal:p,ribbon:l,t:i,h:a,c:n}){f(12,(s,r,d)=>{let u=v(a,.12+.26*d,.43+.28*d),h=c(e(m,1.29,s),[(d-.49)*5.6,.34+3.63*d,.1],u);x(h,.55,.185,(1-u)*R/2,.44,.49),p(t(h,0,0,.53),.124,s),y(h,t(h,.17,.81*(1-u),.13),.174*(1-u),{bend:.1,roll:s})});let o=s=>[-2.73+5.23*s,.73+3.62*s+.16*s1(s*24*R),.28];g(o(n),.27),l(s=>o(n*s),.18*n,5,i)}var $o={20:Ke,21:Je,22:Qe,23:Re,24:tn,25:on,26:en,27:nn,28:sn,29:rn,30:an,33:cn,34:ln,35:fn,36:dn,37:pn,38:mn,39:un};var{sin:t1,cos:y1,abs:Ht,PI:r1}=Math,z1=2*r1;function gn({sub:t,sword:e,pedestal:c,pulse:f,plate:m,leaf:v,ribbon:g,hammer:x,t:y,b:p,c:l,kick:i}){let a=[-.27,1.51,0];c(1.47,.11),m([0,.81,0],.86,.52,0,.32,.52),m([0,1.22,0],1.61,.154),v([1.51,1.17,0],[2.38,1.31,0],.23);let n=s=>[-1.28+s,4.34-2.42*s,.15*t1(s*r1)],o=p-.74*l-.031*i;x(n(o),.63*(1-p)-.53*l),e([0,1.51+l*1.52,0],r1*.5*(1-l),1.04),g(s=>t(n(o*(1-s*.62)),.51,0,0),.25*(1-l),1.81,y),f(a,1.94)}function vn({sub:t,each:e,gem:c,tube:f,pulse:m,rail:v,leaf:g,ribbon:x,t:y,b:p,c:l}){let i=s=>[-2.84+3.53*s,4.83-4.21*s+.96*t1(s*r1),.43*t1(s*r1)],a=i(p),n=9.42*p+.34*l,o=(s,r)=>t(a,s*y1(n)-r*t1(n),s*t1(n)+r*y1(n));f(o(0,-1.69),o(0,.39),.082,.141,{tone:.49,edges:9});for(let s of[-1,1]){let r=d=>o(s*(.73+.54*t1(d*r1)),(d-.5)*1.74);v(r,.096,.92),e(9,(d,u,h)=>g(a,r(h),.188,{bend:.094*s,roll:.39*s,tone:.72}))}c(t(a,0,0,.23),.21),x(s=>i(p*(1-.64*s)),.39*(1-l),4,y),m(i(1),2.51)}function hn({sub:t,each:e,sides:c,line:f,gem:m,tube:v,u:g,pulse:x,rail:y,leaf:p,crystal:l,ribbon:i,t:a,h:n,c:o}){let s=g(n,.14,.53),r=g(n,.53,.594),d=g(n,.53,.78),u=s-r+.18*t1(51*(n-.53))*g(n,.53,.59)*(1-g(n,.59,.78)),h=[-1.81,2.52,0],w=[-2.31-.82*u,2.52,0];c(C=>{let A=P=>t(h,-(.5+.73*u)*P*P+.31*t1(r1*P),C*(2.14-.31*u)*P,.17*t1(r1*P));y(A,.084,.79),p(A(.03),A(.77),.158,{bend:-.23*C,roll:.21,tone:.76}),p(A(.81),t(A(1),.29,C*.27),.111,{bend:-.1*C}),f(A(1),w,.032,.88),m(A(1),.086)});let M=[-2.31-.82*s+5.69*d,2.52,0],k=t(M,1.24);v(M,k,.043,.036,{tone:.68,edges:8}),p(t(k,-.32),k,.109,{bend:0,roll:0,tone:.87}),e(7,(C,A)=>i(P=>[M[0]-P*(.36+3.46*d),2.52+.46*P*t1(C+6*P-a),.46*P*y1(C+6*P-a)],.061*s*(1-o),3,a+A));let z=C=>t([3.8,2.52,0],.37*y1(C*z1),(.87+.39*o)*t1(C*z1),.91*y1(C*z1));y(z,.077,.68,39),e(9,(C,A,P)=>l(z(P),.113,1.26)),x(k,1.66)}function yn({sub:t,hor:e,lerp:c,each:f,tube:m,ring:v,low:g,pulse:x,rail:y,leaf:p,w:l,b:i,c:a}){v(g,1.91,l);let n=[-.28+1.84*i,3.7-1.68*i,0],o=[1.56,2.02,0],s=t(n,-3.21,2.43);m(s,n,.074,.114,{tone:.52,edges:8}),p(t(n,-.64,.52),n,.251,{bend:.06,roll:.24,tone:.87}),f(14,r=>{let d=e(o,1.49-1.31*i,r+.28,.57*a),u=e(g,1.77,r);y(h=>t(c(u,d,h),.47*y1(r)*t1(r1*h),0,.41*t1(r)*t1(r1*h)),.073,.47),p(c(u,d,.71),d,.143,{bend:.29,roll:r})}),x(o)}function xn({sub:t,polar:e,lerp:c,o:f,line:m,arc:v,pulse:g,ribbon:x,seal:y,gear:p,t:l,w:i,b:a,c:n}){p(f,1.84,i),y(t(f,0,0,.23),1.46,-i);let o=t(f,0,0,.38),s=[-3.52,5.11,.82];m(s,c(s,o,a),.154,1),x(r=>e(o,.14+n*r*3.06,-.61+1.64*r,.88*r),.31*n,2.11,l),v(o,1.71+n,.22,2.65*n,{width:.28,brightness:.96,tilt:.46,taper:.91}),g(o)}function wn({sub:t,hor:e,each:c,sides:f,u:m,sword:v,pulse:g,hoop:x,crystal:y,ribbon:p,t:l,h:i,w:a,c:n,kick:o}){let s=m(i,.18,.51),r=m(i,.49,.67),d=[0,3.28-.72*r+.18*o,0];v(d,r1+(1-s)*r1/2,1.22),f(h=>{let w=[h*.82*n,.389,0];x(w,1.94,.057,{start:r1/2+(h<0?0:r1),length:r1,tilt:r1/2,tone:.79}),c(9,(M,k,z)=>y(e(w,1.91,(z-.5)*r1+(h<0?r1:0)),.091)),p(M=>t(w,h*M*2.9*n,.26*t1(r1*M),.16*t1(M*9)),.164*n,1.67,l)});let u=h=>[2.17*t1(r1*(1-h)/2),3.28-2.17*y1(r1*(1-h)/2)-.72*r,0];p(h=>u(s*(1-h*.6)),.27*(1-r),2,a),g([0,.389,0],2.41)}function Mn({sub:t,sides:e,tube:c,pulse:f,rail:m,leaf:v,ribbon:g,curtain:x,t:y,w:p,b:l,c:i}){e(s=>x(s*(.14+.91*i),.62,3.93,2.61*s,p));let a=s=>[-2.61+5.22*s,2.94-1.01*s,.56*t1(s*r1)],n=a(.5*(l+i));c(t(n,-.82,-1.72),t(n,.23,.78),.083,.095,{tone:.46,edges:9});let o=s=>t(n,1.59*s,.78-1.27*s*s);m(o,.092,.73),v(o(0),o(1),.173,{bend:-.34,roll:.4}),g(s=>a(.5*(l+i)*(1-s)),.38,3,y),f(a(.5))}function zn({sub:t,each:e,tube:c,u:f,low:m,pulse:v,hoop:g,leaf:x,ribbon:y,t:p,h:l,w:i,b:a}){let n=[0,.18+2.67*a,0];c(m,n,.13,.087,{tone:.58,edges:9}),g(n,.59,.099);for(let o of[-1,0,1]){let s=t(n,o*.72,.31);x(n,s,.138,{bend:.26*o}),x(s,t(s,o*.18,1.48-.34*Ht(o)),.162,{bend:-o*.34,roll:.16});let r=f(l,.18+.12*(o+1),.49+.12*(o+1));e(3,(d,u)=>y(h=>[(h-.5)*6.11,.46+(.74+o*.33)*t1(7*h+i+o)+r*(1.56+.71*o)+.11*u,.57*o+.41*y1(h*6+p+u*.4)],.33*r,3.82,p+u*.37))}v(m,2.1)}function bn({sub:t,each:e,pulse:c,pivot:f,rail:m,hoop:v,bolt:g,t:x,h:y,w:p,b:l,c:i}){let a=o=>[5.71*o-2.93,1.61+1.57*o*t1(6.7*o-12*y)+1.08*l,.56*t1(7*o-p)];m(a,.067,.71,59),e(31,(o,s,r)=>v(a(r),.119,.032,{start:o,length:z1,tilt:o+.31*x}));let n=a(1);e(6,(o,s)=>g(n,t(n,.89*y1(o),1.71*t1(o),.51*t1(3*o)),.071*l*(1-i),x+s)),c([2.78,1.61+1.57*t1(6.7-12*f)+1.08,0])}function kn({sub:t,polar:e,sides:c,sword:f,pulse:m,ribbon:v,t:g,b:x,c:y}){c(p=>{let l=[p*(2.23*(1-x)+.34*y),2.18+.61*t1(r1*x),.19*p],i=p*(.17+1.16*x-.81*y),a=t(l,-.79*t1(i),.79*y1(i));f(a,i,.81),v(n=>e(l,1.96,i+r1/2+p*n*1.72,.61*n),.191,3.3*p,g)}),m([0,2.18,0],2.03)}function Tn({sub:t,hor:e,each:c,floor:f,flare:m,low:v,pulse:g,plate:x,crystal:y,ribbon:p,column:l,w:i,b:a}){let n=s=>e(v,.51+2.59*s,s*(z1*1.68+2.71*a),.24);c(29,(s,r,d)=>{let u=n(d),h=.31+.76*(1-d)+.21*t1(s*4+i);x(t(u,0,.46*h),h,.196,r1/2+.24*t1(s*3+i)),y(t(u,0,1.43*h),.086)});let o=s=>t(n(s),0,1.79-1.11*s);p(s=>o(s*a),.176,4,i),m(o(a),1.14,1.33),c(6,(s,r)=>{let d=e(f,2.93,s+.37*a);l(d,.21,.43+1.07*a)}),l(f,.41,1.83*a),g(v)}function Cn({sub:t,polar:e,lerp:c,each:f,o:m,pulse:v,hoop:g,crystal:x,ribbon:y,chain:p,t:l,w:i,v:a,b:n}){x(m,.87,.31*a),f(3,o=>{let s=u=>e(m,2.51-.93*n,u+i*.21,.44*t1(3*o+l)),r=s(o),d=s(o+z1/3);p(r,m,.76*(1-n),.127,l,11),y(u=>t(c(r,d,u),0,.49*t1(r1*u)*(1-n),.37*t1(r1*u)),.197,2,l+o),x(r,.366,o+l),g(r,.57,.046,{start:0,length:z1,tilt:.46*y1(o+i)})}),v(m)}function _n({each:t,sides:e,ring:c,pin:f,pulse:m,crystal:v,ribbon:g,t:x,w:y,v:p,b:l}){e(i=>{t(6,(a,n,o)=>{let s=r=>[i*(2.19+.23*t1(r*r1*2+x+o)-r*r*2.19*l),.12+r*(2.17+2.12*l),o-.42+.29*t1(7*r+x)];g(s,.288+.073*t1(a),4.12,x+a),f(s(.69+.26*t1(x+a)),.076)}),c([2.15*i,.12,0],.84,y)}),v([0,4.29,0],.37*l,.21*p),m([0,4.29,0])}function Sn({sub:t,hor:e,lerp:c,each:f,o:m,line:v,flare:g,gem:x,tri:y,pin:p,cycle:l,hoop:i,column:a,t:n,h:o,w:s}){let r=M=>e(m,2.61,M+s*.54),d=Math.floor(5*o),u=l(o*5);f(5,(M,k)=>{let z=r(M),C=.41*t1(n+M),A=P=>t(z,.81*y1(P),.81*t1(P)*y1(C),.81*t1(P)*t1(C));i(z,.87,.094,{start:0,length:z1,tilt:C}),f(12,(P,W)=>{y(t(z,0,0,-.116),A(P),A(P+z1/12),1.18+.07*t1(W)),W%2===0&&x(A(P),.073)}),a([z[0],.14,z[2]],.098,1.51)});let h=M=>t(r(M*z1/5),0,0,.16),w=c(h(d),h(d+1),u);v(h(d),h(d+1),.084,t1(r1*u)),p(w,.34),g(w,1.98,1.31)}function An({sub:t,hor:e,each:c,o:f,low:m,up:v,pulse:g,hoop:x,crystal:y,column:p,bolt:l,t:i,b:a}){c(12,(n,o)=>{let s=e(m,1.93-a*1.14,n+i*.38);p(s,.104,3.81,n),o%3===0&&l(t(s,0,1.52),f,.074,i+o)});for(let n of[.37,4.19])x([0,n,0],1.94-a*1.14,.085,{start:0,length:z1,tilt:r1/2});l(v,m,.11,i),y(f,.77-.39*a,i),g(f)}function jn({sub:t,hor:e,each:c,floor:f,up:m,rail:v,leaf:g,bloom:x,column:y,t:p,w:l,v:i}){c(5,a=>{let n=e(f,1.83,a),o=3.78+.27*i;y(n,.201,o);let s=r=>e(n,.27+.21*(1-r),a+r*14+p,o*r);v(s,.073,.61,36),c(9,(r,d,u)=>g(s(u),e(s(u),.44,r+l,.28),.117,{bend:.12,roll:r})),g(t(n,0,o),t(m,0,.27*i),.171,{bend:.37,roll:a})}),x(t(m,0,.27*i),1.27,p,8)}function Pn({sub:t,each:e,flare:c,u:f,pin:m,plate:v,ribbon:g,column:x,t:y,h:p}){let l=a=>[(a-.5)*6.13,2.13+t1(a*6)*.56,.81*y1(a*7)];e(15,(a,n)=>{let o=n/14,s=f(p,.73*o-.12,.73*o+.17),r=l(o);v(t(r,0,-.72-(1-s)*1.3),.244,.173*s,.26*(1-s),.54,.48),n%3===0&&x([r[0],.17,r[2]],.14,(r[1]-.94)*s)});let i=f(p,.05,.91);m(l(i),.34),c(l(i),1.61,.91),g(a=>l(i*(1-.41*a)),.26,4,y)}function qn({sub:t,each:e,sides:c,tube:f,pulse:m,plate:v,leaf:g,crystal:x,column:y,b:p,kick:l}){c(i=>y([2.61*i,.16,0],.281,4.41)),e(11,(i,a)=>{let o=[(a-5)*.417,.13+2.53*(1-p)+.22*Ht(l),0];f(o,t(o,0,3.41),.067,.091,{tone:.47,edges:8}),g(t(o,0,.61),o,.185,{bend:.021,roll:.22}),x(t(o,0,3.53),.14)});for(let i=0;i<4;i++)v([0,.86+.79*i+2.53*(1-p)+.22*Ht(l),0],2.42,.09);m([0,.13,0],2.17)}function Fn({sub:t,hor:e,lerp:c,each:f,low:m,plate:v,crystal:g,ribbon:x,t:y,w:p,b:l}){f(14,(i,a,n)=>{let o=c([(n-.5)*5.92,.17+2.64*n,0],e(m,1.84,i+p,4.33*n),l);v(o,.45,.153,y*n*l,.47,.29),g(t(o,0,.21),.132,i)}),f(3,i=>x(a=>e(m,1.87,i+z1*a+p,4.34*a*l),.242*l,3,y+i))}function Vn({hor:t,each:e,floor:c,gem:f,cycle:m,low:v,hoop:g,ribbon:x,column:y,h:p,w:l,v:i}){y(c,.46,4.73),e(3,a=>{let n=o=>t(v,1.57+.27*i,a+o*10+l,4.16*o);x(n,.166,5,l+a),e(10,(o,s,r)=>{let d=m(r+p);f(n(d),.183*t1(r1*d))})});for(let a of[.47,4.59])g([0,a,0],1.54+.27*i,.089,{start:0,length:z1,tilt:r1/2})}var Zo={40:gn,41:vn,42:hn,43:yn,44:xn,45:wn,46:Mn,47:zn,48:bn,49:kn,50:Tn,51:Cn,52:_n,53:Sn,54:An,55:jn,56:Pn,57:qn,58:Fn,59:Vn};var{sin:o1,cos:_1,abs:On,PI:a1,exp:Xo}=Math,wt=2*a1;function Ln({polar:t,each:e,o:c,line:f,arc:m,star:v,pulse:g,hoop:x,crystal:y,ribbon:p,t:l,w:i,b:a,c:n}){e(7,(r,d)=>{let u=t(c,1.51*n,r+.42,.37*n*_1(r*3));x(u,1.81,.139,{start:r,length:.817,tilt:.41*n,tone:.66}),m(u,1.57,r,.811,{width:.054,brightness:1,tilt:.41*n}),y(t(u,1.69,r+.39),.144,r)}),v(c,1.37*(1-.83*n),i*.26);let o=r=>[-2.15+4.31*r,4.63-4.25*r,.37],s=.5*a+.5*n;p(r=>o(r*s),.19,1.56,l),f(o(0),o(s),.098,1),g(c)}function In({sub:t,lerp:e,each:c,sides:f,o:m,stroke:v,gem:g,tube:x,pulse:y,plate:p,leaf:l,a:i,b:a}){let n=r=>[-2.41+4.82*r,2.52+.34*o1(r*18)+.14*o1(r*52),.49],o=n(a);p(m,2.63*i,.719,0,.37),f(r=>{let d=t(m,r*2.52*i,0,.27);x(t(d,0,-.96),t(d,0,.96),.165,.166,{tone:.74,edges:12}),g(t(d,0,.96),.139)}),v(117,.061,1,r=>n(r*a));let s=t(o,.99,1.84,.17);x(o,s,.056,.011,{tone:.74,edges:7}),f(r=>c(14,(d,u,h)=>{let w=e(o,s,.19+h*.79),M=o1(a1*h)*.48;l(w,t(w,.26+r*M,.51-r*M*.47,.11*o1(u)),.092,{bend:.082*r,roll:.46*r})})),y(n(1))}function Gn({sub:t,polar:e,each:c,sides:f,o:m,gem:v,star:g,pulse:x,rail:y,leaf:p,crystal:l,t:i,w:a,b:n}){f(o=>{let s=r=>e(m,1.81,-a1*.5+o*r*2.89*n,.37*o1(a1*r));y(s,.086*n,.61,39),c(13,(r,d,u)=>{let h=s(u),w=s(u+.12);for(let M of[-1,1])p(h,t(w,.39*o*M*n,.14*n,.14*M*n),.157*n,{bend:.17*M*n,roll:.64*M});d%2===0&&v(t(h,0,0,.12),.067*n)})}),g(m,1.08+.27*o1(4*i),a),l(m,.43,i*.41),x(m)}function Bn({polar:t,each:e,o:c,arc:f,flare:m,u:v,star:g,pulse:x,hoop:y,crystal:p,seal:l,t:i,h:a,w:n,b:o}){y(c,1.82,.122),f(c,1.49,n,wt,{width:.049,brightness:.89}),e(7,(s,r,d)=>{let u=v(a,.08+.56*d,.34+.56*d),h=t(c,2.98-1.16*u,s+.46*o1(a1*u),.71*o1(a1*u));l(h,.461,i+r),p(h,.19,.64*i),m(h,.71,Xo(-((a-.34-.56*d)**2)*461))}),g(c,1.39*o,-n),x(c)}function Un({sub:t,polar:e,hor:c,lerp:f,each:m,sides:v,o:g,line:x,u:y,tablet:p,low:l,pulse:i,crystal:a,bolt:n,t:o,h:s,b:r,c:d}){v(u=>{let h=[u*(1.12+r*.61),2.71-.82*d,.17*u];p(h,1.12,u*r*.65);let w=M=>t(e(h,(M-.5)*1.61,.64*u*r),0,0,.53);m(8,(M,k,z)=>{let C=w(z),A=c(l,1.4,M),P=y(s,.35+z*.17,.74+z*.17),W=t(f(C,A,P),.34*o1(P*7),.76*o1(P*a1),0);a(W,.097,M+o),x(W,t(W,.066,.24),.036)})}),n([0,4.34,0],l,.11*r*(1-d),o),i(g)}function Dn({polar:t,each:e,line:c,low:f,up:m,pulse:v,crystal:g,ribbon:x,seal:y,t:p,b:l}){e(21,(i,a,n)=>{let o=a1*.5+(n-.48)*2.71*(1-l),s=r=>t(f,4.86*r,o+.19*o1(r*a1)*(1-l),.79*o1(a1*r)*_1(i));x(s,.157*(1-.91*l),1.6,p+i),a%3===0&&g(s(1),.177*(1-.81*l),o-a1/2)}),c(f,m,.24*l,.79),y(f,1.66,p,a1/2),v(f,2.17)}function Wn({sub:t,polar:e,lerp:c,each:f,sides:m,o:v,line:g,gem:x,pulse:y,plate:p,ribbon:l,seal:i,t:a,w:n,b:o}){f(22,(s,r,d)=>{let u=e([r%2?1.54:-1.54,2.43,0],1.26,s+a,.54*_1(s+a)),h=c(u,e(v,1.91,s+.13*a),o),w=t(h,0,.25,.19);p(h,.151,.083,s),g(h,w,.038),g(w,t(w,r%2?.13:-.13,.061),.041),x(w,.049)}),i(v,.21+1.49*o,a),m(s=>l(r=>e([1.54*s*(1-o),2.43,0],1.31+.46*o,a*s+5.23*r,.56*_1(a+r*6.28)),.128,4,n*s)),y(v)}function Nn({hor:t,each:e,o:c,gem:f,low:m,up:v,hoop:g,leaf:x,crystal:y,eye:p,t:l,w:i,v:a,z:n}){y([0,2.47,0],2.03,0,1.01,8),e(8,(r,d)=>{let u=r+i,h=t(c,1.64,u);x(d%2?v:m,h,.111,{bend:.16,roll:u}),f(h,.091)});let s=.21+.63*(1-Xo(-((n+1)**2)*14));p([0,2.52,1.68],1.29,s,l),g([0,2.52,1.12],1.72,.056,{start:0,length:wt,tilt:.27*a})}function En({sub:t,each:e,line:c,u:f,ring:m,low:v,pulse:g,plate:x,crystal:y,seal:p,gear:l,t:i,h:a,w:n,b:o,c:s}){e(9,(d,u,h)=>{let w=f(a,.03+.45*h,.27+.45*h),M=[(h-.45)*5.92,4.22-3.71*w,.48*_1(d)];y(M,.441,.31*o1(d)),m([M[0],.139,M[2]],.67*w,i),c(M,t(M,0,.76*o1(a1*w)),.066)}),x([0,.31,0],2.96,.14,-.11+.22*o);let r=[0,.68+s*1.65,.91];l(r,.28+1.07*s,n),p(t(r,0,0,.19),.97*s,n),g(v)}function Hn({sub:t,polar:e,each:c,o:f,flare:m,tube:v,globe:g,star:x,hoop:y,crystal:p,ribbon:l,t:i,w:a,v:n}){c(5,(o,s)=>{let r=o+.74*n,d=1.44+s*.221;y(f,d,.047,{start:0,length:wt,tilt:r,tone:.59});let u=w=>t(f,d*_1(w),d*o1(w)*_1(r),d*o1(w)*o1(r)),h=u(a+o);p(h,.19+.04*_1(s),a+o),m(h,.73),l(w=>u(a+o-1.52*w),.113,3,a+o)}),x(f,1.14+.073*n,i),v(e(f,-2.61,1.61+.62*n),e(f,2.61,1.61+.62*n),.049,.057,{tone:.69,edges:9}),g(f,.6)}function Yn({polar:t,each:e,gem:c,globe:f,pulse:m,hoop:v,leaf:g,ribbon:x,t:y,w:p,b:l}){let i=[0,.24+2.33*l,0];f(i,1.06),v(i,1.42,.09),e(29,(a,n,o)=>{let s=a1*o,r=t(i,1.41,s);g(r,t(i,1.62+(n%2?.78:1.26)*l,s),.085,{bend:.15*o1(3*a+p),roll:.33,tone:.81}),n%3===0&&c(r,.089)}),e(4,(a,n)=>x(o=>[(o-.5)*7,.37+.12*o1(9*o+y+n),1.28+.32*n],.111,3,p+n)),m(i)}function $n({corona:t,uni:e,detail:c,steps:f,sub:m,polar:v,each:g,stroke:x,arc:y,flare:p,globe:l,u:i,ribbon:a,t:n,h:o,v:s,wx:r,wz:d}){let u=i(o,.06,.47),h=i(o,.65,.95),w=[.25-2.85*(1-u)+2.53*h,2.57+.064*s,.19];l(w,1.65),t.position.set(-.19,2.51,-.14),t.scale.setScalar(3.21);let M=[-.19,2.51,-.14];g(c?16:9,(k,z)=>{let C=.27*_1(n*.78+z),A=.5+.4*_1(k+a1);x(f,.067+.017*_1(z),A,P=>{let W=o1(a1*P),I=1.69+W*(.086+.34*o1(z*19+n*.67)**2);return m(v(M,I,k+n*.23+P*(.74+C),.14*W),r*.014*W,.034*o1(13*P+z),d*.023*W)},.96)}),y(M,1.81,a1*.61+n*.18,1.93,{width:.11,brightness:.73,tilt:.11,taper:.97}),y(M,1.87,a1*1.54-n*.26,.86,{width:.055,brightness:.9,tilt:-.08,taper:.96}),p(m(M,-1.69,.13),.79,.89),e.spark.value.set(-1.77,2.55,-.03),g(7,(k,z)=>{a(A=>v(M,1.73+.43*o1(a1*A),k+.37*n+A*.72,.46*o1(n+A*7)),.13,4,n+z)})}function Zn({lerp:t,each:e,floor:c,line:f,flare:m,u:v,star:g,low:x,pulse:y,bolt:p,t:l,h:i,b:a,c:n}){e(15,(o,s,r)=>{let d=[(r-.47)*5.76,3.11+2.07*On(r-.47),.17];g(d,.31,.71+l*.36);let u=t(d,[0,3.11,0],a);f(d,u,.04),m(u,.67)}),p([0,3.11,0],c,.178*v(i,.39,.49)*(1-n),l),y(x,2.14)}function Xn({random:t,sub:e,polar:c,hor:f,each:m,sides:v,o:g,line:x,u:y,pulse:p,crystal:l,ribbon:i,t:a,h:n,w:o,b:s,c:r}){v(d=>{let u=c(g,d*2.19*(1-s),o,.21*d);l(u,.73*(1-r),d*o),i(h=>c(g,d*2.19*(1-s*h),o-1.97*(1-h),.31*d),.241*(1-r),3.7,a)}),m(26,(d,u)=>{let h=y(n,.54,.976),w=f(g,h*(1.93+1.24*t(u)),d,(1.27*o1(d*3)-.23)*o1(a1*h)-2.34*h**2);l(w,.301*o1(h*a1),d+h*6),x(w,e(w,0,.39*o1(a1*h),0),.043,o1(a1*h))}),p(g,2.02)}function Kn({polar:t,each:e,o:c,globe:f,anchor:m,ribbon:v,t:g,w:x}){m(c,1.43),f(t(c,2.02,x),.57),e(4,(y,p)=>{v(l=>t(c,2.11-p*.15+.14*o1(l*9+g),x-l*4.21,.41*o1(l*7+p)),.219,5,g+p),v(l=>[(l-.5)*6.47,.35+.27*o1(7*l+g+p),.61*p],.163,3,g+p)})}function Jn({steps:t,each:e,sides:c,stroke:f,rail:m,column:v,quad:g,t:x,w:y,v:p,wx:l}){c(a=>v([2.44*a,.17,0],.144,4.54));let i=(a,n)=>[(a-.5)*4.88,.59+n*3.48+.38*o1(a*a1)*p,2.21*o1(a*a1)*o1(n*a1)*o1(y+.17*l)+.12*o1(a*21+x*3)*o1(n*a1)];e(19,(a,n,o)=>{f(t,.029,.71,s=>i(s,o)),f(23,.029,.81,s=>i(o,s));for(let s=0;s<20;s++)g(i(o,s/20),i(o+1/19,s/20),i(o+1/19,(s+1)/20),i(o,(s+1)/20),1.93)}),c(a=>m(n=>i(n,a>0?1:0),.067,.6))}function Qn({random:t,hor:e,lerp:c,each:f,flare:m,globe:v,u:g,pulse:x,crystal:y,ribbon:p,t:l,h:i,b:a,c:n}){let o=r=>[-2.23+2.7*r,5.1-4.47*r,.37*o1(a1*r)],s=o(a);v(s,.79-.43*a),f(16,(r,d)=>{let u=g(i,.18+.14*t(d),.66),h=e(s,.91+1.87*u,r+l,.57*o1(r*4)+2.26*u-2.37*n);y(h,.41*(1-u*.86),r+l),p(w=>c(h,o(a*(1-.74*w)),w),.181*(1-n),5,l+d)}),m(s,1.23),x([.47,.26,0],2.65)}function Rn({polar:t,lerp:e,each:c,line:f,gem:m,pulse:v,hoop:g,crystal:x,gear:y,t:p,w:l,b:i}){let a=[-1.32+2.61*i,4.22-3.01*i,0];f([-1.9,5.03,0],[2.12,.18,0],.147),y(a,1.38,p*1.85),g(a,1.83,.057),c(12,(n,o)=>{let s=t(a,1.62,n+l);x(s,.137,n);let r=t(a,1.62,n+l+wt/12);f(s,r,.023),m(e(s,r,.5),.059)}),v(a)}var Ko={61:Ln,62:In,63:Gn,64:Bn,65:Un,66:Dn,67:Wn,68:Nn,69:En,70:Hn,71:Yn,72:$n,73:Zn,74:Xn,75:Kn,76:Jn,78:Qn,79:Rn};var{sin:e1,cos:v1,abs:ts,PI:c1}=Math,G1=2*c1;function os({random:t,hor:e,lerp:c,each:f,floor:m,spike:v,pulse:g,leaf:x,crystal:y,ribbon:p,t:l,b:i,c:a,kick:n}){f(14,(o,s)=>{let r=e(m,2.14,o),d=e([0,2.21*i+.16*n,0],2.42-2.27*i,o+.18);x(r,d,.344,{bend:.79*v1(o),roll:-o+.39,tone:1.22+.26*t(s)});let u=c(r,d,.47);v(u,e(u,.39,o,.69),.153)}),y([0,2.27,0],.89-.51*a,l*.21),f(5,(o,s)=>p(r=>e([0,2.18,0],.67+r*1.16,o+r*3+l,r*1.83*a),.17*a,2,l+s)),g([0,2.21,0])}function es({random:t,sub:e,each:c,tube:f,u:m,pulse:v,leaf:g,crystal:x,ribbon:y,t:p,h:l,b:i}){c(18,(a,n,o)=>{let s=(o-.47)*5.83,r=m(l,o*.48,.31+.34*o),d=(2.68+1.03*t(n))*r,u=[s,.13+d,.36*e1(n)],h=[s,.08,u[2]];f(h,u,.314*r,.19*r,{tone:1.19+.44*t(n),edges:6,twist:n}),x(u,.31*r,.26*v1(n),1.81),g(h,e(u,.49*e1(a),-.46*r,.41),.219*r,{bend:.17,roll:a,tone:1.43})}),y(a=>[-2.8+5.66*a,.25+2.61*i+.28*e1(a*7+p),.29],.196*i,4,p),v([.11,2.81,0])}function ns({sub:t,hor:e,each:c,stroke:f,line:m,flare:v,u:g,pulse:x,rail:y,crystal:p,h:l,v:i,kick:a}){let n=g(l,.13,.56),o=n+.23*a,s=(d,u)=>e([0,3.54-2.38*o*(1-u*u),0],2.86*u,d);c(14,d=>{y(h=>s(d,h),.025,.61,17,4);let u=s(d,1);p(u,.186,-.38*v1(d)),m(u,t(u,0,.81,.21),.034)}),c(9,(d,u,h)=>f(65,.043,.92,w=>s(w*G1,(h+.07)*(.97-.053*e1(14*c1*w)**2))));let r=[0,5.09-3.68*n-.53*a,0];p(r,.427,.24*i,.93+.56*e1(c1*n)),v(r,.93),x([0,1.36,0])}function ss({each:t,sides:e,tube:c,pedestal:f,pulse:m,plate:v,leaf:g,gear:x,t:y,b:p,kick:l}){f(2.16,.13),v([0,1.55,0],.17,1.21,.04,.62,.57),e(i=>{let a=i*(2.49-1.91*p+.12*l);v([a,1.43,0],1.27,.291,c1/2),x([a+i*.46,1.59,-.34],.71,y*i,12),c([a,1.46,0],[3.1*i,1.46,0],.16,.19,{tone:.59,edges:9}),t(7,(n,o,s)=>g([a,.46+2.13*s,0],[a-.43*i,.53+2.13*s,0],.131,{bend:.031,roll:.18}))}),m([0,1.39,0])}function rs({sub:t,polar:e,lerp:c,each:f,o:m,line:v,flare:g,tri:x,cycle:y,pulse:p,hoop:l,crystal:i,t:a,h:n,v:o,z:s,b:r}){let d=[2.21*s,2.11+o,.38];f(5,(u,h)=>{let w=e(m,2.13,u+a,.53*v1(2*u+a));l(w,.624,.086,{start:0,length:G1,tilt:.46*e1(a+u)}),f(10,(k,z)=>{let C=A=>t(w,.57*v1(A),.57*e1(A)*v1(.46*e1(a+u)),.57*e1(A)*e1(.46*e1(a+u)));x(t(w,0,0,.21),C(k),C(k+G1/10),1.23+.21*e1(z))}),v(w,d,.071*r,.91);let M=c(w,d,y(h*.13+n*3));g(M,.72*r,e1(y(h*.13+n*3)*c1))}),i(d,.41,.38*o),g(d,1.57*r),p(d)}function as({random:t,sub:e,hor:c,each:f,stroke:m,line:v,u:g,pulse:x,pivot:y,crystal:p,ribbon:l,t:i,h:a}){let n=s=>[-3.14+6.28*s,.14,.27*e1(53*s)+.17*v1(29*s)],o=g(a,.05,.79);m(117,.162,.98,s=>n(s*o)),f(24,(s,r,d)=>{let u=n(d),h=g(o,d-.08,d+.03)*(1-g(o,d+.13,d+.55)),w=c(u,.49,s,.32);v(u,w,.073*h),l(M=>c(u,.34*M*e1(M*7+i),s+M*7+2*i,M*h*(2.11+1.92*t(r))),.221*h,4,i+r),p(e(w,0,.54*h),.28*h,s)}),x(n(g(y,.05,.79)),2.41)}function cs({hor:t,lerp:e,each:c,spike:f,low:m,pulse:v,leaf:g,bloom:x,t:y,b:p,c:l}){c(16,(i,a)=>{let n=t(m,1.58,i),o=t([0,3.64*p,0],.29+l*1.91,i+.31*y);g(n,o,.244,{bend:.44*v1(i),roll:i}),f(e(n,o,.57),t(e(n,o,.69),.32,i),.146)}),x([0,3.11*p,0],.14+1.72*l,y,12,.31+.69*l),v([0,3.16,0])}function is({sub:t,hor:e,lerp:c,each:f,o:m,tube:v,pulse:g,crystal:x,ribbon:y,seal:p,t:l,w:i,b:a,kick:n}){let o=1.89-1.19*a+.09*n,s=r=>t(m,r&1?o:-o,r&2?o:-o,r&4?o:-o);for(let r=0;r<8;r++){x(s(r),.247,l*.27+r);for(let d of[1,2,4])if(!(r&d)){let u=s(r),h=s(r^d);v(u,h,.076,.076,{tone:.48,edges:7}),y(w=>t(c(u,h,w),.23*e1(c1*w)*e1(l+r),.29*e1(c1*w)*v1(l+d),.24*e1(w*7)),.128,3,l+d)}}x(m,.67,-l),f(3,(r,d)=>y(u=>e(m,.51+.16*e1(9*u+l),r+u*6+l,(u-.5)*1.24),.108*a,4,l+d)),p(m,.61,-i,.21),g(m)}function ls({sub:t,hor:e,each:c,sides:f,arc:m,pin:v,cycle:g,low:x,pulse:y,ribbon:p,t:l,h:i,w:a}){f(n=>{let o=s=>[3*n*(1-s)**3,.28+4.41*s*s,.52*e1(s*7+a)];c(5,(s,r,d)=>{let u=g(i*1.75+d),h=o(u);m(h,.54+u*.58,0,G1,{width:.11,brightness:e1(c1*u),tilt:c1*.5*u}),v(t(h,.57*v1(7*u+l),0,.57*e1(7*u+l)),.136*e1(c1*u))}),c(4,(s,r)=>p(d=>e(o(d),.47+.21*d,s+d*13+l),.19,3,l+r))}),y(x)}function fs({steps:t,hor:e,each:c,floor:f,stroke:m,gem:v,ring:g,anchor:x,low:y,pulse:p,ribbon:l,t:i,w:a,b:n,c:o}){let s=[0,4.91-3.89*n,.37+.37*n];x(s,1.07),c(5,(r,d)=>{let u=h=>e(f,.37+2.11*h,r+h*7+i*1.41,.2+3.89*h*h*(1-.63*o));l(u,.29,5,i+d),m(t,.048,.87,u),c(7,(h,w,M)=>v(u(M),.069))}),g(y,2.52,a),p([0,1.02,0],2.11)}function ds({each:t,sides:e,pedestal:c,pulse:f,plate:m,leaf:v,column:g,crown:x,t:y,a:p,b:l}){c(1.71,.15),m([0,1.23,0],1.24,.31,0,.41,.79),t(9,(i,a,n)=>{let o=(a-4)*.31,s=l*(3.25-1.13*ts(o));g([o,1.32,-.71],.167,s)}),e(i=>{m([i*1.13,.91,0],.76,.18,c1/2),v([i*1.18,1.34,.66],[i*1.68,2.69,.67],.27,{bend:.41*i})}),x([0,3.64+.26*e1(y),.27],1.01*p,l,y),f([0,3.87,0])}function ps({sides:t,u:e,low:c,pulse:f,column:m,bolt:v,curtain:g,t:x,h:y,c:p}){t(l=>{m([2.31*l,.08,0],.133,4.48),g(l*2.31,2.37,1.94,-1.47*l,x);let i=e(y,.31+.09*l,.54+.069*l)*(1-e(y,.71,.88));v([2.31*l,4.53,0],[l*p,.29,0],.138*i,x+l),v([2.31*l,4.53,0],[.97*l,5.67,0],.079*i,x)}),f(c,2.32)}function ms({random:t,sub:e,hor:c,each:f,o:m,line:v,sword:g,pulse:x,crystal:y,ribbon:p,t:l,b:i,c:a}){g(m,0,1.31),f(5,(n,o)=>{let s=r=>c(m,(.2+3.16*r)*(1-.96*i),n+7*r+l*1.59,(r-.5)*1.86);p(s,.27*(1-.76*i),4,l+o),f(18,(r,d,u)=>{let h=s(u),w=(.041+.089*t(o*18+d))*(1-.76*i);y(e(h,0,.21*e1(l+d)*(1-i)),w,n)})}),v(e(m,0,-1.2,.11),e(m,0,2.31,.11),.116*a),x(m)}function us({sub:t,hor:e,each:c,pulse:f,hoop:m,leaf:v,crystal:g,eye:x,t:y,b:p}){x([0,2,0],1.87,p,y),c(11,l=>{let i=e([0,4.41,0],1.68,l+y*.48);v(i,t(i,0,-1.23,.18),.271,{bend:.27*v1(l),roll:l,tone:1.38}),g(i,.24,l)}),m([0,4.52,0],1.67,.11,{start:0,length:G1,tilt:c1/2}),f([0,2.13,0])}function gs({sub:t,polar:e,each:c,o:f,u:m,cycle:v,pulse:g,leaf:x,bloom:y,seal:p,t:l,h:i,w:a,b:n}){c(3,(o,s)=>y(f,(2.21-s*.52)*(.21+.79*m(i,.06+s*.093,.48+s*.13)),a*(s%2?-1:1)+s*.55,9+s,.19+.81*n)),c(21,(o,s,r)=>{let d=v(i+r),u=e(f,3.29*(1-d),o+l*1.51,.94*v1(o+a));x(u,t(u,.33*v1(l+s),.51,.26),.146*e1(c1*d),{bend:.19,roll:o+l})}),p(t(f,0,0,1.07),.64*n,-l),g(f)}function vs({sub:t,hor:e,each:c,line:f,arc:m,gem:v,tube:g,u:x,low:y,pulse:p,hoop:l,t:i,h:a}){c(8,(n,o,s)=>{let r=[.27*e1(o+i),.24+s*5.1*x(a,.21*s,.46+.32*s),.23*v1(i-o)],d=i*(o%2?-1:1),u=1.22-s*.53;g(r,t(r,0,.41),u,u-.076,{tone:.44,edges:9,twist:d}),g(t(r,0,.41),t(r,0,.43),u-.076,0,{tone:.29,edges:9,twist:d}),l(r,u,.064,{start:d,length:5.71,tilt:c1/2}),c(9,h=>{let w=e(r,u-.01,h+d,.23);v(w,.071),f(t(w,0,.17),t(w,0,-.17),.043,.89)}),m(t(r,0,.49),u*.91,d,5.91,{width:.083,brightness:.9,tilt:c1/2})}),p(y)}function hs({feather:t,sub:e,polar:c,lerp:f,each:m,sides:v,o:g,stroke:x,u:y,pin:p,pulse:l,rail:i,hoop:a,leaf:n,crystal:o,ribbon:s,t:r,h:d,w:u,b:h}){v(w=>{let M=z=>c(e(g,w*1.16),1.16,(w>0?c1:0)+w*G1*z),k=z=>e(g,w*(1.17*z+.91*z*z),.23*e1(z*c1)+1.55*z,.33*e1(3*z));a(e(g,w*1.16),1.16,.093,{start:u,length:G1*(1-h)}),m(14,(z,C,A)=>{let P=y(d,.11+.22*A,.43+.23*A),W=f(M(A),k(A),P),I=.13*e1(4*A+r*3)+.19*e1(6*A+r*1.6),U=e(g,w*(1.31+2.49*A+.31*e1(c1*A)),-1.63+4.38*A+I,-.84*e1(c1*A));t(W,f(M(A+.086),U,P),(.168+.061*e1(c1*A))*P,.29+.39*A,w,r+C*.79)}),i(z=>k(z*h),.087*h,.59,19),x(21,.067*h,1,z=>e(k(z*h),0,0,.074)),m(7,(z,C,A)=>{let P=k(A*h);o(e(P,0,0,.13),.128*h,w*.53),n(P,e(P,w*.57*h,-.41*h,.33*h),.156*h,{bend:.106,roll:w*.17})}),s(z=>e(k(h*(1-z)),w*(.18+z*.42),.41*e1(c1*z),-.19),.089*h,3,u)}),a(g,.54,.051),o(e(g,0,0,.19),.37,r*.31),p(g,.29),l(g)}function ys({random:t,hor:e,each:c,sides:f,globe:m,pedestal:v,pulse:g,ribbon:x,crown:y,hammer:p,t:l,b:i,c:a}){let n=i-.77*a;f(o=>p([o*(2.86-1.91*n),1.36,0],o*c1*.5,.92)),m([0,1.34,0],.58-.18*i+.31*a),v(1.18,.21),y([0,2.17,0],1.24*i,a,l),c(11,(o,s)=>x(r=>e([0,1.51,0],.43+.64*e1(c1*r),o+r*4+l*2,r*(2.21+.86*t(s))*i),.218*i,4,l+s)),g([0,1.31,0],2.34)}function xs({sub:t,hor:e,each:c,o:f,floor:m,stroke:v,line:g,u:x,low:y,up:p,pulse:l,rail:i,crystal:a,ribbon:n,column:o,seal:s,t:r,h:d,w:u,b:h,c:w}){c(10,(M,k)=>{let z=e(m,2.42,M),C=2.66*x(d,.014*k,.31+.014*k);o(z,.14,C);let A=P=>e(t(z,0,C,0),-2.42*(1-v1(P*c1*.5)),M,(5.19-C)*e1(P*c1*.5));i(P=>A(P*h),.092*h,.66,26),v(26,.043,.91,P=>t(A(P*h),0,.094,0)),a(A(h),.17*h,M)}),s(f,1.67*h,u),a([0,5.12,0],.41*h,u),c(6,M=>n(k=>e(y,1.52-1.37*k,M+k*4+r,4.56*k),.188*w,2,u+M)),g(y,p,.21*w,.93),l([0,5.19,0])}function ws({sub:t,hor:e,lerp:c,each:f,sides:m,o:v,line:g,sword:x,low:y,up:p,pulse:l,ribbon:i,column:a,seal:n,crown:o,curtain:s,t:r,a:d,b:u,c:h}){x([0,2.14+.52*d,0],c1*(1-u),1.26),m(w=>{s(2.44*w,.89,3.16,-1.31*w,r),a([2.47*w,.11,0],.164,4.39),i(M=>t(c([2.44*w,3.84,0],v,M),0,.42*e1(M*c1),.62*e1(M*7)),.26*u,3,w+r)}),o([0,4.36-.61*u,0],1.03,.22+u*.65,r),g(y,p,.39*h,.66),n(y,1.89*u,r,c1*.5),f(8,(w,M)=>i(k=>e(y,(1.81-1.36*k)*h,w+k*4+r,4.21*k*h),.16*h,4,r+M)),l(v,2.64)}var Jo={80:os,81:es,82:ns,83:ss,84:rs,85:as,86:cs,87:is,88:ls,89:fs,90:ds,91:ps,92:ms,93:us,94:gs,95:vs,96:hs,97:ys,98:xs,99:ws};var Qo={...Yo,...$o,...Zo,...Ko,...Jo};var{sin:rt,cos:Yt,PI:Ms,min:Ro,max:zs}=Math,Mt=2*Ms,te=t=>t-Math.floor(t),B1=(t,e,c)=>A1.smoothstep(t,e,c),$t=(t,e=0,c=0,f=0)=>[t[0]+e,t[1]+c,t[2]+f],bs=(t,e,c,f=0)=>$t(t,e*Yt(c),e*rt(c),f),ks=(t,e,c,f=0)=>$t(t,e*Yt(c),f,e*rt(c)),Ts=(t,e,c)=>[t[0]+(e[0]-t[0])*c,t[1]+(e[1]-t[1])*c,t[2]+(e[2]-t[2])*c],Cs=(t,e)=>{for(let c=0;c<t;c++)e(c*Mt/t,c,c/t)},_s=t=>{t(-1),t(1)},Ss=[0,2.52,0],As=[0,.065,0];function zt(t,e){let c=e.reliquaryMode?fo(t,e):e.variant===32?Mo(t,e):null,f=e.variant??0,m=Lo(t,e),{uni:v,detail:g,steps:x,globe:y,corona:p}=m,l=w=>{let M=rt(w*118.31+(e.seed??e.id)%104729*.07887)*43758.5453;return M-Math.floor(M)},i=l(0)*Mt,a=e.seed!=null&&e.seed!==e.id,n=a?(l(51)-.5)*.51:0;t.rotation.y=a?(l(91)-.5)*.74:0,v.grain.value=i;let o={uni:v,corona:p,detail:g,steps:x,random:l,seed:i,k:f,sub:$t,polar:bs,hor:ks,lerp:Ts,each:Cs,sides:_s,o:Ss,floor:As,globe:y,u:B1,cycle:te},s=ko(o,m,e.loop);Object.assign(o,s),Object.assign(o,Ho(o));let r=U1(f),d=R1[f];function u(w,M=1.5){let{h:k,flare:z}=o;if(d)Vo(o,w,(k-r)*e.duration,M,d[1]);else{v.spark.value.set(...w);let C=Math.exp(-((k-r)**2)*119);z(w,M*(1+C*.54),C*1.12)}}let h=Qo[f];return o.pulse=u,o.pivot=r,(w,M=0,k=0)=>{let z=e.loop?te(w/e.duration):Ro(1,zs(0,w/e.duration)),C=e.loop?Mt*z:w,A=e.loop?1:B1(z,0,.127)*(1-B1(z,.825,1));v.life.value=A,v.now.value=C,v.phase.value=z,v.force.value.set(M,k),v.spark.value.set(0,2.47,0),v.strength.value=0,v.age.value=-1,s.begin();let P=Mt*z,W=B1(z,r*.42,r),I=B1(z,r,Ro(.94,r+.283));o.t=C,o.h=z,o.w=P,o.v=rt(P),o.z=Yt(P),o.wx=M,o.wz=k,o.a=B1(z,.025,r*.58),o.b=W+n*W*(1-W),o.c=I-n*I*(1-I),o.d=B1(z,.73,.96),o.lag=z-r,o.kick=z<r?0:rt((z-r)*36)*Math.exp(-12*(z-r)),c?c(C,M,k,o):h?.(o),s.finish()}}function oe(t,e,c,f){let m=e[c],v=e[c+1],g=e[c+2],x=m*t[2]+v*t[6]+g*t[10]+t[14];f[c]=m*t[0]+v*t[4]+g*t[8]+t[12],f[c+1]=m*t[1]+v*t[5]+g*t[9]+t[13]-.26*x,f[c+2]=x}function js(t,e,c){let{drawRange:f,index:m,attributes:v}=t,g=m?.array,x=v.shading?.array,y=Math.min(f.count,m?.count??v.position.count);for(let p=0;p<y;p+=3){let l=g?g[p]*3:p*3,i=g?g[p+1]*3:l+3,a=g?g[p+2]*3:l+6,n=e[i]-e[l],o=e[i+1]-e[l+1],s=e[i+2]-e[l+2],r=e[a]-e[l],d=e[a+1]-e[l+1],u=e[a+2]-e[l+2],h=n*d-o*r;if(Math.abs(h)<4e-5)continue;let w=o*u-s*d,M=s*r-n*u,k=x?.[p*2]??.69,z=Math.abs((-.43*w+.71*M+.46*h)/Math.hypot(w,M,h))+.21*Math.abs(k);c.push({points:e,a:l,b:i,c:a,depth:e[l+2]+e[i+2]+e[a+2],value:z})}}function Ps(t,e,c,f,[m,v,g]){let x=e.attributes.amount.array,y=e.index.array;for(let p=0;p<e.drawRange.count/6;p++){let l=p*6,i=l+6;if(y[l]===y[l+1])continue;let a=Math.abs(x[p*8+1]),n=x[p*8+3];if(n<0){let o=(c[l]+c[i])/2,s=(c[l+1]+c[i+1])/2;if(a<.001)continue;let r=t.createRadialGradient(o,s,0,o,s,a);r.addColorStop(0,g),r.addColorStop(.24,v+"65"),r.addColorStop(1,m+"00"),t.fillStyle=r,t.globalAlpha=f*Math.min(.71,-n),t.fillRect(o-a,s-a,2*a,2*a)}else t.globalAlpha=f*Math.min(.83,n*.67),t.lineWidth=Math.max(.009,a*.59),t.strokeStyle=n>.9?g:v,t.beginPath(),t.moveTo(c[l],c[l+1]),t.lineTo(c[i],c[i+1]),t.stroke()}}function ee(){let t,e,c,f=[],m=[],v=new WeakMap;function g(){e&&At(e),t=e=c=void 0,f.length=m.length=0}function x(p){if(!p.isMesh||!p.visible||p.isInstancedMesh)return;let l=p.geometry;if(l.isInstancedBufferGeometry||l.type==="PlaneGeometry")return;let{position:i,amount:a}=l.attributes,n=i.array,o=p.matrixWorld.elements,s=v.get(p);if((!s||s.length<n.length)&&(s=new Float64Array(n.length),v.set(p,s)),a){for(let d=0;d<l.drawRange.count;d+=6)oe(o,n,d,s);m.push({geometry:l,points:s});return}let r=l.index?n.length:Math.min(n.length,l.drawRange.count*3);for(let d=0;d<r;d+=3)oe(o,n,d,s);js(l,s,f)}function y(p,l,i,a,n){let o=[l.id,l.variant,l.reliquaryMode,l.seed,l.style,l.duration,l.loop,l.quality,l.density,l.turbulence,...l.colors].join("|");if(o!==t){let h=new dt,w;try{w=zt(h,{...l,lod:3})}catch(M){throw At(h),M}g(),e=h,c=w,t=o}c(i,a,n),e.updateMatrixWorld();let s=p.globalAlpha,[r,d,u]=l.colors;f.length=m.length=0,e.traverse(x),p.globalCompositeOperation="source-over",f.sort((h,w)=>h.depth-w.depth);for(let{points:h,a:w,b:M,c:k,value:z}of f)p.beginPath(),p.moveTo(h[w],h[w+1]),p.lineTo(h[M],h[M+1]),p.lineTo(h[k],h[k+1]),p.closePath(),p.fillStyle=z>.969?u:z>.54?d:r,p.fill();p.globalCompositeOperation="lighter";for(let{geometry:h,points:w}of m)Ps(p,h,w,s,l.colors)}return y.dispose=g,y}var qs=["#ff467c","#ff9040","#ffe568","#38ffcc","#34b5ff","#b561ff"];function ne(t,e,c,f=0,m=0){let{sin:v,cos:g,PI:x,min:y,max:p}=Math,l=2*x,i=c*5.2/(e.duration||5.2);if(i<=0||i>=5.2)return;let[a,n,o]=e.colors,s=e.style==="cinematic",r=e.style==="toon",d=(e.lod??0)<2,u=T=>p(0,y(1,T)),h=(T,j)=>{let Y=u((i-T)/(j-T));return Y*Y*(3-2*Y)},w=(T,j)=>Math.exp(-((i-T)**2)/(j*j)),M=t.globalAlpha*h(.01,.4)*(1-h(4.38,5.19)),k=h(.02,.84),z=h(4.21,5.13),C=h(.81,1.72),A=h(1.16,1.42),P=1.16+1.24*k+.109*v(i*2.24)+.19*A-.66*z,W=.13+.87*k-.76*z+.072*w(1.37,.19),I=w(1.26,.15)+.37*w(1.72,.1)+.67*w(3.9,.18),U=h(3.88,4.98),G=T=>{let j=v(T*13.47+(e.seed??2733)*.1)*35714.379;return j-Math.floor(j)};t.save();function V(T,j=1){t.fillStyle=T,t.globalAlpha=M*u(j),t.fill()}function N(T,j=1,Y=.02){t.strokeStyle=T,t.globalAlpha=M*u(j),t.lineWidth=Y,t.stroke()}function q(T,j,Y,Z,{angle:X=0,color:K,alpha:Q,width:n1=.02}){t.beginPath(),t.ellipse(T,j,Y,Z,X,0,l),N(K,Q,n1)}function B(T){t.beginPath();for(let j of T)t.lineTo(...j)}function $(T,j,Y,Z,X){if(Y<=.002||X<=0)return;let K=t.createRadialGradient(T,j,0,T,j,Y);K.addColorStop(0,"#ffffff"),K.addColorStop(.14,Z),K.addColorStop(1,Z+"00"),t.beginPath(),t.arc(T,j,Y,0,l),V(K,X)}function _(T,j,Y,Z,X){let K=t.createLinearGradient(T,j,Y,Z);for(let Q=0;Q<X.length;Q++)K.addColorStop(Q/(X.length-1),X[Q]);return K}let F=_(-1,0,1,.05,["#855028","#f7a940","#ffefae","#ae6332","#ffe492","#b55e2c"]);t.globalCompositeOperation="lighter",$(0,P,2.52,n,.26+.21*I),q(0,P,2.1,2.1,{angle:0,color:n,alpha:.37*C,width:.018}),U>0&&q(0,P,.71+U*3.67,.71+U*3.67,{angle:0,color:"#9cebff",alpha:U*(1-U)*2,width:.032});for(let T of[.48,.54])q(0,.15,3.1*T,.5*T,{angle:0,color:o,alpha:.67});let b=h(.24,1.21)*(1-h(3.52,4.07)),S=(P-1.42)*h(.38,1.26);if(b>.001){let T=_(-.31,0,.31,0,[n+"00",n,"#f1ffff",n,n+"00"]);B([[-.31,.1],[.31,.1],[.18,S],[-.18,S]]),V(T,.44*b),B([[0,.12],[0,S]]),N("#fff7d9",b,.048),$(0,.13,.61,n,.82*b)}for(let T=0;T<6;T++){let j=T<3?-1:1,Y=Math.abs(T-2.5)-.5,Z=h(1.86+.084*(Y+.5),2.52+.084*(Y+.5)),X=u((i-3.23-.061*(Y+.5))/.58)**2;if(Z<.01||X>.99)continue;let K=(.91-.525*Y)*Z+.72*(1-Z)+.034*v(i*3+Y*2),Q=g(K),n1=v(K),p1=(C1,j1)=>{let ct=.78+(2.98+.27*Y)*C1*Z+6.6*X,Kt=.17*Y-.14-.51*v(x*C1)*Z+(.19+.078*v(x*C1))*(1-C1**2.25)*y(1,C1*9)*j1;return[j*(ct*Q-Kt*n1),P+.22+ct*n1+Kt*Q]},d1=Z*(1-X),w1=C1=>Array.from({length:d?33:15},(j1,ct)=>p1(ct/(d?32:14),C1)),h1=qs[T],J1=w1(0),Q1=w1(1);B(J1),N(h1,d1*.13,.68),B(Q1.concat(w1(-1).reverse())),V(h1,d1*.72),N(h1,d1,.039),B(Q1.concat(w1(.32).reverse())),V("#feffff",d1*.47),B(J1),N("#e7ffff",d1,.026),B(w1(-1.28)),N(h1,d1*.51,.015),d&&(B(Array.from({length:34},(C1,j1)=>p1(.12+j1*.017,.31*v(j1*.86)))),N("#ffefbb",d1*.84,.016)),$(...p1(.98,0),.21,h1,.7*d1)}t.globalCompositeOperation="source-over",t.save(),t.translate(0,P),t.scale(W,W),t.rotate(.095*v(i*1.89));let O=i*.72+k*1.41+h(3.4,4.91)*1.82,E=(T,j,Y)=>[j*g(T),Y-.09*j*v(T)];for(let T=0;T<10;T++){let j=O+T*l/10,Y=j+l/10;if(v((j+Y)*.5)<0)continue;let Z=E(j,.88,.18),X=E(Y,.88,.18),K=E((j+Y)*.5,.64,.82),Q=E(j,.39,1.22),n1=E(Y,.39,1.22),p1=.5+.5*g(j*2.4+O),d1=(w1,h1)=>{B(w1),t.closePath(),V(h1,.98),N("#bcdaff",.51,.012)};d1([Z,X,[0,-1.62]],_(Z[0],Z[1],0,-1.62,[a,p1>.47?n:"#4c6ec7",p1>.71?"#eafbff":"#8bbfff",a])),d1([Z,X,K],p1>.55?n:a),d1([Z,K,Q,E(j-.1*x,.64,.82)],_(Q[0],Q[1],Z[0],Z[1],[n,a])),d1([Q,K,n1],p1>.51?"#5ea1e9":n),d1([Q,n1,[0,1.72]],_(0,.97,0,1.72,[a,n,"#cafaff"]))}t.translate(0,.67*(1-C));let H=(T,j,Y)=>[j*g(T),Y-j*.13*v(T)];for(let T=0;T<10;T++){let j=O-i*.37+T*l/10;if(v(j)<0)continue;let Y=H(j,T%2?1:1.13,T%2?.67:.99);B([H(j-.17,.97,.22),Y,H(j+.17,.97,.22)]),V(F),B([H(j,.98,.18),Y]),N("#ffe7a4",.92,.025),$(...Y,.115,"#53d4ff",.96),T%2===0&&(B([H(j-.15,.97,.16),H(j,.55,-.65),H(j+.15,.97,.16)]),V(F))}let D=T=>Array.from({length:33},(j,Y)=>H(x*Y/32,.97,T));B(D(.32).concat(D(.115).reverse())),V(F),N("#ffe098",.96,.024);for(let T=0;T<22;T++){let j=T*x/22;B([H(j,.97,.14),H(j+.061,.97,.28)]),N("#662c19",.77,.018)}t.restore(),t.globalCompositeOperation="lighter";for(let T of[-1,1])q(0,P,1.62*W,.52*W,{angle:T*(.83+.24*v(i)),color:o,alpha:.68,width:.017});$(0,P-1.42,.84,o,A*(1-z)*.73+I),$(0,P+1.28,.6,"#74eeff",.52*k);let L=Math.max(16,Math.round((s&&d?340:124)*(e.density??1)));for(let T=0;T<L;T++){let j=(G(T)+i*.29)%1,Y=G(T+101)*l+i*.74,Z=.47+2.42*G(T+5),X=4.67*j;T%3===0&&(j=u((i-(T%2===0?1.26:3.9))/1.31),Z=.58+3.16*j,X=P+Z*v(Y)+1.36*j-3.91*j*j);let K=Z*g(Y)+.131*(f+.2*m)*j*j,Q=(.009+.019*G(T+8))*v(j*x);Q<.001||X<0||(t.beginPath(),t.ellipse(K,X,Q,Q*(r?1:1.76),Y,0,l),V(T%2?o:"#a9ecff",.72))}t.restore()}function se(t,e,c,f,m,v){if(e.markStyle==="vault-prism")return ne(t,e,c,f,m);let g=v.state.get("vault");g||v.state.set("vault",g=ee()),g(t,e,c,f,m)}var{sin:x1,cos:S1,PI:Zt,max:Fs,min:Xt,exp:re}=Math,bt=2*Zt,ce=new Set([3,5,9,16,18,23,29,35,40,41,45,47,50,57,69,73,78,81,85,89,91]),Vs=new Set([0,5,6,9,10,16,18,29,34,45,47,50,51,53,54,55,58,66,77,80,82,85,86,87,89,95]),ae=new Set([3,7,10,13,23,24,29,31,40,64,32,34,37,41,42,45,47,55,57,59,60,66,70,71,73,75,77,78,79,81,88,89,91,94,97,92,96,98,99]),Os=new Set([23,29,40,45,57,73,79,81,89,91]),Ls=new Set([45,79]),Is=new Set([23,40,57,64,81]),T1=(t,e,c)=>{let f=Fs(0,Xt(1,(t-e)/(c-e)));return f*f*(3-2*f)};function ie(t,e){let c=U1(t),f=T1(e,.42*c,c),m=T1(e,c,Xt(.94,c+.283)),v=e*bt;switch(t){case 5:return[-2.65+5.14*f-4.23*m,2.38+.53*x1(v)];case 7:return[2.91*S1(v),3.29-S1(.5*Zt*S1(v))*(1.23+.32*x1(v))];case 8:return[-2.51+5.02*f,2.49];case 13:return[1.36*x1(v),2.43+.41*x1(v)**2];case 16:return[1.89*S1(bt*T1(e,.09,.68)),1.57];case 18:return[0,3.71-2.83*f+1.35*m];case 32:return[0,1.16+1.24*T1(e,.004,.161)+.19*T1(e,.22,.273)];case 41:return[-2.84+3.53*f,4.83-4.21*f];case 42:return[-1.07-.82*T1(e,.14,.53)+5.69*T1(e,.53,.78),2.52];case 56:return[(e-.5)*6.1,2.13+.56*x1(e*6)];case 62:return[-2.41+4.82*f,2.52+.39*x1(f*18)];case 71:return[0,.24+2.33*f];case 78:return[-2.23+2.7*f,5.1-4.47*f];case 84:return[2.21*S1(v),2.1+x1(v)];case 89:return[0,4.91-3.87*f];default:return[0,ce.has(t)?1.06:2.46]}}function le(t,e){let c=t.variant,f=U1(c),m=bt*e,v=T1(e,.01,f),g=T1(e,f-.03,Xt(.99,f+.29)),x=T1(e,.73,1),y=t.loop?.5-.5*S1(m):v*(1-x),p=(c%2?1:-1)*(.18+.21*x1(c*2.7)**2)*(t.loop?x1(m):x1(m-1.42)),l=Vs.has(c),a=(l?.47:.19)+(l?.22:.083)*S1(m+.57),[n,o]=ie(c,e),s=Os.has(c)?2.84:ce.has(c)?1.93:2.48,r=s+(o-s)*.32+(t.loop?.09*x1(m):.13*y),d=t.loop?y:v-.92*g-.08*x,u=(ae.has(c)?12.94:11.35)-(ae.has(c)?.91:1.43)*d+(Ls.has(c)?.74:Is.has(c)?.62:0),h=37.8,w=u*S1(a),M=[.24*n,r,0];return{eye:[M[0]+w*x1(p),r+u*x1(a),w*S1(p)],aim:M,lens:h,bank:.023*x1(m),rush:R1[c]?.19*v*(1-g):0,half:u*Math.tan(h*Zt/360)}}function fe(t,e){let c=t.variant,f=U1(c),[m,v]=ie(c,e),g=t.loop?1:T1(e,0,.13)*(1-T1(e,.81,1)),x=(e-f)*t.duration,y=t.loop?.5-.5*S1(bt*e):re(-x*x*2.9),p=R1[c]&&x>=0?re(-6*x):0;return{point:[m,v,.42],power:(8+11*y+29*p)*g,reach:10.4}}var{sin:de,PI:pe,min:Gs,max:Bs}=Math,kt=(t,e,c)=>{let f=Gs(1,Bs(0,(t-e)/(c-e)));return f*f*(3-2*f)},at=5.2,Us=t=>t.markStyle==="vault-prism"?[[0,"Above the core"],[1.26/at,"Contact"],[1.72/at,"Crown orbit"],[3.26/at,"Blade pursuit"],[3.9/at,"Explosion view"]]:(t.phases??Rt(t.variant,t.loop)).map(([e],c)=>[e,["Establish","Track","Focus","Withdraw"][c]]);function Ds(t,e,c){let f=kt(e,.87,1.6)*(1-kt(e,3.26,3.94));t.yaw+=.34*c*de(pe*kt(e,1.26,3.26)),t.aim+=.71*c*f,t.zoom-=.16*c*f,t.rush=.46*c*de(pe*kt(e,3.26,3.9))}function Ws(t,e,c,f,m,v,g){t.markStyle==="vault-prism"&&Ds(e,c*at,g)}function Ns(t,e,c,f,m){if(t.markStyle!=="vault-prism")return null;let v=f(m(e,0,1.26))*(1-f(m(e,3.26,4.35)));return{zoom:.121*c*v,yaw:.05*c*v}}var me={story:!0,rail:!0,shots:Us,frame:le,light:fe,move:Ws,push:Ns};var R2=Qt({key:"vault",kinds:[Jt({kind:"vault",render:zt,look:{cycle:!0},flat:se,camera:me,loopRestart:!0,windClock:(t,e)=>t.loop?Math.sin(2*Math.PI*e*(t.energy??1)*(t.rate??1)/t.duration):e})]});export{R2 as default};
