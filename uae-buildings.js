import * as THREE from "./vendor/three.module.js";
/* Tryversity v6: signature buildings of 23 UAE universities as low-poly models, built from code only (no model files, no
   image files, no logos, no lettering). three.js r187 (MIT), vendored in ./vendor. Other modules use it only through
   window.TryUAEBuildings (version 1); it fires "tryuaebuildings" on window when ready.
   Every model fits a 12 x 12 footprint (x, z), up to 14 high, sits on y = 0, main facade towards +z.
   Parts are merged by material: body, windows, glass, water, glow (5 draw calls at most, in both detail levels). */

const TAU = Math.PI * 2, PI = Math.PI, HP = PI / 2;
const rand = seed => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hash = s => { let h = 2166136261; for (const ch of String(s || "")) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const _c = new THREE.Color();
const WDAY = ["#bcd9e8", "#cfe6f1", "#aecfe2"], WLIT = ["#ffd98a", "#ffe7aa", "#ffc96e"], WOFF = "#3e4063";
const G = { grass: "#9fcf7f", grass2: "#8cc26f", pave: "#e9e0cd", pave2: "#dbd1bc", sand: "#e8d6b0", road: "#b4afa6", hedge: "#5a9748", curb: "#d8cfbd" };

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
    if (!g.attributes.normal) g.computeVertexNormals();
    const P = g.attributes.position.array, N = g.attributes.normal.array;
    _c.set(color);
    for (let i = 0; i < P.length; i += 3) { this.p.push(P[i], P[i + 1], P[i + 2]); this.n.push(N[i], N[i + 1], N[i + 2]); this.c.push(_c.r, _c.g, _c.b); }
    g.dispose();
    return this;
  }
  tri(a, b, d, color) {
    const e1 = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), e2 = new THREE.Vector3(d[0] - a[0], d[1] - a[1], d[2] - a[2]), nn = e1.cross(e2).normalize();
    _c.set(color);
    for (const q of [a, b, d]) { this.p.push(q[0], q[1], q[2]); this.n.push(nn.x, nn.y, nn.z); this.c.push(_c.r, _c.g, _c.b); }
  }
  quad(a, b, c, d, color) { this.tri(a, b, c, color); this.tri(a, c, d, color); }
  box(w, h, d, c, x = 0, y = 0, z = 0, ry = 0) { return this.add(new THREE.BoxGeometry(w, h, d), c, tm(x, y + h / 2, z, ry)); }
  boxm(w, h, d, c, m) { return this.add(new THREE.BoxGeometry(w, h, d), c, m); }
  cyl(rt, rb, h, c, x = 0, y = 0, z = 0, seg = 16, ry = 0) { return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), c, tm(x, y + h / 2, z, ry)); }
  ball(r, c, x = 0, y = 0, z = 0, ws = 10, hs = 6, sy = 1) { return this.add(new THREE.SphereGeometry(r, ws, hs), c, tm(x, y, z, 0, 0, 0, 1, sy, 1)); }
  dome(r, c, x = 0, y = 0, z = 0, seg = 18, sy = 1) { return this.add(new THREE.SphereGeometry(r, seg, Math.max(3, seg >> 2), 0, TAU, 0, HP), c, tm(x, y, z, 0, 0, 0, 1, sy, 1)); }
  lathe(pts, c, x = 0, y = 0, z = 0, seg = 16) { return this.add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg), c, tm(x, y, z)); }
  shape(sh, depth, c, m, cs = 8) { // extrude a shape along +z, centred on z = 0
    const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: cs }); g.translate(0, 0, -depth / 2);
    return this.add(g, c, m);
  }
  plan(pts, h, c, y = 0, holes = null, cs = 8) { // extrude a plan polygon [x, z] upwards from y to y + h
    const sh = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
    if (holes) for (const hp of holes) sh.holes.push(new THREE.Path(hp.map(p => new THREE.Vector2(p[0], p[1]))));
    const g = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false, curveSegments: cs }); g.rotateX(HP); g.translate(0, y + h, 0);
    return this.add(g, c);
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

// Arch outline: rectangle with a round or pointed top, base centre at (x0, y0).
function archPath(p, w, h, pointed, x0 = 0, y0 = 0) {
  const r = w / 2, hs = Math.max(0.01, h - (pointed ? w * 0.8 : r));
  p.moveTo(x0 - r, y0); p.lineTo(x0 + r, y0); p.lineTo(x0 + r, y0 + hs);
  if (pointed) { const k = y0 + hs + (h - hs) * 0.62; p.quadraticCurveTo(x0 + r, k, x0, y0 + h); p.quadraticCurveTo(x0 - r, k, x0 - r, y0 + hs); }
  else p.absarc(x0, y0 + hs, r, 0, PI, false);
  p.lineTo(x0 - r, y0);
  return p;
}
// A screen wall of span x h with n arches cut up from its foot (an arcade front), centred on x = 0, foot on y = 0.
function arcadeShape(span, h, n, aw, ah, pointed) {
  const s = new THREE.Shape(), bw = span / n, r = aw / 2, hs = ah - (pointed ? aw * 0.8 : r);
  s.moveTo(-span / 2, 0);
  for (let i = 0; i < n; i++) {
    const x = -span / 2 + (i + 0.5) * bw;
    s.lineTo(x - r, 0); s.lineTo(x - r, hs);
    if (pointed) { const k = hs + (ah - hs) * 0.62; s.quadraticCurveTo(x - r, k, x, ah); s.quadraticCurveTo(x + r, k, x + r, hs); }
    else s.absarc(x, hs, r, PI, 0, true);
    s.lineTo(x + r, 0);
  }
  s.lineTo(span / 2, 0); s.lineTo(span / 2, h); s.lineTo(-span / 2, h); s.lineTo(-span / 2, 0);
  return s;
}
// Ogive (pointed) or elliptic dome profile for a lathe, base radius r, height h.
function domeProfile(r, h, n = 8) {
  const pts = [];
  if (h > r * 1.02) {
    const R = (r * r + h * h) / (2 * r), t1 = Math.acos((R - r) / R);
    for (let i = 0; i <= n; i++) { const t = (i / n) * t1; pts.push([Math.max(0, r - R + R * Math.cos(t)), R * Math.sin(t)]); }
  } else for (let i = 0; i <= n; i++) { const t = (i / n) * HP; pts.push([r * Math.cos(t), h * Math.sin(t)]); }
  pts[pts.length - 1][0] = 0;
  return pts;
}

// The build context: kits per material plus helpers that know the detail level and the theme.
function makeCtx(o, seed) {
  const hi = o.detail !== "low", dark = !!o.dark, rnd = rand(seed);
  const K = { b: new Kit(), w: new Kit(), g: new Kit(), a: new Kit(), l: new Kit() };
  const c = { K, hi, dark, rnd, seg: n => (hi ? n : Math.max(6, Math.round(n / 2))) };
  const pick = day => (Array.isArray(day) ? day[(rnd() * day.length) | 0] : day);
  // windows: glass by day (pale, or the colour asked for), warm and mostly lit at night
  c.wcol = (day, litP = 0.72) => (dark ? (rnd() < litP ? WLIT[(rnd() * 3) | 0] : WOFF) : day ? pick(day) : WDAY[(rnd() * 3) | 0]);
  c.win = (geo, m, day, litP) => K.w.add(geo, c.wcol(day, litP), m);
  c.wbox = (fr, x, y, w, h, day, d = 0.05, litP) => c.win(new THREE.BoxGeometry(w, h, d), fr.clone().multiply(tm(x, y + h / 2, d / 2 - 0.012)), day, litP);
  c.grid = (fr, cols, rows, sx, sy, ww, wh, y0, day, skip, litP) => {
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) { const x = (i - (cols - 1) / 2) * sx; if (!skip || !skip(x, r, i)) c.wbox(fr, x, y0 + r * sy, ww, wh, day, 0.05, litP); }
  };
  // rows of windows across a face of width span: separate windows in high detail, one strip per floor in low
  c.rows = (fr, span, rows, sy, wh, y0, day, o2 = {}) => {
    const sx = o2.sx || 0.42, cols = Math.max(1, Math.floor((span - 0.2) / sx));
    if (hi && !o2.strip) c.grid(fr, cols, rows, sx, sy, o2.ww || sx * 0.6, wh, y0, day, o2.skip);
    else for (let r = 0; r < rows; r++) c.wbox(fr, 0, y0 + r * sy, cols * sx - sx * 0.3, wh, day);
  };
  c.F = (cx, cz, W, D) => ({ f: tm(cx, 0, cz + D / 2, 0), b: tm(cx, 0, cz - D / 2, PI), r: tm(cx + W / 2, 0, cz, HP), l: tm(cx - W / 2, 0, cz, -HP) });
  c.ring4 = (cx, cz, W, D, rows, sy, wh, y0, o2 = {}) => {
    const f = c.F(cx, cz, W, D), faces = o2.faces || "fblr";
    for (const k of faces) c.rows(f[k], k === "f" || k === "b" ? W : D, rows, sy, wh, y0, o2.day, o2);
  };
  c.archWin = (fr, x, y, w, h, pointed, day, d = 0.05) => K.w.shape(archPath(new THREE.Shape(), w, h, pointed), d, c.wcol(day), fr.clone().multiply(tm(x, y, d / 2 - 0.012)), hi ? 6 : 3);
  c.arcade = (fr, span, h, n, aw, ah, depth, color, pointed) => K.b.shape(arcadeShape(span, h, n, aw, ah, pointed), depth, color, fr, hi ? 6 : 3);
  c.pad = (w, d, color, x = 0, z = 0, h = 0.08) => K.b.box(w, h, d, color, x, 0, z);
  c.patch = (w, d, color, x = 0, z = 0, y = 0.08, h = 0.03) => K.b.box(w, h, d, color, x, y, z);
  c.disc = (r, color, x, z, y = 0.08, h = 0.03, seg = 24) => K.b.cyl(r, r, h, color, x, y, z, c.seg(seg));
  c.palm = (x, z, h = 1.5, s = 1, y = 0.08) => {
    const lean = (rnd() - 0.5) * 0.3, la = rnd() * TAU, tx = x + Math.cos(la) * lean, tz = z + Math.sin(la) * lean, top = y + h;
    if (hi) {
      const n = 3;
      for (let i = 0; i < n; i++) {
        const t0 = i / n, t1 = (i + 1) / n, x0 = x + (tx - x) * t0 * t0, z0 = z + (tz - z) * t0 * t0, x1 = x + (tx - x) * t1 * t1, z1 = z + (tz - z) * t1 * t1, L = Math.hypot(x1 - x0, h / n, z1 - z0);
        K.b.add(new THREE.CylinderGeometry(0.06 * s * (1.25 - t1 * 0.4), 0.06 * s * (1.25 - t0 * 0.4), L, 6), i % 2 ? "#8a6a4a" : "#7d5f42", tm((x0 + x1) / 2, y + h * (t0 + t1) / 2, (z0 + z1) / 2, Math.atan2(x1 - x0, z1 - z0), Math.atan2(Math.hypot(x1 - x0, z1 - z0), h / n)));
      }
    } else K.b.add(new THREE.CylinderGeometry(0.055 * s, 0.075 * s, h, 5), "#86664a", tm((x + tx) / 2, y + h / 2, (z + tz) / 2, Math.atan2(tx - x, tz - z), Math.atan2(lean, h)));
    const n = hi ? 8 : 5, a0 = rnd() * TAU, L = 0.78 * s;
    for (let i = 0; i < n; i++) {
      const a = a0 + (i / n) * TAU, d = 0.35 + (i % 2) * 0.35, dx = Math.cos(d) * Math.cos(a), dy = -Math.sin(d), dz = -Math.cos(d) * Math.sin(a);
      K.b.add(new THREE.ConeGeometry(0.17 * s, L, 4), i % 2 ? "#4f8f40" : "#63a24a", tm(tx + dx * L * 0.5, top + dy * L * 0.5, tz + dz * L * 0.5, a, 0, -(HP + d), 0.3, 1, 1));
    }
    if (hi) K.b.ball(0.07 * s, "#8a5a2e", tx, top - 0.06, tz, 6, 4);
  };
  c.tree = (x, z, s = 1, y = 0.08, col) => {
    K.b.cyl(0.05 * s, 0.07 * s, 0.5 * s, "#7d5f42", x, y, z, 5);
    K.b.add(new THREE.IcosahedronGeometry(0.42 * s, 0), col || (rnd() < 0.5 ? "#5aa257" : "#6aae5a"), tm(x, y + 0.75 * s, z, rnd() * TAU, 0, 0, 1, 0.9, 1));
  };
  c.shrub = (x, z, s = 1, y = 0.08) => K.b.add(new THREE.IcosahedronGeometry(0.2 * s, 0), rnd() < 0.5 ? "#5c9a4c" : "#4f8d45", tm(x, y + 0.12 * s, z, rnd() * 3, 0, 0, 1, 0.7, 1));
  c.lamp = (x, z, h = 0.9, y = 0.08) => { K.b.cyl(0.025, 0.03, h, "#4a4f57", x, y, z, 5); K.l.ball(0.07, dark ? "#ffd98a" : "#fff7e2", x, y + h + 0.04, z, 6, 4); };
  c.pool = (x, z, w, d, rim = "#e6ddca", y = 0.08, rh = 0.12) => {
    K.b.box(w + 0.24, rh, 0.12, rim, x, y, z + d / 2 + 0.06); K.b.box(w + 0.24, rh, 0.12, rim, x, y, z - d / 2 - 0.06);
    K.b.box(0.12, rh, d, rim, x + w / 2 + 0.06, y, z); K.b.box(0.12, rh, d, rim, x - w / 2 - 0.06, y, z);
    K.a.box(w, rh * 0.6, d, dark ? "#3f86b8" : "#5ab8dc", x, y, z);
  };
  c.fountain = (x, z, r, rim = "#e6ddca", y = 0.08, jets = 6) => {
    K.b.add(new THREE.CylinderGeometry(r + 0.1, r + 0.12, 0.16, c.seg(28), 1, true), rim, tm(x, y + 0.08, z));
    K.b.add(new THREE.RingGeometry(r, r + 0.1, c.seg(28)), rim, tm(x, y + 0.16, z, 0, -HP));
    K.a.cyl(r, r, 0.1, dark ? "#3f86b8" : "#5ab8dc", x, y, z, c.seg(28));
    c.jet(x, z, 0.75, 0.05, y + 0.1);
    const nj = hi ? jets : 3;
    for (let i = 0; i < nj; i++) { const a = (i / nj) * TAU; c.jet(x + Math.cos(a) * r * 0.6, z + Math.sin(a) * r * 0.6, 0.35, 0.03, y + 0.1); }
  };
  c.jet = (x, z, h, r, y) => { K.l.cyl(r * 0.4, r, h, dark ? "#d6f0ff" : "#f2fbff", x, y, z, 6); K.l.ball(r * 1.6, dark ? "#d6f0ff" : "#ffffff", x, y + h, z, 6, 4); };
  c.flagUAE = (x, z, h = 2.2, s = 0.5, y = 0.08, ry = 0) => {
    K.b.cyl(0.02, 0.025, h, "#d8dce0", x, y, z, 5);
    const fr = tm(x, y + h - s * 0.3, z, ry), w = s, hh = s * 0.5, put = (bw, bh, bx, by, col) => K.b.boxm(bw, bh, 0.02, col, fr.clone().multiply(tm(bx, by, 0)));
    put(w * 0.25, hh, 0.03 + w * 0.125, 0, "#d2232a");
    put(w * 0.75, hh / 3, 0.03 + w * 0.625, hh / 3, "#00843d");
    put(w * 0.75, hh / 3, 0.03 + w * 0.625, 0, "#ffffff");
    put(w * 0.75, hh / 3, 0.03 + w * 0.625, -hh / 3, "#222222");
  };
  c.steps = (x, z, w, n, dh, dd, color, y = 0.08) => { for (let i = 0; i < n; i++) K.b.box(w, dh * (n - i), dd, color, x, y, z + i * dd); };
  // a ribbon (flat band) along a smooth curve: width w (number or function of t), thickness t; for swooping canopies
  c.ribbon = (pts, w, t, color, n = 16) => {
    const cv = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), P = cv.getPoints(hi ? n : Math.ceil(n / 2)), up = new THREE.Vector3(0, 1, 0), L = [];
    for (let i = 0; i < P.length; i++) {
      const T = cv.getTangent(i / (P.length - 1)), sd = new THREE.Vector3().crossVectors(T, up); if (sd.lengthSq() < 1e-6) sd.set(1, 0, 0); sd.normalize();
      const nm = new THREE.Vector3().crossVectors(sd, T).normalize(), wi = typeof w === "function" ? w(i / (P.length - 1)) : w;
      const a = P[i].clone().addScaledVector(sd, wi / 2), b = P[i].clone().addScaledVector(sd, -wi / 2);
      L.push([a.clone().addScaledVector(nm, t / 2), b.clone().addScaledVector(nm, t / 2), b.clone().addScaledVector(nm, -t / 2), a.clone().addScaledVector(nm, -t / 2)].map(v => [v.x, v.y, v.z]));
    }
    for (let i = 0; i < L.length - 1; i++) {
      const A = L[i], Bq = L[i + 1];
      K.b.quad(A[0], Bq[0], Bq[1], A[1], color); K.b.quad(A[2], Bq[2], Bq[3], A[3], color); K.b.quad(A[1], Bq[1], Bq[2], A[2], color); K.b.quad(A[3], Bq[3], Bq[0], A[0], color);
      K.b.quad(A[1], Bq[1], Bq[0], A[0], color); K.b.quad(A[3], Bq[3], Bq[2], A[2], color); // both windings so it never vanishes
    }
  };
  // a band on a circular arc (plan view), radii r0..r1, angles a0..a1 measured from +x towards +z
  c.arcBand = (kit, cx, cz, r0, r1, a0, a1, y, h, color, seg = 24) => {
    const n = Math.max(3, c.seg(seg)), pts = [];
    for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push([cx + Math.cos(a) * r1, cz + Math.sin(a) * r1]); }
    for (let i = n; i >= 0; i--) { const a = a0 + (a1 - a0) * i / n; pts.push([cx + Math.cos(a) * r0, cz + Math.sin(a) * r0]); }
    kit.plan(pts, h, color, y);
  };
  c.domeL = (kit, r, h, color, x, y, z, seg = 16) => kit.lathe(domeProfile(r, h, hi ? 8 : 5), color, x, y, z, c.seg(seg));
  c.crenel = (x0, x1, z, y, color, s = 0.16, gap = 0.16, ry = 0, cx = 0, cz = 0) => { // battlements along a line in a local frame
    if (!hi) { K.b.boxm(x1 - x0, s * 0.5, s, color, tm(cx, 0, cz, ry).multiply(tm((x0 + x1) / 2, y + s * 0.25, z))); return; }
    for (let x = x0 + s / 2; x <= x1 - s / 2 + 1e-6; x += s + gap) K.b.boxm(s, s, s, color, tm(cx, 0, cz, ry).multiply(tm(x, y + s / 2, z)));
  };
  return c;
}

