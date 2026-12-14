/* The TechGen Digital Universe — Final Reveal.
   A lightweight WebGL scene (no library) behind the footer: a deep-space nebula, a horizon grid,
   drifting stars and the 8-point TechGen star as a lit centrepiece. Lazy: starts only near the footer,
   pauses off screen, renders one still frame for reduced motion, and falls back to CSS if WebGL is missing. */
(function(){
'use strict';
var foot=document.querySelector('footer.tg-uni');if(!foot)return;
var cv=foot.querySelector('.tg-uni-gl');var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var y=foot.querySelector('[data-year]');if(y)y.textContent=new Date().getFullYear();
var top=foot.querySelector('.tg-top');if(top)top.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:RM?'auto':'smooth'});});

/* entrance choreography (no library needed) */
var parts=[].slice.call(foot.querySelectorAll('[data-in]'));
function reveal(){foot.classList.add('tg-in');}
if('IntersectionObserver' in window){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){reveal();o.disconnect();}},{threshold:.18}).observe(foot);}else reveal();

if(!cv)return;
var gl=null;try{gl=cv.getContext('webgl',{antialias:false,alpha:false,premultipliedAlpha:false,powerPreference:'high-performance'});}catch(e){}
if(!gl){foot.classList.add('tg-nogl');return;}

var VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
var FS=[
'precision highp float;',
'uniform vec2 R;uniform float T;uniform float V;uniform vec2 M;uniform vec3 A;uniform vec3 B;uniform float K;',
'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}',
/* 8-point star distance: alternating long and short rays */
'float star(vec2 p,float r){float a=atan(p.y,p.x),l=length(p);float k=8.;float m=abs(fract(a*k/6.2831853+.5)-.5)*2.;float rr=r*mix(1.,.34,pow(m,.55));return l-rr;}',
'void main(){',
' vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;vec2 q=gl_FragCoord.xy/R;',
' float t=T*.06;vec2 par=M*.04;',
' vec3 col=mix(vec3(.012,.014,.022),B*.18,smoothstep(1.1,-.2,q.y)*.6);',
/* nebula */
' vec2 np=uv*1.6+par+vec2(t*.6,-t*.2);float nb=fbm(np+fbm(np*1.3+t));',
' col+=A*pow(nb,3.)*.85*V+B*pow(fbm(np*2.1-t),4.)*.35*V;',
/* stars */
' for(int i=0;i<3;i++){float s=float(i)+1.;vec2 g=uv*(18.+s*14.)+par*s*6.+vec2(0.,T*.01*s);vec2 id=floor(g),f=fract(g)-.5;float r=h(id+s*7.);',
'  float tw=.6+.4*sin(T*(1.+r*3.)+r*40.);float d=length(f-vec2(h(id*1.3)-.5,h(id*2.1)-.5)*.6);',
'  col+=vec3(.75,.82,1.)*smoothstep(.06/s,.0,d)*step(.86,r)*tw*(.5+.5*V);}',
/* environment motif per page family */
' float hz=-.18;',
' if(K<.5){if(uv.y<hz){float z=.35/(hz-uv.y+.001);vec2 g=vec2(uv.x*z,z+T*.35);vec2 gf=abs(fract(g)-.5);float ln=smoothstep(.03*z*.25+.012,0.,min(gf.x,gf.y));col+=A*ln*.55*exp(-z*.09)*V*smoothstep(0.,.05,hz-uv.y);}col+=A*exp(-abs(uv.y-hz)*38.)*.55*V;}',
' else if(K<1.5){vec2 fp=vec2(uv.x,(uv.y-hz)*3.2);float r=length(fp);float ring=pow(abs(sin(r*18.-T*1.6)),40.)*exp(-r*1.4)*step(uv.y,hz+.02);col+=A*ring*.9*V;',
'  for(int i=0;i<6;i++){float fi=float(i);float a=T*.25+fi*1.047;vec2 np2=vec2(cos(a)*.62,.17+sin(a)*.16);float dd=length(uv-np2-par*.5);col+=mix(A,vec3(1.),.4)*exp(-dd*60.)*V*.9;col+=A*exp(-dd*9.)*.08*V;}col+=A*exp(-abs(uv.y-hz)*30.)*.4*V;}',
' else if(K<2.5){float cx=floor(uv.x*14.+par.x*20.);float hgt=.08+.32*h(vec2(cx,3.1))*(.6+.4*sin(T*.6+cx));float inb=step(uv.y,hz+hgt)*step(hz-.6,uv.y);float fx=fract(uv.x*14.+par.x*20.);float edgex=smoothstep(.06,0.,min(fx,1.-fx));',
'  float win=step(.5,h(floor(vec2(uv.x*56.,uv.y*60.))+floor(T*.5)))*.25;col+=A*inb*(edgex*.5+win*smoothstep(hz+hgt,hz,uv.y))*V*.8;col+=A*exp(-abs(uv.y-hz-hgt)*90.)*inb*.0;col+=A*exp(-abs(uv.y-hz)*40.)*.5*V;}',
' else if(K<3.5){for(int i=0;i<5;i++){float fi=float(i);float yy=hz+.05*fi-.12+.06*sin(uv.x*(2.+fi*.7)+T*(.4+fi*.1)+fi);float d2=abs(uv.y-yy);col+=mix(A,B,fi/4.)*exp(-d2*(70.-fi*8.))*.55*V;}}',
' else if(K<4.5){float cur=fbm(vec2(uv.x*2.2+T*.08,T*.05));float ay=smoothstep(-.6,.25,uv.y)*smoothstep(.75,.1,uv.y);float band=pow(fbm(vec2(uv.x*6.+cur*3.,uv.y*.8-T*.12)),2.)*ay;col+=mix(A,vec3(.4,1.,.8),.25)*band*1.3*V;col+=A*exp(-abs(uv.y-hz)*36.)*.35*V;}',
' else {col+=A*exp(-abs(uv.y-hz)*60.)*.25*V;}',
/* centre star */
' vec2 c=uv-vec2(0.,.17)-par*.5;float sc=.11+.03*V;float ang=T*.12;mat2 ro=mat2(cos(ang),-sin(ang),sin(ang),cos(ang));',
' vec2 sp=ro*c;sp.x*=1.+.18*sin(T*.4);float d=star(sp,sc);',
' float body=smoothstep(.004,-.004,d);float edge=exp(-abs(d)*90.);float glow=exp(-max(d,0.)*14.);',
' float bev=clamp(.55+.6*dot(normalize(sp+1e-4),vec2(cos(T*.5),sin(T*.5))),0.,1.);',
' vec3 metal=mix(B*.35,vec3(.92,.95,1.),bev)*.9;',
' col=mix(col,metal,body*V);col+=A*glow*.55*V+vec3(1.)*edge*.6*V;',
/* rays */
' float ra=atan(c.y,c.x);float rays=pow(abs(sin(ra*4.+T*.15)),18.)*exp(-length(c)*2.6)*.7;col+=A*rays*V;',
' col+=A*exp(-length(c)*3.2)*.18*V;',
' col*=1.-.55*pow(length(q-.5)*1.25,2.6);',
' col=1.-exp(-col*1.25);col=pow(col,vec3(.95));',
' gl_FragColor=vec4(col,1.);}'
].join('\n');
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){throw new Error(gl.getShaderInfoLog(o));}return o;}
var pr;try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);}catch(e){foot.classList.add('tg-nogl');return;}
gl.useProgram(pr);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
var lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
var U={};['R','T','V','M','A','B','K'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k);});
function hex(v){v=(v||'').trim().replace('#','');if(v.length===3)v=v.split('').map(function(c){return c+c;}).join('');var n=parseInt(v,16);return isNaN(n)?[.43,.61,.92]:[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];}
var ac=[.43,.61,.92],frame=0,KIND=+(foot.getAttribute('data-k')||0);
function colors(){var cs=getComputedStyle(document.documentElement);ac=hex(cs.getPropertyValue('--accent'));}
colors();
var DPR=Math.min(devicePixelRatio||1,innerWidth<768?1:1.5),W=0,H=0,vis=false,running=false,t0=performance.now(),mx=0,my=0,tx=0,ty=0,fps=60,last=0,scale=1;
function size(){var r=cv.getBoundingClientRect();W=Math.max(1,Math.round(r.width*DPR*scale));H=Math.max(1,Math.round(r.height*DPR*scale));cv.width=W;cv.height=H;gl.viewport(0,0,W,H);}
size();addEventListener('resize',size);
foot.addEventListener('pointermove',function(e){var r=foot.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;},{passive:true});
function reveal01(){var r=foot.getBoundingClientRect();return Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.9)));}
function draw(now){
 if(!vis&&!RM){running=false;return;}
 var dt=now-last;last=now;if(dt>0)fps=fps*.95+(1000/dt)*.05;
 if(++frame%90===0){colors();if(fps<38&&scale>.6){scale-=.15;size();}}
 mx+=(tx-mx)*.04;my+=(ty-my)*.04;
 gl.uniform2f(U.R,W,H);gl.uniform1f(U.K,KIND);gl.uniform1f(U.T,RM?12.:(now-t0)/1000);gl.uniform1f(U.V,RM?1.:.25+.75*reveal01());gl.uniform2f(U.M,mx,-my);
 gl.uniform3f(U.A,ac[0],ac[1],ac[2]);gl.uniform3f(U.B,ac[0]*.6+.2,ac[1]*.6+.22,ac[2]*.6+.3);
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 if(!RM)requestAnimationFrame(draw);else running=false;
}
function start(){if(running)return;running=true;last=performance.now();requestAnimationFrame(draw);}
if('IntersectionObserver' in window){new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)start();},{rootMargin:'300px 0px'}).observe(foot);}else{vis=true;start();}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&vis)start();});
})();
