/* TECHGEN LABS PRELOADER: THE THROW
   While the 000 -> 100 counter runs, a stone is thrown at the screen from deep space: it tumbles toward
   the lens, growing as it arrives. At 100 it strikes the glass: a white flash, a shake, cracks race out from
   the point of impact, then the preloader face breaks into shards that fall away and reveal the hero.
   Exposes window.__stonePre(onHidden, onReveal). Reduced motion: the original slide-up is kept. */
(function () {
  'use strict';
  var pre = document.getElementById('pre');
  if (!pre || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var st = document.createElement('style'); st.textContent = '#pre .sp-cv{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}#pre.sp-hit>*:not(.sp-cv){visibility:hidden}#pre.sp-break{background:transparent!important;pointer-events:none}'; document.head.appendChild(st);
  var DPR = Math.min(devicePixelRatio || 1, 2), W, H, MOB;
  var cv = document.createElement('canvas'); cv.className = 'sp-cv'; cv.setAttribute('aria-hidden', 'true');
  pre.appendChild(cv);
  var ctx = cv.getContext('2d');
  function size() { W = innerWidth; H = innerHeight; MOB = W < 700; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  size(); addEventListener('resize', size);
  var css = getComputedStyle(document.documentElement);
  var BG = (css.getPropertyValue('--bg') || '#08090c').trim(), ACC = (css.getPropertyValue('--accent') || '#6f9ceb').trim();
  var t0 = performance.now(), mode = 'throw', hitT = 0, done = null, revealed = null;

  /* the stone: a lumpy outline with a few facets, lit from top left */
  var R = [], F = [], i;
  var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  for (i = 0; i < 14; i++) R.push(.78 + rnd() * .3);
  for (i = 0; i < 7; i++) F.push({ a: rnd() * 6.28, d: .2 + rnd() * .5, s: .18 + rnd() * .22 });
  /* impact point: a little off-centre so it reads as thrown, not placed */
  function hitP() { return { x: W * (MOB ? .5 : .56), y: H * (MOB ? .42 : .44) }; }
  function stonePath(cx, cy, r, rot) {
    ctx.beginPath();
    for (var k = 0; k <= 14; k++) {
      var a = rot + k / 14 * 6.283, rr = r * R[k % 14], na = rot + (k + .5) / 14 * 6.283, nr = r * (R[k % 14] + R[(k + 1) % 14]) / 2;
      if (!k) ctx.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
      else ctx.quadraticCurveTo(cx + Math.cos(a - .22) * rr * 1.04, cy + Math.sin(a - .22) * rr * 1.04, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }
    ctx.closePath();
  }
  function drawStone(cx, cy, r, rot, p) {
    /* speed streaks behind the stone, along its path */
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (var k = 0; k < 9; k++) { var o = (k / 8 - .5) * r * 1.3, L = r * (2.2 + (k % 3) * .9) * (.4 + p); ctx.strokeStyle = 'rgba(140,170,255,' + (.05 + .07 * p) + ')'; ctx.lineWidth = Math.max(1, r * .05);
      ctx.beginPath(); ctx.moveTo(cx - dirX * r * .6 - dirY * o, cy - dirY * r * .6 + dirX * o); ctx.lineTo(cx - dirX * (r * .6 + L) - dirY * o, cy - dirY * (r * .6 + L) + dirX * o); ctx.stroke(); }
    ctx.restore();
    /* faceted body: fan of planes around an off-centre apex, each lit by its facing toward the top-left light */
    var ax = cx - r * .18, ay = cy - r * .2, pts = [];
    for (var k = 0; k < 14; k++) { var a = rot + k / 14 * 6.283; pts.push([cx + Math.cos(a) * r * R[k], cy + Math.sin(a) * r * R[k]]); }
    for (k = 0; k < 14; k++) {
      var A = pts[k], B = pts[(k + 1) % 14], mx = (A[0] + B[0]) / 2 - cx, my = (A[1] + B[1]) / 2 - cy, ml = Math.hypot(mx, my) || 1;
      var lit = Math.max(0, (-mx * .62 - my * .78) / ml), v = Math.round(34 + lit * 120 + F[k % 7].d * 30);
      ctx.fillStyle = 'rgb(' + v + ',' + (v + 6) + ',' + (v + 16) + ')';
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = .8; ctx.stroke();
    }
    /* grain and a blue rim on the shadow side */
    ctx.save(); ctx.beginPath(); pts.forEach(function (q, j) { j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.clip();
    var g = ctx.createRadialGradient(cx - r * .5, cy - r * .55, r * .05, cx, cy, r * 1.2); g.addColorStop(0, 'rgba(255,255,255,.18)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = g; ctx.fillRect(cx - r * 1.3, cy - r * 1.3, r * 2.6, r * 2.6);
    ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = ACC; ctx.globalAlpha = .55; ctx.lineWidth = Math.max(1.2, r * .07);
    ctx.beginPath(); pts.forEach(function (q, j) { var x = q[0] + r * .06, y = q[1] + r * .07; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.stroke();
    ctx.restore(); ctx.globalAlpha = 1;
  }
  var dirX = 1, dirY = 0, preNum = document.getElementById('preNum');

  /* cracks and shards, built at impact */
  var cracks = [], shards = [], face = null, P;
  function build() {
    P = hitP();
    var n = MOB ? 9 : 13, rings = MOB ? [0, .07, .17, .32, .55, .9, 1.5] : [0, .05, .12, .22, .36, .55, .85, 1.4], D = Math.hypot(W, H);
    var ang = []; for (var k = 0; k < n; k++) ang.push(k / n * 6.283 + (rnd() - .5) * .35);
    /* polar lattice with jitter: points[ring][spoke] */
    var pts = rings.map(function (rf, ri) { return ang.map(function (a) { var r = rf * D * (ri ? (.85 + rnd() * .3) : 0), aj = a + (ri ? (rnd() - .5) * .18 : 0); return { x: P.x + Math.cos(aj) * r, y: P.y + Math.sin(aj) * r }; }); });
    for (var s = 0; s < n; s++) { var line = []; for (var ri = 0; ri < rings.length; ri++) line.push(pts[ri][s]); cracks.push({ pts: line, d: 0 }); }
    for (ri = 1; ri < rings.length - 1; ri++) for (s = 0; s < n; s++) if (rnd() < .72) cracks.push({ pts: [pts[ri][s], pts[ri][(s + 1) % n]], d: ri * .05, ring: 1 });
    for (ri = 0; ri < rings.length - 1; ri++) for (s = 0; s < n; s++) {
      var q = [pts[ri][s], pts[ri + 1][s], pts[ri + 1][(s + 1) % n], pts[ri][(s + 1) % n]];
      var cx = (q[0].x + q[1].x + q[2].x + q[3].x) / 4, cy = (q[0].y + q[1].y + q[2].y + q[3].y) / 4, dx = cx - P.x, dy = cy - P.y, dl = Math.hypot(dx, dy) || 1;
      shards.push({ q: q, cx: cx, cy: cy, vx: dx / dl * (2 + rnd() * 5) * (1 - ri * .08), vy: dy / dl * (2 + rnd() * 4) - 4 - rnd() * 4, vr: (rnd() - .5) * .14, z: 1 + rnd() * .04, delay: ri * .035 + rnd() * .06, x: 0, y: 0, r: 0 });
    }
    /* snapshot the preloader face (bg, counter, label) so the shards carry it */
    face = document.createElement('canvas'); face.width = W * DPR; face.height = H * DPR;
    var fc = face.getContext('2d'); fc.setTransform(DPR, 0, 0, DPR, 0, 0); fc.fillStyle = BG; fc.fillRect(0, 0, W, H);
    pre.querySelectorAll('#preNum,.lab').forEach(function (el) {
      var cs = getComputedStyle(el), r = el.getBoundingClientRect();
      fc.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; fc.fillStyle = cs.color; fc.textBaseline = 'alphabetic';
      try { fc.letterSpacing = cs.letterSpacing; } catch (e) {}
      var m = fc.measureText(el.textContent), asc = m.actualBoundingBoxAscent || parseFloat(cs.fontSize) * .72, desc = m.actualBoundingBoxDescent || 0;
      fc.fillText(el.textContent, r.left, r.top + (r.height + asc - desc) / 2);
    });
  }

  var hitA = 0, lastN = performance.now();
  function frame(now) {
    var t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    if (mode === 'throw') {
      /* approach: tiny at the far top-left, arcing in; size follows 1/(depth) so it rushes the lens at the end */
      var p = Math.min(1, (parseInt(preNum && preNum.textContent, 10) || 0) / 100), z = 1 - p * .965, end = hitP(), sx = W * (MOB ? .12 : .1), sy = H * .1;
      var x = sx + (end.x - sx) * p, y = sy + (end.y - sy) * p - Math.sin(p * 3.1416) * H * .16, r = Math.min(W, H) * .012 / z;
      var p2 = Math.min(1, p + .01), x2 = sx + (end.x - sx) * p2, y2 = sy + (end.y - sy) * p2 - Math.sin(p2 * 3.1416) * H * .16, dl = Math.hypot(x2 - x, y2 - y) || 1; dirX = (x2 - x) / dl; dirY = (y2 - y) / dl;
      if (r < Math.min(W, H) * .42) drawStone(x, y, r, t * 4.2, p);
    } else if (mode === 'hit') {
      var a = (hitA += Math.min(.04, Math.max(0, (now - lastN) / 1000)));
      /* flash and shake */
      if (a < .18) { ctx.fillStyle = 'rgba(255,255,255,' + (.75 * (1 - a / .18)) + ')'; ctx.fillRect(0, 0, W, H); }
      var sh = a < .35 ? (1 - a / .35) * (MOB ? 9 : 16) : 0; pre.style.transform = sh ? 'translate(' + ((Math.random() - .5) * sh).toFixed(1) + 'px,' + ((Math.random() - .5) * sh).toFixed(1) + 'px)' : '';
      var fall = a - .62; /* cracks race for .62s, then the glass gives way */
      if (fall < 0) {
        ctx.drawImage(face, 0, 0, W, H);
        drawCracks(a);
      } else {
        if (!revealed) { revealed = true; pre.classList.add('sp-break'); if (done) done.reveal(); }
        var all = true;
        shards.forEach(function (s) {
          var f = fall - s.delay; if (f < 0) { f = 0; all = false; }
          s.x = s.vx * f * 60 * .5; s.y = s.vy * f * 60 * .5 + 900 * f * f; s.r = s.vr * f * 60;
          var sc = 1 + f * .35 * s.z;
          ctx.save(); ctx.translate(s.cx + s.x, s.cy + s.y); ctx.rotate(s.r); ctx.scale(sc, sc); ctx.translate(-s.cx, -s.cy);
          ctx.beginPath(); ctx.moveTo(s.q[0].x, s.q[0].y); for (var k = 1; k < 4; k++) ctx.lineTo(s.q[k].x, s.q[k].y); ctx.closePath();
          ctx.globalAlpha = Math.max(0, 1 - f * 1.1); ctx.save(); ctx.clip(); ctx.drawImage(face, 0, 0, W, H); ctx.restore();
          ctx.strokeStyle = 'rgba(190,210,255,.55)'; ctx.lineWidth = 1; ctx.stroke();
          ctx.restore();
          if (s.cy + s.y - 200 < H && ctx.globalAlpha > 0) all = false;
        });
        ctx.globalAlpha = 1;
        if (fall > 1.6 || all) { pre.style.display = 'none'; pre.style.transform = ''; if (done) done.hidden(); return; }
      }
    }
    lastN = now; requestAnimationFrame(frame);
  }
  function drawCracks(a) {
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    cracks.forEach(function (c) {
      var g = Math.min(1, Math.max(0, (a - c.d) / (c.ring ? .25 : .45))); if (!g) return;
      var tot = c.pts.length - 1, upto = g * tot;
      ctx.beginPath(); ctx.moveTo(c.pts[0].x, c.pts[0].y);
      for (var k = 1; k <= Math.ceil(upto); k++) { var u = Math.min(1, upto - (k - 1)), A = c.pts[k - 1], B = c.pts[k]; ctx.lineTo(A.x + (B.x - A.x) * u, A.y + (B.y - A.y) * u); }
      ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 4; ctx.stroke();
      ctx.strokeStyle = 'rgba(205,220,255,.85)'; ctx.lineWidth = c.ring ? .8 : 1.3; ctx.stroke();
    });
    /* crater at the impact point */
    var g2 = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, MOB ? 40 : 70); g2.addColorStop(0, 'rgba(255,255,255,.55)'); g2.addColorStop(.3, 'rgba(160,190,255,.25)'); g2.addColorStop(1, 'rgba(160,190,255,0)');
    ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(P.x, P.y, MOB ? 40 : 70, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  requestAnimationFrame(frame);

  /* called by the homepage loader when the counter reaches 100 */
  window.__stonePre = function (hidden, reveal) {
    done = { hidden: hidden, reveal: reveal };
    build(); mode = 'hit'; hitA = 0; lastN = performance.now();
    pre.classList.add('sp-hit');
  };
})();