function finish(c, id) {
  const g = new THREE.Group(); g.name = "uae-bld-" + id;
  const dark = c.dark;
  const mats = {
    b: () => new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.88, metalness: 0 }),
    w: () => (dark ? new THREE.MeshBasicMaterial({ vertexColors: true }) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, metalness: 0.15, flatShading: true })),
    g: () => new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: dark ? 0.75 : 0.62, roughness: 0.12, metalness: 0.3, flatShading: true, side: THREE.DoubleSide, depthWrite: false, emissive: dark ? "#ffcf8f" : "#000000", emissiveIntensity: dark ? 0.55 : 0 }),
    a: () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, metalness: 0.3, flatShading: true, emissive: dark ? "#2e74a8" : "#000000", emissiveIntensity: dark ? 0.45 : 0 }),
    l: () => new THREE.MeshBasicMaterial({ vertexColors: true }),
  };
  for (const k of ["b", "w", "g", "a", "l"]) {
    const kit = c.K[k]; if (!kit.count) continue;
    const m = new THREE.Mesh(kit.geo(), mats[k]()); m.name = k;
    if (k === "b") m.castShadow = m.receiveShadow = true;
    if (k === "w" || k === "a") m.receiveShadow = !dark;
    if (k === "g") m.renderOrder = 2;
    g.add(m);
  }
  g.userData.id = id; g.userData.calls = g.children.length;
  g.userData.dispose = () => { g.traverse(x => { if (x.geometry) x.geometry.dispose(); for (const m of [].concat(x.material || [])) m.dispose(); }); g.clear(); };
  return g;
}

/* ------------------------------------------------------------------------------------------------------------------
   The 23 signature buildings. Units: 1 unit is about 4 to 5 m across, floors are about 0.7 high (a little exaggerated,
   like the rest of the toy map). Every builder gets the context c (kits K.b body, K.w windows, K.g glass, K.a water, K.l glow).
   ------------------------------------------------------------------------------------------------------------------ */
const B = {};
const INFO = {};

/* American University of Sharjah: long sand block, tall pointed-arch arcade, one pale dome on a drum, reflecting pool, palms. */
INFO.aus = { building: "Main Building", approx: false };
B.aus = c => {
  const { b } = c.K, S = "#d3b88e", CR = "#ecdcbf", ROOF = "#c6aa82", DK = "#3b4552", BZ = -3.4, D = 2.4, H = 2.3;
  c.pad(12, 12, "#ece2cf");
  c.patch(11.6, 0.9, "#e2d6bf", 0, -1.55, 0.08, 0.02);
  b.box(11.2, H, D, S, 0, 0, BZ); b.box(11.3, 0.14, D + 0.1, CR, 0, H, BZ); b.box(11.2, 0.04, D - 0.2, ROOF, 0, H + 0.14, BZ);
  // end pavilions, stepped forward, with small domelets
  for (const s of [-1, 1]) {
    const x = s * 4.75;
    b.box(1.7, 2.75, D + 0.5, S, x, 0, BZ + 0.25); b.box(1.8, 0.14, D + 0.6, CR, x, 2.75, BZ + 0.25);
    c.domeL(b, 0.36, 0.42, "#efe8da", x, 2.89, BZ + 0.25, 12);
    const fr = tm(x, 0, BZ + 0.25 + (D + 0.5) / 2);
    c.archWin(fr, 0, 0.25, 0.62, 2.0, true, ["#3e4a57", "#45505c"]);
    b.boxm(0.86, 0.1, 0.08, CR, fr.clone().multiply(tm(0, 0.2, 0.03)));
  }
  // central pavilion with the tall entrance arch, drum and dome
  b.box(2.9, 3.05, D + 0.9, S, 0, 0, BZ + 0.45); b.box(3.0, 0.16, D + 1.0, CR, 0, 3.05, BZ + 0.45);
  const fc = tm(0, 0, BZ + 0.45 + (D + 0.9) / 2);
  b.boxm(1.7, 2.75, 0.08, CR, fc.clone().multiply(tm(0, 1.375, 0.02)));
  c.archWin(fc.clone().multiply(tm(0, 0, 0.07)), 0, 0.0, 1.25, 2.45, true, [DK]);
  if (c.hi) for (const s of [-1, 1]) c.archWin(fc, s * 1.15, 0.5, 0.32, 1.7, true, [DK]);
  b.cyl(1.0, 1.0, 0.62, CR, 0, 3.2, BZ + 0.3, c.seg(24));
  b.cyl(1.07, 1.07, 0.1, "#e2d0b0", 0, 3.78, BZ + 0.3, c.seg(24));
  if (c.hi) for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; c.win(new THREE.BoxGeometry(0.16, 0.34, 0.05), tm(Math.sin(a) * 1.0, 3.48, BZ + 0.3 + Math.cos(a) * 1.0, a), [DK]); }
  c.domeL(b, 1.04, 1.35, "#f3eee4", 0, 3.88, BZ + 0.3, 16);
  b.cyl(0.03, 0.06, 0.4, "#c9ad6e", 0, 5.2, BZ + 0.3, 6); b.ball(0.07, "#c9ad6e", 0, 5.62, BZ + 0.3, 6, 4);
  // the arcade: a deep portico of tall pointed arches on each wing, dark glass behind
  for (const s of [-1, 1]) {
    const cx = s * 2.65, span = 2.5, fz = BZ + D / 2, fr = tm(cx, 0, fz + 0.45);
    b.box(span, 2.0, 0.42, "#b9a17f", cx, 0, fz + 0.19); // shadowed back of the portico
    c.arcade(fr, span, 2.05, 5, 0.34, 1.78, 0.14, CR, true);
    b.box(span + 0.04, 0.12, 0.6, CR, cx, 2.05, fz + 0.24);
    const back = tm(cx, 0, fz + 0.41);
    for (let i = 0; i < 5; i++) c.archWin(back, -span / 2 + (i + 0.5) * span / 5, 0.1, 0.3, 1.55, true, [DK, "#46525e"]);
  }
  // upper windows of the back and sides
  c.ring4(0, BZ, 11.2, D, 2, 0.75, 0.38, 0.55, { faces: "blr", sx: 0.5 });
  // plaza: long reflecting pool between rows of palms
  c.pool(0, 1.95, 6.2, 2.7, "#e3d7bf");
  c.patch(0.9, 0.9, "#e2d6bf", 0, -0.35, 0.08, 0.02);
  const pz = c.hi ? [0.1, 1.45, 2.8, 4.15] : [0.4, 2.4, 4.2];
  for (const s of [-1, 1]) for (const z of pz) c.palm(s * 4.0, z, 1.45);
  if (c.hi) for (const s of [-1, 1]) for (const z of [0.8, 2.1, 3.5]) c.palm(s * 5.2, z, 1.25, 0.9);
  if (c.hi) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) c.lamp(s * 3.35, 0.6 + i * 1.15, 0.55);
  return { top: 5.7 };
};

/* University of Sharjah: white-cream wide block, upper-floor arcade, low ribbed central dome, corner domelets, porch,
   long avenue with lawns, round fountains and palms. */
INFO.uos = { building: "Main administration building, University City", approx: false };
B.uos = c => {
  const { b } = c.K, W_ = "#f8f5ee", TR = "#ddd0b4", ROOF = "#e4ddd0", BZ = -3.7, D = 2.3, H = 2.15, DK = "#3c4754";
  c.pad(12, 12, G.grass);
  c.patch(12, 1.3, G.pave, 0, -1.85); c.patch(1.8, 7.3, G.pave, 0, 2.35);
  if (c.hi) for (const s of [-1, 1]) c.patch(0.12, 7.3, G.curb, s * 0.96, 2.35, 0.08, 0.05);
  b.box(11.4, H, D, W_, 0, 0, BZ); b.box(11.5, 0.12, D + 0.1, TR, 0, H, BZ); b.box(11.4, 0.04, D - 0.2, ROOF, 0, H + 0.12, BZ);
  b.box(11.42, 0.06, D + 0.02, "#8fbfb2", 0, H - 0.18, BZ); // pale blue-green cornice line
  if (c.hi) for (let x = -5.5; x <= 5.5; x += 0.22) if (Math.abs(x) > 1.9) b.box(0.06, 0.16, 0.06, W_, x, H + 0.12, BZ + D / 2 - 0.05);
  b.box(11.4, 0.05, 0.08, W_, 0, H + 0.28, BZ + D / 2 - 0.05);
  // wings: tall arches across the upper floor, small windows below
  for (const s of [-1, 1]) {
    const cx = s * 3.55, fr = tm(cx, 0, BZ + D / 2), n = c.hi ? 9 : 6, span = 3.4;
    for (let i = 0; i < n; i++) { const x = -span / 2 + (i + 0.5) * span / n; c.archWin(fr, x, 0.92, 0.24, 1.0, true, [DK, "#47525f"]); if (c.hi) b.boxm(0.36, 0.05, 0.06, TR, fr.clone().multiply(tm(x, 0.9, 0.03))); }
    c.rows(fr, span, 1, 0.7, 0.3, 0.32, null, { sx: span / n, ww: 0.2 });
    b.boxm(span, 0.06, 0.06, TR, fr.clone().multiply(tm(0, 0.8, 0.03)));
  }
  // corner pavilions with domelets
  for (const s of [-1, 1]) {
    const x = s * 5.35;
    b.box(1.1, 2.45, D + 0.3, W_, x, 0, BZ + 0.15); b.box(1.2, 0.1, D + 0.4, TR, x, 2.45, BZ + 0.15);
    b.box(0.7, 0.2, 0.7, W_, x, 2.55, BZ + 0.15); c.domeL(b, 0.42, 0.5, "#e6e6e2", x, 2.75, BZ + 0.15, 14);
    c.archWin(tm(x, 0, BZ + 0.15 + (D + 0.3) / 2), 0, 0.9, 0.36, 1.1, true, [DK]);
  }
  // centre block and porch
  b.box(3.6, 2.7, D + 0.7, W_, 0, 0, BZ + 0.35); b.box(3.7, 0.14, D + 0.8, TR, 0, 2.7, BZ + 0.35);
  const fz = BZ + 0.35 + (D + 0.7) / 2, fc = tm(0, 0, fz);
  for (let i = -2; i <= 2; i++) c.archWin(fc, i * 0.62, 1.05, 0.32, 1.25, true, [DK]);
  b.box(2.2, 0.95, 0.9, W_, 0, 0.3, fz + 0.45);
  b.box(2.3, 0.1, 1.0, TR, 0, 1.25, fz + 0.45);
  c.archWin(tm(0, 0, fz + 0.9), 0, 0.3, 0.7, 0.85, false, [DK]);
  c.steps(0, fz + 0.98, 2.4, 3, 0.1, 0.2, "#e9e2d0");
  // drum and low ribbed dome
  b.cyl(1.25, 1.25, 0.42, W_, 0, 2.84, BZ + 0.2, c.seg(24));
  b.cyl(1.32, 1.32, 0.08, TR, 0, 3.26, BZ + 0.2, c.seg(24));
  if (c.hi) for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; c.win(new THREE.BoxGeometry(0.14, 0.24, 0.05), tm(Math.sin(a) * 1.25, 3.05, BZ + 0.2 + Math.cos(a) * 1.25, a), [DK]); }
  c.domeL(b, 1.3, 1.0, "#e4e5e2", 0, 3.34, BZ + 0.2, 16);
  b.cyl(0.03, 0.05, 0.3, "#c9ad6e", 0, 4.3, BZ + 0.2, 6); b.ball(0.06, "#c9ad6e", 0, 4.64, BZ + 0.2, 6, 4);
  c.ring4(0, BZ, 11.4, D, 3, 0.62, 0.3, 0.3, { faces: "blr", sx: 0.48 });
  // avenue: two round fountains and palms on both sides
  c.fountain(0, 1.25, 0.85, "#e6ddca");
  c.fountain(0, 4.15, 0.62, "#e6ddca");
  const pz = c.hi ? [0.6, 1.7, 2.8, 3.9, 5.0] : [0.8, 2.9, 5.0];
  for (const s of [-1, 1]) for (const z of pz) c.palm(s * 1.55, z, 1.3, 0.9);
  if (c.hi) for (const s of [-1, 1]) for (const z of [0.5, 2.5, 4.6]) { c.shrub(s * 3.5, z, 1.3); c.shrub(s * 5.0, z + 0.6, 1.2); }
  return { top: 4.7 };
};

