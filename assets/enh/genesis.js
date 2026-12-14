/* TechGen Labs — Genesis enhancement layer.
   Added on top of every page. It never removes or replaces an original effect:
   it adds a hero sculpture, card light, reading tools and a scroll line. */
(function(){
'use strict';
var doc=document.documentElement;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var MOBILE=matchMedia('(max-width: 768px)').matches;
var FINE=matchMedia('(pointer: fine)').matches;
var page=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
doc.classList.add('g-on');

function accent(){return (getComputedStyle(doc).getPropertyValue('--accent')||'#6f9ceb').trim();}
function ink(){return (getComputedStyle(doc).getPropertyValue('--ink')||'#f0f1f4').trim();}
function rgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(function(c){return c+c}).join('');var n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255];}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function rng(seed){return function(){seed=(seed+0x6D2B79F5)|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

/* ---------- 1. Scroll line ---------- */
var pbar=document.createElement('div');pbar.className='g-progress';pbar.setAttribute('aria-hidden','true');document.body.appendChild(pbar);
function onScroll(){var h=doc.scrollHeight-innerHeight;pbar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- 2. Hero sculptures ---------- */
var TAU=Math.PI*2;
var SHAPES={
 star:function(n,R,o){var p=[],k=o.k||8;for(var i=0;i<n;i++){var a=R()*TAU,seg=Math.floor(a/(TAU/k)),f=(a/(TAU/k))-seg;var r=f<.5?1-f*1.32:.34+(f-.5)*1.32;var s=Math.sqrt(R());var z=(R()-.5)*.5*(1-s*.6);var rr=R()<.55?r:r*s;p.push([Math.cos(a)*rr*1.2,Math.sin(a)*rr*1.2,z]);}return p;},
 knot:function(n,R,o){var p=[],P=o.p||2,Q=o.q||3;for(var i=0;i<n;i++){var t=R()*TAU,u=R()*TAU,r=.16;var cx=(1+.45*Math.cos(Q*t))*Math.cos(P*t),cy=(1+.45*Math.cos(Q*t))*Math.sin(P*t),cz=.45*Math.sin(Q*t);p.push([cx*.78+Math.cos(u)*r*.6,cy*.78+Math.sin(u)*r*.6,cz*.9+Math.sin(u+t)*r*.5]);}return p;},
 helix:function(n,R,o){var p=[],turns=o.t||3;for(var i=0;i<n;i++){var t=R(),a=t*TAU*turns,y=(t-.5)*2.6;if(R()<.82){var s=R()<.5?0:Math.PI;p.push([Math.cos(a+s)*.62+(R()-.5)*.05,y,Math.sin(a+s)*.62+(R()-.5)*.05]);}else{var f=R()*2-1;var tt=Math.round(t*turns*6)/(turns*6),aa=tt*TAU*turns;p.push([Math.cos(aa)*.62*f,(tt-.5)*2.6,Math.sin(aa)*.62*f]);}}return p;},
 sphere:function(n,R,o){var p=[],g=Math.PI*(3-Math.sqrt(5)),b=o.b||9;for(var i=0;i<n;i++){var y=1-(i/(n-1))*2,r=Math.sqrt(1-y*y),a=g*i;var band=Math.round((y+1)*b/2)/(b/2)-1;var yy=R()<.5?band:y;var rr=Math.sqrt(Math.max(0,1-yy*yy));p.push([Math.cos(a)*rr*1.05,yy*1.05,Math.sin(a)*rr*1.05]);}return p;},
 torus:function(n,R,o){var p=[],a1=o.r||.38;for(var i=0;i<n;i++){var u=R()*TAU,v=R()*TAU;var w=Math.round(v/(TAU/18))*(TAU/18);if(R()<.5)v=w;p.push([(1+a1*Math.cos(v))*Math.cos(u)*.82,a1*Math.sin(v)*.82,(1+a1*Math.cos(v))*Math.sin(u)*.82]);}return p;},
 wave:function(n,R,o){var p=[],f=o.f||2.2;for(var i=0;i<n;i++){var x=R()*2-1,z=R()*2-1;if(R()<.6){x=Math.round(x*14)/14;}p.push([x*1.35,Math.sin(x*f*Math.PI+z*2)*.28*Math.cos(z*1.4)+Math.cos(z*3)*.08,z*1.1]);}return p;},
 mobius:function(n,R){var p=[];for(var i=0;i<n;i++){var u=R()*TAU,v=(R()*2-1)*.42;if(R()<.4)v=R()<.5?-.42:.42;p.push([(1+v*Math.cos(u/2))*Math.cos(u),v*Math.sin(u/2)*1.2,(1+v*Math.cos(u/2))*Math.sin(u)]);}return p;},
 cube:function(n,R,o){var p=[],d=o.d||3;for(var i=0;i<n;i++){var c=[R()*2-1,R()*2-1,R()*2-1];var ax=Math.floor(R()*3),ay=(ax+1+Math.floor(R()*2))%3;c[ax]=Math.round((c[ax]+1)*(d-1)/2)/((d-1)/2)-1;c[ay]=Math.round((c[ay]+1)*(d-1)/2)/((d-1)/2)-1;p.push([c[0]*.78,c[1]*.78,c[2]*.78]);}return p;},
 rings:function(n,R,o){var p=[],k=o.k||3;for(var i=0;i<n;i++){var j=Math.floor(R()*k),a=R()*TAU,r=1-j*.16,th=j*Math.PI/k+.3;var x=Math.cos(a)*r,y=Math.sin(a)*r*Math.cos(th),z=Math.sin(a)*r*Math.sin(th);var w=(R()-.5)*.04;p.push([x+w,y+w,z]);}for(var m=0;m<n*.06;m++){var s=R()*.18;p.push([(R()-.5)*s,(R()-.5)*s,(R()-.5)*s]);}return p;},
 vortex:function(n,R,o){var p=[],arms=o.a||3;for(var i=0;i<n;i++){var t=Math.pow(R(),.7),arm=Math.floor(R()*arms),a=t*7+arm*TAU/arms+(R()-.5)*.35*t;var r=t*1.15;p.push([Math.cos(a)*r,(1-t)*1.1-.55+(R()-.5)*.05,Math.sin(a)*r]);}return p;},
 shell:function(n,R){var p=[];for(var i=0;i<n;i++){var t=R()*TAU*2.2,v=R()*TAU,e=Math.exp(.16*t)*.16;var r=e*(1+.6*Math.cos(v));p.push([r*Math.cos(t)-.3,e*.6*Math.sin(v)+e*1.1-.6,r*Math.sin(t)]);}return p;},
 ico:function(n,R){var t=(1+Math.sqrt(5))/2,V=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]],E=[];for(var i=0;i<12;i++)for(var j=i+1;j<12;j++){var dx=V[i][0]-V[j][0],dy=V[i][1]-V[j][1],dz=V[i][2]-V[j][2];if(Math.abs(dx*dx+dy*dy+dz*dz-4)<.01)E.push([i,j]);}var p=[];for(var k=0;k<n;k++){var e=E[Math.floor(R()*E.length)],f=R(),s=R()<.7?.62:.3;var a=V[e[0]],b=V[e[1]];p.push([(a[0]+(b[0]-a[0])*f)*s,(a[1]+(b[1]-a[1])*f)*s,(a[2]+(b[2]-a[2])*f)*s]);}return p;},
 ribbon:function(n,R,o){var p=[],tw=o.tw||2;for(var i=0;i<n;i++){var t=R()*2-1,w=(R()*2-1)*.28;if(R()<.4)w=R()<.5?-.28:.28;var a=t*Math.PI*tw;var cx=t*1.4,cy=Math.sin(t*3)*.35,cz=Math.cos(t*2.2)*.3;p.push([cx,cy+Math.cos(a)*w,cz+Math.sin(a)*w]);}return p;},
 gem:function(n,R){var p=[];for(var i=0;i<n;i++){var x=R()*2-1,y=R()*2-1,z=R()*2-1,s=Math.abs(x)+Math.abs(y)*.8+Math.abs(z);if(R()<.5){x/=s;y/=s;z/=s;}else{var q=Math.max(Math.abs(x),Math.abs(z));y=(R()<.5?-1:1)*(1-q)*1.25;}p.push([x*1.1,y*1.1,z*1.1]);}return p;},
 bars:function(n,R,o){var p=[],c=o.c||7;for(var i=0;i<n;i++){var b=Math.floor(R()*c),h=.25+Math.abs(Math.sin(b*1.7+1))*1.3;var x=(b/(c-1))*2-1;var y=R()*h-.8;p.push([x*1.1+(R()-.5)*.12,y,(R()-.5)*.12+(b%2?.2:-.2)]);}return p;},
 orbit:function(n,R){var p=[];for(var i=0;i<n;i++){var k=R();if(k<.35){var a=R()*TAU,b=Math.acos(R()*2-1),r=.35;p.push([r*Math.sin(b)*Math.cos(a),r*Math.cos(b),r*Math.sin(b)*Math.sin(a)]);}else{var j=Math.floor(R()*4),a2=R()*TAU,rr=.6+j*.17,tilt=j*.7;p.push([Math.cos(a2)*rr,Math.sin(a2)*rr*Math.sin(tilt)*.5,Math.sin(a2)*rr*Math.cos(tilt)]);}}return p;},
 grid:function(n,R){var p=[];for(var i=0;i<n;i++){var x=Math.round((R()*2-1)*6)/6,z=Math.round((R()*2-1)*6)/6;var y=Math.sin(x*3)*Math.cos(z*3)*.18;var t=R();if(t<.5){x+=(R()-.5)*.33;}else{z+=(R()-.5)*.33;}p.push([x*1.2,y-.1,z*1.2]);}return p;}
};
/* Each page gets its own form, so no two service pages look the same. */
var MAP={
 'service-ai-agents':['knot',{p:2,q:3}],'service-ai-chatbots':['sphere',{b:7}],'service-voice-ai-agents':['wave',{f:3.2}],
 'service-workflow-automation':['helix',{t:3}],'service-crm-automation':['torus',{r:.42}],'service-lead-generation-systems':['vortex',{a:4}],
 'service-ui-ux-design':['cube',{d:3}],'service-product-design':['gem',{}],'service-website-design':['grid',{}],
 'service-mobile-app-design':['ribbon',{tw:1.5}],'service-branding':['star',{k:8}],'service-logo-design':['star',{k:6}],
 'service-motion-design':['mobius',{}],'service-design-systems':['ico',{}],
 'service-saas-development':['rings',{k:3}],'service-web-development':['cube',{d:4}],'service-mobile-development':['ribbon',{tw:3}],
 'service-custom-software':['knot',{p:3,q:5}],'service-api-integrations':['rings',{k:4}],
 'service-seo':['vortex',{a:2}],'service-conversion-optimization':['shell',{}],'service-analytics':['bars',{c:9}],'service-marketing-automation':['helix',{t:5}],
 'services':['star',{k:8}],'about':['orbit',{}],'work':['ico',{}],'contact':['torus',{r:.3}],'blog':['wave',{f:2}]
};
var ARTICLE_SHAPES=['knot','sphere','helix','torus','mobius','vortex','shell','ico','ribbon','gem','rings'];

function Sculpture(host,kind,opt,mode,seed){
 var cv=document.createElement('canvas');cv.className='g-sculpt g-sculpt-'+mode;cv.setAttribute('aria-hidden','true');host.appendChild(cv);
 var ST=RM||mode==='still';var ctx=cv.getContext('2d'),R=rng(hash(seed||page)),N=mode==='still'?650:MOBILE?900:(mode==='article'?1300:mode==='mini'?900:2200);
 var tgt=SHAPES[kind](N,R,opt||{}),pts=[];
 for(var i=0;i<tgt.length;i++){var a=R()*TAU,b=Math.acos(R()*2-1),r=2.6+R()*2.4;pts.push({x:tgt[i][0],y:tgt[i][1],z:tgt[i][2],sx:r*Math.sin(b)*Math.cos(a),sy:r*Math.cos(b),sz:r*Math.sin(b)*Math.sin(a),d:R()*.6,s:.6+R()*.9});}
 var W=0,H=0,DPR=Math.min(devicePixelRatio||1,MOBILE?1.5:2),t0=performance.now(),mx=0,my=0,tx=0,ty=0,vis=true,col=rgb(accent()),ic=rgb(ink()),frame=0,leave=0;
 var spin=.00011+(hash(page)%7)*.000012,tilt=.35+((hash(page)>>3)%5)*.08;
 function size(){var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.max(1,W*DPR);cv.height=Math.max(1,H*DPR);}
 size();addEventListener('resize',size);
 if(FINE)host.addEventListener('pointermove',function(e){var r=host.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;});
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&(!ST||!drawn)){if(ST)size();requestAnimationFrame(draw);}}).observe(host);var drawn=false;
 function ease(x){return x<0?0:x>1?1:1-Math.pow(1-x,4);}
 function draw(now){
  if(!vis&&!ST)return;drawn=true;
  if(++frame%40===1){col=rgb(accent());ic=rgb(ink());}
  var t=ST?2600:(now-t0);mx+=(tx-mx)*.05;my+=(ty-my)*.05;
  var hr=host.getBoundingClientRect();leave=ST?0:Math.max(0,Math.min(1,-hr.top/(hr.height*.9)));
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);
  var ry=t*spin+mx*1.1,rx=tilt*Math.sin(t*.00007)+my*.8,cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx);
  var S=Math.min(W,H)*(mode==='article'?.36:mode==='mini'?.38:.34)*(1+leave*.25),ox=W/2,oy=H/2;
  var g=ctx.createRadialGradient(ox,oy,0,ox,oy,S*1.6);g.addColorStop(0,'rgba('+col+','+(.16*(1-leave))+')');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.globalCompositeOperation='lighter';
  for(var i=0;i<pts.length;i++){var p=pts[i];var k=ease((t-300-p.d*900)/1500);var bx=p.sx+(p.x-p.sx)*k,by=p.sy+(p.y-p.sy)*k,bz=p.sz+(p.z-p.sz)*k;
   if(leave>0){var L=leave*leave*(1.5+p.d*2);bx+=p.sx*L*.5;by+=p.sy*L*.5;bz+=p.sz*L*.5;}
   var x1=bx*cy-bz*sy,z1=bx*sy+bz*cy,y1=by*cx-z1*sx,z2=by*sx+z1*cx;var f=3.2/(3.2+z2);var X=ox+x1*S*f,Y=oy+y1*S*f;
   var dep=(1-z2)*.5;if(dep<0)dep=0;if(dep>1)dep=1;var a=(.12+dep*.75)*(.35+k*.65)*(1-leave*.8);var m=dep*dep;
   ctx.fillStyle='rgba('+Math.round(col[0]+(ic[0]-col[0])*m)+','+Math.round(col[1]+(ic[1]-col[1])*m)+','+Math.round(col[2]+(ic[2]-col[2])*m)+','+a.toFixed(3)+')';
   var r=p.s*f*(MOBILE?1:1.15);ctx.fillRect(X-r/2,Y-r/2,r,r);}
  ctx.globalCompositeOperation='source-over';
  if(!ST)requestAnimationFrame(draw);
 }
 requestAnimationFrame(draw);
 document.addEventListener('visibilitychange',function(){if(!document.hidden&&vis&&!ST)requestAnimationFrame(draw);});
}

