/* Homepage v2: six sections, six different ideas.
   Worlds (morphing particle universe), Chaos (switch to workflow + live agent run),
   Journey (sticky dial), Orbit (draggable capability sphere), Manifest (lines fill with light), Portals. */
(function(){
'use strict';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('fx-reduce');
var MOB=matchMedia('(max-width:900px)').matches;
var DPR=Math.min(window.devicePixelRatio||1,MOB?1.5:1.75);
var root=document.documentElement;
var COL={a:'#7cf',i:'#eee',m:'#999'};
function readCol(){var cs=getComputedStyle(root);COL.a=(cs.getPropertyValue('--accent')||'#7cf').trim();COL.i=(cs.getPropertyValue('--ink')||'#eee').trim();COL.m=(cs.getPropertyValue('--mist')||'#999').trim();}
readCol();setInterval(readCol,1500);
function clamp(v,a,b){return v<a?a:v>b?b:v;}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
function vis(el,cb){if(!('IntersectionObserver' in window)){cb(true);return;}new IntersectionObserver(function(es){cb(es[0].isIntersecting);},{rootMargin:'120px'}).observe(el);}
function fit(cv){var r=cv.getBoundingClientRect();var w=Math.max(1,r.width),h=Math.max(1,r.height);if(cv.width!==Math.round(w*DPR)||cv.height!==Math.round(h*DPR)){cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);}return {w:w,h:h};}
var scrollFns=[];function onScroll(fn){scrollFns.push(fn);}
var ticking=false;function runScroll(){ticking=false;scrollFns.forEach(function(f){f();});}
addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(runScroll);}},{passive:true});
addEventListener('resize',function(){MOB=matchMedia('(max-width:900px)').matches;runScroll();});

