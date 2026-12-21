/* Tryversity: "the mission". One realistic first-job case of a major, played as 5 to 7 decisions on a live situation board.
   Plain script, no modules, no AI, no network of its own except the years file of the same site. Loaded on demand by app.js.
   Data: window.TRY_MISSIONS[majorId] (missions/<majorId>.js). The schema is in dev/b8-mission-schema.md.
   Memory: sessionStorage only ("try.mission"), so a refresh returns to the same decision.
   window.TryMission = { version, has(id), open(id, host), close(), state(), years(id) } */
(() => {
"use strict";
if (window.TryMission) return;

const KEY = "try.mission";
const SELF = document.currentScript && document.currentScript.src;
const BASE = SELF ? SELF.replace(/[^/]*(\?.*)?$/, "") : "";
const KINDS = ["choose", "order", "budget", "spot", "sort", "estimate"];
const NS = "http://www.w3.org/2000/svg";

function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const k in attrs || {}) { const v = attrs[k]; if (v == null || v === false) continue; if (k === "class") e.className = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? "" : v); }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
  return e;
}
function sv(tag, attrs, ...kids) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs || {}) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  for (const c of kids.flat()) if (c != null && c !== false) e.append(typeof c === "string" ? document.createTextNode(c) : c);
  return e;
}
const reduced = () => { try { if (window.TryMotion) return window.TryMotion.level() === "off"; return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; } };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const arr = x => (Array.isArray(x) ? x : []);
const sign = n => (n > 0 ? `+${n}` : String(n));
const mx = x => Number(x && x.max) || 100; // a meter may count real units (minutes) up to its own max

/* ---------- icons (24 by 24, stroke) ---------- */
const ICON = {
  bed: '<path d="M3 18V7M3 14h18v4M21 14v-2.5a2.5 2.5 0 0 0-2.5-2.5H11v5"/><circle cx="7" cy="11" r="1.8"/>',
  person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/>',
  pill: '<rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="m9.6 8.6 4.8 6.8"/>',
  drop: '<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>',
  chart: '<path d="M4 4v16h16"/><path d="m7 15 4-4 3 3 5-6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  shield: '<path d="M12 3.5 5 6v5.5c0 4.3 3 7.6 7 9 4-1.4 7-4.7 7-9V6z"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.5a4.5 4.5 0 0 1 7.5 2.5c0 5.4-7.5 10-7.5 10z"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 17.5h2"/>',
  doc: '<path d="M7 3.5h7l4 4V20.5H7z"/><path d="M14 3.5v4h4M9.5 12h6M9.5 15.5h6"/>',
  monitor: '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M9 20h6M12 16.5V20"/>',
  server: '<rect x="4" y="4" width="16" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="16" height="6.5" rx="1.5"/><path d="M8 7.2h.01M8 16.7h.01"/>',
  code: '<path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.5 5.5l-3 13"/>',
  bug: '<rect x="8" y="8" width="8" height="11" rx="4"/><path d="M12 8V6M9.5 6.5 8 4.5M14.5 6.5 16 4.5M8 12H4.5M19.5 12H16M8 16H5M19 16h-3"/>',
  megaphone: '<path d="M4 10v4h3l8 4.5v-13L7 10z"/><path d="M18 9.5a3.5 3.5 0 0 1 0 5"/>',
  store: '<path d="M4 9.5 5.5 4.5h13L20 9.5M4 9.5h16v10H4zM10 19.5v-5h4v5"/>',
  cart: '<path d="M3.5 4.5h2.2l2.2 10.5h10l2-7.5H7"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="16.5" cy="19" r="1.4"/>',
  star: '<path d="m12 3.8 2.5 5.2 5.6.7-4.1 3.9 1 5.6-5-2.8-5 2.8 1-5.6-4.1-3.9 5.6-.7z"/>',
  chat: '<path d="M4.5 5.5h15v10h-8l-4.5 3.5v-3.5H4.5z"/>',
  box: '<path d="m12 3.5 8 4.2v8.6l-8 4.2-8-4.2V7.7z"/><path d="m4 7.7 8 4.2 8-4.2M12 11.9v8.6"/>',
  money: '<rect x="3" y="6.5" width="18" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5v5M17.5 9.5v5"/>',
  team: '<circle cx="9" cy="9" r="3"/><circle cx="16.5" cy="10" r="2.4"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M14.5 14.3c2.6-.4 4.9 1.1 5.5 4.2"/>',
  bolt: '<path d="M13 3 5.5 13.5H12L11 21l7.5-10.5H12z"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  cloud: '<path d="M7 18.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9a4.8 4.8 0 0 1-.5 9.5z"/>',
  wifi: '<path d="M3.5 9.5a12 12 0 0 1 17 0M6.5 12.8a7.6 7.6 0 0 1 11 0M9.5 16a3.2 3.2 0 0 1 5 0M12 19h.01"/>',
  eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M7 7l10 10M17 7 7 17"/>',
  back: '<path d="M14.5 6 8.5 12l6 6"/>',
  next: '<path d="M9.5 6l6 6-6 6"/>',
  grad: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.5c3 2.2 8 2.2 11 0v-4.5M21.5 9.5v5"/>',
  uni: '<path d="M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  road: '<path d="M8 3.5 4.5 20.5M16 3.5l3.5 17M12 5v2.5M12 11v2.5M12 17v2.5"/>',
  undo: '<path d="M9 8H4.5V3.5"/><path d="M4.8 8A8 8 0 1 1 6 16.5"/>',
  minus: '<path d="M6 12h12"/>', plus: '<path d="M12 6v12M6 12h12"/>',
};
function ico(name, cls) {
  const s = sv("svg", { viewBox: "0 0 24 24", class: cls || "msn-ic", "aria-hidden": "true", focusable: "false" });
  s.innerHTML = ICON[name] || ICON.star; return s;
}

