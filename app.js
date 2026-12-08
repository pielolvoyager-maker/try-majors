/* Tryversity v2: a judge-facing prototype. Plain JS, no build step, no libraries, and it stores nothing.
   content.js holds the words, the maps, the explainer art and Noor's replay. This file is the engine. */
(() => {
"use strict";

/* ===== Name, links and prices (change them here) ===== */
const BRAND = "Tryversity", TAGLINE = "Try university before you choose it.";
const LIVE_URL = "https://claude.ai/artifact/CnYAcXCrTPGevKesu4yJw7";   // the private Claude link with the live AI team; practice mode links to it when set
const PUBLIC_URL = "https://pielolvoyager-maker.github.io/try-majors/"; // the public page; the footer links to it when set
const PRICE_IN = 4, PRICE_OUT = 20; // USD per million tokens: Claude Opus 5.5 list price (claude-api reference, cached 3 Nov 2026)

/* ===== Content ===== */
const C = window.TRYVERSITY_CONTENT;
if (!C || !Array.isArray(C.ROOMS)) { const f = document.getElementById("fatal"); if (f) f.hidden = false; console.warn("Tryversity: content.js did not load."); return; }
const { ROOMS, NOOR, ARCH, ART, FOOT } = C;
const ROOM = Object.fromEntries(ROOMS.map(r => [r.id, r]));
const ENERGY = ["Drained", "Meh", "Okay", "Good", "Fired up"];
const DIMS = { A: "Creating (Artistic)", R: "Building (Realistic)", I: "Figuring out (Investigative)", E: "Leading and selling (Enterprising)", S: "Helping people (Social)" };
const ARIES = "ARIES";
const SIDE = { A: "creative", R: "hands-on building", I: "problem-solving", E: "leading", S: "people-helping" };
const STUDY = {
  A: "Start a sketchbook: one idea, object or building a week.",
  R: "Keep maths and physics strong: building things needs both.",
  I: "Keep science and maths strong, and dig into one real question a week.",
  E: "Join a club project and lead one small part of it.",
  S: "Volunteer a few hours a month helping people.",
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
  "Go deeper": "Strong skill and a real spark. Worth a deeper look in Month 2.",
  "Love it, keep learning": "A real spark, and the skill is still growing. Keep learning, it's worth it.",
  "A skill, not a spark": "Strong skill, low spark. Worth knowing, not a failure.",
  "Not for now": "Not a match right now. That's useful to know too.",
};
const HONEST = "A first read from short tasks, not a test result. Month 2 checks it with longer projects.";
const SAFE_LINE = "Let's keep going with the case.";
const SCHOOL = [["Design", 8], ["Engineering", 6], ["Business", 5], ["Medicine", 3], ["Law", 2]];
const words = s => (String(s).match(/[\p{L}\p{N}]+(?:['’.,-][\p{L}\p{N}]+)*/gu) || []).length;
const NOOR_PROFILE = { ...C.NOOR_PROFILE, honest_note: HONEST };
const STATIONS = ["Meet the major", "The map", "Try the work", "Real life"];
const PRACTICE_DALIL = "In practice mode I can answer the three suggested questions and explain any underlined word or subject. With the live AI team, you can ask me anything about this major.";
const SAFE_DALIL = "I leave out things I can't check, like pay, statistics, rankings or links. Ask me about the subjects, the path or what the work is really like.";
const AFTER_RETRY = ["Retry done. Real life is next: what a day in this job is really like.", "Go to station 4."];
const REPLAY_TOAST = "This is a replay. To play yourself, use Try it yourself.";
const DONE_TOAST = "This task is done. Try the retry, or go on to station 4.";
const REACT_GAP = 7000, REACT_MAX = 8; // live Mentor reactions: at most one every 7 seconds, 8 per room, one call at a time
const PITCH = /who|teen|student|young|customer|audience|kids|school/i;

/* Live prompts: the common rules start every prompt. */
const RULES = `You are part of ${BRAND}, a program where high-school students try university majors through short, real tasks. This is a demo and the student is playing a made-up character. Rules: plain, warm words for a 15 to 18 year old. Reply in the language the student writes in (English or Arabic). At most 70 words. One question at a time. Never ask for or repeat personal details (real name, school, city, phone, social media, photos). You are an AI playing a role, and you say so if asked. No grades, scores or labels about the student's ability or personality. No stereotypes about gender, nationality or background. The case is a simulation, never real medical, legal or money advice for the student's own life. If the student mentions self-harm, abuse or feeling unsafe, reply with only the word SAFETY.`;
const DALIL_RULES = `ROLE: GUIDE (Dalil). You are Dalil, the friendly AI guide of ${BRAND}. Never give pay, salary, statistic, percentage or ranking numbers. Never name a university or a company. Never write links. Never promise jobs, pay or admission. When something differs between universities or countries, say that it varies by university.`;

/* ===== State and helpers ===== */
let sample = null, live = "off", wantQuick = false; // live: connecting | on | off | denied
const S = { mode: null, rooms: [], ri: -1, R: null, res: {}, log: [], aud: "student", token: 0, ctls: new Set(), prof: null, read: false, memo: {} };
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
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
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
  clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 3800);
}
function oops(err) { if (err && err.stale) return; console.warn("Tryversity:", err); toast("Something went wrong there. Please try again."); }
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
  chip.textContent = { connecting: "Live AI: connecting", on: "Live AI: on", off: "Practice mode: no AI", denied: "Practice mode: AI not allowed" }[st];
  chip.classList.toggle("on", st === "on");
  $("#trySub").textContent = st === "on" || st === "connecting" ? "Live AI on Claude" : "Practice mode here: scripted replies";
  practiceLines();
}
function practiceLines() {
  const off = live === "off" || live === "denied";
  $$(".practice-line").forEach(p => {
    p.hidden = !off || (!!p.closest("#room") && S.mode !== "try");
    p.replaceChildren("Practice mode: scripted replies, no AI. For the live AI team, ",
      LIVE_URL ? h("a", { href: LIVE_URL, target: "_blank", rel: "noopener" }, "open the Claude link") : "open the Claude link", ".");
  });
}
// One AI call: times it, estimates tokens (chars / 4) and logs failures. The caller logs success after the Guard check.
async function ai(agent, what, input, o = {}) {
  const tok = S.token, ctl = new AbortController(), t0 = performance.now();
  S.ctls.add(ctl);
  let tin = Math.ceil((typeof input === "string" ? input.length : input.reduce((n, m) => n + m.content.length, 0)) / 4), out, txt;
  const opts = { modelTier: o.tier || "default", signal: ctl.signal };
  if (o.cache === false) opts.cache = false;
  try {
    if (!o.json) { const r = await sample(input, { ...opts, onText: o.onText }); out = txt = String((r && r.text) || ""); }
    else {
      try {
        out = await sample.json(input, opts);
        if (!out || typeof out !== "object") throw new SyntaxError("not a JSON object");
        txt = JSON.stringify(out);
      } catch (e) { // fall back: plain call, then parse the first {...} block ourselves
        if (ctl.signal.aborted || (e && (e.code === "not_granted" || e.code === "rate_limited"))) throw e;
        const r = await sample(input, opts); txt = String((r && r.text) || ""); tin *= 2;
        out = JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1)); what += ", read from text";
      }
    }
    if (tok !== S.token) throw { stale: true };
    return { out, m: { what, secs: (performance.now() - t0) / 1000, tin, tout: Math.ceil(txt.length / 4) } };
  } catch (e) {
    if (tok === S.token && !ctl.signal.aborted && !(e && e.stale)) {
      const code = e && e.code, why = code === "rate_limited" ? "busy" : code === "not_granted" ? "not allowed" : e instanceof SyntaxError ? "not valid JSON" : "error";
      logRow(agent, `${what}: no reply (${why})`, { kind: "error", secs: (performance.now() - t0) / 1000 });
      if (code === "not_granted") { setLive("denied"); toast("Live AI was not allowed, so this continues in practice mode."); }
    }
    throw e || new Error("AI call failed");
  } finally { S.ctls.delete(ctl); }
}
async function aiJSON(agent, what, prompt, tier, guard = guardOut) {
  const { out, m } = await ai(agent, what, prompt, { json: true, tier });
  const hits = [], clean = scrub(out, hits, guard);
  logRow(agent, m.what, { ...m, kind: "ai", st: hits.length ? "blocked" : "passed" });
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
      logRow(agent, what, { ...m, kind: "ai", st: "blocked" });
      logRow("Guard", `paused, student may need help (${agent} flagged it)`, { st: "blocked" });
      return { safety: true };
    }
    const bad = o.guard(text);
    logRow(agent, what, { ...m, kind: "ai", st: bad ? "blocked" : "passed" });
    if (bad) { logRow("Guard", `blocked a draft (${bad})`, { st: "blocked" }); return { blocked: bad }; }
    return text ? { text } : { error: true };
  } catch (e) {
    if (tok !== S.token || (e && e.stale)) return { stale: true };
    return e && e.code === "rate_limited" ? { busy: true } : { error: true };
  }
}
const firstMsg = room => `${RULES}\n\nYour role: ${room.persona} Stay in this role for the whole session.\nThe task card the student sees: ${room.task}\nThe student works in an interactive ${room.tool.name}. What they do there reaches you as [Tool actions: ...] lines, oldest first.\n\nStart the session.`;
function mentorInput(R, plan) { // alternating messages that end on a user message, with the turn plan appended
  const out = [];
  for (const m of [{ role: "user", content: firstMsg(R.room) }, ...R.msgs]) {
    const last = out[out.length - 1];
    if (last && last.role === m.role) last.content += "\n\n" + m.content; else out.push({ role: m.role, content: m.content });
  }
  if (out[out.length - 1].role !== "user") out.push({ role: "user", content: "(The student is waiting.)" });
  out[out.length - 1].content += `\n\n[Session note, not from the student: ${plan}]`;
  return out;
}
const transcript = R => R.msgs.map(m => `${m.role === "user" ? "Student" : "Mentor"}: ${m.content}`).join("\n");
const caseText = R => `Room: ${R.room.place}, ${R.room.major}. Task: ${R.room.task}\nKey ideas: ${R.room.keys}`;
const measuresText = R => TOOLS[R.id].measures(R).map(([k, v]) => `${k}: ${v}`).join("; ");
const observerPrompt = R => `${RULES}\n\nROLE: OBSERVER. You study how the student worked in one room and write notes the student will read. They see everything you write, so be kind, specific and honest.\nReturn JSON only: {"quality": 1 to 5 (1 off track, 3 partly, 5 nailed the key ideas), "key_idea": true or false, "notes": [2 or 3 notes, max 18 words each, second person, each citing something they actually did], "spark_hint": "one short sentence"}\n\n${caseText(R)}\nMeasured signals (from code): time in room ${fmt(R.secs)}, explainer watched ${pct(exShare(R))}, subjects opened on the map ${R.subs.size}, tool actions ${R.acts}, words written ${R.words}, questions asked ${R.qs}, key ideas reached by the code check ${R.k1 + R.k2} of 2, hints asked ${R.hints}.\nMeasured in the ${R.room.tool.name}: ${measuresText(R)}.\nThe student's actions in the ${R.room.tool.name}, oldest first:\n${R.evAll.join("\n") || "none"}\nTranscript:\n${transcript(R)}`;
const coachPrompt = R => `${RULES}\n\nROLE: COACH. You give one tip on the key idea. The retry task is fixed by the program.\nReturn JSON only: {"tip": "max 25 words"}\n\n${caseText(R)}\nMeasured in the ${R.room.tool.name}: ${measuresText(R)}.\nTranscript:\n${transcript(R)}`;
const checkPrompt = (R, v) => `${RULES}\n\nROLE: COACH_CHECK. You give kind feedback on a short retry. Code already checked it.\nReturn JSON only: {"ok": true or false, "feedback": "max 25 words, agreeing with the code's verdict"}\n\n${caseText(R)}\nRetry task: ${R.room.coach.retry}\nWhat the student did (from code): ${v.summary}\nThe code's verdict: ${v.ok ? "correct" : "not yet"}. Hint for feedback: ${v.fb}`;
const retryWord = t => (!t ? "not offered" : t.taken ? (t.ok ? "taken, correct" : "taken") : "skipped");
function guidePrompt(sc) {
  const rooms = sc.list.map(r => {
    const room = ROOM[r.id], notes = r.notes.filter(n => n.kind !== "Measured").map(n => n.text).join(" | ") || "none";
    return `- ${room.major} (${room.place}): Skill ${r.skill}, Spark ${r.spark}, quadrant "${r.quad}". Signals: time ${fmt(r.secs)}, explainer watched ${pct(r.ex)}, subjects opened ${r.subs.length} of ${r.subsN}, tool actions ${r.acts}, words ${r.words}, questions ${r.qs}, key ideas ${r.k} of 2, energy "${ENERGY[r.energy - 1]}", wanted more: ${r.more ? "yes" : "no"}, retry: ${retryWord(r.retry)}. Observer notes: ${notes}`;
  }).join("\n");
  return `${RULES}\n\nROLE: GUIDE. You write the student's profile from the evidence below, for the student and for their parents. Choose from or refine these candidate majors (picked by the code): ${sc.cands.join(", ")}. Use only the evidence given. Never label the student: describe what they did. No pay figures, statistics, university names or links. The 70-word limit applies to each text field, not the whole answer.\nReturn JSON only: {"headline": "one sentence", "top_fit": {"major": "...", "why": ["3 bullets, each citing evidence"]}, "also_consider": ["2 lines: a major, then a short reason"], "per_room": [{"room": "major name", "line": "one sentence"}], "for_parents": "one calm, evidence-based paragraph", "month2": ["2 deep dives"], "study_now": ["3 short items"], "honest_note": "one sentence"}\n\nRooms (${sc.list.length}):\n${rooms}\nInterest shape (0 to 100, relative): ${Object.keys(DIMS).map(k => `${DIMS[k]} ${sc.shape[k]}`).join(", ")}`;
}
function mapFacts(room) {
  const m = room.map, p = s => plain(s, room);
  return `${room.major}: ${p(m.span)} At school: ${m.school.map(p).join(", ")}. ${m.years.map(y => `${y.label} (${p(y.name)}): ${y.subs.map(k => room.subjects[k].name).join(", ")}`).join(". ")}. After graduation: ${m.after.map(p).join("; ")}. Careers: ${m.careers.join(", ")}.${m.neighbor ? ` Next door: ${ARCH.name}, ${ARCH.years.toLowerCase()}, with ${ARCH.subs.join(", ")}.` : ""} ${TYPICAL_NOTE}`;
}
const TYPICAL_NOTE = "A typical program. Names and years vary by university.";
const explainPrompt = (R, name, base) => `${RULES}\n\n${DALIL_RULES}\nTASK: DALIL_EXPLAIN. Explain "${name}" to a 15 to 18 year old in at most 60 words, in plain words, with one everyday example. Stay close to these facts: ${base}\nContext, the major they are exploring: ${mapFacts(R.room)}`;
const askPrompt = (R, q) => `${RULES}\n\n${DALIL_RULES}\nTASK: DALIL_ASK. Answer the student's question about ${R.room.major} honestly and simply. The word limit for this answer is 80 words. Use these facts and plain knowledge of what the work is like; when it depends on the university or the country, say so. If the question is not about studying or working in this field, steer back to the major in one friendly sentence.\nFacts: ${mapFacts(R.room)}\nThe student's question: """${q}"""`;

