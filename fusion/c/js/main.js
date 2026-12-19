// C 纸艺水彩剧场 — paper-cut watercolour theatre diorama.
// Paper sheet / roughen / rng / colour helpers: paperkit-2d.js from xikhar/papercraft (MIT).
// Everything else (layer layout, watercolour painter, stage camera) written for this demo.
import * as THREE from 'three';
import { rng, mix, shade, paperSheet, normalMap, roughen } from './paperkit-2d.js';

const TAU = Math.PI * 2;
const PAPER = '#f6efdf';
const EDGE = '#efe3c8';
const isMobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
const PXU = isMobile ? 34 : 44; // texels per world unit for painted cards
const MAXTEX = isMobile ? 2048 : 2560;

// ---------------------------------------------------------------- renderer / scene
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.setClearColor(PAPER);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 200);
const stage = new THREE.Group();
scene.add(stage);

// warm low key from upper left, cool sky fill (shadows read soft blue-green, never grey)
const hemi = new THREE.HemisphereLight('#e6f3f8', '#f7ecd6', 0.7 * Math.PI);
scene.add(hemi);
const key = new THREE.DirectionalLight('#fff0d4', 0.5 * Math.PI);
key.position.set(-11, 12, 17);
key.target.position.set(0, 0, -1);
key.castShadow = true;
key.shadow.mapSize.set(isMobile ? 1536 : 2048, isMobile ? 1536 : 2048);
key.shadow.radius = 5;
key.shadow.bias = -0.0006;
key.shadow.normalBias = 0.02;
const sc = key.shadow.camera;
sc.left = -26; sc.right = 26; sc.top = 18; sc.bottom = -18; sc.near = 1; sc.far = 70;
scene.add(key, key.target);

// ---------------------------------------------------------------- shared paper textures
const _sh = paperSheet({ size: 256, color: '#f2ead8', seed: 11, fibres: 1.2, mottle: 0.08, grain: 0.05, tooth: 0.09 });
const sheet = _sh; const paperNormalImg = normalMap(sheet, 2.2);
function makeGranulation(size = 256, seed = 5) {
  const r = rng(seed);
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, size, size);
  for (let i = 0; i < size * size / 9; i++) {
    const x = r() * size, y = r() * size, s = 0.4 + r() * r() * 1.6;
    g.fillStyle = `rgba(${90 + r() * 40 | 0},${70 + r() * 40 | 0},${80 + r() * 50 | 0},${0.05 + r() * 0.16})`;
    g.fillRect(x, y, s, s);
  }
  return c;
}
const granImg = makeGranulation();

// ---------------------------------------------------------------- watercolour painter
function trace(g, pts) {
  g.beginPath();
  g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath();
}
function rgbaHex(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
function jitterPts(pts, r, amt) { return pts.map(([x, y]) => [x + (r() - 0.5) * amt, y + (r() - 0.5) * amt]); }

function makePainter(g, k, box, r) {
  const W = {
    g, k, r, box,
    fill(c, a = 1) { g.globalAlpha = a; g.fillStyle = c; g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, box.h + 2); g.globalAlpha = 1; },
    // vertical wash: stops [[y, colour], ...] in world units
    vwash(stops, a = 1) {
      const ys = stops.map((s) => s[0]);
      const y0 = Math.min(...ys), y1 = Math.max(...ys);
      const gr = g.createLinearGradient(0, y0, 0, y1);
      for (const [y, c] of stops) gr.addColorStop((y - y0) / (y1 - y0 || 1), c);
      g.globalAlpha = a; g.fillStyle = gr; g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, box.h + 2); g.globalAlpha = 1;
    },
    // a soft wet-in-wet bleed of colour (radial, no blur filter: cheap on phones)
    bleed(x, y, rad, c, a = 0.5, sy = 0.75) {
      g.save(); g.translate(x, y); g.scale(1, sy);
      const gr = g.createRadialGradient(0, 0, 0, 0, 0, rad);
      gr.addColorStop(0, rgbaHex(c, a)); gr.addColorStop(0.55, rgbaHex(c, a * 0.55)); gr.addColorStop(1, rgbaHex(c, 0));
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rad, 0, TAU); g.fill(); g.restore();
    },
    // pigment pooling at the wet edge of a wash
    wetEdge(pts, c, w = 0.22, a = 0.45, blurU = 0.06) {
      // soft pooled edge faked with nested strokes (no canvas blur filter: fast on phones)
      g.save(); g.strokeStyle = c; g.lineJoin = 'round'; trace(g, pts);
      g.globalAlpha = a * 0.3; g.lineWidth = w + blurU * 2; g.stroke();
      g.globalAlpha = a * 0.35; g.lineWidth = w * 0.6; g.stroke();
      g.globalAlpha = a * 0.45; g.lineWidth = w * 0.25; g.stroke();
      g.restore();
    },
    // cauliflower bloom: pale centre pushed out, darker ragged ring
    bloom(x, y, rad, c, ring) {
      W.bleed(x, y, rad, '#fbf6ea', 0.38, 0.8);
      const pts = []; const n = 28;
      for (let i = 0; i < n; i++) { const t = i / n * TAU, rr = rad * (0.85 + r() * 0.25); pts.push([x + Math.cos(t) * rr, y + Math.sin(t) * rr * 0.8]); }
      W.wetEdge(pts, ring || c, rad * 0.08, 0.28, rad * 0.06);
    },
    // a painted sub-shape: double wash + wet edge, clipped to itself
    shape(pts, c, o = {}) {
      const a = o.a ?? 0.9, edge = o.edge ?? shade(c, -0.28);
      g.save(); trace(g, jitterPts(pts, r, o.jit ?? 0.015)); g.clip();
      W.fill(c, a);
      if (o.top) { W.vwash([[o.top[0], rgbaHex(o.top[1], 0.75)], [o.top[2], rgbaHex(o.top[1], 0)]]); }
      if (o.side) { const [xs, cs, w] = o.side; const gr = g.createLinearGradient(xs - w, 0, xs, 0); gr.addColorStop(0, rgbaHex(cs, 0)); gr.addColorStop(1, rgbaHex(cs, 0.55)); g.fillStyle = gr; g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, box.h + 2); }
      if (o.paint) o.paint();
      W.wetEdge(pts, edge, o.ew ?? 0.08, o.ea ?? 0.55, o.eb ?? 0.025);
      g.restore();
    },
    // loose dabs (leaves, grass flecks)
    dabs(n, at, colors, size = [0.12, 0.25], a = 0.55) {
      for (let i = 0; i < n; i++) {
        const [x, y] = at(i); const s = size[0] + r() * (size[1] - size[0]);
        g.globalAlpha = a * (0.6 + r() * 0.4); g.fillStyle = colors[(r() * colors.length) | 0];
        g.beginPath(); g.ellipse(x, y, s, s * (0.55 + r() * 0.3), r() * Math.PI, 0, TAU); g.fill();
      }
      g.globalAlpha = 1;
    },
    stroke(pts, c, w, a = 0.6) {
      g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); g.stroke(); g.globalAlpha = 1;
    },
  };
  return W;
}