/* ---------- data and the years ---------- */
const DATA = () => window.TRY_MISSIONS || {};
function has(id) { const M = DATA()[id]; return !!(M && Array.isArray(M.beats) && M.beats.length >= 1 && Array.isArray(M.meters)); }
function facultyOf(id) { const I = window.TRY_YEARS_INDEX || {}; for (const f of Object.keys(I)) if (arr(I[f]).includes(id)) return f; return null; }
const loading = {};
function years(id) { // resolves when TRY_YEARS[id] is there (depth.js usually loaded it already; same file and tag)
  if (window.TRY_YEARS && window.TRY_YEARS[id]) return Promise.resolve(true);
  const f = facultyOf(id); if (!f || !/^[a-z]+$/.test(f) || !BASE) return Promise.resolve(false);
  const src = `${BASE}years/${f}.js?v=10`;
  if (loading[src]) return loading[src];
  return (loading[src] = new Promise(res => {
    const done = [...document.scripts].find(s => s.src === src);
    if (done && window.TRY_YEARS && window.TRY_YEARS[id]) return res(true);
    const s = document.createElement("script"); s.src = src; s.async = true;
    s.onload = () => res(!!(window.TRY_YEARS && window.TRY_YEARS[id])); s.onerror = () => { delete loading[src]; res(false); };
    document.head.append(s);
  }));
}
function subjectOf(id, L) {
  if (!L) return null;
  const Y = window.TRY_YEARS && window.TRY_YEARS[id], y = Y && arr(Y.years).find(x => Number(x.n) === Number(L.y)), s = y && arr(y.subjects).find(x => x.id === L.s);
  return s ? { y: Number(L.y), id: s.id, name: s.name } : null;
}

/* ---------- conditions ---------- */
function test(c, ctx) {
  if (!c) return true;
  if (c.all) return arr(c.all).every(x => test(x, ctx));
  if (c.any) return arr(c.any).some(x => test(x, ctx));
  if (c.not) return !test(c.not, ctx);
  if ("flag" in c) return !!ctx.f[c.flag];
  if ("notFlag" in c) return !ctx.f[c.notFlag];
  const a = ctx.a || {};
  const cmp = v => (c.lt != null ? v < c.lt : true) && (c.ge != null ? v >= c.ge : true) && (c.eq != null ? v === c.eq : true);
  if ("meter" in c) return cmp(Number(ctx.m[c.meter]) || 0);
  if ("alloc" in c) return cmp(Number((a.alloc || {})[c.alloc]) || 0);
  if ("value" in c) return a.value != null && cmp(Number(a.value));
  if ("pick" in c) return a.pick === c.pick;
  if ("grade" in c) return a.grade === c.grade;
  if ("placed" in c) return (a.placed || {})[c.placed] === c.in;
  if ("first" in c) return arr(a.order)[0] === c.first;
  if ("near" in c) return !!a.near === !!c.near;
  if ("dir" in c) return a.dir === c.dir;
  return false;
}
function effBeat(B, ctx) { // a beat with its first matching variant laid over it
  const v = arr(B.variants).find(x => test(x.if, ctx));
  if (!v) return { ...B, _var: null };
  const o = { ...B }; for (const k of Object.keys(v)) if (k !== "if") o[k] = v[k];
  o._var = arr(B.variants).indexOf(v); return o;
}
function outcomesOf(B) { return B.kind === "choose" ? arr(B.options).map(o => o.out) : arr(B.outcomes); }
function pickOutcome(B, a, ctx) {
  if (B.kind === "choose") { const o = arr(B.options).find(x => x.id === a.pick); return o ? o.out : null; }
  const c = { ...ctx, a };
  return arr(B.outcomes).find(o => test(o.if, c)) || arr(B.outcomes)[arr(B.outcomes).length - 1];
}

/* ---------- state ---------- */
let HASH = "", M = null, ST = null, HOST = {}, ROOT = null, LAST = null, popOwn = false, onKey = null, onPop = null, draft = null;
function fresh(id) {
  const D = DATA()[id], m = {}, s = {};
  for (const x of D.meters) m[x.id] = clamp(Number(x.start) || 0, 0, mx(x));
  for (const t of arr(D.scene && D.scene.tiles)) s[t.id] = { st: t.st || "idle", note: t.note || "" };
  return { v: 1, id, phase: "intro", bi: -1, m, f: {}, s, hist: [], snaps: [], last: null, ending: null, t0: Date.now() };
}
function save() { try { sessionStorage.setItem(KEY, JSON.stringify(ST)); } catch (_) { /* storage blocked: memory only */ } }
// A closed mission keeps its state (Escape or Back never throws work away). Only a finished case starts fresh.
function load(id) { try { const o = JSON.parse(sessionStorage.getItem(KEY) || "null"); if (o && o.v === 1 && o.id === id && o.m && o.phase !== "end" && !o.done) return o; } catch (_) { /* nothing saved */ } return null; }
function saved() { try { const o = JSON.parse(sessionStorage.getItem(KEY) || "null"); return o && o.open ? o.id : null; } catch (_) { return null; } }
function progress(id) { const o = load(id); return o && o.phase !== "intro" ? { n: arr(o.hist).length + (o.phase === "result" ? 0 : 1), phase: o.phase } : null; }
function forget() { try { sessionStorage.removeItem(KEY); } catch (_) { /* blocked */ } }
const ctxOf = () => ({ m: ST.m, f: ST.f });
function nextBeat(from) { for (let i = from + 1; i < M.beats.length; i++) if (test(M.beats[i].if, ctxOf())) return i; return -1; }
function say(t) { if (t && HOST.log) try { HOST.log("Mentor", "reacted in the mission", t); } catch (_) { /* host gone */ } }

/* ---------- open and close ---------- */
function open(id, host) {
  if (!has(id)) return false;
  close(true);
  M = DATA()[id]; HOST = host || {};
  ST = load(id) || fresh(id); ST.open = true; save();
  LAST = (host && host.returnFocus) || document.activeElement;
  ROOT = h("div", { class: "msn", id: "msnRoot", role: "dialog", "aria-modal": "true", "aria-labelledby": "msnTitle", "data-major": id });
  document.body.append(ROOT); document.documentElement.classList.add("msn-open");
  onKey = e => {
    if (!ROOT) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key === "Tab") { const f = [...ROOT.querySelectorAll('button:not([disabled]), [tabindex="0"], input, [href]')].filter(x => x.offsetParent !== null || x.getClientRects().length); if (!f.length) return;
      const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } else if (!ROOT.contains(document.activeElement)) { e.preventDefault(); a.focus(); } }
  };
  document.addEventListener("keydown", onKey, true);
  // Back closes the mission. The entry under it gets a hash nav.js does not route ("#m-room"), so going back never leaves the room; the hash is put back after.
  HASH = location.hash;
  const here = () => HASH || location.pathname + location.search, restore = () => { try { history.replaceState(null, "", here()); } catch (_) { /* file: pages */ } };
  onPop = () => { if (popOwn) { popOwn = false; restore(); return; } if (!ROOT) return; restore(); close(false, true); };
  addEventListener("popstate", onPop);
  try { history.replaceState(null, "", "#m-" + (HASH.slice(1) || "top")); history.pushState({ tryMission: id }, "", here()); } catch (_) { /* file: pages */ }
  frame();
  if (!(window.TRY_YEARS && window.TRY_YEARS[id])) years(id).then(() => { if (ROOT && M && M.id === id) { const a = document.activeElement, inside = ROOT.contains(a) && a.tagName !== "H3"; render(); if (!inside) focusHead(); } });
  render(); focusHead();
  return true;
}
function close(silent, fromPop) {
  if (!ROOT) return false;
  let went = false;
  if (ST) { ST.open = false; save(); }
  document.removeEventListener("keydown", onKey, true);
  const p = onPop; onPop = null;
  if (!fromPop) { try { if (history.state && history.state.tryMission) { popOwn = true; went = true; history.back(); setTimeout(() => { popOwn = false; removeEventListener("popstate", p); }, 600); } else removeEventListener("popstate", p); } catch (_) { removeEventListener("popstate", p); } }
  else removeEventListener("popstate", p);
  ROOT.remove(); ROOT = null; document.documentElement.classList.remove("msn-open");
  const back = LAST; LAST = null;
  if (!silent) { if (back && back.isConnected) try { back.focus({ preventScroll: true }); } catch (_) { /* gone */ } }
  if (HOST.onClose) try { HOST.onClose(); } catch (_) { /* host gone */ }
  return went;
}

