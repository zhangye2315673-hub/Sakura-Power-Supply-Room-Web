// B 粉彩黏土花园 — pastel clay garden diorama (plain three.js, no build step)
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// ---------- utils ----------
let seed = 7;
const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const R = (a, b) => a + (b - a) * rnd();
const C = (h) => new THREE.Color(h);
const isTouch = matchMedia('(pointer:coarse)').matches;

const PAL = {
  cream: '#fbf0de', cream2: '#f6e7cf', mint: '#b9e3c6', mint2: '#cdeccb', sage: '#a6d4b4',
  peach: '#f6b9a0', peach2: '#f9cdb8', lilac: '#cdbaf0', lilac2: '#ddd0f6', butter: '#fbe3a0',
  butter2: '#f8d98a', pink: '#f5c1d4', stem: '#93cba1', trunk: '#e8c8a4', stone: '#ece2f3'
};

// ---------- renderer ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
let pr = Math.min(window.devicePixelRatio || 1, 2);
renderer.setPixelRatio(pr);
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 0.92;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.22;

// soft gradient sky
{
  const c = document.createElement('canvas'); c.width = 4; c.height = 256;
  const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#efe6fa'); gr.addColorStop(0.45, '#fbf1e4'); gr.addColorStop(1, '#fbe1d2');
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t;
}

// ---------- textures ----------
// clay "fingerprint" normal map: periodic value noise + local ridge whorls, tileable
function clayNormalMap(N = 256) {
  const h = new Float32Array(N * N);
  const grid = (g, s) => { const a = []; for (let i = 0; i < g * g; i++) a.push(rnd()); return { g, a, s }; };
  const octs = [grid(4, 0.5), grid(8, 0.3), grid(16, 0.15), grid(32, 0.06)];
  const vn = (o, x, y) => { const g = o.g, fx = x * g, fy = y * g, ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy;
    const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty), A = (i, j) => o.a[((iy + j) % g) * g + ((ix + i) % g)];
    return (A(0, 0) * (1 - sx) + A(1, 0) * sx) * (1 - sy) + (A(0, 1) * (1 - sx) + A(1, 1) * sx) * sy; };
  const prints = []; for (let i = 0; i < 9; i++) prints.push([rnd(), rnd(), R(0.08, 0.16), R(70, 110)]);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N; let s = 0; for (const o of octs) s += vn(o, u, v) * o.s;
    for (const [px, py, r, f] of prints) { let dx = Math.abs(u - px); dx = Math.min(dx, 1 - dx); let dy = Math.abs(v - py); dy = Math.min(dy, 1 - dy);
      const d = Math.hypot(dx, dy * 1.3); if (d < r) { const m = 1 - d / r; s += Math.sin(d * f) * 0.05 * m * m; } }
    h[y * N + x] = s;
  }
  const data = new Uint8Array(N * N * 4), k = 2.2;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const H = (i, j) => h[((y + j + N) % N) * N + ((x + i + N) % N)];
    let nx = (H(-1, 0) - H(1, 0)) * k * N / 64, ny = (H(0, -1) - H(0, 1)) * k * N / 64, nz = 1; const l = Math.hypot(nx, ny, nz);
    const o = (y * N + x) * 4; data[o] = (nx / l * 0.5 + 0.5) * 255; data[o + 1] = (ny / l * 0.5 + 0.5) * 255; data[o + 2] = (nz / l * 0.5 + 0.5) * 255; data[o + 3] = 255;
  }
  const t = new THREE.DataTexture(data, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.repeat.set(3, 3); t.needsUpdate = true; return t;
}
// hand-painted cream-mint ground: layered translucent brush dabs
function paintedGround(N = 1024) {
  const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d');
  g.fillStyle = '#cfe6bf'; g.fillRect(0, 0, N, N);
  const cols = ['#c8e4bd', '#e4efcd', '#f3edd3', '#bfe0bb', '#d9ecc6', '#f4e4cc', '#cfe7d3', '#e9e6f3'];
  for (let i = 0; i < 2600; i++) {
    const x = rnd() * N, y = rnd() * N, len = R(10, 34), w = R(4, 10);
    g.save(); g.translate(x, y); g.rotate(R(-0.6, 0.6) + Math.sin(x * 0.01) * 0.4);
    g.globalAlpha = R(0.18, 0.45); g.fillStyle = cols[(rnd() * cols.length) | 0];
    g.beginPath(); g.ellipse(0, 0, len, w, 0, 0, Math.PI * 2); g.fill(); g.restore();
  }
  for (let i = 0; i < 1500; i++) { // little blade flicks
    const x = rnd() * N, y = rnd() * N, hh = R(6, 16); g.globalAlpha = R(0.25, 0.5);
    g.strokeStyle = rnd() < 0.5 ? '#b5d9b0' : '#f1f0d8'; g.lineWidth = R(1.5, 3); g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + R(-3, 3), y - hh * 0.6, x + R(-5, 5), y - hh); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function blobTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(120,100,150,0.55)'); gr.addColorStop(0.5, 'rgba(130,110,160,0.25)'); gr.addColorStop(1, 'rgba(140,120,170,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); return t;
}
function dotTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,250,230,0.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}

