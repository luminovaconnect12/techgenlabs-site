/* TechGen Labs: resilience layer. If the animation libraries do not load,
   reveal all content instead of leaving it hidden behind the preloader. */
(function(){
  function fallback(){
    if(!document.querySelector('script[src*="gsap"]')||(window.gsap&&window.ScrollTrigger))return;
    document.documentElement.classList.add('tg-fallback');
    document.querySelectorAll('[data-count]').forEach(function(el){el.textContent=el.dataset.count+(el.dataset.suffix||'')});
  }
  if(document.readyState==='complete')setTimeout(fallback,2500);else addEventListener('load',function(){setTimeout(fallback,2500)});
})();