/* ---------- the frame: top bar, board, panel ---------- */
let EL = {};
function frame() {
  const back = h("button", { type: "button", class: "msn-back", "aria-label": "Close the mission and go back", onclick: () => close() }, ico("back"), h("span", {}, "Back"));
  const dots = h("ol", { class: "msn-dots", "aria-label": "Decisions" });
  const top = h("header", { class: "msn-top" }, back,
    h("div", { class: "msn-tt" }, h("p", { class: "msn-kick" }, h("span", { class: "msn-badge" }, "Mission"), " ", M.major || ""), h("h2", { id: "msnTitle" }, M.title)), dots,
    h("ul", { class: "msn-strip", "aria-hidden": "true" }));
  const board = h("section", { class: "msn-board", "aria-label": "Situation board" });
  const panel = h("section", { class: "msn-panel", "aria-live": "polite" });
  ROOT.append(top, h("div", { class: "msn-body" }, board, panel));
  EL = { dots, board, panel, strip: top.querySelector(".msn-strip") };
}
function drawDots() {
  const played = new Set(ST.hist.map(x => x.beat));
  EL.dots.replaceChildren(...M.beats.map((B, i) => {
    const H = ST.hist.find(x => x.beat === B.id), cur = i === ST.bi && ST.phase !== "end";
    const cls = `msn-dot${H ? ` s${H.score}` : ""}${cur ? " cur" : ""}${!H && !cur && ST.bi > i ? " m-skip" : ""}`;
    return h("li", { class: cls, "aria-label": `Decision ${i + 1}${H ? ", done" : cur ? ", now" : ""}`, "aria-current": cur ? "step" : null });
  }));
  void played;
}

/* meters: rings that show where each one stands, with the last change */
function ring(x, v, d) {
  const r = 19, c = 2 * Math.PI * r, low = v < (x.low != null ? x.low : 35 * mx(x) / 100);
  const s = sv("svg", { viewBox: "0 0 48 48", class: "msn-ring", "aria-hidden": "true" },
    sv("circle", { cx: 24, cy: 24, r, class: "trk" }),
    sv("circle", { cx: 24, cy: 24, r, class: "val", "stroke-dasharray": `${(c * v / mx(x)).toFixed(1)} ${c.toFixed(1)}`, transform: "rotate(-90 24 24)" }),
    sv("text", { x: 24, y: 28.5, "text-anchor": "middle", class: "num" }, String(Math.round(v))));
  const box = h("div", { class: `msn-meter c-${x.color || "cy"}${low ? " low" : ""}`, role: "img", "aria-label": `${x.label}: ${Math.round(v)}${x.unit ? " " + x.unit : " of 100"}${d ? `, ${d > 0 ? "up" : "down"} ${Math.abs(d)}` : ""}` },
    s, h("span", { class: "m-lab" }, ico(x.icon || "star", "msn-ic sm"), x.label), d ? h("span", { class: `dl ${d > 0 ? "up" : "dn"}` }, sign(d)) : null);
  return box;
}
function tile(T, cur, focus) {
  const st = cur.st || "idle";
  return h("div", { class: `msn-tile st-${st}${focus ? " focus" : ""}`, "data-tile": T.id },
    h("span", { class: "ti" }, ico(T.icon || "person")),
    h("span", { class: "tx" }, h("b", {}, T.label), T.sub ? h("small", {}, T.sub) : null, cur.note ? h("em", {}, cur.note) : null),
    h("span", { class: "sd", "aria-hidden": "true" }), focus ? h("span", { class: "now" }, "Now") : null);
}
function drawBoard(B) {
  const S = M.scene || {}, d = (ST.phase === "result" && ST.last && ST.last.fx && ST.last.fx.m) || {};
  const clock = ST.phase === "end" ? (S.endClock || "") : B ? (B.clock || "") : (S.startClock || "");
  const head = h("div", { class: "msn-bhead" }, h("span", { class: "pl" }, ico(S.icon || "store", "msn-ic sm"), S.place || ""), clock ? h("span", { class: "ck" }, ico("clock", "msn-ic sm"), clock) : null);
  const meters = h("div", { class: "msn-meters" }, M.meters.map(x => ring(x, ST.m[x.id], Number(d[x.id]) || 0)));
  const tiles = h("div", { class: `msn-tiles n${arr(S.tiles).length}` }, arr(S.tiles).map(T => tile(T, ST.s[T.id] || {}, B && B.focus === T.id && ST.phase !== "end")));
  const trail = h("ol", { class: "msn-trail", "aria-label": "Your decisions so far" }, ST.hist.map(x => h("li", { class: `s${x.score}` }, h("span", {}, x.short || x.title))));
  /* phone: a slim strip in the sticky top bar keeps the first four values in sight while the student decides (CSS hides it on wide screens) */
  if (EL.strip) EL.strip.replaceChildren(...M.meters.slice(0, 4).map(x => { const v = ST.m[x.id], low = v < (x.low != null ? x.low : 35 * mx(x) / 100); return h("li", { class: `msn-sv c-${x.color || "cy"}${low ? " low" : ""}` }, h("b", {}, String(Math.round(v))), h("span", {}, x.label)); }));
  EL.board.replaceChildren(head, meters, tiles, ST.hist.length ? trail : h("p", { class: "msn-trail0" }, S.caption || "Your decisions show here."));
  if (ST.phase === "result" && !reduced()) EL.board.classList.add("pulse"), setTimeout(() => EL.board && EL.board.classList.remove("pulse"), 700);
}