window.GSculpt=Sculpture;
var phero=document.querySelector('header.phero');
var article=document.querySelector('article.article');
if(phero&&!/^(service-|services$|about$|work$)/.test(page)){var m=MAP[page]||['star',{k:8}];Sculpture(phero,m[0],m[1],'hero');}
else if(article&&innerWidth>=1180){var h1=article.querySelector('h1');if(h1){var box=document.createElement('div');box.className='g-art-hero';article.parentNode.insertBefore(box,article);Sculpture(box,ARTICLE_SHAPES[hash(page)%ARTICLE_SHAPES.length],{p:2+hash(page)%3,q:3+hash(page)%4,t:3,a:3},'article');}}

/* ---------- 2b. Blog: generated covers, search and topics ---------- */
var posts=document.getElementById('posts');
if(posts){
 var SH=['knot','sphere','helix','torus','mobius','vortex','shell','ico','ribbon','gem','rings','wave','orbit','bars'];
 var covers=function(){[].slice.call(posts.querySelectorAll('.card .cover .ph')).forEach(function(ph){if(ph.dataset.g)return;ph.dataset.g=1;var href=ph.closest('.card').getAttribute('href')||'';ph.classList.add('g-ph');GSculpt(ph,SH[hash(href)%SH.length],{p:2+hash(href)%3,q:3+hash(href)%4,k:3+hash(href)%3,t:3,a:3,b:8},'still',href);});};
 var TOP=[['All',''],['AI agents','agent'],['Automation','automat|zapier|workflow|document|rpa'],['Voice and chat','voice|chatbot|appointment'],['CRM and leads','crm|lead'],['Cost and planning','cost|roi|timeline|pilot|build vs|choose|security']];
 var fbar=document.createElement('div');fbar.className='g-blogbar';
 fbar.innerHTML='<label class="g-search"><span class="g-vh">Search articles</span><input type="search" placeholder="Search articles" autocomplete="off"></label><div class="g-topics" role="group" aria-label="Topics"></div><p class="g-count" aria-live="polite"></p>';
 posts.parentNode.insertBefore(fbar,posts);
 var tg=fbar.querySelector('.g-topics'),inp=fbar.querySelector('input'),cnt=fbar.querySelector('.g-count'),topic='';
 TOP.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.textContent=t[0];b.setAttribute('aria-pressed',i?'false':'true');b.addEventListener('click',function(){topic=t[1];[].forEach.call(tg.children,function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});apply();});tg.appendChild(b);});
 var apply=function(){var q=inp.value.trim().toLowerCase(),re=topic?new RegExp(topic,'i'):null,n=0,cs=posts.querySelectorAll('.card');[].forEach.call(cs,function(c){var tx=(c.querySelector('h3')||c).textContent;var ok=(!q||tx.toLowerCase().indexOf(q)>=0||(c.querySelector('p')||{textContent:''}).textContent.toLowerCase().indexOf(q)>=0)&&(!re||re.test(tx));c.hidden=!ok;if(ok)n++;});cnt.textContent=n+' of '+cs.length+' articles';};
 inp.addEventListener('input',apply);
 covers();apply();
 if('MutationObserver' in window)new MutationObserver(function(){covers();apply();}).observe(posts,{childList:true});
}