/* Zayed University (Abu Dhabi): white oval ring roofs with holes floating over low glass pavilions, swooping canopy. */
INFO.zu = { building: "Abu Dhabi campus ring roofs", approx: false };
B.zu = c => {
  const { b } = c.K, WH = "#f5f5f2", GL = ["#8fa4b3", "#9fb3c1", "#879cab"];
  c.pad(12, 12, G.sand);
  c.patch(12, 1.0, G.grass, 0, 5.3); c.patch(3.2, 1.6, G.grass2, -4.2, -4.8); c.patch(2.6, 2.0, G.grass2, 4.4, -3.8);
  const pav = (cx, cz, W, D, H, ry) => {
    const m = tm(cx, 0, cz, ry);
    b.boxm(W, 0.12, D, "#d9d6cf", m.clone().multiply(tm(0, 0.14, 0)));
    b.boxm(W - 0.1, H, D - 0.1, "#7f93a1", m.clone().multiply(tm(0, 0.2 + H / 2, 0)));
    for (const [fx, fz, fw, fry] of [[0, D / 2, W, 0], [0, -D / 2, W, PI], [W / 2, 0, D, HP], [-W / 2, 0, D, -HP]]) {
      const fr = m.clone().multiply(tm(fx, 0, fz, fry)), n = Math.max(2, Math.floor(fw / (c.hi ? 0.5 : 1.0)));
      for (let i = 0; i < n; i++) c.wbox(fr, (i - (n - 1) / 2) * fw / n, 0.24, fw / n - 0.06, H - 0.1, GL, 0.05);
    }
  };
  const ring = (cx, cz, rx, rz, hx, hz, y, t, ry, curl, hxo = 0) => {
    const sh = new THREE.Shape(); sh.absellipse(0, 0, rx, rz, 0, TAU, false);
    const hole = new THREE.Path(); hole.absellipse(hxo, 0, hx, hz, 0, TAU, true); sh.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(sh, { depth: t, bevelEnabled: false, curveSegments: c.hi ? 28 : 14 }); g.rotateX(HP);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, p.getY(i) + curl * Math.pow(Math.abs(x) / rx, 2.2) - curl * 0.15 * (z / rz)); }
    g.computeVertexNormals(); b.add(g, WH, tm(cx, y + t, cz, ry));
    const nc = c.hi ? 6 : 3;
    for (let i = 0; i < nc; i++) {
      const a = (i / nc) * TAU + 0.4, v = new THREE.Vector3(Math.cos(a) * (rx + hx) * 0.5, 0, Math.sin(a) * (rz + hz) * 0.5).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry);
      b.cyl(0.05, 0.05, y, WH, cx + v.x, 0.08, cz + v.z, 5);
    }
  };
  pav(-1.4, -1.6, 4.4, 2.6, 1.15, 0.12); b.box(1.5, 1.6, 1.1, "#c9a27a", -1.2, 0.2, -1.55, 0.12); // sand stone block in the court
  ring(-1.4, -1.6, 3.7, 2.45, 1.75, 1.0, 1.85, 0.26, 0.12, 0.55, -0.25);
  pav(3.1, 2.0, 2.7, 2.0, 1.0, -0.5); ring(3.1, 2.0, 2.45, 1.7, 1.05, 0.6, 1.55, 0.22, -0.5, 0.42);
  pav(-3.6, 3.0, 2.2, 1.6, 0.9, 0.45); ring(-3.6, 3.0, 2.0, 1.35, 0.8, 0.45, 1.4, 0.2, 0.45, 0.35);
  // the swooping entrance canopy: a white ribbon from the big ring down to the ground
  c.ribbon([[1.9, 2.0, -0.6], [1.4, 1.75, 0.6], [0.6, 1.1, 1.7], [0.1, 0.12, 2.5]], t => 1.3 - t * 0.7, 0.16, WH, 18);
  c.ribbon([[-4.9, 1.95, -2.2], [-5.4, 1.4, -0.9], [-5.6, 0.12, 0.1]], t => 0.9 - t * 0.5, 0.14, WH, 12);
  for (const [x, z] of [[4.8, 5.1], [2.0, 5.2], [-1.0, 5.2], [-5.2, 5.0], ...(c.hi ? [[5.3, -1.2], [5.2, -5.2]] : [])]) c.palm(x, z, 1.1, 0.8);
  if (c.hi) for (let i = 0; i < 9; i++) c.shrub(-5.5 + i * 1.3, 4.65, 0.9);
  return { top: 2.6 };
};