/* ---------- render by phase ---------- */
function render() {
  if (!ROOT || !M || !ST) return;
  const B = ST.bi >= 0 && ST.phase !== "end" ? effBeat(M.beats[ST.bi], ctxOf()) : null;
  drawDots(); drawBoard(B);
  ROOT.dataset.phase = ST.phase;
  if (ST.phase === "intro") return intro();
  if (ST.phase === "beat") return beat(B);
  if (ST.phase === "result") return result(B);
  return ending();
}
const PHONE = () => matchMedia("(max-width: 859.98px)").matches;
function focusHead() {
  const t = EL.panel.querySelector("h3"); if (t) { t.setAttribute("tabindex", "-1"); try { t.focus({ preventScroll: true }); } catch (_) { /* fine */ } }
  EL.panel.scrollTop = 0;
  if (PHONE() && ROOT) { const top = ROOT.querySelector(".msn-top"), y = ST.phase === "beat" ? EL.panel.offsetTop - (top ? top.offsetHeight : 0) - 8 : 0; ROOT.scrollTo({ top: Math.max(0, y), behavior: "auto" }); }
}
function mentorRow(t) { if (!t) return null; const n = (M.mentor && M.mentor.name) || HOST.mentorName || "Mentor";
  return h("div", { class: "msn-mentor" }, h("span", { class: "msn-chip", "aria-hidden": "true" }, "M"), h("p", {}, h("b", {}, `${n}: `), t)); }
function intro() {
  const n = M.beats.filter(b => !b.if).length;
  EL.panel.replaceChildren(h("div", { class: "msn-card intro" },
    h("p", { class: "msn-k" }, ico("bolt", "msn-ic sm"), "Your first job"),
    h("h3", {}, M.role || M.title),
    h("p", { class: "msn-p" }, M.intro || ""),
    h("ul", { class: "msn-facts" }, h("li", {}, ico("check", "msn-ic sm"), `${n} decisions, you do each one`), h("li", {}, ico("clock", "msn-ic sm"), M.minutes || "6 to 9 minutes"), h("li", {}, ico("grad", "msn-ic sm"), "Each one links to a real subject")),
    mentorRow(M.mentor && M.mentor.hello),
    h("div", { class: "msn-acts" }, h("button", { type: "button", class: "btn primary msn-go", onclick: () => { ST.bi = nextBeat(-1); ST.phase = "beat"; save(); say(M.mentor && M.mentor.hello); render(); focusHead(); } }, "Begin", ico("next")))));
}

