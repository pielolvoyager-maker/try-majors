import * as THREE from "./vendor/three.module.js";
// v10 phone speed: a lighter tier only on a touch screen of phone size (a wide screen with a mouse keeps full quality).
const LITE = (() => { try { return matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) <= 820; } catch (e) { return false; } })();
/* Tryversity v6: the explorable campus (Lane V). A whole real university campus at real scale (1 unit = 1 metre), built from
   the OpenStreetMap layout files in ./uae/campus/<uniId>.js (window.TRY_UAE_CAMPUS[uniId], contract in pitch/build-spec-v6.md).
   Other modules use it only through window.TryUAECampus (version 2, version 1 calls unchanged):
     has(uniId), open(uniId, opts) -> Promise, close(), setMotion(level), dispose()
     opts = { dark, motion: "full"|"calm"|"off", data: window.TRY_UAE, onTry(payload), onClose(), site, major }
     v7: sites(uniId), hasOutlines(uniId), hasDistrict(id), openDistrict(id, opts) (contract 4b). openDistrict(id) shows the
     whole district as one scene; with opts.focus it opens that campus in its real surroundings (as before). uae/district-index.js
     is loaded by this module when the page has not loaded it; every campus is drawn inside its real streets.
     A university with several sites gets a site switcher; a site with only a proven point shows that point and says so.
   It fires CustomEvent("tryuaecampus") on window when the module is ready, when the campus index arrives and when a campus
   has finished building (detail.id). All classes start with "ucv-". three.js r187 (MIT) from ./vendor. No network calls except
   the campus files themselves (and uae-campus.css next to this file). Deterministic: the same campus looks the same every visit. */

const HERE = new URL(".", import.meta.url);
const TAU = Math.PI * 2;
const MOTIONS = ["full", "calm", "off"];
const normMotion = m => (MOTIONS.includes(m) ? m : (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "full"));
const OSM_URL = "https://www.openstreetmap.org/copyright";
const QKEY = "tryuaecampus-quality";

// ---------- small helpers ----------
const hash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = seed => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const _c = new THREE.Color();
const col3 = hex => { _c.set(hex); return [_c.r, _c.g, _c.b]; };
const shade = (c, f) => [c[0] * f, c[1] * f, c[2] * f];
const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const noDash = s => String(s == null ? "" : s).replace(/\s*[\u2014\u2013]\s*/g, ", ");

function ringOf(flat) {
  const r = [];
  for (let i = 0; i + 1 < flat.length; i += 2) {
    const x = +flat[i], z = +flat[i + 1];
    if (!isFinite(x) || !isFinite(z)) continue;
    const l = r[r.length - 1];
    if (l && Math.abs(l[0] - x) < 0.01 && Math.abs(l[1] - z) < 0.01) continue;
    r.push([x, z]);
  }
  if (r.length > 2) { const a = r[0], b = r[r.length - 1]; if (Math.abs(a[0] - b[0]) < 0.01 && Math.abs(a[1] - b[1]) < 0.01) r.pop(); }
  return r;
}
function sArea(r) { let a = 0; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; }
function ccw(r) { return sArea(r) < 0 ? r.slice().reverse() : r; }
function bboxOf(r) { let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (const [x, z] of r) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; } return [x0, z0, x1, z1]; }
function centroid(r) {
  let a = 0, cx = 0, cz = 0;
  for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length], f = p[0] * q[1] - q[0] * p[1]; a += f; cx += (p[0] + q[0]) * f; cz += (p[1] + q[1]) * f; }
  if (Math.abs(a) < 1e-6) { const b = bboxOf(r); return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; }
  return [cx / (3 * a), cz / (3 * a)];
}
function pip(x, z, r) {
  let inside = false;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const xi = r[i][0], zi = r[i][1], xj = r[j][0], zj = r[j][1];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}
function segDist(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
  let t = l2 ? ((px - ax) * dx + (pz - az) * dz) / l2 : 0; t = clamp(t, 0, 1);
  const x = ax + dx * t - px, z = az + dz * t - pz; return Math.sqrt(x * x + z * z);
}
// minimum-area rectangle over the polygon's edge directions: { a (angle of the long side), cx, cz, L, W }
function minRect(r) {
  let best = null;
  for (let i = 0; i < r.length; i++) {
    const p = r[i], q = r[(i + 1) % r.length], ang = Math.atan2(q[1] - p[1], q[0] - p[0]), c = Math.cos(ang), s = Math.sin(ang);
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    for (const [x, z] of r) { const u = x * c + z * s, v = -x * s + z * c; if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v; }
    const A = (u1 - u0) * (v1 - v0);
    if (!best || A < best.A) best = { A, ang, u0, u1, v0, v1 };
  }
  if (!best) return { a: 0, cx: 0, cz: 0, L: 0, W: 0 };
  let { ang, u0, u1, v0, v1 } = best;
  const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2, c = Math.cos(ang), s = Math.sin(ang);
  let L = u1 - u0, W = v1 - v0;
  if (W > L) { [L, W] = [W, L]; ang += Math.PI / 2; }
  return { a: ang, cx: cu * c - cv * s, cz: cu * s + cv * c, L, W };
}
// offset a ccw ring: d > 0 grows it, d < 0 shrinks it (miter, clamped)
function offsetRing(r, d) {
  const n = r.length, out = [];
  for (let i = 0; i < n; i++) {
    const a = r[(i - 1 + n) % n], b = r[i], c = r[(i + 1) % n];
    let e1x = b[0] - a[0], e1z = b[1] - a[1], e2x = c[0] - b[0], e2z = c[1] - b[1];
    const l1 = Math.hypot(e1x, e1z) || 1, l2 = Math.hypot(e2x, e2z) || 1;
    const n1x = e1z / l1, n1z = -e1x / l1, n2x = e2z / l2, n2z = -e2x / l2;
    let mx = n1x + n2x, mz = n1z + n2z; const ml = Math.hypot(mx, mz);
    if (ml < 1e-6) { mx = n1x; mz = n1z; } else { mx /= ml; mz /= ml; }
    const k = d / Math.max(0.5, mx * n1x + mz * n1z);
    out.push([b[0] + mx * k, b[1] + mz * k]);
  }
  return out;
}
function triangulate(ring, holes) {
  const c = ring.map(p => new THREE.Vector2(p[0], p[1]));
  const hs = (holes || []).filter(h => h.length > 2).map(h => h.map(p => new THREE.Vector2(p[0], p[1])));
  let faces = [];
  try { faces = THREE.ShapeUtils.triangulateShape(c, hs); } catch (e) { faces = []; }
  const pts = c.concat(...hs);
  return { pts, faces };
}

// boxes [w, h, d, x, y, z] merged into one plain geometry (position and normal only)
function mergeBoxes(list) {
  const P = [], N = [];
  for (const [w, h, d, x, y, z] of list) {
    const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(); g.translate(x, y, z);
    P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); g.dispose();
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); return g;
}

// ---------- plain words ----------
// "about" lines say what this KIND of place is for, in general words. They never state a fact about one university.
const KIND = {
  academic: { word: "University building", plural: "University buildings", about: "The open map marks it as a university building." },
  library: { word: "Library", plural: "Libraries", about: "Where students study between classes." },
  housing: { word: "Housing", plural: "Housing", about: "Where students live on campus." },
  mosque: { word: "Mosque", plural: "Mosques", about: "A place to pray, open to everyone on campus." },
  sports: { word: "Sports hall", plural: "Sports halls", about: "Where students train, play and watch matches." },
  parking: { word: "Parking building", plural: "Parking buildings", about: "Where cars park, on several levels." },
  service: { word: "Service building", plural: "Service buildings", about: "Keeps the campus running: power, cooling and repairs." },
  other: { word: "Campus building", plural: "Campus buildings", about: "A building on campus. The open map does not say what it is for." },
};
// the site's tokens (work6/style.css), read once at mount; these fallbacks are the site's own values
const TOKENS = {
  day: { field: "#0d4b4b", bg: "#f4efe4", card: "#fffdf8", soft: "#ece6d8", line: "#dcd3c1", text: "#142525", mute: "#4a5f5c", accent: "#d4f25b", onAccent: "#0b2f2f" },
  night: { field: "#0b3434", bg: "#091414", card: "#0f1f1f", soft: "#172d2c", line: "#2a4441", text: "#e7eee9", mute: "#a3b8b2", accent: "#d4f25b", onAccent: "#0b2f2f" },
};
function readTokens(node, dark) {
  const F = dark ? TOKENS.night : TOKENS.day, out = { ...F };
  try {
    const cs = getComputedStyle(node), bg = cs.getPropertyValue("--bg").trim();
    if (bg) { const c = new THREE.Color(bg), l = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b; if ((l < 0.2) !== dark) return out; } // page theme disagrees: fallbacks
    for (const k of Object.keys(F)) { const v = cs.getPropertyValue("--" + k.replace(/[A-Z]/g, m => "-" + m.toLowerCase())).trim(); if (/^#[0-9a-f]{3,8}$/i.test(v)) out[k] = v; }
  } catch (e) { /* fallbacks */ }
  return out;
}
// the same world as the UAE map (uae3d.js): its ground tones, its sky, its light direction, day and moonlit dark
function worldPalette(T, dark) {
  return dark ? {
    // v7 space look: the map's navy ground, richer greens and water, lighter tops from a blue sky light
    fog: "#070b1e", skyTop: "#02030b", land: ["#14224a", "#111d42", "#162650"], campus: "#1b2a5a", pave: "#2a3b72", paveEdge: "#33478a", road: "#0b1230", roadEdge: "#25356c",
    dash: "#ffb84d", parking: "#141d42", bay: "#3a4a80", green: ["#0c4a4a", "#0b4444", "#0e5250"], stripe: "#0a3c3c", tree: ["#1d8a66", "#22986f", "#18795c", "#2aa67a"], palm: ["#1f9068", "#26a074", "#1a7d5c"], trunk: "#5a4a6a",
    pitchG: "#0f6a50", pitchS: ["#2a4fb0", "#b0503a"], pitchLine: "#bfefff", boundary: "#45e0ff", hemi: ["#b9ccff", "#0a1236", 1.35], sun: ["#d6e2ff", 0.95], fill: ["#9a88ff", 0.18], exposure: 1.0,
  } : {
    fog: T.bg, skyTop: "#cfe2e6", land: ["#ead9b5", "#e4cfa3", "#dcc08f"], campus: "#efe4cc", pave: "#e6dac3", paveEdge: "#d4c6aa", road: "#a9a49b", roadEdge: "#d9d2c4",
    dash: "#f7f3e8", parking: "#b8b2a7", bay: "#f4f1ea", green: ["#8fd16a", "#83c75e", "#9bd676"], stripe: "#4c9c46", tree: ["#5f9a45", "#6fa84c", "#7bb257", "#588f40", "#86b85e"], palm: ["#5d9a3c", "#6aa645", "#4f8a35"], trunk: "#8a6a4a",
    pitchG: "#55a84e", pitchS: ["#4f8fc4", "#c97a4a"], pitchLine: "#f6f6ef", boundary: "#cdb78e", hemi: ["#fff6e6", "#c7a983", 1.55], sun: ["#fff0d6", 2.3], fill: ["#dbe8ff", 0.6], exposure: 1.0,
  };
}
const SUN_DIR = new THREE.Vector3(-55, 62, -56).normalize(); // the map's sun
const kindOf = k => (KIND[k] ? k : "other");
// a building name can say more than its map kind (a dining hall tagged as academic, a theatre, a lab)
const NAMED = [
  [/dining|restaurant|cafeteria|food court|canteen/i, "Dining hall", "Where students eat and meet."],
  [/librar/i, "Library", KIND.library.about], [/mosque|masjid|musalla|prayer/i, "Mosque", KIND.mosque.about],
  [/theat|auditor|amphithe|arts cent|black box/i, "Theatre and arts space", "Shows, concerts and big events."],
  [/sport|gym|athlet|fitness|pool/i, "Sports hall", KIND.sports.about], [/hostel|residen|dorm|housing|apartment/i, "Housing", KIND.housing.about],
  [/\blab\b|laborator|research/i, "Lab building", "Labs where students and staff run experiments."],
];
function nameKind(b) { if (!b.name) return null; for (const [re, word, about] of NAMED) if (re.test(b.name)) return { word, about }; return null; }
function aboutOf(b) { const n = nameKind(b); return n ? n.about : KIND[kindOf(b.k)].about; }
function kindWord(b) {
  const nk = nameKind(b); if (nk) return nk.word;
  const k = kindOf(b.k);
  if (k === "other") return b.area < 90 ? "Small building" : b.area > 4000 ? "Large campus building" : "Campus building";
  return KIND[k].word;
}

// OpenStreetMap colour tags (building:colour, roof:colour): a hex value or one of these plain names, nothing else
const CSS_NAMES = { beige: "#e8dcc0", black: "#3a3a3a", red: "#b5534a", silver: "#c4c7ca", white: "#f4f2ec", grey: "#a7a7a4", gray: "#a7a7a4", brown: "#8a6a4a", yellow: "#e2c460", blue: "#5b7fa6", green: "#6f9a5e", orange: "#d98a4a", tan: "#d2b48c", cream: "#efe6cf", sand: "#dcc79e" };
function tagColour(v) {
  const s = String(v || "").trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/.test(s) || /^#[0-9a-f]{3}$/.test(s)) return col3(s);
  return CSS_NAMES[s] ? col3(CSS_NAMES[s]) : null;
}
// a building belongs to a faculty only when its real name plainly says so: it shares a subject word with the faculty's
// name, ignoring the university's own name and words like "college" or "building". Anything less marks nothing.
const STOPW = new Set("college colleges school schools faculty faculties department institute studies programs programmes program campus shown not and the for with university dubai abu dhabi sharjah ajman ain fujairah khaimah emirates international building block centre center main new old hall".split(" "));
const PLACEW = new Set("dining library mosque hostel residence residences sports sport complex gate admin administration office offices dormitory housing female male restaurant guest apartments parking theater theatre amphitheatre black box".split(" "));
const wordsOf = s => String(s || "").toLowerCase().normalize("NFKD").replace(/[^a-z\s]/g, " ").split(/\s+/).filter(w => w.length >= 4 && !STOPW.has(w));
const sameWord = (a, b) => a === b || a + "s" === b || b + "s" === a || (a.length >= 6 && b.length >= 6 && (a.startsWith(b) || b.startsWith(a)));
function plainCollege(name, colleges, uni) { // v9: the strict rule lives in colleges.js (same words after normalising, or no pin at all)
  if (window.TryColleges) return window.TryColleges.pinIndex(name, colleges, uni);
  if (!name || !colleges || !colleges.length) return -1;
  return -1;
  const own = wordsOf(uni ? `${uni.name || ""} ${uni.short || ""}` : "");
  const bw = wordsOf(name).filter(w => !PLACEW.has(w) && !own.some(o => sameWord(o, w)));
  if (!bw.length) return -1;
  let best = -1, bestS = 0, tie = false;
  colleges.forEach((c, ci) => {
    const cw = wordsOf(c.name).filter(w => !own.some(o => sameWord(o, w)));
    const s = bw.filter(w => cw.some(x => sameWord(x, w))).length;
    if (s > bestS) { bestS = s; best = ci; tie = false; } else if (s && s === bestS) tie = true;
  });
  return bestS >= 1 && !tie ? best : -1;
}

function plainMatch(name, college, uni) {
  if (window.TryColleges) return window.TryColleges.match(name, college && college.name, uni);
  return false; // the building name shares a subject word with this one faculty (other faculties may share it too)
  if (!name || !college) return false;
  const own = wordsOf(uni ? `${uni.name || ""} ${uni.short || ""}` : "");
  const bw = wordsOf(name).filter(w => !PLACEW.has(w) && !own.some(o => sameWord(o, w))), cw = wordsOf(college.name).filter(w => !own.some(o => sameWord(o, w)));
  return bw.some(w => cw.some(x => sameWord(x, w)));
}

// college colours: by subject words first, then a palette by position
const SUBJ = [
  [/engineer/i, "#f08a3c"], [/comput|informat|artificial|technolog|data/i, "#3c8ef0"], [/business|econom|manag|account|finance/i, "#2f6bd6"],
  [/architect|design|art\b|arts|fine|humanit|media|music/i, "#a45be0"], [/medic|health|nurs|pharm|dent/i, "#e5525f"],
  [/\blaw\b|sharia|legal/i, "#b07a35"], [/educat/i, "#e8b520"], [/agricult|veterin|environment|food/i, "#5fa832"],
  [/social|communicat|international|policy/i, "#d9508f"], [/science|math|physic|chemi|biolog/i, "#22a873"],
];
const PAL = ["#22a3a8", "#f08a3c", "#a45be0", "#3c8ef0", "#e5525f", "#5fa832", "#e8b520", "#d9508f", "#2f6bd6", "#b07a35"];
function collegeColour(name, i) { for (const [re, c] of SUBJ) if (re.test(name || "")) return c; return PAL[i % PAL.length]; }

// default heights: hm, else levels x 3.6, else a believable value from kind and footprint (same every visit)
function heightOf(b, area, r) {
  if (b.hm > 0) return { h: +b.hm, est: false };
  if (b.l > 0) return { h: b.l * 3.6, est: false };
  const k = kindOf(b.k); let h;
  if (k === "housing") h = area < 180 ? 4 + r * 3 : area < 700 ? 7.4 + Math.floor(r * 2) * 3.3 : 10.7 + Math.floor(r * 2) * 3.3;
  else if (k === "academic") h = area < 400 ? 8 + r * 4 : area < 3000 ? 11 + Math.floor(r * 3) * 3.6 : 14.6 + Math.floor(r * 2) * 3.6;
  else if (k === "library") h = 14 + r * 4;
  else if (k === "mosque") h = 8.5 + r * 2;
  else if (k === "sports") h = 11 + r * 3;
  else if (k === "parking") h = 9 + Math.floor(r * 2) * 3;
  else if (k === "service") h = area < 100 ? 3.5 + r : 5 + r * 3;
  else h = area < 40 ? 3 + r : area < 150 ? 3.8 + r * 2.4 : area < 600 ? 7.2 + Math.floor(r * 2) * 3.6 : area < 2500 ? 9.8 + Math.floor(r * 2) * 3.6 : 12 + Math.floor(r * 2) * 3.6;
  return { h, est: true };
}
// v7 space look: each kind of building in its own clear colour (from the data: kind and name), shown in a small legend
const KTINT = {
  // v7 look fix: four clearly different hues in each theme (blue university, amber housing, cyan mosque, teal or violet campus), used pure on the walls
  dark: { academic: "#3f7bff", library: "#9a88ff", housing: "#ff9f1a", sports: "#2fd98a", mosque: "#45e0ff", parking: "#3c4878", service: "#5a6690", other: "#1fc8b4" },
  day: { academic: "#2f6fe8", library: "#d9468f", housing: "#f0a030", sports: "#24a866", mosque: "#16b3d6", parking: "#8a90a8", service: "#9a98a8", other: "#8a6cf0" },
};
const WALLS = {
  academic: ["#f4f0e8", "#efe8da", "#ece2cf", "#f6f3ee", "#e9dcc3", "#f1ebe0"],
  library: ["#efe6d2", "#f3ede2"],
  housing: ["#ead9bb", "#e4cfa9", "#efe0c4", "#dfc9a3", "#f0e6d2", "#e8d3b4"],
  sports: ["#e9e6df", "#dedad2"],
  mosque: ["#f8f6f1"],
  parking: ["#d9d4ca"],
  service: ["#e1d9c9", "#d8cfbd"],
  other: ["#e8dcc6", "#e2d4bb", "#efe6d6", "#ddcfb4", "#ece5d8", "#f2ece2"],
};

// ---------- geometry kits ----------
class FlatKit { // flat ground pieces at y = 0, vertex coloured (optionally with alpha)
  constructor(alpha = false) { this.p = []; this.c = []; this.alpha = alpha; }
  v(x, z, c, a = 1) { this.p.push(x, 0, z); this.c.push(c[0], c[1], c[2]); if (this.alpha) this.c.push(a); }
  t(a, b, d, c) { // keep every triangle facing up, so lighting and shadows treat it as the top side
    if ((b[1] - a[1]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[1] - a[1]) < 0) [b, d] = [d, b];
    this.v(a[0], a[1], c); this.v(b[0], b[1], c); this.v(d[0], d[1], c);
  }
  quad(a, b, d, e, c) { this.t(a, b, d, c); this.t(a, d, e, c); }
  poly(ring, holes, c) { const { pts, faces } = triangulate(ring, holes); for (const f of faces) this.t([pts[f[0]].x, pts[f[0]].y], [pts[f[1]].x, pts[f[1]].y], [pts[f[2]].x, pts[f[2]].y], c); }
  seg(x0, z0, x1, z1, w, c) {
    const dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz); if (l < 0.01) return;
    const nx = (-dz / l) * w / 2, nz = (dx / l) * w / 2;
    this.quad([x0 + nx, z0 + nz], [x1 + nx, z1 + nz], [x1 - nx, z1 - nz], [x0 - nx, z0 - nz], c);
  }
  disc(x, z, r, c, n = 8) { for (let i = 0; i < n; i++) { const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU; this.t([x, z], [x + Math.cos(a0) * r, z + Math.sin(a0) * r], [x + Math.cos(a1) * r, z + Math.sin(a1) * r], c); } }
  line(pts, w, c, joins = true) {
    for (let i = 0; i + 1 < pts.length; i++) this.seg(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, c);
    if (!joins || w <= 1.5) return;
    for (let i = 0; i < pts.length; i++) { // round joins only where the path bends (and at the ends of roads)
      const a = pts[i - 1], b = pts[i], d = pts[i + 1];
      if (a && d) {
        const ux = b[0] - a[0], uz = b[1] - a[1], vx = d[0] - b[0], vz = d[1] - b[1], l = Math.hypot(ux, uz) * Math.hypot(vx, vz);
        if (l > 0 && (ux * vx + uz * vz) / l > 0.97) continue;
      } else if (w < 5) continue;
      this.disc(b[0], b[1], w / 2, c, w > 6 ? 10 : 6);
    }
  }
  ring(r, w, c) { for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; this.seg(a[0], a[1], b[0], b[1], w, c); } }
  geo() {
    const g = new THREE.BufferGeometry(), n = this.p.length / 3, N = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) N[i * 3 + 1] = 1;
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new THREE.BufferAttribute(N, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, this.alpha ? 4 : 3));
    return g;
  }
}
class SolidKit { // buildings: walls or roofs, with per-vertex building data for the window shader and selection glow
  constructor() { this.p = []; this.n = []; this.c = []; this.w = []; this.i = []; this.s = []; this.a = []; this.faces = []; }
  v(x, y, z, nx, ny, nz, c, B, wu = 0, wv = 0, wl = 0) {
    this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(c[0], c[1], c[2]);
    this.w.push(wu, wv, wl); this.i.push(B.fh, B.style, B.seed, B.H); this.s.push(B.bid, B.col); this.a.push(B.acc[0], B.acc[1], B.acc[2], B.accS);
  }
  tri(A, Bv, C, n, c, B) {
    for (const q of [A, Bv, C]) this.v(q[0], q[1], q[2], n[0], n[1], n[2], c, B, q[3] || 0, q[4] || 0, q[5] || 0);
    this.faces.push(B.bid);
  }
  walls(ring, y0, y1, c, B, inward = false, uvOn = true) {
    const H = y1 - y0;
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
      if (L < 0.05) continue;
      let nx = dz / L, nz = -dx / L; if (inward) { nx = -nx; nz = -nz; }
      const hl = uvOn ? L / 2 : 0, wl = uvOn ? L : 0, vy0 = uvOn ? y0 : -99, vy1 = uvOn ? y1 : -99;
      const A0 = [a[0], y0, a[1], -hl, vy0, wl], B0 = [b[0], y0, b[1], hl, vy0, wl], B1 = [b[0], y1, b[1], hl, vy1, wl], A1 = [a[0], y1, a[1], -hl, vy1, wl];
      const n = [nx, 0, nz];
      if (!inward) { this.tri(A0, B1, B0, n, c, B); this.tri(A0, A1, B1, n, c, B); }
      else { this.tri(A0, B0, B1, n, c, B); this.tri(A0, B1, A1, n, c, B); }
      if (H <= 0) continue;
    }
  }
  flat(ring, holes, y, c, B) {
    const { pts, faces } = triangulate(ring, holes);
    for (const f of faces) {
      let a = pts[f[0]], b = pts[f[1]], d = pts[f[2]];
      if ((b.y - a.y) * (d.x - a.x) - (b.x - a.x) * (d.y - a.y) < 0) [b, d] = [d, b];
      this.tri([a.x, y, a.y], [b.x, y, b.y], [d.x, y, d.y], [0, 1, 0], c, B);
    }
  }
  geom(geo, m, c, B) { // any three geometry, placed with matrix m
    let g = geo.index ? geo.toNonIndexed() : geo; if (g !== geo) geo.dispose();
    g.applyMatrix4(m); g.computeVertexNormals();
    const P = g.attributes.position.array, N = g.attributes.normal.array;
    for (let i = 0; i < P.length; i += 9) {
      const t = [];
      for (let k = 0; k < 3; k++) t.push([P[i + k * 3], P[i + k * 3 + 1], P[i + k * 3 + 2], 0, -99, 0, N[i + k * 3], N[i + k * 3 + 1], N[i + k * 3 + 2]]);
      for (const q of t) this.v(q[0], q[1], q[2], q[6], q[7], q[8], c, B, 0, -99, 0);
      this.faces.push(B.bid);
    }
    g.dispose();
  }
  box(x, z, w, d, y0, h, rot, c, B) { this.geom(new THREE.BoxGeometry(w, h, d), new THREE.Matrix4().compose(new THREE.Vector3(x, y0 + h / 2, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot), new THREE.Vector3(1, 1, 1)), c, B); }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute("aWall", new THREE.Float32BufferAttribute(this.w, 3));
    g.setAttribute("aInfo", new THREE.Float32BufferAttribute(this.i, 4));
    g.setAttribute("aSel", new THREE.Float32BufferAttribute(this.s, 2));
    g.setAttribute("aAcc", new THREE.Float32BufferAttribute(this.a, 4));
    g.userData.faceBid = Int32Array.from(this.faces);
    return g;
  }
}

// window bands, darker base, roof edge accent, lit windows at night and the selection glow, on top of MeshStandardMaterial
function buildingMaterial(U, walls) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true }); // Lambert: far cheaper per pixel than the physical material on integrated graphics
  m.customProgramCacheKey = () => (walls ? "ucv-walls" : "ucv-roofs");
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec3 aWall; attribute vec4 aInfo; attribute vec2 aSel; attribute vec4 aAcc;\nvarying vec3 vWall; varying vec4 vInfo; varying vec2 vSel; varying vec4 vAcc;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvWall = aWall; vInfo = aInfo; vSel = aSel; vAcc = aAcc;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>
uniform float uNight; uniform float uTime; uniform float uSel; uniform float uHover; uniform float uSelCol; uniform vec3 uGlow;
varying vec3 vWall; varying vec4 vInfo; varying vec2 vSel; varying vec4 vAcc;
float ucvHash(float n) { return fract(sin(n) * 43758.5453); }
float ucvBand(float a, float b, float x, float w) { return smoothstep(a - w, a + w, x) - smoothstep(b - w, b + w, x); }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
float ucvWin = 0.0; float ucvLit = 0.0;
${walls ? `
if (vWall.y > -50.0) {
  float H = vInfo.w, fh = vInfo.x, st = vInfo.y, y = vWall.y, u = vWall.x, L = vWall.z;
  float colW = st < 0.5 ? 2.2 : (st < 1.5 ? 2.6 : (st < 2.5 ? 4.0 : (st < 3.5 ? 3.0 : 1.5)));
  float fu = u / colW + 0.5, fv = y / fh;
  float wu = max(fwidth(fu), 1e-4), wv = max(fwidth(fv), 1e-4);
  float cu = fract(fu), cv = fract(fv), k = floor(fu), f = floor(fv);
  float a0 = 0.16, a1 = 0.84, b0 = 0.30, b1 = 0.78;
  if (st > 0.5 && st < 1.5) { a0 = 0.26; a1 = 0.74; b0 = 0.30; b1 = 0.76; }
  if (st > 2.5 && st < 3.5) { a0 = 0.36; a1 = 0.64; b0 = 0.38; b1 = 0.70; }
  if (st > 3.5) { a0 = 0.05; a1 = 0.95; b0 = 0.06; b1 = 0.94; } // glass: a curtain wall, thin mullions
  float m = ucvBand(a0, a1, cu, wu * 0.7) * ucvBand(b0, b1, cv, wv * 0.7);
  float avg = (a1 - a0) * (b1 - b0);
  float fade = clamp(1.6 - max(wu, wv) * 3.2, 0.0, 1.0);
  m = mix(avg * 0.85, m, fade);
  float full = step((k + 0.5) * colW, L * 0.5 - 0.35) * step(-L * 0.5 + 0.35, (k - 0.5) * colW) * step((f + 1.0) * fh, H - 0.75);
  if (st > 1.5 && st < 2.5) { full = step(-L * 0.5 + 0.35, (k - 0.5) * colW) * step((k + 0.5) * colW, L * 0.5 - 0.35); m = ucvBand(H - 3.6, H - 1.5, y, fwidth(y) * 0.7) * mix(0.86, ucvBand(0.04, 0.96, cu, wu * 0.7), fade); }
  m *= mix(avg > 0.0 ? 0.7 : 0.0, full, fade);
  float base = 1.0 - smoothstep(0.55, 0.8, y);
  float para = smoothstep(H - 0.85, H - 0.75, y);
  vec3 c = diffuseColor.rgb;
  c = mix(c, c * 0.6, base);
  c = mix(c, mix(c * 1.04, vAcc.rgb, vAcc.a), para);
  float lit = mix(0.55, step(0.52, ucvHash(k * 7.13 + f * 31.7 + vInfo.z * 97.0)), fade * fade);
  vec3 day = mix(vec3(0.17, 0.26, 0.34), vec3(0.50, 0.63, 0.74), cv);
  vec3 night = mix(vec3(0.045, 0.10, 0.105), vec3(1.0, 0.80, 0.50), lit);
  c = mix(c, mix(day, night, uNight), m);
  diffuseColor.rgb = c;
  ucvWin = m; ucvLit = m * lit * uNight;
}` : ""}`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.74, 0.42) * ucvLit * 1.5;
float ucvS = 1.0 - step(0.5, abs(vSel.x - uSel));
float ucvC = uSelCol >= 0.0 ? 1.0 - step(0.5, abs(vSel.y - uSelCol)) : 0.0;
float ucvH = 1.0 - step(0.5, abs(vSel.x - uHover));
float ucvP = 0.6 + 0.4 * sin(uTime * 3.2);
float ucvRim = ${walls ? "smoothstep(vInfo.w - 1.6, vInfo.w - 0.2, vWall.y) + (1.0 - smoothstep(0.0, 0.9, vWall.y)) * 0.6" : "0.12"};
totalEmissiveRadiance += uGlow * max(ucvS, ucvC) * (${walls ? "0.07 + 0.06 * ucvP" : "0.025 + 0.025 * ucvP"} + ucvRim * (0.35 + 0.2 * ucvP)) + vec3(0.07, 0.07, 0.05) * ucvH;`);
  };
  return m;
}

