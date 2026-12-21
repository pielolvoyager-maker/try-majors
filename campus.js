import * as THREE from "./vendor/three.module.js";
// v10 phone speed: a lighter tier only on a touch screen of phone size (a wide screen with a mouse keeps full quality).
const LITE = (() => { try { return matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) <= 820; } catch (e) { return false; } })();
const WEAK = LITE && ((navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4));
/* Tryversity v4: the 3D campus, a warm toy diorama built from code. No model files and no image files: every texture is
   drawn on a canvas here. Drawn with three.js r187 from the official npm package "three" (MIT licence), vendored in
   ./vendor. The page's classic scripts use it through window.TryCampus (version 4). */

THREE.setConsoleFunction((type, msg, ...rest) => { if (type !== "log") console[type](msg, ...rest); }); // keep warnings and errors, drop info lines

const TAU = Math.PI * 2, PI = Math.PI, RING = 25, ROAD = 16.4, PLAZA = 10.6, ISLAND = 46, LIME = "#d4f25b", TEAL = "#0d4b4b";
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const swoop = t => t * t * t * (t * (t * 6 - 15) + 10);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const rand = seed => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const WELCOME = "Hi, I am Dalil, your guide. Tap a building to try a major.";
const MOTIONS = ["full", "calm", "off"];
const _c = new THREE.Color(), _v = new THREE.Vector3(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _e = new THREE.Euler();
let C = null, styled = false;

// Theme colours. Buildings keep the same paint in both themes; the light does the work.
const LIGHT = {
  sky: [[-1, "#9fcde6"], [-0.5, "#cfe6ee"], [-0.33, "#fdf2df"], [-0.27, "#dcEFF4"], [-0.14, "#a3d3ef"], [1, "#4f9fdc"]],
  fog: "#e9f1ee", grass: "#a8d68b", grass2: "#9acb7e", lip: "#86bb6a", soil: "#c08a5c", soil2: "#9c6a45", rock: "#a39a8f", rock2: "#867d74",
  plaza: "#f5ead2", plaza2: "#ecdfc2", curb: "#ddd0b2", path: "#f2e4c6", road: "#c4beb2", dash: "#fbf7ee", water: "#5fc0e6",
  hemiSky: "#fff8ec", hemiGround: "#b4cc95", hemi: 1.7, sun: "#fff0d4", sunI: 2.6, fill: "#d2e6ff", fillI: 0.55,
  crown: ["#5aa95e", "#6db55e", "#4f9a5a", "#86bf5c"], pine: ["#3f8a58", "#4a9660"], trunk: "#8a6242", cloud: "#ffffff", cloudE: "#dfe9f0", cloudEI: 0.35,
};
const DARK = {
  sky: [[-1, "#050816"], [-0.55, "#0c1442"], [-0.31, "#2559c0"], [-0.23, "#2d2680"], [-0.12, "#141a4e"], [0.2, "#0b1236"], [1, "#03050f"]], // v7 space look: navy, a cyan-blue horizon, violet
  fog: "#16204e", grass: "#6f9a6a", grass2: "#66916a", lip: "#5d865e", soil: "#8a6050", soil2: "#6c4a40", rock: "#6d6678", rock2: "#575163",
  plaza: "#d8c9aa", plaza2: "#cbbb9b", curb: "#b8aa8c", path: "#cdbd9d", road: "#77738a", dash: "#e8e0c8", water: "#4fa6d0",
  hemiSky: "#a9b6f0", hemiGround: "#2a2c5c", hemi: 1.15, sun: "#c7cfff", sunI: 0.95, fill: "#7f74ff", fillI: 0.45,
  crown: ["#3f7d52", "#4a8a55", "#38704c", "#5a8f55"], pine: ["#2f6a4c", "#376f50"], trunk: "#5e4434", cloud: "#6f78c8", cloudE: "#1f2a66", cloudEI: 0.7,
};
const PAINT = { wall: "#fbf6ec", trim: "#e6dccb", stone: "#efe9dc", stone2: "#ddd5c4", white: "#ffffff", metal: "#c9ced3", dark: "#454c55", door: "#3a3f45", glass: "#cfe7f3" };
const WDAY = ["#bfe0ef", "#d7edf6", "#b3d6ea"], WLIT = ["#ffd98a", "#ffe7aa", "#ffc96e"], WOFF = "#3e4063";
const mix = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t);

function tm(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, "YXZ")), new THREE.Vector3(sx, sy, sz));
}

// A kit collects coloured parts and merges them into one geometry: one draw call per building, one for the ground.
class Kit {
  constructor(o = {}) { this.p = []; this.n = []; this.c = []; this.o = o; this.list = []; }
  add(geo, color, m) {
    let g = geo.index ? geo.toNonIndexed() : geo;
    if (g !== geo) geo.dispose();
    if (m) g.applyMatrix4(m);
    if (!g.attributes.normal) g.computeVertexNormals();
    const P = g.attributes.position.array, N = g.attributes.normal.array, s = this.p.length / 3;
    _c.set(color);
    for (let i = 0; i < P.length; i += 3) { this.p.push(P[i], P[i + 1], P[i + 2]); this.n.push(N[i], N[i + 1], N[i + 2]); this.c.push(_c.r, _c.g, _c.b); }
    g.dispose();
    return [s, P.length / 3];
  }
  tri(a, b, d, color) {
    const e1 = _v.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]), e2 = new THREE.Vector3(d[0] - a[0], d[1] - a[1], d[2] - a[2]), nn = e1.cross(e2).normalize();
    _c.set(color);
    for (const q of [a, b, d]) { this.p.push(q[0], q[1], q[2]); this.n.push(nn.x, nn.y, nn.z); this.c.push(_c.r, _c.g, _c.b); }
  }
  box(w, h, d, c, x = 0, y = 0, z = 0, ry = 0) { return this.add(new THREE.BoxGeometry(w, h, d), c, tm(x, y + h / 2, z, ry)); }
  cyl(rt, rb, h, c, x = 0, y = 0, z = 0, seg = 16, ry = 0) { return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), c, tm(x, y + h / 2, z, ry)); }
  ball(r, c, x = 0, y = 0, z = 0, ws = 12, hs = 8) { return this.add(new THREE.SphereGeometry(r, ws, hs), c, tm(x, y, z)); }
  dome(r, c, x = 0, y = 0, z = 0, seg = 18, sy = 1) { return this.add(new THREE.SphereGeometry(r, seg, Math.max(4, seg >> 1), 0, TAU, 0, PI / 2), c, tm(x, y, z, 0, 0, 0, 1, sy, 1)); }
  ext(pts, depth, c, m) {
    const sh = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
    const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2);
    return this.add(g, c, m);
  }
  win(geo, m, tw = true, force = null) { // windows: pale glass by day, warm and mostly lit by night
    const o = this.o; let c = force, lit = true;
    if (!c) { if (o.dark) { lit = o.rnd() < 0.72; c = lit ? WLIT[(o.rnd() * 3) | 0] : WOFF; } else c = WDAY[(o.rnd() * 3) | 0]; }
    const r = this.add(geo, c, m);
    if (tw && o.dark && !force) this.list.push({ s: r[0], n: r[1], lit });
    return r;
  }
  get count() { return this.p.length / 3; }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3));
    g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}
const wins = (w, frame, cols, rows, sx, sy, ww, wh, y0, skip) => {
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (skip && skip(c, r)) continue;
    w.win(new THREE.BoxGeometry(ww, wh, 0.14), frame.clone().multiply(tm((c - (cols - 1) / 2) * sx, y0 + r * sy, 0.02)));
  }
};
const ring4 = (w, cx, cz, W, D, rows, sy, y0, o = {}) => { // windows on the four walls of a box
  const sx = o.sx || 1.15, ww = o.ww || 0.7, wh = o.wh || 0.85;
  const cf = Math.max(1, Math.floor((W - 0.6) / sx)), cs = Math.max(1, Math.floor((D - 0.6) / sx));
  if (!o.noFront) wins(w, tm(cx, 0, cz + D / 2), cf, rows, sx, sy, ww, wh, y0, o.skip);
  wins(w, tm(cx, 0, cz - D / 2, PI), cf, rows, sx, sy, ww, wh, y0);
  wins(w, tm(cx + W / 2, 0, cz, PI / 2), cs, rows, sx, sy, ww, wh, y0);
  wins(w, tm(cx - W / 2, 0, cz, -PI / 2), cs, rows, sx, sy, ww, wh, y0);
};
function canvasTex(w, h, draw) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.redraw = () => { const g = cv.getContext("2d"); g.clearRect(0, 0, w, h); draw(g, w, h); t.needsUpdate = true; };
  t.redraw();
  return t;
}
const shortName = s => String(s || "").split(/,| and /)[0].trim();

const CSS = `
.c3-cv{display:block;width:100%;height:100%}
.c3-layer{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:3;font-family:Outfit,"Segoe UI",system-ui,sans-serif}
.c3-lab{position:absolute;left:0;top:0;display:flex;align-items:center;gap:7px;padding:5px 11px 5px 7px;border-radius:999px;background:rgb(255 253 248/.95);color:#142525;
 box-shadow:0 1px 2px rgb(13 50 50/.18),0 6px 18px rgb(13 50 50/.16);font:700 13.5px/1.15 Outfit,"Segoe UI",system-ui,sans-serif;white-space:nowrap;pointer-events:auto;cursor:pointer;
 transform-origin:50% 100%;will-change:transform;user-select:none;-webkit-user-select:none;transition:opacity .28s ease,box-shadow .2s ease}
.c3-lab::after{content:"";position:absolute;left:50%;bottom:-4px;width:9px;height:9px;margin-left:-4.5px;background:inherit;transform:rotate(45deg);border-radius:0 0 2px 0}
.c3-dot{flex:none;width:11px;height:11px;border-radius:50%;background:var(--fc);box-shadow:0 0 0 2px rgb(255 255 255/.85)}
.c3-txt{display:flex;flex-direction:column;align-items:flex-start}
.c3-txt small{display:block;font:500 11.5px/1.25 Inter,"Segoe UI",system-ui,sans-serif;color:#4a5f5c;margin-top:1px}
.c3-short{display:none}
.c3-tick,.c3-topfit{flex:none;display:none;align-items:center;justify-content:center;border-radius:999px;background:#d4f25b;color:#0b2f2f;font:800 11px/1 Outfit,"Segoe UI",sans-serif}
.c3-tick{width:18px;height:18px;font-size:12px}
.c3-topfit{padding:3px 7px}
.c3-lab.c3-done .c3-tick,.c3-lab.c3-top .c3-topfit{display:inline-flex}
.c3-lab.c3-on{box-shadow:0 0 0 3px var(--fc),0 10px 26px rgb(13 50 50/.28);z-index:2}
.c3-lab.c3-dim{opacity:.45}
.c3-lab.c3-off{opacity:0;pointer-events:none}
.c3-mid .c3-txt small,.c3-narrow .c3-txt small{display:none}
.c3-mid .c3-lab.c3-on .c3-txt small,.c3-narrow .c3-lab.c3-on .c3-txt small{display:block}
.c3-narrow .c3-lab{font-size:11.5px;padding:3px 8px 3px 5px;gap:5px}
.c3-narrow .c3-dot{width:8px;height:8px}
.c3-narrow .c3-full{display:none}.c3-narrow .c3-short{display:inline}
.c3-narrow .c3-lab.c3-on .c3-full{display:inline}.c3-narrow .c3-lab.c3-on .c3-short{display:none}
.c3-narrow .c3-tick{width:14px;height:14px;font-size:10px}
.c3-dark .c3-lab{background:rgb(12 18 48/.92);color:#f1f4ee;box-shadow:0 1px 2px rgb(0 0 0/.4),0 6px 18px rgb(0 0 0/.35)}
.c3-dark .c3-txt small{color:#b4c9c2}
.c3-dark .c3-dot{box-shadow:0 0 0 2px rgb(255 255 255/.25)}
.c3-bubble{position:absolute;left:0;top:0;z-index:5;max-width:min(270px,72%);padding:9px 14px;border-radius:16px;background:#fffdf8;color:#142525;border:2px solid #d4f25b;
 box-shadow:0 8px 24px rgb(13 50 50/.22);font:600 14px/1.35 Inter,"Segoe UI",system-ui,sans-serif;white-space:normal;opacity:0;transition:opacity .3s ease;pointer-events:none}
.c3-bubble::before{content:"Dalil";display:block;font:800 11px/1 Outfit,"Segoe UI",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#4d6b1f;margin-bottom:3px}
.c3-bubble::after{content:"";position:absolute;left:var(--tx,50%);bottom:-8px;width:13px;height:13px;margin-left:-7px;background:inherit;border:2px solid #d4f25b;border-width:0 2px 2px 0;transform:rotate(45deg)}
.c3-bubble.c3-show{opacity:1}
.c3-dark .c3-bubble{background:#0c1230;color:#f1f4ee;box-shadow:0 8px 24px rgb(0 0 0/.45)}
.c3-dark .c3-bubble::before{color:#d4f25b}
.c3-narrow .c3-bubble{font-size:12.5px;padding:7px 11px;max-width:min(220px,80%)}
html[data-motion="off"] .c3-lab,html[data-motion="off"] .c3-bubble{transition:none}
`;
function injectStyle() {
  if (styled && document.getElementById("c3-style")) return;
  const s = document.createElement("style"); s.id = "c3-style"; s.textContent = CSS; document.head.append(s); styled = true;
}

function supported() {
  try {
    const c = document.createElement("canvas"), gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return false;
    const x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext();
    return true;
  } catch (e) { return false; }
}
const normMotion = (m, reduced) => (MOTIONS.includes(m) ? m : reduced ? "off" : "full");

/* ===== The twelve landmarks. Local frame: the door faces +z (the plaza), footprint about 8 by 7.
   Each returns the label height (top), the flag and stamp spots on the roof, and any moving parts. ===== */
