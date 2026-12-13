/* The Intelligence Engine: interactive homepage hero.
   A Three.js scene (core + seven capability systems + data pathways) driven by an accessible HTML selector.
   Every "run" in the panel is a scripted visual demonstration, not live AI. */
(function () {
  'use strict';
  var hero = document.querySelector('header.hero.eng');
  if (!hero) return;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- content ---------- */
  var SYS = [
    { k: 'agents', n: 'AI agents', kicker: 'Autonomous AI agents', c: '#7aa7ff', href: 'service-ai-agents.html', cta: 'Explore AI agents',
      d: 'Agents that read, decide and act inside your tools: helpdesk, CRM, inbox. Humans approve what matters.',
      run: 'agent run · support ticket', rel: [1, 2],
      steps: [['Read inbound ticket', 'intent: replacement · urgency: high'], ['helpdesk.find_order()', 'order found · within return window'], ['policy.check()', 'eligible for replacement'], ['Draft reply + replacement order', 'tone: on-brand · 92 words']],
      res: ['Waiting for one-click human approval', 'approve'] },
    { k: 'automation', n: 'Business automation', kicker: 'Business automation', c: '#59d0e8', href: 'service-workflow-automation.html', cta: 'Explore workflow automation',
      d: 'Repetitive back-office work, from documents to data entry, moved between systems without anyone copying and pasting.',
      run: 'automation · supplier invoice', rel: [4, 2],
      steps: [['Invoice PDF received', 'inbox: accounts payable'], ['Extract fields', 'vendor · amount · due date · PO'], ['Match against purchase order', '3-way match passed'], ['Post to accounting system', 'draft bill created']],
      res: ['Finance notified · ready to pay', 'done'] },
    { k: 'workflows', n: 'Intelligent workflows', kicker: 'Intelligent workflows', c: '#4fd1b0', href: 'service-crm-automation.html', cta: 'Explore CRM automation',
      d: 'Multi-step processes that branch on real data: score, route, follow up and escalate, all tracked in your CRM.',
      run: 'workflow · inbound lead', rel: [0, 6],
      steps: [['Form submitted', 'company · role · message'], ['Enrich company profile', 'size · industry · region'], ['Score and qualify', 'fit: strong · intent: high'], ['Route to the right rep', 'calendar link sent']],
      res: ['Meeting request logged in CRM', 'routed'] },
    { k: 'software', n: 'Custom software', kicker: 'Custom software engineering', c: '#d6e2ff', href: 'service-custom-software.html', cta: 'Explore custom software',
      d: 'Production software designed around how your team works, shipped in weekly increments you can click through every Friday.',
      run: 'build pipeline · weekly release', rel: [5, 4],
      steps: [['Merge feature branch', 'review approved'], ['Run test suite', 'all checks passing'], ['Build and package', 'web + API'], ['Deploy to preview environment', 'link shared for Friday demo']],
      res: ['Preview ready for your review', 'live'] },
    { k: 'infra', n: 'AI infrastructure', kicker: 'AI-powered business infrastructure', c: '#64b5ff', href: 'service-api-integrations.html', cta: 'Explore API integrations',
      d: 'The plumbing that makes AI safe to use: integrations, a searchable knowledge layer, guardrails and an audit trail.',
      run: 'infrastructure · knowledge sync', rel: [1, 3],
      steps: [['Connect CRM, helpdesk and docs', 'read-only scopes'], ['Index knowledge base', 'chunked · permission-aware'], ['Apply guardrails', 'PII redaction · approval rules'], ['Write audit log', 'every agent action recorded']],
      res: ['Agents answer from your own data', 'secured'] },
    { k: 'saas', n: 'SaaS & products', kicker: 'SaaS and digital products', c: '#b28dff', href: 'service-saas-development.html', cta: 'Explore SaaS development',
      d: 'Web and mobile products, from first prototype to a multi-tenant SaaS with billing, roles and analytics.',
      run: 'product · release train', rel: [3, 6],
      steps: [['Prototype validated', 'clickable flows tested with users'], ['Accounts, roles and billing', 'multi-tenant ready'], ['Usage analytics wired', 'activation funnel tracked'], ['Ship to app stores and web', 'staged rollout']],
      res: ['Version 1.0 in customers’ hands', 'shipped'] },
    { k: 'growth', n: 'Growth systems', kicker: 'Intelligent growth systems', c: '#8be3a6', href: 'service-seo.html', cta: 'Explore growth & SEO',
      d: 'SEO, conversion optimisation and marketing automation that compound, measured against a baseline you agree up front.',
      run: 'growth loop · site audit', rel: [2, 5],
      steps: [['Crawl and audit key pages', 'technical + content issues'], ['Fix schema and internal links', 'prioritised by impact'], ['Launch landing-page test', 'variant B vs control'], ['Report against baseline', 'shared dashboard']],
      res: ['Next experiment queued', 'looping'] }
  ];

  /* ---------- DOM ---------- */
  var sysEl = $('engSys'), tagsEl = $('engTags'), panel = $('engPanel'), anchor = $('engAnchor');
  var sysbar = hero.querySelector('.eng-sysbar'), stage = hero.querySelector('.eng-stage');
  var btns = [], tags = [];
  SYS.forEach(function (s, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.style.setProperty('--c', s.c);
    b.innerHTML = '<b>' + ('0' + (i + 1)) + '</b><span>' + s.n + '</span>';
    b.addEventListener('click', function () { user(); select(i); });
    b.addEventListener('mouseenter', function () { hover = i; });
    b.addEventListener('mouseleave', function () { hover = -1; });
    b.addEventListener('focus', function () { hover = i; });
    b.addEventListener('blur', function () { hover = -1; });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); var n = (i + (e.key === 'ArrowRight' ? 1 : SYS.length - 1)) % SYS.length; btns[n].focus(); user(); select(n); }
    });
    sysEl.appendChild(b); btns.push(b);
    var t = document.createElement('button');
    t.type = 'button'; t.className = 'et'; t.tabIndex = -1; t.setAttribute('aria-hidden', 'true'); t.style.setProperty('--c', s.c);
    t.innerHTML = '<i></i><b>0' + (i + 1) + '</b>' + s.n;
    t.addEventListener('click', function () { user(); select(i); });
    t.addEventListener('mouseenter', function () { hover = i; t.classList.add('hov'); });
    t.addEventListener('mouseleave', function () { hover = -1; t.classList.remove('hov'); });
    tagsEl.appendChild(t); tags.push(t);
  });
  var closeB = document.createElement('button'); closeB.type = 'button'; closeB.className = 'ep-close'; closeB.setAttribute('aria-label', 'Close demo'); closeB.innerHTML = '&times;';
  closeB.addEventListener('click', function () { panel.classList.remove('open'); }); panel.appendChild(closeB);
  var mq = matchMedia('(max-width:760px)');
  function placeBar() { if (mq.matches) { if (sysbar.parentNode !== stage) stage.insertBefore(sysbar, panel); } else if (sysbar.parentNode !== hero) hero.appendChild(sysbar); }
  placeBar(); mq.addEventListener ? mq.addEventListener('change', placeBar) : mq.addListener(placeBar);

  /* ---------- panel / demo ---------- */
  var active = -1, hover = -1, auto = !RM, autoT, runTimers = [];
  var demo = $('epDemo');
  function overview() {
    panel.style.setProperty('--pc', 'var(--accent)'); panel.style.setProperty('--prog', '0%');
    demo.innerHTML = '<div class="dh"><span>engine status</span><span>7 systems online</span></div><div class="ep-ov">' +
      SYS.map(function (s, i) { return '<span style="--c:' + s.c + ';height:' + (40 + ((i * 37) % 55)) + '%;animation-delay:' + (i * .2) + 's"></span>'; }).join('') + '</div>';
  }
  overview();
  function clearRun() { runTimers.forEach(clearTimeout); runTimers = []; }
  function render(i) {
    var s = SYS[i]; clearRun();
    panel.style.setProperty('--pc', s.c);
    $('epIdx').textContent = '0' + (i + 1); $('epKicker').textContent = s.kicker;
    $('epTitle').textContent = s.n; $('epDesc').textContent = s.d;
    var cta = $('epCta'); cta.href = s.href; cta.innerHTML = s.cta + ' <i aria-hidden="true">&rarr;</i>';
    var rows = s.steps.map(function (st) { return '<div class="ep-row"><span class="ic"></span><span class="tx">' + st[0] + '<small>' + st[1] + '</small></span><span class="es">queued</span></div>'; }).join('');
    demo.innerHTML = '<div class="dh"><span>' + s.run + '</span><span>simulated</span></div>' + rows +
      '<div class="ep-row res"><span class="ic"></span><span class="tx">' + s.res[0] + '</span><span class="es">' + s.res[1] + '</span></div>';
    var R = demo.querySelectorAll('.ep-row'), n = R.length;
    if (RM) { R.forEach(function (r) { r.classList.add('in', 'ok'); r.querySelector('.es').textContent = r.classList.contains('res') ? s.res[1] : 'done'; }); panel.style.setProperty('--prog', '100%'); return; }
    panel.style.setProperty('--prog', '0%');
    R.forEach(function (r, k) {
      runTimers.push(setTimeout(function () { r.classList.add('in', 'run'); r.querySelector('.es').textContent = 'running'; pulse(i); }, 250 + k * 650));
      runTimers.push(setTimeout(function () { r.classList.remove('run'); r.classList.add('ok'); r.querySelector('.es').textContent = k === n - 1 ? s.res[1] : 'done'; panel.style.setProperty('--prog', Math.round((k + 1) / n * 100) + '%'); }, 250 + k * 650 + 520));
    });
  }
  function select(i) {
    if (i === active) return;
    active = i;
    btns.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
    tags.forEach(function (t, k) { t.classList.toggle('on', k === i); });
    render(i); engineSelect(i);
  }
  function user() { auto = false; clearTimeout(autoT); if (mq.matches) setTimeout(function () { panel.classList.add('open'); }, 30); }
  function tour() { if (!auto) return; select((active + 1) % SYS.length); autoT = setTimeout(tour, 6200); }

  /* ---------- 3D ---------- */
  var engineSelect = function () {}, pulse = function () {};
  if (!window.THREE) { if (!RM) autoT = setTimeout(tour, 2600); return; }
  var T = window.THREE, cv = $('engCv');
  var renderer;
  try { renderer = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { if (!RM) autoT = setTimeout(tour, 2600); return; }
  var mob = innerWidth < 760;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mob ? 1.5 : 1.75));
  var scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, .1, 200);
  scene.fog = new T.FogExp2(0x08090c, .028);
  cam.position.set(0, 1.1, 13);
  var accent = new T.Color(getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#6f9ceb');
  scene.add(new T.AmbientLight(0x8090b0, .55));
  var key = new T.DirectionalLight(0xffffff, 1.2); key.position.set(-4, 6, 8); scene.add(key);
  var rim = new T.PointLight(accent.getHex(), 2.2, 30); rim.position.set(0, 0, 0); scene.add(rim);

  function dotTex() { var c = document.createElement('canvas'); c.width = c.height = 64; var g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.7)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); }
  var DOT = dotTex();

  var world = new T.Group(); scene.add(world);            // positioned under the anchor
  var tilt = new T.Group(); tilt.rotation.x = .5; world.add(tilt);   // the orbital plane
  var orbit = new T.Group(); tilt.add(orbit);

  /* dust field */
  (function () {
    var N = mob ? 500 : 1400, p = new Float32Array(N * 3);
    for (var i = 0; i < N; i++) { p[i * 3] = (Math.random() - .5) * 40; p[i * 3 + 1] = (Math.random() - .5) * 22; p[i * 3 + 2] = -Math.random() * 30 + 4; }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3));
    var m = new T.Points(g, new T.PointsMaterial({ size: .06, map: DOT, transparent: true, opacity: .55, depthWrite: false, color: 0xaab8d8 }));
    scene.add(m); world.userData.dust = m;
  })();

  /* floor grid (polar) */
  (function () {
    var pts = [], R = 7, i, a;
    for (var r = 1.5; r <= R; r += 1.1) { for (i = 0; i < 96; i++) { a = i / 96 * Math.PI * 2; var b = (i + 1) / 96 * Math.PI * 2; pts.push(Math.cos(a) * r, 0, Math.sin(a) * r, Math.cos(b) * r, 0, Math.sin(b) * r); } }
    for (i = 0; i < 24; i++) { a = i / 24 * Math.PI * 2; pts.push(Math.cos(a) * 1.5, 0, Math.sin(a) * 1.5, Math.cos(a) * R, 0, Math.sin(a) * R); }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
    var m = new T.LineSegments(g, new T.LineBasicMaterial({ color: accent, transparent: true, opacity: .1 }));
    m.position.y = -1.9; tilt.add(m);
  })();

  /* ---------- the intelligence core ---------- */
  var core = new T.Group(); tilt.add(core);
  var coreMat = new T.MeshStandardMaterial({ color: 0x0b0f18, emissive: accent.clone(), emissiveIntensity: .55, metalness: .7, roughness: .22, flatShading: true });
  var inner = new T.Mesh(new T.IcosahedronGeometry(.78, 1), coreMat); core.add(inner);
  var shellGeo = new T.EdgesGeometry(new T.IcosahedronGeometry(1.18, 1));
  var shellMat = new T.LineBasicMaterial({ color: accent, transparent: true, opacity: .42 });
  var shell = new T.LineSegments(shellGeo, shellMat); core.add(shell);
  var cageMat = new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .1 });
  var cage = new T.LineSegments(new T.EdgesGeometry(new T.OctahedronGeometry(1.62, 0)), cageMat); core.add(cage);
  (function () { // lattice of points on a sphere
    var N = mob ? 220 : 420, p = new Float32Array(N * 3), g = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < N; i++) { var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = g * i; p[i * 3] = Math.cos(th) * r * 1.7; p[i * 3 + 1] = y * 1.7; p[i * 3 + 2] = Math.sin(th) * r * 1.7; }
    var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(p, 3));
    core.userData.lattice = new T.Points(geo, new T.PointsMaterial({ size: .05, map: DOT, color: accent, transparent: true, opacity: .55, depthWrite: false, blending: T.AdditiveBlending }));
    core.add(core.userData.lattice);
  })();
  var rings = [];
  [[2.25, 0, 0], [2.5, 1.1, .4], [2.8, -.6, 1.2]].forEach(function (cfg, i) {
    var g = new T.Group(); g.rotation.set(cfg[1], cfg[2], 0);
    var tor = new T.Mesh(new T.TorusGeometry(cfg[0], .008, 6, 160), new T.MeshBasicMaterial({ color: accent, transparent: true, opacity: .35 }));
    g.add(tor);
    var tk = [], n = 48 + i * 16;
    for (var k = 0; k < n; k++) { var a = k / n * Math.PI * 2, l = k % 4 === 0 ? .14 : .06; tk.push(Math.cos(a) * cfg[0], Math.sin(a) * cfg[0], 0, Math.cos(a) * (cfg[0] + l), Math.sin(a) * (cfg[0] + l), 0); }
    var tg = new T.BufferGeometry(); tg.setAttribute('position', new T.Float32BufferAttribute(tk, 3));
    g.add(new T.LineSegments(tg, new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .18 })));
    var bead = new T.Mesh(new T.SphereGeometry(.05, 10, 10), new T.MeshBasicMaterial({ color: 0xffffff })); bead.position.x = cfg[0]; g.add(bead);
    core.add(g); rings.push({ g: g, tor: tor, sp: (i % 2 ? -1 : 1) * (.12 + i * .05) });
  });
  var glow = new T.Sprite(new T.SpriteMaterial({ map: DOT, color: accent, transparent: true, opacity: .55, depthWrite: false, blending: T.AdditiveBlending }));
  glow.scale.set(6, 6, 1); core.add(glow);
  var wave = new T.Mesh(new T.RingGeometry(1, 1.04, 96), new T.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }));
  wave.rotation.x = -Math.PI / 2; core.add(wave);

  /* ---------- seven systems ---------- */
  function edgeMesh(geo, col, op) { return new T.LineSegments(new T.EdgesGeometry(geo), new T.LineBasicMaterial({ color: col, transparent: true, opacity: op })); }
  function solid(geo, col) { return new T.Mesh(geo, new T.MeshStandardMaterial({ color: 0x0c111b, emissive: col, emissiveIntensity: .35, metalness: .6, roughness: .3, flatShading: true })); }
  var BUILD = {
    agents: function (g, col) { // a mind with autonomous satellites
      g.add(solid(new T.IcosahedronGeometry(.2, 0), col));
      var sats = [];
      for (var i = 0; i < 5; i++) { var p = new T.Group(); p.rotation.set(Math.random() * 3, Math.random() * 3, 0); var o = solid(new T.OctahedronGeometry(.075, 0), col); o.position.x = .38 + i * .04; p.add(o); g.add(p); sats.push(p); }
      g.userData.tick = function (t, a) { sats.forEach(function (p, i) { p.rotation.y = t * (.8 + i * .25) * (1 + a); p.rotation.z += .002; }); };
    },
    automation: function (g, col) { // gyroscope of interlocking rings
      var rs = [.42, .32, .22].map(function (r, i) { var m = new T.Mesh(new T.TorusGeometry(r, .022, 8, 64), new T.MeshStandardMaterial({ color: 0x0c111b, emissive: col, emissiveIntensity: .5, metalness: .7, roughness: .3 })); m.rotation.x = i * 1.1; g.add(m); return m; });
      g.add(solid(new T.BoxGeometry(.12, .12, .12), col));
      g.userData.tick = function (t, a) { rs.forEach(function (m, i) { m.rotation.y = t * (i % 2 ? -1 : 1) * (.9 + a * 2); m.rotation.x += .004 * (i + 1); }); };
    },
    workflows: function (g, col) { // pipeline of nodes with a travelling pulse
      var pts = [], i; for (i = 0; i < 5; i++) { var a = -1 + i * .5; pts.push(new T.Vector3(a * .5, Math.sin(i * 1.3) * .12, Math.cos(i) * .12)); }
      pts.forEach(function (p) { var c = solid(new T.BoxGeometry(.11, .11, .11), col); c.position.copy(p); g.add(c); });
      var lg = new T.BufferGeometry().setFromPoints(pts); g.add(new T.Line(lg, new T.LineBasicMaterial({ color: col, transparent: true, opacity: .6 })));
      var dot = new T.Sprite(new T.SpriteMaterial({ map: DOT, color: 0xffffff, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); dot.scale.set(.22, .22, 1); g.add(dot);
      var curve = new T.CatmullRomCurve3(pts);
      g.userData.tick = function (t, a) { dot.position.copy(curve.getPoint((t * (.25 + a * .6)) % 1)); };
    },
    software: function (g, col) { // stacked code layers that separate when active
      var pl = []; for (var i = 0; i < 4; i++) { var grp = new T.Group(); var b = new T.Mesh(new T.BoxGeometry(.62, .025, .42), new T.MeshStandardMaterial({ color: 0x0c111b, emissive: col, emissiveIntensity: .18, transparent: true, opacity: .85 })); grp.add(b); grp.add(edgeMesh(new T.BoxGeometry(.62, .025, .42), col, .8));
        for (var k = 0; k < 4; k++) { var ln = new T.Mesh(new T.BoxGeometry(.12 + Math.random() * .3, .006, .02), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: .7 })); ln.position.set(-.18 + Math.random() * .1, .016, -.13 + k * .08); grp.add(ln); }
        grp.position.set(i * .05 - .07, i * .1 - .15, 0); g.add(grp); pl.push(grp); }
      g.userData.tick = function (t, a) { pl.forEach(function (p, i) { p.position.y = (i * .1 - .15) * (1 + a * 1.4) + Math.sin(t * 1.4 + i) * .01; p.rotation.y = Math.sin(t * .5) * .3; }); };
    },
    infra: function (g, col) { // lattice cube
      var p = [], s = .17; for (var x = -1; x <= 1; x++) for (var y = -1; y <= 1; y++) for (var z = -1; z <= 1; z++) p.push(x * s, y * s, z * s);
      var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(p, 3));
      g.add(new T.Points(geo, new T.PointsMaterial({ size: .07, map: DOT, color: col, transparent: true, depthWrite: false, blending: T.AdditiveBlending })));
      var e = edgeMesh(new T.BoxGeometry(s * 2, s * 2, s * 2, 2, 2, 2), col, .45); g.add(e);
      var outer = edgeMesh(new T.BoxGeometry(s * 3.2, s * 3.2, s * 3.2), col, .2); g.add(outer);
      g.userData.tick = function (t, a) { e.rotation.y = t * .3; outer.rotation.y = -t * .2; outer.rotation.x = t * .15 * (1 + a); };
    },
    saas: function (g, col) { // layered product interfaces
      var ws = []; for (var i = 0; i < 3; i++) { var w = new T.Group(); var pg = new T.PlaneGeometry(.62, .4);
        w.add(new T.Mesh(pg, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: .06 + i * .03, side: T.DoubleSide, depthWrite: false })));
        w.add(edgeMesh(pg, col, .7));
        var bar = new T.Mesh(new T.PlaneGeometry(.62, .05), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: .45, side: T.DoubleSide })); bar.position.y = .175; w.add(bar);
        for (var k = 0; k < 3; k++) { var tile = new T.Mesh(new T.PlaneGeometry(.16, .14), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: .22, side: T.DoubleSide })); tile.position.set(-.19 + k * .19, -.03, .001); w.add(tile); }
        w.position.z = i * .12 - .12; w.position.x = i * .06; w.position.y = i * .05; g.add(w); ws.push(w); }
      g.userData.tick = function (t, a) { ws.forEach(function (w, i) { w.position.z = (i * .12 - .12) * (1 + a * 1.6); }); g.rotation.y = Math.sin(t * .4) * .4 - .3; };
    },
    growth: function (g, col) { // rising columns with an ascending helix
      var bars = []; for (var i = 0; i < 5; i++) { var h = .12 + i * .09; var b = solid(new T.BoxGeometry(.07, h, .07), col); b.position.set(-.2 + i * .1, h / 2 - .2, 0); b.userData.h = h; g.add(b); bars.push(b); }
      var hp = []; for (var k = 0; k < 60; k++) { var a = k / 60 * Math.PI * 4; hp.push(Math.cos(a) * .32, -.2 + k / 60 * .6, Math.sin(a) * .32); }
      var hg = new T.BufferGeometry(); hg.setAttribute('position', new T.Float32BufferAttribute(hp, 3));
      var hel = new T.Points(hg, new T.PointsMaterial({ size: .045, map: DOT, color: col, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); g.add(hel);
      g.userData.tick = function (t, a) { hel.rotation.y = t * (.4 + a); bars.forEach(function (b, i) { var s = 1 + Math.sin(t * 1.6 + i * .7) * .12 * (1 + a * 2); b.scale.y = s; b.position.y = b.userData.h * s / 2 - .2; }); };
    }
  };
  var nodes = [], R_ORB = mob ? 2.9 : 3.15;
  SYS.forEach(function (s, i) {
    var col = new T.Color(s.c), holder = new T.Group(), g = new T.Group();
    var ang = i / SYS.length * Math.PI * 2;
    holder.position.set(Math.cos(ang) * R_ORB, Math.sin(i * 1.7) * .25, Math.sin(ang) * R_ORB);
    holder.add(g); BUILD[s.k](g, col);
    var pad = new T.Mesh(new T.RingGeometry(.5, .52, 64), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: .25, side: T.DoubleSide, depthWrite: false }));
    pad.rotation.x = -Math.PI / 2; pad.position.y = -.42; holder.add(pad);
    var halo = new T.Sprite(new T.SpriteMaterial({ map: DOT, color: col, transparent: true, opacity: .0, depthWrite: false, blending: T.AdditiveBlending })); halo.scale.set(2.2, 2.2, 1); holder.add(halo);
    orbit.add(holder);
    nodes.push({ s: s, col: col, holder: holder, g: g, pad: pad, halo: halo, ang: ang, act: 0, hov: 0 });
  });

  /* ---------- data pathways ---------- */
  var paths = [];
  function addPath(a, b, kind) { // a,b: node index or -1 for the core
    var curve = { a: a, b: b, kind: kind, pts: null, line: null, mat: new T.LineBasicMaterial({ color: kind === 'core' ? nodes[b].col : 0xffffff, transparent: true, opacity: kind === 'core' ? .16 : 0 }), lvl: kind === 'core' ? .16 : 0 };
    var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(40 * 3), 3));
    curve.line = new T.Line(geo, curve.mat); curve.line.frustumCulled = false; orbit.add(curve.line); paths.push(curve); return curve;
  }
  nodes.forEach(function (n, i) { addPath(-1, i, 'core'); });
  for (var i = 0; i < nodes.length; i++) addPath(i, (i + 1) % nodes.length, 'ring');
  var relPaths = {}; // pathways that appear only when a system is selected
  SYS.forEach(function (s, i) { relPaths[i] = s.rel.map(function (j) { return addPath(i, j, 'rel'); }); });
  var tmpA = new T.Vector3(), tmpB = new T.Vector3(), tmpC = new T.Vector3();
  function posOf(idx, out) { if (idx < 0) return out.set(0, 0, 0); return out.copy(nodes[idx].holder.position); }
  function updatePath(p) {
    posOf(p.a, tmpA); posOf(p.b, tmpB);
    tmpC.addVectors(tmpA, tmpB).multiplyScalar(.5); tmpC.y += p.kind === 'core' ? .9 : (p.kind === 'rel' ? 1.4 : .3);
    if (p.kind === 'ring') tmpC.multiplyScalar(1.12);
    var arr = p.line.geometry.attributes.position.array;
    for (var k = 0; k < 40; k++) { var t = k / 39, u = 1 - t; arr[k * 3] = u * u * tmpA.x + 2 * u * t * tmpC.x + t * t * tmpB.x; arr[k * 3 + 1] = u * u * tmpA.y + 2 * u * t * tmpC.y + t * t * tmpB.y; arr[k * 3 + 2] = u * u * tmpA.z + 2 * u * t * tmpC.z + t * t * tmpB.z; }
    p.line.geometry.attributes.position.needsUpdate = true;
  }
  /* packets travel along pathways (one Points cloud, reused) */
  var PK = mob ? 60 : 140, pkPos = new Float32Array(PK * 3), pkCol = new Float32Array(PK * 3), packets = [];
  var pkGeo = new T.BufferGeometry(); pkGeo.setAttribute('position', new T.BufferAttribute(pkPos, 3)); pkGeo.setAttribute('color', new T.BufferAttribute(pkCol, 3));
  var pkPts = new T.Points(pkGeo, new T.PointsMaterial({ size: .16, map: DOT, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
  pkPts.frustumCulled = false; orbit.add(pkPts);
  for (var q = 0; q < PK; q++) packets.push({ p: null, t: 0, sp: 0, live: false });
  function spawn(p, fast) { for (var k = 0; k < PK; k++) if (!packets[k].live) { var o = packets[k]; o.p = p; o.t = 0; o.sp = (fast ? .018 : .006) + Math.random() * .006; o.live = true; return; } }

  /* ---------- interaction hooks ---------- */
  var tgtRot = 0, coreKick = 0, waveT = -1;
  engineSelect = function (i) {
    // bring the selected system to the front-right of the orbit
    var want = nodes[i].ang - Math.PI * .5;
    var cur = orbit.rotation.y, d = ((want - cur) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
    tgtRot = cur + d; coreKick = 1; waveT = 0;
    coreMat.emissive.copy(nodes[i].col);
    for (var k = 0; k < 10; k++) spawn(paths[i], true);
    relPaths[i].forEach(function (p) { for (var k = 0; k < 4; k++) spawn(p, true); });
    if (RM) draw(performance.now());
  };
  pulse = function (i) { if (RM) return; coreKick = Math.max(coreKick, .6); for (var k = 0; k < 5; k++) spawn(paths[i], true); relPaths[i].forEach(function (p) { spawn(p, true); }); };

  /* ---------- layout: keep the engine under the anchor ---------- */
  var W = 0, H = 0, anchorWorld = new T.Vector3();
  function resize() {
    var r = hero.getBoundingClientRect(); if (!r.width || !r.height) return; W = r.width; H = r.height;
    renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    var a = anchor.getBoundingClientRect(), cx = (a.left - r.left + a.width / 2) / W * 2 - 1, cy = -((a.top - r.top + a.height / 2) / H * 2 - 1);
    var v = new T.Vector3(cx, cy, .5).unproject(cam), dir = v.sub(cam.position).normalize(), dist = -cam.position.z / dir.z;
    anchorWorld.copy(cam.position).add(dir.multiplyScalar(dist));
    world.position.set(anchorWorld.x, anchorWorld.y, 0);
    // fit the engine to the anchor box
    var wWorld = 2 * Math.tan(cam.fov * Math.PI / 360) * cam.position.z * cam.aspect, need = (a.width / W) * wWorld;
    var sc = !isFinite(need) ? 1 : Math.min(1.45, Math.max(.45, need / (R_ORB * 2 + (mob ? 1.4 : -.2))));
    tilt.scale.setScalar(sc);
  }
  resize(); addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(hero);

  /* ---------- labels ---------- */
  var proj = new T.Vector3();
  function placeTags() {
    var hr = hero.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
    nodes.forEach(function (n, i) {
      n.holder.getWorldPosition(proj); proj.y -= .82 * tilt.scale.x; proj.project(cam);
      var x = (proj.x * .5 + .5) * W - (ar.left - hr.left), y = (-proj.y * .5 + .5) * H - (ar.top - hr.top);
      tags[i].style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-50%)';
      var depth = proj.z; tags[i].style.opacity = (n.act > .5 || n.hov > .5) ? 1 : (depth > .985 ? .45 : .85);
    });
  }

  /* ---------- loop ---------- */
  var mx = 0, my = 0, tmx = 0, tmy = 0, visible = true, last = performance.now();
  hero.addEventListener('pointermove', function (e) { var r = hero.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width - .5; tmy = (e.clientY - r.top) / r.height - .5; });
  if (window.IntersectionObserver) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible && !RM) requestAnimationFrame(loop); }, { threshold: 0 }).observe(hero);
  window.__engineAccent = function (hex) { accent.set(hex); shellMat.color.set(hex); glow.material.color.set(hex); rim.color.set(hex); if (active < 0) coreMat.emissive.set(hex); rings.forEach(function (r) { r.tor.material.color.set(hex); }); core.userData.lattice.material.color.set(hex); if (RM) draw(performance.now()); };

  function draw(now) {
    var t = now / 1000, dt = Math.min(.05, (now - last) / 1000); last = now;
    mx += (tmx - mx) * .05; my += (tmy - my) * .05;
    cam.position.x = mx * 1.2; cam.position.y = 1.1 - my * .8; cam.lookAt(world.position.x * .15, world.position.y * .15, 0);
    if (!RM) orbit.rotation.y += (active < 0 || auto ? .0009 : 0);
    orbit.rotation.y += (tgtRot - orbit.rotation.y) * (RM ? 1 : .045);
    if (auto && active < 0) tgtRot = orbit.rotation.y;
    // core
    coreKick *= .955;
    inner.rotation.y = t * .25; inner.rotation.x = t * .12;
    shell.rotation.y = -t * .12; shell.rotation.z = t * .05;
    cage.rotation.y = t * .06; cage.rotation.x = -t * .04;
    core.userData.lattice.rotation.y = t * .05;
    var s = 1 + coreKick * .18 + Math.sin(t * 2.2) * .015; inner.scale.setScalar(s); shell.scale.setScalar(1 + coreKick * .1);
    coreMat.emissiveIntensity = .5 + coreKick * .9 + Math.sin(t * 3) * .05;
    glow.material.opacity = .45 + coreKick * .35; rim.intensity = 2 + coreKick * 3;
    rings.forEach(function (r, i) { r.g.rotation.z = t * r.sp * (1 + coreKick * 3); });
    if (waveT >= 0) { waveT += dt; var w = waveT / 1.2; wave.scale.setScalar(1 + w * 4.5); wave.material.opacity = Math.max(0, .55 * (1 - w)); wave.material.color.copy(active >= 0 ? nodes[active].col : accent); if (w >= 1) waveT = -1; }
    // systems
    nodes.forEach(function (n, i) {
      var tA = i === active ? 1 : 0, tH = i === hover ? 1 : 0;
      n.act += (tA - n.act) * (RM ? 1 : .07); n.hov += (tH - n.hov) * (RM ? 1 : .12);
      var e = Math.max(n.act, n.hov * .6);
      n.g.scale.setScalar(1 + e * .5);
      n.holder.position.y = Math.sin(i * 1.7) * .25 + Math.sin(t * .8 + i) * .06 - n.act * .15;
      n.g.rotation.y = t * .2 + i; n.g.userData.tick(t, e);
      n.pad.material.opacity = .18 + e * .6; n.pad.scale.setScalar(1 + e * .5 + (n.act > .5 ? Math.sin(t * 4) * .05 : 0));
      n.halo.material.opacity = e * .55 + (active < 0 ? .08 : 0);
      n.g.traverse(function (o) { if (o.material && o.material.emissive) o.material.emissiveIntensity = .3 + e * .9; });
      // keep systems readable: counter-rotate against the orbit
      n.holder.rotation.y = -orbit.rotation.y;
    });
    // pathways
    paths.forEach(function (p) {
      updatePath(p);
      var target;
      if (p.kind === 'core') target = active < 0 ? .22 : (p.b === active ? .9 : .06 + (p.b === hover ? .4 : 0));
      else if (p.kind === 'ring') target = active < 0 ? .08 : .03;
      else target = p.a === active ? .65 : 0;
      p.lvl += (target - p.lvl) * (RM ? 1 : .06); p.mat.opacity = p.lvl;
      if (p.kind === 'rel') p.mat.color.copy(nodes[p.a].col);
      if (!RM && p.lvl > .15 && Math.random() < p.lvl * (p.kind === 'core' ? .05 : .03)) spawn(p, p.lvl > .5);
    });
    if (!RM && active < 0 && Math.random() < .08) spawn(paths[Math.floor(Math.random() * nodes.length)], false);
    // packets
    var j = 0;
    for (var k = 0; k < PK; k++) {
      var o = packets[k];
      if (o.live) { o.t += o.sp * (dt * 60); if (o.t >= 1) o.live = false; }
      if (!o.live) { pkPos[k * 3] = 0; pkPos[k * 3 + 1] = -999; pkPos[k * 3 + 2] = 0; continue; }
      var arr = o.p.line.geometry.attributes.position.array, f = o.t * 39, i0 = Math.floor(f), i1 = Math.min(39, i0 + 1), fr = f - i0;
      pkPos[k * 3] = arr[i0 * 3] + (arr[i1 * 3] - arr[i0 * 3]) * fr; pkPos[k * 3 + 1] = arr[i0 * 3 + 1] + (arr[i1 * 3 + 1] - arr[i0 * 3 + 1]) * fr; pkPos[k * 3 + 2] = arr[i0 * 3 + 2] + (arr[i1 * 3 + 2] - arr[i0 * 3 + 2]) * fr;
      var c = o.p.kind === 'core' ? nodes[o.p.b].col : nodes[o.p.a].col; pkCol[k * 3] = c.r; pkCol[k * 3 + 1] = c.g; pkCol[k * 3 + 2] = c.b; j++;
    }
    pkGeo.attributes.position.needsUpdate = true; pkGeo.attributes.color.needsUpdate = true;
    if (world.userData.dust) world.userData.dust.rotation.y = t * .004;
    renderer.render(scene, cam); placeTags();
  }
  function loop(now) { if (!visible || document.hidden) return; if (!window.__genesisActive) draw(now); requestAnimationFrame(loop); }
  document.addEventListener('visibilitychange', function () { if (!document.hidden && visible && !RM) requestAnimationFrame(loop); });
  if (RM) { draw(performance.now()); addEventListener('resize', function () { draw(performance.now()); }); }
  else { requestAnimationFrame(loop); autoT = setTimeout(tour, 3200); }
  window.__setAccent = window.__engineAccent;
  window.__engine = { select: function (i) { user(); select(i); } };
})();
