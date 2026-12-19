// A 水彩绘本岛 — see credits in index.html
import * as THREE from 'three';
import { OrbitControls } from './js/OrbitControls.js';
import { mergeGeometries, mergeVertices } from './js/BufferGeometryUtils.js';

THREE.ColorManagement.enabled = false; // all colors are authored as final display values

const DPR = Math.min(window.devicePixelRatio || 1, 2);
const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(DPR);
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(26, innerWidth / innerHeight, 1, 200);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, -0.6, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = false;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.45;
controls.minPolarAngle = 0.75;
controls.maxPolarAngle = 1.2;
controls.rotateSpeed = 0.6;

const C = (r, g, b) => new THREE.Color(r, g, b);
const LIGHT = new THREE.Vector3(0.55, 0.8, 0.35).normalize();
const shared = { uTime: { value: 0 }, uLight: { value: LIGHT } };

// ---------- shared GLSL ----------
const NOISE = /* glsl */`
float h31(vec3 p){ p=fract(p*0.3183099+0.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
`;
const WIND = /* glsl */`
uniform float uTime; uniform float uWind;
vec3 windOffset(vec3 wp, float k){
  float g = sin(uTime*0.9 + wp.x*0.35 + wp.z*0.22)*0.5+0.5;          // travelling gust
  float s = sin(uTime*2.1 + wp.x*1.7 + wp.z*1.3 + wp.y*2.0);         // flutter
  return vec3(0.9, 0.0, 0.45) * (g*0.7 + s*0.3) * k * uWind;
}
`;

