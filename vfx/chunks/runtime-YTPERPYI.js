import{c as ye,d as be}from"./chunk-MSGRNQMA.js";import{c as se}from"./chunk-XORA44DK.js";import{J as je}from"./chunk-2IJQVXZP.js";import{D as ke,Ea as de,F as ze,O as Me,U as Pe,V as qe,W as ie,Wa as Ve,Y as Te,da as Ae,f as xe,ga as Ce,h as pe,i as we}from"./chunk-NWZ6C47M.js";import"./chunk-6UW75IXT.js";var{sin:u,cos:A,PI:R,max:Fe,min:Je,pow:_e}=Math,D=2*R,Y=t=>Fe(0,Je(1,t));function M(t){let s=u(t*91.0132+311.98)*12347.111;return s-Math.floor(s)}function ne(t,s){let{launch:p,hit:l,wave:m,focus:T}=t.cine,[,n]=T,h=t.sourceMotion,w=t.reaction,P=(t.seed??t.id)*.034,b=(t.variant%5-2)*.24,x=0;function d({color:e,width:o,start:a,reach:i,hold:c,end:v,texture:y=0},q){s({color:e,width:o,start:a,reach:i,hold:c,end:v,fn:q,texture:y,key:++x+P})}function k(e,o,a){return[A(e)*o,a,u(e)*o]}if(h===0)for(let e of[-1,1]){let o=e>0?1:0;for(let a=0;a<7;a++){let i=a*2.4,c=a/6;d({color:o,width:a===0?1.32:.44-c*.24,start:a*.014,reach:l-.016*(a===0?0:-1),hold:l+.028,end:m+.16},v=>{let y=u(v*R),q=v*n+.42*(1-v),W=i+v*(8+b*5)*e,U=(a?.26+c*.42:0)*_e(Fe(0,y),.55);return[e*(5.1-5.1*v+.26*y*u(W)),q+y*(1.9+b*e+.6*u(4.5*v+e*.57))+U*A(W),.3*(1-v)+.87*y*e+U*u(W)]})}}if(h===1){for(let e=0;e<11;e++){let o=e*D/11;d({color:1,width:.27,start:.005*e,reach:p+.08,hold:l+.02,end:m+.19},a=>k(o+1.6*a+.063*u(a*31+e),4.3*(1-a),.15+.18*u(R*a)+n*_e(a,6)))}for(let e=-3;e<=3;e++){let o=e*1.41;d({color:0,width:e===0?1.12:.45,start:p*.43+.02*Math.abs(e),reach:l,hold:m-.03,end:m+.082},a=>[o*(1-a)+.36*u(R*a)*(b+u(e)),n+(5.9-n-.25*e*e)*(1-a*a),.88*(1-a)*A(e*3)])}}if(h===2){for(let e=0;e<4;e++)d({color:1,width:.15,start:.02*e,reach:p+.06,hold:l,end:m+.06},o=>k(1.57*e+o*5,1.56*(1-o)+.12,.13+n*o));for(let e=-4;e<=4;e++){let o=1-Math.abs(e)*.09;d({color:0,width:e===0?.34:.105*o,start:p*(e===0?1:.4),reach:l,hold:m-.03,end:m+.09,texture:1},a=>{let i=u(R*a);return[(.6+e)*(1-a)+i*(u(18*a+e)*.31+u(54*a+e)*.16+u(97*a)*.08),n+(6.35-n)*(1-a)+i*u(a*46+e)*.13,(A(e*17)-.9)*(1-a)+.4*i*u(15*a+e)]})}}if(h===3)for(let e=0;e<16;e++){let o=e%4!==0,a=D*e/16,i=o?1:-1;d({color:o?e%2:0,width:e%3?.16:.52,start:.008*e,reach:l,hold:l+.07,end:m+.19},c=>{let v=a+i*c*(9+b*6),y=1-c,q=y*(1.5+y*1.4+.55*A(e*7)+.18*u(c*17));return k(v,q,n+((o?5.7:.17)-n)*y)})}if(h===4)for(let e=0;e<4;e++){let o=e%2===0?-1:1,a=e<2?1:-1;for(let i=0;i<3;i++)d({color:e%2,width:i===0?.73:.085,start:.05*i,reach:l,hold:l+.014,end:l+.16,texture:2},c=>{let v=R*c,y=2.18+.14*i;return[o*(2.39+2.39*A(v)),n+y*u(v)*a*(a<0&&n<2.1?.61:1)+b*u(v*2),u(v)*o*(.7+b)+u(v*2)*.27]})}if(h===5)for(let e=0;e<12;e++){let o=e*D/12;d({color:e%2,width:e%3?.127:.4,start:e*.012,reach:l,hold:l+.11,end:m+.26,texture:2},i=>{let c=(1-i)*1.76+.66*u(R*i)*u(2*R*i);return k(o+i*(3.25+b*2),c,.14+(n-.14)*i+.17*u(4*R*i))}),e%3!==1&&d({color:e%2,width:.45,start:p*.8,reach:l+.01,hold:l+.16,end:m+.225,texture:2},i=>k(o+1.1+i,.97+1.42*i,.1+n*(.25+.49*u(i*2.37))))}if(h===6)for(let e=0;e<9;e++){let o=D*e/9;d({color:e%3,width:.17,start:e*.014,reach:l,hold:l+.063,end:m+.095,texture:2},a=>{let i=1-a,c=1-Math.abs(1-a*2);return[i*4.9*A(o)+c*1.03*A(o+2),n+i*(3.4+.47*u(o*2)-n+1.85*u(o))+c*1.3*u(2*o),i*1.79*u(o)+c*1.3*A(o*3)]})}if(h===7)for(let e=0;e<14;e++){let o=e*D/14;d({color:e%2,width:e%3?.124:.51,start:.008*e,reach:l,hold:l+.02,end:m+.11},a=>{let i=1-a,c=o+a*(e%2?7:-7)*(1+b);return[4.57*i*A(c),n+1.83*i*u(c)*A(o)+.32*u(R*a),2.85*i*u(c)]})}if(w===0)for(let e=0;e<20;e++){let o=e*2.4,a=1.6+M(e+P)*3.9,i=4.62-n*.7+1.95*A(o*7);d({color:e%3,width:.09+.37*M(e+5),start:l+.035*M(e),reach:m+.15,hold:m+.18,end:.975},c=>k(o+b*c*.6,c*a,n*(1-c)+i*c*(1-c)*2.87))}if(w===1)for(let e=0;e<13;e++){let o=e*2.4;d({color:0,width:.077+M(e)*.27,start:l,reach:m+.03,hold:m+.12,end:.93,texture:2},a=>k(o,(.6+3.46*M(e))*a,n+a*(4.76-n+1.18*A(e))))}if(w===2)for(let e=0;e<17;e++){let o=e*2.4,a=e%3?5.5*M(e+P):0;d({color:e%4?0:2,width:e%4?.09:.21,start:l+.019*M(e),reach:m,hold:m+.05+.076*M(e+1),end:.87+.09*M(e+6),texture:1},i=>{let c=u(R*i),v=(3.47+M(e)*1.71)*i+c*u(55*i)*.115;return k(o+c*(.164*u(18*i+e)+.048*u(84*i+e)),v,n+(a-n)*i+.35*c*(u(25*i)+.67*A(i*62+e)))})}if(w===3)for(let e=0;e<14;e++){let o=e*D/14;d({color:e%2,width:e%4?.185:.765,start:l+.01*(e%3),reach:m+.12,hold:.79,end:.975},a=>k(o+a*(11+b*6),a*(.54+2.37*a+.31*u(a*9+e)),n+(6-n)*a))}if(w===4)for(let e=0;e<4;e++){let o=e%2?-1:1,a=e<2?1:-1;for(let i=0;i<4;i++)d({color:e%2,width:i===0?.62:.074,start:l+.013*i,reach:m+.093,hold:m+.11,end:.93,texture:2},c=>[o*5.89*c,n+a*(1.86+.125*i)*u(1.49*c+b*c),c*o*a*(.96+.12*i)+u(4.5*c)*.44])}if(w===5){let e=t.variant===18?6:8+t.variant%5;for(let o=0;o<e;o++){let a=(o+.5)*D/e;for(let i=0;i<2;i++)d({color:o%2,width:i?.13:.46,start:l+o*.002,reach:m+.117,hold:.815,end:.98,texture:2},c=>{let v=u(c*R),y=v*(2.86+i*.28),q=a+.19*u(2*c*R);return[A(q)*y*1.36,n+u(q)*y*.83+.47*v,.51*u(2*R*c)+A(a*3)*v*.92]})}}if(w===6)for(let e=0;e<14;e++){let o=D*e/14;d({color:e%3,width:e%3?.13:.36,start:l+.003*e,reach:m+.034,hold:.767+.034*A(e),end:.943,texture:2},a=>[5.6*A(o)*a,n+a*2.71*u(o),1.38*u(o*3)*a])}if(w===7)for(let e=0;e<14;e++){let o=D*e/14;d({color:e%2,width:e%3?.08:.36,start:l-.09,reach:m,hold:m+.021,end:.87},a=>{let i=o+a*6.28,c=4.32*(1-a);return[A(i)*c,n+u(i)*c*.53*A(o),u(i)*c]})}}var{sin:H,cos:N,PI:re,max:me,min:Be,pow:rt,abs:lt}=Math,Q=2*re,Xe=Array.from({length:97},(t,s)=>{let p=Q*s/96;return{x:N(p),y:H(p),base:1+.014*H(p*13),offset:p*27}}),Ie=Array.from({length:4},(t,s)=>.63+.23*M(s));function E(t,s,p){let l=Y((p-t)/(s-t));return l*l*(3-2*l)}var ge;function Ye(t){let s=[t.id,t.seed,t.lod,t.duration].join("/");if(ge?.key===s)return ge.paths;let p=[];return ne(t,l=>{let m=[54,42,33,24][t.lod]||42,T=Array.from({length:m+1},(h,w)=>l.fn(w/m)),n=[];for(let h=1;h<m;h+=3){let w=M(h+l.key);n.push({i:h,rate:.81+.38*w,phase:M(h*41+l.key),offset:w*Q,size:.012+.028*M(h+41*l.key)})}p.push({...l,points:T,n:m,drops:n})}),ge={key:s,paths:p},p}function Se(t,s,p,l=0,m=0){let{launch:T,hit:n,wave:h,focus:w}=s.cine,P=s.sourceMotion,b=s.reaction,x=p/s.duration,[,d]=w,[k,e,o]=s.colors,a=t.globalAlpha*(s.style==="natural"?.78:1),i=s.turbulence??1,c=(f,g)=>{t.globalAlpha=Y(g)*a,t.fillStyle=t.strokeStyle=f};t.save(),t.globalCompositeOperation="lighter",t.lineCap=t.lineJoin="round";function v(f,g,r,z,j){if(j<.004||r<.001)return;let V=t.createRadialGradient(f,g,0,f,g,r);V.addColorStop(0,z),V.addColorStop(.24,z+"8a"),V.addColorStop(1,z+"00"),c(V,j),t.fillRect(f-r,g-r,2*r,2*r)}function y(f,g,r){c(f,r),t.lineWidth=g,t.stroke()}function q({x:f,y:g,height:r,radius:z,angle:j,color:V,opacity:_,rock:I=!1}){if(!(r<.005||_<.005)){t.save(),t.translate(f,g),t.rotate(j),I&&(t.globalCompositeOperation="source-over");for(let C=0;C<3;C++){let J=z*(C/1.5-1),G=J+z/1.5;t.beginPath(),t.moveTo(J,.04*r),t.lineTo(J,r*Ie[C]),t.lineTo(.11*z,r),t.lineTo(G,r*Ie[C+1]),t.lineTo(G,.04*r),t.closePath(),c(I?"#292634":V,_*(I?.92:.28+.25*C)),t.fill(),y(C===1?V:o,.017,_*(I?.48:.76))}t.restore()}}let W=E(0,T,x),U=E(n,h+.09,x),B=Y((x-T)/(n-T));for(let f=0;f<2;f++){let g=Y((x-(f?h:n))/.27);if(!(g>0&&g<1))continue;let r=6.1*g*(2-g);t.beginPath();for(let z of Xe){let j=r*(z.base+.02*H(z.offset+p*4));t.lineTo(j*z.x,.19+.23*j*z.y)}y(f?k:e,.24,(1-g)*.46),y(o,.037,(1-g)*.94)}if(P===1||P===2||P===3||P===6)for(let f=0;f<14;f++){let g=f*2.4,r=M(f+42);P===2&&q({x:N(g)*f*.12,y:.07,height:(d+.6)*W*(1-f*.054),radius:.39+r*.28,angle:-N(g)*f*.032,color:e,opacity:W*(1-E(h,.93,x)),rock:!0}),P===1&&q({x:N(g)*(1-B*B)*3.1,y:d+4.71*(1-B*B)+1.2,height:1.36+r*.56,radius:.19+.1*r,angle:re-.24*H(g),color:k,opacity:W*(1-U)}),P===3&&q({x:N(g+p*2.6)*(1-B*B)*2,y:d+(4.2*r+.4-d)*(1-B*B),height:.47+.49*r,radius:.13,angle:g+p,color:k,opacity:W*(1-U)}),P===6&&f<6&&q({x:3.21*N(f*Q/6),y:d+1.82*H(f*Q/6),height:1.2,radius:.35,angle:f+p*.76,color:f%2?e:k,opacity:W*(1-E(n,h+.17,x))})}for(let f of Ye(s)){let{color:g,width:r,start:z,reach:j,hold:V,end:_,key:I,n:C,points:J}=f;if(x<=z||x>=_)continue;let G=Y((x-z)/(j-z)),X=E(V,_,x),F=z>=n-.001?G*(2-G):G*(.38+.62*G),S=E(z,z+.036,x)*(1-X),O=s.colors[g],K=Be(C,Math.ceil(F*C));t.beginPath();let le=0,ce=0;for(let $=0;$<=K;$++){let ee=Be($/C,F),[fe,he,oe]=$===K?f.fn(ee):J[$],ae=i*H(re*ee);le=fe+l*ae*.016+X*l*.031,ce=he-.147*oe+ae*.091*H(ee*21+I-p*4)+.34*X,t.lineTo(le,ce)}y(O,r*1.05,S*.1),y(O,r*.39,S*.33),y(O,me(.017,r*.11),S*.81),y(o,me(.007,r*.029),S*.64),v(le,ce,r*.59,O,S*.35);for(let{i:$,rate:ee,phase:fe,offset:he,size:oe}of f.drops){if($>=K)break;let[ae,$e,De]=J[$],te=(p*ee+fe)%1,ue=p*.84+he,ve=(.17+r*.38)*(.37+te*1.52);c($%2?O:o,S*H(te*re)*.86),t.fillRect(ae+N(ue)*ve+.032*l*te,$e-.15*De+H(ue)*ve+.31*te*te,oe,oe)}}if(b===1||b===6){let f=U*(1-E(.74,.97,x));for(let g=0;g<17;g++){let r=M(g+s.id),z=N(g*13.7);b===1?q({x:z,y:.08,height:U*(2.5+2.55*r),radius:.21+.21*r,angle:-z*1.12,color:k,opacity:f}):g<8&&q({x:0,y:d,height:U*(1.16+.86*r),radius:.47+.28*r,angle:g*Q/8+p,color:g%2?e:k,opacity:f})}}let Z=Math.floor((s.lod>=2?127:292)*me(.23,s.density??1));for(let f=0;f<Z;f++){let g=M(f+(s.seed??s.id)),r=Y((x-(f%4?n:h)-.032*g)/.394);if(r<=0||r>=1)continue;let z=M(f*81+s.id),j=g*Q,V=r*(3.52+7.82*M(f+34)),_=N(j)*V+l*.19*r*r,I=d+r*(2.72+z*12.7-r*(9+6*z))-.15*(H(j)*V+m*.19*r*r);if(I<.03)continue;let C=1-E(.28,1,r);f%11===1&&v(_,I,.23+.52*r,o,C*(b===0?.34:.17)),f%9===0?q({x:_,y:I,height:.14+.26*z,radius:.067,angle:j+r*7,color:f%2?k:e,opacity:C}):(t.beginPath(),t.moveTo(_,I),t.lineTo(_+.09*N(j),I+.092*(z-r)),y(f%2?k:e,.014+.028*z,C),y(o,.011,C))}for(let f of[n,h]){let g=Y((x-f)/.113);if(x<f||g>=1)continue;let r=(1-g)**2;v(0,d,2.4+g,o,.84*r),v(0,d,.87,o,r),t.save(),t.translate(0,d),t.rotate(f===n?.11:-.22),t.scale(1,.029),v(0,0,6,o,r),t.restore()}if(b===7){let f=E(n-.19,n+.016,x)*(1-E(n+.016,h,x));if(f>.01){t.globalCompositeOperation="source-over",t.beginPath(),t.arc(0,d,f*1.08,0,Q),c("#060114",1),t.fill(),t.globalCompositeOperation="lighter",y(e,.17,.41),y(o,.04,.86);for(let g=0;g<12;g++){let r=p*1.4+g*2.4;t.beginPath(),t.arc(0,d,(1.1+.024*g)*f,r,r+1.79),y(g%2?k:e,.023,.8)}}}t.restore()}var Re=`
  uniform float seconds,phase,launch,hit,wave,recipe,reaction,chaos,look,salt;
  uniform vec3 hot,cold,light,center;
  uniform vec2 air;
  const float TAU=6.28318530718;
  vec3 tone(float index){
    return index<.5?cold:index<1.5?hot:light;
  }
  float finish(float f){
    if(look>2.5)return floor(f*4.+.55)*.25;
    if(look>1.5)return mix(f,floor(f*6.+.4)*.1667,.66);
    return look>.5?f*.83:f;
  }
`;function L(t,s){return{vertex:Re+t,fragment:Re+s}}var Ue=L(`
    attribute vec3 rail;
    attribute vec4 stroke,cue;
    varying vec4 line;
    varying vec3 dye;
    varying vec2 q;
    void main(){
      float a=stroke.w,u=uv.x;
      float after=step(hit-.001,cue.x);
      float lead=sat((phase-cue.x)/(cue.y-cue.x));
      float progress=mix(lead*(.38+.62*lead),1.-pow(1.-lead,2.),after);
      float tail=smoothstep(cue.z,cue.w,phase);
      float edge=(progress-u);
      float strength=smoothstep(cue.x,cue.x+.036,phase)*(1.-tail);
      float jagged=1.-step(.25,abs(stroke.z-1.));
      float blade=step(1.5,stroke.z);
      float wiggle=sin(21.*u-seconds*4.+a)+.43*sin(35.*u+seconds*7.-a);
      float sheath=.75+.2*sin(u*13.+a-seconds*6.)+.14*wiggle;
      float envelope=pow(max(0.,sin(u*3.141593)),.57);
      float width=stroke.y*mix(.49+.51*envelope,1.35*envelope,blade);
      width*=mix(sheath,1.,blade)+.24*exp(-abs(edge)*7.);
      vec3 p=position;
      float amp=chaos*envelope;
      vec2 flutter=vec2(wiggle,cos(u*17.+seconds*3.+a));
      p.yz+=(.073+.115*jagged)*amp*flutter;
      p.xz+=air*amp*(.012+.023*after)+air*tail*.031;
      p.y+=tail*(.33+.21*sin(a));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec3 along=mat3(modelViewMatrix)*rail;
      vec2 normal=normalize(vec2(along.y,-along.x)+vec2(.0001));
      mv.xy+=normal*uv.y*width*length(modelViewMatrix[0].xyz);
      q=uv;line=vec4(edge,strength,a,stroke.z);dye=tone(stroke.x);
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec4 line;
    varying vec3 dye;
    varying vec2 q;
    void main(){
      if(line.x<-.001||line.y<.001)discard;
      float u=q.x,v=q.y,k=line.z;
      float thin=step(.5,line.w);
      float saw=step(.5,line.w)-step(1.5,line.w);
      float blade=step(1.5,line.w);
      vec2 p=vec2(12.*u-seconds*5.+k,2.1*v+.37*sin(11.*u-seconds*4.+k));
      float swirl=fbm(p);
      float fiber=fbm(p*vec2(2.1,5.6)+swirl*1.83);
      float v0=v+(.5-swirl)*(.81-.61*thin);
      float body=abs(v0);
      float halo=exp(-6.*body*body);
      float keel=exp(-body*(16.+19.*thin));
      float foamy=pow(sat(1.-abs(fiber-.53)*6.),3.);
      float stripe=pow(.5+.5*cos(v0*49.+7.*swirl+k),6.);
      float lattice=exp(-abs(body-.5)*53.)+.52*stripe;
      float mat=halo*(.36+.56*fiber+.17*stripe)+lattice*(.1+.2*blade);
      float front=exp(-abs(line.x)*45.);
      float taper=mix(.22,.071,thin);
      float cap=1.-smoothstep(.17,.48,abs(v)*(1.-smoothstep(-.012,taper,line.x)));
      float opacity=(1.-smoothstep(.59,.98,abs(v)))*line.y*cap*smoothstep(-.003,.022,line.x);
      float fuel=step(phase,hit+.06)*step(recipe,.5);
      float smoke=step(.02,dye.r-dye.b);
      float fire=fuel*smoke;
      float water=fuel*(1.-smoke);
      mat+=fire*(.78*fbm(p*2.7+seconds*4.)-.38);
      opacity*=mix(1.,.51+smoothstep(.37,.69,fiber+.23*halo),fire);
      opacity*=mix(1.,.74+.37*swirl,water);
      float shine=(.65+1.69*saw)*keel+.39*halo*foamy+.64*front*halo;
      float molten=pow(sat(1.-body),4.)*(.47+.44*sin(22.*u-seconds*10.+k));
      vec3 rgb=dye*(.58+1.17*mat+molten)+light*shine*.94;
      rgb+=light*(fire*.49*stripe*halo+water*.44*foamy*halo);
      float intensity=mix(.87,.64,smoothstep(hit,wave,phase));
      float alpha=sat(finish(mat+.72*shine))*opacity*intensity;
      gl_FragColor=vec4(rgb,alpha);
    }`),Ge=L(`
    attribute vec4 mote,mark,pulse;
    varying vec2 q;
    varying vec3 pigment;
    varying float alpha;
    void main(){
      float a=mark.y,b=mark.z,w=mark.w,x=mote.w;
      float post=step(hit-.001,pulse.x);
      float motion=sat((phase-pulse.x)/(pulse.y-pulse.x));
      float reach=mix(motion*(.38+.62*motion),motion*(2.-motion),post);
      float life=fract(seconds*(.81+.38*a)+b);
      float activeAge=sat((reach-x)*4.);
      float offset=TAU*a+seconds*.84;
      float radius=(.17+w*.38)*(.37+life*1.52)*activeAge;
      vec3 pos=mote.xyz+radius*vec3(cos(offset),sin(offset),sin(offset*2.));
      pos.y+=(mix(-.54,.72,step(.5,mark.x))-.36*post)*life*life;
      pos.xz+=.031*air*life*life;
      float fade=1.-smoothstep(pulse.z,pulse.w,phase);
      alpha=sin(3.141593*life)*fade*activeAge*smoothstep(.05,.2,pos.y);
      vec4 mv=modelViewMatrix*vec4(pos,1.);
      q=position.xy;
      mv.xy+=vec2(.042,.056)*q*(.42+.8*a)*length(modelViewMatrix[0].xyz);
      pigment=mix(tone(mark.x),light,.5*b);
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec2 q;
    varying vec3 pigment;
    varying float alpha;
    void main(){
      float r=dot(q,q);
      gl_FragColor=vec4(pigment*(.91+.48*exp(-r*13.)),sat(alpha)*exp(-r*4.));
      #include <colorspace_fragment>
    }`);function Qe(t,s){let p=[],l=Math.min(1.43,(t.density??1)**.68),m=0,T=0,n=0;return ne(t,h=>{let w=[84,66,42,27][s]+(h.texture===1?10:0),P=Math.round((h.width*1.41+.41)*[36,27,17,12][s]*l);p.push({...h,segments:w,drops:P}),m+=(w+1)*2,T+=w*6,n+=P}),{paths:p,vertices:m,indices:T,particles:n}}function Oe(t,s,p){let{paths:l,vertices:m,indices:T,particles:n}=Qe(s,p),h=new Te;function w(U,B){let Z=new ie(m*B,B);return h.setAttribute(U,Z),Z.array}let P=w("position",3),b=w("rail",3),x=w("uv",2),d=w("stroke",4),k=w("cue",4),e=m>65535?qe:Pe;h.setIndex(new e(T,1));let o=h.index.array,a=new Float32Array(n*4),i=new Float32Array(n*4),c=new Float32Array(n*4),v=0,y=0,q=0;for(let{color:U,width:B,start:Z,reach:f,hold:g,end:r,fn:z,texture:j,key:V,segments:_,drops:I}of l){let C=[Z,f,g,r],J=[U,B,j,V];for(let F=0;F<I;F++){let S=M(F*318.78+V);a.set(z(S),q),a[q+3]=S,i[q]=U,i[q+1]=M(F+V),i[q+2]=M(F+313*V),i[q+3]=B,c.set(C,q),q+=4}let G=z(0),X=G;for(let F=0;F<=_;F++){let S=F<_?z((F+1)/_):G,O=v;for(let K=-1;K<=1;K+=2)P.set(G,v*3),b[v*3]=S[0]-X[0],b[v*3+1]=S[1]-X[1],b[v*3+2]=S[2]-X[2],x[v*2]=F/_,x[v*2+1]=K,d.set(J,v*4),k.set(C,v*4),v++;F&&(o[y++]=O-2,o[y++]=O-1,o[y++]=O,o[y++]=O,o[y++]=O-1,o[y++]=O+1),X=G,G=S}}t("Counterflow",h,Ue,4);let W=se({count:n,attributes:{mote:[a,4],mark:[i,4],pulse:[c,4]}});t("Mist peeling from ribbons",W,Ge,5)}var We=L(`
    varying vec2 q;
    void main(){
      q=position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(q.x,.072,q.y,1.);
    }`,`
    varying vec2 q;
    void main(){
      float r=length(q),a=atan(q.y,q.x+.00001),u=phase-hit;
      float flow=smoothstep(.02,launch,phase)*(1.-smoothstep(hit,hit+.17,phase));
      float surge=sat(u/.28),echo=sat((phase-wave)/.26);
      float n=fbm(q*2.8+vec2(seconds*.32,-seconds*.42));
      float rough=r+(.5-n)*.34+.058*sin(a*13.);
      float rim=6.32*(1.-pow(1.-surge,2.));
      float r2=5.81*(1.-pow(1.-echo,2.));
      float w=exp(-abs(rough-rim)*8.)*(1.-surge)*step(.0,u);
      float w2=exp(-abs(rough-r2)*13.)*(1.-echo)*step(wave,phase);
      float theta=a*3.8197+n*.81+sin(7.*r+a)*.12;
      float crack=abs(fract(theta)-.5)*r;
      float cracks=exp(-crack*20.)*sat(2.1-r*.44)*step(.48,hash(vec2(floor(theta),salt)));
      float fissure=cracks*step(r,rim)*(1.-smoothstep(wave,.99,phase));
      float dance=.61+.25*cos(a*7.+phase*31.)+.14*sin(23.*a-r*7.);
      float reflection=flow*exp(-abs(rough-3.54)*1.61)*dance*.54;
      float lightPool=exp(-.51*r*r)*step(.0,u)*(1.-surge)*.89;
      float f=w+1.16*w2+fissure+reflection+lightPool;
      vec3 tint=mix(cold,hot,smoothstep(-1.,1.,q.x+sin(3.*a+seconds)));
      gl_FragColor=vec4(tint*(.64+n)+light*(w+.7*fissure+.32*w2),finish(sat(f)));
    }`),Ee=L(`
    varying vec2 q;
    varying float presence;
    void main(){
      presence=smoothstep(hit-.19,hit+.016,phase)*(1.-smoothstep(hit+.016,wave,phase));
      q=position.xy;
      vec4 mv=modelViewMatrix*vec4(center,1.);
      mv.xy+=q*length(modelViewMatrix[0].xyz)*max(.001,presence)*2.21;
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec2 q;
    varying float presence;
    void main(){
      if(presence<.009)discard;
      vec2 p=q;
      float r=length(p),a=atan(p.y,p.x+.00001);
      float rim=exp(-abs(r-.485)*123.);
      float lens=exp(-abs(r-.54)*21.);
      float swirl=fbm(vec2(8.*cos(a+6.*r+seconds),r*21.+5.*sin(a)));
      float bands=pow(.5+.5*sin(119.*r-4.*a+swirl*5.+seconds*6.),4.);
      float strength=smoothstep(.43,.5,r);
      vec3 tint=mix(hot,cold,.5+.5*cos(a-.6));
      vec3 surface=vec3(.003,.001,.012)+tint*.032*pow(2.*r,7.);
      vec3 rgb=mix(surface,tint*(.11+bands*.79)*(.45+.72*swirl)+tint*lens*1.54,strength);
      rgb+=light*rim*(1.15+.81*sin(a*3.+seconds));
      gl_FragColor=vec4(rgb,1.-smoothstep(.535,.87,r));
    }`);var Ze=`      if(kind<.5){
        float age=sat(delay/.435);
        opacity=step(0.,delay)*(1.-smoothstep(.38,1.,age));
        float r=age*(3.7+h*4.5);
        loc=center+vec3(r*cos(a),age*(5.85+8.45*b-17.8*age),r*sin(a));
        loc.xz+=air*.19*age*age;
        tilt=15.*age+4.*h;
        yaw+=b*age*8.;
        radius=.024+.129*b*b;
        height=.09+.46*h*h;
        k=step(.46,b);
        matte=step(.76,h);
      }else if(kind==1.){
        float r=(1.-u*u)*(1.+2.71*h)+.31;
        radius=.079+.215*b;
        height=1.+1.68*h;
        loc=vec3(cos(a)*r,center.y+(4.5+.69*b)*(1.-u*u)-height*.45,sin(a)*r);
        tilt=2.24+.92*b;
        loc.y+=height*.87;
        opacity=charge*(1.-burst);
      }else if(kind==2.){
        float r=idx*1.83;
        radius=.38+h*.349;
        height=(center.y+.57)*(1.02-idx*.64)*(.84+.42*b)*charge;
        loc=vec3(cos(a*6.)*r,-.15-burst*height*.75,sin(a*6.)*r);
        tilt=.61*idx+.74*burst;
        yaw=a*6.;matte=1.;k=1.;
        opacity=charge*(1.-smoothstep(wave,.94,phase));
      }else if(kind==3.){
        float z=a+seconds*2.54;
        float r=(1.-u*u)*(1.47+.89*h);
        loc=vec3(cos(z)*r,center.y+(1.-u*u)*(4.7*b+.46-center.y),sin(z)*r);
        yaw=z;tilt=1.98;
        radius=.13; height=.48+.57*h;
        opacity=charge*(1.-burst);
      }else if(kind==4.){
        loc=center+vec3(cos(a)*3.27,sin(a)*1.69,sin(a*2.)*1.16);
        height=1.76;radius=.45;tilt=a+seconds*.74;
        yaw=seconds*1.5+a;
        opacity=charge*(1.-smoothstep(hit,wave+.19,phase));k=step(.5,idx);
      }else if(kind==5.){
        float r=.25+.9*h;
        radius=.145+b*.329;
        float grow=smoothstep(hit+idx*.042,wave+.09,phase);
        height=grow*(2.68+2.18*b);
        loc=vec3(r*cos(a*7.),.045,r*sin(a*7.));
        yaw=a*7.;tilt=1.14*h;
        opacity=grow*(1.-smoothstep(.76,.985,phase));
      }else{
        loc=center;
        yaw=a+seconds;
        height=burst*(1.16+.86*b);
        tilt=a*2.+seconds;
        radius=.48+.44*h;k=step(.5,idx);
        opacity=burst*(1.-smoothstep(.74,.97,phase));
      }
      vec3 v=position;`,Ne=L(`
    attribute vec4 info;
    varying vec3 n,col,l;
    varying float matte,opacity;
    void main(){
      float kind=info.x,idx=info.y,h=info.z,b=info.w;
      float a=idx*TAU;
      float u=sat((phase-launch)/(hit-launch));
      float charge=smoothstep(0.,launch,phase),burst=smoothstep(hit,wave+.09,phase);
      float radius=.17,height=1.,tilt=0.,yaw=a;
      float k=.0;
      float delay=phase-hit;
      vec3 loc=vec3(0.);
      matte=0.;opacity=1.;
${Ze}
      if(kind==4.||kind==6.)v.y-=.5;
      v*=vec3(radius,height,radius)*max(.001,opacity);
      vec3 normalV=normal;
      v.xy=rot(tilt)*v.xy;normalV.xy=rot(tilt)*normalV.xy;
      v.xz=rot(yaw)*v.xz;normalV.xz=rot(yaw)*normalV.xz;
      v+=loc;
      opacity*=smoothstep(-.14,.11,v.y);
      n=normalize(normalMatrix*normalV);
      col=tone(k);l=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
    }`,`
    varying vec3 n,col,l;
    varying float matte,opacity;
    void main(){
      if(opacity<.012)discard;
      float edge=pow(1.-abs(n.z),2.6);
      float spec=pow(max(0.,dot(n,normalize(vec3(-.3,.52,.76)))),12.);
      float f=fbm(l.xy*vec2(3.6,6.45)+l.z);
      float vein=exp(-abs(f-.5)*41.);
      float hotEdge=.12+.84*pow(sat(l.y),5.)+.16*vein+spec*.88;
      vec3 crystal=col*(.14+.34*f+edge*.49)+light*(.67*hotEdge+.24*edge);
      vec3 rock=vec3(.061,.047,.046)*(.45+.93*f+.76*n.y)+col*(.29*edge+.66*vein*pow(l.y,2.));
      gl_FragColor=vec4(mix(crystal,rock,matte),sat(opacity));
      #include <colorspace_fragment>
    }`);var et=`      float a=TAU*h;
      vec3 loc=center;
      vec2 size=vec2(0.);
      float intensity=0.,angle=0.;
      q=position.xy;
      float t=phase-hit,d=phase-wave;
      float energy=smoothstep(.03,launch,phase);
      float reach=sat((phase-launch)/(hit-launch));
      dye=tone(step(.5,c));
      if(type<4.5){
        float age=type<2.5?t:d;
        float z=sat(age/.115);
        intensity=(1.-z)*(1.-z)*step(0.,age);
        dye=light;
        if(type==1.||type==3.){
          size=vec2((1.66+z)*1.46);
          intensity*=type==1.?.91:.39;
        }else{
          size=vec2(6.7+z*2.,.09+z*.13);
          angle=type==2.?-.12:.31;
        }
      }else if(type<5.5){
        float age=sat((t-.085*b)/.385);
        intensity=smoothstep(.0,.13,age)*(1.-smoothstep(.18,.92,age));
        float r=(.25+age*3.93)*c;
        loc+=vec3(cos(a)*r,age*(1.72+b*3.55),sin(a)*r);
        loc.xz+=air*age*.24;
        size=vec2(.35+age*1.45)*(.68+.74*h);
        angle=a+age*1.35;
        dye=mix(dye,light,.53);
        intensity*=reaction==0.?.25:.14;
      }else if(type<6.5){
        float r=(1.-reach*reach)*(1.76+2.55*b);
        float z=a+seconds*1.05;
        loc+=vec3(cos(z)*r,(c-.5)*3.78*(1.-reach),sin(z)*r);
        loc.y=max(.092,loc.y);
        intensity=energy*(1.-smoothstep(-.095,.015,t))*.53;
        size=vec2(.037+.041*b);
        angle=z;
      }else{
        float lag=c>.73?d:t;
        float u=sat((lag-h*.032)/.394);
        float gravity=(9.+b*6.);
        float r=u*(2.88+8.97*c);
        float height=u*(2.72+b*12.7-u*gravity);
        if(reaction==4.)height=height*.4;
        if(reaction==3.)a+=u*6.;
        loc+=vec3(cos(a)*r,height,sin(a)*r);
        loc.xz+=air*u*u*.19;
        intensity=(1.-smoothstep(.28,1.,u))*step(.001,u)*smoothstep(.03,.24,loc.y);
        size=vec2(.05+.172*pow(c,3.),.012+.027*b)*(1.21-.56*u);
        angle=atan((2.72+12.7*b-2.*u*gravity),cos(a)*(2.88+c*8.97)+.0001);
      }`,He=L(`
    attribute vec4 info;
    varying vec4 style;
    varying vec3 dye;
    varying vec2 q;
    void main(){
      float type=info.x,h=info.y,b=info.z,c=info.w;
${et}
      vec4 mv=modelViewMatrix*vec4(loc,1.);
      mv.xy+=rot(-angle)*(size*q)*length(modelViewMatrix[0].xyz);
      style=vec4(type,intensity,b,c);
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec4 style;
    varying vec3 dye;
    varying vec2 q;
    void main(){
      if(style.y<.001)discard;
      float type=style.x,r=dot(q,q),k=style.y;
      vec3 col=dye;
      if(type<4.5){
        k*=.98*exp(-r*4.)+1.24*exp(-r*34.);
        col*=1.63;
      }else if(type<5.5){
        float n=fbm(q*2.7+style.z*25.+vec2(0.,seconds*.4));
        k*=smoothstep(.18,.83,n)*(1.-smoothstep(.07,.87,r));
        col*=.81;
      }else if(type<6.5){
        float spark=exp(-19.*min(abs(q.x),abs(q.y)));
        k*=exp(-r*12.)+spark*(1.-sat(r))*.63;
      }else{
        k*=exp(-r*3.);
        col+=light*exp(-r*19.)*2.;
      }
      gl_FragColor=vec4(col,finish(k));
    }`);function tt(t){let s=new de(16,16);t("Reflected pressure",s,We,1)}function ot(t,s,p){let l=s.sourceMotion,m=s.reaction,T=[],n=(b,x,d)=>[Math.cos(b*Math.PI/3)*x,d,Math.sin(b*Math.PI/3)*x];for(let b=0;b<6;b++){let x=n(b,.74,0),d=n(b+1,.74,0),k=n(b,1,.68+M(b)*.15),e=n(b+1,1,.68+M((b+1)%6)*.15);T.push(...x,...k,...e,...x,...e,...d,...k,.16,1,.06,...e,...d,0,0,0,...x)}let h=new Ve;h.setAttribute("position",new ie(T,3)),h.computeVertexNormals();let w=[];function P(b,x){for(let d=0;d<x;d++)w.push(b,d/x,M(d+b*43+(s.seed??s.id)),M(47*(d+b)+(s.seed??s.id)*.6))}l===1&&P(1,13),l===2&&P(2,17),l===3&&P(3,18),l===6&&P(4,6),m===1&&P(5,25),m===6&&P(6,8),P(0,Math.floor([93,64,43,32][p]*Math.min(1.45,s.density??1))),h.setAttribute("info",new Ce(new Float32Array(w),4)),h.instanceCount=w.length/4,t("Faults and shards",h,Ne,3,{blending:pe,depthWrite:!0})}function at(t,s,p){let l=Math.min(1.7,(s.density??1)**.7),m=Math.max(43,Math.floor([863,592,390,235][p]*l)),T=new Float32Array(m*4);for(let h=0;h<m;h++){let w=h+.18*(s.seed??s.id);T[h*4]=h<4?h+1:h<m*.136?5:h<m*.29?6:7,T[h*4+1]=M(w),T[h*4+2]=M(w*4.6971),T[h*4+3]=M(w*1.3812+3)}let n=se({count:m,attributes:{info:[T,4]}});t("Bloom, vapour and ballistic embers",n,He,6)}function it(t){t("Event horizon",new de(2,2),Ee,7,{blending:pe})}function Le(t,s){let p=k=>({value:k}),l=Math.max(0,Math.min(3,s.lod|0)),[m,T,n]=s.colors.map(k=>new Me(k)),{launch:h,hit:w,wave:P,focus:b}=s.cine,x={seconds:p(0),phase:p(0),launch:p(h),hit:p(w),wave:p(P),hot:p(T),cold:p(m),light:p(n),center:p(new ze(...b)),air:p(new ke),salt:p(s.seed??s.id),chaos:p(s.turbulence??1),look:p({cinematic:0,natural:1,stylized:2,toon:3}[s.style]??0),recipe:p(s.sourceMotion),reaction:p(s.reaction)};function d(k,e,o,a,{blending:i=we,depthWrite:c=!1}={}){let v=je({uniforms:x,chunks:["sat","rot","hash21_g","noise2d","fbm3"],...o,transparent:!0,blending:i,depthWrite:c,side:xe,forceSinglePass:!0}),y=new Ae(e,v);y.name=k,y.renderOrder=a,y.frustumCulled=!1,t.add(y)}return tt(d),ot(d,s,l),Oe(d,s,l),at(d,s,l),s.reaction===7&&it(d),(k,e=0,o=0)=>{x.seconds.value=k,x.phase.value=Math.min(1,k/s.duration),x.air.value.set(e,o)}}var Bt=be({key:"conflux",kinds:[ye({kind:"conflux",render:Le,flat:Se})]});export{Bt as default};
