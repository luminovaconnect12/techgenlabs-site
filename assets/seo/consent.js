/* TechGen Labs cookie consent for Google Analytics (Consent Mode v2).
   The default state is set inline in <head>: analytics off in the EEA, UK, Switzerland and Quebec until the
   visitor accepts, on elsewhere unless they decline. The choice is stored in localStorage('tg-consent').
   The banner waits for the homepage preloader to finish so it never covers the opening. */
(function () {
  'use strict';
  var KEY = 'tg-consent';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    if (window.gtag) gtag('consent', 'update', { analytics_storage: v });
  }
  var css = '#tg-consent{position:fixed;left:clamp(.75rem,3vw,1.5rem);bottom:clamp(.75rem,3vw,1.5rem);z-index:900;max-width:24rem;' +
    'background:var(--surface,#0f1116);color:var(--ink,#f0f1f4);border:1px solid var(--line-2,rgba(240,241,244,.16));border-radius:1rem;' +
    'padding:1.1rem 1.2rem;font-family:var(--body,Inter,system-ui,sans-serif);font-size:.86rem;line-height:1.5;box-shadow:0 18px 50px rgba(0,0,0,.45);' +
    'opacity:0;transform:translateY(8px);transition:opacity .35s,transform .35s}' +
    '#tg-consent.on{opacity:1;transform:none}' +
    '#tg-consent p{margin:0 0 .9rem;color:var(--mist,#969ba6)}#tg-consent a{color:var(--ink,#f0f1f4);text-decoration:underline}' +
    '#tg-consent .tgc-row{display:flex;gap:.6rem;flex-wrap:wrap}' +
    '#tg-consent button{font:inherit;font-family:var(--mono,"Space Mono",monospace);font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;' +
    'border-radius:999px;padding:.55rem 1.1rem;cursor:pointer;border:1px solid var(--line-2,rgba(240,241,244,.16));background:transparent;color:var(--ink,#f0f1f4)}' +
    '#tg-consent button.tgc-yes{background:var(--accent,#6f9ceb);color:var(--on-accent,#08090c);border-color:transparent}' +
    '#tg-consent button:focus-visible{outline:2px solid var(--accent,#6f9ceb);outline-offset:2px}' +
    '@media (prefers-reduced-motion:reduce){#tg-consent{transition:none}}';
  var box;
  function show() {
    if (box) { box.classList.add('on'); return; }
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    box = document.createElement('div'); box.id = 'tg-consent'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Cookie preferences');
    box.innerHTML = '<p>We use Google Analytics cookies to see which pages help visitors, so we can improve the site. No advertising cookies. ' +
      '<a href="/privacy.html#cookies">Privacy policy</a></p><div class="tgc-row"><button type="button" class="tgc-yes">Accept</button>' +
      '<button type="button" class="tgc-no">Decline</button></div>';
    document.body.appendChild(box);
    box.querySelector('.tgc-yes').addEventListener('click', function () { save('granted'); hide(); });
    box.querySelector('.tgc-no').addEventListener('click', function () { save('denied'); hide(); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('on'); }); });
  }
  function hide() { if (box) box.classList.remove('on'); }
  function preloaderGone() {
    var pre = document.getElementById('pre');
    if (!pre) return true;
    var cs = getComputedStyle(pre);
    return cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0 || !pre.isConnected;
  }
  function whenReady(fn) {
    var tries = 0;
    (function wait() { if (preloaderGone() || tries++ > 30) fn(); else setTimeout(wait, 500); })();
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-consent-open]');
    if (t) { e.preventDefault(); show(); }
  });
  if (!stored()) {
    var start = function () { setTimeout(function () { whenReady(show); }, 1200); };
    if (document.readyState === 'complete') start(); else addEventListener('load', start);
  }
})();