const clayNormal = clayNormalMap();

// ---------- clay material (shared, vertex coloured) ----------
const clayMat = new THREE.MeshPhysicalMaterial({
  vertexColors: true, roughness: 0.72, metalness: 0,
  normalMap: clayNormal, normalScale: new THREE.Vector2(0.45, 0.45),
  sheen: 0.45, sheenRoughness: 0.75, sheenColor: C('#efe4ff'),
  iridescence: 0.22, iridescenceIOR: 1.28, iridescenceThicknessRange: [120, 380],
});
// soft wrap lighting: lift the terminator so forms read like plush clay
clayMat.onBeforeCompile = (s) => {
  s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>',
    `#include <lights_fragment_end>
     reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(1.0,0.93,0.86) * 0.10;`);
};

// ---------- geometry builders ----------
const parts = [];
const tmpM = new THREE.Matrix4();
function add(geo, color, m, jitter = 0.03) {
  let g = geo; if (!g.index) { g.deleteAttribute('uv1'); g = mergeVertices(g); } g.applyMatrix4(m);
  const col = C(color); const hsl = {}; col.getHSL(hsl); col.setHSL(hsl.h, hsl.s, THREE.MathUtils.clamp(hsl.l + R(-jitter, jitter), 0, 1));
  const n = g.attributes.position.count, arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
  parts.push(g); return g;
}
const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
const mul = (a, b) => new THREE.Matrix4().multiplyMatrices(a, b);

function arc(pts, cx, cy, r, a0, a1, n) { for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push(new THREE.Vector2(cx + Math.cos(a) * r, cy + Math.sin(a) * r)); } }
function roundedCyl(r, h, b, seg = 28) {
  const p = [new THREE.Vector2(0.001, 0)]; arc(p, r - b, b, b, -Math.PI / 2, 0, 6); arc(p, r - b, h - b, b, 0, Math.PI / 2, 6); p.push(new THREE.Vector2(0.001, h));
  return new THREE.LatheGeometry(p, seg);
}
function capGeo(r, h, seg = 32) { // mushroom cap / dome with rolled rim
  const p = [new THREE.Vector2(0.001, 0.02 * h), new THREE.Vector2(r * 0.55, 0.0), new THREE.Vector2(r * 0.86, 0.02 * h)];
  arc(p, r * 0.92, 0.12 * h, 0.1 * h + r * 0.06, -Math.PI / 2, Math.PI * 0.35, 6);
  for (let i = 1; i <= 14; i++) { const a = i / 14 * Math.PI / 2; p.push(new THREE.Vector2(r * Math.cos(a) * 0.98, 0.2 * h + 0.8 * h * Math.sin(a))); }
  p[p.length - 1].x = 0.001; return new THREE.LatheGeometry(p, seg);
}
const sph = (r, w = 24, h = 16) => new THREE.SphereGeometry(r, w, h);

