/* Tryversity v7: the depth screens. Plain script, no modules, stores nothing (memory for this tab only; reset() clears it).
   Reads the major guides (window.TRY_GUIDE, generic text, guide/<faculty>.js) and real facts only through window.TryFacts (facts-ui.js,
   loaded here by URL next to this file when the page did not load it). Every screen still works with no facts layer at all.
   Screens (pitch/spec-v7.md 3c): sample week, the honest part, where it leads, self-judging, the 12 week roadmap, compare, the report,
   the UAE at a glance. app.js owns the room and calls these with small hooks.
   window.TryDepth = { load, guide, week, real, judge, plan, planMerge, planRender, planText, planCount, compare, compareRows, report, glance,
                       factStrip, studyPlan, facts, state, reset, host, LV, rubricOk, tally, weakestOf } */
(() => {
"use strict";

const SELF = (document.currentScript && document.currentScript.src) || "";
const BASE = SELF ? SELF.replace(/[^/]*(\?.*)?$/, "") : "";
// set by app.js: toast(t), onCheck(id, tally), openCampus(uniId), light(tryIds, label); optional room() -> { uniId, program } of the open room
const host = {};
const D = { checks: {}, judge: {}, ticks: {}, picks: null, open: null };
const LV = ["Weak", "Okay", "Strong"], LVK = ["lo", "mid", "hi"];
const DAY = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday" };
const KSHORT = { lecture: "Lecture", lab: "Lab", studio: "Studio", clinic: "Clinic", field: "Field", workshop: "Workshop", seminar: "Seminar", project: "Project", study: "Study" };
const KIND = { lecture: "Lecture", lab: "Lab", studio: "Studio", clinic: "Clinic", field: "Fieldwork", workshop: "Workshop", seminar: "Seminar", project: "Project", study: "Own study" };
const ICON = {
  lecture: '<rect x="3.5" y="4.5" width="17" height="11" rx="1.5"/><path d="M12 15.5v4M8 20h8"/>',
  lab: '<path d="M9.5 3.5h5M10.5 3.5v5L5 18.5a1.5 1.5 0 0 0 1.3 2.2h11.4a1.5 1.5 0 0 0 1.3-2.2L13.5 8.5v-5"/><path d="M7.5 14.5h9"/>',
  studio: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>',
  clinic: '<path d="M12 20.5s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.5a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10z"/><path d="M12 10.5v5M9.5 13h5"/>',
  field: '<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.5"/>',
  workshop: '<path d="M14.5 4.2a4.5 4.5 0 0 0-3.9 5.7L4.5 16a2 2 0 0 0 2.9 2.9l6.1-6.1a4.5 4.5 0 0 0 5.8-5.8l-2.6 2.6-2.4-.5-.5-2.4z"/>',
  seminar: '<circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0M15 15.6a4 4 0 0 1 5.5 3.9"/>',
  project: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  study: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="M7 7l10 10M17 7 7 17"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5v-3a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>',
  brief: '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M9 7.5V5.5h6v2M3.5 12.5h17"/>',
  alert: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.2v.3"/>',
  ask: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.5M12 16.8v.3"/>',
  flip: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5"/>',
  star: '<path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6-4.4-4.1 6-.8z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  map: '<path d="M3.5 6.5 9 4l6 2.5 5.5-2.5v13.5L15 20l-6-2.5-5.5 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  scale: '<path d="M12 4v16M6 20h12M5 7h14M7.5 7 4.5 13a3 3 0 0 0 6 0zM16.5 7l-3 6a3 3 0 0 0 6 0z"/>', compare: '<rect x="3.5" y="4.5" width="7" height="15" rx="1.5"/><rect x="13.5" y="4.5" width="7" height="15" rx="1.5"/>',
  grad: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.5c3 2.2 8 2.2 11 0v-4.5M21.5 9.5v5"/>',
  shield: '<path d="M12 3.5 5 6v5.5c0 4.4 3 7.8 7 9 4-1.2 7-4.6 7-9V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  bolt: '<path d="M13 3 5.5 13.5H12L11 21l7.5-10.5H12z"/>', mountain: '<path d="M3 19.5 9.5 8l4 6.5 2.5-3.5 5 8.5z"/>', heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.5a4.5 4.5 0 0 1 7.5 2.5c0 5.4-7.5 10-7.5 10z"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5z"/>',
  road: '<path d="M8 3.5 5 20.5M16 3.5l3 17M12 5v2.5M12 10.5v3M12 16.5v3"/>',
};

/* ----- tiny helpers ----- */
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v; else if (k === "text") el.textContent = v; else if (k.startsWith("on")) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v === true ? "" : String(v));
  }
  for (const k of kids.flat(9)) if (k != null && k !== false) el.append(k.nodeType ? k : document.createTextNode(String(k)));
  return el;
}
function ico(k, cls = "dp-i") { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false"); s.setAttribute("class", cls); s.innerHTML = ICON[k] || ICON.star; return s; }
const str = (v, n = 200) => (typeof v === "string" && v.trim() ? v.trim().replace(/\s+/g, " ").slice(0, n) : "");
const arr = v => (Array.isArray(v) ? v : []);
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const call = (fn, ...a) => { try { return typeof fn === "function" ? fn(...a) : undefined; } catch (e) { console.warn("Tryversity depth:", e); return undefined; } };
const toast = t => call(host.toast, t);
const reduced = () => { try { return (window.TryMotion ? window.TryMotion.level() : (matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "full")) === "off"; } catch (_) { return false; } };
const low1 = s => s.charAt(0).toLowerCase() + s.slice(1);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const SEE = "See the official page";
const put = (el, ...k) => el.replaceChildren(...k.flat(9).filter(x => x != null && x !== false));
async function copyText(txt, ok) {
  try { await navigator.clipboard.writeText(txt); toast(ok); return true; }
  catch (_) {
    const ta = h("textarea", { class: "sr", readonly: "" }); ta.value = txt; document.body.append(ta); ta.select();
    let done = false; try { done = document.execCommand("copy"); } catch (e) { done = false; }
    ta.remove(); toast(done ? ok : "Copying is blocked here. You can select the text on the page instead."); return done;
  }
}
// a render token per element: an async step that lands after the element was redrawn does nothing
const TOK = new WeakMap();
const mark = el => { const t = {}; TOK.set(el, t); return t; };
const live = (el, t) => TOK.get(el) === t && el.isConnected;

/* ----- the facts layer: only through window.TryFacts (facts-ui.js). Absent or broken = the screens draw without facts. ----- */
const FX = { p: null };
function facts() {
  const T0 = window.TryFacts;
  if (T0) return FX.p && FX.T === T0 ? FX.p : (FX.T = T0, FX.p = settle(T0));
  if (FX.p) return FX.p;
  if (!BASE) return Promise.resolve(null);
  FX.p = new Promise(res => {
    if (!document.querySelector("link[data-facts-ui]")) document.head.append(h("link", { rel: "stylesheet", href: `${BASE}facts-ui.css?v=10`, "data-facts-ui": "1" }));
    const s = document.createElement("script"); s.src = `${BASE}facts-ui.js?v=10`; s.async = true;
    s.onload = () => res(window.TryFacts || null); s.onerror = () => res(null);
    document.head.append(s);
  }).then(T => (T ? (FX.T = T, settle(T)) : null));
  return FX.p;
}
function settle(T) { // ready() once, never waits more than 8 s, never throws
  let r; try { r = typeof T.ready === "function" ? T.ready() : null; } catch (_) { r = null; }
  return Promise.race([Promise.resolve(r).catch(() => null), new Promise(ok => setTimeout(ok, 8000))]).then(() => T, () => T);
}
const TF = () => window.TryFacts || null;
const fx = (name, ...a) => { const T = TF(); if (!T || typeof T[name] !== "function") return undefined; try { return T[name](...a); } catch (e) { console.warn("Tryversity depth, facts:", e); return undefined; } };

/* ----- real programs from window.TRY_UAE (shipped data only) ----- */
function uniById(id) { const U = window.TRY_UAE; return U && arr(U.unis).find(u => u.id === id) || null; }
function programsOf(majorId) {
  const U = window.TRY_UAE, out = []; if (!U || !majorId) return out;
  for (const u of arr(U.unis)) for (const c of arr(u.colleges)) for (const p of arr(c.programs)) if (p && p.tryId === majorId) out.push({ u, p });
  return out;
}
function hasPlan(uniId, name) { // the small index says it (facts v2: uni().programs[name].plan); v1 keeps it on the program
  const U = fx("uni", uniId); if (U && U.programs) return !!(U.programs[name] && U.programs[name].plan);
  const P = fx("program", uniId, name); return !!(P && P.plan);
}
// fact chips are drawn by TryFacts after a promise; the report is printed at once, so the last drawn chips of a program are kept here (this tab only)
const CHIPS = new Map();
function chipsInto(el, uniId, program, max = 3) {
  const k = `${uniId}|${program}|${max}`;
  if (CHIPS.has(k)) el.innerHTML = CHIPS.get(k);
  const r = fx("chips", el, { uniId, program, max });
  if (r && typeof r.then === "function") r.then(n => { if (n && el.innerHTML) { if (CHIPS.size > 60) CHIPS.clear(); CHIPS.set(k, el.innerHTML); } }, () => {});
  return r !== undefined;
}
function warmChips(list) { for (const x of list) { const m = x.max || 3; if (!CHIPS.has(`${x.uniId}|${x.program}|${m}`)) chipsInto(document.createElement("span"), x.uniId, x.program, m); } }
// the program behind the room: the room's own when app.js gives it, else a real one of this major (exact name first, one with a read plan first)
function roomProgram(majorId, ctx) {
  const c = ctx && ctx.uniId && ctx.program ? ctx : call(host.room, majorId);
  if (c && c.uniId && c.program && uniById(c.uniId)) return { uniId: c.uniId, program: c.program, own: true };
  const all = programsOf(majorId); if (!all.length) return null;
  const rank = x => (x.p.exact === false ? 2 : 0) + (hasPlan(x.u.id, x.p.name) ? 0 : 1);
  const best = all.slice().sort((a, b) => rank(a) - rank(b) || String(a.u.name).localeCompare(String(b.u.name)))[0];
  return { uniId: best.u.id, program: best.p.name, own: false };
}
// a program named without its degree word ("Bachelor of Science in Nursing (BSN)" -> "Nursing (BSN)"); the full name stays in the title and on the official page
// names always through TryFacts (uniLabel, progLabel): the university's own name, never a bare code; without the facts layer the full official names
const progShort = name => { const L = fx("progLabel", name); return (L && str(L.title, 120)) || String(name || ""); };
const uniShort = id => { const l = fx("uniLabel", id); if (typeof l === "string" && l && l !== id) return l; const u = uniById(id); return u ? u.name : ""; };

/* ----- the guide data ----- */
const LOAD = {};
function load(fac) { // guide/<faculty>.js, next to this file; resolves true when it ran
  if (!fac || !/^[a-z]+$/.test(fac) || !BASE) return Promise.resolve(false);
  if (LOAD[fac]) return LOAD[fac];
  LOAD[fac] = new Promise(res => {
    const s = document.createElement("script"); s.src = `${BASE}guide/${fac}.js?v=10`; s.async = true;
    s.onload = () => { res(true); try { dispatchEvent(new CustomEvent("tryguide", { detail: { faculty: fac } })); } catch (_) { /* old browser */ } };
    s.onerror = () => { LOAD[fac] = null; s.remove(); res(false); };
    document.head.append(s);
  });
  return LOAD[fac];
}
function guide(id) { const g = window.TRY_GUIDE && window.TRY_GUIDE[id]; return g && typeof g === "object" && g.v === 1 ? g : null; }
const rubricOk = g => g && Array.isArray(g.rubric) && g.rubric.length === 3 && g.rubric.every(r => r && str(r.k) && str(r.name) && str(r.lo) && str(r.mid) && str(r.hi));

/* ===== 1. Sample week. With a real study plan (TryFacts.firstSemester): one colour per real course, its short title on its blocks,
   its class hours drawn from its credits; the days and times are an example and the screen says so. Without one: a plain sample of
   class and own study hours, no clinic or lab and no topic, labelled as a sample. ===== */
const hhmm = x => `${Math.floor(x)}:${x % 1 ? "30" : "00"}`;
const COURSE_K = ["lecture", "seminar", "lab", "workshop", "studio", "project", "field", "clinic"]; // colours only: a course's colour says nothing about its kind
// a course title short enough for a block: the words before "and", "for", ":" or "(", at most three, never cut inside a word
function courseShort(t) {
  const s = String(t || "").replace(/\s*\(.*?\)\s*/g, " ").split(/\s*(?::|\s-\s|\s+(?:and|for|&)\s+)\s*/i)[0].trim();
  const w = s.split(/\s+/); if (w.length <= 3) return s;
  const out = w.slice(0, 3); while (out.length > 1 && /^(a|an|the|of|to|in|on|at|for|with|and)$/i.test(out[out.length - 1])) out.pop();
  return out.join(" ");
}
// a phone block label: the course's own words, at most two (plus a part number like "I" or "2"), an opening "Introduction to" and the like left out
function courseTiny(t) {
  const s = courseShort(String(t || "").replace(/^\s*(introduction to|intro to|fundamentals of|principles of|foundations of|basics of|essentials of)\s+/i, ""));
  const w = s.split(/\s+/).filter(Boolean), out = w.slice(0, 2);
  while (out.length > 1 && /^(a|an|the|of|to|in|on|at|for|with|and)$/i.test(out[out.length - 1])) out.pop();
  const num = /^(I{1,3}|IV|\d)$/.exec(String(t || "").trim().split(/\s+/).pop() || "");
  if (num && !out.includes(num[1])) out.push(num[1]);
  return out.join(" ");
}
// the first part of the real plan, as data from TryFacts.firstSemesterData (never read out of markup)
function semData(T, rp) {
  if (!T || typeof T.firstSemesterData !== "function") return Promise.resolve(null);
  return Promise.resolve(T.firstSemesterData({ uniId: rp.uniId, program: rp.program })).then(d => {
    if (!d || !safeHref(d.src)) return null;
    const courses = arr(d.courses).map(c => ({ t: str(c && c.title, 160), c: str(c && c.code, 20) || null, cr: c && Number.isFinite(c.credits) ? c.credits : null })).filter(c => c.t);
    if (!courses.length) return null;
    return { part: str(d.part, 60), cr: Number.isFinite(d.credits) ? d.credits : null, word: str(d.creditWord, 20) || "credits", courses, src: d.src, by: fmtDate(d.by) || str(d.by, 20) };
  }, () => null);
}
// class hours from credits: a plan in 3 credit courses draws one weekly hour per credit; other credit scales (UK modules of 15) in proportion
function courseHours(courses) {
  const c = courses.map(x => x.cr).filter(x => x > 0).sort((a, b) => a - b), unit = c.length ? c[Math.floor(c.length / 2)] : 3;
  const per = unit <= 4 ? 1 : 3 / unit;
  return { per, ok: per === 1, hrs: courses.map(x => (x.cr > 0 ? Math.max(1, Math.round(x.cr * per * 2) / 2) : 0)) };
}
function sessions(hrs) { const n = hrs <= 1 ? 1 : hrs <= 4 ? 2 : 3, base = Math.floor(hrs / n * 2) / 2, out = Array(n).fill(base); out[n - 1] = Math.round((hrs - base * (n - 1)) * 2) / 2; return out.filter(x => x > 0); }
function layReal(courses, hrs) { // the example timetable: each course on two or three days (Mon Wed Fri or Tue Thu Fri), the lighter pattern first, from 9:00
  const load = [0, 0, 0, 0, 0], days = [[], [], [], [], []], PAT = { 2: [[0, 2], [1, 3], [2, 4], [0, 3], [1, 4], [0, 4]], 3: [[0, 2, 4], [1, 3, 4], [0, 1, 3], [0, 2, 3], [1, 2, 4]] };
  courses.forEach((c, i) => { if (!hrs[i]) return; const ss = sessions(hrs[i]);
    const sum = p => p.reduce((n, d) => n + load[d], 0), pat = ss.length > 1 ? PAT[ss.length].slice().sort((a, b) => sum(a) - sum(b))[0] : [load.indexOf(Math.min(...load))];
    ss.forEach((n, j) => { const d = pat[j]; days[d].push({ i, n }); load[d] += n; }); });
  let end = 13; const lay = days.map(list => { let t = 9, lunch = false; return list.map(x => { if (!lunch && t >= 12.5) { t += 1; lunch = true; } const o = { i: x.i, s: t, n: x.n }; t += x.n + .5; end = Math.max(end, o.s + o.n); return o; }); });
  return { lay, w0: 9, w1: Math.ceil(end) };
}
// the plan to draw: the room's own when it has one read, else the nearest real plan of the same major (same emirate first, exact name first)
function planFor(majorId, rp) { return plansFor(majorId, rp)[0] || null; }
function plansFor(majorId, rp) { // the room's own plan, else the real plans of the same major nearest first
  if (!rp) return [];
  if (hasPlan(rp.uniId, rp.program)) return [rp];
  const em = (uniById(rp.uniId) || {}).emirate, rank = x => (x.u.emirate === em ? 0 : 2) + (x.p.exact === false ? 1 : 0);
  return programsOf(majorId).filter(x => x.u.id !== rp.uniId && hasPlan(x.u.id, x.p.name)).sort((a, b) => rank(a) - rank(b) || String(a.u.name).localeCompare(String(b.u.name)))
    .map(x => ({ uniId: x.u.id, program: x.p.name, near: rp }));
}
function progUrlOf(uniId, name) { const u = uniById(uniId), pr = u && arr(u.colleges).flatMap(c => arr(c.programs)).find(p => p && p.name === name); return safeHref((pr && pr.url) || (u && u.url) || ""); }
const safeHref = u => (/^https:\/\//i.test(String(u || "")) ? String(u) : "");
function week(el, id, ctx) {
  call(yearsWay, id, el); // v7 years: the "Walk all the years" button in the room (years.js draws the screen)
  if (!el) return false;
  const rp = roomProgram(id, ctx);
  if (!rp) { el.hidden = true; put(el); return false; }
  const t = mark(el), head = sub => h("h5", { class: "dp-h" }, ico("clock", "dp-i dp-hi"), "A week in year 1", sub ? h("span", { class: "dp-hsub" }, sub) : null);
  // no real plan anywhere: no week is drawn, only the official page of the program (a missing fact stays missing)
  const none = () => { const u = progUrlOf(rp.uniId, rp.program); el.hidden = false;
    put(el, head(`${progShort(rp.program)}, ${uniShort(rp.uniId)}`), h("div", { class: "dp-wnone" }, ico("study", "dp-i dp-hi"),
      h("p", {}, "No study plan read yet. ", u ? h("a", { href: u, target: "_blank", rel: "noopener" }, SEE) : SEE, "."))); };
  el.hidden = false; put(el, head(), h("p", { class: "small mute", role: "status" }, "Loading the real courses…"));
  facts().then(T => {
    if (!live(el, t)) return null;
    if (!T || typeof T.firstSemesterData !== "function") return none();
    // the first of the candidates whose first semester reads cleanly (at most four tries)
    const list = plansFor(id, rp).slice(0, 4), next = i => (i >= list.length ? Promise.resolve(none()) : semData(T, list[i]).then(S => { if (!live(el, t)) return; if (S) weekReal(el, S, list[i]); else return next(i + 1); }));
    return next(0);
  }).catch(e => { console.warn("Tryversity depth, first semester:", e); if (live(el, t)) none(); });
  return true;
}
function weekGrid(cols, w0, w1, det) {
  const span = w1 - w0, ticks = []; for (let x = w0; x <= w1; x++) ticks.push(x);
  return [h("div", { class: "dp-clock", style: `--span:${span}` },
    h("div", { class: "dp-axis", "aria-hidden": "true" }, ticks.map(x => h("span", { style: `top:${(x - w0) / span * 100}%` }, `${x}:00`))),
    h("div", { class: "dp-cols", style: `--rows:${span}` }, cols)), det];
}
function weekReal(el, S, rp) {
  const { hrs, ok } = courseHours(S.courses), { lay, w0, w1 } = layReal(S.courses, hrs), span = w1 - w0;
  const det = h("p", { class: "dp-wdet", "aria-live": "polite" });
  const uni = uniShort(rp.uniId), prog = progShort(rp.program);
  const pick = (btn, d, x) => { el.querySelectorAll(".dp-blk[aria-pressed=true]").forEach(b => b.setAttribute("aria-pressed", "false")); btn.setAttribute("aria-pressed", "true");
    const c = S.courses[x.i]; put(det, h("b", {}, `${DAY[d]} ${hhmm(x.s)} to ${hhmm(x.s + x.n)}: `), `${c.t}${c.c ? ` (${c.c})` : ""}, ${c.cr} ${S.word}. Example time.`); };
  const cols = Object.keys(DAY).map((d, di) => h("div", { class: "dp-col", role: "group", "aria-label": DAY[d] }, h("b", { class: "dp-dn", "aria-hidden": "true" }, d),
    h("div", { class: "dp-slots", style: `--rows:${span}` }, lay[di].map(x => { const c = S.courses[x.i], k = COURSE_K[x.i % COURSE_K.length];
      return h("button", { type: "button", class: `dp-blk dp-rb k-${k}${x.n < 1.5 ? " dp-b1" : ""}`, "aria-pressed": "false", style: `top:${(x.s - w0) / span * 100}%;height:${x.n / span * 100}%`,
        "aria-label": `${DAY[d]} ${hhmm(x.s)} to ${hhmm(x.s + x.n)}, ${c.t}`, title: `${c.t}, ${c.cr} credits`, onclick: e => pick(e.currentTarget, d, x) },
        h("span", { class: "dp-bl" }, courseShort(c.t)), h("span", { class: "dp-bc", "aria-hidden": "true" }, courseTiny(c.t))); }))));
  const known = S.courses.reduce((n, c, i) => n + (hrs[i] ? c.cr : 0), 0), classH = hrs.reduce((a, b) => a + b, 0), missing = S.courses.filter((_, i) => !hrs[i]);
  const legend = h("ol", { class: "dp-clist" }, S.courses.map((c, i) => h("li", { class: `k-${COURSE_K[i % COURSE_K.length]}${hrs[i] ? "" : " dp-cnone"}` },
    h("i", { class: "dp-csw", "aria-hidden": "true" }, c.c ? null : String(i + 1)), h("span", { class: "dp-ct" }, c.t, c.c ? h("small", {}, c.c) : null),
    h("b", { class: "dp-ccr" }, c.cr ? `${c.cr} cr` : "no credits"))));
  const bar = h("div", { class: "dp-cbar", role: "img", "aria-label": S.courses.map(c => `${c.t} ${c.cr || 0} credits`).join(", ") },
    S.courses.map((c, i) => (c.cr ? h("i", { class: `k-${COURSE_K[i % COURSE_K.length]}`, style: `flex:${c.cr}` }) : null)));
  el.hidden = false;
  put(el,
    h("h5", { class: "dp-h" }, ico("clock", "dp-i dp-hi"), "A week in year 1", h("span", { class: "dp-hsub" }, `${prog}, ${uni}`)),
    rp.near ? h("p", { class: "dp-wnear" }, ico("map", "dp-i dp-ti"), h("span", {}, "No plan read yet for ", h("b", {}, `${progShort(rp.near.program)}, ${uniShort(rp.near.uniId)}`),
      ". Nearest real plan of this major: ", h("b", {}, uni), ".")) : null,
    h("div", { class: "dp-wgrid dp-wreal" },
      h("div", { class: "dp-wleft" }, weekGrid(cols, w0, w1, det)),
      h("section", { class: "dp-sem", "aria-label": "Real first semester" },
        h("p", { class: "dp-semh" }, h("b", {}, S.part || "First semester"), h("span", {}, `${S.cr || known} ${S.word}`), h("span", {}, `${classH} class hours drawn`)),
        bar, legend,
        missing.length ? h("p", { class: "small mute" }, `Not drawn, no credits published: ${missing.map(c => c.t).join(", ")}.`) : null,
        h("p", { class: "dp-real-note" }, ico("shield", "dp-i dp-ti"), h("span", {}, "Courses and credits are real, from ",
          h("a", { href: S.src, target: "_blank", rel: "noopener" }, `${uni}'s official study plan`), S.by ? `, spot-checked ${S.by}` : "",
          `. Days and times are an example${ok ? ", one class hour a week per credit" : ", class hours in proportion to credits"}.`)))));
}

/* ===== 2. Real life: the honest part (5 swipe cards, a two-sided meter, three hard tiles), where it leads (a path), 4 open-day questions ===== */
function tally(id) {
  const g = guide(id), c = D.checks[id]; if (!g || !c) return null;
  const e = arr(g.enjoy).length, n = arr(g.notFor).length, m = c.marks;
  const eMe = arr(g.enjoy).filter((_, i) => m["e" + i] === "me").length, nMe = arr(g.notFor).filter((_, i) => m["n" + i] === "me").length;
  return { name: c.name, enjoyMe: eMe, enjoyN: e, notMe: nMe, notN: n, answered: Object.keys(m).length, of: e + n };
}
const HARDI = ["mountain", "clock", "bolt"];
/* the whole real study plan of the room's program, read from what TryFacts.plan draws (the facts layer has no data call for it):
   { total, groups: { g: credits }, first: { g: column label }, courses: n, src, by, uniId, program }. Parts that list options are not summed. */
const PLANS = new Map();
const CHOICE = /choose|option|elective|pick|select/i;
function planData(rp) {
  const k = `${rp.uniId}|${rp.program}`; if (PLANS.has(k)) return PLANS.get(k);
  const pr = facts().then(T => {
    if (!T || typeof T.plan !== "function") return null;
    const box = document.createElement("div");
    return Promise.resolve(T.plan(box, { uniId: rp.uniId, program: rp.program })).then(ok => {
      if (!ok) return null;
      const a = box.querySelector(".tf-src a"), tot = /^(\d+(?:\.\d+)?) credits in total$/.exec(((box.querySelector(".tf-plan-h span") || {}).textContent || "").trim());
      const groups = {}, first = {}; let n = 0;
      for (const el of box.querySelectorAll(".tf-tile:not(.tf-empty)")) {
        n++;
        const g = ([...el.classList].find(c => c.startsWith("tf-g-")) || "").slice(5), m = /(?:^| \. )(\d+(?:\.\d+)?) credits(?: \. |$)/.exec(el.getAttribute("title") || "");
        const part = el.closest(".tf-part"), col = el.closest(".tf-col, .tf-cat"), lab = col ? str((col.querySelector(".tf-station b, header b") || {}).textContent, 40) : "";
        if (!g || !m || (part && CHOICE.test(part.getAttribute("title") || ""))) continue;
        groups[g] = (groups[g] || 0) + +m[1]; if (!first[g] && lab) first[g] = lab;
      }
      if (!a || !Object.keys(groups).length) return null;
      const by = (/spot-checked (.+)$/.exec((box.querySelector(".tf-src") || {}).textContent || "") || [])[1] || "";
      return { total: tot ? +tot[1] : null, groups, first, courses: n, src: a.href, by: by.trim(), uniId: rp.uniId, program: rp.program };
    }, () => null);
  }).catch(() => null);
  PLANS.set(k, pr); return pr;
}
const GNAME = { core: "Core", science: "Science", practice: "Practice", project: "Project", language: "Language", general: "General", elective: "Elective" };
const GORDER = ["core", "science", "practice", "project", "language", "general", "elective"];
// which plan group backs a hard part: matched on the words of the hard line; a line with no match gets no number
const HARDG = [["practice", /\b(ward|wards|feet|placement|clinic|clinical|hospital|site|sites|field|studio|lab|labs|practi\w*|hands-on|patients?|shift|internship|training)\b/i],
  ["science", /\b(exam|exams|facts?|science|maths?|calculus|body|formula\w*|theory|physics|chemistry|biology|anatomy|memori\w*|numbers)\b/i],
  ["project", /\b(project|projects|essay|essays|writ\w*|research|thesis|portfolio|reading|report)\b/i]];
function hardFacts(hard, P) {
  const used = new Set();
  return hard.map(s => { for (const [g, re] of HARDG) if (!used.has(g) && P.groups[g] && re.test(s)) { used.add(g); return { g, cr: P.groups[g], from: P.first[g] }; } return null; });
}
function planBar(P) {
  const of = P.total || Object.values(P.groups).reduce((a, b) => a + b, 0), gs = GORDER.filter(g => P.groups[g]), known = gs.reduce((a, g) => a + P.groups[g], 0), rest = P.total ? Math.max(0, P.total - known) : 0;
  return h("div", { class: "dp-gplan" },
    h("p", { class: "dp-vcap" }, `Where the ${of} credits go`),
    h("div", { class: "dp-gstack", role: "img", "aria-label": gs.map(g => `${GNAME[g]} ${P.groups[g]} credits`).join(", ") + (rest ? `, ${rest} not listed by course` : "") },
      gs.map(g => h("i", { class: `tf-g-${g}`, style: `flex:${P.groups[g]}` })), rest ? h("i", { class: "dp-grest", style: `flex:${rest}` }) : null),
    h("ul", { class: "dp-gkey" }, gs.map(g => h("li", {}, h("i", { class: `tf-g-${g}`, "aria-hidden": "true" }), `${GNAME[g]} ${P.groups[g]}`)), rest ? h("li", {}, h("i", { class: "dp-grest", "aria-hidden": "true" }), `Not listed by course ${rest}`) : null),
    h("p", { class: "dp-gsrc small" }, h("a", { href: P.src, target: "_blank", rel: "noopener" }, `${progShort(P.program)}, ${uniShort(P.uniId)}`), P.by ? `, spot-checked ${P.by}` : ""));
}
function honest(id, name) {
  const g = guide(id);
  const enjoy = arr(g.enjoy).map(s => str(s, 170)).filter(Boolean), notFor = arr(g.notFor).map(s => str(s, 170)).filter(Boolean), hard = arr(g.hard).map(s => str(s, 170)).filter(Boolean).slice(0, 3);
  if (!enjoy.length && !notFor.length && !hard.length) return null;
  const c = D.checks[id] = D.checks[id] || { name, marks: {} }; c.name = name;
  const cards = []; for (let i = 0; i < Math.max(enjoy.length, notFor.length); i++) { if (enjoy[i]) cards.push({ key: "e" + i, t: enjoy[i], good: true }); if (notFor[i]) cards.push({ key: "n" + i, t: notFor[i], good: false }); }
  const sec = h("section", { class: "card dp-card dp-honest", "aria-labelledby": "dpHonH" }, h("h4", { id: "dpHonH", class: "dp-h" }, ico("scale", "dp-i dp-hi"), "The honest part"));
  const grid = h("div", { class: "dp-hgrid" }); sec.append(grid);
  if (cards.length) {
    let at = cards.findIndex(k => !c.marks[k.key]); if (at < 0) at = cards.length;
    const deck = h("div", { class: "dp-deck" }), stack = h("div", { class: "dp-stack" }), cnt = h("p", { class: "dp-cnt", "aria-live": "polite" });
    const meter = h("div", { class: "dp-meter", role: "img" }), lf = h("span", { class: "dp-mfill dp-ml" }), rf = h("span", { class: "dp-mfill dp-mr" });
    meter.append(h("span", { class: "dp-mlab bad" }, "May not suit"), h("span", { class: "dp-mtrack" }, lf, h("i", { class: "dp-mmid" }), rf), h("span", { class: "dp-mlab good" }, "Suits you"));
    const paintMeter = () => { const T = tally(id); lf.style.width = `${T && T.notN ? T.notMe / T.notN * 50 : 0}%`; rf.style.width = `${T && T.enjoyN ? T.enjoyMe / T.enjoyN * 50 : 0}%`;
      meter.setAttribute("aria-label", T ? `${T.enjoyMe} of ${T.enjoyN} signs you would enjoy it are you. ${T.notMe} of ${T.notN} signs it may not suit you are you.` : "No answers yet."); };
    const answer = v => { if (at >= cards.length) return; c.marks[cards[at].key] = v; at++; draw(v); paintMeter(); call(host.onCheck, id, tally(id)); };
    const draw = dir => {
      if (at >= cards.length) {
        put(stack, h("div", { class: "dp-scard dp-sdone" }, ico("check", "dp-i dp-hi"), h("p", {}, "All five checked"),
          h("button", { type: "button", class: "btn small dp-again2", onclick: () => { c.marks = {}; at = 0; draw(); paintMeter(); call(host.onCheck, id, tally(id)); } }, ico("flip", "dp-i"), "Again")));
        cnt.textContent = ""; return;
      }
      const k = cards[at], full = k.t;
      const card = h("div", { class: `dp-scard ${k.good ? "is-good" : "is-bad"}${dir && !reduced() ? " dp-in" : ""}`, "data-key": k.key, tabindex: "0", role: "group", "aria-label": `Sign ${at + 1} of ${cards.length}: ${full}` },
        h("span", { class: "dp-stag", "aria-hidden": "true" }, ico(k.good ? "heart" : "alert", "dp-i")),
        h("p", { class: `dp-st${full.split(" ").length > 14 ? " dp-stl" : ""}` }, full));
      swipe(card, v => answer(v));
      put(stack, card, ...cards.slice(at + 1, at + 3).map((_, j) => h("div", { class: `dp-scard dp-under u${j + 1}`, "aria-hidden": "true" })));
      cnt.textContent = `${at + 1} of ${cards.length}`;
    };
    deck.append(stack, h("div", { class: "dp-deckbar" },
      h("button", { type: "button", class: "dp-pill dp-not", "aria-label": "Not me", onclick: () => answer("not") }, ico("x", "dp-i dp-pi"), "Not me"), cnt,
      h("button", { type: "button", class: "dp-pill dp-me", "aria-label": "That is me", onclick: () => answer("me") }, ico("check", "dp-i dp-pi"), "That is me")));
    draw(); paintMeter();
    grid.append(h("div", { class: "dp-dwrap" }, deck, meter));
  }
  if (hard.length) {
    const tiles = hard.map((s, i) => h("li", { class: "dp-htile" },
      h("span", { class: "dp-hico", "aria-hidden": "true" }, ico(HARDI[i % 3], "dp-i")), h("span", { class: "dp-ht" }, s)));
    const wrap = h("div", { class: "dp-hardw" }, h("p", { class: "dp-sub" }, "Hard parts"), h("ul", { class: "dp-hard" }, tiles));
    grid.append(wrap);
    // the real plan behind the hard parts: one number per tile where the plan has one, and where the credits go
    const rp = roomProgram(id), t = mark(wrap);
    if (rp) planData(rp).then(P => { if (!P || !live(wrap, t)) return;
      hardFacts(hard, P).forEach((f, i) => { if (f) tiles[i].append(h("a", { class: "dp-hfact", href: P.src, target: "_blank", rel: "noopener" }, h("b", {}, `${GNAME[f.g]}: ${f.cr}${P.total ? ` of ${P.total}` : ""} credits`), f.from ? h("small", {}, `from ${f.from}`) : null)); });
      wrap.append(planBar(P)); });
  }
  return sec;
}
function swipe(card, done) { // drag right = that is me, left = not me; keys too. Listeners live on the card and go with it.
  let x0 = null, dx = 0;
  card.addEventListener("pointerdown", e => { x0 = e.clientX; dx = 0; try { card.setPointerCapture(e.pointerId); } catch (_) { /* old browser */ } });
  card.addEventListener("pointermove", e => { if (x0 == null) return; dx = e.clientX - x0; card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; card.dataset.lean = dx > 30 ? "me" : dx < -30 ? "not" : ""; });
  const end = () => { if (x0 == null) return; x0 = null; card.style.transform = ""; delete card.dataset.lean; if (Math.abs(dx) > 70) done(dx > 0 ? "me" : "not"); };
  card.addEventListener("pointerup", end); card.addEventListener("pointercancel", end);
  card.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); done("me"); } if (e.key === "ArrowLeft") { e.preventDefault(); done("not"); } });
}
function gateNode(g, id) {
  const gates = arr(fx("gates", id)).filter(f => f && str(f.v));
  const generic = str(g.gate, 200);
  if (!gates.length && !generic) return null;
  const exam = gates.length && gates.every(f => f.k === "exam");
  const kids = [h("b", { class: "dp-nk" }, exam ? "Exam" : "Licence")];
  if (gates.length) {
    // per body: its name linked to the official page it was read on, where it applies, and how many shipped programs of this major are in that emirate
    const per = {}; for (const x of programsOf(id)) if (x.u.emirate) per[x.u.emirate] = (per[x.u.emirate] || 0) + 1;
    kids.push(h("ul", { class: "dp-bodies" }, gates.slice(0, 5).map(f => { const href = safeHref(f.src), area = f.area === "federal" ? "Federal" : str(f.area, 40), n = f.area && f.area !== "federal" ? per[f.area] || 0 : null;
      return h("li", { class: "dp-body" },
        href ? h("a", { class: "dp-bname", href, target: "_blank", rel: "noopener", title: `Official page, checked ${str(f.by || f.on, 12)}` }, str(f.v, 160)) : h("span", { class: "dp-bname" }, str(f.v, 160)),
        h("span", { class: "dp-barea" }, area || "", n != null ? [": ", h("b", {}, plural(n, "program"))] : null)); })));
    kids.push(h("span", { class: "dp-nl" }, "Exam: ", safeHref(gates[0].src) ? h("a", { href: gates[0].src, target: "_blank", rel: "noopener" }, SEE) : SEE));
  } else kids.push(tapLine(generic, 6));
  return h("li", { class: "dp-node dp-n-gate" }, h("span", { class: "dp-nico", "aria-hidden": "true" }, ico("shield", "dp-i")), h("div", { class: "dp-nb" }, kids));
}
// one line per career: the first clause of the guide line ("You look after a group of patients on a ward"), the whole line on hover
const dayShort = s => { const t = str(s, 170), c = t.split(/[:;,]\s| and | before | so that | so /)[0].replace(/[.!?]+$/, ""); return c; };
// real numbers on the degree step: how many shipped programs teach it, then the room program's credits and years from its official pages
function degreeFacts(id) {
  const all = programsOf(id); if (!all.length) return null;
  const unis = new Set(all.map(x => x.u.id)).size, box = h("span", { class: "dp-nfacts" }, h("span", { class: "dp-nf" }, h("b", {}, String(all.length)), ` UAE ${all.length === 1 ? "program" : "programs"} at `, h("b", {}, String(unis)), ` ${unis === 1 ? "university" : "universities"}`));
  const rp = roomProgram(id), t = mark(box);
  if (rp) facts().then(T => T && Promise.resolve(fx("load", rp.uniId)).catch(() => false)).then(() => { if (!live(box, t)) return;
    const c = chipMap(rp.uniId, rp.program), bits = [c.credits, c.years].filter(Boolean); if (!bits.length) return;
    box.append(h("a", { class: "dp-nf", href: bits[0].src, target: "_blank", rel: "noopener" }, h("b", {}, bits.map(b => b.label).join(", ")), ` at ${uniShort(rp.uniId)}`)); });
  return box;
}
// the whole line, always: a shortened line could change what it says
function tapLine(full) { return h("span", { class: "dp-nl" }, full); }
function leadsCard(id, name) {
  const g = guide(id), leads = arr(g.leads).filter(l => l && str(l.job) && str(l.day)), ask = arr(g.ask).map(s => str(s, 170)).filter(Boolean).slice(0, 4);
  if (!leads.length && !str(g.gate) && !ask.length) return null;
  const sec = h("section", { class: "card dp-card dp-leads", "aria-labelledby": "dpLeadH" }, h("h4", { id: "dpLeadH", class: "dp-h" }, ico("road", "dp-i dp-hi"), "Where it leads"));
  if (leads.length) {
    const node = (cls, icon, label, line) => h("li", { class: `dp-node ${cls}` }, h("span", { class: "dp-nico", "aria-hidden": "true" }, ico(icon, "dp-i")), h("div", { class: "dp-nb" }, h("b", { class: "dp-nk" }, label), line));
    const path = h("ol", { class: "dp-path", "aria-label": `From a degree in ${name} to work` },
      node("dp-n-deg", "grad", "Degree", [h("span", { class: "dp-nl" }, name), degreeFacts(id)]),
      gateNode(g, id),
      node("dp-n-job", "brief", str(leads[0].job, 60), h("span", { class: "dp-nl", title: str(leads[0].day, 170) }, dayShort(leads[0].day))),
      leads.length > 1 ? h("li", { class: "dp-branch" }, h("ul", { class: "dp-brs", "aria-label": "Other paths" }, leads.slice(1, 4).map(l =>
        h("li", { class: "dp-node dp-n-br" }, h("span", { class: "dp-nico", "aria-hidden": "true" }, ico("brief", "dp-i")), h("p", { class: "dp-nb dp-n1", title: str(l.day, 170) }, h("b", { class: "dp-nk" }, str(l.job, 60)), " ", h("span", { class: "dp-nl" }, dayShort(l.day))))))) : null);
    sec.append(path);
  }
  if (ask.length) sec.append(h("div", { class: "dp-ask" },
    h("button", { type: "button", class: "btn small dp-copy", onclick: () => copyText(`Questions to ask about ${name} on an open day:\n${ask.map((q, i) => `${i + 1}. ${q}`).join("\n")}`, "Questions copied.") }, ico("copy", "dp-i"), `Copy ${ask.length} questions`),
    h("details", { class: "dp-qd" }, h("summary", {}, "For an open day"), h("ol", { class: "dp-qs" }, ask.map(q => h("li", {}, q))))));
  return sec;
}
function real(el, id, name) {
  if (!el) return false;
  const g = guide(id);
  if (!g) { el.hidden = true; put(el); return false; }
  const parts = [honest(id, name), leadsCard(id, name)].filter(Boolean);
  el.hidden = !parts.length; put(el, ...parts);
  if (parts.length && !TF()) facts().then(T => { if (T && el.isConnected && !el.hidden) { const old = el.querySelector(".dp-leads"), nu = leadsCard(id, name); if (old && nu) old.replaceWith(nu); } });
  return !!parts.length;
}