/* ---------- 1. Worlds: one particle field, three formations ---------- */
(function(){
 var sec=document.querySelector('.h2-worlds');if(!sec)return;
 var cv=sec.querySelector('.h2-worlds-gl'),ctx=cv.getContext('2d'),worlds=[].slice.call(sec.querySelectorAll('.h2-world')),
     rail=sec.querySelector('.h2-worlds-rail'),labels=rail?[].slice.call(rail.querySelectorAll('span')):[];
 var N=MOB?640:1500,P=[],i,prog=0,on=false,cur=-1,t0=performance.now();
 function rnd(s){var x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x);}
 for(i=0;i<N;i++){P.push({s:rnd(i+1),u:rnd(i+7.3),v:rnd(i+19.9),w:rnd(i+41.1)});}
 /* formation A: agent swarm. 6 clusters orbit a core, a few points stay as the core */
 function swarm(p,k,t,o){
  if(k%9===0){var th=p.u*6.283,ph=Math.acos(2*p.v-1),r=.16+p.w*.05;o[0]=r*Math.sin(ph)*Math.cos(th);o[1]=r*Math.cos(ph);o[2]=r*Math.sin(ph)*Math.sin(th);return;}
  var c=k%6,ang=c/6*6.283+t*.18*(c%2?1:-1)*.6+t*.12,tilt=(c-2.5)*.14,R=.62+(c%3)*.08;
  var cx=Math.cos(ang)*R,cz=Math.sin(ang)*R,cy=Math.sin(ang*2+c)*.12+tilt;
  var a=p.u*6.283+t*(.8+c*.1),b=Math.acos(2*p.v-1),rr=.05+p.w*.075;
  o[0]=cx+rr*Math.sin(b)*Math.cos(a);o[1]=cy+rr*Math.cos(b);o[2]=cz+rr*Math.sin(b)*Math.sin(a);
 }
 /* formation B: workflow. scattered lanes converge into one stream flowing left to right */
 function flow(p,k,t,o){
  var x=((p.s+t*.06)%1),lane=k%7,spread=Math.pow(1-x,2.2);
  var ly=(lane-3)*.22*spread,lz=((lane*37)%7-3)*.16*spread;
  o[0]=(x-.5)*2.2;o[1]=ly+Math.sin(x*9+t*1.4+lane)*.05*(spread+.2)+(p.v-.5)*.05;o[2]=lz+(p.w-.5)*.05+Math.cos(x*7+lane)*.04;
 }
 /* formation C: architecture. five stacked plates with columns between them */
 function tower(p,k,t,o){
  var L=k%6;
  if(L===5){var col=Math.floor(p.u*4),cx=col%2?.42:-.42,cz=col<2?.42:-.42;o[0]=cx;o[2]=cz;o[1]=(p.v-.5)*1.2;return;}
  var y=(L-2)*.3,sz=.55-Math.abs(L-2)*.04;
  var gx=Math.round((p.u*2-1)*8)/8,gz=Math.round((p.v*2-1)*8)/8;
  if(p.w<.5){gx=p.u*2-1;gz=p.w<.25?-1:1;}else if(p.w<.6){gz=p.v*2-1;gx=p.w<.55?-1:1;}
  o[0]=gx*sz;o[2]=gz*sz;o[1]=y+Math.sin(t*.8+L)*.015;
 }
 var F=[swarm,flow,tower],A=[0,0,0],B=[0,0,0];
 function draw(now){
  var t=RM?2:(now-t0)/1000,s=fit(cv),w=s.w,h=s.h;
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,w,h);
  var x=clamp(prog*2.2-.1,0,2),fa=Math.min(1,Math.floor(x)),fb=Math.min(2,fa+1),m=ease(clamp((x-fa-.35)/.5,0,1));
  if(x>=2){fa=2;fb=2;m=0;}
  var cx=MOB?w*.5:w*.66,cy=MOB?h*.34:h*.52,sc=Math.min(w*(MOB?.42:.3),h*.42);
  var ry=t*.12+prog*2.4,rx=-.32+Math.sin(t*.2)*.05,cr=Math.cos(ry),sr=Math.sin(ry),cxr=Math.cos(rx),sxr=Math.sin(rx);
  ctx.globalCompositeOperation='lighter';
  var pts=MOB?null:[];
  for(var k=0;k<N;k++){var p=P[k];F[fa](p,k,t,A);if(m>0)F[fb](p,k,t,B);
   var X=A[0]+(B[0]-A[0])*m,Y=A[1]+(B[1]-A[1])*m,Z=A[2]+(B[2]-A[2])*m;
   if(m>0&&m<1){var sw=Math.sin(m*3.1416)*.35;X+=(p.u-.5)*sw;Y+=(p.v-.5)*sw;Z+=(p.w-.5)*sw;}
   var x1=X*cr-Z*sr,z1=X*sr+Z*cr,y1=Y*cxr-z1*sxr,z2=Y*sxr+z1*cxr;
   var f=2.6/(2.6+z2),px=cx+x1*sc*f,py=cy+y1*sc*f,a=clamp(.45+(1-z2)*.5,.15,1);
   ctx.globalAlpha=a*(k%9===0&&fa===0&&m<.5?1:.75);ctx.fillStyle=k%11===0?COL.i:COL.a;
   var r=(k%9===0?1.5:1)*f*(MOB?1.6:1.9);ctx.fillRect(px-r/2,py-r/2,r,r);
   if(pts&&k%23===0)pts.push(px,py);
  }
  /* signal lines between agents (swarm) or along the stream */
  if(pts){ctx.globalAlpha=.11*(fa===0?1-m:fb===0?m:.4);ctx.strokeStyle=COL.a;ctx.lineWidth=.6;ctx.beginPath();
   for(var q=0;q<pts.length-2;q+=2){var d=Math.abs(pts[q]-pts[q+2])+Math.abs(pts[q+1]-pts[q+3]);if(d<sc*.5){ctx.moveTo(pts[q],pts[q+1]);ctx.lineTo(pts[q+2],pts[q+3]);}}
   ctx.stroke();}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 }
 function loop(now){if(!on)return;draw(now);if(!RM)requestAnimationFrame(loop);}
 function upd(){var r=sec.getBoundingClientRect(),span=r.height-innerHeight;prog=span>0?clamp(-r.top/span,0,1):0;
  var idx=Math.min(2,Math.floor(prog*3));
  if(idx!==cur){cur=idx;worlds.forEach(function(w,i){w.classList.toggle('on',i===idx);w.setAttribute('aria-hidden',i===idx?'false':'true');w.querySelectorAll('a').forEach(function(a){a.tabIndex=i===idx?0:-1;});});labels.forEach(function(l,i){l.classList.toggle('on',i===idx);});}
  if(rail)rail.style.setProperty('--p',prog.toFixed(3));if(RM&&on)draw(performance.now());}
 /* keyboard users: focusing a link in a hidden world scrolls to that world */
 worlds.forEach(function(w,i){w.addEventListener('focusin',function(){if(cur!==i){var r=sec.getBoundingClientRect(),span=r.height-innerHeight;scrollTo(0,scrollY+r.top+span*(i+.5)/3);}});});
 onScroll(upd);upd();
 vis(sec,function(v){var was=on;on=v;if(on&&!was){if(RM)draw(performance.now());else requestAnimationFrame(loop);}});
})();

