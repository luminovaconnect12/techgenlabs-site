/* TechGen Labs: cinematic hero prototypes, shared engine.
   HDR render target -> bloom chain (dual-filter) -> composite (shockwave refraction, zoom blur,
   chromatic aberration, god rays, ACES tonemap, flash, vignette, grain).
   Also: camera shake, timeline, adaptive resolution, skip/replay/reduced-motion UI, perf HUD,
   the TechGen star mark geometry and its forged-metal / glass material. */
(function () {
  'use strict';
  var T = window.THREE;

  /* ------------------------------------------------------------------ GLSL */
  var NOISE = [
    'vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}',
    'vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}',
    'vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}',
    'vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}',
    'float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);',
    'vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;',
    'vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;',
    'i=mod289(i);vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));',
    'float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);',
    'vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);',
    'vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;',
    'vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);',
    'vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;',
    'vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;',
    'return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}',
    'float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*snoise(p);p=p*2.03+17.1;a*=.5;}return s;}',
    'float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
    'float hash31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}',
    'vec3 rotA(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.-c);}',
    'vec3 blackbody(float t){t=clamp(t,0.,1.);vec3 c=mix(vec3(.9,.08,.01),vec3(1.,.42,.06),smoothstep(0.,.45,t));c=mix(c,vec3(1.,.82,.55),smoothstep(.4,.8,t));return mix(c,vec3(1.,.97,.92),smoothstep(.78,1.,t));}'
  ].join('\n');

  /* procedural studio environment for reflections: soft boxes + a moving sweep strip + accent strip */
  var ENV = [
    'uniform float uSweep;uniform vec3 uAccent;uniform vec3 uEnvTint;uniform float uEnvBoost;',
    'vec3 envMap(vec3 r){',
    ' vec3 c=mix(vec3(.004,.005,.008),vec3(.03,.035,.05),smoothstep(-.3,.7,r.y))+uEnvTint*(.5+.5*r.y);',
    ' c+=vec3(2.2)*exp(-pow((r.y-.62)*7.,2.))*smoothstep(-.9,.2,-abs(r.x));',          /* overhead softbox */
    ' c+=vec3(1.6,1.7,1.9)*exp(-pow((r.x-.78)*9.,2.))*smoothstep(-.5,.4,r.y+.2);',      /* right strip */
    ' c+=uAccent*2.4*exp(-pow((r.x+.72)*7.,2.))*smoothstep(-.6,.5,-r.y+.3);',            /* accent strip, left-low */
    ' c+=vec3(5.)*exp(-pow((dot(r,normalize(vec3(.8,.35,.45)))-uSweep)*16.,2.));',        /* travelling sweep */
    ' return c*uEnvBoost;}'
  ].join('\n');

  var QUAD_VS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';

  /* ------------------------------------------------------------------ helpers */
  var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  var seg = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };
  var E = {
    o2: function (x) { return 1 - (1 - x) * (1 - x); },
    o3: function (x) { return 1 - Math.pow(1 - x, 3); },
    o5: function (x) { return 1 - Math.pow(1 - x, 5); },
    i2: function (x) { return x * x; },
    i3: function (x) { return x * x * x; },
    io2: function (x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; },
    io3: function (x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; },
    expo: function (x) { return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x); },
    sm: function (x) { return x * x * (3 - 2 * x); }
  };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  /* ------------------------------------------------------------------ star mark geometry (the original TechGen 3D mark) */
  function starGeometry(scale, depth) {
    var s = new T.Shape(), R = 1.35, r = .34;
    for (var i = 0; i < 8; i++) { var a = Math.PI / 4 * i - Math.PI / 2, rad = i % 2 === 0 ? R : r, x = Math.cos(a) * rad, y = Math.sin(a) * rad; if (i === 0) s.moveTo(x, y); else s.lineTo(x, y); }
    s.closePath();
    var g = new T.ExtrudeGeometry(s, { depth: depth || .7, bevelEnabled: true, bevelThickness: .18, bevelSize: .16, bevelSegments: 5, steps: 1, curveSegments: 1 });
    g.center(); if (g.index) g = g.toNonIndexed();
    g.scale(scale, scale, scale);
    g.computeVertexNormals();
    var pos = g.attributes.position.array, n = pos.length / 9, cen = new Float32Array(pos.length), rnd = new Float32Array(n * 3 * 4);
    for (var t = 0; t < n; t++) {
      var o = t * 9, cx = (pos[o] + pos[o + 3] + pos[o + 6]) / 3, cy = (pos[o + 1] + pos[o + 4] + pos[o + 7]) / 3, cz = (pos[o + 2] + pos[o + 5] + pos[o + 8]) / 3;
      var r1 = Math.random(), r2 = Math.random(), r3 = Math.random(), r4 = Math.random();
      for (var k = 0; k < 3; k++) { cen[o + k * 3] = cx; cen[o + k * 3 + 1] = cy; cen[o + k * 3 + 2] = cz; var q = (t * 3 + k) * 4; rnd[q] = r1; rnd[q + 1] = r2; rnd[q + 2] = r3; rnd[q + 3] = r4; }
    }
    g.setAttribute('aCen', new T.BufferAttribute(cen, 3));
    g.setAttribute('aRnd', new T.BufferAttribute(rnd, 4));
    return g;
  }

  /* forged metal (uGlass=0) or crystal glass (uGlass=1) with heat, seams, shatter and a light sweep */
  function markMaterial(opt) {
    opt = opt || {};
    var u = {
      uTime: { value: 0 }, uHeat: { value: 0 }, uSeam: { value: 0 }, uShatter: { value: 0 }, uSweep: { value: -2 },
      uAccent: { value: new T.Color(opt.accent || 0x6f9ceb) }, uEnvTint: { value: new T.Color(0, 0, 0) }, uEnvBoost: { value: 1 },
      uGlass: { value: opt.glass ? 1 : 0 }, uKey: { value: new T.Vector3(-.5, .7, .6).normalize() }, uFire: { value: 0 }, uAlpha: { value: 1 },
      uNoiseScale: { value: opt.noiseScale || .55 }
    };
    return new T.ShaderMaterial({
      uniforms: u, transparent: !!opt.glass, depthWrite: !opt.glass, side: opt.glass ? T.DoubleSide : T.FrontSide,
      extensions: { derivatives: true },
      vertexShader: [
        'attribute vec3 aCen;attribute vec4 aRnd;uniform float uShatter,uTime;varying vec3 vW,vN,vO;',
        'vec3 rotA(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.-c);}',
        'void main(){vec3 p=position,n=normal;',
        ' if(uShatter>0.001){vec3 ax=normalize(aRnd.xyz-.5+1e-4);float e=uShatter;float a=e*(2.+aRnd.w*7.);',
        '  vec3 lp=rotA(p-aCen,ax,a);n=rotA(n,ax,a);vec3 dir=normalize(aCen+vec3(0.,0.,.001)+(aRnd.xyz-.5)*.6);',
        '  p=aCen+lp+dir*e*(1.5+aRnd.w*5.)*length(aCen+.4);}',
        ' vO=position;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*viewMatrix*w;}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uHeat,uSeam,uTime,uGlass,uFire,uAlpha,uNoiseScale;uniform vec3 uKey;varying vec3 vW,vN,vO;',
        NOISE, ENV,
        'void main(){',
        ' vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(cameraPosition-vW);vec3 R=reflect(-V,N);',
        ' float ndv=clamp(dot(N,V),0.,1.);float F=.04+.96*pow(1.-ndv,5.);',
        ' float n1=fbm(vO*uNoiseScale*2.+vec3(0.,0.,uTime*.05));',
        ' float seam=1.-smoothstep(0.,.045,abs(n1));',                                   /* crack lines on the iso-contour */
        ' float seam2=1.-smoothstep(0.,.03,abs(fbm(vO*uNoiseScale*4.3+5.)));',
        ' float cracks=max(seam,seam2*.6);',
        ' vec3 env=envMap(R);',
        ' vec3 base=vec3(.62,.66,.74);',
        ' float rough=.18+.25*smoothstep(-.3,.6,fbm(vO*3.1+9.));',                        /* brushed variation */
        ' vec3 col=env*mix(base*(1.-rough*.4),vec3(1.),F);',
        ' col+=base*.08*max(dot(N,uKey),0.);',
        /* forging heat: body glow + cracks that stay hot the longest */
        ' float body=clamp(uHeat*1.35-.35+n1*.35,0.,1.);',
        ' float crackHeat=clamp(uHeat*2.2,0.,1.)*cracks;',
        ' float tt=max(body,crackHeat*.95);',
        ' col=mix(col,col*.25,smoothstep(.15,.6,body));',
        ' col+=blackbody(tt)*(pow(tt,1.8)*7.)*(.6+.4*fbm(vO*5.+uTime*.6));',
        ' col+=uAccent*cracks*uSeam*(2.2+1.4*sin(uTime*2.+vO.x*3.));',
        ' col+=vec3(1.,.55,.2)*uFire*(.3+F);',
        ' float a=1.;',
        ' if(uGlass>.5){',
        '  float film=fract(dot(N,V)*2.1+n1*.3);vec3 irid=.5+.5*cos(6.2831*(film+vec3(0.,.33,.67)));',
        '  vec3 inner=mix(uAccent,vec3(.9,.95,1.),.35)*(1.2*pow(1.-ndv,2.)+.25);',
        '  col=env*(.25+F*1.6)+irid*F*1.4+inner+uAccent*cracks*uSeam*3.;',
        '  float edge=fwidth(ndv)*4.;col+=vec3(.8,.9,1.)*smoothstep(.0,1.,edge)*.6;',
        '  a=clamp(.32+F*.8+cracks*uSeam*.3,0.,1.);',
        ' }',
        ' gl_FragColor=vec4(col,a*uAlpha);}'
      ].join('\n')
    });
  }

  /* ------------------------------------------------------------------ engine */
  function FX(o) {
    var self = this; window.__fx = this;
    o = o || {};
    var q = new URLSearchParams(location.search);
    this.mob = Math.min(innerWidth, innerHeight) < 700 || matchMedia('(pointer:coarse)').matches;
    this.sysRM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.rm = q.has('rm') ? q.get('rm') !== '0' : false; /* gentle mode: explicit choice (toggle or ?rm=1) */
    this.gentle = this.rm;
    this.showPerf = q.has('perf');
    this.revealAt = o.revealAt || 9;
    this.endAt = o.endAt || 12;
    this.cv = o.canvas;
    var r;
    try {
      r = this.renderer = new T.WebGLRenderer({ canvas: this.cv, antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance' });
    } catch (e) { this.fail = true; document.documentElement.classList.add('nogl'); return; }
    r.setClearColor(0x000000, 1);
    r.autoClear = true; r.info.autoReset = false;
    this.gl2 = r.capabilities.isWebGL2;
    this.ftype = this.gl2 ? T.HalfFloatType : T.UnsignedByteType;
    this.maxPR = Math.min(devicePixelRatio || 1, this.mob ? 1.5 : 1.6);
    this.minPR = this.mob ? .6 : .7;
    this.pr = Math.min(this.maxPR, this.mob ? 1.15 : 1.25);
    this.scale = 1;
    this.scene = new T.Scene();
    this.host = o.host || null;
    this.W = function () { return self.host ? Math.max(1, self.host.clientWidth) : innerWidth; };
    this.H = function () { return self.host ? Math.max(1, self.host.clientHeight) : innerHeight; };
    this.visible = true;
    this.cam = new T.PerspectiveCamera(o.fov || 50, this.W() / this.H(), .05, 2000);
    this.pre = null;          /* optional extra pass, called with renderer before the main render */
    this.update = function () {};
    this.t = 0; this.playing = o.autoplay !== false; this.speed = 1;
    this.shakeAmt = 0; this.shakeT = 0;

    /* post uniforms */
    this.post = {
      tS: { value: null }, tB: { value: null }, uRes: { value: new T.Vector2(1, 1) }, uT: { value: 0 },
      uExp: { value: 1 }, uBloom: { value: .9 }, uCA: { value: .0015 }, uVig: { value: .9 }, uGrain: { value: .045 }, uFade: { value: 0 }, uSat: { value: 1 },
      uShock: { value: new T.Vector4(.5, .5, 0, 0) }, uShock2: { value: new T.Vector4(.5, .5, 0, 0) }, uFlash: { value: new T.Vector3(0, 0, 0) },
      uRays: { value: new T.Vector3(.5, .5, 0) }, uWarp: { value: 0 }, uWarpC: { value: new T.Vector2(.5, .5) }, uLift: { value: new T.Vector3(0, 0, 0) }
    };
    this.bloomTh = { value: 1.0 };

    var quadGeo = new T.PlaneBufferGeometry(2, 2);
    this.pScene = new T.Scene(); this.pCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new T.Mesh(quadGeo, null); this.quad.frustumCulled = false; this.pScene.add(this.quad);

    this.mBright = new T.ShaderMaterial({ uniforms: { t: { value: null }, uTh: this.bloomTh }, vertexShader: QUAD_VS, depthTest: false, depthWrite: false,
      fragmentShader: 'uniform sampler2D t;uniform float uTh;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb;float l=max(c.r,max(c.g,c.b));float k=smoothstep(uTh,uTh+1.2,l);gl_FragColor=vec4(min(c*k,vec3(5.)),1.);}' });
    this.mDown = new T.ShaderMaterial({ uniforms: { t: { value: null }, uTx: { value: new T.Vector2() } }, vertexShader: QUAD_VS, depthTest: false, depthWrite: false,
      fragmentShader: 'uniform sampler2D t;uniform vec2 uTx;varying vec2 vUv;void main(){vec2 o=uTx;vec3 c=texture2D(t,vUv).rgb*4.;c+=texture2D(t,vUv+vec2(-o.x,-o.y)).rgb+texture2D(t,vUv+vec2(o.x,-o.y)).rgb+texture2D(t,vUv+vec2(-o.x,o.y)).rgb+texture2D(t,vUv+vec2(o.x,o.y)).rgb;gl_FragColor=vec4(c/8.,1.);}' });
    this.mUp = new T.ShaderMaterial({ uniforms: { t: { value: null }, tC: { value: null }, uTx: { value: new T.Vector2() } }, vertexShader: QUAD_VS, depthTest: false, depthWrite: false,
      fragmentShader: 'uniform sampler2D t,tC;uniform vec2 uTx;varying vec2 vUv;void main(){vec2 o=uTx;vec3 c=texture2D(t,vUv+vec2(-o.x*2.,0.)).rgb+texture2D(t,vUv+vec2(o.x*2.,0.)).rgb+texture2D(t,vUv+vec2(0.,-o.y*2.)).rgb+texture2D(t,vUv+vec2(0.,o.y*2.)).rgb;c+=(texture2D(t,vUv+vec2(-o.x,o.y)).rgb+texture2D(t,vUv+vec2(o.x,o.y)).rgb+texture2D(t,vUv+vec2(-o.x,-o.y)).rgb+texture2D(t,vUv+vec2(o.x,-o.y)).rgb)*2.;gl_FragColor=vec4(c/12.+texture2D(tC,vUv).rgb,1.);}' });
    this.mComp = new T.ShaderMaterial({ uniforms: this.post, vertexShader: QUAD_VS, depthTest: false, depthWrite: false,
      fragmentShader: [
        'uniform sampler2D tS,tB;uniform vec2 uRes,uWarpC;uniform float uT,uExp,uBloom,uCA,uVig,uGrain,uFade,uSat,uWarp;',
        'uniform vec4 uShock,uShock2;uniform vec3 uFlash,uRays,uLift;varying vec2 vUv;',
        'vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}',
        'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
        'vec2 shock(vec2 uv,vec4 s,float asp){vec2 d=uv-s.xy;d.x*=asp;float l=length(d)+1e-5;float b=l-s.z;float k=exp(-b*b*260.)*s.w;vec2 dir=d/l;dir.x/=asp;return uv-dir*k*.045;}',
        'void main(){float asp=uRes.x/uRes.y;vec2 uv=vUv;',
        ' uv=shock(uv,uShock,asp);uv=shock(uv,uShock2,asp);',
        ' vec2 cd=uv-.5;float ca=uCA*(.4+dot(cd,cd)*3.);',
        ' vec3 col=vec3(texture2D(tS,uv+cd*ca).r,texture2D(tS,uv).g,texture2D(tS,uv-cd*ca).b);',
        ' vec3 b=texture2D(tB,uv).rgb;',
        ' if(uWarp>.001){vec3 acc=vec3(0.);vec3 ab=vec3(0.);for(int i=1;i<=10;i++){float k=1.-uWarp*float(i)*.028;vec2 p=(uv-uWarpC)*k+uWarpC;acc+=texture2D(tS,p).rgb;ab+=texture2D(tB,p).rgb;}col=mix(col,acc/10.,clamp(uWarp*1.4,0.,.9));b=mix(b,ab/10.,clamp(uWarp*1.4,0.,.9));}',
        ' if(uRays.z>.001){vec2 st=(uv-uRays.xy)/24.;vec2 p=uv;vec3 acc=vec3(0.);float w=1.;for(int i=0;i<24;i++){p-=st;acc+=texture2D(tB,p).rgb*w;w*=.94;}b+=acc/24.*uRays.z;}',
        ' col+=b*uBloom;col*=uExp;col=aces(col);',
        ' col=pow(col,vec3(1./2.2));',
        ' col+=uLift;col+=uFlash;',
        ' float l=dot(col,vec3(.2126,.7152,.0722));col=mix(vec3(l),col,uSat);',
        ' vec2 vv=vUv-.5;vv.x*=mix(1.,asp,.5);col*=clamp(1.-uVig*dot(vv,vv)*1.6,0.,1.);',
        ' col+=(h(vUv*uRes+fract(uT*7.)*91.)-.5)*uGrain;',
        ' col*=1.-uFade;gl_FragColor=vec4(col,1.);}'
      ].join('\n') });

    this._rts = null;
    this.resize = function () {
      var w = self.W(), h = self.H();
      r.setPixelRatio(self.pr);
      r.setSize(w, h, !self.host);
      self.cam.aspect = w / h; self.cam.updateProjectionMatrix();
      var W = Math.max(2, Math.floor(w * self.pr * self.scale)), H = Math.max(2, Math.floor(h * self.pr * self.scale));
      if (self._rts) { self._rts.main.dispose(); self._rts.down.forEach(function (x) { x.dispose(); }); self._rts.up.forEach(function (x) { x.dispose(); }); }
      var mk = function (a, b, d) { return new T.WebGLRenderTarget(a, b, { minFilter: T.LinearFilter, magFilter: T.LinearFilter, format: T.RGBAFormat, type: self.ftype, depthBuffer: !!d, stencilBuffer: false }); };
      var L = self.mob ? 5 : 6, down = [], up = [], bw = W >> 1, bh = H >> 1;
      for (var i = 0; i < L; i++) { down.push(mk(Math.max(2, bw), Math.max(2, bh))); if (i < L - 1) up.push(mk(Math.max(2, bw), Math.max(2, bh))); bw >>= 1; bh >>= 1; }
      self._rts = { main: mk(W, H, true), down: down, up: up };
      self.post.uRes.value.set(W, H);
      if (self.onResize) self.onResize(w, h);
    };
    this._pass = function (mat, target) { self.quad.material = mat; r.setRenderTarget(target); r.render(self.pScene, self.pCam); };
    this.render = function () {
      var R = self._rts;
      if (self.pre) self.pre(r);
      r.setRenderTarget(R.main); r.render(self.scene, self.cam);
      self.mBright.uniforms.t.value = R.main.texture; self._pass(self.mBright, R.down[0]);
      for (var i = 1; i < R.down.length; i++) { self.mDown.uniforms.t.value = R.down[i - 1].texture; self.mDown.uniforms.uTx.value.set(1 / R.down[i - 1].width, 1 / R.down[i - 1].height); self._pass(self.mDown, R.down[i]); }
      var low = R.down[R.down.length - 1];
      for (var j = R.up.length - 1; j >= 0; j--) { self.mUp.uniforms.t.value = low.texture; self.mUp.uniforms.tC.value = R.down[j].texture; self.mUp.uniforms.uTx.value.set(1 / low.width, 1 / low.height); self._pass(self.mUp, R.up[j]); low = R.up[j]; }
      self.post.tS.value = R.main.texture; self.post.tB.value = low.texture;
      self._pass(self.mComp, null);
    };

    /* projection helper: world -> uv */
    var _v = new T.Vector3();
    this.toUV = function (p, out) { _v.copy(p).project(self.cam); out = out || { x: 0, y: 0, z: 0 }; out.x = _v.x * .5 + .5; out.y = _v.y * .5 + .5; out.z = _v.z; return out; };
    this.shake = function (a) { if (self.gentle) return; self.shakeAmt = Math.max(self.shakeAmt, a); };
    this.flash = function (amt, col) { /* returns a value the caller can feed into uFlash; gentle mode caps it */ return self.gentle ? Math.min(amt, .18) : amt; };

    /* pointer */
    this.ptr = { x: 0, y: 0, sx: 0, sy: 0, down: false, downT: 0 };
    addEventListener('pointermove', function (e) { self.ptr.x = e.clientX / innerWidth * 2 - 1; self.ptr.y = -(e.clientY / innerHeight * 2 - 1); }, { passive: true });

    /* adaptive resolution */
    var acc = 0, frames = 0, lastAdj = 0;
    this._adapt = function (dt, now) {
      acc += dt; frames++;
      if (acc > .75) {
        var ms = acc / frames * 1000; self.fps = frames / acc; self.ms = ms; acc = 0; frames = 0;
        if (now - lastAdj > 1200) {
          if (ms > 26 && self.pr > self.minPR) { self.pr = Math.max(self.minPR, self.pr - .15); self.resize(); lastAdj = now; }
          else if (ms < 13 && self.pr < self.maxPR) { self.pr = Math.min(self.maxPR, self.pr + .1); self.resize(); lastAdj = now; }
        }
      }
    };

    /* main loop */
    var last = performance.now(), base = new T.Vector3(), baseQ = new T.Quaternion();
    this.frameCount = 0; this.msHist = [];
    function loop(now) {
      requestAnimationFrame(loop);
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      if (document.hidden || !self.visible) { last = now; return; }
      if (self.playing) self.t += dt * self.speed;
      self.ptr.sx += (self.ptr.x - self.ptr.sx) * Math.min(1, dt * 3); self.ptr.sy += (self.ptr.y - self.ptr.sy) * Math.min(1, dt * 3);
      self.post.uT.value = now / 1000;
      var t0 = performance.now();
      self.update(self.t, dt, now / 1000);
      /* shake on top of the authored camera */
      base.copy(self.cam.position); baseQ.copy(self.cam.quaternion);
      if (self.shakeAmt > .002) {
        self.shakeT += dt; var a = self.shakeAmt;
        self.cam.position.x += (Math.sin(self.shakeT * 61.) + Math.sin(self.shakeT * 37.3)) * .5 * a * .35;
        self.cam.position.y += (Math.sin(self.shakeT * 53.7 + 2.) + Math.sin(self.shakeT * 29.1)) * .5 * a * .35;
        self.cam.rotateZ(Math.sin(self.shakeT * 23.) * a * .012);
        self.shakeAmt *= Math.pow(.02, dt);
      }
      r.info.reset(); self.render();
      self.cam.position.copy(base); self.cam.quaternion.copy(baseQ);
      var cpu = performance.now() - t0;
      self.frameCount++;
      if (self.frameCount > 5) { self.msHist.push(dt * 1000); if (self.msHist.length > 600) self.msHist.shift(); }
      self._adapt(dt, now);
      if (self.hud && self.frameCount % 15 === 0) {
        var info = r.info.render;
        self.hud.textContent = (self.fps ? self.fps.toFixed(0) : '–') + ' fps · ' + (self.ms ? self.ms.toFixed(1) : '–') + ' ms\nJS+GPU submit ' + cpu.toFixed(1) + ' ms\nDPR ' + self.pr.toFixed(2) + ' · ' + info.calls + ' calls\n' + (info.triangles / 1000).toFixed(0) + 'k tris · ' + (info.points / 1000).toFixed(0) + 'k pts';
      }
      window.__fxStats = { fps: self.fps, ms: self.ms, pr: self.pr, calls: r.info.render.calls, tris: r.info.render.triangles, points: r.info.render.points, lines: r.info.render.lines, t: self.t };
    }
    this.start = function () {
      self.resize();
      if (self.host && 'IntersectionObserver' in window) new IntersectionObserver(function (en) { self.visible = en[0].isIntersecting; }, { threshold: 0 }).observe(self.host);
      addEventListener('resize', function () { clearTimeout(self._rz); self._rz = setTimeout(self.resize, 120); });
      requestAnimationFrame(loop);
    };
  }

  /* ------------------------------------------------------------------ UI: skip, replay, motion toggle, reveal staging */
  FX.prototype.ui = function (opt) {
    var self = this, root = document.documentElement;
    var bar = document.createElement('div'); bar.className = 'fx-ctl';
    bar.innerHTML = '<button type="button" class="fx-btn fx-skip">Skip intro</button><button type="button" class="fx-btn fx-replay" hidden>Replay</button><button type="button" class="fx-btn fx-motion" aria-pressed="false">Reduce motion</button>';
    ((opt && opt.uiHost) || document.body).appendChild(bar);
    var skip = bar.querySelector('.fx-skip'), rep = bar.querySelector('.fx-replay'), mot = bar.querySelector('.fx-motion');
    function syncMotion() { mot.setAttribute('aria-pressed', self.gentle ? 'true' : 'false'); mot.textContent = self.gentle ? 'Full motion' : 'Reduce motion'; root.classList.toggle('fx-gentle', self.gentle); }
    mot.addEventListener('click', function () { self.gentle = !self.gentle; syncMotion(); });
    syncMotion();
    if (self.sysRM && !new URLSearchParams(location.search).has('rm')) {
      var note = document.createElement('div'); note.className = 'fx-note';
      note.innerHTML = 'Your device asks for reduced motion. <button type="button">Use the calmer version</button>';
      note.querySelector('button').addEventListener('click', function () { self.gentle = true; syncMotion(); note.remove(); });
      ((opt && opt.uiHost) || document.body).appendChild(note); setTimeout(function () { note.classList.add('out'); }, 9000);
    }
    skip.addEventListener('click', function () { self.skipTo(); });
    rep.addEventListener('click', function () { self.replay(); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && self.t < self.revealAt && self.playing) self.skipTo(); if ((e.key === 'p' || e.key === 'P') && !/input|textarea|select/i.test((e.target.tagName || ''))) self.toggleHud(); });
    this.skipTo = function () {
      var p = self.post;
      p.uFade.value = 1; self.t = self.endAt; self.shakeAmt = 0; self.playing = true;
      var f = { v: 1 }, s = performance.now();
      (function k() { var x = Math.min(1, (performance.now() - s) / 700); p.uFade.value = 1 - E.o3(x); if (x < 1) requestAnimationFrame(k); })();
    };
    this.replay = function () { self.t = 0; self.playing = true; if (opt && opt.onReplay) opt.onReplay(); };
    if (self.showPerf) self.toggleHud();
    /* staged reveal classes, driven from the timeline */
    var stages = (opt && opt.stages) || [];
    var prevUpdate = null;
    this.stage = function (t) {
      for (var i = 0; i < stages.length; i++) root.classList.toggle(stages[i][0], t >= stages[i][1]);
      var revealed = t >= self.revealAt;
      skip.hidden = revealed; rep.hidden = !revealed;
    };
    /* split headline words */
    document.querySelectorAll('[data-split]').forEach(function (el) {
      var i = 0;
      el.querySelectorAll('.ln').forEach(function (ln) {
        var html = '';
        ln.childNodes.forEach(function (nd) {
          if (nd.nodeType === 3) html += nd.textContent.split(/(\s+)/).map(function (w) { return /^\s+$/.test(w) || !w ? w : '<span class="w"><span style="--i:' + (i++) + '">' + w + '</span></span>'; }).join('');
          else { var inner = nd.textContent.split(/(\s+)/).map(function (w) { return /^\s+$/.test(w) || !w ? w : '<span class="w"><span style="--i:' + (i++) + '">' + w + '</span></span>'; }).join(''); html += '<' + nd.tagName.toLowerCase() + '>' + inner + '</' + nd.tagName.toLowerCase() + '>'; }
        });
        ln.innerHTML = html;
      });
    });
  };
  FX.prototype.toggleHud = function () {
    if (this.hud) { this.hud.remove(); this.hud = null; return; }
    this.hud = document.createElement('pre'); this.hud.className = 'fx-hud'; document.body.appendChild(this.hud);
  };

  /* hold-to-detonate (an echo of the original hero's hold-to-blast) */
  FX.prototype.hold = function (el, onCharge, onFire, onRelease) {
    var self = this, timer = null, t0 = 0, raf = 0;
    function down(e) {
      if (e.target.closest('a,button')) return;
      if (self.t < self.endAt - .5) return;
      self.ptr.down = true; t0 = performance.now();
      (function k() { var c = Math.min(1, (performance.now() - t0) / 1100); onCharge(c); if (c >= 1) { onFire(); self.ptr.down = false; return; } if (self.ptr.down) raf = requestAnimationFrame(k); })();
    }
    function up() { if (!self.ptr.down) return; self.ptr.down = false; cancelAnimationFrame(raf); onRelease(); }
    el.addEventListener('pointerdown', down);
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
  };

  FX.NOISE = NOISE; FX.ENV = ENV; FX.QUAD_VS = QUAD_VS;
  FX.clamp = clamp; FX.seg = seg; FX.E = E; FX.lerp = lerp;
  FX.starGeometry = starGeometry; FX.markMaterial = markMaterial;
  /* framing: where the hero object sits on screen once the copy is visible */
  FX.frameOffset = function (cam, dist) {
    var h = 2 * dist * Math.tan(cam.fov * Math.PI / 360), w = h * cam.aspect;
    if (cam.aspect > 1.15) return { x: -w * .23, y: h * .02 };
    if (cam.aspect > .85) return { x: -w * .16, y: h * .05 };
    return { x: 0, y: -h * .2 };
  };
  window.FX = FX;
})();