/* ===== 3. Self-judging: 3 sliders, one line for the chosen level, then a dot plot of You and the Coach.
   ctx = { id, name, attempt: 1|2, canRedo, key: { level 0..2, hits [], misses [], note }, live: (rubric, self) => Promise<obj> | null, redo(), done(result), note(text), log(agent, what, why) } */
function judge(el, ctx) {
  const g = guide(ctx.id);
  if (!el || !rubricOk(g)) { if (el) { el.hidden = true; put(el); } return false; }
  const R = g.rubric.slice(0, 3), self = {};
  const J = D.judge[ctx.id] = D.judge[ctx.id] || { name: ctx.name, attempts: [] }; J.name = ctx.name;
  el.hidden = false; delete el.dataset.locked;
  const go = h("button", { type: "button", class: "btn primary dp-see", disabled: true, onclick: () => see() }, "Ask the Coach");
  const line = h("p", { class: "dp-jline", "aria-live": "polite" });
  const sets = R.map((c, ci) => h("fieldset", { class: "dp-crit", "data-k": c.k }, h("legend", {}, h("span", { class: "dp-cn", "aria-hidden": "true" }, String(ci + 1)), str(c.name, 40)),
    h("div", { class: "dp-slide", role: "radiogroup", "aria-label": str(c.name, 40) }, h("span", { class: "dp-strack", "aria-hidden": "true" }, h("span", { class: "dp-sfill" })),
      LVK.map((lk, li) => h("button", { type: "button", class: `dp-lvl l-${lk}`, role: "radio", "aria-checked": "false", "data-l": li, "aria-label": `${LV[li]}: ${str(c[lk], 170)}`,
        onclick: e => { if (el.dataset.locked) return; self[c.k] = li; const box = e.currentTarget.parentNode; box.dataset.v = li;
          [...box.querySelectorAll(".dp-lvl")].forEach(b => b.setAttribute("aria-checked", String(+b.dataset.l === li)));
          put(line, h("b", {}, `${LV[li]}: `), str(c[lk], 170)); go.disabled = Object.keys(self).length < R.length; } },
        h("span", { class: "dp-knob", "aria-hidden": "true" }), h("span", { class: "dp-lname" }, LV[li]))))));
  const out = h("div", { class: "dp-out", "aria-live": "polite" }), work = workPanel(ctx);
  put(el,
    h("div", { class: "dp-jhead" }, ico("scale", "dp-i dp-hi"), h("h4", { class: "dp-jh", tabindex: "-1" }, ctx.attempt > 1 ? "Judge your second try first" : "Judge your work first")),
    h("div", { class: `dp-jgrid${work ? "" : " dp-jone"}` }, h("div", { class: "dp-crits" }, sets), work), line, h("div", { class: "dp-act" }, go), out);
  async function see() {
    if (el.dataset.locked) return; el.dataset.locked = "1"; go.disabled = true; go.textContent = "The Coach is looking…";
    el.querySelectorAll(".dp-lvl").forEach(b => (b.disabled = true));
    let view = null;
    if (ctx.live) {
      try { const o = await ctx.live(R, self); view = liveView(o, R); } catch (_) { view = null; }
      if (!view) call(ctx.log, "Coach", "used the answer key for the critique", "The live critique was missing or did not pass the checks, so the offline critique is shown.");
    }
    if (!view) { view = keyView(ctx.key); if (!ctx.live) call(ctx.log, "Coach", "compared your rating with the answer key", "The student judged their own work, so the Coach shows what the answer key can see."); }
    if (!el.isConnected) return;
    go.closest(".dp-act").remove(); line.remove(); el.querySelectorAll(".dp-crit").forEach(f => f.classList.add("dp-done"));
    const cal = calib(view, R, self);
    const attempt = { self: { ...self }, coach: view.overall, crit: view.crit, by: view.by };
    J.attempts.push(attempt);
    const trail = J.attempts.length > 1 ? `${cap(LV[J.attempts[0].coach].toLowerCase())} on the first try, ${LV[J.attempts[1].coach].toLowerCase()} on the second.` : null;
    put(out, 
      h("div", { class: "dp-coach" },
        h("div", { class: "dp-chead" }, h("span", { class: "tag ai" }, "Coach"), h("h5", {}, "You and the Coach")),
        dotPlot(R, self, view),
        h("p", { class: "dp-say" }, view.crit ? `The Coach rated each part.` : `The answer key sees ${LV[view.overall].toLowerCase()} work.`),
        h("p", { class: "dp-by small mute" }, view.by === "ai" ? "Live AI: rated from what you chose." : "Offline mode: the answer key gives one overall level, not one per part."),
        view.crit ? h("details", { class: "dp-more" }, h("summary", {}, "What to do next"), h("ul", { class: "dp-hm" }, R.map(c => h("li", {}, h("b", {}, `${str(c.name, 40)}: `), view.crit[c.k].next)))) : null,
        view.hits.length || view.misses.length ? h("details", { class: "dp-more" }, h("summary", {}, `What the answer key saw (${view.hits.length} right, ${view.misses.length} missed)`),
          h("ul", { class: "dp-hm" }, [...view.hits.map(t => h("li", { class: "good" }, ico("check", "dp-i dp-mi"), t)), ...view.misses.map(t => h("li", { class: "bad" }, ico("target", "dp-i dp-mi"), t))])) : null,
        h("p", { class: "dp-cal" }, ico("target", "dp-i dp-mi"), cal),
        trail ? h("p", { class: "dp-trail" }, ico("star", "dp-i dp-mi"), trail) : null,
        ctx.canRedo && J.attempts.length < 2 ? h("div", { class: "dp-act" }, h("button", { type: "button", class: "btn dp-again", onclick: () => call(ctx.redo) }, ico("flip", "dp-i"), "Try again"),
          h("span", { class: "small mute" }, nextHint(R, view))) : null));
    call(ctx.note, `Judged own work: ${R.map(c => `${c.name} ${LV[self[c.k]].toLowerCase()}`).join(", ")}. Coach: ${LV[view.overall].toLowerCase()} overall${view.by === "ai" ? " (live AI)" : " (answer key)"}. ${cal}${trail ? ` ${trail}` : ""}`);
    call(ctx.done, attempt);
    const hd = out.querySelector(".dp-chead h5"); if (hd) { hd.setAttribute("tabindex", "-1"); hd.focus({ preventScroll: true }); try { out.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); } catch (_) { /* old browser */ } }
  }
  return true;
}
// what is being judged, beside the sliders: the real task (TRY_MAJORS) and what the student chose (ctx.work, from app.js)
function taskOf(id) { const m = arr(window.TRY_MAJORS && window.TRY_MAJORS.majors).find(x => x && x.id === id); return m && m.task && typeof m.task === "object" ? m.task : null; }
function workPanel(ctx) {
  const lines = (Array.isArray(ctx.work) ? ctx.work : typeof ctx.work === "string" ? [ctx.work] : []).map(s => str(s, 200)).filter(Boolean).slice(0, 5);
  // the task's own setup only when app.js passed no answer (the safety line stays on the task itself, not in this recap)
  const T = lines.length ? null : taskOf(ctx.id), setup = T ? str(String(T.setup || "").replace(/^Training scenario, not [a-z ]+ advice\.\s*/i, ""), 260) : "";
  if (!setup && !lines.length) return null;
  return h("aside", { class: "dp-work", "aria-label": "The work you are judging" },
    lines.length ? null : h("p", { class: "dp-vcap" }, "The task you are judging"),
    setup ? h("p", { class: "dp-wtask" }, setup) : null,
    lines.length ? h("ul", { class: "dp-wdid" }, lines.map(t => h("li", {}, ico("check", "dp-i dp-mi"), t))) : null);
}
// the hint beside Try again: per part only when the Coach rated each part; offline it is the answer key's first miss, never the student's own lowest slider
function nextHint(R, view) {
  if (view.crit) return `Aim higher on ${str(weakest(R, null, view).name, 40)}.`;
  const m = view.misses[0]; return m ? `Fix first: ${m}` : "Aim one level higher overall.";
}
function dotPlot(R, self, view) { // rows = parts (+ one Overall row offline), columns = Weak Okay Strong; You = filled dot, Coach = ring
  const rows = R.map(c => ({ name: str(c.name, 40), you: self[c.k], coach: view.crit ? view.crit[c.k].level : null }));
  if (!view.crit) rows.push({ name: "Overall", you: Math.round(R.reduce((n, c) => n + self[c.k], 0) / R.length), coach: view.overall, all: true });
  const dot = (cls, lv, who) => h("span", { class: `dp-dot ${cls}`, style: `--x:${lv}`, title: `${who}: ${LV[lv]}` });
  return h("div", { class: "dp-plot", role: "table", "aria-label": "Your rating and the Coach's, part by part" },
    h("div", { class: "dp-prow dp-phead", role: "row" }, h("span", { role: "columnheader", class: "dp-pkey" }, h("i", { class: "dp-dot is-you dp-lg" }), "You ", h("i", { class: "dp-dot is-coach dp-lg" }), "Coach"),
      h("span", { class: "dp-pscale", role: "columnheader" }, LV.map(l => h("span", {}, l)))),
    rows.map(r => h("div", { class: `dp-prow${r.all ? " dp-pall" : ""}`, role: "row", "aria-label": `${r.name}: you ${LV[r.you]}${r.coach != null ? `, Coach ${LV[r.coach]}` : ""}` },
      h("span", { class: "dp-pname", role: "rowheader" }, r.name),
      h("span", { class: "dp-dtrack", role: "cell" }, h("i", { class: "dp-pline" }), dot("is-you", r.you, "You"), r.coach != null ? dot("is-coach", r.coach, "Coach") : null))));
}
function keyView(key) {
  const k = key || {}, lvl = [0, 1, 2].includes(k.level) ? k.level : 1;
  return { by: "key", overall: lvl, crit: null, hits: arr(k.hits).map(s => str(s, 200)).filter(Boolean).slice(0, 5), misses: arr(k.misses).map(s => str(s, 200)).filter(Boolean).slice(0, 5) };
}
function liveView(o, R) { // strict: one entry per criterion, known keys, known levels, short strings
  if (!o || typeof o !== "object" || !Array.isArray(o.criteria) || o.criteria.length !== R.length) return null;
  const crit = {};
  for (const c of o.criteria) {
    const k = str(c && c.k, 30), lvl = LVK.indexOf(str(c && c.level, 6)), ev = str(c && c.evidence, 200), nx = str(c && c.next, 200);
    if (!R.some(r => r.k === k) || crit[k] || lvl < 0 || !ev || !nx || /[–—]/.test(ev + nx)) return null;
    crit[k] = { level: lvl, evidence: ev, next: nx };
  }
  if (!R.every(r => crit[r.k])) return null;
  return { by: "ai", overall: Math.round(R.reduce((n, r) => n + crit[r.k].level, 0) / R.length), crit, hits: [], misses: [] };
}
function calib(view, R, self) {
  if (!view.crit) { // offline: one overall level, so only the overall is compared
    const you = Math.round(R.reduce((n, c) => n + self[c.k], 0) / R.length), co = view.overall;
    return you === co ? "Your overall rating matches the Coach's." : you < co ? "You were harder on yourself than the Coach." : "You were easier on yourself than the Coach.";
  }
  let same = 0; const hn = [], en = [];
  for (const c of R) { const co = view.crit[c.k].level, you = self[c.k]; if (you === co) same++; else if (you < co) hn.push(c.name); else en.push(c.name); }
  if (same === R.length) return "You and the Coach agreed on every part.";
  const bits = [same ? `You agreed on ${plural(same, "part")}.` : "You did not agree on any part."];
  if (hn.length) bits.push(`You were harder on yourself on ${hn.map(low1).join(" and ")}.`);
  if (en.length) bits.push(`You were easier on yourself on ${en.map(low1).join(" and ")}.`);
  return bits.join(" ");
}
function weakest(R, self, view) {
  let best = R[0], v = 9;
  for (const c of R) { const x = view && view.crit ? view.crit[c.k].level : self[c.k]; if (x < v) { v = x; best = c; } }
  return best;
}
function weakestOf(id) {
  const g = guide(id), J = D.judge[id]; if (!rubricOk(g) || !J || !J.attempts.length) return null;
  const a = J.attempts[J.attempts.length - 1];
  return a.crit ? weakest(g.rubric, a.self, { crit: a.crit }) : null; // offline the key gives one level, so no part is named
}
// The one place every level comes from (judge card, plan and report): the latest attempt of a major.
function levelOf(id) {
  const g = guide(id), J = D.judge[id]; if (!rubricOk(g) || !J || !J.attempts.length) return null;
  const a = J.attempts[J.attempts.length - 1], R = g.rubric.slice(0, 3);
  const you = Math.round(R.reduce((n, c) => n + (a.self[c.k] || 0), 0) / R.length);
  return { you, coach: a.coach, by: a.by, tries: J.attempts.length };
}