/* ===== Agent log ===== */
function logRow(agent, what, o = {}) {
  const kind = o.kind || (agent === "Guard" ? "guard" : watching() ? "replay" : "practice");
  const r = { time: clock(), agent, what, kind, secs: o.secs || 0, tin: o.tin || 0, tout: o.tout || 0, st: o.st || "passed" };
  r.cents = kind === "ai" ? (r.tin * PRICE_IN + r.tout * PRICE_OUT) / 1e4 : 0;
  S.log.push(r);
  const meta = kind === "ai" ? `${r.secs.toFixed(1)} s · ~${r.tin} in / ${r.tout} out tokens · ~${r.cents.toFixed(2)}¢`
    : kind === "error" ? `${r.secs.toFixed(1)} s · nothing shown` : kind === "guard" ? "code check, no AI call"
    : kind === "memo" ? "shown again, no AI call" : kind === "replay" ? "replay, no AI call" : "practice script, no AI call";
  const cls = "agent a-" + agent.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");
  $$(".logbox .rows").forEach(list => { // one row per log box (room and profile), each with its own nodes
    const st = kind === "error" ? null : h("span", { class: "st-" + r.st }, kind === "guard" ? r.st : `Guard: ${r.st}`);
    list.append(h("li", { class: "lrow" }, h("div", { class: "l1" }, h("time", {}, r.time), " ", h("span", { class: cls }, agent), " ", h("span", {}, what)),
      h("div", { class: "l2" }, meta, st ? " · " : "", st)));
  });
  const p = $("#pLog"); if (p) p.scrollTop = p.scrollHeight;
  totals();
}
function totals() {
  const calls = S.log.filter(r => r.kind === "ai"), tok = calls.reduce((n, r) => n + r.tin + r.tout, 0), c = calls.reduce((n, r) => n + r.cents, 0);
  const txt = watching() ? "0 AI calls: this replay is scripted, so it costs nothing."
    : S.mode === "try" && !calls.length && !isLive() ? "0 AI calls: practice mode is scripted, so it costs nothing."
    : `${plural(calls.length, "AI call")} · ~${tok.toLocaleString("en-US")} tokens · ~${c.toFixed(2)} US cents (estimate at Opus 5.5 list price; about 40 times less on Haiku 5.5)`;
  $$(".logbox .totals").forEach(p => (p.textContent = txt));
  $("#logN").textContent = `(${S.log.length})`;
}

