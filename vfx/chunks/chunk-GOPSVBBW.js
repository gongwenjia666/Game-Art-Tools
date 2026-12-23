import{a as ee,b as Y,c as J}from"./chunk-OL4LW6HG.js";import{a as ke,b as Se}from"./chunk-HL5FKDRK.js";import{d as _e}from"./chunk-NILJDG6C.js";import{J as ce,a as De}from"./chunk-2IJQVXZP.js";import{Ba as Ee,C as qe,D as Te,F as Me,Ia as Pe,K as je,M as ve,O as Ce,da as ne,f as ae,qa as Fe,sa as he}from"./chunk-NWZ6C47M.js";import{a as ze}from"./chunk-Z6D47EXR.js";var{sin:B,cos:G,PI:W,max:fe,min:le,abs:tt,atan2:Ae}=Math,re=W*2,U=(s,n,i)=>qe.smoothstep(s,n,i),$=(s,n,i)=>fe(1e-5,U(s,n,n+6)*(1-U(s,i-11,i)));function ot(s){let n=ee({position:3,metalPart:2}),i=[],l=[],o=new ve,e=new Me,f=new Map,c=-1;function a(t){c=l.length;let y=new ve;l.push(y.matrix),i.push(g=>{t(y,g),y.updateMatrix()})}function r(t,y,[g,v,x,w,T=1,F=1,M=1,H=0,R=0,C=0]){f.has(t)||f.set(t,y());let E=f.get(t),P=E.attributes.position;o.position.set(v,x,w),o.rotation.set(H,R,C),o.scale.set(T,F,M),o.updateMatrix();let O=n.reserve(P.count),{position:_,metalPart:Q}=n.data,K=n.index;for(let I=0;I<P.count;I++)e.fromBufferAttribute(P,I).applyMatrix4(o.matrix),Y(_,O+I,e.x,e.y,e.z),Q[2*(O+I)]=c,Q[2*(O+I)+1]=g,E.index||K.push(O+I);if(E.index)for(let I of E.index.array)K.push(O+I)}let d=(...t)=>r("box",()=>new Fe(1,1,1),t),p=(...t)=>r("band",()=>new he(1,1,1,s?12:7),t),u=(...t)=>r("stud",()=>new Ee(1,0),t),m=(t,y,g,v=0,x=0,w=0)=>r("rim"+t+":"+y,()=>new Pe(t,y,s?7:4,s?72:36),[g,v,x,w]);function h(){p(4,-.92,0,0,.056,1.8,.056,0,0,W/2);for(let t of[-1.76,-1.62,-.51,-.39])p(1,t,0,0,.083,.073,.083,0,0,W/2);r("head",()=>new he(.002,.17,.58,4),[0,-.29,0,0,1,1,1,0,0,-W/2]);for(let t of[-1,1])if(d(2,-.33,t*.054,.063,.48,.027,.039,0,0,-t*.2),d(1,-1.42,t*.108,0,.47,.093,.017,0,0,-t*.18),s)for(let y=0;y<6;y++)d(2,-1.65+y*.059,t*(.16-y*.012),.012,.013,.112,.017,0,0,-t*.52)}return{bone:a,box:d,band:p,stud:u,rim:m,bolt:h,fine:s,batch:n,steps:i,frames:l,cache:f}}function st({bone:s,bolt:n}){s((i,l)=>{let o=U(l,14,31),e=le(1,fe(0,(l-32)/19));i.position.set(-4+4*o+2.34*e,3.9-1.66*o-2.16*e+4.4*e*(1-e),.4*(1-o)+.06+4*e*(1-e)),i.rotation.z=l<31?-.392:Ae(2.24-8.8*e,2.34),i.scale.setScalar(.87*$(l,9,83))}),n()}function it({bone:s,box:n,band:i,stud:l}){for(let o of[-1,1]){s((e,f)=>{let c=U(f,7,25),a=U(f,41,57);e.position.set(o*(3.25-2.97*c+(o>0?2.54*a:1.04*a)),2.12+c*.1+(o>0?.51:-.67)*a,.27),e.rotation.set(-.36,o<0?.29:W-.29,.17*o-o*a*.56),e.scale.setScalar($(f,2,88))}),n(4,-.47,0,0,1.09,.71,.67);for(let e=0;e<4;e++){let f=-1.24+e*.268;i(0,f,0,0,.63-e*.059,.28,.59-e*.05,0,0,W/2),i(1,f-.132,0,0,.66-e*.059,.046,.62-e*.05,0,0,W/2);for(let c of[-1,1])l(2,f,.03,c*(.592-.05*e),.063,.063,.057),l(0,f,c*.54,0,.13,.31-e*.057,.091,.13,.26,.41)}for(let e=0;e<4;e++){let f=.32-.222*e;n(0,.045,f,.08,.42,.192,.79),n(1,.216,f,.08,.079,.153,.65),l(0,.082,f,.425,.153,.107,.116),l(2,.221,f,.435,.047,.044,.036)}n(1,-.092,.216,.486,.46,.206,.24,0,.15,-.67)}}function at({bone:s,bolt:n,box:i,stud:l}){s((o,e)=>{o.position.set(-2.85+5.7*fe(0,le(1.33,(e-31)/22)),2.1,.94),o.scale.setScalar(1.21*$(e,4,71))}),n(),s((o,e)=>{o.position.set(-2.82,2.11,-.06),o.scale.setScalar($(e,0,65)),o.rotation.x=-.8}),i(4,-.51,0,0,2.41,.21,.33);for(let o of[-1,1]){for(let e=0;e<6;e++){let f=(e+.5)/6;i(e%3===0?1:4,-.73+.66*B(f*W),0,o*f*1.89,.23,.22,.464,0,o*.77*G(f*W))}l(1,-.72,0,o*1.9,.14,.13,.16)}for(let[o,e]of[[1,45],[2.34,52]])for(let f of[-1,1]){s((c,a)=>{let r=U(a,e,e+23);c.position.set(o+.87*r,2.1+f*(.87+.47*r)-r*.64,0),c.rotation.set(.16*f,.64+.35*r,-r*.92*f),c.scale.setScalar($(a,3,83))}),i(0,0,0,0,.24,1.72,1.38);for(let c of[-.61,.61]){i(1,0,.02,c,.29,1.74,.083);for(let a of[-.68,.7])l(2,-.16,a,c,.061,.061,.061)}i(1,0,f*.76,0,.28,.09,1.42)}}function nt({bone:s,stud:n}){s((i,l)=>i.scale.setScalar($(l,0,94)));for(let i=0;i<16;i++){let l=i*2.39,o=1-i/17;n(i%3?5:3,G(l)*(.32+o*.56),.19+.57*(1-o),.38+B(l)*.67,.43+o*.49,.48+1.23*o,.69,l*.15,.46,-.27*G(l))}n(5,0,.71,.22,1.01,2.24,1.46,0,.48,-.17)}function oe({bone:s,bolt:n,stud:i,rim:l},o,e){let f=e.filter(c=>o===43?c.t===4:o===46?c.t===18:o===41||o===82||c.kind===1);for(let c of f.slice(0,7)){let{t:a,dt:r,fn:d}=c;if(s((p,u)=>{let m=fe(0,le(1,(u-a)/r)),h=d(m),t=d(le(.999,m)+.001);p.position.set(...h),p.rotation.set(.24*u,.36,Ae(t[1]-h[1],t[0]-h[0])),p.scale.setScalar($(u,a-1,a+r+10)*(o===41?.81:1))}),o===41||o===82)n();else if(o===46)i(3,0,0,0,.69,.74,.59);else{let p=o===43?.5:.31;i(0,0,0,0,p,p,p),l(p*.95,.034,1);for(let u=0;u<8;u++){let m=u*W/4;i(o===43?2:1,G(m)*p,B(m)*p,0,.15,.06,.062,0,0,m)}}}}function Ie({bone:s,box:n,band:i,stud:l,rim:o},e){for(let f of e===48?[-1,1]:[-1]){if(s((c,a)=>{let r=U(a,34,57);c.position.set(f*1.56*(1-r),e===47?1:1.62+.62*r,.11),c.rotation.set(.04,.27*f,.129*a*f),c.scale.setScalar($(a,0,e===47?38:68))}),e===47){i(4,0,0,0,.96,1.31,.96,W/2);for(let c of[-.61,.62])o(.94,.057,1,0,0,c)}else{o(1.33,.102,0),o(1.23,.047,1);for(let c=0;c<12;c++){let a=c*re/12;n(4,.59*G(a),.59*B(a),0,1.27,.063,.13,0,0,a),l(0,1.43*G(a),1.43*B(a),0,.41,.13,.064,0,0,a+.36)}}l(1,0,0,.13,.26,.26,.35)}}function ct({bone:s,box:n,stud:i,rim:l,fine:o}){for(let e=0;e<5;e++){let f=2.06-.078*e;s((a,r)=>{let d=U(r,43,59);a.position.set(0,2.24-.38*d,0),a.rotation.set(e+.11*B(r*.06+e)+d*.57,0,.21*e+.41*d,"ZXY"),a.scale.setScalar($(r,4+4*e,78-1.5*e))}),l(f,.049,1),l(f-.088,.017,2);let c=o?44:22;for(let a=0;a<c;a++){let r=re*a/c,d=G(r),p=B(r);n(a%4?1:2,d*(f-.11),p*(f-.11),0,a%4?.13:.24,.038,.045,0,0,r),a%11===0&&i(1,d*f,p*f,0,.142,.142,.142)}}s((e,f)=>{e.position.set(0,2.24,0),e.rotation.z=f*.056,e.scale.setScalar($(f,13,69))}),l(.69,.069,1),l(.57,.019,2),i(0,0,0,0,.46,.46,.46);for(let e=0;e<12;e++){let f=re*e/12;i(e%2?1:2,.77*G(f),.77*B(f),0,e%2?.28:.65,.106,.1,0,0,f)}}var lt=new Map([[1,st],[24,it],[44,at],[77,nt],[91,ct],[41,oe],[43,oe],[46,oe],[82,oe],[47,Ie],[48,Ie]]);function rt({bone:s,box:n,stud:i,rim:l,band:o,fine:e},f,c,a){for(let[r,d,p,u,m]of a.slice(0,6))if(f!==24){s((h,t)=>{h.position.set(d[0],d[1],d[2]-.34),h.rotation.y=(f===1?-.61:.16)+.31*U(t,r+26,r+50),h.rotation.z=m,h.scale.setScalar(p*$(t,r,r+53))}),o(0,0,0,0,.94,.13,.94,W/2),l(.9,.061,1),l(.704,.017,2),l(.31,.038,1),i(1,0,0,.11,.286,.286,.22);for(let h=0;h<u*2;h++){let t=re*h/(u*2);n(h%2?1:2,.552*G(t),.552*B(t),.078,.41,.026,.034,0,0,t),i(1,.812*G(t),.812*B(t),.08,.054,.054,.061)}}for(let[r,d,p]of c.filter(u=>u[1][1]<.3).slice(0,9)){s((u,m)=>{let h=$(m,r,r+46);u.position.set(d[0],.022,d[2]),u.scale.set(p*h,p*h*(.5+.52*U(m,r,r+6)*(1-U(m,r+8,r+19))),p*h)});for(let u=0;u<(e?27:13);u++){let m=u*2.39996,h=.41+u%8/7;i(u%4?5:3,h*G(m),.024,h*B(m),.32,.08+.14*tt(G(7*m)),.41,m*.09,m,.24*B(m))}}}function Oe(s,n,i,l,{hits:o,wards:e,strokes:f}){let c=n.variant??n.id-3001,a=ot((n.lod||0)<2&&n.quality!=="eco"),r=c>=30&&c<=39?oe:lt.get(c);try{r?.(a,c,f),rt(a,c,o,e)}finally{for(let y of a.cache.values())y.dispose();a.cache.clear()}let{batch:d,steps:p,frames:u}=a;if(!u.length)return;let m=d.finish();for(;u.length<24;)u.push(new je);let h=ce({uniforms:{...i,frames:{value:u}},side:ae,transparent:!0,forceSinglePass:!0,depthWrite:!0,vertex:l+`
      attribute vec2 metalPart;
      uniform mat4 frames[${u.length}];
      void main(){
        vec4 mv=modelViewMatrix*frames[int(metalPart.x)]*vec4(position,1.);
        v=vec4(mv.xyz,metalPart.y);
        localStone=position;
        gl_Position=projectionMatrix*mv;
      }`,fragment:l+`
      void main(){
        vec3 n=normalize(cross(dFdx(v.xyz),dFdy(v.xyz))+1.e-8);
        vec2 uv=localStone.xy+localStone.z*vec2(.71,.32);
        float grain=noise2(uv*16.);
        float detail=noise2((uv+grain*.053)*vec2(79.,123.));
        float burnish=noise2(uv*vec2(4.,96.));
        float key=sat(dot(n,normalize(vec3(-.62,.73,.41))));
        float fresnel=pow(1.-abs(n.z),2.6);
        float rim=sat(dot(n,normalize(vec3(.71,.76,.32))));
        float spec=pow(sat(dot(n,normalize(vec3(-.53,.61,.77)))),12.);
        vec3 base=vec3(.108,.151,.22);
        if(v.w==1.)base=vec3(.48,.232,.053);
        if(v.w==2.)base=tip*.62+accent*.43;
        if(v.w==3.)base=vec3(.24,.138,.07);
        if(v.w==4.)base=vec3(.161,.064,.021);
        if(v.w==5.)base=vec3(.06,.072,.097);
        vec3 col=base*(.29+1.4*key+.56*rim)*(.56+.42*grain+.39*detail);
        if(v.w<3.)col+=mix(base,tip,.5)*(.033+.48*pow(rim,5.)+.54*fresnel+1.66*spec)*(.39+.75*burnish);
        else col+=accent*.25*rim*rim*detail+vec3(.06)*grain*grain;
        if(v.w==2.)col+=tip*.59;
        if(mode==3.)col=floor(col*8.+.39)/8.;
        gl_FragColor=vec4(col,ending());
      }`}),t=new ne(m,h);return t.name="Frontier · forged parts",t.frustumCulled=!1,t.renderOrder=4,s.add(t),y=>{for(let g of p)g(y)}}var{PI:Ve,cos:ft,sin:pt,max:de,round:dt}=Math,mt=2*Ve,ut=[1,1,.78,.62],vt=[1.64,1.22,.78,.47],ht=[[-1,-1],[1,-1],[1,1],[-1,1]],xe={position:3,coord:3,launch:4,event:4};function pe(s){return Array.from({length:s},(n,i)=>{let l=mt*i/s+Ve*.25;return[ft(l),pt(l)]})}var xt={3:pe(3),4:pe(4),5:pe(5),6:pe(6)};function yt(s,n){return function(l,o,e,f,c=0,a=54){let r=n(),d=c===4?4:c===3?3:c===1?6:5,p=s.reserve(2*d+(c===4?0:1)),{position:u,coord:m,launch:h,event:t}=s.data,y=de(.032,o[1]),g=xt[d];function v(x,w,T,F){Y(u,x,o[0],y,o[2]),Y(m,x,w,T,F),J(h,x,e[0],e[1],e[2],r),J(t,x,l,a,f,c)}for(let x=0;x<d;x++){let w=g[x],T=p+2*x,F=p+(x+1)%d*2;for(let M=0;M<2;M++){let H=c===4?1:(M?c===1?.44:.51:.93)*(.72+n()*.42),R=c===4?M:M?.74+n()*.2:n()*.09;v(T+M,w[0]*H,R,w[1]*H)}s.index.push(T,F,T+1,F,T+1,F+1),x>0&&x<d-1&&s.index.push(p,T,F,p+1,T+1,F+1)}if(c!==4){let x=p+d*2;v(x,.08,1.14,-.11);for(let w=0;w<d;w++)s.index.push(x,p+2*w+1,p+2*((w+1)%d)+1)}}}function gt(s,n){return function(l,o,e,f,c=0,a=34){let r=s.reserve(4),d=n(),p=n(),{position:u,coord:m,launch:h,event:t}=s.data,y=de(.032,o[1]);for(let g=0;g<4;g++){let v=ht[g],x=r+g;Y(u,x,o[0],y,o[2]),Y(m,x,v[0],v[1],d),J(h,x,e[0],e[1],e[2],p),J(t,x,l,a,f,c)}s.index.push(r,r+1,r+2,r,r+2,r+3)}}function wt(s,{forged:n,water:i,lod:l,random:o,strokes:e}){return function(c,a,r,d,{kind:p=0,persist:u=23,div:m=42}={}){n&&r>.065&&p<5&&p!==2&&e.push({t:c,dt:a,w:r,fn:d,kind:p}),i&&(p===0||p===4)&&(p=5,r*=2.6,u=34);let h=m<=16?ut:vt,t=de(3,dt(m*h[l])),y=o(),g=d(0),v=g;for(let x=0;x<=t;x++){let w=x/t,T=x<t?d((x+1)/t):g,F=s.reserve(2),M=T[0]-v[0],H=T[1]-v[1],R=T[2]-v[2],{position:C,coord:E,launch:P,event:O}=s.data;for(let _=0;_<2;_++){let Q=F+_;Y(C,Q,g[0],de(.032,g[1]),g[2]),Y(E,Q,w,_?1:-1,y),J(P,Q,M,H,R,p),J(O,Q,c,a,r,u)}x<t&&_e(s.index,F),v=g,g=T}}}function Re(s){let n=ee(xe),i=ee(xe),l=ee(xe);return{lines:n,flecks:i,chips:l,path:wt(n,s),puff:gt(i,s.random),solid:yt(l,s.random)}}var{PI:ye,sin:X,cos:Z,max:Le,min:bt,round:se}=Math,ie=2*ye;function zt(s,{stage:n,random:i,lod:l}){let{plus:o,ring:e,mix:f,bend:c}=n;function a(m,h,t,{x:y=0,y:g=0,z:v=.36,width:x=.17,duration:w=18,kind:T=0}={}){s(m,w,x,c(h,t,[y,g,v]),{kind:T,persist:T===1?36:23})}function r(m,h,t,y=.12,g=13,v=0){s(m,g,y,x=>f(h,t,x),{kind:v,persist:26,div:12})}function d(m,h,t,{tilt:y=0,duration:g=20,width:v=.12,kind:x=0}={}){let w=X(y),T=Z(y);s(m,g,v,F=>{let M=F*ie;return o(h,t*Z(M),t*X(M)*w,t*X(M)*T)},{kind:x,persist:31,div:66})}function p(m,h,t,y,g,{turns:v=1.7,duration:x=30,width:w=.11,kind:T=0,angle:F=0}={}){s(m,x,w,M=>e(f(h,t,M),F+M*ie*v,y+(g-y)*M),{kind:T,persist:32,div:se(46*Le(1,Math.abs(v)))})}function u(m,h,t,y=1){let g=[];for(let v=0;v<=16;v++){let x=v===0||v===16?0:y;g.push(o(f(h,t,v/16),(i()-.5)*x*.66,(i()-.5)*x*.48,(i()-.5)*x*.44))}if(s(m,10,.055*y,v=>g[bt(16,se(v*16))],{kind:3,persist:21,div:16}),l<2)for(let v=3;v<=14;v+=4){let x=g[v],w=o(x,i()*1.25-.625,i()*.8-.52,i()-.5);a(m+v*.6,x,w,{x:.19,y:-.13,z:.14,width:.026,duration:8,kind:3})}}return{arc:a,line:r,circle:d,spiral:p,zap:u}}function kt({path:s,puff:n,solid:i},{arc:l,line:o,spiral:e},f){let{variant:c,hits:a,wards:r,forged:d,prism:p,psy:u,lod:m,quality:h,random:t,stage:y}=f,{C:g,G:v,many:x,plus:w,ring:T,face:F,mix:M}=y,H=(b,z,k,S=.43,q=49)=>i(b,z,k,S,p?3:u?4:1,q);function R(b,z,k=[0,.34,0],S=1,q=14){let j=Le(2,se(q*h));for(let D=0;D<j;D++){let A=t()*ie,V=t()*S;n(b+t()*5,w(z,.17*Z(A),.12,.17*X(A)),w(k,V*Z(A),t()*.87*S,V*X(A)),(.21+.55*t())*S,1,25+t()*24)}}function C(b,z=v,k=1,S=[0,0,0]){d&&a.push([b,z,k]);let q=z[1]<.3;n(b-.6,z,[0,0,0],k*.94,2,17),n(b,z,[0,0,0],k*1.52,q?3:4,24);let j=se((q?72:62)*h*k);for(let D=0;D<j;D++){let A=t()*ie,V=t()*2-1,we=Math.sqrt(1-V*V),ue=(1+t()*6.2)*k,be=w(S,Z(A)*we*ue,(q?Math.abs(V)+.22:V+.35)*ue,X(A)*we*ue);n(b+t()*3.5,z,be,.008+t()*.023,0,12+t()*24),D%5===0&&i(b+t()*3,z,be.map(Ne=>.74*Ne),(.03+.091*t())*k,0,30+t()*24)}R(b,z,S.map(D=>.21*D),.84*k,q?16:6)}function E(b,z,k,S=1){let q=Array.from({length:15},(j,D)=>w(M(z,k,D/14),S*.23*(t()-.5),0,S*.32*(t()-.5)));s(b,13,.057*S,j=>q[se(j*14)],{kind:2,persist:49,div:14});for(let j=2;j<13;j+=4)R(b+j,q[j],[0,.27,0],.67*S,5),m<2&&o(b+j,q[j],w(q[j],.64*S*(t()-.5),0,.8*S*(t()-.5)),.029,9,2)}function P(b,z=v,k=1){C(b,z,k),x(7,S=>E(b+2,z,T(z,S+.22*t(),k*(.98+t())),.82*k))}function O(b,z=g,k=1.64,S=6,q=0){d&&r.push([b,z,k,S,q]),x(S,(j,D)=>{let A=F(z,j+q,k,-.21),V=F(z,j+ie/S+q,k,-.21);o(b+2*D,A,V,.059,10,1),o(b+D,z,A,.107,12,4),l(b+D+6,A,V,{z:.7,width:.105,duration:11,kind:4})}),n(b+6,z,[0,0,0],k,4,36)}function _(b,z,k,S=1){o(b,z,k,.38*S,13),x(7,q=>l(b,z,k,{x:.66*Z(q)*S,y:.75*X(q)*S,z:.47*X(q),width:.043*S,duration:17,kind:3})),C(b+15,k,S)}let Q=(b,z,k,S=1.05,q=25)=>s(b,q,.082,j=>{let D=M(z,k,j),A=j*4*ye,V=S*X(ye*j);return w(D,.1*V*Z(A),V*X(A),V*Z(A))},{kind:1,persist:31,div:76}),K=(b,z,k,S,q=1)=>x(3,j=>e(b,z,w(z,0,k),.23,S,{turns:q*1.6,duration:38,width:.14,angle:j}));function I(b,z,k,S=20){o(b,z,k,.09,S,2);for(let q=0;q<7;q++)R(b+S*q/7,M(z,k,q/7),[0,.62,0],.7,5)}return{rock:H,dust:R,hit:C,fissure:E,burst:P,wall:O,roar:_,lasso:Q,eddy:K,slide:I,panel:(b,z,k=3)=>{(c!==44||!d)&&i(b,z,[0,k,0],.82,1,60)}}}function Be(s,n){let{path:i,puff:l,solid:o}=s,e=zt(i,n),{arc:f,line:c,circle:a,spiral:r,zap:d}=e,p=kt(s,e,n);return{...n.stage,path:(u,m,h,t,y=0,g,v)=>i(u,m,h,t,{kind:y,persist:g,div:v}),arc:(u,m,h,t=0,y,g,v,x,w)=>f(u,m,h,{x:t,y,z:g,width:v,duration:x,kind:w}),line:c,circle:(u,m,h,t=0,y,g,v)=>a(u,m,h,{tilt:t,duration:y,width:g,kind:v}),spiral:(u,m,h,t,y,g=1.7,v,x,w,T)=>r(u,m,h,t,y,{turns:g,duration:v,width:x,kind:w,angle:T}),zap:d,puff:l,solid:o,...p,random:n.random}}var{PI:te,cos:me,sin:L,abs:St,min:Ge,max:We,hypot:$e,round:He}=Math,Qe=2*te;function qt({path:s,puff:n,solid:i},{water:l,element:o,strokes:e,fine:f,quality:c,random:a,stage:r}){let d=o==="Earth",p=o==="Fire",{plus:u}=r,m=Ge(e.length,f?36:20);for(let h=0;h<m;h++){let{t,dt:y,w:g,fn:v,kind:x}=e[h],w=v(0),T=v(1),F=$e(...T.map((C,E)=>C-w[E])),M=We(4,He(c*(l?57:p?26:x===1?10:17))),H=a()*Qe;for(let C=0;C<M;C++){let E=(C+a())/M,P=v(E),_=v(Ge(1,E+.02)).map((N,b)=>N-P[b]),Q=1/We(.005,$e(..._)),K=a()*2.2+.65,I=_.map((N,b)=>N*Q*K+(a()-.5)*(l?4.6:2.1)+(b===1?l?2.54:p?2.1:1.13:0));n(t+E*y,P,I,(.013+.023*a())*(l?1.57:1),l?5:0,15+a()*18),C%5===0&&n(t+E*y,P,I.map(N=>N*.18),.18+.31*a(),1,18+a()*17),d&&C%6===0&&i(t+E*y,P,I,.046+.077*a(),0,26)}if(F<.7||x===1)continue;let R=l?.65:p?.48:.12+g*.91;s(t+1,y*1.07,R,C=>u(v(C),0,.09*L(C*8+H),-.047),{kind:l?5:6,persist:28,div:30});for(let C=0;C<(l?5:f?2:1);C++){let E=H+C*2.39;s(t+a()*4,y+a()*2,.019+a()*.048,P=>{let O=P*8+E,_=R*(.32+.24*L(P*te))*L(P*te);return u(v(P),me(O)*_,L(O)*_,me(O)*_)},{kind:l?5:7,persist:28,div:28})}}}function Tt({path:s,puff:n},i,{hits:l,fine:o,random:e,stage:f}){let{ring:c,plus:a}=f;for(let[r,d,p]of l){if(d[1]<.3){n(r,d,[0,0,0],p*2.23,6,47);for(let u=0;u<(o?10:5);u++){let m=u*2.39996;i(r+2,c(d,m,p*.58),[1.9*me(m),.25,1.9*L(m)],p*.69,3)}}for(let u=0;u<(o?16:8);u++){let m=u*2.4,h=p*(.72+e()*1.34),t=h*me(m),y=d[1]<.3?St(h*L(m)):h*L(m);s(r+e()*3,9+e()*8,.02+.07*e(),g=>a(d,g*t,g*y+.38*L(te*g),.62*g*L(m*7)),{kind:7,persist:16,div:12})}}}function Mt({path:s,puff:n},i,{quality:l,random:o,stage:e}){let{both:f}=e;f(c=>{for(let a=0;a<7;a++){let r=a*.34+c*.32;s(23+a*1.64,34,.64-a*.052,d=>[c*(.12+3.41*d+.6*L(te*d)),2.29*(1-d)+.28+L(te*d)*(1.14+.95*L(r+4*d)+.18*c),1.33*d+.31*a+.53*L(d*Qe+r)],{kind:5,persist:39,div:59});for(let d=0;d<He(31*l);d++){let p=o(),u=c*(1.2+o()*2.93);n(25+a+p*22,[c*(.22+p*2.43),2.13-p*1.62,1.12+p],[u,1.86+o()*4.25,o()*2],.013+.063*o(),5,42)}}i(39,[c*1.67,.24,1.21],[c*1.6,1.13,.34],1.29,28),n(49,[c*2,.13,1.34],[0,0,0],2.42,3,44)})}function Ue(s,n,i){qt(s,i),Tt(s,n,i),i.variant===77&&Mt(s,n,i)}var jt=[`
    float f=sat(age),id=launch.w,size=event.z;
    vec3 axis=launch.xyz;
    vec3 q=coord;
    localStone=coord;
    if(event.w<.5){
      float dt=f*event.y*.025;
      q.y=(q.y-.5)*(1.61+id);
      q.xz=rotate2(id*5.79+dt*9.)*q.xz;
      q.yz=rotate2(dt*4.68+id*8.)*q.yz;
      p+=axis*dt;
      p.y-=5.64*dt*dt;
      if(p.y<.0)p.y=.12*abs(p.y);
      p.xz+=gust*.015*dt;
      p+=q*size*(1.-smoothstep(.58,1.,f));
    }else{
      vec3 k=normalize(axis+vec3(.001,.001,0.));
      vec3 h=normalize(cross(k,abs(k.z)<.88?vec3(0,0,1):vec3(1,0,0)));
      vec3 b=cross(h,k);
      float u=smoothstep(0.,.29,f)*(1.-smoothstep(.71,1.,f));
      if(event.w>3.5){
        q.y=(q.y-.5)*1.41;
        q.yz=rotate2(id*2.7+time*1.1)*q.yz;
        q.xz=rotate2(id*2.4+time*.94)*q.xz;
        p+=q*size*u+axis*(u+.04*sin(7.*time+id));
      }else{
        p+=(q.y*axis+(h*q.x+b*q.z)*size)*u;
      }
    }
    vec4 mv=modelViewMatrix*vec4(p,1.);
    v=vec4(p,f);l=vec4(event.w,id,q.y,q.x);
  `,`
    vec3 n=normalize(cross(dFdx(v.xyz),dFdy(v.xyz))+vec3(.0000001));
    float face=.51+.47*dot(n,normalize(vec3(.29,.83,.44)));
    // Bind fracture and colour detail to a shard's unrotated coordinates.
    vec2 uv=localStone.xy+localStone.z*vec2(.47,.68)+l.y*5.;
    float grain=noise2(uv*8.);
    #if FORCE_DETAIL
      float dust=noise2(uv*32.+grain);
      grain=mix(grain,dust,.36);
    #endif
    float edge=pow(1.-abs(n.z),4.);
    float outline=smoothstep(.72,1.08,l.z);
    float hot=.5*exp(-5.*v.w)+.78*outline+.17*edge;
    vec3 col=mix(vec3(.055,.041,.032),dusk,.48)*(.3+face*grain*2.7)+hue(hot,l.y)*hot;
    #if FORCE_DETAIL
      float seam=abs(noise2(uv*4.+grain*.61)-.53);
      float vein=1.-smoothstep(.005,.028+fwidth(seam),seam);
      col+=(accent*.56+tip*.18)*vein*(.13+outline+.8*exp(-6.*v.w));
      col*=.83+.41*dust;
    #endif
    if(family>.5||mode>1.5)col=hue(.1+face*.49+.21*hot,l.y)*(.45+face+outline)+tip*outline*.79;
    if(family==1.){
      float tone=face*.63+.26*l.z+.18*l.y;
      vec3 base=mix(dusk,accent,.19+.76*smoothstep(.12,.67,tone));
      base=mix(base,tip,.74*step(.763,l.y)*smoothstep(.26,.65,tone));
      float glint=1.-smoothstep(.0,.038,abs(l.z+l.w*.3+fract(v.w*1.41+l.y)-1.12));
      base*=.87+.28*smoothstep(.35,.52,grain);
      col=base*(.52+tone+.31*step(.47,tone))+tip*(1.71*outline+.39*glint);
    }
    if(family>1.5){
      vec3 tint=hue(.17+.5*face,l.y*3.1);
      vec3 cube=abs(localStone-vec3(0.,.5,0.))*vec3(1.414,2.,1.414);
      float ridge=max(min(cube.x,cube.y),min(cube.z,max(cube.x,cube.y)));
      float rim=smoothstep(.93-fwidth(ridge),1.,ridge)*step(3.5,l.x);
      col=tint*(.16+.86*face)*(.8+.34*grain)+tip*(.58*edge+.23*outline+.87*rim);
    }
    if(mode>2.5)col=mix(dusk,accent,step(.46,face))+.51*tip*step(.77,face);
    float opacity=smoothstep(.0,.024,v.w)*(1.-smoothstep(.91,1.,v.w));
  `],Ct=[`
    age=(phase-event.x-event.y*coord.x)/event.w;
    float f=sat(age),s=coord.z;
    float w=event.z*coord.y*(1.-.43*f);
    if(mode<2.&&launch.w!=1.)w*=1.33;
    if(mode==3.)w*=1.33;
    if(mode==2.)w*=1.16;
    if(mode==0.)w*=.83;
    if(launch.w!=2.){
      p.xz+=gust*.026*f*f;
      p.y+=f*.18*strength*sin(9.*coord.x+s*19.+time);
    }
    vec4 mv=modelViewMatrix*vec4(p,1.);
    vec3 tangent=mat3(modelViewMatrix)*launch.xyz;
    vec2 side=vec2(-tangent.y,tangent.x);
    mv.xy+=w*length(modelViewMatrix[0].xyz)*side/max(.0001,length(side));
    v=vec4(coord,age);l=vec4(launch.w,w,event.y,event.z);
  `,`
    float u=v.x,x=v.y,s=v.z,f=sat(v.w);
    if(v.w<-.028||v.w>=1.)discard;
    vec2 p=vec2(12.*u-time*4.,x*4.+s*33.);
    float noise=noise2(p);
    #if FORCE_DETAIL
      noise=mix(noise,noise2(p*vec2(2.4,3.8)+noise),.32);
    #endif
    float signedDist=x+strength*(noise-.5)*.25;
    float width=abs(signedDist);
    float aa=min(.42,.52*fwidth(signedDist));
    float life=smoothstep(-.028,.002,v.w)*(1.-smoothstep(.27,1.,f));
    float head=exp(-19.*f);
    float center=exp(-6.*width/(1.+aa*2.)) / (1.+aa);
    float masks=1.-smoothstep(.16,.96,width);
    float fade=smoothstep(0.,.12,u)*(1.-smoothstep(.84,1.,u));
    float glare=masks*(.21+.53*noise)+center+head*.34;
    vec3 col=hue(glare,s)*(1.+2.06*center+head)+accent*.46*exp(-29.*abs(width-.54));
    float opacity=life*masks*(.68+noise)*(.23+.77*fade);
    if(l.x==1.){
      float d=length(vec2((fract(u*19.)-.5)*2.,x));
      float bevel=abs(d-.65);
      float chain=1.-smoothstep(.12,.29+min(.24,fwidth(d)),bevel);
      col=mix(dusk,mix(tip,accent,.54),chain)*(.34+noise)+tip*(head+chain*exp(-12.*abs(bevel-.11)));
      opacity=life*masks*(.62+chain);
    }else if(l.x==2.){
      col=mix(vec3(.013,.009,.007),accent*1.42,exp(-8.*width)*(1.-smoothstep(.0,.64,f)));
      opacity=life*(1.-smoothstep(.41,.94,width));
    }else if(l.x==3.){
      col=hue(glare,s)*2.21+tip*center;
    }else if(l.x==4.){
      col=mix(dusk,accent*(.8+head),.17+noise*.54+center*.38);
      opacity=life*masks;
    }
    #if FORCE_DETAIL
      // Separate bright capillaries move at the two margins. The narrow
      // filament fades into the broader scattering lobe as pixels shrink.
      if(l.x==0.||l.x>2.5){
        float hair=width-.47-.14*sin(16.*u+s*13.-time*6.)-.26*(noise-.5);
        float fiber=exp(-abs(hair)*39./(1.+6.*aa))/(1.+5.*aa);
        float flake=noise2(vec2(u*19.-time*3.,x*21.+s*39.));
        float cut=1.-smoothstep(.31,.88,f+.38*width-.32*flake);
        col+=(accent*.53+tip*(.26+flake))*fiber*(.4+fade);
        opacity*=.41+.36*cut+.4*flake;
        opacity+=life*masks*fiber*.58;
      }
    #endif
    if(family==1.)col+=tip*smoothstep(.69,.85,noise)*.61;
    if(family==0.&&l.x==0.)col*=.72;
    if(family>1.5)col+=hue(s,u)*(.23+.2*sin(23.*x+time*9.)*(1.-sat(3.*aa)));
    if(l.x==5.){
      vec2 uv=vec2(8.*u-time*3.,x*1.62+s*19.);
      float eddy=noise2(uv);
      float sheet=noise2(uv*vec2(2.4,3.8)+eddy*3.1+time);
      float lace=noise2(uv*vec2(4.,13.)+sheet*1.9);
      float rim=abs(width-.53-.52*(eddy-.5));
      float bubbles=smoothstep(.43,.88,sheet*.64+lace*.54)*exp(-6.*rim);
      float cap=exp(-19.*rim)*(.34+.68*sheet);
      col=mix(dusk*.81,accent*.79,sheet*.54+.35*eddy)+tip*(bubbles+.47*cap+.23*head);
      opacity=life*masks*(.48+.38*sheet+.69*cap);
    }else if(l.x==6.){
      float torn=noise2(vec2(u*5.-time,x*2.+s*9.)+noise*.92);
      col=mix(dusk,accent,.19+.42*noise)*(.71+torn);
      opacity=life*fade*masks*smoothstep(.19,.79,torn)*.77;
    }else if(l.x==7.){
      col=mix(accent,tip,.36+center)*1.62;
      opacity=life*masks*fade*(.56+.61*noise);
    }
    if(mode==0.){
      col=mix(col,vec3(.86,.76,.65),.34)*.83;
      opacity*=.41+.6*noise;
    }else if(mode==2.){
      float bristles=pow(.5+.5*sin(x*26.+noise*7.),4.);
      opacity*=.68+.54*bristles;col+=accent*bristles*.44;
    }else if(mode==3.){
      col=mix(dusk,mix(accent,tip,step(width,.19)),step(width,.64));
      opacity=life*(1.-smoothstep(.79,.88,width));
    }
  `],Ft=[`
    float f=sat(age),s=coord.z,role=event.w;
    float dt=f*event.y*.026;
    float size=event.z;
    if(role<.5||role==5.){
      p+=launch.xyz*dt;
      p.y-=dt*dt*4.12;
      if(p.y<.0)p.y=-p.y*.19;
      p.xz+=gust*dt*dt*.03;
    }else if(role<1.5){
      p+=launch.xyz*(1.-exp(-3.*f));
      p.xz+=gust*f*f*.103;
      p.y=max(.064,p.y+.33*f);
      size*=.48+f;
    }else if(role>2.5){
      size*=.18+.91*(1.-pow(1.-f,3.));
      if(role<3.5||role==6.)p.xz+=coord.xy*size;
    }
    vec4 mv=modelViewMatrix*vec4(p,1.);
    float scale=length(modelViewMatrix[0].xyz);
    vec2 q=coord.xy;
    if(role<.5||role==5.){
      vec2 velocity=(mat3(modelViewMatrix)*(launch.xyz-vec3(0.,dt*8.24,0.))).xy;
      vec2 axis=normalize(velocity+vec2(.0001));
      mv.xy+=(vec2(axis.y,-axis.x)*q.x*size+q.y*axis*(.02+.016*length(velocity)))*scale;
    }else if(role<2.5||role==4.)mv.xy+=size*scale*q;
    v=vec4(q,s,f);l=vec4(role,launch.w,0.,0.);
  `,`
    float d=length(v.xy),f=v.w,s=v.z;
    vec3 col=hue(.61+s*.35,s);
    float opacity=1.-smoothstep(.22,1.,f);
    if(l.x==6.){
      float rough=noise2(v.xy*11.+s*8.)-.5;
      float a=atan(v.y,v.x+.00001)*1.751+.38*rough;
      float crack=abs(fract(a)-.5)*d;
      float taper=1.-smoothstep(.57,.97,d+rough*.25);
      float heat=exp(-109.*crack)*(1.-smoothstep(.04,.68,f));
      col=vec3(.012,.008,.006)+accent*1.8*heat;
      opacity=taper*(.38+.76*exp(-41.*crack))*(1.-smoothstep(.54,1.,f));
    }else if(l.x==5.){
      float rim=exp(-13.*abs(d-.74));
      col=accent*.55+tip*(.65*rim+1.6*exp(-7.*length(v.xy-vec2(.26,.33))));
      opacity*=1.-smoothstep(.51,.91,d);
    }else if(l.x<.5){
      col*=1.23+2.7*(1.-f);
      opacity*=1.-smoothstep(.03,.93,d);
    }else if(l.x<1.5){
      vec2 p=rotate2(s*5.+.41*time)*v.xy+63.*s;
      float cloud=noise2(3.*p+f);
      #if FORCE_DETAIL
        cloud=.51*cloud+.29*noise2(7.*p-f+cloud)+.2*noise2(18.*p+cloud*.8+f);
      #endif
      opacity*=smoothstep(.0,.16,f)*smoothstep(.01,.65,1.-d+.84*(cloud-.5))*.46;
      col=mix(dusk,accent,.08+.39*cloud)*(.42+.51*cloud)+vec3(.056);
      if(mode==3.)opacity=step(.24,opacity)*.61;
    }else if(l.x<2.5){
      float streak=exp(-87.*abs(v.y))*exp(-3.*abs(v.x));
      opacity*=exp(-4.83*d)+.68*streak;
      col=(2.51+4.31*exp(-7.*d))*hue(.82,s);
      #if FORCE_DETAIL
        vec2 ray=v.xy/max(.002,d);
        float spray=pow(noise2(ray*15.+s*7.),4.)*exp(-5.*d);
        opacity+=spray*(1.-f)*.7;
      #endif
    }else{
      float w=abs(d-.79+.14*(noise2(v.xy*9.+s*7.)-.5));
      col=hue(.31+.57*exp(-24.*w),s);
      opacity*=(.28*exp(-9.*w)+.75*exp(-59.*w))*(1.-f);
      #if FORCE_DETAIL
        float lace=abs(d-.68+.13*(noise2(v.xy*16.+s+f)-.5));
        float veil=exp(-24.*lace)*(1.-f);
        col+=accent*.73*veil;opacity+=.31*veil;
      #endif
    }
    if(mode==3.&&l.x<.5)opacity=step(.3,opacity);
    opacity*=1.-smoothstep(.81,1.,d);
  `];function Xe(s){let n=`
    #define FORCE_DETAIL ${s?1:0}
    uniform vec3 dusk,accent,tip;
    uniform float time,phase,strength,mode,family;
    uniform vec2 gust;
    varying vec4 v,l;
    varying vec3 localStone;
    float hash12(vec2 p){
      vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
      a+=dot(a,a.yzx+33.33);
      return fract((a.x+a.y)*a.z);
    }
    float noise2(vec2 p){
      vec2 f=fract(p),k=floor(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash12(k),hash12(k+vec2(1,0)),f.x),mix(hash12(k+vec2(0,1)),hash12(k+1.),f.x),f.y);
    }
    ${De}
    float ending(){return 1.-smoothstep(86.,100.,phase);}
    mat2 rotate2(float a){float co=cos(a),si=sin(a);return mat2(co,si,-si,co);}
    vec3 metal(float f){return mix(dusk,accent,sat(f*1.6)) + tip*pow(sat(f),5.);}
    vec3 hue(float f,float offset){
      vec3 pal=metal(f);
      if(family>1.5)pal=mix(pal,.56+.52*cos(6.283*(f+.22*offset+time*.21+vec3(.0,.32,.67))),.53);
      if(family==1.)pal=mix(pal,mix(accent,tip,step(.66,f)),.27);
      return max(vec3(0.),pal);
    }
  `;function i([l,o],e=!1){return{vertex:n+`
      attribute vec3 coord;
      attribute vec4 launch,event;
      void main(){
        float age=(phase-event.x)/max(.001,event.y);
        vec3 p=position;
        `+l+`
        gl_Position=projectionMatrix*mv;
        // A ribbon interpolates age across each triangle. Clip only entire
        // particles; moving a single ribbon vertex would stretch its trail.
        ${e?"":"if(age<0.||age>1.)gl_Position=vec4(3.,3.,1.,1.);"}
      }`,fragment:n+`
      void main(){
        `+o+`
        if(opacity<.003)discard;
        gl_FragColor=vec4(col,sat(opacity)*ending());
      }`}}return{shared:n,chips:i(jt),lines:i(Ct,!0),flecks:i(Ft)}}var Ye=Xe(!0),Ze=Xe(!1);var{max:Je,min:Ke}=Math;function ge(s,n,i,l,{label:o,order:e,depthWrite:f=!1}){if(!i.index.length)return;let c=i.finish(),a=ce({uniforms:n,side:ae,transparent:!0,depthWrite:f,forceSinglePass:!0,...l}),r=new ne(c,a);r.name=o,r.renderOrder=e,r.frustumCulled=!1,s.add(r)}function Et(s,n,{prism:i,psy:l}){let o=s.variant??s.id-3001,e=!i&&!l,f=e&&s.element==="Water",c=[],a=[],r=[],d=Je(0,Ke(3,s.lod|0)),p=s.style==="toon",u=s.style==="stylized",m=s.style==="natural",h=d<2&&s.quality!=="eco",t=(s.density??1)*(p?.56:u?.74:m?.92:1)*(s.quality==="eco"?.72:1),y=ze(s.seed),g=ke(),v={variant:o,forged:e,water:f,prism:i,psy:l,lod:d,fine:h,quality:t,random:y,stage:g,hits:c,wards:a,strokes:r},x=Re(v),w=Be(x,v);return(n||Se)(o,{...w}),e&&Ue(x,w.dust,{...v,element:s.element}),{batches:x,fine:h,contacts:e?{hits:c,wards:a,strokes:r}:null,real:m,ink:p,paint:u}}function Zt(s,n,i,{prism:l=!1,psy:o=!1}={}){let{batches:e,fine:f,contacts:c,real:a,ink:r,paint:d}=Et(n,i,{prism:l,psy:o}),p=v=>({value:v}),[u,m,h]=n.colors.map(v=>new Ce(v)),t={dusk:p(u),accent:p(m),tip:p(h),gust:p(new Te),time:p(0),phase:p(0),strength:p(n.turbulence??1),mode:p(a?0:r?3:d?2:1),family:p(l?1:o?2:0)},y=f?Ye:Ze,g=c&&Oe(s,n,t,y.shared,c);return ge(s,t,e.chips,y.chips,{label:"Frontier · material fragments",order:3,depthWrite:!0}),ge(s,t,e.lines,y.lines,{label:"Frontier · ribbons and chains",order:6}),ge(s,t,e.flecks,y.flecks,{label:"Frontier · pressure sparks and ash",order:8}),(v,x=0,w=0)=>{t.time.value=v,t.phase.value=100*Je(0,Ke(1,v/n.duration)),g&&g(t.phase.value),t.gust.value.set(x,w)}}export{Zt as a};