/* ---------- the six interaction kinds ---------- */
function beat(B) {
  draft = { kind: B.kind, ready: false };
  const go = h("button", { type: "button", class: "btn primary msn-decide", disabled: true, onclick: () => decide(B) }, B.cta || "Decide", ico("next"));
  const upd = () => { go.disabled = !draft.ready; };
  const body = (KIND[B.kind] || KIND.choose)(B, upd);
  const n = ST.hist.length + 1;
  EL.panel.replaceChildren(h("div", { class: `msn-card k-${B.kind}` },
    h("p", { class: "msn-k" }, ico(KICON[B.kind], "msn-ic sm"), `Decision ${n}`, h("span", { class: "msn-how" }, KHOW[B.kind])),
    h("h3", {}, B.title), h("p", { class: "msn-p" }, B.prompt), body,
    h("div", { class: "msn-acts" }, go)));
}
const KICON = { choose: "eye", order: "road", budget: "clock", spot: "eye", sort: "box", estimate: "chart" };
const KHOW = { choose: "Pick one. The costs show.", order: "Tap the steps in order.", budget: "Split it with the buttons.", spot: "Tap the problem.", sort: "Put each one in a box.", estimate: "Slide to your guess." };
// Only what the student pays shows before deciding. Meters marked hidden (safety, trust...) show their change in the result.
const chipTxt = (x, d) => (x.unit ? `${sign(d)} ${x.unit}` : `${x.label} ${sign(d)}`);
function costChips(fx) { const m = (fx && fx.m) || {}; return h("span", { class: "msn-costs" }, M.meters.filter(x => m[x.id] && !x.hidden).map(x => h("span", { class: `msn-cost ${m[x.id] > 0 ? "up" : "dn"} c-${x.color || "cy"}` }, chipTxt(x, m[x.id])))); }
const KIND = {
  choose(B, upd) {
    const btns = arr(B.options).map(o => h("button", { type: "button", class: "msn-opt", "aria-pressed": "false", "data-id": o.id, onclick: e => {
      btns.forEach(b => b.setAttribute("aria-pressed", String(b === e.currentTarget))); draft.pick = o.id; draft.ready = true; upd(); } },
      o.icon ? h("span", { class: "oi" }, ico(o.icon)) : null, h("span", { class: "ot" }, h("b", {}, o.label), o.sub ? h("small", {}, o.sub) : null), costChips(o.out && o.out.fx)));
    return h("div", { class: "msn-opts", role: "group", "aria-label": "Options" }, btns);
  },
  order(B, upd) {
    const items = arr(B.items), seq = [];
    const slots = h("ol", { class: "msn-seq", "aria-label": "Your order" }), pool = h("div", { class: "msn-pool", role: "group", "aria-label": "Steps to place" });
    const draw = () => {
      slots.replaceChildren(...items.map((_, i) => { const it = items.find(x => x.id === seq[i]);
        return h("li", { class: `msn-slot${it ? " on" : ""}` }, h("span", { class: "n" }, String(i + 1)), it ? h("button", { type: "button", class: "msn-chipbtn", "aria-label": `Step ${i + 1}: ${it.label}. Remove`, onclick: () => { seq.splice(i, 1); draw(); } }, it.icon ? ico(it.icon, "msn-ic sm") : null, it.label, ico("x", "msn-ic xs")) : h("span", { class: "msn-empty" }, i === seq.length ? "Next step goes here" : "")); }));
      pool.replaceChildren(...items.filter(x => !seq.includes(x.id)).map(x => h("button", { type: "button", class: "msn-chipbtn add", onclick: () => { seq.push(x.id); draw(); const nb = pool.querySelector("button"); if (nb) nb.focus(); else { const d = EL.panel.querySelector(".msn-decide"); if (d) d.focus(); } } }, x.icon ? ico(x.icon, "msn-ic sm") : null, x.label)));
      if (!pool.childNodes.length) pool.append(h("p", { class: "msn-done" }, ico("check", "msn-ic sm"), "All placed. Tap a step to take it back."));
      draft.order = seq.slice(); draft.ready = seq.length === items.length; upd();
    };
    draw();
    return h("div", { class: "msn-order" }, pool, slots);
  },
  budget(B, upd) {
    const total = Number(B.total) || 0, step = Number(B.step) || 1, al = {};
    for (const o of arr(B.options)) al[o.id] = Number(o.min) || 0;
    const left = h("b", {}), bar = h("div", { class: "msn-bbar", "aria-hidden": "true" });
    const rows = arr(B.options).map((o, i) => {
      const val = h("output", { class: "v" }), seg = h("span", { class: `m-seg q${i % 5}` });
      const minus = h("button", { type: "button", class: "msn-step", "aria-label": `Less for ${o.label}`, onclick: () => { al[o.id] = Math.max(Number(o.min) || 0, al[o.id] - step); draw(); } }, ico("minus"));
      const plus = h("button", { type: "button", class: "msn-step", "aria-label": `More for ${o.label}`, onclick: () => { if (used() + step <= total) { al[o.id] = Math.min(o.max != null ? o.max : total, al[o.id] + step); draw(); } } }, ico("plus"));
      return { o, val, seg, minus, plus, el: h("div", { class: `msn-brow q${i % 5}` }, h("span", { class: "bi" }, ico(o.icon || "star")), h("span", { class: "bt" }, h("b", {}, o.label), o.sub ? h("small", {}, o.sub) : null), h("span", { class: "msn-stepper" }, minus, val, plus)) };
    });
    const used = () => Object.values(al).reduce((a, b) => a + b, 0);
    function draw() {
      const u = used(); left.textContent = `${total - u} ${B.unit || ""} left`;
      bar.replaceChildren(...rows.map(r => { r.seg.style.width = `${(al[r.o.id] / total) * 100}%`; return r.seg; }));
      for (const r of rows) { r.val.textContent = `${al[r.o.id]} ${B.unitShort || B.unit || ""}`.trim(); r.minus.disabled = al[r.o.id] <= (Number(r.o.min) || 0); r.plus.disabled = u + step > total || (r.o.max != null && al[r.o.id] >= r.o.max); }
      draft.alloc = { ...al }; draft.ready = u === total; upd();
    }
    draw();
    return h("div", { class: "msn-budget" }, h("div", { class: "msn-btop" }, h("span", {}, `${total} ${B.unit || ""} to split`), left), bar, h("div", { class: "msn-brows" }, rows.map(r => r.el)));
  },
  spot(B, upd) {
    const S = B.sheet || {}, parts = arr(S.parts);
    const sel = id => { for (const e of box.querySelectorAll("[data-part]")) e.setAttribute("aria-pressed", String(e.dataset.part === id)); draft.pick = id; draft.ready = true; upd(); };
    let box;
    if (S.draw === "chart") {
      const W = 360, H = 190, px = 34, py = 18, vals = parts.map(p => Number(p.value)), lo = S.min != null ? S.min : Math.min(...vals), hi = S.max != null ? S.max : Math.max(...vals);
      const X = i => px + i * ((W - px - 14) / Math.max(1, parts.length - 1)), Y = v => H - py - ((v - lo) / ((hi - lo) || 1)) * (H - py * 2 - 8);
      const g = sv("svg", { viewBox: `0 0 ${W + 14} ${H + 18}`, class: "msn-chart", role: "group", "aria-label": S.label || "Chart" });
      if (S.band) g.append(sv("rect", { x: px, width: W - px - 14, y: Y(S.band[1]), height: Math.max(0, Y(S.band[0]) - Y(S.band[1])), class: "band" }), sv("text", { x: px + 4, y: Y(S.band[0]) - 5, class: "bandt" }, S.bandLabel || "Normal"));
      g.append(sv("line", { x1: px, x2: W - 14, y1: H - py, y2: H - py, class: "ax" }), sv("polyline", { points: parts.map((p, i) => `${X(i)},${Y(Number(p.value))}`).join(" "), class: "ln" }));
      parts.forEach((p, i) => {
        const pt = sv("g", { class: "m-pt", tabindex: "0", role: "button", "aria-pressed": "false", "data-part": p.id, "aria-label": `${p.label}: ${p.value}${S.unit ? " " + S.unit : ""}` },
          sv("circle", { cx: X(i), cy: Y(Number(p.value)), r: 15, class: "hit" }), sv("circle", { cx: X(i), cy: Y(Number(p.value)), r: 6, class: "dt" }),
          sv("text", { x: X(i), y: Y(Number(p.value)) - 12, "text-anchor": "middle", class: "vl" }, String(p.value)), sv("text", { x: X(i), y: H + 8, "text-anchor": "middle", class: "m-xl" }, p.label));
        pt.addEventListener("click", () => sel(p.id)); pt.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sel(p.id); } });
        g.append(pt);
      });
      box = h("div", { class: "msn-sheet is-chart" }, S.title ? h("p", { class: "msn-sht" }, ico("chart", "msn-ic sm"), S.title) : null, g);
    } else {
      box = h("div", { class: `msn-sheet${S.code ? " code" : ""}` }, S.title ? h("p", { class: "msn-sht" }, ico(S.code ? "code" : "doc", "msn-ic sm"), S.title) : null,
        h("ol", { class: "msn-lines" }, parts.map((p, i) => h("li", {}, h("button", { type: "button", class: "msn-line", "data-part": p.id, "aria-pressed": "false", onclick: () => sel(p.id) },
          h("span", { class: "ln" }, S.code ? String(i + 1) : p.label || ""), h("span", { class: "lt" }, S.code ? p.text : p.text))))));
    }
    return box;
  },
  sort(B, upd) {
    const bins = arr(B.bins), placed = {};
    const rows = arr(B.items).map(it => {
      const bs = bins.map((b, j) => h("button", { type: "button", class: `msn-bin q${j % 5}`, "aria-pressed": "false", "aria-label": `${it.label}: ${b.label}`, onclick: () => { placed[it.id] = b.id; bs.forEach(x => x.setAttribute("aria-pressed", String(x === bs[j]))); row.classList.add("set"); draw(); } }, b.label));
      const row = h("li", { class: "msn-srow" }, h("span", { class: "si" }, ico(it.icon || "person")), h("span", { class: "st" }, h("b", {}, it.label), it.sub ? h("small", {}, it.sub) : null), h("span", { class: "msn-bins", role: "group", "aria-label": `Box for ${it.label}` }, bs));
      return row;
    });
    const legend = h("div", { class: "msn-legend", "aria-hidden": "true" }, bins.map((b, j) => h("span", { class: `q${j % 5}` }, b.label, h("small", {}, ""))));
    function draw() {
      for (const [j, b] of bins.entries()) legend.children[j].lastChild.textContent = ` ${Object.values(placed).filter(x => x === b.id).length}`;
      draft.placed = { ...placed }; draft.ready = Object.keys(placed).length === arr(B.items).length; upd();
    }
    draw();
    return h("div", { class: "msn-sort" }, legend, h("ul", { class: "msn-srows" }, rows));
  },
  estimate(B, upd) {
    const S = B.scale || {}, lo = Number(S.min) || 0, hi = Number(S.max) || 100, step = Number(S.step) || 1;
    let v = S.start != null ? Number(S.start) : Math.round((lo + hi) / 2 / step) * step;
    const out = h("output", { class: "big" }), mark = h("span", { class: "msn-emark" });
    const input = h("input", { type: "range", min: lo, max: hi, step, value: v, "aria-label": S.label || "Your estimate", class: "msn-range" });
    const draw = () => { out.textContent = `${v}${S.unit ? " " + S.unit : ""}`; mark.style.left = `${((v - lo) / (hi - lo)) * 100}%`; input.value = v; draft.value = v; draft.ready = true; upd(); };
    input.addEventListener("input", () => { v = Number(input.value); draw(); });
    const bump = d => h("button", { type: "button", class: "msn-step", "aria-label": d > 0 ? "Higher" : "Lower", onclick: () => { v = clamp(v + d * step, lo, hi); draw(); } }, ico(d > 0 ? "plus" : "minus"));
    const ticks = h("div", { class: "msn-eticks", "aria-hidden": "true" }, [lo, Math.round((lo + hi) / 2), hi].map(x => h("span", {}, String(x))));
    const zones = arr(S.zones).map(z => h("span", { class: `msn-zone ${z.tone || "ok"}`, style: `left:${((z.from - lo) / (hi - lo)) * 100}%;width:${((z.to - z.from) / (hi - lo)) * 100}%` }, h("small", {}, z.label)));
    draw(); draft.ready = false; upd(); // the student must touch it once
    const touch = () => { draft.ready = true; upd(); };
    input.addEventListener("input", touch); input.addEventListener("keydown", touch);
    const wrap = h("div", { class: "msn-est" }, h("div", { class: "msn-eread" }, bump(-1), out, bump(1)), h("div", { class: "msn-etrack" }, zones, mark, input), ticks);
    wrap.addEventListener("click", e => { if (e.target.closest(".msn-step")) touch(); });
    return wrap;
  },
};

