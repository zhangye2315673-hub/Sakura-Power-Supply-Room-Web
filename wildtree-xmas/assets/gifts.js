// 立体礼物盒：从树的中上部飞出、受重力落地、在树下一圈圈堆起来（Hark）
(() => {
  const X = window.__xmas;
  const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
  const MAX = 56, LAYERS = 3, G = 9.81;
  let T, scene, occ, sun, list = [], busy = 0, ready = false, tree = null;

  // ---- 水彩包装纸：画在 canvas 上，边缘积色，带纸纹
  const PAPERS = [
    ['#c8202f', '#f6e7c8'], ['#1e7a4a', '#f3dfa0'], ['#2f6db5', '#ffffff'], ['#8a3fb5', '#f3c9e0'], ['#d9a21b', '#fff7dc'],
    ['#e77fa6', '#ffffff'], ['#2a9d9d', '#fde8b8'], ['#f2efe6', '#c8202f'], ['#7a4a26', '#e9d3a6'], ['#1f3b6e', '#e8c25a'], ['#b5161d', '#2f6b47'],
  ];
  const RIB = ['#e8c25a', '#ffffff', '#c8202f', '#2f6b47', '#d9a21b', '#9a9aae'];
  const PAT = ['stripe', 'dots', 'stars', 'plaid', 'solid', 'flakes', 'zig', 'kraft'];
  const texCache = new Map();
  function grain(g, w, h, a) {
    const d = g.getImageData(0, 0, w, h), p = d.data;
    for (let i = 0; i < p.length; i += 4) { const n = (Math.random() - .5) * a; p[i] += n; p[i + 1] += n; p[i + 2] += n; }
    g.putImageData(d, 0, 0);
  }
  function blot(g, x, y, r, c, a) {
    const gr = g.createRadialGradient(x, y, r * .2, x, y, r);
    gr.addColorStop(0, c + '00'); gr.addColorStop(.75, c + Math.round(a * 255).toString(16).padStart(2, '0')); gr.addColorStop(1, c + '00');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  function star(g, x, y, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); }
  // face: 'side' | 'top'; rib: ribbon colour or null; ribDir: 'v' | 'x' (top cross) | 'h'
  function paper(base, ink, pat, rib, ribDir, seed) {
    const key = [base, ink, pat, rib, ribDir, seed].join();
    if (texCache.has(key)) return texCache.get(key);
    const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
    g.fillStyle = base; g.fillRect(0, 0, S, S);
    // (watercolour wash: uneven blooms of the same paint)
    for (let i = 0; i < 10; i++) blot(g, rnd(0, S), rnd(0, S), rnd(40, 120), i % 2 ? '#ffffff' : '#000000', rnd(.04, .1));
    g.fillStyle = ink; g.strokeStyle = ink; g.globalAlpha = .85;
    if (pat === 'stripe') { g.lineWidth = 18; for (let x = -S; x < S * 2; x += 52) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + S, S); g.stroke(); } }
    if (pat === 'dots') for (let y = 16; y < S; y += 42) for (let x = (y / 42 % 2) * 21 + 10; x < S; x += 42) { g.beginPath(); g.arc(x + rnd(-2, 2), y + rnd(-2, 2), rnd(7, 9), 0, 7); g.fill(); }
    if (pat === 'stars') for (let i = 0; i < 16; i++) star(g, rnd(10, S - 10), rnd(10, S - 10), rnd(9, 15));
    if (pat === 'plaid') { g.globalAlpha = .35; g.lineWidth = 26; for (let x = 24; x < S; x += 72) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, S); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(S, x); g.stroke(); } g.globalAlpha = .6; g.lineWidth = 4; for (let x = 48; x < S; x += 72) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, S); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(S, x); g.stroke(); } }
    if (pat === 'flakes') { g.lineWidth = 3; for (let i = 0; i < 10; i++) { const x = rnd(15, S - 15), y = rnd(15, S - 15), r = rnd(9, 14); for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; g.beginPath(); g.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r); g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.stroke(); } } }
    if (pat === 'zig') { g.lineWidth = 10; for (let y = 20; y < S; y += 46) { g.beginPath(); for (let x = 0; x <= S; x += 32) g.lineTo(x, y + (x / 32 % 2 ? 14 : -14)); g.stroke(); } }
    if (pat === 'kraft') { g.globalAlpha = .08; for (let i = 0; i < 300; i++) { g.fillRect(rnd(0, S), rnd(0, S), rnd(1, 3), rnd(6, 20)); } }
    g.globalAlpha = 1;
    if (rib) {
      g.fillStyle = rib; const w = pat === 'kraft' ? 10 : 34;
      if (ribDir === 'v' || ribDir === 'x') g.fillRect(S / 2 - w / 2, 0, w, S);
      if (ribDir === 'h' || ribDir === 'x') g.fillRect(0, S / 2 - w / 2, S, w);
      g.globalAlpha = .25; g.fillStyle = '#000';
      if (ribDir === 'v' || ribDir === 'x') g.fillRect(S / 2 + w / 2 - 4, 0, 4, S);
      if (ribDir === 'h' || ribDir === 'x') g.fillRect(0, S / 2 + w / 2 - 4, S, 4);
      g.globalAlpha = 1;
    }
    // (pigment pooled at the edges, as a wash dries)
    const e = g.createLinearGradient(0, 0, S, 0); e.addColorStop(0, '#0003'); e.addColorStop(.06, '#0000'); e.addColorStop(.94, '#0000'); e.addColorStop(1, '#0003');
    g.fillStyle = e; g.fillRect(0, 0, S, S);
    const e2 = g.createLinearGradient(0, 0, 0, S); e2.addColorStop(0, '#0003'); e2.addColorStop(.06, '#0000'); e2.addColorStop(.94, '#0000'); e2.addColorStop(1, '#0003');
    g.fillStyle = e2; g.fillRect(0, 0, S, S);
    grain(g, S, S, 22);
    const t = new T.vn(c); t.colorSpace = 'srgb'; t.needsUpdate = true; t.anisotropy = 4;
    texCache.set(key, t); return t;
  }
  const mat = (map, color) => new T.Gr(map ? { map } : { color: new T.qe(color) });

  // ---- geometry helpers (the bundle has boxes and planes only)
  function geo(pos, nor, uv, idx) {
    const g = new T.Ct();
    g.setAttribute('position', new T.ot(new Float32Array(pos), 3));
    g.setAttribute('normal', new T.ot(new Float32Array(nor), 3));
    g.setAttribute('uv', new T.ot(new Float32Array(uv), 2));
    g.setIndex(idx); g.computeBoundingSphere(); return g;
  }
  function cylinder(r0, r1, h, n = 28, caps = true) {
    const P = [], N = [], U = [], I = [];
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      P.push(r1 * c, h / 2, r1 * s, r0 * c, -h / 2, r0 * s); N.push(c, 0, s, c, 0, s); U.push(i / n * 3, 1, i / n * 3, 0); }
    for (let i = 0; i < n; i++) { const a = i * 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    if (caps) { let b = P.length / 3; P.push(0, h / 2, 0); N.push(0, 1, 0); U.push(.5, .5);
      for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; P.push(r1 * Math.cos(a), h / 2, r1 * Math.sin(a)); N.push(0, 1, 0); U.push(.5 + .5 * Math.cos(a), .5 + .5 * Math.sin(a)); }
      for (let i = 0; i < n; i++) I.push(b, b + 2 + i, b + 1 + i); }
    return geo(P, N, U, I);
  }
  function torus(R, r, n = 24, m = 10, arc = Math.PI * 2) {
    const P = [], N = [], U = [], I = [];
    for (let i = 0; i <= n; i++) { const u = i / n * arc;
      for (let j = 0; j <= m; j++) { const v = j / m * Math.PI * 2, cx = Math.cos(u), sx = Math.sin(u);
        P.push((R + r * Math.cos(v)) * cx, (R + r * Math.cos(v)) * sx, r * Math.sin(v)); N.push(Math.cos(v) * cx, Math.cos(v) * sx, Math.sin(v)); U.push(i / n, j / m); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
    return geo(P, N, U, I);
  }
  function bow(group, color, w, y) {
    const m = mat(null, color), loop = torus(w * .17, w * .045, 18, 8);
    for (const s of [-1, 1]) { const l = new T.we(loop, m); l.scale.set(1, .75, 1); l.rotation.set(0, s * .35, s * .55); l.position.set(s * w * .14, y + w * .1, 0); group.add(l); }
    const k = new T.we(cylinder(w * .06, w * .06, w * .08, 12), m); k.position.y = y + w * .04; group.add(k);
    const tails = new T.we(new T.Vr(w * .06, w * .01, w * .3), m); tails.position.set(w * .06, y + .005, w * .14); tails.rotation.y = .6; group.add(tails);
  }

  // ---- one gift: box / tall / flat / hatbox / bag / stacked
  function make(scale) {
    const [base, ink] = pick(PAPERS), pat = pick(PAT), rib = pick(RIB.filter(c => c !== base));
    const kind = pick(['box', 'box', 'tall', 'flat', 'hat', 'bag', 'cube']);
    const grp = new T.Ws(); let w, h, d;
    const s = scale;
    if (kind === 'hat') {
      w = d = s * rnd(.9, 1.1); h = s * rnd(.55, .75);
      const side = paper(base, ink, pat, rib, 'h', 1), top = paper(base, ink, pat, null, null, 2);
      const body = new T.we(cylinder(w / 2, w / 2, h, 32, false), mat(side)); body.position.y = h / 2; grp.add(body);
      const lid = new T.we(cylinder(w * .53, w * .53, h * .2, 32, true), mat(top)); lid.position.y = h * .92; grp.add(lid);
      bow(grp, rib, w, h * 1.02);
    } else if (kind === 'bag') {
      w = s * rnd(.75, .95); d = w * .55; h = s * rnd(1, 1.3);
      const side = paper(base, ink, pat, null, null, 3);
      const body = new T.we(new T.Vr(w, h, d), mat(side)); body.position.y = h / 2; grp.add(body);
      const hm = mat(null, rib), hd = torus(w * .22, w * .025, 16, 6, Math.PI);
      for (const z of [-d * .3, d * .3]) { const hh = new T.we(hd, hm); hh.position.set(0, h, z); grp.add(hh); }
      const tm = mat(null, pick(['#ffffff', '#f7d9e3', '#fdf1c7']));
      for (let i = 0; i < 4; i++) { const p = new T.we(new T.mt(w * .45, h * .35), tm); p.material.side = 2; p.position.set(rnd(-w, w) * .2, h + h * .1, rnd(-d, d) * .15); p.rotation.set(rnd(-.4, .4), i * .8, rnd(-.5, .5)); grp.add(p); }
      h *= 1.1;
    } else {
      if (kind === 'tall') { w = s * rnd(.6, .75); d = w * rnd(.8, 1); h = s * rnd(1.2, 1.5); }
      else if (kind === 'flat') { w = s * rnd(1.1, 1.4); d = w * rnd(.7, .9); h = s * rnd(.35, .5); }
      else if (kind === 'cube') { w = d = h = s * rnd(.7, .9); }
      else { w = s * rnd(.85, 1.05); d = w * rnd(.8, 1); h = s * rnd(.6, .85); }
      const sideV = paper(base, ink, pat, rib, 'v', 4), top = paper(base, ink, pat, rib, 'x', 5);
      const ms = [mat(sideV), mat(sideV), mat(top), mat(paper(base, ink, pat, null, null, 6)), mat(sideV), mat(sideV)];
      const body = new T.we(new T.Vr(w, h * .86, d), ms); body.position.y = h * .43; grp.add(body);
      const lid = new T.we(new T.Vr(w * 1.04, h * .16, d * 1.04), ms); lid.position.y = h * .92; grp.add(lid);
      bow(grp, rib, Math.min(w, d), h);
    }
    // (its shadow, a soft wash on the snow)
    const sh = new T.we(new T.mt(1, 1), new T.jn({ map: shadowTex(), transparent: true, depthWrite: false, opacity: .55 }));
    sh.rotation.x = -Math.PI / 2; sh.scale.set(w * 1.7, d * 1.7 + w * .3, 1); sh.renderOrder = -1;
    return { grp, sh, w, h, d, r: Math.hypot(w, d) / 2 };
  }
  let _sh;
  function shadowTex() {
    if (_sh) return _sh;
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 6, 64, 64, 64); gr.addColorStop(0, '#3d5ea4cc'); gr.addColorStop(.6, '#5f7fc066'); gr.addColorStop(1, '#7d9cd600');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    _sh = new T.vn(c); _sh.colorSpace = 'srgb'; _sh.needsUpdate = true; return _sh;
  }

  function init(tr) {
    T = window.__T; if (!T) return false;
    scene = new T.Mt();
    scene.add(new T.Xr(new T.qe('#fff8ec'), new T.qe('#8fa6d8'), 1.9));
    sun = new T.Yr(new T.qe('#fff4e0'), 2.2);
    const az = 323 * Math.PI / 180, el = 42 * Math.PI / 180;
    sun.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(20); scene.add(sun);
    // (the tree, drawn into depth only, so gifts behind it are hidden)
    occ = new T.we(tr.mesh.geometry, new T.jn({ colorWrite: false }));
    occ.matrixAutoUpdate = false; scene.add(occ);
    ready = true; return true;
  }
  function frame() {
    const tr = X.t; if (!tr) return null;
    const g = tr.mesh.geometry; g.boundingBox || g.computeBoundingBox();
    const b = g.boundingBox.clone().applyMatrix4(tr.mesh.matrixWorld), m = tr.mesh.matrixWorld.elements;
    return { cx: m[12], cz: m[14], H: b.max.y - b.min.y, W: Math.min(b.max.x - b.min.x, b.max.z - b.min.z) / 2, y0: 0, top: b.max.y };
  }
  // (where a new gift settles: a free spot round the trunk, on the floor or on top of others, no higher than LAYERS)
  function spot(F, az, g) {
    for (let tries = 0; tries < 40; tries++) {
      const a = az + rnd(-.8, .8) * (1 + tries / 15), rr = F.W * rnd(.62, 1.08) + g.r * .4;
      const x = F.cx + Math.sin(a) * rr, z = F.cz + Math.cos(a) * rr;
      let y = F.y0, under = 0;
      for (const o of list) {
        const dd = Math.hypot(o.tx - x, o.tz - z);
        if (dd < (o.r + g.r) * .72) { if (dd < (o.r + g.r) * .45 || o.r < g.r * .6) { y = 1e9; break; } if (o.ty + o.h > y) { y = o.ty + o.h; under = o.layer + 1; } }
      }
      if (y > 1e8 || under >= LAYERS || y + g.h > F.H * .2) continue;
      return { x, z, y, layer: under };
    }
    return null;
  }
  X.gift = (n = [0, 0], cam) => {
    const tr = X.t; if (!tr) return false;
    if (!ready && !init(tr)) return false;
    if (list.length >= MAX) return true;
    const F = frame(); cam = cam || X.cam;
    const camAz = Math.atan2(cam.position.x - F.cx, cam.position.z - F.cz);
    const g = make(F.H * rnd(.055, .1));
    const at = spot(F, camAz + n[0] * 1.1, g);
    if (!at) return true;
    // (it leaves the tree high up on the side toward where it lands)
    const a = Math.atan2(at.x - F.cx, at.z - F.cz), hy = F.H * rnd(.55, .7), rad = F.W * (1 - hy / F.H) * .9 + g.r;
    const s0 = new T.C(F.cx + Math.sin(a) * rad, hy, F.cz + Math.cos(a) * rad);
    const drop = s0.y - at.y, tf = Math.sqrt(2 * drop / G) * .9 + .15;
    const o = { ...g, tx: at.x, tz: at.z, ty: at.y, layer: at.layer, p: s0, v: new T.C((at.x - s0.x) / tf, 1.2, (at.z - s0.z) / tf),
      yaw: rnd(0, 6.28), yawTo: rnd(0, 6.28), spin: new T.C(rnd(-4, 4), rnd(-3, 3), rnd(-4, 4)), rot: new T.C(rnd(-1, 1), 0, rnd(-1, 1)), t: 0, state: 0, bounce: 0, born: performance.now() };
    o.grp.position.copy(s0); scene.add(o.grp); scene.add(o.sh); o.sh.position.set(at.x, at.y + .01 + at.layer * .001, at.z); o.sh.visible = at.layer === 0;
    list.push(o); busy++; X.sfx && X.sfx('present'); window.__giftBusy = true; wake(); return true;
  };
  X.giftClear = () => { for (const o of list) { o.state = 3; o.t = 0; } if (list.length) { busy = list.length; window.__giftBusy = true; wake(); } };
  X.giftCount = () => list.length; X._g = () => ({ F: frame(), l: list.map(o => [o.state, +o.p.x.toFixed(2), +o.p.y.toFixed(2), +o.p.z.toFixed(2), +o.ty.toFixed(2), o.layer]) });
  const wake = () => window.__scene && window.__scene.wake();
  let last = 0;
  function step(dt) {
    let moving = 0;
    for (const o of list) {
      if (o.state === 0) { // flying
        o.t += dt; o.v.y -= G * dt; o.p.addScaledVector(o.v, dt);
        o.rot.x += o.spin.x * dt; o.rot.z += o.spin.z * dt; o.yaw += o.spin.y * dt;
        const k = Math.min(1, o.t / .55); o.p.x += (o.tx - o.p.x) * k * .08; o.p.z += (o.tz - o.p.z) * k * .08;
        if (o.p.y <= o.ty && o.v.y < 0) { o.p.set(o.tx, o.ty, o.tz); o.state = 1; o.t = 0; X.sfx && X.sfx('land', o.layer * 3 + Math.floor(Math.random() * 3)); o.impact = Math.min(1, -o.v.y / 8); o.r0 = o.rot.clone(); }
        moving++;
      } else if (o.state === 1) { // landing: a hop, a squash, settle flat
        o.t += dt; const u = Math.min(1, o.t / .55);
        const hop = Math.max(0, Math.sin(Math.min(1, o.t / .3) * Math.PI)) * o.h * .25 * o.impact;
        o.p.y = o.ty + hop;
        const e = 1 - Math.pow(1 - u, 3);
        o.rot.x = o.r0.x % (Math.PI / 2) * (1 - e); o.rot.z = o.r0.z % (Math.PI / 2) * (1 - e);
        const sq = 1 - .18 * o.impact * Math.sin(Math.min(1, o.t / .22) * Math.PI) * (1 - u);
        o.grp.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
        if (u >= 1) { o.state = 2; o.grp.scale.set(1, 1, 1); o.rot.set(0, 0, 0); o.p.y = o.ty; }
        moving++;
      } else if (o.state === 3) { // clearing
        o.t += dt; const u = Math.min(1, o.t / .35); o.grp.scale.setScalar(Math.max(.001, 1 - u)); o.sh.material.opacity = .55 * (1 - u);
        if (u >= 1) { scene.remove(o.grp); scene.remove(o.sh); o.dead = true; } else moving++;
      }
      if (!o.dead) { o.grp.position.copy(o.p); o.grp.rotation.set(o.rot.x, o.yaw, o.rot.z); }
    }
    if (list.some(o => o.dead)) list = list.filter(o => !o.dead);
    return moving;
  }
  window.__giftDraw = (R, cam, pencil) => {
    if (!ready || pencil || !list.length) return;
    const now = performance.now(), dt = last ? Math.min((now - last) / 1000, 1 / 20) : 1 / 60; last = now;
    let m = 0, rest = last ? Math.min((now - (window.__gLast || now)) / 1000, .5) : 1 / 60; window.__gLast = now;
    rest = Math.max(rest, dt); while (rest > 1e-4) { const h = Math.min(rest, 1 / 45); m = step(h); rest -= h; }
    if (!m) { window.__giftBusy = false; last = 0; window.__gLast = 0; }
    occ.matrixWorld.copy(X.t.mesh.matrixWorld);
    const ac = R.autoClear, rt = R.getRenderTarget();
    R.setRenderTarget(null); R.autoClear = false; R.clearDepth();
    R.render(scene, cam);
    R.autoClear = ac; R.setRenderTarget(rt);
  };
})();