const P_ = PAINT;
function hospital(c) {
  const { k, w, a, T } = c;
  k.box(7.6, 6.2, 5.6, T(0.03), 0, 0, -0.2);
  k.box(7.72, 0.3, 5.72, a, 0, 2.45, -0.2);
  k.box(7.9, 0.32, 5.9, P_.trim, 0, 6.2, -0.2);
  k.box(2.6, 2.2, 2.6, T(0.08), -2.2, 6.5, -1.4); // stair house
  k.box(2.75, 0.2, 2.75, a, -2.2, 8.7, -1.4);
  k.cyl(2.05, 2.05, 0.14, P_.dark, 1.3, 6.52, -0.3, 28);
  k.cyl(1.85, 1.85, 0.15, "#f7f3ea", 1.3, 6.52, -0.3, 28);
  k.cyl(1.62, 1.62, 0.16, P_.dark, 1.3, 6.52, -0.3, 28);
  k.box(0.26, 0.05, 1.3, "#f7f3ea", 0.88, 6.68, -0.3); k.box(0.26, 0.05, 1.3, "#f7f3ea", 1.72, 6.68, -0.3); k.box(0.6, 0.05, 0.26, "#f7f3ea", 1.3, 6.68, -0.3);
  k.box(2.5, 2.5, 0.2, "#ffffff", 0, 3.25, 2.62); // the cross sign
  k.box(0.72, 2.0, 0.22, a, 0, 3.5, 2.74); k.box(2.0, 0.72, 0.22, a, 0, 4.14, 2.74);
  k.box(3.6, 0.24, 1.6, a, 0, 2.2, 3.3);
  k.box(0.14, 2.2, 0.14, P_.metal, -1.6, 0, 3.95); k.box(0.14, 2.2, 0.14, P_.metal, 1.6, 0, 3.95);
  k.box(1.9, 2.1, 0.12, P_.door, 0, 0, 2.62);
  wins(w, tm(0, 0, 2.6), 6, 3, 1.15, 1.75, 0.78, 0.95, 1.25, (cc, r) => (cc === 2 || cc === 3) || ((cc === 1 || cc === 4) && r === 1 && false));
  wins(w, tm(0, 0, -3.0, PI), 6, 3, 1.15, 1.75, 0.78, 0.95, 1.25);
  wins(w, tm(3.8, 0, -0.2, PI / 2), 4, 3, 1.2, 1.75, 0.78, 0.95, 1.25);
  wins(w, tm(-3.8, 0, -0.2, -PI / 2), 4, 3, 1.2, 1.75, 0.78, 0.95, 1.25);
  return { top: 8.4, flag: [-3.3, 6.52, 2.2], stamp: [3.3, 6.52, 2.0] };
}
function workshop(c) {
  const { k, w, a, T } = c, Y = mix(a, "#ffcf4d", 0.55);
  k.box(7.4, 3.4, 5.4, T(0.16), 0, 0, 0);
  k.box(7.6, 0.2, 5.6, P_.trim, 0, 3.4, 0);
  for (const zc of [-1.8, 0, 1.8]) {
    k.ext([[-0.9, 0], [0.9, 0], [-0.9, 1.3]], 7.3, a, tm(0, 3.6, zc, PI / 2));
    w.win(new THREE.BoxGeometry(7.0, 0.95, 0.08), tm(0, 4.2, zc + 0.93), false);
  }
  k.box(2.9, 2.6, 0.12, "#8d949a", -1.5, 0, 2.72);
  for (let j = 0; j < 5; j++) k.box(2.9, 0.07, 0.14, "#6c737a", -1.5, 0.45 + j * 0.45, 2.73);
  k.box(3.2, 0.26, 0.16, a, -1.5, 2.6, 2.74);
  for (let j = 0; j < 6; j++) k.box(0.42, 0.26, 0.17, j % 2 ? P_.dark : Y, -3.05 + j * 0.55 + 0.27 * 0, 2.6, 2.75);
  k.box(1.1, 2.0, 0.12, P_.door, 1.9, 0, 2.72);
  wins(w, tm(1.9, 0, 2.7), 1, 1, 1, 1, 0.9, 0.5, 2.5);
  wins(w, tm(3.7, 0, 0, PI / 2), 4, 2, 1.2, 1.2, 0.7, 0.7, 1.1);
  wins(w, tm(-3.7, 0, 0, -PI / 2), 4, 2, 1.2, 1.2, 0.7, 0.7, 1.1);
  wins(w, tm(0, 0, -2.7, PI), 5, 2, 1.25, 1.2, 0.8, 0.7, 1.1);
  k.box(1.0, 1.0, 1.0, "#c99c66", 3.1, 0, 3.6, 0.3); k.box(0.75, 0.75, 0.75, "#b5874f", 3.2, 1.0, 3.55, 0.7); k.box(0.8, 0.8, 0.8, "#c99c66", 2.6, 0, 4.3, 0.1);
  for (let j = 0; j < 3; j++) k.box(2.4, 0.22, 0.3, a, -3.0 + (j % 2) * 0.15, j * 0.22, 3.6 + j * 0.02);
  const mx = 2.6, mz = -3.4; // the tower crane behind the hall
  k.box(1.6, 0.5, 1.6, P_.stone2, mx, 0, mz);
  k.box(0.7, 11.2, 0.7, Y, mx, 0.5, mz);
  for (let j = 0; j < 10; j++) k.box(0.76, 0.09, 0.76, P_.dark, mx, 1.1 + j * 1.05, mz);
  c.mover("crane", mx, 11.7, mz, m => {
    m.box(1.0, 0.9, 1.0, Y, 0, -0.9, 0);
    m.box(0.8, 0.6, 0.6, "#fffaf0", 0.75, -0.8, 0.0);
    m.box(8.6, 0.42, 0.42, Y, 1.8, 0, 0);
    m.box(1.2, 0.85, 0.9, P_.stone2, -2.05, -0.65, 0);
    m.add(new THREE.ConeGeometry(0.45, 1.7, 4), Y, tm(0, 1.27, 0, PI / 4));
    m.box(0.05, 3.3, 0.05, P_.dark, 5.2, -3.3, 0);
    m.box(1.7, 0.28, 0.34, a, 5.2, -3.62, 0);
  });
  return { top: 8.2, flag: [-3.2, 3.6, 2.4], stamp: [-2.6, 5.0, -2.5] };
}
function tower(c) {
  const { k, w, a, T } = c;
  k.box(7, 2.5, 5.4, T(0.08), 0, 0, 0);
  k.box(7.15, 0.22, 5.55, a, 0, 2.5, 0);
  const core = mix(a, "#1f2d44", 0.4), gl = mix("#cfe7f3", a, 0.28);
  k.box(4.2, 9.0, 4.0, core, 0, 2.7, -0.4);
  for (let j = 0; j < 8; j++) {
    const y = 3.35 + j * 1.05;
    for (const [fr, ww] of [[tm(0, 0, 1.6), 3.9], [tm(0, 0, -2.4, PI), 3.9], [tm(2.1, 0, -0.4, PI / 2), 3.7], [tm(-2.1, 0, -0.4, -PI / 2), 3.7]])
      w.win(new THREE.BoxGeometry(ww, 0.66, 0.1), fr.clone().multiply(tm(0, y, 0.03)), true, c.dark ? null : gl);
  }
  k.box(3.7, 0.7, 3.5, a, 0, 11.7, -0.4);
  k.box(2.4, 0.8, 2.2, T(0.1), 0, 12.4, -0.4);
  k.cyl(0.07, 0.1, 3.0, P_.metal, 0.35, 13.2, -0.4, 6);
  c.blink(0.35, 16.3, -0.4);
  k.cyl(0.1, 0.1, 0.5, P_.metal, -2.6, 2.72, 1.6, 6);
  k.add(new THREE.SphereGeometry(0.75, 12, 6, 0, TAU, 0, PI / 2), "#f4f4f2", tm(-2.6, 3.25, 1.6, 0.6, -0.7));
  k.box(1.7, 2.1, 0.12, P_.door, 0, 0, 2.72);
  k.box(2.4, 0.2, 1.0, a, 0, 2.25, 3.2);
  wins(w, tm(0, 0, 2.7), 6, 1, 1.1, 1, 0.75, 1.0, 1.2, cc => cc === 2 || cc === 3);
  wins(w, tm(3.5, 0, 0, PI / 2), 4, 1, 1.2, 1, 0.75, 1.0, 1.2);
  wins(w, tm(-3.5, 0, 0, -PI / 2), 4, 1, 1.2, 1, 0.75, 1.0, 1.2);
  return { top: 14.2, flag: [2.9, 2.72, 2.2], stamp: [2.9, 2.72, -1.8] };
}
function observatory(c) {
  const { k, w, a, T } = c, cx = 0.7, cz = -0.5;
  k.cyl(2.8, 2.8, 3.6, T(0.08), cx, 0, cz, 22);
  k.cyl(2.95, 2.95, 0.35, a, cx, 3.4, cz, 22);
  for (let j = 0; j < 8; j++) {
    const th = (j + 0.5) / 8 * TAU, r = 2.79;
    for (const y of [1.35, 2.75]) { if (y < 2 && Math.abs(Math.atan2(Math.sin(th), Math.cos(th))) < 0.5) continue; w.win(new THREE.BoxGeometry(0.55, 0.75, 0.14), tm(cx + Math.sin(th) * r, y, cz + Math.cos(th) * r, th)); }
  }
  k.box(1.2, 2.0, 0.3, P_.door, cx, 0, cz + 2.75);
  c.mover("dome", cx, 3.75, cz, m => {
    m.dome(2.78, "#e9eff1", 0, 0, 0, 22);
    m.add(new THREE.BoxGeometry(0.8, 3.1, 0.5), "#2c3440", tm(0, 1.95, 1.95, 0, -PI / 4));
    m.add(new THREE.CylinderGeometry(0.3, 0.38, 2.8, 12), a, tm(0, 1.75, 2.05, 0, 0.87));
    m.add(new THREE.TorusGeometry(2.8, 0.09, 4, 28), P_.metal, tm(0, 0.02, 0, 0, PI / 2));
  });
  k.box(3.2, 2.6, 3.0, T(0.05), -2.7, 0, 1.2);
  k.box(3.4, 0.2, 3.2, a, -2.7, 2.6, 1.2);
  wins(w, tm(-2.7, 0, 2.7), 2, 1, 1.2, 1, 0.75, 0.9, 1.4);
  wins(w, tm(-4.3, 0, 1.2, -PI / 2), 2, 1, 1.2, 1, 0.75, 0.9, 1.4);
  k.cyl(0.08, 0.08, 0.7, P_.metal, -3.3, 2.8, 0.6, 6);
  k.add(new THREE.SphereGeometry(0.7, 12, 6, 0, TAU, 0, PI / 2), "#f4f4f2", tm(-3.3, 3.55, 0.6, 0.5, -0.9));
  return { top: 7.4, flag: [-4.0, 2.8, 2.4], stamp: [-1.6, 2.8, 2.3] };
}
function stepped(c) {
  const { k, w, a, T } = c, z = -0.3;
  let y = 0;
  const tiers = [[6.6, 3.4, 5.0, 2], [5.0, 3.0, 4.0, 2], [3.6, 2.6, 3.0, 2]];
  for (const [W, H, D, rows] of tiers) {
    k.box(W, H, D, T(0.1), 0, y, z);
    k.box(W + 0.22, 0.3, D + 0.22, a, 0, y + H, z);
    ring4(w, 0, z, W, D, rows, 1.25, y + 0.95, { sx: 1.0, ww: 0.62, wh: 0.8, skip: y === 0 ? (cc, r) => r === 0 && (cc === 2 || cc === 3) : null });
    y += H + 0.3;
  }
  k.cyl(0.05, 0.3, 2.6, P_.metal, 0, y, z, 6);
  k.ball(0.22, LIME, 0, y + 2.65, z, 10, 8);
  k.box(1.6, 2.0, 0.12, P_.door, 0, 0, z + 2.52);
  k.box(2.8, 0.2, 1.3, a, 0, 2.2, z + 3.1);
  k.box(0.12, 2.2, 0.12, P_.metal, -1.25, 0, z + 3.65); k.box(0.12, 2.2, 0.12, P_.metal, 1.25, 0, z + 3.65);
  return { top: 12.6, flag: [2.9, 3.7, 1.9], stamp: [-2.9, 3.7, 1.9] };
}
function studio(c) {
  const { k, w, a, T } = c, z = -0.4;
  const roofY = x => 3 + (x + 3.6) / 7.2 * 3;
  k.ext([[-3.6, 0], [3.6, 0], [3.6, 6.0], [-3.6, 3.0]], 5, T(0.1), tm(0, 0, z));
  k.add(new THREE.BoxGeometry(8.3, 0.32, 5.5), a, tm(0, 4.5 + 0.12, z, 0, 0, Math.atan2(3, 7.2)));
  for (let x = -2.7; x <= 2.75; x += 0.9) {
    if (Math.abs(x + 0.9) < 0.1) continue;
    const h = roofY(x) - 1.1;
    w.win(new THREE.BoxGeometry(0.62, h, 0.1), tm(x, 0.45 + h / 2, z + 2.53));
  }
  k.box(1.3, 2.1, 0.14, P_.door, -0.9, 0, z + 2.53);
  k.box(2.6, 1.7, 2.8, a, 3.5, 3.9, z - 0.6);
  w.win(new THREE.BoxGeometry(2.3, 1.0, 0.1), tm(3.5, 4.75, z + 0.82));
  wins(w, tm(-3.6, 0, z, -PI / 2), 3, 1, 1.3, 1, 0.8, 1.2, 1.5);
  wins(w, tm(0, 0, z - 2.5, PI), 5, 1, 1.3, 1, 0.8, 1.2, 1.5);
  k.add(new THREE.BoxGeometry(1.25, 1.25, 1.25), a, tm(-3.0, 0.63, 3.4, 0.35));
  k.add(new THREE.BoxGeometry(0.95, 0.95, 0.95), LIME, tm(-2.85, 1.62, 3.3, 0.95, 0.25, 0.3));
  k.add(new THREE.BoxGeometry(0.62, 0.62, 0.62), "#ffffff", tm(-3.05, 2.4, 3.42, 0.4, 0.55, 0.2));
  return { top: 7.6, flag: [-3.1, roofY(-3.1) + 0.3, z + 1.8], stamp: [-1.6, roofY(-1.6) + 0.3, z + 1.6] };
}
function theatre(c) {
  const { k, w, a, T } = c;
  k.box(7.2, 3.8, 5.0, T(0.12), 0, 0, 0);
  k.add(new THREE.CylinderGeometry(2.6, 2.6, 7.4, 20, 1, false, 0, PI), a, tm(0, 3.8, 0, 0, 0, PI / 2, 0.62, 1, 1));
  k.box(4.2, 6.4, 2.4, T(0.2), 0, 0, -1.5);
  k.box(4.4, 0.25, 2.6, a, 0, 6.4, -1.5);
  k.box(5.6, 1.05, 1.55, a, 0, 2.5, 3.0);
  k.box(4.8, 0.62, 0.06, "#fffaf0", 0, 2.72, 3.78);
  for (let j = 0; j < 4; j++) k.box(0.8, 0.12, 0.07, mix(a, "#000", 0.35), -1.5 + j * 1.0, 2.97, 3.8);
  for (let j = 0; j < 13; j++) w.win(new THREE.SphereGeometry(0.1, 6, 4), tm(-2.7 + j * 0.45, 2.5, 3.8), false, c.dark ? "#ffd27a" : "#fff1c9");
  for (let j = 0; j < 13; j++) w.win(new THREE.SphereGeometry(0.1, 6, 4), tm(-2.7 + j * 0.45, 3.55, 3.8), false, c.dark ? "#ffd27a" : "#fff1c9");
  const star = [];
  for (let j = 0; j < 10; j++) { const r = j % 2 ? 0.26 : 0.62, th = j / 10 * TAU; star.push([Math.sin(th) * r, Math.cos(th) * r]); }
  k.ext(star, 0.22, LIME, tm(0, 4.25, 3.0));
  for (const x of [-1.2, 0, 1.2]) k.box(0.9, 1.95, 0.12, "#7a2430", x, 0, 2.52);
  for (const x of [-2.85, 2.85]) { k.box(0.95, 1.5, 0.08, a, x, 0.55, 2.52); k.box(0.72, 1.18, 0.09, "#fffaf0", x, 0.71, 2.53); }
  wins(w, tm(3.6, 0, 0, PI / 2), 3, 1, 1.3, 1, 0.6, 1.2, 2.0);
  wins(w, tm(-3.6, 0, 0, -PI / 2), 3, 1, 1.3, 1, 0.6, 1.2, 2.0);
  return { top: 7.7, flag: [1.6, 6.65, -1.5], stamp: [-1.6, 6.65, -1.5] };
}
function court(c) {
  const { k, w, a } = c;
  k.box(7.9, 0.3, 6.3, P_.stone2, 0, 0, 0.2); k.box(7.5, 0.3, 5.9, P_.stone, 0, 0.3, 0.1); k.box(7.1, 0.3, 5.5, P_.stone2, 0, 0.6, 0);
  k.box(6.0, 3.6, 3.4, P_.stone, 0, 0.9, -0.8);
  for (let j = 0; j < 6; j++) {
    const x = -2.75 + j * 1.1;
    k.box(0.62, 0.18, 0.62, P_.stone2, x, 0.9, 2.05);
    k.cyl(0.24, 0.29, 3.1, P_.white, x, 1.08, 2.05, 10);
    k.box(0.68, 0.22, 0.68, P_.stone2, x, 4.18, 2.05);
  }
  k.box(7.0, 0.55, 5.5, P_.stone, 0, 4.4, 0);
  k.box(7.06, 0.16, 5.56, a, 0, 4.62, 0);
  k.ext([[-3.65, 0], [3.65, 0], [0, 1.55]], 5.7, a, tm(0, 4.95, 0));
  k.ext([[-2.9, 0.16], [2.9, 0.16], [0, 1.2]], 0.06, P_.stone, tm(0, 4.95, 2.86));
  k.add(new THREE.CircleGeometry(0.34, 16), "#d8b45a", tm(0, 5.45, 2.9));
  k.box(1.4, 2.4, 0.12, P_.door, 0, 0.9, 0.92);
  wins(w, tm(3.0, 0, -0.8, PI / 2), 2, 1, 1.3, 1, 0.6, 1.5, 2.6);
  wins(w, tm(-3.0, 0, -0.8, -PI / 2), 2, 1, 1.3, 1, 0.6, 1.5, 2.6);
  wins(w, tm(0, 0, -2.5, PI), 4, 1, 1.3, 1, 0.6, 1.5, 2.6);
  wins(w, tm(0, 0, 0.9), 4, 1, 1.25, 1, 0.55, 1.3, 2.6, cc => cc === 1 || cc === 2);
  return { top: 7.6, flag: [3.2, 4.95, -2.2], stamp: [-3.2, 4.95, -2.2] };
}
function forum(c) {
  const { k, w, a, T } = c, z = -0.2;
  k.cyl(3.95, 4.15, 0.5, P_.stone2, 0, 0, z, 28);
  k.box(2.4, 0.25, 0.9, P_.stone2, 0, 0, z + 4.35);
  k.cyl(2.6, 2.6, 3.5, T(0.2), 0, 0.5, z, 22);
  for (let j = 0; j < 14; j++) { const th = (j + 0.5) / 14 * TAU; k.cyl(0.17, 0.21, 3.0, P_.white, Math.sin(th) * 3.4, 0.5, z + Math.cos(th) * 3.4, 8); }
  k.cyl(3.85, 3.85, 0.45, a, 0, 3.5, z, 30);
  k.cyl(3.0, 3.2, 0.6, T(0.08), 0, 3.95, z, 26);
  k.dome(2.95, P_.stone, 0, 4.55, z, 22, 0.55);
  k.cyl(0.5, 0.6, 0.5, a, 0, 6.05, z, 12);
  for (let j = 0; j < 10; j++) { const th = (j + 0.5) / 10 * TAU; if (Math.cos(th) > 0.9) continue; w.win(new THREE.BoxGeometry(0.5, 1.1, 0.14), tm(Math.sin(th) * 2.61, 2.3, z + Math.cos(th) * 2.61, th)); }
  k.box(1.2, 2.2, 0.3, P_.door, 0, 0.5, z + 2.55);
  return { top: 7.4, flag: [0, 6.55, z], stamp: [2.5, 3.95, z + 2.5] };
}
function school(c) {
  const { k, w, a, T } = c, z = -0.6;
  k.box(7.6, 3.2, 4.4, T(0.12), 0, 0, z);
  k.ext([[-2.55, 0], [2.55, 0], [0, 1.6]], 7.95, a, tm(0, 3.2, z, PI / 2));
  k.box(2.2, 6.6, 2.2, T(0.06), 0, 0, 1.2);
  k.box(2.4, 0.25, 2.4, a, 0, 6.6, 1.2);
  k.box(1.0, 0.9, 2.26, "#3a3f44", 0, 5.4, 1.2); k.box(2.26, 0.9, 1.0, "#3a3f44", 0, 5.4, 1.2);
  k.add(new THREE.ConeGeometry(1.75, 2.0, 4), a, tm(0, 7.85, 1.2, PI / 4));
  k.ball(0.16, LIME, 0, 8.95, 1.2, 8, 6);
  k.box(1.2, 2.0, 0.12, P_.door, 0, 0, 2.32);
  k.box(1.6, 0.18, 0.7, a, 0, 2.1, 2.6);
  wins(w, tm(0, 0, z + 2.2), 6, 2, 1.15, 1.25, 0.7, 0.85, 1.0, cc => cc === 2 || cc === 3);
  wins(w, tm(0, 0, z - 2.2, PI), 6, 2, 1.15, 1.25, 0.7, 0.85, 1.0);
  wins(w, tm(3.8, 0, z, PI / 2), 3, 2, 1.2, 1.25, 0.7, 0.85, 1.0);
  wins(w, tm(-3.8, 0, z, -PI / 2), 3, 2, 1.2, 1.25, 0.7, 0.85, 1.0);
  wins(w, tm(0, 0, 2.3), 1, 1, 1, 1, 0.55, 0.8, 2.7);
  const ct = c.tex("clock"), cg = new THREE.CircleGeometry(0.72, 28);
  for (const [zz, ry] of [[2.32, 0], [0.08, PI]]) { const m = new THREE.Mesh(cg, ct); m.position.set(0, 4.25, zz); m.rotation.y = ry; c.extras.push(m); }
  return { top: 9.6, flag: [-3.3, 3.2, 1.2], stamp: [3.3, 3.2, 1.2] };
}
function greenhouse(c) {
  const { k, w, a } = c, z = -0.2, x0 = 0.4;
  k.box(6.7, 0.6, 4.7, P_.stone2, x0, 0, z);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.25, 6.4, 20, 1, false, 0, PI), c.glassMat);
  glass.position.set(x0, 0.6, z); glass.rotation.z = PI / 2; c.extras.push(glass);
  for (let j = 0; j < 5; j++) k.add(new THREE.TorusGeometry(2.27, 0.06, 4, 18, PI), P_.white, tm(x0 - 3.2 + j * 1.6, 0.6, z, PI / 2));
  k.box(6.4, 0.1, 0.1, P_.white, x0, 2.82, z);
  for (let i = 0; i < 5; i++) for (const zz of [-0.9, 0.9]) { k.ball(0.42 + ((i * 7 + (zz > 0 ? 3 : 0)) % 3) * 0.06, i % 2 ? "#4f9a4a" : "#67ad4f", x0 - 2.4 + i * 1.2, 1.05, z + zz, 8, 6); if (i % 2 === 0) k.ball(0.12, "#e8574a", x0 - 2.3 + i * 1.2, 1.4, z + zz + 0.2, 6, 4); }
  k.box(1.1, 1.95, 0.1, P_.white, x0, 0.6, z + 2.33); k.box(0.9, 1.75, 0.12, "#9fd3b4", x0, 0.6, z + 2.33);
  for (const x of [-2.2, 0.4, 3.0]) { k.box(1.5, 0.35, 0.95, "#8a6242", x, 0, 3.3); k.box(1.38, 0.12, 0.84, "#6fae4a", x, 0.35, 3.3); for (let j = 0; j < 3; j++) k.ball(0.17, "#86c255", x - 0.45 + j * 0.45, 0.6, 3.3, 6, 4); }
  const tx = -3.1, tz = -3.0;
  k.cyl(0.12, 0.25, 10, "#f4f4f2", tx, 0, tz, 10);
  k.box(0.52, 0.52, 1.3, "#f4f4f2", tx, 9.9, tz + 0.15);
  k.box(0.54, 0.12, 0.6, a, tx, 10.42, tz + 0.1);
  c.mover("rotor", tx, 10.16, tz + 0.85, m => {
    m.ball(0.3, "#f4f4f2", 0, 0, 0, 10, 8);
    for (let j = 0; j < 3; j++) {
      const r = j / 3 * TAU, bl = new THREE.BoxGeometry(0.3, 3.5, 0.07); bl.translate(0, 1.9, 0);
      m.add(bl, "#f4f4f2", tm(0, 0, 0, 0, 0, r));
      const tip = new THREE.BoxGeometry(0.32, 0.5, 0.08); tip.translate(0, 3.4, 0);
      m.add(tip, a, tm(0, 0, 0.001, 0, 0, r));
    }
  });
  return { top: 7.0, flag: [3.6, 0.6, 2.0], stamp: [-2.6, 0.6, 1.9] };
}
function hotel(c) {
  const { k, w, a, T } = c, hx = -1.3, hz = -0.9;
  k.box(5.0, 7.4, 3.4, T(0.05), hx, 0, hz);
  k.box(5.25, 0.3, 3.65, a, hx, 7.4, hz);
  for (const y of [3.0, 4.4, 5.8]) { k.box(5.1, 0.12, 0.75, P_.white, hx, y - 0.12, hz + 2.05); k.box(5.1, 0.36, 0.06, a, hx, y, hz + 2.4); }
  wins(w, tm(hx, 0, hz + 1.7), 4, 5, 1.15, 1.4, 0.72, 0.9, 1.0, (cc, r) => r === 0 && (cc === 1 || cc === 2));
  wins(w, tm(hx, 0, hz - 1.7, PI), 4, 5, 1.15, 1.4, 0.72, 0.9, 1.0);
  wins(w, tm(hx - 2.5, 0, hz, -PI / 2), 2, 5, 1.15, 1.4, 0.72, 0.9, 1.0);
  wins(w, tm(hx + 2.5, 0, hz, PI / 2), 2, 5, 1.15, 1.4, 0.72, 0.9, 1.0);
  k.box(1.5, 2.0, 0.12, P_.door, hx, 0, hz + 1.72);
  k.box(2.7, 0.2, 1.4, a, hx, 2.2, hz + 2.4);
  k.box(0.1, 0.55, 0.1, P_.metal, hx - 1.3, 7.7, hz + 1.3); k.box(0.1, 0.55, 0.1, P_.metal, hx + 1.3, 7.7, hz + 1.3);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.82), c.tex("hotel")); sign.position.set(hx, 8.55, hz + 1.36); c.extras.push(sign);
  const tx = 2.65, tz = 0.5;
  k.box(1.9, 1.3, 1.9, T(0.08), tx, 0, tz);
  k.cyl(0.5, 0.62, 7.2, P_.white, tx, 1.3, tz, 12);
  for (const y of [3.4, 5.6]) k.cyl(0.6, 0.6, 0.32, a, tx, y, tz, 12);
  k.cyl(1.05, 0.62, 0.7, P_.white, tx, 8.4, tz, 12);
  w.win(new THREE.CylinderGeometry(1.28, 1.05, 1.0, 12), tm(tx, 9.6, tz), false);
  k.cyl(1.42, 1.42, 0.26, a, tx, 10.1, tz, 12);
  k.cyl(0.05, 0.07, 1.4, P_.metal, tx, 10.36, tz, 6);
  c.blink(tx, 11.85, tz);
  k.box(2.9, 0.16, 1.7, P_.white, -1.5, 0, 3.0); k.box(2.55, 0.17, 1.35, "#5cc6e8", -1.5, 0, 3.0);
  k.cyl(0.04, 0.04, 1.45, P_.metal, 0.3, 0, 3.4, 5); k.add(new THREE.ConeGeometry(0.85, 0.42, 8), a, tm(0.3, 1.62, 3.4));
  return { top: 12.4, flag: [hx - 2.1, 7.7, hz - 1.2], stamp: [hx + 1.9, 7.7, hz - 1.0] };
}
const BUILD = { health: hospital, engineering: workshop, computing: tower, sciences: observatory, business: stepped, design: studio, arts: theatre, law: court, social: forum, education: school, environment: greenhouse, services: hotel };
const BUILD_ORDER = [hospital, workshop, tower, observatory, stepped, studio, theatre, court, forum, school, greenhouse, hotel];