/* ===== Notebook ===== */
const SIGNALS = [
  ["Time in room", R => fmt(R.secs)], ["Explainer watched", R => (R.ex && R.ex.started ? pct(exShare(R)) : "Not yet")],
  ["Subjects opened", R => `${R.subs.size} of ${Object.keys(R.room.subjects).length}`], ["Tool actions", R => R.acts],
  ["Key ideas", R => `${R.k1 + R.k2} of 2`], ["Words written", R => R.words], ["Questions asked", R => R.qs],
  ["Energy", R => (R.energy ? ENERGY[R.energy - 1] : "Not yet")], ["Wanted more", R => (R.more == null ? "Not yet" : R.more ? "Yes" : "No")],
  ["Retry", R => (!R.retry ? (R.retryOn ? "In progress" : "Not yet") : !R.retry.taken ? "Skipped" : R.retry.ok ? "Correct" : "Taken")],
];
function signals() {
  const R = S.R; if (!R) return;
  $$("#sigs dd").forEach((dd, i) => { const v = String(SIGNALS[i][1](R)); if (dd.textContent !== v) dd.textContent = v; });
  $("#timer").textContent = fmt(R.secs);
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
function show(id) { hush(); for (const v of ["home", "room", "profile"]) $("#" + v).hidden = v !== id; window.scrollTo(0, 0); }
function reset() {
  S.token++; S.ctls.forEach(c => { try { c.abort(); } catch (_) { /* already done */ } }); S.ctls.clear();
  if (S.R) stopRoom(S.R);
  clearTimeout(RP.t); Object.assign(RP, { q: [], i: 0, on: false, busy: false, skip: false, manual: false, acting: false, dalil: false });
  Object.assign(S, { mode: null, rooms: [], ri: -1, R: null, res: {}, log: [], prof: null, aud: "student", memo: {} });
  hush();
  $("#chat").replaceChildren(); $("#notes").replaceChildren(); $("#earlierList").replaceChildren(); $("#earlier").hidden = true;
  $("#dalilLog").replaceChildren();
  $$(".logbox .rows").forEach(l => l.replaceChildren());
  $("#msg").value = ""; $("#dq").value = ""; $("#nbm").open = false;
  if ($("#safety").open) $("#safety").close();
  totals(); noteCount(); stamps(); showTab("nb");
}
function stopRoom(R) { if (R.ex) exStop(R.ex); clearTimeout(R.reactT); R.reactT = 0; }
function setup(mode, ids) {
  reset(); S.mode = mode; S.rooms = ids;
  $("#replaybar").hidden = mode !== "watch";
  $("#msg").readOnly = mode === "watch"; $("#dq").readOnly = mode === "watch";
  practiceLines(); totals();
}
function stamps() {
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
    retry: null, retryOn: false, coach: null, obs: null, obsP: null, rate: watching() ? NOOR[room.id].secs / NOOR[room.id].replay : 0,
    st: -1, opened: false, mid: false, t3: null, tFinal: null, subs: new Set(), ex: null, lead: null, dBusy: false,
    evAll: [], events: [], reacted: new Set(), reactN: 0, lastReact: 0, reacting: null, reactT: 0, tool: null, T0: null };
  $("#room").dataset.ink = room.id;
  $("#roomStep").textContent = `Room ${i + 1} of ${S.rooms.length}`;
  $("#roomName").textContent = `${room.place}, ${room.major}`;
  if (i > 0) { // earlier rooms fold away so this room's notes sit right under the signals
    $("#earlierList").append(...$("#notes").childNodes);
    const n = Object.values(S.res).reduce((a, r) => a + r.notes.length, 0);
    $("#earlier").hidden = false; $("#earlierSum").textContent = `Earlier rooms (${plural(n, "note")})`;
  }
  $("#notes").replaceChildren(h("li", { class: "nhead" }, `${room.place}, ${room.major}`));
  $("#pNb").scrollTop = 0;
  buildExplainer(R); buildMap(R); buildWork(R); buildReal(R, i === S.rooms.length - 1); dalilReset(R);
  stamps(); signals(); noteCount(); setBusy(false);
  show("room");
  goStation(st, { lead });
}