// ---------------------------------------------------------------- a cut card with thickness
const cards = [];
function makeCard(o) {
  const r = rng(o.seed || 1);
  const pts = o.rough === 0 ? o.pts : roughen(o.pts, r, { amp: o.amp ?? 0.028, step: o.step ?? 0.07, period: 20, keepBase: false });
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const pad = 0.08; x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
  const bw = x1 - x0, bh = y1 - y0;
  const k = Math.min(o.pxu ?? PXU, MAXTEX / bw, MAXTEX / bh);
  const cw = Math.ceil(bw * k), ch = Math.ceil(bh * k);
  const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
  const g = cv.getContext('2d');
  g.setTransform(k, 0, 0, -k, -x0 * k, y1 * k);
  const box = { x0, y0, x1, y1, w: bw, h: bh };
  const W = makePainter(g, k, box, r);
  g.save(); trace(g, pts); g.clip();
  W.fill(PAPER);
  if (o.paint) o.paint(W, pts);
  // paper tooth + pigment granulation (multiplied in device space)
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = 'multiply';
  g.globalAlpha = 0.28; g.fillStyle = g.createPattern(sheet, 'repeat'); g.fillRect(0, 0, cw, ch);
  g.globalAlpha = o.gran ?? 0.3; g.fillStyle = g.createPattern(granImg, 'repeat'); g.fillRect(0, 0, cw, ch);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  // pale lip just inside the cut (thin, uneven)
  g.setTransform(k, 0, 0, -k, -x0 * k, y1 * k);
  g.globalAlpha = 0.5; g.strokeStyle = '#fffaf0'; g.lineWidth = 0.05; trace(g, pts); g.stroke(); g.globalAlpha = 1;
  g.restore();

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const nTex = new THREE.CanvasTexture(paperNormalImg);
  nTex.wrapS = nTex.wrapT = THREE.RepeatWrapping;
  nTex.repeat.set(bw / 3.2, bh / 3.2);

  const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const thick = o.thick ?? 0.06;
  const geo = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false, curveSegments: 1 });
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) - x0) / bw, (pos.getY(i) - y0) / bh);
  geo.translate(0, 0, -thick);
  const front = new THREE.MeshLambertMaterial({ map: tex, normalMap: nTex, normalScale: new THREE.Vector2(0.35, 0.35) });
  const side = new THREE.MeshLambertMaterial({ color: o.edgeColor ?? EDGE });
  const mesh = new THREE.Mesh(geo, [front, side]);
  mesh.castShadow = o.cast ?? true; mesh.receiveShadow = o.receive ?? true;
  const holder = new THREE.Group();
  holder.add(mesh);
  holder.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0);
  (o.parent || stage).add(holder);
  cards.push(holder);
  return holder;
}

// ---------------------------------------------------------------- outline builders (y up)
function profile(x0, x1, base, f, step = 0.2) {
  const p = [[x1, base], [x0, base]];
  for (let x = x0; x <= x1 + 1e-6; x += step) p.push([x, f(x)]);
  return p;
}
const gauss = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
function cloudPts(w, h, r, bumps = 5) {
  const cs = [];
  for (let i = 0; i < bumps; i++) {
    const t = i / (bumps - 1);
    const rad = h * (0.35 + 0.5 * Math.sin(Math.PI * t) + r() * 0.15);
    cs.push([(t - 0.5) * (w - rad * 1.2), rad]);
  }
  const p = [];
  const n = 90;
  for (let i = 0; i <= n; i++) {
    const x = -w / 2 + (w * i) / n;
    let y = 0;
    for (const [cx, rad] of cs) { const d = x - cx; if (Math.abs(d) < rad) y = Math.max(y, Math.sqrt(rad * rad - d * d) * 0.9 + rad * 0.15); }
    p.push([x, Math.max(y, 0.02)]);
  }
  for (let i = n; i >= 0; i--) { const x = -w / 2 + (w * i) / n; const u = x / (w / 2); p.push([x, -0.12 * h * (1 - u * u)]); }
  return p;
}
function crownTree(R, trunkH, r, lob = 9) {
  const p = [];
  const tw = R * 0.13;
  p.push([-tw * 1.3, 0], [tw * 1.3, 0], [tw, trunkH]);
  const cy = trunkH + R * 0.85;
  const a0 = -Math.PI / 2 + 0.18, a1 = TAU - Math.PI / 2 - 0.18;
  for (let i = 0; i <= 60; i++) {
    const a = a0 + (a1 - a0) * (i / 60);
    const rr = R * (0.92 + 0.08 * Math.abs(Math.sin(a * lob / 2)) + 0.03 * Math.sin(a * 3 + r() * 0.2));
    p.push([Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.95]);
  }
  p.push([-tw, trunkH]);
  return { pts: p, cy };
}
function poplar(Wd, H, r) {
  const p = [[-0.08, 0], [0.08, 0], [0.08, 0.35]];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, a = -Math.PI / 2 + t * TAU;
    const y = 0.35 + H * (0.5 + 0.5 * Math.sin(a));
    const wob = 1 + 0.06 * Math.sin(t * 40);
    p.push([Math.cos(a) * Wd * 0.5 * wob * (1 - 0.25 * Math.max(0, Math.sin(a))), y]);
  }
  p.push([-0.08, 0.35]);
  return p;
}
function flowerPts(R, stem, petals = 5) {
  const p = [[-0.03, 0], [0.03, 0], [0.03, stem - R * 0.4]];
  const n = 70;
  for (let i = 0; i <= n; i++) {
    const a = -Math.PI / 2 + 0.25 + (TAU - 0.5) * (i / n);
    const rr = R * (0.62 + 0.38 * Math.abs(Math.cos(petals * (a + Math.PI / 2) / 2)));
    p.push([Math.cos(a) * rr, stem + Math.sin(a) * rr]);
  }
  p.push([-0.03, stem - R * 0.4]);
  return p;
}

