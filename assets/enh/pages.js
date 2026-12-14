/* Services hub, About, Work, Contact interactions */
(function(){
'use strict';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var SV={
 'ai-agents':['AI agents','Agents that read, decide and act in your tools.'],'ai-chatbots':['AI chatbots','Answers on your site, grounded in your content.'],'voice-ai-agents':['Voice AI agents','Every call answered, booked or routed.'],
 'workflow-automation':['Workflow automation','Processes that run without hand-offs.'],'crm-automation':['CRM automation','A pipeline that keeps itself current.'],'lead-generation-systems':['Lead generation systems','Capture, qualify and route leads automatically.'],
 'saas-development':['SaaS development','From idea to recurring revenue.'],'custom-software':['Custom software','Software shaped to how you work.'],'web-development':['Web development','Fast, modern, measurable sites and apps.'],
 'mobile-development':['Mobile development','iOS and Android from one codebase.'],'product-design':['Product design','Products people return to.'],'branding':['Branding','A brand that is unmistakable.'],
 'website-design':['Website design','A site that carries the brand.'],'logo-design':['Logo design','A mark built to last.'],'conversion-optimization':['Conversion optimization','More of your traffic becoming customers.'],
 'seo':['SEO','Compounding organic reach, including AI search.'],'analytics':['Analytics','Decisions made obvious.'],'marketing-automation':['Marketing automation','Lifecycle messaging on autopilot.'],'ui-ux-design':['UI/UX design','Interfaces engineered to convert.']
};
var GOALS={time:['workflow-automation','ai-agents','crm-automation'],leads:['lead-generation-systems','crm-automation','seo'],support:['ai-chatbots','voice-ai-agents','ai-agents'],product:['saas-development','product-design','custom-software'],brand:['branding','website-design','logo-design'],convert:['conversion-optimization','ui-ux-design','analytics']};
var picks=document.querySelector('.g-picks');
if(picks){var bs=[].slice.call(document.querySelectorAll('.g-goals button'));
 function show(g){bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.g===g?'true':'false');});picks.innerHTML='';GOALS[g].forEach(function(k,i){var a=document.createElement('a');a.className='g-pick';a.href='service-'+k+'.html';a.style.setProperty('--i',i);a.innerHTML='<small>'+(i===0?'Best fit':'Also consider')+'</small><strong></strong><span></span>';a.querySelector('strong').textContent=SV[k][0];a.querySelector('span').textContent=SV[k][1];picks.appendChild(a);});}
 bs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.g);});});show('time');}
var dq=document.querySelector('.g-dq');
if(dq){var ans=[null,null,null],out=dq.querySelector('.g-dq-out');
 [].slice.call(dq.querySelectorAll('.g-dq-list li')).forEach(function(li,i){var btn=[].slice.call(li.querySelectorAll('button'));btn.forEach(function(b){b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){ans[i]=+b.dataset.a;btn.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});render();});});});
 function render(){if(ans.indexOf(null)>=0)return;var y=ans[0]+ans[1]+ans[2],r;
  if(y===3)r=['Automate it','Frequent, data-ready and safe to correct: an agent can run this end to end, with logs and a person on exceptions.'];
  else if(ans[0]&&ans[1])r=['Assist a person','The agent prepares the work and a person approves it, because mistakes here are costly or hard to spot.'];
  else if(!ans[1])r=['Fix the data first','The information is not yet in your systems. Connecting or capturing it comes before any AI.'];
  else r=['Keep it human','Rare or highly variable tasks rarely pay back. We would leave this with your team for now.'];
  out.querySelector('h3').textContent=r[0];out.querySelector('p').textContent=r[1];out.classList.remove('pop');void out.offsetWidth;out.classList.add('pop');}}
if('IntersectionObserver' in window)document.querySelectorAll('.g-mlist').forEach(function(l){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){l.classList.add('in');o.disconnect();}},{threshold:.3}).observe(l);});
function motion(){if(!window.gsap||!window.ScrollTrigger||RM)return;gsap.registerPlugin(ScrollTrigger);
 gsap.utils.toArray('.g-sec .g-ln>span').forEach(function(e){gsap.from(e,{yPercent:110,duration:1.1,ease:'power4.out',scrollTrigger:{trigger:e,start:'top 90%'}});});
 [['.g-goals button',.05],['.g-dq-list li',.08],['.g-mlist li',.1]].forEach(function(a){var els=gsap.utils.toArray(a[0]);if(els.length)gsap.from(els,{opacity:0,y:26,duration:.9,ease:'power3.out',stagger:a[1],scrollTrigger:{trigger:els[0],start:'top 88%'}});});}
if(document.readyState==='complete')setTimeout(motion,60);else addEventListener('load',function(){setTimeout(motion,60);});
})();
