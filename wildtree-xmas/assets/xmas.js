// 水彩圣诞树 · 装扮玩法（Hark 改版；原作渲染 wild / tree.by.wild.builders，仅个人学习）
(() => {
  const ink = h => [1, 3, 5].map(i => -Math.log(Math.max(parseInt(h.slice(i, i + 2), 16) / 255, .01)));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const RED = '#c8202f', GOLD = '#d9a21b', WHITE = '#ffffff', GREEN = '#1e7a4a', BLUE = '#2f6db5', PURPLE = '#8a3fb5', SILVER = '#9a9aae', PINK = '#e77fa6';
  const CAP = 120; // 树上最多挂多少件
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
    if (k.top) { placeTop(B, e, t, P); return true; }
    if (k.present) return X.gift(n, cam);
    if (count(e) >= CAP) { X.toast(FULL); return true; }
    if (k.run) return garland(B, e, t, n, cam, P);
    if (!B.hang0(e, t, n, cam, P)) return false;
    dress(e.list[e.list.length - 1], k);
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

  X.random = () => cmd((B, e, t, cam, P) => {
    const room = CAP - count(e);
    if (room <= 0) { X.toast(FULL); return; }
    const b = box(t), pool = KINDS.filter(k => !k.run && !k.top && !k.present);
    const n = Math.min(room, Math.round(rnd(12, 16)));
    for (let i = 0; i < n; i++) {
      const r = onTree(B, t, b, cam, .1, .85); if (!r) continue;
      const x = B.mk(r[0], r[1]); dress(x, pick(pool)); x.born = B.clock + i * .05; e.list.push(x);
    }
    // (two garlands across the front, at two heights)
    const cx = 0;
    for (const [yy, d] of [[rnd(.1, .16), .3], [rnd(-.04, .02), .6], [rnd(-.2, -.14), .9]]) if (count(e) + 16 <= CAP) garland(B, e, t, [cx + rnd(-.05, .05), yy], cam, P, d);
    if (X.gift && X.giftCount() < 6) for (let i = 0; i < 5; i++) setTimeout(() => X.gift([rnd(-1, 1), 0], cam), 400 + i * 260);
    if (!e.list.some(x => x.k === 'top')) placeTop(B, e, t, P);
    if (count(e) >= CAP) X.toast(FULL);
    B.calm();
  });
  X.clear = () => cmd((B, e) => { X.giftClear && X.giftClear(); for (const x of e.list) if (x.state === 0 && !x.fx) { if (x.fixed && x.wc) { x.hook.copy(x.wc); x.d.set(0, 0, 0); } x.fixed = false; B.letGo(x, Math.random() * .5); } });

  // ---- 质感：每种都是原作参数的一组取值
  const BASE = { paperColor: '#f5f3f0', paperTexture: .25, paperHighlights: .3, darkest: .5, snowfallColor: '#fbfaf5', snowfallFar: 0, baubleGlow: 0, snowfallAmount: .7,
    inkStrength: 2.25, saturation: .96, edge: .96, grain: .5, treePencilStrength: .36, treePencilColor: '#55585e', treePencilWidth: 1.9, treeStrokePigment: .95, floorStrokePigment: .95,
    baubleSize: 22, baubleShake: 16, baublePigment: .6, baubleHighlight: .13, meltAmount: .7, meltStains: .62 };
  const LOOKS = {
    water: {},
    gold: { baubleHighlight: .18 },
    night: { paperColor: '#3e4b6d', paperTexture: .1, paperHighlights: .04, darkest: .12, snowfallColor: '#9aa6c0', snowfallFar: .85, baubleGlow: .3, snowfallAmount: .9 },
    pencil: { treePencilStrength: 1, treePencilWidth: 2.6, treePencilColor: '#3b3f48', treeStrokePigment: .7, paperTexture: .45, grain: .8 },
    kraft: { paperColor: '#e6d6ba', paperTexture: .5, paperHighlights: .15, saturation: .72, darkest: .42, snowfallColor: '#fffaf0', grain: .7 },
    bold: { inkStrength: 3.1, saturation: 1.18, edge: 1, darkest: .35, meltStains: .9, baublePigment: .85 },
    candy: { paperColor: '#fbf1f3', inkStrength: 1.55, saturation: .85, darkest: .62, snowfallColor: '#ffffff', snowfallAmount: 1, baublePigment: .45 },
  };
  X.LOOKS = [['water', '原版水彩'], ['gold', '撒金粉'], ['night', '闪光夜灯'], ['pencil', '彩铅手绘'], ['kraft', '牛皮纸'], ['bold', '浓墨重彩'], ['candy', '糖霜粉彩']];
  X.effect = fx => {
    if (fx === X.fx) return;
    X.fx = fx;
    cmd((B, e, t, cam, P) => {
      e.list = e.list.filter(x => !x.fx);
      if (fx === 'gold') speck(B, e, t, P, box(t), cam, 150, GLITTER);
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
    const want = { ...BASE, ...LOOKS[X.fx], ...palette() }, o = {};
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
      if (isWX) { X.toast('长按照片保存到相册'); setTimeout(() => X.view(0), 700); return; }
      const how = await X.saveShot(sh, false);
      X.toast(how === 'download' ? '已保存到手机' : '已保存');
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
      const how = await X.saveShot(sh, false);
      X.toast(how === 'download' ? '视频已保存到手机' : '已保存');
    };
    r.start(500); X.rec = r; X.recAt = Date.now(); document.documentElement.classList.add('xm-rec'); shutterSound('rec');
    const lab = $('xm-rec-t');
    X.recT = setInterval(() => { const t = Math.floor((Date.now() - X.recAt) / 1000); lab && (lab.textContent = `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`); if (t >= 60) X.record(); }, 250);
  };
  // (the latest shot, large, with save and share; long-press also saves an image)
  X.view = i => {
    const sh = X.shots[i]; if (!sh) return;
    const v = $('xm-view'), box = $('xm-view-m');
    box.innerHTML = sh.video ? `<video src="${sh.url}" controls playsinline autoplay loop></video>` : `<img src="${sh.url}" alt="">`;
    v.classList.add('on'); v.dataset.i = i;
  };
  addEventListener('xmas-ready', () => { applyLook(); });
})();