/* ===== 4. The 12 week plan: three months of four weeks, every week an icon and a concrete label, the open week with one real picture =====
   ev = { stages: [{ name, title }] x3, majors: [{ id, name }] by spark, near: [{ id, name }], progs: [{ uni, prog, url }] }
   A week: { n, lane, icon, label, title, actions: [{ t, time }], check, viz, fx? } . viz names the picture drawn under the action (vizOf). */
const PB = /(\d{4}|deadline|guarantee|admission|apply by|must score|percent|%|https?:|www\.|[–—!])/i;
function plan(ev) {
  const M = arr(ev.majors), top = M[0] || { id: null, name: "your top major" }, two = M[1] || null;
  const near = arr(ev.near).filter(n => n && n.name && !M.some(m => m.id === n.id)).slice(0, 3);
  const g = guide(top.id), wk = weakestOf(top.id), wk2 = two ? weakestOf(two.id) : null, t = tally(top.id);
  const lead = g && arr(g.leads)[0] ? str(g.leads[0].job, 50) : null;
  const risky = !!(t && t.notN && t.notMe >= t.notN);
  const lanes = [top.name]; const laneOf = k => { let i = lanes.indexOf(k); if (i < 0) { lanes.push(k); i = lanes.length - 1; } return i; };
  const W = [], A = (t, time) => [{ t, time }];
  W.push({ lane: 0, icon: "target", label: "Missions", title: `Finish ${top.name}`, actions: A(`Finish the ${top.name} missions and the real task.`, "about 35 minutes"), check: `Which part of ${top.name} gave you energy?`, viz: { k: "missions", major: top.id }, fx: { k: "count", major: top.id, name: top.name } });
  for (let i = 0; i < 3; i++) { const n = near[i];
    W.push(n ? { lane: laneOf("Related"), icon: "compass", label: n.name, title: `Taste ${n.name}`, actions: A(`Play the four missions of ${n.name}.`, "about 45 minutes"), check: `More or less energy than ${top.name}?`, viz: { k: "related", major: n.id }, fx: { k: "count", major: n.id, name: n.name } }
      : { lane: laneOf("Related"), icon: "compass", label: "New faculty", title: "Taste something new", actions: A("Play a major from a faculty you have not tried.", "about 45 minutes"), check: `Did it change how you see ${top.name}?`, viz: { k: "related", major: null } }); }
  W.push({ lane: 0, icon: "flip", label: `Redo ${top.name}`, title: risky ? `Test ${top.name} again` : `Aim higher in ${top.name}`, actions: A(wk ? `Redo the real task. Aim higher on "${str(wk.name, 40)}".` : "Redo the real task and aim one level higher.", "about 35 minutes"), check: "Did your rating and the Coach's get closer?", viz: { k: "level", major: top.id } });
  W.push(two ? { lane: laneOf(two.name), icon: "flip", label: `Redo ${two.name}`, title: `Aim higher in ${two.name}`, actions: A(wk2 ? `Redo the real task. Aim higher on "${str(wk2.name, 40)}".` : "Redo the real task and aim one level higher.", "about 30 minutes"), check: `Which felt more like you: ${top.name} or ${two.name}?`, viz: { k: "level", major: two.id }, fx: { k: "entry", major: two.id } }
    : { lane: 0, icon: "ask", label: "Explain it", title: `Go deeper in ${top.name}`, actions: A("Explain the hardest idea to someone at home.", "about 15 minutes"), check: "Could you explain it in your own words?", viz: { k: "level", major: top.id } });
  W.push({ lane: 0, icon: "seminar", label: lead ? `Ask ${aRole(lead)}` : "Ask a pro", title: "A real working day", actions: A(`With a parent, find ${lead ? aRole(lead) : "someone who works in this field"} to talk to.`, "about 50 minutes"), check: "Does that day sound like you?", viz: { k: "meet", major: top.id }, fx: { k: "gate", major: top.id, name: top.name } });
  W.push({ lane: 0, icon: "grad", label: "3 programs", title: "Three real programs", actions: A("Open these official pages with a parent.", "about 1 hour"), check: "Which program would you visit first?", viz: { k: "programs" } });
  W.push({ lane: 0, icon: "target", label: "Your gap", title: "Check your gap", actions: A("Set the slider to your rough school average.", "about 10 minutes"), check: "Which bar is closest to where you are now?", viz: { k: "gap" }, fx: { k: "entry", major: top.id } });
  const brief = briefOf(top.id);
  W.push({ lane: 0, icon: "project", label: "Small project", title: `Build a small ${top.name} project`, actions: A(brief ? "Make it in two sessions, then judge it." : "Plan and build it in two short sessions, then judge it.", "about 2 hours"), check: "Which part is not Strong yet?", viz: { k: "strong", major: top.id }, brief });
  W.push({ lane: 0, icon: "compare", label: "Compare", title: "Compare side by side", actions: A("Show your project and this table to a parent or a teacher.", "about 50 minutes"), check: "What did they notice that you did not?", viz: { k: "compare" } });
  W.push({ lane: 0, icon: "star", label: "Decide", title: "First choice and backup", actions: A("Pick your first choice and your backup.", "about 1 hour"), check: "Are you still excited about your first choice?", viz: { k: "decide" } });
  W.forEach((w, i) => { w.n = i + 1; w.actions.forEach(a => (a.t = a.t.length > 110 ? a.t.slice(0, 107).replace(/\s+\S*$/, "") + "." : a.t)); });
  const stages = arr(ev.stages).length === 3 ? ev.stages : [{ name: "Month 1", title: "Taste" }, { name: "Month 2", title: "Go deeper" }, { name: "Month 3", title: "Prove it" }];
  const p = { by: "template", stages, weeks: W, lanes, majors: M.map(m => m.id).filter(Boolean), top: top.name };
  enrich(p);
  return p;
}
// week 10: a concrete brief built from the major's own real task (TRY_MAJORS task), the deliverable in one line. No task, no brief.
const listOf = (xs, n) => { const a = xs.filter(Boolean).slice(0, n); return a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0] || ""; };
function briefOf(id) {
  const T = taskOf(id); if (!T) return null;
  const k = T.type;
  if (k === "diagnose" && arr(T.clues).length) { const C = arr(T.clues), key = C.filter(c => c && c.key).length;
    return { t: `Write a new case: ${C.length} checks such as ${listOf(C.map(c => str(c.label, 30).toLowerCase()), 3)}, ${key} pointing the same way, and ${arr(T.choices).length} possible calls.`, out: "One page: the checks, the best call and why." }; }
  if (k === "data" && T.chart && arr(T.chart.values).length) return { t: `Make your own chart of ${arr(T.chart.values).length} points in ${str(T.chart.unit, 40)}, with one change in the middle that needs a question.`, out: "The chart, plus two sentences: what changed and what you would check." };
  if (k === "plan" && Number.isFinite(T.budget)) return { t: `Plan a new day with ${T.budget} ${str(T.unit, 20)} to spend, like your task: at least ${arr(T.items).length} items, each with a cost, the musts marked.`, out: "A list with costs that adds up to no more than the budget, musts first." };
  if (k === "build" && arr(T.sliders).length) return { t: `Change the setup of your task (${listOf(arr(T.sliders).map(x => str(x.label, 30).toLowerCase()), 3)}) and write a safe rule for each one.`, out: `A table: each setting, its safe range in ${listOf(arr(T.sliders).map(x => str(x.unit, 20)), 3)}, and why.` };
  if (k === "experiment" && arr(T.vars).length) return { t: "Design a fair test of your own on a new question, the way your task did.", out: "One page: the one thing you change, the one you measure, and two you keep the same." };
  if (k === "design" && arr(T.groups).length) return { t: `Make a plan for a new person with the same ${arr(T.groups).length} parts as your task: ${listOf(arr(T.groups).map(g => str(g.name, 30).toLowerCase()), 4)}.`, out: "One page: a pick for each part and one reason that fits the person." };
  if (k === "code" && arr(T.lines).length) return { t: `Write ${arr(T.lines).length} steps for a machine, like your task, and hide one wrong step.`, out: "The steps on paper. Someone at home finds the wrong one and you explain the fix." };
  if (k === "argue" && arr(T.evidence).length) return { t: "Pick a new choice to defend and write three strong reasons and two weak ones, the way your task sorted them.", out: "Five reasons, each marked strong or weak, with one line on why." };
  return null;
}
const aRole = r => { const x = low1(r); return `${/^[aeiou]/i.test(x) ? "an" : "a"} ${x}`; };
function planMerge(tpl, o) { // live wording inside the same structure; facts, labels, pictures, lanes and times stay from data; any problem means the template stays
  if (!tpl || !o || typeof o !== "object" || !Array.isArray(o.weeks) || o.weeks.length !== 12) return null;
  const weeks = [];
  for (let i = 0; i < 12; i++) {
    const w = o.weeks[i], T = tpl.weeks[i];
    if (!w || typeof w !== "object" || !Array.isArray(w.actions) || w.actions.length !== T.actions.length) return null;
    const title = str(w.title, 60), check = str(w.check, 160), acts = w.actions.map(a => str(a, 200));
    if (!title || title.length > 40 || !check || check.length > 140 || !/\?$/.test(check) || acts.some(a => !a || a.length > 110)) return null;
    if ([title, check, ...acts].some(s => PB.test(s))) return null;
    weeks.push({ ...T, title, check, actions: T.actions.map((a, j) => ({ ...a, t: acts[j] })) });
  }
  return { ...tpl, weeks, by: "ai" };
}
function planCount(p) { let d = 0; p.weeks.forEach((_, i) => { if (weekDone(p, i)) d++; }); return { n: p.weeks.length, d }; }
const weekDone = (p, i) => p.weeks[i].actions.every((_, j) => D.ticks[`w${i}a${j}`]);
const weekPart = (p, i) => p.weeks[i].actions.some((_, j) => D.ticks[`w${i}a${j}`]);
// the real programs of the plan: TryFacts.shortlist over the stamped majors (rules over real data), else the programs app.js passed
function planProgs(p) {
  const ms = arr(p.majors), ok = x => x && x.uniId && x.program && uniById(x.uniId);
  const S = arr(fx("shortlist", { majors: ms.slice(0, 1), n: ms.length > 1 ? 2 : 3 })).filter(ok).map(x => ({ ...x, major: ms[0] }));
  if (S.length && ms[1]) for (const x of arr(fx("shortlist", { majors: [ms[1]], n: 2 })).filter(ok)) if (S.length < 3 && !S.some(y => y.uniId === x.uniId && y.program === x.program)) S.push({ ...x, major: ms[1] });
  if (S.length) return S.slice(0, 3).map(x => ({ uniId: x.uniId, program: x.program, major: x.major, reasons: arr(x.reasons) }));
  const out = [], tryOf = (u, name) => { const pr = arr(u.colleges).flatMap(c => arr(c.programs)).find(z => z.name === name); return pr ? pr.tryId : null; };
  const U = window.TRY_UAE, find = x => U && arr(U.unis).find(z => z.name === x.uni || z.short === x.uni);
  for (const x of arr(p.progs)) { // app.js: [{ u, p }] (planTemplate) or [{ uni, prog }] (the week entry)
    if (x && x.u && x.p && x.u.id) out.push({ uniId: x.u.id, program: x.p.name, major: x.p.tryId, reasons: [] });
    else if (x && x.uni && x.prog) { const u = find(x); if (u) out.push({ uniId: u.id, program: x.prog, major: tryOf(u, x.prog), reasons: [] }); }
  }
  return out.slice(0, 3);
}
const fmtDate = iso => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || "")); if (!m) return ""; return `${+m[3]} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m[2] - 1]} ${m[1]}`; };
// the chips TryFacts would draw for a program, as data (key -> { label, scope, src, date }); {} when the facts layer or the university file is not there
function chipMap(uniId, program) { const m = {}; for (const c of arr(fx("_chipList", uniId, program))) if (c && c.key && !m[c.key]) m[c.key] = c; return m; }
const progOfMajor = (p, id) => planProgs(p).find(x => x.major === id) || null;
const named = x => `${progShort(x.program)}, ${uniShort(x.uniId)}`;
const progUrl = x => { const u = uniById(x.uniId), pr = u && arr(u.colleges).flatMap(c => arr(c.programs)).find(z => z.name === x.program); return (pr && pr.url) || (u && u.url) || ""; };
// one real fact per week that has one (the plan's text copy and the meet week); text from data, the link and date from the fact itself
function weekFact(p, f) {
  if (!f) return null;
  if (f.k === "count") {
    const all = programsOf(f.major); if (!all.length) return null;
    const unis = new Set(all.map(x => x.u.id)).size;
    return { t: `${all.length === 1 ? "1 UAE program teaches" : `${all.length} UAE programs teach`} ${f.name}, at ${unis} ${unis === 1 ? "university" : "universities"}.` };
  }
  if (f.k === "gate") {
    const gs = arr(fx("gates", f.major)).filter(x => x && str(x.v)); if (!gs.length) return null;
    const a = gs[0], more = gs.length - 1;
    return { t: `${a.k === "exam" ? "Exam" : "Licence"}: ${str(a.v, 120)}${a.area && a.area !== "federal" ? ` (${a.area})` : ""}${more ? ` and ${more} more` : ""}.`, src: a.src, by: a.by || a.on };
  }
  const x = progOfMajor(p, f.major); if (!x) return null;
  const c = chipMap(x.uniId, x.program), sc = s => (s ? ` (${s})` : "");
  if (f.k === "entry") {
    const parts = [c.school && low1(c.school.label), c.english && c.english.label].filter(Boolean);
    if (parts.length) { const s = c.school || c.english; return { t: `${named(x)} asks for ${parts.join(" and ")}${sc(s.scope)}.`, src: s.src, by: s.date }; }
    if (c.credits) return { t: `${named(x)}: ${c.credits.label}${c.years ? `, ${c.years.label}` : ""}.`, src: c.credits.src, by: c.credits.date };
  }
  return null;
}
function enrich(p) { if (!p || !arr(p.weeks).length) return; for (const w of p.weeks) { const f = weekFact(p, w.fx); if (f) w.fact = f; else delete w.fact; } }
function factLine(f) {
  if (!f || !f.t) return null;
  return h("p", { class: "dp-fact" }, ico("shield", "dp-i dp-ti"), f.src ? h("a", { href: f.src, target: "_blank", rel: "noopener", title: f.by ? `checked ${fmtDate(f.by) || f.by}` : null }, f.t) : h("span", {}, f.t));
}
/* the pictures of the open week: every number from the shipped data, the facts layer or what the student did in this tab */
function seeLink(x) { const u = x ? progUrl(x) : ""; return u ? h("a", { class: "dp-seel", href: u, target: "_blank", rel: "noopener" }, SEE) : h("span", { class: "dp-seel" }, SEE); }
const LEVELS3 = () => h("span", { class: "dp-lscale", "aria-hidden": "true" }, LV.map(l => h("span", {}, l)));
function vizMissions(v) {
  const L = window.TryLearn, res = arr(L && typeof L.state === "function" ? call(() => L.state().results) : []).filter(r => r && r.major === v.major);
  const T = window.TRY_LEARN && window.TRY_LEARN[v.major], ms = T && Array.isArray(T.missions) ? T.missions.slice(0, 4) : [null, null, null, null];
  const done = new Set(res.map(r => r.mission)), task = !!levelOf(v.major), n = ms.filter(m => m && done.has(m.id)).length;
  const steps = [...ms.map((m, i) => ({ t: m && str(m.title, 60) ? str(m.title, 60) : `Mission ${i + 1}`, ok: !!(m && done.has(m.id)), ic: "target" })), { t: "Real task", ok: task, ic: "scale" }];
  return h("div", { class: "dp-viz dp-vmis" },
    h("p", { class: "dp-big" }, h("b", {}, `${n}`), h("span", {}, " of 4 missions")),
    h("ol", { class: "dp-steps", "aria-label": "Missions and the real task" }, steps.map((s, i) => h("li", { class: s.ok ? "is-ok" : "" },
      h("span", { class: "dp-sdot", "aria-hidden": "true" }, s.ok ? ico("check", "dp-i") : String(i + 1)), h("span", { class: "dp-stt" }, s.t)))));
}
function vizRelated(v, p) {
  const names = {}; for (const m of arr(window.TRY_MAJORS && window.TRY_MAJORS.majors)) names[m.id] = m.name;
  const ids = [...new Set([p.majors[0], ...p.weeks.filter(w => w.viz && w.viz.k === "related" && w.viz.major).map(w => w.viz.major), p.majors[1]].filter(Boolean))];
  const rows = ids.map(id => { const all = programsOf(id); return { id, name: names[id] || id, n: all.length, u: new Set(all.map(x => x.u.id)).size }; });
  const max = Math.max(1, ...rows.map(r => r.n));
  return h("div", { class: "dp-viz dp-vrel" },
    h("p", { class: "dp-vcap" }, "UAE bachelor programs that teach each major"),
    h("ul", { class: "dp-rbars" }, rows.map(r => h("li", { class: r.id === v.major ? "is-on" : "" },
      h("span", { class: "dp-rn" }, r.name), h("span", { class: "dp-rt", "aria-hidden": "true" }, h("i", { style: `width:${Math.max(2, r.n / max * 100)}%` })),
      h("b", { class: "dp-rv" }, `${r.n}`), h("small", { class: "dp-ru" }, `at ${r.u} ${r.u === 1 ? "university" : "universities"}`)))),
    h("p", { class: "small mute" }, `Counted from the ${programCount()} programs in the shipped list.`));
}
const programCount = () => { let n = 0; for (const u of arr(window.TRY_UAE && window.TRY_UAE.unis)) for (const c of arr(u.colleges)) n += arr(c.programs).length; return n; };
function vizLevel(v) {
  const g = guide(v.major), J = D.judge[v.major], R = rubricOk(g) ? g.rubric.slice(0, 3) : [];
  const atts = J ? J.attempts.slice(-2) : [];
  if (!atts.length) { const v2 = vizStrong(v, false); if (v2) { v2.prepend(h("p", { class: "dp-big" }, h("span", {}, "Not judged yet. Play the real task, then judge it."))); return v2; }
    return h("div", { class: "dp-viz dp-vlev" }, h("p", { class: "dp-big" }, h("span", {}, "Not judged yet"))); }
  const you = a => Math.round(R.reduce((n, c) => n + (a.self[c.k] || 0), 0) / Math.max(1, R.length));
  return h("div", { class: "dp-viz dp-vlev" },
    h("p", { class: "dp-pkey" }, h("i", { class: "dp-dot is-you dp-lg" }), "You ", h("i", { class: "dp-dot is-coach dp-lg" }), "Coach"),
    atts.map((a, i) => h("div", { class: "dp-lrow", "aria-label": `Try ${i + 1}: you ${LV[you(a)]}, Coach ${LV[a.coach]}` },
      h("span", { class: "dp-lrn" }, `${J.name}, try ${J.attempts.length - atts.length + i + 1}`),
      h("span", { class: "dp-ltrack" }, h("i", { class: "dp-pline" }), i === atts.length - 1 ? LEVELS3() : null, h("span", { class: "dp-dot is-you", style: `--x:${you(a)}` }), h("span", { class: "dp-dot is-coach", style: `--x:${a.coach}` })))),
    R.length && atts[atts.length - 1].crit ? h("p", { class: "small" }, h("b", {}, "Aim higher on: "), str(weakest(R, null, { crit: atts[atts.length - 1].crit }).name, 40)) : null);
}
function applyDates(ps) {
  const seen = new Set(), out = [];
  for (const x of ps) { if (seen.has(x.uniId)) continue; seen.add(x.uniId); const U = fx("uni", x.uniId) || {};
    for (const f of arr(U.apply)) if (f && f.k === "deadline" && fmtDate(f.v) && f.src) out.push({ x, f }); }
  return out;
}
function dateTiles(ps) { // null when no date was read: the box is not drawn at all
  const ds = applyDates(ps);
  if (!ds.length) return null;
  return h("ul", { class: "dp-dtiles" }, ds.map(({ x, f }) => { const [d, m, y] = fmtDate(f.v).split(" ");
    return h("li", {}, h("a", { href: f.src, target: "_blank", rel: "noopener", title: `checked ${fmtDate(f.by || f.on) || ""}` },
      h("span", { class: "dp-dday" }, h("b", {}, d), h("span", {}, `${m} ${y}`)), h("span", { class: "dp-dwho" }, h("b", {}, uniShort(x.uniId)), h("small", {}, `apply by${f.for ? `, ${str(f.for, 40)}` : ""}`)))); }));
}
function vizMeet(v, p, w) {
  // two questions shown, the same two copied (all four are on "Where it leads", for an open day)
  const g = guide(v.major), ask = arr(g && g.ask).map(s => str(s, 170)).filter(Boolean).slice(0, 2), ps = planProgs(p), dates = dateTiles(ps), fact = factLine(w.fact);
  return h("div", { class: `dp-viz dp-vmeet${dates || fact ? "" : " dp-vone"}` },
    h("div", {}, h("ol", { class: "dp-qs", "aria-label": "Questions to ask" }, ask.map(q => h("li", {}, q))),
      ask.length ? h("button", { type: "button", class: "btn small dp-copy", onclick: () => copyText(`Questions to ask:\n${ask.map((q, i) => `${i + 1}. ${q}`).join("\n")}`, "Questions copied.") }, ico("copy", "dp-i"), "Copy") : null),
    dates || fact ? h("div", {}, dates ? [h("p", { class: "dp-vcap" }, "Application dates read"), dates] : null, fact) : null);
}
function cardsInto(box, ps, extra) {
  for (const x of ps) { const slot = h("div", { class: "dp-pcard", "data-k": `${x.uniId}|${x.program}` }), c = h("div", {}); slot.append(c); if (extra) slot.append(extra(x)); box.append(slot);
    const r = fx("card", c, { uniId: x.uniId, program: x.program, reasons: x.reasons });
    if (r === undefined) c.append(h("p", { class: "dp-pcn" }, h("b", {}, progShort(x.program))), h("p", { class: "small" }, uniShort(x.uniId)), seeLink(x)); }
  return box;
}
function vizPrograms(v, p) { const ps = planProgs(p); if (!ps.length) return h("p", { class: "dp-viz small" }, SEE);
  return h("div", { class: "dp-viz" }, h("p", { class: "dp-vcap" }, ps.some(x => x.reasons && x.reasons.length) ? "Picked from all UAE programs, with the reason" : "Real programs of your majors"), cardsInto(h("div", { class: "dp-pcards" }), ps)); }
