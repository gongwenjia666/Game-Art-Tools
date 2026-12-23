import{a as X,b as j,c as b,d as Y,f as B,g as I}from"./chunk-MGD2HXCP.js";var V=`  // Build a cupped blade around the flower axis. The side lobes wrap
  // inward, while the central lip rolls back as the open front reaches it.
  vec3 petal(float x,float v,float rank,float seed){
    float open=smoothstep(shape.z+.075*(1.-rank),shape.z+.265,phase);
    open*=clamp(morph,0.,1.4)*shape.w;
    float scallop=.031*sin(6.*x+seed)+.016*cos(14.*x+seed*3.)+.008*sin(25.*x+seed);
    float side=x*x;
    float cut=v*(1.-.26*side*side-.083*side);
    float lip=pow(cut,5.);
    float spread=.069+1.19*rank;
    float roll=rank*open;
    float bud=(.042+.39*rank)*(.31+sin(2.49*cut));
    float cup=spread*(.065+.75*sin(1.44*cut)+.33*lip+.076*sin(PI*cut));
    float r=mix(bud,cup,open)*(1.-.18*side+.044*x);
    float h=(1.03+.09*rank)*cut-roll*(.29*cut*cut+.29*lip+.134*sin(PI*cut));
    h+=.085*sin(seed+2.*x)*cut+scallop*cut*cut*(.31+rank);
    r+=scallop*lip*.66+roll*.06*lip*cos(x*8.);
    float a=detail.y+x*(1.46-.59*rank)*(.55+.51*sin(v*1.98))+.34*v;
    h+=.017*sin(phase*17.+seed+x)*v*v;
    vec3 local=vec3(cos(a)*r,h,sin(a)*r);
    local.yz=spin(shape.y)*local.yz;
    local.xz=spin(-shape.x)*local.xz;
    return socket.xyz+local*socket.w;
  }`,_=`    float open=phase*5.8-ignition-rise*t+.41*pigment;
    float end=(1.-phase)*7.-.7*ignition-.14*(1.-t)+.67*pigment;
    if(min(open,end)<0.)discard;`,A="    float burn=1.-smoothstep(0.,.095,min(open,end));";var{cos:m,sin:h,PI:Z,max:U,min:E}=Math;function P(o,n,t,c){o.gem(0,n,0,.92*t,.92*t,.92*t,4,1,0,0,0,"orb"),o.fog(0,n,0,1.13*t,1.13*t,1.13*t,c,.27,3),o.ring(0,n,.09,t,.03,2,.81,Z/2)}function H(o,n,t,c,x){let e=x?.57:o.variant?.85*o.rand(49)-.42:.06;for(let s=0;s<13;s++){let a=0,i=0,l=0;for(let r=0;r<=81;r++){let p=r/81,d=n*7+s*2.4+p*7,f=c*(1.09+(1-p)*2.09),u=f*m(d),v=f*h(d),g=(s%2?1:-1)*c*U(0,-h(d))**4,k=u*m(e)-g*h(e),z=t+g*m(e)+u*h(e)+.062*h(3*d+s),w=v*.78,y=x?o.hue(p+n+s*.08):s%3?1:2;r>0&&o.line(a,i,l,k,z,w,.009+.019*p,y,.31+.57*p),r%17===0&&o.fog(k,z,w,.31,.16,.29,y,.36),a=k,i=z,l=w}}}function F(o,n){let t=(o.variant?.51+.32*o.rand(12):.68)+.04*h(n*12);P(o,1.55,t,2),H(o,n,1.55,t,!1),o.fog(0,1.55,0,2.52,.15,1.97,1,.25)}function G(o,n){let t=j((n-.73)/.27),c=1.79,x=.67*(1-.82*b(t*1.72));P(o,c,x,1),H(o,n,c,x,!0);for(let s=-1;s<=1;s+=2)for(let a=0;a<16;a++){let i=(.3+1.54*a/16)*s,l=.16+a*.011;o.fog(-.54*i,c+.84*i,0,l,.39,l,o.hue(n+a*.06),.61*(1-t),2,0,0,.57)}let e=o.count(134);for(let s=0;s<e;s++){let a=(o.rand(s)+1.85*E(n,.73))%1,i=s*2.4+4*a,l=(2.51-2.12*a)*(1-t)+2.71*t,r=(o.rand(s+300)-.5)*l,p=l*m(i),d=l*h(i),f=o.hue(s/e);if(o.gem(p,c+r,d,.028,.087,.033,f,1-t*.71,i,n*7,s),t>0){let u=h(Z*t);o.line(p,c+r,d,p*1.18,c+1.18*r,d*1.18,.014,f,u),s<83&&o.fog(p,c+r,d,.176,.179,.176,f,.63*u)}}}function T(o,n,t,c,x,e,s=9){for(let a=0;a<s;a++){let i=2.4*a,l=0,r=t,p=0;for(let d=1;d<=12;d++){let f=d/12,u=300*a+d+Math.floor(n*28)*12,v=c*f*m(i)+.38*(o.rand(u)-.5),g=t+(x-t)*f+.61*(o.rand(u+4)-.5),k=c*f*h(i)+.38*(o.rand(u+8)-.5);o.line(l,r,p,v,g,k,.027,1,e),d%4===0&&o.line(l,r,p,v+.22*m(i+2),g-.39,k+.22*h(i+2),.013,2,e),l=v,r=g,p=k}}}function J(o,n){let t=j((n-.64)/.36),c=.95-.81*b((n-.45)*5);Y(o,n,1.96),Y(o,-n,1.89,3.24),P(o,1.61,c,1),o.fog(0,1.61,0,c+.76,1.73,c+.73,0,.76,1);for(let x=0;x<6;x++){let e=x*X/6+n*.43;for(let s=0;s<21;s++){let a=1-(s+n*14%2)/21,i=1.76*a+t*1.1,l=i*m(e),r=i*h(e),p=1.64+(x%2?1:-1)*1.57*a,d=(1-t)*j(a*5),f=0,u=0,v=0;for(let g=0;g<=6;g++){let k=X*g/6,z=.103*m(k),w=.068*h(k),y=l+m(e)*z-h(e)*w*(s%2),M=p+(x%2?1:-1)*(z+w*(1-s%2)),q=r+h(e)*z+m(e)*w*(s%2);g&&o.line(f,u,v,y,M,q,.012,s%2?1:"#b73480",d),f=y,u=M,v=q}}}t>0&&(T(o,n,1.62,2.36,.41,1-t),I(o,t,.14,2.21))}function K(o,n,t,c=2,x){let e=j((n-.62)/.38),a=2.36-1.86*b((n-.42)/.2),i=(.36+.66*b(n*3))*(1-e*.92);P(o,a,i,1),o.fog(0,a,0,i*1.69,i*1.59,i*1.69,1,.45,1),T(o,n,a,1.65+e,.05,1-e,3+c*3),x?.(o,n,a,i,c);for(let l=0;l<16+c*24;l++){let r=(o.rand(l)+1.53*E(n,.62))%1,p=7*r+l,d=2.3-1.92*r+1.01*e,f=a*r+h(Z*e)*o.rand(l+65)*1.93,u=.063+.093*o.rand(l+120);o.gem(d*m(p),f,d*h(p),u,u*.74,u*.86,0,1-e,p+n*6,l,2*n,"rock")}e>0&&(B(o,n,b(e*4)*2.31),I(o,e,.18,2.21),e>.2&&I(o,(e-.2)*1.25,.42,1.86))}export{V as a,_ as b,A as c,F as d,G as e,J as f,K as g};