/* ---------- 2c. Mobile quick-contact pill ---------- */
if(MOBILE&&page!=='contact'){
 var qc=document.createElement('a');qc.className='g-qc';qc.href='contact.html';qc.innerHTML='Start a project <span aria-hidden="true">&#8599;</span>';document.body.appendChild(qc);
 var ft=document.querySelector('footer');
 var qcs=function(){var show=scrollY>innerHeight*.8;if(ft&&ft.getBoundingClientRect().top<innerHeight)show=false;qc.classList.toggle('on',show);};
 addEventListener('scroll',qcs,{passive:true});qcs();
}

/* ---------- 3. Light-following cards ---------- */
if(FINE&&!RM){
 var SEL='.dcard,.out,.wcard,.pcard,.post-card,.bcard,.card,.vcard,.pr,.step,.faq details,.tldr,.megafeat,.svc-m .scard';
 document.addEventListener('pointermove',function(e){var el=e.target.closest&&e.target.closest(SEL);if(!el)return;var r=el.getBoundingClientRect();
  el.style.setProperty('--gx',(e.clientX-r.left)+'px');el.style.setProperty('--gy',(e.clientY-r.top)+'px');el.classList.add('g-lit');
  if(el.classList.contains('dcard')||el.classList.contains('wcard')||el.classList.contains('pcard')){var px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform='perspective(900px) rotateX('+(-py*4).toFixed(2)+'deg) rotateY('+(px*5).toFixed(2)+'deg)';}
 },{passive:true});
 document.addEventListener('pointerout',function(e){var el=e.target.closest&&e.target.closest(SEL);if(el&&!el.contains(e.relatedTarget)){el.classList.remove('g-lit');if(el.style.transform.indexOf('perspective')===0)el.style.transform='';}},{passive:true});
}