function vizGap(v, p) { const ps = planProgs(p), box = h("div", { class: "dp-viz dp-vgap" });
  if (fx("gap", box, { programs: ps.map(x => ({ uniId: x.uniId, program: x.program })) }) === undefined) box.append(h("p", { class: "small" }, "The gap view needs the facts file. "), ...ps.map(x => h("p", { class: "small" }, h("b", {}, named(x)), " ", seeLink(x))));
  return box; }
function vizStrong(v, hi = true) {
  const g = guide(v.major), J = D.judge[v.major], R = rubricOk(g) ? g.rubric.slice(0, 3) : [], a = J && J.attempts[J.attempts.length - 1];
  if (!R.length) return null;
  return h("div", { class: "dp-viz dp-vstr" }, h("p", { class: "dp-pkey" }, a ? [h("i", { class: "dp-dot is-you dp-lg" }), "Your last rating"] : null, h("i", { class: "dp-dot is-goal dp-lg" }), "Strong, what it looks like"),
    R.map((c, ci) => h("div", { class: `dp-srow dp-nohi` }, h("span", { class: "dp-lrn" }, str(c.name, 40)),
      h("span", { class: "dp-ltrack" }, h("i", { class: "dp-pline" }), ci === R.length - 1 ? LEVELS3() : null, h("span", { class: "dp-dot is-goal", style: "--x:2" }), a ? h("span", { class: "dp-dot is-you", style: `--x:${a.self[c.k] || 0}` }) : null),
      null)),
    hi ? h("details", { class: "dp-more" }, h("summary", {}, "What Strong looks like"), h("ul", { class: "dp-hm" }, R.map(c => h("li", {}, h("b", {}, `${str(c.name, 40)}: `), str(c.hi, 170))))) : null);
}
function vizCompare(v, p) { const ps = planProgs(p), box = h("div", { class: "dp-viz dp-vcmp" });
  const T = TF(); if (T && typeof T.compare === "function") { try { T.compare(box, ps.map(x => ({ uniId: x.uniId, program: x.program }))); return box; } catch (e) { console.warn("Tryversity depth, compare:", e); } }
  const rows = ps.map(x => { const u = uniById(x.uniId), pr = u && arr(u.colleges).flatMap(c => arr(c.programs)).find(z => z.name === x.program); return u && pr ? { u, p: pr } : null; }).filter(Boolean);
  box.append(fallbackCompare(rows)); return box; }
