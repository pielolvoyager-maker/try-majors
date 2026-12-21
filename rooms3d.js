import * as THREE from "./vendor/three.module.js";
// v10 phone speed: a lighter tier only on a touch screen of phone size (a wide screen with a mouse keeps full quality).
const LITE = (() => { try { return matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) <= 820; } catch (e) { return false; } })();
const WEAK = LITE && ((navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4));
/* Tryversity v5: the 3D rooms. One small cutaway diorama per faculty (floor, two walls, a window), the mentor standing in
   it and up to 8 tappable spots. Built from code only: no model files, no image files, every texture is drawn on a canvas.
   three.js r187 (MIT), vendored in ./vendor. The page uses it through window.TryRoom3D (version 1). */

THREE.setConsoleFunction((type, msg, ...rest) => { if (type !== "log") console[type](msg, ...rest); });

const TAU = Math.PI * 2, PI = Math.PI, RW = 11, RD = 4, RH = 2.6, X0 = -RW / 2, X1 = RW / 2, Z0 = -RD / 2, Z1 = RD / 2;
const MOTIONS = ["full", "calm", "off"], STATES = ["idle", "seen", "key", "good", "bad"];
const FCOL = { health: "#d64545", engineering: "#c2761d", computing: "#2f6fd6", sciences: "#2a9d8f", business: "#6a4c93", design: "#e0559b", arts: "#f08a24", law: "#4a5568", social: "#8d6e63", education: "#3f9142", environment: "#5b8c2a", services: "#00a3c4" };
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const rand = seed => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hash = s => { let h = 2166136261; for (const ch of String(s || "")) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const mix = (a, b, t) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
const _c = new THREE.Color(), _v = new THREE.Vector3(), _v2 = new THREE.Vector3();
let R = null;

function tm(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, "YXZ")), new THREE.Vector3(sx, sy, sz));
}
// A kit collects coloured parts and merges them into one geometry (one draw call). y in box/cyl is the bottom.
class Kit {
  constructor() { this.p = []; this.n = []; this.c = []; }
  add(geo, color, m) {
    let g = geo.index ? geo.toNonIndexed() : geo;
    if (g !== geo) geo.dispose();
    if (m) g.applyMatrix4(m);
    g.computeVertexNormals();
    const P = g.attributes.position.array, N = g.attributes.normal.array;
    _c.set(color);
    for (let i = 0; i < P.length; i += 3) { this.p.push(P[i], P[i + 1], P[i + 2]); this.n.push(N[i], N[i + 1], N[i + 2]); this.c.push(_c.r, _c.g, _c.b); }
    g.dispose(); return this;
  }
  box(w, h, d, c, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) { return this.add(new THREE.BoxGeometry(w, h, d), c, tm(x, y + h / 2, z, ry, rx, rz)); }
  cyl(rt, rb, h, c, x = 0, y = 0, z = 0, seg = 12, ry = 0, rx = 0, rz = 0) { return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), c, tm(x, y + h / 2, z, ry, rx, rz)); }
  rod(a, b, r, c, seg = 6) { // a cylinder from point a to point b
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B), g = new THREE.CylinderGeometry(r, r, L, seg);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
    return this.add(g, c, new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1)));
  }
  ball(r, c, x = 0, y = 0, z = 0, ws = 10, hs = 7, sx = 1, sy = 1, sz = 1) { return this.add(new THREE.SphereGeometry(r, ws, hs), c, tm(x, y, z, 0, 0, 0, sx, sy, sz)); }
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
function canvasTex(w, h, draw, rep) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  t.redraw = (...a) => { const g = cv.getContext("2d"); g.clearRect(0, 0, w, h); draw(g, w, h, ...a); t.needsUpdate = true; };
  t.redraw(0);
  return t;
}
const FONT = (wt, px) => `${wt} ${px}px Outfit, "Segoe UI", system-ui, sans-serif`;
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
function txt(g, s, x, y, px, col, wt = 700, al = "left") { g.font = FONT(wt, px); g.fillStyle = col; g.textAlign = al; g.textBaseline = "middle"; g.fillText(s, x, y); }

/* ===== Canvas drawings shared by the rooms ===== */
const DRAW = {
  floor(g, w, h, _, o) {
    const { kind, a, b } = o; g.fillStyle = a; g.fillRect(0, 0, w, h);
    const r = rand(7);
    if (kind === "wood" || kind === "parquet") {
      const n = 8, ph = h / n;
      for (let i = 0; i < n; i++) {
        const off = (i % 2) * w * 0.37 + r() * 40;
        for (let x = -off; x < w; x += w * 0.62) { g.fillStyle = mix(a, b, r() * 0.7); g.fillRect(x + 2, i * ph + 2, w * 0.62 - 4, ph - 4); }
        for (let j = 0; j < 6; j++) { g.strokeStyle = "rgba(90,55,30,.10)"; g.lineWidth = 1.5; g.beginPath(); const y = i * ph + 6 + r() * (ph - 12); g.moveTo(r() * w, y); g.lineTo(r() * w, y + (r() - 0.5) * 3); g.stroke(); }
      }
    } else if (kind === "tiles" || kind === "lino" || kind === "check" || kind === "marble") {
      const n = kind === "lino" ? 4 : kind === "marble" ? 3 : 6, s = w / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        g.fillStyle = kind === "check" ? ((i + j) % 2 ? b : a) : mix(a, b, r() * (kind === "marble" ? 0.4 : 0.6)); g.fillRect(i * s + 1.5, j * s + 1.5, s - 3, s - 3);
        if (kind === "marble") for (let v = 0; v < 3; v++) { g.strokeStyle = "rgba(120,110,100,.16)"; g.lineWidth = 2; g.beginPath(); let x = i * s + r() * s, y = j * s; g.moveTo(x, y); for (let q = 0; q < 5; q++) { x += (r() - 0.5) * s * 0.4; y += s / 5; g.lineTo(x, y); } g.stroke(); }
      }
      if (kind === "lino") for (let q = 0; q < 700; q++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,.35)" : "rgba(0,0,0,.06)"; g.fillRect(r() * w, r() * h, 2, 2); }
    } else if (kind === "concrete") {
      for (let q = 0; q < 1600; q++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "0,0,0"},${0.04 + r() * 0.06})`; g.fillRect(r() * w, r() * h, 3, 3); }
      g.strokeStyle = "rgba(0,0,0,.12)"; g.lineWidth = 3; for (const p of [0, w / 2]) { g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
    } else { // carpet
      for (let q = 0; q < 2600; q++) { g.fillStyle = r() < 0.5 ? b : "rgba(255,255,255,.12)"; g.fillRect(r() * w, r() * h, 2, 2); }
    }
  },
  window(g, w, h, _, o) {
    const { dark, out = "city", a } = o, r = rand(3);
    const sky = g.createLinearGradient(0, 0, 0, h);
    if (dark) { sky.addColorStop(0, "#070b24"); sky.addColorStop(0.55, "#1d2366"); sky.addColorStop(0.85, "#3b3aa8"); sky.addColorStop(1, "#2f8fe0"); } // v7 space look
    else { sky.addColorStop(0, "#7cc0ea"); sky.addColorStop(0.7, "#cfe9f5"); sky.addColorStop(1, "#f4f1e2"); }
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    if (dark) { for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.4 + r() * 0.6})`; g.fillRect(r() * w, r() * h * 0.5, 2, 2); } g.fillStyle = "#fff3d6"; g.beginPath(); g.arc(w * 0.78, h * 0.18, 13, 0, TAU); g.fill(); }
    else { g.fillStyle = "rgba(255,255,255,.9)"; for (const [cx, cy, s] of [[0.2, 0.22, 1], [0.7, 0.14, 0.8]]) { for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(w * cx + k * 16 * s, h * cy + (k % 2) * -6, 14 * s, 0, TAU); g.fill(); } } }
    const gy = h * 0.74;
    if (out === "city" || out === "site") {
      for (let x = 0; x < w;) { const bw = 30 + r() * 46, bh = 40 + r() * 90; g.fillStyle = dark ? mix("#2c2a52", "#3b3566", r()) : mix("#b9cdd6", "#d7e2e3", r()); g.fillRect(x, gy - bh, bw - 4, bh + 60);
        for (let yy = gy - bh + 8; yy < gy; yy += 14) for (let xx = x + 5; xx < x + bw - 10; xx += 11) if (r() < (dark ? 0.55 : 0.8)) { g.fillStyle = dark ? (r() < 0.7 ? "#ffd27a" : "#5a5384") : "rgba(255,255,255,.55)"; g.fillRect(xx, yy, 6, 7); }
        x += bw; }
    }
    if (out === "site") { // a tower crane with its hook, just outside
      const cy = dark ? "#e2a43a" : "#f0b43c"; g.fillStyle = cy; g.fillRect(w * 0.18, h * 0.12, 10, gy); g.fillRect(w * 0.05, h * 0.12, w * 0.9, 9);
      g.strokeStyle = cy; g.lineWidth = 2; for (let x = w * 0.06; x < w * 0.92; x += 18) { g.beginPath(); g.moveTo(x, h * 0.12); g.lineTo(x + 9, h * 0.12 + 9); g.stroke(); }
      g.strokeStyle = dark ? "#ddd" : "#444"; g.lineWidth = 2; g.beginPath(); g.moveTo(w * 0.72, h * 0.15); g.lineTo(w * 0.72, h * 0.5); g.stroke();
      g.strokeStyle = dark ? "#eee" : "#333"; g.lineWidth = 5; g.beginPath(); g.arc(w * 0.72, h * 0.53, 9, -0.3, PI + 0.6); g.stroke();
      g.fillStyle = "#c2761d"; g.fillRect(w * 0.6, h * 0.58, w * 0.24, 10);
    }
    if (out === "trees" || out === "hills" || out === "solar" || out === "sea") {
      g.fillStyle = dark ? "#33415e" : "#a9d39a"; g.beginPath(); g.moveTo(0, gy); for (let x = 0; x <= w; x += 20) g.lineTo(x, gy - 18 - Math.sin(x / 50) * 14); g.lineTo(w, h); g.lineTo(0, h); g.fill();
      if (out === "sea") { g.fillStyle = dark ? "#2d3f72" : "#6cc3e3"; g.fillRect(0, gy - 6, w, h); g.fillStyle = dark ? "#f6c48a" : "#fff"; for (let i = 0; i < 10; i++) g.fillRect(r() * w, gy + r() * 30, 18, 2); }
      for (let i = 0; i < 9; i++) { const x = r() * w, s = 14 + r() * 16; g.fillStyle = dark ? "#26334d" : mix("#5ea85a", "#7cbf62", r()); g.beginPath(); g.arc(x, gy - 10 - s * 0.6, s, 0, TAU); g.fill(); }
      if (out === "solar") for (let i = 0; i < 3; i++) { const x = w * (0.12 + i * 0.3), y = gy - 4; g.fillStyle = dark ? "#29346a" : "#2f4f9e"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 70, y); g.lineTo(x + 58, y - 34); g.lineTo(x - 12, y - 34); g.fill();
        g.strokeStyle = "rgba(255,255,255,.5)"; g.lineWidth = 1.5; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(x + k * 17.5, y); g.lineTo(x - 12 + k * 17.5, y - 34); g.stroke(); } g.fillStyle = "#888"; g.fillRect(x + 28, y, 4, 14); }
    }
    g.fillStyle = dark ? "rgba(255,190,120,.10)" : "rgba(255,255,255,.12)"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 6; g.beginPath(); g.moveTo(w * 0.1, h); g.lineTo(w * 0.35, 0); g.stroke();
  },
  glow(g, w) { const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.4, "rgba(255,255,255,.5)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, w); },
  poster(g, w, h, _, o) { // a simple poster: coloured head band, a title, a drawing callback
    g.fillStyle = o.bg || "#fffdf7"; g.fillRect(0, 0, w, h); g.fillStyle = o.a; g.fillRect(0, 0, w, h * 0.2);
    txt(g, o.title || "", w / 2, h * 0.1, Math.round(h * 0.1), "#fff", 800, "center");
    if (o.art) o.art(g, w, h);
    g.strokeStyle = "rgba(0,0,0,.12)"; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
  },
};

// Kit frames: k.at(x, y, z, ry, fn) builds fn's parts in a moved and turned local frame (frames nest).
Kit.prototype.at = function (x, y, z, ry, fn, s = 1) {
  const prev = this.M, m = tm(x, y, z, ry, 0, 0, s); this.M = prev ? prev.clone().multiply(m) : m; fn(this); this.M = prev; return this;
};
{ const add0 = Kit.prototype.add; Kit.prototype.add = function (geo, color, m) { if (this.M) m = m ? this.M.clone().multiply(m) : this.M; return add0.call(this, geo, color, m); }; }

/* ===== Furniture used by several rooms. Local frame: front faces +z, the object stands on y = 0. ===== */
const WOOD = "#c99f74", WOOD2 = "#a87d55", METAL = "#c3c9cf", DARKM = "#4a525b", WHITE = "#f6f4ef", INK = "#2b3138";
const BOOKC = ["#c0504d", "#4f81bd", "#9bbb59", "#f2c14e", "#8064a2", "#4bacc6", "#f79646", "#e8e2d4", "#2f5d62", "#b5838d"];
const F = {
  desk(k, w = 1.4, d = 0.7, h = 0.75, top = WOOD, leg = DARKM) {
    k.box(w, 0.05, d, top, 0, h - 0.05, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.05, h - 0.05, 0.05, leg, sx * (w / 2 - 0.06), 0, sz * (d / 2 - 0.06));
  },
  cabinetDesk(k, w = 1.4, d = 0.7, h = 0.78, top = WOOD, body = "#e9e3d8") {
    k.box(w, 0.05, d, top, 0, h - 0.05, 0); k.box(w - 0.04, h - 0.05, d - 0.06, body, 0, 0, -0.02);
    for (const x of [-w / 4, w / 4]) k.box(w / 2 - 0.08, 0.02, 0.01, mix(body, "#000", 0.15), x, h * 0.55, d / 2 - 0.04);
  },
  chair(k, col = "#3d6f8f", leg = DARKM) {
    k.box(0.44, 0.06, 0.42, col, 0, 0.44, 0); k.box(0.44, 0.44, 0.06, col, 0, 0.5, -0.2);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.035, 0.44, 0.035, leg, sx * 0.19, 0, sz * 0.18);
  },
  office(k, col = "#2f3a46") {
    k.cyl(0.03, 0.03, 0.4, DARKM, 0, 0.06, 0, 6); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; k.box(0.32, 0.04, 0.05, DARKM, Math.sin(a) * 0.16, 0.04, Math.cos(a) * 0.16, a + PI / 2); }
    k.box(0.48, 0.08, 0.46, col, 0, 0.46, 0); k.box(0.46, 0.55, 0.07, col, 0, 0.55, -0.22, 0, -0.08);
  },
  stool(k, col = "#e0a43a", h = 0.62) { k.cyl(0.17, 0.17, 0.05, col, 0, h, 0, 12); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; k.rod([Math.sin(a) * 0.15, 0, Math.cos(a) * 0.15], [Math.sin(a) * 0.08, h, Math.cos(a) * 0.08], 0.018, DARKM); } },
  books(k, x, y, z, w, rnd, hMax = 0.3, depth = 0.2) {
    let p = -w / 2;
    while (p < w / 2 - 0.04) { const bw = 0.035 + rnd() * 0.04, bh = hMax * (0.7 + rnd() * 0.3); if (p + bw > w / 2) break; const lean = rnd() < 0.08 ? 0.18 : 0;
      k.box(bw, bh, depth * (0.85 + rnd() * 0.15), BOOKC[(rnd() * BOOKC.length) | 0], x + p + bw / 2, y, z, 0, 0, lean); p += bw + 0.004; }
  },
  shelf(k, w, h, d, col, rows, rnd, fill = "books") {
    k.box(w, h, 0.03, mix(col, "#000", 0.12), 0, 0, -d / 2 + 0.015);
    for (const sx of [-1, 1]) k.box(0.04, h, d, col, sx * (w / 2 - 0.02), 0, 0);
    for (let i = 0; i <= rows; i++) {
      const y = i * (h - 0.04) / rows; k.box(w, 0.04, d, col, 0, y, 0);
      if (i < rows) {
        const gap = (h - 0.04) / rows - 0.06;
        if (fill === "books") F.books(k, 0, y + 0.04, 0.0, w - 0.12, rnd, gap * 0.9, d * 0.8);
        else if (typeof fill === "function") fill(k, y + 0.04, gap, i);
      }
    }
  },
  plant(k, s = 1, pot = "#c46d4a", leaf = "#5a9e55") {
    k.cyl(0.13 * s, 0.1 * s, 0.24 * s, pot, 0, 0, 0, 10);
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; k.ball(0.11 * s, i % 2 ? leaf : mix(leaf, "#a7d36a", 0.3), Math.sin(a) * 0.09 * s, 0.34 * s + (i % 3) * 0.06 * s, Math.cos(a) * 0.09 * s, 6, 4, 1, 1.4, 1); }
    k.ball(0.13 * s, leaf, 0, 0.5 * s, 0, 7, 5);
  },
  tallPlant(k, s = 1) { k.cyl(0.17 * s, 0.13 * s, 0.34 * s, "#e8e2d4", 0, 0, 0, 10); k.cyl(0.02, 0.025, 0.9 * s, "#6b5136", 0, 0.3 * s, 0, 5);
    for (let i = 0; i < 9; i++) { const a = i * 2.4, y = (0.6 + i * 0.07) * s; k.ball(0.16 * s, i % 2 ? "#4f9a4f" : "#69b25c", Math.sin(a) * 0.14 * s, y, Math.cos(a) * 0.14 * s, 6, 4, 1.3, 0.7, 1); } },
  lamp(k, col = "#2f3a46") { k.cyl(0.08, 0.09, 0.03, col, 0, 0, 0, 10); k.rod([0, 0.03, 0], [0.05, 0.32, 0], 0.012, col); k.rod([0.05, 0.32, 0], [0.18, 0.38, 0], 0.012, col); k.cyl(0.04, 0.08, 0.1, col, 0.2, 0.3, 0, 10); },
  mug(k, col = "#e85d4a") { k.cyl(0.035, 0.032, 0.09, col, 0, 0, 0, 8); },
  rug(k, w, d, col, col2) { k.box(w, 0.012, d, col, 0, 0.001, 0); if (col2) k.box(w - 0.2, 0.014, d - 0.2, col2, 0, 0.001, 0); },
  crate(k, w, h, d, col = "#c99c66") { k.box(w, h, d, col); for (const y of [0.05, h - 0.08]) k.box(w + 0.01, 0.06, d + 0.01, mix(col, "#000", 0.15), 0, y, 0); },
  clock(k, c) { k.cyl(0.18, 0.18, 0.04, WHITE, 0, 0, 0, 16, 0, PI / 2); k.cyl(0.19, 0.19, 0.03, c || INK, 0, -0.005, 0, 16, 0, PI / 2);
    k.box(0.015, 0.11, 0.01, INK, 0, -0.0, 0.045, 0, 0, 0.5); k.box(0.015, 0.14, 0.01, INK, 0, -0.0, 0.05, 0, 0, -1.9); },
  monitor(k, w = 0.56, h = 0.34, col = "#22272e") { k.box(0.16, 0.015, 0.12, col, 0, 0, 0); k.box(0.04, 0.2, 0.03, col, 0, 0.015, -0.02); k.box(w + 0.03, h + 0.03, 0.03, col, 0, 0.16, 0); },
  laptop(k, col = "#9aa3ad") { k.box(0.36, 0.015, 0.25, col, 0, 0, 0); k.box(0.36, 0.24, 0.012, col, 0, 0.015, -0.12, 0, -0.25); },
  paper(k, x, y, z, col = "#fffdf6", ry = 0) { k.box(0.21, 0.004, 0.29, col, x, y, z, ry); },
};

/* ===== The mentor: a simple low-poly person in a top of the faculty colour. Height about 1.75. ===== */
const SKIN = ["#f3cfb3", "#e6b38e", "#c98e64", "#a96f48", "#7e5234", "#f6dcc8"], HAIR = ["#2b211c", "#4a3123", "#7a5236", "#1d1d22", "#a8743f", "#c9b7a3"];
const STYLES = ["short", "long", "bun", "curly", "hijab", "short"];
function makePerson(o) {
  const h = o.seed, skin = SKIN[h % 6], hair = HAIR[(h >>> 3) % 5], style = o.style || STYLES[(h >>> 7) % 6], top = o.top, low = o.trousers || "#34405a";
  const grp = new THREE.Group(), body = new Kit(), head = new Kit(), aL = new Kit(), aR = new Kit();
  for (const sx of [-1, 1]) { body.box(0.14, 0.78, 0.17, low, sx * 0.095, 0.06, 0); body.box(0.15, 0.07, 0.25, o.shoes || "#2b2b2b", sx * 0.095, 0, 0.04); }
  body.box(0.36, 0.16, 0.2, low, 0, 0.74, 0);
  body.cyl(0.19, 0.2, 0.52, top, 0, 0.82, 0, 10); body.ball(0.2, top, 0, 1.33, 0, 10, 6, 1.12, 0.45, 0.85);
  body.cyl(0.06, 0.07, 0.12, skin, 0, 1.37, 0, 8);
  if (o.extra) o.extra(body, head, { top, skin, hair });
  head.ball(0.165, skin, 0, 0, 0, 12, 9, 1, 1.12, 1);
  for (const sx of [-1, 1]) { head.ball(0.022, "#20262c", sx * 0.06, 0.02, 0.15, 6, 4); head.ball(0.03, skin, sx * 0.165, 0, 0, 6, 4, 0.6, 1, 1); }
  head.box(0.07, 0.012, 0.01, "#a0524a", 0, -0.07, 0.155);
  if (style === "hijab") { head.ball(0.19, o.scarf || mix(top, "#ffffff", 0.35), 0, 0.01, -0.025, 12, 9, 1.03, 1.12, 1); head.cyl(0.14, 0.24, 0.3, o.scarf || mix(top, "#ffffff", 0.35), 0, -0.36, -0.02, 12); }
  else {
    head.add(new THREE.SphereGeometry(0.178, 12, 8, 0, TAU, 0, PI * 0.52), hair, tm(0, 0.015, -0.012, 0, -0.35));
    if (style === "long") head.box(0.34, 0.36, 0.12, hair, 0, -0.3, -0.1);
    if (style === "bun") head.ball(0.08, hair, 0, 0.14, -0.14, 8, 6);
    if (style === "curly") for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 1.4 - PI * 0.7; head.ball(0.07, hair, Math.sin(a) * 0.16, 0.1 + Math.cos(a) * 0.04, -0.04 + Math.cos(a) * 0.04 - 0.06, 6, 4); }
  }
  if (o.glasses ?? ((h >>> 11) % 3 === 0)) for (const sx of [-1, 1]) head.box(0.075, 0.05, 0.012, "#222831", sx * 0.065, 0.025, 0.16);
  for (const [kk, sx] of [[aL, -1], [aR, 1]]) { kk.cyl(0.055, 0.06, 0.34, top, 0, -0.34, 0, 8); kk.cyl(0.045, 0.05, 0.28, skin, 0, -0.6, 0, 8); kk.ball(0.055, skin, 0, -0.63, 0, 8, 6); }
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.8 });
  const mk = (k, x, y) => { const m = new THREE.Mesh(k.geo(), mat); m.position.set(x, y, 0); m.castShadow = true; grp.add(m); return m; };
  const mb = mk(body, 0, 0), mh = mk(head, 0, 1.6), ml = mk(aL, -0.25, 1.36), mr = mk(aR, 0.25, 1.36);
  ml.rotation.z = -0.12; mr.rotation.z = 0.12;
  return { grp, body: mb, head: mh, armL: ml, armR: mr, mat };
}
// Small extras by faculty, so the mentor reads as a nurse, an engineer and so on.
const GEAR = {
  health: (b, h, c) => { b.rod([-0.12, 1.42, 0.12], [-0.1, 1.05, 0.2], 0.012, "#30363d"); b.rod([0.12, 1.42, 0.12], [0.1, 1.05, 0.2], 0.012, "#30363d"); b.cyl(0.035, 0.035, 0.02, METAL, 0.1, 1.02, 0.21, 10, 0, PI / 2); b.box(0.08, 0.1, 0.01, WHITE, -0.1, 1.15, 0.2); },
  engineering: (b, h) => { h.add(new THREE.SphereGeometry(0.2, 12, 6, 0, TAU, 0, PI / 2), "#f2c230", tm(0, 0.06, 0)); h.cyl(0.25, 0.25, 0.02, "#f2c230", 0, 0.05, 0.03, 14); b.box(0.4, 0.07, 0.21, "#e8eb6a", 0, 1.1, 0.0); },
  computing: (b, h, c) => { h.add(new THREE.TorusGeometry(0.18, 0.018, 4, 12, PI), "#222", tm(0, 0.03, 0)); for (const sx of [-1, 1]) h.cyl(0.05, 0.05, 0.05, "#222", sx * 0.18, -0.02, 0, 8, 0, 0, PI / 2); },
  sciences: (b, h) => { h.box(0.3, 0.07, 0.07, "#9fe3da", 0, 0.12, 0.12); h.box(0.32, 0.02, 0.2, "#2b3138", 0, 0.12, 0.02); b.box(0.02, 0.12, 0.02, "#2f6fd6", -0.1, 1.12, 0.2); },
  business: b => { b.box(0.06, 0.32, 0.02, "#d8b45a", 0, 1.02, 0.2); },
  design: (b, h, c) => { b.cyl(0.11, 0.14, 0.06, "#f3d36b", 0, 1.33, 0.02, 10); },
  arts: (b, h) => { h.add(new THREE.TorusGeometry(0.19, 0.022, 4, 14, PI), "#30363d", tm(0, 0.02, 0)); for (const sx of [-1, 1]) h.cyl(0.07, 0.07, 0.06, "#f08a24", sx * 0.19, -0.03, 0, 10, 0, 0, PI / 2); },
  law: b => { b.add(new THREE.ConeGeometry(0.05, 0.3, 4), "#8a1c2b", tm(0, 1.2, 0.2, PI / 4, PI)); b.box(0.24, 0.06, 0.02, WHITE, 0, 1.37, 0.15); },
  social: b => { b.cyl(0.13, 0.17, 0.08, "#c7a27a", 0, 1.32, 0.02, 10); },
  education: b => { b.rod([-0.11, 1.42, 0.12], [0, 1.1, 0.2], 0.01, "#3f9142"); b.rod([0.11, 1.42, 0.12], [0, 1.1, 0.2], 0.01, "#3f9142"); b.box(0.1, 0.13, 0.01, WHITE, 0, 1.0, 0.205); },
  environment: (b, h) => { h.cyl(0.3, 0.3, 0.02, "#d9b779", 0, 0.08, 0, 14); h.cyl(0.15, 0.17, 0.12, "#d9b779", 0, 0.09, 0, 12); },
  services: b => { b.box(0.14, 0.05, 0.03, "#1d1d22", 0, 1.38, 0.17); b.box(0.09, 0.04, 0.01, "#d8b45a", 0.1, 1.2, 0.2); },
};

