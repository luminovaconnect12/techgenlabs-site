/* Service master layer: motion engine for the per-page recipes set on <body> (see build_master.py). */
(function(){
'use strict';
var B=document.body,D=B.dataset;if(!D.svm)return;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('fx-reduce');
var MQ=matchMedia('(max-width: 900px)'),FINE=matchMedia('(pointer: fine)').matches;
var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
function clamp(v,a,b){return v<a?a:v>b?b:v;}
var GL='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>';

/* --- text motion: split into words, keep inline elements --- */
function split(el){if(el.dataset.split)return [];el.dataset.split='1';var words=[];
 (function walk(n){[].slice.call(n.childNodes).forEach(function(c){
  if(c.nodeType===3){var parts=c.textContent.split(/(\s+)/),f=document.createDocumentFragment();
   parts.forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p));return;}
    var w=document.createElement('span');w.className='svm-wd';var i=document.createElement('span');i.textContent=p;w.appendChild(i);f.appendChild(w);words.push(i);});
   c.parentNode.replaceChild(f,c);}
  else if(c.nodeType===1&&!/^(BR|SVG)$/.test(c.tagName))walk(c);});})(el);
 var n=words.length;words.forEach(function(w,k){w.style.setProperty('--i',k);w.style.setProperty('--c',((k-(n-1)/2)/Math.max(1,n/2)).toFixed(2));});
 el.classList.add('svm-tx');return words;}
function scramble(spans,delay){if(RM)return;spans.forEach(function(s,k){var fin=s.textContent,t0=0,dur=700+k*90;
 setTimeout(function(){var st=performance.now();(function tick(now){var p=(now-st)/dur;if(p>=1){s.textContent=fin;return;}
  var keep=Math.floor(fin.length*p),o=fin.slice(0,keep);for(var j=keep;j<fin.length;j++)o+=fin[j]===' '?' ':GL[Math.floor(Math.random()*GL.length)];s.textContent=o;requestAnimationFrame(tick);})(st);},delay+k*60);});}
function play(el,delay){if(el.classList.contains('on'))return;el.classList.add('on');if(D.e==='4')scramble($$('.svm-wd>span',el),delay||0);}

/* --- reveal observer --- */
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;io.unobserve(t);
 if(t.classList.contains('svm-tx'))play(t);else if(t.classList.contains('svm-close'))closeOn(t);else t.classList.add('on');});},{rootMargin:'0px 0px -12% 0px'}):null;
function watch(el){if(RM||!io){el.classList.add('on');return;}io.observe(el);}

/* ---------- HERO ---------- */
var hero=$('.svm-hero'),h1=hero&&($('.svm-title',hero)||$('h1',hero));
if(hero){
 if(h1){split(h1);setTimeout(function(){play(h1,200);},RM?0:380);}
 setTimeout(function(){hero.classList.add('svm-live');},RM?0:900);
 if(FINE&&!RM){var raf=0,mx=.7,my=.4;
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height;
   if(!raf)raf=requestAnimationFrame(function(){raf=0;hero.style.setProperty('--mx',(mx*100).toFixed(1)+'%');hero.style.setProperty('--my',(my*100).toFixed(1)+'%');
    hero.style.setProperty('--px',(mx-.5).toFixed(3));hero.style.setProperty('--py',(my-.5).toFixed(3));
    var st=$('.sw-stage',hero);if(st&&!MQ.matches){st.style.setProperty('--ry',((mx-.6)*10).toFixed(2)+'deg');st.style.setProperty('--rx',((.5-my)*7).toFixed(2)+'deg');}});});
  hero.addEventListener('pointerleave',function(){var st=$('.sw-stage',hero);if(st){st.style.setProperty('--rx','0deg');st.style.setProperty('--ry','0deg');}});}
}
$$('h2.svm-h').forEach(function(h){split(h);watch(h);});

