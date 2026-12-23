import{a as vt,b as xt,d as wt}from"./chunk-MZCY2EUK.js";import{h as mt,p as ue}from"./chunk-XNUVXJ5T.js";import{S as qe}from"./chunk-5A2EHPNQ.js";import{a as ht,b as Ee,f as ut,h as Qe,i as gt}from"./chunk-OFKAOY36.js";import{a as Ve}from"./chunk-4LNE7MCG.js";import{c as Ae,h as yt}from"./chunk-TAZLUANW.js";import{b as pt}from"./chunk-J75L53QK.js";import{f as ct}from"./chunk-5KSHM2KI.js";import{E as ze,H as Pe,K as we,L as se,M as dt,O as Te,P as ft,Q as We,a as Z,b as T,c as Be,d as N,e as Se,h as lt,u as Ce}from"./chunk-HUD3MJJR.js";import{b as $e}from"./chunk-XRMZZSG4.js";import{J as he}from"./chunk-2IJQVXZP.js";import{A as Oe,Ba as ke,Da as _e,E as fe,Ea as Fe,F as W,Fa as Ye,H as at,Ha as st,N as me,O as pe,S as rt,T as ve,W as ie,Y as ce,ca as nt,d as ot,da as xe,f as ge,i as ye,sa as it}from"./chunk-NWZ6C47M.js";function be(e,t=e.events){let r=e.beats.map(()=>[]);for(let a of t)r[a.beat].push(a);return r}function bt(e){let t=e.enemies.map(()=>[]);for(let r of e.events)t[r.target].push(r);return t}function Mt(e,t){let r=0,a=e.length;for(;r<a;){let n=r+a>>1;e[n].contact<=t?r=n+1:a=n}return r-1}var $t={special:{angelic:68},slash:{chain:19,rise:26,plunge:35,drive:22},wave:{direct:24,sway:21,spiral:29,furrows:14},beam:{channel:36,pulse:42,vortex:54,sweep:24,pillar:62},meteor:{fall:70,comet:84,cataclysm:100},lightning:{arc:32,chain:28,thunder:43,cloud:38,urchin:34,tempest:46},orb:{direct:22,lob:29,spiral:33,detonate:51,supernova:78,orchard:37},volley:{crown:8,fan:7,rain:9},bow:{direct:15,lob:19,spiral:22},crossbow:{direct:18,pierce:32,burst:9}},Qt={quick:.75,normal:1,heavy:1.5,ultimate:2.4},kt=150;function Re(e,t={}){let r=$t[e.type],a=t.variant??e.variant,n=r[a]??Object.values(r)[0],s=Qt[e.power]??1;if(e.type==="lightning"&&a==="chain"&&(s*=.84**(t.index??0)),t.secondary){let y=(t.flight??0)*12,d=Math.min(1,y/Math.max(.001,t.blastRadius??1));s*=.85*(1-.64*d)}return Math.max(1,Math.round(n*s))}function bo(e){for(let t of e.events){let r=t.groupWard||t.barrier||t.defense==="guard"||t.defense==="ward";t.rawDamage=Re(e.config,t),t.absorbed=r?t.rawDamage:0,t.damage=r||t.defense==="evade"?0:t.rawDamage}return e}var zt=e=>Math.max(0,1-e/.42)**2;function Rt(e,t){let r=e.groupWard;if(!r||t<(r.start??0))return null;let a=e.config.durability==="hp",n=a?r.hp??e.config.wardHp??240:r.fortitude??e.config.fortitude??12,s=t>=r.breach;return{remaining:s?0:n,max:n,broken:s,unit:a?"HP":"hits",owner:r.caster,flash:s?zt(t-r.breach):0}}function Mo(e,t){let r=e.enemies.map(()=>({total:0,hp:kt,flash:0,lastHit:0,blocked:!1})),a=Rt(e,t),n=[];for(let s of e.events){if(s.contact>t)continue;let y=zt(t-s.contact),d=s.groupWard;if(a&&d&&d.primary!==!1){let b=Math.round(a.max*d.damage);a.remaining=Math.max(0,Math.min(a.remaining,a.max-b)),a.flash=Math.max(a.flash,y)}if(!s.damage&&!s.absorbed)continue;let V=r[s.target];V.total+=s.damage,V.hp=Math.max(0,kt-V.total);let M=n[s.target];M&&(M.contact>s.contact||M.contact===s.contact&&M.id>s.id)||(n[s.target]=s,V.lastHit=s.damage,V.blocked=s.absorbed>0,V.flash=y)}return{enemies:r,ward:a}}var He=`
  uniform float fraction,radius;
  uniform vec3 hole,ports[${ze}];
  float removal(vec3 p){
    if(fraction<0.)return 0.;
    float reach=.22+fraction*3.48;
    float gap=distance(p,hole)/radius-reach;
    for(int i=0;i<${ze};i++)gap=min(gap,distance(p,ports[i])/radius-.16);
    return 1.-smoothstep(-.035,.035,gap);
  }
`;function Tt(e,t,r,a,n){let{center:s,radius:y}=r,d=new ke(y,7),V=d.attributes.position,M=new Float32Array(V.count*4),b=new Float32Array(V.count),f=N(e.seed,901),u=new W,g=new W,l=a.map(p=>({point:p.end.clone().sub(s),reach:y*(.21+p.groupWard.damage*.93),at:p.contact}));for(let p=0;p<V.count;p+=3){u.set(0,0,0);for(let h=0;h<3;h++)u.add(g.fromBufferAttribute(V,p+h));u.multiplyScalar(1/3);let S=f(),m=1e5;for(let h of l){let k=u.distanceTo(h.point);if(!(k>h.reach*(.54+S*.78))){m=h.at+.085*k+.048*S;break}}for(let h=p;h<p+3;h++)u.toArray(M,h*4),M[h*4+3]=S,b[h]=m}d.setAttribute("tile",new ve(M,4)),d.setAttribute("crackAt",new ve(b,1));let v=ue(e,{uniforms:n,vertex:`
      uniform float clock,after,radius,fraction;
      uniform vec3 hole;
      attribute vec4 tile;
      attribute float crackAt;
      varying vec3 rim,local;
      varying float stress,seed,y,split;
      void main(){
        seed=tile.w;
        stress=smoothstep(crackAt,crackAt+.095,clock);
        local=position;
        int k=gl_VertexID%3;
        rim=k==0?vec3(1.,0.,0.):k==1?vec3(0.,1.,0.):vec3(0.,0.,1.);
        float delay=max(.0,distance(tile.xyz,hole)/radius-.22)*.28;
        split=fraction-delay-seed*.027;
        float u=max(0.,split)*1.15;
        vec3 axis=normalize(vec3(.4-seed,.64,sin(seed*52.)));
        float a=u*(5.+11.*seed);
        vec3 q=position-tile.xyz;
        q=q*cos(a)+cross(axis,q)*sin(a)+axis*dot(axis,q)*(1.-cos(a));
        float contract=smoothstep(.0,.44+seed*.28,u);
        vec3 p=tile.xyz+q*(1.-contract);
        p+=axis*dot(axis,q)*(.55-seed)*smoothstep(.0,.12,u)*(1.-contract);
        p+=normalize(tile.xyz)*u*(1.1+4.*seed);
        p.y+=u*(seed*1.4-5.8*u);
        y=p.y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragment:`
      uniform vec4 strikes[4];
      uniform vec3 tap;
      uniform float clock,damage,after,gain;
      uniform vec3 mid,high;
      uniform float isGlass,isTide;
      varying float stress,seed,y,split;
      varying vec3 rim,local;
      void main(){
        if(y<0.||local.y<0.)discard;
        float nearEdge=min(rim.x,min(rim.y,rim.z));
        float edge=1.-smoothstep(.008,.015+fwidth(nearEdge),nearEdge);
        float vein=seed<.33?rim.x:seed<.66?rim.y:rim.z;
        float warp=.018*sin(local.x*33.+local.y*27.-local.z*19.);
        float cut=1.-smoothstep(.005,.023+fwidth(vein),abs(vein-.029+warp));
        float impulse=0.;
        for(int i=0;i<4;i++){
          float age=strikes[i].w;
          float d=distance(strikes[i].xyz,local);
          float arc=exp(-abs(d-age*4.4)*14.);
          impulse+=(arc+exp(-d*2.7)*1.5)*(1.-smoothstep(0.,.61,age));
        }
        float pulse=.55+.45*sin(clock*12.+seed*21.);
        float snap=smoothstep(-.012,.045,split);
        float scars=stress*(.5+.54*pulse)*(1.-snap)*(1.-isGlass-isTide);
        float beacon=exp(-4.3*distance(tap,local));
        float energy=cut*scars+impulse*(.49+.36*edge)+beacon*(1.+pulse)+snap*edge*(.23+seed*.45);
        float alpha=energy+.035*stress+snap*(.08+seed*.36+edge*.11);
        vec3 hue=mix(mix(mid,high,.46),vec3(1.,.26,.08),smoothstep(.54,1.,damage)*(1.-isGlass-isTide));
        if(isTide>.5){
          float bead=1.-smoothstep(.05,.46,length(rim-vec3(.333)));
          alpha=mix(alpha,bead*(.27+.54*seed),snap);
          energy=impulse+bead*.51*snap;
        }
        vec3 col=hue*(.57+.54*seed)+energy*.57+vec3(.2,.6,.4)*beacon;
        gl_FragColor=vec4(col,sat(alpha)*gain);
      }`});return t.mesh("Ward fractures",d,v,6)}function Ht(e,{center:t,radius:r}){let a=[],n=[],s=[],y=[],d=()=>new W,V=d().setY(1),M=d().setX(1),b=d(),f=d(),u=d(),g=d(),l=d(),v=d(),p=d(),S=d(),m=d(),h=d(),k=[d(),d()],z=[2,5,8],I=[];function q(F,A,o){a.push(F.x+A*b.x,F.y+A*b.y,F.z+A*b.z),n.push(o,A)}function P(F,A,o,c,i){F.y<0&&A.y<0||(b.crossVectors(F,A).setLength(i*1.72),q(F,1,o),q(F,-1,o),q(A,1,c),q(F,-1,o),q(A,-1,c),q(A,1,c))}function j(F,A,o){return m.addScaledVector(A,-m.dot(A)/(r*r)).normalize(),F.copy(A).multiplyScalar(Math.cos(o)).addScaledVector(m,r*Math.sin(o))}function G(F,A,o,c){S.copy(v).addScaledVector(p,(c()>.5?1:-1)*(.56+c()));let i=F;for(let C=1;C<=5;C++){m.copy(S).addScaledVector(v,c()-.5);let _=j(k[C%2],i,o*.043);P(i,_,A+(C-1)*.056,A+C*.056,r*.00172),i=_}}function x({nodes:F,times:A},o,c,i){let C=o.groupWard.damage;v.copy(g).multiplyScalar(Math.cos(c)).addScaledVector(l,Math.sin(c)),p.crossVectors(u,v);let _=(.46+C*1.1)*(.61+.49*i()),$=(.47+.63*i())*(.73+.33*C);A[0]=o.contact;for(let D=1;D<=16;D++){let B=D/16,E=(i()-.5)*(.53+.33*B);m.copy(v).addScaledVector(p,E);let O=j(F[D],F[D-1],_/16),Y=o.contact+$*B**1.25;P(F[D-1],O,A[D-1],Y,r*(.0038-.0025*B)),A[D]=Y,(D===4||D===9||D===13)&&G(O,Y,_,i),D%4===0&&O.y>0&&(s.push(O.x,O.y,O.z),y.push(Y,i(),i()))}}function w(F,A,o){for(let c of z){if(c>2&&o()>.58)continue;let i=F.nodes[c],C=A.nodes[c+(o()>.5?1:0)],_=Math.max(F.times[c],A.times[c]);h.copy(i).lerp(C,.37+.24*o()).lerp(f,.12).setLength(r),P(i,h,_,_+.08,r*.0024),P(h,C,_+.08,_+.16,r*.002)}}for(let F of e){let A=N(F.seed,879),o=F.groupWard.damage;f.subVectors(F.end,t),u.copy(f).normalize(),g.crossVectors(u,Math.abs(u.y)>.96?M:V).normalize(),l.crossVectors(u,g);let c=Math.max(4,Math.round((8+o*3)/Math.sqrt(1+e.length*.068))),i=A()*6.28;for(let C=0;C<c;C++){let _=i+(C+.32*A())*Math.PI*2/c;I[C]??={nodes:[f,...Array.from({length:16},d)],times:new Float64Array(17)},x(I[C],F,_,A)}for(let C=0;C<c;C++)w(I[C],I[(C+1)%c],A)}return{vertices:a,states:n,chips:s,flights:y}}function Vt(e,t,r,a,n){let{vertices:s,states:y,chips:d,flights:V}=Ht(a,n),M=new ce;M.setAttribute("position",new ie(s,3)),M.setAttribute("growth",new ie(y,2));let b=ue(e,{uniforms:r,vertex:`
      attribute vec2 growth;
      varying vec2 mark;
      varying vec3 local;
      void main(){
        mark=growth;
        local=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragment:`
      varying vec2 mark;
      varying vec3 local;
      uniform float clock,gain,damage;
      uniform vec3 high,mid;
      ${He}
      void main(){
        float age=clock-mark.x;
        if(age<0.||local.y<0.)discard;
        float tip=exp(-age*8.);
        float glint=.5+.5*cos(age*4.+local.y*6.);
        float shine=.4+.26*glint+.35*tip+.12*damage;
        vec3 col=mix(high,mid,abs(mark.y)*.45)+.73*tip;
        gl_FragColor=vec4(col,shine*gain*(1.-removal(local)));
      }`});t.mesh("Glass fracture branches",M,b,7);let f=e.geo.instancedFromOwned(new _e(1),d.length/3,{anchor:[d,3],launch:[V,3]}),u=ue(e,{uniforms:r,vertex:`
      attribute vec3 anchor,launch;
      uniform float clock;
      varying float flash;
      void main(){
        float t=clamp(clock-launch.x,0.,.61);
        float spin=launch.y*6.28+t*(14.+launch.z*29.);
        flash=step(.001,t)*(1.-smoothstep(.15,.61,t));
        vec3 q=position*vec3(.024,.055+.086*launch.y,.02)*flash;
        q.xy=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q.xy;
        vec3 p=anchor+normalize(anchor)*t*(.55+1.6*launch.z)+q;
        p.y+=t*(1.6*launch.y-4.9*t);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragment:`
      uniform vec3 high;
      uniform float gain;
      varying float flash;
      void main(){gl_FragColor=vec4(high+.34,flash*gain);}
    `});t.mesh("Glass chips",f,u,8)}var At=(e,t)=>e.contact-t.contact||e.id-t.id;function Wo(e){let{protector:t,fortitude:r=12,type:a}=e.config;if(!e.enemies[t-1])return e;let n=e.enemies.map(p=>new W().fromArray(p.home)),s=new rt().setFromPoints(n).getCenter(new W),y=Math.max(...n.map(p=>p.distanceTo(s))),d=Math.hypot(y+.79,2.24),V=e.config.wardHp??240,M=e.config.durability==="hp",b=e.groupWard={center:s,radius:d,caster:t-1,start:0,breach:1/0,fortitude:r,hp:V},f=a==="meteor",u=f?be(e):null,g=e.events.filter(p=>!p.secondary&&(!f||!p.index)).sort(At),l=0,v=new Set;for(let p of g){l+=M?Re(e.config,p):1;let S=Math.min(1,l/(M?V:r)),m=S>=1;p.blastRadius&&v.add(p.beat),m&&(b.breach=p.contact+(a==="beam"?p.hold:0));let h=f?u[p.beat]:[p];for(let k of h)k.defense="ward",k.groupWard={primary:k===p,damage:S,breaks:m},delete k.barrier;if(m)break}return v.size&&(e.events=e.events.filter(p=>!p.secondary||!v.has(p.beat))),e}function Le(e,t,r){let{center:a,radius:n}=e.groupWard,{type:s,variant:y}=e.config;if(s==="meteor")return a.clone().setY(a.y+n);let d=new W().fromArray(e.enemies[t.target].home);if(y==="thunder"||y==="pillar"||y==="cloud"||s==="volley"&&y==="rain")return d.y=a.y+Math.sqrt(n*n-d.distanceToSquared(a)),d;d.y+=1.13;let V=r.isVector3?r.clone():new W().fromArray(r);V.sub(d),V.lengthSq()<1e-8&&V.set(-1,0,0),V.normalize();let M=d.clone().sub(a),b=M.dot(V);return d.addScaledVector(V,Math.sqrt(b*b+n*n-M.lengthSq())-b),d.y<a.y+.08&&d.sub(a).setY(0).setLength(Math.sqrt(n*n-.08*.08)).setY(.08).add(a),d}function Lt(e,t=6){let r=new ke(e,t),a=r.attributes.position,n=new Map,s=[],y=[],d=new W,V=new W,M=[new W,new W,new W];for(let f=0;f<a.count;f+=3){let u=new W;for(let g=0;g<3;g++)u.add(M[g].fromBufferAttribute(a,f+g));u.setLength(e);for(let g of M){let l=Math.round(g.x*1e4)+","+Math.round(g.y*1e4)+","+Math.round(g.z*1e4),v=n.get(l);v||(v={point:g.clone(),neighbors:[]},n.set(l,v)),v.neighbors.push(u)}}r.dispose();for(let{point:f,neighbors:u}of n.values()){if(f.y<-.23*e)continue;d.crossVectors(f,u[0]).normalize(),V.crossVectors(f,d).normalize();let g=l=>Math.atan2(l.dot(V),l.dot(d));u.sort((l,v)=>g(l)-g(v));for(let l=0;l<u.length;l++){let v=u[l],p=u[(l+1)%u.length];s.push(f.x,f.y,f.z,v.x,v.y,v.z,p.x,p.y,p.z),y.push(f.x,f.y,f.z,f.x,f.y,f.z,f.x,f.y,f.z)}}let b=new ce;return b.setAttribute("position",new ie(s,3)),b.setAttribute("hub",new ie(y,3)),b}function Xt(e,t,r,a,n){let s=["hex","glass","prism","tide"].indexOf(r),y;r==="hex"?y=Lt(a):r==="prism"?y=new ke(a,4):y=new st(a,r==="tide"?96:64,r==="tide"?44:28,0,Math.PI*2,0,Math.PI/2);let d=ue(e,{uniforms:n,vertex:`
      uniform float clock;
      uniform vec4 strikes[4];
      varying vec3 local,normalView,toEye,bary;
      varying float stage,crest;
      ${s===0?"attribute vec3 hub;":""}
      void main(){
        vec3 p=position;
        int k=gl_VertexID%3;
        bary=k==0?vec3(1.,0.,0.):k==1?vec3(0.,1.,0.):vec3(0.,0.,1.);
        vec3 cell=${s===0?"hub":"position"};
        stage=0.;
        for(int i=0;i<4;i++){
          float d=distance(cell,strikes[i].xyz);
          float dt=strikes[i].w-floor(d*2.15)*.058;
          stage=max(stage,step(0.,dt)*exp(-dt*5.2-.17*d));
        }
        crest=0.;
        ${s===3?`
          crest=sin(p.y*8.-clock*4.+sin(p.x*3.+clock))*cos(p.z*3.+clock*2.);
          crest+=.46*sin(p.x*9.+clock*4.)*cos(p.z*7.-clock*3.);
          p+=normalize(p)*(.064*crest+.076*stage);
        `:""}
        ${s===0?"p+=normalize(p)*stage*.047;":""}
        local=p;
        normalView=normalMatrix*normalize(p);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        toEye=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform vec3 mid,high,low;
      uniform float clock,gain,damage,contour;
      varying vec3 local,normalView,toEye,bary;
      varying float stage,crest;
      ${He}
      void main(){
        if(local.y<0.)discard;
        vec3 n=normalize(normalView),v=normalize(toEye);
        float fres=pow(1.-abs(dot(n,v)),2.65);
        float base=exp(-local.y*28.);
        float pulse=stage*stage;
        float e=min(bary.x,min(bary.y,bary.z));
        float seam=1.-smoothstep(.004,.012+fwidth(e),e);
        float light=0.;
        vec3 color=mix(mid,high,fres);
        #if ${s} == 0
          float edge=1.-smoothstep(.008,.015+fwidth(bary.x),bary.x);
          light=.018+edge*(.29+stage)+.16*fres+stage*.38;
          color+=high*(.21+stage*.74)+vec3(.39)*pulse;
        #elif ${s} == 1
          float reflection=abs(n.y+.24*n.x+.095*sin(clock*.46));
          float band=exp(-abs(reflection-.45)*32.)+.35*exp(-abs(reflection-.5)*68.);
          light=.031+.47*fres+.089*band+.16*pulse;
          color=mix(mid,high,.46+.38*band)+fres*.48;
        #elif ${s} == 2
          vec3 facet=normalize(cross(dFdx(toEye),dFdy(toEye)));
          float gleam=pow(abs(dot(facet,normalize(vec3(cos(clock),.6,sin(clock))))),16.);
          vec3 spectrum=.52+.48*cos(facet.y*18.+facet.x*12.+clock+vec3(2.,0.,-2.));
          color=mix(high,spectrum,.67)+gleam*.64;
          light=.068+seam*.39+gleam*.29+stage*.48;
        #else
          float foam=smoothstep(.72,1.26,crest+stage*.35);
          float caustic=fbm(local.xz*4.+vec2(local.y,clock*.85));
          color=mix(mid,high,foam+caustic*.33);
          light=.06+foam*.6+fres*.24+stage*.21+caustic*caustic*.24;
        #endif
        float shellEdge=contour*(pow(fres,2.)+.82*base);
        gl_FragColor=vec4(color,(sat(light+base*.63)*gain+shellEdge)*(1.-removal(local)));
      }`});return t.mesh("Ward "+r,y,d,4)}function Zt(e,t,r){let a=t.mesh("Ward focus",new _e(.15),new nt({color:e.palette[2],transparent:!0,blending:ye,depthWrite:!1}),8),n=ue(e,{uniforms:r,vertex:`
      uniform float clock,damage;
      uniform vec3 hand,tap;
      varying vec2 coord;
      void main(){
        coord=uv;
        float v=uv.y,spread=sin(v*3.141593);
        vec3 p=mix(hand,tap,v);
        vec2 jitter=vec2(hash(vec2(v,floor(clock*17.))),hash(vec2(v,floor(clock*17.)+8.)))-.5;
        p.xz+=spread*(jitter*(.14+.24*damage)+.13*vec2(sin(v*8.+clock*3.),cos(v*9.+clock*3.)));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec2 dir=normalize((mat3(modelViewMatrix)*(tap-hand)).xy+vec2(.0001));
        mv.xy+=vec2(dir.y,-dir.x)*position.x*.23;
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform float clock,gain;
      uniform vec3 high;
      varying vec2 coord;
      void main(){
        float edge=abs(coord.x-.5)*2.;
        float core=exp(-edge*8.);
        float pulse=pow(.5+.5*cos(17.*coord.y-17.*clock),4.);
        float light=core+.3*(1.-edge)*(1.+pulse);
        gl_FragColor=vec4(high+core,light*gain);
      }`}),s=t.mesh("Ward feed",new Fe(1,1,1,38),n,7);return(y,d,V)=>{s.visible=a.visible=d<0,a.position.copy(r.hand.value),a.rotation.set(y*3,y*2,0),a.material.opacity=V}}var Ut=(e,t)=>T((t-e.start)/.26);function Nt(e,t,{shell:r="hex",duration:a=1.6,palette:n,seed:s,hits:y=[]}){let{center:d,radius:V}=t,M=n?.length>=3?n:["#112875","#149aae","#87fff0"],b=ct({group:e,duration:a,seed:s,palette:M}),f=mt(b),u=Array.from({length:ze},()=>new W(0,-V*4,0)),g={clock:{value:0},damage:{value:0},after:{value:0},gain:{value:0},contour:{value:0},fraction:{value:-1},radius:{value:V},ports:{value:u},hole:{value:y.at(-1)?.end.clone().sub(d)??new W},low:{value:new pe(M[0])},mid:{value:new pe(M[1])},high:{value:new pe(M[2])},isGlass:{value:+(r==="glass")},isTide:{value:+(r==="tide")},hand:{value:new W},tap:{value:new W},strikes:{value:Array.from({length:4},()=>new at)}},l=Xt(b,f,r,V,g);r==="glass"&&Vt(b,f,g,y,t);let v=Tt(b,f,t,y,g);return{ctx:b,tracker:f,uniforms:g,surface:l,shards:v}}function qo(e,t,r){let a=t.groupWard;if(!a){let m=()=>{};return m.dispose=()=>{},m}let{center:n,radius:s,caster:y,breach:d}=a,V=r.opponents[y],M=t.events.filter(m=>m.groupWard?.primary).sort(At),b=new me;b.name="Formation ward",b.position.copy(n),e.add(b);let f=t.config.shell??"hex",u=(t.config.fractureMs??1600)/1e3,{ctx:g,tracker:l,uniforms:v}=Nt(b,a,{shell:f,duration:u,palette:t.wardPalette,seed:t.config.seed,hits:M});for(let m of t.events)!m.groupWard&&m.launch<d+u&&m.contact>d&&v.ports.value[m.target].copy(Le(t,m,m.origin)).sub(n);let p=Zt(g,l,v);function S(m){let h=m-d,k=Ut(a,m),z=Mt(M,m),I=M[z]?.groupWard.damage??0,q=k*(1-T((h/u-.64)/.36));b.visible=q>0,v.fraction.value=Math.max(-1,h/u),v.clock.value=m,v.damage.value=I,v.gain.value=q,v.after.value=Math.max(-1,h);let P=v.hand.value;P.copy(V.point("hand_R",P)).sub(n),v.tap.value.copy(P).multiplyScalar(.52).setY(s).setLength(s);let j=v.strikes.value;for(let G=0;G<j.length;G++){let x=j[G],w=M[z-G];if(!w){x.set(0,0,0,2);continue}let F=m-w.contact;x.set(w.end.x-n.x,w.end.y-n.y,w.end.z-n.z,Math.min(F,.14)+Math.max(0,F-Math.max(.14,w.hold)))}p(m,h,q)}return S.dispose=()=>{l.dispose(),b.removeFromParent()},S}function St(e,t,r){let a=e.config,n=a.type==="slash",s=a.type==="special",y=a.type==="meteor",d={recoil:.19,push:1.04,launch:.63}[a.impact],V=t.map(g=>be(e,g.events)),M=new W,b=new W,f={deferWorld:!0},u=(g,l)=>n||s?l.yaw+Math.PI:we(g.home,l.stance);return function(l,v,p){let{enemy:S,events:m}=l,h=V[S.i],k=h[p.i];if(p.i&&(!k.length||k[0].contact>v+.62)){let B=h[p.i-1];B.length&&B.at(-1).contact+B.at(-1).hold+.74>v&&(k=B)}let z=k[0],I=k.at(-1),q=I;for(let B of k)if(B.contact+B.hold>=v-1e-8){q=B;break}let P=e.groupWard&&v<=e.groupWard.breach;l.covered=!!P,l.screen=q?.groupWard?q:null,l.defense=q?.defense??S.defense;let j=u(S,p),G=p.i?Se(u(S,e.beats[p.i-1]),j,T((v-p.start)/(p.ready-p.start))):j,x=z?v-z.contact:-10,w=I?v-I.contact-I.hold:-10,F;for(let B=m.length-1;B>=0;B--){let E=m[B];if(E.contact+E.hold<=v){F=E;break}}let A=F?v-F.contact-F.hold:-1,o=F?e.beats[F.beat]:p,c=1-T((x+.56)/.44)*(1-T((w-.18)/.56)),i=se(S.home,G,.24*Math.sin(v*2.35+S.phase)*c,.32*Math.sin(v*1.7+S.phase)*c);lt(l,v,p,i,c,G);let C=0,_="idle_ready",$=(v*.51+S.phase)%1,D=!P&&!l.screen&&z&&x>-.62&&w<.58;if(l.defending=D&&l.defense==="ward",l.evading=D&&l.defense==="evade",l.guardWeight=D?T((x+.62)/.28)*(1-T((w-.08)/.38)):0,D&&(l.defense==="guard"||l.defense==="ward")&&(_="guard_raise",$=.37*T((x+.62)/.33)+.63*T((w-.1)/.48)),P&&S.i===e.groupWard.caster&&(_="guard_raise",$=.37*T(v/.32)),l.evading){let B=T((x+.34)/.31)*(1-T((w-.15)/.41));i=se(i,G,n?-.88*B:-.2*B,(S.brain?.evadeSide??(S.i%2?1:-1))*1.62*B),i[1]=.29*Math.sin(Math.PI*B),_="beam_duck_evade",$=.43*T((x+.38)/.36)+.57*T((w-.06)/.51)}else if(y&&F?.defense==="hit"&&A>=0&&F.beat===p.i){let B=a.force/100*o.power,E=S.home[0]-F.center[0],O=S.home[2]-F.center[2],Y=Math.atan2(E,O)+.11*Math.sin(S.phase),X=(a.variant==="cataclysm"?4.45:3.06)+.62*B,R=Math.max(1.05,X-Math.hypot(E,O)),U=.82+Math.min(.36,B*.17)+.045*Math.sin(S.phase),K=Z(A/U),Q=Z((A-U)/.31),L=(1-(1-K)**1.62)*.93+.07*T(Q),H=a.impact==="launch"?1.64:a.impact==="push"?.91:.58;i=se(i,Y,R*L),i[1]=(1.03+H*B*.53)*4*K*(1-K)+.24*4*Q*(1-Q),C=(S.i%2?1:-1)*Math.PI*2*T(K),_="stagger_knockback",$=Z(A/(U+.42))}else if(!F?.groupWard&&A>=0&&A<.83&&F.defense!=="evade"){let B=F.defense==="hit",E=B?a.force/100*o.power:.095,Y=h[F.beat].at(-1).contact<=F.contact?E:E*.16,X=(1-T((A-.33)/.5))*T(A/.19),R=y||F.secondary?we(F.center,S.home):n?o.yaw:we(o.stance,S.home);i=se(i,R,Y*X*d),a.impact==="launch"&&B&&(i[1]+=Y*1.24*4*Z(A/.68)*(1-Z(A/.68))),B&&(_="stagger_knockback",$=Z(A/.8))}l.pose(_,$,i,G,f),l.rig.group.position.fromArray(i),C&&(M.set(0,1.08,0),b.copy(M).applyQuaternion(l.rig.group.quaternion),l.rig.group.rotateZ(C),l.rig.group.position.add(b.sub(M.applyQuaternion(l.rig.group.quaternion)))),l.rig.group.updateMatrixWorld(!0),l.center.copy(l.rig.group.position),l.center.y+=1.13,l.front.set(Math.sin(G),0,Math.cos(G)),l.ward.copy(l.center).addScaledVector(l.front,.85),(a.type==="volley"||r)&&(l.front.y=r?4:a.variant==="rain"?2.85:.33,l.front.normalize(),l.ward.copy(l.center).addScaledVector(l.front,.92))}}var re=(e,t,r)=>Z((e-t)/(r-t)),oe=e=>Math.sin(Math.PI*e)**2,_t=e=>e**1.72,Ft=(e,t)=>Math.min(0,e.impactY??0)*T((t-.82)/.18);function Xe(e,t,r){let a=e.angel,n=Te(a,t),s=_t(n),y=a.apex,d=e.stance;return r.set(y[0]+(d[0]-y[0])*s,y[1]+(d[1]-y[1])*s+Ft(a,n),y[2]+(d[2]-y[2])*s)}function Ze(e,t){let r=e.angel,a=Ae(e.clip),{p:n,u:s,visibility:y}=We(e,t),d=T(s),V=re(t,e.ready,r.lift),M=re(t,r.lift,r.hover),b=re(t,r.hover,e.release),f=Te(r,t),u=re(t,e.ready,e.release),g=re(t,r.contact,e.end),l=re(t,r.contact,r.recover),v=re(t,r.recover,e.end),p=T((V-.46)/.54)*(1-T(M/.19)),S=T(f/.37)*(1-T((f-.72)/.28)),m=T(l)*(1-T(v)),h=Be(n,r.apex,T(M)),k=(1-(1-M)**2.55)*(1-(1-M)**18),z=oe(re(b,.13,.51))+oe(re(b,.58,.96)),I=oe(re(b,0,.24))+oe(re(b,.45,.69));h[1]=n[1]+r.height*k-.16*p+.25*z-.12*I;let q=Be(h,e.stance,_t(f));q[1]+=Ft(r,f)*(1-T(v/.54))-.075*m;let P=(.31+.14*oe(M))*T((V-.42)/.58)*(1-T(f/.32)),j=.13*oe(s)+.13*p+P+.14*oe(M)+.14*T(b)*(1-T(f/.37))+2.28*S+.09*m,G=e.lane*(.08*oe(s)-.16*oe(M)+.06*oe(b)+.19*oe(f)-.06*m),x=.085*d+.1*T(V)+.075*T(M)+.04*T(b)+.055*T(f/.67)+(a-.355)*T((f-.68)/.32)+.024*T(l)+(1-a-.024)*T(v),w=T((M-.57)/.43)*(1-T(v)),F=T((q[1]-.025)/.38)*T(M/.04),A=oe(s)*Math.sin(s*Math.PI*2),o=(.34+.1*T(l))*T((b-.23)/.77)*(1-T((x-.74)/.17)),c=.38*T((f-.68)/.32)*(1-T((x-.55)/.18)),i=Math.max(0,r.impactY??0)*T((f-.82)/.18)*(1-T(v/.54));return{p:q,yaw:e.yaw,pitch:j,roll:G,gaze:w,phase:x,wind:u,finish:g,u:s,visibility:y,air:F,stride:A,grip:o,extend:c,wristY:i}}function Kt(e){let t=new W,r=new W,a=new W,n=new fe,s={left:t,right:r,center:a,quaternion:n};return()=>{e.getWorldQuaternion(n);let y=e.matrixWorld;return t.set(.108,.79,-.138).applyMatrix4(y),r.set(-.108,.79,-.138).applyMatrix4(y),a.set(0,.79,-.175).applyMatrix4(y),s}}function Ct(e){let t=e.rig.group,r=new W,a=new fe,n=e.rig.sockets.weapon_hilt,s=new fe,y=e.rig.sockets.hand_R,d=t.getObjectByName("dummy_hand_R"),V=e.rig.sockets.head.parent,M=new W,b=new fe;return e.backFrame=Kt(e.torso),(f,u)=>{let g=Ze(f,u);e.pose(f.clip,g.phase,g.p,g.yaw),t.visible=g.visibility>0,g.grip>0&&(d.position.x-=g.grip,d.position.y+=g.wristY,d.position.z+=g.extend,t.localToWorld(r.copy(d.position)),y.position.copy(y.parent.worldToLocal(r))),t.rotateX(g.pitch),t.rotateZ(g.roll),r.set(0,1.1,0).applyQuaternion(t.quaternion),t.position.fromArray(g.p).sub(r),t.position.y+=1.1,f.target&&g.gaze>0&&(V.parent.worldToLocal(M.fromArray(f.target)).sub(V.position).normalize(),r.set(0,0,1).applyQuaternion(V.quaternion),b.setFromUnitVectors(r,M).multiply(V.quaternion),V.quaternion.slerp(b,g.gaze));let l=T((g.phase-Ae(f.clip))/.09)*(1-T((g.phase-.73)/.12));return l>0&&(n.parent.getWorldQuaternion(a).invert(),r.set(Math.cos(f.yaw),0,-Math.sin(f.yaw)).applyQuaternion(a),n.quaternion.premultiply(s.setFromAxisAngle(r,-1.24*l))),t.updateMatrixWorld(!0),g}}var Ue=e=>new W().fromArray(e),Pt=new W,Me=new W,Wt=new fe,Jt=new fe,qt=new W(0,1,0);function Ne(e,t){return e.beats.find(r=>t<r.end)??e.beats.at(-1)}function It(e,t,r,a){let n={clip:"idle_ready",at:[0,1]},s=yt({as:t,rig:{style:r,weapon:a,cloak:r==="mage",motions:[n]}},{duration:1}),y=s.group.getObjectByName("dummy_torso");r==="archmage_dusk"&&y.material.color.set("#8598bc"),e.add(s.group);let V={rig:s,point:(b,f=new W)=>(s.sockets[b]??s.sockets.origin).getWorldPosition(f),pose:M,torso:y};function M(b,f,u,g,l={}){n.clip=b,n.from=u,n.yaw=g,n.aimAt=l.aim,n.reverse=l.reverse,s.update(Z(f),1),s.group.visible=!0,l.deferWorld||s.group.updateMatrixWorld(!0)}return V}function Jo(e,t,r,a=be(e)){let n=e.config,s=Pe(n.type),y=n.type==="slash",d=Ce(n.type),V=n.variant==="sweep",M=n.variant==="thunder"||n.variant==="cloud"||n.variant==="pillar",b=n.type==="meteor",f=b||M,u=n.type==="special",g=s||u,l=It(t,"Attacker",g||d?"knight":"mage",d?"bow":g?"katana":"crystal_staff"),v=u?Ct(l):null,p=d?ut(l,n.type,r):null,S=bt(e),m=e.enemies.map(o=>{let c=It(t,"Opponent "+(o.i+1),"archmage_dusk",o.defense==="guard"?"shield":"none"),i=S[o.i].sort((C,_)=>C.contact-_.contact);return{...c,events:i,center:new W,enemy:o,front:new W,ward:new W}}),h=new W,k=new W,z=new W,I=St(e,m,f);function q(o){if(o.screen){let c=e.beats[o.screen.beat],i=y||u?se(o.enemy.home,c.yaw,-9):c.stance.slice();return i[1]=1.25,Le(e,o.screen,i)}return o.defense==="guard"?o.point("weapon_mid").addScaledVector(o.front,.035):o.defense==="ward"?o.ward.clone():o.defense==="evade"?Ue(o.enemy.home).addScaledVector(qt,1.13):o.torso.localToWorld(new W(0,.63,0))}function P(o){return y||u?a[o.i][0].contact:o.release}function j(o,c){if(v)return v(c,o);let i=P(c),C=Ae(c.clip),{p:_,u:$,visibility:D}=We(c,o,n.motion),B=c.i?e.beats[c.i-1].yaw:c.yaw,E=Se(B,c.yaw,T($)),O=Z((o-c.ready)/(i-c.ready)),Y=c.target;if(c.aims?.length>1){let Q=0;for(;Q+1<c.aims.length&&o>=a[c.i][Q+1].launch;)Q++;if(Y=c.aims[Q],Q+1<c.aims.length){let L=a[c.i][Q+1].launch-a[c.i][Q].launch,H=V?.34:0,ae=T((o-a[c.i][Q].launch-H)/Math.max(.001,L-H));Y=Y.map((ee,de)=>ee+(c.aims[Q+1][de]-ee)*ae)}}let X=V?a[c.i].at(-1).contact+.32-c.release:n.type==="lightning"?.38:n.type==="beam"?a[c.i][0].hold+a[c.i][0].contact-c.release:n.type==="volley"||d?a[c.i].at(-1).launch-c.release:0,R=Z((o-i-X)/Math.max(.15,Math.min(s?.41:.48,c.end-i-X))),U=o<=i?C*O:C+(1-C)*R,K=Math.sin(O*Math.PI);if(_[0]+=Math.sin(E)*(-.22*K+($<1?0:.14*Math.sin(Math.PI*R)))*c.power,_[1]+=.04*Math.sin(7*o)+.06*K,n.variant==="plunge"){let Q=Math.sin(Math.PI*O**1.53);_[1]+=Q*1.94*c.power,_[0]-=Q*.83*Math.sin(E),_[2]-=Q*.83*Math.cos(E)}if(n.variant==="drive"||n.variant==="rise"){let Q=Math.sin(Math.PI*O);_[1]-=.22*Q,_[0]-=Q*(n.variant==="drive"?.92:.27)*Math.sin(E)}if(n.motion==="dash"&&(_[1]-=.13*Math.sin($*Math.PI)),s||(_[2]+=.08*K*c.lane),V&&k.fromArray(Y),l.pose(c.clip,U,_,E,{aim:s?void 0:Y,reverse:c.reverse,deferWorld:!0}),d)p(o,c,Y,O,R);else if(!s){let{hand_R:Q,staff_orb:L,weapon_hilt:H}=l.rig.sockets;Q.getWorldQuaternion(Wt).invert(),Me.fromArray(Y).sub(Q.getWorldPosition(z)).normalize();let ae=Math.sin(Math.PI*O)*.7*c.lane,ee=(.32+.54*K)*(1-T((O-.67)/.33))+.31*R;Me.x+=Math.cos(E)*ae*.64,Me.z-=Math.sin(E)*ae*.64,Me.y+=ee,Me.normalize().applyQuaternion(Wt),Pt.copy(L.position).normalize().applyQuaternion(H.quaternion),H.quaternion.premultiply(Jt.setFromUnitVectors(Pt,Me))}return l.rig.group.visible=D>0,l.rig.group.updateMatrixWorld(!0),{p:_,u:$,visibility:D,phase:U,wind:O,finish:R}}for(let o of e.beats){o.i&&(o.from=e.beats[o.i-1].stance.slice());let c=m[o.main];if(!y&&!u&&!f&&a[o.i][0].groupWard){let{center:i,radius:C}=e.groupWard,_=i.x-C-2;o.stance[0]>_&&(o.stance[0]=_,o.yaw=we(o.stance,c.enemy.home))}if(I(c,a[o.i][0].contact,o),o.target=q(c).toArray(),(n.type==="volley"||f)&&(o.target=se(o.stance,o.yaw,.9).map((i,C)=>C===1?4.1:i)),d&&(o.launches=a[o.i].map(i=>i.launch)),(d||V)&&(o.aims=a[o.i].map(i=>{let C=m[i.target];return I(C,i.contact,o),q(C).toArray()})),y||u){u&&(o.angel.impactY=0),j(P(o),o);let i=l.point("weapon_base").lerp(l.point("weapon_tip"),.85);h.fromArray(o.target).sub(i),o.stance=o.stance.map((C,_)=>C+h.getComponent(_)),u&&(o.angel.impactY=o.stance[1],o.stance[1]=0,dt(o))}j(o.release,o),o.source=l.point(g||d?"weapon_tip":"staff_orb");for(let i of a[o.i]){let C=m[i.target];if(I(C,i.contact,o),i.end=q(C),i.barrier?.breaks&&(i.barrier.normal=C.front.clone()),i.origin=o.source.clone(),(d||V)&&i.index>0&&(j(i.launch,o),i.origin=l.point(d?"weapon_tip":"staff_orb")),n.type==="volley"){let _=Math.min(8,n.shots),$=Math.min(_,n.shots-Math.floor(i.index/_)*_),D=i.index%_-($-1)*.5,B=3.12+Math.floor(i.index/_)*.77+.34*Math.cos(D*.88)+.34*i.curve;i.origin.fromArray(se(o.stance,o.yaw,-.45-.18*Math.abs(D),D*.83+i.roll)),i.origin.y=B,n.variant==="rain"?(i.origin.copy(i.end).addScaledVector(Ue(o.stance).sub(i.end).setY(0).normalize(),1.1+Math.abs(i.curve)),i.origin.y=5.1+1.23*Math.abs(i.roll)+i.index%3*.38,i.origin.z+=.34*D):n.variant==="fan"&&(i.origin.fromArray(se(o.stance,o.yaw,-.67+D*D*.085,D*1.12)),i.origin.y=2.06+Math.abs(D)*.41+.34*Math.floor(i.index/_))}i.secondary&&i.origin.copy(a[o.i][0].end),M&&(i.origin.copy(i.end),i.origin.y=Math.max(i.end.y+3.4,n.variant==="pillar"?8.1:7.55),n.variant!=="pillar"&&(i.origin.x+=i.roll,i.origin.z+=i.curve)),n.variant==="chain"&&i.index&&i.origin.copy(a[o.i][i.index-1].end),b&&(i.landing=i.groupWard?i.end.clone():Ue(i.center),i.origin.copy(i.landing),n.variant==="comet"&&(i.origin.x-=19),i.origin.y+=54,i.origin.z+=o.lane*(n.variant==="comet"?10:2)),y&&i.origin.copy(i.end),i.heading=i.end.clone().sub(i.origin),i.heading.lengthSq()<1e-8&&i.heading.set(Math.sin(o.yaw),0,Math.cos(o.yaw)),i.heading.normalize(),i.side=new W().crossVectors(i.heading,qt).normalize()}}function G(o,c){return j(c,o),{base:l.point("weapon_base"),tip:l.point("weapon_tip")}}if(s)for(let o of e.beats){let c=P(o),i=c-o.ready;o.cutStart=c-i*.31,o.cutEnd=c+.115,o.path=Array.from({length:37},(D,B)=>G(o,o.cutStart+(o.cutEnd-o.cutStart)*B/36));let C=o.path[14].tip,_=o.path[20].tip.clone().sub(C),$=a[o.i][0].side;o.tilt=Math.atan2(_.y,_.dot($))}function x(o,c){for(let i of m)I(i,o,c);return j(o,c)}let w=e.beats.map((o,c)=>{if(!c)return null;x(o.start,e.beats[c-1]);let i=[l,...m].map(C=>C.rig.captureRecovery());x(o.start,o);for(let C of i)C.bind();return i});function F(o){let c=Ne(e,o),i=x(o,c);if(c.i&&o<c.ready&&i.visibility>.02){let C=1-T(i.u);for(let _ of w[c.i])_.apply(C);for(let _ of m)h.subVectors(_.rig.group.position,_.center),h.y+=1.13,_.center.add(h),_.ward.add(h)}return{b:c,...i}}function A(){l.rig.dispose();for(let{rig:o}of m)o.dispose()}return{hero:l,opponents:m,update:F,poseHero:j,dispose:A,destination:q,sweepAim:k}}var Ie=new W(0,1,0),jt=2*Math.PI,Gt=Array.from({length:44},(e,t)=>[Math.cos(t*2.39996)*.9,Math.sin(t*2.39996)*.83]),eo=Array.from({length:9},(e,t)=>new W(Math.sin(t*2.4),Math.cos(t*2.4),.35*Math.cos(t*4.6)));function to(e,t){let r=N(e.seed,t+391);return Array.from({length:e.compact?24:72},(a,n)=>{let s=r(),y=(.16+.42*s)*r();return e.motion==="dash"&&r(),{x:s,delay:y,offset:Math.cos(n*2.39996)*.25}})}function aa({c:e,player:t,colors:r,wardColor:a,eventsByBeat:n,portals:s,seedCloud:y,charge:d,ground:V,emit:M,light:b}){let f=Pe(e.type),u=Ce(e.type),g=e.type==="slash",l=e.motion==="teleport",v=e.motion==="blink",p=e.motion==="dash",S=l||v||e.type==="special"?null:n.map((x,w)=>to(e,w)),m=u||e.type==="special"?null:n.map((x,w)=>Float64Array.from({length:e.compact?24:68},N(e.seed,w+722))),h=new W,k=new W,z=new W,I=new W,q=new W;function P(x,w,F){let A=w.u,o=Math.sin(Math.PI*A);q.set(Math.sin(x.yaw),0,Math.cos(x.yaw));for(let c=0;c<s.length;c++){let i=s[c];h.fromArray(c?x.stance:x.from),h.y=1,i(h,q,1.34*o,l?o:0,F*(c?3:-3),.65)}if(!(A>=1||l||v)){z.fromArray(x.stance).sub(k.fromArray(x.from)),k.fromArray(x.stance);for(let{x:c,delay:i,offset:C}of S[x.i])p?h.fromArray(x.from).lerp(k,ft(Z(A-c*.23))).addScaledVector(Ie,.17+c*1.25):(h.fromArray(x.from).lerp(k,Z(A-i)),h.y+=.06,h.z+=C),M(h,z,.006+.009*c,p?.16+.37*c:.046,r[4],o*(p?1.17:.51))}}function j(x,w,F,A,o){let{wind:c}=F,i=F.u>=1,C=g?n[w.i][0].contact:w.release,_=i?ht(c)*(1-T((x-C)/.19)):0,$=(f?.42:u?.25:.74)*w.power;q.subVectors(A,o).normalize(),I.copy(A);let D=x+(t?.sustain??0),B=$*(.53+.67*c)*(1+.045*Math.sin(D*13));if(f&&I.lerp(o,.56*(1-c)),y(I,q,B,B,f?B*1.52:B,D,_*.91,0,c,e.seed+w.i),d(I,q,$*(.32+.71*c),_*(f?.55:1),D*1.62),h.fromArray(w.stance),h.y=.025,V(h,Ie,$*(1.3+c),u?0:_*.48,x),!_)return;if(e.power==="ultimate")for(let O=0;O<68;O++){let Y=O*jt/68+D*3.4,X=(1.34+.42*Math.cos(4*Y))*(1-.56*c);h.copy(I),h.x+=Math.cos(Y)*X,h.y+=Math.sin(Y*2+D)*$*.77,h.z+=Math.sin(Y)*X,z.set(-Math.sin(Y),Math.cos(2*Y+D)*.5,Math.cos(Y)),M(h,z,.013,.147,r[2],_*1.72)}if(u){let O=e.type==="crossbow";k.set(-q.z,0,q.x);for(let Y=0;Y<28;Y++){let X=Y*jt/28+D*3;z.copy(k).multiplyScalar(Math.cos(X)).addScaledVector(Ie,Math.sin(X)),h.copy(A).addScaledVector(z,$*(O?.82:1.04)).addScaledVector(q,-(1-c)*.42),M(h,O?q:z,.008,O?.14:.042,r[2],_)}return}let E=m[w.i];for(let O=0;O<E.length;O++){let Y=O*2.39996+c*3.1,X=E[O],R=(D*.93+X)%1,U=$*(.08+(1-R)**1.37);z.set(Math.sin(Y),Math.cos(Y)*1.14,Math.sin(7*Y)*.69),h.copy(I).addScaledVector(z,U),Ee(h,x,e.seed,.18*(1-R)),M(h,z,.008+.01*X,.024+U*.09,r[O%2?2:3],_*(1.2+R))}b(I,_*2.35,e.colors[1])}function G(x,w,F,A){let o=x-w.contact;if(w.defense==="evade"||o<0||o>w.hold+.69)return;let c=w.defense==="guard"||w.defense==="ward",i=c&&g,C=i?0:e.compact?c?9:15:c?26:44,_=N(w.seed,23),$=Z(o/.62),D=w.radius*(c?.68:e.force/100),B=1-T(Math.max(0,o-w.hold)/.52),E=w.defense==="ward"?a:r,O=D*(.22+1.09*(1-(1-$)**3));F&&(F(w.end,w.heading,O,B*.85,x),I.copy(w.end),I.y=.027,A(I,Ie,O*(e.impact==="push"?1.65:1),c?0:B*.49,x));for(let R=0;R<C;R++){let U=_(),K=1.5+3.1*U,Q=o-_()*.042,L=_();Q<0||Q>.26+.38*U||(z.copy(w.heading).multiplyScalar((c?-1:1)*(.18+L*.63)),z.addScaledVector(w.side,Gt[R][0]),z.y+=Gt[R][1]+(e.impact==="launch"&&!c?.98:.31),h.copy(w.end).addScaledVector(z,D*K*Q*(1-.64*Q)),h.y=Math.max(.035,h.y-4.9*Q*Q),Ee(h,x,w.seed,.13*Z(Q*5)),z.y-=Q*1.7,M(h,z,(.011+U*.016)*D,(.043+U*.15)*(1-$)*D,E[R%3===0?4:3],2*B))}let Y=i?e.compact?0:3:e.compact?4:9,X=4*(1-T(o/.19));for(let R=0;R<Y;R++)M(w.end,eo[R],.028*D,.74*D,E[5],X);b(w.end,2.95*B*D,e.colors[5]??e.colors[1],5)}return{motion:P,gather:j,contact:G}}var Ke=2*Math.PI,J=43;function Dt(e,t,r,a){let n=new xe(r,a);return n.name=t,n.frustumCulled=!1,e.add(n),n}function oo(e,t,r,a){let n=[],s=r()*Ke,y=[0,.21,.43,.61,.754,.97,1.09,1.29],d=new Float64Array(3*J*y.length),V=[-.39,-.36,-.31,-.178,.033,.125,.043,-.092],M=[0,.045,.086,.173,.051,.172,.07,.07],b=Array.from({length:J},(u,g)=>{let l=s+Ke*g/J;return 1+.067*Math.sin(5*l)+.035*Math.cos(8*l)+(r()-.5)*.117});for(let u=0;u<y.length;u++)for(let g=0;g<J;g++){let l=s+Ke*(g+(r()-.5)*.49)/J,v=y[u]*b[g],p=V[u]+(r()-.5)*M[u],S=v*Math.cos(l),m=v*Math.sin(l),h=(u*J+g)*3;if(d[h]=S,d[h+1]=p>0&&Number.isFinite(a)?p*(1-$e(S,m,a)):p,d[h+2]=m,u){let k=(u-1)*J+g,z=(u-1)*J+(g+1)%J,I=k+J,q=z+J;u>1&&n.push(k,z,I),n.push(I,z,q)}}let f=new ce;return f.setAttribute("position",new ie(d,3)),f.setIndex(n),Dt(e,"Fractured basin",f,he({uniforms:t,fragmentChunks:["hash21_a","noise2d"],vertex:`
      varying vec3 local;
      void main(){
        local=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragment:`
      varying vec3 local;
      uniform float heat;
      uniform vec3 tint,hot;
      void main(){
        vec3 n=normalize(cross(dFdx(local),dFdy(local)));
        float light=max(0.,dot(n,normalize(vec3(-.44,.86,.27))));
        float stone=noise(local.xz*17.)*.35+noise(local.xz*49.)*.24;
        float rim=smoothstep(-.36,.1,local.y);
        float pit=1.-smoothstep(.0,.85,length(local.xz));
        vec3 col=mix(vec3(.001,.002,.003),vec3(.108,.118,.138),rim*rim);
        col*=.14+light*.76+stone*.71;
        col+=heat*tint*(.15*rim+.25*stone+.34*pit);
        col+=hot*heat*heat*.17*pit;
        gl_FragColor=vec4(col,1.);
      }
    `})),d}function ao(e,t,r,a){let n=[],s=[],y=[];function d(p,S){for(let m=0;m<p.length;m++){let h=p[m],k=p[Math.max(0,m-1)],z=p[Math.min(p.length-1,m+1)],q=S*(.25+.75*(1-m/(p.length-1))**.61)*(.77+.48*a())/Math.max(.001,Math.hypot(z.x-k.x,z.z-k.z)),P=(z.z-k.z)*q,j=(k.x-z.x)*q,G=Math.hypot(h.x,h.z),x=h.y+.017,w=n.length/3;n.push(h.x-P,x,h.z-j,h.x+P,x,h.z+j),s.push(-1,G,1,G),m&&y.push(w-2,w-1,w,w,w-1,w+1)}}let V=p=>Array.from({length:p},()=>new W),M=V(9),b=V(5),f=r.length/(3*J)-1,u=Array.from({length:3},(p,S)=>V(f-S));function g(p,S,m,h,k){p[0].copy(S);let z=p.length-1;for(let I=0;I<z;I++){let q=p[I],P=m+(a()-.5)*1.3,j=h*(.6+.7*a())/z;p[I+1].set(q.x+Math.cos(P)*j,0,q.z+Math.sin(P)*j)}d(p,k)}for(let p=0;p<13;p++){let S=Math.floor((p+a()*.72)*J/13),m=p%3,h=u[m];for(let q=m;q<f;q++){let P=(S+(a()<.35?1:0))%J;h[q-m].fromArray(r,3*(q*J+P))}d(h,.033+.028*a());let k=h.at(-1),z=Math.atan2(k.z,k.x),I=.034+.036*a();g(M,k,z,.74+1.04*a(),I);for(let q=2;q<=4;q+=2)g(b,M[q],z+(a()-.5)*2.1,.28+.36*a(),I*.51)}let l=new ce;l.setAttribute("position",new ie(n,3)),l.setAttribute("uv",new ie(s,2)),l.setIndex(y);let v=Dt(e,"Radiating fractures",l,he({uniforms:t,side:ge,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertex:`
      varying vec2 coord;
      void main(){
        coord=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragment:`
      uniform vec3 tint,edge,hot;
      uniform float heat,reach,wave;
      varying vec2 coord;
      void main(){
        float x=abs(coord.x),r=coord.y;
        float alpha=(1.-smoothstep(.68,1.,x))*(1.-smoothstep(reach-.2,reach,r));
        if(alpha<.012)discard;
        float beam=exp(-abs(wave-r)*4.1);
        float strength=(.147+heat*.91+.56*beam)*(1.-smoothstep(1.13,2.59,r));
        float seam=1.-smoothstep(.08,.38+min(.51,fwidth(coord.x)),x);
        vec3 col=vec3(.001,.002,.003)+strength*(tint*.31+edge*seam+hot*exp(-x*5.)*heat*1.85);
        gl_FragColor=vec4(col,alpha);
      }
    `}));v.renderOrder=2}function la(e,t,r){let a=new me;a.name="Crater "+t.id,a.position.set(t.x,qe,t.z),e.add(a);let n={tint:{value:r[1]},edge:{value:r[2]},hot:{value:r[3]},heat:{value:0},reach:{value:0},wave:{value:0}},s=N(t.seed,38),y=oo(a,n,s,t.shore);ao(a,n,y,s);let d=[];for(let M=0;M<J;M++){let b=3*(5*J+M),f=y[b],u=y[b+1],g=y[b+2],l=.065+.152*s()**1.5,v=.11+s()*1.28,p=.05+.62*s()**2;if(M%3===0)continue;let S=Number.isFinite(t.shore)?1-$e(f,g,t.shore):1;d.push({x:f,y:u,z:g,angle:-Math.atan2(g,f),size:l,tip:v,heat:p,bank:S})}let V=new W(t.x,t.z,0);return{...t,root:a,lip:d,cut:V,uniforms:n}}var ro=Array.from({length:65},(e,t)=>.9+.12*Math.sin(t*8.46));function no(e,t){let a=m=>new ve(new Float32Array(6144*m),m).setUsage(Oe),n=a(3),s=a(3),y=a(4),d=new ve(new Uint16Array(3072*6),1).setUsage(Oe),V=new ce().setIndex(d).setAttribute("position",n).setAttribute("flow",s).setAttribute("profile",y),M=he({uniforms:{body:{value:t[1]},edge:{value:t[2]},core:{value:t[3]}},transparent:!0,blending:ye,depthWrite:!1,side:ge,forceSinglePass:!0,vertex:`
      attribute vec3 flow;
      attribute vec4 profile;
      varying vec3 bolt;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        vec3 axis=mat3(modelViewMatrix)*flow;
        vec2 tangent=axis.xy-eye.xy*axis.z/min(-.0001,eye.z);
        vec2 lateral=normalize(vec2(-tangent.y,tangent.x)+vec2(.00001));
        eye.xy+=lateral*profile.x*profile.y;
        gl_Position=projectionMatrix*eye;
        bolt=vec3(profile.x,profile.zw);
      }`,fragment:`
      varying vec3 bolt;
      uniform vec3 body,edge,core;
      void main(){
        float x=abs(bolt.x);
        float aa=clamp(.51*fwidth(bolt.x),.008,.49);
        float hot=1.-smoothstep(.028,.081+aa,x);
        float skin=exp(-x*10.4);
        float halo=exp(-x*3.65)*(1.-smoothstep(.56,1.,x));
        float surge=bolt.z;
        vec3 rgb=body*(.86+.25*surge)+edge*skin*1.35+core*hot*(1.9+surge);
        float light=hot+skin*.63+halo*(.48+.38*surge);
        gl_FragColor=vec4(rgb,clamp(light*bolt.y,0.,1.));
      }`}),b=new xe(V,M);b.name="Forked lightning",b.frustumCulled=!1,b.visible=!1,b.renderOrder=7,e.add(b);let f=0,u=0,g=0,l=!1,v=new W,p=new W;function S(m,h,k,z,I=0,q=-1){let P=m.length-1,j=P*Z(h),G=Math.ceil(j);if(!(!G||z<.006||f+2*(G+1)>3072*2)){p.lerpVectors(m[G-1],m[G],j-G+1);for(let x=0;x<=G;x++){let w=x===G?p:m[x];v.subVectors(x>=G-1?p:m[x+1],m[Math.max(0,x-1)]);let F=Math.min(x,j)/P,A=Math.exp(-Math.abs(F-q)*11),o=k*(1-I*F)*(ro[x]+.41*A),c=z*(1-I*F*F)*(.93+.56*A);if(n.setXYZ(f,w.x,w.y,w.z),n.setXYZ(f+1,w.x,w.y,w.z),s.setXYZ(f,v.x,v.y,v.z),s.setXYZ(f+1,v.x,v.y,v.z),y.setXYZW(f,-1,o,c,A),y.setXYZW(f+1,1,o,c,A),f+=2,!x)continue;let i=f-4,C=d.array;C[u+1]!==i+2&&(l=!0,C[u]=i,C[u+1]=i+2,C[u+2]=i+1,C[u+3]=i+1,C[u+4]=i+2,C[u+5]=i+3),u+=6}}}return{draw:S,reset(){f=u=0},flush(){b.visible=u>0,V.setDrawRange(0,u),Ve(n,f),Ve(s,f),Ve(y,f),(l||u>g)&&Ve(d,u),g=u,l=!1}}}var je=e=>Array.from({length:e+1},()=>new W),io=new W(0,1,0),so=new W(1,0,0),ha=2*Math.PI;function ua(e,t,r,a=!1){let n=no(e,t),s=je(64),y=je(32),d=je(16),V=je(8),M=new W,b=new W,f=new W,u=new W,g=new W,l=new W,v=0,p=0;function S(k,z,I,q,P,j){let G=k.length-1;k[0].copy(z),k[G].copy(I);let x=N(P,j),w=N(P,j+1e3+v),F=N(P,j+1001+v),A=.18;for(let o=G/2;o>=1;o/=2){for(let c=o;c<G;c+=2*o){let i=x()-.5,C=x()-.5,_=(w()*(1-p)+F()*p-.5)*A+i*(1-A*.53),$=(w()*(1-p)+F()*p-.5)*A+C*(1-A*.53);k[c].lerpVectors(k[c-o],k[c+o],.5).addScaledVector(b,_*q).addScaledVector(f,$*q)}A=Math.min(1,A+.23),q*=.655}}function m(k,z,I,q,P,j){if(I<.015)return;let G=N(q,730);for(let x=0;x<(a?3:j);x++){let w=x*2.39996+P*3;g.set(Math.cos(w),G()*2-1,Math.sin(w)).normalize(),u.copy(k).addScaledVector(g,z*(.5+.62*G())),u.y=Math.max(.035,u.y),S(V,k,u,z*.53,q,800+x),n.draw(V,1,.13*z+.043,I*(.78+.22*Math.sin(P*44+x)),.87),r(u,g,.013,.064,t[2],I*.87)}}function h(k,z,I,q){let P=z-k.contact,j=k.hold??.23,G=k.defense==="evade",x=k.variant==="thunder"||k.variant==="cloud",w=q&&!x?I:k.origin,F=Te(k,z);if(z<k.launch||P>j+.105)return;let A=w.distanceTo(k.end);if(A<1e-4)return;M.subVectors(k.end,w).normalize(),b.crossVectors(M,Math.abs(M.y)>.94?so:io).normalize(),f.crossVectors(b,M).normalize();let o=k.radius??1,c=k.seed,i=Math.min(1.34,A*.16)*(x?1.26:1),C=(.84+.16*Math.cos(z*86+c))*(1-T((P-j*.5)/(j*.5+.105))),_=(x?.54:.38)*Math.sqrt(o),$=P<0?F:1-P*8;if(S(s,w,k.end,i,c,1),n.draw(s,F,_,C,0,$),!a)for(let E=0;E<=32;E++){let O=Math.sin(Math.PI*E/32)*i*.15,Y=E*.51+z*14;y[E].copy(s[2*E]).addScaledVector(f,O*Math.sin(Y)).addScaledVector(b,O*Math.cos(Y))}a||n.draw(y,F,_*.28,C*.66,0,$);let D=N(c,402),B=Math.min(a?2:10,Math.ceil(A*1.35));for(let E=0;E<B;E++){let O=Math.floor(4+52*(E+.58*D())/B),Y=Z((F-O/64)*6);if(!Y)break;let X=E*2.39996+D()*1.34,R=i*(.43+.94*D());g.copy(M).multiplyScalar(.48+D()*.49).addScaledVector(b,Math.cos(X)).addScaledVector(f,Math.sin(X)),u.copy(s[O]).addScaledVector(g,R),u.y=Math.max(.04,u.y),S(d,s[O],u,.47*R,c,31+E),n.draw(d,Y,_*.41,C*(.65+.25*D()),.83),E%2===0&&Y>.5&&(u.copy(d[8]).addScaledVector(g,R*.24).addScaledVector(f,-R*.42),S(V,d[8],u,.21*R,c,61+E),n.draw(V,Y*2-1,_*.14,C*.58,.9));let U=Math.floor(16*Y);l.copy(d[U]).addScaledVector(g,z*7%1*.095),r(l,g,.011,.078,t[4],C*.89)}if(!G&&F>.74){let E=(.19+.83*T((P+.015)/.14))*o;m(k.end,E,C*T((F-.74)/.26),c+109,z,8)}}return function(z,I,q,P){if(n.reset(),v=Math.floor(z*22),p=T((z*22-v-.53)/.47),P.length&&z>=I.ready){let j=Z((z-I.ready)/Math.max(.001,I.release-I.ready)),G=T(j)*(1-T((z-I.release)/.18));b.set(1,0,0),f.set(0,1,0),m(q,(.22+.78*j)*(I.power??1),G,P[0].seed+718,z,9);for(let x=0;x<P.length;x++)h(P[x],z,q,x===0)}n.flush()}}var Bt={quick:{reach:2.35,height:2.05,duration:.78,budget:.32,light:.68},normal:{reach:3.37,height:3.58,duration:.96,budget:.51,light:.83},heavy:{reach:4.96,height:5.72,duration:1.15,budget:.74,light:1.03},ultimate:{reach:6.74,height:8.38,duration:1.32,budget:1,light:1.22}},Ot=`
  uniform float phase,warning,front,gain;
  uniform vec3 amber,gold,hot;
  varying vec2 surface;
  void main(){
    float r=length(surface);
    vec2 dir=surface/max(.01,r);
    float a=atan(dir.y,dir.x);
    float ray=pow(max(0.,cos(12.*a)),19.);
    float filigree=cos(6.*a+warning*.7);
    float grain=sin(23.*a+9.*phase)*.5+sin(43.*a-18.*phase)*.3+sin(79.*a+23.*phase)*.2;
    float width=max(.004,fwidth(r)*1.32);
    float ring=exp(-abs(r-.966-.012*grain)/(width+.009));
    float echo=exp(-abs(r-.877-.014*filigree)/(width+.005));
    float petal=exp(-abs(r-.76-.061*filigree)/(width+.005));
    float plume=smoothstep(.55,.88,r)*(1.-smoothstep(.88,.96,r));
    float spokes=ray*plume*(.8+.32*grain);
    float crest=plume*(.36+.32*grain)*front;
    float light=ring+.49*echo+(.17+.62*warning)*petal+spokes+.57*crest;
    vec3 col=mix(amber,gold,clamp(light,0.,1.))+hot*1.12*ring;
    gl_FragColor=vec4(col,min(1.,light)*gain);
  }`,co=`
  uniform vec3 amber,gold,hot;
  uniform float phase,pillar;
  varying vec2 surface;
  void main(){
    float a=surface.x*6.2831853;
    float y=surface.y;
    float stroke=pow(max(0.,cos(a*13.+y*1.8-4.*phase)),19.);
    float fold=.52+.22*sin(8.*a+y*6.)+.21*cos(19.*a+phase*14.);
    float cut=1.-smoothstep(.21+.26*fold,.70+.28*fold,y);
    float fall=exp(-y*4.5);
    float lobe=(.29*fold+.68*stroke+1.23*fall)*cut;
    vec3 col=mix(amber,hot,min(1.,.13+fall+stroke*.37));
    gl_FragColor=vec4(col*(1.+1.3*fall),clamp(lobe*pillar,0.,1.));
  }`,lo=`
  uniform float flash;
  uniform vec3 amber,hot;
  varying vec2 surface;
  void main(){
    vec2 q=abs(surface);
    float r=length(q);
    float center=exp(-r*r*35.);
    float beam=exp(-q.y*115.)*exp(-q.x*3.1)+exp(-q.x*97.)*exp(-q.y*4.7);
    float diffraction=exp(-abs(q.x-q.y)*74.)*exp(-r*6.);
    float core=2.2*center+.73*beam+.62*diffraction;
    vec3 col=mix(amber,hot,min(1.,1.36*core));
    gl_FragColor=vec4(col*(1.+core),min(1.,flash*(core+.46*exp(-r*4.9))));
  }`;function Ge(e,t,r,a,{fragment:n,coordinate:s,view:y=!1}){let d=he({uniforms:t,fragment:n,transparent:!0,side:ge,blending:ye,depthWrite:!1,forceSinglePass:!0,vertex:`varying vec2 surface;
      void main(){
        surface=${s};
        ${y?`
        vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);
        mv.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
        gl_Position=projectionMatrix*mv;`:"gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);"}
      }`}),V=new xe(a,d);return V.name=r,V.renderOrder=y?8:6,e.add(V),V}function fo(e,t,r){let a=Ge(e,t,"Gilded pressure front",new Ye(.54,1.07,r?64:112),{fragment:Ot,coordinate:"position.xy"});a.rotation.x=-Math.PI*.5;let n={value:0},s=Ge(e,{...t,gain:n},"Ascending coronet",new Ye(.54,1.07,r?40:76),{fragment:Ot,coordinate:"position.xy"}),y=Ge(e,t,"Solar column",new it(.28,.92,1,r?20:36,1,!0).translate(0,.5,0),{fragment:co,coordinate:"uv"});y.material.side=ot;let d=Ge(e,t,"White contact",new Fe(2,2),{fragment:lo,coordinate:"position.xy",view:!0});return function(M,b,f,u,g,l){let v=M<0,p=v?T(1+M/.42):0,S=Math.max(0,M),m=1-(1-Math.min(1,S/.68))**3;t.front.value=m,t.warning.value=p,t.gain.value=u*(v?.69*p:1-T((S-.18)/.5)),a.visible=t.gain.value>.003,a.scale.setScalar(b*(v?.26-.1*p:.12+.88*m)),a.position.y=.045+.072*m;let h=T((S-.035)/.43);n.value=u*(v?.34*p:.49*T(S/.042)*(1-T((S-.045)/.12))),s.visible=n.value>.003,s.scale.setScalar(b*(v?.087+.03*p:.12+.29*h)),s.position.y=v?.3+p*.21:g+.43*f*h,s.rotation.set(-1.32+.17*h,0,.17+S*.62),t.pillar.value=l||v?0:u*(.15+.93*Math.exp(-S*13))*(1-T((S-.13)/.31)),y.visible=t.pillar.value>.003;let k=b*(.038+.037*T(S/.063))*(1-T((S-.115)/.34));y.scale.set(k,f*Math.max(.003,T(S/.38))*(1-.18*T(S/.47)),k),t.flash.value=v?0:u*Math.exp(-17*S)*(1-T((S-.055)/.17)),d.visible=t.flash.value>.003,d.position.y=g;let z=b*(.36+.09*T(S/.09));d.scale.set(z,z*.79,1)}}function po(e,t,r){let a=r?75:183,n=gt(e,a),s=N(3621,14),y=new W,d=new W,V=Array.from({length:a},(M,b)=>{let f=2.39996*(b%7===0?b/7:b)+s()*.24;return{x:Math.cos(f),z:Math.sin(f),delay:s()*.097,r:s(),h:s(),size:s()}});return(M,b,f,u,g,l,v)=>{n.clear();let p=Math.floor(g*a);for(let S=0;S<p;S++){let m=V[S],h=S%7===0&&!v,z=(M-(h?.022+.075*m.r+.52*m.delay:m.delay))/(h?.46:.39+.38*m.h);if(z<=0||z>=1)continue;let I=4*z*(1-z),q=T(z/.15)*(1-T((z-.43)/.57)),P=b*(h?.13+.28*m.r:.09+(.29+.78*m.r)*(1-(1-z)**2)),j=h?f*(.11+.28*m.h)*I:l*(1-z)+f*(.046+.19*m.h)*I;y.set(m.x*P,j,m.z*P),d.set(m.x*(h?.18:1),h?1:(.26+m.h)*(1-2*z),m.z*(h?.18:1));let G=h?f*(.044+.124*m.size)*q:(.037+.036*m.r)*b*(1-z)**2+.013,x=(h?.032:.011)*(.6+m.size)*q,w=h?t.amber.value:S%3===0?t.hot.value:t.gold.value;n.emit(y,d,x,G,w,u*(h?1.64:2.1)*q)}n.flush()}}function Yt(e,t,r=!1){let a=new me,n=new me;a.name="Angelic Strike impact",n.name="Ground breakup",a.visible=!1,e.add(a),a.add(n);let s={phase:{value:0},front:{value:0},warning:{value:0},reach:{value:0},gain:{value:0},pillar:{value:0},flash:{value:0},amber:{value:new pe},gold:{value:new pe},hot:{value:new pe}},y=fo(a,s,r),d=vt(n,s,r),V=po(a,s,r),M=!1;function b(g,l,v,p=!1,S=!1){let m=Bt[v]??Bt.normal,h=p||S,k=g/m.duration;if(a.visible=!!l&&k>-.42&&k<(h?.55:1),!a.visible){if(M)return;M=!0,a.position.set(0,0,0),s.phase.value=s.reach.value=0,s.amber.value.set(0),s.gold.value.set(0),s.hot.value.set(0),n.visible=!1,y(0,0,0,0,0,!0),d(0,0,m.duration,0),V(0,0,0,0,0,0,!0);return}M=!1,a.position.set(l.x,qe+.033,l.z);let z=m.reach*(S?.22:p?.46:1),I=m.light*(S?.17:p?.45:1)*(h?1-T((k-.38)/.17):1),q=Math.max(.24,l.y-a.position.y),P=h?Math.min(1.7,m.height*.41):m.height,j=m.budget*(S?.13:p?.33:1);s.amber.value.setHex(16751143).lerp(t[1],.46),s.gold.value.setHex(16767603).lerp(t[2],.42),s.hot.value.setHex(16776166).lerp(t[3],.22),s.phase.value=k,s.reach.value=z,y(k,z,P,I,q,h),n.visible=!h&&k>0,d(n.visible?k:0,z,m.duration,j),V(k,z,P,I,j,q,h)}let f=!1;function u(){f||(f=!0,pt(a))}return{update:b,dispose:u}}var mo=new W(0,1,0),De=Math.PI,ne=(e,t,r)=>T((e-t)/Math.max(1e-5,r-t)),ho={quick:.62,normal:.81,heavy:1,ultimate:1.28};function Ca({group:e,colors:t,c:r,plan:a,cast:n,emit:s,light:y}){let d={wings:!0,wingSpan:1,wingMotion:r.wingMotion,wingPitch:r.wingPitch,impactFx:!0,hostVisible:!0,halos:!0},V=wt(e,t,r.compact,d),M=Yt(e,t,r.compact),b=xt(e,t,r.compact),f=Qe(e,t,1,"takeoff-seal"),u=Qe(e,t,0,"head-halo"),g=ho[r.power],l=new W,v=new W,p=new W,S=a.beats.map(P=>{let j=N(r.seed,P.i+722);return Array.from({length:r.compact?36:96},(G,x)=>({radius:.5+j()*1.23,angle:x*2.39996+j()*.23,delay:.58*j(),life:1.1+j()*.78}))}),m={};function h(P,j,G,x){let w=j.angel,F=n.hero.backFrame(),A=P-G.contact,o=!!(G.groupWard||G.barrier||G.defense==="guard"||G.defense==="ward"),c=G.defense==="evade",i=V.update(P,j,F,r.power);for(let L of V.roots)L.visible&&=x&&d.wings;d.hostVisible||(n.hero.rig.group.visible=!1);let C=x&&d.impactFx?g*(o?.51:c?.16:1):0;if(M.update(C?A:-20,G.end,r.power,o,c),b(P,w,G.end,g,x&&d.impactFx&&d.halos&&!c&&!o),x&&d.impactFx&&d.halos&&!c&&!o&&A>0&&A<w.flight*1.6){let L=A/w.flight*9.8;for(let H=0;H<(r.compact?16:37);H++){let ae=H*.618034%1,ee=L-ae*5.2;if(ee<=0||ee>=10.8)continue;let de=H*2.4+ee*.38,te=(.17+.11*ee)*(.75+.31*Math.sin(H*9.7));l.set(G.end.x+te*Math.cos(de),ee,G.end.z+te*Math.sin(de)),v.set(-.38*te*Math.sin(de),1,.38*te*Math.cos(de)).normalize(),s(l,v,.016+.018*ae,.41+.64*ae,t[H%3===0?3:2],1.3*(1-ae)*g)}}let{open:_,rise:$,hang:D,dive:B,fold:E,fade:O}=i,Y=x?T(_*1.9)*O:0,X=Math.sin(Math.PI*$),R=Y*(1-E*.74),U=T(_)*(1-ne(P,w.lift,w.lift+.38));l.fromArray(w.takeoff),l.y=.042,f(l,mo,1.3*(.5+.66*_+$)*g,x?U*.68:0,P*.32),n.hero.point("head",l),p.set(0,.95,.32).applyQuaternion(F.quaternion).normalize(),l.addScaledVector(p,.42),u(l,p,.47*g,R*.67,P*.47),l.copy(F.center).addScaledVector(p,.96),y(l,.12*R+.26*X,r.colors[2],2.8),!c&&A>=0&&A<.75&&y(G.end,C*12*Math.exp(-A*8),r.colors[2],8);let K=S[j.i];for(let L=0;x&&L<K.length;L++){let{radius:H,angle:ae,delay:ee,life:de}=K[L],te=Z((P-j.ready-ee)/de);if(te<=0||te>=1)continue;let Je=ae+te*1.9,et=Math.cos(Je),tt=Math.sin(Je);l.set(w.takeoff[0]+H*et,.1+te*te*4.7,w.takeoff[2]+H*tt),v.set(-.32*tt,1,.32*et),s(l,v,.009,.038+te*.14,t[L%5===0?3:2],Math.sin(te*De)*g)}if(x&&P>j.release&&A<.24)for(let L=0;L<(r.compact?16:36);L++){let H=P-L*.0068;H<j.release||H>G.contact||(Xe(j,H,l),Xe(j,H+.005,v).sub(l).normalize(),l.y+=1.02,s(l,v,.042*(1-L/40),.28,t[2],1.3*(1-L/40)*g))}let Q=A<0?0:Math.exp(-A*13)*C;m={whiteout:Q*.23,bloomSpike:Q*.42,impact:Q*.54,rush:Q*.53+.16*E*B,blur:Q*.33,contact:G.end.toArray()}}let k=new W,z=new W,I=new W;function q(P,j,G){let x=Ne(a,P),w=x.angel,F=P-w.contact,A=ne(P,x.release,w.contact),o=ne(P,w.lift,w.hover),c=ne(P,x.start,x.ready+.17),i=ne(P,w.lift-.05,x.release+.03),C=ne(P,x.release-.035,w.contact+.04),_=ne(P,w.contact+.03,x.end),$=1/Math.max(.38,Math.min(j.height*1.24,G*j.width*.76,1));if(j.mode!=="cinema"){let H=k.fromArray(w.takeoff).lerp(I.fromArray(x.target),.48);return H.y=w.height*.45+1,{eye:[H.x-5*$,H.y+3*$,H.z+(w.height+9)*$],aim:H.toArray(),fov:48,roll:0}}let D=a.events[x.i],B=D?.defense,O=d.impactFx&&d.halos&&!D?.groupWard&&!D?.barrier&&B!=="guard"&&B!=="evade"&&B!=="ward"?ne(F,0,w.flight*1.05)*(1-ne(F,w.flight*1.52,w.flight*2.72)):0,Y=x.yaw+De-.085-i*.48-1.81*C-.18*_,X=Math.sin(De*o),R=ne(P,w.lift,w.hover)*(1-A),U=Math.max(0,d.wingSpan-1)*7*c,K=$*(7.2+c*(1.7+1.7*g)+U+R*2.15+X*1.1+3.4*Math.sin(De*C)-.23*A+3.3*_+O*(6.4-g));k.fromArray(Ze(x,P).p),k.y+=1.24+.42*c+.23*o-.44*X,I.fromArray(x.target);let Q=ne(P,x.release-.14,x.release+.14);k.lerp(I,.13*Q+.34*A),k.lerp(I.setY(5.04),O),k.y+=.32*_,z.copy(k).add(I.set(Math.sin(Y)*K,K*(.15-.22*i+.37*C+.075*_+.12*O),Math.cos(Y)*K));let L=F>=0?Math.exp(-F*5.2)*g:0;return z.y+=.19*L*Math.cos(F*70),z.z+=.14*L*Math.sin(F*87),{eye:z.toArray(),aim:k.toArray(),fov:44+4*c+4*X-6*L+1.8*_,roll:2*i-3*C+_+3*L*Math.sin(F*39)}}return{roots:V.roots,update:h,camera:q,post:()=>m,setOptions(P){Object.assign(d,P)},dispose(){M.dispose()}}}function uo(e){return`
  uniform float cells,span,width,clock,dt,layers;
  uniform sampler2D field,boundaries;
  vec2 sizeXZ(){return vec2(cells*width/span,cells);}
  vec2 worldAt(vec2 p){return (p/sizeXZ()-.5)*vec2(width,span);}
  vec2 atlas(vec2 p,float layer){
    vec2 size=sizeXZ();
    vec2 uv=clamp(p,vec2(.5),size-.5)/size;
    return vec2(uv.x,(uv.y+layer)/layers);
  }
  float layerId(){return floor(gl_FragCoord.y/cells);}
  vec2 cell(){return vec2(gl_FragCoord.x,mod(gl_FragCoord.y,cells));}
  vec4 readCell(vec2 p){return texture2D(field,atlas(p,layerId()));}
  ${e}
  const vec2 dx=vec2(1.,0.),dy=vec2(0.,1.);
`}var qa=uo("vec4 boundary(vec2 p){return texture2D(boundaries,atlas(p,layerId()));}"),Ia=`
  uniform float span,width,layers,strength;
  attribute vec4 endpoints,motion,shape,limits,crest;
  varying vec2 world;
  varying vec4 segment,wind,profile,altitude,front;
  void main(){
    vec2 a=endpoints.xy,b=endpoints.zw;
    segment=endpoints;wind=motion;profile=shape;altitude=limits;front=crest;
    float high=smoothstep(.08,2.55,limits.w);
    if(crest.x>0.){
      // Shear the front from the upper air down to the ground.
      float age=crest.w-.045*(1.-high);
      float progress=max(0.,age)/max(.001,crest.w);
      profile.x=.34+(shape.x-.34)*mix(.95,1.14,high)*progress;
      front.w=smoothstep(-.008,.029,age);
    }
    wind.xy*=mix(.9,1.16,high);
    // Standing bodies retain their footprint even with spell gusts off.
    if(crest.x>0.||shape.z>0.){
      wind*=strength;
      profile.yz*=strength;
      if(crest.x>0.)profile.x*=sqrt(strength);
    }
    float pad=crest.x<0.?profile.x-1.6*crest.x:max(.01,profile.x)*1.6+crest.x;
    world=mix(min(a,b)-pad,max(a,b)+pad,uv);
    float row=(world.y/span+.5+limits.z)/layers;
    gl_Position=vec4(2.*world.x/width,2.*row-1.,0.,1.);
  }
`,go=`    if(front.x==0.&&front.y>0.){
      // A shaft splits the air sideways along its whole swept path. Weight
      // the descending wave at the local flight height, including steep arcs.
      float u=clamp(dot(world-segment.xy,axis)/max(.00001,dot(axis,axis)),0.,1.);
      float y=mix(altitude.x,altitude.y,u);
      float weight=1.-smoothstep(0.,profile.w,abs(y-altitude.w-front.z));
      weight*=1.-smoothstep(front.w,front.w+.16,y);
      vec2 origin=segment.xy+axis*u;
      vec2 offset=(world-origin)/profile.x;
      float d=length(offset);
      if(weight<=0.||d>=1.5)discard;
      vec2 across=vec2(-axis.y,axis.x)/max(.001,length(axis));
      float side=clamp(dot(offset,across)*2.3,-1.,1.);
      float core=1.-smoothstep(.2,1.,d);
      float lip=1.-smoothstep(0.,.54,abs(d-.96));
      float spread=1.-smoothstep(.56,1.42,d);
      vec2 push=wind.xy*core+across*(wind.z*side+wind.w)*spread;
      weight*=passage(origin,world,altitude.w,y);
      gl_FragColor=vec4(push,profile.y*(core-.64*lip),profile.z*(.44*core+lip))*weight;
      return;
    }`,yo=`    if(front.x>0.){
      // A smooth pressure front gathers mist on its leading edge and
      // leaves a thinner channel immediately behind it.
      float facing=dot(n,wind.xy/max(.01,length(wind.xy)));
      vec2 q=n*1.42+front.z+vec2(.14,-.12)*altitude.w+world*.07;
      float roll=2.*fbm(q)-1.;
      float bend=2.*noise(world*1.21+roll*.65+front.z)-1.;
      float lobe=1.+front.y*facing*.23;
      float radius=profile.x*(lobe+.105*roll+.019*bend);
      float z=(length(v)-radius)/front.x;
      float lip=1.-smoothstep(.0,.95,abs(z));
      float back=1.-smoothstep(.0,.94,abs(z+.94));
      float variation=.69+.43*smoothstep(-.7,.6,bend+.54*roll);
      float gain=front.w*variation*(1.+.48*front.y*facing)*max(.16,1.-altitude.w*.32);
      vec2 gust=wind.xy+wind.z*n+side*(wind.w+1.14*bend+.94*roll);
      if(lip+back<=0.)discard;
      gain*=passage(segment.xy,world,altitude.w,altitude.x);
      gl_FragColor=vec4(gust*(lip-.24*back),profile.y*(back-1.23*lip),profile.z*lip)*gain;
      return;
    }`;function vo(e=""){return`
  uniform float cells;
  varying vec2 world;
  varying vec4 segment,wind,profile,altitude,front;
  void main(){
    if(floor(gl_FragCoord.y/cells)!=altitude.z||profile.x<.001)discard;
    vec2 axis=segment.zw-segment.xy;
${e}
${go}
    vec3 shaft=vec3(axis/profile.x,(altitude.y-altitude.x)/profile.w);
    vec3 point=vec3((world-segment.xy)/profile.x,(altitude.w-altitude.x)/profile.w);
    float t=clamp(dot(point,shaft)/max(.00001,dot(shaft,shaft)),0.,1.);
    vec2 v=world-mix(segment.xy,segment.zw,t);
    float h=(mix(altitude.x,altitude.y,t)-altitude.w)/profile.w;
    float dist=length(v)/profile.x;
    float folds=noise(world*.93+segment.xy*.14+altitude.w*.4)-.5;
    float sdf=length(vec2(dist,h))-1.+folds*.16;
    float core=1.-smoothstep(-.76,.25,sdf);
    float rim=1.-smoothstep(0.,.54,abs(sdf));
    vec2 n=v/max(.06,length(v));
    vec2 side=vec2(-n.y,n.x);
${yo}
    float eddy=clamp(dot(wind.xy,side),-2.7,2.7);
    vec2 push=wind.xy*core+(wind.z*n+wind.w*side)*(rim*.66+core*.48)-side*eddy*rim*.83;
    if(core+rim<=0.)discard;
    float gain=passage(mix(segment.xy,segment.zw,t),world,altitude.w,mix(altitude.x,altitude.y,t));
    gl_FragColor=vec4(push,profile.y*(core-.64*rim),profile.z*(.7*core+.69*rim))*gain;
  }
`}var ja=vo(),Ga=`
  void main(){
    vec2 p=worldAt(cell())+layerId()*3.05;
    float n=fbm(p*.67)+.45*noise(p*2.7);
    gl_FragColor=vec4(.15+.09*sin(p.y),.08*cos(p.x),.16+1.12*n,0.);
  }
`,Da=`
  uniform sampler2D forces;
  uniform float heightScale,expansion;
  void main(){
    float layer=layerId();
    vec2 p=cell(),world=worldAt(p);
    vec4 wall=boundary(p);
    if(wall.z<=0.){gl_FragColor=vec4(0.);return;}
    vec4 push=texture2D(forces,atlas(p,layer));
    vec2 wind=vec2(.21+.11*sin(world.y*.94+clock*.61+layer),.14*cos(world.x*.95-clock*.46));
    vec2 back=p-readCell(p).xy*dt*cells/span;
    vec4 old=readCell(boundary(back).z<=0.?p:back);
    // Source amplitudes are calibrated per 1/30 s. Convert them to the
    // selected tick length and keep decay exponential across quality modes.
    float stepScale=dt*30.;
    float inertia=mix(.927,.969,smoothstep(0.,layers-1.,layer));
    // Sample the previous tick, never the current force. Each lower
    // slice receives only a fraction of the disturbed air above it.
    vec4 above=texture2D(field,atlas(p,min(layer+1.,layers-1.)));
    float coupling=smoothstep(.03,.46,above.w)*(1.-exp(-dt*5.4/heightScale));
    old.xy=mix(old.xy,above.xy,coupling);
    old.z=mix(old.z,above.z,coupling*.48);
    old.w+=max(0.,above.w-old.w)*coupling*.47;
    vec2 v=mix(wind,old.xy,pow(inertia,stepScale))+push.xy*stepScale;
    // Reflect the inward component and preserve tangential slip. Sweep
    // displaced fog into a travelling rim while the dome is growing.
    float nearWall=1.-smoothstep(.0,.48,wall.z);
    v-=1.46*wall.xy*min(0.,dot(v,wall.xy))*nearWall;
    float sweep=wall.w>1.5?expansion*(1.-smoothstep(.0,.76,wall.z)):0.;
    v+=wall.xy*sweep*7.;
    v*=min(1.,8.5/max(.001,length(v)));
    float rest=.18+1.52*fbm((world-vec2(clock*.19,0.))*.63+layer*2.76);
    float mist=mix(rest,old.z,pow(.962,stepScale))-push.z*stepScale+sweep*1.35;
    // Keep an illuminated, denser lip around the evacuated channel.
    float flash=old.w*pow(.9,stepScale)+push.w*stepScale;
    gl_FragColor=vec4(v,clamp(mist,.015,2.5),min(flash,2.4));
  }
`,Ba=`
  void main(){
    if(boundary(cell()).z<=0.){gl_FragColor=vec4(0.,0.,0.,1.);return;}
    vec2 x=readCell(cell()+dx).xy-readCell(cell()-dx).xy;
    vec2 y=readCell(cell()+dy).xy-readCell(cell()-dy).xy;
    float d=.5*(x.x+y.y);
    gl_FragColor=vec4(-d*.25,d,.5*(x.y-y.x),0.);
  }
`,Et=`
  float face(vec4 neighbor,float center){return neighbor.w>.5?center:neighbor.x;}
`,Oa=Et+`
  void main(){
    vec2 p=cell();
    vec4 c=readCell(p);
    if(c.w<.5)c.x=.25*(face(readCell(p+dx),c.x)+face(readCell(p-dx),c.x)
                        +face(readCell(p+dy),c.x)+face(readCell(p-dy),c.x)-c.y);
    gl_FragColor=c;
  }
`;function xo(e){return Et+`
  uniform sampler2D unprojected;
  void main(){
    vec2 p=cell();
    vec4 l=readCell(p-dx),r=readCell(p+dx),u=readCell(p+dy),d=readCell(p-dy);
    vec4 c=readCell(p),air=texture2D(unprojected,atlas(p,layerId()));
    if(c.w>.5){gl_FragColor=vec4(0.);return;}
    vec2 g=vec2(abs(r.z)-abs(l.z),abs(u.z)-abs(d.z));
    vec2 curl=vec2(g.y,-g.x)*c.z/max(.001,length(g));
    air.xy+=${e}*dt*curl-.5*vec2(face(r,c.x)-face(l,c.x),face(u,c.x)-face(d,c.x));
    vec4 wall=boundary(p);
    air.xy-=wall.xy*min(0.,dot(air.xy,wall.xy))*(1.-smoothstep(.5,1.5,wall.z*cells/span));
    air.z=clamp(air.z-3.9*dt*c.y,.015,2.5);
    gl_FragColor=air;
  }
`}var Ya=xo("4.2"),Ea=`
  uniform sampler2D older,newer;
  uniform float phase,span,width,clock,resolution,columns,layers,cells;
  void main(){
    float layer=floor(gl_FragCoord.y/resolution);
    vec2 uv=vec2(gl_FragCoord.x/columns,mod(gl_FragCoord.y,resolution)/resolution);
    vec2 p=(uv-.5)*vec2(width,span);
    vec2 st=vec2(uv.x,(clamp(uv.y,.5/cells,1.-.5/cells)+layer)/layers);
    vec4 air=mix(texture2D(older,st),texture2D(newer,st),phase);
    vec2 q=p-vec2(clock*.21,clock*.033)-.091*air.xy+layer*vec2(.43,-.35);
    float folds=fbm(q*.92+vec2(.22*sin(p.y+clock),.33*cos(p.x-clock*.42)));
    float wisps=noise(q*vec2(2.44,4.7)+folds*3.);
    float activity=smoothstep(.48,4.7,length(air.xy)+air.w*1.4);
    float lift=.31*(folds-.5)+.115*(air.z-1.)+(.15+.28*(wisps-.5))*activity;
    float mass=smoothstep(.4,1.2,air.z+1.08*(folds-.5)+.36*(wisps-.5))*min(air.z,1.64);
    // Feather only outside the formation, including its outermost lanes.
    vec2 margin=.5*vec2(width,span)-abs(p);
    mass*=smoothstep(1.,8.,min(margin.x,margin.y));
    gl_FragColor=vec4(lift,activity,mass,air.w);
  }
`;export{be as a,bt as b,Mt as c,kt as d,Re as e,bo as f,Mo as g,Wo as h,Lt as i,Ut as j,Nt as k,qo as l,Ct as m,Ne as n,Jo as o,la as p,ua as q,Ca as r,aa as s,uo as t,qa as u,Ia as v,vo as w,ja as x,Ga as y,Da as z,Ba as A,Oa as B,xo as C,Ya as D,Ea as E};