function waterMaterial(U) {
  return new THREE.ShaderMaterial({
    uniforms: U, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: "varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `uniform float uTime; uniform float uNight; varying vec2 vP;
void main(){
  float t = uTime;
  float s = sin(vP.x * 0.31 + t * 1.2) * sin(vP.y * 0.27 - t * 0.9) + 0.6 * sin((vP.x + vP.y) * 0.55 + t * 1.9) + 0.35 * sin(vP.x * 1.3 - vP.y * 0.9 - t * 2.6);
  float hl = smoothstep(1.05, 1.55, s);
  vec3 day = mix(vec3(0.184, 0.557, 0.651), vec3(0.388, 0.773, 0.761), 0.5 + 0.25 * s);
  vec3 night = mix(vec3(0.028, 0.10, 0.137), vec3(0.07, 0.227, 0.267), 0.5 + 0.25 * s);
  vec3 c = mix(day, night, uNight) + hl * mix(vec3(0.85, 0.95, 1.0), vec3(1.0, 0.76, 0.48), uNight) * mix(0.55, 0.3, uNight);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`,
  });
}
function skyMaterial(fog, top) { // the map's sky: its haze colour at the horizon, a quiet tint above
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    uniforms: { uTop: { value: new THREE.Color(top) }, uHor: { value: new THREE.Color(fog) } },
    vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",
    fragmentShader: `uniform vec3 uTop; uniform vec3 uHor; varying vec3 vD;
void main(){
  vec3 c = mix(uHor, uTop, smoothstep(0.02, 0.6, max(vD.y, 0.0)));
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`,
  });
}
function glowTexture() {
  const cv = document.createElement("canvas"); cv.width = cv.height = 64;
  const g = cv.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.18, "rgba(255,240,210,0.85)"); gr.addColorStop(0.5, "rgba(255,200,130,0.22)"); gr.addColorStop(1, "rgba(255,180,100,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// spatial grids for placing trees and lights
class Grid {
  constructor(cell = 24) { this.cell = cell; this.m = new Map(); }
  key(ix, iz) { return ix * 100003 + iz; }
  add(item, x0, z0, x1, z1) {
    const c = this.cell;
    for (let ix = Math.floor(x0 / c); ix <= Math.floor(x1 / c); ix++) for (let iz = Math.floor(z0 / c); iz <= Math.floor(z1 / c); iz++) {
      const k = this.key(ix, iz); let l = this.m.get(k); if (!l) this.m.set(k, (l = [])); l.push(item);
    }
  }
  at(x, z) { return this.m.get(this.key(Math.floor(x / this.cell), Math.floor(z / this.cell))) || []; }
}

// ---------- the campus scene ----------
function* buildCampusGen(C, uni, o) {
  let tS = performance.now(); const over = () => performance.now() - tS > 20;
  const dark = !!o.dark, low = !!o.low, seed = hash(C.id || "campus"), WP = o.pal, cp = h => col3(h), pick3 = (arr, t) => col3(arr[Math.floor(t * arr.length) % arr.length]);
  const U = { uNight: { value: dark ? 1 : 0 }, uTime: { value: 0 }, uSel: { value: -1 }, uHover: { value: -1 }, uSelCol: { value: -1 }, uGlow: { value: new THREE.Color(dark ? "#45e0ff" : "#2b5fd9") } };
  const group = new THREE.Group(); group.name = "ucv-campus";
  const colleges = (uni && uni.colleges) || [];
  const cColour = [];
  // subject colours first, so a college keeps its natural colour; a clash takes the first unused palette colour
  const want = colleges.map((c, i) => collegeColour(c.name, i));
  const firstOf = k => want.indexOf(k);
  colleges.forEach((c, i) => { let k = want[i]; if (firstOf(k) !== i || cColour.includes(k)) k = PAL.find(p => !want.includes(p) && !cColour.includes(p)) || PAL.find(p => !cColour.includes(p)) || k; cColour.push(k); });

  // buildings: meta first
  const B = [];
  const CB = C.buildings || [];
  for (let bid = 0; bid < CB.length; bid++) {
    const b = CB[bid];
    if (over()) { yield; tS = performance.now(); }
    if (!b || !b.p) continue;
    let ring = ringOf(b.p); if (ring.length < 3) continue;
    ring = ccw(ring);
    const area = Math.abs(sArea(ring)); if (area < 4) continue;
    const holes = (b.h || []).map(ringOf).filter(h => h.length > 2).map(h => ccw(h));
    const r = rng(seed ^ hash("b" + bid))();
    const { h, est } = heightOf(b, area, r);
    const bb = bboxOf(ring), [cx, cz] = centroid(ring), mr = minRect(ring);
    const name = b.n ? noDash(String(b.n).trim()) : null;
    // the faculty link comes from the building's own name only (see plainCollege); a link the data guessed is not used
    B.push({ bid, src: b, ring, holes, area, h, est, bb, cx, cz, mr, k: kindOf(b.k), name, col: plainCollege(name, colleges, uni), colBy: "name", r });
  }
  const majorCols = new Set(o.majorCols || []);
  for (const b of B) {
    const ci = [...majorCols].find(c => plainMatch(b.name, colleges[c], uni));
    b.mine = ci != null; if (b.mine && !majorCols.has(b.col)) b.col = ci;
  }
  const byBid = new Map(B.map(b => [b.bid, b]));
  const lm = C.landmark && byBid.has(C.landmark.b) ? C.landmark : null;

  const W = new SolidKit(), RF = new SolidKit();
  const glowCol = new THREE.Color();
  for (const b of B) {
    if (over()) { yield; tS = performance.now(); }
    const pal = WALLS[b.k] || WALLS.other, rr = rng(seed ^ hash("c" + b.bid)), S = b.src || {};
    // walls: the OSM building:colour when it exists, else the kind's palette; glass and metal from building:material
    const mat = S.m === "glass" || S.m === "metal" ? S.m : null;
    const tagW = tagColour(S.bc);
    let wc = (tagW && mix3(tagW, col3("#e9dcc6"), 0.2)) || (mat === "glass" ? col3("#8fa6b2") : mat === "metal" ? col3("#c3c6c8") : col3(pal[Math.floor(rr() * pal.length)]));
    wc = shade(wc, 0.97 + rr() * 0.06); // a fixed tone shift of at most 6% per building
    if (!tagW && !mat) wc = mix3(wc, col3((dark ? KTINT.dark : KTINT.day)[b.k] || KTINT.day.other), dark ? 1 : 0.88); // v7: the kind reads at a glance
    else if (!mat) wc = mix3(wc, col3((dark ? KTINT.dark : KTINT.day)[b.k] || KTINT.day.other), dark ? 0.8 : 0.7); // v7 look fix: a mapped building:colour still takes its kind's hue, so the legend matches
    else if (dark) wc = mix3(wc, col3("#7d8fc4"), 0.5); // moonlit glass and metal, cooler and quieter
    if (B.length < 3 && b.col < 0 && !mat) wc = mix3(wc, col3(dark ? "#45e0ff" : "#2b5fd9"), dark ? 0.55 : 0.4); // v7: a campus of one or two mapped buildings: they carry the accent, so the eye finds them
    const acc = b.col >= 0 ? col3(cColour[b.col]) : wc;
    const style = mat === "glass" ? 4 : mat === "metal" ? 3 : b.k === "housing" ? 1 : b.k === "sports" ? 2 : (b.k === "service" || b.k === "parking" || b.k === "mosque") ? 3 : b.k === "other" ? (b.area < 160 ? 1 : 0) : 0;
    // window rows follow the real number of levels when the map gives it
    let fh = S.l > 0 ? clamp(b.h / S.l, 2.8, 5.5) : b.k === "housing" ? 3.3 : 3.6; if (b.h < fh + 0.8) fh = Math.max(2.6, b.h - 0.8);
    const BD = { bid: b.bid, col: b.col, fh, style, seed: rr(), H: b.h, acc, accS: b.col >= 0 ? 0.9 : 0 };
    b.wallColour = wc;
    if (lm && lm.b === b.bid) continue; // the hand-made model stands here instead
    W.walls(b.ring, 0, b.h, wc, BD);
    for (const hole of b.holes) W.walls(hole, 0, b.h, shade(wc, 0.86), BD, true); // courtyards sit in shade
    // roof: roof:colour when it exists; roof:shape skillion, pyramidal or dome when the map says so, else flat with a parapet
    const minD = Math.min(b.mr.L, b.mr.W);
    let roofC = (tagColour(S.rc) && mix3(tagColour(S.rc), col3("#ece6da"), 0.2)) || (b.k === "sports" ? col3("#b9c7d2") : b.k === "housing" ? (dark ? mix3(wc, col3("#ffc04d"), 0.2) : mix3(wc, col3("#fff4e0"), 0.3)) : mix3(wc, col3("#ffffff"), 0.3));
    roofC = shade(roofC, 0.95 + rr() * 0.05);
    if (dark && S.rc) roofC = mix3(roofC, col3("#9aa8d8"), 0.5);
    if (dark && !S.rc) roofC = mix3(wc, col3("#e6eeff"), 0.2); // lighter tops, the hue kept
    const cope = b.col >= 0 ? mix3(wc, acc, 0.75) : shade(wc, 1.06);
    const rs = String(S.rs || "").toLowerCase();
    if ((rs === "skillion" || rs === "pyramidal" || rs === "hipped" || rs === "dome") && b.ring.length >= 3 && b.ring.length < 400) {
      const ca = Math.cos(b.mr.a), sa = Math.sin(b.mr.a), roofWall = shade(wc, 0.94);
      const triN = (A, Bv, Cv, c) => { // a triangle facing up and out, its normal from its corners
        const ux = Bv[0] - A[0], uy = Bv[1] - A[1], uz = Bv[2] - A[2], vx = Cv[0] - A[0], vy = Cv[1] - A[1], vz = Cv[2] - A[2];
        let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; [Bv, Cv] = [Cv, Bv]; }
        const l = Math.hypot(nx, ny, nz) || 1; RF.tri([A[0], A[1], A[2], 0, -99, 0], [Bv[0], Bv[1], Bv[2], 0, -99, 0], [Cv[0], Cv[1], Cv[2], 0, -99, 0], [nx / l, ny / l, nz / l], c, BD);
      };
      if (rs === "skillion") { // one slope across the short side, with the raised wall strips under it
        const rise = clamp(b.mr.W * 0.12, 0.8, 3.5), yAt = p => b.h + rise * clamp((-(p[0] - b.mr.cx) * sa + (p[1] - b.mr.cz) * ca) / Math.max(b.mr.W, 1) + 0.5, 0, 1);
        const { pts, faces } = triangulate(b.ring, b.holes);
        for (const f of faces) { const q = f.map(i => [pts[i].x, yAt([pts[i].x, pts[i].y]), pts[i].y]); triN(q[0], q[1], q[2], roofC); }
        for (let i = 0; i < b.ring.length; i++) {
          const a = b.ring[i], c = b.ring[(i + 1) % b.ring.length], ya = yAt(a), yc = yAt(c), L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 0.05) continue;
          const n = [(c[1] - a[1]) / L, 0, -(c[0] - a[0]) / L];
          RF.tri([a[0], b.h, a[1], 0, -99, 0], [c[0], yc, c[1], 0, -99, 0], [c[0], b.h, c[1], 0, -99, 0], n, roofWall, BD);
          RF.tri([a[0], b.h, a[1], 0, -99, 0], [a[0], ya, a[1], 0, -99, 0], [c[0], yc, c[1], 0, -99, 0], n, roofWall, BD);
        }
        b.top = b.h + rise;
      } else if (rs === "dome") {
        RF.flat(b.ring, b.holes, b.h, roofC, BD);
        const dr = clamp(minD * 0.45, 2, 30); let mx = b.mr.cx, mz = b.mr.cz; if (!pip(mx, mz, b.ring)) { mx = b.cx; mz = b.cz; }
        RF.geom(new THREE.SphereGeometry(dr, 20, 8, 0, TAU, 0, Math.PI / 2), new THREE.Matrix4().makeTranslation(mx, b.h, mz), roofC, BD);
        b.top = b.h + dr;
      } else { // pyramidal and hipped: every edge rises to one peak over the middle of the footprint
        const rise = clamp(minD * 0.28, 1.2, 9); let px = b.mr.cx, pz = b.mr.cz; if (!pip(px, pz, b.ring)) { px = b.cx; pz = b.cz; }
        for (let i = 0; i < b.ring.length; i++) { const a = b.ring[i], c = b.ring[(i + 1) % b.ring.length]; triN([a[0], b.h, a[1]], [c[0], b.h, c[1]], [px, b.h + rise, pz], shade(roofC, 0.9 + 0.1 * ((i % 2) ? 1 : 0.85))); }
        b.top = b.h + rise;
      }
      b.top = b.top || b.h;
      continue;
    }
    const inset = minD >= 6 && b.ring.length < 400 ? offsetRing(b.ring, -0.55) : null;
    const okInset = inset && sArea(inset) > Math.abs(sArea(b.ring)) * 0.35;
    if (okInset) {
      const yR = b.h - 0.55;
      for (let i = 0; i < b.ring.length; i++) {
        const a = b.ring[i], c = b.ring[(i + 1) % b.ring.length], ai = inset[i], ci = inset[(i + 1) % b.ring.length];
        RF.tri([a[0], b.h, a[1]], [ci[0], b.h, ci[1]], [c[0], b.h, c[1]], [0, 1, 0], cope, BD);
        RF.tri([a[0], b.h, a[1]], [ai[0], b.h, ai[1]], [ci[0], b.h, ci[1]], [0, 1, 0], cope, BD);
      }
      RF.walls(inset, yR, b.h, shade(roofC, 0.92), BD, true, false);
      RF.flat(inset, b.holes, yR, roofC, BD);
      // rooftop plant: cooling units and a stair box on bigger roofs
      const n = b.area > 3000 ? 4 : b.area > 900 ? 2 : b.area > 350 ? 1 : 0;
      for (let i = 0; i < n; i++) {
        const u = (rr() - 0.5) * b.mr.L * 0.6, v = (rr() - 0.5) * b.mr.W * 0.5, ca = Math.cos(b.mr.a), sa = Math.sin(b.mr.a);
        const x = b.mr.cx + u * ca - v * sa, z = b.mr.cz + u * sa + v * ca;
        if (!pip(x, z, inset)) continue;
        const big = i === 0 && b.area > 900 && b.k !== "sports";
        RF.box(x, z, big ? 6 : 2.6, big ? 4.5 : 1.8, yR, big ? 3 : 1.3, -b.mr.a, big ? shade(wc, 0.98) : col3("#c2c4c6"), BD);
      }
    } else {
      RF.flat(b.ring, b.holes, b.h, roofC, BD);
    }
    if (b.k === "mosque") { // a dome and a minaret make it recognisable from above
      const dr = clamp(Math.sqrt(b.area) * 0.2, 3, 10), white = col3("#f7f3ea"), y0 = okInset ? b.h - 0.55 : b.h;
      let mx = b.cx, mz = b.cz; if (!pip(mx, mz, b.ring)) { mx = b.mr.cx; mz = b.mr.cz; }
      RF.geom(new THREE.CylinderGeometry(dr * 0.92, dr * 0.92, dr * 0.35, 20), new THREE.Matrix4().makeTranslation(mx, y0 + dr * 0.175, mz), white, BD);
      RF.geom(new THREE.SphereGeometry(dr, 20, 8, 0, TAU, 0, Math.PI / 2), new THREE.Matrix4().makeTranslation(mx, y0 + dr * 0.35, mz), white, BD);
      let far = b.ring[0], fd = 0; for (const p of b.ring) { const d = Math.hypot(p[0] - mx, p[1] - mz); if (d > fd) { fd = d; far = p; } }
      const t = Math.max(0, (fd - 2.4) / fd), px = mx + (far[0] - mx) * t, pz = mz + (far[1] - mz) * t, mh = b.h + clamp(dr * 2.6, 12, 26);
      RF.geom(new THREE.CylinderGeometry(1.1, 1.4, mh, 10), new THREE.Matrix4().makeTranslation(px, mh / 2, pz), white, BD);
      RF.geom(new THREE.CylinderGeometry(1.7, 1.7, 0.8, 10), new THREE.Matrix4().makeTranslation(px, mh * 0.78, pz), white, BD);
      RF.geom(new THREE.ConeGeometry(1.2, 3.2, 10), new THREE.Matrix4().makeTranslation(px, mh + 1.6, pz), col3("#e9e1cf"), BD);
      b.top = Math.max(b.h + dr * 1.35, mh);
    }
    b.top = b.top || b.h;
  }
  glowCol.set(dark ? "#45e0ff" : "#2b5fd9");
  yield; tS = performance.now();
  const wallMat = buildingMaterial(U, true), roofMat = buildingMaterial(U, false);
  const wallMesh = new THREE.Mesh(W.geo(), wallMat); wallMesh.castShadow = true; wallMesh.name = "walls";
  const roofMesh = new THREE.Mesh(RF.geo(), roofMat); roofMesh.castShadow = true; roofMesh.name = "roofs";
  group.add(wallMesh, roofMesh);

  // ---------- ground ----------
  const ext = Math.max(C.size?.w || 600, C.size?.d || 600, 400);
  const boundary = C.boundary && C.boundary.length >= 6 ? ccw(ringOf(C.boundary)) : null;
  const G1 = new FlatKit(), G2 = new FlatKit(), SK = new FlatKit(true);
  const campusGround = cp(WP.campus);
  // the campus area: centred on the buildings, wide enough for all of them (trees and lights stay inside it)
  let px0 = 1e9, pz0 = 1e9, px1 = -1e9, pz1 = -1e9;
  for (const b of B) { px0 = Math.min(px0, b.bb[0]); pz0 = Math.min(pz0, b.bb[1]); px1 = Math.max(px1, b.bb[2]); pz1 = Math.max(pz1, b.bb[3]); }
  if (boundary) { const bb = bboxOf(boundary); px0 = Math.min(px0, bb[0]); pz0 = Math.min(pz0, bb[1]); px1 = Math.max(px1, bb[2]); pz1 = Math.max(pz1, bb[3]); }
  if (px0 > px1) { px0 = pz0 = -150; px1 = pz1 = 150; }
  const PC = [(px0 + px1) / 2, (pz0 + pz1) / 2];
  let PR = 0;
  for (const b of B) for (const p of b.ring) PR = Math.max(PR, Math.hypot(p[0] - PC[0], p[1] - PC[1]));
  if (boundary) for (const p of boundary) PR = Math.max(PR, Math.hypot(p[0] - PC[0], p[1] - PC[1]));
  PR = Math.max(PR + 70, 180);
  const inPlinth = (x, z, m = 0) => Math.hypot(x - PC[0], z - PC[1]) < PR - m;
  { // v7 look: a soft glowing ring on the ground around the campus (static: no frame is drawn for it when idle)
    const RW = PR + 80, rg = new THREE.PlaneGeometry(RW * 2, RW * 2); rg.rotateX(-Math.PI / 2); rg.translate(PC[0], 0.6, PC[1]);
    const ringMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: dark ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false,
      uniforms: { uCol: { value: new THREE.Color(dark ? "#45e0ff" : "#2b5fd9") }, uR: { value: PR }, uW: { value: RW }, uA: { value: dark ? 0.7 : 0.55 } },
      vertexShader: "varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform vec3 uCol; uniform float uR, uW, uA; varying vec2 vP; void main(){ float r = length(vP) * uW, d = r - uR; float core = exp(-d * d / 9.0), halo = exp(-d * d / 900.0) * 0.35 + (d < 0.0 ? exp(d / 60.0) * 0.06 : 0.0); float a = (core + halo) * uA; if (a < 0.004) discard; gl_FragColor = vec4(uCol, a);\n#include <colorspace_fragment>\n}" });
    const ringMesh = new THREE.Mesh(rg, ringMat); ringMesh.name = "glowRing"; ringMesh.renderOrder = 3; ringMesh.frustumCulled = false; group.add(ringMesh);
  }
  // the land around the campus, as on the map: one wide disc of the map's ground tones that fades into the same haze
  const LR = Math.max(PR * 7, 4000), land = new THREE.BufferGeometry();
  {
    // a few rings so the tone can vary softly (a cheap stand-in for the map's dunes); the centre keeps the campus tone
    const rings = [0, PR * 0.9, PR * 1.4, PR * 2.2, PR * 3.4, LR * 0.6, LR], segs = 72, pos = [], colA = [], idx = [];
    const tone = (x, z, r) => {
      const n = 0.5 + 0.25 * Math.sin(x * 0.0041 + seed % 7) * Math.cos(z * 0.0037 - seed % 5) + 0.25 * Math.sin((x + z) * 0.0013 + 1.7);
      const a = cp(WP.land[0]), b = cp(WP.land[1]), c = cp(WP.land[2]), base = mix3(mix3(a, b, clamp(n, 0, 1)), c, clamp((r - PR) / (PR * 6), 0, 0.6));
      return r < PR * 1.2 ? mix3(base, mix3(cp(WP.land[0]), campusGround, 0.35), clamp(1 - (r - PR * 0.9) / (PR * 0.3), 0, 1)) : base;
    };
    for (let ri = 0; ri < rings.length; ri++) for (let s = 0; s < segs; s++) {
      const a = (s / segs) * TAU, r = rings[ri], x = PC[0] + Math.cos(a) * r, z = PC[1] + Math.sin(a) * r;
      pos.push(x, 0, z); colA.push(...tone(x, z, r));
    }
    for (let ri = 0; ri + 1 < rings.length; ri++) for (let s = 0; s < segs; s++) {
      const a = ri * segs + s, b = ri * segs + ((s + 1) % segs), c = (ri + 1) * segs + s, d = (ri + 1) * segs + ((s + 1) % segs);
      idx.push(a, c, b, b, c, d);
    }
    land.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); land.setAttribute("color", new THREE.Float32BufferAttribute(colA, 3));
    const N = new Float32Array(pos.length); for (let i = 1; i < N.length; i += 3) N[i] = 1; land.setAttribute("normal", new THREE.BufferAttribute(N, 3)); land.setIndex(idx);
  }
  if (boundary) { G1.poly(boundary, null, campusGround); }
  const keep = r => { const c = centroid(r); return inPlinth(c[0], c[1], 2); };
  const greens = (C.greens || []).map(g => ccw(ringOf(g.p))).filter(r => r.length > 2 && keep(r));
  const water = (C.water || []).map(g => ccw(ringOf(g.p))).filter(r => r.length > 2 && keep(r));
  const pitches = (C.pitches || []).map(g => ccw(ringOf(g.p))).filter(r => r.length > 2 && keep(r));
  const parking = (C.parking || []).map(g => ccw(ringOf(g.p))).filter(r => r.length > 2 && keep(r));
  greens.forEach((g, i) => { const t = rng(seed ^ hash("g" + i))(); G1.poly(g, null, pick3(WP.green, t)); });
  const asphalt = cp(WP.road), bay = cp(WP.bay);
  parking.forEach(p => G1.poly(p, null, cp(WP.parking)));
  pitches.forEach((p, i) => {
    const area = Math.abs(sArea(p)), t = rng(seed ^ hash("p" + i))();
    const surf = area < 700 ? WP.pitchS[t < 0.5 ? 0 : 1] : WP.pitchG;
    G1.poly(p, null, col3(surf));
    if (area > 1500) { // mowing stripes inside the rectangle
      const mr = minRect(p), ca = Math.cos(mr.a), sa = Math.sin(mr.a), n = Math.max(4, Math.round(mr.L / 9)), sw = (mr.L - 4) / n;
      for (let k = 0; k < n; k += 2) {
        const u0 = -mr.L / 2 + 2 + k * sw, u1 = u0 + sw, v = mr.W / 2 - 2;
        const P = (u, vv) => [mr.cx + u * ca - vv * sa, mr.cz + u * sa + vv * ca];
        G1.quad(P(u0, -v), P(u1, -v), P(u1, v), P(u0, v), cp(WP.stripe));
      }
    }
  });
  // parking bays: short stripes across the long side
  const bays = [];
  for (const p of parking) {
    if (over()) { yield; tS = performance.now(); }
    const mr = minRect(p); if (mr.L < 8 || mr.W < 4.5) continue;
    const ca = Math.cos(mr.a), sa = Math.sin(mr.a);
    for (let t = -mr.L / 2 + 1.3; t <= mr.L / 2 - 1.3; t += 2.6) {
      // intersect the line u = t with the polygon, in (u, v) space
      const vs = [];
      for (let i = 0; i < p.length; i++) {
        const A = p[i], Bq = p[(i + 1) % p.length];
        const ua = (A[0] - mr.cx) * ca + (A[1] - mr.cz) * sa, ub = (Bq[0] - mr.cx) * ca + (Bq[1] - mr.cz) * sa;
        if ((ua > t) === (ub > t)) continue;
        const va = -(A[0] - mr.cx) * sa + (A[1] - mr.cz) * ca, vb = -(Bq[0] - mr.cx) * sa + (Bq[1] - mr.cz) * ca;
        vs.push(va + ((t - ua) / (ub - ua)) * (vb - va));
      }
      vs.sort((a, b) => a - b);
      const P = (u, v) => [mr.cx + u * ca - v * sa, mr.cz + u * sa + v * ca];
      for (let i = 0; i + 1 < vs.length; i += 2) {
        const v0 = vs[i] + 0.3, v1 = vs[i + 1] - 0.3, len = v1 - v0; if (len < 4) continue;
        const parts = len > 13 ? [[v0, v0 + 4.8], [v1 - 4.8, v1]] : [[v0, v1]];
        for (const [a, b] of parts) {
          const s = P(t, a), e = P(t, b); G2.seg(s[0], s[1], e[0], e[1], 0.16, bay);
          if (t + 2.6 <= mr.L / 2 - 1.3 && b - a >= 4.6) { const c = P(t + 1.3, (a + b) / 2); bays.push([c[0], c[1], mr.a, b - a]); } // a car fits between this stripe and the next
        }
      }
    }
  }
  // paths: footpaths first, then roads on top, then road markings
  // paths are cut well outside the campus, where the haze takes over
  const RC = PR * 1.6, cut = (a, b) => { // point where segment a (inside) -> b (outside) meets the circle
    const dx = b[0] - a[0], dz = b[1] - a[1], fx = a[0] - PC[0], fz = a[1] - PC[1], A = dx * dx + dz * dz, Bq = 2 * (fx * dx + fz * dz), Cq = fx * fx + fz * fz - RC * RC;
    const t = (-Bq + Math.sqrt(Math.max(0, Bq * Bq - 4 * A * Cq))) / (2 * A || 1); return [a[0] + dx * t, a[1] + dz * t];
  };
  const paths = [];
  for (const p of C.paths || []) {
    if (over()) { yield; tS = performance.now(); }
    const pts = []; const raw = []; const f = p.p || [];
    for (let i = 0; i + 1 < f.length; i += 2) { const x = +f[i], z = +f[i + 1]; if (isFinite(x) && isFinite(z)) raw.push([x, z]); }
    const k = p.k === "foot" ? "foot" : "road", w = clamp(+p.w || (k === "foot" ? 2.5 : 6), 1, 24);
    let run = [];
    const flush = () => { if (run.length > 1) paths.push({ pts: run, k, w }); run = []; };
    for (let i = 0; i < raw.length; i++) {
      const q = raw[i], inside = Math.hypot(q[0] - PC[0], q[1] - PC[1]) < RC, prev = raw[i - 1];
      const prevIn = prev && Math.hypot(prev[0] - PC[0], prev[1] - PC[1]) < RC;
      if (inside) { if (prev && !prevIn) run.push(cut(q, prev)); run.push(q); }
      else { if (prev && prevIn) run.push(cut(prev, q)); flush(); }
    }
    flush(); pts.length = 0;
  }
  const pave = cp(WP.pave), paveEdge = cp(WP.paveEdge);
  for (const p of paths) if (p.k === "foot") { G2.line(p.pts, p.w + 0.5, paveEdge); }
  for (const p of paths) if (p.k === "foot") { G2.line(p.pts, p.w, pave); }
  for (const p of paths) if (p.k === "road") G2.line(p.pts, p.w + 1.4, cp(WP.roadEdge));
  for (const p of paths) if (p.k === "road") G2.line(p.pts, p.w, asphalt);
  const dash = cp(WP.dash);
  for (const p of paths) {
    if (p.k !== "road" || p.w < 6.5) continue;
    let carry = 0;
    for (let i = 0; i + 1 < p.pts.length; i++) {
      const [x0, z0] = p.pts[i], [x1, z1] = p.pts[i + 1], l = Math.hypot(x1 - x0, z1 - z0);
      for (let s = carry; s < l; s += 9) { const e = Math.min(l, s + 3.5), a = s / l, b = e / l; G2.seg(lerp(x0, x1, a), lerp(z0, z1, a), lerp(x0, x1, b), lerp(z0, z1, b), 0.22, dash); }
      carry = ((carry - l) % 9 + 9) % 9;
    }
  }
  // pitch lines
  const lineC = cp(WP.pitchLine);
  for (const p of pitches) {
    const mr = minRect(p), area = Math.abs(sArea(p)); if (mr.L < 10) continue;
    const ca = Math.cos(mr.a), sa = Math.sin(mr.a), P = (u, v) => [mr.cx + u * ca - v * sa, mr.cz + u * sa + v * ca];
    const m = area > 1500 ? 2 : 0.8, hl = mr.L / 2 - m, hw = mr.W / 2 - m, lw = area > 1500 ? 0.3 : 0.18;
    const cs = [P(-hl, -hw), P(hl, -hw), P(hl, hw), P(-hl, hw)];
    for (let i = 0; i < 4; i++) G2.seg(cs[i][0], cs[i][1], cs[(i + 1) % 4][0], cs[(i + 1) % 4][1], lw, lineC);
    const a = P(0, -hw), b = P(0, hw); G2.seg(a[0], a[1], b[0], b[1], lw, lineC);
    const cr = Math.min(hw * 0.35, 9.15);
    if (cr > 1.5) for (let i = 0; i < 24; i++) { const q0 = P(Math.cos((i / 24) * TAU) * cr, Math.sin((i / 24) * TAU) * cr), q1 = P(Math.cos(((i + 1) / 24) * TAU) * cr, Math.sin(((i + 1) / 24) * TAU) * cr); G2.seg(q0[0], q0[1], q1[0], q1[1], lw, lineC); }
    if (area > 3000) for (const sgn of [-1, 1]) { const bw = Math.min(hw * 0.6, 20), bd = Math.min(hl * 0.3, 16), e = sgn * hl, q = [P(e, -bw), P(e - sgn * bd, -bw), P(e - sgn * bd, bw), P(e, bw)]; for (let i = 0; i < 3; i++) G2.seg(q[i][0], q[i][1], q[i + 1][0], q[i + 1][1], lw, lineC); }
  }
  if (boundary) G2.ring(boundary, 1.2, cp(WP.boundary));
  // soft contact shadows around every building
  for (const b of B) {
    if (over()) { yield; tS = performance.now(); }
    if (lm && lm.b === b.bid) continue;
    const d = clamp(b.h * 0.22, 1.2, 5), out = offsetRing(b.ring, d), a0 = dark ? 0.42 : 0.34;
    for (let i = 0; i < b.ring.length; i++) {
      const p = b.ring[i], q = b.ring[(i + 1) % b.ring.length], po = out[i], qo = out[(i + 1) % b.ring.length];
      SK.v(p[0], p[1], [0.12, 0.1, 0.08], a0); SK.v(qo[0], qo[1], [0.12, 0.1, 0.08], 0); SK.v(q[0], q[1], [0.12, 0.1, 0.08], a0);
      SK.v(p[0], p[1], [0.12, 0.1, 0.08], a0); SK.v(po[0], po[1], [0.12, 0.1, 0.08], 0); SK.v(qo[0], qo[1], [0.12, 0.1, 0.08], 0);
    }
  }
  // the ground is flat, so it needs no lighting: plain colours, drawn in layers without depth. Sun shadows fall on one
  // transparent catcher over the campus, the only surface that reads the shadow map (cheap on integrated graphics).
  yield; tS = performance.now();
  const gMat = () => new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, depthTest: false, depthWrite: false });
  const g1 = new THREE.Mesh(G1.geo(), gMat()); g1.renderOrder = -10; g1.receiveShadow = true; g1.name = "ground";
  const wk = new FlatKit(); for (const w of water) wk.poly(w, null, [1, 1, 1]);
  const wMesh = new THREE.Mesh(wk.geo(), waterMaterial(U)); wMesh.renderOrder = -9; wMesh.name = "water"; wMesh.visible = water.length > 0;
  const g2 = new THREE.Mesh(G2.geo(), gMat()); g2.renderOrder = -8; g2.receiveShadow = true; g2.name = "paths";
  const sk = new THREE.Mesh(SK.geo(), new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthTest: true, depthWrite: false, side: THREE.DoubleSide, fog: false })); sk.renderOrder = -7; sk.name = "contact";
  const landMesh = new THREE.Mesh(land, gMat()); landMesh.renderOrder = -12; landMesh.receiveShadow = true; landMesh.name = "land";
  const catcherGeo = new THREE.CircleGeometry(PR * 1.02, 64); catcherGeo.rotateX(-Math.PI / 2); catcherGeo.translate(PC[0], 0.05, PC[1]);
  const catcher = new THREE.Mesh(catcherGeo, new THREE.ShadowMaterial({ color: dark ? "#000a0c" : "#3a2814", opacity: dark ? 0.4 : 0.26, depthWrite: false }));
  catcher.receiveShadow = true; catcher.renderOrder = -6; catcher.name = "shadows";
  group.add(landMesh, g1, wMesh, g2, sk, catcher);

  // ---------- trees, palms, lamps, cars and people: added after the first picture, in small slices (see refine) ----------
  const tr = rng(seed ^ 0x51ab);
  const trees = [], palms = [], lamps = [];
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v3 = new THREE.Vector3(), s3 = new THREE.Vector3();
  function inst(geo, mat, list, fn, shadow) {
    const im = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length)); im.count = list.length;
    list.forEach((t, i) => fn(t, i, im)); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.castShadow = !!shadow; im.computeBoundingSphere(); return im;
  }
  const people = { body: null, head: null, list: [], walkers: [] };
  let cars = null, lampPts = null;
  const counts = { trees: 0, palms: 0, lamps: 0, cars: 0, people: 0 };
  // a generator: each next() does a small piece of work, so the page never stalls; the caller adds what it returns
  function* refine() {
    const bGrid = new Grid(24), oGrid = new Grid(24), sGrid = new Grid(24);
    for (const b of B) bGrid.add(b, b.bb[0] - 3, b.bb[1] - 3, b.bb[2] + 3, b.bb[3] + 3);
    for (const r of [...water, ...pitches, ...parking]) { const bb = bboxOf(r); oGrid.add({ r, bb }, bb[0], bb[1], bb[2], bb[3]); }
    for (const p of paths) for (let i = 0; i + 1 < p.pts.length; i++) {
      const [x0, z0] = p.pts[i], [x1, z1] = p.pts[i + 1], hw = p.w / 2;
      sGrid.add({ x0, z0, x1, z1, hw, foot: p.k === "foot" }, Math.min(x0, x1) - hw, Math.min(z0, z1) - hw, Math.max(x0, x1) + hw, Math.max(z0, z1) + hw);
    }
    yield null;
    const free = (x, z, gap) => {
      for (const b of bGrid.at(x, z)) {
        if (x < b.bb[0] - gap || x > b.bb[2] + gap || z < b.bb[1] - gap || z > b.bb[3] + gap) continue;
        if (pip(x, z, b.ring)) return false;
        for (let i = 0; i < b.ring.length; i++) { const p = b.ring[i], q2 = b.ring[(i + 1) % b.ring.length]; if (segDist(x, z, p[0], p[1], q2[0], q2[1]) < gap) return false; }
      }
      for (const o2 of oGrid.at(x, z)) if (x >= o2.bb[0] && x <= o2.bb[2] && z >= o2.bb[1] && z <= o2.bb[3] && pip(x, z, o2.r)) return false;
      for (const s of sGrid.at(x, z)) if (segDist(x, z, s.x0, s.z0, s.x1, s.z1) < s.hw + 1.1) return false;
      return true;
    };
    // fewer trees than the first pass (they were most of the triangles); buildings keep every wall
    const maxTrees = low ? 480 : 1300;
    let n = 0;
    for (const g of greens) {
      const bb = bboxOf(g), area = Math.abs(sArea(g)); if (area < 25) continue;
      const sp = (area > 40000 ? 19 : area > 6000 ? 14 : 11) * (low ? 2.0 : 1.4);
      for (let x = bb[0] + sp / 2; x < bb[2]; x += sp) for (let z = bb[1] + sp / 2; z < bb[3]; z += sp) {
        if (trees.length + palms.length > maxTrees) break;
        const jx = x + (tr() - 0.5) * sp * 0.8, jz = z + (tr() - 0.5) * sp * 0.8, keepIt = tr();
        if (keepIt > 0.62 || !inPlinth(jx, jz, 5) || !pip(jx, jz, g) || !free(jx, jz, 2.6)) continue;
        (tr() < 0.36 ? palms : trees).push([jx, jz, 0.75 + tr() * 0.6, tr()]);
        if (++n % 60 === 0) yield null;
      }
      if (++n % 60 === 0) yield null;
    }
    for (const p of paths) {
      const road = p.k === "road", step = (road ? 17 : 23) * (low ? 1.8 : 1.15), off = p.w / 2 + (road ? 2.4 : 1.8);
      let carry = tr() * step;
      for (let i = 0; i + 1 < p.pts.length; i++) {
        const [x0, z0] = p.pts[i], [x1, z1] = p.pts[i + 1], l = Math.hypot(x1 - x0, z1 - z0); if (l < 0.5) continue;
        const nx = -(z1 - z0) / l, nz = (x1 - x0) / l;
        for (let s = carry; s < l; s += step) {
          const x = lerp(x0, x1, s / l), z = lerp(z0, z1, s / l);
          if (boundary && !pip(x, z, boundary)) continue;
          if (!inPlinth(x, z, 5)) continue;
          for (const side of road ? [1, -1] : [tr() < 0.5 ? 1 : -1]) {
            const px = x + nx * off * side, pz = z + nz * off * side;
            if (trees.length + palms.length < maxTrees && (road || tr() < 0.5) && free(px, pz, 2.2)) (road ? palms : trees).push([px, pz, road ? 0.9 + tr() * 0.25 : 0.7 + tr() * 0.4, tr()]);
          }
          const lx = x - nx * (p.w / 2 + 0.9), lz = z - nz * (p.w / 2 + 0.9);
          if (lamps.length < (low ? 300 : 1200) && (road || tr() < 0.7)) lamps.push([lx, lz]);
          if (++n % 80 === 0) yield null;
        }
        carry = ((carry - l) % step + step) % step;
      }
    }
    // trees: low-poly crowns and open trunks; palms: a trunk and six drooping fronds. One instanced mesh each.
    const out = [];
    const treeCols = WP.tree.map(h => new THREE.Color(h)), palmCols = WP.palm.map(h => new THREE.Color(h));
    const crownGeo = new THREE.IcosahedronGeometry(1, 0);
    out.push(inst(crownGeo, new THREE.MeshLambertMaterial({ flatShading: true }), trees, (t, i, im) => {
      const s = t[2] * 3.1; e.set((t[3] - 0.5) * 0.2, t[3] * TAU, 0); q.setFromEuler(e);
      m4.compose(v3.set(t[0], 2.6 * t[2] + s * 0.7, t[1]), q, s3.set(s, s * (0.82 + t[3] * 0.22), s)); im.setMatrixAt(i, m4);
      im.setColorAt(i, treeCols[Math.floor(t[3] * treeCols.length) % treeCols.length]);
    }, true));
    const trunkGeo = new THREE.CylinderGeometry(0.16, 0.26, 1, 5, 1, true); trunkGeo.translate(0, 0.5, 0);
    const allTrunks = trees.map(t => [t[0], t[1], t[2], t[3], 0]).concat(palms.map(t => [t[0], t[1], t[2], t[3], 1]));
    out.push(inst(trunkGeo, new THREE.MeshLambertMaterial({ color: WP.trunk }), allTrunks, (t, i, im) => {
      const palm = t[4] === 1, h = palm ? 7 + t[3] * 4 : 2.9 * t[2], w = palm ? 1.2 : t[2] * 1.4;
      e.set(palm ? (t[3] - 0.5) * 0.16 : 0, t[3] * TAU, palm ? (t[3] - 0.5) * 0.12 : 0); q.setFromEuler(e);
      m4.compose(v3.set(t[0], 0, t[1]), q, s3.set(w, h * (palm ? t[2] : 1), w)); im.setMatrixAt(i, m4);
    }, false));
    const fp = [];
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU + (k % 2) * 0.2, ca = Math.cos(a), sa = Math.sin(a), L = 3.4 + (k % 3) * 0.3, wd = 0.55;
      const tip = [ca * L, -1.3, sa * L], mid = [ca * L * 0.5, 0.35, sa * L * 0.5], l1 = [mid[0] - sa * wd, mid[1], mid[2] + ca * wd], r1 = [mid[0] + sa * wd, mid[1], mid[2] - ca * wd];
      fp.push(0, 0, 0, ...l1, ...mid, 0, 0, 0, ...mid, ...r1, ...l1, ...tip, ...mid, ...mid, ...tip, ...r1);
    }
    const frondGeo = new THREE.BufferGeometry(); frondGeo.setAttribute("position", new THREE.Float32BufferAttribute(fp, 3)); frondGeo.computeVertexNormals();
    out.push(inst(frondGeo, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, flatShading: true }), palms, (t, i, im) => {
      const h = (7 + t[3] * 4) * t[2]; e.set((t[3] - 0.5) * 0.16, t[3] * TAU, (t[3] - 0.5) * 0.12); q.setFromEuler(e);
      v3.set(0, h, 0).applyEuler(e); m4.compose(v3.set(t[0] + v3.x, v3.y, t[1] + v3.z), q, s3.set(t[2], t[2], t[2])); im.setMatrixAt(i, m4);
      im.setColorAt(i, palmCols[Math.floor(t[3] * palmCols.length) % palmCols.length]);
    }, true));
    counts.trees = trees.length; counts.palms = palms.length;
    out.forEach((m, i) => { m.name = ["crowns", "trunks", "fronds"][i]; });
    yield out;

    // parked cars: instanced boxes in the parking bays, about six in ten bays taken (the same every visit)
    const cr = rng(seed ^ 0xca75), carList = [];
    for (const b of bays) { if (cr() < 0.6) carList.push([b[0], b[1], b[2], cr(), cr()]); }
    const maxCars = low ? 140 : 420; if (carList.length > maxCars) carList.length = maxCars;
    if (carList.length) {
      const carGeo = mergeBoxes([[1.8, 0.78, 4.4, 0, 0.32, 0], [1.6, 0.6, 2.3, 0, 0.98, -0.15]]);
      const CARC = ["#f1f0ec", "#f1f0ec", "#e3e4e2", "#c9ccce", "#a9adb1", "#7d8288", "#3d4247", "#2b2e32", "#cbbd9f", "#8b9aa4", "#8e3d36", "#34506b"].map(h => new THREE.Color(h));
      cars = inst(carGeo, new THREE.MeshLambertMaterial({}), carList, (t, i, im) => {
        e.set(0, -t[2] + (t[3] < 0.5 ? 0 : Math.PI) + (t[4] - 0.5) * 0.08, 0); q.setFromEuler(e);
        m4.compose(v3.set(t[0], 0, t[1]), q, s3.set(1, 1, 1)); im.setMatrixAt(i, m4);
        im.setColorAt(i, CARC[Math.floor(t[4] * CARC.length) % CARC.length]);
      }, true);
      cars.name = "cars"; counts.cars = carList.length;
      yield [cars];
    }

    // people: small anonymous figures, one instanced mesh for clothes and one for heads. They walk the campus paths
    // and gather near teaching buildings and the library. No faces, no names.
    const inFoot = (x, z) => { for (const b of bGrid.at(x, z)) { if (x < b.bb[0] - 0.6 || x > b.bb[2] + 0.6 || z < b.bb[1] - 0.6 || z > b.bb[3] + 0.6) continue; if (pip(x, z, b.ring) && !b.holes.some(h => pip(x, z, h))) return true; for (let i = 0; i < b.ring.length; i++) { const a = b.ring[i], c = b.ring[(i + 1) % b.ring.length]; if (segDist(x, z, a[0], a[1], c[0], c[1]) < 0.6) return true; } } return false; };
    const runs = [];
    for (const p of paths) {
      if (p.k !== "foot") continue; const m = p.pts[Math.floor(p.pts.length / 2)];
      if (!inPlinth(m[0], m[1], 10) || (boundary && !pip(m[0], m[1], boundary))) continue;
      let cur = null; // keep only the stretches that stay outside every footprint
      for (let i = 1; i < p.pts.length; i++) {
        const a = p.pts[i - 1], b = p.pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / 1.5)); let ok = true;
        for (let j = 0; j <= n && ok; j++) if (inFoot(lerp(a[0], b[0], j / n), lerp(a[1], b[1], j / n))) ok = false;
        if (ok) { if (!cur) { cur = { k: p.k, w: p.w, pts: [a] }; runs.push(cur); } cur.pts.push(b); } else cur = null;
      }
    }
    const maxP = low ? 40 : 120, foot = runs.map(p => { const cum = [0]; for (let i = 1; i < p.pts.length; i++) cum.push(cum[i - 1] + Math.hypot(p.pts[i][0] - p.pts[i - 1][0], p.pts[i][1] - p.pts[i - 1][1])); return { p, cum, L: cum[cum.length - 1] }; }).filter(f => f.L > 12);
    const footLen = foot.reduce((s, f) => s + f.L, 0);
    const academic = B.filter(b => (b.k === "academic" || b.k === "library" || b.col >= 0) && b.area > 300 && !(lm && lm.b === b.bid)).sort((a, b) => b.area - a.area);
    const target = Math.round(clamp(academic.length * 2.2 + footLen / 40, B.length ? 10 : 0, maxP));
    const pr = rng(seed ^ 0x9e0b), list = [];
    // gatherings: two to four people just outside a building, on the side closest to a footpath
    for (const b of academic.slice(0, low ? 6 : 16)) {
      if (list.length >= target * 0.45) break;
      let best = null;
      for (let i = 0; i < b.ring.length; i++) {
        const a = b.ring[i], c = b.ring[(i + 1) % b.ring.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 4) continue;
        const nx = (c[1] - a[1]) / L, nz = -(c[0] - a[0]) / L, x = (a[0] + c[0]) / 2 + nx * 4.5, z = (a[1] + c[1]) / 2 + nz * 4.5;
        let d = 60; for (const s of sGrid.at(x, z)) if (s.foot) d = Math.min(d, segDist(x, z, s.x0, s.z0, s.x1, s.z1));
        const sc = d - L * 0.05; if (!best || sc < best.sc) best = { x, z, sc, nx, nz };
      }
      if (!best || !free(best.x, best.z, 0.8)) continue;
      const k = 2 + Math.floor(pr() * 3);
      for (let j = 0; j < k && list.length < target; j++) {
        const a = (j / k) * TAU + pr(), r = 0.9 + pr() * 0.5, x = best.x + Math.cos(a) * r, z = best.z + Math.sin(a) * r;
        list.push({ x, z, yaw: Math.atan2(best.x - x, best.z - z), walk: null, ph: pr() * TAU, c: pr(), hc: pr(), g: [best.x, best.z, best.nx, best.nz] });
      }
    }
    // walkers: spread along the footpaths by length, each with its own pace and side of the path
    if (foot.length) while (list.length < target) {
      let t = pr() * footLen, f = foot[0]; for (const g of foot) { if (t <= g.L) { f = g; break; } t -= g.L; }
      const w = { f, s: t, dir: pr() < 0.5 ? 1 : -1, v: 0.55 + pr() * 0.5, side: (pr() - 0.5) * f.p.w * 0.55 };
      list.push({ x: 0, z: 0, yaw: 0, walk: w, ph: pr() * TAU, c: pr(), hc: pr() });
    }
    if (list.length) {
      // a body that narrows to the feet, a waist and shoulders; the head stays a separate shape
      const bodyGeo = new THREE.LatheGeometry([[0.001, 0], [0.09, 0.02], [0.15, 0.45], [0.2, 0.82], [0.18, 1.0], [0.24, 1.3], [0.2, 1.42], [0.07, 1.47], [0.001, 1.48]].map(([x, y]) => new THREE.Vector2(x, y)), 6);
      const headGeo = new THREE.IcosahedronGeometry(0.14, 0); headGeo.translate(0, 1.62, 0);
      const CLOTH = ["#e9e4d8", "#f3f1ec", "#cfc6b4", "#9aa6a3", "#5f6f73", "#3f4a4f", "#2c3436", "#7c6a58", "#a3876b", "#6f7f6a", "#8a9bb0", "#b9a27e", "#46566b", "#c9b8a3"].map(h => new THREE.Color(h));
      const HEAD = ["#c79b7a", "#a77757", "#8a5e43", "#6b4a35", "#d7b08f", "#3a2e28", "#e9e2d6"].map(h => new THREE.Color(h));
      const mat = new THREE.MeshLambertMaterial({ flatShading: true });
      people.body = new THREE.InstancedMesh(bodyGeo, mat, list.length); people.head = new THREE.InstancedMesh(headGeo, mat.clone(), list.length);
      list.forEach((p, i) => { people.body.setColorAt(i, CLOTH[Math.floor(p.c * CLOTH.length) % CLOTH.length]); people.head.setColorAt(i, HEAD[Math.floor(p.hc * HEAD.length) % HEAD.length]); });
      people.body.name = "people"; people.head.name = "heads";
      for (const m of [people.body, people.head]) { m.castShadow = false; m.frustumCulled = false; m.instanceColor.needsUpdate = true; }
      people.list = list; people.walkers = list.filter(p => p.walk);
      placePeople(0);
      counts.people = list.length;
      yield [people.body, people.head];
    }

    // night: warm lamps along the paths (one point sprite each)
    if (dark && lamps.length) {
      const lp = new Float32Array(lamps.length * 3); lamps.forEach((l, i) => { lp[i * 3] = l[0]; lp[i * 3 + 1] = 4.2; lp[i * 3 + 2] = l[1]; });
      const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.BufferAttribute(lp, 3));
      lampPts = new THREE.Points(lg, new THREE.PointsMaterial({ map: glowTexture(), size: 12, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: "#ffc27a", fog: false }));
      lampPts.name = "lamps"; counts.lamps = lamps.length;
      yield [lampPts];
    }
  }
  // move the walkers dt seconds along their paths and write every figure's matrix
  const PS = 1.15; // a little larger than life, so a person still reads from a few hundred metres
  function placePeople(dt) {
    const L = people.list; if (!L.length || !people.body) return;
    for (let i = 0; i < L.length; i++) {
      const p = L[i], w = p.walk;
      let y = 0;
      if (w) {
        w.s += w.dir * w.v * dt;
        if (w.s > w.f.L) { w.s = w.f.L; w.dir = -1; } else if (w.s < 0) { w.s = 0; w.dir = 1; }
        const c = w.f.cum, pts = w.f.p.pts; let k = 1; while (k < c.length - 1 && c[k] < w.s) k++;
        const a = pts[k - 1], b = pts[k], seg = c[k] - c[k - 1] || 1, t = clamp((w.s - c[k - 1]) / seg, 0, 1);
        const dx = (b[0] - a[0]) / seg, dz = (b[1] - a[1]) / seg, side = w.side * w.dir;
        p.x = lerp(a[0], b[0], t) - dz * side; p.z = lerp(a[1], b[1], t) + dx * side; p.yaw = Math.atan2(dx * w.dir, dz * w.dir);
        if (dt > 0) { p.ph += dt * w.v * 7; y = Math.abs(Math.sin(p.ph)) * 0.05; }
      }
      e.set(0, p.yaw, 0); q.setFromEuler(e); m4.compose(v3.set(p.x, y, p.z), q, s3.set(PS, PS, PS));
      people.body.setMatrixAt(i, m4); people.head.setMatrixAt(i, m4);
    }
    people.body.instanceMatrix.needsUpdate = people.head.instanceMatrix.needsUpdate = true;
  }

  // landmark model on its footprint
  let landmark = null;
  if (lm && window.TryUAEBuildings && window.TryUAEBuildings.has && window.TryUAEBuildings.has(lm.model)) {
    try {
      const b = byBid.get(lm.b), mdl = window.TryUAEBuildings.build(lm.model, { dark, detail: low ? "low" : "high" });
      if (mdl) {
        const box = new THREE.Box3().setFromObject(mdl), sx = box.max.x - box.min.x, sz = box.max.z - box.min.z;
        const s = b.mr.L / Math.max(sx, sz, 0.1);
        mdl.scale.setScalar(s);
        mdl.rotation.y = -b.mr.a + (sz > sx ? Math.PI / 2 : 0);
        mdl.position.set(b.mr.cx, 0, b.mr.cz);
        mdl.traverse(x => { if (x.isMesh) { x.castShadow = true; x.userData.bid = b.bid; } });
        b.top = (box.max.y - box.min.y) * s; b.h = b.top;
        group.add(mdl); landmark = mdl;
      }
    } catch (err) { landmark = null; }
  }
  if (lm && !landmark) { // no model available: draw the plain block after all
    const b = byBid.get(lm.b), BD = { bid: b.bid, col: b.col, fh: 3.6, style: 0, seed: 0.5, H: b.h, acc: b.wallColour, accS: 0 };
    W.walls(b.ring, 0, b.h, b.wallColour, BD); RF.flat(b.ring, b.holes, b.h, b.wallColour, BD);
    wallMesh.geometry.dispose(); wallMesh.geometry = W.geo(); roofMesh.geometry.dispose(); roofMesh.geometry = RF.geo();
  }

  // a university or site with only a proven point: one plain pin on that point, nothing invented around it
  let pin = null;
  if (o.point) {
    const pc = dark ? "#45e0ff" : "#2b5fd9", pm = new THREE.MeshBasicMaterial({ color: pc });
    pin = new THREE.Group(); pin.name = "pin";
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 26, 10), pm); stem.position.y = 13;
    const head = new THREE.Mesh(new THREE.SphereGeometry(5.5, 20, 12), pm); head.position.y = 31;
    const dot = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: pc, transparent: true, opacity: 0.35, depthWrite: false }));
    dot.rotation.x = -Math.PI / 2; dot.position.y = 0.2; dot.renderOrder = -5;
    stem.castShadow = head.castShadow = true;
    pin.add(stem, head, dot); group.add(pin);
  }

  // extent for the camera: the boundary if there is one, else the buildings
  let bx = boundary ? bboxOf(boundary) : null;
  if (!bx && B.length) { bx = [1e9, 1e9, -1e9, -1e9]; for (const b of B) { bx[0] = Math.min(bx[0], b.bb[0]); bx[1] = Math.min(bx[1], b.bb[1]); bx[2] = Math.max(bx[2], b.bb[2]); bx[3] = Math.max(bx[3], b.bb[3]); } }
  if (!bx) bx = o.point ? [-110, -110, 110, 110] : [-150, -150, 150, 150];
  const pitchSpots = []; // v7: no labels for pitches (OpenStreetMap gives them no name here)
  // the frame for the home view: where the buildings really are (ignores a few far outliers), never wider than the boundary
  let frame = bx.slice();
  if (B.length >= 8) { // area weighted, so the big buildings decide where the campus is
    const tot = B.reduce((s, b) => s + Math.sqrt(b.area), 0);
    const wq = (key, t) => { const s = B.slice().sort((a, b) => a[key] - b[key]); let acc = 0; for (const b of s) { acc += Math.sqrt(b.area); if (acc >= t * tot) return b[key]; } return s[s.length - 1][key]; };
    frame = [wq("cx", 0.012) - 40, wq("cz", 0.012) - 40, wq("cx", 0.988) + 40, wq("cz", 0.988) + 40];
  }
  return { group, U, catcher, B, byBid, pitchSpots, frame, PC, PR, wallMesh, roofMesh, landmark, bbox: bx, ext, cColour, counts, refine, people, placePeople, water: wMesh, pin, mine: B.filter(b => b.mine) };
}

// ---------- the district around a campus (contract 4b): grey context, roads by class, neighbour campuses, rings ----------
// Built after the campus is on screen, in slices of about 20 ms (no long task). Everything is placed in the focused campus's
// own frame (metres from its centre, x east, z south), so the campus code stays as it is.
const yieldNow = () => new Promise(r => setTimeout(r, 0));
const fmtDist = m => (m < 1000 ? `${Math.max(10, Math.round(m / 10) * 10)} m` : `${(m / 1000).toFixed(1).replace(/\.0$/, "")} km`);
class MassKit { // plain extruded blocks: walls and a flat roof, vertex coloured, no window data
  constructor() { this.p = []; this.n = []; this.c = []; this.tris = 0; }
  t(a, b, d, n, c) { this.p.push(...a, ...b, ...d); for (let i = 0; i < 3; i++) { this.n.push(...n); this.c.push(...c); } this.tris++; }
  block(ring, h, wall, roof) {
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.05) continue;
      const n = [(b[1] - a[1]) / L, 0, -(b[0] - a[0]) / L], cw = shade(wall, 0.92 + 0.08 * Math.abs(n[0]));
      this.t([a[0], 0, a[1]], [b[0], h, b[1]], [b[0], 0, b[1]], n, cw); this.t([a[0], 0, a[1]], [a[0], h, a[1]], [b[0], h, b[1]], n, cw);
    }
    const { pts, faces } = triangulate(ring, null);
    for (const f of faces) {
      let A = pts[f[0]], Bq = pts[f[1]], D = pts[f[2]];
      if ((Bq.y - A.y) * (D.x - A.x) - (Bq.x - A.x) * (D.y - A.y) < 0) [Bq, D] = [D, Bq];
      this.t([A.x, h, A.y], [Bq.x, h, Bq.y], [D.x, h, D.y], [0, 1, 0], roof);
    }
  }
  mesh(name) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3));
    const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.name = name; m.castShadow = false; return m;
  }
}
async function buildDistrictScene(a) {
  const { D, entry, focusUni, focusCentre, PC, dark, low, WP, data, loadCampusFile, whole, focusPoint } = a;
  const t0 = { t: performance.now() }, slice = async () => { if (performance.now() - t0.t > 18) { await yieldNow(); t0.t = performance.now(); } };
  const lat0 = D.centre.lat, lon0 = D.centre.lon;
  const fdx = (focusCentre.lon - lon0) * rLon(lat0), fdz = -(focusCentre.lat - lat0) * R_LAT;
  const q = +D.q > 0 ? +D.q : 0;
  const dec = p => { // delta coded integer steps of q metres when the file says q, else plain metres
    const out = []; if (!Array.isArray(p)) return out;
    const ints = q > 0 && p.every(Number.isInteger); let x = 0, z = 0;
    for (let i = 0; i + 1 < p.length; i += 2) { if (ints) { x += p[i]; z += p[i + 1]; out.push([x * q - fdx, z * q - fdz]); } else out.push([+p[i] - fdx, +p[i + 1] - fdz]); }
    return out;
  };
  const group = new THREE.Group(); group.name = "ucv-district";
  const ctx = D.ctx || {}, cp = h => col3(h);
  // dark: the streets and neighbour blocks are lifted well above the night ground so the neighbourhood reads as streets
  // and buildings, while the campuses (warm stone, lit edges) stay the brightest thing in the scene
  const P = dark ? { water: "#0d3a8a", green: "#0f5a4c", park: "#1a2550", pitch: "#0f6a50", motorway: "#ffb84d", primary: "#f09a3e", secondary: "#38a9dc", local: "#2a6fae", service: "#204f86", edge: "#050a1c", rail: "#b9adff", wall: "#3d5596", roof: "#5874bc", nWall: "#4a5f9e", nRoof: "#6a82c4", ring: "#45e0ff", stop: "#45e0ff" }
    : { water: "#8ec5cf", green: "#b5d38e", park: "#d3ccbf", pitch: "#7fbf6a", motorway: "#e9c27a", primary: "#f1d79c", secondary: "#f6e6bd", local: "#fbf8f1", service: "#f1ece2", edge: "#c9bfae", rail: "#8d8a84", wall: "#ddd8ce", roof: "#e9e5dc", nWall: "#e2cfa8", nRoof: "#efe1c2", ring: "#0d4b4b", stop: "#0d4b4b" };
  const W0 = { motorway: 22, primary: 14, secondary: 10, local: 6, service: 4 };
  // ground: water, green, parking, pitches, then roads (edge, fill) and rail
  const G = new FlatKit();
  for (const w of ctx.water || []) { const r = ccw(dec(w.p)); if (r.length > 2) G.poly(r, null, cp(P.water)); await slice(); }
  for (const g of ctx.green || []) { const r = ccw(dec(g.p)); if (r.length > 2) G.poly(r, null, cp(P.green)); await slice(); }
  for (const g of ctx.parking || []) { const r = ccw(dec(g.p)); if (r.length > 2) G.poly(r, null, cp(P.park)); await slice(); }
  for (const g of ctx.pitches || []) { const r = ccw(dec(g.p)); if (r.length > 2) G.poly(r, null, cp(P.pitch)); await slice(); }
  const roads = (ctx.roads || []).map(r => ({ pts: dec(r.p), c: W0[r.c] ? r.c : "local", w: clamp(+r.w || W0[r.c] || 6, 2, 40) })).filter(r => r.pts.length > 1);
  const order = ["service", "local", "secondary", "primary", "motorway"];
  roads.sort((x, y) => order.indexOf(x.c) - order.indexOf(y.c));
  for (const r of roads) { G.line(r.pts, r.w + 1.6, cp(P.edge)); await slice(); }
  for (const r of roads) { G.line(r.pts, r.w, cp(P[r.c])); await slice(); }
  for (const r of ctx.rail || []) { const pts = dec(r.p); if (pts.length > 1) G.line(pts, 2.2, cp(P.rail), false); }
  const gm = new THREE.Mesh(G.geo(), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, depthTest: false, depthWrite: false }));
  gm.renderOrder = -11; gm.name = "district-ground"; group.add(gm);
  // grey context blocks, biggest first, inside the triangle budget
  const capCtx = whole ? (low ? 60000 : 120000) : low ? 30000 : 60000, M = new MassKit(), wall = cp(P.wall), roof = cp(P.roof);
  const blocks = (ctx.b || []).map(b => ({ r: ccw(dec(b.p)), h: +b.hm > 0 ? +b.hm : +b.l > 0 ? b.l * 3.4 : 7 })).filter(b => b.r.length > 2).map(b => ({ ...b, a: Math.abs(sArea(b.r)) })).filter(b => b.a >= 30).sort((x, y) => y.a - x.a);
  for (const b of blocks) { if (M.tris + b.r.length * 2 + b.r.length > capCtx) break; M.block(b.r, b.h, wall, roof); await slice(); }
  if (M.tris) group.add(M.mesh("district-context"));
  // neighbour campuses: plain massing in a second tone, a name flag and the straight-line distance between campus centres
  const neighbours = [], N = new MassKit(), capN = low ? 20000 : 40000, nWall = cp(P.nWall), nRoof = cp(P.nRoof);
  const unis = (data && data.unis) || [];
  for (const u of whole ? [] : D.unis || []) {
    if (!u || u.id === focusUni) continue;
    const U = unis.find(x => x.id === u.id), name = noDash(U ? U.short || U.name : u.id);
    let x = null, z = null, dist = null, top = 25, guess = false;
    if (u.campus) {
      const C = await loadCampusFile(u.id, D.centre);
      if (C && C.centre) {
        const ndx = (C.centre.lon - focusCentre.lon) * rLon(focusCentre.lat), ndz = -(C.centre.lat - focusCentre.lat) * R_LAT;
        let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
        for (const b of C.buildings || []) {
          const r = ccw(ringOf(b.p || [])).map(p => [p[0] + ndx, p[1] + ndz]); if (r.length < 3) continue;
          const area = Math.abs(sArea(r)); if (area < 4) continue;
          for (const p of r) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }
          const h = heightOf(b, area, 0.5).h; top = Math.max(top, h);
          if (N.tris + r.length * 3 < capN) N.block(r, h, nWall, nRoof);
          await slice();
        }
        x = x0 < x1 ? (x0 + x1) / 2 : ndx; z = z0 < z1 ? (z0 + z1) / 2 : ndz; dist = Math.hypot(ndx, ndz);
      }
    }
    if (x == null && Array.isArray(u.at)) { x = +u.at[0] - fdx; z = +u.at[1] - fdz; dist = Math.hypot(x - PC[0], z - PC[1]); guess = true; }
    if (x == null || !isFinite(x) || !isFinite(z)) continue;
    neighbours.push({ id: u.id, name, x, z, top: guess ? 8 : top + 6, dist, guess });
  }
  // guessed spots (a university with only a point): several on one spot, and the focus when it is a point there, are one
  // chip, never one pin that looks like a shared building. Two guessed spots get no distance between them.
  const spots = [];
  for (const n of neighbours) if (n.guess) {
    let sp = spots.find(o => Math.hypot(o.x - n.x, o.z - n.z) < 25);
    if (!sp) { sp = { x: n.x, z: n.z, ids: [], names: [], withFocus: false }; spots.push(sp); }
    sp.ids.push(n.id); sp.names.push(n.name); n.spot = sp;
  }
  if (focusPoint) for (const sp of spots) if (Math.hypot(sp.x - PC[0], sp.z - PC[1]) < 25) sp.withFocus = true;
  for (const n of neighbours) n.approx = !!(n.guess && focusPoint);
  if (N.tris) group.add(N.mesh("district-neighbours"));
  // rings at 500 m and 1 km around the focused campus, and transit stops when the open map has them
  const RK = new FlatKit(), rc = cp(P.ring), ringPts = r => { const out = []; for (let i = 0; i < 96; i++) out.push([PC[0] + Math.cos((i / 96) * TAU) * r, PC[1] + Math.sin((i / 96) * TAU) * r]); return out; };
  if (!whole) { RK.ring(ringPts(500), 2.5, rc); RK.ring(ringPts(1000), 2.5, rc); }
  const stops = [];
  for (const s of ctx.stops || []) {
    if (!Array.isArray(s.at)) continue; const x = +s.at[0] - fdx, z = +s.at[1] - fdz; if (!isFinite(x) || !isFinite(z)) continue;
    RK.disc(x, z, s.k === "bus" ? 3 : 5, cp(P.stop), 12);
    // only a real name: a stop tagged just "Bus Stop" (or a code) gets a dot and no label
    const n = s.n ? noDash(String(s.n)).trim() : "";
    if (n && !/^(bus\s*stop|stop|bus|station|metro|tram)$/i.test(n) && /[A-Za-z؀-ۿ]{3}/.test(n)) stops.push({ x, z, k: s.k === "metro" || s.k === "tram" ? s.k : "bus", n });
  }
  const rm = new THREE.Mesh(RK.geo(), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, depthTest: false, depthWrite: false, transparent: true, opacity: dark ? 0.5 : 0.6 }));
  rm.renderOrder = -6.5; rm.name = "district-rings"; group.add(rm);
  let R = 1100;
  if (D.size) R = Math.max(R, Math.hypot(D.size.w, D.size.d) / 2 + Math.hypot(fdx, fdz));
  neighbours.sort((x, y) => (x.approx - y.approx) || x.dist - y.dist);
  return { group, neighbours, spots, stops, R, label: noDash(entry && entry.e && entry.e.label ? entry.e.label : D.label || ""), kind: entry ? entry.kind : "district", stats: { ctxTris: M.tris, nTris: N.tris, roads: roads.length } };
}

// ---------- the whole district as one scene (openDistrict without a focus) ----------
// Every campus of the district in its real place and shape (its own OpenStreetMap layout file), the real streets and
// neighbour buildings between them (the district file, quieter), and a marked point for a university that has only a point.
// Returns an object shaped like a built campus (K), so the view's camera, labels, picking and loop work unchanged.
function hull2(pts) { // convex hull (monotone chain), counter-clockwise
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (p.length < 3) return p;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
async function buildWholeDistrict(a) {
  const { D, entry, dark, low, WP, data, accent } = a;
  const t0 = { t: performance.now() }, slice = async () => { if (performance.now() - t0.t > 16) { await yieldNow(); t0.t = performance.now(); } };
  const base = await buildDistrictScene({ D, entry, focusUni: null, focusCentre: D.centre, PC: [0, 0], dark, low, WP, data, whole: true, loadCampusFile: async () => null });
  const group = base.group; group.name = "ucv-whole-district";
  const cp = h => col3(h), lat0 = D.centre.lat, lon0 = D.centre.lon;
  const hw = (D.size && D.size.w ? D.size.w : 3000) / 2, hd = (D.size && D.size.d ? D.size.d : 3000) / 2;
  // land under everything, the map's ground tones, fading into the haze well past the district edge
  {
    const LR = Math.hypot(hw, hd) * 3.2, rings = [0, LR * 0.18, LR * 0.32, LR * 0.5, LR * 0.75, LR], segs = 72, pos = [], colA = [], idx = [];
    const A = cp(WP.land[0]), B = cp(WP.land[1]), Cc = cp(WP.land[2]);
    for (const r of rings) for (let s = 0; s < segs; s++) {
      const an = (s / segs) * TAU, x = Math.cos(an) * r, z = Math.sin(an) * r;
      const n = 0.5 + 0.25 * Math.sin(x * 0.0021 + 1.3) * Math.cos(z * 0.0019 - 0.7) + 0.25 * Math.sin((x + z) * 0.0009 + 1.7);
      pos.push(x, 0, z); colA.push(...mix3(mix3(A, B, clamp(n, 0, 1)), Cc, clamp(r / LR, 0, 0.6)));
    }
    for (let ri = 0; ri + 1 < rings.length; ri++) for (let s = 0; s < segs; s++) {
      const i0 = ri * segs + s, i1 = ri * segs + ((s + 1) % segs), i2 = (ri + 1) * segs + s, i3 = (ri + 1) * segs + ((s + 1) % segs);
      idx.push(i0, i2, i1, i1, i2, i3);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(colA, 3)); g.setIndex(idx);
    // v7 look fix: a faint map grid on the land (100 m lines, brighter every 500 m) so empty ground reads as a map surface, not a void
    const gridMat = new THREE.ShaderMaterial({ vertexColors: true, side: THREE.DoubleSide, depthTest: false, depthWrite: false,
      uniforms: { uG: { value: col3(dark ? "#45e0ff" : "#6a55d8") }, uA: { value: dark ? 0.09 : 0.07 }, uR: { value: LR } },
      vertexShader: "varying vec3 vC; varying vec2 vP; void main(){ vC = color; vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform vec3 uG; uniform float uA, uR; varying vec3 vC; varying vec2 vP;\nfloat gl(vec2 p, float s){ vec2 q = p / s, w = fwidth(q); vec2 a = abs(fract(q - 0.5) - 0.5) / max(w, 1e-5); return 1.0 - min(min(a.x, a.y), 1.0); }\nvoid main(){ float fine = gl(vP, 100.0) * (1.0 - smoothstep(0.25, 0.6, length(fwidth(vP / 100.0)))), major = gl(vP, 500.0); float k = max(fine * 0.55, major) * uA * (1.0 - smoothstep(0.25, 0.7, length(vP) / uR)); gl_FragColor = vec4(mix(vC, uG, k), 1.0);\n#include <colorspace_fragment>\n}" });
    const m = new THREE.Mesh(g, gridMat); m.renderOrder = -12; m.name = "land"; group.add(m);
  }
  // the campuses: their own ground, greens, pitches and paths, then their buildings (one mesh each, so one can glow)
  const unis = (data && data.unis) || [], recs = [], B = [], byBid = new Map();
  const EDGE = new FlatKit(), edgeC = cp(dark ? "#45e0ff" : "#2b5fd9"), PADS = new FlatKit(), padC = cp(WP.campus), greenC = cp(WP.green[0]), pitchC = cp(WP.pitchG), pathC = cp(dark ? WP.pave : WP.pave), parkC = cp(WP.parking), waterC = cp(dark ? "#0d3a8a" : "#8ec5cf");
  const wallC = dark ? ["#6f95ff", "#7aa0ff", "#8aa8ff"] : ["#9fb4ea", "#a9bdee", "#b4c4f0"], roofC = dark ? "#c8d8ff" : "#e4ebff"; // v7: the campuses in the district scene are the brightest blocks
  const capB = low ? 70000 : 140000; let triB = 0;
  const nameOf = id => { const U = unis.find(x => x.id === id); return { U, full: noDash(U ? U.name : id), short: noDash(U ? U.short || U.name : id) }; };
  const list = (D.unis || []).filter(u => u && u.id);
  const files = await Promise.all(list.map(u => (u.campus && u.key ? loadCampus(u.key).catch(() => null) : Promise.resolve(null))));
  const pointsAt = [];
  for (let k = 0; k < list.length; k++) {
    const u = list[k], C = files[k], nm = nameOf(u.id);
    if (C && C.centre && (C.buildings || []).length) {
      const ndx = (C.centre.lon - lon0) * rLon(lat0), ndz = -(C.centre.lat - lat0) * R_LAT, sh = p => p.map(q => [q[0] + ndx, q[1] + ndz]);
      const ci = recs.length, M = new MassKit(), all = [];
      let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9, top = 8, nB = 0, named = 0;
      const rnd = rng(hash(u.key || u.id));
      for (const b of C.buildings) {
        const r = ccw(sh(ringOf(b.p || []))); if (r.length < 3) continue;
        const area = Math.abs(sArea(r)); if (area < 4) continue;
        const bb = bboxOf(r), h = heightOf(b, area, rnd()).h;
        x0 = Math.min(x0, bb[0]); z0 = Math.min(z0, bb[1]); x1 = Math.max(x1, bb[2]); z1 = Math.max(z1, bb[3]); top = Math.max(top, h); nB++; if (b.n) named++;
        for (const q of r) all.push(q);
        if (triB + r.length * 3 < capB) { M.block(r, h, cp(wallC[(rnd() * wallC.length) | 0]), cp(roofC)); triB += r.length * 3; }
        B.push({ bid: ci, ring: r, holes: [], bb, cx: (bb[0] + bb[2]) / 2, cz: (bb[1] + bb[3]) / 2, h, top: h, area, name: null, k: "campus", col: -1 });
        await slice();
      }
      if (!nB) { pointsAt.push({ u, nm, at: u.loc || u.at }); continue; }
      const bnd = C.boundary ? ccw(sh(ringOf(C.boundary))) : null;
      const hl = ccw(hull2(all)), o1 = offsetRing(hl, 14), o2 = offsetRing(hl, -14);
      const pad = bnd && bnd.length > 2 ? bnd : ccw(Math.abs(sArea(o1)) > Math.abs(sArea(o2)) ? o1 : o2);
      if (pad.length > 2) { PADS.poly(pad, null, padC); EDGE.ring(pad, 3, edgeC); }
      const inner = (list2, c) => { for (const g of list2 || []) { const r = ccw(sh(ringOf(g.p || []))); if (r.length > 2) PADS.poly(r, null, c); } };
      inner(C.parking, parkC); inner(C.greens, greenC); inner(C.pitches, pitchC); inner(C.water, waterC);
      for (const p of C.paths || []) { const pts = sh(ringOf(p.p || [])); if (pts.length > 1) PADS.line(pts, clamp(+p.w || 3, 1.5, 12), pathC, false); }
      await slice();
      const mat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: new THREE.Color(0, 0, 0) });
      const mesh = M.tris ? new THREE.Mesh((() => { const g = M.mesh("x").geometry; return g; })(), mat) : null;
      if (mesh) { mesh.name = "campus-" + (u.key || u.id); group.add(mesh); }
      const pb = bboxOf(pad.length > 2 ? pad : all);
      recs.push({ i: ci, point: false, ids: [u.id], site: u.site || "main", key: u.key, name: nm.full, full: nm.full, short: nm.short, siteName: C.siteName ? noDash(C.siteName) : "", x: (x0 + x1) / 2, z: (z0 + z1) / 2, top, pad, pb, n: nB, named, mesh, mat,
        r: Math.max(60, Math.hypot(x1 - x0, z1 - z0) / 2) });
    } else pointsAt.push({ u, nm, at: u.loc || u.at });
  }
  // a university with only a point: one marked point (several on one shared address share one marker), never a building
  const PM = new FlatKit(), pinK = new MassKit(), accC = cp(dark ? "#45e0ff" : "#2b5fd9"); // day: the deep green, a lime point is lost on sand
  for (const p of pointsAt) {
    if (!Array.isArray(p.at) || !isFinite(+p.at[0]) || !isFinite(+p.at[1])) continue;
    const x = +p.at[0], z = +p.at[1];
    let r = recs.find(o => o.point && Math.hypot(o.x - x, o.z - z) < 5);
    if (!r) { r = { i: recs.length, point: true, ids: [], sites: [], names: [], shorts: [], x, z, top: 46, r: 80, n: 0 }; recs.push(r); }
    r.ids.push(p.u.id); r.sites.push(p.u.site || "main"); r.names.push(p.nm.full); r.shorts.push(p.nm.short);
  }
  // one university on its point: a marker. Several on one guessed point: no marker (it would look like one shared
  // building), only the chip that says so
  for (const r of recs) {
    if (!r.point) continue;
    const x = r.x, z = r.z;
    if (r.ids.length > 1) { r.shared = true; r.top = 6; continue; }
    {
      PM.disc(x, z, 26, accC, 28); PM.ring(Array.from({ length: 40 }, (_, i) => [x + Math.cos((i / 40) * TAU) * 60, z + Math.sin((i / 40) * TAU) * 60]), 4, accC);
      const oct = Array.from({ length: 8 }, (_, i) => [x + Math.cos((i / 8) * TAU) * 3.2, z + Math.sin((i / 8) * TAU) * 3.2]);
      pinK.block(ccw(oct), 40, accC, accC);
    }
  }
  // a university with two campuses here: the site names from its files tell them apart (only what the file says)
  for (const r of recs) {
    if (r.point || !r.siteName) continue;
    const same = recs.filter(o => !o.point && o.ids[0] === r.ids[0]);
    r.name = `${r.name}, ${r.siteName}`;
    if (same.length < 2) continue;
    const other = same.find(o => o !== r && o.siteName && r.siteName.startsWith(o.siteName) && r.siteName !== o.siteName);
    const rest = other ? r.siteName.slice(other.siteName.length).replace(/^[\s,]+/, "") : same.some(o => o !== r && o.siteName && o.siteName.startsWith(r.siteName)) ? "" : r.siteName;
    if (rest) r.short = `${r.short}, ${rest}`;
  }
  for (const r of recs) if (r.point) { r.name = r.names.join(", "); r.short = r.shorts.join(", "); r.pairName = r.shorts.length > 1 ? `${r.shorts.length} schools (exact spot not on the open map)` : r.names[0]; }
  const padM = new THREE.Mesh(PADS.geo(), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, depthTest: false, depthWrite: false }));
  padM.renderOrder = -10.5; padM.name = "campus-ground"; group.add(padM);
  const edM = new THREE.Mesh(EDGE.geo(), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, depthTest: false, depthWrite: false, transparent: true, opacity: 0.7 }));
  edM.renderOrder = -10.4; edM.name = "campus-edges"; group.add(edM);
  if (PM.p.length) { const pm = new THREE.Mesh(PM.geo(), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, depthTest: false, depthWrite: false, transparent: true, opacity: 0.85 })); pm.renderOrder = -6; pm.name = "points"; group.add(pm); }
  if (pinK.tris) group.add(pinK.mesh("pins"));
  for (const r of recs) byBid.set(r.i, r);
  // the scene's frame: every campus and point, with a little room
  let fx0 = 1e9, fz0 = 1e9, fx1 = -1e9, fz1 = -1e9;
  for (const r of recs) { const b = r.point ? [r.x - 80, r.z - 80, r.x + 80, r.z + 80] : r.pb; fx0 = Math.min(fx0, b[0]); fz0 = Math.min(fz0, b[1]); fx1 = Math.max(fx1, b[2]); fz1 = Math.max(fz1, b[3]); }
  if (fx0 > fx1) { fx0 = -hw / 2; fx1 = hw / 2; fz0 = -hd / 2; fz1 = hd / 2; }
  const frame = [fx0 - 60, fz0 - 60, fx1 + 60, fz1 + 60], PC = [0, 0], PR = Math.hypot(hw, hd);
  const U = { uNight: { value: dark ? 1 : 0 }, uTime: { value: 0 }, uSel: { value: -1 }, uHover: { value: -1 }, uSelCol: { value: -1 }, uGlow: { value: new THREE.Color() } };
  return {
    whole: true, group, U, B, byBid, recs, stops: base.stops, label: base.label, frame, PC, PR, bbox: [-hw, -hd, hw, hd], ext: PR, cColour: [], counts: { cars: 0 }, pitchSpots: [],
    catcher: new THREE.Object3D(), people: { list: [], walkers: [], body: null, head: null }, placePeople() {}, refine: function* () {}, pin: null, mine: [], landmark: null,
    extraPts: recs.filter(r => r.point).map(r => [r.x, r.z]),
    stats: { ctxTris: base.stats.ctxTris, roads: base.stats.roads, campusTris: triB, campuses: recs.filter(r => !r.point).length, points: recs.filter(r => r.point).length, buildings: B.length },
  };
}

// the campus is built in slices of about 20 ms, so opening it never blocks the page for long
async function buildCampus(C, uni, o) {
  const g = buildCampusGen(C, uni, o);
  for (;;) { const r = g.next(); if (r.done) return r.value; await new Promise(res => setTimeout(res, 0)); }
}
// ---------- the view (one at a time) ----------
let V = null;
const listeners = new Set();
function fire(detail) { try { window.dispatchEvent(new CustomEvent("tryuaecampus", { detail })); } catch (e) { /* old browser */ } }

function ensureCss() {
  if (document.querySelector("link[data-ucv-css]")) return;
  const l = document.createElement("link"); l.rel = "stylesheet"; l.href = new URL("uae-campus.css?v=10", HERE).href; l.dataset.ucvCss = "1"; document.head.appendChild(l);
}
function loadScript(src) {
  return new Promise((ok, bad) => {
    const s = document.createElement("script"); s.src = src; s.async = true; s.dataset.ucv = "1";
    const t = setTimeout(() => bad(new Error("timeout")), 25000);
    s.onload = () => { clearTimeout(t); ok(); }; s.onerror = () => { clearTimeout(t); bad(new Error("load failed")); };
    document.head.appendChild(s);
  });
}
let TCP = null;
async function loadCampus(id) {
  window.TRY_UAE_CAMPUS = window.TRY_UAE_CAMPUS || {};
  if (!window.TryColleges) { try { await (TCP = TCP || loadScript(new URL("colleges.js?v=10", HERE).href)); } catch (e) { TCP = null; /* no pins then, never a guess */ } }
  if (window.TRY_UAE_CAMPUS[id]) return window.TRY_UAE_CAMPUS[id];
  const ix = window.TRY_UAE_CAMPUS_INDEX && window.TRY_UAE_CAMPUS_INDEX[id];
  const file = (ix && ix.file) || `uae/campus/${encodeURIComponent(id)}.js`;
  await loadScript(new URL(file, HERE).href);
  const c = window.TRY_UAE_CAMPUS[id];
  if (!c || !Array.isArray(c.buildings)) throw new Error("no campus data");
  return c;
}

function el(tag, attrs, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") n.className = v; else if (k === "html") n.innerHTML = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? "" : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) n.append(k.nodeType ? k : document.createTextNode(String(k)));
  return n;
}
const ICON = {
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  fac: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9l9-5 9 5-9 5z" fill="currentColor"/><path d="M7 11.5v4.2c0 1.4 2.3 2.8 5 2.8s5-1.4 5-2.8v-4.2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  tour: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M21 4v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2.5" fill="currentColor"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.6 7-12a7 7 0 0 0-14 0c0 5.4 7 12 7 12z" fill="currentColor"/><circle cx="12" cy="10" r="2.6" fill="#fff"/></svg>',
  walk: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 10h16M9 3v4M15 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
};

// ---------- sites: every proven place of one university (main campus first), with its layout file when there is one ----------
const IDX = () => window.TRY_UAE_CAMPUS_INDEX || {};
const siteOfKey = (k, e) => (e && e.site) || (String(k).includes("--") ? String(k).split("--")[1] : "main");
const uniOfKey = (k, e) => (e && e.uni) || String(k).split("--")[0];
// a point known only to its city is not a place (the map gives it no pin either: one such point is 8.7 km from the real campus)
const okPoint = (lat, lon, q) => Number.isFinite(+lat) && Number.isFinite(+lon) && lat !== null && lon !== null && !!q && q !== "none" && q !== "city";
function siteList(uniId, data) {
  const u = ((data && data.unis) || []).find(x => x.id === uniId) || null, I = IDX();
  const idx = Object.keys(I).filter(k => uniOfKey(k, I[k]) === uniId).map(k => ({ k, e: I[k] }));
  if (!idx.length && window.TRY_UAE_CAMPUS && window.TRY_UAE_CAMPUS[uniId]) idx.push({ k: uniId, e: { site: "main" } });
  const src = u && Array.isArray(u.sites) && u.sites.length ? u.sites : [{ key: "main", name: null, lat: u && u.lat, lon: u && u.lon, quality: u && u.loc, area: !!(u && u.locArea) }];
  const out = [];
  for (const s of src) {
    const m = idx.find(x => siteOfKey(x.k, x.e) === s.key) || (src.length === 1 ? idx[0] : null);
    out.push({ key: s.key, name: s.name || null, emirate: s.emirate || (u && u.emirate) || "", lat: s.lat, lon: s.lon, quality: s.quality || null, area: !!(s.area || s.locArea), src: s.src || null, file: m ? m.k : null, n: m && m.e ? m.e.buildings || 0 : 0 });
  }
  for (const x of idx) if (!out.some(s => s.file === x.k)) out.push({ key: siteOfKey(x.k, x.e), name: (window.TRY_UAE_CAMPUS?.[x.k]?.siteName) || null, emirate: "", lat: x.e.loc ? x.e.loc.lat : x.e.lat, lon: x.e.loc ? x.e.loc.lon : x.e.lon, quality: "campus", file: x.k, n: x.e.buildings || 0 });
  return out.filter(s => s.file || okPoint(s.lat, s.lon, s.quality));
}
function pickSite(sites, want) {
  return sites.find(s => s.key === want || s.file === want) || sites.find(s => s.key === "main" && s.file) || sites.filter(s => s.file).sort((a, b) => b.n - a.n)[0] || sites[0] || null;
}
// ---------- districts (contract 4b): used only when the page has loaded uae/district-index.js ----------
const R_LAT = 111132, rLon = lat => 111320 * Math.cos((lat * Math.PI) / 180);
const DIX = () => { const d = window.TRY_UAE_DISTRICT_INDEX; return d && Array.isArray(d.districts) ? d : null; };
// the district index (17 kB) is loaded by this module when the page has not loaded it, so every campus gets its surroundings
let dixP = null;
function loadDix() {
  if (DIX()) return Promise.resolve(DIX());
  if (!dixP) {
    const have = document.querySelector('script[src*="uae/district-index.js"]');
    dixP = (have ? new Promise(ok => { have.addEventListener("load", ok, { once: true }); have.addEventListener("error", ok, { once: true }); setTimeout(ok, 4000); })
      : loadScript(new URL("uae/district-index.js?v=10", HERE).href)).then(() => DIX(), () => null).then(d => { if (d) fire({ districts: true }); else dixP = null; return d; });
  }
  return Promise.race([dixP, new Promise(ok => setTimeout(() => ok(DIX()), 5000))]);
}
const aroundId = a => String(a.file || "").replace(/^.*\//, "").replace(/\.js$/, "") || `around-${a.uni}${a.site ? "--" + a.site : ""}`;
function districtEntry(id) {
  const D = DIX(); if (!D) return null;
  const d = D.districts.find(x => x.id === id); if (d) return { kind: "district", e: d, id };
  const a = (D.around || []).find(x => aroundId(x) === id); return a ? { kind: "around", e: a, id } : null;
}
// the district (or the surroundings file) that holds this university site, by membership and distance from the district centre
function districtFor(uniId, site) {
  const D = DIX(); if (!D) return null;
  const near = (e) => !site || !okPoint(site.lat, site.lon, site.quality) || !e.centre ? true :
    Math.hypot((site.lon - e.centre.lon) * rLon(e.centre.lat), (site.lat - e.centre.lat) * R_LAT) < Math.max(e.size ? Math.max(e.size.w, e.size.d) / 2 : 0, 0) + 1500;
  const d = D.districts.find(x => Array.isArray(x.unis) && x.unis.includes(uniId) && near(x));
  if (d) return { kind: "district", e: d, id: d.id };
  const a = (D.around || []).find(x => x.uni === uniId && ((x.site || "main") === ((site && site.key) || "main") || (!x.site && site && site.key === "main")));
  return a ? { kind: "around", e: a, id: aroundId(a) } : null;
}
async function loadDistrict(entry) {
  window.TRY_UAE_DISTRICT = window.TRY_UAE_DISTRICT || {};
  const key = entry.kind === "district" ? entry.e.id : aroundId(entry.e);
  if (!window.TRY_UAE_DISTRICT[key]) await loadScript(new URL(entry.e.file || `uae/district/${key}.js`, HERE).href);
  const D = window.TRY_UAE_DISTRICT[key];
  if (!D || !D.centre) throw new Error("no district data");
  return D;
}

function open(uniId, opts = {}) {
  if (V) V.destroy(false);
  ensureCss();
  const I = IDX(), e = I[uniId];
  if (e && String(uniId).includes("--")) { opts = { ...opts, site: opts.site || siteOfKey(uniId, e) }; uniId = uniOfKey(uniId, e); }
  const view = createView(uniId, opts);
  V = view;
  return view.ready;
}

function createView(uniId, opts) {
  const o = { ...opts };
  let motion = normMotion(o.motion);
  // no dark option given (a direct call, for example from the agent): follow the page's own theme, same rule as the page uses
  const pageDark = () => { try { const t = document.documentElement.dataset.theme; return t === "dark" || (t !== "light" && !!window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches); } catch (_) { return false; } };
  const dark = o.dark === undefined ? pageDark() : !!o.dark;
  const data = o.data || window.TRY_UAE || { unis: [] };
  let uni = (data.unis || []).find(u => u.id === uniId) || null;
  let sites = siteList(uniId, data), site = pickSite(sites, o.site);
  let district = null, DD = null; // the district entry and its file, when the page has them
  // the whole district as one scene (openDistrict without a focus): dmode; fromD = the district to go back to from a campus
  const wholeEntry = o.whole ? districtEntry(o.whole) : null;
  let dmode = false, fromD = null, dPick = [], dHov = -1, dLineMesh = null, refined = false, dFold = false;
  const phone = Math.min(window.innerWidth, window.innerHeight) < 620 || (window.matchMedia && matchMedia("(pointer: coarse)").matches && window.innerWidth < 900);
  const offs = []; // cleanup functions
  const on = (t, ev, fn, op) => { t.addEventListener(ev, fn, op); offs.push(() => t.removeEventListener(ev, fn, op)); };
  let destroyed = false, closedOnce = false;

  // ---- DOM ----
  const root = el("div", { class: "ucv" + (dark ? " ucv-dark" : "") + (phone ? " ucv-phone" : ""), role: "dialog", "aria-modal": "true", "aria-label": "Campus explorer", "data-motion": motion });
  const stage = el("div", { class: "ucv-stage" });
  const labels = el("div", { class: "ucv-labels", "aria-hidden": "true" });
  const title = el("div", { class: "ucv-title" }, el("h2", {}, noDash(uni ? uni.name : wholeEntry ? wholeEntry.e.label : "Campus")), el("p", {}, wholeEntry ? "Loading the district..." : "Loading the campus..."));
  const titleP = title.querySelector("p");
  // v7: the back button names the page the campus was opened from (the close goes back there)
  const ORIGIN = { unis: ["Universities", "Back to Universities"], dalil: ["Dalil", "Back to Dalil"], home: ["Home", "Back to Mission control"], majors: ["Majors", "Back to Majors"], fit: ["My fit", "Back to My fit"] };
  const origin = (() => { try { const a = document.querySelector('[data-place][aria-current="page"]'); return (a && ORIGIN[a.dataset.place]) || null; } catch (_) { return null; } })() || ["Map", "Back to the UAE map"];
  const backBtn = el("button", { type: "button", class: "ucv-back", "aria-label": origin[1], html: ICON.back + "<span>" + esc(origin[0]) + "</span>" });
  const compass = el("button", { type: "button", class: "ucv-compass", "aria-label": "Turn so north is up", title: "Turn so north is up", html: '<svg viewBox="0 0 40 40" aria-hidden="true"><g class="ucv-needle"><path d="M20 5l5.5 15h-11z" fill="#e5484d"/><path d="M20 35l-5.5-15h11z" fill="currentColor" opacity=".55"/><text x="20" y="4.2" text-anchor="middle" font-size="7.5" font-weight="800" fill="currentColor">N</text></g></svg>' });
  const scale = el("div", { class: "ucv-scale", "aria-hidden": "true" }, el("i"), el("span", {}, "100 m"));
  const top = el("header", { class: "ucv-top" }, backBtn, title);
  const legend = el("ul", { class: "ucv-legend", "aria-label": "Building colours", hidden: true });
  const corner = el("div", { class: "ucv-corner" }, compass, scale, legend);
  const facBtn = el("button", { type: "button", class: "ucv-dbtn ucv-main", "aria-expanded": "false", html: ICON.fac + "<span>Faculties</span>" });
  const tourBtn = el("button", { type: "button", class: "ucv-dbtn", html: ICON.tour + "<span>Tour</span>" });
  const homeBtn = el("button", { type: "button", class: "ucv-dbtn", html: ICON.home + "<span>Whole campus</span>" });
  const weekBtn = el("button", { type: "button", class: "ucv-dbtn", hidden: true, html: ICON.walk + "<span class=\"ucv-long\">Walk a sample week</span><span class=\"ucv-short\">Sample week</span>", "aria-label": "Walk a sample week" });
  const dock = el("nav", { class: "ucv-dock", "aria-label": "Campus controls" }, facBtn, tourBtn, weekBtn, homeBtn);
  const sheet = el("aside", { class: "ucv-sheet", hidden: true, "aria-label": "Faculties" });
  const card = el("section", { class: "ucv-card", hidden: true, "aria-live": "polite" });
  const caption = el("div", { class: "ucv-caption", hidden: true });
  const hintText = phone ? "Drag to turn. Two fingers to move and zoom. Tap a building." : "Drag to turn. Right-drag to move. Scroll to zoom. Tap a building.";
  const hint = el("div", { class: "ucv-hint" }, phone ? "Drag to turn. Two fingers to move and zoom. Tap a building." : "Drag to turn. Right-drag to move. Scroll to zoom. Tap a building.");
  const loading = el("div", { class: "ucv-loading" }, el("div", { class: "ucv-spin" }), el("p", {}, "Flying to " + noDash(uni ? (uni.name || uni.short) : wholeEntry ? wholeEntry.e.label : "the campus") + "..."));
  const FX = window.TRY_UAE_FACTS, checkedOn = noDash((FX && (FX.checked || FX.built)) || (data && data.checked) || "2026-12-14");
  const legal = el("footer", { class: "ucv-legal", html: `Independent student project. Not affiliated with or endorsed by any university. Buildings are simplified models. Facts come from official pages, checked on ${esc(checkedOn)}. Map data &copy; <a href="${OSM_URL}" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>.` });
  // more than one site: a switcher under the title; one point only: a plain notice; a district: the neighbour strip
  const siteBtn = el("button", { type: "button", class: "ucv-site", hidden: true, "aria-expanded": "false", "aria-haspopup": "true" });
  const siteMenu = el("div", { class: "ucv-sites", hidden: true, role: "menu", "aria-label": "Sites" });
  title.append(siteBtn);
  const empty = el("div", { class: "ucv-empty", hidden: true, role: "status" });
  const near = el("nav", { class: "ucv-near", hidden: true, "aria-label": "Neighbouring universities" });
  const markNote = el("p", { class: "ucv-mark", hidden: true });
  root.append(stage, labels, top, siteMenu, corner, dock, sheet, card, caption, empty, near, markNote, hint, loading, legal);
  if (phone) root.insertBefore(scale, dock); // on a phone the scale bar sits above the dock, away from the title
  document.body.appendChild(root);
  const prevFocus = document.activeElement;
  const prevOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = "hidden";
  setTimeout(() => { try { backBtn.focus({ preventScroll: true }); } catch (e) { /* ok */ } }, 30);
  if (motion === "off") tourBtn.hidden = true;

  // ---- three ----
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance", stencil: false });
  } catch (err) {
    loading.innerHTML = ""; loading.append(el("p", {}, "This device cannot show the 3D campus."));
    const ready = Promise.resolve({ ok: false, reason: "webgl" });
    on(backBtn, "click", () => api.close());
    const api = { ready, close: () => destroy(true), destroy, setMotion: () => {} };
    function destroy(cb) { if (destroyed) return; destroyed = true; offs.forEach(f => f()); root.remove(); document.documentElement.style.overflow = prevOverflow; if (V === api) V = null; if (cb && !closedOnce) { closedOnce = true; try { o.onClose && o.onClose(); } catch (e) { /* caller */ } } }
    return api;
  }
  // quality: pixel ratio first, then the expensive effects, one step at a time (as the UAE map does); remembered for the session
  const dpr = window.devicePixelRatio || 1, PR0 = Math.min(dpr, phone ? 1.5 : 1.5), PRS = [PR0, ...[1.25, 1, 0.8, 0.65].filter(v => v < PR0 - 0.01)];
  const QMAX = PRS.length + 1; // then: sun shadows off, then people and night lamps off
  let qlvl = 0, qbad = -1, stored = null; try { stored = sessionStorage.getItem(QKEY); } catch (e) { stored = null; }
  if (stored != null) qlvl = clamp(parseInt(stored, 10) || 0, 0, QMAX);
  else {
    // first visit: on integrated graphics with a big screen, start where the chip will settle (a resize mid-flight stalls)
    let gpu = ""; try { const gl = renderer.getContext(), x = gl.getExtension("WEBGL_debug_renderer_info"); gpu = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); } catch (e) { gpu = ""; }
    const px = (window.innerWidth * window.innerHeight) * PR0 * PR0;
    if (/intel|uhd|iris|mali|adreno|powervr|apple gpu/i.test(gpu) && px > 1.6e6) { const i = PRS.findIndex(v => v <= 0.8 * PR0 + 0.01); qlvl = i > 0 ? i : 0; }
  }
  renderer.setPixelRatio(PRS[Math.min(qlvl, PRS.length - 1)]);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
  // shadows are drawn once into a fixed map over the whole campus, then reused: moving the camera costs no shadow pass
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.debug.checkShaderErrors = false; // reading shader logs makes the browser wait for each compile
  const cv = renderer.domElement; cv.className = "ucv-cv"; cv.tabIndex = 0; cv.setAttribute("aria-label", "3D campus. Use arrow keys to move, plus and minus to zoom.");
  stage.appendChild(cv);
  const TK = readTokens(root, dark), WP = worldPalette(TK, dark);
  renderer.setClearColor(WP.fog, 1);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(WP.fog, 1500, 6000);
  const camera = new THREE.PerspectiveCamera(42, 1, 1, 10000);
  const hemi = new THREE.HemisphereLight(WP.hemi[0], WP.hemi[1], WP.hemi[2]);
  const sun = new THREE.DirectionalLight(WP.sun[0], WP.sun[1]);
  sun.castShadow = true; sun.shadow.mapSize.set(phone ? 1024 : 2048, phone ? 1024 : 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.6;
  const fill = new THREE.DirectionalLight(WP.fill[0], WP.fill[1]); fill.position.set(0.5, 0.45, 0.75);
  scene.add(hemi, sun, sun.target, fill);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), skyMaterial(WP.fog, WP.skyTop)); sky.renderOrder = -20; sky.frustumCulled = false; scene.add(sky);

  // ---- state ----
  let K = null; // built campus
  const view = { tx: 0, tz: 0, ty: 0, dist: 800, yaw: 0.45, pitch: 0.9 };
  let home = { ...view }, lim = { minD: 30, maxD: 3000, x0: -800, x1: 800, z0: -800, z1: 800 };
  let atHome = true, anim = null, tour = null, dirty = true, labelsDirty = true, raf = 0, last = performance.now(), tClock = 0, sel = -1, hover = -1, selColl = -1;
  let frameMs = 0, frames = 0, calls = 0, tris = 0;
  let fitDist = 800;
  const maxDist = () => Math.max(fitDist * 1.9, CX ? 2800 : 0);
  let chained = false, holdSample = 0;
  let lastInput = performance.now(), lastDraw = 0, ambT = 0, prevTick = 0, prevDrew = false, firstPicAt = 0, shadowNeed = false, holdDraw = false;

  function sizeNow() {
    const w = root.clientWidth || window.innerWidth, h = root.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); invalidate();
    if (K) {
      fitDist = computeFit(); home.dist = fitDist; lim.maxD = maxDist();
      if (atHome) { if (anim && anim.toHome) Object.assign(anim.to, home); else if (!anim) { Object.assign(view, home); applyCam(); } }
    }
  }
  function computeFit() { // the smallest distance where the whole campus fits between the top bar and the dock
    const b = K.frame, H = root.clientHeight || 800, W = root.clientWidth || 1200, cam = camera.clone(); cam.clearViewOffset();
    let yt = 1 - (2 * (phone ? 118 : K.whole ? 112 : 84)) / H, yb = -1 + (2 * (phone ? (K.whole ? 196 : 112) : 104)) / H;
    // the district's list panel: a column on the left (the picture fits to its right), or a strip / one folded line
    // (no campus point, and no label above one, may sit under it)
    // a whole district: room for half a name label on each side, so every campus keeps its label on screen
    const lm = K.whole ? (2 * (phone ? 18 : 64)) / W : 0; let xl = -0.96 + lm, xr = 0.96 - lm, ex = null;
    const pr = !near.hidden ? near.getBoundingClientRect() : null; // the district list, or a campus's neighbours
    if (K.whole && phone) { // a phone: the scene fills everything between the title and the one folded bar at the bottom
      const tr = top.getBoundingClientRect();
      yt = 1 - (2 * ((tr.bottom || 90) + 34)) / H;
      const rr = near.querySelector(".ucv-near-row"), rh = rr ? rr.getBoundingClientRect().height + 10 : 50; // the open list lies over the scene for a moment: fit to the bar only
      if (pr && pr.width > 0) yb = -1 + (2 * (H - (pr.bottom - rh) + 12)) / H;
    } else if (pr && pr.width > 0) {
      if (!phone && !near.classList.contains("ucv-fold") && pr.height > 140) xl = Math.min(0.2, -1 + (2 * (pr.right + 24)) / W + lm);
      else ex = [pr.left - 90, pr.top - 6, pr.right + 90, pr.bottom + 38];
    }
    const outside = q => { if (q.z > 1 || q.x < xl || q.x > xr || q.y > yt || q.y < yb) return true; if (!ex) return false; const sx = (q.x * 0.5 + 0.5) * W, sy = (-q.y * 0.5 + 0.5) * H; return sx > ex[0] && sx < ex[2] && sy > ex[1] && sy < ex[3]; };
    const pts = [];
    for (const bd of K.B) {
      if (bd.cx < b[0] || bd.cx > b[2] || bd.cz < b[1] || bd.cz > b[3]) continue;
      for (const [x, z] of [[bd.bb[0], bd.bb[1]], [bd.bb[2], bd.bb[1]], [bd.bb[2], bd.bb[3]], [bd.bb[0], bd.bb[3]]]) { pts.push(new THREE.Vector3(x, 0, z)); pts.push(new THREE.Vector3(x, bd.top || bd.h, z)); }
    }
    for (const [x, z] of K.extraPts || []) { pts.push(new THREE.Vector3(x, 0, z)); pts.push(new THREE.Vector3(x, 46, z)); }
    if (pts.length < 8) for (const y of [0, 12]) for (const [x, z] of [[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]]) pts.push(new THREE.Vector3(x, y, z));
    const p = new THREE.Vector3(), cp = Math.cos(home.pitch), sp = Math.sin(home.pitch);
    const place = d => { cam.position.set(home.tx + Math.sin(home.yaw) * cp * d, sp * d, home.tz + Math.cos(home.yaw) * cp * d); cam.lookAt(home.tx, 0, home.tz); cam.near = 1; cam.far = d * 10; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); };
    const search = () => {
      let lo = 30, hi = K.whole ? 24000 : 12000; // a whole district on a narrow phone can need more than 12 km
      for (let i = 0; i < 30; i++) {
        const d = (lo + hi) / 2; place(d);
        let ok = true;
        for (const q of pts) { p.copy(q).project(cam); if (outside(p)) { ok = false; break; } }
        if (ok) hi = d; else lo = d;
      }
      return hi;
    };
    home.tx = (b[0] + b[2]) / 2; home.tz = (b[1] + b[3]) / 2;
    let d = search();
    for (let k = 0; k < 3; k++) { // centre the campus in the free space between the bars, then fit again
      place(d); let y0 = 9, y1 = -9;
      for (const q of pts) { p.copy(q).project(cam); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
      let x0 = 9, x1 = -9; for (const q of pts) { p.copy(q).project(cam); x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); }
      const th = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2), off = (y0 + y1) / 2 - (yt + yb) / 2, wy = (d * th) / sp, offx = (x0 + x1) / 2 - (xl + xr) / 2, wx = d * th * cam.aspect;
      home.tx += -Math.sin(home.yaw) * off * wy * 0.9 + Math.cos(home.yaw) * offx * wx * 0.9; home.tz += -Math.cos(home.yaw) * off * wy * 0.9 - Math.sin(home.yaw) * offx * wx * 0.9;
      d = search();
    }
    // a point only: start far enough out to see the real streets around it
    // v7: never so close that the scale bar shows less than 100 m (a campus of one small building opened on its roof)
    const d100 = (100 * H) / ((phone ? 90 : 120) * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)) * 1.02;
    return clamp(d, K.pin ? (phone ? 950 : 750) : Math.max(90, d100), K.whole ? 24000 : 8000);
  }
  function clampView(v) {
    v.pitch = clamp(v.pitch, 0.2, 1.52);
    v.dist = clamp(v.dist, lim.minD, lim.maxD);
    v.tx = clamp(v.tx, lim.x0, lim.x1); v.tz = clamp(v.tz, lim.z0, lim.z1); v.ty = clamp(v.ty, 0, 60);
    if (K) { const dx = v.tx - K.PC[0], dz = v.tz - K.PC[1], d = Math.hypot(dx, dz), m = CX ? Math.max(K.PR * 0.92, CX.R) : K.PR * 0.92; if (d > m) { v.tx = K.PC[0] + (dx / d) * m; v.tz = K.PC[1] + (dz / d) * m; } }
  }
  // a view of a few people that no roof hides: the spot and the line to the camera stay clear of buildings
  function blockedAt(x, z, y) { for (const bd of K.B) { if (bd.h <= y || x < bd.bb[0] || x > bd.bb[2] || z < bd.bb[1] || z > bd.bb[3]) continue; if (pip(x, z, bd.ring) && !bd.holes.some(hh => pip(x, z, hh))) return true; } return false; }
  function peopleView(L) {
    const dist = 78, pitch = 0.42, cp = Math.cos(pitch), sp = Math.sin(pitch), cands = L.filter(p => p.g).concat(L.filter(p => !p.g)).slice(0, 60);
    for (const p of cands) {
      const tx = p.g ? p.g[0] : p.x, tz = p.g ? p.g[1] : p.z; if (blockedAt(tx, tz, 0.5)) continue;
      const y0 = p.g ? Math.atan2(p.g[2], p.g[3]) + 0.5 : view.yaw;
      for (let k = 0; k < 8; k++) { const yaw = y0 + k * TAU / 8; let ok = true;
        for (let i = 1; i <= 8 && ok; i++) { const t = i / 8, d = dist * t; if (blockedAt(tx + Math.sin(yaw) * cp * d, tz + Math.cos(yaw) * cp * d, 1.5 + sp * d)) ok = false; }
        if (ok) return { tx, tz, ty: 1.5, dist, pitch, yaw }; }
    }
    const p = L[0]; return { tx: p.x, tz: p.z, ty: 1.5, dist: 60, pitch: 0.7, yaw: view.yaw };
  }
  function applyCam() {
    clampView(view);
    const cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
    camera.position.set(view.tx + Math.sin(view.yaw) * cp * view.dist, view.ty + sp * view.dist, view.tz + Math.cos(view.yaw) * cp * view.dist);
    if (camera.position.y < 4) camera.position.y = 4;
    camera.lookAt(view.tx, view.ty, view.tz);
    { // on a phone the card covers the lower half: lift the picture so the chosen building stays in sight
      const W0 = root.clientWidth || 390, H0 = root.clientHeight || 800, lift = phone && !card.hidden ? Math.round(H0 * 0.2) : 0;
      if (lift) camera.setViewOffset(W0, H0, 0, lift, W0, H0); else if (camera.view && camera.view.enabled) camera.clearViewOffset();
    }
    camera.near = Math.max(0.8, view.dist * 0.012); camera.far = Math.max(4000, view.dist * 12 + (K ? K.ext * 3 : 0)); camera.updateProjectionMatrix();
    sky.position.copy(camera.position); sky.scale.setScalar(camera.far * 0.9);
    if (scene.fog) { scene.fog.near = view.dist * 1.05 + fitDist * 0.35; scene.fog.far = scene.fog.near + fitDist * 2.2 + view.dist * 1.6; }
    // compass and scale bar
    compass.querySelector(".ucv-needle").setAttribute("transform", `rotate(${(view.yaw * 180) / Math.PI} 20 20)`);
    const h = root.clientHeight || 800, mpp = (2 * view.dist * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)) / h;
    const nice = [5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000]; let len = nice[0];
    for (const n of nice) { if (n / mpp <= (phone ? 90 : 120)) len = n; }
    scale.firstChild.style.width = Math.round(len / mpp) + "px"; scale.lastChild.textContent = len >= 1000 ? len / 1000 + " km" : len + " m";
    invalidate();
  }
  function shortestYaw(from, to) { let d = (to - from) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return from + d; }
  function fly(to, ms = 1300, done) {
    atHome = false;
    const tgt = { ...view, ...to }; tgt.yaw = shortestYaw(view.yaw, tgt.yaw); clampView(tgt);
    if (motion === "off" || ms <= 0) { Object.assign(view, tgt); anim = null; applyCam(); if (done) done(); return; }
    if (motion === "calm") ms *= 0.75;
    const dd = Math.hypot(tgt.tx - view.tx, tgt.tz - view.tz);
    anim = { from: { ...view }, to: tgt, t0: performance.now(), ms: ms + Math.min(900, dd * 0.6), done, hop: Math.min(dd * 0.35, fitDist * 0.4) };
  }
  function stepAnim(now) {
    if (!anim) return;
    const t = clamp((now - anim.t0) / anim.ms, 0, 1), k = ease(t), f = anim.from, g = anim.to;
    for (const key of ["tx", "tz", "ty", "yaw", "pitch"]) view[key] = lerp(f[key], g[key], k);
    view.dist = lerp(f.dist, g.dist, k) + Math.sin(Math.PI * k) * anim.hop * (motion === "calm" ? 0.4 : 1);
    applyCam();
    if (t >= 1) { const d = anim.done; anim = null; if (d) d(); }
  }

  // ---- picking ----
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function pick(cx, cy) {
    if (!K) return -1;
    const r = cv.getBoundingClientRect(); ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    // fast pick without touching the big meshes: the ray against each building's box, then a short march inside the box
    // checking the true outline (a few hundred boxes cost far less than raycasting 150k triangles on every hover)
    const o = ray.ray.origin, d = ray.ray.direction; let best = -1, bestT = Infinity;
    for (const bd of K.B) {
      const top = bd.top || bd.h; let t0 = 0, t1 = bestT;
      for (const [lo, hi, oo, dd] of [[bd.bb[0], bd.bb[2], o.x, d.x], [0, top, o.y, d.y], [bd.bb[1], bd.bb[3], o.z, d.z]]) {
        if (Math.abs(dd) < 1e-9) { if (oo < lo || oo > hi) { t0 = 1; t1 = 0; break; } continue; }
        let a1 = (lo - oo) / dd, a2 = (hi - oo) / dd; if (a1 > a2) [a1, a2] = [a2, a1];
        t0 = Math.max(t0, a1); t1 = Math.min(t1, a2); if (t0 > t1) break;
      }
      if (t0 > t1) continue;
      const stp = Math.max(0.4, (t1 - t0) / 60);
      for (let t = t0; t <= t1; t += stp) { const x = o.x + d.x * t, z = o.z + d.z * t; if (pip(x, z, bd.ring)) { if (t < bestT) { bestT = t; best = bd.bid; } break; } }
    }
    return best;
  }
  function groundAt(cx, cy) {
    const r = cv.getBoundingClientRect(); ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera); const d = ray.ray.direction, p = ray.ray.origin;
    if (d.y > -0.02) return null; const t = (view.ty - p.y) / d.y; return [p.x + d.x * t, p.z + d.z * t];
  }

  // ---- labels ----
  let labs = [];
  function makeLabels() {
    labels.innerHTML = ""; labs = [];
    // only a real OpenStreetMap name becomes a label; one label per name (on its largest building)
    const seen = new Map();
    for (const b of K.B) { if (!b.name) continue; const k = b.name.toLowerCase(), o2 = seen.get(k); if (!o2 || b.area > o2.area) seen.set(k, b); }
    for (const b of seen.values()) {
      let text = b.name;
      const code = /^([A-Z]{1,2}\d{1,3}[A-Z]?(?:-[A-Z])?)\s+Building$/i.exec(b.name); if (code) text = code[1];
      if (text.length > 36) text = text.slice(0, 34).replace(/\s+\S*$/, "") + "...";
      const n = el("div", { class: "ucv-lab" + (b.mine ? " ucv-lab-mine" : "") }, b.col >= 0 ? el("i", { style: `background:${K.cColour[b.col]}` }) : null, text, b.col >= 0 && uni && uni.colleges[b.col] && noDash(uni.colleges[b.col].name).toLowerCase() !== text.toLowerCase() ? el("small", { class: "ucv-lab-col" }, noDash(uni.colleges[b.col].name)) : null);
      labels.appendChild(n);
      const pri = (b.mine ? 900 : 0) + (b.col >= 0 ? 400 : 0) + 200 + (b.k === "library" || b.k === "mosque" || b.k === "sports" ? 120 : b.k === "academic" ? 80 : b.k === "housing" ? 10 : 0) + Math.min(100, Math.sqrt(b.area));
      labs.push({ b, n, pri, w: 0, h: 0, named: true });
    }
    for (const f of extraLabs()) { labels.appendChild(f.n); labs.push(f); }
    labs.sort((a, b) => b.pri - a.pri);
  }
  const _v = new THREE.Vector3();
  // v10 phone speed: labels are placed on every camera move. Measure every unmeasured label first (one layout), then only write what changed.
  const putT = (nd, t) => { if (nd._tr !== t) { nd._tr = t; nd.style.transform = t; } };
  const tog = (nd, c, on) => { if (nd.classList.contains(c) !== on) nd.classList.toggle(c, on); };
  const measureLabs = () => { for (const L of labs) if (!L.w && L.n.isConnected) { L.w = L.n.offsetWidth || 60; L.h = L.n.offsetHeight || 20; } };
  function placeLabels() {
    labelsDirty = false;
    if (!K) return;
    measureLabs();
    camera.updateMatrixWorld(); // the camera moved since the last picture: place labels for where it is now
    const W2 = root.clientWidth, H2 = root.clientHeight, taken = [], maxN = phone ? 9 : 18;
    let shown = 0;
    // a label never hides under a panel: the open panels count as taken room
    for (const P of [near, card]) if (!P.hidden && P.offsetParent) { const r = P.getBoundingClientRect(); if (r.width) taken.push([r.left, r.top, r.right, r.bottom]); }
    if (dmode && K.whole) shown += placeDistrict(taken, W2, H2);
    const order = sel >= 0 && !dmode ? labs.slice().sort((a, b) => (b.b.bid === sel) - (a.b.bid === sel)) : labs;
    for (const L of order) {
      if (L.rec) continue; // placed above, with the numbered groups
      const isSel = dmode ? (L.b.k === "dc" || L.b.k === "dp") && dPick.includes(L.b.bid) : L.b.bid === sel, isColl = selColl >= 0 && L.b.col === selColl;
      _v.set(L.b.cx, (L.b.top || L.b.h) + 3, L.b.cz);
      const dcam = _v.distanceTo(camera.position);
      const big = L.b.k === "library" || L.b.k === "mosque" || L.b.k === "sports" || (L.b.k === "academic" && L.b.area > 1500);
      const reach = L.always ? Infinity : L.b.col >= 0 ? fitDist * 2.2 : L.named ? fitDist * 1.5 : big ? fitDist * 1.15 : L.b.k === "stop" ? fitDist * 1.1 : fitDist * 0.42;
      let show = isSel || isColl || (L.always && dcam < (L.reach || Infinity)) || (dcam < reach && shown < maxN);
      _v.project(camera);
      if (_v.z > 1 || _v.z < -1) show = false;
      const x = (_v.x * 0.5 + 0.5) * W2, y = (-_v.y * 0.5 + 0.5) * H2;
      if (show && (x < 8 || x > W2 - 8 || y < 104 || y > H2 - 70)) show = isSel;
      if (show && !L.w) { L.w = L.n.offsetWidth || 60; L.h = L.n.offsetHeight || 20; }
      if (show && !isSel && (x - L.w / 2 < 4 || x + L.w / 2 > W2 - 4)) show = false;
      if (show) {
        if (!L.w) { L.w = L.n.offsetWidth || 60; L.h = L.n.offsetHeight || 20; }
        // a campus name that would collide tries one step up, then one step down (it stays next to its campus)
        const hit = r => taken.some(t => r[0] < t[2] && r[2] > t[0] && r[1] < t[3] && r[3] > t[1]);
        let yy = y, r = [x - L.w / 2 - 3, y - L.h - 3, x + L.w / 2 + 3, y + 3];
        if (!isSel && hit(r)) {
          show = false;
          if (L.always && dmode) for (const dy of [-(L.h + 6), L.h + 6]) { const r2 = [r[0], r[1] + dy, r[2], r[3] + dy]; if (r2[1] > 100 && r2[3] < H2 - 70 && !hit(r2)) { r = r2; yy = y + dy; show = true; break; } }
        }
        if (show) { taken.push(r); shown++; putT(L.n, `translate(${Math.round(x - L.w / 2)}px, ${Math.round(yy - L.h)}px)`); }
      }
      tog(L.n, "ucv-on", show);
      tog(L.n, "ucv-lab-sel", isSel);
    }
  }
  // the whole district: every campus in view has its name on screen. A name too close to the edge slides inward; names that
  // would sit on top of each other become one numbered chip ("3: AUD, UOWD +1") that lists them on a tap. Never a silent gap.
  const clusters = [];
  function clusterNode(k) {
    while (clusters.length <= k) {
      const n = el("div", { class: "ucv-lab ucv-lab-dc ucv-lab-cl" }, el("em", {}), el("span", {}));
      n._tap = () => { if (n._ids) dCluster(n._ids); };
      clusters.push({ n, key: "", w: 0, h: 0 });
    }
    const c = clusters[k]; if (!c.n.parentNode) labels.appendChild(c.n); return c;
  }
  function placeDistrict(taken, W2, H2) {
    const tb = (top.getBoundingClientRect().bottom || 90) + 6;
    const nr = !near.hidden && near.offsetParent ? near.getBoundingClientRect() : null;
    const rw = phone ? near.querySelector(".ucv-near-row") : null, barTop = nr && nr.width && rw ? nr.bottom - rw.getBoundingClientRect().height - 10 : 0;
    const yMax = phone && barTop ? barTop - 6 : H2 - 70;
    const ov = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
    // on a phone the open list only lies over the scene for a moment: names under it wait behind it, they do not regroup
    const panels = phone ? taken.filter(t => !(nr && t[1] === nr.top && t[0] === nr.left)) : taken.slice(), groups = [];
    measureLabs();
    const RL = labs.filter(L => L.rec), picked = L => dPick.includes(L.b.bid);
    const order = RL.slice().sort((a, b) => picked(b) - picked(a) || b.pri - a.pri);
    for (const L of order) {
      L.gx = null;
      _v.set(L.b.cx, (L.b.top || L.b.h) + 3, L.b.cz); _v.project(camera);
      if (_v.z > 1 || _v.z < -1) continue;
      let x = (_v.x * 0.5 + 0.5) * W2, y = (-_v.y * 0.5 + 0.5) * H2;
      if (x < -30 || x > W2 + 30 || y < tb - 30 || y > yMax + 40) continue; // out of the view: the student moved away from it
      if (!L.w) { L.w = L.n.offsetWidth || 60; L.h = L.n.offsetHeight || 20; }
      x = clamp(x, L.w / 2 + 6, W2 - L.w / 2 - 6); y = clamp(y, tb + L.h, yMax);
      const rectAt = yy => [x - L.w / 2 - 3, yy - L.h - 3, x + L.w / 2 + 3, yy + 3];
      let r = rectAt(y), host = null;
      const busy = rr => groups.find(g => ov(rr, g.r)) || (panels.some(p => ov(rr, p)) ? true : null);
      let b = busy(r);
      if (b) for (const dy of [-(L.h + 6), L.h + 6, -2 * (L.h + 6), 2 * (L.h + 6)]) { const yy = y + dy; if (yy - L.h < tb || yy > yMax) continue; const r2 = rectAt(yy); if (!busy(r2)) { r = r2; y = yy; b = null; break; } }
      if (b && !picked(L)) {
        host = b === true ? null : b;
        if (!host && groups.length) { let bd = Infinity; for (const g of groups) { const d = Math.hypot(g.x - x, g.y - y); if (d < bd && !g.fixed) { bd = d; host = g; } } }
      }
      if (host) host.m.push(L);
      else groups.push({ x, y, r, m: [L], fixed: picked(L) });
    }
    // a numbered chip is wider than the name it replaces: merge groups that still touch, a few rounds
    const clText = g => { const nm = [...new Set(g.m.flatMap(L => L.rec.point ? L.rec.shorts : [L.rec.short]))]; return { n: new Set(g.m.flatMap(L => L.rec.ids)).size, t: nm.length > 2 ? `${nm.slice(0, 2).join(", ")} +${nm.length - 2}` : nm.join(", ") }; };
    const size = g => {
      if (g.m.length < 2) return g.r;
      const w = 40 + clText(g).t.length * 7.4, h = 26;
      return [g.x - w / 2 - 3, g.y - h - 3, g.x + w / 2 + 3, g.y + 3];
    };
    let ci = 0;
    for (let round = 0; round < 4; round++) {
      let merged = false;
      for (let i = 0; i < groups.length && !merged; i++) for (let j = i + 1; j < groups.length && !merged; j++) {
        const a = groups[i], c = groups[j]; if (a.fixed || c.fixed) continue;
        if (ov(size(a), size(c))) { a.m.push(...c.m); groups.splice(j, 1); merged = true; }
      }
      if (!merged) break;
    }
    let shown = 0;
    for (const g of groups) {
      if (g.m.length === 1) {
        const L = g.m[0]; L.gx = g; shown++;
        putT(L.n, `translate(${Math.round(g.x - L.w / 2)}px, ${Math.round(g.y - L.h)}px)`); taken.push(g.r);
        continue;
      }
      const c = clusterNode(ci++), ct = clText(g), ids = g.m.map(L => L.b.bid);
      const key = ids.join(",");
      if (c.key !== key) {
        c.key = key; c.n._ids = ids;
        c.n.firstChild.textContent = String(ct.n);
        c.n.lastChild.textContent = ct.t;
        c.n.title = `${ct.n} universities close together: ${g.m.map(L => L.rec.name).join(", ")}. Tap to pick one.`;
        c.n.setAttribute("aria-label", c.n.title);
        c.w = c.n.offsetWidth || 120; c.h = c.n.offsetHeight || 26;
      }
      g.cw = c.w; g.ch = c.h;
      const x = clamp(g.x, c.w / 2 + 6, W2 - c.w / 2 - 6);
      putT(c.n, `translate(${Math.round(x - c.w / 2)}px, ${Math.round(g.y - c.h)}px)`); c.n.classList.add("ucv-on"); shown++;
      taken.push([x - c.w / 2 - 3, g.y - c.h - 3, x + c.w / 2 + 3, g.y + 3]);
    }
    for (let k = ci; k < clusters.length; k++) { clusters[k].n.classList.remove("ucv-on"); clusters[k].n._ids = null; clusters[k].key = ""; }
    for (const L of RL) { tog(L.n, "ucv-on", !!L.gx); tog(L.n, "ucv-lab-sel", picked(L)); }
    return shown;
  }

  // ---- panels ----
  const uniName = uni ? noDash(uni.name) : noDash(window.TRY_UAE_CAMPUS?.[uniId]?.name || "Campus");
  const payload = (p) => ({ tryId: p.tryId, exact: p.exact !== false, uni: { id: uni ? uni.id : uniId, name: uni ? noDash(uni.name) : uniName, url: uni ? uni.url : null }, program: { name: p.name, credits: p.credits == null ? null : p.credits, years: p.years == null ? null : p.years, url: p.url || null } });
  function tryIt(p) {
    const pl = payload(p), cb = o.onTry;
    destroy(true);
    try { if (cb) cb(pl); } catch (e) { /* caller */ }
  }
  function majorRow(p, compact) {
    const meta = [];
    if (p.years) meta.push(`${p.years} years`);
    if (p.credits) meta.push(`${p.credits} credits`); else if (p.note) meta.push(noDash(p.note));
    if (!p.years && !p.credits) meta.push("Length and credits: see the official page");
    else if (!p.years) meta.push("length: see the official page");
    else if (!p.credits && !p.note) meta.push("credits: see the official page");
    if (p.tryId && p.exact === false) meta.push("closest room");
    return el("li", { class: "ucv-major" + (compact ? " ucv-compact" : "") },
      el("div", { class: "ucv-mtxt" }, el("b", {}, noDash(p.name)), el("small", {}, meta.join(", "))),
      el("div", { class: "ucv-mact" },
        p.tryId ? el("button", { type: "button", class: "ucv-try", onclick: () => tryIt(p), "aria-label": `Try ${noDash(p.name)}`, html: ICON.play + "<span>Try it</span>" }) : null,
        !compact && p.tryId && guideFor(p.tryId) ? el("button", { type: "button", class: "ucv-wk", onclick: () => startWalk(p.tryId), "aria-label": `Walk a sample week of ${noDash(p.name)}` }, "Walk a sample week") : null,
        !compact && p.url ? el("a", { class: "ucv-off", href: p.url, target: "_blank", rel: "noopener noreferrer" }, "Official page") : null));
  }
  const collBuildings = ci => (K ? K.B.filter(b => b.col === ci) : []);
  let openColl = -1;
  function renderSheet() {
    sheet.innerHTML = "";
    const head = el("div", { class: "ucv-shead" },
      el("div", {}, el("h3", {}, "Faculties"), el("p", {}, uni && uni.colleges && uni.colleges.length ? (window.TryColleges ? window.TryColleges.summary(uni).text + ". " : "") + "Tap one to see its majors." : "No faculty list for this university yet.")),
      el("button", { type: "button", class: "ucv-x", "aria-label": "Close faculties", html: ICON.close, onclick: () => toggleSheet(false) }));
    sheet.append(head);
    const body = el("div", { class: "ucv-sbody" });
    const cols = (uni && uni.colleges) || [];
    const list = el("ul", { class: "ucv-colls" });
    cols.forEach((c, ci) => {
      const bs = collBuildings(ci), onMap = bs.length > 0, isOpen = openColl === ci, isGrp = !!(window.TryColleges && window.TryColleges.display(c).group);
      const row = el("li", { class: "ucv-coll" + (isOpen ? " ucv-open" : "") });
      const btn = el("button", { type: "button", class: "ucv-chead", "aria-expanded": isOpen ? "true" : "false", onclick: () => chooseCollege(ci) },
        el("i", { class: "ucv-dot", style: `background:${K ? K.cColour[ci] : collegeColour(c.name, ci)}` }),
        el("span", { class: "ucv-cname" }, el("b", {}, window.TryColleges ? window.TryColleges.display(c).name : noDash(c.name)), el("small", {}, `${c.programs.length} major${c.programs.length === 1 ? "" : "s"}`)),
        isGrp ? null : el("span", { class: "ucv-where" + (onMap ? " ucv-yes" : ""), html: onMap ? ICON.pin + "<span>On the map</span>" : "<span>Not on the map</span>" }));
      row.append(btn);
      if (isOpen) {
        const box = el("div", { class: "ucv-cbody" });
        if (isGrp) { /* a program group is not a college: no building to find */ } else if (!onMap) box.append(el("p", { class: "ucv-note" }, "Building not confirmed on the open map. You can still try every major below."));
        else box.append(el("p", { class: "ucv-note ucv-good" }, el("span", {}, bs.length > 1 ? `${bs.length} buildings on the open map: ${bs.slice(0, 2).map(b => noDash(b.name)).join(", ")}${bs.length > 2 ? "..." : ""}.` : `Building on the open map: ${noDash(bs[0].name)}.`), el("button", { type: "button", class: "ucv-showc", onclick: () => showOnCampus(ci) }, "Show on campus")));
        box.append(el("ul", { class: "ucv-majors" }, c.programs.map(p => majorRow(p, false))));
        row.append(box);
      }
      list.append(row);
    });
    body.append(list);
    // places: works even when no building has a name
    if (K) {
      const present = ["academic", "library", "housing", "sports", "mosque"].map(k => [k, K.B.filter(b => b.k === k)]).filter(x => x[1].length);
      if (present.length) {
        body.append(el("h4", {}, "Also on campus"));
        body.append(el("div", { class: "ucv-places" }, present.map(([k, bs]) => el("button", { type: "button", class: "ucv-place", onclick: () => visitKind(k) }, `${bs.length > 1 ? KIND[k].plural : KIND[k].word}`, el("small", {}, String(bs.length))))));
      }
    }
    sheet.append(body);
  }
  const kindCursor = {};
  function visitKind(k) {
    const bs = K.B.filter(b => b.k === k).sort((a, b) => b.area - a.area);
    if (!bs.length) return;
    const i = (kindCursor[k] = ((kindCursor[k] ?? -1) + 1) % bs.length);
    if (phone) toggleSheet(false);
    selectBuilding(bs[i].bid, true);
  }
  function toggleSheet(show) {
    const s = show == null ? sheet.hidden : show;
    sheet.hidden = !s; facBtn.setAttribute("aria-expanded", s ? "true" : "false"); facBtn.classList.toggle("ucv-act", s);
    if (s) { stopTour(); hint.classList.add("ucv-gone"); if (phone) hideCard(); renderSheet(); } else { selColl = -1; if (K) { K.U.uSelCol.value = mineCol; if (mineCol >= 0) K.U.uGlow.value.set(K.cColour[mineCol]); } invalidate(); }
  }
  function chooseCollege(ci) {
    openColl = openColl === ci ? -1 : ci;
    selColl = openColl; K.U.uSelCol.value = openColl >= 0 ? openColl : mineCol; if (openColl < 0 && mineCol >= 0) K.U.uGlow.value.set(K.cColour[mineCol]);
    if (openColl >= 0) K.U.uGlow.value.set(K.cColour[ci]);
    renderSheet(); invalidate();
    if (openColl >= 0) flyToCollege(ci, !phone);
  }
  function showOnCampus(ci) { // v9: the list button: select the college, fly to its confirmed building(s), and on a phone slide the list away so the building is in view
    openColl = ci; selColl = ci; K.U.uSelCol.value = ci; K.U.uGlow.value.set(K.cColour[ci]);
    if (phone) { sheet.hidden = true; facBtn.setAttribute("aria-expanded", "false"); facBtn.classList.remove("ucv-act"); } else renderSheet();
    invalidate(); flyToCollege(ci, true);
  }
  function flyToCollege(ci, card) {
    const bs = collBuildings(ci);
    if (bs.length) {
      let x = 0, z = 0, r = 0; for (const b of bs) { x += b.cx; z += b.cz; } x /= bs.length; z /= bs.length;
      for (const b of bs) r = Math.max(r, Math.hypot(b.cx - x, b.cz - z) + Math.sqrt(b.area) / 2);
      const big = bs.reduce((a, b) => (b.area > a.area ? b : a));
      fly({ tx: x, tz: z, ty: big.h * 0.3, dist: clamp(r * 3 + big.h * 3 + 90, 110, fitDist), pitch: 0.7 });
      if (card) showCard(big);
    }
  }
  function showCard(b) {
    card.innerHTML = "";
    // v6 integration: floors or height only when the open map gives them (l or hm), never from a guessed height
    const word = kindWord(b), L = b.src && +b.src.l > 0 ? Math.round(+b.src.l) : 0, HM = b.src && +b.src.hm > 0 ? Math.round(+b.src.hm) : 0;
    const tall = L ? `, ${L} floor${L === 1 ? "" : "s"}` : HM ? `, ${HM} m tall` : "";
    const size = `About ${Math.round(b.mr.L)} by ${Math.round(Math.max(b.mr.W, 1))} m` + tall;
    const titleTxt = b.name || word;
    const c = b.col >= 0 && uni ? uni.colleges[b.col] : null;
    card.append(
      el("div", { class: "ucv-chd" },
        el("div", { class: "ucv-cic", style: c ? `background:${K.cColour[b.col]}` : "", html: kindIcon(b.k) }),
        el("div", {}, el("h3", {}, titleTxt), el("p", {}, b.name ? `${word}. ${size}.` : `${size}.`)),
        el("button", { type: "button", class: "ucv-x", "aria-label": "Close", html: ICON.close, onclick: () => selectBuilding(-1) })),
      ...(c && kindOf(b.k) !== "other" ? [el("p", { class: "ucv-about" }, aboutOf(b))] : []),
      c ? el("div", { class: "ucv-cfac" },
        el("p", {}, el("b", {}, noDash(c.name)), b.colBy === "name" ? " (matched by its name on the open map)" : ""),
        el("ul", { class: "ucv-majors" }, c.programs.slice(0, phone ? 2 : 3).map(p => majorRow(p, true))),
        c.programs.length > (phone ? 2 : 3) ? el("button", { type: "button", class: "ucv-more", onclick: () => { toggleSheet(true); if (openColl !== b.col) chooseCollege(b.col); } }, `See all ${c.programs.length} majors`) : null)
        : el("p", { class: "ucv-about" }, aboutOf(b) + (b.k === "other" && uni && uni.colleges && uni.colleges.length ? " Find your faculty in the Faculties list." : "")));
    card.hidden = false;
  }
  function hideCard() { if (card.hidden) return; card.hidden = true; applyCam(); }
  function kindIcon(k) {
    const P = {
      academic: '<path d="M3 9l9-5 9 5-9 5z" fill="currentColor"/><path d="M7 11.5v4.2c0 1.4 2.3 2.8 5 2.8s5-1.4 5-2.8v-4.2" fill="none" stroke="currentColor" stroke-width="2"/>',
      library: '<path d="M5 4h4v16H5zM10 4h4v16h-4z" fill="currentColor"/><path d="M15.5 5l3.8-1 3 15.4-3.8 1z" fill="currentColor"/>',
      housing: '<path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" fill="currentColor"/>',
      mosque: '<path d="M7 12a5 5 0 0 1 10 0v8H7z" fill="currentColor"/><path d="M12 3v3M20 8v12M4 8v12" stroke="currentColor" stroke-width="2"/>',
      sports: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 12h16M12 4c3 3 3 13 0 16M12 4c-3 3-3 13 0 16" fill="none" stroke="currentColor" stroke-width="1.6"/>',
      parking: '<path d="M7 20V4h6a4.5 4.5 0 0 1 0 9H7" fill="none" stroke="currentColor" stroke-width="2.6"/>',
      service: '<circle cx="12" cy="12" r="3.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" stroke="currentColor" stroke-width="2"/>',
      other: '<path d="M4 20V8l8-4 8 4v12z" fill="currentColor"/><path d="M9 20v-5h6v5" fill="#fff" opacity=".7"/>',
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${P[k] || P.other}</svg>`;
  }
  function selectBuilding(bid, flyTo) {
    if (dmode) return dSelect(bid, flyTo !== false);
    sel = bid; if (K) K.U.uSel.value = bid;
    const b = bid >= 0 && K ? K.byBid.get(bid) : null;
    if (b) {
      K.U.uGlow.value.set(b.col >= 0 ? K.cColour[b.col] : TK.accent);
      if (selColl >= 0 && b.col !== selColl) { selColl = -1; K.U.uSelCol.value = mineCol; }
      if (phone && !sheet.hidden) toggleSheet(false);
      showCard(b); applyCam();
      if (flyTo) fly({ tx: b.cx, tz: b.cz, ty: Math.min(b.top || b.h, 40) * 0.35, dist: clamp(Math.sqrt(b.area) * 2.4 + (b.top || b.h) * 2.2 + 50, 70, 420) * (phone ? 1.35 : 1), pitch: 0.62 });
    } else hideCard();
    invalidate();
  }
  function goHome() { stopTour(); selectBuilding(-1); fly({ ...home, dist: fitDist }, 1400); atHome = true; if (anim) anim.toHome = true; }

  // ---- tour ----
  function tourStops() {
    const pool = K.B.slice().sort((a, b) => score(b) - score(a)), out = [];
    function score(b) { return (b.col >= 0 ? 500 : 0) + (b.name ? 150 : 0) + ({ library: 220, mosque: 200, sports: 160, academic: 140, housing: 60 }[b.k] || 0) + Math.min(200, Math.sqrt(b.area) * 2); }
    const sep = Math.max(90, fitDist * 0.18);
    for (const b of pool) { if (out.length >= 7) break; if (out.every(s => Math.hypot(s.cx - b.cx, s.cz - b.cz) > sep)) out.push(b); }
    return out;
  }
  function startTour() {
    if (!K || motion === "off" || dmode) return;
    const stops = tourStops(); if (!stops.length) return;
    endWalk(); tour = { stops, i: -1, phase: "fly", t: 0 }; hint.classList.add("ucv-gone");
    tourBtn.innerHTML = ICON.stop + "<span>Stop tour</span>"; tourBtn.classList.add("ucv-act");
    hideCard(); if (!sheet.hidden) toggleSheet(false);
    nextStop();
  }
  function nextStop() {
    if (!tour) return;
    tour.i = (tour.i + 1) % tour.stops.length; const b = tour.stops[tour.i];
    tour.phase = "fly";
    caption.hidden = false; caption.innerHTML = ""; caption.append(el("small", {}, `Tour ${tour.i + 1} of ${tour.stops.length}`), el("b", {}, b.name || kindWord(b)), b.col >= 0 && uni ? el("span", {}, noDash(uni.colleges[b.col].name)) : el("span", {}, aboutOf(b)));
    sel = b.bid; K.U.uSel.value = b.bid; K.U.uGlow.value.set(b.col >= 0 ? K.cColour[b.col] : TK.accent); invalidate();
    fly({ tx: b.cx, tz: b.cz, ty: Math.min(b.top || b.h, 40) * 0.3, dist: clamp(Math.sqrt(b.area) * 2.6 + b.h * 2.5 + 90, 120, 480), pitch: 0.55, yaw: view.yaw + 0.9 }, 3200, () => { if (tour) { tour.phase = "orbit"; tour.t = 0; } });
  }
  function stepTour(dt) {
    if (!tour || tour.phase !== "orbit" || anim) return;
    tour.t += dt; view.yaw += dt * (motion === "calm" ? 0.05 : 0.11); applyCam();
    if (tour.t > 4.5) nextStop();
  }
  function stopTour() {
    if (!tour) return;
    tour = null; anim = null; caption.hidden = true; sel = -1; if (K) K.U.uSel.value = -1; invalidate();
    tourBtn.innerHTML = ICON.tour + "<span>Tour</span>"; tourBtn.classList.remove("ucv-act");
  }

  // ---- walk a sample week (optional): the major's sample week from window.TRY_GUIDE, placed on real buildings by kind ----
  const DAY = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };
  const BLOCK = { lecture: "Lecture", seminar: "Seminar", tutorial: "Tutorial", lab: "Lab", workshop: "Workshop", studio: "Studio", project: "Project work", study: "Study time", clinic: "Clinic", field: "Field work" };
  const guideFor = id => { const g = id && window.TRY_GUIDE && window.TRY_GUIDE[id]; return g && Array.isArray(g.week) && g.week.some(d => d && Array.isArray(d.blocks) && d.blocks.length) ? g : null; };
  function programOf(tryId) {
    const cs = (uni && uni.colleges) || [];
    for (let ci = 0; ci < cs.length; ci++) for (const p of cs[ci].programs || []) if (p.tryId === tryId) return { p, ci };
    return null;
  }
  let walk = null;
  function weekStops(tryId, ci) {
    const g = guideFor(tryId); if (!g || !K) return [];
    const size = b => b.area * Math.max(1, b.h);
    const own = K.B.filter(b => ci >= 0 && b.col === ci).sort((a, b) => size(b) - size(a));
    const acad = K.B.filter(b => b.k === "academic" && !(nameKind(b) && /Library|Housing|Mosque|Dining/.test(nameKind(b).word))).sort((a, b) => size(b) - size(a));
    const A = own[0] || acad[0] || null, Bb = own.find(b => b !== A) || acad.find(b => b !== A) || A;
    const L = K.B.filter(b => b.k === "library" || (nameKind(b) && nameKind(b).word === "Library")).sort((a, b) => size(b) - size(a))[0] || null;
    const out = [];
    for (const d of g.week) for (const blk of (d && d.blocks) || []) {
      const k = String(blk.k || "").toLowerCase(); let b = A, off = false;
      if (k === "lab" || k === "workshop" || k === "studio" || k === "project") b = Bb;
      else if (k === "study") b = L;
      else if (k === "clinic" || k === "field" || k === "placement") { b = null; off = true; }
      if (!b && !off) continue; // no library, or no teaching building: skip quietly
      out.push({ day: DAY[d.d] || noDash(d.d || ""), k, word: BLOCK[k] || (k ? k[0].toUpperCase() + k.slice(1) : "Class"), t: noDash(blk.t || ""), h: +blk.h || 0, b, off });
    }
    return out;
  }
  function startWalk(tryId) {
    const pr = programOf(tryId); if (!K || !pr) return false;
    const stops = weekStops(tryId, pr.ci); if (!stops.length) return false;
    stopTour(); if (!sheet.hidden) toggleSheet(false); hideCard();
    walk = { stops, i: -1, p: pr.p }; hint.classList.add("ucv-gone");
    root.classList.add("ucv-walking");
    stepWalk(1);
    return true;
  }
  function stepWalk(dir) {
    if (!walk) return;
    walk.i = clamp(walk.i + dir, 0, walk.stops.length - 1);
    const s = walk.stops[walk.i], last = walk.i === walk.stops.length - 1;
    caption.hidden = false; caption.innerHTML = "";
    const where = s.off ? "This happens off campus, not in a campus building." : (s.b.name || kindWord(s.b)) + (s.b.col >= 0 && uni ? `, ${noDash(uni.colleges[s.b.col].name)}` : "");
    const disc = el("p", { class: "ucv-wdisc" }, `A sample week for ${noDash(walk.p.name)}, placed on this campus so you can picture it. The real timetable is on the `,
      walk.p.url ? el("a", { href: walk.p.url, target: "_blank", rel: "noopener noreferrer" }, "official page") : "official page", ".");
    const nav = el("div", { class: "ucv-wnav" },
      el("button", { type: "button", class: "ucv-dbtn", disabled: walk.i === 0, onclick: () => stepWalk(-1) }, "Back"),
      el("span", {}, `${walk.i + 1} of ${walk.stops.length}`),
      el("button", { type: "button", class: "ucv-dbtn" + (last ? "" : " ucv-main"), onclick: () => (last ? endWalk() : stepWalk(1)) }, last ? "End the week" : "Next"));
    caption.append(el("small", {}, `${s.day}, ${s.word.toLowerCase()}${s.h ? `, ${s.h} hour${s.h === 1 ? "" : "s"}` : ""}`), el("b", {}, s.t || s.word), el("span", {}, where), disc, nav);
    caption.classList.add("ucv-week");
    if (s.off) { sel = -1; K.U.uSel.value = -1; fly({ ...home, dist: fitDist }, 1400); }
    else {
      const b = s.b; sel = b.bid; K.U.uSel.value = b.bid; K.U.uGlow.value.set(b.col >= 0 ? K.cColour[b.col] : TK.accent);
      fly({ tx: b.cx, tz: b.cz, ty: Math.min(b.top || b.h, 40) * 0.3, dist: clamp(Math.sqrt(b.area) * 2.6 + b.h * 2.5 + 90, 120, 480) * (phone ? 1.3 : 1), pitch: 0.55, yaw: view.yaw + 0.5 }, 1600);
    }
    invalidate();
    try { nav.lastChild.focus({ preventScroll: true }); } catch (e) { /* ok */ }
  }
  function endWalk() {
    if (!walk) return;
    walk = null; caption.hidden = true; caption.classList.remove("ucv-week"); root.classList.remove("ucv-walking");
    sel = -1; if (K) K.U.uSel.value = -1; invalidate();
  }

  // ---- input ----
  const ptrs = new Map(); let gest = null, lastTap = { t: 0, x: 0, y: 0 }, downAt = null, hoverT = 0;
  on(cv, "contextmenu", e => e.preventDefault());
  const down = e => {
    try { cv.setPointerCapture(e.pointerId); } catch (er) { /* fine */ }
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (tour) stopTour();
    if (anim && !tour) anim = null;
    atHome = false;
    hint.classList.add("ucv-gone");
    // a finger that lands on a tappable label still turns, pans and pinches the scene; a tap on it runs the label's own action
    const lab = e.target && e.target.closest ? e.target.closest(".ucv-lab") : null;
    if (ptrs.size === 1) { downAt = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0, tap: lab && lab._tap ? lab._tap : null }; gest = { mode: (e.button === 2 || e.shiftKey || e.ctrlKey || e.metaKey) ? "pan" : "orbit" }; }
    else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; gest = { mode: "two", d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, ang: Math.atan2(b.y - a.y, b.x - a.x) }; if (downAt) downAt.moved = 99; }
  };
  on(cv, "pointerdown", down);
  on(labels, "pointerdown", e => { if (e.target && e.target.closest && e.target.closest(".ucv-lab")) { e.preventDefault(); down(e); } });
  function panBy(dx, dy) {
    const h = root.clientHeight || 800, wpp = (2 * view.dist * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)) / h;
    const cy = Math.cos(view.yaw), sy = Math.sin(view.yaw), k = 1 / Math.max(0.45, Math.sin(view.pitch));
    view.tx -= (dx * cy) * wpp + (dy * sy) * wpp * k; view.tz -= (-dx * sy) * wpp + (dy * cy) * wpp * k;
  }
  on(cv, "pointermove", e => {
    const p = ptrs.get(e.pointerId);
    if (!p) { // hover
      const now = performance.now(); if (now - hoverT < 70 || !K || e.pointerType !== "mouse") return; hoverT = now;
      const b = pick(e.clientX, e.clientY); if (b !== hover) { hover = b; K.U.uHover.value = b; cv.style.cursor = b >= 0 ? "pointer" : ""; if (dmode) dHover(b); dirty = true; loop(); }
      return;
    }
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (downAt) downAt.moved += Math.abs(dx) + Math.abs(dy);
    if (!gest) return;
    if (ptrs.size === 1) {
      if (gest.mode === "orbit") { view.yaw -= dx * 0.0055; view.pitch += dy * 0.0045; }
      else panBy(dx, dy);
      applyCam();
    } else if (ptrs.size >= 2 && gest.mode === "two") {
      const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, ang = Math.atan2(b.y - a.y, b.x - a.x);
      panBy(mx - gest.mx, my - gest.my);
      if (gest.d > 10 && d > 10) view.dist *= gest.d / d;
      let da = ang - gest.ang; if (da > Math.PI) da -= TAU; if (da < -Math.PI) da += TAU; view.yaw -= da;
      gest.d = d; gest.mx = mx; gest.my = my; gest.ang = ang; applyCam();
    }
  });
  const up = e => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.delete(e.pointerId);
    if (ptrs.size === 1) { const [q2] = [...ptrs.values()]; gest = { mode: "orbit" }; q2.x = q2.x; }
    if (ptrs.size === 0) {
      gest = null;
      if (downAt && downAt.tap && downAt.moved < 8 && performance.now() - downAt.t < 600 && e.type === "pointerup") { downAt.tap(); lastTap.t = 0; }
      else if (downAt && downAt.moved < 8 && performance.now() - downAt.t < 450 && e.type === "pointerup") {
        const now = performance.now(), dbl = now - lastTap.t < 340 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30;
        let b = pick(e.clientX, e.clientY);
        if (dmode && b < 0) b = dGround(e.clientX, e.clientY);
        if (dmode && dbl && b >= 0) { lastTap.t = 0; dEnter(K.byBid.get(b), 0); }
        else if (dbl) {
          if (b >= 0) selectBuilding(b, true);
          else { const g = groundAt(e.clientX, e.clientY); if (g) fly({ tx: g[0], tz: g[1], dist: view.dist * 0.55 }, 900); }
          lastTap.t = 0;
        } else { selectBuilding(b, false); lastTap = { t: now, x: e.clientX, y: e.clientY }; }
      }
      downAt = null;
    }
  };
  on(cv, "pointerup", up); on(cv, "pointercancel", up);
  on(cv, "wheel", e => {
    e.preventDefault(); if (tour) stopTour(); anim = null; atHome = false; hint.classList.add("ucv-gone");
    const g0 = groundAt(e.clientX, e.clientY), f = Math.exp(clamp(e.deltaY, -120, 120) * (e.deltaMode === 1 ? 0.05 : 0.0016));
    const before = view.dist; view.dist = clamp(view.dist * f, lim.minD, lim.maxD);
    if (g0 && view.dist !== before) { const k = 1 - view.dist / before; view.tx += (g0[0] - view.tx) * k; view.tz += (g0[1] - view.tz) * k; }
    applyCam();
  }, { passive: false });
  on(root, "keydown", e => {
    if (e.key === "Escape") { e.preventDefault(); if (walk) endWalk(); else if (!card.hidden) selectBuilding(-1); else if (!sheet.hidden) toggleSheet(false); else if (tour) stopTour(); else api.close(); return; }
    if (e.target !== cv) return;
    const s = 60;
    if (e.key === "ArrowLeft") panBy(s, 0); else if (e.key === "ArrowRight") panBy(-s, 0); else if (e.key === "ArrowUp") panBy(0, s); else if (e.key === "ArrowDown") panBy(0, -s);
    else if (e.key === "+" || e.key === "=") view.dist *= 0.8; else if (e.key === "-" || e.key === "_") view.dist *= 1.25;
    else if (e.key === "q" || e.key === "Q") view.yaw += 0.2; else if (e.key === "e" || e.key === "E") view.yaw -= 0.2; else return;
    e.preventDefault(); stopTour(); atHome = false; applyCam();
  });
  on(backBtn, "click", () => (fromD && !dmode ? openWhole(fromD) : api.close()));
  on(facBtn, "click", () => toggleSheet());
  on(tourBtn, "click", () => (tour ? stopTour() : startTour()));
  on(homeBtn, "click", () => goHome());
  on(weekBtn, "click", () => (walk ? endWalk() : startWalk(o.major)));
  const weekReady = () => { weekBtn.hidden = dmode || !(K && o.major && guideFor(o.major) && programOf(o.major)); if (!sheet.hidden) renderSheet(); };
  on(window, "tryguide", weekReady);
  on(compass, "click", () => fly({ yaw: 0 }, 700));
  const ro = new ResizeObserver(() => sizeNow()); ro.observe(root); offs.push(() => ro.disconnect());
  on(document, "visibilitychange", () => { if (!document.hidden) { last = performance.now(); loop(); } });

  // ---- loop: a frame only when something changed ----
  // Ambient motion (Motion "Full" only: water, walking people, the selection pulse) runs at 30 frames a second at most and
  // stops 20 s after the last input. In Calm and Off nothing is drawn while the student is not moving the view.
  const ft = [];
  const ambient = () => motion === "full" && !!K && performance.now() - lastInput < 20000;
  function invalidate() { dirty = labelsDirty = true; lastInput = performance.now(); loop(); }
  function loop() { if (destroyed || raf || document.hidden) return; raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0; if (destroyed || document.hidden) return;
    const tickDt = now - prevTick, wasDrew = prevDrew && chained; prevTick = now; prevDrew = false; chained = false;
    const amb = ambient(), moving = !!anim || !!tour || ptrs.size > 0;
    if (!dirty && !moving) {
      if (!amb) return;
      if (now - lastDraw < 32) { if (!ambT) ambT = setTimeout(() => { ambT = 0; loop(); }, 33 - (now - lastDraw)); return; }
    }
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    stepAnim(now); stepTour(dt);
    if (amb && K) { tClock += dt; K.U.uTime.value = tClock; if (K.people.walkers.length && K.people.body && K.people.body.visible) K.placePeople(dt); }
    if (labelsDirty) placeLabels();
    if (!holdDraw) {
      let busy = holdSample > 0; if (holdSample > 0) holdSample--;
      if (shadowNeed && shadowsOn) { renderer.shadowMap.needsUpdate = true; shadowNeed = false; busy = true; holdSample = 2; }
      const t0 = performance.now();
      renderer.render(scene, camera);
      const ms = performance.now() - t0; frameMs = frames ? frameMs * 0.92 + ms * 0.08 : ms; frames++;
      calls = renderer.info.render.calls; tris = renderer.info.render.triangles;
      prevDrew = true; lastDraw = now; dirty = false;
      if (K && !firstPicAt) firstPicAt = performance.now();
      if (wasDrew && !busy && tickDt > 0 && tickDt < 100) sampleFrame(tickDt); // only back-to-back frames say how fast the chip is
    }
    if (anim || tour || ptrs.size || dirty) { chained = prevDrew; loop(); } else if (amb && !ambT) ambT = setTimeout(() => { ambT = 0; loop(); }, 33);
  }
  // adaptive quality: when the one-second average is slower than about 52 frames a second, step down one level;
  // step up again only after 6 s of fast frames, and never back to a level already found too slow in this visit
  const qwin = { n: 0, sum: 0, good: 0 };
  function sampleFrame(dt) {
    ft.push(dt); if (ft.length > 90) ft.shift();
    qwin.n++; qwin.sum += dt; (qwin.v = qwin.v || []).push(dt);
    if (qwin.sum < 700 || qwin.n < 16) return;
    const avg = qwin.v.sort((a, b) => a - b)[Math.floor(qwin.v.length / 2)]; qwin.v = []; // the median: one slow frame (a shader, a shadow pass) never decides
    if (avg > 19 && qlvl < QMAX) { qbad = Math.max(qbad, qlvl); qlvl++; qwin.good = 0; applyQuality(); }
    else if (avg < 12) { qwin.good += qwin.sum; if (qwin.good >= 6000 && qlvl > 0 && qlvl - 1 > qbad) { qlvl--; qwin.good = 0; applyQuality(); } }
    else qwin.good = 0;
    qwin.n = 0; qwin.sum = 0;
  }
  let shadowsOn = true;
  function applyQuality() {
    const pr = PRS[Math.min(qlvl, PRS.length - 1)];
    if (Math.abs(renderer.getPixelRatio() - pr) > 0.001) { renderer.setPixelRatio(pr); renderer.setSize(root.clientWidth || window.innerWidth, root.clientHeight || window.innerHeight, false); }
    applyLife();
    const wantShadows = qlvl < PRS.length; // only one catcher reads the shadow map, so turning it off needs no shader rebuild
    if (wantShadows && !shadowsOn) shadowNeed = true;
    shadowsOn = wantShadows; if (K) K.catcher.visible = wantShadows;
    try { sessionStorage.setItem(QKEY, String(qlvl)); } catch (e) { /* private mode */ }
    invalidate();
  }
  // people show in Full and Calm (walking only in Full), never in Off or at the lowest quality level
  function applyLife() {
    if (!K) return;
    const showPeople = motion !== "off" && qlvl < QMAX;
    for (const m of [K.people.body, K.people.head]) if (m) m.visible = showPeople;
  }

  // ---- build: the ground and the buildings first, then trees, cars, people and lamps in small slices ----
  const QWORD = { campus: "the centre of its campus outline on OpenStreetMap", building: "the building or point named for it on OpenStreetMap", address: "the address on its official page, found on OpenStreetMap" };
  const siteLabel = s => noDash(s && s.name ? s.name : "Main site");
  const majorColsFor = u => { const out = []; if (!o.major || !u) return out; (u.colleges || []).forEach((c, ci) => { if ((c.programs || []).some(p => p.tryId === o.major)) out.push(ci); }); return out; };
  let CX = null, showGen = 0, mineCol = -1;
  function renderSites() {
    const multi = sites.length > 1;
    siteBtn.hidden = !multi; if (!multi) { toggleSites(false); return; }
    siteBtn.innerHTML = "";
    siteBtn.append(el("b", {}, `Site ${sites.indexOf(site) + 1} of ${sites.length}`), el("span", {}, siteLabel(site)), el("i", { html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' }));
    siteBtn.setAttribute("aria-label", `Site ${sites.indexOf(site) + 1} of ${sites.length}: ${siteLabel(site)}. Choose another site`);
    siteMenu.innerHTML = "";
    siteMenu.append(el("p", { class: "ucv-sites-h" }, `${sites.length} sites`));
    for (const s of sites) siteMenu.append(el("button", { type: "button", role: "menuitem", class: "ucv-siteopt" + (s === site ? " ucv-on" : ""), "aria-current": s === site ? "true" : null, onclick: () => { toggleSites(false); if (s !== site) switchTo(uni, s); } },
      el("b", {}, siteLabel(s)), el("small", {}, [s.emirate, s.file ? `${s.n} building${s.n === 1 ? "" : "s"}` : "Location only"].filter(Boolean).join(" · "))));
  }
  function toggleSites(show) { const s = show == null ? siteMenu.hidden : show; siteMenu.hidden = !s; siteBtn.setAttribute("aria-expanded", s ? "true" : "false"); if (s) { hideCard(); if (!sheet.hidden) toggleSheet(false); } }
  on(siteBtn, "click", () => toggleSites());
  const disposeGroup = g => g.traverse(x => { if (x.geometry) x.geometry.dispose(); for (const m of [].concat(x.material || [])) { if (m.map) m.map.dispose(); m.dispose(); } });
  function clearScene() {
    stopTour(); endWalk(); selectBuilding(-1); if (!sheet.hidden) toggleSheet(false); toggleSites(false); openColl = -1;
    if (K) { scene.remove(K.group); disposeGroup(K.group); }
    if (CX) { scene.remove(CX.group); disposeGroup(CX.group); }
    K = null; CX = null; refined = false; labs = []; labels.innerHTML = ""; empty.hidden = true; near.hidden = true; markNote.hidden = true; firstPicAt = 0; mineCol = -1;
    scale.hidden = false;
    // leave the whole-district scene: its picks, its line, its panel, and the campus buttons back in the dock
    dmode = false; dPick = []; dHov = -1; dLineMesh = null; hover = -1;
    root.classList.remove("ucv-whole", "ucv-dcard"); near.classList.remove("ucv-near-d"); card.classList.remove("ucv-card-d");
    facBtn.hidden = false; homeBtn.querySelector("span").textContent = "Whole campus";
  }
  // a new site or a neighbour: same view, same renderer, no reload
  function switchTo(u, s) {
    if (destroyed) return Promise.resolve({ ok: false });
    clearScene();
    if (u !== uni) { uni = u; uniId = u.id; sites = siteList(uniId, data); title.querySelector("h2").textContent = noDash(u.name); }
    site = s || pickSite(sites);
    return show();
  }
  function kindLegend() { // v7 space look: the colours of the kinds this scene has (from the data), at most six rows
    legend.replaceChildren(); const T = dark ? KTINT.dark : KTINT.day, n = {};
    for (const b of (K && K.B) || []) n[b.k] = (n[b.k] || 0) + 1;
    const ks = ["academic", "library", "housing", "sports", "mosque", "parking", "service", "other"].filter(k => n[k]).slice(0, 6);
    for (const k of ks) legend.append(el("li", {}, el("i", { style: "background:" + T[k] }), n[k] > 1 ? KIND[k].plural : KIND[k].word));
    legend.hidden = ks.length < 2;
  }
  function setMarks() { // the chosen major's faculty, when a building's real name plainly belongs to it; else nothing at all
    if (!K) return;
    const mine = K.mine; mineCol = mine.length ? mine[0].col : -1;
    K.U.uSelCol.value = mineCol; if (mineCol >= 0) K.U.uGlow.value.set(K.cColour[mineCol]);
    markNote.hidden = !mine.length; markNote.innerHTML = "";
    if (mine.length && uni) markNote.append(el("i", { style: `background:${K.cColour[mineCol]}` }), `${noDash(uni.colleges[mineCol].name)}: ${mine.length === 1 ? "1 building" : `${mine.length} buildings`} named for it on the map`);
  }
  // a panel appeared, folded or opened: fit again around it, and glide there when the view was at home
  function refit() {
    if (atHome && anim && anim.toHome) sizeNow(); // the glide home takes the new frame
    else if (atHome && !anim) { atHome = false; sizeNow(); fly({ ...home }, 700); atHome = true; if (anim) anim.toHome = true; }
    else sizeNow();
    labelsDirty = true; invalidate();
  }
  function setNear() {
    near.innerHTML = ""; near.hidden = true; near.classList.remove("ucv-near-d", "ucv-fold");
    if (!CX) return;
    scale.hidden = true; // the rings at 500 m and 1 km take the scale bar's place
    if (!CX.neighbours.length) return;
    near.append(el("span", { class: "ucv-near-h" }, CX.label ? `Also in ${CX.label}` : "Also near"));
    const list = el("div", { class: "ucv-near-l" });
    for (const n of CX.neighbours.slice(0, phone ? 4 : 8)) {
      const U = (data.unis || []).find(x => x.id === n.id);
      const dw = n.approx ? "location approximate" : fmtDist(n.dist);
      list.append(el("button", { type: "button", class: "ucv-nb", disabled: !U, onclick: () => refocus(n.id), "aria-label": `${U ? noDash(U.name) : n.name}, ${n.approx ? dw : `${dw} in a straight line`}. Go there`, title: U ? noDash(U.name) : n.name }, el("b", {}, U ? noDash(U.name) : n.name), el("small", {}, dw)));
    }
    near.append(list, el("span", { class: "ucv-near-f" }, "in a straight line"));
    if (district && district.kind === "district") { // the whole district in one scene
      const n = new Set(district.e.unis || []).size;
      near.append(el("button", { type: "button", class: "ucv-nb ucv-nb-all", onclick: () => openWhole(district.id) }, el("b", {}, `See all ${n} in ${noDash(district.e.label)}`)));
    }
    near.hidden = false;
  }
  function refocus(id) {
    const u = (data.unis || []).find(x => x.id === id); if (!u) return;
    const ss = siteList(id, data), inD = district && district.e && district.e.centre ? ss.slice().sort((a, b) => {
      const c = district.e.centre, d = s => okPoint(s.lat, s.lon, s.quality) ? Math.hypot((s.lon - c.lon) * rLon(c.lat), (s.lat - c.lat) * R_LAT) : 1e9; return d(a) - d(b); })[0] : null;
    switchTo(u, inD || pickSite(ss));
  }
  function extraLabs() {
    const out = [], mk = (b, text, cls, pri, extra) => ({ b, n: el("div", { class: "ucv-lab " + cls }, text), pri, w: 0, h: 0, named: false, ...extra });
    if (K && K.whole) { // the whole district: every campus and point by its real name, named stops, the measured distance
      for (const r of K.recs) {
        const L = mk({ bid: r.i, cx: r.x, cz: r.z, top: r.top + 6, h: r.top + 6, k: r.point ? "dp" : "dc", col: -1 },
          r.shared ? [el("span", {}, `${r.ids.length} schools, exact spot not on the open map`), el("small", {}, r.short)] : r.point ? [el("span", {}, r.short), el("small", {}, "Location approximate")] : r.short, r.point ? "ucv-lab-dp" : "ucv-lab-dc", 4000 + (r.point ? 0 : Math.min(900, r.n * 4)), { always: true, rec: r });
        L.n._tap = () => dSelect(r.i, true); // run from the canvas' pointer up (the label passes its fingers to the scene)
        L.n.title = r.point ? `${r.name}. Location approximate.` : r.name;
        out.push(L);
      }
      for (const s of K.stops) out.push(mk({ bid: -6, cx: s.x, cz: s.z, top: 6, h: 6, k: s.k === "bus" ? "stopd" : "stop", col: -1 }, `${s.k === "metro" ? "Metro" : s.k === "tram" ? "Tram" : "Bus"}: ${s.n}`, "ucv-lab-stop", s.k === "bus" ? 30 : 150));
      if (dPick.length === 2) {
        const a = K.byBid.get(dPick[0]), b = K.byBid.get(dPick[1]);
        if (!(a.point && b.point)) out.push(mk({ bid: -7, cx: (a.x + b.x) / 2, cz: (a.z + b.z) / 2, top: 2, h: 2, k: "dist", col: -1 }, `${fmtDist(Math.hypot(a.x - b.x, a.z - b.z))} in a straight line`, "ucv-lab-dist", 9000, { always: true }));
      }
      return out;
    }
    const here = CX && K && K.pin ? CX.spots.find(sp => sp.withFocus) : null, myShort = noDash(uni ? uni.short || uni.name : "");
    if (K && K.pin && !here) out.push(mk({ bid: -4, cx: 0, cz: 0, top: 38, h: 38, k: "pin", col: -1 }, "Location only", "ucv-lab-pin", 5000, { always: true }));
    if (K && !K.pin && K.B && K.B.length && K.B.length < 3) for (const b of K.B) { if (b.name) continue; // v7: one or two mapped buildings: each unnamed one gets the university's name, always (named ones have their own label)
      const L = mk({ bid: b.bid, cx: b.cx, cz: b.cz, top: (b.top || b.h) + 6, h: (b.top || b.h) + 6, k: "dc", col: -1 }, [el("span", {}, myShort || "Campus"), el("small", {}, b.name || "Building on the open map")], "ucv-lab-dc", 6000, { always: true });
      L.n.title = b.name || myShort; out.push(L);
    }
    if (CX) {
      // a guessed spot shared by two or more schools: one chip, no pin, no distance
      for (const sp of CX.spots) {
        const names = (sp.withFocus ? [myShort] : []).concat(sp.names), cnt = names.length; if (cnt < 2) continue;
        const L = mk({ bid: -4, cx: sp.withFocus ? K.PC[0] : sp.x, cz: sp.withFocus ? K.PC[1] : sp.z, top: 6, h: 6, k: "pin", col: -1 },
          [el("span", {}, `${cnt} schools, exact spot not on the open map`), el("small", {}, names.join(", "))], "ucv-lab-dp ucv-lab-spot", 5000, { always: true });
        L.n.title = `${names.join(", ")}. Exact spot not on the open map.`; out.push(L);
      }
      for (const n of CX.neighbours) {
        if (n.spot && n.spot.ids.length + (n.spot.withFocus ? 1 : 0) > 1) continue;
        out.push(mk({ bid: -3, cx: n.x, cz: n.z, top: n.top, h: n.top, k: "flag", col: -1 }, `${n.name} · ${n.approx ? "location approximate" : fmtDist(n.dist)}`, "ucv-lab-flag", 3000, { always: true }));
      }
      for (const [r, t] of [[500, "500 m"], [1000, "1 km"]]) out.push(mk({ bid: -5, cx: K.PC[0], cz: K.PC[1] - r, top: 1, h: 1, k: "ring", col: -1 }, t, "ucv-lab-ring", 2500, { always: true }));
      for (const s of CX.stops) out.push(mk({ bid: -6, cx: s.x, cz: s.z, top: 6, h: 6, k: "stop", col: -1 }, `${s.k === "metro" ? "Metro" : s.k === "tram" ? "Tram" : "Bus"}: ${s.n}`, "ucv-lab-stop", s.k === "bus" ? 30 : 150));
    }
    return out;
  }
  // a neighbour's layout file: the index entry of that university nearest to the district centre
  async function campusNear(id, c) {
    const I = IDX(), ks = Object.keys(I).filter(k => uniOfKey(k, I[k]) === id);
    const d = k => { const e = I[k], p = e.loc || e; return Number.isFinite(p.lat) ? Math.hypot((p.lon - c.lon) * rLon(c.lat), (p.lat - c.lat) * R_LAT) : 1e9; };
    const k = ks.sort((a, b) => d(a) - d(b))[0]; if (!k) return null;
    try { return await loadCampus(k); } catch (e) { return null; }
  }
  async function show() {
    const s = site, gen = ++showGen, stale = () => destroyed || gen !== showGen;
    loading.classList.remove("ucv-gone"); loading.querySelector("p").textContent = "Flying to " + noDash(uni ? (uni.name || uni.short) : "the campus") + (sites.length > 1 && s ? `, ${siteLabel(s)}` : "") + "...";
    titleP.textContent = "Loading the campus...";
    setBack();
    renderSites();
    if (!s) {
      loading.innerHTML = ""; loading.append(el("p", {}, "This university has no proven location on the open map yet."), el("button", { type: "button", class: "ucv-dbtn ucv-main", onclick: () => api.close() }, "Back to the map"));
      titleP.textContent = "Location not mapped yet";
      return { ok: false, reason: "location" };
    }
    let C = null;
    if (s.file) {
      try { C = await loadCampus(s.file); }
      catch (err) {
        if (stale()) return { ok: false };
        loading.innerHTML = ""; loading.append(el("p", {}, "This campus could not be loaded. Go back and try again."), el("button", { type: "button", class: "ucv-dbtn ucv-main", onclick: () => api.close() }, "Back to the map"));
        titleP.textContent = "Campus not available";
        return { ok: false, reason: "load" };
      }
    }
    if (stale()) return { ok: false };
    await loadDix();
    if (stale()) return { ok: false };
    district = districtFor(uniId, s); DD = null;
    if (district) { try { DD = await loadDistrict(district); } catch (e) { DD = null; district = null; } }
    if (stale()) return { ok: false };
    await new Promise(r => setTimeout(r, 20)); // let the loading card paint
    if (C && C.landmark && !window.TryUAEBuildings) { try { await import("./uae-buildings.js?v=10"); } catch (e) { /* plain block instead */ } }
    if (stale()) return { ok: false };
    const point = !C;
    const Cuse = C || { id: `${uniId}--${s.key}`, buildings: [], paths: [], greens: [], water: [], pitches: [], parking: [], boundary: null, landmark: null, size: { w: 220, d: 220 } };
    const K1 = await buildCampus(Cuse, uni, { dark, low: phone, pal: WP, point, majorCols: majorColsFor(uni) });
    if (stale()) { disposeGroup(K1.group); return { ok: false }; }
    K = K1;
    scene.add(K.group); applyQuality(); setMarks(); kindLegend();
    // one fixed shadow map over the whole campus, drawn once (and again after the trees arrive)
    {
      const r = Math.min(K.PR * 1.02, 1400), sc = sun.shadow.camera;
      sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 1; sc.far = r * 4 + 800; sc.updateProjectionMatrix();
      sun.target.position.set(K.PC[0], 0, K.PC[1]); sun.position.copy(sun.target.position).addScaledVector(SUN_DIR, r * 2 + 300);
      sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
    }
    const b = K.bbox, f = K.frame;
    lim = { minD: point ? 40 : 70, maxD: 3000, x0: Math.min(b[0], f[0]) - 60, x1: Math.max(b[2], f[2]) + 60, z0: Math.min(b[1], f[1]) - 60, z1: Math.max(b[3], f[3]) + 60 };
    // turn the camera so a long campus lies across the screen
    let yaw0 = 0.42;
    {
      let sw = 0, mx = 0, mz = 0; const inF = K.B.filter(bd => bd.cx >= f[0] && bd.cx <= f[2] && bd.cz >= f[1] && bd.cz <= f[3]);
      for (const bd of inF) { const w = Math.sqrt(bd.area); sw += w; mx += bd.cx * w; mz += bd.cz * w; }
      if (sw > 0 && inF.length >= 6) {
        mx /= sw; mz /= sw; let sxx = 0, szz = 0, sxz = 0;
        for (const bd of inF) { const w = Math.sqrt(bd.area), dx = bd.cx - mx, dz = bd.cz - mz; sxx += w * dx * dx; szz += w * dz * dz; sxz += w * dx * dz; }
        const th = 0.5 * Math.atan2(2 * sxz, sxx - szz), tr = sxx + szz, det = sxx * szz - sxz * sxz, disc = Math.sqrt(Math.max(0, tr * tr / 4 - det));
        const l1 = tr / 2 + disc, l2 = Math.max(1e-6, tr / 2 - disc);
        if (Math.sqrt(l1 / l2) > 1.3) {
          const portrait = (root.clientWidth || 1) / (root.clientHeight || 1) < 0.9, base = portrait ? -th + Math.PI / 2 : -th; // a tall screen looks along the campus
          const cands = [base, base + Math.PI, base - Math.PI].map(a => Math.atan2(Math.sin(a), Math.cos(a)));
          yaw0 = cands.reduce((a, c) => (Math.abs(c) < Math.abs(a) ? c : a)) + 0.3;
        }
      }
    }
    home = { tx: (f[0] + f[2]) / 2, tz: (f[1] + f[3]) / 2, ty: 0, dist: 800, yaw: yaw0, pitch: point ? 0.85 : 0.7 };
    sizeNow();
    home.dist = fitDist; lim.maxD = maxDist();
    const city = sites.length > 1 ? noDash(s.emirate || "") : uni ? (uni.city && uni.emirate && uni.city !== uni.emirate ? `${uni.city}, ${uni.emirate}` : (uni.city || uni.emirate || "")) : "";
    const nB = K.B.length;
    titleP.textContent = [sites.length > 1 ? "" : (s.name ? siteLabel(s) : ""), city, point ? "Location only" : `${nB} building${nB === 1 ? "" : "s"}${phone ? "" : " on the open map"}`].filter(Boolean).join(" · ");
    if (point) {
      empty.innerHTML = "";
      empty.append(el("b", {}, "No building outlines in OpenStreetMap yet"), el("p", {}, `The pin is ${s.area ? "the centre of the area named in its official address, not the exact building" : QWORD[s.quality] || "its proven location"}.`));
      empty.hidden = false;
      hint.textContent = phone ? "Drag to turn. Two fingers to zoom." : "Drag to turn. Scroll to zoom.";
    } else hint.textContent = hintText;
    makeLabels();
    // arrival: glide down from high above
    Object.assign(view, { ...home, dist: fitDist * 1.85, pitch: 1.5, yaw: home.yaw - 0.7 });
    applyCam();
    // compile the shaders off the main thread (KHR_parallel_shader_compile) before the first picture
    holdDraw = true;
    try { await Promise.race([renderer.compileAsync(scene, camera), new Promise(r => setTimeout(r, 2500))]); } catch (e) { /* draw anyway */ }
    holdDraw = false;
    if (stale()) return { ok: false };
    shadowNeed = true; holdSample = 4;
    loading.classList.add("ucv-gone");
    fly({ ...home }, 2600, () => { invalidate(); }); atHome = true; if (anim) anim.toHome = true;
    if (motion === "off") { Object.assign(view, home); applyCam(); }
    setTimeout(() => hint.classList.add("ucv-gone"), 9000);
    tourBtn.hidden = motion === "off" || !nB;
    invalidate();
    fire({ id: uniId, site: s.key, ready: true });
    refineSoon(); weekReady();
    if (DD) districtSoon(gen, C, s);
    return { ok: true, buildings: nB, site: s.key, point, sites: sites.length };
  }
  // the district or surroundings, after the campus is on screen
  async function districtSoon(gen, C, s) {
    try {
      const Kb = K;
      const res = await buildDistrictScene({ D: DD, entry: district, focusUni: uniId, focusCentre: C && C.centre ? C.centre : { lat: s.lat, lon: s.lon }, PC: K.PC, dark, low: phone, WP, data, loadCampusFile: campusNear, focusPoint: !!K.pin });
      if (destroyed || gen !== showGen || K !== Kb) { disposeGroup(res.group); return; }
      // compile its shaders while it is visible but not yet in the scene (three skips hidden objects when compiling)
      try { await Promise.race([renderer.compileAsync(res.group, camera, scene), new Promise(r => setTimeout(r, 2500))]); } catch (e) { /* show anyway */ }
      if (destroyed || gen !== showGen || K !== Kb) { disposeGroup(res.group); return; }
      scene.add(res.group); CX = res; lim.maxD = maxDist();
      lim.x0 = Math.min(lim.x0, K.PC[0] - CX.R); lim.x1 = Math.max(lim.x1, K.PC[0] + CX.R); lim.z0 = Math.min(lim.z0, K.PC[1] - CX.R); lim.z1 = Math.max(lim.z1, K.PC[1] + CX.R);
      if (CX.label) titleP.textContent = [CX.label, titleP.textContent].filter(Boolean).join(" · ");
      if (K.pin) pointWide();
      setNear(); refit(); makeLabels(); holdSample = 3; invalidate();
      fire({ id: uniId, district: district ? district.id : null, ready: true });
    } catch (e) { /* the campus stays as it is */ }
  }
  // a university with only a point: the view opens out to district zoom, framing the pin and the nearest real campuses
  // (drawn and labelled by the district scene); a pin on a spot shared with other schools gives way to one chip
  function pointWide() {
    const sp = CX.spots.find(o => o.withFocus);
    if (sp) {
      K.pin.visible = false; empty.hidden = true; // the chip on the spot says it: one message, not two
    }
    const real = CX.neighbours.filter(n => !n.guess);
    let pick = real.filter(n => n.dist <= 1500).slice(0, phone ? 4 : 6);
    if (pick.length < 2) pick = real.filter(n => n.dist <= 3000).slice(0, 3);
    if (!pick.length) return;
    const pts = [[K.PC[0], K.PC[1]], ...pick.map(n => [n.x, n.z])];
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    for (const [x, z] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    K.frame = [x0 - 120, z0 - 120, x1 + 120, z1 + 120]; K.extraPts = pts;
    lim.x0 = Math.min(lim.x0, K.frame[0]); lim.x1 = Math.max(lim.x1, K.frame[2]); lim.z0 = Math.min(lim.z0, K.frame[1]); lim.z1 = Math.max(lim.z1, K.frame[3]);
  }
  // ---- the whole district as one scene ----
  function setBack() {
    const toD = fromD && !dmode ? districtEntry(fromD) : null;
    backBtn.querySelector("span").textContent = toD ? "District" : origin[0];
    backBtn.setAttribute("aria-label", toD ? `Back to ${noDash(toD.e.label)}` : origin[1]);
  }
  const accentHex = () => (dark ? "#45e0ff" : "#2b5fd9");
  function dPaint() {
    if (!K || !K.whole) return;
    const acc = new THREE.Color(accentHex());
    for (const r of K.recs) if (r.mat) {
      const on = dPick.includes(r.i), hv = r.i === dHov;
      r.mat.emissive.copy(acc).multiplyScalar(on ? (dark ? 0.17 : 0.13) : hv ? 0.07 : 0);
    }
  }
  function dHover(b) { if (!K || !K.whole) return; dHov = b; dPaint(); }
  // a tap on open ground: the campus whose real ground it is, or a marked point close to it
  function dGround(cx, cy) {
    if (!K || !K.whole) return -1;
    const g = groundAt(cx, cy); if (!g) return -1;
    const mpp = (2 * view.dist * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)) / (root.clientHeight || 800);
    let best = -1, bd = Infinity;
    for (const r of K.recs) {
      if (r.point) { const d = Math.hypot(g[0] - r.x, g[1] - r.z); if (d < Math.max(70, mpp * 26) && d < bd) { bd = d; best = r.i; } }
      else if (r.pad && r.pad.length > 2 && pip(g[0], g[1], r.pad)) { best = r.i; bd = 0; }
    }
    return best;
  }
  function dLine() {
    if (dLineMesh) { K && K.group.remove(dLineMesh); dLineMesh.geometry.dispose(); dLineMesh.material.dispose(); dLineMesh = null; }
    if (!K || !K.whole || dPick.length !== 2) return;
    const a = K.byBid.get(dPick[0]), b = K.byBid.get(dPick[1]), d = Math.hypot(b.x - a.x, b.z - a.z); if (d < 1 || (a.point && b.point)) return;
    const F = new FlatKit(), c = col3(accentHex()), w = clamp(d * 0.007, 5, 16), dash = w * 4, ux = (b.x - a.x) / d, uz = (b.z - a.z) / d;
    for (let t = 0; t < d; t += dash * 1.7) { const t1 = Math.min(d, t + dash); F.seg(a.x + ux * t, a.z + uz * t, a.x + ux * t1, a.z + uz * t1, w, c); }
    F.disc(a.x, a.z, w * 1.8, c, 20); F.disc(b.x, b.z, w * 1.8, c, 20);
    dLineMesh = new THREE.Mesh(F.geo(), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, depthTest: false, depthWrite: false, fog: false }));
    dLineMesh.renderOrder = 5; dLineMesh.name = "distance"; K.group.add(dLineMesh);
  }
  function dCard() {
    card.innerHTML = "";
    if (!K || !K.whole || !dPick.length) { root.classList.remove("ucv-dcard"); hideCard(); dSetFold(false, true); return; }
    const R = dPick.map(i => K.byBid.get(i)), close = el("button", { type: "button", class: "ucv-x", "aria-label": "Close", html: ICON.close, onclick: () => dSelect(-1, false) });
    const go = (r, k) => el("button", { type: "button", class: "ucv-dbtn ucv-main ucv-go", onclick: () => dEnter(r, k) }, el("span", {}, `Explore ${r.point ? r.names[k] : r.full || r.name}`));
    if (R.length === 1) {
      const r = R[0];
      card.append(el("div", { class: "ucv-chd" }, el("div", { class: "ucv-cic", html: ICON.pin }),
        el("div", {}, el("h3", {}, r.shared ? `${r.ids.length} schools` : r.name), el("p", {}, r.shared ? "Exact spot not on the open map" : r.point ? "Location approximate" : `${r.n} building${r.n === 1 ? "" : "s"} on the open map`)), close));
      if (r.shared) card.append(el("p", { class: "ucv-about" }, `${r.names.join(", ")}. None has building outlines in OpenStreetMap yet, and their addresses name only this area, so the chip shows the area, not their buildings.`));
      else if (r.point) card.append(el("p", { class: "ucv-about" }, "No building outlines in OpenStreetMap yet. The marker is its address point, not the exact building."));
      card.append(el("p", { class: "ucv-about ucv-soft" }, "Tap a second campus to see how far apart they are."));
      card.append(el("div", { class: "ucv-gos" }, (r.point ? r.ids : [r.ids[0]]).map((_, k) => go(r, k))));
    } else {
      const [a, b] = R, d = Math.hypot(a.x - b.x, a.z - b.z), guess = a.point && b.point;
      card.append(el("div", { class: "ucv-chd" }, el("div", { class: "ucv-cic", html: ICON.walk }), el("div", {}, el("h3", {}, `${a.pairName || a.name} to ${b.pairName || b.name}`), el("p", {}, guess ? "Two places picked" : "Two campuses picked")), close),
        guess ? el("p", { class: "ucv-dist" }, el("b", {}, "Location approximate")) : el("p", { class: "ucv-dist" }, el("b", {}, fmtDist(d)), el("span", {}, " in a straight line")),
        el("p", { class: "ucv-about" }, guess ? "Neither exact spot is on the open map, so no distance is shown." : "Measured centre to centre. The walk on real streets is longer."),
        el("div", { class: "ucv-gos" }, go(a, 0), go(b, 0)));
    }
    card.classList.add("ucv-card-d"); root.classList.add("ucv-dcard"); card.hidden = false; dSetFold(true, true); applyCam();
  }
  function dSelect(i, flyTo = true) {
    if (!K || !K.whole) return;
    if (i == null || i < 0 || !K.byBid.has(i)) dPick = [];
    else if (dPick.length === 1 && dPick[0] !== i) dPick = [dPick[0], i];
    else dPick = [i];
    dPaint(); dLine(); dCard(); makeLabels(); hint.classList.add("ucv-gone");
    if (flyTo && dPick.length === 1) { const r = K.byBid.get(dPick[0]); fly({ tx: r.x, tz: r.z, ty: 0, dist: Math.max(dMinDist(), clamp(r.r * 3.2 + r.top * 2, 300, fitDist * 0.8) * (phone ? 1.3 : 1)), pitch: 0.8 }, 1300); }
    else if (flyTo && dPick.length === 2) {
      const a = K.byBid.get(dPick[0]), b = K.byBid.get(dPick[1]), d = Math.hypot(a.x - b.x, a.z - b.z);
      fly({ tx: (a.x + b.x) / 2, tz: (a.z + b.z) / 2, ty: 0, dist: Math.max(dMinDist(), clamp(d * 1.25 + 300, 450, fitDist) * (phone ? 1.5 : 1)), pitch: 0.95 }, 1300);
    }
    invalidate();
  }
  function dEnter(r, k = 0) {
    if (!r) return;
    const id = r.ids[k] || r.ids[0], U = (data.unis || []).find(x => x.id === id); if (!U) return;
    const ss = siteList(id, data), want = r.point ? r.sites[k] : r.site;
    const s = ss.find(x => x.key === want) || ss.find(x => r.key && x.file === r.key) || pickSite(ss);
    const back = district && district.kind === "district" ? district.id : fromD;
    switchTo(U, s).then(() => {}); fromD = back; setBack();
  }
  // the list folds to one line: by the student (dFold), or by itself while a campus is picked (dAuto)
  let dAuto = false, dHead = null;
  function dSetFold(v, auto) {
    const was = near.classList.contains("ucv-fold");
    if (auto) { if (v && !was) { dAuto = true; } else if (!v && dAuto) { dAuto = false; } else return; }
    else { dFold = v; dAuto = false; }
    const f = dFold || dAuto; near.classList.toggle("ucv-fold", f);
    if (dHead) { dHead.setAttribute("aria-expanded", String(!f)); dHead.querySelector(".ucv-tog").textContent = f ? "Show list" : "Hide list"; }
    if (f !== was) { if (!phone) refit(); else { labelsDirty = true; invalidate(); } dFadeSoon(); }
  }
  function dFadeSoon() { requestAnimationFrame(() => { const l = near.querySelector(".ucv-near-l"); if (l) l.classList.toggle("ucv-fade", l.scrollHeight - l.scrollTop - l.clientHeight > 4); }); }
  function dNear() {
    near.innerHTML = ""; near.classList.add("ucv-near-d"); dAuto = false; near.classList.toggle("ucv-fold", dFold);
    const nU = new Set(K.recs.flatMap(r => r.ids)).size;
    // the head is a button: the list folds to this one line, and the camera re-fits to the room it frees
    dHead = el("button", { type: "button", class: "ucv-near-h ucv-near-tog", "aria-expanded": String(!dFold), onclick: () => dSetFold(!(dFold || dAuto), false) },
      el("b", {}, `${nU} universities in ${K.label || "this district"}`), el("span", { class: "ucv-tog" }, dFold ? "Show list" : "Hide list"));
    // on a phone the dock is folded into this bar: the whole district is one round button next to the list
    const whole = phone ? el("button", { type: "button", class: "ucv-x ucv-near-home", "aria-label": "Whole district", title: "Whole district", html: ICON.home, onclick: () => { dSelect(-1, false); goHome(); } }) : null;
    near.append(el("div", { class: "ucv-near-row" }, dHead, whole));
    const list = el("div", { class: "ucv-near-l" });
    on(list, "scroll", () => list.classList.toggle("ucv-fade", list.scrollHeight - list.scrollTop - list.clientHeight > 4), { passive: true });
    // one row per university: a university with two sites here is one row, with a button for each site
    const byU = new Map();
    for (const r of K.recs) {
      if (r.point) r.ids.forEach((id, k) => { if (!byU.has(id)) byU.set(id, { id, name: r.names[k], short: r.shorts[k], recs: [] }); byU.get(id).recs.push({ r, k }); });
      else { const id = r.ids[0]; if (!byU.has(id)) byU.set(id, { id, name: r.full || r.name, short: (K.recs.find(o => o.ids[0] === id && !o.point) || r).short.split(",")[0], recs: [] }); byU.get(id).recs.push({ r, k: 0 }); }
    }
    const pointOnly = u => u.recs.every(x => x.r.point);
    // the full name first (a student may not know the letters), the short name the scene shows after it
    for (const u of [...byU.values()].sort((x, y) => (pointOnly(x) - pointOnly(y)) || x.name.localeCompare(y.name))) {
      const first = u.recs[0].r, nB = u.recs.reduce((s, x) => s + (x.r.point ? 0 : x.r.n), 0);
      const what = pointOnly(u) ? "location approximate" : u.recs.length > 1 ? `${u.recs.length} sites, ${nB} building${nB === 1 ? "" : "s"}` : `${nB} building${nB === 1 ? "" : "s"}`;
      const sub = [u.short && u.short !== u.name ? u.short : "", what].filter(Boolean).join(" · ");
      const main = el("button", { type: "button", class: "ucv-nb", title: u.name, onclick: () => dSelect(first.i, true), "aria-label": `${u.name}. ${what}. Fly there` }, el("b", {}, u.name), el("small", {}, sub));
      if (u.recs.length < 2) { list.append(main); continue; }
      const sitesRow = el("div", { class: "ucv-nb-sites" });
      for (const { r } of u.recs) {
        const sn = r.point ? "location approximate" : (r.siteName || "main site");
        sitesRow.append(el("button", { type: "button", class: "ucv-nb-site", onclick: () => dSelect(r.i, true), "aria-label": `${u.name}, ${sn}. Fly there` }, el("span", {}, sn), el("small", {}, r.point ? "" : `${r.n} building${r.n === 1 ? "" : "s"}`)));
      }
      list.append(el("div", { class: "ucv-nbg" }, main, sitesRow));
    }
    const how = phone ? "Tap a campus to fly there. Tap two to see how far apart they are, in a straight line. Two fingers to zoom." : "Tap two to see how far apart they are, in a straight line.";
    near.append(list, el("span", { class: "ucv-near-f" }, `${how} Buildings are counted on the open map.`));
    near.hidden = false; dFadeSoon();
  }
  // a numbered group of campuses whose names would sit on top of each other: one tap lists them, and the view moves closer
  function dCluster(members) {
    const R = members.map(i => K.byBid.get(i)).filter(Boolean); if (!R.length) return;
    dPick = []; dPaint(); dLine(); makeLabels(); hint.classList.add("ucv-gone");
    card.innerHTML = "";
    const close = el("button", { type: "button", class: "ucv-x", "aria-label": "Close", html: ICON.close, onclick: () => dSelect(-1, false) });
    card.append(el("div", { class: "ucv-chd" }, el("div", { class: "ucv-cic", html: ICON.pin }), el("div", {}, el("h3", {}, `${new Set(R.flatMap(r => r.ids)).size} universities close together`), el("p", {}, "Pick one to fly there")), close));
    const l = el("div", { class: "ucv-clist" });
    for (const r of R) l.append(el("button", { type: "button", class: "ucv-nb", onclick: () => dSelect(r.i, true) }, el("b", {}, r.name), el("small", {}, r.point ? "location approximate" : `${r.short} · ${r.n} building${r.n === 1 ? "" : "s"}`)));
    card.append(l);
    card.classList.add("ucv-card-d"); root.classList.add("ucv-dcard"); card.hidden = false; dSetFold(true, true);
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (const r of R) { x0 = Math.min(x0, r.x); x1 = Math.max(x1, r.x); z0 = Math.min(z0, r.z); z1 = Math.max(z1, r.z); }
    const span = Math.max(x1 - x0, z1 - z0);
    fly({ tx: (x0 + x1) / 2, tz: (z0 + z1) / 2, ty: 0, dist: Math.max(dMinDist(), Math.min(view.dist * 0.6, span * 3 + 400)) }, 1100);
    applyCam(); invalidate();
  }
  // never fly closer than a scale bar of about 100 m: the next street stays in the frame
  function dMinDist() { const h = root.clientHeight || 800, px = phone ? 90 : 120; return (100 / px) * h / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)) * 1.02; }
  async function openWhole(id, pickId) {
    const entry = districtEntry(id);
    if (destroyed || !entry || entry.kind !== "district") return { ok: false, reason: "no district" };
    clearScene();
    dmode = true; fromD = id; uni = null; sites = []; site = null;
    const gen = ++showGen, stale = () => destroyed || gen !== showGen;
    root.classList.add("ucv-whole"); setBack();
    title.querySelector("h2").textContent = noDash(entry.e.label); titleP.textContent = "Loading the district...";
    siteBtn.hidden = true; facBtn.hidden = true; tourBtn.hidden = true; weekBtn.hidden = true; homeBtn.querySelector("span").textContent = "Whole district";
    loading.classList.remove("ucv-gone"); loading.querySelector("p").textContent = `Flying to ${noDash(entry.e.label)}...`;
    let DW;
    try { DW = await loadDistrict(entry); }
    catch (err) {
      if (stale()) return { ok: false };
      loading.innerHTML = ""; loading.append(el("p", {}, "This district could not be loaded. Go back and try again."), el("button", { type: "button", class: "ucv-dbtn ucv-main", onclick: () => api.close() }, "Back to the map"));
      titleP.textContent = "District not available"; return { ok: false, reason: "load" };
    }
    if (stale()) return { ok: false };
    await new Promise(r => setTimeout(r, 20));
    const K1 = await buildWholeDistrict({ D: DW, entry, dark, low: phone, WP, data, accent: accentHex() });
    if (stale()) { disposeGroup(K1.group); return { ok: false }; }
    K = K1; district = entry; DD = DW;
    scene.add(K.group); applyQuality();
    {
      const r = 1400, sc = sun.shadow.camera;
      sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 1; sc.far = r * 4 + 800; sc.updateProjectionMatrix();
      sun.target.position.set(0, 0, 0); sun.position.copy(sun.target.position).addScaledVector(SUN_DIR, r * 2 + 300); sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
    }
    const f = K.frame, bx = K.bbox;
    lim = { minD: 60, maxD: 3000, x0: bx[0], x1: bx[2], z0: bx[1], z1: bx[3] };
    // a tall screen looks along the district: its long side runs up the screen
    const portrait = (root.clientWidth || 1) / (root.clientHeight || 1) < 0.9, wide = f[2] - f[0] > (f[3] - f[1]) * 1.1;
    home = { tx: (f[0] + f[2]) / 2, tz: (f[1] + f[3]) / 2, ty: 0, dist: 800, yaw: portrait && wide ? Math.PI / 2 - 0.25 : 0.32, pitch: 0.86 };
    if (portrait) { // a tall screen: the turn that needs the least distance to show every campus (the long side runs up the screen)
      const P = []; for (const r of K.recs) { if (r.point) P.push([r.x, r.z]); else { const b = r.pb; P.push([b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]); } }
      const asp = (root.clientWidth || 390) / (root.clientHeight || 844), sp = Math.sin(home.pitch);
      let best = Infinity;
      for (let k = 0; k < 24; k++) {
        const yw = -Math.PI / 2 + (k / 24) * Math.PI, c = Math.cos(yw), s = Math.sin(yw);
        let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
        for (const [x, z] of P) { const u = x * c - z * s, v = x * s + z * c; a0 = Math.min(a0, u); a1 = Math.max(a1, u); b0 = Math.min(b0, v); b1 = Math.max(b1, v); }
        const need = Math.max((a1 - a0) / (asp * 0.92), (b1 - b0) * sp / 0.7) + Math.abs(yw - 0.32) * 40; // a small pull toward the usual turn
        if (need < best) { best = need; home.yaw = yw; }
      }
    }
    if (phone) dFold = true; // a phone opens on the scene: the list, the hint and the whole-district button wait in one bar
    dNear(); // first: the camera fits around the list panel
    sizeNow(); home.dist = fitDist; lim.maxD = maxDist();
    const nU = new Set(K.recs.flatMap(r => r.ids)).size;
    titleP.textContent = [`${nU} universities`, noDash(entry.e.emirate || ""), phone ? "" : "on the open map"].filter(Boolean).join(" · ");
    hint.textContent = phone ? "Tap a campus. Tap two to measure. Two fingers to zoom." : "Tap a campus to fly there. Tap two to see how far apart they are. Drag to turn, scroll to zoom.";
    hint.classList.remove("ucv-gone");
    makeLabels();
    Object.assign(view, { ...home, dist: fitDist * 1.6, pitch: 1.45, yaw: home.yaw - 0.5 });
    applyCam();
    holdDraw = true;
    try { await Promise.race([renderer.compileAsync(scene, camera), new Promise(r => setTimeout(r, 2500))]); } catch (e) { /* draw anyway */ }
    holdDraw = false;
    if (stale()) return { ok: false };
    shadowNeed = true; holdSample = 4;
    loading.classList.add("ucv-gone");
    fly({ ...home }, 2600, () => { invalidate(); }); atHome = true; if (anim) anim.toHome = true;
    if (motion === "off") { Object.assign(view, home); applyCam(); }
    setTimeout(() => hint.classList.add("ucv-gone"), 9000);
    refined = true; invalidate();
    fire({ district: id, whole: true, ready: true });
    if (pickId) { const r = K.recs.find(x => x.ids.includes(pickId)); if (r) dSelect(r.i, false); }
    return { ok: true, district: id, campuses: K.stats.campuses, points: K.stats.points };
  }
  const ready = wholeEntry ? openWhole(wholeEntry.id, o.pick) : show();
  // the second part of the build: slices of under about 25 ms, new materials compiled before anything shows
  // (refined is declared at the top of the view: the district scene can clear the scene before this line runs)
  function refineSoon() {
    const it = K.refine(), Kb = K;
    const step = async () => {
      if (destroyed || K !== Kb) return;
      const t0 = performance.now();
      while (performance.now() - t0 < 22) {
        const r = it.next();
        if (r.done) { refined = true; applyLife(); shadowNeed = true; invalidate(); return; }
        if (r.value) {
          const objs = r.value;
          // compiled while visible but outside the scene (three skips hidden objects when compiling), then added
          for (const ob of objs) ob.visible = true;
          try { await Promise.race([Promise.all(objs.map(ob => renderer.compileAsync(ob, camera, scene))), new Promise(res => setTimeout(res, 2500))]); } catch (e) { /* show anyway */ }
          if (destroyed || K !== Kb) return;
          for (const ob of objs) K.group.add(ob);
          holdSample = 3; applyLife(); invalidate();
          break;
        }
      }
      setTimeout(step, 16);
    };
    setTimeout(step, motion === "off" ? 30 : 120);
  }
  sizeNow(); loop();

  function destroy(cb) {
    if (destroyed) return; destroyed = true;
    cancelAnimationFrame(raf); raf = 0; clearTimeout(ambT);
    offs.forEach(f => { try { f(); } catch (e) { /* gone */ } });
    scene.traverse(x => {
      if (x.geometry) x.geometry.dispose();
      for (const m of [].concat(x.material || [])) { if (m.map) m.map.dispose(); m.dispose(); }
    });
    try { renderer.renderLists.dispose(); renderer.dispose(); renderer.forceContextLoss(); } catch (e) { /* lost */ }
    root.remove(); document.documentElement.style.overflow = prevOverflow;
    try { if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true }); } catch (e) { /* ok */ }
    if (V === api) V = null;
    if (cb && !closedOnce) { closedOnce = true; try { if (o.onClose) o.onClose(); } catch (e) { /* caller */ } }
  }
  const api = {
    ready, destroy, close: () => destroy(true),
    setMotion(level) { motion = normMotion(level); root.dataset.motion = motion; tourBtn.hidden = dmode || motion === "off" || !(K && K.B.length); if (motion === "off") { stopTour(); if (anim) { Object.assign(view, anim.to); const d = anim.done; anim = null; applyCam(); if (d) d(); } } applyLife(); invalidate(); },
    debug: () => ({ calls, tris, frameMs: +frameMs.toFixed(2), anim: !!anim, tour: !!tour, labels: labs.filter(l => l.n.classList.contains("ucv-on")).length, buildings: K ? K.B.length : 0, counts: K ? K.counts : null, geo: renderer.info.memory.geometries, view: { ...view }, frame: K && K.frame.map(Math.round), plinth: K && [...K.PC.map(Math.round), Math.round(K.PR)], fit: Math.round(fitDist), shadow: shadowsOn && sun.shadow.map ? sun.shadow.map.width : 0, quality: qlvl, pixelRatio: +renderer.getPixelRatio().toFixed(2), textures: renderer.info.memory.textures, texMB: +(((shadowsOn && sun.shadow.map ? sun.shadow.map.width ** 2 * 4 : 0) + (dark ? 64 * 64 * 4 : 0)) / 1048576).toFixed(1), people: K && K.people.body && K.people.body.visible ? K.people.list.length : 0, walkers: K ? K.people.walkers.length : 0, cars: K ? K.counts.cars : 0, refined, firstPicAt, motion, frames, uni: uniId, site: site ? site.key : null, sites: sites.length, point: !!(K && K.pin), mine: K ? K.mine.length : 0, district: CX ? { kind: CX.kind, label: CX.label, neighbours: CX.neighbours.map(n => [n.id, Math.round(n.dist)]), ...CX.stats } : null,
      mode: dmode ? "district" : "campus", whole: K && K.whole ? { label: K.label, ...K.stats, picks: dPick.slice(), recs: K.recs.map(r => [r.short, r.point ? "point" : r.n, Math.round(r.x), Math.round(r.z)]) } : null, back: backBtn.querySelector("span").textContent }),
    act(name, arg) {
      if (name === "whole") return openWhole(arg || (district && district.id) || fromD, null);
      if (name === "dpick" && K && K.whole) { const r = typeof arg === "number" ? K.byBid.get(arg) : K.recs.find(x => x.ids.includes(arg)); if (!r) return false; dSelect(r.i, true); return dPick.slice(); }
      if (name === "denter" && K && K.whole) { const r = typeof arg === "number" ? K.byBid.get(arg) : K.recs.find(x => x.ids.includes(arg)); if (!r) return false; dEnter(r, Math.max(0, r.ids.indexOf(arg))); return true; }
      if (name === "site" && !K) { const s = sites.find(x => x.key === arg) || sites[arg | 0]; return s ? switchTo(uni, s) : false; }
      if (!K) return false;
      if (name === "select") { const b = typeof arg === "number" ? arg : (K.B.find(x => (arg === "named" ? x.name : arg === "matched" ? x.col >= 0 : x.k === arg)) || K.B.slice().sort((a, c) => c.area - a.area)[0]).bid; selectBuilding(b, true); return b; }
      if (name === "faculties") { toggleSheet(true); if (arg != null) chooseCollege(arg); return true; }
      if (name === "home") { goHome(); return true; }
      if (name === "site") { const s = sites.find(x => x.key === arg) || sites[arg | 0]; if (!s) return false; return switchTo(uni, s); }
      if (name === "refocus") { refocus(arg); return true; }
      if (name === "labs") return labs.map(l => [l.n.textContent, Math.round(l.b.cx), Math.round(l.b.cz), Math.round(l.b.top || l.b.h || 0), l.n.classList.contains("ucv-on")]);
      if (name === "tour") { startTour(); return true; }
      if (name === "week") return startWalk(arg || o.major);
      if (name === "weeknext") { stepWalk(1); return walk ? walk.i : -1; }
      if (name === "people") { const L = K.people.list; if (!L.length) return false; stopTour(); selectBuilding(-1); const v = peopleView(L); fly(v, 900); return true; }
      if (name === "view") { Object.assign(view, arg); anim = null; applyCam(); return true; }
      if (name === "dev") return window.__ucvDev ? { THREE, scene, renderer, sun, camera, K, view, applyCam } : null;
      if (name === "finish") { if (anim) { Object.assign(view, anim.to); const d = anim.done; anim = null; applyCam(); if (d) d(); } return true; }
      return false;
    },
  };
  return api;
}