/* ===== Room drawings (canvas) ===== */
const ART = {
  monitor(g, w, h, t) { // patient monitor: a moving trace and the vital signs
    g.fillStyle = "#0b1414"; g.fillRect(0, 0, w, h);
    const tr = (y0, col, amp, f, sh) => { g.strokeStyle = col; g.lineWidth = 3; g.beginPath();
      for (let x = 0; x <= w * 0.62; x += 2) { const u = (x / (w * 0.62) * 3 + t * 0.9) % 1; let y = 0;
        if (sh === "ecg") y = u > 0.42 && u < 0.46 ? -1 : u > 0.46 && u < 0.5 ? 0.45 : u > 0.6 && u < 0.7 ? -0.18 * Math.sin((u - 0.6) / 0.1 * PI) : 0;
        else y = -Math.max(0, Math.sin(u * TAU)) * 0.7 + 0.2;
        x ? g.lineTo(x + 8, y0 + y * amp) : g.moveTo(x + 8, y0 + y * amp); } g.stroke(); };
    tr(h * 0.3, "#3ef08a", h * 0.18, 1, "ecg"); tr(h * 0.68, "#4fd6ff", h * 0.12, 1, "pleth");
    g.fillStyle = "#0b1414"; g.fillRect(((t * 0.9 * w * 0.62 / 3) % (w * 0.62)) + 8, 0, 14, h * 0.85);
    txt(g, "HR", w * 0.67, h * 0.12, 15, "#3ef08a", 700); txt(g, "96", w * 0.97, h * 0.27, 46, "#3ef08a", 800, "right");
    txt(g, "SpO2", w * 0.67, h * 0.47, 15, "#4fd6ff", 700); txt(g, "93%", w * 0.97, h * 0.6, 40, "#4fd6ff", 800, "right");
    g.fillStyle = "#1b2a2a"; g.fillRect(0, h * 0.84, w, h * 0.16);
    txt(g, "BP 118/76", 10, h * 0.92, 16, "#f1f1f1", 700); txt(g, "RR 22", w * 0.46, h * 0.92, 16, "#ffd166", 700); txt(g, "T 38.6", w * 0.72, h * 0.92, 16, "#ff9b6a", 700);
  },
  chart(g, w, h) {
    g.fillStyle = "#9a6b3f"; rr(g, 0, 0, w, h, 14); g.fill();
    g.fillStyle = "#fffdf6"; g.fillRect(w * 0.08, h * 0.1, w * 0.84, h * 0.86);
    g.fillStyle = "#b9c0c6"; rr(g, w * 0.3, 0, w * 0.4, h * 0.12, 6); g.fill();
    txt(g, "Patient chart", w * 0.14, h * 0.2, 26, "#24303a", 800);
    g.strokeStyle = "#d9dee2"; g.lineWidth = 2; for (let i = 0; i < 6; i++) { const y = h * (0.32 + i * 0.1); g.beginPath(); g.moveTo(w * 0.14, y); g.lineTo(w * 0.86, y); g.stroke(); }
    g.strokeStyle = "#d64545"; g.lineWidth = 5; g.beginPath(); [0.55, 0.5, 0.42, 0.45, 0.34, 0.3, 0.32].forEach((v, i) => { const x = w * (0.16 + i * 0.115), y = h * (v + 0.25); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
    g.fillStyle = "#24303a"; for (let i = 0; i < 3; i++) g.fillRect(w * 0.14, h * (0.86 + i * 0.03), w * (0.6 - i * 0.15), 4);
  },
  wash(g, w, h) {
    DRAW.poster(g, w, h, 0, { a: "#2f8fc4", title: "WASH HANDS", art: (g2) => {
      g2.fillStyle = "#f3cfb3"; for (const [x, s] of [[0.36, 1], [0.64, -1]]) { g2.beginPath(); g2.ellipse(w * x, h * 0.55, w * 0.13, h * 0.2, s * 0.4, 0, TAU); g2.fill(); }
      g2.fillStyle = "#6cc3e3"; for (let i = 0; i < 6; i++) { g2.beginPath(); g2.arc(w * (0.2 + i * 0.12), h * (0.3 + (i % 2) * 0.05), 7, 0, TAU); g2.fill(); }
      txt(g2, "20 seconds", w / 2, h * 0.88, Math.round(h * 0.08), "#2f8fc4", 800, "center"); } });
  },
  sign(g, w, h, _, o) { g.fillStyle = o.bg || "#2f6f8f"; rr(g, 0, 0, w, h, 10); g.fill(); txt(g, o.text, w / 2, h / 2 + 2, Math.round(h * 0.5), o.fg || "#fff", 800, "center"); },
  board(g, w, h, _, o) { // whiteboard with a drawing callback
    g.fillStyle = "#fdfdfb"; g.fillRect(0, 0, w, h); g.strokeStyle = "#c9ced3"; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
    if (o.art) o.art(g, w, h);
  },
};

/* ===== The rooms. Room frame: x -5..5, z -2.5..2.5 (back wall at z -2.5, left wall at x -5), height 3. ===== */
const ROOMS = {
  health: {
    name: "Hospital ward",
    shell: { wall: "#eef5f2", band: "#d3e8e2", rail: "#ffffff", bandH: 1.0, floor: { kind: "lino", a: "#dcebe6", b: "#c9ded8" }, floorRep: [3, 1.5], shine: true, out: "trees", win: { x: 1.75, w: 2.4 }, door: { z: 1.0, c: "#9fc6d6" }, base: "#5d6b70" },
    lamps: [[-1.4, 2.15, Z0], [4.3, 2.15, Z0]],
    mentor: { x: 1.3, z: 0.75, ry: -0.05 },
    s2: [[X0, 0, Z0], [-0.2, 2.3, 1.0]], y2: 0.7, s4x: -1.0,
    decor(k, c) {
      k.rod([-2.6, 2.45, -1.98], [-2.6, 2.45, 0.45], 0.02, METAL); k.rod([-2.6, 2.45, 0.45], [-0.2, 2.45, 0.45], 0.02, METAL); // curtain rail around the bed
      for (let i = 0; i < 6; i++) k.box(0.1, 1.9, 0.12, i % 2 ? "#a8d5c9" : "#bfe2d8", -2.6, 0.52, -1.9 + i * 0.1, 0.4 * (i % 2 ? 1 : -1));
      k.at(X0 + 0.05, 1.7, 0.0, PI / 2, kk => { kk.box(0.16, 0.24, 0.1, WHITE, 0, 0, 0); kk.box(0.1, 0.05, 0.06, "#2f8fc4", 0, 0.03, 0.06); }); // hand gel by the door
      k.at(-3.75, 2.05, Z0 + 0.03, 0, kk => F.clock(kk, "#d64545"));
      k.at(2.6, 0.9, Z0 + 0.12, 0, kk => F.plant(kk, 0.6));
      k.at(4.35, 0, -1.0, 0, kk => { // the next bed, made and empty
        kk.box(1.05, 0.08, 2.0, "#d7dde2", 0, 0.45, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) kk.box(0.05, 0.45, 0.05, METAL, sx * 0.47, 0.05, sz * 0.92);
        kk.box(1.1, 0.75, 0.06, "#f2f4f5", 0, 0.45, -1.0); kk.box(1.1, 0.12, 0.08, "#9fc6d6", 0, 1.1, -1.0); kk.box(1.1, 0.42, 0.06, "#f2f4f5", 0, 0.45, 1.0);
        kk.box(0.98, 0.14, 1.9, WHITE, 0, 0.53, 0); kk.box(0.6, 0.13, 0.36, "#ffffff", 0, 0.67, -0.7); kk.box(1.0, 0.05, 1.1, "#7fb3d5", 0, 0.67, 0.35); kk.box(1.0, 0.1, 0.3, "#5d97bd", 0, 0.68, 0.75); });
      k.box(0.34, 0.42, 0.3, "#e5eaec", 3.35, 0, -1.8); k.box(0.36, 0.04, 0.32, "#d64545", 3.35, 0.42, -1.8); // bin
      c.plane(0.62, 0.8, c.tex(200, 260, ART.wash), -4.65, 1.4, Z0 + 0.02);
      c.plane(0.9, 0.24, c.tex(240, 64, ART.sign, { text: "Ward 3", bg: "#d64545" }), X0 + 0.02, 2.3, 1.0, PI / 2);
    },
    props: [
      { n: "bed", kw: "patient:3 colour:3 color:3 skin:3 pale:3 face:2 cough:2 rash:3 lips:2 eyes:2 ears:2 throat:2 chest:2 pain:2 sleep:2 rest:1 body:2 swelling:2 leg:2 arm:2 belly:2 tired:2 energy:2 age:1",
        b(k) { k.at(-1.4, 0, -0.87, 0, kk => {
          kk.box(1.05, 0.08, 2.1, "#d7dde2", 0, 0.45, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) { kk.box(0.05, 0.45, 0.05, METAL, sx * 0.47, 0.05, sz * 0.97); kk.cyl(0.05, 0.05, 0.04, INK, sx * 0.47, 0.0, sz * 0.97, 8, 0, 0, PI / 2); }
          kk.box(1.1, 0.75, 0.06, "#f2f4f5", 0, 0.45, -1.05); kk.box(1.1, 0.12, 0.08, "#9fc6d6", 0, 1.1, -1.05);
          kk.box(1.1, 0.42, 0.06, "#f2f4f5", 0, 0.45, 1.05); kk.box(1.1, 0.08, 0.08, "#9fc6d6", 0, 0.85, 1.05);
          for (const sx of [-1, 1]) kk.box(0.03, 0.18, 0.9, METAL, sx * 0.55, 0.62, -0.25);
          kk.box(0.98, 0.14, 2.0, WHITE, 0, 0.53, 0);
          kk.box(0.6, 0.12, 0.38, "#ffffff", 0, 0.67, -0.78, 0, -0.35);
          kk.ball(0.13, "#e6b38e", 0, 0.85, -0.74, 10, 8, 1, 1.1, 1); kk.add(new THREE.SphereGeometry(0.14, 10, 6, 0, TAU, 0, PI * 0.55), "#3b2a20", tm(0, 0.86, -0.76, 0, -0.9));
          kk.box(1.02, 0.16, 1.45, "#7fb3d5", 0, 0.6, 0.22); kk.ball(0.3, "#7fb3d5", 0, 0.7, -0.05, 8, 5, 1.2, 0.45, 1.8); kk.box(1.03, 0.03, 0.25, "#ffffff", 0, 0.77, -0.42);
          kk.ball(0.06, "#e6b38e", 0.3, 0.78, -0.2, 6, 4); kk.box(0.1, 0.06, 0.32, "#cfe1ec", 0.3, 0.74, -0.38);
        }); return { anchor: [-1.4, 1.15, -1.45] }; } },
      { n: "monitor", kw: "oxygen:3 pulse:3 heart:3 pressure:3 blood:1 rate:2 level:1 beat:3 saturation:3 vital:3 breathing:1 temperature:1 ecg:3 sign:1",
        b(k, c) { k.at(-0.32, 0, -1.55, 0.28, kk => {
          for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; kk.box(0.3, 0.04, 0.05, INK, Math.sin(a) * 0.15, 0.03, Math.cos(a) * 0.15, a + PI / 2); }
          kk.cyl(0.025, 0.025, 1.2, METAL, 0, 0.05, 0, 8); kk.box(0.56, 0.4, 0.12, "#e9ecef", 0, 1.22, 0); kk.box(0.6, 0.06, 0.13, "#9fc6d6", 0, 1.6, 0);
          kk.box(0.04, 0.04, 0.02, "#3ef08a", 0.24, 1.25, 0.065);
          const t = c.tex(256, 170, ART.monitor); c.plane(0.48, 0.32, t, 0, 1.43, 0.062, 0, 0, kk, true);
          let last = -1; c.tick(tt => { if (Math.abs(tt - last) > 0.06) { last = tt; t.redraw(tt); } });
        }); return { anchor: [-0.32, 1.78, -1.55] }; } },
      { n: "oxygen", kw: "breathing:3 breath:3 lungs:3 air:2 asthma:3 inhaler:3 mask:3 wheez:3 oxygen:2 nose:2",
        b(k) { k.at(-1.4, 1.32, Z0 + 0.06, 0, kk => {
          kk.box(2.0, 0.28, 0.1, "#dfe8ea", 0, 0, 0); kk.box(2.0, 0.04, 0.11, "#9fc6d6", 0, 0.24, 0);
          for (const x of [-0.75, -0.45, 0.45, 0.75]) kk.box(0.1, 0.1, 0.03, x < 0 ? "#3e9b4f" : "#f2f4f5", x, 0.09, 0.06);
          kk.cyl(0.05, 0.05, 0.22, "#cfeee0", -0.95, -0.22, 0.08, 10); kk.box(0.06, 0.03, 0.06, "#3e9b4f", -0.95, 0.0, 0.08);
          kk.rod([-0.95, -0.22, 0.08], [-0.7, -0.55, 0.3], 0.012, "#bfe2d8");
        }); } },
      { n: "drip", kw: "fluid:3 drip:3 water:2 drink:2 thirst:3 hydrat:3 dehydrat:3 urine:2 sugar:2 blood:2 dose:1 sodium:3 salt:2 vein:3",
        b(k) { k.at(-2.3, 0, -0.75, 0, kk => {
          for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; kk.box(0.3, 0.04, 0.05, METAL, Math.sin(a) * 0.15, 0.03, Math.cos(a) * 0.15, a + PI / 2); }
          kk.cyl(0.018, 0.018, 1.95, METAL, 0, 0.05, 0, 6); kk.rod([-0.16, 1.95, 0], [0.16, 1.95, 0], 0.012, METAL);
          kk.box(0.16, 0.24, 0.05, "#d6eef8", 0.12, 1.62, 0); kk.box(0.1, 0.06, 0.055, "#2f8fc4", 0.12, 1.75, 0); kk.cyl(0.015, 0.015, 0.1, "#d6eef8", 0.12, 1.52, 0, 6);
          kk.rod([0.12, 1.52, 0], [0.62, 0.95, 0.1], 0.008, "#e8f4fa"); kk.rod([0.62, 0.95, 0.1], [1.2, 0.8, 0.0], 0.008, "#e8f4fa");
        }); } },
      { n: "chart", kw: "temperature:3 fever:3 chart:3 record:3 notes:3 history:3 weight:2 days:2 date:2 started:2 test:2 result:2 week:1 time:1 since:2",
        b(k, c) { k.at(-1.4, 0.55, 0.24, 0, kk => { kk.box(0.36, 0.46, 0.02, "#9a6b3f", 0, 0, 0); c.plane(0.34, 0.44, c.tex(200, 260, ART.chart), 0, 0.23, 0.012, 0, 0, kk); }); return { anchor: [-1.4, 1.08, 0.28] }; } },
      { n: "tray", kw: "appetite:3 food:3 eat:3 eating:3 meal:3 diet:3 nausea:3 vomit:3 hungry:3 lunch:3 weight:1 stomach:2 drink:1",
        b(k) { k.at(-0.45, 0, -0.25, 0, kk => {
          kk.box(0.5, 0.04, 0.34, METAL, 0, 0.02, 0); kk.cyl(0.025, 0.025, 0.82, METAL, -0.2, 0.05, 0, 8); kk.box(0.62, 0.04, 0.42, "#e6dccb", -0.05, 0.86, 0);
          kk.box(0.46, 0.02, 0.32, "#9fc6d6", -0.05, 0.9, 0); kk.cyl(0.11, 0.09, 0.03, WHITE, -0.1, 0.92, 0.0, 14); kk.ball(0.07, "#e3a857", -0.1, 0.97, 0, 8, 5, 1, 0.5, 1);
          kk.cyl(0.04, 0.035, 0.1, "#f2c14e", 0.12, 0.92, -0.08, 10); kk.ball(0.045, "#d64545", 0.12, 0.96, 0.08, 8, 6); kk.box(0.02, 0.01, 0.16, METAL, -0.24, 0.92, 0);
        }); } },
      { n: "trolley", kw: "medicine:3 medication:3 pill:3 drug:3 tablet:3 allerg:3 injection:3 vaccin:3 antibiot:3 dose:3 prescription:3 cream:2",
        b(k) { k.at(3.0, 0, 1.0, -0.5, kk => {
          kk.box(0.8, 0.8, 0.5, "#eef1f3", 0, 0.12, 0); for (let i = 0; i < 4; i++) kk.box(0.72, 0.15, 0.02, ["#5aa0d6", "#f2c14e", "#d64545", "#3e9b4f"][i], 0, 0.2 + i * 0.18, 0.26);
          for (const sx of [-1, 1]) for (const sz of [-1, 1]) kk.cyl(0.05, 0.05, 0.04, INK, sx * 0.33, 0.02, sz * 0.2, 8, 0, 0, PI / 2);
          kk.box(0.86, 0.04, 0.56, "#d0d6db", 0, 0.92, 0); kk.rod([-0.45, 0.85, -0.2], [-0.45, 0.85, 0.2], 0.018, METAL);
          for (let i = 0; i < 4; i++) kk.cyl(0.04, 0.04, 0.12, ["#f08a24", "#ffffff", "#5aa0d6", "#f08a24"][i], -0.25 + i * 0.13, 0.96, -0.08, 8);
          kk.box(0.18, 0.08, 0.12, "#ffffff", 0.22, 0.96, 0.12); kk.box(0.14, 0.02, 0.08, "#d64545", 0.22, 1.04, 0.12);
        }); } },
      { n: "sink", kw: "hand:3 wash:3 hygiene:3 clean:3 infection:2 germ:3 soap:3 mirror:2 water:1",
        b(k) { k.at(X0 + 0.32, 0, -1.15, PI / 2, kk => {
          kk.box(0.8, 0.82, 0.5, "#e7ecee", 0, 0, 0); kk.box(0.84, 0.06, 0.56, WHITE, 0, 0.82, 0); kk.box(0.5, 0.05, 0.34, "#cfd8dc", 0, 0.85, 0.02);
          kk.cyl(0.02, 0.02, 0.22, METAL, 0, 0.88, -0.2, 8); kk.rod([0, 1.1, -0.2], [0, 1.1, -0.05], 0.018, METAL);
          kk.box(0.6, 0.7, 0.03, "#cfe6f1", 0, 1.3, -0.25); kk.box(0.66, 0.76, 0.02, METAL, 0, 1.27, -0.265);
          kk.box(0.12, 0.2, 0.08, WHITE, 0.42, 1.15, -0.22); kk.box(0.3, 0.3, 0.1, "#e1e6e8", -0.55, 1.25, -0.2);
        }); return { anchor: [X0 + 0.3, 2.1, -1.15] }; } },
      { n: "chair", kw: "family:3 visitor:3 mother:3 father:3 parent:3 home:2 travel:3 contact:3 friend:3 school:2 work:2 mood:2 worry:2 stress:2 sleep:1",
        b(k) { k.at(-3.7, 0, 0.75, PI / 2 - 0.5, kk => {
          kk.box(0.62, 0.42, 0.6, "#3d7f8f", 0, 0.05, 0); kk.box(0.62, 0.55, 0.14, "#3d7f8f", 0, 0.42, -0.25, 0, -0.12);
          for (const sx of [-1, 1]) kk.box(0.1, 0.22, 0.6, "#2f6a78", sx * 0.33, 0.42, 0);
          kk.box(0.56, 0.08, 0.5, "#4d93a3", 0, 0.47, 0.03); for (const sx of [-1, 1]) for (const sz of [-1, 1]) kk.box(0.05, 0.06, 0.05, INK, sx * 0.27, 0, sz * 0.25);
          kk.box(0.3, 0.24, 0.12, "#c46d4a", 0.05, 0.55, 0.05, 0.3); kk.rod([0, 0.79, 0.05], [0.12, 0.79, 0.08], 0.015, "#8a4a32");
        }); } },
    ],
  },
  study: {
    name: "Study room", color: "#2a9d8f",
    shell: { wall: "#f3ede2", band: "#e2d6c2", floor: { kind: "wood", a: "#d8b88e", b: "#c49d72" }, out: "trees", door: { z: 1.0 } },
    mentor: { x: 0.9, z: 0.2, ry: 0.1 },
    decor(k, c) { k.at(-0.5, 0, 0.6, 0, kk => F.rug(kk, 3.2, 1.8, "#c46d4a", "#e0a37a")); k.at(-4.3, 2.05, Z0 + 0.03, 0, kk => F.clock(kk)); k.at(4.4, 0, -1.6, 0, kk => F.tallPlant(kk, 1.1)); },
    props: [
      { n: "desk", kw: "computer:3 online:3 internet:3 data:2 code:2 email:2 screen:2", b(k) { k.at(-2.2, 0, -1.55, 0, kk => { F.desk(kk, 1.6, 0.7); kk.at(0, 0.75, 0, 0, q => F.laptop(q)); kk.at(0.6, 0.75, -0.15, 0, q => F.lamp(q)); kk.at(0, 0, 0.6, PI, q => F.office(q)); }); } },
      { n: "bookshelf", kw: "book:3 read:3 history:2 research:3 source:3 library:3 article:2", b(k, c) { k.at(-4.6, 0, 0.0, PI / 2, kk => F.shelf(kk, 1.4, 2.1, 0.35, WOOD2, 5, c.rnd)); } },
      { n: "globe", kw: "world:3 country:3 travel:3 map:3 global:3 language:2 place:2", b(k) { k.at(3.0, 0, -1.6, 0, kk => { F.desk(kk, 0.6, 0.5, 0.7); kk.cyl(0.08, 0.1, 0.05, WOOD2, 0, 0.7, 0, 10); kk.rod([0, 0.75, 0], [0, 0.95, 0], 0.012, METAL); kk.ball(0.22, "#4fa3d1", 0, 1.12, 0, 14, 10); kk.ball(0.12, "#7cbf62", 0.1, 1.18, 0.12, 6, 4); }); } },
      { n: "board", kw: "plan:3 idea:3 math:3 formula:3 step:3 number:2 problem:2", b(k, c) { k.at(-0.6, 0.95, Z0 + 0.04, 0, kk => { kk.box(1.5, 1.0, 0.04, "#c9ced3", 0, 0, 0); c.plane(1.42, 0.92, c.tex(300, 200, ART.board, { art: g => { g.strokeStyle = "#2f6fd6"; g.lineWidth = 6; g.strokeRect(30, 40, 90, 50); g.strokeRect(180, 110, 90, 50); g.beginPath(); g.moveTo(120, 65); g.lineTo(180, 135); g.stroke(); txt(g, "a + b", 75, 150, 26, "#d64545", 800, "center"); } }), 0, 0.5, 0.025, 0, 0, kk); }); return { anchor: [-0.6, 2.05, Z0 + 0.1] }; } },
      { n: "notes", kw: "notes:3 write:3 essay:3 notebook:3 paper:2 test:2 exam:2", b(k) { k.at(0.4, 0, -0.3, 0, kk => { F.desk(kk, 0.9, 0.6, 0.72, "#e6dccb"); for (let i = 0; i < 4; i++) kk.box(0.26, 0.03, 0.34, BOOKC[i], 0.05 * (i % 2), 0.72 + i * 0.03, 0, i * 0.2); kk.at(-0.3, 0.72, 0.1, 0, q => F.mug(q)); }); } },
      { n: "armchair", kw: "think:3 talk:3 people:3 family:3 feel:2 friend:2 interview:2", b(k) { k.at(-3.2, 0, 0.7, 0.7, kk => { kk.box(0.8, 0.42, 0.75, "#6a8caf", 0, 0.05, 0); kk.box(0.8, 0.6, 0.18, "#6a8caf", 0, 0.42, -0.3); for (const sx of [-1, 1]) kk.box(0.14, 0.3, 0.75, "#56769a", sx * 0.4, 0.42, 0); }); } },
      { n: "plant", kw: "nature:3 plant:3 growth:3 environment:3 grow:3 water:2", b(k) { k.at(2.2, 0.9, Z0 + 0.12, 0, kk => F.plant(kk, 0.8)); } },
    ],
  },
};

