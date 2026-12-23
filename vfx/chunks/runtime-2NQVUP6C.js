import{c as he,d as ge}from"./chunk-MSGRNQMA.js";import{b as ie}from"./chunk-XORA44DK.js";import{J as ze}from"./chunk-2IJQVXZP.js";import{A as ae,D as ve,Ea as ne,O as be,T as ke,U as xe,Y as we,da as Te,f as me,ga as se,h as ue,i as ye}from"./chunk-NWZ6C47M.js";import"./chunk-6UW75IXT.js";var{sin:h,cos:z,min:Ae,max:je,sqrt:Se,PI:Z,exp:oe,abs:De}=Math,Y=2*Z,H=a=>je(0,Ae(1,a)),fe=a=>a*a*(3-2*a),re=a=>{let p=h(a*79.691)*25739.774;return p-Math.floor(p)};function le(a,p){let g=p/a.duration,T=Math.floor(a.variant/5),v=a.variant%5,{launch:b,hit:d,wave:x}=a.cine,k=(e,o)=>fe(H((g-e)/(o-e))),G=k(0,.063)*(1-k(.843,.997)),C=k(.02,b+.04),S=k(x+.04,.972),R=T===2?je(0,Ae(g,x)-d-.043):0,O=g-R,u=k(b,d),_=fe(H((O-d)/.043))*(1-fe(H((O-d-.043)/.097))),A=p-a.duration*R,U=(g-d-R)*a.duration,I=(g-x)*a.duration,V=g<d?0:oe(-U*5.7),D=g<x?0:oe(-I*4.8),j=v===3?-1:1,w=j*A*.43,P=T===2?k(x,x+.1):1,N=[.86,.48,-.72,1.25,0][v],F=(.1+.9*C)*(1-.93*S),X=.24+.76*C,W=F*(1+.085*_),M=[];function B(e,o,i,{rx:r,ry:l,angle:m=0,yaw:c=0}){M.push({x:e,y:2.7+o,z:i,rx:r*W,ry:l*W,angle:m,yaw:c})}switch(T){case 0:{let e=[1,3,2,4,1][v],o=(.018+.95*k(d-.022,d+.098))*(1-.38*S);for(let i=0;i<e;i++){let r=N+(v===2?i*1.57:v===3?i*.76+w:0),l=v===1?(i-1)*1.23:0;B(-l*h(r),l*z(r),-.25*i,{rx:v===4?4.8:v===2?3.13:3.34,ry:(e===1?1.86:e===3?.67:.82)*o,angle:r,yaw:.13*h(A+i)})}break}case 1:{if(v===1)for(let e of[-1,1])B(e*2*z(w*3)*(1-u),e*1.54*h(w*3)*(1-u),-.18,{rx:1.37+.53*u,ry:1.37+.53*u,angle:e*.54+w*.19});else B(0,0,-.23,{rx:1.97,ry:1.97,angle:[-.29,.1,.35,.64,-.83][v]+.16*h(w),yaw:.22*h(w)});break}case 2:{let e=[1,2,1,1,3][v];for(let o=0;o<e;o++){let i=o*Y/e+w,r=e>1?1.7*(1-k(b,d)*.65):0;B(r*z(i),r*.73*h(i),-.43*o,{rx:e>1?1.36:2.26,ry:e>1?1.36:2.26,angle:w*.28+o,yaw:Y*.047*h(w+o)})}break}case 3:case 5:{let e=T===3?2:3+v,o=T===3?[0,Z/2,.14,.46,-.32][v]:Z/2;for(let i=0;i<e;i++){let r=o+i*Y/e,l=T===3?1.39:1.04-.077*v,m=(1+.14*_+.12*S)*(.57+.43*C),c=T===3&&v===1?.56:1;B(z(r)*3.35*m,h(r)*1.93*m,h(2*r)*.41+.25*z(w+i),{rx:l*c,ry:l*(T===3&&v!==1?1.32:1),angle:r+w*.39,yaw:-.83*z(r)})}break}case 4:{let e=[0,.18*z(w*4),Z/2,-.12,.36][v];if(B(0,0,-.18,{rx:v===2?2.45:v===3?2.68:3.68,ry:(1.2+.63*X)*(1-.49*_),angle:e,yaw:.12*h(w*2)}),v===3)for(let i=0;i<5;i++){let r=Y*i/5+w;B(3.43*z(r),2.13*h(r),.39*z(2*r),{rx:.82,ry:.38,angle:.35*h(r),yaw:-.37*z(r)})}break}case 6:{B(0,0,-.43,{rx:2.51,ry:2.51,angle:w*.64+.37*v,yaw:.28*h(w)});break}case 7:{let e=v===2?2:v===4?3:1;for(let o=0;o<e;o++){let i=(o-.5*(e-1))*(1-(v===2?.94:.18)*u);B(2.94*i,v===4?De(i)*1.18-.48:0,-.39*o,{rx:e>1?1.58:2.65,ry:e>1?1.58:2.65,angle:w*(o%2?.69:-.71),yaw:.37*z(o+w)})}break}}return{s:a,p:g,f:T,a:v,L:b,H:d,W:x,step:k,windGain:P,clock:A,age:U,wave:I,life:G,grow:C,charge:u,kick:_,hit:V,burst:D,turn:j,θ:w,A:N,wide:F,close:S,gates:M}}function ce(a,p,g){let{s:T,p:v,f:b,a:d,L:x,H:k,W:G,step:C,clock:S,age:R,wave:O,life:u,grow:_,charge:A,kick:U,hit:I,burst:V,turn:D,θ:j,A:w,wide:P,close:N,gates:F}=a;if(u<=0)return;let X=T.lod<2,W=X?13:7,M=(e,o,i,{rotation:r,width:l,opacity:m,color:c,start:s=0,span:t=Y,z:n=0,height:f=2.7})=>{if(g==="Threads")return;let y=z(r),q=h(r);p(l,m,c,($,L)=>{let Q=s+t*$,te=e*z(Q),ee=o*h(Q);L[0]=te*y-ee*q,L[1]=f+te*q+ee*y,L[2]=n+i*h(Q)})},B=C(k,k+.12)*(1-C(G+.04,.927));for(let e=0;e<(X?3:1);e++){let o=(.85+.22*e+1.14*A+.24*U)*P;M(o,0,o,{rotation:0,width:.048+.02*e,opacity:.35+.32*A,color:.32,start:S+e,span:Y*.86,z:0,height:.076+e*.014})}if(O>=0)for(let e=0;e<3;e++){let o=.21+Se(O+.002)*(5.42-.41*e);M(o,0,o,{rotation:0,width:.26-.075*e,opacity:oe(-O*2.7),color:.81-e*.31,start:0,span:Y,z:0,height:.084+.039*e})}if(R>=0){let e=.14+4.9*(1-oe(-R*2.46));M(e,e,0,{rotation:0,width:.25,opacity:oe(-3.23*R),color:.56,start:0,span:Y,z:.21}),M(e*.86,e*.5,e*.7,{rotation:w,width:.077,opacity:oe(-R*2.64),color:.89})}if(b===0)for(let e=0;e<F.length;e++){let o=F[e],i=z(o.angle),r=h(o.angle),l=e%2===1?-1:1,m=.96*(H((v-x)/(k-x))**2-1+C(k,k+.064)*1.36);for(let c=-1;c<=1;c++)p(c===0?.37:.067,C(x-.035,x+.04)*(1-C(k+.014,k+.119)),c===1?.28:.9,(s,t)=>{let n=l*(m-.98*(1-s))*4.1,f=.32*n*n*.083+c*.18*(1-s);t[0]=o.x+i*n-r*f,t[1]=o.y+r*n+i*f,t[2]=.44+.51*z(s*Z)});for(let c=0;c<6;c++){let s=c%2?-1:1,t=(c-2.5)*.043;p(c<2?.13:.058,(.93-.08*c)*B,.16+c*.09,(n,f)=>{let y=(n-.5)*2,q=h(n*Z),$=o.rx*y,L=s*o.ry*q*(1.07+t+.1*h(n*15+S*3+c))+.038*h(n*61+S+c*33);f[0]=o.x+i*$-r*L,f[1]=o.y+r*$+i*L,f[2]=.15*h(S+c+y*5)+.07})}}else if(b===1){let e=F[0].angle,o=z(e),i=h(e);for(let r=0;r<W+5;r++){let l=r*2.39996+S*(1+r%3)*.65,m=re(r+3),c=P*(2.1+m*1.83),s=d===3&&r%2?-.76:.33;p(.083+m*m*.36,.8-.25*m,m*.57,(t,n)=>{let f=l+t*5.1,y=z(f)*c,q=h(f)*c*s+.093*z(f*3+r);n[0]=y*o-q*i,n[1]=2.7+y*i+q*o,n[2]=h(f)*c-.65})}for(let r=0;r<(d===2?14:7);r++){let l=r%2?-1:1;p(.17,(d===2?.72:.46)*B,.51+r%3*.19,(m,c)=>{let s=S*3+12*m+r,t=h(s)*(.11+m*.44),n=m*l*3.1;c[0]=o*t-i*n,c[1]=2.7+i*t+o*n,c[2]=.12+z(s)*.34})}}else if(b===2){for(let e of F)for(let o=0;o<3;o++){let i=(o+1)*D,r=R<0?A:1,l=Z*.5+S*.16*D+i*(1-r)*Y*.75+(O>0?O*i:0);p(o===0?.17:.104,1,.62,(m,c)=>{c[0]=e.x+z(l)*e.rx*(m-.075)*(1-.19*o),c[1]=e.y+h(l)*e.ry*(m-.075)*(1-.19*o),c[2]=e.z+.31})}if(d===2){let e=h(3*R)*.73;for(let o=0;o<5;o++)p(.088,.88,.72,(i,r)=>{r[0]=3.7*i*h(e)+.068*(o-2)*i,r[1]=4.77-3.7*i*z(e),r[2]=.48+i*.09})}for(let e=0;e<4;e++)M(P*(2.67+.1*e),1.96*P,1.72,{rotation:.54*e,width:.055,opacity:.69,color:.34,start:S*.78+e,span:Z*1.43})}else if(b===3||b===5){let e=b===5?4:9;for(let o=0;o<F.length;o++){let i=F[o],r=Math.atan2(i.y-2.7,i.x);for(let l=0;g!=="Rings"&&l<e;l++){let m=l===0?1:1-.067*(l%4),c=H(A*m+.41*C(k,k+.09)),s=C(x-.047,x+.024)*(1-C(k+.038,k+.246)),t=1-.92*C(k+.069,k+.248);p(l===0?.44:.114,s*(1-.054*l),l===0?.88:.2+l*.033,(n,f)=>{let y=c*(1-t+t*n),q=h(y*Z),$=(b===3?[8,1,1,16,3]:[1,2,1,6,13])[d],L=(l===0?0:z(l*3.44+y*$+S*3)*(.37+.05*d))+(b===3&&d===2?1.53:o%2?.24:-.24);f[0]=i.x*(1-y)-h(r)*L*q,f[1]=2.7+(i.y-2.7)*(1-y)+z(r)*L*q,f[2]=i.z*(1-y)+q*(.42+.47*h(l*3.44+y*$+S*3))})}for(let l=0;g!=="Threads"&&l<(X?2:1);l++){let m=1.09+.071*l,c=z(i.angle),s=h(i.angle);p(.061,.82,.62,(t,n)=>{let f=t*Z*1.74+S*(l?-.61:.67)+o+l*3,y=z(f)*m*i.rx,q=h(f)*m*i.ry;n[0]=i.x+z(i.yaw)*(y*c-q*s),n[1]=i.y+y*s+q*c,n[2]=i.z-h(i.yaw)*(y*c-q*s)+.012})}}}else if(b===4){let e=F[0];for(let o=0;o<W+1;o++){let i=o%2?-1:1,r=o/(W+1);p(.07+.14*r,.85-.52*r,.07+.61*r,(l,m)=>{let c=e.rx*(2*l-1)*1.13,s=(1.03+r*.51)*h(Z*l)*e.ry*i+.12*h(9*l+S*4+o);m[0]=c*z(e.angle)-s*h(e.angle),m[1]=2.7+c*h(e.angle)+s*z(e.angle),m[2]=.3*z(6*l+o+S)})}for(let o=0;o<9;o++){let i=Y*o/9;p(.107,.72*C(x,x+.08)*(1-C(k,k+.08)),.33,(r,l)=>{let m=A*(.48+.52*r),c=4.23*(1-m),s=i+m*(d===4?3.1:1.23);l[0]=z(s)*c,l[1]=2.7+.66*c*h(s),l[2]=.74+c*.4})}}else if(b===6){let e=[6,3,4,9,7][d];for(let o=0;o<(d===2?3:2);o++){let i=j*(o%2?-1:1),r=P*(2.96-.19*o)+.33*(1-A);for(let l=0;l<e;l++){let m=l*2/e*Z+i;p(.116,.91,.41+.23*o,(c,s)=>{let t=r*((1-c)*h(m)+c*h(m+Y/e)),n=r*((1-c)*z(m)+c*z(m+Y/e));s[0]=n,s[1]=2.7+t*z(o*1.17),s[2]=.21+t*h(o*1.17)})}}}else{let e=6+d*2;for(let o=0;o<e;o++){let i=Y*o/e+j*.84,r=.49+.51*(o%2);for(let l=0;l<(X?3:2);l++)p(l===2?.27:.083,.76,.14+.24*l,(m,c)=>{let s=i+h(m*Y)*(.35+l*.067)+.46*z(m*Z+S*.85),t=(.7+h(m*Z)*(2.18+.63*r+.72*B))*P;c[0]=z(s)*t,c[1]=2.7+.74*h(s)*t,c[2]=.25+h(m*Y+o+S)*1.16})}}}var{sin:J,cos:E,PI:pe,abs:Re,max:Oe,min:He,exp:Ve,sqrt:Ee}=Math,K=2*pe;function Pe(a,p,g,T=0,v=0){let b=le(p,g),{clock:d,life:x,grow:k,age:G,charge:C,wave:S,hit:R,burst:O,f:u,a:_,gates:A}=b;if(x<=0)return;let U=a.globalAlpha*x,I=p.lod<2,[V,D,j]=p.colors,w=I?178:79,P=.017*(p.seed??p.id),N=new Float64Array((I?279:117)+277);for(let s=0;s<N.length;s++)N[s]=re(s+P);let F=s=>Number.isInteger(s)&&s>=0&&s<N.length?N[s]:re(s+P),X=(s,t)=>a.lineTo(s*E(t),s*J(t));a.save();function W(s,t){a.globalAlpha=H(U*t),a.fillStyle=s,a.fill()}function M(s,t,n){a.globalAlpha=H(U*t),a.strokeStyle=s,a.lineWidth=n,a.stroke()}function B(s,t,n,f=n,y=0){a.beginPath(),a.ellipse(s,t,n,f,y,0,K)}function e(s,t,n,f,y){if(y<.005||n<.001)return;let q=a.createRadialGradient(s,t,0,s,t,n);q.addColorStop(0,f),q.addColorStop(.38,f+"6a"),q.addColorStop(1,f+"00"),B(s,t,n),W(q,y)}let o=[];function i(){let s=(t,n)=>o.push(t*E(n),t*J(n));if(u===0||u===4)for(let t of[-1,1])for(let n=0;n<78;n++){let f=t*(n/38.5-1),y=t*.914*(1-f*f);o.push(f,y+(u===0?.049*J(19*f-d):.005)*(1-Re(f))+.027*F(n))}else if(u===6){let t=[6,3,4,9,7][_];for(let n=0;n<t;n++)s(1,K*n/t)}else for(let t=0;t<120;t++){let n=K*t/120;s(.979+(u===7?.19*J((6+2*_)*n):u===5||u===3?.056*E(d*3+n*7):0),n)}}i();function r(){a.beginPath();for(let s=0;s<o.length;s+=2)a.lineTo(o[s],o[s+1]);a.closePath()}for(let s of A){a.save(),a.translate(s.x,s.y-.14*s.z),a.scale(E(s.yaw),1),a.rotate(s.angle),a.scale(s.rx,s.ry),a.globalCompositeOperation="lighter",e(0,0,1.48,D,.62),a.globalCompositeOperation="source-over",r(),W("#030519",1),a.save(),a.clip(),a.globalCompositeOperation="lighter";for(let t=0;t<(I?16:7);t++){let n=.86*(2*F(t+8)-1);e(n,n*.56+.19*E(d*.62+t*7),F(t+13)*.361+.36,t%2?D:V,.17)}a.beginPath();for(let t=0;t<w/A.length+29;t++){let n=2*F(t+35)-1,f=2*F(t+52.1)-1,y=.009*F(t+59)+.001;a.rect(n+.02*J(d+t),f,y,y)}if(W("#e0f6ff",.85),u===0||u===1){let t=u===0?-.12:0,n=u===0?-.19:0,f=u===0?.29:.64;a.save(),a.translate(t,n),u===0&&a.scale(.57,1),e(0,0,f*1.41,D,.93),B(0,0,f),M(j,.86,.031),a.globalCompositeOperation="source-over";let y=a.createRadialGradient(.1,-.08,f*.55,0,0,f);y.addColorStop(0,"#000110"),y.addColorStop(1,V),W(y,1),a.beginPath(),a.arc(0,0,f,.63*pe,pe*1.14),M(j,.83,.013),M(D,.38,.052),a.restore()}else if(u===2){a.beginPath();for(let t=0;t<60;t++){let n=K*t/60;a.moveTo(.92*E(n),.92*J(n)),X(t%5?.84:.68,n)}M(j,.97,.014);for(let t of[.11,.43,.78,.96])B(0,0,t),M(j,.84,.013);a.beginPath();for(let t=0;t<=180;t++){let n=K*t/180;X(.48+.19*E(n*12+d),n)}M(D,.96,.027)}else if(u===4){a.scale(.55,1),e(0,0,.92,D,.83),a.beginPath();for(let t=0;t<87;t++){let n=K*t/87+.047*d;a.moveTo(.78*E(n),.78*J(n)),X(.21+F(t)*.27,n)}M(j,.68,.018),B(0,0,.81),M(D,.73,.027),B(0,0,.18-.06*R,.39),a.globalCompositeOperation="source-over",W("#000111",1),M(j,.9,.025),e(-.18,.27,.11,j,.87)}else if(u===6)for(let t=0;t<19;t++){let n=t*K/19;a.beginPath();for(let f=0;f<=20;f++)X(f/20,n+.04*F(f+t));M(t%2?D:j,.23+.63*C,.014)}else{for(let t=0;t<5;t++){a.beginPath();for(let n=0;n<=40;n++)X(.05+n/38,1.257*t+n*.142+d);M(t%2?D:j,.76,.019)}e(0,0,.48,j,.79)}a.restore(),a.globalCompositeOperation="lighter",r(),M(D,.51,.092),M(j,.92,.013),a.restore()}a.globalCompositeOperation="lighter";let l=[0,0,0];ce(b,(s,t,n,f)=>{if(t<.003)return;a.beginPath();let y=I?48:32;for(let q=0;q<=y;q++)f(q/y,l),a.lineTo(l[0]+.061*l[2],l[1]-.17*l[2]);M(D,t*.4,s*.87),M(n>.47?j:D,t,s*.31),s>.094&&M("#fffbef",t*.72,s*.12)});let m=[T*b.windGain,v*b.windGain];for(let s=0;s<(I?279:117);s++){let t=F(s)*K,n=F(s+79),f=F(s+277),y=Oe(0,G-.034*n),q=G<0?(.78+2.81*f)*(1.36-C*.68):(.9+5.18*n)*(1-Ve(-2.87*y))*(u===2?3.77:1),$=t+(G<0?d+f*3:0),L=E($),Q=J($),te=L*q+m[0]*.072*y*y,ee=2.7+.74*Q*q-(2.7+m[1]*.031)*y*y;if(ee<.08)continue;let de=(G<0?.46*k:1-H(y/1.26))*f;a.beginPath(),a.moveTo(te,ee),a.lineTo(te+.2*f*L,ee+.2*f*Q),s%6===0&&G>=0&&(a.lineTo(te+.091*f*Q,ee-.142*f*L),a.closePath(),W(D,de*.46)),M(s%3?j:D,de,.009+.019*n)}let c=R+.64*O+(G<0?C*.4:0);e(0,2.7,2.76,D,.75*c),e(0,2.7,1.26,j,c),e(0,2.7,.55,"#ffffff",c),a.restore()}function Ue(a){let p=ie(new ne(2,2)),g=new se(new Float32Array(28),4).setUsage(ae),T=new se(new Float32Array(28),4).setUsage(ae);p.setAttribute("pose",g),p.setAttribute("shape",T);let v=[g,T];return a("Event horizons",p,Be,Xe,3,!0),({gates:b})=>{p.instanceCount=b.length;for(let d=0;d<b.length;d++){let x=b[d];g.setXYZW(d,x.x,x.y,x.z,x.angle),T.setXYZW(d,x.rx,x.ry,x.yaw,d)}for(let d of v)d.clearUpdateRanges(),b.length&&(d.addUpdateRange(0,4*b.length),d.needsUpdate=!0)}}var Be=`
    attribute vec4 pose,shape;
    varying vec2 q;
    varying vec3 ray;
    varying float serial;
    void main(){
      serial=shape.w;
      q=position.xy*1.35;
      float c=cos(pose.w),s=sin(pose.w);
      float y=shape.z;
      vec3 U=vec3(c*cos(y),s,-c*sin(y));
      vec3 V=vec3(-s*cos(y),c,s*sin(y));
      vec3 N=cross(U,V);
      vec3 world=pose.xyz+q.x*shape.x*U+q.y*shape.y*V;
      vec3 eye=(vec4(cameraPosition,1.)-modelMatrix*vec4(world,1.)).xyz;
      ray=eye*mat3(modelMatrix)*mat3(U,V,N);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
    }`,Ge=`float silk(vec2 p){
      vec2 u=rot(.86)*p;
      float n=.52*cloud(p)+.25*cloud(2.07*u);
      n+=.14*cloud(4.86*p);
      if(level<2.)n+=.074*cloud(9.86*u)+.04*cloud(19.8*p);
      return n;
    }
    float stars(vec2 p,float cut){
      vec2 cell=floor(p);
      vec2 d=fract(p)-.5-.54*(vec2(hash(cell),hash(cell+31.7))-.5);
      float pick=hash(cell+77.);
      float intensity=.51+.49*sin(clock*1.33+pick*2178.);
      float flake=exp(-dot(d,d)*(176.+168.*pick));
      return flake*step(cut,pick)*(.68+intensity);
    }
    vec3 cosmos(vec2 p,vec2 parallax){
      vec2 n=rot(.32*programID+serial)*p;
      vec2 field=n-parallax*.24+vec2(seed*9.3,.04*clock);
      float a=silk(3.12*field);
      float b=silk(6.7*field+vec2(.13*clock+a,a*2.7));
      float rip=exp(-4.2*abs(n.y+.19*sin(4.3*n.x+clock*.28)+.87*(b-.48)));
      vec3 gas=mix(abyss,plasma*(.29+1.12*pow(a,3.)),b*b);
      vec3 sky=abyss*.126+gas*(.11+1.08*rip);
      sky+=sun*.27*rip*smoothstep(.43,.88,a*b+.28*a);
      float glints=stars(19.*(p-.35*parallax)+serial,.82);
      if(level<2.)glints+=.52*stars(41.*(p-.6*parallax),.64);
      return sky+glints*(sun*.89+vec3(.62));
    }
    vec3 world(vec2 p,vec3 sky){
      // Spherical terminator, thin atmosphere and auroral belts.
      float r=length(p);
      vec3 normal=normalize(vec3(p,sqrt(max(.0,1.-dot(p,p))))+vec3(.0001));
      vec3 l=normalize(vec3(-.84,.64,-.42));
      float shine=dot(normal,l);
      vec2 attr=vec2(atan(normal.z,normal.x+.00001)*.78,asin(clamp(normal.y,-.999,.999)));
      float continents=silk(attr*4.74+vec2(clock*.14,0.));
      float curl=.43+.57*cloud(vec2(7.7*attr.x-clock*.17,59.*attr.y+18.*continents));
      vec3 surface=mix(abyss*.19,sun*.68+plasma*.83,continents*curl);
      surface*=.07+max(0.,shine);
      float halo=exp(-17.*abs(1.-r))*(.065+.87*max(.0,shine));
      return mix(surface,sky,smoothstep(.994,1.,r))+(sun+plasma)*halo*1.29;
    }`,Ne=`float d=r-.969;
      float gear=0.,jitter=0.,cut=0.;
      float polygon=edition==.0?6.:edition==1.?3.:edition==2.?4.:edition==3.?9.:7.;
      if(family==0.){
        float seam=.062*noise+.039*sin(9.*p.x-clock*1.3);
        d=abs(p.y-seam)-.9*max(.0,1.-p.x*p.x)+max(.0,abs(p.x)-1.);
        d=max(d,abs(p.x)-1.);
      }
      if(family==1.)d=r-.944;
      if(family==2.)d=r-.96;
      if(family==3.||family==5.)d+=.061*noise+.028*sin(phase*26.+7.*phi);
      if(family==4.)d=max(abs(p.y)-.91*max(.0,1.-p.x*p.x),abs(p.x)-1.)+.017*noise;
      if(family==6.){
        float sector=TAU/polygon,arc=mod(phi+.5*sector,sector)-.5*sector;
        d=r*cos(arc)-.85;
        vec2 uv=vec2(phi*(17.+edition)/TAU+.041*sin(r*21.+phi*7.)+.09*noise,r);
        float faults=abs(fract(uv.x)-.5)*r;
        cut=line(faults,.008)*smoothstep(.035,.2,charge+.082*age-r*.4);
        cut+=.46*line(faults-.046,.007)*smoothstep(.47,1.,r);
        jitter=floor(uv.x)*.47;
      }
      if(family==7.)d+=.23*sin(phi*(6.+2.*edition)-3.*r)+.071*noise;`,We=`if(family==0.){
        vec2 uv=rot(.32*edition)*coord;
        uv.y*=1.-.41*smoothstep(.0,1.,abs(coord.x));
        uv.x*=2.02;
        sky=world((uv-vec2(-.14,-.27))/.53,sky);
      }
      if(family==1.){
        float ring=abs(r-.636+.018*sin(phi+.9*clock));
        float burn=.64+.29*noise+.085*sin(217.*r-.82*clock+8.*phi);
        float acc=line(ring,.037)*(.67+.24*cos(phi)+.29*sin(5.*phi-clock));
        sky*=smoothstep(.624,.677,r);
        vec2 dst=p;
        dst.y+=-.1-abs(sin(phi))*.16;
        float fabric=length(vec2(dst.x,3.9*dst.y));
        float belt=(.55+.45*sin(92.*fabric+11.*phi-4.*clock))*(1.-smoothstep(.64,1.52,fabric));
        belt*=smoothstep(.71,.95,fabric);
        sky+=(plasma*.85+sun*.16)*burn*(line(ring,.24)*.37+belt*1.75+1.2*acc);
        sky+=sun*(line(ring,.012)+.23*belt);
        sky*=smoothstep(.57,.631,r);
        thread*=.23;halo*=.19;
      }
      if(family==2.){
        float u=phi/TAU;
        float teeth=abs(fract(u*60.+.05*clock)-.5);
        float pend=abs(fract(u*12.+.01*clock)-.5);
        gear=.56*line(r-.75,.006)+.56*line(r-.927,.006);
        gear+=line(teeth,.032)*smoothstep(.82,.87,r)*step(r,.927);
        gear+=.93*line(pend,.029)*smoothstep(.71,.76,r)*step(r,.935);
        gear+=.48*line(r-.31-.025*sin(23.*phi+3.*clock),.011);
        gear+=.82*line(r-.065,.019);
        float petals=abs(cos(6.*phi+clock*.32));
        gear+=.6*line(r-.39-.26*petals,.009);
        sky*=.47;
      }
      if(family==3.||family==5.||family==7.){
        float a=3.*phi-16.*r+2.7*clock;
        float spiral=pow(.5+.5*cos(a+5.*noise),5.)*.26;
        sky+=(plasma+sun*.075)*(spiral+.47*line(.23*r,.086));
        sky+=sun*.7*line(r,.128)*(.23+.91*charge);
      }
      if(family==4.){
        vec2 uv=coord*vec2(1.83,1.);
        float radius=length(uv),spiral=atan(uv.y,uv.x+.0001);
        float fiber=.36+.64*cloud(vec2(spiral*31.,4.*radius-clock*.37));
        float iris=1.-smoothstep(.74,.82,radius);
        float pupil=length(uv*vec2(2.12+.86*hit,.87));
        vec3 inner=(plasma*1.12+sun*.17)*fiber*(.24+.56*line(radius-.43,.23));
        sky=mix(sky*.16,inner+sky*.46,iris);
        sky+=sun*.43*line(radius-.782,.013);
        sky*=smoothstep(.42,.45,pupil);
        sky+=sun*(.52*line(pupil-.44,.025)+.72*line(length(uv-vec2(-.23,.26)),.07));
      }
      if(family==6.)sky+=cut*(sun*.65+plasma*.46)+.063*sun*cos(jitter);`,Xe=`
    varying vec2 q;
    varying vec3 ray;
    varying float serial;

    ${Ge}
    void main(){
      vec2 par=normalize(ray+vec3(.0001)).xy;
      vec2 p=q;
      float r=length(p)+.0001,phi=atan(p.y,p.x+.00001);
      float noise=cloud(12.*p+.37*clock)-.5;
      float spread=.013+.027*hit;
      ${Ne}
      if(d>.22)discard;
      vec2 coord=p-(.1+spread)*par;
      if(family==1.){
        float lens=.25/(r+.04);
        coord=rot(.4*clock-lens)*coord*(1.+lens);
      }
      if(family==6.)coord=rot(jitter)*coord+vec2(.063*cos(jitter),.12*sin(jitter+age));
      float strength=1.-smoothstep(.0,.21,d);
      vec3 sky=cosmos(coord,par);
      float halo=line(d,.074),thread=line(d,.008);
      ${We}
      float tint=.52+.44*sin(4.*phi-2.*clock);
      vec3 light=mix(plasma,sun,tint*.42);
      float heat=1.03+.48*noise+.15*sin(23.*phi+5.*noise-clock);
      vec3 col=max(vec3(.0),sky)+light*(halo*.49*heat+gear*1.19)+thread*(sun+.5*plasma)*1.63;
      col+=(.5*hit+.23*burst)*sky;
      float alpha=life*strength;
      if(alpha<.03)discard;
      gl_FragColor=vec4(grade(col),alpha);
      FINAL
    }`;var Ye=`p.z=.53;
        float on=age<.0?0.:1.;
        float glint=charge*(1.-on);
        if(j<.5){
          intensity=sat(.38*glint+1.23*hit+.59*burst);
          extent=vec2(1.+6.*hit+3.*burst+1.53*glint);
        }else if(j<1.5){
          intensity=.71*hit+.23*burst;
          extent=vec2(13.,.6);
          angle=family==0.?.86-.13*edition:.0;
        }else{
          intensity=.31*glint+.57*hit;
          extent=vec2(7.5,.18);
          angle=1.45;
        }`,Ze=`// The dust velocities are functions of the master clock, including
        // the time-stop plateau. The orbit tightens during the intake.
        float q=fract(clock*.36+b);
        float radius=(1.-q)*3.02+.47+2.42*(1.-charge);
        radius+=sat(age)*2.1;
        float theta=spin+2.07*clock+5.*q;
        p+=vec3(cos(theta),.74*sin(theta),.72*cos(theta*1.3+b*8.))*radius;
        p.xz+=breeze*.044*q;
        angle=theta+1.57;
        intensity=(.39+b*.62)*sin(q*3.14159)*grow;
        extent=vec2(.034+.16*d*d,.015+b*.048);
        kind=1.;`,_e=`// Until release these quads have zero intensity and extent.
        if(age<.016*b){gl_Position=vec4(-2.,-2.,0.,1.);return;}
        float k=max(0.,age-(family==2.?.019:.14)*d);
        float speed=(1.2+5.7*b)*(family==2.?4.4:1.);
        float sweep=family==0.?mix(spin,.89+floor(a*2.)*3.14159+.44*(c-.6),.33):spin;
        float dr=(1.-exp(-k*2.7))*speed;
        if(family==6.)dr+=1.46*d;
        p+=vec3(cos(sweep),sin(sweep)*.73,(d-.36)*1.5)*dr;
        p.z+=.39;
        p.xz+=.129*breeze*k*k;
        p.y-=k*k*(family==2.?6.3:2.67);
        angle=sweep;
        intensity=(1.-smoothstep(.2+b*.4,1.3+b*.75,k))*smoothstep(.0,.17,p.y);
        if(c>.894||family==6.&&c>.73){
          kind=2.;
          angle+=k*(a-.5)*13.;
          float w=family==6.?.45:.24;
          extent=vec2(.11+w*d*d,.07+w*b*b)*intensity;
        }else{
          kind=1.;
          extent=vec2(.09+.65*b*exp(-k*2.),.024+.066*d)*intensity;
        }`;function qe(a,p){let g=ie(new ne(1,1)),T=3+Math.max(70,Math.floor((p.density??1)*(p.lod<2?1350:750)));g.instanceCount=T;let v=new Float32Array(T);for(let b=0;b<T;b++)v[b]=b;g.setAttribute("serial",new se(v,1)),a("Time glass and embers",g,`
    attribute float serial;
    varying vec4 dust;
    varying vec2 pt;
    void main(){
      float j=serial;
      float a=hash(vec2(j,seed)),b=hash(vec2(j,seed+7.)),c=hash(vec2(j,seed+23.17)),d=hash(vec2(j,seed+19.11));
      vec3 p=vec3(0.,2.7,0.);
      float intensity=0.,angle=0.,kind=0.;
      vec2 extent=vec2(0.);
      float spin=a*TAU;
      if(j<3.){
        ${Ye}
      }else if(c<.42){
        ${Ze}
      }else{
        ${_e}
      }
      vec4 mv=modelViewMatrix*vec4(p,1.);
      mv.xy+=rot(-angle)*(position.xy*extent)*length(modelViewMatrix[0].xyz);
      dust=vec4(intensity,kind,b,c);
      pt=2.*uv-1.;
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec4 dust;
    varying vec2 pt;
    void main(){
      if(dust.x<.005)discard;
      vec3 col=mix(plasma,sun,dust.z*.72);
      float alpha=dust.x*life;
      if(dust.y<.5){
        float r=length(pt);
        float core=line(r,.083)*2.1;
        float ray=line(min(abs(pt.x),abs(pt.y)),.017)*(1.-smoothstep(.07,.89,r));
        col=mix(plasma,sun,sat(core+ray));
        alpha*=core+ray+.58*line(r,.34)*(1.-smoothstep(.56,.96,r));
        col*=2.;
      }else if(dust.y<1.5){
        float r=length(pt);
        alpha*=line(r,.48)*(1.-smoothstep(.69,1.,r));
        col+=sun*line(r,.28)*1.24;
      }else{
        // Broken panes have unequal facets with a polished edge.
        float edge=max(abs(pt.y+.15*pt.x)-.53*(pt.x+1.),pt.x-.69+.34*pt.y);
        edge=max(edge,abs(pt.y)-.64+.1*pt.x);
        edge=max(edge,pt.x-.63-.5*pt.y);
        if(edge>.0)discard;
        float light=step(pt.y,.19*pt.x-.12)+.32*step(.07+pt.y*1.21,pt.x);
        col=mix(abyss,col,.11+.39*light+.21*dust.w)+sun*.78*line(edge,.089);
        alpha*=.36+.32*light;
      }
      gl_FragColor=vec4(grade(col),sat(alpha));
      FINAL
    }`,5)}var Ce=`
  uniform vec3 abyss,plasma,sun;
  uniform vec2 breeze;
  uniform float clock,phase,age,wave,charge,grow,hit,burst,life,level,seed,edition,programID,family,styleId,chaos;
  const float TAU=6.28318530718;
  float line(float d,float w){return exp(-abs(d)/w);}
  vec3 grade(vec3 col){
    if(styleId==1.)return mix(col,vec3(dot(col,vec3(.25,.65,.1))),.25)*.87;
    if(styleId==2.)return floor(col*11.+.35)/10.;
    if(styleId==3.)return floor(col*4.+.39)/4.;
    return col;
  }
`;function Ie(a,p,g){let T=[68,51,37,24][p.lod]||48,v=61*(T+1)*2,b=new we,d=new xe(366*T,1);function x(A,U){let I=new ke(new Float32Array(v*U),U).setUsage(ae);return b.setAttribute(A,I),I}let k=x("position",3),G=x("slope",3),C=x("strip",4),S=[k,C,G],R=0;for(let A=0;A<61;A++)for(let U=0;U<T;U++){let I=2*(A*(T+1)+U),V=d.array;V[R++]=I,V[R++]=I+1,V[R++]=I+3,V[R++]=I+3,V[R++]=I+2,V[R++]=I}b.setIndex(d),a(g||"Caustics and cutting edges",b,`
    attribute vec3 slope;
    attribute vec4 strip;
    varying vec4 detail;
    varying float side;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      vec3 tangent=mat3(modelViewMatrix)*slope;
      vec2 n=normalize(vec2(-tangent.y,tangent.x)+vec2(.000001));
      float taper=.17+.83*sqrt(max(.0,sin(abs(strip.x)*3.14159)));
      side=sign(strip.x);
      mv.xy+=n*strip.y*.5*side*taper*length(modelViewMatrix[0].xyz);
      detail=vec4(abs(strip.x),strip.z,strip.w,taper);
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec4 detail;
    varying float side;
    void main(){
      float f=detail.x;
      float tear=cloud(vec2(13.*f-2.7*clock,side*3.+clock));
      float edge=side+.19*(tear-.5)*chaos;
      float core=line(edge,.16),aura=line(edge,.52);
      float cap=.69+.31*sin(f*23.54+tear-clock*4.);
      vec3 col=mix(plasma,sun,detail.z*.61)*(.38+cap)+sun*core*1.76;
      float opacity=(1.03*core+.74*aura)*detail.y*life*detail.w*(.7+tear*.54);
      opacity*=1.-smoothstep(.72,.99,abs(side));
      gl_FragColor=vec4(grade(col),sat(opacity));
      FINAL
    }`,4);let O=[0,0,0],u=0;function _(A,U,I,V){if(U<.003||u>=61)return;let D=2*u*(T+1);for(let w=0;w<=T;w++){let P=D+w*2,N=w/T;V(N,O),k.setXYZ(P,O[0],O[1],O[2]),k.setXYZ(P+1,O[0],O[1],O[2]),C.setXYZW(P,N+1e-5,A,U,I),C.setXYZW(P+1,-N-1e-5,A,U,I)}let j=k.array;for(let w=0;w<=T;w++){let P=D+w*2,N=(w?P-2:P)*3,F=(w<T?P+2:P)*3,X=j[F]-j[N],W=j[F+1]-j[N+1],M=j[F+2]-j[N+2];G.setXYZ(P,X,W,M),G.setXYZ(P+1,X,W,M)}u++}return A=>{if(u=0,ce(A,_,g),b.setDrawRange(0,u*T*6),!!u)for(let U of S)U.clearUpdateRanges(),U.addUpdateRange(0,u*(T+1)*2*U.itemSize),U.needsUpdate=!0}}function Fe(a,p){let g=A=>({value:A}),T=Math.min(3,Math.max(0,p.lod|0)),[v,b,d]=p.colors.map(A=>new be(A)),x={abyss:g(v),plasma:g(b),sun:g(d),breeze:g(new ve),clock:g(0),phase:g(0),age:g(0),wave:g(0),charge:g(0),grow:g(0),hit:g(0),burst:g(0),life:g(0),level:g(T),seed:g((p.seed??p.id)%703*.431),edition:g(p.variant%5),programID:g(p.variant),family:g(Math.floor(p.variant/5)),styleId:g({natural:1,stylized:2,toon:3}[p.style]||0),chaos:g(p.turbulence??1)};function k(A,U,I,V,D,j=!1){let w=ze({uniforms:x,side:me,transparent:!0,forceSinglePass:!0,depthWrite:j,blending:j?ue:ye,chunks:["sat","hash21_a","rot"],fragmentChunks:["cloud2d"],vertex:Ce+I,fragment:Ce+V.replace("FINAL","")}),P=new Te(U,w);return P.name="Fracture / "+A,P.renderOrder=D,P.frustumCulled=!1,a.add(P),P}let G=p.splitParts&&Math.floor(p.variant/5)===3,C=Ue(k),S=Ie(k,p,G?"Threads":null),R=G?Ie(k,p,"Rings"):null;qe(k,p);let O=["clock","age","wave","charge","grow","hit","burst","life"],u,_;return(A,U=0,I=0)=>{if(!u||_!==A){u=le(p,A),_=A,x.phase.value=u.p;for(let V of O)x[V].value=u[V];C(u),S(u),R?.(u)}x.breeze.value.set(U*u.windGain,I*u.windGain)}}var ft=ge({key:"fracture",kinds:[he({kind:"fracture",render:Fe,flat:Pe})]});export{ft as default};