function vizDecide(v, p) {
  const ps = planProgs(p), C = D.choice = D.choice || {}, key = x => `${x.uniId}|${x.program}`;
  // one row per program: the fee and the school score asked side by side (both read on official pages, with their scope), then the pick
  const box = h("div", { class: "dp-pick", role: "table", "aria-label": "Your programs: fee, school score asked, and your pick" });
  const paint = () => { box.querySelectorAll("[data-ch]").forEach(b => b.setAttribute("aria-pressed", String(C[b.dataset.ch] === b.dataset.k)));
    box.querySelectorAll(".dp-prow2").forEach(r => { const k = r.dataset.k; r.classList.toggle("is-first", C.first === k); r.classList.toggle("is-backup", C.backup === k); }); };
  const set = (ch, k) => { C[ch] = C[ch] === k ? null : k; const other = ch === "first" ? "backup" : "first"; if (C[ch] && C[other] === k) C[other] = null; paint(); };
  const cell = (c, x, bar) => (c ? h("a", { class: "dp-pv", href: c.src, target: "_blank", rel: "noopener", title: c.date ? `checked ${fmtDate(c.date) || c.date}` : null },
    bar && Number.isFinite(c.v) ? h("span", { class: "dp-pbar", "aria-hidden": "true" }, h("i", { style: `width:${Math.max(0, Math.min(100, (c.v - 50) * 2))}%` })) : null,
    h("b", {}, c.label, c.unit ? h("small", {}, ` ${c.unit}`) : null), c.scope ? h("small", { class: "dp-psc" }, c.scope) : null) : seeLink(x));
  box.append(h("div", { class: "dp-prow2 dp-phd", role: "row" }, ["Program", "Fee", "School score asked", "Your pick"].map(t => h("span", { role: "columnheader" }, t))));
  for (const x of ps) { const c = chipMap(x.uniId, x.program), k = key(x);
    box.append(h("div", { class: "dp-prow2", role: "row", "data-k": k },
      h("span", { class: "dp-pname2", role: "rowheader", title: x.program }, h("b", {}, progShort(x.program)), h("small", {}, uniShort(x.uniId))),
      h("span", { role: "cell", "data-h": "Fee" }, cell(c.fee, x, false), feeAll(c)),
      h("span", { role: "cell", "data-h": "School score asked" }, cell(c.school, x, true)),
      h("span", { class: "dp-chs", role: "cell" }, ["first", "backup"].map(ch => h("button", { type: "button", class: "dp-chb", "data-ch": ch, "data-k": k, "aria-pressed": "false", onclick: () => set(ch, k) }, ch === "first" ? "First choice" : "Backup"))))); }
  paint();
  const dates = dateTiles(ps);
  return h("div", { class: "dp-viz" }, box, dates ? [h("p", { class: "dp-vcap" }, "Application dates read"), dates] : null);
}
// the whole program's tuition, only when the fee is per credit and the credits were read too: the exact product, never rounded
function feeAll(c) {
  const f = c.fee, cr = c.credits; if (!f || f.per !== "credit" || !cr || !Number.isFinite(cr.n) || !Number.isFinite(f.v)) return null;
  const v = Math.round(f.v * cr.n * 100) / 100;
  return h("small", { class: "dp-psc" }, `AED ${v.toLocaleString("en-US")} for ${cr.n} credits`);
}
const VIZ = { missions: vizMissions, related: vizRelated, level: vizLevel, meet: vizMeet, programs: vizPrograms, gap: vizGap, strong: (v, p, w) => (w && w.brief ? null : vizStrong(v, true)), compare: vizCompare, decide: vizDecide };
function vizOf(w, p) { const f = w.viz && VIZ[w.viz.k]; if (!f) return factLine(w.fact); try { return f(w.viz, p, w); } catch (e) { console.warn("Tryversity depth, plan picture:", e); return factLine(w.fact); } }
const LANEK = ["l0", "l1", "l2"];
function planRender(el, p, o = {}) {
  if (!el || !p) return;
  const t = mark(el);
  const cnt = h("p", { class: "dp-count", "aria-live": "polite" }), fill = h("span", { class: "dp-pfill" });
  const lanes = arr(p.lanes).length ? p.lanes : [p.top || "Plan"];
  const first = () => { const i = p.weeks.findIndex((_, k) => !weekDone(p, k)); return i < 0 ? p.weeks.length - 1 : i; };
  if (D.open == null || D.open >= p.weeks.length) D.open = first();
  const card = h("div", { class: "dp-wopen", "aria-live": "polite" }), sel = h("p", { class: "dp-selname", "aria-hidden": "true" });
  const road = h("div", { class: "dp-road", role: "group", "aria-label": "12 week roadmap" });
  const paint = () => { const c = planCount(p); cnt.textContent = `${c.d}/${c.n} weeks`; cnt.setAttribute("aria-label", `${c.d} of ${c.n} weeks done`); fill.style.width = `${c.n ? Math.round(c.d / c.n * 100) : 0}%`;
    road.querySelectorAll(".dp-week").forEach(b => { const i = +b.dataset.w; b.dataset.st = weekDone(p, i) ? "done" : weekPart(p, i) ? "part" : ""; b.setAttribute("aria-pressed", String(i === D.open)); }); };
  const openWeek = i => { D.open = i; const w = p.weeks[i];
    const chk = h("p", { class: "dp-chk", hidden: !weekPart(p, i) }, ico("ask", "dp-i dp-ti"), w.check);
    put(sel, h("b", {}, `Week ${w.n}: `), w.label || w.title);
    put(card,
      h("div", { class: "dp-wmain" },
        h("h4", { class: "dp-wt", "aria-label": `Week ${w.n}: ${w.title}` }, h("span", { class: `dp-wico ${LANEK[Math.min(2, w.lane || 0)]}`, "aria-hidden": "true" }, ico(w.icon || "star", "dp-i")), h("span", {}, h("small", {}, `Week ${w.n}`), w.title)),
        h("ul", { class: "dp-acts" }, w.actions.map((a, j) => { const id = `dpw${i}a${j}`;
          return h("li", {}, h("input", { type: "checkbox", id, checked: D.ticks[`w${i}a${j}`] ? true : null, onchange: e => { if (e.currentTarget.checked) D.ticks[`w${i}a${j}`] = true; else delete D.ticks[`w${i}a${j}`]; paint(); chk.hidden = !weekPart(p, i); } }),
            h("label", { for: id }, h("span", {}, a.t), h("small", {}, String(a.time || "").replace(/^about\s+/, "")))); })),
        w.brief ? h("div", { class: "dp-brief" }, h("p", { class: "dp-vcap" }, ico("brief", "dp-i dp-ti"), "The brief"), h("p", { class: "dp-bt" }, w.brief.t), h("p", { class: "dp-bout" }, h("b", {}, "Hand in: "), w.brief.out)) : null,
        chk),
      vizOf(w, p));
    paint(); };
  const months = p.stages.map((st, m) => h("div", { class: "dp-mon", "data-m": m },
    h("p", { class: "dp-month", title: str(st.name, 24) }, h("b", {}, str(st.title, 24))),
    h("div", { class: "dp-mweeks" }, p.weeks.slice(m * 4, m * 4 + 4).map((w, k) => { const i = m * 4 + k;
      return h("button", { type: "button", class: `dp-week ${LANEK[Math.min(2, w.lane || 0)]}`, "data-w": i, "aria-label": `Week ${w.n}: ${w.label || w.title}`, title: `Week ${w.n}: ${w.title}`, onclick: () => openWeek(i) },
        h("span", { class: "dp-wi", "aria-hidden": "true" }, ico(w.icon || "star", "dp-i")), h("b", { class: "dp-wn" }, String(w.n)), h("span", { class: "dp-wl" }, w.label || w.title), ico("check", "dp-i dp-ndi")); }))));
  road.append(...months);
  el.hidden = false;
  put(el, h("h2", { id: "ppH" }, o.title || "Your plan"),
    h("div", { class: "dp-prog" }, cnt, h("span", { class: "dp-ptrack", "aria-hidden": "true" }, fill),
      h("span", { class: "dp-lkey" }, lanes.slice(0, 3).map((n, i) => h("span", {}, h("i", { class: LANEK[i] }), str(n, 40))))),
    road, sel, card,
    p.by === "ai" ? h("p", { class: "small mute" }, "Worded by Dalil (live AI) inside the same 12 weeks.") : null,
    o.note ? h("p", { class: "uni-note small mute" }, o.note) : null);
  openWeek(D.open);
  // the facts layer and the universities' fact files arrive later: then every week gets its fact and the open week is drawn again
  facts().then(T => { if (!T || !live(el, t)) return null; const ids = [...new Set(planProgs(p).map(x => x.uniId))];
    return Promise.all(ids.map(id => Promise.resolve(fx("load", id)).catch(() => false))).then(() => { if (!live(el, t)) return; enrich(p); warmChips(planProgs(p).map(x => ({ ...x, max: 3 }))); openWeek(D.open); }); })
    .catch(e => console.warn("Tryversity depth, plan facts:", e));
}
function planText(p) {
  if (!p) return [];
  const out = [];
  p.stages.forEach((st, m) => { out.push(`${st.name}, ${st.title}:`); p.weeks.slice(m * 4, m * 4 + 4).forEach((w, k) => { const i = m * 4 + k; out.push(`- Week ${w.n}, ${w.title}`); w.actions.forEach((a, j) => out.push(`  [${D.ticks[`w${i}a${j}`] ? "x" : " "}] ${a.t} (${a.time})`)); if (w.brief) out.push(`  Brief: ${w.brief.t} Hand in: ${w.brief.out}`); if (w.fact && w.fact.t) out.push(`  Fact: ${w.fact.t}${w.fact.src ? ` ${w.fact.src}` : ""}`); out.push(`  Checkpoint: ${w.check}`); }); });
  const ps = planProgs(p); if (ps.length) out.push("Programs:", ...ps.map(x => `- ${named(x)}${progUrl(x) ? ` ${progUrl(x)}` : ""}`));
  return out;
}