// ---------------------------------------------------------------- the world
const C = {
  skyTop: '#9fd0ee', sky: '#cbe8f4', haze: '#f7eedb', peach: '#f6d9c4',
  far: '#b4d8d6', farLilac: '#c9cbe6', back: '#a3d5b3', mid: '#94cb92', mead: '#b6da8f',
  bank: '#8acb8c', fern: '#64b086', stream: '#86c3df', coral: '#ee8a74', cream: '#f5ebd6', mint: '#9fd8c4',
};

function buildWorld() {
  // sky backdrop
  makeCard({
    pts: [[-36, -14], [36, -14], [36, 24], [-36, 24]], rough: 0, z: -8.2, cast: false, receive: false, pxu: 14, seed: 2, gran: 0.2,
    paint(W) {
      W.vwash([[22, C.skyTop], [8, C.skyTop], [3, C.sky], [-0.5, C.haze], [-14, C.haze]]);
      const r = W.r;
      for (let i = 0; i < 26; i++) W.bleed(-34 + r() * 68, 1 + r() * 20, 2 + r() * 5, r() < 0.5 ? '#bfe1f2' : '#93c6e6', 0.2);
      for (let i = 0; i < 8; i++) W.bleed(-30 + r() * 60, -0.5 + r() * 3, 3 + r() * 4, C.peach, 0.3, 0.4);
      for (let i = 0; i < 6; i++) W.bloom(-30 + r() * 60, 6 + r() * 14, 1.5 + r() * 2.5, '#8bbfe0');
    },
  });

  const cloud = (x, y, z, w, h, seed, flip = 1) => {
    const r = rng(seed);
    const pts = cloudPts(w, h, r, 5 + (seed % 3)).map(([px, py]) => [px * flip, py]);
    return makeCard({
      pts, x, y, z, seed, amp: 0.035, pxu: PXU * 0.8, edgeColor: '#f7f1e3',
      paint(W) {
        W.fill('#fbf7ee');
        W.vwash([[h * 1.1, rgbaHex('#fffdf6', 0.9)], [h * 0.35, rgbaHex('#fdf8ee', 0.2)], [-0.2, rgbaHex('#a7c3e6', 0.65)]]);
        for (let i = 0; i < 6; i++) W.bleed((W.r() - 0.5) * w * 0.8, W.r() * h * 0.3, h * 0.5, '#b9c4ea', 0.32);
        for (let i = 0; i < 3; i++) W.bleed((W.r() - 0.5) * w * 0.6, h * 0.7, h * 0.4, '#fbe3cf', 0.35);
        W.wetEdge(pts, '#9fb6de', 0.16, 0.35, 0.05);
      },
    });
  };
  const clouds = [
    cloud(-9.5, 3.3, -7.0, 8.5, 2.4, 31), cloud(9.5, 3.9, -7.0, 9.5, 2.7, 32, -1), cloud(0.5, 7.4, -6.8, 7, 2.0, 37),
    cloud(-4.8, 5.0, -4.6, 5.2, 1.6, 33), cloud(7.4, 7.0, -3.8, 4.6, 1.4, 34, -1),
    cloud(-2.4, 9.6, -1.2, 3.8, 1.1, 35), cloud(-0.8, 2.7, -5.2, 3.6, 1.0, 36),
  ];

  // far hills
  const fFar = (x) => 0.3 + 1.2 * Math.sin(x * 0.23 + 1.0) + 0.55 * Math.sin(x * 0.53 + 2.1) + 1.2 * gauss(x, -10, 3);
  makeCard({
    pts: profile(-34, 34, -14, fFar, 0.25), z: -5.6, seed: 3, pxu: PXU * 0.7,
    paint(W) {
      W.vwash([[3.6, C.farLilac], [1.0, C.far], [-4, '#a8d3c9']]);
      for (let i = 0; i < 18; i++) W.bleed(-32 + W.r() * 64, -0.5 + W.r() * 2.5, 1.5 + W.r() * 2.5, W.r() < 0.5 ? '#c4d4ee' : '#9fd0c3', 0.35);
      W.stroke(Array.from({ length: 133 }, (_, i) => [-33 + i * 0.5, fFar(-33 + i * 0.5) - 0.06]), '#8dbcc0', 0.22, 0.3);
    },
  });

  // back hills + windmill
  const fBack = (x) => -0.6 + 2.0 * gauss(x, -4.4, 3.0) + 0.8 * Math.sin(x * 0.36 + 0.4) + 1.4 * gauss(x, 9.5, 3.5) + 0.25 * Math.sin(x * 1.3);
  const backPts = profile(-34, 34, -14, fBack, 0.2);
  makeCard({
    pts: backPts, z: -4.2, seed: 4, pxu: PXU * 0.8,
    paint(W, pts) {
      W.vwash([[3, '#bfe3c4'], [0.5, C.back], [-5, '#8cc9a5']]);
      for (let i = 0; i < 22; i++) W.bleed(-30 + W.r() * 60, -2 + W.r() * 4, 1 + W.r() * 2, W.r() < 0.5 ? '#c7e6a8' : '#86c4a8', 0.4);
      for (let i = 0; i < 5; i++) W.bloom(-20 + W.r() * 40, -1.5 + W.r() * 2, 0.9 + W.r(), '#6eb294');
      // field stripes
      for (let j = 0; j < 7; j++) { const yy = -1.6 - j * 0.45; W.stroke(Array.from({ length: 40 }, (_, i) => [-30 + i * 1.5, Math.min(fBack(-30 + i * 1.5) - 0.4, yy + Math.sin(i * 0.7 + j) * 0.12)]), '#7dbb93', 0.08, 0.35); }
      W.wetEdge(pts, '#6aa98c', 0.2, 0.4, 0.05);
    },
  });
  // windmill body
  const wmX = -4.4, wmY = fBack(wmX) - 0.25;
  const wmBody = [[-0.65, 0], [0.65, 0], [0.42, 2.3], [0.62, 2.35], [0.0, 3.05], [-0.62, 2.35], [-0.42, 2.3]];
  makeCard({
    pts: wmBody, x: wmX, y: wmY, z: -4.02, seed: 8, amp: 0.012,
    paint(W, pts) {
      W.shape([[-0.7, -0.1], [0.7, -0.1], [0.46, 2.32], [-0.46, 2.32]], C.cream, { side: [0.7, '#b7bfe0', 0.6], top: [2.3, '#fff8ea', 1.2] });
      W.shape([[-0.66, 2.3], [0.66, 2.3], [0, 3.1]], C.coral, { top: [3.0, '#f7b49d', 2.5], ew: 0.06 });
      W.shape([[-0.18, 0], [0.18, 0], [0.18, 0.5], [0, 0.66], [-0.18, 0.5]], '#c9876a', { a: 0.85 });
      W.shape([[-0.12, 1.35], [0.12, 1.35], [0.12, 1.65], [0, 1.75], [-0.12, 1.65]], '#7fb6c8', { a: 0.9 });
    },
  });
  // sails (rotate)
  const sails = [];
  for (let b = 0; b < 4; b++) {
    const a = b * Math.PI / 2 + 0.3, d = [Math.cos(a), Math.sin(a)], p = [-d[1], d[0]];
    const r0 = 0.22, R = 2.0, w0 = 0.09, w1 = 0.34;
    sails.push([d[0] * r0 - p[0] * w0, d[1] * r0 - p[1] * w0], [d[0] * R - p[0] * w0, d[1] * R - p[1] * w0],
      [d[0] * R + p[0] * w1, d[1] * R + p[1] * w1], [d[0] * 0.55 + p[0] * w1, d[1] * 0.55 + p[1] * w1], [d[0] * r0 + p[0] * w0, d[1] * r0 + p[1] * w0]);
  }
  const sailCard = makeCard({
    pts: sails, x: wmX, y: wmY + 2.35, z: -3.86, seed: 9, amp: 0.01, step: 0.05,
    paint(W, pts) {
      W.fill('#f8efdc');
      for (let b = 0; b < 4; b++) {
        const a = b * Math.PI / 2 + 0.3, d = [Math.cos(a), Math.sin(a)], p = [-d[1], d[0]];
        for (let t = 0.6; t <= 2.0; t += 0.28) W.stroke([[d[0] * t, d[1] * t], [d[0] * t + p[0] * 0.34, d[1] * t + p[1] * 0.34]], '#c98d73', 0.035, 0.7);
        W.stroke([[d[0] * 0.2, d[1] * 0.2], [d[0] * 2, d[1] * 2]], '#b0745d', 0.06, 0.8);
        W.bleed(d[0] * 1.4 + p[0] * 0.2, d[1] * 1.4 + p[1] * 0.2, 0.5, '#f6c0a8', 0.4);
      }
      W.bleed(0, 0, 0.25, '#b0745d', 0.9);
    },
  });

  // poplars on back hill
  [[-12.5, 1.7], [-11.6, 2.1], [-1.6, 1.5], [12.2, 2.0], [13.0, 1.6], [0.2, 1.2]].forEach(([x, h], i) => {
    const pts = poplar(0.62, h, rng(40 + i));
    makeCard({
      pts, x, y: fBack(x) - 0.3, z: -4.05 + 0.01 * i, seed: 40 + i, amp: 0.015,
      paint(W) {
        W.vwash([[h + 0.4, '#a9dc9c'], [0.3, '#5fa883']]);
        W.side = 0; W.bleed(0.25, h * 0.4, 0.5, '#4e9a7c', 0.45, 2);
        W.dabs(12, () => [(W.r() - 0.5) * 0.45, 0.5 + W.r() * h * 0.9], ['#cdeaa6', '#7cc08e'], [0.06, 0.12], 0.5);
        W.wetEdge(pts, '#4b8f72', 0.1, 0.5, 0.03);
      },
    });
  });

  // mid hill + tower
  const fMid = (x) => -1.7 + 2.3 * gauss(x, 3.6, 3.0) + 0.45 * Math.sin(x * 0.6 + 1) + 1.6 * gauss(x, -12, 4) + 0.18 * Math.sin(x * 1.7);
  makeCard({
    pts: profile(-34, 34, -14, fMid, 0.2), z: -2.8, seed: 5, pxu: PXU * 0.9,
    paint(W, pts) {
      W.vwash([[1.5, '#b9e09b'], [-0.5, C.mid], [-5, '#7fbf8e']]);
      for (let i = 0; i < 24; i++) W.bleed(-30 + W.r() * 60, -3 + W.r() * 4, 0.8 + W.r() * 2, W.r() < 0.5 ? '#d3eaa2' : '#70b38d', 0.4);
      for (let i = 0; i < 6; i++) W.bloom(-15 + W.r() * 30, -2 + W.r() * 2, 0.7 + W.r() * 0.8, '#5ea583');
      // winding path up to the tower
      const path = Array.from({ length: 30 }, (_, i) => { const t = i / 29; return [3.6 - 2.6 * t + Math.sin(t * 6) * 0.5, fMid(3.6) - 0.4 - t * 2.6]; });
      W.stroke(path, '#f3e3c2', 0.28, 0.85); W.stroke(path, '#e2c79e', 0.08, 0.4);
      W.wetEdge(pts, '#5f9f7e', 0.2, 0.45, 0.05);
    },
  });
  const tX = 3.6, tY = fMid(tX) - 0.45;
  const towerPts = [[-0.62, 0], [0.62, 0], [0.52, 2.8], [0.8, 2.9], [0.8, 3.12], [0.46, 3.18], [0.42, 4.2], [0.7, 4.25], [0.06, 5.9], [0, 6.0], [-0.06, 5.9], [-0.7, 4.25], [-0.42, 4.2], [-0.46, 3.18], [-0.8, 3.12], [-0.8, 2.9], [-0.52, 2.8]];
  const tower = makeCard({
    pts: towerPts, x: tX, y: tY, z: -2.62, seed: 12, amp: 0.012, thick: 0.07,
    paint(W) {
      W.shape([[-0.7, -0.1], [0.7, -0.1], [0.56, 2.85], [-0.56, 2.85]], '#f4ead6', { side: [0.7, '#b4bde3', 0.7], top: [2.8, '#fffaee', 1.5] });
      // stone courses
      for (let y = 0.35; y < 2.8; y += 0.38) W.stroke([[-0.6, y], [0.6, y + 0.02]], '#cdbfa6', 0.025, 0.45);
      W.shape([[-0.84, 2.88], [0.84, 2.88], [0.84, 3.14], [-0.84, 3.14]], C.mint, { ew: 0.04 });
      W.shape([[-0.48, 3.14], [0.48, 3.14], [0.44, 4.24], [-0.44, 4.24]], '#f7eedc', { side: [0.48, '#b4bde3', 0.45] });
      W.shape([[-0.74, 4.2], [0.74, 4.2], [0, 6.05]], C.coral, { top: [5.6, '#f9c1a5', 1.4], side: [0.74, '#c4636a', 0.9], ew: 0.06 });
      for (let y = 4.45; y < 5.6; y += 0.3) { const hw = 0.7 * (6.0 - y) / 1.8; for (let x = -hw; x < hw; x += 0.2) W.stroke([[x, y], [x + 0.1, y - 0.07], [x + 0.2, y]], '#d06a5e', 0.025, 0.45); }
      const win = (x, y, w, h) => W.shape([[x - w, y], [x + w, y], [x + w, y + h], [x, y + h + w], [x - w, y + h]], '#6fb2c6', { top: [y + h, '#b8e3ee', h], ew: 0.03 });
      win(0, 3.45, 0.13, 0.4); win(-0.22, 1.7, 0.1, 0.3); win(0.2, 0.95, 0.1, 0.3);
      W.shape([[-0.2, 0], [0.2, 0], [0.2, 0.5], [0, 0.68], [-0.2, 0.5]], '#c47e63', { ew: 0.04 });
      // ivy
      W.dabs(26, (i) => [-0.62 + W.r() * 0.5, W.r() * 1.6], ['#7fc08a', '#a8d98f', '#5fa77f'], [0.05, 0.11], 0.75);
    },
  });
  tower.scale.setScalar(0.85);
  const flag = makeCard({
    pts: [[0, 0], [0.04, 0], [0.04, 0.42], [0.62, 0.32], [0.04, 0.2], [0.04, 0.0]], x: tX, y: tY + 5.9 * 0.85, z: -2.58, seed: 13, amp: 0.008, thick: 0.03,
    paint(W) { W.shape([[0.04, 0.42], [0.62, 0.32], [0.04, 0.2]], '#f6c76e', { ew: 0.03 }); W.stroke([[0.02, 0], [0.02, 0.45]], '#9a6a52', 0.04, 0.9); },
  });

  // round trees on mid hill
  const trees = [];
  [[-7.5, 0.95, 0.7], [-6.2, 0.75, 0.5], [6.6, 0.9, 0.6], [7.7, 0.7, 0.45], [-10.5, 1.1, 0.7], [11.5, 1.0, 0.6], [1.4, 0.6, 0.4]].forEach(([x, R, tr], i) => {
    const r = rng(60 + i);
    const { pts, cy } = crownTree(R, tr, r);
    trees.push(makeCard({
      pts, x, y: fMid(x) - 0.35, z: -2.6 + 0.012 * i, seed: 60 + i, amp: 0.015,
      paint(W) {
        W.shape([[-0.12, -0.1], [0.12, -0.1], [0.08, tr + 0.3], [-0.08, tr + 0.3]], '#b38466', { ew: 0.03 });
        W.save = 0;
        const crown = pts.slice(3, -1);
        W.shape(crown, i % 3 === 1 ? '#9fd39a' : '#86c88f', { top: [cy + R, '#d6eea4', R * 1.2], side: [R, '#4f9b80', R * 0.9], ew: 0.07 });
        W.dabs(18, () => { const a = W.r() * TAU, d = Math.sqrt(W.r()) * R * 0.8; return [Math.cos(a) * d, cy + Math.sin(a) * d]; }, ['#5ea886', '#c7e8a1', '#74bb8c'], [0.08, 0.17], 0.5);
        if (i % 2 === 0) W.dabs(4, () => [(W.r() - 0.5) * R, cy + (W.r() - 0.3) * R], [C.coral], [0.05, 0.07], 0.9);
      },
    }));
  });

  // back meadow
  const fMead = (x) => -2.15 + 0.35 * Math.sin(x * 0.45 + 1) + 0.22 * Math.sin(x * 1.1 + 0.3) + 0.9 * gauss(x, -11, 3) + 0.7 * gauss(x, 10, 3);
  makeCard({
    pts: profile(-32, 32, -14, fMead, 0.2), z: -1.5, seed: 6, pxu: PXU * 0.9,
    paint(W, pts) {
      W.vwash([[-1.2, '#cfe7a0'], [-2.6, C.mead], [-5, '#97cd8e']]);
      for (let i = 0; i < 26; i++) W.bleed(-30 + W.r() * 60, -4 + W.r() * 2.5, 0.8 + W.r() * 1.6, W.r() < 0.5 ? '#e4efaa' : '#8cc995', 0.4);
      W.dabs(90, () => { const x = -28 + W.r() * 56; return [x, fMead(x) - 0.3 - W.r() * 2.5]; }, ['#fdf6e3', '#f6c3b0', '#f7e3a0'], [0.04, 0.08], 0.85);
      W.wetEdge(pts, '#79b583', 0.2, 0.45, 0.05);
    },
  });

  // stream
  const fStr = (x) => -2.7 + 0.12 * Math.sin(x * 0.9) + 0.08 * Math.sin(x * 2.3 + 1);
  makeCard({
    pts: profile(-32, 32, -14, fStr, 0.15), z: -0.95, seed: 7, pxu: PXU * 0.9, amp: 0.02,
    paint(W, pts) {
      W.vwash([[-2.5, '#c8e7f2'], [-3.1, C.stream], [-4.2, '#6aafd4']]);
      for (let i = 0; i < 18; i++) W.bleed(-30 + W.r() * 60, -3.3 + W.r() * 0.8, 0.8 + W.r() * 1.5, W.r() < 0.5 ? '#a8d9e6' : '#5fa4cf', 0.35);
      for (let i = 0; i < 46; i++) { const x = -30 + W.r() * 60, y = -2.9 - W.r() * 1.1, l = 0.3 + W.r() * 0.9; W.stroke([[x, y], [x + l * 0.5, y + 0.03], [x + l, y]], '#fbfaf3', 0.04 + W.r() * 0.04, 0.85); }
      W.wetEdge(pts, '#4d93bf', 0.16, 0.45, 0.04);
    },
  });

  // bridge
  const bX = -1.5, bY = -3.45;
  const bridge = [[2.1, 0], [1.15, 0]];
  for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI; bridge.push([Math.cos(a) * 1.15, Math.sin(a) * 0.95]); }
  bridge.push([-2.1, 0], [-2.0, 0.75]);
  for (let i = 0; i <= 8; i++) { const x = -1.85 + i * (3.7 / 8); const y = 1.2 + 0.25 * Math.sin(Math.PI * (x + 1.85) / 3.7); bridge.push([x - 0.06, y], [x - 0.06, y + 0.32], [x + 0.06, y + 0.32], [x + 0.06, y]); }
  bridge.push([2.0, 0.75]);
  makeCard({
    pts: bridge, x: bX, y: bY, z: -0.72, seed: 14, amp: 0.012, thick: 0.07,
    paint(W, pts) {
      W.fill('#f2e2c8');
      W.vwash([[1.6, '#fbf2df'], [0, '#e8c9a8']], 0.9);
      for (let i = 0; i < 14; i++) { const x = -2 + W.r() * 4, y = W.r() * 1.2; W.stroke([[x, y], [x + 0.35, y + 0.01]], '#d1b18f', 0.03, 0.5); }
      W.stroke(Array.from({ length: 20 }, (_, i) => { const x = -1.95 + i * 3.9 / 19; return [x, 1.18 + 0.25 * Math.sin(Math.PI * (x + 1.95) / 3.9)]; }), C.coral, 0.12, 0.85);
      W.bleed(1.4, 0.4, 0.8, '#b9b8de', 0.4);
      W.wetEdge(pts, '#b98c6e', 0.1, 0.5, 0.03);
    },
  });

  // front bank
  const fBank = (x) => -3.55 + 0.3 * Math.sin(x * 0.7 + 0.3) + 0.15 * Math.sin(x * 1.9) + 1.0 * gauss(x, 6.5, 2.5) + 0.8 * gauss(x, -9, 3);
  makeCard({
    pts: profile(-30, 30, -14, fBank, 0.18), z: -0.1, seed: 15, pxu: PXU,
    paint(W, pts) {
      W.vwash([[-2.4, '#bfe39a'], [-3.6, C.bank], [-7, '#6fb98a']]);
      for (let i = 0; i < 30; i++) W.bleed(-28 + W.r() * 56, -6 + W.r() * 3.5, 0.7 + W.r() * 1.5, W.r() < 0.5 ? '#d7eda4' : '#62ad85', 0.42);
      for (let i = 0; i < 6; i++) W.bloom(-15 + W.r() * 30, -5 + W.r() * 1.5, 0.6 + W.r() * 0.8, '#4f9c7a');
      for (let i = 0; i < 140; i++) { const x = -28 + W.r() * 56, y = fBank(x) - 0.1 - W.r() * 3; W.stroke([[x, y], [x + 0.05, y + 0.25 + W.r() * 0.2]], W.r() < 0.5 ? '#5fa67f' : '#a7d88f', 0.035, 0.6); }
      W.wetEdge(pts, '#5c9f7b', 0.2, 0.45, 0.05);
    },
  });

  // flowers
  const flowers = [];
  const fcol = [[C.coral, '#f8d66d'], ['#fbf6ea', '#f3c552'], ['#f7d86c', '#e88f5e'], ['#f4a6a0', '#fbf0d8']];
  for (let i = 0; i < 16; i++) {
    const r = rng(90 + i);
    const x = -9 + i * 1.2 + (r() - 0.5) * 0.7;
    const R = 0.22 + r() * 0.12, stem = 0.45 + r() * 0.5, petals = 5 + ((r() * 2) | 0);
    const [pc, cc] = fcol[i % 4];
    const pts = flowerPts(R, stem, petals);
    flowers.push(makeCard({
      pts, x, y: fBank(x) - 0.35 - r() * 0.4, z: 0.12 + r() * 0.25, seed: 90 + i, amp: 0.006, step: 0.03, thick: 0.03,
      paint(W) {
        W.stroke([[0, 0], [0, stem]], '#5ea27b', 0.07, 0.95);
        W.shape(pts.slice(3, -1), pc, { side: [R, shade(pc, -0.25), R], ew: 0.03, eb: 0.012 });
        W.bleed(0, stem, R * 0.35, cc, 0.95, 1);
      },
    }));
  }

  // foreground ferns / grass frame
  const fFern = (x) => {
    const ax = Math.abs(x);
    let y = -6.6 + 4.2 * smooth(2.5, 7.5, ax);
    for (const [c, h, w] of [[-9.2, 1.3, 0.5], [-7.6, 1.0, 0.45], [-6.1, 0.7, 0.4], [-4.8, 0.45, 0.35], [8.8, 1.4, 0.5], [7.2, 1.0, 0.45], [5.8, 0.6, 0.4], [-11, 1.6, 0.6], [10.6, 1.6, 0.6], [0.6, 0.35, 0.4], [-2.2, 0.3, 0.35], [3, 0.3, 0.3]]) y += h * gauss(x, c, w);
    return y + 0.12 * Math.sin(x * 3.1);
  };
  const fern = makeCard({
    pts: profile(-26, 26, -16, fFern, 0.08), z: 1.7, seed: 16, pxu: PXU, amp: 0.02,
    paint(W, pts) {
      W.vwash([[-1, '#9fd68f'], [-5, C.fern], [-10, '#4f9a78']]);
      for (let i = 0; i < 26; i++) W.bleed(-24 + W.r() * 48, -9 + W.r() * 6, 0.8 + W.r() * 1.5, W.r() < 0.5 ? '#bfe49a' : '#428d70', 0.42);
      for (let i = 0; i < 30; i++) { const x = -22 + W.r() * 44; const top = fFern(x); W.stroke([[x, top - 2.5], [x + 0.1, top - 0.3]], '#3f8a6c', 0.05, 0.45); }
      W.dabs(40, () => { const x = -22 + W.r() * 44; return [x, fFern(x) - 0.4 - W.r() * 2]; }, [C.coral, '#fbf4e4', '#f7d86c'], [0.07, 0.13], 0.9);
      W.wetEdge(pts, '#3b8466', 0.22, 0.5, 0.05);
    },
  });

  return { clouds, sailCard, flag, trees, flowers, fern };
}
function smooth(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

// ---------------------------------------------------------------- theatre frame (rebuilt to fit the viewport)
const FRAME_Z = 3.6;
let frame = null;
function buildFrame(halfW, halfH, cy) {
  if (frame) { stage.remove(frame); frame.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.forEach((m) => { m.map?.dispose(); m.dispose(); }); } }); }
  const ow = halfW * 1.6, oh = halfH * 1.6;
  const iw = halfW * 0.9, ihTop = halfH * 0.9, ihBot = halfH * 0.9;
  const outer = [[-ow, cy - oh], [ow, cy - oh], [ow, cy + oh], [-ow, cy + oh]];
  const hole = [];
  hole.push([-iw, cy - ihBot], [iw, cy - ihBot], [iw, cy + ihTop]);
  const n = Math.max(5, Math.round(iw * 2 / 1.1));
  for (let i = 0; i < n; i++) {
    const xa = iw - (2 * iw * i) / n, xb = iw - (2 * iw * (i + 1)) / n;
    for (let j = 1; j <= 10; j++) { const t = j / 10; const x = xa + (xb - xa) * t; hole.push([x, cy + ihTop - Math.sin(Math.PI * t) * 0.42]); }
  }
  hole.push([-iw, cy + ihTop]);
  // the frame as one card: outer rect with the opening cut out, painted in unit space
  const r = rng(77);
  const holeR = roughen(hole, r, { amp: 0.02, step: 0.06, period: 20, keepBase: false });
  const x0 = -ow, y0 = cy - oh, bw = 2 * ow, bh = 2 * oh;
  const k = Math.min(isMobile ? 40 : 56, MAXTEX / bw, MAXTEX / bh);
  const cv = document.createElement('canvas'); cv.width = Math.ceil(bw * k); cv.height = Math.ceil(bh * k);
  const g = cv.getContext('2d');
  g.setTransform(k, 0, 0, -k, -x0 * k, (y0 + bh) * k);
  const box = { x0, y0, x1: x0 + bw, y1: y0 + bh, w: bw, h: bh };
  const W = makePainter(g, k, box, r);
  W.fill('#f3e9d4');
  // valance band (coral) above the scallops, mint inner border, cream posts
  g.save(); g.beginPath(); g.rect(-ow, cy + ihTop - 0.5, 2 * ow, 1.25); g.clip();
  W.fill(C.coral, 0.85); W.vwash([[cy + ihTop + 0.75, rgbaHex('#f9b9a0', 0.8)], [cy + ihTop - 0.5, rgbaHex('#d96a62', 0.4)]]);
  for (let x = -ow; x < ow; x += 1.1) W.bleed(x + r() * 0.5, cy + ihTop + 0.1, 0.5, '#fbd2bd', 0.5);
  g.restore();
  for (let x = -iw; x <= iw + 0.01; x += (2 * iw) / n) W.bleed(x, cy + ihTop - 0.2, 0.18, '#f7d86c', 0.9, 1);
  W.stroke([[-ow, cy + ihTop + 0.75], [ow, cy + ihTop + 0.75]], '#c9645c', 0.05, 0.5);
  const border = (inset, c, w, a) => W.stroke([[-iw - inset, cy - ihBot - inset], [iw + inset, cy - ihBot - inset], [iw + inset, cy + ihTop - 0.5], [-iw - inset, cy + ihTop - 0.5], [-iw - inset, cy - ihBot - inset]], c, w, a);
  border(0.22, C.mint, 0.16, 0.7); border(0.22, '#6fb3a3', 0.03, 0.4);
  for (let i = 0; i < 14; i++) W.bleed(-ow + r() * 2 * ow, cy - oh + r() * 2 * oh, 1 + r() * 2, r() < 0.5 ? '#e8d7bb' : '#cfe3dc', 0.3);
  // corner flowers
  for (const sx of [-1, 1]) for (const sy of [-1]) {
    const fx = sx * (iw + 0.22), fy = cy + sy * (ihBot + 0.22);
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; W.bleed(fx + Math.cos(a) * 0.16, fy + Math.sin(a) * 0.16, 0.14, C.coral, 0.9, 1); }
    W.bleed(fx, fy, 0.08, '#f7d86c', 1, 1);
  }
  W.wetEdge(holeR, '#b99c7c', 0.08, 0.45, 0.02);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = 'multiply';
  g.globalAlpha = 0.3; g.fillStyle = g.createPattern(sheet, 'repeat'); g.fillRect(0, 0, cv.width, cv.height);
  g.globalAlpha = 0.25; g.fillStyle = g.createPattern(granImg, 'repeat'); g.fillRect(0, 0, cv.width, cv.height);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const shape = new THREE.Shape(outer.map(([x, y]) => new THREE.Vector2(x, y)));
  shape.holes.push(new THREE.Path(holeR.map(([x, y]) => new THREE.Vector2(x, y))));
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: false, curveSegments: 1 });
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) - x0) / bw, (pos.getY(i) - y0) / bh);
  geo.translate(0, 0, -0.12);
  const mesh = new THREE.Mesh(geo, [new THREE.MeshLambertMaterial({ map: tex }), new THREE.MeshLambertMaterial({ color: EDGE })]);
  mesh.castShadow = false; mesh.receiveShadow = false; // frame shadow drew a grey band across the stage
  frame = new THREE.Group(); frame.add(mesh); frame.position.z = FRAME_Z;
  stage.add(frame);
}

