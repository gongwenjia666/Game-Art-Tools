import{a,b as t}from"./chunk-FPQSOPM6.js";var x=`
    if(kind==6.){
      // A discharge conducts between the hot cores. After contact the
      // endpoints cling to the corresponding craters and fade together.
      vec3 start=heads[0].xyz,end=h.xyz;
      start.y=max(.17,start.y);end.y=max(.17,end.y);
      if(i==0){
        float turn=q*1.57+floor(clock*6.)*1.72;
        end+=vec3(cos(turn),sin(turn),sin(2.*turn))*(2.14+random);
        end.y=max(.18,end.y);
      }
      vec3 d=normalize(end-start+vec3(.0001));
      vec3 side=normalize(cross(d,vec3(.002,.003,1.)));
      float j=floor(clock*17.)+q*7.;
      float bolt=hash(vec2(u,j))-.5;
      float chaos=sin(u*14.+j)*.148+sin(u*36.+j*3.)*.087+.274*bolt;
      float envelope=sin(PI*u);
      anchor=mix(start,end,u);
      offset=side*((chaos+.15*q)*envelope+.072*v)+vec3(0.,age*.44*envelope,0.);
      activeLight=(.31+.93*hash(vec2(j,seed)))*(1.-smoothstep(.056,.73,age));
    }
`.trim(),y=`
    if(kind==5.){
      float angle=a+1.5*u-clock;
      float r=rad*(1.94+.17*v)+random*.24;
      offset=vec3(r*cos(angle),r*.42*cos(angle),r*sin(angle));
      if(root.z>=.0){
        anchor.y=.24+age*.64;
        float radius=rad*(.8+age*2.32+.074*v);
        offset=vec3(cos(angle)*radius,q*.082,sin(angle)*radius);
        activeLight=1.-smoothstep(.61,1.92,age);
      }
    }else{
      float r=rad*(.42+.86*sin(PI*u)+.087*v);
      offset=vec3(r*cos(theta),rad*(-1.61+u*2.4),r*sin(theta));
      if(root.z>=.0){
        anchor.y=.01;
        float radius=rad*(.26+u*u*1.06+.069*v);
        float turn=a+u+clock;
        offset=vec3(cos(turn)*radius,u*rad*(3.46+random*6.41)*smoothstep(.0,.37,age),sin(turn)*radius);
        activeLight=1.-smoothstep(.34,1.37,age);
      }
    }
`.trim(),i=[`attribute vec2 form;
  varying vec4 ridge;
  void main(){
    int i=int(form.x);
    vec4 h=heads[i],root=roots[i];
    float q=form.y,a=q*2.3999,u=uv.x,v=uv.y*2.-1.,age=max(.0,root.z);
    float random=hash(vec2(seed,q+float(i))),theta=a+clock*.79;
    vec3 anchor=h.xyz,offset=vec3(0.);
    float activeLight=h.w,rad=root.w;
    ${x}
    else if(kind==1.){
      float h0=.17+random*2.2;
      float k=.31+.42*random;
      float width=(1.-u*u)*.27;
      float w=rad*(1.12-.49*u+width*v);
      offset=vec3(cos(theta)*w,(h0*u-.37)*rad,sin(theta)*w);
      if(root.z>=.0){
        anchor.y=.14;
        activeLight=smoothstep(.04,.41,age)*(1.-smoothstep(1.48,2.77,age));
        float r=(1.03+u*1.7+.23*v*(1.-u))*rad;
        offset=vec3(cos(a)*r,u*rad*(1.2+random*3.47),sin(a)*r);
        offset.y*=smoothstep(.0,.51,age);
      }
    }else if(kind==3.){
      float lengthScale=1.36+(q+.3*v)*.099;
      float angle=a+u*(1.19+2.7*random)+clock*(.85+1.6*random);
      float rr=rad*(lengthScale-.32*u);
      offset=vec3(cos(angle)*rr,.25*rr*sin(2.*angle),sin(angle)*rr);
      offset.xy=rot(.29+sin(clock*.65)*.22)*offset.xy;
      if(root.z>=0.){
        anchor.y=.42+1.82*smoothstep(.0,.64,age);
        offset*=smoothstep(.0,.37,age)*1.43;
        activeLight=(1.-smoothstep(1.04,2.67,age));
      }
    }else ${y}
    ridge=vec4(u,v,random,activeLight);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(anchor+offset,1.);
  }`,`varying vec4 ridge;
  void main(){
    float u=ridge.x,v=ridge.y;
    float energy=sin(PI*u);
    float k=exp(-abs(v)*5.);
    vec3 col=mix(ink,gold,ridge.z)+white*k;
    float alpha=(.19+.81*k)*energy;
    if(kind==1.){
      col=gold*(.51+.28*sign(v))+white*(.47*u+.74*pow(abs(v),11.));
      alpha=.44;
    }
    if(kind==6.)alpha=(.14+1.32*k)*pow(max(.0,energy),.36);
    if(kind==3.)alpha*=.26+.54*abs(sin(29.*u-clock));
    if(kind==5.)alpha*=.79+.41*sin(41.*u);
    gl_FragColor=vec4(grade(col),max(0.,alpha*ridge.w)); FINAL
  }`];var r=[`varying vec2 view;
  uniform float showSky;
  void main(){
    if(showSky<.5){gl_Position=vec4(0.,0.,2.,1.);return;}
    view=position.xy*vec2(projectionMatrix[1][1]/projectionMatrix[0][0],1.);
    gl_Position=vec4(position.xy,.99999,1.);
  }`,`varying vec2 view;
  float stars(vec2 p,float freq,float density){
    vec2 g=p*freq,i=floor(g),r=fract(g);
    float n=hash(i),v=hash(i+.3);
    vec2 d=r-vec2(.15+.7*v,.15+.7*hash(i+.7));
    float size=length(d)*freq;
    return step(density,n)*(1.15+.93*sin(v*82.+clock*1.6))*exp(-size*size*.34)*(.14+.97*v);
  }
  void main(){
    vec2 p=view;
    p=rot(.116+.082*smoothstep(.04,.31,phase))*p;
    p.x-=phase*.52-.065;
    float h=p.y+.27+.091*p.x*p.x-1.6*smoothstep(launch-.03,launch+.18,phase);
    vec2 uv=vec2(p.x,p.y+.13*phase);
    float starscape=stars(uv,17.,.966)+stars(uv,43.,.911)*.94;
    float dust=cloud(uv*1.45+5.)*.9+cloud(uv*5.)*.3;
    float g=exp(-3.8*abs(uv.y-.64*uv.x-.52+dust*.42));
    vec3 rgb=vec3(.001,.002,.009)+vec3(.031,.055,.13)*(dust*dust)*g;
    rgb+=vec3(.59,.78,1.)*starscape+vec3(.11,.25,.6)*exp(-h*h*83.);
    vec2 water=vec2(p.x*3.1,-sqrt(max(.0,-h))*6.);
    water.x+=.7*water.y+.12*clock;
    float c1=cloud(water*.51),c2=cloud(water*1.8+c1),c3=cloud(water*5.2-c2);
    float bank=smoothstep(.39,.73,c1*.46+c2*.32+c3*.24);
    float coast=cloud(water*.82-28.);
    float night=1.-smoothstep(-2.,1.61,p.x+h);
    vec3 ground=mix(vec3(.002,.021,.063),vec3(.041,.15,.25),coast);
    vec3 earth=mix(ground,vec3(.53,.69,.79),bank*.82);
    earth*=.044+.86*night;
    earth+=vec3(.55,.21,.03)*step(.81,cloud(water*9.))*smoothstep(.66,.93,coast)*(1.-bank)*(1.-night);
    rgb=mix(rgb,earth*(.67+.27*exp(h*1.9)),1.-smoothstep(-.008,.009,h));
    rgb+=vec3(.024,.23,.71)*exp(-abs(h)*13.)+vec3(.21,.76,1.)*exp(-abs(h)*74.);
    vec2 q=vec2(p.x+1.09,h-.041);
    float d=length(q);
    rgb+=vec3(1.,.51,.19)*(.106/(.029+d*d*5.)+.52*exp(-abs(q.y)*87.-abs(q.x)*1.61));
    rgb+=vec3(2.,2.,1.7)*(1.-smoothstep(.036,.054,d));
    rgb+=vec3(.12,.27,.54)*smoothstep(launch-.01,launch+.1,phase);
    gl_FragColor=vec4(grade(rgb),1.-smoothstep(launch+.024,launch+.162,phase)); FINAL
  }`];var s=[`attribute float body;
  varying vec2 ground;
  varying vec4 source;
  void main(){
    source=roots[int(body)];
    if(source.z<0.){gl_Position=vec4(0.,0.,2.,1.);return;}
    ground=position.xy*10.;
    vec3 pos=vec3(source.x+ground.x*source.w,.082,source.y+ground.y*source.w);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
  }`,`varying vec2 ground;
  varying vec4 source;
  void main(){
    float age=source.z;
    float r=length(ground),a=atan(ground.y,ground.x+.0001);
    float n=cloud(ground*1.52),fine=cloud(ground*15.);
    float wall=r+.41*n+.14*fine;
    float wave=1.86*sqrt(age)+age*3.86;
    float fade=(1.-smoothstep(.88,.998,phase))*(1.-smoothstep(8.7,9.94,r));
    float size=1.-smoothstep(1.33,2.4,wall);
    float rim=exp(-abs(wall-2.)*5.);
    float channel=fract(5.41*a+.43*n+.28*fine+.42*sin(a*8.+r*.91));
    float crack=exp(-abs(channel-.5)*53.)*(.25+.75*cloud(ground*1.7));
    float pulse=exp(-abs(r-wave+.24*n)*8.)*(1.-smoothstep(.49,1.66,age));
    float echo=exp(-abs(r-.84*wave-.15*n)*20.)*(1.-smoothstep(.34,1.2,age));
    float heatLoss=exp(-age*.84);
    float radial=1.-smoothstep(.3,5.1,r+n);
    float shine=heatLoss*(.29*radial+2.2*rim+crack*radial*8.);
    float flare=max(0.,2.46-r*.32)*exp(-6.*age);
    vec3 col=vec3(.024,.012,.014)*fine+ink*(heatLoss*size*.64+shine*.62)+gold*(shine*shine*.53+flare);
    col+=pulse*(gold*1.86+white*.42)+white*echo*1.16;
    float alpha=sat(size+.87*rim+crack*radial*4.+pulse+echo+flare+.36*radial*heatLoss);
    alpha*=1.-smoothstep(wave,wave+1.6,wall);
    if(alpha<.006)discard;
    gl_FragColor=vec4(grade(col),alpha*fade); FINAL
  }`],c=[`attribute vec2 form;
  varying vec4 attr;
  void main(){
    vec4 root=roots[int(form.x)];
    if(root.z<0.){gl_Position=vec4(0.,0.,2.,1.);return;}
    float age=max(0.,root.z),j=form.y;
    float v=uv.y*2.-1.,a=uv.x*TAU;
    float u=sin(a*19.+sin(a*8.))*.039+.019*sin(a*42.+age*4.);
    float life=step(0.,root.z)*(1.-smoothstep(.89,.998,phase));
    vec3 pos=vec3(root.x,.04,root.y);
    float rad=1.86*sqrt(age)+age*3.86;
    if(j<3.){
      // Three thin fronts with varying curvature and ionization.
      float bend=(j-.76)*.071;
      float radius=(rad*(1.+bend)+u+v*.086)*root.w;
      pos+=vec3(cos(a)*radius,.21+(.13+u)*j+u,sin(a)*radius);
      life*=(1.-smoothstep(.46,1.55,age))*(1.-.18*j);
    }else if(j<8.){
      // Crown sheets reach their apex and fold back into the pressure front.
      float reach=sat(age*3.1),f=uv.y;
      float height=kind==7.?7.:kind==1.?4.:3.52;
      float k=.22+.68*pow(.5+.5*sin(a*(7.+j)+j*2.+u*12.),3.);
      float y=f*height*reach*k*(1.-smoothstep(.29,1.19,age));
      float rr=(.38+reach*(.24*j+.23)+f*(.92+u+sin(a*4.+j)*.63))*root.w;
      pos+=vec3(rr*cos(a),y*root.w,rr*sin(a));
      life*=1.-smoothstep(.22,.96,age);
    }else{
      // Ballistic threads of displaced mantle or a fluted wall of ice.
      float x=uv.x;
      float A=j*2.399963,rand=hash(vec2(j,seed));
      float h=max(.0,age-.16*rand);
      float tm=mix(max(0.,h-.24),h,x);
      float radius=tm*(2.5+rand*5.)+.17;
      float y=tm*(5.2+5.9*hash(vec2(j+.5,seed)))-7.62*tm*tm;
      float wid=(.011+.028*rand)*sin(x*PI);
      if(kind==1.){
        radius=.31+x*(.8+1.8*rand)*sat(age*4.);
        y=x*(1.55+3.46*hash(vec2(j,seed+7.)))*sat(age*4.);
        wid=.18*(1.-x*x);
      }else if(kind==3.){
        A+=x*5.+age*6.;
        radius=(1.-x)*min(4.5,age*9.);
        y=1.18*sin(PI*x)+.46;
        wid=.032;
      }else if(kind==7.){
        y*=1.53;radius*=.48;
      }
      pos+=vec3(radius*cos(A)-wid*v*sin(A),max(.0,y),radius*sin(A)+wid*v*cos(A))*root.w;
      life*=(1.-smoothstep(kind==1.?1.1:.7,kind==1.?2.3:1.55,age))*smoothstep(.02,.17,y)*smoothstep(.0,.06,h);
    }
    attr=vec4(uv,life,j);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
  }`,`varying vec4 attr;
  void main(){
    float u=attr.x,v=attr.y,a=attr.z,j=attr.w;
    if(a<.003)discard;
    float z=abs(2.*v-1.);
    vec3 c;
    if(j<3.){
      c=gold*1.32+white*.91;
      a*=exp(-z*z*3.9)*(.54+.68*sin(u*133.+j)*sin(u*173.+clock));
    }else if(j<8.){
      float n=cloud(vec2(u*62.,v*3.-clock*4.)+j);
      c=ink+gold*(.29+n)+white*.23;
      a*=.69*(1.-v)*smoothstep(.25,.68,n)*sin(2.31*v+.72);
    }else{
      c=gold*.88+white*(u*u*.82+.16)+ink*.73;
      a*=exp(-z*2.)*smoothstep(.0,.92,u+.14);
      if(kind==1.)a=.57*attr.z*(.21+z*z+v*.34);
    }
    gl_FragColor=vec4(grade(c),max(0.,a)); FINAL
  }`],l=[`attribute vec4 mote;
  varying vec4 smokeParams;
  varying float life;
  void main(){
    int i=int(mote.x);
    vec4 root=roots[i];
    float q=mote.y,b=mote.z,c=mote.w,a=q*TAU;
    bool skirt=b<.32;
    float delay=skirt?.17*c:.04+.32*c;
    float age=max(0.,root.z-delay),f=sat(age/2.57);
    float heat=exp(-age*(1.85+1.92*q));
    float rr=(1.-exp(-age*3.))*(.21+b*2.47)+.34*f;
    float rise=age*(3.92-.67*age)*(.48+.69*c);
    if(b>.32&&b<.48){rr*=.34;rise*=.15+1.8*(b-.32);}
    if(kind==7.){rr*=.56;rise*=1.38;}
    if(kind==3.){rr=4.*(1.-sat(age*.67));rise*=.5;a+=age*3.;}
    if(skirt){
      rr=(1.61*sqrt(age)+3.36*age)*(.8+.24*c);
      rise=.13+age*(.18+.65*b);
    }
    vec3 p=vec3(root.x,.12,root.y)+vec3(rr*cos(a),rise,rr*sin(a))*root.w;
    p.xz+=wind*age*age*(.036+.052*c);
    float rad=(.33+1.82*sqrt(age))*(.54+.64*q)*root.w*(skirt?.77:1.);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    mv.xy+=rot(13.*b+.51*age)*(position.xy*rad)*length(modelViewMatrix[0].xyz);
    smokeParams=vec4(uv,heat,c+age*.061);
    life=smoothstep(.0,.087,age)*(1.-smoothstep(skirt?.64:1.1,skirt?1.86:3.26,age))*(1.-smoothstep(.87,.998,phase));
    gl_Position=projectionMatrix*mv;
  }`,`varying vec4 smokeParams;
  varying float life;
  void main(){
    if(life<.001)discard;
    vec2 p=smokeParams.xy*2.-1.;
    float d=dot(p,p);
    if(d>1.)discard;
    float heat=smokeParams.z;
    vec2 uv=p*2.+smokeParams.w*11.;
    float shape=cloud(uv+cloud(uv*1.5+clock*.16));
    float detail=cloud(uv*3.7+shape*1.21);
    float n=.66*shape+.34*detail;
    float alpha=smoothstep(.01,.65,1.-d+n*1.03-.62)*(1.-d*.83);
    float light=sat(.74*shape+.28*detail+.36*p.y);
    vec3 soot=mix(vec3(.029,.025,.039),vec3(.19,.178,.184),light*light);
    vec3 flame=ink*(.16+1.55*n)+gold*(.6+n*n*4.)+white*pow(sat(n),3.)*3.1;
    vec3 col=soot+flame*heat*(1.+heat*1.4)+ink*.26*light*sqrt(heat);
    gl_FragColor=vec4(grade(col),alpha*life*.82); FINAL
  }`];var n=[`attribute vec4 mote;
  varying vec4 glyph;
  varying float heatValue;
  void main(){
    int i=int(mote.x);
    vec4 head=heads[i],root=roots[i];
    float q=mote.y,b=mote.z,c=mote.w,a=q*TAU;
    vec3 dir=normalize(tails[i].xyz);
    vec3 e=normalize(cross(dir,vec3(0.,0.,1.))),z=cross(dir,e);
    vec3 p=head.xyz,velocity=dir;
    float size=0.,life=0.,stroke=0.,type=0.;
    if(root.z<0.){
      float age=fract(clock*(.44+b*1.72)+c);
      float cap=.69+b*.45;
      vec3 radial=cos(a)*e+sin(a)*z;
      float reach=age*(3.3+6.6*b)*mix(.27,1.,heat);
      p+=root.w*(radial*(cap+age*(.46+b*1.06))-dir*(reach-.38));
      p.xz+=wind*.041*age*age;
      size=root.w*(.019+.061*c*c);
      life=head.w*sat(sin(PI*age)*5.)*(1.-age)*(.08+.92*heat);
      stroke=(.13+.44*b*b)*heat;
      if(c>.91){size*=1.8;stroke=.0;type=1.;}
      heatValue=1.-age;
    }else{
      float age=max(0.,root.z-c*.17);
      float speed=1.84+7.86*b;
      velocity=vec3(speed*cos(a),3.+10.36*c*c,speed*sin(a));
      if(kind==7.){velocity.xz*=.59;velocity.y*=1.32;}
      if(kind==3.){a+=age*3.4;velocity.xz=vec2(cos(a),sin(a))*(6.-4.2*age);}
      p=vec3(root.x,.12,root.y)+velocity*age*root.w;
      p.xz+=wind*.065*age*age;
      p.y-=7.61*age*age*root.w;
      velocity.y-=15.22*age;
      size=(.021+.075*q*q)*root.w;
      life=smoothstep(.0,.076,age)*smoothstep(.0,.24,p.y)*(1.-smoothstep(.86,.99,phase));
      stroke=.061*length(velocity)*(.24+.67*b);
      heatValue=exp(-age*1.52);
      if(b>.842){size*=2.9;stroke=0.;type=1.;}
    }
    vec4 mv=modelViewMatrix*vec4(p,1.);
    vec2 d=(mat3(modelViewMatrix)*velocity).xy;
    float theta=atan(d.y,d.x+.0001);
    if(type>.5)theta+=clock*(4.+12.*b);
    mv.xy+=rot(theta)*(position.xy*vec2(stroke+size,size))*length(modelViewMatrix[0].xyz);
    glyph=vec4(uv,life,type);
    gl_Position=projectionMatrix*mv;
  }`,`varying vec4 glyph;
  varying float heatValue;
  void main(){
    if(glyph.z<.002)discard;
    vec2 p=glyph.xy*2.-1.;
    float d=length(p);
    vec3 col;
    float a=glyph.z;
    if(glyph.w<.5){
      col=mix(ink*1.71+gold*.58,white*2.7+gold,heatValue);
      a*=exp(-p.y*p.y*5.)*(1.-smoothstep(.19,1.,d));
    }else{
      float k=max(length(p*vec2(.7,1.)),max(abs(p.y+p.x*.39),abs(p.x-p.y*.27)*.73));
      if(k>.63)discard;
      col=vec3(.039,.025,.02)+heatValue*(ink*.32+gold*1.92*smoothstep(.38,.62,k));
      col+=vec3(.068,.086,.128)*step(.15,p.x+p.y);
    }
    gl_FragColor=vec4(grade(col),a); FINAL
  }`],d=[`attribute float body;
  varying vec4 shape;
  void main(){
    int i=int(body);
    vec4 head=heads[i],root=roots[i];
    float age=root.z;
    vec3 p=age<.0?head.xyz:vec3(root.x,.68*root.w,root.y);
    vec4 center=modelViewMatrix*vec4(p,1.);
    float size=age<.0?3.9:7.6+7.3*sat(age*4.);
    center.xy+=position.xy*size*root.w*length(modelViewMatrix[0].xyz);
    shape=vec4(uv,age,head.w);
    gl_Position=projectionMatrix*center;
  }`,`varying vec4 shape;
  void main(){
    vec2 p=shape.xy*2.-1.;
    float d=length(p),age=shape.z;
    vec3 col;
    if(age<0.){
      float intensity=.056*exp(-5.*d*d)+.088*exp(-abs(d-.52)*7.);
      col=(ink*.72+gold*.79)*intensity*(.28+1.91*heat)*shape.w;
      if(kind==3.)col*=smoothstep(.38,.51,d);
    }else{
      float flare=exp(-age*7.9);
      float beam=exp(-abs(p.y)*93.-p.x*p.x*5.);
      float rays=pow(abs(cos(atan(p.y,p.x+.0001)*7.)),24.)*exp(-d*7.);
      col=(white*exp(-d*d*22.)*5.7+gold*exp(-d*d*4.)*2.+white*beam*3.+gold*rays*1.71)*flare;
      col+=ink*exp(-age*1.86-d*d*3.)*.86;
    }
    gl_FragColor=vec4(grade(col),1.-smoothstep(.69,1.,d)); FINAL
  }`];var v=`
  uniform vec3 ink,gold,white;
  uniform vec4 heads[9],roots[9],tails[9];
  uniform vec2 wind;
  uniform float clock,phase,launch,seed,heat,kind,look,detail,swirl;
  const float TAU=6.28318530718,PI=3.14159265359;
  float noise2(vec2 p){
    vec2 i=floor(p),u=fract(p);u*=u*(3.-2.*u);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);
  }
  float cloud(vec2 p){
    mat2 w=mat2(1.58,1.31,-1.31,1.58);
    float v=.56*noise2(p);p=w*p+.71;
    v+=.26*noise2(p);p=w*p-1.11;
    v+=.124*noise2(p);
    if(detail>.5)v+=.056*noise2(w*p);
    return v;
  }
  vec3 grade(vec3 col){
    if(look==1.)return .85*mix(col,vec3(dot(col,vec3(.26,.64,.1))),.16);
    if(look==2.)return col*1.12;
    if(look==3.)return floor(col*7.+.44)/7.;
    return col;
  }
`;function e(f,o,h,p=!1,g=!1){let m=v+o[0],u=v+o[1].replace("FINAL","");return{label:f,vertex:m,fragment:u,order:h,add:p,write:g}}var M=e("Orbital horizon",r,-1),_=e("Ablating mantle",a,6,!1,!0),I=e("Mach sheath",t,3,!0),V=e("Impact glass",s,1),F=e("Pressure front",c,5,!0),C=e("Elemental corona",i,6,!0),N=e("Turbulent cloud",l,4),T=e("Ejecta",n,6),S=e("Air glow",d,7,!0);export{M as a,_ as b,I as c,V as d,F as e,C as f,N as g,T as h,S as i};
