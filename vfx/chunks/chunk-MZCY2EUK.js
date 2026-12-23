import{a as et}from"./chunk-4LNE7MCG.js";import{O as Tt,a as tt,b as w,d as at}from"./chunk-HUD3MJJR.js";import{J as N}from"./chunk-2IJQVXZP.js";import{A as Y,Ba as yt,E as dt,F as V,Fa as wt,K as X,La as bt,M as st,N as vt,O as H,W as Z,Wa as Mt,Y as rt,da as pt,ea as gt,f as R,ga as xt,ha as Q,i as mt}from"./chunk-NWZ6C47M.js";var kt=Math.PI*2;function zt(v,x,u){let a=[],e=[],s=[],m=at(3621,11);function t(o,h,d,g,f){let p=[o];for(let n=1;n<=f;n++){let i=h+(m()-.5)*1.5,c=d/f*(.55+m()*.9),[U,F]=p.at(-1);p.push([U+c*Math.cos(i),F+c*Math.sin(i)])}for(let n=0;n<p.length;n++){let[i,c]=p[n],U=p[Math.max(0,n-1)],F=p[Math.min(f,n+1)],G=F[0]-U[0],P=F[1]-U[1],I=g*(.72+m()*.5)*(1-.94*n/f)/Math.max(1e-4,Math.hypot(G,P)),M=a.length/3,k=Math.hypot(i,c);a.push(i-P*I,0,c+G*I,i+P*I,0,c-G*I),e.push(-1,k,1,k),n&&s.push(M-2,M-1,M,M-1,M+1,M)}return p}let l=u?10:17;for(let o=0;o<l;o++){let h=kt*(o+.58*m())/l,d=t([.21*Math.cos(h),.21*Math.sin(h)],h,.38+.39*m(),.013,11);for(let g of[3,6])t(d[g],h+(g===3?-.79:.68),.14+m()*.1,.0065,5)}let b=new rt().setIndex(s);b.setAttribute("position",new Z(a,3)),b.setAttribute("uv",new Z(e,2));let y=N({uniforms:x,transparent:!0,side:R,depthWrite:!1,forceSinglePass:!0,vertex:`varying vec2 v;
      void main(){
        v=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragment:`uniform float phase,front;
      uniform vec3 amber,hot;
      varying vec2 v;
      void main(){
        float exposed=1.-smoothstep(front-.07,front+.02,v.y);
        float heat=1.-smoothstep(.26,.87,phase);
        float glow=exp(-abs(v.x)*4.3)*(1.12-.63*v.y)*heat;
        float burst=exp(-abs(v.y-front+.085)*14.);
        vec3 col=vec3(.023,.013,.008)+amber*glow*1.7+hot*glow*burst*1.8;
        float fade=(1.-smoothstep(.71,1.,phase))*exposed;
        gl_FragColor=vec4(col,fade*(1.-smoothstep(.69,1.,abs(v.x))));
      }`}),r=new pt(b,y);return r.name="Forked ground fissures",r.renderOrder=2,r.position.y=.006,v.add(r),r}function Ct(v,x,u){let a=at(3621,12),e=new Float32Array(u*4);for(let l=0;l<u;l++)e.set([l*2.39996,a(),a(),a()],l*4);let s=new Mt;s.setAttribute("position",new Z([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),s.setAttribute("seed",new xt(e,4)),s.setIndex([0,1,2,2,1,3]);let m=N({uniforms:x,transparent:!0,depthWrite:!1,fragmentChunks:["hash21_a","noise2d"],vertex:`attribute vec4 seed;
      uniform float phase,reach;
      varying vec2 cloudUv;
      varying vec2 life;
      void main(){
        float t=clamp((phase-.026-.17*seed.y)/(.66+.19*seed.w),0.,1.);
        float wave=1.-pow(1.-t,4.);
        float r=reach*(.16+wave*(.31+.46*seed.z));
        float a=seed.x+.11*t;
        float size=reach*(.11+.18*seed.y)*(.24+1.12*sqrt(t));
        vec3 p=vec3(cos(a)*r,.06+size*(.07+.45*t*seed.w),sin(a)*r);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.xy+=position.xy*vec2(1.39,.86)*size;
        gl_Position=projectionMatrix*mv;
        cloudUv=position.xy*2.;
        life=vec2(t,seed.z);
      }`,fragment:`varying vec2 cloudUv;
      varying vec2 life;
      uniform vec3 amber;
      void main(){
        float t=life.x;
        vec2 q=cloudUv;
        float n=noise(q*3.1+life.y*39.-vec2(0.,2.8*t));
        n+=.46*noise(q*7.+life.y*21.+t);
        n+=.23*noise(q*14.+life.y*45.-t*2.);
        float density=1.-smoothstep(.18,.95,dot(q,q)+.55-.61*n);
        float alpha=density*smoothstep(.0,.11,t)*(1.-smoothstep(.27,1.,t));
        vec3 warm=mix(vec3(.092,.063,.048),vec3(.51,.37,.22),clamp(n*.7+.11*q.y,0.,1.));
        warm+=amber*exp(-7.*t)*(.35+n);
        gl_FragColor=vec4(warm,.49*alpha);
      }`}),t=new pt(s,m);return t.name="Expanding dust bank",t.renderOrder=4,t.frustumCulled=!1,v.add(t),t}function Bt(v,x,u){let a=at(3621,13),e=Array.from({length:u},(y,r)=>{let o=r*2.39996+a()*.43;return{x:Math.cos(o),z:Math.sin(o),radius:.15+.21*a(),range:.21+.64*a(),height:.41+.59*a(),width:.55+.83*a(),tilt:a()*kt,spin:(a()-.5)*16,size:r%5===0?.033+.018*a():.008+.017*a()}}),s=new yt(1,0),m=new bt({roughness:.97,flatShading:!0}),t=new Q(s,m,u);t.name="Ejected basalt",t.instanceMatrix.setUsage(Y),t.frustumCulled=!1;let l=new st,b=new H;return e.forEach((y,r)=>t.setColorAt(r,b.setRGB(.19,.132,.093).multiplyScalar(.64+.36*y.width))),v.add(t),function(r,o,h,d){if(t.visible=r>0&&r<.97,!!t.visible){t.count=Math.ceil(u*d),m.emissive.copy(x.amber.value).multiplyScalar(.28*Math.exp(-r*8));for(let g=0;g<t.count;g++){let f=e[g],p=Math.max(0,(r-.26*f.radius)*h),n=h*.72*f.height,i=Math.min(p,n),c=p-i,U=Math.max(0,c*(n*.16-c)),F=7.6*(i*(n-i)+U),G=o*(f.radius+f.range*(i+.1*(1-Math.exp(-c*8)))),P=o*f.size*w(p/.032)*(1-w((r-.72)/.25));l.position.set(f.x*G,F+P*.28,f.z*G),l.rotation.set(f.tilt+f.spin*i,f.tilt*.34+i*4,1.3*f.tilt-f.spin*(i+.13*c)),l.scale.set(P*f.width,P*.44,P*1.22),l.updateMatrix(),t.setMatrixAt(g,l.matrix)}et(t.instanceMatrix,t.count)}}}function Xt(v,x,u){let a=zt(v,x,u),e=u?23:51,s=Ct(v,x,e),m=Bt(v,x,u?37:94);return(t,l,b,y)=>{a.visible=t>0,a.scale.set(l,1,l),s.visible=t>.026,s.geometry.instanceCount=Math.ceil(e*y),m(t,l,b,y)}}var it=[3,4,5,10],Pt=[1.06,1.53,2.1,3.35];function Ot(v,x,u){let a=N({transparent:!0,blending:mt,depthWrite:!1,forceSinglePass:!0,side:R,uniforms:{gold:{value:x[1]},pearl:{value:x[3]},clock:{value:0}},vertex:`varying vec2 xy;
      varying vec3 info;
      void main(){
        xy=position.xy;info=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragment:`uniform float clock;
      uniform vec3 gold,pearl;
      varying vec2 xy;
      varying vec3 info;
      void main(){
        float r=length(xy),theta=atan(xy.y,xy.x);
        float rate=clock*info.y;
        float a=theta+rate,b=theta-rate*.75;
        float aa=clamp(fwidth(r),.0015,.067);
        float outer=exp(-abs(r-.962)/(aa+.005));
        float inner=exp(-abs(r-.747)/(aa+.003));
        float line=exp(-abs(r-.894)/(aa+.002));
        float teeth=pow(max(0.,cos(b*64.)),8.)*smoothstep(.796,.83,r)*(1.-smoothstep(.866,.91,r));
        float glyph=abs(sin(a*6.))*.28+abs(r-.851);
        float diamond=exp(-abs(glyph-.093)/(aa+.007));
        float knot=pow(max(0.,cos(a*12.)),15.)*exp(-abs(r-.852)/.078);
        float light=outer+.47*inner+.39*line+.54*teeth+.92*diamond+.51*knot;
        float sheen=.12+pow(max(0.,cos(3.*b)),8.)*.9+info.z;
        vec3 tint=mix(gold,pearl,min(1.,.22+.51*outer+.46*diamond+.33*sheen));
        gl_FragColor=vec4(tint*(1.+sheen),clamp(info.x*light,0.,1.));
      }`}),e=new Q(new wt(.69,1,u?72:128),a,it.length);e.name="Angelic target halos",e.frustumCulled=!1,e.renderOrder=5;let s=new H(0,0,0);for(let t=0;t<it.length;t++)e.setColorAt(t,s);e.instanceColor.setUsage(Y),e.instanceMatrix.setUsage(Y);let m=new st;return m.rotation.x=-Math.PI*.5,v.add(e),(t,l,b,y,r)=>{e.count=0;let o=(t-l.contact)/l.flight,h=Math.max(0,o*9.8);a.uniforms.clock.value=t;for(let d=0;r&&d<it.length;d++){let g=it[d],f=g/9.8,p=w((o-f+.24)/.28),n=w((o-1.1-d*.1)/.58);if(p<=.001||n>=.999)continue;let i=Math.exp(-Math.abs(o-f)*11),c=Pt[d]*(.73+.24*y)*(.22+.78*p)*(1+.17*i+.23*n);m.position.set(b.x,Math.min(g,h),b.z),m.scale.setScalar(c),m.updateMatrix(),e.setMatrixAt(e.count,m.matrix),e.setColorAt(e.count++,s.setRGB(p*(1-n)*.84,(d%2?1:-1)*(.46+d*.115),i+1-p))}e.visible=e.count>0,e.visible&&(et(e.instanceMatrix,e.count),et(e.instanceColor,e.count))}}var Ut=Math.PI;function Ft({open:v,rise:x,hang:u},a,e=0){let s=a==="butterfly",m=a==="flutter",t=e*.008,l=v-1+x,b=(n,i,c)=>Math.sin(Ut*tt((n-i)/c))**2,y=n=>{let i=l-n-t;return w((i+.135)/.37)*(1-w((i-.235)/.51))},r=n=>{let i=u-n-t,c=m?.38:s?.43:.44;return b(i,0,c)+b(i,.45,c)},h=(.67*w((v-.25)/.54)-.32*w(x/.65))*(1-w((u-.87)/.13)),d=m?1.22:s?.96:1.37,g=(n,i)=>h-1.66*y(n)-d*r(i),f=.66*y(.135)+.54*r(.105),p=s?w(v/.9)*(1-y(.06))*(1-r(.05))*(1-w((u-.8)/.2)):0;return{top:g(0,0),fore:g(.075,.036),tip:g(.156,.077),recover:f,clap:p}}function At(v,x){let u=[];function a(h,d,g,f){let p=new gt;p.name="wing-"+x+"-"+h;let n=u.at(-1),i=new V(d,g,f);return p.position.copy(i),n&&p.position.sub(n.origin),(n?.bone??v).add(p),u.push({bone:p,origin:i,bind:new X().makeTranslation(-d,-g,-f),pose:new X,delta:new X}),p}let e=a("scapula",0,0,0),s=a("humerus",.16,.09,-.08),m=a("radius-ulna",.67,.62,-.25),t=a("carpus",1.14,1.02,-.39),l=a("metacarpus",1.55,1.24,-.52),b=a("primaries",2.03,1.35,-.67),y=new V;function r(h,d,g){let{open:f,fold:p,burst:n,land:i,incidence:c}=h,U=d==="butterfly",F=d==="flutter",P=(1-w(f/.74))*.53+.47*w((i-.32)/.68),I=p*(U?.79:F?.92:1),M=Ft(h,d,g),{top:k,fore:A,tip:S,recover:C,clap:z}=M;e.rotation.set(c+.13*A,.12*C+.18*P,.095*k-.07*I),s.rotation.set(.1*k-.34*I,.24*C+.33*I+.42*P,.16+.36*k-.25*C-.4*I-.16*P+.23*n,"ZXY"),m.rotation.set(-.22*A+.41*I,-.56*C-.54*I,-.23-.66*C+.23*A-.42*I-.38*P,"ZXY"),t.rotation.set(.19*S-.38*I,.56*C+.46*I,.17+.76*C+.34*(A-k)-.76*I+.2*n,"ZXY"),l.rotation.set(.23*S+.19*I,.31*C+.23*I,-.16+.34*S-.38*C-.26*I-.35*n),b.rotation.set(.23*S,.17*C,.2*(S-A)-.18*C),U&&(s.rotation.y+=.37*z,s.rotation.z+=.13*z,m.rotation.x+=.39*(A-S),t.rotation.y+=.24*z);let B=null;for(let T of u)T.bone.updateMatrix(),B?T.pose.multiplyMatrices(B,T.bone.matrix):T.pose.copy(T.bone.matrix),B=T.pose,T.delta.multiplyMatrices(T.pose,T.bind);return S-A}function o(h,d,g=!1){let f=tt(d)*5,p=Math.min(4,Math.floor(f)),n=u[p].delta,i=u[p+1].delta;return y.copy(h),g?(h.transformDirection(n),y.transformDirection(i)):(h.applyMatrix4(n),y.applyMatrix4(i)),h.lerp(y,f-p)}return{pose:r,skin:o}}function Gt(v){let x=v?10:17,u=[],a=[],e=[],s=[-1,-.51,0,.47,1];for(let t=0;t<=x;t++){let l=t/x,b=Math.pow(Math.sin(Math.PI*Math.pow(l,.82)),.68)*(.93+.19*l);for(let[y,r]of s.entries()){let o=r*b*(r<0?.85:1.04)+.35*l*l;if(u.push(o,l,.06*l*l-.033*Math.abs(r)*b-.056*l*r*b),a.push((r+1)*.5,l),t&&y){let h=u.length/3-1;e.push(h-6,h-5,h,h-6,h,h-1)}}}let m=new rt;return m.setAttribute("position",new Z(u,3)),m.setAttribute("uv",new Z(a,2)),m.setIndex(e),m.computeVertexNormals(),m}function Dt(v){return N({side:R,depthWrite:!0,transparent:!1,uniforms:{uGold:{value:v[1]},uIvory:{value:v[3]},uFlash:{value:0},uT:{value:0},uBend:{value:0}},vertex:`
      uniform float uBend;
      varying vec2 vUv;
      varying vec3 vInfo;
      varying float vLight;
      void main(){
        vUv=uv;
        vInfo=instanceColor;
        float flex=uBend*(.35+.65*instanceColor.r)*(1.-.6*instanceColor.g);
        vec3 vane=position;
        vane.z+=flex*uv.y*uv.y;
        vec4 mv=modelViewMatrix*instanceMatrix*vec4(vane,1.);
        vec3 N=normalize(normalMatrix*mat3(instanceMatrix)*(normal-vec3(0.,2.*uv.y*flex*normal.z,0.)));
        vLight=abs(dot(N,normalize(vec3(.29,.72,1.))));
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform vec3 uGold,uIvory;
      uniform float uFlash,uT;
      varying vec2 vUv;
      varying vec3 vInfo;
      varying float vLight;
      void main(){
        float y=vUv.y,x=abs(vUv.x*2.-1.);
        float arc=y-x*(.17+.04*y)-x*x*.026;
        float phase=arc*(25.+14.*vInfo.b);
        float barb=sin(phase*6.28318);
        float cut=fract(phase*.37+vInfo.b);
        float notch=smoothstep(.88,.96,cut)*(1.-smoothstep(.96,1.,cut));
        if(x>.985-.18*notch*smoothstep(.15,.55,y))discard;
        float groove=1.-smoothstep(.01,.055+.04*(1.-y),x);
        float light=.55+.28*vLight+.15*barb*(1.-smoothstep(.15,.75,fwidth(phase)));
        float base=smoothstep(.02,.74,y);
        vec3 warm=mix(vec3(.33,.145,.045),uGold,.42);
        vec3 pearl=mix(vec3(.75,.85,1.),uIvory,.6);
        vec3 tint=mix(warm,pearl,clamp(.12+.88*base+.18*vInfo.g,0.,1.));
        float shade=mix(.41,1.,smoothstep(.09,.89,y));
        vec3 c=tint*light*(.58+.51*vInfo.b+.13*vInfo.g)*shade;
        float trim=smoothstep(.84,.99,x)+smoothstep(.83,1.,y);
        c+=uGold*(.17+.24*vInfo.b)*trim+vec3(1.,.84,.53)*groove*.35;
        float pulse=exp(-19.*abs(y+.84*vInfo.r-fract(uT*.85)*2.1));
        c+=mix(uGold,uIvory,.65)*(uFlash*(.14+.68*base)+pulse*.27);
        #ifdef BURNING_VANES
          float flicker=.41+.25*sin(27.*y-uT*12.+vInfo.b*30.)+.18*sin(67.*y+vInfo.r*12.-uT*3.);
          vec3 coal=mix(vec3(.027,.001,.005),uGold*.21,base*light);
          c=coal+vec3(1.,.129,.006)*(groove+.32*trim+.46*barb*base*base)*(.56+.72*flicker);
          c+=mix(uGold,uIvory,base)*(.43+1.24*flicker)*(pow(y,4.)+trim*.68+pulse*.41+uFlash*.42);
        #endif
        gl_FragColor=vec4(c,1.);
      }`})}var ct=(v,x,u)=>tt((v-x)/Math.max(1e-5,u-x)),lt=v=>Math.sin(Math.PI*v),Vt={quick:.78,normal:.93,heavy:1.09,ultimate:1.27};function qt(v){let x=[],u=v?[15,13,10]:[21,21,17,14],a=[1,.72,.44,.25],e=[.158,.17,.159,.147];for(let[s,m]of u.entries()){let t=a[s],l=s*.071,b=e[s]*(v?1.34:1),y=s/(u.length-1);for(let r=0;r<m;r++){let o=(r+s*.16)/(m-1+s*.32),h=(r*.618034+s*.297)%1,d=.13+.63*o,g=.14+1.53*o,f=.06+1.09*Math.sin(o*1.45)+.11*o,p=-.12-.43*o-.055*s,n=.65+3.06*Math.sin(o*1.48)-.25*Math.pow(o,5),i=-.55+1.39*o+.25*o*o+1.5*Math.pow(o,4);x.push({s:o,rank:y,seed:h,rootWeight:d,tipWeight:d+.24*t*w(o),rootX:g,rootY:f+l,rootZ:p,tipX:g+(n-g)*t,tipY:f+(i-f)*t+l+(s?.035:0),tipZ:p-(.13+.5*o)*t-.095*h,lag:.09*o+.03*y,flex:1.12-y*.43,width:b*(1-.23*o)})}}return x}var Wt=[];function ee(v,x,u,a){let e=Gt(u),s=Dt(x),m=u?1:0,t=Wt[m]??=qt(u),l=new H,b=["left","right"].map((M,k)=>{let A=new vt;A.name="angel-wing-"+M;let S=new Q(e,s,t.length);return S.instanceMatrix.setUsage(Y),S.name="angel-flight-feathers-"+M,S.frustumCulled=!1,S.scale.x=k?-1:1,t.forEach(({s:C,rank:z,seed:B},T)=>S.setColorAt(T,l.setRGB(C,z,B))),A.add(S),v.add(A),A}),y=b.map(M=>At(M.children[0],M.name.slice(11))),r=new V,o=new V,h=new V,d=new V,g=new V,f=new V,p=new X,n=new dt,i=new X,c={open:0,rise:0,hang:0,dive:0,land:0,fold:0,burst:0,fade:0,incidence:0},U,F,G;function P(M,k,A){let{open:S,fade:C}=c;for(let z=0;z<t.length;z++){let B=t[z],{s:T,seed:q,lag:_,rootWeight:J,tipWeight:W}=B,E=w((S-_)/.71),ot=w((S-_)/.38)*C,K=.07*Math.sin(7*M-T*3+q*.5)*E+.05*Math.sin(12*M-4*T)*A,nt=B.tipY+K*B.flex,ft=B.tipZ+.14*A,$=k*ot,ut=Math.max(1e-4,B.width*k*ot);for(let j=0;j<2;j++){let L=y[j];r.set(B.rootX,B.rootY,B.rootZ),o.set(B.tipX,nt,ft),L.skin(r,J).multiplyScalar($),L.skin(o,W).multiplyScalar($),d.subVectors(o,r);let O=d.length(),D=Math.max(2e-4,O);d.divideScalar(O||1),L.skin(f.set(0,.12*q,1),W,!0),h.crossVectors(d,f).normalize(),g.crossVectors(h,d),p.makeBasis(h.multiplyScalar(ut),d.multiplyScalar(D),g.multiplyScalar(D*.75)).setPosition(r),b[j].children[0].setMatrixAt(z,p)}}for(let z=0;z<2;z++)b[z].children[0].instanceMatrix.needsUpdate=!0}function I(M,k,A,S){let{wingSpan:C=1,wingMotion:z="falcon",wingPitch:B=29}=a,T=k.angel,q=ct(M,k.start+(k.ready-k.start)*.62,T.lift),_=ct(M,T.lift,T.hover),J=ct(M,T.hover,k.release),W=Tt(T,M),E=ct(M,T.contact,k.end),ot=w((J-.91)*2.7+W*3.35)*(1-w((W-.77)/.23)),K=lt(w(E/.32)),nt=1-w((E-.45)/.55),ft=lt(w((q-.27)/.7))*.36+lt(_)*.19+K*.42;s.uniforms.uFlash.value=ft,s.uniforms.uT.value=M,v.getWorldQuaternion(n).invert().multiply(A.quaternion),i.copy(v.matrixWorld).invert();let $=B*Math.PI/180*w((q-.5)/.5)*(1-w(W/.25)),ut=lt(w(_/.57)),j=Vt[S]*C,L=M===U&&j===F&&z===G&&c.open===q&&c.rise===_&&c.hang===J&&c.dive===W&&c.land===E&&c.incidence===$;c.open=q,c.rise=_,c.hang=J,c.dive=W,c.land=E,c.fold=ot,c.burst=K,c.fade=nt,c.incidence=$;let O=q>.001&&nt>.001;for(let D=0;D<2;D++){let ht=b[D];if(ht.position.copy(D?A.right:A.left).applyMatrix4(i),ht.quaternion.copy(n),ht.visible=O,!O||L)continue;let St=y[D].pose(c,z,D);D||(s.uniforms.uBend.value=.32*St+.11*K)}return O&&!L&&P(M,j,ut),U=M,F=j,G=z,c}return{roots:b,update:I}}export{Xt as a,Ot as b,At as c,ee as d};