/* Khalifa University: angular grey blocks with a pleated metal skin, tall teal glass slots, chamfered corners, in a row. */
INFO.ku = { building: "Main campus academic blocks", approx: false };
B.ku = c => {
  const { b } = c.K, GR = "#8a8f96", GL = "#9aa0a7", GD = "#71767d", BAND = "#5b6068", TEAL = ["#5fa8b8", "#6cb4c2"];
  c.pad(12, 12, "#d8d4cc"); c.patch(12, 0.9, G.road, 0, 5.55); c.patch(12, 0.12, "#f2efe8", 0, 5.05, 0.08, 0.05);
  const block = (x0, x1, z0, z1, h, cham) => { // cham: -1 front-left, 1 front-right, 0 none
    const k = 1.1, pts = cham === -1 ? [[x0, z0], [x1, z0], [x1, z1], [x0 + k, z1], [x0, z1 - k]] : cham === 1 ? [[x0, z0], [x1, z0], [x1, z1 - k], [x1 - k, z1], [x0, z1]] : [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
    b.plan(pts, h, GR, 0);
    const grow = d => pts.map(([x, z]) => [x + Math.sign(x - (x0 + x1) / 2) * d, z + Math.sign(z - (z0 + z1) / 2) * d]);
    b.plan(grow(0.03), 0.5, "#4a4f56", 0.0);
    for (let y = 1.5; y < h - 0.3; y += 1.0) b.plan(grow(0.05), 0.09, BAND, y);
    b.plan(grow(0.05), 0.16, "#6d7279", h - 0.1);
    // pleats: diamond prisms (high) or two-tone stripes (low) on the flat front and the sides
    const fx0 = cham === -1 ? x0 + k : x0, fx1 = cham === 1 ? x1 - k : x1, cx = (x0 + x1) / 2, slotW = 0.85;
    const pleat = (fr, span, skipX) => {
      const s = c.hi ? 0.28 : 0.56;
      for (let x = -span / 2 + s / 2; x < span / 2 - 0.05; x += s) {
        if (skipX != null && Math.abs(x - skipX) < slotW / 2 + 0.1) continue;
        if (c.hi) b.boxm(0.13, h - 0.75, 0.13, Math.round((x + 9) / s) % 2 ? GL : GD, fr.clone().multiply(tm(x, 0.5 + (h - 0.75) / 2, 0.02, PI / 4)));
        else b.boxm(s * 0.5, h - 0.75, 0.04, GL, fr.clone().multiply(tm(x, 0.5 + (h - 0.75) / 2, 0.02)));
      }
    };
    pleat(tm((fx0 + fx1) / 2, 0, z1), fx1 - fx0, cx - (fx0 + fx1) / 2);
    const lz = cham === -1 ? k : 0, rz = cham === 1 ? k : 0;
    pleat(tm(x0, 0, (z0 + z1 - lz) / 2, -HP), z1 - z0 - lz);
    pleat(tm(x1, 0, (z0 + z1 - rz) / 2, HP), z1 - z0 - rz);
    // the tall teal glass slot
    const fs = tm(cx, 0, z1 + 0.06);
    b.boxm(slotW + 0.16, h - 0.35, 0.1, "#3f4a52", fs.clone().multiply(tm(0, 0.3 + (h - 0.35) / 2, -0.02)));
    if (c.hi) for (let y = 0.45; y < h - 0.4; y += 0.5) c.wbox(fs, 0, y, slotW, 0.44, TEAL, 0.07, 0.85);
    else c.wbox(fs, 0, 0.45, slotW, h - 0.85, TEAL, 0.07, 1);
    c.rows(tm((fx0 + fx1) / 2, 0, z1 + 0.03), fx1 - fx0 - 0.3, 1, 0.5, 0.34, 0.08, ["#4b5a66"], { skip: x => Math.abs(x - (cx - (fx0 + fx1) / 2)) < 0.6, sx: 0.5 });
  };
  block(-5.8, -1.65, -4.8, 0.5, 6.1, -1);
  block(-1.35, 2.45, -4.3, 0.2, 5.25, 0);
  block(2.75, 5.8, -3.8, -0.1, 4.4, 1);
  for (const [x, z] of c.hi ? [[-4.6, 2.0], [-2.2, 2.6], [0.6, 2.2], [3.0, 2.6], [5.0, 1.8], [-4.9, 4.0], [4.9, 4.0]] : [[-4.4, 2.0], [0.6, 2.4], [4.8, 2.0]]) { b.box(0.7, 0.25, 0.7, "#b9b4aa", x, 0.08, z); c.palm(x, z, 1.4, 0.9, 0.33); }
  if (c.hi) for (let i = 0; i < 5; i++) c.flagUAE(-1.6 + i * 0.8, 3.6, 1.7, 0.4);
  return { top: 6.3 };
};

/* NYU Abu Dhabi: two rows of cream blocks facing across a narrow street that ends at a round building
   (cream base, copper band, white drum, wide white disc roof). */
INFO.nyuad = { building: "Saadiyat campus, the Highline street and round hall", approx: false };
B.nyuad = c => {
  const { b } = c.K, CR = "#d9c4a1", CR2 = "#c9b18b", WH = "#efefea", CU = "#9a6a44", DK = ["#4c4336", "#55493a"];
  c.pad(12, 12, "#e4d8c0");
  c.patch(2.0, 7.4, "#efe6d4", 0, -2.2); if (c.hi) for (let z = -5.6; z < 1.4; z += 0.6) c.patch(2.0, 0.04, "#dfd3bc", 0, z, 0.11, 0.01);
  c.patch(12, 4.4, "#ece2cd", 0, 3.8);
  const fh = 0.66;
  // two rows of cream blocks facing across the narrow street, a cross lane between them
  for (const s of [-1, 1]) for (const [z0, z1, fl] of [[-5.9, -3.0, 6], [-2.4, 1.3, 5]]) {
    const x0 = s < 0 ? -5.6 : 1.0, x1 = s < 0 ? -1.0 : 5.6, cx = (x0 + x1) / 2, Wd = x1 - x0, cz = (z0 + z1) / 2, Dd = z1 - z0, H = 0.3 + fl * fh;
    b.box(Wd, H, Dd, CR, cx, 0, cz); b.box(Wd + 0.1, 0.1, Dd + 0.1, CR2, cx, H, cz);
    const f = c.F(cx, cz, Wd, Dd), inner = s < 0 ? f.r : f.l, outer = s < 0 ? f.l : f.r;
    for (const [fr, span] of [[inner, Dd], [f.f, Wd], [outer, Dd], [f.b, Wd]]) c.rows(fr, span - 0.2, fl - 1, fh, 0.42, 0.95, DK, { sx: 0.34, ww: 0.16 });
    c.rows(inner, Dd - 0.4, 1, 0.5, 0.55, 0.12, ["#6f8796", "#7e95a3"], { sx: 0.8, ww: 0.7 });
    c.rows(f.f, Wd - 0.4, 1, 0.5, 0.55, 0.12, ["#6f8796", "#7e95a3"], { sx: 0.8, ww: 0.7 });
    b.box(0.8, 0.08, Dd, WH, s < 0 ? x1 + 0.3 : x0 - 0.3, H - 0.02, cz); // shade overhang over the street
    if (c.hi) { for (let z = z0 + 0.35; z < z1 - 0.2; z += 0.42) b.box(Wd * 0.62, 0.05, 0.07, WH, cx, H + 0.45, z); for (const z of [z0 + 0.5, z1 - 0.5]) for (const x of [cx - Wd * 0.3, cx + Wd * 0.3]) b.box(0.06, 0.45, 0.06, WH, x, H, z); }
    else b.box(Wd * 0.62, 0.05, Dd - 0.6, WH, cx, H + 0.45, cz);
  }
  // high-line bridge across the street
  b.box(2.2, 0.32, 0.8, CR, 0, 2.6, -0.6); c.wbox(tm(0, 0, -0.2), 0, 2.66, 1.9, 0.2, ["#6f8796"]);
  // the round building at the open end of the street: cream glass base, copper louvre band, white drum, wide disc roof
  const rz = 3.3;
  b.cyl(1.95, 1.95, 0.95, CR, 0, 0.08, rz, c.seg(32));
  const nG = c.hi ? 18 : 9; for (let i = 0; i < nG; i++) { const a = (i / nG) * TAU; c.win(new THREE.BoxGeometry(0.44, 0.62, 0.05), tm(Math.sin(a) * 1.95, 0.5, rz + Math.cos(a) * 1.95, a), ["#6f8796", "#7e95a3"]); }
  b.cyl(2.12, 2.12, 0.78, CU, 0, 1.03, rz, c.seg(32));
  if (c.hi) for (let i = 0; i < 44; i++) { const a = (i / 44) * TAU; b.boxm(0.05, 0.74, 0.1, "#b5815a", tm(Math.sin(a) * 2.14, 1.42, rz + Math.cos(a) * 2.14, a)); }
  b.cyl(1.98, 1.98, 0.68, WH, 0, 1.81, rz, c.seg(32));
  b.cyl(2.62, 2.62, 0.14, WH, 0, 2.49, rz, c.seg(36)); b.cyl(2.48, 2.62, 0.06, "#d8d8d2", 0, 2.43, rz, c.seg(36));
  c.steps(0, rz + 2.05, 1.4, 2, 0.08, 0.16, "#e8dcc4");
  // red accent canopy and terraced steps on the front corners, trees along the street
  b.box(1.5, 0.08, 0.8, "#c0392b", 4.6, 0.95, 1.75); for (const x of [3.95, 5.25]) b.box(0.05, 0.88, 0.05, "#7a7a7a", x, 0.08, 2.1);
  c.steps(-4.4, 1.4, 2.0, 3, 0.09, 0.15, "#e8dcc4");
  for (const z of c.hi ? [-5.2, -1.8, -0.2] : [-4.8, -1.2]) for (const s of [-1, 1]) c.tree(s * 0.6, z, 0.7);
  for (const [x, z] of c.hi ? [[-5.0, 4.0], [5.0, 4.4], [-3.3, 5.1], [3.4, 5.2]] : [[-4.8, 4.2], [4.8, 4.4]]) c.palm(x, z, 1.35, 0.9);
  return { top: 4.4 };
};

/* Sorbonne University Abu Dhabi: U of low sand colonnaded wings around a long fountain pool, ribbed glass dome on a
   square pavilion at the back. */
INFO["sorbonne-ad"] = { building: "Al Reem campus, domed pavilion and fountain pool", approx: false };
B["sorbonne-ad"] = c => {
  const { b } = c.K, S = "#d6be98", TR = "#e7d6b6", ROOF = "#c9b08a", H = 1.75;
  c.pad(12, 12, "#ece2cf");
  for (const s of [-1, 1]) {
    const cx = s * 4.55, Wd = 2.3, z0 = -3.0, z1 = 5.5, cz = (z0 + z1) / 2, Dd = z1 - z0;
    b.box(Wd, H, Dd, S, cx, 0, cz); b.box(Wd + 0.1, 0.1, Dd + 0.1, TR, cx, H, cz); b.box(Wd - 0.3, 0.03, Dd - 0.3, ROOF, cx, H + 0.1, cz);
    const ix = cx - s * Wd / 2, colX = ix - s * 0.5;
    b.box(0.62, 0.1, Dd, TR, (ix + colX) / 2 - s * 0.02, 1.48, cz);
    const n = c.hi ? 16 : 9;
    for (let i = 0; i < n; i++) { const z = z0 + 0.25 + i * (Dd - 0.5) / (n - 1); b.cyl(0.06, 0.07, 1.4, "#f1e7d3", colX, 0.08, z, 6); }
    const fi = tm(ix, 0, cz, s < 0 ? HP : -HP);
    c.rows(fi, Dd - 0.4, 2, 0.68, 0.48, 0.2, null, { sx: (Dd - 0.4) / n, ww: 0.3 });
    c.ring4(cx, cz, Wd, Dd, 2, 0.68, 0.38, 0.25, { faces: s < 0 ? "lf" : "rf", sx: 0.5 });
  }
  b.box(11.4, H, 2.4, S, 0, 0, -4.4); b.box(11.5, 0.1, 2.5, TR, 0, H, -4.4);
  for (const s of [-1, 1]) c.rows(tm(s * 2.4, 0, -3.2), 2.2, 2, 0.68, 0.4, 0.25, null, { sx: 0.45 });
  b.box(3.1, 2.65, 3.1, S, 0, 0, -3.5); b.box(3.25, 0.14, 3.25, TR, 0, 2.65, -3.5);
  const fp = tm(0, 0, -1.95); c.archWin(fp, 0, 0.1, 0.9, 1.7, false, null); b.boxm(1.2, 0.1, 0.08, TR, fp.clone().multiply(tm(0, 1.9, 0.03)));
  for (const s of [-1, 1]) c.archWin(fp, s * 1.0, 0.6, 0.38, 1.3, false, null);
  b.cyl(1.32, 1.32, 0.5, TR, 0, 2.79, -3.5, c.seg(24));
  const R = 1.28, Hd = 1.9, prof = domeProfile(R, Hd, 10);
  c.K.g.lathe(prof, c.dark ? "#ffe2b0" : "#c9dbe3", 0, 3.29, -3.5, c.seg(20));
  const nR = c.hi ? 12 : 6;
  for (let i = 0; i < nR; i++) {
    const a = (i / nR) * TAU;
    for (let j = 0; j < prof.length - 1; j++) {
      const [r0, y0] = prof[j], [r1, y1] = prof[j + 1], L = Math.hypot(r1 - r0, y1 - y0);
      b.boxm(0.06, L + 0.02, 0.06, "#eef2f3", tm(Math.sin(a) * (r0 + r1) / 2, 3.29 + (y0 + y1) / 2, -3.5 + Math.cos(a) * (r0 + r1) / 2, a, Math.atan2(r1 - r0, y1 - y0)));
    }
  }
  b.cyl(0.02, 0.05, 0.35, "#eef2f3", 0, 3.29 + Hd - 0.05, -3.5, 6);
  c.patch(5.6, 8.2, "#efe6d6", 0, 1.3);
  c.pool(0, 1.6, 3.6, 6.2, "#e6dac2");
  for (let i = 0; i < (c.hi ? 6 : 3); i++) for (const s of [-1, 1]) c.jet(s * 0.9, -0.9 + i * (c.hi ? 1.0 : 2.0), 0.45, 0.035, 0.15);
  if (c.hi) for (let i = 0; i < 3; i++) c.jet(0, 0 + i * 2.0, 0.7, 0.05, 0.15);
  for (const [x, z] of c.hi ? [[-2.65, 5.0], [2.65, 5.0], [-2.65, 2.3], [2.65, 2.3], [-2.65, -0.4], [2.65, -0.4]] : [[-2.65, 4.6], [2.65, 4.6], [-2.65, 0.6], [2.65, 0.6]]) c.palm(x, z, 1.35, 0.85);
  return { top: 5.5 };
};

/* American University in Dubai: peach gate portico (two square pillars, flat beam, pediment) in front of peach blocks. */
INFO.aud = { building: "Main gate and campus blocks", approx: false };
B.aud = c => {
  const { b } = c.K, PE = "#ddbb96", CR = "#f1e4cc", ROOF = "#cfae8a";
  c.pad(12, 12, G.grass);
  c.patch(12, 1.1, G.road, 0, 5.45); for (let x = -5.75; x < 6; x += 0.5) c.patch(0.25, 0.12, Math.round(x * 2) % 2 ? "#222222" : "#f2c230", x + 0.12, 4.86, 0.08, 0.07);
  c.patch(2.6, 3.6, G.pave, 0, 3.0); c.patch(11, 1.4, G.pave, 0, -1.2);
  b.box(8.4, 3.35, 3.0, PE, -1.4, 0, -3.5); b.box(8.5, 0.14, 3.1, CR, -1.4, 3.35, -3.5); b.box(8.3, 0.04, 2.8, ROOF, -1.4, 3.49, -3.5);
  for (let r = 0; r < 4; r++) b.box(8.42, 0.06, 3.02, CR, -1.4, 0.75 + r * 0.7, -3.5);
  c.ring4(-1.4, -3.5, 8.4, 3.0, 4, 0.7, 0.42, 0.22, { faces: "fl", sx: 0.55, ww: 0.32, day: ["#a9c4d4", "#b9d2df"] });
  b.box(1.8, 3.6, 0.5, CR, -1.4, 0, -1.85); c.rows(tm(-1.4, 0, -1.6), 1.4, 4, 0.7, 0.5, 0.2, ["#7fa2b8"], { sx: 0.45 });
  const m2 = tm(3.7, 0, -3.3, -0.35);
  b.boxm(3.6, 4.1, 3.2, PE, m2.clone().multiply(tm(0, 2.05, 0))); b.boxm(3.7, 0.14, 3.3, CR, m2.clone().multiply(tm(0, 4.17, 0))); b.boxm(3.4, 0.03, 3.0, ROOF, m2.clone().multiply(tm(0, 4.255, 0)));
  for (let r = 0; r < 5; r++) b.boxm(3.62, 0.06, 3.22, CR, m2.clone().multiply(tm(0, 0.75 + r * 0.7, 0)));
  for (const [fx, fz, fry, sp] of [[0, 1.6, 0, 3.6], [1.8, 0, HP, 3.2]]) c.rows(m2.clone().multiply(tm(fx, 0, fz, fry)), sp, 5, 0.7, 0.42, 0.22, ["#a9c4d4", "#b9d2df"], { sx: 0.55, ww: 0.32 });
  const GZ = 2.7;
  for (const s of [-1, 1]) { b.box(0.75, 2.75, 0.75, PE, s * 1.85, 0.08, GZ); b.box(0.9, 0.14, 0.9, CR, s * 1.85, 0.08, GZ); b.box(0.88, 0.12, 0.88, CR, s * 1.85, 2.75, GZ); }
  b.box(4.6, 0.5, 0.95, PE, 0, 2.85, GZ); b.box(4.75, 0.1, 1.05, CR, 0, 3.35, GZ);
  b.shape(new THREE.Shape([new THREE.Vector2(-2.35, 0), new THREE.Vector2(2.35, 0), new THREE.Vector2(0, 0.75)]), 0.9, PE, tm(0, 3.45, GZ));
  b.shape(new THREE.Shape([new THREE.Vector2(-2.5, 0), new THREE.Vector2(2.5, 0), new THREE.Vector2(0, 0.82)]), 0.06, CR, tm(0, 3.43, GZ + 0.48));
  b.box(4.0, 0.45, 0.28, "#3e5a4e", 0, 0.08, GZ + 1.25); b.box(4.1, 0.06, 0.32, CR, 0, 0.53, GZ + 1.25);
  if (c.dark) c.K.l.box(3.0, 0.04, 0.02, "#ffe6b0", 0, 0.3, GZ + 1.4);
  for (const [x, z] of c.hi ? [[-3.2, 2.6], [3.2, 2.6], [-4.6, 3.9], [4.6, 3.9], [-5.3, 1.0], [5.3, 1.0], [-2.6, 4.3], [2.6, 4.3]] : [[-3.2, 2.6], [3.2, 2.6], [-4.8, 3.9], [4.8, 3.9]]) c.palm(x, z, 1.5, 0.9);
  return { top: 4.4 };
};

/* Higher Colleges of Technology: wide low peach block, taller cream entrance bay with blue glass, round fountain, flag. */
INFO.hct = { building: "Campus main building with fountain", approx: false };
B.hct = c => {
  const { b } = c.K, PE = "#dcc1a0", CR = "#f2e8d5", ROOF = "#cbb291", BZ = -3.6, D = 2.6, H = 1.95;
  c.pad(12, 12, G.grass);
  c.patch(12, 1.2, G.pave, 0, -1.65); c.patch(1.6, 7.0, G.pave, 0, 2.5); c.patch(12, 0.9, G.road, 0, 5.55);
  b.box(11.4, H, D, PE, 0, 0, BZ); b.box(11.5, 0.12, D + 0.1, CR, 0, H, BZ); b.box(11.3, 0.04, D - 0.2, ROOF, 0, H + 0.12, BZ);
  for (const y of [0.62, 1.3]) b.box(11.42, 0.12, D + 0.02, CR, 0, y, BZ);
  for (const s of [-1, 1]) {
    const fr = tm(s * 3.6, 0, BZ + D / 2);
    for (let r = 0; r < 3; r++) c.wbox(fr, 0, 0.18 + r * 0.68, 3.8, 0.34, ["#7d9fbd", "#86a6c2"]);
    if (c.hi) for (let x = -1.9; x <= 1.9; x += 0.48) b.boxm(0.05, 1.7, 0.07, PE, fr.clone().multiply(tm(x, 0.95, 0.035)));
  }
  c.ring4(0, BZ, 11.4, D, 3, 0.68, 0.34, 0.18, { faces: "blr", strip: true });
  b.box(3.2, 2.85, D + 1.1, CR, 0, 0, BZ + 0.55); b.box(3.3, 0.14, D + 1.2, "#e4d6bd", 0, 2.85, BZ + 0.55);
  const fe = tm(0, 0, BZ + 0.55 + (D + 1.1) / 2);
  b.boxm(2.3, 2.35, 0.06, "#5e7ea0", fe.clone().multiply(tm(0, 1.3, 0.0)));
  if (c.hi) c.grid(fe, 5, 5, 0.44, 0.44, 0.4, 0.4, 0.2, ["#7da2c8", "#8bb0d3", "#6f95bd"], null, 0.8); else c.wbox(fe, 0, 0.2, 2.2, 2.2, ["#7da2c8"], 0.05, 1);
  b.box(3.4, 0.1, 0.9, CR, 0, 0.75, BZ + 0.55 + (D + 1.1) / 2 + 0.4);
  c.flagUAE(0, BZ + 0.3, 1.3, 0.55, 2.99);
  c.disc(1.95, G.pave, 0, 2.4, 0.08, 0.03);
  c.fountain(0, 2.4, 1.45, "#e6ddca", 0.11, 8);
  for (const s of [-1, 1]) for (const [x, z] of [[2.6, 1.0], [2.6, 3.8], [4.4, 2.4]]) {
    c.disc(0.5, "#6aa34f", s * x, z, 0.08, 0.05, 12);
    if (c.hi) for (let i = 0; i < 5; i++) b.ball(0.08, i % 2 ? "#e0577a" : "#f08aa6", s * x + Math.cos(i * 1.3) * 0.28, 0.17, z + Math.sin(i * 1.3) * 0.28, 5, 3);
  }
  for (const [x, z] of c.hi ? [[-5.0, 0.2], [5.0, 0.2], [-5.0, 4.0], [5.0, 4.0], [-1.4, 4.6], [1.4, 4.6]] : [[-5.2, 0.6], [5.2, 0.6], [-5.2, 4.0], [5.2, 4.0]]) c.palm(x, z, 1.4, 0.9);
  return { top: 4.3 };
};

function frameArch(c, fr, w, h, color, pointed = true) { // a thick raised frame around a big arch
  const s = new THREE.Shape(), X = w / 2 + 0.18;
  s.moveTo(-X, 0); s.lineTo(X, 0); s.lineTo(X, h + 0.25); s.lineTo(-X, h + 0.25); s.lineTo(-X, 0);
  s.holes.push(archPath(new THREE.Path(), w * 0.78, h - 0.2, pointed, 0, 0.02));
  c.K.b.shape(s, 0.1, color, fr.clone().multiply(tm(0, 0, 0.04)), c.hi ? 6 : 3);
}

/* Ajman University: long terracotta-sand block with a pointed-arch arcade, taller arched centre, square crenellated
   corner towers, round lawn with a sculpture; the newer blue and teal striped block behind. */
INFO.au = { building: "Main arcaded building", approx: false };
B.au = c => {
  const { b } = c.K, S = "#cfa67c", CR = "#ebd9b8", ROOF = "#bf9670", DK = ["#3f3a36", "#47413b"], BZ = -3.3, D = 2.4, H = 2.1;
  c.pad(12, 12, G.grass);
  c.patch(12, 1.2, G.pave, 0, -1.55); c.patch(12, 0.9, G.road, 0, 5.55);
  b.box(10.0, H, D, S, 0, 0, BZ); b.box(10.1, 0.1, D + 0.1, CR, 0, H, BZ); b.box(10, 0.04, D - 0.2, ROOF, 0, H + 0.1, BZ);
  c.crenel(-4.9, 4.9, BZ + D / 2 - 0.08, H + 0.1, CR);
  for (const s of [-1, 1]) {
    const cx = s * 2.85, span = 3.0, fz = BZ + D / 2;
    b.box(span, 1.62, 0.42, "#a88763", cx, 0, fz + 0.2);
    c.arcade(tm(cx, 0, fz + 0.48), span, 1.66, 6, 0.32, 1.32, 0.14, CR, true);
    b.box(span + 0.05, 0.1, 0.56, CR, cx, 1.66, fz + 0.25);
    c.rows(tm(cx, 0, fz), span, 1, 0.6, 0.32, 1.78, DK, { sx: span / 6, ww: 0.24 });
  }
  for (const s of [-1, 1]) {
    const x = s * 5.1;
    b.box(1.5, 2.95, 2.9, S, x, 0, BZ + 0.15); b.box(1.6, 0.12, 3.0, CR, x, 2.95, BZ + 0.15);
    for (const zz of [BZ + 0.15 + 1.42, BZ + 0.15 - 1.42]) c.crenel(-0.72, 0.72, 0, 3.07, CR, 0.16, 0.14, 0, x, zz);
    const fr = tm(x, 0, BZ + 0.15 + 1.45); c.archWin(fr, 0, 0.3, 0.42, 1.2, true, DK); c.archWin(fr, 0, 1.75, 0.42, 0.85, true, DK);
  }
  b.box(2.7, 3.2, D + 1.0, S, 0, 0, BZ + 0.5); b.box(2.8, 0.12, D + 1.1, CR, 0, 3.2, BZ + 0.5);
  c.crenel(-1.3, 1.3, 0, 3.32, CR, 0.16, 0.14, 0, 0, BZ + 0.5 + (D + 1.0) / 2 - 0.08);
  const fc = tm(0, 0, BZ + 0.5 + (D + 1.0) / 2);
  frameArch(c, fc, 1.6, 2.65, CR);
  c.archWin(fc, 0, 0, 1.2, 2.4, true, DK);
  c.ring4(0, BZ, 10, D, 2, 0.75, 0.36, 0.4, { faces: "b", sx: 0.5 });
  b.box(4.0, 3.4, 1.6, "#e9eef2", 3.1, 0, -5.05);
  const fs = tm(3.1, 0, -4.25), cols = c.hi ? 10 : 5;
  for (let i = 0; i < cols; i++) c.wbox(fs, -1.8 + (i + 0.5) * 3.6 / cols, 0.2, 3.6 / cols - 0.06, 3.0, [i % 2 ? "#3cb0b5" : "#3a6ea8"], 0.06, 0.8);
  b.box(4.3, 0.12, 1.85, "#f4f4f2", 3.1, 3.4, -5.0);
  c.disc(1.75, G.pave, 0, 2.5, 0.08, 0.03); c.disc(1.5, G.grass2, 0, 2.5, 0.11, 0.05);
  b.cyl(0.42, 0.48, 0.25, "#e2d6bf", 0, 0.14, 2.5, 8);
  for (let i = 0; i < (c.hi ? 7 : 4); i++) { const k = c.hi ? i : i * 1.75, s2 = 0.3 - k * 0.032; b.boxm(s2, 0.34, s2, i % 2 ? "#c9b27a" : "#b39a5e", tm(0, 0.56 + k * 0.3, 2.5, k * 0.32)); }
  for (const [x, z] of c.hi ? [[-4.8, 0.6], [4.8, 0.6], [-3.2, 2.2], [3.2, 2.2], [-4.8, 3.8], [4.8, 3.8]] : [[-4.6, 0.8], [4.6, 0.8], [-4.6, 3.6], [4.6, 3.6]]) c.palm(x, z, 1.4, 0.9);
  return { top: 3.6 };
};

/* Abu Dhabi University: sand neoclassical block, portico of 6 tall white columns, heavy cornice, stepped parapet, flags. */
INFO.adu = { building: "Columned main entrance building", approx: false };
B.adu = c => {
  const { b } = c.K, S = "#d9b87f", WH = "#f4efe4", BZ = -3.6, D = 2.6, H = 2.45;
  c.pad(12, 12, G.grass);
  c.patch(12, 1.3, G.pave, 0, -1.6); c.patch(4.2, 4.2, G.pave, 0, 1.9); c.patch(12, 0.9, G.road, 0, 5.55);
  b.box(11.0, H, D, S, 0, 0, BZ); b.box(11.3, 0.22, D + 0.3, WH, 0, H, BZ); b.box(11.0, 0.12, D, S, 0, H + 0.22, BZ);
  b.box(11.1, 0.18, D + 0.1, WH, 0, 0, BZ);
  for (const s of [-1, 1]) {
    const fr = tm(s * 3.4, 0, BZ + D / 2);
    c.rows(fr, 3.4, 3, 0.75, 0.48, 0.28, ["#a7c0cf", "#b5ccd8"], { sx: 0.5, ww: 0.24 });
    if (c.hi) for (let x = -1.5; x <= 1.55; x += 0.5) b.boxm(0.36, 2.15, 0.03, WH, fr.clone().multiply(tm(x, 1.3, 0.0)));
    const wx = s * 4.75;
    b.box(1.5, 0.12, 0.6, WH, wx, 1.75, BZ + D / 2 + 0.3);
    for (let i = 0; i < 4; i++) b.cyl(0.07, 0.08, 1.6, WH, wx - 0.6 + i * 0.4, 0.15, BZ + D / 2 + 0.48, 8);
  }
  c.ring4(0, BZ, 11, D, 3, 0.75, 0.42, 0.28, { faces: "blr", sx: 0.5 });
  const PZ = BZ + D / 2;
  b.box(4.4, 0.2, 1.6, WH, 0, 0.08, PZ + 0.6); c.steps(0, PZ + 1.45, 3.2, 2, 0.1, 0.18, WH);
  b.box(3.8, 2.6, 0.2, S, 0, 0, PZ + 0.05);
  c.archWin(tm(0, 0, PZ + 0.15), 0, 0.28, 1.0, 1.85, false, ["#e8bf6e", "#efcb80"]);
  for (const s of [-1, 1]) c.archWin(tm(0, 0, PZ + 0.15), s * 1.25, 0.6, 0.5, 1.2, false, ["#e8bf6e"]);
  for (let i = 0; i < 6; i++) { const x = -1.85 + i * 0.74; b.cyl(0.16, 0.18, 2.3, WH, x, 0.28, PZ + 1.05, c.seg(12)); b.box(0.42, 0.12, 0.42, WH, x, 2.55, PZ + 1.05); b.box(0.42, 0.1, 0.42, WH, x, 0.28, PZ + 1.05); }
  b.box(4.5, 0.42, 1.55, WH, 0, 2.67, PZ + 0.6); b.box(4.65, 0.12, 1.65, "#e8e0cf", 0, 3.09, PZ + 0.6);
  b.box(3.2, 0.32, 1.2, WH, 0, 3.21, PZ + 0.45); b.box(1.9, 0.3, 0.9, WH, 0, 3.53, PZ + 0.35);
  for (let i = 0; i < 5; i++) c.flagUAE(-2.2 + i * 1.1, 4.25, 2.3, 0.55);
  for (const [x, z] of c.hi ? [[-3.6, 0.6], [3.6, 0.6], [-5.2, 1.6], [5.2, 1.6], [-4.2, 3.4], [4.2, 3.4]] : [[-3.6, 0.8], [3.6, 0.8], [-4.8, 3.2], [4.8, 3.2]]) c.palm(x, z, 1.4, 0.9);
  if (c.hi) for (let i = 0; i < 6; i++) for (const s of [-1, 1]) c.shrub(s * (2.4 + i * 0.55), -0.65, 0.8);
  return { top: 3.9 };
};

/* American University of Ras Al Khaimah: white and peach boxy blocks around a big lawn, red/blue/teal accent panels,
   a sloped entrance lawn with a hedge band, walkway with palms and a striped curb. */
INFO.aurak = { building: "Campus blocks around the main lawn", approx: false };
B.aurak = c => {
  const { b } = c.K, WH = "#f0eee8", PE = "#e3b890", RED = "#c8423a", BLU = "#2f6fb5", TEA = "#3aa6a8";
  c.pad(12, 12, G.grass);
  c.patch(4.6, 9.4, G.grass2, 0, 0.6);
  for (const s of [-1, 1]) c.patch(0.7, 9.6, G.pave, s * 2.6, 0.8);
  if (c.hi) for (let z = -3.9; z < 5.6; z += 0.3) for (const s of [-1, 1]) c.patch(0.08, 0.15, Math.round(z / 0.3) % 2 ? "#222222" : "#f2c230", s * 2.22, z, 0.08, 0.06);
  b.box(3.4, 3.5, 5.8, WH, -4.2, 0, -1.6); b.box(3.5, 0.1, 5.9, "#dedbd3", -4.2, 3.5, -1.6); b.box(3.1, 0.03, 5.5, "#b9b7b1", -4.2, 3.6, -1.6);
  c.ring4(-4.2, -1.6, 3.4, 5.8, 4, 0.78, 0.36, 0.3, { faces: "rfl", strip: true, day: ["#9fbdd0"] });
  b.box(0.55, 3.3, 0.12, RED, -3.4, 0.1, 1.33); b.box(0.12, 3.3, 1.2, RED, -2.47, 0.1, 0.6);
  b.box(3.4, 3.9, 5.4, PE, 4.2, 0, -1.4); b.box(3.5, 0.1, 5.5, "#d2a67e", 4.2, 3.9, -1.4);
  c.ring4(4.2, -1.4, 3.4, 5.4, 4, 0.85, 0.36, 0.35, { faces: "lfr", strip: true, day: ["#9fbdd0"] });
  b.box(0.12, 3.7, 1.0, TEA, 2.47, 0.1, -0.6); b.box(0.6, 3.7, 0.12, BLU, 5.0, 0.1, 1.33);
  b.box(4.4, 2.1, 2.3, WH, 0, 0, -4.7); b.box(4.5, 0.1, 2.4, "#dedbd3", 0, 2.1, -4.7); b.box(4.1, 0.03, 2.0, "#b9b7b1", 0, 2.2, -4.7);
  const fb = tm(0, 0, -3.55), nC = c.hi ? 8 : 4;
  for (let i = 0; i < nC; i++) c.wbox(fb, -1.9 + (i + 0.5) * 3.8 / nC, 0.2, 3.8 / nC - 0.05, 1.7, [[BLU, TEA, "#5aa0d8"][i % 3]], 0.05, 0.85);
  for (const [x, z, y] of [[-4.6, -2.6, 3.6], [-3.6, -0.8, 3.6], [4.5, -2.4, 4.0]]) b.box(0.6, 0.35, 0.5, "#c8c6c0", x, y, z);
  const wedge = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(1.9, 0), new THREE.Vector2(0, 0.7)]);
  b.shape(wedge, 4.2, G.grass, tm(0, 0.08, 3.4, -HP));
  b.boxm(3.6, 0.16, 0.22, G.hedge, tm(0, 0.48, 4.2, 0, -0.36));
  b.boxm(3.6, 0.12, 0.18, "#6bb35a", tm(0, 0.33, 4.75, 0, -0.36));
  for (const [x, z] of c.hi ? [[-3.2, 2.0], [3.2, 2.0], [-3.2, 3.6], [3.2, 3.6], [-3.2, 5.2], [3.2, 5.2]] : [[-3.2, 2.4], [3.2, 2.4], [-3.2, 5.0], [3.2, 5.0]]) c.palm(x, z, 1.4, 0.9);
  if (c.hi) for (const [x, z] of [[-1.2, -1.6], [1.4, -0.4], [-0.9, 1.0]]) c.tree(x, z, 0.8);
  return { top: 4.1 };
};