/* ===== Mount ===== */
function mount(el, o = {}) {
  dispose();
  if (!el || !supported()) return false;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "low-power" }); } catch (e) { return false; }
  injectStyle();
  const dark = !!o.dark, P = dark ? DARK : LIGHT, facs = (o.faculties || []).slice(0, 24), n = facs.length || 1, rnd = rand(11);
  let motion = normMotion(o.motion, !!o.reduced);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.className = "c3canvas c3-cv"; canvas.tabIndex = 0;
  canvas.setAttribute("role", "application"); canvas.setAttribute("aria-roledescription", "3D campus");
  canvas.setAttribute("aria-label", "3D campus with one building per faculty. Arrow keys move between faculties, Enter opens one.");
  const layer = document.createElement("div"); layer.className = "c3-layer" + (dark ? " c3-dark" : ""); layer.setAttribute("aria-hidden", "true");
  const bubble = document.createElement("div"); bubble.className = "c3-bubble"; layer.append(bubble);
  el.append(canvas, layer);

  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(P.fog, 120, 360);
  const camera = new THREE.PerspectiveCamera(31, 1, 0.5, 1400);
  scene.add(new THREE.HemisphereLight(P.hemiSky, P.hemiGround, P.hemi));
  const sun = new THREE.DirectionalLight(P.sun, P.sunI);
  sun.position.set(dark ? -30 : 34, 60, dark ? 22 : 26); sun.castShadow = true; sun.shadow.mapSize.set(LITE ? 1024 : 2048, LITE ? 1024 : 2048);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04; sun.shadow.radius = 2;
  Object.assign(sun.shadow.camera, { left: -52, right: 52, top: 52, bottom: -52, near: 1, far: 190 }); sun.shadow.camera.updateProjectionMatrix();
  const fill = new THREE.DirectionalLight(P.fill, P.fillI); fill.position.set(dark ? 40 : -40, 18, dark ? -30 : -20);
  scene.add(sun, fill);
  if (dark) { const warm = new THREE.PointLight("#ffae63", 90, 36, 1.3); warm.position.set(0, 5, 0); scene.add(warm); }

  const std = (x = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.9, metalness: 0, ...x });
  const glowTex = canvasTex(64, 64, (g, w) => { const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.35, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
  const blend = dark ? THREE.AdditiveBlending : THREE.NormalBlending;

  // Sky: a big gradient dome. Its horizon sits a little below the true one, so the dusk glow shows behind the island.
  {
    const R = 600, g = new THREE.SphereGeometry(R, 40, 28), pa = g.attributes.position, col = new Float32Array(pa.count * 3), st = P.sky.map(([h, c]) => [h, new THREE.Color(c)]);
    for (let i = 0; i < pa.count; i++) {
      const h = pa.getY(i) / R; let j = 0; while (j < st.length - 2 && h > st[j + 1][0]) j++;
      const [h0, c0] = st[j], [h1, c1] = st[j + 1]; _c.copy(c0).lerp(c1, clamp((h - h0) / (h1 - h0), 0, 1));
      col[i * 3] = _c.r; col[i * 3 + 1] = _c.g; col[i * 3 + 2] = _c.b;
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const sky = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
    sky.renderOrder = -2; scene.add(sky);
    if (dark) { // stars and a moon
      const sp = [], sc = [];
      for (let i = 0; i < 520; i++) {
        const y = -0.31 + rnd() * 1.25, th = rnd() * TAU, r = Math.sqrt(Math.max(0, 1 - y * y));
        sp.push(Math.cos(th) * r * 560, y * 560, Math.sin(th) * r * 560); const b = 0.45 + rnd() * 0.55; _c.setRGB(b, b, b * (0.9 + rnd() * 0.1)); sc.push(_c.r, _c.g, _c.b);
      }
      const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3)); sg.setAttribute("color", new THREE.Float32BufferAttribute(sc, 3));
      scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, map: glowTex, transparent: true, depthWrite: false, fog: false })));
      const md = new THREE.Vector3(-0.5, -0.27, -0.82).normalize().multiplyScalar(520);
      const moon = new THREE.Mesh(new THREE.SphereGeometry(11, 24, 16), new THREE.MeshBasicMaterial({ color: "#fff4d8", fog: false })); moon.position.copy(md); scene.add(moon);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: "#ffe2b8", transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      halo.position.copy(md); halo.scale.setScalar(95); scene.add(halo);
    }
  }

  // Ground: a floating island with grass on top, soil and rock below, the plaza, the ring road and the paths
  const gk = new Kit(), NS = 96, rim = [];
  for (let j = 0; j < NS; j++) { const th = j / NS * TAU; rim.push([Math.cos(th), Math.sin(th), ISLAND + Math.sin(th * 3 + 1) * 1.4 + Math.sin(th * 7 + 2) * 0.8 + Math.sin(th * 13) * 0.35]); }
  const LAY = [[0, 1, P.lip], [-0.8, 1.0, P.soil], [-2.6, 0.985, P.soil2], [-4.2, 0.95, P.rock], [-8, 0.78, P.rock2], [-13, 0.5, P.rock2], [-17.5, 0.24, P.rock2]];
  for (let j = 0; j < NS; j++) {
    const A = rim[j], B2 = rim[(j + 1) % NS];
    gk.tri([0, 0, 0], [B2[0] * B2[2], 0, B2[1] * B2[2]], [A[0] * A[2], 0, A[1] * A[2]], P.grass);
    for (let l = 0; l < LAY.length - 1; l++) {
      const [y0, s0, c0] = LAY[l], [y1, s1] = LAY[l + 1], jit = l > 2 ? (((j * 7 + l * 3) % 5) - 2) * 0.35 : 0;
      const U1 = [A[0] * A[2] * s0, y0, A[1] * A[2] * s0], U2 = [B2[0] * B2[2] * s0, y0, B2[1] * B2[2] * s0];
      const L1 = [A[0] * A[2] * s1, y1 + jit, A[1] * A[2] * s1], L2 = [B2[0] * B2[2] * s1, y1 + (l > 2 ? ((((j + 1) * 7 + l * 3) % 5) - 2) * 0.35 : 0), B2[1] * B2[2] * s1];
      gk.tri(U1, U2, L1, c0); gk.tri(U2, L2, L1, c0);
    }
    const [yl, sl, cl] = LAY[LAY.length - 1];
    gk.tri([A[0] * A[2] * sl, yl, A[1] * A[2] * sl], [B2[0] * B2[2] * sl, yl, B2[1] * B2[2] * sl], [0, -23, 0], cl);
  }
  const flat = (g, c, y) => gk.add(g, c, tm(0, y, 0, 0, -PI / 2));
  for (let j = 0; j < 9; j++) { const a = rnd() * TAU, r = 31 + rnd() * 9; gk.add(new THREE.CircleGeometry(2.5 + rnd() * 3, 9), P.grass2, tm(Math.cos(a) * r, 0.015, Math.sin(a) * r, rnd() * TAU, -PI / 2)); }
  gk.cyl(PLAZA + 0.25, PLAZA + 0.4, 0.25, P.curb, 0, 0, 0, 72);
  [[0, 3.2, P.plaza2], [3.2, 5.6, P.plaza], [5.6, 6.1, P.plaza2], [6.1, 9.2, P.plaza], [9.2, PLAZA + 0.25, P.plaza2]].forEach(([r0, r1, c]) => flat(new THREE.RingGeometry(r0 + 0.001, r1, 72, 1), c, 0.255));
  for (let j = 0; j < 16; j++) { const a = j / 16 * TAU; gk.add(new THREE.BoxGeometry(0.16, 0.02, 2.8), P.plaza2, tm(Math.cos(a) * 7.6, 0.262, Math.sin(a) * 7.6, -a + PI / 2)); }
  flat(new THREE.RingGeometry(ROAD - 1.45, ROAD + 1.45, 120, 1), P.road, 0.04);
  flat(new THREE.RingGeometry(ROAD + 1.45, ROAD + 1.75, 120, 1), P.curb, 0.05);
  flat(new THREE.RingGeometry(ROAD - 1.75, ROAD - 1.45, 120, 1), P.curb, 0.05);
  for (let j = 0; j < 60; j++) { const a = (j + 0.5) / 60 * TAU; gk.add(new THREE.BoxGeometry(0.16, 0.02, 0.9), P.dash, tm(Math.cos(a) * ROAD, 0.055, Math.sin(a) * ROAD, -a)); }

  // Props that cast shadows: fountain, benches, sign legs, rocks
  const pk = new Kit();
  pk.cyl(2.85, 3.0, 0.7, PAINT.stone2, 0, 0.25, 0, 30); pk.cyl(2.5, 2.5, 0.08, P.water, 0, 0.88, 0, 30);
  pk.cyl(0.45, 0.6, 1.6, PAINT.stone, 0, 0.9, 0, 14); pk.cyl(1.25, 0.55, 0.35, PAINT.stone, 0, 2.3, 0, 18); pk.cyl(1.08, 1.08, 0.06, P.water, 0, 2.6, 0, 18);
  pk.cyl(0.18, 0.24, 0.5, PAINT.stone, 0, 2.6, 0, 10); pk.ball(0.22, P.water, 0, 3.12, 0, 10, 8);
  for (let i = 0; i < n; i++) { // benches around the plaza, facing in
    const a = -PI / 2 + (i + 0.5) / n * TAU, x = Math.cos(a) * 9.7, z = Math.sin(a) * 9.7, fr = tm(x, 0.26, z, -a - PI / 2);
    pk.add(new THREE.BoxGeometry(1.7, 0.12, 0.5), "#b07d52", fr.clone().multiply(tm(0, 0.48, 0)));
    pk.add(new THREE.BoxGeometry(1.7, 0.42, 0.1), "#b07d52", fr.clone().multiply(tm(0, 0.8, -0.24)));
    for (const s of [-0.7, 0.7]) pk.add(new THREE.BoxGeometry(0.1, 0.48, 0.45), PAINT.dark, fr.clone().multiply(tm(s, 0.24, 0)));
  }
  for (let j = 0; j < 14; j++) { const a = rnd() * TAU, r = 33 + rnd() * 9; pk.add(new THREE.IcosahedronGeometry(0.5 + rnd() * 0.9, 0), rnd() < 0.5 ? P.rock : P.rock2, tm(Math.cos(a) * r, 0.2, Math.sin(a) * r, rnd() * 3, rnd(), 0, 1, 0.6, 1)); }
  const SZ = 8.4;
  for (const x of [-3.2, 3.2]) pk.box(0.34, 1.6, 0.34, TEAL, x, 0.26, SZ);
  const signTex = canvasTex(1024, 220, g => {
    g.fillStyle = TEAL; g.fillRect(0, 0, 1024, 220); g.fillStyle = LIME; g.fillRect(0, 196, 1024, 24);
    g.fillStyle = "#f7f2e7"; g.font = '800 140px Outfit, "Segoe UI", sans-serif'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("Tryversity", 512, 102);
  });
  if (document.fonts && document.fonts.load) document.fonts.load('800 140px Outfit').then(() => { if (C && C.scene === scene) { signTex.redraw(); invalidate(); } }).catch(() => {});
  const tealM = new THREE.MeshStandardMaterial({ color: TEAL, roughness: 0.7 }), signM = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.7, emissive: "#ffffff", emissiveMap: signTex, emissiveIntensity: dark ? 0.45 : 0.08 });
  const board = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.76, 0.36), [tealM, tealM, tealM, tealM, signM, signM]);
  board.position.set(0, 2.7, SZ); board.castShadow = true; scene.add(board);

  // Buildings
  const B = [], targets = [], twinkles = [], movers = [], blinks = [], labs = [];
  const glassMat = new THREE.MeshStandardMaterial({ color: "#d6f1e2", transparent: true, opacity: 0.42, roughness: 0.15, metalness: 0, depthWrite: false, side: THREE.DoubleSide, emissive: "#b6f0b0", emissiveIntensity: dark ? 0.35 : 0 });
  const texCache = {};
  const tex = (kind, f) => {
    const key = kind + (f ? f.id : "");
    if (texCache[key]) return texCache[key];
    let t;
    if (kind === "clock") t = canvasTex(128, 128, g => {
      g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(64, 64, 60, 0, TAU); g.fill(); g.lineWidth = 8; g.strokeStyle = f ? f.color : TEAL; g.stroke();
      g.strokeStyle = "#20302f"; g.lineCap = "round";
      for (let j = 0; j < 12; j++) { const a = j / 12 * TAU; g.lineWidth = j % 3 ? 3 : 6; g.beginPath(); g.moveTo(64 + Math.sin(a) * 44, 64 - Math.cos(a) * 44); g.lineTo(64 + Math.sin(a) * 52, 64 - Math.cos(a) * 52); g.stroke(); }
      g.lineWidth = 7; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.sin(-PI / 3) * 28, 64 - Math.cos(-PI / 3) * 28); g.stroke();
      g.lineWidth = 5; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.sin(PI / 3) * 40, 64 - Math.cos(PI / 3) * 40); g.stroke();
    });
    else t = canvasTex(256, 64, g => { g.fillStyle = f ? f.color : TEAL; g.fillRect(0, 0, 256, 64); g.fillStyle = "#ffffff"; g.font = '800 46px Outfit, "Segoe UI", sans-serif'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("HOTEL", 128, 35); });
    return (texCache[key] = new THREE.MeshBasicMaterial({ map: t, color: dark ? "#ffffff" : "#f2f2f2" }));
  };
  const flagG = new THREE.PlaneGeometry(1.3, 0.8, 6, 1); flagG.translate(0.65, 0, 0);
  const halos = [];
  facs.forEach((f, i) => {
    const a = -PI / 2 + i / n * TAU, g = new THREE.Group(), x = Math.cos(a) * RING, z = Math.sin(a) * RING;
    g.position.set(x, 0, z); g.lookAt(0, 0, 0);
    const k = new Kit(), w = new Kit({ dark, rnd }), extras = [], mv = [], bl = [];
    const ctx = {
      k, w, a: f.color, dark, extras, glassMat, T: t => mix(PAINT.wall, f.color, t), tex: kind => tex(kind, f),
      mover: (kind, mx, my, mz, build) => { const mk = new Kit(); build(mk); mv.push({ kind, mk, p: [mx, my, mz] }); },
      blink: (bx, by, bz) => bl.push([bx, by, bz]),
    };
    const fn = BUILD[f.id] || BUILD_ORDER[i % BUILD_ORDER.length], info = fn(ctx);
    k.cyl(0.05, 0.05, 2.5, PAINT.metal, info.flag[0], info.flag[1], info.flag[2], 6);
    const mat = std({ emissive: new THREE.Color(f.color), emissiveIntensity: 0 });
    const body = new THREE.Mesh(k.geo(), mat); body.castShadow = body.receiveShadow = true; body.userData.i = i; g.add(body); targets.push(body);
    const wmat = dark ? new THREE.MeshBasicMaterial({ vertexColors: true }) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.1, flatShading: true });
    const win = new THREE.Mesh(w.geo(), wmat); win.receiveShadow = !dark; g.add(win);
    for (const t of w.list) twinkles.push({ ...t, geo: win.geometry });
    for (const m of mv) { const me = new THREE.Mesh(m.mk.geo(), mat); me.position.set(...m.p); me.castShadow = me.receiveShadow = true; g.add(me); movers.push({ kind: m.kind, me, i }); }
    for (const p of bl) { const me = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), new THREE.MeshBasicMaterial({ color: "#ff5a4f" })); me.position.set(...p); g.add(me); blinks.push(me); }
    for (const e of extras) { e.castShadow = false; e.receiveShadow = e.material === glassMat ? false : true; g.add(e); }
    const flag = new THREE.Mesh(flagG.clone(), new THREE.MeshStandardMaterial({ color: f.color, side: THREE.DoubleSide, roughness: 0.8 }));
    flag.position.set(info.flag[0], info.flag[1] + 2.1, info.flag[2]); g.add(flag);
    let lab = null;
    if (f.lab) {
      lab = new THREE.Mesh(new THREE.SphereGeometry(1.35, 22, 10, 0, TAU, 0, PI / 2), new THREE.MeshStandardMaterial({ color: LIME, emissive: LIME, emissiveIntensity: 0.5, roughness: 0.4 }));
      lab.position.set(5.1, 0, 2.3); lab.castShadow = true; lab.userData.i = i; g.add(lab); targets.push(lab); labs.push(lab);
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.6, 0.18, 24), new THREE.MeshStandardMaterial({ color: PAINT.stone2, roughness: 0.9 })); ring.position.set(5.1, 0.09, 2.3); g.add(ring);
    }
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(15, 15), new THREE.MeshBasicMaterial({ map: glowTex, color: f.color, transparent: true, opacity: 0, depthWrite: false, blending: blend }));
    halo.rotation.x = -PI / 2; halo.position.set(x, 0.1, z); halo.visible = false; scene.add(halo); halos.push(halo);
    scene.add(g); g.updateMatrixWorld(true);
    const stampAt = g.localToWorld(new THREE.Vector3(...info.stamp)).sub(g.position);
    B.push({ f, i, a, g, x, z, pos: new THREE.Vector3(x, info.top * 0.5, z), body, mat, wmat, flag, flagPh: rnd() * TAU, lab, halo, top: info.top, stampLocal: info.stamp, stamp: null, on: 0, dim: 0, lon: null, lshow: null, lw: 0, lh: 0, el: null, haloC: "" });
  });

  // Paths from the plaza to each door, with zebra crossings over the ring road
  for (const b of B) {
    const ca = Math.cos(b.a), sa = Math.sin(b.a), seg = (r0, r1) => gk.add(new THREE.BoxGeometry(2.0, 0.04, r1 - r0), P.path, tm(ca * (r0 + r1) / 2, 0.07, sa * (r0 + r1) / 2, Math.atan2(ca, sa)));
    seg(PLAZA + 0.2, ROAD - 1.75); seg(ROAD + 1.75, RING - 2.2);
    for (let j = 0; j < 5; j++) { const r = ROAD - 1.2 + j * 0.6; gk.add(new THREE.BoxGeometry(2.0, 0.02, 0.32), P.dash, tm(ca * r, 0.06, sa * r, Math.atan2(ca, sa))); }
    gk.add(new THREE.CircleGeometry(1.5, 14), "#8a6a4c", tm(Math.cos(b.a + PI / n) * 13.1, 0.03, Math.sin(b.a + PI / n) * 13.1, 0, -PI / 2));
  }
  const ground = new THREE.Mesh(gk.geo(), std({ roughness: 1 })); ground.receiveShadow = true; scene.add(ground);
  const props = new THREE.Mesh(pk.geo(), std()); props.castShadow = props.receiveShadow = true; scene.add(props);

  // Trees, bushes, flowers and lamps (instanced: one draw call each)
  const trees = [], bushes = [], ang = (i, f) => -PI / 2 + (i + f) / n * TAU, at = (a, r) => [Math.cos(a) * r, Math.sin(a) * r];
  for (let i = 0; i < n; i++) {
    trees.push([...at(ang(i, 0.5), 30.5), 1.25, 0], [...at(ang(i, 0.42), 34.5), 1.0, 1], [...at(ang(i, 0.5), 13.1), 0.75, 0]);
    for (const [r, s] of [[12.4, 0.5], [20.3, 0.55]]) for (const side of [-1, 1]) { const a = ang(i, 0) + side * 1.7 / r; bushes.push([...at(a, r), s + rnd() * 0.15]); }
  }
  for (let j = 0; j < 46; j++) { const a = rnd() * TAU, r = 36 + rnd() * 7.5; trees.push([...at(a, r), 0.85 + rnd() * 0.7, rnd() < 0.45 ? 1 : 0]); }
  const round = trees.filter(t => !t[3]), pines = trees.filter(t => t[3]);
  const trunkM = new THREE.MeshStandardMaterial({ color: P.trunk, roughness: 1, flatShading: true }), leafM = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.95, flatShading: true });
  const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.25, 1.5, 6), trunkM, trees.length);
  const crowns = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.25, 1), leafM, round.length + bushes.length);
  const cones = new THREE.InstancedMesh(new THREE.ConeGeometry(1.2, 2.9, 7), leafM, pines.length * 2);
  trees.forEach(([x, z, s], j) => trunks.setMatrixAt(j, _m.compose(_v.set(x, 0.75 * s, z), _q.identity(), _s.set(s, s, s))));
  round.forEach(([x, z, s], j) => { crowns.setMatrixAt(j, _m.compose(_v.set(x, 2.25 * s, z), _q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, rnd() * TAU), _s.set(s, s * 1.08, s))); crowns.setColorAt(j, _c.set(P.crown[(rnd() * P.crown.length) | 0])); });
  bushes.forEach(([x, z, s], j) => { const q = round.length + j; crowns.setMatrixAt(q, _m.compose(_v.set(x, 0.55 * s, z), _q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, rnd() * TAU), _s.set(s * 1.1, s * 0.8, s * 1.1))); crowns.setColorAt(q, _c.set(P.crown[(rnd() * 2) | 0])); });
  pines.forEach(([x, z, s], j) => {
    for (let h = 0; h < 2; h++) { cones.setMatrixAt(j * 2 + h, _m.compose(_v.set(x, (2.2 + h * 1.25) * s, z), _q.identity(), _s.set(s * (1 - h * 0.28), s * (1 - h * 0.2), s * (1 - h * 0.28)))); cones.setColorAt(j * 2 + h, _c.set(P.pine[h])); }
  });
  for (const im of [trunks, crowns, cones]) { im.castShadow = true; im.receiveShadow = true; scene.add(im); }
  const flowerPts = [], FC = dark ? ["#f7a8c4", "#ffe08a", "#fff4e0", "#ffb08a", "#d9b8f2"] : ["#f28fb1", "#ffd166", "#fffaf0", "#ff8a6b", "#c9a7eb"];
  for (let i = 0; i < n; i++) { const a = ang(i, 0.5); for (let j = 0; j < 9; j++) { const t = j / 9 * TAU; flowerPts.push([Math.cos(a) * 13.1 + Math.cos(t) * 1.2, Math.sin(a) * 13.1 + Math.sin(t) * 1.2]); } }
  for (let j = 0; j < 160; j++) { const a = rnd() * TAU, r = 31 + rnd() * 12; flowerPts.push([Math.cos(a) * r, Math.sin(a) * r]); }
  const flowers = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.15, 0), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.8, flatShading: true, emissive: "#ffffff", emissiveIntensity: dark ? 0.12 : 0 }), flowerPts.length);
  flowerPts.forEach(([x, z], j) => { flowers.setMatrixAt(j, _m.compose(_v.set(x, 0.17, z), _q.identity(), _s.set(1, 1, 1))); flowers.setColorAt(j, _c.set(FC[j % FC.length])); });
  scene.add(flowers);
  const lampPts = [];
  for (let i = 0; i < n; i++) { lampPts.push(at(ang(i, 0.25), 13.6), at(ang(i, 0.75), 13.6), at(ang(i, 0.5), ROAD + 2.4)); }
  const posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.07, 0.1, 2.7, 6), new THREE.MeshStandardMaterial({ color: "#3a4246", roughness: 0.7 }), lampPts.length);
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.27, 10, 8), new THREE.MeshStandardMaterial({ color: "#fff3c4", emissive: "#ffd98a", emissiveIntensity: dark ? 2.4 : 0.35 }), lampPts.length);
  lampPts.forEach(([x, z], j) => { posts.setMatrixAt(j, _m.compose(_v.set(x, 1.35, z), _q.identity(), _s.set(1, 1, 1))); bulbs.setMatrixAt(j, _m.compose(_v.set(x, 2.85, z), _q.identity(), _s.set(1, 1, 1))); });
  posts.castShadow = true; scene.add(posts, bulbs);
  let fireflies = null;
  if (dark) { // pools of lamp light, glows and fireflies
    const pools = lampPts.map(([x, z]) => [x, z, 5]).concat(B.map(b => [Math.cos(b.a) * (RING - 4.3), Math.sin(b.a) * (RING - 4.3), 6]));
    const pool = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowTex, color: "#ff9d4a", transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }), pools.length);
    pools.forEach(([x, z, s], j) => pool.setMatrixAt(j, _m.compose(_v.set(x, 0.12, z), _q.setFromEuler(_e.set(-PI / 2, 0, 0)), _s.set(s, s, 1))));
    scene.add(pool);
    const gp = []; lampPts.forEach(([x, z]) => gp.push(x, 2.85, z));
    const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(gp, 3));
    scene.add(new THREE.Points(gg, new THREE.PointsMaterial({ size: 3.4, map: glowTex, color: "#ffc070", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
    const FN = 70, fp = new Float32Array(FN * 3), fc = new Float32Array(FN * 3), base = [];
    for (let j = 0; j < FN; j++) { const a = rnd() * TAU, r = 11 + rnd() * 32; base.push([Math.cos(a) * r, 0.7 + rnd() * 2.2, Math.sin(a) * r, rnd() * TAU, 0.5 + rnd()]); }
    const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.BufferAttribute(fp, 3)); fg.setAttribute("color", new THREE.BufferAttribute(fc, 3));
    fireflies = { pts: new THREE.Points(fg, new THREE.PointsMaterial({ size: 0.75, map: glowTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })), base };
    scene.add(fireflies.pts);
  }

  // People walking the paths and the plaza (instanced bodies and heads)
  const people = [], SHIRT = ["#f4a261", "#e76f51", "#2a9d8f", "#e9c46a", "#264653", "#8ab17d", "#b5838d", "#6d6875", "#457b9d", "#f28482"], SKIN = ["#f1c6a3", "#d9a47c", "#b07a52", "#8a5a3c", "#f6d5bd"];
  for (let k2 = 0; k2 < 46; k2++) {
    const kind = k2 < 26 ? "spoke" : k2 < 40 ? "plaza" : "stand";
    people.push({ kind, i: (rnd() * n) | 0, side: (rnd() < 0.5 ? -1 : 1) * (0.25 + rnd() * 0.45), sp: 0.035 + rnd() * 0.05, ph: rnd() * 8, r: 7.6 + rnd() * 2.0, dir: rnd() < 0.5 ? -1 : 1, a0: rnd() * TAU, s: 0.9 + rnd() * 0.2 });
  }
  const folkB = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.22, 0.42, 2, 7), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.8 }), people.length);
  const folkH = new THREE.InstancedMesh(new THREE.SphereGeometry(0.18, 8, 6), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.8 }), people.length);
  people.forEach((p, j) => { folkB.setColorAt(j, _c.set(SHIRT[j % SHIRT.length])); folkH.setColorAt(j, _c.set(SKIN[(j * 3) % SKIN.length])); });
  folkB.castShadow = folkH.castShadow = true; scene.add(folkB, folkH);

  // The shuttle on the ring road, in the brand colours
  const bk = new Kit();
  bk.box(1.25, 0.95, 2.8, TEAL, 0, 0.3, 0); bk.box(1.27, 0.14, 2.82, LIME, 0, 1.25, 0); bk.box(1.27, 0.12, 2.82, LIME, 0, 0.52, 0);
  bk.box(1.29, 0.4, 2.1, dark ? "#ffd98a" : "#cfe7f3", 0, 0.75, -0.15); bk.box(1.02, 0.45, 0.06, dark ? "#ffe8b0" : "#cfe7f3", 0, 0.72, 1.4);
  for (const sx of [-0.62, 0.62]) for (const sz of [-0.9, 0.9]) bk.add(new THREE.CylinderGeometry(0.23, 0.23, 0.16, 10), "#2b2f33", tm(sx, 0.23, sz, 0, 0, PI / 2));
  for (const sx of [-0.4, 0.4]) bk.box(0.22, 0.14, 0.05, "#fff6cf", sx, 0.4, 1.41);
  const shuttle = new THREE.Mesh(bk.geo(), std({ roughness: 0.6, emissive: "#fff2c0", emissiveIntensity: 0 })); shuttle.castShadow = true; scene.add(shuttle);

  // Clouds: a sea of them around and below the island, and a few high ones the intro flies through
  const clouds = [], puffs = [];
  for (let j = 0; j < 26; j++) {
    const high = j >= 20, r = high ? 18 + rnd() * 40 : 125 + rnd() * 120, y = high ? 52 + rnd() * 10 : -58 + rnd() * 30, s = high ? 3 + rnd() * 1.5 : 3 + rnd() * 2.8;
    clouds.push({ a0: rnd() * TAU, r, y, s, w: (high ? 0.012 : 0.0035 + rnd() * 0.004) * (rnd() < 0.3 ? -1 : 1), p0: puffs.length });
    const np = 4 + ((rnd() * 3) | 0);
    for (let q = 0; q < np; q++) puffs.push({ c: clouds.length - 1, x: (q - (np - 1) / 2) * 1.35 + rnd() * 0.4, y: rnd() * 0.5 - (Math.abs(q - (np - 1) / 2) * 0.25), z: (rnd() - 0.5) * 1.3, s: 1.05 + rnd() * 0.6 - Math.abs(q - (np - 1) / 2) * 0.15 });
  }
  const cloudIM = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: P.cloud, emissive: P.cloudE, emissiveIntensity: P.cloudEI, roughness: 1, flatShading: true }), puffs.length);
  scene.add(cloudIM);

  // Birds (day) circling over the campus
  const birds = [];
  if (!dark) for (let j = 0; j < 7; j++) birds.push({ r: 20 + rnd() * 18, y: 15 + rnd() * 6, a0: rnd() * TAU, w: 0.1 + rnd() * 0.06, ph: rnd() * TAU });
  const wingG = new THREE.BufferGeometry(); wingG.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0.25, 0.95, 0, -0.1, 0, 0, -0.3], 3)); wingG.computeVertexNormals();
  const wingM = new THREE.MeshBasicMaterial({ color: "#45505a", side: THREE.DoubleSide });
  const wingL = new THREE.InstancedMesh(wingG, wingM, Math.max(1, birds.length)), wingR = new THREE.InstancedMesh(wingG, wingM, Math.max(1, birds.length));
  wingL.visible = wingR.visible = birds.length > 0; scene.add(wingL, wingR);

  // Fountain spray
  const SN = 64, spray = new Float32Array(SN * 3), sdat = [];
  for (let j = 0; j < SN; j++) sdat.push([j / SN * TAU + rnd() * 0.2, rnd(), 0.8 + rnd() * 0.4]);
  const sprayG = new THREE.BufferGeometry(); sprayG.setAttribute("position", new THREE.BufferAttribute(spray, 3));
  const sprayP = new THREE.Points(sprayG, new THREE.PointsMaterial({ size: 0.32, map: glowTex, color: dark ? "#bfe6ff" : "#ffffff", transparent: true, opacity: 0.95, depthWrite: false }));
  sprayP.frustumCulled = false; scene.add(sprayP);

  // Dalil, the guide: a small lime friend with two eyes
  const dal = new THREE.Group();
  const dBody = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), new THREE.MeshStandardMaterial({ color: LIME, emissive: LIME, emissiveIntensity: dark ? 0.32 : 0.1, roughness: 0.45 }));
  dBody.scale.set(1, 0.94, 1); dBody.castShadow = true;
  const ak = new Kit(); ak.cyl(0.05, 0.07, 0.55, "#9dbb35", 0, 0.86, 0, 6); ak.ball(0.17, LIME, 0, 1.5, 0, 10, 8);
  ak.add(new THREE.SphereGeometry(0.2, 8, 6), "#8fb52c", tm(0.18, 1.28, 0, 0, 0, -0.9, 1, 0.45, 0.8));
  const dAnt = new THREE.Mesh(ak.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, emissive: LIME, emissiveIntensity: dark ? 0.25 : 0.05 }));
  const ek = new Kit();
  for (const sx of [-1, 1]) {
    ek.add(new THREE.SphereGeometry(0.25, 14, 10), "#ffffff", tm(sx * 0.35, 0.16, 0.84, 0, 0, 0, 1, 1.18, 0.6));
    ek.add(new THREE.SphereGeometry(0.135, 12, 8), "#13302e", tm(sx * 0.35, 0.13, 0.98, 0, 0, 0, 1, 1.12, 0.55));
    ek.add(new THREE.SphereGeometry(0.045, 6, 4), "#ffffff", tm(sx * 0.35 + 0.05, 0.21, 1.04));
    ek.add(new THREE.CircleGeometry(0.1, 12), "#ff9fb0", tm(sx * 0.56, -0.1, 0.8, sx * 0.6));
  }
  ek.add(new THREE.TorusGeometry(0.16, 0.035, 6, 12, PI), "#13302e", tm(0, -0.14, 0.95, 0, 0, PI));
  const dEyes = new THREE.Mesh(ek.geo(), new THREE.MeshBasicMaterial({ vertexColors: true }));
  dal.add(dBody, dAnt, dEyes); dal.scale.setScalar(1.3); scene.add(dal);
  const dShadow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), new THREE.MeshBasicMaterial({ map: glowTex, color: dark ? "#d4f25b" : "#20302f", transparent: true, opacity: dark ? 0.35 : 0.28, depthWrite: false, blending: blend }));
  dShadow.rotation.x = -PI / 2; scene.add(dShadow);
  const dHome = new THREE.Vector3(-6.6, 3.7, 2.4), dPos = dHome.clone();
  let dAnim = null;

  // Stamps (a lime banner with a tick) and the beacon (a soft beam and a slow pulse)
  const tickTex = canvasTex(128, 80, g => { g.fillStyle = LIME; g.fillRect(0, 0, 128, 80); g.strokeStyle = TEAL; g.lineWidth = 13; g.lineCap = g.lineJoin = "round"; g.beginPath(); g.moveTo(40, 42); g.lineTo(57, 58); g.lineTo(90, 22); g.stroke(); });
  const bannerG = new THREE.PlaneGeometry(1.5, 0.94); bannerG.translate(0.75, 0, 0);
  const bannerM = new THREE.MeshStandardMaterial({ map: tickTex, side: THREE.DoubleSide, roughness: 0.6, emissive: "#ffffff", emissiveMap: tickTex, emissiveIntensity: dark ? 0.5 : 0.12 });
  const sPoleG = new THREE.CylinderGeometry(0.06, 0.06, 2.8, 6), sPoleM = new THREE.MeshStandardMaterial({ color: "#f4f4f2", roughness: 0.6 });
  const beamTex = canvasTex(4, 128, g => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.55, "rgba(255,255,255,.08)"); gr.addColorStop(0.85, "rgba(255,255,255,.4)"); gr.addColorStop(1, "rgba(255,255,255,1)"); g.fillStyle = gr; g.fillRect(0, 0, 4, 128); });
  const beacon = new THREE.Group(); beacon.visible = false; scene.add(beacon);
  const beamG = new THREE.CylinderGeometry(4.4, 5.2, 24, 40, 1, true); beamG.translate(0, 12, 0);
  const beam = new THREE.Mesh(beamG, new THREE.MeshBasicMaterial({ map: beamTex, color: LIME, transparent: true, opacity: dark ? 0.5 : 0.34, depthWrite: false, side: THREE.DoubleSide, blending: blend, fog: false }));
  const pulseM = new THREE.MeshBasicMaterial({ color: LIME, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide });
  const pulse = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 64), pulseM); pulse.rotation.x = -PI / 2; pulse.position.y = 0.14;
  const pulse2 = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 64), pulseM); pulse2.rotation.x = -PI / 2; pulse2.position.y = 0.15; pulse2.scale.setScalar(6.2);
  beacon.add(beam, pulse, pulse2);
  let beaconI = -1, stamps = new Set();

  // Labels: one HTML pill per building, laid over the canvas
  for (const b of B) {
    const lab = document.createElement("div"); lab.className = "c3-lab"; lab.style.setProperty("--fc", b.f.color);
    const dot = document.createElement("span"); dot.className = "c3-dot";
    const txt = document.createElement("span"); txt.className = "c3-txt";
    const nm = document.createElement("b"), full = document.createElement("span"), sh = document.createElement("span");
    full.className = "c3-full"; full.textContent = b.f.name || b.f.id; sh.className = "c3-short"; sh.textContent = shortName(b.f.name || b.f.id); nm.append(full, sh);
    const sub = document.createElement("small"); sub.textContent = b.f.sub || "";
    txt.append(nm); if (b.f.sub) txt.append(sub);
    const tick = document.createElement("span"); tick.className = "c3-tick"; tick.textContent = "✓";
    const top = document.createElement("span"); top.className = "c3-topfit"; top.textContent = "Top fit";
    lab.append(dot, txt, top, tick);
    lab.addEventListener("click", () => pick(b.i));
    lab.addEventListener("pointerenter", () => { lHover = b.i; invalidate(); });
    lab.addEventListener("pointerleave", () => { if (lHover === b.i) lHover = -1; invalidate(); });
    layer.insertBefore(lab, bubble); b.el = lab;
  }

  /* ===== Camera: an orbit around a target, flown by tweens. z is the user's zoom, p the user's tilt. ===== */
  const view = { yaw: 0.3, dist: 70, h: 34, tx: 0, ty: 2.5, tz: 0, z: 1, p: 1 }, home = { ...view };
  let anim = null, arcNow = 0, focus = -1, hover = -1, rHover = -1, lHover = -1, kbd = -1, ptr = null, ptrDirty = false, dragging = null, pinch = null, hl = null;
  let compiling = false, lastR = 0, auto = motion === "full", lastTouch = 0, raf = 0, last = performance.now(), visible = !document.hidden, onscreen = true, hot = 3, W = 1, H = 1, clock = 8.4, twT = 0, guided = false, bubbleT = 0, welcomeT = 0, bubbleOn = false;
  const pointers = new Map();
  // The page may cover parts of the campus with its own words and panels. o.inset() says how much, in px ({ l, t, r, b });
  // the island is then fitted to, and centred in, the part that stays free. shift is the picture's offset, eased in update().
  const inset = { l: 0, t: 0, r: 0, b: 0 }, cover = { l: 0, t: 0, r: 0, b: 0 }, shift = { x: 0, y: 0, tx: 0, ty: 0 };
  const readInset = () => {
    let v = null; try { v = typeof o.inset === "function" ? o.inset() : o.inset; } catch (e) { v = null; }
    const n = k => Math.max(0, Number(v && v[k]) || 0);
    inset.l = n("l"); inset.t = n("t"); inset.r = n("r"); inset.b = n("b"); Object.assign(cover, inset); // cover keeps the true sizes for the labels
    const sw = inset.l + inset.r, sh = inset.t + inset.b; // never give away more than 62% of the width or half the height
    if (sw > W * 0.62) { const k = W * 0.62 / sw; inset.l *= k; inset.r *= k; }
    if (sh > H * 0.5) { const k = H * 0.5 / sh; inset.t *= k; inset.b *= k; }
    shift.tx = (inset.l - inset.r) / 2; shift.ty = (inset.t - inset.b) / 2;
  };
  const applyShift = () => {
    if (Math.abs(shift.x) < 0.5 && Math.abs(shift.y) < 0.5) { if (camera.view && camera.view.enabled) camera.clearViewOffset(); }
    else camera.setViewOffset(W, H, -shift.x, -shift.y, W, H);
  };
  const freeK = () => [W / Math.max(1, W - inset.l - inset.r), H / Math.max(1, H - inset.t - inset.b)];
  const fit = () => {
    const asp = Math.max(0.4, camera.aspect), tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), R = asp < 1 ? 22.5 : 33, [kx, ky] = freeK();
    const d = Math.max(80, R / (tanH * asp) * kx) * (1 + 0.5 * (ky - 1));
    home.dist = d; home.h = d * (asp < 1 ? 0.74 : 0.56) + 2.5; home.ty = asp < 1 ? 3.5 : 2.5;
  };
  const place = () => {
    const d = view.dist * view.z, hh = Math.max(2.2, (view.h - view.ty) * view.z * view.p + view.ty + arcNow);
    camera.position.set(view.tx + Math.sin(view.yaw) * d, hh, view.tz + Math.cos(view.yaw) * d); camera.lookAt(view.tx, view.ty, view.tz);
  };
  const fly = (to, ms, arc = 0, fn = ease) => new Promise(done => {
    if (anim) { const d = anim.done; anim = null; d(); }
    if (motion === "off" || ms <= 0) { Object.assign(view, to); arcNow = 0; invalidate(); done(); return; }
    if (motion === "calm") { ms = Math.min(ms, 900); arc = 0; fn = ease; }
    const from = { ...view }, dy = Math.atan2(Math.sin(to.yaw - from.yaw), Math.cos(to.yaw - from.yaw));
    anim = { from, to: { ...from, ...to, yaw: from.yaw + dy }, t0: performance.now(), ms, done, arc, fn };
    go();
  });
  const front = b => [-Math.cos(b.a), -Math.sin(b.a)];
  const near = i => {
    const b = B[i], [fx, fz] = front(b), yaw = Math.atan2(fx, fz) + 0.62, tall = Math.min(b.top, 13), asp = (camera.aspect < 1 ? 1.35 : 1) * Math.min(1.4, 1 + 0.4 * (freeK()[0] - 1));
    return { yaw, dist: (25 + tall * 1.0) * asp, h: (8 + tall * 0.75) * (1 + 0.5 * (asp / (camera.aspect < 1 ? 1.35 : 1) - 1)), tx: b.x + fx * 1.4, ty: 1.5 + tall * 0.3, tz: b.z + fz * 1.4, z: 1, p: 1 };
  };
  const backYaw = i => { const [fx, fz] = front(B[i]); return Math.atan2(fx, fz); };
  const interact = () => { auto = false; lastTouch = performance.now(); invalidate(); };

  /* ===== Dalil and the speech bubble ===== */
  const spotFor = i => { const b = B[i], [fx, fz] = front(b); return new THREE.Vector3(b.x + fx * 7.2 - fz * 3.6, 4.6, b.z + fz * 7.2 + fx * 3.6); };
  function say(text) {
    clearTimeout(bubbleT);
    bubble.textContent = text; bubble.classList.add("c3-show"); bubbleOn = true;
    bubbleT = setTimeout(() => { bubble.classList.remove("c3-show"); bubbleOn = false; invalidate(); }, Math.max(4200, text.length * 62));
    invalidate();
  }
  function guide(id, text) {
    guided = true; clearTimeout(welcomeT);
    const i = id == null ? -1 : B.findIndex(b => b.f.id === id), to = i < 0 ? dHome.clone() : spotFor(i);
    if (motion === "off") { dPos.copy(to); dAnim = null; } else dAnim = { from: dPos.clone(), to, t0: performance.now(), ms: motion === "full" ? 1500 : 800 };
    if (text) say(String(text).slice(0, 220));
    invalidate();
  }

  /* ===== Per-frame update ===== */
  function ambient(t, dts) {
    for (const cl of clouds) { cl.ang = cl.a0 + t * cl.w; }
    puffs.forEach((p, j) => {
      const cl = clouds[p.c], ca = Math.cos(cl.ang), sa = Math.sin(cl.ang);
      const lx = p.x * cl.s, lz = p.z * cl.s; // the cloud's long side follows its orbit
      _v.set(ca * cl.r - sa * lx + ca * lz, cl.y + p.y * cl.s, sa * cl.r + ca * lx + sa * lz);
      cloudIM.setMatrixAt(j, _m.compose(_v, _q.identity(), _s.set(p.s * cl.s, p.s * cl.s * 0.66, p.s * cl.s)));
    });
    cloudIM.instanceMatrix.needsUpdate = true;
    birds.forEach((bd, j) => {
      const a = bd.a0 + t * bd.w, x = Math.cos(a) * bd.r, z = Math.sin(a) * bd.r, y = bd.y + Math.sin(t * 0.7 + bd.ph) * 0.8, hd = Math.atan2(-Math.sin(a), Math.cos(a)), fl = Math.sin(t * 9 + bd.ph) * 0.65;
      _e.set(0, hd, fl, "YXZ"); wingR.setMatrixAt(j, _m.compose(_v.set(x, y, z), _q.setFromEuler(_e), _s.set(1, 1, 1)));
      _e.set(0, hd, -fl, "YXZ"); wingL.setMatrixAt(j, _m.compose(_v.set(x, y, z), _q.setFromEuler(_e), _s.set(-1, 1, 1)));
    });
    if (birds.length) { wingL.instanceMatrix.needsUpdate = wingR.instanceMatrix.needsUpdate = true; }
    for (const b of B) {
      const pa = b.flag.geometry.attributes.position;
      for (let j = 0; j < pa.count; j++) { const x = pa.getX(j); pa.setZ(j, Math.sin(x * 3.2 - t * 5 + b.flagPh) * 0.13 * (x / 1.3)); }
      pa.needsUpdate = true; b.flag.rotation.y = Math.sin(t * 0.4 + b.flagPh) * 0.4;
      if (b.stamp) b.stamp.children[1].rotation.y = Math.sin(t * 2.2 + b.i) * 0.18;
    }
    people.forEach((p, j) => {
      let x, z, hd, bob = Math.abs(Math.sin(t * 7 + p.ph)) * 0.08;
      if (p.kind === "spoke") {
        const a = ang(p.i, 0), u = (t * p.sp + p.ph) % 2, back = u > 1, s = back ? 2 - u : u, r = 11.2 + s * 9.6;
        x = Math.cos(a) * r - Math.sin(a) * p.side; z = Math.sin(a) * r + Math.cos(a) * p.side; hd = Math.atan2(Math.cos(a), Math.sin(a)) + (back ? PI : 0);
      } else if (p.kind === "plaza") {
        const a = p.a0 + p.dir * t * p.sp * 4 / p.r; x = Math.cos(a) * p.r; z = Math.sin(a) * p.r; hd = Math.atan2(-Math.sin(a), Math.cos(a)) + (p.dir < 0 ? PI : 0);
      } else { const a = p.a0; x = Math.cos(a) * 4.4 + Math.cos(a * 3) * 0.4; z = Math.sin(a) * 4.4 + Math.sin(a * 3) * 0.4; hd = a + PI / 2; bob = Math.abs(Math.sin(t * 2 + p.ph)) * 0.03; }
      const y0 = p.kind === "spoke" ? 0.07 : 0.26;
      _q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, hd); _s.setScalar(p.s);
      folkB.setMatrixAt(j, _m.compose(_v.set(x, y0 + 0.43 * p.s + bob, z), _q, _s));
      folkH.setMatrixAt(j, _m.compose(_v.set(x, y0 + 1.05 * p.s + bob, z), _q, _s));
    });
    folkB.instanceMatrix.needsUpdate = folkH.instanceMatrix.needsUpdate = true;
    const sa = t * 0.075, sr = ROAD + 0.72;
    shuttle.position.set(Math.cos(sa) * sr, 0.06, Math.sin(sa) * sr); shuttle.rotation.y = -sa;
    for (const m of movers) {
      if (m.kind === "crane") m.me.rotation.y = Math.sin(t * 0.22 + m.i) * 1.1 + 0.4;
      else if (m.kind === "rotor") m.me.rotation.z = -t * 1.5;
      else if (m.kind === "dome") m.me.rotation.y = Math.sin(t * 0.12) * 0.9;
    }
    const blinkOn = dts === 0 || (t % 1.6) < 0.8;
    for (const bl of blinks) bl.visible = blinkOn;
    for (const lb of labs) lb.material.emissiveIntensity = (dark ? 0.7 : 0.45) + 0.25 * Math.sin(t * 2 + lb.userData.i);
    for (let j = 0; j < SN; j++) {
      const [a, ph, v] = sdat[j], tau = ((t * 0.85 + ph) % 1);
      spray[j * 3] = Math.cos(a) * (0.15 + 1.75 * tau * v); spray[j * 3 + 1] = 3.15 + 3.0 * tau * v - 4.9 * tau * tau; spray[j * 3 + 2] = Math.sin(a) * (0.15 + 1.75 * tau * v);
    }
    sprayG.attributes.position.needsUpdate = true;
    if (fireflies) {
      const pa = fireflies.pts.geometry.attributes.position, ca = fireflies.pts.geometry.attributes.color;
      fireflies.base.forEach(([x, y, z, ph, sp], j) => {
        pa.setXYZ(j, x + Math.sin(t * 0.5 * sp + ph) * 1.2, y + Math.sin(t * 0.9 * sp + ph * 2) * 0.4, z + Math.cos(t * 0.4 * sp + ph) * 1.2);
        const b = 0.35 + 0.65 * Math.max(0, Math.sin(t * 2.2 * sp + ph * 3)); ca.setXYZ(j, 0.85 * b, 1.0 * b, 0.45 * b);
      });
      pa.needsUpdate = ca.needsUpdate = true;
    }
    if (dark && dts > 0 && twinkles.length && (twT -= dts) < 0) {
      twT = 0.25 + rnd() * 0.45;
      const tw = twinkles[(rnd() * twinkles.length) | 0], ca = tw.geo.attributes.color; tw.lit = !tw.lit; _c.set(tw.lit ? WLIT[(rnd() * 3) | 0] : WOFF);
      for (let j = tw.s; j < tw.s + tw.n; j++) ca.setXYZ(j, _c.r, _c.g, _c.b);
      ca.needsUpdate = true;
    }
    // Dalil idles: a soft bob, a sway and a blink now and then
    const bob = Math.sin(t * 1.8) * 0.22;
    dal.position.set(dPos.x, dPos.y + bob, dPos.z); dal.rotation.z = Math.sin(t * 1.1) * 0.06;
    dal.rotation.y = Math.atan2(camera.position.x - dPos.x, camera.position.z - dPos.z);
    dEyes.scale.y = dts > 0 && (t % 4.3) < 0.13 ? 0.15 : 1;
    dShadow.position.set(dPos.x, 0.3, dPos.z); dShadow.scale.setScalar(1 - bob * 0.25);
    if (beacon.visible) {
      const k = dts === 0 && motion === "off" ? 0.5 : (t * 0.35) % 1;
      pulse.scale.setScalar(4.5 + k * 6); pulseM.opacity = 0.7 * (1 - k);
      beam.material.opacity = (dark ? 0.5 : 0.34) * (motion === "off" ? 1 : 0.8 + 0.2 * Math.sin(t * 1.3));
    }
  }
  function update(dt, now) {
    const speed = motion === "full" ? 1 : motion === "calm" ? 0.6 : 0, dts = dt * speed;
    if (shift.x !== shift.tx || shift.y !== shift.ty) { // the picture slides over when the page covers more or less of it
      const k = motion === "off" ? 1 : Math.min(1, dt * 6);
      shift.x += (shift.tx - shift.x) * k; shift.y += (shift.ty - shift.y) * k;
      if (Math.abs(shift.tx - shift.x) < 0.4 && Math.abs(shift.ty - shift.y) < 0.4) { shift.x = shift.tx; shift.y = shift.ty; }
      applyShift(); hot = 3;
    }
    clock += dts;
    if (anim) {
      const k = Math.min(1, (now - anim.t0) / anim.ms), e = anim.fn(k);
      for (const key in anim.to) view[key] = anim.from[key] + (anim.to[key] - anim.from[key]) * e;
      arcNow = anim.arc * Math.sin(PI * k);
      if (k >= 1) { const d = anim.done; anim = null; arcNow = 0; d(); }
    } else {
      if (motion === "full" && !auto && focus < 0 && !dragging && !pinch && now - lastTouch > 9000) auto = true;
      if (auto && motion === "full" && focus < 0 && !dragging) view.yaw += dt * 0.03;
    }
    if (dAnim) {
      const k = Math.min(1, (now - dAnim.t0) / dAnim.ms), e = ease(k);
      dPos.lerpVectors(dAnim.from, dAnim.to, e); dPos.y += Math.sin(PI * k) * 3;
      if (k >= 1) dAnim = null;
    }
    place();
    if (ptrDirty && !dragging) { ptrDirty = false; rHover = ptr ? hit(ptr[0], ptr[1]) : -1; }
    const h2 = lHover >= 0 ? lHover : rHover;
    if (h2 !== hover) { hover = h2; canvas.style.cursor = hover >= 0 ? "pointer" : "grab"; }
    ambient(clock, dts);
    const snap = motion === "off" ? 1 : Math.min(1, dt * 9), pul = motion === "full" ? 0.8 + 0.2 * Math.sin(clock * 3) : 1;
    for (const b of B) {
      const on = b.i === hover || b.i === kbd || b.i === focus ? 1 : 0, hv = hl ? hl[b.f.id] || 0 : 0, dimT = hl && !hv ? 1 : 0;
      b.on += (on - b.on) * snap; b.dim += (dimT - b.dim) * snap;
      if (Math.abs(b.on - on) < 0.002) b.on = on;
      if (Math.abs(b.dim - dimT) < 0.002) b.dim = dimT;
      b.g.position.y = b.on * 0.6;
      b.mat.emissiveIntensity = b.on * 0.42 + (hv ? (0.12 + 0.26 * hv) * pul : 0);
      const d = 1 - 0.5 * b.dim; b.mat.color.setRGB(d, d, d); b.wmat.color.setRGB(d, d, d);
      const ho = Math.max(b.on * 0.85, hv ? (0.4 + 0.35 * hv) * pul : 0), hc = b.on > 0.5 || !hv ? b.f.color : LIME;
      b.halo.visible = ho > 0.01; b.halo.material.opacity = ho * (dark ? 0.9 : 0.75);
      if (b.haloC !== hc) { b.haloC = hc; b.halo.material.color.set(hc); }
      b.el.classList.toggle("c3-dim", b.dim > 0.5);
    }
    placeBubble();
    placeLabels();
  }
  function placeLabels() {
    const items = [];
    for (const b of B) {
      _v.set(b.x, b.top + b.g.position.y + 0.3, b.z).project(camera);
      const on = b.on > 0.5, sx = (_v.x * 0.5 + 0.5) * W, sy = (-_v.y * 0.5 + 0.5) * H;
      const covered = !on && (sx < cover.l * 0.98 || sx > W - cover.r * 0.98 || sy < cover.t * 0.92 || sy > H - cover.b * 0.92); // under the page's own words
      const vis = !covered && _v.z < 1 && _v.x > -1.1 && _v.x < 1.1 && _v.y > -1.05 && _v.y < 1.25;
      if (b.lon !== on) { b.lon = on; b.el.classList.toggle("c3-on", on); b.lw = 0; }
      if (!b.lw) { b.lw = b.el.offsetWidth; b.lh = b.el.offsetHeight; }
      items.push({ b, x: clamp(sx, Math.min(W / 2, (on ? 0 : cover.l) + b.lw * 0.55 + 4), Math.max(W / 2, W - (on ? 0 : cover.r) - b.lw * 0.55 - 4)), y: (-_v.y * 0.5 + 0.5) * H - 8, s: on ? 1.1 : 1, vis, d: camera.position.distanceToSquared(b.pos), pri: on ? 0 : b.i === beaconI ? 1 : 2 });
    }
    items.sort((p, q) => p.pri - q.pri || p.d - q.d);
    const placed = bubbleOn && bRect ? [bRect] : [];
    for (const it of items) {
      const w = it.b.lw * it.s, h = it.b.lh * it.s, L = it.x - w / 2, T = it.y - h;
      const clash = (t0) => placed.find(r => L < r[2] + 4 && L + w > r[0] - 4 && t0 < r[3] + 3 && t0 + h > r[1] - 3);
      let ok = it.vis && it.b.lw > 0, T2 = T;
      if (ok) { const r = clash(T); if (r) { T2 = r[1] - 4 - h; ok = T - T2 < h + 14 && T2 > 2 && !clash(T2); } }
      if (ok) { placed.push([L, T2, L + w, T2 + h]); it.y -= T - T2; }
      if (it.b.lshow !== ok) { it.b.lshow = ok; it.b.el.classList.toggle("c3-off", !ok); }
      if (ok) it.b.el.style.transform = `translate(${it.x.toFixed(1)}px,${it.y.toFixed(1)}px) translate(-50%,-100%) scale(${it.s})`;
    }
  }
  let bRect = null;
  function placeBubble() {
    if (!bubbleOn) { bRect = null; return; }
    _v.set(dPos.x, dPos.y + 2.6, dPos.z).project(camera);
    const bw = bubble.offsetWidth, bh = bubble.offsetHeight, x = (_v.x * 0.5 + 0.5) * W, y = (-_v.y * 0.5 + 0.5) * H;
    const cx = clamp(x, bw / 2 + 8, W - bw / 2 - 8), cy = clamp(y - 10, bh + 8, H - 8);
    bubble.style.setProperty("--tx", `${clamp(x - cx + bw / 2, 16, bw - 16).toFixed(0)}px`);
    bubble.style.transform = `translate(${(cx - bw / 2).toFixed(1)}px,${(cy - bh).toFixed(1)}px)`;
    bRect = [cx - bw / 2, cy - bh, cx + bw / 2, cy + 8];
  }

  /* ===== Input ===== */
  function pick(i) {
    if (i < 0 || !B[i]) return;
    focus = i; kbd = -1; auto = false; fly(near(i), 1600, 7);
    if (o.onPick) o.onPick(B[i].f.id);
  }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hit(x, y) {
    const r = canvas.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(targets, false)[0];
    return h ? h.object.userData.i : -1;
  }
  const onDown = e => {
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
    if (pointers.size === 2) { const [p1, p2] = [...pointers.values()]; pinch = { d: Math.hypot(p1[0] - p2[0], p1[1] - p2[1]) || 1, z: view.z }; dragging = null; }
    else if (pointers.size === 1) dragging = { x: e.clientX, y: e.clientY, yaw: view.yaw, p: view.p, moved: false, mouse: e.pointerType === "mouse" };
    interact();
  };
  const onMove = e => {
    if (pointers.has(e.pointerId)) pointers.set(e.pointerId, [e.clientX, e.clientY]);
    if (pinch && pointers.size >= 2) {
      const [p1, p2] = [...pointers.values()]; view.z = clamp(pinch.z * pinch.d / (Math.hypot(p1[0] - p2[0], p1[1] - p2[1]) || 1), 0.45, 1.35); interact();
    } else if (dragging) {
      const dx = e.clientX - dragging.x, dy = e.clientY - dragging.y;
      if (Math.abs(dx) > 6 || (dragging.mouse && Math.abs(dy) > 6)) dragging.moved = true;
      if (dragging.moved) {
        if (anim) { const d = anim.done; anim = null; arcNow = 0; d(); }
        view.yaw = dragging.yaw - dx * 0.006; if (dragging.mouse) view.p = clamp(dragging.p + dy * 0.004, 0.55, 1.6);
        interact();
      }
    }
    if (e.target === canvas) { ptr = [e.clientX, e.clientY]; ptrDirty = true; invalidate(); }
  };
  const onUp = e => {
    const had = pointers.delete(e.pointerId), d = dragging;
    if (pointers.size < 2) pinch = null;
    if (pointers.size === 0) dragging = null;
    if (had && d && !d.moved && e.target === canvas && e.type === "pointerup") pick(hit(e.clientX, e.clientY));
  };
  const onLeave = () => { ptr = null; rHover = -1; ptrDirty = false; invalidate(); };
  const onWheel = e => {
    if (!(e.ctrlKey || document.activeElement === canvas)) return; // the page keeps scrolling until the campus is clicked or focused
    const nz = clamp(view.z * Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0012)), 0.45, 1.35);
    if (nz === view.z) return;
    e.preventDefault(); view.z = nz; interact();
  };
  const onKey = e => {
    const k = e.key;
    if (k === "+" || k === "=" || k === "-" || k === "_") { e.preventDefault(); view.z = clamp(view.z * (k === "-" || k === "_" ? 1.12 : 0.89), 0.45, 1.35); interact(); return; }
    if (!B.length) return;
    if (k === "ArrowRight" || k === "ArrowDown") kbd = (Math.max(kbd, focus, -1) + 1) % B.length;
    else if (k === "ArrowLeft" || k === "ArrowUp") kbd = (Math.max(kbd, focus, 0) - 1 + B.length) % B.length;
    else if (k === "Home") kbd = 0; else if (k === "End") kbd = B.length - 1;
    else if ((k === "Enter" || k === " ") && kbd >= 0) { e.preventDefault(); pick(kbd); return; }
    else if (k === "Escape") { reset(); return; }
    else return;
    e.preventDefault(); interact(); focus = -1;
    fly({ ...home, yaw: backYaw(kbd) }, 800); // the focused building turns to face the camera across the plaza
    if (o.onFocus) o.onFocus(B[kbd].f.id);
  };
  const onBlur = () => { kbd = -1; invalidate(); };
  const onFocusIn = () => { if (kbd < 0 && focus < 0 && B.length && o.onFocus) o.onFocus(null); };
  canvas.addEventListener("pointerdown", onDown); canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("pointermove", onMove); window.addEventListener("pointerup", onUp); window.addEventListener("pointercancel", onUp);
  canvas.addEventListener("keydown", onKey); canvas.addEventListener("blur", onBlur); canvas.addEventListener("focus", onFocusIn);

  const resize = smooth => {
    W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); readInset();
    if (smooth !== true || motion === "off") { shift.x = shift.tx; shift.y = shift.ty; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, WEAK ? 1.25 : W < 700 ? 1.5 : 2));
    renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); applyShift(); fit();
    if (focus < 0 && !anim) { view.dist = home.dist; view.h = home.h; view.ty = home.ty; }
    { const fw = W - inset.l - inset.r; layer.classList.toggle("c3-narrow", fw < 560); layer.classList.toggle("c3-mid", fw >= 560 && fw < 980); } // label size follows the free width
    for (const b of B) b.lw = 0;
    invalidate();
  };
  const ro = new ResizeObserver(resize); ro.observe(el);
  const io = new IntersectionObserver(es => { onscreen = es[es.length - 1].isIntersecting; go(); }); io.observe(el);
  const onVis = () => { visible = !document.hidden; go(); };
  document.addEventListener("visibilitychange", onVis);
  function frame(now) {
    raf = 0; if (!C || C.scene !== scene || compiling) return;
    if (LITE && !anim && !dAnim && !dragging && !pinch && now - lastR < 30) { raf = requestAnimationFrame(frame); return; } // phone: ambient motion at 30 frames a second
    const dt = Math.min(0.05, (now - last) / 1000); last = now; lastR = now;
    update(dt, now); renderer.render(scene, camera);
    if (motion !== "off" || anim || dAnim) hot = 3; else hot--;
    if (hot > 0) go();
  }
  function go() { if (!raf && visible && onscreen && C && C.scene === scene) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function invalidate() { hot = Math.max(hot, 3); go(); }
  function reset(ms = 1100) { focus = -1; kbd = -1; auto = motion === "full"; lastTouch = 0; return fly({ ...home, yaw: view.yaw }, ms); }
  function setMotion(level) {
    const m = normMotion(level, false);
    if (m === motion) return;
    motion = m;
    if (motion === "off") { if (anim) { Object.assign(view, anim.to); const d = anim.done; anim = null; arcNow = 0; d(); } if (dAnim) { dPos.copy(dAnim.to); dAnim = null; } }
    auto = motion === "full" && focus < 0;
    invalidate();
  }

  resize();
  Object.assign(view, home);
  if (motion === "full" && o.intro !== false) { // the swoop: from above the clouds down to the campus
    Object.assign(view, { yaw: home.yaw - 1.3, dist: home.dist * 1.5, h: home.h * 3.6, ty: 0 });
    fly({ ...home }, 3200, 0, swoop);
  }
  place();
  const self = {
    scene, renderer, el, canvas, layer,
    stop() {
      cancelAnimationFrame(raf); raf = 0; clearTimeout(bubbleT); clearTimeout(welcomeT); ro.disconnect(); io.disconnect();
      document.removeEventListener("visibilitychange", onVis); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("wheel", onWheel);
      if (anim) { const d = anim.done; anim = null; d(); }
    },
    refit() { resize(true); if (focus >= 0) fly(near(focus), 1000, 0); invalidate(); }, // the page covers more or less of the campus now
    flyTo(id) { const i = B.findIndex(b => b.f.id === id); if (i >= 0) { focus = i; kbd = -1; auto = false; return fly(near(i), 1600, 7); } return Promise.resolve(); },
    reset,
    highlight(map) { hl = map && Object.keys(map).length ? map : null; invalidate(); },
    tour(ms = 3000) {
      if (motion === "off") return new Promise(r => setTimeout(r, Math.min(ms, 600)));
      focus = -1; auto = false;
      const y0 = view.yaw;
      return fly({ ...home, yaw: y0 + 1.6, dist: home.dist * 0.62, h: home.h * 0.55 }, ms * 0.55).then(() => fly({ ...home, yaw: y0 + 2.6 }, ms * 0.45)).then(() => { auto = motion === "full"; });
    },
    setMotion,
    setStamps(ids) {
      stamps = new Set([].concat(ids ? [...ids] : []));
      for (const b of B) {
        const on = stamps.has(b.f.id);
        if (on && !b.stamp) {
          const s = new THREE.Group(), pole = new THREE.Mesh(sPoleG, sPoleM), ban = new THREE.Mesh(bannerG, bannerM);
          pole.position.y = 1.4; ban.position.set(0.04, 2.3, 0); pole.castShadow = ban.castShadow = true;
          s.add(pole, ban); s.position.set(...b.stampLocal); b.g.add(s); b.stamp = s;
        }
        if (b.stamp) b.stamp.visible = on;
        b.el.classList.toggle("c3-done", on); b.lw = 0;
      }
      invalidate();
    },
    setBeacon(id) {
      beaconI = id == null ? -1 : B.findIndex(b => b.f.id === id);
      beacon.visible = beaconI >= 0;
      if (beaconI >= 0) beacon.position.set(B[beaconI].x, 0, B[beaconI].z);
      for (const b of B) { b.el.classList.toggle("c3-top", b.i === beaconI); b.lw = 0; }
      invalidate();
    },
    guideTo(id, text) { guide(id, text); },
    stats() { const r = renderer.info.render; return { calls: r.calls, triangles: r.triangles, points: r.points, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, motion }; },
    focusIndex: () => focus,
  };
  C = self;
  if (o.intro !== false && B.length) {
    if (motion === "full") welcomeT = setTimeout(() => { if (!guided && C && C.scene === scene) { guided = true; say(WELCOME); } }, 3000);
    else say(WELCOME);
  }
  go();
  return true;
}