/* ---------- 2. Chaos to workflow ---------- */
(function(){
 var sec=document.querySelector('.h2-chaos');if(!sec)return;
 var stage=sec.querySelector('.h2-chaos-stage'),svg=sec.querySelector('.h2-chaos-wires'),nodes=[].slice.call(sec.querySelectorAll('.h2-node')),sw=sec.querySelector('.h2-switch');
 var NS='http://www.w3.org/2000/svg',W=0,H=0,mode=0,mix=0,touched=false,on=false,t0=performance.now();
 var chaosPairs=[[0,3],[1,4],[2,5],[0,2],[3,5],[1,5],[4,0]];
 var cw=chaosPairs.map(function(){var p=document.createElementNS(NS,'path');p.setAttribute('class','h2-wire');svg.appendChild(p);return p;});
 var kw=nodes.map(function(){var p=document.createElementNS(NS,'path');p.setAttribute('class','h2-wire');p.style.opacity=0;svg.appendChild(p);return p;});
 var pulses=nodes.map(function(){var c=document.createElementNS(NS,'circle');c.setAttribute('r','3.2');c.setAttribute('class','h2-pulse');svg.appendChild(c);return c;});
 var seeds=nodes.map(function(_,i){return {x:[.08,.62,.3,.78,.12,.5][i],y:[.12,.08,.55,.5,.72,.74][i],ph:i*1.7};});
 var pos=nodes.map(function(){return {x:0,y:0};}),first=true,hot=-2;
 function size(){var r=stage.getBoundingClientRect();W=r.width;H=r.height;svg.setAttribute('viewBox','0 0 '+W+' '+H);}
 size();addEventListener('resize',size);
 function target(i,t){var nw=nodes[i].offsetWidth,nh=nodes[i].offsetHeight,s=seeds[i];
  var cx=W*s.x+Math.sin(t*.5+s.ph)*W*.04,cy=H*s.y+Math.cos(t*.43+s.ph*1.3)*H*.05;
  cx=clamp(cx,8,W-nw-8);cy=clamp(cy,8,H-nh-70);
  if(W<600){var col=[0,1,1,1,0,0][i],row=[0,0,1,2,2,1][i],gx=col?W-nw-8:8,gy=row?H*.56+(row-1)*(nh+12):12;return [cx+(gx-cx)*mix,cy+(gy-cy)*mix,nw,nh];}
  var a=-Math.PI/2+i/nodes.length*6.283,rx=Math.min(W*.36,W/2-nw/2-12),ry=Math.min(H*.32,H/2-nh/2-46);
  var ox=W/2+Math.cos(a)*rx-nw/2,oy=H/2-28+Math.sin(a)*ry-nh/2;
  return [cx+(ox-cx)*mix,cy+(oy-cy)*mix,nw,nh];}
 function frame(now){
  var t=RM?0:(now-t0)/1000;mix+=((mode?1:0)-mix)*(RM?1:.06);
  var cxs=W/2,cys=W<600?H*.32:H/2-28;
  nodes.forEach(function(n,i){var g=target(i,t);if(first||RM){pos[i].x=g[0];pos[i].y=g[1];}else{pos[i].x+=(g[0]-pos[i].x)*.12;pos[i].y+=(g[1]-pos[i].y)*.12;}
   n.style.transform='translate('+pos[i].x.toFixed(1)+'px,'+pos[i].y.toFixed(1)+'px) rotate('+((1-mix)*Math.sin(t*.6+i)*4).toFixed(2)+'deg)';
   n.classList.toggle('hot',i===hot);});
  first=false;
  function c(i){return [pos[i].x+nodes[i].offsetWidth/2,pos[i].y+nodes[i].offsetHeight/2];}
  cw.forEach(function(p,k){var a=c(chaosPairs[k][0]),b=c(chaosPairs[k][1]);var mx=(a[0]+b[0])/2+Math.sin(t+k)*40,my=(a[1]+b[1])/2+Math.cos(t*.8+k)*40;
   p.setAttribute('d','M'+a[0]+' '+a[1]+' Q'+mx+' '+my+' '+b[0]+' '+b[1]);p.style.opacity=(1-mix).toFixed(2);});
  kw.forEach(function(p,i){var a=c(i);var mx=(a[0]+cxs)/2,my=(a[1]+cys)/2;p.setAttribute('d','M'+a[0]+' '+a[1]+' Q'+mx+' '+(my+(i%2?20:-20))+' '+cxs+' '+cys);p.style.opacity=mix.toFixed(2);
   var L=p.getTotalLength?p.getTotalLength():0;if(L){var f=((t*.45+i/6)%1),q=p.getPointAtLength(i===hot?L*(1-f):L*f);pulses[i].setAttribute('cx',q.x);pulses[i].setAttribute('cy',q.y);pulses[i].setAttribute('r',i===hot?'5':'3.2');}});
  if(on&&!RM)requestAnimationFrame(frame);
 }
 function setMode(v){mode=v;sec.classList.toggle('on',!!v);sw.setAttribute('aria-pressed',v?'true':'false');if(RM)frame(performance.now());if(v&&!started){started=true;play(0);}}
 sw.addEventListener('click',function(){touched=true;setMode(mode?0:1);});
 vis(sec,function(v){var was=on;on=v;if(on&&!was)requestAnimationFrame(frame);});
 /* first time the stage is half in view, the switch flips itself once, unless the visitor already used it */
 if('IntersectionObserver' in window)new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();setTimeout(function(){if(!touched&&!mode)setMode(1);},1400);}},{threshold:.55}).observe(stage);
 /* the agent run (illustrative) */
 var S=[
  {from:'From: customer@example.com · Order #4821',text:'Hi, my order arrived damaged. Can I get a replacement before Friday?',hot:[0,2,-1,4,5],
   steps:['Intent: replacement request, damaged item','Order found · delivered 2 days ago · in stock','Policy allows free replacement within 30 days','Replacement order drafted, express shipping','Over the refund limit? No. Auto-approved by rule'],
   out:'Replacement ships today. The customer gets a reply with tracking, and the ticket closes with a full log for your team.'},
  {from:'Website form · New enquiry',text:'We’re a 40-person logistics firm looking to automate quote requests. Budget approved for this quarter.',hot:[0,1,-1,3,5],
   steps:['Company size, industry, need and timing extracted','CRM checked · new account · no open deal','Fits your ideal customer profile: high priority','Deal created, owner assigned, meeting slots offered','Sales lead reviews before the first call'],
   out:'A qualified deal sits in your CRM with notes, and the prospect is offered meeting times within minutes.'},
  {from:'accounts@supplier.example · PDF attached',text:'Invoice INV-2093 for 120 units of packaging, net 30.',hot:[4,2,-1,1,5],
   steps:['Supplier, line items, totals and terms read from PDF','Matched to purchase order and goods received','Quantities match · price matches contract','Bill prepared in your accounting system','Finance approves payment with one click'],
   out:'The invoice is matched, coded and waiting for one-click approval, with any mismatch flagged instead of paid.'}];
 var tabs=[].slice.call(sec.querySelectorAll('[role=tab]')),li=[].slice.call(sec.querySelectorAll('.g-steps li')),from=sec.querySelector('.g-in-from'),txt=sec.querySelector('.g-in-text'),out=sec.querySelector('.g-out-card'),outT=sec.querySelector('.g-out-text'),timers=[],cur=0,started=false;
 function clear(){timers.forEach(clearTimeout);timers=[];}
 function type(el,s){el.textContent='';if(RM){el.textContent=s;return;}var i=0;(function tick(){el.textContent=s.slice(0,++i);if(i<s.length)timers.push(setTimeout(tick,14));})();}
 function play(n){clear();cur=n;var s=S[n];tabs.forEach(function(t,i){t.setAttribute('aria-selected',i===n?'true':'false');t.tabIndex=i===n?0:-1;});
  from.textContent=s.from;txt.textContent=s.text;outT.textContent=s.out;out.classList.remove('done');hot=-2;
  li.forEach(function(l){l.classList.remove('on','now');l.querySelector('.g-sl').textContent='';});
  if(RM){li.forEach(function(l,i){l.classList.add('on');l.querySelector('.g-sl').textContent=s.steps[i];});out.classList.add('done');return;}
  li.forEach(function(l,i){timers.push(setTimeout(function(){if(i)li[i-1].classList.remove('now');l.classList.add('on','now');hot=s.hot[i];type(l.querySelector('.g-sl'),s.steps[i]);},600+i*1300));});
  timers.push(setTimeout(function(){li[li.length-1].classList.remove('now');out.classList.add('done');hot=-2;},600+li.length*1300+300));}
 tabs.forEach(function(t,i){t.addEventListener('click',function(){if(!mode){touched=true;setMode(1);}play(i);});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var k=(i+(e.key==='ArrowRight'?1:2))%3;tabs[k].focus();play(k);}});});
 sec.querySelector('.g-replay').addEventListener('click',function(){play(cur);});
 from.textContent=S[0].from;txt.textContent=S[0].text;outT.textContent=S[0].out;
 frame(performance.now());
})();

