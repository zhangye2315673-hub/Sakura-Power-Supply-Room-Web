// 水彩圣诞树 · 装扮玩法（Hark 改版；原作渲染 wild / tree.by.wild.builders，仅个人学习）
(() => {
  const ink = h => [1, 3, 5].map(i => -Math.log(Math.max(parseInt(h.slice(i, i + 2), 16) / 255, .01)));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const RED = '#c8202f', GOLD = '#d9a21b', WHITE = '#ffffff', GREEN = '#1e7a4a', BLUE = '#2f6db5', PURPLE = '#8a3fb5', SILVER = '#9a9aae', PINK = '#e77fa6';
  const CAP = 300; // 树上最多挂多少件（满了就让最早的一件掉下来，不提示）
  // kind 形状, sc 大小, vars 造型数, inks 主色, ink2s 第二色, size 大小随机范围
  const KINDS = [
    { id: 'ball', name: '彩球', kind: 0, sc: 1, vars: 5, inks: [RED, GOLD, BLUE, SILVER, GREEN, PURPLE, PINK], ink2s: [WHITE, GOLD, RED, '#f3e6b0'], size: [.6, 1.45] },
    { id: 'glass', name: '玻璃球', kind: 1, sc: 1.05, vars: 3, inks: ['#8fcbe3', '#f0a9bd', '#bfa8f0', '#a8e0c4', '#f4d58a'], size: [.7, 1.35] },
    { id: 'bell', name: '铃铛', kind: 2, sc: 1.15, vars: 3, inks: [GOLD, '#c9a04a', SILVER, RED], ink2s: [RED, GREEN, GOLD], size: [.7, 1.3] },
    { id: 'cane', name: '拐杖糖', kind: 3, sc: 1.35, vars: 3, inks: ['#d0202a', GREEN, '#e05a9a'], ink2s: [WHITE], size: [.75, 1.3] },
    { id: 'ginger', name: '姜饼人', kind: 4, sc: 1.4, vars: 5, inks: ['#b5651d', '#a0521a', '#c27a33'], ink2s: [WHITE, '#ffd9e0'], size: [.75, 1.3] },
    { id: 'gift', name: '礼物', kind: 5, sc: 1.15, vars: 5, inks: [RED, GREEN, BLUE, PURPLE, GOLD, PINK, WHITE, '#2a9d9d'], ink2s: [GOLD, RED, WHITE, GREEN, SILVER], size: [.7, 1.4] },
    { id: 'present', name: '礼物堆', present: true, inks: ['#c8202f'] },
    { id: 'flake', name: '雪花', kind: 6, sc: 1.3, vars: 3, inks: ['#7fa7d9', '#a9c4e8', '#9fb7e0', '#c0d4f0'], size: [.6, 1.4] },
    { id: 'cone', name: '松果', kind: 7, sc: 1.15, vars: 3, inks: ['#7a4a26', '#8a5a30'], ink2s: ['#c08a52'], size: [.75, 1.3] },
    { id: 'star', name: '星星', kind: 8, sc: 1.2, vars: 4, inks: ['#e8b923', '#f0c94a', SILVER, RED], ink2s: [RED, WHITE, GOLD], size: [.6, 1.35] },
    { id: 'bow', name: '蝴蝶结', kind: 9, sc: 1.2, vars: 3, inks: ['#c41e3a', GOLD, BLUE, GREEN, PINK], ink2s: ['#7d0f22', '#8a6a10', WHITE], size: [.75, 1.3] },
    { id: 'sock', name: '袜子', kind: 10, sc: 1.35, vars: 4, inks: [RED, GREEN, BLUE, PURPLE], ink2s: [WHITE], size: [.75, 1.3] },
    { id: 'light', name: '彩灯', kind: 11, sc: .55, vars: 1, inks: ['#ff4f4f', '#ffc93a', '#4fbfff', '#6fe07f', '#ff7fd4'], ink2s: ['#6a6a6a'], glow: .55, size: [.8, 1.2] },
    { id: 'garland', name: '灯串', kind: 11, sc: .5, vars: 1, inks: ['#ff4f4f', '#ffc93a', '#4fbfff', '#6fe07f', '#ff7fd4'], ink2s: ['#6a6a6a'], glow: .55, run: true },
    { id: 'top', name: '树顶星', kind: 12, sc: 3, vars: 1, inks: ['#e8b923'], top: true },
  ];
  const X = window.__xmas = { sel: 'ball', q: [], hue: 220, sat: 1, lum: 1, fx: 'water' };
  window.__xmasMusic = true; window.__xmasIn = 0;
  const M = X.music = { bps: 2.05, pos: 0, t0: 0, timer: 0, until: 0 };
  M.tick = () => {
    const j = globalThis.__xmasJ, y = globalThis.__xmasY, D = globalThis.__xmasD;
    const want = X.show || performance.now() < M.until;
    if (!want || !j || !j.on) { clearInterval(M.timer); M.timer = 0; M.ac = null; j && j.hold(false); return; }
    const ac = j.wake(); if (!ac || !y || !D) return;
    if (M.ac !== ac) { M.ac = ac; M.t0 = ac.currentTime + .05 - M.pos / M.bps; }
    const L = D.length ? 67 : 0, now = ac.currentTime, ahead = now + .18;
    let b0 = (M.last ?? (now - M.t0) * M.bps), b1 = (ahead - M.t0) * M.bps;
    for (let b = Math.floor(b0 / L) * L; b < b1; b += L) for (const nt of D) { const at = b + nt.at; if (at >= b0 && at < b1) y.pluck(nt, M.t0 + at / M.bps); }
    M.last = b1; M.pos = (now - M.t0) * M.bps;
  };
  M.run = (ms = 0) => { if (ms) M.until = Math.max(M.until, performance.now() + ms); if (!M.timer) { const j = globalThis.__xmasJ; if (!j || !j.on) return; j.hold(true); M.last = undefined; M.ac = null; M.timer = setInterval(M.tick, 40); M.tick(); } };
  addEventListener('xmas-ready', () => { const c = window.__scene && window.__scene.controls; c && c.addEventListener('change', () => { if (!X.show && c.state !== -1) M.run(450); }); });
  for (const ev of ['pointermove']) addEventListener(ev, e => { if (e.buttons && !X.show && e.target && e.target.tagName === 'CANVAS') M.run(450); }, { passive: true });
  const kindOf = id => KINDS.find(k => k.id === id);
  // ---- 音效：每种道具一个声音，都在 C 大调五声音阶里，叠在一起也好听
  globalThis.__xmasNoHang = true;
  const PENTA = [0, 2, 4, 7, 9], nfreq = (deg, oct = 6) => 261.63 * 2 ** (oct - 4 + (PENTA[((deg % 5) + 5) % 5] + 12 * Math.floor(deg / 5)) / 12);
  let sfxN = 0, sfxT = 0;
  function A() { const j = globalThis.__xmasJ; const ac = j && j.wake && j.wake(); if (!ac) return null; return ac; }
  function out(ac) { return globalThis.__xmasOut || ac.destination; }
  function tone(ac, f, t, dur, g, type = 'sine', f2 = 0, att = .004) {
    const o = ac.createOscillator(), v = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur * .6);
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + att); v.gain.exponentialRampToValueAtTime(g / 800, t + dur);
    o.connect(v).connect(out(ac)); o.start(t); o.stop(t + dur + .05);
  }
  let nbuf;
  function noise(ac, t, dur, g, type, f, Q = 1, f2 = 0) {
    if (!nbuf || nbuf.sampleRate !== ac.sampleRate) { nbuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = nbuf; fl.type = type; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur); fl.Q.value = Q;
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .005); v.gain.exponentialRampToValueAtTime(g / 500, t + dur);
    s.connect(fl).connect(v).connect(out(ac)); s.start(t, Math.random() * .5); s.stop(t + dur + .05);
  }
  const SFX = {
    ball: (ac, t, d) => { const f = nfreq(d, 6); tone(ac, f, t, .5, .16); tone(ac, f * 2.01, t, .25, .05); },
    glass: (ac, t, d) => { const f = nfreq(d + 2, 6); tone(ac, f, t, 1.1, .12); tone(ac, f * 1.5, t + .01, .7, .05); tone(ac, f * 3.02, t, .35, .03); },
    bell: (ac, t, d) => { for (let i = 0; i < 3; i++) { const f = 2300 + 260 * i + Math.random() * 120, u = t + i * .045; tone(ac, f, u, .35, .05); tone(ac, f * 2.76, u, .18, .02); } noise(ac, t, .12, .05, 'highpass', 6000); },
    cane: (ac, t, d) => { const f = nfreq(d, 5); tone(ac, f, t, .25, .13, 'triangle'); tone(ac, f * 1.5, t + .07, .25, .08, 'triangle'); },
    ginger: (ac, t, d) => { tone(ac, nfreq(d, 5) * 1.0, t, .09, .22); noise(ac, t, .04, .1, 'bandpass', 1400, 3); tone(ac, nfreq(d + 1, 5), t + .1, .09, .14); },
    gift: (ac, t) => { noise(ac, t, .12, .12, 'bandpass', 3200, .8); noise(ac, t + .06, .1, .08, 'bandpass', 2400, .8); tone(ac, 660, t + .02, .2, .07); },
    flake: (ac, t, d) => { for (let i = 0; i < 4; i++) tone(ac, nfreq(d + 7 - i, 6), t + i * .045, .45, .035); },
    cone: (ac, t) => { tone(ac, 320, t, .14, .2, 'sine', 260); noise(ac, t, .05, .1, 'lowpass', 700); },
    star: (ac, t, d) => { for (let i = 0; i < 3; i++) tone(ac, nfreq(d + i * 2, 6), t + i * .06, .45, .07); },
    bow: (ac, t) => { noise(ac, t, .22, .09, 'bandpass', 700, 2, 3200); },
    sock: (ac, t) => { tone(ac, 180, t, .22, .2, 'sine', 140); noise(ac, t, .1, .08, 'lowpass', 420); },
    light: (ac, t, d) => { tone(ac, nfreq(d, 6), t, .08, .04, 'square'); tone(ac, nfreq(d + 2, 6), t + .06, .1, .035, 'square'); },
    garland: (ac, t, d) => { for (let i = 0; i < 8; i++) tone(ac, nfreq(d + i, 5), t + i * .045, .2, .045, 'square'); },
    top: (ac, t) => { [0, 2, 4, 5, 7].forEach((k, i) => { tone(ac, nfreq(k, 5), t + i * .09, 1.2, .1); tone(ac, nfreq(k, 6), t + i * .09, .6, .03); }); },
    present: (ac, t) => { tone(ac, 420, t, .16, .1, 'sine', 900); noise(ac, t, .12, .05, 'bandpass', 2000, 1, 5000); },
    land: (ac, t, d) => { tone(ac, 150 + d * 8, t, .22, .25, 'sine', 95); noise(ac, t, .07, .09, 'lowpass', 600); },
    random: (ac, t) => { for (let i = 0; i < 12; i++) { tone(ac, nfreq(i, 5), t + i * .055, .9, .08, 'triangle'); } [10, 12, 14].forEach((k, i) => tone(ac, nfreq(k, 5), t + .7 + i * .08, .8, .05)); },
    clear: (ac, t) => { for (let i = 0; i < 9; i++) tone(ac, nfreq(12 - i, 5), t + i * .05, .5, .06, 'triangle'); },
    tick: (ac, t) => { tone(ac, 2400, t, .03, .025, 'triangle'); },
    look: (ac, t) => { for (let i = 0; i < 6; i++) tone(ac, nfreq(i * 2 + 5, 5), t + i * .04, .7, .04); },
  };
  X.sfx = (id, d) => {
    const now = performance.now(); if (now - sfxT < 25 && id !== 'land') return; sfxT = now;
    const ac = A(); const f = SFX[id]; if (!ac || !f) return;
    f(ac, ac.currentTime + .01, d ?? (sfxN++ % 7));
  };

  function dress(x, k, fixedSize) {
    const v = Math.floor(Math.random() * (k.vars || 1));
    x.kind = k.kind + 16 * v; x.k = k.id;
    x.sc = k.sc * (fixedSize ? 1 : k.size ? rnd(...k.size) : 1);
    const c1 = pick(k.inks); let c2 = k.ink2s ? pick(k.ink2s) : c1;
    if (c2 === c1 && k.ink2s && k.ink2s.length > 1) c2 = k.ink2s.find(c => c !== c1);
    x.ink = ink(c1); x.ink2 = ink(c2); x.glow = k.glow || 0;
  }
  const scene = () => window.__scene;
  const wake = () => { const s = scene(); if (s) { s.redraw(); s.wake(); } };
  const count = e => e.list.filter(x => x.state === 0 && !x.fx && x.k !== 'top').length;
  let toastT = 0;
  X.toast = msg => {
    let t = document.getElementById('xm-toast');
    if (!t) return; t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200);
  };
  const FULL = '挂满啦，树要塌啦！';

  // (a tap: take one off when it lands on one, else hang what is picked)
  window.__xmasHang = (B, e, t, n, cam, P) => {
    if (X.show) return false;
    let best = null, bd = 1e9;
    for (const x of e.list) {
      if (x.state !== 0 || x.fx || !x.wc || x.gone > 0 || x.going >= 0) continue;
      const v = x.wc.clone().project(cam);
      if (v.z > 1) continue;
      const d = Math.hypot((v.x - n[0]) * cam.aspect, v.y - n[1]);
      if (d < bd) { bd = d; best = x; }
    }
    if (best && bd < .04 * (best.sc || 1) + .01) { best.fixed = false; B.letGo(best, 0); B.calm(); return true; }
    const k = kindOf(X.sel); if (!k) return false;
    if (k.top) { placeTop(B, e, t, P); X.sfx('top'); return true; }
    if (k.present) return X.gift(n, cam);
    room(B, e, k.run ? 16 : 1);
    if (k.run) { const ok = garland(B, e, t, n, cam, P); ok && X.sfx('garland'); return ok; }
    if (!B.hang0(e, t, n, cam, P)) return false;
    dress(e.list[e.list.length - 1], k); X.sfx(k.id);
    return true;
  };
  function garland(B, e, t, n, cam, P, delay = 0) {
    const k = kindOf('garland'); let ok = false; const m = 16, c0 = Math.floor(Math.random() * 5), sag = rnd(.03, .055), w = rnd(.42, .56);
    for (let i = 0; i < m; i++) {
      const f = i / (m - 1) - .5;
      const p = [n[0] + f * w / Math.max(cam.aspect, .4) * .55, n[1] - sag * (1 - 4 * f * f)];
      if (B.hang0(e, t, p, cam, P)) { const x = e.list[e.list.length - 1]; dress(x, k, true); x.ink = ink(k.inks[(i + c0) % k.inks.length]); x.born = B.clock + delay + i * .03; ok = true; }
    }
    return ok;
  }

  function box(t) {
    const g = t.mesh.geometry; g.boundingBox || g.computeBoundingBox();
    return g.boundingBox.clone().applyMatrix4(t.mesh.matrixWorld);
  }
  // (the tree's tip: its highest vertex, in the tree's own space)
  function tip(B, t) {
    const a = t.mesh.geometry.attributes.position; let best = -1e9, bi = 0;
    for (let i = 0; i < a.count; i++) { const y = a.getY(i); if (y > best) { best = y; bi = i; } }
    return B.V3(a.getX(bi), a.getY(bi), a.getZ(bi));
  }
  function placeTop(B, e, t, P) {
    e.list = e.list.filter(x => x.k !== 'top');
    const o = tip(B, t);
    const x = B.mk(o, B.V3(0, 0, 0)); dress(x, kindOf('top'), true); x.fixed = true; x.kind = 12;
    x.seed[0] = .5; x.want = t.mesh.localToWorld(o.clone()); x.want.y += B.radius(x, P) * .55;
    e.list.push(x); B.calm();
  }
  // (a point on the tree from the side facing the camera, by a ray toward its trunk)
  function onTree(B, t, b, cam, lo = .1, hi = .92, front = true) {
    const m = t.mesh.matrixWorld.elements, cx = m[12], cz = m[14], H = b.max.y - b.min.y;
    const ca = Math.atan2(cam.position.x - cx, cam.position.z - cz);
    for (let i = 0; i < 8; i++) {
      const y = b.min.y + H * (lo + (hi - lo) * Math.random());
      const a = front ? ca + rnd(-1.1, 1.1) : Math.random() * 6.2832, R = H * 3;
      B.raycaster.set(B.V3(cx + Math.sin(a) * R, y, cz + Math.cos(a) * R), B.V3(-Math.sin(a), 0, -Math.cos(a)));
      const h = B.raycaster.intersectObject(t.mesh, false)[0];
      if (h) {
        const o = t.mesh.worldToLocal(h.point.clone()), l = B.V3(o.x, 0, o.z);
        l.lengthSq() < 1e-6 ? l.set(1, 0, 0) : l.normalize(); return [o, l];
      }
    }
    return null;
  }
  function speck(B, e, t, P, b, cam, n, k) {
    for (let i = 0; i < n; i++) {
      const r = onTree(B, t, b, cam, .08, .95, false); if (!r) continue;
      const x = B.mk(r[0], r[1]); dress(x, k, true); x.fixed = true; x.fx = true; x.born = B.clock + Math.random() * .8;
      x.point.y += -B.radius(x, P) * .2; x.point.addScaledVector(r[1], -B.radius(x, P) * .2);
      e.list.push(x);
    }
  }
  const GLITTER = { id: 'glitter', kind: 13, sc: .42, inks: ['#d4a017', '#e6b422', '#c9962a', '#f0d060'] };

  window.__xmasTick = (B, e, t, cam, P) => { X.B = B; X.e = e; X.t = t; X.cam = cam;
    // (the star's centre lands where the hook puts it: shift it once onto the tip)
    for (const x of e.list) if (x.want && x.wc && !x.adj) { x.adj = true; const d = x.want.clone().sub(x.wc); x.point.add(d); wake(); } while (X.q.length) X.q.shift()(B, e, t, cam, P); };
  const cmd = f => { X.q.push(f); wake(); };
  function room(B, e, n) {
    let over = count(e) + n - CAP; if (over <= 0) return;
    for (const x of e.list) { if (over <= 0) break; if (x.state === 0 && !x.fx && x.k !== 'top' && x.going < 0) { x.fixed = false; B.letGo(x, Math.random() * .3); over--; } }
  }

  // (a garland wound round the tree: a line of bulbs on its surface, from angle a0 through span, sagging between)
  function garland3(B, e, t, b, y0, a0, span, delay) {
    const k = kindOf('garland'), m = Math.round(14 + span * 4), c0 = Math.floor(Math.random() * 5), H = b.max.y - b.min.y, sag = H * rnd(.025, .04), rise = H * rnd(-.05, .05);
    const mm = t.mesh.matrixWorld.elements, cx = mm[12], cz = mm[14], R = H * 3; let n = 0;
    for (let i = 0; i < m; i++) {
      const f = i / (m - 1), a = a0 + span * f, y = b.min.y + H * y0 + rise * (f - .5) * 2 - sag * Math.sin(Math.PI * ((f * 3) % 1));
      B.raycaster.set(B.V3(cx + Math.sin(a) * R, y, cz + Math.cos(a) * R), B.V3(-Math.sin(a), 0, -Math.cos(a)));
      const h = B.raycaster.intersectObject(t.mesh, false)[0]; if (!h) continue;
      const o = t.mesh.worldToLocal(h.point.clone()), l = B.V3(o.x, 0, o.z); l.lengthSq() < 1e-6 ? l.set(1, 0, 0) : l.normalize();
      const x = B.mk(o, l); dress(x, k, true); x.ink = ink(k.inks[(i + c0) % k.inks.length]); x.born = B.clock + delay + i * .025; e.list.push(x); n++;
    }
    return n;
  }
  X.random = () => cmd((B, e, t, cam, P) => {
    X.sfx('random');
    const b = box(t), all = KINDS.filter(k => !k.run && !k.top && !k.present && k.id !== 'light');
    // (each press: a fresh pick of 4–7 kinds of ornament, hung all the way round)
    const pool = all.slice().sort(() => Math.random() - .5).slice(0, 4 + Math.floor(Math.random() * 4));
    const n = Math.round(rnd(40, 48)), gN = 4 + (Math.random() < .5 ? 1 : 0); room(B, e, n + gN * 26);
    const a0 = Math.random() * 6.2832;
    for (let i = 0; i < n; i++) {
      const r = onTree(B, t, b, cam, .1, .86, false); if (!r) continue;
      const x = B.mk(r[0], r[1]); dress(x, pick(pool)); x.born = B.clock + i * .04; e.list.push(x);
    }
    // (4–5 garlands, spread up the tree, each wound part way round from a different side)
    for (let g = 0; g < gN; g++) { const y0 = .2 + .62 * (g + rnd(.15, .85)) / gN; garland3(B, e, t, b, y0, a0 + g * 6.2832 / gN + rnd(-.3, .3), rnd(3.8, 4.6), .25 + g * .3); }
    if (X.gift && X.giftCount() < 8) { const g0 = Math.random(), gN = 8; for (let i = 0; i < gN; i++) setTimeout(() => X.gift([(((i + g0) / gN) * 2 - 1) * Math.PI / 1.1, 0], cam), 400 + i * 200); }
    if (!e.list.some(x => x.k === 'top')) placeTop(B, e, t, P);
    B.calm();
  });
  X.clear = () => cmd((B, e) => { X.sfx('clear'); X.giftClear && X.giftClear(); for (const x of e.list) if (x.state === 0 && !x.fx) { if (x.fixed && x.wc) { x.hook.copy(x.wc); x.d.set(0, 0, 0); } x.fixed = false; B.letGo(x, Math.random() * .5); } });

  // ---- 质感：每种都是原作参数的一组取值
  const BASE = { paperColor: '#f5f3f0', paperTexture: .25, paperHighlights: .3, darkest: .5, snowfallColor: '#fbfaf5', snowfallFar: 0, baubleGlow: 0, snowfallAmount: .7,
    inkStrength: 2.25, saturation: .96, edge: .96, grain: .5, treePencilStrength: .36, treePencilColor: '#55585e', treePencilWidth: 1.9, treeStrokePigment: .95, floorStrokePigment: .95,
    baubleSize: 30, baubleShake: 16, baublePigment: .6, baubleHighlight: .13, meltAmount: .7, meltStains: .62 };
  // ---- 质感：树本身的材质（树色 + 一层覆盖物），不动背景
  const SNOW = { id: 'snow', kind: 15, sc: .5, inks: ['#ffffff', '#fbfbf8', '#f4f7fb'] };
  // 每种质感 = 树的颜料三色(亮面/暗面/深处) + 描线 + 笔触参数；pal(c) 用当前树色生成，固定色的质感不跟色环
  const TREE0 = { treeTone: .3, treePencilStrength: .36, treePencilColor: '#55585e', treePencilWidth: 1.9, treeOutlineAmount: .03, treeOutlinePigment: .5, treeOutlineWidth: 6, treeStrokePigment: .95, treeStrokeBusy: .26, treeBaseShade: .9, treeCastShadow: .9, inkStrength: 2.25, baubleHighlight: .13 };
  // 质感 = 叠在树上的一层效果，不改树色（树色永远跟色环）
  const GOLDLEAF = { id: 'gl', kind: 13, sc: .4, inks: ['#d4a017', '#e6b422', '#c9962a', '#f0d060'], glow: .15 };
  const GOLDFLK = { id: 'gf', kind: 0, sc: .22, inks: ['#d9a21b', '#e8c25a', '#c9962a'] };
  const FROST = { id: 'fr', kind: 15, sc: .3, inks: ['#ffffff', '#f4f8fc'], glow: .35 };
  const FROSTSP = { id: 'fs', kind: 13, sc: .5, inks: ['#ffffff', '#eef6ff'], glow: .7 };
  const ICICLE = { id: 'ic', kind: 14, sc: 1.25, inks: ['#7fc4e6', '#9ad3ef', '#6bb6de'], ink2s: ['#ffffff'], glow: .3 };
  const BULB = { id: 'lt', kind: 0, sc: .3, inks: ['#ffd36a', '#ffe9a8', '#ffc24a', '#fff2c8'], glow: .9 };
  const BERRY = { id: 'be', kind: 0, sc: .3, inks: ['#c8202f', '#b5161d', '#d83a3a'], ink2s: ['#ffffff'] };
  const PINE = { id: 'pc', kind: 7, sc: .95, inks: ['#7a4a26', '#8a5a30'], ink2s: ['#c08a52'] };
  const LOOKS = {
    water: { name: '素树' },
    snow: { name: '覆雪银松', speck: [[SNOW, 300, [1, 1.7], 'up']] },
    gold: { name: '金箔粉', set: { baubleHighlight: .22 }, speck: [[GOLDLEAF, 150, [.6, 1.4]], [GOLDFLK, 160, [.6, 1.3]]] },
    frost: { name: '银霜边', set: { treePencilColor: '#ffffff', treePencilStrength: 1.6, treePencilWidth: 2.2 }, speck: [[FROST, 260, [.7, 1.1], 'up'], [FROSTSP, 120, [.7, 1.3]]] },
    night: { name: '闪光夜灯', set: { paperColor: '#3e4b6d', paperTexture: .1, paperHighlights: .04, darkest: .12, snowfallColor: '#9aa6c0', snowfallFar: .85, baubleGlow: .3, snowfallAmount: .9 } },
    lights: { name: '星光灯点', speck: [[BULB, 150, [.7, 1.2]]] },
    berry: { name: '红果松果', cluster: true },
  };
  X.LOOKS = Object.entries(LOOKS).map(([id, l]) => [id, l.name]);
  function speck2(B, e, t, P, cam, [k, n, size, how]) {
    const b = box(t);
    for (let i = 0; i < n; i++) {
      const r = onTree(B, t, b, cam, .07, .96, false); if (!r) continue;
      const x = B.mk(r[0], r[1]); dress(x, k, true); x.sc *= rnd(...size); x.ink2 = x.ink; x.glow = k.glow || 0;
      x.fixed = true; x.fx = true; x.born = B.clock + Math.random() * .9;
      const rad = B.radius(x, P);
      if (how === 'up') { x.point.y += rad * .55; x.point.addScaledVector(r[1], rad * .1); }
      else if (how === 'down') { x.point.y -= rad * .75; x.point.addScaledVector(r[1], rad * .15); }
      else { x.point.y -= rad * .2; x.point.addScaledVector(r[1], -rad * .2); }
      e.list.push(x);
    }
  }
  function berries(B, e, t, P, cam) {
    const b = box(t);
    for (let i = 0; i < 80; i++) {
      const r = onTree(B, t, b, cam, .07, .93, false); if (!r) continue;
      const cone = Math.random() < .35, born = B.clock + Math.random() * .9;
      if (cone) { const x = B.mk(r[0], r[1]); dress(x, PINE, true); x.sc *= rnd(.8, 1.2); x.fixed = true; x.fx = true; x.born = born; e.list.push(x); continue; }
      const m = 3 + (Math.random() < .5 ? 1 : 0), a0 = Math.random() * 6.28;
      for (let j = 0; j < m; j++) {
        const x = B.mk(r[0].clone(), r[1]); dress(x, BERRY, true); x.sc *= rnd(.85, 1.15); x.fixed = true; x.fx = true; x.born = born + j * .03;
        const rad = B.radius(x, P), a = a0 + j * 6.28 / m;
        x.point.y += Math.sin(a) * rad * 1.3; x.point.addScaledVector(B.V3(r[1].z, 0, -r[1].x), Math.cos(a) * rad * 1.3); x.point.addScaledVector(r[1], rad * .3);
        e.list.push(x);
      }
    }
  }
  X.effect = fx => {
    if (fx === X.fx || !LOOKS[fx]) return;
    X.fx = fx; const L = LOOKS[fx];
        X.sfx('look');
    cmd((B, e, t, cam, P) => {
      e.list = e.list.filter(x => !x.fx);
      if (L.speck) for (const sp of L.speck) speck2(B, e, t, P, cam, sp);
      if (L.cluster) berries(B, e, t, P, cam);
    });
    applyLook();
  };

  // ---- 树色
  const hsl = (h, s, l) => { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return '#' + [f(0), f(8), f(4)].map(v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join(''); };
  function palette() {
    const h = X.hue, s = X.sat, L = X.lum, night = X.fx === 'night';
    const c = (S, l) => hsl(h, Math.min(100, S * s), Math.max(4, Math.min(96, l * L)));
    return night
      ? { paletteLight: c(35, 72), paletteShade: c(29, 41), paletteDeep: c(41, 14), paletteCast: c(38, 27) }
      : { paletteLight: c(50, 81), paletteShade: c(52, 66), paletteDeep: c(46, 44), paletteCast: c(55, 65) };
  }
  let last = {};
  function applyLook() {
    const s = scene(); if (!s) return;
    const want = { ...BASE, ...TREE0, ...(LOOKS[X.fx].set || {}), ...palette() }, o = {};
    // (only what changed, so a switch repaints as little as it can)
    for (const k in want) if (last[k] !== want[k]) o[k] = want[k];
    last = want;
    document.documentElement.classList.toggle('night', X.fx === 'night');
    if (!Object.keys(o).length) return;
    s.set(o); for (const k of Object.keys(o)) s.finished?.(k); wake();
  }
  X.color = (h, sat = 1, lum = 1) => { X.hue = h; X.sat = sat; X.lum = lum; applyLook(); };
  X.KINDS = KINDS;

  // ---- 装扮好了：藏起界面，慢慢转，音乐盒响
  let spin = 0;
  X.showcase = on => {
    const s = scene(); if (!s) return;
    X.show = on;
    document.documentElement.classList.toggle('xm-show', on);
    const c = s.controls;
    
    cancelAnimationFrame(spin);
    if (on) {
      c.autoRotateSpeed = 1.1; c.autoRotate = true; M.run();
      const step = () => { s.wake(); spin = requestAnimationFrame(step); };
      spin = requestAnimationFrame(step);
    } else { c.autoRotate = false; if (X.rec) X.record(); }
    document.documentElement.classList.remove('xm-vid');
  };
  // ---- 相机：拍照 / 录像，真实保存到手机
  const $ = id => document.getElementById(id);
  const isWX = /MicroMessenger|QQ\//i.test(navigator.userAgent);
  const isWV = /; wv\)|Hark/i.test(navigator.userAgent);
  const isMob = X.mob = /Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && matchMedia('(pointer:coarse)').matches);
  const stamp = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`; };
  X.shots = [];
  function grab() {
    const s = scene(), cv = s.canvas, c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height;
    s.capture(c.getContext('2d')); return c;
  }
  function download(blob, name) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }
  // (save: the system share sheet where it takes files, so it can go straight to the gallery; else a download)
  X.saveShot = async (sh, viaShare = true) => {
    const file = new File([sh.blob], sh.name, { type: sh.blob.type });
    if (viaShare && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: '水彩圣诞树' }); sh.saved = true; return 'share'; } catch (e) { if (e && e.name === 'AbortError') return 'abort'; }
    }
    download(sh.blob, sh.name); sh.saved = true; return 'download';
  };
  function shutterSound(kind) {
    const ac = globalThis.__xmasJ && globalThis.__xmasJ.wake && globalThis.__xmasJ.wake(); if (!ac) return;
    const t = ac.currentTime, n = ac.sampleRate * .12, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) { const u = i / n; d[i] = (Math.random() * 2 - 1) * Math.exp(-u * (kind === 'rec' ? 9 : 14)) * (u < .4 || u > .5 ? 1 : .2); }
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = b; f.type = 'bandpass'; f.frequency.value = kind === 'rec' ? 900 : 2200; f.Q.value = .8; g.gain.value = .5;
    src.connect(f).connect(g).connect(ac.destination); src.start(t);
  }
  function flyIn(srcCanvasOrUrl, isVideo) {
    const fly = $('xm-fly'), th = $('xm-thumb'), r = th.getBoundingClientRect();
    const url = typeof srcCanvasOrUrl === 'string' ? srcCanvasOrUrl : srcCanvasOrUrl.toDataURL('image/jpeg', .7);
    fly.style.backgroundImage = `url(${url})`; fly.className = 'go0';
    fly.style.setProperty('--tx', `${r.left + r.width / 2 - innerWidth / 2}px`);
    fly.style.setProperty('--ty', `${r.top + r.height / 2 - innerHeight / 2}px`);
    fly.style.setProperty('--s', `${r.width / innerWidth}`);
    requestAnimationFrame(() => requestAnimationFrame(() => { fly.className = 'go1'; }));
    setTimeout(() => { fly.className = ''; th.style.backgroundImage = `url(${url})`; th.classList.add('has'); th.classList.toggle('vid', !!isVideo); th.classList.remove('pop'); void th.offsetWidth; th.classList.add('pop'); }, 700);
  }
  X.photo = () => {
    const c = grab();
    document.documentElement.classList.add('xm-flash'); setTimeout(() => document.documentElement.classList.remove('xm-flash'), 360);
    shutterSound('photo');
    flyIn(c);
    c.toBlob(async b => {
      const sh = { blob: b, name: `水彩圣诞树-${stamp()}.png`, url: URL.createObjectURL(b), video: false }; X.shots.unshift(sh);
      if (isWX || isWV) { const r = new FileReader(); r.onload = () => { sh.data = r.result; const im = document.querySelector('#xm-view-m img'); if (im && X.shots[0] === sh) im.src = sh.data; }; r.readAsDataURL(b); X.toast('长按照片保存到相册'); setTimeout(() => X.view(0), 700); return; }
      const how = await X.saveShot(sh, false);
      X.toast(isMob ? '已存到相册' : '已保存');
    }, 'image/png');
  };
  X.record = () => {
    if (X.rec) { X.rec.stop(); return; }
    const s = scene(); const st = s.canvas.captureStream(30);
    try {
      const ac = window.__xmasAC, out = window.__xmasOut;
      if (ac && out) { const d = ac.createMediaStreamDestination(); out.connect(d); X.recOut = d; d.stream.getAudioTracks().forEach(t => st.addTrack(t)); }
    } catch (_) {}
    const types = ['video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    const type = types.find(t => window.MediaRecorder && MediaRecorder.isTypeSupported(t)) || '';
    let r; try { r = new MediaRecorder(st, type ? { mimeType: type, videoBitsPerSecond: 8e6 } : {}); } catch (_) { X.toast('这个浏览器不支持录像'); return; }
    const parts = []; r.ondataavailable = ev => ev.data.size && parts.push(ev.data);
    r.onstop = async () => {
      try { X.recOut && window.__xmasOut.disconnect(X.recOut); } catch (_) {}
      st.getTracks().forEach(t => t.stop());
      X.rec = null; document.documentElement.classList.remove('xm-rec'); clearInterval(X.recT);
      shutterSound('rec'); flyIn(grab(), true);
      const mt = r.mimeType || type || 'video/webm', b = new Blob(parts, { type: mt });
      const sh = { blob: b, name: `水彩圣诞树-${stamp()}.${mt.includes('mp4') ? 'mp4' : 'webm'}`, url: URL.createObjectURL(b), video: true }; X.shots.unshift(sh);
      if (isWX) { X.toast('微信里存不了视频，请用浏览器打开'); return; }
      if (isWV) { X.toast('请用手机浏览器打开才能存视频'); return; }
      const how = await X.saveShot(sh, false);
      X.toast(isMob ? '视频已存到相册' : '已保存');
    };
    r.start(500); X.rec = r; X.recAt = Date.now(); document.documentElement.classList.add('xm-rec'); shutterSound('rec');
    const lab = $('xm-rec-t');
    X.recT = setInterval(() => { const t = Math.floor((Date.now() - X.recAt) / 1000); lab && (lab.textContent = `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`); if (t >= 30) X.record(); }, 250);
  };
  // (the latest shot, large, with save and share; long-press also saves an image)
  X.view = i => {
    const sh = X.shots[i]; if (!sh) return;
    const v = $('xm-view'), box = $('xm-view-m');
    box.innerHTML = sh.video ? `<video src="${sh.url}" controls playsinline autoplay loop></video>` : `<img src="${sh.data || sh.url}" alt="">`;
    v.classList.add('on'); v.dataset.i = i;
  };
  addEventListener('xmas-ready', () => { applyLook(); });
})();
