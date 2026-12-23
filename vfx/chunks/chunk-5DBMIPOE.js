import{a as bo,b as L,c as Y}from"./chunk-OL4LW6HG.js";import{b as _o}from"./chunk-RRC7HRDS.js";import{d as wo}from"./chunk-NILJDG6C.js";import{J as Oo}from"./chunk-2IJQVXZP.js";import{D as So,O as Bo,da as Co,f as Io}from"./chunk-NWZ6C47M.js";import{a as Vo}from"./chunk-Z6D47EXR.js";var{PI:ko,sin:D,cos:io,max:A,min:Ro,hypot:Lo,floor:Yo}=Math,no=2*ko,Wo=[0,0,0];function Zo(m,f){return function(s,a,e,i,o,{style:t,color:c=1}){let u=m.reserve(4),r=f(),{position:l,flight:g,trail:x,parcel:y}=m.data;for(let k=0;k<4;k++){let _=u+k;L(l,_,s[0],s[1],s[2]),Y(g,_,a[0],a[1],a[2],e),Y(x,_,k%2*2-1,k>1?1:-1,i,o),L(y,_,r,t,c)}wo(m.index,u)}}function jo(m,f,n,s,a){let{width:e,scale:i,phase:o,begin:t,life:c,salt:u,tone:r,drift:l,glint:g}=a;for(let x=0;x<2;x++){let y=f+x;L(m.position,y,n[0],n[1],n[2]),Y(m.pathN,y,s[0],s[1],s[2],e*(x?1:-1)*i),Y(m.record,y,o,t,c,u),L(m.tint,y,r,l,g)}}function Fo(m,{detail:f,domain:n,water:s,main:a}){let e=Vo(m.seed??m.id),i=()=>e()*2-1;e();let o=m.scaleTag==="small"?.81:m.scaleTag==="medium"?.924:1,t=(m.density??1)*(m.quality==="eco"?.65:1),c=bo({position:3,pathN:4,record:4,tint:3}),u=bo({position:3,flight:4,trail:4,parcel:3}),r=Zo(u,e),l=0,g=1,x=1,y=0,k=([v,w,b=0])=>[(v*x-w*y)*o,A(.04,2.46+(v*y+w*x)*o),b*o];function _(v,w=1,b=.36,M=1){let P=k(v),N=l+b*g;r(P,Wo,N-.055*g,.55*g,w,{style:M}),M===1&&r(P,Wo,N-.055*g,.38*g,w*1.76,{style:6})}function I(v,w=58,b=0,M=.33,P=1.6){let N=k(v),h=l+M*g,R=A(3,Yo(w*t));for(let V=0;V<R;V++){let $=e()*no,S=(.27+.94*e())*P,W=[S*io($),S*D($)*(b===2?.52:1)+(b===2?1.26:0),S*i()],to=h+g*e()*.19,K=g*(.38+.53*e()),ao=b===3?.17+e()*.34:b===2?.035+.071*e():.008+.017*e();r(N,W,to,K,ao,{style:b,color:e()})}}function J(v,w=.2,b=0,M=0,{segments:P=46,drift:N=0,glint:h=1}={}){let R=w>.195&&P>=22&&!n?1.31:1,V=A(P>=36?16:3,Math.ceil(f*P*R)),$=c.count,S=[];for(let q=0;q<=V;q++)S.push(k(v(q/V)));let W=e(),to=l+M*g,K=A(.08,g*(1-M*.55)),ao=t*.008/R*(.56+Ro(2,w*7)),mo=e(),Jo=c.reserve((V+1)*2),qo={width:w,scale:o,phase:0,begin:to,life:K,salt:W,tone:b,drift:N,glint:h*(m.glintScale??1)},eo=[0,0,0];for(let q=0;q<=V;q++){let uo=S[A(0,q-1)],To=S[q],go=S[Ro(V,q+1)],Po=q/V,xo=go[0]-uo[0],po=go[1]-uo[1],yo=go[2]-uo[2],F=1/A(1e-4,Lo(xo,po,yo));if(eo[0]=xo*F,eo[1]=po*F,eo[2]=yo*F,qo.phase=Po,jo(c.data,Jo+2*q,To,eo,qo),q<V&&wo(c.index,$+2*q),mo+=ao*(.67+1/F*12)*18,mo>=1){mo-=1;let vo=e()*.75+.18,Ko=[F*xo*vo+i()*.44,F*po*vo+i()*.46+.17,F*yo*vo+i()*.51],No=s&&m.element==="Water"&&q%2===0?4:n&&q%5===0?2:0;r(To,Ko,to+K*(.04+Po*.42),K*(.26+e()*.43),(.008+.019*e())*(No===2?2.45:1),{style:No,color:e()})}}}function B(v,w,b=.09,M=1,P=0,N=0){J(h=>[v[0]+(w[0]-v[0])*h,v[1]+(w[1]-v[1])*h+N*D(h*ko),v[2]+(w[2]-v[2])*h],b,M,P,{segments:12})}function co(v,w,b,M=.088,P=1,{lag:N=0,x:h=0,y:R=0,tilt:V=0,phi:$=0}={}){J(S=>{let W=$+S*no;return[h+v*io(W),R+w*D(W),b+V*D(W)]},M,P,N,{segments:66,drift:.08})}function oo(v,w){for(let b=0;b<v;b++)w(no*b/v,b)}function Go(v,w,b,M=.08,P=1){let N=h=>[w*D(h),w*io(h),.32*D(2*h)];oo(v,(h,R)=>B(N(h),N(h+no/v),M,P,b+R*.13/v))}function Ho(v,w,b){l=v,g=w;let M=b*ko/180;x=io(M),y=D(M)}return{tools:{stroke:J,line:B,ellipse:co,radial:oo,polygon:Go,burst:I,flash:_,random:e,jitter:i,particle:r,spin:k,main:a,emission:t,get start(){return l},get span(){return g}},lines:c,sparks:u,select:Ho,unrotate(){x=1,y=0}}}var{PI:z,cos:p,sin:d,pow:ot,abs:so,max:Do,floor:tt}=Math,T=2*z;function lo({flash:m,main:f,stroke:n},s){let a=s==="scoop"?-1:1,e=s==="arc"?-.42:s==="bell"?.43:s==="hook"?2.17:1.04,i=s==="arc"?3.76:s==="hook"?5.15:s==="bell"?2.5:3.37,o=(t,c)=>{let u=e+i*t,r=(s==="hook"?3-1.9*t:3.14)+c*.16;return[a*r*p(u),a*(1.85+c*.18)*d(u)-.36*a,-1.13+2.55*t+.27*c]};n(t=>o(t,0),s==="hook"?.43:.62,0,0,{segments:73,drift:-.28});for(let t of[1,-1,2])n(c=>o(c,t),t===1?.061:.028,1,.05*so(t),{segments:62});if(m(o(.68,0),.81,.36),f)for(let t=0;t<4;t++)n(c=>{let[u,r,l]=o(c,-1.7-t*.59);return[u+.18*d(12*c+t),r+.24*p(7*c+t),l-.48]},.051,t%2,.11+t*.05,{segments:53,drift:-.29,glint:.57})}function Z({burst:m,jitter:f,line:n},s){let a=s==="fall"||s==="reed",e=s==="fall"?-1:1,i=a?[.35,-e*2.39,-1.14]:[-3.73,-.25,-.68],o=a?[-.15,e*2.75,.95]:[3.63,.37,.52];n(i,o,s==="line"?.058:s==="dart"?.18:s==="slice"?.34:.27,0,0,a?0:-.16);for(let c=0;c<4;c++)n([i[0]+f()*.3,i[1]+f()*.47,i[2]+f()*.68],o,.025,1,.05*c,f()*.28);s==="dart"&&m([1.98,.25,.3],63,0,.4),s==="fall"&&m(o,72,2,.48)}function zo({flash:m,stroke:f},n){for(let s of[-1,1]){let a=n==="fork"?[0,0,0]:[s*2.89,n==="cross"?2.2:-1.6,-1],e=[(n==="cross"?-1:1)*s*2.6,n==="cross"?-2.17:1.91,.7];f(i=>[a[0]+(e[0]-a[0])*i-s*d(z*i)*(n==="twin"?2.27:.66),a[1]+(e[1]-a[1])*i,2*i-.86],.31,0,s===1?.19:0)}m([0,.05,.31],1.7)}function ro({ellipse:m,line:f,polygon:n,radial:s},a){let e=a==="tri"?3:a==="square"?4:a==="polygon"?7:6;n(e,2.27,0,.12),n(e,2.01,.07,.042),a==="seal"&&(m(1.7,1.7,0,.061),n(3,1.35,.17,.13,0),s(28,i=>f([1.84*p(i),1.84*d(i),0],[2.12*p(i),2.12*d(i),0],.024,1,.25)))}function et({stroke:m}){for(let f=0;f<6;f++)m(n=>[3.51*n-1.76,.45*d(n*6+f*.36)-1.04+f*.28,.84+.16*d(z*n)],.092,f%2,.019*f,{segments:51,drift:.068,glint:.59})}function it({line:m,radial:f}){for(let n of[-1.23,1.23])f(4,(s,a)=>{let e=i=>[2.26*p(i+.785),2.26*d(i+.785),n];if(m(e(s),e(s+z/2),.086,1,.05*a),n<0){let i=e(s);m(i,[i[0],i[1],-n],.126,0,.19)}})}function E({burst:m,ellipse:f},n){let s=n==="floor"?2:n==="pool"?6:n==="roar"?4:5;for(let a=0;a<s;a++){let e=a/s,i=n==="invert"?2.76-e*2.43:n==="pool"?1.36+e*1.05:n==="floor"?2.9-e*.88:1+2.39*e;if(n==="invert"||n==="waves")f(i,i*.75,0,.112-e*.08,1,{lag:.36*e,tilt:.93,phi:a});else{let o=n==="press"?2.36-e*5.2:n==="lift"?e*5.6-2.22:n==="roar"?-.52-.6*e:-2.34+.1*e;f(i,.073+e*.13,0,.082+e*.13,n==="pool"?2:a%2,{lag:.36*e,y:o,tilt:i*.84,phi:a})}}n==="roar"&&m([0,-.64,0],120,0,.28,3.8)}function G({line:m,radial:f,random:n,stroke:s},a){if(a==="dome")f(12,(e,i)=>s(o=>[2.43*p(e)*d(o*z/2),2.1*p(o*z/2)*2-2.26,2.43*d(e)*d(o*z/2)],.077,i%2,i*.012));else if(a==="gate"){for(let e of[-1,1])m([e*2,-2.36,0],[e*2,2.3,-.48],.36,0),m([e*1.74,-2.36,.1],[e*1.74,2.26,-.33],.069,1,.09);m([-2.83,2.06,0],[2.83,2.06,0],.21,0,.27,-.29),m([2.6,1.42,0],[-2.6,1.42,0],.095,1,.31)}else if(a==="ribs")for(let e=0;e<5;e++)for(let i of[-1,1])s(o=>[i*(.14+(2.5-.19*e)*d(o*z*.93)),e*.61-1.42-.86*o,-1.2+2.4*o],.178,0,.048*e);else{let e=a==="bars"?8:18;for(let i=0;i<e;i++){let o=5*(i/(e-1)-.5);a==="bars"?m([o,-2.24,0],[o,2.14,-.38],.115,1,i*.027):s(t=>[o+.34*d(t*7+i*.31),2.37-t*4.68,.78*d(o*1.8+t*4)],.18,2,.23*n())}}}function Q({burst:m,ellipse:f,flash:n,line:s,radial:a,stroke:e},i){if(i==="mirror")for(let o of[-1,1])f(1.33,1.57,.14,.155,0,{lag:o>0?.12:0,x:1.51*o,y:.13*o,tilt:o*.72}),f(1.44,1.76,.04,.039,1,{lag:.06,x:1.51*o,y:.13*o,tilt:o*.72});else if(i==="eye"){for(let o of[-1,1])e(t=>[6*t-3,o*1.41*d(t*z),.45*p(z*t)],.19,0);f(.91,.91,0,.13,1,{lag:.08}),f(.28,.65,.15,.25,2,{lag:.16})}else if(i==="orb"||i==="hole"){let o=i==="hole";for(let t=0;t<8;t++){let c=t/8*z;e(u=>[d(u*T)*p(c)*1.44,p(u*T)*1.46,d(c)*d(u*T)*1.44],o?.47:.087,o?2:1,t*.023,{segments:60})}f(1.66,1.66,.35,.089,1,{lag:.13}),n([0,0,0],2.42,.27,o?5:1)}else{let o=i==="palm"?1.12:2.06;f(o,o,0,.178,0),f(o+.24,o+.24,.03,.046,1,{lag:.1}),i==="clock"&&(a(12,t=>s([1.68*p(t),1.68*d(t),.2],[1.97*p(t),1.97*d(t),.2],.067,1,.16)),s([0,0,0],[.96,1.42,0],.143,1,.14),s([0,0,0],[-1.24,.23,0],.11,1,.26)),i==="palm"&&(n([0,0,.32],2.01),m([0,0,0],88,0,.36,2.31))}}function U({radial:m,stroke:f},n){m(n==="drain"?9:n==="lasso"?1:n==="spiral"?2:3,(a,e)=>f(i=>{let o=n==="hour"?so(2*i-1)*1.68+.17:n==="drain"?3.4*(1-i):n==="lasso"?2.6-2.37*i:n==="spiral"?.06+2.35*i:n==="helix"?.92+i*1.29:.61,t=i*T*(n==="drain"?.65:n==="lasso"?2.41:1.63)+a;return n==="braid"?[6.9*i-3.45,o*p(t),o*d(t)]:n==="knot"?[2.4*d(i*T),1.34*d(i*2*T+a*.28),1.24*p(i*3*T+a)]:n==="spiral"||n==="drain"||n==="lasso"?[o*p(t),.81*o*d(t),i*1.57-.56]:[o*p(t),i*4.77-2.28,o*d(t)]},n==="drain"?.095:.199,e%2,.04*e,{segments:87}))}function H({ellipse:m,jitter:f,line:n,polygon:s,random:a,stroke:e},i){if(i==="chain")for(let o=0;o<14;o++)m(.335,.152,.43*p(o*.32),.059,o%2,{lag:o*.023,x:(o-6.5)*.49,y:.65*d(o*.43),tilt:o%2?.28:.006});else if(i==="lock")s(4,1.44,0,.29,0),m(.86,.86,-.12,.15,1,{lag:.13,y:.76}),n([0,.3,.11],[0,-.52,.11],.16,2,.37);else if(i==="pages")for(let o=0;o<7;o++)e(t=>[(o-3)*.74+.63*d(t*4),4.06*t-1.99,p(t*4+o*1.48)*.87],.41,2,o*.034);else if(i==="script")for(let o=0;o<11;o++){let t=T*a(),c=1.83*f(),u=1.57*f();n([c,u,0],[c+p(t),u+d(t),.16],.127,0,.024*o,.19*d(t))}else if(i==="quill"){n([-1.53,-2,0],[1.53,2,0],.073,1);for(let o=0;o<13;o++)for(let t of[-1,1]){let c=-1.24+.19*o,u=c*1.3;n([c,u,0],[c+.34+.54*t,u+.43-.39*t,.21],.081,0,.03*o,-.13*t)}}else for(let o=0;o<8;o++)e(t=>[t*6.37-3.2,1.05*d(t*7.61-.75)+o*.09-.32,.45*d(t*10+o*.31)],o===0?.37:.062,2,.017*o)}function X({ellipse:m,flash:f,jitter:n,line:s,main:a,radial:e,random:i,stroke:o},t){if(t==="lotus"||t==="wreath"){let c=t==="lotus"?8:15;e(c,(u,r)=>o(l=>{let g=(t==="lotus"?2.17:.66)*d(z*l)+(t==="lotus"?0:1.55),x=(t==="lotus"?.44:.25)*d(l*T);return[g*p(u)-x*d(u),g*d(u)+x*p(u),d(l*z)*.57+.32*p(u*3)]},t==="lotus"?.145:.084,r%2,r*.22/c,{segments:28})),f([0,0,.47],1.61,.42),a&&t==="lotus"&&e(8,(u,r)=>o(l=>{let g=1.36*d(z*l),x=u+.28+.68*d(T*l);return[g*p(x),g*d(x),.69+.51*d(z*l)]},.083,r%2,.11+r*.029,{segments:41,drift:.23,glint:.69}))}else if(t==="flake")e(6,c=>{let u=(r,l=0)=>[r*p(c)-l*d(c),r*d(c)+l*p(c),.22*d(c)];s(u(0),u(2.27),.091,1);for(let r of[1,1.61])for(let l of[-1,1])s(u(r),u(r+.31,.35*l),.052,1,r*.13)});else if(t==="wings")for(let c=0;c<12;c++)for(let u of[-1,1]){let r=c/11;o(l=>[u*l*(3.52-1.6*r),-.52+d(l*z)*(.94-.45*r)+l*(2.92-3.68*r),l*1.17-.81*r],.187,c%3===0?1:0,c*.016,{segments:28})}else if(t==="crown")o(c=>[d(c*T)*2,.46+ot(so(d(c*z*9)),.72)*1.44,p(c*T)*1.54],.153,0,0,{segments:91}),m(2.01,.1,0,.095,1,{lag:.04,y:.36,tilt:1.54});else for(let c=0;c<14;c++){let u=n()*2.75,r=.83+i()*3.92,l=1.38*n();o(g=>[u+g*u*.24+d(7*g+c)*(t==="thorn"?.41:.035),-2.37+r*g,l+.27*g],t==="thorn"?.094:.226,c%2,c*.016,{segments:22})}}function C({burst:m,emission:f,flash:n,jitter:s,line:a,particle:e,radial:i,random:o,span:t,spin:c,start:u},r){if((r==="sun"||r==="fan"||r==="needles")&&i(20,(l,g)=>{let x=r==="fan"?l*.36+.45:l,y=2.1+1.36*o();a([p(x)*.38,d(x)*.38-.36,0],[p(x)*y,d(x)*y*.77-.36,s()*1.34],r==="needles"?.039:.094,g%2,g*.009,r==="fan"?.42:0)}),r==="swarm"||r==="sky"){for(let l=0;l<Do(21,f*168);l++){let g=o()*T,x=.46+o()*2.04;e(c([x*p(g),x*d(g)*.96,1.45*s()]),[d(g),-.21+.42*s(),p(g)],u+t*.23*o(),t*(.58+.39*o()),.024+.06*o(),{style:r==="sky"?1:4,color:o()})}if(r==="sky")for(let l=0;l<7;l++)a([p(l*2.7)*2.1,d(l*2.7)*1.78,0],[p((l+1)*2.7)*2.1,d((l+1)*2.7)*1.78,0],.024,1,l*.036)}else n([0,0,.11],r==="glint"?.91:1.79,.16),m([0,0,.12],r==="glint"?17:r==="spray"?172:89,r==="shards"?2:0,.14,r==="glint"?.68:2.86)}function j({flash:m,jitter:f,polygon:n,radial:s,random:a,stroke:e},i){if(s(i==="web"?9:i==="quake"?11:i==="bolt"?4:1,(t,c)=>{let u=i==="zig"?5:39,r=0;e(l=>(r=r*.51+f()*(i==="bolt"?.24:.12),i==="zig"?[l*6.4-3.2,(tt(l*5+.05)%2?1:-1)*1.27,r]:i==="scar"?[r+.41*d(7*l),4.97*l-2.37,.35*l]:i==="bolt"?[r+l*.35*f()+(c===0?0:p(t)*1.27),2.95-5.26*l,d(t)*1.08*l]:[p(t)*l*2.95+r,i==="web"?d(t)*l*2.29+r:-2.39+so(r*.28),i==="quake"?l*d(t)*2.9+r:.5*d(5*l)]),(c===0?.139:.055)*(i==="web"?.55:1),c%2,.16*a(),{segments:u,glint:1.35})}),i==="web")for(let t=1;t<=3;t++)n(9,t*.68,.1*t,.022);(i==="bolt"||i==="quake")&&m([0,-2.14,0],2.08,.41)}function O({burst:m,emission:f,jitter:n,line:s,particle:a,random:e,span:i,spin:o,start:t,stroke:c},u){if(u==="mist"||u==="plume"||u==="foam"){let r=u==="mist";for(let l=0;l<Do(4,f*26);l++){let g=n()*(r?2.54:1),x=n()*.98;a(o([g,-1.96+e()*(r?2.94:.23),x]),[n()*.63,.58+e()*(r?.7:2.59),n()*.94],t+i*.19*e(),i*(.63+.32*e()),r?.73:.58,{style:3,color:e()})}m([0,-1.69,0],u==="foam"?155:80,u==="foam"?4:0,.13,2.4)}else if(u==="rain")for(let r=0;r<34;r++){let l=n()*3.44,g=n()*1.86;s([l,2.86,g],[l+.57,-2.35,g+.48],.025+e()*.048,1,.29*e())}else if(u==="jet"||u==="flame")for(let r=0;r<11;r++){let l=1.84+2.92*e(),g=.8*n(),x=n(),y=e()*T;c(k=>[g+d(k*7+y)*(u==="flame"?.49:.12),-2.33+l*k,x+p(k*5+y)*.47],.09+.18*e(),r%2,e()*.23,{segments:31,drift:.4})}else{let r=u==="wave"?9:5;for(let l=0;l<r;l++)c(g=>[g*7.52-3.76,d(g*6+l*.22)*.69-.39+l*.18+(u==="wave"?.67*d(g*4):0),l*.27-.93+.84*d(g*7+l*.31)],u==="wisp"?.054:u==="wave"?.21:.103,l%2,.027*l,{segments:37,drift:.23})}}function ho({burst:m,flash:f,jitter:n,line:s,main:a,stroke:e},i){if(i==="arrow"){e(o=>[1.13*d(o*z)-1.82,4.27*o-2.15,0],.114,0);for(let o of[-1,1])s([-1.82,o*2.15,0],[-2.47,0,0],.041,1);if(s([-2.47,0,0],[3.6,.2,.6],.182,1,.25),a){for(let o of[-1,1])e(t=>[-1.88+1.23*d(z*t),4.97*t-2.49,.18*o+.33*d(T*t)],.075,0,.043,{segments:50}),e(t=>[2.62+.97*t,.2+o*.55*(1-t),.56],.16,0,.42,{segments:24}),e(t=>[-2.2+5.33*t,.19*t+o*.37*d(z*t)*d(11*t),.41*p(11*t)],.062,1,.27,{segments:48});m([3.44,.2,.62],64,0,.68,1.14)}}else{let o=i==="comet"?-2.8:.23;for(let t=0;t<6;t++)s([o+.29*n(),2.73,n()],[0,-2.34,0],t===0?.42:.049,t%2,t*.014,o*.19);f([0,-2.26,0],1.92,.47)}}var Mo={arc:lo,scoop:lo,hook:lo,bell:lo,line:Z,slice:Z,dart:Z,fall:Z,reed:Z,twin:zo,cross:zo,fork:zo,tri:ro,polygon:ro,square:ro,seal:ro,shoal:et,box:it,floor:E,pool:E,waves:E,press:E,lift:E,roar:E,invert:E,arcane:G,dome:G,ribs:G,gate:G,bars:G,veil:G,clock:Q,halo:Q,eye:Q,mirror:Q,orb:Q,hole:Q,palm:Q,hour:U,helix:U,knot:U,lasso:U,drain:U,spiral:U,braid:U,chain:H,lock:H,script:H,pages:H,quill:H,brush:H,lotus:X,flake:X,wreath:X,wings:X,thorn:X,crown:X,spires:X,fan:C,needles:C,sun:C,flare:C,glint:C,spray:C,shards:C,swarm:C,sky:C,web:j,bolt:j,quake:j,scar:j,zig:j,mist:O,plume:O,flame:O,jet:O,foam:O,rain:O,wisp:O,wave:O,gust:O,comet:ho,droplet:ho,arrow:ho};var fo=`
    uniform vec3 lo,mid,hi;
    uniform vec2 wind;
    uniform float age,time,mode,theme,power;
    varying vec4 px,ink;
    const float tau=6.28318530718;
    float gate(){return smoothstep(.0,.021,age)*(1.-smoothstep(.88,1.,age));}
  `;function Eo(m){let f=fo+`
    attribute vec4 pathN,record;
    attribute vec3 tint;
    void main(){
      float f=record.x,z=(age-record.y)/record.z;
      float delay=f*.425;
      float p=z-delay;
      float begin=smoothstep(.0,.099,p);
      float end=1.-smoothstep(.26,.65,p);
      float alpha=begin*end*gate();
      if(z<0.||z>1.1){gl_Position=vec4(2.,2.,2.,1.);px=ink=vec4(0.);return;}
      vec3 at=position;
      float n=record.w;
      vec3 tangent=pathN.xyz;
      float progress=sat(z);
      float fade=pow(sat(4.*f*(1.-f)),tint.x<.5?.71:.21);
      float off=.023*sin(f*16.+n*48.-time*4.)+.009*cos(f*35.-time*7.5);
      at.xz+=(progress*progress*.065)*wind;
      at+=vec3(off,off*.52,off*1.4)*power*(mode==3.?.17:1.);
      at.y+=tint.y*progress;
      if(theme==1.)at.xz*=1.+.094*sin(z*5.+f*4.)*alpha;
      if(theme==2.)at.y+=.17*sin(f*8.+time*3.1)*progress;
      vec4 mv=modelViewMatrix*vec4(at,1.);
      vec2 dir=normalize((modelViewMatrix*vec4(tangent,0.)).xy+vec2(.0001));
      float side=pathN.w*fade*(.65+.55*begin)*(.55+.45*end);
      side*=mode==3.?1.34:mode==1.?.83:1.;
      mv.xy+=vec2(-dir.y,dir.x)*side*1.28*length(modelViewMatrix[0].xyz);
      px=vec4(f,sign(pathN.w)*1.28,sat(p),alpha);
      ink=vec4(tint.x,n,tint.z,abs(pathN.w));
      gl_Position=projectionMatrix*mv;
    }`,n=fo+`
    void main(){
      if(px.w<.004)discard;
      float x=px.x,y=px.y,p=px.z;
      vec2 coord=vec2(5.4*x-time*1.71+ink.y*56.,y*4.3);
      float n=.59*fog(coord)+.28*fog(coord*2.72-p*3.12);
      ${m?"n+=.13*fog(coord*6.35);":"n+=.065;"}
      float tip=1.-smoothstep(.01,.21,p);
      float footprint=clamp(fwidth(y),.006,.6);
      float fine=sin(y*61.+3.7*n-8.*x)*(1.-smoothstep(.03,.24,footprint));
      float turn=theme==2.?.18*sin(x*17.+p*11.):0.;
      float bound=y+turn+.37*(n-.5)*power;
      float rim=abs(bound);
      float cut=smoothstep(.38,.67,p);
      float coverage=1.-smoothstep(.77,1.24,rim+cut*.71);
      float blade=1.-smoothstep(.0,.21,abs(bound-.57));
      float strand=exp(-19.*abs(bound-.37+.09*fine));
      float life=clamp(1.47-.95*rim+.53*(n-.5),0.,1.);
      float intensity=.77+.39*n+.34*tip;
      vec3 color;
      if(ink.x<.5){
        float band=smoothstep(.08,.72,bound+.21*(n-.5));
        color=lo*(.12+1.62*band)+mid*(.072+.96*band+strand)*intensity;
        color+=hi*blade*blade*(1.15+1.75*tip)+mid*.12*max(0.,fine);
        coverage*=.88+.12*n;
      }else if(ink.x<1.5){
        color=mix(mid,hi,pow(life,4.)*.83)*(.68+2.12*life+tip);
        coverage*=life;
      }else{
        color=mix(lo*.17,mid*.46,smoothstep(.42,.93,n+bound*.25));
        color+=hi*.64*strand;
        coverage*=.88;
      }
      float flow=x*11.-time*2.65+ink.y*24.;
      float wake=bound+.167*sin(flow*.52)+.08*(n-.5);
      float fiber=.5+.5*cos(wake*22.+2.8*n+flow*.71);
      float thin=.065/(.065+footprint);
      float threads=smoothstep(.66,.93,fiber)*smoothstep(.16,.71,n)*thin;
      if(ink.w>.12&&mode!=3.){
        float line=abs(wake+.47-.06*fine);
        float etch=(1.-smoothstep(.014,.043+footprint,line))*thin;
        float erode=smoothstep(.36,.88,cut+.42*(1.-n)+.13*fiber);
        color+=mid*.44*threads+hi*etch*(.32+.67*tip);
        color*=.81+.28*n+.11*threads;
        coverage*=1.-.72*erode;
      }
      if(theme==1.){
        float field=bound+.52+.21*sin(x*49.+n*7.);
        float lightning=(1.-smoothstep(.0,.035+footprint,abs(field)))*thin;
        color=mix(lo*.15,color,smoothstep(-.83,.41,bound))+hi*lightning*2.25;
        color+=mid*(exp(-6.*abs(field))*.56+threads*.33);
      }
      if(theme==2.){
        float foam=smoothstep(.48,.74,n)*smoothstep(.11,.8,bound);
        float film=abs(wake-.39+.075*sin(flow*1.9));
        float glint=(1.-smoothstep(.01,.06+footprint,film))*thin;
        color+=hi*(foam*1.28+glint*1.52)+mid*(.28*threads+.24*pow(.5+.5*fine,4.));
      }
      if(mode==3.){coverage=step(.24,coverage);color=ink.x<.5?(bound<.06?lo:(bound>.51?hi:mid)):(life<.51?lo:(life<.87?mid:hi));}
      if(mode==2.)color=mix(color,floor(color*5.)*.2,.78)+mid*.14;
      if(mode==1.){coverage*=.72+.35*n;color=mix(color,mid,.28)*.68;}
      gl_FragColor=vec4(color*ink.z,sat(coverage*px.w));
  
}`;return{vertex:f,fragment:n}}var Qo=Eo(!0),Uo=Eo(!1),Xo={vertex:fo+`
    attribute vec4 flight,trail;attribute vec3 parcel;
    void main(){
      float p=(age-flight.w)/trail.z;
      if(p<0.||p>1.){gl_Position=vec4(2.,2.,2.,1.);px=ink=vec4(0.);return;}
      float s=parcel.x,type=parcel.y;
      float loft=type==2.?2.47:type==4.?1.12:type==3.?-.51:.49;
      if(type==1.||type==5.||type==6.)loft=0.;
      vec3 at=position+flight.xyz*(1.-pow(1.-p,1.69));
      at.y-=loft*p*p;
      if(at.y<.03)at.y=.03+abs(at.y)*.14;
      at.xz+=wind*(type==3.?.41:.096)*p*p;
      vec4 mv=modelViewMatrix*vec4(at,1.);
      float size=trail.w*length(modelViewMatrix[0].xyz)*(type==3.?.51+.93*p:1.-.57*p);
      vec2 uv=trail.xy;
      if(type==0.){
        vec2 dir=normalize((modelViewMatrix*vec4(flight.xyz-vec3(0.,loft*p,0.),0.)).xy+vec2(.0001));
        uv=dir*uv.x*(1.46+s*3.8)+vec2(-dir.y,dir.x)*uv.y;
      }
      if(type==2.||type==4.)uv=rot(tau*(p*1.3+s))*vec2(uv.x*1.6,uv.y*.76);
      if(type==6.)uv.y*=.083;
      mv.xy+=size*uv;
      px=vec4(trail.xy,p,gate()*smoothstep(.0,.093,p)*(1.-smoothstep(.31,1.,p)));
      ink=vec4(type,s,parcel.z,0.);
      gl_Position=projectionMatrix*mv;
    }`,fragment:fo+`
    void main(){
      if(px.w<.004)discard;
      float d=length(px.xy);
      if(d>1.03)discard;
      float n=ink.y,kind=ink.x;
      float lum=max(0.,1.-d);
      vec3 color=mix(mid,hi,ink.z*.7)*2.1;
      float a=lum*lum;
      if(kind<.5){
        float streak=length(vec2(px.x-clamp(px.x,-.41,.4),px.y*.96))-.27;
        float core=1.-smoothstep(.0,.18+fwidth(streak),streak);
        a=sat(.71*lum*lum+.84*core);
        color=mix(color,hi*2.8,.72*core);
      }
      else if(kind<1.5){color=mix(mid,hi,smoothstep(.59,.91,lum))*3.;a=pow(lum,3.2);}
      else if(kind<2.5){float triangle=abs(px.y)+px.x*.34; a=step(triangle,.36);color=mix(lo*.36,mid,smoothstep(.16,.71,triangle+.4*n));}
      else if(kind<3.5){float grain=fog(px.xy*3.1+n*20.+time*.56);a*=.54+.35*grain;color=mix(lo*.51,mid*.54,grain);}
      else if(kind<4.5){
        float tear=length(px.xy-vec2(clamp(px.x,-.46,.21),.0))-.51-.23*px.x;
        a=1.-smoothstep(.0,.11+fwidth(tear),tear);
        color=mix(mid,hi,.54+.31*px.y)+hi*.69*exp(-7.*abs(tear+.13));
      }
      else if(kind<5.5){color=lo*.028;a=1.-smoothstep(.61,.99,d);}
      else{a*=pow(lum,1.3);color=hi*3.;}
      if(mode==3.)a=step(.28,a);
      if(mode==1.)color*=.71;
      gl_FragColor=vec4(color,sat(a*px.w));
  
}`};function Ao({stroke:m,line:f,ellipse:n,radial:s,polygon:a,burst:e,flash:i,random:o,jitter:t}){return{stroke:(c,u=.2,r,l,g,x,y)=>m(c,u,r,l,{segments:g,drift:x,glint:y}),line:f,ellipse:(c,u,r,l=.088,g,x,y,k,_,I)=>n(c,u,r,l,g,{lag:x,x:y,y:k,tilt:_,phi:I}),radial:s,polygon:a,burst:e,flash:i,random:o,jitter:t}}function nt(m,f,n){let s;for(let a of f){m.select(a.start,a.span,a.rotation);let e=a.shape;if(typeof e=="string"&&Object.hasOwn(Mo,e)){Mo[e](m.tools,e);continue}if(s??=Ao(m.tools),!n||!n(e,{...s}))throw new Error("Unknown spirit gesture "+e)}return s}function lt(m,{stroke:f,ellipse:n,radial:s,burst:a,flash:e,random:i,jitter:o}){let{particle:t,spin:c}=m.tools;return{stroke:f,ellipse:n,radial:s,burst:a,flash:e,particle:(u,r,l,g,x,y,k=1)=>t(u,r,l,g,x,{style:y,color:k}),spin:c,random:i,jitter:o,window:(u,r)=>m.select(u,r,0)}}function $o(m,f,n,s,a){if(!n.index.length)return;let e=Oo({uniforms:f,side:Io,transparent:!0,depthWrite:!1,forceSinglePass:!0,chunks:["sat","hash21_c","fog","rot"],...s}),i=new Co(n.finish(),e);i.name="Spirit · "+a,i.frustumCulled=!1,i.renderOrder=a,m.add(i)}function wt(m,f,n,{windows:s,motif:a,domain:e=!1,water:i=!1,main:o=!1}={}){let t=f.style==="cinematic",c=f.style==="natural",u=f.style==="toon",r=e?1:i?2:0,l=f.colors.map(B=>new Bo(B)),g=B=>({value:B}),x=u?3:t?0:c?1:2,y={lo:g(l[0]),mid:g(l[1]),hi:g(l[2]),age:g(0),time:g(0),wind:g(new So),power:g(f.turbulence??1),mode:g(x),theme:g(r)},k=[1,.82,.59,.39][f.lod]??1,_=Math.max(.34,k*(u?.91:1)*(f.quality==="ultra"?1.12:1)),I=Fo(f,{detail:_,domain:e,water:i,main:o}),J=nt(I,s||_o(f),n);return o&&a&&(I.unrotate(),a(m,f,y,lt(I,J??Ao(I.tools)))),$o(m,y,I.lines,k>.6?Qo:Uo,7),$o(m,y,I.sparks,Xo,9),(B,co,oo)=>{y.time.value=B,y.age.value=B/f.duration,y.wind.value.set(co,oo)}}export{wt as a};