// ---------- island ----------
const ISL = 4.6;
{
  const p = [new THREE.Vector2(0.001, -1.75)];
  arc(p, 3.9, -1.2, 0.55, -Math.PI / 2, 0, 8);
  for (let i = 1; i <= 8; i++) { const t = i / 8; p.push(new THREE.Vector2(4.45 + 0.5 * Math.sin(t * Math.PI / 2), -1.2 + 0.85 * t)); }
  arc(p, ISL, -0.35, 0.35, 0, Math.PI / 2, 8);
  const g = new THREE.LatheGeometry(p, 72);
  // strata colours by height
  const pos = g.attributes.position, cols = new Float32Array(pos.count * 3), c = new THREE.Color();
  const top = C('#c9e5bb'), cream = C(PAL.cream2), peach = C(PAL.peach2), lilac = C(PAL.lilac2);
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i), ang = Math.atan2(pos.getZ(i), pos.getX(i)), wob = Math.sin(ang * 5) * 0.05 + Math.sin(ang * 11) * 0.03;
    const yy = y + wob;
    if (yy > -0.22) c.copy(top); else if (yy > -0.6) c.copy(cream).lerp(top, THREE.MathUtils.smoothstep(yy, -0.34, -0.22));
    else if (yy > -1.1) c.copy(peach).lerp(cream, THREE.MathUtils.smoothstep(yy, -0.7, -0.58));
    else c.copy(lilac).lerp(peach, THREE.MathUtils.smoothstep(yy, -1.2, -1.08));
    cols.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const m = new THREE.Mesh(g, clayMat); m.receiveShadow = true; scene.add(m);

  const groundMat = new THREE.MeshStandardMaterial({ map: paintedGround(), roughness: 0.95, normalMap: clayNormal, normalScale: new THREE.Vector2(0.25, 0.25) });
  const top2 = new THREE.Mesh(new THREE.CircleGeometry(ISL + 0.02, 72), groundMat);
  top2.rotation.x = -Math.PI / 2; top2.position.y = 0.001; top2.receiveShadow = true; scene.add(top2);
}

// ---------- pond ----------
const POND = new THREE.Vector3(1.75, 0, 1.35), PR = 1.05;
{
  const water = new THREE.Mesh(new THREE.CircleGeometry(PR, 48), new THREE.MeshPhysicalMaterial({
    color: '#bfe8e2', roughness: 0.08, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05,
    iridescence: 0.55, iridescenceIOR: 1.3, iridescenceThicknessRange: [180, 420], envMapIntensity: 1.4 }));
  water.rotation.x = -Math.PI / 2; water.position.copy(POND).setY(0.035); water.receiveShadow = true; scene.add(water);
  // rim: soft pebbles
  for (let i = 0; i < 20; i++) {
    const a = i / 20 * Math.PI * 2 + R(-0.08, 0.08), r = PR + R(0.02, 0.1);
    add(sph(R(0.13, 0.19), 16, 10), [PAL.stone, PAL.cream, PAL.lilac2, PAL.peach2][i % 4],
      M(POND.x + Math.cos(a) * r, 0.05, POND.z + Math.sin(a) * r, 0, -a, 0, 1.25, 0.55, 1));
  }
  // lily pads + lotus
  for (const [dx, dz, s] of [[-0.35, -0.2, 0.26], [0.3, 0.25, 0.2], [0.1, -0.45, 0.16]]) {
    add(new THREE.CylinderGeometry(s, s, 0.035, 28, 1, false, 0.35, Math.PI * 2 - 0.7), PAL.mint, M(POND.x + dx, 0.055, POND.z + dz, 0, R(0, 6), 0));
  }
  const lx = POND.x - 0.35, lz = POND.z - 0.2;
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(sph(0.07, 16, 10), PAL.pink, M(lx + Math.cos(a) * 0.06, 0.12, lz + Math.sin(a) * 0.06, 0, -a, 0.6, 1.3, 0.7, 0.8)); }
  add(sph(0.045), PAL.butter, M(lx, 0.15, lz));
}