/* ===== More drawings ===== */
const lines = (g, x, y, n, dy, w, col, lw = 4) => { g.strokeStyle = col; g.lineWidth = lw; for (let i = 0; i < n; i++) { g.beginPath(); g.moveTo(x, y + i * dy); g.lineTo(x + w * (0.55 + ((i * 37) % 45) / 100), y + i * dy); g.stroke(); } };
Object.assign(ART, {
  code(g, w, h, _, o) {
    g.fillStyle = "#1e2430"; g.fillRect(0, 0, w, h); g.fillStyle = "#262d3b"; g.fillRect(0, 0, w, 22); for (const [i, c] of ["#ff5f56", "#ffbd2e", "#27c93f"].entries()) { g.fillStyle = c; g.beginPath(); g.arc(14 + i * 16, 11, 5, 0, TAU); g.fill(); }
    const r = rand(o.seed || 4), C = ["#c678dd", "#61afef", "#98c379", "#e5c07b", "#e06c75", "#abb2bf"];
    for (let i = 0; i < 10; i++) { const y = 38 + i * 21; txt(g, String(i + 1), 20, y, 13, "#5c6370", 600, "right"); let x = 32 + (i % 3 === 1 ? 18 : i % 3 === 2 ? 36 : 0);
      for (let j = 0; j < 2 + (r() * 4 | 0); j++) { const ww = 14 + r() * 52; g.fillStyle = C[(r() * C.length) | 0]; g.fillRect(x, y - 4, ww, 8); x += ww + 7; if (x > w - 30) break; } }
    if (o.mark) { g.fillStyle = "rgba(224,108,117,.25)"; g.fillRect(26, 38 + 3 * 21 - 10, w, 20); }
  },
  flow(g, w, h) { ART.board(g, w, h, 0, { art: g2 => {
    g2.lineWidth = 5; const box = (x, y, t, col) => { g2.strokeStyle = col; rr(g2, x - 52, y - 20, 104, 40, 8); g2.stroke(); txt(g2, t, x, y, 18, col, 700, "center"); };
    const arr = (x0, y0, x1, y1) => { g2.strokeStyle = "#454c55"; g2.beginPath(); g2.moveTo(x0, y0); g2.lineTo(x1, y1); g2.stroke(); const a = Math.atan2(y1 - y0, x1 - x0); g2.beginPath(); g2.moveTo(x1, y1); g2.lineTo(x1 - 12 * Math.cos(a - 0.5), y1 - 12 * Math.sin(a - 0.5)); g2.lineTo(x1 - 12 * Math.cos(a + 0.5), y1 - 12 * Math.sin(a + 0.5)); g2.closePath(); g2.fillStyle = "#454c55"; g2.fill(); };
    box(90, 50, "Start", "#3e9b4f"); arr(90, 70, 90, 105); g2.strokeStyle = "#2f6fd6"; g2.beginPath(); g2.moveTo(90, 108); g2.lineTo(150, 140); g2.lineTo(90, 172); g2.lineTo(30, 140); g2.closePath(); g2.stroke(); txt(g2, "if?", 90, 140, 18, "#2f6fd6", 800, "center");
    arr(150, 140, 205, 140); box(262, 140, "Save", "#2f6fd6"); arr(90, 172, 90, 205); box(90, 225, "Retry", "#d64545"); box(262, 50, "Test", "#f08a24"); arr(262, 120, 262, 72); } }); },
  blueprint(g, w, h) {
    g.fillStyle = "#1f5fa8"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 1; for (let x = 0; x < w; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.strokeStyle = "#ffffff"; g.lineWidth = 3; g.beginPath(); g.moveTo(30, h * 0.62); g.lineTo(w - 30, h * 0.62); g.stroke();
    for (let i = 0; i < 6; i++) { const x = 30 + i * (w - 60) / 6; g.beginPath(); g.moveTo(x, h * 0.62); g.lineTo(x + (w - 60) / 12, h * 0.4); g.lineTo(x + (w - 60) / 6, h * 0.62); g.stroke(); }
    g.beginPath(); g.moveTo(30, h * 0.4); g.lineTo(w - 30, h * 0.4); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.moveTo(30, h * 0.8); g.lineTo(w - 30, h * 0.8); g.moveTo(30, h * 0.75); g.lineTo(30, h * 0.85); g.moveTo(w - 30, h * 0.75); g.lineTo(w - 30, h * 0.85); g.stroke();
    txt(g, "12.0 m", w / 2, h * 0.88, 20, "#ffffff", 700, "center"); txt(g, "BRIDGE  A-2", 30, 28, 20, "#ffffff", 800);
  },
  periodic(g, w, h) {
    g.fillStyle = "#fffdf7"; g.fillRect(0, 0, w, h); txt(g, "Periodic table", w / 2, 18, 18, "#24303a", 800, "center");
    const cw = (w - 20) / 18, chh = (h - 40) / 7.6, col = (c, r) => r === 0 && c > 0 && c < 17 ? null : r < 3 && c > 1 && c < 12 ? null : c < 2 ? "#f28f6b" : c < 12 ? "#f6d86b" : c < 17 ? "#8fd3a8" : "#9fc6ef";
    for (let r = 0; r < 7; r++) for (let c = 0; c < 18; c++) { const k = col(c, r); if (!k) continue; g.fillStyle = k; g.fillRect(10 + c * cw + 1, 32 + r * chh + 1, cw - 2, chh - 2); }
    for (let r = 0; r < 2; r++) for (let c = 3; c < 17; c++) { g.fillStyle = "#d9b3f0"; g.fillRect(10 + c * cw + 1, 32 + (r + 7.3) * chh * 0.82 + 8, cw - 2, chh * 0.8 - 2); }
  },
  bars(g, w, h, _, o) { // a dashboard: bars and a rising line
    g.fillStyle = o.bg || "#101c2c"; g.fillRect(0, 0, w, h); txt(g, o.title || "Sales per month", 16, 22, 18, "#e8eef7", 700);
    const v = o.v || [3, 4, 3.5, 5, 6, 5.5, 7, 8], bw = (w - 40) / v.length;
    v.forEach((x, i) => { g.fillStyle = i === v.length - 1 ? "#d4f25b" : o.a || "#6c8cff"; const bh = x / 9 * (h - 60); g.fillRect(24 + i * bw + 4, h - 20 - bh, bw - 8, bh); });
    g.strokeStyle = "#ffb454"; g.lineWidth = 4; g.beginPath(); v.forEach((x, i) => { const X = 24 + i * bw + bw / 2, Y = h - 30 - (x + 0.8) / 9 * (h - 60); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke();
    txt(g, "+18%", w - 16, 22, 20, "#d4f25b", 800, "right");
  },
  calendar(g, w, h, _, o) {
    g.fillStyle = "#fffdf7"; g.fillRect(0, 0, w, h); g.fillStyle = o.a || "#6a4c93"; g.fillRect(0, 0, w, h * 0.2); txt(g, o.title || "MARCH", w / 2, h * 0.1, h * 0.11, "#fff", 800, "center");
    const cw = w / 7, ch = (h * 0.78) / 5;
    for (let i = 0; i < 35; i++) { const x = (i % 7) * cw, y = h * 0.21 + ((i / 7) | 0) * ch; g.strokeStyle = "#e0d9cc"; g.lineWidth = 1.5; g.strokeRect(x, y, cw, ch); if (i < 31) txt(g, String(i + 1), x + 5, y + 10, 10, "#7a7468", 600); }
    g.strokeStyle = "#d64545"; g.lineWidth = 4; g.beginPath(); g.arc(4.5 * cw, h * 0.21 + 2.5 * ch, ch * 0.42, 0, TAU); g.stroke();
  },
  mood(g, w, h) {
    g.fillStyle = "#c9a176"; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = "rgba(90,60,30,.15)"; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    const r = rand(9), sw = ["#e0559b", "#f6b26b", "#ffd966", "#93c47d", "#6fa8dc", "#8e7cc3", "#f4cccc", "#2f3a46"];
    for (let i = 0; i < 7; i++) { const x = 14 + (i % 4) * (w - 20) / 4, y = 14 + ((i / 4) | 0) * h * 0.48, ww = (w - 40) / 4 - 6, hh = h * 0.42;
      g.save(); g.translate(x + ww / 2, y + hh / 2); g.rotate((r() - 0.5) * 0.12); g.fillStyle = "#fff"; g.fillRect(-ww / 2, -hh / 2, ww, hh);
      if (i % 2) { for (let k = 0; k < 3; k++) { g.fillStyle = sw[(i + k) % 8]; g.fillRect(-ww / 2 + 6, -hh / 2 + 6 + k * (hh - 12) / 3, ww - 12, (hh - 12) / 3 - 3); } }
      else { const gr = g.createLinearGradient(0, -hh / 2, 0, hh / 2); gr.addColorStop(0, sw[i % 8]); gr.addColorStop(1, sw[(i + 3) % 8]); g.fillStyle = gr; g.fillRect(-ww / 2 + 6, -hh / 2 + 6, ww - 12, hh - 12); g.fillStyle = "rgba(255,255,255,.7)"; g.beginPath(); g.arc(0, 0, ww * 0.2, 0, TAU); g.fill(); }
      g.fillStyle = "#d64545"; g.beginPath(); g.arc(0, -hh / 2 + 4, 4, 0, TAU); g.fill(); g.restore(); }
  },
  plan(g, w, h) {
    g.fillStyle = "#f7f8fa"; g.fillRect(0, 0, w, h); g.strokeStyle = "#2b3138"; g.lineWidth = 6; g.strokeRect(30, 30, w - 60, h - 60);
    g.lineWidth = 4; g.beginPath(); g.moveTo(w * 0.45, 30); g.lineTo(w * 0.45, h * 0.6); g.moveTo(30, h * 0.6); g.lineTo(w * 0.3, h * 0.6); g.moveTo(w * 0.4, h * 0.6); g.lineTo(w - 30, h * 0.6); g.stroke();
    g.fillStyle = "#f6d86b"; g.fillRect(w * 0.55, h * 0.68, w * 0.25, h * 0.15); g.fillStyle = "#8fd3a8"; g.fillRect(50, 50, w * 0.18, h * 0.2); g.fillStyle = "#9fc6ef"; g.fillRect(w * 0.6, 50, w * 0.26, h * 0.3);
    txt(g, "Living", w * 0.25, h * 0.4, 18, "#2b3138", 700, "center"); txt(g, "Kitchen", w * 0.72, h * 0.45, 18, "#2b3138", 700, "center");
  },
  timeline(g, w, h) {
    g.fillStyle = "#1b1d24"; g.fillRect(0, 0, w, h); g.fillStyle = "#2a2d36"; g.fillRect(0, h * 0.45, w, h * 0.55);
    const gr = g.createLinearGradient(0, 0, w * 0.6, h * 0.4); gr.addColorStop(0, "#f08a24"); gr.addColorStop(1, "#7c4dff"); g.fillStyle = gr; g.fillRect(w * 0.2, 8, w * 0.6, h * 0.36);
    const C = ["#4fb3e8", "#f28fb1", "#ffd166", "#8fd3a8"], r = rand(5);
    for (let t = 0; t < 4; t++) { let x = 8; while (x < w - 10) { const ww = 20 + r() * 60; g.fillStyle = C[t]; g.fillRect(x, h * 0.5 + t * h * 0.12, Math.min(ww, w - 10 - x), h * 0.09); x += ww + 4 + r() * 10; } }
    g.fillStyle = "#ff4d4d"; g.fillRect(w * 0.42, h * 0.46, 3, h * 0.54);
  },
  map(g, w, h, _, o) { // a world map with pins
    g.fillStyle = o.sea || "#cfe9f5"; g.fillRect(0, 0, w, h); g.fillStyle = o.land || "#9fd08a";
    for (const [x, y, rx, ry, a] of [[0.2, 0.32, 0.12, 0.16, 0.3], [0.27, 0.68, 0.06, 0.15, 0.2], [0.49, 0.3, 0.07, 0.1, 0], [0.52, 0.6, 0.08, 0.16, 0], [0.7, 0.33, 0.16, 0.13, 0], [0.83, 0.74, 0.07, 0.06, 0]]) { g.beginPath(); g.ellipse(w * x, h * y, w * rx, h * ry, a, 0, TAU); g.fill(); }
    g.strokeStyle = "rgba(255,255,255,.6)"; g.lineWidth = 1.5; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, i * h / 6); g.lineTo(w, i * h / 6); g.stroke(); }
    for (const [x, y, c] of o.pins || [[0.22, 0.3, "#d64545"], [0.52, 0.55, "#f2a516"], [0.72, 0.3, "#2f6fd6"], [0.5, 0.28, "#3e9b4f"]]) { g.fillStyle = c; g.beginPath(); g.arc(w * x, h * y, 7, 0, TAU); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 2; g.stroke(); }
    if (o.route) { g.strokeStyle = "#d64545"; g.setLineDash([8, 6]); g.lineWidth = 3; g.beginPath(); o.pins.forEach(([x, y], i) => i ? g.lineTo(w * x, h * y) : g.moveTo(w * x, h * y)); g.stroke(); g.setLineDash([]); }
  },
  kanban(g, w, h) {
    g.fillStyle = "#fdfdfb"; g.fillRect(0, 0, w, h); const cols = ["To do", "Doing", "Done"], C = ["#ffe68a", "#ffc4dd", "#bfe8c8", "#bfe0ff"], r = rand(2);
    cols.forEach((t, i) => { const x = i * w / 3; txt(g, t, x + w / 6, 20, 17, "#2b3138", 800, "center"); g.strokeStyle = "#d0d4d8"; g.lineWidth = 2; g.beginPath(); g.moveTo(x, 34); g.lineTo(x, h); g.stroke();
      for (let k = 0; k < 4 - i; k++) { g.fillStyle = C[(i + k) % 4]; g.save(); g.translate(x + w / 6, 64 + k * 52); g.rotate((r() - 0.5) * 0.15); g.fillRect(-36, -20, 72, 42); g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(-26, -8, 50, 4); g.fillRect(-26, 2, 34, 4); g.restore(); } });
  },
  seal(g, w, h) { g.fillStyle = "#7a5230"; g.fillRect(0, 0, w, h); g.fillStyle = "#d8b45a"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.42, 0, TAU); g.fill(); g.fillStyle = "#7a5230"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.34, 0, TAU); g.fill();
    g.strokeStyle = "#d8b45a"; g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2, h * 0.28); g.lineTo(w / 2, h * 0.7); g.moveTo(w * 0.3, h * 0.38); g.lineTo(w * 0.7, h * 0.38); g.stroke();
    for (const s of [-1, 1]) { g.beginPath(); g.arc(w / 2 + s * w * 0.2, h * 0.52, w * 0.08, 0, PI); g.stroke(); g.beginPath(); g.moveTo(w / 2 + s * w * 0.2, h * 0.38); g.lineTo(w / 2 + s * w * 0.2, h * 0.52); g.stroke(); } },
  scoreboard(g, w, h) { g.fillStyle = "#121417"; g.fillRect(0, 0, w, h); txt(g, "HOME", w * 0.25, h * 0.2, 22, "#ffd166", 800, "center"); txt(g, "AWAY", w * 0.75, h * 0.2, 22, "#ffd166", 800, "center");
    txt(g, "3", w * 0.25, h * 0.6, 70, "#ff5a4f", 800, "center"); txt(g, "2", w * 0.75, h * 0.6, 70, "#ff5a4f", 800, "center"); txt(g, "12:40", w / 2, h * 0.88, 22, "#9fe3ff", 700, "center"); },
  flights(g, w, h) { g.fillStyle = "#0f1a2b"; g.fillRect(0, 0, w, h); txt(g, "DEPARTURES", 12, 18, 16, "#ffd166", 800);
    [["09:10", "Dubai", "On time"], ["10:45", "Paris", "Boarding"], ["12:20", "Cairo", "Delayed"], ["13:05", "Rome", "On time"]].forEach(([t, c, s], i) => { const y = 46 + i * 26; txt(g, t, 12, y, 15, "#e8eef7", 700); txt(g, c, w * 0.32, y, 15, "#e8eef7", 700); txt(g, s, w * 0.66, y, 15, s === "Delayed" ? "#ff7a6b" : "#8fe3a8", 700); }); },
  lesson(g, w, h) { ART.board(g, w, h, 0, { art: g2 => { txt(g2, "Fractions", 24, 34, 26, "#2f6fd6", 800); txt(g2, "1/2 + 1/4 = 3/4", 24, 80, 24, "#2b3138", 700);
    for (const [x, n] of [[w * 0.62, 2], [w * 0.82, 4]]) { g2.fillStyle = "#ffd166"; g2.beginPath(); g2.moveTo(x, 90); g2.arc(x, 90, 40, -PI / 2, -PI / 2 + TAU / n); g2.fill(); g2.strokeStyle = "#2b3138"; g2.lineWidth = 3; g2.beginPath(); g2.arc(x, 90, 40, 0, TAU); g2.stroke(); }
    lines(g2, 24, 130, 3, 26, w * 0.5, "#9aa3ad", 4); } }); },
  posters(g, w, h, _, o) { const C = o.c || ["#e76f51", "#2a9d8f", "#f4a261", "#457b9d"]; g.fillStyle = "rgba(0,0,0,0)"; g.clearRect(0, 0, w, h);
    (o.t || ["ABC", "123", "Rules", "Earth"]).forEach((t, i) => { const x = i * w / 4 + 6, ww = w / 4 - 12; g.fillStyle = "#fffdf7"; g.fillRect(x, 6, ww, h - 12); g.fillStyle = C[i % 4]; g.fillRect(x, 6, ww, h * 0.3);
      txt(g, t, x + ww / 2, 6 + h * 0.15, h * 0.16, "#fff", 800, "center"); g.fillStyle = C[(i + 1) % 4]; g.beginPath(); g.arc(x + ww / 2, h * 0.62, ww * 0.25, 0, TAU); g.fill(); lines(g, x + 8, h * 0.85, 1, 10, ww - 16, "#9aa3ad", 4); }); },
  onair(g, w, h, _, o) { g.fillStyle = o.on ? "#d7263d" : "#5a2a30"; rr(g, 0, 0, w, h, 14); g.fill(); txt(g, "ON AIR", w / 2, h / 2 + 2, h * 0.5, o.on ? "#fff" : "#c99", 800, "center"); },
  weather(g, w, h) { g.fillStyle = "#16282a"; g.fillRect(0, 0, w, h); txt(g, "24°C", 12, h * 0.3, h * 0.28, "#ffd166", 800); txt(g, "Rain 4 mm", 12, h * 0.62, h * 0.14, "#9fe3ff", 700); txt(g, "Wind 12 km/h", 12, h * 0.84, h * 0.14, "#d4f25b", 700); },
  frame(g, w, h, _, o) { g.fillStyle = o.f || "#3b2f26"; g.fillRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.a || "#9fc6ef"); gr.addColorStop(1, o.b || "#f6d86b"); g.fillStyle = gr; g.fillRect(10, 10, w - 20, h - 20);
    g.fillStyle = "rgba(0,0,0,.25)"; g.beginPath(); g.moveTo(10, h - 10); g.lineTo(w * 0.4, h * 0.45); g.lineTo(w * 0.6, h * 0.7); g.lineTo(w * 0.8, h * 0.5); g.lineTo(w - 10, h - 10); g.fill(); },
});
// a screen with a frame (body) and a picture that shows its own light
const scr = (k, c, w, h, t, x, y, z, ry = 0, col = "#20252c") => k.at(x, y, z, ry, q => { q.box(w + 0.05, h + 0.05, 0.04, col, 0, 0, 0); c.plane(w, h, t, 0, h / 2 + 0.025, 0.022, 0, 0, q, true); });
// a picture hanging on a wall (y is the centre)
const pic = (c, w, h, t, x, y, z, ry = 0, k = null) => c.plane(w, h, t, x, y, z, ry, 0, k);
const onLeft = (k, z, y, fn) => k.at(X0 + 0.02, y, z, PI / 2, fn);