/* University of Dubai: sand block wrapped in thin white horizontal louvres with a big rounded end, solar panels. */
INFO.ud = { building: "Louvred campus building", approx: true };
B.ud = c => {
  const { b, w } = c.K, S = "#d6c3a4", WH = "#f3f3ef", DG = ["#4a5560", "#52606b"], x0 = -5.3, x1 = 2.6, z0 = -3.4, z1 = 0.4, H = 3.0, cz = (z0 + z1) / 2, R = (z1 - z0) / 2;
  c.pad(12, 12, G.sand); c.patch(10, 4.0, G.pave, -0.5, 2.6); c.patch(12, 0.9, G.road, 0, 5.55);
  b.box(x1 - x0, H, z1 - z0, S, (x0 + x1) / 2, 0, cz); b.cyl(R, R, H, S, x1, 0, cz, c.seg(28));
  b.box(x1 - x0, 0.1, z1 - z0 + 0.1, "#e9dcc4", (x0 + x1) / 2, H, cz); b.cyl(R + 0.05, R + 0.05, 0.1, "#e9dcc4", x1, H, cz, c.seg(28));
  const gx0 = x0 + 1.4;
  const ff = tm((gx0 + x1) / 2, 0, z1); for (let r = 0; r < 4; r++) c.wbox(ff, 0, 0.2 + r * 0.7, x1 - gx0, 0.55, DG, 0.04);
  for (let r = 0; r < 4; r++) c.arcBand(w, x1, cz, R - 0.01, R + 0.03, -HP, HP, 0.2 + r * 0.7, 0.55, c.wcol(DG), 20);
  const nL = c.hi ? 12 : 6, dy = (H - 0.4) / nL;
  for (let i = 0; i < nL; i++) {
    const y = 0.3 + i * dy;
    b.box(x1 - gx0, 0.06, 0.32, WH, (gx0 + x1) / 2, y, z1 + 0.18);
    c.arcBand(b, x1, cz, R + 0.02, R + 0.34, -HP - 0.02, HP + 0.02, y, 0.06, WH, 24);
    b.box(x1 - gx0, 0.06, 0.32, WH, (gx0 + x1) / 2, y, z0 - 0.18);
  }
  for (let x = gx0; x <= x1; x += c.hi ? 1.3 : 2.6) b.box(0.06, H - 0.2, 0.34, WH, x, 0.1, z1 + 0.18);
  c.rows(tm(x0 + 0.7, 0, z1), 1.2, 4, 0.7, 0.4, 0.2, DG, { sx: 0.35 });
  c.ring4((x0 + x1) / 2, cz, x1 - x0, z1 - z0, 4, 0.7, 0.4, 0.2, { faces: "l", sx: 0.5, day: DG });
  b.box(2.0, 0.1, 1.0, WH, -2.0, 1.0, z1 + 0.6); for (const s of [-1, 1]) b.box(0.06, 0.92, 0.06, "#9aa0a6", -2.0 + s * 0.9, 0.08, z1 + 1.0);
  const nP = c.hi ? 6 : 3;
  for (let i = 0; i < nP; i++) for (const zz of [cz - 0.8, cz + 0.6]) b.boxm(6.2 / nP - 0.15, 0.05, 0.9, "#2d4a7a", tm(x0 + 0.6 + (i + 0.5) * 6.2 / nP, H + 0.35, zz, 0, -0.35));
  for (const [x, z] of c.hi ? [[-4.6, 2.4], [-2.4, 3.6], [0.6, 2.6], [3.8, 3.6], [5.2, 1.4]] : [[-4.4, 2.6], [0.6, 2.8], [4.6, 2.6]]) c.palm(x, z, 1.4, 0.9);
  if (c.hi) for (let i = 0; i < 6; i++) c.shrub(4.0 + (i % 3) * 0.6, -4.6 + Math.floor(i / 3) * 0.7, 0.9);
  return { top: 3.5 };
};

/* Canadian University Dubai: glass block wrapped in a white diagonal lattice, front leaning out, roof sweeping forward,
   red diamond accents in the net, red band at the entrance. */
INFO.cud = { building: "City Walk lattice building", approx: false };
B.cud = c => {
  const { b } = c.K, WH = "#f2f2f2", RED = "#d12b2b", GLS = ["#6c8ca6", "#7896ae", "#64849e"], x0 = -3.8, x1 = 3.8, z0 = -3.6, z1 = 0.6, H = 4.2;
  c.pad(12, 12, "#d9d4ca"); c.patch(12, 1.4, G.road, 0, 5.3); c.patch(12, 0.15, "#c9c3b8", 0, 4.55, 0.08, 0.06);
  b.box(x1 - x0, H, z1 - z0, "#5f7c94", 0, 0, (z0 + z1) / 2);
  const F = c.F(0, (z0 + z1) / 2, x1 - x0, z1 - z0);
  for (const k of "fblr") { const sp = k === "f" || k === "b" ? x1 - x0 : z1 - z0; c.rows(F[k], sp - 0.2, 4, 1.0, 0.85, 0.1, GLS, { sx: c.hi ? 0.6 : 1.2, ww: c.hi ? 0.55 : 1.15 }); }
  b.box(x1 - x0 + 0.1, 0.1, z1 - z0 + 0.1, "#dfe3e6", 0, H, (z0 + z1) / 2);
  const lattice = (fr, Wd, Hh, sp, t = 0.09) => { // diagonal members clipped to a Wd x Hh rectangle; returns the nodes
    const tn = Math.tan(0.62), nodes = [];
    const seg = (xa, ya, xb, yb) => { const L = Math.hypot(xb - xa, yb - ya); if (L < 0.05) return; b.boxm(t, L, t, WH, fr.clone().multiply(tm((xa + xb) / 2, (ya + yb) / 2, 0, 0, 0, -Math.atan2(xb - xa, yb - ya)))); };
    const clip = (a, dir) => {
      const xAt = y => a + dir * y * tn, yl = (-Wd / 2 - a) / (dir * tn), yr = (Wd / 2 - a) / (dir * tn);
      const ya = Math.max(0, Math.min(yl, yr)), yb = Math.min(Hh, Math.max(yl, yr)); if (yb > ya) seg(xAt(ya), ya, xAt(yb), yb);
    };
    const n = Math.ceil((Wd + Hh * tn) / sp) + 1, A = [], Bv = [];
    for (let i = 0; i <= n; i++) { A.push(-Wd / 2 - Hh * tn + i * sp); Bv.push(-Wd / 2 + i * sp); }
    for (const a of A) clip(a, 1); for (const bb of Bv) clip(bb, -1);
    for (const a of A) for (const bb of Bv) { const y = (bb - a) / (2 * tn), x = (a + bb) / 2; if (y > 0.3 && y < Hh - 0.3 && Math.abs(x) < Wd / 2 - 0.3) nodes.push([x, y]); }
    b.boxm(Wd, t * 1.4, t * 1.4, WH, fr.clone().multiply(tm(0, Hh, 0))); b.boxm(Wd, t * 1.4, t * 1.4, WH, fr.clone().multiply(tm(0, 0.1, 0)));
    for (const s of [-1, 1]) b.boxm(t * 1.4, Hh, t * 1.4, WH, fr.clone().multiply(tm(s * Wd / 2, Hh / 2, 0)));
    return nodes;
  };
  const lean = 0.2, sp = c.hi ? 0.95 : 1.6, Hh = H + 0.75;
  const ffr = tm(0, 0.05, z1 + 0.35, 0, lean);
  const nodes = lattice(ffr, x1 - x0 + 0.9, Hh, sp, c.hi ? 0.08 : 0.11);
  for (const s of [-1, 1]) lattice(tm(s * (x1 + 0.3), 0.05, (z0 + z1) / 2 + 0.3, s * HP), z1 - z0 + 0.9, H + 0.2, sp, c.hi ? 0.08 : 0.11);
  const rr = rand(7), pickN = []; nodes.sort(() => rr() - 0.5);
  for (const p of nodes) if (pickN.length < (c.hi ? 9 : 5) && pickN.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 1.7)) pickN.push(p);
  for (const [x, y] of pickN) b.boxm(0.36, 0.36, 0.06, RED, ffr.clone().multiply(tm(x, y, 0.07, 0, 0, PI / 4)));
  c.ribbon([[0, H + 0.6, z0 + 0.6], [0, H + 0.75, z1 + 0.2], [0, H + 0.55, z1 + 1.35]], x1 - x0 + 1.2, 0.14, WH, 8);
  b.box(3.4, 0.6, 0.12, RED, 0, 0.75, z1 + 0.08); c.wbox(tm(0, 0, z1 + 0.06), 0, 0.1, 1.8, 0.62, ["#a9c3d4"], 0.05, 0.9);
  for (const [x, z] of c.hi ? [[-5.2, 2.8], [5.2, 2.8], [-2.2, 3.8], [2.2, 3.8]] : [[-5.0, 2.8], [5.0, 2.8]]) c.palm(x, z, 1.5, 0.9);
  if (c.hi) for (const [x, z] of [[-5.3, -2.0], [5.3, -2.0], [-5.3, -4.6], [5.3, -4.6]]) c.tree(x, z, 0.8);
  return { top: 5.3 };
};

/* University of Wollongong in Dubai: offset stacked boxes, dark navy glass, timber-brown vertical fins, white slab
   edges, terraces with trees. */