/* ---------- 3. Journey: sticky dial ---------- */
(function(){
 var sec=document.querySelector('.h2-journey');if(!sec)return;
 var steps=[].slice.call(sec.querySelectorAll('.h2-steps li')),fg=sec.querySelector('.h2-dial-fg'),n=sec.querySelector('.h2-dial-n'),l=sec.querySelector('.h2-dial-l'),C=540.4,last=-1;
 steps.forEach(function(s){s.querySelectorAll('.h2-art-2 i').forEach(function(b,i){b.style.setProperty('--d',(i*.09).toFixed(2));});});
 function upd(){var vh=innerHeight,idx=0,frac=0;
  steps.forEach(function(s,i){var r=s.getBoundingClientRect();if(r.top<vh*.62){idx=i;frac=clamp((vh*.62-r.top)/Math.max(1,r.height),0,1);}
   s.classList.toggle('on',MOB?r.top<vh*.85:(r.top<vh*.62&&r.bottom>vh*.25)||RM);});
  var p=clamp((idx+frac)/steps.length,0,1);if(fg)fg.style.strokeDashoffset=(C*(1-p)).toFixed(1);
  if(idx!==last){last=idx;if(n)n.textContent=('0'+(idx+1)).slice(-2);if(l)l.textContent=steps[idx].getAttribute('data-l');}}
 onScroll(upd);upd();
})();