// ---------- house ----------
const HOUSE = new THREE.Vector3(-1.15, 0, -0.95);
const glow = [];
{
  const H = M(HOUSE.x, 0, HOUSE.z, 0, 0.35, 0);
  add(roundedCyl(1.0, 1.4, 0.2, 36), PAL.cream, H, 0.01);
  // roof
  const p = [new THREE.Vector2(0.001, 1.22), new THREE.Vector2(0.9, 1.24)];
  arc(p, 1.3, 1.36, 0.12, -Math.PI / 2, Math.PI * 0.6, 6);
  for (let i = 1; i <= 16; i++) { const t = i / 16; p.push(new THREE.Vector2(1.24 * Math.pow(1 - t, 1.25) + 0.001, 1.47 + 1.35 * (1 - Math.pow(1 - t, 1.6)) * 0.95 + t * 0.07)); }
  add(new THREE.LatheGeometry(p, 40), PAL.peach, H, 0.01);
  add(sph(0.14), PAL.butter, mul(H, M(0, 2.93, 0)));
  // chimney
  add(roundedCyl(0.16, 0.6, 0.07, 20), PAL.lilac, mul(H, M(0.55, 1.75, -0.25, 0, 0, -0.08)));
  // door (front = +z local)
  add(new RoundedBoxGeometry(0.46, 0.55, 0.16, 3, 0.06), PAL.lilac, mul(H, M(0, 0.3, 0.96)));
  add(new THREE.CylinderGeometry(0.23, 0.23, 0.16, 28), PAL.lilac, mul(H, M(0, 0.57, 0.96, Math.PI / 2)));
  add(sph(0.04), PAL.butter, mul(H, M(0.13, 0.38, 1.05)));
  add(roundedCyl(0.42, 0.08, 0.035, 28), PAL.stone, mul(H, M(0, 0, 1.12, 0, 0, 0, 1, 1, 0.7)));
  // round windows
  const glassG = [];
  for (const a of [-0.95, 0.95, Math.PI]) {
    const wm = mul(H, mul(M(0, 0.82, 0, 0, a, 0), M(0, 0, 0.99)));
    add(new THREE.TorusGeometry(0.17, 0.05, 12, 28), PAL.mint, wm);
    const gg = new THREE.CircleGeometry(0.16, 24); gg.applyMatrix4(wm); glassG.push(gg);
    add(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 6), PAL.mint, mul(wm, M(0, 0, 0.01)));
  }
  const gl = new THREE.Mesh(mergeGeometries(glassG), new THREE.MeshStandardMaterial({ color: '#fff0c0', emissive: '#ffd98a', emissiveIntensity: 1.3, roughness: 0.3 }));
  scene.add(gl);
  // planter boxes/bushes hugging the house
  for (const [a, r, s] of [[0.9, 1.05, 0.34], [1.35, 1.0, 0.28], [-0.7, 1.1, 0.3], [2.4, 1.05, 0.38], [3.6, 1.05, 0.33]]) {
    const bm = mul(H, M(Math.sin(a) * r, 0, Math.cos(a) * r));
    for (let k = 0; k < 3; k++) add(sph(s * R(0.7, 1)), [PAL.mint, PAL.sage, PAL.mint2][k], mul(bm, M(R(-0.15, 0.15), s * 0.7 + R(0, 0.1), R(-0.15, 0.15), 0, 0, 0, 1, 0.9, 1)));
  }
}
// smoke puffs (animated)
const puffMat = new THREE.MeshPhysicalMaterial({ color: '#fbf5ee', roughness: 0.9, sheen: 0.6, sheenColor: C('#f0e6ff'), transparent: true, opacity: 0.95 });
const puffs = []; {
  const H = M(HOUSE.x, 0, HOUSE.z, 0, 0.35, 0); const base = new THREE.Vector3(0.55, 2.4, -0.25).applyMatrix4(H);
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(sph(0.16, 16, 12), puffMat); m.userData.o = i / 4; m.userData.base = base; scene.add(m); puffs.push(m); }
}