INFO.uowd = { building: "Stacked campus building", approx: false };
B.uowd = c => {
  const { b } = c.K, NV = ["#26354d", "#2c3c56", "#22304a"], WD = "#a06a3d", WH = "#f0f0ee";
  c.pad(12, 12, "#dad5cb"); c.patch(12, 0.9, G.road, 0, 5.55);
  const box = (xa, xb, za, zb, y, h, fins) => {
    const cx = (xa + xb) / 2, cz = (za + zb) / 2, W_ = xb - xa, D_ = zb - za;
    b.box(W_ - 0.05, h - 0.14, D_ - 0.05, "#1f2a3b", cx, y, cz);
    b.box(W_ + 0.12, 0.14, D_ + 0.12, WH, cx, y + h - 0.14, cz); b.box(W_ - 0.3, 0.025, D_ - 0.3, "#a9adb1", cx, y + h, cz); if (y < 0.1) b.box(W_ + 0.12, 0.1, D_ + 0.12, WH, cx, y, cz);
    const F = c.F(cx, cz, W_ - 0.05, D_ - 0.05), fl = Math.max(1, Math.round((h - 0.14) / 0.7));
    for (const k of "fblr") { const sp = k === "f" || k === "b" ? W_ : D_; for (let r = 0; r < fl; r++) c.rows(F[k], sp - 0.1, 1, 0.7, (h - 0.14) / fl - 0.12, y + 0.06 + r * (h - 0.14) / fl, NV, { sx: c.hi ? 0.55 : 1.1, ww: c.hi ? 0.5 : 1.05 }); }
    if (fins) for (const k of fins) { const sp = k === "f" || k === "b" ? W_ : D_, st = c.hi ? 0.24 : 0.48; for (let x = -sp / 2 + 0.12; x < sp / 2; x += st) b.boxm(0.06, h - 0.2, 0.2, WD, F[k].clone().multiply(tm(x, y + (h - 0.14) / 2, 0.1))); }
  };
  box(-4.6, 2.0, -3.6, 0.6, 0.0, 1.9, "f");
  box(-2.6, 4.4, -3.4, 0.2, 1.9, 1.75, "fr");
  box(-5.0, 1.0, -3.0, 1.7, 3.65, 1.6, "l");
  box(-4.0, 3.2, -4.8, -3.6, 0, 1.6, null);
  b.box(2.3, 0.2, 3.3, "#6b8f4e", 3.25, 3.65, -1.6); c.tree(3.0, -2.4, 0.6, 3.85); c.tree(3.6, -0.6, 0.55, 3.85);
  b.box(2.1, 0.06, 0.8, "#6b8f4e", 1.0, 1.9, 0.95);
  if (c.hi) { c.shrub(0.4, 0.95, 0.8, 1.96); c.shrub(1.5, 0.95, 0.8, 1.96); }
  b.box(1.4, 0.2, 1.4, "#6b8f4e", -0.6, 5.25, -1.4); c.tree(-0.6, -1.4, 0.55, 5.45);
  for (const [x, z] of c.hi ? [[-5.0, 2.8], [-2.0, 3.6], [1.6, 3.2], [4.8, 2.2], [5.2, -3.6]] : [[-4.6, 2.8], [1.6, 3.2], [4.8, 2.2]]) c.palm(x, z, 1.4, 0.9);
  return { top: 5.5 };
};

/* Heriot-Watt University Dubai: floors stacked like shifted drawers, dark glass bands, white slab edges with deep eaves,
   grey fins on the sunny side. */
INFO["hwu-dubai"] = { building: "Stacked campus building", approx: false };
B["hwu-dubai"] = c => {
  const { b } = c.K, DG = ["#34425a", "#3b4a63", "#2f3c53"], WH = "#ededeb", FN = "#a9aeb4";
  c.pad(12, 12, "#ddd8ce"); c.patch(12, 0.9, G.road, 0, 5.55); c.patch(7, 2.2, G.pave2, 0, 2.9);
  const floors = [[0, 0, 7.4], [1.1, 0, 7.6], [-0.9, 0.9, 7.4], [1.3, -0.2, 7.0], [-0.4, 0.5, 7.2]], fh = 0.88, D = 3.5, z0 = -2.6;
  floors.forEach(([dx, dz, Wd], i) => {
    const y = 0.08 + i * fh, cx = dx, cz = z0 + dz;
    b.box(Wd - 0.2, fh - 0.16, D - 0.2, "#283447", cx, y, cz);
    const F = c.F(cx, cz, Wd - 0.2, D - 0.2);
    for (const k of "fblr") c.rows(F[k], (k === "f" || k === "b" ? Wd : D) - 0.3, 1, fh, fh - 0.3, y + 0.08, DG, { sx: c.hi ? 0.5 : 1.0, ww: c.hi ? 0.46 : 0.96 });
    b.box(Wd + 0.35, 0.16, D + 0.45, WH, cx, y + fh - 0.16, cz + 0.05);
    if (i === floors.length - 1) { b.box(Wd - 0.5, 0.03, D - 0.3, "#a3a8ae", cx, y + fh, cz); b.box(1.0, 0.3, 0.8, "#8e949a", cx - 1.5, y + fh, cz - 0.4); }
    if (c.hi) for (let zz = -D / 2 + 0.3; zz < D / 2; zz += 0.45) b.box(0.32, fh - 0.2, 0.05, FN, cx + Wd / 2 - 0.02, y + 0.02, cz + zz);
    if (c.hi && i % 2 === 0) for (let x = -Wd / 2 + 0.3; x < Wd / 2; x += 0.9) b.box(0.05, fh - 0.2, 0.3, FN, cx + x, y + 0.02, cz + D / 2 + 0.05);
  });
  b.box(7.8, 0.12, D + 0.6, WH, 0, 0.08, z0);
  c.wbox(tm(0, 0, z0 + D / 2 - 0.05), 0, 0.1, 1.6, 0.62, ["#cfe0ea"], 0.08, 1);
  b.box(2.2, 0.32, 0.08, "#2b3442", 1.5, 0.08 + 4 * fh + 0.3, z0 + 0.5 + D / 2 - 0.02);
  if (c.dark) c.K.l.box(1.9, 0.05, 0.04, "#cfe6ff", 1.5, 0.08 + 4 * fh + 0.42, z0 + 0.5 + D / 2 + 0.03);
  for (const [x, z] of c.hi ? [[-4.6, 1.6], [-2.8, 3.8], [2.8, 3.8], [4.6, 1.6], [-5.2, -4.4], [5.2, -4.4]] : [[-4.4, 1.8], [4.4, 1.8], [0, 4.2]]) c.tree(x, z, 0.85);
  return { top: 4.7 };
};

/* University of Birmingham Dubai: wide symmetrical block of stone-brown and grey bays with sunshade fins, glass atrium,
   wings reaching forward, a sign band on the roof edge, long straight palm path with lamps. */
INFO["uob-dubai"] = { building: "Academic City campus building", approx: false };
B["uob-dubai"] = c => {
  const { b } = c.K, ST = "#b58e6c", GR = "#8c9096", WH = "#efe9df", BZ = -4.0, D = 2.6, H = 3.0;
  c.pad(12, 12, G.sand);
  c.patch(1.6, 6.4, G.pave, 0, 2.6); c.patch(8.2, 1.5, G.pave, 0, -1.95);
  for (const s of [-1, 1]) c.patch(1.0, 6.2, G.grass, s * 1.35, 2.7);
  b.box(11.6, H, D, ST, 0, 0, BZ); b.box(11.9, 0.1, D + 0.3, WH, 0, H, BZ); b.box(11.4, 0.03, D - 0.1, "#cbbca4", 0, H + 0.1, BZ);
  for (const s of [-1, 1]) { b.box(1.8, H, 3.4, ST, s * 4.9, 0, -1.4); b.box(2.0, 0.1, 3.6, WH, s * 4.9, H, -1.4); b.box(1.7, 0.03, 3.3, "#cbbca4", s * 4.9, H + 0.1, -1.4); }
  const fr = tm(0, 0, BZ + D / 2), nb = c.hi ? 16 : 8;
  for (let i = 0; i < nb; i++) {
    const x = -3.9 + (i + 0.5) * 7.8 / nb; if (Math.abs(x) < 1.1) continue;
    b.boxm(7.8 / nb - 0.06, H - 0.1, 0.06, i % 2 ? GR : ST, fr.clone().multiply(tm(x, H / 2, 0.02)));
    for (let r = 0; r < 4; r++) { c.wbox(fr, x, 0.2 + r * 0.7, 7.8 / nb - 0.2, 0.46, ["#86a3b8", "#93aec0"], 0.08); if (c.hi) b.boxm(7.8 / nb - 0.08, 0.04, 0.24, WH, fr.clone().multiply(tm(x, 0.7 + r * 0.7, 0.12))); }
  }
  for (const s of [-1, 1]) { const f = c.F(s * 4.9, -1.4, 1.8, 3.4); c.rows(f.f, 1.6, 4, 0.7, 0.46, 0.2, ["#86a3b8"], { sx: 0.4 }); c.rows(s < 0 ? f.r : f.l, 3.2, 4, 0.7, 0.46, 0.2, ["#86a3b8"], { sx: 0.5 }); }
  c.ring4(0, BZ, 11.6, D, 4, 0.7, 0.46, 0.2, { faces: "b", strip: !c.hi });
  b.box(2.4, H + 0.3, 0.9, "#6c879b", 0, 0, BZ + D / 2 + 0.3);
  const fa = tm(0, 0, BZ + D / 2 + 0.76); if (c.hi) c.grid(fa, 5, 6, 0.45, 0.55, 0.42, 0.5, 0.1, ["#a8c4d6", "#b6d0df"], null, 0.85); else c.wbox(fa, 0, 0.1, 2.2, 3.1, ["#a8c4d6"], 0.05, 1);
  b.box(2.8, 0.12, 1.3, WH, 0, H + 0.3, BZ + D / 2 + 0.35);
  b.box(3.2, 0.4, 0.12, "#3a3f46", 0, H + 0.12, BZ + D / 2 - 0.1);
  c.K[c.dark ? "l" : "b"].box(2.8, 0.08, 0.04, c.dark ? "#fff2d0" : "#c9cdd2", 0, H + 0.28, BZ + D / 2 - 0.02);
  const pz = c.hi ? [0.0, 1.0, 2.0, 3.0, 4.0, 5.0] : [0.3, 2.6, 4.9];
  for (const s of [-1, 1]) for (const z of pz) c.palm(s * 1.35, z, 1.35, 0.85);
  if (c.hi) for (const s of [-1, 1]) for (let z = 0.55; z < 5.6; z += 1.15) c.lamp(s * 0.95, z, 0.55);
  return { top: 3.6 };
};

/* RIT Dubai: sand block with a gently curved round-arch colonnade, framed blue glass entrance, white roof band, and
   rust-red domes on round halls behind (they read from above). */
INFO["rit-dubai"] = { building: "Silicon Oasis campus building", approx: true };
B["rit-dubai"] = c => {
  const { b } = c.K, S = "#d8be86", WH = "#f3f1ea", RU = "#a8543a", CR = "#e7d5aa", BZ = -1.2, D = 2.2, H = 2.15;
  c.pad(12, 12, G.grass); c.patch(12, 2.2, G.pave, 0, 1.35); c.patch(1.6, 3.6, G.pave, 0, 3.9);
  b.box(10.4, H, D, S, 0, 0, BZ); b.box(10.5, 0.24, D + 0.1, WH, 0, H - 0.1, BZ);
  c.ring4(0, BZ, 10.4, D, 3, 0.62, 0.34, 0.2, { faces: "blr", sx: 0.5 });
  c.rows(tm(0, 0, BZ + D / 2), 10.0, 2, 0.62, 0.34, 0.85, null, { sx: 0.5, skip: x => Math.abs(x) < 1.3 });
  const RC = 13, CZ = BZ + D / 2 - RC + 1.05, n = c.hi ? 14 : 8, aMax = Math.asin(4.6 / RC);
  for (let i = 0; i < n; i++) {
    const a = -aMax + (i + 0.5) * (2 * aMax) / n, x = Math.sin(a) * RC, z = CZ + Math.cos(a) * RC; if (Math.abs(x) < 1.25) continue;
    const bw = (2 * aMax * RC) / n;
    c.arcade(tm(x, 0.08, z, a), bw + 0.02, 1.45, 1, bw * 0.66, 1.15, 0.2, CR, false);
  }
  c.arcBand(b, 0, CZ, RC - 1.12, RC + 0.12, HP - aMax, HP + aMax, 1.53, 0.12, WH, 24);
  b.box(2.5, 2.7, 0.9, WH, 0, 0, BZ + D / 2 + 0.35);
  const fe = tm(0, 0, BZ + D / 2 + 0.81);
  if (c.hi) c.grid(fe, 4, 4, 0.5, 0.55, 0.46, 0.5, 0.2, ["#5a86b5", "#6893c0"], null, 0.85); else c.wbox(fe, 0, 0.2, 2.0, 2.2, ["#5a86b5"], 0.05, 1);
  if (c.hi) { const fl = tm(-4.4, 0, BZ + D / 2 + 0.03); for (let i = 0; i < 6; i++) { b.boxm(0.04, 1.6, 0.04, "#9aa0a6", fl.clone().multiply(tm(-0.5 + i * 0.2, 1.1, 0))); b.boxm(1.1, 0.04, 0.04, "#9aa0a6", fl.clone().multiply(tm(0, 0.4 + i * 0.28, 0))); } }
  b.cyl(2.0, 2.0, 1.55, S, -2.6, 0.08, -3.8, c.seg(28)); b.cyl(2.08, 2.08, 0.12, WH, -2.6, 1.6, -3.8, c.seg(28));
  b.dome(2.0, RU, -2.6, 1.72, -3.8, c.seg(24), 0.72);
  b.cyl(1.45, 1.45, 1.3, S, 2.9, 0.08, -4.4, c.seg(24)); b.cyl(1.52, 1.52, 0.1, WH, 2.9, 1.38, -4.4, c.seg(24));
  b.dome(1.45, RU, 2.9, 1.48, -4.4, c.seg(20), 0.72);
  if (c.hi) for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; c.win(new THREE.BoxGeometry(0.3, 0.5, 0.05), tm(-2.6 + Math.sin(a) * 2.0, 0.5, -3.8 + Math.cos(a) * 2.0, a)); }
  for (const s of [-1, 1]) { b.box(4.0, 0.22, 0.28, G.hedge, s * 3.3, 0.08, 2.75); b.box(0.28, 0.22, 2.6, G.hedge, s * 1.1, 0.08, 4.1); }
  for (const [x, z] of c.hi ? [[-5.3, 3.8], [5.3, 3.8], [-3.2, 4.6], [3.2, 4.6], [-5.4, -2.6], [5.4, -2.4]] : [[-5.0, 3.8], [5.0, 3.8], [-3.0, 4.6], [3.0, 4.6]]) c.palm(x, z, 1.4, 0.9);
  return { top: 3.2 };
};

/* MBRU: two tall sandstone blocks with vertical blue glass strips and steel fins, a recessed glass centre with the UAE
   flag colours, and a low round drum pavilion with a shallow dome in front. */
INFO.mbru = { building: "Academic building, Dubai Healthcare City", approx: false };
B.mbru = c => {
  const { b, l } = c.K, ST = "#c9a37a", ST2 = "#b88f66", BL = ["#3e6c9a", "#4777a5"], FN = "#c3c8cc";
  c.pad(12, 12, "#e6dccb"); c.patch(12, 0.9, G.road, 0, 5.55);
  for (const s of [-1, 1]) {
    const cx = s * 3.45, Wd = 3.6, cz = -2.5, Dd = 4.2, Hh = 5.6;
    b.box(Wd, Hh, Dd, ST, cx, 0, cz); b.box(Wd + 0.12, 0.14, Dd + 0.12, ST2, cx, Hh, cz);
    const F = c.F(cx, cz, Wd, Dd);
    for (const k of ["f", s < 0 ? "l" : "r", "b"]) {
      const sp = k === "f" || k === "b" ? Wd : Dd, n = k === "f" ? 5 : 6;
      for (let i = 0; i < n; i++) {
        const x = -sp / 2 + (i + 0.5) * sp / n;
        if (c.hi) for (let r = 0; r < 7; r++) c.wbox(F[k], x, 0.4 + r * 0.72, 0.28, 0.64, BL, 0.05); else c.wbox(F[k], x, 0.4, 0.28, 5.0, BL, 0.05);
        if (i < n - 1) b.boxm(0.06, 5.0, 0.22, FN, F[k].clone().multiply(tm(x + sp / n / 2, 2.9, 0.1)));
      }
    }
    b.box(Wd, 0.32, 0.12, ST2, cx, 0.08, cz + Dd / 2 + 0.02);
  }
  b.box(3.4, 4.6, 3.0, "#5d7f9f", 0, 0, -3.1);
  const fc = tm(0, 0, -1.58), fw = 2.7, fh = 2.4, fy = 1.7;
  const dim = col => (c.dark ? "#" + new THREE.Color(col).multiplyScalar(0.8).getHexString() : col);
  const put = (pw, ph, px, py, col) => l.boxm(pw, ph, 0.04, dim(col), fc.clone().multiply(tm(px, py, 0.03)));
  put(fw * 0.25, fh, -fw / 2 + fw * 0.125, fy + fh / 2, "#d2232a");
  put(fw * 0.75, fh / 3, fw * 0.125, fy + fh * 5 / 6, "#00843d"); put(fw * 0.75, fh / 3, fw * 0.125, fy + fh / 2, "#f4f4f4"); put(fw * 0.75, fh / 3, fw * 0.125, fy + fh / 6, "#1d1d1d");
  c.rows(fc, 3.0, 2, 0.7, 0.5, 0.2, ["#8fb1cc"], { sx: 0.5 }); c.wbox(fc, 0, 4.25, 3.0, 0.25, ["#8fb1cc"]);
  b.box(3.6, 0.12, 3.2, "#a88560", 0, 4.6, -3.1);
  const pz = 0.75;
  b.cyl(1.55, 1.55, 1.1, ST, 0, 0.08, pz, c.seg(32));
  const nG = c.hi ? 16 : 8; for (let i = 0; i < nG; i++) { const a = (i / nG) * TAU; c.win(new THREE.BoxGeometry(0.42, 0.6, 0.05), tm(Math.sin(a) * 1.55, 0.6, pz + Math.cos(a) * 1.55, a), ["#7fa3c4"]); }
  b.cyl(1.68, 1.68, 0.14, ST2, 0, 1.18, pz, c.seg(32));
  b.dome(1.6, "#d7c2a2", 0, 1.32, pz, c.seg(28), 0.38);
  for (const [x, z] of c.hi ? [[-3.0, 2.0], [3.0, 2.0], [-5.0, 3.6], [5.0, 3.6], [-2.4, 4.2], [2.4, 4.2]] : [[-3.0, 2.2], [3.0, 2.2], [-5.0, 3.8], [5.0, 3.8]]) c.palm(x, z, 1.5, 0.9);
  return { top: 5.8 };
};

