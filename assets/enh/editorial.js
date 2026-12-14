/* Editorial reading layer for guides: margin chapter marker, ink highlights on key lines, drop cap, chapter rules. */
(function(){
'use strict';
var art=document.querySelector('article.article');if(!art)return;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('fx-reduce');
var hs=[].slice.call(art.querySelectorAll('.blocks > h2[data-n]'));
var blocks=art.querySelector('.blocks');if(!blocks)return;
document.documentElement.classList.add('g-ed');
/* drop cap on the first plain paragraph */
var first=[].slice.call(blocks.children).find(function(el){return el.tagName==='P'&&!el.className&&(el.textContent||'').trim().length>120;});
if(first)first.classList.add('g-drop');
/* ink highlights: bold phrases inside paragraphs and list items */
var ink=[].slice.call(blocks.querySelectorAll('p strong, li strong')).filter(function(s){return (s.textContent||'').length>14;});
ink.forEach(function(s){s.classList.add('g-ink');});
if(RM||!('IntersectionObserver' in window)){ink.forEach(function(s){s.classList.add('on');});hs.forEach(function(h){h.classList.add('g-h-in');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add(e.target.tagName==='H2'?'g-h-in':'on');io.unobserve(e.target);}});},{rootMargin:'0px 0px -22% 0px'});
 ink.forEach(function(s){io.observe(s);});hs.forEach(function(h){io.observe(h);});}
/* margin chapter marker (wide screens) */
if(hs.length<3||innerWidth<1180)return;
var mk=document.createElement('aside');mk.className='g-mark';mk.setAttribute('aria-hidden','true');
mk.innerHTML='<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" class="g-mark-bg"/><circle cx="60" cy="60" r="54" class="g-mark-fg"/></svg><b class="g-mark-n">01</b><span class="g-mark-t"></span><span class="g-mark-l"></span>';
document.body.appendChild(mk);
var n=mk.querySelector('.g-mark-n'),tt=mk.querySelector('.g-mark-t'),ll=mk.querySelector('.g-mark-l'),fg=mk.querySelector('.g-mark-fg'),C=339.3,cur=-1;
var words=(blocks.innerText||'').split(/\s+/).length,ftr=document.querySelector('footer');
function upd(){var vh=innerHeight,ab=blocks.getBoundingClientRect(),idx=-1;
 hs.forEach(function(h,i){if(h.getBoundingClientRect().top<vh*.4)idx=i;});
 var show=idx>=0&&!(ftr&&ftr.getBoundingClientRect().top<vh*.95);mk.classList.toggle('on',show);
 if(idx<0)return;
 var a=hs[idx].getBoundingClientRect().top,b=idx+1<hs.length?hs[idx+1].getBoundingClientRect().top:ab.bottom,p=Math.min(1,Math.max(0,(vh*.4-a)/Math.max(1,b-a)));
 fg.style.strokeDashoffset=(C*(1-p)).toFixed(1);
 var done=Math.min(1,Math.max(0,(vh*.5-ab.top)/ab.height)),left=Math.max(0,Math.round(words*(1-done)/230));ll.textContent=left?('~'+left+' min left'):'Last section';
 if(idx!==cur){cur=idx;n.textContent=hs[idx].getAttribute('data-n');tt.textContent=hs[idx].textContent;mk.classList.remove('flip');void mk.offsetWidth;mk.classList.add('flip');}}
var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){tk=false;upd();});}},{passive:true});upd();
})();