/* ===== 5. Compare real programs: one table (TryFacts.compare: table on desktop, cards on phone, never both), picks behind a tap =====
   rows = [{ key, u: uni, p: program, major }] */
const TYPE = { federal: "Public", local: "Public", private: "Private", branch: "Private" };
const cmpRows = rows => rows.slice().sort((a, b) => String(a.u.name || "").localeCompare(String(b.u.name || "")));
function compare(el, rows, o = {}) {
  if (!el) return;
  rows = arr(rows).filter(r => r && r.u && r.p);
  if (!rows.length) { el.hidden = true; put(el); return; }
  const t = mark(el);
  if (!D.picks || !D.picks.every(k => rows.some(r => r.key === k))) D.picks = rows.slice(0, Math.min(3, rows.length)).map(r => r.key);
  const box = h("div", { class: "dp-cmpout" }), warn = h("p", { class: "small dp-warn", "aria-live": "polite" });
  const draw = () => {
    const sel = cmpRows(rows.filter(r => D.picks.includes(r.key)));
    if (!sel.length) { put(box, h("p", { class: "small mute" }, "Tick up to three programs.")); return; }
    const T = TF();
    if (T && typeof T.compare === "function") { put(box); try { T.compare(box, sel.map(r => ({ uniId: r.u.id, program: r.p.name }))); return; } catch (e) { console.warn("Tryversity depth, compare:", e); } }
    put(box, fallbackCompare(sel));
  };
  const ask = arr(o.ask).slice(0, 8);
  el.hidden = false;
  put(el, 
    h("h3", { class: "dp-h" }, ico("compare", "dp-i dp-hi"), "Compare"),
    h("details", { class: "dp-pickd" }, h("summary", {}, `Change (${rows.length})`),
      h("ul", { class: "dp-picks" }, rows.map(r => { const id = "dpc-" + r.key.replace(/[^a-z0-9]+/gi, "-");
        return h("li", {}, h("input", { type: "checkbox", id, checked: D.picks.includes(r.key) ? true : null, onchange: e => {
          if (e.currentTarget.checked) { if (D.picks.length >= 3) { e.currentTarget.checked = false; warn.textContent = "Three at a time. Untick one first."; return; } D.picks.push(r.key); }
          else D.picks = D.picks.filter(k => k !== r.key);
          warn.textContent = ""; draw(); } }),
          h("label", { for: id }, h("b", {}, r.major), h("span", {}, `${r.p.name}, ${r.u.short || r.u.name}`))); })), warn),
    box,
    ask.length ? h("div", { class: "dp-takeq" }, h("button", { type: "button", class: "btn small dp-copy", onclick: () => copyText(`Questions to take to an open day:\n${ask.map((q, i) => `${i + 1}. ${q}`).join("\n")}`, "Questions copied.") }, ico("copy", "dp-i"), "Copy questions")) : null);
  draw();
  if (!TF()) facts().then(T => { if (T && live(el, t)) draw(); });
}
function fallbackCompare(sel) { // no facts layer: one grid from TRY_UAE only, the same element on desktop and phone
  const v = (x, f) => { const r = f(x); return r == null || r === "" ? h("a", { class: "dp-miss", href: x.p.url || x.u.url || "#", target: "_blank", rel: "noopener" }, "Official page") : r; };
  const R = [["Where", x => x.u.emirate || null], ["Type", x => TYPE[x.u.type] || null], ["Credits", x => (Number.isFinite(x.p.credits) ? String(x.p.credits) : null)], ["Years", x => (Number.isFinite(x.p.years) ? String(x.p.years) : null)]];
  return h("div", { class: "dp-cgrid", style: `--n:${sel.length}`, role: "table", "aria-label": "Programs side by side, in order of university name" },
    h("span", { class: "dp-cgh", role: "columnheader" }), sel.map(x => h("b", { class: "dp-cgh", role: "columnheader", title: x.p.name }, x.u.short || x.u.name)),
    R.map(([lab, f]) => [h("span", { class: "dp-cgl", role: "rowheader" }, lab), sel.map(x => h("span", { class: "dp-cgv", role: "cell" }, v(x, f)))]));
}
function compareRows(rows) { return cmpRows(arr(rows).filter(r => D.picks && D.picks.includes(r.key))); }

