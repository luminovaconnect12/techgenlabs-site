/* COSMIC GENESIS: homepage opening sequence.
   Darkness -> a point of energy gathers matter -> detonation and shockwave -> the debris organises
   into a connected digital universe -> brand + headline -> hand-off to the hero.
   Non-blocking: the page is fully rendered underneath; the sequence can be skipped at any time,
   is skipped entirely for reduced motion / no WebGL, and plays once per browser session. */
(function () {
  'use strict';
  var G = window.__genesis = { active: false, willPlay: function () { return false; }, onDone: function (f) { f(); } };
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var force = /[?&]intro\b/.test(location.search);
  var seen = false; try { seen = sessionStorage.getItem('tgGenesis') === '1'; } catch (e) {}
  if (!window.THREE || RM || (seen && !force)) return;
  var T = window.THREE, mob = innerWidth < 760;
  var cv = document.createElement('canvas'), gl;
  try { gl = cv.getContext('webgl2') || cv.getContext('webgl'); } catch (e) {}
  if (!gl) return;
  try { sessionStorage.setItem('tgGenesis', '1'); } catch (e) {}

  /* ---------- overlay DOM ---------- */
  var css = document.createElement('style');
  css.textContent =
    '#genesis{position:fixed;inset:0;z-index:1000;background:#020306;overflow:hidden}' +
    '#genesis canvas{position:absolute;inset:0;width:100%;height:100%;display:block;transition:transform 1.3s cubic-bezier(.7,0,.2,1),opacity 1.1s ease}' +
    '#genesis.out canvas{transform:scale(1.35);opacity:0}#genesis.out{background:transparent;transition:background .9s}' +
    '.gx-brand{position:absolute;left:50%;top:41%;transform:translate(-50%,-50%) scale(.86);opacity:0;filter:blur(18px);transition:opacity 1.4s ease,filter 1.6s cubic-bezier(.16,1,.3,1),transform 2.2s cubic-bezier(.16,1,.3,1);pointer-events:none}' +
    '.gx-brand img{display:block;height:clamp(34px,4.6vw,64px);width:auto;filter:drop-shadow(0 0 22px rgba(120,170,255,.55))}' +
    '#genesis.b .gx-brand{opacity:1;filter:blur(0);transform:translate(-50%,-50%) scale(1)}' +
    '.gx-head{position:absolute;left:0;right:0;top:53%;text-align:center;padding:0 6vw;font-family:"Space Grotesk",system-ui,sans-serif;font-weight:500;text-transform:uppercase;color:#f0f1f4;letter-spacing:.04em;line-height:1.02;pointer-events:none}' +
    '.gx-head .l{display:block;font-size:clamp(1.5rem,4.4vw,4.6rem)}' +
    '.gx-head .l2{background:linear-gradient(90deg,#cfe0ff,#6f9ceb 45%,#9fe3ff);-webkit-background-clip:text;background-clip:text;color:transparent}' +
    '.gx-head .w{display:inline-block;opacity:0;transform:translateY(.45em);filter:blur(12px);transition:opacity .9s ease,transform 1.1s cubic-bezier(.16,1,.3,1),filter 1s ease,letter-spacing 1.6s ease;margin:0 .14em}' +
    '#genesis.h1 .l1 .w,#genesis.h2 .l2 .w{opacity:1;transform:none;filter:blur(0)}' +
    '#genesis.out .gx-head,#genesis.out .gx-brand{opacity:0;transition:opacity .6s ease}' +
    '.gx-skip{position:fixed;right:clamp(1rem,3vw,2rem);bottom:clamp(1rem,3vw,2rem);z-index:1001;background:rgba(10,12,18,.6);color:#c8ccd4;border:1px solid rgba(240,241,244,.2);border-radius:999px;padding:.75rem 1.15rem;font:400 .68rem/1 "Space Mono",ui-monospace,monospace;letter-spacing:.18em;text-transform:uppercase;cursor:pointer;backdrop-filter:blur(8px);transition:opacity .4s,background .3s}' +
    '.gx-skip:hover{background:#f0f1f4;color:#08090c}.gx-skip.gone{opacity:0;pointer-events:none}' +
    '.gx-meta{position:absolute;left:clamp(1rem,3vw,2rem);bottom:clamp(1.3rem,3vw,2.3rem);font:400 .62rem/1 "Space Mono",ui-monospace,monospace;letter-spacing:.24em;text-transform:uppercase;color:rgba(200,205,215,.55);display:flex;align-items:center;gap:.9rem;pointer-events:none}' +
    '.gx-meta i{display:block;width:clamp(80px,14vw,180px);height:1px;background:rgba(240,241,244,.15);position:relative;overflow:hidden}' +
    '.gx-meta i b{position:absolute;inset:0;transform-origin:left;transform:scaleX(var(--p,0));background:#6f9ceb;box-shadow:0 0 8px #6f9ceb}';
  document.head.appendChild(css);
  var ov = document.createElement('div'); ov.id = 'genesis'; ov.setAttribute('aria-hidden', 'true');
  function words(s) { return s.split(' ').map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' '); }
  ov.innerHTML = '<div class="gx-brand"><img src="logo-header.png" alt=""></div>' +
    '<div class="gx-head"><span class="l l1">' + words('We don’t just build technology.') + '</span><span class="l l2">' + words('We engineer what’s next.') + '</span></div>' +
    '<div class="gx-meta"><span>TechGen Labs · Genesis</span><i><b></b></i></div>';
  ov.insertBefore(cv, ov.firstChild);
  var skip = document.createElement('button'); skip.type = 'button'; skip.className = 'gx-skip'; skip.textContent = 'Skip intro';
  document.body.appendChild(ov); document.body.appendChild(skip);
  document.documentElement.style.overflow = 'hidden';
  G.active = true; window.__genesisActive = true;
  var doneCbs = [], finished = false;
  G.willPlay = function () { return true; };
  G.onDone = function (f) { if (finished) f(); else doneCbs.push(f); };

  /* ---------- renderer ---------- */
  var renderer = new T.WebGLRenderer({ canvas: cv, context: gl, antialias: false, alpha: false, powerPreference: 'high-performance' });
  var PR = Math.min(devicePixelRatio || 1, mob ? 1 : 1.5);
  renderer.setPixelRatio(PR); renderer.setClearColor(0x020306, 1);
  var W = innerWidth, H = innerHeight;
  renderer.setSize(W, H, false);
  var rt = new T.WebGLRenderTarget(W * PR, H * PR, { minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: true });
  var scene = new T.Scene(), cam = new T.PerspectiveCamera(50, W / H, .1, 400);
  cam.position.set(0, 0, 34);
  var uni = { uT: { value: 0 }, uIn: { value: 0 }, uBurst: { value: -1 }, uSettle: { value: 0 }, uPR: { value: PR }, uSize: { value: mob ? 1.6 : 1.25 }, uFade: { value: 1 } };

  /* ---------- deep starfield ---------- */
  (function () {
    var N = mob ? 1400 : 3200, p = new Float32Array(N * 3), s = new Float32Array(N);
    for (var i = 0; i < N; i++) { var u = Math.random() * 2 - 1, th = Math.random() * 6.283, r = 70 + Math.random() * 120, q = Math.sqrt(1 - u * u); p[i * 3] = q * Math.cos(th) * r; p[i * 3 + 1] = u * r; p[i * 3 + 2] = q * Math.sin(th) * r; s[i] = Math.random(); }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('aS', new T.BufferAttribute(s, 1));
    var m = new T.ShaderMaterial({ uniforms: uni, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      vertexShader: 'attribute float aS;uniform float uT,uPR;varying float vA;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;vA=.25+.75*(.5+.5*sin(uT*(1.+aS*3.)+aS*40.));gl_PointSize=(.6+aS*1.6)*uPR;}',
      fragmentShader: 'varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.75,.82,1.)*vA*smoothstep(.5,0.,d),1.);}' });
    scene.add(new T.Points(g, m));
  })();

  /* ---------- universe targets: spiral arms + node clusters + field ---------- */
  var N = mob ? 5000 : 15000, NODES = mob ? 26 : 44;
  var nodes = [];
  for (var k = 0; k < NODES; k++) { var arm = k % 4, tt = Math.random(), ang = arm / 4 * 6.283 + tt * 4.2, rr = 4 + tt * 20; nodes.push(new T.Vector3(Math.cos(ang) * rr + (Math.random() - .5) * 3, (Math.random() - .5) * 6 * (1 - tt * .5), Math.sin(ang) * rr + (Math.random() - .5) * 3)); }
  function gauss() { return (Math.random() + Math.random() + Math.random() - 1.5) / 1.5; }
  var aShell = new Float32Array(N * 3), aTarget = new Float32Array(N * 3), aSeed = new Float32Array(N * 4), pos = new Float32Array(N * 3);
  for (var i = 0; i < N; i++) {
    var u = Math.random() * 2 - 1, th = Math.random() * 6.283, q = Math.sqrt(1 - u * u);
    aShell[i * 3] = q * Math.cos(th); aShell[i * 3 + 1] = u; aShell[i * 3 + 2] = q * Math.sin(th);
    var x, y, z, pick = Math.random();
    if (pick < .55) { var arm2 = Math.floor(Math.random() * 4), t2 = Math.pow(Math.random(), .8), a2 = arm2 / 4 * 6.283 + t2 * 4.2, r2 = 1.5 + t2 * 24, sp = .6 + t2 * 2.4; x = Math.cos(a2) * r2 + gauss() * sp; y = gauss() * (1.4 - t2 * .8); z = Math.sin(a2) * r2 + gauss() * sp; }
    else if (pick < .85) { var nd = nodes[Math.floor(Math.random() * NODES)], s2 = .45 + Math.random() * .9; x = nd.x + gauss() * s2; y = nd.y + gauss() * s2; z = nd.z + gauss() * s2; }
    else { var rr3 = 6 + Math.random() * 30, u3 = Math.random() * 2 - 1, t3 = Math.random() * 6.283, q3 = Math.sqrt(1 - u3 * u3); x = q3 * Math.cos(t3) * rr3; y = u3 * rr3 * .45; z = q3 * Math.sin(t3) * rr3; }
    aTarget[i * 3] = x; aTarget[i * 3 + 1] = y; aTarget[i * 3 + 2] = z;
    aSeed[i * 4] = Math.random(); aSeed[i * 4 + 1] = Math.random(); aSeed[i * 4 + 2] = Math.random(); aSeed[i * 4 + 3] = Math.random();
  }
  var pg = new T.BufferGeometry();
  pg.setAttribute('position', new T.BufferAttribute(pos, 3)); pg.setAttribute('aShell', new T.BufferAttribute(aShell, 3));
  pg.setAttribute('aTarget', new T.BufferAttribute(aTarget, 3)); pg.setAttribute('aSeed', new T.BufferAttribute(aSeed, 4));
  var NOISE = 'vec3 hash3(float n){return fract(sin(vec3(n,n+1.7,n+3.1))*43758.5453);}';
  var pMat = new T.ShaderMaterial({
    uniforms: uni, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: [
      'attribute vec3 aShell,aTarget;attribute vec4 aSeed;uniform float uT,uIn,uBurst,uSettle,uPR,uSize;varying vec3 vC;varying float vA;', NOISE,
      'mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}',
      'void main(){',
      ' float r0=14.+aSeed.x*26.;',
      ' float a=clamp(uIn*(.65+aSeed.z*.55),0.,1.);float e=a*a*(3.-2.*a);',
      ' float r=mix(r0,.12+aSeed.y*.5,e);',
      ' vec3 p=aShell*r; p.xz=rot(e*(5.+aSeed.w*7.)+uT*.15)*p.xz; p.y*=mix(1.,.18,e);',
      ' float burst=step(0.,uBurst);',
      ' float tb=max(uBurst,0.); float spd=8.+aSeed.x*34.;',
      ' float dist=spd*(1.-exp(-tb*(1.6+aSeed.y)));',
      ' vec3 bd=normalize(aShell+.35*(aSeed.yzw-.5)); vec3 pb=bd*dist; pb.y*=.55+aSeed.z*.6;',
      ' p=mix(p,pb,burst);',
      ' float s=clamp(uSettle*(.55+aSeed.y*.75)-aSeed.w*.15,0.,1.); s=s*s*(3.-2.*s);',
      ' vec3 tg=aTarget; tg.xz=rot(uT*.02)*tg.xz;',
      ' p=mix(p,tg,s);',
      ' p+=.06*s*vec3(sin(uT*.7+aSeed.x*30.),cos(uT*.5+aSeed.y*30.),sin(uT*.6+aSeed.z*30.));',
      ' vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;',
      ' float heat=burst*exp(-tb*1.3);',
      ' vec3 cold=mix(vec3(.43,.61,.92),vec3(.62,.89,1.),aSeed.z); cold=mix(cold,vec3(1.),step(.93,aSeed.x));',
      ' vec3 pre=mix(vec3(.55,.66,1.),vec3(1.,.95,.85),e);',
      ' vC=mix(mix(pre,cold,burst),vec3(1.,.97,.9),heat);',
      ' vA=mix(.35+e*.65,.55+.45*aSeed.y,burst)*(1.+heat*1.5);',
      ' gl_PointSize=uSize*(.55+aSeed.z*1.1+heat*1.5)*uPR*min(55./max(-mv.z,1.),7.);',
      '}'].join('\n'),
    fragmentShader: 'varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);a=pow(a,1.7);gl_FragColor=vec4(vC*a*vA,1.);}'
  });
  var cloud = new T.Points(pg, pMat); cloud.frustumCulled = false; scene.add(cloud);

  /* ---------- connections between nodes + luminous node structures ---------- */
  var universe = new T.Group(); scene.add(universe);
  var uLinks = { value: 0 };
  (function () {
    var lp = [], la = [];
    nodes.forEach(function (a, i) {
      var d = nodes.map(function (b, j) { return { j: j, d: a.distanceTo(b) }; }).sort(function (x, y) { return x.d - y.d; });
      for (var k = 1; k <= 3; k++) { var b = nodes[d[k].j]; lp.push(a.x, a.y, a.z, b.x, b.y, b.z); var s = Math.random(); la.push(0, s, 1, s); }
    });
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(lp, 3)); g.setAttribute('aL', new T.Float32BufferAttribute(la, 2));
    var m = new T.ShaderMaterial({ uniforms: { uLinks: uLinks, uT: uni.uT }, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      vertexShader: 'attribute vec2 aL;varying vec2 vL;void main(){vL=aL;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform float uLinks,uT;varying vec2 vL;void main(){float grow=step(vL.x,uLinks*1.4-vL.y*.4);float pulse=smoothstep(.06,0.,abs(fract(uT*.35+vL.y)-vL.x));gl_FragColor=vec4(vec3(.45,.65,1.)*(.32+pulse*1.1)*grow*uLinks,1.);}' });
    universe.add(new T.LineSegments(g, m));
    // octahedral node frames
    var op = [], oc = [], oct = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], E = [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [4, 3], [3, 5], [5, 2]];
    nodes.forEach(function (n) { var s = .35 + Math.random() * .5; E.forEach(function (e) { [e[0], e[1]].forEach(function (vi) { var v = oct[vi]; op.push(n.x + v[0] * s, n.y + v[1] * s, n.z + v[2] * s); oc.push(n.x, n.y, n.z); }); }); });
    var og = new T.BufferGeometry(); og.setAttribute('position', new T.Float32BufferAttribute(op, 3)); og.setAttribute('aC', new T.Float32BufferAttribute(oc, 3));
    var om = new T.ShaderMaterial({ uniforms: { uLinks: uLinks, uT: uni.uT }, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      vertexShader: 'attribute vec3 aC;uniform float uLinks,uT;void main(){vec3 p=aC+(position-aC)*uLinks*(1.+.12*sin(uT*2.+aC.x));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
      fragmentShader: 'uniform float uLinks;void main(){gl_FragColor=vec4(vec3(.7,.85,1.)*.75*uLinks,1.);}' });
    universe.add(new T.LineSegments(og, om));
  })();

  /* ---------- detonation streaks ---------- */
  var uStreak = { value: -1 };
  (function () {
    var S = mob ? 260 : 700, p = [], a = [];
    for (var i = 0; i < S; i++) { var u = Math.random() * 2 - 1, th = Math.random() * 6.283, q = Math.sqrt(1 - u * u), dx = q * Math.cos(th), dy = u * .6, dz = q * Math.sin(th), sp = .5 + Math.random(); p.push(dx, dy, dz, dx, dy, dz); a.push(0, sp, 1, sp); }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('aE', new T.Float32BufferAttribute(a, 2));
    var m = new T.ShaderMaterial({ uniforms: { uS: uStreak }, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      vertexShader: 'attribute vec2 aE;uniform float uS;varying float vF;void main(){float t=max(uS,0.);float d=aE.y*40.*(1.-exp(-t*2.4));float r=mix(d*.55,d,aE.x);vF=step(0.,uS)*exp(-t*1.6)*mix(.15,1.,aE.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(position*r,1.);}',
      fragmentShader: 'varying float vF;void main(){gl_FragColor=vec4(vec3(.8,.9,1.)*vF,1.);}' });
    var l = new T.LineSegments(g, m); l.frustumCulled = false; scene.add(l);
  })();

  /* ---------- the point of energy ---------- */
  var uEnergy = { value: 0 };
  var core = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({
    uniforms: { uE: uEnergy, uT: uni.uT }, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: 'varying vec2 vU;void main(){vU=uv-.5;vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);mv.xy+=position.xy*18.;gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform float uE,uT;varying vec2 vU;float h(float n){return fract(sin(n)*43758.5453);}float n1(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}void main(){float r=length(vU);float a=atan(vU.y,vU.x);float rays=pow(n1(a*7.+uT*1.3)*n1(a*13.-uT*.9),2.)*.9;float c=.006*uE/(r*r+.0006);float glow=uE*.35*exp(-r*9.);float ray=uE*rays*exp(-r*(6.-uE*2.5))*.6;vec3 col=vec3(.75,.85,1.)*(glow+ray)+vec3(1.,.97,.92)*c;gl_FragColor=vec4(col*smoothstep(.5,.3,r),1.);}'
  }));
  core.frustumCulled = false; scene.add(core);

  /* ---------- post-processing: lensing, shockwave, aberration, light shafts, grade ---------- */
  var post = { tS: { value: rt.texture }, uAsp: { value: W / H }, uPinch: { value: 0 }, uShockR: { value: -1 }, uShockA: { value: 0 }, uFlash: { value: 0 }, uCA: { value: .2 }, uRays: { value: 0 }, uT: uni.uT, uRes: { value: new T.Vector2(W, H) } };
  var TAPS = mob ? 8 : 16;
  var quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: post, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: [
      '#define TAPS ' + TAPS,
      'uniform sampler2D tS;uniform float uAsp,uPinch,uShockR,uShockA,uFlash,uCA,uRays,uT;uniform vec2 uRes;varying vec2 vUv;',
      'float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}',
      'void main(){',
      ' vec2 d=vUv-.5; d.x*=uAsp; float r=length(d)+1e-5; vec2 n=d/r; n.x/=uAsp;',
      ' vec2 uv=vUv;',
      ' uv-=n*uPinch*.012/(r+.05)*smoothstep(.7,.0,r);',
      ' float ring=uShockA*exp(-pow((r-uShockR)*14.,2.));',
      ' uv-=n*ring*.045;',
      ' float ca=(uCA+ring*6.)*.0035*r;',
      ' vec3 col=vec3(texture2D(tS,uv+n*ca).r,texture2D(tS,uv).g,texture2D(tS,uv-n*ca).b);',
      ' if(uRays>.001){vec3 acc=vec3(0.);vec2 st=(vec2(.5)-uv)/float(TAPS)*.9;vec2 sp=uv;float w=1.;float ws=0.;for(int i=0;i<TAPS;i++){sp+=st;acc+=texture2D(tS,sp).rgb*w;ws+=w;w*=.9;}col+=acc/ws*uRays;}',
      ' col+=ring*vec3(.45,.65,1.)*.5;',
      ' col=1.-exp(-col*1.25);',
      ' col+=uFlash*vec3(.92,.95,1.);',
      ' col*=smoothstep(1.25,.2,r);',
      ' col+=(hash(vUv*uRes+fract(uT))-.5)*.04;',
      ' gl_FragColor=vec4(col,1.);',
      '}'].join('\n') }));
  var postScene = new T.Scene(), postCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); postScene.add(quad);

  function resize() { W = innerWidth; H = innerHeight; renderer.setSize(W, H, false); rt.setSize(W * PR, H * PR); cam.aspect = W / H; cam.updateProjectionMatrix(); post.uAsp.value = W / H; post.uRes.value.set(W, H); }
  addEventListener('resize', resize);

  /* ---------- choreography ---------- */
  var DUR = 8.2, t0 = performance.now(), last = t0, fpsN = 0, fpsT = 0, degraded = false;
  function sm(a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  var TB = 3.35; // detonation
  var flags = {};
  function once(k, t, f) { if (!flags[k] && t >= 0) { flags[k] = 1; f(); } }
  var bar = ov.querySelector('.gx-meta b');
  function frame(now) {
    if (finished) return;
    var t = (now - t0) / 1000, dt = Math.min(.05, (now - last) / 1000); last = now;
    // adaptive quality: if the first second runs slowly, drop resolution
    if (!degraded && t > .4 && t < 1.6) { fpsN++; fpsT += dt; if (t > 1.5 && fpsN / fpsT < 32) { degraded = true; PR = Math.max(.6, PR * .6); renderer.setPixelRatio(PR); uni.uPR.value = PR; resize(); } }
    uni.uT.value = t;
    // 1-3 gather
    uni.uIn.value = sm(.3, TB, t);
    uEnergy.value = sm(.5, TB - .2, t) * (1 + .15 * Math.sin(t * 23)) * (t < TB ? 1 : Math.max(0, 1 - (t - TB) * 3));
    post.uPinch.value = sm(1, TB, t) * (t < TB ? 1 : Math.max(0, 1 - (t - TB) * 4)) * 1.6;
    post.uRays.value = sm(1.2, TB, t) * .9 * (t < TB ? 1 : Math.exp(-(t - TB) * 2.2)) + (t > TB ? .5 * Math.exp(-(t - TB) * 1.8) : 0);
    post.uCA.value = .2 + sm(2, TB, t) * 1.2 + (t > TB ? 1.5 * Math.exp(-(t - TB) * 2.5) : 0);
    // 4-6 detonation, shockwave, debris
    uni.uBurst.value = t >= TB ? t - TB : -1; uStreak.value = uni.uBurst.value;
    post.uFlash.value = t >= TB ? Math.exp(-(t - TB) * 5.5) * .95 : sm(TB - .25, TB, t) * .3;
    if (t >= TB) { var st = t - TB; post.uShockR.value = st * .85; post.uShockA.value = Math.max(0, 1 - st / 1.4); } else post.uShockA.value = 0;
    // 7 universe
    uni.uSettle.value = sm(TB + .7, TB + 3.2, t);
    uLinks.value = sm(TB + 1.9, TB + 3.6, t);
    // camera: approach, shake, recoil, then pull back and orbit
    var shake = sm(1.5, TB, t) * (t < TB ? .25 : 0) + (t >= TB ? .9 * Math.exp(-(t - TB) * 4) : 0);
    var z = t < TB ? 34 - sm(0, TB, t) * 12 : 22 + sm(TB, TB + .25, t) * 6 + sm(TB + .4, DUR, t) * 10;
    var orbitA = sm(TB + .4, DUR + 1, t) * .9;
    cam.position.set(Math.sin(orbitA) * z * .35 + (Math.random() - .5) * shake, sm(TB + .4, DUR, t) * 7 + (Math.random() - .5) * shake, Math.cos(orbitA) * z);
    cam.lookAt(0, 0, 0);
    universe.rotation.y = t * .02;
    // 8-9 brand + headline
    once('b', t - (TB + 2.4), function () { ov.classList.add('b'); });
    once('h1', t - (TB + 3.0), function () { ov.classList.add('h1'); });
    once('h2', t - (TB + 3.6), function () { ov.classList.add('h2'); });
    bar.style.transform = ''; ov.querySelector('.gx-meta i').style.setProperty('--p', Math.min(1, t / (DUR + 1.4)).toFixed(3));
    // 10 hand-off
    if (t >= DUR + 1.4) { end(); return; }
    renderer.setRenderTarget(rt); renderer.render(scene, cam);
    renderer.setRenderTarget(null); renderer.render(postScene, postCam);
    requestAnimationFrame(frame);
  }
  function end(fast) {
    if (finished) return; finished = true;
    skip.classList.add('gone');
    ov.classList.add('out');
    document.documentElement.style.overflow = '';
    G.active = false; window.__genesisActive = false;
    doneCbs.forEach(function (f) { try { f(); } catch (e) {} }); doneCbs = [];
    setTimeout(function () {
      try { renderer.dispose(); rt.dispose(); var ext = gl.getExtension('WEBGL_lose_context'); if (ext) ext.loseContext(); } catch (e) {}
      ov.remove(); skip.remove(); css.remove();
    }, fast ? 700 : 1400);
  }
  skip.addEventListener('click', function () { end(true); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') end(true); });
  // safety: never hold the page longer than 14s, even on a stalled GPU
  setTimeout(function () { end(true); }, 14000);
  requestAnimationFrame(frame);
  G.replay = function () { try { sessionStorage.removeItem('tgGenesis'); } catch (e) {} location.href = location.pathname + '?intro'; };
})();
