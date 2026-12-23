import{a as Z,b as Ae}from"./chunk-RPMSTSVE.js";import{F as C,H as he,M as De,W as je,Y as qe,fa as Fe,m as $e,p as _e,q as Te,v as Oe,va as we,w as We}from"./chunk-NWZ6C47M.js";import{h as Q}from"./chunk-Z6D47EXR.js";var Pe=Math.PI*(3-Math.sqrt(5)),oe=Math.PI*2,D=(t,r,s)=>t+(r-t)*s,He={upright:[{boughs:[6,8],span:[.4,.82],reach:[1.45,1.05],rise:.92,lobe:1.06,flat:.86,tall:1,lean:.22},{boughs:[6,8],span:[.34,.9],reach:[.98,.72],rise:.78,lobe:.98,flat:1.02,tall:1.14,lean:.14},{boughs:[7,9],span:[.36,.88],reach:[1.92,.78],rise:.62,lobe:.94,flat:.7,tall:1.08,lean:.16},{boughs:[6,8],span:[.44,.86],reach:[1.5,1.2],rise:.8,lobe:1.02,flat:.8,tall:.94,lean:1.05,side:.55},{boughs:[5,6],span:[.46,.76],reach:[1.2,1.05],rise:1.22,lobe:1.22,flat:.92,tall:.9,lean:.3}],spreading:[{boughs:[7,9],span:[.38,.76],reach:[2.05,1.2],rise:.72,lobe:1.26,flat:.58,tall:1,lean:.2},{boughs:[7,9],span:[.52,.8],reach:[2.25,1.55],rise:1.02,lobe:1.22,flat:.5,tall:1.1,lean:.16},{boughs:[8,9],span:[.34,.86],reach:[2.2,.9],rise:.5,lobe:1.16,flat:.54,tall:1.04,lean:.24},{boughs:[6,8],span:[.4,.74],reach:[2.05,1.45],rise:.7,lobe:1.26,flat:.6,tall:.9,lean:1.15,side:.5}],bush:[{ring:[4,5],low:[2,3],crown:[1,2],wide:1.2,tall:1},{ring:[5,6],low:[3,4],crown:[0,1],wide:1.42,tall:.8},{ring:[3,4],low:[2,3],crown:[2,3],wide:.98,tall:1.22},{ring:[4,5],low:[2,3],crown:[1,1],wide:1.28,tall:.94,twin:1}]},re=(t,r)=>t.reduce((s,e)=>s+e[r],0);function mt(t,r){let s=Q((Math.imul(t>>>0,2654435761)^r)>>>0);for(let e=0;e<4;e++)s();return{random:s,between:(e,a)=>e+s()*(a-e),spread:e=>(s()-.5)*2*e,count:([e,a])=>e+Math.floor(s()*(a-e+1)),pick:e=>e[Math.floor(s()*e.length)]}}function Ge(t,r,s){for(let e=0;e<14;e++)for(let a=0;a<t.length;a++)for(let l=a+1;l<t.length;l++){let i=t[a],o=t[l],c=(o[0]-i[0])/(i[3]+o[3]),f=(o[1]-i[1])/(i[4]+o[4]),h=(o[2]-i[2])/(i[5]+o[5]),d=Math.hypot(c,f,h)||.001,p=s-d;if(p<=0)continue;let u=p*.5/d;c*=u*(i[3]+o[3]),f*=u*(i[4]+o[4])*.6,h*=u*(i[5]+o[5]),a>=r&&(i[0]-=c,i[1]-=f,i[2]-=h),o[0]+=c,o[1]+=f,o[2]+=h}}function Ye(t,r,s){let e=new C(...t.light).normalize(),a=r.length,l=re(r,0)/a,i=re(r,1)/a,o=re(r,2)/a,c=new C,f=r.map(T=>c.set(T[0]-l,(T[1]-i)*1.35,T[2]-o).dot(e)),h=Math.min(...f),d=Math.max(...f),[p,u]=t.shadeRange,w=r.map(T=>(T[3]*T[4]+T[4]*T[5]+T[3]*T[5])/3),z=w.reduce((T,g)=>T+g,0),N=re(t.lobes,8),S=re(t.lobes,9);return r.forEach((T,g)=>{T[6]=D(p,u,Math.pow((f[g]-h)/Math.max(.001,d-h),.72)),T[7]=s+g*.7,T[8]=Math.max(10,Math.round(N*w[g]/z)),T[9]=Math.max(20,Math.round(S*w[g]/z))}),r.map((T,g)=>g).sort((T,g)=>f[g]-f[T])}function Xe(t,r,s){let e=Math.max(...r.map(f=>Math.max(Math.abs(f[0])+f[3],Math.abs(f[2])+f[5])))+.12,a=s+.06,l=e/t.extent[0],i=a/t.extent[1],o=([f,h,d])=>[f*l,h*i,d*l],{air:c}=t;return{extent:[e,a],height:t.height*i,reach:t.reach*l,focus:[(Math.min(...r.map(f=>f[0]-f[3]))+Math.max(...r.map(f=>f[0]+f[3])))*.35,t.focus[1]*i],air:{...c,ribbons:c.ribbons.map(([f,h])=>[f.map(o),h*Math.sqrt(i)]),swirls:c.swirls.map(([f,h,d,...p])=>[f*l,h*i,d*i,...p]),veils:c.veils.map(([f,h,d,p,u,...w])=>[f*l,h*i,d*l,p*l,u*i,...w])}}}function Ke(t,r){let[s,e,a,...l]=t.rebound;return{...t,gust:t.gust*r.between(.92,1.08),lag:t.lag*r.between(.85,1.3),rebound:[s,e*r.between(.9,1.12),a*r.between(.88,1.1),...l]}}function dt(t,r){let s=r.pick(He[t.key]),{between:e,spread:a}=r,l=t.limbs[0][0],i=l[l.length-1][1]*s.tall*e(.9,1.1),o=e(0,oe),c=s.lean*e(.6,1.2),f=e(.1,.26),h=e(0,oe),d=Array.from({length:6},(v,L)=>{let F=L/5,V=c*F**1.5,P=f*Math.sin(F*Math.PI*1.7)*Math.min(1,F*3);return[Math.cos(o)*V+Math.cos(h+F*2.4)*P,i*F,Math.sin(o)*V+Math.sin(h+F*2.4)*P]}),p=new we(d.map(v=>new C(...v))),u=r.count(s.boughs),w=e(0,oe),z=[],N=[],S=new C,T=s.lobe*e(1.08,1.24),g=p.getPointAt(1);z.push([g.x+a(.12),i+T*s.flat*.18,g.z+a(.12),T,T*s.flat*1.02,T*e(.94,1.04)]);for(let v=0;v<u;v++){let L=u<2?0:v/(u-1),F=D(...s.span,L)+a(.025),V=w+v*Pe+a(.28);if(s.side){let J=Math.atan2(Math.sin(V-o),Math.cos(V-o));V=o+J*(1-s.side*.55)}let P=D(...s.reach,L)*e(.84,1.16),U=s.rise*e(.7,1.25)*(1-.25*L),B=s.lobe*e(.8,1.1)*D(1.02,.9,L);p.getPointAt(F,S);let G=Math.cos(V),j=Math.sin(V),W=a(.22),K=[S.x+G*P,S.y+U,S.z+j*P];z.push([K[0]+G*B*.24,K[1]+B*s.flat*.26,K[2]+j*B*.24,B,B*s.flat,B*e(.92,1.06)]),N.push({t:F,start:S.toArray(),dx:G,dz:j,bend:W,h:L})}Ge(z,1,.6);let _=t.key==="upright"?2.15:2.05;for(let v of z)v[1]=Math.max(v[1],_+v[4]);let k=Math.sqrt(re(z.map(v=>[v[3]*v[5]]),0)/re(t.lobes.map(v=>[v[3]*v[5]]),0))*e(.94,1.1),[,E,I,...H]=t.limbs[0],n=[[d,E*k,I*k,...H]],x=[],y=[];N.forEach(({start:[v,L,F],dx:V,dz:P,bend:U,h:B},G)=>{let j=z[G+1],W=[j[0]-V*j[3]*.24,j[1]-j[4]*.22,j[2]-P*j[5]*.24],K=D(.14,.092,B)*k*e(.9,1.1);n.push([[[v,L,F],[D(v,W[0],.46)-P*U,D(L,W[1],.4)+.06,D(F,W[2],.46)+V*U],W],K,K*.34,14,8]);for(let J of[-1,1]){let Ue=Math.atan2(P,V)+J*e(.45,.95),Ce=j[3]*e(.52,.78),ht=j[4]*e(.25,.72),ge=[W[0]+Math.cos(Ue)*Ce,W[1]+ht,W[2]+Math.sin(Ue)*Ce];x.push([[[D(v,W[0],.86),D(L,W[1],.88),D(F,W[2],.86)],[D(W[0],ge[0],.5),D(W[1],ge[1],.42),D(W[2],ge[2],.5)],ge],K*.32,K*.11,7,6])}if(t.sprouts&&G<6)for(let J=0;J<2;J++)y.push([v+V*.24+a(.05),L+.14+J*.05,F+P*.24+a(.05),Math.atan2(V,P)+a(.6),e(.32,.58),e(.68,.95)])});for(let v=0;v<4;v++){let L=w+v*Pe+1,F=z[0],V=p.getPointAt(e(.88,.97)),P=[F[0]+Math.cos(L)*F[3]*.58,F[1]+F[4]*e(.25,.6),F[2]+Math.sin(L)*F[5]*.58];x.push([[V.toArray(),[D(V.x,P[0],.45),D(V.y,P[1],.55),D(V.z,P[2],.45)],P],.046*k,.015*k,7,6])}let m=Ye(t,z,e(0,oe)),b=m.slice(0,Math.min(6,z.length-1)),A=Math.max(...z.map(v=>v[1]+v[4])),{wood:M}=t;return{lobes:z,limbs:n,twigs:x,...Xe(t,z,A),motion:Ke(t.motion,r),...t.sprouts&&{sprouts:y},sunlit:{...t.sunlit,lobes:b},wood:{...M,flute:[M.flute[0],M.flute[1]*e(.8,1.25),M.flute[2]*a(1.6),M.flute[3]],wash:[M.wash[0]*e(.72,1.35),...M.wash.slice(1)],top:[i*.53,i*.89,M.top[2]]}}}function pt(t,r){let s=r.pick(He.bush),{between:e,spread:a}=r,l=[],i=s.tall*e(.9,1.12),o=s.wide*e(.92,1.1),c=e(0,oe),f=(g,_,k,E,I)=>l.push([g,_,k,E,E*I,E*e(.9,1.02)]);if(s.twin){let g=e(-.5,.5),_=o*.56;f(Math.cos(g)*_,1.52*i,Math.sin(g)*_,.98*e(.94,1.06),.82),f(-Math.cos(g)*_,1.28*i,-Math.sin(g)*_,.92*e(.9,1.08),.8)}else f(a(.32),1.6*i,a(.16),1.06*e(.94,1.08),.8);let h=l.length,d=r.count(s.ring),p=r.count(s.low),u=r.count(s.crown);for(let g=0;g<d;g++){let _=c+g/d*oe+a(.3);f(Math.cos(_)*o*1.06,e(.82,1.14)*i,Math.sin(_)*o*.86,e(.84,.98),.76)}for(let g=0;g<p;g++){let _=c+.6+g/p*oe+a(.4);f(Math.cos(_)*o*.94,e(.5,.66),Math.sin(_)*o*.82,e(.8,.92),.58)}for(let g=0;g<u;g++){let _=c+2+g*Pe;f(l[0][0]+Math.cos(_)*.62,(1.78+.12*g)*i,l[0][2]+Math.sin(_)*.5,e(.54,.7),.8)}Ge(l,h,.48);for(let g of l)g[1]=Math.max(g[1],g[4]*.86);let w=Ye(t,l,e(0,oe)),z=Math.max(...l.map(g=>g[1]+g[4])),N=[];for(let g=0;g<l.length;g++)for(let _=g+1;_<l.length;_++){let k=l[g],E=l[_],I=Math.hypot((k[0]-E[0])/(k[3]+E[3]),(k[1]-E[1])/(k[4]+E[4]),(k[2]-E[2])/(k[5]+E[5]));I<.86&&N.push([I,(k[0]+E[0])*.5,Math.max(.36,(k[1]+E[1])*.5),(k[2]+E[2])*.5])}N.sort((g,_)=>_[0]-g[0]);let S=Xe(t,l,z),T=S.extent[0]/t.extent[0];return{lobes:l,...S,motion:Ke(t.motion,r),skirt:{...t.skirt,radii:t.skirt.radii.map(g=>g*T)},sunlit:{...t.sunlit,lobes:w.slice(0,5)},moss:{...t.moss,lobes:l.map((g,_)=>_).filter(g=>g>=h).slice(0,7)},crevice:{...t.crevice,pockets:N.slice(0,7).map(g=>g.slice(1))}}}var me=new Map;function $t(t,r){let s=Ae[t]??Ae[0];if(r==null||r===s.seed)return s;let e=s.key+r,a=me.get(e);if(!a){let l=mt(r,s.stream);a={...s,stream:(s.stream^Math.imul(r,2246822507))>>>0,...(s.wood?dt:pt)(s,l)},me.size>=12&&me.delete(me.keys().next().value),me.set(e,a)}return a}var Se=16,qt=8,ie={leaf:0,sliver:1,wisp:2,dew:3,mote:4},{PI:ae,sin:$,cos:q,acos:Ze,sqrt:de,max:Y,atan2:xt,pow:Je,floor:ut}=Math,X=ae*2,yt=ae*(1+de(5));function Ht(t,r=0){let{lobes:s}=t,e=Q(t.stream),a=[],l=[],i=new De,o=new C,c=new C,f=new C,h=new C,d=new C,p=new C,u=n=>Y(t.floor,n);function w(n,x,y,m=1){let b=Ze(1-2*(n+.5)/x),A=yt*n+(e()-.5)*y,M=q(b);o.set($(b)*q(A),M<0?M*m:M,$(b)*$(A)).normalize()}let z=([n,x,y,m,b,A],M)=>c.set(n+o.x*m*M,u(x+o.y*b*M),y+o.z*A*M),N=([n,x,y])=>f.copy(o).add(h.set(n,x,y)).normalize();function S(n,x,y,m){i.position.copy(c),i.lookAt(n,x,y),i.rotateZ(m)}function T(n,x,y,m,b,A,M,v,L,F,V,P=0){i.updateMatrix(),p.set(0,0,0).applyMatrix4(i.matrix),h.set(n,x,y).applyMatrix4(i.matrix).sub(p),d.set(m,b,A).applyMatrix4(i.matrix).sub(p),P&&p.addScaledVector(d,P),a.push(h.x,h.y,h.z,v,d.x,d.y,d.z,L,p.x,p.y,p.z,F,M.x,M.y,M.z,V)}let g=(n,x,...y)=>T(n,0,0,0,x,0,...y);function _(n,[x,y,m],b,...A){g(n,n,...A);let M=q(x*ae)*n,v=$(x*ae)*n,L=q(y)*n,F=$(y)*n;m?T(M,0,-v,F*$(x*ae),L,F*q(x*ae),...A):T(M,v*$(y),-v*q(y),0,L,F,...A),b&&T(n*b,0,0,0,q(.46*ae)*n*b,$(.46*ae)*n*b,...A)}function k(n,x,y=1){let m=(n+e()*x)*y;return i.scale.setScalar(m),m}let E={skirt(){let{count:n,radii:x}=t.skirt;for(let y=0;y<n;y++){let m=y/n*X+(e()-.5)*.35,b=de(e());c.set(q(m)*x[0]*b,.24+(1-b)*.24+(e()-.5)*.1,$(m)*x[1]*b),o.set(q(m)*.85,.22+e()*.3,$(m)*.85).normalize(),S(c.x+o.x,c.y+Y(o.y,-.25),c.z+o.z,e()*X);let A=k(.74,.38);i.scale.y=A*.82,_(.88,t.inner.cross,0,o,-.26,e()*6.28318,(e()-.5)*2,Z.skirt)}},inner(){let n=t.inner;for(let x of s)for(let y=0;y<x[8];y++){w(y,x[8],.7),z(x,n.depth[0]+de(e())*n.depth[1]),i.position.copy(c),i.rotation.set((e()-.5)*n.tumble,e()*X,(e()-.5)*n.tumble);let m=k(...n.scale,x[3]/n.unit);i.scale.y=m*(n.squash[0]+e()*n.squash[1]),_(n.size,n.cross,0,N(n.lean),x[6],x[7]+e()*1.4,(e()-.5)*2,Z.inner)}},outer(){let n=t.outer;for(let x of s)for(let y=0;y<x[9];y++){w(y,x[9],.5,t.belly),z(x,.62+e()*.38),S(c.x+o.x,c.y+Y(o.y*n.look[0]+n.look[1],n.look[2]??-1/0),c.z+o.z,e()*X);let m=k(...n.scale,x[3]/n.unit);i.scale.y=m*(n.squash[0]+e()*n.squash[1]),_(n.size,n.cross,n.crown,N(n.lean),x[6],x[7]+e()*1.4,(e()-.5)*2,Z.outer)}},sunlit(){let{count:n,size:x,lobes:y,from:m,span:b,shell:A,scale:M}=t.sunlit;for(let v=0;v<n;v++){let[L,F,V,P,U,B]=s[y[v%y.length]];o.set(m[0]+e()*b[0],m[1]+e()*b[1],m[2]+e()*b[2]).normalize(),c.set(L+o.x*P*(A[0]+e()*A[1]),F+o.y*U*(A[2]+e()*A[3]),V+o.z*B*(A[4]+e()*A[5])),S(c.x+o.x,c.y+o.y,c.z+o.z,e()*X),k(...M),g(x,x,o,.2,e()*6.28318,0,Z.sunlit)}},spare(){for(let n=0;n<t.spare;n++)e()},sprouts(){let[n,x]=t.fringe.size;for(let[y,m,b,A,M,v]of t.sprouts)i.position.set(y,m,b),i.rotation.set(M,A,(e()-.5)*.4),i.scale.setScalar(v),g(n,x,f.set(.35,.85,.38),.1,e()*6.28,0,Z.sprout)},buds(){let{count:n,size:x}=t.buds;for(let y=0;y<n;y++){let[m,b,A,M,v,L,F,V]=s[y%s.length],P=y/n*X+(e()-.5)*.5,U=.25+e()*.72,B=de(1-U*U);o.set(q(P)*B,U,$(P)*B).normalize();let G=.82+e()*.12;c.set(m+o.x*M*G,Y(.42,b+o.y*v*G),A+o.z*L*G),S(c.x+o.x,c.y+o.y*.7+.15,c.z+o.z,(e()-.5)*.65);let j=k(.62,.42);i.scale.y=j*(.88+e()*.24),g(x,x,o,F,V+e()*6.28318,0,Z.bud,.12/x)}},moss(){let{count:n,size:x,lobes:y}=t.moss;for(let m=0;m<n;m++){let[b,A,M,v,L,F]=s[y[m%y.length]],V=-.3+e()*3.8,P=-.15+e()*.55,U=de(1-P*P);o.set(q(V)*U,P,$(V)*U).normalize(),c.set(b+o.x*v*.88,Y(.28,A+o.y*L*.85),M+o.z*F*.88),S(c.x+o.x,c.y+Y(o.y,-.25),c.z+o.z,e()*X),k(.58,.36),g(x,x,o,0,e()*6.28318,e(),Z.moss)}},crevice(){let{count:n,size:x,pockets:y}=t.crevice;for(let m=0;m<n;m++){let[b,A,M]=y[m%y.length];c.set(b+(e()-.5)*.42,u(A+(e()-.5)*.28),M+(e()-.5)*.32),S(c.x*1.4,c.y+.12,c.z*1.4+.5,e()*X),k(.68,.36),g(...x,f.set(0,1,0),-.4,e()*6.28318,0,Z.crevice)}},fringe(){let n=t.fringe,x=t.outer.look[2]??-1/0;for(let y=0;y<n.count;y++){let m=s[y%s.length],b=Ze(1-2*e()),A=e()*X,M=q(b);o.set($(b)*q(A),M<0?M*t.belly:M,$(b)*$(A)).normalize();let{x:v,y:L,z:F}=z(m,n.base[0]+e()*n.base[1]),V=m[7]+e()*6.28318;for(let P=-1;P<=1;P++){let U=P*n.spread,B=P===0?n.tip:0;c.set(v+o.x*B-o.y*U,L+o.y*B+o.x*U,F+(e()-.5)*n.jitter),S(c.x+o.x,c.y+Y(o.y,x),c.z+o.z,xt(o.y,o.x)+P*.35+(e()-.5)*.25),k(...n.scale,P===0?1.12:.92),g(...n.size,N(n.lean),m[6],V,0,Z.fringe)}}},leaves:()=>I(e,0,t.leaves.count),slivers:()=>H(e,0,t.slivers.count),wisps(){let n=t.wisps;for(let x=0;x<n.count;x++){let[y,m,b,A,M,v]=s[x%s.length];l.push(y+(n.shift[0]+e()*n.shift[1])*A,Y(n.floor??-1/0,m+(e()-n.rise[0])*M*n.rise[1]),b+(e()-.5)*v*n.depth,ie.wisp,n.start[0]+e()*n.start[1],n.life[0]+e()*n.life[1],e(),n.scale[0]+e()*n.scale[1])}},dew(){let n=t.dew;for(let x=0;x<n.count;x++){let[y,m,b,A,M,v]=s[x%s.length];if(n.rim){let F=n.rim[0]+e()*n.rim[1],V=n.rim[2]+e()*n.rim[3];l.push(y+q(F)*A*V,Y(.62,m-M*(.05+e()*.35)),b+$(F)*v*V,ie.dew)}else l.push(y+(e()-.5)*A*1.3,m-M*(.35+e()*.45),b+(e()-.5)*v*n.depth,ie.dew);let L=n.early&&x<n.early[0]?n.early.slice(1):n.start;l.push(L[0]+e()*L[1],n.life[0]+e()*n.life[1],e(),n.scale[0]+e()*n.scale[1])}},motes(){let n=t.motes;for(let x=0;x<n.count;x++){let[y,m,b,A,M,v]=s[x%s.length];l.push(y+(e()-.5)*A*n.spread[0],Y(n.floor,m+(e()-n.rise)*M*n.spread[1]),b+(e()-.5)*v*n.spread[2],ie.mote,e()*6.28318,1+ut(e()*2),e(),1)}}};function I(n,x,y){let m=t.leaves;for(let b=x;b<y;b++){let[A,M,v,L,F,V]=s[b%s.length],P=n()*X,U=m.rise[0]+n()*m.rise[1];l.push(A+q(P)*L*(m.ring[0]+n()*m.ring[1]),Y(m.floor??-1/0,M+U*F*m.rise[2]),v+$(P)*V*(m.ring[0]+n()*m.ring[1]),ie.leaf,b<m.early[0]?m.early[1]+n()*m.early[2]:b<m.calm[0]?n()*m.calm[1]:m.late[0]+Je(n(),m.late[1])*m.late[2],m.life[0]+n()*m.life[1],n());let B=b%20,[G,j,W,K,J]=m.tiers;l.push(B<G?j+n()*W:B<14?K+n()*J:.56+n()*.2)}}function H(n,x,y){let m=t.slivers;for(let b=x;b<y;b++){let[A,M,v,L,F,V]=s[(b-x)%s.length],P=n()*X;l.push(A+q(P)*L*m.ring,Y(m.floor??-1/0,M+(n()-m.rise)*F),v+$(P)*V*m.ring,ie.sliver,b<m.early[0]?m.early[1]+n()*m.early[2]:m.late[0]+n()*m.late[1],m.life[0]+n()*m.life[1],n(),(m.scale[0]+n()*m.scale[1])*m.shrink)}}for(let n of t.steps)E[n]();if(r>0){let n=Q(t.stream^1540483477),{leaves:x,slivers:y}=t;I(n,x.count,Math.round(x.count*(1+r))),H(n,y.count,Math.round(y.count*(1+r)))}return{cards:new Float32Array(a),motes:new Float32Array(l)}}function Gt(t,r){if(r>=1)return t;let s=Je(r,-.42),e=[];for(let a=0;a*Se<t.length;a++){if(a*.6180339887%1>=r)continue;let l=a*Se;for(let i=0;i<Se;i++)e.push(t[l+i]*(i<8&&i%4<3?s:1))}return new Float32Array(e)}var ee=[1024,512],pe={cluster:[0,0,512,512],leaf:[512,256,256,256],bud:[768,256,256,256],wisp:[512,0,512,256]},Kt=t=>{let[r,s,e,a]=pe[t];return[r/ee[0],s/ee[1],e/ee[0],a/ee[1]]},{min:R,max:O,floor:te,ceil:se,hypot:wt,sin:ne,cos:ce,PI:Le}=Math,Ne=5,be=t=>t<0?0:t>1?1:t;function ue(t,r,s=1,e=s){return{width:t,height:r,sx:s,sy:e,light:new Float32Array(t*r),alpha:new Float32Array(t*r)}}function tt(t,r,s,[e,a],l){let i=s*a;if(i>0){if(l){t.light[r]*=1-i,t.alpha[r]*=1-i;return}t.light[r]=e*i+t.light[r]*(1-i),t.alpha[r]=i+t.alpha[r]*(1-i)}}function Ee(t,r,s,e=!1){let a=r.map(([h,d])=>[h*t.sx,d*t.sy]),l=1/0,i=-1/0,o=1/0,c=-1/0;for(let[h,d]of a)l=R(l,h),i=O(i,h),o=R(o,d),c=O(c,d);if(l=O(0,te(l)),i=R(t.width,se(i)),o=O(0,te(o)),c=R(t.height,se(c)),i<=l||c<=o)return;let f=new Float32Array(i-l);for(let h=o;h<c;h++){f.fill(0);for(let d=0;d<Ne;d++){let p=h+(d+.5)/Ne,u=[];for(let w=0;w<a.length;w++){let z=a[w],N=a[(w+1)%a.length];z[1]<=p!=N[1]<=p&&u.push(z[0]+(N[0]-z[0])*(p-z[1])/(N[1]-z[1]))}u.sort((w,z)=>w-z);for(let w=0;w+1<u.length;w+=2){let z=O(l,u[w]),N=R(i,u[w+1]);for(let S=te(z);S<N;S++)f[S-l]+=O(0,R(S+1,N)-O(S,z))/Ne}}for(let d=l;d<i;d++){let p=f[d-l];p>0&&tt(t,h*t.width+d,R(1,p),s((d+.5)/t.sx,(h+.5)/t.sy),e)}}}function xe(t,r,s,e){let a=s/2,l=.5/R(t.sx,t.sy),i=a+2*l,o=1/0,c=-1/0,f=1/0,h=-1/0;for(let[u,w]of r)o=R(o,u),c=O(c,u),f=R(f,w),h=O(h,w);if(o=O(0,te((o-i)*t.sx)),c=R(t.width,se((c+i)*t.sx)),f=O(0,te((f-i)*t.sy)),h=R(t.height,se((h+i)*t.sy)),c<=o||h<=f)return;let d=c-o,p=new Float32Array(d*(h-f)).fill(1/0);for(let u=0;u+1<r.length;u++){let[w,z]=r[u],N=r[u+1][0]-w,S=r[u+1][1]-z,T=N*N+S*S||1e-9,g=O(o,te((R(w,w+N)-i)*t.sx)),_=R(c,se((O(w,w+N)+i)*t.sx)),k=O(f,te((R(z,z+S)-i)*t.sy)),E=R(h,se((O(z,z+S)+i)*t.sy));for(let I=k;I<E;I++)for(let H=g;H<_;H++){let n=(H+.5)/t.sx-w,x=(I+.5)/t.sy-z,y=be((n*N+x*S)/T),m=wt(n-y*N,x-y*S),b=(I-f)*d+H-o;m<p[b]&&(p[b]=m)}}for(let u=f;u<h;u++)for(let w=o;w<c;w++){let z=be((a-p[(u-f)*d+w-o])/(2*l)+.5);z>0&&tt(t,u*t.width+w,z,e((w+.5)/t.sx,(u+.5)/t.sy))}}function le([t,r,...s],e=14){let a=[[t,r]];for(let l=0;l<s.length;l+=6){let[i,o,c,f,h,d]=s.slice(l,l+6);for(let p=1;p<=e;p++){let u=p/e,w=1-u,z=w*w*w,N=3*w*w*u,S=3*w*u*u,T=u*u*u;a.push([z*t+N*i+S*c+T*h,z*r+N*o+S*f+T*d])}t=h,r=d}return a}var ot=(t,r,s,e,a,l)=>le([t,r,t+(s-t)*2/3,r+(e-r)*2/3,a+(s-a)*2/3,l+(e-l)*2/3,a,l],18);function fe(t,r,s,e,a){let l=s-t,i=e-r,o=l*l+i*i;return(c,f)=>{let h=be(((c-t)*l+(f-r)*i)/o),d=1;for(;d<a.length-1&&h>a[d][0];)d++;let p=a[d-1],u=a[d],w=be((h-p[0])/(u[0]-p[0]));return[p[1]+(u[1]-p[1])*w,p[2]+(u[2]-p[2])*w]}}function at(t,r,s,e,a,l,i){let o=ce(e)*a,c=ne(e)*a,f=1/(a*a);Ee(t,l.map(([h,d])=>[r+h*o-d*c,s+h*c+d*o]),(h,d)=>i(((h-r)*o+(d-s)*c)*f,((d-s)*o-(h-r)*c)*f))}function Qe(t,r,s,e,a,l,i,o){let c=O(108,R(255,te(i-24))),f=O(134,R(255,te(i+18)));at(t,r,s,l,1,le([-.46*e,0,-.12*e,-a,.34*e,-.7*a,.66*e,0,.34*e,.7*a,-.12*e,a,-.46*e,0]),fe(-.4*e,0,.64*e,0,[[0,c,o],[.72,f,o],[1,c-10,o]]))}function vt({leaves:t,sprigs:r,reach:s,length:e,edge:a,edgeLength:l,drop:i}){let o=ue(512,512),c=Q(9088);for(let f=0;f<t;f++){let h=c()*Le*2,d=Math.sqrt(c())*s,p=ne(h)*d*.9,u=e[0]+c()*e[1];Qe(o,256+ce(h)*d,256+p,u,u*(.3+c()*.12),h+(c()-.5)*1.05,186+c()*64-p*i[0]/512,.96)}for(let f=0;f<r;f++){let h=f/r*Le*2+(c()-.5)*.18,d=a+c()*68;for(let p=-1;p<=1;p++){let u=h+p*(.14+c()*.08),w=d+(p===0?18:4),z=ne(u)*w*.9,N=(l[0]+c()*l[1])*(p===0?1.15:.92);Qe(o,256+ce(u)*w,256+z,N,N*(.22+c()*.09),u+(c()-.5)*.28,196+c()*56-z*i[1]/512,.98)}}return o}function bt(){let t=ue(256,256),r=e=>e.map(([a,l])=>[a+128,l+128]),s=r(le([-104,0,-48,-78,48,-68,114,0,48,68,-48,78,-104,0],24));return Ee(t,s,fe(30,100,236,156,[[0,175,1],[.52,255,1],[1,195,1]])),xe(t,s,5,()=>[118,.68]),xe(t,r(ot(-92,0,0,-4,92,0)),3.5,()=>[255,.58]),t}function zt(){let t=ue(256,256,1.3333333333333333);for(let[r,s,e,a,l,i]of[[86,127,54,19,-2.55,195],[106,127,52,18,-.58,202],[90,121,62,20,-2.1,214],[102,121,60,20,-1.04,220],[94,115,68,21,-1.78,232],[99,115,64,19,-1.32,240],[96,111,56,17,-1.56,250]])at(t,r,s,l,1,le([0,0,.24*e,-a,.72*e,-.72*a,e,0,.72*e,.72*a,.24*e,a,0,0]),fe(0,0,e,0,[[0,i-28,.96],[.65,R(255,i+18),.98],[1,i-6,.94]]));return t}function Mt({size:[t,r],swing:s,width:e}){let a=ue(512,256,512/t,256/r),l=Q(5521);for(let i=0;i<16;i++){let o=t*(.12+l()*.28),c=t*(.58+l()*.34),f=r*(.22+l()*.56),h=(l()-.5)*s,d=fe(o,f,c,f+h,[[0,255,0],[.35,245,.24+l()*.26],[.75,220,.18+l()*.22],[1,210,0]]);xe(a,ot(o,f,(o+c)/2,f+h*1.2,c,f+h*.4),e[0]+l()*e[1],d)}return a}function kt({length:t,rub:r}){let e=ue(512,128,512/t,1),a=Q(8849);xe(e,le([t*.04,128*.52,t*.32,128*.34,t*.68,128*.68,t*.96,128*.48],32),18,fe(0,0,t,0,[[0,255,0],[.18,255,.82],[.65,255,.92],[1,255,0]]));for(let l=0;l<28;l++){let i=a()*t*.25,o=t*(.4+a()*.52),c=128*(.2+a()*.6),f=(a()-.5)*28,h=fe(i,0,i+o,0,[[0,255,0],[.2,255,.65+a()*.3],[.72,255,.7+a()*.28],[1,255,0]]);xe(e,le([i,c,i+o*.33,c+f,i+o*.66,c-f*.75,i+o,c+f*.2],28),2+a()*5,h)}for(let l=0;l<20;l++){let i=a()*t,o=128*(.18+a()*.64),c=r[0]+a()*r[1],f=1.2+a()*3.5,h=.2+a()*.32,d=(a()-.5)*.25,p=ce(d),u=ne(d);Ee(e,Array.from({length:28},(w,z)=>{let N=z/28*Le*2,S=ce(N)*c,T=ne(N)*f;return[i+S*p-T*u,o+S*u+T*p]}),()=>[0,h],!0)}return e}function At(t,r){t*=.5,r*=.5;let s=ne(t*.41+r*.29)*ce(t*.19-r*.47)*.65+ne(t*1.07-r*.79)*.35;return O(0,R(255,Math.round(128+s*90)))}function ve(t,r,[s,e,a,l]){for(let i=0;i<l;i++)for(let o=0;o<a;o++){let c=r.alpha[i*a+o];if(c<1/512)continue;let f=4*((e+l-1-i)*ee[0]+s+o),h=Math.round(r.light[i*a+o]/c);t[f]=t[f+2]=h,t[f+1]=At(o,i),t[f+3]=Math.round(c*255)}}var _t=.44*255;function Ve(t,r,s=1){let e=0;for(let a=0;a<r;a++)for(let l=0;l<r;l++)t.data[4*(a*t.width+l)+3]*s>=_t&&e++;return e/(r*r)}function Tt(t,[r,s],e){let a=[{data:t,width:r,height:s}],l=Ve(a[0],512);for(let i=1;i<e;i++){let o=a[i-1],c=o.width>>1,f=o.height>>1,h=new Uint8Array(c*f*4);for(let d=0;d<f;d++)for(let p=0;p<c;p++)for(let u=0;u<4;u++){let w=4*(2*d*o.width+2*p)+u,z=4*o.width;h[4*(d*c+p)+u]=o.data[w]+o.data[w+4]+o.data[w+z]+o.data[w+z+4]+2>>2}a.push({data:h,width:c,height:f})}for(let i=3;i<e;i++){let o=a[i],c=512>>i,f=1,h=3;if(!(Ve(o,c)>=l)){for(let d=0;d<12;d++){let p=(f+h)/2;Ve(o,c,p)<l?f=p:h=p}for(let d=0;d<c;d++)for(let p=0;p<c;p++){let u=4*(d*o.width+p)+3;o.data[u]=R(255,Math.round(o.data[u]*h))}}}return a}function rt(t){return t.userData.shared=!0,t.needsUpdate=!0,t}function Ft(t){let r=new Uint8Array(ee[0]*ee[1]*4);ve(r,vt(t),pe.cluster),ve(r,bt(),pe.leaf),ve(r,zt(),pe.bud),ve(r,Mt(t.wisp),pe.wisp);let s=new Fe(r,...ee,Oe);return s.mipmaps=Tt(r,ee,7),s.magFilter=_e,s.minFilter=Te,s.anisotropy=4,rt(s)}function Pt(t){let r=kt(t.brush),{width:s,height:e}=r,a=new Uint8Array(s*e);for(let i=0;i<e;i++)for(let o=0;o<s;o++)a[(e-1-i)*s+o]=Math.round(r.alpha[i*s+o]*255);let l=new Fe(a,s,e,We);return l.wrapS=$e,l.magFilter=_e,l.minFilter=Te,l.generateMipmaps=!0,l.unpackAlignment=1,rt(l)}var et=new WeakMap;function Zt(t){let r=et.get(t);return r||et.set(t,r={leaf:Ft(t),brush:Pt(t)}),r}var nt=12,ye=`
  #define LOBES ${nt}
  uniform vec4 lobeAt[LOBES],lobeSize[LOBES];
  // Metres of foliage between p and the edge of the crown along d.
  float leavesAlong(vec3 p,vec3 d){
    float total=0.;
    for(int i=0;i<LOBES;i++){
      if(lobeSize[i].x<=0.)continue;
      vec3 o=(p-lobeAt[i].xyz)/lobeSize[i].xyz,q=d/lobeSize[i].xyz;
      float a=dot(q,q),b=dot(o,q),e=b*b-a*(dot(o,o)-1.);
      if(e<=0.)continue;
      e=sqrt(e);
      total+=max(0.,(-b+e)/a)-max(0.,(-b-e)/a);
    }
    return total;
  }`,Ie=`
  vec3 aces(vec3 c){return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);}
  vec3 shown(vec3 c){c=max(c,vec3(0.));return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
  vec3 skyAt(vec3 d){return mix(vec3(.10,.115,.085),mix(vec3(.62,.72,.80),vec3(.26,.43,.72),clamp(d.y,0.,1.)),smoothstep(-.12,.10,d.y));}
  // Albedo in light, sun visibility and sky visibility in, display colour out.
  vec3 natural_(vec3 albedo,vec3 N,vec3 V,vec3 L,float clear,float open,float rough,float thin){
    vec3 H=normalize(L+V),sunColor=vec3(1.,.88,.66)*4.6;
    float nl=dot(N,L),nv=max(abs(dot(N,V)),.05),nh=max(dot(N,H),0.),a=rough*rough;
    float d=nh*nh*(a*a-1.)+1.,D=a*a/(3.14159*d*d),k=a*.5;
    float G=1./(4.*(max(nl,0.)*(1.-k)+k)*(nv*(1.-k)+k)),F=.04+.96*pow(1.-max(dot(V,H),0.),5.);
    vec3 direct=sunColor*clear*(albedo*max((nl+.25*thin)/(1.+.25*thin),0.)/3.14159*2.+min(D*G*F,1.2)*max(nl,0.)*.5);
    float through=thin*(.35*max(-nl,0.)+.65*pow(max(dot(-V,L),0.),4.));
    direct+=sunColor*clear*through*albedo*vec3(1.15,1.25,.45);
    vec3 R=reflect(-V,N);
    float rim=.04+(1.-rough)*.5*pow(1.-nv,5.);
    vec3 sky=(albedo*(skyAt(N)+vec3(.04,.055,.03))+skyAt(R)*rim*.55)*open;
    return shown(aces(direct+sky*.62));
  }`;function eo({lobes:t}){let r=[],s=[];for(let e=0;e<nt;e++){let a=t[e];r.push(a?new he(a[0],a[1],a[2],0):new he),s.push(a?new he(a[3]*.98,a[4]*.98,a[5]*.98,0):new he)}return{lobeAt:{value:r},lobeSize:{value:s}}}var to=t=>new C(...t.light).normalize();var Me=(t,r,s)=>{let e=Math.max(0,Math.min(1,(t-r)/(s-r)));return e*e*(3-2*e)},it=t=>(t%10+10)%10,Re=t=>Me(t,1.4,2.75)*(1-Me(t,4.1,6.8));function ct(t,[r,s,e,a,l,i,o]){let c=Math.max(0,t-r);return Math.exp(-c*s)*Math.sin(c*e)*Me(t,r,a)*(1-Me(t,l,i))*o}function st({ambient:t,gust:r,rebound:s},e){return Math.sin(e/10*Math.PI*2)*t+Re(e)*r+ct(e,s)}function ro(t,r,s,e={}){let a=it(r),l=it(a-t.lag*s),i=Re(a),o=st(t,a),c=st(t,l)*t.crown,[f,h,d]=t.flutter;return e.time=a,e.gust=i,e.stem=o,e.crown=c,e.droop=t.droop?Re(l)*t.droop[0]+ct(l,t.droop.slice(1)):0,e.flutter=f+i*h+Math.abs(c-o)*d,e}var St=6,Be="uniform vec3 shade,body,light,glow,moss;",Nt=`
  vec3 inked(vec3 c){c=max(c,vec3(0.));return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}`,ke=`${Nt}
  // The strokes were painted over a dark stage in display values. A linear
  // target mixes light instead, so it needs a coverage that ends up the same.
  vec4 wash(vec3 c,float a){
    if(linearToOutputTexel(vec4(.25)).x>.3)return vec4(inked(c),a);
    const vec3 luma=vec3(.2126,.7152,.0722);
    float ink=max(dot(c,luma),.24),paper=.14;
    float cover=(inked(vec3(mix(paper,ink,a))).x-inked(vec3(paper)).x)/(inked(vec3(ink)).x-inked(vec3(paper)).x);
    return vec4(inked(c),clamp(cover,0.,1.));
  }`,lt=`
  #define TOUCHES ${St}
  uniform float time,wind,stem,crown,droop,flutter,height,reach,gate,stump;
  uniform vec3 seen;
  uniform vec2 heading;
  uniform vec4 touch[TOUCHES],shove[TOUCHES];
  const float BEAT=.62831853;
  vec2 downwind(float ahead,float side){return heading*ahead+vec2(-heading.y,heading.x)*side;}
  // Soft bodies that lean on the plant: a push along their way, and outwards.
  vec3 pressed(vec3 p){
    vec3 move=vec3(0.);
    for(int i=0;i<TOUCHES;i++){
      vec3 d=p-touch[i].xyz;
      float r=dot(d,d)/max(touch[i].w*touch[i].w,1e-6);
      if(r>=1.)continue;
      move+=(1.-r)*(1.-r)*(shove[i].xyz+d/(length(d)+.15)*shove[i].w);
    }
    return move;
  }`,so=`
  attribute vec4 cardX,cardY,cardAt,cardFace;
  uniform vec4 sway[9],beat[9],lift[9],rule[9];
  uniform float ripple;
  uniform vec4 cells[3];
  varying vec2 cloth,patch_;
  varying vec3 normal_,world,rest;
  varying vec4 card;
  #ifdef NATURAL
  varying vec2 air_;
  uniform vec3 sun;
  ${ye}
  #endif
  ${lt}
  void main(){
    int k=int(cardFace.w+.5);
    vec4 s=sway[k],b=beat[k],l=lift[k],r=rule[k];
    vec2 c=position.xy;
    // An open crown: cards near the hidden body fold first, then the rest.
    float open=0.;
    if(gate>0.&&cardAt.y>stump)
      open=smoothstep(0.,.34,gate*1.34-(clamp((distance(cardAt.xyz,seen)-height*.22)/(height*.72),0.,1.)*.72+fract(cardY.w*1.618)*.28));
    vec3 p=cardAt.xyz+(cardX.xyz*c.x+cardY.xyz*c.y)*(1.-open)+vec3(cardFace.x,.35,cardFace.z)*open*.30;
    vec4 cell=cells[k==4?2:k>6?1:0];
    cloth=cell.xy+(c+.5)*cell.zw;
    patch_=c+.5;
    normal_=cardFace.xyz;
    card=vec4(cardX.w,cardY.w,cardAt.w,cardFace.w);
    rest=p;
    #ifdef NATURAL
    air_=vec2(exp(-leavesAlong(cardAt.xyz+cardFace.xyz*.12,sun)*1.9),.14+.86*exp(-leavesAlong(cardAt.xyz+cardFace.xyz*.12,vec3(0.,1.,0.))*1.15));
    #endif
    float h=clamp(p.y/height,0.,1.),x=dot(p.xz,heading),phase=cardY.w;
    float far=reach>0.?clamp(length(p.xz)/reach,0.,1.):0.;
    float bend=h*h*mix(crown,stem,r.w)*wind;
    bend*=1.+ripple*sin(time*BEAT*3.-clamp((x+2.4)/4.8,0.,1.)*2.5);
    float edge=length(c)*2.;
    float tip=r.y<.5?1.:r.y<1.5?edge:patch_.y*patch_.y;
    float ahead=bend*s.x+sin(time*BEAT*b.y+phase*b.z+x*b.w)*b.x*(r.x+flutter)*tip*mix(1.,.35+.65*h,r.z)
      +sin(time*BEAT*3.+phase+p.y*.8)*l.w*edge;
    float side=bend*s.z+cos(time*BEAT*7.+phase*2.)*l.z*flutter*tip;
    vec3 push=pressed(cardAt.xyz)*(.45+.55*h);
    p.y-=abs(bend)*h*s.y+far*far*h*droop*wind*s.w-cos(time*BEAT*l.y+phase)*l.x*flutter*tip;
    p.xz+=downwind(ahead,side);
    p+=push*(.86+.28*edge*sin(phase*7.));
    vec4 at=modelMatrix*vec4(p,1.);
    world=at.xyz;
    gl_Position=open>=1.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*at;
  }`,Vt=`
  uniform sampler2D sheet;
  uniform vec3 sun;
  uniform float time,grain,shine;
  uniform vec2 form;
  ${Be}
  varying vec2 cloth,patch_;
  varying vec3 normal_,world,rest;
  varying vec4 card;
  ${ke}
  #ifdef NATURAL
  varying vec2 air_;
  uniform float natural;
  ${Ie}
  #endif`,Lt=`
  vec3 paint(vec4 tex,vec3 N,vec3 V){
    float lit=dot(N,sun),facing=1.-abs(dot(N,V)),dark=step(card.x,-.2);
    vec3 c;
    if(card.w<1.5){
      float tone=clamp(lit*.36+.34+card.x*.85+(tex.r-.75)*.45+card.z*.10,0.,1.);
      c=mix(shade*vec3(.88,.96,1.05),body*.90,smoothstep(.10,.65,tone));
      c=mix(c,light*.85,smoothstep(.68,.96,tone));
      return c+vec3(.04,.09,.085)*pow(facing,1.6)*dark;
    }
    if(card.w<2.5){
      #ifdef PAPER_LEAF
      float paper=(tex.g-.5)*.14*grain;
      #else
      float paper=(noise(rest.xy*11.)*.65+noise(rest.xy*26.)*.35-.5)*.12*grain;
      #endif
      float sunny=lit*.42+form.x+card.x+clamp(N.y,-1.,1.)*form.y;
      float tone=clamp(sunny+(tex.r-.72)*.56+card.z*.13+paper,0.,1.);
      c=mix(shade*vec3(.92,1.,1.08),body,smoothstep(.08,.54,tone));
      c=mix(c,light*vec3(1.02,1.01,.95),smoothstep(.58,.92,tone));
      c+=light*pow(facing,2.)*smoothstep(.52,.96,sunny)*(.13+.13*shine);
      c+=vec3(.055,.115,.105)*pow(facing,1.6)*dark;
      float rim=smoothstep(.44,.55,tex.a)*(1.-smoothstep(.55,.78,tex.a));
      return mix(c,c*vec3(.78,.85,.81),rim*.34*grain);
    }
    if(card.w<3.5){
      float shimmer=.5+.5*sin(time*.62831853*4.+card.y);
      return mix(light,glow,.20+.26*shine*(.65+.35*shimmer))*(.92+tex.r*.15);
    }
    float tone=lit*.44+.48+card.x;
    if(card.w>7.5){
      vec3 young=mix(body,moss,.55);
      c=mix(young*.72,mix(young,light,.35),smoothstep(.22,.85,tone));
    }else{
      c=mix(shade,body,smoothstep(.10,.52,tone));
      c=mix(c,light,smoothstep(.54,.88,tone));
    }
    return c*(.86+tex.r*.20);
  }
  float cut(){return card.w<1.5?.42:card.w<2.5?.44:card.w<3.5?.48:.38;}`,Et=`
  vec3 paint(vec4 tex,vec3 N,vec3 V){
    float lit=dot(N,sun),facing=1.-abs(dot(N,V));
    vec3 c;
    if(card.w<.5){
      float tone=clamp(clamp(lit*.30+.16+card.x*.5,.10,.65)+(tex.r-.68)*.50+card.z*.08,.04,.82);
      c=mix(shade*vec3(.84,.96,1.10),body*.88,smoothstep(.08,.68,tone));
      return c+vec3(.036,.085,.084)*(smoothstep(.58,.94,tex.r)*.5+pow(facing,1.7)*.55);
    }
    if(card.w<1.5){
      float tone=clamp(clamp(lit*.34+.26+card.x*.75,.12,1.)+(tex.r-.68)*.52+card.z*.10,.04,1.);
      c=mix(shade*vec3(.84,.95,1.08),body*.86,smoothstep(.08,.66,tone));
      c=mix(c,light*.80,smoothstep(.72,.98,tone));
      return c+vec3(.032,.075,.078)*smoothstep(.62,.96,tex.r);
    }
    if(card.w<2.5){
      #ifdef PAPER_LEAF
      float paper=(tex.g-.5)*.13*grain;
      #else
      float paper=(noise(rest.xy*13.5)-.5)*.13*grain;
      #endif
      float sunny=lit*.46+.34+card.x+clamp(N.y,-1.,1.)*.28+mix(-.18,.14,smoothstep(.28,1.98,rest.y));
      float base=clamp(sunny,.14,1.);
      float tone=clamp(base+(tex.r-.68)*.56+card.z*.12+paper,.04,1.);
      c=mix(shade*vec3(.88,1.,1.12),body,smoothstep(.08,.54,tone));
      c=mix(c,light*vec3(1.03,1.01,.94),smoothstep(.62,.94,tone));
      c+=light*pow(facing,2.)*smoothstep(.56,.96,sunny)*(.12+.12*shine);
      c+=vec3(.042,.098,.096)*(smoothstep(.56,.94,tex.r)*.55+pow(facing,1.7)*.65)*(1.-smoothstep(.12,.46,base));
      float rim=smoothstep(.44,.55,tex.a)*(1.-smoothstep(.55,.78,tex.a));
      return mix(c,c*vec3(.76,.84,.80),rim*.38*grain);
    }
    if(card.w<3.5){
      float shimmer=.5+.5*sin(time*.62831853*4.+card.y);
      return mix(light,glow,.22+.28*shine*(.65+.35*shimmer))*(.92+tex.r*.15);
    }
    if(card.w<4.5){
      float tone=lit*.46+.40+card.x*.7;
      c=mix(mix(shade,body,smoothstep(.08,.52,tone)),light,smoothstep(.56,.88,tone));
      return mix(c,mix(light,glow,.32),smoothstep(.50,.92,patch_.y)*.36)*(.88+tex.r*.18);
    }
    if(card.w<5.5)return mix(shade*1.05,mix(body,moss,.55+.30*card.z),smoothstep(.28,.90,tex.r));
    if(card.w<6.5)return mix(shade*vec3(.80,.94,1.10),body*.72,smoothstep(.45,.96,tex.r));
    float tone=lit*.46+.38+card.x;
    return mix(mix(shade,body,smoothstep(.08,.54,tone)),light,smoothstep(.60,.90,tone))*(.86+tex.r*.20);
  }
  float cut(){return card.w>6.5?.38:card.w>2.5&&card.w<3.5?.48:.43;}`,co=t=>`${Vt}
  ${t?Et:Lt}
  void main(){
    vec4 tex=texture2D(sheet,cloth);
    if(tex.a<cut())discard;
    vec3 N=normalize(normal_),V=normalize(cameraPosition-world),c=paint(tex,N,V);
    #ifdef NATURAL
    // Leaves break the smooth normal of the lobe; young tips are brighter.
    vec3 leafy=normalize(N+(vec3(tex.r,tex.g,fract(card.y))-vec3(.72,.5,.5))*.55);
    vec3 albedo=inked(mix(mix(body,light,.30+.25*card.z*.5),light,step(2.5,card.w)*step(card.w,4.5)*.6))*(.55+.75*tex.r);
    c=mix(c,natural_(albedo,leafy,V,sun,air_.x,air_.y*(.45+.55*tex.r),.46,1.),natural);
    #endif
    gl_FragColor=vec4(inked(c),1.);
  }`,lo=`
  attribute vec3 limb;
  uniform vec4 swayStem,swayTwig;
  uniform float follow,turn;
  varying vec3 normal_,world,rest,branch;
  varying vec2 wrap;
  varying float saw;
  #ifdef NATURAL
  varying vec2 air_;
  uniform vec3 sun;
  ${ye}
  #endif
  ${lt}
  void main(){
    wrap=uv;
    branch=limb;
    rest=position;
    saw=mix(height*1.2,stump,gate*(2.-gate));
    #ifdef NATURAL
    air_=vec2(exp(-leavesAlong(position+normal*.03,sun)*1.05),.30+.70*exp(-leavesAlong(position+normal*.03,vec3(0.,1.,0.))*.55));
    #endif
    vec3 p=position;
    float h=clamp(p.y/height,0.,1.),far=reach>0.?clamp(length(p.xz)/reach,0.,1.):0.;
    float twig=step(9.5,limb.y),t=clamp(limb.x,0.,1.),late=mix(1.,t,follow);
    float bend=h*h*wind*mix(stem*swayStem.x,mix(stem*swayStem.x,crown*swayTwig.x,late),twig);
    vec4 s=mix(swayStem/swayStem.x,swayTwig/swayTwig.x,twig);
    float sag=mix(swayStem.w,mix(swayStem.w,swayTwig.w,t),twig);
    p.y-=abs(bend)*h*s.y+far*far*h*droop*wind*sag;
    p.xz+=downwind(bend,bend*s.z);
    p+=pressed(position)*(.45+.55*h)*(1.-smoothstep(.012,.13,limb.z));
    vec3 n=normal;
    n.xz-=heading*h*stem*wind*turn*(1.-twig);
    normal_=normalize(mat3(modelMatrix)*n);
    vec4 at=modelMatrix*vec4(p,1.);
    world=at.xyz;
    gl_Position=projectionMatrix*viewMatrix*at;
  }`,It=`
  // Noise that closes around the limb: the columns wrap with the bark.
  float ring(vec2 p,float period){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    float a=mod(i.x,period),b=mod(i.x+1.,period);
    return mix(mix(hash(vec2(a,i.y)),hash(vec2(b,i.y)),f.x),mix(hash(vec2(a,i.y+1.)),hash(vec2(b,i.y+1.)),f.x),f.y);
  }
  vec3 paintBark(vec3 N,vec3 V,float lit,out vec3 base,out float white,out float paper){
    float around=wrap.x*6.2831853;
    #ifdef SOFT_BARK
    vec2 seamless=vec2(cos(around),sin(around));
    paper=noise(rest.xy*5.5+rest.zy*5.5)*.62+noise(rest.xz*8.+vec2(0.,rest.y*12.))*.38;
    float dry=noise(seamless*2.4+vec2(0.,rest.y*1.8));
    vec3 wood=bark*(.90+noise(seamless*6.5+vec2(0.,rest.y*1.4))*.20);
    vec3 tint=vec3(.95,.96,.94);
    #else
    paper=noise(rest.xy*6.5+rest.zy*4.5)*.65+noise(rest.xy*15.)*.35;
    float dry=ring(vec2(wrap.x*28.,rest.y*2.4),28.)*.65+ring(vec2(wrap.x*54.,rest.y*5.2),54.)*.35;
    vec3 wood=bark,tint=vec3(.96,.97,.95);
    #endif
    float line=collar.x+(dry-.5)*collar.z+sin(around-.75)*collar.w;
    white=(1.-step(.5,branch.y))*(1.-smoothstep(line-collar.y,line+collar.y,rest.y));
    base=mix(wood,pale*tint,white);
    float band=smoothstep(-.22,.28,lit+(paper-.5)*.20*grain),high=smoothstep(.48,.78,lit+(paper-.5)*.14);
    vec3 c=base*mix(mix(vec3(.40,.48,.46),vec3(.48,.55,.54),white),mix(vec3(1.06,1.05,1.),vec3(1.02,1.01,.98),white),band);
    c+=base*high*.11;
    #ifdef SOFT_BARK
    c*=mix(.84,1.,smoothstep(0.,.24,rest.y));
    #endif
    c*=1.-top.z*smoothstep(top.x,top.y,rest.y);
    float edge=1.-clamp(dot(N,V),0.,1.);
    c=mix(c,c*vec3(.48,.56,.53),clamp(smoothstep(.55,.92,edge)*.38*grain,0.,.72));
    return c*(1.+(paper-.5)*.15*grain);
  }`,fo=`
  uniform vec3 sun,bark,pale;
  uniform float grain;
  uniform vec4 collar;
  uniform vec3 top,heart;
  uniform float gate;
  varying float saw;
  varying vec3 normal_,world,rest,branch;
  varying vec2 wrap;
  ${ke}
  #ifdef NATURAL
  varying vec2 air_;
  uniform float natural;
  ${Ie}
  #endif
  ${It}
  void main(){
    if(gate>0.&&rest.y>saw)discard;
    vec3 N=normalize(normal_),V=normalize(cameraPosition-world);
    if(!gl_FrontFacing){
      if(gate<=0.)discard;
      // Inside of a sawn limb. Follow the view to the plane of the cut and
      // paint the end grain there.
      float lift=world.y+(saw-rest.y),t=(lift-cameraPosition.y)/(world.y-cameraPosition.y);
      vec3 cut=cameraPosition+(world-cameraPosition)*t;
      float r=length(cut.xz-heart.xy)/max(heart.z,1e-3);
      float rings=.5+.5*sin(r*30.+noise(cut.xz*9.)*2.6);
      vec3 grain_=mix(pale*vec3(.98,.86,.66),pale*vec3(.80,.62,.42),rings*.55*step(branch.y,.5));
      grain_=mix(grain_,bark*1.6,smoothstep(.84,1.02,r)*step(branch.y,.5));
      gl_FragColor=vec4(inked(grain_*(.86+.2*noise(cut.xz*40.))),1.);
      return;
    }
    float lit=dot(N,sun);
    if(branch.y>9.5){
      vec3 c=bark*mix(.42,.78,smoothstep(.2,.85,lit*.5+.5));
      #ifdef NATURAL
      c=mix(c,natural_(inked(bark*1.7+.04),N,V,sun,air_.x,air_.y,.72,0.),natural);
      #endif
      gl_FragColor=vec4(inked(c),1.);
    }else{
      vec3 base;
      float white,paper;
      vec3 c=paintBark(N,V,lit,base,white,paper);
      #ifdef NATURAL
      c=mix(c,natural_(inked(base*mix(1.7,.82,white)+.03)*(.7+.6*paper),N,V,sun,air_.x,air_.y,.78,0.),natural);
      #endif
      gl_FragColor=vec4(inked(c),1.);
    }
  }`,ho=`
  attribute vec4 origin,flight;
  uniform float time,wind,gust,density,shine,curled,moteSize,gate,stump;
  uniform vec2 heading,size[5];
  uniform vec4 cells[2],leaf[4],sliver[4],fade,wispWay,moteWay;
  uniform vec2 dewWay;
  varying vec2 cloth,patch_;
  varying vec4 mote;
  const float BEAT=.62831853,PI=3.14159265;
  vec3 downwind(vec3 v){return vec3(heading.x*v.x-heading.y*v.z,v.y,heading.y*v.x+heading.x*v.z);}
  mat3 tumble(vec3 r){
    vec3 c=cos(r),s=sin(r);
    return mat3(c.y*c.z,-c.y*s.z,s.y,
      s.x*s.y*c.z+c.x*s.z,-s.x*s.y*s.z+c.x*c.z,-s.x*c.y,
      -c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z+s.x*c.z,c.x*c.y);
  }
  void main(){
    float kind=origin.w,seed=flight.z;
    patch_=uv;
    cloth=uv;
    mote=vec4(0.,seed,0.,kind);
    gl_Position=vec4(2.,2.,2.,1.);
    int k=int(kind+.5);
    vec2 c=(uv-.5)*size[k]*flight.w;
    if(k==4){
      float w=time*BEAT*flight.y+flight.x;
      vec3 p=origin.xyz+vec3(0.,cos(w)*moteWay.y,0.)
        +downwind(vec3(sin(w)*moteWay.x+gust*moteWay.w*wind*seed,0.,sin(time*BEAT*flight.y+flight.x*1.3)*moteWay.z));
      mote.x=(.38+.62*(.5+.5*sin(time*BEAT*3.+flight.x)))*(.32+.68*shine)*(1.-gate*step(stump,p.y));
      vec4 at=modelViewMatrix*vec4(p,1.);
      at.xy+=(uv-.5)*moteSize*(19.+22.*seed)*(.68+.52*shine);
      gl_Position=projectionMatrix*at;
      return;
    }
    float age=mod(time-flight.x+10.,10.)/flight.y;
    if(age>1.||(k<2&&seed>density))return;
    if(k<2){
      bool micro=k==1;
      vec4 a=micro?sliver[0]:leaf[0];
      float drive=(a.x+a.y*seed)*(a.z+a.w*wind);
      vec3 way,turn;
      vec2 floor_;
      float fresh,old;
      if(micro){
        vec4 b=sliver[1],f=sliver[2];
        way=vec3(drive*pow(age,.78)+sin(age*f.x+seed*f.y)*b.x,
          sin(min(age,1.)*PI)*sliver[3].z-b.y*age*age+sin(age*6.+seed*7.)*b.z,
          cos(age*f.z+seed*f.w)*b.w*age);
        turn=vec3(age*6.5+seed*6.28,age*5.2+seed*4.1,age*8.+seed*3.3);
        floor_=sliver[3].xy;fresh=.12;old=.72;
      }else{
        vec4 b=leaf[1],f=leaf[2],s=leaf[3];
        float glide=b.x+seed*2.5;
        float loft=f.w*sin(min(age*3.2,PI))*(.40+.26*seed)*clamp(wind,.3,1.5);
        way=vec3(drive*pow(age,b.y)+sin(age*glide+seed*12.)*b.z*age,
          loft-(f.x*age+f.y*age*age)*(.85+.3*seed)+sin(age*glide*1.5+seed*6.)*f.z,
          cos(age*glide*.9+seed*9.)*s.x*age+(seed-s.y)*s.z*age);
        turn=vec3(age*(3.8+seed*3.)+seed*6.28,age*(2.8+seed*2.)+sin(age*glide)*.85,sin(age*glide+seed*4.)*1.15);
        floor_=fade.xy;fresh=.08;old=b.w;
      }
      vec3 p=origin.xyz+downwind(way);
      mat3 R=tumble(turn);
      bool bowl=!micro||curled>.5;
      vec3 n=normalize(R*(bowl?normal:vec3(0.,0.,1.)));
      mote.x=smoothstep(0.,fresh,age)*(1.-smoothstep(old,1.,age))*smoothstep(floor_.x,floor_.y,p.y)*(1.-gate*smoothstep(stump,stump+.6,p.y));
      mote.z=bowl?abs(n.y)*.65+(n.x*.5+.5)*.35:abs(n.y);
      cloth=cells[0].xy+uv*cells[0].zw;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p+R*(bowl?position*flight.w:vec3(c,0.)),1.);
      return;
    }
    if(k==2){
      mote.x=sin(age*PI)*.34*clamp(wind,.25,1.5)*(1.-gate);
      vec3 p=origin.xyz+downwind(vec3(age*wispWay.x*wind,age*wispWay.y-age*age*wispWay.z,0.));
      float a=-.18+(seed-.5)*.24,s=sin(a),co=cos(a);
      vec4 at=modelViewMatrix*vec4(p,1.);
      at.xy+=vec2(c.x*co-c.y*s,c.x*s+c.y*co)*(.62+age*wispWay.w);
      cloth=cells[1].xy+uv*cells[1].zw;
      gl_Position=projectionMatrix*at;
      return;
    }
    vec3 p=origin.xyz+downwind(vec3(dewWay.x*age*wind,-dewWay.y*age*age,0.));
    mote.x=smoothstep(0.,.14,age)*(1.-smoothstep(.70,1.,age))*smoothstep(fade.z,fade.w,p.y)*(1.-gate);
    vec2 way=(modelViewMatrix*vec4(downwind(vec3(dewWay.x*wind,-2.*dewWay.y*max(age,.08),0.)),0.)).xy;
    vec2 up=length(way)>1e-4?-normalize(way):vec2(0.,1.);
    vec4 at=modelViewMatrix*vec4(p,1.);
    at.xy+=vec2(up.y,-up.x)*c.x+up*c.y;
    gl_Position=projectionMatrix*at;
  }`,mo=`
  uniform sampler2D sheet;
  ${Be}
  varying vec2 cloth,patch_;
  varying vec4 mote;
  ${ke}
  void main(){
    float a=mote.x,seed=mote.y,facing=mote.z;
    if(a<=.008)discard;
    vec3 c;
    if(mote.w>3.5){
      float d=length(patch_-.5)*2.;
      if(d>1.)discard;
      float core=exp(-d*d*7.5);
      c=mix(glow,vec3(1.,1.,.92),core*.58);
      a=clamp((core+exp(-d*d*2.1)*.48)*a*.85,0.,.92);
    }else if(mote.w>2.5){
      float x=(patch_.x-.5)*2.;
      #ifdef SHRUB
      float drop=exp(-(x*x*5.2+pow((patch_.y-.24)*3.5,2.)))+exp(-(x*x*8.+pow((patch_.y-.54)*1.8,2.)))*.52;
      c=mix(vec3(.86,1.,.94),glow,.30);
      a=clamp(drop*a*.74,0.,.84);
      #else
      float drop=exp(-(x*x*6.+pow((patch_.y-.24)*3.8,2.)))+exp(-(x*x*9.+pow((patch_.y-.52)*1.9,2.)))*.45;
      c=mix(vec3(.80,.98,.92),glow,.35);
      a=min(1.,drop*a*.68);
      #endif
    }else{
      vec4 tex=texture2D(sheet,cloth);
      if(mote.w>1.5){
        c=mix(light,glow,.42+.22*seed);
        a*=tex.a;
      }else{
        if(tex.a<.26)discard;
        if(mote.w>.5){
          c=mix(body,light,clamp(seed*.55+facing*.55,0.,1.))*(.88+tex.r*.2);
          a*=tex.a*.90;
        }else{
          c=mix(body,light,smoothstep(.14,.74,seed*.45+facing*.65));
          c=mix(shade*1.18,c,.42+.58*facing);
          c=mix(c,glow,pow(facing,2.6)*.28)*(.88+tex.r*.24);
          a*=tex.a;
        }
      }
    }
    if(a<.008)discard;
    gl_FragColor=wash(c,a);
  }`,po=`
  attribute vec2 part;
  uniform float time,ripple;
  uniform vec2 heading;
  varying vec2 wrap,strand;
  varying vec3 normal_,world,rest;
  void main(){
    wrap=uv;
    strand=part;
    vec3 p=position;
    if(part.y<.5)p.y+=sin(uv.x*9.-time*.62831853*6.+part.x*2.)*ripple;
    if(abs(part.y-1.)>.5)p.xz=heading*p.x+vec2(-heading.y,heading.x)*p.z;
    rest=p;
    vec4 at=modelMatrix*vec4(p,1.);
    world=at.xyz;
    normal_=normalize(mat3(modelMatrix)*normal);
    gl_Position=projectionMatrix*viewMatrix*at;
  }`,xo=`
  uniform sampler2D brush;
  uniform float time,gust,shine,ribbons,gate;
  uniform vec4 gain,swirl;
  ${Be}
  varying vec2 wrap,strand;
  varying vec3 normal_,world,rest;
  const float PI=3.14159265;
  #ifdef NATURAL
  uniform vec3 sun;
  uniform float natural;
  ${ye}
  #endif
  ${ke}
  void main(){
    vec3 c;
    float a,turn=time*.1;
    if(strand.y<.5){
      float gap=wrap.x-fract(turn*4.-.52-strand.x*.16);
      float packet=smoothstep(-.62,-.08,gap)*(1.-smoothstep(0.,.20,gap));
      float hair=texture2D(brush,vec2(wrap.x*1.2-turn*5.,wrap.y)).r;
      float ends=pow(max(0.,sin(wrap.x*PI)),1.1)*sin(wrap.y*PI);
      a=clamp(hair*packet*ends*(gain.x+(1.-gain.x)*gust)*gain.y*(abs(strand.x-1.)<.2?gain.w:1.),0.,.86)*ribbons;
      c=mix(mix(body,light,.55),glow,smoothstep(.45,.92,hair)*.65);
    }else if(strand.y<1.5){
      float face=pow(abs(dot(normalize(normal_),normalize(cameraPosition-world))),1.4);
      float across=sin(wrap.x*PI),rays=.65+.35*sin(wrap.x*15.70796+strand.x*1.4);
      float down=smoothstep(0.,.32,wrap.y)*(1.-smoothstep(.58,1.,wrap.y));
      float pulse=.74+.26*sin(time*.62831853*2.+strand.x*2.1);
      a=across*across*rays*down*pulse*face*gain.z*(.42+.58*shine);
      c=glow;
      #ifdef NATURAL
      // Shafts stay where the sun really passes between the lobes.
      a*=mix(1.,2.6*exp(-leavesAlong(rest,sun)*1.6),natural);
      c=mix(c,vec3(1.,.95,.78),natural*.6);
      #endif
    }else{
      float window=smoothstep(2.9,4.,time)*(1.-smoothstep(6.6,8.2,time));
      float hair=texture2D(brush,vec2(wrap.x*1.2-turn*4.,wrap.y)).r;
      a=clamp(hair*sin(wrap.x*PI)*pow(max(0.,sin(wrap.y*PI)),1.2)*window*swirl.x,0.,swirl.y)*ribbons;
      c=mix(light,glow,.52);
    }
    a*=1.-gate;
    if(a<.004)discard;
    gl_FragColor=wash(c,a);
  }`,uo=`
  varying vec3 rest;
  void main(){rest=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,yo=`
  uniform vec3 sun,heart;
  uniform float natural,gate,radius,time;
  varying vec3 rest;
  ${ye}
  void main(){
    float leaves=1.-exp(-leavesAlong(rest,sun)*.9*(1.-gate));
    float mottled=mix(.62,1.,smoothstep(.30,.62,noise(rest.xz*2.6+sin(time*.62831853)*.10)*.6+noise(rest.xz*6.3)*.4));
    vec2 way=normalize(sun.xz);
    float ahead=dot(rest.xz-heart.xy,-way),off=abs(dot(rest.xz-heart.xy,vec2(-way.y,way.x)));
    float trunk=heart.z>0.?step(0.,ahead)*(1.-smoothstep(heart.z*.7,heart.z*1.3,off))*(1.-smoothstep(1.,3.4,ahead)):0.;
    float contact=exp(-dot(rest.xz-heart.xy,rest.xz-heart.xy)*(heart.z>0.?3.2:.42))*.55;
    float a=max(max(leaves*mottled*.62,trunk*.55),contact)*(1.-smoothstep(radius*.72,radius,length(rest.xz)))*natural;
    if(a<.004)discard;
    gl_FragColor=vec4(.004,.010,.012,a);
  }`;var Rt=10;function ft(t,r,s,e,a,l,i,o){let c=new we(t),{normals:f,binormals:h}=c.computeFrenetFrames(e,!1),d=o.position.length/3,p=new C,u=new C,[w,z]=i.flare,[N,S,T,g]=i.flute;for(let _=0;_<=e;_++){let k=_/e;c.getPointAt(k,p);let E=r+(s-r)*Math.pow(k,i.taper);l===0&&k<w&&(E+=(1-k/w)**2*z);for(let I=0;I<=a;I++){let H=I/a*Math.PI*2,n=l===0&&k<N?1+S*Math.sin(H*5+k*T)*Math.pow(1-k/N,g):1;u.copy(f[_]).multiplyScalar(Math.cos(H)).addScaledVector(h[_],Math.sin(H)).normalize(),o.position.push(p.x+E*n*u.x,p.y+E*n*u.y,p.z+E*n*u.z),o.normal.push(u.x,u.y,u.z),o.uv.push(I/a,k),o.limb.push(k,l,E)}}for(let _=0;_<e;_++)for(let k=0;k<a;k++){let E=d+_*(a+1)+k,I=E+a+1;o.index.push(E,E+1,I,I,E+1,I+1)}if(l===0){let _=o.position.length/3;c.getPointAt(0,p),o.position.push(p.x,p.y-.04,p.z),o.normal.push(0,-1,0),o.uv.push(.5,0),o.limb.push(0,0,0);for(let k=0;k<a;k++)o.index.push(_,d+k,d+k+1)}return c}function wo({limbs:t,twigs:r,wood:s}){let e={position:[],normal:[],uv:[],limb:[],index:[]},a=([o,c,f])=>new C(o,c,f),l;t.forEach(([o,...c],f)=>{let h=o.map(p=>typeof p=="number"?l.getPointAt(p):a(p)),d=ft(h,...c,f,s,e);l??=d}),r.forEach(([o,...c],f)=>ft(o.map(a),...c,Rt+f,s,e));let i=new qe;for(let[o,c]of[["position",3],["normal",3],["uv",2],["limb",3]])i.setAttribute(o,new je(e[o],c));return i.setIndex(e.index),i}export{Se as a,qt as b,ie as c,Ht as d,Gt as e,Kt as f,Zt as g,eo as h,to as i,ro as j,St as k,Nt as l,so as m,Lt as n,Et as o,co as p,lo as q,It as r,fo as s,ho as t,mo as u,po as v,xo as w,uo as x,yo as y,wo as z,$t as A};