/* ---------- 4. Orbit: draggable capability sphere ---------- */
(function(){
 var sec=document.querySelector('.h2-orbit');if(!sec)return;
 var stage=sec.querySelector('.h2-orbit-stage'),cv=sec.querySelector('.h2-orbit-cv'),ctx=cv.getContext('2d'),read=sec.querySelector('.h2-orbit-read'),
     keys=[].slice.call(sec.querySelectorAll('.h2-orbit-keys button')),items=[].slice.call(sec.querySelectorAll('.h2-orbit-list li')),
     GN=['Agents','Automation','Product'];
 var L=items.map(function(li,i){var k=items.length,y=1-(i+.5)/k*2,r=Math.sqrt(1-y*y),th=i*2.39996;return {t:li.textContent,g:+li.getAttribute('data-g'),x:Math.cos(th)*r,y:y,z:Math.sin(th)*r,sx:0,sy:0,sz:0};});
 var D=[];for(var i=0;i<(MOB?160:320);i++){var y=1-(i+.5)/(MOB?160:320)*2,r=Math.sqrt(1-y*y),th=i*2.39996;D.push([Math.cos(th)*r*1.02,y*1.02,Math.sin(th)*r*1.02]);}
 var FONT=(getComputedStyle(root).getPropertyValue('--body')||'sans-serif').trim()||'sans-serif',ax=-.25,ay=0,vx=0,vy=RM?0:.0035,grp=-1,hover=-1,drag=null,on=false,mx=-1e4,my=-1e4;
 function rot(p,o){var cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax);var x=p[0]*cy-p[2]*sy,z=p[0]*sy+p[2]*cy,y=p[1]*cx-z*sx;o[0]=x;o[1]=y;o[2]=p[1]*sx+z*cx;return o;}
 var tmp=[0,0,0];
 function draw(){
  var s=fit(cv),w=s.w,h=s.h,R=Math.min(w,h)*.36,cx=w/2,cy=h/2;
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,w,h);
  /* rings */
  ctx.strokeStyle=COL.a;ctx.globalAlpha=.14;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(cx,cy,R*1.25,R*.32,-.3,0,6.283);ctx.stroke();
  ctx.globalAlpha=.08;ctx.beginPath();ctx.arc(cx,cy,R*1.02,0,6.283);ctx.stroke();
  D.forEach(function(p){rot(p,tmp);var f=3/(3+tmp[2]);ctx.globalAlpha=clamp(.12+(-tmp[2])*.25,.03,.4);ctx.fillStyle=COL.m;ctx.fillRect(cx+tmp[0]*R*f-.7,cy+tmp[1]*R*f-.7,1.4,1.4);});
  L.forEach(function(l){rot([l.x,l.y,l.z],tmp);var f=3/(3+tmp[2]);l.sx=cx+tmp[0]*R*f;l.sy=cy+tmp[1]*R*f;l.sz=tmp[2];});
  /* links inside the selected group */
  ctx.lineWidth=1;
  for(var a=0;a<L.length;a++)for(var b=a+1;b<L.length;b++){if(L[a].g!==L[b].g)continue;if(grp>=0&&L[a].g!==grp)continue;
   var d=Math.hypot(L[a].sx-L[b].sx,L[a].sy-L[b].sy);if(d>R*1.1)continue;ctx.globalAlpha=(grp>=0?.4:.12)*(1-d/(R*1.1));ctx.strokeStyle=COL.a;ctx.beginPath();ctx.moveTo(L[a].sx,L[a].sy);ctx.lineTo(L[b].sx,L[b].sy);ctx.stroke();}
  /* labels, back to front */
  hover=-1;var best=1e9;
  L.map(function(l,i){return i;}).sort(function(p,q){return L[q].sz-L[p].sz;}).forEach(function(i){var l=L[i],front=-l.sz,dim=grp>=0&&l.g!==grp;
   var fs=(MOB?10:12)+front*(MOB?3:4.5);ctx.font=(front>.3&&!dim?'600 ':'400 ')+fs.toFixed(1)+'px '+FONT;
   var tw=ctx.measureText(l.t).width,dd=Math.hypot(mx-l.sx,my-l.sy);if(dd<Math.max(30,tw/2)&&front>-.2&&dd<best){best=dd;hover=i;}
   ctx.globalAlpha=dim?.08:clamp(.28+front*.7,.15,1);
   ctx.fillStyle=COL.a;ctx.beginPath();ctx.arc(l.sx,l.sy,(front>0?3:2),0,6.283);ctx.fill();
   ctx.fillStyle=(hover===i||(!dim&&front>.55))?COL.i:COL.m;ctx.textAlign='center';ctx.fillText(l.t,l.sx,l.sy-8);});
  if(hover>=0){var hl=L[hover];ctx.globalAlpha=1;ctx.strokeStyle=COL.a;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(hl.sx,hl.sy,9,0,6.283);ctx.stroke();
   if(read)read.textContent=GN[hl.g]+' · '+hl.t;stage.style.cursor='pointer';}else stage.style.cursor='';
  ctx.globalAlpha=1;
 }
 function loop(){if(!on)return;if(!drag){ay+=vy;ax+=vx;vx*=.95;if(!RM)vy+=(.0035-vy)*.02;ax+=(-.25-ax)*.01;}draw();if(!RM)requestAnimationFrame(loop);}
 stage.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};try{stage.setPointerCapture(e.pointerId);}catch(_){}});
 stage.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;
  if(drag){var dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY};vy=dx*.006;vx=dy*.004;ay+=vy;ax=clamp(ax+vx,-1.2,1.2);}if(RM)draw();});
 stage.addEventListener('pointerup',function(){drag=null;});stage.addEventListener('pointercancel',function(){drag=null;});
 stage.addEventListener('pointerleave',function(){mx=my=-1e4;if(RM)draw();});
 stage.addEventListener('click',function(){if(hover>=0){var g=L[hover].g;setGroup(grp===g?-1:g);}});
 function setGroup(g){grp=g;keys.forEach(function(k){k.setAttribute('aria-pressed',+k.getAttribute('data-g')===g?'true':'false');});
  if(read)read.textContent=g<0?L.length+' capabilities across three groups':GN[g]+': '+L.filter(function(l){return l.g===g;}).map(function(l){return l.t;}).join(', ');
  if(g>=0){var tg=L.filter(function(l){return l.g===g;}),mxx=0,mzz=0;tg.forEach(function(l){mxx+=l.x;mzz+=l.z;});var target=Math.atan2(mxx,-mzz);
   var d=((target-ay)%6.283+9.425)%6.283-3.1416;if(RM){ay+=d;}else{var st=performance.now();(function spin(n){var k=clamp((n-st)/900,0,1),e=ease(k);ay=ay+(d*(e-(spin.p||0)));spin.p=e;if(k<1)requestAnimationFrame(spin);})(st);}}
  draw();}
 keys.forEach(function(k){k.addEventListener('click',function(){setGroup(+k.getAttribute('data-g'));});});
 if(read)read.textContent=L.length+' capabilities across three groups';
 vis(stage,function(v){var was=on;on=v;if(on&&!was){if(RM)draw();else requestAnimationFrame(loop);}});
 addEventListener('resize',function(){if(on)draw();});
})();