// ---------- toon (3 bands) material ----------
function toon({ color = C(1, 1, 1), vertexColors = false, instanced = false, foliage = 0, wind = 0, shadow = C(0.62, 0.68, 0.88), mottle = 0.12, rim = 0.0, emissive = 0 } = {}) {
  const defines = {};
  if (vertexColors) defines.USE_VC = '';
  return new THREE.ShaderMaterial({
    defines,
    uniforms: { ...shared, uColor: { value: color }, uShadow: { value: shadow }, uFoliage: { value: foliage }, uWind: { value: wind }, uMottle: { value: mottle }, uRim: { value: rim }, uEmissive: { value: emissive } },
    vertexShader: NOISE + WIND + /* glsl */`
      varying vec3 vN; varying vec3 vW; varying vec3 vC; varying vec3 vV;
      #ifdef USE_VC
      attribute vec3 color;
      #endif
      void main(){
        vec4 lp = vec4(position,1.0);
        #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
          vec3 n = mat3(instanceMatrix) * normal;
        #else
          vec3 n = normal;
        #endif
        vec4 wp = modelMatrix * lp;
        wp.xyz += windOffset(wp.xyz, clamp(position.y+0.5,0.0,2.0)) * 0.05;
        vW = wp.xyz;
        vN = normalize(mat3(modelMatrix) * n);
        vV = normalize(cameraPosition - wp.xyz);
        vC = vec3(1.0);
        #ifdef USE_VC
          vC = color;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vC = instanceColor;
        #endif
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: NOISE + /* glsl */`
      uniform vec3 uColor, uShadow, uLight; uniform float uFoliage, uMottle, uRim, uEmissive, uTime;
      varying vec3 vN; varying vec3 vW; varying vec3 vC; varying vec3 vV;
      void main(){
        vec3 N = normalize(vN);
        vec3 base = uColor * vC;
        float n1 = vnoise(vW*2.3), n2 = vnoise(vW*7.1+11.0);
        base *= 1.0 - uMottle*0.5 + uMottle*(n1*0.7+n2*0.3);          // pigment mottling
        float ndl = dot(N, uLight);
        ndl += (n1-0.5)*0.55*uFoliage + (n2-0.5)*0.18*uFoliage;        // wet, broken band edges on foliage
        float b = smoothstep(-0.08,-0.02,ndl)*0.5 + smoothstep(0.42,0.5,ndl)*0.5;   // 3 bands: 0 / .5 / 1
        vec3 lit = mix(uShadow, vec3(1.0), b);
        vec3 col = base * lit * mix(vec3(1.0), vec3(1.04,1.02,0.95), step(0.75,b));
        float fr = 1.0 - max(dot(N, normalize(vV)), 0.0);
        col *= 1.0 - uRim * smoothstep(0.55, 0.95, fr + (n2-0.5)*0.25); // pigment pooling at silhouette
        col = mix(col, base, uEmissive);
        gl_FragColor = vec4(col, 1.0);
      }`
  });
}

// ---------- colored outline (inverted hull) ----------
function hullMat(color, width = 0.0028, wind = 0) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { ...shared, uColor: { value: color }, uWidth: { value: width }, uWind: { value: wind } },
    vertexShader: NOISE + WIND + /* glsl */`
      uniform float uWidth;
      void main(){
        vec4 wp = modelMatrix * vec4(position,1.0);
        wp.xyz += windOffset(wp.xyz, clamp(position.y+0.5,0.0,2.0)) * 0.05;
        vec4 mv = viewMatrix * wp;
        vec3 n = normalize(mat3(viewMatrix) * mat3(modelMatrix) * normal);
        mv.xyz += n * (-mv.z) * uWidth;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform vec3 uColor; void main(){ gl_FragColor = vec4(uColor,1.0); }`
  });
}
function hullGeo(g) {
  const h = g.clone();
  for (const k of Object.keys(h.attributes)) if (k !== 'position') h.deleteAttribute(k);
  const m = mergeVertices(h, 1e-3);
  m.computeVertexNormals();
  return m;
}
function addOutlined(geo, mat, lineColor, width, parent = scene, wind = 0) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(geo, mat);
  const hl = new THREE.Mesh(hullGeo(geo), hullMat(lineColor, width, wind));
  g.add(m, hl);
  parent.add(g);
  return g;
}

// ---------- JS noise for geometry ----------
function hash(x, y, z) { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); }
function noise3(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  let fx = x - ix, fy = y - iy, fz = z - iz;
  fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); fz = fz * fz * (3 - 2 * fz);
  const L = (a, b, t) => a + (b - a) * t;
  const v = (a, b, c) => hash(ix + a, iy + b, iz + c);
  return L(L(L(v(0, 0, 0), v(1, 0, 0), fx), L(v(0, 1, 0), v(1, 1, 0), fx), fy),
           L(L(v(0, 0, 1), v(1, 0, 1), fx), L(v(0, 1, 1), v(1, 1, 1), fx), fy), fz);
}
function lumpy(geo, amp, freq, seed = 0) {
  const p = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = noise3(v.x * freq + seed, v.y * freq, v.z * freq) - 0.5;
    v.multiplyScalar(1 + n * amp);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}
function blob(r, detail, amp, freq, seed) {
  return lumpy(mergeVertices(new THREE.IcosahedronGeometry(r, detail).deleteAttribute('uv').deleteAttribute('normal')), amp, freq, seed);
}

// ---------- island ----------
const R0 = 4.8;
const topH = r => 0.38 * (1 - Math.pow(Math.min(r / R0, 1), 2.2));
const rimNoise = a => 1 + (noise3(Math.cos(a) * 1.6 + 3, Math.sin(a) * 1.6, 0.5) - 0.5) * 0.18;
{
  const pts = [];
  const cliff = [[0, -5.6], [0.5, -5.3], [1.2, -4.6], [1.8, -3.9], [2.6, -3.0], [3.3, -2.2], [3.9, -1.5], [4.35, -0.85], [4.65, -0.35], [4.85, -0.05]];
  for (const [r, y] of cliff) pts.push(new THREE.Vector2(r, y));
  for (let i = 0; i <= 14; i++) { const r = R0 - (i / 14) * R0; pts.push(new THREE.Vector2(Math.max(r, 0.0001), topH(r) + (i === 0 ? 0.02 : 0))); }
  let geo = new THREE.LatheGeometry(pts, 72);
  geo.deleteAttribute('uv'); geo.deleteAttribute('normal');
  geo = mergeVertices(geo, 1e-4);
  const p = geo.attributes.position, col = new Float32Array(p.count * 3);
  const grassA = C(0.50, 0.76, 0.52), grassB = C(0.66, 0.84, 0.55), strata = [C(0.96, 0.89, 0.74), C(0.92, 0.77, 0.62), C(0.97, 0.85, 0.68), C(0.86, 0.74, 0.68), C(0.78, 0.73, 0.82)];
  const v = new THREE.Vector3(), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const a = Math.atan2(v.z, v.x), rn = rimNoise(a);
    const isTop = v.y > -0.02;
    const yDrop = isTop ? 0 : (noise3(v.x * 0.9, v.y * 0.6, v.z * 0.9) - 0.5) * 0.5;
    v.x *= rn; v.z *= rn; v.y += yDrop * (v.y < -0.4 ? 1 : 0);
    p.setXYZ(i, v.x, v.y, v.z);
    if (isTop) {
      c.copy(grassA).lerp(grassB, noise3(v.x * 0.5, 1, v.z * 0.5));
    } else {
      const t = (-v.y + (noise3(v.x * 1.2, v.y * 0.3, v.z * 1.2) - 0.5) * 0.9) * 0.9;
      const k = Math.max(0, Math.min(strata.length - 1, Math.floor(t)));
      c.copy(strata[k]);
      if (v.y > -0.35) c.lerp(grassA, 0.7); // grassy lip
    }
    col.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  addOutlined(geo, toon({ vertexColors: true, mottle: 0.16, rim: 0.12 }), C(0.42, 0.45, 0.55), 0.0022);
}
const groundY = (x, z) => topH(Math.hypot(x, z));

// ---------- pond ----------
const POND = { x: -1.6, z: 1.3, rx: 1.15, rz: 0.8 };
{
  const g = new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2);
  const m = new THREE.ShaderMaterial({
    uniforms: { ...shared },
    vertexShader: `varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `,
    fragmentShader: NOISE + `uniform float uTime; varying vec2 vP; void main(){ float r=length(vP);
      vec3 deep=vec3(0.45,0.72,0.86), shal=vec3(0.70,0.88,0.90);
      vec3 c=mix(deep,shal,smoothstep(0.35,0.95,r+ (vnoise(vec3(vP*3.0,uTime*0.2))-0.5)*0.3));
      float s=step(0.86,vnoise(vec3(vP*6.0+uTime*0.15,1.0)));  c=mix(c,vec3(0.97,0.99,1.0),s*0.8);
      c=mix(c,vec3(0.36,0.58,0.66),smoothstep(0.9,0.98,r)); gl_FragColor=vec4(c,1.0);} `,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
  });
  const pond = new THREE.Mesh(g, m);
  pond.scale.set(POND.rx, 1, POND.rz);
  pond.position.set(POND.x, groundY(POND.x, POND.z) + 0.02, POND.z);
  scene.add(pond);
  // lily pads
  const lily = toon({ color: C(0.44, 0.74, 0.50), mottle: 0.1 });
  for (const [dx, dz, s] of [[0.3, -0.2, 0.16], [-0.35, 0.15, 0.12], [0.05, 0.35, 0.1]]) {
    const l = new THREE.Mesh(new THREE.CircleGeometry(s, 14, 0.4, Math.PI * 1.85).rotateX(-Math.PI / 2), lily);
    l.position.set(POND.x + dx, pond.position.y + 0.02, POND.z + dz); scene.add(l);
  }
}

// ---------- cottage ----------
const HOUSE = { x: 1.3, z: -0.9, ry: -0.5 };
{
  const house = new THREE.Group();
  const line = C(0.55, 0.42, 0.40);
  const wall = new THREE.BoxGeometry(1.3, 0.95, 1.0);
  const w = addOutlined(wall, toon({ color: C(0.98, 0.94, 0.84), mottle: 0.1 }), line, 0.0022, house); w.position.y = 0.47;
  const roofShape = new THREE.Shape(); roofShape.moveTo(-0.72, 0); roofShape.lineTo(0, 0.62); roofShape.lineTo(0.72, 0); roofShape.closePath();
  const roofG = new THREE.ExtrudeGeometry(roofShape, { depth: 1.3, bevelEnabled: false }).translate(0, 0, -0.65).rotateY(Math.PI / 2);
  roofG.deleteAttribute('uv');
  const roof = addOutlined(roofG, toon({ color: C(0.94, 0.52, 0.45), mottle: 0.15, shadow: C(0.66, 0.62, 0.86) }), C(0.62, 0.30, 0.32), 0.0022, house); roof.position.y = 0.92; roof.scale.set(1.12, 1, 1.05);
  const ch = addOutlined(new THREE.BoxGeometry(0.18, 0.4, 0.18), toon({ color: C(0.86, 0.64, 0.52) }), line, 0.0022, house); ch.position.set(0.32, 1.35, 0.18);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.44), toon({ color: C(0.66, 0.48, 0.38), emissive: 0.4 })); door.position.set(0.0, 0.24, 0.505); house.add(door);
  const winM = toon({ color: C(1.0, 0.86, 0.52), emissive: 0.85 });
  for (const x of [-0.6505, 0.6505]) { const wnd = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.24), winM); wnd.position.set(x, 0.55, 0); wnd.rotation.y = Math.sign(x) * Math.PI / 2; house.add(wnd); }
  const wf = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.22), winM); wf.position.set(0.4, 0.58, 0.505); house.add(wf);
  house.position.set(HOUSE.x, groundY(HOUSE.x, HOUSE.z) - 0.04, HOUSE.z); house.rotation.y = HOUSE.ry;
  scene.add(house);
  // stepping stones toward the pond
  const stoneM = toon({ color: C(0.95, 0.91, 0.82), mottle: 0.1 });
  for (let i = 0; i < 6; i++) {
    const t = (i + 0.6) / 6.5;
    const x = THREE.MathUtils.lerp(HOUSE.x + 0.1, POND.x + 0.9, t) + Math.sin(t * 5) * 0.2, z = THREE.MathUtils.lerp(HOUSE.z + 0.75, POND.z - 0.4, t);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.06, 9), stoneM);
    s.position.set(x, groundY(x, z) + 0.01, z); s.scale.set(1, 1, 0.8 + (i % 2) * 0.2); s.rotation.y = i; scene.add(s);
  }
}

// ---------- trees (watercolor foliage) ----------
const trees = [];
function tree(x, z, s, colA, line, seed, rimAmt = 0.35) {
  const g = new THREE.Group();
  const trunk = new THREE.CylinderGeometry(0.08, 0.13, 1.0, 7).translate(0, 0.5, 0); trunk.deleteAttribute('uv');
  addOutlined(trunk, toon({ color: C(0.70, 0.52, 0.42) }), C(0.45, 0.32, 0.30), 0.002, g);
  const parts = [];
  const lobes = [[0, 1.25, 0, 0.62], [0.38, 1.05, 0.12, 0.42], [-0.34, 1.1, -0.1, 0.45], [0.05, 1.62, -0.05, 0.42], [0.1, 1.0, -0.38, 0.38], [-0.12, 1.02, 0.36, 0.36]];
  lobes.forEach(([lx, ly, lz, r], i) => parts.push(blob(r, 2, 0.35, 2.2, seed + i * 3.1).translate(lx, ly, lz)));
  const canopy = mergeGeometries(parts);
  addOutlined(canopy, toon({ color: colA, foliage: 1, wind: 1, mottle: 0.22, rim: rimAmt, shadow: C(0.55, 0.66, 0.86) }), line, 0.0024, g, 1);
  g.position.set(x, groundY(x, z) - 0.05, z); g.scale.setScalar(s); g.rotation.y = seed;
  scene.add(g); trees.push(g);
}
tree(-2.4, -1.4, 1.25, C(0.52, 0.78, 0.50), C(0.26, 0.46, 0.38), 1.3);
tree(-0.6, -2.6, 1.0, C(0.62, 0.84, 0.62), C(0.30, 0.52, 0.44), 4.7);
tree(2.9, 1.2, 1.1, C(0.99, 0.78, 0.80), C(0.72, 0.42, 0.52), 8.2, 0.25);   // blossom tree (warm accent)
tree(3.2, -2.3, 0.75, C(0.55, 0.80, 0.58), C(0.28, 0.48, 0.40), 2.2);
// bushes
for (const [x, z, s, c] of [[0.2, -1.6, 0.5, C(0.56, 0.80, 0.55)], [-3.3, 0.6, 0.45, C(0.60, 0.83, 0.60)], [1.9, 2.6, 0.4, C(0.52, 0.76, 0.52)], [0.3, 0.5, 0.32, C(0.62, 0.84, 0.58)]]) {
  const g = addOutlined(blob(s, 2, 0.4, 2.5, x * 3).scale(1, 0.75, 1), toon({ color: c, foliage: 1, mottle: 0.2, rim: 0.3, shadow: C(0.55, 0.66, 0.86) }), C(0.28, 0.48, 0.40), 0.0024);
  g.position.set(x, groundY(x, z) + s * 0.35, z);
}

// ---------- grass (instanced, wind) ----------
const inHouse = (x, z) => { const dx = x - HOUSE.x, dz = z - HOUSE.z; const c = Math.cos(-HOUSE.ry), s = Math.sin(-HOUSE.ry); const lx = dx * c - dz * s, lz = dx * s + dz * c; return Math.abs(lx) < 0.85 && Math.abs(lz) < 0.7; };
const inPond = (x, z) => ((x - POND.x) / (POND.rx + 0.05)) ** 2 + ((z - POND.z) / (POND.rz + 0.05)) ** 2 < 1;
{
  const COUNT = 9000;
  const bg = new THREE.BufferGeometry();
  const W = 0.045, ys = [0, 0.35, 0.7, 1.0], pos = [];
  ys.forEach(y => { const w = W * (1 - y) ** 0.9; pos.push(-w, y, 0, w, y, 0); });
  bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  bg.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(pos.length).fill(0).map((_, i) => (i % 3 === 2 ? 1 : 0)), 3));
  bg.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6, 5, 7, 6]);
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { ...shared, uWind: { value: 1 } },
    vertexShader: NOISE + WIND + `
      varying float vH; varying vec3 vW;
      void main(){
        vec4 wp = modelMatrix * instanceMatrix * vec4(position,1.0);
        float h = position.y; vH = h;
        vec3 root = (modelMatrix * instanceMatrix * vec4(0.0,0.0,0.0,1.0)).xyz;
        wp.xyz += windOffset(root, 1.0) * 0.22 * h*h;
        vW = root;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: NOISE + `
      varying float vH; varying vec3 vW;
      void main(){
        float p = vnoise(vW*0.7);
        vec3 baseC = mix(vec3(0.36,0.62,0.48), vec3(0.46,0.68,0.44), p);
        vec3 tipC  = mix(vec3(0.70,0.88,0.66), vec3(0.84,0.90,0.60), p);
        vec3 c = mix(baseC, tipC, smoothstep(0.1,0.95,vH));
        gl_FragColor = vec4(c,1.0);
      }`
  });
  const inst = new THREE.InstancedMesh(bg, mat, COUNT);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), ps = new THREE.Vector3();
  let n = 0, guard = 0;
  while (n < COUNT && guard++ < COUNT * 4) {
    const r = Math.sqrt(Math.random()) * (R0 - 0.35), a = Math.random() * Math.PI * 2;
    const x = Math.cos(a) * r * rimNoise(a), z = Math.sin(a) * r * rimNoise(a);
    if (inHouse(x, z) || inPond(x, z)) continue;
    const tuft = noise3(x * 0.8, 5, z * 0.8);
    ps.set(x, groundY(x, z) - 0.02, z);
    e.set((Math.random() - 0.5) * 0.4, Math.random() * Math.PI, (Math.random() - 0.5) * 0.4); q.setFromEuler(e);
    const hgt = (0.16 + Math.random() * 0.16) * (0.6 + tuft * 0.9);
    sc.set(1 + Math.random() * 0.6, hgt, 1);
    inst.setMatrixAt(n++, m4.compose(ps, q, sc));
  }
  inst.count = n;
  inst.frustumCulled = false;
  scene.add(inst);
}

// ---------- flowers (warm accents) ----------
{
  const COUNT = 260;
  const g = new THREE.IcosahedronGeometry(0.055, 0);
  const inst = new THREE.InstancedMesh(g, toon({ instanced: true, mottle: 0.05, shadow: C(0.78, 0.76, 0.92) }), COUNT);
  const pal = [C(1.0, 0.72, 0.76), C(1.0, 0.92, 0.62), C(1.0, 0.98, 0.94), C(0.98, 0.62, 0.52), C(0.80, 0.74, 0.98)];
  const m4 = new THREE.Matrix4(); let n = 0, guard = 0;
  while (n < COUNT && guard++ < 5000) {
    const r = Math.sqrt(Math.random()) * (R0 - 0.5), a = Math.random() * Math.PI * 2;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (inHouse(x, z) || inPond(x, z)) continue;
    if (noise3(x * 0.9 + 9, 2, z * 0.9) < 0.52) continue; // flowers grow in patches
    m4.makeTranslation(x, groundY(x, z) + 0.2 + Math.random() * 0.08, z);
    inst.setMatrixAt(n, m4);
    inst.setColorAt(n, pal[Math.floor(noise3(x * 0.6, 7, z * 0.6) * 9 + Math.random() * 1.2) % pal.length]);
    n++;
  }
  inst.count = n;
  scene.add(inst);
}

// ---------- little floating rocks ----------
const rocks = [];
for (const [x, y, z, s] of [[6.2, -1.6, 2.8, 0.55], [-6.0, -0.6, -2.2, 0.4], [-3.8, -3.6, 5.0, 0.32]]) {
  const g = new THREE.Group();
  const rock = blob(1, 2, 0.3, 1.4, x).scale(1, 0.9, 1).translate(0, -0.55, 0);
  const pp = rock.attributes.position;
  for (let i = 0; i < pp.count; i++) { if (pp.getY(i) > -0.2) pp.setY(i, -0.2 + (pp.getY(i) + 0.2) * 0.25); else pp.setY(i, pp.getY(i) * 1.4); }
  rock.computeVertexNormals();
  const cols = new Float32Array(pp.count * 3);
  for (let i = 0; i < pp.count; i++) { const top = pp.getY(i) > -0.32; const c = top ? C(0.56, 0.80, 0.55) : C(0.90, 0.78, 0.64).lerp(C(0.72, 0.64, 0.72), Math.min(1, -pp.getY(i) / 1.8)); cols.set([c.r, c.g, c.b], i * 3); }
  rock.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  addOutlined(rock, toon({ vertexColors: true, mottle: 0.15 }), C(0.42, 0.45, 0.55), 0.0024, g);
  g.position.set(x, y, z); g.scale.setScalar(s); g.userData.y0 = y; g.userData.ph = x;
  scene.add(g); rocks.push(g);
}

// ---------- Ghibli-style solid clouds (posterized) ----------
const clouds = [];
const cloudMat = new THREE.ShaderMaterial({
  uniforms: { ...shared },
  vertexShader: `varying vec3 vN; varying vec3 vW; void main(){ vec4 wp=modelMatrix*vec4(position,1.0); vW=wp.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*wp; }`,
  fragmentShader: NOISE + `uniform vec3 uLight; varying vec3 vN; varying vec3 vW;
    void main(){ vec3 N=normalize(vN); float ndl=dot(N,normalize(uLight+vec3(0.0,0.4,0.0))) + (vnoise(vW*1.3)-0.5)*0.35;
      float up = N.y*0.5+0.5;
      vec3 sh=vec3(0.72,0.78,0.94), mid=vec3(0.88,0.91,0.98), hi=vec3(1.0,0.995,0.965);
      vec3 c = ndl<0.12 ? sh : (ndl<0.55 ? mid : hi);
      c = mix(c, c*vec3(0.96,0.95,1.0), smoothstep(0.35,0.0,up)*0.6);
      gl_FragColor=vec4(c,1.0);} `
});
function cloud(seed, w) {
  const parts = [];
  const n = 5 + Math.floor(hash(seed, 1, 2) * 4);
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1) - 0.5);
    const r = (0.55 + hash(seed, i, 3) * 0.45) * (1 - Math.abs(t) * 0.9) * w * 0.5 + 0.25;
    parts.push(blob(r, 2, 0.18, 1.2, seed + i).translate(t * w, r * 0.35 + hash(seed, i, 9) * 0.25, (hash(seed, i, 5) - 0.5) * w * 0.25));
  }
  parts.push(blob(w * 0.42, 2, 0.1, 1.0, seed).scale(1.25, 0.32, 0.7).translate(0, 0.05, 0)); // flat bottom
  return mergeGeometries(parts);
}
const cloudLine = C(0.66, 0.74, 0.90);
const cloudDefs = [
  [13.5, 2.2, 0.0, 3.0], [12.0, -0.2, 2.1, 2.4], [15, 4.0, 3.9, 2.6], [12.5, -2.6, 5.0, 3.2], [14.5, 1.0, 1.1, 1.8],
  [9.5, -8.6, 0.6, 3.4], [10.0, -9.0, 2.4, 3.8], [9.0, -8.4, 4.2, 3.2], [10.5, -9.2, 5.6, 3.9], [5.5, -9.6, 3.2, 3.0]
];
cloudDefs.forEach(([rad, y, ang, w], i) => {
  const g = addOutlined(cloud(i * 7.3 + 1, w), cloudMat, cloudLine, 0.0018);
  g.userData = { rad, y, ang, sp: 0.012 + (i % 3) * 0.004 };
  g.scale.setScalar(1);
  clouds.push(g);
});