/* Gulf Medical University: white and cream symmetrical building, central entrance block with a columned porch, pediment
   and a small gold-topped tower, long 3-floor wings with roof gardens, gold trim, gate pillars at the road. */
INFO.gmu = { building: "Main entrance building", approx: false };
B.gmu = c => {
  const { b } = c.K, WH = "#f3f0e8", CR = "#e7d8b8", GO = "#c79a42", ROOF = "#ddd6c6", BZ = -3.5, H = 2.15;
  c.pad(12, 12, G.grass); c.patch(12, 1.3, G.pave, 0, -1.35); c.patch(1.8, 6.0, G.pave, 0, 2.8); c.patch(12, 0.9, G.road, 0, 5.55);
  for (const s of [-1, 1]) {
    const cx = s * 3.85, Wd = 4.1, Dd = 2.6;
    b.box(Wd, H, Dd, CR, cx, 0, BZ); b.box(Wd + 0.1, 0.12, Dd + 0.1, WH, cx, H, BZ); b.box(Wd - 0.3, 0.04, Dd - 0.3, ROOF, cx, H + 0.12, BZ);
    b.box(2.6, 0.12, 1.6, "#6faa58", cx, H + 0.12, BZ); if (c.hi) for (let i = 0; i < 4; i++) c.shrub(cx - 0.9 + i * 0.6, BZ + 0.2, 0.7, H + 0.22);
    for (const y of [0.7, 1.4]) b.box(Wd + 0.02, 0.06, Dd + 0.02, WH, cx, y, BZ);
    const F = c.F(cx, BZ, Wd, Dd);
    for (const k of ["f", "b", s < 0 ? "l" : "r"]) {
      const sp = k === "l" || k === "r" ? Dd : Wd; c.rows(F[k], sp - 0.2, 3, 0.7, 0.38, 0.2, ["#a9c4d4", "#b6cfdc"], { sx: 0.5, ww: 0.3 });
      if (c.hi) for (let r = 0; r < 3; r++) b.boxm(sp - 0.3, 0.04, 0.07, GO, F[k].clone().multiply(tm(0, 0.18 + r * 0.7, 0.03)));
    }
  }
  b.box(3.6, 2.85, 3.2, WH, 0, 0, BZ + 0.2); b.box(3.75, 0.14, 3.35, CR, 0, 2.85, BZ + 0.2);
  const fc = tm(0, 0, BZ + 0.2 + 1.6); c.rows(fc, 3.2, 3, 0.75, 0.45, 0.3, ["#e3c47e", "#d9b86b"], { sx: 0.6, ww: 0.36, skip: (x, r) => r === 0 && Math.abs(x) < 0.7 });
  const PZ = BZ + 1.8 + 0.85;
  for (let i = 0; i < 4; i++) b.cyl(0.12, 0.13, 1.75, WH, -1.2 + i * 0.8, 0.08, PZ + 0.35, c.seg(10));
  b.box(3.1, 0.22, 1.25, WH, 0, 1.83, PZ - 0.05); b.box(3.2, 0.06, 1.35, GO, 0, 2.05, PZ - 0.05);
  b.shape(new THREE.Shape([new THREE.Vector2(-1.55, 0), new THREE.Vector2(1.55, 0), new THREE.Vector2(0, 0.62)]), 1.2, WH, tm(0, 2.11, PZ - 0.05));
  b.shape(new THREE.Shape([new THREE.Vector2(-0.25, 0), new THREE.Vector2(0.25, 0), new THREE.Vector2(0, 0.25)]), 0.04, GO, tm(0, 2.22, PZ + 0.57));
  c.wbox(tm(0, 0, BZ + 1.82), 0, 0.08, 1.0, 1.25, ["#e3c47e"], 0.05, 1);
  b.box(1.1, 0.95, 1.1, WH, 0, 2.99, BZ); b.box(1.25, 0.1, 1.25, CR, 0, 3.94, BZ);
  for (const [fx, fz, fry] of [[0, 0.55, 0], [0, -0.55, PI], [0.55, 0, HP], [-0.55, 0, -HP]]) c.archWin(tm(fx, 0, BZ + fz, fry), 0, 3.15, 0.36, 0.62, false, ["#e3c47e"]);
  b.add(new THREE.ConeGeometry(0.62, 0.6, 4), GO, tm(0, 4.34, BZ, PI / 4)); b.ball(0.08, GO, 0, 4.7, BZ, 6, 4);
  c.steps(0, PZ + 0.8, 2.4, 2, 0.08, 0.18, WH);
  for (const s of [-1, 1]) { b.box(0.36, 0.85, 0.36, "#9e3a30", s * 1.25, 0.08, 4.85); b.box(0.46, 0.12, 0.46, GO, s * 1.25, 0.93, 4.85); }
  for (const [x, z] of c.hi ? [[-3.0, 0.6], [3.0, 0.6], [-5.0, 1.2], [5.0, 1.2], [-3.4, 3.6], [3.4, 3.6]] : [[-3.0, 0.8], [3.0, 0.8], [-4.4, 3.4], [4.4, 3.4]]) c.palm(x, z, 1.4, 0.9);
  if (c.hi) for (let i = 0; i < 8; i++) for (const s of [-1, 1]) c.shrub(s * (1.2 + i * 0.6), -0.55, 0.75);
  return { top: 4.8 };
};

/* Al Ain University: very long white block with repeating vertical blue glass bays, a taller glass-fronted centre with a
   flat overhanging cap and canopy, end blocks stepping forward, forecourt with a roundabout and palms. */
INFO.aau = { building: "Main campus building", approx: false };
B.aau = c => {
  const { b } = c.K, WH = "#efebe0", TR = "#e0dbcf", BL = ["#4a86b8", "#5590c1", "#437fb1"], BZ = -3.8, D = 2.4, H = 2.35;
  c.pad(12, 12, G.pave); c.patch(12, 0.9, G.road, 0, 5.55);
  b.box(11.0, H, D, WH, 0, 0, BZ); b.box(11.1, 0.1, D + 0.1, TR, 0, H, BZ);
  for (const s of [-1, 1]) {
    const fr = tm(s * 2.95, 0, BZ + D / 2), n = c.hi ? 8 : 4, sp = 2.9;
    for (let i = 0; i < n; i++) { const x = -sp / 2 + (i + 0.5) * sp / n; c.wbox(fr, x, 0.2, sp / n * 0.62, 1.95, BL, 0.05); b.boxm(0.05, 2.1, 0.2, "#ffffff", fr.clone().multiply(tm(x + sp / n / 2, 1.2, 0.1))); }
  }
  c.ring4(0, BZ, 11, D, 3, 0.7, 0.36, 0.25, { faces: "blr", sx: 0.5, day: BL });
  for (const s of [-1, 1]) {
    const x = s * 5.05; b.box(1.6, 2.65, D + 1.2, WH, x, 0, BZ + 0.6); b.box(1.7, 0.1, D + 1.3, TR, x, 2.65, BZ + 0.6);
    const fr = tm(x, 0, BZ + 0.6 + (D + 1.2) / 2); c.wbox(fr, 0, 0.2, 0.5, 2.2, BL, 0.05); for (const t of [-1, 1]) c.wbox(fr, t * 0.5, 0.2, 0.2, 2.2, BL, 0.05);
  }
  b.box(3.3, 3.25, D + 1.3, WH, 0, 0, BZ + 0.65);
  const fc = tm(0, 0, BZ + 0.65 + (D + 1.3) / 2);
  if (c.hi) c.grid(fc, 6, 5, 0.45, 0.58, 0.42, 0.54, 0.2, ["#5b9bd0", "#6aa6d6", "#4f8fc6"], null, 0.85); else c.wbox(fc, 0, 0.2, 2.7, 2.85, ["#5b9bd0"], 0.05, 1);
  b.box(4.0, 0.16, D + 2.0, "#f7f5ef", 0, 3.25, BZ + 0.85); b.box(3.4, 0.03, D + 1.4, "#d7d3c9", 0, 3.41, BZ + 0.85);
  b.box(3.0, 0.1, 1.2, "#f7f5ef", 0, 1.0, BZ + 0.65 + (D + 1.3) / 2 + 0.55);
  for (const s of [-1, 1]) b.cyl(0.04, 0.04, 0.92, "#c9ced3", s * 1.35, 0.08, BZ + 0.65 + (D + 1.3) / 2 + 1.05, 6);
  c.disc(1.45, "#cfc8b9", 0, 3.1, 0.08, 0.04); c.disc(1.15, G.grass, 0, 3.1, 0.12, 0.05); c.palm(0, 3.1, 1.5, 1.0, 0.17);
  if (c.hi) for (let i = 0; i < 8; i++) c.shrub(Math.cos(i * 0.785) * 0.8, 3.1 + Math.sin(i * 0.785) * 0.8, 0.7, 0.14);
  for (const [x, z] of c.hi ? [[-4.6, 1.0], [4.6, 1.0], [-3.0, 1.6], [3.0, 1.6], [-4.8, 3.6], [4.8, 3.6], [-2.8, 4.4], [2.8, 4.4]] : [[-4.4, 1.2], [4.4, 1.2], [-4.4, 3.8], [4.4, 3.8]]) c.palm(x, z, 1.4, 0.9);
  return { top: 3.6 };
};

/* MBZUAI (Masdar City): a big box wrapped in a dark perforated metal screen, lifted on a low dark glass ground floor,
   with a stepped stack of white slabs and deep balconies on its left, a curved white entrance wall, pale pink-sand
   paving, terracotta Masdar blocks behind. */
INFO.mbzuai = { building: "Academic building, Masdar City", approx: false };
B.mbzuai = c => {
  const { b } = c.K, SC = "#55595f", SC2 = "#4b4f55", WH = "#ecebe6", GD = ["#34424f", "#3b4a58"], TC = "#c76b45", TC2 = "#b35d3a";
  c.pad(12, 12, "#dcbca5"); c.patch(12, 0.9, "#cfae96", 0, 5.55);
  if (c.hi) for (let x = -5.5; x < 6; x += 1.0) c.patch(0.04, 4.0, "#d2b29b", x, 3.0, 0.08, 0.01);
  // terracotta Masdar blocks behind
  for (const [x0, x1, h] of [[-5.9, -2.9, 4.9], [2.9, 5.9, 4.4]]) {
    const cx = (x0 + x1) / 2; b.box(x1 - x0, h, 1.5, TC, cx, 0, -5.15); b.box(x1 - x0 + 0.08, 0.1, 1.58, TC2, cx, h, -5.15);
    const f = c.F(cx, -5.15, x1 - x0, 1.5);
    for (const k of x0 < 0 ? "fl" : "fr") c.rows(f[k], k === "f" ? x1 - x0 : 1.5, Math.floor(h / 0.75), 0.75, 0.36, 0.35, ["#5b4a40"], { sx: 0.34, ww: 0.16 });
    if (c.hi) for (let x = x0 + 0.15; x < x1; x += 0.3) b.box(0.05, h - 0.2, 0.08, TC2, x, 0.1, -4.38);
  }
  // the screened box, lifted over a recessed glass ground floor
  const x0 = -1.6, x1 = 5.3, z0 = -4.3, z1 = 0.7, y0 = 1.05, y1 = 4.75, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, W_ = x1 - x0, D_ = z1 - z0;
  b.box(W_ - 0.5, y0, D_ - 0.5, "#2e3a45", cx, 0.08, cz);
  { const f = c.F(cx, cz, W_ - 0.5, D_ - 0.5); for (const k of "fblr") c.rows(f[k], k === "f" || k === "b" ? W_ - 0.6 : D_ - 0.6, 1, 1, 0.8, 0.12, GD, { sx: c.hi ? 0.6 : 1.2, ww: c.hi ? 0.56 : 1.16 }); }
  b.box(W_, y1 - y0, D_, SC, cx, y0, cz);
  b.box(W_ + 0.06, 0.08, D_ + 0.06, "#3f4348", cx, y1, cz); b.box(W_ - 0.3, 0.03, D_ - 0.3, "#6a6e73", cx, y1 + 0.08, cz);
  // perforation pattern: small squares, a few glow at night like light through the screen
  const F = c.F(cx, cz, W_, D_);
  for (const k of "fblr") {
    const sp = k === "f" || k === "b" ? W_ : D_, st = c.hi ? 0.32 : 0.64, cols = Math.floor((sp - 0.2) / st), rows = Math.floor((y1 - y0 - 0.2) / st);
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
      if (c.rnd() < 0.35) continue;
      const x = (i - (cols - 1) / 2) * st, y = y0 + 0.12 + r * st;
      if (c.dark) { if (c.rnd() < 0.5) c.wbox(F[k], x, y, st * 0.42, st * 0.42, null, 0.03, 0.8); }
      else b.boxm(st * 0.5, st * 0.5, 0.03, (i + r) % 3 ? SC2 : "#686c72", F[k].clone().multiply(tm(x, y + st * 0.25, 0.01)));
    }
  }
  // stepped stack of white slabs with deep shaded balconies on the left
  const sx0 = -5.5, sx1 = -1.6, scx = (sx0 + sx1) / 2;
  b.box(sx1 - sx0 - 0.1, y1 - 0.1, 3.6, "#2f3b47", scx, 0.08, -2.6);
  { const f = c.F(scx, -2.6, sx1 - sx0 - 0.1, 3.6); for (let r = 0; r < 5; r++) for (const k of "fl") c.rows(f[k], k === "f" ? sx1 - sx0 - 0.3 : 3.4, 1, 1, 0.55, 0.2 + r * 0.92, GD, { sx: c.hi ? 0.55 : 1.1, ww: c.hi ? 0.5 : 1.05 }); }
  for (let i = 0; i < 6; i++) {
    const y = 0.08 + i * 0.92, dz = 0.35 + i * 0.22, d = 3.6 + dz;
    b.box(sx1 - sx0 + (i ? 0.1 : 0), 0.16, d, WH, scx, y + (i ? -0.08 : 0.0), -2.6 - 1.8 + d / 2);
    if (i && c.hi) { b.box(sx1 - sx0, 0.22, 0.03, "#cfd3d6", scx, y + 0.08, -2.6 - 1.8 + d - 0.02); }
    if (i === 5) b.box(sx1 - sx0 - 0.4, 0.03, d - 0.5, "#9da2a7", scx, y + 0.08, -2.6 - 1.8 + d / 2 - 0.1);
  }
  // curved white entrance wall with a plain blue panel, under the lifted box
  c.arcBand(b, 2.0, 0.9, 1.55, 1.75, -0.2, 2.5, 0.08, 1.15, "#e4dcd0", 24);
  b.boxm(0.9, 0.36, 0.05, "#2f6fb5", tm(2.0 + Math.cos(1.2) * 1.77, 0.75, 0.9 + Math.sin(1.2) * 1.77, Math.atan2(Math.cos(1.2), Math.sin(1.2))));
  for (const [x, z] of c.hi ? [[-4.6, 2.0], [-2.4, 3.6], [0.4, 4.4], [4.6, 3.0], [5.2, 1.4]] : [[-4.4, 2.2], [0.4, 4.2], [4.6, 3.0]]) c.palm(x, z, 1.45, 0.9);
  if (c.hi) for (let i = 0; i < 5; i++) c.lamp(-1.0 + i * 1.3, 2.8, 0.55);
  return { top: 4.9 };
};