Object.assign(ROOMS, {
  engineering: {
    name: "Workshop",
    shell: { wall: "#ebe6dc", band: "#d9d1c1", bandH: 1.1, floor: { kind: "concrete", a: "#b9b6ae", b: "#a9a59c" }, floorRep: [2, 1], out: "site", win: { x: 1.4, w: 2.6 }, door: { z: 1.0, c: "#7d8a94" }, base: "#55504a" },
    mentor: { x: 2.2, z: 0.95, ry: -0.15 },
    decor(k, c) {
      for (let i = 0; i < 9; i++) k.box(0.32, 0.012, 0.32, i % 2 ? "#f2c230" : "#2b2b2b", -5.3 + i * 0.34, 0.003, 1.85, 0, 0, 0); // hazard stripe at the door
      k.box(2.0, 1.0, 0.03, "#c9a27a", -3.4, 1.15, Z0 + 0.03); // pegboard with tools
      for (let i = 0; i < 7; i++) { const x = -4.2 + i * 0.27; k.box(0.04, 0.32 + (i % 3) * 0.08, 0.04, i % 2 ? "#d64545" : INK, x, 1.45, Z0 + 0.07); k.box(0.1, 0.06, 0.05, METAL, x, 1.75 + (i % 3) * 0.08, Z0 + 0.07); }
      k.at(4.6, 0, 1.2, 0, kk => { kk.cyl(0.11, 0.11, 0.5, "#d64545", 0, 0, 0, 10); kk.cyl(0.03, 0.03, 0.12, INK, 0, 0.5, 0, 6); }); // extinguisher
      k.at(-0.6, 0, 1.6, 0.3, kk => { F.crate(kk, 0.6, 0.45, 0.5); F.crate(kk, 0.4, 0.3, 0.35, "#b5874f"); kk.at(0, 0.45, 0, 0.4, q => F.crate(q, 0.42, 0.3, 0.38, "#d8b07a")); });
      pic(c, 1.0, 0.3, c.tex(260, 78, ART.sign, { text: "SAFETY FIRST", bg: "#f2c230", fg: "#2b2b2b" }), 3.8, 2.0, Z0 + 0.02);
      k.at(-4.3, 2.05, Z0 + 0.03, 0, kk => F.clock(kk));
    },
    props: [
      { n: "workbench", kw: "tool:2 vice:3 cut:3 drill:3 metal:2 weld:3 part:2 build:2 saw:3 shape:2",
        b(k) { k.at(-3.4, 0, -1.55, 0, kk => { kk.box(2.0, 0.08, 0.75, "#b07d52", 0, 0.82, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) kk.box(0.07, 0.82, 0.07, "#5d6670", sx * 0.92, 0, sz * 0.3); kk.box(1.9, 0.04, 0.6, "#5d6670", 0, 0.2, 0);
          kk.box(0.24, 0.18, 0.22, "#2f6fd6", 0.75, 0.9, 0.2); kk.box(0.06, 0.1, 0.3, METAL, 0.75, 0.94, 0.38); kk.rod([0.75, 0.98, 0.55], [0.75, 0.98, 0.62], 0.012, METAL);
          kk.box(0.4, 0.05, 0.12, "#c9a27a", -0.3, 0.9, 0.1); kk.box(0.18, 0.12, 0.1, "#f2c230", 0.2, 0.9, -0.1); kk.cyl(0.05, 0.05, 0.08, INK, -0.7, 0.9, 0.1, 8); }); } },
      { n: "bridge", kw: "bridge:3 load:3 beam:3 span:3 truss:3 weight:2 force:2 strong:2 length:2 test:1",
        b(k) { k.at(-0.9, 0, 0.05, 0.1, kk => { F.desk(kk, 1.9, 0.8, 0.72, "#e6dccb"); const y = 0.72;
          for (const sx of [-1, 1]) kk.box(0.3, 0.22, 0.5, "#9aa3ad", sx * 0.7, y, 0); kk.box(1.5, 0.04, 0.34, "#7d8a94", 0, y + 0.22, 0);
          for (const sz of [-0.15, 0.15]) { for (let i = 0; i < 6; i++) { const x = -0.6 + i * 0.24; kk.rod([x, y + 0.26, sz], [x + 0.12, y + 0.48, sz], 0.012, "#c2761d"); kk.rod([x + 0.12, y + 0.48, sz], [x + 0.24, y + 0.26, sz], 0.012, "#c2761d"); } kk.rod([-0.48, y + 0.48, sz], [0.6, y + 0.48, sz], 0.014, "#c2761d"); }
          kk.box(0.18, 0.08, 0.12, "#d64545", 0.1, y + 0.26, 0); kk.box(0.2, 0.1, 0.16, "#5d6670", -0.25, y + 0.26, 0, 0); }); } },
      { n: "blueprint", kw: "plan:3 drawing:3 blueprint:3 design:2 measure:3 size:2 angle:2 scale:3 length:1 cost:1 rule:1",
        b(k, c) { k.at(3.6, 0, -0.2, -0.5, kk => { for (const sx of [-1, 1]) kk.rod([sx * 0.5, 0, 0.3], [sx * 0.45, 0.85, 0], 0.025, "#5d6670"); kk.rod([-0.5, 0.3, 0.2], [0.5, 0.3, 0.2], 0.02, "#5d6670");
          kk.at(0, 0.9, 0, 0, q => { q.add(new THREE.BoxGeometry(1.3, 0.04, 0.9), "#e6dccb", tm(0, 0, 0, 0, 0.35)); c.plane(1.2, 0.8, c.tex(320, 220, ART.blueprint), 0, 0.03, 0, 0, -PI / 2 + 0.35, q); q.add(new THREE.BoxGeometry(0.4, 0.02, 0.04), "#f2c230", tm(0.2, 0.06, 0.2, 0.3, 0.35)); }); }); return { anchor: [3.6, 1.45, -0.2] }; } },
      { n: "hardhats", kw: "safety:3 helmet:3 rule:2 rules:2 risk:3 hazard:3 protect:3 worker:2 danger:3 wind:2",
        b(k, c) { onLeft(k, -0.55, 0, kk => { kk.box(1.1, 0.04, 0.32, "#8a6242", 0, 1.3, 0.16); kk.box(1.1, 0.04, 0.32, "#8a6242", 0, 0.9, 0.16);
          for (let i = 0; i < 3; i++) { kk.add(new THREE.SphereGeometry(0.13, 10, 6, 0, TAU, 0, PI / 2), ["#f2c230", "#ffffff", "#f08a24"][i], tm(-0.35 + i * 0.35, 1.34, 0.17)); kk.cyl(0.17, 0.17, 0.02, ["#f2c230", "#ffffff", "#f08a24"][i], -0.35 + i * 0.35, 1.34, 0.19, 12); }
          for (let i = 0; i < 2; i++) kk.box(0.34, 0.5, 0.06, "#e8eb6a", -0.2 + i * 0.4, 0.35, 0.06, 0, 0, 0.05); }); return { anchor: [X0 + 0.2, 1.65, -0.55] }; } },
      { n: "robot arm", kw: "robot:3 motor:3 machine:3 power:2 electric:3 control:2 speed:2 sensor:3 automat:3 arm:3",
        b(k) { k.at(1.0, 0, -1.25, 0, kk => { kk.box(0.7, 0.5, 0.6, "#5d6670", 0, 0, 0); kk.cyl(0.2, 0.24, 0.2, "#f08a24", 0, 0.5, 0, 12); kk.ball(0.13, INK, 0, 0.75, 0, 10, 8);
          kk.rod([0, 0.75, 0], [0.25, 1.35, 0.1], 0.07, "#f08a24"); kk.ball(0.1, INK, 0.25, 1.35, 0.1, 8, 6); kk.rod([0.25, 1.35, 0.1], [0.65, 1.2, 0.3], 0.055, "#f08a24");
          kk.box(0.1, 0.12, 0.08, INK, 0.68, 1.08, 0.32); kk.box(0.03, 0.12, 0.03, METAL, 0.64, 0.98, 0.32); kk.box(0.03, 0.12, 0.03, METAL, 0.72, 0.98, 0.32); kk.box(0.06, 0.06, 0.02, "#3ef08a", 0.2, 0.32, 0.31); }); } },
      { n: "toolbox", kw: "fix:3 repair:3 screw:3 bolt:3 tool:3 spanner:3 hammer:3 cost:2 price:2 part:1",
        b(k) { k.at(-2.2, 0, 1.05, 0.4, kk => { kk.box(0.62, 0.3, 0.32, "#d64545", 0, 0, 0); kk.box(0.62, 0.08, 0.32, "#b83a3a", 0, 0.3, 0); kk.rod([-0.15, 0.42, 0], [0.15, 0.42, 0], 0.02, INK); kk.rod([-0.15, 0.38, 0], [-0.15, 0.42, 0], 0.02, INK); kk.rod([0.15, 0.38, 0], [0.15, 0.42, 0], 0.02, INK);
          kk.box(0.3, 0.03, 0.06, METAL, 0.45, 0.0, 0.1, 0.5); kk.box(0.07, 0.05, 0.12, INK, 0.5, 0.0, -0.15); kk.cyl(0.015, 0.015, 0.22, "#f2c230", 0.4, 0.02, -0.25, 6, 0, PI / 2); }); } },
      { n: "materials", kw: "steel:3 wood:3 material:3 concrete:3 brick:3 iron:3 plastic:3 timber:3 glass:2 cheap:2",
        b(k) { k.at(4.65, 0, -1.4, 0, kk => { for (const y of [0.05, 0.7, 1.35]) kk.box(1.0, 0.05, 0.7, "#5d6670", 0, y, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) kk.box(0.05, 1.45, 0.05, "#5d6670", sx * 0.47, 0, sz * 0.32);
          for (let i = 0; i < 4; i++) kk.box(0.95, 0.07, 0.09, "#d8b07a", 0, 0.1 + (i % 2) * 0.07, -0.25 + i * 0.12); for (let i = 0; i < 3; i++) kk.box(0.95, 0.08, 0.08, "#9aa3ad", 0, 0.75 + (i % 2) * 0.08, -0.2 + i * 0.16, 0, 0, 0);
          for (let i = 0; i < 6; i++) kk.box(0.22, 0.1, 0.11, "#b5553c", -0.3 + (i % 3) * 0.24, 1.4 + ((i / 3) | 0) * 0.1, 0.1); }); } },
    ],
  },
  computing: {
    name: "Dev studio",
    shell: { wall: "#e9edf3", band: "#d6dde8", bandH: 0, floor: { kind: "carpet", a: "#5d6b82", b: "#4f5c72" }, floorRep: [3, 1.5], out: "city", win: { x: 1.3, w: 2.6 }, door: { z: 1.1, c: "#c9d2dd" }, base: "#3d4452" },
    mentor: { x: 3.3, z: 0.95, ry: -0.2 },
    lamps: [[-2.9, 2.15, Z0], [3.9, 2.15, Z0]],
    decor(k, c) {
      onLeft(k, -0.6, 1.4, kk => pic(c, 1.5, 0.95, c.tex(300, 220, ART.kanban), 0, 0, 0.01, 0, kk));
      k.at(4.75, 0, 1.3, 0, kk => F.tallPlant(kk, 1.0)); k.at(-0.5, 0, 1.55, 0, kk => F.rug(kk, 2.2, 1.0, "#2f6fd6", "#4f86e0"));
      k.rod([-4.0, 0.02, -1.0], [-4.0, 0.02, 1.0], 0.02, INK); pic(c, 0.5, 0.35, c.tex(128, 90, ART.frame, { a: "#6c8cff", b: "#f28fb1" }), -1.0, 2.0, Z0 + 0.02);
    },
    props: [
      { n: "code desk", kw: "code:3 line:3 bug:3 program:3 function:3 loop:3 variable:3 error:2 software:3 fix:2 output:2",
        b(k, c) { k.at(-2.7, 0, -1.45, 0, kk => { F.desk(kk, 2.1, 0.75, 0.75, "#eef1f5", "#9aa3ad");
          for (const [x, s] of [[-0.45, 1], [0.45, 2]]) kk.at(x, 0.75, -0.1, -x * 0.25, q => { F.monitor(q, 0.66, 0.4); c.plane(0.64, 0.38, c.tex(256, 160, ART.code, { seed: s, mark: s === 1 }), 0, 0.375, 0.017, 0, 0, q, true); });
          kk.box(0.5, 0.02, 0.16, "#2b3138", 0, 0.75, 0.18); kk.box(0.07, 0.02, 0.1, "#2b3138", 0.35, 0.75, 0.2); kk.at(0.85, 0.75, 0.15, 0, q => F.mug(q, "#2f6fd6")); kk.at(0, 0, 0.65, PI + 0.3, q => F.office(q, "#2f3a46")); }); return { anchor: [-2.7, 1.62, -1.5] }; } },
      { n: "server rack", kw: "server:3 data:2 storage:3 load:3 cloud:3 database:3 traffic:2 backup:3 speed:2 memory:3 slow:2",
        b(k, c) { k.at(4.7, 0, -1.4, -0.35, kk => { kk.box(0.7, 2.0, 0.7, "#2b3138", 0, 0, 0);
          const t = c.tex(64, 160, (g, w, h, tt) => { g.fillStyle = "#1a1e24"; g.fillRect(0, 0, w, h); for (let i = 0; i < 10; i++) { g.fillStyle = "#3a414b"; g.fillRect(4, 4 + i * 15.5, w - 8, 12); for (let j = 0; j < 3; j++) { const on = Math.sin(tt * (3 + i + j * 2) + i * j) > 0; g.fillStyle = on ? (j === 2 ? "#ffb454" : "#3ef08a") : "#24402e"; g.fillRect(w - 14 - j * 9, 8 + i * 15.5, 5, 4); } } });
          c.plane(0.6, 1.85, t, 0, 1.0, 0.352, 0, 0, kk, true); let last = -1; c.tick(tt => { if (Math.abs(tt - last) > 0.15) { last = tt; t.redraw(tt); } }); }); } },
      { n: "flowchart", kw: "flow:3 chart:2 flowchart:3 step:3 diagram:3 logic:3 algorithm:3 idea:2 plan:2 design:1",
        b(k, c) { k.at(-0.3, 0.95, Z0 + 0.04, 0, kk => { kk.box(1.6, 1.05, 0.04, "#c9ced3", 0, 0, 0); pic(c, 1.52, 0.97, c.tex(320, 240, ART.flow), 0, 0.525, 0.025, 0, kk); kk.box(1.4, 0.04, 0.08, "#9aa3ad", 0, -0.02, 0.04); }); return { anchor: [-0.3, 2.08, Z0 + 0.1] }; } },
      { n: "robot", kw: "robot:3 test:3 sensor:3 move:2 ai:3 machine:2 battery:3 motor:2",
        b(k) { k.at(0.6, 0, 0.55, -0.4, kk => { F.desk(kk, 0.7, 0.55, 0.5, "#eef1f5", "#9aa3ad"); const y = 0.5;
          kk.box(0.3, 0.26, 0.24, "#f2f4f7", 0, y + 0.06, 0); kk.box(0.26, 0.2, 0.2, "#2f6fd6", 0, y + 0.33, 0); for (const sx of [-1, 1]) { kk.ball(0.035, "#9fe3ff", sx * 0.06, y + 0.43, 0.1, 8, 6); kk.cyl(0.06, 0.06, 0.04, INK, sx * 0.17, y, 0, 10, 0, 0, PI / 2); }
          kk.rod([0, y + 0.53, 0], [0, y + 0.64, 0], 0.01, INK); kk.ball(0.03, "#d64545", 0, y + 0.66, 0, 6, 4); }); } },
      { n: "router", kw: "wifi:3 wi:3 network:3 internet:3 signal:3 router:3 connect:3 online:2 password:3 security:3 hack:3",
        b(k) { k.at(3.2, 0, -1.65, 0, kk => { F.desk(kk, 0.6, 0.45, 0.9, "#eef1f5", "#9aa3ad"); kk.box(0.34, 0.06, 0.2, "#2b3138", 0, 0.9, 0); for (const x of [-0.12, 0.12]) kk.rod([x, 0.96, -0.08], [x * 1.4, 1.22, -0.1], 0.012, "#2b3138");
          for (let i = 0; i < 4; i++) kk.box(0.025, 0.015, 0.01, "#3ef08a", -0.09 + i * 0.06, 0.93, 0.1); for (const s of [1, 2]) kk.add(new THREE.TorusGeometry(0.06 * s, 0.008, 4, 10, PI / 2), "#2f6fd6", tm(0, 1.25, -0.1, 0, 0, PI / 4)); }); } },
      { n: "beanbag", kw: "user:3 feedback:3 customer:3 player:3 game:3 fun:2 people:2 friend:2 survey:2",
        b(k) { k.at(-3.6, 0, 1.05, 0.5, kk => { kk.ball(0.45, "#f08a24", 0, 0.28, 0, 12, 8, 1.1, 0.62, 1.1); kk.ball(0.3, "#f6a04a", 0, 0.48, -0.25, 10, 6, 1.1, 0.9, 0.6);
          kk.box(0.2, 0.04, 0.12, "#2b3138", 0.1, 0.5, 0.15, 0.4); kk.ball(0.04, "#2b3138", 0.0, 0.53, 0.15, 6, 4); kk.ball(0.04, "#2b3138", 0.2, 0.53, 0.2, 6, 4); }); } },
      { n: "laptop", kw: "phone:3 mobile:3 web:3 page:3 app:3 screen:2 design:2 test:1 website:3",
        b(k) { k.at(1.3, 0, -1.6, 0, kk => { F.desk(kk, 1.3, 0.6, 1.0, "#c99f74", "#2b3138"); kk.at(-0.2, 1.0, 0, 0, q => F.laptop(q, "#c3c9cf")); kk.box(0.08, 0.15, 0.01, "#2b3138", 0.4, 1.0, 0.1, 0.3, -1.2); kk.at(0.4, 1.0, -0.15, 0, q => F.plant(q, 0.45)); }); } },
    ],
  },
  sciences: {
    name: "Laboratory",
    shell: { wall: "#eef4f4", band: "#d5e6e5", bandH: 0.9, floor: { kind: "check", a: "#eef0ee", b: "#d5dbd8" }, floorRep: [3, 1.5], shine: true, out: "hills", win: { x: 1.8, w: 2.4 }, door: { z: 1.15, c: "#9fc6c1" }, base: "#4e5f60" },
    mentor: { x: 3.1, z: 0.85, ry: -0.2 },
    lamps: [[-3.1, 2.15, Z0], [4.2, 2.15, Z0]],
    decor(k, c) {
      onLeft(k, 0.1, 0, kk => { for (let i = 0; i < 2; i++) { kk.box(0.05, 0.05, 0.12, METAL, -0.2 + i * 0.4, 1.7, 0.06); kk.box(0.38, 0.85, 0.1, WHITE, -0.2 + i * 0.4, 0.95, 0.12); kk.box(0.06, 0.85, 0.11, "#2a9d8f", -0.2 + i * 0.4, 0.95, 0.13); } });
      for (const x of [-3.4, -1.6]) k.at(x, 0, -0.55, 0, kk => F.stool(kk, "#2a9d8f", 0.66));
      k.box(0.42, 0.42, 0.06, "#d64545", 4.9, 1.2, Z0 + 0.04); k.box(0.3, 0.3, 0.07, WHITE, 4.9, 1.26, Z0 + 0.045);
    },
    props: [
      { n: "glassware", kw: "liquid:3 mix:3 chemical:3 solution:3 acid:3 flask:3 react:3 heat:2 colour:2 color:2 temperature:2 water:2 test:1",
        b(k) { k.at(-2.5, 0, -1.6, 0, kk => { kk.box(2.4, 0.8, 0.7, "#f2f4f5", 0, 0, 0); kk.box(2.44, 0.06, 0.74, "#2b3138", 0, 0.8, 0); for (let i = 0; i < 4; i++) kk.box(0.5, 0.6, 0.01, "#e3e8ea", -0.9 + i * 0.6, 0.12, 0.355);
          const y = 0.86; kk.add(new THREE.ConeGeometry(0.11, 0.22, 12), "#bfe8ff", tm(-0.8, y + 0.11, 0)); kk.cyl(0.03, 0.03, 0.1, "#bfe8ff", -0.8, y + 0.2, 0, 8); kk.add(new THREE.ConeGeometry(0.08, 0.1, 12), "#5fd3a0", tm(-0.8, y + 0.05, 0));
          kk.cyl(0.08, 0.08, 0.2, "#e6f4fa", -0.4, y, 0.05, 12); kk.cyl(0.075, 0.075, 0.1, "#f28fb1", -0.4, y, 0.05, 12);
          kk.box(0.4, 0.04, 0.12, "#8a6242", 0.15, y + 0.1, 0); for (let i = 0; i < 5; i++) kk.cyl(0.02, 0.02, 0.2, ["#ffd166", "#6cc3e3", "#f28fb1", "#8fd3a8", "#ffffff"][i], -0.0 + i * 0.075, y + 0.04, 0, 6);
          kk.cyl(0.05, 0.07, 0.04, INK, 0.65, y, 0, 10); kk.cyl(0.015, 0.015, 0.18, METAL, 0.65, y + 0.04, 0, 6); kk.add(new THREE.ConeGeometry(0.04, 0.1, 8), "#6cc3ff", tm(0.65, y + 0.27, 0));
          kk.ball(0.1, "#bfe8ff", 0.95, y + 0.12, -0.05, 10, 8); kk.cyl(0.025, 0.025, 0.16, "#bfe8ff", 0.95, y + 0.2, -0.05, 8); }); return { anchor: [-2.5, 1.4, -1.6] }; } },
      { n: "microscope", kw: "cell:3 microscope:3 bacteria:3 sample:2 tiny:3 slide:3 germ:3 look:2 virus:3 blood:2 small:2",
        b(k) { k.at(-0.4, 0, -1.6, 0, kk => { kk.box(1.0, 0.8, 0.7, "#f2f4f5", 0, 0, 0); kk.box(1.04, 0.06, 0.74, "#2b3138", 0, 0.8, 0); const y = 0.86;
          kk.box(0.24, 0.04, 0.3, "#f2f4f5", 0, y, 0); kk.add(new THREE.BoxGeometry(0.06, 0.34, 0.08), "#f2f4f5", tm(0, y + 0.2, -0.1, 0, 0.2)); kk.box(0.18, 0.02, 0.16, INK, 0, y + 0.12, 0.02);
          kk.cyl(0.04, 0.05, 0.22, "#2a9d8f", 0, y + 0.18, 0.0, 10, 0, -0.5); kk.cyl(0.03, 0.03, 0.08, INK, 0, y + 0.36, -0.1, 8, 0, -0.5); kk.box(0.08, 0.005, 0.03, "#bfe8ff", 0.25, y, 0.15); }); return { anchor: [-0.4, 1.45, -1.6] }; } },
      { n: "fume cupboard", kw: "gas:3 smoke:3 fumes:3 danger:3 safety:3 smell:3 toxic:3 burn:2 fire:3 goggles:3",
        b(k) { onLeft(k, -1.1, 0, kk => { kk.box(1.1, 0.85, 0.7, "#e7ecee", 0, 0, 0.35); kk.box(1.1, 0.06, 0.72, "#2b3138", 0, 0.85, 0.36); kk.box(1.1, 1.25, 0.08, "#e7ecee", 0, 0.9, 0.04);
          for (const sx of [-1, 1]) kk.box(0.06, 1.25, 0.7, "#e7ecee", sx * 0.52, 0.9, 0.35); kk.box(1.1, 0.1, 0.7, "#e7ecee", 0, 2.1, 0.35); kk.box(0.98, 0.7, 0.02, "#cdefff", 0, 1.25, 0.66);
          kk.box(0.98, 0.04, 0.04, "#f2c230", 0, 1.22, 0.68); kk.add(new THREE.ConeGeometry(0.09, 0.2, 10), "#ffe08a", tm(-0.2, 1.01, 0.35)); kk.cyl(0.06, 0.06, 0.16, "#d6eef8", 0.2, 0.91, 0.3, 10); kk.box(0.3, 0.2, 0.02, "#f2c230", 0.3, 0.3, 0.71); }); return { anchor: [X0 + 0.4, 2.3, -1.1] }; } },
      { n: "periodic table", kw: "element:3 atom:3 periodic:3 molecule:3 formula:3 metal:2 chemistry:3 symbol:3 compound:3",
        b(k, c) { k.at(-2.5, 1.65, Z0 + 0.03, 0, kk => { kk.box(1.5, 0.82, 0.02, "#8a6242", 0, -0.41, 0); pic(c, 1.44, 0.76, c.tex(384, 210, ART.periodic), 0, 0, 0.015, 0, kk); }); return { anchor: [-2.5, 2.15, Z0 + 0.1] }; } },
      { n: "telescope", kw: "star:3 space:3 planet:3 moon:3 sky:3 light:2 distance:3 orbit:3 sun:2 galaxy:3",
        b(k) { k.at(1.8, 0, -1.0, 0, kk => { for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + 0.5; kk.rod([Math.sin(a) * 0.35, 0, Math.cos(a) * 0.35], [0, 0.95, 0], 0.02, "#2b3138"); }
          kk.ball(0.06, INK, 0, 0.98, 0, 8, 6); kk.cyl(0.07, 0.09, 0.95, WHITE, 0, 0.9, 0, 12, 0.4, -1.1); kk.cyl(0.1, 0.1, 0.1, "#2a9d8f", 0.0, 1.3, -0.35, 12, 0.4, -1.1); kk.cyl(0.025, 0.025, 0.1, INK, 0.0, 0.88, 0.35, 8); }); } },
      { n: "plants", kw: "plant:3 seed:3 leaf:3 grow:3 soil:3 root:3 height:2 sun:2 sunlight:3 light:2 water:2 growth:3",
        b(k) { k.at(4.25, 0, -1.5, 0, kk => { F.desk(kk, 1.4, 0.6, 0.8, "#e6dccb", "#9aa3ad"); for (let i = 0; i < 5; i++) kk.at(-0.5 + i * 0.25, 0.8, 0.05 * (i % 2), 0, q => F.plant(q, 0.35 + (i % 3) * 0.12, "#c46d4a", "#62b04f"));
          for (const sx of [-1, 1]) kk.rod([sx * 0.6, 0.8, -0.25], [sx * 0.6, 1.5, -0.25], 0.015, METAL); kk.box(1.3, 0.05, 0.14, "#f4f4f2", 0, 1.5, -0.2); kk.box(1.2, 0.02, 0.1, "#f7b7ff", 0, 1.48, -0.18); }); } },
      { n: "pendulum", kw: "pendulum:3 swing:3 string:3 weight:3 time:3 length:2 angle:3 starting:2 force:2 speed:2 gravity:3 same:1",
        b(k, c) { k.at(-2.0, 0, 0.75, 0.2, kk => { F.desk(kk, 1.1, 0.6, 0.72, "#e6dccb", "#9aa3ad"); const y = 0.72; kk.box(0.3, 0.03, 0.2, "#2b3138", -0.3, y, 0); kk.rod([-0.3, y, 0], [-0.3, y + 0.75, 0], 0.015, METAL); kk.rod([-0.3, y + 0.75, 0], [0.1, y + 0.75, 0], 0.012, METAL);
          const sw = new THREE.Group(), sk = new Kit(); sk.rod([0, 0, 0], [0, -0.5, 0], 0.004, "#2b3138"); sk.ball(0.05, "#f2c230", 0, -0.52, 0, 10, 8);
          const m = new THREE.Mesh(sk.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.2 })); m.castShadow = true; sw.add(m); sw.position.set(0.1, y + 0.75, 0); if (kk.M) sw.applyMatrix4(kk.M); c.cur.add(sw);
          c.tick(t => { m.rotation.z = Math.sin(t * 2.6) * 0.42; }); kk.box(0.12, 0.08, 0.08, "#2a9d8f", 0.4, y, 0.15); }); return { anchor: [-1.95, 1.62, 0.78] }; } },
    ],
  },
  business: {
    name: "Meeting room",
    shell: { wall: "#f2eee7", band: "#e2d9ca", bandH: 0, floor: { kind: "parquet", a: "#c8a27a", b: "#a9825a" }, out: "city", win: { x: 1.0, w: 2.4 }, door: { z: 1.2, c: "#8a6242" }, base: "#4a3f52" },
    mentor: { x: 1.9, z: 1.0, ry: -0.1 },
    lamps: [[3.5, 2.15, Z0], [X0, 2.15, 0.2]],
    decor(k, c) {
      k.at(-1.0, 0, 0.1, 0, kk => F.rug(kk, 4.0, 2.4, "#c7bfd8", "#d8d1e6"));
      k.at(-4.9, 0, -1.6, 0, kk => F.tallPlant(kk, 1.15)); k.at(-4.3, 2.05, Z0 + 0.03, 0, kk => F.clock(kk, "#6a4c93"));
      k.at(4.75, 0, 1.25, 0, kk => { kk.box(0.5, 0.9, 0.45, "#2f3a46", 0, 0, 0); kk.box(0.3, 0.35, 0.3, "#c3c9cf", 0, 0.9, 0); kk.at(0.05, 0.9, 0.12, 0, q => F.mug(q, WHITE)); });
    },
    props: [
      { n: "meeting table", kw: "meeting:3 team:3 report:3 profit:3 decision:3 laptop:3 plan:2 cost:2 idea:1 group:2 partner:3",
        b(k) { k.at(-1.0, 0, 0.1, 0, kk => { kk.box(2.6, 0.06, 1.1, "#5b4636", 0, 0.72, 0); for (const sx of [-1, 1]) kk.box(0.12, 0.72, 0.8, "#3b2f26", sx * 1.0, 0, 0);
          for (const [x, z, r] of [[-0.8, -0.85, 0], [0, -0.85, 0], [0.8, -0.85, 0], [-0.8, 0.85, PI], [0, 0.85, PI], [0.8, 0.85, PI], [1.65, 0, PI / 2], [-1.65, 0, -PI / 2]]) kk.at(x, 0, z, r, q => F.office(q, "#3b3346"));
          kk.at(-0.2, 0.78, -0.2, 0.3, q => F.laptop(q, "#c3c9cf")); F.paper(kk, 0.6, 0.785, 0.15, "#fffdf6", 0.2); kk.cyl(0.07, 0.07, 0.006, "#6a4c93", 0.6, 0.79, 0.12, 14); kk.box(0.035, 0.008, 0.07, "#f2c14e", 0.62, 0.79, 0.1, 0.5); kk.at(-0.9, 0.78, 0.25, 0, q => F.mug(q, WHITE)); }); return { anchor: [-1.0, 1.2, 0.1] }; } },
      { n: "wall screen", kw: "sales:3 chart:3 graph:3 month:3 growth:3 trend:3 data:3 revenue:3 number:2 monthly:3 profit:2",
        b(k, c) { scr(k, c, 1.7, 0.95, c.tex(384, 216, ART.bars, {}), -2.0, 1.0, Z0 + 0.04); k.box(1.0, 0.45, 0.35, "#2f3a46", -2.0, 0, Z0 + 0.2); return { anchor: [-2.0, 2.1, Z0 + 0.1] }; } },
      { n: "whiteboard", kw: "idea:3 strategy:3 swot:3 goal:3 target:3 brainstorm:3 step:2 plan:2 marketing:3 advert:2",
        b(k, c) { onLeft(k, -0.65, 0.85, kk => { kk.box(1.35, 0.95, 0.04, "#c9ced3", 0, 0, 0); pic(c, 1.28, 0.88, c.tex(300, 210, ART.board, { art: g => { for (const [x, y, t, col] of [[75, 60, "S", "#3e9b4f"], [225, 60, "W", "#d64545"], [75, 150, "O", "#2f6fd6"], [225, 150, "T", "#f2a516"]]) { txt(g, t, x, y, 44, col, 800, "center"); } g.strokeStyle = "#454c55"; g.lineWidth = 4; g.beginPath(); g.moveTo(150, 20); g.lineTo(150, 190); g.moveTo(20, 105); g.lineTo(280, 105); g.stroke(); } }), 0, 0.475, 0.025, 0, kk); }); return { anchor: [X0 + 0.15, 1.95, -0.65] }; } },
      { n: "product shelf", kw: "product:3 box:3 stock:3 package:3 brand:3 item:2 order:3 price:2 store:3 shop:2",
        b(k, c) { k.at(4.55, 0, -1.6, 0, kk => F.shelf(kk, 1.5, 1.8, 0.45, "#f4f4f2", 3, c.rnd, (q, y, gap, i) => { for (let j = 0; j < 4; j++) q.box(0.28, gap * (0.6 + (j % 2) * 0.25), 0.3, ["#6a4c93", "#f2c14e", "#e76f51", "#2a9d8f", "#4f81bd"][(i + j) % 5], -0.52 + j * 0.35, y, 0); })); } },
      { n: "till", kw: "cash:3 till:3 coin:3 money:3 pay:3 price:3 sell:2 budget:3 cost:3 tax:3 dollar:3 spend:3 cheap:2",
        b(k) { k.at(3.2, 0, 0.55, -0.4, kk => { kk.box(1.0, 0.85, 0.5, "#6a4c93", 0, 0, 0); kk.box(1.05, 0.05, 0.55, "#efe8f6", 0, 0.85, 0); kk.box(0.4, 0.14, 0.32, "#2f3a46", 0, 0.9, 0); kk.add(new THREE.BoxGeometry(0.36, 0.16, 0.2), "#3b4452", tm(0, 1.08, -0.06, 0, -0.5)); kk.box(0.3, 0.1, 0.02, "#9fe3ff", 0, 1.1, -0.01, 0, -0.5);
          for (let i = 0; i < 6; i++) kk.cyl(0.04, 0.04, 0.012 * (1 + (i % 3)), "#d8b45a", -0.35 + (i % 3) * 0.1, 0.9, 0.12 + ((i / 3) | 0) * 0.1, 10); kk.box(0.16, 0.005, 0.08, "#8fd3a8", 0.33, 0.9, 0.12, 0.3); }); } },
      { n: "calendar", kw: "date:3 day:3 deadline:3 launch:3 week:3 time:3 schedule:3 calendar:3 month:2 when:3",
        b(k, c) { k.at(3.15, 1.5, Z0 + 0.03, 0, kk => { kk.box(0.72, 0.85, 0.02, "#d0c8d8", 0, -0.425, 0); pic(c, 0.68, 0.8, c.tex(210, 240, ART.calendar, { a: "#6a4c93" }), 0, 0, 0.015, 0, kk); }); return { anchor: [3.15, 2.0, Z0 + 0.1] }; } },
      { n: "printer", kw: "survey:3 customer:3 feedback:3 form:3 contract:3 document:3 print:3 flyer:3 poster:2 paper:2",
        b(k) { k.at(-4.6, 0, 0.0, PI / 2, kk => { kk.box(0.8, 0.7, 0.5, "#e2d9ca", 0, 0, 0); kk.box(0.6, 0.3, 0.42, "#f4f4f2", 0, 0.7, 0); kk.box(0.4, 0.02, 0.3, WHITE, 0, 0.85, 0.15, 0, 0.2); kk.box(0.1, 0.03, 0.06, "#3ef08a", 0.2, 1.0, 0.0); F.paper(kk, -0.1, 1.01, -0.05); }); } },
    ],
  },
  design: {
    name: "Design studio",
    shell: { wall: "#f6f1ec", band: "#efe3d8", bandH: 0, floor: { kind: "wood", a: "#e6cfae", b: "#d6b98f" }, out: "city", win: { x: 0.6, w: 2.6, h: 1.45, y: 0.8 }, door: { z: 1.2, c: "#e0559b" }, base: "#5a4650" },
    mentor: { x: 1.3, z: 0.95, ry: 0 },
    lamps: [[-3.0, 2.15, Z0], [3.2, 2.15, Z0]],
    decor(k, c) {
      k.at(-0.4, 0, 0.35, 0, kk => F.rug(kk, 2.6, 1.6, "#f3d6e4", "#f8e6ef"));
      k.at(2.4, 0, -1.6, 0, kk => F.tallPlant(kk, 1.0)); k.at(-1.0, 0, -1.7, 0, kk => { for (let i = 0; i < 4; i++) kk.cyl(0.05, 0.05, 0.9, ["#ffffff", "#f6d86b", "#9fc6ef", "#f3d6e4"][i], i * 0.12, 0, (i % 2) * 0.1, 8); kk.cyl(0.2, 0.2, 0.35, "#c99f74", 0.18, 0, 0.05, 12); });
      pic(c, 0.55, 0.4, c.tex(140, 100, ART.frame, { a: "#e0559b", b: "#ffd966", f: "#ffffff" }), 4.4, 1.65, Z0 + 0.02);
    },
    props: [
      { n: "drafting table", kw: "sketch:3 draw:3 drawing:3 pencil:3 idea:2 line:2 floor:2 plan:2 hand:2",
        b(k, c) { k.at(-3.4, 0, -1.0, 0.35, kk => { for (const sx of [-1, 1]) kk.rod([sx * 0.55, 0, 0.3], [sx * 0.5, 0.9, -0.05], 0.025, "#2b3138"); kk.rod([-0.55, 0.35, 0.2], [0.55, 0.35, 0.2], 0.02, "#2b3138");
          kk.at(0, 0.95, 0, 0, q => { q.add(new THREE.BoxGeometry(1.4, 0.04, 0.95), "#f4f4f2", tm(0, 0, 0, 0, 0.45)); c.plane(1.0, 0.7, c.tex(256, 180, ART.board, { art: g => { g.strokeStyle = "#454c55"; g.lineWidth = 3; g.strokeRect(40, 30, 170, 110); g.beginPath(); g.moveTo(40, 30); g.lineTo(125, -10); g.lineTo(210, 30); g.stroke(); g.strokeRect(70, 80, 40, 60); g.strokeRect(140, 60, 45, 35); } }), 0.05, 0.03, 0, 0, -PI / 2 + 0.45, q); });
          kk.rod([0.6, 0.95, -0.2], [0.7, 1.5, -0.3], 0.015, "#e0559b"); kk.cyl(0.05, 0.1, 0.1, "#e0559b", 0.62, 1.4, -0.2, 10); kk.at(0, 0, 0.75, PI, q => F.stool(q, "#e0559b", 0.7)); }); return { anchor: [-3.35, 1.55, -1.0] }; } },
      { n: "model", kw: "model:3 building:3 house:3 tower:3 scale:3 shape:3 roof:3 room:2 space:2 3d:2 city:3",
        b(k) { k.at(-0.4, 0, 0.3, 0.15, kk => { F.desk(kk, 1.5, 0.9, 0.72, "#f4f4f2", "#2b3138"); const y = 0.72; kk.box(1.2, 0.03, 0.7, "#cfe3c0", 0, y, 0);
          kk.box(0.3, 0.45, 0.3, WHITE, -0.35, y + 0.03, -0.1); kk.box(0.22, 0.25, 0.4, WHITE, 0.05, y + 0.03, 0.05); kk.add(new THREE.ConeGeometry(0.22, 0.18, 4), WHITE, tm(0.05, y + 0.37, 0.05, PI / 4, 0, 0, 1, 1, 1.3));
          kk.box(0.18, 0.7, 0.18, "#f1ece6", 0.38, y + 0.03, -0.12); for (let i = 0; i < 4; i++) kk.ball(0.05, "#7cbf62", -0.5 + i * 0.3, y + 0.1, 0.27, 6, 4); kk.box(0.6, 0.004, 0.08, "#c9ced3", 0.1, y + 0.03, 0.25); }); } },
      { n: "mood board", kw: "colour:3 color:3 palette:3 mood:3 style:3 inspir:3 theme:3 feeling:2 photo:2 brand:2",
        b(k, c) { k.at(-1.6, 1.55, Z0 + 0.03, 0, kk => { kk.box(1.4, 0.92, 0.03, "#8a6242", 0, -0.46, 0); pic(c, 1.32, 0.84, c.tex(330, 210, ART.mood), 0, 0, 0.02, 0, kk); }); return { anchor: [-1.6, 2.1, Z0 + 0.1] }; } },
      { n: "samples", kw: "material:3 wood:3 fabric:3 texture:3 stone:3 sample:3 glass:3 metal:3 surface:3 tile:3",
        b(k) { onLeft(k, -0.1, 0, kk => { kk.box(1.0, 1.4, 0.35, "#f4f4f2", 0, 0, 0.18); for (let r = 0; r < 4; r++) for (let j = 0; j < 4; j++) kk.box(0.2, 0.22, 0.03, ["#c99f74", "#9aa3ad", "#e0559b", "#7cbf62", "#f2c14e", "#4f81bd", "#b5553c", "#e8e2d4"][(r * 4 + j) % 8], -0.36 + j * 0.24, 0.12 + r * 0.32, 0.37, 0, 0.1 * ((j % 2) - 0.5)); }); return { anchor: [X0 + 0.25, 1.55, -0.1] }; } },
      { n: "big screen", kw: "screen:3 digital:3 computer:3 3d:3 render:3 tablet:3 logo:3 font:3 layout:3 app:2 web:2 website:3",
        b(k, c) { k.at(3.2, 0, -1.35, -0.25, kk => { F.desk(kk, 1.6, 0.7, 0.75, "#f4f4f2", "#2b3138"); kk.at(0, 0.75, -0.12, 0, q => { F.monitor(q, 1.0, 0.58); c.plane(0.98, 0.56, c.tex(320, 184, ART.plan), 0, 0.465, 0.017, 0, 0, q, true); });
          kk.box(0.32, 0.015, 0.22, "#2b3138", -0.3, 0.75, 0.15, 0.2); kk.rod([-0.2, 0.77, 0.12], [-0.05, 0.78, 0.2], 0.008, "#e0559b"); kk.at(0, 0, 0.6, PI, q => F.office(q, "#e0559b")); }); return { anchor: [3.15, 1.75, -1.4] }; } },
      { n: "plotter", kw: "print:3 poster:3 plotter:3 paper:2 size:2 final:2 sign:2 banner:3 printer:3",
        b(k) { k.at(4.6, 0, 0.35, -PI / 2 + 0.2, kk => { for (const sx of [-1, 1]) kk.box(0.06, 0.75, 0.4, "#2b3138", sx * 0.75, 0, 0); kk.box(1.7, 0.4, 0.45, "#e7e9ec", 0, 0.75, 0); kk.box(1.5, 0.06, 0.1, "#2b3138", 0, 1.0, 0.2);
          kk.add(new THREE.BoxGeometry(1.2, 0.005, 0.6), "#fff8f0", tm(0, 0.72, 0.42, 0, 0.9)); kk.box(0.5, 0.004, 0.3, "#e0559b", 0.1, 0.71, 0.45, 0, 0.9); kk.box(0.1, 0.05, 0.03, "#3ef08a", 0.6, 1.0, 0.24); }); } },
      { n: "client chair", kw: "client:3 brief:3 customer:3 user:3 budget:3 feedback:3 people:2 meeting:2 wants:2 need:2",
        b(k) { k.at(-3.5, 0, 1.05, 0.9, kk => { kk.box(0.75, 0.42, 0.7, "#2f3a46", 0, 0.05, 0); kk.box(0.75, 0.55, 0.16, "#2f3a46", 0, 0.42, -0.28); for (const sx of [-1, 1]) kk.box(0.12, 0.25, 0.7, "#252e38", sx * 0.37, 0.42, 0);
          kk.box(0.3, 0.03, 0.22, "#e0559b", 0.05, 0.48, 0.1, 0.3); F.paper(kk, 0.05, 0.5, 0.1, "#fffdf6", 0.3); }); } },
    ],
  },
  arts: {
    name: "Media studio",
    shell: { wall: "#e7e1d8", band: "#3a3440", bandH: 0.25, floor: { kind: "wood", a: "#6f5a4a", b: "#5e4a3c" }, out: "city", win: { x: 3.4, w: 1.9, h: 1.2, y: 1.0 }, door: { z: 1.2, c: "#3a3440" }, base: "#2f2a33", frame: "#3a3440" },
    mentor: { x: 2.7, z: 0.9, ry: -0.35 },
    lamps: [[X0, 2.15, -0.9], [1.9, 2.15, Z0]],
    decor(k, c) {
      pic(c, 0.7, 0.28, c.tex(200, 80, ART.onair, { on: true }), 0.8, 2.2, Z0 + 0.02); c.glow(0.8, 2.2, Z0 + 0.15, 0.9, "#ff4d4d", c.dark ? 0.7 : 0.25);
      for (const [x, a, b] of [[1.75, "#f08a24", "#2b2b2b"], [2.35, "#7c4dff", "#ffd166"]]) pic(c, 0.45, 0.62, c.tex(120, 165, ART.frame, { a, b, f: "#1d1d22" }), x, 1.6, Z0 + 0.02);
      k.at(-0.5, 0, 1.55, 0.2, kk => { kk.box(0.7, 0.45, 0.45, "#2b2b2b", 0, 0, 0); kk.box(0.72, 0.04, 0.47, METAL, 0, 0.2, 0); kk.box(0.5, 0.35, 0.35, "#3a3440", 0.0, 0.45, 0.0, 0.3); });
      k.rod([-1.2, 0.01, 0.8], [1.3, 0.01, 1.3], 0.012, INK); k.rod([1.3, 0.01, 1.3], [3.6, 0.01, -0.9], 0.012, INK);
    },
    props: [
      { n: "camera", kw: "camera:3 shot:3 angle:3 frame:3 film:3 photo:3 zoom:3 lens:3 record:2 video:2 shoot:3",
        b(k) { k.at(1.35, 0, 0.65, -1.15, kk => { for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; kk.rod([Math.sin(a) * 0.32, 0, Math.cos(a) * 0.32], [0, 1.05, 0], 0.018, INK); } kk.cyl(0.05, 0.05, 0.1, INK, 0, 1.05, 0, 8);
          kk.box(0.22, 0.24, 0.42, "#2b2b2b", 0, 1.15, 0); kk.cyl(0.08, 0.09, 0.22, "#1d1d22", 0, 1.27, 0.3, 12, 0, PI / 2); kk.cyl(0.075, 0.075, 0.01, "#6c8cff", 0, 1.27, 0.41, 12, 0, PI / 2); kk.box(0.16, 0.11, 0.02, "#9fe3ff", 0.12, 1.24, -0.12, 0.4); kk.ball(0.025, "#ff4d4d", 0.06, 1.42, 0.15, 6, 4); }); } },
      { n: "lights", kw: "light:3 lighting:3 bright:3 shadow:3 lamp:3 dark:2 mood:1 glow:3",
        b(k, c) { k.at(-0.4, 0, 0.35, 0.9, kk => { for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; kk.rod([Math.sin(a) * 0.3, 0, Math.cos(a) * 0.3], [0, 0.35, 0], 0.015, INK); } kk.cyl(0.018, 0.018, 1.45, INK, 0, 0.3, 0, 6);
          kk.add(new THREE.ConeGeometry(0.42, 0.45, 4, 1, true), "#2b2b2b", tm(0, 1.8, 0.1, PI / 4, -PI / 2 - 0.25)); kk.box(0.56, 0.56, 0.02, "#fff6dc", 0, 1.81, 0.34, 0, -0.25); }); c.glow(-0.1, 1.8, 0.4, 1.6, "#fff1c4", c.dark ? 0.65 : 0.35); } },
      { n: "backdrop", kw: "backdrop:3 background:3 set:3 scene:3 stage:3 green:3 colour:2 color:2 screen:1 actor:2 portrait:2",
        b(k) { k.at(-2.3, 0, -1.35, 0, kk => { const C1 = "#f6b26b"; kk.box(2.6, 1.95, 0.04, C1, 0, 0.35, -0.6); kk.add(new THREE.CylinderGeometry(0.35, 0.35, 2.6, 12, 1, true, PI, PI / 2), C1, tm(0, 0.35, -0.25, 0, 0, PI / 2)); kk.box(2.6, 0.02, 1.0, C1, 0, 0.0, 0.4);
          kk.cyl(0.06, 0.06, 2.9, "#2b2b2b", 0, 2.3, -0.62, 10, 0, 0, PI / 2); for (const sx of [-1, 1]) kk.rod([sx * 1.4, 0, -0.65], [sx * 1.4, 2.4, -0.65], 0.02, INK); kk.at(0.2, 0.02, 0.1, 0, q => F.stool(q, "#2b2b2b", 0.65)); }); return { anchor: [-2.2, 2.5, -1.9] }; } },
      { n: "edit desk", kw: "edit:3 clip:3 cut:3 timeline:3 effect:3 music:3 story:2 video:2 computer:2 sound:1 montage:3",
        b(k, c) { k.at(3.6, 0, -1.4, -0.2, kk => { F.desk(kk, 1.7, 0.7, 0.75, "#2b2b2b", "#1d1d22"); for (const [x, ry] of [[-0.38, 0.15], [0.38, -0.15]]) kk.at(x, 0.75, -0.1, ry, q => { F.monitor(q, 0.66, 0.38, "#111"); c.plane(0.64, 0.36, c.tex(256, 144, ART.timeline), 0, 0.37, 0.017, 0, 0, q, true); });
          for (const sx of [-1, 1]) { kk.box(0.14, 0.24, 0.14, "#1d1d22", sx * 0.78, 0.75, 0.0); kk.cyl(0.04, 0.04, 0.01, "#555", sx * 0.78, 0.86, 0.075, 10, 0, PI / 2); } kk.box(0.5, 0.02, 0.18, "#3a3440", 0, 0.75, 0.2); kk.at(0, 0, 0.6, PI, q => F.office(q, "#3a3440")); }); return { anchor: [3.6, 1.62, -1.5] }; } },
      { n: "microphone", kw: "sound:3 mic:3 microphone:3 voice:3 audio:3 noise:3 interview:3 podcast:3 talk:2 song:3 sing:3",
        b(k) { k.at(-0.55, 0, -1.35, 0, kk => { for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; kk.rod([Math.sin(a) * 0.25, 0, Math.cos(a) * 0.25], [0, 0.3, 0], 0.014, INK); } kk.cyl(0.016, 0.016, 1.3, INK, 0, 0.25, 0, 6);
          kk.rod([0, 1.55, 0], [-0.55, 1.85, 0.2], 0.014, INK); kk.cyl(0.05, 0.05, 0.22, "#3a3440", -0.6, 1.62, 0.22, 10); kk.ball(0.06, "#9aa3ad", -0.6, 1.62, 0.22, 8, 6); kk.add(new THREE.TorusGeometry(0.09, 0.01, 4, 12), INK, tm(-0.6, 1.72, 0.22, 0, PI / 2)); }); return { anchor: [-0.6, 2.05, -1.15] }; } },
      { n: "easel", kw: "paint:3 art:3 sketch:3 draw:3 canvas:3 brush:3 painting:3 drawing:3 colour:1",
        b(k, c) { k.at(-4.0, 0, 0.75, 0.75, kk => { kk.rod([-0.3, 0, 0.15], [0, 1.65, 0], 0.025, "#a87d55"); kk.rod([0.3, 0, 0.15], [0, 1.65, 0], 0.025, "#a87d55"); kk.rod([0, 0, -0.45], [0, 1.6, -0.02], 0.025, "#a87d55"); kk.box(0.7, 0.04, 0.12, "#a87d55", 0, 0.62, 0.1);
          kk.at(0, 0.66, 0.08, 0, q => { q.add(new THREE.BoxGeometry(0.66, 0.85, 0.03), WHITE, tm(0, 0.42, 0, 0, -0.08)); c.plane(0.6, 0.78, c.tex(150, 195, ART.frame, { a: "#4fb3e8", b: "#f08a24", f: "#ffffff" }), 0, 0.43, 0.02, 0, -0.08, q); });
          kk.box(0.3, 0.02, 0.2, "#c99f74", 0.4, 0.62, 0.3); for (let i = 0; i < 4; i++) kk.ball(0.025, ["#d64545", "#ffd166", "#2f6fd6", "#3e9b4f"][i], 0.3 + i * 0.06, 0.65, 0.3, 6, 4); }); return { anchor: [-3.95, 1.75, 0.75] }; } },
      { n: "script table", kw: "script:3 story:3 actor:3 character:3 scene:2 line:2 plan:2 idea:1 writer:3 write:2",
        b(k) { k.at(0.8, 0, -1.65, 0, kk => { F.desk(kk, 0.9, 0.5, 0.75, "#3a3440", INK); for (let i = 0; i < 3; i++) F.paper(kk, -0.15 + i * 0.03, 0.755 + i * 0.006, 0.0, "#fffdf6", i * 0.2);
          kk.box(0.3, 0.04, 0.22, "#1d1d22", 0.25, 0.75, 0.05, -0.3); for (let i = 0; i < 4; i++) kk.box(0.05, 0.01, 0.22, WHITE, 0.15 + i * 0.07, 0.79, 0.05, -0.3); kk.add(new THREE.BoxGeometry(0.3, 0.05, 0.04), "#1d1d22", tm(0.27, 0.86, -0.03, -0.3, 0, 0.35)); }); } },
    ],
  },
});

