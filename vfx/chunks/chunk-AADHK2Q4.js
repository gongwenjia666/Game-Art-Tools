import{c as C}from"./chunk-XORA44DK.js";import{J as I}from"./chunk-2IJQVXZP.js";import{D as Y,O as A,da as B,f as O,fa as H,p as U,v as X}from"./chunk-NWZ6C47M.js";import{a as G}from"./chunk-Z6D47EXR.js";var{sin:j,cos:$,abs:D,PI:K}=Math,rt=[W,ct,W,nt,lt,ft,P,P,E,E,pt,dt,_,_,_,P,J,ut,J,Z];function Q(e,t){(rt[e]??Z)(t,e)}function W({oval:e,bar:t,groove:a},o){if(e(-.014,.204,.204,.245,-.077),t(-.013,.185,.021,-.085,.186,{tip:.139}),t(.023,-.247,.026,-.314,.134,{tip:.133}),o){t(-.014,.258,-.08,.45,.171,{tip:.025});for(let s=0;s<6;s++){let i=.32-.085*s;a(-.22,i,0,i+.031,.009),a(0,i+.031,.23,i,.009)}for(let s of[-1,1]){for(let i=0;i<4;i++)e(s*.156,.285-i*.079,.015,.015,0,{cut:!0});a(.025,-.158,.02+s*.132,-.37,.014)}e(.02,-.308,.034,.034,0,{cut:!0})}else{for(let s of[-1,1]){for(let i=0;i<4;i++)a(-.01,.324-i*.096,s*.214,.404-i*.096,.014);a(.01+s*.091,-.064,.01+s*.142,.38,.012),a(.024,-.241,.026+s*.148,-.184,.011),a(.025,-.36,.026+s*.147,-.292,.011)}a(-.2,-.08,.18,-.116,.028);for(let s=0;s<7;s++)t(-.083+s*.035,-.391,0+s*.019-.04,-.432,.018,{tip:.011,pressure:.64})}}function ct({oval:e,groove:t}){e(.017,-.283,.124,.163,.03),e(.092,-.088,.077,.219,.16,{pressure:.92}),e(-.012,.12,.213,.127,-.25),e(-.12,.071,.087,.1,-.28);let a=[[-.158,.339,.068,.096],[-.045,.35,.043,.071],[.048,.322,.042,.062],[.13,.278,.037,.054],[.196,.223,.032,.046]];for(let[o,s,i,r]of a)e(o,s,i,r,.21-o*.98);t(.024,-.215,.13,-.166,.007)}function nt({oval:e,bar:t,chain:a}){e(.015,-.358,.093,.083,.05),e(.022,-.221,.067,.053,.17),e(-.064,-.212,.037,.059,.18);for(let o=0;o<5;o++){let s=o*.085-.168,i=.16-.018*o+.035*j(o*.88);t(s*.72,-.16,s,i-.057,.023,{tip:.011,pressure:.8}),e(s,i,.031,.035),a(s,i+.046,s+.028*o-.053,i+.286-o*.023,.025-o*.002)}}function lt({oval:e,bar:t}){for(let a=0;a<29;a++){let o=K*a/28;e(.315*$(o),.34*j(o)+.045,.064,.065)}for(let a of[-1,1]){t(a*.314,.051,a*.243,-.299,.065,{tip:.057}),t(a*.249,-.314,a*.184,-.326,.056,{tip:.046});for(let o=0;o<3;o++)e(a*(.295-o*.018),-.045-.089*o,.018,.025,0,{cut:!0});for(let o=0;o<3;o++){let s=.34+o*.389;e(.309*a*$(s),.344*j(s)+.045,.018,.023,a*s,{cut:!0})}}t(-.084,.405,.084,.405,.024)}function ft({oval:e,bar:t,groove:a}){e(0,.01,.341,.387),e(0,-.041,.277,.356,0,{cut:!0}),e(0,.057,.257,.244,0,{pressure:.42});for(let o of[-1,1])t(.136*o,-.312,.005*o,.127,.072,{tip:.032,pressure:.92}),e(.23*o,-.26,.072,.111,o*.32),a(.195*o,-.38,.075*o,.152,.022);a(.001,-.335,0,-.143,.016)}function P({oval:e,bar:t,groove:a,claw:o},s){let i=s===6,r=s===15;for(let n of[-1,1])e(.157*n,-.043,i?.119:.139,i?.211:.245,-n*.1),t(n*.145,-.028,n*(r?.202:.066),i?.353:r?.414:.24,i?.12:.144,{tip:r?.01:i?.017:.071}),e(.23*n,-.358,i?.033:.076,i?.056:.059,-n*.53),r&&(o(.239*n,.041,n*.133,.211,.061),a(.158*n,-.312,.094*n,.176,.015),a(.106*n,-.041,.285*n,.075,.016))}function E({oval:e,claw:t},a){let o=a===8;e(0,-.119,o?.167:.203,o?.104:.139),e(0,-.062,.105,.09);for(let s of[-1,1])e(.109*s,-.212,o?.076:.098,.098,s*.23),o||e(0,-.207,.069,.112),e(.216*s,.055,o?.075:.097,o?.125:.099,-s*.42),e(.084*s,.192+(o?0:s*.018),.076,o?.133:.113,-s*.189),o&&(t(.093*s,.335,.021*s,.094,.021),t(.252*s,.183,.026*s,.085,.019))}function pt({oval:e,groove:t,claw:a}){e(.003,-.265,.184,.146),e(.021,-.117,.277,.126,.005);for(let o=-2;o<=2;o++){let s=.141*o,i=.138-.021*o*o+.014*o;e(s,i,.065,.084,-.15*o),a(s+.011*o,i+.111,.013*o,.136,.024)}t(-.18,-.21,.213,-.214,.009)}function dt({oval:e}){e(0,-.195,.089,.224),e(0,.038,.137,.137);for(let t=-1;t<3;t++)e((t-.5)*.084,.294-D(t-.5)*.071,.035,.086,-t*.211);e(.138,-.095,.021,.065,.33,{pressure:.51})}function _({oval:e,bar:t,claw:a,chain:o},s){let i=s===13,r=s===14;if(e(0,-.122,.064,.057),r){for(let l=-10;l<=10;l++)t(0,-.159,.034*l,.312-.122*j(K*Math.abs(l*.1))-.071*D(l*.1),.061,{tip:.026,pressure:.55});e(0,-.205,.038,.052,0,{pressure:.95})}let n=r?[.343,.428,.343]:[.304,.375,.264];for(let l=-1;l<=1;l++){let d=l*(i?.311:.332),c=n[l+1]-(i?.088:0);r?t(0,-.152,d,c,.018,{tip:.013}):o(0,-.118,d,c,i?.052:.025),r||a(d,c+.021,-.047*l,i?.142:.058,i?.041:.013)}i?(t(0,-.134,-.198,-.268,.065,{tip:.051}),a(-.198,-.287,.048,-.141,.036)):t(0,-.14,-.069,r?-.311:-.419,.027,{tip:.009})}function J({oval:e,bar:t,groove:a,claw:o,chain:s},i){let r=i===16;e(0,-.115,.209,.168),e(.04,-.282,.103,.124);for(let n=-1;n<=1;n++){let l=n*(r?.284:.255),d=.26-D(n)*.089;s(n*.04,-.087,l,d,r?.075:.051,{count:2,taper:.75}),o(l+.011*n,d+.007,-n*.021,r?.187:.125,r?.056:.03)}for(let n=0;n<4;n++)a(-.212,-.27+n*.076,0,-.21+n*.076,.009),a(.212,-.27+n*.076,0,-.21+n*.076,.009);r||(t(.169,-.15,.297,-.21,.066,{tip:.032}),o(.31,-.207,.103,-.154,.035),t(-.051,-.23,-.112,-.459,.034,{tip:.005}))}function ut({oval:e,groove:t}){e(.012,-.219,.189,.191,.11),e(0,-.015,.266,.17,-.064);for(let a=-1;a<=1;a++){let o=.196*a,s=.297-.041*a*a-.022*a;e(o,s,.086,.117-a*.013,-.27*a)}t(.033,.035,-.2,-.082,.013),t(.024,-.13,.207,-.039,.016)}function Z({oval:e,bar:t}){e(0,-.066,.084,.103,.17);for(let a=-2;a<=2;a++){let o=.81*a,s=.346-.029*D(a),i=Math.sin(o)*s,r=Math.cos(o)*s-.036,n=i+.065*j(o+.35),l=r+.069*$(o+.35);t(0,-.059,i,r,.032,{tip:.017,pressure:.83}),t(i,r,n,l,.017,{tip:.012}),e(n,l,.036,.038)}t(0,-.097,.094,-.328,.071,{tip:.034,pressure:.67})}function N(e,t,a){let o=new Uint8Array(a*a*4),s=[],i=[];for(let r=0;r<a*a;r++){let n=r%a,l=Math.floor(r/a),d=e[r];if(o[4*r]=Math.round(255*Math.min(1,Math.max(0,.5+d*5.8))),o[4*r+1]=Math.round(255*t[r]),l>0&&l<a-1){let u=e[r+1]-e[r-1],p=e[r+a]-e[r-a],g=Math.hypot(u,p)+1e-4;o[4*r+2]=Math.round(255*(.5+.5*u/g)),o[4*r+3]=Math.round(255*(.5+.5*p/g))}if(d<=0)continue;let c=(n+.5)/a-.5,f=(l+.5)/a-.5;d<.005&&s.push([c,f]),d>.003&&i.push([c,f])}return{bytes:o,edge:s,core:i}}var{min:z,max:F,sin:ht,cos:mt,hypot:L}=Math,S=192,R={};function tt(e){let t=S,a=new Float32Array(t*t).fill(-2),o=new Float32Array(t*t);function s({x0:c,y0:f,x1:u,y1:p},g,{pressure:b=1,cut:x=!1}){let m=F(0,Math.floor((c+.5-.085)*t)),k=z(t,Math.ceil((u+.5+.085)*t)),v=F(0,Math.floor((f+.5-.085)*t)),q=z(t,Math.ceil((p+.5+.085)*t));for(let y=v;y<q;y++)for(let M=m;M<k;M++){let w=y*t+M,V=g((M+.5)/t-.5,(y+.5)/t-.5);x?a[w]=z(a[w],-V):V>a[w]&&(a[w]=V,o[w]=b)}}function i(c,f,u,p,g=0,b=R){let x=ht(g),h=mt(g),m=F(u,p);s({x0:c-m,y0:f-m,x1:c+m,y1:f+m},(k,v)=>(k-=c,v-=f,(1-L((k*h+v*x)/u,(v*h-k*x)/p))*z(u,p)),b)}function r(c,f,u,p,g,b=R){let x=b.tip??g,h=u-c,m=p-f,k=1/(h*h+m*m+1e-7),v=F(g,x),q={x0:z(c,u)-v,y0:z(f,p)-v,x1:F(c,u)+v,y1:F(f,p)+v};s(q,(y,M)=>{let w=z(1,F(0,((y-c)*h+(M-f)*m)*k));return g+(x-g)*w-L(y-c-w*h,M-f-w*m)},b)}let n=(c,f,u,p,g=.009)=>r(c,f,u,p,g,{cut:!0}),l=(c,f,u=0,p=.09,g=.019)=>{r(c,f,c+u*.37,f+p*.6,g,{tip:g*.64}),r(c+u*.37,f+p*.6,c+u,f+p,g*.64,{tip:.002})};function d(c,f,u,p,g,{count:b=3,taper:x=.74}=R){let h=u-c,m=p-f,k=L(h,m);for(let v=0;v<b;v++){let q=v/b,y=(v+.92)/b,M=g*(1-(1-x)*q),w=M/k;r(c+h*(q+w),f+m*(q+w),c+h*(y-w),f+m*(y-w),M,{tip:M*.85})}}return Q(e,{oval:i,bar:r,groove:n,claw:l,chain:d}),N(a,o,t)}function ot(e,t,a){let o=`
    uniform sampler2D maskMap;
    uniform vec3 c0,c1,c2; uniform vec2 wind;
    uniform float clock,chaos,running,duration;
    const float ground=${e.toFixed(1)};
    const float look=${t.toFixed(1)};
    const float tau=6.28318530718;
    float field(vec2 p){
      float a=noise(p)*.54+.28*noise(p*2.14);
      return a+${a>=2?".09":".13*noise(p*4.9)+.05*noise(p*10.4)"};
    }
    float life(float age){
      return smoothstep(.0,.064,age)*(1.-smoothstep(.59,1.,age));
    }
    const bool hot=ground==0.;
    const bool dirt=ground==1.||ground==9.;
    const bool frost=ground==2.;
    const bool water=ground==3.;
    const bool rune=ground==4.;
    const bool poison=ground==5.;
    const bool blood=ground==6.;
    const bool shadow=ground==7.;
    const bool moss=ground==8.;
    const bool magic=hot||rune||poison||shadow;
    const bool toon=look==3.;
    const bool stylized=look==2.;
    const bool cinema=look==0.;
    vec3 grade(vec3 col){
      if(toon)return floor(sat(dot(col,vec3(.27,.65,.08)))*3.+.5)/3.*col*.6+floor(col*5.+.6)*.17;
      if(stylized)return col*1.13;
      if(cinema)return col;
      return col*.81+.055*dot(col,vec3(.29,.64,.07));
    }
  `;return{vertex:o+`
    attribute vec4 stamp,phase;
    float ageAt(){
      float units=running>.5?8.:12.75;
      float dt=clock/duration-phase.x/units;
      if(running>.5)dt=fract(dt);
      return dt*units/(running>.5?7.46:5.67);
    }
    vec3 local(vec2 p,float h){
      p.x*=phase.z;
      vec2 offset=rot(stamp.z)*vec2(p.x,-p.y)*stamp.w;
      return vec3(stamp.x+offset.x,h,stamp.y+offset.y);
    }
  `,fragment:o}}function et(e){return`
    varying vec2 uv0;varying vec3 info;
    void main(){
      float age=ageAt();
      uv0=position.xy*1.93;
      info=vec3(age,phase.y,phase.z);
      float press=.942+.058*smoothstep(0.,.062,age);
      float depth=.031+.0005*phase.w;
      ${e>1?`
      float footprint=texture2D(maskMap,uv0+.5).r-.5;
      float pressure=life(age)*(1.-smoothstep(.42,.54,max(abs(uv0.x),abs(uv0.y))));
      float wall=exp(-abs(footprint+.13)*8.6);
      float trench=smoothstep(.0,.21,footprint);
      depth+=pressure*((dirt||frost?.043:.023)*wall-.021*trench);
      `:""}
      vec3 p=local(uv0*press,depth);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }
  `}var gt=`
    varying vec2 uv0;varying vec3 info;
    void main(){
      float age=info.x,seed=info.y;
      if(age<=.0||age>=1.)discard;
      vec2 p=uv0;
      float grain=noise(p*159.+seed);
      float matter=field(p*9.41+seed);
      float crag=field(p*34.-seed);
      float erosion=smoothstep(.57,1.,age);
      float r=length(p);
      float phi=atan(p.y,p.x+.00001);
      vec2 uv=p+.5;
      float driftScale=magic?.011:.003;
      uv+=vec2(matter-.5,crag-.5)*driftScale*(toon?.14:1.);
      uv+=erosion*(matter-.5)*wind*.027*chaos;
      vec4 mask=texture2D(maskMap,uv);
      float d=(mask.r-.5)/5.8;
      float margin=.5-max(abs(uv.x-.5),abs(uv.y-.5));
      d=min(d,margin);
      d+=(crag-.5)*(toon?.002:.014)+(grain-.5)*(dirt?.008:.003);
      d+=erosion*(matter-.59)*.095;
      float width=clamp(.65*fwidth(d),.002,.012);
      float contact=smoothstep(-width,width,d);
      float outline=1.-smoothstep(.002,.012+width,abs(d));
      float side=1.-smoothstep(.003,.026+width,abs(d));
      float pocket=smoothstep(-.002,.019,d);
      float radial=1.-smoothstep(.39,.66,r);
      float groupMask=smoothstep(.21,.61,matter)*radial;
      float shine=dot((mask.ba-.5)*2.,vec2(-.52*info.z,.85));
      float spec=pow(max(0.,shine),4.);
      float pressure=mask.g;
      // Pressure rolls from heel to toe, then disappears in soft patches.
      float gate=smoothstep(.0,.069,age+.068*p.y+.018*(matter-.5));
      float ttl=smoothstep(.0,.036,age)*(1.-smoothstep(.74,1.,age));
      float residue=smoothstep(.03,.16,age)*(1.-smoothstep(.51,.89,age));
      float wave=1.-exp(-age*8.);
      float ringDistance=r-.23-wave*.61;
      float flicker=field(p*8.6+vec2(.17*clock,seed-1.6*clock));
      float soft=exp(-abs(d)*46.)*radial;
      float crack=1.-smoothstep(.012,.065,abs(crag-.48));
      float grit=sat(grain*.46+matter*.59+crag*.25-.16);
      vec3 tint=mix(c0,c1,sat(.34+.57*grit+.18*shine));
      vec3 col=tint;
      float alpha=contact*gate;`,xt=`
      if(hot||rune||poison){
        float ember=sat(.97-age*.86+(.81*(flicker-.5))+.18*(crag-.5));
        float taper=mix(.72,1.22,pressure)*gate;
        col=mix(c0*.36,c1,.23+ember*.75);
        float coreDepth=smoothstep(.0,.023,d);
        float coal=crack*pow(max(.0,grit),2.3);
        float recess=1.-coreDepth;
        col=mix(col,c0*.26,coreDepth*(.53+.27*crag));
        col+=c2*(outline*.82+coal*.56+.072*pocket)*pow(ember,2.)*.93;
        col+=c1*pow(ember,1.72)*(cinema?.81:.59)*taper*(.17+.54*recess+.36*coal);
        if(poison){
          float bubble=noise(floor(p*13.)+seed);
          float pad=length(fract(p*13.)-.5);
          float wavelet=1.-smoothstep(.015,.07,abs(pad-.31));
          col*=.51+.24*crag;
          col+=c2*.93*wavelet*step(.45,bubble)*pocket;
        }
        col*=.31+.69*taper;
        float halo=(.62*soft+.11*groupMask)*ember;
        alpha=sat(max(alpha,.9*outline)+halo);
        col=mix(c1*(.19+.45*ember),col,sat(contact+side));
        if(rune){
          float runepos=phi/tau*24.+clock*.34+seed;
          vec2 letter=vec2(fract(runepos)-.5,(r-.507)*7.);
          float glyph=abs(abs(letter.x)+abs(letter.y)-.276);
          float mark=(1.-smoothstep(.017,.056,glyph))*step(.38,hash(vec2(floor(runepos),seed)));
          mark+=.31*(1.-smoothstep(.001,.008,abs(r-.567)));
          col+=c2*mark*1.85;alpha=max(alpha,mark*residue);
        }
      }else if(dirt||frost){
        float wall=sat(.44+.51*shine+grit*.28);
        float highlight=side*(wall*.61+spec*.45);
        float cavity=pressure*mix(.86,.61,grit);
        col=mix(c1*(.63+.72*grit),c0,sat(cavity*pocket+.29));
        col=mix(col,c2*(.49+.72*grain),highlight);
        if(frost){
          float spark=smoothstep(.92,.99,grain)*pow(sat(matter+.044),2.);
          col+=c2*(.034+.093*grit+spark*1.37);
          col*=.84-.26*pocket;
        }
        if(ground==9.)col+=c1*(.17+.28*grain);
        alpha=max(alpha,.95*side+.43*groupMask);
        alpha+=.42*outline;
      }else if(water||blood){
        float splash=abs(ringDistance+.009*(matter-.5));
        float ripples=sat(.72*(1.-smoothstep(.001,.017,splash))+.43*(1.-smoothstep(.003,.013,abs(splash-.052))));
        ripples*=1.-smoothstep(.09,.49,age);
        float wet=sat(.35+.38*crag+.2*grain+.27*shine);
        col=mix(c0,c1,wet)*(.57+.36*pressure);
        col+=c2*(.8*side*spec+.37*outline+.62*pow(crag,6.));
        if(water){
          col+=c2*(.44*outline+1.54*ripples+.18*grit);
          alpha+=ripples+.17*groupMask+.36*outline;
        }else{
          float spatter=smoothstep(.73,.85,grain)*smoothstep(.4,.69,matter)*radial;
          alpha+=.33*soft+spatter;
          col=mix(c0,c1,.33+wet*.71)+c2*(.64*side*spec+.19*pow(grit,4.));
        }
      }else if(shadow){
        float vapour=field(p*6.+4.*flicker+vec2(clock*.36,-clock*.93));
        col=mix(c0*.13,c1,.28*crag)+c2*side*(.28+vapour*.89);
        alpha+=.92*soft+.81*radial*smoothstep(.27,.72,vapour);
      }else{
        float veins=sin((p.x-.58*abs(p.y))*87.+matter*10.)*.5+.5;
        float bloom=smoothstep(.04,.44,age);
        col=mix(c0,c1,sat(grit+.25*bloom));
        col+=c2*(.49*side*spec+.23*veins+.86*step(.78,grain)*step(.42,matter))*bloom;
        alpha+=.84*soft+.54*groupMask*bloom;
      }`,bt=`
      if(toon){
        float rim=(1.-smoothstep(.01,.017,abs(d)))*(1.-contact);
        col=mix(col,c0*.26,rim);
        alpha=max(alpha,rim);
      }
      if(stylized)col+=outline*c2*.28;
      if(!toon){
        float bevel=side*pressure*residue;
        vec2 key=vec2(-.023*info.z,.032);
        float wallDepth=texture2D(maskMap,uv+key).r;
        float occlusion=(1.-smoothstep(.41,.53,wallDepth))*pocket;
        col*=1.-.49*occlusion*gate;
        col+=c2*pow(max(0.,shine),7.)*side*residue*(.11+.17*grit);
        if(hot||rune||frost)col*=.76+.11*pressure;
        if(!water&&!blood){
          float front=age-.69+.064*p.y+.088*(matter-.5);
          float dissolve=exp(-abs(front)*35.);
          col+=c1*dissolve*outline*(.31+grit*.52);
        }
        col*=1.-.24*bevel*sat(-shine);
        col+=c2*bevel*sat(shine)*(.19+.28*grain);
        if(magic){
          float front=age+.068*p.y+.018*(matter-.5);
          float sear=1.-smoothstep(.0,.031,abs(front-.064));
          col+=c2*sear*(.39*outline+.14*contact);
        }
      }
      alpha*=ttl*gate*(1.-smoothstep(.77,.96,r));
      alpha*=1.-smoothstep(.25,.68,erosion*(1.16-crag));
      if(alpha<.002)discard;
      gl_FragColor=vec4(grade(col),sat(alpha));
    }
  `,at=gt+xt+bt,st=`
    attribute vec4 origin,jitter;
    varying vec2 q;
    varying vec4 info;
    void main(){
      float age=ageAt();
      float a=origin.z,b=origin.w,c=jitter.x,d=jitter.y,e=jitter.z;
      float type=jitter.w<.15?1.:jitter.w<.37?2.:0.;
      float lag=type==1.?.016+b*.21:type==2.?.55+b*.15:.046*b;
      float span=type==1.?.39+.17*c:type==2.?.26+.054*d:.16+c*.15;
      float f=(age-lag)/span;
      q=position.xy*2.;
      info=vec4(f,type,e,c);
      if(f<=.0||f>=1.||age>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec2 dir=normalize(origin.xy+vec2(c-.5,d-.5)*.49);
      float lift=4.*f*(1.-f);
      vec2 shift=dir*(.12+.55*e)*f;
      float h=.052+lift*(.08+d*.39);
      vec2 size=vec2(.007+.029*pow(a,2.));
      float angle=e*13.+f*5.;
      vec2 drift=wind*.05*f*f;
      if(type==1.){
        h=.068+(magic?.17+f*.79:.11+lift*.17)*(.41+.71*d);
        shift*=.55;
        drift*=3.4;
        size=vec2(.068+.22*f)*(.81+.45*e);
      }else if(type==2.){
        h=.059+f*(.17+.55*d);
        shift*=.28;
        size=vec2(.006+.017*a);
        drift*=2.6;
      }else if(magic){
        h=.041+f*(.14+.94*d);
        shift*=.58;
        size=vec2(.006+.013*a,.014+.043*a);
        angle=.56*sin(c*53.)+.2*wind.x;
      }else if(water||blood){
        size=vec2(.008+.016*a,.013+.032*a);
        angle=-dir.x*(1.-2.*f);
      }else if(moss){
        h=.064+.171*lift;
        shift*=.11;
        size=vec2(.013+.022*a,.043+.091*a)*lift;
        angle=dir.x*.84;
      }
      vec3 p=local(origin.xy+shift,h);
      p.xz+=drift+f*vec2(sin(clock*4.12+e*47.),cos(clock*3.1+a*92.))*.033*chaos;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      mv.xy+=rot(angle)*(q*size)*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
    }`,it=`
    varying vec2 q;
    varying vec4 info;
    void main(){
      float age=info.x,kind=info.y,d=info.z,c=info.w;
      float fade=life(age);
      float radius=length(q);
      vec3 col=mix(c1,c2,d);
      float alpha=fade;
      if(kind>.5&&kind<1.5){
        float fog=field(q*1.72+vec2(d*56.,-clock*.41));
        alpha*=sat(1.-radius+(fog-.52)*.64)*smoothstep(.26,.64,fog)*.47;
        col=mix(c0,c1,.33+fog*.46);
        if(hot)col=mix(vec3(.045,.037,.033),c1*.83,(1.-age)*.71);
        if(water||blood)alpha*=.33;
        if(frost)col=c2;
        if(shadow)col=c0*.22;
      }else if(magic||kind>1.5){
        float star=abs(q.x*q.y)*38.+radius;
        if(toon||rune)radius=min(radius,star*.45);
        alpha*=exp(-radius*radius*3.);
        col=mix(c1,c2,sat(.47+d-age*.76))*(magic?2.45:.9);
        if(shadow)col=mix(c0,c2,d*d)*1.3;
      }else if(frost||water||blood){
        float bead=length(q-vec2(0.,clamp(q.y,-.32,.19)))-.59-.19*q.y;
        if(frost)bead=abs(q.x)+abs(q.y)*.65-.69;
        float aa=max(.041,.61*fwidth(bead));
        alpha*=1.-smoothstep(-aa,aa,bead);
        col+=c2*(pow(max(0.,1.-length(q-vec2(-.26,.33))),4.)+.4*exp(-9.*abs(bead+.11)));
      }else if(moss){
        alpha*=1.-smoothstep(.76,.97,abs(q.x)+q.y*q.y);
        col=mix(c0,c1,q.y*.44+.54);
        if(c>.89)col=c2;
      }else{
        float rock=max(abs(q.x+.34*q.y),abs(q.y-.31*q.x));
        alpha*=1.-smoothstep(.72,.92,rock);
        col=mix(c0,c1,.33+.5*d+.18*q.y);
      }
      if(alpha<.002)discard;
      gl_FragColor=vec4(grade(col),sat(alpha));
    }`;var T=8;function vt(e,t){let{sin:a,cos:o}=Math,s=e>=4&&e<=11||e===16||e===18||e===19,i=e===11,r=[.92,.91,.94,.93,.97,.99,.89,.92,.95,.93,1.02,.85,.82,1,.84,1,1.03,1.05,.95,.87][e],n=[.256,.239,.278,.219,.344,.332,.297,.317,.318,.293,.375,.182,.199,.31,.265,.334,.38,.35,.355,.318][e],l=new Float32Array(T*4),d=new Float32Array(T*4);for(let c=0;c<T;c++){let f=c%2===0?-1:1,u=s&&c%4<2,p=(t()-.5)*.084,g=i?1.86-Math.floor(c/2)*1.25+.17*f:2.04-c*.58,b=r*(u?i?.65:.86:1)*(.974+.055*t()),x=-g*.31+f*(n+(i?.009:s?.05:.028)*a(c*1.6)+p)+.19*a(c*.78),h=f*(.08+p+(e===19?.74:e===14?.27:e===18?.18:0))+.34+.15*o(c*.77),m=c*4;l[m]=x,l[m+1]=g,l[m+2]=h,l[m+3]=b,d[m]=i?Math.floor(c/2)*2+c%2*.186:c+p,d[m+1]=t()*97,d[m+2]=f,d[m+3]=c}return{stamps:l,phase:d}}function kt(e,t,{stamps:a,phase:o},{edge:s,core:i}){let r=Math.max(.07,e.density??1),n=Math.max(16,Math.round((e.quality==="eco"?65:127)*r)),l=n*T,d=new Float32Array(l*4),c=new Float32Array(l*4),f=new Float32Array(l*4),u=new Float32Array(l*4);for(let p=0;p<T;p++){let g=a.subarray(p*4,p*4+4),b=o.subarray(p*4,p*4+4);for(let x=0;x<n;x++){let h=(p*n+x)*4,m=x%3===0?i:s,k=m[Math.floor(t()*m.length)];d.set(g,h),c.set(b,h),f[h]=k[0],f[h+1]=k[1],f[h+2]=t(),f[h+3]=t(),u[h]=t(),u[h+1]=t(),u[h+2]=t(),u[h+3]=x/n}}return C({width:1,height:1,count:l,attributes:{stamp:[d,4],phase:[c,4],origin:[f,4],jitter:[u,4]}})}function yt(e,t){let a=t.variant??t.id-2301,o=Math.floor(a/10),s=a%10,i=G(t.seed),r=yt.masks??=new Map;r.has(o)||r.set(o,tt(o));let n=r.get(o),l=new H(n.bytes,S,S,X);l.minFilter=l.magFilter=U,l.needsUpdate=!0;let d=h=>({value:h}),c={maskMap:d(l),clock:d(0),running:d(t.loop?1:0),duration:d(t.duration||4),wind:d(new Y),chaos:d(t.turbulence??1),c0:d(new A(t.colors[0])),c1:d(new A(t.colors[1])),c2:d(new A(t.colors[2]))},f=["cinematic","natural","stylized","toon"].indexOf(t.style),u=ot(s,f,t.lod);function p(h,m,k,v){let q=I({uniforms:c,transparent:!0,depthWrite:!1,side:O,chunks:["sat","rot","hash21_a","noise2d"],vertex:u.vertex+m,fragment:u.fragment+k,forceSinglePass:!0}),y=new B(h,q);y.name="Tracks · "+(v===4?"imprint":"debris"),y.renderOrder=v,y.frustumCulled=!1,e.add(y)}let g=t.quality==="eco"?1:[56,40,22,1][t.lod]??32,b=vt(o,i),x=C({width:1,height:1,segX:g,segY:g,count:T,attributes:{stamp:[b.stamps,4],phase:[b.phase,4]}});return p(x,et(g),at,4),p(kt(t,i,b,n),st,it,8),(h,m=0,k=0)=>{c.clock.value=h,c.wind.value.set(m,k)}}export{N as a,yt as b};
