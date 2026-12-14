/* TECHGEN LABS HOMEPAGE HERO: DETONATION (chosen from three prototypes, Dec 2026)
   A gathering point of energy implodes, detonates into a fireball with a planar shockwave that sweeps past
   the camera, hot debris and sparks fly through the lens, and as the fire burns away the TechGen star is
   revealed inside it: forged, white-hot, cooling to chrome while its seams re-ignite in brand blue. */
(function () {
  'use strict';
  var T = THREE, FX = window.FX, E = FX.E, seg = FX.seg, lerp = FX.lerp, clamp = FX.clamp;
  var heroEl = document.querySelector('header.hero'), cv = document.getElementById('gl');
  if (!heroEl || !cv || !window.THREE) return;
  var fx = new FX({ canvas: cv, host: heroEl, fov: 42, revealAt: 8.7, endAt: 11.2, autoplay: false });
  if (fx.fail) return;
  document.documentElement.classList.add('dx-on');
  var mob = fx.mob, S = fx.scene, cam = fx.cam;
  var TB = 3.3;                     /* detonation time */
  var U = { uTime: { value: 0 }, uAge: { value: -1 } };
  var add = T.AdditiveBlending;

  /* ---------------- deep-space backdrop: nebula lit by the blast ---------------- */
  var sky = new T.Mesh(new T.SphereBufferGeometry(900, 48, 24), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false,
    uniforms: { uTime: U.uTime, uIllum: { value: 0 }, uAcc: { value: 0 } },
    vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: [FX.NOISE,
      'uniform float uTime,uIllum,uAcc;varying vec3 vD;',
      'void main(){vec3 d=normalize(vD);',
      ' float n=fbm(d*2.2+vec3(0.,0.,uTime*.004));float n2=fbm(d*5.1+n*.8+3.);',
      ' float neb=smoothstep(-.1,.8,n+n2*.45);',
      ' float lane=smoothstep(.15,-.25,fbm(d*3.7+11.));',
      ' vec3 c=mix(vec3(.004,.006,.014),vec3(.03,.035,.08),neb)*(1.-lane*.6);',
      ' c+=vec3(.06,.03,.09)*pow(max(n2,0.),2.)*1.2;',
      ' c+=vec3(1.,.42,.12)*neb*uIllum*.9+vec3(1.,.7,.4)*pow(neb,3.)*uIllum*.8;',
      ' c+=vec3(.25,.45,1.)*neb*uAcc*.07;',
      ' vec3 g=floor(d*420.);float s=hash31(g);float st=step(.9985,s)*(.6+.4*sin(uTime*(2.+s*5.)+s*90.));',
      ' vec3 g2=floor(d*160.);float s2=hash31(g2+7.);st+=step(.9993,s2)*2.;',
      ' c+=vec3(.8,.88,1.)*st*(1.-neb*.5);',
      ' gl_FragColor=vec4(c,1.);}'].join('\n')
  }));
  S.add(sky);

  /* ---------------- gathering filaments ---------------- */
  var gather = (function () {
    var N = mob ? 360 : 900, pos = new Float32Array(N * 6), dir = new Float32Array(N * 6), par = new Float32Array(N * 8), end = new Float32Array(N * 2);
    for (var i = 0; i < N; i++) {
      var u = Math.random() * 2 - 1, th = Math.random() * 6.283, q = Math.sqrt(1 - u * u), dx = q * Math.cos(th), dy = u * .55, dz = q * Math.sin(th);
      var P = [Math.random(), .5 + Math.random() * .9, .6 + Math.random() * 2.2, .4 + Math.random() * .8];
      for (var k = 0; k < 2; k++) { var j = i * 2 + k; dir[j * 3] = dx; dir[j * 3 + 1] = dy; dir[j * 3 + 2] = dz; par.set(P, j * 4); end[j] = k; }
    }
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('aDir', new T.BufferAttribute(dir, 3));
    g.setAttribute('aP', new T.BufferAttribute(par, 4)); g.setAttribute('aEnd', new T.BufferAttribute(end, 1));
    var m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: add, uniforms: { uTime: U.uTime, uG: { value: 0 }, uPull: { value: 1 } },
      vertexShader: ['attribute vec3 aDir;attribute vec4 aP;attribute float aEnd;uniform float uTime,uG,uPull;varying float vA;',
        'vec3 rotY(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(c*v.x+s*v.z,v.y,-s*v.x+c*v.z);}',
        'void main(){float cyc=fract(aP.x+uTime*aP.y*.22*uPull);float r=mix(26.,.35,pow(cyc,1.5));float rr=r+aEnd*aP.z*(.4+r*.08);',
        ' vec3 p=rotY(normalize(aDir),(1.-cyc)*2.4+aEnd*.05)*rr;vA=uG*aP.w*smoothstep(0.,.25,cyc)*(1.-aEnd*.95)*smoothstep(.0,.6,r);',
        ' gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}'].join('\n'),
      fragmentShader: 'varying float vA;void main(){gl_FragColor=vec4(vec3(.55,.75,1.)*vA*3.,1.);}' });
    var l = new T.LineSegments(g, m); l.frustumCulled = false; S.add(l); return m;
  })();

  /* ---------------- energy core + glow billboards ---------------- */
  var core = new T.Mesh(new T.SphereBufferGeometry(1, 48, 32), new T.ShaderMaterial({
    uniforms: { uTime: U.uTime, uI: { value: 0 } }, transparent: true, depthWrite: false, blending: add,
    vertexShader: 'varying vec3 vN,vV,vP;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vV=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: [FX.NOISE, 'uniform float uTime,uI;varying vec3 vN,vV,vP;void main(){float f=pow(1.-abs(dot(normalize(vN),vV)),2.);float n=fbm(vP*2.5+uTime*1.3);',
      'vec3 c=mix(vec3(.5,.7,1.),vec3(1.),.5+.5*n)*(1.5+f*4.+n*2.);gl_FragColor=vec4(c*uI,1.);}'].join('\n')
  }));
  S.add(core);
  function billboard(w, h, frag) {
    var m = new T.Mesh(new T.PlaneBufferGeometry(w, h), new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: add,
      uniforms: { uI: { value: 0 }, uC: { value: new T.Color(1, 1, 1) }, uTime: U.uTime },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: frag }));
    m.renderOrder = 10; m.frustumCulled = false; S.add(m); return m;
  }
  var glow = billboard(10, 10, 'uniform float uI;uniform vec3 uC;varying vec2 vUv;void main(){float d=length(vUv);float g=exp(-d*10.)*1.4+exp(-d*3.2)*.18;gl_FragColor=vec4(uC*g*uI*smoothstep(1.,.6,d),1.);}');
  var streak = billboard(60, 2.4, 'uniform float uI;uniform vec3 uC;uniform float uTime;varying vec2 vUv;void main(){float g=exp(-abs(vUv.y)*28.)*exp(-abs(vUv.x)*2.2);g+=exp(-abs(vUv.y)*60.)*exp(-abs(vUv.x)*.8)*.5;gl_FragColor=vec4(uC*g*uI,1.);}');

  /* ---------------- fireball (two displaced, dissolving layers) ---------------- */
  function fireLayer(detail, seed) {
    var g = new T.IcosahedronBufferGeometry(1, detail);
    var m = new T.ShaderMaterial({ transparent: true, depthWrite: true,
      uniforms: { uTime: U.uTime, uAge: { value: 0 }, uR: { value: 1 }, uHot: { value: 1 }, uDis: { value: 0 }, uSeed: { value: seed } },
      vertexShader: [FX.NOISE, 'uniform float uTime,uAge,uR,uSeed;varying vec3 vP,vN,vW;varying float vD;',
        'void main(){vec3 n=normalize(position);float d=fbm(n*1.6+vec3(uSeed,uAge*.45,-uAge*.3));float d2=snoise(n*4.+uAge*.8+uSeed);',
        ' float disp=d*.42+d2*.08;vD=d;vec3 p=n*uR*(1.+disp);vP=n*1.7+vec3(0.,-uAge*.35,0.)+uSeed;',
        ' vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*viewMatrix*w;}'].join('\n'),
      fragmentShader: [FX.NOISE, 'uniform float uAge,uHot,uDis,uTime;varying vec3 vP,vN,vW;varying float vD;',
        'void main(){vec3 V=normalize(cameraPosition-vW);float ndv=clamp(dot(normalize(vN),V),0.,1.);',
        ' float n=fbm(vP*1.9+vec3(0.,0.,uTime*.3));float n3=fbm(vP*4.3-uTime*.5);',
        ' float thr=uDis*1.35-.55;float k=n+n3*.25;if(k<thr)discard;',
        ' float edge=1.-smoothstep(0.,.09,k-thr);',
        ' float temp=clamp(uHot*(.2+.5*ndv)+n*.55+vD*.5-.08-(1.-uHot)*.28,0.,1.);',
        ' vec3 fire=blackbody(temp)*pow(temp,2.4)*3.2;',
        ' vec3 smoke=vec3(.035,.03,.032)*(.4+.6*n3)+vec3(.9,.35,.08)*pow(1.-ndv,3.)*.6*uHot;',
        ' vec3 c=mix(smoke,fire,smoothstep(.18,.5,temp));',
        ' c+=vec3(1.,.45,.08)*edge*3.*(uDis>0.?1.:0.);',
        ' gl_FragColor=vec4(c,1.);}'].join('\n')
    });
    var mesh = new T.Mesh(g, m); mesh.visible = false; S.add(mesh); return mesh;
  }
  var fireA = fireLayer(mob ? 22 : 44, 0.0), fireB = fireLayer(mob ? 14 : 28, 4.7);

  /* ---------------- planar shockwave rings + spherical shock shell ---------------- */
  function ring(inner, col) {
    var m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: add, side: T.DoubleSide,
      uniforms: { uTime: U.uTime, uI: { value: 0 }, uAge: { value: 0 }, uIn: { value: inner }, uC: { value: new T.Color(col) } },
      vertexShader: 'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: [FX.NOISE, 'uniform float uI,uAge,uIn,uTime;uniform vec3 uC;varying vec2 vP;void main(){float r=length(vP);float x=(r-uIn)/(1.-uIn);if(x<0.||x>1.)discard;',
        ' float a=atan(vP.y,vP.x);float st=snoise(vec3(cos(a)*9.,sin(a)*9.,x*2.5-uAge*1.5));float st2=snoise(vec3(cos(a)*30.,sin(a)*30.,uAge));',
        ' float prof=pow(x,4.)*smoothstep(1.,.93,x)*2.+pow(x,1.5)*.25;float g=prof*(.65+.5*st+.25*st2);',
        ' vec3 c=mix(vec3(1.,.45,.12),uC,smoothstep(.55,.98,x))*g;gl_FragColor=vec4(c*uI,1.);}'].join('\n') });
    var mesh = new T.Mesh(new T.RingBufferGeometry(inner, 1, mob ? 160 : 320, 6), m); mesh.frustumCulled = false; mesh.visible = false; S.add(mesh); return mesh;
  }
  var ringA = ring(.78, 0xdde8ff), ringB = ring(.82, 0xa9c4ff), ringC = ring(.7, 0x8fb4ff);
  ringA.rotation.set(-Math.PI / 2 + .2, 0, .06); ringB.rotation.set(-Math.PI / 2 + .9, .4, 0); ringC.rotation.set(-Math.PI / 2 + .2, 0, .06);
  var shell = new T.Mesh(new T.SphereBufferGeometry(1, 64, 32), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: add,
    uniforms: { uI: { value: 0 }, uTime: U.uTime, uC: { value: new T.Color(.7, .8, 1) } },
    vertexShader: 'varying vec3 vN,vW,vP;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: [FX.NOISE, 'uniform float uI,uTime;uniform vec3 uC;varying vec3 vN,vW,vP;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(cameraPosition-vW))),3.5);float n=.6+.4*snoise(vP*3.+uTime);gl_FragColor=vec4(uC*f*n*uI,1.);}'].join('\n') }));
  shell.visible = false; S.add(shell);

  /* ---------------- debris: hot rock fragments, many aimed through the lens ---------------- */
  var debris = (function () {
    var N = mob ? 700 : 2200, base = new T.IcosahedronBufferGeometry(1, 0);
    var g = new T.InstancedBufferGeometry(); g.index = base.index; g.setAttribute('position', base.attributes.position); g.setAttribute('normal', base.attributes.normal);
    var dir = new Float32Array(N * 3), ax = new Float32Array(N * 3), par = new Float32Array(N * 4);
    for (var i = 0; i < N; i++) {
      var dx, dy, dz;
      if (i < N * .32) { do { dx = (Math.random() - .5) * .8; dy = (Math.random() - .5) * .55 + .05; } while (Math.hypot(dx, dy) < .2); dz = 1; }
      else { var u = Math.random() * 2 - 1, th = Math.random() * 6.283, q = Math.sqrt(1 - u * u); dx = q * Math.cos(th); dy = u * .7; dz = q * Math.sin(th); }
      var l = Math.hypot(dx, dy, dz); dir[i * 3] = dx / l; dir[i * 3 + 1] = dy / l; dir[i * 3 + 2] = dz / l;
      var a1 = Math.random() - .5, a2 = Math.random() - .5, a3 = Math.random() - .5, al = Math.hypot(a1, a2, a3); ax[i * 3] = a1 / al; ax[i * 3 + 1] = a2 / al; ax[i * 3 + 2] = a3 / al;
      var big = Math.random() < .06;
      par[i * 4] = (i < N * .32 ? 30 : 12) + Math.random() * (i < N * .32 ? 70 : 60); par[i * 4 + 1] = (Math.random() - .5) * 8; par[i * 4 + 2] = big ? .25 + Math.random() * .4 : .03 + Math.pow(Math.random(), 2.5) * .22; par[i * 4 + 3] = Math.random() * .12;
    }
    g.setAttribute('aDir', new T.InstancedBufferAttribute(dir, 3)); g.setAttribute('aAx', new T.InstancedBufferAttribute(ax, 3)); g.setAttribute('aP', new T.InstancedBufferAttribute(par, 4));
    g.instanceCount = N;
    var m = new T.ShaderMaterial({ uniforms: { uAge: U.uAge, uFire: { value: 0 }, uAcc: { value: new T.Color(0x6f9ceb) }, uRim: { value: 0 } },
      vertexShader: ['attribute vec3 aDir,aAx;attribute vec4 aP;uniform float uAge;varying vec3 vN,vW;varying float vHeat;',
        'vec3 rotA(vec3 v,vec3 k,float a){float c=cos(a),s=sin(a);return v*c+cross(k,v)*s+k*dot(k,v)*(1.-c);}',
        'void main(){float age=max(uAge-aP.w,0.);if(uAge<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}',
        ' float d=aP.x*(1.-exp(-age*1.25))/1.25*1.+age*aP.x*.045+.5;',
        ' vec3 lp=rotA(position*aP.z,aAx,age*aP.y+aP.y);vN=rotA(normal,aAx,age*aP.y+aP.y);',
        ' vec3 w=aDir*d+lp;vW=w;vHeat=exp(-age*(.9+aP.z*2.))*(.75+fract(aP.x*13.1)*.5);',
        ' gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}'].join('\n'),
      fragmentShader: ['uniform float uFire,uRim;uniform vec3 uAcc;varying vec3 vN,vW;varying float vHeat;',
        'vec3 bb(float t){t=clamp(t,0.,1.);vec3 c=mix(vec3(.9,.08,.01),vec3(1.,.42,.06),smoothstep(0.,.45,t));c=mix(c,vec3(1.,.82,.55),smoothstep(.4,.8,t));return mix(c,vec3(1.,.97,.92),smoothstep(.78,1.,t));}',
        'void main(){vec3 N=normalize(vN);vec3 L=normalize(-vW);float di=max(dot(N,L),0.);float att=1./(1.+dot(vW,vW)*.004);',
        ' vec3 V=normalize(cameraPosition-vW);float rim=pow(1.-max(dot(N,V),0.),3.);',
        ' vec3 c=vec3(.025,.022,.024)+vec3(1.,.55,.25)*di*uFire*att*2.+bb(vHeat)*pow(vHeat,2.)*5.+uAcc*rim*uRim*.8;',
        ' gl_FragColor=vec4(c,1.);}'].join('\n') });
    var mesh = new T.Mesh(g, m); mesh.frustumCulled = false; S.add(mesh); return m;
  })();

  /* ---------------- sparks: velocity-stretched streaks ---------------- */
  var sparks = (function () {
    var N = mob ? 2200 : 7000, pos = new Float32Array(N * 6), dir = new Float32Array(N * 6), par = new Float32Array(N * 8), end = new Float32Array(N * 2);
    for (var i = 0; i < N; i++) {
      var dx, dy, dz;
      if (i < N * .25) { dx = (Math.random() - .5) * .9; dy = (Math.random() - .5) * .6; dz = 1; }
      else { var u = Math.random() * 2 - 1, th = Math.random() * 6.283, q = Math.sqrt(1 - u * u); dx = q * Math.cos(th); dy = u * .8; dz = q * Math.sin(th); }
      var l = Math.hypot(dx, dy, dz);
      var P = [25 + Math.random() * 110, .6 + Math.random() * 2.2, .7 + Math.random() * 2.6, Math.random() * .25];
      for (var k = 0; k < 2; k++) { var j = i * 2 + k; dir[j * 3] = dx / l; dir[j * 3 + 1] = dy / l; dir[j * 3 + 2] = dz / l; par.set(P, j * 4); end[j] = k; }
    }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('aDir', new T.BufferAttribute(dir, 3)); g.setAttribute('aP', new T.BufferAttribute(par, 4)); g.setAttribute('aEnd', new T.BufferAttribute(end, 1));
    var m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: add, uniforms: { uAge: U.uAge },
      vertexShader: ['attribute vec3 aDir;attribute vec4 aP;attribute float aEnd;uniform float uAge;varying float vA,vT;',
        'float D(float a){return aP.x*(1.-exp(-a*aP.y))/aP.y;}',
        'void main(){float age=uAge-aP.w;if(age<=0.){gl_Position=vec4(2.,2.,2.,1.);vA=0.;return;}',
        ' float a2=max(age-(.035+.02*aP.y)*(1.-aEnd*0.)*aEnd,0.);vec3 p=aDir*D(aEnd>.5?a2:age)+vec3(0.,-.6*age*age,0.);',
        ' vT=clamp(1.-age/aP.z,0.,1.);vA=vT*(1.-aEnd*.85);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}'].join('\n'),
      fragmentShader: 'varying float vA,vT;void main(){vec3 c=mix(vec3(1.,.3,.05),vec3(1.,.9,.75),vT*vT);gl_FragColor=vec4(c*vA*2.,1.);}' });
    var l = new T.LineSegments(g, m); l.frustumCulled = false; S.add(l); return m;
  })();

  /* ---------------- embers / dust that hang in the air for the reveal ---------------- */
  var embers = (function () {
    var N = mob ? 900 : 2600, p = new Float32Array(N * 3), s = new Float32Array(N * 2);
    for (var i = 0; i < N; i++) { var r = 4 + Math.pow(Math.random(), .7) * 30, u = Math.random() * 2 - 1, th = Math.random() * 6.283, q = Math.sqrt(1 - u * u); p[i * 3] = q * Math.cos(th) * r; p[i * 3 + 1] = u * r * .5; p[i * 3 + 2] = q * Math.sin(th) * r; s[i * 2] = Math.random(); s[i * 2 + 1] = Math.random(); }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('aS', new T.BufferAttribute(s, 2));
    var m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: add, uniforms: { uTime: U.uTime, uI: { value: 0 }, uPR: { value: 1 }, uAcc: { value: new T.Color(0x6f9ceb) }, uCool: { value: 0 } },
      vertexShader: ['attribute vec2 aS;uniform float uTime,uPR;varying float vA;varying float vS;',
        'void main(){vec3 p=position;float a=uTime*(.02+aS.x*.05);float c=cos(a),s=sin(a);p.xz=mat2(c,-s,s,c)*p.xz;p.y+=sin(uTime*.3+aS.y*20.)*.6;',
        ' vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=uPR*(1.+aS.y*3.)*clamp(30./-mv.z,.5,6.);vA=.4+.6*sin(uTime*(1.+aS.x*3.)+aS.y*40.);vS=aS.x;}'].join('\n'),
      fragmentShader: 'uniform float uI,uCool;uniform vec3 uAcc;varying float vA,vS;void main(){float d=length(gl_PointCoord-.5);float g=smoothstep(.5,0.,d);vec3 c=mix(vec3(1.,.5,.15),mix(uAcc,vec3(.9,.95,1.),vS*.6),uCool);gl_FragColor=vec4(c*g*g*vA*uI*2.,1.);}' });
    var pts = new T.Points(g, m); pts.frustumCulled = false; S.add(pts); return m;
  })();

  /* ---------------- the forged TechGen star ---------------- */
  var mm = FX.markMaterial({ accent: 0x6f9ceb, noiseScale: .5 });
  var mark = new T.Mesh(FX.starGeometry(2.25, .75), mm);
  var markG = new T.Group(); markG.add(mark); S.add(markG); mark.visible = false;
  mm.uniforms.uEnvTint.value.set(.004, .006, .012); mm.uniforms.uEnvBoost.value = .55;

  /* halo rings that remain from the shockwave */
  function halo(r, tilt, spin) {
    var m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: add, uniforms: { uDraw: { value: 0 }, uI: { value: 0 }, uTime: U.uTime, uC: { value: new T.Color(0x8fb4ff) } },
      vertexShader: 'varying float vA;void main(){vA=atan(position.y,position.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform float uDraw,uI,uTime;uniform vec3 uC;varying float vA;void main(){float a=(vA+3.14159)/6.28318;if(a>uDraw)discard;float head=exp(-(uDraw-a)*40.)*3.;float tr=.35+.65*fract(a*3.-uTime*.08);gl_FragColor=vec4(uC*(tr*.9+head)*uI,1.);}' });
    var mesh = new T.Mesh(new T.TorusBufferGeometry(r, .012, 6, 360), m); mesh.rotation.set(tilt[0], tilt[1], tilt[2]); mesh.userData.spin = spin; S.add(mesh); return mesh;
  }
  var halos = [halo(5.2, [-1.25, .15, 0], .05), halo(6.4, [-1.1, -.5, .3], -.035)];

  /* ---------------- camera choreography ---------------- */
  var look = new T.Vector3(), tmp = new T.Vector3(), up = new T.Vector3(0, 1, 0);
  function finalCam(out, lookOut, idle) {
    var asp = cam.aspect, dist = 22 * Math.max(1, .95 / asp);
    var yaw = -.42 + (idle ? Math.sin(idle * .13) * .07 + fx.ptr.sx * .1 : 0), pitch = .08 + (idle ? fx.ptr.sy * .05 : 0);
    out.set(Math.sin(yaw) * Math.cos(pitch) * dist, Math.sin(pitch) * dist + .6, Math.cos(yaw) * Math.cos(pitch) * dist);
    var off = FX.frameOffset(cam, dist);
    var fwd = tmp.copy(out).negate().normalize(), right = new T.Vector3().crossVectors(fwd, up).normalize(), u2 = new T.Vector3().crossVectors(right, fwd);
    lookOut.set(0, 0, 0).addScaledVector(right, off.x).addScaledVector(u2, off.y);
    return dist;
  }
  var K0 = new T.Vector3(0, .5, 9.5), K1 = new T.Vector3(0, .25, 6.8), K2 = new T.Vector3(0, 2.4, 22), K3 = new T.Vector3(5, 6, 34), KF = new T.Vector3(), LF = new T.Vector3(), Z = new T.Vector3();
  function camAt(t) {
    var a = t - TB;
    var p = new T.Vector3(), l = new T.Vector3();
    finalCam(KF, LF, t > fx.endAt ? t : 0);
    if (a < 0) { p.lerpVectors(K0, K1, E.io2(seg(t, 0, TB))); l.set(0, 0, 0); cam.fov = 42; }
    else if (a < .7) { p.lerpVectors(K1, K2, E.o5(seg(a, 0, .7))); l.set(0, 0, 0); }
    else if (a < 3.6) { p.lerpVectors(K2, K3, E.io2(seg(a, .7, 3.6))); l.set(0, 0, 0); }
    else {
      var k = E.io3(seg(a, 3.6, fx.revealAt - TB + .6));
      /* crane: arc from the wide shot into the hero framing */
      var arc = new T.Vector3().lerpVectors(K3, KF, k); arc.y += Math.sin(k * Math.PI) * 3.5;
      p.copy(arc); l.lerpVectors(Z, LF, k);
    }
    /* FOV punch on detonation */
    var punch = a > 0 ? Math.exp(-a * 3.2) * Math.min(1, a * 25) : 0;
    cam.fov = 42 + punch * (fx.gentle ? 4 : 20) + (a > 0 ? (1 - Math.exp(-a * .8)) * 4 : 0) - (a > 4 ? E.io2(seg(a, 4, 6)) * 4 : 0);
    cam.updateProjectionMatrix();
    cam.position.copy(p); cam.lookAt(l);
  }

  /* ---------------- hold to re-detonate ---------------- */
  var rb = -99, charge = 0;
  fx.hold(heroEl, function (c) { charge = c; fx.shake(c * .25); }, function () { rb = fx.t; charge = 0; fx.shake(1); }, function () { charge = 0; });

  /* ---------------- timeline ---------------- */
  var uv = {}, P = fx.post;
  fx.ui({ uiHost: heroEl, stages: [['dx-h1', 8.95], ['dx-h2', 9.25], ['dx-cta', 9.9]] });
  window.__heroStart = function () { fx.t = 0; fx.playing = true; };
  window.__setAccent = function (hex) { var c = new T.Color(hex); mm.uniforms.uAccent.value.copy(c); debris.uniforms.uAcc.value.copy(c); embers.uniforms.uAcc.value.copy(c); halos.forEach(function (h) { h.material.uniforms.uC.value.copy(c).lerp(new T.Color(1, 1, 1), .15); }); };
  fx.update = function (t, dt, now) {
    U.uTime.value = now;
    var a = t - TB; U.uAge.value = a;
    fx.stage(t);
    var g = fx.gentle;

    /* gathering */
    var gI = seg(t, .2, 2.2) * (a < 0 ? 1 : 0);
    gather.uniforms.uG.value = gI * (1 + seg(t, 2, TB) * 1.5);
    gather.uniforms.uPull.value = 1 + seg(t, 1.5, TB) * 2.5;
    var coreI = a < 0 ? (seg(t, .1, 1.2) * (1.2 + Math.sin(now * 9) * .15 * seg(t, 1.5, TB)) + seg(t, 2, TB - .25) * 2.5) * (1 - seg(t, TB - .25, TB)) : 0;
    core.material.uniforms.uI.value = coreI;
    core.scale.setScalar(a < 0 ? lerp(.35, .7, seg(t, .5, 2.6)) * (1 - E.i3(seg(t, TB - .3, TB)) * .85) : .01);
    core.visible = a < .05;

    /* fireball */
    var fireOn = a > 0 && a < 6.2;
    fireA.visible = fireB.visible = fireOn;
    if (fireOn) {
      var R = 8.5 * (1 - Math.exp(-a * 2.4)) + a * .5;
      fireA.material.uniforms.uR.value = R; fireB.material.uniforms.uR.value = R * .66;
      var hot = Math.exp(-a * .42);
      fireA.material.uniforms.uHot.value = hot; fireB.material.uniforms.uHot.value = Math.min(1, hot * 1.25);
      fireA.material.uniforms.uAge.value = fireB.material.uniforms.uAge.value = a;
      fireA.material.uniforms.uDis.value = E.io2(seg(a, 1.6, 4.6)); fireB.material.uniforms.uDis.value = E.io2(seg(a, 1.2, 3.9));
      fireA.rotation.y = a * .12; fireB.rotation.y = -a * .2;
    }
    var fireLight = a > 0 ? Math.exp(-a * .55) * 1.4 : 0;

    /* shock rings */
    function ringAt(m, age, rate, max, I) { m.visible = age > 0 && age < 7; if (!m.visible) return; var r = 1.5 + max * (1 - Math.exp(-age * rate)); m.scale.setScalar(r); m.material.uniforms.uI.value = I * Math.exp(-age * .55) * Math.min(1, age * 20) * (1 - E.sm(seg(age, 2.5, 5.5))); m.material.uniforms.uAge.value = age; }
    ringAt(ringA, a, .42, 150, 2.4);
    ringAt(ringB, a - .12, .6, 60, 1.6);
    var ra = t - rb; ringAt(ringC, ra, .8, 60, 3.5);
    shell.visible = a > 0 && a < 3;
    if (shell.visible) { shell.scale.setScalar(2 + 34 * (1 - Math.exp(-a * 1.5))); shell.material.uniforms.uI.value = 1.1 * Math.exp(-a * 1.5); }

    /* debris + sparks */
    debris.uniforms.uFire.value = fireLight; debris.uniforms.uRim.value = seg(t, 8.6, 10);

    /* glow + anamorphic streak at the centre */
    var gl1 = (a < 0 ? coreI * .6 : 0) + (a > 0 ? (fx.flash(2) * Math.exp(-a * 4.5) + .5 * Math.exp(-a * .8)) : 0);
    var accentPulse = Math.exp(-Math.pow((t - 8.75) * 2.2, 2)) * 1.6 + seg(t, 8.6, 9.5) * .35;
    glow.material.uniforms.uI.value = gl1 + accentPulse * .22;
    glow.material.uniforms.uC.value.setRGB(1, lerp(.95, .62, seg(a, 0, 2)), lerp(.9, .35, seg(a, 0, 2))).lerp(new T.Color(.45, .62, 1), seg(t, 8.4, 9));
    streak.material.uniforms.uI.value = (a < 0 ? coreI * .35 : Math.exp(-a * 1.2) * 1.4) * (g ? .4 : 1) + accentPulse * .3;
    streak.material.uniforms.uC.value.setRGB(.55, .72, 1);
    glow.quaternion.copy(cam.quaternion); streak.quaternion.copy(cam.quaternion);
    glow.scale.setScalar(1 + (a > 0 ? 1.1 * Math.exp(-a * 2) : 0));

    /* embers */
    embers.uniforms.uI.value = a > .6 ? seg(a, .6, 2.5) : 0; embers.uniforms.uCool.value = seg(t, 7.2, 9.5); embers.uniforms.uPR.value = fx.pr;

    /* the mark: forged inside the fire */
    mark.visible = a > .9;
    var form = E.o3(seg(a, .9, 4.2));
    var reb = clamp((t - rb) / .35, 0, 1), rbBack = clamp((t - rb - .7) / 1.6, 0, 1);
    var shat = (t - rb < 3) ? (reb * (1 - E.o5(rbBack))) : 0;
    markG.scale.setScalar(lerp(.35, 1, form));
    mm.uniforms.uTime.value = now;
    mm.uniforms.uHeat.value = clamp(1 - E.io2(seg(a, 2.2, 6.4)), 0, 1) + charge * .7 + Math.max(0, 1 - (t - rb) / 2.5) * (t - rb > 0 ? .6 : 0);
    mm.uniforms.uSeam.value = seg(t, 8.5, 8.8) * (1 - seg(t, 9.2, 10.6) * .62) + accentPulse * .4 + charge * 1.5;
    mm.uniforms.uShatter.value = shat;
    mm.uniforms.uFire.value = fireLight * .35;
    var sw = (t - 8.7) % 8; mm.uniforms.uSweep.value = t > 8.7 ? lerp(-1.4, 1.6, E.io2(clamp(sw / 1.8, 0, 1))) : -3;
    var spin = (1 - Math.exp(-Math.max(a - .9, 0) * .55)) * 7.2;
    var idleT = Math.max(0, t - fx.endAt);
    mark.rotation.set(Math.sin(now * .4) * .05 + (fx.ptr.sy * .12), spin - 7.2 + .35 + Math.sin(now * .25) * .12 + fx.ptr.sx * .18, Math.sin(now * .3) * .03);
    if (charge > 0) { mark.position.set((Math.random() - .5) * charge * .08, (Math.random() - .5) * charge * .08, 0); } else mark.position.set(0, 0, 0);

    /* halos draw on at the reveal */
    halos.forEach(function (h, i) { var d = E.io3(seg(t, 8.6 + i * .25, 10.2 + i * .25)); h.material.uniforms.uDraw.value = d; h.material.uniforms.uI.value = d > 0 ? 1.1 : 0; h.rotation.z += h.userData.spin * dt; });

    /* sky */
    sky.material.uniforms.uIllum.value = a > 0 ? Math.exp(-a * .7) * (fx.gentle ? .5 : 1) : 0;
    sky.material.uniforms.uAcc.value = seg(t, 8.6, 10);

    camAt(t);

    /* post */
    var c = fx.toUV(Z, uv);
    var fl = a > 0 ? fx.flash(1.1) * (Math.exp(-a * 16) + .3 * Math.exp(-Math.abs(a - .1) * 45)) : 0;
    var rfl = (t - rb > 0 && t - rb < 1) ? fx.flash(.45) * Math.exp(-(t - rb) * 10) : 0;
    P.uFlash.value.set(fl + rfl, (fl + rfl) * .96, (fl + rfl) * .92);
    P.uExp.value = a < 0 ? 1 - E.i2(seg(t, TB - .5, TB)) * .7 : lerp(.42, .95, E.io2(seg(a, .15, 2.2)));
    P.uShock.value.set(c.x, c.y, a > 0 ? (1 - Math.exp(-a * 1.6)) * 1.7 : 0, a > 0 ? Math.exp(-a * 1.4) * (g ? .3 : 1) : 0);
    var pa = t - 8.7; P.uShock2.value.set(c.x, c.y, pa > 0 ? pa * .9 : 0, pa > 0 && pa < 2 ? Math.exp(-pa * 2) * .55 : (t - rb > 0 && t - rb < 2 ? Math.exp(-(t - rb) * 2) : 0));
    if (t - rb > 0 && t - rb < 2) P.uShock2.value.z = (t - rb) * 1.1;
    P.uCA.value = .0012 + (a > 0 ? Math.exp(-a * 2.5) * (g ? .004 : .018) : 0) + charge * .004;
    P.uBloom.value = a > 0 ? lerp(.28, .75, E.io2(seg(a, .1, 2.8))) : .7; fx.bloomTh.value = 1.5;
    P.uRays.value.set(c.x, c.y, (a > 0 ? Math.exp(-a * .5) * 1.4 : 0) + seg(t, 8.6, 9.6) * .3 + accentPulse * .2);
    P.uWarp.value = a > 0 ? Math.exp(-a * 4) * (g ? .05 : .35) : seg(t, TB - .6, TB) * .12;
    P.uWarpC.value.set(c.x, c.y);
    P.uLift.value.set(.004, .005, .01);
    if (a > 0 && a < .05 && !fx._boomed) { fx._boomed = true; fx.shake(1.3); }
    if (a < 0) fx._boomed = false;
    if (a > .35 && a < .4 && !fx._passed) { fx._passed = true; fx.shake(.7); }
    if (a < .3) fx._passed = false;
  };
  fx.start();
})();