/* ---------- 4. Articles: contents, chapter numbers, reading time ---------- */
if(article){
 doc.classList.add('g-article');
 var hs=[].slice.call(article.querySelectorAll('.blocks > h2'));
 hs.forEach(function(h,i){if(!h.id)h.id=h.textContent.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||('s'+i);h.setAttribute('data-n',(i<9?'0':'')+(i+1));});
 var words=(article.innerText||'').split(/\s+/).length,meta=article.querySelector('.meta');
 if(meta&&!meta.querySelector('.g-rt')){var rt=document.createElement('span');rt.className='g-rt';rt.textContent=' · '+Math.max(1,Math.round(words/230))+' min read';meta.appendChild(rt);}
 if(hs.length>2&&innerWidth>=1180){
  var toc=document.createElement('nav');toc.className='g-toc';toc.setAttribute('aria-label','On this page');
  var t='<p>On this page</p><ol>';hs.forEach(function(h){t+='<li><a href="#'+h.id+'">'+h.textContent.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')+'</a></li>';});toc.innerHTML=t+'</ol>';
  article.parentNode.insertBefore(toc,article);
  var links=[].slice.call(toc.querySelectorAll('a'));
  var ftr=document.querySelector('footer');if(ftr)addEventListener('scroll',function(){toc.style.opacity=ftr.getBoundingClientRect().top<innerHeight*.95?'0':'';toc.style.pointerEvents=toc.style.opacity==='0'?'none':'';},{passive:true});
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id);});}});},{rootMargin:'-20% 0px -70% 0px'});hs.forEach(function(h){io.observe(h);});}
 }
 if(!RM&&'IntersectionObserver' in window){var items=[].slice.call(article.querySelectorAll('.blocks > *'));items.forEach(function(el){if(el.getBoundingClientRect().top>innerHeight)el.classList.add('g-rise');});
  var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('g-in');io2.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});items.forEach(function(el){if(el.classList.contains('g-rise'))io2.observe(el);});}
}
})();