const files = (k, x, y, z, n = 3, ry = 0) => { for (let i = 0; i < n; i++) k.box(0.24, 0.035, 0.32, ["#e8d9a8", "#cfe0f0", "#f2c6b8", "#d8e8c8"][i % 4], x + (i % 2) * 0.03, y + i * 0.036, z, ry + (i - 1) * 0.12); };
const bench = (k, w, col, back = true) => { k.box(w, 0.07, 0.42, col, 0, 0.42, 0); if (back) k.box(w, 0.45, 0.06, col, 0, 0.5, -0.19); for (const sx of [-1, 1]) k.box(0.06, 0.42, 0.4, mix(col, "#000", 0.2), sx * (w / 2 - 0.05), 0, 0); };

Object.assign(ROOMS, {
  law: {
    name: "Courtroom",
    shell: { wall: "#efe6d6", band: "#9a6e47", bandH: 1.2, rail: "#7a5230", floor: { kind: "parquet", a: "#a87d55", b: "#8f6644" }, out: "city", win: { x: 3.4, w: 1.8, h: 1.4, y: 1.0 }, door: { z: 1.2, c: "#7a5230" }, base: "#3b3530", skirt: "#5b3e26" },
    mentor: { x: 0.55, z: 1.05, ry: -0.2 }, trousers: "#2b2f38",
    lamps: [[-3.9, 2.15, Z0], [1.6, 2.2, Z0]],
    decor(k, c) {
      pic(c, 0.75, 0.75, c.tex(200, 200, ART.seal), -1.0, 2.15, Z0 + 0.02);
      for (const x of [-2.55, 0.55]) { k.cyl(0.02, 0.025, 1.9, "#d8b45a", x, 0, -1.85, 6); k.box(0.02, 0.5, 0.36, x < 0 ? "#2f5d9e" : "#3e9b4f", x, 1.35, -1.66); k.ball(0.05, "#d8b45a", x, 1.92, -1.85, 6, 4); }
      for (let i = 0; i < 9; i++) k.cyl(0.025, 0.025, 0.75, "#7a5230", -4.6 + i * 0.25, 0, 1.25, 6); k.box(2.3, 0.07, 0.08, "#7a5230", -3.6, 0.75, 1.25); // the bar
      k.at(-4.3, 2.0, Z0 + 0.03, 0, kk => F.clock(kk, "#7a5230"));
    },
    props: [
      { n: "judge's bench", kw: "judge:3 decision:3 verdict:3 court:3 sentence:3 decide:3 rule:2 law:2 must:2 contract:2 legal:3 fair:1",
        b(k) { k.at(-1.0, 0, -1.55, 0, kk => { kk.box(3.0, 0.3, 0.9, "#7a5230", 0, 0, -0.05); kk.box(2.8, 1.0, 0.7, "#8f6644", 0, 0.3, 0); kk.box(2.95, 0.06, 0.8, "#5b3e26", 0, 1.3, 0.02);
          for (let i = 0; i < 4; i++) kk.box(0.55, 0.6, 0.02, "#7a5230", -1.05 + i * 0.7, 0.5, 0.36); kk.box(0.9, 1.1, 0.12, "#4a2f1c", 0, 0.9, -0.38); kk.box(0.8, 0.5, 0.5, "#4a2f1c", 0, 0.62, -0.2);
          kk.box(0.18, 0.05, 0.1, "#5b3e26", 0.6, 1.36, 0.15); kk.cyl(0.035, 0.035, 0.16, "#5b3e26", 0.6, 1.42, 0.15, 8, 0, 0, PI / 2); kk.rod([0.6, 1.44, 0.15], [0.75, 1.48, 0.25], 0.012, "#5b3e26"); kk.box(0.5, 0.1, 0.03, "#d8b45a", -0.5, 1.36, 0.36); files(kk, 0.1, 1.36, 0.0, 2); }); return { anchor: [-1.0, 2.15, -1.55] }; } },
      { n: "witness stand", kw: "witness:3 neighbour:3 neighbor:3 said:3 says:3 testimony:3 quote:3 told:3 leader:3 visitor:3 person:2 friend:2 heard:2",
        b(k) { k.at(1.55, 0, -1.3, -0.35, kk => { kk.box(0.9, 0.22, 0.9, "#7a5230", 0, 0, 0); kk.box(0.9, 0.95, 0.06, "#8f6644", 0, 0.22, 0.42); for (const sx of [-1, 1]) kk.box(0.06, 0.95, 0.9, "#8f6644", sx * 0.42, 0.22, 0); kk.box(0.98, 0.05, 0.14, "#5b3e26", 0, 1.17, 0.42);
          kk.at(0, 0.22, -0.15, 0, q => F.chair(q, "#5b3e26", "#4a2f1c")); kk.rod([0.25, 1.17, 0.4], [0.2, 1.4, 0.25], 0.01, INK); kk.ball(0.03, INK, 0.2, 1.42, 0.24, 6, 4); }); } },
      { n: "claimant table", kw: "contract:3 document:3 written:3 letter:3 request:3 agreement:3 file:3 record:2 law:2 rental:3 measurement:3 rule:1",
        b(k) { k.at(-2.6, 0, 0.35, 0, kk => { F.desk(kk, 1.5, 0.7, 0.76, "#8f6644", "#5b3e26"); files(kk, -0.35, 0.76, 0, 4, 0.2); files(kk, 0.25, 0.76, 0.05, 2, -0.3); kk.box(0.06, 0.2, 0.06, "#2b3138", 0.55, 0.76, -0.1); kk.at(0, 0, 0.6, PI, q => F.chair(q, "#5b3e26", "#4a2f1c")); kk.at(-0.5, 0, 0.6, PI, q => F.chair(q, "#5b3e26", "#4a2f1c")); }); } },
      { n: "defence table", kw: "photo:3 picture:3 evidence:3 proof:3 video:3 receipt:3 shows:3 sample:2 date:2 ink:2 paper:2 measure:2",
        b(k) { k.at(1.75, 0, 0.3, 0, kk => { F.desk(kk, 1.5, 0.7, 0.76, "#8f6644", "#5b3e26"); kk.at(-0.3, 0.76, 0, 0.2, q => F.laptop(q, "#3b4452")); kk.box(0.2, 0.01, 0.15, WHITE, 0.3, 0.765, 0.05, -0.3); kk.box(0.17, 0.012, 0.12, "#7fb3d5", 0.3, 0.768, 0.05, -0.3); files(kk, 0.5, 0.76, -0.1, 2); kk.at(0.3, 0, 0.6, PI, q => F.chair(q, "#5b3e26", "#4a2f1c")); }); } },
      { n: "scales", kw: "fair:3 balance:3 justice:3 equal:3 rights:3 right:2 weight:2 human:3 both:2 side:2",
        b(k) { k.at(-4.6, 0, -1.4, 0.4, kk => { kk.box(0.45, 0.9, 0.45, "#efe6d6", 0, 0, 0); kk.box(0.52, 0.06, 0.52, "#d8c8a8", 0, 0.9, 0); kk.cyl(0.03, 0.03, 0.75, "#d8b45a", 0, 0.96, 0, 8); kk.rod([-0.35, 1.68, 0], [0.35, 1.68, 0], 0.02, "#d8b45a");
          for (const sx of [-1, 1]) { kk.rod([sx * 0.35, 1.68, 0], [sx * 0.35, 1.45, 0], 0.006, "#d8b45a"); kk.add(new THREE.SphereGeometry(0.13, 12, 5, 0, TAU, PI / 2, PI / 2), "#d8b45a", tm(sx * 0.35, 1.45, 0)); } kk.ball(0.05, "#d8b45a", 0, 1.74, 0, 8, 6); }); } },
      { n: "public benches", kw: "public:3 people:3 opinion:3 rude:3 feel:3 want:3 wants:3 news:3 newspaper:3 rumour:3 interesting:3 exciting:3 old:2 looking:2 really:2",
        b(k) { k.at(3.9, 0, 1.15, -0.25, kk => { for (const z of [0, 0.62]) kk.at(0, 0, z, 0, q => bench(q, 1.9, "#7a5230")); kk.box(0.25, 0.3, 0.12, "#c46d4a", -0.5, 0.49, 0.0, 0.3); }); } },
      { n: "clerk desk", kw: "history:3 past:3 time:2 notes:3 report:2 record:3 typed:3 earlier:3 before:3 project:2 worked:2",
        b(k) { k.at(-1.0, 0, -0.35, 0, kk => { kk.box(1.4, 0.78, 0.55, "#8f6644", 0, 0, 0); kk.box(1.45, 0.05, 0.6, "#5b3e26", 0, 0.78, 0); kk.at(0.2, 0.83, 0, PI, q => F.monitor(q, 0.4, 0.26)); kk.box(0.36, 0.02, 0.12, "#2b3138", 0.2, 0.83, -0.18); files(kk, -0.4, 0.83, 0, 2); }); } },
    ],
  },
  social: {
    name: "Seminar room",
    shell: { wall: "#f3ebe0", band: "#e4d3bd", bandH: 0, floor: { kind: "carpet", a: "#b7704f", b: "#a4613f" }, floorRep: [3, 1.5], out: "trees", win: { x: 1.4, w: 2.2 }, door: { z: 1.25, c: "#8d6e63" }, base: "#4f3e36" },
    mentor: { x: 0.9, z: 1.0, ry: -0.1 },
    lamps: [[-1.6, 2.15, Z0], [4.6, 2.15, Z0]],
    decor(k, c) {
      k.at(-1.1, 0, 0.45, 0, kk => F.rug(kk, 2.6, 1.8, "#e9d8b4", "#f3e6c8"));
      k.at(3.2, 0, -1.65, 0, kk => F.tallPlant(kk, 0.95)); k.at(-0.1, 0, 1.6, 0, kk => { kk.cyl(0.18, 0.2, 0.06, WOOD2, 0, 0, 0, 10); kk.rod([0, 0.06, 0], [0, 1.4, 0], 0.015, INK); kk.cyl(0.12, 0.2, 0.22, "#f3e6c8", 0, 1.35, 0, 12); });
      pic(c, 0.45, 0.34, c.tex(120, 90, ART.frame, { a: "#b7704f", b: "#f3e6c8" }), 0.15, 1.75, Z0 + 0.02);
    },
    props: [
      { n: "bookshelves", kw: "book:3 read:3 source:3 research:3 article:3 library:3 theory:3 study:2 philosophy:3 religion:3 text:2 author:3",
        b(k, c) { onLeft(k, -0.55, 0, kk => { kk.at(-0.65, 0, 0.18, 0, q => F.shelf(q, 1.2, 2.2, 0.35, "#7a5230", 5, c.rnd)); kk.at(0.6, 0, 0.18, 0, q => F.shelf(q, 1.2, 2.2, 0.35, "#7a5230", 5, c.rnd)); }); return { anchor: [X0 + 0.2, 2.35, -0.55] }; } },
      { n: "round table", kw: "group:3 discuss:3 debate:3 talk:2 people:3 opinion:3 society:3 community:3 team:2 age:3 class:2 same:1 study:2 time:2",
        b(k) { k.at(-1.1, 0, 0.45, 0, kk => { kk.cyl(0.65, 0.65, 0.05, "#c99f74", 0, 0.72, 0, 22); kk.cyl(0.05, 0.06, 0.7, INK, 0, 0.02, 0, 8); kk.cyl(0.3, 0.3, 0.03, INK, 0, 0, 0, 14);
          for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4; kk.at(Math.sin(a) * 0.95, 0, Math.cos(a) * 0.95, a + PI, q => F.chair(q, "#8d6e63")); }
          F.paper(kk, 0.15, 0.775, 0.1, "#fffdf6", 0.4); F.paper(kk, -0.25, 0.775, -0.15, "#fffdf6", -0.3); kk.at(0.3, 0.77, -0.25, 0, q => F.mug(q, "#3e9b4f")); }); } },
      { n: "world map", kw: "world:3 map:3 country:3 countries:3 culture:3 region:3 global:3 migration:3 population:3 geography:3 river:3 water:2 place:2 city:2",
        b(k, c) { k.at(-2.65, 1.55, Z0 + 0.03, 0, kk => { kk.box(1.9, 1.08, 0.03, "#7a5230", 0, -0.54, 0); pic(c, 1.82, 1.0, c.tex(360, 200, ART.map, { pins: [[0.22, 0.3, "#d64545"], [0.5, 0.55, "#f2a516"], [0.72, 0.32, "#2f6fd6"]] }), 0, 0, 0.02, 0, kk); }); return { anchor: [-2.65, 2.15, Z0 + 0.1] }; } },
      { n: "interview chairs", kw: "interview:3 question:3 answer:3 memory:3 remember:3 remembered:3 feel:3 mood:3 behaviour:3 person:2 child:3 stress:3 sleep:2",
        b(k) { k.at(3.1, 0, 0.55, 0, kk => { for (const [x, r] of [[-0.75, PI / 2 + 0.3], [0.75, -PI / 2 - 0.3]]) kk.at(x, 0, 0, r, q => { q.box(0.66, 0.4, 0.62, "#3d7f8f", 0, 0.04, 0); q.box(0.66, 0.5, 0.14, "#3d7f8f", 0, 0.42, -0.25); for (const sx of [-1, 1]) q.box(0.1, 0.2, 0.62, "#2f6a78", sx * 0.33, 0.42, 0); }); }); return { anchor: [3.1, 1.15, 0.55] }; } },
      { n: "recorder", kw: "record:3 recorder:3 voice:3 audio:3 listen:3 music:3 sound:3 song:3 quote:2 said:1 headphone:3",
        b(k) { k.at(3.1, 0, 0.55, 0, kk => { kk.cyl(0.28, 0.28, 0.04, "#c99f74", 0, 0.5, 0, 16); kk.cyl(0.04, 0.05, 0.5, INK, 0, 0, 0, 8); kk.box(0.1, 0.03, 0.2, "#2b3138", 0, 0.54, 0, 0.4); kk.ball(0.02, "#ff4d4d", 0.03, 0.575, -0.05, 6, 4); kk.box(0.06, 0.005, 0.04, "#9fe3ff", -0.02, 0.572, 0.04, 0.4); }); return { anchor: [3.1, 0.72, 0.55] }; } },
      { n: "archive boxes", kw: "archive:3 old:3 letter:3 document:3 past:3 date:2 ink:3 paper:3 handwriting:3 file:3 artefact:3 artifact:3 dig:3 ancient:3 century:3",
        b(k, c) { k.at(4.6, 0, -1.4, -0.2, kk => F.shelf(kk, 1.2, 1.9, 0.5, "#8a8f96", 3, c.rnd, (q, y, gap, i) => { for (let j = 0; j < 3; j++) { q.box(0.34, gap * 0.8, 0.4, j % 2 ? "#d8c09a" : "#c9ad80", -0.38 + j * 0.38, y, 0); q.box(0.12, 0.06, 0.005, WHITE, -0.38 + j * 0.38, y + gap * 0.45, 0.205); } })); } },
      { n: "study desk", kw: "notes:3 write:3 data:2 survey:3 result:3 list:3 word:3 words:3 numbers:2 count:3 graph:2 chart:2",
        b(k) { k.at(1.2, 0, -1.6, 0, kk => { F.desk(kk, 1.3, 0.6, 0.75, "#c99f74", "#5b3e26"); kk.at(0.45, 0.75, -0.1, 0, q => F.lamp(q, "#3e9b4f")); F.paper(kk, -0.2, 0.755, 0.05, "#fffdf6", 0.1); kk.box(0.24, 0.04, 0.3, "#8d6e63", -0.2, 0.757, 0.05, 0.1); kk.at(0, 0, 0.55, PI, q => F.chair(q, "#8d6e63")); }); } },
    ],
  },
  education: {
    name: "Classroom",
    shell: { wall: "#f5f0e3", band: "#cfe4c9", bandH: 0.9, rail: "#ffffff", floor: { kind: "tiles", a: "#efe3c8", b: "#e4d4b0" }, floorRep: [3, 1.5], out: "trees", win: { x: 3.4, w: 2.2 }, door: { z: 1.2, c: "#3f9142" }, base: "#45503c" },
    mentor: { x: 0.25, z: -0.85, ry: 0.2 },
    lamps: [[X0, 2.15, -1.3], [1.8, 2.15, Z0]],
    decor(k, c) {
      pic(c, 2.6, 0.22, c.tex(520, 44, (g, w, h) => { const L = "ABCDEFGHIJKLM"; for (let i = 0; i < 13; i++) { g.fillStyle = ["#e76f51", "#2a9d8f", "#f4a261", "#457b9d"][i % 4]; g.fillRect(i * w / 13 + 2, 2, w / 13 - 4, h - 4); txt(g, L[i], i * w / 13 + w / 26, h / 2, 28, "#fff", 800, "center"); } }), -1.6, 2.4, Z0 + 0.02);
      k.at(1.6, 2.05, Z0 + 0.03, 0, kk => F.clock(kk, "#3f9142"));
      k.at(4.75, 0, 1.35, 0, kk => F.tallPlant(kk, 0.9));
      for (let i = 0; i < 4; i++) k.box(0.22, 0.3, 0.12, ["#e76f51", "#457b9d", "#f4a261", "#2a9d8f"][i], 1.2 + i * 0.3, 0.0, -1.85, (i - 1.5) * 0.3); // backpacks
    },
    props: [
      { n: "whiteboard", kw: "lesson:3 explain:3 board:3 teach:3 example:3 math:3 fraction:3 rule:2 plan:1 sum:3 grammar:3 word:1",
        b(k, c) { k.at(-1.6, 0.85, Z0 + 0.04, 0, kk => { kk.box(2.5, 1.35, 0.04, "#c9ced3", 0, 0, 0); pic(c, 2.4, 1.27, c.tex(400, 210, ART.lesson), 0, 0.675, 0.025, 0, kk); kk.box(2.2, 0.04, 0.09, "#9aa3ad", 0, -0.02, 0.05); for (let i = 0; i < 3; i++) kk.box(0.1, 0.02, 0.02, ["#d64545", "#2f6fd6", "#3e9b4f"][i], -0.6 + i * 0.14, 0.02, 0.06); }); return { anchor: [-1.6, 2.3, Z0 + 0.1] }; } },
      { n: "student desks", kw: "student:3 group:3 class:3 pupil:3 child:3 children:3 kid:3 desk:3 seat:3 learn:2 work:2 pair:3 together:3",
        b(k) { for (const [x, z] of [[-2.6, 0.35], [-1.3, 0.35], [-2.6, 1.35], [-1.3, 1.35]]) k.at(x, 0, z, 0, kk => { F.desk(kk, 0.9, 0.5, 0.62, "#e6c07a", "#3f9142"); kk.at(0, 0, 0.45, PI, q => { q.box(0.38, 0.05, 0.36, "#3f9142", 0, 0.38, 0); q.box(0.38, 0.32, 0.05, "#3f9142", 0, 0.42, -0.17); for (const sx of [-1, 1]) for (const sz of [-1, 1]) q.box(0.03, 0.38, 0.03, INK, sx * 0.16, 0, sz * 0.15); }); F.paper(kk, 0.1, 0.625, 0, "#fffdf6", 0.2); }); return { anchor: [-1.95, 1.0, 0.85] }; } },
      { n: "posters", kw: "poster:3 rule:3 rules:3 alphabet:3 display:3 colour:2 sign:2 behaviour:3 kind:2",
        b(k, c) { onLeft(k, -0.55, 1.55, kk => { kk.box(1.85, 0.62, 0.015, "#e8dcc4", 0, -0.31, 0); pic(c, 1.8, 0.58, c.tex(400, 130, ART.posters, { t: ["ABC", "123", "Rules", "Earth"] }), 0, 0, 0.012, 0, kk); }); return { anchor: [X0 + 0.15, 1.98, -0.55] }; } },
      { n: "bookshelf", kw: "book:3 read:3 reading:3 story:3 level:3 library:3 text:2 page:2 author:2",
        b(k, c) { k.at(4.7, 0, -0.55, -PI / 2, kk => F.shelf(kk, 1.3, 1.05, 0.35, "#e6c07a", 2, c.rnd)); } },
      { n: "teacher's desk", kw: "teacher:3 plan:3 homework:3 mark:3 grade:3 test:3 exam:3 note:2 notes:2 parent:3 report:2 score:2",
        b(k) { k.at(-4.0, 0, -1.2, 0.5, kk => { F.cabinetDesk(kk, 1.3, 0.65, 0.76, "#c99f74", "#e6dccb"); kk.ball(0.07, "#d64545", 0.45, 0.83, 0.1, 8, 6); kk.rod([0.45, 0.89, 0.1], [0.46, 0.93, 0.1], 0.008, "#5b3e26"); files(kk, -0.2, 0.76, 0.05, 3); kk.at(0.15, 0.76, -0.1, 0.3, q => F.laptop(q)); kk.at(0, 0, -0.6, 0, q => F.chair(q, "#3f9142")); }); } },
      { n: "tablet cart", kw: "tablet:3 quiz:3 computer:3 digital:3 app:3 online:3 game:3 screen:2 ipad:3 video:2",
        b(k) { k.at(2.6, 0, 0.55, -0.35, kk => { kk.box(0.9, 0.75, 0.5, "#457b9d", 0, 0.1, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) kk.cyl(0.05, 0.05, 0.04, INK, sx * 0.38, 0.02, sz * 0.2, 8, 0, 0, PI / 2);
          kk.box(0.92, 0.04, 0.52, "#e8eef2", 0, 0.85, 0); for (let i = 0; i < 6; i++) kk.box(0.02, 0.26, 0.2, "#2b3138", -0.3 + i * 0.12, 0.89, 0, 0, 0, 0.05); kk.box(0.24, 0.015, 0.18, "#2b3138", 0.0, 0.88, 0.32, 0.3); kk.box(0.2, 0.01, 0.14, "#9fe3ff", 0.0, 0.89, 0.32, 0.3); }); } },
      { n: "reading corner", kw: "play:3 fun:3 calm:3 break:3 feeling:3 feelings:3 rest:2 story:1 young:3 kindergarten:3 early:3 language:3",
        b(k) { k.at(3.8, 0, -1.25, 0, kk => { F.rug(kk, 1.6, 1.1, "#f4a261", "#f6c28b"); kk.ball(0.28, "#2a9d8f", -0.35, 0.18, 0.1, 10, 6, 1, 0.55, 1); kk.ball(0.28, "#e76f51", 0.35, 0.18, -0.1, 10, 6, 1, 0.55, 1); kk.box(0.2, 0.03, 0.26, "#ffd166", 0.0, 0.015, 0.25, 0.4); }); } },
    ],
  },
  environment: {
    name: "Greenhouse lab",
    shell: { wall: "#eef3e6", band: "#c9d9b0", bandH: 0.7, floor: { kind: "concrete", a: "#c9b8a0", b: "#b8a68c" }, floorRep: [2, 1], out: "solar", win: { x: 0.9, w: 3.6, h: 1.55, y: 0.8 }, door: { z: 1.25, c: "#5b8c2a" }, base: "#5a4a38", frame: "#e9f2e1" },
    mentor: { x: 1.1, z: 1.05, ry: -0.1 },
    lamps: [[-3.0, 2.15, Z0], [4.0, 2.15, Z0]],
    decor(k, c) {
      k.at(4.8, 0, 1.2, 0, kk => { kk.box(0.4, 0.55, 0.3, "#c99c66", 0, 0, 0); kk.box(0.42, 0.05, 0.32, "#a77a48", 0, 0.55, 0); });
      onLeft(k, -0.4, 1.4, kk => { for (let i = 0; i < 4; i++) { kk.box(0.04, 0.5, 0.04, "#8a6242", -0.45 + i * 0.3, 0, 0.05); kk.box(0.14, 0.1, 0.06, i % 2 ? METAL : "#d64545", -0.45 + i * 0.3, -0.05, 0.06); } });
      for (let i = 0; i < 3; i++) k.at(-1.6 + i * 0.7, 2.25, -1.6, 0, kk => { kk.rod([0, 0.4, 0], [0, 0.1, 0], 0.006, INK); kk.cyl(0.12, 0.09, 0.14, "#c46d4a", 0, -0.04, 0, 10); kk.ball(0.14, "#5a9e55", 0, 0.12, 0, 8, 5); kk.ball(0.08, "#6db55e", 0.1, -0.05, 0.05, 6, 4); });
      k.at(-0.4, 0, 1.7, 0.3, kk => { kk.cyl(0.12, 0.14, 0.24, "#3e9b4f", 0, 0, 0, 10); kk.rod([0.1, 0.16, 0], [0.32, 0.26, 0], 0.02, "#3e9b4f"); });
    },
    props: [
      { n: "plant beds", kw: "plant:3 crop:3 grow:3 height:3 leaf:3 seed:3 tomato:3 growth:3 seedling:3 flower:3 sunlight:2 sun:1",
        b(k) { k.at(-1.6, 0, 0.35, 0, kk => { kk.box(2.8, 0.45, 0.85, "#8a6242", 0, 0, 0); kk.box(2.7, 0.06, 0.75, "#5a3d28", 0, 0.42, 0);
          for (let i = 0; i < 7; i++) { const x = -1.15 + i * 0.38, s = 0.7 + (i % 3) * 0.2; kk.rod([x, 0.45, 0], [x, 0.45 + 0.5 * s, 0], 0.012, "#4f8a3a"); kk.ball(0.12 * s, "#5fae4f", x, 0.5 + 0.45 * s, 0, 7, 5); kk.ball(0.1 * s, "#6fbe5a", x + 0.08, 0.5 + 0.3 * s, 0.05, 6, 4); if (i % 2) kk.ball(0.045, "#e8574a", x - 0.05, 0.55 + 0.3 * s, 0.1, 6, 4); kk.rod([x + 0.12, 0.45, -0.1], [x + 0.12, 0.45 + 0.6 * s, -0.1], 0.006, "#c9a27a"); } }); return { anchor: [-1.6, 1.4, 0.35] }; } },
      { n: "watering", kw: "water:3 watering:3 irrigation:3 drip:3 hose:3 pipe:3 use:2 moisture:2 rain:2 tank:3 litre:3",
        b(k) { k.at(-4.45, 0, -1.4, 0, kk => { kk.cyl(0.34, 0.34, 1.0, "#2f6fd6", 0, 0, 0, 14); kk.cyl(0.36, 0.36, 0.05, "#2a5bb0", 0, 1.0, 0, 14); kk.box(0.1, 0.08, 0.1, METAL, 0.32, 0.2, 0.1); }); k.rod([-4.1, 0.95, -1.9], [3.0, 0.95, -1.9], 0.025, "#3e7f3a");
          for (let i = 0; i < 6; i++) k.rod([-3.4 + i * 1.1, 0.95, -1.9], [-3.4 + i * 1.1, 0.8, -1.85], 0.012, "#3e7f3a"); k.rod([-4.1, 0.95, -1.9], [-4.3, 0.95, -1.55], 0.025, "#3e7f3a"); k.rod([-3.6, 0.02, -1.0], [-2.7, 0.02, 0.0], 0.02, "#3e9b4f"); return { anchor: [-4.45, 1.3, -1.4] }; } },
      { n: "weather station", kw: "weather:3 rain:3 temperature:3 wind:3 sunlight:3 hours:2 climate:3 humidity:3 forecast:3 month:2 sun:2",
        b(k, c) { k.at(3.2, 0, -0.3, -0.4, kk => { for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; kk.rod([Math.sin(a) * 0.3, 0, Math.cos(a) * 0.3], [0, 0.6, 0], 0.015, METAL); } kk.cyl(0.02, 0.02, 1.7, METAL, 0, 0.5, 0, 6);
          kk.box(0.32, 0.22, 0.05, "#2b3138", 0, 1.0, 0.05); c.plane(0.28, 0.18, c.tex(128, 82, ART.weather), 0, 1.11, 0.08, 0, 0, kk, true); kk.cyl(0.12, 0.14, 0.08, WHITE, 0, 1.45, 0, 10); kk.cyl(0.05, 0.05, 0.25, "#f2c230", 0.12, 1.3, 0.0, 8);
          const sp = new THREE.Group(), sk = new Kit(); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; sk.rod([0, 0, 0], [Math.sin(a) * 0.18, 0, Math.cos(a) * 0.18], 0.008, METAL); sk.ball(0.04, WHITE, Math.sin(a) * 0.18, 0, Math.cos(a) * 0.18, 6, 4); }
          const m = new THREE.Mesh(sk.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 })); m.castShadow = true; sp.add(m); sp.position.set(0, 2.2, 0); if (kk.M) sp.applyMatrix4(kk.M); c.cur.add(sp); c.tick(t => { m.rotation.y = t * 3; }); }); return { anchor: [3.2, 2.35, -0.3] }; } },
      { n: "soil bench", kw: "soil:3 sample:3 test:3 ph:3 nutrient:3 mud:3 earth:3 measure:2 dirt:3 compost:2 acid:2",
        b(k) { k.at(4.45, 0, -1.5, 0, kk => { F.desk(kk, 1.3, 0.6, 0.85, "#f2f4f5", "#9aa3ad"); for (let i = 0; i < 4; i++) { kk.cyl(0.07, 0.07, 0.16, "#e6f4fa", -0.45 + i * 0.18, 0.85, 0.1, 10); kk.cyl(0.065, 0.065, 0.09, ["#6b4a2f", "#8a6242", "#a77a48", "#5a3d28"][i], -0.45 + i * 0.18, 0.85, 0.1, 10); }
          kk.box(0.25, 0.06, 0.22, "#2b3138", 0.35, 0.85, 0.0); kk.box(0.15, 0.04, 0.01, "#3ef08a", 0.35, 0.88, 0.11); kk.box(0.3, 0.03, 0.2, "#8a6242", 0.3, 0.91, -0.18); }); } },
      { n: "produce crates", kw: "produce:3 food:3 harvest:3 sell:3 market:3 fruit:3 vegetable:3 yield:3 crop:2 weight:2 kg:3 farm:3",
        b(k) { k.at(3.6, 0, 1.0, 0.25, kk => { F.crate(kk, 0.6, 0.34, 0.42); F.crate(kk, 0.6, 0.34, 0.42, "#b5874f"); kk.at(0.65, 0, 0, 0, q => F.crate(q, 0.6, 0.34, 0.42)); kk.at(0.3, 0.34, 0.0, 0.1, q => F.crate(q, 0.6, 0.34, 0.42, "#d8b07a"));
          for (let i = 0; i < 6; i++) kk.ball(0.07, "#e8574a", -0.2 + (i % 3) * 0.18, 0.36, -0.1 + ((i / 3) | 0) * 0.18, 7, 5); for (let i = 0; i < 4; i++) kk.ball(0.1, "#7cbf62", 0.5 + (i % 2) * 0.2, 0.36, -0.1 + ((i / 2) | 0) * 0.2, 7, 5); for (let i = 0; i < 4; i++) kk.ball(0.07, "#f2c14e", 0.15 + (i % 2) * 0.2, 0.7, -0.05 + ((i / 2) | 0) * 0.14, 7, 5, 1.4, 0.8, 0.8); }); } },
      { n: "solar panel", kw: "solar:3 energy:3 power:3 electric:3 electricity:3 battery:3 panel:3 light:2 sunlight:1",
        b(k) { k.at(-2.4, RH + 0.02, Z0 - 0.1, 0, kk => { for (const x of [-0.6, 0.6]) { kk.box(0.05, 0.4, 0.05, METAL, x, 0, -0.05); kk.box(0.05, 0.15, 0.05, METAL, x, 0, 0.35); }
          kk.add(new THREE.BoxGeometry(1.7, 0.05, 0.95), "#c3c9cf", tm(0, 0.33, 0.15, 0, 0.45)); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) kk.add(new THREE.BoxGeometry(0.38, 0.02, 0.4), "#2f4f9e", tm(-0.6 + i * 0.4, 0.36 + (j - 0.5) * -0.19, 0.15 + (j - 0.5) * 0.42, 0, 0.45)); }); k.rod([-2.4, RH, Z0 + 0.0], [-2.4, 1.0, Z0 + 0.05], 0.015, INK); k.box(0.3, 0.4, 0.12, "#e7ecee", -2.4, 0.55, Z0 + 0.08); return { anchor: [-2.4, RH + 0.75, Z0] }; } },
      { n: "compost", kw: "compost:3 waste:3 recycle:3 bin:3 rubbish:3 plastic:3 trash:3 worm:3 food:1 pollution:3",
        b(k) { k.at(-4.4, 0, 0.95, 0.3, kk => { kk.box(0.75, 0.7, 0.75, "#3e7f3a", 0, 0, 0); kk.box(0.8, 0.08, 0.8, "#2f6a2e", 0, 0.7, 0, 0, 0, 0); for (let i = 0; i < 4; i++) kk.box(0.7, 0.02, 0.01, "#2f6a2e", 0, 0.12 + i * 0.15, 0.38); kk.box(0.3, 0.32, 0.25, "#2f6fd6", 0.7, 0, 0.1); kk.add(new THREE.TorusGeometry(0.06, 0.015, 4, 8), WHITE, tm(0.7, 0.18, 0.23)); }); } },
    ],
  },
  services: {
    name: "Hotel lobby",
    shell: { wall: "#f3eadc", band: "#b98f63", bandH: 0.95, rail: "#8a6242", floor: { kind: "marble", a: "#f1ece4", b: "#ddd4c6" }, floorRep: [3, 1.5], shine: true, out: "sea", win: { x: 0.9, w: 2.0 }, door: { z: 1.3, c: "#8a6242" }, base: "#3e4a52" },
    mentor: { x: 3.05, z: 1.2, ry: -0.3 },
    lamps: [[-3.9, 2.15, Z0], [2.2, 2.15, Z0]],
    decor(k, c) {
      k.at(0.6, 0, 0.6, 0, kk => F.rug(kk, 3.4, 1.9, "#0a7f99", "#22a7c2"));
      for (const x of [-2.4, 0.9]) k.at(x, 2.35, 0.0, 0, kk => { kk.rod([0, 0.3, 0], [0, 0, 0], 0.01, "#d8b45a"); kk.cyl(0.25, 0.12, 0.18, "#d8b45a", 0, -0.18, 0, 12); }); // pendant lights
      if (c.dark) for (const x of [-2.4, 0.9]) c.glow(x, 2.1, 0.0, 1.0, "#ffc170", 0.7);
      k.at(-4.9, 0, -1.65, 0, kk => F.tallPlant(kk, 1.15)); k.at(2.15, 0, -1.6, 0, kk => F.tallPlant(kk, 1.0));
      for (let i = 0; i < 3; i++) k.at(-3.0 + i * 0.6, 2.05, Z0 + 0.03, 0, kk => F.clock(kk, "#d8b45a")); // world clocks
      pic(c, 1.4, 0.26, c.tex(320, 60, ART.sign, { text: "WELCOME", bg: "#00a3c4" }), -2.4, 1.6, Z0 + 0.02);
    },
    props: [
      { n: "reception", kw: "guest:3 check:3 booking:3 reception:3 room:3 key:3 welcome:3 service:3 complaint:3 hotel:3 desk:2 customer:3 staff:3",
        b(k) { k.at(-2.4, 0, -1.2, 0, kk => { kk.box(2.6, 1.05, 0.6, "#8a6242", 0, 0, 0); kk.box(2.7, 0.06, 0.7, "#2b3138", 0, 1.05, 0.02); kk.box(2.5, 0.3, 0.02, "#00a3c4", 0, 0.55, 0.31);
          kk.cyl(0.08, 0.1, 0.05, "#d8b45a", 0.6, 1.11, 0.15, 12); kk.add(new THREE.SphereGeometry(0.08, 12, 6, 0, TAU, 0, PI / 2), "#d8b45a", tm(0.6, 1.16, 0.15)); kk.ball(0.018, "#d8b45a", 0.6, 1.25, 0.15, 6, 4);
          kk.at(-0.4, 1.11, 0, PI, q => F.monitor(q, 0.42, 0.27)); kk.box(0.6, 0.5, 0.06, "#5b3e26", 0.6, 1.45, -0.62); for (let i = 0; i < 8; i++) { kk.box(0.03, 0.08, 0.02, "#d8b45a", 0.4 + (i % 4) * 0.12, 1.6 - ((i / 4) | 0) * 0.18, -0.58); } }); return { anchor: [-2.4, 1.55, -1.1] }; } },
      { n: "luggage cart", kw: "luggage:3 bag:3 arrive:3 transport:3 travel:3 there:3 back:2 airport:2 bus:3 trip:2 transfer:3 head:2 count:2",
        b(k) { k.at(1.6, 0, 0.9, -0.5, kk => { kk.box(1.0, 0.05, 0.6, "#d8b45a", 0, 0.12, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) kk.cyl(0.06, 0.06, 0.04, INK, sx * 0.4, 0.06, sz * 0.25, 8, 0, 0, PI / 2);
          for (const sx of [-1, 1]) { kk.rod([sx * 0.48, 0.15, 0], [sx * 0.48, 1.55, 0], 0.025, "#d8b45a"); } kk.add(new THREE.TorusGeometry(0.48, 0.025, 4, 16, PI), "#d8b45a", tm(0, 1.55, 0));
          kk.box(0.7, 0.45, 0.28, "#d64545", -0.05, 0.17, -0.1); kk.box(0.55, 0.35, 0.22, "#2f6fd6", 0.05, 0.62, -0.05, 0.2); kk.box(0.4, 0.3, 0.2, "#f2c14e", 0.05, 0.97, 0.0, -0.1); kk.box(0.3, 0.2, 0.25, "#3e9b4f", -0.2, 0.17, 0.2); }); } },
      { n: "kitchen pass", kw: "food:3 lunch:3 meal:3 menu:3 cook:3 kitchen:3 dish:3 restaurant:3 taste:3 recipe:3 salt:3 chef:3 break:2 plate:3 cooking:3",
        b(k) { onLeft(k, -1.0, 0, kk => { kk.box(1.5, 1.0, 0.5, "#e7ecee", 0, 0, 0.25); kk.box(1.55, 0.05, 0.55, METAL, 0, 1.0, 0.27); kk.box(1.5, 0.08, 0.4, METAL, 0, 1.75, 0.22);
          if (true) for (let i = 0; i < 3; i++) { kk.cyl(0.06, 0.1, 0.1, "#d64545", -0.45 + i * 0.45, 1.65, 0.3, 10); kk.cyl(0.14, 0.12, 0.025, WHITE, -0.45 + i * 0.45, 1.05, 0.3, 14); kk.ball(0.07, ["#e3a857", "#7cbf62", "#e8574a"][i], -0.45 + i * 0.45, 1.09, 0.3, 7, 5, 1, 0.5, 1); }
          kk.box(0.7, 0.5, 0.02, "#1b1d24", 0, 1.25, 0.01); }); return { anchor: [X0 + 0.3, 1.95, -1.0] }; } },
      { n: "travel map", kw: "tour:3 map:3 museum:3 visit:3 souvenir:3 shop:2 place:3 route:3 photo:2 stop:3 tourist:3 city:2 sight:3 excursion:3",
        b(k, c) { k.at(3.6, 1.55, Z0 + 0.03, 0, kk => { kk.box(1.6, 1.0, 0.03, "#5b3e26", 0, -0.5, 0); pic(c, 1.52, 0.92, c.tex(330, 200, ART.map, { pins: [[0.25, 0.35, "#d64545"], [0.45, 0.58, "#f2a516"], [0.62, 0.3, "#2f6fd6"], [0.8, 0.6, "#3e9b4f"]], route: true, sea: "#bfe6f0", land: "#f1dca8" }), 0, 0, 0.02, 0, kk); }); return { anchor: [3.6, 2.12, Z0 + 0.1] }; } },
      { n: "sports corner", kw: "sport:3 ball:3 team:3 game:3 score:3 sprint:3 run:3 fitness:3 rest:3 runner:3 track:3 distance:3 match:3 player:3 coach:3 second:2 same:1",
        b(k, c) { k.at(4.45, 0, 0.2, -PI / 2 + 0.25, kk => { kk.box(1.2, 0.06, 0.4, "#5d6670", 0, 0.35, 0); kk.box(1.2, 0.06, 0.4, "#5d6670", 0, 0.8, 0); for (const sx of [-1, 1]) kk.box(0.05, 0.9, 0.4, "#5d6670", sx * 0.58, 0, 0);
          for (let i = 0; i < 4; i++) kk.ball(0.13, ["#f08a24", "#ffffff", "#f2c230", "#d64545"][i], -0.4 + i * 0.27, 0.53, 0, 10, 8); for (let i = 0; i < 3; i++) kk.ball(0.12, ["#ffffff", "#2f6fd6", "#3e9b4f"][i], -0.3 + i * 0.3, 0.98, 0, 10, 8);
          kk.at(0, 1.35, -0.18, 0, q => scr(q, c, 0.9, 0.5, c.tex(240, 134, ART.scoreboard), 0, 0, 0)); }); return { anchor: [4.4, 2.05, 0.2] }; } },
      { n: "lounge", kw: "safety:3 talk:3 group:3 wait:3 relax:3 comfort:3 event:3 party:3 meeting:2 head:2 count:2 guests:2 wedding:3 plan:1",
        b(k) { k.at(-3.9, 0, 1.0, PI / 2 - 0.25, kk => { kk.box(1.5, 0.4, 0.7, "#00a3c4", 0, 0.05, 0); kk.box(1.5, 0.5, 0.18, "#008aa8", 0, 0.4, -0.28); for (const sx of [-1, 1]) kk.box(0.16, 0.28, 0.7, "#008aa8", sx * 0.75, 0.4, 0);
          for (const sx of [-1, 1]) kk.box(0.34, 0.26, 0.1, "#f2c14e", sx * 0.4, 0.45, -0.16, 0, -0.2); kk.at(0, 0, 0.75, 0, q => { q.cyl(0.32, 0.32, 0.04, "#2b3138", 0, 0.38, 0, 14); q.cyl(0.03, 0.03, 0.38, "#d8b45a", 0, 0, 0, 6); q.box(0.2, 0.02, 0.15, "#f08a24", 0.05, 0.42, 0, 0.3); }); }); } },
      { n: "departures", kw: "flight:3 airport:3 plane:3 ship:3 boat:3 delay:3 delayed:3 departure:3 schedule:3 time:2 gate:3 pilot:3 port:3",
        b(k, c) { onLeft(k, 0.25, 1.55, kk => scr(kk, c, 0.95, 0.52, c.tex(256, 150, ART.flights), 0, 0, 0)); return { anchor: [X0 + 0.15, 2.2, 0.25] }; } },
    ],
  },
});

