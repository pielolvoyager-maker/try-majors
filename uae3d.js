import * as THREE from "./vendor/three.module.js";
// v10 phone speed: a lighter tier only on a touch screen of phone size (a wide screen with a mouse keeps full quality).
const LITE = (() => { try { return matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) <= 820; } catch (e) { return false; } })();
/* Tryversity v6: the UAE map. A calm relief map of the United Arab Emirates, all seven emirates, with the country's
   universities standing on it, and a search that lights every university offering a major.
   Third pass (14 Dec): the land is real vector geometry from OpenStreetMap rings (window.TRY_UAE_COUNTRY, work6/uae/country.js,
   (c) OpenStreetMap contributors, ODbL), so the coast is smooth at every zoom. Sea depth, sand tone, relief shading, green and
   city lights come from one small field texture computed once, in short slices, at mount. Nothing is repainted while the
   student moves the map. Frames are drawn only when something changes, and the quality steps down on slow graphics.
   Optional extra data, window.TRY_UAE_FEATURES (work6/uae/features.js: roads, places, peaks, green), is loaded after the
   first picture. three.js r187 (MIT), vendored in ./vendor. Other code uses it only through window.TryUAE (version 1).
   v7 (14 Dec): every university stands at its real point from data.js (lat, lon, loc, sites): one pin per located site, never a
   rounded or made-up point. Pins that share one official address fan out under one tag; area-only points carry an "approximate"
   ring; a university with no located point sits in the "Location not confirmed yet" tray. Close up, the real building outlines
   of the campus files (uae/campus/*.js) are drawn. Part B (14 Dec): close in, a crisp vector map from OpenStreetMap (uae/fabric.js, uae/district/*.js, loaded on demand) over a dimmed
   ground; the satellite pictures serve the far views only. Optional layers, each switched on only when its file exists (contracts in
   pitch/spec-v7.md section 4): ground pictures (uae/img/index.js), the skyline and roads (uae/fabric.js), districts
   (uae/district-index.js). With any of them missing the map looks as it did, with no error. */

THREE.setConsoleFunction((type, msg, ...rest) => { if (type !== "log") console[type](msg, ...rest); });

const TAU = Math.PI * 2, PI = Math.PI;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = s => { let h = 2166136261; for (const ch of String(s || "")) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rand = seed => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const num = v => (v == null || v === "" ? NaN : +v);
const MOTIONS = ["full", "calm", "off"];
const normMotion = m => (MOTIONS.includes(m) ? m : (matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "full"));
const NOTE = d => `Independent student project. Not affiliated with or endorsed by any university. Buildings are simplified models. Facts come from official pages, checked on ${d || "the date shown"}.`;
const OSM_URL = "https://www.openstreetmap.org/copyright";
const yieldNow = () => new Promise(r => setTimeout(r, 0));
const slicer = (budget = 8) => { let t = performance.now(); return async () => { if (performance.now() - t > budget) { await yieldNow(); t = performance.now(); } }; };

/* ===== Loading: the outline and the campus index are plain scripts next to this module. If the host page has not
   included them, load them here (same folder, no other host). TryUAE fires "tryuae" once they are in. ===== */
const HERE = new URL("./", import.meta.url);
const loadScript = rel => new Promise(res => {
  try {
    const s = document.createElement("script"); s.src = new URL(rel, HERE).href; s.async = true;
    const t = setTimeout(() => res(false), 8000);
    s.onload = () => { clearTimeout(t); res(true); }; s.onerror = () => { clearTimeout(t); s.remove(); res(false); };
    document.head.append(s);
  } catch (e) { res(false); }
});
let READY_DONE = false, PENDING = null, FEATURES = null, GEO = null; // GEO: the outline rings, built once (v7 speed)
const READY = (async () => {
  const jobs = [];
  if (window.TRY_UAE_COUNTRY === undefined) jobs.push(loadScript("uae/country.js?v=10"));
  if (window.TRY_UAE_CAMPUS_INDEX === undefined) jobs.push(loadScript("uae/campus-index.js?v=10"));
  if (!window.TryColleges) jobs.push(loadScript("colleges.js?v=10")); // small; the panel and the university buttons use it
  await Promise.all(jobs);
})();
// Roads, places, peaks and green: optional, loaded once after the first picture. The map looks right without them.
const loadFeatures = () => {
  if (!FEATURES) FEATURES = window.TRY_UAE_FEATURES !== undefined ? Promise.resolve(true) : loadScript("uae/features.js?v=10");
  return FEATURES.then(() => { const F = window.TRY_UAE_FEATURES; return F && typeof F === "object" ? F : null; });
};
// v7 optional files: loaded once each, after the first picture. A missing file resolves to null and changes nothing.
const OPT = {};
const loadOpt = (name, rel, check) => {
  if (!OPT[name]) OPT[name] = (check() ? Promise.resolve(true) : loadScript(rel)).then(() => { try { return check() || null; } catch (e) { return null; } });
  return OPT[name];
};
const okObj = x => (x && typeof x === "object" ? x : null);
const loadFabric = () => loadOpt("fabric", "uae/fabric.js?v=10", () => okObj(window.TRY_UAE_FABRIC));
const loadDistricts = () => loadOpt("districts", "uae/district-index.js?v=10", () => { const D = okObj(window.TRY_UAE_DISTRICT_INDEX); return D && Array.isArray(D.districts) ? D : null; });
const loadCoast = () => loadOpt("coast", "uae/coast.js?v=10", () => { const X = okObj(window.TRY_UAE_COAST); return X && Array.isArray(X.boxes) ? X : null; });
const loadImgIndex = () => loadOpt("img", "uae/img/index.js?v=10", () => { const I = okObj(window.TRY_UAE_IMG_INDEX); return I && Array.isArray(I.tiles) ? I : null; });
// v7 part B: one district file (streets, buildings, green, water, rail, stops), loaded only when the view comes close
const DIST_LOAD = {};
const loadDistrictFile = (id, file) => {
  const has = () => okObj(window.TRY_UAE_DISTRICT && window.TRY_UAE_DISTRICT[id]);
  if (!DIST_LOAD[id]) DIST_LOAD[id] = (has() ? Promise.resolve(true) : loadScript(String(file).replace(/^\.?\/?/, "") + "?v=7")).then(() => has());
  return DIST_LOAD[id];
};
const CAMPUS_LOAD = {};
const loadCampus = (key, file) => {
  const has = () => okObj(window.TRY_UAE_CAMPUS && window.TRY_UAE_CAMPUS[key]);
  if (!CAMPUS_LOAD[key]) CAMPUS_LOAD[key] = (has() ? Promise.resolve(true) : loadScript(file + "?v=7")).then(() => has());
  return CAMPUS_LOAD[key];
};

/* ===== Geography. The world box and the projection (1 world unit = 1 km, x east, z south). ===== */
const EX = { w: 49.8, e: 58.4, s: 21.6, n: 27.6 };
const LON0 = (EX.w + EX.e) / 2, LAT0 = (EX.s + EX.n) / 2, KX = 111.32 * Math.cos(24.6 * PI / 180), KZ = 110.57;
const WW = (EX.e - EX.w) * KX, WH = (EX.n - EX.s) * KZ;
const WORLD = { x0: -WW / 2, z0: -WH / 2, sx: WW, sz: WH };
const proj = (lon, lat) => [(lon - LON0) * KX, -(lat - LAT0) * KZ];
const unproj = (x, z) => [x / KX + LON0, -z / KZ + LAT0];

// The seven emirates. lab is where the name sits on the country view (in the sea for the small northern ones, with a
// leader line to the capital). The outlines themselves come from the data.
const EMIRATES = [
  { id: 1, key: "abu-dhabi", name: "Abu Dhabi", lab: [53.7, 24.62] },
  { id: 2, key: "dubai", name: "Dubai", lab: [54.62, 25.33] },
  { id: 3, key: "sharjah", name: "Sharjah", lab: [54.8, 25.6] },
  { id: 4, key: "ajman", name: "Ajman", lab: [54.98, 25.86] },
  { id: 5, key: "umm-al-quwain", name: "Umm Al Quwain", lab: [55.12, 26.13] },
  { id: 6, key: "ras-al-khaimah", name: "Ras Al Khaimah", lab: [55.6, 26.42] },
  { id: 7, key: "fujairah", name: "Fujairah", lab: [56.95, 25.12] },
];
const EM_BY_NAME = Object.fromEntries(EMIRATES.map(e => [e.name, e]));
const SEAS = [{ name: "Arabian Gulf", at: [52.5, 25.55] }, { name: "Gulf of Oman", at: [56.95, 24.7] }];
const CAPITALS = { "Abu Dhabi": [54.377, 24.454], Dubai: [55.292, 25.265], Sharjah: [55.421, 25.346], Ajman: [55.445, 25.394], "Umm Al Quwain": [55.548, 25.552], "Ras Al Khaimah": [55.938, 25.774], Fujairah: [56.336, 25.124], "Al Ain": [55.745, 24.225], "Khor Fakkan": [56.348, 25.349] };
// Neighbouring land beyond the data box (plain, unlabelled, far from the UAE and drawn only outside the box).
const FAR = [
  [[49.5, 21.0], [59.0, 21.0], [59.0, 22.5], [49.5, 22.5]],
  [[56.6, 24.527], [56.75, 24.33], [57.0, 24.08], [57.35, 23.9], [57.8, 23.75], [58.6, 23.6], [59.0, 23.4], [59.0, 22.5], [56.6, 22.5]],
  [[49.5, 22.5], [51.4, 22.5], [51.4, 24.323], [51.18, 24.4], [50.92, 24.68], [50.8, 25.05], [50.55, 25.5], [50.2, 26.0], [49.5, 26.6]],
  [[51.4, 24.49], [51.4, 25.985], [51.25, 26.15], [51.1, 26.12], [50.95, 25.85], [50.82, 25.55], [50.76, 25.1], [50.82, 24.75], [51.0, 24.62], [51.2, 24.56]],
  [[49.5, 30.0], [50.3, 29.1], [50.8, 28.3], [51.4, 27.9], [52.4, 27.42], [53.3, 26.95], [53.9, 26.72], [54.5, 26.56], [55.0, 26.64], [55.4, 26.62], [55.9, 26.8],
    [56.15, 27.05], [56.4, 27.18], [56.9, 27.02], [57.15, 26.6], [57.3, 26.05], [57.8, 25.7], [58.6, 25.6], [59.0, 25.5], [59.0, 30.0]],
];
// A tiny built-in outline, used only if the outline data is missing.
const FALLBACK = {
  uae: [[51.58, 24.25], [51.8, 24.3], [52.15, 24.02], [52.64, 24.2], [53.15, 24.12], [53.7, 24.1], [54.15, 24.25], [54.4, 24.525], [54.65, 24.52], [54.83, 24.81], [55.02, 24.985],
    [55.26, 25.225], [55.38, 25.355], [55.52, 25.51], [55.6, 25.588], [55.8, 25.725], [55.99, 25.88], [56.08, 26.07], [56.2, 25.78], [56.26, 25.63], [56.355, 25.45], [56.362, 25.22],
    [56.38, 24.98], [56.08, 24.86], [55.98, 24.62], [55.85, 24.32], [55.82, 24.15], [55.95, 24.03], [55.75, 23.65], [55.4, 23.0], [55.2, 22.7], [52.58, 22.94]],
  arabia: [[49.5, 21.0], [59.0, 21.0], [59.0, 23.4], [57.8, 23.75], [57.0, 24.08], [56.6, 24.6], [56.38, 24.98], [56.08, 24.86], [55.98, 24.62], [55.85, 24.32], [55.82, 24.15],
    [55.95, 24.03], [55.75, 23.65], [55.4, 23.0], [55.2, 22.7], [52.58, 22.94], [51.58, 24.25], [51.4, 24.32], [50.9, 24.7], [49.5, 26.6]],
  musandam: [[56.08, 26.07], [56.15, 26.3], [56.4, 26.38], [56.41, 26.1], [56.26, 25.63], [56.2, 25.78]],
};
// Relief: ridge lines [lon, lat, metres]. Real summits: Jebel Jais about 1,930 m, Jebel Hafeet about 1,240 m; the Hajar rises
// to about 3,000 m in Oman. The map shows them at 1.5 times their true height.
const HAJAR = [[56.33, 26.2, 1700], [56.16, 25.95, 1850], [56.15, 25.72, 1250], [56.17, 25.42, 1050], [56.14, 25.12, 950], [56.08, 24.86, 850], [56.3, 24.55, 950], [56.7, 24.15, 1500],
  [57.1, 23.6, 2100], [57.55, 23.25, 2700], [58.2, 23.15, 2000], [58.9, 22.9, 1500]];
const ZAGROS = [[50.4, 29.0, 1500], [51.3, 28.3, 1500], [52.5, 27.75, 1700], [53.6, 27.25, 1500], [54.8, 27.05, 1700], [56.0, 27.45, 2000], [57.0, 27.4, 1700], [57.8, 26.6, 1400], [58.8, 26.2, 1400]];
const HAFEET = { lon: 55.775, lat: 24.065, m: 1240, rx: 2.8, rz: 9.5 };
const EXAG = 1.5;
// Built-up areas: [lon, lat, rx km, rz km, rotation, density]. Night lights and the city tone come from these (and from the
// places in the extra data when it is there), always clipped to the real land.
const URBAN = [
  [54.372, 24.468, 6.2, 2.6, 0.72, 1], [54.405, 24.497, 2.2, 1.2, 0.7, 0.9], [54.43, 24.54, 3, 1.3, 0.55, 0.7], [54.6, 24.49, 2.6, 1.6, 0.4, 0.6], [54.565, 24.405, 6.5, 3.6, 0.5, 0.85],
  [54.49, 24.36, 4.5, 3.4, 0.6, 0.9], [54.66, 24.33, 4, 2.6, 0.4, 0.6], [55.11, 25.06, 8.5, 3.2, 0.83, 0.9], [55.235, 25.155, 10.5, 4.4, 0.83, 1], [55.31, 25.245, 5.5, 3.6, 0.7, 1],
  [55.405, 25.25, 5.5, 3.4, 0.6, 0.85], [55.4, 25.12, 4.2, 2.8, 0.6, 0.75], [55.24, 25.08, 3.4, 2.4, 0.8, 0.7], [55.34, 25.19, 3.4, 2.4, 0.7, 0.8], [55.42, 25.33, 6.2, 4.2, 0.7, 1],
  [55.48, 25.29, 2.8, 2.2, 0.6, 0.75], [55.47, 25.405, 3.8, 2.6, 0.7, 0.95], [55.575, 25.54, 2.4, 1.8, 0.7, 0.75], [55.96, 25.77, 3.6, 5, 1.0, 0.85], [56.335, 25.13, 2.4, 3.6, 0.1, 0.85],
  [56.35, 25.34, 1.4, 2, 0.1, 0.8], [56.355, 25.04, 1.4, 1.8, 0.1, 0.7], [56.265, 25.61, 1.5, 1.4, 0.2, 0.7], [55.745, 24.21, 7.5, 6.5, 0.2, 0.75], [52.73, 24.11, 3.6, 2.2, 0.1, 0.6],
  [53.7, 23.66, 1.8, 1.8, 0, 0.55], [53.78, 23.12, 1.6, 1.3, 0, 0.5], [55.89, 25.29, 2, 1.8, 0, 0.6], [56.13, 24.8, 1.3, 1.2, 0, 0.55], [52.8, 23.83, 1.4, 1.3, 0, 0.5],
];
// Oases and farms [lon, lat, radius km, density], and mangroves [lon, lat, rx, rz].
const OASES = [[55.75, 24.2, 7, 1], [55.89, 25.29, 5, 0.6], [55.96, 25.68, 4, 0.5], [56.31, 25.2, 4, 0.55], [56.1, 24.8, 2, 0.4], [55.62, 24.0, 5, 0.45]];
const MANGROVE = [[54.44, 24.44, 3.5, 2.2], [55.55, 25.56, 2.5, 3], [56.36, 25.0, 1.2, 2.2], [55.34, 25.19, 1.0, 0.8], [53.85, 24.18, 3, 1.5]];
const ROADS = [
  [[51.62, 24.17], [52.73, 24.06], [53.45, 24.04], [54.2, 24.24], [54.45, 24.35], [54.65, 24.47], [54.85, 24.79], [55.05, 24.96], [55.2, 25.1], [55.3, 25.2], [55.4, 25.3], [55.47, 25.38], [55.58, 25.52], [55.75, 25.63], [55.95, 25.76]],
  [[55.0, 24.92], [55.25, 25.03], [55.45, 25.22], [55.55, 25.38], [55.66, 25.5], [55.82, 25.64]],
  [[55.35, 25.18], [55.55, 24.85], [55.72, 24.45], [55.75, 24.24]],
  [[54.55, 24.38], [55.0, 24.33], [55.4, 24.25], [55.7, 24.22]],
  [[55.45, 25.3], [55.88, 25.29], [56.16, 25.3], [56.34, 25.13]],
  [[56.27, 25.62], [56.35, 25.34], [56.34, 25.12], [56.36, 25.03]],
  [[55.4, 25.15], [55.8, 24.95], [56.12, 24.8]],
  [[53.45, 24.04], [53.6, 23.4], [53.75, 23.12]],
];

// convex hull of [x, y, z] points on the ground (monotone chain on x and z)
function hull2(P) {
  if (P.length < 4) return P;
  const p = P.slice().sort((a, b) => a[0] - b[0] || a[2] - b[2]), cr = (o, a, b) => (a[0] - o[0]) * (b[2] - o[2]) - (a[2] - o[2]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
/* ===== Rings and the geography object ===== */
function mkRing(a) {
  const flat = Array.isArray(a[0]) ? a.flat() : a, p = Float64Array.from(flat), bb = [Infinity, Infinity, -Infinity, -Infinity];
  for (let i = 0; i < p.length; i += 2) { bb[0] = Math.min(bb[0], p[i]); bb[1] = Math.min(bb[1], p[i + 1]); bb[2] = Math.max(bb[2], p[i]); bb[3] = Math.max(bb[3], p[i + 1]); }
  return { p, bb };
}
function inRing(r, x, y) {
  if (x < r.bb[0] || x > r.bb[2] || y < r.bb[1] || y > r.bb[3]) return false;
  const p = r.p; let c = false;
  for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const yi = p[i + 1], yj = p[j + 1]; if ((yi > y) !== (yj > y) && x < (p[j] - p[i]) * (y - yi) / (yj - yi) + p[i]) c = !c; }
  return c;
}
function clipHalf(poly, ax, ay, nx, ny) { // keep the side where (p - a) . n <= 0
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], da = (a[0] - ax) * nx + (a[1] - ay) * ny, db = (b[0] - ax) * nx + (b[1] - ay) * ny;
    if (da <= 0) out.push(a);
    if ((da <= 0) !== (db <= 0)) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  }
  return out;
}
function makeGeo() {
  const C = window.TRY_UAE_COUNTRY;
  const ok = !!(C && Array.isArray(C.land) && C.land.length && Array.isArray(C.emirates) && C.emirates.some(e => e && Array.isArray(e.rings) && e.rings.length));
  const ok6 = r => Array.isArray(r) && r.length >= 6;
  const G = { real: ok };
  if (ok) {
    G.land = C.land.filter(ok6).map(mkRing);
    G.holes = (C.holes || []).filter(ok6).map(mkRing);
    G.ems = EMIRATES.map(e => { const s = C.emirates.find(x => x && (x.id === e.key || x.name === e.name)); return { ...e, rings: s ? (s.rings || []).filter(ok6).map(mkRing) : [] }; });
    G.borders = (C.borders || []).filter(r => Array.isArray(r) && r.length >= 4).map(mkRing);
    G.around = (C.around || []).filter(ok6).map(mkRing);
    G.clipFar = Array.isArray(C.bbox) && C.bbox.length === 4 ? C.bbox : [51.4, 22.5, 56.6, 26.4];
    G.cities = (C.cities || []).filter(c => c && c.name && isFinite(c.lat) && isFinite(c.lon)).map(c => ({ name: String(c.name), lon: +c.lon, lat: +c.lat }));
    G.far = farOutside(FAR, G.clipFar);
  } else { // tiny fallback: the outline above, the emirates as the land nearest to each capital
    G.land = [mkRing(FALLBACK.uae)]; G.holes = []; G.borders = []; G.around = [mkRing(FALLBACK.arabia), mkRing(FALLBACK.musandam)]; G.far = [mkRing(FAR[4])]; G.clipFar = null;
    const caps = EMIRATES.map(e => CAPITALS[e.name]);
    G.ems = EMIRATES.map((e, i) => {
      let cell = FALLBACK.uae.slice();
      caps.forEach((c, j) => { if (j === i) return; const m = [(caps[i][0] + c[0]) / 2, (caps[i][1] + c[1]) / 2]; cell = clipHalf(cell, m[0], m[1], c[0] - caps[i][0], c[1] - caps[i][1]); });
      return { ...e, rings: cell.length > 2 ? [mkRing(cell)] : [] };
    });
    G.voronoi = true;
    G.cities = Object.entries(CAPITALS).map(([name, [lon, lat]]) => ({ name, lon, lat }));
  }
  G.uae = [...G.land, ...G.holes];
  G.inLand = (lon, lat) => { let k = 0; for (const r of G.uae) if (inRing(r, lon, lat)) k++; return (k & 1) === 1; };
  G.emAt = (lon, lat) => {
    if (!G.inLand(lon, lat)) return 0;
    for (const e of G.ems) { let k = 0; for (const r of e.rings) if (inRing(r, lon, lat)) k++; if (k & 1) return e.id; }
    return 0;
  };
  G.city = name => { const c = G.cities.find(x => x.name === name); if (c) return [c.lon, c.lat]; return CAPITALS[name] || null; };
  const bb = [Infinity, Infinity, -Infinity, -Infinity]; for (const r of G.land) { bb[0] = Math.min(bb[0], r.bb[0]); bb[1] = Math.min(bb[1], r.bb[1]); bb[2] = Math.max(bb[2], r.bb[2]); bb[3] = Math.max(bb[3], r.bb[3]); }
  G.bb = bb;
  for (const e of G.ems) { const b = [Infinity, Infinity, -Infinity, -Infinity]; for (const r of e.rings) { b[0] = Math.min(b[0], r.bb[0]); b[1] = Math.min(b[1], r.bb[1]); b[2] = Math.max(b[2], r.bb[2]); b[3] = Math.max(b[3], r.bb[3]); } e.bb = isFinite(b[0]) ? b : null; }
  return G;
}
// The far neighbours, cut to the part outside the data box (the data has its own neighbours inside it).
function farOutside(list, box) {
  const [w, s, e, n] = box, out = [];
  for (const ring of list) {
    const parts = [
      clipHalf(ring, w, 0, 1, 0), // lon < w
      clipHalf(ring, e, 0, -1, 0), // lon > e
      clipHalf(clipHalf(clipHalf(ring, 0, s, 0, 1), w, 0, -1, 0), e, 0, 1, 0), // lat < s, between
      clipHalf(clipHalf(clipHalf(ring, 0, n, 0, -1), w, 0, -1, 0), e, 0, 1, 0), // lat > n, between
    ];
    for (const p of parts) if (p.length >= 3) out.push(mkRing(p));
  }
  return out;
}
// Nesting: a ring inside an odd number of other rings is a hole of the smallest ring around it.
function nestRings(rings) {
  const depth = rings.map((r, i) => { let k = 0; for (let j = 0; j < rings.length; j++) if (j !== i && inRing(rings[j], r.p[0], r.p[1])) k++; return k; });
  const shapes = [];
  rings.forEach((r, i) => { if (depth[i] % 2 === 0) shapes.push({ outer: r, holes: [], i }); });
  rings.forEach((r, i) => {
    if (depth[i] % 2 === 0) return;
    let best = null, ba = Infinity;
    for (const s of shapes) if (depth[s.i] === depth[i] - 1 && inRing(s.outer, r.p[0], r.p[1])) { const a = (s.outer.bb[2] - s.outer.bb[0]) * (s.outer.bb[3] - s.outer.bb[1]); if (a < ba) { ba = a; best = s; } }
    if (best) best.holes.push(r);
  });
  return shapes;
}
// Triangulate rings into flat world triangles: positions (x, z) pairs and indices. attr(i) adds one value per vertex.
function triangulate(rings, push) {
  const V = (r) => { const out = []; const p = r.p; let px = NaN, pz = NaN; for (let i = 0; i < p.length; i += 2) { const [x, z] = proj(p[i], p[i + 1]); if (Math.abs(x - px) < 1e-6 && Math.abs(z - pz) < 1e-6) continue; out.push(new THREE.Vector2(x, z)); px = x; pz = z; } if (out.length > 2 && out[0].distanceTo(out[out.length - 1]) < 1e-6) out.pop(); return out; };
  for (const s of nestRings(rings)) {
    const c = V(s.outer); if (c.length < 3) continue;
    const hs = s.holes.map(V).filter(x => x.length >= 3);
    let faces; try { faces = THREE.ShapeUtils.triangulateShape(c, hs); } catch (e) { continue; }
    const all = c.concat(...hs);
    push(all, faces);
  }
}

/* ===== Small helpers ===== */
const h = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") e.className = v; else if (k === "text") e.textContent = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? "" : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) e.append(k.nodeType ? k : document.createTextNode(String(k)));
  return e;
};
const svgEl = (cls, inner) => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("class", cls); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.innerHTML = inner; return s; };
const svgIcon = () => svgEl("uae-fico", '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>');
const plural = (n, a, b) => `${n} ${n === 1 ? a : b || a + "s"}`;
const TYPE = { federal: "Federal university", local: "Local university", private: "Private university", branch: "Branch campus of an international university" };
const roomName = id => { const M = window.TRY_MAJORS; const m = M && Array.isArray(M.majors) ? M.majors.find(x => x.id === id) : null; return m ? m.name : null; };
const normCity = s => String(s || "").toLowerCase().replace(/[^a-z]/g, "");

// v7 speed: creating a WebGL context costs about 60 ms on the main thread at page load. The answer is kept, and the test context
// (made with the renderer's own settings) is handed to the first map, so the page pays for one context, not two.
const GL_ATTR = { alpha: false, depth: true, stencil: false, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: "high-performance", failIfMajorPerformanceCaveat: false };
if (LITE) GL_ATTR.antialias = false;
let glProbe = null, glOkCache = null;
function supported() {
  if (glOkCache !== null) return glOkCache;
  try {
    const c = document.createElement("canvas"), gl = c.getContext("webgl2", GL_ATTR);
    if (gl) { glProbe = { canvas: c, gl }; return (glOkCache = true); }
    const g1 = c.getContext("webgl"); if (!g1) return (glOkCache = false);
    const x = g1.getExtension("WEBGL_lose_context"); if (x) x.loseContext();
    return (glOkCache = true);
  } catch (e) { return (glOkCache = false); }
}

/* ===== Data access ===== */
function readData(o) {
  const D = (o && o.data) || window.TRY_UAE || { unis: [] };
  const unis = (D.unis || []).filter(u => u && u.id && isFinite(u.lat) && isFinite(u.lon));
  let programs = 0;
  for (const u of unis) { u._n = 0; for (const c of u.colleges || []) u._n += (c.programs || []).length; programs += u._n; }
  return { checked: D.checked, unis, programs };
}
const inEm = (u, name) => u.emirate === name || (u._sites || []).some(s => s.emirate === name);
const progsOf = u => { const out = []; for (const c of u.colleges || []) for (const p of c.programs || []) out.push({ c, p }); return out; };
const emOrder = name => { const e = EM_BY_NAME[name]; return e ? e.id : 99; };

/* ===== Search: what the student types -> rooms and programs ===== */
const SYN = { doctor: "medicine", doctors: "medicine", medical: "medicine", nurse: "nursing", nurses: "nursing", coding: "computer science", code: "computer science", programming: "software engineering",
  computers: "computer science", computer: "computer", ai: "artificial intelligence", robots: "robotics", robot: "robotics", lawyer: "law", lawyers: "law", teacher: "education", teaching: "education",
  pilot: "aviation", planes: "aerospace", vet: "veterinary", animals: "animal", money: "finance", bank: "finance", games: "game", art: "art", design: "design", building: "architecture", buildings: "architecture",
  hotel: "hospitality", hotels: "hospitality", food: "food", cooking: "culinary", sport: "sport", sports: "sport", space: "aerospace", film: "film", movies: "film", media: "media", psych: "psychology", dentist: "dentistry", pharmacist: "pharmacy" };
function searchRows(unis, q, tryIds) {
  const ids = new Set(tryIds || []);
  let words = [];
  if (q) {
    let s = q.toLowerCase().replace(/^i (want|would like|wanna) to (study|do|be)( an?)? /, "").replace(/[^a-z0-9 +]/g, " ").replace(/\s+/g, " ").trim();
    if (SYN[s]) s = SYN[s];
    if (s.length >= 2) {
      words = [s];
      if (s.length > 4 && s.endsWith("s")) words.push(s.slice(0, -1));
      const M = window.TRY_MAJORS;
      if (M && Array.isArray(M.majors)) for (const m of M.majors) { const n = m.name.toLowerCase(); if (words.some(w => n.includes(w) || m.id.includes(w.replace(/ /g, "-")))) ids.add(m.id); }
    }
  }
  const rows = [];
  for (const u of unis) for (const { c, p } of progsOf(u)) {
    const n = String(p.name || "").toLowerCase();
    if (ids.has(p.tryId) || (words.length && words.some(w => w.length >= 3 && new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(n)))) rows.push({ u, c, p });
  }
  rows.sort((a, b) => emOrder(a.u.emirate) - emOrder(b.u.emirate) || a.u.name.localeCompare(b.u.name));
  return rows;
}

/* ===== Canvas helpers (used once, at mount, at a small size) ===== */
function mkCanvas(w, hh) { const c = document.createElement("canvas"); c.width = w; c.height = hh; return c; }
function painter(g, W, H, R) {
  const sx = W / R.sx, sz = H / R.sz;
  const X = lon => ((lon - LON0) * KX - R.x0) * sx, Y = lat => (-(lat - LAT0) * KZ - R.z0) * sz;
  const trace = (r, close) => { const p = r.p; g.moveTo(X(p[0]), Y(p[1])); for (let i = 2; i < p.length; i += 2) g.lineTo(X(p[i]), Y(p[i + 1])); if (close) g.closePath(); };
  const rings = (list, close = true) => { g.beginPath(); for (const r of list) trace(r, close); };
  const pts = (arr, close) => { g.beginPath(); arr.forEach(([lo, la], i) => (i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la)))); if (close) g.closePath(); };
  const flat = (p) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) (i ? g.lineTo(X(p[i]), Y(p[i + 1])) : g.moveTo(X(p[i]), Y(p[i + 1]))); };
  return { g, X, Y, rings, pts, flat, kmx: sx, W, H, R };
}

