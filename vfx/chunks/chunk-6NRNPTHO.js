import{J as u,e as q}from"./chunk-2IJQVXZP.js";import{C as R,D as X,O as j,T as E,Y,da as Z,f as L,h as $,i as Q}from"./chunk-NWZ6C47M.js";import{a as W}from"./chunk-Z6D47EXR.js";var{sin:a,cos:n,PI:I,abs:F,pow:G}=Math,B=I*2,f=e=>a(e*I),H=e=>4*e*(1-e),p=(e,t,s)=>[n(e)*s,t,a(e)*s],A=(e,t,s)=>[n(e)*s,a(e)*s,t],e1={dew:[39,5,.092,(e,t,s,o)=>p(t+.37*a(e*5+s),(-2.31+4.41*o)*(1-e),.15+(2.2+s*.6)*G(1-e,1.52))],funnel:[23,5,.125,(e,t,s,o)=>p(t+6.6*e,-2.36+2.35*e+.59*a(e*7+t)*f(e),.19+(2.3+o*.53)*(1-e))],cap:[26,3,.229,(e,t,s,o)=>p(t+.46*f(e),1.81+.22*a(6*e+t)-.71*e*e+.3*s,.13+(2.39+o*.62)*e)],hail:[43,4,.119,(e,t,s,o)=>[s*2.85+.84*e,2.52-6.64*e+2.34*e*e,.88*a(t)-1+e*1.94]],orbit:[11,1,.085,(e,t,s,o,i)=>[2.34*n(e*B+t),1.82*a(e*B+t)*i,.93*s+.62*n(e*B)]],slug:[16,2,.157,(e,t,s,o)=>[6.22*e-3.15,n(t+e*6.4)*.79*G(f(e),2),a(t+e*6.4)*.79*G(f(e),2)]],ash:[33,3,.076,(e,t,s,o)=>[6.61*e-3.23,s*1.38-.59+.85*a(5.2*e+t*.35),1.63*n(t)+.21*a(e*7)]],pressure:[25,2,.113,(e,t,s,o)=>p(t+.27*e,.35*n(e*3)*s-.34*e,.13+3.33*e)],river:[18,3,.17,(e,t,s,o)=>[1.57*a(e*6.6)+1.16*s,-1.92+.19*f(e)+.31*a(e*9+s*.7),5.44*e-2.67]],flare:[25,2,.169,(e,t,s,o,i)=>p(t+e*.44,i*e*(2.56-.63*o),.12+.92*f(e)+.63*e*o)],cross:[14,7,.16,(e,t,s,o,i)=>[(5.92*e-2.93)*i,3.54*e-1.74+.28*s,.18*i+.19*n(t)]],edge:[9,7,.148,(e,t,s)=>[(2.92+.24*s)*n(3.75*e-.23),2.43*a(3.75*e-.23)-1.12,-.9+1.79*e]],ward:[16,0,.074,(e,t,s,o,i,r)=>r<8?A(t,.24*(1-e),1.76*e):A((e*2-s)*I,.34*n(6*e),1.81+.09*s+.13*n(8*I*e))],drill:[14,7,.13,(e,t,s,o,i)=>[6.49*e-3.26,i*(.15+(1.77+o)*(1-e)*(1-e))+.17*s,.59*a(t)]],parry:[14,7,.153,(e,t,s,o,i)=>[i*(2.69*F(2*e-1)+s*.32),1.38-3.22*e+.11*s,.34*a(t)]],axe:[14,7,.211,(e,t,s,o,i)=>[(2.64+.32*s)*a(e*3.1-1.53),2.35*n(e*3.1-1.53)-1.22+.83*s,.25*i]],wedge:[19,0,.188,(e,t,s,o,i)=>[s*(1.72+.41*e),-2.38+e*(4.61-2.75*F(s)),.43*a(t)+1.07*e*s]],sabre:[6,7,.248,(e,t,s,o,i)=>[-3.13+6.25*e,s*.31+.55*n(6*e)-.8+1.67*e,-1.37+3.39*f(e)]],counter:[10,7,.151,(e,t,s,o,i)=>[-2.84+5.88*e,.21*s+1.31*n(e*5.4),.47*i+.47*f(e)]],steel:[29,2,.143,(e,t,s,o,i)=>[2.86*s+.86*i*e,2.42-4.77*e,1.03*a(t)+.42*e]],creep:[17,0,.063,(e,t,s,o)=>p(t+.12*a(12*e+o*20),-2.37+.11*a(4*e+t),.1+e*(1.9+o))],lotus:[17,0,.38,(e,t,s,o,i,r)=>p(t,-1.28+e*(2.5+i*.73)+.6*f(e),.1+(.9-.35*i)*(e*1.6+.26*f(e)))],stamen:[29,0,.044,(e,t,s,o)=>p(t+.45*e,-1.13+e*(2.65+o*.93),.13+.75*e*e+.14*f(e))],swarm:[45,1,.054,(e,t,s,o)=>p(t+1.12*e,s*1.77+.42*a(6*e+t),1.4+o*.88+.31*f(e))],trunk:[13,0,.105,(e,t,s,o,i)=>[i*(.66-.37*f(e))+.25*n(t+e*5)+.22*a(4*e),4.15*e-2.39,.38*a(t+e*5)]],arch:[10,0,.139,(e,t,s,o,i)=>[2.62*i*n(e*1.57)+.25*n(t),-2.31+4.4*a(e*1.57)+.34*a(t),.34*a(t+e*3)]],hanging:[31,3,.06,(e,t,s,o)=>[s*2.52+.17*a(5*e+t),1.9-e*(2.23+o*1.93),a(t)*1.12+.31*a(e*5)]],fern:[28,0,.18,(e,t,s,o,i,r)=>[i*(.06+(1.51-.93*s)*e),s*1.84+.19*f(e)+1.2*e,.15*a(t)+.42*e]],jaws:[19,6,.22,(e,t,s,o,i)=>[s*2.5,i*(2.28-.9*s*s-e*(1.48-.64*s*s)),a(t)*.4+e*.58]],spit:[27,2,.079,(e,t,s,o)=>[s*e*3.1,-.4+H(e)*(1.56+o*1.13)-1.8*e,3*e+o*.73]],fall:[34,4,.05,(e,t,s,o)=>p(t+e*3,2.52-4.8*e,(2.25-1.6*e)*(.4+o*.9))],grove:[24,0,.13,(e,t,s,o)=>[2.95*s+.22*a(t+e*3)*e,-2.39+e*(1.56+2.86*o),1.06*a(t)]],mushroom:[38,0,.19,(e,t,s,o,i,r)=>{let h=r%4,v=3.35-.56*h;return[(h-1.5)*1.39+n(t)*G(e,4)*1.12,-2.4+v*a(2*e),a(t)*G(e,4)+n(h*2)]}],web:[19,0,.054,(e,t,s,o,i,r)=>r<9?A(t+s+.27*a(8*e),.3*n(6*e),e*2.77):A(e*B,.11*a(36*e),.28+(r-9)*.209)],hood:[19,0,.34,(e,t)=>p(t,2.14-1.63*e,2.5*a(1.67*e))],lance:[9,7,.13,(e,t)=>[-3.29+6.56*e,.31*a(t+e*11)*f(e),.31*n(t+e*11)*f(e)]],spray:[48,2,.055,(e,t,s,o)=>[s*3*e,-1.84+e*(4.4-1.96*s*s)*(.64+.46*o),1.17*e*a(t)]],petals:[37,4,.23,(e,t,s,o)=>p(t+e*1.42,2.48-e*(3.28+o*1.83),.2+1.65*f(e)+o)],braid:[9,0,.14,(e,t,s,o,i,r)=>[i*.87*a(8*e)+.17*n(t),e*4.54-2.29,i*.87*n(8*e)+.12*a(t)]],tide:[14,3,.31,(e,t,s,o)=>[-3.3+6.6*e,-1+s*.81+1.48*a(e*4.8-.6+s*.51),s*1.24+.32*n(4*e)]],branch:[33,0,.083,(e,t,s,o,i,r)=>[.21*a(t+e*13)+2.71*s*e,-1.56+e*(3.85-1.86*s*s)+.14*a(t*4+10*e),a(t*3)*e*1.18]],lattice:[14,0,.048,(e,t,s,o,i)=>[6*e-3,1.77*s+i*.56*a(e*10),a(t)*.58]],tether:[6,3,.067,(e,t)=>p(t+e*11,2.56-3.63*e,.2+.43*e)],cocoon:[18,1,.129,(e,t)=>p(t+e*3.64,-1.53+3.16*e,.12+1.18*f(e))],burst:[47,2,.084,(e,t,s,o)=>A(t,.95*a(s*19)*e,.22+e*(1.14+o*1.57))],crown:[21,0,.155,(e,t,s,o,i)=>p(t+e*.34,-2.33+e*(2.37+i*.9),1.5+.89*e*e)],bow:[9,7,.12,(e,t,s)=>[2.19*f(e)-1.4+.34*s,4.81*e-2.37,.42*a(t)]],dart:[16,2,.116,(e,t,s,o)=>[-3.7+7.13*e,s*(2-1.84*e)+o*.18,.55*n(t)*e]],shards:[43,4,.16,(e,t,s,o)=>p(t+s*e,(-1.68+3.77*e)*(o+.37),.42+e*(1.44+a(3*t)*.69))],spine:[15,0,.195,(e,t,s,o)=>[2.87*s+.31*e,-2.31+e*(1.73+1.67*o)+.68*f(F(s)),F(s)*1.32-.28]],sickle:[8,7,.23,(e,t,s,o)=>A(-1.36+3.91*e,s*.44,2.27+.44*s)],twin:[10,7,.14,(e,t,s,o,i)=>A(-.72+3.46*e+i*I*.5,s*.76,1.99+.39*s)],coil:[8,1,.163,(e,t,s)=>p(16*e+t*.15,-1.83+2.7*e+.28*s,1.6-.5*e+.23*s)],whip:[6,7,.125,(e,t,s)=>[5.7*e-2.8,1.94*a(8*e)*f(e)+s*.24,.87*a(5*e)]],snare:[10,5,.094,(e,t,s)=>p(8*e+.64*s,1.79*s+.34*a(t+e*3),2.65-2.5*e)],basket:[22,0,.082,(e,t,s,o,i)=>p(t+2.62*e*i,-2.17+3.9*e,1.24+1.23*f(e)-.58*e)],inward:[32,5,.088,(e,t,s,o)=>A(t+.93*e,s*1.12*(1-e),.09+(2.2+.67*o)*(1-e))],cut:[5,7,.227,(e,t,s)=>[6.28*e-3.14,.28*s+3.72*e-1.84-.5*f(e),.5*s]],split:[12,7,.11,(e,t,s,o,i)=>[.53*s+.26*a(e*13)+.6*i*f(e),4.86*e-2.4,s*.53]],spiral:[5,1,.129,(e,t,s)=>A(e*14+.083*s,.47*s,.1+2.44*e)],needles:[36,2,.068,(e,t,s,o)=>[2.3*s*(1+e*.35),-2.37+4.72*e,1.14*a(t)]],claw:[12,7,.116,(e,t,s,o,i,r)=>[2.61-5.22*e,(r%3-1)*.52+1.5*n(3.43*e)+s*.12,.72*a(t)+.6*f(e)]],crash:[16,2,.15,(e,t,s,o)=>p(t+.69*e,2.34-4.67*e,1.74-.88*e+.47*n(t*3))],fork:[17,0,.087,(e,t,s,o)=>[2.91*s*G(e,1.7)+.09*a(t+16*e),-2.38+e*(4.95-s*s),a(t*3)*e]],frond:[24,0,.2,(e,t,s,o)=>p(t+e*.51,-.85+1.53*f(e)+s*e*1.31,.1+2.16*e)],surf:[20,3,.181,(e,t,s,o)=>[s*2.91,-2.1+e*(1.68+o)+.58*a(3*s+e*2),1.8*f(e)-e*2.14]],wing:[32,0,.153,(e,t,s,o,i)=>[i*(.3+2.97*e),1.53*f(e)+s*e*1.87-.45,.5*a(t)+e*.54]],wakes:[20,7,.081,(e,t,s,o,i)=>[i*(.12+e*2.64)+s*.58,-1.89+.31*a(4*e+t),2.84*e-1.34]],bell:[29,1,.106,(e,t,s,o)=>p(t+.34*e,2.31-1.31*e*e+.2*a(6*t)*e,1.46*a(e*1.76))],trident:[15,0,.14,(e,t,s,o,i,r)=>[(r%3-1)*1.64*e+.23*a(t+e*9),-2.39+e*(4.78-(r%3===1?0:.91)),.28*n(t+e*9)]],spring:[6,3,.108,(e,t,s)=>p(t+e*8,-2.39+4.62*e,.15+e*.56)],shelf:[15,0,.15,(e,t,s)=>[e*6-3,.18+s*.69+.13*a(e*6),s*1.76]],cataract:[33,4,.118,(e,t,s,o)=>[2.68*s+.17*a(3*e+t),2.17-4.63*e,-1.13+1.6*e+.38*a(t)]],rib:[19,0,.089,(e,t,s)=>[2.42*n(I*e),-1.28+3.3*f(e)-s*.68,2.15*s]],helix:[13,1,.13,(e,t,s,o,i)=>p(e*13+i*1.56+.38*s,-2.22+4.48*e,1.47+.28*s)],veil:[20,3,.39,(e,t,s)=>[s*3,-1.76+3.61*e+.3*a(t*2),.57*a(6*s+e*3)]],fountain:[24,0,.095,(e,t,s,o)=>p(t+.2*e,-2.28+H(e)*(3.1+1.66*o),.07+e*2.67)],fan:[22,2,.142,(e,t,s,o)=>[s*e*3.25,.04+(1-s*s)*2.59*e,.65*e*a(t)]],shoal:[32,2,.093,(e,t,s,o)=>[6.1*e-3.06,1.3*s+.63*a(e*6+t),.92*n(t+e*3)]],pool:[14,1,.085,(e,t,s,o)=>p(t+4*e,-2.29+.086*a(t+e*11),.19+e*2.39)],knot:[6,1,.114,(e,t,s)=>[1.23*a(e*B)+1.4*a(2*B*e)+s*.19,1.11*n(B*e)-1.18*n(2*B*e),-.85*a(3*B*e)+.18*s]],auger:[8,7,.129,(e,t,s)=>[6*e-3,n(e*14+t*.42)*(1.8-e*1.51),a(e*14+t*.42)*(1.8-e*1.51)]],break:[22,2,.14,(e,t,s,o)=>[s*(1.26+e*2),1.23*a(5*s)+.88-e*2.68,1.1*e*a(t)]],rain:[50,4,.057,(e,t,s,o)=>[3*s+.53*e,2.48-4.92*e,a(t)*1.4]],twister:[18,1,.1,(e,t,s,o)=>p(t+11*e,-2.33+4.82*e,.2+e*(1.25+.94*o))],fissure:[12,7,.081,(e,t,s,o)=>[5.7*e-2.86,-2.36+.07*f(e),s+.3*a(e*19+6*s)+.12*a(52*e+t)]],geysers:[24,0,.097,(e,t,s,o,i,r)=>[(r%3-1)*1.91+.45*n(t)*e,-2.41+e*(2.85+o*1.77),.74*a(t)*e]],plates:[18,0,.39,(e,t,s,o,i)=>[s*3.14+i*.37*e,-2.37+e*(2+1.89*o),i*(.93-.65*e)]],islands:[17,1,.19,(e,t,s,o)=>[2.32*s+.62*n(B*e),s*.94+.88+.51*f(e),a(t)+.48*a(B*e)]],field:[22,1,.06,(e,t,s)=>p(t,-1.83+3.63*e,.26+f(e)*(2.12+.43*n(t*4)))],crush:[27,2,.138,(e,t,s,o)=>p(t,-2.39+1.79*o*H(e),.26+2.54*e)],glass:[16,1,.109,(e,t)=>p(t+7.71*e,-2.28+4.51*e,.21+1.67*F(2*e-1))],dunes:[17,3,.15,(e,t,s)=>[e*6.48-3.24,-1.62+.54*a(e*9+4*s)+.19*s,2.14*s]],tremor:[8,7,.064,(e,t,s)=>[6.2*e-3.1,.69*a(25*e+s)*f(e)+.38*s,.6*a(t)]],comet:[12,2,.169,(e,t,s)=>[5.38*e-2.69+.38*s,2.73-5.04*e*e+.29*s,.41*a(t+e*8)]],stairs:[11,0,.153,(e,t,s)=>[4.9*e-2.45,s*1.86,s*-1.94]],leaves:[35,4,.165,(e,t,s,o)=>[s*2.86+.74*a(5*e+t),2.34-4.72*e,.84*n(6*e+t)+a(t)]],plume:[15,3,.216,(e,t,s,o)=>p(t+4*e+.42*a(7*e+s),-2.17+e*(3.32+1.76*o),.39+1.2*e*o)],bolt:[6,7,.094,(e,t,s)=>[.53*a(8*e)+.19*a(32*e)+.1*a(70*e+t)+.43*s,4.98*e-2.36,.27*n(e*16+t)]],prism:[11,0,.098,(e,t)=>p(t,-2.09+4.58*e,(1-F(e*2-1))*1.78)]};var{sin:h1,cos:m1,PI:o1,pow:b1}=Math,v1=o1*2,t1=new Set("spiral helix twister auger coil knot braid whip comet trident orbit tether fork tremor glass bolt fissure web".split(" ")),g1=new Set("lance dart stakes rain needles hanging crown veil burst pressure hail crash spit parry drill cut cross".split(" "));function x1(e,t,s,o){let i=t==="cinematic",r=t==="natural",h=t==="stylized",v=t==="toon",d=[1,.77,.53,.33][s]||1;return e.split(" ").map(g=>{let[c,y,b,x=1,T=0]=g.split(":"),[l,m,w,S]=e1[c],k=T*o1/180,C=m1(k),M=h1(k),z=(i?72:r?64:h?52:42)*(t1.has(c)?1.46:g1.has(c)?.57:1),N=Math.max(t1.has(c)?37:15,Math.round(z*d)),V=Math.min(l,Math.max(5,Math.round(l*(.26+.74*d))));l%2===0&&V%2&&V++;let r1=_=>{if(V===l)return _;let P=Math.floor(V/2);if(_>=P*2)return l-1;let O=Math.floor(_/2)*(Math.floor(l/2)-1)/(P-1);return Math.round(O)*2+_%2};function c1(_,P){let O=v1*P/l,U=S(_,O,P/(l-1)*2-1,((P+13)*.61803+o*.139)%1,P%2?-1:1,P),[J,K,p1]=U;return U[0]=x*(J*C-K*M),U[1]=2.46+x*(J*M+K*C),U[2]=x*p1,U}let f1=w*(h?1.46:v?1.62:r?.88:1);return{start:y*.01,end:b*.01,count:V,segments:N,mode:m,pick:r1,width:f1,sample:c1}})}function s1(e,t){let s=new Y,o=(l,m)=>{let w=new Float32Array(e*m);return s.setAttribute(l,new E(w,m)),w},i=o("position",3),r=o("axis",3),h=o("profile",4),v=o("schedule",4),d=e<65535?new Uint16Array(t*6):new Uint32Array(t*6);s.setIndex(new E(d,1));let g=0,c=0,y,b,x,T;return{geometry:s,schedule(l,m,w,S){y=l,b=m,x=w,T=S},vertex(l,m,w,S,k,C){let M=g*3,z=g*4;i[M]=l[0],i[M+1]=l[1],i[M+2]=l[2],r[M]=m[0],r[M+1]=m[1],r[M+2]=m[2],h[z]=w,h[z+1]=S,h[z+2]=k,h[z+3]=C,v[z]=y,v[z+1]=b,v[z+2]=x,v[z+3]=T,g++},quad(){let l=g-4;d[c++]=l,d[c++]=l+1,d[c++]=l+2,d[c++]=l+2,d[c++]=l+1,d[c++]=l+3}}}function y1(e,t,s,o,i){let{sample:r,segments:h}=t,v=t.width*(.71+.62*o),d=r(0,s),g=d;for(let c=0;c<=h;c++){let y=c/h,b=c===h?g:r((c+1)/h,s);i[0]=b[0]-d[0],i[1]=b[1]-d[1],i[2]=b[2]-d[2],e.vertex(g,i,y,-1,v,o),e.vertex(g,i,y,1,v,o),c>0&&e.quad(),d=g,g=b}}function w1(e,t,s,o,i){for(let r=0;r<s;r++){let h=o(),v=t.pick(Math.floor(o()*t.count)),d=t.sample(h,v),g=o(),c=o(),y=.004+b1(c,4)*.025;i[2]=c;for(let b=0;b<4;b++)i[0]=b%2?1:-1,i[1]=b>=2?1:-1,e.vertex(d,i,h,g,y,g);e.quad()}}function a1(e,t){let s=e.style==="cinematic",o=e.style==="natural",i=e.style==="stylized",r=Math.max(42,Math.round((s?1180:o?720:i?446:215)*(e.density||1))),h=(e.seed||e.id)>>>0,v=W(h),d=x1(t,e.style,e.lod|0,h),g=d.reduce((l,m)=>l+m.segments*m.count,0),c=d.reduce((l,m)=>l+m.count,0),y=Math.floor(r/d.length),b=s1((g+c)*2,g),x=s1(y*d.length*4,y*d.length),T=[0,0,0];for(let[l,m]of d.entries()){let{mode:w,start:S,end:k}=m;for(let C=0;C<m.count;C++){let M=m.pick(C);v=W(h+Math.imul(l+1,2246822507)+Math.imul(M,2654435761)>>>0);let z=C/(m.count-1),N=v(),V=z*.16+N*.06;b.schedule(S+V*(k-S),k,w,l),y1(b,m,M,N,T)}v=W(h+Math.imul(l+13,2654435761)>>>0),x.schedule(S,k,w,l),w1(x,m,y,v,T)}return{lines:b.geometry,dust:x.geometry}}var D=`
    uniform vec3 base,tint,light;
    uniform vec2 drift;
    uniform float seconds,phase,sustain,style,chaos,mode;
    varying vec4 v,d;
    varying float front;
    const float tau=6.28318530718;
    mat2 turn(float x){return mat2(cos(x),sin(x),-sin(x),cos(x));}
    ${q}
  `,i1=`
    attribute vec3 axis;
    attribute vec4 profile,schedule;
    void main(){
      float f=profile.x, s=profile.w,m=schedule.z;
      float t=seconds, h=(phase-schedule.x)/(schedule.y-schedule.x);
      float wave=sin(phase*tau-s*tau+schedule.w);
      if(sustain>0.)h=.52+.19*wave;
      float live=smoothstep(.0,.09,h)*(1.-smoothstep(.72,1.,h));
      float x=sat(h);
      float first=smoothstep(.0,.57,x);
      float hit=1.-abs(2.*x-1.);
      float spark=exp(-19.*abs(first-f));
      vec3 p=position;
      float center=2.46;
      float width=profile.z;
      float sweep=smoothstep(-.05,.05,first-f);
      float spin=0.;
      float bending=(.052+.11*chaos)*sin(f*5.7+s*tau+t*2.7)*smoothstep(.05,1.,p.y);
      if(m<.5){
        p.y*=.82+.18*first;
        p.xz*=.77+.23*first;
        p.x+=bending*f;
      }else if(m<1.5){
        spin=t*.61+f*.23;
        p.xz*=.88+.12*hit;
        p.y+=bending;
      }else if(m<2.5){
        float head=x*1.52;
        sweep=smoothstep(-.08,.06,head-f)*(1.-smoothstep(.2,.6,head-f));
        spark=exp(-11.*abs(head-f));
        p.z+=.24*x;
      }else if(m<3.5){
        p.x+=bending*2.1;
        p.z+=.24*sin(5.2*f+t*1.67+s*6.);
        width*=1.+.22*sin(f*16.-t*4.5+s);
      }else if(m<4.5){
        float head=sustain>.5?fract(.26*t+s)*1.46:1.75*x*x;
        sweep=smoothstep(-.07,.04,head-f)*(1.-smoothstep(.09,.34,head-f));
        p.x+=bending;
        p.xz+=drift*f*f*.093;
      }else if(m<5.5){
        sweep*=1.-smoothstep(.15,.83,x-f);
        spin=.7*x;
      }else if(m<6.5){
        p.xy=vec2(0.,center)+(p.xy-vec2(0.,center))*(1.34-.82*smoothstep(.14,.66,x));
      }else{
        sweep=1.-smoothstep(.0,.16,f-x*2.2);
        sweep*=1.-smoothstep(.06,.68,x-.38*f);
        spark=exp(-13.*abs(2.2*x-f));
      }
      if(sustain>.5&&m!=4.)sweep=.9+.1*wave;
      p.xz=turn(spin)*p.xz;
      p.xz+=drift*.019*max(p.y,0.);
      p.y=max(.042,p.y);
      v=vec4(f,profile.y,s,live*sweep);d=vec4(spark,x,schedule.w,m);
      float scale=length(modelViewMatrix[0].xyz);
  `,n1={fragmentChunks:["hash21_b","noise2d"],vertex:D+i1+`
    vec3 guide=axis;guide.xz=turn(spin)*guide.xz;
    vec2 dir=(modelViewMatrix*vec4(guide,0.)).xy;
    dir/=max(length(dir),.00001);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    front=clamp(.5+(modelViewMatrix*vec4(p-vec3(0.,2.46,0.),0.)).z/(6.*scale+.0001),0.,1.);
    float taper=pow(max(.0001,sin(f*3.141592)),.53);
    float stretch=width*(.02+.98*taper);
    mv.xy+=vec2(dir.y,-dir.x)*v.y*stretch*scale;
    gl_Position=projectionMatrix*mv;
  }`,fragment:D+`
    void main(){
      float filtering=clamp(fwidth(v.y)*.65,.002,.68);
      if(v.w<.002) discard;
      float f=v.x,y=v.y,s=v.z;
      vec2 st=vec2(f*6.-seconds*1.98,y*3.1+s*113.);
      float billow=noise(st);
      float body=abs(y+(billow-.5)*.24*chaos);
      float n=.66*billow+.34*noise(st*3.2);
      float fluting=pow(.5+.5*cos(y*18.+billow*7.+s*18.),11.);
      float strands=mix(fluting,.15,smoothstep(.04,.31,filtering));
      float edge=1.-smoothstep(.33,1.,body);
      float vein=exp(-body/(.052+.48*filtering))/(1.+filtering*4.4);
      float glint=exp(-abs(body-.47-.13*n)*10.)*n;
      float bright=pow(.5+.5*cos(f*11.-seconds*3.51+s*5.),8.);
      float flow=(.23+.72*n+strands*.41+bright*.25);
      float sharp=mode==2.?1.:.0;
      float spark=(d.x*.87+vein*(1.+sharp)+.5*bright)*edge;
      vec3 c=mix(base,tint,sat(.25+flow*.71))*flow;
      c+=light*(spark+strands*.38)*(.48+s);
      float alpha=v.w*edge*(.49+.4*n)*(.73+.38*front);
      c+=light*(.28*glint+.052*edge);
      c*=.77+.47*front;
      if(mode==2.&&mod(d.z,2.)>.5)c=base*(flow*1.47+spark)+mix(base,vec3(1.),.61)*(vein+strands*.5);
      if(style<.5)c*=1.33;
      if(style==1.){
        c=mix(base,c,.57+n*.31)+tint*.08*glint;
        alpha*=.76+.38*n;
      }
      if(style==2.){
        c=mix(tint,light,.25*spark+.29*step(.62,n));
        c*=.81+floor(flow*3.)*.14;
        alpha=v.w*smoothstep(.01,.29,edge)*.87;
      }
      if(style==3.){
        c=body>.72?base*.36:body<.19||spark>1.17?light:tint;
        alpha=step(.24,v.w)*step(body,.94);
      }
      gl_FragColor=vec4(c,sat(alpha));
  }`},l1={vertex:D+i1+`
    float key=axis.z;
    float age=fract(s*.59+key+seconds*(.36+.35*key));
    if(sustain<.5)age=(x-.33*f-.04-s*.16)*1.8;
    float fly=sat(age);
    float strength=live*smoothstep(.0,.092,age)*(1.-smoothstep(.5,1.,age));
    vec3 force=vec3(cos(key*63.),.31+s*2.13,sin(s*48.));
    if(m==5.)force=-normalize(p-vec3(0.,2.46,.0)+.001)*1.31;
    if(m==4.)force.y=-1.24;
    if(m==7.)force.x+=1.46;
    p+=force*fly;
    p.xz+=drift*.18*fly*fly;
    p.y-=fly*fly*(mode==1.?2.23:1.68);
    if(p.y<.03)p.y=.03+abs(p.y)*.19;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    vec2 velocity=(modelViewMatrix*vec4(force+vec3(0.,-fly*3.36,0.),0.)).xy;
    velocity/=max(.001,length(velocity));
    vec2 uv=axis.xy;
    float shape=1.2+key*2.8+mode*.51;
    if(style==3.)shape=.95;
    mv.xy+=mat2(velocity.y,-velocity.x,velocity.x,velocity.y)*(uv*vec2(1.,shape))*scale*width*(style<2.?1.51:2.);
    gl_Position=projectionMatrix*mv;
    v=vec4(uv,key,strength);
  }`,fragment:D+`
    void main(){
      vec2 p=v.xy;
      p.x*=1.-.25*p.y;
      float d0=length(p);
      float aa=clamp(fwidth(d0)*.65,.022,.47);
      if(v.w<.006||d0>=1.)discard;
      float g=(1.-smoothstep(.42-aa,.62+aa,d0))*.61+.33*exp(-3.2*d0*d0);
      if(style>1.5)g=step(d0,.78);
      vec3 c=mix(tint,light,.22+v.z*.78)*(style==0.?3.45:1.38);
      gl_FragColor=vec4(c,v.w*g);
  }`};function V1(e,t,{fallback:s,mode:o=0}={}){let i=t.style==="cinematic",r=t.style==="natural",h=t.style==="stylized",v=t.style==="toon",{lines:d,dust:g}=a1(t,t.cues||s()[t.variant].cues),c=x=>({value:x}),y={seconds:c(0),phase:c(0),sustain:c(t.loop?1:0),style:c(i?0:r?1:h?2:3),drift:c(new X),base:c(new j(t.colors[0])),tint:c(new j(t.colors[1])),light:c(new j(t.colors[2])),chaos:c(t.turbulence??1),mode:c(o)};function b(x,T,l,m,w){let S=u({name:"Biome "+x,uniforms:y,side:L,transparent:!0,blending:w,forceSinglePass:!0,depthWrite:!1,chunks:["sat"],...l}),k=new Z(T,S);k.name="Biome · "+x,k.renderOrder=m,k.frustumCulled=!1,e.add(k)}return b("flow",d,n1,6,$),b("pollen",g,l1,9,v?$:Q),(x,T=0,l=0)=>{y.seconds.value=x,y.phase.value=t.loop?x/t.duration%1:R.clamp(x/t.duration,0,1),y.drift.value.set(T,l)}}export{V1 as a};