/* ===== Stations ===== */
function goStation(i, o = {}) {
  const R = S.R; if (!R || i < 0 || i > 3) return;
  hush();
  if (i !== 0) exPause(R);
  R.st = i;
  $$("#room .station").forEach((s, j) => (s.hidden = j !== i));
  $$("#stepper .step").forEach((b, j) => (j === i ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
  if (i === 2) { if (R.t3 == null) R.t3 = R.secs; openMentor(R); }
  if (i === 3) energyGate(R);
  composer(); chips(); stationMarks(); dalilLead(R, o.lead);
  if (RP.dalil && PHONE.matches) { dalilOpen(false); RP.dalil = false; }
  if (o.user || o.scroll) $("#stepper").scrollIntoView({ block: "start", behavior: reduced() ? "auto" : "smooth" });
  if (o.user) { const hd = $(`#st${i} .sthead`); if (hd) hd.focus({ preventScroll: true }); }
}
function stationMarks() {
  const R = S.R; if (!R) return;
  const done = [!!R.ex && (R.ex.ended || exShare(R) >= 0.5), R.subs.size >= 3, R.phase === "after", !!R.energy && R.more != null];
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
  $("#exTitle").textContent = E.title;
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
  $("#mapAfter").replaceChildren(...m.after.map(s => h("li", {}, ...rich(s, room))));
  $("#mapCareers").replaceChildren(...m.careers.map(s => h("li", {}, s)));
  $("#neighbor").hidden = !m.neighbor;
  $("#nbYears").textContent = ARCH.years;
  $("#nbSubs").replaceChildren(...ARCH.subs.map(s => h("li", {}, s)));
  mapCount(R);
}
function mapCount(R) { $("#mapCount").textContent = `Explored ${R.subs.size} of ${Object.keys(R.room.subjects).length} subjects`; }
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
  mapCount(R); signals(); stationMarks();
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
  $("#avatar").textContent = room.mentor[2]; $("#mName").textContent = room.mentor[0]; $("#mRole").textContent = room.mentor[1];
  $("#taskText").textContent = room.task;
  $("#chat").replaceChildren();
  $("#msg").value = "";
  $("#after").hidden = true;
  ["#coachTip", "#coachRetry", "#coachFb"].forEach(s => ($(s).textContent = ""));
  coachButtons(false);
  TOOLS[room.id].init(R, 0);
}
function openMentor(R) {
  if (R.opened) return;
  R.opened = true;
  const room = R.room;
  if (isLive()) mentorSay(R, `Open the session in your own words, close to this, in at most 60 words: "${room.open}"`, room.open, "opened the case", { soft: true }).catch(oops);
  else { bubble("mentor", room.open); R.msgs.push({ role: "assistant", content: room.open }); logRow("Mentor", "opened the case"); }
}
function chips() {
  const R = S.R;
  $("#chips").replaceChildren(...(R && R.phase === "task" && !R.final ? [h("button", { type: "button", class: "chipbtn", "data-act": "hint" }, "Give me a hint")] : []));
  setBusy(R ? R.busy : false);
}
function composer() {
  const R = S.R, cfg = R && R.st === 2 && R.phase === "task" && !R.final ? TOOLS[R.id].ready(R) : null;
  $("#composer").hidden = !cfg; $("#composerNote").hidden = !cfg;
  if (!cfg) return;
  $("#msgLab").textContent = cfg.label; $("#send").textContent = cfg.button;
  $("#msg").placeholder = watching() ? "Noor types here in the replay" : cfg.ph;
}
function bubble(who, text, pending) {
  const R = S.R, name = { mentor: R && R.room.mentor[0], coach: "Coach", me: watching() ? "Noor" : "You", guard: "Guard" }[who];
  const el = h("div", { class: `msg ${who}${pending ? " pending" : ""}` }, name ? h("span", { class: "who" }, name) : null, h("p", { class: "txt", dir: "auto" }, text));
  $("#chat").append(el); scrollChat();
  return el;
}
function setBubble(el, text) { el.classList.remove("pending"); $(".txt", el).textContent = text; scrollChat(); }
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
  $("#rdTitle").textContent = `A real day for ${room.day[0]}`;
  $("#rdList").replaceChildren(...room.day[1].map(t => h("li", {}, t)));
  $("#rdPath").textContent = `Path: ${room.day[2]}`;
  const vids = (room.videos || []).filter(v => v && typeof v.url === "string" && /^https:\/\//.test(v.url)); // verified links only, added later
  $("#videos").hidden = !vids.length;
  $("#vidList").replaceChildren(...vids.map(v => h("li", {}, h("a", { href: v.url, target: "_blank", rel: "noopener" }, String(v.title || "Video")), ` · ${v.channel || ""} · ${v.length || ""}`)));
  $$("#energy [aria-pressed]").forEach(b => b.setAttribute("aria-pressed", "false"));
  $("#energyFb").textContent = "";
  const nb = $("#nextBtn"); nb.disabled = false;
  nb.textContent = last ? (watching() ? "See Noor's profile" : "See my profile") : "Next room";
}
function energyGate(R) { const ok = R.phase === "after"; $("#energyGate").hidden = ok; $("#energyBody").hidden = !ok; }

/* ===== Dalil, the guide ===== */
function dalilReset(R) {
  $("#dalilLog").replaceChildren();
  $("#dq").value = "";
  $("#dalilSugg").replaceChildren(...R.room.dalil.asks.map(([q], i) => h("button", { type: "button", class: "chipbtn", "data-act": "dq", "data-i": i }, q)));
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
  const pair = kind === "quick" ? D.quick : R.st === 2 && R.retryOn ? D.retry : R.st === 2 && R.phase === "after" ? (R.retry ? AFTER_RETRY : D.done3) : R.st === 2 && R.mid && D.mid ? D.mid : D.lead[R.st];
  R.lead = pair;
  $("#dStation").textContent = `Station ${R.st + 1} of 4: ${STATIONS[R.st]}`;
  $("#dLead").replaceChildren(...rich(pair[0], R.room));
  $("#dTodo").replaceChildren(...rich(pair[1], R.room));
  $("#dPeek").textContent = plain(pair[0], R.room);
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
function dalilOpen(on) {
  const d = $("#dalil"), b = $("#dToggle"); d.classList.toggle("open", on);
  b.setAttribute("aria-expanded", String(on)); b.textContent = on ? "Close" : "Open";
  if (on) dalilShow();
}
function dalilBusy(b) {
  if (S.R) S.R.dBusy = b;
  $("#dqSend").disabled = b || S.mode !== "try";
  $$("#dalilSugg button").forEach(x => (x.disabled = b));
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
  if (PHONE.matches) dalilOpen(true);
  const tok = S.token, me = dalilItem("me", `Explain: ${name}`), li = dalilItem("dalil", "Thinking…", { pending: true }), memoKey = `${R.id}|${k}`;
  let text = base, row = null;
  dalilBusy(true);
  if (!isLive()) { await sleep(watching() ? 450 / RP.speed : 450); if (tok !== S.token) return; row = [`explained ${name}`, {}]; }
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
function practiceAnswer(R, q) {
  const t = norm(q), low = t.toLowerCase(), hit = R.room.dalil.asks.find(a => a[2].test(t));
  if (hit) return hit[1];
  for (const k in R.room.subjects) { const s = R.room.subjects[k]; if (low.includes(s.name.toLowerCase())) return `${s.what} ${s.ex}`; }
  for (const k in R.room.terms) { const [label, text] = R.room.terms[k]; if (low.includes(label.toLowerCase()) || low.includes(k.toLowerCase())) return text; }
  if (R.room.map.neighbor && /architect/i.test(t)) return ARCH.explain;
  return PRACTICE_DALIL;
}
async function askDalil(q, i) {
  const R = S.R; q = String(q || "").trim(); if (!R || !q) return;
  if (R.dBusy) return toast("Dalil is still answering.");
  const g = guardIn(norm(q));
  if (g === "distress") { $("#dq").value = ""; logRow("Guard", "paused, student may need help", { st: "blocked" }); return openSafety(); }
  if (g === "personal") { logRow("Guard", "blocked your message (personal details)", { st: "blocked" }); dalilItem("guard", "Please don't type real personal details in this demo."); return; }
  if (i < 0) $("#dq").value = "";
  const tok = S.token, me = dalilItem("me", q), li = dalilItem("dalil", "Thinking…", { pending: true }), practice = i >= 0 ? R.room.dalil.asks[i][1] : practiceAnswer(R, q);
  let text = practice;
  dalilBusy(true);
  if (isLive()) {
    const r = await aiText("Guide (Dalil)", "answered a question", askPrompt(R, q), { guard: guardDalil, show: t => ($(".txt", li).textContent = t) });
    if (r.stale) return;
    if (r.safety) { dalilBusy(false); me.remove(); li.remove(); return openSafety(); }
    if (r.busy) { dalilBusy(false); me.remove(); li.remove(); dalilItem("sys", "Busy, try again in a moment."); if (i < 0) $("#dq").value = q; return; }
    text = r.text ? clip(r.text, 700) : r.blocked ? SAFE_DALIL : practice;
  } else {
    await sleep(watching() ? 500 / RP.speed : 500); if (tok !== S.token) return;
    logRow("Guide (Dalil)", "answered a question");
  }
  dalilBusy(false);
  dalilSet(li, text);
  R.qs++; R.dq++; R.dlist.push(`"${clip(q, 70)}"`); dalilNote(R); signals();
  if (i >= 0) { const b = $(`#dalilSugg [data-i="${i}"]`); if (b) b.classList.add("used"); }
}
function askTyped() { if (S.mode !== "try") return toast(REPLAY_TOAST); safe(() => askDalil($("#dq").value, -1)); }

/* ===== The Mentor: opens the case, reacts to tool actions, answers direct turns ===== */
async function mentorSay(R, plan, practice, what, o = {}) {
  const tok = S.token;
  setBusy(true);
  const el = bubble("mentor", "Thinking…", true);
  let text = practice;
  if (!isLive()) {
    await sleep(watching() ? 650 / RP.speed : 600);
    if (tok !== S.token) return null;
    logRow("Mentor", what);
  } else {
    const r = await aiText("Mentor", what, mentorInput(R, plan), { guard: guardOut, cache: false, show: t => { $(".txt", el).textContent = t; scrollChat(); } });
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
// Every tool action: counted, kept for the Observer, and (in the task) a reason for the Mentor to react.
function record(R, label, o = {}) {
  if (!R || R !== S.R) return;
  R.acts++;
  R.evAll.push(`${fmt(R.secs)} ${label}`); if (R.evAll.length > 80) R.evAll.shift();
  signals();
  if (R.retryOn) { if (o.react) scripted(R, o.react, o.line); return; }
  if (R.phase !== "task") return;
  if (isLive()) { R.events.push(label); if (R.events.length > 12) R.events.shift(); if (!o.quiet) liveSchedule(R); }
  else if (o.react) scripted(R, o.react, o.line);
}
function scripted(R, key, line) { // practice and replay: one scripted reaction per kind of action
  const text = line || R.room.tool.react[key];
  if (!text || R.reacted.has(key)) return;
  R.reacted.add(key);
  const tok = S.token;
  const fire = () => {
    if (tok !== S.token || R !== S.R || R.retry || (R.phase === "after" && !R.retryOn)) return; // the task or the retry is over
    if (R.busy) { setTimeout(fire, 500); return; } // never in the middle of another turn
    bubble("mentor", text); R.msgs.push({ role: "assistant", content: text });
    logRow("Mentor", "reacted to an action");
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
  R.reacting = mentorSay(R, plan, null, "reacted to your actions", { quiet: true });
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
  if (g === "distress") { ta.value = ""; logRow("Guard", "paused, student may need help", { st: "blocked" }); return openSafety(); }
  if (g === "personal") { logRow("Guard", "blocked your message (personal details)", { st: "blocked" }); bubble("guard", "Please don't type real personal details in this demo."); return; }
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

/* ===== After the task: Observer, Coach, retry ===== */
function taskDone(R) {
  R.phase = "after";
  clearTimeout(R.reactT); R.reactT = 0; R.events.length = 0;
  addNote(R, "Measured", `Measured in the ${R.room.tool.name}: ${TOOLS[R.id].measures(R).map(([k, v]) => `${k} ${v}`).join(" · ")}.`);
  chips(); composer(); stamps(); stationMarks(); energyGate(R);
  $("#after").hidden = false;
  refocus($("#coachH")); // the answer box is gone, so the Coach is next
  dalilLead(R);
  if (isLive()) liveAfter(R);
  else {
    if (S.mode === "try") practiceObserver(R);
    coachShow(R, R.room.coach.tip, R.room.coach.retry); logRow("Coach", "gave one tip and a retry");
  }
  setTimeout(() => view("#coach"), 250);
}
function practiceObserver(R) {
  [R.k1, R.k2].forEach((hit, i) => addNote(R, "Observer (practice)", R.room.tool.notes[i][hit ? 0 : 1]));
  logRow("Observer", "wrote 2 notes from the practice rules");
}
function liveAfter(R) {
  const tok = S.token, room = R.room, str = v => (typeof v === "string" && v.trim() ? clip(v.trim(), 200) : null);
  coachShow(R, null);
  R.obsP = aiJSON("Observer", "studied the session and wrote notes", observerPrompt(R)).then(o => {
    if (tok !== S.token) return;
    const q = Math.round(Number(o && o.quality)), notes = (Array.isArray(o && o.notes) ? o.notes : []).map(str).filter(Boolean).slice(0, 3);
    R.obs = { quality: q >= 1 && q <= 5 ? q : null };
    notes.forEach(s => addNote(R, "Observer (AI)", s));
    if (str(o && o.spark_hint)) addNote(R, "Observer (AI)", `Spark hint: ${str(o.spark_hint)}`);
    if (!notes.length) practiceObserver(R);
  }).catch(e => { if (tok === S.token && !(e && e.stale)) practiceObserver(R); });
  aiJSON("Coach", "wrote one tip", coachPrompt(R)).then(c => {
    if (tok === S.token) coachShow(R, str(c && c.tip) || room.coach.tip, room.coach.retry);
  }).catch(() => { if (tok === S.token) coachShow(R, room.coach.tip, room.coach.retry); });
}
function coachShow(R, tip, retry) {
  if (R !== S.R) return;
  R.coach = tip ? { tip, retry } : null;
  $("#coachTip").textContent = tip || "The Coach is reading your session…";
  $("#coachRetry").textContent = retry ? `Retry: ${retry}` : "";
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
  } else { await sleep(watching() ? 600 / RP.speed : 500); logRow("Coach", "checked the retry"); }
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
async function nextRoom() {
  const R = S.R; if (!R || R.leaving) return;
  if (R.phase !== "after") { goStation(2, { user: true }); return toast("Finish station 3 first: the task, then the energy check."); }
  if (!R.energy || R.more == null) {
    if (R.st !== 3) goStation(3, { user: true });
    $("#energyFb").textContent = "Pick how it felt and whether you want more, then continue.";
    return view("#energy");
  }
  const tok = S.token, btn = $("#nextBtn");
  R.leaving = true; btn.disabled = true;
  if (R.obsP && !R.obs) {
    btn.textContent = "The Observer is finishing its notes…";
    await Promise.race([R.obsP, sleep(20000)]);
    if (tok !== S.token) return;
  }
  R.done = true; R.retryOn = false; stopRoom(R); hush();
  if (watching()) { R.secs = NOOR[R.id].secs; signals(); }
  const hits = R.k1 + R.k2 + (R.retry && R.retry.ok ? 1 : 0);
  const quality = watching() ? NOOR[R.id].quality : (R.obs && R.obs.quality) || [2, 3, 4, 5][hits];
  S.res[R.id] = { id: R.id, quality, energy: R.energy, more: R.more, qs: R.qs, words: R.words, acts: R.acts, secs: R.secs, k: R.k1 + R.k2, retry: R.retry, notes: R.notes,
    subs: [...R.subs].map(k => R.room.subjects[k].name), subsN: Object.keys(R.room.subjects).length, ex: exShare(R), dq: R.dq };
  window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
  await sleep(reduced() ? 150 : 450);
  if (tok !== S.token) return;
  stamps();
  await sleep(reduced() ? 300 : 900);
  if (tok !== S.token) return;
  if (S.ri < S.rooms.length - 1) enterRoom(S.ri + 1); else showProfile();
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

/* ===== Scoring (code) ===== */
function score(list) {
  const e = r => r.words + r.acts, avg = list.reduce((n, r) => n + e(r), 0) / list.length || 0, dim = { A: 0, R: 0, I: 0, E: 0, S: 0 };
  for (const r of list) {
    r.skill = Math.round((r.quality - 1) / 4 * 100);
    const effort = avg ? Math.min(e(r) / avg, 1.5) / 1.5 : 0;
    r.curio = (Math.min(r.qs, 2) / 2 + Math.min(r.subs.length, 4) / 4 + Math.min(1, r.ex)) / 3;
    r.spark = Math.round(100 * (0.5 * (r.energy - 1) / 4 + 0.2 * (r.more ? 1 : 0) + 0.15 * r.curio + 0.15 * effort));
    r.quad = r.spark >= 60 ? (r.skill >= 60 ? "Go deeper" : "Love it, keep learning") : (r.skill >= 60 ? "A skill, not a spark" : "Not for now");
    const [a, b] = ROOM[r.id].dims;
    dim[a] += r.spark + 0.01; dim[b] += 0.6 * r.spark + 0.006; // the tiny extra keeps visited dimensions ahead of empty ones
  }
  const top = Math.max(...Object.values(dim)), shape = {};
  for (const k in dim) shape[k] = Math.round(dim[k] / top * 100);
  const order = Object.keys(dim).sort((x, y) => dim[y] - dim[x] || ARIES.indexOf(x) - ARIES.indexOf(y));
  const pair = order.slice(0, 2).sort((x, y) => ARIES.indexOf(x) - ARIES.indexOf(y)).join("");
  return { list, shape, top2: order.slice(0, 2), cands: PAIRS[pair] };
}

/* ===== Profile ===== */
function templateProfile(sc) {
  const { list, cands, top2 } = sc, major = cands[0], bySpark = [...list].sort((a, b) => b.spark - a.spark);
  const best = bySpark[0], low = bySpark[bySpark.length - 1], n = list.length;
  const line = r => `In the ${ROOM[r.id].place.toLowerCase()} you rated it "${ENERGY[r.energy - 1]}"${r.more ? " and wanted more" : ""}, reached ${r.k} of 2 key ideas and opened ${plural(r.subs.length, "subject")} on the map${r.qs ? `, with ${plural(r.qs, "question")} asked` : ""}.`;
  return {
    headline: `${major} is a strong place to look next: it joins your ${SIDE[top2[0]]} and ${SIDE[top2[1]]} sides.`,
    top_fit: { major, why: bySpark.map(line) },
    also_consider: cands.slice(1, 3).map(m => `${m}: ${MAJORS[m]}.`),
    per_room: Object.fromEntries(list.map(r => [r.id, QLINE[r.quad]])),
    for_parents: `Your teen tried ${plural(n, "major")} the way students really meet them: a short explainer, the map of subjects year by year, then hands-on work with a mentor. The most energy showed in ${ROOM[best.id].major.toLowerCase()} (rated "${ENERGY[best.energy - 1]}")${n > 1 ? `, the least in ${ROOM[low.id].major.toLowerCase()} (rated "${ENERGY[low.energy - 1]}")` : ""}. These are first impressions from short tasks, not test results. ${major} sits where the strongest interests met. A good next step: ask what they enjoyed most, and let them try the ${major} deep dive in Month 2.`,
    month2: cands.slice(0, 2).map(m => `${m} deep dive: a longer project with a real brief and feedback from someone in the field.`),
    study_now: [STUDY[top2[0]], STUDY[top2[1]], `At university open days, ask to see first-year ${major.toLowerCase()} projects.`],
    honest_note: HONEST,
  };
}
function mergeGuide(o, tpl, sc) { // keep what the Guide wrote; fill any gap from the template
  const str = v => (typeof v === "string" && v.trim() ? clip(v.trim(), 700) : null);
  const arr = (v, n) => (Array.isArray(v) ? v.map(str).filter(Boolean) : []).slice(0, n);
  const pick = (a, b) => (a.length ? a : b);
  o = o && typeof o === "object" ? o : {};
  const fit = o.top_fit && typeof o.top_fit === "object" ? o.top_fit : {}, per = {};
  (Array.isArray(o.per_room) ? o.per_room : []).forEach((p, i) => {
    const name = String((p && p.room) || "").toLowerCase(), line = str(p && p.line);
    const r = sc.list.find(x => name.includes(ROOM[x.id].major.toLowerCase()) || name.includes(ROOM[x.id].place.toLowerCase())) || sc.list[i];
    if (r && line) per[r.id] = line;
  });
  return {
    headline: str(o.headline) || tpl.headline,
    top_fit: { major: str(fit.major) || tpl.top_fit.major, why: pick(arr(fit.why, 3), tpl.top_fit.why) },
    also_consider: pick(arr(o.also_consider, 2), tpl.also_consider), per_room: { ...tpl.per_room, ...per },
    for_parents: str(o.for_parents) || tpl.for_parents, month2: pick(arr(o.month2, 2), tpl.month2),
    study_now: pick(arr(o.study_now, 3), tpl.study_now), honest_note: str(o.honest_note) || tpl.honest_note,
  };
}
function showProfile() {
  const list = S.rooms.map(id => S.res[id]).filter(Boolean), sc = score(list), tpl = templateProfile(sc);
  if (S.R) stopRoom(S.R);
  S.R = null; S.prof = { sc, text: null };
  stamps(); show("profile");
  $("#pfWho").textContent = watching() ? "Noor's profile (fictional student)" : "Your profile (made-up student)";
  drawChart();
  $("#bars").replaceChildren(...Object.keys(DIMS).map(k => bar(DIMS[k], sc.shape[k], String(sc.shape[k]))));
  $("#school").replaceChildren(...SCHOOL.map(([m, n]) => bar(m, n / 8 * 100, `${n} of 24`)));
  renderExplored(list);
  if (watching()) { S.prof.text = NOOR_PROFILE; logRow("Guide", "wrote the profile"); status("Replay: a scripted profile, no AI call. The numbers and the chart come from the same code as a live run."); }
  else if (isLive()) { status("The Guide is writing your profile…"); guide(sc, tpl).catch(oops); }
  else { S.prof.text = tpl; logRow("Guide", "wrote the profile from a template"); status("Practice mode: written from a template, no AI. The numbers and the chart come from code."); }
  renderText();
}
async function guide(sc, tpl) {
  const tok = S.token;
  try {
    const o = await aiJSON("Guide", "wrote the profile", guidePrompt(sc), "complex", guardDalil);
    if (tok !== S.token) return;
    S.prof.text = mergeGuide(o, tpl, sc); status("Written by the Guide (live AI). The numbers and the chart come from code.");
  } catch (e) {
    if (tok !== S.token || (e && e.stale)) return;
    S.prof.text = tpl; status("The Guide could not answer, so this text comes from the practice template.");
  }
  renderText();
}
function status(t) { $("#pfStatus").textContent = t; }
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
  press("#audSeg button", S.aud);
  $("#pfHead").textContent = t ? t.headline : "Writing your profile…";
  $("#pfFit").replaceChildren(...(parents ? [h("h2", {}, "For parents"), h("p", { dir: "auto" }, t ? t.for_parents : wait)]
    : [h("h2", {}, t ? `Top fit: ${t.top_fit.major}` : "Top fit"), t ? h("ul", {}, t.top_fit.why.map(w => h("li", { dir: "auto" }, w))) : h("p", { class: "mute" }, wait)]));
  $("#pfMajors").replaceChildren(...(t ? [h("li", {}, h("b", {}, t.top_fit.major), MAJORS[t.top_fit.major] ? `: ${MAJORS[t.top_fit.major]}. Top fit.` : ". Top fit."),
    ...t.also_consider.map(x => h("li", { dir: "auto" }, x))] : sc.cands.map(m => h("li", {}, m))));
  $("#pfRooms").replaceChildren(...sc.list.map(r => {
    const room = ROOM[r.id], ev = [...r.notes.filter(n => n.kind !== "Measured"), ...r.notes.filter(n => n.text.startsWith("Key idea"))].slice(0, 5);
    return h("div", { class: "ev", "data-room": r.id }, h("h3", {}, `${room.major}`, h("span", { class: "mute small" }, ` (${room.place})`)),
      h("p", { class: "nums" }, `Skill ${r.skill} · Spark ${r.spark} · ${r.quad}`),
      h("p", { dir: "auto" }, t ? t.per_room[r.id] || QLINE[r.quad] : QLINE[r.quad]),
      h("ul", {}, ev.map(n => h("li", { dir: "auto" }, h("span", { class: n.kind === "Measured" ? "tag" : "tag ai" }, n.kind), " ", n.text))));
  }));
  $("#pfM2").replaceChildren(...(t ? t.month2 : [wait]).map(x => h("li", { dir: "auto" }, x)));
  $("#pfStudy").replaceChildren(...(t ? t.study_now : [wait]).map(x => h("li", { dir: "auto" }, x)));
  $("#pfHonest").textContent = honest();
}
function honest() {
  const t = S.prof && S.prof.text, n = S.prof ? S.prof.sc.list.length : 0;
  const extra = t && t.honest_note && t.honest_note !== HONEST ? ` ${t.honest_note}` : "";
  return `${HONEST}${extra}${n < 3 ? ` Based on ${plural(n, "room")}. The real Month 1 uses six.` : ""}`;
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
  svg.setAttribute("aria-label", `Spark by Skill chart. ${list.map(r => `${ROOM[r.id].major}: Skill ${r.skill}, Spark ${r.spark}, ${r.quad}.`).join(" ")}`);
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
  const pts = list.map(r => ({ r, x: X(r.skill), y: Y(r.spark) }));
  pts.forEach((p, i) => { if (pts.slice(0, i).some(q => Math.hypot(q.x - p.x, q.y - p.y) < 8)) p.x += 10; }); // keep equal dots apart
  const dots = pts.map(p => ({ x0: p.x - 10, x1: p.x + 10, y0: p.y - 10, y1: p.y + 10 }));
  pts.forEach(p => add("circle", { cx: p.x, cy: p.y, r: 9, class: `c-dot dot-${p.r.id}` }));
  boxes.push(...dots);
  for (const p of pts) { // label each dot where it overlaps nothing, inside the chart
    const s = ROOM[p.r.id].major, w = tw(s, 14);
    let best = null, bestScore = 1e9;
    for (const [x, y, a] of [[p.x + 14, p.y + 5, "start"], [p.x - 14, p.y + 5, "end"], [p.x, p.y + 27, "middle"], [p.x, p.y - 15, "middle"]]) {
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
    ...li(list.map(r => `${ROOM[r.id].major}: Skill ${r.skill}, Spark ${r.spark} (${r.quad}). ${t.per_room[r.id] || ""}`.trim())), "",
    "What you explored:", ...li(list.map(r => `${ROOM[r.id].major}: explainer ${pct(r.ex)} watched, ${r.subs.length} of ${r.subsN} subjects opened, ${plural(r.qs, "question")} asked.`)), "",
    "Also consider:", ...li(t.also_consider), "", "Month 2 plan:", ...li(t.month2), "", "Study now:", ...li(t.study_now), "",
    "For parents:", t.for_parents, "", honest()].join("\n");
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

/* ===== Watch Noor: the replay engine drives the same stations, tools and profile code ===== */
function startWatch() {
  setup("watch", ROOMS.map(r => r.id));
  enterRoom(0);
  RP.q = S.rooms.flatMap(id => NOOR[id].steps); RP.i = 0; RP.on = true;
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
    case "dq": {
      if (PHONE.matches) { dalilOpen(true); RP.dalil = true; }
      const el = $(`#dalilSugg [data-i="${a}"]`); view(el); rpHit(el); await rpWait(450); if (!ok()) return 0;
      await askDalil(R.room.dalil.asks[a][0], a); return 1800 + R.room.dalil.asks[a][1].length * 13;
    }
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
    case "obs": addNote(R, "Observer (replay)", a); logRow("Observer", "wrote a note"); return 1300;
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
    : "Live AI is not available on this page, so this runs in practice mode: scripted replies, no AI.";
  $("#cQuick").hidden = !wantQuick;
  consentCheck();
  $("#consent").showModal();
}
function consentCheck() {
  const rooms = $$("#consent [name=room]:checked").length, ok = $("#cAgree").checked;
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
  const ids = $$("#consent [name=room]:checked").map(c => c.value);
  if (!ids.length || !$("#cAgree").checked) return consentCheck();
  const quick = wantQuick; wantQuick = false;
  $("#consent").close();
  setup("try", ROOMS.map(r => r.id).filter(id => ids.includes(id)));
  if (quick) enterRoom(0, 2, "quick"); else enterRoom(0);
}
function wipe(msg) { reset(); show("home"); if (msg) toast(msg); }
const ACT = {
  home: () => wipe(""), watch: startWatch,
  try: () => openTry(false), quick: () => openTry(true),
  cancel: () => { wantQuick = false; $("#consent").close(); },
  start: startTry,
  st: b => goStation(+b.dataset.v, { user: true }),
  "ex-play": () => { const R = S.R; if (!R) return; if (R.ex.playing) exPause(R); else exPlay(R); },
  "ex-dot": b => { const R = S.R; if (R) { exSeek(R, R.ex.starts[+b.dataset.i]); if (!R.ex.playing) $("#xCap").focus(); } },
  "ex-tx": b => { const tx = $("#xTx"); tx.hidden = !tx.hidden; b.setAttribute("aria-expanded", String(!tx.hidden)); b.textContent = tx.hidden ? "Transcript" : "Hide transcript"; },
  sub: b => openSubject(b.dataset.k, "user"), "sub-close": closeSubject,
  explain: b => explain(b.dataset.k), dq: b => askDalil(S.R.room.dalil.asks[+b.dataset.i][0], +b.dataset.i),
  read: toggleRead, "dalil-toggle": () => dalilOpen(!$("#dalil").classList.contains("open")),
  t: b => toolAct(b.dataset.t, b.dataset.v, "user"), check: retryCheck,
  hint, retry: retryStart, skip: retrySkip,
  energy: b => setEnergy(+b.dataset.v), more: b => setMore(b.dataset.v === "1"), next: nextRoom,
  tab: b => showTab(b.dataset.v), aud: b => { S.aud = b.dataset.v; if (S.prof) renderText(); },
  copy: copyProfile, delete: () => wipe("Deleted. Nothing was stored anywhere."),
  again: () => (watching() ? startWatch() : (wipe(""), openTry(false))),
  "safe-back": safetyBack, "safe-end": () => { $("#safety").close(); wipe("Session ended. Take care of yourself."); },
  "rp-play": rpToggle, "rp-next": rpNext, "rp-speed": rpSpeed, "rp-restart": startWatch,
};
const ROOM_ACTS = new Set(["hint", "retry", "skip", "energy", "more", "next", "st", "ex-play", "ex-dot", "sub", "explain", "dq", "t", "check"]);
function onClick(e) {
  const b = e.target.closest("[data-act]"); if (!b || b.disabled) return;
  const act = b.dataset.act;
  if (b.tagName === "A") e.preventDefault();
  if (watching() && ROOM_ACTS.has(act) && !$("#room").hidden) return toast(REPLAY_TOAST);
  if (ACT[act]) safe(() => ACT[act](b));
}
function onKey(e) {
  if (e.key === "Escape" && !$("#subCard").hidden && $("#subCard").contains(document.activeElement)) { e.preventDefault(); closeSubject(); }
}

/* ===== Start ===== */
function init() {
  $$("[data-brand]").forEach(e => (e.textContent = BRAND));
  $$("[data-tagline]").forEach(e => (e.textContent = TAGLINE));
  if (PUBLIC_URL) { const p = $("#pubLink"); p.hidden = false; p.replaceChildren("Public page: ", h("a", { href: PUBLIC_URL, target: "_blank", rel: "noopener" }, PUBLIC_URL)); }
  $("#sigs").replaceChildren(...SIGNALS.map(([k]) => h("div", { class: "sig" }, h("dt", {}, k), h("dd", {}, "")))); // label + value pairs
  totals(); noteCount();
  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKey);
  $("#composer").addEventListener("submit", e => { e.preventDefault(); safe(send); });
  $("#msg").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); safe(send); } });
  $("#dalilAsk").addEventListener("submit", e => { e.preventDefault(); askTyped(); });
  $("#xScrub").addEventListener("input", () => safe(exScrub));
  $("#tool").addEventListener("input", e => safe(() => toolInput(e)));
  $("#tool").addEventListener("change", e => safe(() => toolInput(e)));
  $("#consent").addEventListener("change", consentCheck);
  $("#consent").addEventListener("close", () => { wantQuick = false; if (RP.resume && watching() && !RP.on) rpToggle(); RP.resume = false; });
  $("#safety").addEventListener("cancel", e => { e.preventDefault(); safe(safetyBack); });
  const place = () => {
    (PHONE.matches ? $("#nbmBody") : $("#side")).append($("#nb"));
    if (!PHONE.matches) { dalilOpen(false); $("#mapYears").after($("#subCard")); } // the phone puts the subject card inside a year
  };
  if (PHONE.addEventListener) PHONE.addEventListener("change", place); else PHONE.addListener(place);
  place();
  let raf = 0;
  addEventListener("resize", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => safe(drawChart)); });
  setInterval(() => safe(tick), 500);
  document.addEventListener("visibilitychange", () => { if (document.hidden && S.R && S.mode === "try") safe(() => exPause(S.R)); }); // an unseen explainer is not watched
  connect();
}
try { init(); } catch (err) { console.warn("Tryversity could not start:", err); const f = document.getElementById("fatal"); if (f) f.hidden = false; }
})();