/* ===== 6. The printed report: three lines on top, levels from levelOf() only, three real programs with chips, at most 3 pages =====
   r = { majors: [{ id, name, spark, skill, energy, quad }], plan, rows, ask: [], parents, note, credits: [] } */
const RCOLS = [["fee", "Fee"], ["school", "School grade"], ["english", "English"], ["credits", "Credits"]]; // the same four for every program
const SEMS = new Map(); // first semester per program, kept for this tab so a report drawn again has it at once
function semOf(pp) { const k = `${pp.uniId}|${pp.program}`; if (!SEMS.has(k)) SEMS.set(k, facts().then(T => semData(T, pp)).catch(() => null)); return SEMS.get(k); }
function report(r) {
  let el = document.getElementById("dReport");
  if (!el) { el = h("section", { id: "dReport", class: "dp-report", "aria-hidden": "true" }); document.body.append(el); }
  const t0 = mark(el);
  const M = arr(r.majors), top = M[0] || null;
  const lvTxt = id => { const L = levelOf(id); if (!L) return "Real task not judged yet."; const a = LV[L.you], b = LV[L.coach];
    return L.you === L.coach ? `Real task: ${a}, and the Coach agreed.` : `Real task: you said ${a}, the Coach said ${b}.`; };
  const t = top ? tally(top.id) : null;
  const signs = !top ? "Try a major first." : !t || !t.answered ? "Not swiped yet." : t.notMe ? `${t.notMe} of ${t.notN} swiped "That is me".` : "No warning signs picked.";
  const progs = r.plan ? planProgs(r.plan) : arr(r.rows).slice(0, 3).map(x => ({ uniId: x.u.id, program: x.p.name }));
  const n100 = v => Math.max(0, Math.min(100, Math.round(Number(v) || 0)));
  // skill null = no mission of this major done yet: no score and no bar, only "skill after a mission (n of 4)"
  const hasSkill = m => m.skill != null && Number.isFinite(Number(m.skill));
  const misTxt = m => `skill after a mission (${Number.isFinite(m.missions) ? m.missions : 0} of ${Number.isFinite(m.missionsN) && m.missionsN ? m.missionsN : 4})`;
  const skillTxt = m => (hasSkill(m) ? `skill ${n100(m.skill)} of 100` : misTxt(m));
  const bar = (v, k) => h("span", { class: `dpr-bv ${k}` }, h("span", { class: "dpr-bar", "aria-hidden": "true" }, h("span", { style: `width:${n100(v)}%` })), h("b", {}, String(n100(v))));
  const noBar = (m, k) => h("span", { class: `dpr-bv ${k} dpr-none` }, h("small", {}, misTxt(m)));
  const cell = (x, key) => { const c = chipMap(x.uniId, x.program)[key]; if (!c) { const u = progUrlOf(x.uniId, x.program); return h("td", { class: "dpr-miss" }, u ? h("a", { href: u }, SEE) : SEE); }
    return h("td", {}, h("b", {}, c.label + (c.unit ? ` ${c.unit}` : "")), c.scope ? h("small", {}, c.scope) : null); };
  const mkTable = () => progs.length ? h("table", { class: "dpr-t dpr-pt" }, h("thead", {}, h("tr", {}, h("th", {}, "Program"), RCOLS.map(([, l]) => h("th", {}, l)))),
    h("tbody", {}, progs.map(x => h("tr", {}, h("th", { scope: "row", title: x.program }, h("b", {}, progShort(x.program)), h("small", {}, uniShort(x.uniId))), RCOLS.map(([k]) => cell(x, k)))))) : null;
  const table = mkTable();
  const pp = top ? planFor(top.id, progs.find(x => hasPlan(x.uniId, x.program)) || roomProgram(top.id)) : null;
  const planSlot = pp ? h("section", { class: "dpr-sec dpr-plan2" }) : null;
  put(el,
    h("header", { class: "dpr-head" }, h("h1", {}, "My Tryversity report")),
    h("ol", { class: "dpr-top" },
      h("li", {}, h("b", {}, "Best fit: "), top ? `${top.name}. Spark ${n100(top.spark)} of 100, ${skillTxt(top)}. ${lvTxt(top.id)}` : "Try a major first."),
      h("li", {}, h("b", {}, "Warning signs: "), signs)),
    table ? h("section", { class: "dpr-sec" }, h("h2", {}, "Programs"), table) : null,
    M.length ? h("section", { class: "dpr-sec" }, h("h2", {}, "Majors tried"),
      h("div", { class: "dpr-bars", role: "img", "aria-label": M.map(m => `${m.name}: spark ${n100(m.spark)} of 100, ${skillTxt(m)}`).join("; ") },
        h("p", { class: "dpr-key" }, h("i", { class: "dpr-k1" }), "Spark ", h("i", { class: "dpr-k2" }), "Skill", h("span", { class: "dpr-of" }, "out of 100")),
        M.slice(0, 6).map(m => h("div", { class: "dpr-row" }, h("span", {}, m.name), h("span", { class: "dpr-two" }, bar(m.spark, "dpr-s"), hasSkill(m) ? bar(m.skill, "dpr-k") : noBar(m, "dpr-k")))),
        h("div", { class: "dpr-row dpr-scale", "aria-hidden": "true" }, h("span", {}), h("span", { class: "dpr-ticks" }, h("i", {}, "0"), h("i", {}, "50"), h("i", {}, "100"))))) : null,
    planSlot,
    r.plan ? h("section", { class: "dpr-sec" }, h("h2", {}, "My plan"),
      h("ol", { class: "dpr-plan" }, r.plan.stages.map((st, m) => h("li", {}, h("b", {}, `${str(st.title, 24)}: `), joinTitles(r.plan.weeks.slice(m * 4, m * 4 + 4).map(w => w.title)), ".")))) : null,
    h("footer", { class: "dpr-foot" }, r.note ? h("p", {}, factsDated(r.note)) : null));
  // the real study plan of the best fit: where its credits go and its first semester, as on the screens
  if (planSlot) Promise.all([planData(pp), semOf(pp)]).then(([P, S]) => { if (!live(el, t0) || (!P && !S)) { if (live(el, t0)) planSlot.remove(); return; }
    put(planSlot, h("h2", {}, `Real study plan: ${progShort(pp.program)}, ${uniShort(pp.uniId)}`),
      P ? planBar(P) : null,
      S ? h("div", { class: "dpr-sem" }, h("p", { class: "dpr-semh" }, h("b", {}, S.part || "First semester"), S.cr ? ` ${S.cr} credits` : ""),
        h("ol", { class: "dpr-semc" }, S.courses.map(c => h("li", {}, h("span", {}, c.t), h("b", {}, c.cr ? `${c.cr} cr` : ""))))) : null,
      !P && S ? h("p", { class: "small" }, "From the official study plan: ", S.src) : null); });
  // the per-university fact files load on demand: the four columns are filled again once they are in
  if (table) Promise.all(progs.map(x => Promise.resolve(fx("load", x.uniId)).catch(() => false))).then(() => { if (live(el, t0) && table.isConnected) table.replaceWith(mkTable()); });
  return el;
}