// ---------- mushrooms ----------
const mushrooms = [[1.95, -1.55, 1.0, PAL.peach], [2.55, -0.95, 0.6, PAL.lilac], [-2.8, 1.25, 0.85, PAL.butter2], [-2.3, 1.85, 0.5, PAL.peach], [0.25, 2.95, 0.65, PAL.lilac], [-3.4, -0.5, 0.55, PAL.pink]];
for (const [x, z, s, col] of mushrooms) {
  const tilt = R(-0.12, 0.12), m = M(x, 0, z, tilt, R(0, 6), -tilt, s);
  add(roundedCyl(0.17, 0.62, 0.08, 20), PAL.cream, mul(m, M(0, 0, 0, 0, 0, 0, 1, 1, 1)));
  const r = 0.55, h = 0.42, cm = mul(m, M(0, 0.55, 0));
  add(capGeo(r, h), col, cm);
  for (let k = 0; k < 7; k++) {
    const a = R(0.15, 1.05), ph = R(0, Math.PI * 2);
    const px = r * 0.98 * Math.cos(Math.PI / 2 - a) , py = 0.2 * h + 0.8 * h * Math.sin(Math.PI / 2 - a);
    const v = new THREE.Vector3(Math.cos(ph) * px, py + 0.01, Math.sin(ph) * px);
    const n = new THREE.Vector3(v.x / r, (v.y - 0.2 * h) / (0.8 * h) * 0.9, v.z / r).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    add(sph(R(0.05, 0.08), 14, 8), PAL.cream, mul(cm, new THREE.Matrix4().compose(v, q, new THREE.Vector3(1, 0.35, 1))));
  }
}

// ---------- trees ----------
for (const [x, z, s, cols] of [[-3.0, -2.2, 1.0, [PAL.mint, PAL.mint2, PAL.sage]], [3.45, -0.35, 0.85, [PAL.pink, PAL.peach2, '#f7d3e0']], [-0.2, -3.3, 0.7, [PAL.mint2, PAL.mint, PAL.butter]]]) {
  const m = M(x, 0, z, 0, R(0, 6), 0, s);
  add(roundedCyl(0.15, 1.25, 0.07, 18), PAL.trunk, m);
  add(sph(0.78, 28, 20), cols[0], mul(m, M(0, 1.75, 0, 0, 0, 0, 1, 0.92, 1)));
  for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 + R(0, 0.5); add(sph(R(0.38, 0.5), 22, 14), cols[1 + (k % 2)], mul(m, M(Math.cos(a) * 0.6, 1.55 + R(-0.15, 0.35), Math.sin(a) * 0.6))); }
}

// ---------- bushes around the edge ----------
for (const [a, r] of [[2.2, 3.9], [2.6, 3.7], [4.0, 3.9], [4.6, 3.6], [5.6, 4.0], [0.9, 4.0], [3.3, 3.95]]) {
  const x = Math.cos(a) * r, z = Math.sin(a) * r, s = R(0.28, 0.42);
  for (let k = 0; k < 4; k++) add(sph(s * R(0.65, 1), 22, 14), [PAL.mint, PAL.sage, PAL.mint2, PAL.mint][k], M(x + R(-0.3, 0.3), s * 0.75, z + R(-0.3, 0.3), 0, 0, 0, 1, 0.88, 1));
}

// ---------- stepping stones: door -> pond ----------
const stones = [];
{
  const H = M(HOUSE.x, 0, HOUSE.z, 0, 0.35, 0); const door = new THREE.Vector3(0, 0, 1.35).applyMatrix4(H);
  const to = new THREE.Vector3(POND.x - 0.85, 0, POND.z - 0.55);
  for (let i = 0; i < 5; i++) { const p = door.clone().lerp(to, i / 4.2); p.x += Math.sin(i * 1.7) * 0.12; stones.push(p);
    add(sph(R(0.2, 0.26), 20, 10), [PAL.stone, PAL.cream, PAL.lilac2][i % 3], M(p.x, 0.02, p.z, 0, R(0, 3), 0, 1.2, 0.22, 1)); }
}

