/* Service pages: practice-specific "how it works" visuals and reveals. */
(function(){
'use strict';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var NS='http://www.w3.org/2000/svg';
function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
var sec=document.querySelector('.g-flow');if(!sec)return;
var viz=sec.querySelector('.g-flow-viz'),list=sec.querySelector('.g-flow-list'),items=[].slice.call(list.children),n=items.length;
var labels=items.map(function(li){return li.querySelector('h3').textContent;});
var kind=(sec.className.match(/g-flow--(\w+)/)||[])[1];
var setStep=function(){};

if(kind==='stack'||kind==='loop'){var body=document.createElement('div');body.className='g-flow-body';viz.parentNode.insertBefore(body,viz);body.appendChild(viz);body.appendChild(list);}

if(kind==='pipe'){
 var svg=el('svg',{viewBox:'0 0 1000 120',preserveAspectRatio:'none'},viz);
 var d='M 20 60 C 180 10, 260 110, 420 60 S 700 10, 800 60 S 940 100, 980 60';
 el('path',{d:d,class:'gp-line'},svg);var pulse=el('path',{d:d,class:'gp-pulse'},svg);
 var L=pulse.getTotalLength?pulse.getTotalLength():1000;pulse.style.strokeDasharray='90 '+L;pulse.style.strokeDashoffset=90;
 var nodes=[];for(var i=0;i<n;i++){var pt=pulse.getPointAtLength(L*(i/(n-1)));nodes.push(el('circle',{cx:pt.x,cy:pt.y,r:7,class:'gp-node'},svg));}
 if(!RM){var t0=performance.now();(function run(now){var f=((now-t0)/4200)%1;pulse.style.strokeDashoffset=90-f*(L+90);var k=Math.floor(f*(n-.0001)*1.0);nodes.forEach(function(c,i){c.classList.toggle('on',i<=Math.floor(f*n));});requestAnimationFrame(run);})(t0);}else nodes.forEach(function(c){c.classList.add('on');});
}
if(kind==='stack'){
 var scene=document.createElement('div');scene.className='gs-scene';viz.appendChild(scene);
 var plates=labels.slice().reverse().map(function(t,i){var p=document.createElement('div');p.className='gs-plate';p.style.setProperty('--z',i*18);p.innerHTML='<span></span>';p.firstChild.textContent=t;scene.appendChild(p);return p;});
 plates.reverse();
 setStep=function(prog){var gap=18+prog*46;plates.forEach(function(p,i){p.style.setProperty('--z',(n-1-i)*gap);});var a=Math.min(n-1,Math.floor(prog*n));plates.forEach(function(p,i){p.classList.toggle('on',i===a);});items.forEach(function(li,i){li.classList.toggle('on',i<=a);});};
 setStep(RM?1:0);
}
if(kind==='frames'){
 var cards=labels.map(function(t,i){var c=document.createElement('div');c.className='gf-card';c.dataset.k=i;c.innerHTML='<i style="height:38%"></i><i style="height:10px;width:70%"></i><i style="height:10px;width:50%"></i><i style="height:26px;width:40%;margin-top:auto"></i><span class="gf-label"></span>';c.querySelector('.gf-label').textContent=(i<9?'0':'')+(i+1)+' '+t;viz.appendChild(c);return c;});
 setStep=function(prog){var w=viz.clientWidth,spread=Math.min(w/(n+.4),260);cards.forEach(function(c,i){var o=i-(n-1)/2;var x=o*spread*prog,r=o*(1-prog)*7,y=Math.abs(o)*(1-prog)*10;c.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+r.toFixed(2)+'deg)';c.style.zIndex=i;});};
 setStep(RM?1:0);addEventListener('resize',function(){setStep(RM?1:sec._p||0);});
}
if(kind==='loop'){
 var s2=el('svg',{viewBox:'0 0 400 400'},viz);el('circle',{cx:200,cy:200,r:150,class:'gl-ring'},s2);
 el('path',{d:'M 200 50 A 150 150 0 0 1 350 200',class:'gl-arc'},s2);
 var tx=el('text',{x:200,y:212,'text-anchor':'middle',class:'gl-c'},s2);tx.textContent='always on';
 var nd=labels.map(function(t,i){var a=-Math.PI/2+i*2*Math.PI/n,x=200+150*Math.cos(a),y=200+150*Math.sin(a);var c=el('circle',{cx:x,cy:y,r:8,class:'gl-node'},s2);var lt=el('text',{x:200+186*Math.cos(a),y:200+186*Math.sin(a)+4,'text-anchor':Math.cos(a)>.3?'start':Math.cos(a)<-.3?'end':'middle',class:'gl-t'},s2);lt.textContent=t;return c;});
 if(!RM){var t1=performance.now();setInterval(function(){var k=Math.floor(((performance.now()-t1)/9000*n))%n;nd.forEach(function(c,i){c.classList.toggle('on',i===k);});},250);}
}

function motion(){
 if(!window.gsap||!window.ScrollTrigger){if(kind==='stack'||kind==='frames')setStep(1);return;}
 gsap.registerPlugin(ScrollTrigger);
 if(kind==='stack'||kind==='frames'){if(RM){setStep(1);}else ScrollTrigger.create({trigger:viz,start:'top 80%',end:'bottom 40%',scrub:.6,onUpdate:function(s){sec._p=s.progress;setStep(s.progress);}});}
 if(RM)return;
 gsap.utils.toArray('.g-sec .g-ln>span').forEach(function(e){gsap.from(e,{yPercent:110,duration:1.1,ease:'power4.out',scrollTrigger:{trigger:e,start:'top 90%'}});});
 [['.g-uc-i',.1],[kind==='stack'?'.g-none':'.g-f-i',.08],['.g-read-list li',.06]].forEach(function(a){var els=gsap.utils.toArray(a[0]);if(els.length)gsap.from(els,{opacity:0,y:30,duration:.9,ease:'power3.out',stagger:a[1],scrollTrigger:{trigger:els[0],start:'top 88%'}});});
}
if(document.readyState==='complete')setTimeout(motion,60);else addEventListener('load',function(){setTimeout(motion,60);});
})();