const cutBox = b => { if (!Array.isArray(b) || b.length !== 4) return new THREE.Vector4(0, 0, 0, 0); const [x0, z0] = proj(b[0], b[3]), [x1, z1] = proj(b[2], b[1]); return new THREE.Vector4(x0, z0, x1, z1); };
/* ===== The field: one texture over the world box, computed once in short slices.
   A: R signed distance to the coast (sqrt coded, +inland), G hillshade, B height, A green.
   B: R built-up (city tone by day, light at night), G roads (faint light at night). ===== */
const FW = 1024, FH = Math.round(FW * WH / WW), KMPP = WW / FW;
function dt1(f, n, d, v, z) {
  let k = 0; v[0] = 0; z[0] = -1e30; z[1] = 1e30;
  for (let q = 1; q < n; q++) {
    let s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
    while (s <= z[k]) { k--; s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); }
    k++; v[k] = q; z[k] = s; z[k + 1] = 1e30;
  }
  k = 0;
  for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; d[q] = (q - v[k]) * (q - v[k]) + f[v[k]]; }
}
async function edt(grid, W, H, tick) { // grid: 0 on features, 1e20 elsewhere; becomes squared distance in pixels
  const n = Math.max(W, H), f = new Float64Array(n), d = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1);
  for (let x = 0; x < W; x++) { for (let y = 0; y < H; y++) f[y] = grid[y * W + x]; dt1(f, H, d, v, z); for (let y = 0; y < H; y++) grid[y * W + x] = d[y]; if ((x & 15) === 0) await tick(); }
  for (let y = 0; y < H; y++) { for (let x = 0; x < W; x++) f[x] = grid[y * W + x]; dt1(f, W, d, v, z); for (let x = 0; x < W; x++) grid[y * W + x] = d[x]; if ((y & 15) === 0) await tick(); }
}
function noise2(seed) {
  const R = rand(seed), N = 256, perm = new Uint8Array(512), val = new Float32Array(N);
  for (let i = 0; i < N; i++) { perm[i] = i; val[i] = R(); }
  for (let i = N - 1; i > 0; i--) { const j = (R() * (i + 1)) | 0; [perm[i], perm[j]] = [perm[j], perm[i]]; }
  for (let i = 0; i < N; i++) perm[i + N] = perm[i];
  const f = t => t * t * (3 - 2 * t);
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, X = xi & 255, Y = yi & 255;
    const v = (i, j) => val[perm[perm[X + i] + Y + j]];
    return lerp(lerp(v(0, 0), v(1, 0), f(xf)), lerp(v(0, 1), v(1, 1), f(xf)), f(yf));
  };
}
function ridgeAt(line, px, pz, wid) {
  let best = 0;
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], dx = b[3] - a[3], dz = b[4] - a[4], t = clamp(((px - a[3]) * dx + (pz - a[4]) * dz) / (dx * dx + dz * dz), 0, 1);
    const d = Math.hypot(px - a[3] - dx * t, pz - a[4] - dz * t); if (d > wid * 3) continue;
    best = Math.max(best, lerp(a[2], b[2], t) * Math.exp(-(d / wid) * (d / wid)));
  }
  return best;
}
const withXZ = line => line.map(([lo, la, m]) => { const [x, z] = proj(lo, la); return [lo, la, m, x, z]; });
// land coverage (all land: the UAE and its neighbours) at FW x FH
function landCanvas(G) {
  const c = mkCanvas(FW, FH), g = c.getContext("2d", { willReadFrequently: true }), P = painter(g, FW, FH, WORLD);
  g.fillStyle = "#000"; g.fillRect(0, 0, FW, FH); g.fillStyle = "#fff";
  P.rings(G.around); g.fill(); P.rings(G.far); g.fill(); P.rings(G.uae); g.fill("evenodd");
  return g.getImageData(0, 0, FW, FH).data;
}
// built-up, roads and green at FW x FH (R, G, B), from the built-in lists and the extra data
function lifeCanvas(G, F) {
  const c = mkCanvas(FW, FH), g = c.getContext("2d", { willReadFrequently: true }), P = painter(g, FW, FH, WORLD), k = P.kmx, rnd = rand(7);
  g.fillStyle = "#000"; g.fillRect(0, 0, FW, FH); g.globalCompositeOperation = "lighter";
  const blob = (lon, lat, rx, rz, rot, a, rgb) => {
    g.save(); g.translate(P.X(lon), P.Y(lat)); g.rotate(-rot); g.scale(Math.max(0.6, rx * k), Math.max(0.6, rz * k));
    const rg = g.createRadialGradient(0, 0, 0, 0, 0, 1); rg.addColorStop(0, `rgba(${rgb},${a})`); rg.addColorStop(0.6, `rgba(${rgb},${a * 0.6})`); rg.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = rg; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
  };
  const places = F && Array.isArray(F.places) ? F.places.filter(p => p && isFinite(p.lat) && isFinite(p.lon)) : [];
  for (const [lo, la, rx, rz, rot, dens] of URBAN) blob(lo, la, rx, rz, rot, (places.length ? 0.55 : 0.85) * dens, "255,0,0");
  const PK = { city: [5, 0.7], town: [1.8, 0.3], suburb: [1.1, 0.3], village: [0.6, 0.1] };
  for (const p of places) { const s = PK[p.k] || PK.village; blob(p.lon, p.lat, s[0], s[0], 0, s[1], "255,0,0"); }
  // roads: lines of light, brighter on motorways
  g.lineCap = g.lineJoin = "round";
  const roads = F && Array.isArray(F.roads) && F.roads.length ? F.roads.filter(r => r && Array.isArray(r.p) && r.p.length >= 4) : null;
  if (roads) for (const r of roads) { const m = r.k === "motorway" ? 1 : r.k === "trunk" ? 0.8 : 0.5; g.strokeStyle = `rgba(0,255,0,${0.55 * m})`; g.lineWidth = 0.6 + 0.6 * m; P.flat(r.p); g.stroke(); }
  else for (const r of ROADS) { g.strokeStyle = "rgba(0,255,0,.45)"; g.lineWidth = 1.1; P.pts(r); g.stroke(); }
  // green: oases, the Liwa crescent, mangroves, farms, and the green areas of the extra data
  for (const [lo, la, rad, dens] of OASES) for (let i = 0; i < 70 * dens; i++) { const a = rnd() * TAU, rr = Math.sqrt(rnd()) * rad; blob(lo + Math.cos(a) * rr / KX, la + Math.sin(a) * rr / KZ, 0.5 + rnd() * 0.9, 0.5 + rnd() * 0.9, 0, 0.35, "0,0,255"); }
  for (let i = 0; i < 26; i++) { const t = i / 25; blob(lerp(53.3, 54.6, t), 23.12 - Math.sin(t * PI) * 0.1, 2.2, 1.6, 0, 0.35, "0,0,255"); }
  for (const [lo, la, rx, rz] of MANGROVE) blob(lo, la, rx, rz, 0, 0.55, "0,0,255");
  if (F && Array.isArray(F.green)) { // farms, parks and mangroves; the very large areas are reserves of open desert, not green
    g.fillStyle = "rgba(0,0,255,.6)";
    for (const r of F.green) { if (!Array.isArray(r) || r.length < 6) continue; let a = 0; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) a += (r[j] - r[i]) * (r[j + 1] + r[i + 1]); if (Math.abs(a / 2) * KX * KZ > 40) continue; P.flat(r); g.closePath(); g.fill(); }
  }
  return g.getImageData(0, 0, FW, FH).data;
}
async function buildField(G, F, tick) {
  const N = FW * FH;
  const cov = new Float32Array(N); { const d = landCanvas(G); await tick(); for (let i0 = 0; i0 < N; i0 += 65536) { for (let i = i0, e = Math.min(N, i0 + 65536); i < e; i++) cov[i] = d[i * 4] / 255; await tick(); } }
  await tick();
  // signed distance to the coast in km (+ inland)
  const a = new Float64Array(N), b = new Float64Array(N);
  for (let i0 = 0; i0 < N; i0 += 65536) { for (let i = i0, e = Math.min(N, i0 + 65536); i < e; i++) { const land = cov[i] >= 0.5; a[i] = land ? 1e20 : 0; b[i] = land ? 0 : 1e20; } await tick(); }
  await edt(a, FW, FH, tick); await edt(b, FW, FH, tick);
  const sd = new Float32Array(N);
  for (let i0 = 0; i0 < N; i0 += 65536) { for (let i = i0, e = Math.min(N, i0 + 65536); i < e; i++) { const c = cov[i]; sd[i] = (c > 0.02 && c < 0.98 ? c - 0.5 : c >= 0.5 ? Math.sqrt(a[i]) - 0.5 : 0.5 - Math.sqrt(b[i])) * KMPP; } await tick(); }
  await tick();
  const hm = await heights(G, F, sd, tick);
  await tick();
  const life = lifeCanvas(G, F);
  await tick();
  const A = new Uint8Array(N * 4), B = new Uint8Array(N * 4);
  const sun = new THREE.Vector3(-0.55, 0.62, -0.56).normalize(), flat = sun.y, px = KMPP * 1000, ex = 3.2;
  for (let j = 0; j < FH; j++) {
    for (let i = 0; i < FW; i++) {
      const k = j * FW + i, d = sd[k], v = Math.sign(d) * Math.sqrt(Math.min(Math.abs(d), 90) / 90);
      const hL = hm[j * FW + Math.max(0, i - 1)], hR = hm[j * FW + Math.min(FW - 1, i + 1)], hU = hm[Math.max(0, j - 1) * FW + i], hD = hm[Math.min(FH - 1, j + 1) * FW + i];
      const nx = -(hR - hL) / (2 * px) * ex, nz = -(hD - hU) / (2 * px) * ex, nl = Math.hypot(nx, 1, nz), sh = (nx * sun.x + sun.y + nz * sun.z) / nl - flat;
      const land = d > 0 ? 1 : 0;
      A[k * 4] = Math.round((0.5 + 0.5 * v) * 255); A[k * 4 + 1] = Math.round(clamp(0.5 + sh * 1.4, 0, 1) * 255); A[k * 4 + 2] = Math.round(clamp(hm[k] / 2500, 0, 1) * 255);
      A[k * 4 + 3] = Math.round(clamp(life[k * 4 + 2] / 255, 0, 1) * 255 * land);
      B[k * 4] = Math.round(life[k * 4] * sstep(-0.3, 0.6, d)); B[k * 4 + 1] = Math.round(life[k * 4 + 1] * sstep(-0.2, 0.4, d)); B[k * 4 + 3] = 255;
    }
    if ((j & 3) === 0) await tick();
  }
  return { A, B, sd, hm };
}
async function heights(G, F, sd, tick) { // in slices: the whole grid in one go was a 150 ms task
  const hm = new Float32Array(FW * FH), n1 = noise2(3), n2 = noise2(9), HJ = withXZ(HAJAR), ZG = withXZ(ZAGROS), [hx, hz] = proj(HAFEET.lon, HAFEET.lat);
  const peaks = F && Array.isArray(F.peaks) ? F.peaks.filter(p => p && isFinite(p.lat) && isFinite(p.lon) && isFinite(p.ele) && p.ele > 250).map(p => { const [x, z] = proj(p.lon, p.lat); return [x, z, +p.ele]; }) : [];
  const [, z0] = proj(0, 26.6), [hx0] = proj(55.4, 0);
  for (let j = 0; j < FH; j++) {
    const z = WORLD.z0 + (j + 0.5) * WH / FH;
    for (let i = 0; i < FW; i++) {
      const k = j * FW + i, d = sd[k]; if (d <= 0) continue;
      const x = WORLD.x0 + (i + 0.5) * WW / FW;
      let m = 0;
      if (x > hx0) m = ridgeAt(HJ, x, z, 11);
      if (z < z0) m = Math.max(m, ridgeAt(ZG, x, z, 28));
      const dh = Math.hypot((x - hx) / HAFEET.rx, (z - hz) / HAFEET.rz); if (dh < 3) m = Math.max(m, HAFEET.m * Math.exp(-dh * dh));
      if (m > 20) { const rn = 1 - Math.abs(n1(x * 0.12, z * 0.12) * 2 - 1); m *= (0.6 + 0.4 * rn) * (0.8 + 0.4 * n2(x * 0.035, z * 0.035)); }
      hm[k] = m * sstep(0, 3, d);
    }
    await tick();
  }
  for (const [px, pz, ele] of peaks) { // the extra data's summits lift the shading around them
    const ci = Math.round((px - WORLD.x0) / KMPP), cj = Math.round((pz - WORLD.z0) / KMPP), R = 4;
    for (let j = cj - R; j <= cj + R; j++) for (let i = ci - R; i <= ci + R; i++) {
      if (i < 0 || j < 0 || i >= FW || j >= FH) continue; const k = j * FW + i; if (sd[k] <= 0) continue;
      const dd = Math.hypot(i - ci, j - cj) * KMPP / 2.2; hm[k] = Math.max(hm[k], ele * Math.exp(-dd * dd) * sstep(0, 3, sd[k]));
    }
  }
  return hm;
}