// ---------- flowers ----------
const flowerSpots = [];
{
  const petalCols = [PAL.peach, PAL.lilac, PAL.butter, PAL.pink, '#fff3e6'];
  let tries = 0;
  while (flowerSpots.length < 34 && tries++ < 2000) {
    const a = R(0, Math.PI * 2), r = Math.sqrt(R(0.05, 1)) * (ISL - 0.4), x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (Math.hypot(x - POND.x, z - POND.z) < PR + 0.35) continue;
    if (Math.hypot(x - HOUSE.x, z - HOUSE.z) < 1.5) continue;
    if (stones.some(s => Math.hypot(x - s.x, z - s.z) < 0.45)) continue;
    if (mushrooms.some(([mx, mz]) => Math.hypot(x - mx, z - mz) < 0.6)) continue;
    if (Math.hypot(x + 3.0, z + 2.2) < 0.9 || Math.hypot(x - 3.45, z + 0.35) < 0.8 || Math.hypot(x + 0.2, z + 3.3) < 0.7) continue;
    if (flowerSpots.some(f => Math.hypot(x - f.x, z - f.z) < 0.32)) continue;
    flowerSpots.push({ x, z });
    const h = R(0.22, 0.42), col = petalCols[(rnd() * petalCols.length) | 0], m = M(x, 0, z, R(-0.15, 0.15), R(0, 6), R(-0.15, 0.15));
    add(new THREE.CylinderGeometry(0.02, 0.026, h, 8), PAL.stem, mul(m, M(0, h / 2, 0)));
    add(sph(0.06, 12, 6), PAL.stem, mul(m, M(0.05, h * 0.35, 0, 0, 0, -0.6, 1, 0.35, 0.6)));
    const hm = mul(m, M(0, h, 0, R(-0.35, 0.35), 0, R(-0.35, 0.35)));
    for (let k = 0; k < 5; k++) { const pa = k / 5 * Math.PI * 2; add(sph(0.065, 14, 8), col, mul(hm, M(Math.cos(pa) * 0.075, 0, Math.sin(pa) * 0.075, 0, -pa, 0, 1.25, 0.45, 0.95))); }
    add(sph(0.045, 14, 8), col === PAL.butter ? PAL.peach : PAL.butter, mul(hm, M(0, 0.025, 0)));
  }
}

// ---------- floating clouds ----------
const clouds = [];
for (const [x, y, z, s] of [[-5.6, 3.2, -3.5, 1.0], [5.8, 2.6, -2.4, 0.8], [4.6, 4.2, 3.6, 0.6]]) {
  const g = []; const cl = new THREE.Group();
  const loc = []; for (const [dx, dy, r] of [[0, 0, 0.55], [0.55, -0.08, 0.42], [-0.55, -0.1, 0.4], [0.2, 0.25, 0.4]]) { const sg = sph(r, 20, 12); sg.translate(dx, dy, 0); sg.scale(1, 0.85, 0.8); loc.push(sg); }
  const mesh = new THREE.Mesh(mergeGeometries(loc), puffMat); mesh.scale.setScalar(s); cl.add(mesh); cl.position.set(x, y, z); scene.add(cl); clouds.push(cl);
}

// merge all clay parts into one draw call
const clay = new THREE.Mesh(mergeGeometries(parts), clayMat);
clay.castShadow = true; clay.receiveShadow = true; scene.add(clay);

// ---------- soft contact blobs ----------
{
  const bt = blobTex(), g = [];
  const put = (x, z, r) => { const p = new THREE.PlaneGeometry(r * 2, r * 2); p.rotateX(-Math.PI / 2); p.translate(x, 0.012, z); g.push(p); };
  put(HOUSE.x, HOUSE.z, 1.75); for (const [x, z, s] of mushrooms) put(x, z, 0.55 * s + 0.2);
  put(-3.0, -2.2, 1.0); put(3.45, -0.35, 0.85); put(-0.2, -3.3, 0.7); for (const f of flowerSpots) put(f.x, f.z, 0.16);
  const m = new THREE.Mesh(mergeGeometries(g), new THREE.MeshBasicMaterial({ map: bt, transparent: true, depthWrite: false }));
  m.renderOrder = 1; scene.add(m);
}