// ---------- post: tilt-shift + watercolor paper ----------
const rt = new THREE.WebGLRenderTarget(1, 1, { samples: 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, type: THREE.UnsignedByteType });
const paper = new THREE.TextureLoader().load('./paper.jpg');
paper.wrapS = paper.wrapT = THREE.RepeatWrapping;
paper.colorSpace = THREE.NoColorSpace;
const post = new THREE.ShaderMaterial({
  uniforms: { tScene: { value: rt.texture }, tPaper: { value: paper }, uRes: { value: new THREE.Vector2() }, uMaxLod: { value: 3 }, uTime: shared.uTime },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0);} `,
  fragmentShader: `
    uniform sampler2D tScene, tPaper; uniform vec2 uRes; uniform float uMaxLod, uTime; varying vec2 vUv;
    float lum(vec3 c){ return dot(c, vec3(0.299,0.587,0.114)); }
    vec4 tap(vec2 uv, float lod){ return textureLod(tScene, uv, lod); }
    void main(){
      vec2 uv = vUv; float asp = uRes.x/uRes.y; float px = uRes.y/1000.0;
      vec2 puv = uv*vec2(asp,1.0)*1.7;
      vec4 P  = texture2D(tPaper, puv);
      vec4 P2 = texture2D(tPaper, uv*vec2(asp,1.0)*0.45+0.37);
      uv += (P2.gb-0.5) * 5.0 * px / uRes;                          // pigment bleed wobble
      float t = smoothstep(0.10, 0.44, abs(uv.y-0.47)) + 0.25*smoothstep(0.30,0.5,abs(uv.x-0.5));
      t = clamp(t,0.0,1.0);
      float lod = t*uMaxLod;
      vec2 o = exp2(lod)*0.7/uRes;
      vec4 s = (tap(uv+vec2(o.x,o.y*0.3),lod)+tap(uv-vec2(o.x,o.y*0.3),lod)+tap(uv+vec2(-o.x*0.3,o.y),lod)+tap(uv+vec2(o.x*0.3,-o.y),lod))*0.25;
      // sky wash
      vec3 sky = mix(vec3(0.86,0.93,0.93), vec3(0.55,0.77,0.92), smoothstep(0.05,0.95,uv.y + (P2.g-0.5)*0.25));
      sky *= 0.95 + 0.09*P2.g;
      vec3 col = sky*(1.0-s.a) + s.rgb;
      // wet-edge darkening (pigment pooling on shape edges), in focus only
      vec2 e = 1.6*px/uRes;
      vec4 a0 = tap(uv+vec2(e.x,0.0),0.0), a1 = tap(uv-vec2(e.x,0.0),0.0), a2 = tap(uv+vec2(0.0,e.y),0.0), a3 = tap(uv-vec2(0.0,e.y),0.0);
      vec4 c0 = tap(uv,0.0);
      vec3 avg = (a0.rgb+a1.rgb+a2.rgb+a3.rgb)*0.25 + sky*(1.0-(a0.a+a1.a+a2.a+a3.a)*0.25);
      vec3 cc = c0.rgb + sky*(1.0-c0.a);
      float edge = clamp(length(avg-cc)*1.6, 0.0, 0.22) * (1.0-t);
      col *= 1.0 - edge*vec3(0.9,0.8,0.6);
      // granulation + paper tooth
      col -= (1.0-lum(col)) * 0.16 * (P.b-0.5);
      col = mix(col, vec3(0.99,0.975,0.93), 0.06);
      col *= 0.92 + 0.09*P.r;
      // unpainted paper border with ragged bleed edge
      vec2 q = (vUv-0.5)*2.0;
      float d = pow(pow(abs(q.x),5.0)+pow(abs(q.y),5.0), 0.2);
      float nn = (P2.g-0.5)*0.22 + (P.b-0.5)*0.05;
      float m = smoothstep(0.90, 0.99, d+nn);
      float ring = smoothstep(0.80, 0.90, d+nn)*(1.0-m);
      col *= 1.0 - 0.09*ring;
      vec3 paperC = vec3(0.975,0.955,0.905)*(0.95+0.06*P.r);
      col = mix(col, paperC, m);
      gl_FragColor = vec4(col,1.0);
    }`,
  depthTest: false, depthWrite: false
});
const postScene = new THREE.Scene();
const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));

// ---------- layout ----------
function layout() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  const W = Math.floor(w * DPR), H = Math.floor(h * DPR);
  rt.setSize(W, H);
  post.uniforms.uRes.value.set(W, H);
  post.uniforms.uMaxLod.value = Math.max(1.5, Math.log2(H / 260));
  const fit = 30 / Math.pow(Math.min(camera.aspect, 1.25), 0.95);
  controls.minDistance = fit * 0.75; controls.maxDistance = fit * 1.35;
  return fit;
}
const dist = layout();
const startDir = new THREE.Vector3(0.62, 0.62, 0.9).normalize();
camera.position.copy(controls.target).addScaledVector(startDir, dist);
controls.update();
addEventListener('resize', () => { const f = layout(); const d = camera.position.distanceTo(controls.target); camera.position.sub(controls.target).setLength(THREE.MathUtils.clamp(d, f * 0.75, f * 1.35)).add(controls.target); });

renderer.setClearColor(0x000000, 0);
const t0 = performance.now();
function frame() {
  const t = (performance.now() - t0) / 1000;
  shared.uTime.value = t;
  clouds.forEach(g => { const u = g.userData, a = u.ang + t * u.sp; g.position.set(Math.cos(a) * u.rad, u.y + Math.sin(t * 0.3 + u.ang) * 0.12, Math.sin(a) * u.rad); g.rotation.y = -a + Math.PI / 2; });
  rocks.forEach(g => { g.position.y = g.userData.y0 + Math.sin(t * 0.7 + g.userData.ph) * 0.15; });
  controls.update();
  renderer.setRenderTarget(rt);
  renderer.clear();
  renderer.render(scene, camera);
  renderer.setRenderTarget(null);
  renderer.render(postScene, postCam);
  requestAnimationFrame(frame);
}
frame();