/* ===== Shaders ===== */
const COMMON = `
uniform sampler2D tA, tB; uniform vec4 uBox;
vec2 fuv(vec2 xz){ return vec2((xz.x - uBox.x) * uBox.z, (xz.y - uBox.y) * uBox.w); }
// v7 look fix: the edge of the detailed map data (uCut: x0, z0, x1, z1 in km) is a cut, not a coast. Land and sea fade into the
// deep sea before and past it, and no coast glow is drawn along it. An unset uCut (all zero) means no cut.
uniform vec4 uCut; uniform vec3 uCutTone;
float cutK(vec2 p){ if (uCut.z <= uCut.x) return 1.0; return smoothstep(-28.0, 10.0, p.x - uCut.x) * smoothstep(-30.0, 0.0, uCut.z - p.x) * smoothstep(-24.0, 0.0, p.y - uCut.y) * smoothstep(-30.0, 0.0, uCut.w - p.y); }
float cutGlow(vec2 p){ if (uCut.z <= uCut.x) return 1.0; vec4 d = abs(vec4(p.x - uCut.x, uCut.z - p.x, p.y - uCut.y, uCut.w - p.y)); return cutK(p) * smoothstep(2.0, 7.0, min(min(d.x, d.y), min(d.z, d.w))); }
// a smoother read of the field: no square steps where one texel covers many pixels
vec2 suv(vec2 uv){ vec2 n = vec2(${FW}.0, ${FH}.0), t = uv * n + 0.5, i = floor(t), f = fract(t); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); return (i + f - 0.5) / n; }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x), f.y); }
float dkm(float r){ float v = (r - 0.5) * 2.0; return sign(v) * v * v * 90.0; }
vec2 lonlat(vec2 xz){ return vec2(xz.x / ${KX.toFixed(6)} + ${LON0.toFixed(6)}, -xz.y / ${KZ.toFixed(6)} + ${LAT0.toFixed(6)}); }
// a ground picture baked in plain lon and lat: box = (west, south, east, north), image top = north
vec2 imgUv(vec2 ll, vec4 box){ return vec2((ll.x - box.x) / (box.z - box.x), (box.w - ll.y) / (box.w - box.y)); }
float inBox(vec2 uv){ return step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0); }`;
const LAND_VS = `attribute float aEm; varying vec3 vW; varying float vEm;
void main(){ vEm = aEm; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const LAND_FS = `${COMMON}
uniform vec3 uPale, uWarm, uRock, uRockHi, uGreen, uUrban, uStreet, uNbTone, uLight, uFog, uCam, uHover, uCoast;
uniform float uNight, uNb, uHoverId, uSelId, uFine, uFogNear, uFogFar, uTint, uVec, uNightK; uniform vec3 uPaper;
uniform sampler2D tD0, tN0, tD1, tN1; uniform vec4 uB0, uB1, uImg; // uImg: day 0, night 0, day detail, night detail on (1) or off (0)
// v7 part C: the detailed OSM coast mesh draws with uDetSelf 1; its emirate comes from a small id picture (tEm over uEmBox, lon/lat)
uniform vec4 uEmBox; uniform float uDetSelf; uniform sampler2D tEm;
varying vec3 vW; varying float vEm;
float lightPts(vec2 g, float dens, float pxc){
  vec2 gc = floor(g), gf = fract(g) - 0.5;
  vec2 h2 = vec2(hash12(gc), hash12(gc + 17.3));
  vec2 off = (h2 - 0.5) * 0.6;
  float on = step(hash12(gc + 41.7), dens * 0.85);
  float rad = max(0.07, pxc * 0.9);
  return on * exp(-dot(gf - off, gf - off) / (rad * rad)) * (0.55 + 0.45 * h2.x);
}
void main(){
  vec2 uv = fuv(vW.xz);
  vec4 a = texture2D(tA, uv), b = texture2D(tB, suv(uv));
  if (length(fwidth(vW.xz)) < 0.3) { // close: one field texel spans many pixels, so soften the town tone with a small blur
    vec2 o = vec2(1.3 / ${FW}.0, 1.3 / ${FH}.0);
    b.r = (b.r * 2.0 + texture2D(tB, uv + o).r + texture2D(tB, uv - o).r + texture2D(tB, uv + vec2(o.x, -o.y)).r + texture2D(tB, uv + vec2(-o.x, o.y)).r) / 6.0;
  }
  float km = dkm(a.r), inl = max(km, 0.0), shade = (a.g - 0.5) * 2.0, hgt = a.b * 2500.0, green = a.a, urban = b.r, road = b.g;
  float px = length(fwidth(vW.xz));
  float mid = uFine * (1.0 - smoothstep(0.25, 0.9, px)), fine = uFine * (1.0 - smoothstep(0.012, 0.05, px));
  // sand: pale by the Gulf, warmer and redder inland toward Liwa and Al Ain
  float warm = smoothstep(2.0, 55.0, inl) * (0.35 + 0.65 * smoothstep(-200.0, 80.0, vW.z));
  vec3 col = mix(uPale, uWarm, clamp(warm, 0.0, 1.0));
  col *= 0.95 + 0.1 * vnoise(vW.xz * 0.045);
  // dunes: soft long ridges, texture only
  float desert = smoothstep(3.0, 18.0, inl) * (1.0 - smoothstep(120.0, 500.0, hgt)) * (1.0 - urban);
  float u = dot(vW.xz, vec2(0.83, 0.56)) * 1.6 + vnoise(vW.xz * 0.07) * 7.0;
  float aa = 1.0 - smoothstep(0.5, 1.4, fwidth(u));
  col *= 1.0 + desert * mid * aa * (0.075 * cos(u) - 0.02) * (1.0 - uNight * 0.6);
  // rock in the Hajar and on Jebel Hafeet, with shaded ridges
  float rock = smoothstep(120.0, 520.0, hgt);
  col = mix(col, mix(uRock, uRockHi, smoothstep(600.0, 1500.0, hgt) * 0.8 + 0.2 * vnoise(vW.xz * 0.6)), rock);
  col = mix(col, uGreen, clamp(green * 1.4, 0.0, 0.85) * (0.75 + 0.25 * vnoise(vW.xz * 2.3)));
  // towns: a soft built-up tone, and a street grid when close
  vec2 q = mat2(0.79, -0.61, 0.61, 0.79) * vW.xz * 4.0; vec2 cell = floor(q), fq = fract(q);
  float street = 1.0 - smoothstep(0.0, 0.08, min(min(fq.x, 1.0 - fq.x), min(fq.y, 1.0 - fq.y)));
  float blk = hash12(cell);
  float fineS = fine * (1.0 - uVec); // the drawn street grid gives way to the real streets
  vec3 town = mix(uUrban, uStreet, street * fineS * 0.8) * (1.0 - fineS * 0.06 * blk);
  col = mix(col, town, smoothstep(0.2, 0.7, urban) * mix(0.88, 0.1, uNight));
  col = mix(col, uStreet, road * 0.35 * (1.0 - uNight) * mid);
  // light: hillshade from the north-west, weaker on the neighbours
  float sk = mix(0.62, 0.32, uNb);
  col *= 1.0 + shade * sk;
  // v7 ground pictures (optional): level 0 everywhere in its box, the sharper detail picture where it covers; the colour is
  // graded toward the site palette by uTint so the map keeps its look. Hillshade is already baked into the picture.
  vec2 ll = lonlat(vW.xz);
  float satOn = 0.0; vec3 sat = col;
  // v7 polish: level 0 fades in over the outer 8 % of its box (about 35 km), so zoomed into empty land its edge is no hard line
  if (uImg.x > 0.5) { vec2 u0 = imgUv(ll, uB0); float k0 = inBox(u0); if (k0 > 0.5) { vec2 e0 = min(u0, 1.0 - u0); sat = texture2D(tD0, u0).rgb; satOn = smoothstep(0.0, 0.08, min(e0.x, e0.y)); } }
  if (uImg.z > 0.5) { vec2 u1 = imgUv(ll, uB1); if (inBox(u1) > 0.5) { vec2 e = min(u1, 1.0 - u1); float f = smoothstep(0.0, 0.02, min(e.x, e.y)); sat = mix(satOn > 0.0 ? sat : col, texture2D(tD1, u1).rgb, f); satOn = max(satOn, f); } }
  if (satOn > 0.0) {
    vec3 graded = mix(sat, col / max(0.05, dot(col, vec3(0.333))) * dot(sat, vec3(0.333)), uTint); // keep the picture's light, lean to the palette's hue
    // v7 look fix: dark theme keeps only the picture's RELATIVE light on the deep navy palette (no washed-out lavender desert)
    if (uNight > 0.5) graded = col * mix(0.72, 1.3, smoothstep(0.12, 0.62, dot(sat, vec3(0.333))));
    col = mix(col, graded, (1.0 - uNb * 0.35) * satOn);
  }
  // v7 part B: close in, the ground becomes a quiet, dimmed and desaturated backdrop for the crisp vector map
  if (uVec > 0.0) { float lum = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(col, mix(vec3(lum), uPaper, mix(0.66, 0.9, uNight)), uVec * 0.93); }
  // the neighbours: same land, quieter
  col = mix(col, uNbTone, uNb * mix(0.58, 0.66, uNight));
  // night: the coast is a soft lighter edge, cities are warm light where people live
  col += uCoast * (1.0 - smoothstep(0.0, 1.6, inl)) * uNight * (1.0 - uNb * 0.6) * (1.0 - uDetSelf) * cutGlow(vW.xz); // (the field's coast is the simplified one)
  // city lights as from a plane: small soft points, more where people live, and a faint glow only when the points are too small to see
  float lit = 0.0;
  float dens0 = smoothstep(0.03, 0.75, urban) + road;
  if (uNight > 0.5 && dens0 > 0.002 && uImg.y < 0.5) { // (skipped when the real night picture replaces them: the dark theme's heaviest per-pixel work)
    float dens = smoothstep(0.03, 0.75, urban);
    // two layers of soft points: fine ones (every ~170 m) when close, coarser ones (every ~600 m) at middle distance,
    // and a smooth glow only when even those are smaller than a pixel, so a field texel never shows as a square
    float fineK = 1.0 - smoothstep(0.03, 0.08, px), midK = (1.0 - smoothstep(0.16, 0.4, px)) * (1.0 - fineK), farK = 1.0 - fineK - midK;
    float pt = 0.0;
    if (fineK > 0.0) pt += fineK * lightPts(vW.xz * 6.0, dens, px * 6.0);
    if (midK > 0.0) pt += midK * lightPts(vW.xz * 1.6 + 7.1, dens, px * 1.6);
    lit = pt * 0.75 + dens * 0.025 * (1.0 - farK) + farK * (pow(urban, 1.15) * 0.75 + road * 0.1);
    lit *= (1.0 - uNb * 0.8) * uNightK;
  }
  if (uImg.y > 0.5 && uNight > 0.5) { // real night lights replace the drawn ones
    float nl = 0.0; vec2 n0 = imgUv(ll, uB0); if (inBox(n0) > 0.5) nl = texture2D(tN0, n0).r;
    if (uImg.w > 0.5) { vec2 n1 = imgUv(ll, uB1); if (inBox(n1) > 0.5) nl = texture2D(tN1, n1).r; }
    // v7 part C: a soft amber at about a third, only where the satellite saw light AND people live (OSM towns and cities):
    // the night picture is saturated along every highway and oil field, so on its own it painted half the desert orange
    lit = smoothstep(0.55, 1.0, nl) * smoothstep(0.12, 0.6, urban) * mix(0.3, 0.4, smoothstep(0.02, 0.5, px)) * (1.0 - uNb * 0.6) * uNightK; // a glow from afar only: it fades out as the vector map fades in
  }
  col += uLight * lit * uNight;
  // emirates: hover and the dimming of the others
  float em = vEm; if (uDetSelf > 0.5) em = floor(texture2D(tEm, imgUv(ll, uEmBox)).r * 255.0 / 30.0 + 0.5);
  float hov = step(0.5, uHoverId) * (1.0 - step(0.5, abs(em - uHoverId)));
  col = mix(col, uHover, hov * 0.2);
  float dim = step(0.5, uSelId) * step(0.5, em) * step(0.5, abs(em - uSelId));
  col = mix(col, mix(col, uNbTone, 0.5), dim * 0.7);
  col = mix(uCutTone, col, cutK(vW.xz));
  col = mix(col, uFog, smoothstep(uFogNear, uFogFar, distance(vW, uCam)));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;
const SEA_VS = `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const SEA_FS = `${COMMON}
uniform vec3 uShallow, uMid, uDeep, uShore, uFog, uCam, uLight, uSheen;
uniform float uNight, uFogNear, uFogFar, uTime, uAmb; uniform vec4 uDet0, uDet1, uDet2;
varying vec3 vW;
float boxK(vec2 p, vec4 r){ return smoothstep(0.0, 2.0, min(min(p.x - r.x, r.z - p.x), min(p.y - r.y, r.w - p.y))); }
void main(){
  vec2 uv = fuv(vW.xz);
  float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  vec4 a = texture2D(tA, clamp(uv, 0.0, 1.0)), b = texture2D(tB, clamp(uv, 0.0, 1.0));
  float km = mix(90.0, max(-dkm(a.r), 0.0), inside);
  km = mix(km, max(km, 1.3), max(max(boxK(vW.xz, uDet0), boxK(vW.xz, uDet1)), boxK(vW.xz, uDet2))); // inside a coast box the field's simplified shore would show as ghost slabs
  vec3 col = mix(uShallow, uMid, smoothstep(0.0, 16.0, km));
  col = mix(col, uDeep, smoothstep(14.0, 85.0, km));
  float ck = cutK(vW.xz);
  col = mix(col, uShore, (1.0 - smoothstep(0.0, 1.2, km)) * 0.5 * cutGlow(vW.xz));
  float n = vnoise(vW.xz * 0.08 + vec2(uTime * 0.05, uTime * 0.03)) - 0.5;
  col *= 1.0 + n * (0.05 + uAmb * 0.04);
  float v = clamp(normalize(uCam - vW).y, 0.0, 1.0);
  col = mix(col, uSheen, (1.0 - v) * 0.25);
  col += uLight * b.r * 0.06 * uNight * (1.0 - smoothstep(0.0, 3.0, km));
  col = mix(uCutTone * (1.0 + n * 0.05), col, ck);
  col = mix(col, uFog, smoothstep(uFogNear, uFogFar, distance(vW, uCam)));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;
const BEAM_VS = `varying float vY; varying vec3 vC; attribute vec3 aColor;
void main(){ vY = uv.y; vC = aColor; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`;
const BEAM_FS = `uniform float uTime, uAlpha, uAmb; varying float vY; varying vec3 vC;
void main(){ float a = pow(1.0 - vY, 1.6) * (0.85 + 0.15 * uAmb * sin(uTime * 3.0 - vY * 9.0)); gl_FragColor = vec4(vC, a * uAlpha);
  #include <colorspace_fragment>
}`;
const RING_FS = `uniform float uTime, uAlpha, uAmb; varying vec2 vUv2; uniform vec3 uCol, uEdge;
void main(){ float r = length(vUv2 - 0.5) * 2.0; if (r > 1.0) discard;
  float ph = uAmb > 0.5 ? fract(uTime * 0.45) : 0.62; float ring = smoothstep(0.07, 0.0, abs(r - ph)) * (1.0 - ph * 0.7);
  float core = 1.0 - smoothstep(0.18, 0.26, r); float edge = smoothstep(0.26, 0.2, abs(r - 0.22));
  vec3 c = mix(uCol, uEdge, edge * 0.6); gl_FragColor = vec4(c, max(ring * 0.8, core * 0.85) * uAlpha);
  #include <colorspace_fragment>
}`;
const RING_VS = `varying vec2 vUv2; void main(){ vUv2 = uv; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`;
const DOT_VS = `attribute float aSize; attribute vec3 aColor; attribute vec3 aEdge; varying vec3 vC; varying vec3 vE; uniform float uPx;
void main(){ vC = aColor; vE = aEdge; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uPx; gl_Position = projectionMatrix * mv; }`;
// v7 polish: rail, metro, tram and monorail stops get their own quiet mark (a small grey diamond); a bright round dot is a university
const STOP_FS = `varying vec3 vC; varying vec3 vE;
void main(){ vec2 c = gl_PointCoord - 0.5; float d = (abs(c.x) + abs(c.y)) * 2.0; float aa = fwidth(d) * 1.2; float a = 1.0 - smoothstep(1.0 - aa, 1.0, d);
  if (a < 0.01) discard; float inner = smoothstep(0.5 + aa, 0.5 - aa, d);
  gl_FragColor = vec4(mix(vE, vC, inner), a * 0.9);
  #include <colorspace_fragment>
}`;
const STAR_FS = `varying vec3 vC; varying vec3 vE;
void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c) * 2.0; float a = exp(-d * d * 4.0); if (a < 0.02) discard; gl_FragColor = vec4(vC * a, a);
  #include <colorspace_fragment>
}`;
const DOT_FS = `varying vec3 vC; varying vec3 vE;
void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c) * 2.0; float aa = fwidth(d) * 1.2; float a = 1.0 - smoothstep(1.0 - aa, 1.0, d);
  if (a < 0.01) discard; float inner = smoothstep(0.62 + aa, 0.62 - aa, d);
  gl_FragColor = vec4(mix(vE, vC, inner), a);
  #include <colorspace_fragment>
}`;

/* ===== Theme: the site's tokens, read once at mount (fallbacks are the site's own values). ===== */
const TOKENS = {
  day: { field: "#0d4b4b", onField: "#f7f2e7", bg: "#f4efe4", card: "#fffdf8", soft: "#ece6d8", line: "#dcd3c1", text: "#142525", mute: "#4a5f5c", accent: "#d4f25b", onAccent: "#0b2f2f" },
  night: { field: "#0b3434", onField: "#eef3ee", bg: "#091414", card: "#0f1f1f", soft: "#172d2c", line: "#2a4441", text: "#e7eee9", mute: "#a3b8b2", accent: "#d4f25b", onAccent: "#0b2f2f" },
};
function readTokens(el, dark) {
  const F = dark ? TOKENS.night : TOKENS.day, out = { ...F };
  try {
    const cs = getComputedStyle(el), bg = cs.getPropertyValue("--bg").trim();
    if (bg) { const c = new THREE.Color(bg), l = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b; if ((l < 0.2) !== dark) return out; } // the page theme disagrees: keep the fallbacks
    for (const [k, n] of Object.entries({ field: "--field", onField: "--on-field", bg: "--bg", card: "--card", soft: "--soft", line: "--line", text: "--text", mute: "--mute", accent: "--accent", onAccent: "--on-accent" })) {
      const v = cs.getPropertyValue(n).trim(); if (/^#[0-9a-f]{3,8}$/i.test(v) || /^rgb/i.test(v)) out[k] = v;
    }
  } catch (e) { /* fallbacks */ }
  return out;
}
function scenePalette(T, dark) {
  const c = x => new THREE.Color(x);
  if (!dark) return {
    pale: c("#ecdcb9"), warm: c("#dfa96a"), rock: c("#8e7b74"), rockHi: c("#6f6266"), green: c("#7fa35e"), urban: c("#dcd6d0"), street: c("#f5f1ea"), nbTone: c("#e0d8c8"),
    light: c("#000000"), coast: c("#000000"), hover: c(T.card), shallow: c("#4fd0dc"), mid: c("#2a8fcc"), deep: c("#1d4f9e"), shore: c("#a8ecf0"), sheen: c("#d6ecf6"),
    fog: c(T.bg), skyTop: c("#bcd6f2"), border: c("#6a55d8"), nat: c("#4b3aa8"), road: c("#d98a2b"), roadMinor: c("#2f86c9"), dot: c("#1f5fd6"), dotEdge: c("#ffffff"), lit: c("#ff9a1f"), litEdge: c("#1b2a6b"),
    glow: c("#f2dcc6"),
  };
  return {
    // v7 space look: deep navy ground, a darker blue sea with a crisp cyan coast, violet borders, amber main roads, cyan pins
    pale: c("#111b3e"), warm: c("#0f1838"), rock: c("#16204a"), rockHi: c("#1f2c5e"), green: c("#0e3a3c"), urban: c("#2a2a5a"), street: c("#3a3f7e"), nbTone: c("#080c22"),
    light: c("#ffc85a"), coast: c("#2f8fe0"), hover: c("#2c4592"), shallow: c("#0a3a9a"), mid: c("#072a78"), deep: c("#041650"), shore: c("#3aa0ff"), sheen: c("#0a2468"),
    fog: c("#070b1e"), skyTop: c("#02030b"), border: c("#9a88ff"), nat: c("#b9adff"), road: c("#ffb84d"), roadMinor: c("#45e0ff"), dot: c("#45e0ff"), dotEdge: c("#050713"), lit: c("#ffb84d"), litEdge: c("#ffffff"),
    glow: c("#2a2f86"),
  };
}

let C = null; // the one mounted map

// v7 part B: no stand-in landmark models (they were drawn shapes, not data). The 8 confirmed landmarks of uae/fabric.js are
// drawn at their own points by addFabric.

/* ===== Placement (v7): every located site of every university at its real point from data.js. Nothing is moved onto a grid
   and nothing is drawn at a rounded or guessed point. A university with no located site goes to the "not confirmed" tray.
   Sites whose points are the same (within 15 m) form one address group: one pin, the names fan out from it under one tag. ===== */
const SAME_KM = 0.015;
function campusKey(u, s, CI) {
  if (s.campus) { const k = String(s.campus).split("/").pop().replace(/\.js.*$/, ""); if (CI[k]) return k; }
  if (s.main && CI[u.id] && (!CI[u.id].site || CI[u.id].site === "main" || CI[u.id].site === s.key)) return u.id;
  const k2 = `${u.id}--${s.key}`; return CI[k2] ? k2 : null;
}
function placeSites(unis) {
  const CI = window.TRY_UAE_CAMPUS_INDEX || {}, sites = [], unplaced = [];
  for (const u of unis) {
    const list = [], ss = Array.isArray(u.sites) && u.sites.length ? u.sites : null;
    // v7 part B: a point known only to its city (loc or quality "city") gets no pin: one such point is 8.7 km from the real place.
    // "area", and an address that carries locArea, are approximate inside a named area: they get the approximate ring.
    const noPin = q => q === "none" || q === "city";
    if (ss) ss.forEach((s, i) => {
      if (!s || noPin(s.quality) || !isFinite(num(s.lat)) || !isFinite(num(s.lon))) return;
      list.push({ key: String(s.key || "site" + i), name: s.name || null, emirate: s.emirate || u.emirate, lat: +s.lat, lon: +s.lon, q: s.quality || "address", area: !!(s.area || s.prec === "area" || s.quality === "area" || s.locArea), campus: s.campus || null, main: i === 0 });
    });
    else if (!noPin(u.loc) && isFinite(num(u.lat)) && isFinite(num(u.lon))) list.push({ key: "main", name: null, emirate: u.emirate, lat: +u.lat, lon: +u.lon, q: u.loc || "address", area: !!(u.locArea || u.loc === "area"), campus: null, main: true });
    const missing = ss ? ss.filter(s => s && (noPin(s.quality) || !isFinite(num(s.lat)))).map(s => s.name).filter(Boolean) : [];
    u._missing = missing;
    if (!list.length) { unplaced.push(u); u._sites = []; continue; }
    list.forEach(s => {
      s.u = u; s.id = s.main ? u.id : `${u.id}--${s.key}`; s.multi = list.length > 1;
      const [x, z] = proj(s.lon, s.lat); s.x = x; s.z = z; s.y = 0;
      s.ck = campusKey(u, s, CI); const c = s.ck ? CI[s.ck] : null;
      s.box = c && isFinite(num(c.w)) && isFinite(num(c.d)) ? { lat: +c.lat, lon: +c.lon, w: +c.w, d: +c.d, file: c.file } : null;
      sites.push(s);
    });
    u._sites = list;
  }
  // address groups: identical points (the same official address, or the same area centre)
  const groups = [];
  for (const s of sites) {
    let g = groups.find(g2 => Math.hypot(g2.x - s.x, g2.z - s.z) < SAME_KM);
    if (!g) { g = { i: groups.length, x: s.x, z: s.z, y: 0, sites: [] }; groups.push(g); }
    g.sites.push(s); s.g = g;
  }
  for (const g of groups) { g.shared = new Set(g.sites.map(s => s.u.id)).size > 1; g.area = g.sites.every(s => s.area); }
  return { sites, groups, unplaced };
}
// Areas of an emirate: its sites grouped by place (about 18 km), named after the nearest city of the outline data.
function areasOf(SITES, G, name, towns = []) {
  const list = SITES.filter(s => s.emirate === name); if (!list.length) return [];
  const par = list.map((_, i) => i), find = i => (par[i] === i ? i : (par[i] = find(par[i])));
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) if (Math.hypot(list[i].x - list[j].x, list[i].z - list[j].z) < 18) par[find(i)] = find(j);
  const m = new Map(); list.forEach((s, i) => { const r = find(i); if (!m.has(r)) m.set(r, []); m.get(r).push(s); });
  return [...m.values()].sort((a, b) => b.length - a.length).map(ss => {
    const cx = ss.reduce((t, s) => t + s.x, 0) / ss.length, cz = ss.reduce((t, s) => t + s.z, 0) / ss.length;
    let city = null, bd = 30; for (const c of G.cities) { const [x, z] = proj(c.lon, c.lat), d = Math.hypot(x - cx, z - cz); if (d < bd) { bd = d; city = c.name; } }
    if (!city) { bd = 30; for (const c of towns) { const [x, z] = proj(c.lon, c.lat), d = Math.hypot(x - cx, z - cz); if (d < bd) { bd = d; city = c.n; } } } // the towns of the extra data
    if (!city) city = name; if (city === name) city = `${city} city`;
    return { name: city, sites: ss, list: [...new Set(ss.map(s => s.u))] };
  });
}

/* ===== The panel (shared by mount and list) ===== */
function panelUI(root, D, o, api) {
  const st = { q: "", rows: null, label: "", listMode: !!api.listMode };
  const body = h("div", { class: "uae-body" });
  const live = h("p", { class: "uae-live", "aria-live": "polite" });
  const input = h("input", { class: "uae-input", type: "search", id: "uaeFind" + (api.listMode ? "L" : ""), maxlength: "60", autocomplete: "off", placeholder: "Try nursing, law or design", "aria-describedby": "uaeLive" + (api.listMode ? "L" : "") });
  live.id = "uaeLive" + (api.listMode ? "L" : "");
  const clear = h("button", { type: "button", class: "uae-clear", hidden: true, "aria-label": "Clear the search" }, "Clear");
  const CHIPS = ["Nursing", "Medicine", "Computer Science", "Law", "Architecture", "Business"];
  const chips = h("div", { class: "uae-chips", role: "group", "aria-label": "Popular majors" }, CHIPS.map(c => h("button", { type: "button", class: "uae-chip", "data-q": c }, c)));
  const find = h("div", { class: "uae-find" },
    h("label", { class: "uae-flab", for: input.id }, "What do you want to study?"),
    h("div", { class: "uae-fwrap" }, svgIcon(), input, clear), chips, live);
  const foot = h("p", { class: "uae-foot" }, NOTE(D.checked), api.osm ? [" Map outline: ", h("a", { href: OSM_URL, target: "_blank", rel: "noopener" }, "© OpenStreetMap contributors"), "."] : null);
  let tmr = 0;
  input.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(() => run(input.value.trim()), 140); });
  input.addEventListener("keydown", e => { if (e.key === "Escape") { input.value = ""; run(""); } if (e.key === "Enter") { e.preventDefault(); clearTimeout(tmr); run(input.value.trim()); } });
  clear.addEventListener("click", () => { input.value = ""; run(""); input.focus(); });
  chips.addEventListener("click", e => { const b = e.target.closest("[data-q]"); if (!b) return; input.value = b.dataset.q; run(b.dataset.q); });

  function run(q, tryIds, label) {
    st.q = q;
    if (!q && !(tryIds && tryIds.length)) { st.rows = null; st.label = ""; clear.hidden = true; live.textContent = ""; api.onLight(null); render(); return { unis: 0, programs: 0 }; }
    st.rows = searchRows(D.unis, tryIds ? "" : q, tryIds); st.label = label || q; clear.hidden = false;
    const ids = [...new Set(st.rows.map(r => r.u.id))];
    live.textContent = st.rows.length ? `${st.label}: ${plural(ids.length, "university", "universities")}, ${plural(st.rows.length, "program")}.` : `Nothing found for "${st.label}". Try another word, like nursing, law or design.`;
    for (const b of chips.children) b.setAttribute("aria-pressed", String(b.dataset.q.toLowerCase() === String(st.label).toLowerCase()));
    api.onLight(ids.length ? new Set(ids) : null);
    render();
    return { unis: ids.length, programs: st.rows.length, ids };
  }
  const tryBtn = (u, p) => h("button", { type: "button", class: "uae-try", "data-uni": u.id, "data-try": p.tryId || "", onclick: () => { if (o.onTry) o.onTry({ tryId: p.tryId, exact: p.exact !== false, uni: { id: u.id, name: u.name, url: u.url }, program: { name: p.name, credits: p.credits ?? null, years: p.years ?? null, url: p.url || u.url } }); } }, "Try it");
  const facts = (u, p) => {
    const bits = [];
    if (p.credits != null) bits.push(plural(p.credits, "credit hour")); if (p.years != null) bits.push(plural(p.years, "year"));
    const line = h("span", { class: "uae-facts" }, bits.length ? bits.join(", ") : null);
    if (bits.length < 2) line.append(bits.length ? ". " : "", h("a", { href: p.url || u.url, target: "_blank", rel: "noopener" }, "See the official page"));
    return line;
  };
  const progRow = (u, p, withUni) => h("li", { class: "uae-prog" },
    h("div", { class: "uae-pmain" },
      withUni ? h("button", { type: "button", class: "uae-ulink", onclick: () => api.openUni(u.id) }, u.name) : null,
      withUni ? h("span", { class: "uae-where" }, u.city === u.emirate ? u.emirate : `${u.city}, ${u.emirate}`) : null,
      h("span", { class: "uae-pname" }, p.name), facts(u, p),
      p.exact === false && roomName(p.tryId) ? h("span", { class: "uae-closest" }, `Closest room: ${roomName(p.tryId)}`) : null),
    tryBtn(u, p));
  // v9: every college of a university, each with its program count; a tap shows its programs (same rows, same Try it button).
  // colleges.js loads the first time a university is opened. Until it is here, a short note stands in; if it cannot load, the old plain lists.
  const hasCampusFor = u => { try { const CU = window.TryUAECampus; if (CU) return !!(CU.hasOutlines ? CU.hasOutlines(u.id) : CU.has(u.id)); const I = window.TRY_UAE_CAMPUS_INDEX || {}; return !!I[u.id] || Object.keys(I).some(k => I[k] && I[k].uni === u.id); } catch (_) { return false; } }; // the campus script loads later than the panel can open: the index file answers the same question // a 3D campus = building outlines on the open map
  const plainColleges = u => h("div", {}, (u.colleges || []).filter(c => (c.programs || []).length).map(c => h("div", { class: "uae-col" }, h("h5", {}, c.name), h("ul", { class: "uae-progs" }, c.programs.map(p => progRow(u, p))))));
  function collegeBlock(u, campus) {
    const slot = h("div", { class: "uae-cblock" });
    const draw = () => {
      if (window.TryColleges) slot.replaceChildren(window.TryColleges.list(u, { campus: campus ? "built" : "none", progRow: (c, p) => progRow(u, p) }));
      else slot.replaceChildren(plainColleges(u));
    };
    if (window.TryColleges) draw();
    else { slot.replaceChildren(h("p", { class: "uae-sub" }, "Loading colleges...")); loadScript("colleges.js?v=10").then(draw); }
    return slot;
  }
  // "N colleges, M bachelor majors" (or program groups, or just the majors, by what the data really has). colleges.js is fetched when the map opens.
  const uniScale = u => { const T = window.TryColleges; return [T ? T.summary(u).lead : plural((u.colleges || []).length, "college"), plural(u._n, "bachelor major")].filter(Boolean).join(", "); };
  const uniBtn = (u, lit) => h("li", {}, h("button", { type: "button", class: "uae-ubtn" + (lit ? " uae-lit" : ""), "data-uni": u.id, onclick: () => api.openUni(u.id), onmouseenter: () => api.hoverUni(u.id), onmouseleave: () => api.hoverUni(null) },
    h("b", {}, u.name), h("small", {}, `${u.city === u.emirate ? "" : u.city + ". "}${uniScale(u)}${lit ? `. Offers ${st.label}` : ""}${u._sites && !u._sites.length ? ". Location not confirmed yet" : ""}`)));
  const back = (txt, fn) => h("button", { type: "button", class: "uae-back", onclick: fn }, h("span", { "aria-hidden": "true" }, "← "), txt);

  function render() {
    const view = api.view(), parts = [];
    const litSet = st.rows ? new Set(st.rows.map(r => r.u.id)) : null;
    if (view.uni && !st.listMode) {
      const u = D.unis.find(x => x.id === view.uni);
      if (u) {
        parts.push(back(`Back to ${u.emirate}`, () => api.openEmirate(u.emirate)));
        parts.push(h("h3", { class: "uae-h", id: "uaeUniH" }, u.name));
        parts.push(h("p", { class: "uae-sub" }, `${u.city === u.emirate ? u.city : `${u.city}, ${u.emirate}`}. ${TYPE[u.type] || "University"}${u.founded ? `, founded ${u.founded}` : ""}.`));
        const CU = window.TryUAECampus; let canCampus = false; try { canCampus = !!(CU && api.exploreCampus && CU.has(u.id)); } catch (_) { canCampus = false; }
        if (canCampus) parts.push(h("button", { type: "button", class: "uae-explore", onclick: () => api.exploreCampus(u.id) }, hasCampusFor(u) ? "Explore the campus" : "See the area"));
        const ss = u._sites || [];
        if (ss.length > 1 || (u._missing && u._missing.length)) {
          parts.push(h("h4", { class: "uae-h4" }, `Campuses (${ss.length + (u._missing || []).length})`));
          parts.push(h("ul", { class: "uae-sites" }, ss.map(s => h("li", {}, h("button", { type: "button", class: "uae-sbtn" + (view.site === s.id ? " uae-lit" : ""), onclick: () => api.openUni(s.id) }, h("b", {}, s.name || "Main campus"), h("small", {}, `${s.emirate}${s.area ? ". Approximate area" : s.box ? "" : ". Location only"}`)))),
            (u._missing || []).map(n => h("li", { class: "uae-snone" }, h("b", {}, n), h("small", {}, "Location not confirmed yet")))));
        } else if (ss.length === 1) {
          const s = ss[0];
          if (s.area) parts.push(h("p", { class: "uae-note" }, "Approximate: the official page names the area, not the building."));
          else if (!s.box) parts.push(h("p", { class: "uae-note" }, "Location only: no building outline on the open map yet."));
        } else parts.push(h("p", { class: "uae-note" }, "Location not confirmed yet, so it is not on the map."));
        parts.push(h("p", { class: "uae-site" }, h("a", { href: u.url, target: "_blank", rel: "noopener" }, "Official website")));
        const mine = st.rows ? st.rows.filter(r => r.u.id === u.id) : [];
        if (mine.length) parts.push(h("div", { class: "uae-match" }, h("h4", {}, `Matches "${st.label}"`), h("ul", { class: "uae-progs" }, mine.map(r => progRow(u, r.p)))));
        parts.push(h("h4", { class: "uae-h4" }, "Colleges and majors"));
        parts.push(collegeBlock(u, hasCampusFor(u)));
      }
    } else if (st.rows) {
      const groups = new Map(); for (const r of st.rows) { if (!groups.has(r.u.id)) groups.set(r.u.id, { u: r.u, rows: [] }); groups.get(r.u.id).rows.push(r); }
      if (view.emirate && !st.listMode) parts.push(back("Whole country", () => api.home()));
      parts.push(h("h3", { class: "uae-h" }, st.rows.length ? `Where you can study ${st.label}` : `No matches for "${st.label}"`));
      if (st.rows.length) parts.push(h("p", { class: "uae-sub" }, `${plural(groups.size, "university", "universities")} in the UAE, ${plural(st.rows.length, "bachelor program")}. Each one lights up on the map. Pick one and try it now.`));
      else parts.push(h("p", { class: "uae-sub" }, "Try a simpler word, or tap one of the majors above."));
      for (const { u, rows } of groups.values()) parts.push(h("div", { class: "uae-rgroup" }, h("ul", { class: "uae-progs" }, rows.map((r, i) => progRow(u, r.p, i === 0)))));
    } else if (view.emirate && !st.listMode) {
      const list = D.unis.filter(u => inEm(u, view.emirate)).sort((a, b) => a.name.localeCompare(b.name));
      const areas = api.areas ? api.areas(view.emirate) : [];
      parts.push(back("Whole country", () => api.home()));
      parts.push(h("h3", { class: "uae-h" }, view.emirate));
      const based = list.filter(u => u.emirate === view.emirate).length, extra = list.length - based; // the same count as the Universities page: one per university, by its main emirate
      parts.push(h("p", { class: "uae-sub" }, list.length ? `${plural(based, "university", "universities")} based here${extra ? `, plus ${extra === 1 ? "1 campus of a university" : `${extra} campuses of universities`} based in ${extra === 1 ? "another emirate" : "other emirates"}` : ""}. Tap one to see its majors.` : "No universities in our list here yet."));
      if (areas.length > 1) parts.push(h("div", { class: "uae-areas", role: "group", "aria-label": `Places in ${view.emirate}` }, areas.map((a, i) => h("button", { type: "button", class: "uae-area", "aria-pressed": String(view.area === i), onclick: () => api.openArea(view.emirate, i) }, h("span", { class: "uae-n" }, String(a.list.length)), a.name))));
      parts.push(h("ul", { class: "uae-ulist" }, list.map(u => uniBtn(u, litSet && litSet.has(u.id)))));
    } else {
      const ems = EMIRATES.map(e => ({ e, list: D.unis.filter(u => u.emirate === e.name) })); // one per university, by its main emirate (the Universities page rule)
      parts.push(h("h3", { class: "uae-h" }, "Universities of the UAE"));
      parts.push(h("p", { class: "uae-sub" }, `${plural(D.unis.length, "university", "universities")}, ${plural(D.programs, "bachelor major")}, 7 emirates. Pick what you want to study and see where it lives.`));
      if (st.listMode) {
        for (const { e, list } of ems) {
          if (!list.length) continue;
          parts.push(h("h4", { class: "uae-h4" }, `${e.name} (${list.length})`));
          for (const u of list.sort((a, b) => a.name.localeCompare(b.name))) {
            const d = h("details", { class: "uae-det" }, h("summary", {}, h("b", {}, u.name), h("small", {}, ` ${u.city === u.emirate ? "" : u.city + ". "}${plural(u._n, "bachelor major")}`)));
            d.addEventListener("toggle", () => {
              if (!d.open || d.dataset.filled) return; d.dataset.filled = "1";
              d.append(h("p", { class: "uae-sub" }, `${TYPE[u.type] || "University"}. `, h("a", { href: u.url, target: "_blank", rel: "noopener" }, "Official website")));
              d.append(collegeBlock(u, hasCampusFor(u)));
              if (o.onOpen) o.onOpen(u.id);
            });
            parts.push(d);
          }
        }
      } else {
        parts.push(h("div", { class: "uae-ems" }, ems.map(({ e, list }) => h("button", { type: "button", class: "uae-em", "data-em": e.name, onclick: () => api.openEmirate(e.name), onmouseenter: () => api.hoverEm(e.id), onmouseleave: () => api.hoverEm(0) },
          h("b", {}, e.name), h("small", {}, plural(list.length, "university", "universities"))))));
      }
      const unplaced = D.unis.filter(u => u._sites && !u._sites.length).sort((a, b) => a.name.localeCompare(b.name));
      if (unplaced.length) parts.push(h("details", { class: "uae-unplaced" }, h("summary", {}, `${plural(unplaced.length, "university", "universities")} without a confirmed location`),
        h("ul", {}, unplaced.map(u => h("li", {}, h("button", { type: "button", onclick: () => api.openUni(u.id) }, h("b", {}, u.name), h("small", {}, u.city || u.emirate || "UAE")))))));
    }
    body.replaceChildren(...parts);
    if (st.rendered) body.scrollTop = 0; st.rendered = true; // not on the first render: that would force a layout inside the mount
  }
  void foot; // v7: the disclaimer lives once, in the page footer, never pinned over the panel
  root.append(...(o.search === false ? [body] : [find, body])); // v6: search: false when the page has its own search (the hero drives highlight())
  render();
  return { render, run, input, st };
}

