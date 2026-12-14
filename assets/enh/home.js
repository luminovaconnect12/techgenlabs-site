/* Homepage sections added by the Genesis layer: pillars, demo, process, capabilities, principles, start paths. */
(function(){
'use strict';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('fx-reduce');

/* pillar sculptures */
document.querySelectorAll('.g-pillar').forEach(function(p){var c=p.querySelector('.g-pcanvas');if(c&&window.GSculpt)window.GSculpt(c,p.dataset.shape,{k:3,p:2,q:3},'mini',p.dataset.seed);});

/* interactive demo (illustrative) */
var S=[
 {from:'From: customer@example.com · Order #4821',text:'Hi, my order arrived damaged. Can I get a replacement before Friday?',
  steps:['Intent: replacement request, damaged item','Order found · delivered 2 days ago · in stock','Policy allows free replacement within 30 days','Replacement order drafted, express shipping','Over the refund limit? No. Auto-approved by rule'],
  out:'Replacement ships today. The customer gets a reply with tracking, and the ticket closes with a full log for your team.'},
 {from:'Website form · New enquiry',text:'We’re a 40-person logistics firm looking to automate quote requests. Budget approved for this quarter.',
  steps:['Company size, industry, need and timing extracted','CRM checked · new account · no open deal','Fits your ideal customer profile: high priority','Deal created, owner assigned, meeting slots offered','Sales lead reviews before the first call'],
  out:'A qualified deal sits in your CRM with notes, and the prospect is offered meeting times within minutes.'},
 {from:'accounts@supplier.example · PDF attached',text:'Invoice INV-2093 for 120 units of packaging, net 30.',
  steps:['Supplier, line items, totals and terms read from PDF','Matched to purchase order and goods received','Quantities match · price matches contract','Bill prepared in your accounting system','Finance approves payment with one click'],
  out:'The invoice is matched, coded and waiting for one-click approval, with any mismatch flagged instead of paid.'}
];
var demo=document.getElementById('demo');
if(demo){
 var tabs=[].slice.call(demo.querySelectorAll('[role=tab]')),li=[].slice.call(demo.querySelectorAll('.g-steps li')),from=demo.querySelector('.g-in-from'),txt=demo.querySelector('.g-in-text'),out=demo.querySelector('.g-out-card'),outT=demo.querySelector('.g-out-text'),timers=[],cur=0,started=false;
 function clear(){timers.forEach(clearTimeout);timers=[];}
 function type(el,s,d){el.textContent='';if(RM){el.textContent=s;return;}var i=0;(function tick(){el.textContent=s.slice(0,++i);if(i<s.length)timers.push(setTimeout(tick,d||14));})();}
 function play(n){clear();cur=n;var s=S[n];tabs.forEach(function(t,i){t.setAttribute('aria-selected',i===n?'true':'false');t.tabIndex=i===n?0:-1;});
  from.textContent=s.from;txt.textContent=s.text;outT.textContent=s.out;out.classList.remove('done');
  li.forEach(function(l){l.classList.remove('on','now');l.querySelector('.g-sl').textContent='';});
  if(RM){li.forEach(function(l,i){l.classList.add('on');l.querySelector('.g-sl').textContent=s.steps[i];});out.classList.add('done');return;}
  li.forEach(function(l,i){timers.push(setTimeout(function(){if(i)li[i-1].classList.remove('now');l.classList.add('on','now');type(l.querySelector('.g-sl'),s.steps[i]);},600+i*1300));});
  timers.push(setTimeout(function(){li[li.length-1].classList.remove('now');out.classList.add('done');},600+li.length*1300+300));}
 tabs.forEach(function(t,i){t.addEventListener('click',function(){play(i);});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var k=(i+(e.key==='ArrowRight'?1:2))%3;tabs[k].focus();play(k);}});});
 demo.querySelector('.g-replay').addEventListener('click',function(){play(cur);});
 from.textContent=S[0].from;txt.textContent=S[0].text;outT.textContent=S[0].out;
 if('IntersectionObserver' in window){new IntersectionObserver(function(es,o){if(es[0].isIntersecting&&!started){started=true;play(0);o.disconnect();}},{threshold:.35}).observe(demo);}else play(0);
}

/* scroll motion (uses the site's own GSAP + ScrollTrigger) */
function motion(){
 if(!window.gsap||!window.ScrollTrigger)return;
 gsap.registerPlugin(ScrollTrigger);
 var phases=[].slice.call(document.querySelectorAll('.g-phases li')),rail=document.querySelector('.g-rail');
 if(rail)ScrollTrigger.create({trigger:'.g-track',start:'top 75%',end:'bottom 45%',scrub:true,onUpdate:function(s){rail.style.setProperty('--p',s.progress.toFixed(3));phases.forEach(function(p,i){p.classList.toggle('on',s.progress>=i/phases.length-.01);});}});
 if(RM){phases.forEach(function(p){p.classList.add('on');});if(rail)rail.style.setProperty('--p',1);return;}
 gsap.utils.toArray('.g-sec .g-ln>span').forEach(function(el){gsap.from(el,{yPercent:110,duration:1.1,ease:'power4.out',scrollTrigger:{trigger:el,start:'top 90%'}});});
 gsap.utils.toArray('.g-sec .g-lede,.g-sec .g-eyebrow').forEach(function(el){gsap.from(el,{opacity:0,y:18,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%'}});});
 [['.g-pillar',.12],['.g-cap',.1],['.g-t',.1],['.g-path',.1],['.g-phases li',.12]].forEach(function(a){var els=gsap.utils.toArray(a[0]);if(!els.length)return;gsap.from(els,{opacity:0,y:40,duration:1,ease:'power3.out',stagger:a[1],scrollTrigger:{trigger:els[0],start:'top 88%'}});});
 gsap.from('.g-demo-ui',{opacity:0,y:50,scale:.98,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:'.g-demo-ui',start:'top 88%'}});
}
if(document.readyState==='complete')setTimeout(motion,50);else addEventListener('load',function(){setTimeout(motion,50);});
})();
