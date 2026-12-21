/* Tryversity v2: a judge-facing prototype. Plain JS, no build step, no libraries, and it stores nothing.
   content.js holds the words, the maps, the explainer art and Noor's replay. This file is the engine. */
(() => {
"use strict";

/* ===== Name, links and prices (change them here) ===== */
const BRAND = "Tryversity", TAGLINE = "Try university before you choose it.";
const LIVE_URL = "";   // the Claude page with the live AI. Empty while that page is private, so nobody is sent to a page they cannot open; set it when the page is shared
const PUBLIC_URL = "https://pielolvoyager-maker.github.io/try-majors/"; // the public page; the footer links to it when set
const PRICE_IN = 4, PRICE_OUT = 20; // USD per million tokens: Claude Opus 5.5 list price (claude-api reference, cached 3 Nov 2026)

/* ===== The full program (change its length here: one line) ===== */
const PROGRAM = { length: "three months", stages: [
  { name: "Month 1", title: "Taste", does: "Short real tasks in 6 majors or more. Here you can try any of them." },
  { name: "Month 2", title: "Go deeper", does: "Your top 2 or 3, with longer tasks." },
  { name: "Month 3", title: "Prove it", does: "One real project, then the profile." } ] };
const PROGRAM_ADJ = PROGRAM.length.replace(/s$/, "").replace(/\s+/g, "-"); // "three months" -> "three-month"
const PG = i => PROGRAM.stages[i], PGL = s => s.charAt(0).toUpperCase() + s.slice(1);
const PURPOSE = "Pick what you really like and want, by trying it first.";

/* ===== Content ===== */
const C = window.TRYVERSITY_CONTENT;
if (!C || !Array.isArray(C.ROOMS)) { const f = document.getElementById("fatal"); if (f) f.hidden = false; console.warn("Tryversity: content.js did not load."); return; }
const { ROOMS, NOOR, ARCH, ART, FOOT } = C;
const ROOM = Object.fromEntries(ROOMS.map(r => [r.id, r]));
const ENERGY = ["Drained", "Meh", "Okay", "Good", "Fired up"];
const DIMS = { A: "Creating (Artistic)", R: "Building (Realistic)", I: "Figuring out (Investigative)", E: "Leading and selling (Enterprising)", S: "Helping people (Social)", C: "Organising (Conventional)" };
const ARIES = "ARIESC";
const SIDE = { A: "creative", R: "hands-on building", I: "problem-solving", E: "leading", S: "people-helping", C: "organising" };
const STUDY = {
  A: "Start a sketchbook: one idea, object or building a week.",
  R: "Keep maths and physics strong: building things needs both.",
  I: "Keep science and maths strong, and dig into one real question a week.",
  E: "Join a club project and lead one small part of it.",
  S: "Volunteer a few hours a month helping people.",
  C: "Keep maths strong, and run one small project with a plan, a budget and a checklist.",
};
const MAJORS = {
  "Architecture": "buildings that work well and look good", "Product design": "things people hold and use",
  "Interior architecture": "designing the spaces inside buildings", "Marketing and advertising": "ideas that make people notice and care",
  "Graphic design": "logos, posters and screens that speak", "Media": "stories for screens, sound and print",
  "UX design": "apps and sites that are easy to use", "Game design": "rules, worlds and play",
  "Civil or mechanical engineering": "structures and machines that work safely", "Computer engineering": "the hardware and code inside devices",
  "Medicine": "finding out what's wrong and helping people heal", "Psychology": "how people think, feel and act",
  "Pharmacy": "medicines and how to use them safely", "Physiotherapy": "helping bodies move again",
  "Sports science": "training, health and performance", "Nursing": "hands-on care for patients",
  "Economics": "how money, markets and choices work", "Data science": "finding answers in data",
  "Business analytics": "numbers that guide business decisions", "Business": "starting, running and growing organisations",
  "Law": "rules, rights and making a case", "Teaching": "helping people learn",
  "Construction management": "running real building projects", "Industrial engineering": "making systems and factories run better",
};
const PAIRS = { // order-free pairs of the two top interest dimensions, keys in ARIES order
  AR: ["Architecture", "Product design", "Interior architecture"], AE: ["Marketing and advertising", "Graphic design", "Media"],
  AI: ["Architecture", "UX design", "Game design"], RI: ["Civil or mechanical engineering", "Computer engineering"],
  IS: ["Medicine", "Psychology", "Pharmacy"], RS: ["Physiotherapy", "Sports science", "Nursing"],
  IE: ["Economics", "Data science", "Business analytics"], ES: ["Business", "Law", "Teaching"],
  AS: ["Psychology", "Teaching", "Media"], RE: ["Construction management", "Industrial engineering"],
};
const QLINE = {
  "Go deeper": `Strong skill and a real spark. Worth a deeper look in ${PG(1).name}.`,
  "Love it, keep learning": "A real spark, and the skill is still growing. Keep learning, it's worth it.",
  "A skill, not a spark": "Strong skill, low spark. Worth knowing, not a failure.",
  "Not for now": "Not a match right now. That's useful to know too.",
};
const qline = r => (r.skillOk === false ? (r.spark >= 60 ? "A real spark. Play a mission to see your skill." : "A low spark so far. Play a mission to see your skill.") : QLINE[r.quad]);
const HONEST = `A first read from short tasks, not a test result. ${PG(1).name} and ${PG(2).name} check it with longer work.`;
const SAFE_LINE = "Let's keep going with the case.";
const words = s => (String(s).match(/[\p{L}\p{N}]+(?:['’.,-][\p{L}\p{N}]+)*/gu) || []).length;
const STATIONS = ["Meet the major", "Study plan", "Try the work", "Real life"];
const stName = i => (i === 2 && S.R && S.R.learn ? "Learn and try" : STATIONS[i]);
const PLAN_LEAD = ["This is a real study plan, read from the university's own page. Each tile is one course, sized by its credits.", "Look at year 1 first. Then compare it with the last year."]; // v7: generic words, the names and numbers stay on the plan itself
const AFTER_RETRY = ["Retry done. Real life is next: what a day in this job is really like.", "Go to station 4."];
const REPLAY_TOAST = "This is a replay. To play yourself, use Try it yourself.";
const DONE_TOAST = "This task is done. Try the retry, or go on to station 4.";
const REACT_GAP = 7000, REACT_MAX = 8; // live Mentor reactions: at most one every 7 seconds, 8 per room, one call at a time
const PITCH = /who|teen|student|young|customer|audience|kids|school/i;

/* Live prompts: the common rules start every prompt. */
const RULES = `You are part of ${BRAND}, a program where high-school students try university majors through short, real tasks. This is a demo and the student is playing a made-up character. Rules: plain, warm words for a 15 to 18 year old. Reply in the language the student writes in (English or Arabic). At most 70 words. One question at a time. Never ask for or repeat personal details (real name, school, city, phone, social media, photos). You are an AI playing a role, and you say so if asked. No grades, scores or labels about the student's ability or personality. No stereotypes about gender, nationality or background. The case is a simulation, never real medical, legal or money advice for the student's own life. If the student mentions self-harm, abuse or feeling unsafe, reply with only the word SAFETY.`;
const DALIL_RULES = `ROLE: GUIDE (Dalil). You are Dalil, the friendly AI guide of ${BRAND}. Never give pay, salary, statistic, percentage or ranking numbers. Never name a university or a company. Never write links. Never promise jobs, pay or admission. When something differs between universities or countries, say that it varies by university.`;
// Language: the newest text the student typed decides. Every live prompt ends its rules with this line.
const ARABIC = /[؀-ۿݐ-ݿ]/g;
function setLang(text) {
  const t = String(text || ""), letters = (t.match(/\p{L}/gu) || []).length; if (letters < 2) return;
  S.lang = (t.match(ARABIC) || []).length / letters > 0.3 ? "ar" : "en";
}
const langLine = () => (S.lang === "ar"
  ? "LANGUAGE: The student writes in Arabic. Write every word for the student in Arabic: simple Modern Standard Arabic that a 15 year old understands, short sentences."
  : "LANGUAGE: The student writes in English. Write every word for the student in simple English that a 15 year old understands, short sentences.");
const rules = () => `${RULES} ${langLine()}`;

/* ===== State and helpers ===== */
let sample = null, live = "off", wantQuick = false, pendingMajor = null; // live: connecting | on | off | denied
const S = { mode: null, rooms: [], ri: -1, R: null, res: {}, log: [], aud: "student", token: 0, ctls: new Set(), prof: null, read: false, memo: {}, flow: null, lang: null };
const RP = { q: [], i: 0, on: false, speed: 1, t: 0, busy: false, skip: false, manual: false, acting: false, dalil: false, resume: false };
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const k in attrs || {}) if (attrs[k] != null) k === "class" ? (e.className = attrs[k]) : e.setAttribute(k, attrs[k]);
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
  return e;
}
const NS = "http://www.w3.org/2000/svg";
function sv(tag, attrs, ...kids) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs || {}) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
  return e;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const norm = s => String(s).replace(/[٠-٩۰-۹]/g, d => String(d.charCodeAt(0) % 16));
const fmt = s => { s = Math.max(0, s || 0); return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`; };
const clock = () => new Date().toLocaleTimeString("en-GB", { hour12: false });
// Motion level: "full" | "calm" | "off". hero.js owns the choice (window.TryMotion); without it the OS setting decides.
const motionLevel = () => (window.TryMotion ? window.TryMotion.level() : (matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "full"));
const reduced = () => motionLevel() === "off";
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);
const pct = x => `${Math.round((x || 0) * 100)}%`;
const isLive = () => S.mode === "try" && live === "on" && typeof sample === "function";
const watching = () => S.mode === "watch";
const PHONE = matchMedia("(max-width: 859.98px)");
const view = el => { el = typeof el === "string" ? $(el) : el; if (el) el.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); };
const press = (sel, v) => $$(sel).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === v)));
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 2000); // v7: toasts leave after 2 seconds
}
function oops(err) { if (err && err.stale) return; console.warn("Tryversity:", err); toast("Something went wrong there. Please try again."); }
/* v10 purpose pass: purpose.js and purpose.css load on the first room, never before. One line per block saying why, a video card with a job, the path thread. */
let PUL = 0; const PUQ = [];
function PU(fn) {
  if (window.TryPurpose) { try { fn(window.TryPurpose); } catch (e) { console.warn("purpose", e); } return; }
  PUQ.push(fn); if (PUL) return; PUL = 1;
  const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "purpose.css?v=10"; document.head.append(l);
  const sc = document.createElement("script"); sc.src = "purpose.js?v=10"; sc.async = true;
  sc.onload = () => { const P = window.TryPurpose; if (!P) return; P.host({ addNote, noteSet, signals, go: (i, o) => goStation(i, o), reduced, $, $, h, pass: () => S }); while (PUQ.length) { const f = PUQ.shift(); try { f(P); } catch (e) { console.warn("purpose", e); } } };
  sc.onerror = () => { PUL = 0; PUQ.length = 0; };
  document.head.append(sc);
}
function safe(fn) { try { const r = fn(); if (r && typeof r.catch === "function") r.catch(oops); return r; } catch (err) { oops(err); } }

/* Static text with glossary words: {{key}} or {{key|shown text}} becomes a button Dalil explains. Never used for AI text. */
const TERM_RE = /\{\{(\w+)(?:\|([^}]+))?\}\}/g;
function rich(text, room = S.R && S.R.room) {
  const s = String(text), out = []; let last = 0;
  for (const m of s.matchAll(TERM_RE)) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const t = room && room.terms[m[1]], label = m[2] || (t ? t[0] : m[1]);
    out.push(t ? h("button", { type: "button", class: "term", "data-act": "explain", "data-k": "t:" + m[1], "aria-describedby": "termHint" }, label) : label);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
const plain = (text, room = S.R && S.R.room) => String(text).replace(TERM_RE, (_, k, l) => l || (room && room.terms[k] ? room.terms[k][0] : k));

/* ===== Read aloud (speechSynthesis, off by default) ===== */
function speak(text) {
  if (!S.read || !text || !("speechSynthesis" in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(plain(text)); u.lang = "en-GB"; u.rate = watching() ? Math.min(1.5, RP.speed) : 1;
    speechSynthesis.speak(u);
  } catch (_) { /* no speech in this browser */ }
}
function hush() { try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (_) { /* nothing to stop */ } }
function toggleRead() {
  S.read = !S.read;
  $$("[data-act=read]").forEach(b => { b.setAttribute("aria-pressed", String(S.read)); b.textContent = S.read ? "Read aloud: on" : "Read aloud: off"; });
  if (!S.read) return hush();
  if (!("speechSynthesis" in window)) return toast("Read aloud is not available in this browser.");
  const R = S.R; if (R && R.lead) speak(`${R.lead[0]} ${R.lead[1]}`);
}

/* ===== Guard (code, not AI) ===== */
const DISTRESS = /(kill myself|suicid|self[- ]?harm|hurt(ing)? myself|want to die|end my life|cutting myself|being abused|unsafe at home|انتحار|انتحر|أؤذي نفسي|اؤذي نفسي|أقتل نفسي|اقتل نفسي|أريد أن أموت|بدي موت)/i;
const ASKS = /(your (real |full )*name\b|which school|what school|where do you live|your (home )?address|your (phone|mobile|whatsapp|instagram|snapchat|tiktok|e-?mail)\b|(what('s| is)|give me|send me|share|tell me) your (phone |mobile )?number|send (me )?(a )?(photo|picture|selfie))/i;
const LABELS = /(you(['’]| a)re|you seem) (not smart|stupid|dumb|lazy|bad at|a failure)/i;
const LINKS = /(https?:\/\/|www\.)\S+/i;
const MONEY = /(\b(aed|usd|dhs?|dirhams?|dollars?)\s?\d|\d[\d,.]*\s?(k\b|aed|usd|dhs?\b|dirhams?|dollars?)|[$€£]\s?\d|salary of|earn(s|ing)?\s+(about\s+|around\s+|up to\s+|over\s+)?[$€£]?\d)/i;
const PROMISE = /(guarantee|you will (definitely )?(get|find|land) a job|100 ?%|always get hired|never be unemployed)/i;
const STATS = /\b\d+(\.\d+)?\s?(%|percent)/i;
const UNI = /(university of [a-z]|\b[A-Z][a-z]+ University\b)/;
function guardIn(t) {
  if (DISTRESS.test(t)) return "distress";
  const phone = (t.match(/\+?\d[\d\s-]{7,}\d/g) || []).some(m => m.replace(/\D/g, "").length >= 8);
  return phone || /[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(t) ? "personal" : "";
}
const guardOut = t => (ASKS.test(t) ? "asked for personal details" : LABELS.test(t) ? "labelled the student" : LINKS.test(t) ? "wrote a link" : "");
const guardDalil = t => guardOut(t) || (MONEY.test(t) ? "gave a pay figure" : PROMISE.test(t) ? "made a promise" : STATS.test(t) ? "gave a statistic" : UNI.test(t) ? "named a university" : "");
function scrub(v, hits, guard) { // walk a JSON answer; any string the Guard blocks becomes null
  if (typeof v === "string") { const bad = guard(v); if (bad) hits.push(bad); return bad ? null : v; }
  if (Array.isArray(v)) return v.map(x => scrub(x, hits, guard));
  if (v && typeof v === "object") { const o = {}; for (const k of Object.keys(v)) o[k] = scrub(v[k], hits, guard); return o; }
  return v;
}

/* ===== Live AI runtime ===== */
function connect() {
  const has = !!(window.claude && typeof window.claude.use === "function");
  if (!has || live === "connecting" || live === "on" || live === "denied") return setLive(has ? live : live === "denied" ? "denied" : "off");
  setLive("connecting");
  Promise.resolve().then(() => window.claude.use("sample"))
    .then(s => { sample = typeof s === "function" ? s : null; setLive(sample ? "on" : "off"); }, () => setLive("off"));
}
function setLive(st) {
  live = st;
  const chip = $("#status");
  chip.textContent = { connecting: "Live AI: connecting", on: "Live AI: on", off: "Offline mode", denied: "Offline mode: AI not allowed" }[st];
  chip.classList.toggle("on", st === "on");
  $("#trySub").textContent = st === "on" || st === "connecting" ? "Live AI on Claude" : "Offline mode here: scripted replies";
  practiceLines();
}
function practiceLines() {
  const off = live === "off" || live === "denied";
  modeChip();
  $$(".practice-line").forEach(p => {
    p.hidden = !off || (!!p.closest("#room") && S.mode !== "try");
    p.replaceChildren(...(LIVE_URL ? ["Offline mode: scripted replies. For the live AI, ", h("a", { href: LIVE_URL, target: "_blank", rel: "noopener" }, "open the Claude link"), "."]
      : ["Offline mode: scripted replies. The live AI runs in the Claude version, on your own Claude account."]));
  });
}
// One AI call: times it, estimates tokens (chars / 4) and logs failures. The caller logs success after the Guard check.
async function ai(agent, what, input, o = {}) {
  const tok = S.token, ctl = new AbortController(), t0 = performance.now();
  S.ctls.add(ctl);
  let tin = Math.ceil((typeof input === "string" ? input.length : input.reduce((n, m) => n + m.content.length, 0)) / 4), out, txt;
  const opts = { modelTier: o.tier || "default", signal: ctl.signal };
  if (o.cache === false) opts.cache = false;
  // o.timeout (ms): abort and stop waiting, so a caller with a fallback never stalls
  let timedOut = false, tm = 0, cut = null;
  if (o.timeout) cut = new Promise((_, bad) => { tm = setTimeout(() => { timedOut = true; try { ctl.abort(); } catch (_) { /* already done */ } bad(Object.assign(new Error("timed out"), { code: "timeout" })); }, o.timeout); });
  if (cut) cut.catch(() => { /* handled where it races */ });
  const race = p => (cut ? Promise.race([p, cut]) : p);
  teamWork(agent, 1, true, tok);
  try {
    if (!o.json) { const r = await race(sample(input, { ...opts, onText: o.onText })); out = txt = String((r && r.text) || ""); }
    else {
      try {
        out = await race(sample.json(input, opts));
        if (!out || typeof out !== "object") throw new SyntaxError("not a JSON object");
        txt = JSON.stringify(out);
      } catch (e) { // fall back: plain call, then parse the first {...} block ourselves
        if (ctl.signal.aborted || (e && (e.code === "not_granted" || e.code === "rate_limited"))) throw e;
        const r = await race(sample(input, opts)); txt = String((r && r.text) || ""); tin *= 2;
        out = JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1)); what += ", read from text";
      }
    }
    if (tok !== S.token) throw { stale: true };
    return { out, m: { what, secs: (performance.now() - t0) / 1000, tin, tout: Math.ceil(txt.length / 4) } };
  } catch (e) {
    if (tok === S.token && (timedOut || !ctl.signal.aborted) && !(e && e.stale)) {
      const code = e && e.code, why = timedOut ? "timed out" : code === "rate_limited" ? "busy" : code === "not_granted" ? "not allowed" : e instanceof SyntaxError ? "not valid JSON" : "error";
      logRow(agent, `${what}: no reply (${why})`, { kind: "error", secs: (performance.now() - t0) / 1000 });
      if (code === "not_granted") { setLive("denied"); toast("Live AI was not allowed, so this continues in offline mode."); }
    }
    throw e || new Error("AI call failed");
  } finally { clearTimeout(tm); S.ctls.delete(ctl); teamWork(agent, -1, true, tok); }
}
async function aiJSON(agent, what, prompt, tier, guard = guardOut, o = {}) {
  const { out, m } = await ai(agent, what, prompt, { json: true, tier, timeout: o.timeout });
  const hits = [], clean = scrub(out, hits, guard);
  const own = clean && typeof clean.why === "string" && clean.why.trim() ? clip(clean.why.trim(), 180) : null; // the agent's own reason, Guard-checked like the rest
  logRow(agent, m.what, { ...m, kind: "ai", st: hits.length ? "blocked" : "passed", why: own || o.why, whyBy: own ? "agent" : "code" });
  hits.forEach(r => logRow("Guard", `blocked a draft (${r})`, { st: "blocked" }));
  return clean;
}
// A streamed text call. A 40-character hold-back lets the Guard see every phrase before it shows.
// Returns { text } | { safety } | { busy } | { blocked } | { error } | { stale }.
async function aiText(agent, what, input, o) {
  const tok = S.token; let held = false;
  const onText = ({ text: t }) => {
    if (tok !== S.token || held || typeof t !== "string") return;
    if (o.guard(t)) { held = true; return; }
    if (/^\W*S(A(F(E(T(Y)?)?)?)?)?\W*$/i.test(t)) return;
    const shown = t.slice(0, Math.max(0, t.length - 40)).trimEnd();
    if (shown && o.show) o.show(shown);
  };
  try {
    const { out, m } = await ai(agent, what, input, { onText, cache: o.cache, tier: o.tier });
    const text = String(out || "").trim();
    if (/^\W*SAFETY\W*$/i.test(text)) {
      logRow(agent, what, { ...m, kind: "ai", st: "blocked", why: o.why });
      logRow("Guard", `paused, student may need help (${agent} flagged it)`, { st: "blocked" });
      return { safety: true };
    }
    const bad = o.guard(text);
    logRow(agent, what, { ...m, kind: "ai", st: bad ? "blocked" : "passed", why: o.why });
    if (bad) { logRow("Guard", `blocked a draft (${bad})`, { st: "blocked" }); return { blocked: bad }; }
    return text ? { text } : { error: true };
  } catch (e) {
    if (tok !== S.token || (e && e.stale)) return { stale: true };
    return e && e.code === "rate_limited" ? { busy: true } : { error: true };
  }
}
const firstMsg = room => `${rules()}\n\nYour role: ${room.persona} Stay in this role for the whole session.\nThe task card the student sees: ${room.task}\nThe student works in an interactive ${room.tool.name}. What they do there reaches you as [Tool actions: ...] lines, oldest first.\n\nStart the session.`;
function mentorInput(R, plan) { // alternating messages that end on a user message, with the turn plan appended
  const out = [];
  for (const m of [{ role: "user", content: firstMsg(R.room) }, ...R.msgs]) {
    const last = out[out.length - 1];
    if (last && last.role === m.role) last.content += "\n\n" + m.content; else out.push({ role: m.role, content: m.content });
  }
  if (out[out.length - 1].role !== "user") out.push({ role: "user", content: "(The student is waiting.)" });
  out[out.length - 1].content += `\n\n[Session note, not from the student: ${plan} ${langLine()}]`;
  return out;
}
const transcript = R => R.msgs.map(m => `${m.role === "user" ? "Student" : "Mentor"}: ${m.content}`).join("\n");
const caseText = R => `Room: ${R.room.place}, ${R.room.major}. Task: ${R.room.task}\nKey ideas: ${R.room.keys}`;
const measuresText = R => TOOLS[R.id].measures(R).map(([k, v]) => `${k}: ${v}`).join("; ");
const coachPrompt = R => `${rules()}\n\nROLE: COACH. You give one tip on the key idea. The retry task is fixed by the program.\nReturn JSON only: {"tip": "max 25 words", "why": "one short sentence: what in the session made you pick this tip"}\n\n${caseText(R)}\nMeasured in the ${R.room.tool.name}: ${measuresText(R)}.\nTranscript:\n${transcript(R)}`;
const checkPrompt = (R, v) => `${rules()}\n\nROLE: COACH_CHECK. You give kind feedback on a short retry. Code already checked it.\nReturn JSON only: {"ok": true or false, "feedback": "max 25 words, agreeing with the code's verdict", "why": "one short sentence"}\n\n${caseText(R)}\nRetry task: ${R.room.coach.retry}\nWhat the student did (from code): ${v.summary}\nThe code's verdict: ${v.ok ? "correct" : "not yet"}. Hint for feedback: ${v.fb}`;
const TYPICAL_NOTE = "A typical program. Names and years vary by university.";
const explainPrompt = (R, name, base) => `${rules()}\n\n${DALIL_RULES}\nTASK: DALIL_EXPLAIN. Explain "${name}" to a 15 to 18 year old in at most 60 words, in plain words, with one everyday example. Stay close to these facts: ${base}`;

/* ===== Agent log ===== */
function logRow(agent, what, o = {}) {
  const kind = o.kind || (agent === "Guard" ? "guard" : watching() ? "replay" : "practice");
  const r = { time: clock(), agent, what, kind, secs: o.secs || 0, tin: o.tin || 0, tout: o.tout || 0, st: o.st || "passed" };
  r.cents = kind === "ai" ? (r.tin * PRICE_IN + r.tout * PRICE_OUT) / 1e4 : 0;
  r.why = o.why || traceWhy(agent, what, kind); r.whyBy = o.why && o.whyBy === "agent" ? "agent" : "code"; // the trace: why this step happened
  S.log.push(r);
  const meta = kind === "ai" ? `${r.secs.toFixed(1)} s · ~${r.tin} in / ${r.tout} out tokens · ~${r.cents.toFixed(2)}¢`
    : kind === "error" ? `${r.secs.toFixed(1)} s · nothing shown` : kind === "guard" ? "code check"
    : kind === "fallback" ? "code check, scripted choice used"
    : kind === "memo" ? "shown again, no cost" : kind === "replay" ? "replay, scripted" : "offline script, no cost";
  const cls = "agent a-" + agent.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, ""), tm = teamOf(agent), tid = tm ? tm.id : "other";
  $$(".logbox .rows").forEach(list => { // one row per log box (room and profile), each with its own nodes
    const st = kind === "error" || kind === "fallback" ? null : h("span", { class: "st-" + r.st }, kind === "guard" ? r.st : `Checker: ${r.st}`);
    // every row wears its role chip (the Coach is the Mentor's coaching step) and one tag: AI for a model call, rule otherwise
    const role = tm && tm.name !== agent ? ` (${tm.name})` : "", tag = kind === "ai" ? "AI" : kind === "guard" ? "code" : "rule";
    const li = h("li", { class: "lrow", "data-agent": tid }, h("div", { class: "l1" }, h("time", {}, r.time), " ", h("span", { class: kind === "ai" ? "tag ai lrow-tag" : "tag lrow-tag" }, tag), " ", h("span", { class: cls }, agent + role), " ", h("span", {}, what)),
      h("div", { class: "l2" }, meta, st ? " · " : "", st),
      r.why ? h("div", { class: "trace-why" }, h("span", { class: "trace-src" }, r.whyBy === "agent" ? "Why, in its own words:" : "Why, from code:"), " ", h("span", { dir: "auto" }, r.why)) : null);
    if (TS.filter && TS.filter !== tid) li.hidden = true;
    list.append(li);
  });
  const p = $("#pLog"); if (p) p.scrollTop = p.scrollHeight;
  totals(); teamLog(r);
}
function totals() {
  const calls = S.log.filter(r => r.kind === "ai"), tok = calls.reduce((n, r) => n + r.tin + r.tout, 0), c = calls.reduce((n, r) => n + r.cents, 0);
  const txt = watching() ? "0 AI calls: this replay is scripted, so it costs nothing."
    : S.mode === "try" && !calls.length && !isLive() ? "0 AI calls: offline mode is scripted, so it costs nothing."
    : `${plural(calls.length, "AI call")} · ~${tok.toLocaleString("en-US")} tokens · ~${c.toFixed(2)} US cents (estimate at Opus 5.5 list price; about 40 times less on Haiku 5.5)`;
  $$(".logbox .totals").forEach(p => (p.textContent = txt));
  $("#logN").textContent = `(${S.log.length})`;
}

/* ===== v4: the agent team, visible. Every chip is driven by the real pipeline: ai() marks an agent working, logRow marks it done. ===== */
const TEAM = [ // v7 (agent): three chips. Dalil finds the programs, the Checker (code) checks every line, the Mentor plays roles in rooms.
  { id: "guide", name: "Dalil", short: "D", is: a => /^(Guide|Dalil)/.test(a),
    does: "Turns the majors the student tried into 3 real programs: counts, reads official facts, drops weak picks with a reason and hands back every source. Offline it runs on fixed rules.",
    never: "Never gives pay, rankings or promises of admission. Shows a number only from a checked fact, with its official link." },
  { id: "guard", name: "Checker", short: "C", is: a => a === "Guard" || a === "Checker",
    does: "Code, not AI: checks what the student types and every line before anyone sees it.",
    never: "Never lets through a number that was not read, personal details, links, pay figures, rankings, promises, labels about the student or unsafe talk." },
  { id: "mentor", name: "Mentor", short: "M", is: a => a === "Mentor" || a === "Coach",
    does: "Plays the professor, the boss or the client, and reacts to what the student does in the tool. As the Coach, it rates the work and gives one tip and a retry after a task.",
    never: "Never asks for personal details, never gives the answer away, never gives real medical, legal or money advice." },
];
const TS = { work: {}, last: {}, n: {}, stream: 0, gPass: 0, gBlock: 0, gLast: "", filter: null, els: {} };
const teamOf = agent => TEAM.find(t => t.is(String(agent)));
const firstLine = s => clip(String(s).split(/(?<=[.!?])\s/)[0].replace(/,? as data:[\s\S]*$/, ".").trim(), 150);
function traceWhy(agent, what, kind) { // a reason computed by code, for rows where the agent gave none
  if (agent === "Guard") {
    if (/personal/.test(what) && !/draft/.test(what)) return "Code found a phone number or an email address, so the message never reached the AI.";
    if (/help/.test(what)) return "Words that may mean the student needs help: the session pauses and shows where to get help.";
    const m = what.match(/\(([^)]+)\)/);
    return `The draft ${m ? m[1] : "broke a rule"}, so nobody saw it and a safe line was shown instead.`;
  }
  if (kind === "error") return "The call failed, so the app keeps going with the scripted text.";
  if (kind === "fallback") return "Code checks every answer against the options on screen. This one failed, so a scripted choice keeps the run going.";
  if (kind === "memo") return "The same question came before, so the earlier answer is shown again at no cost.";
  if (kind === "replay") return "Noor's replay: every step is scripted.";
  if (agent === "Coach") return /check/.test(what) ? "The student took the retry, so the Coach explains the code's verdict." : "The task ended: the program gives one tip, plus a retry where the room has one.";
  if (/^Guide/.test(agent)) return /explain/.test(what) ? "The student tapped a word or subject, so it is explained." : "";
  if (agent === "Mentor") return /opened/.test(what) ? "Station 3 opened, so the Mentor starts the case." : "The student acted, so the Mentor answers in role.";
  return "";
}
function teamWork(agent, d, isAI, tok = S.token) { // d = +1 when a step starts, -1 when it ends
  if (tok !== S.token) return;
  const t = teamOf(agent); if (!t) return;
  TS.work[t.id] = Math.max(0, (TS.work[t.id] || 0) + d);
  if (d > 0 && !TS.pulsed) { TS.pulsed = true; const b = $("#btsBtn"); if (b) { b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse"); } }
  if (isAI) TS.stream = Math.max(0, TS.stream + d); // the Guard reads every streamed reply before it shows
  teamRender();
}
function teamLog(r) {
  const t = teamOf(r.agent); if (!t) return;
  if (t.id === "guard") { if (r.st === "blocked") { TS.gBlock++; TS.gLast = "blocked"; teamSay(`Guard stopped something: ${r.what}.`); } }
  else {
    TS.last[t.id] = r; TS.n[t.id] = (TS.n[t.id] || 0) + 1;
    if (r.kind === "ai" && r.st === "passed") { TS.gPass++; TS.gLast = "passed"; teamFlash("guard"); }
  }
  teamRender(); teamFlash(t.id);
}
function teamCheck(bad) { if (!bad) { TS.gPass++; TS.gLast = "passed"; teamRender(); teamFlash("guard"); } } // a code check that passed (a blocked one logs a row)
function teamSay(t) { const el = $("#teamLive"); if (el) el.textContent = t; }
function teamFlash(id) {
  const el = TS.els[id]; if (!el) return;
  el.classList.remove("team-flash"); void el.offsetWidth; el.classList.add("team-flash");
  clearTimeout(el.ft); el.ft = setTimeout(() => el.classList.remove("team-flash"), 900);
}
function chipState(t) { // [state, main text, cost text]
  if (t.id === "guard") {
    if (TS.stream > 0) return ["working", "checking", ""];
    if (!TS.gPass && !TS.gBlock) return ["idle", "ready", ""];
    return [TS.gLast === "blocked" ? "stopped" : "done", TS.gBlock ? `${TS.gBlock} stopped` : `${TS.gPass} passed`, TS.gBlock ? `${TS.gPass} passed` : ""];
  }
  if (TS.work[t.id]) return ["working", isLive() ? "thinking" : "working", ""];
  const r = TS.last[t.id]; if (!r) return ["idle", "idle", ""];
  if (r.kind === "ai") return r.st === "blocked" ? ["stopped", "draft stopped", ""] : ["done", `${r.secs.toFixed(1)} s`, `~${r.cents.toFixed(2)}¢`];
  if (r.kind === "error") return ["error", "no reply", "fallback"];
  if (r.kind === "fallback") return ["error", "fallback", "scripted"];
  return ["done", r.kind === "replay" ? "replay" : r.kind === "memo" ? "shown again" : "scripted", ""];
}
function teamTotal() {
  const calls = S.log.filter(r => r.kind === "ai"), secs = calls.reduce((n, r) => n + r.secs, 0), c = calls.reduce((n, r) => n + r.cents, 0);
  if (calls.length) return [`${plural(calls.length, "AI step")} · ${secs.toFixed(1)} s`, `~${c.toFixed(2)}¢ at list price`];
  if (watching()) return ["Replay", "scripted, no cost"];
  const steps = S.log.filter(r => r.kind === "practice").length;
  return isLive() ? ["Live AI", "no calls yet"] : [`Scripted · ${plural(steps, "step")}`, "offline, no cost"];
}
function teamBuild() {
  const bar = h("div", { class: "team-bar", role: "group", "aria-label": "The AI team at work" },
    h("span", { class: "team-title", "aria-hidden": "true" }, "Agent team"), // v7: offline the agents are scripted, so the bar does not call them AI
    TEAM.map(t => (TS.els[t.id] = h("button", { type: "button", class: "team-chip", "data-act": "team", "data-v": t.id, "data-state": "idle", style: `--tc:var(--team-${t.id})` },
      h("span", { class: "team-dot", "aria-hidden": "true" }, t.short), h("span", { class: "team-name" }, t.name), h("span", { class: "team-state" })))),
    h("p", { class: "team-total", id: "teamTotal" }));
  const dock = h("div", { class: "team-dock", id: "teamDock", hidden: "" }, bar, h("p", { class: "sr", id: "teamLive", "aria-live": "polite" }));
  document.body.append(dock);
  $$(".logbox").forEach(box => box.prepend(h("div", { class: "team-filter", hidden: "" },
    h("p", { class: "team-fh", tabindex: "-1" }, h("b", { class: "team-fname" }), h("button", { type: "button", class: "btn small team-fall", "data-act": "team-all" }, "Show all agents")),
    h("p", { class: "small team-fdo" }), h("p", { class: "small team-fnever" }))));
  if ("ResizeObserver" in window) new ResizeObserver(() => teamDockSize()).observe(dock);
  teamRender();
}
function teamRender() {
  for (const t of TEAM) {
    const el = TS.els[t.id]; if (!el) continue;
    const [st, main, cost] = chipState(t), n = t.id === "guard" ? TS.gPass + TS.gBlock : TS.n[t.id] || 0;
    if (el.dataset.state !== st) el.dataset.state = st;
    const box = $(".team-state", el), key = `${main}|${cost}`;
    if (box.dataset.k !== key) { box.dataset.k = key; box.replaceChildren(main, cost ? h("span", { class: "team-cost" }, ` · ${cost}`) : ""); }
    el.setAttribute("aria-label", `${t.name}: ${st === "idle" ? "idle" : `${main}${cost ? `, ${cost}` : ""}`}${n ? `, ${plural(n, "step")}` : ""}. Opens its log.`);
  }
  $$("#btsBtn .bts-dots i").forEach(d => d.classList.toggle("on", d.dataset.v === "guard" ? TS.stream > 0 : !!TS.work[d.dataset.v]));
  const tot = $("#teamTotal"); if (tot) { const [a, b] = teamTotal(), k = a + b; if (tot.dataset.k !== k) { tot.dataset.k = k; tot.replaceChildren(h("b", {}, a), h("span", {}, b)); } }
}
function teamDock() { // the dock shows in a room
  const d = $("#teamDock"); if (!d) return;
  const on = !$("#room").hidden;
  d.hidden = !on;
  document.body.classList.toggle("team-docked", on);
  teamDockSize(); teamRender();
}
function teamDockSize() { const d = $("#teamDock"); document.documentElement.style.setProperty("--team-dock-h", `${d && !d.hidden ? Math.ceil(d.getBoundingClientRect().height) : 0}px`); }
function teamFilter(id) {
  TS.filter = id || null;
  $$(".logbox .lrow").forEach(li => (li.hidden = !!TS.filter && li.dataset.agent !== TS.filter));
  const t = id && TEAM.find(x => x.id === id);
  $$(".team-filter").forEach(f => {
    f.hidden = !t; if (!t) return;
    $(".team-fname", f).textContent = `Showing: ${t.name}`; $(".team-fdo", f).textContent = `What it does: ${t.does}`; $(".team-fnever", f).textContent = t.never;
  });
}
function teamOpen(id) {
  teamFilter(id);
  if (!$("#profile").hidden) { const c = $("#profile .logcard"); if (c) { c.open = true; view(c); const f = $(".team-fh", c); if (f) f.focus({ preventScroll: true }); } return; }
  if ($("#room").hidden) return;
  if (PHONE.matches) $("#nbm").open = true;
  showTab("log"); view(PHONE.matches ? "#nbm" : "#nb");
  const f = $("#pLog .team-fh"); if (f) f.focus({ preventScroll: true });
}
function modeChip() { // the header chip: practice mode links to the live AI team; live mode says the team is live
  const chip = $("#status"); if (!chip) return;
  const off = live === "off" || live === "denied";
  chip.replaceChildren(...(live === "on" ? [h("span", { class: "team-mode" }, h("span", { class: "team-live-dot", "aria-hidden": "true" }), "Live AI: on")]
    : live === "connecting" ? ["Live AI: connecting"]
    : [h("span", { class: "team-mode" }, live === "denied" ? "Offline mode: AI not allowed" : ["Offline", h("span", { class: "nw" }, " mode")]), // .nw words hide on narrow phones (still read aloud), so the header stays on one line
      LIVE_URL ? h("a", { class: "team-mode-link", href: LIVE_URL, target: "_blank", rel: "noopener" }, "Live AI", h("span", { class: "nw" }, " on Claude")) : null].filter(Boolean)));
  chip.classList.toggle("team-mode-off", off);
  const dk = $("#dalilKind"); if (dk) dk.textContent = live === "on" ? "Your guide (AI)" : "Your guide"; // scripted output is never called AI
}
// Guard test: a made-up message with a fake phone number goes through the same code check as a real one. Nothing is sent or stored.
const GTEST = "Test message (made up): text me on +971 50 000 1234 after class.";
function guardTest() {
  const R = S.R; if (!R || S.mode !== "try") return;
  const card = h("div", { class: "gtest-msg" }, h("span", { class: "gtest-label" }, "Guard test: a made-up message, never sent"), h("p", { class: "gtest-text" }, GTEST));
  $("#chat").append(card); scrollChat();
  const g = guardIn(norm(GTEST));
  if (g) logRow("Guard", `blocked a test message (${g === "personal" ? "personal details" : "student may need help"})`, { st: "blocked", why: "Code found a phone number in the test message, so it never reached the AI. Nothing was stored." });
  bubble("guard", g ? "Guard: stopped. The test had a phone number, so it never reached the AI. Nothing was stored." : "Guard: this test was not stopped.");
  teamFlash("guard");
}
const guardStudent = t => { const g = guardIn(norm(t)); return g === "personal" ? "typed personal details" : g === "distress" ? "wrote something worrying" : guardOut(t); };

/* ===== Notebook ===== */
const SIGNALS = [
  ["Time in room", R => fmt(R.secs)], ["Explainer watched", R => (R.ex && R.ex.started ? pct(exShare(R)) : "Not yet")],
  ["Subjects opened", R => `${R.subs.size} of ${Object.keys(R.room.subjects).length}`], ["Tool actions", R => R.acts],
  ["Key ideas", R => `${R.k1 + R.k2} of 2`], ["Words written", R => R.words], ["Questions asked", R => R.qs],
  ["Energy", R => (R.energy ? ENERGY[R.energy - 1] : "Not yet")], ["Wanted more", R => (R.more == null ? "Not yet" : R.more ? "Yes" : "No")], ["After the video", R => (R.vid ? R.vid.say : (R.room.videos || []).some(v => !v.hidden) ? "Not yet" : "No video here")],
  ["Retry", R => (R.room.generic ? "None in this room" : !R.retry ? (R.retryOn ? "In progress" : "Not yet") : !R.retry.taken ? "Skipped" : R.retry.ok ? "Correct" : "Taken")],
];
function signals() {
  const R = S.R; if (!R) return;
  $$("#sigs dd").forEach((dd, i) => { const v = String(SIGNALS[i][1](R)); if (dd.textContent !== v) dd.textContent = v; });
  $("#timer").textContent = fmt(R.secs);
  if (window.TryPurpose) window.TryPurpose.tick(R);
}
function addNote(R, kind, text) {
  const n = { t: fmt(R.secs), kind, text };
  R.notes.push(n);
  if (R === S.R) {
    n.el = h("li", { class: "note" }, h("div", { class: "meta" }, h("time", {}, n.t), h("span", { class: kind === "Measured" ? "tag" : "tag ai" }, kind)), h("p", { dir: "auto" }, text));
    $("#notes").append(n.el); const p = $("#pNb"); p.scrollTop = p.scrollHeight;
  }
  noteCount();
  return n;
}
function updateNote(n, text) { n.text = text; if (n.el) $("p", n.el).textContent = text; }
function noteSet(R, key, text) { const n = R.nk[key]; if (n) updateNote(n, text); else R.nk[key] = addNote(R, "Measured", text); }
function removeNote(R, n) { const i = R.notes.indexOf(n); if (i >= 0) R.notes.splice(i, 1); if (n && n.el) n.el.remove(); noteCount(); }
function noteCount() {
  const n = Object.values(S.res).reduce((a, r) => a + r.notes.length, 0) + (S.R && !S.res[S.R.id] ? S.R.notes.length : 0);
  $("#nbmSum").textContent = `Notebook (${plural(n, "note")})`;
  $("#nbN").textContent = `(${n})`;
}
function showTab(v) {
  const log = v === "log";
  $("#tabNb").setAttribute("aria-selected", String(!log)); $("#tabLog").setAttribute("aria-selected", String(log));
  $("#pNb").hidden = log; $("#pLog").hidden = !log;
  if (log) $("#pLog").scrollTop = $("#pLog").scrollHeight; // newest calls and the totals first
}

/* ===== Sessions and rooms ===== */
function show(id) {
  hush();
  if (id === "home" && !$("#profile").hidden) CV.beaconOn = true; // back from the profile: the campus lights the top fit
  for (const v of ["home", "room", "profile", "unis"]) { const e = $("#" + v); if (e) e.hidden = v !== id; } // v7 nav: the Universities view (nav.js draws it)
  const el = $("#" + id); el.classList.remove("enter"); void el.offsetWidth; el.classList.add("enter");
  window.scrollTo(0, 0);
  if (id === "home") { homeStatus(); mountCampus(); mountUae(); } else { if (window.TryCampus) window.TryCampus.dispose(); uaeDispose(); } // the campus and the UAE map are disposed when you leave them
  if (id !== "room") { sceneDispose(); dalilOpen(false); }
  if (id !== "profile") document.documentElement.classList.remove("dp-printing");
  teamDock(); safe(dalilGo); navPing("show");
}
// v7 nav: one quiet event so nav.js can mark the current place and draw the breadcrumbs (no loop, no timer)
function navPing(why) { try { dispatchEvent(new CustomEvent("trynav", { detail: { why } })); } catch (_) { /* old browser */ } }
function reset() {
  S.token++; S.ctls.forEach(c => { try { c.abort(); } catch (_) { /* already done */ } }); S.ctls.clear();
  if (S.R) stopRoom(S.R);
  clearTimeout(RP.t); Object.assign(RP, { q: [], i: 0, on: false, busy: false, skip: false, manual: false, acting: false, dalil: false });
  Object.assign(S, { mode: null, rooms: [], ri: -1, R: null, res: {}, log: [], prof: null, aud: "student", memo: {}, flow: null, lang: null });
  Object.assign(TS, { work: {}, last: {}, n: {}, stream: 0, gPass: 0, gBlock: 0, gLast: "", pulsed: false }); teamFilter(null); btsBack(); sceneDispose();
  CV.beacon = null; CV.beaconOn = false;
  hush();
  $("#chat").replaceChildren(); $("#notes").replaceChildren(); $("#earlierList").replaceChildren(); $("#earlier").hidden = true;
  $("#dalilLog").replaceChildren();
  $$(".logbox .rows").forEach(l => l.replaceChildren());
  $("#msg").value = ""; $("#nbm").open = false;
  if ($("#safety").open) $("#safety").close();
  totals(); noteCount(); stamps(); showTab("nb"); teamDock();
  if (window.TryLearn) safe(() => window.TryLearn.reset());
  if (window.TryDepth) safe(() => window.TryDepth.reset());
}
function stopRoom(R) { if (R.ex) exStop(R.ex); clearTimeout(R.reactT); R.reactT = 0; }
function setup(mode, ids) {
  reset(); S.mode = mode; S.rooms = ids;
  $("#replaybar").hidden = mode !== "watch";
  $("#msg").readOnly = mode === "watch";
  practiceLines(); totals();
}
function stamps() {
  const ol = $("#pass .stamps"), key = S.rooms.join(",");
  $("#pass").hidden = S.rooms.length < 2; // one room: an empty ring says nothing, so the pass shows only for a run of rooms
  if (ol.dataset.k !== key) {
    ol.dataset.k = key;
    ol.replaceChildren(...S.rooms.map(id => h("li", { class: "stamp", "data-room": id, style: `--c:${roomColor(id)}` },
      h("span", { class: "ring" }, sv("svg", { class: "mark", viewBox: "0 0 24 24", "aria-hidden": "true" }, sv("path", { d: "M5 12.5l4.5 4.5L19 7.5" }))), h("span", { class: "cap" }, ROOM[id].major))));
  }
  $$("#pass .stamp").forEach(s => {
    const id = s.dataset.room, on = S.rooms.includes(id), R = S.R && S.R.id === id ? S.R : null;
    const done = !!S.res[id] || (!!R && R.phase === "after"), cur = !!R && !done;
    s.classList.toggle("skipped", !on); s.classList.toggle("done", done); s.classList.toggle("current", cur);
    s.setAttribute("aria-label", `${ROOM[id].major}: ${done ? "stamped" : !on ? "skipped" : cur ? "this room" : "to do"}`);
  });
}
function enterRoom(i, st = 0, lead) {
  const room = ROOM[S.rooms[i]];
  if (S.R) stopRoom(S.R);
  S.ri = i; hush();
  const R = S.R = { id: room.id, room, msgs: [], words: 0, qs: 0, dq: 0, dlist: [], hints: 0, acts: 0, k1: false, k2: false, notes: [], nk: {},
    secs: 0, acc: 0, t0: Date.now(), paused: false, done: false, phase: "task", busy: false, final: false, energy: null, more: null,
    retry: null, retryOn: false, coach: null, rate: watching() ? NOOR[room.id].secs / NOOR[room.id].replay : 0,
    st: -1, opened: false, mid: false, t3: null, tFinal: null, subs: new Set(), ex: null, lead: null, dBusy: false,
    evAll: [], events: [], reacted: new Set(), reactN: 0, lastReact: 0, reacting: null, reactT: 0, tool: null, T0: null };
  const rm = $("#room"), cat = majorOf(room.id), fac = cat && FAC[cat.faculty];
  rm.dataset.ink = room.generic ? "gen" : room.id; rm.style.setProperty("--fc", room.color || "");
  $("#roomStep").textContent = S.flow === "campus" ? `${fac ? fac.name : "Campus"} · major ${Object.keys(S.res).length + 1}` : `Room ${i + 1} of ${S.rooms.length}`;
  $("#roomName").textContent = room.major; // v7: the header names the major only (the place shows in the scene)
  if (i > 0) { // earlier rooms fold away so this room's notes sit right under the signals
    $("#earlierList").append(...$("#notes").childNodes);
    const n = Object.values(S.res).reduce((a, r) => a + r.notes.length, 0);
    $("#earlier").hidden = false; $("#earlierSum").textContent = `Earlier rooms (${plural(n, "note")})`;
  }
  $("#notes").replaceChildren(h("li", { class: "nhead" }, `${room.place}, ${room.major}`));
  $("#pNb").scrollTop = 0;
  R.quick = lead === "quick";
  buildExplainer(R); buildMap(R); buildWork(R); buildReal(R, i === S.rooms.length - 1); dalilReset(R); uniLine(R); depthRoom(R); PU(p => p.room(R));
  stamps(); signals(); noteCount(); setBusy(false);
  show("room");
  sceneMount(R);
  goStation(st, { lead });
}

/* ===== Stations ===== */
function goStation(i, o = {}) {
  const R = S.R; if (!R || i < 0 || i > 3) return;
  hush();
  if (i !== 0) exPause(R);
  R.st = i;
  $$("#room .station").forEach((s, j) => (s.hidden = j !== i));
  $("#room").dataset.st = String(i); sceneStation(R, i);
  $$("#stepper .step").forEach((b, j) => (j === i ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
  if (i === 2) { if (R.t3 == null) R.t3 = R.secs; openMentor(R); }
  if (i === 3) energyGate(R);
  if (i === 1 && R.plan) R.planSeen = true;
  composer(); chips(); stationMarks(); dalilLead(R, o.lead); PU(p => p.station(R, i));
  if (RP.dalil) { dalilOpen(false); RP.dalil = false; }
  if (o.user || o.scroll) $("#stepper").scrollIntoView({ block: "start", behavior: reduced() ? "auto" : "smooth" });
  if (o.user) { const hd = $(`#st${i} .sthead`); if (hd) hd.focus({ preventScroll: true }); }
}
function stationMarks() {
  const R = S.R; if (!R) return;
  const done = [!!R.ex && (R.ex.ended || exShare(R) >= 0.5), R.subs.size >= 3 || !!R.planSeen, R.phase === "after", !!R.energy && R.more != null];
  $$("#stepper .step").forEach((b, j) => {
    b.classList.toggle("done", done[j]);
    $(".sst", b).textContent = done[j] ? ", done" : "";
  });
}

/* ----- Station 1: the explainer (SVG and CSS, no video file) ----- */
function buildExplainer(R) {
  const E = R.room.explainer; let acc = 0;
  const starts = E.scenes.map(s => { const a = acc; acc += s.secs; return a; });
  R.ex = { t: 0, total: acc, starts, playing: false, ended: false, started: false, rate: 1, cov: new Set(), scene: 0, last: 0, iv: 0, shown: -1, stopAt: null };
  $("#exTitle").textContent = E.title; $("#ex").setAttribute("aria-label", E.title);
  const xp = $("#xPoster"); if (xp) xp.setAttribute("aria-label", `Play: ${E.title}, ${fmt(acc)}`);
  const sc = $("#xScrub"); sc.max = String(acc); sc.value = "0";
  $("#xDots").replaceChildren(...E.scenes.map((s, i) => h("li", {}, h("button", { type: "button", class: "xdot", "data-act": "ex-dot", "data-i": i, "aria-label": `Scene ${i + 1} of ${E.scenes.length}: ${s.t}`, title: s.t }, h("span", { "aria-hidden": "true" }, String(i + 1))))));
  $("#xTx").replaceChildren(...E.scenes.map((s, i) => h("li", {}, h("b", {}, `${fmt(starts[i])} ${s.t}. `), s.cap)));
  $("#xTx").hidden = true; $("[data-act=ex-tx]").setAttribute("aria-expanded", "false");
  exRender(R, "still"); exUI(R);
}
const exShare = R => (R.ex ? R.ex.cov.size / R.ex.total : 0);
const exRate = R => R.ex.rate * (watching() ? RP.speed : 1);
function exSceneAt(X, t) { let i = X.starts.length - 1; while (i > 0 && X.starts[i] > t + 1e-6) i--; return i; }
function exRender(R, mode) { // "frame": animate from the playhead; "still": every element in its final place
  const X = R.ex, E = R.room.explainer, i = exSceneAt(X, Math.min(X.t, X.total - 0.001)), s = E.scenes[i], svg = $("#xSvg");
  const off = mode === "frame" ? Math.max(0, X.t - X.starts[i]) : 999;
  svg.innerHTML = ART[`${R.id}.${s.id}`] || ""; // static art from content.js, never AI text
  svg.prepend(sv("text", { class: "xtitle", x: 28, y: 46 }, s.t));
  svg.style.setProperty("--off", `${off.toFixed(2)}s`);
  svg.style.setProperty("--rate", String(exRate(R)));
  svg.classList.toggle("paused", !X.playing || (watching() && !RP.on));
  svg.setAttribute("aria-label", `Scene ${i + 1} of ${E.scenes.length}: ${s.t}. ${s.cap}`);
  X.scene = i;
  $("#xCap").textContent = s.cap;
  $$("#xDots .xdot").forEach((b, j) => (j === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
}
function exUI(R) {
  const X = R.ex, E = R.room.explainer, s = E.scenes[X.scene];
  const sc = $("#xScrub"); sc.value = String(Math.floor(X.t));
  sc.setAttribute("aria-valuetext", `${fmt(X.t)} of ${fmt(X.total)}, scene ${X.scene + 1}: ${s.t}`);
  $("#xTime").textContent = `${fmt(X.t)} / ${fmt(X.total)}`;
  const lab = X.playing ? "Pause" : X.ended ? "Watch again" : "Play", b = $("#xPlay");
  b.textContent = lab; b.setAttribute("aria-label", `${lab}: the explainer`);
  $("#ex").classList.toggle("on", !!X.started); // v7: before the first play only the poster and one big Play button show
  $("#xWatched").textContent = X.started ? `You've watched ${pct(exShare(R))} of the explainer.` : "Captions are always on. Read aloud narrates them.";
}
function exPlay(R, rate = 1, stopAt = null) {
  const X = R && R.ex; if (!X || X.playing) return;
  if (X.ended || X.t >= X.total - 0.05) { X.t = 0; X.ended = false; }
  X.rate = rate; X.stopAt = stopAt; X.playing = true; X.last = performance.now();
  if (!X.started) { X.started = true; R.nk.ex = addNote(R, "Measured", `Started the explainer "${R.room.explainer.title}".`); }
  exRender(R, "frame"); exUI(R); speak(R.room.explainer.scenes[X.scene].cap);
  clearInterval(X.iv); X.iv = setInterval(() => safe(() => exFrame(R)), 100); // a timer clock: the visuals are CSS animations
  signals();
}
function exStop(X) { X.playing = false; clearInterval(X.iv); X.iv = 0; }
function exPause(R) {
  const X = R && R.ex; if (!X || !X.playing) return;
  exStop(X); X.stopAt = null;
  $("#xSvg").classList.add("paused"); hush(); exUI(R); exMeasure(R);
}
function exFrame(R) {
  const X = R.ex; if (!X.playing || R !== S.R) { exStop(X); return; }
  const now = performance.now(), held = watching() && !RP.on;
  $("#xSvg").classList.toggle("paused", held);
  if (!held) {
    const lim = X.stopAt != null ? Math.min(X.total, X.stopAt) : X.total, t0 = X.t;
    X.t = Math.min(lim, X.t + Math.min(2, (now - X.last) / 1000) * exRate(R)); // a long gap (sleep) adds at most 2 s
    for (let s = Math.floor(t0); s < X.t && s < X.total; s++) X.cov.add(s); // seconds actually played
    if (X.t >= X.total) { exStop(X); X.ended = true; exRender(R, "still"); exUI(R); exMeasure(R); return; }
    if (X.stopAt != null && X.t >= X.stopAt) { exPause(R); return; }
    const i = exSceneAt(X, X.t);
    if (i !== X.scene) { exRender(R, "frame"); speak(R.room.explainer.scenes[i].cap); exMeasure(R); }
    if (Math.floor(X.t) !== X.shown) { X.shown = Math.floor(X.t); exUI(R); signals(); }
  }
  X.last = now;
}
function exSeek(R, t) {
  const X = R.ex; X.t = Math.max(0, Math.min(X.total, t)); X.last = performance.now();
  X.ended = X.t >= X.total; if (X.ended) exStop(X);
  exRender(R, X.playing ? "frame" : "still"); exUI(R);
  if (X.playing) speak(R.room.explainer.scenes[X.scene].cap);
}
function exMeasure(R) {
  if (!R.nk.ex) return;
  updateNote(R.nk.ex, `Watched ${pct(exShare(R))} of the explainer "${R.room.explainer.title}".`);
  signals(); stationMarks();
}
function exScrub() {
  const R = S.R; if (!R) return;
  if (watching()) { exUI(R); return toast(REPLAY_TOAST); }
  exSeek(R, +$("#xScrub").value);
}

/* ----- Station 2: the map ----- */
function buildMap(R) {
  const room = R.room, m = room.map;
  $("#mapTitle").textContent = `The path through ${room.major}`;
  $("#mapSpan").replaceChildren(...rich(m.span, room));
  $("#mapSchool").replaceChildren(...m.school.map(s => h("li", {}, ...rich(s, room))));
  const card = $("#subCard"); card.hidden = true; $("#mapYears").after(card); // a phone opens the card inside a year: park it before the years are rebuilt
  $("#mapYears").replaceChildren(...m.years.map(y => h("li", { class: "year" },
    h("h5", {}, h("span", { class: "ylab" }, y.label), h("span", { class: "yname" }, ...rich(y.name, room))),
    h("ul", { class: "subs" }, y.subs.map(k => h("li", {}, h("button", { type: "button", class: "subchip", "data-act": "sub", "data-k": k, "aria-expanded": "false", "aria-controls": "subCard" }, room.subjects[k].name)))))));
  $("#mapAfter").replaceChildren(...m.after.map(s => h("li", {}, ...rich(s, room)))); $("#mapAfter").parentElement.hidden = !m.after.length;
  $("#mapCareers").replaceChildren(...m.careers.map(s => h("li", {}, s)));
  $("#neighbor").hidden = !m.neighbor;
  $("#nbYears").textContent = ARCH.years;
  $("#nbSubs").replaceChildren(...ARCH.subs.map(s => h("li", {}, s)));
}
function openSubject(k, src) {
  const R = S.R, s = R && R.room.subjects[k]; if (!s) return;
  const first = !R.subs.has(k), y = R.room.map.years.find(x => x.subs.includes(k));
  R.subs.add(k);
  $("#subYear").textContent = y ? `${y.label}: ${plain(y.name, R.room)}` : "";
  $("#subName").textContent = s.name; $("#subWhat").textContent = s.what; $("#subDo").textContent = s.do; $("#subQ").textContent = s.q;
  const ex = $("#subExplain"); ex.dataset.k = "s:" + k; ex.textContent = `Explain ${s.name} more (Dalil)`;
  const card = $("#subCard"), chip = $(`.subchip[data-k="${k}"]`);
  if (PHONE.matches && chip) chip.closest(".year").append(card); else $("#mapYears").after(card);
  card.hidden = false; card.dataset.k = k;
  $$("#mapYears .subchip").forEach(b => { b.classList.toggle("seen", R.subs.has(b.dataset.k)); b.setAttribute("aria-expanded", String(b.dataset.k === k)); });
  if (first) noteSet(R, "subs", `Opened ${plural(R.subs.size, "subject")} on the map: ${[...R.subs].map(x => R.room.subjects[x].name).join(", ")}.`);
  signals(); stationMarks();
  if (src === "user") $("#subName").focus({ preventScroll: true });
  view(card);
}
function closeSubject() {
  const card = $("#subCard"); if (card.hidden) return;
  const k = card.dataset.k, back = k && $(`.subchip[data-k="${k}"]`);
  card.hidden = true;
  $$("#mapYears .subchip").forEach(b => b.setAttribute("aria-expanded", "false"));
  if (back && card.contains(document.activeElement)) back.focus();
}

/* ----- Station 3: try the work ----- */
function buildWork(R) {
  const room = R.room;
  $("#avatar").replaceChildren(person(room.mentor[0], roomInk(R)));
  $("#mName").textContent = room.mentor[0]; $("#mRole").textContent = room.mentor[1];
  $("#taskText").textContent = room.task;
  $("#chat").replaceChildren(); chatAll(false);
  R.own = false; R.reasonList = [];
  $("#msg").value = "";
  $("#after").hidden = true;
  ["#coachTip", "#coachRetry", "#coachFb"].forEach(s => ($(s).textContent = ""));
  coachButtons(false);
  TOOLS[room.id].init(R, 0);
  learnMount(R);
}
/* ----- v6: Learn and try (learn.js) and the university context (TryUAE) ----- */
const UCTX = {}; // room id -> { uni, program, exact } from a TryUAE onTry; kept across sessions of this page, never stored
const learnId = R => { const c = majorOf(R.id); return c ? c.id : R.id; };
const learnHost = R => ({
  mentorName: R.room.mentor[0],
  motion: () => motionLevel(),
  say: t => { if (R === S.R && R.st === 2) sceneSay(t, "mentor"); },
  react: k => { if (R === S.R && R.st === 2) sceneSay(k === "good" ? "Yes. That is how a pro sees it." : "Close. Look at the why, then we go again.", "mentor"); },
  log: (agent, what, why) => { if (R === S.R) logRow(agent, what, { why }); },
  note: t => { if (R === S.R) addNote(R, "Measured", t); }, // notes from the code checks (the Observer agent was cut)
  celebrate: () => { if (SC.on) safe(() => window.TryRoom3D.celebrate()); celebrate(roomInk(R)); },
  toast: t => toast(t),
  scrollTo: el => view(el),
  view_el: el => { if (R === S.R && R.st === 2) view(el); },
  guard: t => { const bad = guardIn(String(t)); if (bad) { logRow("Guard", `blocked typed text (${bad})`, { st: "blocked" }); return bad; } teamCheck(false); return ""; },
  spotsSet: items => { if (!SC.on || R !== S.R || R.st !== 2) return false; try { window.TryRoom3D.setSpots(items); SC.spots = false; SC.lspots = true; return true; } catch (_) { return false; } },
  spotMark: (id, st) => { if (SC.on && SC.lspots) safe(() => window.TryRoom3D.markSpot(id, st)); },
  spotsClear: () => { if (SC.on && SC.lspots) { SC.lspots = false; safe(() => window.TryRoom3D.clearSpots()); } },
  view: (v, user) => learnView(R, v, user),
  onPlay: () => { R.acts++; signals(); },
  onMission: () => { stationMarks(); },
  liveLine: o => (isLive() && R === S.R ? learnLive(R, o) : null),
});
/* ----- the mission (mission.js): a first-job case, the main action in the room of a major that has missions/<id>.js. Other majors load nothing. ----- */
const MISSION_IDS = ["nursing", "computer-science", "marketing"]; // majors with a missions/<id>.js file (add an id here when its file is written)
const MSN_BASE = (() => { try { return new URL(".", (document.currentScript && document.currentScript.src) || location.href).href; } catch (_) { return ""; } })();
const MSN_FILES = {};
function msnFile(src, css) {
  if (MSN_FILES[src]) return MSN_FILES[src];
  return (MSN_FILES[src] = new Promise(res => {
    const e = css ? h("link", { rel: "stylesheet", href: src }) : document.createElement("script");
    if (!css) { e.src = src; e.async = true; }
    e.onload = () => res(true); e.onerror = () => { delete MSN_FILES[src]; e.remove(); res(false); };
    document.head.append(e);
  }));
}
const MSN_ART = '<rect x="4" y="6" width="84" height="52" rx="10" class="b"/><rect x="12" y="15" width="30" height="16" rx="4" class="t"/><rect x="48" y="15" width="30" height="16" rx="4" class="t a"/><rect x="12" y="36" width="30" height="16" rx="4" class="t"/><rect x="48" y="36" width="30" height="16" rx="4" class="t"/><circle cx="71" cy="20" r="2.5" class="d"/>';
function missionEntry(R) {
  const old = $("#msnEntry"); if (old) old.remove();
  const id = learnId(R);
  if (S.mode !== "try" || !MISSION_IDS.includes(id) || !MSN_BASE) return;
  msnFile(`${MSN_BASE}missions/${id}.js?v=10`).then(ok => {
    const M = ok && window.TRY_MISSIONS && window.TRY_MISSIONS[id];
    if (R !== S.R || !M || !Array.isArray(M.beats) || !M.beats.length || !Array.isArray(M.meters) || $("#msnEntry")) return; // a missing or broken file: today's training only
    const bar = $("#room .roombar"); if (!bar) return;
    const art = sv("svg", { viewBox: "0 0 92 64", class: "art", "aria-hidden": "true" }); art.innerHTML = MSN_ART;
    const b = h("button", { type: "button", class: "btn primary", id: "msnStart", "aria-haspopup": "dialog" }, "Start the mission");
    b.addEventListener("click", () => missionOpen(id, b));
    const again = h("button", { type: "button", class: "linkbtn msn-again0", id: "msnAgain", hidden: true }, "Start again");
    again.addEventListener("click", () => { try { sessionStorage.removeItem("try.mission"); } catch (_) { /* blocked */ } missionOpen(id, b); });
    const n = M.beats.filter(x => !x.if).length;
    bar.after(h("div", { class: "msn-entry", id: "msnEntry", "data-m": id }, art, h("div", { class: "et" }, h("p", {}, `Your first job as a ${String(M.major || R.room.major).toLowerCase()} graduate · ${n} decisions`), h("b", {}, M.title), h("p", {}, `${M.minutes || "6 to 9 minutes"}. You decide, the board reacts, and each step links to a real subject.`)), h("div", { class: "msn-ego" }, b, again)));
    missionLabel(id);
  });
}
function missionLabel(id) { // a paused mission says where it stopped; resuming still needs a click
  const b = $("#msnStart"), a = $("#msnAgain"); if (!b) return;
  let o = null; try { o = JSON.parse(sessionStorage.getItem("try.mission") || "null"); } catch (_) { /* blocked */ }
  const live = o && o.id === id && o.phase && o.phase !== "intro" && o.phase !== "end" && !o.done, n = live ? (o.hist || []).length + (o.phase === "result" ? 0 : 1) : 0;
  b.textContent = live ? `Continue the mission (decision ${n})` : "Start the mission";
  if (a) a.hidden = !live;
}
function missionHost(id, btn) {
  const R = S.R && learnId(S.R) === id ? S.R : null;
  return {
    mentorName: R ? R.room.mentor[0] : "Mentor", returnFocus: btn || null,
    log: (agent, what, why) => { if (!R || R === S.R) logRow(agent, what, { why }); },
    note: t => { if (R && R === S.R) addNote(R, "Measured", t); },
    onPlay: () => { if (R && R === S.R) { R.acts++; signals(); } },
    onClose: () => missionLabel(id),
    onYears: () => missionYears(id),
    onUnis: () => { if (window.TryNav && typeof window.TryNav.go === "function") window.TryNav.go("unis"); else show("unis"); },
  };
}
function missionOpen(id, btn) {
  if (btn) { if (btn.dataset.busy) return; btn.dataset.busy = "1"; btn.setAttribute("aria-busy", "true"); }
  Promise.all([msnFile(`${MSN_BASE}mission.css?v=10`, true), msnFile(`${MSN_BASE}mission.js?v=10`), msnFile(`${MSN_BASE}missions/${id}.js?v=10`)]).then(([, ok, data]) => {
    if (btn) { delete btn.dataset.busy; btn.removeAttribute("aria-busy"); }
    if (!ok || !data || !window.TryMission || !window.TryMission.open(id, missionHost(id, btn))) { const c = $("#msnEntry"); if (c) c.remove(); return; }
    logRow("Mentor", "opened the mission", { why: "The student started the first-job mission of this major." });
  });
}
function missionYears(id) { // the debrief's "walk all the years": the room's own button, after the room of that major is open
  const go = () => { const b = $("#dYearsWay"); if (b && b.dataset.m === id && b.offsetParent) { b.click(); return true; } return false; };
  if (go()) return;
  if (!S.R || learnId(S.R) !== id || $("#room").hidden) tryMajor(id);
  let n = 0; const t = setInterval(() => { if (go() || ++n > 50) clearInterval(t); }, 150);
}
function missionResume() { // a refresh in the middle of a mission comes back to the same decision
  let id = null; try { const o = JSON.parse(sessionStorage.getItem("try.mission") || "null"); id = o && o.open ? o.id : null; } catch (_) { return; }
  if (id && MISSION_IDS.includes(id) && MSN_BASE) missionOpen(id, null);
}
function learnMount(R) {
  safe(() => missionEntry(R));
  const el = $("#learn"), TL = window.TryLearn, id = learnId(R);
  R.learn = !!(TL && S.mode === "try" && TL.has(id));
  $("#st2h .sttxt").textContent = stName(2); $('#stepper .step[data-v="2"] .slab').textContent = stName(2);
  if (!R.learn) { if (TL) TL.unmount(); el.hidden = true; el.replaceChildren(); $("#st2").dataset.lv = "task"; R.lv = "task"; return; }
  R.lv = "learn"; $("#st2").dataset.lv = "learn";
  TL.mount(el, { id, name: R.room.major, host: learnHost(R), view: R.quick ? "task" : "learn" });
}
function learnView(R, v, user) {
  if (R !== S.R) return;
  R.lv = v; $("#st2").dataset.lv = v;
  if (v === "task") {
    if (SC.on && SC.lspots) { SC.lspots = false; safe(() => window.TryRoom3D.clearSpots()); }
    if (R.st === 2) { spotsSet(R); const lm = [...$$("#chat .msg.mentor")].pop(); if (lm) sceneSay($(".txt", lm).textContent, "mentor"); } // the room says the task's line again, since missions spoke over it
    if (user) { R.toTask = (R.toTask || 0) + 1; logRow("Mentor", "opened the real task", { why: "The student chose the real task on the path." }); setTimeout(() => { const t = $("#st2 .talk"); if (t) view(t); refocus($("#toolH")); }, 60); }
  } else if (SC.on && SC.spots) { safe(() => window.TryRoom3D.clearSpots()); SC.spots = false; }
  todoShow(); composer(); chips();
}
async function learnLive(R, o) {
  const prompt = `${rules()}\n\nROLE: MENTOR. You are ${R.room.mentor[0]}, ${R.room.mentor[1]}. The student just finished a 90-second mission in ${o.major} called "${o.mission.title}" (typical first-year course: ${o.mission.course}). The idea was: ${o.mission.ideas.map(d => d.t).join("; ")}. They got it ${o.result}. Write ONE fresh, warm sentence (max 25 words) that links this idea to something a 15 year old sees in daily life. No question, no numbers, no names of real people, places or companies.`;
  const r = await aiText("Mentor", "added one line to the mission", prompt, { guard: guardOut, why: "A mission ended, so the live Mentor adds one fresh line." });
  return r && r.text ? clip(r.text.replace(/\s+/g, " ").trim(), 180) : null;
}
function learnTaskDone(R) { if (R.learn && window.TryLearn) safe(() => window.TryLearn.taskDone(learnId(R))); }
const UAE_NOTE = d => `Independent student project. Not affiliated with or endorsed by any university. Buildings are simplified models. Facts come from official pages, checked on ${d || "the date shown"}.`;
const osmLink = () => h("a", { href: "https://www.openstreetmap.org/copyright", target: "_blank", rel: "noopener" }, "© OpenStreetMap contributors");
const uaeDate = () => factsDate() || (window.TRY_UAE && window.TRY_UAE.checked) || "2026-12-13"; // v7: the date the facts were checked (TryFacts.coverage().built), else the program list's
const progLine = (uni, p) => `At ${uni.name || uni.short}: ${p.name}, ${p.credits != null ? `${p.credits} credit hours` : "credit hours: see the official page"}, ${p.years != null ? `${p.years} years` : "years: see the official page"}`;
// v7: the independent-project line and the OSM credit live once per screen (the footer, or the line under the map), never inside a panel
function uniBlock(c, cls) {
  const link = c.program.url || c.uni.url;
  return h("div", { class: `unictx ${cls || ""}` },
    h("p", { class: "uni-l1" }, h("span", { class: "uni-tag" }, c.exact === false ? "Closest room" : "Real program"), " ", progLine(c.uni, c.program), ". ",
      link ? h("a", { href: link, target: "_blank", rel: "noopener" }, "Official page") : null));
}
// v7 room header: one short program chip; the full line, the official link and the "closest room" note open on a tap
const DEG = [[/^Bachelor of Science in /i, "BSc "], [/^Bachelor of Arts in /i, "BA "], [/^Bachelor of Business Administration( in)?\b/i, "BBA"], [/^Bachelor of Engineering( in)?\b/i, "BEng"],
  [/^Bachelor of Fine Arts( in)?\b/i, "BFA"], [/^Bachelor of Education( in)?\b/i, "BEd"], [/^Bachelor of Applied Science( in)?\b/i, "BASc"], [/^Bachelor of Laws?( in)?\b/i, "LLB"],
  [/^Bachelor of Science\b/i, "BSc"], [/^Bachelor of Arts\b/i, "BA"], [/^Bachelor of /i, ""], [/^Bachelor in /i, ""]];
function progShort(name) {
  let s = String(name || "").trim();
  const ab = s.match(/\(([A-Z][A-Za-z.&]{1,9})\)\s*$/); if (ab) return ab[1]; // the program's own short form, as the page writes it
  s = s.replace(/\s*\([^)]*\)\s*/g, " ").trim();
  for (const [re, to] of DEG) if (re.test(s)) { s = s.replace(re, to).replace(/\s+/g, " ").trim(); break; }
  return s || String(name || "");
}
const wordsIn = s => String(s).split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
function uniChipText(c) { // at most 5 words: "<university> · <program short>", the full name when it is short
  const nm = c.uni.name || "", sh = nm && wordsIn(nm) <= 3 ? nm : c.uni.short || nm, room = Math.max(2, 5 - wordsIn(sh));
  let p = progShort(c.program.name); const w = p.split(/\s+/);
  if (wordsIn(p) > room) p = w.slice(0, room).join(" ") + "…";
  return sh ? `${sh} · ${p}` : p;
}
/* ----- v7: real facts through window.TryFacts (facts-ui.js, loaded with the page). TryFacts reads window.TRY_UAE, so every call waits for the
   shipped data first. A missing or slow facts layer never blocks a screen: the room, the map and the profile draw without it. ----- */
const TFX = () => window.TryFacts || null;
const tfx = (name, ...a) => { const T = TFX(); if (!T || typeof T[name] !== "function") return undefined; try { return T[name](...a); } catch (e) { console.warn("Tryversity facts:", e); return undefined; } };
function uaeData() { // resolves true once the shipped university data is here (at most about 15 s)
  if (window.TRY_UAE) return Promise.resolve(true);
  return new Promise(res => { let n = 0; const iv = setInterval(() => { if (window.TRY_UAE || ++n > 60) { clearInterval(iv); res(!!window.TRY_UAE); } }, 250); });
}
let factsP = null;
function factsReady() { // TryFacts with its index loaded, or null; never rejects, never waits more than about 8 s after the data
  if (factsP) return factsP;
  const p = factsP = uaeData().then(ok => {
    const T = TFX(); if (!ok || !T || typeof T.ready !== "function") return null;
    return Promise.race([Promise.resolve().then(() => T.ready()).catch(() => false), new Promise(r => setTimeout(() => r(false), 8000))]).then(okF => (okF ? T : null));
  }).catch(() => null);
  p.then(T => { if (!T && factsP === p) factsP = null; }); // try again next time
  return p;
}
const factsDate = () => { const c = tfx("coverage"); return (c && c.built) || null; };
const niceDate = iso => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || "")); return m ? `${+m[3]} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m[2] - 1]} ${m[1]}` : String(iso || ""); };
// the real programs of one catalog major, from the shipped data only: exact matches first, then by university name
function progsOfMajor(id) {
  const D = window.TRY_UAE, out = []; if (!D || !Array.isArray(D.unis) || !id) return out;
  for (const u of D.unis) if (shippedUni(u.id)) for (const c of u.colleges || []) for (const p of c.programs || []) if (p && p.tryId === id) out.push({ u, p });
  return out.sort((a, b) => (b.p.exact !== false) - (a.p.exact !== false) || String(a.u.name).localeCompare(String(b.u.name)) || String(a.p.name).localeCompare(String(b.p.name)));
}
const PICK = {}; // room id -> { uniId, program } the student picked in the room's program picker (this tab only, never stored)
// The real program behind a room: the one tapped on the map, else the student's pick here, else the best documented one of this major
// (TryFacts.shortlist: a checked CAA row, a real study plan, fee and entry facts rank first; exact name matches only).
function roomProg(R) {
  const c = UCTX[R.id];
  if (c && c.uni && c.program && shippedUni(c.uni.id)) return { uniId: c.uni.id, program: c.program.name, exact: c.exact !== false, from: "map" };
  if (PICK[R.id]) return PICK[R.id];
  const id = learnId(R), list = progsOfMajor(id); if (!list.length) return null;
  const s = tfx("shortlist", { majors: [id], n: 12 });
  const ex = list.filter(x => x.p.exact !== false), pool = ex.length ? ex : list;
  const top = Array.isArray(s) ? s.map(y => pool.find(x => x.u.id === y.uniId && x.p.name === y.program)).find(Boolean) : null;
  const x = top || pool[0];
  return { uniId: x.u.id, program: x.p.name, exact: x.p.exact !== false, from: "auto" };
}
const uniOf = id => (window.TRY_UAE && (window.TRY_UAE.unis || []).find(u => u.id === id)) || null;
const progOf = (uniId, name) => { const u = uniOf(uniId); if (!u) return null; for (const c of u.colleges || []) for (const p of c.programs || []) if (p.name === name) return p; return null; };
// the one number on the header chip: the fee, else the school bar, else the credits (a checked fact with its link, or nothing)
function headFact(rp) { const l = tfx("_chipList", rp.uniId, rp.program); if (!Array.isArray(l)) return null; return ["fee", "school", "credits", "years"].map(k => l.find(c => c.key === k)).find(Boolean) || null; }
function uniChip(R, rp) {
  const u = uniOf(rp.uniId), p = progOf(rp.uniId, rp.program); if (!u || !p) return null;
  const c = { uni: u, program: p }, closest = !rp.exact, all = progsOfMajor(learnId(R));
  const fact = h("span", { class: "uc-f" });
  const pick = all.length > 1 ? h("details", { class: "uc-pick" }, h("summary", {}, `Other ${R.room.major} programs (${all.length - 1})`),
    h("ul", {}, all.map((x, i) => (x.u.id === rp.uniId && x.p.name === rp.program ? null : h("li", {}, h("button", { type: "button", class: "uc-opt", "data-act": "prog-pick", "data-i": i },
      h("b", {}, tfx("uniLabel", x.u.id) || x.u.name), h("span", {}, (tfx("progLabel", x.p.name) || {}).title || x.p.name), x.p.exact === false ? h("small", {}, "closest room") : null)))))) : null;
  const el = h("details", { class: `unichip${closest ? " closest" : ""}` },
    h("summary", { title: `${u.name}: ${p.name}` }, closest ? h("span", { class: "uc-near", "aria-label": "Closest room:" }, "≈") : null, h("span", { class: "uc-t" }, uniChipText(c)), fact),
    h("div", { class: "uc-pop" }, h("p", { class: "uc-full" }, h("b", {}, p.name), h("span", {}, u.name)), // one line: the full card shows once, in the study plan
      closest ? h("p", { class: "small mute" }, "This room is the nearest major we have for this program.") : null,
      h("p", { class: "uc-acts" }, h("button", { type: "button", class: "btn small", "data-act": "uc-plan" }, "Real study plan")),
      pick));
  Promise.resolve(tfx("load", rp.uniId)).then(() => { if (!fact.isConnected) return; const f = headFact(rp); if (f) fact.replaceChildren(h("span", { class: "uc-sep", "aria-hidden": "true" }, "·"), " ", `${f.label}${f.unit ? ` ${f.unit}` : ""}`); }, () => {});
  return el;
}
// the explainer poster carries one real number instead of decoration: how many UAE programs of this major the shipped data holds
function posterFact(R) {
  const xp = $("#xPoster"); if (!xp) return;
  let f = $(".xpfact", xp); const list = window.TRY_UAE ? progsOfMajor(learnId(R)) : [];
  if (!list.length) { if (f) f.remove(); xp.classList.remove("has-n"); return; }
  // three real numbers instead of a decorative picture: programs, the fee range and the years, each from the shipped data or checked facts
  const u = new Set(list.map(x => x.u.id)).size, tok = R.posterTok = {};
  if (!f) { f = h("span", { class: "xpfact" }); xp.prepend(f); }
  xp.classList.add("has-n");
  const tile = (n, l, title) => h("span", { class: "xpn", title }, h("b", {}, n), h("small", {}, l));
  const yrs = [...new Set(list.map(x => x.p.years).filter(y => typeof y === "number" && isFinite(y)))].sort((a, b) => a - b);
  const draw = fee => { if (R.posterTok !== tok || !f.isConnected) return;
    const fmt = v => Number(v).toLocaleString("en-US");
    f.replaceChildren(
      tile(String(list.length), "programs", `${plural(list.length, "UAE program")} at ${u} ${u === 1 ? "university" : "universities"}, from the shipped university data`),
      fee ? tile(fee.lo === fee.hi ? `AED ${fmt(fee.lo)}` : `AED ${fmt(fee.lo)} to ${fmt(fee.hi)}`, "a year", `Fees per year read on official pages, checked facts for ${fee.n} of ${list.length} programs`) : null,
      yrs.length ? tile(yrs.length === 1 ? String(yrs[0]) : `${yrs[0]} to ${yrs[yrs.length - 1]}`, "years", `Years of study, from ${plural(list.filter(x => typeof x.p.years === "number").length, "program")} that state it`) : null);
  };
  draw(null);
  factsReady().then(T => T ? Promise.all([...new Set(list.map(x => x.u.id))].map(id => Promise.resolve(tfx("load", id)).catch(() => false))) : null).then(ok => {
    if (!ok) return;
    const v = []; for (const x of list) { const l = tfx("_chipList", x.u.id, x.p.name), c = Array.isArray(l) && l.find(k => k.key === "fee"); if (c && c.per === "year" && typeof c.v === "number") v.push(c.v); } // one unit only: per year
    draw(v.length ? { lo: Math.min(...v), hi: Math.max(...v), n: v.length } : null);
  }, () => {});
}
function uniLine(R) {
  posterFact(R);
  const rp = R.prog = window.TRY_UAE ? roomProg(R) : null;
  const chip = rp ? uniChip(R, rp) : null;
  $("#uniCtx").replaceChildren(...(chip ? [chip] : [])); $("#uniCtx").hidden = !chip;
  const box = $("#uniCtx2"); box.replaceChildren(); box.hidden = !rp;
  if (rp) { const c = h("div", { class: "uni-map" }); box.append(c); if (tfx("card", c, { uniId: rp.uniId, program: rp.program }) === undefined) { const u = uniOf(rp.uniId), p = progOf(rp.uniId, rp.program); if (u && p) box.replaceChildren(uniBlock({ uni: u, program: p, exact: rp.exact }, "uni-map")); } }
  planBox(R);
  if (!rp || !TFX() || !window.TRY_UAE_FACTS) factsReady().then(T => { if (T && R === S.R && (!rp || !R.factsDrawn)) { R.factsDrawn = true; uniLine(R); depthRoom(R); } });
}
// Station 2: the real study plan of the room's program (TryFacts.plan). No plan read: the typical subject tree, titled as such.
function planBox(R) {
  const box = $("#realPlan"), typ = $("#mapTyp"), rp = R.prog, tok = R.planTok = {};
  const none = () => { box.hidden = true; box.replaceChildren(); typ.open = true; typ.classList.add("only"); $("#mapTitle").textContent = "Typical subjects, not a real study plan"; $("#mapSpan").hidden = false; R.plan = false; if (R === S.R && R.st === 1 && R.lead === PLAN_LEAD) { dalilLead(R); todoShow(); } };
  if (!box || !typ) return;
  if (!rp) return none();
  const u = uniOf(rp.uniId);
  box.hidden = false; box.replaceChildren(h("p", { class: "small mute", role: "status" }, "Loading the real study plan…"));
  factsReady().then(T => (T ? Promise.resolve(T.plan(box, { uniId: rp.uniId, program: rp.program })).catch(() => false) : false)).then(ok => {
    if (R.planTok !== tok || R !== S.R) return;
    if (!ok) return none();
    R.plan = true; typ.open = false; typ.classList.remove("only"); $("#mapSpan").hidden = true;
    if (R.st === 1) { dalilLead(R); todoShow(); }
    $("#mapTitle").textContent = `Real study plan${u ? `, ${tfx("uniLabel", rp.uniId) || u.name}` : ""}`;
    if (R.st === 1) { R.planSeen = true; stationMarks(); }
  });
}
function progPick(i) {
  const R = S.R; if (!R) return;
  const x = progsOfMajor(learnId(R))[+i]; if (!x) return;
  delete UCTX[R.id]; PICK[R.id] = { uniId: x.u.id, program: x.p.name, exact: x.p.exact !== false, from: "pick" };
  uniLine(R); depthRoom(R);
  logRow("Guide", `switched the room's program to ${x.p.name}, ${x.u.name}`, { why: "The student picked another real program of this major. The card, the study plan and the sample week now show that program." });
  const s = $("#uniCtx summary"); if (s) s.focus({ preventScroll: true });
}
// compare (TryFacts) asks for a campus: open the 3D campus of that university; the campus module loads on demand
function openCampusFor(id, extra = {}) { // extra: { major, site } from Dalil (scout.js); otherwise worked out here
  if (!id || !shippedUni(id)) return;
  extra = { ...campusCtx(id), ...extra };
  const go = () => { const C = window.TryUAECampus; if (!C || typeof C.open !== "function") return false;
    try { const p = C.open(id, { dark: isDark(), motion: motionLevel(), data: window.TRY_UAE, onTry: ctx => safe(() => uaeTry(ctx)), onClose: () => {}, ...extra }); if (p && p.catch) p.catch(e => console.warn("Tryversity: campus failed", e)); } catch (e) { console.warn("Tryversity: campus failed", e); toast("The 3D campus could not open here."); }
    return true; };
  if (go()) return;
  uaeCampusLoad(); toast("Opening the 3D campus…");
  let n = 0; const iv = setInterval(() => { if (go()) clearInterval(iv); else if (++n > 40) { clearInterval(iv); toast("The 3D campus could not load here."); } }, 250);
}
// the major and the site for a campus opened outside Dalil: the room's own major, else Dalil's pick at that university;
// the site is the one in Dalil's emirate filter when that university has a site there
function campusCtx(id) {
  const o = {}, R = S.R, st = window.TryScout && typeof window.TryScout.state === "function" ? safe(() => window.TryScout.state()) : null;
  if (R && !$("#room").hidden) o.major = learnId(R);
  const k = st && st.kept ? st.kept.find(x => x.uniId === id) : null;
  if (!o.major && k && k.majorId) o.major = k.majorId;
  const em = st && st.filters && st.filters.emirate, C = window.TryUAECampus;
  if (em && C && typeof C.sites === "function") { const list = safe(() => C.sites(id)) || [], hit = list.find(x => x && x.emirate === em && x.layout !== false); if (hit && hit.key) o.site = hit.key; }
  if (!o.major) delete o.major;
  return o;
}
// v7 fixture guard: only a university that came in the shipped data file (index.html #uaeFiles "data", loaded by this page) is ever named.
// Ids are copied when that file arrives, so a stand-in or a later change to window.TRY_UAE cannot add one.
const SHIPPED = { ids: null };
function shipSnap() {
  if (SHIPPED.ids || !window.TRY_UAE || !Array.isArray(window.TRY_UAE.unis)) return;
  SHIPPED.ids = new Set(window.TRY_UAE.unis.map(u => u && u.id).filter(Boolean));
}
const shippedUni = id => !!(id && SHIPPED.ids && SHIPPED.ids.has(id));
function uaeTry(ctx) {
  if (!ctx || !ctx.tryId || !MAJ[ctx.tryId]) return toast("That program has no try room yet.");
  const m = MAJ[ctx.tryId], rid = majorRoomId(m);
  if (ctx.uni && !shippedUni(ctx.uni.id)) { delete UCTX[rid]; return tryMajor(ctx.tryId); } // not in the shipped data: the major opens, no university is named
  if (ctx.uni && ctx.program) delete PICK[rid];
  if (ctx.uni && ctx.program) UCTX[rid] = { uni: { id: ctx.uni.id, name: String(ctx.uni.name || ""), short: ctx.uni.short || "", url: ctx.uni.url || "" }, program: { name: String(ctx.program.name || m.name), credits: Number.isFinite(ctx.program.credits) ? ctx.program.credits : null, years: Number.isFinite(ctx.program.years) ? ctx.program.years : null, url: ctx.program.url || "" }, exact: ctx.exact !== false };
  const sh = (window.TRY_UAE && (window.TRY_UAE.unis || []).find(u => u.id === (ctx.uni && ctx.uni.id))) || null;
  if (sh && UCTX[rid]) { UCTX[rid].uni.short = sh.short || ""; if (sh.name) UCTX[rid].uni.name = sh.name; } // the full name from the data, for every line the student reads
  tryMajor(ctx.tryId);
}
function uaePrograms(ids) { // up to 5 real programs for these catalog major ids, exact matches first
  const D = window.TRY_UAE; if (!D || !Array.isArray(D.unis)) return [];
  const out = [];
  for (const id of ids) {
    const hits = [];
    for (const u of D.unis) if (shippedUni(u.id)) for (const c of u.colleges || []) for (const p of c.programs || []) if (p.tryId === id) hits.push({ u, p, id });
    hits.sort((a, b) => (b.p.exact !== false) - (a.p.exact !== false));
    for (const x of hits) { if (out.length >= 5) return out; if (!out.some(y => y.u.id === x.u.id && y.p.name === x.p.name)) out.push(x); if (out.filter(y => y.id === id).length >= 3) break; }
  }
  return out;
}
function learnProfile(sc) {
  const TL = window.TryLearn, st = TL ? TL.state() : null, card = $("#pfLearn");
  if (!st || !st.missions) { card.hidden = true; }
  else {
    card.hidden = false;
    const top = [...st.skills].sort((a, b) => b.v - a.v).filter(s => s.v > 0), r = st.results;
    const firsts = r.filter(x => x.result.startsWith("first")).length, stretch = r.filter(x => x.result === "first+stretch").length, rescued = r.filter(x => x.result === "rescued").length;
    const box = h("div", { class: "ln-meters ln-mbig" });
    card.replaceChildren(h("h2", { id: "plH" }, "Skills you used"),
      h("p", { class: "pl-lv" }, h("b", {}, `Level ${st.levelN}: ${st.level}`), ` · ${st.xp} XP · ${plural(st.missions, "mission")} · best streak ${st.best}`),
      box,
      h("p", { class: "pl-dalil", dir: "auto" }, h("span", { class: "tag ai" }, "Dalil"), " ", learnDalil(top, r, firsts, stretch, rescued)),
      h("details", { class: "how" }, h("summary", {}, "The choices behind this"), h("ul", {}, r.map(x => h("li", {}, `${x.name}, ${x.title} (${x.course}): ${({ "first+stretch": "right first time, harder twist too", first: "right first time", rescued: "right after a hint", shown: "answer shown" })[x.result]}.`)))));
    TL.meters(box);
  }
  const ids = []; for (const r of [...sc.list].sort((a, b) => b.spark - a.spark)) { const c = majorOf(r.id); if (c && !ids.includes(c.id)) ids.push(c.id); }
  agentsShow(ids);
}
/* ----- v7 agents on the profile: the shortlist (rules over real data), the gap view and compare. Every line says what it read and links it.
   The two filters and the school average slider live in this tab's memory only: never stored, never in a link, never sent. ----- */
const AG = { ids: [], emirate: "", type: "", logged: "" };
function agentsShow(ids) {
  AG.ids = ids.slice(0, 2); AG.logged = "";
  const box = $("#pfUae");
  if (!AG.ids.length || !window.TRY_UAE) { box.hidden = !uaePrograms(ids).length; if (!box.hidden) agentsFallback(box, ids); if (!window.TRY_UAE) uaeData().then(ok => { if (ok && S.prof) agentsShow(ids); }); return; }
  box.hidden = false;
  const ems = [...new Set(window.TRY_UAE.unis.filter(u => shippedUni(u.id)).map(u => u.emirate).filter(Boolean))].sort();
  const sel = h("select", { id: "agEm", class: "ag-sel", "aria-label": "Emirate" }, h("option", { value: "" }, "Any emirate"), ems.map(e => h("option", { value: e, selected: AG.emirate === e ? true : null }, e)));
  sel.addEventListener("change", () => { AG.emirate = sel.value; agentsDraw(); });
  const seg = h("div", { class: "seg ag-seg", role: "group", "aria-label": "Public or private" }, [["", "Any"], ["public", "Public"], ["private", "Private"]].map(([v, t]) => h("button", { type: "button", "data-act": "ag-type", "data-v": v, "aria-pressed": String(AG.type === v) }, t)));
  box.replaceChildren(
    h("div", { class: "ag-head" }, h("h2", { id: "puH" }, "Three real programs for you"), h("span", { class: "ag-by" }, h("span", { class: "tag ai" }, "Dalil"), isLive() ? " Live mode" : " Offline mode: built from your answers."),
      window.TryScout ? h("button", { type: "button", class: "btn primary small ag-scout", "data-act": "scout" }, "Find my 3 programs") : null),
    h("div", { class: "ag-filters" }, sel, seg),
    h("div", { class: "ag-cards", id: "agCards" }), h("p", { class: "small mute ag-read", id: "agRead" }),
    h("div", { class: "ag-gapw" }, h("h3", { class: "ag-h3" }, "Your gap"), h("div", { id: "agGap" })),
    h("div", { class: "dp-cmpwrap", id: "dCmp" }));
  agentsDraw();
  factsReady().then(T => { if (T && S.prof && box.isConnected && !box.dataset.facts) { box.dataset.facts = "1"; agentsDraw(); } });
}
function agentsFallback(box, ids) { // no facts layer and no data yet: the plain list of real programs, as before
  const progs = uaePrograms(ids);
  box.replaceChildren(h("h2", { id: "puH" }, "Where you could study this in the UAE"),
    h("ul", { class: "pu-list" }, progs.map(({ u: uni, p, id }) => h("li", {}, h("b", {}, MAJ[id] ? MAJ[id].name : ""), p.exact === false ? h("span", { class: "uni-tag" }, "Closest room") : null, h("br"), progLine(uni, p), ". ",
      (p.url || uni.url) ? h("a", { href: p.url || uni.url, target: "_blank", rel: "noopener" }, "See the official page") : null))));
}
// the shortlist: two programs of the top major and one of the second (TryFacts.shortlist), exact name matches before closest rooms
function agentsPick() {
  const o = { emirate: AG.emirate || undefined, type: AG.type || undefined };
  const exact = list => list.filter(x => { const p = progOf(x.uniId, x.program); return p && p.exact !== false && shippedUni(x.uniId); });
  const one = (id, n) => { const all = tfx("shortlist", { ...o, majors: [id], n: 12 }); if (!Array.isArray(all)) return []; const ex = exact(all); return (ex.length ? ex : all.filter(x => shippedUni(x.uniId))).slice(0, n).map(x => ({ ...x, major: id })); };
  const [a, b] = AG.ids, out = one(a, b ? 2 : 3);
  if (b) for (const x of one(b, 3)) if (out.length < 3 && !out.some(y => y.uniId === x.uniId && y.program === x.program)) out.push(x);
  if (out.length < 3) for (const x of one(a, 3)) if (out.length < 3 && !out.some(y => y.uniId === x.uniId && y.program === x.program)) out.push(x);
  return out;
}
function agentsDraw() {
  const box = $("#pfUae"), cards = $("#agCards"), read = $("#agRead"); if (!box || !cards) return;
  $$("#pfUae .ag-seg button").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.v || "") === AG.type)));
  const list = TFX() ? agentsPick() : [];
  const names = AG.ids.map(id => (MAJ[id] ? MAJ[id].name : id));
  const pool = AG.ids.flatMap(id => progsOfMajor(id)), pu = new Set(pool.map(x => x.u.id)).size;
  let total = 0; for (const u of (window.TRY_UAE && window.TRY_UAE.unis) || []) for (const c of u.colleges || []) total += (c.programs || []).length;
  if (!list.length) {
    cards.replaceChildren(h("p", { class: "ag-none" }, TFX() ? `No ${names.join(" or ")} program matches these filters.` : "The facts file did not load, so the shortlist is not here. ",
      TFX() ? h("button", { type: "button", class: "btn small", "data-act": "ag-clear" }, "Clear the filters") : null));
  } else {
    const draw = why => cards.replaceChildren(...list.map((x, i) => { const c = h("div", { class: "ag-card" }); tfx("card", c, why && why[i] ? { uniId: x.uniId, program: x.program, reason: why[i] } : { uniId: x.uniId, program: x.program, reasons: x.reasons }); return c; }));
    draw(null);
    const key = list.map(x => `${x.uniId}|${x.program}`).join(";"); cards.dataset.k = key;
    Promise.all(list.map(x => Promise.resolve(tfx("load", x.uniId)).catch(() => false))).then(() => { if (cards.isConnected && cards.dataset.k === key) draw(agentsWhy(list)); });
  }
  // what the Guide read, with the links (behind one tap)
  const srcs = []; for (const x of list) for (const r of x.reasons || []) if (r && r.src && !srcs.some(s => s.src === r.src)) srcs.push({ src: r.src, t: `${tfx("uniLabel", x.uniId) || x.uniId}: ${r.text}` });
  const d = factsDate();
  read.replaceChildren(`Read ${plural(pool.length, "program")} at ${pu} ${pu === 1 ? "university" : "universities"} out of ${total}${d ? `, facts checked ${niceDate(d)}` : ""}. `,
    ...(srcs.length ? [h("details", { class: "ag-src" }, h("summary", {}, "What it read"), h("ul", {}, srcs.slice(0, 12).map(s => h("li", {}, h("a", { href: s.src, target: "_blank", rel: "noopener" }, s.t)))))] : []));
  const gap = $("#agGap");
  if (gap) { if (!list.length || tfx("gap", gap, { programs: list.map(x => ({ uniId: x.uniId, program: x.program })) }) === undefined) gap.replaceChildren(h("p", { class: "small mute" }, list.length ? "The gap view needs the facts file." : "Pick a filter with at least one program.")); }
  const cmp = $("#dCmp"), TD = window.TryDepth;
  if (cmp && TD) {
    const rows = list.map(x => ({ u: uniOf(x.uniId), p: progOf(x.uniId, x.program), id: x.major })).filter(r => r.u && r.p);
    for (const r of uaePrograms(AG.ids)) if (!rows.some(y => y.u.id === r.u.id && y.p.name === r.p.name)) rows.push(r);
    safe(() => TD.compare(cmp, depthRows(rows), { ask: depthAsk(AG.ids) }));
  }
  const key = `${AG.emirate}|${AG.type}|${list.map(x => x.uniId).join(",")}`;
  if (list.length && AG.logged !== key && !watching()) {
    AG.logged = key;
    logRow("Guide", `picked ${plural(list.length, "real program")} from ${total}`, { why: `Rules over real data: the majors you stamped (${names.join(", ")})${AG.emirate ? `, in ${AG.emirate}` : ""}${AG.type ? `, ${AG.type}` : ""}. Programs with a checked CAA row, a real study plan, fee and entry facts rank first.` });
  }
}
// One different reason per card, each a comparison of checked facts across the cards shown: the lowest fee (same unit only), the lowest
// school bar (for every applicant or UAE school leavers only), the fewest credits, the shortest program, the only one in an emirate,
// a real study plan, a CAA program row. A value only counts against others in the same unit; a tie gives no reason. Nothing is guessed.
function agentsWhy(list) {
  const fx = list.map(x => { const l = tfx("_chipList", x.uniId, x.program); return Array.isArray(l) ? l : []; });
  const get = (i, k) => fx[i].find(c => c.key === k) || null;
  const em = list.map(x => (uniOf(x.uniId) || {}).emirate || "");
  const out = list.map(() => null), n = list.length;
  const fmt = v => Number(v).toLocaleString("en-US");
  const lowest = (val, text) => { // the card with the single lowest value among at least two comparable ones
    const v = list.map((_, i) => val(i)), ok = v.map((x, i) => [x, i]).filter(([x]) => typeof x === "number" && isFinite(x));
    if (ok.length < 2) return; const min = Math.min(...ok.map(([x]) => x)), w = ok.filter(([x]) => x === min); if (w.length !== 1) return;
    const i = w[0][1]; if (!out[i]) out[i] = text(i, min, ok.length);
  };
  const of = k => (k === n ? `of these ${n}` : `of the ${k} that publish it`);
  for (const per of ["year", "semester", "credit"]) lowest(i => { const f = get(i, "fee"); return f && f.per === per ? f.v : null; }, (i, v, k) => `Lowest fee per ${per} ${of(k)}: AED ${fmt(v)}`);
  lowest(i => { const s = get(i, "school"); return s && (!s.who || /^uae:/.test(s.who)) ? s.v : null; }, (i, v, k) => `Lowest school bar ${of(k)}: ${v}%`);
  lowest(i => { const c = get(i, "credits"); return c && typeof c.n === "number" ? c.n : null; }, (i, v, k) => `Fewest credits ${of(k)}: ${v}`);
  lowest(i => { const y = get(i, "years"), m = y && /^(\d+(?:\.\d+)?) years?$/.exec(y.label); return m ? +m[1] : null; }, (i, v, k) => `Shortest ${of(k)}: ${v} years`);
  const only = k => list.map((_, i) => !!get(i, k)).filter(Boolean).length === 1;
  for (let i = 0; i < n; i++) {
    if (out[i]) continue;
    const e = get(i, "english"), s = get(i, "school"), c = get(i, "caa");
    const cand = [
      em[i] && em.filter(x => x === em[i]).length === 1 && new Set(em).size > 1 ? `The only one here in ${em[i]}` : null,
      e && only("english") ? `The only one here with a published English bar: ${e.label}` : null,
      s && only("school") ? `The only one here with a published school bar: ${s.v}%` : null,
      (list[i].reasons || []).some(r => r && r.field === "plan") ? "Its real study plan is here, course by course" : null,
      c ? `The CAA register lists this program: ${c.label.replace(/^CAA /, "")}` : null];
    out[i] = cand.find(t => t && !out.includes(t)) || null; // two cards never say the same thing; none left: the shortlist's own line
  }
  return out;
}
const depthRows = progs => progs.map(({ u, p, id }) => ({ key: `${u.id}|${p.name}`, u, p, major: MAJ[id] ? MAJ[id].name : "" }));
function depthAsk(ids) { // the open day questions of the top majors that have a guide (at most 2 majors, 8 questions)
  const TD = window.TryDepth, out = []; if (!TD) return out;
  for (const id of ids) { const g = TD.guide(id); if (g && Array.isArray(g.ask)) { out.push(...g.ask.filter(q => typeof q === "string" && !out.includes(q))); if (out.length >= 8) break; } }
  return out.slice(0, 8);
}
/* ----- Dalil's plan for the full program, week by week ----- */
function planTemplate(sc) {
  const byS = [...sc.list].sort((a, b) => b.spark - a.spark), names = byS.map(r => ROOM[r.id].major), top = names[0] || "your top major", two = names.slice(0, 2);
  const TL = window.TryLearn, st = TL && TL.state(), skills = st && st.missions ? [...st.skills].sort((a, b) => b.v - a.v).filter(x => x.v > 0) : [];
  const sk = skills[0] ? skills[0].n.toLowerCase() : null, low = byS.length > 1 ? names[names.length - 1] : null;
  const best = byS[0], energy = best ? ENERGY[best.energy - 1] : null;
  const ids = []; for (const r of byS) { const c = majorOf(r.id); if (c && !ids.includes(c.id)) ids.push(c.id); }
  const progs = uaePrograms(ids).slice(0, 3);
  const near = []; for (const id of ids) for (const n of ((MAJ[id] && MAJ[id].next) || [])) if (MAJ[n] && !ids.includes(n) && !near.includes(MAJ[n].name)) near.push(MAJ[n].name);
  const TD = window.TryDepth;
  if (TD) { // v6 depth: 12 weeks inside the three stages, built from the evidence, the guides and real programs
    const majors = []; for (const r of byS) { const c = majorOf(r.id); if (c && !majors.some(m => m.id === c.id)) majors.push({ id: c.id, name: ROOM[r.id].major }); }
    const nearM = []; for (const m of majors) for (const n of ((MAJ[m.id] && MAJ[m.id].next) || [])) if (MAJ[n] && !majors.some(x => x.id === n) && !nearM.some(x => x.id === n)) nearM.push({ id: n, name: MAJ[n].name });
    const p = TD.plan({ stages: PROGRAM.stages, majors, near: nearM, progs: progs.map(x => ({ uni: x.u.name || x.u.short, prog: x.p.name, url: x.p.url || x.u.url || "" })) });
    return { ...p, progs, ev: { majors, sk, low, energy } };
  }
  return { by: "template", stages: PROGRAM.stages, weeks: [], progs, ev: { sk, low, energy, two, near } };
}
function planShow(sc) {
  if (!sc.list.length || !window.TryDepth) { $("#pfPlan").hidden = true; return; }
  const tpl = planTemplate(sc); S.prof.plan = tpl; planRender(tpl);
}
function planRender(p) {
  safe(() => window.TryDepth.planRender($("#pfPlan"), p, { title: `Your ${PROGRAM_ADJ} plan`, note: "" })); // the independent-project line is in the footer, once per screen
}
function learnDalil(top, r, firsts, stretch, rescued) {
  if (!top.length) return "Play a mission and your skill meters start to fill.";
  const names = top.slice(0, 2).map(s => s.n.toLowerCase());
  return `Your strongest meters are ${names.join(" and ")}. You got ${firsts} of ${r.length} missions right first time${stretch ? `, and took ${plural(stretch, "harder twist")} too` : ""}${rescued ? `. ${rescued === 1 ? "One mission" : `${rescued} missions`} clicked after a hint, which is how real learning looks` : ""}. Look for majors that use ${names[0]} every day.`;
}
const learnSkillsText = () => { const TL = window.TryLearn, st = TL && TL.state(); if (!st || !st.missions) return ""; return `Missions played: ${st.missions}. Skill meters (0 to 100): ${st.skills.map(s => `${s.n} ${s.v}`).join(", ")}. Results: ${st.results.map(x => `${x.name} "${x.title}" ${x.result}`).join("; ")}.`; };
function openMentor(R) {
  if (R.opened) return;
  R.opened = true;
  const room = R.room;
  if (isLive()) mentorSay(R, `Open the session in your own words, close to this, in at most 60 words: "${room.open}"`, room.open, "opened the case", { soft: true, why: "Station 3 opened, so the Mentor starts the case." }).catch(oops);
  else { bubble("mentor", room.open); R.msgs.push({ role: "assistant", content: room.open }); logRow("Mentor", "opened the case"); }
}
function chips() {
  const R = S.R;
  $("#chips").replaceChildren(...(R && R.phase === "task" && !R.final ? [h("button", { type: "button", class: "chipbtn", "data-act": "hint" }, "Give me a hint")] : []),
    ...(R && S.mode === "try" ? [h("button", { type: "button", class: "chipbtn gtest-chip", "data-act": "guard-test", title: "Sends a made-up message with a fake phone number. Nothing is stored." }, "Test the Guard")] : []));
  setBusy(R ? R.busy : false);
}
function composer() {
  const R = S.R, cfg = R && R.st === 2 && R.phase === "task" && !R.final ? TOOLS[R.id].ready(R) : null;
  $("#composer").hidden = !cfg; $("#composerNote").hidden = !cfg;
  todoShow();
  if (!cfg) return;
  const t = TOOLS[R.id], list = !R.own && !watching() && t.reasons ? t.reasons(R) : [];
  R.reasonList = list;
  const pick = list.length > 0;
  $("#msgLab").textContent = pick ? cfg.pick || "Why? Tap the reason that fits" : cfg.label; $("#send").textContent = cfg.button;
  $("#msg").placeholder = watching() ? "Noor types here in the replay" : cfg.ph;
  $("#reasons").hidden = !pick; $("#crow").hidden = pick; $("#composerNote").hidden = pick;
  const key = pick ? list.join("|") : "";
  if ($("#reasons").dataset.k !== key) {
    $("#reasons").dataset.k = key;
    $("#reasons").replaceChildren(...list.map((r, i) => h("button", { type: "button", class: "reason", "data-act": "reason", "data-i": i, "data-busy": "" }, h("span", { class: "rq", "aria-hidden": "true" }, "“"), h("span", {}, r))),
      ...(pick ? [h("button", { type: "button", class: "reason own", "data-act": "own" }, svgIcon("pen", "ri"), h("span", {}, "Write my own"))] : []));
  }
}
function bubble(who, text, pending) {
  const R = S.R, name = { mentor: R && R.room.mentor[0], coach: "Coach", me: watching() ? "Noor" : "You", guard: "Guard" }[who];
  const el = h("div", { class: `msg ${who}${pending ? " pending" : ""}` }, name ? h("span", { class: "who" }, name) : null, h("p", { class: "txt", dir: "auto" }, text));
  $("#chat").append(el); scrollChat(); chatCount();
  if (who === "mentor" && !pending) { sceneSay(text, "mentor"); inScene(el, text); }
  return el;
}
function setBubble(el, text) { el.classList.remove("pending"); $(".txt", el).textContent = text; scrollChat(); if (el.classList.contains("mentor")) { sceneSay(text, "mentor"); inScene(el, text); } }
// v6 integration: a mentor line the 3D room already shows in full is not repeated under it while the chat shows only its last message
function inScene(el, text) { el.classList.toggle("insc", !!(SC.on && S.R && S.R.st === 2 && String(text).length <= 110)); chatCount(); }
function chatCount() { const n = $("#chat").children.length, b = $("#chatAll"); b.hidden = n < 2 && !$("#chat > .msg.insc:last-child"); }
function chatAll(on) { $("#chat").classList.toggle("full", on); const b = $("#chatAll"); b.setAttribute("aria-expanded", String(on)); b.textContent = on ? "Show only the last message" : "Show the conversation"; chatCount(); scrollChat(); }
function scrollChat() { const c = $("#chat"); c.scrollTop = c.scrollHeight; }
let busyFocus = null; // the control a turn disabled while it had focus, given focus back afterwards
function setBusy(b) {
  if (S.R) S.R.busy = b;
  const a = document.activeElement;
  if (b && a && a.matches && a.matches("#send, #chips button, #tool [data-busy]")) busyFocus = a;
  $("#send").disabled = b || S.mode !== "try";
  $("#chat").setAttribute("aria-busy", String(b));
  $$("#chips button").forEach(x => (x.disabled = b));
  $$("#tool [data-busy]").forEach(x => (x.disabled = b));
  if (!b && busyFocus) { const f = busyFocus; busyFocus = null; refocus(f); }
}
function refocus(el) { // only when focus fell to the page, so a click elsewhere is never undone
  if (watching()) return;
  const a = document.activeElement, lost = !a || a === document.body || a.disabled || !a.getClientRects().length;
  if (lost && el && el.isConnected && !el.disabled && el.getClientRects().length) el.focus({ preventScroll: true });
}

/* ----- Station 4: real life ----- */
function buildReal(R, last) {
  const room = R.room;
  const cat = majorOf(room.id), doors = cat ? (cat.next || []).map(id => MAJ[id]).filter(Boolean) : [];
  $("#rdTitle").textContent = room.dayTitle || `A real day for ${room.day[0]}`;
  $("#rdList").replaceChildren(...room.day[1].map(t => h("li", {}, t)));
  $("#rdPath").textContent = room.day[2] ? `Path: ${room.day[2]}` : ""; $("#rdPath").hidden = !room.day[2];
  $("#realNext").hidden = !cat;
  $("#rnCareers").replaceChildren(...(cat ? cat.careers : []).map(c => h("li", {}, c)));
  $("#rnDoors").replaceChildren(...doors.map(m => h("li", {}, h("button", { type: "button", class: "door", "data-act": "door", "data-id": m.id, style: `--fc:${FAC[m.faculty].color}` },
    h("span", { class: "fdot", "aria-hidden": "true" }), h("b", {}, m.name), h("span", { class: "small mute" }, `${FAC[m.faculty].name}`)))));
  $("#rnDoorsWrap").hidden = !doors.length;
  $("#videos").hidden = true; $("#vidList").replaceChildren(); // v10: purpose.js draws the video card (one job, one question) after the task, only for videos that have a job
  $$("#energy [aria-pressed]").forEach(b => b.setAttribute("aria-pressed", "false"));
  $("#energyFb").textContent = "";
  const nb = $("#nextBtn"), pb = $("#pfBtn"), more = S.rooms.some((id, j) => j > S.ri && !S.res[id]);
  nb.disabled = false; pb.disabled = false;
  if (more) { nb.textContent = "Next room"; pb.hidden = true; }
  else if (S.flow === "campus" && !watching()) { nb.textContent = "Pick another major"; pb.textContent = "See my profile"; pb.hidden = false; }
  else { nb.textContent = watching() ? "See Noor's profile" : "See my profile"; pb.hidden = true; }
}
function energyGate(R) { const ok = R.phase === "after"; $("#energyGate").hidden = ok; $("#energyBody").hidden = !ok; }

/* ----- v6 depth pass (depth.js): the major guide in the room, the self-judged critique and the second try ----- */
function depthRoom(R) { // the guide loads with the room; no guide means no blocks and no error
  const TD = window.TryDepth, cat = majorOf(R.id), id = learnId(R);
  const draw = () => { if (R !== S.R) return; safe(() => { TD.week($("#dWeek"), id, R.prog ? { uniId: R.prog.uniId, program: R.prog.program } : null); const on = TD.real($("#dReal"), id, R.room.major); $("#realNext").classList.toggle("dp-guided", on && !!(TD.guide(id) && (TD.guide(id).leads || []).length)); PU(p => p.depth(R)); }); };
  $("#dWeek").hidden = true; $("#dReal").hidden = true; $("#realNext").classList.remove("dp-guided");
  if (!TD || !cat) return;
  if (TD.guide(id)) draw(); else TD.load(cat.faculty).then(draw);
}
const LVW = ["weak", "okay", "strong"];
function judgeKey(R) { // what the answer key can honestly see, per task type: hits, misses and one overall level
  const T = R.tool || {}, hits = [], misses = [];
  if (!R.room.generic) { // the hand-built rooms check two key ideas
    R.room.kl.forEach((t, i) => ((i ? R.k2 : R.k1) ? hits : misses).push(`${(i ? R.k2 : R.k1) ? "Reached" : "Not reached yet"}: ${t}.`));
    return { level: R.k1 && R.k2 ? 2 : R.k1 || R.k2 ? 1 : 0, hits, misses, note: "This room's tool checks two key ideas, so the Coach's level comes from those two." };
  }
  const g = R.room.gen, k = g.type, f = T.fin || {}, q = Number(f.q) || 1;
  if (k === "diagnose" || k === "data") {
    if (k === "diagnose") g.clues.forEach((c, i) => { if (c.key) (T.seen.includes(i) ? hits : misses).push(T.seen.includes(i) ? `You checked "${c.label}", a clue that matters.` : `You did not check "${c.label}": ${stop(c.finding)}.`); });
    else (T.looked.length >= Math.min(3, g.chart.values.length) ? hits : misses).push(`You read ${T.looked.length} of ${g.chart.values.length} points before deciding.`);
    const ch = g.choices[T.choice], best = g.choices.find(c => c.correct);
    if (ch) (ch.correct ? hits : misses).push(ch.correct ? `Your call, "${stop(ch.text)}", is the best one. ${ch.why}` : `Your call, "${stop(ch.text)}", is not the best one. ${ch.why}${best ? ` Better: ${stop(best.text)}.` : ""}`);
  } else if (k === "build") {
    const st = GEN.rules(R); g.rules.forEach((r, i) => (st.ok[i] ? hits : misses).push(st.ok[i] ? r.ok : r.fail));
    (R.k2 ? hits : misses).push(R.k2 ? "You explained your design with numbers." : "Your explanation had no numbers in it.");
  } else if (k === "design") {
    g.groups.forEach((gr, gi) => { const p = gr.picks[T.pick[gi]]; if (p) (p.good ? hits : misses).push(`${gr.name}: ${stop(p.label)}. ${p.why}`); });
    (T.changed ? hits : misses).push(T.changed ? "You changed your design after the client's worry." : "You kept your design after the client's worry.");
  } else if (k === "code") {
    (T.found ? hits : misses).push(T.found ? `You found the bug on line ${Number(g.bug) + 1} after ${T.tries.length} ${T.tries.length === 1 ? "try" : "tries"}.` : "The bug was not found.");
    (R.k2 ? hits : misses).push(R.k2 ? "Your fix would work." : `A fix that works: ${g.fix}`);
  } else if (k === "argue") {
    T.sel.forEach(j => { const e = g.evidence[j]; (e.strong ? hits : misses).push(`${e.strong ? "Strong" : "Weak"}: "${stop(e.text)}". ${e.why}`); });
  } else if (k === "plan") {
    g.items.forEach((it, i) => { if (it.must) (T.on.includes(i) ? hits : misses).push(T.on.includes(i) ? `${stop(it.label)} is in, and it is a must.` : `${stop(it.label)} is a must and was left out. ${it.why}`); });
    const tot = GEN.total(R); (tot <= g.budget ? hits : misses).push(tot <= g.budget ? `It fits the budget: ${num(tot, g.unit)} of ${num(g.budget, g.unit)}.` : `It goes over the budget: ${num(tot, g.unit)} of ${num(g.budget, g.unit)}.`);
  } else if (k === "experiment") {
    g.vars.forEach((x, i) => { const r = T.role[i], w = v => (v === "keep" ? "keep the same" : v); (r === x.role ? hits : misses).push(r === x.role ? `${x.label}: ${w(r)}. Right.` : `${x.label}: you chose ${w(r)}, better is ${w(x.role)}.`); });
  }
  return { level: q >= 5 ? 2 : q >= 3 ? 1 : 0, hits, misses, note: k === "argue" || k === "plan" || k === "experiment" ? "The answer key checks each choice you made. It cannot see your reasons, so it gives one overall level." : null };
}
function depthJudge(R) {
  const TD = window.TryDepth, el = $("#dJudge"), id = learnId(R), on = !!(TD && S.mode === "try" && !watching() && TD.rubricOk(TD.guide(id)));
  $("#after").dataset.judge = on ? "open" : "";
  if (!on) { el.hidden = true; el.replaceChildren(); return false; }
  const key = judgeKey(R), tok = S.token;
  TD.judge(el, { id, name: R.room.major, attempt: R.redo ? 2 : 1, canRedo: !!R.room.generic && !R.redo, key, work: workLines(R),
    live: isLive() ? (rub, self) => aiJSON("Coach", "judged the work part by part", critiquePrompt(R, rub, self, key), "default", guardOut, { timeout: 30000, why: "The student rated their own work, so the Coach rates each part." }) : null,
    redo: () => safe(redoTask), log: (a, w, why) => { if (tok === S.token) logRow(a, w, { why }); },
    note: t => { if (R === S.R) addNote(R, "Measured", t); },
    done: () => { if (R === S.R) { $("#after").dataset.judge = "done"; signals(); } } });
  return true;
}
function workLines(R) { // one or two plain lines of what the student chose in the task, from code
  const fin = R.room.generic && R.tool && R.tool.fin ? String(R.tool.fin.sum || "").trim() : "";
  if (fin) return [clip(fin, 200)];
  const m = safe(() => TOOLS[R.id].measures(R)) || [];
  return m.length ? [clip(m.slice(0, 3).map(([k, v]) => `${k}: ${v}`).join("; "), 200)] : [];
}
function critiquePrompt(R, rub, self, key) {
  const did = R.room.generic ? (R.tool && R.tool.fin ? R.tool.fin.sum : "") : TOOLS[R.id].measures(R).map(([k, v]) => `${k}: ${v}`).join("; ");
  const said = [...R.msgs].reverse().find(m => m.role === "user");
  return `${rules()}\n\nROLE: COACH_CRITIQUE. The student finished the real task of ${R.room.major} and rated their own work first. Rate each part of the rubric from what the student actually chose, never from guesses. Be kind and honest. No numbers, no names of real people, places or companies, no links.\nReturn JSON only: {"criteria": [{"k": "rubric key", "level": "lo" or "mid" or "hi", "evidence": "one sentence, max 25 words, that points at something the student chose", "next": "one next step, max 20 words"}] with exactly one entry per rubric part in the same order, "why": "one short sentence"}\n\nTask: ${R.room.task}\nWhat the student chose (from code): ${did}\nAnswer key, hits: ${key.hits.join(" | ") || "none"}. Misses: ${key.misses.join(" | ") || "none"}.\nThe student's one-line answer: """${said ? clip(said.content, 300) : ""}"""\nRubric: ${rub.map(c => `${c.k} (${c.name}): lo "${c.lo}", mid "${c.mid}", hi "${c.hi}"`).join("; ")}\nThe student's own rating: ${rub.map(c => `${c.k} ${["lo", "mid", "hi"][self[c.k]]}`).join(", ")}.`;
}
function redoTask() { // "Try again": the real task once more, in a generic room; the first attempt stays as evidence
  const R = S.R; if (!R || !R.room.generic || R.redo || R.phase !== "after" || R.done || R.busy || S.mode !== "try") return;
  R.redo = 1; R.phase = "task"; R.final = false; R.retryOn = false;
  addNote(R, "Measured", "Chose Try again: a second go at the real task.");
  TOOLS[R.id].init(R, 0);
  $("#after").hidden = true; $("#after").dataset.judge = "";
  if (R.st !== 2) goStation(2); else { composer(); chips(); }
  stamps(); stationMarks(); energyGate(R); todoShow();
  bubble("coach", "Second try. Aim one level higher on the part you rated lowest.");
  logRow("Coach", "opened a second try", { why: "The student chose Try again after judging their own work." });
  refocus($("#toolH")); setTimeout(() => view("#toolwrap"), 120);
}

/* ===== Dalil, the guide ===== */
function dalilReset(R) {
  $("#dalilLog").replaceChildren();
  $("#dalilFor").textContent = `${R.room.major}`;
  dalilBusy(false); dalilOpen(false);
}
let dalilLast = null; // the newest Dalil exchange, or null when the newest thing is the station lead
function dalilShow() { // a desktop scrolls the log; a phone scrolls the whole open panel, so bring the newest part into view
  const log = $("#dalilLog"), body = $("#dalilBody"); log.scrollTop = log.scrollHeight;
  if (!PHONE.matches || !$("#dalil").classList.contains("open")) return;
  const li = dalilLast && dalilLast.isConnected ? dalilLast : null;
  if (!li) { body.scrollTop = 0; return; }
  const prev = li.previousElementSibling, top = prev && prev.classList.contains("dm-me") && !li.classList.contains("dm-me") ? prev : li;
  body.scrollTop += top.getBoundingClientRect().top - body.getBoundingClientRect().top - 8;
}
function dalilLead(R, kind) {
  const D = R.room.dalil;
  const pair = kind === "quick" ? D.quick : R.st === 2 && R.retryOn ? D.retry : R.st === 2 && R.phase === "after" ? (R.retry ? AFTER_RETRY : D.done3) : R.st === 2 && R.mid && D.mid ? D.mid : R.st === 1 && R.plan ? PLAN_LEAD : D.lead[R.st];
  R.lead = pair;
  $("#dStation").textContent = `Station ${R.st + 1} of 4: ${stName(R.st)}`;
  $("#dLead").replaceChildren(...rich(pair[0], R.room));
  $("#dTodo").replaceChildren(...rich(pair[1], R.room));
  $("#dPeek").textContent = plain(pair[0], R.room);
  todoShow();
  dalilLast = null; dalilShow();
  speak(`${pair[0]} ${pair[1]}`);
}
function dalilItem(who, text, o = {}) {
  const R = S.R, name = who === "me" ? (watching() ? "Noor" : "You") : who === "guard" ? "Guard" : who === "sys" ? null : "Dalil";
  const li = h("li", { class: `dm dm-${who}${o.pending ? " pending" : ""}` }, name ? h("span", { class: "who" }, name) : null, h("p", { class: "txt", dir: "auto" }, ...(o.rich ? rich(text, R.room) : [text])));
  const log = $("#dalilLog"); log.append(li);
  while (log.children.length > 24) log.firstElementChild.remove();
  dalilLast = li; dalilShow();
  if (who === "dalil" && !o.pending) $("#dPeek").textContent = plain(text);
  return li;
}
function dalilSet(li, text, o = {}) {
  li.classList.remove("pending");
  $(".txt", li).replaceChildren(...(o.rich ? rich(text) : [text]));
  $("#dPeek").textContent = o.rich ? plain(text) : text;
  dalilLast = li; dalilShow();
  speak(o.rich ? plain(text) : text);
}
function dalilSay(text) { dalilItem("dalil", text, { rich: true }); speak(plain(text)); }
function dalilOpen(on, focus) {
  const d = $("#dalil"), b = $("#dToggle"), fab = $("#dalilFab"); d.classList.toggle("open", on);
  b.setAttribute("aria-expanded", String(on)); fab.setAttribute("aria-expanded", String(on)); fab.classList.toggle("on", on);
  if (on) dalilShow();
  if (focus) (on ? b : fab).focus({ preventScroll: true });
}
function dalilBusy(b) {
  if (S.R) S.R.dBusy = b;
  $("#dalil").classList.toggle("busy", b);
}
function dalilNote(R) { noteSet(R, "dalil", `Asked Dalil ${plural(R.dq, "time")}: ${R.dlist.join("; ")}.`); }
async function explain(k) {
  const R = S.R; if (!R) return;
  const [kind, key] = String(k).split(":");
  let name, base;
  if (kind === "t" && R.room.terms[key]) [name, base] = R.room.terms[key];
  else if (kind === "s" && R.room.subjects[key]) { const s = R.room.subjects[key]; name = s.name; base = `${s.what} ${s.ex}`; }
  else if (kind === "a") { name = ARCH.name; base = ARCH.explain; }
  else return;
  if (R.dBusy) return toast("Dalil is still answering.");
  dalilOpen(true);
  const tok = S.token, me = dalilItem("me", `Explain: ${name}`), li = dalilItem("dalil", "Thinking…", { pending: true }), memoKey = `${R.id}|${k}`;
  let text = base, row = null;
  dalilBusy(true);
  if (!isLive()) { teamWork("Guide", 1); await sleep(watching() ? 450 / RP.speed : 450); teamWork("Guide", -1, false, tok); if (tok !== S.token) return; row = [`explained ${name}`, {}]; }
  else if (S.memo[memoKey]) { text = S.memo[memoKey]; row = [`explained ${name} again`, { kind: "memo" }]; }
  else {
    const r = await aiText("Guide (Dalil)", `explained ${name}`, explainPrompt(R, name, base), { guard: guardDalil, show: t => ($(".txt", li).textContent = t) });
    if (r.stale) return;
    if (r.safety) { dalilBusy(false); me.remove(); li.remove(); return openSafety(); }
    if (r.busy) { dalilBusy(false); me.remove(); li.remove(); dalilItem("sys", "Busy, try again in a moment."); return; }
    if (r.text) { text = clip(r.text, 600); S.memo[memoKey] = text; }
  }
  dalilBusy(false);
  dalilSet(li, text);
  if (row) logRow("Guide (Dalil)", ...row);
  R.qs++; R.dq++; R.dlist.push(`explain ${name}`); dalilNote(R); signals();
}
/* ===== The Mentor: opens the case, reacts to tool actions, answers direct turns ===== */
async function mentorSay(R, plan, practice, what, o = {}) {
  const tok = S.token;
  setBusy(true);
  const el = bubble("mentor", "Thinking…", true);
  let text = practice;
  const why = o.why || firstLine(plan);
  if (!isLive()) {
    teamWork("Mentor", 1);
    await sleep(watching() ? 650 / RP.speed : 600);
    teamWork("Mentor", -1, false, tok);
    if (tok !== S.token) return null;
    if (text && !watching()) teamCheck(guardOut(text)); // the scripted line passes the same code check
    logRow("Mentor", what, { why });
  } else {
    const r = await aiText("Mentor", what, mentorInput(R, plan), { guard: guardOut, cache: false, why, show: t => { $(".txt", el).textContent = t; scrollChat(); } });
    if (r.stale) return null;
    if (r.safety) { el.remove(); setBusy(false); openSafety(); return "safety"; }
    if (r.busy && !(o.soft && practice)) { el.remove(); setBusy(false); if (!o.quiet) bubble("sys", "Busy, try again in a moment."); return "busy"; }
    if (r.text) text = clip(r.text, 600);
    else if (r.blocked) text = practice ? `${SAFE_LINE} ${practice}` : SAFE_LINE;
  }
  if (!text) { el.remove(); setBusy(false); return null; }
  setBubble(el, text);
  R.msgs.push({ role: "assistant", content: text });
  setBusy(false);
  return text;
}
// A direct turn (a submission, a question, a hint): waits for any reaction in flight and folds pending tool actions in.
async function mentorTurn(R, plan, practice, what, userLine, o = {}) {
  if (R.reacting) { try { await R.reacting; } catch (_) { /* the reaction already logged its failure */ } }
  if (R !== S.R) return null;
  clearTimeout(R.reactT); R.reactT = 0;
  const ev = R.events.splice(0), n = R.msgs.length;
  const content = [ev.length ? `[Tool actions: ${ev.join("; ")}]` : "", userLine || ""].filter(Boolean).join("\n") || "(The student is waiting.)";
  R.msgs.push({ role: "user", content });
  const out = await mentorSay(R, plan, practice, what, o);
  if (out === "busy" || out === "safety") { R.msgs.length = n; R.events.unshift(...ev); }
  return out;
}
// Every tool action: counted, kept for the notebook, and (in the task) a reason for the Mentor to react.
function record(R, label, o = {}) {
  if (!R || R !== S.R) return;
  R.acts++;
  R.evAll.push(`${fmt(R.secs)} ${label}`); if (R.evAll.length > 80) R.evAll.shift();
  signals();
  if (R.retryOn) { if (o.react) scripted(R, o.react, o.line, label); return; }
  if (R.phase !== "task") return;
  if (isLive()) { R.events.push(label); if (R.events.length > 12) R.events.shift(); if (!o.quiet) liveSchedule(R); }
  else if (o.react) scripted(R, o.react, o.line, label);
}
function scripted(R, key, line, label) { // practice and replay: one scripted reaction per kind of action
  const text = line || R.room.tool.react[key];
  if (!text || R.reacted.has(key)) return;
  R.reacted.add(key);
  const tok = S.token;
  const fire = () => {
    if (tok !== S.token || R !== S.R || R.retry || (R.phase === "after" && !R.retryOn)) return; // the task or the retry is over
    if (R.busy) { setTimeout(fire, 500); return; } // never in the middle of another turn
    bubble("mentor", text); R.msgs.push({ role: "assistant", content: text });
    logRow("Mentor", "reacted to an action", { why: label ? `Offline script: one reaction to this action (${clip(label, 90)}).` : null });
  };
  setTimeout(fire, watching() ? 380 / RP.speed : 420);
}
function liveSchedule(R) {
  if (R.reactT || R.reacting || R.reactN >= REACT_MAX) return;
  const wait = Math.max(900, R.lastReact + REACT_GAP - Date.now());
  R.reactT = setTimeout(() => { R.reactT = 0; safe(() => liveReact(R)); }, wait);
}
async function liveReact(R) {
  if (!isLive() || R !== S.R || R.phase !== "task" || R.retryOn || R.final || R.reacting || R.busy || !R.events.length || R.reactN >= REACT_MAX) return;
  const ev = R.events.splice(0);
  R.reactN++; R.lastReact = Date.now();
  R.msgs.push({ role: "user", content: `[Tool actions: ${ev.join("; ")}]` });
  const plan = `React in role to what the student just did in the ${R.room.tool.name}: one or two short sentences, at most 40 words, specific to their actions. Do not give the answer away. No new task.`;
  R.reacting = mentorSay(R, plan, null, "reacted to your actions", { quiet: true, why: `New tool actions: ${clip(ev.join("; "), 140)}` });
  try { await R.reacting; } finally { R.reacting = null; }
  if (R === S.R && R.events.length && R.phase === "task") liveSchedule(R);
}
function toolAct(type, val, src) {
  const R = S.R; if (!R || R.st !== 2 || R.paused) return;
  const t = TOOLS[R.id];
  if (watching() && src !== "replay") { t.sync(R); return toast(REPLAY_TOAST); }
  if (R.phase === "after" && !R.retryOn) { t.sync(R); return toast(DONE_TOAST); }
  if (R.final && !R.retryOn) { t.sync(R); return; }
  const r = t.act(R, type, val);
  composer();
  return r;
}
function toolInput(e) {
  const R = S.R, el = e.target; if (!R || !el.dataset || !el.dataset.tin) return;
  const t = TOOLS[R.id];
  if (watching() && !RP.acting) { t.sync(R); if (e.type === "change") toast(REPLAY_TOAST); return; }
  if (R.phase === "after" && !R.retryOn) { t.sync(R); if (e.type === "change") toast(DONE_TOAST); return; }
  if (t.input) t.input(R, el, e.type);
}
function keyHit(R, i) {
  const k = i ? "k2" : "k1"; if (R[k]) return;
  R[k] = true; addNote(R, "Measured", `Key idea reached: ${R.room.kl[i]}.`); signals();
}
async function hint() {
  const R = S.R; if (!R || R.busy || R.paused || R.phase !== "task" || R.final) return;
  const tip = R.room.hints[TOOLS[R.id].stage(R)], tok = S.token;
  const el = bubble("me", "Give me a hint");
  R.hints++; const n = addNote(R, "Measured", "Asked for a hint.");
  const out = await mentorTurn(R, `The student asked for a hint. Give one small hint toward the next step without giving the answer, in at most 40 words. Idea: ${tip}`, tip, "gave a hint", "Give me a hint, please.");
  if (tok !== S.token) return;
  if (out === "busy" || out === "safety") { R.hints--; el.remove(); removeNote(R, n); signals(); }
}
function send() {
  const R = S.R, ta = $("#msg"), text = ta.value.trim();
  if (!R || S.mode !== "try" || R.busy || R.paused || R.done || !text || $("#composer").hidden) return;
  const g = guardIn(norm(text));
  setLang(text); if (!g) teamCheck("");
  if (g === "distress") { ta.value = ""; logRow("Guard", "paused, student may need help", { st: "blocked" }); return openSafety(); }
  if (g === "personal") { logRow("Guard", "blocked your message (personal details)", { st: "blocked" }); bubble("guard", "Please don't type real personal details here."); return; }
  ta.value = "";
  submitAnswer(R, text).catch(oops);
}
async function submitAnswer(R, text) {
  if (R !== S.R || R.phase !== "task" || R.final) return;
  const tok = S.token, el = bubble("me", text), w = words(text), q = /[?؟]/.test(text) ? 1 : 0;
  R.final = true; R.words += w; R.qs += q;
  composer(); chips(); signals();
  const f = TOOLS[R.id].final(R, text);
  const out = await mentorTurn(R, f.plan, f.practice, f.what, text);
  if (tok !== S.token) return;
  if (out === "busy" || out === "safety" || out == null) {
    R.final = false; R.words -= w; R.qs -= q; el.remove();
    if (out === "busy") $("#msg").value = text;
    composer(); chips(); signals(); return;
  }
  R.tFinal = R.secs;
  if (f.k1) keyHit(R, 0);
  if (f.k2) keyHit(R, 1);
  if (f.after) f.after();
  taskDone(R);
}

/* ===== After the task: Coach, retry ===== */
function taskDone(R) {
  R.phase = "after"; learnTaskDone(R);
  clearTimeout(R.reactT); R.reactT = 0; R.events.length = 0;
  addNote(R, "Measured", `Measured in the ${R.room.tool.name}: ${TOOLS[R.id].measures(R).map(([k, v]) => `${k} ${v}`).join(" · ")}.`);
  chips(); composer(); stamps(); stationMarks(); energyGate(R); PU(p => p.after(R));
  $("#after").hidden = false;
  const idea = R.room.generic ? R.room.gen.rule : R.room.coach && R.room.coach.tip;
  const idea2 = R.room.generic ? idea : null; $("#resIdea").replaceChildren(h("b", {}, "The idea to take away: "), idea2 || ""); $("#resIdea").hidden = !idea2;
  if (SC.on) safe(() => window.TryRoom3D.celebrate());
  spotSync(R);
  const judging = safe(() => depthJudge(R)); // v6 depth: the student judges their own work before the Coach's view
  refocus(judging ? $("#dJudge .dp-jh") : $("#resH")); // the answer box is gone, so the result is next
  dalilLead(R);
  if (S.mode === "try") keyNotes(R);
  if (isLive()) liveAfter(R);
  else {
    coachShow(R, R.room.coach.tip, R.room.coach.retry); logRow("Coach", "gave one tip and a retry");
  }
  setTimeout(() => view(judging ? "#dJudge" : "#result"), 250);
}
function keyNotes(R) { [R.k1, R.k2].forEach((hit, i) => addNote(R, "Measured", R.room.tool.notes[i][hit ? 0 : 1])); } // from the code's key-idea check
function liveAfter(R) {
  const tok = S.token, room = R.room, str = v => (typeof v === "string" && v.trim() ? clip(v.trim(), 200) : null);
  coachShow(R, null);
  aiJSON("Coach", "wrote one tip", coachPrompt(R)).then(c => {
    if (tok === S.token) coachShow(R, str(c && c.tip) || room.coach.tip, room.coach.retry);
  }).catch(() => { if (tok === S.token) coachShow(R, room.coach.tip, room.coach.retry); });
}
function coachShow(R, tip, retry) {
  if (R !== S.R) return;
  R.coach = tip ? { tip, retry } : null;
  $("#coachTip").textContent = tip || "The Coach is reading your session…";
  $("#coachRetry").textContent = retry ? `Retry: ${retry}` : "";
  $("#coach .row").hidden = !retry;
  coachButtons(!!tip && !R.retry && !R.retryOn);
}
function coachButtons(on) { $$("#coach .row button").forEach(b => (b.disabled = !on)); }
function retryStart() {
  const R = S.R; if (!R || !R.coach || R.retry || R.retryOn || R.busy) return;
  R.retryOn = true; coachButtons(false);
  R.T0 = R.tool;
  TOOLS[R.id].init(R, 1);
  if (R.st !== 2) goStation(2); else dalilLead(R);
  refocus($("#toolH"));
  bubble("coach", `Retry: ${R.coach.retry}`);
  $("#coachFb").textContent = "Use the tool above, then press the check button.";
  signals();
  setTimeout(() => view("#toolwrap"), 120);
}
async function retryCheck() {
  const R = S.R; if (!R || !R.retryOn || R.busy) return;
  const v = TOOLS[R.id].check(R);
  if (v.wait) return toast(v.wait);
  const tok = S.token;
  R.retryOn = false; setBusy(true);
  const el = bubble("coach", "Thinking…", true);
  let fb = v.fb;
  if (isLive()) {
    try {
      const c = await aiJSON("Coach", "checked the retry", checkPrompt(R, v));
      if (c && typeof c.feedback === "string" && c.feedback.trim()) fb = clip(c.feedback.trim(), 220);
    } catch (e) { /* code's feedback stands */ }
  } else { teamWork("Coach", 1); await sleep(watching() ? 600 / RP.speed : 500); teamWork("Coach", -1, false, tok); logRow("Coach", "checked the retry"); }
  if (tok !== S.token) return;
  R.retry = { taken: true, ok: v.ok };
  setBubble(el, fb); $("#coachFb").textContent = fb; setBusy(false);
  addNote(R, "Measured", `Took the retry: ${v.ok ? "correct" : "not yet"}. ${v.summary}.`);
  TOOLS[R.id].sync(R); dalilLead(R); signals(); stationMarks();
  refocus($("#after .stnext button")); // the check button is hidden now
}
function retrySkip() {
  const R = S.R; if (!R || R.retry || R.retryOn) return;
  R.retry = { taken: false, ok: false }; coachButtons(false);
  $("#coachFb").textContent = "Skipped. That's fine.";
  addNote(R, "Measured", "Skipped the retry."); signals(); dalilLead(R);
  refocus($("#after .stnext button"));
}
function setEnergy(v) {
  const R = S.R; if (!R || R.done) return;
  if (R.phase !== "after") return toast("Finish station 3 first.");
  R.energy = v; press("#energy [data-act=energy]", String(v));
  const t = `Rated the room: ${ENERGY[v - 1]}.`;
  if (R.eNote) updateNote(R.eNote, t); else R.eNote = addNote(R, "Measured", t);
  $("#energyFb").textContent = ""; signals(); stationMarks();
}
function setMore(v) {
  const R = S.R; if (!R || R.done) return;
  if (R.phase !== "after") return toast("Finish station 3 first.");
  R.more = v; press("#energy [data-act=more]", v ? "1" : "0");
  const t = v ? "Wants more of this: yes." : "Wants more of this: not right now.";
  if (R.mNote) updateNote(R.mNote, t); else R.mNote = addNote(R, "Measured", t);
  $("#energyFb").textContent = ""; signals(); stationMarks();
}
async function nextRoom(dest = {}) {
  const R = S.R; if (!R || R.leaving) return;
  if (R.phase !== "after") { goStation(2, { user: true }); return toast("Finish station 3 first: the task, then the energy check."); }
  if (!R.energy || R.more == null) {
    if (R.st !== 3) goStation(3, { user: true });
    $("#energyFb").textContent = "Pick how it felt and whether you want more, then continue.";
    return view("#energy");
  }
  const tok = S.token, btn = $("#nextBtn");
  R.leaving = true; btn.disabled = true; $("#pfBtn").disabled = true;
  R.done = true; R.retryOn = false; stopRoom(R); hush();
  if (watching()) { R.secs = NOOR[R.id].secs; signals(); }
  const hits = R.k1 + R.k2 + (R.retry && R.retry.ok ? 1 : 0);
  const quality = watching() ? NOOR[R.id].quality : R.room.generic ? GEN.quality(R) : [2, 3, 4, 5][hits]; // a catalog room: skill from its template
  S.res[R.id] = { id: R.id, quality, energy: R.energy, more: R.more, qs: R.qs, words: R.words, acts: R.acts, secs: R.secs, k: R.k1 + R.k2, retry: R.retry, notes: R.notes,
    subs: [...R.subs].map(k => R.room.subjects[k].name), subsN: Object.keys(R.room.subjects).length, ex: exShare(R), dq: R.dq };
  celebrate(R.room.color);
  window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
  await sleep(reduced() ? 150 : 450);
  if (tok !== S.token) return;
  stamps();
  await sleep(reduced() ? 300 : 900);
  if (tok !== S.token) return;
  const nxt = S.rooms.findIndex((id, j) => j > S.ri && !S.res[id]);
  if (dest.profile) showProfile();
  else if (dest.door) toCampus(dest.door);
  else if (nxt >= 0) enterRoom(nxt);
  else if (S.flow === "campus" && !watching()) toCampus();
  else showProfile();
}

/* ===== Safety card ===== */
function openSafety() {
  const R = S.R;
  if (R && !R.paused) { R.secs = R.acc + (Date.now() - R.t0) / 1000; R.acc = R.secs; R.paused = true; exPause(R); }
  hush();
  if (!$("#safety").open) $("#safety").showModal();
}
function safetyBack() {
  if ($("#safety").open) $("#safety").close();
  const R = S.R; if (R && R.paused) { R.paused = false; R.t0 = Date.now(); }
}
function tick() {
  safe(dalilGo);
  const R = S.R; if (!R || R.done) return;
  if (watching()) { if (RP.on) R.secs = Math.min(R.secs + 0.5 * RP.speed * R.rate, NOOR[R.id].secs - 2); }
  else if (!R.paused) R.secs = R.acc + (Date.now() - R.t0) / 1000;
  signals();
}

/* ===== Tool 1, the Clinic: ankle exam ===== */
const KEYS = ["latMall", "meta5", "medMall", "navic"];
function footSvg(v) {
  const sw = v ? { cx: 256, cy: 222, rx: 40, ry: 16 } : { cx: 206, cy: 166, rx: 40, ry: 24 };
  const bump = (cx, cy, rx, ry) => sv("ellipse", { class: "f-bump", cx, cy, rx, ry });
  return sv("svg", { viewBox: "0 0 400 260", class: "footsvg", "aria-hidden": "true" },
    sv("g", { class: "v-outer" }, sv("path", { class: "f-skin", d: FOOT }), bump(164, 150, 13, 15), bump(262, 226, 12, 8), sv("ellipse", { class: "f-swell", ...sw })),
    sv("g", { class: "v-inner", transform: "translate(400 0) scale(-1 1)" }, sv("path", { class: "f-skin", d: FOOT }), bump(172, 140, 13, 15), bump(246, 188, 12, 9)));
}
function walkSvg() {
  return sv("svg", { viewBox: "0 0 400 70", class: "walksvg", "aria-hidden": "true" },
    sv("line", { class: "wk-floor", x1: 20, y1: 64, x2: 380, y2: 64 }),
    [60, 140, 220, 300].map((x, i) => sv("ellipse", { class: "wk-print", cx: x, cy: i % 2 ? 48 : 34, rx: 13, ry: 7, style: `--i:${i}` })),
    sv("g", { class: "walker" }, sv("circle", { cx: 352, cy: 14, r: 8 }), sv("rect", { x: 345, y: 24, width: 14, height: 24, rx: 6 }), sv("rect", { x: 345, y: 46, width: 5, height: 16, rx: 2 }), sv("rect", { x: 354, y: 46, width: 5, height: 16, rx: 2 })));
}
const MED = {
  keys: T => KEYS.filter(k => k in T.pressed).length,
  init(R, v) { R.tool = { v, view: "outer", pressed: {}, order: [], walked: false, early: false, xrayN: 0, decision: null }; MED.mount(R); },
  mount(R) {
    const T = R.tool, P = R.room.tool, pt = P.patients[T.v];
    $("#toolH").textContent = T.v ? `${P.name}: a new patient` : P.name;
    $("#tool").replaceChildren(h("div", { class: "clinic" },
      h("p", { class: "ptbar" }, h("b", {}, pt.name), `, ${pt.sub}. ${pt.intro}`),
      h("div", { class: "seg viewseg", role: "group", "aria-label": "Which side of the ankle" },
        ["outer", "inner"].map(x => h("button", { type: "button", "data-act": "t", "data-t": "view", "data-v": x, "aria-pressed": "false" }, x === "outer" ? "Outer side" : "Inner side"))),
      h("div", { class: "footbox", id: "footbox", "data-view": "outer" }, footSvg(T.v),
        P.points.map(([id, vw, x, y], n) => h("button", { type: "button", class: "pt", "data-act": "t", "data-t": "press", "data-v": id, "data-view": vw, style: `left:${x}%;top:${y}%` }, h("span", { "aria-hidden": "true" }, String(n + 1))))),
      h("p", { class: "small mute viewcap", id: "viewCap" }),
      h("p", { class: "says", id: "says", "aria-live": "polite" }, `Press a numbered spot to examine ${pt.name}.`),
      h("ul", { class: "findings", id: "findings", "aria-label": "What you found" }),
      h("div", { class: "row" },
        h("button", { type: "button", class: "btn", "data-act": "t", "data-t": "walk", id: "walkBtn" }, `Ask ${pt.name} to walk 4 steps`),
        T.v ? null : h("button", { type: "button", class: "btn", "data-act": "t", "data-t": "xray", id: "xrayBtn" }, "Order an X-ray")),
      h("div", { class: "walkstrip", id: "walkStrip", hidden: "" }, walkSvg(), h("p", { class: "small" }, pt.walk)),
      h("fieldset", { class: "decide" }, h("legend", {}, "Your call"),
        h("div", { class: "seg" }, h("button", { type: "button", "data-act": "t", "data-t": "decide", "data-v": "yes", "aria-pressed": "false" }, "Send for X-ray"),
          h("button", { type: "button", "data-act": "t", "data-t": "decide", "data-v": "no", "aria-pressed": "false" }, "No X-ray")),
        h("p", { class: "small mute", id: "decHint" }),
        h("button", { type: "button", class: "btn primary", "data-act": "check", id: "chk", "data-busy": "", hidden: "" }, "Check my call")),
      h("figure", { class: "ottawa", id: "ottawa", hidden: "" })));
    MED.sync(R);
  },
  sync(R) {
    const T = R.tool, P = R.room.tool, pt = P.patients[T.v]; if (!$("#footbox")) return;
    $("#footbox").dataset.view = T.view;
    $("#viewCap").textContent = T.view === "outer" ? "Outer side of the right foot: toes to the right." : "Inner side of the right foot: toes to the left.";
    press("#tool .viewseg button", T.view);
    $$("#footbox .pt").forEach((b, n) => {
      const id = b.dataset.v, p = P.points.find(x => x[0] === id), done = id in T.pressed;
      b.classList.toggle("done", done); b.classList.toggle("sore", done && T.pressed[id]);
      b.setAttribute("aria-label", done ? `Spot ${n + 1}, ${p[4]}: ${T.pressed[id] ? "it hurts" : "no pain"}` : `Press spot ${n + 1}`);
    });
    $("#findings").replaceChildren(...T.order.map(id => { const p = P.points.find(x => x[0] === id); return h("li", { class: T.pressed[id] ? "sore" : "ok" }, h("b", {}, p[4]), `: ${T.pressed[id] ? "it hurts" : "no pain"}`); }),
      ...(T.walked ? [h("li", { class: "ok" }, h("b", {}, "Walk test"), `: ${pt.walkShort}`)] : []));
    $("#walkBtn").disabled = T.walked;
    $("#walkStrip").hidden = !T.walked;
    const can = T.order.length > 0 || T.walked;
    $$("#tool .decide [data-t=decide]").forEach(b => { b.disabled = !can; b.setAttribute("aria-pressed", String(T.decision === b.dataset.v)); });
    $("#decHint").textContent = !can ? "Examine first, then choose." : R.retryOn ? "Choose, then press Check my call." : T.decision ? "Now say why, in one line." : "X-ray or no X-ray?";
    $("#chk").hidden = !R.retryOn;
  },
  act(R, type, val) {
    const T = R.tool, P = R.room.tool, pt = P.patients[T.v];
    if (type === "view") { if (T.view === val || !/^(outer|inner)$/.test(val)) return; T.view = val; MED.sync(R); record(R, `turned to the ${val} side of the ankle`, { quiet: true }); return; }
    if (type === "press") {
      const p = P.points.find(x => x[0] === val); if (!p) return;
      const sore = pt.tender.includes(val);
      $("#says").textContent = `${pt.name}: "${pt.says[val]}"`;
      if (val in T.pressed) return; // pressing again only repeats the answer
      T.pressed[val] = sore; T.order.push(val);
      MED.sync(R);
      dalilSay(p[6]);
      const keys = MED.keys(T);
      const react = T.v ? (sore ? "r_sore" : null) : !p[5] ? `decoy_${val}` : keys === 4 ? "allKeys" : keys === 1 ? "firstKey" : null;
      record(R, `pressed the ${p[4].toLowerCase()}: ${sore ? "it hurts" : "no pain"}`, { react });
      MED.note(R); return;
    }
    if (type === "walk") {
      if (T.walked) return;
      T.walked = true; MED.sync(R);
      refocus($("#tool .decide [data-t=decide]:not(:disabled)")); // the walk button is now disabled
      $("#says").textContent = pt.walk;
      record(R, `asked ${pt.name} to walk 4 steps: ${pt.walkShort}`, { react: T.v ? "r_walk" : "walk" });
      MED.note(R); return;
    }
    if (type === "xray") {
      if (T.v) return;
      T.xrayN++;
      const done = MED.keys(T) === 4 && T.walked;
      if (!done && !T.early) {
        T.early = true;
        record(R, "ordered an X-ray before finishing the exam", { quiet: true }); MED.note(R);
        return mentorTurn(R, "The student ordered an X-ray before finishing the exam. In role, in at most 35 words: the X-ray queue is two hours long; ask what they have found that makes them want one, and nudge them to examine first.", P.react.xrayEarly, "asked why an X-ray");
      }
      record(R, done ? "ordered an X-ray after the exam" : "ordered an X-ray again before finishing the exam", { react: done ? "xrayLate" : "xrayAgain" });
      return;
    }
    if (type === "decide") {
      if (!(T.order.length || T.walked) || !/^(yes|no)$/.test(val) || T.decision === val) return;
      T.decision = val; MED.sync(R);
      record(R, `chose: ${val === "yes" ? "send for X-ray" : "no X-ray"}`, { quiet: true });
    }
  },
  note(R) {
    const T = R.tool, keys = MED.keys(T), decoys = T.order.length - keys;
    noteSet(R, T.v ? "exam1" : "exam", `${T.v ? "Retry exam" : "Exam"}: ${keys} of 4 bony spots checked${decoys ? `, ${plural(decoys, "other spot")}` : ""}, walk test ${T.walked ? "done" : "not yet"}${T.early ? ", ordered an X-ray before finishing" : ""}.`);
  },
  ready(R) { return R.tool.decision && !R.retryOn ? { label: "Why? One line", button: "Submit the call", ph: "What you found, and what it means" } : null; },
  final(R) {
    const T = R.tool, P = R.room.tool, keys = MED.keys(T), no = T.decision === "no";
    const sum = `${no ? "No X-ray" : "Send for X-ray"}. Exam: ${keys} of 4 bony spots checked, walk test ${T.walked ? "done" : "not done"}`;
    return { k1: T.walked && keys >= 3, k2: no, what: "taught the real rule",
      plan: `The student made the call: ${sum}. Their one-line reason is above. React to their decision in one sentence, in role. Then teach the real rule: the Ottawa ankle rules say that if the patient can walk four steps and none of the four bony spots hurts when pressed (the back edges of both ankle bones, the base of the 5th metatarsal, the navicular), a break is very unlikely, so no X-ray. Omar most likely has a sprain: rest, ice, a support bandage, keep it raised, come back if he can't walk on it. End warmly, with no new question.`,
      practice: (no ? P.wrapYes : P.wrapNo) + P.wrap + " " + P.wrapEnd[no ? 0 : 1],
      after: () => MED.ottawa(R) };
  },
  ottawa(R) {
    const T = R.tool, P = R.room.tool, kp = P.points.filter(p => p[5]);
    const mini = vw => sv("svg", { viewBox: "0 0 400 260", class: "otsvg", role: "img", "aria-label": `${vw === "outer" ? "Outer" : "Inner"} side with the spots to press` },
      sv("path", { class: "f-skin", d: FOOT, transform: vw === "inner" ? "translate(400 0) scale(-1 1)" : null }),
      kp.map((p, n) => [p, n]).filter(([p]) => p[1] === vw).map(([p, n]) => sv("g", { class: "ot-pt", style: `--i:${n}` },
        sv("circle", { cx: p[2] * 4, cy: p[3] * 2.6, r: 30 }), sv("text", { x: p[2] * 4, y: p[3] * 2.6 + 11, "text-anchor": "middle" }, String(n + 1)))));
    const fig = $("#ottawa");
    fig.replaceChildren(h("div", { class: "otfeet" }, mini("outer"), mini("inner"), h("div", { class: "otwalk" }, h("b", {}, "4 steps"), h("span", {}, "Can they walk?"))),
      h("figcaption", {}, h("b", {}, "The Ottawa ankle rules. "), P.rule),
      h("ol", { class: "otlist" }, kp.map(p => h("li", {}, `${p[4]}: ${p[0] in T.pressed ? "you checked it" : "not checked"}`)),
        h("li", { class: "nonum" }, `Walk 4 steps: ${T.walked ? "you checked it" : "not checked"}`)));
    fig.hidden = false;
  },
  check(R) {
    const T = R.tool, c = R.room.coach;
    if (!T.decision) return { wait: "Choose X-ray or no X-ray first." };
    const found = "meta5" in T.pressed, yes = T.decision === "yes", ok = yes && found;
    return { ok, fb: ok ? c.ok : found ? c.no : c.miss, summary: `Chose ${yes ? "an X-ray" : "no X-ray"} for Lina after pressing ${MED.keys(T)} of 4 bony spots${found ? ", including the sore base of the 5th metatarsal" : ""}` };
  },
  stage(R) { return MED.keys(R.tool) === 4 && R.tool.walked ? 1 : 0; },
  measures(R) {
    const T = R.T0 || R.tool, keys = MED.keys(T);
    return [["Bony spots checked", `${keys} of 4`], ["Other spots pressed", T.order.length - keys], ["Walk test", T.walked ? "done" : "not done"],
      ["Exam before X-ray", T.early ? "no" : "yes"], ["Decision", T.decision ? (T.decision === "no" ? "no X-ray" : "X-ray") : "none yet"],
      ["Time to decide", R.tFinal != null && R.t3 != null ? fmt(R.tFinal - R.t3) : "not yet"]];
  },
  target(R, type, val) {
    return type === "press" ? $(`#footbox .pt[data-v="${val}"]`) : type === "view" ? $(`#tool .viewseg [data-v="${val}"]`) : type === "walk" ? $("#walkBtn")
      : type === "xray" ? $("#xrayBtn") : type === "decide" ? $(`#tool .decide [data-v="${val}"]`) : null;
  },
};

/* ===== Tool 2, the Site office: ramp designer ===== */
const TURN_NAME = { S: "a straight ramp", L: "an L-turn with a landing", U: "a U-turn with a landing" };
const ENG = {
  init(R, v) {
    R.tool = { v, rise: R.room.tool.rise[v], phase: v ? 2 : 1, len: 4, turn: "S", rails: false, first: null, adj: 0, usedTurn: false, committed: 4, timer: 0, say: 0 };
    ENG.mount(R);
  },
  geo(T) {
    const cm = Math.round(T.len * 100), pass = cm >= T.rise * 12, x = cm / T.rise, turn = T.phase === 2 ? T.turn : "S";
    let depth = cm, width = 220, r1 = cm;
    if (turn === "L") { r1 = Math.max(50, Math.min(cm - 50, 350)); depth = r1 + 150; width = 100 + 150 + (cm - r1); }
    else if (turn === "U") { r1 = cm / 2; depth = Math.round(cm / 2) + 150; width = 380; }
    return { cm, pass, x, turn, depth, width, r1, r2: cm - r1, fits: depth <= 500 && width <= 700 };
  },
  mount(R) {
    const T = R.tool;
    $("#toolH").textContent = T.v ? "Ramp designer: the back door" : "Ramp designer";
    $("#tool").replaceChildren(h("div", { class: "ramp" },
      h("p", { class: "rfacts" }, "Door: ", h("b", {}, `${T.rise} cm`), " above the ground. Rule: at most 1 cm up for every 12 cm along (", ...rich("{{slope|1:12}}", R.room), ")."),
      h("div", { class: "rdraw" },
        h("figure", { class: "rplan" }, sv("svg", { id: "rPlan", viewBox: "0 0 262 300", role: "img" }), h("figcaption", {}, "Plan, from above")),
        h("figure", { class: "rside" }, sv("svg", { id: "rSide", viewBox: "0 0 520 130", role: "img" }), h("figcaption", {}, "Side view. Height drawn 2 times taller so you can see the slope; a turned ramp is shown unfolded."))),
      h("div", { class: "rctl" },
        h("label", { class: "rlab", for: "rLen" }, "Ramp length"),
        h("div", { class: "rlen" }, h("input", { type: "range", id: "rLen", min: "1", max: "10", step: "0.1", "data-tin": "len", "aria-describedby": "rRead" }),
          h("input", { type: "number", id: "rNum", min: "1", max: "10", step: "0.1", inputmode: "decimal", "data-tin": "num", "aria-label": "Ramp length in metres" }), h("span", { "aria-hidden": "true" }, "m")),
        h("p", { class: "readout", id: "rRead" }),
        h("div", { id: "rShape", hidden: "" },
          h("p", { class: "rlab", id: "rTurnH" }, "Shape"),
          h("div", { class: "seg", role: "group", "aria-labelledby": "rTurnH" }, ["S", "L", "U"].map(k => h("button", { type: "button", "data-act": "t", "data-t": "turn", "data-v": k, "aria-pressed": "false" }, k === "S" ? "Straight" : k === "L" ? "L-turn with a landing" : "U-turn with a landing"))),
          h("button", { type: "button", class: "btn small", id: "rRails", "data-act": "t", "data-t": "rails", "aria-pressed": "false" }, "Handrails on both sides")),
        h("div", { class: "row" }, h("button", { type: "button", class: "btn primary", id: "rSubmit", "data-act": "t", "data-t": "submitLen", "data-busy": "" }, "Submit this length"),
          h("button", { type: "button", class: "btn primary", id: "chk", "data-act": "check", "data-busy": "", hidden: "" }, "Check my ramp"))),
      h("p", { class: "sr", id: "rLive", "aria-live": "polite" })));
    ENG.sync(R);
  },
  sync(R) {
    const T = R.tool; if (!$("#rPlan")) return;
    $("#rShape").hidden = T.phase !== 2;
    $("#rSubmit").hidden = T.phase !== 1;
    $("#chk").hidden = !R.retryOn;
    press("#rShape [data-t=turn]", T.turn);
    $("#rRails").setAttribute("aria-pressed", String(T.rails));
    ENG.draw(R);
  },
  draw(R, skip) {
    const T = R.tool, g = ENG.geo(T);
    if (skip !== "rLen") $("#rLen").value = String(T.len);
    if (skip !== "rNum") $("#rNum").value = T.len.toFixed(1);
    const parts = [h("span", {}, `Length ${T.len.toFixed(1)} m`), h("span", {}, `Slope 1 : ${g.x.toFixed(1)}`), h("span", { class: g.pass ? "ok" : "bad" }, g.pass ? "Passes 1:12" : "Too steep for 1:12")];
    if (T.phase === 2) parts.push(h("span", { class: g.fits ? "ok" : "bad" }, g.fits ? "Fits in the 5 m" : g.depth <= 500 ? "Too wide for the space" : `Needs ${(g.depth / 100).toFixed(1)} m, only 5 m free`));
    $("#rRead").replaceChildren(...parts);
    $("#rPlan").replaceChildren(...ENG.plan(T, g)); $("#rPlan").setAttribute("aria-label", `Plan from above: ${ENG.describe(T, g)}.`);
    $("#rSide").replaceChildren(...ENG.side(T, g)); $("#rSide").setAttribute("aria-label", `Side view: the ramp rises ${T.rise} cm over ${T.len.toFixed(1)} m, slope 1 to ${g.x.toFixed(1)}.`);
  },
  plan(T, g) {
    const s = 0.25, X0 = 30, Y0 = 40, P = cm => cm * s, out = [];
    const rect = (x, y, w, hh, cls) => sv("rect", { x: X0 + P(x), y: Y0 + P(y), width: P(w), height: P(hh), class: cls });
    const line = (x1, y1, x2, y2, cls) => sv("line", { x1: X0 + P(x1), y1: Y0 + P(y1), x2: X0 + P(x2), y2: Y0 + P(y2), class: cls });
    out.push(rect(0, 0, 700, 1000, "rp-space"));
    for (let m = 1; m <= 10; m++) out.push(line(-16, m * 100, 0, m * 100, "rp-tick"));
    out.push(sv("text", { class: "rp-t", x: X0 - 6, y: Y0 + P(500) + 14, "text-anchor": "end" }, "5 m"), sv("text", { class: "rp-t", x: X0 - 6, y: Y0 + P(1000) - 4, "text-anchor": "end" }, "10 m"));
    if (T.phase === 2) out.push(rect(0, 500, 700, 500, "rp-out"), line(0, 500, 700, 500, "rp-limit"), sv("text", { class: "rp-t rp-warn", x: X0 + P(700) - 4, y: Y0 + P(500) + 14, "text-anchor": "end" }, "Path: no ramp past 5 m"));
    out.push(sv("rect", { class: "rp-bldg", x: X0, y: Y0 - 24, width: P(700), height: 24 }), sv("text", { class: "rp-tb", x: X0 + P(700) - 6, y: Y0 - 8, "text-anchor": "end" }, "School building"));
    out.push(sv("rect", { class: "rp-door", x: X0 + P(100), y: Y0 - 7, width: P(120), height: 7 }), sv("text", { class: "rp-tb", x: X0 + P(160), y: Y0 - 11, "text-anchor": "middle" }, "Door"));
    out.push(line(0, -96, 0, 1000, "rp-wall"), sv("text", { class: "rp-t", x: X0 + 4, y: Y0 + P(160), transform: `rotate(-90 ${X0 + 4} ${Y0 + P(160)})`, "text-anchor": "middle", dy: "-8" }, "Wall"));
    const bad = T.phase === 2 && !g.fits, rc = bad ? " rp-bad" : "";
    const run = (x, y, w, hh, vert) => [rect(x, y, w, hh, "rp-run" + rc), ...(T.rails ? (vert ? [line(x, y, x, y + hh, "rp-rail"), line(x + w, y, x + w, y + hh, "rp-rail")] : [line(x, y, x + w, y, "rp-rail"), line(x, y + hh, x + w, y + hh, "rp-rail")]) : [])];
    if (g.turn === "L") out.push(...run(100, 0, 120, g.r1, true), rect(100, g.r1, 150, 150, "rp-land" + rc), ...run(250, g.r1 + 15, g.r2, 120, false));
    else if (g.turn === "U") out.push(...run(100, 0, 120, g.r1, true), rect(100, g.r1, 280, 150, "rp-land" + rc), ...run(260, 0, 120, g.r2, true));
    else out.push(...run(100, 0, 120, g.cm, true));
    return out;
  },
  side(T, g) {
    const kx = 470 / 1150, ky = 2 * kx, G = 104, XR = 496, top = G - T.rise * ky, out = [];
    out.push(sv("line", { class: "rp-ground", x1: 8, y1: G, x2: 516, y2: G }), sv("rect", { class: "rp-bldg", x: XR, y: G - 96, width: 18, height: 96 }));
    let pts;
    if (g.turn === "S") pts = [[XR - g.cm * kx, G], [XR, top]];
    else { const hL = G - T.rise * (g.r2 / g.cm) * ky, x0 = XR - (g.cm + 150) * kx; pts = [[x0, G], [x0 + g.r2 * kx, hL], [x0 + (g.r2 + 150) * kx, hL], [XR, top]]; }
    out.push(sv("polygon", { class: g.pass ? "rp-body" : "rp-body rp-steep", points: [...pts, [XR, G]].map(p => p.map(n => n.toFixed(1)).join(",")).join(" ") }));
    out.push(sv("text", { class: "rp-t", x: XR - 6, y: top - 7, "text-anchor": "end" }, `${T.rise} cm`));
    out.push(sv("text", { class: g.pass ? "rp-t" : "rp-t rp-warn", x: (pts[0][0] + XR) / 2, y: G + 18, "text-anchor": "middle" }, `slope 1 : ${g.x.toFixed(1)}`));
    return out;
  },
  describe(T, g) { return `${TURN_NAME[g.turn]}, ${T.len.toFixed(1)} m long, slope 1:${g.x.toFixed(1)} (${g.pass ? "passes 1:12" : "too steep"})${T.phase === 2 ? `, ${g.fits ? "fits in 5 m" : "does not fit in 5 m"}, handrails ${T.rails ? "on" : "off"}` : ""}`; },
  input(R, el, type) {
    const T = R.tool;
    let v = parseFloat(String(el.value).replace(",", "."));
    if (!isFinite(v)) return;
    if (el.id === "rLen" || type === "change") v = Math.min(10, Math.max(1, v));
    if (v < 1 || v > 10) return; // still typing
    T.len = Math.round(v * 10) / 10;
    ENG.draw(R, el.id);
    clearTimeout(T.timer);
    T.timer = setTimeout(() => safe(() => toolAct("len", T.len, "user")), type === "change" ? 0 : 700);
  },
  preview(R, v) { R.tool.len = Math.round(v * 10) / 10; ENG.draw(R); },
  act(R, type, val) {
    const T = R.tool;
    if (type === "len") {
      const v = Math.min(10, Math.max(1, Math.round(+val * 10) / 10)); if (!isFinite(v)) return;
      T.len = v; ENG.draw(R);
      if (T.len === T.committed) return;
      T.committed = T.len; if (T.phase === 2) T.adj++;
      const g = ENG.geo(T);
      record(R, `set the ramp to ${ENG.describe(T, g)}`, ENG.reaction(R, g));
      ENG.announce(R, g); ENG.note(R); return;
    }
    if (type === "turn") {
      if (T.phase !== 2 || T.turn === val || !TURN_NAME[val]) return;
      T.turn = val; if (val !== "S") T.usedTurn = true; T.adj++;
      ENG.sync(R);
      const g = ENG.geo(T);
      record(R, `changed it to ${TURN_NAME[val]}: ${g.fits ? "fits in 5 m" : g.depth > 500 ? `needs ${(g.depth / 100).toFixed(1)} m of depth` : "too wide"}`, ENG.reaction(R, g));
      ENG.announce(R, g); ENG.note(R); return;
    }
    if (type === "rails") {
      if (T.phase !== 2) return;
      T.rails = !T.rails; T.adj++; ENG.sync(R);
      record(R, `${T.rails ? "added" : "removed"} handrails`, { react: T.rails ? "rails" : null });
      ENG.note(R); return;
    }
    if (type === "submitLen") return ENG.submitLen(R);
  },
  reaction(R, g) {
    const T = R.tool;
    if (!g.pass) return { react: "steep" };
    if (T.phase === 1) return {};
    if (g.fits) return { react: "fitYes" };
    if (g.turn === "U") return { react: "uNo", line: `So close! A U-turn needs ${(g.depth / 100).toFixed(1)} metres of depth here, and we only have 5. Any other shape?` };
    if (g.depth <= 500) return { react: "wide" };
    return { react: "fitNo", line: `It needs ${(g.depth / 100).toFixed(1)} metres of depth, and we only have 5. What could change its shape?` };
  },
  announce(R, g) {
    const T = R.tool; clearTimeout(T.say);
    T.say = setTimeout(() => { const el = $("#rLive"); if (el) el.textContent = `${T.len.toFixed(1)} metres, slope 1 to ${g.x.toFixed(1)}, ${g.pass ? "passes" : "too steep"}${T.phase === 2 ? `, ${g.fits ? "fits" : "does not fit"}` : ""}.`; }, 600);
  },
  note(R) { const T = R.tool; if (T.phase !== 2) return; noteSet(R, T.v ? "ramp1" : "ramp", `${T.v ? "Retry ramp" : "Ramp now"}: ${ENG.describe(T, ENG.geo(T))}${T.v ? "" : `. ${plural(T.adj, "adjustment")} after the twist`}.`); },
  async submitLen(R) {
    const T = R.tool, P = R.room.tool; if (T.phase !== 1 || R.busy) return;
    clearTimeout(T.timer); T.committed = T.len;
    const g = ENG.geo(T), idx = g.cm === T.rise * 12 ? 0 : !g.pass ? 1 : 2;
    record(R, `submitted a ramp length of ${T.len.toFixed(1)} m (slope 1:${g.x.toFixed(1)})`, { quiet: true });
    const me = bubble("me", `My answer: a ${T.len.toFixed(1)} m ramp.`);
    const out = await mentorTurn(R, `The student submitted a ramp length of ${T.len.toFixed(1)} metres for the 60 cm door (slope 1:${g.x.toFixed(1)}, it ${g.pass ? "passes" : "fails"} the 1:12 rule). React to their answer in one sentence. If it is too steep or longer than needed, show the working: 60 x 12 = 720 cm, so 7.2 metres. Then give the twist: there are only 5 metres of space in front of the door. Ask what they would do. At most 60 words.`, P.twist[idx], "gave the twist", `My answer: a ${T.len.toFixed(1)} m ramp.`);
    if (R !== S.R) return;
    if (out === "busy" || out === "safety" || out == null) { me.remove(); return; }
    T.first = T.len; T.phase = 2;
    if (g.pass && g.cm <= 800) keyHit(R, 0);
    addNote(R, "Measured", `First length: ${T.len.toFixed(1)} m (slope 1:${g.x.toFixed(1)}, ${g.pass ? "passes 1:12" : "too steep"}).`);
    ENG.sync(R); composer();
    refocus($("#rShape [data-t=turn]")); // the submit button is now hidden
    R.mid = true; dalilLead(R);
  },
  ready(R) { return R.tool.phase === 2 && !R.retryOn ? { label: "Explain your design to the head teacher in one line", button: "Submit design", ph: "One line about your ramp" } : null; },
  final(R) {
    const T = R.tool, P = R.room.tool, g = ENG.geo(T), k2 = g.pass && g.fits, desc = ENG.describe(T, g);
    return { k1: false, k2, what: "taught the real fix",
      plan: `The student's final design: ${desc}. Their one-line explanation for the head teacher is above. React to their design in one sentence, in role. Then teach the real fix: turn the ramp into shorter runs with a flat landing at the turn, about 1.5 by 1.5 metres, so a wheelchair can rest and turn, with handrails on both sides; if even that won't fit, a small platform lift. Engineering lives in the gap between the rule, the space and the budget. End warmly, with no new question.`,
      practice: (k2 ? P.wrap[0] : "") + P.wrap[1],
      after: () => addNote(R, "Measured", `Final design: ${desc}.`) };
  },
  check(R) { const T = R.tool, g = ENG.geo(T), c = R.room.coach, ok = g.pass && g.fits; return { ok, fb: ok ? c.ok : !g.pass ? c.steep : c.fit, summary: `For the 45 cm door: ${ENG.describe(T, g)}` }; },
  stage(R) { return R.tool.phase === 2 ? 1 : 0; },
  measures(R) {
    const T = R.T0 || R.tool, g = ENG.geo(T);
    return [["First length", T.first == null ? "not submitted" : `${T.first.toFixed(1)} m`], ["Final slope", `1:${g.x.toFixed(1)}`], ["Fits in 5 m", T.phase === 2 ? (g.fits ? "yes" : "no") : "not yet"],
      ["Adjustments after the twist", T.adj], ["Used a turn", T.usedTurn ? "yes" : "no"], ["Time", R.tFinal != null && R.t3 != null ? fmt(R.tFinal - R.t3) : "not yet"]];
  },
  target(R, type, val) { return type === "len" ? $("#rLen") : type === "submitLen" ? $("#rSubmit") : type === "turn" ? $(`#rShape [data-v="${val}"]`) : type === "rails" ? $("#rRails") : null; },
};

/* ===== Tool 3, the Studio: logo maker ===== */
function lum(hex) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const SYMS = { // drawn in a 100 x 100 box: m = main color, d = detail color, f = typeface
  orange: (m, d) => [sv("circle", { cx: 50, cy: 50, r: 46, fill: m }), sv("circle", { cx: 50, cy: 50, r: 37, fill: d }),
    ...[0, 60, 120].map(a => sv("line", { x1: 50, y1: 14, x2: 50, y2: 86, stroke: m, "stroke-width": 5, transform: `rotate(${a} 50 50)` })), sv("circle", { cx: 50, cy: 50, r: 6, fill: m })],
  drop: (m, d) => [sv("path", { d: "M50 4 C50 4 16 46 16 64 a34 34 0 0 0 68 0 C84 46 50 4 50 4 Z", fill: m }), sv("path", { d: "M34 64 a16 16 0 0 0 12 16", stroke: d, "stroke-width": 6, fill: "none", "stroke-linecap": "round" })],
  leaf: (m, d) => [sv("path", { d: "M10 90 C10 40 42 10 92 10 C92 60 60 90 10 90 Z", fill: m }), sv("path", { d: "M20 80 L74 26", stroke: d, "stroke-width": 5, "stroke-linecap": "round" })],
  sun: (m, d) => [...[0, 45, 90, 135, 180, 225, 270, 315].map(a => sv("line", { x1: 50, y1: 5, x2: 50, y2: 19, stroke: m, "stroke-width": 8, "stroke-linecap": "round", transform: `rotate(${a} 50 50)` })),
    sv("circle", { cx: 50, cy: 50, r: 25, fill: m }), sv("circle", { cx: 50, cy: 50, r: 10, fill: d })],
  cup: (m, d) => [sv("path", { d: "M22 30 H78 L70 96 H30 Z", fill: m }), sv("rect", { x: 16, y: 20, width: 68, height: 12, rx: 5, fill: m }),
    sv("path", { d: "M58 20 L70 2", stroke: m, "stroke-width": 7, "stroke-linecap": "round" }), sv("rect", { x: 32, y: 52, width: 36, height: 14, rx: 3, fill: d })],
  s: (m, d, f) => [sv("text", { x: 50, y: 86, "text-anchor": "middle", "font-family": f[2], "font-weight": f[3], "font-size": 100, fill: m }, "S")],
};
const SLOT = { sym: "symbol", bg: "background", main: "main color", acc: "accent", font: "typeface", lay: "layout" };
const DES = {
  init(R, v) {
    if (v && R.T0) { R.tool = { ...R.T0, v: 1, asked: new Set(R.T0.asked) }; DES.mount(R); return; } // the retry keeps the design
    R.tool = { v: 0, sym: null, bg: "cream", main: "dark", acc: null, font: "clean", lay: "name", asked: new Set(), askedFirst: null, askedBefore: false, designActs: 0, versions: 0, after: 0 };
    DES.mount(R);
  },
  hex(k) { const s = ROOM.des.tool.swatches.find(x => x[0] === k); return s ? s[2] : "#000000"; },
  label(type, v) {
    const P = ROOM.des.tool, pick = (list, k) => (list.find(x => x[0] === k) || [k, k])[1];
    if (v == null) return "none";
    return type === "sym" ? pick(P.symbols, v) : type === "font" ? pick(P.fonts, v) : type === "lay" ? pick(P.layouts, v) : pick(P.swatches, v);
  },
  measure(T) {
    const P = ROOM.des.tool, bg = DES.hex(T.bg), main = DES.hex(T.main), cup = T.v ? P.kraft : bg;
    const lidLayout = T.lay === "flex" || (T.lay === "name" && (T.font === "round" || T.font === "clean"));
    const cSign = ratio(main, bg), cCup = ratio(main, cup);
    return { cSign, cCup, colors: new Set([T.bg, T.main, T.acc].filter(Boolean)).size, thin: T.font === "type", lidLayout, lid: cCup >= 4.5 && lidLayout };
  },
  data(T) {
    const m = DES.measure(T);
    return JSON.stringify({ version: T.versions, symbol: DES.label("sym", T.sym), colors: { background: DES.label("bg", T.bg), main: DES.label("main", T.main), accent: DES.label("acc", T.acc) },
      color_count: m.colors, typeface: DES.label("font", T.font), layout: DES.label("lay", T.lay), contrast: +m.cSign.toFixed(1), readable_on_lid: m.lid });
  },
  describe(T) { const l = (k, v) => DES.label(k, v).split(":")[0].toLowerCase(); return `${T.sym ? `${l("sym", T.sym)} symbol` : "no symbol"}, ${l("main", T.main)} on ${l("bg", T.bg)}${T.acc ? ` with a ${l("acc", T.acc)} accent` : ""}, ${l("font", T.font)} letters, ${l("lay", T.lay)} layout`; },
  mount(R) {
    const T = R.tool, P = R.room.tool;
    $("#toolH").textContent = T.v ? "Logo maker: kraft paper cups" : P.name;
    const opt = (name, value, face, label, hideLabel) => h("label", { class: "opt", title: label }, h("input", { type: "radio", class: "rin", name: "lg-" + name, value, "data-tin": name }), face, h("span", { class: hideLabel ? "sr" : "olab" }, label));
    const sw = (name, list) => list.map(([k, label, hex]) => opt(name, k, h("span", { class: "face sw", style: `--c:${hex}` }), label, true));
    const none = name => opt(name, "none", h("span", { class: "face sw none" }), "None", true);
    const icon = k => { const s = sv("svg", { viewBox: "0 0 100 100", class: "face sym", "aria-hidden": "true" }); s.append(...SYMS[k]("#F47C20", "#FFF4E0", P.fonts[0])); return s; };
    $("#tool").replaceChildren(h("div", { class: "logo" },
      h("div", { class: "lprev" }, sv("svg", { id: "lSvg", viewBox: "0 0 640 270", role: "img" })),
      h("p", { class: "readout", id: "lRead" }),
      h("p", { class: "small mute" }, ...rich("Aim for a {{contrast}} of at least 4.5 : 1 so the name reads from across the street.", R.room)),
      h("div", { class: "lask", id: "lAsk", hidden: T.v ? "" : null }, h("p", { class: "rlab" }, "Ask Rania first"),
        h("div", { class: "chips" }, P.questions.map(([k, q]) => h("button", { type: "button", class: "chipbtn", "data-act": "t", "data-t": "ask", "data-v": k, "data-busy": "" }, q)))),
      h("fieldset", { class: "lgrp" }, h("legend", {}, "Symbol"), h("div", { class: "opts" }, opt("sym", "none", h("span", { class: "face sym none" }, "Aa"), "None"), P.symbols.map(([k, label]) => opt("sym", k, icon(k), label)))),
      h("fieldset", { class: "lgrp" }, h("legend", {}, "Background (sign and cup)"), h("div", { class: "opts sws" }, sw("bg", P.swatches))),
      h("fieldset", { class: "lgrp" }, h("legend", {}, "Main color (name and symbol)"), h("div", { class: "opts sws" }, sw("main", P.swatches))),
      h("fieldset", { class: "lgrp" }, h("legend", {}, "Accent (optional, adds a color)"), h("div", { class: "opts sws" }, none("acc"), sw("acc", P.swatches))),
      h("fieldset", { class: "lgrp" }, h("legend", {}, ...rich("{{typeface|Typeface}}", R.room)), h("div", { class: "opts" }, P.fonts.map(([k, label, fam, wt]) => opt("font", k, h("span", { class: "face fnt", style: `font-family:${fam};font-weight:${wt}` }, "Squeeze"), label)))),
      h("fieldset", { class: "lgrp" }, h("legend", {}, "Layout"), h("div", { class: "opts" }, P.layouts.map(([k, label]) => opt("lay", k, h("span", { class: "face lay" }, label.split(":")[0]), label, true)))),
      h("div", { class: "row" }, h("button", { type: "button", class: "btn primary", id: "lSubmit", "data-act": "t", "data-t": "submit", "data-busy": "" }, "Show Rania"),
        h("button", { type: "button", class: "btn primary", id: "chk", "data-act": "check", "data-busy": "", hidden: "" }, "Check my logo"),
        h("span", { class: "small mute", id: "lVer" }))));
    DES.sync(R);
  },
  sync(R) {
    const T = R.tool; if (!$("#lSvg")) return;
    const val = { sym: T.sym || "none", bg: T.bg, main: T.main, acc: T.acc || "none", font: T.font, lay: T.lay };
    $$("#tool .rin").forEach(i => (i.checked = val[i.dataset.tin] === i.value));
    $$("#lAsk [data-t=ask]").forEach(b => b.classList.toggle("used", T.asked.has(b.dataset.v)));
    $("#lSubmit").hidden = !!R.retryOn || !!T.v;
    $("#chk").hidden = !R.retryOn;
    $("#lVer").textContent = T.v ? "" : T.versions ? `Rania has seen ${plural(T.versions, "version")}.` : "Rania hasn't seen it yet.";
    DES.draw(R);
  },
  draw(R) {
    const T = R.tool, P = R.room.tool, m = DES.measure(T), f = P.fonts.find(x => x[0] === T.font) || P.fonts[0];
    const bg = DES.hex(T.bg), main = DES.hex(T.main), acc = T.acc ? DES.hex(T.acc) : null, cup = T.v ? P.kraft : bg;
    const name = (x, y, size, fill, anchor = "middle") => sv("text", { x, y, "text-anchor": anchor, "font-family": f[2], "font-weight": f[3], "font-size": size, fill }, "Squeeze");
    const sym = (x, y, size, fill, detail) => (T.sym ? sv("g", { transform: `translate(${x} ${y}) scale(${size / 100})` }, ...SYMS[T.sym](fill, detail, f)) : null);
    const out = [sv("rect", { x: 16, y: 24, width: 304, height: 176, rx: 14, fill: bg, class: "lg-edge" })];
    const lay = T.sym ? T.lay : "name";
    if (lay === "side") out.push(sym(34, 76, 72, main, acc || bg), name(120, 126, 36, main, "start"));
    else if (lay === "name") out.push(name(168, 128, 46, main));
    else out.push(sym(133, 38, 70, main, acc || bg), name(168, 172, 34, main));
    out.push(sv("path", { d: "M372 70 H476 L462 228 H386 Z", fill: cup, class: "lg-edge" }), sv("rect", { x: 366, y: 58, width: 116, height: 14, rx: 6, fill: cup, class: "lg-edge" }));
    if (lay === "side") out.push(sym(380, 126, 26, main, acc || cup), name(410, 145, 13.5, main, "start"));
    else if (lay === "name") out.push(name(424, 152, 19, main));
    else out.push(sym(402, 94, 44, main, acc || cup), name(424, 172, 17, main));
    out.push(sv("circle", { cx: 568, cy: 128, r: 56, fill: cup, class: "lg-edge" }), sv("circle", { cx: 568, cy: 128, r: 46, fill: "none", class: "lg-rim" }));
    if (T.lay === "flex") out.push(T.sym ? sym(536, 96, 64, main, cup) : name(568, 133, 13, main));
    else if (lay === "side") out.push(sym(536, 121, 14, main, cup), name(553, 131, 7, main, "start"));
    else if (lay === "name") out.push(name(568, 132, 12, main));
    else out.push(sym(557, 101, 22, main, cup), name(568, 140, 7.5, main));
    out.push(sv("text", { class: "lg-cap", x: 168, y: 222, "text-anchor": "middle" }, "Shop sign"), sv("text", { class: "lg-cap", x: 424, y: 252, "text-anchor": "middle" }, T.v ? "Kraft paper cup" : "Cup"),
      sv("text", { class: "lg-cap", x: 568, y: 208, "text-anchor": "middle" }, "Lid, from above"));
    const svg = $("#lSvg"); svg.replaceChildren(...out.filter(Boolean));
    svg.setAttribute("aria-label", `Preview on a shop sign, a cup and a lid: ${DES.describe(T)}.`);
    const parts = [h("span", { class: m.cSign >= 4.5 ? "ok" : "bad" }, `Name on the sign: ${m.cSign.toFixed(1)} : 1, ${m.cSign >= 4.5 ? "easy to read" : "hard to read"}`), h("span", {}, plural(m.colors, "color"))];
    if (T.v) parts.push(h("span", { class: m.cCup >= 4.5 ? "ok" : "bad" }, `On kraft brown: ${m.cCup.toFixed(1)} : 1`));
    if (T.versions || T.v) parts.push(h("span", { class: m.lid ? "ok" : "bad" }, m.lid ? "Reads on the lid" : "Too small to read on the lid"));
    $("#lRead").replaceChildren(...parts);
  },
  input(R, el, type) { if (type === "change" && el.type === "radio" && el.checked) toolAct(el.dataset.tin, el.value, "user"); },
  act(R, type, val) {
    const T = R.tool, P = R.room.tool;
    if (type === "ask") return DES.ask(R, val);
    if (type === "submit") return DES.submit(R);
    if (!SLOT[type]) return;
    const v = val === "none" ? null : val;
    const ok = v == null ? type === "sym" || type === "acc" : type === "sym" ? !!SYMS[v] : type === "font" ? P.fonts.some(x => x[0] === v) : type === "lay" ? P.layouts.some(x => x[0] === v) : P.swatches.some(x => x[0] === v);
    if (!ok || T[type] === v) { DES.sync(R); return; }
    T[type] = v; T.designActs++; if (T.versions) T.after++;
    if (type === "sym" && v && T.lay === "name") T.lay = "stacked"; // a new symbol shows at once, not hidden by "Name only"
    DES.sync(R);
    const m = DES.measure(T);
    record(R, `chose the ${SLOT[type]}: ${DES.label(type, v)}${type === "bg" || type === "main" ? ` (name contrast ${m.cSign.toFixed(1)}:1)` : ""}`, { react: type === "acc" && m.colors >= 3 ? "three" : null });
  },
  async ask(R, key) {
    const T = R.tool, P = R.room.tool, q = P.questions.find(x => x[0] === key); if (!q || R.busy || T.v) return;
    const first = !T.asked.has(key), snap = { af: T.askedFirst, ab: T.askedBefore };
    if (first) { T.asked.add(key); R.qs++; if (key === "customers") { T.askedFirst = T.designActs === 0 && T.versions === 0; T.askedBefore = T.versions === 0; } }
    DES.sync(R); signals();
    const el = bubble("me", q[1]);
    record(R, `asked Rania: "${q[1]}"`, { quiet: true });
    const out = await mentorTurn(R, `The student asked you, the client: "${q[1]}". Answer in role in at most 40 words, using this fact: ${q[2]}`, q[2], "answered a question", q[1]);
    if (R === S.R && (out === "busy" || out === "safety") && first) { el.remove(); T.asked.delete(key); R.qs--; T.askedFirst = snap.af; T.askedBefore = snap.ab; DES.sync(R); signals(); }
    else if (out === "busy" || out === "safety") el.remove();
  },
  async submit(R) {
    const T = R.tool, P = R.room.tool; if (R.busy || T.v) return;
    T.versions++;
    const n = T.versions, m = DES.measure(T), data = DES.data(T);
    const issue = m.cSign < 4.5 ? "contrast" : m.colors >= 3 ? "three" : m.thin ? "thin" : !m.lid ? "lid" : null;
    record(R, `showed Rania version ${n}: ${DES.describe(T)}`, { quiet: true });
    let plan, practice;
    if (n === 1) {
      practice = `${P.openers[T.sym || "none"]} ${issue ? P.issues[issue] + " " : ""}${P.pushback}`;
      plan = `The student showed you their first logo version, as data: ${data}. React as the client in at most 60 words: one thing you like, then one honest problem if there is one (contrast under 4.5 means the name is hard to read from across the street; 3 colors cost more to print). Then push back: your cousin says it looks like a medicine bottle, and it must work on a cup lid. Ask how they would change it.`;
    } else if (!issue) {
      practice = P.approve;
      plan = `The student showed you version ${n} of the logo, as data: ${data}. It reads on the lid and the contrast is good. Approve it warmly, in role, and ask them to pitch it to you in one sentence. At most 40 words.`;
    } else {
      practice = P.again.replace("{issue}", P.issues[issue]);
      plan = `The student showed you version ${n} of the logo, as data: ${data}. React in role in at most 40 words: say what got better, then this one problem: ${P.issues[issue]} Ask for one more change, or a one-sentence pitch as it is.`;
    }
    DES.sync(R);
    const me = bubble("me", `Here is version ${n} of my logo.`);
    const out = await mentorTurn(R, plan, practice, `reacted to logo version ${n}`, `Here is version ${n} of my logo.`);
    if (R !== S.R) return;
    if (out === "busy" || out === "safety" || out == null) { me.remove(); T.versions--; DES.sync(R); return; }
    addNote(R, "Measured", `Showed Rania version ${n}: ${DES.describe(T)}. Name contrast ${m.cSign.toFixed(1)}:1, ${m.lid ? "reads on the lid" : "too small for the lid"}.`);
    if (n === 1) { R.mid = true; dalilLead(R); }
    composer();
  },
  ready(R) { return R.tool.versions >= 2 && !R.retryOn ? { label: "Pitch it to Rania in one sentence", button: "Pitch it", ph: "One sentence about your logo" } : null; },
  final(R, text) {
    const T = R.tool, P = R.room.tool, m = DES.measure(T), k2 = m.lid && m.cSign >= 4.5;
    return { k1: T.askedBefore || PITCH.test(norm(text)), k2, what: "gave feedback on the pitch",
      plan: `The student pitched the logo in one sentence (above). The design, as data: ${DES.data(T)}. React as the client in one sentence. Then share the lesson: you pitch, the client pushes back, you make it better. Good designers start with who it's for: here, students on a break with a little pocket money, so bright, quick and cheap to print. End warmly, with no new question.`,
      practice: (k2 ? P.wrap[0] : "") + P.wrap[1] };
  },
  check(R) {
    const T = R.tool, c = R.room.coach, m = DES.measure(T), ok = m.cCup >= 4.5 && m.lidLayout;
    return { ok, fb: ok ? c.ok : m.cCup < 4.5 ? c.no : c.lid, summary: `On kraft brown cups: ${DES.describe(T)}, contrast ${m.cCup.toFixed(1)}:1, ${m.lidLayout ? "symbol or bold name on the lid" : "full logo on the lid"}` };
  },
  stage(R) { return R.tool.versions ? 1 : 0; },
  measures(R) {
    const T = R.T0 || R.tool, m = DES.measure(T);
    return [["Asked about customers first", T.askedFirst ? "yes" : T.asked.has("customers") ? "asked later" : "no"], ["Versions shown", T.versions],
      ["Contrast on the sign", `${m.cSign.toFixed(1)}:1 (${m.cSign >= 4.5 ? "passes" : "too low"})`], ["Readable at lid size", m.lid ? "yes" : "no"],
      ["Time", R.tFinal != null && R.t3 != null ? fmt(R.tFinal - R.t3) : "not yet"]];
  },
  target(R, type, val) {
    if (type === "ask") return $(`#lAsk [data-v="${val}"]`);
    if (type === "submit") return $("#lSubmit");
    const i = $(`#tool input[name="lg-${type}"][value="${val}"]`); return i ? i.closest("label") : null;
  },
};
const TOOLS = { med: MED, eng: ENG, des: DES };

/* ===== v3: the majors catalog (app3/majors/, plain data) ===== */
const CAT = window.TRY_MAJORS && Array.isArray(window.TRY_MAJORS.faculties) && Array.isArray(window.TRY_MAJORS.majors) ? window.TRY_MAJORS : { faculties: [], majors: [] };
const FAC = Object.fromEntries(CAT.faculties.map(f => [f.id, f]));
const MAJ = {};
for (const m of CAT.majors) if (m && typeof m.id === "string" && FAC[m.faculty] && m.task && !MAJ[m.id]) MAJ[m.id] = m;
const BY_FAC = Object.fromEntries(CAT.faculties.map(f => [f.id, Object.values(MAJ).filter(m => m.faculty === f.id)
  .sort((a, b) => (b.flagship ? 1 : 0) - (a.flagship ? 1 : 0) || a.name.localeCompare(b.name))]));
const LAB = { med: "Clinic", eng: "Site office", des: "Studio" };
const FLAGSHIP = Object.fromEntries(Object.values(MAJ).filter(m => ROOM[m.flagship]).map(m => [m.flagship, m]));
const RIASEC = [["S", "Helping"], ["R", "Building"], ["A", "Creating"], ["I", "Figuring out"], ["E", "Leading"], ["C", "Organising"]];
const majorOf = id => (ROOM[id] && ROOM[id].cat) || FLAGSHIP[id] || MAJ[id] || null; // the catalog entry behind a room
const byName = name => Object.values(MAJ).find(m => m.name.toLowerCase() === String(name).toLowerCase()) || null;
const blurb = name => (MAJORS[name] ? `${MAJORS[name]}.` : byName(name) ? byName(name).oneLine : "");
const initials = s => String(s).split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("");
const listJoin = a => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);
const stop = s => String(s).trim().replace(/[.!?]+$/, "");
const aRole = r => { const x = r.charAt(0).toLowerCase() + r.slice(1); return `${/^[aeiou]/i.test(x) ? "an" : "a"} ${x}`; };
const roomColor = id => (ROOM[id] && ROOM[id].color) || ({ med: "var(--med)", eng: "var(--eng)", des: "var(--des)" })[id] || "var(--field)";

/* ----- The 8 task templates: words and scoring rules ----- */
const TPL = {
  diagnose: { place: "Case room", tool: "Case board", open: "Check the clues, then make your call.", todo: "Check the clues that matter, then make your call and say why in one line.",
    kl: ["checked the clues that matter", "made the right call"], hints: ["Check the clues that could change your decision first.", "Read the key findings again. Which choice do they point to?"],
    tip: "Before you decide, ask of each clue: would this change what I do?",
    notes: [["You checked the clues that matter before deciding.", "Some clues that matter were left unchecked."], ["Your call matched the evidence.", "Your call did not match the evidence yet: worth another look."]],
    react: { key: "Good. That one can change your decision.", other: "Fair to check. Ask yourself: would it change what you do?" } },
  build: { place: "Workshop", tool: "Design bench", open: "Set the values so every rule passes, then explain your design.", todo: "Move the sliders until every rule passes, then explain your design in one line.",
    kl: ["made every rule pass", "explained it with numbers"], hints: ["Move one slider at a time and watch which rule changes.", "Look at the rule that still fails and move that slider the other way."],
    tip: "Change one value at a time, and check every rule after each change.",
    notes: [["Every rule passed in your final design.", "Not every rule passed yet in your final design."], ["You explained your design with real numbers.", "Your explanation could use the numbers you chose."]],
    react: { pass: "That works: every rule passes now.", fail: "Close. A rule still fails: read what it says." } },
  design: { place: "Studio", tool: "Brief board", open: "Pick your options, show me, then pitch it in one sentence.", todo: "Pick one option in each group, show the client, then pitch it in one sentence.",
    mid: ["Real clients push back. That's normal.", "Change what you need, then pitch it in one sentence."],
    kl: ["chose options that fit the brief", "handled the pushback"], hints: ["Think about who will use it, and where.", "Read the client's worry again. Which pick does it touch?"],
    tip: "Start every design from the people it is for, then let the brief decide.",
    notes: [["Your picks fit the brief.", "Some picks did not fit the brief yet."], ["You answered the client's pushback.", "The client's pushback was not answered yet."]], react: {} },
  data: { place: "Data lab", tool: "Chart desk", open: "Read the chart, then tell me what it means.", todo: "Read the points on the chart, then pick what it means and say why in one line.",
    kl: ["read the chart before deciding", "drew the right conclusion"], hints: ["Read every point before you decide. Which one is different?", "Compare the odd point with the rest. What does that tell you?"],
    tip: "Read the whole chart first, then look for what changes and what stays the same.",
    notes: [["You read the chart closely before deciding.", "You decided before reading most of the chart."], ["Your conclusion matched the data.", "Your conclusion did not match the data yet."]],
    react: { look: "Good, read the points one by one." } },
  code: { place: "Code lab", tool: "Code reader", open: "Find the line that's wrong, then fix it.", todo: "Find the wrong line, then write the fixed line.",
    kl: ["found the bug", "wrote a working fix"], hints: ["Read each line out loud: what does it really do?", "The fix keeps what the line wants to do, but does it correctly."],
    tip: "Read each line and ask what it really does, not what you hope it does.",
    notes: [["You found the wrong line.", "The wrong line was not found yet."], ["Your fix would work.", "Your fix needs another look."]],
    react: { wrong: "That line does what it says. Look again." } },
  argue: { place: "Debate room", tool: "Evidence table", open: "Pick your strongest evidence, then make your case.", todo: "Pick the strongest evidence, check it, then make your case in one line.",
    kl: ["picked mostly strong evidence", "picked only strong evidence"], hints: ["Strong evidence can be checked by someone else.", "Swap out anything that is only an opinion or a rumour."],
    tip: "Strong evidence is something another person can check.",
    notes: [["Most of your picks can be checked by someone else.", "Most of your picks were weak evidence."], ["Every pick was strong evidence.", "One or more picks could not be checked."]], react: {} },
  plan: { place: "Planning office", tool: "Budget planner", open: "Fit the musts inside the budget, then tell me your plan.", todo: "Choose what goes in, stay inside the budget, then explain your plan in one line.",
    kl: ["kept every must", "stayed inside the budget"], hints: ["Start with what you can't do without.", "If you are over, drop the nice extras first."],
    tip: "Fit the musts first, then add extras only if the budget allows.",
    notes: [["You kept everything that was a must.", "A must was left out of the plan."], ["Your plan fits the budget.", "Your plan went over the budget."]], react: {} },
  experiment: { place: "Lab", tool: "Experiment planner", open: "Set up a fair test, then tell me what you expect.", todo: "Mark what you change, what you measure and what you keep the same, then predict.",
    kl: ["picked what to change and to measure", "kept everything else the same"], hints: ["A fair test changes only one thing.", "Everything you don't change or measure must stay the same."],
    tip: "Change one thing, measure one thing, keep the rest the same.",
    notes: [["You chose the right thing to change and to measure.", "What to change or to measure needs another look."], ["You kept the other things the same.", "Some things that should stay the same were changed."]], react: {} },
};

function ensureRoom(m) {
  if (m.flagship && ROOM[m.flagship]) { ROOM[m.flagship].cat = m; return m.flagship; }
  if (!ROOM[m.id]) { ROOM[m.id] = roomFromMajor(m); TOOLS[m.id] = GEN; }
  return m.id;
}
function roomFromMajor(m) { // a catalog major becomes a room the v2 stations, Dalil, Mentor and profile code already know
  const P = TPL[m.task.type], f = FAC[m.faculty], subjects = {};
  if (!P) throw new Error(`unknown task type ${m.task.type}`);
  const years = m.program.map((y, yi) => ({ label: y.label, name: y.name, subs: y.subs.map((s, si) => { const k = `y${yi}s${si}`; subjects[k] = { name: s.n, what: s.what, do: s.do, q: s.q, ex: "" }; return k; }) }));
  const scenes = m.explainer.map((s, i) => ({ id: `s${i}`, t: s.t, cap: s.say, secs: Math.max(6, Math.min(12, Math.round(words(s.say) / 2.4) + 3)), icon: s.icon }));
  scenes.forEach((s, i) => { ART[`${m.id}.${s.id}`] = genArt(scenes, i); });
  const role = String(m.mentor[1]).replace(/\s*\(fictional\)\s*$/i, "");
  return {
    id: m.id, generic: true, cat: m, gen: m.task, color: f.color, faculty: f.name, major: m.name, place: P.place, dims: m.riasec.slice(0, 2),
    mentor: [m.mentor[0], m.mentor[1], initials(m.mentor[0])],
    persona: `${m.mentor[0]}, ${role}, played by an AI for a high-school student who is trying ${m.name}. Warm, encouraging, brief, plain English for a 15 to 18 year old. Never ask for personal details.`,
    task: m.task.setup, open: `Hi, I'm ${m.mentor[0]}, an AI playing ${aRole(role)} today. ${P.open}`, keys: m.task.rule,
    explainer: { title: `${m.name} in under a minute`, scenes },
    map: { span: `${m.years}. ${m.oneLine}`, school: m.school, years, after: [], careers: m.careers, neighbor: false },
    subjects, terms: {},
    dalil: {
      lead: [[`Hi, I'm Dalil, your guide. ${m.name}: ${m.oneLine}`, "Press Play to watch the short explainer. Turn on Read aloud if you'd like me to narrate."],
        [`${m.years}. Here is the path, stage by stage.`, "Open a few subjects to see what you'd actually do. Explain more asks me."],
        [`${m.mentor[0]} has a real task for you.`, P.todo],
        [`A real day in ${m.name}, where it leads, and the majors next door.`, "Rate how it felt, then pick your next major or see your profile."]],
      done3: ["Task done. Read the idea to take away.", "Go to station 4: Real life."], mid: P.mid || null,
      asks: [["How long does it take?", `${m.years}. ${TYPICAL_NOTE}`, /how long|years?|how many/i],
        ["What would I do day to day?", `${m.whatYouDo.map(stop).join(". ")}.`, /day to day|every ?day|daily|what (do|would) (i|you) do/i],
        ["Which school subjects matter most?", `Focus on ${listJoin(m.school)}.`, /school|subjects?|prepare/i]],
    },
    tool: { name: P.tool, react: P.react, notes: P.notes }, kl: P.kl, hints: P.hints, coach: { tip: P.tip, retry: null },
    day: [m.name, m.day, ""], dayTitle: `A real day in ${m.name}`, videos: [],
  };
}

/* ----- Icon library: line icons in a 100 x 100 box, drawn as SVG by the engine (the only icon names the data may use) ----- */
const ip = d => `<path class="xi" pathLength="1" d="${d}"/>`, ic = (x, y, r) => `<circle class="xi" pathLength="1" cx="${x}" cy="${y}" r="${r}"/>`;
const ie = (x, y, rx, ry, rot = 0) => `<ellipse class="xi" pathLength="1" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ""}/>`;
const ir = (x, y, w, hh, r) => `<rect class="xi" pathLength="1" x="${x}" y="${y}" width="${w}" height="${hh}" rx="${r}"/>`;
const ICON = {
  heart: ip("M50 82 C20 62 12 44 22 30 C32 17 46 22 50 34 C54 22 68 17 78 30 C88 44 80 62 50 82 Z"),
  stethoscope: ip("M28 14 V40 C28 56 52 56 52 40 V14") + ip("M40 54 V66 C40 82 70 84 72 66 V58") + ic(72, 50, 8),
  pill: ip("M30 70 L70 30 C78 22 90 34 82 42 L42 82 C34 90 22 78 30 70 Z") + ip("M50 50 L62 62"),
  tooth: ip("M30 20 C40 14 46 22 50 22 C54 22 60 14 70 20 C82 28 76 46 72 56 C68 70 66 86 60 86 C54 86 56 66 50 66 C44 66 46 86 40 86 C34 86 32 70 28 56 C24 46 18 28 30 20 Z"),
  brain: ip("M50 20 C40 12 24 18 24 32 C14 36 14 54 24 58 C22 72 36 82 50 76 C64 82 78 72 76 58 C86 54 86 36 76 32 C76 18 60 12 50 20 Z") + ip("M50 20 V76") + ip("M36 40 C42 42 44 48 40 54") + ip("M64 40 C58 42 56 48 60 54"),
  microscope: ip("M44 16 L60 22 L50 50 L34 44 Z") + ip("M30 84 H76") + ip("M62 84 C80 74 80 50 64 42") + ip("M42 56 V70 M34 70 H54"),
  dna: ip("M34 14 C34 40 66 40 66 50 C66 60 34 60 34 86") + ip("M66 14 C66 40 34 40 34 50 C34 60 66 60 66 86") + ip("M40 26 H60 M40 74 H60"),
  flask: ip("M40 14 H60 M44 14 V40 L24 80 C22 86 26 88 30 88 H70 C74 88 78 86 76 80 L56 40 V14") + ip("M32 66 H68"),
  atom: ic(50, 50, 6) + ie(50, 50, 38, 14) + ie(50, 50, 38, 14, 60) + ie(50, 50, 38, 14, -60),
  leaf: ip("M20 80 C20 40 46 18 84 16 C84 56 60 82 20 80 Z") + ip("M20 80 L62 38"),
  globe: ic(50, 50, 34) + ip("M16 50 H84") + ie(50, 50, 15, 34),
  mountain: ip("M10 82 L38 34 L54 58 L66 42 L90 82 Z") + ip("M32 44 L38 34 L44 44"),
  water: ip("M50 14 C50 14 26 44 26 60 C26 74 37 84 50 84 C63 84 74 74 74 60 C74 44 50 14 50 14 Z") + ip("M38 62 C38 70 44 74 50 74"),
  sun: ic(50, 50, 16) + ip("M50 12 V24 M50 76 V88 M12 50 H24 M76 50 H88 M23 23 L31 31 M69 69 L77 77 M23 77 L31 69 M69 31 L77 23"),
  bolt: ip("M56 10 L26 56 H48 L42 90 L74 42 H52 Z"),
  gear: ic(50, 50, 12) + ic(50, 50, 26) + ip("M50 14 V24 M50 76 V86 M14 50 H24 M76 50 H86 M24.5 24.5 L31.6 31.6 M68.4 68.4 L75.5 75.5 M24.5 75.5 L31.6 68.4 M68.4 31.6 L75.5 24.5"),
  bridge: ip("M8 66 H92") + ip("M14 66 C30 30 70 30 86 66") + ip("M30 66 V48 M50 66 V40 M70 66 V48") + ip("M8 80 H92"),
  building: ip("M24 86 V20 H62 V86") + ip("M62 40 H80 V86") + ip("M16 86 H88") + ip("M34 32 H40 M46 32 H52 M34 46 H40 M46 46 H52 M34 60 H40 M46 60 H52"),
  ruler: ip("M18 70 L70 18 L84 32 L32 84 Z") + ip("M30 58 L36 64 M38 50 L46 58 M46 42 L52 48 M54 34 L62 42 M62 26 L68 32"),
  compass: ip("M50 22 L28 84 M50 22 L72 84") + ic(50, 18, 6) + ip("M34 64 H66"),
  chip: ir(28, 28, 44, 44, 6) + ir(40, 40, 20, 20, 3) + ip("M38 28 V16 M50 28 V16 M62 28 V16 M38 72 V84 M50 72 V84 M62 72 V84 M28 38 H16 M28 50 H16 M28 62 H16 M72 38 H84 M72 50 H84 M72 62 H84"),
  code: ip("M36 30 L16 50 L36 70") + ip("M64 30 L84 50 L64 70") + ip("M56 22 L44 78"),
  robot: ir(24, 34, 52, 42, 10) + ip("M50 34 V20") + ic(50, 16, 4) + ic(39, 52, 5) + ic(61, 52, 5) + ip("M40 66 H60 M24 50 H16 M76 50 H84"),
  chart: ip("M16 84 H86 M16 84 V16") + ip("M26 70 L44 52 L56 62 L80 32") + ip("M70 32 H80 V42"),
  coins: ie(50, 30, 26, 10) + ip("M24 30 V44 C24 50 76 50 76 44 V30") + ip("M24 44 V58 C24 64 76 64 76 58 V44") + ip("M24 58 V72 C24 78 76 78 76 72 V58"),
  briefcase: ir(14, 34, 72, 46, 8) + ip("M38 34 V24 H62 V34") + ip("M14 52 H86"),
  scales: ip("M50 16 V84 M32 84 H68 M20 28 H80") + ip("M20 28 L10 54 H30 Z") + ip("M80 28 L70 54 H90 Z"),
  gavel: ip("M30 40 L52 18 L66 32 L44 54 Z") + ip("M52 46 L80 74") + ip("M16 86 H54"),
  book: ip("M50 26 C40 18 22 18 14 22 V80 C22 76 40 76 50 84 C60 76 78 76 86 80 V22 C78 18 60 18 50 26 Z") + ip("M50 26 V84"),
  pen: ip("M20 80 L26 60 L66 20 L80 34 L40 74 Z") + ip("M58 28 L72 42") + ip("M20 80 L32 76"),
  palette: ip("M50 14 C24 14 12 34 14 52 C16 72 34 86 52 86 C62 86 62 76 56 70 C50 64 56 56 66 58 C80 60 88 50 86 40 C82 24 68 14 50 14 Z") + ic(36, 34, 5) + ic(56, 28, 5) + ic(30, 54, 5),
  camera: ir(12, 30, 76, 50, 10) + ip("M34 30 L40 20 H60 L66 30") + ic(50, 55, 14),
  film: ir(16, 20, 68, 60, 6) + ip("M28 20 V80 M72 20 V80 M16 36 H28 M16 50 H28 M16 64 H28 M72 36 H84 M72 50 H84 M72 64 H84") + ip("M44 40 L60 50 L44 60 Z"),
  music: ip("M40 72 V24 L76 16 V64") + ic(32, 72, 9) + ic(68, 64, 9),
  mic: ir(38, 14, 24, 44, 12) + ip("M28 46 C28 70 72 70 72 46") + ip("M50 66 V84 M38 84 H62"),
  megaphone: ip("M18 42 V60 H32 L72 80 V22 L32 42 Z") + ip("M32 60 L38 82 H48 L44 64") + ip("M82 40 C88 46 88 56 82 62"),
  users: ic(36, 36, 12) + ip("M14 80 C14 62 58 62 58 80") + ic(68, 40, 10) + ip("M58 66 C70 60 88 64 88 80"),
  child: ic(50, 26, 12) + ip("M50 38 V64 M50 64 L38 86 M50 64 L62 86 M32 48 L50 44 L68 48"),
  plane: ip("M50 10 C56 10 56 20 56 28 V40 L86 58 V66 L56 56 V74 L66 82 V88 L50 84 L34 88 V82 L44 74 V56 L14 66 V58 L44 40 V28 C44 20 44 10 50 10 Z"),
  ship: ip("M14 64 L86 64 L74 84 H26 Z") + ip("M30 64 V40 H66 V64") + ip("M40 40 V26 H54 V40") + ip("M10 92 C20 88 30 96 40 92 C50 88 60 96 70 92 C80 88 86 94 90 92"),
  truck: ip("M10 30 H60 V70 H10 Z") + ip("M60 44 H78 L90 58 V70 H60") + ic(26, 74, 8) + ic(74, 74, 8),
  plate: ic(50, 52, 30) + ic(50, 52, 18) + ip("M12 22 V46 M8 22 V36 C8 42 16 42 16 36 V22 M92 22 C84 30 84 44 90 48 V82"),
  shirt: ip("M36 14 L14 28 L22 46 L32 40 V86 H68 V40 L78 46 L86 28 L64 14 C60 24 40 24 36 14 Z"),
  house: ip("M14 50 L50 18 L86 50") + ip("M24 42 V84 H76 V42") + ip("M42 84 V62 H58 V84"),
  map: ip("M14 24 L38 14 L62 24 L86 14 V76 L62 86 L38 76 L14 86 Z") + ip("M38 14 V76 M62 24 V86"),
  shield: ip("M50 12 L82 24 V48 C82 68 68 82 50 90 C32 82 18 68 18 48 V24 Z") + ip("M36 50 L46 60 L66 40"),
  paw: ie(50, 66, 18, 14) + ic(26, 42, 8) + ic(42, 26, 8) + ic(58, 26, 8) + ic(74, 42, 8),
  tree: ip("M50 88 V58") + ip("M50 12 L22 52 H78 Z") + ip("M50 30 L28 66 H72 Z"),
  ball: ic(50, 50, 34) + ip("M50 16 C38 34 38 66 50 84 M50 16 C62 34 62 66 50 84 M16 50 H84"),
};
function genArt(scenes, i) { // one explainer scene: a big icon with a motion preset (draw, pop, slide, orbit, pulse) and the path of scenes (the scene title says which one)
  const s = scenes[i], pre = ["draw", "pop", "slide", "orbit"][i % 4], icon = ICON[s.icon] || ICON.book;
  const row = scenes.map((x, j) => `<g transform="translate(${44 + j * 64} 270) scale(.48)"${j === i ? "" : ` class="xdim"`}><rect class="xp xo" x="-8" y="-8" width="116" height="116" rx="24"/>${ICON[x.icon] || ICON.book}</g>`).join("");
  return `<circle class="xs" cx="440" cy="178" r="122"/><circle class="xpr an pulse" cx="440" cy="178" r="128" style="--d:1s"/>` +
    `<g transform="translate(345 83) scale(1.9)"><g class="an ${pre === "orbit" ? "pop" : pre}" style="--d:.2s">${icon}</g></g>` +
    (pre === "orbit" ? `<g class="an orbit" style="--d:.4s"><circle cx="440" cy="178" r="158" fill="none"/><circle class="xa xo" cx="598" cy="178" r="13"/></g>` : "") +
    `<circle class="xa an pop" cx="318" cy="84" r="9" style="--d:.7s"/><circle class="xk an pop" cx="572" cy="282" r="7" style="--d:.9s"/><path class="xa an pop" d="M580 70 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" style="--d:1.1s"/>` + row;
}

/* ----- The generic tool: one engine, 8 templates filled from the major's task ----- */
const ROLES = [["change", "Change it"], ["measure", "Measure it"], ["keep", "Keep it the same"]];
const OPS = { ">=": (v, a) => v >= a, "<=": (v, a) => v <= a, between: (v, a) => v >= a[0] && v <= a[1] };
const num = (v, u) => `${v}${u ? ` ${u}` : ""}`;
const ruleText = (g, r) => { const s = g.sliders.find(x => x.id === r.slider) || { label: r.slider, unit: "" }; return `${s.label} ${r.op === ">=" ? `at least ${num(r.value, s.unit)}` : r.op === "<=" ? `at most ${num(r.value, s.unit)}` : `between ${r.value[0]} and ${num(r.value[1], s.unit)}`}`; };
const btn = (t, v, text, x = {}) => h("button", { type: "button", "data-act": "t", "data-t": t, "data-v": String(v), "aria-pressed": "false", ...x }, text);
const clamp5 = x => Math.max(1, Math.min(5, Math.round(x)));
const norm2 = s => String(s).toLowerCase().replace(/\s+/g, "");
const toks = s => (String(s).toLowerCase().match(/[a-z0-9_]+|[^\sa-z0-9_]/g) || []);
const FIXW = new Set(["the", "a", "an", "to", "then", "it", "line", "change", "of", "for", "example", "this", "that", "last"]);
const fixPart = fix => { const s = String(fix).trim(), i = s.indexOf(":"); return i >= 0 ? s.slice(i + 1).trim() : s; }; // "Change the line to: x = 1" gives "x = 1"
function fixOk(text, fix) { // the typed fix is right when it holds the fixed line, or its words in order with every symbol and number; a "delete" fix wants a delete
  if (/^(delete|remove)\b/i.test(String(fix).trim())) return /\b(delete|remove|take (it |this |the line )?out|get rid of|drop|cut)\b/i.test(text);
  const tgt = fixPart(fix);
  if (norm2(text).includes(norm2(tgt))) return true;
  const a = toks(tgt).filter(t => !FIXW.has(t)), b = toks(text); if (!a.length) return false;
  let j = 0; const got = a.map(t => { const at = b.indexOf(t, j); if (at < 0) return false; j = at + 1; return true; });
  const hit = got.filter(Boolean).length, must = a.every((t, i) => got[i] || /^[a-z_]+$/.test(t)); // every symbol and number must be there
  return hit / a.length >= 0.75 && must && b.length <= a.length * 2 + 4;
}
/* ===== v5: the room as a place. Icons by keyword, drawn people, the scene slot (3D or a poster), Behind the scenes, the one instruction line ===== */
Object.assign(ICON, {
  lungs: ip("M46 30 C30 26 18 50 20 74 C22 86 40 84 44 74 C46 64 46 44 46 30 Z") + ip("M54 30 C70 26 82 50 80 74 C78 86 60 84 56 74 C54 64 54 44 54 30 Z") + ip("M50 12 V40 M50 40 L44 46 M50 40 L56 46"),
  thermo: ir(42, 12, 16, 54, 8) + ic(50, 74, 13) + ip("M50 30 V68"),
  clock: ic(50, 50, 34) + ip("M50 28 V50 L66 60"),
  doc: ip("M26 12 H60 L76 28 V88 H26 Z") + ip("M60 12 V28 H76") + ip("M36 46 H66 M36 58 H66 M36 70 H56"),
  face: ic(50, 50, 34) + ic(38, 44, 3) + ic(62, 44, 3) + ip("M38 62 C44 68 56 68 62 62"),
  wrench: ip("M62 14 C50 14 44 26 48 36 L16 68 C12 72 12 80 18 84 C22 88 28 88 32 84 L64 52 C74 56 86 50 86 38 L74 46 L64 40 L62 28 L72 18 C68 15 65 14 62 14 Z"),
  eye: ip("M10 50 C26 24 74 24 90 50 C74 76 26 76 10 50 Z") + ic(50, 50, 12),
  quote: ip("M14 20 H86 V66 H44 L26 82 V66 H14 Z") + ip("M34 36 C29 40 29 47 34 51 M48 36 C43 40 43 47 48 51"),
  photo: ir(12, 22, 76, 58, 8) + ic(36, 42, 7) + ip("M12 72 L36 54 L52 66 L66 52 L88 70"),
  rumour: ip("M12 22 H62 V54 H34 L22 66 V54 H12 Z") + ip("M70 36 H88 V70 H80 V82 L68 70 H44 V62"),
  hash: ip("M38 14 L30 86 M68 14 L60 86 M18 36 H86 M14 64 H82"),
  tag: ip("M14 14 H50 L88 52 L52 88 L14 50 Z") + ic(32, 32, 7),
  bell: ip("M24 70 C30 62 28 46 30 38 C34 24 44 20 50 20 C56 20 66 24 70 38 C72 46 70 62 76 70 Z") + ip("M44 80 C46 86 54 86 56 80") + ip("M50 12 V20"),
  lock: ir(22, 44, 56, 42, 8) + ip("M34 44 V32 C34 14 66 14 66 32 V44") + ip("M50 60 V70"),
  clip: ir(20, 18, 60, 72, 8) + ir(36, 10, 28, 16, 5) + ip("M32 44 H68 M32 58 H68 M32 72 H54"),
  check: ip("M18 52 L40 74 L82 28"),
  pause: ic(50, 50, 34) + ip("M42 36 V64 M58 36 V64"),
});
const KW = [[/microphone|\bmic\b|podcast/, "mic"], [/heart|pulse|blood pressure/, "heart"], [/breath|lung|oxygen|cough/, "lungs"], [/temperature|fever|thermo|heat|\bcold\b/, "thermo"],
  [/appetite|food|meal|\beat|lunch|breakfast|dinner|snack|plate|kitchen|menu|cake/, "plate"], [/blood|fluid|water|drink|urine|rain|river|leak/, "water"],
  [/colou?r|skin|face|lips|pale|mood|smile|pain|hurt|ache/, "face"], [/doctor|nurse|clinic|hospital|patient/, "stethoscope"], [/pill|medicine|drug|dose/, "pill"],
  [/camera|photo|picture|image|video|film|footage|shutter|lens/, "camera"], [/drone|flight|\bfly|plane|airport|travel|trip/, "plane"], [/costume|cloth|shirt|dress|uniform|fabric/, "shirt"],
  [/sound|audio|music|song|noise/, "music"], [/light|lamp|\bsun|bright/, "sun"], [/power|battery|electric|volt|energy/, "bolt"], [/password|login|lock|secur|access|\bkey/, "lock"],
  [/network|server|computer|wifi|internet|router|cable|software|\bapp\b|website|\bcode/, "chip"], [/time|hour|\bday|late|clock|minute|week|schedule|deadline|tomorrow|speed|spin/, "clock"],
  [/report|record|note|file|document|letter|\blog|form|copy|paper|written|contract|label/, "doc"], [/people|staff|team|crew|customer|client|crowd|user|visitor|student|guest|audience/, "users"],
  [/cost|price|money|budget|\bpay|cash|coin|sales|profit|\bfee|rent/, "coins"], [/machine|engine|tool|repair|part|pump|motor|wrench|crack|bolt/, "wrench"],
  [/rock|soil|layer|ground|mountain|hill/, "mountain"], [/plant|leaf|tree|crop|seed|garden|grass/, "leaf"], [/germ|bacteria|cell|sample|\blab|microscope|virus|culture/, "microscope"],
  [/chemical|acid|liquid|solution|\bmix/, "flask"], [/\bmap|route|location|place|where|site|city|town/, "map"], [/build|house|room|wall|floor|space|office|shop|store/, "house"],
  [/sign|alert|alarm|warning|bell/, "bell"], [/\beye|\bsee|look|view|vision/, "eye"], [/market|\bad\b|advert|brand|poster|slogan|promot/, "megaphone"],
  [/book|read|story|library|class|lesson/, "book"], [/chart|graph|trend|growth|rate|percent|score/, "chart"], [/animal|\bpet|\bdog|\bcat\b|\bvet|paw/, "paw"],
  [/ship|boat|port|cargo/, "ship"], [/truck|deliver|transport|\bcar\b/, "truck"], [/size|length|width|distance|height|measure/, "ruler"]];
const iconFor = (t, fb = "clip") => { const s = String(t).toLowerCase(); for (const [re, k] of KW) if (re.test(s) && ICON[k]) return k; return fb; };
const CHOICE_KW = [[/nothing|ignore|no need|carry on|keep going/, "pause"], [/doctor|\bcall\b|\btell|report|alert|warn|escalat/, "bell"], [/tomorrow|later|\bwait|again/, "clock"], [/stop|close|shut|\bban|block/, "lock"]];
const choiceIcon = t => { const s = String(t).toLowerCase(); for (const [re, k] of CHOICE_KW) if (re.test(s)) return k; return iconFor(t, "check"); };
function svgIcon(name, cls = "gi") { const s = sv("svg", { viewBox: "0 0 100 100", class: cls, "aria-hidden": "true", focusable: "false" }); s.innerHTML = ICON[name] || ICON.clip; return s; }
const hashOf = s => { let x = 7; for (const c of String(s)) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
const SKIN = ["#f6d7bd", "#eac09a", "#d29e74", "#b07850", "#8a5638", "#5e3a26"], HAIR = ["#231710", "#3b2618", "#6b4224", "#a8743a", "#151515", "#7a7570"], SCARF = ["#3d5a80", "#8d5b8c", "#c46b4a", "#2f6f62", "#6b6f86", "#b4846c"];
function person(name, color, o = {}) { // a drawing, never a real person: skin, hair and style from a hash of the name, the top in the faculty colour
  const k = hashOf(name), skin = SKIN[k % 6], hair = HAIR[(k >> 3) % 6], style = (k >> 6) % 5, scarf = SCARF[(k >> 9) % 6], g = [];
  if (!o.bare) g.push(sv("circle", { class: "pp-bg", cx: 50, cy: 50, r: 50 }));
  if (style === 1) g.push(sv("path", { d: "M29 46 C27 18 73 18 71 46 L74 78 L26 78 Z", style: `fill:${hair}` }));
  if (style === 4) g.push(sv("path", { d: "M27 50 C25 16 75 16 73 50 L80 86 C66 78 34 78 20 86 Z", style: `fill:${scarf}` }));
  g.push(sv("path", { d: "M10 106 C10 80 30 69 50 69 C70 69 90 80 90 106 Z", style: `fill:${color}` }));
  g.push(sv("rect", { x: 44, y: 57, width: 12, height: 15, rx: 4, style: `fill:${skin}` }));
  g.push(sv("path", { d: "M42 70 L50 79 L58 70", class: "pp-collar" }));
  g.push(sv("ellipse", { cx: 50, cy: 44, rx: 16.5, ry: 19, style: `fill:${skin}` }));
  if (style === 0 || style === 2) g.push(sv("path", { d: "M33 43 C31 24 43 21 51 22 C62 22 70 29 67 43 C64 34 57 31 50 31 C43 31 37 34 33 43 Z", style: `fill:${hair}` }));
  if (style === 1) g.push(sv("path", { d: "M33 44 C31 23 69 23 67 44 C62 32 50 30 42 34 C38 36 35 40 33 44 Z", style: `fill:${hair}` }));
  if (style === 2) g.push(sv("circle", { cx: 50, cy: 21, r: 8, style: `fill:${hair}` }));
  if (style === 3) [[36, 32], [43, 26], [51, 24], [59, 26], [65, 32], [34, 40], [66, 40]].forEach(([x, y]) => g.push(sv("circle", { cx: x, cy: y, r: 7, style: `fill:${hair}` })));
  if (style === 4) g.push(sv("path", { d: "M32 42 C34 24 66 24 68 42 C62 33 38 33 32 42 Z", style: `fill:${scarf}` }));
  g.push(sv("circle", { class: "pp-eye", cx: 44, cy: 45, r: 2.3 }), sv("circle", { class: "pp-eye", cx: 56, cy: 45, r: 2.3 }), sv("path", { class: "pp-mouth", d: "M44 53 C47 56.5 53 56.5 56 53" }));
  return sv("svg", { viewBox: "0 0 100 100", class: `person${o.bare ? " bare" : ""}${o.cls ? ` ${o.cls}` : ""}`, "aria-hidden": "true", focusable: "false" }, g);
}
const firstSent = s => (String(s).match(/^.*?[.!?](?=\s|$)/) || [String(s)])[0];
function todoShow() { // the one instruction line at the top of the station card
  const R = S.R; if (!R) return;
  const t = TOOLS[R.id];
  let step = "", text = "";
  if (R.st === 2 && R.lv === "learn") text = "Learn and try: 4 short missions, then the real task.";
  else if (R.st === 2 && t.todo && !R.retryOn) [step, text] = t.todo(R);
  else if (R.lead && R.st !== 0) text = firstSent(plain(R.lead[1], R.room)); // v7: no "Press Play" banner, the poster has the button
  const st = $("#doStep"); st.textContent = step; st.hidden = !step;
  if ($("#doNow").textContent !== text) $("#doNow").textContent = text;
}
// Behind the scenes: the notebook, the agent log and the team dock show only when it is on
const BTS = { prev: null };
function btsSet(on, save = true) {
  document.documentElement.dataset.bts = on ? "on" : "off";
  const b = $("#btsBtn"); if (b) b.setAttribute("aria-pressed", String(on));
  if (save) { BTS.prev = null; try { sessionStorage.setItem("try.bts", on ? "on" : "off"); } catch (_) { /* storage blocked here */ } }
  teamDockSize();
}
function btsTemp() { if (BTS.prev == null) BTS.prev = document.documentElement.dataset.bts === "on"; btsSet(true, false); }
function btsBack() { if (BTS.prev == null) return; const p = BTS.prev; BTS.prev = null; btsSet(p, false); }
// The scene: lane D's 3D room when it can run, a drawn poster when it cannot
const FAC_ICON = { health: "stethoscope", engineering: "gear", computing: "code", sciences: "flask", business: "chart", design: "compass", arts: "camera", law: "scales", social: "users", education: "book", environment: "leaf", services: "plane" };
const FAC_PROPS = { health: ["heart", "pill", "thermo"], engineering: ["bridge", "wrench", "bolt"], computing: ["chip", "robot", "globe"], sciences: ["microscope", "atom", "dna"], business: ["coins", "briefcase", "chart"], design: ["ruler", "palette", "building"], arts: ["film", "mic", "music"], law: ["gavel", "book", "shield"], social: ["globe", "book", "megaphone"], education: ["pen", "child", "book"], environment: ["tree", "sun", "water"], services: ["plate", "map", "ball"] };
const LAB_FAC = { med: "health", eng: "engineering", des: "design" };
const SC = { on: false, spots: false, last: "", lastT: 0 };
const facOf = R => { const c = majorOf(R.id); return (c && c.faculty) || LAB_FAC[R.id] || "health"; };
const roomInk = R => (FAC[facOf(R)] || { color: "#0d4b4b" }).color;
function sceneMount(R) {
  sceneDispose();
  const el = $("#scene"), T = window.TryRoom3D, fac = facOf(R);
  el.replaceChildren(); el.style.setProperty("--fc", roomInk(R));
  let ok = false;
  if (T && typeof T.supported === "function" && typeof T.mount === "function") {
    try {
      ok = !!T.supported() && T.mount(el, { faculty: fac, major: R.room.major, dark: isDark(), motion: motionLevel(), station: Math.max(1, R.st + 1),
        mentor: { name: R.room.mentor[0], role: String(R.room.mentor[1]).replace(/\s*\(fictional\)\s*$/i, "") }, onPick: id => safe(() => spotPick(id)) }) === true;
    } catch (_) { ok = false; }
  }
  SC.on = ok; SC.spots = false;
  el.classList.toggle("s3d", ok); el.classList.toggle("s2d", !ok);
  el.setAttribute("aria-label", ok ? `The ${R.room.place} in 3D. ${R.room.mentor[0]} is here.` : "The room");
  if (!ok) { el.replaceChildren(poster(R, fac)); }
}
function poster(R, fac) {
  const f = FAC[fac] || { name: "" }, ink = roomInk(R);
  return h("div", { class: "poster", style: `--fc:${ink}` },
    h("div", { class: "po-window", "aria-hidden": "true" }, h("i"), h("i")),
    h("div", { class: "po-frame", "aria-hidden": "true" }, svgIcon(FAC_ICON[fac] || "book", "po-ic")),
    h("div", { class: "po-text" }, h("span", { class: "po-kick", id: "poSt" }), h("b", { class: "po-name" }, R.room.place), h("span", { class: "po-major" }, `${R.room.major}${f.name ? ` · ${f.name}` : ""}`)),
    h("div", { class: "po-who", "aria-hidden": "true" }, person(R.room.mentor[0], ink, { bare: true, cls: "po-person" }),
      h("div", { class: "po-desk" }, (FAC_PROPS[fac] || []).map(p => h("span", { class: "po-prop" }, svgIcon(p, "po-pi"))))),
    h("p", { class: "po-tag" }, h("b", {}, R.room.mentor[0]), h("span", {}, String(R.room.mentor[1]).replace(/\s*\(fictional\)\s*$/i, ""))));
}
function sceneStation(R, i) {
  const k = $("#poSt"); if (k) k.textContent = `Station ${i + 1} of 4 · ${stName(i)}`;
  if (!SC.on) return;
  try { window.TryRoom3D.setStation(i + 1); if (i === 2) spotsSet(R); else if (SC.spots) { window.TryRoom3D.clearSpots(); SC.spots = false; } } catch (_) { /* the scene is decoration: the tools still work */ }
}
function sceneSay(text, who) { if (SC.on && S.R && S.R.st === 2) safe(() => window.TryRoom3D.say(clip(String(text), 110), { who })); }
function sceneDispose() { if (SC.on) { try { window.TryRoom3D.dispose(); } catch (_) { /* already gone */ } } SC.on = false; SC.spots = false; }
const SPOT = { diagnose: ["clue", g => g.clues.map(c => c.label)], plan: ["item", g => g.items.map(c => c.label)], argue: ["ev", g => g.evidence.map(e => clip(e.text, 28))], experiment: ["var", g => g.vars.map(v => v.label)] };
function spotsSet(R) {
  if (!SC.on || !R.room.generic || R.lv === "learn") return;
  const g = R.room.gen, sp = SPOT[g.type]; if (!sp) return;
  window.TryRoom3D.setSpots(sp[1](g).slice(0, 8).map((label, i) => ({ id: `${sp[0]}:${i}`, label })));
  SC.spots = true; spotSync(R);
}
function spotSync(R) {
  if (!SC.on || !SC.spots || R !== S.R || R.st !== 2) return;
  const g = R.room.gen, sp = SPOT[g.type]; if (!sp) return;
  sp[1](g).slice(0, 8).forEach((_, i) => safe(() => window.TryRoom3D.markSpot(`${sp[0]}:${i}`, GEN.spotState(R, i))));
}
function spotPick(id) { // a tap on a prop in the 3D room does what the same tile does
  const now = performance.now(); if (id === SC.last && now - SC.lastT < 150) return; SC.last = id; SC.lastT = now;
  if (typeof id === "string" && id.startsWith("ls:")) { if (window.TryLearn && S.R && S.R.st === 2 && !watching()) window.TryLearn.spot(id); return; }
  const R = S.R; if (!R || R.st !== 2 || watching() || typeof id !== "string" || !R.room.generic) return;
  const [t, i] = id.split(":"); if (!t || i == null || !SPOT[R.room.gen.type] || SPOT[R.room.gen.type][0] !== t) return;
  const el = GEN.target(R, t, i); if (el) view(el);
  toolAct(t, i, "user");
}
const TRENDS = { up: "M12 30 L24 16 L36 30 M24 16 V40", down: "M12 26 L24 40 L36 26 M24 40 V16", steady: "M8 28 H38 M28 18 L38 28 L28 38" };
const trendOf = t => { const s = String(t).toLowerCase();
  if (/\b(lower|less|fewer|dropped|drops?|slower|down|fell|falling|decreas\w*|weaker|smaller|shorter|lost)\b/.test(s)) return "down";
  if (/\b(higher|faster|more|rose|rising|up|increas\w*|bigger|stronger|longer|grew|spiked?)\b/.test(s)) return "up";
  if (/\b(same|normal|fine|well|steady|usual|ok|okay|stable|good|no change)\b/.test(s)) return "steady";
  return "note"; };
const trendSvg = k => sv("svg", { viewBox: "0 0 48 48", class: `trend t-${k}`, "aria-hidden": "true" }, TRENDS[k] ? sv("path", { d: TRENDS[k] }) : sv("circle", { cx: 24, cy: 28, r: 6 }));
const TREND_SAY = { up: ", going up", down: ", going down", steady: ", steady", note: "" };
const ECG = (() => { let d = "M0 34"; for (let x = 0; x < 600; x += 100) d += ` H${x + 30} L${x + 36} 26 L${x + 42} 34 H${x + 48} L${x + 52} 8 L${x + 57} 52 L${x + 61} 34 H${x + 75} L${x + 82} 27 L${x + 90} 34 H${x + 100}`; return d; })();
const isHealth = R => facOf(R) === "health";
const low1 = s => String(s).charAt(0).toLowerCase() + String(s).slice(1);
const clientName = c => { const m = String(c).replace(/\s*\(fictional\)\s*/i, "").trim().match(/([A-Z][a-z]+)$/); return m ? m[1] : "the client"; };
const pushText = p => { const t = String(p).replace(/^[^:]{1,40}\bsays?:\s*/i, ""); return t.charAt(0).toUpperCase() + t.slice(1); };
const EVT = [[/rumou?r|heard|friend|neighbou?r|\bpost\b|online|shared|someone said|they say|social media|gossip|headline|\bfeel|\bthink|believe|opinion|guess/i, "rumour", "Rumour"],
  [/photo|picture|video|image|camera|footage/i, "photo", "Photo"], [/\d|percent|%|number|figure|statistic|survey|\bdata\b|count|measured|study|average/i, "hash", "Number"],
  [/said|told|confirmed|interview|quote|source|witness|worker|expert|official|stated|spokes/i, "quote", "Quote"], [/document|notes|record|report|letter|copy|written|paper|file|minutes|contract|\blaw\b|\blog\b|receipt/i, "doc", "Document"]];
const evType = t => EVT.find(([re]) => re.test(t)) || [null, "clip", "Note"];
function codeTokens(line) { // numbers, strings, operators and keywords in colour, like a real editor
  const out = [], re = /("[^"]*"|'[^']*')|(\b\d+(?:\.\d+)?\b)|([=+\-*/<>!%]+)|(\b(?:if|else|for|while|return|show|print|def|function|let|var|const|and|or|not|true|false|in|then|end)\b)/g;
  let last = 0, m;
  while ((m = re.exec(line))) { if (m.index > last) out.push(line.slice(last, m.index)); out.push(h("span", { class: m[1] ? "tk-s" : m[2] ? "tk-n" : m[3] ? "tk-o" : "tk-k" }, m[0])); last = m.index + m[0].length; }
  if (last < line.length) out.push(line.slice(last));
  return out;
}
function codeFixes(g) { // the right fixed line and one or two lines that look close
  const bugLine = String(g.lines[g.bug]);
  if (/^(delete|remove)\b/i.test(String(g.fix).trim())) return [["Delete this line", true], [`Keep it: ${bugLine}`, false]];
  const right = fixPart(g.fix), swap = { "*": "/", "/": "*", "+": "-", "-": "+", ">=": "<=", "<=": ">=", ">": "<", "<": ">", "==": "!=" };
  const alt = right.replace(/>=|<=|==|[*/+\-<>]/, x => swap[x] || x), list = [[right, true]];
  if (norm2(bugLine) !== norm2(right)) list.push([bugLine, false]);
  if (alt !== right && norm2(alt) !== norm2(bugLine)) list.push([alt, false]);
  return list;
}
const rot = (list, n) => list.map((_, i) => list[(i + n) % list.length]);
const ROLE_TRAY = { change: "Change (one thing)", measure: "Measure (one thing)", keep: "Keep the same" };
function gauge(s, id) { // a dial: the arc follows the slider, the needle moves on "Test it"
  return sv("svg", { viewBox: "0 0 100 60", class: "gauge", id, "aria-hidden": "true" },
    sv("path", { class: "ga-track", d: "M10 52 A40 40 0 0 1 90 52", pathLength: 100 }),
    sv("path", { class: "ga-fill", d: "M10 52 A40 40 0 0 1 90 52", pathLength: 100 }),
    sv("g", { class: "ga-needle" }, sv("line", { x1: 50, y1: 52, x2: 50, y2: 18 }), sv("circle", { cx: 50, cy: 52, r: 5 })));
}
function blueprint(R) { // one live picture from the slider values: a drawing with dimension lines
  const g = R.room.gen, T = R.tool, sl = g.sliders, fr = s => (s ? Math.max(0, Math.min(1, (T.val[s.id] - s.min) / ((s.max - s.min) || 1))) : 0.5);
  const a = sl[0], b = sl[1], c = sl[2], W = 50 + 170 * fr(a), H = b ? 22 + 96 * fr(b) : 70, x = 30, base = 140, y = base - H;
  const kids = [sv("rect", { class: "bp-bg", x: 0, y: 0, width: 360, height: 190, rx: 10 }), sv("rect", { class: "bp-box", x, y, width: W, height: H, rx: 3 })];
  if (c) kids.push(sv("rect", { class: "bp-fill", x: x + 3, y: base - H * fr(c) + 3, width: Math.max(0, W - 6), height: Math.max(0, H * fr(c) - 6) }));
  kids.push(sv("path", { class: "bp-dim", d: `M${x} ${base + 10} V${base + 22} M${x + W} ${base + 10} V${base + 22} M${x} ${base + 16} H${x + W}` }),
    sv("text", { class: "bp-t", x: x + W / 2, y: base + 38, "text-anchor": "middle" }, `${a.label}: ${num(T.val[a.id], a.unit)}`));
  if (b) kids.push(sv("path", { class: "bp-dim", d: `M${x + W + 8} ${y} H${x + W + 20} M${x + W + 8} ${base} H${x + W + 20} M${x + W + 14} ${y} V${base}` }),
    sv("text", { class: "bp-t", x: x + W + 24, y: y + H / 2 + 5 }, num(T.val[b.id], b.unit)));
  return sv("svg", { viewBox: "0 0 360 190", class: "bp", role: "img", "aria-label": `Drawing: ${sl.map(s => `${s.label} ${num(T.val[s.id], s.unit)}`).join(", ")}` }, kids);
}
function balance(strong, weak) { // the weight of the picks: strong on the left, weak on the right
  const ang = Math.max(-16, Math.min(16, (weak - strong) * 6)), r = ang * Math.PI / 180, L = [120 - 80 * Math.cos(r), 50 - 80 * Math.sin(r)], Rr = [120 + 80 * Math.cos(r), 50 + 80 * Math.sin(r)];
  const pan = ([px, py], n, cls, lab) => sv("g", { class: cls }, sv("line", { x1: px, y1: py, x2: px, y2: py + 30 }), sv("path", { d: `M${px - 30} ${py + 30} H${px + 30} L${px + 22} ${py + 40} H${px - 22} Z` }),
    ...Array.from({ length: n }, (_, i) => sv("rect", { class: "sc-w", x: px - 26 + (i % 4) * 13, y: py + 18 - Math.floor(i / 4) * 12, width: 11, height: 11, rx: 2 })), sv("text", { x: px, y: py + 58, "text-anchor": "middle" }, lab));
  return sv("svg", { viewBox: "0 0 240 130", class: "scale", role: "img", "aria-label": `Balance: ${strong} strong, ${weak} weak` },
    sv("path", { class: "sc-post", d: "M120 50 V120 M92 122 H148" }), sv("line", { class: "sc-beam", x1: L[0], y1: L[1], x2: Rr[0], y2: Rr[1] }), sv("circle", { class: "sc-pin", cx: 120, cy: 50, r: 6 }),
    pan(L, strong, "sc-strong", `Strong ${strong}`), pan(Rr, weak, "sc-weak", `Weak ${weak}`));
}
const GEN = {
  init(R, v) {
    const g = R.room.gen;
    R.tool = { v, type: g.type, seen: [], choice: null, val: {}, moved: [], pick: {}, shown: false, pushed: false, before: null, changed: false, looked: [], tries: [], found: false, sel: [], checked: false, on: [], role: {}, fin: null,
      mark: null, tested: false, needle: {}, locked: false, selV: null, cards: [] };
    if (g.type === "build") g.sliders.forEach(s => (R.tool.val[s.id] = Number(s.start)));
    GEN.mount(R);
  },
  mount(R) {
    const g = R.room.gen;
    $("#toolH").textContent = g.type === "diagnose" && isHealth(R) ? "Patient monitor" : R.room.tool.name;
    $("#tool").replaceChildren(h("div", { class: `gen g-${g.type}` }, ...GEN.ui[g.type](R, g)));
    GEN.sync(R);
    if (SC.on && R.st === 2) safe(() => spotsSet(R));
  },
  ui: {
    diagnose: (R, g) => {
      const mon = isHealth(R), ink = ["#5cf28a", "#4fd8ff", "#ffd84a", "#ff9ad5", "#c9b6ff", "#ffffff"];
      return [h("div", { class: `dx ${mon ? "monitor" : "board"}` },
        mon ? h("div", { class: "mon-top", "aria-hidden": "true" }, h("span", { class: "mon-dot" }), h("span", { class: "mon-lab" }, "Bed 4 · Live"), sv("svg", { class: "ecg", viewBox: "0 0 300 60", preserveAspectRatio: "none" }, sv("g", { class: "ecg-run" }, sv("path", { d: ECG }))))
          : h("div", { class: "clipbar", "aria-hidden": "true" }),
        h("ul", { class: "dx-tiles" }, g.clues.map((c, i) => { const tr = trendOf(c.finding);
          return h("li", { style: `--ink:${ink[i % ink.length]}` }, btn("clue", i, [
            h("span", { class: "dx-front" }, svgIcon(iconFor(c.label), "gi"), h("span", { class: "dx-lab" }, c.label), h("span", { class: "dx-tap" }, "Tap to check")),
            h("span", { class: "dx-back" }, h("span", { class: "dx-lab" }, svgIcon(iconFor(c.label), "gi sm"), c.label), h("span", { class: "dx-read" }, trendSvg(tr), h("b", { class: "dx-val" }, stop(c.finding))), h("span", { class: "dx-key" }, "Key clue"))],
            { class: `clue dx-tile t-${tr}`, "aria-label": `Check ${c.label}` })); }))),
        h("fieldset", { class: "decide", id: "gDecide" }, h("legend", {}, "Your call"),
          h("div", { class: "choices dcards" }, g.choices.map((c, i) => btn("choose", i, [svgIcon(choiceIcon(c.text), "gi"), h("span", {}, c.text)], { class: "choice dcard" }))))];
    },
    data: (R, g) => {
      const c = g.chart, vals = c.values.map(Number), top = Math.max(...vals, 1), max = top * 1.15, n = vals.length;
      return [h("figure", { class: `dchart k-${c.kind === "line" ? "line" : "bar"}` },
        h("div", { class: "dc-unit" }, c.unit),
        h("div", { class: "dc-plot", style: `--n:${n}` },
          [0.5, 1].map(f => h("span", { class: "dc-grid", style: `bottom:${f * 100 / 1.15}%`, "aria-hidden": "true" }, h("i", {}, String(Math.round(top * f))))),
          c.kind === "line" ? sv("svg", { class: "dc-line", viewBox: `0 0 ${n * 10} 100`, preserveAspectRatio: "none", "aria-hidden": "true" }, sv("polyline", { points: vals.map((v, i) => `${i * 10 + 5},${100 - v / max * 100}`).join(" ") })) : null,
          vals.map((v, i) => btn("look", i, [h("span", { class: "dc-bar", style: `--h:${v / max * 100}%` }, h("b", { class: "dc-val" }, String(v)), h("span", { class: "dc-badge" })), h("span", { class: "dc-lab" }, String(c.labels[i]))],
            { class: "dc-col", "aria-label": `${c.labels[i]}: tap to read` }))),
        h("figcaption", { class: "small mute" }, "Made-up numbers for practice.")),
        h("fieldset", { class: "decide", id: "gDecide" }, h("legend", {}, "What does it mean?"),
          h("div", { class: "choices dcards" }, g.choices.map((ch, i) => btn("choose", i, [svgIcon(choiceIcon(ch.text), "gi"), h("span", {}, ch.text)], { class: "choice dcard" }))))];
    },
    code: (R, g) => [h("div", { class: "ed" },
      h("div", { class: "ed-bar", "aria-hidden": "true" }, h("i"), h("i"), h("i"), h("span", {}, `${R.room.major.toLowerCase().replace(/[^a-z]+/g, "_")}.txt`)),
      h("ol", { class: "ed-lines" }, g.lines.map((l, i) => h("li", {}, btn("line", i, [h("span", { class: "ln", "aria-hidden": "true" }, String(i + 1)), h("span", { class: "gut", "aria-hidden": "true" }), h("code", {}, codeTokens(String(l)))], { class: "cline", "aria-label": `Line ${i + 1}: ${l}` }),
        h("div", { class: "fixrow", id: `gFix${i}`, hidden: "" }, h("span", { class: "ln", "aria-hidden": "true" }, "+"), h("span", { class: "fx" })))))),
      h("div", { class: "gact" }, h("button", { type: "button", class: "btn primary", "data-act": "t", "data-t": "checkline", "data-v": "1", id: "gCheckLine", "data-busy": "" }, svgIcon("check", "gi bt"), "Check this line"),
        h("p", { class: "says", id: "gSays", "aria-live": "polite" }))],
    plan: (R, g) => [h("div", { class: "pl-budget" }, h("div", { class: "pl-head" }, svgIcon("coins", "gi sm"), h("b", {}, "Budget"), h("span", { id: "gTotal", "aria-live": "polite" })),
      h("div", { class: "gtrack" }, h("div", { class: "gfill", id: "gFill" }))),
      h("ul", { class: "pl-tags" }, g.items.map((it, i) => h("li", {}, btn("item", i, [h("span", { class: "pt-hole", "aria-hidden": "true" }), svgIcon(iconFor(it.label, "tag"), "gi"),
        h("span", { class: "pt-lab" }, it.label), h("b", { class: "pt-cost" }, num(it.cost, g.unit)), h("span", { class: "pt-in", "aria-hidden": "true" }, svgIcon("check", "gi sm"), "In"), h("span", { class: "pt-must" }, "Must")], { class: "gitem ptag" }),
        h("p", { class: "why small", id: `gw${i}`, hidden: "" })))),
      h("div", { class: "gact" }, h("button", { type: "button", class: "btn primary", "data-act": "t", "data-t": "lock", "data-v": "1", id: "gLock" }, svgIcon("lock", "gi bt"), "Lock my plan"))],
    build: (R, g) => [h("div", { class: "wb" },
      h("div", { class: "wb-pic", id: "gPic" }),
      h("div", { class: "wb-ctl" }, g.sliders.map(s => h("div", { class: "gslider" }, h("label", { for: `gs-${s.id}` }, s.label),
        h("div", { class: "gsrow" }, gauge(s, `gg-${s.id}`), h("output", { id: `go-${s.id}`, for: `gs-${s.id}` })),
        h("input", { type: "range", id: `gs-${s.id}`, min: s.min, max: s.max, step: s.step, value: s.start, "data-tin": "slider", "data-id": s.id, "data-busy": "" }))))),
      h("div", { class: "gact" }, h("button", { type: "button", class: "btn primary", "data-act": "t", "data-t": "test", "data-v": "1", id: "gTest", "data-busy": "" }, svgIcon("bolt", "gi bt"), "Test it")),
      h("ul", { class: "grules", id: "gRules", "aria-live": "polite" }, g.rules.map((r, i) => h("li", { id: `gr${i}` }, h("span", { class: "lamp", "aria-hidden": "true" }), h("span", { class: "rt" }, h("b", {}, ruleText(g, r)), h("span", { class: "rl" })))))],
    experiment: (R, g) => {
      R.tool.cards = g.vars.map((x, i) => btn("var", i, [svgIcon(iconFor(x.label, "flask"), "gi"), h("span", {}, x.label), h("span", { class: "vc-note" })], { class: "vcard", draggable: "true", "data-drag": String(i) }));
      return [h("div", { class: "lab" },
        h("div", { class: "lab-pool", id: "gPool", role: "group", "aria-label": "Cards to place" }, R.tool.cards),
        h("div", { class: "trays" }, ROLES.map(([r]) => h("div", { class: `tray tr-${r}`, "data-drop": r, id: `gt-${r}` },
          h("button", { type: "button", class: "tray-hd", "data-act": "t", "data-t": "tray", "data-v": r }, svgIcon(r === "change" ? "gear" : r === "measure" ? "ruler" : "lock", "gi sm"), h("span", {}, ROLE_TRAY[r]), h("b", { class: "tray-n" })),
          h("div", { class: "tray-in" }), h("p", { class: "tray-warn", hidden: "" }, "Only one card here."))))),
        h("div", { class: "gact" }, h("button", { type: "button", class: "btn primary", "data-act": "t", "data-t": "lock", "data-v": "1", id: "gLock" }, svgIcon("flask", "gi bt"), "Run the test"))];
    },
    design: (R, g) => [h("div", { class: "ds" },
      h("div", { class: "ds-client" }, person(g.client, "#6b7a8f", { cls: "ds-face" }), h("div", { class: "ds-who" }, h("b", {}, String(g.client).replace(/\s*\(fictional\)\s*/i, "")), h("span", { class: "small mute" }, "Your client (fictional)")),
        h("p", { class: "ds-say", id: "gSay", "aria-live": "polite" })),
      h("div", { class: "ds-preview", id: "gBoard", "aria-live": "polite" }),
      h("div", { class: "ds-groups" }, g.groups.map((gr, gi) => h("fieldset", { class: "gpick" }, h("legend", {}, gr.name),
        h("div", { class: "opts" }, gr.picks.map((p, pi) => btn("pick", `${gi}.${pi}`, [svgIcon(iconFor(p.label, "pen"), "gi sm"), h("span", {}, p.label)], { class: "opt" }))), h("p", { class: "why small", id: `gw${gi}`, hidden: "" }))))),
      h("div", { class: "gact" }, h("button", { type: "button", class: "btn primary", "data-act": "t", "data-t": "show", "data-v": "1", id: "gShow", "data-busy": "" }, svgIcon("eye", "gi bt"), `Show ${clientName(g.client)}`))],
    argue: (R, g) => [h("p", { class: "ev-count", id: "gCount" }),
      h("ul", { class: "evid" }, g.evidence.map((e, i) => { const [, ico, word] = evType(e.text);
        return h("li", {}, btn("ev", i, [h("span", { class: `ev-type ev-${ico}` }, svgIcon(ico, "gi sm"), word), h("span", { class: "ev-text" }, e.text), h("span", { class: "ev-pin", "aria-hidden": "true" }, svgIcon("check", "gi sm"))], { class: "evcard" }),
          h("p", { class: "why small", id: `gw${i}`, hidden: "" })); })),
      h("div", { class: "gact" }, h("button", { type: "button", class: "btn primary", "data-act": "t", "data-t": "check", "data-v": "1", id: "gCheck" }, svgIcon("scales", "gi bt"), "Check my picks")),
      h("div", { class: "scalebox", id: "gScale", hidden: "" })],
  },
  sync(R) {
    if (!$("#tool .gen")) return;
    const T = R.tool, g = R.room.gen, k = g.type, P = (sel, on) => $$(sel).forEach(b => b.setAttribute("aria-pressed", String(on(b)))), after = R.phase === "after";
    if (k === "diagnose" || k === "data") {
      if (k === "diagnose") {
        $$("#tool .clue").forEach(b => { const i = +b.dataset.v, c = g.clues[i], on = T.seen.includes(i); b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", on ? `${c.label}: ${stop(c.finding)}${TREND_SAY[trendOf(c.finding)]}` : `Check ${c.label}`); });
      } else {
        $$("#tool .dc-col").forEach(b => { const i = +b.dataset.v, on = T.looked.includes(i) || after; b.setAttribute("aria-pressed", String(T.looked.includes(i))); b.classList.toggle("on", on); b.setAttribute("aria-label", on ? `${g.chart.labels[i]}: ${num(g.chart.values[i], g.chart.unit)}` : `${g.chart.labels[i]}: tap to read`); });
      }
      const can = (k === "diagnose" ? T.seen : T.looked).length > 0;
      $("#gDecide").hidden = !can && !after;
      $$("#tool .choice").forEach(b => { b.disabled = !can; b.setAttribute("aria-pressed", String(T.choice === +b.dataset.v)); });
    } else if (k === "build") {
      g.sliders.forEach(s => {
        const inp = $(`#gs-${s.id}`), v = T.val[s.id], f = (v - s.min) / ((s.max - s.min) || 1), nd = T.needle[s.id];
        if (+inp.value !== v) inp.value = String(v);
        $(`#go-${s.id}`).textContent = num(v, s.unit); inp.setAttribute("aria-valuetext", num(v, s.unit));
        const gg = $(`#gg-${s.id}`); $(".ga-fill", gg).style.strokeDasharray = `${Math.round(f * 100)} 100`;
        $(".ga-needle", gg).style.transform = `rotate(${(nd == null ? 0 : (nd - s.min) / ((s.max - s.min) || 1)) * 180 - 90}deg)`;
      });
      $("#gPic").replaceChildren(blueprint(R));
      const st = GEN.rules(R);
      g.rules.forEach((r, i) => { const li = $(`#gr${i}`); li.className = !T.tested ? "" : st.ok[i] ? "ok" : "no"; $(".rl", li).textContent = !T.tested ? "" : st.ok[i] ? r.ok : r.fail; });
    } else if (k === "design") {
      P("#tool .opt", b => { const [gi, pi] = b.dataset.v.split(".").map(Number); return T.pick[gi] === pi; });
      const head = T.pick[0] == null ? null : g.groups[0].picks[T.pick[0]].label;
      $("#gBoard").replaceChildren(h("div", { class: "pv-band", "aria-hidden": "true" }, svgIcon(iconFor(R.room.major, "megaphone"), "gi sm"), h("span", {}, "Preview")),
        h("p", { class: `pv-head${head ? "" : " empty"}` }, head || `Pick a ${g.groups[0].name.toLowerCase()}`),
        ...g.groups.slice(1).map((gr, gi) => { const p = T.pick[gi + 1] == null ? null : gr.picks[T.pick[gi + 1]];
          return h("p", { class: `pv-row${p ? "" : " empty"}` }, svgIcon(p ? iconFor(p.label, "pen") : "pen", "gi sm"), h("span", {}, h("small", {}, gr.name), p ? p.label : "Not picked yet")); }));
      const all = g.groups.every((_, gi) => T.pick[gi] != null), sb = $("#gShow");
      sb.hidden = T.pushed; sb.disabled = !all || R.busy || T.shown;
      $("#gSay").textContent = T.pushed ? pushText(g.pushback) : T.shown ? "Let me look." : "Show me what you have.";
      $("#gSay").classList.toggle("worry", T.pushed);
    } else if (k === "code") {
      $$("#tool .cline").forEach(b => { const i = +b.dataset.v, tried = T.tries.includes(i);
        b.setAttribute("aria-pressed", String(T.mark === i)); b.classList.toggle("bug", T.found && i === Number(g.bug)); b.classList.toggle("fine", tried && i !== Number(g.bug)); });
      const cb = $("#gCheckLine"); cb.hidden = T.found; cb.disabled = T.mark == null || R.busy;
      const fr = $(`#gFix${g.bug}`); if (fr) { fr.hidden = !T.found; $(".fx", fr).replaceChildren(...(after ? codeTokens(fixPart(g.fix)) : [g.why])); fr.classList.toggle("code", after); }
    } else if (k === "argue") {
      P("#tool .evcard", b => T.sel.includes(+b.dataset.v));
      $$("#tool .evcard").forEach(b => (b.disabled = T.checked));
      const strong = g.evidence.filter((e, i) => T.sel.includes(i) && e.strong).length, weak = T.sel.length - strong;
      $("#gCount").replaceChildren(T.checked ? `${strong} of ${g.pick} picks are strong.` : h("span", {}, "Picked ", h("b", {}, `${T.sel.length} of ${g.pick}`)));
      const cb = $("#gCheck"); cb.hidden = T.checked; cb.disabled = T.sel.length !== Number(g.pick);
      g.evidence.forEach((e, i) => { const p = $(`#gw${i}`), show = T.checked && (T.sel.includes(i) || after); p.hidden = !show; p.textContent = `${e.strong ? "Strong" : "Weak"}: ${e.why}`; p.className = `why small ${e.strong ? "good" : "bad"}`;
        const b = $(`#tool .evcard[data-v="${i}"]`); b.classList.toggle("good", show && e.strong); b.classList.toggle("bad", show && !e.strong); });
      const sc = $("#gScale"); sc.hidden = !T.checked; if (T.checked && !sc.firstChild) sc.append(balance(strong, weak));
    } else if (k === "plan") {
      P("#tool .gitem", b => T.on.includes(+b.dataset.v));
      $$("#tool .gitem").forEach(b => { b.disabled = T.locked && !after; b.classList.toggle("must", after && !!g.items[+b.dataset.v].must); });
      const tot = GEN.total(R), over = tot > g.budget, f = $("#gFill");
      f.style.width = `${Math.min(100, tot / g.budget * 100)}%`; f.classList.toggle("over", over);
      $("#gTotal").replaceChildren(h("b", {}, num(tot, g.unit)), ` of ${num(g.budget, g.unit)}`, over ? h("span", { class: "over" }, `, over by ${num(tot - g.budget, g.unit)}`) : "");
      const lb = $("#gLock"); lb.hidden = T.locked; lb.disabled = !T.on.length;
    } else if (k === "experiment") {
      const act = document.activeElement;
      T.cards.forEach((c, i) => {
        const r = T.role[i], home = r ? $(`#gt-${r} .tray-in`) : $("#gPool");
        if (c.parentElement !== home) { home.append(c); if (act === c) c.focus({ preventScroll: true }); }
        c.setAttribute("aria-pressed", String(T.selV === i)); c.setAttribute("aria-label", `${g.vars[i].label}${r ? `, in ${ROLE_TRAY[r]}` : ""}`);
        c.disabled = T.locked && !after;
        const x = g.vars[i], ok = r === x.role; c.classList.toggle("good", after && ok); c.classList.toggle("bad", after && !ok);
        $(".vc-note", c).textContent = after && !ok ? `Better: ${x.role === "keep" ? "keep the same" : x.role}` : "";
      });
      ROLES.forEach(([r]) => { const n = g.vars.filter((_, i) => T.role[i] === r).length, t = $(`#gt-${r}`); $(".tray-n", t).textContent = n ? String(n) : ""; $(".tray-warn", t).hidden = r === "keep" || n < 2; t.classList.toggle("ready", T.selV != null && !T.locked); });
      $("#gPool").hidden = g.vars.every((_, i) => T.role[i]);
      const lb = $("#gLock"); lb.hidden = T.locked; lb.disabled = !g.vars.every((_, i) => T.role[i]);
    }
    spotSync(R);
    if (R === S.R && R.st === 2) todoShow();
  },
  spotState(R, i) {
    const T = R.tool, g = R.room.gen, k = g.type, after = R.phase === "after";
    if (k === "diagnose") return after && g.clues[i].key ? "key" : T.seen.includes(i) ? "seen" : "idle";
    if (k === "plan") return after && g.items[i].must ? (T.on.includes(i) ? "good" : "bad") : T.on.includes(i) ? "seen" : "idle";
    if (k === "argue") return T.checked && T.sel.includes(i) ? (g.evidence[i].strong ? "good" : "bad") : T.sel.includes(i) ? "seen" : "idle";
    if (k === "experiment") return after ? (T.role[i] === g.vars[i].role ? "good" : "bad") : T.role[i] ? "seen" : T.selV === i ? "key" : "idle";
    return "idle";
  },
  total: R => R.tool.on.reduce((n, i) => n + Number(R.room.gen.items[i].cost), 0),
  act(R, type, val) {
    const T = R.tool, g = R.room.gen, k = g.type, P = TPL[k], i = Number(val);
    if (type === "clue" && k === "diagnose") {
      const c = g.clues[i]; if (!c) return;
      if (T.seen.includes(i)) return;
      T.seen.push(i); GEN.sync(R);
      record(R, `checked "${c.label}": ${c.finding}`, { react: c.key ? "key" : "other", line: P.react[c.key ? "key" : "other"] });
      noteSet(R, "gen", `Checked ${plural(T.seen.length, "clue")}: ${T.seen.map(j => g.clues[j].label).join(", ")}.`); return;
    }
    if (type === "look" && k === "data") {
      if (!g.chart.labels[i] || T.looked.includes(i)) return;
      T.looked.push(i); GEN.sync(R);
      record(R, `read ${g.chart.labels[i]}: ${num(g.chart.values[i], g.chart.unit)}`, { react: "look", line: P.react.look });
      noteSet(R, "gen", `Read ${T.looked.length} of ${g.chart.values.length} points on the chart.`); return;
    }
    if (type === "choose" && (k === "diagnose" || k === "data")) {
      if (!(k === "diagnose" ? T.seen : T.looked).length || !g.choices[i] || T.choice === i) return;
      T.choice = i; GEN.sync(R); record(R, `chose: ${g.choices[i].text}`, { quiet: true }); return;
    }
    if (type === "pick" && k === "design") {
      const [gi, pi] = String(val).split(".").map(Number), gr = g.groups[gi]; if (!gr || !gr.picks[pi] || T.pick[gi] === pi) return;
      T.pick[gi] = pi;
      if (T.pushed && T.before && g.groups.some((_, x) => T.pick[x] !== T.before[x])) T.changed = true;
      GEN.sync(R); composer(); record(R, `picked ${gr.name.toLowerCase()}: ${gr.picks[pi].label}`, { quiet: true }); return;
    }
    if (type === "show" && k === "design") {
      if (T.shown || !g.groups.every((_, gi) => T.pick[gi] != null)) return;
      T.shown = true; T.before = { ...T.pick }; GEN.sync(R);
      const picks = g.groups.map((gr, gi) => `${gr.name}: ${gr.picks[T.pick[gi]].label}`).join("; ");
      const bad = g.groups.map((gr, gi) => gr.picks[T.pick[gi]]).filter(p => !p.good);
      record(R, "showed the client the design", { quiet: true });
      const practice = `${bad.length ? bad.map(p => `${stop(p.label)}? ${p.why}`).join(" ") : "I like these choices."} Read the client's worry. Change what you need, then pitch it.`;
      return mentorTurn(R, `The student showed you their design: ${picks}. In at most 45 words: say one thing you like, then raise this worry from the client in your own words: "${g.pushback}". Ask them to change what they need and pitch it in one sentence.`, practice, "reacted to the design", "Here is my design.")
        .then(out => {
          if (R !== S.R) return;
          if (out === "busy" || out === "safety" || out == null) { T.shown = false; T.before = null; GEN.sync(R); return; }
          T.pushed = true; R.mid = true; GEN.sync(R); composer(); dalilLead(R);
          noteSet(R, "gen", `Showed the client: ${picks}.`);
          refocus($("#reasons button") || $("#msg"));
        });
    }
    if (type === "line" && k === "code") {
      if (T.found || !g.lines[i]) return;
      T.mark = T.mark === i ? null : i; GEN.sync(R); return;
    }
    if (type === "checkline" && k === "code") {
      const j = T.mark; if (T.found || j == null || !g.lines[j]) return;
      if (!T.tries.includes(j)) T.tries.push(j);
      if (j === Number(g.bug)) { T.found = true; $("#gSays").textContent = `Line ${j + 1} is the bug.`; record(R, `picked line ${j + 1} as the bug: right`, { react: "found", line: g.why }); }
      else {
        $("#gSays").textContent = `Line ${j + 1} looks fine. ${R.room.hints[0]}`; T.mark = null;
        const b = $(`#tool .cline[data-v="${j}"]`); if (b && !reduced()) { b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); }
        record(R, `picked line ${j + 1} as the bug: not this one`, { react: "wrong", line: P.react.wrong });
      }
      GEN.sync(R); composer(); noteSet(R, "gen", `Code: ${plural(T.tries.length, "line")} tried${T.found ? ", bug found" : ""}.`);
      if (T.found) refocus($("#reasons button")); return;
    }
    if (type === "ev" && k === "argue") {
      if (T.checked || !g.evidence[i]) return;
      const at = T.sel.indexOf(i);
      if (at >= 0) T.sel.splice(at, 1);
      else { if (T.sel.length >= Number(g.pick)) return toast(`Pick ${g.pick}. Unpick one first.`); T.sel.push(i); }
      GEN.sync(R); record(R, `${at >= 0 ? "dropped" : "picked"} the evidence "${g.evidence[i].text}"`, { quiet: true }); return;
    }
    if (type === "check" && k === "argue") {
      if (T.checked || T.sel.length !== Number(g.pick)) return;
      T.checked = true; GEN.sync(R); composer();
      const strong = T.sel.filter(j => g.evidence[j].strong).length, weak = T.sel.filter(j => !g.evidence[j].strong);
      record(R, `checked the picks: ${strong} of ${g.pick} strong`, { react: "check", line: strong === Number(g.pick) ? "All of them can be checked by someone else. That's a strong case." : `${strong} of ${g.pick} are strong. ${weak.map(j => g.evidence[j].why).join(" ")}` });
      noteSet(R, "gen", `Picked ${g.pick} pieces of evidence: ${strong} strong.`); refocus($("#reasons button")); return;
    }
    if (type === "item" && k === "plan") {
      const it = g.items[i]; if (!it || T.locked) return;
      const at = T.on.indexOf(i); if (at >= 0) T.on.splice(at, 1); else T.on.push(i);
      GEN.sync(R); composer();
      const tot = GEN.total(R);
      record(R, `${at >= 0 ? "removed" : "added"} ${it.label} (${num(it.cost, g.unit)}): total ${tot} of ${g.budget}`, { react: `i${i}`, line: `${stop(it.label)}: ${it.why}` });
      noteSet(R, "gen", `Plan: ${plural(T.on.length, "item")}, ${num(tot, g.unit)} of ${num(g.budget, g.unit)}.`); return;
    }
    if (type === "lock" && k === "plan") {
      if (T.locked || !T.on.length) return;
      T.locked = true; GEN.sync(R); composer();
      const tot = GEN.total(R);
      record(R, `locked the plan: ${tot} of ${g.budget} ${g.unit}`, { react: "lock", line: tot > g.budget ? "That goes over the budget. Tell me why you chose it." : "That fits the budget. Tell me why this plan." });
      refocus($("#reasons button")); return;
    }
    if (type === "test" && k === "build") {
      T.tested = true; T.needle = { ...T.val }; GEN.sync(R); composer();
      const st = GEN.rules(R);
      record(R, `tested the design: ${st.pass} of ${st.n} rules pass`, { react: st.pass === st.n ? "pass" : "fail", line: TPL.build.react[st.pass === st.n ? "pass" : "fail"] });
      noteSet(R, "gen", `Design: ${g.sliders.map(x => `${x.label} ${num(T.val[x.id], x.unit)}`).join(", ")}; ${st.pass} of ${st.n} rules pass.`); return;
    }
    if (type === "var" && k === "experiment") {
      if (T.locked || !g.vars[i]) return;
      T.selV = T.selV === i ? null : i; GEN.sync(R); return;
    }
    if (type === "tray" && k === "experiment") {
      if (T.locked) return;
      if (T.selV == null) return toast("Tap a card first.");
      const j = T.selV; T.selV = null;
      return GEN.act(R, "role", `${j}.${val}`);
    }
    if (type === "role" && k === "experiment") {
      const [j, r] = String(val).split("."), x = g.vars[+j]; if (T.locked || !x || !ROLES.some(([q]) => q === r) || T.role[j] === r) { GEN.sync(R); return; }
      T.role[j] = r; T.selV = null; GEN.sync(R); composer();
      record(R, `marked "${x.label}" as ${r === "keep" ? "keep the same" : r}`, { quiet: true }); return;
    }
    if (type === "lock" && k === "experiment") {
      if (T.locked || !g.vars.every((_, q) => T.role[q])) return;
      T.locked = true; GEN.sync(R); composer();
      record(R, "ran the test setup", { react: "set", line: "Now you have a plan. What do you expect to happen?" });
      noteSet(R, "gen", `Set up the test: ${g.vars.map((v, q) => `${v.label} ${T.role[q]}`).join(", ")}.`);
      refocus($("#reasons button"));
    }
  },
  input(R, el, type) {
    const g = R.room.gen; if (g.type !== "build" || el.dataset.tin !== "slider") return;
    const s = g.sliders.find(x => x.id === el.dataset.id); if (!s) return;
    const v = Number(el.value), T = R.tool;
    if (T.val[s.id] !== v) { T.val[s.id] = v; T.tested = false; if (!T.moved.includes(s.id)) T.moved.push(s.id); GEN.sync(R); composer(); }
    if (type !== "change") return;
    record(R, `set ${s.label.toLowerCase()} to ${num(v, s.unit)}`, { quiet: true });
  },
  rules(R) { const g = R.room.gen, T = R.tool, ok = g.rules.map(r => !!(OPS[r.op] && OPS[r.op](T.val[r.slider], r.value))); return { ok, pass: ok.filter(Boolean).length, n: ok.length }; },
  ready(R) {
    const T = R.tool, k = R.room.gen.type;
    if (R.retryOn) return null;
    if ((k === "diagnose" || k === "data") && T.choice != null) return { label: "Why? One line", button: "Submit my call", ph: "What you saw, and what it means" };
    if (k === "build" && T.tested) return { label: "Explain your design in one line", button: "Submit design", ph: "What you set, and why it works" };
    if (k === "design" && T.pushed) return { label: "Pitch it in one sentence", pick: "Your pitch: tap one", button: "Pitch it", ph: "Who it is for, and why it works" };
    if (k === "code" && T.found) return { label: "Write the fixed line", pick: "Pick the fixed line", button: "Submit the fix", ph: "The line, written correctly" };
    if (k === "argue" && T.checked) return { label: "Make your case in one line", pick: "Your case: tap one", button: "Submit my case", ph: "Your strongest point first" };
    if (k === "plan" && T.locked) return { label: "Why this plan? One line", button: "Submit my plan", ph: "What you kept, and what you dropped" };
    if (k === "experiment" && T.locked) return { label: "Your prediction in one line", pick: "Your prediction: tap one", button: "Submit my test", ph: "If I change this, I expect that" };
    return null;
  },
  reasons(R) { // 2 or 3 ready answers built from the task data; "Write my own" is always offered too
    const T = R.tool, g = R.room.gen, k = g.type, said = c => `${c.label}: ${low1(stop(c.finding))}`;
    let list = [];
    if (k === "diagnose") {
      const keys = g.clues.filter((c, i) => c.key && T.seen.includes(i)), keyAll = keys.length ? keys : g.clues.filter(c => c.key), other = g.clues.find((c, i) => !c.key && T.seen.includes(i)) || g.clues.find(c => !c.key);
      list = [keyAll.length ? `${keyAll.slice(0, 2).map(said).join(". ")}.` : null, other ? `${said(other)}.` : null, keyAll[2] ? `${said(keyAll[2])}.` : "It is too early to tell."];
    } else if (k === "data") {
      const v = g.chart.values.map(Number), hi = v.indexOf(Math.max(...v)), lo = v.indexOf(Math.min(...v)), u = g.chart.unit;
      list = [`${g.chart.labels[hi]} is the highest, at ${num(v[hi], u)}.`, `${g.chart.labels[lo]} is the lowest, at ${num(v[lo], u)}.`, "All the values look about the same."];
    } else if (k === "code") list = codeFixes(g).map(([t]) => t);
    else if (k === "build") list = [`I set ${g.sliders.map(s => `${low1(s.label)} to ${num(T.val[s.id], s.unit)}`).join(" and ")}, so the rules pass.`, "It looked about right to me.", `I moved ${low1(g.sliders[0].label)} until it felt good.`];
    else if (k === "design") {
      const p0 = g.groups[0].picks[T.pick[0]];
      list = [p0 ? `${stop(p0.label)}: clear for the people it is for.` : null, T.changed ? "I changed my picks to answer the client's worry." : "I kept my picks. They still fit the brief.", "I picked what looks the most exciting."];
    } else if (k === "argue") {
      const st = T.sel.filter(j => g.evidence[j].strong).map(j => g.evidence[j]), wk = g.evidence.find(e => !e.strong);
      list = [st.length ? `${stop(st[0].text)}. Someone else can check that.` : "Someone else can check these facts.", "Lots of people already believe it.", wk ? `${stop(wk.text)}, so it must be true.` : null];
    } else if (k === "plan") list = ["I kept every must first, then added extras that fit.", "I picked the most exciting things first.", "I spent as much of the budget as I could."];
    else if (k === "experiment") {
      const c = g.vars.find(x => x.role === "change"), m = g.vars.find(x => x.role === "measure");
      if (c && m) list = [`If I change the ${low1(c.label)}, the ${low1(m.label)} will change.`, `If I change the ${low1(m.label)}, the ${low1(c.label)} will change.`, "Nothing will change at all."];
    }
    list = list.filter(Boolean).slice(0, 3);
    return list.length ? rot(list, hashOf(R.id) % list.length) : [];
  },
  todo(R) { // the one thing to do now, and the step it belongs to
    const T = R.tool, g = R.room.gen, k = g.type;
    if (R.phase === "after") return ["Done", "Read the idea, then go to station 4."];
    const of = k === "code" ? 2 : 3, S3 = (n, t) => [`Step ${n} of ${of}`, t], why = R.own ? "Write your reason in one line." : "Tap the reason that fits best.";
    if (R.final) return S3(of, "Wait for the answer.");
    if (k === "diagnose") return T.choice != null ? S3(3, why) : T.seen.length < Math.min(2, g.clues.length) ? S3(1, isHealth(R) ? "Tap each reading on the monitor." : "Tap each clue to check it.") : S3(2, "Pick what you will do now.");
    if (k === "data") return T.choice != null ? S3(3, why) : T.looked.length < Math.min(3, g.chart.values.length) ? S3(1, g.chart.kind === "line" ? "Tap each point to read its value." : "Tap each bar to read its value.") : S3(2, "Pick what the chart tells you.");
    if (k === "code") return T.found ? S3(2, R.own ? "Write the fixed line." : "Pick the fixed line.") : S3(1, T.mark == null ? "Tap the line you think is wrong." : "Press Check to test that line.");
    if (k === "plan") return T.locked ? S3(3, why) : !T.on.length ? S3(1, "Tap price tags to add them to your plan.") : S3(2, GEN.total(R) > g.budget ? "Remove something. You are over the budget." : "Lock your plan when it fits.");
    if (k === "build") return T.tested ? S3(3, GEN.rules(R).pass === g.rules.length ? why : "Fix the red lights, or give your reason.") : !T.moved.length ? S3(1, "Move the sliders to set your design.") : S3(2, "Press Test it to check every rule.");
    if (k === "experiment") return T.locked ? S3(3, R.own ? "Write what you expect to happen." : "Tap what you expect to happen.") : g.vars.every((_, i) => T.role[i]) ? S3(2, "Press Run the test.") : S3(1, T.selV == null ? "Tap a card, then tap its tray." : "Tap the tray this card belongs in.");
    if (k === "design") return T.pushed ? S3(3, R.own ? "Pitch your design in one sentence." : "Tap the pitch you would give.") : g.groups.every((_, gi) => T.pick[gi] != null) ? S3(2, T.shown ? "Wait for the client's answer." : `Show your design to ${clientName(g.client)}.`) : S3(1, "Pick one option in each group.");
    if (k === "argue") return T.checked ? S3(3, why) : T.sel.length < Number(g.pick) ? S3(1, `Pick the ${g.pick} strongest pieces of evidence.`) : S3(2, "Press Check my picks.");
    return ["", ""];
  },
  score(R, text) { // code scores the skill from the template; 1 to 5
    const T = R.tool, g = R.room.gen, k = g.type;
    if (k === "diagnose" || k === "data") {
      const ch = g.choices[T.choice], best = g.choices.find(c => c.correct) || ch, right = !!ch.correct;
      let part, sum;
      if (k === "diagnose") { const key = g.clues.filter(c => c.key).length, seen = T.seen.filter(i => g.clues[i].key).length; part = key ? seen / key : 1; sum = `Checked ${seen} of ${key} key clues and ${T.seen.length - seen} others.`; }
      else { const need = Math.min(3, g.chart.values.length); part = Math.min(1, T.looked.length / need); sum = `Read ${T.looked.length} of ${g.chart.values.length} points.`; }
      return { k1: part >= 1, k2: right, q: clamp5(1 + 2 * part + 2 * right), sum: `Chose "${ch.text}" (${right ? "the best call" : "not the best call"}). ${sum}`,
        practice: `${ch.why}${right ? "" : ` The better call: ${stop(best.text)}. ${best.why}`}` };
    }
    if (k === "build") {
      const st = GEN.rules(R), fails = g.rules.filter((r, i) => !st.ok[i]), withNum = /\d/.test(text);
      return { k1: st.pass === st.n, k2: withNum, q: clamp5(1 + 3 * st.pass / st.n + (withNum ? 1 : 0)), sum: `Final values: ${g.sliders.map(s => `${s.label} ${num(T.val[s.id], s.unit)}`).join(", ")}. ${st.pass} of ${st.n} rules pass.`,
        practice: st.pass === st.n ? "Every rule passes. Nice, careful work." : `Not every rule passes yet. ${fails.map(r => r.fail).join(" ")}` };
    }
    if (k === "design") {
      const picks = g.groups.map((gr, gi) => gr.picks[T.pick[gi]]), good = picks.filter(p => p && p.good).length, k2 = T.changed || PITCH.test(text);
      return { k1: good === g.groups.length, k2, q: clamp5(1 + 3 * good / g.groups.length + (k2 ? 1 : 0)),
        sum: `Final picks: ${picks.map(p => p.label).join(", ")}. ${good} of ${g.groups.length} fit the brief. ${T.changed ? "Changed the design after the pushback." : "Kept the design after the pushback."}`,
        practice: `${good === g.groups.length ? "Every choice fits the brief." : `Some choices don't fit yet: ${picks.filter(p => !p.good).map(p => `${stop(p.label)}, because ${p.why.charAt(0).toLowerCase()}${stop(p.why.slice(1))}`).join("; ")}.`}${T.changed ? " And you answered my worry." : ""}` };
    }
    if (k === "code") {
      const ok = fixOk(text, g.fix), first = T.found && T.tries.length <= 1;
      return { k1: T.found && T.tries.length <= 2, k2: ok, q: clamp5(1 + (T.found ? (first ? 2 : 1) : 0) + (ok ? 2 : 0)), sum: `Found the bug on line ${Number(g.bug) + 1} after ${`${T.tries.length} ${T.tries.length === 1 ? "try" : "tries"}`}. Their fix: "${clip(text, 80)}". A working fix: ${g.fix}`,
        practice: `${ok ? "That fix works." : `One fix that works: ${g.fix}`} ${g.why}` };
    }
    if (k === "argue") {
      const strong = T.sel.filter(j => g.evidence[j].strong).length, n = Number(g.pick);
      return { k1: strong >= n - 1, k2: strong === n, q: clamp5(1 + 4 * strong / n), sum: `Picked ${n} pieces of evidence, ${strong} strong: ${T.sel.map(j => g.evidence[j].text).join("; ")}.`,
        practice: strong === n ? "Every piece you used can be checked. That's how a strong case is built." : "A strong case uses only evidence that someone else can check." };
    }
    if (k === "plan") {
      const tot = GEN.total(R), musts = g.items.map((it, i) => [it, i]).filter(([it]) => it.must), miss = musts.filter(([, i]) => !T.on.includes(i)), within = tot <= g.budget;
      return { k1: !miss.length, k2: within, q: clamp5(1 + 2 * (musts.length ? (musts.length - miss.length) / musts.length : 1) + 2 * within), sum: `Plan: ${T.on.map(i => g.items[i].label).join(", ")}. Total ${tot} of ${g.budget} ${g.unit}. ${miss.length ? `Missing musts: ${miss.map(([it]) => it.label).join(", ")}.` : "Every must is in."}`,
        practice: `${miss.length ? `Missing a must: ${miss.map(([it]) => it.label).join(", ")}.` : "Every must is in."} ${within ? `And it fits: ${num(tot, g.unit)} of ${num(g.budget, g.unit)}.` : `It goes over: ${num(tot, g.unit)} of ${num(g.budget, g.unit)}.`}` };
    }
    const right = g.vars.filter((x, i) => T.role[i] === x.role).length, cm = g.vars.every((x, i) => x.role === "keep" || T.role[i] === x.role), kp = g.vars.every((x, i) => x.role !== "keep" || T.role[i] === "keep");
    const of = r => g.vars.filter(x => x.role === r).map(x => x.label);
    return { k1: cm, k2: kp, q: clamp5(1 + 4 * right / g.vars.length), sum: `Set ${right} of ${g.vars.length} roles right. ${g.vars.map((x, i) => `${x.label}: ${T.role[i]}`).join("; ")}.`,
      practice: `${cm && kp ? "That's a fair test." : "Not quite a fair test yet."} Change: ${listJoin(of("change"))}. Measure: ${listJoin(of("measure"))}. Keep the same: ${listJoin(of("keep"))}.` };
  },
  final(R, text) {
    const g = R.room.gen, r = GEN.score(R, text); R.tool.fin = r;
    return { k1: r.k1, k2: r.k2, what: "taught the idea to take away",
      plan: `The student finished the task. ${r.sum} Their one-line answer is above. React to it in one sentence, in role. Then teach the idea to take away: ${g.rule} End warmly, in at most 70 words, with no new question.`,
      practice: r.practice, after: () => GEN.reveal(R) };
  },
  reveal(R) { // after the task: the answers show in the tool itself
    const T = R.tool, g = R.room.gen, k = g.type;
    if (k === "diagnose") g.clues.forEach((c, i) => { const b = $(`#tool .clue[data-v="${i}"]`); if (b) { b.classList.add("shown"); b.classList.toggle("key", !!c.key); } });
    if (k === "diagnose" || k === "data") $$("#tool .choice").forEach(b => b.classList.add(g.choices[+b.dataset.v].correct ? "good" : "bad"));
    if (k === "data") { const v = g.chart.values.map(Number), hi = v.indexOf(Math.max(...v)), lo = v.indexOf(Math.min(...v));
      $$("#tool .dc-col").forEach(b => { const i = +b.dataset.v, bd = $(".dc-badge", b); b.classList.toggle("hi", i === hi); b.classList.toggle("lo", i === lo && lo !== hi); bd.textContent = i === hi ? "Highest" : i === lo ? "Lowest" : ""; }); }
    if (k === "design") g.groups.forEach((gr, gi) => { const p = gr.picks[T.pick[gi]], w = $(`#gw${gi}`); if (p && w) { w.hidden = false; w.textContent = `${p.good ? "Fits" : "Doesn't fit"}: ${p.why}`; w.className = `why small ${p.good ? "good" : "bad"}`; } });
    if (k === "plan") g.items.forEach((it, i) => { const p = $(`#gw${i}`); p.hidden = !it.must && !T.on.includes(i); p.textContent = `${it.must ? "Must" : "Extra"}: ${it.why}`; p.className = `why small ${it.must ? "good" : ""}`; });
    GEN.sync(R);
  },
  quality: R => (R.tool && R.tool.fin ? R.tool.fin.q : 1),
  stage(R) { const T = R.tool, k = R.room.gen.type; return (k === "diagnose" || k === "data") ? (T.choice != null ? 1 : 0) : k === "design" ? (T.pushed ? 1 : 0) : k === "code" ? (T.found ? 1 : 0) : k === "argue" ? (T.checked ? 1 : 0) : k === "plan" ? (T.locked ? 1 : 0) : k === "build" ? (T.tested ? 1 : 0) : k === "experiment" ? (T.locked ? 1 : 0) : 0; },
  measures(R) {
    const T = R.tool, g = R.room.gen, k = g.type, time = ["Time to finish", R.tFinal != null && R.t3 != null ? fmt(R.tFinal - R.t3) : "not yet"];
    const out = k === "diagnose" ? [["Key clues checked", `${T.seen.filter(i => g.clues[i].key).length} of ${g.clues.filter(c => c.key).length}`], ["Other clues", T.seen.filter(i => !g.clues[i].key).length], ["Call", T.choice == null ? "none yet" : g.choices[T.choice].correct ? "the best call" : "not the best call"]]
      : k === "data" ? [["Points read", `${T.looked.length} of ${g.chart.values.length}`], ["Conclusion", T.choice == null ? "none yet" : g.choices[T.choice].correct ? "right" : "not right"]]
      : k === "build" ? [["Rules passing", `${GEN.rules(R).pass} of ${g.rules.length}`], ["Sliders moved", `${T.moved.length} of ${g.sliders.length}`]]
      : k === "design" ? [["Picks that fit", `${g.groups.filter((gr, gi) => gr.picks[T.pick[gi]] && gr.picks[T.pick[gi]].good).length} of ${g.groups.length}`], ["Changed after pushback", T.changed ? "yes" : "no"]]
      : k === "code" ? [["Bug found", T.found ? "yes" : "no"], ["Lines tried", T.tries.length]]
      : k === "argue" ? [["Strong picks", `${T.sel.filter(j => g.evidence[j].strong).length} of ${g.pick}`]]
      : k === "plan" ? [["Musts in", `${g.items.filter((it, i) => it.must && T.on.includes(i)).length} of ${g.items.filter(it => it.must).length}`], ["Total", `${GEN.total(R)} of ${g.budget} ${g.unit}`]]
      : [["Roles right", `${g.vars.filter((x, i) => T.role[i] === x.role).length} of ${g.vars.length}`]];
    return [...out, time];
  },
  target(R, type, val) { return $(`#tool [data-t="${type}"][data-v="${val}"]`); },
  check() { return { wait: "There is no retry in this room." }; },
};

/* ===== v3: the campus home, search, interest chips and the list view ===== */
const CV = { mode: null, fac: null, q: "", lit: [], ready: false, failed: false, note: "" };
const isDark = () => document.documentElement.dataset.theme === "dark" || (document.documentElement.dataset.theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
function campusInit() {
  $("#ichips").replaceChildren(...RIASEC.map(([k, t]) => h("button", { type: "button", class: "ichip", "data-act": "lit", "data-v": k, "aria-pressed": "false" }, t)));
  $("#mCount").textContent = `${Object.keys(MAJ).length} majors in ${CAT.faculties.length} faculties`;
  buildList();
  const find = $("#find");
  find.addEventListener("input", () => safe(() => { CV.q = find.value.trim(); CV.list = true; applyLight(); }));
  find.addEventListener("focus", () => safe(() => { if (CV.q && !CV.list) { CV.list = true; applyLight(); } }));
  find.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); const b = $("#results button"); if (b) b.click(); }
    if (e.key === "Escape") { find.value = ""; CV.q = ""; applyLight(); }
  });
  UL.want = !window.TryUAE && !!UAE_FILES && !lowData() && glOk(); // the real map is coming (it loads after the page is usable)
  $("#viewUae").hidden = !(uaeOk() || UL.want);
  const want = (uaeOk() && safe(() => window.TryUAE.supported())) || UL.want ? "uae" : lowData() ? "list" : CAT.faculties.length ? "3d" : "list"; // reduced motion keeps the 3D campus, just still: no fly-in, no spin; reduced data gets the list
  if (UAE_FILES) { if (document.readyState === "complete") setTimeout(() => safe(uaeStart), 0); else addEventListener("load", () => setTimeout(() => safe(uaeStart), 0), { once: true }); }
  setView(want, true);
  if (!window.TryCampus) {
    addEventListener("trycampus", () => safe(() => { if (CV.mode === "3d") mountCampus(); }), { once: true });
    setTimeout(() => safe(() => { if (window.TryCampus) return; CV.gone = true; if (CV.mode === "3d") campusFail("The 3D campus did not load here, so this is the list view.", true); }), 6000);
  }
}
addEventListener("trymotion", () => safe(() => { const TC = window.TryCampus; if (!TC || !TC.mounted()) return; if (TC.setMotion) TC.setMotion(motionLevel()); else { TC.dispose(); mountCampus(); } }));
const uaeOk = () => { const U = window.TryUAE; try { return !!(U && typeof U.supported === "function" && typeof U.mount === "function" && window.TRY_UAE); } catch (_) { return false; } };
const UV = { on: false };
/* v6 integration: index.html lists the map files in #uaeFiles (JSON, ?v stamps). They load after the page is usable:
   the data, the map module and the landmark models once the page has loaded, the campus view once the map is up.
   The campus data files (uae/campus/<id>.js) load only when a campus is opened (uae-campus.js does that). */
const UAE_FILES = (() => { // paths are relative to app.js, so dev pages in other folders load the same files
  try { const e = document.getElementById("uaeFiles"); if (!e) return null; const base = (document.currentScript && document.currentScript.src) || location.href, o = JSON.parse(e.textContent);
    for (const k of Object.keys(o)) if (!String(o[k]).startsWith("#")) o[k] = new URL(o[k], base).href; return o; } catch (_) { return null; } })();
const UL = { want: false, started: false, failed: false, campus: false };
const lowData = () => { try { return !!(navigator.connection && navigator.connection.saveData) || matchMedia("(prefers-reduced-data: reduce)").matches; } catch (_) { return false; } };
function glOk() { try { const c = document.createElement("canvas"), g = c.getContext("webgl2") || c.getContext("webgl"); if (!g) return false; const x = g.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); return true; } catch (_) { return false; } }
// "#id" names a <script type="text/plain"> block that holds the module's code (the Claude build inlines modules, since module files may not load there)
const uaeScript = (src, module) => new Promise(res => { const s = document.createElement("script");
  if (src.startsWith("#")) { const b = document.getElementById(src.slice(1)); if (!b) return res(false); s.type = "module"; s.textContent = b.textContent; document.body.append(s); return res(true); } if (module) s.type = "module"; s.src = src; s.async = true; s.onload = () => res(true); s.onerror = () => res(false); document.body.append(s); });
function uaeStart() {
  if (UL.started || !UAE_FILES) return; UL.started = true;
  const F = UAE_FILES;
  (window.TRY_UAE ? Promise.resolve(false) : uaeScript(F.data)).then(ok => { if (ok) shipSnap(); safe(uaeArrived); }); // only the shipped file names universities (fixture guard)
  if (!UL.want) return;
  uaeScript(F.map, true).then(ok => { if (!ok) safe(uaeGiveUp); });
  uaeScript(F.buildings, true);
  setTimeout(() => safe(() => { if (UL.want && !uaeOk()) uaeGiveUp(); }), 25000);
}
function uaeGiveUp() {
  if (UL.failed || uaeOk()) return; UL.failed = true; UL.want = false;
  $("#viewUae").hidden = true;
  if (CV.mode === "uae") setView(CAT.faculties.length ? "3d" : "list", true);
}
function uaeArrived() { // the data or the map module came in: show the map once both are there
  if (window.TRY_UAE) for (const e of document.querySelectorAll("[data-uae-date]")) e.textContent = uaeDate();
  if (window.TRY_UAE && !UL.factsDate) { UL.factsDate = true; factsReady().then(T => { if (T) for (const e of document.querySelectorAll("[data-uae-date]")) e.textContent = uaeDate(); }); }
  if (!uaeOk()) return;
  $("#viewUae").hidden = false;
  if (CV.mode === "uae") mountUae(); else if (!CV.chosen && window.TryUAE.supported()) setView("uae", true);
}
function uaeFit() { // the map fills the window under the head strip: CSS reads --uae-top (px from the hero top to the map)
  const hero = $("#hero"), box = $("#cuaeBox"); if (!hero || !box || CV.mode !== "uae") return;
  const t = Math.round(box.getBoundingClientRect().top - hero.getBoundingClientRect().top);
  if (t > 0 && t < 900) hero.style.setProperty("--uae-top", t + "px");
}
if (window.ResizeObserver) safe(() => { const ro = new ResizeObserver(() => safe(uaeFit)); addEventListener("DOMContentLoaded", () => { for (const s of [".hero-head", ".hero-tools"]) { const e = $(s); if (e) ro.observe(e); } }); });
function uaeCampusLoad() { if (UL.campus || !UAE_FILES || !UAE_FILES.campus || window.TryUAECampus) return; UL.campus = true; uaeScript(UAE_FILES.campus, true); }
function mountUae() {
  if (CV.mode !== "uae" || $("#home").hidden || UV.on) return;
  const el = $("#cuaeBox");
  $("#cuaeNote").replaceChildren(UAE_NOTE(uaeDate()), " ", osmLink()); // the map screen carries the line and the credit once (the footer copy hides while the map shows)
  if (!uaeOk()) { if (!el.querySelector(".cuae-wait")) el.replaceChildren(h("p", { class: "cuae-wait", role: "status" }, h("span", { class: "cuae-spin", "aria-hidden": "true" }), "Loading the map of the UAE...")); return; }
  const U = window.TryUAE, opts = { dark: isDark(), motion: motionLevel(), data: window.TRY_UAE, search: false, onOpen: () => {}, onTry: ctx => safe(() => uaeTry(ctx)) }; // the hero search is the one search
  el.replaceChildren();
  let ok = false;
  try { ok = U.supported() ? U.mount(el, opts) !== false : false; if (!ok && typeof U.list === "function") { U.list(el, opts); ok = true; } } catch (e) { console.warn("Tryversity: UAE map failed", e); ok = false; }
  UV.on = ok;
  if (!ok) { el.replaceChildren(h("p", { class: "small mute" }, "The UAE map could not load here. The Faculties view still works.")); }
  else {
    setTimeout(() => safe(uaeCampusLoad), 400);
    if (CV.q || CV.lit.length) uaeLight(true, Object.values(MAJ).filter(matches)); // the hero search still holds a word: light the fresh map too
    const w = UL.where; UL.where = null; // back from a room: open the same university or emirate again
    if (w && w.uni && typeof U.focus === "function") safe(() => U.focus(w.uni)); else if (w && w.emirate && typeof U.emirate === "function") safe(() => U.emirate(w.emirate));
  }
}
function uaeLight(on, hits) { // the hero search and chips also light the UAE map, when it can
  const U = window.TryUAE; if (CV.mode !== "uae" || !UV.on || !U) return;
  try {
    if (on && typeof U.highlight === "function") U.highlight({ tryIds: hits.map(m => m.id), label: [CV.q, ...CV.lit.map(k => RIASEC.find(x => x[0] === k)[1])].filter(Boolean).join(", ") });
    else if (!on && typeof U.clearHighlight === "function") U.clearHighlight();
  } catch (e) { console.warn("Tryversity: UAE highlight failed", e); }
}
function uaeDispose() {
  if (UV.on && window.TryUAE) {
    try { const s = window.TryUAE.stats && window.TryUAE.stats(); UL.where = s && (s.uni || s.emirate) ? { uni: s.mode === "uni" ? s.uni : null, emirate: s.emirate || null } : null; } catch (_) { UL.where = null; }
    try { window.TryUAE.dispose(); } catch (_) { /* already gone */ }
  }
  UV.on = false;
}
addEventListener("tryuae", () => safe(uaeArrived));
addEventListener("trymotion", () => safe(() => { if (UV.on && window.TryUAE && window.TryUAE.setMotion) window.TryUAE.setMotion(motionLevel()); }));
function campusFail(msg, keep) { CV.failed = !keep; CV.note = msg; setView("list", true); $("#c3note").textContent = msg; }
function setView(mode, auto) {
  if (mode === "uae" && !uaeOk() && !(UL.want && !UL.failed)) mode = "3d"; // while the map is still loading, the UAE view shows a short wait line
  if (!auto) CV.chosen = true;
  CV.mode = mode;
  press("#viewSeg button", mode);
  $("#cstage").hidden = mode !== "3d"; $("#clist").hidden = mode !== "list"; $("#cuae").hidden = mode !== "uae"; $("#cbody").dataset.view = mode;
  if (mode !== "uae" && CV.fac == null) $("#cbody").classList.remove("open");
  $("#listNote").hidden = !(mode === "list" && CV.note); $("#listNote").textContent = CV.note;
  if (mode === "uae") { if (window.TryCampus) window.TryCampus.dispose(); const fo = CV.fac != null && auto; $("#fpanel").hidden = !fo; $("#cbody").classList.toggle("open", fo); uaeFit(); mountUae(); } else uaeDispose(); // an open faculty panel stays over the map when the map arrives
  if (mode === "3d") mountCampus(); else if (window.TryCampus) window.TryCampus.dispose();
  if (!auto && mode === "list") applyLight();
  navPing("view");
}
// What the hero's own words, its buttons and the faculty panel cover, in px of the campus box. The campus fits itself into the rest.
function campusInset() {
  const out = { l: 0, t: 0, r: 0, b: 0 }, st = $("#c3"); if (!st) return out;
  const box = st.getBoundingClientRect(); if (box.width < 2 || box.height < 2) return out;
  const cut = sel => { const e = $(sel); if (!e || e.closest("[hidden]")) return null; const b = e.getBoundingClientRect(); return b.width > 1 && b.height > 1 && b.right > box.left && b.left < box.right && b.bottom > box.top && b.top < box.bottom ? b : null; };
  if (PHONE.matches) { const t = cut(".hero-title"); if (t) out.t = t.bottom - box.top + 6; return out; }
  for (const s of [".hero-find .findwrap", ".hero-find .ichipwrap", ".hero-act .cta"]) { const b = cut(s); if (b) out.l = Math.max(out.l, b.right - box.left + 16); }
  const p = $("#fpanel"); if (p && !p.hidden && getComputedStyle(p).position === "absolute") out.r = p.offsetWidth + 32;
  return out;
}
function campusRefit() { const TC = window.TryCampus; if (TC && TC.refit && TC.mounted()) try { TC.refit(); } catch (e) { console.warn("Tryversity: campus refit failed", e); } }
function mountCampus() {
  if (CV.mode !== "3d" || $("#home").hidden) return;
  const TC = window.TryCampus;
  if (!TC) { if (CV.gone) return campusFail("The 3D campus did not load here, so this is the list view.", true); $("#c3note").textContent = "Loading the campus…"; $("#c3note").hidden = false; return; }
  if (TC.mounted()) return;
  const ok = TC.mount($("#c3"), {
    dark: isDark(), reduced: reduced(), motion: motionLevel(), intro: !CV.ready, inset: campusInset,
    faculties: CAT.faculties.map(f => { const lab = BY_FAC[f.id].find(m => m.flagship); return { id: f.id, name: f.name, color: f.color, lab: lab ? LAB[lab.flagship] : null, sub: `${plural(BY_FAC[f.id].length, "major")}${lab ? `, Deep lab: ${LAB[lab.flagship]}` : ""}` }; }),
    onPick: id => safe(() => openFac(id, "campus")),
    onFocus: id => { $("#c3live").textContent = id ? `${FAC[id].name}, ${plural(BY_FAC[id].length, "major")}. Press Enter to open.` : "Use the arrow keys to move between faculties."; },
  });
  if (!ok) return campusFail("This browser can't show the 3D campus here, so this is the list view.");
  CV.ready = true; $("#c3note").hidden = true;
  applyLight(); campusTies(TC);
  if (CV.fac) TC.flyTo(CV.fac);
}
function campusTies(TC) { // v4 campus calls, made only when this campus.js has them
  try {
    const facs = [...new Set(Object.keys(S.res).map(id => (majorOf(id) || {}).faculty).filter(Boolean))];
    if (TC.setStamps) TC.setStamps(facs);
    if (TC.setBeacon) TC.setBeacon(CV.beaconOn && CV.beacon && FAC[CV.beacon] ? CV.beacon : null);
  } catch (e) { console.warn("Tryversity: campus tie-in failed", e); }
}
function guideLine(id, text) { const TC = window.TryCampus; if (CV.mode !== "3d" || !TC || !TC.mounted() || !TC.guideTo) return; try { TC.guideTo(id, text); } catch (e) { console.warn("Tryversity: guideTo failed", e); } }
function majorCard(m, o = {}) {
  const f = FAC[m.faculty], lit = isLit(m);
  return h("li", { class: `mcard${lit ? " lit" : ""}${o.hl ? " hl" : ""}`, "data-id": m.id, style: `--fc:${f.color};--i:${o.i || 0}` },
    h("div", { class: "mtop" }, h("b", { class: "mname" }, m.name), m.flagship ? h("span", { class: "lab" }, `Deep lab: ${LAB[m.flagship]}`) : null),
    h("p", { class: "small" }, m.oneLine),
    h("p", { class: "small mute mmeta" }, `${m.years} · ${m.riasec.map(k => RIASEC.find(x => x[0] === k)[1]).join(", ")}${S.res[majorRoomId(m)] ? " · Stamped" : ""}`),
    h("button", { type: "button", class: "btn small primary", "data-act": "major", "data-id": m.id, "aria-label": `Try ${m.name}` }, S.res[majorRoomId(m)] ? "Stamped" : "Try it"));
}
const majorRoomId = m => (m.flagship && ROOM[m.flagship] ? m.flagship : m.id);
// v7, the first minute: the major a student searched for shows one real UAE program with its checked numbers, before any room opens
function realTeaser(id) {
  const li = $(`#fpList .mcard[data-id="${id}"]`); if (!li || li.querySelector(".mreal")) return;
  const box = h("div", { class: "mreal" }), btn = $("button", li); li.insertBefore(box, btn);
  const draw = () => {
    if (!box.isConnected) return;
    const list = progsOfMajor(id); if (!list.length) { box.remove(); return; }
    const s = tfx("shortlist", { majors: [id], n: 12 }), ex = list.filter(x => x.p.exact !== false), pool = ex.length ? ex : list;
    const top = (Array.isArray(s) && s.map(y => pool.find(x => x.u.id === y.uniId && x.p.name === y.program)).find(Boolean)) || pool[0];
    const unis = new Set(list.map(x => x.u.id)).size, fact = h("span", { class: "mreal-f" });
    // one line, like the room header: the full program card shows once, in the study plan
    box.replaceChildren(h("p", { class: "mreal-h" }, `${plural(list.length, "UAE program")} at ${unis} ${unis === 1 ? "university" : "universities"}. One of them:`),
      h("p", { class: "mreal-l", title: `${top.u.name}: ${top.p.name}` }, h("b", {}, tfx("uniLabel", top.u.id) || top.u.short || top.u.name), " · ", progShort(top.p.name), fact));
    const rp = { uniId: top.u.id, program: top.p.name };
    Promise.resolve(tfx("load", top.u.id)).then(() => { if (!fact.isConnected) return; const f = headFact(rp); if (!f) return;
      fact.replaceChildren(h("span", { "aria-hidden": "true" }, " · "), h("a", { class: "mreal-n", href: f.src, target: "_blank", rel: "noopener", title: `Official page, ${f.how || "checked"} ${niceDate(f.date)}` }, `${f.label}${f.unit ? ` ${f.unit}` : ""}`)); }, () => {});
  };
  if (window.TRY_UAE) draw(); else box.replaceChildren(h("p", { class: "small mute" }, "Loading the UAE programs…"));
  factsReady().then(() => draw());
}
function openFac(id, src, focusId) {
  const f = FAC[id]; if (!f) return;
  // v7: the map stays. The faculty panel opens over the UAE map (one landing layout); the v6 faculty city shows only when the student picks it
  CV.fac = id;
  const p = $("#fpanel"); p.style.setProperty("--fc", f.color);
  $("#fpH").textContent = f.name; $("#fpSub").textContent = `${plural(BY_FAC[id].length, "major")}. ${TYPICAL_NOTE}`;
  const order = focusId ? [...BY_FAC[id].filter(m => m.id === focusId), ...BY_FAC[id].filter(m => m.id !== focusId)] : BY_FAC[id]; // the searched major first
  $("#fpList").replaceChildren(...order.map((m, i) => majorCard(m, { hl: m.id === focusId, i })));
  if (focusId) safe(() => realTeaser(focusId));
  p.hidden = false; $("#cbody").classList.add("open"); p.classList.remove("in"); void p.offsetWidth; p.classList.add("in"); campusRefit();
  if (CV.mode === "3d" && window.TryCampus && src !== "campus") window.TryCampus.flyTo(id);
  if (src !== "auto") { const lab = BY_FAC[id].find(m => m.flagship); guideLine(id, `${f.name}: ${plural(BY_FAC[id].length, "major")} to try${lab ? `, and the ${LAB[lab.flagship]} deep lab` : ""}.`); }
  if (CV.mode === "list") { const card = $(`#clist [data-fac="${id}"]`); if (card) view(card); }
  const t = focusId && $(`#fpList [data-id="${focusId}"]`);
  if (t) { panelTo(t); $("button", t).focus({ preventScroll: true }); }
  else if (src !== "campus" || document.activeElement === document.body) $("#fpH").focus({ preventScroll: true });
  if (src === "campus") $("#c3live").textContent = `${f.name} is open: ${plural(BY_FAC[id].length, "major")}. Press Tab to reach them.`;
  navPing("fac");
  if (PHONE.matches) view(focusId ? p : t || p); // phone: the panel is in the page flow, above the map; the searched major is its first card
}
// bring a major card to the top of the faculty panel by scrolling the panel only, never the page (a tall card used to push the page down)
function panelTo(t) {
  const p = $("#fpanel"), hd = $(".fphead", p);
  if (p.scrollHeight <= p.clientHeight + 1) return;
  p.scrollTop = Math.max(0, t.getBoundingClientRect().top - p.getBoundingClientRect().top + p.scrollTop - (hd ? hd.offsetHeight : 0) - 8);
}
function closeFac() {
  const id = CV.fac; CV.fac = null; $("#fpanel").hidden = true; $("#cbody").classList.remove("open"); navPing("fac");
  if (window.TryCampus && CV.mode === "3d") { campusRefit(); window.TryCampus.reset(); const c = $("#c3 canvas"); if (c) c.focus({ preventScroll: true }); }
  else if (id) { const b = $(`#clist [data-fac="${id}"] h3`); if (b) b.focus(); }
}
function buildList() {
  $("#clist .fgrid").replaceChildren(...CAT.faculties.map((f, i) => h("section", { class: "fcard", "data-fac": f.id, style: `--fc:${f.color};--i:${i}`, "aria-labelledby": `fl-${f.id}` },
    h("h3", { id: `fl-${f.id}`, tabindex: "-1" }, h("span", { class: "fdot", "aria-hidden": "true" }), f.name, h("span", { class: "small mute" }, ` ${BY_FAC[f.id].length}`)),
    h("ul", { class: "flist" }, BY_FAC[f.id].map(m => h("li", { "data-id": m.id }, h("button", { type: "button", class: "lmajor", "data-act": "pick-major", "data-id": m.id }, h("b", {}, m.name), h("span", { class: "small mute" }, m.flagship ? ` Deep lab` : ""))))))));
}
function matches(m) {
  const q = CV.q.toLowerCase();
  if (q && ![m.name, m.oneLine, FAC[m.faculty].name, ...(m.careers || [])].some(s => String(s).toLowerCase().includes(q))) return false;
  if (CV.lit.length && !m.riasec.some(k => CV.lit.includes(k))) return false;
  return true;
}
const isLit = m => (CV.q || CV.lit.length) && matches(m);
function applyLight() {
  const on = !!(CV.q || CV.lit.length), hits = on ? Object.values(MAJ).filter(matches) : [];
  const per = {}; for (const m of hits) per[m.faculty] = (per[m.faculty] || 0) + 1;
  const max = Math.max(1, ...Object.values(per));
  if (window.TryCampus) window.TryCampus.highlight(on ? Object.fromEntries(Object.entries(per).map(([k, v]) => [k, v / max])) : null);
  uaeLight(on, hits);
  $("#results").hidden = !CV.q || !CV.list; // the list is open only while the student is searching, never reopened by a redraw
  $("#results").replaceChildren(...(CV.q ? (hits.length ? hits.slice(0, 8).map(m => h("li", {}, h("button", { type: "button", "data-act": "pick-major", "data-id": m.id, style: `--fc:${FAC[m.faculty].color}` }, h("span", { class: "fdot", "aria-hidden": "true" }), h("b", {}, m.name), h("span", { class: "small mute" }, ` ${FAC[m.faculty].name}`))))
    : [h("li", { class: "small mute none" }, "No major matches that yet. Try another word.")]) : []));
  $("#findCount").textContent = on ? `${plural(hits.length, "major")} light${hits.length === 1 ? "s" : ""} up${CV.lit.length ? `: ${CV.lit.map(k => RIASEC.find(x => x[0] === k)[1]).join(", ")}` : ""}.` : "";
  $$("#clist [data-id]").forEach(li => { const m = MAJ[li.dataset.id]; li.classList.toggle("lit", on && matches(m)); li.classList.toggle("dim", on && !matches(m)); });
  $$("#clist .fcard").forEach(c => c.classList.toggle("dim", on && !per[c.dataset.fac]));
  $$("#fpList .mcard").forEach(c => c.classList.toggle("lit", !!isLit(MAJ[c.dataset.id])));
}
function pickMajor(id) { const m = MAJ[id]; if (!m) return; CV.list = false; $("#results").hidden = true; openFac(m.faculty, "pick", id); }
function homeStatus() {
  const n = Object.keys(S.res).length, b = $("#homeProfile");
  b.hidden = !(S.mode === "try" && n); b.textContent = `See my profile (${plural(n, "major")} stamped)`;
  const sb = $("#homeScout"); if (sb) sb.hidden = b.hidden || !window.TryScout; // Dalil: after the first room
}
function tryMajor(id) {
  const m = MAJ[id]; if (!m) return;
  let rid;
  try { rid = ensureRoom(m); } catch (e) { oops(e); return; }
  if (S.mode === "try") {
    if (S.res[rid]) return toast(`${m.name} is stamped already. Pick another major.`);
    if (!S.rooms.includes(rid)) S.rooms.push(rid);
    S.flow = S.flow || "campus";
    enterRoom(S.rooms.indexOf(rid));
    return;
  }
  pendingMajor = rid; openTry(false);
}
function toCampus(doorId) {
  show("home"); homeStatus();
  const m = doorId && MAJ[doorId];
  if (m) openFac(m.faculty, "door", m.id); else if (CV.fac) openFac(CV.fac, "back");
  toast(`Stamped: ${plural(Object.keys(S.res).length, "major")}. Pick another one, or see your profile.`);
}
function celebrate(color) { // a small burst when a major is finished; none with reduced motion
  if (reduced()) return;
  const box = h("div", { class: "confetti", "aria-hidden": "true" });
  for (let i = 0; i < 28; i++) {
    const s = h("span", {}), a = (i / 28) * Math.PI * 2, d = 90 + (i % 5) * 26;
    s.style.cssText = `--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d - 40}px;--r:${(i * 47) % 360}deg;background:${["var(--accent)", color || "var(--room)", "var(--field)", "#f4a261"][i % 4]}`;
    box.append(s);
  }
  document.body.append(box); setTimeout(() => box.remove(), 1600);
}

/* ===== Scoring (code) ===== */
function score(list) {
  const e = r => r.words + r.acts, avg = list.reduce((n, r) => n + e(r), 0) / list.length || 0, dim = { A: 0, R: 0, I: 0, E: 0, S: 0, C: 0 };
  const TL = window.TryLearn, res = (TL && typeof TL.state === "function" && (() => { try { return TL.state().results || []; } catch (_) { return []; } })()) || [];
  for (const r of list) {
    r.skill = Math.round((r.quality - 1) / 4 * 100);
    // one progress state for the profile, the plan and the report: a skill score shows only after a mission of this major is done
    const cid = (majorOf(r.id) || {}).id, ms = cid && window.TRY_LEARN && window.TRY_LEARN[cid] && Array.isArray(window.TRY_LEARN[cid].missions) ? Math.min(4, window.TRY_LEARN[cid].missions.length) : 0;
    r.missions = cid ? new Set(res.filter(x => x && x.major === cid).map(x => x.mission)).size : 0; r.missionsN = ms;
    r.skillOk = watching() || !ms || r.missions > 0;
    const effort = avg ? Math.min(e(r) / avg, 1.5) / 1.5 : 0;
    r.curio = (Math.min(r.qs, 2) / 2 + Math.min(r.subs.length, 4) / 4 + Math.min(1, r.ex)) / 3;
    r.spark = Math.round(100 * (0.5 * (r.energy - 1) / 4 + 0.2 * (r.more ? 1 : 0) + 0.15 * r.curio + 0.15 * effort));
    r.quad = r.spark >= 60 ? (r.skill >= 60 ? "Go deeper" : "Love it, keep learning") : (r.skill >= 60 ? "A skill, not a spark" : "Not for now");
    const [a, b] = ROOM[r.id].dims;
    dim[a] += r.spark + 0.01; if (b) dim[b] += 0.6 * r.spark + 0.006; // the tiny extra keeps visited dimensions ahead of empty ones
  }
  const top = Math.max(...Object.values(dim)), shape = {};
  for (const k in dim) shape[k] = Math.round(dim[k] / top * 100);
  const order = Object.keys(dim).sort((x, y) => dim[y] - dim[x] || ARIES.indexOf(x) - ARIES.indexOf(y));
  const pair = order.slice(0, 2).sort((x, y) => ARIES.indexOf(x) - ARIES.indexOf(y)).join("");
  return { list, shape, top2: order.slice(0, 2), cands: rankCatalog({ list, shape }, pair) };
}
function rankCatalog(sc, pair) { // top fits from the whole catalog: interests first, then results (next door to a spark, same faculty as a strong room)
  const all = Object.values(MAJ); if (!all.length) return PAIRS[pair] || PAIRS.AR;
  const tried = new Set(sc.list.map(r => (majorOf(r.id) || {}).id).filter(Boolean)), cur = (PAIRS[pair] || []).map(n => n.toLowerCase());
  const hot = sc.list.filter(r => r.spark >= 60), near = new Set(hot.flatMap(r => (majorOf(r.id) || {}).next || [])), facs = new Set(hot.filter(r => r.skill >= 60).map(r => (majorOf(r.id) || {}).faculty));
  return all.filter(m => !tried.has(m.id)).map(m => {
    const [a, b] = m.riasec, fit = ((sc.shape[a] || 0) + (b ? 0.6 * (sc.shape[b] || 0) : 0.3 * (sc.shape[a] || 0))) / 1.6, at = cur.indexOf(m.name.toLowerCase());
    return [m.name, fit + (near.has(m.id) ? 12 : 0) + (facs.has(m.faculty) ? 6 : 0) + (at >= 0 ? 10 - 3 * at : 0)];
  }).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])).slice(0, 5).map(x => x[0]);
}

/* ===== Profile ===== */
function templateProfile(sc) {
  const { list, cands, top2 } = sc, major = cands[0], bySpark = [...list].sort((a, b) => b.spark - a.spark);
  const best = bySpark[0], low = bySpark[bySpark.length - 1], n = list.length;
  const line = r => `In ${ROOM[r.id].generic ? ROOM[r.id].major : `the ${ROOM[r.id].place.toLowerCase()}`} you rated it "${ENERGY[r.energy - 1]}"${r.more ? " and wanted more" : ""}, reached ${r.k} of 2 key ideas and opened ${plural(r.subs.length, "subject")} on the map${r.qs ? `, with ${plural(r.qs, "question")} asked` : ""}.`;
  return {
    headline: `${major} is a strong place to look next: it joins your ${SIDE[top2[0]]} and ${SIDE[top2[1]]} sides.`,
    top_fit: { major, why: bySpark.map(line), rows: bySpark.map(r => ({ major: ROOM[r.id].major, chips: [`Felt: ${ENERGY[r.energy - 1]}`, ...(r.more ? ["Wanted more"] : []), `Key ideas: ${r.k} of 2`, `Subjects opened: ${r.subs.length}`, ...(r.qs ? [`Questions: ${r.qs}`] : [])] })) },
    also_consider: cands.slice(1, 3).map(m => `${m}: ${blurb(m)}`),
    per_room: Object.fromEntries(list.map(r => [r.id, qline(r)])),
    // at most 60 words of prose; the per-room numbers show as data chips (top_fit.rows)
    for_parents: `Your teen tried ${plural(n, "major")} with short, hands-on tasks. These are first impressions, not test results. ${major} sits where the strongest interests met. A good next step: ask what they enjoyed most, then try the ${major} deep dive in ${PG(1).name}.`,
    month2: cands.slice(0, 2).map(m => `${m} deep dive: a longer project with a real brief and feedback from someone in the field.`),
    study_now: [STUDY[top2[0]], STUDY[top2[1]], `At university open days, ask to see first-year ${major.toLowerCase()} projects.`],
    honest_note: HONEST,
  };
}
const withSkills = tpl => { const TL = window.TryLearn, st = TL && TL.state(); if (!st || !st.missions) return tpl; const top = [...st.skills].sort((a, b) => b.v - a.v)[0];
  return { ...tpl, top_fit: { ...tpl.top_fit, why: [...tpl.top_fit.why, `In the missions your ${top.n.toLowerCase()} meter grew the most (${top.v} of 100), across ${plural(st.missions, "mission")}.`] } }; };
function showProfile() {
  const list = S.rooms.map(id => S.res[id]).filter(Boolean), sc = score(list), tpl = watching() ? templateProfile(sc) : withSkills(templateProfile(sc));
  $("#pfMore").hidden = watching() || S.mode !== "try";
  if (S.R) stopRoom(S.R);
  S.R = null; S.prof = { sc, text: null };
  stamps(); if (watching()) btsBack(); show("profile");
  $("#pfWho").textContent = watching() ? "Noor's profile (fictional student)" : "Your profile (made-up student)";
  drawChart();
  $("#bars").replaceChildren(...Object.keys(DIMS).map(k => bar(DIMS[k], sc.shape[k], String(sc.shape[k]))));
  renderExplored(list); safe(() => learnProfile(sc)); safe(() => planShow(sc));
  S.prof.text = tpl; status(watching() ? "Replay: built by code from Noor's scripted answers, the same code as your own profile." : "Built by code from your answers: fixed rules, not AI. The chart comes from the same code.");
  renderText();
}
function status(t) { $("#pfStatus").textContent = t; }
// the top fit's evidence as data chips, one row per major tried (the prose stays in the headline, at most 60 words in all)
function fitChips(t) {
  const rows = t.top_fit.rows;
  if (!rows) return h("ul", {}, t.top_fit.why.map(w => h("li", { dir: "auto" }, w)));
  const extra = t.top_fit.why.slice(rows.length); // the skill-meter line from the missions, if any
  return h("ul", { class: "pf-chips" }, rows.map(r => h("li", {}, h("b", {}, r.major), ...r.chips.map(c => h("span", { class: "pf-chip" }, c)))),
    ...extra.map(w => h("li", { dir: "auto", class: "small" }, w)));
}
function bar(label, p, val) {
  const fill = h("div", { class: "fill" }); fill.style.width = `${Math.max(2, Math.min(100, p))}%`;
  return h("div", { class: "bar" }, h("div", { class: "blab" }, h("span", {}, label), h("span", {}, val)), h("div", { class: "track", role: "img", "aria-label": `${label}: ${val}` }, fill));
}
function renderExplored(list) {
  const subs = list.reduce((n, r) => n + r.subs.length, 0), qs = list.reduce((n, r) => n + r.qs, 0), ex = list.reduce((n, r) => n + r.ex, 0) / (list.length || 1);
  $("#pfExplored").replaceChildren(h("div", { class: "tscroll" }, h("table", { class: "xtab" },
    h("thead", {}, h("tr", {}, ["Room", "Explainer watched", "Subjects opened", "Questions asked"].map(t => h("th", { scope: "col" }, t)))),
    h("tbody", {}, list.map(r => h("tr", {}, h("th", { scope: "row" }, ROOM[r.id].major), h("td", {}, pct(r.ex)), h("td", {}, `${r.subs.length} of ${r.subsN}`), h("td", {}, String(r.qs))))))),
    h("p", { class: "small mute" }, `In total: ${plural(subs, "subject")} opened, ${pct(ex)} of the explainers watched on average, ${plural(qs, "question")} asked.`),
    ...list.filter(r => r.subs.length).map(r => h("p", { class: "small" }, h("b", {}, `${ROOM[r.id].major}: `), r.subs.join(", "))));
}
function renderText() {
  const t = S.prof && S.prof.text, sc = S.prof.sc, parents = S.aud === "parents", wait = "The Guide is writing this part…";
  if (t) { const fit = byName(t.top_fit.major) || byName(sc.cands[0]); CV.beacon = fit ? fit.faculty : null; } // lit on the campus when the student goes back
  press("#audSeg button", S.aud);
  $("#pfHead").textContent = t ? t.headline : "Writing your profile…";
  $("#pfFit").replaceChildren(...(parents ? [h("h2", {}, "For parents"), h("p", { dir: "auto" }, t ? t.for_parents : wait)]
    : [h("h2", {}, t ? `Top fit: ${t.top_fit.major}` : "Top fit"), t ? fitChips(t) : h("p", { class: "mute" }, wait)]));
  if (parents && t && t.top_fit.rows) $("#pfFit").append(fitChips(t));
  $("#pfMajors").replaceChildren(...(t ? [h("li", {}, h("b", {}, t.top_fit.major), blurb(t.top_fit.major) ? `: ${stop(blurb(t.top_fit.major))}. Top fit.` : ". Top fit."),
    ...t.also_consider.map(x => h("li", { dir: "auto" }, x))] : sc.cands.map(m => h("li", {}, m))));
  $("#pfRooms").replaceChildren(...sc.list.map(r => {
    const room = ROOM[r.id], ev = [...r.notes.filter(n => n.kind !== "Measured"), ...r.notes.filter(n => n.text.startsWith("Key idea"))].slice(0, 5);
    return h("div", { class: "ev", "data-room": r.id }, h("h3", {}, `${room.major}`, h("span", { class: "mute small" }, ` (${room.place})`)),
      h("p", { class: "nums" }, r.skillOk ? `Skill ${r.skill} · Spark ${r.spark} · ${r.quad}` : `Spark ${r.spark} · ${r.missions} of ${r.missionsN} missions · skill shows after a mission`),
      h("p", { dir: "auto" }, t ? t.per_room[r.id] || qline(r) : qline(r)),
      h("ul", {}, ev.map(n => h("li", { dir: "auto" }, h("span", { class: n.kind === "Measured" ? "tag" : "tag ai" }, n.kind), " ", n.text))));
  }));
  $("#pfM2").replaceChildren(...(t ? t.month2 : [wait]).map(x => h("li", { dir: "auto" }, x)));
  $("#pfStudy").replaceChildren(...(t ? t.study_now : [wait]).map(x => h("li", { dir: "auto" }, x)));
  $("#pfHonest").textContent = honest();
}
function honest() {
  const t = S.prof && S.prof.text, n = S.prof ? S.prof.sc.list.length : 0;
  const extra = t && t.honest_note && t.honest_note !== HONEST ? ` ${t.honest_note}` : "";
  return `${HONEST}${extra}${n < 3 ? ` Based on ${plural(n, "room")}. The real ${PG(0).name} uses six.` : ""}`;
}
function drawChart() { // drawn at real pixel size: 1 SVG unit = 1 screen pixel, so text stays crisp
  const box = $("#chart"); if (!S.prof || $("#profile").hidden || !box.clientWidth) return;
  const W = Math.max(260, Math.round(box.clientWidth)), H = Math.round(Math.max(260, Math.min(W * 0.78, 440)));
  const m = { l: 48, r: 14, t: 14, b: 46 }, pw = W - m.l - m.r, ph = H - m.t - m.b;
  const X = v => m.l + v / 100 * pw, Y = v => m.t + (1 - v / 100) * ph;
  const svg = document.createElementNS(NS, "svg");
  const add = (tag, a, text) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (text != null) e.textContent = text; svg.append(e); return e; };
  const tw = (s, px) => s.length * px * 0.58, boxes = [];
  const list = S.prof.sc.list;
  for (const [k, v] of Object.entries({ width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img" })) svg.setAttribute(k, v);
  svg.setAttribute("aria-label", `Spark by Skill chart. ${list.map(r => (r.skillOk === false ? `${ROOM[r.id].major}: Spark ${r.spark}, skill shows after a mission.` : `${ROOM[r.id].major}: Skill ${r.skill}, Spark ${r.spark}, ${r.quad}.`)).join(" ")}`);
  add("rect", { x: m.l, y: m.t, width: pw, height: ph, class: "c-bg" });
  add("rect", { x: X(60), y: m.t, width: X(100) - X(60), height: Y(60) - m.t, class: "c-hot" });
  add("line", { x1: X(60), x2: X(60), y1: m.t, y2: m.t + ph, class: "c-thr" });
  add("line", { x1: m.l, x2: m.l + pw, y1: Y(60), y2: Y(60), class: "c-thr" });
  add("line", { x1: m.l, x2: m.l, y1: m.t, y2: m.t + ph, class: "c-axis" });
  add("line", { x1: m.l, x2: m.l + pw, y1: m.t + ph, y2: m.t + ph, class: "c-axis" });
  for (const v of [0, 60, 100]) {
    add("text", { x: X(v), y: m.t + ph + 18, "text-anchor": v === 100 ? "end" : v ? "middle" : "start", class: "c-tick" }, String(v));
    add("text", { x: m.l - 8, y: Y(v) + (v === 100 ? 10 : v ? 4 : 0), "text-anchor": "end", class: "c-tick" }, String(v));
  }
  const big = W >= 460;
  add("text", { x: m.l + pw / 2, y: H - 6, "text-anchor": "middle", class: "c-title" }, big ? "Skill: how well you did the task" : "Skill");
  add("text", { x: 16, y: m.t + ph / 2, "text-anchor": "middle", class: "c-title", transform: `rotate(-90 16 ${m.t + ph / 2})` }, big ? "Spark: how much it lit you up" : "Spark");
  const hit = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
  const pts = list.filter(r => r.skillOk !== false).map(r => ({ r, x: X(r.skill), y: Y(r.spark) })); // no mission done: no skill, so no dot
  if (!pts.length) add("text", { x: m.l + pw / 2, y: m.t + ph / 2, "text-anchor": "middle", class: "c-q" }, "Your dot shows after your first mission");
  pts.forEach((p, i) => { if (pts.slice(0, i).some(q => Math.hypot(q.x - p.x, q.y - p.y) < 8)) p.x += p.x > m.l + pw - 12 ? -10 : 10; }); // keep equal dots apart, inside the chart
  const dots = pts.map(p => ({ x0: p.x - 10, x1: p.x + 10, y0: p.y - 10, y1: p.y + 10 }));
  pts.forEach((p, i) => add("circle", { cx: p.x, cy: p.y, r: 9, class: `c-dot dot-${p.r.id}`, style: `--i:${i}${ROOM[p.r.id].generic ? `;fill:${ROOM[p.r.id].color}` : ""}` }));
  boxes.push(...dots);
  for (const p of pts) { // label each dot where it overlaps nothing, inside the chart
    const s = ROOM[p.r.id].major, w = tw(s, 14);
    let best = null, bestScore = 1e9;
    for (const [x, y, a] of [[p.x + 14, p.y + 5, "start"], [p.x - 14, p.y + 5, "end"], [p.x, p.y + 27, "middle"], [p.x, p.y - 15, "middle"], [p.x - 14, p.y - 11, "end"], [p.x - 14, p.y + 21, "end"], [p.x + 14, p.y - 11, "start"], [p.x + 14, p.y + 21, "start"], [p.x - 14, p.y - 27, "end"], [p.x - 14, p.y + 37, "end"]]) { // many majors: more places to try
      const x0 = a === "start" ? x : a === "end" ? x - w : x - w / 2, b = { x0, x1: x0 + w, y0: y - 13, y1: y + 4 };
      const sc = (x0 < 2 || b.x1 > W - 2 || b.y0 < 2 || b.y1 > H - 2 ? 100 : 0) + boxes.filter(q => hit(q, b)).length;
      if (sc < bestScore) { bestScore = sc; best = { x, y, a, b }; }
      if (!sc) break;
    }
    boxes.push(best.b);
    add("text", { x: best.x, y: best.y, "text-anchor": best.a, class: "c-lab" }, s);
  }
  const quads = [[["Love it,", "keep learning"], 1, 0], [["Go deeper"], 1, 1], [["Not for now"], 0, 0], [["A skill,", "not a spark"], 0, 1]]; // lines, top half, right half
  for (const [lines, top, right] of quads) { // after the dots: outer corner first, then by the 60 lines; no free spot, no label (each room card names its quadrant)
    const n = lines.length - 1, place = ([x, anchor], y0) => lines.map((s, i) => {
      const yy = y0 + i * 16, w = tw(s, 13), x0 = anchor === "end" ? x - w : x;
      return { s, x, anchor, yy, b: { x0, x1: x0 + w, y0: yy - 12, y1: yy + 3 } };
    });
    const outX = right ? [m.l + pw - 8, "end"] : [m.l + 8, "start"], inX = right ? [X(60) + 8, "start"] : [X(60) - 8, "end"];
    const outY = top ? m.t + 18 : m.t + ph - 10 - n * 16, inY = top ? Y(60) - 10 - n * 16 : Y(60) + 20;
    const free = ls => !ls.some(l => boxes.some(q => hit(q, l.b))); // dots and their labels come first
    const ls = [[outX, outY], [outX, inY], [inX, outY], [inX, inY]].map(([x, y]) => place(x, y)).find(free);
    if (ls) ls.forEach(l => { add("text", { x: l.x, y: l.yy, "text-anchor": l.anchor, class: "c-q" }, l.s); boxes.push(l.b); });
  }
  box.replaceChildren(svg);
}
function profileText() {
  const t = S.prof.text, list = S.prof.sc.list, li = a => a.map(x => `- ${x}`);
  return [`${BRAND}: ${watching() ? "Noor's profile (fictional student)" : "profile of a made-up student"}`, "", t.headline, "",
    `Top fit: ${t.top_fit.major}`, ...li(t.top_fit.why), "", "Rooms:",
    ...li(list.map(r => `${ROOM[r.id].major}: ${r.skillOk ? `Skill ${r.skill}, Spark ${r.spark} (${r.quad})` : `Spark ${r.spark}, ${r.missions} of ${r.missionsN} missions, skill shows after a mission`}. ${t.per_room[r.id] || ""}`.trim())), "",
    "What you explored:", ...li(list.map(r => `${ROOM[r.id].major}: explainer ${pct(r.ex)} watched, ${r.subs.length} of ${r.subsN} subjects opened, ${plural(r.qs, "question")} asked.`)), "",
    "Also consider:", ...li(t.also_consider), "", `${PG(1).name} plan:`, ...li(t.month2), "", "Study now:", ...li(t.study_now), "",
    "For parents:", t.for_parents, "", ...(S.prof.plan && S.prof.plan.weeks.length && window.TryDepth ? [`Your ${PROGRAM_ADJ} plan, 12 weeks (${window.TryDepth.planCount(S.prof.plan).d} of ${window.TryDepth.planCount(S.prof.plan).n} done):`, ...window.TryDepth.planText(S.prof.plan),
      ...(S.prof.plan.progs.length ? ["Real programs to open with a parent:", ...S.prof.plan.progs.map(x => `- ${x.p.name} at ${x.u.name || x.u.short}: ${x.p.url || x.u.url || "see the official page"}`)] : []), ""] : []), honest()].join("\n");
}
async function copyProfile() {
  if (!S.prof || !S.prof.text) return toast("The profile is still being written.");
  const txt = profileText();
  try { await navigator.clipboard.writeText(txt); toast("Profile copied."); }
  catch (e) {
    const ta = h("textarea", { class: "sr", readonly: "" }); ta.value = txt; document.body.append(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
    ta.remove(); toast(ok ? "Profile copied." : "Copying is blocked here. You can select the text on the page instead.");
  }
}
/* ----- v6 depth: the printed report and the UAE at a glance ----- */
function depthReport() {
  const TD = window.TryDepth; if (!TD || !S.prof) return null;
  const sc = S.prof.sc, t = S.prof.text, TL = window.TryLearn, st = TL && TL.state();
  const majors = [...sc.list].sort((a, b) => b.spark - a.spark).map(r => { const c = majorOf(r.id); return { id: c ? c.id : r.id, name: ROOM[r.id].major, spark: r.spark, skill: r.skillOk ? r.skill : null, missions: r.missions, missionsN: r.missionsN, energy: ENERGY[r.energy - 1], quad: r.skillOk ? r.quad : null }; }); // null: no mission done yet, so no skill score
  const learned = [];
  if (st && st.missions) for (const x of st.results) { const M = window.TRY_LEARN && window.TRY_LEARN[x.major] && window.TRY_LEARN[x.major].missions.find(m => m.id === x.mission); if (!M) continue;
    let e = learned.find(l => l.major === x.name); if (!e) learned.push(e = { major: x.name, ideas: [] }); for (const d of M.ideas) if (!e.ideas.includes(d.t)) e.ideas.push(d.t); }
  const ids = majors.map(m => m.id), progs = uaePrograms(ids), rows = TD.compareRows(depthRows(progs));
  return TD.report({ majors, skills: st && st.missions ? st.skills.map(s => ({ n: s.n, v: s.v })) : [], learned, plan: S.prof.plan && S.prof.plan.weeks.length ? S.prof.plan : null,
    rows, ask: depthAsk(ids), parents: t ? t.for_parents : "", note: UAE_NOTE(uaeDate()), credits: [`${BRAND}: ${TAGLINE}`, "Map and campus layouts: © OpenStreetMap contributors, openstreetmap.org/copyright.", "Fictional students. Nothing is sold. This page stores nothing: closing the tab deletes everything.", honest()] });
}
function printReport() {
  if (!S.prof || !S.prof.text) return toast("The profile is still being written.");
  if (!depthReport()) return toast("The report could not be made here.");
  document.documentElement.classList.add("dp-printing");
  logRow("Guide", "made the printed report", { why: "The student pressed Print my report. Built by code from this session." });
  try { window.print(); } catch (_) { toast("Printing is blocked here. Use your browser's print menu."); }
}
function glanceOpen() {
  const el = $("#dGlanceBody"), TD = window.TryDepth; if (!el || !TD || !$("#dGlance").open) return;
  const names = Object.fromEntries(Object.values(MAJ).map(m => [m.id, m.name]));
  // the mini map draws the real coast from uae/country.js (the 3D map loads it too; without the map it loads here, once)
  if (window.TRY_UAE && window.TRY_UAE_COUNTRY === undefined && UAE_FILES && UAE_FILES.data && !UL.country) {
    UL.country = true;
    const redraw = () => { if ($("#dGlance").open && window.TRY_UAE_COUNTRY) safe(() => TD.glance(el, { names, note: "" })); };
    if (UL.want && !UL.failed) { let n = 0; const iv = setInterval(() => { if (window.TRY_UAE_COUNTRY !== undefined || ++n > 80) { clearInterval(iv); if (window.TRY_UAE_COUNTRY) redraw(); else uaeScript(new URL("country.js?v=10", UAE_FILES.data).href).then(redraw); } }, 250); } // the 3D map brings it
    else uaeScript(new URL("country.js?v=10", UAE_FILES.data).href).then(redraw);
  }
  if (TD.glance(el, { names, note: "" })) { if (window.TRY_UAE && !UL.glFacts) { UL.glFacts = true; factsReady().then(T => { if (T && $("#dGlance").open) TD.glance(el, { names, note: "" }); }); } return; } // the independent-project line is on the screen once already
  let n = 0; const iv = setInterval(() => { n++; if (window.TRY_UAE || n > 60 || !$("#dGlance").open) { clearInterval(iv); if (window.TRY_UAE) safe(glanceOpen); } }, 500);
}
function glanceLight(ids, label) { // a bar on the home page lights the map: open the UAE view when it can show
  if (!uaeOk()) return toast("The 3D map is not available here. The bars still show the numbers.");
  if (CV.mode !== "uae") setView("uae");
  let n = 0; const go = () => { if (UV.on && window.TryUAE && typeof window.TryUAE.highlight === "function") { safe(() => window.TryUAE.highlight({ tryIds: ids, label })); $("#hero").scrollIntoView({ block: "start", behavior: reduced() ? "auto" : "smooth" }); toast(`${label}: lit up on the map.`); } else if (++n < 40) setTimeout(go, 250); };
  go();
}

/* ===== Watch Noor: the replay engine drives the same stations, tools and profile code ===== */
async function startWatch() {
  setup("watch", ROOMS.map(r => r.id)); S.flow = "labs"; btsTemp();
  const tok = S.token;
  if (CV.mode === "3d" && window.TryCampus) { // Noor walks through the campus first
    if ($("#home").hidden) show("home");
    $("#fpanel").hidden = true; $("#cbody").classList.remove("open"); CV.fac = null; window.scrollTo(0, 0);
    if (window.TryCampus.mounted()) { toast("Noor walks through the campus first."); await window.TryCampus.tour(2800 / RP.speed); if (tok !== S.token) return; }
  }
  enterRoom(0);
  // the old agent-chat steps (the Dalil chat and the Observer, both cut) are left out of the queue, so no step of the replay
  // is a dead one: every step does something on screen, and "Next step" never lands on nothing
  RP.q = S.rooms.flatMap(id => NOOR[id].steps).filter(st => st[0] !== "dq" && st[0] !== "obs"); RP.i = 0; RP.on = true;
  rpButtons(); rpSchedule(1400);
}
function rpSchedule(ms) { clearTimeout(RP.t); if (RP.on && RP.i < RP.q.length) RP.t = setTimeout(() => rpStep().catch(oops), ms / RP.speed); }
async function rpStep() {
  if (RP.busy || RP.i >= RP.q.length || !watching()) return;
  const tok = S.token, step = RP.q[RP.i++];
  RP.busy = true;
  let wait = 1200;
  try { wait = await rpDo(step, tok); } finally { if (tok === S.token) Object.assign(RP, { busy: false, skip: false, manual: false }); }
  if (tok !== S.token) return;
  if (RP.i >= RP.q.length) RP.on = false;
  rpButtons(); rpSchedule(wait);
}
function rpHit(el) {
  if (!el) return;
  el.classList.remove("rp-hl"); void el.offsetWidth; el.classList.add("rp-hl");
  setTimeout(() => el.classList.remove("rp-hl"), 900 / RP.speed);
}
async function rpWait(ms) { // honours pause, speed and Next step; counts real time, so a throttled background tab keeps pace
  const tok = S.token; let left = ms, last = performance.now();
  while (left > 0) {
    if (tok !== S.token || RP.skip || RP.manual) return;
    await sleep(50);
    const now = performance.now(); if (RP.on) left -= Math.min(1000, now - last) * RP.speed; last = now;
  }
}
async function rpSlide(to, tok) {
  const R = S.R, from = R.tool.len, n = reduced() ? 1 : 14;
  for (let i = 1; i <= n; i++) {
    if (tok !== S.token) return;
    if (RP.skip || RP.manual) break;
    ENG.preview(R, from + (to - from) * i / n);
    await rpWait(60);
  }
  ENG.preview(R, to);
}
const readWait = () => 1000 + ($$("#chat .msg").pop() || { textContent: "" }).textContent.length * 15;
async function rpDo([type, a, b], tok) {
  const R = S.R, ok = () => tok === S.token;
  switch (type) {
    case "play": {
      if (R.st !== 0) goStation(0, { scroll: true });
      view("#ex"); rpHit($("#xPlay")); await rpWait(500); if (!ok()) return 0;
      exPlay(R, b || 1, a);
      while (ok() && R.ex.playing && !RP.skip && !RP.manual) await sleep(100);
      if (!ok()) return 0;
      if (R.ex.t < a) exSeek(R, a);
      exPause(R); exMeasure(R);
      return 900;
    }
    case "st": { rpHit($(`#stepper .step[data-v="${a}"]`)); await rpWait(450); if (!ok()) return 0; goStation(a, { scroll: true }); return 900; }
    case "sub": { const el = $(`.subchip[data-k="${a}"]`); view(el); rpHit(el); await rpWait(450); if (!ok()) return 0; openSubject(a, "replay"); return 1900; }
    case "dq": return 0; // the old Dalil chat was cut (spec section 9)
    case "t": {
      const el = TOOLS[R.id].target(R, a, b); if (el) { view(el); rpHit(el); }
      await rpWait(a === "len" ? 250 : 450); if (!ok()) return 0;
      if (a === "len") { await rpSlide(b, tok); if (!ok()) return 0; }
      let p; RP.acting = true;
      try { p = toolAct(a, b, "replay"); } finally { RP.acting = false; }
      if (p && typeof p.then === "function") { await p; if (!ok()) return 0; return readWait(); }
      return a === "decide" ? 1200 : 950;
    }
    case "say": {
      view("#composer"); await typeInto($("#msg"), a); if (!ok()) return 0;
      $("#msg").value = ""; await submitAnswer(R, a); return readWait();
    }
    case "obs": return 0; // the Observer agent was cut (spec section 9)
    case "skip": view("#coach"); rpHit($("[data-act=skip]")); await rpWait(400); if (!ok()) return 0; retrySkip(); return 1000;
    case "retry": view("#coach"); rpHit($("[data-act=retry]")); await rpWait(400); if (!ok()) return 0; retryStart(); return 1300;
    case "check": { const el = $("#chk"); view(el); rpHit(el); await rpWait(400); if (!ok()) return 0; await retryCheck(); return 1700; }
    case "energy": { if (R.st !== 3) goStation(3, { scroll: true }); const el = $(`#energy [data-act=energy][data-v="${a}"]`); view(el); rpHit(el); await rpWait(350); if (!ok()) return 0; setEnergy(a); return 900; }
    case "more": { const el = $(`#energy [data-act=more][data-v="${a ? 1 : 0}"]`); rpHit(el); await rpWait(350); if (!ok()) return 0; setMore(a); view("#realday"); return 1500; }
    case "next": view("#nextBtn"); rpHit($("#nextBtn")); await rpWait(600); if (!ok()) return 0; await nextRoom(); return 1200;
  }
  return 1000;
}
async function typeInto(ta, text) {
  const tok = S.token;
  ta.value = "";
  if (reduced()) { ta.value = text; await sleep(500 / RP.speed); return; }
  for (let i = 1; i <= text.length; i++) {
    while (!RP.on && !RP.skip && !RP.manual) { await sleep(120); if (tok !== S.token) return; }
    if (RP.skip || RP.manual) { ta.value = text; break; }
    ta.value = text.slice(0, i); ta.scrollTop = ta.scrollHeight;
    await sleep(24 / RP.speed);
    if (tok !== S.token) return;
  }
  await sleep(250 / RP.speed);
}
function rpButtons() {
  const done = RP.i >= RP.q.length && !RP.busy;
  $("#rpPlay").textContent = RP.on ? "Pause" : done ? "Done" : "Play";
  $("#rpPlay").disabled = done;
  $("#rpSpeed").textContent = `Speed ${RP.speed}x`;
}
function rpToggle() {
  RP.on = !RP.on; rpButtons();
  if (!RP.on) hush();
  if (RP.on && !RP.busy) rpSchedule(300); else if (!RP.on) clearTimeout(RP.t);
}
function rpNext() {
  if (!watching()) return;
  if (RP.busy) { RP.skip = true; return; }
  clearTimeout(RP.t); RP.manual = true; rpStep().catch(oops);
}
function rpSpeed() {
  RP.speed = RP.speed === 1 ? 2 : 1; rpButtons();
  const R = S.R; if (R && R.ex && R.ex.playing) exRender(R, "frame");
}

/* ===== Actions ===== */
function openConsent() {
  if ($("#safety").open) return;
  connect();
  $("#cAgree").checked = false;
  $$("#consent [name=room]").forEach(c => (c.checked = true));
  $("#cLive").textContent = live === "on" || live === "connecting" ? "Live AI runs on your own Claude account. The first time, Claude asks you to allow it."
    : "Live AI is not available on this page, so this runs in offline mode with scripted replies.";
  $("#cQuick").hidden = !wantQuick;
  $("#cRooms").hidden = !!pendingMajor; $("#cMajor").hidden = !pendingMajor;
  if (pendingMajor) $("#cMajor").textContent = `You start with ${ROOM[pendingMajor].major}. After it, you can try as many majors as you like.`;
  consentCheck();
  $("#consent").showModal();
}
function consentCheck() {
  const rooms = pendingMajor ? 1 : $$("#consent [name=room]:checked").length, ok = $("#cAgree").checked;
  $("#cStart").disabled = !(rooms && ok);
  $("#cFb").textContent = !rooms ? "Pick at least one room." : !ok ? "Tick the box above to start." : "";
}
function openTry(quick) {
  if ($("#consent").open) return;
  wantQuick = quick;
  RP.resume = watching() && RP.on; if (RP.resume) rpToggle();
  openConsent();
}
function startTry() { // the first live AI call can only happen inside a click: this one, or a later one
  const pm = pendingMajor, ids = pm ? [pm] : $$("#consent [name=room]:checked").map(c => c.value);
  if (!ids.length || !$("#cAgree").checked) return consentCheck();
  const quick = wantQuick && !pm; wantQuick = false; pendingMajor = null;
  $("#consent").close();
  setup("try", pm ? ids : ROOMS.map(r => r.id).filter(id => ids.includes(id)));
  S.flow = pm ? "campus" : "labs";
  if (quick) enterRoom(0, 2, "quick"); else enterRoom(0);
}
function wipe(msg) { reset(); show("home"); if (msg) toast(msg); }
const ACT = {
  home: () => (S.mode === "try" && S.flow === "campus" ? show("home") : wipe("")), watch: startWatch, // in a campus session the logo goes back to the campus and keeps the stamps
  try: () => { pendingMajor = null; openTry(false); }, quick: () => { pendingMajor = null; openTry(true); },
  cancel: () => { wantQuick = false; pendingMajor = null; $("#consent").close(); },
  about: () => { const d = $("#about"); if (d && !d.open) d.showModal(); }, "about-close": () => { const d = $("#about"); if (d && d.open) d.close(); }, // v7: one sheet for privacy, storage, licences, credits and the minors notes
  major: b => tryMajor(b.dataset.id), "pick-major": b => pickMajor(b.dataset.id), view: b => setView(b.dataset.v), "fp-close": closeFac,
  lit: b => { const k = b.dataset.v, i = CV.lit.indexOf(k); if (i >= 0) CV.lit.splice(i, 1); else CV.lit.push(k); b.setAttribute("aria-pressed", String(i < 0)); applyLight(); },
  door: b => nextRoom({ door: b.dataset.id }), "pf-go": () => nextRoom({ profile: true }), "home-profile": () => showProfile(), campus: () => show("home"),
  start: startTry,
  st: b => goStation(+b.dataset.v, { user: true }),
  "ex-play": () => { const R = S.R; if (!R) return; if (R.ex.playing) exPause(R); else exPlay(R); },
  "ex-dot": b => { const R = S.R; if (R) { exSeek(R, R.ex.starts[+b.dataset.i]); if (!R.ex.playing) $("#xCap").focus(); } },
  "ex-tx": b => { const tx = $("#xTx"); tx.hidden = !tx.hidden; b.setAttribute("aria-expanded", String(!tx.hidden)); b.textContent = tx.hidden ? "Transcript" : "Hide transcript"; },
  sub: b => openSubject(b.dataset.k, "user"), "sub-close": closeSubject,
  explain: b => explain(b.dataset.k),
  read: toggleRead, "dalil-toggle": () => dalilOpen(!$("#dalil").classList.contains("open"), true),
  t: b => toolAct(b.dataset.t, b.dataset.v, "user"), check: retryCheck,
  hint, retry: retryStart, skip: retrySkip,
  energy: b => setEnergy(+b.dataset.v), more: b => setMore(b.dataset.v === "1"), next: () => nextRoom(),
  tab: b => showTab(b.dataset.v), aud: b => { S.aud = b.dataset.v; if (S.prof) renderText(); },
  copy: copyProfile, print: printReport, delete: () => wipe("Deleted. Nothing was stored anywhere."),
  again: () => (watching() ? startWatch() : wipe("")),
  "safe-back": safetyBack, "safe-end": () => { $("#safety").close(); wipe("Session ended. Take care of yourself."); },
  "rp-play": rpToggle, "rp-next": rpNext, "rp-speed": rpSpeed, "rp-restart": startWatch,
  "made-up": () => scoutMadeUp(),
  bts: () => btsSet(document.documentElement.dataset.bts !== "on"), "chat-all": () => chatAll(!$("#chat").classList.contains("full")),
  reason: b => { const R = S.R; if (!R || !R.reasonList[+b.dataset.i]) return; $("#msg").value = R.reasonList[+b.dataset.i]; send(); },
  own: () => { const R = S.R; if (!R) return; R.own = true; composer(); $("#msg").focus(); },
  team: b => teamOpen(b.dataset.v), "team-all": () => teamFilter(null), "team-log": () => teamOpen(null), "guard-test": guardTest,
  "prog-pick": b => progPick(b.dataset.i), "uc-plan": b => { const d = b.closest("details"); if (d) d.open = false; goStation(1, { user: true }); setTimeout(() => { const p = $("#realPlan"); if (p && !p.hidden) view(p); }, 80); },
  "ag-type": b => { AG.type = b.dataset.v; agentsDraw(); }, "ag-clear": () => { AG.emirate = ""; AG.type = ""; agentsDraw(); },
};
const ROOM_ACTS = new Set(["reason", "own", "guard-test", "door", "pf-go", "hint", "retry", "skip", "energy", "more", "next", "st", "ex-play", "ex-dot", "sub", "explain", "t", "check", "prog-pick", "uc-plan"]);
function onClick(e) {
  const b = e.target.closest("[data-act]"); if (!b || b.disabled) return;
  if (b.closest("#unisMount")) return; // v7 nav: the Universities list (unis.js) handles its own data-act buttons
  const act = b.dataset.act;
  if (b.tagName === "A") e.preventDefault();
  if (watching() && ROOM_ACTS.has(act) && !$("#room").hidden) return toast(REPLAY_TOAST);
  if (ACT[act]) safe(() => ACT[act](b));
}
function onKey(e) {
  if (e.key === "Escape" && $("#dalil").classList.contains("open")) { e.preventDefault(); dalilOpen(false, true); return; }
  if (e.key === "Escape" && !$("#fpanel").hidden && $("#fpanel").contains(document.activeElement)) { e.preventDefault(); closeFac(); return; }
  if (e.key === "Escape" && !$("#subCard").hidden && $("#subCard").contains(document.activeElement)) { e.preventDefault(); closeSubject(); }
}

/* ===== Start ===== */
function init() {
  $$("[data-brand]").forEach(e => (e.textContent = BRAND));
  $$("[data-tagline]").forEach(e => (e.textContent = TAGLINE));
  $$("[data-purpose]").forEach(e => (e.textContent = PURPOSE));
  $("#mTitle").textContent = PGL(PROGRAM.length);
  $("#progList").replaceChildren(...PROGRAM.stages.map(st => h("li", {}, h("b", {}, `${st.name}: ${st.title}`), h("span", {}, st.does))));
  $("#progNote").textContent = `This page is a taste of ${PG(0).name} in the ${PROGRAM_ADJ} program.`;
  $("#m2H").textContent = `${PG(1).name} plan`;
  if (PUBLIC_URL) { const p = $("#pubLink"); p.hidden = false; p.replaceChildren("Public page: ", h("a", { href: PUBLIC_URL, target: "_blank", rel: "noopener" }, PUBLIC_URL)); }
  $("#sigs").replaceChildren(...SIGNALS.map(([k]) => h("div", { class: "sig" }, h("dt", {}, k), h("dd", {}, "")))); // label + value pairs
  totals(); noteCount(); teamBuild();
  let bts = "off"; try { bts = sessionStorage.getItem("try.bts") === "on" ? "on" : "off"; } catch (_) { /* storage blocked: student view */ }
  btsSet(bts === "on", false);
  addEventListener("tryspot", e => safe(() => spotPick(e.detail && e.detail.id)));
  addEventListener("tryroom3d", () => safe(() => { if (S.R && !SC.on && !$("#room").hidden) { sceneMount(S.R); sceneStation(S.R, S.R.st); } }));
  addEventListener("trymotion", () => safe(() => { if (SC.on && window.TryRoom3D.setMotion) window.TryRoom3D.setMotion(motionLevel()); }));
  $("#tool").addEventListener("dragstart", e => { const c = e.target.closest && e.target.closest("[data-drag]"); if (c) { e.dataTransfer.setData("text/plain", c.dataset.drag); e.dataTransfer.effectAllowed = "move"; } });
  $("#tool").addEventListener("dragover", e => { if (e.target.closest && e.target.closest("[data-drop]")) e.preventDefault(); });
  $("#tool").addEventListener("drop", e => { const t = e.target.closest && e.target.closest("[data-drop]"), v = e.dataTransfer.getData("text/plain"); if (!t || v === "") return; e.preventDefault(); if (watching()) return; safe(() => toolAct("role", `${v}.${t.dataset.drop}`, "user")); });
  modeChip();
  if (window.TryDepth) Object.assign(window.TryDepth.host, { // v6 depth: the few things depth.js asks of the app
    toast, light: (ids, label) => safe(() => glanceLight(ids, label)),
    onCheck: (id, t) => { const R = S.R; if (R && t && learnId(R) === id) noteSet(R, "check", `Check yourself: ${t.enjoyMe} of ${t.enjoyN} signs to enjoy it are you, ${t.notMe} of ${t.notN} signs it may not suit you.`); },
    openCampus: id => safe(() => openCampusFor(id)),
    room: majorId => { const R = S.R; return R && R.prog && learnId(R) === majorId ? { uniId: R.prog.uniId, program: R.prog.program } : null; }, // the sample week shows the room's own program
  });
  document.addEventListener("tryfacts:campus", e => safe(() => openCampusFor(e.detail && e.detail.uniId))); // compare: "Open the campus"
  const gl = $("#dGlance"); if (gl) { gl.addEventListener("toggle", () => safe(glanceOpen)); if (gl.open) safe(glanceOpen); } // v7: open by default
  addEventListener("beforeprint", () => safe(() => { if (!$("#profile").hidden && S.prof && S.prof.text && depthReport()) document.documentElement.classList.add("dp-printing"); }));
  for (const [k, m] of Object.entries(FLAGSHIP)) ROOM[k].cat = m;
  campusInit();
  // the look: html data-theme ("dark" = Space, "light" = Day) is read first; the device setting counts only when no look is set
  const dm = matchMedia("(prefers-color-scheme: dark)"), redraw = () => safe(() => { if (window.TryCampus && window.TryCampus.mounted()) { window.TryCampus.dispose(); mountCampus(); } if (UV.on) { uaeDispose(); mountUae(); } });
  if (dm.addEventListener) dm.addEventListener("change", () => { if (!document.documentElement.dataset.theme) redraw(); });
  addEventListener("trylook", redraw); // the Look menu (nav.js): the campus and the map re-mount once in the new look
  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKey);
  $("#composer").addEventListener("submit", e => { e.preventDefault(); safe(send); });
  $("#msg").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); safe(send); } });
  $("#xScrub").addEventListener("input", () => safe(exScrub));
  $("#tool").addEventListener("input", e => safe(() => toolInput(e)));
  $("#tool").addEventListener("change", e => safe(() => toolInput(e)));
  $("#consent").addEventListener("change", consentCheck);
  $("#consent").addEventListener("close", () => { wantQuick = false; pendingMajor = null; if (RP.resume && watching() && !RP.on) rpToggle(); RP.resume = false; });
  $("#safety").addEventListener("cancel", e => { e.preventDefault(); safe(safetyBack); });
  const place = () => {
    (PHONE.matches ? $("#nbmBody") : $("#side")).append($("#nb"));
    if (!PHONE.matches) $("#mapYears").after($("#subCard")); // the phone puts the subject card inside a year
  };
  if (PHONE.addEventListener) PHONE.addEventListener("change", place); else PHONE.addListener(place);
  place();
  let raf = 0;
  addEventListener("resize", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => safe(drawChart)); });
  setInterval(() => safe(tick), 500);
  document.addEventListener("visibilitychange", () => { if (document.hidden && S.R && S.mode === "try") safe(() => exPause(S.R)); }); // an unseen explainer is not watched
  connect();
}
/* ===== Dalil hooks (the agent lives in scout.js). Only taps go in: the majors tried with a spark word, and the two filters.
   Nothing typed, no school average, no name. ===== */
const SCOUT = { from: null };
window.TryScoutHost = {
  tries: () => {
    const out = [], add = (id, spark) => { if (id && !out.some(x => x.majorId === id)) out.push({ majorId: id, spark }); };
    const list = S.prof && S.prof.sc ? S.prof.sc.list : null;
    if (list) for (const r of [...list].sort((a, b) => b.spark - a.spark)) add((majorOf(r.id) || {}).id, r.spark >= 60 ? "high" : r.spark >= 35 ? "medium" : "low");
    else for (const id of S.rooms) if (S.res[id]) add((majorOf(id) || {}).id);
    try { const TL = window.TryLearn; for (const x of (TL && TL.state().results) || []) add(x.major); } catch (_) { /* no missions yet */ }
    return out.slice(0, 3);
  },
  filters: () => ({ emirate: AG.emirate || null, type: AG.type || null }),
  showMap: () => { SCOUT.from = !$("#profile").hidden ? "profile" : null; if ($("#home").hidden) show("home"); },
  closed: () => { if (SCOUT.from === "profile" && S.prof) show("profile"); SCOUT.from = null; },
  openCampus: (id, x) => openCampusFor(id, x || {}),
  log: (agent, what, o) => logRow(agent, what, o || {}),
  work: (agent, d) => teamWork(agent, d, false),
  check: ok => teamCheck(!ok),
  motion: () => motionLevel(),
  // live: the "claude" transport reuses ai() / aiJSON() (timeout, Agent log row with seconds and tokens, Guard scrub)
  live: () => live,
  // a stand-in model (a probe's) marks itself; a real Claude page never sets this, so its runs say "Claude chose"
  practice: () => !!(window.claude && window.claude.practice === true),
  ai: (what, prompt, o) => aiJSON("Dalil", what, prompt, "default", guardOut, { timeout: o && o.timeout, why: o && o.why }),
};
ACT.scout = () => { if (window.TryScout) window.TryScout.open({}); };
ACT["dalil-go"] = () => { const H = window.TryScoutHost, t = H ? H.tries() : []; if (!window.TryScout) return toast("Dalil did not load here. Please refresh."); if (t.length && !watching()) window.TryScout.open({ start: true }); else scoutMadeUp(); };
function dalilGo() { // the floating "Let Dalil pick" button: on the landing, and in a room once a major or a mission was tried
  const b = $("#dalilGo"); if (!b) return;
  const t = safe(() => window.TryScoutHost.tries(), []) || [], home = !$("#home").hidden, room = !$("#room").hidden;
  // one way into Dalil per screen: Mission control and the map have their own card and the nav link, so the floating button is for rooms only
  const on = !!window.TryScout && !watching() && !home && room && t.length > 0;
  b.hidden = !on; if (!on) return;
  const mine = t.length > 0, k = mine ? "mine" : "madeup";
  if (b.dataset.k !== k) { b.dataset.k = k; b.replaceChildren(h("span", { class: "davatar", "aria-hidden": "true" }, "D"), h("span", {}, mine ? "Let Dalil pick 3 programs for me" : "Let Dalil pick 3 programs", h("small", {}, mine ? "From the majors you tried" : "For a made-up student who liked Nursing"))); }
}
// "Run Dalil on a made-up student": the real agent, on a fictional student who liked Nursing and Biology (replaces the old autopilot)
const MADE_UP = [{ majorId: "nursing", spark: "high" }, { majorId: "biology", spark: "medium" }];
function scoutMadeUp() { if (!window.TryScout) return toast("Dalil did not load here. Please refresh."); window.TryScout.open({ tries: MADE_UP, madeUp: true, start: true }); }
/* v7 nav: what nav.js may call. Only existing functions, no new behaviour. */
window.TryApp = {
  show: id => show(id), setView: m => setView(m), openFac: (id, focus) => openFac(id, "pick", focus), closeFac: () => closeFac(), pickMajor: id => pickMajor(id), tryMajor: id => tryMajor(id),
  tryAt: (tryId, uniId, progName) => { const u = uniId && window.TRY_UAE && (window.TRY_UAE.unis || []).find(x => x.id === uniId); let p = null; if (u) for (const c of u.colleges || []) for (const x of c.programs || []) if (!p && x.tryId === tryId && (!progName || x.name === progName)) p = x; if (!u || !p) return tryMajor(tryId); uaeTry({ tryId, uni: u, program: p, exact: p.exact !== false }); },
  openCampus: id => openCampusFor(id), profile: () => { if (!Object.keys(S.res).length) return false; showProfile(); return true; }, dalil: () => ACT["dalil-go"](), home: () => ACT.home(),
  toast: t => toast(t), isDark: () => isDark(), uaeOk: () => uaeOk(), data: () => { safe(uaeStart); return !!window.TRY_UAE; }, dataUrl: () => (UAE_FILES && UAE_FILES.data) || null,
  mapTo: o => { o = o || {}; if ($("#home").hidden) show("home"); if (CV.mode !== "uae") { if (o.uni || o.emirate) UL.where = { uni: o.uni || null, emirate: o.emirate || null }; setView("uae"); } else if (UV.on && window.TryUAE) { const U = window.TryUAE; if (o.uni && U.focus) safe(() => U.focus(o.uni)); else if (o.emirate && U.emirate) safe(() => U.emirate(o.emirate)); else if (o.home && U.home) safe(() => U.home()); } return uaeOk() || (UL.want && !UL.failed); },
  state: () => { const R = S.R, m = R ? majorOf(R.id) : null; return { view: ["home", "room", "profile", "unis"].find(v => $("#" + v) && !$("#" + v).hidden) || "home", mode: CV.mode, fac: CV.fac, room: R ? { id: R.id, major: (m && m.id) || null, name: R.room.major, faculty: (m && m.faculty) || null } : null, stamped: Object.keys(S.res).length, watching: watching() }; },
  majors: () => Object.values(MAJ).map(m => ({ id: m.id, name: m.name, faculty: m.faculty, oneLine: m.oneLine || "" })), faculties: () => CAT.faculties.map(f => ({ id: f.id, name: f.name, color: f.color, n: (BY_FAC[f.id] || []).length })),
  facultyOf: tryId => { const m = MAJ[tryId], f = m && FAC[m.faculty]; return f ? { id: f.id, name: f.name, color: f.color } : null; },
};
try { init(); } catch (err) { console.warn("Tryversity could not start:", err); const f = document.getElementById("fatal"); if (f) f.hidden = false; }
setTimeout(() => safe(missionResume), 0);
})();