/* ===== Styles: one tag inside the mount element, gone with it ===== */
const CSS = `
.r3-root{position:relative;width:100%;height:100%;min-height:200px;overflow:hidden;font-family:Inter,"Segoe UI",system-ui,sans-serif;--r3-fc:#2a9d8f}
.r3-cv{position:absolute;inset:0;display:block;width:100%;height:100%;touch-action:pan-y;outline:none;border-radius:inherit}
.r3-cv:focus-visible{box-shadow:inset 0 0 0 3px var(--r3-fc)}
.r3-layer{position:absolute;inset:0;pointer-events:none;z-index:2}
.r3-chip{position:absolute;left:0;top:0;display:flex;align-items:center;gap:6px;max-width:min(210px,44%);padding:5px 11px 5px 6px;border:0;border-radius:999px;background:rgb(255 253 248/.96);color:#142525;
 box-shadow:0 1px 2px rgb(13 50 50/.2),0 5px 16px rgb(13 50 50/.18);font:700 13px/1.15 Outfit,"Segoe UI",system-ui,sans-serif;text-align:left;pointer-events:auto;cursor:pointer;
 transform-origin:50% 100%;will-change:transform;user-select:none;-webkit-user-select:none;transition:box-shadow .2s ease,background-color .2s ease,opacity .2s ease}
.r3-chip::before{content:"";position:absolute;inset:-10px -6px}
.r3-chip.r3-tail::after{content:"";position:absolute;left:50%;bottom:-4px;width:9px;height:9px;margin-left:-4.5px;background:inherit;transform:rotate(45deg);border-radius:0 0 2px 0}
.r3-tx{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;white-space:normal}
.r3-ico{flex:none;display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:var(--r3-fc);color:#fff;font:800 12px/1 Outfit,"Segoe UI",sans-serif;box-shadow:0 0 0 2px rgb(255 255 255/.9)}
.r3-ico::before{content:""}
.r3-s-idle .r3-ico{width:12px;height:12px;margin:0 3px}
.r3-s-seen .r3-ico::before{content:"\\2713"}
.r3-s-seen .r3-ico{background:#5f7d79}
.r3-chip.r3-s-key{box-shadow:0 0 0 3px #f2a516,0 6px 18px rgb(180 110 0/.3)}
.r3-s-key .r3-ico{background:#f2a516;color:#3b2500}.r3-s-key .r3-ico::before{content:"!"}
.r3-chip.r3-s-good{background:#e6f7df;color:#123a1d;box-shadow:0 0 0 3px #3e9b4f,0 6px 18px rgb(30 110 50/.3)}
.r3-s-good .r3-ico{background:#3e9b4f}.r3-s-good .r3-ico::before{content:"\\2713"}
.r3-chip.r3-s-bad{background:#fde6e4;color:#4a1414;box-shadow:0 0 0 3px #d64545,0 6px 18px rgb(150 30 30/.3)}
.r3-s-bad .r3-ico{background:#d64545}.r3-s-bad .r3-ico::before{content:"\\2715"}
.r3-chip.r3-on{z-index:3;max-width:min(320px,70%)}
.r3-chip.r3-on .r3-tx{-webkit-line-clamp:4}
.r3-chip.r3-on.r3-s-idle,.r3-chip.r3-on.r3-s-seen{box-shadow:0 0 0 3px var(--r3-fc),0 8px 22px rgb(13 50 50/.28)}
.r3-chip:focus-visible{outline:3px solid var(--r3-fc);outline-offset:2px}
.r3-chip.r3-off{opacity:0;pointer-events:none}
.r3-pin{position:absolute;left:0;top:0;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--r3-fc);box-shadow:0 0 0 3px rgb(255 255 255/.85),0 2px 6px rgb(0 0 0/.3)}
.r3-pin.r3-s-key{background:#f2a516}.r3-pin.r3-s-good{background:#3e9b4f}.r3-pin.r3-s-bad{background:#d64545}.r3-pin.r3-s-seen{background:#5f7d79}
.r3-lead{position:absolute;left:0;top:0;height:2px;background:rgb(255 255 255/.92);box-shadow:0 0 0 1px rgb(13 50 50/.22);transform-origin:0 50%}
.r3-bubble{position:absolute;left:0;top:0;z-index:5;max-width:min(300px,56%);padding:8px 13px 9px;border-radius:16px;background:#fffdf8;color:#142525;border:2px solid var(--r3-fc);
 box-shadow:0 8px 24px rgb(13 50 50/.22);font:600 14px/1.35 Inter,"Segoe UI",system-ui,sans-serif;opacity:0;transition:opacity .25s ease;pointer-events:none;overflow-wrap:anywhere}
.r3-who{display:block;font:800 11px/1 Outfit,"Segoe UI",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--r3-fc);margin-bottom:3px}
.r3-bubble::after{content:"";position:absolute;left:var(--tx,50%);bottom:-8px;width:12px;height:12px;margin-left:-7px;background:inherit;border:2px solid var(--r3-fc);border-width:0 2px 2px 0;transform:rotate(45deg)}
.r3-bubble.r3-you{border-color:#5f7d79}.r3-bubble.r3-you .r3-who{color:#5f7d79}.r3-bubble.r3-you::after{display:none}
.r3-bubble.r3-show{opacity:1}
.r3-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.r3-dark .r3-chip{background:rgb(16 32 34/.94);color:#f1f4ee;box-shadow:0 1px 2px rgb(0 0 0/.45),0 6px 18px rgb(0 0 0/.4)}
.r3-dark .r3-chip.r3-s-good{background:#173a24;color:#e6f7df}.r3-dark .r3-chip.r3-s-bad{background:#45201f;color:#fde6e4}
.r3-dark .r3-ico{box-shadow:0 0 0 2px rgb(255 255 255/.22)}
.r3-dark .r3-bubble{background:#10232a;color:#f1f4ee;box-shadow:0 8px 24px rgb(0 0 0/.45)}
.r3-dark .r3-who{filter:brightness(1.35)}
.r3-dark .r3-pin{box-shadow:0 0 0 3px rgb(16 32 34/.85),0 2px 6px rgb(0 0 0/.5)}
.r3-narrow .r3-chip{font-size:11.5px;padding:3px 8px 3px 4px;gap:4px;max-width:min(150px,46%)}
.r3-narrow .r3-ico{width:16px;height:16px;font-size:10px}
.r3-narrow .r3-s-idle .r3-ico{width:9px;height:9px}
.r3-narrow .r3-bubble{font-size:12.5px;padding:6px 10px 7px;max-width:min(240px,74%)}
.r3-narrow .r3-pin{width:9px;height:9px;margin:-4.5px 0 0 -4.5px}
.r3-still .r3-chip,.r3-still .r3-bubble{transition:none}
`;