/* ===== mount ===== */
function mount(el, o = {}) {
  dispose();
  if (!el || !supported()) return false;
  if (!READY_DONE) { PENDING = { el, o }; return true; } // the outline is still loading: mount as soon as it is in
  return mountNow(el, o);
}
const QKEY = "tryuae-quality";
function mountNow(el, o) {
  let renderer;
  const pr = glProbe && !glProbe.gl.isContextLost() ? glProbe : null; glProbe = null; // the context of supported(), used once
  try { renderer = new THREE.WebGLRenderer(pr ? { canvas: pr.canvas, context: pr.gl, antialias: true, powerPreference: "high-performance", stencil: false } : { antialias: true, powerPreference: "high-performance", stencil: false }); } catch (e) { return false; }
  const D = readData(o), dark = !!o.dark, debug = !!o.debug;
  renderer.debug.checkShaderErrors = debug; // reading shader logs makes the browser wait for each compile
  let motion = normMotion(o.motion);
  const G = GEO && GEO.src === window.TRY_UAE_COUNTRY ? GEO.G : makeGeo(); // v7: built once, in its own task before the first mount
  const fill = (el.clientHeight || 0) >= 320; // the host gave the map a size: use all of it
  const root = h("div", { class: "uae" + (dark ? " uae-dark" : "") + (fill ? " uae-fill" : "") });
  const stage = h("div", { class: "uae-stage" });
  const canvas = renderer.domElement; canvas.className = "uae-cv"; canvas.tabIndex = 0;
  canvas.setAttribute("role", "application"); canvas.setAttribute("aria-roledescription", "3D map");
  canvas.setAttribute("aria-label", "3D map of the United Arab Emirates and its universities. Arrow keys move between places, Enter opens one, Escape goes back. The panel has the same content as a list.");
  const layer = h("div", { class: "uae-layer", "aria-hidden": "true" });
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("class", "uae-leads"); layer.append(svg);
  const crumb = h("div", { class: "uae-crumb" });
  const hud = h("div", { class: "uae-hud" },
    h("button", { type: "button", class: "uae-hbtn", "aria-label": "Zoom in", "data-z": "in" }, svgEl("uae-hico", '<path d="M12 5v14M5 12h14"/>')),
    h("button", { type: "button", class: "uae-hbtn", "aria-label": "Zoom out", "data-z": "out" }, svgEl("uae-hico", '<path d="M5 12h14"/>')),
    h("button", { type: "button", class: "uae-hbtn uae-home", "aria-label": "Show the whole country", "data-z": "home" }, svgEl("uae-hico", '<path d="M4 11.5 12 5l8 6.5M6.5 10v9h11v-9"/>')));
  const hint = h("p", { class: "uae-hint" }, "Drag to move, scroll to zoom. Tap an emirate.");
  stage.append(canvas, layer, crumb, hud, hint);
  const panel = h("aside", { class: "uae-panel", "aria-label": "UAE universities" });
  const grab = h("button", { type: "button", class: "uae-grab", "aria-expanded": "false", "aria-label": "Show more of the panel" }, h("span", {}));
  panel.append(grab);
  root.append(stage, panel);
  el.append(root);
  const TK = readTokens(root, dark), PAL = scenePalette(TK, dark);
  renderer.setClearColor(PAL.fog, 1);

  // three: scene, camera, lights
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.5, 9000);
  scene.add(new THREE.HemisphereLight(dark ? "#b9ccff" : "#fff6e6", dark ? "#0a1236" : "#9c8f99", dark ? 1.35 : 1.6)); // v7 space look: lighter tops, darker walls
  const sun = new THREE.DirectionalLight(dark ? "#d6e2ff" : "#fff0d6", dark ? 0.9 : 2.3); sun.position.set(-55, 62, -56); scene.add(sun, sun.target);

  // where every university stands: its real points (heights are added once the relief exists)
  const PL = placeSites(D.unis), SITES = PL.sites, AG = PL.groups, UNPLACED = PL.unplaced;
  const SITE = Object.fromEntries(SITES.map(s => [s.id, s]));
  let reliefH = () => 0; const H = (x, z) => reliefH(x, z);

  // the field textures (filled in by build())
  const dataTex = (arr) => { const t = new THREE.DataTexture(arr, FW, FH, THREE.RGBAFormat, THREE.UnsignedByteType); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true; return t; };
  const blankA = new Uint8Array(FW * FH * 4);
  const tA = dataTex(blankA), tB = dataTex(new Uint8Array(FW * FH * 4));
  const shared = { tA: { value: tA }, tB: { value: tB }, uBox: { value: new THREE.Vector4(WORLD.x0, WORLD.z0, 1 / WW, 1 / WH) }, uCam: { value: new THREE.Vector3() }, uFog: { value: PAL.fog }, uFogNear: { value: 900 }, uFogFar: { value: 2200 }, uCut: { value: cutBox(G.clipFar) }, uCutTone: { value: PAL.deep }, uNight: { value: dark ? 1 : 0 }, uLight: { value: PAL.light },
    uDet0: { value: new THREE.Vector4(0, 0, -1, -1) }, uDet1: { value: new THREE.Vector4(0, 0, -1, -1) }, uDet2: { value: new THREE.Vector4(0, 0, -1, -1) } }; // v7 part C: the coast boxes (none until built)
  const landU = { ...shared, uPale: { value: PAL.pale }, uWarm: { value: PAL.warm }, uRock: { value: PAL.rock }, uRockHi: { value: PAL.rockHi }, uGreen: { value: PAL.green }, uUrban: { value: PAL.urban }, uStreet: { value: PAL.street }, uNbTone: { value: PAL.nbTone },
    uHover: { value: PAL.hover }, uCoast: { value: PAL.coast }, uHoverId: { value: 0 }, uSelId: { value: 0 }, uFine: { value: 1 }, uNb: { value: 0 },
    uVec: { value: 0 }, uNightK: { value: 1 }, uPaper: { value: new THREE.Color(dark ? "#0c1330" : "#ece8e2") } };
  const emBlank = new THREE.DataTexture(new Uint8Array(4), 1, 1); emBlank.needsUpdate = true;
  landU.tEm = { value: emBlank }; landU.uEmBox = { value: new THREE.Vector4(0, 0, 1, 1) };
  const landMat = (nb, self = 0) => new THREE.ShaderMaterial({ vertexShader: LAND_VS, fragmentShader: LAND_FS, uniforms: { ...landU, uNb: { value: nb }, uDetSelf: { value: self } }, side: THREE.DoubleSide });
  const matUAE = landMat(0), matNb = landMat(1), matRelief = landMat(0);
  matRelief.polygonOffset = true; matRelief.polygonOffsetFactor = -2; matRelief.polygonOffsetUnits = -2;
  const seaU = { ...shared, uShallow: { value: PAL.shallow }, uMid: { value: PAL.mid }, uDeep: { value: PAL.deep }, uShore: { value: PAL.shore }, uSheen: { value: PAL.sheen }, uTime: { value: 0 }, uAmb: { value: 0 } };
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000, 1, 1).rotateX(-PI / 2), new THREE.ShaderMaterial({ vertexShader: SEA_VS, fragmentShader: SEA_FS, uniforms: seaU }));
  sea.position.y = -0.03; sea.renderOrder = -1; sea.frustumCulled = false; scene.add(sea);
  { // sky: the site's background at the horizon
    // v7 space look: a soft glow where the ground meets the sky, then deep space (dark) or a clear blue (day); one draw call
    const R = 4000, g = new THREE.SphereGeometry(R, 32, 24), pa = g.attributes.position, cc = new Float32Array(pa.count * 3), tmp = new THREE.Color();
    for (let i = 0; i < pa.count; i++) { const y = pa.getY(i) / R; tmp.copy(PAL.fog).lerp(PAL.glow, sstep(0.0, 0.05, y) * (1 - sstep(0.05, 0.3, y)) * (dark ? 0.9 : 0.5)); const c = tmp.lerp(PAL.skyTop, sstep(0.12, 0.6, y)); cc.set([c.r, c.g, c.b], i * 3); }
    g.setAttribute("color", new THREE.BufferAttribute(cc, 3));
    const sky = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, depthWrite: false, fog: false })); sky.renderOrder = -2; scene.add(sky);
    if (dark) { // a star field above the horizon: 1,400 points in one draw call, fixed (nothing to animate, so nothing drawn while idle)
      const N = 1400, sp = new Float32Array(N * 3), sc = new Float32Array(N * 3), ss = new Float32Array(N), r = rand(77), tint = ["#ffffff", "#bfe9ff", "#d9ccff", "#ffe2b8"].map(x => new THREE.Color(x));
      for (let i = 0; i < N; i++) {
        const a = r() * PI * 2, y = 0.05 + Math.pow(r(), 0.8) * 0.95, k = Math.sqrt(1 - y * y), d = R * 0.97, b = 0.35 + 0.65 * Math.pow(r(), 3), t = tint[(r() * 4) | 0];
        sp.set([Math.cos(a) * k * d, y * d, Math.sin(a) * k * d], i * 3); sc.set([t.r * b, t.g * b, t.b * b], i * 3); ss[i] = 1.3 + Math.pow(r(), 6) * 2.7;
      }
      const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.BufferAttribute(sp, 3)); sg.setAttribute("aColor", new THREE.BufferAttribute(sc, 3)); sg.setAttribute("aEdge", new THREE.BufferAttribute(sc, 3)); sg.setAttribute("aSize", new THREE.BufferAttribute(ss, 1));
      const stars = new THREE.Points(sg, new THREE.ShaderMaterial({ vertexShader: DOT_VS, fragmentShader: STAR_FS, uniforms: { uPx: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      stars.renderOrder = -1.5; stars.frustumCulled = false; scene.add(stars);
    }
  }
  /* v7 look fix: every dark view looks down at the ground, so the sky sphere never shows. A band of space sits at the top of the
     picture instead: the ground fades into deep space past a gently curved horizon with a cyan and violet glow, and stars that turn
     with the camera (picked by view direction, so they do not slide over the ground). One quad over the top of the screen, drawn
     only when the map draws; it narrows to nothing as the camera looks straight down. The fits keep the map below it (freeBox). */
  const spaceU = { uHb: { value: 0 }, uInvP: { value: camera.projectionMatrixInverse }, uCamW: { value: camera.matrixWorld } };
  const space = dark ? new THREE.Mesh(new THREE.PlaneGeometry(2, 1.25).translate(0, 0.375, 0), new THREE.ShaderMaterial({ uniforms: spaceU, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `varying vec2 vN; void main(){ vN = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `uniform float uHb; uniform mat4 uInvP, uCamW; varying vec2 vN;
vec3 h33(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float starL(vec3 d, float k, float th){ vec3 p = d * k, c = floor(p), h = h33(c); if (h.x < th) return 0.0; vec3 o = c + 0.3 + 0.4 * h33(c + 7.1); float r = 0.07 + 0.1 * h.z; vec3 e = p - o; return exp(-dot(e, e) / (r * r)) * (0.5 + 0.5 * h.y); }
void main(){
  float yh = 1.0 - 2.0 * uHb - 0.09 * vN.x * vN.x, t = vN.y - yh;
  float sp = smoothstep(-0.015, 0.05, t), fade = smoothstep(-0.16, 0.0, t);
  float a = max(sp, fade * 0.62); if (a < 0.004) discard;
  vec3 col = mix(vec3(0.035, 0.05, 0.14), vec3(0.012, 0.016, 0.05), smoothstep(0.0, 0.45, t));
  vec4 w = uCamW * vec4((uInvP * vec4(vN, 1.0, 1.0)).xyz, 0.0); vec3 d = normalize(w.xyz);
  float st = starL(d, 260.0, 0.955) + starL(d, 120.0, 0.975) * 1.3;
  col += vec3(0.85, 0.9, 1.0) * st * sp * smoothstep(0.0, 0.12, t);
  col += vec3(0.27, 0.88, 1.0) * exp(-t * t / 0.00012) * 0.55 + vec3(0.6, 0.53, 1.0) * exp(-abs(t) / 0.05) * 0.28 + vec3(0.27, 0.6, 1.0) * exp(-abs(t) / 0.16) * 0.12;
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}` })) : null;
  if (space) { space.frustumCulled = false; space.renderOrder = 50; scene.add(space); }
  // the land: the seven emirates (each vertex knows its emirate), the whole UAE beneath them, and the neighbours
  const flatMesh = (rings, mat, y, emId) => {
    const pos = [], idx = [], em = []; let base = 0;
    for (const r of rings.length && Array.isArray(rings[0]) ? rings : [rings]) triangulate(r, (pts, faces) => { for (const v of pts) { pos.push(v.x, y, v.y); em.push(emId); } for (const f of faces) idx.push(base + f[0], base + f[2], base + f[1]); base += pts.length; });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aEm", new THREE.Float32BufferAttribute(em, 1)); g.setIndex(pos.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1));
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; return m;
  };
  let emMesh = null, landMesh = null, nbMesh = null, relief = null, borderLines = null, natLines = null, roadLines = [], debugObj = null;
  {
    const pos = [], idx = [], em = []; let base = 0;
    for (const e of G.ems) triangulate(e.rings, (pts, faces) => { for (const v of pts) { pos.push(v.x, -0.006, v.y); em.push(e.id); } for (const f of faces) idx.push(base + f[0], base + f[2], base + f[1]); base += pts.length; });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aEm", new THREE.Float32BufferAttribute(em, 1)); g.setIndex(new THREE.Uint32BufferAttribute(idx, 1));
    emMesh = new THREE.Mesh(g, matUAE); emMesh.frustumCulled = false; emMesh.renderOrder = 0; scene.add(emMesh);
    landMesh = flatMesh(G.uae, matUAE, -0.01, 0); // v7 part C: the simplified land sits 6 to 10 m low, so the detailed coast (y 0, drawn first) hides it by depth alone landMesh.renderOrder = 1; scene.add(landMesh);
    nbMesh = flatMesh([G.around, G.far], matNb, -0.012, 0); nbMesh.renderOrder = 1; scene.add(nbMesh);
  }
  // borders: the national border where the UAE meets its neighbours, and the borders between emirates (draped on the relief)
  let natSeg = null;
  const lineMat = (c, a) => new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: a, depthWrite: false });
  function makeBorders() {
    for (const l of [borderLines, natLines]) if (l) { scene.remove(l); l.geometry.dispose(); }
    const seg = [], nat = [], put = (arr, ax, az, bx, bz) => { const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 0.8)); for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, x0 = lerp(ax, bx, t0), z0 = lerp(az, bz, t0), x1 = lerp(ax, bx, t1), z1 = lerp(az, bz, t1); arr.push(x0, H(x0, z0) + 0.02, z0, x1, H(x1, z1) + 0.02, z1); } };
    const lines = G.voronoi ? G.ems.flatMap(e => e.rings) : G.borders;
    for (const r of lines) { const p = r.p; for (let i = 2; i < p.length; i += 2) { const [ax, az] = proj(p[i - 2], p[i - 1]), [bx, bz] = proj(p[i], p[i + 1]); put(seg, ax, az, bx, bz); } }
    if (!natSeg) { // which coast segments touch a neighbour: found once (it is slow), then only re-draped
      natSeg = [];
      const nbHas = (lo, la) => G.around.some(r => inRing(r, lo, la)) || G.far.some(r => inRing(r, lo, la));
      for (const r of G.land) { if (r.p.length < 200 && G.real) continue; const p = r.p; for (let i = 2; i < p.length; i += 2) { const mx = (p[i - 2] + p[i]) / 2, my = (p[i - 1] + p[i + 1]) / 2, dx = p[i] - p[i - 2], dy = p[i + 1] - p[i - 1], l = Math.hypot(dx, dy) || 1, e = 0.004; if (!(nbHas(mx + dy / l * e, my - dx / l * e) || nbHas(mx - dy / l * e, my + dx / l * e))) continue; const [ax, az] = proj(p[i - 2], p[i - 1]), [bx, bz] = proj(p[i], p[i + 1]); natSeg.push(ax, az, bx, bz); } }
    }
    for (let i = 0; i < natSeg.length; i += 4) put(nat, natSeg[i], natSeg[i + 1], natSeg[i + 2], natSeg[i + 3]);
    const mk = (arr, mat) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3)); const l = new THREE.LineSegments(g, mat); l.frustumCulled = false; l.renderOrder = 2; scene.add(l); return l; };
    borderLines = mk(seg, borderLines ? borderLines.material : lineMat(PAL.border, dark ? 0.32 : 0.42));
    natLines = mk(nat, natLines ? natLines.material : lineMat(PAL.nat, dark ? 0.55 : 0.7));
  }
  makeBorders();
  let marks = null;

  // universities: one dot per address group on the country view, beams and rings on a search
  const nG = AG.length;
  const dotG = new THREE.BufferGeometry();
  dotG.setAttribute("position", new THREE.BufferAttribute(new Float32Array(AG.flatMap(g => [g.x, 0.4, g.z])), 3));
  dotG.setAttribute("aColor", new THREE.BufferAttribute(new Float32Array(nG * 3), 3)); dotG.setAttribute("aEdge", new THREE.BufferAttribute(new Float32Array(nG * 3), 3)); dotG.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(nG), 1));
  const dots = new THREE.Points(dotG, new THREE.ShaderMaterial({ vertexShader: DOT_VS, fragmentShader: DOT_FS, uniforms: { uPx: { value: 1 } }, transparent: true, depthWrite: false, depthTest: false }));
  dots.userData.px = true; dots.renderOrder = 6; dots.frustumCulled = false; scene.add(dots);
  const beamU = { uTime: { value: 0 }, uAlpha: { value: dark ? 0.9 : 0.85 }, uAmb: { value: 0 } };
  const beamM = new THREE.ShaderMaterial({ vertexShader: BEAM_VS, fragmentShader: BEAM_FS, uniforms: beamU, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: dark ? THREE.AdditiveBlending : THREE.NormalBlending });
  const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 16, 1, true); beamGeo.translate(0, 0.5, 0);
  beamGeo.setAttribute("aColor", new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, nG) * 3), 3));
  const beams = new THREE.InstancedMesh(beamGeo, beamM, Math.max(1, nG)); beams.count = 0; beams.frustumCulled = false; beams.renderOrder = 5; scene.add(beams);
  const ringGeo = new THREE.PlaneGeometry(1, 1); ringGeo.rotateX(-PI / 2);
  const ringM = new THREE.ShaderMaterial({ vertexShader: RING_VS, fragmentShader: RING_FS, uniforms: { uTime: beamU.uTime, uAmb: beamU.uAmb, uAlpha: { value: 0.9 }, uCol: { value: PAL.lit }, uEdge: { value: PAL.litEdge } }, transparent: true, depthWrite: false });
  const rings = new THREE.InstancedMesh(ringGeo, ringM, Math.max(1, nG)); rings.count = 0; rings.frustumCulled = false; rings.renderOrder = 4; scene.add(rings);

  // state
  const S = { mode: "country", em: null, uni: null, site: null, area: -1, hoverEm: 0, hoverUni: null, lit: null, kbd: -1 };
  const view = { x: 0, z: 0, y: 0, dist: 600, pitch: 0.95, yaw: 0 }, home = {};
  let anim = null, W = 1, Hh = 1, panelW = 0, sheetH = 0, phone = false, raf = 0, ambT = 0, visible = !document.hidden, onscreen = true, dirtyLabels = true, paused = false, need = true, ready = false;
  let drag = null, pinch = null, lastInput = performance.now(), lastDraw = 0, frames = 0, built = false, texMB = 0;
  const ft = []; // frame times of continuous frames
  let readyRes; const readyP = new Promise(r => { readyRes = r; });

  // labels
  const labs = [], obst = { dirty: true, list: [] }; // obst: the chips and buttons on the map, in stage pixels (v7 part C)
  const mkLead = () => { const ln = document.createElementNS("http://www.w3.org/2000/svg", "line"); svg.append(ln); return ln; };
  const addLab = (elx, pos, kind, pri, extra = {}) => { elx.classList.add("uae-off"); layer.append(elx); const l = { el: elx, pos, kind, pri, w: 0, hgt: 0, shown: false, ...extra }; labs.push(l); return l; };
  for (const e of EMIRATES) {
    const nE = D.unis.filter(u => u.emirate === e.name).length, [x, z] = proj(...e.lab), b = h("button", { type: "button", tabindex: "-1", class: "uae-lab uae-elab", "data-em": e.name, title: `${e.name}: ${plural(nE, "university", "universities")}` }, nE ? h("span", { class: "uae-n" }, String(nE)) : null, h("b", {}, e.name));
    b.addEventListener("click", () => openEmirate(e.name)); b.addEventListener("mouseenter", () => setHoverEm(e.id)); b.addEventListener("mouseleave", () => setHoverEm(0));
    const cp = G.city(e.name), lead = cp ? (() => { const [lx, lz] = proj(...cp); return { p: new THREE.Vector3(lx, 0.3, lz), ln: mkLead() }; })() : null;
    addLab(b, new THREE.Vector3(x, 0.5, z), "em", 10, { em: e, lead });
  }
  const cities = G.cities.map(c => { const [x, z] = proj(c.lon, c.lat); const em = EMIRATES.find(e => e.name === c.name); const list = D.unis.filter(u => normCity(u.city) === normCity(c.name)); return { ...c, x, z, y: 0, list, emirate: em ? em.name : (list[0] && list[0].emirate) || null, capital: !!em }; });
  for (const c of cities) {
    if (!c.emirate || !EM_BY_NAME[c.emirate]) continue;
    const b = h("button", { type: "button", tabindex: "-1", class: "uae-lab uae-city" + (c.capital ? " uae-cap" : ""), title: c.list.length ? `${c.name}: ${plural(c.list.length, "university", "universities")}` : c.name }, c.list.length ? h("span", { class: "uae-n" }, String(c.list.length)) : null, h("i", {}, c.name));
    b.addEventListener("click", () => (c.list.length ? openEmirate(c.emirate, c) : openEmirate(c.emirate)));
    addLab(b, new THREE.Vector3(c.x, 0.4, c.z), "city", 9, { city: c });
  }
  for (const s of SEAS) { const [x, z] = proj(...s.at); addLab(h("span", { class: "uae-lab uae-sea" }, s.name), new THREE.Vector3(x, 0.2, z), "sea", 4); }
  // pins: one per address group, a real point on the ground; drawn in the label layer so neighbours never cover each other
  const pinOf = {};
  for (const g of AG) {
    const names = g.sites.map(s => s.u.name + (s.multi && s.name ? `, ${s.name}` : ""));
    const el = h("button", { type: "button", tabindex: "-1", class: "uae-pin" + (g.area ? " uae-parea" : "") + (g.shared ? " uae-pshared" : ""), "aria-label": names.join("; "), title: names.join("\n") + (g.area ? "\nApproximate area" : "") }, g.area ? h("span", { class: "uae-ring" }) : null, h("i", {}));
    el.addEventListener("click", () => tapSite(g.sites[0].id));
    el.addEventListener("mouseenter", () => setHoverUni(g.sites[0].id)); el.addEventListener("mouseleave", () => setHoverUni(null));
    el.classList.add("uae-off"); layer.append(el);
    pinOf[g.i] = { el, g, ln: mkLead(), shown: false, sx: 0, sy: 0, tf: "" };
  }
  const shortName = u => (u.name.length <= 26 || !u.short ? u.name : u.short);
  const uniLab = {};
  for (const s of SITES) {
    const u = s.u, sub = s.multi ? (s.name || "Main campus") : s.area ? "Approximate area" : plural(u._n, "major");
    const b = h("button", { type: "button", tabindex: "-1", class: "uae-lab uae-ulab", "data-uni": u.id, "data-site": s.id, title: u.name },
      h("b", { class: "uae-lshort" }, shortName(u)), h("b", { class: "uae-lfull" }, u.name), h("small", {}, sub));
    b.addEventListener("click", () => tapSite(s.id)); b.addEventListener("mouseenter", () => setHoverUni(s.id)); b.addEventListener("mouseleave", () => setHoverUni(null));
    uniLab[s.id] = addLab(b, new THREE.Vector3(s.x, 0.5, s.z), "uni", 8, { u, s, ln: mkLead() });
  }
  // a tag over pins that more than one university shares: the same official address, or the same area centre
  for (const g of AG) {
    if (!g.shared) continue;
    const n = new Set(g.sites.map(s => s.u.id)).size;
    const b = h("div", { class: "uae-lab uae-tag" }, h("b", {}, g.area ? `Same area, ${n} universities (approximate)` : `Same address, ${n} universities`),
      g.sites.map(s => { const x = h("button", { type: "button", tabindex: "-1", "data-site": s.id, title: s.u.name }, s.u.name + (s.multi && s.name ? `, ${s.name}` : "")); x.addEventListener("click", () => tapSite(s.id)); return x; }));
    addLab(b, new THREE.Vector3(g.x, 0.5, g.z), "tag", 8.6, { g });
  }
  const placeLabs = [];
  function addPlaces(F) { // place names from the extra data, shown only at close zoom
    if (!F || !Array.isArray(F.places)) return;
    towns = F.places.filter(p => p && p.n && (p.k === "city" || p.k === "town") && isFinite(p.lat) && isFinite(p.lon)).map(p => ({ n: String(p.n), lat: +p.lat, lon: +p.lon }));
    for (const k of Object.keys(areaCache)) delete areaCache[k];
    const RANK = { city: 3, town: 2, suburb: 1, village: 0.5 }, seen = new Set(cities.map(c => c.name.toLowerCase()));
    for (const p of F.places) {
      if (!p || !p.n || !isFinite(p.lat) || !isFinite(p.lon)) continue;
      // one name per district: "Al Barsha South 3" and "Al Quoz Industrial 2" read as noise, so numbered parts and industrial zones go
      const nm = String(p.n).trim(); if (/\d/.test(nm) || /industrial|\bind\b|complex|gate$/i.test(nm) || /^[a-z]/.test(nm)) continue;
      const key = nm.toLowerCase(); if (seen.has(key)) continue;
      const [lo, la] = [+p.lon, +p.lat]; if (lo < EX.w || lo > EX.e || la < EX.s || la > EX.n || !G.inLand(lo, la)) continue;
      seen.add(key);
      const [x, z] = proj(lo, la);
      placeLabs.push(addLab(h("span", { class: "uae-lab uae-place uae-pk-" + (p.k || "village") }, nm), new THREE.Vector3(x, H(x, z) + 0.05, z), "place", 2 + (RANK[p.k] || 0), { rank: RANK[p.k] || 0, key }));
      if (placeLabs.length > 400) break;
    }
  }
  // the tray: universities with no confirmed point are listed, never drawn
  if (UNPLACED.length && o.tray) { // v7: off by default; the side panel lists them in a quiet row at the bottom
    // grouped under each one's city (the only place the data is sure of)
    const byCity = new Map(); for (const u of UNPLACED.slice().sort((a, b) => a.name.localeCompare(b.name))) { const c = u.city || u.emirate || "UAE"; if (!byCity.has(c)) byCity.set(c, []); byCity.get(c).push(u); }
    const tray = h("details", { class: "uae-tray" }, h("summary", {}, h("span", { class: "uae-n" }, String(UNPLACED.length)), "Location not confirmed yet"),
      h("ul", {}, [...byCity.keys()].sort().map(c => h("li", { class: "uae-tcity" }, h("b", {}, c), h("ul", {}, byCity.get(c).map(u => h("li", {}, h("button", { type: "button", onclick: () => openUni(u.id) }, u.name))))))));
    stage.append(tray); tray.addEventListener("toggle", () => { obst.dirty = true; dirtyLabels = true; invalidate(); });
  }
  // credits: OpenStreetMap always; the imagery credit only while a ground picture shows
  // v7 part B: one quiet line at the bottom edge; "Imagery credits" opens the full text (every credit with its link)
  const imgText = h("span", { class: "uae-imgtext" }), imgCredit = h("details", { class: "uae-imgcredit", hidden: true }, h("summary", {}, "Imagery credits"), imgText);
  stage.append(h("div", { class: "uae-credit" }, h("a", { href: OSM_URL, target: "_blank", rel: "noopener" }, "© OpenStreetMap contributors"), imgCredit));
  // when no university is in view: one quiet chip that names the nearest one and flies there
  const nearChip = h("button", { type: "button", class: "uae-nearest", hidden: true }); stage.append(nearChip);
  let nearSite = null; nearChip.addEventListener("click", () => { if (nearSite) openUni(nearSite.id); });

  // camera
  function camPos(v, out) { const cp = Math.cos(v.pitch); return out.set(v.x + Math.sin(v.yaw) * cp * v.dist, v.y + Math.sin(v.pitch) * v.dist, v.z + Math.cos(v.yaw) * cp * v.dist); }
  const _p = new THREE.Vector3(), _t = new THREE.Vector3();
  let pxKm = 1, fpT = 0;
  function applyCam() {
    camPos(view, _p); camera.position.copy(_p); camera.lookAt(_t.set(view.x, view.y, view.z)); camera.updateMatrixWorld();
    const d = view.dist; camera.near = Math.max(0.01, d * 0.012); camera.far = d * 12 + 4000; camera.updateProjectionMatrix();
    if (space) { spaceU.uHb.value = SPACE_HB * (1 - sstep(1.02, 1.38, view.pitch)); space.visible = spaceU.uHb.value > 0.005; }
    shared.uCam.value.copy(_p); shared.uFogNear.value = d * 1.6 + 300; shared.uFogFar.value = d * 3.6 + 900;
    pxKm = Hh / (2 * d * Math.tan(camera.fov * PI / 360));
    const roadK = clamp((260 - d) / 120, 0, 1);
    roadLines.forEach((l, i) => { const k = i === 0 ? roadK : clamp((70 - d) / 30, 0, 1); l.material.opacity = l.userData.a * k; l.visible = k > 0.01; });
    vecFade();
    if (fab.towers) fab.towers.visible = fab.on && d < 190;
    if (fp.mesh) fp.mesh.visible = d < 60;
    if (fp.lines) { fp.lines.visible = d < 25; fp.lmat.uniforms.uW.value = 3.2 / Math.max(1e-6, pxKm); } // about 6 px wide with its glow
    if (fp.fill) fp.fill.visible = d < 25;
    if (dist.lines) dist.lines.visible = d < 120 && d > 0.8;
    const near = d < 7; if (near !== layer.classList.contains("uae-near")) { layer.classList.toggle("uae-near", near); for (const l of labs) if (l.kind === "uni") l.w = 0; }
    dirtyLabels = true;
    if (ready && !fpT) fpT = setTimeout(() => { fpT = 0; whenIdle().then(nearbyWork); }, 260);
  }
  // fit: the distance (and a nudged target) that shows all these ground points in the free part of the stage
  const fitCam = new THREE.PerspectiveCamera(34, 1, 0.05, 9000), _q = new THREE.Vector3();
  const SPACE_HB = 0.15; // the share of the picture height the space band takes at the top (dark), at ordinary pitch
  function freeBox() { const top = dark ? Hh * (SPACE_HB + 0.04) : 0; return phone ? { x0: 16, y0: Math.max(58, top), x1: W - 16, y1: Hh - sheetH - 64 } : { x0: 24, y0: Math.max(66, top), x1: W - panelW - 10, y1: Hh - 78 }; }
  function fitFrame(pts, pitch, yaw, minDist = 0.4) {
    fitCam.aspect = W / Hh; if (panelW && !phone) fitCam.setViewOffset(W, Hh, panelW / 2, 0, W, Hh); else if (sheetH) fitCam.setViewOffset(W, Hh, 0, sheetH / 2, W, Hh); else fitCam.clearViewOffset();
    const B = freeBox(), v = { x: pts.reduce((s, p) => s + p[0], 0) / pts.length, z: pts.reduce((s, p) => s + p[2], 0) / pts.length, y: 0, pitch, yaw, dist: 100 };
    const bounds = () => {
      camPos(v, _p); fitCam.position.copy(_p); fitCam.lookAt(v.x, v.y, v.z); fitCam.near = Math.max(0.01, v.dist * 0.02); fitCam.far = v.dist * 12 + 4000; fitCam.updateProjectionMatrix(); fitCam.updateMatrixWorld();
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const p of pts) { _q.set(p[0], p[1], p[2]).project(fitCam); const sx = (_q.x * 0.5 + 0.5) * W, sy = (-_q.y * 0.5 + 0.5) * Hh; x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); }
      return { x0, y0, x1, y1 };
    };
    for (let it = 0; it < 4; it++) {
      let lo = 0.1, hi = 6000;
      for (let k = 0; k < 30; k++) { v.dist = Math.sqrt(lo * hi); const b = bounds(); if (b.x1 - b.x0 <= B.x1 - B.x0 && b.y1 - b.y0 <= B.y1 - B.y0) hi = v.dist; else lo = v.dist; }
      v.dist = Math.max(hi, minDist);
      const b = bounds(), dx = (b.x0 + b.x1) / 2 - (B.x0 + B.x1) / 2, dy = (b.y0 + b.y1) / 2 - (B.y0 + B.y1) / 2;
      const kpx = 2 * v.dist * Math.tan(fitCam.fov * PI / 360) / Hh, sp = Math.max(0.3, Math.sin(pitch));
      const rx = Math.cos(yaw), rz = -Math.sin(yaw), fx = -Math.sin(yaw), fz = -Math.cos(yaw);
      v.x += rx * dx * kpx - fx * dy * kpx / sp; v.z += rz * dx * kpx - fz * dy * kpx / sp;
    }
    return v;
  }
  const HOME_PTS = (() => { const out = []; for (const r of G.land) { const step = Math.max(2, Math.floor(r.p.length / 2 / 60)) * 2; for (let i = 0; i < r.p.length; i += step) { const [x, z] = proj(r.p[i], r.p[i + 1]); out.push([x, 0.3, z]); } } return hull2(out); })(); // the hull frames the same (a plane seen in perspective keeps its extremes on the hull)
  function fitHome() { Object.assign(home, fitFrame(HOME_PTS, phone ? 0.98 : 0.8, 0)); }
  function fly(to, ms = 1400) {
    if (anim) { const d = anim.res; anim = null; d(); }
    const tgt = { ...view, ...to };
    if (motion === "off" || ms <= 0) { Object.assign(view, tgt); applyCam(); invalidate(); return Promise.resolve(); }
    if (motion === "calm") ms *= 0.7;
    const far = Math.hypot(tgt.x - view.x, tgt.z - view.z);
    return new Promise(res => { anim = { from: { ...view }, to: tgt, t0: performance.now(), ms, res, arc: Math.min(far * 0.5, 260) * (motion === "calm" ? 0.5 : 1) }; invalidate(); });
  }
  function stepAnim(now) {
    if (!anim) return;
    const t = clamp((now - anim.t0) / anim.ms, 0, 1), e = ease(t);
    for (const k of ["x", "z", "y", "pitch"]) view[k] = lerp(anim.from[k], anim.to[k], e);
    view.dist = Math.exp(lerp(Math.log(anim.from.dist), Math.log(anim.to.dist), e));
    let dy = anim.to.yaw - anim.from.yaw; while (dy > PI) dy -= TAU; while (dy < -PI) dy += TAU; view.yaw = anim.from.yaw + dy * e;
    view.dist += Math.sin(t * PI) * anim.arc;
    applyCam();
    if (t >= 1) { const d = anim.res; anim = null; d(); dirtyLabels = true; need = true; }
  }

  // frames
  const siteBoxPts = (s, pad = 0.05) => { // the campus box from the campus index, else 150 m around the point
    if (s.box) { const [cx, cz] = proj(s.box.lon, s.box.lat), hx = s.box.w / 2000 + pad, hz = s.box.d / 2000 + pad; return [[cx - hx, s.y, cz - hz], [cx + hx, s.y, cz - hz], [cx + hx, s.y, cz + hz], [cx - hx, s.y, cz + hz]]; }
    const r = 0.15 + pad; return [[s.x - r, s.y, s.z - r], [s.x + r, s.y, s.z - r], [s.x + r, s.y, s.z + r], [s.x - r, s.y, s.z + r]];
  };
  const boxPts = (x, z, r) => [[x - r, 0.2, z - r], [x + r, 0.2, z - r], [x + r, 0.2, z + r], [x - r, 0.2, z + r]];
  const areaFrame = (sites, pitch = 0.82, minR = 2.2) => {
    const pts = sites.flatMap(s => siteBoxPts(s, 1.2));
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cz = pts.reduce((s, p) => s + p[2], 0) / pts.length;
    pts.push(...boxPts(cx, cz, minR));
    const f = fitFrame(pts, pitch, 0); return { ...f, y: 0.1 };
  };
  const areaCache = {};
  let towns = [];
  const areas = name => (areaCache[name] = areaCache[name] || areasOf(SITES, G, name, towns));
  const emFrame = name => {
    const a = areas(name);
    if (a.length) return areaFrame(a[0].sites, 0.82, 3);
    const e = EM_BY_NAME[name], cp = G.city(name) || (e.bb ? [(e.bb[0] + e.bb[2]) / 2, (e.bb[1] + e.bb[3]) / 2] : e.lab), [x, z] = proj(...cp);
    return { ...fitFrame(boxPts(x, z, 10), 0.82, 0), y: 0.1 };
  };
  const uniFrame = s => { const f = fitFrame(siteBoxPts(s, s.box ? 0.08 : 0.35), 0.78, 0.35, 0.35); return { ...f, y: s.y + 0.02 }; };

  /* Close up: the real building outlines of the campus files near the view, as one merged mesh (one draw call), and the
     campus boundaries as one set of lines. Files load only when the view comes close, and stay cached. Heights come from the
     OSM height or levels where the file has them, else a plain 9 m block: buildings are simplified models. */
  const fp = { geo: new Map(), mesh: null, lines: null, keys: "", tris: 0, n: 0, mat: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }),
    // v7 look fix: the campus outline is its own colour (green), a glowing ribbon a few pixels wide over a faint fill, never the street cyan
    lmat: new THREE.ShaderMaterial({ vertexShader: `attribute vec2 aN; attribute float aS; uniform float uW; varying float vS;
void main(){ vS = aS; vec3 p = position + vec3(aN.x, 0.0, aN.y) * uW; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uA; varying float vS;
void main(){ float d = abs(vS); float a = (1.0 - smoothstep(0.18, 0.32, d)) * 0.95 + exp(-d * d * 6.0) * 0.45; gl_FragColor = vec4(uC, a * uA);
  #include <colorspace_fragment>
}`, uniforms: { uC: { value: new THREE.Color(dark ? "#6dffb0" : "#0f9a62") }, uA: { value: dark ? 0.95 : 0.9 }, uW: { value: 0.004 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: dark ? THREE.AdditiveBlending : THREE.NormalBlending }),
    fmat: new THREE.MeshBasicMaterial({ color: dark ? "#6dffb0" : "#14b873", transparent: true, opacity: dark ? 0.07 : 0.1, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -3 }), fill: null };
  const FP_TONE = { base: new THREE.Color(dark ? "#7fa2e6" : "#b9c3e2"), sel: new THREE.Color(dark ? "#c8f6ff" : "#ffffff"), lit: PAL.lit.clone(), dim: new THREE.Color(dark ? "#3d4f86" : "#d3d0dc") };
  function campusGeo(s, c) {
    const latC = +c.centre.lat, lonC = +c.centre.lon, [cx, cz] = proj(lonC, latC);
    const kx = KX / (111.32 * Math.cos(latC * PI / 180)) / 1000, kz = KZ / 111.132 / 1000, y0 = H(cx, cz) + 0.0008;
    const pos = [], nor = [], roof = [], ln = [];
    for (const b of c.buildings || []) {
      const p = b && b.p; if (!Array.isArray(p) || p.length < 6) continue;
      const hm = num(b.hm), lv = num(b.l), ht = (hm > 0 ? hm : lv > 0 ? lv * 3.4 : 9) / 1000 * 1.4, top = y0 + ht;
      const pts = []; for (let i = 0; i + 1 < p.length; i += 2) { const x = cx + p[i] * kx, z = cz + p[i + 1] * kz; const q = pts[pts.length - 1]; if (q && Math.abs(q.x - x) < 1e-7 && Math.abs(q.y - z) < 1e-7) continue; pts.push(new THREE.Vector2(x, z)); }
      if (pts.length > 2 && pts[0].distanceTo(pts[pts.length - 1]) < 1e-7) pts.pop();
      if (pts.length < 3) continue;
      let faces; try { faces = THREE.ShapeUtils.triangulateShape(pts, []); } catch (e) { continue; }
      for (const f of faces) { // wound to face up: the material is two-sided and lights a face by its winding
        const a = pts[f[0]], b2 = pts[f[1]], c2 = pts[f[2]], up = (b2.y - a.y) * (c2.x - a.x) - (b2.x - a.x) * (c2.y - a.y) > 0;
        for (const q of up ? [a, b2, c2] : [a, c2, b2]) { pos.push(q.x, top, q.y); nor.push(0, 1, 0); roof.push(1); }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], bb = pts[(i + 1) % pts.length], dx = bb.x - a.x, dz = bb.y - a.y, l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l;
        pos.push(a.x, y0, a.y, bb.x, y0, bb.y, bb.x, top, bb.y, a.x, y0, a.y, bb.x, top, bb.y, a.x, top, a.y);
        for (let k = 0; k < 6; k++) { nor.push(nx, 0, nz); roof.push(0); }
      }
    }
    const bd = c.boundary;
    const fl = [];
    if (Array.isArray(bd) && bd.length >= 6 && typeof bd[0] === "number") {
      for (let i = 0; i + 1 < bd.length; i += 2) { const j = (i + 2) % bd.length; ln.push(cx + bd[i] * kx, y0 + 0.002, cz + bd[i + 1] * kz, cx + bd[j] * kx, y0 + 0.002, cz + bd[j + 1] * kz); }
      const ring = []; for (let i = 0; i + 1 < bd.length; i += 2) ring.push(new THREE.Vector2(cx + bd[i] * kx, cz + bd[i + 1] * kz));
      try { for (const t of THREE.ShapeUtils.triangulateShape(ring, [])) for (const k of t) fl.push(ring[k].x, y0 + 0.0015, ring[k].y); } catch (e) { /* no fill */ }
    }
    return { s, pos: new Float32Array(pos), nor: new Float32Array(nor), roof: new Uint8Array(roof), ln: new Float32Array(ln), fl: new Float32Array(fl), n: (c.buildings || []).length };
  }
  function fpTone(s) {
    const lit = S.lit && S.lit.has(s.u.id);
    return S.site === s.id ? FP_TONE.sel : lit ? FP_TONE.lit : S.lit ? FP_TONE.dim : FP_TONE.base;
  }
  function fpRebuild(force) {
    // v7 part B: nearest campuses first, within a budget of 18,000 triangles (the chosen campus always fits)
    const all = [...fp.geo.values()].filter(Boolean).sort((a, b) => (b.s.id === S.site) - (a.s.id === S.site) || Math.hypot(a.s.x - view.x, a.s.z - view.z) - Math.hypot(b.s.x - view.x, b.s.z - view.z));
    const list = []; let budget = 0; for (const g of all) { const t = g.pos.length / 9; if (list.length && budget + t > 18000) continue; list.push(g); budget += t; }
    for (const g of all) g.o = -1;
    const keys = list.map(g => g.s.ck).sort().join(",");
    if (!force && keys === fp.keys) { fpColour(); return false; }
    fp.keys = keys;
    let n = 0, nl = 0; for (const g of list) { n += g.pos.length; nl += g.ln.length; }
    if (fp.mesh) { scene.remove(fp.mesh); fp.mesh.geometry.dispose(); fp.mesh = null; }
    if (fp.lines) { scene.remove(fp.lines); fp.lines.geometry.dispose(); fp.lines = null; }
    if (fp.fill) { scene.remove(fp.fill); fp.fill.geometry.dispose(); fp.fill = null; }
    if (!n) return;
    const pos = new Float32Array(n), nor = new Float32Array(n), col = new Float32Array(n), lp = new Float32Array(nl); let o = 0, ol = 0;
    for (const g of list) { pos.set(g.pos, o); nor.set(g.nor, o); g.o = o; o += g.pos.length; lp.set(g.ln, ol); ol += g.ln.length; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    fp.mesh = new THREE.Mesh(geo, fp.mat); fp.mesh.frustumCulled = false; fp.mesh.renderOrder = 3; scene.add(fp.mesh);
    fp.tris = n / 9; fp.n = list.reduce((t, g) => t + g.n, 0); fp.list = list;
    if (nl) { // ribbon: 4 corners per segment, pushed sideways by uW in the vertex shader
      const ns = lp.length / 6, rp = new Float32Array(ns * 12), rn = new Float32Array(ns * 8), rs = new Float32Array(ns * 4), ri = new Uint32Array(ns * 6);
      for (let i = 0; i < ns; i++) { const o6 = i * 6, ax = lp[o6], ay = lp[o6 + 1], az = lp[o6 + 2], bx = lp[o6 + 3], by = lp[o6 + 4], bz = lp[o6 + 5], l = Math.hypot(bx - ax, bz - az) || 1, nx = -(bz - az) / l, nz = (bx - ax) / l;
        rp.set([ax, ay, az, ax, ay, az, bx, by, bz, bx, by, bz], i * 12); rn.set([nx, nz, -nx, -nz, nx, nz, -nx, -nz], i * 8); rs.set([1, -1, 1, -1], i * 4); const v = i * 4; ri.set([v, v + 1, v + 2, v + 1, v + 3, v + 2], i * 6); }
      const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.BufferAttribute(rp, 3)); lg.setAttribute("aN", new THREE.BufferAttribute(rn, 2)); lg.setAttribute("aS", new THREE.BufferAttribute(rs, 1)); lg.setIndex(new THREE.BufferAttribute(ri, 1));
      fp.lines = new THREE.Mesh(lg, fp.lmat); fp.lines.frustumCulled = false; fp.lines.renderOrder = 4; scene.add(fp.lines);
      let nf = 0; for (const g of list) nf += g.fl.length; if (nf) { const fa = new Float32Array(nf); let of = 0; for (const g of list) { fa.set(g.fl, of); of += g.fl.length; } const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.BufferAttribute(fa, 3)); fp.fill = new THREE.Mesh(fg, fp.fmat); fp.fill.frustumCulled = false; fp.fill.renderOrder = 2.5; scene.add(fp.fill); }
    }
    fpColour(); applyCam(); return true;
  }
  function fpColour() {
    if (!fp.mesh) return;
    const col = fp.mesh.geometry.attributes.color;
    for (const g of fp.geo.values()) {
      if (!g || !(g.o >= 0)) continue; const c = fpTone(g.s);
      for (let i = 0; i < g.roof.length; i++) { const k = g.roof[i] ? 1 : 0.8, j = g.o + i * 3; col.array[j] = c.r * k; col.array[j + 1] = c.g * k; col.array[j + 2] = c.b * k; }
    }
    col.needsUpdate = true;
  }
  let fpBusy = false;
  async function loadFootprints() { // the campus files within reach of the view
    if (fpBusy || view.dist > 45) return; fpBusy = true;
    try {
      const R = Math.max(1.6, view.dist * 1.2), want = SITES.filter(s => s.box && s.ck && Math.hypot(s.x - view.x, s.z - view.z) < R).sort((a, b) => Math.hypot(a.x - view.x, a.z - view.z) - Math.hypot(b.x - view.x, b.z - view.z)).slice(0, 10); // v7 part B: nearer and fewer (triangle budget)
      let changed = false;
      for (const s of want) {
        if (fp.geo.has(s.ck)) continue;
        fp.geo.set(s.ck, null);
        const c = await loadCampus(s.ck, s.box.file || `uae/campus/${s.ck}.js`); if (!C || C.scene !== scene) return;
        if (c && c.centre && Array.isArray(c.buildings)) { fp.geo.set(s.ck, campusGeo(s, c)); changed = true; await yieldNow(); }
      }
      // keep the merged mesh small: drop campuses far from the view (they stay cached as geometry arrays)
      if (fp.geo.size > 12) for (const [k, g] of fp.geo) if (g && Math.hypot(g.s.x - view.x, g.s.z - view.z) > Math.max(6, R * 2)) { fp.geo.delete(k); changed = true; }
      if (changed) { await whenIdle(); if (!C || C.scene !== scene) return; fpRebuild(true); invalidate(); }
      else if (fp.geo.size && fpRebuild(false)) invalidate(); // the nearest campuses changed: the budget picks again
    } finally { fpBusy = false; }
  }

  /* Optional layer: the skyline, secondary roads, runways and landmark names from uae/fabric.js (OpenStreetMap). */
  const fab = { on: true, towers: null, lines: null, n: 0, T: null, maskKey: "" }, markNames = new Set(); // markNames: a place name that is also a landmark pin shows once (v7 part C)
  const emNear = (lon, lat) => { for (const r of [0, 0.002, 0.004, 0.008]) for (let a = 0; a < (r ? 8 : 1); a++) { const e = G.emAt(lon + r * Math.cos(a * PI / 4), lat + r * Math.sin(a * PI / 4)); if (e) return EMIRATES[e - 1].name + (r ? ` (coast within ${Math.round(r * 111000)} m)` : ""); } return null; };
  async function addFabric(F) {
    if (!F || fab.towers || fab.T) return;
    const T = Array.isArray(F.towers) ? F.towers.filter(t => Array.isArray(t) && t.length >= 5 && isFinite(t[0]) && isFinite(t[1]) && t[2] > 0).slice(0, 2500) : [];
    if (T.length) {
      const g = new THREE.BoxGeometry(1, 1, 1); g.translate(0, 0.5, 0);
      const m = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ color: dark ? "#5672b4" : "#bcc4da" }), T.length);
      const q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
      fab.T = T.map((t, i) => { const [x, z] = proj(t[0], t[1]); e.set(0, (+t[5] || 0) * PI / 180, 0); q.setFromEuler(e); const m4 = new THREE.Matrix4().compose(v.set(x, H(x, z), z), q, sc.set(Math.max(8, +t[3] || 20) / 1000, t[2] / 1000, Math.max(8, +t[4] || 20) / 1000)); m.setMatrixAt(i, m4); return { x, z, m: m4 }; });
      m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; m.renderOrder = 2; m.visible = false; scene.add(m); fab.towers = m; fab.n = T.length;
    }
    // the 8 confirmed landmarks, each at its own point; a height only where the data gives one (h 0 = no height claim)
    fab.marks = [];
    for (const lm of Array.isArray(F.landmarks) ? F.landmarks.slice(0, 8) : []) {
      if (!lm || !lm.n || !isFinite(lm.lat) || !isFinite(lm.lon)) continue;
      const [x, z] = proj(+lm.lon, +lm.lat), hk = +lm.h > 0 ? +lm.h / 1000 : 0;
      markNames.add(String(lm.n).trim().toLowerCase());
      fab.marks.push({ n: String(lm.n), lon: +lm.lon, lat: +lm.lat, h: hk ? +lm.h : 0, em: emNear(+lm.lon, +lm.lat) });
      addLab(h("span", { class: "uae-lab uae-mark" + (hk ? " uae-mtall" : "") }, h("i", {}), String(lm.n)), new THREE.Vector3(x, H(x, z) + hk, z), "mark", 5);
    }
    await addFabricVec(F);
    applyCam(); invalidate();
  }

  /* Optional layer: named districts from uae/district-index.js: an outline on the ground and a chip, "<name>, N universities". */
  const dist = { idx: null, lines: null };
  function addDistricts(DI) {
    if (!DI || dist.idx) return; dist.idx = DI;
    const arr = [];
    for (const d of DI.districts) {
      const r = Array.isArray(d.ring) ? d.ring : []; if (r.length < 6) continue;
      for (let i = 0; i + 1 < r.length; i += 2) { const j = (i + 2) % r.length, [ax, az] = proj(r[i], r[i + 1]), [bx, bz] = proj(r[j], r[j + 1]); arr.push(ax, H(ax, az) + 0.004, az, bx, H(bx, bz) + 0.004, bz); }
      const n = (d.unis || []).length, c = d.centre || {}; if (!isFinite(c.lat) || !isFinite(c.lon) || !d.label) continue;
      const [x, z] = proj(+c.lon, +c.lat);
      const b = h("button", { type: "button", tabindex: "-1", class: "uae-lab uae-dist" }, h("span", { class: "uae-n" }, String(n)), h("i", {}, `${d.label}, ${plural(n, "university", "universities")}`));
      b.addEventListener("click", () => { if (!enterDistrict(d)) openDistrictView(d); });
      addLab(b, new THREE.Vector3(x, 0.4, z), "dist", 8.8, { d });
    }
    if (arr.length) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3)); dist.lines = new THREE.LineSegments(g, lineMat(dark ? "#9a88ff" : "#6a55d8", dark ? 0.75 : 0.6)); if (dark) dist.lines.material.blending = THREE.AdditiveBlending; dist.lines.frustumCulled = false; dist.lines.renderOrder = 2; scene.add(dist.lines); }
    applyCam(); invalidate();
  }
  const districtOf = uid => (dist.idx ? dist.idx.districts.find(d => (d.unis || []).includes(uid)) : null);
  function openDistrictView(d) {
    const r = Array.isArray(d.ring) ? d.ring : [], pts = []; for (let i = 0; i + 1 < r.length; i += 2) { const [x, z] = proj(r[i], r[i + 1]); pts.push([x, 0.1, z]); }
    if (!pts.length) return Promise.resolve();
    touch(); S.mode = "emirate"; S.em = EM_BY_NAME[d.emirate] ? d.emirate : S.em; S.uni = null; S.site = null; refreshMarks(); ui.render();
    return readyP.then(() => fly({ ...fitFrame(pts, 0.8, 0.2, 0.6), y: 0.05 }, 1500));
  }

  /* v7 part B: the close view. From city zoom inward a crisp vector map from OpenStreetMap lies over the dimmed ground picture:
     the urban outlines, secondary roads and runways of uae/fabric.js; from district zoom inward the real streets, buildings, green,
     water, rail and stops of the district files (uae/district/*.js). Each file loads only when the view comes near, is built in
     short slices into one merged mesh per kind (one draw call each, culled by three when off screen) and is dropped when far.
     Streets are ribbons of their real width that never get thinner than a pixel or two, so they stay crisp at every distance. */
  const VT = Object.fromEntries(Object.entries(dark ? {
    urban: "#141c44", green: "#105846", water: "#0d46b0", pitch: "#146a4e", park: "#2a2468",
    motorway: "#ffb84d", primary: "#b9803f", secondary: "#38a9dc", local: "#2a6fae", service: "#204f86", casing: "#050a1c", rail: "#b9adff",
    fabRoad: "#8f6a3c", runway: "#3d5494", bld: "#4e6cb0", stop: "#bfe9ff", stopEdge: "#050a1c",
  } : {
    urban: "#dcd6cf", green: "#a8d48e", water: "#7ccbe6", pitch: "#94cf86", park: "#e2dcd8",
    motorway: "#f0a238", primary: "#f6c770", secondary: "#ffffff", local: "#ffffff", service: "#f6f3ee", casing: "#a59cb6", rail: "#6a55a8",
    fabRoad: "#f4ecdc", runway: "#b8b2c4", bld: "#9fadd0", stop: "#3d56a8", stopEdge: "#ffffff",
  }).map(([k, v]) => [k, new THREE.Color(v)]));
  const RIB_VS = `attribute vec2 aN; attribute vec2 aT; attribute vec3 aW; attribute vec3 aColor; uniform float uPxK; varying vec3 vC; varying vec2 vFw;
void main(){ vec4 mv0 = modelViewMatrix * vec4(position, 1.0); float kpp = max(-mv0.z, 0.0001) * uPxK;
  float hw = max(aW.x, aW.y * kpp) + aW.z * kpp; vec3 p = position + vec3(aN.x, 0.0, aN.y) * hw + vec3(aT.x, 0.0, aT.y) * hw;
  vC = aColor; vFw = (modelMatrix * vec4(p, 1.0)).xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`;
  const RIB_FS = `uniform float uA; uniform vec4 uFb; varying vec3 vC; varying vec2 vFw; void main(){ gl_FragColor = vec4(vC, uA * (1.0 - smoothstep(0.7, 1.0, max(abs(vFw.x - uFb.x) / uFb.z, abs(vFw.y - uFb.y) / uFb.w))));
  #include <colorspace_fragment>
}`;
  const pxK = { value: 0.001 };
  const ribMat = () => new THREE.ShaderMaterial({ vertexShader: RIB_VS, fragmentShader: RIB_FS, uniforms: { uPxK: pxK, uA: { value: 0 }, uFb: { value: new THREE.Vector4(0, 0, 1e9, 1e9) } }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6 });
  const vec = {
    files: new Map(), busy: false, k: 0, bk: 0, urban: null, fabRib: null, marks: null, built: 0,
    matFill: new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4 }),
    matUrban: new THREE.MeshBasicMaterial({ color: VT.urban, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }),
    matRoad: ribMat(), matFab: ribMat(),
    matBld: new THREE.MeshLambertMaterial({ color: VT.bld, transparent: true, opacity: 0, side: THREE.DoubleSide }),
    matFlat: new THREE.MeshLambertMaterial({ color: VT.bld, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }), // v7 part C: footprints from city zoom
    matStop: new THREE.ShaderMaterial({ vertexShader: DOT_VS, fragmentShader: STOP_FS, uniforms: { uPx: { value: 1 } }, transparent: true, depthWrite: false, depthTest: false }),
  };
  /* v7 part C: every district file fades out over the outer 15 % of its width on each side (no hard square edge). One material per file and
     kind with its own box (uFb: centre x, z, half width, half depth, world km); the same program for all of them. */
  function fadeHook(sh) {
    sh.uniforms.uFb = this.userData.fb;
    sh.vertexShader = "varying vec2 vFw;\n" + sh.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\n  vFw = (modelMatrix * vec4(transformed, 1.0)).xz;");
    sh.fragmentShader = "uniform vec4 uFb; varying vec2 vFw;\n" + sh.fragmentShader.replace("#include <opaque_fragment>", "diffuseColor.a *= 1.0 - smoothstep(0.7, 1.0, max(abs(vFw.x - uFb.x) / uFb.z, abs(vFw.y - uFb.y) / uFb.w));\n#include <opaque_fragment>");
  }
  for (const m of [vec.matFill, vec.matBld, vec.matFlat]) { m.userData.fb = { value: new THREE.Vector4(0, 0, 1e9, 1e9) }; m.onBeforeCompile = fadeHook; }
  function fileMat(base, f) {
    const m = base.clone(), fb = new THREE.Vector4(f.x, f.z, Math.max(0.05, f.hw), Math.max(0.05, f.hd));
    if (m.isShaderMaterial) { m.uniforms.uPxK = pxK; m.uniforms.uFb = { value: fb }; } else { m.userData.fb = { value: fb }; m.onBeforeCompile = fadeHook; }
    return m;
  }
  // a ribbon builder: centre points duplicated, the vertex shader pushes them out to the real width (at least minPx pixels)
  function ribbons() {
    const P = [], N = [], T = [], Wd = [], Cl = [], I = []; let v = 0;
    return {
      add(pts, halfKm, minHalfPx, extraPx, c) { // pts: [x, y, z, ...] in world km
        for (let i = 3; i + 2 < pts.length; i += 3) {
          const ax = pts[i - 3], ay = pts[i - 2], az = pts[i - 1], bx = pts[i], by = pts[i + 1], bz = pts[i + 2];
          let dx = bx - ax, dz = bz - az; const l = Math.hypot(dx, dz); if (l < 1e-7) continue; dx /= l; dz /= l;
          const nx = -dz, nz = dx;
          P.push(ax, ay, az, ax, ay, az, bx, by, bz, bx, by, bz);
          N.push(nx, nz, -nx, -nz, nx, nz, -nx, -nz);
          T.push(-dx * 0.9, -dz * 0.9, -dx * 0.9, -dz * 0.9, dx * 0.9, dz * 0.9, dx * 0.9, dz * 0.9); // ends reach a little past the joint
          for (let k = 0; k < 4; k++) { Wd.push(halfKm, minHalfPx, extraPx); Cl.push(c.r, c.g, c.b); }
          I.push(v, v + 2, v + 1, v + 1, v + 2, v + 3); v += 4;
        }
      },
      geo() {
        if (!v) return null;
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("aN", new THREE.Float32BufferAttribute(N, 2)); g.setAttribute("aT", new THREE.Float32BufferAttribute(T, 2));
        g.setAttribute("aW", new THREE.Float32BufferAttribute(Wd, 3)); g.setAttribute("aColor", new THREE.Float32BufferAttribute(Cl, 3));
        g.setIndex(v > 65535 ? new THREE.Uint32BufferAttribute(I, 1) : new THREE.Uint16BufferAttribute(I, 1));
        g.computeBoundingSphere(); if (g.boundingSphere) g.boundingSphere.radius += 0.05; return g;
      },
      get n() { return v / 2; },
    };
  }
  const mkMesh = (g, mat, order) => { const m = new THREE.Mesh(g, mat); m.renderOrder = order; m.matrixAutoUpdate = false; m.visible = false; scene.add(m); return m; };
  const dropMesh = m => { if (!m) return; scene.remove(m); m.geometry.dispose(); if (m.userData.own) m.material.dispose(); };
  // flat filled rings ([x, z] world points), triangulated, one colour each
  function fillRing(pts, y, c, P, Cl) {
    let faces; try { faces = THREE.ShapeUtils.triangulateShape(pts, []); } catch (e) { return 0; }
    for (const f of faces) for (const k of f) { const q = pts[k]; P.push(q.x, y(q.x, q.y), q.y); Cl.push(c.r, c.g, c.b); }
    return faces.length;
  }
  // city zoom: the urban outlines, secondary roads and runways of uae/fabric.js
  async function addFabricVec(F) {
    const tick = slicer(6);
    const P = [], Cl = []; let i = 0;
    for (const r of Array.isArray(F.urban) ? F.urban : []) {
      if (!Array.isArray(r) || r.length < 6) continue;
      const pts = []; for (let k = 0; k + 1 < r.length; k += 2) { const [x, z] = proj(r[k], r[k + 1]); pts.push(new THREE.Vector2(x, z)); }
      fillRing(pts, (x, z) => H(x, z) + 0.0003, VT.urban, P, Cl);
      if ((++i & 15) === 0) { await tick(); if (!C || C.scene !== scene) return; }
    }
    if (P.length) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.computeBoundingSphere(); vec.urban = mkMesh(g, vec.matUrban, 1.6); }
    const R = ribbons();
    for (const [key, minPx, c] of [["secondary", 1.0, VT.fabRoad], ["runways", 1.6, VT.runway]]) for (const r of Array.isArray(F[key]) ? F[key] : []) {
      const p = r && r.p; if (!Array.isArray(p) || p.length < 4) continue;
      const pts = []; for (let k = 0; k + 1 < p.length; k += 2) { const [x, z] = proj(p[k], p[k + 1]); pts.push(x, H(x, z) + 0.0006, z); }
      R.add(pts, 0, minPx, 0, c); if ((++i & 63) === 0) { await tick(); if (!C || C.scene !== scene) return; }
    }
    const g = R.geo(); if (g) vec.fabRib = mkMesh(g, vec.matFab, 1.8);
    vecFade(); invalidate();
  }
  const fileId = f => String(f || "").split("/").pop().replace(/\.js.*$/, "");
  function vecCands() {
    const DI = dist.idx; if (!DI) return [];
    if (!vec.cands) vec.cands = [...(DI.districts || []), ...(DI.around || [])].filter(e => e && e.file && e.centre && isFinite(e.centre.lat) && isFinite(e.centre.lon) && e.size).map(e => {
      const [x, z] = proj(+e.centre.lon, +e.centre.lat); return { id: fileId(e.file), file: e.file, x, z, hw: (+e.size.w || 1000) / 2000, hd: (+e.size.d || 1000) / 2000, label: e.label };
    });
    return vec.cands;
  }
  // which files the view needs: near enough, and the view close enough
  async function loadVec() {
    if (vec.busy) { vec.again = true; return; }
    if (!dist.idx) return; // streets load at every quality step (they are cheap); only the buildings follow the skyline switch
    { let gone = false; for (const f of [...vec.files.values()]) if (!f.dead && Math.hypot(f.x - view.x, f.z - view.z) > 150) { dropVecFile(f); vec.files.delete(f.id); gone = true; } if (gone) { towerMask(); invalidate(); } } // far away: free the memory
    const d = view.dist; if (d > VEC_LOAD) return;
    const reach = d * 1.1 + 0.5;
    const want = vecCands().filter(c => Math.abs(c.x - view.x) < c.hw + reach && Math.abs(c.z - view.z) < c.hd + reach)
      .sort((a, b) => Math.hypot(a.x - view.x, a.z - view.z) - Math.hypot(b.x - view.x, b.z - view.z)).slice(0, 6);
    if (!want.some(c => !vec.files.has(c.id))) return;
    vec.busy = true;
    try {
      for (const c of want) {
        if (vec.files.has(c.id)) continue;
        const ok = await loadDistrictFile(c.id, c.file); if (!C || C.scene !== scene) return;
        const obj = ok && window.TRY_UAE_DISTRICT[c.id];
        if (!obj || !obj.ctx || !obj.centre) { vec.files.set(c.id, { id: c.id, dead: true }); continue; }
        await whenIdle(); if (!C || C.scene !== scene) return;
        const f = await buildVecFile(c, obj); if (!C || C.scene !== scene) { if (f) dropVecFile(f); return; }
        try { delete window.TRY_UAE_DISTRICT[c.id]; DIST_LOAD[c.id] = null; delete DIST_LOAD[c.id]; } catch (_) { /* kept */ } // the geometry holds it now
        if (f) { vec.files.set(c.id, f); vec.built++; towerMask(); vecFade(); invalidate(); }
        if (view.dist > VEC_LOAD) break;
      }
      // keep at most 8 files: drop the farthest
      const live = [...vec.files.values()].filter(f => !f.dead);
      if (live.length > 8) for (const f of live.sort((a, b) => Math.hypot(b.x - view.x, b.z - view.z) - Math.hypot(a.x - view.x, a.z - view.z)).slice(0, live.length - 8)) { dropVecFile(f); vec.files.delete(f.id); towerMask(); }
    } finally { vec.busy = false; if (vec.again) { vec.again = false; setTimeout(() => whenIdle().then(nearbyWork), 60); } }
  }
  function dropVecFile(f) {
    for (const m of [f.fill, f.road, f.bld, f.flat, f.stops]) dropMesh(m);
    for (const l of f.labs || []) { hideLab(l); l.el.remove(); const i = labs.indexOf(l); if (i >= 0) labs.splice(i, 1); }
  }
  /* what a stop is, from the district file's kind (tram: railway=tram_stop; metro: a railway station). Two stations the files call
     "metro" are tagged otherwise on OpenStreetMap (checked in research/uae/district/raw): Palm Gateway is station=monorail (Palm
     Monorail), the Masdar PRT stations are station=light_rail (the Personal Rapid Transit). */
  const STOP_AS = { "Palm Gateway": "Monorail", "PRT Line": "PRT", "Masdar PRT Station Car Park": "PRT" };
  const stopKind = s => STOP_AS[s.n] || (s.k === "tram" ? "Tram" : "Metro");
  const ROAD_ORDER = { service: 0, local: 1, secondary: 2, primary: 3, motorway: 4 };
  const ROAD_PX = { service: 0.45, local: 0.6, secondary: 0.85, primary: 1.05, motorway: 1.3 };
  async function buildVecFile(c, o) {
    const tick = slicer(6), alive = () => C && C.scene === scene;
    const latC = +o.centre.lat, lonC = +o.centre.lon, [cx, cz] = proj(lonC, latC), q = +o.q || 0.5;
    const kx = KX / (111.32 * Math.cos(latC * PI / 180)) / 1000 * q, kz = KZ / 111.132 / 1000 * q;
    const dec = p => { const out = []; let x = 0, z = 0; for (let i = 0; i + 1 < p.length; i += 2) { x += p[i]; z += p[i + 1]; out.push(cx + x * kx, cz + z * kz); } return out; };
    const X = o.ctx, f = { id: c.id, x: c.x, z: c.z, hw: c.hw, hd: c.hd, labs: [], nb: 0, nr: 0 };
    let n = 0;
    // fills: green first, then parking, pitches, water (later ones lie on top)
    { const P = [], Cl = [];
      for (const [key, col] of [["green", VT.green], ["parking", VT.park], ["pitches", VT.pitch], ["water", VT.water]]) for (const r of Array.isArray(X[key]) ? X[key] : []) {
        if (!r || !Array.isArray(r.p) || r.p.length < 6) continue;
        const w = dec(r.p), pts = []; for (let i = 0; i + 1 < w.length; i += 2) pts.push(new THREE.Vector2(w[i], w[i + 1]));
        if (pts.length > 3 && pts[0].distanceTo(pts[pts.length - 1]) < 1e-7) pts.pop();
        if (pts.length >= 3) fillRing(pts, (x, z) => H(x, z) + 0.0004, col, P, Cl);
        if ((++n & 31) === 0) { await tick(); if (!alive()) return null; }
      }
      if (P.length) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(Cl, 3)); g.computeBoundingSphere(); f.fill = mkMesh(g, fileMat(vec.matFill, f), 1.7); f.fill.userData.own = true; } }
    // streets: casings under every street of local class and up, then the streets from the smallest to the largest, then rail
    { const R = ribbons(), roads = (Array.isArray(X.roads) ? X.roads : []).filter(r => r && Array.isArray(r.p) && r.p.length >= 4).map(r => {
        const w = dec(r.p), pts = []; for (let i = 0; i + 1 < w.length; i += 2) pts.push(w[i], H(w[i], w[i + 1]) + 0.0007, w[i + 1]);
        return { pts, c: ROAD_ORDER[r.c] != null ? r.c : "local", w: clamp(+r.w || 6, 2, 60) / 2000 };
      }).sort((a, b) => ROAD_ORDER[a.c] - ROAD_ORDER[b.c]);
      for (const r of roads) { if (r.c !== "service") R.add(r.pts, r.w, ROAD_PX[r.c], 0.75, VT.casing); if ((++n & 127) === 0) { await tick(); if (!alive()) return null; } }
      for (const r of roads) { R.add(r.pts, r.w, ROAD_PX[r.c], 0, VT[r.c]); if ((++n & 127) === 0) { await tick(); if (!alive()) return null; } }
      for (const r of Array.isArray(X.rail) ? X.rail : []) { if (!r || !Array.isArray(r.p) || r.p.length < 4) continue; const w = dec(r.p), pts = []; for (let i = 0; i + 1 < w.length; i += 2) pts.push(w[i], H(w[i], w[i + 1]) + 0.0009, w[i + 1]); R.add(pts, 0.0015, 0.7, 0, VT.rail); }
      f.nr = roads.length; const g = R.geo(); if (g) { f.road = mkMesh(g, fileMat(vec.matRoad, f), 1.9); f.road.userData.own = true; } }
    await tick(); if (!alive()) return null;
    // buildings: real outlines, height from OSM height or levels where the file has them, else a plain 6 m block (simplified models)
    // and the same outlines flat on the ground (roofs only, a third of the triangles) for city zoom, where walls are under a pixel
    { const P = [], Nn = [], FP = [];
      for (const b of Array.isArray(X.b) ? X.b : []) {
        if (!b || !Array.isArray(b.p) || b.p.length < 6) continue;
        const w = dec(b.p), pts = []; for (let i = 0; i + 1 < w.length; i += 2) pts.push(new THREE.Vector2(w[i], w[i + 1]));
        if (pts.length > 3 && pts[0].distanceTo(pts[pts.length - 1]) < 1e-7) pts.pop(); if (pts.length < 3) continue;
        const hm = num(b.hm), lv = num(b.l), ht = (hm > 0 ? hm : lv > 0 ? lv * 3.4 : 6) / 1000, y0 = H(pts[0].x, pts[0].y) + 0.0002, top = y0 + ht;
        let faces; try { faces = THREE.ShapeUtils.triangulateShape(pts, []); } catch (e) { continue; }
        for (const fc of faces) { const a = pts[fc[0]], b2 = pts[fc[1]], c2 = pts[fc[2]], up = (b2.y - a.y) * (c2.x - a.x) - (b2.x - a.x) * (c2.y - a.y) > 0; for (const qq of up ? [a, b2, c2] : [a, c2, b2]) { P.push(qq.x, top, qq.y); Nn.push(0, 1, 0); FP.push(qq.x, y0 + 0.0003, qq.y); } }
        for (let i = 0; i < pts.length; i++) {
          const a = pts[i], bb = pts[(i + 1) % pts.length], dx = bb.x - a.x, dz = bb.y - a.y, l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l; // the face normal of the winding below (the material is two-sided)
          P.push(a.x, y0, a.y, bb.x, y0, bb.y, bb.x, top, bb.y, a.x, y0, a.y, bb.x, top, bb.y, a.x, top, a.y);
          for (let k = 0; k < 6; k++) Nn.push(nx, 0, nz);
        }
        f.nb++; if ((++n & 63) === 0) { await tick(); if (!alive()) return null; }
      }
      if (P.length) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(Nn, 3)); g.computeBoundingSphere(); f.bld = mkMesh(g, fileMat(vec.matBld, f), 2.2); f.bld.userData.own = true; f.bt = P.length / 9; }
      if (FP.length) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(FP, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(new Float32Array(FP.length).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.computeBoundingSphere(); f.flat = mkMesh(g, fileMat(vec.matFlat, f), 1.75); f.flat.userData.own = true; } }
    // stops: a dot for every bus stop, a larger one and the name for metro and tram stations
    { const S2 = Array.isArray(X.stops) ? X.stops.filter(s => s && Array.isArray(s.at)) : [];
      if (S2.length) {
        const pos = [], ca = [], ea = [], sz = [];
        for (const s of S2) {
          const x = cx + s.at[0] * kx / q, z = cz + s.at[1] * kz / q, big = s.k !== "bus";
          pos.push(x, H(x, z) + 0.003, z); ca.push(VT.stop.r, VT.stop.g, VT.stop.b); ea.push(VT.stopEdge.r, VT.stopEdge.g, VT.stopEdge.b); sz.push(big ? 9 : 5);
          if (big && s.n) { const l = addLab(h("span", { class: "uae-lab uae-stop", title: `${stopKind(s)} stop` }, h("i", {}), h("small", {}, stopKind(s)), String(s.n)), new THREE.Vector3(x, H(x, z) + 0.003, z), "stop", 3); f.labs.push(l); }
        }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aColor", new THREE.Float32BufferAttribute(ca, 3)); g.setAttribute("aEdge", new THREE.Float32BufferAttribute(ea, 3)); g.setAttribute("aSize", new THREE.Float32BufferAttribute(sz, 1)); g.computeBoundingSphere();
        f.stops = new THREE.Points(g, vec.matStop); f.stops.renderOrder = 5; f.stops.visible = false; scene.add(f.stops);
      } }
    return f;
  }
  // the skyline boxes of uae/fabric.js step aside where a district file draws its own real buildings
  function towerMask() {
    if (!fab.towers || !fab.T) return;
    const show = vec.bk > 0.01, boxes = show ? [...vec.files.values()].filter(f => !f.dead && f.bld) : [];
    const key = boxes.map(f => f.id).join(",") + "|" + coast.n; if (key === fab.maskKey) return; fab.maskKey = key;
    if (fab.wetN !== coast.n) { fab.wetN = coast.n; for (const t of fab.T) t.wet = coastWet(t.x, t.z); } // v7 part C: none on the water of the detailed coast
    const m4 = new THREE.Matrix4(), zero = new THREE.Matrix4().makeScale(0, 0, 0);
    fab.T.forEach((t, i) => { const inside = boxes.some(f => Math.abs(t.x - f.x) < f.hw * 0.9 && Math.abs(t.z - f.z) < f.hd * 0.9); /* the faded rim keeps its towers */ fab.towers.setMatrixAt(i, inside || t.wet ? zero : (m4.copy(t.m), m4)); });
    fab.towers.instanceMatrix.needsUpdate = true;
  }
  /* v7 part C: the detailed coast (uae/coast.js, OpenStreetMap natural=coastline at about 6 m, built by dev/build-coast.mjs).
     For the coastal boxes it has (Dubai to Ajman, Abu Dhabi, and since the v7 polish Umm Al Quwain, Ras Al Khaimah, the east coast from
     Fujairah to Khor Fakkan and Al Dhanna), the simplified outline steps aside inside the box and this land
     draws instead, so the Palm, the Marina, the Creek and the islands keep their real shape. Built once per box, in slices. */
  const coast = { data: null, busy: false, boxes: [], n: 0 };
  const COAST_D = 150, COAST_MAX = 3; // v7 polish: six boxes in the file (Ras Al Khaimah, Umm Al Quwain, the east coast, Al Dhanna too); at most three built at once, the farthest dropped
  const boxGap = (B, lon, lat) => { const [w, s, e, n] = B.box; return Math.hypot(Math.max(w - lon, 0, lon - e), Math.max(s - lat, 0, lat - n)); };
  async function coastWork() {
    if (coast.busy || view.dist > COAST_D) return;
    coast.busy = true;
    try {
      if (!coast.data) { coast.data = await loadCoast(); if (!coast.data || !C || C.scene !== scene) return; }
      const [lon, lat] = unproj(view.x, view.z), m = 0.25 + view.dist / 220;
      const want = coast.data.boxes.filter(B => B && Array.isArray(B.box) && Array.isArray(B.rings) && boxGap(B, lon, lat) < m).sort((a, b) => boxGap(a, lon, lat) - boxGap(b, lon, lat)).slice(0, COAST_MAX);
      for (const B of want) {
        if (coast.boxes.some(x => x.id === B.id)) continue;
        if (coast.boxes.length >= COAST_MAX) { // make room: drop the farthest box the view does not need now
          const old = coast.boxes.filter(x => !want.some(w2 => w2.id === x.id)).sort((a, b) => boxGap(b, lon, lat) - boxGap(a, lon, lat))[0];
          if (!old) break; dropCoast(old);
        }
        await whenIdle(); if (!C || C.scene !== scene) return;
        const slot = COAST_SLOTS().find(sl => !coast.boxes.some(x => x.slot === sl)); if (!slot) break;
        const cb = await buildCoast(B, slot); if (!C || C.scene !== scene) return;
        if (cb) { coast.boxes.push(cb); coast.n++; towerMask(); invalidate(); }
      }
    } finally { coast.busy = false; }
  }
  const COAST_SLOTS = () => [shared.uDet0, shared.uDet1, shared.uDet2];
  function dropCoast(b) {
    const i = coast.boxes.indexOf(b); if (i >= 0) coast.boxes.splice(i, 1);
    scene.remove(b.mesh); scene.remove(b.sq); b.mesh.geometry.dispose(); b.mesh.material.dispose(); b.sq.geometry.dispose(); b.tEm.dispose(); // (the sea material is shared)
    b.slot.value.set(0, 0, -1, -1); coast.n++; towerMask(); invalidate();
  }
  async function buildCoast(B, slot) {
    const tick = slicer(6), alive = () => C && C.scene === scene, [w, s, e, n] = B.box;
    const rings = [];
    for (const D of B.rings) { if (!Array.isArray(D) || D.length < 6) continue; const a = new Float64Array(D.length); let x = 0, y = 0; for (let i = 0; i + 1 < D.length; i += 2) { x += D[i]; y += D[i + 1]; a[i] = w + x * 1e-5; a[i + 1] = s + y * 1e-5; } rings.push(mkRing(a)); }
    if (!rings.length) return null;
    // the land, triangulated shape by shape (the biggest is a few thousand points: a few ms each)
    const pos = [], idx = [], em = []; let base = 0;
    for (const sh of nestRings(rings)) {
      triangulate([sh.outer, ...sh.holes], (pts, faces) => { for (const v of pts) { pos.push(v.x, 0, v.y); em.push(0); } for (const f of faces) idx.push(base + f[0], base + f[2], base + f[1]); base += pts.length; });
      await tick(); if (!alive()) return null;
    }
    if (!idx.length) return null;
    // the emirate of each spot: the simplified emirates painted into a small id picture, the sea around grown from the nearest land
    const [x0, z0] = proj(w, n), [x1, z1] = proj(e, s), EW = 256, EH = Math.max(16, Math.round(EW * (z1 - z0) / (x1 - x0)));
    const cv = mkCanvas(EW, EH), g = cv.getContext("2d", { willReadFrequently: true }), P = painter(g, EW, EH, { x0, z0, sx: x1 - x0, sz: z1 - z0 });
    g.fillStyle = "#000"; g.fillRect(0, 0, EW, EH); for (const em2 of G.ems) { g.fillStyle = `rgb(${em2.id * 30},0,0)`; P.rings(em2.rings); g.fill("evenodd"); }
    const px = g.getImageData(0, 0, EW, EH).data, ids = new Uint8Array(EW * EH);
    for (let i = 0; i < ids.length; i++) { const v = px[i * 4], k = Math.round(v / 30); ids[i] = k >= 1 && k <= 7 && Math.abs(v - k * 30) < 6 ? k : 0; } // edge pixels blended with the sea: no claim
    let front = []; for (let i = 0; i < ids.length; i++) if (ids[i]) front.push(i);
    while (front.length) { const nx = []; for (const i of front) { const x = i % EW, y = (i / EW) | 0; for (const j of [x > 0 ? i - 1 : -1, x < EW - 1 ? i + 1 : -1, y > 0 ? i - EW : -1, y < EH - 1 ? i + EW : -1]) if (j >= 0 && !ids[j]) { ids[j] = ids[i]; nx.push(j); } } front = nx; }
    const tex = new Uint8Array(EW * EH * 4); for (let i = 0; i < ids.length; i++) tex[i * 4] = ids[i] * 30;
    const tEm = new THREE.DataTexture(tex, EW, EH); tEm.magFilter = tEm.minFilter = THREE.NearestFilter; tEm.generateMipmaps = false; tEm.flipY = false; tEm.colorSpace = THREE.NoColorSpace; tEm.needsUpdate = true;
    await tick(); if (!alive()) return null;
    // where the towers of uae/fabric.js may stand: a land mask at about 60 m (a tower on clear water is an outline error)
    const MW = Math.min(1400, Math.round((x1 - x0) / 0.06)), MH = Math.round(MW * (z1 - z0) / (x1 - x0));
    const mc = mkCanvas(MW, MH), mg = mc.getContext("2d", { willReadFrequently: true }), MP = painter(mg, MW, MH, { x0, z0, sx: x1 - x0, sz: z1 - z0 });
    mg.fillStyle = "#000"; mg.fillRect(0, 0, MW, MH); mg.fillStyle = "#fff"; MP.rings(rings); mg.fill("evenodd");
    const md = mg.getImageData(0, 0, MW, MH).data, mask = new Uint8Array(MW * MH); for (let i = 0; i < mask.length; i++) mask[i] = md[i * 4] > 8 ? 1 : 0;
    const onLand = (x, z) => { const i = Math.floor((x - x0) / (x1 - x0) * MW), j = Math.floor((z - z0) / (z1 - z0) * MH); if (i < 0 || j < 0 || i >= MW || j >= MH) return true; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const ii = i + di, jj = j + dj; if (ii >= 0 && jj >= 0 && ii < MW && jj < MH && mask[jj * MW + ii]) return true; } return false; };
    await tick(); if (!alive()) return null;
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("aEm", new THREE.Float32BufferAttribute(em, 1));
    geo.setIndex(pos.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(idx, 1) : new THREE.Uint16BufferAttribute(idx, 1)); geo.computeBoundingSphere();
    const mat = landMat(0, 1); mat.uniforms.tEm = { value: tEm }; mat.uniforms.uEmBox = { value: new THREE.Vector4(w, s, e, n) };
    const mesh = new THREE.Mesh(geo, mat); mesh.renderOrder = -0.5; mesh.matrixAutoUpdate = false; scene.add(mesh);
    // the sea of the box, just above the simplified land and below the detailed one; both are drawn before the simplified land,
    // so its pixels in the box fail the depth test before any shading (no discard: that would cost the early depth test everywhere)
    const sq = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-PI / 2), sea.material); sq.position.set((x0 + x1) / 2, -0.003, (z0 + z1) / 2); sq.renderOrder = -0.6; sq.updateMatrix(); sq.matrixAutoUpdate = false; scene.add(sq);
    slot.value.set(Math.min(x0, x1), Math.min(z0, z1), Math.max(x0, x1), Math.max(z0, z1)); // the sea shader keeps the simplified shore out of the box
    return { id: B.id, box: B.box, mesh, sq, tEm, x0, z0, x1, z1, onLand, slot };
  }
  const coastWet = (x, z) => { for (const b of coast.boxes) if (x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1) return !b.onLand(x, z); return false; };
  const VEC_LOAD = 30, VEC_FAR = 32, VEC_NEAR = 20, BLD_FAR = 12, BLD_NEAR = 8, FLAT_FAR = 27, FLAT_NEAR = 22, STOP_D = 6; // v7 part C: streets and flat building outlines from city zoom (22 km) inward, in Abu Dhabi as in Dubai; 3D blocks from 12 km
  function vecProbe() { // one hidden triangle per material, so its shader compiles before the first close view
    if (vec.probe) return vec.probe;
    const g = new THREE.BufferGeometry(), z3 = [0, -50, 0, 0.001, -50, 0, 0, -50, 0.001];
    g.setAttribute("position", new THREE.Float32BufferAttribute(z3, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute([1, 1, 1, 1, 1, 1, 1, 1, 1], 3)); g.setAttribute("aColor", new THREE.Float32BufferAttribute([1, 1, 1, 1, 1, 1, 1, 1, 1], 3)); g.setAttribute("aEdge", new THREE.Float32BufferAttribute([1, 1, 1, 1, 1, 1, 1, 1, 1], 3));
    g.setAttribute("aN", new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 2)); g.setAttribute("aT", new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 2)); g.setAttribute("aW", new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3)); g.setAttribute("aSize", new THREE.Float32BufferAttribute([1, 1, 1], 1));
    const pts = new THREE.Points(g, vec.matStop); pts.visible = false; pts.frustumCulled = false; scene.add(pts);
    vec.probe = [mkMesh(g, vec.matFill, 1.7), mkMesh(g, vec.matBld, 2.2), mkMesh(g, vec.matFlat, 1.75), mkMesh(g, vec.matRoad, 1.9), mkMesh(g, vec.matUrban, 1.6), mkMesh(g, fp.mat, 3), mkMesh(g, fp.fmat, 2.5), pts]; if (!g.attributes.aS) g.setAttribute("aS", new THREE.Float32BufferAttribute([0, 0, 0], 1)); vec.probe.splice(6, 0, mkMesh(g, fp.lmat, 4)); // v7 speed: fp.mat too (its first link took 1.5 s on the Intel chip, mid-flight)
    for (const m of vec.probe) m.frustumCulled = false;
    return vec.probe;
  }
  function vecFade() {
    const d = view.dist;
    pxK.value = 2 * Math.tan(camera.fov * PI / 360) / Math.max(1, Hh);
    dots.position.y = Math.min(0.4, Math.max(0.003, d * 0.0015)) - 0.4; // v7 polish: close up the dot sits on its pin, not 400 m above it (a second bright dot)
    const kc = 1 - sstep(60, 150, d); // city zoom
    vec.k = 1 - sstep(VEC_NEAR, VEC_FAR, d); vec.bk = 1 - sstep(BLD_NEAR, BLD_FAR, d); vec.fk = (1 - sstep(FLAT_NEAR, FLAT_FAR, d)) * (1 - vec.bk) * 0.85;
    // the ground dims only where the vector map has something to show (near universities and district files), never in empty sand
    let eC = 1e9; for (const s2 of SITES) eC = Math.min(eC, Math.hypot(s2.x - view.x, s2.z - view.z));
    let eD = 1e9; for (const c of vecCands()) eD = Math.min(eD, Math.max(0, Math.abs(c.x - view.x) - c.hw, Math.abs(c.z - view.z) - c.hd));
    const covC = 1 - sstep(12, 35, eC), covD = 1 - sstep(d * 0.6, d * 1.6 + 0.5, eD);
    landU.uVec.value = Math.max(kc * 0.75 * covC, vec.k * covD); landU.uNightK.value = sstep(70, 260, d);
    vec.matUrban.opacity = kc * (1 - vec.k * 0.5) * (dark ? 0.85 : 0.7); if (vec.urban) vec.urban.visible = vec.matUrban.opacity > 0.01;
    vec.matFab.uniforms.uA.value = (1 - sstep(70, 130, d)) * (dark ? 0.9 : 1); if (vec.fabRib) vec.fabRib.visible = vec.matFab.uniforms.uA.value > 0.01 && fab.on;
    vec.matFill.opacity = vec.k * 0.92; vec.matRoad.uniforms.uA.value = vec.k; vec.matBld.opacity = vec.bk;
    for (const f of vec.files.values()) {
      if (f.dead) continue;
      if (f.fill) { f.fill.visible = vec.k > 0.01; f.fill.material.opacity = vec.matFill.opacity; } if (f.road) { f.road.visible = vec.k > 0.01; f.road.material.uniforms.uA.value = vec.k; } if (f.bld) f.bld.material.opacity = vec.matBld.opacity; if (f.flat) { f.flat.material.opacity = vec.fk; f.flat.visible = vec.fk > 0.01 && fab.on; }
      if (f.bld) f.bld.visible = vec.bk > 0.01 && fab.on; if (f.stops) f.stops.visible = d < STOP_D;
    }
    towerMask();
  }

  /* Optional layer: ground pictures from uae/img/index.js (contract 4a). Level 0 after the first picture; one sharper picture
     (level 1 for an emirate, level 2 for a city) for wherever the view rests. At most one picture is uploaded per frame. */
  const blankTex = new THREE.DataTexture(new Uint8Array(4), 1, 1); blankTex.needsUpdate = true;
  const img = { idx: null, tex: [null, null, null, null], tile: [null, null, null, null], busy: false };
  landU.tD0 = { value: blankTex }; landU.tN0 = { value: blankTex }; landU.tD1 = { value: blankTex }; landU.tN1 = { value: blankTex };
  landU.uB0 = { value: new THREE.Vector4(0, 0, 1, 1) }; landU.uB1 = { value: new THREE.Vector4(0, 0, 1, 1) }; landU.uImg = { value: new THREE.Vector4(0, 0, 0, 0) }; landU.uTint = { value: dark ? 0.9 : 0.5 }; // v7 space look: the dark ground keeps the picture's light but takes the navy hue
  for (const m of [matUAE, matNb, matRelief]) for (const k of ["tD0", "tN0", "tD1", "tN1", "uB0", "uB1", "uImg", "uTint"]) m.uniforms[k] = landU[k];
  const SLOT = ["tD0", "tN0", "tD1", "tN1"];
  async function imgTex(t) {
    if (!t || !t.file || !t.id || !Array.isArray(t.box) || t.box.length !== 4) return null;
    if (Array.isArray(t.px) && Math.max(+t.px[0] || 0, +t.px[1] || 0) > 2048) return null;
    await loadScript(String(t.file).replace(/^\.?\/?/, "") + "?v=7");
    const uri = window.TRY_UAE_IMG && window.TRY_UAE_IMG[t.id]; if (typeof uri !== "string" || !/^data:image\/(webp|png|jpeg)/.test(uri)) return null;
    const im = new Image(); im.src = uri;
    try { await im.decode(); } catch (e) { return null; } finally { try { delete window.TRY_UAE_IMG[t.id]; } catch (_) { /* gone */ } }
    let src = im; const half = phone || qlvl >= PRS.length; // phones and the low steps: half size
    // v7 part B: decoded off the main thread into an ImageBitmap, which uploads far faster than an <img> (a 2048 px picture was a 45 ms frame)
    try { if (window.createImageBitmap) src = await createImageBitmap(im, half ? { resizeWidth: Math.max(1, im.naturalWidth >> 1), resizeHeight: Math.max(1, im.naturalHeight >> 1), resizeQuality: "medium" } : {}); } catch (_) { src = im; }
    if (src === im && half) { const cv = mkCanvas(Math.max(1, im.naturalWidth >> 1), Math.max(1, im.naturalHeight >> 1)); cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height); src = cv; }
    const tex = new THREE.Texture(src); tex.colorSpace = t.layer === "day" ? THREE.SRGBColorSpace : THREE.NoColorSpace; tex.flipY = false; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; tex.anisotropy = 4; tex.needsUpdate = true; // row 0 is north
    tex.userData.mb = (src.width || src.naturalWidth) * (src.height || src.naturalHeight) * 4 * 1.33 / 1048576;
    return tex;
  }
  const nextFrame = () => new Promise(r => requestAnimationFrame(() => r()));
  function imgSet(slot, t, tex) {
    if (tex) try { renderer.initTexture(tex); } catch (_) { /* uploaded on first use */ } // upload now, in its own task, not inside a frame
    const old = img.tex[slot]; img.tex[slot] = tex; img.tile[slot] = tex ? t : null;
    landU[SLOT[slot]].value = tex || blankTex; landU.uImg.value.setComponent(slot, tex ? 1 : 0);
    if (tex) (slot < 2 ? landU.uB0 : landU.uB1).value.set(t.box[0], t.box[1], t.box[2], t.box[3]);
    if (old && old !== tex) old.dispose();
    imgCredits(); invalidate();
  }
  function imgCredits() {
    const layers = new Set(img.tile.filter(Boolean).map(t => t.layer)), list = (img.idx && Array.isArray(img.idx.credits) ? img.idx.credits : []).filter(c => c && c.text && layers.has(c.layer));
    imgText.replaceChildren(...list.flatMap((c, i) => [i ? " " : "", /^https:\/\//.test(c.url || "") ? h("a", { href: c.url, target: "_blank", rel: "noopener" }, c.text) : c.text]));
    imgCredit.hidden = !list.length;
  }
  const imgPick = (layer, level, lon, lat) => (img.idx ? img.idx.tiles.filter(t => t && t.layer === layer && t.level === level && Array.isArray(t.box) && lon >= t.box[0] && lon <= t.box[2] && lat >= t.box[1] && lat <= t.box[3]).sort((a, b) => (a.mpp || 1e9) - (b.mpp || 1e9))[0] || null : null);
  async function imgLevel0(I) {
    if (!I || img.idx) return; img.idx = I;
    for (const [slot, layer] of [[0, "day"], [1, "night"]]) {
      if (layer === "night" && !dark) continue;
      const t = I.tiles.find(x => x && x.layer === layer && x.level === 0); if (!t) continue;
      const tex = await imgTex(t); if (!C || C.scene !== scene) { if (tex) tex.dispose(); return; }
      if (tex) { await whenIdle(); imgSet(slot, t, tex); await nextFrame(); await nextFrame(); }
    }
  }
  async function imgDetail() { // the sharper picture for wherever the view rests
    if (!img.idx || img.busy || qlvl >= QMAX) return;
    const d = view.dist, level = d < 260 ? 1 : 0; if (!level) return; // v7 part B: level 1 at most; close in, the vector map takes over
    const [lon, lat] = unproj(view.x, view.z);
    const day = imgPick("day", level, lon, lat);
    if (!day || (img.tile[2] && img.tile[2].id === day.id)) return;
    img.busy = true;
    try {
      const td = await imgTex(day); if (!C || C.scene !== scene) { if (td) td.dispose(); return; }
      if (td) { await whenIdle(); imgSet(2, day, td); await nextFrame(); }
      if (dark) { const night = img.idx.tiles.find(t => t && t.layer === "night" && t.level === day.level && JSON.stringify(t.box) === JSON.stringify(day.box)); const tn = night ? await imgTex(night) : null; if (tn && C && C.scene === scene) { await whenIdle(); imgSet(3, night, tn); } else if (!night && img.tex[3]) imgSet(3, null, null); }
    } finally { img.busy = false; }
  }
  function nearbyWork() { if (!C || C.scene !== scene || paused) return; coastWork(); loadFootprints(); loadVec(); imgDetail(); }

  // pins, dots, beams, label states
  const litSite = s => !!(S.lit && S.lit.has(s.u.id));
  function refreshMarks() {
    root.dataset.view = S.mode || "country";
    const ca = dotG.attributes.aColor, ea = dotG.attributes.aEdge, sa = dotG.attributes.aSize;
    AG.forEach((g, i) => {
      const lit = g.sites.some(litSite), c = lit ? PAL.lit : PAL.dot, e = lit ? PAL.litEdge : PAL.dotEdge;
      ca.setXYZ(i, c.r, c.g, c.b); ea.setXYZ(i, e.r, e.g, e.b); sa.setX(i, lit ? 14 : S.lit ? 6 : 9);
      const pn = pinOf[g.i]; if (pn) { const on = g.sites.some(s => s.id === S.site || s.id === S.hoverUni || s.id === S.kbdUni); pn.el.classList.toggle("uae-on", on); pn.el.classList.toggle("uae-litlab", lit); pn.el.classList.toggle("uae-dimlab", !!S.lit && !lit); }
    });
    ca.needsUpdate = ea.needsUpdate = sa.needsUpdate = true;
    const m4 = new THREE.Matrix4(), bc = PAL.lit; let n = 0;
    if (S.lit) for (const g of AG) {
      if (!g.sites.some(litSite)) continue;
      const close = S.mode !== "country", rr = close ? 0.03 : 0.9, hh = close ? Math.max(0.3, view.dist * 0.06) : 34;
      m4.compose(new THREE.Vector3(g.x, g.y, g.z), new THREE.Quaternion(), new THREE.Vector3(rr, hh, rr)); beams.setMatrixAt(n, m4);
      beamGeo.attributes.aColor.setXYZ(n, bc.r, bc.g, bc.b);
      const rs = close ? 0.5 : 7; m4.compose(new THREE.Vector3(g.x, g.y + 0.003, g.z), new THREE.Quaternion(), new THREE.Vector3(rs, 1, rs)); rings.setMatrixAt(n, m4);
      n++;
    }
    beams.count = rings.count = n; beams.instanceMatrix.needsUpdate = rings.instanceMatrix.needsUpdate = true; beamGeo.attributes.aColor.needsUpdate = true;
    landU.uSelId.value = S.em && S.mode !== "country" ? EM_BY_NAME[S.em]?.id || 0 : 0;
    landU.uHoverId.value = S.mode === "country" ? S.hoverEm : 0;
    for (const l of labs) {
      if (l.kind === "uni") { const lit = litSite(l.s); l.el.classList.toggle("uae-on", S.site === l.s.id || S.hoverUni === l.s.id || S.kbdUni === l.s.id); l.el.classList.toggle("uae-litlab", lit); l.el.classList.toggle("uae-dimlab", !!(S.lit && !lit)); }
      if (l.kind === "em") l.el.classList.toggle("uae-on", S.hoverEm === l.em.id || S.kbdEm === l.em.id);
    }
    layer.classList.toggle("uae-lighting", !!S.lit);
    const su = S.uni ? D.unis.find(u => u.id === S.uni) : null;
    obst.dirty = true;
    crumb.replaceChildren(...[h("button", { type: "button", onclick: () => goHome() }, "UAE"), S.em ? h("button", { type: "button", onclick: () => openEmirate(S.em) }, S.em) : null, su ? h("span", {}, su.name) : null].filter(Boolean));
    fpColour();
    dirtyLabels = true; invalidate();
  }
  function setHoverEm(id) { if (S.hoverEm === id) return; S.hoverEm = id; refreshMarks(); }
  function setHoverUni(id) { if (S.hoverUni === id) return; S.hoverUni = id; refreshMarks(); }

  // navigation (every move waits for the first picture)
  const touch = () => { lastInput = performance.now(); };
  function goHome(ms = 1500) {
    touch(); S.mode = "country"; S.em = null; S.uni = null; S.site = null; S.area = -1; S.kbdUni = null; refreshMarks(); ui.render();
    return readyP.then(() => fly({ ...home }, ms));
  }
  function openEmirate(name, city) {
    if (!EM_BY_NAME[name]) return Promise.resolve();
    touch(); S.mode = "emirate"; S.em = name; S.uni = null; S.site = null; S.hoverEm = 0;
    const a = areas(name); S.area = a.length ? 0 : -1;
    if (city && city.list && city.list.length) { const i = a.findIndex(x => x.list.some(u => normCity(u.city) === normCity(city.name))); if (i >= 0) S.area = i; }
    refreshMarks(); ui.render();
    return readyP.then(() => fly(S.area >= 0 ? areaFrame(a[S.area].sites, 0.82, 3) : emFrame(name), 1700));
  }
  function openArea(name, i) {
    const a = areas(name)[i]; if (!a) return Promise.resolve();
    touch(); S.mode = "emirate"; S.em = name; S.uni = null; S.site = null; S.area = i; refreshMarks(); ui.render();
    return readyP.then(() => fly(areaFrame(a.sites, 0.82, 3), 1500));
  }
  function openUni(id) {
    const u = D.unis.find(x => x.id === id) || (SITE[id] && SITE[id].u); if (!u) return Promise.resolve();
    const s = SITE[id] || (u._sites || [])[0] || null;
    touch(); S.uni = u.id; S.site = s ? s.id : null; S.em = s ? s.emirate : u.emirate; S.mode = "uni"; S.hoverUni = null; refreshMarks(); ui.render();
    if (o.onOpen) try { o.onOpen(u.id); } catch (_) { /* host error */ }
    return s ? readyP.then(() => fly(uniFrame(s), 1500)) : Promise.resolve();
  }
  // a tap on a pin or a name: fly to it; a second tap on the chosen campus opens the campus view (or its district)
  function tapSite(id) { const s = SITE[id]; if (s && S.mode === "uni" && S.site === id && view.dist < 8 && enterCampus(s)) return; openUni(id); }
  // the campus lane's scene (window.TryUAECampus: open, openDistrict, has, hasDistrict, hasOutlines). Called, never changed;
  // it may be missing or half built, so every call is guarded and a failure leaves the map as it was.
  const cuCall = (fn, ...a) => { try { const CU = window.TryUAECampus; return CU && typeof CU[fn] === "function" ? CU[fn](...a) : undefined; } catch (_) { return undefined; } };
  function openScene(run) {
    if (paused) return false;
    paused = true; cancelAnimationFrame(raf); raf = 0; clearTimeout(ambT); ambT = 0;
    const resume = () => { if (!paused) return; paused = false; if (C && C.scene === scene) { applyCam(); invalidate(); } };
    const opts = { dark, motion, data: o.data || window.TRY_UAE, onTry: ctx => { if (o.onTry) o.onTry(ctx); }, onClose: resume };
    let p; try { p = run(window.TryUAECampus, opts); } catch (e) { p = null; resume(); return false; }
    if (p === false) { resume(); return false; }
    if (p && typeof p.then === "function") p.then(r => { if (r === false) resume(); }, () => resume());
    return true;
  }
  function enterDistrict(d, focus) {
    if (!d || !window.TryUAECampus || typeof window.TryUAECampus.openDistrict !== "function") return false;
    const hd = cuCall("hasDistrict", d.id); if (hd === false) return false;
    return openScene((CU, opts) => CU.openDistrict(d.id, focus ? { ...opts, focus } : opts));
  }
  function enterCampus(s) {
    if (!window.TryUAECampus || paused) return false;
    const d = districtOf(s.u.id);
    if (d && enterDistrict(d, s.u.id)) return true;
    if (!cuCall("has", s.u.id)) return false;
    const ho = cuCall("hasOutlines", s.u.id); if (ho === false) return false;
    return openScene((CU, opts) => CU.open(s.u.id, { ...opts, site: s.key }));
  }
  function back() { if (S.mode === "uni") return openEmirate(S.em); if (S.mode === "emirate") return goHome(); return Promise.resolve(); }

  const ui = panelUI(panel, D, o, {
    osm: G.real,
    view: () => ({ emirate: S.em, uni: S.uni, site: S.site, area: S.area }),
    areas, openArea,
    openUni, openEmirate: n => openEmirate(n), home: () => goHome(), hoverUni: setHoverUni, hoverEm: setHoverEm,
    exploreCampus: id => { const u = D.unis.find(x => x.id === id), s = (S.site && SITE[S.site] && SITE[S.site].u.id === id ? SITE[S.site] : null) || (u && u._sites && u._sites[0]); if (s) enterCampus(s); else if (u) { const CU = window.TryUAECampus; if (CU && CU.has && CU.has(id)) enterCampus({ u, key: "main", id }); } },
    onLight: set => { // search: matches glow, the rest dim, the camera frames the matches
      touch(); S.lit = set; refreshMarks();
      if (set && S.mode === "country") readyP.then(() => { if (!S.lit || S.mode !== "country") return; const pts = SITES.filter(s => set.has(s.u.id)).map(s => [s.x, 0.3, s.z]); const f = pts.length ? fitFrame(pts.concat(boxPts(pts[0][0], pts[0][2], 25)), phone ? 0.98 : 0.8, 0) : home; fly({ ...f, dist: clamp(f.dist, 60, home.dist) }, 900); });
    },
  });

  // labels: project; pins first (pushed apart on screen when neighbours would touch, with a leader to the true point),
  // then the names fanned out from their pins, culled by priority, kept inside the stage
  const _v = new THREE.Vector3();
  const scr = p => { _v.copy(p).project(camera); return [(_v.x * 0.5 + 0.5) * W, (-_v.y * 0.5 + 0.5) * Hh, _v.z]; };
  const hideLab = l => { if (l.shown) { l.el.classList.add("uae-off"); l.shown = false; } if (l.lead && l.lead.on) { l.lead.ln.style.display = "none"; l.lead.on = false; } if (l.ln && l.lnOn) { l.ln.style.display = "none"; l.lnOn = false; } };
  const hidePin = pn => { if (pn.shown) { pn.el.classList.add("uae-off"); pn.shown = false; } if (pn.lnOn) { pn.ln.style.display = "none"; pn.lnOn = false; } pn.vis = false; };
  const PIN_GAP = 17, TAG_D = 40;
  function placePins(country) {
    const d = view.dist, on = !country && d < 420, list = [];
    for (const g of AG) {
      const pn = pinOf[g.i]; if (!on) { hidePin(pn); continue; }
      _v.set(g.x, g.y + 0.002, g.z).project(camera);
      if (_v.z > 1 || _v.x < -1.1 || _v.x > 1.1 || _v.y < -1.1 || _v.y > 1.1) { hidePin(pn); continue; }
      pn.tx = (_v.x * 0.5 + 0.5) * W; pn.ty = (-_v.y * 0.5 + 0.5) * Hh; pn.sx = pn.tx; pn.sy = pn.ty; pn.vis = true; list.push(pn);
    }
    // push apart: a few rounds of pairwise separation (at most about 80 pins)
    for (let it = 0; it < 8; it++) {
      let moved = false;
      for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
        const a = list[i], b = list[j]; let dx = b.sx - a.sx, dy = b.sy - a.sy; const dd = Math.hypot(dx, dy);
        if (dd >= PIN_GAP) continue;
        if (dd < 0.01) { const ang = (a.g.i * 2.399 + j) % TAU; dx = Math.cos(ang); dy = Math.sin(ang); } else { dx /= dd; dy /= dd; }
        const push = (PIN_GAP - dd) / 2 + 0.3; a.sx -= dx * push; a.sy -= dy * push; b.sx += dx * push; b.sy += dy * push; moved = true;
      }
      if (!moved) break;
    }
    const ringR = clamp(0.4 * pxKm, 9, 90);
    for (const pn of list) {
      if (!pn.shown) { pn.el.classList.remove("uae-off"); pn.shown = true; }
      const tf = `translate3d(${Math.round(pn.sx)}px,${Math.round(pn.sy)}px,0)`; if (pn.tf !== tf) { pn.el.style.transform = tf; pn.tf = tf; }
      if (pn.g.area) pn.el.style.setProperty("--r", `${Math.round(ringR)}px`);
      const off = Math.hypot(pn.sx - pn.tx, pn.sy - pn.ty);
      if (off > 2.5) { if (!pn.lnOn) { pn.ln.style.display = ""; pn.ln.setAttribute("class", "uae-pl"); pn.lnOn = true; } pn.ln.setAttribute("x1", Math.round(pn.tx)); pn.ln.setAttribute("y1", Math.round(pn.ty)); pn.ln.setAttribute("x2", Math.round(pn.sx)); pn.ln.setAttribute("y2", Math.round(pn.sy)); }
      else if (pn.lnOn) { pn.ln.style.display = "none"; pn.lnOn = false; }
    }
    return list;
  }
  // the country view zoomed in by hand (wheel or pinch) behaves like a closer view: pins and names show
  const zoomedIn = () => !!home.dist && view.dist < home.dist * 0.5;
  function nearest(country, pins) {
    const B = freeBox(), inView = pins.some(pn => pn.sx > B.x0 && pn.sx < B.x1 && pn.sy > B.y0 && pn.sy < B.y1);
    let s = null;
    if (!country && !anim && !inView && view.dist < 420 && SITES.length) { let bd = Infinity; for (const x of SITES) { const dd = Math.hypot(x.x - view.x, x.z - view.z); if (dd < bd) { bd = dd; s = x; } } if (s) s._d = bd; }
    if (!s) { if (!nearChip.hidden) { nearChip.hidden = true; obst.dirty = true; } nearSite = null; return; }
    const km = s._d < 10 ? s._d.toFixed(1) : String(Math.round(s._d)), txt = `Nearest university: ${shortName(s.u)}${s.multi && s.name ? `, ${s.name}` : ""}, ${km} km`;
    if (nearSite !== s || nearChip.textContent !== txt) { nearChip.textContent = txt; nearChip.setAttribute("aria-label", `${txt}. Fly there`); }
    if (nearChip.hidden || nearSite !== s) obst.dirty = true; nearSite = s; nearChip.hidden = false; nearChip.style.left = `${Math.round((B.x0 + B.x1) / 2)}px`;
  }
  function placeLabels() {
    dirtyLabels = false;
    const d = view.dist, country = S.mode === "country" && !zoomedIn();
    layer.classList.toggle("uae-zoomed", !country);
    const pins = placePins(country);
    nearest(country, pins);
    for (const l of labs) if (l.kind === "tag") for (const x of l.el.querySelectorAll("button")) x.classList.toggle("uae-on", x.dataset.site === S.site || x.dataset.site === S.hoverUni);
    const nearX = view.x, nearZ = view.z, R = d * 2.2;
    const vis = l => {
      if (l.kind === "sea") return d > 140;
      if (l.kind === "em") return country || d > 220;
      if (l.kind === "city") return country ? !l.city.capital && l.city.list.length > 0 : d > 12 && d < 260;
      if (l.kind === "place") return !markNames.has(l.key) && !country && d < (l.rank >= 2 ? 120 : l.rank >= 1 ? 45 : 22) && Math.abs(l.pos.x - nearX) < R && Math.abs(l.pos.z - nearZ) < R;
      if (l.kind === "uni") return !country && d < 200 && pinOf[l.s.g.i].vis && !(l.s.g.shared && d < TAG_D);
      if (l.kind === "tag") return !country && d < TAG_D && pinOf[l.g.i].vis;
      if (l.kind === "dist") return !country && d > 3 && d < 160;
      if (l.kind === "mark") return !country && fab.on && d < 70 && d > 1.5;
      if (l.kind === "stop") return !country && d < STOP_D && Math.abs(l.pos.x - nearX) < R && Math.abs(l.pos.z - nearZ) < R;
      return true;
    };
    const placed = pins.map(pn => [pn.sx - 8, pn.sy - 8, pn.sx + 8, pn.sy + 8]), items = [];
    // v7 part C: the chips and buttons on the map are obstacles too (a name never hides under them)
    if (obst.dirty) { obst.dirty = false; obst.list = []; const sr = stage.getBoundingClientRect(); for (const e of stage.querySelectorAll(".uae-crumb > *, .uae-tray, .uae-hud, .uae-hint, .uae-nearest, .uae-credit")) { if (e.hidden) continue; const r = e.getBoundingClientRect(); if (r.width && r.height) obst.list.push([r.left - sr.left - 6, r.top - sr.top - 6, r.right - sr.left + 6, r.bottom - sr.top + 6]); } }
    placed.push(...obst.list);
    // the dashed circles of approximate areas: a name may sit inside or outside one, never across its line
    const circ = []; if (!country) { const R0 = clamp(0.4 * pxKm, 9, 90); for (const pn of pins) if (pn.g.area) circ.push([pn.sx, pn.sy, R0]); }
    const crosses = r => circ.some(([cx, cy, R]) => { const nx = clamp(cx, r[0], r[2]) - cx, ny = clamp(cy, r[1], r[3]) - cy, fx = Math.max(Math.abs(r[0] - cx), Math.abs(r[2] - cx)), fy = Math.max(Math.abs(r[1] - cy), Math.abs(r[3] - cy)); return Math.hypot(nx, ny) < R + 4 && Math.hypot(fx, fy) > R - 4; });
    for (const l of labs) {
      let show = vis(l), sx = 0, sy = 0, z = 0;
      if (show) {
        if (l.kind === "uni" || l.kind === "tag") { const pn = pinOf[(l.s ? l.s.g : l.g).i]; sx = pn.sx; sy = pn.sy; _v.copy(l.pos).project(camera); z = _v.z; }
        else { _v.copy(l.pos).project(camera); if (_v.z > 1 || _v.x < -1.15 || _v.x > 1.15 || _v.y < -1.15 || _v.y > 1.15) show = false; sx = (_v.x * 0.5 + 0.5) * W; sy = (-_v.y * 0.5 + 0.5) * Hh; z = _v.z; }
      }
      if (!show) { hideLab(l); continue; }
      const on = l.el.classList.contains("uae-on");
      const lit = l.kind === "uni" && litSite(l.s);
      const tierA = l.kind === "uni" && l.u.tier === "A" ? 0.6 : 0;
      items.push({ l, sx, sy, pri: (l.kind === "city" && !country ? 6 : l.pri) + (on || (l.kind === "em" && country) ? 100 : 0) + (lit ? 5 : 0) + tierA + (l.kind === "uni" ? Math.min(0.3, (l.u._n || 0) / 200) : 0) - z });
    }
    // read sizes in one batch (only labels never measured since the last resize)
    const fresh = items.filter(it => !it.l.w);
    for (const it of fresh) { it.l.w = it.l.el.offsetWidth; it.l.hgt = it.l.el.offsetHeight; }
    // the northern emirates stack as one ordered column of callouts in the Gulf, north at the top
    const colm = items.filter(it => it.l.kind === "em" && it.l.lead && ["Dubai", "Sharjah", "Ajman", "Umm Al Quwain", "Ras Al Khaimah"].includes(it.l.em.name)).sort((a, b) => b.l.em.lab[1] - a.l.em.lab[1]);
    if (colm.length) {
      const leadX = colm.map(it => scr(it.l.lead.p)[0]), edge = Math.min(...leadX) - 22;
      for (let i = 0; i < colm.length; i++) {
        const it = colm[i];
        it.sx = Math.min(it.sx, edge - it.l.w / 2); it.sx = Math.max(it.l.w / 2 + 6, it.sx);
        if (i) { const p = colm[i - 1]; it.sy = Math.max(it.sy, p.sy + (p.l.hgt + it.l.hgt) / 2 + 5); }
      }
      const ad = items.find(it => it.l.kind === "em" && it.l.em.id === 1), lastC = colm[colm.length - 1];
      if (ad && ad.sy < lastC.sy + (lastC.l.hgt + ad.l.hgt) / 2 + 6 && Math.abs(ad.sx - lastC.sx) < (ad.l.w + lastC.l.w) / 2 + 8) ad.sy = lastC.sy + (lastC.l.hgt + ad.l.hgt) / 2 + 6;
      // v7 look fix: on a phone the chips are wide for the map, so a chip slides out over the sea (left) until no university dot is under it
      if (phone && country) {
        const dots = []; for (const x of SITES) { _v.set(x.x, x.y || 0, x.z).project(camera); if (_v.z < 1) dots.push([(_v.x * 0.5 + 0.5) * W, (-_v.y * 0.5 + 0.5) * Hh]); }
        const hit = it => dots.some(([px, py]) => Math.abs(px - it.sx) < it.l.w / 2 + 7 && Math.abs(py - it.sy) < it.l.hgt / 2 + 7);
        for (const it of [...colm, ...(ad ? [ad] : [])]) { let n = 0; while (hit(it) && it.sx - it.l.w / 2 > 8 && n++ < 80) it.sx -= 4; if (hit(it)) { n = 0; while (hit(it) && n++ < 30) it.sy += 4; } }
      }
    }
    items.sort((a, b) => b.pri - a.pri);
    const hid = []; // v7 polish: university names hidden by a clash; they come back as a "+N" badge, never vanish silently
    const right = phone ? W : W - panelW, bottom = phone && sheetH ? Hh - sheetH : Hh;
    for (const it of items) {
      const { l } = it, w = l.w, hh = l.hgt;
      let tries;
      if (l.kind === "em") tries = [0, 1, -1, 2, -2, 3, -3].map(k => [-w / 2, -hh / 2 + k * (hh + 3)]);
      else if (l.kind === "uni") { const u0 = 12, Rr = l.s.g.area ? clamp(0.4 * pxKm, 9, 90) + 8 : 0; tries = [[-w / 2, -hh - u0], [12, -hh / 2], [-w - 12, -hh / 2], [-w / 2, u0], [-w - 10, -hh - u0 + 4], [10, -hh - u0 + 4], [-w - 10, u0 - 4], [10, u0 - 4], [-w / 2, -hh - u0 - 30], [-w / 2, u0 + 30], [36, -hh / 2], [-w - 36, -hh / 2], [-w - 30, -hh - 34], [30, -hh - 34], [-w - 30, 30], [30, 30], [-w / 2, -hh - u0 - 62], [-w / 2, u0 + 62], [64, -hh / 2], [-w - 64, -hh / 2], ...(Rr > 30 ? [[-w / 2, -Rr - hh], [-w / 2, Rr], [Rr, -hh / 2], [-w - Rr, -hh / 2]] : [])];
        for (const [cx, cy, R] of circ) if (Math.hypot(it.sx - cx, it.sy - cy) < R) { const dx = cx - it.sx, dy = cy - it.sy; tries.push([dx - w / 2, dy + R + 6], [dx - w / 2, dy - R - 6 - hh], [dx + R + 6, -hh / 2], [dx - R - 6 - w, -hh / 2], [dx + R * 0.72 + 4, dy + R * 0.72 + 4], [dx - R * 0.72 - 4 - w, dy + R * 0.72 + 4], [dx + R * 0.72 + 4, dy - R * 0.72 - 4 - hh], [dx - R * 0.72 - 4 - w, dy - R * 0.72 - 4 - hh]); } } // a pin inside a circle: places just outside it
      else if (l.kind === "tag") tries = [[-w / 2, 12], [-w / 2, -hh - 12], [14, -hh / 2], [-w - 14, -hh / 2]];
      else if (l.kind === "city" || l.kind === "dist") tries = [[-w / 2, -hh - 6], [8, -hh / 2], [-w - 8, -hh / 2], [-w / 2, 8]];
      else if (l.kind === "place") tries = [[-w / 2, -hh / 2], [-w / 2, -hh - 4], [-w / 2, 4]];
      else if (l.kind === "mark" || l.kind === "stop") tries = [[-4.5, -hh / 2]]; // the dot sits on the real point, the name reads to its right
      else tries = [[-w / 2, -hh / 2]];
      const inside = r => r[0] >= 4 && r[2] <= right - 4 && r[1] >= 4 && r[3] <= bottom - 4;
      const mx = l.kind === "place" ? 28 : 3, my = l.kind === "place" ? 14 : 2; // place names keep air around them
      const clash = r => placed.some(p => r[0] < p[2] + mx && r[2] > p[0] - mx && r[1] < p[3] + my && r[3] > p[1] - my) || (!inside(r) && l.kind !== "sea") || (r[1] < 54 && (l.kind === "uni" || l.kind === "tag" || l.kind === "place" || l.kind === "dist"));
      let x0 = 0, y0 = 0, r = null;
      const lined = circ.length && (l.kind === "uni" || l.kind === "tag" || l.kind === "dist" || l.kind === "place" || l.kind === "mark");
      for (const pass of lined ? [0, 1] : [1]) { for (const [ox, oy] of tries) { x0 = it.sx + ox; y0 = it.sy + oy; r = [x0, y0, x0 + w, y0 + hh]; if (!clash(r) && (pass || !crosses(r))) break; r = null; } if (r) break; }
      if (!r) { x0 = it.sx + tries[0][0]; y0 = it.sy + tries[0][1]; r = [x0, y0, x0 + w, y0 + hh]; }
      if (w < right - 8 && (x0 < 4 || x0 + w > right - 4)) { x0 = clamp(x0, 4, right - 4 - w); r = [x0, y0, x0 + w, y0 + hh]; } // keep every label fully inside the map
      if (hh < bottom - 8 && (y0 < 4 || y0 + hh > bottom - 4)) { y0 = clamp(y0, 4, bottom - 4 - hh); r = [x0, y0, x0 + w, y0 + hh]; }
      if (clash(r) && it.pri < 100) { hideLab(l); if (l.kind === "uni") hid.push(it); continue; }
      placed.push(r);
      if (!l.shown) { l.el.classList.remove("uae-off"); l.shown = true; }
      const tf = `translate3d(${Math.round(x0)}px,${Math.round(y0)}px,0)`; if (l.tf !== tf) { l.el.style.transform = tf; l.tf = tf; }
      if (l.lead) {
        const [lx, ly] = scr(l.lead.p), ln = l.lead.ln; if (!l.lead.on) { ln.style.display = ""; l.lead.on = true; }
        ln.setAttribute("x1", Math.round(clamp(lx, x0, x0 + w))); ln.setAttribute("y1", Math.round(ly > y0 + hh / 2 ? y0 + hh : y0)); ln.setAttribute("x2", Math.round(lx)); ln.setAttribute("y2", Math.round(ly));
      }
      if (l.ln) { // leader from the name to its pin
        const ln = l.ln, ax = it.sx, ay = it.sy, inY = ay >= y0 && ay <= y0 + hh;
        const bxx = inY ? (ax < x0 ? x0 : x0 + w) : clamp(ax, x0 + 10, x0 + w - 10), by = inY ? y0 + hh / 2 : ay < y0 ? y0 : y0 + hh;
        if (Math.hypot(bxx - ax, by - ay) < 14) { if (l.lnOn) { ln.style.display = "none"; l.lnOn = false; } }
        else { if (!l.lnOn) { ln.style.display = ""; l.lnOn = true; ln.setAttribute("class", "uae-ul"); } ln.setAttribute("x1", Math.round(bxx)); ln.setAttribute("y1", Math.round(by)); ln.setAttribute("x2", Math.round(ax)); ln.setAttribute("y2", Math.round(ay)); }
      }
    }
    moreBadges(hid, placed, right, bottom);
  }
  /* v7 polish: "+N" where N university names were hidden because they clashed (most often on a phone). One badge per group of
     hidden names close together on screen; a tap flies in until the pins are far enough apart for their names. */
  const more = [];
  function moreBadges(hid, placed, right, bottom) {
    const groups = [];
    for (const it of hid) { const g = groups.find(q => Math.hypot(q.sx - it.sx, q.sy - it.sy) < 80); if (g) { g.its.push(it); g.sx = (g.sx * (g.its.length - 1) + it.sx) / g.its.length; g.sy = (g.sy * (g.its.length - 1) + it.sy) / g.its.length; } else groups.push({ sx: it.sx, sy: it.sy, its: [it] }); }
    let n = 0;
    // v7 fix: a badge never sits on a pin (phones showed "+3" over a dot): the shown pins count as taken space too
    const pr = phone ? 15 : 12, pinR = Object.values(pinOf).filter(p => p.shown).map(p => [p.sx - pr, p.sy - pr, p.sx + pr, p.sy + pr]);
    const free = r => !placed.some(p => r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1]) && !pinR.some(p => r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1]) && r[0] >= 4 && r[2] <= right - 4 && r[1] >= 4 && r[3] <= bottom - 4;
    for (const g of groups) {
      const ids = new Set(g.its.map(it => it.l.s.id)); if (!ids.size) continue;
      let b = more[n];
      if (!b) { b = { el: h("button", { type: "button", tabindex: "-1", class: "uae-lab uae-more uae-off" }) }; b.el.addEventListener("click", e => { e.stopPropagation(); zoomToFit(b.t); }); layer.append(b.el); more.push(b); }
      n++;
      const txt = "+" + ids.size; if (b.txt !== txt) { b.el.textContent = txt; b.txt = txt; b.el.title = `${plural(ids.size, "more university", "more universities")} here. Tap to zoom in`; b.el.setAttribute("aria-label", b.el.title); b.w = 0; }
      if (!b.w) { b.w = b.el.offsetWidth || 30; b.hh = b.el.offsetHeight || 24; }
      // the world points of the hidden pins and the pins they clash with (their closest shown neighbour on screen)
      const pts = g.its.map(it => it.l.s.g); b.t = { pts, minPx: Math.min(...g.its.map(it => { let m = 1e9; for (const p of placed) { const cx = (p[0] + p[2]) / 2, cy = (p[1] + p[3]) / 2; m = Math.min(m, Math.hypot(cx - it.sx, cy - it.sy)); } return m; })) };
      let x0 = g.sx + 10, y0 = g.sy - b.hh - 8;
      let bestS = 1e9; // no free spot: the least covered one (a pin under a badge costs more than a name)
      const hit = (r, p) => r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1], cost = r => pinR.filter(p => hit(r, p)).length * 10 + placed.filter(p => hit(r, p)).length + (r[0] < 4 || r[2] > right - 4 || r[1] < 4 || r[3] > bottom - 4 ? 100 : 0);
      for (const [ox, oy] of [[10, -b.hh - 8], [10, 8], [-b.w - 10, -b.hh - 8], [-b.w - 10, 8], [-b.w / 2, -b.hh - 14], [-b.w / 2, 14], [22, -b.hh / 2], [-b.w - 22, -b.hh / 2], [24, -b.hh - 24], [-b.w - 24, 24], [24, 24], [-b.w - 24, -b.hh - 24], [36, -b.hh / 2], [-b.w - 36, -b.hh / 2], [-b.w / 2, -b.hh - 34], [-b.w / 2, 34], [40, -b.hh - 40], [-b.w - 40, 40], [40, 40], [-b.w - 40, -b.hh - 40]]) { const r = [g.sx + ox, g.sy + oy, g.sx + ox + b.w, g.sy + oy + b.hh]; if (free(r)) { x0 = r[0]; y0 = r[1]; bestS = -1; break; } const sc = cost(r); if (sc < bestS) { bestS = sc; x0 = r[0]; y0 = r[1]; } }
      x0 = clamp(x0, 4, right - 4 - b.w); y0 = clamp(y0, 4, bottom - 4 - b.hh);
      placed.push([x0, y0, x0 + b.w, y0 + b.hh]);
      b.el.classList.remove("uae-off"); const tf = `translate3d(${Math.round(x0)}px,${Math.round(y0)}px,0)`; if (b.tf !== tf) { b.el.style.transform = tf; b.tf = tf; }
    }
    for (let i = n; i < more.length; i++) more[i].el.classList.add("uae-off");
  }
  function zoomToFit(t) {
    if (!t || !t.pts || !t.pts.length) return;
    let x = 0, z = 0; for (const p of t.pts) { x += p.x; z += p.z; } x /= t.pts.length; z /= t.pts.length;
    // a name needs about 170 px of room; the pins are now t.minPx apart, so the distance shrinks by that ratio (at least by half)
    const k = clamp((t.minPx || 40) / 170, 0.12, 0.5);
    touch(); fly({ x, z, dist: Math.max(0.6, view.dist * k) }, 1000);
  }

  // picking
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.05), _hit = new THREE.Vector3(), _box = new THREE.Box3();
  function pickAt(cx, cy) {
    const r = canvas.getBoundingClientRect(); ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (view.dist < 30 && (S.mode !== "country" || zoomedIn())) { // a campus box under the pointer
      let best = null, bd = Infinity;
      for (const s of SITES) { if (!s.box) continue; const pts = siteBoxPts(s, 0); _box.min.set(pts[0][0], s.y - 0.01, pts[0][2]); _box.max.set(pts[2][0], s.y + 0.06, pts[2][2]); if (ray.ray.intersectBox(_box, _hit)) { const d = _hit.distanceTo(ray.ray.origin); if (d < bd) { bd = d; best = s.id; } } }
      if (best) return { site: best };
    }
    if (!ray.ray.intersectPlane(plane, _hit)) return {};
    const [lon, lat] = unproj(_hit.x, _hit.z);
    return { em: G.emAt(lon, lat), x: _hit.x, z: _hit.z };
  }

  // input
  const ptrs = new Map(); let moved = false, hoverQ = null;
  const onDown = e => {
    touch(); canvas.focus({ preventScroll: true }); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 1) { drag = { x: e.clientX, y: e.clientY, rot: e.button === 2 || e.shiftKey }; moved = false; }
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), dist: view.dist }; }
    if (anim) { const d = anim.res; anim = null; d(); }
  };
  const onMove = e => {
    if (!ptrs.has(e.pointerId)) { if (e.target === canvas && e.pointerType === "mouse") { hoverQ = [e.clientX, e.clientY]; invalidate(); } return; }
    touch(); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && ptrs.size >= 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); moved = true; zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, pinch.dist * pinch.d / Math.max(10, d)); return; }
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
    drag.x = e.clientX; drag.y = e.clientY;
    if (drag.rot) { view.yaw -= dx * 0.005; view.pitch = clamp(view.pitch + dy * 0.004, 0.3, 1.4); }
    else {
      const k = 2 * view.dist * Math.tan(camera.fov * PI / 360) / Hh, sp = Math.max(0.35, Math.sin(view.pitch));
      const rx = Math.cos(view.yaw), rz = -Math.sin(view.yaw), fx = -Math.sin(view.yaw), fz = -Math.cos(view.yaw);
      view.x = clamp(view.x - rx * dx * k + fx * dy * k / sp, -WW * 0.4, WW * 0.4); view.z = clamp(view.z - rz * dx * k + fz * dy * k / sp, -WH * 0.4, WH * 0.4);
    }
    applyCam(); invalidate();
  };
  const onUp = e => {
    if (!ptrs.has(e.pointerId)) return; ptrs.delete(e.pointerId); touch();
    if (ptrs.size < 2) pinch = null;
    if (ptrs.size === 0) {
      if (drag && !moved && e.type === "pointerup") {
        const p = pickAt(e.clientX, e.clientY);
        if (p.site) tapSite(p.site);
        else if (p.em && zoomedIn() && view.dist < 160) { const nm = EMIRATES[p.em - 1].name; if (S.mode === "country" || S.em !== nm) { S.mode = "emirate"; S.em = nm; S.uni = null; S.site = null; S.area = -1; refreshMarks(); ui.render(); } } // close in: a tap on the ground only names the emirate, it does not fly away
        else if (p.em && (S.mode === "country" || EMIRATES[p.em - 1].name !== S.em)) openEmirate(EMIRATES[p.em - 1].name);
      }
      drag = null; invalidate();
      if (!anim) { const md = minDistAt(view.x, view.z); if (view.dist < md * 0.98) fly({ dist: md }, 700); } // dragged out over empty sand: back up to where there is something to see
    }
  };
  // v7 part B: zoom toward the pointer (the ground point under it stays under it)
  const groundAt = (cx, cy, out) => { const r = canvas.getBoundingClientRect(); ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); return ray.ray.intersectPlane(plane, out); };
  const _g0 = new THREE.Vector3(), _g1 = new THREE.Vector3();
  /* v7 part C: close zoom only where there is detail to see (a university, a district or street file within reach). Over
     empty sand the camera stops at about the emirate level (200 km: roads, towns and coast in view) and the nearest-university chip shows the way. */
  function minDistAt(x, z) {
    let e = 1e9; for (const s2 of SITES) e = Math.min(e, Math.hypot(s2.x - x, s2.z - z));
    for (const c of vecCands()) e = Math.min(e, Math.hypot(Math.max(0, Math.abs(c.x - x) - c.hw), Math.max(0, Math.abs(c.z - z) - c.hd)));
    return lerp(0.3, 200, sstep(14, 40, e));
  }
  function zoomAt(cx, cy, dist) {
    const a = groundAt(cx, cy, _g0); view.dist = clamp(dist, 0.3, 1400); applyCam();
    if (a && groundAt(cx, cy, _g1)) { view.x = clamp(view.x + _g0.x - _g1.x, -WW * 0.4, WW * 0.4); view.z = clamp(view.z + _g0.z - _g1.z, -WH * 0.4, WH * 0.4); applyCam(); }
    const md = minDistAt(view.x, view.z); if (view.dist < md) { view.dist = md; applyCam(); }
    invalidate();
  }
  const onWheel = e => { e.preventDefault(); touch(); if (anim) { const d = anim.res; anim = null; d(); } zoomAt(e.clientX, e.clientY, view.dist * Math.exp(clamp(e.deltaY, -300, 300) * 0.0012)); };
  const onCtx = e => e.preventDefault();
  const cycle = dir => {
    if (S.mode === "country") { const i = ((S.kbdEm || 0) - 1 + dir + 7) % 7; S.kbdEm = i + 1; S.hoverEm = i + 1; refreshMarks(); }
    else { const list = SITES.filter(s => s.emirate === S.em); if (!list.length) return; const cur = list.findIndex(s => s.id === (S.kbdUni || S.site)); const n = list[(cur + dir + list.length) % list.length]; S.kbdUni = n.id; refreshMarks(); if (S.mode === "uni") openUni(n.id); }
  };
  const onKey = e => {
    const k = e.key; touch();
    if (k === "ArrowRight" || k === "ArrowDown") { e.preventDefault(); cycle(1); }
    else if (k === "ArrowLeft" || k === "ArrowUp") { e.preventDefault(); cycle(-1); }
    else if (k === "Enter" || k === " ") { e.preventDefault(); if (S.mode === "country" && S.kbdEm) openEmirate(EMIRATES[S.kbdEm - 1].name); else if (S.kbdUni) openUni(S.kbdUni); }
    else if (k === "Escape" || k === "Backspace") { e.preventDefault(); back(); }
    else if (k === "+" || k === "=") { view.dist = clamp(view.dist * 0.8, Math.min(view.dist, minDistAt(view.x, view.z)), 1400); applyCam(); invalidate(); }
    else if (k === "-" || k === "_") { view.dist = clamp(view.dist * 1.25, 0.3, 1400); applyCam(); invalidate(); }
    else if (k === "Home" || k === "0") { e.preventDefault(); goHome(); }
  };
  canvas.addEventListener("pointerdown", onDown); canvas.addEventListener("wheel", onWheel, { passive: false }); canvas.addEventListener("contextmenu", onCtx); canvas.addEventListener("keydown", onKey);
  window.addEventListener("pointermove", onMove); window.addEventListener("pointerup", onUp); window.addEventListener("pointercancel", onUp);
  canvas.addEventListener("pointerleave", () => { if (S.mode === "country" && S.hoverEm && !S.kbdEm) setHoverEm(0); canvas.style.cursor = ""; });
  hud.addEventListener("click", e => { const b = e.target.closest("[data-z]"); if (!b) return; touch(); const z = b.dataset.z; if (z === "home") goHome(); else fly({ dist: clamp(view.dist * (z === "in" ? 0.6 : 1.6), minDistAt(view.x, view.z), 1400) }, 450); });
  grab.addEventListener("click", () => { const on = !root.classList.contains("uae-open"); root.classList.toggle("uae-open", on); grab.setAttribute("aria-expanded", String(on)); grab.setAttribute("aria-label", on ? "Show more of the map" : "Show more of the panel"); setTimeout(resize, 320); });
  function doHover() {
    if (!hoverQ) return; const [x, y] = hoverQ; hoverQ = null; if (drag || anim) return;
    const p = pickAt(x, y);
    if (S.mode === "country") { setHoverEm(p.em || 0); canvas.style.cursor = p.em ? "pointer" : ""; }
    else { setHoverUni(p.site || null); canvas.style.cursor = p.site || (p.em && EMIRATES[p.em - 1]?.name !== S.em) ? "pointer" : ""; }
  }

  // quality: pixel ratio first, then the expensive effects, one step at a time; remembered for the session
  const dpr = window.devicePixelRatio || 1, PR0 = Math.min(dpr, 1.5), PRS = [PR0, ...[1.25, 1, 0.8, 0.65].filter(v => v < PR0 - 0.01)];
  const QMAX = PRS.length + 1; // then: fine ground detail off, then the relief, the skyline and the sharper ground pictures
  let readyAt = 0, qbad = -1, qlvl = 0; try { const sq = sessionStorage.getItem(QKEY); qlvl = clamp(parseInt(sq || "0", 10) || 0, 0, QMAX); } catch (_) { qlvl = 0; }
  const qwin = { n: 0, sum: 0, good: 0 };
  function applyQuality() {
    const pr = PRS[Math.min(qlvl, PRS.length - 1)];
    if (Math.abs(renderer.getPixelRatio() - pr) > 0.001) { renderer.setPixelRatio(pr); renderer.setSize(W, Hh, false); dots.material.uniforms.uPx.value = pr; vec.matStop.uniforms.uPx.value = pr; }
    landU.uFine.value = qlvl >= PRS.length ? 0 : 1;
    if (relief) relief.visible = qlvl < PRS.length + 1;
    fab.on = qlvl < QMAX; applyCam();
    try { sessionStorage.setItem(QKEY, String(qlvl)); } catch (_) { /* private mode */ }
    invalidate();
  }
  let qPend = false;
  function laterQuality() { qPend = true; whenIdle().then(() => { qPend = false; if (C && C.scene === scene) applyQuality(); }); }
  function sampleFrame(dt) {
    ft.push(dt); if (ft.length > 90) ft.shift();
    if (performance.now() - readyAt < 3000) return; // the first seconds upload pictures and link shaders: not a measure of the chip
    qwin.n++; qwin.sum += dt;
    if (qwin.sum < 500 || qwin.n < 12) return;
    const avg = qwin.sum / qwin.n;
    // slower than about 52 frames a second: one step down; a level once found too slow is never tried again in this visit
    // the change itself waits for the first quiet moment: resizing the drawing buffer mid-motion would stall a frame
    if (avg > 19 && qlvl < QMAX && !qPend) { qbad = Math.max(qbad, qlvl); qlvl++; qwin.good = 0; laterQuality(); }
    else if (avg < 17.6) { qwin.good += qwin.sum; if (qwin.good >= 6000 && qlvl > 0 && qlvl - 1 > qbad && !qPend) { qlvl--; qwin.good = 0; laterQuality(); } }
    else qwin.good = 0;
    qwin.n = 0; qwin.sum = 0;
  }

  // size
  let introRunning = false;
  const resize = () => {
    const r = root.getBoundingClientRect(), wasPhone = phone; phone = r.width < 700; root.classList.toggle("uae-phone", phone);
    W = Math.max(1, stage.clientWidth); Hh = Math.max(1, stage.clientHeight);
    panelW = phone ? 0 : panel.offsetWidth + 24;
    sheetH = phone && root.classList.contains("uae-fill") ? Math.max(0, stage.getBoundingClientRect().bottom - panel.getBoundingClientRect().top) : 0;
    const pr = PRS[Math.min(qlvl, PRS.length - 1)];
    renderer.setPixelRatio(pr); renderer.setSize(W, Hh, false); dots.material.uniforms.uPx.value = pr; vec.matStop.uniforms.uPx.value = pr;
    camera.aspect = W / Hh;
    if (panelW) camera.setViewOffset(W, Hh, panelW / 2, 0, W, Hh); else if (sheetH) camera.setViewOffset(W, Hh, 0, sheetH / 2, W, Hh); else camera.clearViewOffset();
    const wasHome = S.mode === "country" && !anim && !S.lit; fitHome(); if (wasHome && !introRunning) Object.assign(view, home);
    for (const l of labs) l.w = 0;
    obst.dirty = true; applyCam(); invalidate();
  };
  const onCampusReady = () => { if (S.mode === "uni") ui.render(); };
  window.addEventListener("tryuaecampus", onCampusReady);
  const ro = new ResizeObserver(() => resize()); ro.observe(root);
  const io = new IntersectionObserver(es => { onscreen = es[es.length - 1].isIntersecting; if (onscreen) invalidate(); }); io.observe(root);
  const onVis = () => { visible = !document.hidden; if (visible) invalidate(); }; document.addEventListener("visibilitychange", onVis);

  // loop: a frame only when something changed. Ambient motion (Full only): 30 frames a second at most, for 20 s after input.
  const ambient = () => motion === "full" && ready && performance.now() - lastInput < 20000;
  let prevTick = 0, prevDrew = false;
  function frame(now) {
    raf = 0; if (!C || C.scene !== scene || paused || !ready) return;
    const tickDt = now - prevTick, wasDrew = prevDrew; prevTick = now; prevDrew = false;
    const amb = ambient();
    if (!need && !anim && !hoverQ) {
      if (drag || pinch) { go(); return; } // keep ticking while a finger or the mouse holds the map, so frame times are real
      if (!amb) return;
      if (now - lastDraw < 32) { if (!ambT) ambT = setTimeout(() => { ambT = 0; go(); }, 33 - (now - lastDraw)); return; }
    }
    need = false;
    stepAnim(now); doHover();
    if (amb) { seaU.uTime.value += clamp((now - lastDraw) / 1000, 0, 0.05); beamU.uTime.value = seaU.uTime.value; }
    seaU.uAmb.value = beamU.uAmb.value = amb ? 1 : 0;
    if (dirtyLabels) placeLabels();
    renderer.render(scene, camera); frames++; prevDrew = true;
    if (wasDrew && tickDt > 0 && tickDt < 100) sampleFrame(tickDt); // only back-to-back frames say how fast the chip is
    lastDraw = now;
    if (anim || need || drag || pinch) go(); else if (amb && !ambT) ambT = setTimeout(() => { ambT = 0; go(); }, 33);
  }
  function go() { if (!raf && !paused && visible && onscreen && C && C.scene === scene) raf = requestAnimationFrame(frame); }
  function invalidate() { need = true; go(); }
  function setMotion(level) {
    const m = normMotion(level); if (m === motion) return; motion = m;
    if (motion === "off" && anim) { Object.assign(view, anim.to); const d = anim.res; anim = null; applyCam(); d(); }
    root.dataset.motion = motion; touch(); invalidate();
  }

  // the first picture: the field, the relief, then draw; the buildings and the extra data follow in slices
  async function build() {
    const tick = slicer(8);
    const F0 = window.TRY_UAE_FEATURES && typeof window.TRY_UAE_FEATURES === "object" ? window.TRY_UAE_FEATURES : null;
    const fld = await buildField(G, F0, tick); if (!C || C.scene !== scene) return;
    tA.image.data = fld.A; tA.needsUpdate = true; tB.image.data = fld.B; tB.needsUpdate = true; texMB = FW * FH * 4 * 2 * 1.33 / 1048576;
    await buildRelief(fld, tick); if (!C || C.scene !== scene) return;
    for (const g of AG) { g.y = H(g.x, g.z); dotG.attributes.position.setY(g.i, g.y + 0.4); for (const s2 of g.sites) { s2.y = g.y; uniLab[s2.id].pos.y = g.y + 0.002; } }
    dotG.attributes.position.needsUpdate = true;
    if (debug) addDebug();
    // compile the shaders off the main thread before the first frame (a first compile inside a frame was a 300 ms freeze)
    try { await renderer.compileAsync(scene, camera); } catch (_) { /* compiled on first use instead */ }
    if (!C || C.scene !== scene) return;
    ready = true; built = true; readyAt = performance.now(); touch(); readyRes();
    refreshMarks(); applyCam(); invalidate();
    await yieldNow();
    // the optional layers, one after the other, each only if its file exists
    const step = async (load, add) => { let x = null; try { x = await load(); } catch (_) { x = null; } if (!C || C.scene !== scene || !x) return; await whenIdle(); if (!C || C.scene !== scene) return; try { await add(x); } catch (e) { console.info("TryUAE: optional layer skipped", e && e.message); } };
    await step(loadFeatures, async F => { if (F !== F0) await addFeatures(F); else { addPlaces(F); addRoads(F); } });
    await step(loadFabric, async F => { await addFabric(F); await precompile(); });
    await step(loadDistricts, addDistricts);
    await step(loadImgIndex, imgLevel0);
    if (C && C.scene === scene) nearbyWork();
  }
  // compile every shader the map can need now, while nobody waits
  async function precompile() {
    const hid = [...roadLines, fab.towers, fp.mesh, dist.lines, vec.urban, vec.fabRib, ...vecProbe()].filter(x => x && !x.visible); for (const x of hid) x.visible = true;
    try { await renderer.compileAsync(scene, camera); } catch (_) { /* compiled on first use instead */ }
    if (!C || C.scene !== scene) return;
    for (const x of hid) x.visible = false; applyCam(); invalidate();
  }
  // wait until the student is not moving the map (geometry and textures change only then)
  const whenIdle = () => new Promise(res => { const t = () => (!drag && !pinch && !anim && performance.now() - lastInput > 250 ? res() : setTimeout(t, 120)); t(); });
  async function addFeatures(F) {
    addPlaces(F); addRoads(F);
    const tick = slicer(6), fld = await buildField(G, F, tick); if (!C || C.scene !== scene) return;
    await whenIdle(); if (!C || C.scene !== scene) return;
    tA.image.data = fld.A; tA.needsUpdate = true; tB.image.data = fld.B; tB.needsUpdate = true;
    dirtyLabels = true; invalidate();
  }
  function addRoads(F) {
    if (!F || !Array.isArray(F.roads) || roadLines.length) return;
    const major = [], minor = [];
    for (const r of F.roads) {
      if (!r || !Array.isArray(r.p) || r.p.length < 4) continue; const arr = r.k === "primary" ? minor : major;
      for (let i = 2; i < r.p.length; i += 2) { const [ax, az] = proj(r.p[i - 2], r.p[i - 1]), [bx, bz] = proj(r.p[i], r.p[i + 1]); arr.push(ax, H(ax, az) + 0.002, az, bx, H(bx, bz) + 0.002, bz); }
    }
    for (const [arr, a, col] of [[major, dark ? 0.55 : 0.6, PAL.road], [minor, dark ? 0.45 : 0.42, PAL.roadMinor]]) { // v7 space look: main roads amber, smaller ones cyan
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
      const l = new THREE.LineSegments(g, lineMat(col, a)); l.userData.a = a; l.frustumCulled = false; l.renderOrder = 2; scene.add(l); roadLines.push(l);
    }
    applyCam(); precompile();
  }
  async function buildRelief(fld, tick) {
    // a grid over the UAE's Hajar and Jebel Hafeet, only on UAE land, fading to flat before its edges
    const [ax, az] = proj(55.6, 26.12), [bx, bz] = proj(56.45, 23.95), sp = 0.55, NX = Math.ceil((bx - ax) / sp), NZ = Math.ceil((bz - az) / sp);
    const R = { x0: ax, z0: az, sx: NX * sp, sz: NZ * sp };
    const cv = mkCanvas(NX + 1, NZ + 1), g = cv.getContext("2d", { willReadFrequently: true }), P = painter(g, NX + 1, NZ + 1, { ...R, x0: ax - sp / 2, z0: az - sp / 2, sx: (NX + 1) * sp, sz: (NZ + 1) * sp });
    g.fillStyle = "#000"; g.fillRect(0, 0, NX + 1, NZ + 1); g.fillStyle = "#fff"; P.rings(G.uae); g.fill("evenodd");
    const inD = g.getImageData(0, 0, NX + 1, NZ + 1).data;
    g.fillStyle = "#000"; g.fillRect(0, 0, NX + 1, NZ + 1); for (const e of G.ems) { g.fillStyle = `rgb(${e.id * 30},0,0)`; P.rings(e.rings); g.fill("evenodd"); }
    const emD = g.getImageData(0, 0, NX + 1, NZ + 1).data;
    const nV = (NX + 1) * (NZ + 1), inside = new Uint8Array(nV), dist = new Float32Array(nV).fill(1e9), hv = new Float32Array(nV);
    for (let i = 0; i < nV; i++) { inside[i] = inD[i * 4] > 250 ? 1 : 0; if (!inside[i]) dist[i] = 0; }
    for (let pass = 0; pass < 2; pass++) for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) { // two-pass chamfer distance in vertices
      const ii = pass ? NX - i : i, jj = pass ? NZ - j : j, k = jj * (NX + 1) + ii, s = pass ? 1 : -1;
      if (ii + s >= 0 && ii + s <= NX) dist[k] = Math.min(dist[k], dist[k + s] + 1);
      if (jj + s >= 0 && jj + s <= NZ) dist[k] = Math.min(dist[k], dist[k + s * (NX + 1)] + 1);
    }
    const sampleH = (x, z) => { const u = (x - WORLD.x0) / KMPP - 0.5, v = (z - WORLD.z0) / KMPP - 0.5, i0 = clamp(Math.floor(u), 0, FW - 2), j0 = clamp(Math.floor(v), 0, FH - 2), fu = clamp(u - i0, 0, 1), fv = clamp(v - j0, 0, 1), m = fld.hm; return lerp(lerp(m[j0 * FW + i0], m[j0 * FW + i0 + 1], fu), lerp(m[(j0 + 1) * FW + i0], m[(j0 + 1) * FW + i0 + 1], fu), fv); };
    for (let j = 0; j <= NZ; j++) { for (let i = 0; i <= NX; i++) { const k = j * (NX + 1) + i; if (inside[k]) hv[k] = sampleH(ax + i * sp, az + j * sp) / 1000 * EXAG * sstep(0, 5, dist[k]); } if ((j & 63) === 0) await tick(); }
    const pos = [], em = [], idx = [], map = new Int32Array(nV).fill(-1);
    const vtx = k => { if (map[k] >= 0) return map[k]; const i = k % (NX + 1), j = (k / (NX + 1)) | 0; map[k] = pos.length / 3; pos.push(ax + i * sp, hv[k], az + j * sp); em.push(Math.round(emD[k * 4] / 30)); return map[k]; };
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
      const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1;
      if (!(inside[a] && inside[b] && inside[c] && inside[d])) continue;
      if (Math.max(hv[a], hv[b], hv[c], hv[d]) < 0.008) continue;
      const A = vtx(a), B = vtx(b), Cc = vtx(c), Dd = vtx(d); idx.push(A, Cc, B, B, Cc, Dd);
    }
    reliefH = (x, z) => { const u = (x - ax) / sp, v = (z - az) / sp; if (u < 0 || v < 0 || u >= NX || v >= NZ) return 0; const i0 = Math.floor(u), j0 = Math.floor(v), fu = u - i0, fv = v - j0, k = j0 * (NX + 1) + i0; return lerp(lerp(hv[k], hv[k + 1], fu), lerp(hv[k + NX + 1], hv[k + NX + 2], fu), fv); };
    if (idx.length) {
      const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("aEm", new THREE.Float32BufferAttribute(em, 1)); geo.setIndex(new THREE.Uint32BufferAttribute(idx, 1));
      relief = new THREE.Mesh(geo, matRelief); relief.frustumCulled = false; relief.renderOrder = 0; relief.visible = qlvl < PRS.length + 1; scene.add(relief);
    }
    makeBorders();
  }
  function addDebug() { // ?debug=1: a lat/lon grid every half degree, true points in red, placed points in blue
    const arr = [];
    for (let lo = 50; lo <= 58; lo += 0.5) { const [x0, z0] = proj(lo, 22), [x1, z1] = proj(lo, 27.5); arr.push(x0, 0.05, z0, x1, 0.05, z1); }
    for (let la = 22; la <= 27.5; la += 0.5) { const [x0, z0] = proj(50, la), [x1, z1] = proj(58, la); arr.push(x0, 0.05, z0, x1, 0.05, z1); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
    debugObj = new THREE.LineSegments(g, lineMat("#ff0050", 0.6)); debugObj.frustumCulled = false; scene.add(debugObj);
    const pts = [], col = []; for (const s2 of SITES) { pts.push(s2.x, 0.1, s2.z); col.push(1, 0, 0.25); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); pg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    const pp = new THREE.Points(pg, new THREE.PointsMaterial({ size: 6, sizeAttenuation: false, vertexColors: true, depthTest: false })); pp.frustumCulled = false; pp.renderOrder = 9; scene.add(pp);
  }

  C = {
    scene, renderer, root, cpu: 0,
    stop() {
      cancelAnimationFrame(raf); raf = 0; clearTimeout(ambT); clearTimeout(fpT); ro.disconnect(); io.disconnect();
      document.removeEventListener("visibilitychange", onVis); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("tryuaecampus", onCampusReady);
      if (paused) { paused = false; try { window.TryUAECampus && window.TryUAECampus.close && window.TryUAECampus.close(); } catch (_) { /* gone */ } }
      if (anim) { const d = anim.res; anim = null; d(); }
    },
    clearBuildings() { for (const t of img.tex) if (t) t.dispose(); img.tex = [null, null, null, null]; fp.geo.clear(); blankTex.dispose(); },
    setMotion, openUni, openEmirate, goHome,
    area: id => { const s2 = SITE[id] || ((D.unis.find(u => u.id === id) || {})._sites || [])[0]; if (!s2) return Promise.resolve(); const a = areas(s2.emirate), i = a.findIndex(x => x.sites.includes(s2)); return i >= 0 ? openArea(s2.emirate, i) : Promise.resolve(); },
    look: (lon, lat, dist, pitch = 0.75) => { const [x, z] = proj(lon, lat); touch(); const em = (EMIRATES[G.emAt(lon, lat) - 1] || {}).name || S.em; if (S.mode === "country" || em !== S.em) { S.mode = "emirate"; S.em = em; S.uni = null; S.site = null; refreshMarks(); ui.render(); } return readyP.then(() => fly({ x, z, y: 0.1, dist, pitch, yaw: 0 }, 1200)); },
    highlight(o2) { const r = ui.run("", (o2 && o2.tryIds) || [], (o2 && o2.label) || "your pick"); ui.input.value = (o2 && o2.label) || ""; return r; },
    search(q) { ui.input.value = q; return ui.run(q); },
    clearHighlight() { ui.input.value = ""; ui.run(""); },
    stats() {
      const r = renderer.info.render, avg = ft.length ? ft.reduce((a, b) => a + b, 0) / ft.length : 0;
      return { calls: r.calls, triangles: r.triangles, frameMs: +avg.toFixed(1), frames, quality: qlvl, pixelRatio: +renderer.getPixelRatio().toFixed(2), ready, mounted: SITES.length, sites: SITES.length, unplaced: UNPLACED.map(u => u.id), sharedPins: AG.filter(g => g.shared).length, footprints: fp.n, footprintTris: Math.round(fp.tris), towers: fab.n, vecFiles: [...vec.files.values()].filter(f => !f.dead).map(f => f.id), vecShown: [...vec.files.values()].filter(f => !f.dead && f.road && f.road.visible).length, vecBuildings: [...vec.files.values()].reduce((t, f) => t + (f.nb || 0), 0), vecK: +vec.k.toFixed(2), uVec: +landU.uVec.value.toFixed(2), nightK: +landU.uNightK.value.toFixed(2), coast: coast.boxes.map(b => b.id), landmarks: fab.marks || [], nearest: nearChip.hidden ? null : nearChip.textContent, dist: +view.dist.toFixed(2), districts: dist.idx ? dist.idx.districts.length : 0, imagery: img.tile.map(t => (t ? t.id : null)), mode: S.mode, emirate: S.em, uni: S.uni, site: S.site, lit: S.lit ? S.lit.size : 0, unis: D.unis.length, programs: D.programs, motion, outline: G.real ? "OpenStreetMap" : "fallback", features: !!roadLines.length, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, programs: (renderer.info.programs || []).length, texMB: +texMB.toFixed(1) };
    },
    labelsShown: () => labs.filter(l => l.shown).map(l => l.el.textContent),
    placement: () => SITES.map(s2 => { const [lon, lat] = unproj(s2.x, s2.z); return { id: s2.id, uni: s2.u.id, site: s2.key, lon: +lon.toFixed(5), lat: +lat.toFixed(5), dataLon: s2.lon, dataLat: s2.lat, quality: s2.q, area: s2.area, shared: s2.g.shared, group: s2.g.i, footprint: !!s2.box, onLand: G.inLand(lon, lat) }; }),
    pins: () => AG.map(g => { const pn = pinOf[g.i]; return { group: g.i, ids: g.sites.map(s2 => s2.id), shown: !!pn.vis, x: Math.round(pn.sx), y: Math.round(pn.sy), tx: Math.round(pn.tx || 0), ty: Math.round(pn.ty || 0) }; }),
  };
  root.dataset.motion = motion;
  // v7 part B: the first layout, the fit and the build start in the next task, so mounting is two short tasks, not one long one
  setTimeout(() => { if (!C || C.scene !== scene) return;
  resize();
  Object.assign(view, home);
  applyQuality();
  if (motion !== "off" && o.intro !== false) { // one short settle from slightly higher, once the first picture is ready
    introRunning = true;
    Object.assign(view, { ...home, dist: home.dist * (motion === "full" ? 1.25 : 1.1), pitch: home.pitch + (motion === "full" ? 0.12 : 0.06) });
    applyCam();
    readyP.then(() => (S.mode === "country" && !S.lit ? fly({ ...home }, motion === "full" ? 1600 : 900) : null)).then(() => { introRunning = false; });
  } else applyCam();
  refreshMarks();
  build().catch(e => { console.warn("TryUAE: map build failed", e); });
  }, 0);
  return true;
}

function dispose() {
  PENDING = null;
  if (!C) return;
  const c = C; C = null;
  c.stop(); c.clearBuildings();
  c.scene.traverse(x => {
    if (x.geometry) x.geometry.dispose();
    for (const m of [].concat(x.material || [])) { for (const k of Object.keys(m.uniforms || {})) { const v = m.uniforms[k].value; if (v && v.isTexture) v.dispose(); } if (m.map) m.map.dispose(); m.dispose(); }
    if (x.isInstancedMesh) x.dispose();
  });
  c.renderer.renderLists.dispose(); c.renderer.dispose(); c.renderer.forceContextLoss();
  c.root.remove();
}

/* ===== list: the same content with no 3D ===== */
let L = null;
function list(el, o = {}) {
  if (!el) return false;
  if (L) { L.remove(); L = null; }
  const D = readData(o);
  const root = h("div", { class: "uae uae-listview" + (o.dark ? " uae-dark" : "") }), panel = h("section", { class: "uae-panel uae-static", "aria-label": "UAE universities" });
  root.append(panel); el.append(root); L = root;
  let ui = null;
  ui = panelUI(panel, D, o, {
    listMode: true, view: () => ({}), openUni: id => { const d = panel.querySelector(`.uae-det [data-uni]`); const u = D.unis.find(x => x.id === id); ui.input.value = ""; ui.run(""); const s = [...panel.querySelectorAll(".uae-det")].find(x => x.querySelector("b").textContent === (u && u.name)); if (s) { s.open = true; s.scrollIntoView({ block: "start", behavior: "smooth" }); } return d; },
    openEmirate: () => {}, home: () => {}, hoverUni: () => {}, hoverEm: () => {}, onLight: () => {},
  });
  root._ui = ui;
  return true;
}

window.TryUAE = {
  version: 1, three: THREE.REVISION, supported, mount, dispose, list,
  mounted: () => !!C,
  setMotion: level => { if (C) C.setMotion(level); },
  focus: id => (C ? C.openUni(id) : Promise.resolve()),
  emirate: name => (C ? C.openEmirate(name) : Promise.resolve()),
  area: id => (C ? C.area(id) : Promise.resolve()),
  look: (lon, lat, dist, pitch) => (C ? C.look(lon, lat, dist, pitch) : Promise.resolve()),
  home: () => (C ? C.goHome() : Promise.resolve()),
  highlight: o => (C ? C.highlight(o) : L && L._ui ? L._ui.run("", (o && o.tryIds) || [], (o && o.label) || "your pick") : { unis: 0, programs: 0 }),
  clearHighlight: () => { if (C) C.clearHighlight(); else if (L && L._ui) L._ui.run(""); },
  search: q => (C ? C.search(q) : L && L._ui ? (L._ui.input.value = q, L._ui.run(q)) : { unis: 0, programs: 0 }),
  stats: () => (C ? C.stats() : null),
  labels: () => (C ? C.labelsShown() : []),
  placement: () => (C ? C.placement() : []),
  pins: () => (C ? C.pins() : []),
};
// v7 speed: the WebGL probe (about 130 ms on the Intel chip) and the outline rings (about 60 ms) each run in a task of their own,
// so the first mount is no longer one 400 ms task

const nextTask = () => new Promise(r => setTimeout(r, 0));
READY.then(nextTask).then(() => { try { supported(); } catch (_) { /* checked again at mount */ } return nextTask(); }).then(() => { try { GEO = { src: window.TRY_UAE_COUNTRY, G: makeGeo() }; } catch (_) { GEO = null; } return nextTask(); }).then(() => {
  READY_DONE = true;
  if (PENDING) { const p = PENDING; PENDING = null; if (p.el && p.el.isConnected) mountNow(p.el, p.o); }
  window.dispatchEvent(new CustomEvent("tryuae"));
});