/* ---------- deciding ---------- */
function grade(B, a) {
  if (B.kind === "order") { const all = [arr(B.answer), ...arr(B.alt)], fit = q => q.filter((x, i) => a.order[i] === x).length, ans = all.reduce((p, q) => (fit(q) > fit(p) ? q : p)), ok = fit(ans); a.right = ok; a.best = ans; a.grade = ok === ans.length ? "perfect" : ok >= Math.ceil(ans.length / 2) ? "close" : "off"; }
  if (B.kind === "sort") { const its = arr(B.items), ok = its.filter(x => a.placed[x.id] === x.bin).length; a.right = ok; a.grade = ok === its.length ? "perfect" : ok >= Math.ceil(its.length / 2) ? "close" : "off"; }
  if (B.kind === "spot") { const p = arr(B.sheet && B.sheet.parts).find(x => x.id === a.pick); a.grade = p && p.bad ? "perfect" : "off"; }
  if (B.kind === "estimate") { const S = B.scale || {}, d = a.value - Number(B.answer), near = Number(B.near) || 0; a.near = Math.abs(d) <= near; a.dir = a.near ? "near" : d < 0 ? "low" : "high"; a.grade = a.near ? "perfect" : Math.abs(d) <= near * 2 ? "close" : "off"; void S; }
  return a;
}
function tRange(B) { const mn = {}, mx = {}; for (const o of outcomesOf(B)) for (const T of arr(M.traits)) { const v = Number(o && o.t && o.t[T.id]) || 0; mn[T.id] = Math.min(mn[T.id] ?? v, v); mx[T.id] = Math.max(mx[T.id] ?? v, v); } return { mn, mx }; }
function decide(B) {
  if (!draft || !draft.ready) return;
  const a = grade(B, { ...draft }), O = pickOutcome(B, a, ctxOf()); if (!O) return;
  ST.snaps.push(JSON.parse(JSON.stringify({ bi: ST.bi, m: ST.m, f: ST.f, s: ST.s, hist: ST.hist })));
  const fx = O.fx || {};
  for (const k of Object.keys(fx.m || {})) if (k in ST.m) ST.m[k] = clamp(ST.m[k] + Number(fx.m[k]), 0, mx(M.meters.find(x => x.id === k)));
  Object.assign(ST.f, fx.f || {});
  for (const k of Object.keys(fx.s || {})) ST.s[k] = { ...(ST.s[k] || {}), ...fx.s[k] };
  const L = O.learn || B.learn, R = tRange(B);
  ST.first = ST.first || {}; if (!ST.first[B.id]) ST.first[B.id] = O.t || {};
  ST.hist.push({ beat: B.id, title: B.title, short: B.short || B.title, clock: B.clock || "", recap: O.recap || String(O.text || "").split(/(?<=\.)\s/)[0], fx: fx.m || {}, score: Number(O.score) || 0, t: ST.first[B.id], tmin: R.mn, tmax: R.mx, learn: L || null, kind: B.kind });
  ST.last = { text: O.text, mentor: O.mentor || null, fx, learn: L || null, score: Number(O.score) || 0, reveal: reveal(B, a), fail: !!(M.fail && test(M.fail.if, ctxOf())) };
  ST.phase = "result"; save();
  if (O.mentor) say(O.mentor);
  if (HOST.onPlay) try { HOST.onPlay(); } catch (_) { /* host gone */ }
  render(); focusHead();
}
function reveal(B, a) { // what the right answer was, shown small under the result
  if (B.kind === "estimate") return { kind: "estimate", you: a.value, answer: Number(B.answer), zones: arr((B.scale || {}).zones), unit: (B.scale || {}).unit || "", min: Number((B.scale || {}).min) || 0, max: Number((B.scale || {}).max) || 100 };
  if (B.kind === "order") return { kind: "order", right: a.right, of: arr(B.answer).length, rule: B.rule || "", answer: arr(a.best || B.answer).map(id => (arr(B.items).find(x => x.id === id) || {}).label || id) };
  if (B.kind === "sort") return { kind: "sort", right: a.right, of: arr(B.items).length, lanes: arr(B.bins).map(b => ({ label: b.label, items: arr(B.items).filter(x => x.bin === b.id).map(x => ({ label: x.label, ok: a.placed[x.id] === x.bin, why: x.why || "" })) })) };
  if (B.kind === "spot") { const p = arr(B.sheet && B.sheet.parts).find(x => x.bad); return { kind: "spot", ok: a.grade === "perfect", answer: p ? (p.label ? `${p.label}: ${p.text || p.value}` : p.text) : "" }; }
  return null;
}
function result(B) {
  const L = ST.last || {}, sub = subjectOf(M.id, L.learn), rv = L.reveal;
  let extra = null;
  if (rv && rv.kind === "estimate") {
    const pos = v => `${clamp(((v - rv.min) / (rv.max - rv.min)) * 100, 0, 100)}%`;
    extra = h("div", { class: "msn-rv est" }, h("div", { class: "trk" }, rv.zones.map(z => h("span", { class: `zn ${z.tone || "ok"}`, style: `left:${pos(z.from)};width:calc(${pos(z.to)} - ${pos(z.from)})` }, h("i", {}, z.label))), h("span", { class: "you", style: `left:${pos(rv.you)}` }, h("small", {}, `You ${rv.you}`)), h("span", { class: "ans", style: `left:${pos(rv.answer)}` }, h("small", {}, `Real ${rv.answer}`))));
  } else if (rv && rv.kind === "order") extra = h("div", { class: "msn-rv" }, h("p", {}, rv.right === rv.of ? "A safe order." : `${rv.right} of ${rv.of} in a safe place. The closest safe order:`), h("ol", { class: "msn-rvo" }, rv.answer.map(t => h("li", {}, t))), rv.rule ? h("p", { class: "msn-rule" }, ico("check", "msn-ic sm"), rv.rule) : null);
  else if (rv && rv.kind === "sort") extra = h("div", { class: "msn-rv lanes" }, rv.lanes.map((l, j) => h("div", { class: `msn-lane q${j % 5}` }, h("b", {}, l.label), h("ul", {}, l.items.map(x => h("li", { class: x.ok ? "ok" : "miss" }, ico(x.ok ? "check" : "x", "msn-ic xs"), h("span", {}, x.label, x.why ? h("small", {}, x.why) : null)))))));
  else if (rv && rv.kind === "spot" && !rv.ok) extra = h("div", { class: "msn-rv" }, h("p", {}, `The problem was ${rv.answer}.`));
  const tone = L.score >= 2 ? "good" : L.score === 1 ? "mid" : "bad";
  const nxt = nextBeat(ST.bi), failing = L.fail;
  const go = h("button", { type: "button", class: "btn primary msn-next", onclick: () => {
    if (failing) { ST.phase = "end"; ST.ending = "fail"; }
    else if (nxt < 0) { ST.phase = "end"; ST.ending = endingId(); }
    else { ST.bi = nxt; ST.phase = "beat"; }
    ST.last = null; save(); render(); focusHead(); if (ST.phase === "end") finish(); } }, failing ? "See what happened" : nxt < 0 ? "See your debrief" : "Next decision", ico("next"));
  EL.panel.replaceChildren(h("div", { class: `msn-card res ${tone}` },
    h("p", { class: "msn-k" }, ico(tone === "good" ? "check" : tone === "mid" ? "eye" : "x", "msn-ic sm"), tone === "good" ? "Strong call" : tone === "mid" ? "It worked, with a cost" : "That cost you"),
    h("h3", {}, B ? B.title : ""), h("p", { class: "msn-p big" }, L.text || ""), extra,
    sub ? h("p", { class: "msn-learn" }, ico("grad", "msn-ic sm"), h("span", {}, `You learn this in Year ${sub.y}: `, h("b", {}, sub.name))) : null,
    mentorRow(L.mentor),
    h("div", { class: "msn-acts" }, ST.snaps.length && L.score === 0 && !failing ? h("button", { type: "button", class: "btn msn-undo", onclick: undo }, ico("undo", "msn-ic sm"), "Redo this decision") : null, go)));
}
function backTo(i) { if (!ST.snaps[i]) return; const s = ST.snaps[i]; ST.snaps.length = i; Object.assign(ST, s); ST.phase = "beat"; ST.last = null; ST.ending = null; save(); render(); focusHead(); }
function undo() { const s = ST.snaps.pop(); if (!s) return; Object.assign(ST, s); ST.phase = "beat"; ST.last = null; ST.ending = null; save(); render(); focusHead(); }
function endingId() { const e = arr(M.endings).find(x => test(x.if, ctxOf())) || arr(M.endings)[arr(M.endings).length - 1]; return e ? e.id : "end"; }
function finish() {
  if (ST.ending === "fail" || ST.noted) return;
  ST.noted = true; save();
  const tr = traits(), e = arr(M.endings).find(x => x.id === ST.ending) || {};
  if (HOST.note) try { HOST.note(`Mission "${M.title}": ${e.title || "finished"}. ${tr.map(x => `${x.v >= 50 ? x.hi : x.lo} (${x.v} of 100)`).join(", ")}.`); } catch (_) { /* host gone */ }
  if (HOST.log) try { HOST.log("Checker", "measured the mission decisions", "Code counted what the student did in each decision: fixed rules, not AI."); } catch (_) { /* host gone */ }
}

