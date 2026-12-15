/* Tryversity v7: walk all the years of a major. Plain script, no modules, no AI, no network of its own.
   Data: window.TRY_YEARS[majorId] (work6/years/<faculty>.js, loaded by depth.js). Real courses only through window.TryFacts and the
   official plan files it loads (uae/plans/<uniId>.js); a course is never invented. Memory only: nothing is stored, a reload forgets it.
   window.TryYears = { mount(el, majorId, opts), unmount(), fit(majorId), has(majorId) } */
(() => {
"use strict";
if (window.TryYears) return;

const KINDS = {
  core: { label: "Core", long: "a core subject of the major" },
  math: { label: "Math", long: "a math subject" },
  lab: { label: "Lab", long: "a lab subject" },
  practice: { label: "Practice", long: "practice: clinic, studio, field or internship" },
  project: { label: "Project", long: "a project" },
  general: { label: "University", long: "a university requirement" },
  choice: { label: "Your choice", long: "a subject you choose" },
};
const ROWS = [["what", "What it is", "ask"], ["doing", "What you do in a normal week", "clock"], ["hard", "The hard part", "alert"], ["likeIf", "You would like it if", "heart"], ["job", "Where it shows up in the job", "brief"]];
const CHIP = { what: "What it is", doing: "A normal week", hard: "The hard part", likeIf: "You'd like it if", job: "In the job" };
const ICON = {
  ask: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.5M12 16.8v.3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  alert: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.2v.3"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.5a4.5 4.5 0 0 1 7.5 2.5c0 5.4-7.5 10-7.5 10z"/>',
  brief: '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M9 7.5V5.5h6v2M3.5 12.5h17"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="M7 7l10 10M17 7 7 17"/>', tilde: '<path d="M5 13c2-3 4-3 7 0s5 3 7 0"/>',
  back: '<path d="M14.5 6 8.5 12l6 6"/>', next: '<path d="M9.5 6l6 6-6 6"/>', eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  bolt: '<path d="M13 3 5.5 13.5H12L11 21l7.5-10.5H12z"/>', grad: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.5c3 2.2 8 2.2 11 0v-4.5M21.5 9.5v5"/>',
  uni: '<path d="M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>', map: '<path d="M3.5 6.5 9 4l6 2.5 5.5-2.5v13.5L15 20l-6-2.5-5.5 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
};
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WORD = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const num = n => (n >= 0 && n < WORD.length ? WORD[n] : String(n));

/* ----- helpers ----- */
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v; else if (k === "text") el.textContent = v; else if (k.startsWith("on")) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v === true ? "" : String(v));
  }
  for (const k of kids.flat(9)) if (k != null && k !== false) el.append(k.nodeType ? k : document.createTextNode(String(k)));
  return el;
}
function ico(k, cls = "ty-i") { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false"); s.setAttribute("class", cls); s.innerHTML = ICON[k] || ICON.bolt; return s; }
const str = (v, n = 400) => (typeof v === "string" && v.trim() ? v.trim().replace(/\s+/g, " ").slice(0, n) : "");
const arr = v => (Array.isArray(v) ? v : []);
const put = (el, ...k) => el.replaceChildren(...k.flat(9).filter(x => x != null && x !== false));
const call = (fn, ...a) => { try { return typeof fn === "function" ? fn(...a) : undefined; } catch (e) { console.warn("Tryversity years:", e); return undefined; } };
const day = iso => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ""); return m ? `${+m[3]} ${MON[+m[2] - 1]} ${m[1]}` : ""; };
const safeUrl = u => (/^https?:\/\//i.test(String(u || "")) ? String(u) : "");
const reduced = () => { try { const m = document.documentElement.dataset.motion; if (m) return m !== "full"; return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; } };

/* ----- data ----- */
function data(id) {
  const Y = window.TRY_YEARS && window.TRY_YEARS[id];
  if (!Y || typeof Y !== "object" || Y.v !== 1 || !arr(Y.years).length) return null;
  const years = arr(Y.years).filter(y => y && typeof y === "object").map((y, i) => ({
    n: Number(y.n) || i + 1, title: str(y.title, 40) || `Year ${i + 1}`, feel: str(y.feel), secret: str(y.secret), next: str(y.next),
    subjects: arr(y.subjects).filter(s => s && str(s.name)).map((s, j) => ({
      id: str(s.id, 60) || `y${i + 1}-${j}`, name: str(s.name, 80), kind: KINDS[s.kind] ? s.kind : "core",
      what: str(s.what), doing: str(s.doing), hard: str(s.hard), likeIf: str(s.likeIf), job: str(s.job),
      match: arr(s.match).map(m => str(m, 40).toLowerCase()).filter(Boolean),
      taste: s.taste && str(s.taste.q) && arr(s.taste.options).length === 3 ? { q: str(s.taste.q), options: s.taste.options.map(o => str(o, 120)), answer: Number(s.taste.answer) | 0, why: str(s.taste.why) } : null,
    })),
    checks: arr(y.checks).filter(c => c && str(c.q) && arr(c.options).length === 3).map(c => ({ q: str(c.q), options: c.options.map(o => ({ t: str(o && o.t, 120), fit: Math.max(-1, Math.min(1, Number(o && o.fit) | 0)), says: str(o && o.says) })) })),
  }));
  const name = (() => { const M = window.TRY_MAJORS; const m = M && arr(M.majors).find(x => x && x.id === id); return m ? m.name : id; })();
  return { id, name, length: Number(Y.length) || years.length, basis: Y.basis === "plans" ? "plans" : "typical", arc: str(Y.arc), years };
}
const MEM = new Map(); // majorId -> what the student tapped (this tab only)
function mem(id) { if (!MEM.has(id)) MEM.set(id, { taste: {}, checks: {}, cur: {}, secret: {}, plan: null, seen: {} }); return MEM.get(id); }

function fit(id) {
  const D = data(id); if (!D) return null;
  const M = mem(id), out = { major: id, name: D.name, length: D.length, years: [], checks: 0, answered: 0, yes: 0, maybe: 0, no: 0, tastes: 0, tried: 0, right: 0, noMoments: [], stored: false };
  D.years.forEach((y, yi) => {
    const row = { n: y.n, title: y.title, dots: [] };
    y.checks.forEach((c, ci) => {
      out.checks++;
      const a = M.checks[`${yi}-${ci}`];
      if (a == null) { row.dots.push(null); return; }
      const f = c.options[a].fit; row.dots.push(f); out.answered++;
      if (f === 1) out.yes++; else if (f === 0) out.maybe++; else { out.no++; out.noMoments.push({ year: y.n, q: c.q, said: c.options[a].t }); }
    });
    y.subjects.forEach(s => { if (!s.taste) return; out.tastes++; const a = M.taste[s.id]; if (a != null) { out.tried++; if (a === s.taste.answer) out.right++; } });
    out.years.push(row);
  });
  out.toward = out.yes; out.unsure = out.maybe; out.away = out.no; out.awayMoments = out.noMoments;
  out.sentence = `You felt pulled toward ${out.yes} of the ${out.checks} real moments of this degree` + (out.answered < out.checks ? ` (${out.answered} answered so far).` : ".");
  return out;
}

/* ----- real courses: the official plans, read through TryFacts ----- */
function programsWithPlan(id) {
  const U = window.TRY_UAE, T = window.TryFacts, out = [];
  if (!U || !T || typeof T.uni !== "function") return out;
  for (const u of arr(U.unis)) for (const c of arr(u.colleges)) for (const p of arr(c.programs)) {
    if (!p || p.tryId !== id) continue;
    let ok = false; try { const I = T.uni(u.id); ok = !!(I && I.programs && I.programs[p.name] && I.programs[p.name].plan); } catch (_) { ok = false; }
    if (ok) out.push({ uniId: u.id, program: p.name, label: label(u, p.name) });
  }
  return out.sort((a, b) => a.label.localeCompare(b.label));
}
function label(u, name) {
  const T = window.TryFacts; let un = u.name, pn = name;
  try { const l = T.uniLabel(u.id); if (typeof l === "string" && l) un = l; } catch (_) { /* full name */ }
  try { const l = T.progLabel(name); if (l && str(l.title)) pn = str(l.title, 120); } catch (_) { /* full name */ }
  return `${un}: ${pn}`;
}
const PLANS = new Map();
function loadPlan(uniId, program) { // TryFacts loads the official plan file; the plan is then read as the file gives it
  const k = `${uniId}|${program}`;
  if (!PLANS.has(k)) {
    const T = window.TryFacts;
    const p = !T || typeof T.plan !== "function" ? Promise.resolve(null)
      : Promise.resolve(call(() => T.plan(document.createElement("div"), { uniId, program }))).then(ok => {
        const P = ok && window.TRY_UAE_PLANS && window.TRY_UAE_PLANS[uniId] && window.TRY_UAE_PLANS[uniId].plans && window.TRY_UAE_PLANS[uniId].plans[program];
        return P && safeUrl(P.src) && arr(P.parts).length ? P : null;
      }, () => null);
    PLANS.set(k, p);
  }
  return PLANS.get(k);
}
function yearOf(name) { // the same reading as dev/years-context.mjs: "Year 2", "Second Year", "Semester 3", "Level 4"
  const m = /\bYear\s*(\d+|VI|IV|V|I{1,3})\b/i.exec(name) || /\b(First|Second|Third|Fourth|Fifth|Sixth)\s+Year\b/i.exec(name);
  if (m) { const k = String(m[1]).toLowerCase(); return { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6 }[k] || +m[1]; }
  const s = /\b(?:Semester|Term|Level)\s*(\d+)\b/i.exec(name);
  return s ? Math.ceil(+s[1] / 2) : null;
}
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const RX = new Map();
function hits(title, words) {
  const t = String(title || "").toLowerCase();
  return words.some(w => { if (!RX.has(w)) RX.set(w, new RegExp(`(^|[^a-z])${esc(w)}`)); return RX.get(w).test(t); });
}
function courses(P) { const out = []; arr(P && P.parts).forEach(pt => arr(pt.courses).forEach(c => { if (c && str(c.t)) out.push({ c: str(c.c, 30), t: str(c.t, 160), cr: c.cr, part: str(pt.name, 120), year: yearOf(String(pt.name || "")) }); })); return out; }

/* ----- the screen ----- */
let V = null; // the mounted screen: { el, id, D, opts, view, card, plan, planP }

function mount(el, majorId, opts = {}) {
  if (!el) return false;
  unmount();
  const D = data(majorId); if (!D) return false;
  const M = mem(majorId);
  V = { el, id: majorId, D, M, opts, view: M.view || { y: 0 }, card: null, plan: null, progs: [] };
  el.classList.add("ty-host");
  const root = h("div", { class: "ty", role: "dialog", "aria-modal": "true", "aria-labelledby": "tyTitle" });
  V.root = root;
  root.addEventListener("keydown", onKey);
  put(el, root);
  draw();
  const t = root.querySelector("#tyTitle"); if (t) t.focus({ preventScroll: true });
  // the real plans: only when the facts layer can say which programs have one
  const T = window.TryFacts;
  if (T && typeof T.ready === "function") Promise.resolve(call(() => T.ready())).then(() => {
    if (!V || V.id !== majorId) return;
    V.progs = programsWithPlan(majorId);
    // the first official plan of the major is on from the start; the student can switch to the typical degree
    if (V.progs.length) { if (!M.planPicked) M.plan = V.progs[0]; drawChooser(); if (M.plan) choose(M.plan); }
  }, () => {});
  return true;
}
function unmount() {
  if (!V) return;
  const { el, opts } = V; V = null;
  el.replaceChildren(); el.classList.remove("ty-host");
  call(opts.onClose);
}
function onKey(e) {
  if (e.key === "Escape") { e.preventDefault(); if (V && V.card) closeCard(); else unmount(); return; }
  if (e.key === "Tab" && V) { // keep focus inside the screen
    const box = V.card ? V.root.querySelector(".ty-card") : V.root;
    const f = [...box.querySelectorAll("button:not([disabled]), a[href], select, [tabindex='0']")].filter(x => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
}

function draw() {
  const { D, M } = V;
  const rail = h("ol", { class: "ty-rail", "aria-label": "The years" });
  D.years.forEach((y, i) => {
    const done = yearDone(i), here = V.view.y === i && !V.view.fit;
    rail.append(h("li", { class: `ty-stop${here ? " is-here" : ""}${done ? " is-done" : ""}` },
      h("button", { type: "button", class: "ty-stopb", "aria-current": here ? "step" : null, onclick: () => go({ y: i }) },
        h("span", { class: "ty-stopn", "aria-hidden": "true" }, done ? ico("check", "ty-i ty-ck") : String(y.n)),
        h("span", { class: "ty-stopt" }, h("span", { class: "sr" }, `Year ${y.n}: `), h("b", { class: "ty-yl", "aria-hidden": "true" }, `Year ${y.n}`), h("span", {}, y.title), done ? h("span", { class: "sr" }, ", done") : null))));
  });
  const fitHere = !!V.view.fit;
  rail.append(h("li", { class: `ty-stop ty-stopfit${fitHere ? " is-here" : ""}` },
    h("button", { type: "button", class: "ty-stopb", "aria-current": fitHere ? "step" : null, onclick: () => go({ fit: true }) },
      h("span", { class: "ty-stopn", "aria-hidden": "true" }, ico("grad", "ty-i")), h("span", { class: "ty-stopt" }, h("b", { class: "ty-yl" }, "Your fit"), h("span", {}, "The picture")))));
  const head = h("header", { class: "ty-head" },
    h("button", { type: "button", class: "ty-close", onclick: unmount, "aria-label": "Back to the room" }, ico("back"), h("span", { class: "ty-closet" }, "Room")),
    h("div", { class: "ty-ht" }, h("h2", { id: "tyTitle", tabindex: "-1" }, `${D.name}: all ${num(D.length)} years`),
      D.arc ? h("p", { class: "ty-arc" }, D.arc) : null),
    h("p", { class: "ty-mem" }, "Kept in memory only. A reload forgets it."));
  V.chooser = h("div", { class: "ty-chooser", hidden: true });
  V.body = h("div", { class: "ty-body", "aria-live": "off" });
  V.cardHost = h("div", { class: "ty-cardhost", hidden: true });
  put(V.root, h("div", { class: "ty-frame" }, head, h("nav", { class: "ty-railw", "aria-label": "Years of the degree" }, rail), V.chooser, V.body), V.cardHost);
  if (V.progs.length) drawChooser();
  if (V.view.fit) drawFit(); else drawYear(V.view.y);
  const here = rail.querySelector(".is-here"); if (here && here.scrollIntoView) here.scrollIntoView({ block: "nearest", inline: "center", behavior: "auto" });
}
function go(view) { V.view = view; V.M.view = view; V.card = null; draw(); const t = V.body.querySelector("h3"); if (t) t.focus({ preventScroll: true }); V.body.scrollIntoView && V.root.querySelector(".ty-frame").scrollTo({ top: 0 }); }
function yearDone(i) { const y = V.D.years[i]; return y.checks.length > 0 && y.checks.every((_, ci) => V.M.checks[`${i}-${ci}`] != null); }

function legend(subs) {
  const ks = Object.keys(KINDS).filter(k => subs.some(s => s.kind === k));
  return h("ul", { class: "ty-legend", "aria-label": "Colours of the subjects" }, ks.map(k => h("li", { class: `ty-k-${k}` }, h("i", { "aria-hidden": "true" }), KINDS[k].label)));
}
function tileState(s) { const a = V.M.taste[s.id]; return a == null || !s.taste ? null : a === s.taste.answer ? "right" : "wrong"; }
function drawYear(i) {
  const y = V.D.years[i], M = V.M; M.seen[i] = true;
  const tiles = h("ul", { class: "ty-tiles" }, y.subjects.map(s => {
    const st = tileState(s);
    return h("li", {}, h("button", { type: "button", class: `ty-tile ty-k-${s.kind}${st ? " is-" + st : ""}`, "data-s": s.id, "aria-haspopup": "dialog",
      "aria-label": `${s.name}, ${KINDS[s.kind].long}${st ? `, taste tried: ${st}` : ""}`, onclick: () => openCard(i, s.id) },
      h("span", { class: "ty-tk" }, KINDS[s.kind].label), h("span", { class: "ty-tn" }, s.name),
      st ? h("span", { class: "ty-tst", "aria-hidden": "true" }, ico(st === "right" ? "check" : "x", "ty-i")) : h("span", { class: "ty-tst ty-tgo", "aria-hidden": "true" }, ico("bolt", "ty-i"))));
  }));
  const tried = y.subjects.filter(s => M.taste[s.id] != null).length;
  const parts = [
    h("div", { class: "ty-yh" }, h("h3", { tabindex: "-1" }, h("span", { class: "ty-yn" }, `Year ${y.n} of ${V.D.years.length}`), y.title),
      y.feel ? h("p", { class: "ty-feel" }, y.feel) : null),
    h("div", { class: "ty-subh" }, h("h4", {}, "The subjects"), h("span", { class: "ty-count" }, `${tried} of ${y.subjects.length} tasted`)),
    legend(y.subjects), tiles,
    h("p", { class: "ty-hint" }, "Tap a subject: a one minute taste first, then what it is and where it leads."),
    weekStrip(i),
    V.plan ? alsoBlock(i) : null,
    secretBlock(i), checksBlock(i), nextBlock(i),
  ];
  put(V.body, h("section", { class: "ty-year", "aria-label": `Year ${y.n}` }, parts));
}
/* an example week of this year: this year's subjects in plain names, spread over five days (the days are an example, the screen says so).
   Practice (clinic, studio, field) takes whole days; other subjects come twice a week, university requirements once; at most three a day. */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"], DAYL = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday" };
function weekLay(subs) {
  const days = DAYS.map(() => []), prac = subs.filter(s => s.kind === "practice"), rest = subs.filter(s => s.kind !== "practice");
  const pd = prac.length ? (prac.length > 1 || rest.length <= 4 ? [1, 3] : [3]) : [];
  pd.forEach((d, k) => days[d].push({ s: prac[k % prac.length], full: true }));
  const free = [0, 1, 2, 3, 4].filter(d => !pd.includes(d));
  let at = 0;
  rest.forEach(s => {
    const times = s.kind === "general" ? 1 : 2;
    for (let t = 0; t < times; t++) {
      for (let tries = 0; tries < free.length; tries++) {
        const d = free[(at + tries + t * 2) % free.length];
        if (days[d].length < 3 && !days[d].some(x => x.s === s)) { days[d].push({ s }); break; }
      }
    }
    at++;
  });
  return days;
}
// a phone label: the subject's first real words, "Introduction to" and the like left out, never cut inside a word by code
function wshort(name) {
  const w = String(name).replace(/^(introduction to|intro to)\s+/i, "").split(/\s+(?:and|for|of|in|with|&)\s+|:|\s-\s/i)[0].trim().split(/\s+/);
  const out = [w[0]]; if (w[1] && (out[0] + w[1]).length <= 21) out.push(w[1]);
  const n = /\s(I{1,3}|IV|\d)$/.exec(String(name)); if (n && !out.includes(n[1])) out.push(n[1]);
  return out.join(" ");
}
function weekStrip(i) {
  const y = V.D.years[i], lay = weekLay(y.subjects);
  if (!lay.some(d => d.length)) return null;
  return h("section", { class: "ty-week", "aria-label": `An example week in year ${y.n}` },
    h("div", { class: "ty-weekh" }, h("h4", {}, "An example week"), h("span", { class: "ty-count" }, "Days are an example. The subjects are this year's.")),
    h("ol", { class: "ty-wdays" }, lay.map((list, d) => h("li", { class: "ty-wday" }, h("b", { class: "ty-wdn" }, h("span", { "aria-hidden": "true" }, DAYS[d]), h("span", { class: "sr" }, DAYL[DAYS[d]])),
      list.length ? h("ul", { class: "ty-wl" }, list.map(x => h("li", {}, h("button", { type: "button", class: `ty-wb ty-k-${x.s.kind}${x.full ? " is-full" : ""}`, onclick: () => openCard(i, x.s.id), "aria-label": `${x.s.name}${x.full ? ", most of the day" : ""}`, lang: "en" }, h("span", { class: "ty-wfull", "aria-hidden": "true" }, x.s.name), h("span", { class: "ty-wshort", "aria-hidden": "true" }, wshort(x.s.name))))))
        : h("span", { class: "ty-wfree" }, "Own study")))));
}
function secretBlock(i) {
  const y = V.D.years[i]; if (!y.secret) return null;
  const open = !!V.M.secret[i];
  const box = h("div", { class: `ty-secret${open ? " is-open" : ""}` });
  if (open) put(box, h("p", { class: "ty-sk" }, ico("eye"), "Nobody tells you this"), h("p", { class: "ty-st", tabindex: "-1" }, y.secret));
  else put(box, h("button", { type: "button", class: "ty-sbtn", onclick: () => { V.M.secret[i] = true; const n = secretBlock(i); box.replaceWith(n); const t = n.querySelector(".ty-st"); if (t) t.focus({ preventScroll: true }); } },
    ico("eye"), h("span", {}, h("b", {}, "The thing nobody tells you about this year"), h("span", {}, "Tap to see it"))));
  return box;
}
function checksBlock(i) {
  const y = V.D.years[i]; if (!y.checks.length) return null;
  const M = V.M, box = h("section", { class: "ty-checks", "aria-label": "Real moments of this year" });
  const draw1 = () => {
    let cur = M.cur[i] != null ? M.cur[i] : 0;
    if (cur >= y.checks.length) cur = y.checks.length - 1;
    const c = y.checks[cur], k = `${i}-${cur}`, a = M.checks[k];
    const dots = h("ol", { class: "ty-mdots", "aria-hidden": "true" }, y.checks.map((_, ci) => { const v = M.checks[`${i}-${ci}`]; return h("li", { class: `${ci === cur ? "is-here " : ""}${v != null ? "is-" + fitK(y.checks[ci].options[v].fit) : ""}` }); }));
    const opts = h("div", { class: "ty-mopts", role: "group", "aria-label": "Your answer" }, c.options.map((o, oi) =>
      h("button", { type: "button", class: `ty-mopt${a === oi ? " is-picked" : ""}`, disabled: a != null && a !== oi ? true : null, "aria-pressed": a === oi ? "true" : "false",
        onclick: () => { if (M.checks[k] != null) return; M.checks[k] = oi; draw1(); refreshRail(); const s = box.querySelector(".ty-says"); if (s) s.focus({ preventScroll: true }); } }, o.t)));
    const says = a != null ? h("p", { class: `ty-says is-${fitK(c.options[a].fit)}`, tabindex: "-1", role: "status" }, ico(fitI(c.options[a].fit)), c.options[a].says || "Noted.") : null;
    const more = a != null && cur < y.checks.length - 1 ? h("button", { type: "button", class: "btn small ty-mnext", onclick: () => { M.cur[i] = cur + 1; draw1(); const q = box.querySelector(".ty-mq"); if (q) q.focus({ preventScroll: true }); } }, "Next moment", ico("next")) : null;
    const prev = cur > 0 ? h("button", { type: "button", class: "btn small ty-mprev", onclick: () => { M.cur[i] = cur - 1; draw1(); } }, ico("back"), "Back") : null;
    put(box, h("div", { class: "ty-mh" }, h("h4", {}, "Live it for a moment"), h("span", { class: "ty-count" }, `Moment ${cur + 1} of ${y.checks.length}`), dots),
      h("p", { class: "ty-mq", tabindex: "-1" }, c.q), opts, says, h("div", { class: "ty-mnav" }, prev, more));
    const nx = V.body.querySelector(".ty-next"); if (nx) nx.replaceWith(nextBlock(i));
  };
  draw1();
  return box;
}
const fitK = f => (f === 1 ? "yes" : f === 0 ? "maybe" : "no");
const fitI = f => (f === 1 ? "check" : f === 0 ? "tilde" : "x");
function refreshRail() {
  V.D.years.forEach((_, i) => { const li = V.root.querySelectorAll(".ty-stop")[i]; if (!li) return; const d = yearDone(i); if (d !== li.classList.contains("is-done")) { li.classList.toggle("is-done", d); const n = li.querySelector(".ty-stopn"); put(n, d ? ico("check", "ty-i ty-ck") : String(V.D.years[i].n)); } });
}
function nextBlock(i) {
  const y = V.D.years[i], last = i === V.D.years.length - 1, done = yearDone(i);
  return h("div", { class: `ty-next${done ? " is-ready" : ""}` },
    !last && y.next ? h("p", { class: "ty-nl" }, h("b", {}, `Going into year ${V.D.years[i + 1].n}: `), y.next) : null,
    h("button", { type: "button", class: `btn ${done ? "primary" : ""} ty-nbtn`, onclick: () => go(last ? { fit: true } : { y: i + 1 }) },
      last ? "See your fit picture" : `Next year: ${V.D.years[i + 1].title}`, ico("next")),
    !done ? h("p", { class: "ty-nhint" }, "You can move on now and come back to the moments later.") : null);
}

/* ----- a subject card ----- */
function openCard(yi, sid) {
  V.card = { yi, sid, from: V.body.querySelector(`[data-s="${CSS.escape(sid)}"]`) };
  drawCard();
}
function closeCard() {
  const from = V.card && V.card.from; V.card = null;
  V.cardHost.hidden = true; V.cardHost.replaceChildren();
  drawYear(V.view.y);
  const t = from && V.body.querySelector(`[data-s="${CSS.escape(from.dataset.s)}"]`); if (t) t.focus({ preventScroll: true });
}
function drawCard() {
  const { yi, sid } = V.card, y = V.D.years[yi], subs = y.subjects, si = subs.findIndex(s => s.id === sid), s = subs[si];
  if (!s) return closeCard();
  const M = V.M;
  // the five facts as chips under the taste: one opens at a time, so the sheet never reads as a wall of text
  const have = ROWS.filter(([k]) => s[k]), openK = have.some(([k]) => k === V.card.open) ? V.card.open : null;
  const panel = openK ? (() => { const [k, lab, ic] = have.find(r => r[0] === openK); return h("div", { class: `ty-chipp ty-r-${k}`, id: "tyChipP", role: "region", "aria-label": lab }, ico(ic, "ty-i ty-ri"), h("p", {}, k === "likeIf" ? s[k].replace(/^You would like it if\s*/i, "") : s[k])); })() : null;
  const rows = have.length ? h("div", { class: "ty-chipw" },
    h("p", { class: "ty-chiph" }, "More about it"),
    h("div", { class: "ty-chips", role: "group", "aria-label": "More about this subject" }, have.map(([k, lab, ic]) =>
      h("button", { type: "button", class: `ty-chip${openK === k ? " is-open" : ""}`, "aria-expanded": openK === k ? "true" : "false", "aria-controls": openK === k ? "tyChipP" : null,
        onclick: () => { V.card.open = V.card.open === k ? null : k; const top = V.cardHost.querySelector(".ty-card").scrollTop; drawCard(); const c = V.cardHost.querySelector(".ty-card"); c.scrollTop = top; const b = V.cardHost.querySelector(`.ty-chip[data-k="${k}"]`); if (b) b.focus({ preventScroll: true }); }, "data-k": k },
        ico(ic, "ty-i"), CHIP[k] || lab))), panel) : null;
  let taste = null;
  if (s.taste) {
    const a = M.taste[s.id], T = s.taste;
    taste = h("section", { class: "ty-taste", "aria-label": "A one minute taste" },
      h("p", { class: "ty-tq" }, h("span", { class: "ty-tkk" }, ico("bolt"), "One minute taste"), h("span", { class: "ty-tqt" }, T.q)),
      h("div", { class: "ty-topts", role: "group", "aria-label": "Pick one" }, T.options.map((o, oi) => {
        const st = a == null ? "" : oi === T.answer ? " is-right" : oi === a ? " is-wrong" : " is-dim";
        return h("button", { type: "button", class: `ty-topt${st}`, disabled: a != null ? true : null, "aria-pressed": a === oi ? "true" : "false",
          onclick: () => { if (M.taste[s.id] != null) return; M.taste[s.id] = oi; drawCard(); const w = V.cardHost.querySelector(".ty-why"); if (w) w.focus({ preventScroll: true }); } },
          h("span", { class: "ty-tol", "aria-hidden": "true" }, "ABC"[oi]), h("span", {}, o), a != null && oi === T.answer ? h("span", { class: "sr" }, " (the right answer)") : null, a === oi && oi !== T.answer ? h("span", { class: "sr" }, " (your answer, not right)") : null);
      })),
      a != null ? h("p", { class: `ty-why ${a === T.answer ? "is-right" : "is-wrong"}`, tabindex: "-1", role: "status" }, ico(a === T.answer ? "check" : "x"), h("span", {}, h("b", {}, a === T.answer ? "Right. " : "Not quite. "), T.why)) : null);
  }
  const real = V.plan ? h("section", { class: "ty-real", "aria-label": "At a real university" }) : null;
  if (real) realInto(real, s, y.n);
  const nav = h("div", { class: "ty-cnav" },
    si > 0 ? h("button", { type: "button", class: "btn small", onclick: () => { V.card.sid = subs[si - 1].id; V.card.open = null; drawCard(); focusCard(); } }, ico("back"), subs[si - 1].name) : h("span"),
    si < subs.length - 1 ? h("button", { type: "button", class: "btn small", onclick: () => { V.card.sid = subs[si + 1].id; V.card.open = null; drawCard(); focusCard(); } }, subs[si + 1].name, ico("next")) : h("button", { type: "button", class: "btn small primary", onclick: closeCard }, "Back to the year"));
  const card = h("div", { class: `ty-card ty-k-${s.kind}`, role: "dialog", "aria-modal": "true", "aria-labelledby": "tyCardT" },
    h("div", { class: "ty-ch" }, h("span", { class: "ty-tk" }, KINDS[s.kind].label), h("span", { class: "ty-cy" }, `Year ${y.n}`),
      h("button", { type: "button", class: "ty-x", "aria-label": "Close the subject", onclick: closeCard }, ico("x"))),
    h("h3", { id: "tyCardT", tabindex: "-1" }, s.name), taste, rows, real, nav);
  V.cardHost.hidden = false;
  put(V.cardHost, h("div", { class: "ty-scrim", onclick: closeCard }), card);
  if (!V.card.focused) { V.card.focused = true; focusCard(); }
}
function focusCard() { const t = V.cardHost.querySelector("#tyCardT"); if (t) t.focus({ preventScroll: true }); const c = V.cardHost.querySelector(".ty-card"); if (c) c.scrollTop = 0; }

/* ----- the chooser and the real courses ----- */
function drawChooser() {
  if (!V || !V.chooser) return;
  const sel = h("select", { id: "tyPlanSel", class: "ty-sel", onchange: e => { const v = e.target.value; const p = V.progs.find(x => `${x.uniId}|${x.program}` === v) || null; V.M.planPicked = true; choose(p); } },
    h("option", { value: "", selected: V.M.plan ? null : true }, "Typical degree only (no university plan)"),
    V.progs.map(p => h("option", { value: `${p.uniId}|${p.program}`, selected: V.M.plan && V.M.plan.uniId === p.uniId && V.M.plan.program === p.program ? true : null }, p.label)));
  V.chooser.hidden = false;
  V.chooser.classList.toggle("is-on", !!V.M.plan);
  put(V.chooser, h("label", { for: "tyPlanSel", class: "ty-sell" }, ico("uni"), "Official study plan", h("span", { class: "ty-selk" }, `${num(V.progs.length)} real ${V.progs.length === 1 ? "plan" : "plans"}`)), sel,
    h("p", { class: "ty-selnote", id: "tyPlanNote", role: "status" }, V.plan ? "Real courses now show beside each subject and under each year." : ""));
}
function choose(p) {
  V.M.plan = p || null; V.plan = null; if (V.chooser) V.chooser.classList.toggle("is-on", !!p);
  const note = V.root.querySelector("#tyPlanNote");
  if (!p) { if (note) note.textContent = ""; redraw(); return; }
  if (note) note.textContent = "Reading the official plan…";
  const id = V.id;
  loadPlan(p.uniId, p.program).then(P => {
    if (!V || V.id !== id || V.M.plan !== p) return;
    V.plan = P ? { P, p, list: courses(P) } : null;
    if (note) note.textContent = P ? "Real courses now show beside each subject and under each year." : "That plan could not be read here. Nothing is shown in its place.";
    redraw();
  });
}
function redraw() { if (!V) return; if (V.card) drawCard(); else if (!V.view.fit) { const f = document.activeElement; drawYear(V.view.y); if (f && f.id === "tyPlanSel") f.focus(); } }
function srcLine(R) {
  const u = safeUrl(R.P.src), T = window.TryFacts; let un = R.p.uniId; try { un = T.uniLabel(R.p.uniId) || un; } catch (_) { /* id */ }
  return h("p", { class: "ty-src" }, "From ", u ? h("a", { href: u, target: "_blank", rel: "noopener noreferrer" }, `${un}'s official study plan`) : `${un}'s official study plan`, day(R.P.by) ? `, spot-checked ${day(R.P.by)}` : "");
}
function courseRow(c) {
  return h("li", { class: "ty-crs" }, c.c ? h("code", {}, c.c) : null, h("span", { class: "ty-ct" }, c.t),
    h("span", { class: "ty-cm" }, [typeof c.cr === "number" || (typeof c.cr === "string" && c.cr) ? `${c.cr} credits` : null, c.part || null].filter(Boolean).join(" · ")));
}
function realInto(box, s, n) {
  const R = V.plan; if (!R || !s.match.length) { box.remove(); return; }
  const found = R.list.filter(c => hits(c.t, s.match)).sort((a, b) => (a.year === n ? 0 : 1) - (b.year === n ? 0 : 1));
  if (!found.length) { box.remove(); return; }
  put(box, h("h4", {}, ico("uni"), `In this real plan (${found.length})`), h("ul", { class: "ty-crl" }, found.slice(0, 8).map(courseRow)),
    found.length > 8 ? h("p", { class: "ty-more" }, `${found.length - 8} more in the official plan.`) : null, srcLine(R));
}
function alsoBlock(i) {
  const R = V.plan, y = V.D.years[i]; if (!R) return null;
  const inYear = R.list.filter(c => c.year === y.n); if (!inYear.length) return null;
  const words = y.subjects.flatMap(s => s.match);
  const rest = inYear.filter(c => !hits(c.t, words));
  if (!rest.length) return null;
  return h("details", { class: "ty-also" }, h("summary", {}, ico("uni"), `Also in this plan in year ${y.n} (${rest.length})`), h("ul", { class: "ty-crl" }, rest.map(courseRow)), srcLine(R));
}

/* ----- the fit picture ----- */
function drawFit() {
  const F = fit(V.id), D = V.D;
  const PULL = ["Pulled away", "Unsure", "Pulled toward"];
  const strip = h("ol", { class: "ty-fstrip", "aria-label": "Your answers, year by year" }, F.years.map((r, yi) => h("li", {},
    h("b", {}, `Year ${r.n}`), h("span", { class: "ty-ft" }, r.title),
    h("span", { class: "ty-fdots" }, r.dots.map(d => h("i", { class: `ty-fd ${d == null ? "is-none" : "is-" + fitK(d)}`, title: d == null ? "Not answered" : PULL[d + 1] }, d == null ? null : ico(fitI(d), "ty-i")))),
    h("span", { class: "sr" }, r.dots.map((d, k) => `moment ${k + 1}: ${d == null ? "not answered" : PULL[d + 1].toLowerCase()}`).join(", ")),
    h("span", { class: "ty-fsubl" }, "Subjects"),
    h("ul", { class: "ty-fsubs", "aria-label": `Subjects of year ${r.n}` }, D.years[yi].subjects.map(s => { const st = tileState(s);
      return h("li", {}, h("button", { type: "button", class: `ty-fs ty-k-${s.kind}${st ? " is-" + st : " is-none"}`, title: s.name, onclick: () => { go({ y: yi }); openCard(yi, s.id); },
        "aria-label": `${s.name}: ${st === "right" ? "taste right" : st === "wrong" ? "taste not right" : "taste not tried"}` }, st ? ico(st === "right" ? "check" : "x", "ty-i") : null, h("span", {}, s.name))); })))));
  const stats = h("ul", { class: "ty-fstats" },
    h("li", { class: "is-yes" }, h("b", {}, `${F.yes}`), h("span", {}, "Pulled toward")), h("li", { class: "is-maybe" }, h("b", {}, `${F.maybe}`), h("span", {}, "Unsure")), h("li", { class: "is-no" }, h("b", {}, `${F.no}`), h("span", {}, "Pulled away")),
    h("li", {}, h("b", {}, `${F.right} of ${F.tried}`), h("span", {}, F.tried ? "tastes you got right" : "tastes tried so far")));
  const tasteLine = h("p", { class: "ty-fnote" }, `You tried ${num(F.tried)} of the ${num(F.tastes)} one minute tastes. Green subjects you got right, red ones not yet, grey ones are waiting.`);
  const noList = F.noMoments.length ? h("div", { class: "ty-fno" }, h("h4", {}, "The moments that pulled you away"),
    h("ul", {}, F.noMoments.map(m => h("li", {}, h("span", { class: "ty-fny" }, `Year ${m.year}`), h("span", {}, m.q))))) : null;
  const scout = window.TryScout && typeof window.TryScout.open === "function";
  put(V.body, h("section", { class: "ty-fit", "aria-label": "Your fit picture" },
    h("div", { class: "ty-yh" }, h("h3", { tabindex: "-1" }, h("span", { class: "ty-yn" }, `${D.name}, ${num(D.length)} years`), "Your fit picture")),
    h("p", { class: "ty-fsent" }, F.sentence),
    h("ul", { class: "ty-flegend", "aria-hidden": "true" }, h("li", { class: "is-yes" }, h("i"), "Pulled toward"), h("li", { class: "is-maybe" }, h("i"), "Unsure"), h("li", { class: "is-no" }, h("i"), "Pulled away"), h("li", { class: "is-none" }, h("i"), "Not answered")),
    stats, strip, tasteLine, noList,
    h("p", { class: "ty-fnote" }, "Counted from your taps by plain code. It is a picture of your answers, not a verdict on you."),
    h("div", { class: "ty-fbtns" },
      scout ? h("button", { type: "button", class: "btn primary", onclick: () => { const o = V.opts; unmount(); call(() => window.TryScout.open()); call(o.onScout); } }, ico("map"), "Find real programs") : null,
      h("button", { type: "button", class: "btn", onclick: () => { const o = V.opts; unmount(); call(o.onAnother); } }, "Try another major")),
    h("p", { class: "ty-mem" }, "Nothing here is saved. A reload forgets it.")));
}

window.TryYears = { version: 1, mount, unmount, fit, has: id => !!data(id), _yearOf: yearOf, _hits: hits };
})();
