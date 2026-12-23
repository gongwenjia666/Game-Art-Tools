import{a as i,b as le,c as be}from"./chunk-C3P5HTQH.js";import{c as xe,d as ye}from"./chunk-MSGRNQMA.js";import{b as _e}from"./chunk-XORA44DK.js";import{B as Le,J as qe,a as Ie,n as Ce}from"./chunk-2IJQVXZP.js";import{C as Te,D as Pe,Ea as Fe,Ha as Ue,Ia as Se,O as Ae,da as je,f as ke,ga as Ve,h as ze,i as Me,sa as ne}from"./chunk-NWZ6C47M.js";import{a as we}from"./chunk-Z6D47EXR.js";import"./chunk-6UW75IXT.js";var{sin:C,cos:J,PI:Ye}=Math,B=2*Ye,H=(e,o,r)=>[J(e)*o,r,C(e)*o],F=[0,2.65,0];function oe(e){let o=[],r=[],m=be(e);function s(t,a,{from:n=0,to:y=0,off:x=1,width:k=1,mode:S=0,index:T=0,total:V=1}={}){o.push({a:t,b:a,from:n,to:y,off:x,w:k,m:S,i:T,n:V})}function f(t,a,n=0,y=1){r.push({p:t,size:a,on:n,off:y})}let c=[0,5.87,0],h=[0,.17,0];if((e===i.summit||e===i.skyStrike||e===i.barrage)&&m.forEach(({point:t,at:a},n)=>{let x=[t[0]+(e===i.skyStrike?.78:.48*C(n*9.34)),5.94,-.34],k=e===i.barrage?.175:e===i.summit?.225:.39;s(x,t,{from:a-(e===i.barrage?.115:e===i.summit?.123:.2),to:a,off:a+k,width:1.35}),f(x,e===i.barrage?.41:.66,Math.max(0,a-.25),a+k)}),e===i.vertical||e===i.horizontal||e===i.ionBeam||e===i.contactSpark){let t=e===i.contactSpark?.67:3.57,a=e===i.vertical?c:[-t,e===i.contactSpark?2.4:2.52,0],n=e===i.vertical?h:[t,a[1],0],y=e===i.ionBeam;if(f(a,y?.65:.27),f(n,.23),s(a,n,{from:y?.39:e===i.contactSpark?.16:0,to:y?.55:e===i.contactSpark?.32:0,off:e===i.contactSpark?.81:y?.86:1,width:y?1.54:1}),y)for(let x=0;x<3;x++)s(a,n,{from:.42,to:.55,off:.81,width:.62,mode:8,index:x,total:3})}if(e===i.upwardLeader||e===i.fivePronged){let t=[.17,3.54,.18],a=e===i.upwardLeader?[.12,2.32,0]:t;s(e===i.upwardLeader?h:c,a,{from:.18,to:e===i.upwardLeader?.36:.31,off:.83,width:1.27});for(let n=0;n<(e===i.upwardLeader?3:5);n++){let y=e===i.upwardLeader?[(n-1)*2.6,5.78-.33*n,C(n*3.94)]:m[n].point,x=e===i.upwardLeader?.59+.027*n:m[n].at;s(a,y,{from:e===i.upwardLeader?.36:.31,to:x,off:.83,width:.88}),e===i.upwardLeader&&f(y,.37,x-.04,.88)}f(e===i.upwardLeader?h:c,.44,0,.81)}if(e===i.helix){f(h,.39),f(c,.39);for(let t=0;t<2;t++)s(h,c,{from:0,to:0,off:1,width:.95,mode:1,index:t,total:2})}if(e===i.chain&&le.forEach((t,a)=>{f(t,.4,a===0?0:.14+a*.13,.96),a&&s(le[a-1],t,{from:.22+.13*(a-1),to:m[a-1].at,off:.94,width:.98})}),e===i.tesla){let t=[0,3.52,0];f(t,.83);for(let a=0;a<7;a++)s(t,H(a*B/7,3.31,2.39+2.06*C(a*1.41)),{from:0,to:0,off:1,width:.83,mode:0,index:a,total:7});s(h,t,{from:0,to:0,off:1,width:.49,mode:9})}if(e===i.overload){f(F,.97,0,.8);for(let t=0;t<6;t++){let a=B*t/6,n=[2.6*J(a),2.65+2.42*C(a),.9*J(t*4.32)];f(n,.32,0,.72),s(n,F,{from:.17+t*.017,to:.43,off:.65,width:.6})}for(let t=0;t<13;t++){let a=B*t/13;s(F,[4.11*J(a),2.65+2.48*C(a),1.81*C(t*4.65)],{from:.54,to:.63,off:.94,width:.91})}}if(e===i.ballLightning){f(F,.72);for(let t=0;t<8;t++)s(F,F,{from:0,to:0,off:1,width:.67,mode:2,index:t,total:8});for(let t=0;t<4;t++)s(F,H(t*B/4,3.11,2.52+1.68*J(t*3.1)),{from:0,to:0,off:1,width:.54,mode:0,index:t,total:4})}if(e===i.aura)for(let t=0;t<7;t++)s(h,c,{from:0,to:0,off:1,width:.74,mode:3,index:t,total:7});if(e===i.lichtenberg){f(h,.73,.01,.68);for(let t=0;t<10;t++)s(h,H(t*B/10,3.5+.81*C(t*2.7),.12),{from:.17,to:.54+.08*C(t),off:.98,width:.67,mode:0,index:t,total:10})}if(e===i.cage){for(let t=0;t<8;t++)s(H(t*B/8,2.38,.29),H(t*B/8,2.38,4.76),{from:0,to:0,off:1,width:.57});for(let t=0;t<2;t++)s([0,t?.29:4.76,0],F,{from:0,to:0,off:1,width:.81,mode:4,index:t,total:2})}if(e===i.ladder&&s(h,c,{from:0,to:0,off:1,width:1.22,mode:5}),e===i.pulse){f([0,.44,0],.72,0,.65);for(let t=0;t<3;t++)s(h,c,{from:.36,to:.36,off:.96,width:.83,mode:6,index:t,total:3})}if(e===i.cyclone)for(let t=0;t<4;t++)s(h,c,{from:0,to:0,off:1,width:.72,mode:7,index:t,total:4});return{paths:o,poles:r,hits:m}}var{cos:_,sin:se,PI:et,min:xt,max:yt,floor:Ne}=Math,U=2*et,K=e=>Math.max(0,Math.min(1,e)),fe=(e,o,r)=>e+(o-e)*r,ce=new Map,tt=new Set(Object.values(i));function ot(e){if(ce.has(e))return ce.get(e);let o=oe(e);return tt.has(e)&&ce.set(e,o),o}function de(e,o,r,m=0,s=0){let f=o.variant,{paths:c,poles:h,hits:t}=ot(f),a=o.loop?r/o.duration%1:K(r/o.duration),[n,y,x]=o.colors,k=o.lod|0,S=[1,.72,.51,.28][k],T=f===i.lichtenberg||f===i.pulse?.49:.19,V=f===i.lichtenberg||f===i.pulse?1.57:0,M=we((o.seed??o.id)+Ne(a*o.duration*10)),Q=(o.voltage??1)*e.globalAlpha;e.globalCompositeOperation="lighter";function D(l,d,g,w){let z=e.createRadialGradient(l,d,0,l,d,g);z.addColorStop(0,x),z.addColorStop(.24,y+"ad"),z.addColorStop(1,n+"00"),e.globalAlpha=K(w*Q),e.fillStyle=z,e.fillRect(l-g,d-g,2*g,2*g)}function I(l,d,g){e.beginPath(),l.length&&e.moveTo(l[0],l[1]);for(let w=2;w<l.length;w+=2)e.lineTo(l[w],l[w+1]);E(n,.21,.16,d,g),E(y,.091,.41,d,g),E(x,.023,.95,d,g)}function E(l,d,g,w,z){e.globalAlpha=K(w*g*Q),e.lineWidth=d*z*(o.width??1),e.strokeStyle=l,e.stroke()}if(f===i.ladder)for(let l of[-1,1])I([l*.47,.05,l*2.22,5.25],.46,1.31);f===i.tesla&&I([-.21,.04,-.21,3.44,.21,3.44,.21,.04],.71,1.64);let $=Math.ceil(78*S),G=Math.round((o.branches??7)*S/c.length),p=new Float64Array(2*($+1)),u=new Float64Array(22);for(let{a:l,b:d,from:g,to:w,off:z,m:v,i:R,n:Y,w:W}of c){if(a<g||a>=z)continue;let N=w===g?1:K((a-g)/(w-g)),ge=z===1?1:1-K((a-w)/(z-w))**3,O=U*(a+R/Y),ve=v===4?2.38:v===6?4.15*(1-Math.exp(-5.8*(a-.36)))*(1-R*.12):0;for(let L=0;L<=$;L++){let b=N*L/$,q=4*b*(1-b),j=fe(l[0],d[0],b),P=fe(l[1],d[1],b),X=fe(l[2],d[2],b);v===1&&(j+=1.17*q*_(O+U*b*1.52)),v===2&&(j=1.8*_(O+b*U),P=2.65+1.61*se(U*b+R*1.6)),v===3&&(j=1.21*_(O+b*2.83),P=.14+b*4.68),(v===4||v===6)&&(j=ve*_(U*b),X=ve*se(U*b),P=v===4?l[1]:.11+R*.17),v===5&&(P=.24+4.88*a,j=(b*2-1)*(.46+P*.33),P+=.61*q),v===7&&(j=(.27+2.42*b**1.44)*_(O-b*U*1.31)),v===8&&(P+=q*_(b*U*4-O)*.34),v===9&&(j=.41*_(U*b*9+O));let ee=(v===0||v===5?.21:.12)*q*(o.turbulence??1);j+=ee*(M()-.5)+.028*m*q,P+=ee*(M()-.5),p[L*2]=j,p[L*2+1]=P+V-T*(X+.034*s*q)}for(let L=0;L<G;L++){let b=2*Ne((.15+M()*.69)*$),q=p[b],j=p[b+1],P=U*M(),X=.27+1.19*M(),ee=_(P),Qe=se(P);for(let Z=0;Z<=10;Z++){let te=Z*.1;u[Z*2]=q+te*X*ee+te*(M()-.5)*.24,u[Z*2+1]=j+te*X*Qe+te*(M()-.5)*.21}I(u,ge*.67,.51)}I(p,ge,W)}for(let{p:l,size:d,on:g,off:w}of h)a>=g&&a<=w&&D(l[0],V+l[1]-T*l[2],d*1.83,.77);for(let{point:[l,d,g],at:w,power:z}of t){let v=(a-w)*o.duration;v>=0&&v<.87&&D(l,V+d-T*g,z*(.41+4*v),1-v/.87)}}var{sin:pe,PI:me,min:he,max:it}=Math,A=(e,o,r)=>{let m=he(1,it(0,(e-o)/(r-o)));return m*m*(3-2*m)};function at(e){let o=e.variant;if(o===i.lichtenberg)return[[0,"Above the conductor"],[.17,"Ground plan"],[.32,"Branch orbit"],[.64,"Scorch reveal"]];if(o===i.pulse)return[[0,"Pulse centre"],[.21,"Charge detail"],[.36,"Wave from above"],[.81,"Pullback"]];if(o===i.ionBeam)return[[0,"Both terminals"],[.23,"Emitter close-up"],[.39,"Beam pursuit"],[.55,"Receiver close-up"],[.76,"Pullback"]];if(o===i.chain)return[[0,"Conductor layout"],[.22,"Spark tracking"],[.74,"Final jump"],[.8,"Full circuit"]];if(o===i.barrage)return[[0,"Left flank"],[.22,"Initial strike"],[.33,"Sweep right"],[.79,"Final strike"]];if(o===i.contactSpark)return[[0,"Terminal detail"],[.32,"Spark profile"],[.49,"Return"]];if(o===i.ladder)return[[0,"Electrode base"],[.07,"Rising arc"],[.87,"Return to base"]]}function rt(e,o,r,m,s,f){let c=e===i.lichtenberg,h=c?.17:.36,t=c?.54:.64,a=A(r,0,h)*(1-A(r,.85,1)),n=A(r,h-.07,t);o.lift=m*(4.68+a*(3.46+4.06*n)),o.aim=-m*(1.71+.56*a),o.zoom=1+m*(.61+a*(.61-.49*n)),o.yaw=f*(.52-.92*A(r,.12,.87)),o.rush=.24*s*pe(me*n)}var lt=new Map([[i.ionBeam,{from:.39,to:.55,lockIn:.28,lockOut:.68,span:4.7,zoom:.37,aim:-.12,lift:-1.1,rush:.54}],[i.chain,{from:.22,to:.74,lockIn:.19,lockOut:.79,span:3.74,zoom:.13,aim:-.12,lift:2.45,rush:.22}],[i.barrage,{from:.15,to:.82,lockIn:.19,lockOut:.79,span:3.74,zoom:.032,aim:.15,lift:.18,rush:.22}]]);function nt(e,o,r,m){let s=A(r,e.from,e.to),c=A(r,0,e.lockIn)*(1-A(r,e.lockOut,1))*he(1.18,m/.74);o.pan=(s-.5)*c*e.span,o.yaw=c*(s-.5)*.51,o.zoom+=c*e.zoom,o.aim=c*e.aim,o.lift=c*e.lift,o.rush=c*pe(me*s)*e.rush}var st=new Set([i.helix,i.tesla,i.ballLightning,i.aura,i.cage,i.cyclone]);function ft(e,o,r,m,s){let f=e===i.tesla||e===i.cage;o.yaw+=r*m*(f?.66:.43),o.lift+=s*(f?3.2:-1.25),o.zoom+=s*(e===i.ballLightning?.28:.045)}function ct(e,o,r,m,s,f,c,h,t,a){let n=e.variant,y=lt.get(n);if(y)return nt(y,o,r,m);if(n===i.lichtenberg||n===i.pulse)rt(n,o,r,he(1.13,m/.74)*s,c,f*c);else if(n===i.contactSpark)o.zoom+=c*1.6,o.aim=-.27*c;else if(n===i.ladder)o.aim=c*(r-.5)*3.81*t,o.zoom+=h*.54,o.lift=-h*.95;else if(st.has(n))ft(n,o,f*c,a,h);else if(n===i.overload)o.zoom+=c*(.32*A(r,.18,.53)-.49*A(r,.54,.73)),o.rush=.33*c*pe(me*A(r,.47,.74));else if(!e.loop){let x=n===i.upwardLeader,k=x?A(r,.19,.59):A(r,.16,n===i.skyStrike?.41:.62);o.aim=c*(x?1:-1)*(.68*k-.78),o.zoom-=.137*h}}var Be={rig:"electric",stages:at,move:ct};var ue=`
  uniform float t,age,period,k,seed,volt,chaos,stroke,endFade,charge;
  uniform vec3 deep,mid,tip;
  uniform vec2 breeze;
  const float TAU=6.28318530718;
  ${Ie}
  float peak(float x,float gain){return exp(-gain*abs(x));}
  ${Ce}
  vec3 hash3(float n){
    vec3 p=fract((n+.041*seed)*vec3(.1031,.103,.0973));
    p+=dot(p,p.yzx+33.33);
    return fract((p.xxy+p.yxx)*p.zyx)*2.-1.;
  }
  vec3 spin(float a,float r,float y){return vec3(cos(a)*r,y,sin(a)*r);}
  float rise(float a,float b,float x){return smoothstep(a,max(a+.0001,b),x);}
`,Ee=`
  void emit(vec3 rgb,float opacity){
    gl_FragColor=vec4(rgb,sat(opacity*endFade));
    #include <colorspace_fragment>
  }
`,dt=`vec3 jitter(float u,float cells,float key){
    float x=u*cells,i=floor(x),f=fract(x);
    return mix(hash3(i+key),hash3(i+1.+key),mix(f,smoothstep(.0,1.,f),.31));
  }
  vec3 turbulence(float u,float key){
    float clock=age*ceil(8.7*period),c=floor(clock);
    float j=mod(c+1.,ceil(8.7*period));
    // The main leader wanders slowly, the fine corona changes faster.
    vec3 slow=jitter(u,5.,key+31.)*.82;
    vec3 a=jitter(u,13.,key+c*73.),b=jitter(u,13.,key+j*73.);
    vec3 high=mix(jitter(u,41.,key+c*47.+381.),jitter(u,41.,key+j*47.+381.),smoothstep(.42,.99,fract(clock)));
    return slow+.54*mix(a,b,smoothstep(.33,1.,fract(clock)))+.23*high;
  }`,pt=`vec3 line(float u,float key){
    float m=target.z,idx=target.w,offset=TAU*idx/branch.x;
    float angle=offset+age*TAU;
    float bell=4.*u*(1.-u);
    vec3 p=mix(first.xyz,last.xyz,u);
    if(m==1.)p+=spin(angle*2.-offset+TAU*u*1.52,1.14*bell,0.);
    if(m==2.){
      float a=angle+u*TAU;
      float elevation=.86*sin(TAU*u+offset)+.44*sin(age*TAU*2.+idx);
      p+=spin(a,1.79*cos(elevation),1.79*sin(elevation));
      bell=1.;
    }
    if(m==3.){
      float r=.73+.58*sin(3.141593*u)+.36*cos(9.*u);
      p=spin(angle+u*2.83,r,.16+4.57*u);
      p.y+=.46*sin(2.*angle)*u;
    }
    if(m==4.)p=first.xyz+spin(TAU*u,2.38,0.);
    if(m==5.){
      float h=.24+4.88*age;
      p=vec3((2.*u-1.)*(.46+.33*h),h+.61*bell,0.);
    }
    if(m==6.){
      float expand=sat((age-.36)*1.78);
      float r=.17+4.28*(1.-exp(-expand*3.23));
      p=spin(TAU*u,r*(1.-idx*.122),.17+idx*.22+.28*sin(TAU*u*5.+age*15.)*(1.-expand));
    }
    if(m==7.)p=spin(angle*2.-offset-u*TAU*1.31,.27+2.42*pow(u,1.44),.17+u*5.12);
    if(m==8.)p+=bell*vec3(0.,cos(4.*TAU*u-t*6.+offset),sin(4.*TAU*u-t*6.+offset))*.34;
    if(m==9.)p=spin(TAU*u*9.+angle,.41,.19+u*3.04);
    vec3 drift=turbulence(u,key);
    float scale=k==6.||m==9.?.052:k==9.?.16:k==0.||k==2.?.47:.28;
    if(m==2.)drift=sin(TAU*u*9.+angle)*.18*hash3(key)+sin(TAU*u*5.-angle)*.35*hash3(key+18.);
    if(m==4.||m==6.)scale*=.42;
    p+=drift*scale*bell*chaos;
    p.xz+=breeze*bell*(m==9.?.001:.032)*(.49+.38*sin(key+age*TAU));
    if(k==13.)p.y=.132+abs(drift.y)*.13*bell;
    return p;
  }`,Ge=`
  attribute vec4 first,last,target,branch;
  varying vec4 beam;
  varying vec3 profile;
  ${dt}
  ${pt}
  void main(){
    float key=branch.y,twig=branch.z,stage=branch.w;
    float cut=hash(twig+key*2.71),far=hash(key+twig*9.73);
    bool forked=twig>0.;
    float pulse=sat((age-first.w)/max(.0001,last.w-first.w));
    if(last.w<.001||target.z==6.)pulse=1.;
    float after=(age-last.w)*period;
    float alpha=target.x>=1.?1.:1.-smoothstep(mix(last.w,target.x,.34),target.x,age);
    alpha*=step(first.w,age);
    if(k==16.)alpha*=smoothstep(.0,.09,age)*(1.-smoothstep(.82,.99,age));
    if(alpha<.001){gl_Position=vec4(0.,0.,-2.,1.);return;}
    float u=uv.x,base=.08+.82*cut;
    float lead=pow(pulse,.81);
    float j=forked?sat((lead-base)*7.):lead;
    float f=u*j;
    vec3 p;
    if(!forked){
      p=line(f,key);
    }else{
      vec3 anchor=line(base,key);
      vec3 flow=normalize(line(base+.021,key)-anchor+vec3(.00001));
      vec3 offset=normalize(hash3(key+twig*32.1)+vec3(.00001));
      vec3 dir=normalize(flow*.71+offset*.87+vec3(.00001));
      float size=(.32+far*1.42)*(k==9.?.32:k==13.?1.21:1.);
      if(stage>.5){
        float mark=.21+.52*hash(twig+34.);
        anchor+=dir*(size*mark)+jitter(mark,8.,key+twig)*.22*chaos*4.*mark*(1.-mark);
        dir=normalize(dir*.73+hash3(twig+33.)*.72+vec3(.00001));
        size*=.48;
      }
      p=anchor+dir*(f*size)+jitter(f,8.,key+twig+stage*19.)*.22*chaos*4.*f*(1.-f);
      p.xz+=breeze*f*f*.022;
      if(k==13.)p.y=.13+abs(p.y-anchor.y)*.091;
      alpha*=smoothstep(.0,.25,j)*(.48+.52*pow(.5+.5*cos(age*TAU*7.+key+twig*6.),2.));
    }
    float rf=k==13.?.65:1.;
    float amp=target.x>=1.?1.:1.+.84*step(0.,after)*exp(-max(.0,after)*6.);
    float voltage=volt*amp*(.79+.21*sin(age*TAU*9.+key));
    if(k==9.)voltage*=.81;
    if(k==10.)voltage*=.71;
    if(k==0.||k==2.||k==18.)voltage*=.86;
    float radius=stroke*(.19+.129*voltage)*target.y*rf;
    if(forked)radius*=mix(.48,.272,stage)*(.28+.72*(1.-u));
    vec4 eye=modelViewMatrix*vec4(p,1.);
    // The projected tangent controls the ribbon normal. A centred finite
    // difference keeps the core joined even across a sharp fork.
    vec3 tangent=forked?p-line(base,key):line(min(1.,f+.012),key)-line(max(.0,f-.012),key);
    vec2 delta=(mat3(modelViewMatrix)*tangent).xy;
    vec2 N=normalize(vec2(-delta.y,delta.x)+vec2(.0001));
    float size=length(modelViewMatrix[0].xyz);
    eye.xy+=N*position.y*radius*size;
    gl_Position=projectionMatrix*eye;
    float lit=target.x>=1.?1.:1.-smoothstep(.18,.93,age-last.w);
    if(forked)lit*=.6*(1.-smoothstep(.57,1.,u));
    float channel=target.x>=1.?peak(fract(u-age*2.+.5)-.5,18.)*.56:peak((1.-u)-after*5.7,8.)*step(0.,after);
    alpha*=smoothstep(.0,.12,p.y);
    beam=vec4(position.y,u,alpha*lit,voltage);
    profile=vec3(channel,stage,forked?1.:0.);
  }
`,Re=`
  varying vec4 beam;
  varying vec3 profile;
  void main(){
    float d=abs(beam.x),branch=profile.z;
    float aa=clamp(.66*fwidth(beam.x),.008,.41);
    float fil=1.-smoothstep(.019,.059+aa,d);
    fil*=.091/max(.091,aa+.04);
    float haze=exp(-d*5.)*(1.-smoothstep(.68,1.,d));
    float power=beam.w*(1.+.36*profile.x);
    float pulse=.85+.15*sin(beam.y*28.-age*TAU*13.);
    float feather=haze*(.41+branch*.15);
    vec3 rgb=deep*.6+mid*(.78+1.47*haze)*pulse;
    rgb+=tip*(.58*haze+fil*1.85+profile.x*.55);
    emit(rgb*power,beam.z*(feather+fil));
  }
`;var Oe=`
  attribute vec4 first,last;
  varying vec4 power;
  varying vec2 uv0;
  void main(){
    float on=last.x,off=last.y,kind=last.z;
    float e=(age-on)*period;
    float alpha=rise(on,on+.037,age)*(1.-rise(off-.075,off,age));
    if(off==1.)alpha=1.;
    if(kind>0.)alpha=step(.0,e)*(1.-smoothstep(.15,.83,e));
    if(alpha<.001){gl_Position=vec4(-2.,-2.,0.,1.);return;}
    float size=first.w*(kind>0.?.75+1.85*(1.-exp(-4.3*max(.0,e))):1.6+.42*charge);
    vec3 world=first.xyz;
    vec4 view=modelViewMatrix*vec4(world,1.);
    uv0=position.xy;
    if(kind==2.){
      world.xz+=position.xy*size;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
    }else{
      view.xy+=position.xy*size*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*view;
    }
    power=vec4(alpha,e,kind,last.w);
  }
`,De=`
  varying vec4 power;
  varying vec2 uv0;
  void main(){
    float d=length(uv0);
    if(d>1.)discard;
    float theta=atan(uv0.y,uv0.x+.00001);
    float t0=power.y;
    float veil=exp(-d*d*5.)*(1.-smoothstep(.71,1.,d));
    float glow=exp(-d*7.);
    float x=exp(-abs(uv0.y)*87.)*(1.-smoothstep(.09,.95,abs(uv0.x)));
    float star=pow(.5+.5*cos(6.*theta+.55*sin(theta*21.)+power.w),7.);
    if(power.z==2.){
      float tick=sqrt(sat(t0/.85));
      float rip=peak(d-.76*tick+.014*sin(23.*theta+9.*d),52.);
      float rays=pow(.5+.5*cos(29.*theta+sin(7.*theta+11.*d)*3.),8.);
      float split=peak(abs(fract(theta*2.7+.13*sin(d*21.+theta*2.))-.5)*d,93.);
      float light=.48*veil+.74*rip+.63*rays*veil+split*(1.-smoothstep(.28,.92,d));
      emit((mid*(.44+light)+tip*.21)*volt,power.x*light);
    }else if(power.z==1.){
      float light=2.1*glow+veil*.39+x*.73+star*glow;
      emit((mid*(.58+glow*.84)+tip*(x+glow))*volt,power.x*light);
    }else{
      float rim=peak(d-.23,50.);
      float core=1.-smoothstep(.02,.17,d);
      float flicker=.88+.12*sin(17.*theta+t*15.+power.w);
      float light=(.67*veil+glow+core+star*glow+.56*x+rim*.36)*flicker;
      vec3 c=mid*.84+tip*(glow+core+x*.41+rim*.53);
      emit(c*volt,power.x*light*(.74+.28*charge));
    }
  }
`,$e=`
  attribute vec4 first,last;
  varying vec3 q;
  void main(){
    float life=last.x,idx=last.y;
    float h=hash(idx),f=hash(idx+73.),j=hash(idx+129.),a=h*TAU;
    bool continuous=last.z>.5;
    float sec=(age-first.w)*period;
    float u=continuous?fract(age*2.+f):(sec-j*.046)/life;
    if(u<=0.||u>=1.){gl_Position=vec4(-2.,-2.,0.,1.);return;}
    vec3 dir=vec3(cos(a),2.42*f-1.21,sin(a));
    if(first.y<.3)dir.y=abs(dir.y)+.61;
    vec3 vel=dir*(.55+2.67*j);
    vec3 p=first.xyz;
    if(continuous){
      p+=vel*(.63+.42*sin(TAU*u))+.42*spin(a+age*TAU,1.,u);
      p.y+=u*.61;
    }else{
      p+=vel*(1.-exp(-2.87*u))*.82;
      p.y-=3.26*u*u;
    }
    p.xz+=breeze*.12*u*u;
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec2 V=(mat3(modelViewMatrix)*(vel-vec3(0.,2.83*u,0.))).xy;
    vec2 D=normalize(V+vec2(.0001));
    float width=(.011+.024*j)*(continuous?.84:1.);
    float height=continuous?width:width*(1.+5.*(1.-u)*f);
    eye.xy+=(D*position.x*height+vec2(-D.y,D.x)*position.y*width)*length(modelViewMatrix[0].xyz);
    gl_Position=projectionMatrix*eye;
    float m=continuous?sin(u*3.141593)*.48:1.-smoothstep(.18,.98,u);
    q=vec3(position.xy,m*smoothstep(.03,.14,p.y));
  }
`,We=`
  varying vec3 q;
  void main(){
    float d=dot(q.xy,q.xy);
    emit(mix(tip*1.38,mid,sat(d))*volt,exp(-3.85*d)*q.z);
  }
`,Xe=`
  varying vec3 localPosition,eyePosition;
  void main(){
    localPosition=position;
    float radius=k==11.?1.77:k==10.?.39+.7*charge:k==17.?.53:.84;
    vec4 v=modelViewMatrix*vec4(position*radius+vec3(0.,k==17.?.61:2.65,0.),1.);
    eyePosition=v.xyz;
    gl_Position=projectionMatrix*v;
  }
`,Ze=`
  varying vec3 localPosition,eyePosition;
  void main(){
    vec3 N=normalize(cross(dFdx(eyePosition),dFdy(eyePosition))+vec3(.00001));
    float fres=pow(max(0.,1.-abs(dot(N,normalize(-eyePosition)))),2.);
    vec3 p=localPosition;
    float a=atan(p.x,p.z+.001);
    float field=p.y*17.+3.*sin(4.*a+p.y*7.+TAU*age)+1.2*sin(13.*a+TAU*age*2.);
    float fork=pow(.5+.5*sin(field+4.*TAU*age),11.);
    float intensity=.16+fres*.75+.41*fork;
    float life=k==11.?1.:charge;
    vec3 c=mix(deep,mid,.52+.31*fork)+tip*fres*.51;
    emit(c*volt,life*intensity);
  }
`,ie=`
  varying vec3 localPosition,eyePosition;
  void main(){
    localPosition=position;
    vec4 v=modelViewMatrix*vec4(position,1.);
    eyePosition=v.xyz;
    gl_Position=projectionMatrix*v;
  }
`,ae=`
  varying vec3 localPosition,eyePosition;
  void main(){
    vec3 N=normalize(cross(dFdx(eyePosition),dFdy(eyePosition))+vec3(.00001));
    vec3 V=normalize(-eyePosition);
    float rim=pow(max(.0,1.-abs(dot(N,V))),3.);
    float spec=pow(abs(dot(N,normalize(V+vec3(-.43,.95,.6)))),17.);
    float glow=k==16.?exp(-abs(localPosition.y-.24-4.88*age)*3.):.24+.13*cos(localPosition.y*13.-TAU*age);
    vec3 col=vec3(.16,.11,.08)*(.6+.31*N.y)+mid*(glow*.76+rim*.31)+tip*(spec+.27*rim);
    emit(col,.97);
  }
`,He=`
  attribute vec4 first,last;
  varying vec2 uv0;
  varying vec4 drift;
  void main(){
    vec3 world=first.xyz;
    world.xz+=breeze*.035*(age-.5);
    float flash=0.;
    for(int i=0;i<3;i++){
      float contact=i==0?.30:i==1?.46:.69;
      float dt=age-contact;
      float x=i==0?0.:i==1?-1.42:.67;
      flash+=peak(dt,19.)*peak(x-world.x,.68);
    }
    vec4 eye=modelViewMatrix*vec4(world,1.);
    eye.xy+=position.xy*vec2(1.37,.61)*first.w*length(modelViewMatrix[0].xyz);
    gl_Position=projectionMatrix*eye;
    uv0=position.xy;drift=vec4(last.xy,flash,first.w);
  }
`,Je=`
  varying vec2 uv0;
  varying vec4 drift;
  ${Le}
  void main(){
    vec2 p=uv0;
    vec2 q=p*vec2(3.77,2.1)+drift.xy*14.-vec2(.37*t,.18*t);
    float mist=noise(q)*.61+noise(q*2.1+.23*t)*.28+noise(q*5.1)*.11;
    float d=length(p)+.68*(.57-mist);
    float fade=1.-smoothstep(.49,.98,d);
    fade*=1.-smoothstep(.73,1.,max(abs(p.x),abs(p.y)));
    float light=mist*mist*(.73-.33*p.y)+drift.z*1.3;
    vec3 c=mix(vec3(.012,.019,.042),mid*.47,sat(light));
    c+=tip*drift.z*mist*.51;
    emit(c,fade*(.31+.47*mist));
  }
`;function re(e,o,r){let m=_e(e);return m.instanceCount=r.length,o.forEach((s,f)=>{let c=new Float32Array(4*r.length);for(let h=0;h<r.length;h++){let t=r[h];for(let a=0;a<4;a++)c[h*4+a]=t[f*4+a]}m.setAttribute(s,new Ve(c,4))}),m}function Ke(e,o){let r=o.variant,m=o.duration,s=o.quality==="eco"?Math.max(2,o.lod|0):o.lod|0,{paths:f,poles:c,hits:h}=oe(r),t=p=>({value:p}),[a,n,y]=o.colors.map(p=>t(new Ae(p))),x={t:t(0),age:t(0),k:t(r),period:t(m),seed:t((o.seed??o.id)%293),volt:t((o.voltage??1)*(o.style==="natural"?.81:1)),stroke:t(o.width??1),chaos:t(o.turbulence??1),breeze:t(new Pe),endFade:t(1),charge:t(0),deep:a,mid:n,tip:y};function k(p,u,l,d,g,w=!0){let z=qe({uniforms:x,transparent:!0,side:ke,forceSinglePass:!0,depthWrite:!1,blending:w?Me:ze,colorspace:!1,vertex:ue+l,fragment:ue+Ee+d}),v=new je(u,z);return v.name=p,v.renderOrder=g,v.frustumCulled=!1,e.add(v),v}let S=[],T=[],V=[],M=[1,.72,.51,.28][s],Q=Math.max(0,Math.round((o.branches??7)*M)),D=(o.density??1)*M;f.forEach(({a:p,b:u,from:l,to:d,off:g,w,m:z,i:v,n:R},Y)=>{let W=[...p,l,...u,d,g,w,z,v,R,31.7*Y+7];if(S.push([...W,0,0]),z!==9)for(let N=Y;N<Q*(f.length>1?2:1);N+=f.length)S.push([...W,N+1,0]),s<2&&N%2===0&&S.push([...W,N+1,1])});let I=p=>new Fe(2,2,p||1,1);if(r===i.summit){let p=[];for(let u=0;u<Math.ceil(M*23);u++){let l=.391*u%1,d=.618*u%1;p.push([(l-.5)*6.23,5.99+.36*Math.cos(u*2.7),1.79*(d-.5),1.07+.56*d,l,d,0,0])}k("Thunderhead",re(I(),["first","last"],p),He,Je,2,!1)}k("Leader paths and corona",re(I([119,88,57,35][s]),["first","last","target","branch"],S),Ge,Re,5);function E(p,u,l,d){for(let g=0;g<l;g++)V.push([...p,u,.46+.48*(g*.618%1),V.length+1,+d,0])}for(let{p,size:u,on:l,off:d}of c)T.push([...p,u,l,d,0,T.length]);for(let{at:p,point:u,power:l}of h)T.push([...u,l,p,1,1,T.length]),u[1]<.5&&T.push([u[0],.122,u[2],l*1.31,p,1,2,T.length]),E(u,p,Math.floor(214*D*l),!1);if(h.length||E(F,0,Math.ceil(174*D),!0),T.length&&k("Terminal light and scorch",re(I(),["first","last"],T),Oe,De,6),V.length&&k("Ion spray",re(I(),["first","last"],V),$e,We,7),new Set([10,11,17]).has(r)&&k("Charged dielectric",new Ue(1,Math.ceil(60*M),Math.ceil(34*M)),Xe,Ze,4),r===i.tesla){let p=new ne(.31,.38,3.37,Math.ceil(48*M)).translate(0,1.71,0),u=new Se(.74,.218,14,Math.ceil(62*M)).rotateX(Math.PI*.5).translate(0,3.44,0);k("Insulated coil",p,ie,ae,2,!1),k("Toroidal electrode",u,ie,ae,3,!1)}if(r===i.ladder)for(let p of[-1,1]){let u=new ne(.041,.059,5.55,14).rotateZ(-p*Math.atan(.33)).translate(p*1.33,2.64,0);k("Diverging electrode",u,ie,ae,3,!1)}let G=Te.smoothstep;return(p,u=0,l=0)=>{let d=o.loop?p/m%1:Math.max(0,Math.min(1,p/m));x.t.value=d*m,x.age.value=d,x.breeze.value.set(u,l),x.charge.value=o.loop?.64+.31*Math.cos(d*Math.PI*4):G(d,0,.33)*(1-G(d,r===i.pulse?.36:.54,r===i.pulse?.61:.82)),x.endFade.value=o.loop?1:G(d,0,.117)*(1-G(d,.82,1))}}var Et=ye({key:"electric",kinds:[xe({kind:"electric",render:Ke,flat:de,camera:Be,loopRestart:!0})]});export{Et as default};