function dispose() {
  if (!C) return;
  const c = C; C = null;
  c.stop();
  c.scene.traverse(x => {
    if (x.geometry) x.geometry.dispose();
    for (const m of [].concat(x.material || [])) { if (m.map) m.map.dispose(); if (m.emissiveMap) m.emissiveMap.dispose(); m.dispose(); }
    if (x.isInstancedMesh) x.dispose();
  });
  c.renderer.renderLists.dispose(); c.renderer.dispose(); c.renderer.forceContextLoss();
  c.canvas.remove(); c.layer.remove();
}

window.TryCampus = {
  version: 4, three: THREE.REVISION, supported, mount, dispose,
  mounted: () => !!C,
  flyTo: id => (C ? C.flyTo(id) : Promise.resolve()),
  reset: ms => (C ? C.reset(ms) : Promise.resolve()),
  highlight: map => { if (C) C.highlight(map); },
  tour: ms => (C ? C.tour(ms) : Promise.resolve()),
  setMotion: level => { if (C) C.setMotion(level); },
  setStamps: ids => { if (C) C.setStamps(ids); },
  setBeacon: id => { if (C) C.setBeacon(id); },
  guideTo: (id, text) => { if (C) C.guideTo(id, text); },
  stats: () => (C ? C.stats() : null),
  refit: () => { if (C) C.refit(); },
};
window.dispatchEvent(new Event("trycampus"));