/* UAEU (Al Ain): the Crescent Building. A curved arc with a lilac, blue and white pixel-panel skin on its outer face,
   a glass inner face with a long overhang, and a big white folded roof over the courtyard with a pool and palms. */
INFO.uaeu = { building: "Crescent Building, Al Ain", approx: false };
B.uaeu = c => {
  const { b } = c.K, PX = ["#8e7bc8", "#3e5aa8", "#f0f0f4", "#a796d6", "#f0f0f4"], WH = "#f6f6f3";
  const CX = 0, CZ = -4.6, RO = 8.5, RI = 6.2, A0 = PI / 4 + 0.02, A1 = PI * 3 / 4 - 0.02, H = 2.75;
  c.pad(12, 12, G.grass); c.patch(12, 0.9, G.road, 0, 5.55);
  c.patch(9.6, 5.2, G.pave, 0, -2.6);
  // the arc body, roof and base
  c.arcBand(b, CX, CZ, RI, RO, A0, A1, 0.08, H, "#e9e8ec", 36);
  c.arcBand(b, CX, CZ, RI - 0.85, RO + 0.06, A0 - 0.01, A1 + 0.01, H + 0.08, 0.1, "#c9c8d0", 36); // roof with the long inner overhang
  c.arcBand(b, CX, CZ, RO - 0.05, RO + 0.04, A0, A1, 0.08, 0.35, "#5d5a6e", 36);
  // pixel panels on the outer face, window slits between the panel rows
  const nS = c.hi ? 30 : 15, dA = (A1 - A0) / nS, chord = 2 * RO * Math.sin(dA / 2);
  for (let i = 0; i < nS; i++) {
    const a = A0 + (i + 0.5) * dA, fr = tm(CX + Math.cos(a) * RO, 0, CZ + Math.sin(a) * RO, Math.atan2(Math.cos(a), Math.sin(a)));
    const nc = c.hi ? 2 : 1, pw = chord / nc;
    for (let r = 0; r < 4; r++) {
      for (let j = 0; j < nc; j++) { const col = PX[(c.rnd() * PX.length) | 0]; b.boxm(pw - 0.03, 0.42, 0.05, col, fr.clone().multiply(tm(-chord / 2 + (j + 0.5) * pw, 0.62 + r * 0.6, 0.02))); }
      c.wbox(fr, 0, 0.36 + r * 0.6, chord - 0.02, 0.1, ["#4a5568"], 0.04);
    }
  }
  // glass inner face
  const nI = c.hi ? 22 : 11, dI = (A1 - A0) / nI, ch2 = 2 * RI * Math.sin(dI / 2);
  for (let i = 0; i < nI; i++) {
    const a = A0 + (i + 0.5) * dI, fr = tm(CX + Math.cos(a) * RI, 0, CZ + Math.sin(a) * RI, Math.atan2(-Math.cos(a), -Math.sin(a)));
    for (let r = 0; r < 4; r++) c.wbox(fr, 0, 0.16 + r * 0.66, ch2 - 0.05, 0.56, ["#5f86a8", "#6b91b2"], 0.05);
  }
  // white folded roof over the courtyard: three plates meeting at ridges, with pointed tips
  const plate = (P, Q, R, col) => { // a thin double-sided triangle plate
    const t = 0.07, up = p => [p[0], p[1] + t, p[2]];
    const ny = (Q[2] - P[2]) * (R[0] - P[0]) - (Q[0] - P[0]) * (R[2] - P[2]), [A2, B2, C2] = ny > 0 ? [P, Q, R] : [P, R, Q]; // ny > 0: P, Q, R faces up
    b.tri(up(A2), up(B2), up(C2), col); b.tri(A2, C2, B2, col);
    for (const [u, v] of [[P, Q], [Q, R], [R, P]]) b.quad(u, v, up(v), up(u), col);
  };
  const ridgeF = [0, 4.5, 0.9], ridgeB = [0, 3.7, -5.3], tipL = [-5.3, 3.05, -1.0], tipR = [5.3, 3.05, -1.0], tipF = 0;
  plate(ridgeF, tipL, ridgeB, WH); plate(ridgeF, ridgeB, tipR, "#ececea");
  plate(tipL, [-2.6, 3.3, -5.0], ridgeB, "#f1f1ee"); plate(ridgeB, [2.6, 3.3, -5.0], tipR, "#e6e6e3");
  for (const p of [[-4.3, -1.3], [4.3, -1.3], [0, -4.9], [-2.2, -4.5], [2.2, -4.5]]) b.cyl(0.05, 0.06, 3.1, "#dcdcd8", p[0], 0.08, p[1], 6);
  void tipF;
  // courtyard pool and palms
  c.pool(0, -2.6, 3.6, 1.6, "#e2dacb");
  for (const [x, z] of c.hi ? [[-3.0, -3.6], [3.0, -3.6], [-2.6, -1.0], [2.6, -1.0], [-4.6, -4.6], [4.6, -4.6]] : [[-3.0, -3.4], [3.0, -3.4], [0, -4.8]]) c.palm(x, z, 1.3, 0.85);
  for (const [x, z] of c.hi ? [[-5.0, 4.6], [-2.4, 5.0], [0.2, 5.0], [2.8, 5.0], [5.0, 4.4]] : [[-4.4, 4.8], [0, 5.0], [4.4, 4.8]]) c.palm(x, z, 1.4, 0.9);
  return { top: 4.6 };
};

/* Middlesex University Dubai (Knowledge Park): cream and white 5-floor blocks in an L, tall arched windows, balconies
   with green-teal rails, pale yellow bands, a big two-floor arched entrance bay on the corner, trees and palms. */
INFO["mdx-dubai"] = { building: "Knowledge Park campus blocks", approx: false };
B["mdx-dubai"] = c => {
  const { b } = c.K, CR = "#e9dfc3", WH = "#f7f5ee", YE = "#e8d58a", TE = "#3e8c86", RB = "#a5564a", DK = ["#4a5866", "#55636f"], H = 3.45, fl = 0.66;
  c.pad(12, 12, G.pave); c.patch(12, 0.9, G.road, 0, 5.55);
  c.patch(5.2, 4.6, G.grass, -2.6, 2.5); if (c.hi) c.patch(0.9, 4.6, G.pave2, -1.1, 2.5, 0.08, 0.04);
  const block = (x0, x1, z0, z1, col, faces, balcFace) => {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, W_ = x1 - x0, D_ = z1 - z0;
    b.box(W_, H, D_, col, cx, 0, cz); b.box(W_ + 0.12, 0.16, D_ + 0.12, YE, cx, H, cz); b.box(W_ - 0.2, 0.04, D_ - 0.2, "#d9cfb6", cx, H + 0.16, cz);
    for (let r = 1; r < 5; r++) b.box(W_ + 0.03, 0.05, D_ + 0.03, r === 1 ? YE : WH, cx, 0.08 + r * fl, cz);
    const f = c.F(cx, cz, W_, D_);
    for (const k of faces) {
      const sp = k === "f" || k === "b" ? W_ : D_, n = Math.floor((sp - 0.3) / (c.hi ? 0.5 : 1.0));
      for (let r = 0; r < 5; r++) for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) / 2) * (sp - 0.3) / n;
        if (c.hi) c.archWin(f[k], x, 0.2 + r * fl, 0.26, 0.46, false, DK); else c.wbox(f[k], x, 0.2 + r * fl, 0.6, 0.4, DK);
      }
      if (k === balcFace) for (let r = 2; r < 5; r++) for (const x of [-sp * 0.3, sp * 0.05, sp * 0.33]) {
        b.boxm(1.0, 0.06, 0.42, WH, f[k].clone().multiply(tm(x, 0.08 + r * fl, 0.21)));
        b.boxm(1.0, 0.18, 0.03, TE, f[k].clone().multiply(tm(x, 0.2 + r * fl, 0.41)));
        if (c.hi) for (const s of [-1, 1]) b.boxm(0.03, 0.18, 0.42, TE, f[k].clone().multiply(tm(x + s * 0.5, 0.2 + r * fl, 0.21)));
      }
    }
    return f;
  };
  block(-5.6, 1.6, -5.2, -2.4, CR, "fl", "f");
  const f2 = block(2.4, 5.6, -5.2, 1.4, WH, "flr", "l");
  // corner entrance bay: a projecting cream block with a big two-floor arch, yellow frame
  const ex = 0.7, ez = -2.4;
  b.box(2.2, H + 0.25, 0.8, CR, ex, 0, ez + 0.4); b.box(2.3, 0.18, 0.9, YE, ex, H + 0.25, ez + 0.4);
  const fe = tm(ex, 0, ez + 0.8);
  frameArch(c, fe, 1.25, 1.55, YE, false);
  c.archWin(fe.clone().multiply(tm(0, 0, 0.03)), 0, 0.1, 1.0, 1.42, false, ["#3e4b58"]);
  c.rows(fe, 1.8, 2, fl, 0.42, 1.72 + 0.2, DK, { sx: 0.5, ww: 0.3 });
  // arched bay on the end of the white block too
  const fs = tm(4.0, 0, 1.4 + 0.02);
  b.boxm(2.0, H, 0.1, CR, fs.clone().multiply(tm(0, H / 2, 0.02)));
  frameArch(c, fs.clone().multiply(tm(0, 0, 0.06)), 1.1, 1.45, YE, false);
  c.archWin(fs.clone().multiply(tm(0, 0, 0.1)), 0, 0.1, 0.86, 1.32, false, ["#3e4b58"]);
  for (let r = 3; r < 5; r++) c.archWin(fs.clone().multiply(tm(0, 0, 0.08)), 0, 0.2 + r * fl, 0.3, 0.46, false, DK);
  // glass walkway bridge between the blocks, red-brown accent band on the side
  b.box(0.85, 0.5, 1.1, "#7a93a8", 2.0, 2.1, -3.8); c.wbox(tm(2.0, 0, -3.25), 0, 2.15, 0.8, 0.4, ["#a9c3d4"]);
  b.box(0.05, 0.22, 6.5, RB, 5.62, 0.08 + 0.66 * 1 + 0.06, -1.9);
  // trees and palms around paved walkways
  for (const [x, z] of c.hi ? [[-4.6, 1.2], [-2.6, 3.8], [-4.4, 4.0], [0.6, 2.6], [1.4, 4.4]] : [[-4.4, 1.6], [-2.4, 3.8], [0.8, 3.2]]) c.tree(x, z, 0.9);
  for (const [x, z] of c.hi ? [[-0.2, 0.0], [1.8, 0.2], [3.4, 3.4], [5.0, 3.0], [-5.2, -1.4]] : [[1.8, 0.2], [4.2, 3.2]]) c.palm(x, z, 1.4, 0.9);
  void f2;
  return { top: 3.9 };
};

/* ------------------------------------------------------------------------------------------------------------------
   Generic archetypes for the other universities: plain, neutral, no setting beyond a grey pad.
   ------------------------------------------------------------------------------------------------------------------ */
const ARCH_KINDS = ["tower", "courtyard", "dome", "glass", "cluster", "block"];
function archetype(kind, o = {}) {
  if (!ARCH_KINDS.includes(kind)) kind = "block";
  const c = makeCtx({ dark: o.dark, detail: o.detail || "low" }, (o.seed >>> 0) || hash(kind)), { b } = c.K, r = c.rnd;
  const tint = o.tint || "#7a8a99", tintM = "#" + new THREE.Color("#d9d6cf").lerp(new THREE.Color(tint), 0.35).getHexString();
  const WALL = ["#d6d2ca", "#cfcbc3", "#dad7d0", "#c9c6c0"][(r() * 4) | 0], ROOF = "#b8b5ae";
  c.pad(8.4, 8.4, "#d2cfc8");
  const day = ["#b4c3cc", "#c0ced6"];
  if (kind === "tower") {
    const h = 6.5 + r() * 3, s = 3.0 + r() * 0.6;
    b.box(s + 1.2, 0.8, s + 1.2, WALL, 0, 0, 0); b.box(s, h, s, WALL, 0, 0.8, 0); b.box(s + 0.1, 0.25, s + 0.1, tintM, 0, h + 0.8, 0);
    c.ring4(0, 0, s, s, Math.floor((h - 0.4) / 0.7), 0.7, 0.38, 1.0, { strip: true, day });
  } else if (kind === "courtyard") {
    const S = 6.4 + r() * 0.8, I = S - 3.0, h = 1.9 + r() * 0.5, sq = q => [[-q / 2, -q / 2], [q / 2, -q / 2], [q / 2, q / 2], [-q / 2, q / 2]];
    b.plan(sq(S), h, WALL, 0, [sq(I)]); b.plan(sq(S + 0.1), 0.12, tintM, h, [sq(I - 0.1)]);
    c.ring4(0, 0, S, S, 2, 0.75, 0.36, 0.3, { strip: true, day });
  } else if (kind === "dome") {
    const s = 5.0, h = 2.0;
    b.box(s, h, s, WALL, 0, 0, 0); b.box(s + 0.1, 0.12, s + 0.1, ROOF, 0, h, 0);
    b.dome(1.7, tintM, 0, h + 0.12, 0, 16, 0.6);
    c.ring4(0, 0, s, s, 2, 0.75, 0.36, 0.3, { strip: true, day });
  } else if (kind === "glass") {
    const W_ = 5.0 + r(), D_ = 3.6, h = 3.4 + r() * 1.2;
    b.box(W_, h, D_, "#7d93a3", 0, 0, 0); b.box(W_ + 0.1, 0.14, D_ + 0.1, tintM, 0, h, 0);
    c.ring4(0, 0, W_, D_, Math.floor(h / 0.7), 0.7, 0.62, 0.1, { strip: true, day: ["#9fb6c6", "#a9bfcd"] });
  } else if (kind === "cluster") {
    for (const [x, z, s, h] of [[-1.9, -1.2, 2.6, 2.2 + r()], [1.8, -1.6, 2.4, 1.6 + r()], [0.2, 1.8, 2.8, 1.4 + r() * 0.6]]) {
      b.box(s, h, s, WALL, x, 0, z); b.box(s + 0.08, 0.1, s + 0.08, tintM, x, h, z); c.ring4(x, z, s, s, Math.max(1, Math.floor(h / 0.75)), 0.75, 0.34, 0.3, { strip: true, day });
    }
  } else {
    const W_ = 6.6 + r(), D_ = 2.8, h = 2.2 + r() * 0.6;
    b.box(W_, h, D_, WALL, 0, 0, -0.4); b.box(W_ + 0.1, 0.12, D_ + 0.1, tintM, 0, h, -0.4);
    c.ring4(0, -0.4, W_, D_, Math.floor(h / 0.72), 0.72, 0.36, 0.3, { strip: true, day });
    b.box(1.6, 0.08, 0.8, tintM, 0, 0.9, -0.4 + D_ / 2 + 0.4);
  }
  const g = finish(c, "archetype-" + kind); g.userData.kind = kind;
  return g;
}

const IDS = ["aus", "uos", "uaeu", "zu", "ku", "nyuad", "sorbonne-ad", "aud", "mbzuai", "hct", "au", "adu", "aurak", "ud", "cud", "uowd", "hwu-dubai", "mdx-dubai", "uob-dubai", "rit-dubai", "mbru", "gmu", "aau"];

function build(id, o = {}) {
  const fn = B[id]; if (!fn) return null;
  const c = makeCtx(o, hash(id));
  const meta = fn(c) || {};
  const g = finish(c, id); g.userData.top = meta.top || 4; g.userData.detail = c.hi ? "high" : "low";
  return g;
}

window.TryUAEBuildings = {
  version: 1, three: THREE.REVISION, ids: IDS.slice(), kinds: ARCH_KINDS.slice(),
  has: id => Object.prototype.hasOwnProperty.call(B, id),
  build, archetype,
  info: id => (INFO[id] ? { ...INFO[id] } : null),
};
window.dispatchEvent(new CustomEvent("tryuaebuildings"));