// ---------------------------------------------------------------- stage camera (limited orbit, like peeking into a pop-up book)
const target = new THREE.Vector3(0, 0.4, -1);
const view = { yaw: 0, pitch: 0.06, tyaw: 0, tpitch: 0.06, dist: 20 };
const LIM = { yaw: 0.26, pmin: -0.04, pmax: 0.2 };
let drag = null;
canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw: view.tyaw, pitch: view.tpitch }; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const s = 2.2 / Math.min(innerWidth, innerHeight);
  view.tyaw = THREE.MathUtils.clamp(drag.yaw - (e.clientX - drag.x) * s * 0.5, -LIM.yaw, LIM.yaw);
  view.tpitch = THREE.MathUtils.clamp(drag.pitch + (e.clientY - drag.y) * s * 0.35, LIM.pmin, LIM.pmax);
});
const endDrag = () => { drag = null; };
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);

let lastFrameKey = '';
function resize() {
  const w = innerWidth, h = innerHeight, aspect = w / h;
  renderer.setSize(w, h, false);
  camera.aspect = aspect;
  camera.fov = aspect < 1 ? 40 : 30;
  const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const Hreq = 11.4, Wreq = aspect < 1 ? 10.6 : 17;
  view.dist = Math.max(Hreq / 2 / t, Wreq / 2 / (t * aspect));
  target.y = aspect < 1 ? 1.1 : 0.8;
  camera.updateProjectionMatrix();
  // frame opening = what the camera sees at the frame plane
  const d = view.dist - (FRAME_Z - target.z);
  const halfH = d * t, halfW = halfH * aspect;
  const keyStr = `${halfW.toFixed(2)}x${halfH.toFixed(2)}`;
  if (keyStr !== lastFrameKey) { lastFrameKey = keyStr; buildFrame(halfW, halfH, target.y); }
}

