/* TechGen Labs next-gen layer: shared behaviours */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const page=(location.pathname.split('/').pop()||'index.html');
/* theme switcher only while the first screen is in view, so it never covers content */
const sw=$('.sw');
if(sw){const first=$('header,section');if(first)new IntersectionObserver(([e])=>sw.classList.toggle('away',!e.isIntersecting),{threshold:.15}).observe(first)}
/* mobile menu where the template has none */
const nav=$('nav');
if(nav&&!$('.hamb')&&!$('#burger')){
  const w=nav.querySelector('.wrap')||nav;const b=document.createElement('button');b.className='nmb';b.setAttribute('aria-label','Menu');b.setAttribute('aria-expanded','false');b.innerHTML='<span></span><span></span><span></span>';
  const m=document.createElement('div');m.className='nmenu';m.innerHTML='<a href="services.html">Services</a><a href="work.html">Work</a><a href="blog.html">Blog</a><a href="about.html">About</a><a href="contact.html">Contact</a><a class="cta" href="contact.html">Let’s talk →</a>';
  w.appendChild(b);document.body.appendChild(m);document.documentElement.classList.add('has-nmb');
  b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''});
  m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{m.classList.remove('open');b.setAttribute('aria-expanded','false');document.documentElement.style.overflow=''}));
}
/* articles: reading progress + table of contents */
const art=$('article.article');
if(art&&$('.blocks')){
  const bar=document.createElement('div');bar.className='rprog';document.body.appendChild(bar);
  const upd=()=>{const r=art.getBoundingClientRect(),k=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));bar.style.transform=`scaleX(${k})`};addEventListener('scroll',upd,{passive:true});upd();
  const hs=$$('.blocks > h2');
  if(hs.length>2){document.body.classList.add('has-toc');const toc=document.createElement('nav');toc.className='toc';toc.setAttribute('aria-label','On this page');toc.innerHTML='<b>On this page</b>';
    hs.forEach((h,i)=>{if(!h.id)h.id='s-'+(i+1);const a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;toc.appendChild(a)});document.body.appendChild(toc);
    const links=[...toc.querySelectorAll('a')];new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-20% 0px -70% 0px'}).observe&&hs.forEach(h=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-20% 0px -70% 0px'}).observe(h));}
}
/* sticky call to action on service pages and articles */
if(/^service-/.test(page)||art){
  const name=($('h1')||{}).textContent||'';const s=document.createElement('div');s.className='sbar';
  const label=art?'Planning an AI or automation project?':'Talk to us about '+(document.title.split('|')[0].split('—')[0].trim());
  s.innerHTML=`<span></span><a href="contact.html">Book a discovery call →</a>`;s.querySelector('span').textContent=label;document.body.appendChild(s);
  const foot=$('footer');let past=false;
  addEventListener('scroll',()=>{const f=foot?foot.getBoundingClientRect().top<innerHeight:false;s.classList.toggle('show',scrollY>innerHeight*.9&&!f)},{passive:true});
}
}
