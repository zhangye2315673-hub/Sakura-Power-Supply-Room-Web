// 水彩圣诞树 · 装扮玩法（Hark 改版；原作渲染 wild / tree.by.wild.builders，仅个人学习）
(() => {
  const ink = h => [1, 3, 5].map(i => -Math.log(Math.max(parseInt(h.slice(i, i + 2), 16) / 255, .01)));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const RED = '#c8202f', GOLD = '#d9a21b', WHITE = '#ffffff';
  // id, 名称, 形状 kind, 大小, 颜色候选, 第二色, 发光
  const KINDS = [
    { id: 'ball', name: '彩球', kind: 0, sc: 1, inks: [RED, GOLD, '#2f6db5', '#9a9aae', '#1e7a4a', '#8a3fb5'], ink2: '#c9a04a' },
    { id: 'glass', name: '玻璃球', kind: 1, sc: 1.05, inks: ['#8fcbe3', '#f0a9bd', '#bfa8f0', '#a8e0c4'], ink2: '#a0a0a8' },
    { id: 'bell', name: '铃铛', kind: 2, sc: 1.15, inks: [GOLD, '#c9a04a'], ink2: '#6b4c10' },
    { id: 'cane', name: '拐杖糖', kind: 3, sc: 1.35, inks: ['#d0202a'], ink2: WHITE },
    { id: 'ginger', name: '姜饼人', kind: 4, sc: 1.4, inks: ['#b5651d'], ink2: WHITE },
    { id: 'gift', name: '礼物', kind: 5, sc: 1.15, inks: [RED, '#1e7a4a', '#2f6db5', '#8a3fb5'], ink2: '#e0b030' },
    { id: 'flake', name: '雪花', kind: 6, sc: 1.3, inks: ['#7fa7d9', '#a9c4e8'] },
    { id: 'cone', name: '松果', kind: 7, sc: 1.15, inks: ['#7a4a26'], ink2: '#c08a52' },
    { id: 'star', name: '星星', kind: 8, sc: 1.2, inks: ['#e8b923', '#f0c94a'] },
    { id: 'bow', name: '蝴蝶结', kind: 9, sc: 1.2, inks: ['#c41e3a'], ink2: '#7d0f22' },
    { id: 'sock', name: '袜子', kind: 10, sc: 1.35, inks: [RED, '#1e7a4a'], ink2: WHITE },
    { id: 'light', name: '彩灯', kind: 11, sc: .55, inks: ['#ff4f4f', '#ffc93a', '#4fbfff', '#6fe07f', '#ff7fd4'], ink2: '#6a6a6a', glow: 1 },
    { id: 'garland', name: '灯串', kind: 11, sc: .5, inks: ['#ff4f4f', '#ffc93a', '#4fbfff', '#6fe07f', '#ff7fd4'], ink2: '#6a6a6a', glow: 1, run: true },
    { id: 'top', name: '树顶星', kind: 12, sc: 3, inks: ['#e8b923'], top: true },
  ];
  const X = window.__xmas = { sel: 'ball', q: [], hue: 220, sat: 1, lum: 1, fx: 'water', twinkle: false };
  const kindOf = id => KINDS.find(k => k.id === id);

  function dress(x, k) {
    x.kind = k.kind; x.sc = k.sc; x.k = k.id;
    x.ink = ink(pick(k.inks)); x.ink2 = k.ink2 ? ink(k.ink2) : x.ink; x.glow = k.glow || 0;
  }
  const scene = () => window.__scene;
  const wake = () => { const s = scene(); if (s) { s.redraw(); s.wake(); } };

  // (a tap: take one off when it lands on one, else hang what is picked)
  window.__xmasHang = (B, e, t, n, cam, P) => {
    let best = null, bd = 1e9;
    for (const x of e.list) {
      if (x.state !== 0 || x.fixed || !x.wc || x.gone > 0 || x.going >= 0) continue;
      const v = x.wc.clone().project(cam);
      if (v.z > 1) continue;
      const d = Math.hypot((v.x - n[0]) * cam.aspect, v.y - n[1]);
      if (d < bd) { bd = d; best = x; }
    }
    if (best && bd < .045 * (best.sc || 1) + .012) { B.letGo(best, 0); B.calm(); return true; }
    const k = kindOf(X.sel); if (!k) return false;
    if (k.top) { placeTop(B, e, t, P); return true; }
    if (k.run) {
      let ok = false, m = 9;
      for (let i = 0; i < m; i++) {
        const f = i / (m - 1) - .5;
        const p = [n[0] + f * .32 / Math.max(cam.aspect, .4) * .55, n[1] - .035 * (1 - 4 * f * f)];
        if (B.hang0(e, t, p, cam, P)) { const x = e.list[e.list.length - 1]; dress(x, k); x.ink = ink(k.inks[i % k.inks.length]); x.born = B.clock + i * .04; ok = true; }
      }
      return ok;
    }
    if (!B.hang0(e, t, n, cam, P)) return false;
    dress(e.list[e.list.length - 1], k);
    return true;
  };

  function box(t) {
    const g = t.mesh.geometry; g.boundingBox || g.computeBoundingBox();
    const b = g.boundingBox.clone().applyMatrix4(t.mesh.matrixWorld); return b;
  }
  function placeTop(B, e, t, P) {
    e.list = e.list.filter(x => x.k !== 'top');
    const b = box(t), m = t.mesh.matrixWorld.elements, cx = m[12], cz = m[14];
    B.raycaster.set(B.V3(cx, b.max.y + 2, cz), B.V3(0, -1, 0));
    const hit = B.raycaster.intersectObject(t.mesh, false)[0];
    const top = hit ? hit.point : B.V3(cx, b.max.y, cz);
    const o = t.mesh.worldToLocal(top.clone());
    const x = B.mk(o, B.V3(0, 0, 0)); dress(x, kindOf('top')); x.fixed = true;
    x.point.y -= B.radius(x, P) + P.baubleString / 100 - B.radius(x, P) * .7;
    e.list.push(x); B.calm();
  }
  // (a point on the tree from any side, by a ray toward its trunk)
  function onTree(B, t, b, lo = .1, hi = .92) {
    const m = t.mesh.matrixWorld.elements, cx = m[12], cz = m[14], H = b.max.y - b.min.y;
    for (let i = 0; i < 6; i++) {
      const y = b.min.y + H * (lo + (hi - lo) * Math.random()), a = Math.random() * 6.2832, R = H * 3;
      B.raycaster.set(B.V3(cx + Math.cos(a) * R, y, cz + Math.sin(a) * R), B.V3(-Math.cos(a), 0, -Math.sin(a)));
      const h = B.raycaster.intersectObject(t.mesh, false)[0];
      if (h) {
        const o = t.mesh.worldToLocal(h.point.clone()), l = B.V3(o.x, 0, o.z);
        l.lengthSq() < 1e-6 ? l.set(1, 0, 0) : l.normalize(); return [o, l];
      }
    }
    return null;
  }
  function speck(B, e, t, P, b, n, k) {
    for (let i = 0; i < n; i++) {
      const r = onTree(B, t, b, .08, .95); if (!r) continue;
      const x = B.mk(r[0], r[1]); dress(x, k); x.fixed = true; x.fx = true; x.born = B.clock + Math.random() * .8;
      x.point.y -= B.radius(x, P) + P.baubleString / 100; x.point.addScaledVector(r[1], -B.radius(x, P) * .2);
      e.list.push(x);
    }
  }
  const GLITTER = { id: 'glitter', kind: 13, sc: .38, inks: ['#d4a017', '#e6b422', '#c9962a', '#f0d060'] };
  const FROST = { id: 'frost', kind: 14, sc: 1.0, inks: [WHITE] };

  window.__xmasTick = (B, e, t, cam, P) => { X.B = B; X.e = e; X.t = t; while (X.q.length) X.q.shift()(B, e, t, cam, P); };
  const cmd = f => { X.q.push(f); wake(); };

  X.random = () => cmd((B, e, t, cam, P) => {
    const b = box(t), pool = KINDS.filter(k => !k.run && !k.top);
    for (let i = 0; i < 22; i++) {
      const r = onTree(B, t, b, .1, .85); if (!r) continue;
      const x = B.mk(r[0], r[1]); dress(x, pick(pool)); x.born = B.clock + i * .05; e.list.push(x);
    }
    if (!e.list.some(x => x.k === 'top')) placeTop(B, e, t, P);
    B.calm();
  });
  X.clear = () => cmd((B, e) => { for (const x of e.list) if (x.state === 0 && !x.fx) { if (x.fixed && x.wc) { x.hook.copy(x.wc); x.d.set(0, 0, 0); } x.fixed = false; B.letGo(x, Math.random() * .5); } });
  X.effect = fx => { X.fx = fx; cmd((B, e, t, cam, P) => {
    e.list = e.list.filter(x => !x.fx);
    const b = box(t);
    if (fx === 'gold') speck(B, e, t, P, b, 420, GLITTER);
    if (fx === 'frost') speck(B, e, t, P, b, 240, FROST);
  }); X.twinkle = fx === 'gold'; window.__xmasTwinkle = X.twinkle; applyLook(); };

  // ---- 树色
  const hsl = (h, s, l) => { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return '#' + [f(0), f(8), f(4)].map(v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join(''); };
  const DAY = { baubleSize: 22, paperColor: '#f5f3f0', paperTexture: .25, paperHighlights: .3, darkest: .5, snowfallColor: '#fbfaf5', snowfallFar: 0, baubleGlow: 0, snowfallAmount: .7 };
  const NIGHT = { baubleSize: 22, paperColor: '#3e4b6d', paperTexture: .1, paperHighlights: .04, darkest: .12, snowfallColor: '#9aa6c0', snowfallFar: .85, baubleGlow: 1, snowfallAmount: .9 };
  function palette() {
    const h = X.hue, s = X.sat, L = X.lum, night = X.fx === 'night';
    const c = (S, l) => hsl(h, Math.min(100, S * s), Math.max(4, Math.min(96, l * L + (L > 1 ? (100 - l) * (L - 1) * .0 : 0))));
    return night
      ? { paletteLight: c(35, 72), paletteShade: c(29, 41), paletteDeep: c(41, 14), paletteCast: c(38, 27) }
      : { paletteLight: c(50, 81), paletteShade: c(52, 66), paletteDeep: c(46, 44), paletteCast: c(55, 65) };
  }
  function applyLook() {
    const s = scene(); if (!s) return;
    const o = { ...(X.fx === 'night' ? NIGHT : DAY), ...palette() };
    if (X.fx === 'frost') o.snowfallAmount = 1.3;
    document.documentElement.classList.toggle('night', X.fx === 'night');
    s.set(o); for (const k of Object.keys(o)) s.finished?.(k); wake();
  }
  X.color = (h, sat = 1, lum = 1) => { X.hue = h; X.sat = sat; X.lum = lum; applyLook(); };
  X.KINDS = KINDS;
  addEventListener('xmas-ready', () => { applyLook(); });
})();