// ---------------------------------------------------------------- go
let world;
const t0 = performance.now();
function tick() {
  const t = (performance.now() - t0) / 1000;
  const idleYaw = drag ? 0 : Math.sin(t * 0.23) * 0.05;
  const idlePitch = drag ? 0 : Math.sin(t * 0.17 + 1) * 0.015;
  view.yaw += (view.tyaw + idleYaw - view.yaw) * 0.06;
  view.pitch += (view.tpitch + idlePitch - view.pitch) * 0.06;
  camera.position.set(
    target.x + view.dist * Math.sin(view.yaw) * Math.cos(view.pitch),
    target.y + view.dist * Math.sin(view.pitch),
    target.z + view.dist * Math.cos(view.yaw) * Math.cos(view.pitch));
  camera.lookAt(target);
  if (world) {
    world.sailCard.rotation.z = -t * 0.35;
    world.flag.rotation.y = Math.sin(t * 2.2) * 0.35;
    world.clouds.forEach((c, i) => { c.position.x += Math.sin(t * 0.05 + i) * 0.0015; c.children[0].position.y = Math.sin(t * 0.4 + i * 1.7) * 0.12; });
    world.flowers.forEach((f, i) => { f.rotation.z = Math.sin(t * 1.1 + i * 0.9) * 0.06; });
    world.trees.forEach((f, i) => { f.rotation.z = Math.sin(t * 0.6 + i) * 0.012; });
    world.fern.rotation.z = Math.sin(t * 0.4) * 0.004;
  }
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}

const t0b = performance.now();
world = buildWorld();
// windmill sails rotate about their hub: card origin is the hub already
resize();
addEventListener('resize', resize);
requestAnimationFrame(() => { canvas.classList.add('on'); });
window.__ready = true; window.__buildMs = performance.now() - t0b;
tick();
