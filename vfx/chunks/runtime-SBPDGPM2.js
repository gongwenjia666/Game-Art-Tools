import{e as Yo}from"./chunk-LHFDFB22.js";import{a as Ko}from"./chunk-3BB5C773.js";import{a as Qo}from"./chunk-WGYKPCVB.js";import{a as ta,b as ea,d as aa,f as sa}from"./chunk-7XTNYWZ3.js";import{a as oa,b as Fe}from"./chunk-WZKV4GBA.js";import{h as Xo}from"./chunk-5ZWPM6BK.js";import{a as Oo,c as Lo,e as Go,h as Do,j as Wo,k as _o}from"./chunk-XM2KENA2.js";import{a as Io}from"./chunk-ADIQJIKP.js";import"./chunk-4LNE7MCG.js";import"./chunk-TAZLUANW.js";import"./chunk-XQCVOCIB.js";import"./chunk-I2XUXQST.js";import"./chunk-J75L53QK.js";import"./chunk-ZNG2KN6G.js";import{a as po}from"./chunk-OUAG77BO.js";import"./chunk-5YLYFE7K.js";import"./chunk-JYAUAH5N.js";import"./chunk-LMONRUTI.js";import"./chunk-BSE2IBWT.js";import"./chunk-ECTZFI5T.js";import"./chunk-O5IWUQ2W.js";import"./chunk-O7A2QGPQ.js";import"./chunk-RXZVCUJN.js";import"./chunk-Z6CYUSD3.js";import"./chunk-HL5FKDRK.js";import"./chunk-3OZDZRRJ.js";import"./chunk-RPMSTSVE.js";import"./chunk-D5DQO3MI.js";import"./chunk-EFVB4ZRY.js";import"./chunk-3WPK2XIC.js";import"./chunk-RRC7HRDS.js";import"./chunk-C3P5HTQH.js";import"./chunk-5KSHM2KI.js";import"./chunk-HUD3MJJR.js";import"./chunk-2FKXON4T.js";import"./chunk-EE4L55LN.js";import"./chunk-UDKI4PVW.js";import"./chunk-S6ZFC2BG.js";import{c as mo}from"./chunk-U55SOMZH.js";import"./chunk-XWRPBVID.js";import"./chunk-PM4GKQD3.js";import"./chunk-WFWB26ZS.js";import"./chunk-FEINFLOD.js";import"./chunk-MMRAEGR4.js";import{a as Ro,b as No}from"./chunk-32DMHGTE.js";import{a as Ho}from"./chunk-MUELU7UQ.js";import{a as Uo,b as Ae}from"./chunk-RO6WNI6C.js";import"./chunk-BW3YB7JS.js";import"./chunk-XRMZZSG4.js";import{a as Te}from"./chunk-EBVXX6WF.js";import"./chunk-ZRQRGXWT.js";import{c as Ue,d as fo}from"./chunk-MSGRNQMA.js";import"./chunk-TCE2HQOO.js";import{c as jo}from"./chunk-NILJDG6C.js";import{b as Eo}from"./chunk-AADHK2Q4.js";import{b as kt,c as jt,d as Bo}from"./chunk-XORA44DK.js";import{C as Co,E as Vo,I as te,J as bt,d as qo,e as Qt,f as So,j as To,k as Ao,q as Fo,u as Po,z as $o}from"./chunk-2IJQVXZP.js";import{A as Dt,Ba as zo,C as Ct,D as ut,Da as Wt,Ea as E,F as wt,H as go,Ha as Se,Ia as ko,J as xo,K as yo,La as ce,M as le,N as re,O as Z,T as ie,U as Jt,V as Kt,W as At,Wa as Mo,Y as Vt,ca as wo,d as Rt,da as dt,e as be,f as yt,fa as ke,ga as pt,h as Yt,ha as ne,i as tt,m as Xt,p as Zt,qa as Me,sa as qe,ua as bo,w as vo,x as ze}from"./chunk-NWZ6C47M.js";import{a as Zo}from"./chunk-MDANPE7B.js";import{a as Tt,c as we,d as ho,f as uo}from"./chunk-Z6D47EXR.js";import{c as Jo}from"./chunk-VHZXZF2T.js";import"./chunk-ZLAYEM7F.js";import"./chunk-6UW75IXT.js";var ol={highFog:[91,92],splitFog:[92],driftingSmoke:[125,126,232,460],forkedSmoke:[126],gustyWeather:[53,58,59],groundSnow:[59],darkSnow:[69,785],compactSpray:[642],broadDroplets:[61],longDroplets:[492],fineFlakes:[60],drizzle:[51],foregroundRain:[55],lowWind:[115,146],flankingWind:[134],risingLeaves:[103,574,11],fallingLeaves:[104,94,143,236],pointedLeaves:[104,94],squareLeaves:[133,118,137],slenderLeaves:[144,117],stillStars:[150],descendingMotes:[90,950],compactMotes:[994],sinuousFlight:[592],flutteringWings:[112],smallFlameBase:[205],leftFlame:[405,420,233],compactFlame:[205,201],twinFlame:[435],invertHeat:[424],lowSparks:[37,289],tripleBurst:[418],spiralShards:[120,584,643],lateralShards:[635,452,391],rainbowShards:[219],raisedRings:[42],risingRings:[966],tallEmberSpiral:[412],slantedSplash:[301,302,309,310],narrowFalls:[152,175,186,187,189,190,640],splitFalls:[155],archedFalls:[179],radialFountain:[171],sideFountain:[172],movingFountain:[956],steepFountain:[200],muddySplash:[4],angledSplash:[6],sideSplash:[162],elevatedSplash:[606],splitWave:[198]},al=27,sl=e=>e.map(t=>"code=="+t+".").join("||"),O=Object.freeze({walkDust:"code<"+al+".",...Object.fromEntries(Object.entries(ol).map(([e,t])=>[e,sl(t)]))});function la({film:e,emit:t,cloud:o}){t(6,`
      r=fract(t*.36-j/6.);
      float foot=mod(j,2.)-.5;
      flatOnGround=true;sz=vec2(.25,.42);angle=-1.05+foot*.25;
      p=vec3((j-2.5)*.61+foot*.22,.05,(2.5-j)*.37+foot*.5);
      alpha=fade(r)*.95;
    `,`
      float toe=length((q-vec2(0.,-.36))*vec2(1.17,1.8));
      float heel=length((q-vec2(0.,.57))*vec2(1.45,2.7));
      float sole=min(toe,heel);
      ${e?`
      float grit=n2(q*73.+k*8.)*.55+.45*n2(q*12.);
      float lugs=step(.54,fract((q.y-.32*abs(q.x)) *8.));
      float shape=edge(.79+grit*.19,sole);
      float rim=edge(.96+grit*.16,sole)-shape;
      float pressure=shape*(.55+.45*grit)*(1.-.56*lugs);
      col=palette(.17+grit*.23)*(.09+rim*.98+grit*.23)+tip*rim*.22;
      alpha*=min(1.,pressure+rim*.61);
      `:`
      float groove=step(.49,fract((q.y+abs(q.x)*.18)*3.));
      col=palette(.09+.4*groove+.34*smoothstep(.77,1.,sole)+.2*(1.-r));
      alpha*=edge(.94,sole);
      `}
    `,3,1,!0),t(42,`
      float boot=mod(j,6.);
      r=fract(t*.36-boot/6.-a*.033);
      float foot=mod(boot,2.)-.5;
      p=vec3((boot-2.5)*.61+foot*.22,.05+.85*r,(2.5-boot)*.37+foot*.5);
      p.xz+=polar(c*tau)*(.15+.45*r)+wind*.21*r;
      sz=vec2(.12+.18*r);angle=t*.68+b*tau;
      alpha=fade(r)*max(0.,.62-1.1*r);
    `,o)}function Pe({emit:e,cloud:t},{dusty:o=!1,fog:a=!1}={}){let s=o?`
      float walk=${O.walkDust}?1.:0.;
      float phase=floor(c*4.);
      r=fract(t*(walk==1.?.59:.75)-phase*.25*walk-a*.18);
      p.xz=polar(tau*b)*(.13+(1.-pow(1.-r,3.))*(.36+1.76*d)*(1.-.52*walk));
      p.xz+=vec2(.77,-.44)*(phase-1.5)*walk;
      p.xz+=wind*.14*r*r;
      p.y=.08+r*(.4+.87*f)+.17*bell(r);
      sz=vec2(.19+.71*r)*(.65+.64*e);
      alpha=fade(r)*(1.-.52*r)*.73;
    `:a?`
      r=fract(a+t*(.096+.072*e));
      vec2 dir=normalize(wind+vec2(.0001));
      p.xz=polar(c*tau)*sqrt(f)*(3.+e*2.)+(r-.5)*wind*.64;
      p.xz+=polar(b*tau+t*.55)*.34*turb;
      p.y=.18+b*.84+.16*sin(c*8.+t);
      if(${O.highFog}){p.y+=3.8;if(${O.splitFog})p.x+=sign(p.x)*2.5*(1.+sin(t));}
      sz=vec2(1.6+1.3*d,.63+.64*d);
      alpha=fade(r)*(.28+.26*e);
    `:`
      r=fract(a+t*(.18+.18*e));
      p.xz=polar(b*tau+t*.25)*(.08+.39*f+r*.59);
      p.xz+=wind*.47*r*r+polar(d*tau+r*8.-time*.72)*(.32*r+.08)*turb;
      p.y=.14+r*(3.46+1.24*c);
      if(${O.driftingSmoke}){
        p.y=1.3+r*.78+.23*sin(t+c*tau);
        p.x+=3.86*r-1.74;
        if(${O.forkedSmoke})p.z+=sign(f-.5)*.38;
      }
      sz=vec2(.21+r*(.68+1.08*b))*(1.-.32*extra);
      angle=t*(d-.5)+c*tau;
      alpha=fade(r)*(.86-.46*r);
    `;e(o?66:a?38:46,s,t,4),o&&e(115,s+`
      sz=vec2(.01+.036*f,.018+.058*d);
      p.y*=bell(r)*(1.+f);angle=d*tau+9.*r;alpha=fade(r);
    `,"alpha*=edge(.94,abs(q.x)+abs(q.y));",7)}function He({recipe:e,emit:t,drop:o,ring:a},{snow:s=!1}={}){let r=!!e.hailFall,n=s?e.lightSnow?520:1110:e.drizzleRain?710:1780,l=`
      float speed=${s&&!r?".123+b*.108":".94+b*.6"};
      r=fract(a+t*speed);
      p.xz=vec2((c-.5)*19.,(d-.5)*15.);
      vec2 drift=wind*.96;
      if(${O.gustyWeather})drift+=vec2(3.8,1.);
      p.xz+=drift*(r-.5);
      p.y=9.*(1.-r)+.06;
      alpha=.54+.42*e;h=.55+.45*f;
    `;s&&!r?t(n,l+`
        p.xz+=polar(t*1.78+c*tau)*(.13+.38*d)*turb;
        if(${O.groundSnow})p.y*=.19;
        angle=a*tau+t*d;sz=vec2(.026+.056*e*e)*(mode==2.?1.45:1.);
      `,`
        float a=abs(mod(atan(q.y,q.x)+tau/12.,tau/6.)-tau/12.);
        vec2 ray=l*polar(a);
        float trunk=length(ray-vec2(min(.81,ray.x),0.))-.081;
        vec2 limb=ray-vec2(.43,0.);
        vec2 axis=vec2(.78,.626);
        float branch=length(limb-axis*clamp(dot(limb,axis),0.,.31))-.056;
        float crystal=edge(0.,min(trunk,branch));
        col=mix(col,tip,crystal);
        alpha*=mode==0.?1.-smoothstep(.23,1.,l):sat(crystal+.36*(1.-l));
      `):r?t(520,l+`
        if(r>.79)p.y=.07+bell((r-.79)/.21)*.58*e;
        else p.y=9.*(1.-r/.79)+.07;
        sz=vec2(${O.fineFlakes}?.03+.036*e:.078+.084*e);
      `,o):(t(n,l+`
        vec3 dir=mat3(modelViewMatrix)*vec3(-drift.x,9.,-drift.y);
        angle=-atan(dir.x,dir.y);
        sz=vec2(.008+.011*b,.089+.21*e);
        if(${O.drizzle})sz*=.61;
        if(${O.foregroundRain}){sz=vec2(.073,.124)*(.5+e);p.z=4.;}
      `,e.lensRain?o:`
        float shaft=length(vec2(q.x,q.y-clamp(q.y,-.71,.66)))-.33*(1.18-.64*q.y);
        col=mix(col,tip,edge(.14,length(q-vec2(0.,-.59))));
        alpha*=edge(.0,shaft)*(.69-.31*q.y);
      `,7),t(Math.floor(n/4),l+`
        r=fract(a+t*speed+.42)/.42;
        alpha*=r>1.?0.:fade(r);
        p.y=.047;p.xz+=drift*(1.-fract(a+t*speed));
        sz=vec2(.07+.22*r);flatOnGround=true;
      `,a,3))}function Ne({recipe:e,film:t,emit:o,glow:a,cloud:s},{wind:r=!1}={}){let n=`
      vec2 dir=length(wind)>.001?normalize(wind):vec2(1.,0.);
      vec2 side=vec2(-dir.y,dir.x);
      float speed=.23+.036*length(wind)+.12*d;
      r=fract(a+speed*t);
      float u=(r-.5)*8.;
    `;(r||e.windLeaves)&&o(r?13:5,n+`
        u+=(v-.5)*4.;
        float curl=smoothstep(-1.6,1.6,u)*tau;
        float amp=.24+.39*e;
        float thick=${t?"(.044+.089*b)":"(.014+.052*b)"}*w*bell(v);
        float puff=sin(1.48*u+6.*c+t)*.36;
        p.y=.72+b*3.1+(puff+amp*(1.-cos(curl)))*turb+thick;
        p.xz=dir*(u+sin(curl)*amp*turb)+side*((e-.5)*4.+.39*sin(u*.98+c*tau)-thick*.6);
        if(${O.lowWind})p.y*=.37;
        if(${O.flankingWind}){p.x=sign(e-.5)*(3.+e);p.z=u;p.y=.55+b*4.+thick;}
        sz=vec2(0.);alpha=fade(r)*(.49+.38*c)*pow(bell(v),.46);
        h=.46+.53*v;
      `,t?`
        float a=n2(vec2(q.x*4.-time*2.35,k*47.));
        float w=q.y+.46*(a-.5);
        float n=n2(vec2(q.x*4.-time*3.1,w*7.+k*23.))*.65+.35*n2(vec2(q.x*9.-time*5.1,w*19.));
        col=mix(col,tip,.2+.46*n);
        alpha*=pow(max(.0,1.-abs(q.y)),1.6)*(.09+.4*n*n)+.16*exp(-abs(w)*56.)*a;
      `:"alpha*=edge(.99,abs(q.y));col=mix(col,tip,.45+.37*q.y);",5,60),t&&o(r?75:29,n+`
      vec2 d2=dir*(u+.3*turb*sin(c*12.+t*2.))+side*(c-.5)*8.;
      p=vec3(d2.x,.22+(1.5+e*2.)*b+turb*.13*sin(t+u*1.7),d2.y);
      sz=vec2(1.46,.29)*(.43+.65*a);
      angle=.13*sin(3.*t+b*18.);
      h=.24+.6*e;alpha=fade(r)*.089;
    `,s,4),o(r?82:110,n+`
      float spinAngle=t*(1.3+b)+c*tau;
      p.xz=dir*u+side*((e-.5)*5.2+.67*turb*cos(spinAngle));
      p.y=.37+b*4.+.4*sin(u*1.5+f*tau)*turb;
      if(${O.risingLeaves}){
        p.xz=polar(tau*c+r*7.)*(.46+e*1.64)+wind*.17*r;
        p.y=.16+4.*r+.21*sin(spinAngle);
      }
      if(${O.fallingLeaves})p.y=4.8*(1.-r)+.32*sin(spinAngle);
      angle=t*(1.8+c*3.)+b*tau;
      sz=vec2(.064+.084*f,.036+.05*f)*vec2(1.,.31+.69*abs(cos(spinAngle)));
      alpha=fade(r);h=b;
    `+(r?t?"sz*=.18;":"sz*=.29;":t?"sz*=.77;":""),r?a:t?`
      float vein=q.y-.19*q.x*q.x;
      float xx=q.x;
      float grain=n2(q*32.+k*94.);
      float dist=abs(vein)*.92+xx*xx+grain*.11+.049*sin(xx*21.+vein);
      vec3 albedo=palette(.11+h*.53+.17*smoothstep(-.19,.06,vein));
      float grooves=fract(5.*(xx-abs(vein)*.58));
      float rib=(1.-smoothstep(.0,.13,grooves))*smoothstep(.0,.2,abs(vein));
      float spine=1.-smoothstep(.006,.065,abs(vein));
      float lit=.24+.42*grain+.21*sin(time*2.+k*11.)+.26*(1.-abs(xx));
      col=albedo*lit+tip*(rib*.11+spine*.24+.05*grain);
      if(${O.pointedLeaves}){dist=l+.31*max(0.,q.x-3.*abs(q.y));col=palette(.33+.5*h+.17*q.x)*lit;}
      if(${O.squareLeaves})dist=max(abs(q.x),abs(vein))+.1*grain;
      if(${O.slenderLeaves})dist=abs(vein)*2.1+q.x*q.x;
      alpha*=edge(.94,dist);
    `:`
      float bend=q.y-.19*q.x*q.x;
      float dist=abs(bend)*.98+q.x*q.x;
      col=palette(.06+h*.71+step(0.,bend)*.2);
      if(${O.pointedLeaves}){
        dist=l+.21*max(0.,q.x-3.*abs(q.y));col=palette(.23+.6*h+.23*q.x);
      }else if(${O.squareLeaves})dist=max(abs(q.x),abs(bend));
      else if(${O.slenderLeaves})dist=abs(bend)*2.1+q.x*q.x;
      else col=mix(col,tip,.55*edge(.06,abs(bend)));
      alpha*=edge(.93,dist);
    `,8)}function $e({recipe:e,film:t,emit:o,glow:a,star:s,ember:r},{bugs:n=!1,stars:l=!1}={}){let f=`
      r=fract(a+t*(.16+.14*e));
      vec2 orbit=polar(c*tau+t*(.51+.7*b));
      p.xz=orbit*(.5+2.35*d)+wind*.17*(r-.5)+polar(r*11.+b*tau)*.3*turb;
      p.y=.17+r*(2.49+2.2*f);
      if(${O.stillStars}){p.xz=polar(b*tau)*c*2.9;p.y=4.*a;r=a;}
      if(${O.descendingMotes})p.y=4.86-p.y;
      if(${O.compactMotes}){p.xz*=.17;p.y*=.56;}
      h=.31+.55*e;
      alpha=fade(r)*(.69+.31*sin(c*tau+t*(2.7+3.*e)));
    `;n?(o(e.butterflies?29:82,f+`
        p.y=.62+2.5*d+.46*sin(t*1.92+a*tau);
        p.xz+=polar(5.*t+6.*e)*(.099+.21*turb);
        if(${O.sinuousFlight})p.xz=vec2((r-.5)*5.,.66*sin(r*7.)+.4*c);
        if(${O.flutteringWings}){angle=sin(a+t*3.)*.52;sz=vec2(.19*(.48+.52*abs(cos(12.*t+b*tau))),.16);}
        else sz=vec2(.09+.2*f);
      `,e.butterflies?`
        float wing=length((abs(q)-vec2(.48,.37))*vec2(2.42,1.87));
        ${t?`
        wing+=.058*sin(24.*q.y)+.08*n2(q*19.);
        col*=.52+.19*cos(atan(abs(q.y),abs(q.x))*53.);
        `:""}
        float body=edge(.09,abs(q.x)+q.y*q.y*.21);
        col=mix(col,base,max(body,step(.74,wing)));
        col=mix(col,tip,edge(.16,length(abs(q)-vec2(.58,.55))));
        alpha*=sat(body+edge(.97,wing));
      `:`
        float g=max(0.,1.-l);
        col=mix(col,tip,smoothstep(.48,.88,g));
        ${t?`
        float flick=.71+.29*sin(time*5.27+k*61.);
        col=col*(1.+4.*exp(-l*23.))*flick;
        alpha*=edge(.056,l)+g*g*g*.37;
        `:"alpha*=edge(.17,l)+g*g*.91;"}
      `,9),e.butterflies||o(28,f+`
          p.y=.62+2.5*d+.46*sin(t*1.92+a*tau);
          sz=vec2(.42+.35*f);alpha*=.18;
        `,a,6)):t?(o(l?82:234,f+`
          angle=.23*cos(a*79.)+.072*sin(t*.4);
          sz=vec2(.066+d*d*d*.32)*(.25+.75*alpha);
          ${l?"":"sz*=.41;"}
          if(${O.stillStars})angle=0.;
        `,`
          float center=exp(-31.*l);
          float diffraction=exp(-abs(q.y)*155.)*.49+exp(-abs(q.x)*127.)*.26;
          float n=pow(max(0.,1.-l),4.);
          col=mix(mid,tip,smoothstep(.03,.94,center))*(1.71+center*3.);
          alpha*=edge(.045,l)+n*.16+diffraction*sqrt(n);
        `,9),o(36,f+`
          angle=.2*t;sz=vec2(.45+b*.33);alpha*=.13;
        `,a,6)):(o(l?78:184,f+(l?`
        angle=.28*sin(t*2.+b*tau);sz=vec2(.16+.27*d*d)*(.33+.67*alpha);
      `:"sz=vec2(.037+.086*d*d);"),l?s:r,8),l||o(18,f+"sz=vec2(.14+.08*d);angle=.19*sin(t*1.34+c);",s,9))}function ra({recipe:e,mod:t,emit:o,ring:a,ripples:s,surface:r}){!t&&e.surfaceRipple&&r(),e.raindropRipples?o(96,`
      r=fract(a+t*(1.+f));flatOnGround=true;p.xz=polar(c*tau)*sqrt(b)*2.;
      p.y=.06;sz=vec2(.08+r*.45);alpha=fade(r);
    `,a,3):s()}function ia({recipe:e,mod:t,coarse:o,emit:a,drop:s,bubbles:r,foamBand:n,ripples:l}){l(3),!!e.bubbleSplash?a(92,`
        r=fract(a+t*(.19+.23*d));
        p.xz=polar(b*tau)*(.26+f*1.36)+wind*r*r*.22+polar(r*11.+c*tau)*.18*turb;
        p.y=r*(2.8+1.9*e);sz=vec2(.035+b*b*.25)*(.49+r);
        alpha=fade(r);
      `,`
        float rim=smoothstep(.65,.94,l);
        float light=edge(.113,length(q-vec2(-.26,.59)));
        col=mix(palette(h*.49+.2),tip,rim*.9+light);
        alpha*=edge(.98,l)*(.26+.69*rim+light);
      `):(t||a(1,`
        r=fract(t*.79);
        float theta=tau*v, top=.5+.5*w;
        float petal=.5+.5*cos(11.*theta+.88*sin(5.*theta)+.94*r);
        float teeth=petal*petal*(.61+.39*sin(7.*theta+1.7*r));
        float crown=bell(sat(r*1.22));
        float reach=.13+1.73*pow(r,.66)+top*(.16+.42*crown+.37*teeth);
        p.xz=polar(theta)*reach+wind*.14*r*r;
        p.y=.049+top*crown*(.89+.31*petal+teeth*1.57+.21*sin(theta*4.+3.*r));
        sz=vec2(0.);
        h=.18+.49*top+.072*sin(13.*theta+8.*r);
        alpha=fade(r)*crown;
      `,`
        float y=.5+.5*q.y;
        float bend=.04*sin(23.*q.x+5.*r)+.038*sin(47.*q.x-8.*r);
        float x=q.x*9.+.12*sin(7.*y);
        vec2 cell=vec2(fract(x)-.5,2.38*(y-.43-bend));
        float erosion=.075+.15*smoothstep(.22,.71,r)+.082*cos(7.*floor(x));
        float dist=length(cell)-erosion;
        float lip=.95-y+bend;
        float highlight=edge(.055,abs(lip-.034))+.69*edge(.044,abs(dist-.04));
        float striation=edge(.047,abs(cell.x-.21+.086*sin(8.*y)));
        col=mix(palette(h),tip,sat(highlight+striation*.44));
        alpha*=edge(0.,-lip)*(1.-edge(0.,dist))*(.44+.3*y+.27*highlight);
      `,5,144,!0),!o&&!t&&a(91,`
        r=fract(t*.79-.12*a);
        float theta=tau*c;
        p.xz=polar(theta)*(.38+2.56*r+.27*d)+wind*.14*r*r;
        p.y=.09+bell(r)*(.15+.45*e);
        sz=vec2(.052+.19*b,.041+.11*b);
        h=.7+.3*f;alpha=fade(r)*.89;
      `,r,7),a(216,`
        r=fract(t*.79-a*.137);
        float velocity=.64+1.87*c;
        float height=.43+2.27*e;
        p.xz=polar(tau*b)*(.22+velocity*r)+wind*.17*r*r;
        p.y=.05+bell(r)*height;
        if(${O.slantedSplash}){p.y+=1.2*(1.-r);p.x+=r*1.6;}
        vec2 outflow=polar(tau*b)*velocity+wind*.34*r;
        vec3 dir=mat3(modelViewMatrix)*vec3(outflow.x,height*(4.-8.*r),outflow.y);
        angle=-atan(dir.x,dir.y+.00001);
        float radius=.018+.087*f*f;
        sz=vec2(radius,radius*(1.12+.31*length(dir.xy)));
        alpha=fade(r);
      `,s,8),a(19,`
        r=fract(t*.79-a*.08);
        float z=max(.0,r-v*.31);
        float sp=.9+1.45*c;
        p.xz=polar(b*tau)*(.13+sp*z)+wind*.17*z*z;
        p.y=.035+bell(z)*(.89+1.67*e);
        p.xz+=polar(b*tau+1.571)*w*(.05+.19*d)*sin(3.14159*v)*(1.-r);
        sz=vec2(0.);h=.37+.46*v;alpha=fade(r)*.89;
      `,n,5,16))}function na({emit:e,bubbles:t,droplets:o}){let a=`
      float narrow=${O.narrowFalls}? .28:1.;
      float xx=(b-.5)*3.1;
      p.xz=vec2(xx*narrow,.45*(c-.5))+vec2(.05*sin(t*3.+xx*2.),.38*sqrt(r));
      p.y=.04+(1.-r)*4.68;
      p.xz+=wind*r*r*.053;
      if(${O.splitFalls}&&r>.48)p.x+=sign(xx)*(r-.48)*.7;
    `;e(34,`
      r=v;
    `+a+`
      p.x+=w*(.094+.11*e)*narrow+.038*cos(7.*r+t*2.3+c*14.)*turb;
      sz=vec2(0.);h=.21+.41*a+.14*v;alpha=.84;
    `,`
      float n=n2(vec2(q.y*1.4+k*83.,r*3.15-time*3.74));
      col=palette(h+.26*(n-.5)+.22*smoothstep(.81,.99,abs(q.y)));
      alpha*=smoothstep(.0,.08,r);
    `,4,18),e(304,`
      r=fract(t*(1.08+.43*d)+a);
      r=r*(.34+.66*r);
    `+a+`
      angle=.04*wind.x*r;sz=vec2(.013+.026*d,.08+.56*e*r);
      h=.67+.33*f;alpha=fade(r)*.81;
    `,"alpha*=edge(.98,abs(q.x)+q.y*q.y);",6),e(58,`
      r=fract(a+t*(.53+.61*e));
      p.xz=vec2((c-.5)*3.,.34+(b-.5)*.8)+polar(d*tau)*.56*r+wind*.13*r;
      p.y=.07+.58*r;sz=vec2(.14+.36*r);h=.62+.35*f;alpha=fade(r)*.78;
    `,t,7),o(111)}function ca({emit:e,drop:t,foamBand:o,droplets:a}){let s=`
      float azimuth=(${O.radialFountain}?floor(b*8.)/8.:b)*tau;
      float height=${O.radialFountain}?2.47:(2.64+1.91*c);
      float span=${O.radialFountain}?2.05:.36+1.48*d;
      if(${O.sideFountain}){height=.82;span=1.65;azimuth=.51;}
      if(${O.movingFountain}){height+=.52*cos(3.*t+b);span=1.88;}
      p.y=.05+bell(r)*height;
      p.xz=polar(azimuth)*(r*span)+wind*.21*r*r;
      if(${O.movingFountain}) p.xz+=polar(floor(e*5.)*tau/5.)*1.29;
      p.xz+=polar(e*tau+r*7.)*.044*turb;
    `;e(25,`
      r=v;
    `+s+`
      p.xz+=polar(azimuth+1.57)*w*(.03+.09*a)*(1.-v*.56);
      sz=vec2(0.);h=.36+.23*b+.19*sin(33.*v-14.*t);alpha=.72;
    `,o+"alpha*=1.-smoothstep(.61,.99,r);",4,38),e(231,`
      r=fract(a+t*(.64+.32*c));
    `+s+`
      p.xz+=polar(f*tau)*r*.35;
      vec2 motion=polar(azimuth)*span+wind*.42*r;
      vec3 velocity=mat3(modelViewMatrix)*vec3(motion.x,height*(4.-8.*r),motion.y);
      angle=-atan(velocity.x,velocity.y+.00001);
      sz=vec2(.025+.051*c,.034+.11*d*abs(2.*r-1.));h=.55+.4*f;alpha=fade(r);
    `,t,7),a(73)}function fa({recipe:e,coarse:t,emit:o,drop:a,bubbles:s}){if(!!e.riverWave)o(34,`
        p=vec3((v-.5)*5.1,.12+.04*sin(v*13.-4.*t+2.*i),(i-.5)*2.33+.13*w);
        p.z+=.35*sin(5.*v+t*.45)+wind.y*.045*v;
        sz=vec2(0.);alpha=fade(v);h=.13+b*.36;
      `,`
        float n=n2(vec2(q.x*4.-time*2.1,k*81.+q.y*.5));
        col=palette(h+.19*n+.42*smoothstep(.72,.93,n));
      `,4,35),o(93,`
        r=fract(a+.86*t);p=vec3((r-.5)*5.1,.18+.06*sin(r*13.-4.*t+2.*c),(c-.5)*2.33);
        p.z+=.35*sin(5.*r+t*.45)+wind.y*.045*r;
        sz=vec2(.09+.21*d,.019+.04*b);flatOnGround=true;alpha=fade(r);h=.66+.28*e;
      `,"alpha*=edge(.88,l);",5);else{let n=`
        float z=p.z;
        float water=1.+.11*sin(z*3.+t*3.)+.06*sin(z*7.-t*4.)*turb;
        float curl=smoothstep(.57,1.,u);
        p.x=(r-.5)*4.41-.94*sin(u*4.32)+.64*curl+.09*wind.x+.08*sin(z*5.+t*4.)*curl;
        p.y=.06+water*(1.-cos(u*3.87))*1.42-.59*curl*curl;
      `;o(16,`
        r=fract(t*.47);
        float u=v;
        p.z=(i-.5)*4.76+w*.17;
      `+n+`
        sz=vec2(0.);h=.14+.46*v+.12*a;alpha=fade(r)*.89;
      `,`
        float u=.5+.5*q.x;
        float n=n2(vec2(q.x*5.-3.*time,k*10.+q.y*.6));
        float vein=q.y+.17*sin(11.*u+4.*time+k*9.)+.36*(n-.5);
        float glint=edge(.062,abs(vein-.32))+.55*edge(.046,abs(vein+.48));
        float crest=smoothstep(.66,.93,u+.27*(n-.5));
        float flecks=edge(.19,length(vec2(fract(u*12.-1.8*time)-.5,vein-.35)));
        col=palette(h*.7+.21*n+.16*glint+.42*crest)+tip*flecks*crest;
        alpha*=smoothstep(0.,.09,u);
      `,5,39),t||o(56,`
        r=fract(t*.47);
        float u=.72+.22*c;
        p.z=(i-.5)*4.77;
      `+n+`
        p.y+=.14+.09*sin(8.*t+14.*i);
        sz=vec2(.14+.21*e,.11+.15*b);
        angle=.36*sin(3.*t+i*6.);alpha=fade(r)*.78;
      `,s,6),o(191,`
        r=fract(t*.47);
        float u=.69+.19*f;
        p.z=(c-.5)*4.84;
      `+n+`
        float v2=fract(a+1.65*t);
        float height=.26+.76*e;
        p.x+=v2*(1.15+d);p.y+=bell(v2)*height-v2*v2*2.08;
        p.xz+=wind*.18*v2*v2;
        vec3 velocity=mat3(modelViewMatrix)*vec3(1.15+d,height*(4.-8.*v2)-4.16*v2,.0);
        angle=-atan(velocity.x,velocity.y+.00001);
        sz=vec2(.017+.071*b*b,.026+.145*b*abs(2.*v2-1.));alpha=fade(v2)*fade(r);h=.62+.38*f;
      `,a,7)}}function pa({recipe:e,mod:t,emit:o,glow:a,embers:s}){let r=!!e.flameJet,n=!!e.candleFlame;o(1,`
      flatOnGround=true;p.y=.049;
      sz=vec2(${O.smallFlameBase}?.84:2.08)*(1.+.037*sin(t*11.));h=.51;
      if(${O.leftFlame})p.x=-1.52;
    `,a,2,1,!0);let l=`
      p.xz=polar(tau*c)*(.79-.59*r)*e+wind*.29*r*r;
      p.xz+=polar(2.6*t+a*tau+6.*r)*(.03+.19*r)*turb;
      p.y=.11+r*(1.85+1.93*b);
      float span=(1.-r*.78)*(.33+.47*d);
      angle=atan(-.21*wind.x*r+.19*sin(4.*r+t*3.+e*13.),1.);
      if(${O.compactFlame}){p.xz*=.38;span*=.59;p.y*=.77;}
      if(${O.twinFlame})p.x+=sign(f-.5)*.81;
      if(${O.leftFlame}){
        p=vec3(r*4.58-2.2,1.43+p.x*(.21+1.45*r),p.z);
        angle-=1.571;span*=.67+1.18*r;
      }
      sz=vec2(span,span*1.98);
    `;o(n?10:29,`
      r=fract(a+t*(.74+.48*b));
    `+l+`
      alpha=fade(r)*.89;
    `,`
      float y=.5+.5*q.y;
      vec2 xy=vec2(q.x*1.84+k*61.,y*3.48-2.7*time);
      float n=.66*n2(xy)+.34*n2(xy*2.35+time*.33)-.5;
      float swish=.14*sin(6.*y+time*4.9+k*7.)*y;
      float width=abs(q.x+swish)+.11*y;
      float d=width+.82*q.y*q.y+.37*y+n*.52;
      float heat=sat(1.-.7*d-.5*r);
      if(mode==2.)heat=floor(heat*4.)*.33;
      col=${O.invertHeat}?palette(1.-heat):palette(heat);
      alpha*=mode==0.?sat((1.-d)*1.62):edge(.92,d);
    `,6),o(n?6:15,`
      r=fract(a+t*(.85+.22*b));
    `+l+`
      p.y*=.71;p.z+=.13;sz*=.69;alpha=fade(r);
    `,`
      float x=q.x+.21*sin(time*6.+q.y*4.+k*23.);
      float dist=abs(x)*1.13+q.y*q.y*.83+.34*q.y;
      col=palette(.93-.36*r-.17*dist);
      alpha*=mode==0.?sat(1.-dist):edge(.69,dist);
    `,7),!t&&!r&&!n&&s(51)}function da({recipe:e,mod:t,emit:o,glow:a,ember:s,embers:r}){t||e.risingSparks?r(t?183:225):(o(220,`
        r=fract(a+t*(.84+.52*e));
        vec2 direction=polar(b*tau);
        float speed=1.38+1.69*d, elevation=1.4+1.6*c;
        p.xz=direction*r*speed+wind*.15*r*r;
        p.y=1.14*(1.-r)+bell(r)*elevation;
        if(${O.lowSparks}){p.y*=.46;p.x+=1.36*r;}
        vec3 dir=mat3(modelViewMatrix)*vec3(direction.x*speed,elevation*(4.-8.*r)-1.14,direction.y*speed);
        angle=-atan(dir.x,dir.y);
        sz=vec2(.047+.038*f,.09+.052*length(dir.xy))*(1.-r*.68);
        h=.53+.42*b;alpha=fade(r);
      `,s,9),o(1,`
        p.y=${O.lowSparks}?.53:1.13;
        sz=vec2(1.05,.92)*(.89+.099*cos(21.*t));h=.72;
      `,a,8,1,!0))}function ma({emit:e,star:t,cloud:o}){let a=`
      float pulse=fract(.67*t);
      float stepId=${O.tripleBurst}?floor(c*3.):0.;
      r=fract(pulse-.15*stepId-.084*b);
      float reach=1.-pow(1.-r,3.);
      vec2 dir=polar(a*tau);
      float height=1.36;
      float speed=1.13+1.83*d;
      p.xz=dir*speed*reach+wind*.23*r*r;
      if(${O.tripleBurst})p.x+=1.76*(stepId-1.);
      p.y=height*(1.-r)+bell(r)*(.22+2.54*e);
      alpha=fade(r);
    `;e(178,a+`
      vec3 velocity=mat3(modelViewMatrix)*vec3(dir.x*speed,2.4*e-.42-r*1.43,dir.y*speed);
      angle=-atan(velocity.x,velocity.y);
      sz=vec2(.063+.084*b,.17+(1.-r)*.83*f)*(1.-.63*r);
      h=.78-.43*r+.25*d;
    `,`
      float dist=abs(q.x)+abs(q.y)*.86;
      col=mix(col,tip,edge(.34,dist));
      alpha*=edge(.81,dist);
    `,8),e(26,a+`
      p.xz*=.59;p.y*=.88;sz=vec2(.29+.74*r);angle=a*tau+t;
      alpha*=1.-r;h=.81-.67*r;
    `,o,5),e(1,`
      r=fract(.67*t);p.y=1.37;sz=vec2(.36+2.6*pow(r,.43));
      h=.88;alpha=max(0.,1.-1.4*r);angle=r*1.4;
    `,t,10,1,!0)}function ha({film:e,emit:t}){t(94,`
      r=fract(.64*t-.14*b);
      float az=tau*a, width=.042+.138*d*d, height=width*(1.38+1.28*f);
      ${e?"width*=.24+.78*f*f;height*=.39+.81*e*e;":""}
      vec2 dir=polar(az);
      float fall=min(r/.78,1.);
      p.xz=dir*(.26+2.41*c)*pow(r,.71)+wind*.12*r*r;
      p.y=1.2*(1.-fall)+bell(fall)*(.48+2.34*e)+.11;
      if(r>.78)p.y+=bell((r-.78)/.22)*.39*e;
      if(${O.spiralShards}){
        r=fract(a+t*.19);
        p.xz=polar(t*1.27+tau*d)*(.33+1.69*b)+wind*.1*r;
        p.y=.28+4.18*r;
      }
      if(${O.lateralShards}){
        height*=1.71;
        p.x=(r-.5)*5.7;p.y=1.61+(e-.5)*2.8*r;
      }
      float phi=v*tau+r*7.+c*tau;
      vec3 point=vec3(cos(phi)*width,0.,sin(phi)*width);
      if(w>0.)point=vec3(0.,height,0.);
      point.xy=spin(r*8.+az)*point.xy;
      point.yz=spin(4.*r+d*tau)*point.yz;
      p+=point;h=.24+.39*b+.2*cos(phi)+.1*w;sz=vec2(0.);
      alpha=fade(r);
    `,`
      ${e?`
      vec3 norm=normalize(cross(dFdx(vec3(q,h)),dFdy(vec3(q,h)))+vec3(.00001));
      float noise=n2(q*28.+k*79.);
      float streak=abs(sin(h*17.+time*2.41));
      float edgeF=pow(streak,34.)*pow(abs(norm.z),6.);
      col=palette(.23+.56*h)*(.16+.48*noise+.23*abs(norm.y))+tip*(.08+edgeF*1.54);
      `:"col=palette(h+.18*step(.5,q.y));"}
      if(${O.rainbowShards})col=.53+.47*cos(k*tau+vec3(0.,2.1,4.2));
    `,7,5),t(72,`
      r=fract(.64*t-.12*b);
      p.xz=polar(tau*a)*(1.+1.86*e)*r+wind*.11*r;
      p.y=1.17*(1.-r)+bell(r)*(.13+1.97*c);
      sz=vec2(.023+.05*b);h=.73+.26*f;alpha=fade(r);angle=a*tau+6.*r;
    `,"alpha*=edge(.91,abs(q.x)+abs(q.y));",8)}function ee(e,t){let o=new Float32Array(e*4),a=new Float32Array(e*4);for(let s=0,r=0;s<e;s++,r+=4)o[r]=t(),o[r+1]=t(),o[r+2]=t(),o[r+3]=t(),a[r]=t(),a[r+1]=t(),a[r+2]=(s+.5)/e,a[r+3]=s;return[o,a]}function oe(e,t,o=256){let a=new Uint8Array(t*t);for(let r=0;r<a.length;r++)a[r]=e()*o;let s=new ke(a,t,t,vo);return s.wrapS=s.wrapT=Xt,s.magFilter=s.minFilter=Zt,s.needsUpdate=!0,s}var ua=`
    uniform float time,code,turb,mode,extra;
    uniform vec2 wind;
    uniform vec3 base,mid,tip;
    varying vec4 info;
    varying vec2 coord;
    const float tau=6.28318530718;
    float bell(float a){return max(0.,4.*a*(1.-a));}
    float fade(float a){return smoothstep(0.,.09,a)*(1.-smoothstep(.68,1.,a));}
    ${Qt}
    vec3 palette(float h){return mix(mix(base,mid,sat(2.*h)),tip,sat(2.*h-1.));}
  `;function ll(e){let t=new Mo,o=new At(6*(e+1),3),a=2*(e+1)>65535?Kt:Jt,s=new a(6*e,1),r=s.array;for(let n=0;n<=e;n++){let l=n*2,f=2*n/e-1;if(o.setXYZ(l,f,-1,0),o.setXYZ(l+1,f,1,0),n===e)break;let m=n*6;r[m]=l,r[m+1]=l+2,r[m+2]=l+1,r[m+3]=l+1,r[m+4]=l+2,r[m+5]=l+3}return t.setAttribute("position",o),t.setIndex(s),t}function va(e,t,{kind:o,density:a,mod:s,smoothness:r,extraCount:n,random:l}){let f=0,m;return function(x,b,h,y=6,i=1,v=!1){let u=v?x:Math.max(1,Math.round(x*n*a*(s?.44:1)));i>12&&(i=Math.max(9,Math.ceil(i*r)));let k=ll(i),[g,p]=ee(u,l);k.setAttribute("randoms",new pt(g,4)),k.setAttribute("offsets",new pt(p,4)),k.instanceCount=u;let c=h.includes("n2(");c&&!m&&(m=oe(l,128),m.userData.shared=!0,t.grain.value=m);let d=bt({uniforms:t,side:yt,transparent:!0,depthWrite:!1,toneMapped:!1,forceSinglePass:!0,chunks:["sat","spin"],vertex:ua+`
        attribute vec4 randoms,offsets;
        void main(){
          float t=time, a=randoms.x,b=randoms.y,c=randoms.z,d=randoms.w;
          float e=offsets.x,f=offsets.y,i=offsets.z,j=offsets.w;
          float r=fract(a+t*.5), h=c, alpha=1., angle=0.;
          float v=(position.x+1.)*.5, w=position.y;
          vec3 p=vec3(0.);
          vec2 sz=vec2(.1);
          coord=position.xy;
          bool flatOnGround=false;
          ${b}
          info=vec4(r,h,alpha,e);
          vec2 q=spin(angle)*(position.xy*sz);
          if(flatOnGround) p.xz+=q;
          vec4 mv=modelViewMatrix*vec4(p,1.);
          if(!flatOnGround) mv.xy+=q*length(modelViewMatrix[0].xyz);
          gl_Position=projectionMatrix*mv;
        }`,fragment:ua+(c?`
        uniform sampler2D grain;
        float n2(vec2 xy){
          vec2 u=fract(xy);
          return texture2D(grain,(floor(xy)+.5+u*u*(3.-2.*u))/128.).r;
        }`:"")+`
        float edge(float x,float dist){
          float aa=max(.008,.66*fwidth(dist));
          return 1.-smoothstep(x-aa,x+aa,dist);
        }
        void main(){
          vec2 q=coord;
          float r=info.x,h=info.y,k=info.w,alpha=info.z,l=length(q);
          vec3 col=palette(h);
          ${h}
          if(alpha<.003)discard;
          gl_FragColor=vec4(col,sat(alpha));
        }`});c&&(f++,d.addEventListener("dispose",function w(){d.removeEventListener("dispose",w),--f===0&&m.dispose()}));let M=new dt(k,d);M.frustumCulled=!1,M.renderOrder=y,M.name="VFX · "+o,e.add(M)}}var rl=new Map(Object.entries({steps:la,dust:e=>Pe(e,{dusty:!0}),smoke:Pe,mist:e=>Pe(e,{fog:!0}),rain:He,snow:e=>He(e,{snow:!0}),wind:e=>Ne(e,{wind:!0}),leaves:Ne,motes:$e,fireflies:e=>$e(e,{bugs:!0}),stars:e=>$e(e,{stars:!0}),ripple:ra,splash:ia,waterfall:na,fountain:ca,wave:fa,flame:pa,sparks:da,burst:ma,shards:ha})),il=new Map(Object.entries({wind:2.55,motes:2.55,fireflies:2.55,stars:2.55,shards:2.55,leaves:1.65}));function wa(e,t){let{kind:o,id:a=1,seed:s=1,colors:r,style:n="stylized",density:l=1,turbulence:f=1,mod:m=!1}=t,z=n==="cinematic",x=t.quality==="eco"||t.lod>=2,b=[1,.84,.62,.44][t.lod]??1,h=z&&il.get(o),y=h?t.quality==="eco"?1.3:h:1,i={time:{value:0},wind:{value:new ut},code:{value:a},turb:{value:f},mode:{value:z||n==="natural"?0:n==="toon"?2:1},extra:{value:m?1:0},base:{value:new Z(r[0])},mid:{value:new Z(r[1])},tip:{value:new Z(r[2])},grain:{value:null}},v=Tt(((s|0)^Math.imul(a,456791))>>>0),u=va(e,i,{kind:o,density:l,mod:m,smoothness:b,extraCount:y,random:v}),k=(d=5)=>u(d,`
    r=fract(t*.61+i);
    flatOnGround=true;
    float rad=.1+2.35*pow(r,.74);
    sz=vec2(rad);
    p.y=.047+.01*e;
    p.xz+=wind*r*.038;
    alpha=fade(r)*(.95-.32*extra);
    if(${O.raisedRings})p.y=1.6;
    if(${O.risingRings})p.y+=1.8*r;
  `,ya,3),g=()=>u(1,`
    flatOnGround=true;p.y=.028;sz=vec2(2.42);
  `,`
    vec2 uv=q*3.1+wind*.07*time;
    float n=n2(uv+time*.34)+.5*n2(uv*2.1-time*.51);
    float rad=l+.12*n;
    float wave=.5+.5*sin(n*14.+rad*19.-time*2.);
    float foam=smoothstep(.90,.99,wave);
    col=palette(.14+.24*wave+.34*foam+.16*n);
    alpha*=edge(.98,rad)*(.74+.22*foam);
  `,1,1,!0),p=(d=130)=>u(d,`
    r=fract(t*(.8+.51*b)+a);
    p.xz=polar(tau*c)*(.21+r*(.7+1.6*d))+wind*r*r*.12;
    p.y=.06+bell(r)*(.13+.8*e);
    sz=vec2(.022+.044*f,.039+.055*f);
    vec2 outflow=polar(tau*c)*(.7+1.6*d)+wind*.24*r;
    vec3 velocity=mat3(modelViewMatrix)*vec3(outflow.x,(4.-8.*r)*(.13+.8*e),outflow.y);
    angle=-atan(velocity.x,velocity.y+.00001);
    alpha=fade(r);h=.52+.47*b;
  `,ga,8),c=(d=136)=>u(d,`
    r=fract(a+t*(.4+.42*b));
    float high=r*(2.5+2.1*e);
    float turn=tau*(c+r*(.29+e*.24));
    float rad=(.2+1.2*f)*(.48+r);
    if(${O.tallEmberSpiral}){
      turn=tau*(a+c+r*1.14);
      rad=(.44+d*.68)*(1.+r*1.63);
      high=r*5.25;
    }
    p.xz=polar(turn)*rad+(wind*.24*r*r)+polar(t*2.+b*tau)*.09*turb;
    p.y=.04+high;
    angle=atan((.72*sin(turn)-wind.x*.16),1.);
    sz=vec2(.027+.057*d,.046+.1*d)*(1.-r*.58);
    h=.5+.5*f;alpha=fade(r)*(.83+.17*cos(t*13.+c*17.));
  `,xa,10);return rl.get(o)?.({recipe:t,film:z,mod:m,coarse:x,emit:u,glow:nl,star:cl,drop:ga,ember:xa,bubbles:fl,foamBand:pl,cloud:dl,ring:ya,ripples:k,surface:g,droplets:p,embers:c}),(d,M=0,w=0)=>{i.time.value=d,i.wind.value.set(M,w)}}var nl=`
    float g=max(0.,1.-l);
    col=mix(col,tip,smoothstep(.35,.91,g));
    alpha*=g*g;
  `,cl=`
    float glint=abs(q.x*q.y)*46.+l;
    float core=edge(.94,glint);
    float glow=max(0.,1.-l);
    col=mix(col,tip,core);
    alpha*=core+glow*glow*(mode==2.?.15:.85);
  `,ga=`
    float stretch=sat(.21+.74*k+.28*abs(2.*r-1.));
    vec2 p=q*vec2(1.,.94);
    float head=length(p-vec2(0.,.19))-.65;
    float tail=length(p-vec2(0.,clamp(p.y,-.79*stretch,.17)))-(.43+.4*p.y)*stretch;
    float d=min(head,tail)-.16*pow(sat(1.-abs(head-tail)/.64),2.);
    float f=sat(1.+d*1.63);
    float caustic=edge(.123,abs(d+.14))*(.36+.6*sat(.28-p.y));
    float spec=edge(.13,length((p-vec2(-.28,.45))*vec2(1.13,.77)));
    float rim=edge(.052,abs(d+.038));
    if(mode==2.){
      col=mix(base,mid,step(.03,p.y-f*.18));
      col=mix(col,tip,sat(caustic*.8+spec+rim*.58));
      alpha*=.96;
    }else{
      col=mix(base,mid,.39+.47*sat(.46+p.y-.58*f));
      col=mix(col,palette(h),.29)+tip*(.4*f*f+caustic*.75+1.57*spec+.32*rim);
      alpha*=.58+.39*f+spec;
    }
    alpha*=edge(0.,d);
  `,xa=`
    float g=max(0.,1.-l);
    float d=length(vec2(q.x,q.y-clamp(q.y,-.45,.42)))-(.17+.088*q.y);
    float core=edge(.01,d);
    col=mix(mid,palette(.65+.4*h),core)*(.84+.76*edge(-.07,d));
    alpha*=.72*g*g+core;
  `,fl=`
    vec2 z=vec2(q.x*1.64,q.y*1.47);
    float a=length(z-vec2(.33,.22))-.74;
    float b=length(z-vec2(-.51,.06))-.61;
    float c=length(z-vec2(.07,-.39))-.65;
    float field=min(a,min(b,c));
    float rims=min(abs(a+.08),min(abs(b+.08),abs(c+.08)));
    float glint=edge(.085,rims);
    col=mix(mid,tip,sat(.34+.6*q.y+glint*.71));
    alpha*=edge(.0,field)*(.36+.51*glint+.14*sat(q.y+.5));
  `,pl=`
    float across=abs(q.y);
    float ripple=.11*sin(14.*q.x-7.*time+k*19.)+.043*sin(35.*q.x+k*13.);
    float distanceToLip=across-.78-ripple;
    float reflected=edge(.08,abs(distanceToLip+.13));
    float fillet=edge(.07,abs(q.y-.31-ripple));
    col=mix(palette(h*.68),tip,sat(reflected+fillet*.49+across*.23));
    alpha*=edge(0.,distanceToLip);
  `,dl=`
    vec2 u=q*2.7+vec2(k*77.,-time*.43);
    float n=n2(u)*.53+n2(u*2.3+time*.36)*.3+n2(u*4.9)*.17;
    float dist=l-(n-.5)*.49;
    float z=sat(1.-dist+.16*q.y);
    col=mix(palette(h*.68),tip,(.1+.52*n)*z);
    if(mode==2.){
      alpha*=edge(.77,dist)*.89;
      col=palette(h*.44+step(.52,z)*.28+step(.69,z)*.17);
    }else{
      alpha*=mode==1.?smoothstep(.02,.49,1.-dist)*(.42+.66*n):sat((1.-l)*1.6*n+.48*n-.29)*edge(1.,l);
    }
  `,ya=`
    float a=atan(q.y,q.x);
    float wave=sin(a*5.+time*2.7+k*17.)+.43*sin(a*13.-time*2.);
    float d=l-.84-(.011+.009*turb)*wave;
    float mainRing=edge(.024,abs(d));
    float broken=edge(.009,abs(d+.109+.021*wave))*smoothstep(-.64,.18,wave);
    float wake=edge(.007,abs(d-.058))*(.48+.38*sin(17.*a+time*3.));
    float bead=length(vec2(fract(a*7.63944)-.5,d*9.+.39));
    float foam=edge(.21,bead)*smoothstep(-.38,.73,wave);
    col=mix(mid,tip,sat(.27+.26*cos(a*3.+r*tau)+foam+.43*mainRing));
    alpha*=mainRing+.83*broken+wake+foam+.21*max(0.,1.-l);
  `;var{sin:Bt,cos:Ee,PI:ba}=Math;function za({recipe:e,seed:t,shape:o,tau:a,hash:s,clamp:r,root:n,cinematic:l,lod:f,detail:m,push:z,u:x,draw:b,opacity:h,ribbons:y}){function i(g,p=1,c={}){let{shield:d=0,black:M=0,hex:w=0}=c,q=l&&!!e.rockyCore,F=m?l?68:48:f===3?20:32,P=q?new zo(p,[12,9,6,4][f]??9):new Se(p,F,Math.floor(F*.625));if(q){let S=P.attributes.position;for(let $=0;$<S.count;++$){let A=S.getX($),V=S.getY($),T=S.getZ($),j=1+.088*Bt(A*11+t)*Bt(V*14-T*3)+.069*Ee(V*7-A+T*24)+.041*Bt(61*V+A*53-T*26);S.setXYZ($,A*j,V*j,T*j)}P.computeVertexNormals()}let C=b(P,`
      vec3 v=normalize(vp);
      float edge=pow(1.-sat(dot(normalize(vn),normalize(ve))),1.45);
      float a1=atan(v.x,v.z+.00001);
      vec2 coord=vec2(a1*2.+tm,v.y*6.-tm*.4);
      float spirals=mist(rot(tm*.22+v.y*2.)*v.xz*4.5+v.y+vec2(tm*.21,v.y-tm*.28));
      float veins=.5+.5*sin(v.y*14.+a1*3.+turb*spirals*9.-tm*2.);
      float glint=pow(max(0.,dot(normalize(vn),normalize(vec3(-.32,.56,1.)))),40.);
      float pattern=0.;
      if(hex>.5){
        const vec2 S=vec2(1.,1.73205);
        vec2 grid=vec2(uv0.x*30.,uv0.y*15.);
        vec2 x=mod(grid,S)-S*.5;
        vec2 y=mod(grid+S*.5,S)-S*.5;
        vec2 g=abs(dot(x,x)<dot(y,y)?x:y);
        float dist=max(g.x,dot(g,vec2(.5,.866025)));
        pattern=ink(dist-.49,.016);
      }
      if(shield>.5) {
        float ring=exp(-28.*abs(length(v-vec3(.26,.26,.93))-fract(tm*.41)*2.));
        float scan=pow(.5+.5*sin(v.y*3.-tm*2.5),12.);
        float detail=pattern*(.3+.3*spirals+.42*scan);
        col=hue(.22+edge*.78+detail*.69+scan*.21+ring*.8+glint);
        a=.18+.69*edge+detail+.14*spirals+glint*.5+ring*.73+.05*veins;
      } else {
        float color=(.21+spirals*.56+.15*veins+.58*glint)*(1.-black);
        col=mix(hue(color),c0*.065,black)+c2*pow(edge,3.);
        col+=c1*edge*1.1;
      }
${l?`
      vec2 sheet=v.xy*3.1+v.z*vec2(1.63,-1.37);
      float cloud=vapor(sheet*1.8-vec2(tm*.14,tm*.27));
      float striation=vapor(sheet*4.+cloud*2.7+tm*.41);
      float filigrain=noise2d(sheet*41.);
      float discharge=vein((sheet+.39*cloud)*4.3+tm*.16,28.);
      if(shield>.5){
        float arc=length(v-vec3(.26,.26,.93));
        float surge=abs(arc+.13*(cloud-.5)-fract(tm*.41)*2.);
        float front=exp(-surge*18.);
        float blast=pow(sat(1.-surge),8.)*discharge;
        float crackle=discharge*pow(sat(cloud*1.46),3.)*striation;
        float grain=step(.73,filigrain)*striation*edge;
        float mesh=pattern*(.09+.59*cloud*cloud+.79*front+.24*edge);
        float glancing=pow(edge,.63)*(.4+.47*cloud);
        float sparkle=pow(edge,4.)*2.;
        float charge=sat(mesh+.19*front+.57*blast+glancing+.48*crackle+.38*grain);
        col=plasma(.11+.83*charge+.23*edge+.25*discharge+.64*blast)+c2*(sparkle+.34*glint);
        a=.042+.49*mesh+.17*cloud*striation+.86*glancing+glint*.43+.33*crackle+.56*front+.42*blast;
      }else if(rock>.5){
        vec2 st=(vp.xy+vec2(.73,.45)*vp.z)*4.1;
        float coarse=vapor(st);
        float slag=vapor(st*3.3+coarse*2.2);
        float pit=vein(st*1.33+slag,28.);
        vec3 N=normalize(cross(dFdx(ve),dFdy(ve)));
        float diffuse=.09+max(0.,dot(N,normalize(vec3(-.5,.9,.8))));
        float temperature=smoothstep(.34,.8,coarse+.12*slag);
        float cracks=pit*smoothstep(.25,.65,coarse);
        float emission=sat(temperature*.91+cracks*.76+edge*.54)*.98;
        vec3 mineral=mix(vec3(.021,.017,.014),c0*.16,coarse)*diffuse*(.17+.91*slag);
        col=mineral+plasma(emission+.18)*emission*(.07+hotStone*1.63);
      }else if(nova>.5){
        float shell=pow(edge,1.32);
        float filament=vein(sheet*2.6+tm*.28+striation,21.);
        float impact=cloud*striation*1.47+.63*filament*striation;
        col=plasma(impact+.29+.45*shell);
        a=(.092+.18*cloud+.62*shell+.71*filament*striation)*smoothstep(.17,.57,cloud+.21*filament);
      }else{
        float whorl=vapor(rot(2.4*cloud+tm*.33)*sheet*1.78+vec2(.51,tm*.37));
        float plume=vapor(sheet*2.2+1.6*whorl+vec2(-tm*.28,.16));
        float fold=exp(-abs(plume-.57)*23.);
        float corona=sat(whorl*.53+striation*.33+fold*.35+.45*edge);
        col=mix(plasma(.21+corona),c0*.024+vec3(.003),black);
        col+=plasma(.57+edge*.41)*pow(edge,2.)*(.54+.71*cloud);
        a=black>.1?1.:sat(.51+plume+.4*discharge-edge*.31);
      }
`:""}
    `,{parent:g,order:2,vertex:"",attrs:"",extra:{shield:x(d),hex:x(w),black:x(M),rock:x(q?1:0),hotStone:x(e.hotStone?1:0),nova:x(o.shock?1:0)}});return C.material.side=Rt,C}function v(g,p=1.5,c=3,d=.42){y(c,54,(M,w,q,F,P,C)=>{let S=M*a/c+q*(1.9+.3*s(M))-w*4.7,$=p*(1+(l?.04:.12)*Bt(2*S+q*.7+M*2.1)),A=Ee(S)*$,V=Bt(S)*$,T=d*Bt(3.84*M+.37*q+2);C(A,V*Bt(T)+.15*Bt(q*2+M*4.1),V*Ee(T),(.08+.07*s(M))*Bt(ba*w)*(l?.37:1),l?.52:.9)},1,1,g)}function u(g=n,p=1.2,c=5.75,d=1){let M=b(new qe(p*.77,p,c,48,1,!0),`
      float up=uv0.y;
      float face=abs(dot(normalize(vn),normalize(ve)));
      float v=.5+.5*cos(tau*uv0.x*19.+up*.17*turb*sin(tm*.7));
      float bands=pow(v,8.)*(.44+.56*sin(tau*uv0.x*5.-tm*1.4));
      float pulse=.5+.5*sin(up*6.-tm*2.);
      float rays=pow(face,6.);
      float core=pow(face,24.);
      col=hue(.21+.31*rays+.38*core+.28*bands+.1*pulse);
      a=(.14+rays*.34+core*.55+bands*.29+pulse*.11)
        *smoothstep(.06,.68,face)*(1.-smoothstep(.62,1.,up));
${l?`
      float n=vapor(vec2(uv0.x*95.+variation+sin(up*7.-tm)*.5,up*3.6-tm*.48));
      float thread=vapor(vec2(uv0.x*188.+6.*n,up*1.6-tm*.68));
      float ribbon=pow(thread,3.)*4.;
      float charge=.23*n+.54*ribbon+.63*core;
      a*=.68*(.21+1.31*thread)*smoothstep(.28,.71,n)+.18*core;
      col=plasma(charge+.2*up);
`:""}
    `,{parent:g,order:3});return M.material.side=Rt,M.position.y=c/2,z((w,q,F)=>{let P=1+.07*Bt(w*3.1)+.035*Bt(8*w);M.scale.set(P,1,P),M.rotation.y=w*.27;let C=.003*F,S=-.003*q;M.rotation.x=C,M.rotation.z=S,M.position.x=-S*c*.5,M.position.z=C*c*.5,h(M,d)}),M}function k(g,p,c,d,M,w=.43){let q=o.groundCrack&&c<1||o.fall,F=b(new E(M,M),`
      float age=contactAge;
      float theta=atan(p.y,p.x+.00001);
      float noiseS=mist(6.6*p+vec2(age*1.6,variation));
      float front=r-.82*sqrt(age)+.094*(noiseS-.51);
      float edge=ink(front,.018+.017*noiseS);
      float fine=ink(front+.061+.015*noiseS,.007);
      float shell=exp(-abs(front)*8.);
      float rays=pow(.5+.5*cos(theta*27.+noiseS*8.6),13.);
      float core=exp(-5.4*r)*pow(1.-age,3.)*2.7;
      float cloud=.37*shell*(noiseS+.71*rays);
      a=(edge*.54+fine*.36+cloud+core)*(1.-age)*(1.-smoothstep(.74,1.,r));
      col=hue(.47+.41*edge+.25*rays+.56*core);
      ${l?`
      float debris=vein(p*13.4+noiseS*2.1,19.)*shell;
      a+=debris*.45*(1.-age)*(1.-smoothstep(.74,1.,r));
      col=plasma(.38+.41*edge+.38*debris+.4*cloud+.41*core);
      `:""}
    `,{parent:n,order:6,vertex:q?"":`
      mv=modelViewMatrix*vec4(0.,0.,0.,1.);
      mv.xy+=position.xy*length(modelViewMatrix[0].xyz);
    `,attrs:"",extra:{contactAge:x(0)}});F.material.blending=tt,F.position.set(p,q?.063:c,d),q&&(F.rotation.x=-ba*.5),o.slashPressure&&h(F,e.softSlashPressure?.26:.53),F.frustumCulled=!1,z(P=>{let C=(P-g*(e.duration||1))/w;F.visible=C>=0&&C<1,F.material.uniforms.contactAge.value=r(C)})}return{core:i,swirl:v,pillar:u,pressure:k}}function ka({recipe:e,style:t,density:o,mod:a,shape:s,hash:r,root:n,cinematic:l,lod:f,detail:m,push:z,u:x,draw:b}){function h(i,v,u,k=1,g=0,p=n){let c=typeof u=="function"?u:u.sample,d=u.prepare;!s.fixedKnots&&v>=20&&(v=Math.max(14,Math.ceil(v*(m?l&&f===0?1.57:1.12:f===3?.48:.73))));let M=(v+1)*i*2,w=new Float32Array(M*3),q=new Float32Array(M*3),F=new Float32Array(M*2),P=new Float32Array(M*2),C=[],S=new Vt;for(let I=0,L=0;I<i;I++)for(let D=0;D<=v;D++,L+=2)F[2*L]=F[2*L+2]=D/v,F[2*L+3]=1,D<v&&C.push(L,L+1,L+2,L+1,L+3,L+2);S.setIndex(C);let $=(I,L,D)=>S.setAttribute(I,new ie(L,D).setUsage(Dt));$("position",w,3),$("normal",q,3),$("uv",F,2),$("stroke",P,2);let A=b(S,`
      float d=abs(p.y);
      float pixel=clamp(.53*fwidth(p.y),.011,.23);
      float hard=mix(.14,.28,mode);
      float shine=1.-smoothstep(hard-pixel*.43,hard+.12+pixel*.41,d);
      float rim=1.-smoothstep(.25,.65,d);
      float glow=pow(max(0.,1.-d),1.6);
      float flick=.08*sin(tm*6.-uv0.x*32.);
      col=hue(.21+.48*rim+.37*shine+flick);
      a=shine*.71+rim*.28+glow*.92;
      if(skin>.5 && skin<1.5){
        float v=.33+.43*uv0.y+.1*sin(tm*3.-p.x*8.);
        col=hue(v+.32*ink(uv0.y-.845,.043));
        a=(1.-smoothstep(.8,1.,d))*(.12+uv0.y+.29*mode);
      }else if(skin>1.5){
        col=mix(c0*.24,hue(1.-d*2.),shine);
        a=1.-smoothstep(.68,.92,d);
      }
${l?`
      vec2 along=vec2(uv0.x*6.-tm*2.7+variation,uv0.y*4.);
      float roll=vapor(along+vec2(.26*tm,1.3));
      float fiber=vapor(vec2(uv0.x*11.-tm*5.,uv0.y*19.+roll*3.1*turb));
      float bias=.88+.16*sin(uv0.x*8.+tm*5.)+.16*roll;
      float abrasion=pow(sat(1.-roll),2.);
      float off=p.y+(roll-.5)*.21*turb;
      float width=clamp(fwidth(off)*.58,.012,.22);
      ${m?`
      float gust=noise2d(vec2(uv0.x*27.-tm*6.+variation,uv0.y*11.+fiber*1.21));
      float silk=ink(off-.27-.14*(roll-.5)-.08*(gust-.5),width+.014);
      float rimGrain=exp(-abs(fiber*.71+gust*.29-.51)*34.);
      `:"float gust=roll,silk=0.,rimGrain=0.;"}
      float hair=ink(off,width+.021);
      float vein1=ink(off+(.25-.11*roll),width+.012);
      float vein2=ink(off-(.41+.085*roll),width);
      float tail=pow(sat(1.-d),1.5);
      float wash=sat(1.4*tail-.4+fiber*.8)*smoothstep(.25,.68,roll);
      if(skin<.5){
        float filaments=ink(fiber-.54,.021)*tail;
        float energy=hair*.81+.21*vein1+.14*vein2+.76*exp(-abs(off)*9.)+.51*wash+.39*filaments;
        energy+=.22*silk*gust+.33*rimGrain*tail;
        a=energy*bias*(1.-smoothstep(.75,1.,d));
        col=plasma(.17+.65*energy+.31*hair+.19*fiber);
      }else if(skin<1.5){
        float spine=off-.59;
        float rimLit=ink(spine,.025+width);
        float tendril=ink(spine+.113+.03*roll,width)*.75;
        float fold=ink(spine+.67+.1*roll,width)*.34*smoothstep(.26,.65,fiber);
        float padding=smoothstep(-1.,.51,off)*(1.-smoothstep(.62,1.,off));
        float soot=smoothstep(.12,.94,fiber)*padding;
        float pulse2=exp(-abs(spine)*9.);
        float flow=exp(-abs(fiber-.57)*46.)*padding;
        float arc=ink(spine+.26+.072*gust+.09*fiber,width)*(.28+.73*gust);
        float heat=.32*wash+.22*flow+.39*soot+.59*pulse2+rimLit+.27*tendril+.22*fold;
        heat+=.3*arc+.19*rimGrain*padding;
        col=plasma(.91*heat*bias+.15+.09*roll);
        a=(.26*wash+soot+.61*pulse2+.39*flow+rimLit+.6*tendril+fold+.37*arc)
           *(.72+.49*roll)*(1.-smoothstep(.79,1.,d));
      }else{
        float split=abs(off)+.31*(fiber-.53);
        float depth=1.-smoothstep(.03,.61,split);
        float lava=exp(-split*split*70.)*smoothstep(.21,.57,roll);
        float heat=exp(-abs(split-.41)*22.)*.61*roll;
        col=mix(vec3(.006,.004,.003),plasma(.41*roll+.9*lava+.66*heat),sat(lava+.58*heat));
        a=sat(depth+heat+.28*wash)*(1.-smoothstep(.72,.93,d));
      }
`:""}
${!l&&t!=="toon"?`
      float twine=noise2d(vec2(uv0.x*13.-tm*4.+variation,p.y*5.));
      float peel=ink(p.y+.32+.1*(twine-.5),.016+pixel);
      float braid=ink(p.y-.52+.17*(twine-.5),.021+pixel);
      col+=c2*(.22*peel+.14*braid)*(.37+twine);
      a*=.83+.28*twine;
`:""}
    `,{parent:p,order:4,vertex:`
      vec2 delta=(modelViewMatrix*vec4(normal,0.)).xy;
      vec2 side=vec2(-delta.y,delta.x)/max(.00001,length(delta));
      mv.xy+=side*stroke.x*length(modelViewMatrix[0].xyz);
      vis=stroke.y;
    `,attrs:"attribute vec2 stroke;",extra:{skin:x(g)}});A.frustumCulled=!1;let V,T;function j(I,L,D,H,U=1){w[V*3]=w[V*3+3]=I,w[V*3+1]=w[V*3+4]=L,w[V*3+2]=w[V*3+5]=D,T&&(P[V*2]=-(P[V*2+2]=H*k*(l?g===1?1.21:1.55:1)),P[V*2+1]=P[V*2+3]=U)}z((I,L,D)=>{let H=d?d(I,L,D):"full";if(H){T=H==="full",V=0;for(let U=0;U<i;U++)for(let X=0;X<=v;X++,V+=2)c(U,X/v,I,L,D,j,X);for(let U=0,X=0;U<i;++U)for(let rt=0;rt<=v;rt++,X+=6){let nt=rt?X-6:X,ct=rt===v?X:X+6;for(let at=0;at<3;at++)q[X+at]=q[X+at+3]=w[ct+at]-w[nt+at]}S.attributes.position.needsUpdate=S.attributes.normal.needsUpdate=!0,T&&(S.attributes.stroke.needsUpdate=!0)}});let B=s.cinders;return B&&(!s.wingOnly||e.wingStyle)&&y(p,B.style,B.count,A),A}function y(i,v,u,k=null){if(!l||a)return;let g=Math.max(32,Math.round(u*o)),p=kt(new E(1,1));p.instanceCount=g;let c=new Float32Array(g*4),d=new Float32Array(g*4);for(let w=0;w<c.length;w++)c[w]=r(w+526);p.setAttribute("flash",new pt(c,4)),p.setAttribute("birth",new pt(d,4).setUsage(Dt));let M=b(p,`
      float z=exp(-14.*p.x*p.x*(1.-.33*p.y)-3.*p.y*p.y);
      float heart=exp(-57.*p.x*p.x-8.*p.y*p.y);
      float flicker=.86+.14*sin(tm*13.+uv0.y*7.+vp.x*18.);
      a=(z*.92+heart*.85)*flicker*(1.-smoothstep(.76,1.,r));
      col=plasma(.37+.39*z+.56*heart+.11*vis);
    `,{parent:i,order:6,vertex:`
      float phase=fract(tm*(.41+flash.w*.38)+flash.x);
      float ang=6.283185*(flash.y+tm*.041);
      float size=.009+pow(flash.z,3.)*.039;
      float flashRate=sin(phase*3.141592);
      vec3 direction=vec3(cos(ang),flash.z-.32,sin(ang));
      vec3 loc=birth.xyz;
      if(profile<.5){
        float rr=.51+flash.w*1.69;
        loc=vec3(cos(ang)*rr,.06+4.12*phase,sin(ang)*rr);
        loc.xz+=wind*.14*phase*phase+vec2(sin(phase*19.+variation),cos(phase*13.+variation))*.11;
        direction.y=1.79;
        vis=flashRate*flashRate*(.42+.5*sin(tm*5.+flash.x*198.));
      }else if(profile<1.5){
        float elev=flash.w*2.-1.;
        float radius=2.14+.16*sin(phase*13.8);
        loc=radius*vec3(sqrt(max(.0,1.-elev*elev))*cos(ang),elev,sqrt(max(.0,1.-elev*elev))*sin(ang));
        loc.xz+=wind*.013*phase;
        vis=flashRate*flashRate;
      }else{
        float age=phase*phase;
        float space=profile<2.5?1.32:.79;
        loc+=direction*(.017+age*space);
        loc.xz+=.043*wind*age;
        loc.y+=age*(.57-.92*phase);
        vis=birth.w*(1.-age)*(.36+.85*flash.w);
      }
      vec2 lateral=(modelViewMatrix*vec4(direction,0.)).xy;
      lateral/=max(.0001,length(lateral));
      vec2 front=vec2(-lateral.y,lateral.x);
      float lengthAxis=profile<1.5?1.28:(1.6+4.8*flash.w);
      mv=modelViewMatrix*vec4(loc,1.);
      mv.xy+=(front*position.x+lateral*position.y*lengthAxis)*size*length(modelViewMatrix[0].xyz)*2.;
    `,attrs:"attribute vec4 flash,birth;uniform float profile;",extra:{profile:x(v)}});if(M.frustumCulled=!1,M.material.blending=tt,k){let w=k.geometry.attributes,q=w.position.array,F=w.stroke.array,P=w.position.count/2;z(()=>{for(let C=0;C<g;C++){let S=Math.floor(c[C*4+1]*P);d[C*4]=q[S*6],d[C*4+1]=q[S*6+1],d[C*4+2]=q[S*6+2],d[C*4+3]=F[S*4+1]}p.attributes.birth.needsUpdate=!0})}}return{ribbons:h,suspension:y}}var{cos:ml,min:hl,sqrt:ul,PI:Ye}=Math;function Ma({recipe:e,seed:t,ease:o,wrap:a,root:s,cinematic:r,push:n,u:l,draw:f,opacity:m,plane:z}){function x(i,v,u,k,g,p=0){let c=f(new E(g,g),`
      float core=exp(-19.*r*r);
      float halo=pow(max(0.,1.-r),2.);
      float spark=power*halo/(.15+abs(p.x*p.y)*530.);
      col=mix(c1,c2,sat(core+spark));
      a=halo*.74+spark;
${r?`
      float iris=exp(-6.*r);
      float slit=max(.006,.43*fwidth(p.y));
      float streak=exp(-abs(p.y)/slit-abs(p.x)*4.)*min(1.,.009/slit);
      float lobe=exp(-abs(p.x)*200.-abs(p.y)*8.);
      float star=(streak+.14*lobe)*power;
      a=(.61*iris+star*.75)*(1.-smoothstep(.76,1.,r));
      col=plasma(.59+.56*exp(-r*30.)+.71*star);
`:""}
    `,{parent:i,order:5,vertex:`
      mv=modelViewMatrix*vec4(0.,0.,0.,1.);
      mv.xy+=position.xy*vec2(length(modelViewMatrix[0].xyz),length(modelViewMatrix[1].xyz));
    `,attrs:"",extra:{power:l(p)}});return c.material.blending=tt,c.position.set(v,u,k),c}function b(i=5,v=.05,u=s){let k=z(i,`
      col=hue(1.-r);
      a=pow(max(0.,1.-r*r),2.)*.62;
${r?`
      a*=.57*(.37+vapor(p*4.+tm*.05));
      col=mix(c0,c1,.8);
`:""}
    `,u,0);return k.rotation.x=-Ye/2,k.position.y=v,k.material.blending=tt,k}function h(i=2,v=2.44,u=1.84,k=!1,g=s){for(let p=0;p<i;++p){let c=z(2*v,`
        float off=r-.86+.02*turb*sin(uv0.y*16.+tm*4.)*sin(uv0.x*22.-tm*2.);
        float core=ink(off,.012+.008*mode);
        float edge=ink(off+.1,.004);
        float light=exp(-abs(off)*16.);
        a=core+edge*.68+light*.85+.25*(1.-smoothstep(-.4,.0,off))*smoothstep(-.8,-.4,off);
        col=hue(light*.64+core*.52+edge*.44);
${r?`
        vec2 st=p*6.+variation+tm*.31;
        float vort=vapor(st);
        float n=vapor(st*1.6+1.62*vort);
        float ring=off*.93 + (n-.53)*.165*turb;
        float foam=exp(-abs(ring)*49.);
        float ridges=vein(st*2.7+vort,17.)*exp(-abs(ring)*8.);
        float fault=ink(ring,.0045);
        float streak=ink(ring+.041+.012*n,.002)*smoothstep(.33,.74,n);
        float grit=exp(-abs(ring)*8.)*smoothstep(.38,.66,vort);
        a=(.46*foam+.65*fault+ridges*.51+.33*grit+.29*streak)*(1.-smoothstep(.92,1.,r));
        col=plasma(.18+foam*.44+fault*.58+.35*streak+.42*ridges);
`:""}
      `,g,2);c.rotation.x=-Ye/2,c.position.y=.065+.006*p,n(d=>{let M=a(d,u,p/i+.135),w=k?1-M:M;c.scale.setScalar(.05+.96*ul(w)),m(c,o(M*9)*(1-o((M-.62)/.38)))})}}function y(i=s,v=4.4,u=!0,k=1,g=0){let p=f(new E(v,v),`
      float th=atan(p.y,p.x+.00001)/tau+.5;
      float lobes=n;
      float phi=fract(th*lobes+.5)-.5;
      float major=ink(r-.931,.009)+ink(r-.89,.0035)+ink(r-.731,.009);
      float ticks=ink(fract(th*lobes*12.+.5)-.5,.105)*step(.936,r)*step(r,.96);
      float dec=ink(abs(phi)*.34+abs(r-.937)-.033,.006);
      float q=floor(th*lobes*3.);
      vec2 v=vec2(fract(th*lobes*3.)-.5,(r-.811)*7.);
      float poly=ink(v.x,.044)*step(abs(v.y),.36);
      float rune=step(.24,hsh(vec2(q,variation))) * ink(abs(v.x)-abs(v.y)*.9,.05);
      float mark=step(.32,hsh(vec2(variation,q))) * ink(v.x-v.y-.22,.055);
      float text=step(abs(v.x),.28)*step(abs(v.y),.34)*sat(poly+rune+mark);
      float star=0.;
      if(center>.5) {
        float aa=cos(phi*tau/lobes)*r,bb=cos((.5-abs(phi))*tau/lobes)*r;
        star=ink(aa-.49,.007)+ink(bb-.49,.007)+ink(r-.28,.008)
             +ink(abs(phi)*.36+abs(r-.291)-.068,.006)+ink(r-.206,.005);
        vec2 diamond=abs(rot(tm*.6)*p);
        star+=ink(diamond.x+diamond.y-.15,.012)+step(diamond.x+diamond.y,.08);
      }
      float s=sat(major+ticks+dec+text+star);
      a=s+.25*exp(-abs(r-.84)*6.)*(1.-smoothstep(.93,.998,r))+.18*center*(1.-smoothstep(.65,.78,r));
      col=hue(.23+.6*s+.15*sin(tm*2.+th*tau*3.)+.16*text);
      if(grow>0.) a*=1.-smoothstep(grow,grow+.03,th);
${r?`
      float etch=vapor(p*13.+variation);
      float patina=noise2d(p*166.);
      float thread=ink(r-.697,.0017)+ink(r-.666,.0028)*step(.3,fract(th*133.));
      float pitch=fract(th*lobes*6.);
      float point=ink(length(vec2((pitch-.5)*.11,r-.682))-.015,.002);
      float thorn=ink(abs(phi)*.33-r+.31,.003)*step(.18,r)*step(r,.693);
      float fringe=exp(-abs(r-.876)*22.)*vapor(rot(.14*tm)*p*8.);
      float detail=(thread+point+.73*thorn*center)*step(th,grow<0.?1.:grow);
      float pulse1=.63+.28*sin(th*tau*4.-tm*2.4+r*17.)+.34*etch;
      float gleam=smoothstep(.64,.92,patina)*s;
      a=(a+detail+fringe*.44)*(.41+.57*etch+.24*patina)*pulse1;
      col=plasma(.17+(.56+.1*patina)*max(s,detail)*pulse1+.39*gleam+.14*etch);
`:""}
    `,{parent:i,order:3,vertex:"",attrs:"",extra:{n:l(e.sealLobes??5+t%4),center:l(u?1:0),grow:l(-1)}});return p.rotation.x=-Ye/2,p.position.y=.083,n(c=>{p.rotation.z=c*.34*k,g&&(p.material.uniforms.grow.value=.004+hl(1.02,a(c,g)*1.7)),m(p,.87+.13*ml(3*c))}),p}return{glint:x,pool:b,waves:h,seal:y}}function qa({root:e,cinematic:t,detail:o,u:a,base:s}){let r=`
    varying vec2 uv0;
    varying vec3 vp, vn, ve;
    varying float vis;
    uniform vec3 c0,c1,c2;
    uniform float tm,mode,turb,variation,alpha;
    uniform vec2 wind;
  `,n=`
    ${Ao}
    ${Po}
    ${$o}
    float ink(float v,float width){
      float a=max(fwidth(v)*.65,.0001);
      return 1.-smoothstep(max(.0,width-a),width+a,abs(v));
    }
    vec3 hue(float v){
      float k=mix(sat(v),floor(4.*sat(v)+.15)*.25,mode*mode);
      vec3 palette=mix(mix(c0,c1,smoothstep(.03,.54,k)),c2,smoothstep(.5,.96,k));
      if(mode<.1)palette=mix(palette,vec3(dot(palette,vec3(.2126,.7152,.0722))),.21);
      return palette;
    }
    const float tau=6.28318530718;
${t?`
    // A rotated, ridged fractal for the erosion of luminous boundaries.
    float vapor(vec2 st){
      mat2 m=mat2(1.619,1.203,-1.203,1.619);
      float f=noise2d(st)*.49;
      st=m*st+11.47;
      f+=noise2d(st)*.266;
      ${o?`st=m*st+14.712;
      f+=noise2d(st)*.14;
      st=m*st+15.327;
      f+=noise2d(st)*.069;
      return f+noise2d(m*st)*.035;`:"return f*1.14+.069;"}
    }
    float vein(vec2 p,float width){
      float d=abs(vapor(p)-.5);
      return exp(-d*width);
    }
    vec3 plasma(float heat){
      vec3 e=mix(c0*.33,c1,smoothstep(.07,.53,heat));
      e=mix(e,c2,smoothstep(.48,1.,heat));
      float spike=smoothstep(.87,1.14,heat);
      return mix(e,vec3(.98),spike*.38)*(.51+2.9*max(0.,heat-.48)+spike*1.14);
    }
`:""}
  `;function l(f,m,{parent:z=e,order:x=2,vertex:b="",attrs:h="",extra:y={}}={}){let i=bt({uniforms:{...s,alpha:a(1),...y},transparent:!0,side:yt,depthWrite:!1,toneMapped:!1,forceSinglePass:!0,chunks:["sat","rot"],vertex:r+h+`
      void main(){
        vis=1.;
        uv0=uv;
        vp=position;
        vn=normalMatrix*normal;
        vec4 mv=modelViewMatrix*vec4(vp,1.);
        #ifdef USE_INSTANCING
          mv=modelViewMatrix*instanceMatrix*vec4(vp,1.);
          vn=normalMatrix*mat3(instanceMatrix)*normal;
        #endif
        `+b+`
        ve=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,fragment:r+Object.keys(y).map(u=>"uniform float "+u+";").join("")+n+`
      void main(){
        vec2 p=uv0*2.-1.;
        float r=length(p);
        vec3 col=c1;
        float a=1.;
        `+m+`
        float opacity=sat(a*vis*alpha);
        if(opacity<.003) discard;
        gl_FragColor=vec4(col,opacity);
        #include <tonemapping_fragment>
      }`}),v=new dt(f,i);return v.renderOrder=x,z.add(v),v}return l}var Sa=`
  float light,unused;
  float u=uv.x;
  vec4 crossPoint=evaluatePath(tm,u,light);
  vec3 start=evaluatePath(tm,max(0.,u-.0017),unused).xyz;
  vec3 endPoint=evaluatePath(tm,min(1.,u+.0017),unused).xyz;
  vec3 tangent=normalize(endPoint-start+vec3(.000001));
  vec3 lift=vec3(-sin(strand.x),cos(strand.x),.0);
  if(loopArc>.5)lift=vec3(0.,1.,0.);
  if(crescent>.5||whip>.5||storm>.5||thrust>.5)lift=vec3(0.,.0,1.);
  vec3 across=normalize(cross(tangent,lift)+vec3(.000001));
  vec3 lateral=normalize(cross(across,tangent)+vec3(.000001));
  float twist=.27*cos(tm*3.1+strand.w*3.+4.*u)+.17*strand.w;
  vec2 bevel=vec2(cos(twist),sin(twist));
  vec3 n=bevel.x*across+bevel.y*lateral;
  vec3 b=bevel.x*lateral-bevel.y*across;
  float theta=TAU_*uv.y;
  vec2 section=vec2(cos(theta),sin(theta));
  float radius=crossPoint.w*(.79+.31*sin(u*PI_));
  float torque=.24+.37*pow(max(0.,sin(u*PI_)),.71);
  float blade=section.x-.53+.11*sin(tm*3.1+23.*u)*turb;
  float spine=section.y*torque*(1.-.52*abs(section.x));
  vec3 position3=crossPoint.xyz+radius*(n*blade+b*spine);
  mv=modelViewMatrix*vec4(position3,1.);
  vn=normalMatrix*normalize(n*section.x*torque+b*section.y);
  vp=vec3(section,strand.w);
  vis=light;
`,Ta=`
  float u=uv0.x;
  float phase=variation+.76*vp.z;
  float w=vp.x;
  float flow=mist(vec2(u*7.7-tm*1.72,phase+2.7*w));
  float ridges=mist(vec2(u*12.61-tm*3.87,phase+13.69*w+flow));
  float along=sin(3.14159265*u);
  float scallop=(flow-.49)*.54+(ridges-.47)*.34;
  float width=clamp(.65*fwidth(w),.016,.53);
  float weld=abs(w+.48+.6*scallop);
  float hair=exp(-weld/(.022+width))*(.053/(.053+width));
  float streak=abs(w-.051+.43*scallop);
  hair+=.79*exp(-streak/(.019+width))*(.036/(.036+width));
  float edge=smoothstep(.72,.989,w);
  float erosion=smoothstep(-1.,-.39,w+scallop);
  float facing=clamp(abs(dot(normalize(vn),normalize(ve))),0.,1.);
  float fresnel=pow(1.-facing,2.4);
  float locus=exp(-20.*abs(u-.231-.069*sin(3.*tm)));
  float spectral=.6*pow(max(0.,w),6.)+.49*hair+.13*locus;
  vec3 shade=mix(c0*.19,c1,.21+.17*flow);
  col=mix(shade,mix(c1,c2,.68),clamp(.22*fresnel+.25*ridges+spectral,0.,1.));
  col+=c2*(hair*.73+edge*(.47+.71*flow)+.39*fresnel);
  col*=.67+.55*flow;
  a=(.31+.47*flow+.33*hair)*erosion*smoothstep(.025,.31,along);
  a*=.34+.87*pow(max(0.,u),.23);
  if(mode>.65){
    a*=.66;
    col=floor(col*5.+.41)*.2;
  }
`;var vl=`
  attribute vec4 strand,loomId;
  const float PI_ = 3.14159265359;
  const float TAU_ = 6.28318530718;
  ${qo}
  float bell(float v){return max(0.,sin(PI_*unit(v)));}
  float fade(float t,float t0,float t1,float t2,float t3){
    return smoothstep(t0,t1,t)*(1.-smoothstep(t2,t3,t));
  }
`,gl=`
  float light,unused;
  vec4 v=evaluatePath(tm,uv.x,light);
  float stepX=uv.x<.998?.001:-.001;
  vec3 dir=evaluatePath(tm,uv.x+stepX,unused).xyz-v.xyz;
  vec3 forward=mat3(modelViewMatrix)*dir*sign(stepX);
  mv=modelViewMatrix*vec4(v.xyz,1.);
  // Perspective differential, including the z component of the stroke.
  vec2 slope=forward.xy+forward.z*mv.xy/max(.025,-mv.z);
  vec2 side=vec2(-slope.y,slope.x)/max(.000001,length(slope));
  mv.xy+=side*(2.*uv.y-1.)*v.w*length(modelViewMatrix[0].xyz);
  vis=light;
  vp=vec3(strand.xy,strand.w);
`,xl=`
  attribute vec4 grain;
  uniform float wakeAge,wakeSpeed;
`,yl=`
  float age=fract(grain.z+tm/(wakeAge*(.64+.82*grain.x)));
  float seconds=age*wakeAge*(.64+.82*grain.x);
  float light;
  vec4 src=evaluatePath(tm-seconds,.025+.92*grain.w,light);
  float angle=TAU_*grain.y;
  vec3 dir=vec3(cos(angle),1.85*(grain.x-.39),sin(angle));
  float power=wakeSpeed*(.21+1.79*grain.w);
  vec3 kick=power*dir;
  vec3 buoyancy=vec3(.11*wind.x,-.77*power,.11*wind.y);
  vec3 loc=src.xyz+dir*src.w*(grain.z-.21)+seconds*(kick+buoyancy*seconds);
  vec3 speed=mat3(modelViewMatrix)*(kick+2.*buoyancy*seconds);
  vec2 axis=speed.xy/max(.0001,length(speed.xy));
  float width=(.016+.043*grain.x*grain.x)*(.73+.38*grain.y);
  float height=width*(1.1+min(5.,1.24*length(speed.xy)));
  mv=modelViewMatrix*vec4(loc,1.);
  mv.xy+=(vec2(-axis.y,axis.x)*width*position.x+axis*height*position.y)*2.*length(modelViewMatrix[0].xyz);
  vis=light*fade(age,.0,.051,.23,1.)*smoothstep(.0,.11,loc.y+1.9);
  vp=grain.xyz;
`,wl=`
  float d=length(vec2(p.x*1.65,p.y));
  float radius=.17+.12*mode;
  float heart=1.-smoothstep(radius-.13,radius+.07+fwidth(d)*.48,d);
  float blush=exp(-5.*d*d);
  a=(.82*heart+.9*blush)*(1.-smoothstep(.67,.98,r))*(.62+.38*sin(vp.z*178.+tm*5.));
  col=mix(c1,c2,sat(.23+vp.x*.39+heart*.65))*(1.62+heart*2.7);
`;function bl(e){return`
    float t=uv0.x;
    float shift=variation+vp.x*2.87;
    vec2 adv=vec2(t*6.28-tm*2.1+shift,p.y*1.62);
    float sweep=mist(adv*.73+vec2(.24*tm,4.));
    float flow=mist(adv*vec2(1.7,4.2)+vec2(-tm,.94*sweep));
    float ripple=${e?"mist(adv*vec2(3.1,8.2)+vec2(-1.72*tm,2.1*flow))":"flow"};
    float q=.61*sweep+.29*flow+.1*ripple;
    float bend=(q-.5)*turb*.48;
    float w=p.y+bend;
    float d=abs(w+.08);
    float aa=clamp(.65*fwidth(w),.011,.38);
    float hot=exp(-d*d/(.014+.039*aa));
    float blade=ink(w-.065,.019+.65*aa);
    float thread=ink(w+.38+.12*(sweep-.5),.011+.24*aa);
    float wisp=ink(w-.38+.21*(flow-.5),.013+.31*aa);
    float fibers=exp(-abs(ripple-.52)*22.)*smoothstep(.19,.62,flow);
    float envelope=1.-smoothstep(.49,1.,abs(p.y));
    float veil=exp(-3.3*w*w)*(.21+.76*flow+.34*ripple);
    float luminous=.76*hot+.74*blade+.47*thread+.27*wisp+.57*fibers*veil;
    float scatter=.69*veil+1.1*luminous;
    float along=.7+.51*sweep+.27*sin(t*21.-tm*5.1+shift);
    float cutout=mix(1.,smoothstep(.16,.71,flow+.26*hot+.19*ripple),.7);
    float edgeLight=clamp(luminous+.41*veil,0.,1.);
    vec3 dye=mix(c0*.42,c1,.14+.77*edgeLight);
    vec3 tip=mix(c2,vec3(1.),.24*smoothstep(1.13,1.9,luminous));
    col=mix(dye,tip,smoothstep(.35,1.47,luminous))*(.49+1.55*luminous);
    a=scatter*envelope*along*cutout;
    float cell=smoothstep(.41-aa,.49+aa,scatter);
    float line=smoothstep(1.23-aa,1.31+aa,scatter);
    col=mix(col,mix(c1,c2,line+.12*hot)*1.21,.87*mode);
    a=mix(a,(cell*.76+line*.33)*envelope,.84*mode);
  `}function Aa({draw:e,recipe:t,hash:o,detail:a,root:s}){let{density:r=1,mod:n=!1,lod:l=0}=t;return({parent:f=s,count:m,path:z,data:x,specs:b={},knots:h=70,spray:y=300,age:i=.53,speed:v=1.38,order:u=4,solids:k=0})=>{let g=Object.fromEntries(Object.entries(b).map(([q,F])=>[q,{value:F}])),p=Object.keys(b).map(q=>"uniform float "+q+";").join(`
`)+vl+z,c=Array.from({length:m},(q,F)=>x(F)),d=(q,F,P,C=1)=>{let S=kt(new E(1,1,F,C));S.instanceCount=q;let $=new Float32Array(4*q),A=new Float32Array(4*q),V=P&&new Float32Array(4*q);for(let T=0;T<q;T++){let j=c[T%m];if($.set(j.slice(0,4),4*T),j.length>4&&A.set(j.slice(4),4*T),P)for(let B=0;B<4;B++)V[T*4+B]=o(9019+4*T+B)}return S.setAttribute("strand",new pt($,4)),c[0].length>4&&S.setAttribute("loomId",new pt(A,4)),P&&S.setAttribute("grain",new pt(V,4)),S},M=Math.max(14,Math.round(h*(a?l===0?1:.79:l===3?.34:.53)));if(k>0&&!n){let q=d(k,M,!1,a?14:7),F=e(q,Ta,{parent:f,order:u-1,vertex:Sa,attrs:p,extra:g});F.frustumCulled=!1,F.name="Edge · profiled wake"}let w=e(d(m,M,!1),bl(a),{parent:f,order:u,vertex:gl,attrs:p,extra:g});if(w.frustumCulled=!1,w.name="Strands",!n&&y&&l!==3){let q=Math.max(18,Math.round(y*r*(a?1:.52))),F=e(d(q,1,!0),wl,{parent:f,order:u+2,vertex:yl,attrs:p+xl,extra:{...g,wakeAge:{value:i},wakeSpeed:{value:v}}});F.material.blending=tt,F.frustumCulled=!1,F.name="Wake"}return w}}function Fa({draw:e,glint:t,pool:o,push:a,root:s,child:r,opacity:n,filaments:l,suspension:f,recipe:m}){let{sin:z,cos:x,PI:b}=Math,h=!!m.haloCoronet,y=r(),i=r(y),v=e(new E(5.42,5.42),`
    float az=atan(p.y,p.x+.00001);
    float phi=az/tau+.5;
    float parallax=.011*sin(az*7.+tm);
    float err=mist(vec2(az*3.-tm,r*13.)+variation);
    float slices=fract(phi*72.+.5)-.5;
    float dial=ink(r-.652,.007)+.83*ink(r-.691,.0024)+.47*ink(r-.619,.003);
    float engrave=ink(slices,.059)*smoothstep(.698,.71,r)*(1.-smoothstep(.74,.746,r));
    float lobe=fract(phi*12.+.5)-.5;
    float jewel=abs(lobe)*.32+abs(r-.725);
    float diamond=ink(jewel-.037,.004)+.81*(1.-smoothstep(.009,.013,jewel));
    float arch=length(vec2(lobe*.43,r-.545));
    float lattice=ink(arch-.132,.003)*smoothstep(.54,.65,r);
    float t=.5+.5*cos(phi*12.*tau);
    float flame=exp(-abs(lobe)*13.)*exp(-abs(r-.732)*(12.-4.*t));
    float shaft=ink(lobe*.3,.0028)*smoothstep(.73,.79,r)*(1.-smoothstep(.79,.871+.08*cos(4.*az),r));
    float dust=mist(vec2(az*16.,r*3.-tm*.44));
    float aura=exp(-abs(r-.662+parallax)*9.)*(.46+.47*err)*(.2+1.24*dust*dust);
    float pulse=pow(.5+.5*cos(az*3.-tm*2.7),15.);
    float planeLit=.28+.38*err+.71*pulse;
    float metal=.59*dial+.23*engrave+diamond*.58+.32*lattice+.21*shaft;
    float filigree=metal*(.69+.67*planeLit)+.18*flame;
    float thermal=filigree+.37*aura+.072*flame;
    col=mix(c0*.33,c1,.23+.61*sat(thermal));
    col=mix(col,c2,smoothstep(.22,.96,thermal))*(.42+.86*thermal);
    a=(.92*filigree+.45*aura+.29*flame)*(1.-smoothstep(.81,.985,r));
  `,{parent:i,order:4});v.material.blending=tt;let u=e(new E(5.16,5.16),`
    float ang=atan(p.y,p.x+.00001);
    float petal=cos(ang*6.);
    float theta=cos(ang*3.+tm*.67);
    float sweep=smoothstep(-.26,.4,theta);
    float spine=ink(r-.901,.004)+.43*ink(r-.873,.0019);
    float scallop=ink(r-.864-.029*petal,.0032);
    float inner=ink(r-.531,.0033)+.58*ink(r-.502,.0019);
    float soft=exp(-abs(r-.897)*44.);
    float pin=abs(fract(ang/tau*18.+.5)-.5);
    float key=ink(abs(r-.531)+pin*.17-.027,.004);
    float halo=.38*exp(-abs(r-.548)*11.)*pow(.5+.5*petal,6.);
    float trace=spine+.35*scallop+.29*soft;
    float heat=trace*sweep+inner*(1.-sweep)+key+halo;
    col=mix(c1,c2,sat(heat+.17))*1.12;
    a=.69*heat*(1.-smoothstep(.922,.99,r));
  `,{parent:i,order:3});u.position.z=-.29,u.material.blending=tt;let k=h?14:12;l({parent:i,path:`
    vec4 evaluatePath(float t,float v,out float light){
      float a=strand.x+t*.56+(.74*v-.24);
      float crest=pow(bell(v),.7);
      float radius=(halo>.5?1.86:1.75)+.25*strand.z+.23*v;
      float elevation=halo>.5?.34*sin(3.*a+t*1.6)+.42*v:(.21+.53*strand.y)*crest*1.93;
      vec3 pos=vec3(radius*cos(a),radius*sin(a),elevation);
      if(halo<.5)pos.z+=.13*wind.y*v*v;
      float thickness=halo>.5?.032+.024*strand.z:.15;
      light=.53+.34*sin(t*2.4+strand.x*4.);
      return vec4(pos,thickness*crest);
    }
  `,count:k,knots:32,spray:360,age:.89,speed:.52,data:d=>[d*2*b/k,d%3*.5,z(d*3.2),0],specs:{halo:+h}});let p=t(i,0,0,.03,4.71,.26),c=o(5.78,.056);if(h){let d=e(new E(3.21,4.89),`
      float cutoff=1.-smoothstep(.79,1.,r);
      float falloff=exp(-abs(p.x)*2.8);
      float rays=mist(vec2(p.x*24.+.14*sin(p.y+tm),p.y-tm*.27)+variation);
      float beam=pow(sat(rays*1.16),3.)*falloff*cutoff;
      col=mix(c0,c1,.19+.76*rays);
      a=.34*beam;
    `,{parent:y,order:2});d.material.blending=tt,d.position.y=-1,f(s,0,310)}a(d=>{y.position.y=(h?2.74:2.08)+.12*z(d*1.31),i.rotation.x=(h?-.36:-b*.49)+.11*z(d*.71),i.rotation.y=h?.27*z(d*.72):0,v.rotation.z=.19*d,u.rotation.z=-.31*d,u.rotation.x=.18*z(d*1.72),n(c,.71+.14*z(d*1.71)),n(p,.35+.23*z(d*1.96))})}function Pa({draw:e,filaments:t,root:o,push:a,recipe:s}){let r=e(new E(3.84,8.36),`
    vec2 g=p*vec2(1.92,4.18);
    vec2 q=abs(g)-vec2(.879,2.93);
    float d=length(max(q,vec2(0.)))+min(max(q.x,q.y),0.)-.14;
    float w=clamp(fwidth(d),.004,.12);
    float line=ink(d,.019+.14*w);
    float track=ink(d+.132,.006+.11*w);
    float field=1.-smoothstep(-.27,.0,d);
    float misty=mist(vec2(g.x*4.2,g.y*1.6+tm*.91));
    float index=g.y*1.11-tm*1.84;
    vec2 shaft=vec2(abs(g.x),fract(index+.5)-.5);
    float sd=shaft.y+.53*shaft.x-.22;
    float arrow=ink(sd,.051)*(1.-smoothstep(.47,.59,shaft.x));
    float tip=ink(sd+.156,.018)*(1.-smoothstep(.29,.49,shaft.x));
    float fire=exp(-abs(sd)*7.4)*(1.-smoothstep(.34,.61,shaft.x));
    float trackMarks=ink(fract(g.y*5.)-.5,.066)*ink(abs(g.x)-.927,.022);
    float phase=fract(tm*.56);
    float front=exp(-abs((.5+.16*g.y)-phase)*14.);
    float edge=exp(-abs(d)*6.)*(.5+.8*misty);
    float spill=exp(-abs(d)*3.)*misty;
    float light=line+.31*track+.58*trackMarks+.34*edge;
    float body=(.44*arrow+.36*tip+.31*fire+.26*front)*(.78+.51*front);
    float heat=light+.43*spill+field*body;
    col=mix(c0*.66,c1,.12+.73*sat(heat));
    col=mix(col,c2,.64*smoothstep(.42,1.39,heat))*(.67+.94*heat);
    a=(.29*field+.47*misty*field+heat)*(1.-smoothstep(.78,.97,max(abs(p.x),abs(p.y))));
  `,{parent:o,order:2});r.rotation.x=-Math.PI*.5,r.position.y=.069;let n=e(new E(1,1),`
    float w=exp(-abs(p.y+1.)*1.9);
    float n=mist(vec2(p.x*27.-tm*1.9,p.y*1.8-tm));
    col=mix(c0*.61,c1,n);
    a=.73*w*n*(1.-smoothstep(.76,1.,abs(p.x)));
  `,{parent:o,order:3});n.scale.set(6.6,1.23,1),n.position.set(1.009,.67,0),n.rotation.y=-Math.PI*.5;let l=new dt(n.geometry,n.material).copy(n);l.position.x=-1.009,o.add(l),t({parent:o,path:`
    vec4 evaluatePath(float t,float u,out float light){
      float q=fract(t*.79+strand.y);
      float f=q-u*.23;
      float drift=.13*sin(3.3*f+4.*strand.z+t*2.);
      vec3 pos=vec3(strand.x*(1.027+drift),.14+.24*bell(q)*strand.z,5.83*(.5-f));
      light=.61*bell(q)*smoothstep(.0,.11,f);
      return vec4(pos,.048*bell(u));
    }`,count:12,knots:23,spray:215,age:.54,speed:.74,data:f=>[f%2===0?1:-1,f/12,Math.sin(f*7.9)*.5+.5,0]}),a(f=>{r.scale.x=.22+.78*Ct.smoothstep(f/(s.duration||2),0,.21),n.position.x=r.scale.x*1.009,l.position.x=-n.position.x})}function $a({draw:e,parent:t,recipe:o,hash:a,heal:s=!1,up:r=!1}){let l=Math.max(5,Math.round((s?11:r?15:19)*(.37+.63*(o.density||1)))),f=kt(new E(1,1)),m=new Float32Array(l*4);f.instanceCount=l;for(let x=0;x<l;x++)m.set([x/l,a(x+412),a(x+19),a(x+54)],x*4);f.setAttribute("signature",new pt(m,4));let z=e(f,`
    vec2 g=abs(p);
    float phase=vp.x;
    float variant=floor(7.*vp.y);
    float feather=max(.032,.72*fwidth(p.y));
    float thin=.034+.023*mode;
    float body=ink(g.x,thin)*(1.-smoothstep(.51,.57,g.y));
    float limb=ink(p.y-.047*variant+.61*g.x,thin)*(1.-smoothstep(.37,.45,g.x));
    float loop=ink(.76*g.x+abs(p.y-.17)-.29,thin);
    float base=ink(.84*g.x+abs(p.y+.34)-.17,thin);
    float gem=ink(length(vec2(p.x,p.y-.57))-.084,thin);
    float prong=ink(.84*g.x+abs(p.y)-.42,thin)*(1.-smoothstep(.09,.18,abs(p.y)));
    float radial=ink(r-.696,.021);
    float power=step(.51,vp.z);
    float rune=body;
    if(variant<1.5)rune+=limb+base+.41*radial;
    else if(variant<3.5)rune+=loop+base+.34*radial;
    else if(variant<4.5)rune+=prong+gem;
    else rune+=loop+.41*gem+.81*prong;
    if(isHeal>.5){
      float d=min(max(g.x-.132,g.y-.49),max(g.x-.49,g.y-.132));
      rune=1.-smoothstep(-feather,feather,d);
      rune+=.51*ink(r-.68,.021)*power;
    }
    float halo=exp(-r*r*5.);
    float beat=.63+.37*sin(phase*6.28+tm*2.9);
    col=mix(c1,c2,sat(.25+beat*.38+.33*rune))*(.81+.69*beat);
    a=(.61*sat(rune)+.29*halo)*(1.-smoothstep(.73,.96,r));
  `,{parent:t,order:5,vertex:`
    float age=fract(signature.x+tm*(isHeal>.5?.47:.21));
    float angle=6.283185*signature.x+tm*.52;
    float radius=raised>.5?2.54:1.97;
    float wave=.78+.22*sin(4.*angle+tm*1.3);
    float rise=raised>.5?.24+.31*sin(3.*angle-tm):.53+.12*sin(2.*angle+tm*.61);
    float size=raised>.5?.63:.54;
    if(isHeal>.5){
      float lift=age*age*(3.-2.*age);
      radius=.73+.63*signature.z+.33*lift;
      rise=.13+4.38*lift;
      angle+=.47*sin(age*4.73+signature.z*6.28);
      size=.51+.36*signature.y;
      vis=sin(3.14159*age);
    }
    vec3 loc=vec3(cos(angle)*radius,rise,sin(angle)*radius);
    vec3 side=vec3(-sin(angle),0.,cos(angle));
    vec3 upwards=vec3(.0,1.,.0);
    if(isHeal>.5){
      loc.xz+=wind*(.11*age*age);
      side=vec3(cos(angle*.36),0.,sin(angle*.36));
    }
    if(raised>.5)upwards=vec3(cos(angle),0.,sin(angle));
    loc+=size*(position.x*side+position.y*upwards);
    vis*=wave;
    vp=signature.xyz;
    mv=modelViewMatrix*vec4(loc,1.);
  `,attrs:"attribute vec4 signature;uniform float isHeal,raised;",extra:{isHeal:{value:+s},raised:{value:+r}}});return z.frustumCulled=!1,z.material.blending=tt,z}function Ca({recipe:e,draw:t,root:o,detail:a,hash:s,filaments:r}){let n=9+Math.round(Math.min(9,e.density*5)),l=a?3:2,f=kt(new E(1,1,a?24:12,a?6:3));f.instanceCount=n*2*l;let m=new Float32Array(f.instanceCount*4);for(let i=0;i<f.instanceCount;i++){let v=Math.floor(i/(n*2));m.set([Math.floor(i/n)%2===0?1:-1,i%n/(n-1),v,s(i%n+72*v)],4*i)}f.setAttribute("quill",new pt(m,4));let z=e.wingStyle==="boots",x=z?.61:1,b=z?.84:2.13,h=e.wingStyle==="electric"?1:e.wingStyle==="fire"||e.wingStyle==="phoenix"?2:0,y=t(f,`
    float v=uv0.x;
    float w=abs(p.y);
    float side=p.y<0.?-1.:1.;
    float flow=v-.14*w+.03*vp.x;
    float fine=mist(vec2(flow*18.,w*.81+variation));
    float layer=mist(vec2(flow*8.-tm*1.72,p.y*1.46+tm*.22));
    float trunk=exp(-19.*w)*smoothstep(.0,.13,v);
    float veins=sin(173.*flow+fine*4.6);
    float barb=pow(.5+.5*veins,7.);
    float edge=.76+.12*layer+.059*(fine-.5)-.071*barb;
    float erosion=temper>.5?.14:.05;
    edge+=erosion*(layer-.51)*v*2.;
    float limit=max(.05,.5*fwidth(p.y));
    float feather=1.-smoothstep(edge-.09-limit,edge+limit,w);
    float fringe=exp(-18.*abs(w-edge));
    float sheen=pow(.5+.5*cos(flow*6.9-tm*3.2+vp.x*2.7),5.);
    float glow=trunk*.59+barb*.18+sheen*.18+fringe*.51;
    if(temper>1.5){
      glow+=.52*exp(-abs(layer-.57)*21.)*v;
    }else if(temper>.5){
      float spark=ink(p.y+.41*(fine-.5),.026);
      glow+=spark*.46;
    }
    float light=sat(.13+.48*v+.21*layer+.08*side+.14*vp.y);
    col=mix(c0*.31,c1,.21+.67*light)*(.34+.41*light);
    col=mix(col,c2,.48*smoothstep(.43,1.08,light));
    col+=c2*glow*(.68+.72*v);
    a=feather*(.53+.31*layer+.16*sheen)+.31*glow;
    a*=smoothstep(.0,.057,v)*(1.-smoothstep(.87,1.,w));
  `,{parent:o,order:4,vertex:`
    float s=quill.y;
    float row=quill.z;
    float v=uv.x;
    float skew=uv.y*2.-1.;
    float spread=1.-row*.27;
    float pulse=sin(tm*2.28-.83*s);
    float rise=s+.08*quill.w;
    float beat=pulse*(.24+.19*s);
    vec3 shaft=vec3(.11+1.92*s,1.47*s+.61*sin(s*3.14),.22*row);
    vec3 tip=vec3(1.+2.07*s+.74*sin(s*2.24),-1.46+3.41*pow(s,1.59)+.22*quill.w,.15*row-.42*s);
    vec3 slope=(tip-shaft)*spread;
    float arch=(.17+.16*s)*spread;
    vec3 loc=shaft+slope*v;
    loc.y+=arch*sin(3.14159*v)+.21*row;
    float along=.24+.91*s+.16*v;
    loc.y+=beat*along;
    float width=(.164+.126*s)*pow(max(0.,sin(v*3.14159)),.64)*spread;
    vec2 side=normalize(vec2(-slope.y-3.14159*arch*cos(v*3.14159),slope.x));
    loc.xy+=side*skew*width;
    loc.z+=width*(.69-.59*abs(skew))+.031*sin(v*9.+tm*4.+quill.w);
    loc.z+=.47*sin(2.28*tm-1.57*s-.67*v)*along;
    loc.x*=quill.x;
    loc*=wingSpan;
    loc.y+=axisY;
    loc.xz+=.061*wind*v*v*wingSpan;
    vp=vec3(s,row,quill.w);
    mv=modelViewMatrix*vec4(loc,1.);
  `,attrs:"attribute vec4 quill; uniform float wingSpan,axisY;",extra:{wingSpan:{value:x},axisY:{value:b},temper:{value:h}}});y.frustumCulled=!1,r({parent:o,count:a?16:8,knots:56,age:.89,speed:.58,spray:440,path:`
      vec4 evaluatePath(float t,float v,out float light) {
        float s=strand.y;
        float h=bell(v);
        float beat=sin(t*2.28-.83*v)*(.12+.36*v);
        float span=.02+v*(2.61+.84*s);
        float y=1.57*h+v*(2.17*s-.11)+beat+.12*strand.z;
        float z=.51*sin(t*2.28-1.57*v)+.23*s+.41;
        vec3 p=vec3(strand.x*span,y,z)*wingSpan;
        p.y+=axisY;
        p.xz+=.051*wind*v*v;
        light=.25+.36*strand.w;
        return vec4(p,wingSpan*(.034+.044*s)*h);
      }
    `,specs:{wingSpan:x,axisY:b},data:i=>[i%2===0?1:-1,s(Math.floor(i/2)+61),s(i+8),s(i+51)],order:5})}var zl=`
  vec4 evaluatePath(float t,float v,out float light) {
    float q=t/period;
    if(looping>.5)q=fract(q);
    float feed=smoothstep(.03,contact,q);
    float pulse=smoothstep(contact-.18,contact,q);
    float fall=1.-smoothstep(contact,contact+.13,q);
    float jitter=strand.w-.5;
    float phase=fract(strand.z+t*(.214+.36*strand.y));
    float orbit=2.23*phase+strand.x+1.91*t;
    float r=(.57+.77*strand.y+.61*feed+v*(.69+.58*strand.w))*(1.-.84*pulse);
    r+=.051*sin(t*4.2+strand.x+v*5.)*turb;
    float az=orbit-(1.4+2.7*strand.z)*v;
    float tilt=-.26+.65*jitter+.14*sin(t+strand.x);
    vec3 loc=vec3(cos(az)*r,sin(az)*r*sin(tilt),sin(az)*r*cos(tilt));
    loc.y+=.21*jitter+v*.11*sin(az*3.+t);
    loc.xz+=.033*wind*v*v;
    float w=(.051+.18*pow(strand.w,3.))*pow(bell(v),.62);
    float build=.45+.55*feed;
    light=(.37+.39*strand.w)*build*fall*bell(phase)*smoothstep(.0,.11,q);
    return vec4(loc,w*build);
  }
`,kl=`
  vec4 evaluatePath(float t,float v,out float light) {
    float q=t/period;
    if(looping>.5)q=fract(q);
    float age=inward>.5?unit((contact-q)/contact):unit((q-contact)/(1.-contact));
    float shell=unit(age*(1.51+.46*strand.w)-v*.47);
    float distanceFromCore=(2.6+1.54*strand.z)*sqrt(shell);
    float azimuth=strand.x+v*(.49*strand.w-.21)*(inward>.5?2.36:.77);
    float altitude=.91*(strand.y-.43)+.83*strand.w-.39;
    float extent=cos(altitude)*distanceFromCore;
    float y=sin(altitude)*distanceFromCore;
    vec3 loc=vec3(cos(azimuth)*extent,y,sin(azimuth)*extent);
    loc.xz+=wind*(.11*age*age);
    loc.y-=.53*age*age;
    float w=(.037+.147*strand.w*strand.w)*pow(bell(v),.63);
    light=fade(shell,.0,.064,.54,1.)*fade(age,.0,.064,.64,1.)*(.46+.47*strand.z)*step(0.,q);
    return vec4(loc,w);
  }
`,Va=`
  float phase=progress;
  float angle=atan(p.y,p.x+.00001);
  vec2 dir=vec2(cos(angle),sin(angle));
  float eddy=mist(dir*6.37+vec2(tm*.57,variation));
  float cloud=mist(p*7.31+eddy*2.7+phase*.64);
  float foam=mist(p*19.+cloud*2.38+variation+phase*.43);
  float front=.87*sqrt(phase);
  float ring=r-front+(eddy-.53)*.162+(cloud-.51)*.12+(foam-.51)*.074;
  float hot=exp(-abs(ring)*28.);
  float light=ink(ring,.006+.006*cloud);
  float ejecta=mist(dir*39.+vec2(1.6*cloud,r*2.-phase*2.1));
  float shaft=smoothstep(.56,.92,ejecta)*(1.-smoothstep(-.28,.51,ring));
  float dust=exp(-abs(ring)*5.)*cloud*(.39+foam);
  float phaseOut=pow(1.-phase,.59)*(1.-smoothstep(.74,.97,r));
  float central=exp(-r*5.)*pow(1.-phase,3.)*3.3;
  float power=.67*hot+.43*shaft+.26*eddy+central+.46*light;
  a=(.39*dust+hot*cloud+.67*shaft+central+.43*light)*phaseOut;
  col=mix(c0*.33,c1,smoothstep(.14,.66,power));
  col=mix(col,c2,smoothstep(.41,1.3,power))*(.36+1.57*power);
`;function Ml(e){return`
    // The local view ray traverses a sphere; thickness controls both
    // absorption and the depth of its turbulent shell. The camera may
    // freely orbit or turn off the cinematic framing.
    vec3 start=normalize(vp);
    vec3 dir=-normalize(vn);
    vec3 eyeRay=normalize(ve);
    float depth=max(.0,dot(-dir,eyeRay));
    vec3 ray=normalize(eyeRay*mat3(viewMatrix));
    float span=2.*depth;
    float absorb=1.,ion=0.,gas=0.;
    const int count=${e};
    for(int j=0;j<count;j++){
      float stepDepth=(float(j)+.5)/float(count);
      vec3 loc=start-ray*span*stepDepth;
      vec2 uv=loc.xy+loc.z*vec2(.55,-.84);
      float d=length(loc);
      vec2 g=rot(1.32*d+.19*tm)*uv;
      float pressure=mist(g*2.6+vec2(variation+tm*.45,loc.z));
      float eddy=mist(g*6.81+pressure*2.04+tm*.14);
      float zone=(d-.52)+(pressure-.51)*.46+(eddy-.5)*.24;
      float warm=exp(-abs(zone)*11.);
      float conflagration=exp(-abs(eddy-.56)*24.)*smoothstep(.27,.73,pressure);
      float density=(warm*.73+conflagration*.69+.38*pressure)*span/float(count);
      gas+=absorb*density;
      ion+=absorb*density*(warm*.56+conflagration*.97+.23*eddy);
      absorb*=exp(-density*2.2);
    }
    float corona=exp(-abs(depth-.34)*7.);
    float hearth=pow(depth,18.)*(1.-reverseField);
    vec2 skin=rot(.36*tm)*start.xy+start.z*vec2(.73,.41);
    float plasmaFold=mist(skin*3.1+vec2(.39*tm,variation));
    float whirl=mist(skin*7.61+plasmaFold*2.83+tm*.24);
    float region=exp(-abs(whirl-.51)*21.)*plasmaFold;
    float heat=sat(gas*1.04+ion*1.06+corona*.32+hearth*.33+contactFlash*.44+region*.54);
    vec3 cloud=mix(c0*.29,c1,smoothstep(.13,.74,heat));
    cloud=mix(cloud,c2,smoothstep(.63,1.,heat));
    vec3 heart=mix(c0*.018,cloud,smoothstep(.13,.85,1.-depth));
    col=mix(cloud,heart,.96*reverseField)*(.24+1.02*heat+1.68*contactFlash+.36*region);
    a=sat(.09+gas*1.43+.4*corona+.71*hearth+.62*reverseField)*smoothstep(.01,.38,depth);
  `}function ja({shape:e,recipe:t,draw:o,glint:a,child:s,pool:r,push:n,root:l,filaments:f,detail:m,opacity:z,hash:x}){let{inward:b=!1}=e,{density:h=1,duration:y=2.13,loop:i=!1}=t,v=b?.787:.8,u=s(),k=1.94;u.position.y=k;let g={contact:v,period:y,looping:+i,inward:+b},p=Math.max(9,Math.round((m?30:19)*h));f({parent:u,path:zl,count:p,knots:72,specs:g,spray:560,age:.43,speed:.82,data:S=>[S*2.399963,x(S+57),x(S+204),x(S+31)]}),f({parent:u,path:kl,count:p*2,knots:33,specs:g,spray:590,age:.21,speed:2.76,data:S=>[S*2.399963,x(S+78),x(S+91),x(S+130)]});let c={value:0},d={value:0},M=o(new E(9.54,9.54),Va,{parent:u,order:3,vertex:`
    mv=modelViewMatrix*vec4(0.,0.,0.,1.);
    mv.xy+=position.xy*length(modelViewMatrix[0].xyz);
  `,attrs:"",extra:{progress:c}});M.material.blending=tt;let w=o(new E(10.3,10.3),Va,{parent:l,order:1,vertex:"",attrs:"",extra:{progress:c}});w.rotation.x=-Math.PI*.5,w.position.y=.069,w.material.blending=tt;let q=o(new Se(1,m?68:32,m?39:18),Ml(m?8:4),{parent:u,order:3,vertex:"",attrs:"",extra:{contactFlash:d,reverseField:{value:+b}}});q.material.side=Rt;let F=a(u,0,0,.03,6.65,1.29),P=r(6.7,.044),C=(S,$,A)=>Ct.smoothstep(S,$,A);n(S=>{let $=i?S/y%1:S/y,A=Ct.clamp(($-v)/(1-v),0,1),V=C($,.03,.69),T=C($,v-.17,v),j=1-C(A,.16,.89),B=1-T*.89;c.value=b?Math.max(0,1-$/v):A;let I=T*j,L=Math.exp(-Math.abs($-v)*36),D=.33+.85*V+.074*Math.sin(S*7);q.scale.setScalar(Math.max(.01,D*B+Math.sqrt(A)*(b?.6:4.34))),z(q,(.41+.55*V)*j*(1-.79*A)),d.value=L,z(F,.13+.14*V+.79*L+.26*I),z(P,.26+.36*V+.45*L);let H=b?1-C($,v-.12,v):C($,v,v+.017);M.visible=w.visible=H>.006,z(M,H*.78),z(w,H*.59)})}var{sin:it,PI:ae,cos:_t,pow:Ba}=Math;function Ia(e){let{ease:t,wrap:o,push:a,child:s,opacity:r,plane:n,pool:l,seal:f,swirl:m,recipe:z}=e,x=!!z.slitGate,b=!!z.horizontalGate,h=s();h.position.y=b?.17:2.17,h.rotation.x=b?-ae/2:-.12,h.scale.x=x?.36:b?1:.79;let y=n(4.5,`
      vec2 v=p;
      float m=mist(rot(tm*.6)*p*3.1+vec2(tm*.14,.0));
      float dist=r+.056*(m-.5)*turb;
      float k=atan(p.y,p.x+.00001);
      vec2 q=rot(4.*r+tm*.56+1.25*m*turb)*v;
      float waves=mist(vec2(q.x*4.,q.y*3.)+vec2(0.,tm*.53));
      float wisps=sin(k*4.+dist*22.+tm*3.+turb*waves*9.)*.5+.5;
      float rift=smoothstep(.0,.85,dist);
      float halo=exp(-19.*abs(dist-.767));
      float peak=ink(dist-.765,.008);
      float filaments=pow(wisps,4.)*waves;
      float sh=hsh(floor(q*64.));
      float dots=step(.987,sh)*ink(length(fract(q*64.)-.5),.09);
      col=hue(.14+waves*.42+filaments*.29+rift*.13+halo*.38+peak*.38);
      col=mix(c0*.08,col,smoothstep(.03,.78,dist));
      col+=c2*(dots*.93+peak*.6);
      a=(1.-smoothstep(.72,.79,dist))+.7*halo*(1.-smoothstep(.9,1.,r));
    `,h,1),i=f(h,4.59,!1,-1);i.rotation.set(0,0,0),i.position.set(0,0,.01),x&&(i.visible=!1);let v=s(h);v.rotation.x=ae/2,m(v,1.9,x?3:5,.16),a((u,k,g)=>{let p=o(u,3.8,.24),c=z.pulseGate?t(p*3.8)*(1-t((p-.72)*4)):.97+.015*it(3*u);h.scale.set((x?.36:b?1:.79)*c,c,c),h.rotation.z=.026*k*it(.74*u)+.019*g,z.flickerGate&&r(y,.86+.13*it(u*19))}),l(5)}function Oa(e){let{shape:t,tau:o,ease:a,wrap:s,push:r,child:n,opacity:l,plane:f,glint:m,pool:z,seal:x,suspension:b,core:h,swirl:y,recipe:i}=e,v=!!i.darkOrb,{eclipse:u=!1}=t,k=n(),g=u?1.52:v?1.05:i.wideOrb?1.45:1.04,p=h(k,g,{black:v||i.eclipseCore?1:0,shield:i.fluidOrb?1:0});if(i.eyeOrb){let d=n(k),M=f(1.43,`
        float s=atan(p.y,p.x+.0001);
        float iris=.4+.2*cos(s*44.+2.*tm)+.12*sin(s*65.)+.13*cos(16.*r);
        float slit=length(p*vec2(2.5,1.));
        float highlight=length(p-vec2(-.18,.27));
        col=mix(c0*.06,hue(iris+.24),smoothstep(.42,.48,slit));
        col+=c2*(1.-smoothstep(.07,.1,highlight));
        a=1.-smoothstep(.74,.88,r);
      `,d,5);M.position.z=g,r(w=>{d.rotation.set(-.31+.12*it(w),.27*it(w*1.6),.04*_t(w))})}let c=m(k,0,0,0,g*4.8);if(c.renderOrder=1,u||v){let d=f(g*3.8,`
        float k=atan(p.y,p.x+.00001);
        float turbulence=mist(8.*rot(r*4.+tm*.24)*p+vec2(.0,tm*.88));
        float w=sin(k*41.+tm*3.+r*7.+turbulence*6.)*.5+.5;
        float line=exp(-abs(r-.548)*26.);
        col=hue(line*.94+turbulence*.5);
        a=step(.48,r)*sat(line+pow(w,3.)*turbulence*.72+
            .18)* (1.-smoothstep(.57,.84+.16*turbulence,r));
      `,k,1);if(d.rotation.x=-.31,v&&!u){let M=n(k);M.rotation.z=.28,y(M,1.7,8,.13)}}else{y(k,g*1.41,i.swirlArms??3,.88);let d=x(k,g*3.2,!1,-1);d.rotation.x=.42,b(k,0,120);let M=i.orbitStars?5:2;for(let w=0;w<M;w++){let q=n(k);h(q,.12+w*.02),m(q,0,0,0,1.3,.24),r(F=>{let P=F*(1.9+.3*(w%2))+w*o/M;q.position.set(1.69*_t(P),.75*it(P*2),1.69*it(P))})}}r((d,M,w)=>{if(k.position.set(.03*M*_t(.81*d),2.34+.16*it(.7*d+1),.03*w*it(.74*d)),p.rotation.y=.53*d,k.rotation.z=.11*it(.4*d),l(c,.68+.23*it(d*2.7)),k.scale.setScalar(1+.033*it(d*3)),i.stoneOrb){let q=s(d,3.8,.4);k.position.set((q-.5)*5.92,g+.03,0),k.rotation.z=-q*o,k.scale.setScalar((i.growingOrb?.44+.86*q:1)*a(q*7)*(1-a((q-.85)*7)))}}),z()}function La(e){let{tau:t,wrap:o,root:a,push:s,child:r,opacity:n,pool:l,seal:f,suspension:m,core:z,swirl:x,recipe:b}=e,h=!!b.hexShield,y=!!b.discShield,i=!!b.domeShield,v=r(),u=b.shieldCopies??1;v.position.y=i?.45:1.94;let k=u>1?1.1:i?2.36:2.03;for(let p=0;p<u;p++){let c=r(v);if(z(c,k,{shield:1,hex:h?1:0}),z(c,k*1.045,{shield:1,hex:h?0:1}),y){let d=f(c,k*2,!0);d.rotation.x=0,d.position.set(0,0,k+.01),c.scale.z=.16;let M=t*p/u;c.rotation.y=M,u>1&&c.position.set(1.52*it(M),0,1.52*_t(M))}}y?m(v,1,160):(x(v,k*1.03,3,.68),m(v,1,390)),b.clockIcon&&fe(e,"clock"),l();let g=f(a,i?4.95:3.64,!1);s((p,c,d)=>{let M=o(p,3,.16),w=b.dismissShield?Ba(1-M,1.6)+.02:1;v.scale.setScalar(w),v.rotation.y=u>1?.57*p:0,n(g,.66+.25*it(2*p)),g.scale.setScalar(1+.035*it(2.4*p))})}function Xe(e){let{shape:t,density:o,mod:a,tau:s,hash:r,root:n,push:l,child:f,draw:m,opacity:z,glint:x,pool:b,waves:h,ribbons:y,pillar:i,recipe:v}=e;if(t.laser){let c=!!v.prismLaser,d=c?5:3;y(d,42,(M,w,q,F,P,C)=>{let S=w*12-q*8+s*M/d,$=M===0?0:c?(M-2.5)*w:.25*it(ae*w);C((w-.5)*5.8,2.1+(w-.5)*.8+(c?$:$*it(S))+.012*F*it(9*w+q),$*_t(S)*.5+P*.047*it(w*ae),(M===0?.44:.102)*(1+.12*it(34*w+6*q)),.95)}),x(n,-2.74,1.72,0,3.7,1),x(n,2.8,2.5,0,2.8,.7);return}let u=!!v.lootBeam;if(!a&&v.sunbeamRays){let c=v.sunbeamRays;for(let d=0;d<c;++d){let M=f(),w=.64+(v.reverseRayTilt?-.28:.16)*r(d);M.position.set((d/(c-1)-.5)*3.76,0,r(d+5)*2-1);let q=i(M,.32+r(d+8)*.67,7.85,.49);l((F,P,C)=>{M.rotation.z=w+.026*it(F*.71+d)+.011*P,M.rotation.x=.021*C,z(q,.33+.17*it(F*.73+d))})}b();return}let k=!!v.multiBeam,g=k?6:1;for(let c=0;c<g;++c){let d=f();c&&d.position.set(1.9*_t(c*s/(g-1)),0,1.9*it(c*s/(g-1))),i(d,c?.46:u?.39:1.1,5.7,a?.67:1),!c&&!a&&x(d,0,.33,0,3.8,.61)}if(b(4.87),a)return;if(u){let c=m(new Wt(.27),`
        col=hue(.61+normalize(vn).x*.36+.12*sin(4.*tm));
      `,{parent:n,order:5});c.scale.y=1.36,c.material.depthWrite=!0,l(d=>{c.rotation.y=d*1.6,c.position.y=1.03+.16*it(2*d)})}let p=3+Math.round(4*o);y(p,42,(c,d,M,w,q,F)=>{let C=M*(1.1+r(c)*.67)+c*s/p+d*5.2,S=(u?.31:1)*(.51+r(c)*.72);F(S*_t(C)+w*.022*d,.04+5.25*d,S*it(C)+q*.022*d,.05+.06*r(c+1),it(ae*d)*.8)},1,1),u||h(2,2.43)}function Ga(e){let{shape:t,seed:o,density:a,mod:s,hash:r,root:n,detail:l,push:f,child:m,draw:z,filaments:x,opacity:b,glint:h,pool:y,seal:i,suspension:v,pillar:u,recipe:k}=e;if(!s&&k.coronetSigil){Fa({draw:z,glint:h,pool:y,push:f,root:n,child:m,opacity:b,filaments:x,suspension:v,recipe:k});return}let{heal:g=!1,runes:p=!1}=t,c=!s&&!!k.uprightSigil,d=m();c&&(d.rotation.x=1.27,d.position.y=2.24);let M=k.sigilEmblem??"",w=i(d,s?4.36:4.7,!M&&(p||g),1,k.runeGrow?3.7:0);if(!s){if(M&&fe(e,M),(p||g)&&$a({draw:z,parent:d,recipe:k,hash:r,heal:g,up:c}),v(n,0,350),y(5.36),c){h(d,0,0,0,3.44,.37);let q=i(d,k.wideInnerSeal?3.7:2.85,!1,-1);q.position.y=.23,f((F,P,C)=>{d.rotation.z=P*.018,d.position.y=2.28+.11*_t(F*1.9)+C*.011})}if(!c){u(n,1.84,3.8,.37);let q=Math.max(2,Math.round((p?3:6)*a)),F=!!k.descendingSigil,P=p?0:g?1:o%4+2;x({parent:n,count:q,path:`
          vec4 evaluatePath(float t,float v,out float light) {
            float phase=fract(strand.x+t*(.24+.17*strand.w));
            float height=descending>.5?1.-phase:phase;
            float theta=TAU_*strand.x+t*1.28-v*3.64;
            float r=1.16+.47*strand.z+.17*sin(t+v*6.);
            float h=.13+3.69*height-.75*(v-.5)*(1.-2.*descending);
            if(profile>1.5 && profile<2.5){
              r*=.7+.35*bell(v);h=.21+3.61*v;
              theta+=2.72*sin(phase*TAU_);
            }else if(profile>2.5 && profile<3.5){
              r+=.33*sin(v*4.7+strand.y+t);
              h=.23+3.63*bell(v)*(.53+.47*strand.z);
            }else if(profile>3.5 && profile<4.5){
              h=.14+4.*v;
              r*=.57+.56*bell(1.-v);
              theta=TAU_*strand.x+t*.62+1.57*bell(v);
            }else if(profile>4.5){
              h=.39+1.73*bell(v)+1.2*phase;
              r+=.37*sin(v*6.+t);
              theta+=3.8*phase;
            }
            vec3 loc=vec3(r*cos(theta),h,r*sin(theta));
            loc.xz+=.033*wind*h;
            float width=(.083+.098*strand.w)*bell(v);
            light=.79*bell(phase)*smoothstep(.0,.21,h);
            return vec4(loc,width);
          }`,data:C=>[C/q,r(127+C),r(83+C),r(113+C)],specs:{descending:+F,profile:P},knots:56,spray:l?137:0,age:.72,speed:.51})}f(q=>{w.scale.setScalar(.97+.026*it(q*1.7))})}}function fe(e,t){let{root:o,cinematic:a,push:s,plane:r,glint:n}=e,l={skull:`
        vec2 q=vec2(abs(p.x),p.y);
        float face=max(length((q-vec2(.0,.17))*vec2(1.,1.09))-.77,-q.y-.41);
        float jaw=max(q.x-.46,abs(q.y+.5)-.28);
        float teeth=max(q.y+.59,abs(fract(q.x*4.+.55)-.5)-.07);
        float hole=length(rot(.4)*(q-vec2(.32,.08))*vec2(.87,1.1))-.19;
        float nose=q.x+abs(q.y+.27)*.62-.104;
        float empty=min(teeth,min(hole,nose));
        float d=min(face,jaw);
        col=mix(c0*.18,hue(.73+.19*q.y),smoothstep(-.02,.0,empty));
        col=mix(c0*.38,col,1.-smoothstep(-.03,.0,d));
        a=1.-smoothstep(.032,.048,d);
      `,heart:`
        vec2 q=p*1.16;
        float d=length(vec2(q.x,q.y+.24-.72*sqrt(abs(q.x))))-.84;
        col=hue(.37-d*.83+.17*q.y);
        a=1.-smoothstep(-.01,.01,d);
      `,clock:`
        float ang=atan(p.x,p.y+.00001);
        float speed=1.+.25*variation;
        float longHand=max(abs((rot(tm*speed)*p).x)-.023,abs((rot(tm*speed)*p).y-.31)-.32);
        float shortHand=max(abs((rot(.144*tm*speed+2.)*p).x)-.04,abs((rot(.144*tm*speed+2.)*p).y-.23)-.23);
        float ticks=ink(fract(ang*12./tau+.5)-.5,.043)*step(.69,r)*step(r,.81);
        float lines=ink(r-.89,.018)+ticks+1.-smoothstep(-.005,.008,min(shortHand,longHand));
        col=hue(.09+.79*lines);a=lines+.41*step(r,.92);
      `,mark:`
        float circle=ink(r-.7,.04)+ink(r-.18,.032);
        float mark=step(.49,r)*step(r,.97)*ink(min(abs(p.x),abs(p.y)),.0625);
        a=sat(circle+mark)+.28*step(r,.68);col=hue(.12+.86*(circle+mark));
      `,shield:`
        vec2 q=vec2(abs(p.x),p.y);
        float s=max(max(q.x-.66,q.y-.85+.39*q.x),-q.y-.85+.84*q.x*q.x);
        float seam=abs(p.x-.12*sin(7.*p.y));
        col=mix(hue(.64+.17*s+.22*p.y),c2,ink(s+.13,.038));
        a=step(s,.0)*smoothstep(.018,.05,seam);
      `,cross:`
        float d=min(max(abs(p.x)-.13,abs(p.y)-.91),max(abs(p.y-.18)-.14,abs(p.x)-.67));
        col=hue(.7-.26*d+.16*sin(4.*tm));
        a=1.-smoothstep(.0,.019,d);
      `}[t],f=r(t==="clock"?3.74:2.63,a?l+`
      float erosion=vapor(uv0*19.+vec2(tm*.24,1.));
      float detail=vein(p*8.+erosion,28.);
      a*=.61*erosion+.31*detail+.28;
      col=mix(col,plasma(.71+detail*.32),.58*detail)*(.27+.84*erosion+.22*detail);
    `:l,o,6);f.rotation.x=-.31,s((m,z,x)=>{f.position.set(z*.025,2.24+.095*it(m*2.7),.24+x*.032),f.scale.setScalar(t==="heart"?1+.19*Ba(.5+.5*it(6.7*m),6):1+.02*it(m*2.3))}),t==="heart"&&n(o,0,2.24,0,4,.27)}function Ze(e){let{hash:t,root:o,detail:a,push:s,draw:r,filaments:n,glint:l,pool:f,seal:m,ribbons:z,recipe:x}=e,b=x.wingStyle==="phoenix";if(Ca({recipe:x,draw:r,root:o,detail:a,hash:t,filaments:n}),b&&z(7,28,(h,y,i,v,u,k)=>{let g=i*3.8+h*1.81+y*5.2;k((h-3)*.33*y+v*.1*y,2.38-2.27*y,.33*it(g)*y+u*.21*y,.19*it(ae*y))},1,1),x.wingStyle!=="boots"){l(o,0,2.18,0,4.32,.42);let h=m(o,1.56,!1);s(y=>{h.position.y=3.12+.09*it(2.4*y)})}f()}function Je(e){ja(e),e.recipe.clockIcon&&fe(e,"clock")}var Da=`
  vec4 evaluatePath(float t,float u,out float light) {
    float q=t/period;
    float phase=q-strand.y+.271;
    if(looping>.5)phase=fract(phase);
    float v=strand.z;
    float history=unit(u*(.97+.16*strand.w)+.024*v);
    float sweep=smoothstep(.0,.56,phase);
    float retention=fade(phase,.035,.23,.54,1.08);
    float cut=(-.82+sweep*1.68-history*.91)*PI_;
    float side=sin(v*4.8+.088)*.11*v;
    float orbit=2.58+side-.088*v;
    float offset=sin(u*PI_)*(.074+.036*v);
    float along=sin(cut)*orbit;
    float z=cos(cut)*orbit;
    float raise=side+heightStep*strand.x;
    float angle=strand.x;
    if(thrust>.5){
      along=6.28*(sweep-.5)-u*2.83;
      raise+=.09*sin(u*6.);
      z=.49*sin(t*5.+u);
    }
    if(whip>.5){
      along=(sweep-.49)*2.1+2.67-5.73*u;
      z=.67*sin(u*10.-t*5.);
      raise+=1.17*sin(u*8.15-t*6.6)*sin(2.84*u);
    }
    if(storm>.5){
      along=(sweep-.49)*3.3+2.9-5.8*u;
      z=1.2+1.6*strand.w+sin(u*PI_)*.55;
      raise+=sin(angle*22.)*.93;
    }
    // A convex wave front receding in depth after the primary cut.
    if(crescent>.5){
      float a=(.5-u)*2.73;
      along=sin(a)*2.36;
      raise+=cos(a)*2.53-1.6;
      z=3.-5.4*smoothstep(.32,1.,phase);
    }
    if(claws>.5)raise+=(loomId.x-1.)*.47;
    float x=along*cos(angle)-raise*sin(angle);
    float y=along*sin(angle)+raise*cos(angle);
    if(loopArc>.5){
      x=along;
      y=.27*sin(cut*2.)+side;
    }
    float soften=history*history;
    vec3 loc=vec3(x,y,z);
    loc.y+=offset*sin(6.7*u+v*1.77+t*7.)+.06*wind.y*soften;
    loc.xz+=.066*wind*soften;
    float dilation=unit(sin(PI_*u));
    float size=v<.5?.6:(.056+.029*strand.w);
    float d=size*thickness*pow(dilation,.67)*(.53+.81*retention);
    float develop=smoothstep(.04,.19,phase-u*.087);
    float pulse=exp(-abs((phase-.36)-u*.25)*8.);
    light=(v<.5?1.:.63)*retention*develop*(.83+.31*pulse);
    return vec4(loc,d);
  }
`,Wa=`
  vec4 evaluatePath(float t,float u,out float light){
    float p=t/period;
    float clock=p+.47+strand.x;
    if(recycle>.5)clock=fract(clock);
    else if(rebound>.5){
      clock=p<.19666667?p/.59:p<.86333333?.33333333+(p-.19666667)*.5:.66666667+(p-.86333333)/.41;
    }else{
      float r=unit(p/contact);
      clock=(r*.82+.18*r*r)*distanceAtHit+max(p-contact,0.)*1.3;
    }
    float f=clock-u*tailLife;
    float h=sin(PI_*f)*strand.y;
    if(rebound>.5)h=abs(sin(1.5*TAU_*f))*(2.99-.89*f)-.9;
    vec3 pos=vec3((f-.5)*6.92,1.31+strand.z+h+.018*wind.x*f,.41*sin(TAU_*f)+wind.y*f*.11+strand.z*.55);
    if(gravity>.5)pos=vec3(strand.z+(f-.9)*lean+wind.x*f*.091,
      strand.y*(1.-f),wind.y*f*.105+strand.w);
    if(circle>.5)pos=vec3(strand.z,strand.y*(1.-f),strand.w);
    float braid=loomId.x;
    float w=loomId.y;
    if(shaft>.5 && gravity<.5){
      // An arrow's laminar core follows its shaft. Turbulence develops
      // behind the nock, leaving the fletching and engraved tip readable.
      float tip=sin(PI_*clock)*strand.y;
      float slope=PI_*cos(PI_*clock)*strand.y;
      float taper=1.-smoothstep(.19,.42,u*tailLife);
      pos.y=mix(pos.y,1.31+strand.z+tip+(f-clock)*slope+.018*wind.x*clock,taper);
      pos.z=mix(pos.z,.41*sin(TAU_*clock)+(f-clock)*.41*TAU_*cos(TAU_*clock)+wind.y*clock*.11+strand.z*.55,taper);
    }
    float phi=6.28*loomId.z+t*5.-u*10.+sin(3.8*u+w*8.+t);
    float twist=braid<.5?0.:tipSize*(.27+.54*w)*bell(u)*(.58+.33*sin(8.*u+3.*t+w));
    if(shaft>.5)twist*=.027+.53*smoothstep(.22,.39,clock-f);
    pos+=vec3(gravity,1.-gravity,0.)*twist*sin(phi)+vec3(0.,0.,twist*cos(phi));
    pos.xz+=.057*wind*u*u;
    float width=tipSize*(braid<.5?bodyWidth:.066+.063*w)*(1.-u*.98);
    float shape=smoothstep(.0,.11,f)*(1.-smoothstep(.85,1.,f));
    if(recycle>.5)shape*=1.-smoothstep(.86,1.,clock);
    if(recycle<.5 && rebound<.5)shape*=1.-smoothstep(contact,contact+.31,p);
    if(recycle<.5)shape*=step(.0,p);
    light=shape*(braid<.5?.96:.61)*smoothstep(.0,.06,u);
    if(shaft>.5)light*=.11+.69*smoothstep(.19,.32,clock-f);

    return vec4(pos,width);
  }
`,_a=`
  vec4 evaluatePath(float t,float u,out float light){
    float speed=.61+strand.y*.43;
    float orbit=strand.x+t*speed*2.3+u*(8.1+strand.w);
    float k=1.37*bell(u)*arched;
    float amp=(strand.z<.5?.41:1.);
    float curl=turb*amp*(.4*sin(orbit)+.14*sin(orbit*2.+t));
    float path=reversePath>.5?1.-u:u;
    vec3 p=vec3((path-.5)*6.45,1.97+k+.56*sin(u*5.74+t*.73)+curl,
      cos(orbit)*.49*amp+.64*cos(PI_*u+t*.66));
    p.xz+=wind*(.11*u*u);
    if(grounded>.5){
      p=vec3(.69*cos(u*5.74+t*.39)+cos(orbit)*.49,
        .38+.24*sin(orbit),6.78*(u-.5)+wind.y*.09*u);
      p.x+=.029*wind.x*u;
    }
    float pulse=fract(t*speed*.89+strand.w*.5);
    float moving=exp(-abs(pulse-path)*14.);
    float glow=.52+.19*sin(8.*u-3.*t+strand.x)+.45*moving;
    if(looping<.5){
      float front=t/period;
      glow*=fade(front-u*.39,-.06,.08,.51,.73);
    }
    light=glow;
    return vec4(p,bell(u)*(strand.z<.5?.59:.08+.05*strand.y)*(.74+.71*moving));
  }
`;function Ra(e,t,o,a){let s=[],r=[],n=[],{PI:l,cos:f,sin:m}=Math,z=!!o.crossbowBolt,x=a?16:9,b=!!o.heavyShaft,h=b?1.31:o.slenderShaft?.66:1,y=z?.81:b?1.11:1;function i(k,g,p,c=1){let d=s.length/3;k.forEach(([M,w,q],F)=>{for(let P=0;P<g;P++){let C=P*2*l/g,S=d+F*g+P,$=d+F*g+(P+1)%g;s.push(M<-.06?M*y:M,w*h*f(C),w*h*c*m(C)),r.push(p,q),F&&n.push(S-g,$-g,S,S,$-g,$)}})}i([[-2.15,.011,.1],[-2.12,.059,.7],[-2.02,.049,.4],[-1.98,.039,.2],[-.07,.041,.3],[.011,.036,.6]],x,0),[-2.04,-1.47,-1.41,-.41,-.35,-.28,-.22].forEach((k,g)=>{let p=g===0?.077:.055;i([[k-.021,p*.67,0],[k-.017,p,1],[k+.017,p,1],[k+.021,p*.67,0]],x,1)}),i([[-.17,.04,0],[-.095,.072,.16],[-.038,.082,.56],[.397,.006,1]],x,2),i([[z?-.107:-.193,.012,.63],[-.144,.058,.69],[-.018,.179,.86],[.063,.161,.76],[.198,.113,.9],[.414,.003,1]],8,2,.37);for(let k=0;k<3;k++){let g=a?15:6,p=s.length/3;for(let c=0;c<=g;c++){let d=c/g,M=-2.103+.618*d,w=k*l*2/3-.54*d,q=.36+.63*m(d**.75*l),F=1-d**4,P=.043+.079*q*F,C=.043+.158*q*F,S=f(w),$=m(w);if(s.push(M*y,.043*S,.043*$,M*y,P*f(w+.17),P*m(w+.17),M*y,C*S,C*$),r.push(3,d,3.5,d,4,d),c){let A=p+c*3;n.push(A,A-2,A+1,A,A-3,A-2,A+1,A-1,A+2,A+1,A-2,A-1)}}}let v=new Vt;v.setAttribute("position",new At(s,3)),v.setAttribute("uv",new At(r,2)),v.setIndex(n),v.computeVertexNormals();let u=e(v,`
    vec3 n=normalize(vn);
    vec3 view=normalize(ve);
    n*=sign(dot(view,n));
    float face=sat(dot(n,normalize(vec3(-.29,.83,.57))));
    float rim=1.-sat(dot(n,view));
    vec3 reflection=reflect(-view,n);
    float ridge=pow(sat(1.-abs(reflection.y-.35)*.8),6.);
    float edge=pow(rim,2.);
    float grain=noise2d(vp.xy*vec2(12.,185.));
    float hot=pow(sat(1.-abs(vp.x-.1*sin(tm*8.))),14.);
    if(uv0.x<.5){
      col=mix(vec3(.015,.007,.004),c0,.44+.29*grain)*(.46+.41*face);
      col+=c2*(.11*ridge+.13*edge);
    }else if(uv0.x<2.5){
      float bright=.19+.36*face+ridge*.54+edge*.51+pow(uv0.y,7.);
      float line=ink(abs(vp.y)-.07+.17*vp.x,.009);
      col=mix(.14*c0,.66*c1,bright)+c2*(.23*hot+line*.51+.19*ridge+.55*edge);
    }else{
      float w=uv0.x-3.;
      float barbs=ink(fract(uv0.y*19.-w*2.9)-.5,.056);
      float stripe=ink(uv0.y-.32,.047);
      col=mix(c0*.47,c2,.48*stripe+.17*barbs+.34*w);
      col+=c2*(pow(w,8.)+.31*ridge);
      a=(1.-smoothstep(.88,1.,w))*(.78+.22*barbs);
    }
  `,{parent:t,order:5});return u.material.depthWrite=!0,u}function Ua(e,t,o,a,s=!1){let r=[],n=[],l=[],{PI:f,abs:m,sin:z,cos:x,sign:b}=Math,h=!!o.daggerBlade,y=a?16:10;function i(g,p,c=y,d=1,M=!1){let w=r.length/3;g.forEach(([q,F,P,C=0,S=0],$)=>{for(let A=0;A<c;A++){let V=(A+.5)*2*f/c,T=L=>b(L)*m(L)**d,j=q,B=C+F*T(x(V))+S*z(V)**2,I=P*T(z(V));if(M?r.push(B,j,I):r.push(j,B,I),n.push(p,$/(g.length-1)),$){let L=w+$*c+A,D=w+$*c+(A+1)%c;l.push(L-c,D-c,L,L,D-c,D)}}})}i([[-2.49,.004,.004],[-2.37,.142,.133],[-2.28,.116,.104],[-2.23,.071,.068],[-1.71,.078,.073],[-1.59,.099,.085]],0);let v=(g,p,c)=>i([[g-c,p*.71,p*.71],[g-c*.72,p,p],[g+c*.72,p,p],[g+c,p*.71,p*.71]],1);v(-2.39,.133,.022),v(-2.24,.098,.039),v(-1.86,.104,.047);for(let g=0;g<6;g++)v(-2.19+g*.054,.084,.013);if(s){i([[-1.71,.081,.081],[-.83,.112,.112],[-.57,.196,.181],[-.39,.08,.08]],0);for(let p=0;p<4;p++)v(-1.68+.21*p,.116,.031);let g=(p,c)=>i(p.map(([d,M,w])=>[d,M,w,-.31]),c,y,.38,!0);g([[-1.12,.31,.32],[-1.06,.39,.39],[-.86,.37,.37],[-.67,.31,.31],[-.44,.34,.34],[-.33,.39,.36],[.33,.39,.36],[.44,.34,.34],[.67,.31,.31],[.86,.37,.37],[1.06,.39,.39],[1.12,.31,.32]],4);for(let p of[-1,1]){let c=(d,M,w,q=.039)=>g([[p*(d-q),M*.91,M*.91],[p*(d-.63*q),M,M],[p*(d+.63*q),M,M],[p*(d+q),M*.91,M*.91]],w);c(.49,.389,1,.072),c(.61,.359,1),c(.79,.398,1,.072),c(.98,.409,1,.037),g([[p*1.04,.39,.39],[p*1.08,.44,.44],[p*1.16,.44,.44],[p*1.21,.39,.39],[p*1.213,.004,.004]],2)}i([[-.78,.036,.038],[-.53,.29,.45],[-.32,.42,.49],[-.11,.29,.45],[.17,.036,.038]],1,y,.72),i([[-.57,.007,.32],[-.29,.29,.63],[-.02,.007,.32]],3,8)}else{let g=h?-.22:.37;i([[-1.73,.09,.04],[-1.58,.229,.079],[-1.39,.261,.086],[-1.22,.177,.081],[-1.06,.181,.079],[-.59,.161,.064],[-.36,.138,.059],[g-.09,.041,.016],[g,.004,.004]],2,12,.73),i([[-1.62,.054,.072],[-1.39,.086,.092],[-1.16,.046,.09],[-.47,.026,.067],[g-.14,.001,.018]],4,8,.78);for(let p of[-1,1]){let c=h?.67:1,d=(M,w)=>i(M.map(([q,F,P,C])=>[p*q*c,F,P,C]),w,a?12:8,.74,!0);d([[0,.151,.137,-1.62],[.14,.136,.11,-1.63],[.28,.084,.08,-1.68],[.39,.063,.071,-1.691],[.52,.083,.061,-1.638],[.64,.071,.051,-1.54],[.735,.051,.035,-1.43],[.823,.003,.003,-1.34]],1),d([[.11,.103,.057,-1.61],[.23,.058,.068,-1.57],[.31,.044,.058,-1.49],[.38,.023,.042,-1.42],[.43,.004,.01,-1.27]],2),d([[.43,.064,.068,-1.68],[.46,.079,.089,-1.67],[.51,.086,.069,-1.65]],3)}i([[-1.93,.017,.041],[-1.77,.165,.161],[-1.65,.228,.186],[-1.55,.18,.179],[-1.39,.096,.112],[-1.21,.003,.074]],1,12),i([[-1.82,.017,.08],[-1.64,.118,.24],[-1.44,.015,.085]],3,8)}let u=new Vt;u.setAttribute("position",new At(r,3)),u.setAttribute("uv",new At(n,2)),u.setIndex(l),u.computeVertexNormals();let k=e(u,`
    vec3 n=normalize(vn);
    vec3 view=normalize(ve);
    n*=sign(dot(view,n));
    float face=sat(dot(n,normalize(vec3(-.43,.71,.67))));
    float rim=1.-sat(dot(n,view));
    vec3 env=reflect(-view,n);
    float ridge=pow(sat(1.-abs(env.y-.48)*.74),5.);
    float streak=pow(sat(.5+.5*cos(vp.x*4.12-tm*5.+vp.y*1.67)),12.);
    float grain=noise2d(vp.xy*vec2(8.,126.));
    float metal=.17+.47*face+.41*ridge+.19*grain;
    float bevel=pow(rim,2.1)*(.73+.24*grain);
    float shine=.19*streak+.51*bevel+.39*ridge;
    vec3 steel=mix(vec3(.019,.024,.037),c1,.42)*metal+c2*shine;
    if(uv0.x<.5){
      float leather=.21*ink(fract(vp.x*19.+vp.y*2.)-.5,.094);
      col=mix(vec3(.013,.007,.004),c0,.23+.24*grain)*metal+c2*(.12*shine+leather);
    }else if(uv0.x<1.5){
      col=mix(c1,vec3(.69,.46,.17),.33)*metal*.79+c2*(shine+.17);
    }else if(uv0.x<2.5){
      float distanceToEdge=abs(vp.y)-(.17-.044*(vp.x+1.));
      float line=ink(distanceToEdge,.014)*smoothstep(-1.35,-1.21,vp.x);
      float tip=pow(uv0.y,9.);
      col=steel+c2*(.51*line+.39*tip+.24*streak);
    }else if(uv0.x<3.5){
      float flare=pow(sat(.5+.5*cos(tm*3.1)),3.);
      col=mix(c0,c2,.41+.49*ridge)*(.97+face+1.56*flare);
    }else{
      float w=abs(fract(vp.x*7.+.5)-.5);
      float detail=ink(.21*w+abs(vp.y)-.039,.014);
      float glint=pow(.5+.5*sin(vp.x*6.-tm*5.),3.);
      col=steel*.33+c2*detail*(.28+1.17*glint);
    }
  `,{parent:t,order:5});return k.material.depthWrite=!0,k}var{sin:lt,cos:$t,pow:Ke,PI:It,abs:Na,max:ql,sqrt:Ha}=Math;function Qe(e){let{shape:t,colors:o,seed:a,density:s,mod:r,tau:n,hash:l,ease:f,wrap:m,root:z,cinematic:x,detail:b,push:h,child:y,opacity:i,plane:v,glint:u,waves:k,ribbons:g,suspension:p,recipe:c}=e,{quake:d=!1}=t,M=!!c.verticalCrack,w=y();M&&(w.rotation.x=It*.41,w.position.y=2.36);let q=c.twinCrack?2:5+a%4;if(g(2*q,14,(P,C,S,$,A,V,T)=>{let j=P>=q,B=P%q,I=m(S,3.66,.25),L=f(I*4),D=B*n/q+.5*l(B+7),H=j?.43+.57*C:C,U=j?.57*C:0,X=(l((j&&T?P:B)*65+((j?6:0)+T))-.5)*.55*lt(H*It),rt=(1.72+.65*l(B))*H,nt=(1-H)*(.088+.065*l(P))*(j?.65:1);V(rt*$t(D+U+X),.041+.01*lt(S+2*B),rt*lt(D+U+X),nt,f((L-H)*9)*(1-f((I-.8)*5)))},1,2,w),x){let P=v(5.73,`
        float open=smoothstep(.07,.38,fract(tm/3.66+.25));
        float keep=1.-smoothstep(.84,1.,fract(tm/3.66+.25));
        float m=vapor(p*9.+variation);
        float split=vein(p*6.2+1.25*m,45.);
        float rough=vein(p*17.+.5*m,57.);
        float grains=noise2d(p*129.);
        float fault=(split+.47*rough)*smoothstep(.21,.56,m);
        a=(fault+.29*m)*keep*(1.-smoothstep(.022,.94*open+.06,r));
        col=mix(vec3(.01,.008,.006),plasma(.35+.37*m+grains*.26),max(.01,fault));
      `,w,1);P.rotation.x=-It/2,P.position.y=.02,r||p(w,0,175)}else r||p(w,0,90);let F=u(w,0,.14,0,2.8,.7);if(h(P=>{i(F,.35+.55*f(m(P,3.66,.25)*4)*(1-f((m(P,3.66,.25)-.72)*4)))}),!r&&!M&&d&&k(2,2.48,2.36),d){let P=Math.max(9,Math.round((x?115:40)*s)),C=new bo(1,x&&b?1:0);if(x){let A=C.attributes.position;for(let V=0;V<A.count;V++){let T=A.getX(V),j=A.getY(V),B=A.getZ(V),I=.86+.19*lt(7.31*T-4.3*j+6.84*B);A.setXYZ(V,T*I,j*I,B*I)}C.computeVertexNormals()}let S=new ne(C,new ce({color:o[0],flatShading:!0,roughness:.83}),P),$=new le;for(let A=0;A<P;++A)S.setColorAt(A,new Z(o[0]).lerp(new Z(o[2]),l(A)*.5));S.material.color.set(16777215),S.frustumCulled=!1,z.add(S),h((A,V,T)=>{for(let j=0;j<P;++j){let B=n*j/P+A*.06,I=.51+l(j)*1.52,L=m(A,1.73,l(j+22)),D=4*L*(1-L),H=x?.019+.38*Ke(l(j+4),4):.11+.29*l(j+4);$.position.set(I*$t(B)+V*.029*D,D*(1.22+1.94*l(j+5))-.31,I*lt(B)+T*.029*D),$.rotation.set(j+A,L*3,2*A+j),$.scale.set(H*.8,H,H*.86),$.updateMatrix(),S.setMatrixAt(j,$.matrix)}S.instanceMatrix.needsUpdate=!0})}}function Ea(e){let{turbulence:t,mod:o,tau:a,hash:s,root:r,detail:n,opacity:l,glint:f,waves:m,ribbons:z,recipe:x}=e,b=!!x.horizontalLightning,h=!!x.groundLightning,y=o?1:x.quadLightning?4:2,i=y*(o?3:6),v=n?32:16,u=v+1,k=new Float32Array(y*u*3),g=new Float64Array(y*u*2),p=new Uint16Array(i*u),c=new Float64Array(i*u*5),d=(A,V,T)=>s(A*169+V*253+T*31)-.5,M=f(r,b?2.36:0,h?.14:b?2.06:.31,0,3.8,.78),w,q,F,P;function C(A){l(M,.36+.56*s(A+8));for(let V=0;V<i;V++){let T=V%y,j=V>=y,B=s(V+A),I=T*u,L=2+Math.floor(B*(v-5)),D=V*2.7+A,H=$t(D),U=lt(D);for(let X=0;X<u;X++){let rt=X/v,nt=lt(It*rt),ct=V*u+X;if(!j){let mt=nt*t;g[ct*2]=(d(V,X,A)*.83+.44*lt(9*rt+A+V))*mt,g[ct*2+1]=(d(V+2,X,A)*.94+.34*$t(9*rt+A+V))*mt}p[ct]=(I+(j?L:X))*3;let at=j?rt*(.65+1.36*B):0,et=ct*5;c[et]=H*at+(j?.5*d(V,X,A)*t*nt:0),c[et+1]=h?0:at*.66,c[et+2]=U*at+(j?.7*d(V+8,X,A)*t*nt:0),c[et+3]=(j?.073*(1-rt):T===0?.207:.126)*(.88+.43*s(X+A+2)),c[et+4]=(.58+.39*B)*(j?1-rt*.65:1)}}}function S(A,V,T){if(A===w&&V===q&&T===F)return;let j=Math.floor(A*7),B=j!==P;B&&C(j),P=j,w=A,q=V,F=T;for(let I=0,L=0,D=0;I<y;++I){let H=a*I/y+lt(A*.72),U=$t(H),X=lt(H);for(let rt=0;rt<u;++rt){let nt=rt/v,ct=g[D++],at=g[D++],et=(I===0?0:1.55)*(x.evenLightningSpread?1:nt);k[L++]=b?5.4*(nt-.5):ct+et*U+V*.046*nt,k[L++]=h?.12+.06*Na(ct):b?2.12+ct+.36*I:5.63*nt,k[L++]=et*X+at+T*.052*nt+(h?5.1*(nt-.5):0)}}return B?"full":"positions"}function $(A,V,T,j,B,I,L){let D=A*u+L,H=p[D],U=D*5;I(k[H]+c[U],k[H+1]-c[U+1],k[H+2]+c[U+2],c[U+3],c[U+4])}z(i,v,{prepare:S,sample:$},o?.69:1),!b&&!o&&m(2,2.52,1.94)}function to(e){let{hash:t,ease:o,wrap:a,root:s,attach:r,cinematic:n,detail:l,push:f,child:m,filaments:z,opacity:x,glint:b,recipe:h}=e,y=!!h.crossSlash||!!h.flurrySlash,i=!!h.clawSlash,v=!!h.jabSlash,u=!!h.ringSlash,k=!!h.verticalSlash,g=h.flurrySlash?16:i||h.tripleJab?3:y?2:1,p=h.slowSlash?1.74:1.28+t(22)*.39,c=m();c.position.y=2.27,c.rotation.x=u?.12:i?.09:.26;let d=g===1&&!h.noSlashTrack?r():null,M=h.wideSlash?1.22:i?.61:h.flurrySlash?.39:1,w=!!h.whipSlash,q=u||!!h.loopSlash,F=S=>h.flurrySlash?S*1.168:k?1.39:i?.84:y?S?-.76:.76:w?.14:.39+t(15)*.27,P=h.flurrySlash?2:l?5:3;if(z({parent:c,path:Da,count:P*g,knots:l?94:60,solids:g,spray:h.flurrySlash?860:495,age:.61,speed:w?1.14:2.26,data:S=>{let $=S%g,A=Math.floor(S/g);return[F($),h.flurrySlash?.164*($%5)+.011*Math.floor($/5):i?.04*$:.164*$,A,t(S+76),$,0,0,0]},specs:{period:p,looping:+!!h.loop,thrust:+v,claws:+i,loopArc:+q,whip:+w,storm:+!!h.flurrySlash,crescent:+!!h.crescentSlash,thickness:M,heightStep:0}}),d){let S=F(0),$=new wt,A=(V,T,j,B)=>{let I=o(V/.56),L=(-.82+I*1.68-T*.91)*It,D=lt(L)*2.58,H=$t(L)*2.58,U=0;v&&(D=6.28*(I-.5)-T*2.83,U=.09*lt(T*6),H=.49*lt(j*5+T)),w&&(D=(I-.49)*2.1+2.67-5.73*T,H=.67*lt(T*10-j*5),U=1.17*lt(T*8.15-j*6.6)*lt(2.84*T)),h.crescentSlash&&(D=lt((.5-T)*2.73)*2.36,U=$t((.5-T)*2.73)*2.53-1.6,H=3-5.4*o((V-.32)/.68)),q?B.set(D,.27*lt(L*2),H):B.set(D*$t(S)-U*lt(S),D*lt(S)+U*$t(S),H),B.applyQuaternion(c.quaternion).add(c.position)};f(V=>{let T=h.loop?a(V,p,.271):V/p+.271;A(T,0,V,d.point),A(T,.01,V,$),d.back.copy($).sub(d.point).normalize(),d.strength=o((T-.035)/.195)*(1-o((T-.54)/.54))*.76})}let C=b(c,0,0,.2,3.72,.69);if(n&&d){let S=b(s,0,0,0,2.1,1.3);f($=>{S.position.copy(d.point),x(S,d.strength*(.82+.17*lt($*16.1)))})}f(S=>{x(C,Ke(lt(It*a(S,p,.12)),8))})}function Ya(e,t,o=!1){let{detail:a,draw:s,recipe:r}=e;return Ua(s,t,r,a,o)}function Ce(e){let{shape:t,style:o,density:a,mod:s,tau:r,fract:n,hash:l,clamp:f,ease:m,wrap:z,root:x,attach:b,cinematic:h,detail:y,push:i,child:v,draw:u,filaments:k,opacity:g,glint:p,waves:c,ribbons:d,core:M,recipe:w,group:q}=e,F=!!w.swordProjectile,{fall:P=!1}=t,C=!!w.arrowProjectile,S=!!w.showerProjectiles,$=S?Math.max(3,Math.round(9*a)):w.projectileCount??1,A=P?1.39+l(23):2.32+l(47)*.44,V=F?S?.53:w.largeSword?1.21:.91:(S?.37:1)*(C?1.05:w.largeBoulder?.82:.57),T=Array.from({length:$},()=>new le),j=T[0],B=[],I=null;if(F)Ya(e,j,!!w.hammerWeapon);else if(C)I=Ra(u,j,w,y);else{let _=M(j,w.slimCore?.57:.87,{black:w.darkCore?1:0});w.elongatedCore&&(_.scale.x=1.84)}if($>1)for(let _ of[...j.children]){_.updateMatrix();let W=new ne(_.geometry,_.material,$);W.renderOrder=_.renderOrder,W.frustumCulled=!1,W.instanceMatrix.setUsage(Dt),x.add(W),j.remove(_),B.push({mesh:W,local:_.matrix})}x.add(j);let L=p(j,C?.33:0,0,0,C?1.38:3.58,C?.23:.51),D=$===1?b():null,H=D&&t.flightAnchor&&!s;H&&(j.name="Flight anchor");let U=!!w.reboundPath,X=w.heavyTripleMeteor?-3.8:w.steepMeteor?2.36:w.flatProjectile||F?.08:1.95,rt=new yo;function nt(_,W,Q,G,R){if(P){let K=S?l(_)*3.9-1.95:0,Y=6.1+l(_+4)*.68;R.set(K+(W-.9)*X+Q*W*.091,Y*(1-W),G*W*.105+(S?3.4*l(_+93)-1.7:0)),w.ringMeteor&&R.set(1.75*$t(_*r/$),Y*(1-W),1.75*lt(_*r/$))}else{let K=U?Na(lt(r*W*1.5))*(2.99-.89*W)-.9:lt(It*W)*(1.12+.55*l(_+7)),Y=$>1?(l(_+8)-.5)*2.21:0;R.set((W-.5)*6.92,1.31+Y+K+.018*Q*W,.41*lt(r*W)+G*W*.11+Y*.55)}}let ct=new wt,at=!!(w.loop||$>1||s),et=P?.41:w.earlyContact?.42:.79,mt=P?.88:.89,xt=(_,W)=>{if(at)return z(W,A,.47+_*(w.ringMeteor?.021:.61803));let Q=W/A;if(U)return Q<.19666667?Q/.59:Q<.86333333?1/3+(Q-.19666667)*.5:2/3+(Q-.86333333)/.41;let G=f(Q/et);return(G*.82+.18*G*G)*mt+ql(Q-et,0)*1.3},ot=new wt(1,0,0),ht=0,Mt=0;if(I&&H&&!at){I.geometry.computeBoundingBox();let{min:_,max:W}=I.geometry.boundingBox,Q=.96/(W.x-_.x);q.userData.setArrowRelease=G=>{let R=G?ht:0;j.scale.setScalar(Mt+Q*R),I.position.x=-W.x*R,L.position.x=.33*(1-R)}}if(i((_,W,Q)=>{for(let G=0;G<$;G++){let R=xt(G,_);if(nt(G,R,W,Q,T[G].position),nt(G,R+.001,W,Q,ct),ct.sub(T[G].position),T[G].quaternion.setFromUnitVectors(ot,ct.normalize()),T[G].scale.setScalar(V*(.001+m(R*7)*(1-m((R-.83)*5.99)))),I&&H&&!at&&(ht=1-m(R*7),Mt=j.scale.x,I.position.x=0,L.position.x=.33),D&&(D.point.copy(T[G].position),D.back.copy(ct).normalize().negate(),D.strength=T[G].scale.x*(C?.85:1.55)),$>1){T[G].updateMatrix();for(let K of B)K.mesh.setMatrixAt(G,rt.multiplyMatrices(T[G].matrix,K.local))}}for(let G of B)G.mesh.instanceMatrix.needsUpdate=!0;g(L,.84+.11*lt(_*11))}),k({path:Wa,count:$*(y?S?4:7:3),spray:S?550:330,age:P?.43:.76,speed:P?2.36:.83,knots:52,specs:{period:A,gravity:+P,lean:X,tipSize:V,bodyWidth:C?.21:F?.39:.89,circle:+!!w.ringMeteor,contact:et,recycle:+at,rebound:+U,distanceAtHit:mt,tailLife:C?.58:.54,shaft:+C},data:_=>{let W=_%$,Q=Math.floor(_/$),G=P?6.1+l(W+4)*.68:1.12+.55*l(W+7),R=P?S?l(W)*3.9-1.95:0:$>1?(l(W+8)-.5)*2.21:0,K=w.ringMeteor?1.75*$t(W*r/$):R,Y=w.ringMeteor?1.75*lt(W*r/$):S?3.4*l(W+93)-1.7:0;return[W*(w.ringMeteor?.021:.61803),G,K,Y,Q,l(_+3),l(_+6),0]}}),(h||o==="natural")&&P&&$===1){let _=v(),W=p(_,0,.36,0,6.7,1.17);c(2,2.9,A,!1,_);let Q=d(Math.round(31*a),14,(G,R,K,Y,vt,ft)=>{let zt=at?n(xt(0,K)+.12):f(K/A-et),St=f(2.72*zt-.26*R),Lt=l(G+19)*r,xe=(.69+l(G+41)*1.69)*Ha(St),ye=.07+St*(1-St)*(1.37+l(G+67)*5.3);ft($t(Lt)*xe+Y*.041*St,ye,lt(Lt)*xe+vt*.041*St,.105*(1-R)*lt(It*St),1-St)},1,0,_);i((G,R,K)=>{let Y=at?n(xt(0,G)+.12):f(G/A-et);nt(0,.92,R,K,_.position),_.position.y=.02,_.visible=(at||G/A>=et)&&Y<.57,Q.visible=Y<.48,g(W,Ke(1-Y,9)*1.33);let vt=_.children[1],ft=_.children[2];for(let zt=0;zt<2;++zt){let St=f(Y*1.8-zt*.158);(zt?ft:vt).scale.setScalar(.03+Ha(St)),g(zt?ft:vt,lt(It*St))}})}else P&&!S&&c(1,2.65,A)}function Xa(e){let{density:t,tau:o,hash:a,root:s,attach:r,push:n,child:l,draw:f,filaments:m,opacity:z,glint:x,pool:b,recipe:h}=e;if(h.slashTrail){to(e);return}if(h.projectileTrail){Ce(e);return}if(h.weaponTrail){let u=l();Ya(e,u);let k=r();m({parent:u,path:`
          vec4 evaluatePath(float t,float v,out float light) {
            float q=fract(t*.47+strand.y);
            float a=strand.x+v*5.87+q*6.28;
            float radius=.17+.12*bell(v)+.051*sin(7.*v-t+strand.x);
            vec3 p=vec3(-1.56+1.87*v,radius*cos(a),radius*sin(a));
            light=bell(q)*(.43+.41*strand.w);
            return vec4(p,bell(v)*.09);
          }`,count:8,data:p=>[p*o/8,a(p+1),a(p+3),a(p+66)],spray:190,age:.78,speed:.42,knots:40});let g=x(u,.37,0,0,1.43,.57);n(p=>{u.position.set(.9,3.8+.14*lt(p*1.6),.21),u.rotation.z=.93,u.rotation.x=.38*lt(1.7*p),u.scale.setScalar(1.56),k.point.set(-1.17,0,0).applyQuaternion(u.quaternion).add(u.position),k.back.set(1,0,0).applyQuaternion(u.quaternion),k.strength=.72,z(g,.39+.28*lt(3.21*p))}),b(4.01);return}if(h.telegraphTrail){Pa({draw:f,filaments:m,root:s,push:n,recipe:h});return}let y=!!h.archedTrail,i=!!h.groundedTrail,v=Math.max(2,Math.round(5*t));m({path:_a,count:v,knots:78,spray:218,age:.85,speed:.58,data:u=>[u*o/v,a(u+177),u,a(u+12)],specs:{period:h.duration||2,looping:+!!h.loop,grounded:+i,arched:+y,reversePath:+!!h.reverseTrail}})}var{sin:gt,cos:Ft,pow:Za,PI:pe,abs:Sl,max:Ja,sqrt:Tl}=Math,Al=[0,.084,.162,.52,.694,.754,.802,.953,1],Fl=[.82,.97,1,.952,.9,.855,.711,.207,.007],de=Array.from({length:11},(e,t)=>{let o=t/10;return{along:o,size:Za(Ja(0,gt(pe*o)),.87)*(.27+.029*(t%2)),lift:.44*gt(o*2.7)}});function Pl(e,t){let o=new At(3*e,3),a=new At(2*e,2),s=e>65535?Kt:Jt,r=new s(t*3,1),n=0,l=0;function f(x,b,h,y,i){o.setXYZ(n,x,b,h),a.setXY(n++,y,i)}function m(x,b,h){r.array[l++]=x,r.array[l++]=b,r.array[l++]=h}function z(){let x=new Vt;return x.setIndex(r),x.setAttribute("position",o),x.setAttribute("uv",a),x.computeVertexNormals(),x}return{put:f,triangle:m,surface:z}}function $l(e,t,o){let{cinematic:a,tau:s,hash:r,rnd:n}=e,{vines:l,wall:f,roots:m,blossom:z,prison:x,spire:b,count:h}=t,y=new wt,i=o*2.39996,u=(f?.33:1.55)*Tl(o/h),k=o===0&&!f?4.18:(f?2.45:.95)+n()*(f?.85:2.33),g=(l?.14:f?.36:o?.43:.78)*(.76+.46*n())*(a?l?.76:f?1.18:.82:1),p=a?r(o*147+31)-.5:0,c=f?4.2*(o/(h-1)-.5):Ft(i)*u,d=gt(i)*u;return{path:(w,q,F)=>{if(z){let V=o/h,T=V**.75,j=Za(Ja(1e-5,gt(pe*w)),.74),B=(.43+.4*T)*j,I=i+.29*w,L=B*Ft(q),D=gt(q)*B*.29+.19*j*Sl(Ft(q)),H=(.12+2.63*T)*w**1.41+D,U=.16+(4.5-2.67*T)*w+.61*gt(pe*w)*(1-1.8*T)+.17*D;return y.set(H*Ft(I)-L*gt(I),U,H*gt(I)+L*Ft(I))}if(x){let V=1.89+.31*gt(pe*w)-.71*w*w*w,T=o*s/h+.11*gt(pe*w);return y.set(V*Ft(T)+F*Ft(q),k*w-.012,V*gt(T)+F*gt(q))}if(b){let V=o===0,T=V?0:.88+w*.63,j=F*(V?1.27:.66);return y.set(T*Ft(i)+j*Ft(q),w*k*(V?1.1:.51)-.012,T*gt(i)+j*gt(q))}let P=m?2.4:5.86,C=c+(l?(.43+.14*o/h)*(Ft(i+w*P)-Ft(i)):c*.41*w),S=d+(l?.5*(gt(i+w*P)-gt(i+1)):d*.5*w),$=a?l?.15*gt(w*10+i)*gt(2.95*w):p*w*.71:0,A=a?1+.117*gt(q*2+i):1;return y.set(C+$+Ft(q)*F*A,k*w-.012,S+gt(q)*F*A+$*.51)},a:i,width:g}}function Cl(e,t,o,a,s,{put:r,triangle:n}){let{tau:l,cinematic:f,hash:m}=e,{vines:z,blossom:x,energy:b,molten:h,count:y,steps:i,sides:v}=t,{a:u,width:k,path:g}=o,p=!(x||z||b||h);for(let c=0;c<=i;c++){let d=p?Al[c]:c/i,M=k*(h||b?1-.86*d**2:z?1-d*d:x?0:Fl[c]),w=s+c*v,q=f&&p&&c>0&&c<8;for(let F=0;F<v;F++){let P=l*F/v+u,C=q?.031*(m(a*235+c*21+F*3)-.5):0,S=g(d+C,P,M);if(r(S.x,S.y,S.z,a/y,d),!c)continue;let $=w+F,A=w+(F+1)%v;n($-v,$,A),n(A,A-v,$-v)}}}function Vl({hash:e},{leafCount:t},{path:o,a},s,r,{put:n,triangle:l}){for(let f=0;f<t;f++){let m=.1+.82*e(f*7+s*83),z=a+2.39996*f,x=o(m,z,0),b=Ft(z),h=gt(z),y=(.29+e(s+f*97)*.37)*(t===10?.72:1),i=e(s+92*f)*.68-.14;for(let v=0;v<de.length;v++){let{along:u,size:k,lift:g}=de[v],p=r+(f*de.length+v)*3,c=u+.033*gt(z*3+u*6),d=g+u*i,M=c*b,w=c*h,q=x.y+y*(d-k*.39);n(x.x+y*(M+k*h),q,x.z+y*(w-k*b),1.5,u),n(x.x+y*M,x.y+y*d,x.z+y*w,2,u),n(x.x+y*(M-k*h),q,x.z+y*(w+k*b),2.5,u),v>0&&(l(p-3,p,p-2),l(p-2,p,p+1),l(p-2,p+1,p-1),l(p-1,p+1,p+2))}}}function jl({rnd:e},{count:t,leafCount:o},{path:a,a:s},r,n,{put:l,triangle:f}){function m(z,x){l(z.x,z.y,z.z,r/t,x)}for(let z=0;z<o;z++){let x=.19+.78*e(),b=s+2.42*z,h=.34+e()*.29,y=n+z*4;m(a(x,b,0),.3),m(a(x+.06,b-.58,h*.57),.61),m(a(x+.1,b,h),.97),m(a(x+.036,b+.66,h*.55),.46),f(y,y+1,y+3),f(y+3,y+1,y+2)}}function Ka(e,t){let{vines:o,count:a,sides:s,blossom:r,molten:n,energy:l}=t,{detail:f,cinematic:m,recipe:z}=e,x=r?f?31:16:n||l?24:o?m?39:24:8,b=o?m?z.sparseLeaves?10:29:12:0,h=(x+1)*s,y=h+b*(m?3*de.length:4),i=2*x*s+b*(m?4*(de.length-1):2),v=Pl(a*y,a*i),u={...t,steps:x,leafCount:b},k=m?Vl:jl;for(let g=0;g<a;g++){let p=$l(e,u,g),c=y*g;Cl(e,u,p,g,c,v),o&&k(e,u,p,g,c+h,v)}return v.surface()}var{PI:Bl,sin:Qa}=Math;function Ve(e){let{shape:t,density:o,mod:a,ease:s,root:r,cinematic:n,detail:l,push:f,u:m,draw:z,opacity:x,plane:b,glint:h,pool:y,suspension:i,recipe:v}=e,{vines:u=!1,wall:k=!1}=t,g=!!v.rootVines,p=!!v.blossomGrowth&&!a,c=!!v.prisonGrowth&&!a,d=!!v.spireGrowth&&!a,M=p?Math.max(14,Math.round(13+11*o)):Math.max(5,Math.round((u?7:k?17:14)*(.43+.61*o))),w=p?l?16:10:l?u?12:14:8,q=n&&k&&!!v.moltenWall,F=n&&k&&!!v.energyWall,P=n&&!!v.hardenedGrowth,C=Ka(e,{vines:u,wall:k,roots:g,blossom:p,prison:c,spire:d,count:M,sides:w,molten:q,energy:F}),S=z(C,`
      vec3 face=normalize(cross(dFdx(ve),dFdy(ve)));
      vec3 smoothN=normalize(vn);
      face=normalize(mix(face,sign(dot(face,smoothN))*smoothN,${p?".84":u?".56":".42"}));
      float facet=dot(face,normalize(vec3(-.44,.63,.61)));
      float ray=pow(max(0.,facet),12.);
      float stripe=sin(vp.y*4.-tm*2.6+uv0.x)*.5+.5;
      float seam=pow(stripe,11.)*.18;
      float luma=.13+uv0.y*.5+facet*.23+seam+.065*sin(uv0.x*27.);
      col=hue(luma)+c2*ray*.43;
      col+=c2*.17*pow(1.-abs(dot(face,normalize(ve))),6.);
${n?`
      vec2 stone=vec2(vp.x+.66*vp.z,vp.y-.34*vp.z);
      float noiseStone=vapor(stone*5.);
      float sediment=vapor(vec2(vp.x+vp.z*.64,vp.y*.19)*27.);
      float grain=noise2d(stone*159.);
      float edge=pow(1.-sat(abs(dot(face,normalize(ve)))),3.);
      if(vine>.5){
        float bark=vein(stone*vec2(19.,2.8)+noiseStone,15.);
        if(uv0.x>1.){
          vec2 uv=vec2((uv0.x-2.)*2.,uv0.y);
          float center=ink(uv.x,.044);
          float veinlets=ink(fract(uv.y*9.-abs(uv.x)*.62+noiseStone*.08)-.5,.041);
          float top=sat(.36*facet+.34*noiseStone+.41*uv.y);
          vec3 diffuse=mix(c0*.33,c1,top);
          col=diffuse*(.14+.62*sat(facet)+.14*grain);
          col+=c2*(.04*veinlets+.16*center+.15*edge)*top;
        }else{
          col=mix(vec3(.021,.013,.008),c0,.14+.43*sediment)*(.62+.37*facet);
          col+=plasma(.59)*bark*.28*seam;
        }
      }else if(molten>.5||energy>.5){
        float coil=vapor(stone*vec2(3.1,1.9)-vec2(.21,tm*2.4));
        float jets=vapor(stone*vec2(8.,3.2)+2.3*coil-vec2(.31,tm*4.6));
        float hot=sat(.74-uv0.y*.72+.29*coil+.71*(jets-.55));
        col=plasma(hot+.1*jets);
        a=smoothstep(.11,.68,hot)*(.57+.41*jets)*(1.-smoothstep(.72,1.,uv0.y));
      }else if(hardened>.5){
        float fissure=vein(stone*2.+.47*noiseStone,43.);
        vec3 base=mix(c0*.53,c1*.39,sediment);
        col=base*sat(.28+.4*facet+.36*noiseStone)*(.4+.56*grain);
        col+=plasma(.56)*fissure*.28*stripe+c2*pow(max(facet,0.),22.)*.28;
      }else{
        // Grazing light and internal faults use different normal frames.
        vec3 reflection=reflect(-normalize(ve),face);
        vec3 planeLight=normalize(vec3(-.2,.89,.26));
        float highlight=pow(sat(dot(normalize(planeLight+normalize(ve)),face)),42.);
        float caustic=vein(stone*2.58+.21*reflection.xy+.26*noiseStone,51.);
        float crack=vein((stone+.21*reflection.xy)*vec2(9.,6.)+.51*noiseStone,68.);
        float bubble=pow(grain,21.)*smoothstep(.45,.86,sediment);
        float sub=pow(sat(.12+.46*uv0.y+.4*sediment+.19*noiseStone),2.);
        vec3 refraction=mix(c0*.32,c1,sat(.16+.51*sub+.23*reflection.y));
        vec3 reflectance=mix(vec3(.027,.038,.045),c2,smoothstep(.0,.42,reflection.y));
        col=mix(refraction*(.39+sub),reflectance,.16+.49*edge);
        col+=c2*(bubble*.28+pow(edge,3.)*1.41+caustic*.44+crack*.27+highlight*1.43);
        col+=c1*seam*(sediment+noiseStone)*.61;
        // An internal layer behind the surface normal. View-dependent
        // parallax prevents the faults looking painted onto the facet.
        vec2 shift=reflection.xy*.32*(1.-edge);
        float strata=mist(stone*1.77+shift*2.7+.13*noiseStone);
        float sheet=exp(-abs(strata-.54)*38.);
        float layer=mist(stone*4.32-shift+vec2(.13*strata,tm*.067));
        float taper=smoothstep(.03,.61,uv0.y);
        float sparkle=smoothstep(.68,.91,layer);
        col*=.52+.42*strata+.23*taper;
        col+=c1*(.32*sheet+.67*sparkle+.16*seam)*taper;
        col+=c2*.43*pow(sat(uv0.y),6.);
        ${p?`
          float sheen=pow(.5+.5*cos(uv0.y*11.-tm*2.7+uv0.x*5.),7.);
          float basal=.54*(1.-smoothstep(.07,.53,uv0.y));
          vec3 gel=mix(c0*.33,c1,.21+.56*uv0.y);
          col=mix(col,gel*(.38+.63*layer),.39);
          col+=c2*(basal+.22*sheen*strata+.73*pow(edge,3.3));
        `:""}
      }
`:""}
    `,{parent:r,order:2,vertex:`
      float cycle=fract(tm*.18+.24);
      float open=smoothstep(.04,.31,cycle-uv.x*.102)*(1.-smoothstep(.76,1.,cycle));
      ${n?`
        open=smoothstep(.015,.23,cycle-min(1.,uv.x)*.061)*(1.-smoothstep(.84,1.,cycle));
        if(uv.x>1.)vp.xz+=.031*(uv.y*uv.y)*sin(uv.y*4.+tm*4.+position.yx);
      `:""}
      ${n?`
        if(molten>.5||energy>.5){
          float amp=position.y*.29;
          float lift=sin(uv.x*73.9-tm*2.7);
          vp.y*=.87+.22*lift;
          vp.x+=.12*amp*sin(uv.y*8.+uv.x*84.-tm*6.)+.18*amp*sin(uv.y*5.-tm*3.);
          vp.z+=.13*amp*cos(uv.y*12.+uv.x*21.-tm*5.);
          vp.xz+=wind*amp*amp*.18;
          open=.91+.19*sin(tm*3.1+uv.x*14.);
        }
      `:""}
      ${p?`
        float unfurl=smoothstep(.03,.47,tm*bloomRate+.15*uv.x);
        vp.xz*=.23+.77*unfurl;
        vp.y+=.49*(1.-unfurl)*uv.y;
        open=smoothstep(-.02,.16,tm*bloomRate-.09*uv.x);
        open*=1.-smoothstep(.75,1.,tm*bloomRate);
      `:""}
      vp.y*=open;
      vp.xz+=wind*vp.y*vp.y*(.0017+vine*.006);
      vp.xz+=turb*vine*.17*sin(vp.y*1.41+position.xz+tm)*vp.y;
      vis=smoothstep(.02,.19,open);
      mv=modelViewMatrix*vec4(vp,1.);
    `,attrs:"uniform float vine,molten,energy;"+(p?"uniform float bloomRate;":""),extra:{vine:m(u?1:0),molten:m(q?1:0),energy:m(F?1:0),hardened:m(P?1:0)}});if(p){let $=Math.fround(+(v.duration||5).toFixed(5));te(S.material,{bloomRate:m(Math.fround(1/$))})}if(S.material.depthWrite=!(F||q),p||c||d){let A=b(p?5.9:c?6.1:4.7,`
        float phi=atan(p.y,p.x+.0001);
        float radial=pow(abs(cos(phi*8.+r*.59)),24.);
        float veins=mist(p*6.+variation+tm*.13);
        float tendril=exp(-abs(r-.67-.12*veins)*29.)*veins;
        float light=(.5*radial+.76*tendril)*smoothstep(.24,.53,r);
        col=mix(c1,c2,sat(.16+.51*veins+.42*light));
        a=(.51*light+.18*veins)*(1.-smoothstep(.67,.97,r));
      `,r,1);if(A.rotation.x=-Bl*.5,A.position.y=.054,A.material.blending=tt,p){let V=h(r,0,2.88,.18,3.35,.53);f(T=>x(V,.48*s(T*.93)*(.54+.46*Qa(T*3.21))))}}if(n){i(r,0,u?195:325);let $=h(r,0,.49,0,4.2,.34);f(A=>x($,.32+.15*Qa(A*4.6)))}y(4.47)}var{sin:je,cos:Il,pow:Ol,PI:eo}=Math;function Ll(e){let{colors:t,density:o,root:a,push:s,pool:r}=e,n=28+Math.round(10*o),l=new ko(.098,.027,6,13),f=new wo({color:t[1]}),m=new ne(l,f,n),z=new le;m.frustumCulled=!1,a.add(m);let x=new Z(t[2]),b=new Z(t[1]);m.setColorAt(0,x),f.color.set(16777215);function h(u,k,g,p,c){let d=u*9.17+k*1.18;return c.set(1.51*Il(d)+g*.061*u,.58+3.1*u+.27*je(d+1.23),1.51*je(d)+p*.086*u)}let y=new wt,i=new wt,v=new Z;s((u,k,g)=>{for(let p=0;p<n;++p){let c=p/n;h(c,u,k,g,z.position),h(c+1/n,u,k,g,y),i.copy(y).sub(z.position),z.lookAt(y),z.rotateY(eo/2),p%2&&z.rotateX(eo/2),z.scale.set(i.length()*6.85,1.21,1.07),z.updateMatrix(),m.setMatrixAt(p,z.matrix),m.setColorAt(p,v.copy(b).lerp(x,Ol(.5+.5*je(p*.64-u*3.1),4)))}m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=!0}),r()}function Be(e){let{shape:t,mod:o,root:a,cinematic:s,u:r,draw:n,suspension:l,recipe:f}=e,{flag:m=!1,rainbow:z=!1,sheets:x=1}=t,b=z&&f.doubleRainbow?2:x;if(m){let h=new dt(new qe(.051,.086,4.76,9),new ce({color:6832158}));h.position.set(-1.59,2.38,0),a.add(h);let y=new dt(new Wt(.15),new ce({color:16767352}));y.position.set(-1.59,4.77,0),a.add(y)}for(let h=0;h<b;h++){let y=n(new E(1,1,86,18),`
        float x=uv0.x, y=uv0.y;
        if(fabricMode<.5){
          float v=.21+.13*cos(p.x*11.+tm*4.)+.24*y;
          float edge=step(.94,abs(p.y))+step(.964,abs(p.x));
          vec2 b=p*vec2(1.33,1.);
          float emblem=ink(abs(b.x)+abs(b.y)-.54,.034)+ink(length(b)-.29,.025);
          col=hue(v+.62*sat(edge+emblem));
          a=1.;
          if(torn>.1) a*=step(x,.94+.15*noise2d(vec2(y*31.,variation)));
${s?`
          float grime=vapor(p*4.+variation);
          float grain=noise2d(uv0*187.);
          float warp=vapor(vec2(x*19.,y*3.1)+variation);
          float relief=.61+.34*sin(p.x*11.+tm*4.+warp);
          float braid=ink(abs(p.y)-.876,.009)*step(.46,fract(x*120.));
          float edgeFade=1.-smoothstep(.74,.97,x);
          col=mix(c0*.17,c1*.77,sat(.3+grime-.41*warp))*relief*(.56+.38*grain);
          col+=c2*(.57*emblem+.13*sat(edge)+.49*braid)*(.32+.68*warp);
          a*=step(.28,warp+edgeFade);
`:""}
        }else if(fabricMode<1.5){
          vec3 rainbow=.5+.5*cos((y*.81+vec3(.21,-.12,-.45))*tau);
          col=mix(pow(rainbow,vec3(2.2)),c1,.19)+.05;
          a=(1.-pow(abs(p.y),7.))*.81*smoothstep(.0,.13,x)*smoothstep(.0,.13,1.-x);
${s?`
          float grain=vapor(vec2(x*15.,y*3.)+vec2(tm*.15,0.));
          a*=pow(1.-abs(p.y),1.23)*(.22+.53*grain);
          col=mix(col,vec3(.78),.18);
`:""}
        }else{
          float wave=mist(vec2(x*17.+tm,y*1.3));
          float veil=pow(1.-y,1.8);
          float lines=pow(noise2d(vec2(x*155.,tm*1.6)),4.);
          col=hue(.12+.37*veil+.6*wave+.15*cos(x*8.));
          a=(.58+.29*wave+.52*lines)*veil*smoothstep(.0,.05,y)*(1.-pow(abs(p.x),5.));
${s?`
          float glow=vapor(vec2(x*48.+.48*y+tm*.085,y*2.1+tm*.21));
          float particle=noise2d(vec2(x*244.+wave,tm*.37));
          float curtain=pow(glow*particle,1.61);
          float body=exp(-abs(y-.16+.18*glow)*7.);
          col=plasma(.21+.31*wave+.36*curtain+.15*veil+.22*body);
          a*=(.15+.81*curtain+.53*body);
`:""}
        }
      `,{parent:a,order:2+h,vertex:`
        float f=uv.x;
        if(fabricMode<.5){
          float s=sin(11.*f-tm*(2.+.55*length(wind))+uv.y*.7);
          vp.x=-1.59+f*3.47;
          vp.y=2.53+2.01*uv.y+(.16*s-.08)*f;
          vp.z=(wind.y*.09+.39*s)*f;
${s?`
          vp.y+=.087*sin(uv.y*9.+f*4.-tm*5.)*f-.37*f*f/(1.+.43*length(wind));
          vp.z+=.076*cos(uv.y*6.+f*24.-tm*6.)*f+.131*sin(uv.y*7.+f*16.-tm*3.1)*f;
`:""}
        }else if(fabricMode<1.5){
          float theta=(1.-f)*3.14159265;
          float rad=2.35+uv.y*.91+offset*.98;
          vp=vec3(rad*cos(theta),rad*sin(theta)+.16,.22*offset+.11*cos(tm*.7+f*5.));
        }else{
          float theta=f*8.+offset*1.31+tm*.52;
          vp.x=position.x*7.15+wind.x*.16*uv.y;
          vp.y=.53+offset*.51+.58*sin(theta)+3.6*uv.y;
          vp.z=1.28*cos(theta)+.35*sin(2.4*theta)-offset*.48+wind.y*.14*uv.y;
        }
        mv=modelViewMatrix*vec4(vp,1.);
      `,attrs:"uniform float fabricMode,offset,torn;",extra:{fabricMode:r(m?0:z?1:2),offset:r(h),torn:r(f.tornFlag?1:0)}});y.frustumCulled=!1}o||l(a,0,m?70:110)}function ts(e){let{mod:t,hash:o,root:a,cinematic:s,detail:r,push:n,child:l,u:f,draw:m,filaments:z,plane:x,suspension:b,pillar:h,recipe:y}=e;if(y.chainLinks){Ll(e);return}if(y.causticWeb){let u=x(7.86,`
        // The circular mask is exactly zero outside r=1. Keep neighbouring
        // derivative lanes live for the final antialiased edge.
        if(r>1.+2.*fwidth(r))discard;
        vec2 st=p*5.31+wind*.017;
        float z=mist(st*.71+tm*.24);
        st+=.21*turb*vec2(sin(st.y*2.7+tm*1.1),cos(st.x*1.8-tm*.87));
        st+=.23*vec2(z,mist(st.yx*.97+tm*.16));
        vec2 lattice=floor(st),cell=fract(st);
        float nearCell=8.,nextCell=8.;
        for(int x=-1;x<=1;x++){
          for(int y=-1;y<=1;y++){
            vec2 k=vec2(float(x),float(y));
            float a0=hsh(k+lattice);
            float a1=hsh(k+lattice+vec2(27.5,2.7));
            vec2 warp=.5+.38*sin(tau*vec2(a0,a1)+vec2(.71,-.58)*tm);
            float d=length(k-cell+warp);
            nextCell=min(nextCell,max(nearCell,d));
            nearCell=min(nearCell,d);
          }
        }
        float d=nextCell-nearCell;
        float soft=clamp(.42*fwidth(d),.017,.19);
        float caustic=1.-smoothstep(.0,.058+soft,d);
        vec2 axis=rot(tm*.046)*st;
        float secondary=mist(axis*1.46+tm*.13);
        float light=exp(-d*7.)*(.44+.63*secondary)+.56*caustic;
        float ripple=ink(secondary-.49,.017);
        float shine=light*(.67+.12*z+.43*ripple)+.29*ripple;
        a=(.14+.26*z+.61*shine)*(1.-smoothstep(.51,1.,r));
        col=mix(c0*.26,c1,sat(.27+.77*shine));
        col=mix(col,c2,sat(.69*shine))* (.41+1.23*shine);
      `,a,2);u.rotation.x=-eo/2,u.position.y=.059;let k=h(a,2.46,4.14,.11);k.material.blending=tt;return}if(y.starMapWeb){let u=l(),k=[[-2.63,1.27,.1],[-1.88,.18,.61],[-1.22,.58,.97],[-.51,.13,.69],[.26,.72,.23],[1.14,1.71,-.37],[1.72,.89,-.62],[2.65,.43,-.29],[.94,-.44,-.16],[1.59,-1.47,.36],[.21,-.93,.36],[-1.01,-1.68,.67],[-1.48,-.64,.18]],g=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[4,6],[6,7],[6,8],[8,9],[8,10],[3,10],[10,11],[11,12],[12,1]];z({parent:u,count:g.length,path:`
          vec4 evaluatePath(float t,float v,out float light){
            vec3 loc=mix(strand.xyz,loomId.xyz,v);
            float hot=exp(-abs(fract(t*.27+strand.w)-v)*14.);
            light=.31+.64*hot;
            return vec4(loc,.024+.021*hot);
          }`,data:M=>[...k[g[M][0]],o(M),...k[g[M][1]],0],knots:11,spray:r?177:0,speed:.47,age:1.13});let p=x(7.72,`
        float az=atan(p.y,p.x+.0001);
        float arms=sin(az*3.+r*13.-tm*.39);
        vec2 q=rot(r*1.41-.19*tm)*p;
        float s=mist(q*4.86+variation+.12*tm);
        float grain=mist(q*18.6+s*2.1);
        float veil=pow(sat(.47*s+.41*grain+.31*arms),3.);
        float arc=ink(r-.713,.0021)+ink(r-.749,.0017);
        float gauge=ink(fract(az*21.)-.5,.067)*smoothstep(.69,.71,r)*(1.-smoothstep(.73,.74,r));
        float radial=pow(sat(.5+.5*arms),2.);
        float ring=arc*radial+.46*gauge;
        col=mix(c0*.34,c1,.21+.68*grain)+c2*ring*.36;
        a=(.72*veil+.74*ring+.13*grain)*(1.-smoothstep(.54,.91,r));
      `,u,2);p.position.z=-1.38,p.material.blending=tt;let c=kt(new E(1,1));c.instanceCount=k.length,c.setAttribute("starLocation",new pt(new Float32Array(k.flat()),3));let d=m(c,`
        float hot=exp(-156.*r*r);
        float halo=exp(-8.*r);
        float u=exp(-84.*abs(p.x)-4.5*abs(p.y));
        float v=exp(-116.*abs(p.y)-3.6*abs(p.x));
        float light=hot+halo+.57*u+.74*v;
        col=mix(c1,c2,sat(.13+1.21*light))*(.62+1.83*light);
        a=light*(1.-smoothstep(.66,.93,r));
      `,{parent:u,order:5,vertex:`
        float pulse=.5+.5*sin(tm*2.3+starLocation.x*3.93);
        mv=modelViewMatrix*vec4(starLocation,1.);
        mv.xy+=position.xy*(.91+.91*pulse)*length(modelViewMatrix[0].xyz);
      `,attrs:"attribute vec3 starLocation;"});d.material.blending=tt,d.frustumCulled=!1,u.position.y=2.48,n(M=>{u.rotation.y=.35*je(.54*M)});return}let i=!!y.netTrap,v=m(new E(4.6,4.6,45,45),`
      float phi=atan(p.y,p.x+.00001)*1.909859;
      float d=(fract(phi+.5)-.5);
      float lines=ink(d*max(.1,r),.008);
      float silk=ink(fract(r*9.-d*d+.5)-.5,.037);
      if(net>.1){
        vec2 mesh=fract(p*5.)-.5;
        silk=ink(mesh.x,.04);
        lines=ink(mesh.y,.04);
      }
      float glitter=pow(.5+.5*sin(p.x*4.+p.y*6.-tm*2.),9.);
      a=sat(lines+silk)*(.62+.37*glitter)*(1.-smoothstep(.93,1.,r));
      col=hue(.65+.35*glitter);
${s?`
      float highlights=pow(vapor(p*11.-tm*.09),9.);
      float beads=length(vec2(d*.35,fract(r*9.+.5)-.5));
      float pearl=exp(-beads*26.)*smoothstep(.24,.74,glitter);
      float dew=exp(-beads*72.)*smoothstep(.52,.89,glitter);
      float cut=smoothstep(.03,.13,r)*(1.-smoothstep(.83,.97,r));
      a*=.47+.41*mist(p*3.4+.12*tm)+.56*highlights;
      a+=cut*(.72*pearl+.51*dew);
      col=plasma(.32+.41*glitter+highlights+.43*pearl+dew);
`:""}
    `,{parent:a,order:2,vertex:`
      vp.z+=.24*sin(tm*2.+position.x*2.)*cos(position.y*2.+tm)+.021*wind.y;
      vp.x+=.056*wind.x*uv.y;
      mv=modelViewMatrix*vec4(vp,1.);
    `,attrs:"",extra:{net:f(i?1:0)}});v.position.y=2.34,v.rotation.x=-.19,v.rotation.z=i?.72:.09,t||b(a,0,85)}var es=e=>e.recipe.heartOrb?fe(e,"heart"):Oa(e),oo=e=>!e.mod&&e.recipe.wingStyle?Ze(e):Ga(e),Gl=e=>e.recipe.wingStyle==="boots"?Ze(e):Xa(e),Ie={style:3,count:360},os={style:2,count:360},Oe=(e,t,o,a)=>({recipe:s},r)=>{s.strikeAt!=null&&r(s.strikeAt,e,t,o,a)};function Dl({recipe:e},t){e.noSlashPressure||(t(.096,.05,2.21,2.11,2.78,.26),e.crossSlash&&t(.26,0,2.17,2.11,2.5,.24),e.flurrySlash&&(t(.424,0,2.45,2.11,3.17,.23),t(.752,0,2.24,2.11,3.81,.26)))}function Wl({recipe:e,hash:t},o){e.earlyContact&&o(.42,2.7,1.31+Math.sin(Math.PI*.89)*(1.12+.55*t(7)),-.26,3.43),e.reboundPath&&(o(2/3-.47,1.15,.41,-.35,2.54,.29),o(1+1/3-.47,-1.15,.41,.35,2.18,.24))}function _l({recipe:e,cinematic:t,hash:o,fract:a},s){if(e.ringMeteor)s(.326,0,.37,0,5.72,.49);else if(e.tripleMeteor)for(let r=0;r<3;r++)s(a(.41-r*.61803),e.heavyTripleMeteor?o(r)*3.9-1.95:0,.51,0,2.85,.29);else t||s(.41,0,.42,0,4.51)}function as({recipe:e,shape:t},o){(t.quake||!e.quietCrack)&&o(.803,0,e.verticalCrack?2.36:.16,0,t.quake?4.35:2.86)}var Rl=new Map(Object.entries({orb:{build:es,contact:Oe(0,2.35,.31,4.76)},eclipse:{build:es,eclipse:!0},shield:{build:La},portal:{build:Ia,contact:Oe(0,2.26,0,4.21)},runes:{build:oo,runes:!0},aura:{build:oo,cinders:Ie,wingOnly:!0},heal:{build:oo,heal:!0},beam:{build:Xe,contact:Oe(0,.25,0,4.53)},laser:{build:Xe,laser:!0,contact:Oe(2.8,2.5,0,3.39)},nova:{build:Je,shock:!0,cinders:os},implosion:{build:Je,shock:!0,inward:!0,cinders:Ie},bolt:{build:Ea,fixedKnots:!0},slash:{build:to,contact:Dl,slashPressure:!0,cinders:Ie},projectile:{build:Ce,flightAnchor:!0,contact:Wl,cinders:Ie},meteor:{build:Ce,fall:!0,contact:_l,cinders:os},trail:{build:Gl,cinders:{style:3,count:165}},vines:{build:Ve,vines:!0},crystals:{build:Ve},wall:{build:Ve,wall:!0},quake:{build:Qe,quake:!0,fixedKnots:!0,contact:as,groundCrack:!0},crack:{build:Qe,fixedKnots:!0,contact:as,groundCrack:!0},rainbow:{build:Be,rainbow:!0},aurora:{build:Be,sheets:3},flag:{build:Be,flag:!0},web:{build:ts}})),ss=e=>Rl.get(e);function ls(e,t){let{kind:o,colors:a,style:s="stylized",seed:r=1,density:n=1,turbulence:l=1,mod:f=!1}=t,m=ss(o),{min:z,max:x,PI:b}=Math,h=2*b,y=ot=>ot-Math.floor(ot),i=ot=>po(r,ot),v=0,u=()=>i(++v),k=ot=>x(0,z(1,ot)),g=ot=>(ot=k(ot),ot*ot*(3-2*ot)),p=(ot,ht=1,Mt=0)=>y(ot/ht+Mt),c=new re;e.add(c);let d=null,M=()=>d={point:new wt,back:new wt(0,1,0),strength:1},w=s==="cinematic",q=t.lod||0,F=q<2&&t.quality!=="eco",P=[],C=s==="toon"?1:s==="natural"||w?0:.44,S=ot=>P.push(ot),$=(ot=c)=>{let ht=new re;return ot.add(ht),ht},A=ot=>({value:ot}),V={c0:A(new Z(a[0])),c1:A(new Z(a[1])),c2:A(new Z(a[2])),tm:A(0),mode:A(C),turb:A(l),wind:A(new ut),variation:A(u()*8+1)},T=qa({root:c,cinematic:w,detail:F,u:A,base:V}),j=Aa({draw:T,recipe:t,hash:i,detail:F,root:c}),B=(ot,ht)=>ot.material.uniforms.alpha.value=ht,I=(ot,ht,Mt,J)=>T(new E(ot,ot),ht,{parent:Mt,order:J}),{glint:L,pool:D,waves:H,seal:U}=Ma({recipe:t,seed:r,ease:g,wrap:p,root:c,cinematic:w,push:S,u:A,draw:T,opacity:B,plane:I}),{ribbons:X,suspension:rt}=ka({recipe:t,style:s,density:n,mod:f,shape:m,hash:i,root:c,cinematic:w,lod:q,detail:F,push:S,u:A,draw:T}),{core:nt,swirl:ct,pillar:at,pressure:et}=za({recipe:t,seed:r,shape:m,tau:h,hash:i,clamp:k,root:c,cinematic:w,lod:q,detail:F,push:S,u:A,draw:T,opacity:B,ribbons:X}),mt={shape:m,colors:a,style:s,seed:r,density:n,turbulence:l,mod:f,tau:h,fract:y,hash:i,rnd:u,clamp:k,ease:g,wrap:p,root:c,attach:M,cinematic:w,detail:F,push:S,child:$,u:A,draw:T,filaments:j,opacity:B,plane:I,glint:L,pool:D,waves:H,seal:U,ribbons:X,suspension:rt,core:nt,swirl:ct,pillar:at,recipe:t,group:e};m?.build(mt),!f&&!t.loop&&t.shieldMode!=="still"&&m?.contact?.(mt,et);let xt=(ot,ht=0,Mt=0)=>{V.tm.value=ot,V.wind.value.set(ht,Mt);for(let J=0;J<P.length;J++)P[J](ot,ht,Mt)};return d&&(xt.bindLayer=(ot,ht)=>{let Mt={flame:.57,smoke:.56,sparks:.61,motes:.64,stars:.57,bolt:.41}[ot];if(!Mt)return;let J=new wt(0,1,0);S(()=>{ht.position.copy(d.point),ht.quaternion.setFromUnitVectors(J,d.back),ht.scale.setScalar(Math.max(.001,Mt*d.strength))})}),xt}var Ul=`
uniform float clock, chaos;
uniform vec2 drift;
const float TAU=6.28318530718;
vec2 axis(float h) {
  return drift*h*h*.11 + (vec2(sin(h*6.-clock*1.65),cos(h*7.-clock*1.45))*h*.32
            +vec2(sin(h*12.+clock),cos(h*10.+clock))*.093)*chaos;
}
float widthAt(float h) {
  #ifdef WHIRLPOOL
  return .24+2.2*h+.51*h*h+.058*chaos*sin(19.*h+clock*2.7);
  #endif
  return .295+.82*h+.51*h*h+.69*exp(-h*17.)+chaos*(.075*sin(h*16.-clock*3.)+.036*cos(h*21.+clock*2.7));
}
vec3 xyz(float a,float h,float r) {
  vec2 p=axis(h)+vec2(cos(a),sin(a))*r;
  #ifdef WHIRLPOOL
  float lip=smoothstep(.72,1.1,h);
  float y=2.28*(1.-exp(-3.3*h))-.62*lip;
  y+=chaos*h*(.18*sin(4.*a+clock*3.-8.*h)+.059*cos(11.*a+2.*clock));
  return vec3(p.x,max(.03,y),p.y);
  #else
  return vec3(p.x,h*5.18,p.y);
  #endif
}
`,Hl=`${To}
${Fo}
${Co}
`,Nl=`
uniform vec3 deep,mid,hot;
uniform float style;
vec3 ramp(float x){
 x=clamp(x,0.,1.);
 if(style>1.5) x=floor(x*4.99)*.25;
 else if(style>.5) x=mix(x,floor(x*7.99)/7.,.45);
 vec3 c=mix(deep*.73,mid,smoothstep(.15,.55,x));
 return mix(c,hot*1.2,smoothstep(.49,1.,x));
}`;function rs(e,t){let o=Tt(t.seed),a=!!t.basinVortex,s=!!t.waterVortex,r=[1,.82,.59,.39][t.lod]??1,n={};a&&(n.WHIRLPOOL=1),s&&(n.SEA_SPRAY=1),r<.6&&(n.LOW_DETAIL=1);let l=t.style==="natural"?0:t.style==="toon"?2:1,f={clock:{value:0},chaos:{value:t.turbulence},drift:{value:new ut},style:{value:l},deep:{value:new Z(t.colors[0])},mid:{value:new Z(t.colors[1])},hot:{value:new Z(t.colors[2])},level:{value:t.density}};function m(x,b,h,y,i={}){let v=bt({uniforms:f,defines:n,transparent:!0,side:yt,depthWrite:!1,forceSinglePass:!0,vertex:Ul+b,fragment:Nl+h.replace(/END/g,""),...i}),u=new dt(x,v);return u.frustumCulled=!1,u.renderOrder=y,e.add(u),u}El(m,a),Yl(m,a,r),Xl(m,t,r,o),Zl(m,t,o),Jl(m,t,s,r,o),Kl(m);let z=o()*19;return(x,b,h)=>{f.clock.value=x+z,f.drift.value.set(b,h)}}function El(e,t){for(let o=0;o<2;o++){let a=t?7.22:5.15,s=e(new E(a,a),`
      varying vec2 coord;
      void main(){coord=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,`varying vec2 coord;uniform float clock;
      void main(){float d=length(coord);
        float light=1.-smoothstep(.15,.96,d);
        vec3 col=mix(deep,mid,light);
        float a=light*(.67+.12*sin(clock*4.-d*11.))+.18*(1.-smoothstep(.0,.06,abs(d-.74)));
        float angle=atan(coord.y,coord.x);
        float lane=angle*5.+clock*3.1-d*18.+.37*sin(7.*angle-clock*2.);
        float arc=abs(sin(lane*.5));
        float strands=(1.-smoothstep(.0,.11+fwidth(arc),arc))*smoothstep(.1,.52,d)*(1.-smoothstep(.74,.97,d));
        col=mix(col,hot,strands*.76);
        a+=strands*.78;
        gl_FragColor=vec4(col,a*${o?"1.":"0.68"});END}`,1+o,{blending:o?tt:Yt});s.rotation.x=-Math.PI*.5,s.position.y=.019}}function Yl(e,t,o){for(let a=0;a<2;a++){let s=a===0;e(new E(1,1,Math.ceil(o*88),Math.ceil(o*69)),`
    varying vec3 v;
    void main(){
      float a=uv.x*TAU;
      float h=uv.y;
      float w=a+clock*2.3-h*9.;
      float rip=(.095*sin(3.*w+h*4.)+.053*sin(5.*w+clock)+.045*sin(a*7.+clock*4.-h*15.))*chaos;
      float radius=widthAt(h)*(${s?".79":"1.0"}+rip);
      h+=sin(2.*a-clock*3.-13.*h)*.019*h*chaos;
      v=vec3(cos(a),sin(a),h);
      vec3 pos=xyz(a,h,radius);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
    }`,Hl+`
    varying vec3 v; uniform float clock,chaos,level;
    void main(){
      float h=max(.0,v.z);
      float a=atan(v.y,v.x);
      float phase=a+clock*2.12-h*8.15+${s?"2.1":"0."};
      vec2 uv=vec2(phase*1.4323945,h*6.-clock*1.22);
      float noise=fbm(vec2(cos(phase)*2.6+h*4.1,sin(phase)*2.6-h*7.+clock*1.65));
      #ifdef LOW_DETAIL
      float eddy=noise;
      #else
      float eddy=fbm(vec2(cos(phase*2.)*4.-h*8.,sin(phase*2.)*3.+clock*2.1));
      #endif
      float distort=(noise-.5)*chaos;
      float turn=phase*3.+distort*4.4+.68*sin(h*15.-clock*1.9);
      float twist=.5+.5*cos(turn);
      float wave=sin(turn*2.+eddy*4.);
      float trail=.63*twist+.27*noise+.15*eddy+.10*wave;
      float density=${s?"0.83":"0.29"}+.19*level+trail*.62-h*.34;
      float edge=.65+noise*.44+.105*sin(a*5.+clock*3.-h*11.)+.056*wave-${s?".037":".0"};
      float top=edge-h;
      #ifdef WHIRLPOOL
      density+=.42;
      top+=.07;
      #endif
      float opacity=min(top*3.4,density-.55);
      float blur=style<.5?.24:(style>1.5?.006:.041);
      float alpha=smoothstep(-blur,blur,opacity);
      if(alpha<.006) discard;
      float value=${s?".29":"-.14"}+trail*.84+distort*.31+.17*(1.-h)-.36*h;
      value+=.26*exp(-h*13.)+.24*(1.-smoothstep(.0,.096,opacity));
      if(style<.5) value+=.33*(eddy-.5);
      float ridges=abs(sin(turn+eddy*2.));
      float sheen=1.-smoothstep(.0,.074+fwidth(ridges),ridges);
      vec3 color=ramp(value+sheen*.11);
      #ifdef SEA_SPRAY
      float bubbles=length(fract(vec2(phase*6.3661977+h*4.,h*13.-clock*1.7)+noise*.38)-.5);
      float froth=1.-smoothstep(.014,.104+fwidth(bubbles),abs(bubbles-.31));
      float lip=1.-smoothstep(.0,.136,top);
      color=mix(color,hot,clamp(froth*(.11+.78*lip)+.24*sheen+.58*lip,0.,1.));
      #endif
      gl_FragColor=vec4(color,alpha*${s?".995":".95"}); END
    }`,s?4:5,{side:t?yt:be})}}function Xl(e,t,o,a){let s=Math.max(0,Math.floor(10+27*t.density)||0),r=Math.max(16,Math.ceil(48*o)),n=2*(r+1),l=s*n,f=new Vt,m=new At(l*3,3),z=new At(l*4,4),x=new At(l*4,4),b=l>65535?Kt:Jt,h=new b(6*s*r,1),y=0;for(let i=0;i<s;i++){let v=i*n,u=i<6,k=i%4===0,g=a()*Math.PI*2,p=u?.012+a()*.082:a(),c=(.025+a()**2*.24)*(k?.56:1),d=a(),M=1.3+a()*3.2,w=u?.1:.095+a()*.18,q=1.7+a()*1.7,F=a(),P=u?2:k?1:0;for(let C=0;C<=r;C++){let S=v+C*2;if(m.setXYZ(S,C/r,-1,P),m.setXYZ(S+1,C/r,1,P),z.setXYZW(S,g,p,c,d),z.setXYZW(S+1,g,p,c,d),x.setXYZW(S,M,w,q,F),x.setXYZW(S+1,M,w,q,F),C<r){let $=h.array;$[y++]=S,$[y++]=S+1,$[y++]=S+2,$[y++]=S+2,$[y++]=S+1,$[y++]=S+3}}}f.setAttribute("position",m),f.setAttribute("a1",z),f.setAttribute("a2",x),f.setIndex(h),e(f,`
    attribute vec4 a1,a2;
    varying vec4 v;
    void main(){
      float s=position.x;
      bool ring=position.z>1.5;
      float age=ring?a1.y:fract(a1.y+clock*(.205+a1.w*.1));
      float fade=ring?1.:smoothstep(0.,.1,age)*(1.-smoothstep(.82,1.,age));
      float h=ring?age+.027*s:age*.80+s*a2.y;
      float a=a1.x-clock*a2.z+s*a2.x;
      float wide=a1.z*pow(max(0.,sin(3.141593*s)),.82)*fade;
      h+=.016*sin(a*3.+clock*4.)*chaos+(ring?.025:.16)*wide*position.y;
      float radius=ring?(.55+a1.w*1.48-.3*s):(widthAt(h)+.07+a1.w*a1.w*.43);
      #ifdef WHIRLPOOL
      if(position.z==1.) radius+=.17+.12*sin(a+clock*4.);
      #else
      if(position.z==1.) radius+=.57+.27*sin(a+clock*4.);
      #endif
      radius+=position.y*wide*(ring?.9:.47);
      vec3 p=xyz(a,h,radius);
      v=vec4(s,position.y,fade,a2.w);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,`
    varying vec4 v;
    void main(){
      float x=-.15+.91*v.w+.22*v.y+.26*v.x;
      float f=v.x, y=v.y+.15*sin(f*15.+v.w*37.)+.047*cos(f*29.);
      float ribbon=abs(y)-.71;
      float lace=abs(y-.78+.12*sin(11.*f))-.042;
      float stroke=min(ribbon,lace);
      float aa=max(.041,.61*fwidth(stroke));
      float alpha=smoothstep(.0,.56,v.z)*(1.-smoothstep(-aa,aa,stroke));
      float rim=1.-smoothstep(.01,.092+aa,abs(ribbon+.152));
      float cut=1.-smoothstep(.01,.109+aa,abs(y+.33));
      vec3 color=mix(ramp(x-.18*cut),hot,rim*.68);
      gl_FragColor=vec4(color,alpha); END
    }`,7)}function Zl(e,t,o){let a=Math.max(40,Math.floor(230*t.density)),s=kt(new Wt(1,0)),r=new Float32Array(a*4);for(let n=0;n<r.length;n++)r[n]=o();s.setAttribute("props",new pt(r,4)),s.instanceCount=a,e(s,`
    attribute vec4 props;
    varying float shade;
    void main(){
      float h=fract(props.x+clock*(.13+.28*props.y));
      float a=TAU*props.z-clock*(1.9+2.6*props.x)+6.*h;
      float rr=widthAt(h)+props.w*1.42+.04;
      float k=.015+.046*pow(props.y,3.);
      bool dark=props.z<.18;
      if(dark) k*=1.6;
      k*=smoothstep(.0,.09,h)*(1.-smoothstep(.83,1.,h));
      vec3 p=xyz(a,h,rr);
      vec3 vert=position*k;
      p+=vec3(cos(a)*vert.x+sin(a)*vert.z*1.6,vert.y+vert.z*.42,sin(a)*vert.x-cos(a)*vert.z*1.6);
      shade=dark?(-.1-.2*normal.y):(.32+.68*props.y+.2*sin(clock*4.+a));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,`varying float shade;
      void main(){gl_FragColor=vec4(shade<0.?deep*.1+vec3(-shade*.13):ramp(shade),1.);END}`,9)}function Jl(e,t,o,a,s){if(o||a>.58){let r=Math.max(24,Math.round((o?318:146)*t.density)),n=kt(new E(2,2));n.setAttribute("jet",new pt(we(r*4,s),4)),n.instanceCount=r,e(n,`
      attribute vec4 jet;
      varying vec2 q;
      varying float opacity;
      void main(){
        float t=fract(jet.x+clock*(.45+.37*jet.y));
        float a=jet.z*TAU-clock*1.91+t*2.51;
        float h=jet.w*.82+.07;
        #ifdef WHIRLPOOL
        h=.44+jet.w*.46;
        #endif
        float span=widthAt(h)+.46*t;
        vec3 p=xyz(a,h,span);
        vec3 origin=p;
        vec3 next=xyz(a+.025,h,span+.0046);
        float launch=.45+1.23*jet.y;
        p.y+=launch*(4.*t*(1.-t)-.43*t);
        vec3 tangent=next-origin;
        tangent.y+=launch*(3.57-8.*t)*.01;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec2 dir=normalize((modelViewMatrix*vec4(tangent,0.)).xy+vec2(.0001));
        float radius=(.012+.041*jet.x*jet.x)*length(modelViewMatrix[0].xyz);
        vec2 side=vec2(-dir.y,dir.x);
        mv.xy+=radius*(position.x*side+position.y*dir*(1.12+2.2*abs(.5-t)));
        q=position.xy;
        opacity=smoothstep(.0,.16,t)*(1.-smoothstep(.58,1.,t));
        gl_Position=projectionMatrix*mv;
      }`,`
      varying vec2 q;
      varying float opacity;
      void main(){
      #ifdef SEA_SPRAY
        float d=length(q-vec2(0.,clamp(q.y,-.32,.19)))-.54-.21*q.y;
        float light=1.-smoothstep(.03,.24,length(q-vec2(-.21,.38)));
        vec3 color=mix(mid,hot,.54+.39*q.y)+hot*light*1.74;
      #else
        float d=abs(q.x)+.31*abs(q.y)-.28;
        vec3 color=mix(mid,hot,.71)*1.44;
      #endif
        float gg=max(.02,.53*fwidth(d));
        gl_FragColor=vec4(color,opacity*(1.-smoothstep(-gg,gg,d)));END
      }`,10)}}function Kl(e){let t=kt(new E(1,1));t.setAttribute("rank",new pt(new Float32Array([0,.14,.29,.45,.6,.77,.88]),1)),t.instanceCount=7,e(t,`
    attribute float rank; varying vec2 coord; varying float h;
    void main(){
      h=rank;
      vec4 mv=modelViewMatrix*vec4(xyz(.0,h,.0),1.);
      mv.xy+=vec2(position.x*1.35,position.y)*(.9+min(1.63,widthAt(h))*3.35)*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
      coord=uv-.5;
    }`,`
    varying vec2 coord; varying float h;
    void main(){float f=max(0.,1.-length(coord)*2.);gl_FragColor=vec4(mix(mid,deep,.39),(.26-.14*h)*f*f);END}
    `,8,{blending:tt})}var{sin:qt,cos:se,PI:ao,max:is,min:ns}=Math,Le=Ct.smoothstep,me=e=>e-Math.floor(e);function cs(e,t){let{start:o,batch:a,fine:s,glow:r,shade:n}=Uo(e,t),l=t.skyfallStyle==="ice",f=t.skyfallStyle==="star",m=t.skyfallStyle==="rock",z=!!t.meteorSpread,x=z?is(4,Math.round((f?17:11)*ns(1,t.density))):1,b=Ho(e,t),h=a(Ae(l?1:s?6:2,t.seed,m?.26:.18),l?"jewel":f?"plasma":"basalt",x),y=a(Ae(0,t.seed,.28),l?"jewel":m?"dark":"basalt",x*28),i=a(new Wt(1),"light",s?920:290),v=a(Ae(0,t.seed,.21),"plasma",s?390:142),u=Math.floor(s?765/x:260/x),k=c=>me(qt(c*12.33+t.seed*37.711)*6712.815),g=t.reverseSlant?-4.21:t.siegeArc?3.7:f?4.7:l?-1.35:m?.62:2.4,p=Array.from({length:x},(c,d)=>{let M=k(d)*2*ao,w=k(d+41),q=d===0?0:f?(w-.5)*8:se(M)*(1+2.6*w),F=d===0?0:qt(M)*2.1,P=z?(f?.067:.143)+k(d+14)*.23:t.giantMeteor?.96:l?.71:.8;return{x:q,z:F,radius:P,slant:g+(z?(k(d+25)-.5)*(t.wideSlant?5.7:1.6):0),a:M,hit:d===0?.41:t.tripleMeteor&&d<3?[.41,.174,.792][d]:.18+.63*k(d*3+17)}});return(c,d,M)=>{let w=me(c/t.duration);o(c,w),h.begin(),y.begin(),i.begin(),v.begin(),b((w-.41)*t.duration,w,0,0,z?.53:1.22);for(let q=0;q<x;q++){let F=p[q],{x:P,z:C,a:S,radius:$,hit:A,slant:V}=F,T=w-A,j=1+T/(z?.36:.41);if(j<=0||T>.35)continue;let B=ns(1,j),I=1-B**(f?1.1:1.73),L=qt(B*ao),D=5.81+.62*qt(S),H=t.wavyFall?qt(B*6+S)*2:m?-.4:l?.26:1.05,U=$*Le(j,0,.136)*(1-Le(T,0,.072)),X=P-I*V+H*L+.025*d*L,rt=U*.77+D*I+(t.siegeArc?1.24*L:0),nt=C+I*(1+qt(S)*2)+.32*L*se(S)+M*.05*L,ct=Math.atan2(V,D);if(h.add(X,rt,nt,U,U*(t.glacialSpike?2.45:l?1.38:1),U,l?.22:c*2.7,S+c,l?ct:c),n.add(P,.055,C,$*6*Le(B,.39,1),$*4,1,-ao/2),r.add(X,rt,nt-.27,U*(m?1.6:4.7)),T>=0){let at=1-Le(T,0,.27);r.add(P,.21,C,$*8*at,2.1*$*at,1)}for(let at=0;at<u;at++){let et=at*2.39996+S,mt=me(73.117*qt(at*36.743+S)),xt=me(c*(m?1.24:2.3)+mt*17);if(T>0){let G=T/.35,R=$*(.37+(3.3+2.7*mt)*G),K=$*is(.01,G*(4+9*me(et)-12*G)),Y=.027*(1-G)*(.57+mt);i.add(P+R*se(et),K,C+R*qt(et),Y,Y*(1+3*mt),Y,at,et,et);continue}let ot=U*(.68+.37*qt(et*11)+.54*xt),ht=et+c*2.1+qt(11*xt+3*et)*.39*t.turbulence,Mt=xt*(f?3.4:m?1.34:l?2.82:4.32),J=X-Mt*V/D+se(ht)*ot+xt*.06*d,_=rt+Mt+U*.43*qt(ht*4),W=nt+qt(ht)*ot+xt*.06*M,Q=(1-xt)*(.013+.022*mt)*(z?.65:1);if(i.add(J,_,W,Q,Q*(2+8*mt),Q,.12*qt(et),0,ct+.098*qt(ht)),at%3===0&&!m){let G=(.083+.132*mt)*(1-xt)*U;v.add(J,_,W,G,G*(l?5.16:3.17),G,.1*se(et),0,ct+.145*qt(et+c))}if(at<26&&!f){let G=U*(.07+mt*.14);y.add(X+se(et)*U,rt+(mt-.22)*U*1.74,nt+qt(et)*U,G,G*(l?4.6:1.32),G,c,et,ct+.43*qt(et))}}}}}function Ql(e,t,o){let a=t.streamLanes??2,s=jt({width:1,height:1,segX:[150,111,76,45][t.lod],segY:1,count:a*Math.max(2,Math.round((t.density??1)*8))}),r=bt({uniforms:o,transparent:!0,side:yt,forceSinglePass:!0,depthWrite:!1,blending:tt,vertex:`
      uniform float tm,seed,chaos,period,steady;
      uniform vec2 breeze;
      varying vec3 ribbon;
      varying float wet;
      const float tau=6.2831853;
      const float lanes=${a}.;
      vec3 streamline(float a,float i,float t,vec2 dir){
        float lane=mod(i,lanes),band=floor(i/lanes);
        float b=t*1.51+lane*(tau/lanes)+seed;
        float face=.82*sin(a*7.9-b*.51)+.38*cos(a*13.8+t*1.37);
        float phi=a*${t.speedLines?"2.1":"8.8"}-b+face*.41;
        float curl=sin(phi+face*.48);
        float bunch=sin(3.1415926*a);
        float rad=(.48+1.12*bunch)*(.82+.21*sin(b+1.31))+band*.046;
        float ripple=sin(19.*a+.46*band-1.6*t)*chaos;
        float x=(a-.5)*11.8+.28*cos(phi)*bunch;
        float y=${t.lowAirflow?"1.36":"2.45"}+rad*curl+face*.53+.17*ripple+.055*band;
        float z=rad*cos(phi)+.61*sin(a*4.3-b)+ripple*.16;
        vec2 XZ=mat2(dir.x,dir.y,-dir.y,dir.x)*vec2(x,z);
        return vec3(XZ.x,max(.13,y),XZ.y);
      }
      void main(){
        float i=float(gl_InstanceID),band=floor(i/lanes),n=fract(i*.618+seed);
        float speed=length(breeze);
        vec2 dir=speed>.1?normalize(breeze):vec2(1.,0.);
        float time=tm*(.61+.083*speed);
        float a=uv.x,p=tm/period;
        float flow=steady>.5?fract(.26*time+n*.46+seed):p*1.34-.18;
        float crest=abs(a-flow);
        if(steady>.5)crest=min(crest,1.-crest);
        float width=exp(-19.*crest*crest);
        vec3 h=streamline(a,i,time,dir);
        vec4 v=modelViewMatrix*vec4(h,1.);
        vec2 tangent=(modelViewMatrix*vec4(streamline(a+.002,i,time,dir)-h,0.)).xy;
        float radius=band<.5?.24+.25*width:.032+.047*n;
        v.xy+=normalize(vec2(-tangent.y,tangent.x)+vec2(.00001))*radius*position.y*2.;
        ribbon=vec3(a,position.y*2.,band);
        wet=pow(max(0.,sin(3.141593*a)),1.6)*(.25+.75*width);
        if(steady<.5)wet*=1.-smoothstep(.15,.43,crest);
        gl_Position=projectionMatrix*v;
      }`,fragment:`
      varying vec3 ribbon;
      varying float wet;
      uniform vec3 lo,mid,hi;
      uniform float tm;
      void main(){
        float u=ribbon.x,v=ribbon.y;
        float h=abs(v+.068*sin(u*54.-4.*tm));
        float w=max(.025,.68*fwidth(v));
        float bound=1.-smoothstep(.71,1.,abs(v));
        float powder=exp(-4.3*h*h);
        float spine=.054/max(w,.054)*(1.-smoothstep(.0,.062+w,h));
        float thread=abs(v-.32*sin(u*12.7-tm*1.3));
        float edge=.024/max(w,.024)*(1.-smoothstep(.0,.034+w,thread));
        float light=powder*.125+spine*.92+edge*.49;
        if(ribbon.z>.5)light=(powder*.14+spine*.62)/(1.+.21*ribbon.z);
        vec3 c=mix(mix(lo,mid,.71),hi,smoothstep(.03,.61,light));
        gl_FragColor=vec4(c*1.4,min(1.,bound*light*wet));
      }`}),n=new dt(s,r);n.name="Advected streamlines",n.frustumCulled=!1,n.renderOrder=5,e.add(n)}function fs(e,t){let o=m=>({value:m}),[a,s,r]=t.colors.map(m=>new Z(m)),n={tm:o(0),seed:o(t.seed%71*.031),chaos:o(t.turbulence??1),period:o(t.duration),steady:o(+t.loop),lo:o(a),mid:o(s),hi:o(r),breeze:o(new ut)};Ql(e,t,n);let l=jt({count:Math.max(16,Math.floor(870*(t.density??1)))}),f=new dt(l,bt({uniforms:n,blending:tt,transparent:!0,depthWrite:!1,vertex:`
      uniform float tm,seed,chaos,period,steady;
      uniform vec2 breeze;
      varying vec3 q;
      float rnd(float n){return fract(sin(mod(n*473.01,733.14))*9437.687);}
      void main(){
        float i=float(gl_InstanceID)+seed*31.,a=rnd(i),b=rnd(i+5.73),c=rnd(i+73.2);
        float speed=length(breeze);
        float t=tm*(.12+speed*.019);
        float u=steady>.5?fract(t*(1.+c)+a):tm/period*1.24-.24*a;
        float rad=(.11+2.01*b)*(.74+.26*sin(4.1*t+a*7.3));
        float phi=a*14.1+u*7.3-seed*2.7-t*1.91+b;
        vec2 dir=speed>.1?normalize(breeze):vec2(1.,0.);
        vec2 p=mat2(dir.x,dir.y,-dir.y,dir.x)*vec2((u-.5)*11.,rad*cos(phi));
        float y=2.38+rad*sin(phi)+.71*chaos*cos(phi*.43+b);
        vec4 v=modelViewMatrix*vec4(p.x,max(.07,y),p.y,1.);
        v.xy+=mat2(dir.x,-dir.y,dir.y,dir.x)*(position.xy*vec2(.035+.088*b,.022+.019*c));
        q=vec3(position.xy,(.25+.7*c)*smoothstep(0.,.26,u)*(1.-smoothstep(.69,1.,u)));
        gl_Position=projectionMatrix*v;
      }`,fragment:`
      uniform vec3 mid,hi;
      varying vec3 q;
      void main(){
        float d=dot(q.xy,q.xy);
        gl_FragColor=vec4(mix(mid,hi,.57),exp(-5.3*d)*q.z);
      }`}));return f.name="Entrained grains",f.frustumCulled=!1,f.renderOrder=6,e.add(f),(m,z,x)=>{n.tm.value=m,n.breeze.value.set(z,x)}}var tr=new Map(Object.entries({meteor:e=>e.classicMeteor?null:cs,wind:()=>fs,steps:e=>e.trackVariant==null?null:er,vortex:e=>e.waterVortex?or:null,flame:e=>e.classicFlame?null:ar,shield:e=>e.aureoleWard?Io:null}));function er(e,t){return Eo(e,{...t,variant:t.trackVariant})}function or(e,t){return No(e,{...t,variant:2})}function ar(e,t){return Yo(e,t,!0)}function ps(e){return e.mod?null:tr.get(e.kind)?.(e)??null}var{sin:Ge,PI:hs,max:us,min:sr,abs:lr}=Math,ds=2*hs,vs=e=>sr(1,us(0,e)),rr=(e,t,o)=>{let a=vs((e-t)/(o-t));return a*a*(3-2*a)};function gs(e,t,o,a,s,r,n){let l=(1-rr(o,.16,.51))*n;t.aim+=1.38*l,t.zoom-=.12*l}function ms(e,t){let o=Ge(68.138*t+e*.671)*31337.375;return o-Math.floor(o)}function xs(e,t,o,a){if(!t.parent||t.name!=="Flight anchor")return t.getWorldPosition(a);let s=e.seed??e.id,r=o/(2.32+ms(s,47)*.44),n=!!e.reboundPath,l=e.earlyContact?.42:.79,f=vs(r/l),m=n?r<.19666667?r/.59:r<.86333333?1/3+(r-.19666667)*.5:2/3+(r-.86333333)/.41:(f*.82+.18*f*f)*.89+us(r-l,0)*1.3,[z,x]=Xo(e,o/((e.rate??1)*(e.energy??1))),b=n?lr(Ge(ds*m*1.5))*(2.99-.89*m)-.9:Ge(hs*m)*(1.12+.55*ms(s,7));return a.set((m-.5)*6.92,1.31+b+.018*z*m,.41*Ge(ds*m)+x*m*.11),t.parent.localToWorld(a)}function ir(e,t,o,a,s,r){let n=new Float32Array(t**3);for(let i=0;i<n.length;i++)n[i]=e()-.5;let l=new Uint8Array(a),f=new Uint8Array(a),m=new Float64Array(a);for(let i=0;i<a;i++){let v=i*t/a,u=Math.floor(v),k=v-u;l[i]=u,f[i]=(u+1)%t,m[i]=k*k*(3-2*k)}function z(i,v){for(let u=0;u<t;u++){let k=(v*t+u)*t;for(let g=0;g<a;g++){let p=m[g];i[u*a+g]=n[k+l[g]]*(1-p)+n[k+f[g]]*p}}}let x=new Float64Array(t*a),b=new Float64Array(t*a),h=0,y=0;z(x,0),z(b,1);for(let i=0;i<a;i++){if(h!==l[i]){let u=x;x=b,b=u,h=l[i],z(b,f[i])}let v=m[i];for(let u=0;u<a;u++){let k=l[u]*a,g=f[u]*a,p=m[u];for(let c=0;c<a;c++){let d=(1-p)*x[k+c]+p*x[g+c],M=(1-p)*b[k+c]+p*b[g+c],w=d*(1-v)+M*v;s[y]+=w*o,r[y++]+=Math.abs(w)*o}}}}var so;function ys(){if(!so){let a=Tt(4718593),s=new Float32Array(884736),r=new Float32Array(884736);for(let l=4,f=1.16;l<=64;l*=2,f*=.57)ir(a,l,f,96,s,r);let n=so=new Uint8Array(884736*2);for(let l=0;l<884736;l++)n[l*2]=Math.max(0,Math.min(255,128+s[l]*220)),n[l*2+1]=Math.min(255,r[l]*380)}let o=new xo(so,96,96,96);return o.format=ze,o.minFilter=o.magFilter=Zt,o.wrapS=o.wrapT=o.wrapR=Xt,o.unpackAlignment=1,o.needsUpdate=!0,o}var nr=`vec3 rd=normalize(back-eye);
      vec3 origin=eye-vec3(0.,halfBox.y,0.);
      vec3 inv=sign(rd+1.e-7)/max(abs(rd),vec3(.000001));
      vec3 a=(-halfBox-origin)*inv,b=(halfBox-origin)*inv;
      vec3 front=min(a,b),rear=max(a,b);
      float nearT=max(0.,max(front.x,max(front.y,front.z)));
      float endT=min(rear.x,min(rear.y,rear.z));
      if(endT<=nearT)discard;
      // Bound the visible range before marching. This keeps fine structure
      // close to the ground even when the wind bends the top far off axis.
      bool compact=funnel<2.;
      float den=dot(rd.xz,rd.xz);
      if(den>.035){
        float at=-dot(eye.xz,rd.xz)/den;
        float centerHeight=clamp((eye.y+rd.y*at)/funnel,0.,1.);
        float approx=min(1.,centerHeight+.47*abs(rd.y)+.07);
        float extent=compact?3.1:radius(approx)*1.84+.4+.115*length(breeze)*approx*approx;
        float halfSpan=extent/sqrt(den);
        nearT=max(nearT,at-halfSpan);
        endT=min(endT,at+halfSpan);
      }
      if(endT<=nearT)discard;`,cr=(e,t)=>`// Flame envelope, two separated helical tubes and the low toroidal
        // roll all share a single extinction/emission integration pass.
        float body=radial-.83-.34*curl-turb*.93;
        float lead=length(cell-vec2(1.05+warp*.34,.28*curl))-${e.dragonVortex?".39":".229"}-.12*fine.y;
        ${t?"float satellite=lead;":`
        float lee=length(cell+vec2(.73+.32*curl,1.01+warp*.61))-.125-.13*fine.x;
        float satellite=softUnion(lead,lee,.16);`}
        float rolling=length(vec2(len-.91-warp*.24,p.y-.16-.17*curl))-.16;
        float field=softUnion(body,satellite,.31);
        field=softUnion(field,rolling*1.69,.17);
        float sheet=exp(-abs(field+.026+.18*fizz.x)*8.6);
        float core=-field;
        float hot=core+.14*large.y+.15*fine.y+.1*fizz.y+.16*sheet;
        float fray=h+.17*turb-.05*curl;
        float cap=1.-smoothstep(.76,1.,fray);
        float metal=1.-smoothstep(.26,.9,h);

        float collar=exp(-h*22.);
        float ashes=smoothstep(.31,.83,fray)*smoothstep(-.72,.18,core)*(.89+.91*large.y);
        float fireFront=smoothstep(-.34,.4,hot)*smoothstep(-.48,.57,core+.14);
        float edgeFall=1.-smoothstep(.9,1.,h);
        float matter=(fireFront*(1.-.33*h)+ashes*.55+sheet*.12)*cap*edgeFall;
        if(matter<.002)continue;`,fr=(e,t,o)=>`float oxygen=clamp(.40+.42*hot+.21*large.y+.24*fine.x+.16*fizz.x+.03*collar-.115*h,0.,1.);
        float tongue=clamp(.53+.5*hot+.19*curl+.15*fine.y+.027*collar-h*.37,0.,1.);
        float fuel=mix(oxygen,tongue,.62);
        float bod=clamp(fuel*1.04+.095*metal-.03*collar-.055,0.,1.);
        float charred=smoothstep(.06,.41,bod);
        vec3 col=mix(soot,shadowHue*.48,charred);
        col+=warm*pow(bod,2.)*1.08+brightHue*pow(bod,3.7)*2.34+coreHue*pow(bod,8.1)*2.95;
        col*=.18+.82*(1.-smoothstep(.53,1.0,fray));
        col=mix(col,soot*(1.+large.y),smoothstep(.47,.99,fray)*smoothstep(.10,.68,.67-bod));
        // A short up-light probe approximates self-shadow. Reuse the
        // coarser density when the emitter is too distant for penumbrae.
        vec3 normal=normalize(vec3(lateral.x,.26+.36*fine.y,lateral.y));
        float incident=.48+.49*dot(normal,keyLight);
        ${t?`
        float cover=texture(flowTex,loc*.32+phase+vec3(-.073,.081,.047)).r;
        float occlusion=1.-.61*smoothstep(.35,.91,cover+.23*core);
        `:"float occlusion=.82-.21*large.x;"}
        float lightWrap=.19+incident*occlusion+.17*backlit;
        float rib=sheet*(.52+.46*fine.y+.29*fizz.x);
        vec3 scatter=mix(soot,scatterHue,clamp(.42+fine.x*.41+.83*turb+.24*curl+.22*radial,0.,1.));
        scatter=scatter*lightWrap+coreHue*rib*(.15+.47*incident);
        ${o?"scatter+=coreHue*pow(max(0.,fizz.y+.38),3.)*sheet*.88;":""}
        ${e.stormVortex?"scatter+=coreHue*exp(-abs(fine.x+.05)*72.)*sheet*(1.+5.*pow(pulse,11.));":""}
        // Below the flame cap, thin hot reaction fronts wrap around pockets
        // of soot. Warm light leaks into the overhanging cooler vortices.
        col*=.67+.27*occlusion;
        col+=brightHue*sheet*(.14+.59*metal)*lightPulse;
        col+=coreHue*pow(bod,5.)*rib*.77;
        col+=warm*ashes*incident*occlusion*.27;
        col=mix(scatter,col,fire);`;function ws(e,{s:t,water:o,eco:a,hero:s,dust:r}){e(new Me(2,2,2),`
    varying vec3 eye,back,halfBox;
    void main(){
      halfBox=vec3(3.2+.11*abs(breeze.x),funnel*.5,3.2+.11*abs(breeze.y));
      eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
      back=position*halfBox+vec3(0.,halfBox.y,0.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(back,1.);
    }`,`
    precision highp sampler3D;
    varying vec3 eye,back,halfBox;
    uniform sampler3D flowTex;
    uniform float quality;
    float randPixel(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
    // Signed distances are expressed in local funnel radii. A polynomial
    // union avoids hard seams where independent circulation cells meet.
    float softUnion(float a,float b,float k){
      float h=max(k-abs(a-b),0.)/k;
      return min(a,b)-.25*k*h*h;
    }
    void main(){
      ${nr}
      float dt=(endT-nearT)/quality;
      float dist=nearT+dt*randPixel(gl_FragCoord.xy);
      vec3 light=vec3(0.);
      float through=1.;
      float t=clock;
      float fire=smoothstep(.15,.83,burn);
      vec3 warm=mix(shadowHue,brightHue,.26);
      vec3 soot=mix(shadowHue*.16+vec3(.032,.036,.042),vec3(.016,.012,.011),fire);
      float scatterExt=3.1*pow(max(weight,.1),.68);
      float pulse=.5+.5*sin(clock*2.7+phase);
      vec3 keyLight=normalize(vec3(-.69,.67,.26));
      float backlit=pow(max(0.,dot(-rd,keyLight)),4.);
      float warpScale=.52+.71*chaos;
      float fineScale=.32+.68*chaos;
      float lightPulse=.71+pulse*.29;
      vec3 scatterHue=brightHue*.79+coreHue*.17;
      float attenuation=-dt*scatterExt;
      for(int i=0;i<82;i++){
        if(dist>endT||through<.012)break;
        vec3 p=eye+rd*dist;dist+=dt;
        float h=clamp(p.y/funnel,0.,1.);
        vec2 lateral=p.xz-axis(h);
        float len=length(lateral);
        float span=compact?2.33*pow(.08+h,.58):radius(h);
        if(len>span*2.05+.19)continue;
        float radial=len/span;
        float angle=h*${t.dragonVortex?"13.5":o?"8.2":r?"9.5":"10.6"}-t*2.35+.31*sin(h*9.13-t*2.18);
        vec2 twisted=swing(angle)*lateral;
        // The large eddy drags the fine field with it. Differential rotation
        // folds the illuminated shell back into the cooler outer smoke.
        vec3 loc=vec3(twisted.x,p.y*.68-t*.81,twisted.y);
        vec2 large=texture(flowTex,loc*.32+phase).rg-.5;
        float warp=large.x*warpScale;
        vec2 shear=swing(.43*radial+warp*.9+angle*.22)*twisted;
        vec3 q=vec3(shear.x,p.y*.63-.78*t,shear.y)+vec3(large.x,large.y,-large.x)*.31*chaos;
        vec2 fine=texture(flowTex,q*vec3(1.48,.61,1.64)+phase).rg-.5;
        vec2 fizz=${a?"fine*.44":"texture(flowTex,q*3.79+fine.y*.11-vec3(0.,.61*t,0.)).rg-.5"};
        float turb=warp+(.54*fine.x+.21*fizz.x)*fineScale;
        float curl=sin(atan(twisted.y,twisted.x+.00001)*3.+turb*2.3+1.25*radial+h*2.1);
        vec2 cell=twisted/span+vec2(fine.y,fine.x)*.21*chaos;
        ${cr(t,a)}

        ${fr(t,s,o)}
        float trans=exp(attenuation*matter);
        light+=through*(1.-trans)*col;
        through*=trans;
      }
      float alpha=1.-through;
      if(alpha<.005)discard;
      gl_FragColor=vec4(max(light/alpha,vec3(0.)),alpha);
      END_COLOR
    }`,4,{side:be,depthTest:!1})}var bs=`
uniform float clock, chaos, weight, funnel, burn, phase;
uniform vec2 breeze;
uniform vec3 shadowHue, brightHue, coreHue;
const float TAU=6.28318530718;
vec2 axis(float h){
  return .108*breeze*h*h+chaos*h*vec2(.237*sin(h*7.1-clock*1.86)+.085*cos(h*12.6+clock*2.7),.26*cos(h*8.6-clock*1.65));
}
float radius(float h){
  return .335+.69*h+.49*h*h+.67*exp(-h*17.)+.029*chaos*sin(clock*3.4-h*15.);
}
mat2 swing(float x){float c=cos(x),s=sin(x);return mat2(c,s,-s,c);}
`;function zs(e,t){let o=!!t.waterVortex,a=!!t.basinVortex,s=!!t.fireVortex,r=!s&&!t.plainVortex,n=t.lod??0,l=n>=2||t.quality==="eco",f=n===0&&!l,m=!!t.dustVortex,z=!!t.petalVortex,x=Tt(t.seed),b=v=>({value:v}),h={clock:b(0),phase:b(x()*53),chaos:b(t.turbulence??1),breeze:b(new ut),weight:b(t.density??1),shadowHue:b(new Z(t.colors[0])),brightHue:b(new Z(t.colors[1])),coreHue:b(new Z(t.colors[2])),flowTex:b(ys()),burn:b(s?1:r?.63:o?.06:0),funnel:b(a?1.54:5.94),quality:b(t.lod===3?19:t.lod===2?27:t.lod===1?40:t.quality==="eco"?36:t.quality==="ultra"?82:58)};function y(v,u,k,g,p={}){let c=bt({uniforms:h,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertex:bs+u,fragment:bs+k.replace(/END_COLOR/g,""),...p}),d=new dt(v,c);return d.frustumCulled=!1,d.renderOrder=g,e.add(d),d}let i={s:t,water:o,fire:s,eco:l,hero:f,dust:m,petals:z,rnd:x};return ws(y,i),pr(y),dr(y,i),mr(y,i),(v,u=0,k=0)=>{h.clock.value=(a?-1:1)*v*(s?.91:.73)+h.phase.value,h.breeze.value.set(u,k)}}function pr(e){let t=e(new E(5.62,5.62),`
    varying vec2 uv0;
    void main(){uv0=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,`
    precision highp sampler3D;
    uniform sampler3D flowTex; varying vec2 uv0;
    void main(){
      float r=length(uv0);
      vec2 uv=swing(clock*.29+r*1.3)*uv0;
      vec2 f=texture(flowTex,vec3(uv*1.63,clock*.13)).rg;
      float grains=texture(flowTex,vec3(uv0*7.4,phase)).r;
      float ring=exp(-6.*abs(r-.55+.24*(f.x-.5)));
      float factor=clamp((.88+f.x*.42-r)*.77,0.,1.);
      float coals=smoothstep(.54,.91,grains*.5+f.y*.51)*ring;
      float a0=atan(uv.y,uv.x+.0001);
      float grooves=abs(sin(a0*6.+8.9*r+2.7*f.x+.47*grains));
      float wake=exp(-grooves*9.2)*ring*(.51+.45*f.y);
      coals+=wake*.47;
      vec3 col=shadowHue*factor*.29+brightHue*(factor*factor+coals*2.)+coreHue*coals*coals*1.46;
      float a=clamp(.56*factor+.55*ring+coals+.31*wake,0.,1.)*(1.-smoothstep(.71,1.,r));
      gl_FragColor=vec4(col,a*(.35+.64*burn));
      END_COLOR
    }`,2,{side:yt,blending:tt});t.rotation.x=-Math.PI*.5,t.position.y=.024}function dr(e,{s:t,water:o,fire:a,eco:s,dust:r,petals:n,rnd:l}){let f=Math.max(16,Math.floor((a?1360:650)*(t.density??1)*(s?.45:1))),m=new Float32Array(f*4);for(let x=0;x<m.length;x++)m[x]=l();let z=jt({count:f,attributes:{seed4:[m,4]}});e(z,`
    attribute vec4 seed4;
    varying vec2 vUV;
    varying vec4 mote;
    vec3 stream(float age,vec4 s,float kind){
      float a=s.x*TAU+age*(9.6+s.w*4.)-clock*.97;
      float b=.22+.78*s.w+.48*sin(6.7*age+s.y*TAU)*chaos;
      float h=age*(.32+.74*s.z);
      float r=radius(h)*(.93+s.z*.63)+b*.92+age*s.w*.39;
      if(kind>.5){
        // Rolling fragments thrown from the base curve back under gravity.
        h=max(0.,h-.57*age*age);
        r=.51+age*(1.74+1.24*s.x)+b*.39;
        a-=age*6.4;
      }
      if(funnel<2.)r=2.*sqrt(max(age,0.))*s.z+.12;
      vec2 xz=axis(h)+r*vec2(cos(a),sin(a))+.15*breeze*age*age;
      return vec3(xz.x,h*funnel+.12*sin(2.*a)*age,xz.y);
    }
    void main(){
      float speed=.20+seed4.x*.38;
      float age=fract(seed4.y+clock*speed);
      float ash=step(${n?".57":r?".73":".91"},seed4.w);
      vec3 p=stream(age,seed4,ash);
      vec3 prev=stream(age-.004*speed,seed4,ash);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec2 path=(modelViewMatrix*vec4(p-prev,0.)).xy;
      vec2 normal=normalize(path+vec2(.0001));
      float flake=cos(clock*5.2+seed4.x*27.);
      if(ash>.5)normal=swing(clock*3.7+seed4.y*9.)*normal;
      float w=(.0058+.008*seed4.x*seed4.x)*(1.+ash*${n?"4.":"1.42"})*length(modelViewMatrix[0].xyz);
      float trail=length(path)*(.62+seed4.y*1.56)*(1.-ash);
      mv.xy+=vec2(normal.y,-normal.x)*position.x*w*(1.-ash*.49*abs(flake))+normal*position.y*(w+trail);
      gl_Position=projectionMatrix*mv;
      vUV=position.xy;
      float energy=seed4.z*.53+.47*(1.-age);
      float behind=smoothstep(-1.3,1.1,(modelViewMatrix*vec4(p.x,0.,p.z,0.)).z);
      float fade=smoothstep(.0,.061,age)*(1.-smoothstep(.58,.99,age))*(.71+.28*sin(clock*10.+seed4.x*161.));
      mote=vec4(energy,fade*(.41+.59*behind)*smoothstep(.0,.12,p.y),ash,flake);
    }`,`
    varying vec2 vUV;
    varying vec4 mote;
    void main(){
      vec2 p=vUV;
      float tip=length(vec2(p.x,p.y-.32));
      float d=length(vec2(p.x*(1.-p.y*.35),p.y));
      float alpha=(1.-smoothstep(.08,1.,d))*(.62+.51*exp(-tip*4.));
      vec3 color=mix(shadowHue,brightHue,mote.x)*2.65+coreHue*pow(mote.x,3.)*1.8;
      if(mote.z>.5){
        float edge=abs(p.x+.21*p.y)+abs(p.y-.13*p.x)*.71;
        alpha=1.-smoothstep(.48,.92,edge);
        color=${n?"mix(shadowHue,coreHue,.58+.36*mote.w)":r?"mix(shadowHue*.14,brightHue*.51,mote.x)":o?"coreHue*.82":"shadowHue*.061+brightHue*.35*smoothstep(.35,.91,edge)"};
      }
      gl_FragColor=vec4(color,alpha*mote.y*1.17);
      END_COLOR
    }`,13,{side:yt})}function mr(e,{s:t,water:o,eco:a,hero:s,dust:r,rnd:n}){if(!a){let l=Math.max(4,Math.min(46,Math.round((s?27:16)*(t.density??1)))),f=kt(new E(1,1,s?42:25,1)),m=new Float32Array(l*4);for(let z=0;z<m.length;z++)m[z]=n();f.setAttribute("eddy",new pt(m,4)),f.instanceCount=l,e(f,`
      attribute vec4 eddy;
      varying vec4 st; varying vec2 trailState;
      vec3 drift(float u,float life){
        float h=life*(.64+.47*eddy.y)+(u-.5)*(.11+.26*eddy.z);
        float a=eddy.x*TAU+h*${t.dragonVortex?"-13.5":o?"-8.2":r?"-9.5":"-10.6"}+clock*2.35;
        float hook=sin(5.*u+eddy.z*TAU+clock*.87);
        a+=.29*hook-.36*u*u-.17*chaos*sin(3.*u+clock+eddy.w*TAU);
        float r=radius(max(h,0.))*(1.12+.32*eddy.w)+.13+.56*eddy.y+.14*hook;
        if(funnel<2.)r=2.15*sqrt(max(0.,h))+.47*eddy.w;
        vec2 lateral=axis(h)+r*vec2(cos(a),sin(a));
        return vec3(lateral.x,h*funnel+.12*hook,lateral.y);
      }
      void main(){
        float u=uv.x;
        float life=fract(eddy.w+clock*(.13+.13*eddy.x));
        vec3 p=drift(u,life),delta=drift(u+.003,life)-p;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec2 tangent=(modelViewMatrix*vec4(delta,0.)).xy;
        vec2 side=normalize(vec2(-tangent.y,tangent.x)+vec2(.0001));
        float nearSide=(modelViewMatrix*vec4(p.x,0.,p.z,0.)).z;
        float width=.036+.146*eddy.z;
        mv.xy+=side*position.y*2.*width*sin(u*3.141592)*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*mv;
        float front=smoothstep(-1.3,.18,nearSide);
        float vis=smoothstep(.02,.21,life)*(1.-smoothstep(.68,.98,life));
        vis*=smoothstep(.04,.31,p.y)*(1.-smoothstep(.78*funnel,funnel,p.y));
        st=vec4(u,position.y*2.,vis*(.11+.89*front),eddy.x);
        trailState=vec2(eddy.y,eddy.z);
      }`,`
      precision highp sampler3D;
      uniform sampler3D flowTex;
      varying vec4 st; varying vec2 trailState;
      void main(){
        if(st.z<.006)discard;
        float u=st.x;
        vec2 f=texture(flowTex,vec3(u*.79-clock*.28,st.y*.094+st.w,trailState.x+clock*.16)).rg;
        float d=abs(st.y+.51*(f.x-.5)+.063*sin(u*33.+clock*3.));
        float haze=pow(max(0.,1.-d),2.);
        float vein=exp(-19.*d);
        float split=exp(-abs(d-.41+.29*f.x)*31.)*f.y;
        float taper=sin(u*3.141592);
        float a=(.45*haze+.76*vein+.59*split)*taper*st.z*(.31+.93*f.x);
        vec3 color=mix(shadowHue,brightHue,.44+.5*f.y)+coreHue*(.47+vein+.33*split);
        gl_FragColor=vec4(color*(.8+.41*burn),a*${t.style==="natural"?".45":"1."});
        END_COLOR
      }`,9,{side:yt,blending:tt})}}function lo(e,t){let{recipe:o,mod:a,density:s,stream:r,hot:n,draw:l,drop:f,mist:m,pool:z,rings:x}=e,b=!!o.hailFall||!!o.pelletRain,h=!!o.dripFall,y=h?1:t?o.lightSnow?4200:8400:b?1400:o.drizzleRain?7400:14200,i=s*(a?.41:1);!a&&!t&&(!n||h)&&z(h?2.54:4.7,h?.79:.58,!0);let v=`
      vec2 gust=breeze*.57;
      if(${O.gustyWeather})gust+=vec2(3.2,.25);
      float speed=${t?".112+.132*d":b?".81+.43*b":h?"1.":"1.12+.92*b"};
      float age=fract(a+t*speed);
      vec2 ground=(vec2(b,c)-.5)*vec2(22.,20.);
    `;if(t){l("drifting flakes",{order:10,count:y*i,columns:1,rows:1},v+`
        p.xz=ground+gust*(age-.5)*3.1;
        p.xz+=polar(b*tau+t*(1.7+d))*(.13+.44*e)*detail;
        p.x+=.22*sin(3.7*age+b*14.+t*.73)*detail;
        p.y=.018+10.*(1.-age);
        if(${O.groundSnow})p.y*=.18;
        velocity=vec3(gust.x*.62+cos(t*3.+c*tau),-1.6-d*1.7,gust.y*.51);
        float nearBlur=smoothstep(-4.8,-1.6,(modelViewMatrix*vec4(p,1.)).z);
        float width=.007+.022*pow(e,2.6);
        size=vec2(width,width*(1.05+.095*length(gust)))*(1.+nearBlur*4.);
        size.x*=.57+.43*abs(sin(t*(4.+f*4.)+b*tau));
        pInfo=vec4(nearBlur,e,c,life(age)*(.47+.51*e)*(1.-.59*nearBlur));
      `,`
        float r=length(q);
        float b=pInfo.x;
        float sparkle=.72+.27*sin(pInfo.y*77.+t*3.);
        col=mix(tint*.62,light,.46+pInfo.z*.44)*sparkle;
        if(${O.darkSnow}) col*=.24;
        alpha*=(1.-smoothstep(.21*(1.-b),1.,r));
      `),!a&&o.blizzardMist&&m(95,5.3,1.4,"pInfo.w*=.66;");return}let u=r.key;!a&&!h&&!n&&l("landing impacts",{order:3,count:760*i,columns:1,rows:1},v+`
      float age2=age/.43;
      if(age2>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
      p.xz=ground*.59+q*(.026+.30*age2);
      p.y=.057;
      pInfo=vec4(age2,b,f,.71*life(age2));
    `,`
      float d=length(q)-.7;
      float rim=exp(-132.*d*d)+.53*exp(-136.*(d+.23)*(d+.23));
      col=mix(tint*.23,light,.71);
      alpha*=rim*(.45+.49*q.y);
    `),r.key=u,l("wind-driven rain",{order:9,count:h?1:y*i,columns:1,rows:1},v+`
      float z=age;
      if(j<floor(2200.*coverage*mix(1.,.41,extra)+.5))ground*=.59;
      p.xz=ground+gust*(age-1.)/speed;
      p.y=11.*(1.-age)+.012;
      if(extra>.5&&${O.compactSpray}){p.xz*=.17;p.y*=.54;}
      velocity=vec3(gust.x,-11.*speed,gust.y);
      float strength=.48+.51*f;
      float w=.0044+.0048*e;
      float l=.062+.17*f;
      ${o.drizzleRain?"l*=.48;strength*=.62;":""}
      ${o.needleRain?"l*=2.6;w*=2.4;":""}
      ${b?`
        z=min(1.,age/.73);p.y=10.*(1.-z)+.025;
        if(age>.73){
          float rebound=(age-.73)/.27;
          p.y+=bell(rebound)*(.14+.69*c);
          p.xz+=polar(a*tau)*rebound*.37;
        }
        w=(${O.broadDroplets}?.043:.019)*(.61+f);l=w*(1.+step(.73,age)*.19);
        if(${O.longDroplets})l*=5.;
      `:""}
      ${h?`
        age=fract(t);
        p.xz=gust*.054*(age-1.);p.y=5.1*(1.-age*age)+.04;
        w=.054;l=.064+.1*age;
      `:""}
      size=vec2(w,l);
      pInfo=vec4(age,b,c,strength*smoothstep(.0,.08,age));
    `,b||h?f:`
      float d=abs(q.x+.08*(1.-q.y*q.y));
      float w=sat(1.2-d*1.7);
      float trail=(1.-q.y*q.y)*(.63+.36*q.y);
      col=mix(tint*.54,light,.42+.45*pInfo.y);
      col=mix(col,tint*1.7+light*pInfo.z,hot);
      alpha*=w*trail*.81;
    `),!a&&!n&&(r.key=u,h&&x(1,2.9,"age=fract(t);radius=.12+age*2.65;"),l("rebounding spray",{order:7,count:h?156:2200*i,columns:1,rows:1},v+`
        float z=age/.24;
        ${h?"z=fract(t-.12*a)/.43;ground=vec2(0.);":""}
        vec2 bounce=polar(b*32.)*(.06+c*.18);
        p.xz=ground*.59+bounce*z;
        p.y=.032+bell(z)*(.028+.19*e);
        velocity=vec3(bounce.x,.34*(.5-z),bounce.y);
        size=vec2(.006+.004*d,.014+.021*f)*${h?"1.8":"1."};
        pInfo.w=life(z)*.86;
      `,f)),!a&&o.lensRain&&l("lens refraction",{order:12,count:73,columns:1,rows:1},`
        float z=fract(a+t*(.086+.12*b));
        vec4 lens=vec4((vec2(b,1.-z)-.5)*vec2(2.55,1.66)+.014*polar(t*1.6+c),-2.,1.);
        p=(inverse(modelViewMatrix)*lens).xyz;
        size=vec2(.027,.041)*(.34+c);
        pInfo.w=life(z);
      `,`
        float r=length(q);
        col=light*(.28+1.3*exp(-20.*dot(q-vec2(-.12,-.52),q-vec2(-.12,-.52))));
        alpha*=.63*exp(-60.*(r-.69)*(r-.69))+.08*edge(r,.65);
      `)}function hr(e,t,o){let{level:a,draw:s}=e;s("basalt and river stones",{order:0,count:[80,64,49,32][a],columns:26,rows:18},`
      const float W=uWidth,H=uHeight;
      float side=mod(j,2.)<.5?-1.:1.;
      vec3 center,extent;
      if(j<1.){
        center=vec3(0.,H*.44,-1.92);
        extent=vec3(W*1.14,H*.54,1.21);
      }else if(j<9.){
        float row=floor((j-1.)*.5);
        float h=H*(1.019-.173*row+.117*c-.084*sin(a*7.+row));
        center=vec3(side*(W*(.89+.12*a)+.46+.47*row),h*.43,-1.45+.53*row);
        extent=vec3(.59+.33*d,h*.58,1.18+.41*e);
      }else if(j<19.){
        center=vec3((a-.5)*W*1.9,H*(.14+.59*b),-.72);
        extent=vec3(.48+.45*c,.32+.77*d,.23+.41*e);
        if(${O.splitFalls}&&j<13.){
          center=vec3(side*.81,2.23,-.33);extent=vec3(1.13,.77,1.11);
        }
      }else if(j<31.){
        float offset=floor((j-19.)*.5)*.51;
        center=vec3(side*(W+.83+1.33*a),.12+.36*d,-.48+offset);
        extent=vec3(.58+c*.69,.47+b*.86,.57+e*.72);
      }else{
        float bank=a*2.7;
        center=vec3(side*(W+.14+bank),.14*e,1.34+.5*bank+2.01*(b-.5));
        extent=vec3(.14+c*.53,.12+b*.31,.22+d*.36);
      }
      float angle=tau*u,latitude=q.y*1.570796;
      vec3 local=vec3(cos(angle)*cos(latitude),sin(latitude),sin(angle)*cos(latitude));
      // Rounded edges on slate strata, independent of the time sample.
      local=sign(local)*pow(abs(local),vec3(.56+.19*c,.49,.59));
      float splits=V(local.xy*vec2(2.4,4.)+local.z+vec2(j*21.1,a));
      float flake=N(local.yx*vec2(19.,3.7)+local.z+f*62.);
      local*=.97+.19*(splits-.5)+.058*(flake-.5);
      local.x+=local.y*(.24*d-.12);
      local.y+=local.x*(.13*e-.08);
      p=center+local*extent;
      pInfo=vec4(local.y,j,splits,1.);
    `,`
      vec3 normal=facet(vec3(0.));
      vec2 uv=vec2(vWorld.x+vWorld.z*.53,vWorld.y-.17*vWorld.x+.14*vWorld.z);
      uv+=.16*vec2(FB(uv*1.73+8.1),FB(uv*1.92+74.9));
      float rock=V(uv*vec2(3.2,5.9)+pInfo.y*2.1);
      float strata=FB(uv*vec2(6.7,22.4)+rock*1.2);
      float grit=N(uv*vec2(31.,46.));
      float chisel=smoothstep(.22,.74,rock*.56+grit*.17+strata*.27);
      float up=sat(normal.y*.78+.32);
      float moss=smoothstep(.53,.81,rock+.32*up-.09*abs(vWorld.y))*(1.-hot);
      float direct=sat(dot(normal,normalize(vec3(-.64,.57,.53))));
      float ao=smoothstep(-.06,.86,vWorld.y)*(.63+.37*sat(pInfo.x+.37));
      vec3 slate=mix(vec3(.016,.023,.032),vec3(.15,.16,.17),chisel*(.43+.4*strata));
      slate=mix(slate,vec3(.031,.047,.029),moss);
      vec3 eye=normalize(cameraPosition-vWorld);
      vec3 halfV=normalize(eye+vec3(-.47,.72,.54));
      float sheen=pow(sat(dot(normal,halfV)),19.)*strata*.15;
      float shadow=.49+.47*smoothstep(.22,.91,pInfo.z);
      float wet=sat(1.4-abs(vWorld.x)*.34);
      col=(slate*(.29+direct*.6+.56*up)+sheen*wet)*sunColor*(.29+.79*ao)*shadow;
      col+=wet*tint*.014*(.34+strata)+hot*wet*tint*.18;
      col+=pearl()*.013*smoothstep(.49,.91,grit)*up*up*(.21+strata);
      col+=hot*mix(tint,light,.41)*.32*wet*exp(-48.*abs(strata+.37*rock-.94));
    `,{solid:!0,geometry:{uWidth:t,uHeight:o}})}function ks(e){let{recipe:t,mod:o,density:a,level:s,dimension:r,draw:n,drop:l,mist:f,pool:m}=e,z=t.cascadeWidth??1.88,x=t.shortCascade?3.82:4.83,b=z<.48,h=!o&&!!t.mountainFalls;h&&hr(e,z,x);let y={uWidth:z,uHeight:x},i=`
      vec3 sheet(float u,float f,float offset,float t){
        float x=u*uWidth;
        float edgeNoise=.07*sin(x*7.+t*.75)+.034*sin(x*16.-t);
        float y=uHeight*(1.-f*f)+edgeNoise*(1.-f);
        float dist=f*(.93+.26*sin(x*4.8+.42*t))+.19*f*f;
        float speed=sin(x*15.+t*.42)+.48*cos(28.*x+.9*t);
        vec2 lateral=vec2(x,-.61+dist+speed*.039+offset);
        lateral+=f*f*(vec2(.09*sin(x*4.+t),speed*.085)*detail+breeze*.068);
        ${h?`
          // A shallow headrace turns into an accelerating fall. Most flow
          // enters at the centre, then splits around protruding shale.
          float lip=smoothstep(.0,.24,f);
          float forks=.67*sin(x*3.47)+.32*sin(x*6.37+1.64);
          float shift=-.29+.25*forks;
          lateral.x=x*(.88+.27*f*f)+shift*(1.-.84*f)+.17*forks*f;
          lateral.x+=breeze.x*.052*f*f+.037*speed*f*detail;
          lateral.y=-1.42+1.41*lip+1.03*f+.27*forks+.11*speed+offset;
          lateral.y+=breeze.y*.056*f*f+detail*.082*sin(x*9.+f*12.-t*3.);
          y=uHeight*(1.-f*f)+(.17*forks+edgeNoise)*(1.-f);
          if(${O.splitFalls}){
            lateral.y+=.36*smoothstep(.45,.65,f);
            lateral.x+=.38* sin(2.91*x)*smoothstep(.52,.78,f);
          }
        `:""}
        if(${O.archedFalls})lateral=polar(u*3.14159)*(1.3+dist*.43+offset);
        return vec3(lateral.x,y,lateral.y);
      }`;m(Math.max(z+1.85,2.85),.84),n("turbulent curtain",{order:5,count:s===3?1:2,columns:b?26:96,rows:54},`
      float x=q.x;
      float z=1.-v;
      p=sheet(x,z,j*.085,t);
      vec2 m=vec2(x*uWidth*4.+j*4.,(z-t*.75)*4.);
      float bulge=V(m);
      p.z+=(bulge-.5)*(.17+.18*z);
      p.x+=(FB(m+19.)-.5)*.11*z;
      p.y+=.065*(bulge-.5);
      flow=vec2(x*uWidth,z);
      pInfo=vec4(u,z,j,1.);
    `,`
      float z=pInfo.y;
      float x=flow.x+6.8*pInfo.z;
      float now=z-t*.80;
      vec2 base=vec2(x*4.4,now*2.7);
      float chop=FB(base+vec2(.0,.27*t));
      float warp=(FB(base*.62)-.5)*(.108+.254*z*z)*detail;
      float stream=x+warp;
      float lush=V(vec2(stream*8.6,now*2.3));
      float threads=FB(vec2(stream*37.,now*3.8));
      float silk=N(vec2(stream*117.,now*6.));
      float column=V(vec2(stream*3.6,.47*t+z*2.));
      float current=FB(vec2(stream*10.,now*11.));
      float foam=smoothstep(.22,.77,.44*threads+.14*silk+.24*lush+.18*current+.27*z*z*z-.16);
      float reflectance=.47*threads+.23*silk+.3*lush;
      vec3 normal=facet(vec3((threads-.5)*1.6,(silk-.5)*.3,(chop-.5)*.6));
      float impact=smoothstep(.77,1.,z+warp*.18);
      float net=suds(vec2(stream*12.,now*19.),foam*.76+impact*.31);
      col=material(normal,1.-column,net,reflectance);
      col*=.52+.71*chop+.39*lush;
      col+=pearl()*.25*pow(sat(threads+.09*silk),4.);
      float outline=abs(q.x)+.28*(lush-.46)+z*.15*(chop-.5);
      float band=smoothstep(.21,.57,column*.68+.32*threads);
      alpha*=band*(1.-smoothstep(.76,1.,outline))*smoothstep(.0,.155,z+warp*.37);
      alpha*=.81+.16*foam;
      ${h?`
        float split=abs(q.x+.12*sin(5.*q.x+.22*t)-.066*warp);
        float lip=.22+.12*sin(q.x*4.+.3)+.082*(chop-.5);
        float core=(1.-smoothstep(.53,.91,split-.27*z*z+.14*(lush-.5)));
        float inlet=smoothstep(.015,.19,z+lip*.22+warp*.13);
        float cleft=sin(flow.x*8.15+1.7*warp)+.59*cos(flow.x*12.3+.39*t);
        float thin=smoothstep(-1.28,-.43,cleft+.55*(lush-.5)+z*z*.64);
        float wisps=smoothstep(.27,.73,lush*.49+threads*.31+chop*.2);
        float plume=smoothstep(.48,.97,z+.35*(current-.54));
        float crown=(1.-smoothstep(.02,.17,abs(z-lip)))*wisps;
        float scatter=.27*wisps+.23*crown+.27*plume+.095*silk;
        alpha*=inlet*core*(.075+.92*thin)*(.79+.33*plume);
        col*=vec3(.87,.86,.81)*(.65+.53*wisps);
        col+=pearl()*scatter*mix(.12,.43,smoothstep(.25,.68,column))*(1.-hot);
      `:""}
    `,{defs:i,geometry:y}),n("accelerating spray",{order:6,count:(b?970:3900)*a,columns:1,rows:1},`
      float z=fract(a+t*(.72+.29*c));
      float x=(b-.5)*2.;
      p=sheet(x,z,.13+(d-.5)*(.28+z*z*.81),t);
      p.x+=.45*(e-.5)*z*z;
      p.y+=.086*(b-.5);
      float radius=(.003+.011*f*f);
      velocity=vec3(.18*breeze.x*z,-.24-8.*z,1.+.18*breeze.y);
      size=vec2(radius,.021+.11*z*(.37+f));
      pInfo=vec4(z,c,b,life(z)*(.22+.58*e));
      ${h?`
        float jet=(.46+.54*smoothstep(-1.24,.33,sin(x*8.15)+.43*cos(x*12.3)));
        pInfo.w*=jet*(1.-smoothstep(.6,.98,abs(x)-z*z*.19))*smoothstep(.05,.34,z);
        size.y*=.59;
      `:""}
    `,`
      float w=exp(-4.3*q.x*q.x)*max(0.,1.-q.y*q.y);
      col=mix(pearl()*.62,light,.53+.27*pInfo.y);
      alpha*=w;
    `,{defs:i,geometry:y}),n("impact jets",{order:7,count:(b?800:2050)*a,columns:1,rows:1},`
      float age=fract(a+t*(.96+.83*d));
      vec2 dir0=polar(b*tau*7.);
      float depth=(.61+2.*f)*age;
      p=sheet(c*1.98-.99,1.,.04,t);
      p.xz+=dir0*depth*.68+age*age*breeze*.1;
      p.y=.077+bell(age)*(.14+.94*e*e);
      velocity=vec3(dir0.x,(1.-2.*age)*e*4.,dir0.y);
      size=vec2(.005+.013*b*b,.009+.04*abs(1.-2.*age)*e);
      pInfo.w=.92*life(age);
    `,l,{defs:i,geometry:y}),h&&(n("foam undercut",{order:6,count:1,columns:71,rows:27},`
        p=sheet(q.x,1.,.04,t);
        p.z+=q.y*1.19;
        vec2 p0=vec2(p.x*3.2,p.z*4.8-t*2.2);
        float billow=V(p0);
        p.y=.078+bell(v)*bell(u)*(.14+.53*billow);
        flow=p0;
      `,`
        float fluff=V(flow*1.36);
        float fleck=FB(flow*4.72+fluff);
        float mask=length(q*vec2(.93,1.03))+.16*(fleck-.5);
        col=mix(material(facet(vec3(fluff-.5,.02,fleck-.5)),.31,.54,fluff),pearl(),.38*fleck);
        alpha*=smoothstep(.17,.71,.55*fluff+.45*fleck)*(1.-smoothstep(.54,.96,mask));
      `,{defs:i,geometry:y}),f(36,.69,1.73,"p.z+=1.46;p.x+=(a-.5)*uSpread;pInfo.w*=.51;",{uSpread:r(z*1.49)}),f(24,.37,1.14,"p.z+=.79;p.x+=(a-.5)*uSpread;p.y+=1.17+1.31*d;pInfo.w*=.23;",{uSpread:r(z*1.81)}),f(17,.53,.54,"p.y+=uLevel-.25;p.x+=(a-.5)*uSpread;pInfo.w*=.21;",{uLevel:r(x),uSpread:r(z*1.24)})),f(b?21:53,.87,1.3,"p.z+=.59;p.x+=(a-.5)*uSpread;",{uSpread:r(z*1.6)})}function Ms(e){let{recipe:t,density:o,level:a,draw:s,drop:r,mist:n,pool:l}=e,f=!!t.gardenFountain,m=!!t.lowFountain,z=f?2.27:m?1.42:1.22,x=m?2.27:f?3.77:4.59,b=f?10:17,h={uPeak:x,uSpan:z,uJets:b},y=`
      vec3 pour(float index,float z,float dispersion,float scale,float t){
        float angle=index*tau;
        float phase=index*13.+t*1.91;
        vec2 dir=polar(angle+t*.055);
        float gain=.73+.18*cos(index*31.4)+.09*sin(phase);
        float peak=uPeak*gain*scale;
        if(index<.001)peak=uPeak+.19*cos(2.7*t);
        float reach=index<.001?.06:uSpan*(1.+.13*cos(3.*phase*.11));
        float scatter=.27*dispersion*z;
        vec2 lateral=dir*(reach*(.041+z)+scatter)+breeze*z*z*.107;
        float ch=sin(z*22.-t*9.+index*32.)*.48+.26*cos(index*77.+z*28.-t*16.);
        float distortion=.054*ch*detail;
        lateral+=vec2(distortion,.037*sin(phase-19.*z));
        if(${O.sideFountain})lateral.x+=z*1.34;
        if(${O.steepFountain})peak*=1.32;
        float y=.051+bell(z)*peak;
        if(${O.steepFountain})y=z*peak*1.48;
        return vec3(lateral.x,y,lateral.y);
      }`;l(3.43,.9),s("refractive jets",{order:4,count:b,columns:a<2?11:7,rows:96},`
      float row=j/uJets;
      float age=v;
      p=pour(row,age,0.,1.,t);
      vec3 forward=normalize(pour(row,age+.002,0.,1.,t)-pour(row,age-.002,0.,1.,t)+1.e-6);
      vec3 side=normalize(cross(forward,vec3(.413,.021,.904)));
      vec3 up=cross(forward,side);
      float arc=u*tau;
      float w=(j<.5?.083:.048)*(1.-.41*v);
      float scatter=(N(vec2(sin(arc)*5.+row*82.,(age-t*.67)*22.))-.5)*.37;
      p+=(side*cos(arc)+up*sin(arc))*w*(1.+scatter+.56*bell(age));
      flow=vec2(u,age-t*.67);
      pInfo=vec4(row,age,scatter,1.);
    `,`
      float age=pInfo.y;
      float n=FB(flow*vec2(4.,33.));
      float fine=N(flow*vec2(18.,111.));
      vec3 normal=facet(vec3(n-.5,fine-.5,.12)*.77);
      float foam=smoothstep(.42,.79,.66*n+.25*fine+.23*age);
      col=material(normal,.24+.19*n,suds(flow*vec2(4.,54.),foam*.72),n);
      alpha*=.77*smoothstep(.0,.23,n-.5*age*age+.2);
    `,{defs:y,geometry:h}),s("ballistic beads",{order:7,count:(f?4400:6500)*o,columns:1,rows:1},`
      float row=floor(b*uJets)/uJets;
      float age=fract(a+t*(.46+.33*c));
      float dispersion=(f-.5)*3.;
      float scale=.93+.14*e;
      if(d<.28){row=c;dispersion*=2.6;scale=.18+.86*e;}
      p=pour(row,age,dispersion,scale,t);
      p.xz+=polar(d*tau)*(.017+.28*c*bell(age)*detail);
      vec3 next=pour(row,age+.002,dispersion,scale,t);
      vec3 prev=pour(row,age,dispersion,scale,t);
      velocity=(next-prev)*500.;
      float width=.004+.012*c*c;
      size=vec2(width,width+.006*length(velocity)*f);
      pInfo=vec4(age,d,e,life(age)*(.39+.61*e));
    `,r,{defs:y,geometry:h}),t.reverseGravityFountain||s("jet landing",{order:8,count:1280*o,columns:1,rows:1},`
        float row=floor(b*uJets)/uJets;
        float age=fract(a+t*(1.9+.74*e));
        vec2 lateral=polar(f*tau);
        p=pour(row,1.,.0,1.,t);
        p.xz+=lateral*(.035+age*(.12+.35*d))+breeze*.033*age;
        p.y+=bell(age)*(.044+.28*c*c);
        velocity=vec3(lateral.x,1.32*(1.-2.*age),lateral.y);
        size=vec2(.004+.008*d,.007+.015*abs(1.-2.*age)*e);
        pInfo.w=.78*life(age);
      `,r,{defs:y,geometry:h}),n(49,1.16,1.25,"p.y+=.63*bell(age);pInfo.w*=.67;")}function qs(e){let{recipe:t,mod:o,density:a,level:s,detailed:r,stream:n,dimension:l,draw:f,drop:m,mist:z,pool:x,rings:b}=e,h=!!t.slashSplash,y=!!t.highSplash,i=!!t.claySplash,v=!!t.viscousSplash,u=y?4.21:h?1.03:t.lowSplash?1.84:2.73,k={uLift:l(u)},g=`
      float cycle(float t){return phaseClock;}
      float ridge(float g){
        return .46+.14*sin(9.*g+1.8)+.18*cos(14.*g)+.11*sin(23.*g+3.)+.067*cos(g*31.);
      }
      vec3 arc(float g,float z,float k,float f,float t){
        float peak=uLift*(.36+.5*k+.14*sin(g*11.+2.7));
        float r=.17+(1.42+1.66*f)*z;
        // Slender lobes retain their momentum as the surrounding film drains.
        float lobe=pow(sat(.48+.48*cos(g*${y?"6.":"5."}+.3*sin(7.*g)+azimuth)),4.);
        float broken=.11*sin(13.*g+2.)+.071*cos(17.*g+1.);
        peak*=.63+.71*lobe+.23*k+broken;
        r*=1.+.47*lobe+.34*broken+.13*sin(g*3.)+.26*bell(z);
        ${i?"r*=1.24;peak*=1.18;":""}
        vec2 lateral=polar(g)*r+z*z*breeze*.104;
        float y=.051+bell(z)*peak;
        ${h?"lateral.x+=2.2*z-1.; lateral.y*=.32; y+=1.38*(1.-z);":""}
        if(${O.muddySplash})lateral+=z*vec2(.72,.19);
        if(${O.angledSplash})lateral+=z*vec2(1.09,-.64);
        if(${O.sideSplash})lateral.x+=.66*z;
        if(${O.elevatedSplash})y+=1.2*(1.-z);
        return vec3(lateral.x,y,lateral.y);
      }`;x(3.43,h?.46:i?.92:.81),!o&&!h&&!v&&b(3,3.54,"age=sat((phaseClock-.31*i)*1.18);radius=.08+age*3.89;"),f("impact crown",{order:5,count:1,columns:198,rows:26},`
      float age=cycle(t);
      float g=u*tau;
      float burst=ridge(g);
      float z=age*(.91+.14*burst);
      p=arc(g,z,burst,.52+.2*cos(g*8.),t);
      float uplift=.091*sin(g*5.+v*9.-t*3.)+.08*(N(vec2(p.x*5.,v*7.-t*3.))-.5);
      p.y=.068+(p.y-.068)*(v+.083*bell(v))+uplift*v;
      p.xz*=.56+.51*v-.119*bell(v)+.072*sin(g*17.+v*4.);
      p.xz+=polar(g)*(.14*sin(v*1.81)+.13*cos(v*5.7+3.2*burst))*bell(age);
      p.xz+=polar(g)*.042*sin(37.*g+v*5.)*detail;
      pInfo=vec4(age,v,burst,life(age)*(1.-smoothstep(.41,.78,age)));
      flow=vec2(u*46.,v*3.-t*3.);
    `,`
      float n=FB(flow);
      float f=V(flow*2.7);
      float r=smoothstep(.86,1.,pInfo.y);
      float stress=n*.66+.34*f+.1*r-.23*pInfo.x*pInfo.y;
      float holes=smoothstep(.241,.391,stress);
      float tear=1.-smoothstep(.006,.061,abs(stress-.32));
      float rib=pow(sat(.47+.57*cos(flow.x*3.23+n*3.41)),6.);
      float froth=suds(flow*vec2(1.34,4.15)+n,.49*r+.53*tear+.19*rib+.24*smoothstep(.51,.76,n));
      vec3 normal=facet(vec3(n-.5,f-.5,(n-f))*.85);
      col=material(normal,.18+.39*rib,froth,n);
      col+=pearl()*(.13*tear+.24*r+.33*pow(sat(rib*f),3.));
      float air=smoothstep(.01,.13,1.-pInfo.y+.16*(n-.37));
      alpha*=holes*(.47+.47*air);
      ${v?`
        col=mix(deep*.61,tint*.86,sat(n*.64+.42*r+.31*tear));
        col+=light*.43*(.28*tear+.19*r+.73*pow(sat(rib*f),3.));
      `:`
        float sheen=pow(sat(.47+.54*sin(13.*f+flow.x*.82)),9.);
        col+=pearl()*(.28*sheen*r+.41*tear+.19*sheen*rib);
      `}
    `,{defs:g,dimensions:k}),f("fragmentation",{order:6,count:Math.round(63*a),columns:1,rows:30},`
      float g=tau*b;
      float age=cycle(t);
      float z=sat(age*(.82+.65*f)-v*(.18+.24*e));
      p=arc(g,z,d,c,t);
      vec3 dv=arc(g,z+.003,d,c,t)-p;
      vec3 tangent=normalize(cross(dv,vec3(.01,.01,1.))+.00001);
      p+=tangent*q.x*(.014+.068*e)*bell(v)*(1.12-age);
      flow=vec2(v*7.,c*57.);
      pInfo=vec4(age,v,f,life(z)*(.47+.46*d)*fadeOut(age));
    `,`
      float n=FB(flow-vec2(t*6.,0.));
      col=material(facet(vec3(n-.5,.2,.11)),.35,.2+.65*n,n);
      alpha*=sat(1.-abs(q.x)*.91)*smoothstep(.16,.58,n+.15-pInfo.x*.46);
      ${v?"col=mix(deep*.34,tint*.85,n)+light*.24*pow(n,5.);":""}
    `,{defs:g,dimensions:k}),!o&&!h&&!v&&s<3&&f("cavity rebound",{order:6,count:1,columns:29,rows:25},`
      float z=sat((cycle(t)-.19)*1.51);
      float g=u*tau;
      float rise=bell(z);
      float column=uColumn*rise;
      float radius=(.16+.63*pow(1.-v,3.)+.12*v*v)*(.81+.19*sin(7.*g+v*5.-t*3.));
      float jet=N(vec2(5.*cos(g)+v*3.,v*12.-z*8.));
      p.xz=polar(g)*radius*(.37+.63*rise)+breeze*.087*v*v*z;
      p.y=.054+v*column*(.96+.12*ridge(g))+.16*v*(jet-.5);
      flow=vec2(u*19.,v*8.-z*8.);
      pInfo=vec4(z,v,jet,life(z));
    `,`
      float stream=V(flow);
      float top=smoothstep(.68,1.,pInfo.y);
      float crack=smoothstep(.12,.43,stream+.14*(1.-top)-.16*pInfo.x);
      float foam=suds(flow*1.63,.18+.41*top+.28*(1.-crack));
      col=material(facet(vec3(stream-.5,pInfo.z-.5,.04)),.34,foam,stream);
      alpha*=crack*.89;
    `,{defs:g,dimensions:k,geometry:{uColumn:u*.72}}),i&&f("clay flecks",{order:8,count:472*a,columns:1,rows:1},`
        float z=sat((cycle(t)-.23*a)*(.96+.76*e));
        float landed=smoothstep(.961,1.,z);
        p=arc(tau*b,z,.39+.8*d,c,t);
        velocity=arc(tau*b,z+.011,.39+.8*d,c,t)-p;
        p.xz+=vec2(.28*(f-.5),.44*(e-.5));
        p.y+=.12*bell(z)*sin(f*tau);
        float w=.017+.073*f*f;
        size=vec2(w*(1.+.87*landed),w*(1.+.62*c-.71*landed));
        velocity=mix(velocity,vec3(0.,1.,0.),landed);
        pInfo=vec4(z,d,f,smoothstep(.0,.13,z)*fadeOut(cycle(t)));
      `,`
        float theta=atan(q.y,q.x+.0001)+pInfo.x*11.+pInfo.y*6.;
        float d=length(q)-.71+.091*sin(theta*5.)+.056*cos(theta*3.);
        float aa=clamp(fwidth(d)*.68,.041,.49);
        float roll=exp(-19.*dot(q-vec2(-.19,.34),q-vec2(-.19,.34)));
        col=mix(deep*.37,tint*.91,sat(.44+.51*q.y+.27*pInfo.y))+.51*roll*light;
        alpha*=1.-smoothstep(-aa,aa,d);
      `,{defs:g,dimensions:k});let p=n.key;if(f("separating droplets",{order:8,count:(h?1240:3600)*a,columns:1,rows:1},`
      float age=cycle(t);
      float z=(age-a*.21)*(.91+.72*e);
      float g=b*tau;
      p=arc(g,z,d,c,t);
      velocity=(arc(g,z+.001,d,c,t)-p)*1000.;
      p+=vec3(c-.5,e-.5,f-.5)*(.051+.14*z);
      float w=.0041+.021*pow(f,4.)+.015*pow(f,22.);
      p.xz+=breeze*.053*z*z;
      size=vec2(w,w+.0036*length(velocity)*b);
      pInfo=vec4(z,c,b,life(z)*fadeOut(age)*(.49+.51*f));
    `,m+(v?"col=mix(deep*.47,tint, .36+.42*pInfo.y)+light*(gleam*.53+.21*rim);":""),{defs:g,dimensions:k}),r&&!h&&!o&&!v){let c=n.key;n.key=p,f("droplet wakes",{order:7,count:168*a,columns:1,rows:1},`
        float z=(cycle(t)-a*.21)*(.91+.72*e);
        float flight=(z-1.)*3.7;
        if(flight<=0.||flight>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
        p=arc(b*tau,1.,d,c,t);
        p.xz+=vec2(c-.5,f-.5)*.191+breeze*.053;
        p.xz+=q*(.043+.36*flight);
        p.y=.078;
        pInfo=vec4(flight,b,c,.87*life(flight)*fadeOut(cycle(t)));
      `,`
        float d=length(q)-.75;
        float ring=exp(-116.*d*d)+.38*exp(-86.*(d+.3)*(d+.3));
        col=mix(tint*.16,pearl(),sat(.54+q.y*.63))*sunColor;
        alpha*=ring;
      `,{defs:g,dimensions:k}),n.key=c}!h&&!v&&z(32,1.4,1.31,"pInfo.w*=life(phaseClock)*smoothstep(.075,.29,phaseClock);")}function Ss(e){let{recipe:t,density:o,draw:a,drop:s,mist:r,pool:n}=e,l=!!t.riverWave||!!t.magmaRiver,f=!!t.epicWave,m=l?.17:f?3.5:t.waveHeight??2.47,z=l?2.36:3.98,x={uTall:m,uWidth:z,uCrest:z*1.73},b=`
      vec3 sea(float x,float s,float t) {
        float height=uTall;
        float rise=smoothstep(.11,.84,s);
        float shape=.91+.065*cos(x*2.47-.53*t)+.043*sin(x*5.2+t*1.1);
        float ridge=smoothstep(.69,1.,s);
        float chop=N(vec2(x*4.3,s*13.-1.4*t))-.5;
        float curl=sin(clamp((s-.58)*7.5,0.,3.15));
        // The plunging lip crosses x=0 on phase .68. Its front travels
        // from the negative bank to the positive bank across one cycle.
        float phase=fract(phaseClock-.037*x+1.);
        float swell=.765+.235*cos(tau*(phase-.49));
        float plunge=smoothstep(.49,.68,phase)*(1.-smoothstep(.68,.95,phase));
        float bend=.07*sin(t+x*3.)+.047*cos(t*1.4-x*5.);
        float z=3.72-5.02*s+ridge*2.77+swell*.38+chop*.16*ridge;
        float falls=.18+.807*plunge;
        z+=rise*(.42*sin(tau*(phase-.38))+.62*plunge);
        float face=height*shape*swell*rise*(.56+.51*curl);
        float bank=1.-smoothstep(.46,1.04,abs(x)/uWidth);
        float y=.049+bank*face*(1.-falls*smoothstep(.81,.985,s));
        y+=.13*rise*chop*detail+.054*sin(20.*s-2.7*t)*smoothstep(.0,.3,s);
        z+=bend*rise+sin(x*1.46+t)*.36;
        ${l?`
          z=(.5-s)*7.6;
          y=.11+.035*sin(s*36.-t*3.)+.1*chop+.027*cos(x*5.+t);
          x+=.33*sin(t*.4+z*.76);
        `:""}
        vec2 shear=breeze*(.118*ridge*ridge+.017*rise);
        x+=shear.x;
        z+=shear.y;
        y+=ridge*.054*detail*sin(8.7*x-2.6*t+.6*chop);
        if(${O.splitWave}) {x=sign(x)*(.72+abs(x)*.95); y+=1.33*exp(-abs(x)*.91);}
        return vec3(x,y,z);
      }`;n(4.36,.74),a("breaking crest",{order:4,count:1,columns:108,rows:83},`
      p=sea(q.x*uWidth,v,t);
      flow=vec2(p.x*1.95,v*12.2-t*2.88);
      float front=fract(phaseClock-.037*p.x+1.);
      pInfo=vec4(v,q.x,smoothstep(.47,.68,front)*(1.-smoothstep(.68,.92,front)),1.);
    `,`
      float s=pInfo.x;
      float warp=FB(flow*.53+1.);
      vec2 m=flow+vec2(warp-.5,.11)*.69-breeze*t*.029;
      float n=V(m*2.4);
      float wash=V(m*4.6+warp*2.);
      float micro=N(m*29.3);
      float fine=FB(m*12.7-warp);
      vec2 ripple=vec2(n-.51,wash-.5)*.51+(fine-.5)*.18;
      vec3 normal=facet(vec3(ripple.x,(fine-.5)*.18,ripple.y));
      float white=V(m*1.84+wash);
      float line=smoothstep(.76,.97,s+(wash-.51)*.34);
      float fold=smoothstep(.61,.76,s+.22*warp);
      float broken=smoothstep(.42,.69,n*.38+wash*.38+fine*.18+micro*.06);
      float foam=sat(.87*line+.41*broken+smoothstep(.61,.79,white+(n-.45)*.26)+.24*fold-.27);
      ${l?"foam=.75*broken+smoothstep(.62,.84,white);":""}
      float ledge=abs(s-.823+.041*(n-.5)+.063*(wash-.5));
      float crest=(1.-smoothstep(.004,.053,ledge))*(.38+.51*fine);
      float sheet=suds(vec2(m.x*8.,m.y*3.67)+ripple+vec2(.18,-.21)*t,foam*.74+crest*.45+.29*pInfo.z*line);
      col=material(normal,.58-.33*n+.32*(1.-s),sheet,.37*n+.44*wash+.19*micro);
      col*=.57+.59*white;
      if(clearWater>.5){
        float depth=smoothstep(.1,.77,s);
        vec3 shallow=vec3(.024,.146,.168)*(.46+1.01*wash);
        col=mix(col,shallow,(1.-foam)*.42*depth);
        col+=pearl()*.095*pow(sat(.66+wash-.41*micro),5.)*foam;
      }
      col+=tint*.18*smoothstep(.54,.74,white)*fold;
      float mask=abs(pInfo.y)+.24*(warp-.5)+.1*(n-.5);
      alpha*=smoothstep(.0,.16,s)*smoothstep(.0,.055,1.-s+(wash-.5)*.09)*(1.-smoothstep(.64,1.,mask));
      alpha*=.89+.08*foam;
    `,{defs:b,geometry:x}),a("wind-borne spindrift",{order:7,count:(l?1100:4100)*o,columns:1,rows:1},`
      float z=fract(a+t*(.81+.69*e));
      float x=(b-.5)*uCrest;
      float s=${l?".08+.87*c":".73+.13*c"};
      p=sea(x,s,t);
      p.z+=z*(.13+1.25*d);
      p.xz+=z*z*breeze*.18+polar(c*tau)*z*.21;
      p.y+=bell(z)*(.074+${l?".16":".85"}*d)-z*z*${l?".06":"1.22"};
      velocity=vec3(.21*breeze.x*z,1.-2.*z,1.15*d);
      float w=.004+.012*f*f;
      size=vec2(w,w+.016*e);
      pInfo=vec4(z,d,e,life(z)*(1.-smoothstep(.3,.5,abs(b-.5))));
    `,s,{defs:b,geometry:x}),l||r(63,1.16,1.28,`
      float x=(a-.5)*5.8;
      float front=fract(phaseClock-.037*x+1.);
      float overturn=smoothstep(.47,.68,front)*(1.-smoothstep(.68,.93,front));
      p.x+=x;p.z+=1.65+.65*overturn;
      p.y+=.13+.28*overturn;pInfo.w*=.42+.91*overturn;`)}function Ts(e){let{recipe:t,mod:o,density:a,draw:s,drop:r,pool:n,rings:l}=e;o||n(3.48,.93),o&&t.sourceKind==="rain"?l(137*a,.36,"origin=vec2(c-.5,d-.5)*7.1;force=.32;"):o&&t.sourceKind==="waterfall"?l(17,1.6,"origin=vec2(2.42*(c-.5),.44+.4*b);force=.32;"):l(o?3:6,o?2.62:3.47,o?"force=.43;":"age=fract(t*.61-i);radius=.069+age*3.75;force=.76;"),!o&&t.rippleRebound&&s("droplet rebound",{order:7,count:465*a,columns:1,rows:1},`
        float z=fract(t*1.22-.061*b);
        vec2 off=polar(d*tau);
        p.xz=off*z*(.32+.81*b)+breeze*.014*z;
        p.y=.06+bell(z)*(.07+.51*c*c);
        velocity=vec3(off.x*.45,1.-2.*z,off.y*.45);
        size=vec2(.007+.009*e,.016+.018*f);
        pInfo.w=life(z);
      `,r)}function De(e,t,o,a){let s=e.geometry,r=s.instanceCount;if(r<2)return;if(!e.parent)throw Error("Attach the mesh before splitting its instance bands");let n=s.getAttribute(t),l=Array.from({length:r},(i,v)=>v);l.sort((i,v)=>n.getX(i)-n.getX(v));let f=Math.floor(r/2),m=new Uint8Array(r);for(let i=0;i<f;i++)m[l[i]]=1;let z=0,x=f;for(let i=0;i<r;i++)l[m[i]?z++:x++]=i;let b=e.clone(!1);b.geometry=s.clone(),b.material=e.material.clone(),b.material.uniforms={...e.material.uniforms},e.name=o,b.name=a;let h=Object.entries(s.attributes);function y(i,v,u){i.instanceCount=u-v;for(let[k,g]of h){if(!g.isInstancedBufferAttribute)continue;let p=g.itemSize,c=new g.array.constructor((u-v)*p),d=0;for(let M=v;M<u;M++){let w=l[M]*p;for(let q=0;q<p;q++)c[d++]=g.array[w+q]}i.setAttribute(k,new pt(c,p,g.normalized))}}y(s,0,f),y(b.geometry,f,r),e.parent.add(b)}function As(e,t,{recipe:o,lod:a,detailed:s,stream:r,rand:n}){let l=`
    uniform float phaseClock,azimuth,seconds,detail,code,extra,hot,clearWater,coverage;
    uniform sampler2D atlas;
    uniform vec3 deep,tint,light,sunColor;
    varying float elongation;
    uniform vec2 breeze;
    varying vec3 vWorld;
    varying vec2 uv0,flow;
    varying vec4 pInfo;
    const float tau=6.28318530718;
    float bell(float x){return max(0.,x*(1.-x)*4.);}
    ${Qt}
    ${Vo(s,!0)}
    float FB(vec2 m){
      ${s?"return .56*N(m)+.29*N(m*2.08+32.)+.15*N(m*4.29+78.);":"return .67*N(m)+.33*N(m*2.08+32.);"}
    }
    float life(float t){return smoothstep(0.,.04,t)*(1.-smoothstep(.72,1.,t));}
    float fadeOut(float t){return 1.-smoothstep(.75,1.,t);}
    vec3 pearl(){
      vec3 neutral=mix(vec3(.82,.93,1.),light,.29);
      return mix(mix(tint,light,.61),neutral,clearWater*.92);
    }
  `,f=`
    // Jittered bubble rims in flowing cells with derivative filtering.
    float suds(vec2 coord,float amount){
      ${s?`
        float seed=N(floor(coord)+17.);
        vec2 local=fract(coord)-.5+.19*vec2(seed-.5,fract(9.73*seed)-.5);
        float d=length(local)-mix(.11,.39,seed);
        float aa=clamp(.65*fwidth(d),.016,.26);
        float film=1.-smoothstep(.021,.042+aa,abs(d));
        float skin=smoothstep(-aa,aa,d);
        return amount*mix(1.,.34+.5*skin+.59*film,1.-smoothstep(.14,.46,aa));`:"return amount;"}
    }
    vec3 material(vec3 norm,float thickness,float bubbles,float grain) {
      vec3 cam=normalize(cameraPosition-vWorld);
      vec3 n=dot(norm,cam)<0.?-norm:norm;
      float cosine=sat(dot(n,cam));
      float fresnel=.02037+.97963*pow(1.-cosine,5.);
      vec3 reflection=reflect(-cam,n);
      vec3 transmitted=refract(-cam,n,.7502);
      vec3 key=normalize(vec3(-.44,.68,.59));
      float lit=.32+.49*sat(dot(n,key))+.24*sat(n.y);
      float keyDot=sat(dot(reflection,key));
      float rimKey=sat(dot(reflection,normalize(vec3(.54,.42,-.75))));
      float glare=pow(keyDot,142.)+pow(rimKey,210.)*.74;
      // Sky, mountain silhouette, low sun and reflected ground.
      float ridge=.081+.066*sin(reflection.x*16.+reflection.z*6.)+.042*(grain-.5);
      float horizon=smoothstep(ridge-.052,ridge+.063,reflection.y);
      vec3 sky=mix(vec3(.019,.046,.069),mix(vec3(.63,.82,1.),vec3(.075,.24,.49),sat(reflection.y)),horizon);
      sky+=vec3(.95,.74,.57)*pow(keyDot,14.)+vec3(.65,.83,1.)*pow(rimKey,22.);
      // Project a refracted ray through the local layer and integrate
      // wavelength-dependent attenuation. Short paths retain the caustic.
      float path=(.23+sat(thickness)*1.3)/max(.4,-dot(transmitted,n));
      vec3 ray=vWorld+transmitted*path;
      vec2 floorUV=ray.xz+ray.y*vec2(.34,.85)-breeze*seconds*.022;
      float rays=sin(floorUV.x*9.1+floorUV.y*5.2+seconds*1.41)+cos(floorUV.y*11.7-seconds*1.72+grain*3.1);
      float focus=exp(-7.3*abs(rays));
      vec3 pigment=mix(tint,vec3(.003,.32,.35)+tint*.14,clearWater*.7);
      vec3 transmittance=exp(-(vec3(2.18,1.48,1.26)-pigment*.88)*path);
      vec3 bed=(vec3(.15,.24,.27)+.56*pigment)*(.52+.51*grain+.79*focus);
      vec3 through=mix(deep*.24+pigment*.17,bed,transmittance);
      through+=pigment*(.05+.26*pow(sat(dot(-transmitted,key)*.5+.53),4.))*(.32+.68*grain);
      vec3 col=mix(through*(.29+1.24*lit),sky,.07+.9*fresnel);
      vec3 white=pearl()*(.56+.61*lit)*(.63+.52*grain);
      col=mix(col,white,sat(bubbles));
      col+=vec3(3.2,2.95,2.73)*glare*(1.-sat(bubbles));
      col*=mix(vec3(1.),sunColor,.83);
      vec3 lava=mix(deep*.24,tint*1.63,smoothstep(.22,.62,grain))*1.33;
      lava+=light*2.4*pow(sat(grain+bubbles*.58),5.);
      return mix(col,lava,hot);
    }
    vec3 facet(vec3 rip){
      vec3 n=cross(dFdx(vWorld),dFdy(vWorld));
      return normalize(n*inversesqrt(max(dot(n,n),1e-18))+rip+vec3(.00001));
    }
  `,m=`
    float edge(float x,float y){float w=max(fwidth(x)*.68,.003);return 1.-smoothstep(y-w,y+w,x);}
  `;return function(x,{order:b,count:h,columns:y,rows:i},v,u,{defs:k="",solid:g=!1,dimensions:p,geometry:c}={}){let d=c?Object.entries(c).map(([V,T])=>"#define "+V+" "+T.toFixed(3)+`
`).join(""):"",M=p?"uniform float "+Object.keys(p).join(",")+";":"",w=/\b(?:material|suds|facet)\s*\(/.test(u),q=Math.max(1,Math.round(h));y>16&&(y=Math.max(9,Math.round(y*a))),i>16&&(i=Math.max(8,Math.round(i*a)));let F=Bo(y,i),P=Math.imul(r.key^2654435769,2246822507)>>>0,[C,S]=ee(q,n);r.key=P,F.setAttribute("variationA",new pt(C,4)),F.setAttribute("variationB",new pt(S,4)),F.instanceCount=q;let $=bt({name:"Hydro · "+x,uniforms:t,transparent:!g,side:yt,depthWrite:g,toneMapped:!1,forceSinglePass:!0,chunks:["sat"],vertex:l+d+M+k+`
      attribute vec4 variationA,variationB;
      void main(){
        float a=variationA.x,b=variationA.y,c=variationA.z,d=variationA.w;
        float e=variationB.x,f=variationB.y,i=variationB.z,j=variationB.w;
        float t=seconds,u=position.x,v=position.y;
        vec2 q=position.xy*2.-1.;
        vec3 p=vec3(0.);
        uv0=q;flow=position.xy;
        pInfo=vec4(a,b,c,1.);
        vec2 size=vec2(0.);
        vec3 velocity=vec3(0.,1.,0.);
        ${v}
        elongation=sat(1.-size.x/max(size.y,.0001));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec2 dir=(modelViewMatrix*vec4(velocity,0.)).xy;
        dir/=max(length(dir),.00001);
        mv.xy+=mat2(dir.y,-dir.x,dir.x,dir.y)*(q*size)*length(modelViewMatrix[0].xyz);
        vWorld=(modelMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*mv;
      }`,fragment:l+M+(w?f:"")+(u.includes("edge(")?m:"")+`
      void main(){
        float t=seconds;
        vec2 q=uv0;
        float alpha=pInfo.w;
        vec3 col=pearl();
        ${u}
        if(alpha<.002) discard;
        gl_FragColor=vec4(max(col,vec3(0.)),sat(alpha));
      }`});p&&te($,p);let A=new dt(F,$);A.name="Hydro · "+x,A.renderOrder=b,A.frustumCulled=!1,e.add(A),o.splitParts&&x==="drifting flakes"&&De(A,"variationB","Fine snow","Large flakes")}}var ur=new Map(Object.entries({rain:e=>lo(e,!1),snow:e=>lo(e,!0),waterfall:ks,splash:qs,fountain:Ms,wave:Ss,ripple:Ts}));function Fs(e,t){let{kind:o,id:a,seed:s,colors:r,density:n=1,turbulence:l=1,mod:f=!1,quality:m="auto"}=t,z=n*(m==="eco"?.72:m==="ultra"?1.22:1),x=Math.min(3,Math.max(0,t.lod|0)),b=(m==="eco"?.78:m==="ultra"?1.21:1)*[1,.86,.75,.56][x],h=m!=="eco"&&x<2,y={day:[1.06,1.05,1],night:[.27,.48,.83],dusk:[1.14,.79,.69],studio:[.85,.94,1]}[t.mood]||[1,1,1],i=ho(Math.imul(a+17,2654435761)^(s|0)),v=i.next,u=oe(v,256,255),k=!!t.moltenFluid,g=!!t.clearWater,p=P=>({value:P}),c={phaseClock:p(0),azimuth:p((s??a)*.71%(Math.PI*2)),sunColor:p(new wt(...y)),seconds:p(0),breeze:p(new ut),atlas:p(u),detail:p(l),deep:p(new Z(r[0])),tint:p(new Z(r[1])),light:p(new Z(r[2])),hot:p(k?1:0),clearWater:p(g?1:0),code:p(a),extra:p(f?1:0),coverage:p(z)},d=P=>p(+P.toFixed(3)),M=As(e,c,{recipe:t,lod:b,detailed:h,stream:i,rand:v});function w(P,C,S,$="",A={}){M("skimming spray",{order:8,count:P*z,columns:1,rows:1},`
      float age=fract(a+t*(.57+.32*c));
      vec2 dir0=polar(tau*b);
      p.xz=dir0*(.33+age*(.78+e))*uRadius+breeze*age*age*.24;
      p.y=.12+age*(.23+1.24*f)*uHeight;
      size=vec2(.4+.98*age,.46+.73*age)*(.65+.57*d);
      p.xz+=.18*polar(tau*c+.39*t)*bell(age)*detail;
      pInfo.w=.38*life(age)*(.49+.51*f)*inversesqrt(max(1.,coverage));
      velocity.xy=polar(b*tau+t*(d-.5));
      flow=vec2(b,d);
      ${$}
    `,gr,{dimensions:{uRadius:d(C),uHeight:d(S),...A}})}function q(P,C,S=!1){M("runoff & reflections",{order:1,count:1,columns:56,rows:56},`
      p.xz=q*uExtent;
      flow=p.xz;
      float r=length(p.xz);
      p.y=.042+.04*sin(r*15.-t*6.)*exp(-r*.53)+.013*cos(p.x*7.+p.z*3.-t*1.9);
      p.y+=.012*(V(p.xz*4.+.72*t)-.5);
    `,`
      float r=length(q);
      vec2 m=flow*vec2(2.1,4.8)-breeze*t*.042;
      float d=length(flow);
      float sc=FB(m*.43+4.)-.5;
      float rim=r+sc*.31+.062*N(m*2.);
      vec2 front=normalize(flow+.001)*sin(d*16.-t*6.+1.9*sc);
      float rough=V(m+front*.17+vec2(.33,-.74)*t);
      float wet=FB(m*4.-vec2(.14,.28)*t);
      vec2 warp=vec2(rough-.5,wet-.5)*vec2(.21,.33);
      vec3 up=normalize(vec3(warp.x+.057*front.x,1.,warp.y+.116*front.y));
      float foam=smoothstep(.55,.82,.39*rough+.61*wet+.17*exp(-d*d*.46));
      float strand=abs(rim-.825+.061*(wet-.5));
      float edgeFoam=(1.-smoothstep(.0,.076,strand))*(.36+.72*rough);
      float inside=1.-smoothstep(.74,.97,rim);
      float froth=suds(flow*9.7+.17*front+warp+vec2(.42,.18)*t,.66*foam+edgeFoam);
      col=material(up,.32+.44*inside,${S?".11":"1."}*froth,rough);
      col+=pearl()*.083*smoothstep(.42,.64,wet)*(1.-smoothstep(.64,.74,wet));
      col*=mix(vec3(1.),vec3(.59,.71,.76),clearWater*(1.-sat(froth)));
      if(${O.muddySplash}){
        col=mix(deep*.24,tint*.42,sat(.16+.51*wet+.25*rough));
        col+=light*.15*pow(sat(rough+.24*foam),5.);
        inside*=.52+.46*rough;
      }
      alpha*=inside*${C.toFixed(3)};
    `,{geometry:{uExtent:P}})}function F(P,C,S=""){M("capillary waves",{order:3,count:P,columns:1,rows:1},`
      float age=fract(a+t*(.58+.21*b));
      float radius=(.18+age*uReach);
      vec2 origin=vec2(0.);
      float force=.94;
      ${S}
      p.xz=origin+q*radius;
      p.y=.059+.004*b;
      pInfo=vec4(age,b,c,force*life(age));
    `,`
      float r=length(q);
      vec2 m=(vWorld.xz-breeze*t*.024);
      float n=FB(7.5*m)-.5;
      float age=pInfo.x;
      float wav=r+.018*n*detail;
      float center=wav-.77;
      float taper=exp(-106.*center*center);
      float w=sin(center*64.+n*.42);
      float breakage=.34+.65*FB(m*4.+.11*t);
      float hi=smoothstep(-.14,.86,w)*taper;
      float spec=pow(sat(hi*1.3),2.);
      float lens=pow(sat(.47+.57*w),2.);
      col=mix(tint*.054,pearl(),lens)*sunColor;
      col+=light*.53*spec*breakage;
      alpha*=breakage*(.28*taper+hi*.67);
    `,{dimensions:{uReach:d(C)}})}return ur.get(o)?.({recipe:t,mod:f,density:z,stream:i,hot:k,draw:M,drop:vr,mist:w,pool:q,rings:F,level:x,dimension:d,detailed:h}),(P,C=0,S=0)=>{c.seconds.value=P;let $=P/(t.duration||4);c.phaseClock.value=t.loop?$%1:Math.min(1,$),c.breeze.value.set(C,S)}}var vr=`
    // Signed distance to an elongated droplet with a tapering tail.
    float stretch=elongation;
    vec2 local=q;
    local.x+=stretch*(pInfo.y-.5)*.24*(1.-q.y*q.y);
    local.y-=.075*stretch;
    local.x*=1.+stretch*(.21-.48*local.y);
    float sdf=length(local)-(.845-.041*stretch);
    float aa=clamp(fwidth(sdf)*.59,.035,.68);
    float coverageMask=1.-smoothstep(-aa,aa,sdf);
    vec2 lens=local*1.16;
    float height=sqrt(max(0.,1.-dot(lens,lens)));
    float rim=pow(1.-height,2.4);
    vec2 glint=lens-vec2(-.29,.35);
    vec2 caustic=lens-vec2(.28,-.43);
    float gleam=exp(-dot(glint,glint)*16.)+exp(-dot(caustic,caustic)*9.)*.58;
    vec3 lensColor=mix(tint*.24,pearl(),.25+.42*pInfo.y+.31*rim);
    lensColor+=pearl()*(gleam*2.65+.54*rim+.09*stretch);
    col=mix(lensColor*mix(sunColor,vec3(1.),.43),tint*1.53+light*(.67*pInfo.z+gleam),hot);
    alpha*=coverageMask*(.57+.29*height+.35*rim+.22*gleam);
  `,gr=`
    float r2=dot(q,q);
    if(r2>=1.||alpha<.004)discard;
    vec2 m=q*vec2(1.7,2.1)+flow*37.-vec2(.13,.41)*t;
    float curl=FB(m*1.51+vec2(.29*t,12.));
    float vapor=V(m+vec2(curl,1.-curl)*1.8);
    float body=smoothstep(.18,.84,vapor+.17-.52*r2);
    float edgeLight=pow(sat(.47+curl-.51*vapor),4.);
    col=mix(pearl()*.51,light,.39*vapor+.38*edgeLight);
    col=mix(col,tint*.74,hot);
    col*=mix(sunColor,vec3(1.),.37+.63*hot);
    alpha*=body*sat(1.-r2)*.61;
  `;var{sin:Ut,cos:Ot,sqrt:xr,min:Ps,max:he,floor:ro,exp:$s,PI:yr}=Math,We=2*yr;function ue({group:e,recipe:t,seed:o,density:a,turbulence:s,mod:r,natural:n,lod:l,detail:f,rand:m,steps:z,mesh:x},b,h=e){let y=b==="filaments"||b==="rim"||r,i=b==="filaments",v=b==="rim",u=b==="skip",k=v?6:i?5:b==="fork"?3:1,g=v||i?l>1?16:32:l>1?64:128,p=Math.floor((y?4:b==="fork"?8:18)*(.6+a*.51)*(n?.59:1)*(l>1?.49:1)),c=l>1?1:y?2:n?3:4,d=k*(g+1+p*(33+c*13)+12)*(f?2:1),M=new Vt,w=new Float32Array(d*6),q=new Float32Array(d*6),F=new Float32Array(d*8),P=d>32767?new Uint32Array(d*6):new Uint16Array(d*6),C=[["position",w,3],["axisL",q,3],["strengthL",F,4]];for(let[J,_,W]of C)M.setAttribute(J,new ie(_,W).setUsage(Dt));M.setIndex(new ie(P,1).setUsage(Dt)),x(h,M,`
      attribute vec3 axisL;
      attribute vec4 strengthL;
      void main(){
        vec3 v=position;
        float z=salt+strengthL.w+clockS*11.;
        v.x+=disorder*.009*sin(z+v.y*6.1+v.x*3.2);
        v.z+=disorder*.014*cos(z+v.y*4.8);
        v.xz+=breeze*.022*max(v.y,0.);
        vec4 mv=modelViewMatrix*vec4(v,1.);
        vec2 tangent=normalize((mat3(modelViewMatrix)*axisL).xy+vec2(.0001));
        vec2 norm=vec2(-tangent.y,tangent.x);
        float spread=abs(strengthL.x);
        mv.xy+=norm*length(modelViewMatrix[0].xyz)*strengthL.x;
        gl_Position=projectionMatrix*mv;
        q=vec2(sign(strengthL.x),strengthL.y);
        dataS=vec3(spread,strengthL.z,strengthL.w);
      }`,`
        float aa=clamp(.065+.49*fwidth(q.x),.1,.61);
        float x=abs(q.x);
        float phaseT=q.y*67.-clockS*11.+dataS.z;
        float flicker=sin(phaseT)*.63+.37*cos(phaseT*2.37);
        float vein=abs(q.x-(.29+.082*flicker)*sin(q.y*13.+dataS.z));
        float peel=exp(-vein/(.027+.48*aa))*max(.0,flicker)*.47;
        float fil=exp(-x*16.);
        float glow=exp(-x*4.1);
        float head=exp(-x*x/(aa*aa));
        float v=(.30*glow+1.15*head+.26*fil+peel)*(1.-smoothstep(.78,1.,x));
        float kink=.87+.13*sin(q.y*13.+t*13.4+dataS.z);
        col=(tint*.9+high*.1)*(.68+glow*1.3)+mix(high,vec3(1.),.52)*(head*3.71+fil)+tint*peel*3.;
        alpha=v*dataS.y*kink*powerS*min(1.0,.62*sqrt(.18/aa)+.36);
      `,{order:8});let S=-1,$=!1,A,V,T,j=.48+.68*s,B=()=>T()*2-1,I=J=>Array.from({length:J+1},()=>[0,0,0]),L=I(g),D=I(32),H=I(8),U=f?I(2*he(g,32)):null,X=(J,_,W,Q)=>{let G=W.length-1;W[0]=J,W[G]=_;for(let R=G/2;R>=1;R/=2){for(let K=R;K<G;K+=R*2){let Y=W[K-R],vt=W[K+R],ft=W[K];ft[0]=(Y[0]+vt[0])*.5+B()*Q,ft[1]=(Y[1]+vt[1])*.5+B()*Q*.72,ft[2]=(Y[2]+vt[2])*.5+B()*Q}Q*=.593}return W};function rt(J,_){let W=U&&J.length>12?2*J.length-1:J.length;return Array.from({length:W},(Q,G)=>{let R=G/(W-1),K=_?1-R*.92:1-.24*Ot(We*R);return{age:R,k:K,radius:xr(K)}})}let nt=rt(L,i),ct=rt(D,!0),at=rt(H,!0),et=(J,_,W,Q,G)=>{let R=U&&J.length>12?U:J,K=R===J?J.length:J.length*2-1;if(R!==J){R[0]=J[0];for(let Y=1;Y<J.length;Y++){let vt=J[he(0,Y-2)],ft=J[Y-1],zt=J[Y],St=J[Ps(J.length-1,Y+1)],Lt=R[2*Y-1];Lt[0]=(9*(ft[0]+zt[0])-vt[0]-St[0])*.0625,Lt[1]=(9*(ft[1]+zt[1])-vt[1]-St[1])*.0625,Lt[2]=(9*(ft[2]+zt[2])-vt[2]-St[2])*.0625,R[2*Y]=zt}}for(let Y=0;Y<K;Y++){let vt=R[Y],ft=R[he(0,Y-1)],zt=R[Ps(K-1,Y+1)],{age:St,k:Lt,radius:xe}=Q[Y],ye=R!==J&&Y%2===1,co=.011+(.77+.39*(ye?.5:T()))*_*xe*(n?.72:1),el=W*Lt*(.75+.47*(ye?.5:T()));if(Y>0&&!$){let Et=V*2-2;P[A++]=Et,P[A++]=Et+1,P[A++]=Et+2,P[A++]=Et+2,P[A++]=Et+1,P[A++]=Et+3}let Pt=6*V,Gt=8*V;w[Pt]=w[Pt+3]=vt[0],w[Pt+1]=w[Pt+4]=vt[1],w[Pt+2]=w[Pt+5]=vt[2],q[Pt]=q[Pt+3]=zt[0]-ft[0],q[Pt+1]=q[Pt+4]=zt[1]-ft[1],q[Pt+2]=q[Pt+5]=zt[2]-ft[2],F[Gt]=-co,F[Gt+4]=co,F[Gt+1]=F[Gt+5]=St,F[Gt+2]=F[Gt+6]=el,F[Gt+3]=F[Gt+7]=G,V++}},mt=[0,0,0],xt=[0,0,0];function ot(J,_,W){for(let Q=0;Q<p;Q++){let G=J[1+ro(T()*(g-1))],R=(.46+.88*T())*(v?.19:i?.42:1.68),K=We*T();mt[0]=G[0]+R*Ot(K),mt[1]=G[1]+R*(u?B():-.28-.94*T()),mt[2]=G[2]+R*Ut(K),!v&&!i&&(mt[1]=he(.013,mt[1]));let Y=X(G,mt,D,.182*R*j);et(Y,_*(.31+.32*T()),.37+.53*T(),ct,W);for(let vt=0;vt<c;vt++){let ft=Y[2+ro(26*T())];xt[0]=ft[0]+R*.42*B(),xt[1]=ft[1]-R*.49*T(),xt[2]=ft[2]+R*.28*B(),!v&&!i&&(xt[1]=he(.013,xt[1])),et(X(ft,xt,H,.068*R*j),_*.27,.18+.44*T(),at,W)}}}let ht=Object.values(M.attributes);function Mt(J){A=0,V=0;for(let _=0;_<k;_++){T=m(Math.imul(J,7919)+Math.imul(o,6907)+Math.imul(_,2857)>>>0);let W=[B()*.57,8.35,.2],Q=[0,.03,0],G=.136,R=.59,K=We*(_+T())/k;if(i){let ft=.86+.44*T(),zt=.83*B();W=[Ot(K)*ft,zt,Ut(K)*ft],Q=[Ot(K+.32)*2.16,zt+B()*.9,Ut(K+.32)*2.16],R=.18,G=.057}else if(v){let ft=K+.39+.64*T();W=[Ot(K),Ut(K),.04],Q=[Ot(ft),Ut(ft),.04],R=.079,G=.027}else u?(W=[-3.68,2.1,0],Q=[3.68,2.1,0],R=.64,G=.102):b==="fork"?(W=[Ut(K)*4.4,6.6,Ot(K)*4.4],Q=t.ringedBolt?[Ot(K)*1.6,.01,Ut(K)*1.6]:[0,.03,0],G=.087):b==="body"?(W=[.04,3.8,0],Q=[0,.12,0],G=.067,R=.43):t.smoothBolt&&(R=.27);y&&!v&&!i&&(G*=.56);let Y=X(W,Q,L,R*j),vt=T()*We;et(Y,G,y?.72:1.04,nt,vt),ot(Y,G,vt)}for(let _ of ht)_.clearUpdateRanges(),_.addUpdateRange(0,V*2*_.itemSize),_.needsUpdate=!0;$||(M.index.clearUpdateRanges(),M.index.addUpdateRange(0,A),M.index.needsUpdate=!0,M.setDrawRange(0,A),$=!0)}z.push(J=>{let _=ro(J*(v?7.1:i?5.8:3.85)+o*.013);S!==_&&(Mt(_),S=_)})}function Cs(e){let{group:t,recipe:o,seed:a,mod:s,steps:r,base:n,assembly:l,flare:f,contact:m,motes:z}=e,x=!!o.horizontalBolt||!!o.horizontalArc,b=!!o.aroundBolt,h=b?l():t;b&&(h.position.y=2.26),ue(e,b?"filaments":x?"skip":o.forkBolt?"fork":s||o.bodyBolt?"body":"stroke",h),!x&&!b?(m(3.75,s?.52:1.32),f(0,.15,0,3.25,{intensity:s?.5:1.93,streak:.74}),s||z(t,"hit",320,2.85)):x&&(f(-3.61,2.1,0,2.12,{intensity:1,streak:.55}),f(3.61,2.1,0,2.13,{intensity:1.14,streak:.55})),r.push(y=>{let i=((y*3.85+a*.013)%1+1)%1,v=.48+.35*$s(-i*5)+.35*$s(-Math.abs(i-.37)*23)+.12*Ot(y*5.7);n.powerS.value=(s?.72:1.04)*v})}var{sin:ve,cos:wr,min:br,PI:zr}=Math;function Vs(e){let{recipe:t,natural:o,lod:a,detail:s,smooth:r,steps:n,uniform:l,base:f,mesh:m,assembly:z,flare:x,contact:b,motes:h}=e,y=!!t.horizontalGate,i=!!t.slitGate,v=!!t.voidGate,u=z(),k=i?.355:y?2.36:1.72,g=y?2.36:2.28;if(u.position.y=y?.09:2.28,u.rotation.x=y?-zr*.5:-.04,t.tiltedGate&&(u.rotation.z=-.42),m(u,new E(3.52,3.52),`
      void main(){
        q=position.xy;
        mat3 m=mat3(modelViewMatrix);
        vec3 eye=normalize(-modelViewMatrix[3].xyz);
        dataS=vec3(dot(eye,normalize(m[0])),dot(eye,normalize(m[1])),dot(eye,normalize(m[2])));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,`
      float r=length(q);
      if(r>1.75)discard;
      vec2 p=q;
      float instability=.5+.5*disorder;
      p.x+=fracture*.2*(fb(vec2(q.y*4.,t*.74))-.5);
      p-=dataS.xy*(.27*max(.0,1.-r));
      p.x-=breeze.x*.006*q.y;
      float d=length(p);

      vec2 offset=vec2(salt,-t*.54);
      vec2 root=turn(1.7*d-.42*t)*p;
      if(softS>.5){
        root=turn(.39*d-.13*t)*p;
        root-=breeze*.009*d;
        d+=.36*(fb(root*2.9+offset*.38)-.5);
      }
      float broad=fb(root*2.7+offset*.57);
      vec2 shear=turn(3.4*d-.49*t-.96*broad)*p;
      float rag=fb(shear*7.9+offset);
      float spall=fb(shear*27.+broad*5.+offset);
      float ring=d-1.+(.135*(broad-.5)+.095*(rag-.5)+.038*(spall-.5))*instability;
      vec3 hot=mix(tint,high,.4);
      float px=clamp(.54*fwidth(ring),.009,.071);
      float edge=exp(-abs(ring)/max(.0156,px))*min(1.,.018/px);
      float shine=ridge(ring,9.);
      float s=rag*.67+spall*.33;
      float lace=ridge(ring+.04*(rag-.5)+.022*(spall-.5),163.);
      float thread=ridge(ring-.22*(rag-.51)+.058*(spall-.5),104.);
      float filament=lace+.59*thread+.38*ridge(ring+.18*(broad-.44)-.32*(rag-.5),142.);
      float pulses=(.45+.94*smoothstep(.22,.74,spall))*(1.-.68*softS);
      float burning=(.15+1.85*pow(rag,3.))*shine;
      float glow=(.29+1.46*smoothstep(.29,.83,s))*ridge(ring,4.7);
      vec3 edgeLight=(tint*2.3+low*.39)*burning+tint*.36*glow;
      edgeLight+=hot*edge*pulses*1.35+high*filament*3.62*pulses;
      ${s?`
      // Refracted inner seam. Angular transport moves the caustic separately
      // from the slower sheath and the distant image inside the aperture.
      float caustic=fb(turn(t*.51-d*1.42)*p*vec2(24.,18.)+spall*1.67);
      float crest=ring+.068+.063*(caustic-.5);
      float causticRim=exp(-abs(crest)/px)*sat(.95-2.*abs(rag-.47));
      edgeLight+=high*causticRim*(.57+spall*.64)+tint*ridge(crest,21.)*.41;
      `:""}
      vec3 vapor=(low*.63+tint*.47)*pow(sat(1.42*(s-.17)),2.)*ridge(ring,2.1);
      vec3 interior=low*.011;
      if(ring<.09&&realmCode>.5){
        vec2 view=dataS.xy/max(.33,abs(dataS.z));
        vec2 uv=q*vec2(.89,1.12)+.018*(rag-.5);
        interior=otherWorld(uv,view,t,low,tint,high);
      }else if(ring<.09){
        float dist=log(d+.065);
        vec2 warp=turn(2.42*dist-.6*t+1.12*rag)*p/(.39+d*.73);
        float fine=fb(warp*10.4+offset*.74+spall*.25);
        float fold=fb(warp*5.7+fine*.91+turn(1.18*t)*vec2(.6,.0));
        float ridges=pow(1.-abs(2.*fold-1.),8.);
        float layer=pow(.5+.5*cos(dist*24.-t*3.+rag*10.+fine*7.),2.);
        float flux=.08+.67*pow(fold,2.)+.21*layer+.16*ridges;
        float mist=fb(warp*26.-t*.31);
        float stars=smoothstep(.78,.97,sample2(warp*173.));
        interior+=(low*.6+tint*.32)*flux*flux;
        interior+=(tint*.34+high*.085)*flux*mist*layer*layer;
        interior+=high*stars*pow(mist,4.);
        interior*=smoothstep(.0,.56,d);
        interior*=1.-voidGate*.92;
        interior+=mirrorGate*mix(tint,high,fold)*(.13+.3*p.y+.4*flux);
      }
      float thickness=sat((s-.33)*3.1+1.64*glow);
      float edgeFall=smoothstep(.12,.67,ring);
      col=interior+powerS*(edgeLight+vapor*thickness+high*.073*ridge(ring+.2,6.)*s*s);
      alpha=max(1.-smoothstep(-.02,.08,ring),sat(thickness*ridge(max(.0,ring),3.7)+filament+glow))*(1.-edgeFall);
      if(softS>.5){
        float layer=fb(root*5.7+rag*1.14-vec2(.073*t,t*.41));
        float mist=pow(sat(.12+layer+spall*.33),2.);
        vec3 vaporColor=mix(low*.27,tint*1.42,mist);
        col=col*.51+vaporColor*mist*ridge(ring,3.27);
        alpha=max(.71*alpha,1.-smoothstep(-.62,.54,ring-.21*mist));
      }
    `,{order:4,noisy:!0,add:!1,params:{realmCode:l(t.realm??(v?3:2)),realmDepth:l(t.depth??1),fracture:l(+i),voidGate:l(+v),mirrorGate:l(+!!t.mirrorGate)},functions:"uniform float fracture,voidGate,mirrorGate;"+Ko(a)}),!y&&!o&&!t.noRimGate&&ue(e,"rim",u),h(u,"gate",i?360:800,1),!y){if(!o&&a<2)for(let p of[.12,2.62,4.83,5.67])x(wr(p),ve(p),.038,.78,{intensity:.74,streak:.28,parent:u});x(0,.14,.08,2.32,{intensity:1.51,streak:.64})}b(3.5,.79),n.push((p,c,d)=>{let M=(p*.284+.19)%1,w=t.pulseGate?.02+.98*r(4.4*M)*(1-r((M-.76)*4.15)):1+.014*ve(p*2.37);u.scale.set((t.aperture??1)*k*w,g*(i?.49+.51*w:w),br(k,g)),u.rotation.y=y?0:.095*ve(p*.71),u.rotation.z=(t.tiltedGate?-.42:0)+c*.006,f.powerS.value=(t.flickerGate?.82+.29*ve(p*13.4):1)*(.92+.104*ve(p*3.73))})}var{sin:Ht,cos:kr,max:Mr,pow:qr,PI:Sr}=Math,Tr=2*Sr;function js(e){let{recipe:t,natural:o,detail:a,smooth:s,steps:r,uniform:n,base:l,mesh:f,assembly:m,flare:z,contact:x,motes:b}=e,h=!!t.darkOrb,y=!!t.fluidOrb,i=!!t.stoneOrb,v=!!t.fireOrb,u=!!t.orbitMoons,k=h?1.26:y?1.6:i?1.39:t.smallOrb?.55:1.12,g=m();g.position.y=i?k:2.43;let p=h&&t.blackHoleOrb?2.82:1.77;f(g,new E(p*2,p*2),`
      void main(){
        q=position.xy;
        vec4 mv=modelViewMatrix[3];
        mv.xy+=vec2(length(modelViewMatrix[0].xyz),length(modelViewMatrix[1].xyz))*position.xy;
        dataS=normalize(vec3(modelViewMatrix[0].z,modelViewMatrix[1].z,modelViewMatrix[2].z));
        gl_Position=projectionMatrix*mv;
      }`,`
      float r=length(q);
      if(r>limit)discard;
      vec2 p=q;

      if(heartS>0.)p.y-=.53*sqrt(abs(p.x));
      vec2 uv=turn(t*.43)*p*vec2(1.,1.-.33*heartS);
      float z=sqrt(max(0.,1.-min(r*r,1.)));
      vec3 n=vec3(uv,z);
      vec3 angle=vec3(dataS.xy*.52,0.);
      vec3 f=n*2.17+angle+vec3(salt,t*.44,-t*.84);
      float a=clouds(f);
      float b=clouds(f*2.11+a*1.7+vec3(0.,-.63*t,.18*t));
      float warp=(a-.51)*.17+(b-.46)*.056;
      float d=length(p)-1.+warp*disorder;
      float inner=1.-smoothstep(-.042,.045,d);
      float shell=ridge(d,34.);
      float fringe=ridge(d,7.5);
      vec3 hot=mix(tint,high,.53);
      vec3 fieldColor=low*.13;
      float rim=pow(1.-z,2.);
      float tendrils=.0;
      if(d<.4){
        vec2 swirl=turn(2.*z+2.6*b+.46*t)*p;
        float wisps=fb(swirl*6.2+vec2(.0,t*.32));
        float c=fb(swirl*13.3+vec2(-1.6*t,a*3.5));
        float streak=abs(a*1.17+.28*b+.32*wisps-.85);
        float web=ridge(streak,47.)+ridge(c+.31*b-.65,52.)*.3;
        float corona=shell*(.52+.83*c)+.62*fringe*wisps;
        float stormy=sat(.49*a+.42*b+.29*wisps);
        ${a?`
        float shellNoise=sample3(f*7.37+vec3(wisps*2.2,b*2.36,t));
        float ridged=ridge(shellNoise*.27+.73*wisps-.49,42.);
        web+=.32*ridged;
        corona+=.48*ridged*fringe;
        `:""}
        tendrils=web*fringe;
        vec3 plasma=low*.5*stormy+tint*(stormy*stormy+.21*web*web);
        plasma+=high*.16*web*web*wisps+tint*.29*wisps*wisps;
        vec3 core=high*exp(-r*4.2)*(1.1+2.35*stormy);
        fieldColor=plasma+core;
        if(fluid>.5||stone>.5){
          vec3 normalS=normalize(vec3(p,z)+vec3(a,b,c)*.23-.13);
          vec3 spec=normalize(vec3(-.43,.57,.67));
          float lens=pow(max(0.,dot(normalS,spec)),73.);
          float horizon=smoothstep(-.12,.03,normalS.y+b*.21-.1);
          float lines=ridge(b+.19*c-.62,43.);
          fieldColor=mix(low*.27,tint*.37,horizon)*(.17+.86*stormy);
          fieldColor+=high*(1.68*lens+.45*rim+.31*lines*lines);
          if(stone>.5){
            float rough=fb(p*58.+vec2(a,b)*3.);
            float facing=sat(dot(normalS,spec));
            fieldColor=mix(low,tint,sat(rough*1.3-.18))*(.13+facing*.88)*(.54+b-.53*lines);
          }
        }
        if(dark>.5)fieldColor=low*.03;
        if(eye>.5){
          float rad=length(p*vec2(2.8,.87));
          float iris=fb(vec2(atan(p.y,p.x+.0001)*29.,r*3.+t*.67));
          fieldColor=mix(vec3(.002),tint*iris+high*pow(iris,5.),smoothstep(.53,.59,rad));
        }
        float roughness=1.-.91*stone-.54*fluid;
        fieldColor*=inner;
        fieldColor+=hot*1.36*corona*roughness+high*1.47*web*fringe*roughness;
        fieldColor+=mix(tint,high,.32)*1.46*ridge(d-.1*(c-.57),88.)*roughness;
      }
      if(softS>.5&&dark<.5&&eye<.5){
        vec3 normalS=normalize(vec3(p,z)+vec3(a,b,a)*.22-.14);
        float diffuse=sat(dot(normalS,normalize(vec3(-.57,.79,.32))));
        float grain=fb(14.*uv+2.6*b+.38*t);
        vec3 body=mix(low,tint,sat(.14+grain*diffuse*1.23));
        fieldColor=mix(fieldColor,body*inner*(.29+1.6*grain),.51);
        fieldColor+=hot*pow(diffuse,42.)*.52;
      }
      col=fieldColor*powerS;
      alpha=max(inner*(1.-.39*fluid),sat(shell+fringe+tendrils));
      if(blackHole>.5){
        vec2 v=turn(-.21)*p;
        v.y+=.21*exp(-3.*abs(v.x))+.035*b;
        v.y+=.27*exp(-2.*abs(r-1.));
        float u=length(v*vec2(.62,2.83));
        float flow=fb(vec2(u*15.-t*1.3,atan(v.y,v.x+.0001)*1.75+t*.57));
        float disk=pow(flow+.13,3.)*ridge(.98-u,2.25)*smoothstep(.42,.9,r);
        disk+=ridge(v.y-.03*flow,36.)*(.34+.42*flow);
        vec3 diskC=mix(tint,high,sat(disk*.95));
        col+=diskC*disk*3.1+high*.61*pow(disk,3.);
        alpha=max(alpha,sat(disk*2.));
      }
      alpha*=1.-smoothstep(limit-.26,limit,r);
    `,{add:!1,noisy:!0,params:{dark:n(+h),fluid:n(+y),stone:n(+i),heartS:n(+!!t.heartOrb),eye:n(+!!t.eyeOrb),blackHole:n(+!!t.blackHoleOrb),limit:n(p)},functions:"uniform float dark,fluid,stone,heartS,eye,blackHole,limit;"}),i||(b(g,"corona",v?456:335,1),!y&&!h&&!o&&z(0,0,0,2.74,{intensity:.65,streak:.59,parent:g}),v&&!t.noOrbFilaments&&ue(e,"filaments",g));let c=[];if(u){let d=m();for(let M=0;M<5;M++)c.push(z(0,0,0,1.42,{intensity:1.5,streak:.29,parent:d}))}x(2.7,.62),r.push((d,M,w)=>{let q=d*.41%1,F=t.collapsingOrb?.16+.84*(1-s(q*1.18)):t.growingOrb?.51+.46*q:t.heartOrb?.95+.14*qr(Mr(0,Ht(d*6)),4):1+.026*Ht(2.7*d);g.scale.setScalar(k*F),g.position.y=i?k*F:2.32+.14*Ht(d*1.1),g.position.x=i?(q-.5)*5.3:M*.029,g.position.z=w*.028,l.powerS.value=t.flickerOrb?.66+.27*Ht(d*8.6):.96+.054*Ht(d*3.46)}),c.forEach((d,M)=>r.push(w=>{let q=w*1.36+Tr*M/5,F=t.fastOrb?(w*.43+M/5)%1:1;d.position.set(2*kr(q)*F,g.position.y+Ht(q*2.5+.43*w)*.92,Ht(q)*2*F)}))}var{sin:_e,pow:Ar}=Math;function io(e){let{group:t,recipe:o,mod:a,laser:s,detail:r,steps:n,uniform:l,base:f,mesh:m,assembly:z,flare:x,contact:b,motes:h}=e,y=!s&&!!o.ambientBeam,i=!!o.slenderBeam,v=!!o.prismLaser,u=o.beamColumns??(y?4:v?3:1),k=y?1.39:a?.98:s?i?.4:o.wideLaser?1.34:.84:i?.59:u>1?.91:1.52;for(let g=0;g<u;g++){let p=g-.5*(u-1),c=new wt,d=new wt,M=new wt;s?(d.set(-3.48,2.1,0),M.set(3.48,2.12+p*1.52,.04),o.twinBeam&&(d.y+=p*.74),o.highStrike&&(M.y+=1.84),o.lowLaserEnd&&(M.y=.21)):(d.set(1.33*p,.01,u===1?0:1.14*_e(g*.94)),M.copy(d),M.y=y?10:8,y&&(M.x-=2.38));let w=z(),q=d.clone();c.copy(M).sub(d);let F=v?[new Z("#ff3d38"),new Z("#45f897"),new Z("#9787ff")][g]:f.tint.value;m(w,new E(2,2,1,r?36:14),`
        uniform vec3 startS,beamS;
        uniform float radius,bandS,runS;
        void main(){
          float f=uv.y;
          vec3 center=startS+beamS*f;
          center.xz+=breeze*.009*sin(f*tau*.5)*disorder;
          center.y+=runS*sin(f*3.14159)*.084*sin(clockS*2.7+bandS);
          vec3 direction=mat3(modelViewMatrix)*beamS;
          vec2 n=normalize(vec2(-direction.y,direction.x)+vec2(.0001));
          vec4 mv=modelViewMatrix*vec4(center,1.);
          mv.xy+=n*position.x*radius*length(modelViewMatrix[0].xyz);
          gl_Position=projectionMatrix*mv;
          q=vec2(position.x,f);
          dataS=vec3(bandS,runS,1.);
        }`,`
          float u=q.x,h=q.y;
          float y=h*6.96;
          float tm=t*(1.4+dataS.x*.016);
          vec2 trail=vec2(u*4.6,y*.71-2.18*tm);
          float broad=fb(trail+salt+dataS.x);
          float dist=fb(2.2*trail+vec2(tm,broad*1.65));
          float fine=fb(vec2(u*42.,y*4.-tm*16.)+2.6*broad+dataS.x);
          float diff=fb(vec2(u*14.+dist*1.4,y*1.61-tm*5.2));
          float flux=.21+.54*broad+.28*fine;
          float deviation=(broad-.5)*.24*disorder;
          float x=u+deviation+.018*(fine-.5)*disorder;
          float p=tm*3.57-y*3.+dataS.x+diff*.96;
          float a=sin(p)*.17,b=sin(p*1.46+.47)*.33;
          float aa=clamp(.51*fwidth(x),.008,.12);
          float strand=ridge(x-a,53.)+ridge(x-b+.11*dist,83.)*.75+ridge(x+.47*sin(p*.85+dist),103.)*.29;
          float flareS=ridge(x,4.4)*flux;
          float hotFilament=exp(-abs(x)/max(.023,aa))*min(1.,.031/aa);
          ${r?`
          float weft=sample2(vec2(u*71.+diff*1.43,y*9.3-12.1*tm));
          float fringe=abs(abs(x)-.27-.13*(weft-.5)-.067*dist);
          strand+=exp(-fringe/(.012+aa))*(.21+.53*weft);
          `:""}
          float edge=pow(diff+.19,5.)*ridge(x,1.88);
          float m=pow(sat(1.27*fine),6.);
          float light=ridge(x,11.52)*(.61+1.26*m);
          float bed=ridge(x,4.06)*pow(broad+.28,3.);
          float shell=bed+light+strand*.5+edge;
          col=hueS*(light*1.63+edge*1.37+strand*1.53+flareS*.98);
          col+=high*(2.88*hotFilament+strand*1.19+pow(m,2.)*bed);
          col+=low*shell*.73;
          alpha=sat((.38*bed+light+strand+edge+flareS)*powerS);
          if(softS>.5){
            float vol=pow(sat(broad+.29),2.)*ridge(x,3.21);
            float penumbra=ridge(x,6.)*sat(.28+diff);
            col=hueS*(.48+vol*1.46)+high*(.21*vol+.83*penumbra+hotFilament);
            alpha=sat(.77*vol+penumbra*.64+hotFilament*.47);
          }
          if(shade>.5){
            col=mix(col,low*.08,ridge(x,9.));
            alpha=max(alpha,ridge(x,13.));
          }
          if(ambientS>.5){
            float variation=fb(vec2((u+.031*sin(.37*t))*13.+dataS.x,h*.4+.19*t));
            float shaft=sat(.3+variation+.8*(fine-.62))*pow(sat(1.-abs(u)),1.44);
            col=hueS*mix(.78,1.4,broad)+high*variation*.66;
            alpha=shaft*.31*powerS*smoothstep(-.05,.46,h);
          }
          float ends=dataS.y>.5?smoothstep(0.,.04,h)*(1.-smoothstep(.96,1.,h)):1.-smoothstep(.76,1.,h);
          alpha*=ends*strength*(1.-smoothstep(.66,1.,abs(u)));
        `,{order:6,noisy:!0,add:!o.voidLaser,params:{hueS:l(F),startS:l(q),beamS:l(c),radius:l(k),bandS:l(g*3.8),runS:l(+s),ambientS:l(+y),shade:l(+!!o.voidLaser),strength:l(a?.25:u>=2?.81:1)},functions:"uniform vec3 hueS; uniform float ambientS,strength,shade;"}),!y&&!a&&(x(...d.toArray(),s?1.94:2.41,{intensity:1.26,streak:.4}),s&&x(...M.toArray(),2.26,{intensity:1.72,streak:.54}))}!s&&!a&&(b(3.5,y?.45:1.12),h(t,"pillar",y?360:830,y?3.5:i?.67:1.61),!y&&!i&&h(t,"hit",230,1.9)),n.push(g=>{f.powerS.value=(.93+.064*_e(7*g)+.076*_e(3.6*g))*(o.pulsingBeam?.46+.74*Ar(.5+.5*_e(g*3.1),2):1)})}var{max:Fr}=Math;function Bs({density:e,mod:t,rnd:o,uniform:a,mesh:s}){return function(n,l,f,m){let z=Fr(32,Math.round(f*e*(t?.44:1))),x=new Float32Array(4*z);for(let y=0;y<x.length;y++)x[y]=o();let b=jt({count:z,attributes:{serial:[x,4]}}),h={gate:`
        float a=b*tau+clockS*(.27+c*.23)+u*u*1.74;
        float r=radius*(.37+1.53*pow(1.-u,2.)+.07*sin(8.*u+12.*c));
        vec2 o=vec2(cos(a),sin(a));
        center=vec3(o*r,(c-.5)*1.25*(1.-u)-u*.3);
        tangent=vec3(vec2(-o.y,o.x)*r*u*1.47-.95*o,0.);
        center.x+=breeze.x*.034*(1.-u);
        speed=.095+.47*d+.67*u;
      `,corona:`
        float a=b*tau+clockS*(.35+c*.31)+u*1.37;
        float y=c*2.-1.,rw=sqrt(max(.0,1.-y*y));
        float r=radius*(1.12+.18*d+.96*u*u);
        vec3 o=vec3(cos(a)*rw,y,sin(a)*rw);
        center=o*r;
        tangent=vec3(-o.z,.06,o.x)*2.1+o*u;
        speed=.27+.59*d;
        center.xz+=breeze*.043*u;
      `,pillar:`
        float a=b*tau+clockS*.43+u*1.7;
        float r=radius*(.13+.97*pow(c,2.));
        center=vec3(cos(a)*r,u*6.7,sin(a)*r);
        center.xz+=breeze*.096*u;
        tangent=vec3(-.2*r*sin(a),1.75,.2*r*cos(a));
        speed=.12+1.27*d;
      `,hit:`
        float a=b*tau;
        float f=1.-exp(-3.3*u);
        float r=radius*(.05+c*.96)*f;
        center=vec3(cos(a)*r,.01+4.*u*(1.-u)*(.09+1.3*d*d),sin(a)*r);
        center.xz+=breeze*.022*u;
        tangent=vec3(cos(a)*(.32+c),(.5-u)*3.,sin(a)*(.32+c));
        speed=.12+.81*c+2.6*(1.-f);
      `}[l];s(n,b,`
      attribute vec4 serial;
      uniform float radius;
      void main(){
        float b=serial.x,c=serial.y,d=serial.z;
        float u=fract(serial.w+clockS*(.21+.53*d)*${l==="hit"?"1.95":"1."});
        vec3 center,tangent;
        float speed;
        ${h}
        vec4 mv=modelViewMatrix*vec4(center,1.);
        vec3 dir=mat3(modelViewMatrix)*tangent;
        vec2 x=normalize(dir.xy+vec2(.0001)),perp=vec2(-x.y,x.x);
        float s=max(.001,length(modelViewMatrix[0].xyz));
        float szR=fract(37.61*b+1.6*c+27.1*d);
        float size=(.0046+.0091*pow(szR,3.))*(1.-.19*softS);
        speed*=1.-.58*softS;
        mv.xy+=s*(position.x*x*size*(1.+speed*6.7)+position.y*perp*size);
        gl_Position=projectionMatrix*mv;
        q=position.xy;
        dataS=vec3(smoothstep(0.,.09,u)*(1.-smoothstep(.43,1.,u)),szR,d);
      }`,`
        vec2 st=q*vec2(1.,1.-.33*q.x);
        float core=exp(-dot(st,st)*8.6);
        float v=(.33*exp(-dot(q,q)*3.3)+.77*core)*(1.-smoothstep(.7,1.,length(q)));
        col=mix(tint,high,sat(.14+dataS.y+.37*v))*(.67+2.1*v);
        alpha=v*dataS.x*(.94+dataS.z)*powerS;
      `,{order:10,params:{radius:a(m)}})}}function Pr(e){let{group:t,recipe:o,mod:a,steps:s,base:r}=e;if(!o.twinOrbBodies||a)return js(e);let n=Qo(t,o,2);s.push(l=>n.moons(r.castS.value,l,.48))}var Is=new Map(Object.entries({bolt:{build:Cs,pulse:!0},portal:{build:Vs},orb:{build:Pr},laser:{build:io,laser:!0},beam:{build:io}}));function Os(e,t){let{kind:o,seed:a=1,density:s=1,turbulence:r=1,colors:n,mod:l=!1}=t,f=Is.get(o)??Is.get("beam"),m=!!f.laser,{max:z,min:x,PI:b}=Math,h=t.style==="natural",y=t.lod||0,i=y<2&&t.quality!=="eco",v=T=>x(1,z(0,T)),u=T=>v(T)**2*(3-2*v(T)),k=(T=a)=>Tt(T),g=k(a^82455319),p=[],c=T=>({value:T}),d={low:c(new Z(n[0])),tint:c(new Z(n[1])),high:c(new Z(n[2])),clockS:c(0),castS:c(0),breeze:c(new ut),powerS:c(1),disorder:c(r),fieldS:c(null),salt:c(g()*58),softS:c(+h)},M=`
    uniform vec3 low,tint,high;
    uniform vec2 breeze;
    uniform float clockS,castS,powerS,disorder,salt,softS;
    const float tau=6.28318530718;
    varying vec2 q;
    varying vec3 dataS;
  `,w=`
    uniform sampler2D fieldS;
    float sample2(vec2 p){
      vec2 f=fract(p);
      return texture2D(fieldS,(floor(p)+.5+f*f*(3.-2.*f))/256.).r;
    }
    float sample3(vec3 p){
      float z=fract(p.z);
      vec2 q=p.xy+floor(p.z)*vec2(37.,113.);
      return mix(sample2(q),sample2(q+vec2(37.,113.)),z*z*(3.-2.*z));
    }
    float fb(vec2 p){
      mat2 m=mat2(1.69,1.25,-1.25,1.69);
      float v=.52*sample2(p);
      p=m*p+.73;v+=.26*sample2(p);
      ${i?`p=m*p+.47;v+=.13*sample2(p);
      p=m*p+.79;v+=.065*sample2(p);
      return v+.012;`:"return v*1.14+.052;"}
    }
    float clouds(vec3 x){
      const mat3 m=mat3(.00,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
      float s=.51*sample3(x);x=m*x*2.08;
      s+=.265*sample3(x);x=m*x*2.11;
      ${i?"s+=.143*sample3(x);x=m*x*2.05;return s+.082*sample3(x);":"return s*1.18+.043;"}
    }
    ${So}
  `,q=`
    void main(){
      q=position.xy;dataS=vec3(0.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,F=`
    void main(){
      q=position.xy;dataS=vec3(0.);
      vec4 mv=modelViewMatrix[3];
      mv.xy+=vec2(length(modelViewMatrix[0].xyz),length(modelViewMatrix[1].xyz))*position.xy;
      gl_Position=projectionMatrix*mv;
    }`;function P(T,j,B,I,{order:L=4,add:D=!0,noisy:H=!1,params:U={},attributes:X="",functions:rt=""}={}){H&&(d.fieldS.value??=oe(g,256));let nt=bt({uniforms:{...d,...U},transparent:!0,side:yt,depthWrite:!1,forceSinglePass:!0,blending:D?tt:Yt,chunks:["sat","turn"],vertex:M+X+B,fragment:M+(H?w:"")+rt+`
        void main(){
          float t=clockS;
          vec3 col=tint;
          float alpha=1.;
          ${I}
          if(alpha<.001)discard;
          gl_FragColor=vec4(max(vec3(.0),col),sat(alpha));
        }`}),ct=new dt(j,nt);return ct.frustumCulled=!1,ct.renderOrder=L,T.add(ct),ct}function C(T=e){let j=new re;return T.add(j),j}function S(T,j,B,I,{intensity:L=1,streak:D=.25,parent:H=e}={}){let U=P(H,new E(2,2),F,`
      float r=length(q);
      float width=exp(-r*r*14.);
      float point=exp(-r*22.);
      float slitAA=max(.006,.43*fwidth(q.y));
      float flareS=exp(-abs(q.y)/slitAA-abs(q.x)*4.)*min(1.,.009/slitAA);
      float halo=exp(-abs(r-.21)*57.)*(.44+.42*sin(t*4.3+r*16.));
      float corona=exp(-r*4.8);
      float v=corona*.45+point*.8+(flareS*slit+halo*.12)*(1.-softS);
      col=mix(tint,high,sat(point*3.+flareS*.4))*(.36+1.15*width+point*3.);
      alpha=v*powerS*strength*(1.-smoothstep(.76,1.,r))*(1.-.49*softS);
    `,{order:8,params:{strength:c(L),slit:c(D)},functions:"uniform float strength,slit;"});return U.position.set(T,j,B),U.scale.setScalar(I),U}function $(T=2.6,j=.65){let B=f.pulse&&!l,I=P(e,new E(2,2),q,`
      float r=length(q),n=fb(q*9.+salt);
      float v=exp(-4.05*r)*(.63+.84*n)*(1.-smoothstep(.68,1.,r));
      col=mix(tint,high,exp(-r*7.))*(.53+v*1.9);
      alpha=v*powerS*strength;
      ${B?`
      float cycle=fract(clockS*3.85+dischargeOffset);
      float d=r-.53*sqrt(cycle)+.046*(n-.5);
      float surge=ridge(d,101.)*(1.-cycle);
      float spokes=sin(atan(q.y,q.x+.0001)*15.+n*9.+cycle);
      float mark=exp(-abs(spokes)*19.)*ridge(d,4.1);
      alpha+=powerS*strength*(surge*.63+.32*mark);
      col+=high*(surge+.41*mark);`:""}
    `,{order:1,noisy:!0,params:{strength:c(j)},functions:"uniform float strength;"+(B?"uniform float dischargeOffset;":"")});return B&&te(I.material,{dischargeOffset:c(+(a*.013).toFixed(6))}),I.rotation.x=-b/2,I.position.y=.018,I.scale.setScalar(T),I}let A=Bs({density:s,mod:l,rnd:g,uniform:c,mesh:P});f.build({group:e,recipe:t,seed:a,density:s,turbulence:r,mod:l,natural:h,lod:y,detail:i,rand:k,steps:p,base:d,mesh:P,assembly:C,flare:S,contact:$,motes:A,smooth:u,uniform:c,laser:m});let V=t.strikeAt??null;if(!l&&!t.loop&&V!==null){let T=P(e,new E(2,2),F,`
      float age=(castS-contactTime)*4.8;
      if(age<0.||age>=1.)discard;
      float r=length(q),a=atan(q.y,q.x+.0001);
      float n=fb(q*6.+t*.81);
      float d=r-.81*sqrt(age)+.08*(n-.51);
      float ring=ridge(d,49.)+.41*ridge(d+.073,78.);
      float rays=pow(.5+.5*cos(a*31.+n*12.7),13.)*ridge(d,6.);
      float core=exp(-r*4.6)*(1.-age)*2.1;
      float flare=exp(-abs(q.y)*58.-abs(q.x)*3.7);
      col=high*(1.75*core+.96*flare+.63*ring)+tint*(.94+.56*rays);
      alpha=(core+.61*ring+.59*rays+.44*flare)*(1.-age)*(1.-smoothstep(.79,1.,r));
    `,{order:9,noisy:!0,params:{contactTime:c(V)},functions:"uniform float contactTime;"});T.position.set(m?3.48:0,t.highStrike?3.96:m?2.12:t.groundStrike?.22:2.33,.24),T.scale.setScalar(m?1.61:2.46),p.push(()=>{let j=d.castS.value-V;T.visible=j>=0&&j<.21})}return(T,j=0,B=0)=>{d.castS.value=T/(t.duration||1),h&&(T*=.81),d.clockS.value=T,d.breeze.value.set(j,B);for(let I=0;I<p.length;I++)p[I](T,j,B)}}var $r;function Cr(){return ea(($r??=ta(347)).slice())}var Ls=`
    uniform vec3 shade,tint,bright;
    uniform float detail,seconds,turbulence,extra,period,ember,ident,origin;
    uniform vec2 air;
    varying vec2 uv0;
    varying float localEvent;
    varying vec4 life,patchData;
    const float tau=6.28318530718;
    ${Qt}
    mat2 rot(float a){vec2 z=polar(a);return mat2(z.x,z.y,-z.y,z.x);}
    float ageAt(float t){return fract(t/period)*period;}
    float pulse(float t){return .91+.053*sin(t*12.7)+.043*sin(25.3*t)+.03*sin(5.1*t);}
    vec3 temp(float heat){
      float a=sat(heat);
      vec3 cool=mix(shade*.28,tint*1.19,smoothstep(.02,.74,a));
      vec3 warm=mix(cool,bright*vec3(2.4,1.53,.76),smoothstep(.72,1.09,a));
      vec3 palette=mix(cool,bright*1.76,smoothstep(.64,1.09,a));
      return mix(palette,warm,ember)*(1.+2.65*max(0.,heat-.75));
    }
  `,Vr=`
    uniform sampler2D lattice;
    float n(vec3 p){
      vec3 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      vec2 c=texture2D(lattice,(i.xy+f.xy+i.z*vec2(37.,17.)+.5)/256.).rg;
      return mix(c.x,c.y,f.z);
    }
    const mat3 twist=mat3(.00,.8,.60,-.8,.36,-.48,-.60,-.48,.64);
    float field(vec3 p){
      float f=n(p)*.485;
      p=twist*p*2.08+13.81;
      f+=n(p)*.257;
      if(detail>=3.)return .5+(f-.371)*1.12;
      p=twist*p*2.06+7.13;
      f+=n(p)*.138;
      if(detail>=2.)return .5+(f-.44)*1.06;
      p=twist*p*2.04+31.7;
      f+=n(p)*.077;
      p=twist*p*2.03+12.6;
      return f+n(p)*.043;
    }
  `;function Gs(e,t,{recipe:o,kind:a,mist:s,chain:r,lod:n,random:l}){return function(m,z,x,b,{add:h=!1,textured:y=!0,segments:i=1}={}){y&&!t.lattice&&(t.lattice={value:Cr()});let v=i===1?1:Math.max(9,Math.ceil(i*[1.69,1.25,.84,.56][Math.min(3,n)])),u=m>5&&n>=2?.68:1,k=r?3*Math.max(1,Math.round(m*u*.48)):Math.max(1,Math.round(m*u)),[g,p]=ee(k,l),c=jt({segY:v,count:k,attributes:{jitter:[g,4],params:[p,4]}}),d=bt({uniforms:t,transparent:!0,side:yt,depthWrite:!1,forceSinglePass:!0,blending:h?tt:Yt,chunks:["sat"],vertex:Ls+`
        attribute vec4 jitter,params;
        vec4 mv(vec3 p){return modelViewMatrix*vec4(p,1.);}
        float scaleOf(){return length(modelViewMatrix[0].xyz);}
        void main(){
          float t=seconds,evt=ageAt(t),a=jitter.x,b=jitter.y,c=jitter.z,d=jitter.w;
          float e=params.x,f=params.y,i=params.z,j=params.w;
          ${r?`
            float lane=mod(j,3.);
            float local=evt-period*lane*${mo};
            evt=max(0.,local);
          `:""}
          localEvent=evt;
          vec3 pos=vec3(0.);
          uv0=position.xy;life=vec4(0.);patchData=jitter;
          vec2 offset=vec2(0.);
          ${x}
          ${r?`
            pos.x+=1.76*(lane-1.);
            if(local<0.)life.x=0.;
            else life.x*=smoothstep(.0,.026,local);
          `:""}
          if(life.x<.0009){gl_Position=vec4(3.,3.,3.,1.);return;}
          vec4 view=mv(pos);
          view.xy+=offset*scaleOf();
          gl_Position=projectionMatrix*view;
        }`,fragment:Ls+(y?Vr:"")+`
        void main(){
          float t=seconds,evt=localEvent;
          vec2 q=uv0;
          float fade=life.x,age=life.y,s=life.z,h=life.w;
          float alpha=0.;
          vec3 col=vec3(0.);
          ${b}
          if(alpha<.001)discard;
          gl_FragColor=vec4(max(col,vec3(0.)),sat(alpha));
        }`}),M=new dt(c,d);M.frustumCulled=!1,M.renderOrder=z,M.name="Thermal transport · "+a,e.add(M),o.splitParts&&s&&De(M,"params","Low mist","High mist")}}function Ds({recipe:e,density:t,mod:o,blast:a,jet:s,candle:r,torch:n,draw:l}){let f=r||n,m=o?a?3.72:2.45:r?2.25:n?3.3:s?5.8:e.flameHeight??4.7,z=o?a?1.38:.39:r?.03:n?.19:e.wideFlame?1.48:s?.12:.87,x=o?a?1.17:.54:r?.32:n?.57:s?1.35:1.04,b=y=>Number(y).toFixed(3),h=s?`
      pos.x=-2.94+g*extent;
      pos.y=1.52+pos.y*.09+g*g*.91;
      pos.yz+=vec2(.21*sin(g*18.-t*9.),.23*cos(g*15.-t*7.))*g*turbulence;
      vec3 along=vec3(1.,.04+g*.26,.08);
      radius*=.23+1.39*g;
    `:`
      pos.y=.024+g*extent;
      vec3 along=vec3(air.x*.042*g,1.,air.y*.042*g);
    `;l((f?2.4:o?2.8:5.7)*Math.pow(t,.57)+1,7,`
      float g=uv.y;
      float time=t*(${r?".49":"1."});
      float angle=tau*fract(j*.381966+origin);
      float root=pow(i,.77);
      float lift=1.-root*.54;
      float extent=${b(m)}*lift*(.94+.08*b+.047*sin(time*4.+angle));
      float phase=angle+g*6.-time*6.7;
      pos.xz=polar(angle)*(${b(z)}*root*(1.-.33*g));
      ${e.twinFlame?"pos.x+=mod(j,2.)<.5?-.79:.79;":""}
      float radius=(.64+.44*c)*${b(x)}*(.78+.54*g);
      float stride=radius*g*(.33+.36*g)*turbulence;
      pos.xz+=stride*(.64*polar(phase)+.32*polar(time*3.6+angle+g*12.));
      pos.xz+=air*extent*g*g*(${r?".025":".056"});
      ${h}
      vec3 tangent=mat3(modelViewMatrix)*along;
      vec2 side=vec2(tangent.y,-tangent.x)/max(.18*scaleOf(),length(tangent.xy));
      offset=position.x*side*radius;
      if(length(side)<.95)offset.y+=position.x*radius*(1.-length(side));
      life=vec4(1.-.18*i,g,137.*d+a*17.,.12+.87*e);
    `,`
      float x=q.x,y=age;
      float tm=t*(.84+.32*h)*${r?".55":"1."};
      vec3 p=vec3(2.4*x,3.8*y-tm*3.45,s+tm*.92);
      float tease=.49+.47*turbulence;
      vec3 bend=vec3(n(p*.88),n(p*.94+8.1),n(p*.68+21.4))-.5;
      p+=bend*tease;
      float curls=field(p*1.4);
      float lace=n(p*5.7+bend*3.3);
      float fine=.5;
      if(detail<2.){
        float footprint=max(fwidth(p.x),fwidth(p.y));
        fine=mix(n(p*15.3+s),.5,smoothstep(.03,.13,footprint));
        // Secondary advection tears the outer sheet into translucent tendrils.
        vec3 micro=twist*p*4.38+vec3(lace*1.6,-tm*.81,bend.x*3.1);
        curls+=(n(micro)-.5)*.117;
        lace=mix(lace,n(micro*1.76+curls),.23);
      }
      float lean=x+(.32+.45*y)*(curls-.49)*tease+.11*bend.x;
      float root=1.-smoothstep(.0,.32,y);
      float pillar=abs(lean)*(.91+.42*y);
      float taper=.64+.11*sin(y*5.4)-.66*y-.09*root;
      float ridges=(curls-.49)*(.86+.18*y)+bend.x*.22+.052*(lace-.5);
      float body=taper-pillar+ridges*tease;
      float rim=1.-smoothstep(.018,.28,abs(body));
      float shreds=smoothstep(.47,.86,lace+fine*.12);
      float tongues=smoothstep(-.13,.22,body+.06*(fine-.5));
      float heat=.61+.34*body-.46*y+.28*(curls-.5)+.22*rim+.18*shreds-.13*root;
      heat+=.048*sin(3.1*tm+s)+.36*(1.-smoothstep(.0,.57,y))*(1.-abs(x));
      float airGap=.32+.68*smoothstep(.16,.62,curls+.08*(fine-.5)+.2*root);
      float veil=exp(-abs(body-.018)*9.4)*smoothstep(.34,.79,lace+.14*(fine-.5));
      float original=smoothstep(-.19,.15,body)*(.22+.58*airGap)+rim*shreds*.23+veil*.153;
      heat+=veil*(.12+.11*y)-.081*(1.-airGap);
      alpha=original*fade*(1.-smoothstep(.73,.995,abs(x)))*(1.-smoothstep(.66,1.,y));
      alpha*=smoothstep(.0,${a?".136":".057"},y+(.11*curls-.057)*smoothstep(.0,.027,y));
      ${a?"alpha*=1.-smoothstep(.58,2.1,evt);":""}
      col=temp(heat)*pulse(tm)*(.74+.39*tongues);
      col+=tint*veil*(.41+.34*shreds)+bright*.22*exp(-16.*abs(body+.012))*shreds;
      ${e.darkFlame?"col=mix(shade*.18,col*1.65,rim*rim);alpha=sat(alpha*1.58);":""}
    `,{segments:24}),!o&&!s&&!f&&!e.twinFlame&&l(1,3,`
        pos=vec3(position.x*1.96,.019,position.y*1.54);
      `,`
        float d=length(q);
        if(d>1.)discard;
        vec3 p=vec3(q*9.,origin);
        float emberBed=field(p);
        float fissure=pow(1.-abs(2.*n(p*4.9+emberBed)-1.),4.);
        float bed=(emberBed+.56*fissure)*(.82+.18*n(p*1.8+t*1.21));
        alpha=(1.-smoothstep(.34,.95,d+.43*(emberBed-.5)))*.92;
        col=temp(max(.0,bed-.15))*bed*.72+shade*.027;
      `)}function Ws({recipe:e,density:t,mod:o,sourceKind:a,dust:s,sparks:r,burst:n,blast:l,jet:f,storm:m,physical:z,draw:x}){let b=a==="vortex",h=!o&&r&&!!e.strikeSparks,y=o&&!b&&!l&&!f,i=n?570:b?815:m?1320:s?236:h?692:o?317:612,v=b?`
      float spin=tau*b+time*(1.9+1.6*e)+u*4.;
      float r=.36+.94*u+.51*u*u+.94*pow(c,1.3)+.58*(1.-u)*e;
      pos.xz=polar(spin)*r;
      pos.xz+=polar(spin*1.04-1.6*time)*(.13+.21*u)*turbulence;
      pos.xz+=air*u*u*(.13+.34*e);
      pos.y=.14+u*(4.88+1.26*f);
    `:f?`
      pos=vec3(-2.87+u*6.1,1.54+u*u*1.31,0.);
      pos.yz+=polar(angle)*u*(.21+1.36*c);
      pos.xz+=air*u*u*.38;
    `:m?`
      pos.xz=vec2(16.*(u-.5),8.*(e-.5))+air*(u-.5);
      pos.y=.17+b*b*4.73+sin(9.*u+d*9.)*.13*turbulence;
    `:l||h||s?`
      float power=${s?"1.99":h?"3.83":"4.04"};
      float travel=(1.-exp(-u*3.79))*power;
      pos.xz=polar(angle)*travel*(.23+.82*c);
      pos.xz+=air*u*u*.22;
      pos.y=${s?".13":".61"}+travel*(.32+.81*e)-power*u*u*2.08;
      ${h?"pos.x+=.66*travel;pos.x-=1.52;pos.y+=.46;":""}
      ${e.elevatedDust?"pos.y+=2.66;":""}
      if(pos.y<0.)pos.y=-.17*pos.y*exp(-abs(pos.y));
    `:`

      pos.xz=polar(angle+.93*u)*(.29+pow(c,.85)*(.68+u*1.36));
      pos.xz+=.18*polar(u*8.34+time*2.4+angle)*turbulence;
      pos.xz+=air*(u*u)*(.26+.41*e);
      pos.y=.04+u*(3.52+1.66*f);
      ${y?"pos*=.88;":""}
    `;x(i*t,11,`
      float angle=tau*b,rate=.34+.41*d;
      ${h?"rate=.95+.54*d;":""}
      ${f?"rate+=.68;":""}
      float cycle=fract(a+t*rate),exposure=.018+.022*pow(f,2.);
      ${l?"cycle=(evt-a*.19)/(1.11+.95*d);rate=1./(1.11+.95*d);":""}
      ${s&&!m?"cycle=(fract(t*.57)-a*.04)*1.58;rate=.9;":""}
      ${h?"cycle=fract(t*1.29-a*.053)*(.92+.64*d);rate=1.29*(.92+.64*d);":""}
      float alive=smoothstep(.0,.072,cycle)*(1.-smoothstep(.59,1.,cycle));
      vec3 p0=vec3(.0);
      for(int k=0;k<2;k++){
        float lag=k==0?exposure:0.;
        float u=sat(cycle-lag*rate),time=t-lag;
        ${v}
        if(k==0)p0=pos;
      }
      vec2 delta=(mv(pos).xy-mv(p0).xy)/scaleOf();
      float speed=length(delta);
      vec2 along=speed>.0001?delta/speed:vec2(0.,1.);
      float size=(.008+.017*pow(d,4.))*(.67+.4*e);
      float trail=.5*speed*(.11+.89*c)*${s?".37":"1."};
      pos=mix(p0,pos,.5);
      offset=along*position.x*(trail+size*1.75)+vec2(-along.y,along.x)*position.y*size*2.1;
      life=vec4(alive,cycle,trail/size,1.41*d);
      patchData.x=.54+.46*sin(angle*41.+t*7.+c*23.);
    `,`
      float lead=(abs(q.x)*(s+1.75)-s)*.76;
      float r=length(vec2(max(.0,lead),q.y*2.1));
      float taper=.64+.36*q.x;
      float pin=exp(-r*r*5.61);
      float trail=exp(-r*r*1.38);
      trail*=.84+.16*smoothstep(-.63,.88,q.x);
      float flicker=.54+.48*patchData.x;
      float intensity=flicker*taper*(.51+.57*h);
      alpha=fade*intensity*(pin+.49*trail);
      col=temp(.62+.39*(1.-age)+.12*q.x+.21*pin)*(1.02+.72*intensity);
      ${s||z?"col=mix(shade*.44,tint*.83,patchData.x);alpha*=1.24;":""}
    `,{textured:!1,add:!s&&!z})}function _s({density:e,blast:t,draw:o}){return function(s,r,n,l){let f=s==="detonation",m=s==="mist",z=s==="dust";o(Math.max(4,r*Math.sqrt(e)),f?6:4,`
      float cycle=fract(i+t*.224);
      float angle=tau*(c+origin);
      float rad=.5,fall=1.;
      vec2 skew=vec2(1.);
      ${n}
      float roll=(c-.5)*2.1*cycle*turbulence;
      float shapeNoise=.9+.26*e;
      offset=position.xy*rad*skew*shapeNoise;
      life=vec4(fall,cycle,173.*c+61.*b,roll);
      patchData=vec4(a,b,pos.y,rad*skew.y*shapeNoise);
    `,`
      if(fade<.003||dot(q,q)>1.)discard;
      float localY=patchData.z+q.y*patchData.w;
      vec2 uv=rot(h)*q;
      float phase=(.46+.33*patchData.x)*t;
      vec3 p=vec3(uv*2.74,s+phase*.57);
      p.y-=phase*.6;
      float wobble=.84+.64*turbulence;
      vec3 roll=vec3(n(p*.88),n(p*.94+15.2),n(p*.69+7.13))-.48;
      p+=roll*wobble;
      float f=field(p*1.52);
      float l=length(uv+roll.xy*.37);
      float edge=.65-l+.81*(f-.5)+.19*roll.z;
      float a=smoothstep(-.19,.47,edge)*(1.-smoothstep(.76,1.,length(q)));
      float volume=a*(.6+.77*f);
      float scatter=.0;
      if(detail<2.){
        // Two additional samples along the light vector estimate local optical
        // depth. Gradients below give the near side its smaller self-shadow.
        vec3 incident=vec3(-.25,.37,.11);
        vec3 sampleAt=p*1.52;
        float extinction=.64*n(sampleAt+incident)+.36*n(sampleAt+incident*2.7);
        float shell=1.-smoothstep(.036,.4,abs(edge));
        float wisp=n(sampleAt*3.92+roll*2.19);
        scatter=sat(.49+1.66*(f-extinction)+.53*(wisp-.5));
        volume*=.93+.26*shell*wisp+.1*scatter;
      }
      vec3 normal=normalize(vec3(q+roll.xy*.72,sqrt(max(.0,1.-dot(q,q)))));
      vec2 grad=clamp(vec2(dFdx(f),dFdy(f))*min(49.,.32/max(.001,fwidth(q.x))),-.75,.75);
      float light=sat(.49+dot(normal,vec3(-.44,.63,-.16))+dot(grad,vec2(.26,-.36))-.21*a);
      float rim=1.-abs(normal.z);
      float direct=.22+.53*light+.28*rim+.26*f;
      if(detail<2.)direct*=.68+.54*scatter+.12*rim;
      volume=1.-exp(-1.39*volume);

      alpha=volume*fade*${l.toFixed(3)}*(1.+.093*min(detail,3.));
      alpha*=smoothstep(-.03,.095,localY);
      ${f?`
        float core=.81-1.53*age+1.26*(f-.51)-.76*l+.38*roll.y;
        float fire=smoothstep(-.026,.22,core);
        vec3 soot=mix(tint*.16,vec3(.029,.024,.021),ember);
        vec3 cloud=soot*direct+vec3(.083,.065,.044)*light*(.28+rim+age);
        float heat=.34+.84*core+.21*light+.46*(f-.5);
        col=mix(cloud,temp(heat)*(.69+.44*direct),fire);
        col+=tint*(.31+.69*scatter)*exp(-abs(core-.04)*11.)*1.53;
        col+=tint*.12*pow(max(0.,1.-age),3.)*rim;
      `:m?`
        col=(tint*.67+bright*.15)*(.52+.61*direct);
        alpha*=.63+.58*f;
      `:z?`
        col=mix(shade,tint,.22+.38*light)*(.54+.55*direct);
        col+=bright*.081*pow(light,3.);
      `:`
        vec3 ash=mix(shade*.79+tint*.36,vec3(.025,.02,.018),ember);
        vec3 silver=mix(bright,vec3(.52,.56,.64),ember);
        col=ash*(.21+.54*direct)+silver*.23*(.08+light*light+rim*.64)*(.59+.51*f);
        col+=silver*.14*scatter*rim*(.7+light);
        float embers=ember*exp(-max(0.,localY)*.89);
        col+=tint*embers*(.19+light*.23+rim*.17)*pulse(t);
        ${t?"col+=tint*exp(-3.48*evt)*direct;":""}
      `}
    `)}}function Rs({recipe:e,mod:t,sourceKind:o,smoke:a,mist:s,blast:r,jet:n,narrow:l,billows:f}){if(a||s){let m=`
      rad=(.51+cycle*1.12)*(.86+.5*d);
      pos.y=.089+5.1*cycle;
      pos.xz=polar(angle)*(.095+.45*cycle)*e;
      pos.xz+=polar(2.4*t-7.6*cycle)*.23*turbulence*cycle;
      pos.xz+=air*cycle*cycle*.56;
      fall=smoothstep(.0,.048,cycle)*(1.-smoothstep(.51,1.,cycle));
    `;l&&(m=`
      rad=(.09+.54*cycle)*(.69+.5*d);
      pos.y=.25+cycle*4.29;
      pos.xz=polar(angle)*.1*f+air*cycle*cycle*.34;
      pos.xz+=polar(2.6*t-10.4*cycle)*.25*cycle*turbulence;
      fall=smoothstep(.0,.065,cycle)*(1.-smoothstep(.46,1.,cycle));
    `),t&&o==="flame"&&(m+=`
      pos.y=.91+pos.y*.91;
      pos.xz*=1.34;
      rad*=1.14;
      fall*=smoothstep(.07,.31,cycle);
    `),t&&o==="projectile"&&(m+=`
      pos*=.72; rad*=.58;fall*=.8;
    `),e.highSmoke&&(m=`
      rad=1.84+c;
      pos=vec3((d-.5)*10.,3.41+e*1.12,(f-.5)*4.);
      pos.xz+=air*(cycle-.5)*.8;
      skew=vec2(1.37,.78);
      fall=sin(cycle*3.14159);
    `),s&&!e.risingMist&&(m=`
      cycle=fract(a+t*(.112+.034*e));
      pos=vec3((d-.5)*9.,.23+.46*e+.37*cycle,(f-.5)*6.8);
      pos.xz+=air*(cycle-.5)*1.44;
      rad=1.05+1.6*cycle;
      skew=vec2(1.68,.46);
      fall=smoothstep(.0,.19,cycle)*(1.-smoothstep(.69,1.,cycle));
    `),(e.horizontalSmoke||n)&&(m=`
      rad=(.14+1.11*cycle)*(.84+.52*d);
      pos=vec3(-2.56+cycle*5.2,1.68+cycle*.6,0.);
      pos.yz+=polar(angle)*cycle*.76*e;
      pos.xz+=air*cycle*cycle*.41;
      fall=smoothstep(.0,.09,cycle)*(1.-smoothstep(.43,1.,cycle));
    `),t&&o==="dust"&&(m=`
      rad=.31+cycle*.66;
      pos.xz=polar(angle)*cycle*1.64+air*cycle*.27;
      pos.y=.1+.72*cycle;
      fall=sin(cycle*3.14159);
    `),r&&(m=`
      cycle=evt/period;
      float expansion=1.-exp(-cycle*7.);
      rad=.43+expansion*(.71+.91*e);
      pos.xz=polar(angle)*(.41+.91*e)*expansion+air*cycle*cycle*.59;
      pos.y=.23+expansion*(.49+1.33*f)+cycle*2.36;
      fall=smoothstep(.0,.16,cycle)*(1.-smoothstep(.4,.99,cycle));
    `),f(s?"mist":"smoke",t?13:s?19:l?32:22,m,t?.48:s?.34:l?.68:.84)}}function Us({recipe:e,dust:t,burst:o,blast:a,storm:s,low:r,billows:n}){(t||o)&&n("dust",s?24:r?26:19,s?`
      pos=vec3((d-.5)*11.,.11+e*e*4.,(f-.5)*5.);
      pos.x+=4.*(cycle-.5);
      pos.xz+=air*(cycle-.5)*2.;
      rad=1.19+1.54*cycle;
      skew=vec2(1.36,.71);
      fall=sin(cycle*3.14159);
    `:`
      cycle=${a?"evt/period":"fract(t*.57)"};
      cycle=max(.0,cycle-.08*b);
      float expansion=1.-exp(-cycle*5.);
      float range=${a?"3.47":r?"1.63":"2.52"};
      rad=(.23+expansion*.92)*(.67+.65*f);
      pos.xz=polar(angle)*range*(.4+.73*d)*expansion;
      pos.xz+=air*cycle*cycle*.28;
      pos.y=.09+cycle*(.31+.8*e);
      ${r&&!a?`
        float eddy=sin(3.*angle+2.3*expansion);
        rad*=.58+.24*e;
        pos.y+=.32*expansion*(.6+eddy);
        pos.xz+=polar(angle)*expansion*(.63*eddy+.21*e);
        pos.x+=cycle*.67;
      `:""}
      ${e.fallingDust?"pos.y=4.83-4.52*cycle;":""}
      skew=vec2(1.24,.66);
      fall=smoothstep(.0,.053,cycle)*(1.-smoothstep(.24,.91,cycle));
    `,a?.47:r?.61:.79)}function Hs({recipe:e,density:t,burst:o,chain:a,lod:s,physical:r,luminous:n,draw:l,billows:f}){o&&(l(1,8,`
      pos.y=.81;
      offset=position.xy*(3.25+evt*1.48);
      life.x=exp(-evt*7.9);
    `,`
      float d=length(q);
      float ray=exp(-abs(q.y)*71.-abs(q.x)*4.);
      float optics=exp(-d*6.37)+.19*ray;
      col=bright*5.4;
      alpha=fade*optics*(1.-smoothstep(.31,.94,d));
    `,{add:!0,textured:!1}),r||f("detonation",17,`
      cycle=max(0.,evt-.051*a)/(period*(.62+.31*c));
      float k=1.-exp(-cycle*9.);
      pos.xz=polar(angle)*k*(.28+1.56*b)+air*.47*cycle*cycle;
      pos.y=.41+k*(.31+1.76*(1.-b)+.77*e)+cycle*1.67;
      rad=.29+(1.27+.54*b)*k;
      fall=1.-smoothstep(.28,.92,cycle);
    `,1.15)),o&&s<3&&e.heavyBurst&&l(1,5,`
      float cycle=sat(evt/(period*.39));
      float radius=(1.-pow(1.-cycle,3.6))*${a?"2.64":"4.29"};
      pos=vec3(position.x*radius,.061,position.y*radius);
      pos.xz+=air*cycle*cycle*.083;
      life=vec4(smoothstep(.0,.054,cycle)*(1.-smoothstep(.16,.97,cycle)),cycle,origin,.0);
    `,`
      float d=length(q);
      if(d>1.)discard;
      vec3 p=vec3(q*4.71,s-age*2.17);
      float grains=field(p);
      float r=d-.74+.17*(grains-.5);
      float front=exp(-abs(r)*36.);
      float trail=exp(-abs(r+.13)*8.71)*smoothstep(.23,.71,grains);
      col=mix(shade*.75+tint*.36,temp(.47+.41*front),front*(1.-age));
      alpha=(.57*front+.46*trail)*fade*(1.-smoothstep(.84,1.,d));
    `),o&&e.heavyBurst&&(l(21*Math.sqrt(t),7,`
      float cycle=sat((evt-a*.072)*(.94+.38*b));
      float u=uv.y,front=1.-exp(-cycle*6.7);
      float stretch=front*(.16+.84*u);
      float dist=stretch*(2.24+2.35*d);
      vec3 direction=normalize(vec3(cos(c*tau),.24+1.52*e,sin(c*tau)));
      pos=vec3(0.,.47,0.)+direction*dist;
      pos.y-=dist*dist*.058*cycle;
      pos.xz+=air*cycle*cycle*.17;
      pos.xz+=polar(tau*d+u*5.7+cycle)*stretch*.097*turbulence;
      vec2 sp=(mat3(modelViewMatrix)*direction).xy;
      vec2 side=vec2(-sp.y,sp.x)/max(.15,length(sp));
      offset=side*position.x*(.08+.18*f)*(.49+.52*sin(u*3.14159))*(1.14-.76*u+cycle*.38);
      life=vec4((1.-smoothstep(.24,.98,cycle))*smoothstep(.0,.07,cycle),cycle,71.*a+origin,u);
    `,`
      if(fade<.003)discard;
      vec3 p=vec3(q.x*1.17,h*12.7-age*5.3,s);
      float grit=field(p);
      float edge=.13+grit*.71-abs(q.x+.52*(grit-.5));
      float a=smoothstep(-.1,.37,edge)*smoothstep(.01,.29,h)*(1.-smoothstep(.89,1.,h));
      float temperature=(1.-age)*.67+grit*.45-.3*abs(q.x);
      float fire=smoothstep(.22,.91,h)*(1.-smoothstep(.19,.62,age));
      col=mix(vec3(.026,.022,.021)*(grit+.5),temp(temperature),fire);
      alpha=a*fade*(.51+.39*grit);
    `,{segments:13}),n&&l(1,2,`
        float spread=1.-exp(-evt*5.4);
        pos=vec3(position.x*3.14*spread,.016,position.y*3.14*spread);
        life.x=(1.-smoothstep(min(1.62,.79*period),period,evt))*smoothstep(.0,.16,evt);
      `,`
        float r=length(q);
        if(r>1.)discard;
        vec3 p=vec3(q*8.15,origin);
        float crags=field(p);
        float ash=pow(max(0.,1.-r),.64);
        float heat=1.-smoothstep(.0,1.81,evt);
        float seam=pow(1.-abs(n(p*3.36)*2.-1.),13.);
        float coals=pow(crags,3.)*heat*(.41+4.54*seam);
        col=vec3(.014,.009,.006)*crags+tint*coals;
        alpha=fade*(1.-smoothstep(.37,.88,r+.47*(crags-.5)));
      `))}var jr=new Map(Object.entries({flame:{flame:!0},smoke:{smoke:!0},mist:{mist:!0},dust:{dust:!0},sparks:{sparks:!0},burst:{burst:!0}}));function Ns(e,t){let{kind:o,id:a,seed:s=a,colors:r,density:n=1,turbulence:l=1,mod:f=!1,sourceKind:m=o}=t,{flame:z=!1,smoke:x=!1,mist:b=!1,dust:h=!1,sparks:y=!1,burst:i=!1}=jr.get(o)??{},v=m==="burst",u=v&&!!t.chainBurst,k=t.quality==="eco"?Math.max(2,t.lod|0):Math.max(0,t.lod|0),g=!!t.flameJet,p=!!t.candleFlame,c=!!t.torchFlame,d=!!t.narrowSmoke,M=!!t.sandstorm,w=!!t.groundDust,q=!!t.physicalBurst,F=r.map(T=>new Z(T)),C=F[1].r>F[1].b*1.7&&F[1].r>.62&&!q&&!h,S={detail:{value:k},seconds:{value:0},air:{value:new ut},turbulence:{value:l},shade:{value:F[0]},tint:{value:F[1]},bright:{value:F[2]},extra:{value:f?1:0},period:{value:t.gunshotBurst?1.7:t.chainBurst?1.48:2.86},ember:{value:C?1:0},ident:{value:a},origin:{value:s%32749*.0123}},$=Tt((s^Math.imul(a,2246822519))>>>0),A=Gs(e,S,{recipe:t,kind:o,mist:b,chain:u,lod:k,random:$}),V={recipe:t,density:n,mod:f,sourceKind:m,blast:v,jet:g,candle:p,torch:c,narrow:d,storm:M,low:w,physical:q,chain:u,lod:k,luminous:C,draw:A,dust:h,sparks:y,burst:i,mist:b,smoke:x};return z&&Ds(V),(x||b||h||i)&&(V.billows=_s(V),Rs(V),Us(V),i&&Hs(V)),(y||i||h)&&Ws(V),(T,j=0,B=0)=>{S.seconds.value=T,S.air.value.set(j,B)}}var Nt;function Br(){if(!Nt){Nt=new Uint8Array(16384*2);let o=uo(381047);for(let a=0;a<Nt.length;a+=2)Nt[a]=o();for(let a=0;a<128;a++)for(let s=0;s<128;s++)Nt[2*(s+128*a)+1]=Nt[2*((s+23&127)+128*(a+13&127))]}let t=new ke(Nt,128,128,ze);return t.magFilter=t.minFilter=Zt,t.wrapS=t.wrapT=Xt,t.needsUpdate=!0,t}var Re=`
  uniform float seconds,gain,depthScale,curl,profile,spread,extent,pitch,seed,drift;
  uniform vec3 rise;
  uniform vec3 ink,hue,fire;
  uniform vec2 air,thrust;
  uniform vec2 reaction;
  varying vec4 source;
  uniform sampler2D lattice;
  float noise3(vec3 p){
    vec3 g=floor(p),w=fract(p);
    w=w*w*(3.-2.*w);
    vec2 uv0=(g.xy+w.xy+g.z*vec2(23.,13.)+.5)/128.;
    vec2 k=texture2D(lattice,uv0).rg;
    return mix(k.r,k.g,w.z);
  }
`,Xs=`
  attribute vec4 strand;
  const float tau=6.28318530718;
  // r controls radius. s is a position on a continuous path, never a
  // sprite's screen coordinate. Each pass samples the same field.
  vec3 advect(float s){
    float a=strand.x*tau+seed;
    float k=strand.y,d=strand.z;
    float sweep=seconds*drift;
    float side=strand.w>.5?1.:-1.;
    float twist=sin(a+s*4.67+sweep*1.72)*curl;
    float launch=reaction.x;
    float r=spread*(.43+.64*d);
    float y=(s-.5)*extent;
    vec3 p;
    if(profile<.5){
      // Shafts in a shallow conical fan, with two independently revolving
      // layers in front of and behind the emitter.
      a+=sweep*.47+(.3+.59*pitch)*s+.178*twist;
      r*=.38+1.08*s+.09*twist;
      p=vec3(r*cos(a),.18+extent*s*(.58+.47*k),r*sin(a));
    }else if(profile<1.5){
      a+=sweep*.56+s*(1.12+.55*k)+.1*twist;
      r*=.71+.36*k+.48*launch;
      p=vec3(cos(a)*r,.2+extent*(.16+.63*k)+.14*twist,r*sin(a));
    }else if(profile<2.5){
      // Inclined arcs are aligned with the last real cut.
      float angle=(s-.5)*1.32+a+sweep*.94;
      float tilt=pitch+.21*twist+thrust.y*.49;
      float edge=r*(.86+.25*launch);
      vec2 plane=vec2(edge*cos(angle),.54*edge*sin(angle)+.48*side);
      p=vec3(plane.x*cos(tilt)-plane.y*sin(tilt),extent+dot(plane,vec2(sin(tilt),cos(tilt))),
        edge*.86*sin(angle)+.73*side);
    }else if(profile<3.5){
      a+=sweep*side+(s-.5)*2.21;
      r*=.78+.23*cos(2.*a+sweep)+.16*twist+.24*launch;
      float tilt=pitch+.87*side;
      p=vec3(r*cos(a),extent+r*sin(a)*cos(tilt),r*sin(a)*sin(tilt)+side*.38);
    }else if(profile<4.5){
      a+=s*1.76+sweep+.23*twist;
      r*=(.62+.69*s)*(1.+launch*.36);
      p=vec3(r*cos(a),rise.x+extent*s*(.63+.59*k),r*sin(a));
      p.xz+=s*s*rise.y*air;
      p.x+=s*rise.z;
    }else if(profile>5.5){
      vec2 dir=length(air)>.06?normalize(air):vec2(1.,0.);
      float phi=a+s*8.6-sweep;
      vec2 xz=mat2(dir.x,dir.y,-dir.y,dir.x)*vec2((s-.5)*8.9,cos(phi)*r*.69);
      p=vec3(xz.x,2.4+.62*r*sin(phi)+.23*twist,xz.y);
    }else{
      float yaw=a+sweep*.41;
      float ray=r*(.1+1.32*s+.29*launch);
      p=vec3(cos(yaw)*ray,extent+sin(yaw)*ray*.79+twist*.18,(k-.5)*(1.+3.81*s));
    }
    p.xz+=air*min(1.13,s*s)*.061;
    p.z*=depthScale;
    p.xy+=thrust*launch*.43;
    p.y=max(.048,p.y);
    return p;
  }
`,Ir=Re+Xs+`
  varying vec3 eye,entry;
  varying vec4 horizon;
  void main(){
    float u=.33+.36*strand.y+.13*sin(seconds*.93+strand.x*tau);
    vec3 center=advect(u);
    vec3 delta=advect(u+.085)-advect(u-.085);
    vec3 axis=normalize(delta+vec3(.00001,.00001,.0));
    vec3 wing=normalize(cross(axis,abs(axis.z)>.94?vec3(0.,1.,0.):vec3(0.,0.,1.)));
    vec3 back=cross(wing,axis);
    float width=(.286+.52*strand.z)*(.68+.106*spread);
    if(profile>3.5&&profile<4.5)width*=min(.78,.28+.36*spread);
    float span=clamp(length(delta)*1.84,.49,2.52);
    if(profile>.5&&profile<1.5)span*=1.34;
    vec3 radius=vec3(width,span,width*(.49+.51*depthScale));
    mat3 basis=mat3(wing,axis,back);
    vec3 viewer=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
    eye=transpose(basis)*(viewer-center)/radius;
    entry=position;
    vec3 surface=center+basis*(radius*entry);
    horizon=vec4(vec3(wing.y,axis.y,back.y)*radius,center.y);
    source=vec4(strand.x,strand.y,center.z,strand.w);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(surface,1.);
  }`,Or=Re+`
  varying vec3 eye,entry;
  varying vec4 horizon;
  void main(){
    vec3 ray=normalize(entry-eye);
    // entry is close to the origin and maintains precision for distant cameras.
    vec3 middle=entry-ray*dot(ray,entry);
    float d2=dot(middle,middle);
    if(d2>=1.)discard;
    float halfChord=sqrt(1.-d2);
    float height=dot(horizon.xyz,middle)+horizon.w;
    float ground=smoothstep(-.04,.24,height);
    vec3 p=middle*vec3(1.55,2.29,1.55)+vec3(5.*source.y,-seconds*.56,51.*source.x+seconds*.18);
    float k=noise3(p);
    float haze=noise3(p+ray*.68*halfChord);
    float eddy=noise3(p*2.39+vec3(k,0.,haze)*curl);
    float field=.31*k+.32*haze+.37*eddy;
    float slope=.68+.61*(k-haze);
    float fog=smoothstep(.15,.83,field)*halfChord*(1.-d2);
    float edge=exp(-abs(field-.55)*26.)*halfChord*(1.-d2);
    float shade=clamp(.24+slope*.48+.26*source.w,0.,1.);
    vec3 paint=mix(ink,hue,.34+.43*shade);
    vec3 light=mix(paint,fire,.1+.17*shade);
    float nearSide=smoothstep(-.5,2.,source.z);
    float alpha=(.176*fog+.055*edge)*ground*gain*(1.-.39*nearSide);
    vec3 c=light*(.57+.63*slope)+hue*reaction.y*.27;
    gl_FragColor=vec4(c,clamp(alpha,0.,.39));
  }`,Lr=Re+Xs+`
  varying vec2 st;
  void main(){
    st=vec2(uv.x,uv.y*2.-1.);
    vec3 point=advect(uv.x);
    vec3 tangent=advect(uv.x+.012)-advect(uv.x-.012);
    vec4 projected=modelViewMatrix*vec4(point,1.);
    vec2 axis=(modelViewMatrix*vec4(tangent,.0)).xy;
    vec2 side=vec2(-axis.y,axis.x)/max(.0001,length(axis));
    float size=.14+.26*strand.z+.17*reaction.x;
    projected.xy+=st.y*side*size*length(modelViewMatrix[0].xyz);
    source=vec4(strand.x,strand.y,point.z,smoothstep(.02,.24,point.y));
    gl_Position=projectionMatrix*projected;
  }`,Gr=Re+`
  varying vec2 st;
  void main(){
    float u=st.x;
    float wave=sin(u*3.141592);
    float textureFlow=noise3(vec3(6.*u-seconds*drift*2.,16.*source.x,source.y*8.+seconds*.41));
    float dist=abs(st.y+.39*(textureFlow-.5)*curl);
    float edge=max(.024,.62*fwidth(dist));
    float contour=(1.-smoothstep(.0,.046+edge,dist))*min(1.,.049/edge);
    float glow=exp(-dist*5.7);
    float thread=contour*textureFlow+glow*.23;
    float flare=smoothstep(.19,.81,textureFlow);
    float tap=source.w*gain*wave*wave*(.31+.69*flare)*(1.-smoothstep(.63,1.,abs(st.y)));
    float alpha=tap*thread*(.31+.32*reaction.y);
    gl_FragColor=vec4(mix(hue,fire,.48*contour+.15),min(.68,alpha));
  }`,Es={weak:!0},ge={intensity:1.39},Ys={...ge,spread:1.28},Dr=new Map(Object.entries({flame:{weak:!0,noRays:!0,rise:.22},smoke:{weak:!0,noRays:!0,rise:.43},plumes:{weak:!0,noRays:!0,chimney:!0},dust:{weak:!0,noRays:!0},wind:Es,sparks:Es,waterfall:{noRays:!0},burst:{noRays:!0},splash:{noRays:!0},vault:{intensity:.48,orbit:!0},curse:ge,rift:ge,psyche:ge,elemental:ge,pyre:Ys,umbra:Ys}));function Zs(e,t){if(!Fe(t)||t.volume===0)return null;let o=Math.min(3,Math.max(t.quality==="eco"?2:0,t.lod|0)),a=oa.get(t.kind),s=C=>({value:C}),r=Dr.get(t.kind)??{},n=(t.seed??t.id??0)>>>0,l=Tt(n),f=l(),m=l()>.5?1:-1,[z,x,b]=t.colors.map(C=>s(new Z(C))),h=t.scaleTag==="small"?.71:t.scaleTag==="epic"?1.09:1,y=([2.24,2.87,2.48,2.63,1.42,3.21,2.31][a]+.51*(f-.5))*h,i=[5.33,.81,2.27,2.53,4.61,2.36,2.4][a],v=new wt(.09,0,0),u=r.chimney?Math.floor(t.variant/8):-1;u>=0&&(v.set(u===0?1.08:u===3?.73:.24,u===3?.1:.67,u===3?-3.47:0),y=u===0||u===3?.47:u===4?.23:.77,i=u===3?3.46:4.62),r.rise!==void 0&&(y=t.candleFlame?.18:.61*h,i=t.candleFlame?3.84:4.64,v.y=r.rise),r.spread&&(y*=r.spread);let k={seconds:s(0),rise:s(v),gain:s(1),depthScale:s(t.parallax??1),curl:s(t.turbulence??1),profile:s(a),spread:s(y),extent:s(i),pitch:s(m*(.27+.79*f)),seed:s(f*6.283),drift:s(m*(.43+.44*l())),ink:z,hue:x,fire:b,lattice:s(Br()),reaction:s(new ut),air:s(new ut),thrust:s(new ut)},g=[],p=[11,8,6,4][o],c=we(p*4,l);for(let C=0;C<p;C++)c[4*C]=(C+.38*c[4*C])/p;function d(C,S,$,A,V=!1){let T=kt(C,p,{strand:[c,4]}),j=bt({uniforms:k,transparent:!0,depthWrite:!1,forceSinglePass:!0,side:V?yt:Rt,blending:tt,vertex:S,fragment:$}),B=new dt(T,j);B.name=A,B.renderOrder=V?7:1,B.frustumCulled=!1,e.add(B),g.push(B)}d(new Me(2,2,2),Ir,Or,"Refracted air"),o<2&&!r.noRays&&d(new E(1,1,o===0?37:24,1),Lr,Gr,"Glancing rays",!0);let M=Te(t),w=r.weak?t.candleFlame?.18:.52:r.intensity??1,q=(t.volume??1)*w*(t.style==="natural"?.66:t.style==="toon"?.63:t.look==="ink"?1.13:1),F=t.duration||3,P=Ct.smoothstep;return(C,S=0,$=0)=>{let A=t.loop?C/F%1:Math.min(1,C/F),V=t.loop?1:P(A,.024,.22)*(1-P(A,.72,.993)),T=0,j=0,B=0,I=0;for(let L of M){let D=(A-L.at)*F;if(D<0||D>1.3)continue;let H=Math.exp(-2.87*D)*L.power;T+=H*8.6*D,j+=H,B+=H*(L.x||0),I+=H*(L.y||0)}k.seconds.value=t.loop&&r.orbit?1.31*Math.sin(A*Math.PI*2):C,k.reaction.value.set(Math.min(1,T),Math.min(1,j)),k.thrust.value.set(B,I),k.air.value.set(S,$),k.gain.value=V*q*(1+.47*Math.min(1,j));for(let L of g)L.visible=k.gain.value>.003}}var Wr=new Map(Object.entries({vault:{flow:[.39,.4,2.4,4.6,.79],oneShot:!0},spirit:[.79,-.41,1.81,5.75,.71],biome:[.38,.86,2.64,4.4,.95],frontier:[.41,-.49,2.61,2.4,1.3],celestia:[.72,.35,3.62,5.8,.77],mythos:[.52,.62,2.62,5.3,.77],gesture:[.36,-.65,2.45,3.85,1.04],grimoire:[.67,-.29,2.41,4.4,.7],curse:[-.23,-1.08,2.31,5.18,1.07],pyre:[1.49,.72,2.54,5.4,1.33],prism:[.69,.75,2.86,5.11,1.2],breath:[.48,.68,2.61,3.79,.92],tempest:[-.86,-.52,2.45,4.6,.72],psyche:[-.41,.86,2.46,4.13,1.2],umbra:[1.07,-.63,2.59,4.41,1],ritual:[.94,.83,2.61,6.1,.96],duel:[.83,-.56,2.62,4.1,.82],babylon:[-.52,.46,3.45,5.9,.95],dust:{flow:[.18,.34,1.35,1.35,.61],soil:!0}}).map(([e,t])=>[e,Array.isArray(t)?{flow:t}:t])),_r=Tt,Js=`
  uniform vec3 lowTint,tint,hot;
  uniform float seconds,phase,swirl,age,strike,weight,style,soil;
  uniform vec2 breeze,thrust;
  uniform vec4 flow;
  varying vec2 plane;
  varying vec4 power;
`,Rr=Js+`
  attribute vec4 pick;
  vec3 advect(float t){
    float a=pick.x*6.28318,b=pick.y,c=pick.z,h=pick.w;
    float time=t*flow.x;
    float theta=a+flow.y*t*(.46+c)+.26*swirl*sin(2.4*b+1.24*t+c*5.2);
    float v=fract(b+time*(.14+.089*h));
    float rad=flow.z*(.25+.95*c+.12*swirl*sin(6.28318*v+time+a));
    float height=.08+flow.w*v;
    float offset=age+t-seconds;
    float kick=1.-exp(-max(0.,offset)*(1.61+2.*h));
    float push=kick*weight;
    if(soil>.5){
      float delay=b*.15;
      float life=clamp(phase*1.52-delay,0.,1.);
      float range=pow(life,.76)*(.5+2.35*pick.z);
      rad=range*(1.+.39*cos(a*3.+1.7));
      theta=a+.15*t;
      height=.09+(1.-life)*life*5.5*b*(.27+c);
    }else{
      float spin=smoothstep(.15,.43,phase)*(1.-smoothstep(.42,.88,phase));
      rad*=1.-.33*swirl*spin*(1.-c)+.32*push;
      height+=1.2*push*(.3+h)*sin(a+b*4.);
    }
    vec2 xz=vec2(cos(theta),sin(theta))*rad;
    xz+=.12*breeze*(v-.31);
    xz.y+=soil>.5?0.:1.71*(h-.33);
    vec3 loc=vec3(xz.x,height,xz.y);
    loc.xy+=thrust*push*1.09;
    return loc;
  }
  void main(){
    vec3 p=advect(seconds);
    vec4 local=modelViewMatrix*vec4(p,1.);
    vec2 dv=(modelViewMatrix*vec4(p-advect(seconds-.018),0.)).xy;
    float speed=length(dv);
    vec2 d=normalize(dv+vec2(.0001));
    float blur=smoothstep(.64,3.84,abs(p.z));
    float scale=.014+.023*pick.w+.102*blur+.012*strike;
    if(soil>.5)scale*=.87;
    vec2 size=vec2(scale+min(.098,speed*.86),scale);
    local.xy+=mat2(d.x,d.y,-d.y,d.x)*(position.xy*size);
    gl_Position=projectionMatrix*local;
    float v=fract(pick.y+seconds*flow.x*(.14+.089*pick.w));
    float fade=smoothstep(0.,.18,v)*(1.-smoothstep(.74,1.,v));
    float pulse=.14+.72*pow(.5+.5*cos(seconds*4.+pick.z*25.),3.);
    if(soil>.5){
      float life=phase*1.52-.15*pick.y;
      fade=smoothstep(.0,.11,life)*(1.-smoothstep(.59,.98,life));
      pulse=.38+.49*pick.w;
    }
    plane=position.xy;
    power=vec4((pulse+.55*strike)*fade*smoothstep(.04,.18,p.y),blur,pick.z,pick.w);
  }`,Ur=Js+`
  void main(){
    vec2 q=plane;
    float r=length(q);
    float aa=min(.42,.54*fwidth(r));
    float spot=1.-smoothstep(.075,.29+aa,r);
    float lens=exp(-4.*r*r)*.16+.054*exp(-abs(r-.58)*12.);
    float shape=mix(spot+.16*exp(-6.*r*r),lens,power.y);
    float glint=exp(-14.*abs(q.x*q.y)-r*2.)*smoothstep(.82,.98,power.w);
    vec3 c=mix(tint,hot,power.z*.88)*(1.+strike*.37);
    c=mix(c,lowTint,.47*power.y);
    float alpha=(shape+.41*glint)*power.x*style;
    gl_FragColor=vec4(c*1.27,min(1.,alpha));
  }`;function Ks(e,t){let o=Wr.get(t.kind),a=!!o?.soil;if(o?.oneShot&&t.loop||t.mod||!o||t.lod>1||t.quality==="eco"||a&&!t.groundDust||t.shieldMode==="still")return;let s=_r(t.seed??t.id),r=Te(t),n=r.filter(i=>["blast","quake","splash"].includes(i.type)&&i.power>.3).map(i=>({point:i.point||[0,i.type==="blast"?1.68:.14,0],at:i.at,power:i.power*.86,ground:i.type!=="blast"})),l=n.length&&t.lod===0&&!a?sa(e,t,n,aa(s)):null,f=Math.max(16,Math.round((t.density??1)*(a?560:498)*(t.style==="natural"?.76:1))),m=jt({count:f,attributes:{pick:[jo(f,4,s),4]}}),z=i=>({value:i}),x=t.colors.map(i=>z(new Z(i))),b={seconds:z(0),phase:z(0),age:z(-1),strike:z(0),weight:z(0),swirl:z(t.turbulence??1),lowTint:x[0],tint:x[1],hot:x[2],thrust:z(new ut),breeze:z(new ut),style:z(t.style==="natural"?.69:1),flow:z(new go(...o.flow)),soil:z(+a)},h=new dt(m,bt({uniforms:b,transparent:!0,blending:tt,depthWrite:!1,vertex:Rr,fragment:Ur}));h.renderOrder=8,h.name="Drift · secondary transport",h.frustumCulled=!1,e.add(h);let y=Ct.smoothstep;return(i,v,u)=>{let k=i/t.duration;b.breeze.value.set(v,u),b.phase.value=t.loop?.31:k,b.seconds.value=i,b.style.value=(t.style==="natural"?.68:1)*(t.loop?1:y(k,0,.135)*(1-y(k,.78,1)));let g,p=0;for(let c of r)c.at<=k&&(g=c);g&&(p=(k-g.at)*t.duration),b.age.value=g?p:-1,b.strike.value=g?g.power*Math.exp(-p*4.3):0,b.weight.value=g?o.flow[4]*g.power:0,b.thrust.value.set(g?.x??0,g?.y??0),l?.(k,v,u)}}var Hr=`dust splash ripple steps shards leaves sparks motes quake trail wind wave waterfall mist burst rain snow
  smoke vortex bolt beam rainbow aurora meteor projectile eclipse stars crack fireflies web fountain flame flag
  crystals slash aura runes orb vines implosion nova shield laser wall heal portal`,tl=[[Hr,{}]],N=(e,t)=>tl.push([e,t]);N("dust steps splash ripple smoke rain snow mist wind leaves motes fireflies waterfall fountain wave flame sparks burst shards stars",{basic:wa});N("vortex",{basic:rs,detailed:zs});N("flame smoke burst dust sparks mist",{detailed:Ns});N("splash ripple rain snow waterfall fountain wave",{detailed:Fs});N("bolt portal laser beam orb",{detailed:Os});N("portal",{detailedWhen:e=>e.realm});N("splash ripple fountain wave waterfall",{wetLens:Ro});N("meteor wind steps vortex flame shield",{upgrade:ps});var Nr=new Map([["cuts",Do],["freeze",Go],["conduct",Lo],["dissolve",Oo],["drain",Wo],["bloom",_o]]);N("nova wave ripple motes trail vines",{upgrade:e=>e.mod||e.subject==="cloud"?null:Nr.get(e.surfaceResponse)});N("steps",{loopRestart:!0});N("dust",{camera:{rig:"dust"}});N("splash ripple",{camera:{rig:"surface"}});N("steps",{camera:{rig:"trail"}});N("shards crystals",{camera:{rig:"crystal"}});N("leaves wind flag",{camera:{rig:"wind"}});N("sparks motes stars fireflies",{camera:{rig:"particles"}});N("quake crack",{camera:{rig:"ground"}});N("trail slash",{camera:{rig:"edge"}});N("wave",{camera:{rig:"sea"}});N("waterfall",{camera:{rig:"cascade"}});N("mist rain snow",{camera:{rig:"weather"}});N("burst nova",{camera:{rig:"blast"}});N("smoke",{camera:{rig:"smoke"}});N("vortex",{camera:{rig:"vortex"}});N("bolt beam laser",{camera:{rig:"beam"}});N("rainbow aurora eclipse",{camera:{rig:"sky"}});N("meteor",{camera:{rig:"meteor"}});N("projectile",{camera:{rig:"flight"}});N("web shield wall",{camera:{rig:"field"}});N("fountain",{camera:{rig:"jet"}});N("flame",{camera:{rig:"flame"}});N("aura heal",{camera:{rig:"aura"}});N("runes",{camera:{rig:"sigil"}});N("orb implosion",{camera:{rig:"orbit"}});N("vines",{camera:{rig:"growth"}});N("portal",{camera:{rig:"portal"}});N("waterfall meteor",{camera:{slope:-1}});N("fountain smoke",{camera:{slope:1}});N("trail",{camera:{centre:-.79}});N("meteor",{camera:{move:gs}});N("projectile",{camera:{follow:xs,anchor:"Flight anchor"}});N("shield rain snow motes smoke mist wave",{camera:{calm:!0}});N("smoke vortex flame burst mist dust rain snow wind leaves steps fountain waterfall splash ripple wave",{flat:Zo});N("portal",{flat:Jo,covers:["runes"]});N("flame meteor",{look:{hot:!0,fiery:!0}});N("burst",{look:{fiery:!0,light:19}});N("bolt",{look:{light:16}});N("portal orb",{look:{light:12}});N("smoke dust leaves rain snow splash mist wind motes ripple shards waterfall steps wave vortex",{look:{light:1.8}});N("vortex",{look:{glow:8.1}});N("steps",{look:{close:!0}});var Qs=e=>e&&typeof e=="object"&&!Array.isArray(e)&&Object.getPrototypeOf(e)===Object.prototype;function Er(e,t){let o={...e};for(let[a,s]of Object.entries(t))o[a]=Qs(s)&&Qs(e[a])?{...e[a],...s}:s;return o}var no=new Map;for(let[e,t]of tl)for(let o of e.trim().split(/\s+/))no.set(o,Er(no.get(o)??{kind:o},t));var Yr=[{key:"transport",build:Ks},{key:"volume",build:Zs,main:!0,supports:Fe}],k1=fo({key:"classic",kinds:[...no.values()].map(Ue),layers:Yr,fallback:Ue({kind:"*",basic:ls})});export{k1 as default};