/* ---------- the debrief ---------- */
function traits() {
  return arr(M.traits).map(T => { let s = 0, lo = 0, hi = 0; for (const x of ST.hist) { s += Number(x.t[T.id]) || 0; lo += Number(x.tmin[T.id]) || 0; hi += Number(x.tmax[T.id]) || 0; }
    return { id: T.id, lo: T.lo, hi: T.hi, v: hi > lo ? Math.round(((s - lo) / (hi - lo)) * 100) : 50 }; });
}
function traitSvg(tr) {
  const W = 420, rh = 54, H = tr.length * rh + 6;
  const g = sv("svg", { viewBox: `0 0 ${W} ${H}`, class: "msn-traits", role: "img", "aria-label": tr.map(x => `${x.lo} to ${x.hi}: ${x.v} of 100`).join("; ") });
  tr.forEach((x, i) => { const y = i * rh + 36, X = 14 + (W - 28) * x.v / 100;
    g.append(sv("text", { x: 4, y: y - 17, class: "tl" }, x.lo), sv("text", { x: W - 4, y: y - 17, "text-anchor": "end", class: "tl" }, x.hi),
      sv("line", { x1: 14, x2: W - 14, y1: y, y2: y, class: "tk" }), sv("line", { x1: W / 2, x2: W / 2, y1: y - 5, y2: y + 5, class: "mid" }),
      sv("line", { x1: W / 2, x2: X, y1: y, y2: y, class: `m-fill q${i % 5}` }), sv("circle", { cx: X, cy: y, r: 8, class: `kn q${i % 5}` })); });
  return g;
}
function picks() {
  const seen = new Set(), list = ST.hist.map((x, i) => ({ ...x, i, sub: subjectOf(M.id, x.learn) })).filter(x => x.sub && !seen.has(x.sub.id) && seen.add(x.sub.id));
  const best = list.filter(x => x.score >= 1).sort((a, b) => b.score - a.score || b.i - a.i), enjoy = best.slice(0, 2), rest = list.filter(x => !enjoy.includes(x));
  let hard = rest.slice().sort((a, b) => a.score - b.score || b.i - a.i)[0];
  if (hard && hard.score >= 2) hard = null; // nothing went badly: say so, never a fixed subject
  return { enjoy: enjoy.map(x => x.sub), hard: hard ? hard.sub : null };
}
function changed() { // the 2 or 3 decisions that moved the case most, in the order they happened
  const big = x => Object.values(x.fx || {}).reduce((a, b) => a + Math.abs(Number(b) || 0), 0) + (x.score === 1 ? 0 : 12);
  const rows = ST.hist.map((x, i) => ({ ...x, i, w: big(x) })).sort((a, b) => b.w - a.w).slice(0, 3).sort((a, b) => a.i - b.i);
  if (!rows.length) return null;
  const chip = x => { const k = Object.keys(x.fx || {}).filter(id => M.meters.some(m => m.id === id)).sort((a, b) => Math.abs(x.fx[b]) - Math.abs(x.fx[a]))[0]; if (!k) return null; const m = M.meters.find(q => q.id === k); return h("span", { class: `msn-cost ${x.fx[k] > 0 ? "up" : "dn"} c-${m.color || "cy"}` }, chipTxt({ ...m, unit: m.unit }, x.fx[k])); };
  return h("div", { class: "msn-changed" }, h("h4", {}, "What changed your case"), h("ol", {}, rows.map(x => h("li", { class: `s${x.score}` }, h("span", { class: "d" }, x.clock || `#${x.i + 1}`), h("span", { class: "r" }, x.recap), chip(x)))));
}
function ending() {
  if (ST.ending === "fail") {
    const F = M.fail || {};
    EL.panel.replaceChildren(h("div", { class: "msn-card end fail" },
      h("p", { class: "msn-k" }, ico("shield", "msn-ic sm"), "The case stopped here"), h("h3", {}, F.title || "Someone stepped in"), h("p", { class: "msn-p big" }, F.text || ""),
      (() => { const i = ST.hist.findIndex(x => x.score === 0); return i >= 0 ? h("p", { class: "msn-rule" }, ico("eye", "msn-ic sm"), `It started at decision ${i + 1}${ST.hist[i].clock ? `, ${ST.hist[i].clock}` : ""}: ${ST.hist[i].recap}`) : null; })(),
      mentorRow(F.mentor),
      h("div", { class: "msn-acts" }, (() => { const i = ST.hist.findIndex(x => x.score === 0); return i >= 0 && i < ST.hist.length - 1 ? h("button", { type: "button", class: "btn primary", onclick: () => backTo(i) }, ico("undo", "msn-ic sm"), `Go back to decision ${i + 1}`) : null; })(), h("button", { type: "button", class: "btn", onclick: undo }, ico("undo", "msn-ic sm"), "Go back one decision"), h("button", { type: "button", class: "btn", onclick: restart }, "Start again"))));
    return;
  }
  const e = arr(M.endings).find(x => x.id === ST.ending) || {}, tr = traits(), P = picks(), D = M.debrief || {};
  const sub = s => h("li", {}, h("span", { class: "yr" }, `Year ${s.y}`), h("b", {}, s.name));
  EL.panel.replaceChildren(h("div", { class: "msn-card end" },
    h("p", { class: "msn-k" }, ico("star", "msn-ic sm"), "Debrief"), h("h3", {}, e.title || "Case closed"), h("p", { class: "msn-p" }, e.text || ""),
    changed(),
    h("div", { class: "msn-dgrid" },
      h("div", { class: "msn-dbox" }, h("h4", {}, "How you decided"), traitSvg(tr), h("p", { class: "msn-small" }, `Based on your ${ST.hist.length} decisions in this one case.`)),
      h("div", { class: "msn-dbox" },
        h("h4", {}, "You did best at"), P.enjoy.length ? h("ul", { class: "msn-subs good" }, P.enjoy.map(sub)) : h("p", { class: "msn-small" }, "No decision went fully well this time. Play it again."),
        h("h4", {}, "You found this hardest"), P.hard ? h("ul", { class: "msn-subs hard" }, sub(P.hard)) : h("p", { class: "msn-small" }, "Nothing stood out as hard in this case."),
        h("p", { class: "msn-small" }, "Measured from this mission only."),
        D.notFor ? h("p", { class: "msn-notfor" }, D.notFor) : null)),
    h("div", { class: "msn-acts end" },
      h("button", { type: "button", class: "btn primary", onclick: () => act("years") }, ico("road", "msn-ic sm"), "Walk all the years of this major"),
      h("button", { type: "button", class: "btn", onclick: () => act("unis") }, ico("uni", "msn-ic sm"), "See it at real universities"),
      h("button", { type: "button", class: "linkbtn msn-again", onclick: restart }, "Play the mission again"))));
}
function restart() { const id = M.id; ST = fresh(id); ST.open = true; save(); render(); focusHead(); }
// The host route runs only after our own history.back() has landed, so it can never be undone by it.
function act(what) {
  const H = HOST; ST.open = false; ST.done = true; save();
  const run = () => { try { if (what === "years" && H.onYears) H.onYears(); else if (what === "unis" && H.onUnis) H.onUnis(); } catch (_) { /* host gone */ } };
  if (!close(true)) return run();
  let fired = false; const fin = () => { if (fired) return; fired = true; removeEventListener("popstate", fin); setTimeout(run, 0); };
  addEventListener("popstate", fin); setTimeout(fin, 350);
}

function state() { return ST ? JSON.parse(JSON.stringify({ id: ST.id, phase: ST.phase, bi: ST.bi, beat: ST.bi >= 0 && M ? M.beats[ST.bi].id : null, m: ST.m, f: ST.f, hist: ST.hist.map(x => ({ beat: x.beat, score: x.score })), ending: ST.ending, open: !!ROOT })) : null; }
window.TryMission = { version: 1, KINDS, has, open, close: () => close(), state, saved, progress, forget, years, traits: () => (ST ? traits() : []), _test: test, _beat: () => (ST && M && ST.bi >= 0 && ST.phase !== "end" ? effBeat(M.beats[ST.bi], ctxOf()) : null) };
})();