/* ---------- A: deliverables ---------- */
var A=$('.svm-a'),scrollers=[];
if(A){var cards=$$('.dcard',A),dl=$('.deliv',A),a=D.a;
 cards.forEach(function(c,i){c.style.setProperty('--i',i);});
 var pinOK=function(){return !RM&&!MQ.matches;};
 if(a==='1'){var prog=document.createElement('div');prog.className='svm-prog';prog.innerHTML='<i></i>';dl.parentNode.appendChild(prog);
  var trk=document.createElement('div');trk.className='svm-trk';dl.parentNode.insertBefore(trk,dl);trk.appendChild(dl);var setup1=function(){if(!pinOK()){A.classList.remove('svm-pin');A.style.height='';dl.style.transform='';dl.style.removeProperty('--cw');return;}A.classList.add('svm-pin');var tcs=getComputedStyle(trk),tw=trk.clientWidth-parseFloat(tcs.paddingLeft)-parseFloat(tcs.paddingRight),gap=parseFloat(getComputedStyle(dl).columnGap)||22,rem=parseFloat(getComputedStyle(document.documentElement).fontSize)||16,k=Math.max(1,Math.min(cards.length,Math.floor((tw+gap)/(24*rem+gap))));dl.style.setProperty('--cw',((tw-gap*(k-1))/k).toFixed(1)+'px');var extra=Math.max(0,dl.scrollWidth-tw);A.style.height=(innerHeight+extra)+'px';A.dataset.extra=extra;A.classList.toggle('svm-fit',extra<1);};
  setup1();addEventListener('resize',setup1);
  scrollers.push(function(){if(!A.classList.contains('svm-pin'))return;var r=A.getBoundingClientRect(),span=r.height-innerHeight,p=span>0?clamp(-r.top/span,0,1):0;dl.style.transform='translateX('+(-p*(+A.dataset.extra||0)).toFixed(1)+'px)';prog.style.setProperty('--p',p.toFixed(3));});}
 if(a==='2'){scrollers.push(function(){cards.forEach(function(c,i){var nx=cards[i+1];if(!nx||RM){c.style.setProperty('--s',1);c.style.setProperty('--b',1);return;}
  var a1=c.getBoundingClientRect(),b1=nx.getBoundingClientRect(),k=clamp(1-(b1.top-a1.top)/Math.max(1,a1.height),0,1);c.style.setProperty('--s',(1-k*.06).toFixed(3));c.style.setProperty('--b',(1-k*.45).toFixed(3));});});}
 if(a==='3'||a==='6'||a==='7'||a==='8'){cards.forEach(function(c,i){c.style.transitionDelay=(a==='8'?i*120:a==='7'?i*150:0)+'ms';watch(c);});}
 if(a==='4'){var ring=document.createElement('div');ring.className='svm-ringc';cards.forEach(function(c){ring.appendChild(c);});dl.appendChild(ring);
  var setup4=function(){if(!pinOK()){A.classList.remove('svm-pin');A.style.height='';cards.forEach(function(c){dl.appendChild(c);watch(c);});if(ring.parentNode)ring.parentNode.removeChild(ring);return;}if(ring.parentNode!==dl)dl.appendChild(ring);cards.forEach(function(c){ring.appendChild(c);});A.classList.add('svm-pin');A.style.height='280vh';};
  setup4();
  scrollers.push(function(){if(!A.classList.contains('svm-pin'))return;var r=A.getBoundingClientRect(),span=r.height-innerHeight,p=span>0?clamp(-r.top/span,0,1):0,rot=-p*270;ring.style.setProperty('--rot',rot.toFixed(1)+'deg');
   var f=Math.round(-rot/90)%4;cards.forEach(function(c,i){c.classList.toggle('front',i===f);});});}
 if(a==='5'){var side=document.createElement('div');side.className='svm-side';var h=$('h2',A);h.parentNode.insertBefore(side,h);side.appendChild(h);
  var cnt=document.createElement('div');cnt.className='svm-count';cnt.setAttribute('aria-hidden','true');side.appendChild(cnt);var pr=document.createElement('div');pr.className='svm-prog';pr.innerHTML='<i></i>';side.appendChild(pr);
  scrollers.push(function(){var cur=0;cards.forEach(function(c,i){if(c.getBoundingClientRect().top<innerHeight*.55)cur=i;});cards.forEach(function(c,i){c.classList.toggle('svm-cur',i===cur||RM||MQ.matches);});
   cnt.innerHTML=('0'+(cur+1)).slice(-2)+'<small> / '+('0'+cards.length).slice(-2)+'</small>';pr.style.setProperty('--p',((cur+1)/cards.length).toFixed(3));});}
 if(a==='6'||a==='7'){var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','svm-link');svg.setAttribute('aria-hidden','true');var path=document.createElementNS('http://www.w3.org/2000/svg','path');svg.appendChild(path);dl.insertBefore(svg,dl.firstChild);
  if(a==='7'){var core=document.createElement('div');core.className='svm-core';core.setAttribute('aria-hidden','true');core.textContent='TechGen Labs';dl.appendChild(core);}
  var draw=function(){var R=dl.getBoundingClientRect(),d='';
   if(a==='6'){cards.forEach(function(c,i){var r=c.getBoundingClientRect(),x=r.left-R.left+28,y=r.top-R.top+r.height/2;d+=(i?'L':'M')+x.toFixed(0)+' '+y.toFixed(0)+' ';if(i<cards.length-1){var n=cards[i+1].getBoundingClientRect();d+='L'+x.toFixed(0)+' '+(n.top-R.top+n.height/2).toFixed(0)+' ';}});}
   else{var cr=core.getBoundingClientRect();if(MQ.matches){d='';}else{var cx=cr.left-R.left+cr.width/2,cy=cr.top-R.top+cr.height/2;cards.forEach(function(c){var r=c.getBoundingClientRect(),x=r.left-R.left+(r.left>cr.left?0:r.width),y=r.top-R.top+r.height/2;d+='M'+cx.toFixed(0)+' '+cy.toFixed(0)+' Q'+((cx+x)/2).toFixed(0)+' '+y.toFixed(0)+' '+x.toFixed(0)+' '+y.toFixed(0)+' ';});}}
   path.setAttribute('d',d);svg.setAttribute('viewBox','0 0 '+R.width.toFixed(0)+' '+R.height.toFixed(0));};
  setTimeout(draw,60);addEventListener('resize',draw);setTimeout(draw,1400);
  if(a==='6'){scrollers.push(function(){var r=dl.getBoundingClientRect(),p=clamp((innerHeight*.8-r.top)/r.height,0,1),L=path.getTotalLength?path.getTotalLength():0;if(L){path.style.strokeDasharray=L;path.style.strokeDashoffset=(L*(1-(RM?1:p))).toFixed(0);}});}}
}