/* ---------- 5. Manifest: lines fill with light as you read ---------- */
(function(){
 var lines=[].slice.call(document.querySelectorAll('.h2-lines li'));if(!lines.length)return;
 function upd(){var vh=innerHeight;lines.forEach(function(li){var r=li.getBoundingClientRect(),f=RM?1:clamp((vh*.88-r.top)/(vh*.42),0,1);
  li.querySelector('.h2-ln-t').style.setProperty('--f',(f*100).toFixed(1)+'%');li.classList.toggle('on',f>.55);});}
 onScroll(upd);upd();
})();

/* ---------- 6. Portals: the glow follows the pointer ---------- */
(function(){
 [].forEach.call(document.querySelectorAll('.h2-door'),function(d){
  d.addEventListener('pointermove',function(e){var r=d.getBoundingClientRect();var a=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI;d.style.setProperty('--r',(a+90).toFixed(0)+'deg');});});
})();

/* entrance motion for headings, using the site's GSAP when present */
function motion(){
 if(RM||!window.gsap||!window.ScrollTrigger)return;gsap.registerPlugin(ScrollTrigger);
 gsap.utils.toArray('.h2-chaos-h,.h2-journey-h,.h2-orbit-h,.h2-portals-h').forEach(function(el){gsap.from(el,{opacity:0,y:50,skewY:2,duration:1.2,ease:'power4.out',scrollTrigger:{trigger:el,start:'top 88%'}});});
 gsap.from('.h2-chaos-stage',{clipPath:'inset(12% 8% 12% 8% round 1.6rem)',duration:1.4,ease:'power3.inOut',scrollTrigger:{trigger:'.h2-chaos-stage',start:'top 85%'}});
 gsap.from('.h2-door',{y:80,opacity:0,rotateX:-12,transformOrigin:'50% 100%',duration:1.1,ease:'power3.out',stagger:.12,scrollTrigger:{trigger:'.h2-doors',start:'top 85%'}});
 gsap.from('.h2-orbit-stage',{scale:.7,opacity:0,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.h2-orbit-stage',start:'top 85%'}});
}
if(document.readyState==='complete')setTimeout(motion,50);else addEventListener('load',function(){setTimeout(motion,50);});
})();