// the footer names the date the facts were checked: the facts file's own date, never the program list's
const builtOn = () => { const c = fx("coverage"); return fmtDate(c && c.built); };
function factsDated(note) {
  const c = fx("coverage"), d = (c && c.built) || ""; // through TryFacts only
  const nice = fmtDate(d); if (!nice) return note;
  return /checked on \S+?(?=\.?$|\.\s)/.test(note) ? note.replace(/checked on \S+?(?=\.?$|\.\s)/, `checked on ${nice}`) : `${note} Facts checked on ${nice}.`;
}
// "Taste Law", "Taste Art" -> "Taste Law, Art": week titles that start alike are said once
function joinTitles(list) {
  const out = [];
  for (const t of list) { const last = out[out.length - 1], w = t.split(" ");
    if (last && last.head && w.length > last.head.length && last.head.every((x, i) => x === w[i])) { last.rest.push(w.slice(last.head.length).join(" ")); continue; }
    const head = w.length > 1 ? w.slice(0, w[0] === "Aim" ? 3 : 1) : null; out.push({ head, rest: [head ? w.slice(head.length).join(" ") : t], t }); }
  return out.map(o => (o.rest.length > 1 ? `${o.head.join(" ")} ${o.rest.join(", ")}` : o.t)).join("; ");
}

/* ===== 7. The UAE at a glance: TryFacts.glance (counted from the real data); without it a small count of TRY_UAE ===== */
// "The UAE at a glance" stays short: at most 60 words. The second lists and the Dubai-only block go, then the longest list shrinks.
const GL_MAX = 60;
function glanceText(el) { let s = ""; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) if (!n.parentElement.closest("title, desc")) s += " " + n.nodeValue; return s; }
function glanceWords(el) { return (glanceText(el).replace(/([a-z])([A-Z0-9])/g, "$1 $2").replace(/(\d)([A-Za-z])/g, "$1 $2").match(/[A-Za-z0-9][A-Za-z0-9'.,-]*/g) || []).length; }
function glanceTrim(el) {
  if (!el || !el.isConnected) return;
  for (const s of [".tf-em", ".tf-dubai", ".tf-one"]) el.querySelectorAll(s).forEach(x => x.remove());
  const ol = el.querySelector(".tf-top ol");
  while (ol && ol.children.length > 5 && glanceWords(el) > GL_MAX) ol.lastElementChild.remove();
  if (glanceWords(el) > GL_MAX) el.querySelectorAll(".tf-cityl").forEach(x => x.remove()); // "city in Abu Dhabi" lines
  while (ol && ol.children.length > 3 && glanceWords(el) > GL_MAX) ol.lastElementChild.remove();
  const labs = [...el.querySelectorAll(".tf-lab text")];
  for (let i = labs.length - 1; i >= 0 && glanceWords(el) > GL_MAX; i--) { const p = labs[i].previousElementSibling; if (p && p.tagName.toLowerCase() === "line") p.remove(); labs[i].remove(); } // smallest cities last
}
function glance(el, o = {}) {
  if (!el) return false;
  const U = window.TRY_UAE;
  if (!U || !Array.isArray(U.unis) || !U.unis.length) { put(el, h("p", { class: "small mute", role: "status" }, "Loading the university data…")); return false; }
  const t = mark(el);
  const T = TF();
  if (T && typeof T.glance === "function") { try { put(el); Promise.resolve(T.glance(el, o)).then(() => glanceTrim(el), () => {}); return true; } catch (e) { console.warn("Tryversity depth, glance:", e); } }
  const names = o.names || {}, per = {};
  let progs = 0; for (const u of U.unis) for (const c of arr(u.colleges)) for (const p of arr(c.programs)) { progs++; if (p && p.tryId) per[p.tryId] = (per[p.tryId] || 0) + 1; }
  const em = new Set(U.unis.map(u => u.emirate).filter(Boolean)).size;
  const top = Object.entries(per).filter(([id]) => names[id]).sort((a, b) => b[1] - a[1] || names[a[0]].localeCompare(names[b[0]])).slice(0, 5), max = Math.max(1, ...top.map(x => x[1]));
  put(el, 
    h("div", { class: "dp-gnums" }, [[em, "emirates"], [U.unis.length, "universities"], [progs, "programs"]].map(([n, w]) => h("p", { class: "dp-gnum" }, h("b", {}, String(n)), ` ${w}`))),
    h("ul", { class: "dp-gbars" }, top.map(([id, n]) => h("li", { class: "dp-gbar" }, h("button", { type: "button", class: "dp-glab dp-gbtn", "data-id": id, "aria-label": `${names[id]}: ${plural(n, "program")}. Show on the map`, onclick: () => call(host.light, [id], names[id]) }, names[id]),
      h("span", { class: "dp-gtrack", "aria-hidden": "true" }, h("span", { class: "dp-gfill", style: `width:${Math.max(3, n / max * 100)}%` })), h("b", { class: "dp-gn" }, String(n))))));
  if (BASE && !FX.p) facts().then(T2 => { if (T2 && live(el, t) && typeof T2.glance === "function") glance(el, o); });
  return true;
}

/* ===== shared parts for other screens (spec 4b): fact chips and the real study plan, through TryFacts ===== */
function factStrip(el, o) { if (!el) return Promise.resolve(false); return facts().then(T => { if (!T || typeof T.chips !== "function") return false; T.chips(el, o || {}); return true; }).catch(() => false); }
function studyPlan(el, o) { if (!el) return Promise.resolve(false); return facts().then(T => (T && typeof T.plan === "function" ? T.plan(el, o || {}) : false)).then(Boolean).catch(() => false); }

/* ===== v7 years hook: loads years/<faculty>.js, years.js and years.css on demand; a major with no years data shows no way in. ===== */
const YRS = { files: {}, cur: null };
function yearsFile(src, css) {
  if (YRS.files[src]) return YRS.files[src];
  return (YRS.files[src] = new Promise(res => {
    if (css) { document.head.append(h("link", { rel: "stylesheet", href: src })); return res(true); }
    const s = document.createElement("script"); s.src = src; s.async = true;
    s.onload = () => res(true); s.onerror = () => { delete YRS.files[src]; s.remove(); res(false); };
    document.head.append(s);
  }));
}
function yearsWay(id, el) {
  const old = document.getElementById("dYearsWrap"); YRS.cur = id;
  const m = arr(window.TRY_MAJORS && window.TRY_MAJORS.majors).find(x => x && x.id === id), fac = m && m.faculty;
  if (!fac || !/^[a-z]+$/.test(fac) || !BASE) { if (old) old.remove(); return; }
  if (old && old.dataset.m !== id) old.remove();
  // years-index.js (built by dev/build-years.mjs) says which majors have a years walk; a page without it asks for the file as before
  const idx = window.TRY_YEARS_INDEX, listed = !idx || !!(Array.isArray(idx[fac]) && idx[fac].includes(id));
  if (!listed) {
    // no years walk written for this major yet: one plain line, and no request for a file that does not exist
    if (old && old.dataset.m === id) return;
    const room = document.querySelector("#room .roombar");
    const wrap = h("div", { class: "dp-yearswrap dp-yearssoon" }, h("p", { class: "dp-yearssoon-t" }, "The full years of this major are being written."));
    wrap.id = "dYearsWrap"; wrap.dataset.m = id;
    if (room) room.after(wrap); else if (el && el.parentNode) el.before(wrap);
    return;
  }
  yearsFile(`${BASE}years/${fac}.js?v=10`).then(ok => {
    const Y = ok && window.TRY_YEARS && window.TRY_YEARS[id];
    if (YRS.cur !== id || !Y || !Array.isArray(Y.years) || !Y.years.length) return;
    return Promise.all([yearsFile(`${BASE}years.css?v=10`, true), yearsFile(`${BASE}years.js?v=10`)]).then(([, js]) => {
      const was = document.getElementById("dYearsWrap"); if (YRS.cur !== id || !js || !window.TryYears || (was && was.dataset.m === id)) return;
      const n = Number(Y.length) || Y.years.length, room = document.querySelector("#room .roombar");
      const b = h("button", { type: "button", class: "btn primary dp-yearsway", id: "dYearsWay", "data-m": id, "aria-haspopup": "dialog" }, ico("road"), `Walk all ${n} years`);
      b.addEventListener("click", () => {
        const host0 = h("div", { id: "dYearsHost" }); document.body.append(host0);
        const opened = window.TryYears.mount(host0, id, { onClose: () => { host0.remove(); document.documentElement.classList.remove("dp-yearsopen"); if (b.isConnected) b.focus({ preventScroll: true }); },
          onAnother: () => { if (window.TryNav && typeof window.TryNav.go === "function") window.TryNav.go("majors"); else { const home = document.querySelector('[data-act="home"]'); if (home) home.click(); } } });
        if (opened) document.documentElement.classList.add("dp-yearsopen"); else host0.remove();
      });
      const wrap = h("div", { class: "dp-yearswrap" }, b);
      wrap.id = "dYearsWrap"; wrap.dataset.m = id; if (was) was.remove();
      if (room) room.after(wrap); else if (el && el.parentNode) el.before(wrap); else return;
    });
  });
}
function state() { return JSON.parse(JSON.stringify({ checks: D.checks, judge: D.judge, ticks: D.ticks, picks: D.picks })); }
function reset() { D.checks = {}; D.judge = {}; D.ticks = {}; D.picks = null; D.open = null; D.choice = null; const r = document.getElementById("dReport"); if (r) r.remove(); document.documentElement.classList.remove("dp-printing"); }

window.TryDepth = { version: 7, host, load, guide, week, real, judge, tally, weakestOf, levelOf, plan, planMerge, planRender, planText, planCount, compare, compareRows, report, glance,
  factStrip, studyPlan, facts, state, reset, LV, rubricOk };
})();