/* ---------- F: outcomes ---------- */
var F=$('.svm-f');
if(F){var outs=$$('.out',F),wr=$('.wrap',F);outs.forEach(function(o){watch(o);});
 if(D.f==='1'){for(var q=0;q<3;q++)outs.forEach(function(o){var c=o.cloneNode(true);c.setAttribute('aria-hidden','true');wr.appendChild(c);});}
 if(D.f==='2'){scrollers.push(function(){outs.forEach(function(o){var r=o.getBoundingClientRect(),f=RM?100:clamp((innerHeight*.9-r.top)/(innerHeight*.5),0,1)*100;o.querySelector('.n').style.setProperty('--f',f.toFixed(1)+'%');});});}
 if(D.f==='4'){outs.forEach(function(o){var n=$('.n',o),t=n.textContent;n.textContent='';var sr=document.createElement('span');sr.className='svm-sr';sr.textContent=t;n.appendChild(sr);t.split('').forEach(function(ch,j){var s=document.createElement('span');s.className='svm-fl';s.setAttribute('aria-hidden','true');s.style.setProperty('--j',j);s.textContent=ch===' '?' ':ch;n.appendChild(s);});});}
}

/* ---------- Q: FAQ, smooth open ---------- */
$$('.svm-q details').forEach(function(d){var s=$('summary',d);if(!s)return;
 s.addEventListener('click',function(e){if(RM)return;e.preventDefault();var start=d.offsetHeight;
  if(d.open){var end=s.offsetHeight+parseFloat(getComputedStyle(d).paddingTop)+parseFloat(getComputedStyle(d).paddingBottom);
   d.animate([{height:start+'px'},{height:end+'px'}],{duration:380,easing:'cubic-bezier(.16,1,.3,1)'}).onfinish=function(){d.open=false;};}
  else{d.open=true;var full=d.offsetHeight;d.animate([{height:start+'px'},{height:full+'px'}],{duration:480,easing:'cubic-bezier(.16,1,.3,1)'});}});});