// ---------- public API ----------
// true when the view can show this university: a layout file for any of its sites, or at least one proven point
function has(uniId) {
  const id = String(uniId || "");
  if ((window.TRY_UAE_CAMPUS && window.TRY_UAE_CAMPUS[id]) || IDX()[id]) return true;
  const I = IDX(); if (Object.keys(I).some(k => uniOfKey(k, I[k]) === id)) return true;
  const u = ((window.TRY_UAE && window.TRY_UAE.unis) || []).find(x => x.id === id);
  return !!(u && (okPoint(u.lat, u.lon, u.loc) || (u.sites || []).some(s => okPoint(s.lat, s.lon, s.quality))));
}
// districts: off (false, no error) until the page has loaded uae/district-index.js
function hasDistrict(id) { try { return !!districtEntry(String(id || "")); } catch (e) { return false; } }
// true when at least one site of this university has building outlines on OpenStreetMap (a layout file); false for a point only
function hasOutlines(uniId) {
  const id = String(uniId || ""), I = IDX();
  if ((window.TRY_UAE_CAMPUS && window.TRY_UAE_CAMPUS[id]) || I[id]) return true;
  if (Object.keys(I).some(k => uniOfKey(k, I[k]) === id)) return true;
  return false;
}
// openDistrict(id): the whole district as one scene. openDistrict(id, { focus }): that university's campus inside its real
// surroundings, as before ({ focus, whole: true } opens the whole district with that campus picked).
function openDistrict(id, opts = {}) {
  const d = districtEntry(String(id || ""));
  if (!d) return Promise.resolve({ ok: false, reason: "no district" });
  if (d.kind === "district" && (!opts.focus || opts.whole)) {
    if (V) V.destroy(false);
    ensureCss();
    const view = createView(null, { ...opts, whole: d.id, pick: opts.focus || null });
    V = view;
    return view.ready;
  }
  const unis = d.kind === "district" ? d.e.unis || [] : [d.e.uni];
  const focus = opts.focus && unis.includes(opts.focus) ? opts.focus : unis.find(u => has(u)) || unis[0];
  if (!focus) return Promise.resolve({ ok: false, reason: "empty district" });
  const sites = siteList(focus, opts.data || window.TRY_UAE), c = d.e.centre;
  const s = c ? sites.slice().sort((a, b) => { const k = x => okPoint(x.lat, x.lon, x.quality) ? Math.hypot((x.lon - c.lon) * rLon(c.lat), (x.lat - c.lat) * R_LAT) : 1e9; return k(a) - k(b); })[0] : null;
  return open(focus, { ...opts, site: (d.kind === "around" && d.e.site) || (s && s.key) || opts.site });
}
window.TryUAECampus = {
  version: 2,
  has,
  hasDistrict,
  openDistrict,
  hasOutlines,
  sites: uniId => siteList(String(uniId || ""), window.TRY_UAE).map(s => ({ key: s.key, name: s.name, emirate: s.emirate, layout: !!s.file, buildings: s.n, quality: s.quality })),
  open: (uniId, opts) => open(uniId, opts),
  close: () => { if (V) V.close(); },
  setMotion: level => { if (V) V.setMotion(level); },
  dispose: () => { if (V) V.destroy(false); },
  _debug: () => (V ? V.debug() : null),
  _act: (n, a) => (V ? V.act(n, a) : false),
};
// the small campus index is needed for has(); load it if the page did not
if (!window.TRY_UAE_CAMPUS_INDEX && !document.querySelector("script[data-ucv-index]")) {
  const s = document.createElement("script"); s.src = new URL("uae/campus-index.js", HERE).href; s.async = true; s.dataset.ucvIndex = "1";
  s.onload = () => fire({ index: true }); document.head.appendChild(s);
}
loadDix();
fire({ module: true });
