/* TECHGEN LABS: art-directed chapters for About, Services, Work and Contact. See chapters.css for the concept list. */
(function () {
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, NS = 'http://www.w3.org/2000/svg';
  var page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ss(a, b, v) { var t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function sv(tag, a) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function seen(el, cb, th) { if (RM) return cb(); new IntersectionObserver(function (es, o) { es.forEach(function (e) { if (e.isIntersecting) { cb(); o.disconnect(); } }); }, { threshold: th || .35 }).observe(el); }
  function prog(el, mode) { var r = el.getBoundingClientRect(), vh = innerHeight; if (mode === 'pin' && innerWidth > 900) return clamp(-r.top / Math.max(1, r.height - vh), 0, 1); return clamp((vh * .82 - r.top) / (r.height * .85), 0, 1); }
  function h2With(re) { return $$('h2').filter(function (x) { return re.test(x.textContent); })[0]; }
  var loops = []; function tick() { loops.forEach(function (f) { f(); }); requestAnimationFrame(tick); }
  var SVC = {
    ai: [['service-ai-agents', 'AI Agents'], ['service-ai-chatbots', 'AI Chatbots'], ['service-voice-ai-agents', 'Voice AI Agents'], ['service-workflow-automation', 'Workflow Automation'], ['service-crm-automation', 'CRM Automation'], ['service-lead-generation-systems', 'Lead Generation Systems']],
    design: [['service-ui-ux-design', 'UI/UX Design'], ['service-product-design', 'Product Design'], ['service-website-design', 'Website Design'], ['service-mobile-app-design', 'Mobile App Design'], ['service-branding', 'Branding'], ['service-logo-design', 'Logo Design'], ['service-motion-design', 'Motion Design'], ['service-design-systems', 'Design Systems']],
    dev: [['service-saas-development', 'SaaS Development'], ['service-web-development', 'Web Development'], ['service-mobile-development', 'Mobile Development'], ['service-custom-software', 'Custom Software'], ['service-api-integrations', 'API Integrations']],
    growth: [['service-seo', 'SEO'], ['service-conversion-optimization', 'Conversion Optimization'], ['service-analytics', 'Analytics'], ['service-marketing-automation', 'Marketing Automation']]
  };

  /* ===================== ABOUT ===================== */
  if (page === 'about') {
    /* --- The table --- */
    var man = $('section.manifesto');
    if (man) {
      var mw = $('.wrap', man), mp = $$('p', mw)[1], eb = $$('p', mw)[0];
      man.classList.add('ch-why');
      var left = h('div'); left.appendChild(eb);
      var say = h('p', 'ch-say', mp.innerHTML.replace('four disconnected deliverables', '<span class="ch-strike">four disconnected deliverables</span>').replace('share a table', '<span class="ch-hl">share a table</span>'));
      left.appendChild(say); mp.remove();
      var stage = h('div', 'ch-stage'); stage.setAttribute('aria-hidden', 'true');
      var svg = sv('svg', { viewBox: '0 0 100 100' });
      svg.appendChild(sv('circle', { class: 'tbl', cx: 50, cy: 50, r: 30 }));
      var ring = sv('circle', { class: 'ring', cx: 50, cy: 50, r: 34, pathLength: 100 }); ring.style.setProperty('--rl', 100); svg.appendChild(ring);
      var L = []; [[0, 1], [1, 3], [3, 2], [2, 0]].forEach(function (pr) { var l = sv('line', {}); l.dataset.a = pr[0]; l.dataset.b = pr[1]; svg.appendChild(l); L.push(l); });
      stage.appendChild(svg);
      var NAMES = ['Design', 'Engineering', 'AI', 'Growth'], A = [[16, 15, -8], [84, 20, 6], [18, 84, 5], [83, 80, -6]], T = [[50, 16, 0], [84, 50, 0], [50, 84, 0], [16, 50, 0]], seats = [];
      NAMES.forEach(function (n, i) { var s = h('div', 'ch-seat', n + '<small>Agency ' + 'ABCD'[i] + '</small>'); stage.appendChild(s); seats.push(s); });
      var mid = h('div', 'ch-mid', '<b>4</b><span>agencies · 4 contracts</span>'); stage.appendChild(mid);
      mw.innerHTML = ''; mw.appendChild(left); mw.appendChild(stage);
      var lastJ = -1;
      loops.push(function () {
        var p = RM ? 1 : prog(man, 'pin'), r = ss(.18, .72, p);
        say.querySelector('.ch-strike').style.setProperty('--s', ss(.05, .3, p));
        say.querySelector('.ch-hl').style.setProperty('--h', ss(.72, .9, p));
        stage.style.setProperty('--r', r);
        var pos = seats.map(function (s, i) { var x = A[i][0] + (T[i][0] - A[i][0]) * r, y = A[i][1] + (T[i][1] - A[i][1]) * r, rot = A[i][2] * (1 - r); s.style.left = x + '%'; s.style.top = y + '%'; s.style.transform = 'rotate(' + rot + 'deg)'; return [x, y]; });
        L.forEach(function (l) { var a = pos[l.dataset.a], b = pos[l.dataset.b]; l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]); l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]); l.style.opacity = (1 - r) * .9; });
        var j = r > .55 ? 1 : 0; if (j !== lastJ) { lastJ = j; mid.innerHTML = j ? '<b>1</b><span>table · one team</span>' : '<b>4</b><span>agencies · 4 contracts</span>'; seats.forEach(function (s, i) { s.querySelector('small').textContent = j ? 'Same table' : 'Agency ' + 'ABCD'[i]; }); }
      });
    }
    /* --- Instrument panels --- */
    var prs = $('.practices');
    if (prs) {
      var keys = ['ai', 'design', 'dev', 'growth'], wrapP = h('div', 'ch-prac'), pans = [];
      $$('.pr', prs).forEach(function (pr, i) {
        var k = keys[i], pan = h('div', 'ch-pan'); pan.tabIndex = 0; pan.setAttribute('role', 'group');
        var title = pr.querySelector('h3').textContent; pan.setAttribute('aria-label', title);
        pan.innerHTML = '<span class="ch-n">0' + (i + 1) + '</span><h3 class="ch-t">' + title + '</h3><div class="ch-body"><p>' + pr.querySelector('p').innerHTML + '</p><ul>' + SVC[k].map(function (s) { return '<li><a href="' + s[0] + '.html">' + s[1] + '</a></li>'; }).join('') + '</ul></div>';
        var mo = h('div', 'ch-motif ch-m-' + k); mo.setAttribute('aria-hidden', 'true');
        for (var j = 0; j < (k === 'growth' ? 7 : 9); j++) {
          var it = h('i');
          if (k === 'ai') { it.style.left = (10 + (j * 37) % 80) + '%'; it.style.top = (10 + (j * 53) % 80) + '%'; it.style.animationDelay = (j * .27) + 's'; }
          if (k === 'design') { var sz = 20 + j * 14; it.style.width = it.style.height = sz + 'px'; it.style.left = (50 - j * 3) + '%'; it.style.top = (40 - j * 2) + '%'; it.style.animationDuration = (10 + j * 3) + 's'; }
          if (k === 'dev') { it.style.top = (8 + j * 10) + '%'; it.style.setProperty('--w', (30 + (j * 29) % 60) + '%'); it.style.animationDelay = (j * .33) + 's'; }
          if (k === 'growth') { it.style.left = (4 + j * 13) + '%'; it.style.height = (25 + j * 10) + '%'; it.style.animationDelay = (j * .2) + 's'; }
          mo.appendChild(it);
        }
        pan.appendChild(mo); wrapP.appendChild(pan); pans.push(pan);
      });
      prs.replaceWith(wrapP);
      var cur = 0, user = false, setOn = function (i) { cur = i; pans.forEach(function (p, j) { p.classList.toggle('on', j === i); }); };
      setOn(0);
      pans.forEach(function (p, i) { ['mouseenter', 'focus', 'click'].forEach(function (ev) { p.addEventListener(ev, function () { user = true; setOn(i); }); }); });
      var inView = false; new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }).observe(wrapP);
      if (!RM) setInterval(function () { if (!user && inView) setOn((cur + 1) % 4); }, 3600);
    }
    /* --- Seals --- */
    var vals = $('.values');
    if (vals) {
      var seals = h('div', 'ch-seals'), ROM = ['I', 'II', 'III'];
      $$('.val', vals).forEach(function (v, i) {
        var pl = h('div', 'ch-plate'), id = 'chsp' + i;
        pl.innerHTML = '<div class="ch-seal" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><path id="' + id + '" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0"/></defs><g class="rt"><circle cx="50" cy="50" r="46" fill="none" stroke="rgba(160,190,255,.35)"/><circle cx="50" cy="50" r="30" fill="none" stroke="rgba(160,190,255,.25)"/><text><textPath href="#' + id + '">TechGen Labs · Principle 0' + (i + 1) + ' · Held to it · </textPath></text></g></svg><b>' + ROM[i] + '</b></div>' +
          '<div><span class="ch-k">' + v.querySelector('.k').textContent + '</span><h4>' + v.querySelector('h4').textContent + '</h4><p>' + v.querySelector('p').innerHTML + '</p></div>';
        seals.appendChild(pl); seen(pl, function () { pl.classList.add('on'); }, .45);
      });
      vals.replaceWith(seals);
    }
    /* --- The plan --- */
    var proc = $('.proc');
    if (proc) {
      var plan = h('div', 'ch-plan'), SP = [[0, 1.1], [.7, 2.1], [1.8, 5], [4.6, 6]];
      plan.innerHTML = '<div class="ch-row hd"><span></span><div class="ch-wk">' + [1, 2, 3, 4, 5, 6].map(function (w) { return '<span>Week ' + w + '</span>'; }).join('') + '</div></div>';
      var bars = [], fris = [];
      $$('.step', proc).forEach(function (st, i) {
        var row = h('div', 'ch-row'); row.innerHTML = '<div class="ch-lab"><h4>' + st.querySelector('h4').textContent + '</h4><p>' + st.querySelector('p').innerHTML + '</p></div>';
        var lane = h('div', 'ch-lane'); lane.setAttribute('aria-hidden', 'true');
        var b = h('div', 'ch-bar'); b.style.left = (SP[i][0] / 6 * 100) + '%'; b.style.width = ((SP[i][1] - SP[i][0]) / 6 * 100) + '%'; lane.appendChild(b); bars.push(b);
        if (i === 2) [2, 3, 4, 5].forEach(function (w) { var f = h('i', 'ch-fri'); f.style.left = (w / 6 * 100) + '%'; f.dataset.w = w; lane.appendChild(f); fris.push(f); });
        row.appendChild(lane); plan.appendChild(row);
      });
      var head = h('div', 'ch-head'); plan.appendChild(head);
      plan.appendChild(h('div', 'ch-note', '<span class="ch-k">Illustrative six-week pilot</span><span class="ch-k">◆ Friday demo</span>'));
      proc.replaceWith(plan);
      loops.push(function () {
        var p = RM ? 1 : prog(plan), wk = p * 6.2;
        bars.forEach(function (b, i) { b.style.setProperty('--g', clamp((wk - SP[i][0]) / (SP[i][1] - SP[i][0]), 0, 1)); });
        fris.forEach(function (f) { f.style.setProperty('--d', wk >= +f.dataset.w ? 1 : 0); });
        var lane0 = $('.ch-lane', plan); if (lane0) { var R = plan.getBoundingClientRect(), Lr = lane0.getBoundingClientRect(); head.style.left = (Lr.left - R.left + Lr.width * clamp(wk / 6, 0, 1)) + 'px'; head.style.opacity = p > 0 && p < 1 ? 1 : 0; }
      });
    }
    /* --- Rollers --- */
    var stats = $('section.stats');
    if (stats) {
      stats.classList.add('ch-odo'); var AL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      $$('.st .n', stats).forEach(function (n, si) {
        var txt = n.textContent.trim(); n.innerHTML = '<span class="ch-sr">' + txt + '</span>';
        txt.split('').forEach(function (c, ci) {
          var col = h('span', 'ch-roll'); col.setAttribute('aria-hidden', 'true'); var inner = h('span'), seq = [];
          var digit = /\d/.test(c), len = 8 + ci * 3 + si * 2;
          for (var q = 0; q < len; q++) seq.push(digit ? (q + +c + 3) % 10 : /[A-Za-z]/.test(c) ? AL[(q * 7 + ci * 3) % 26].toLowerCase() : c);
          seq.push(c); inner.innerHTML = seq.map(function (x) { return '<i>' + x + '</i>'; }).join('');
          inner.style.setProperty('--k', seq.length - 1); inner.style.setProperty('--t', (1.4 + ci * .18 + si * .2) + 's');
          col.appendChild(inner); n.appendChild(col);
        });
      });
      seen(stats, function () { stats.classList.add('on'); });
    }
    /* --- Spotlight --- */
    var cta = $('section.cta');
    if (cta) {
      var ch = $('h2', cta); cta.classList.add('ch-spot'); ch.dataset.t = ch.textContent;
      var last = 0, t0 = performance.now();
      cta.addEventListener('pointermove', function (e) { last = performance.now(); var r = ch.getBoundingClientRect(), R = cta.getBoundingClientRect(); ch.style.setProperty('--sx', (e.clientX - r.left) + 'px'); ch.style.setProperty('--sy', (e.clientY - r.top) + 'px'); cta.style.setProperty('--px', (e.clientX - R.left) + 'px'); cta.style.setProperty('--py', (e.clientY - R.top) + 'px'); });
      loops.push(function () {
        if (performance.now() - last < 2500) return; var r = cta.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
        var t = (performance.now() - t0) / 1000, w = ch.offsetWidth, hh = ch.offsetHeight, x = w * (.5 + .42 * Math.sin(t * .7)), y = hh * (.5 + .4 * Math.sin(t * 1.3));
        if (RM) { x = w / 2; y = hh / 2; }
        ch.style.setProperty('--sx', x + 'px'); ch.style.setProperty('--sy', y + 'px'); cta.style.setProperty('--px', (ch.offsetLeft + x) + 'px'); cta.style.setProperty('--py', (ch.offsetTop + y) + 'px');
      });
    }
    /* --- Folders --- */
    var fq = h2With(/Frequently asked questions/);
    if (fq) {
      var box = fq.nextElementSibling, FC = ['#1a2236', '#1d2a2e', '#272033', '#2a2420', '#1b2a3a', '#232633'];
      box.classList.add('ch-folders'); box.removeAttribute('style');
      $$('details', box).forEach(function (d, i) {
        d.removeAttribute('style'); var s = $('summary', d); s.removeAttribute('style'); $('p', d).removeAttribute('style');
        d.style.setProperty('--fc', FC[i % FC.length]); s.style.setProperty('--fc', FC[i % FC.length]); s.style.setProperty('--tx', ((i * 9) % 30) + 'rem'); s.dataset.tab = 'File 0' + (i + 1);
      });
    }
  }

  /* ===================== SERVICES ===================== */
  if (page === 'services') {
    /* --- Preview rail --- */
    $$('section.division').forEach(function (dv) {
      dv.classList.add('ch-div'); var hd = $('.head', dv), rows = $$('a.srow', dv), num = hd.querySelector('h2').textContent.trim().slice(0, 2);
      var pv = h('div', 'ch-pv'); pv.setAttribute('aria-hidden', 'true'); pv.innerHTML = '<span class="ch-big">' + num + '</span><span class="ch-k">Hover a service</span><b></b><span></span>';
      hd.style.gridRow = '1 / span ' + rows.length; hd.appendChild(pv); var B = $('b', pv), S = pv.querySelectorAll('span')[2], tm;
      function show(r) { pv.classList.add('sw'); clearTimeout(tm); tm = setTimeout(function () { B.textContent = $('.nm', r).textContent; S.textContent = $('.ds', r).textContent; pv.classList.remove('sw'); }, 160); }
      show(rows[0]); rows.forEach(function (r) { r.addEventListener('mouseenter', function () { show(r); }); r.addEventListener('focus', function () { show(r); }); });
    });
    /* --- Outcome drum --- */
    var sc = $('section.cta');
    if (sc) {
      var sh2 = $('h2', sc), W = ['fewer manual hours', 'more qualified leads', 'instant answers', 'a product launched', 'a brand people remember'];
      sh2.setAttribute('aria-label', sh2.textContent); sh2.classList.add('ch-drum-h');
      sh2.innerHTML = '<span aria-hidden="true">Bring us <span class="ch-drum"><span></span></span><span class="ch-drum-after">We&rsquo;ll assemble the right mix.</span></span>';
      var dr = $('.ch-drum>span', sh2), WW = W.concat([W[0]]);
      WW.forEach(function (w, i) { var it = h('i'); it.textContent = w; if (!i) it.className = 'cur'; dr.appendChild(it); });
      var its = $$('i', dr), mw = function () { var m = 0; its.forEach(function (it) { m = Math.max(m, it.scrollWidth); }); $('.ch-drum', sh2).style.width = m + 'px'; };
      mw(); addEventListener('resize', mw); if (document.fonts) document.fonts.ready.then(mw);
      var k = 0;
      if (!RM) setInterval(function () {
        k++; its.forEach(function (it, i) { it.classList.toggle('cur', i === k); });
        dr.style.transform = 'translateY(' + (-1.32 * k) + 'em)';
        if (k === W.length) setTimeout(function () { dr.style.transition = 'none'; dr.classList.add('snap'); k = 0; dr.style.transform = 'translateY(0)'; its.forEach(function (it, i) { it.classList.toggle('cur', i === 0); }); void dr.offsetWidth; dr.style.transition = ''; dr.classList.remove('snap'); }, 950);
      }, 2300);
    }
    /* --- Shelf --- */
    var hr = $$('p').filter(function (p) { return /Helpful resources/.test(p.textContent); })[0];
    if (hr) {
      var lp = hr.nextElementSibling, BK = ['#cfdcff', '#e9dcc8', '#bfe3d3'], LB = ['Pricing guide', 'Explainer', 'Free checklist'];
      var shelf = h('div', 'ch-shelf');
      $$('a', lp).forEach(function (a, i) { var b = h('a', 'ch-book'); b.href = a.getAttribute('href'); b.style.setProperty('--bk', BK[i % 3]); b.innerHTML = '<small>' + LB[i % 3] + '</small><b>' + a.textContent.replace(/^./, function (c) { return c.toUpperCase(); }) + '</b>'; shelf.appendChild(b); });
      lp.replaceWith(shelf); hr.removeAttribute('style'); hr.className = 'ch-k';
    }
    /* --- Focus FAQ --- */
    var sf = h2With(/Frequently asked questions/);
    if (sf) {
      var fb = sf.nextElementSibling; fb.classList.add('ch-focus');
      $$('details', fb).forEach(function (d) { d.addEventListener('toggle', function () { fb.classList.toggle('has-open', !!$('details[open]', fb)); }); });
    }
  }

  /* ===================== WORK ===================== */
  if (page === 'work') {
    /* --- Schematics --- */
    var SCH = [
      function (g) { [0, 1, 2].forEach(function (i) { g.push(['rect', { class: 'bx', x: 30 + i * 6, y: 50 + i * 6, width: 70, height: 44, rx: 6 }]); }); g.push(['path', { class: 'ln', d: 'M112 80 C150 80 160 100 196 100' }], ['circle', { class: 'pt', cx: 210, cy: 100, r: 12 }], ['path', { class: 'ln', d: 'M222 100 C260 100 270 60 320 60' }], ['path', { class: 'ln', d: 'M222 100 C260 100 270 140 320 140' }], ['rect', { class: 'bx', x: 320, y: 45, width: 60, height: 30, rx: 6 }], ['rect', { class: 'bx', x: 320, y: 125, width: 60, height: 30, rx: 6 }], ['text', { x: 30, y: 40 }, 'Inbox'], ['text', { x: 190, y: 75 }, 'Agent'], ['text', { x: 322, y: 38 }, 'Resolved'], ['text', { x: 322, y: 172 }, 'To a person']); },
      function (g) { for (var i = 0; i < 18; i++) g.push(['circle', { class: 'pt', cx: 30 + (i % 6) * 16, cy: 40 + Math.floor(i / 6) * 40 + (i % 2) * 8, r: 3 }]); g.push(['path', { class: 'ln', d: 'M130 30 L250 80 L250 120 L130 170 Z' }], ['path', { class: 'ln', d: 'M250 100 L320 100' }], ['circle', { class: 'pt', cx: 335, cy: 100, r: 9 }], ['text', { x: 30, y: 25 }, 'Accounts'], ['text', { x: 300, y: 80 }, 'Qualified']); },
      function (g) { for (var i = 0; i < 5; i++) { g.push(['rect', { class: 'bx', x: 30, y: 22 + i * 34, width: 54, height: 24, rx: 5 }], ['path', { class: 'ln', d: 'M84 ' + (34 + i * 34) + ' C180 ' + (34 + i * 34) + ' 180 100 260 100' }]); } g.push(['rect', { class: 'bx', x: 260, y: 60, width: 110, height: 80, rx: 10 }], ['text', { x: 30, y: 14 }, 'Five tools'], ['text', { x: 270, y: 155 }, 'One platform']); },
      function (g) { for (var i = 0; i < 12; i++) g.push(['rect', { class: 'bx', x: 120 + (i % 4) * 62, y: 30 + Math.floor(i / 4) * 52, width: 50, height: 40, rx: 6 }]); g.push(['path', { class: 'ln', d: 'M30 100 L110 100' }], ['circle', { class: 'pt', cx: 40, cy: 100, r: 6 }], ['text', { x: 26, y: 85 }, 'Tokens'], ['text', { x: 120, y: 20 }, 'Components']); },
      function (g) { [0, 1, 2].forEach(function (i) { g.push(['rect', { class: 'bx', x: 30 + i * 120, y: 40, width: 96, height: 120, rx: 8 }]); }); g.push(['path', { class: 'ln', d: 'M40 60 l30 20 l-10 30 l40 10' }], ['path', { class: 'ln', d: 'M160 56 h70 M160 76 h50 M160 96 h70 M160 116 h40' }], ['rect', { class: 'fl', x: 280, y: 56, width: 76, height: 22, rx: 4 }], ['rect', { class: 'bx', x: 280, y: 90, width: 76, height: 50, rx: 4 }], ['text', { x: 30, y: 30 }, 'Sketch'], ['text', { x: 150, y: 30 }, 'Wireframe'], ['text', { x: 270, y: 30 }, 'Product']); },
      function (g) { var d = 'M20 100'; for (var x = 0; x < 240; x += 6) d += ' L' + (20 + x) + ' ' + (100 + Math.sin(x * .2) * (10 + 25 * Math.sin(x * .025))); g.push(['path', { class: 'ln', d: d }], ['rect', { class: 'bx', x: 290, y: 50, width: 90, height: 100, rx: 8 }], ['path', { class: 'ln', d: 'M300 75 h70 M300 95 h70 M300 115 h70' }], ['circle', { class: 'pt', cx: 345, cy: 95, r: 6 }], ['text', { x: 20, y: 40 }, 'Inbound call'], ['text', { x: 290, y: 40 }, 'Booked']); }
    ];
    $$('.case').forEach(function (c, i) {
      var s = sv('svg', { class: 'ch-sch', viewBox: '0 0 400 200', preserveAspectRatio: 'xMidYMid meet', 'aria-hidden': 'true' }), parts = []; SCH[i % 6](parts);
      parts.forEach(function (q) { var e = sv(q[0], q[1]); if (q[2]) e.textContent = q[2]; s.appendChild(e); });
      $('.poster', c).after(s); $$('.ln', s).forEach(function (l, j) { l.style.setProperty('--l', Math.ceil(l.getTotalLength()) + 2); l.style.transitionDelay = (j * 90) + 'ms'; });
      seen(c, function () { c.classList.add('ch-in'); }, .3);
    });
    /* --- The chart --- */
    var ms = $('section.g-measure');
    if (ms) {
      var ol = $('ol', ms), wrapC = h('div', 'ch-chart'), list = h('ol'); $$('li', ol).forEach(function (li) { var n = h('li'); n.innerHTML = '<h3>' + $('h3', li).textContent + '</h3><p>' + $('p', li).innerHTML + '</p>'; list.appendChild(n); });
      var plot = h('div', 'ch-plot'); plot.setAttribute('aria-hidden', 'true');
      plot.innerHTML = '<span class="ch-k">Illustrative</span><svg viewBox="0 0 600 320"><defs><linearGradient id="chg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(111,156,235,.35)"/><stop offset="1" stop-color="rgba(111,156,235,0)"/></linearGradient></defs>' +
        '<line class="ax" x1="40" y1="280" x2="580" y2="280"/><line class="ax" x1="40" y1="30" x2="40" y2="280"/>' +
        '<path class="base" d="M40 220 L220 222" pathLength="100"/><line class="tgt" x1="40" y1="90" x2="580" y2="90"/><text class="tl" x="470" y="80">Target</text><text class="bl" x="48" y="208">Baseline</text>' +
        '<g class="mks"></g><path class="area" d=""/><path class="res" d="" /><text class="rl" x="0" y="0">Reported</text><text x="40" y="304">Today</text><text x="520" y="304">After launch</text></svg>';
      ms.querySelector('.wrap').replaceChild(wrapC, ol); wrapC.appendChild(list); wrapC.appendChild(plot);
      var S = $('svg', plot), base = $('.base', S), tgt = $('.tgt', S), tl = $('.tl', S), bl = $('.bl', S), res = $('.res', S), area = $('.area', S), rl = $('.rl', S), mks = $('.mks', S), lis = $$('li', list);
      for (var m = 0; m < 6; m++) { var c = sv('circle', { class: 'mk', cx: 240 + m * 62, cy: 280, r: 3.5 }); mks.appendChild(c); }
      base.style.strokeDasharray = 100;
      loops.push(function () {
        var p = RM ? 1 : prog(ms), st = Math.min(3, Math.floor(p * 4.4));
        lis.forEach(function (li, i) { li.classList.toggle('on', i <= st); });
        base.style.strokeDashoffset = 100 * (1 - ss(0, .2, p)); bl.style.opacity = ss(.1, .2, p);
        var tp = ss(.22, .42, p); tgt.style.opacity = tp; tl.style.opacity = tp;
        $$('circle', mks).forEach(function (c, i) { c.style.opacity = ss(.45 + i * .03, .5 + i * .03, p); });
        var rp = ss(.68, 1, p), pts = [], x;
        for (x = 220; x <= 220 + 360 * rp; x += 10) { var u = (x - 220) / 360; pts.push([x, 222 - 120 * (1 - Math.exp(-u * 3.2)) / (1 - Math.exp(-3.2)) + Math.sin(u * 18) * 3]); }
        if (pts.length > 1) { var d = 'M' + pts.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' L'); res.setAttribute('d', d); area.setAttribute('d', d + ' L' + pts[pts.length - 1][0] + ' 280 L220 280 Z'); var e = pts[pts.length - 1]; rl.setAttribute('x', e[0] - 70); rl.setAttribute('y', e[1] - 14); rl.style.opacity = rp > .6 ? 1 : 0; } else { res.setAttribute('d', ''); area.setAttribute('d', ''); rl.style.opacity = 0; }
      });
    }
    /* --- Empty slot --- */
    var wc = $('section.cta');
    if (wc) { var ww = $('.wrap', wc), slot = h('div', 'ch-slot'); var eb2 = $('.eyebrow', ww); if (eb2) { eb2.className = 'ch-k'; eb2.removeAttribute('style'); } while (ww.firstChild) slot.appendChild(ww.firstChild); ww.appendChild(slot); }
  }

  /* ===================== CONTACT ===================== */
  if (page === 'contact') {
    var nx = $('section.g-next');
    if (nx) {
      var ol2 = $('ol.g-mlist', nx), route = h('div', 'ch-route'), stops = h('ol', 'ch-stops'), WHEN = ['Within one business day', 'Thirty minutes', 'Before any code'];
      $$('li', ol2).forEach(function (li, i) { var s = h('li', 'ch-stop'); s.innerHTML = '<span class="ch-dot" aria-hidden="true"></span><span class="ch-k">' + WHEN[i] + '</span><h3>' + $('h3', li).textContent + '</h3><p>' + $('p', li).innerHTML + '</p>'; stops.appendChild(s); });
      var rs = sv('svg', { 'aria-hidden': 'true' }), trk = sv('path', { class: 'trk' }), pr = sv('path', { class: 'pr' }), pk = sv('circle', { class: 'pkt', r: 6 });
      rs.appendChild(trk); rs.appendChild(pr); rs.appendChild(pk); route.appendChild(rs); route.appendChild(stops); ol2.replaceWith(route);
      var dots, LEN = 0;
      function geo() { var R = route.getBoundingClientRect(); dots = $$('.ch-dot', stops).map(function (d) { var r = d.getBoundingClientRect(); return [r.left - R.left + r.width / 2, r.top - R.top + r.height / 2]; }); var a = dots[0], c = dots[dots.length - 1];
        var d = 'M' + (a[0] - 30) + ' ' + a[1]; dots.forEach(function (q, i) { if (!i) { d += ' L' + q[0] + ' ' + q[1]; return; } var pq = dots[i - 1], mx = (pq[0] + q[0]) / 2; d += ' C' + mx + ' ' + (pq[1] - 40) + ' ' + mx + ' ' + (q[1] + 40) + ' ' + q[0] + ' ' + q[1]; }); d += ' L' + (c[0] + R.width * .2) + ' ' + c[1];
        trk.setAttribute('d', d); pr.setAttribute('d', d); LEN = pr.getTotalLength(); pr.style.strokeDasharray = LEN; }
      geo(); addEventListener('resize', geo); if (document.fonts) document.fonts.ready.then(geo);
      loops.push(function () {
        if (innerWidth <= 800 || !LEN) return; var p = RM ? 1 : prog(route), L2 = LEN * p, pt = pr.getPointAtLength(L2);
        pr.style.strokeDashoffset = LEN - L2; pk.setAttribute('cx', pt.x); pk.setAttribute('cy', pt.y);
        $$('.ch-stop', stops).forEach(function (s, i) { s.classList.toggle('on', pt.x >= dots[i][0] - 4); });
      });
      var gd = $('.g-direct', nx);
      if (gd) { var a = $('a', gd), m = h('div', 'ch-mail'); m.innerHTML = '<span class="ch-k">Prefer email?</span>'; m.appendChild(a); var bt = h('button', '', 'Copy address'); bt.type = 'button'; m.appendChild(bt);
        bt.addEventListener('click', function () { var done = function () { bt.textContent = 'Copied'; bt.classList.add('ok'); setTimeout(function () { bt.textContent = 'Copy address'; bt.classList.remove('ok'); }, 2000); }; if (navigator.clipboard) navigator.clipboard.writeText(a.textContent.trim()).then(done, done); else done(); });
        gd.replaceWith(m); }
    }
  }
  requestAnimationFrame(tick);
})();
