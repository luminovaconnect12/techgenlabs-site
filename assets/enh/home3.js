/* TECHGEN LABS HOMEPAGE: Lightwriting (about), Annotated brief (intro), The deck (FAQ). See home3.css. */
(function () {
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, NS = 'http://www.w3.org/2000/svg';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function el(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function lens(svg) { $$('.d', svg).forEach(function (p) { var L = p.getTotalLength ? Math.ceil(p.getTotalLength()) + 2 : 400; p.style.setProperty('--len', L); }); }
  var loops = [];
  function tick() { loops.forEach(function (f) { f(); }); requestAnimationFrame(tick); }

  /* ================= 1. Lightwriting ================= */
  var about = $('#aboutText');
  function aboutInit() {
    var words = $$('.word', about);
    if (!words.length) return setTimeout(aboutInit, 250);
    var sec = about.closest('section'); sec.classList.add('h3-about');
    var wrap = about.parentNode;
    var beam = document.createElement('div'); beam.className = 'h3-beam'; beam.setAttribute('aria-hidden', 'true'); about.appendChild(beam);
    var KW = { 'strategy': 'route', 'design': 'pen', 'engineering': 'code', 'ai': 'mind' }, kws = [];
    words.forEach(function (w) { var k = w.textContent.toLowerCase().replace(/[^a-z]/g, ''); if (KW[k]) { w.classList.add('kw'); w.dataset.g = KW[k]; kws.push(w); } });
    function glyphs() {
      kws.forEach(function (w) {
        var old = $('.h3-glyph', w); if (old) old.remove();
        var W = w.offsetWidth, H = w.offsetHeight, s = el('svg', { class: 'h3-glyph', 'aria-hidden': 'true', viewBox: '0 0 ' + W + ' ' + H, width: W, height: H }), g = w.dataset.g;
        if (g === 'route') {
          var pts = [[2, H * .98], [W * .25, H * 1.08], [W * .5, H * .96], [W * .75, H * 1.1], [W - 8, H * 1.0]];
          s.appendChild(el('polyline', { class: 'd', points: pts.map(function (q) { return q.join(','); }).join(' '), 'stroke-dasharray': '' }));
          pts.forEach(function (q, i) { var c = el('circle', { class: 'dot', cx: q[0], cy: q[1], r: i === 4 ? 4.5 : 3 }); c.style.transitionDelay = (300 + i * 120) + 'ms'; s.appendChild(c); });
          s.appendChild(el('path', { class: 'd', d: 'M' + (W - 16) + ' ' + (H * 1.0 - 8) + ' L' + (W - 4) + ' ' + H * 1.0 + ' L' + (W - 16) + ' ' + (H * 1.0 + 8) }));
          var t = el('text', { class: 'lab', x: 2, y: H * 1.28 }); t.textContent = 'Strategy · the route'; s.appendChild(t);
        } else if (g === 'pen') {
          var y0 = H * .02;
          s.appendChild(el('path', { class: 'd', d: 'M0 ' + y0 + ' C ' + W * .3 + ' ' + (y0 - H * .45) + ', ' + W * .62 + ' ' + (y0 + H * .25) + ', ' + W + ' ' + (y0 - H * .2) }));
          s.appendChild(el('line', { class: 'd', x1: W * .3, y1: y0 - H * .45, x2: 0, y2: y0 }));
          s.appendChild(el('line', { class: 'd', x1: W * .62, y1: y0 + H * .25, x2: W, y2: y0 - H * .2 }));
          [[0, y0], [W, y0 - H * .2], [W * .3, y0 - H * .45], [W * .62, y0 + H * .25]].forEach(function (q, i) { var c = el('circle', { class: 'dot', cx: q[0], cy: q[1], r: i < 2 ? 4 : 3 }); c.style.transitionDelay = (500 + i * 100) + 'ms'; s.appendChild(c); });
          var t2 = el('text', { class: 'lab', x: W * .7, y: y0 - H * .32 }); t2.textContent = 'Design · the curve'; s.appendChild(t2);
        } else if (g === 'code') {
          var a = el('text', { class: 'br', x: -H * .36, y: H * .74 }); a.textContent = '<'; a.style.transform = 'translateX(-24px)';
          var b = el('text', { class: 'br', x: W + H * .04, y: H * .74 }); b.textContent = '/>'; b.style.transform = 'translateX(24px)';
          s.appendChild(a); s.appendChild(b);
          s.appendChild(el('path', { class: 'd', d: 'M0 ' + H * 1.02 + ' H' + W }));
          var t3 = el('text', { class: 'lab', x: 0, y: H * 1.28 }); t3.textContent = 'Engineering · the build'; s.appendChild(t3);
        } else {
          var st = [[W * 1.15, H * .05], [W * 1.55, H * -.12], [W * 1.85, H * .22], [W * 1.45, H * .42], [W * 2.05, H * -.25]];
          s.appendChild(el('path', { class: 'd', d: 'M' + st.map(function (q) { return q.join(' '); }).join(' L') }));
          st.forEach(function (q, i) { var c = el('circle', { class: 'dot', cx: q[0], cy: q[1], r: i % 2 ? 3 : 4.5 }); c.style.transitionDelay = (200 + i * 140) + 'ms'; s.appendChild(c); });
          var t4 = el('text', { class: 'lab', x: W * 1.15, y: H * .7 }); t4.textContent = 'AI · the mind'; s.appendChild(t4);
        }
        w.appendChild(s); lens(s);
      });
    }
    glyphs(); addEventListener('resize', glyphs); if (document.fonts) document.fonts.ready.then(glyphs);
    var p0 = $('p', wrap), cnt = document.createElement('div'); cnt.className = 'h3-count'; cnt.setAttribute('aria-hidden', 'true');
    cnt.innerHTML = ['Strategy', 'Design', 'Engineering', 'AI'].map(function (n, i) { return '<span><b>0' + (i + 1) + '</b> ' + n + '</span>'; }).join('');
    wrap.appendChild(cnt); var cs = $$('span', cnt);
    var bx = -300, N = words.length;
    loops.push(function () {
      var r = sec.getBoundingClientRect(), vh = innerHeight, mob = innerWidth <= 900, p;
      if (r.bottom < -50 || r.top > vh + 50) return;
      p = RM ? 1 : mob ? clamp((vh * .8 - r.top) / (r.height * .9), 0, 1) : clamp(-r.top / Math.max(1, r.height - vh) * 1.15, 0, 1);
      var k = Math.min(N - 1, Math.floor(p * N));
      words.forEach(function (w, i) { var on = i <= p * N - .2 || p >= 1; w.classList.toggle('lit', on); w.classList.toggle('cool', on && i < k - 2); });
      kws.forEach(function (w, i) { cs[i].classList.toggle('on', w.classList.contains('lit')); });
      var hr = about.getBoundingClientRect(), wr = words[k].getBoundingClientRect(), tx = wr.left + wr.width / 2 - hr.left - beam.offsetWidth / 2;
      bx += (tx - bx) * .18; beam.style.setProperty('--bx', bx.toFixed(1) + 'px');
      beam.style.setProperty('--bo', (p > .01 && p < .99 ? 1 : 0).toString());
    });
  }
  if (about) aboutInit();

  /* ================= 2. Annotated brief ================= */
  var bh = $$('h2').filter(function (h) { return /AI automation & growth systems/.test(h.textContent); })[0];
  if (bh) {
    var bs = bh.closest('section'), bw = bh.parentNode; bs.classList.add('h3-brief');
    bh.innerHTML = bh.innerHTML.replace('growth systems', '<span class="h3-hw">growth systems</span>');
    var NOTES = [['United States', 'Who we are', 'Built here, for US teams.'], ['50–500 employees', 'Who we serve', 'Big enough for process, small enough to move fast.'],
      ['fixed-scope pilot', 'How we start', 'One workflow. One metric. Then you decide.'], ['a working demo every Friday', 'Every week', 'You see it working, not a status deck.']];
    var marg = document.createElement('div'); marg.className = 'h3-margin'; marg.setAttribute('aria-hidden', 'true'); bw.appendChild(marg);
    var wires = el('svg', { class: 'h3-wires', 'aria-hidden': 'true' }); bw.appendChild(wires);
    var marks = [];
    NOTES.forEach(function (n, i) {
      var walker = document.createTreeWalker(bw, NodeFilter.SHOW_TEXT), node;
      while ((node = walker.nextNode())) {
        var at = node.nodeValue.indexOf(n[0]); if (at < 0 || node.parentNode.closest('h2,.h3-margin')) continue;
        var r = document.createRange(); r.setStart(node, at); r.setEnd(node, at + n[0].length);
        var sp = document.createElement('span'); sp.className = 'h3-mark'; sp.dataset.n = i + 1; sp.style.transitionDelay = (i * 260) + 'ms'; r.surroundContents(sp);
        var note = document.createElement('div'); note.className = 'h3-note'; note.innerHTML = '<small>0' + (i + 1) + ' · ' + n[1] + '</small>' + n[2]; note.style.transitionDelay = (400 + i * 260) + 'ms'; marg.appendChild(note);
        marks.push([sp, note, i]); break;
      }
    });
    function layout() {
      while (wires.firstChild) wires.removeChild(wires.firstChild);
      if (innerWidth <= 1000) { marks.forEach(function (m) { m[1].style.top = ''; }); return; }
      var W = bw.getBoundingClientRect(), M = marg.getBoundingClientRect(), last = -1e9;
      wires.setAttribute('viewBox', '0 0 ' + W.width + ' ' + W.height); wires.setAttribute('width', W.width); wires.setAttribute('height', W.height);
      marks.forEach(function (m) {
        var rs = m[0].getClientRects(), rr = rs[rs.length - 1], y = rr.top - M.top - 10; y = Math.max(y, last + 18); m[1].style.top = y + 'px';
        last = y + m[1].offsetHeight;
        /* connectors live only in the gutter: from the text column's edge, level with the marked phrase, to the note */
        var P = m[0].closest('p').getBoundingClientRect(), x1 = P.right - W.left + 14, y1 = rr.top + rr.height * .55 - W.top, x2 = M.left - W.left - 10, y2 = y + M.top - W.top + 22;
        var path = el('path', { class: 'd', d: 'M' + x1 + ' ' + y1 + ' C ' + (x1 + (x2 - x1) * .5) + ' ' + y1 + ', ' + (x1 + (x2 - x1) * .5) + ' ' + y2 + ', ' + x2 + ' ' + y2 });
        var c0 = el('circle', { cx: x1, cy: y1, r: 2.5 }); c0.style.transitionDelay = (300 + m[2] * 260) + 'ms'; wires.appendChild(c0);
        path.style.transitionDelay = (300 + m[2] * 260) + 'ms'; wires.appendChild(path);
        var c = el('circle', { cx: x2, cy: y2, r: 3.5 }); c.style.transitionDelay = (1200 + m[2] * 260) + 'ms'; wires.appendChild(c);
      });
      $$('path', wires).forEach(function (p) { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 2); });
    }
    layout(); addEventListener('resize', layout); if (document.fonts) document.fonts.ready.then(layout); setTimeout(layout, 1500);
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { layout(); bs.classList.add('on'); } }); }, { threshold: .35 }).observe(bs);
    var PEEK = { 'ai-agent-cost-2026.html': ['Pricing guide · 2026', 'How much does an AI agent cost?', 'Price bands, what drives the cost, and what to budget to run it.'],
      'ai-agent-vs-chatbot.html': ['Explainer', 'AI agent vs chatbot', 'When a chatbot is enough, and when you need an agent.'],
      'ai-automation-readiness-checklist.html': ['Free checklist', 'AI Automation Readiness Checklist', 'Find the workflow where automation pays back first.'] };
    var peek = document.createElement('div'); peek.className = 'h3-peek'; peek.setAttribute('aria-hidden', 'true'); bw.appendChild(peek);
    $$('a', bw).forEach(function (a) {
      var d = PEEK[a.getAttribute('href')]; if (!d) return;
      a.addEventListener('mouseenter', function () { var W = bw.getBoundingClientRect(), r = a.getBoundingClientRect(); peek.innerHTML = '<small>' + d[0] + '</small><b>' + d[1] + '</b><span>' + d[2] + '</span>'; peek.style.left = clamp(r.left - W.left, 0, W.width - 280) + 'px'; peek.style.top = (r.bottom - W.top + 12) + 'px'; peek.classList.add('on'); });
      a.addEventListener('mouseleave', function () { peek.classList.remove('on'); });
    });
  }

  /* ================= 3. The deck ================= */
  var fh = $$('h2').filter(function (h) { return /Frequently asked questions/.test(h.textContent); })[0];
  if (fh) {
    var fs = fh.closest('section'), dk = fh.nextElementSibling; fs.classList.add('h3-faq'); dk.classList.add('h3-deck');
    var sub = document.createElement('p'); sub.className = 'h3-sub'; sub.textContent = 'Five questions · flip a card for the answer'; fh.after(sub);
    var cards = $$('details', dk);
    cards.forEach(function (d, i) {
      d.classList.add('h3-card'); d.removeAttribute('style'); d.style.setProperty('--i', i);
      var sm = $('summary', d), p = $('p', d); sm.removeAttribute('style'); p.removeAttribute('style');
      var q = sm.textContent; sm.innerHTML = '<span class="h3-n" aria-hidden="true">0' + (i + 1) + '</span><span class="h3-q">' + q + '</span><span class="h3-hint" aria-hidden="true"><i>&#8635;</i>Flip for the answer</span>';
      var back = document.createElement('div'); back.className = 'h3-back';
      back.innerHTML = '<div class="h3-bq" aria-hidden="true">Answer · 0' + (i + 1) + '</div>'; back.appendChild(p);
      var cl = document.createElement('button'); cl.type = 'button'; cl.className = 'h3-close'; cl.textContent = 'Flip back'; back.appendChild(cl); d.appendChild(back);
      var tm;
      function flip(on) { clearTimeout(tm); if (on) { d.open = true; requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('flip'); }); }); } else { d.classList.remove('flip'); tm = setTimeout(function () { d.open = false; }, RM ? 0 : 900); sm.focus({ preventScroll: true }); } }
      sm.addEventListener('click', function (e) { e.preventDefault(); flip(!d.classList.contains('flip')); });
      cl.addEventListener('click', function () { flip(false); });
    });
    function stack() {
      if (dk.classList.contains('dealt')) return;
      var R = dk.getBoundingClientRect(), cx = R.left + R.width / 2, cy = R.top + R.height / 2;
      cards.forEach(function (d, i) { var r = d.getBoundingClientRect(); d.style.setProperty('--dx', (cx - (r.left + r.width / 2)) + 'px'); d.style.setProperty('--dy', (cy - (r.top + r.height / 2) + i * -3) + 'px'); d.style.setProperty('--dr', ((i - 2) * 4) + 'deg'); });
    }
    if (!RM) { stack(); addEventListener('resize', stack); new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) dk.classList.add('dealt'); }); }, { threshold: .3 }).observe(dk); }
    else dk.classList.add('dealt');
  }
  /* ---- Stats: instrument gauges ---- */
  var sts = document.querySelectorAll('section.stats .st');
  if (sts.length) {
    var FR = [1, 1, 1, .9], TK = [4, 1, 10, 10], LB = ['4 of 4 practices', 'pilot 1', '100 / 100', '90 / 100'];
    sts.forEach(function (st, i) {
      st.classList.add('h3-gst');
      var g = document.createElementNS(NS, 'svg'); g.setAttribute('viewBox', '0 0 200 120'); g.setAttribute('class', 'h3-gauge'); g.setAttribute('aria-hidden', 'true');
      var A = 'M20 110 A80 80 0 0 1 180 110', ticks = '';
      for (var t = 0; t <= TK[i]; t++) { var a = Math.PI - Math.PI * t / TK[i], x1 = 100 + 88 * Math.cos(a), y1 = 110 - 88 * Math.sin(a), x2 = 100 + 96 * Math.cos(a), y2 = 110 - 96 * Math.sin(a); ticks += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>'; }
      var na = Math.PI - Math.PI * FR[i];
      g.innerHTML = '<g class="tk">' + ticks + '</g><path class="bg" d="' + A + '" pathLength="100"/><path class="fg" d="' + A + '" pathLength="100" style="--f:' + (100 - FR[i] * 100) + '"/>' +
        '<g class="nd" style="--r:' + (FR[i] * 180) + 'deg"><line x1="100" y1="110" x2="34" y2="110"/><circle cx="100" cy="110" r="5"/></g><text x="100" y="98" text-anchor="middle">' + LB[i] + '</text>';
      st.insertBefore(g, st.firstChild);
    });
    var sec = document.querySelector('section.stats');
    if (RM) sec.classList.add('h3-gon');
    else new IntersectionObserver(function (es, o) { es.forEach(function (e) { if (e.isIntersecting) { sec.classList.add('h3-gon'); o.disconnect(); } }); }, { threshold: .35 }).observe(sec);
  }
  requestAnimationFrame(tick);
})();