function supported() {
  try {
    const c = document.createElement("canvas"), gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return false;
    const x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext();
    return true;
  } catch (e) { return false; }
}
const htmlMotion = () => { const m = document.documentElement.dataset.motion; return MOTIONS.includes(m) ? m : matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "full"; };
const normMotion = m => (MOTIONS.includes(m) ? m : htmlMotion());
// Keyword lists: "word:weight word2" (weight 1 by default). A keyword matches the start of a word in the item label.
const parseKw = s => String(s || "").split(/\s+/).filter(Boolean).map(w => { const [k, n] = w.split(":"); return [k.toLowerCase(), Number(n) || 1]; });
const kwScore = (kw, label) => { const L = " " + String(label || "").toLowerCase().replace(/[^a-z0-9]+/g, " "); let s = 0; for (const [k, n] of kw) if (L.includes(" " + k)) s = Math.max(s, n); return s; };

function mount(el, o = {}) {
  if (!el || !supported()) return false;
  if (R) dispose();
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" }); } catch (e) { return false; }
  try { return build(el, o, renderer); } catch (e) { // leave the mount element as it was
    R = null; try { renderer.domElement.closest(".r3-root")?.remove(); renderer.dispose(); renderer.forceContextLoss(); } catch (e2) { /* already gone */ }
    return false;
  }
}
function build(el, o, renderer) {
  const fac = ROOMS[o.faculty] ? o.faculty : "study", def = ROOMS[fac], A = FCOL[o.faculty] || def.color || "#2a9d8f";
  const dark = !!o.dark, mentorInfo = o.mentor || {}, mname = String(mentorInfo.name || "Your mentor");
  let motion = normMotion(o.motion), station = clamp(Math.round(Number(o.station) || 1), 1, 4);
  renderer.setClearColor(0x000000, 0); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;

  // DOM: everything inside one root in the mount element
  const root = document.createElement("div"); root.className = "r3-root" + (dark ? " r3-dark" : "") + (motion === "off" ? " r3-still" : ""); root.style.setProperty("--r3-fc", A);
  const style = document.createElement("style"); style.className = "r3-style"; style.textContent = CSS;
  const canvas = renderer.domElement; canvas.className = "r3-cv"; canvas.tabIndex = 0;
  canvas.setAttribute("role", "application"); canvas.setAttribute("aria-roledescription", "3D room");
  canvas.setAttribute("aria-label", `${def.name}, a 3D model. ${mname} is here.`);
  const layer = document.createElement("div"); layer.className = "r3-layer";
  const bubble = document.createElement("div"); bubble.className = "r3-bubble"; bubble.setAttribute("aria-hidden", "true");
  const bWho = document.createElement("b"); bWho.className = "r3-who"; const bTxt = document.createElement("span"); bubble.append(bWho, bTxt);
  const sr = document.createElement("div"); sr.className = "r3-sr"; sr.setAttribute("aria-live", "polite");
  layer.append(bubble); root.append(style, canvas, layer, sr); el.append(root);

  // Scene, camera and light
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.3, 120), probe = camera.clone();
  scene.add(new THREE.HemisphereLight(dark ? "#9aa5dd" : "#fff8ec", dark ? "#3e3348" : "#cdbfa6", dark ? 0.95 : 1.55));
  const sun = new THREE.DirectionalLight(dark ? "#b4c0ff" : "#fff1d8", dark ? 0.75 : 2.1);
  sun.position.set(-5, 10, 7); sun.castShadow = true; sun.shadow.mapSize.set(LITE ? 512 : 1024, LITE ? 512 : 1024); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 7, bottom: -7, near: 1, far: 30 }); sun.shadow.camera.updateProjectionMatrix();
  const fill = new THREE.DirectionalLight(dark ? "#ffb07a" : "#dbe8ff", dark ? 0.35 : 0.5); fill.position.set(8, 5, 6);
  scene.add(sun, fill);

  const std = (x = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.82, metalness: 0, ...x });
  const glowTex = canvasTex(64, 64, DRAW.glow), ticks = [], rnd = rand(hash(fac) + 5);
  const statK = new Kit(), wallK = new Kit();
  const ctx = {
    a: A, dark, rnd, k: statK, cur: null,
    tex: (w, h, draw, o2, rep) => canvasTex(w, h, (g, ww, hh, t) => draw(g, ww, hh, t, o2 || {}), rep),
    // a flat picture (screen, poster, paper). k = the kit whose frame it shares, so it follows k.at(). lit: true = shows its own light
    plane(w, h, map, x, y, z, ry = 0, rx = 0, k = null, lit = false) {
      const mat = lit ? new THREE.MeshBasicMaterial({ map, toneMapped: false, color: lit === "glow" || !dark ? "#ffffff" : "#e6e0d6" }) : new THREE.MeshStandardMaterial({ map, roughness: 0.8 });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      let M = tm(x, y, z, ry, rx); if (k && k.M) M = k.M.clone().multiply(M);
      m.applyMatrix4(M); m.receiveShadow = !lit; (ctx.cur || scene).add(m); return m;
    },
    tick(fn) { ticks.push(fn); },
    glow(x, y, z, s, col, op = 0.6) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); sp.position.set(x, y, z); sp.scale.setScalar(s); (ctx.cur || scene).add(sp); return sp; },
  };

  /* ----- The shell: base, floor, back wall with a window, left wall with a door ----- */
  const sh = def.shell || {}, wall = sh.wall || "#f1ece2", band = sh.band || mix(wall, "#000", 0.06), cap = "#f7f1e6", wt = 0.14;
  const win = { x: 1.2, w: 2.6, y: 0.9, h: 1.35, ...(sh.win || {}) }, door = { z: 0.7, w: 1.0, c: "#a7865f", ...(sh.door || {}) };
  statK.box(RW + 0.5, 0.3, RD + 0.5, sh.base || "#6d5a4a", 0, -0.32, -0.02);
  statK.box(RW + 0.52, 0.07, RD + 0.52, A, 0, -0.19, -0.02);
  const floorTex = ctx.tex(512, 512, DRAW.floor, sh.floor || { kind: "wood", a: "#d9b98f", b: "#c4a077" }, sh.floorRep || [2.5, 1.25]);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(RW, RD), new THREE.MeshStandardMaterial({ map: floorTex, roughness: sh.shine ? 0.45 : 0.85 }));
  floor.rotation.x = -PI / 2; floor.position.y = 0.002; floor.receiveShadow = true; scene.add(floor);
  const wx0 = win.x - win.w / 2, wx1 = win.x + win.w / 2, wy1 = win.y + win.h;
  const bw = (x0, x1, y0, y1) => { if (x1 - x0 > 0.001 && y1 - y0 > 0.001) wallK.box(x1 - x0, y1 - y0, wt, wall, (x0 + x1) / 2, y0, Z0 - wt / 2); };
  bw(X0 - wt, wx0, 0, RH); bw(wx1, X1, 0, RH); bw(wx0, wx1, 0, win.y); bw(wx0, wx1, wy1, RH);
  wallK.box(wt, RH, RD + wt, wall, X0 - wt / 2, 0, -wt / 2);
  wallK.box(RW + wt + 0.02, 0.03, wt + 0.02, cap, -wt / 2, RH, Z0 - wt / 2); wallK.box(wt + 0.02, 0.03, RD + wt, cap, X0 - wt / 2, RH, -wt / 2);
  wallK.box(wt + 0.02, RH + 0.03, 0.03, cap, X0 - wt / 2, 0, Z1 + 0.005); wallK.box(0.03, RH + 0.03, wt + 0.02, cap, X1 + 0.005, 0, Z0 - wt / 2);
  if (sh.bandH !== 0) { const bh = sh.bandH || 0.95; // the lower band of paint, with a rail on top
    for (const [x0, x1] of [[X0, wx0], [wx1, X1], [wx0, wx1]]) wallK.box(x1 - x0, Math.min(bh, x0 === wx0 ? win.y : bh), 0.012, band, (x0 + x1) / 2, 0, Z0 + 0.006);
    wallK.box(0.012, bh, RD, band, X0 + 0.006, 0, 0);
    if (sh.rail) { wallK.box(RW, 0.06, 0.04, sh.rail, 0, bh, Z0 + 0.02); wallK.box(0.04, 0.06, RD, sh.rail, X0 + 0.02, bh, 0); }
  }
  wallK.box(RW, 0.09, 0.025, sh.skirt || mix(wall, "#000", 0.25), 0, 0, Z0 + 0.012); wallK.box(0.025, 0.09, RD, sh.skirt || mix(wall, "#000", 0.25), X0 + 0.012, 0, 0);
  // window frame, sill and the view
  const fr = sh.frame || "#fbfaf6";
  statK.box(win.w + 0.16, 0.08, 0.2, fr, win.x, win.y - 0.08, Z0 + 0.04); statK.box(win.w + 0.12, 0.07, wt + 0.04, fr, win.x, wy1, Z0 - wt / 2);
  for (const x of [wx0 - 0.03, wx1 + 0.03]) statK.box(0.07, win.h, wt + 0.04, fr, x, win.y, Z0 - wt / 2);
  statK.box(0.05, win.h, 0.05, fr, win.x, win.y, Z0 - 0.07); statK.box(win.w, 0.05, 0.05, fr, win.x, win.y + win.h * 0.62, Z0 - 0.07);
  const view = ctx.tex(512, 320, DRAW.window, { dark, out: sh.out || "city", a: A });
  ctx.plane(win.w, win.h, view, win.x, win.y + win.h / 2, Z0 - 0.1, 0, 0, null, "glow");
  if (!dark) { const patch = new THREE.Mesh(new THREE.PlaneGeometry(win.w * 1.5, 2.6), new THREE.MeshBasicMaterial({ map: glowTex, color: "#fff1c4", transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending }));
    patch.rotation.x = -PI / 2; patch.position.set(win.x + 0.5, 0.006, Z0 + 1.3); scene.add(patch); }
  if (door.z != null) { // the door on the left wall
    statK.box(0.06, 2.2, door.w + 0.16, sh.doorFrame || "#f4efe6", X0 + 0.03, 0, door.z);
    statK.box(0.05, 2.08, door.w, door.c, X0 + 0.07, 0, door.z);
    statK.box(0.05, 0.45, door.w * 0.5, "#cfe6f1", X0 + 0.1, 1.35, door.z);
    statK.box(0.06, 0.04, 0.16, METAL, X0 + 0.12, 1.0, door.z + door.w * 0.36);
  }
  // wall lamps (warm and lit at dusk)
  const lamps = def.lamps || [[-2.6, 2.15, Z0], [3.8, 2.15, Z0]];
  lamps.forEach(([x, y, z], i) => {
    const onLeft = x <= X0 + 0.01, lx = onLeft ? X0 + 0.22 : x, lz = onLeft ? z : Z0 + 0.22;
    statK.box(onLeft ? 0.08 : 0.3, 0.12, onLeft ? 0.3 : 0.08, METAL, onLeft ? X0 + 0.04 : x, y + 0.02, onLeft ? z : Z0 + 0.04);
    statK.add(new THREE.CylinderGeometry(0.1, 0.18, 0.2, 12, 1, true), dark ? "#ffe2a8" : "#f3ead6", tm(lx, y + 0.1, lz));
    if (dark) { ctx.glow(lx, y + 0.15, lz, 1.1, "#ffc170", 0.85);
      if (i < 2) { const pl = new THREE.PointLight("#ffb46b", 7, 9, 1.3); pl.position.set(onLeft ? X0 + 0.6 : x, y - 0.1, onLeft ? z : Z0 + 0.6); scene.add(pl); } }
  });
  if (dark) { const pool = new THREE.Mesh(new THREE.PlaneGeometry(9, 5), new THREE.MeshBasicMaterial({ map: glowTex, color: "#ff9d4a", transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending }));
    pool.rotation.x = -PI / 2; pool.position.set(0, 0.006, -0.6); scene.add(pool); }
  // a soft contact shadow under the model, so it sits on the page
  const under = new THREE.Mesh(new THREE.PlaneGeometry(RW * 1.3, RD * 1.7), new THREE.MeshBasicMaterial({ map: glowTex, color: dark ? "#000000" : "#2a2418", transparent: true, opacity: dark ? 0.45 : 0.28, depthWrite: false }));
  under.rotation.x = -PI / 2; under.position.y = -0.34; scene.add(under);

  /* ----- Decor and props ----- */
  if (def.decor) def.decor(statK, ctx);
  const props = def.props.map((p, i) => {
    const g = new THREE.Group(), k = new Kit(); ctx.cur = g;
    const r = p.b(k, ctx) || {};
    ctx.cur = null;
    const mat = std({ emissive: new THREE.Color(A), emissiveIntensity: 0 }), mesh = new THREE.Mesh(k.geo(), mat);
    mesh.castShadow = mesh.receiveShadow = true; g.add(mesh); scene.add(g);
    const bb = mesh.geometry.boundingBox, an = r.anchor ? new THREE.Vector3(...r.anchor) : new THREE.Vector3((bb.min.x + bb.max.x) / 2, bb.max.y + 0.08, (bb.min.z + bb.max.z) / 2);
    g.traverse(x => { x.userData.prop = i; });
    return { i, n: p.n, kw: parseKw(p.kw), g, mesh, mat, an, bb, item: null, state: "idle", lift: 0, on: false, chip: null, pin: null, lead: null, cw: 0, ch: 0, bounce: 0 };
  });
  const sm = new THREE.Mesh(statK.geo(), std()); sm.castShadow = true; sm.receiveShadow = true; scene.add(sm);
  const wm = new THREE.Mesh(wallK.geo(), std({ roughness: 0.95 })); wm.receiveShadow = true; scene.add(wm);

  /* ----- The mentor ----- */
  const mp = def.mentor || { x: 1.5, z: 0.4 }, seed = hash(mname + "|" + (mentorInfo.role || ""));
  const man = makePerson({ seed, top: mix(A, "#ffffff", 0.08), extra: GEAR[fac], trousers: def.trousers });
  man.grp.position.set(mp.x, 0, mp.z); man.grp.rotation.y = mp.ry ?? 0.35; scene.add(man.grp);
  const mshadow = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: glowTex, color: "#1d1a14", transparent: true, opacity: dark ? 0.35 : 0.22, depthWrite: false }));
  mshadow.rotation.x = -PI / 2; mshadow.position.set(mp.x, 0.008, mp.z); scene.add(mshadow);
  const headPos = () => new THREE.Vector3(mp.x, 1.95 + man.grp.position.y, mp.z);

  /* ----- Confetti for celebrate() ----- */
  const CN = 140, cpos = new Float32Array(CN * 3), ccol = new Float32Array(CN * 3), cvel = [];
  const CC = [A, "#d4f25b", "#ffd166", "#ffffff", "#4fb3e8", "#f28fb1"];
  for (let i = 0; i < CN; i++) { _c.set(CC[i % CC.length]); ccol.set([_c.r, _c.g, _c.b], i * 3); cvel.push([0, 0, 0]); }
  const cg = new THREE.BufferGeometry(); cg.setAttribute("position", new THREE.BufferAttribute(cpos, 3)); cg.setAttribute("color", new THREE.BufferAttribute(ccol, 3));
  const confetti = new THREE.Points(cg, new THREE.PointsMaterial({ size: 0.11, vertexColors: true, transparent: true, depthWrite: false }));
  confetti.visible = false; confetti.frustumCulled = false; scene.add(confetti);
  let party = null;

  /* ----- Camera: four station presets, fitted to the box size ----- */
  const V = { yaw: 0.3, pitch: 0.45, tx: 0, ty: 1, tz: 0, dist: 20 };
  let anim = null, drag = null, lastTouch = 0, W = 1, H = 1, narrow = false;
  const dragOff = { y: 0, p: 0 };
  const corners = (a, b) => { const r = []; for (const x of [a[0], b[0]]) for (const y of [a[1], b[1]]) for (const z of [a[2], b[2]]) r.push(new THREE.Vector3(x, y, z)); return r; };
  function fitView(pts, yaw, pitch, yr = [-0.93, 0.66], xm = 0.93) {
    const ctr = pts.reduce((s, p) => s.add(p), new THREE.Vector3()).multiplyScalar(1 / pts.length);
    const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
    let d = 22; const t = ctr.clone(), rt = new THREE.Vector3(), up = new THREE.Vector3(), tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    probe.aspect = camera.aspect; probe.updateProjectionMatrix();
    for (let it = 0; it < 12; it++) {
      probe.position.copy(t).addScaledVector(dir, d); probe.lookAt(t); probe.updateMatrixWorld();
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (const p of pts) { _v.copy(p).project(probe); x0 = Math.min(x0, _v.x); x1 = Math.max(x1, _v.x); y0 = Math.min(y0, _v.y); y1 = Math.max(y1, _v.y); }
      rt.setFromMatrixColumn(probe.matrixWorld, 0); up.setFromMatrixColumn(probe.matrixWorld, 1);
      const hh = d * tan, hw = hh * probe.aspect;
      t.addScaledVector(rt, (x0 + x1) / 2 * hw).addScaledVector(up, ((y0 + y1) / 2 - (yr[0] + yr[1]) / 2) * hh);
      d = clamp(d * Math.max((x1 - x0) / (2 * xm), (y1 - y0) / (yr[1] - yr[0])), 3, 60);
    }
    return { yaw, pitch, tx: t.x, ty: t.y, tz: t.z, dist: d };
  }
  const mentorPts = () => [new THREE.Vector3(mp.x - 0.3, 0, mp.z), new THREE.Vector3(mp.x + 0.3, 2.0, mp.z)];
  function preset(n) {
    const yo = narrow ? 0.14 : 0, po = narrow ? 0.06 : 0;
    if (n === 2) return fitView(corners(...(def.s2 || [[X0, 0, Z0], [0.6, 2.3, Z1 * 0.5]])), (def.y2 ?? 0.62) + yo, 0.4 + po);
    if (n === 3) {
      const on = props.filter(p => p.item), use = on.length ? on : props, pts = mentorPts();
      for (const p of use) { const b = p.bb; pts.push(new THREE.Vector3(b.min.x, 0, b.min.z), new THREE.Vector3(b.max.x, 0, b.max.z), p.an.clone().setY(p.an.y + 0.25)); }
      return fitView(pts, (def.y3 ?? 0.26) + yo, 0.58 + po, [-0.95, 0.62]);
    }
    if (n === 4) return fitView(corners([Math.min(wx0 - 0.9, def.s4x ?? 9), 0, Z0], [wx1 + 0.9, wy1 + 0.25, Z0 + 1.4]), (def.y4 ?? 0.06) + yo * 0.5, 0.26 + po);
    return fitView(corners([X0 - 0.2, -0.32, Z0 - 0.15], [X1 + 0.2, RH, Z1 + 0.2]).concat(mentorPts()), (def.y1 ?? 0.3) + yo, 0.37 + po);
  }
  function goStation(n, ms) {
    station = n; const to = preset(n);
    if (motion === "off" || !ms) { Object.assign(V, to); anim = null; invalidate(); return; }
    anim = { from: { ...V }, to, t0: performance.now(), ms: motion === "calm" ? Math.min(ms, 650) : ms }; invalidate();
  }
  function place() {
    const sway = motion === "full" && !drag ? Math.sin(clock * 0.21) * 0.03 : 0, yaw = V.yaw + dragOff.y + sway, pitch = clamp(V.pitch + dragOff.p, 0.12, 1.1);
    camera.position.set(V.tx + Math.sin(yaw) * Math.cos(pitch) * V.dist, V.ty + Math.sin(pitch) * V.dist, V.tz + Math.cos(yaw) * Math.cos(pitch) * V.dist);
    camera.lookAt(V.tx, V.ty, V.tz);
  }

  /* ----- Spots: label chips, pins and leader lines ----- */
  let compiling = false, lastR = 0, hover = -1, kbd = -1, clock = 0, last = performance.now(), raf = 0, hot = 3, visible = !document.hidden, onscreen = true, bubbleOn = false, bubbleT = 0, bRect = null, waveT = motion === "off" ? -1 : 0, ptr = null, ptrDirty = false;
  const spotList = () => props.filter(p => p.item);
  const stateWord = { idle: "", seen: ", checked", key: ", key clue", good: ", right", bad: ", not right" };
  function chipFor(p) {
    const b = document.createElement("button"); b.type = "button"; b.className = "r3-chip r3-tail r3-s-" + p.state; b.tabIndex = -1;
    const ic = document.createElement("span"); ic.className = "r3-ico"; ic.setAttribute("aria-hidden", "true");
    const tx = document.createElement("span"); tx.className = "r3-tx"; tx.textContent = p.item.label;
    b.append(ic, tx); b.title = p.item.label; b.setAttribute("aria-label", p.item.label + stateWord[p.state]);
    b.addEventListener("click", e => { e.preventDefault(); pick(p.i); });
    b.addEventListener("pointerenter", () => { hover = p.i; invalidate(); });
    b.addEventListener("pointerleave", () => { if (hover === p.i) hover = -1; invalidate(); });
    const pin = document.createElement("span"); pin.className = "r3-pin r3-s-" + p.state; pin.setAttribute("aria-hidden", "true");
    const lead = document.createElement("span"); lead.className = "r3-lead"; lead.setAttribute("aria-hidden", "true");
    layer.insertBefore(lead, bubble); layer.insertBefore(pin, bubble); layer.insertBefore(b, bubble);
    p.chip = b; p.pin = pin; p.lead = lead; p.cw = 0; p.on = false;
  }
  function dropChip(p) { for (const k of ["chip", "pin", "lead"]) if (p[k]) { p[k].remove(); p[k] = null; } p.item = null; p.state = "idle"; }
  function setSpots(items) {
    for (const p of props) dropChip(p);
    hover = kbd = -1; lookAt = -1;
    const list = (Array.isArray(items) ? items : []).filter(x => x && x.id != null).slice(0, 8), out = {}, free = new Set(props.map(p => p.i)), left = new Set(list.map((_, i) => i));
    const pairs = [], give = (i, pi) => { left.delete(i); free.delete(pi); props[pi].item = { id: String(list[i].id), label: String(list[i].label ?? list[i].id) }; };
    list.forEach((it, i) => props.forEach(p => { const s = kwScore(p.kw, it.label); if (s > 0) pairs.push([s, i, p.i]); }));
    pairs.sort((a, b) => b[0] - a[0] || a[1] - b[1] || a[2] - b[2]);
    for (const [, i, pi] of pairs) if (left.has(i) && free.has(pi)) give(i, pi);
    for (const i of [...left]) { const pi = [...free][0]; if (pi == null) break; give(i, pi); }
    for (const p of props) if (p.item) { chipFor(p); out[p.item.id] = p.n; }
    for (const it of list) if (!(String(it.id) in out)) out[String(it.id)] = null;
    if (station === 3) goStation(3, 900);
    invalidate(); return out;
  }
  const STC = { key: "#f2a516", good: "#3e9b4f", bad: "#d64545" };
  function markSpot(id, state) {
    const p = props.find(q => q.item && q.item.id === String(id)); if (!p) return;
    p.state = STATES.includes(state) ? state : "idle";
    for (const e of [p.chip, p.pin]) e.className = e.className.replace(/r3-s-\w+/, "r3-s-" + p.state);
    p.chip.setAttribute("aria-label", p.item.label + stateWord[p.state]); p.cw = 0;
    if (p.state === "good" || p.state === "bad" || p.state === "key") p.bounce = 1;
    invalidate();
  }
  function pick(i) {
    const p = props[i]; if (!p || !p.item) return;
    p.bounce = 1; lookAt = i; invalidate();
    const id = p.item.id;
    try { if (typeof o.onPick === "function") o.onPick(id); } finally { window.dispatchEvent(new CustomEvent("tryspot", { detail: { id } })); }
  }
  function placeChips() {
    const items = [];
    for (const p of spotList()) {
      _v.copy(p.an); _v.y += p.g.position.y; _v.project(camera);
      const x = (_v.x * 0.5 + 0.5) * W, y = (-_v.y * 0.5 + 0.5) * H, on = p.i === hover || p.i === kbd;
      if (p.on !== on) { p.on = on; p.chip.classList.toggle("r3-on", on); p.cw = 0; }
      if (!p.cw) { p.cw = p.chip.offsetWidth; p.ch = p.chip.offsetHeight; }
      items.push({ p, x, y, vis: _v.z < 1 && x > -4 && x < W + 4 && y > -4 && y < H + 4, pri: on ? 0 : p.state === "idle" ? 2 : 1 });
    }
    items.sort((a, b) => a.pri - b.pri || a.x - b.x);
    const placed = bubbleOn && bRect ? [bRect] : [], pins = items.filter(i => i.vis).map(it => [it.x - 7, it.y - 7, it.x + 7, it.y + 7, it.p]);
    const clash = (L, T, w, h, self) => placed.some(r => L < r[2] + 3 && L + w > r[0] - 3 && T < r[3] + 3 && T + h > r[1] - 3) || pins.some(r => r[4] !== self && L < r[2] && L + w > r[0] && T < r[3] && T + h > r[1]);
    for (const it of items) {
      const { p } = it, w = p.cw, h = p.ch;
      p.pin.style.display = it.vis ? "" : "none";
      if (!it.vis) { p.chip.classList.add("r3-off"); p.lead.style.display = "none"; continue; }
      p.chip.classList.remove("r3-off");
      p.pin.style.transform = `translate(${it.x.toFixed(1)}px,${it.y.toFixed(1)}px)`;
      const cx = x => clamp(x, w / 2 + 4, W - w / 2 - 4), gap = 12;
      const cand = [[it.x, it.y - gap - h], [it.x, it.y - gap - h * 2 - 6], [it.x - w * 0.6 - 8, it.y - gap - h * 0.6], [it.x + w * 0.6 + 8, it.y - gap - h * 0.6], [it.x, it.y + gap], [it.x - w / 2 - 14, it.y - h / 2], [it.x + w / 2 + 14, it.y - h / 2], [it.x, it.y - gap - h * 3 - 12], [it.x - w * 0.6 - 8, it.y + gap], [it.x + w * 0.6 + 8, it.y + gap]];
      let best = null;
      for (let c = 0; c < cand.length; c++) { const X = cx(cand[c][0]), T = clamp(cand[c][1], 4, H - h - 4); if (!clash(X - w / 2, T, w, h, p)) { best = [X, T, c]; break; } }
      if (!best) { // crowded: the free place nearest to the spot, anywhere in the box
        let bd = 1e9;
        for (let T = 4; T <= H - h - 4; T += Math.max(6, h / 2)) for (let X = w / 2 + 4; X <= W - w / 2 - 4; X += 14) {
          const dd = Math.hypot(X - it.x, (T + h / 2 - it.y) * 1.3); if (dd < bd && !clash(X - w / 2, T, w, h, p)) { bd = dd; best = [X, T, 50]; } }
      }
      if (!best) best = [cx(it.x), clamp(it.y - gap - h, 4, H - h - 4), 99];
      const [X, T, c] = best; placed.push([X - w / 2, T, X + w / 2, T + h]);
      p.chip.style.transform = `translate(${(X - w / 2).toFixed(1)}px,${T.toFixed(1)}px)`;
      const tail = c === 0 && Math.abs(X - it.x) < 2 && Math.abs(T - (it.y - gap - h)) < 1; p.chip.classList.toggle("r3-tail", tail);
      if (tail) p.lead.style.display = "none";
      else {
        const ex = clamp(it.x, X - w / 2 + 12, X + w / 2 - 12), ey = clamp(it.y, T, T + h), dx = ex - it.x, dy = ey - it.y, L = Math.hypot(dx, dy);
        p.lead.style.display = L > 7 ? "" : "none"; p.lead.style.width = `${L.toFixed(1)}px`;
        p.lead.style.transform = `translate(${it.x.toFixed(1)}px,${(it.y - 1).toFixed(1)}px) rotate(${Math.atan2(dy, dx).toFixed(3)}rad)`;
      }
    }
  }

  /* ----- Speech bubble ----- */
  let who = "mentor";
  function say(text, so = {}) {
    clearTimeout(bubbleT);
    let s = String(text ?? "").replace(/\s+/g, " ").trim();
    if (!s) { bubble.classList.remove("r3-show"); bubbleOn = false; invalidate(); return; }
    if (s.length > 110) s = s.slice(0, 109).trimEnd() + "…";
    who = so.who === "you" ? "you" : "mentor";
    bWho.textContent = who === "you" ? "You" : mname; bTxt.textContent = s; bubble.classList.toggle("r3-you", who === "you");
    bubble.classList.add("r3-show"); bubbleOn = true;
    if (who === "mentor") lookAt = -2;
    if (Number(so.ms) > 0) bubbleT = setTimeout(() => { bubble.classList.remove("r3-show"); bubbleOn = false; invalidate(); }, Number(so.ms));
    invalidate();
  }
  function placeBubble() {
    if (!bubbleOn) { bRect = null; return; }
    const bw = bubble.offsetWidth, bh = bubble.offsetHeight;
    if (who === "you") { const x = W - bw - 10, y = H - bh - 10; bubble.style.transform = `translate(${x}px,${y}px)`; bRect = [x, y, x + bw, y + bh]; return; }
    _v.copy(headPos()).project(camera);
    const x = (_v.x * 0.5 + 0.5) * W, y = (-_v.y * 0.5 + 0.5) * H, cy = clamp(y - 6, bh + 6, H - 6);
    const pins = spotList().map(p => { _v2.copy(p.an); _v2.y += p.g.position.y; _v2.project(camera); return [(_v2.x * 0.5 + 0.5) * W, (-_v2.y * 0.5 + 0.5) * H]; });
    let cx = x, best = 1e9; // slide the bubble sideways so it covers as few spots as it can
    for (const off of [0, -0.35, 0.35, -0.7, 0.7]) { const c = clamp(x + off * bw, bw / 2 + 6, W - bw / 2 - 6), n = pins.filter(([px, py]) => px > c - bw / 2 - 14 && px < c + bw / 2 + 14 && py > cy - bh - 40 && py < cy + 14).length + Math.abs(off) * 0.4;
      if (n < best) { best = n; cx = c; } }
    bubble.style.setProperty("--tx", `${clamp(x - cx + bw / 2, 16, bw - 16).toFixed(0)}px`);
    bubble.style.transform = `translate(${(cx - bw / 2).toFixed(1)}px,${(cy - bh).toFixed(1)}px)`;
    bRect = [cx - bw / 2, cy - bh, cx + bw / 2, cy + 8];
  }

  /* ----- Per frame ----- */
  let lookAt = -1, headYaw = 0;
  function update(dt, now) {
    const sp = motion === "full" ? 1 : motion === "calm" ? 0.5 : 0, dts = dt * sp;
    clock += dts;
    if (anim) { const k = Math.min(1, (now - anim.t0) / anim.ms), e = ease(k); for (const key in anim.to) V[key] = anim.from[key] + (anim.to[key] - anim.from[key]) * e; if (k >= 1) anim = null; }
    if (!drag && motion !== "off" && now - lastTouch > 3500 && (dragOff.y || dragOff.p)) { dragOff.y *= 1 - Math.min(1, dt * 2); dragOff.p *= 1 - Math.min(1, dt * 2); if (Math.abs(dragOff.y) + Math.abs(dragOff.p) < 0.002) dragOff.y = dragOff.p = 0; }
    place();
    if (ptrDirty && !drag) { ptrDirty = false; const h = ptr ? hit(ptr[0], ptr[1]) : -1; if (h !== hover && !(hover >= 0 && props[hover].chip && props[hover].chip.matches(":hover"))) hover = h; canvas.style.cursor = h >= 0 ? "pointer" : "grab"; }
    const snap = motion === "off" ? 1 : Math.min(1, dt * 10);
    for (const p of props) {
      const on = p.item && (p.i === hover || p.i === kbd) ? 1 : 0;
      p.lift += (on * 0.1 - p.lift) * snap; if (Math.abs(p.lift - on * 0.1) < 0.001) p.lift = on * 0.1;
      if (p.bounce > 0) p.bounce = motion === "off" ? 0 : Math.max(0, p.bounce - dt * 2.2);
      p.g.position.y = p.lift + Math.sin(p.bounce * PI) * 0.12;
      const sc = STC[p.state], gl = sc ? 0.3 + (motion === "full" ? 0.1 * Math.sin(now / 260) : 0) : on * 0.3;
      p.mat.emissive.set(sc || A); p.mat.emissiveIntensity = p.item ? gl : 0;
    }
    // the mentor breathes, looks around and waves on arrival
    const t = clock;
    man.body.scale.y = 1 + Math.sin(t * 2.1) * 0.012; man.head.position.y = 1.6 + Math.sin(t * 2.1) * 0.01;
    let ty = motion === "off" ? 0 : Math.sin(t * 0.45) * 0.45 + Math.sin(t * 1.3) * 0.08;
    const li = lookAt >= 0 ? lookAt : hover >= 0 ? hover : kbd;
    if (li >= 0 && props[li]) { const q = props[li].an; ty = Math.atan2(q.x - mp.x, q.z - mp.z) - man.grp.rotation.y; }
    else if (lookAt === -2) ty = Math.atan2(camera.position.x - mp.x, camera.position.z - mp.z) - man.grp.rotation.y;
    ty = clamp(Math.atan2(Math.sin(ty), Math.cos(ty)), -1.1, 1.1);
    headYaw += (ty - headYaw) * (motion === "off" ? 1 : Math.min(1, dt * 3)); man.head.rotation.y = headYaw;
    let ar = 0.12, al = -0.12, jump = 0;
    if (waveT >= 0 && motion !== "off") { waveT += dt; const k = waveT / 2.2; if (k < 1) { const up = Math.sin(Math.min(1, k * 3) * PI / 2) * (k > 0.8 ? (1 - k) / 0.2 : 1); ar = 0.12 + up * 2.5 + Math.sin(waveT * 11) * 0.25 * up; } else waveT = -1; }
    if (party) { const k = (now - party.t0) / 2200; if (k >= 1) { party = null; confetti.visible = false; } else {
      jump = motion === "full" ? Math.max(0, Math.sin(Math.min(1, k * 2.4) * PI)) * 0.28 : 0; const up = k < 0.75 ? 1 : (1 - k) / 0.25; ar = 0.12 + 2.6 * up; al = -0.12 - 2.6 * up;
      const pa = cg.attributes.position; for (let i = 0; i < CN; i++) { const v = cvel[i]; v[1] -= 4.5 * dt; pa.array[i * 3] += v[0] * dt; pa.array[i * 3 + 1] += v[1] * dt; pa.array[i * 3 + 2] += v[2] * dt; }
      pa.needsUpdate = true; confetti.material.opacity = Math.min(1, (1 - k) * 3); } }
    man.armR.rotation.z = ar; man.armL.rotation.z = al; man.grp.position.y = jump; mshadow.scale.setScalar(1 - jump);
    for (const f of ticks) f(clock, dts);
    placeBubble(); placeChips();
  }
  function celebrate() {
    if (motion === "off") return;
    const n = motion === "calm" ? 50 : CN, pa = cg.attributes.position, h = headPos();
    for (let i = 0; i < CN; i++) {
      const a = rnd() * TAU, s = 1 + rnd() * 2.2, on = i < n;
      pa.array.set(on ? [h.x, h.y + 0.2, h.z] : [0, -50, 0], i * 3); cvel[i] = on ? [Math.cos(a) * s, 2.2 + rnd() * 2.6, Math.sin(a) * s] : [0, 0, 0];
    }
    pa.needsUpdate = true; confetti.visible = true; party = { t0: performance.now() }; invalidate();
  }

  /* ----- Input ----- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hit(x, y) {
    const r = canvas.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hs = ray.intersectObjects(spotList().map(p => p.g), true);
    return hs.length ? hs[0].object.userData.prop ?? -1 : -1;
  }
  const onDown = e => { drag = { x: e.clientX, y: e.clientY, oy: dragOff.y, op: dragOff.p, moved: false, id: e.pointerId }; lastTouch = performance.now(); };
  const onMove = e => {
    if (drag && e.pointerId === drag.id) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) > 6) drag.moved = true;
      if (drag.moved) { dragOff.y = clamp(drag.oy - dx * 0.004, -0.35, 0.35); if (e.pointerType === "mouse") dragOff.p = clamp(drag.op + dy * 0.003, -0.15, 0.15); lastTouch = performance.now(); invalidate(); }
    }
    if (e.target === canvas) { ptr = [e.clientX, e.clientY]; ptrDirty = true; invalidate(); }
  };
  const onUp = e => { const d = drag; if (!d || e.pointerId !== d.id) return; drag = null; lastTouch = performance.now(); if (!d.moved && e.type === "pointerup" && e.target === canvas) { const i = hit(e.clientX, e.clientY); if (i >= 0) pick(i); } invalidate(); };
  const onLeave = () => { ptr = null; ptrDirty = true; invalidate(); };
  const announce = p => { const L = spotList(); sr.textContent = `${p.item.label}${stateWord[p.state]}. ${L.indexOf(p) + 1} of ${L.length}. Press Enter to pick.`; };
  const onKey = e => {
    const L = spotList().sort((a, b) => a.an.x - b.an.x || a.an.z - b.an.z), k = e.key; if (!L.length) return;
    let j = L.findIndex(p => p.i === kbd);
    if (k === "ArrowRight" || k === "ArrowDown") j = (j + 1) % L.length;
    else if (k === "ArrowLeft" || k === "ArrowUp") j = j < 0 ? L.length - 1 : (j - 1 + L.length) % L.length;
    else if (k === "Home") j = 0; else if (k === "End") j = L.length - 1;
    else if ((k === "Enter" || k === " ") && kbd >= 0) { e.preventDefault(); pick(kbd); return; }
    else if (k === "Escape" && kbd >= 0) { kbd = -1; invalidate(); return; }
    else return;
    e.preventDefault(); kbd = L[j].i; lookAt = -1; announce(L[j]); invalidate();
  };
  const onBlur = () => { kbd = -1; invalidate(); };
  const onFocus = () => { const n = spotList().length; sr.textContent = n ? `${n} things to tap. Use the arrow keys.` : canvas.getAttribute("aria-label"); };
  canvas.addEventListener("pointerdown", onDown); canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("keydown", onKey); canvas.addEventListener("blur", onBlur); canvas.addEventListener("focus", onFocus);
  window.addEventListener("pointermove", onMove); window.addEventListener("pointerup", onUp); window.addEventListener("pointercancel", onUp);

  const resize = () => {
    W = Math.max(1, root.clientWidth); H = Math.max(1, root.clientHeight); narrow = W / H < 1.9;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, WEAK ? 1.25 : W < 700 ? 1.5 : 2));
    renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
    root.classList.toggle("r3-narrow", W < 560);
    for (const p of props) p.cw = 0;
    const to = preset(station); if (anim) anim.to = to; else Object.assign(V, to);
    invalidate();
  };
  const ro = new ResizeObserver(resize); ro.observe(root);
  const io = new IntersectionObserver(es => { onscreen = es[es.length - 1].isIntersecting; go(); }); io.observe(root);
  const onVis = () => { visible = !document.hidden; go(); };
  document.addEventListener("visibilitychange", onVis);
  function frame(now) {
    raf = 0; if (!R || R.scene !== scene || compiling) return;
    if (LITE && !drag && !anim && !party && now - lastR < 30) { raf = requestAnimationFrame(frame); return; } // phone: ambient motion at 30 frames a second, a finger or a move at full rate
    const dt = Math.min(0.05, (now - last) / 1000); last = now; lastR = now;
    update(dt, now); renderer.render(scene, camera);
    if (motion !== "off" || anim || party) hot = 3; else hot--;
    if (hot > 0) go();
  }
  function go() { if (!raf && visible && onscreen && R && R.scene === scene) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function invalidate() { hot = Math.max(hot, 3); go(); }
  function setMotion(level) {
    const m = normMotion(level); if (m === motion) return;
    motion = m; root.classList.toggle("r3-still", m === "off");
    if (m === "off") { if (anim) { Object.assign(V, anim.to); anim = null; } waveT = -1; if (party) { party = null; confetti.visible = false; } }
    invalidate();
  }

  R = {
    scene, renderer, root,
    setStation: n => { n = clamp(Math.round(Number(n) || 1), 1, 4); if (n !== station || anim) goStation(n, 1300); },
    setMotion, say, setSpots, markSpot, celebrate,
    clearSpots() { for (const p of props) dropChip(p); hover = kbd = -1; if (station === 3) goStation(3, 700); invalidate(); },
    stats() { const r = renderer.info.render; return { calls: r.calls, triangles: r.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, motion }; },
    stop() {
      cancelAnimationFrame(raf); raf = 0; clearTimeout(bubbleT); ro.disconnect(); io.disconnect();
      document.removeEventListener("visibilitychange", onVis); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onUp);
    },
  };
  resize();
  update(0, performance.now());
  renderer.render(scene, camera);
  go();
  return true;
}

function dispose() {
  if (!R) return;
  const r = R; R = null;
  r.stop();
  r.scene.traverse(x => {
    if (x.geometry) x.geometry.dispose();
    for (const m of [].concat(x.material || [])) { if (m.map) m.map.dispose(); m.dispose(); }
  });
  r.renderer.renderLists.dispose(); r.renderer.dispose(); r.renderer.forceContextLoss();
  r.root.remove();
}

window.TryRoom3D = {
  version: 1, supported, mount, dispose,
  mounted: () => !!R,
  setStation: n => { if (R) R.setStation(n); },
  setMotion: level => { if (R) R.setMotion(level); },
  say: (text, o) => { if (R) R.say(text, o || {}); },
  setSpots: items => (R ? R.setSpots(items) : {}),
  markSpot: (id, state) => { if (R) R.markSpot(id, state); },
  clearSpots: () => { if (R) R.clearSpots(); },
  celebrate: () => { if (R) R.celebrate(); },
  stats: () => (R ? R.stats() : null),
};
window.dispatchEvent(new CustomEvent("tryroom3d", { detail: { version: 1 } }));