// ---------- stylized grass tufts (ported ideas: dedekpo/stylized-scene, MIT) ----------
const grassU = { uTime: { value: 0 } };
{
  // one tuft = 5 curved tapered blades; aH = 0 root -> 1 tip
  const pos = [], hgt = [], idx = []; let v0 = 0;
  for (let b = 0; b < 5; b++) {
    const yaw = b / 5 * Math.PI * 2 + R(-0.4, 0.4), off = R(0.02, 0.09), lean = R(0.15, 0.45), hh = R(0.7, 1.0), w = 0.07;
    const ox = Math.cos(yaw) * off, oz = Math.sin(yaw) * off, dx = Math.cos(yaw), dz = Math.sin(yaw), px = -dz, pz = dx;
    const SEG = 4;
    for (let s = 0; s <= SEG; s++) {
      const t = s / SEG, ww = w * (1 - t) * (1 - t * 0.2), bend = lean * t * t;
      const cx = ox + dx * bend, cz = oz + dz * bend, cy = hh * t * (1 - lean * 0.25 * t);
      if (s < SEG) { pos.push(cx - px * ww, cy, cz - pz * ww, cx + px * ww, cy, cz + pz * ww); hgt.push(t, t); }
      else { pos.push(cx, cy, cz); hgt.push(1); }
    }
    for (let s = 0; s < SEG - 1; s++) { const a = v0 + s * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const a = v0 + (SEG - 1) * 2; idx.push(a, a + 1, a + 2); v0 += SEG * 2 + 1;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aH', new THREE.Float32BufferAttribute(hgt, 1)); g.setIndex(idx); g.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({ roughness: 0.9, side: THREE.DoubleSide });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uTime = grassU.uTime;
    s.vertexShader = 'uniform float uTime;\nattribute float aH;\nvarying float vH;\n' + s.vertexShader
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0,1.0,0.0);\n#ifdef USE_TANGENT\nvec3 objectTangent = vec3(1.0,0.0,0.0);\n#endif')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vH = aH;
        vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
        float gust = sin(uTime*1.1 - ip.x*0.7 + ip.z*0.35)*0.5+0.5;
        float flutter = sin(uTime*3.7 + ip.x*5.1 + ip.z*3.3)*0.06;
        float bendAmt = (gust*0.32 + flutter) * aH * aH;
        mat3 ir = mat3(instanceMatrix);
        vec3 windL = inverse(ir) * normalize(vec3(1.0,0.0,0.45));
        transformed += normalize(vec3(windL.x,0.0,windL.z)) * bendAmt;
        transformed.y -= bendAmt*bendAmt*0.35;`);
    s.fragmentShader = 'varying float vH;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        diffuseColor.rgb *= mix(0.70, 1.04, smoothstep(0.0, 0.85, vH));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0,0.96,0.78), smoothstep(0.65,1.0,vH)*0.35);`);
  };

  const COUNT = isTouch ? 3800 : 6000;
  const inst = new THREE.InstancedMesh(g, mat, COUNT); inst.receiveShadow = true;
  const d = new THREE.Object3D(), col = new THREE.Color(), A = C('#b7dcb0'), B = C('#d9ebc0'), CR = C('#f2ecd2');
  const clump = (x, z) => Math.sin(x * 1.3 + Math.sin(z * 0.9) * 1.2) * 0.5 + Math.sin(z * 1.7 - x * 0.6) * 0.3;
  let n = 0, tries = 0;
  while (n < COUNT && tries++ < COUNT * 6) {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * (ISL - 0.12), x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (Math.hypot(x - POND.x, z - POND.z) < PR + 0.2) continue;
    if (Math.hypot(x - HOUSE.x, z - HOUSE.z) < 1.05) continue;
    if (stones.some(s => Math.hypot(x - s.x, z - s.z) < 0.3)) continue;
    const cv = clump(x, z), sc = 0.17 * (1 + cv * 0.35) * R(0.75, 1.15) * (r > ISL - 0.5 ? 0.7 : 1);
    d.position.set(x, 0, z); d.rotation.set(0, rnd() * Math.PI * 2, 0); d.scale.set(sc * 1.1, sc, sc * 1.1); d.updateMatrix();
    inst.setMatrixAt(n, d.matrix);
    col.copy(A).lerp(B, THREE.MathUtils.clamp(cv * 0.6 + 0.5, 0, 1)); if (rnd() < 0.18) col.lerp(CR, 0.55);
    col.multiplyScalar(R(0.92, 1.06)); inst.setColorAt(n, col); n++;
  }
  inst.count = n; scene.add(inst);
}

// ---------- pollen motes ----------
const motes = (() => {
  const N = 70, p = new Float32Array(N * 3), seeds = [];
  for (let i = 0; i < N; i++) { const a = R(0, 6.28), r = R(0.3, 4.3); p.set([Math.cos(a) * r, R(0.3, 2.8), Math.sin(a) * r], i * 3); seeds.push(R(0, 6.28)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.09, map: dotTex(), color: '#fff2c4', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 }));
  m.userData = { base: p.slice(), seeds }; scene.add(m); return m;
})();

