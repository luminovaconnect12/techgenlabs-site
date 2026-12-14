/* TECHGEN LABS PRELOADER: THE THROW
   The counter screen is drawn as a designed frame (viewfinder, impact target, filling numerals, progress rail
   and status line) and follows real page loading. While it runs, a stone is thrown at the screen from deep space: it tumbles toward
   the lens, growing as it arrives. At 100 it strikes the glass: a white flash, a shake, cracks race out from
   the point of impact, then the preloader face breaks into shards that fall away and reveal the hero.
   Exposes window.__stonePre(onHidden, onReveal). Reduced motion: no shake or flash. */
(function () {
  'use strict';
  var pre = document.getElementById('pre');
  if (!pre) return;
  /* the hero still plays its sequence when the system asks for reduced motion (it offers a calmer version),
     so the preloader does too, minus the screen shake and the white flash */
  var RMQ = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st = document.createElement('style'); st.textContent = '#pre .sp-cv{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}#pre.sp-on>*:not(.sp-cv){opacity:0}#pre.sp-break{background:transparent!important;pointer-events:none}'; document.head.appendChild(st);
  var DPR = Math.min(devicePixelRatio || 1, 2), W, H, MOB;
  var cv = document.createElement('canvas'); cv.className = 'sp-cv'; cv.setAttribute('aria-hidden', 'true');
  pre.appendChild(cv); pre.classList.add('sp-on');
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
    for (var k = 0; k < 9; k++) { var o = (k / 8 - .5) * r * 1.3, L = r * (2.2 + (k % 3) * .9) * (.4 + p); ctx.strokeStyle = 'rgba(140,170,255,' + (.025 + .045 * p) + ')'; ctx.lineWidth = Math.max(1, r * .05);
      ctx.beginPath(); ctx.moveTo(cx - dirX * r * .6 - dirY * o, cy - dirY * r * .6 + dirX * o); ctx.lineTo(cx - dirX * (r * .6 + L) - dirY * o, cy - dirY * (r * .6 + L) + dirX * o); ctx.stroke(); }
    ctx.restore();
    /* faceted body: fan of planes around an off-centre apex, each lit by its facing toward the top-left light */
    var ax = cx - r * .3, ay = cy - r * .34, pts = [];
    for (var k = 0; k < 14; k++) { var a = rot + k / 14 * 6.283; pts.push([cx + Math.cos(a) * r * R[k], cy + Math.sin(a) * r * R[k]]); }
    for (k = 0; k < 14; k++) {
      var A = pts[k], B = pts[(k + 1) % 14], mx = (A[0] + B[0]) / 2 - cx, my = (A[1] + B[1]) / 2 - cy, ml = Math.hypot(mx, my) || 1;
      var lit = Math.max(0, (-mx * .62 - my * .78) / ml), v = Math.round(34 + lit * 120 + F[k % 7].d * 30);
      ctx.fillStyle = 'rgb(' + v + ',' + (v + 6) + ',' + (v + 16) + ')';
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgb(' + v + ',' + (v + 6) + ',' + (v + 16) + ')'; ctx.lineWidth = .6; ctx.stroke();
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
    /* snapshot the designed face so the shards carry it */
    face = document.createElement('canvas'); face.width = W * DPR; face.height = H * DPR;
    var fc = face.getContext('2d'); fc.setTransform(DPR, 0, 0, DPR, 0, 0); drawFace(fc, 1, (performance.now() - t0) / 1000);
  }

  /* ---------- the designed counter screen ---------- */
  var FD = getComputedStyle(document.getElementById('preNum') || pre).fontFamily, FM = getComputedStyle(pre.querySelector('.lab') || pre).fontFamily;
  var logo = new Image(); logo.src = 'logo-header.png';
  var STARS = []; for (var si = 0; si < 220; si++) STARS.push([rnd(), rnd(), rnd() * 1.3 + .2, rnd()]);
  var STAGES = ['Waking the engine', 'Loading the scene', 'Mixing light and matter', 'Taking aim', 'Release'];
  function pad3(v) { v = Math.round(v); return (v < 10 ? '00' : v < 100 ? '0' : '') + v; }
  function drawFace(c, pr, t) {
    var M = MOB, pad = M ? 20 : Math.max(28, W * .035), hp = hitP();
    c.fillStyle = BG; c.fillRect(0, 0, W, H);
    /* deep glow gathering where the stone will land, brighter as loading completes */
    var gr = c.createRadialGradient(hp.x, hp.y, 0, hp.x, hp.y, Math.max(W, H) * .7);
    gr.addColorStop(0, 'rgba(70,95,170,' + (.1 + pr * .22) + ')'); gr.addColorStop(.35, 'rgba(60,50,120,' + (.05 + pr * .08) + ')'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = gr; c.fillRect(0, 0, W, H);
    /* stars drifting toward the target: the camera is moving in */
    STARS.forEach(function (q) {
      var k = (q[3] + t * .025 * (1 + pr)) % 1, x = hp.x + (q[0] - .5) * W * 1.4 * (.35 + k), y = hp.y + (q[1] - .5) * H * 1.4 * (.35 + k);
      c.fillStyle = 'rgba(210,220,255,' + (k * .7 * (.4 + q[2] * .4)) + ')'; c.fillRect(x, y, q[2] * (.6 + k), q[2] * (.6 + k));
    });
    /* fine grid, fading out from the centre */
    c.save(); c.strokeStyle = 'rgba(140,160,220,.05)'; c.lineWidth = 1; var gs = M ? 40 : 64;
    c.beginPath(); for (var gx = (hp.x % gs); gx < W; gx += gs) { c.moveTo(gx, 0); c.lineTo(gx, H); } for (var gy = (hp.y % gs); gy < H; gy += gs) { c.moveTo(0, gy); c.lineTo(W, gy); } c.stroke(); c.restore();
    /* viewfinder corners */
    c.strokeStyle = 'rgba(220,228,255,.55)'; c.lineWidth = 1.2; var L = M ? 16 : 26, q = pad * .55;
    [[q, q, 1, 1], [W - q, q, -1, 1], [q, H - q, 1, -1], [W - q, H - q, -1, -1]].forEach(function (k) { c.beginPath(); c.moveTo(k[0], k[1] + L * k[3]); c.lineTo(k[0], k[1]); c.lineTo(k[0] + L * k[2], k[1]); c.stroke(); });
    /* header: logo, and the studio line */
    if (logo.complete && logo.naturalWidth) { var lh = M ? 22 : 28; c.globalAlpha = .95; c.drawImage(logo, pad, pad, logo.naturalWidth * lh / logo.naturalHeight, lh); c.globalAlpha = 1; }
    c.font = (M ? 9 : 10.5) + 'px ' + FM; c.fillStyle = 'rgba(200,208,230,.55)'; c.textAlign = 'right'; c.textBaseline = 'top';
    try { c.letterSpacing = '0.22em'; } catch (e) {}
    c.fillText('NEXT GEN SOLUTIONS', W - pad, pad + 2); if (!M) c.fillText('AI  ·  AUTOMATION  ·  SOFTWARE  ·  DESIGN', W - pad, pad + 20);
    /* target reticle at the impact point: rings tighten as loading completes */
    var rr = (M ? 46 : 70) * (1.6 - pr * .6), rot = t * .6;
    c.save(); c.translate(hp.x, hp.y);
    c.strokeStyle = 'rgba(150,180,255,' + (.25 + pr * .5) + ')'; c.lineWidth = 1;
    c.setLineDash([4, 7]); c.rotate(rot); c.beginPath(); c.arc(0, 0, rr * 1.5, 0, 6.283); c.stroke(); c.rotate(-rot * 2);
    c.setLineDash([]); for (var k = 0; k < 4; k++) { c.beginPath(); c.arc(0, 0, rr, k * 1.5708 + .25, k * 1.5708 + 1.32); c.stroke(); }
    c.rotate(rot); c.beginPath(); c.moveTo(-rr * .55, 0); c.lineTo(-rr * .18, 0); c.moveTo(rr * .18, 0); c.lineTo(rr * .55, 0); c.moveTo(0, -rr * .55); c.lineTo(0, -rr * .18); c.moveTo(0, rr * .18); c.lineTo(0, rr * .55); c.stroke();
    c.fillStyle = ACC; c.beginPath(); c.arc(0, 0, 2.2 + Math.sin(t * 6) * .8, 0, 6.283); c.fill();
    c.font = (M ? 8.5 : 9.5) + 'px ' + FM; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(200,215,255,.7)';
    c.fillText('IMPACT POINT', rr * 1.5 + 10, -6); c.fillStyle = 'rgba(200,215,255,.4)'; c.fillText(hp.x.toFixed(0) + ' / ' + hp.y.toFixed(0), rr * 1.5 + 10, 8);
    c.restore();
    /* the counter: outlined numerals that fill from the bottom as the page loads */
    var fs = M ? Math.min(W * .3, 120) : Math.min(W * .17, 240), bx = pad, by = H - pad - (M ? 76 : 84), txt = pad3(pr * 100);
    c.save(); try { c.letterSpacing = (-fs * .04) + 'px'; } catch (e) {}
    c.font = '600 ' + fs + 'px ' + FD; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    var tw = c.measureText(txt).width, capH = fs * .72;
    c.lineWidth = 1.2; c.strokeStyle = 'rgba(230,236,255,.35)'; c.strokeText(txt, bx, by);
    c.save(); c.beginPath(); c.rect(bx - 4, by - capH * pr - 2, tw + 8, capH * pr + fs * .1); c.clip();
    var fg = c.createLinearGradient(0, by - capH, 0, by); fg.addColorStop(0, '#ffffff'); fg.addColorStop(1, ACC); c.fillStyle = fg; c.fillText(txt, bx, by); c.restore();
    /* the fill line, glowing */
    c.fillStyle = 'rgba(160,190,255,.8)'; c.fillRect(bx, by - capH * pr - 1, tw, 1);
    c.restore();
    c.font = (M ? 9 : 11) + 'px ' + FM; c.fillStyle = 'rgba(200,208,230,.6)'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    try { c.letterSpacing = '0.22em'; } catch (e) {}
    c.fillText('% LOADED', bx + tw + (M ? 8 : 16), by - capH + (M ? 8 : 12));
    /* status line and progress rail */
    var ry = H - pad - (M ? 22 : 30), rw = W - pad * 2, stg = STAGES[pr < .2 ? 0 : pr < .45 ? 1 : pr < .7 ? 2 : pr < .97 ? 3 : 4];
    c.font = (M ? 9.5 : 11) + 'px ' + FM; c.fillStyle = 'rgba(225,232,255,.85)'; c.textBaseline = 'bottom';
    c.fillText('— ' + stg.toUpperCase() + (Math.floor(t * 2) % 2 ? ' _' : ''), pad, ry - 10);
    if (!M) { c.textAlign = 'right'; c.fillStyle = 'rgba(200,208,230,.5)'; c.fillText('TECHGEN LABS · ' + new Date().getFullYear(), W - pad, ry - 10); }
    var ticks = M ? 40 : 100;
    for (var k = 0; k <= ticks; k++) { var x = pad + rw * k / ticks, on = k / ticks <= pr, big = k % (ticks / 10) === 0;
      c.fillStyle = on ? (big ? '#fff' : 'rgba(170,195,255,.9)') : 'rgba(255,255,255,.14)'; c.fillRect(x, ry - (big ? 7 : 3), 1, big ? 7 : 3); }
    c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(pad, ry + 4, rw, 1);
    var hx = pad + rw * pr, hg = c.createLinearGradient(hx - 160, 0, hx, 0); hg.addColorStop(0, 'rgba(111,156,235,0)'); hg.addColorStop(1, ACC);
    c.fillStyle = hg; c.fillRect(Math.max(pad, hx - 160), ry + 3, Math.min(160, hx - pad), 2);
    c.fillStyle = '#fff'; c.beginPath(); c.arc(hx, ry + 4, 2.5, 0, 6.283); c.fill();
    c.textAlign = 'left'; c.textBaseline = 'alphabetic'; try { c.letterSpacing = '0px'; } catch (e) {}
  }

  var hitA = 0, lastN = performance.now(), prog = 0, loaded = document.readyState === 'complete';
  addEventListener('load', function () { loaded = true; });
  setTimeout(function () { loaded = true; }, 12000);
  function frame(now) {
    var t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    if (mode === 'throw') {
      /* approach: tiny at the far top-left, arcing in; size follows 1/(depth) so it rushes the lens at the end */
      /* real progress: eases toward 90% while the page loads, then runs to 100 once it has */
      var target = loaded ? 1 : Math.min(.9, 1 - Math.exp(-t / 2.4));
      prog += (target - prog) * (loaded ? .09 : .05); if (loaded && prog > .995) prog = 1;
      if (preNum) { var nv = Math.round(prog * 100); preNum.textContent = (nv < 10 ? '00' : nv < 100 ? '0' : '') + nv; }
      if (prog === 1 && done && mode === 'throw') { build(); mode = 'hit'; hitA = 0; lastN = now; pre.classList.add('sp-hit'); }
      drawFace(ctx, prog, t);
      var p = prog, z = 1 - p * .965, end = hitP(), sx = W * (MOB ? .12 : .1), sy = H * .1;
      var x = sx + (end.x - sx) * p, y = sy + (end.y - sy) * p - Math.sin(p * 3.1416) * H * .16, r = Math.min(W, H) * .012 / z;
      var p2 = Math.min(1, p + .01), x2 = sx + (end.x - sx) * p2, y2 = sy + (end.y - sy) * p2 - Math.sin(p2 * 3.1416) * H * .16, dl = Math.hypot(x2 - x, y2 - y) || 1; dirX = (x2 - x) / dl; dirY = (y2 - y) / dl;
      if (r < Math.min(W, H) * .42) drawStone(x, y, r, t * 4.2, p);
    } else if (mode === 'hit') {
      var a = (hitA += Math.min(.04, Math.max(0, (now - lastN) / 1000)));
      /* flash and shake */
      if (a < .18 && !RMQ) { ctx.fillStyle = 'rgba(255,255,255,' + (.75 * (1 - a / .18)) + ')'; ctx.fillRect(0, 0, W, H); }
      var sh = a < .35 && !RMQ ? (1 - a / .35) * (MOB ? 9 : 16) : 0; pre.style.transform = sh ? 'translate(' + ((Math.random() - .5) * sh).toFixed(1) + 'px,' + ((Math.random() - .5) * sh).toFixed(1) + 'px)' : '';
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

  /* called by the homepage script once everything it needs is ready; the throw lands when loading reaches 100 */
  window.__stonePre = function (hidden, reveal) {
    done = { hidden: hidden, reveal: reveal };
  };
})();