$$('.svm-q .faq details').forEach(function(d){d.style.setProperty('opacity','1');});

/* ---------- R: related ---------- */
var Rr=$('.svm-r');
if(Rr){var rels=$$('.rel',Rr),rl=$('.related',Rr);
 if(D.r==='2'&&FINE&&!RM)rels.forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--ty',((x-.5)*14).toFixed(1)+'deg');c.style.setProperty('--tx',((.5-y)*12).toFixed(1)+'deg');c.style.setProperty('--gx',(x*100).toFixed(0)+'%');c.style.setProperty('--gy',(y*100).toFixed(0)+'%');});
  c.addEventListener('pointerleave',function(){c.style.setProperty('--tx','0deg');c.style.setProperty('--ty','0deg');});});
 if(D.r==='3'){var mq=document.createElement('div');mq.className='svm-mq';rl.parentNode.insertBefore(mq,rl);mq.appendChild(rl);for(var k=0;k<3;k++)rels.forEach(function(c){var x=c.cloneNode(true);x.setAttribute('aria-hidden','true');x.setAttribute('tabindex','-1');rl.appendChild(x);});}
}

/* ---------- C: closing ---------- */
var C=$('.svm-close'),ch=C&&$('h2.svm-ch',C),cs=[];
if(ch){var words=ch.textContent.trim().split(/\s+/);ch.setAttribute('aria-label',ch.textContent.trim());ch.textContent='';var j=0;
 words.forEach(function(w,wi){var ws=document.createElement('span');ws.style.whiteSpace='nowrap';ws.setAttribute('aria-hidden','true');
  w.split('').forEach(function(c){var s=document.createElement('span');s.className='svm-c';s.textContent=c;s.style.setProperty('--j',j++);s.style.setProperty('--w',wi);
   s.style.setProperty('--x',((Math.random()-.5)*600).toFixed(0)+'px');s.style.setProperty('--y',((Math.random()-.5)*300).toFixed(0)+'px');s.style.setProperty('--r',((Math.random()-.5)*180).toFixed(0)+'deg');ws.appendChild(s);cs.push(s);});
  ch.appendChild(ws);if(wi<words.length-1)ch.appendChild(document.createTextNode(' '));});
 watch(C);}
function closeOn(t){t.classList.add('on');if(D.c==='4'&&!RM){cs.forEach(function(s,k){var fin=s.textContent,n=0;var iv=setInterval(function(){if(++n>8+k%10){s.textContent=fin;clearInterval(iv);return;}s.textContent=GL[Math.floor(Math.random()*GL.length)];},45);});}}
if(C&&(RM||!io))closeOn(C);

/* ---------- shared scroll loop ---------- */
var tk=false;function run(){tk=false;scrollers.forEach(function(f){f();});}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(run);}},{passive:true});addEventListener('resize',run);run();setTimeout(run,300);
})();