// ---------- lights ----------
scene.add(new THREE.HemisphereLight('#fff3e4', '#c4dfcf', 0.85));
const sun = new THREE.DirectionalLight('#ffe1c2', 2.0);
sun.position.set(5, 9, 4.5); sun.castShadow = true;
sun.shadow.mapSize.set(isTouch ? 1024 : 2048, isTouch ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -6.5, right: 6.5, top: 6.5, bottom: -6.5, near: 1, far: 25 });
sun.shadow.radius = 6; sun.shadow.blurSamples = 12; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
scene.add(sun);
const fill = new THREE.DirectionalLight('#dccfff', 0.6); fill.position.set(-6, 3, -5); scene.add(fill);
const bounce = new THREE.DirectionalLight('#ffd9c4', 0.35); bounce.position.set(0, -4, 3); scene.add(bounce);

// ---------- camera / controls ----------
const camera = new THREE.PerspectiveCamera(32, innerWidth / innerHeight, 0.1, 100);
const target = new THREE.Vector3(0, 0.55, 0);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(target); controls.enableDamping = true; controls.dampingFactor = 0.07; controls.enablePan = false;
controls.autoRotate = true; controls.autoRotateSpeed = 0.45; controls.minPolarAngle = 0.55; controls.maxPolarAngle = 1.32; controls.rotateSpeed = 0.7;
function frameCamera() {
  const asp = innerWidth / innerHeight; camera.aspect = asp;
  camera.fov = asp < 1 ? 46 : 30;
  const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const dist = Math.max(4.3 / half, 4.7 / (half * asp));
  const dir = camera.position.clone().sub(controls.target); if (dir.lengthSq() < 1e-4) dir.set(0.55, 0.62, 1).normalize(); else dir.normalize();
  camera.position.copy(controls.target).addScaledVector(dir, dist);
  controls.minDistance = dist * 0.65; controls.maxDistance = dist * 1.35; camera.updateProjectionMatrix();
  return dist;
}
frameCamera();

// ---------- post ----------
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bokeh = new BokehPass(scene, camera, { focus: 15, aperture: 0.00035, maxblur: 0.0028 });
composer.addPass(bokeh);
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.12, 0.4, 0.97);
composer.addPass(bloom);
composer.addPass(new OutputPass());
composer.setPixelRatio(pr);

addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight); frameCamera(); });

// ---------- loop ----------
let last = performance.now(), el = 0; let acc = 0, frames = 0;
function tick() {
  const now = performance.now(), dt = Math.min((now - last) / 1000, 0.1); last = now; el += dt; const t = el;
  grassU.uTime.value = t;
  controls.update(dt);
  bokeh.uniforms.focus.value = camera.position.distanceTo(controls.target) - 0.6;
  for (const p of puffs) { const k = (t * 0.22 + p.userData.o) % 1; p.position.copy(p.userData.base).add(new THREE.Vector3(k * 0.35, k * 1.1, -k * 0.1)); p.scale.setScalar(0.5 + k * 1.1); p.material.opacity = 0.95; p.visible = k < 0.92; }
  clouds.forEach((c, i) => { c.position.y += Math.sin(t * 0.5 + i * 2) * 0.0015; });
  { const a = motes.geometry.attributes.position, b = motes.userData.base, s = motes.userData.seeds;
    for (let i = 0; i < s.length; i++) { a.array[i * 3] = b[i * 3] + Math.sin(t * 0.4 + s[i]) * 0.25; a.array[i * 3 + 1] = b[i * 3 + 1] + Math.sin(t * 0.6 + s[i] * 2) * 0.2; a.array[i * 3 + 2] = b[i * 3 + 2] + Math.cos(t * 0.35 + s[i]) * 0.25; }
    a.needsUpdate = true; }
  composer.render(dt);
  // adaptive resolution for slower phones
  acc += dt; frames++;
  if (frames === 90) { if (acc / frames > 0.026 && pr > 1) { pr = Math.max(1, pr - 0.35); renderer.setPixelRatio(pr); composer.setPixelRatio(pr); } acc = 0; frames = 0; }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
window.__ready = true;
