/* Tryversity: a judge-facing prototype. Plain JS, no build step, and it stores nothing. */
(() => {
"use strict";

/* ===== Name, links and prices (change them here) ===== */
const BRAND = "Tryversity", TAGLINE = "Try university before you choose it.";
const LIVE_URL = "https://claude.ai/artifact/CnYAcXCrTPGevKesu4yJw7";   // the private Claude link with the live AI team; practice mode links to it when set
const PUBLIC_URL = "https://pielolvoyager-maker.github.io/try-majors/"; // the public page; the footer links to it when set
const PRICE_IN = 4, PRICE_OUT = 20; // USD per million tokens: Claude Opus 5.5 list price (claude-api reference, cached 3 Nov 2026)

/* ===== Content ===== */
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
const PRACTICE_FREE = "Good question. In practice mode I can only answer the questions on the buttons. With the live AI team, you can ask me anything.";
const SCHOOL = [["Design", 8], ["Engineering", 6], ["Business", 5], ["Medicine", 3], ["Law", 2]];
const words = s => (String(s).match(/[\p{L}\p{N}]+(?:['’.,-][\p{L}\p{N}]+)*/gu) || []).length;

const ROOMS = [{
  id: "med", place: "Clinic", major: "Medicine", dims: ["I", "S"],
  mentor: ["Prof. Hana", "Emergency medicine professor (fictional)", "PH"],
  persona: "You are Prof. Hana, an emergency medicine professor (fictional). The student is your student doctor for one short case.",
  task: "Omar, 24, twisted his ankle playing football an hour ago. It's swollen and he's limping. The X-ray queue is two hours long. Decide: does Omar need an X-ray?",
  open: "Welcome to the clinic. I'm Prof. Hana, and you're my student doctor today. Omar is in bed 3 with a swollen ankle. Before anyone goes to X-ray, we ask and check. What would you ask him or check first?",
  k: [/walk|step|stand|weight|bear|press|touch|tender|bone/i, /no.{0,12}x-?ray|not need|doesn.?t need|sprain/i],
  kl: ["checked walking and the ankle bones", "made the no X-ray call"],
  keys: "1) check whether Omar can walk four steps and whether the bony bumps of the ankle hurt when pressed; 2) decide no X-ray because a break is very unlikely (probably a sprain), and explain the care.",
  r1: ["Good instinct, that's exactly what doctors check. Here's what you find: Omar can take four steps, limping. Pressing the bony bumps of his ankle doesn't hurt; the soft part in front does. So: X-ray or no X-ray? And what do you tell him?",
    "Good question. Doctors also check two things right away: can he walk four steps, and does it hurt to press the bony bumps of the ankle? Here's what you find: he can take four steps, limping, and the bony bumps don't hurt. So: X-ray or no X-ray? And what do you tell him?"],
  wrap: ["That's the call I'd make. ", "Doctors use a tested checklist here, the Ottawa ankle rules: if the patient can walk four steps and the bony edges aren't tender, a break is very unlikely, so no X-ray. Omar most likely has a sprain: rest, ice, a support bandage, keep it raised, and come back if he can't walk on it. You just saved him two hours in the queue."],
  plan: ["React in one short sentence to what they asked or checked. If they did not mention both checks (can he walk four steps, do the bony bumps of the ankle hurt when pressed), add them. Then reveal the findings: Omar can take four steps, limping; pressing the bony bumps doesn't hurt, the soft part in front does. Then ask: X-ray or no X-ray, and what do you tell him?",
    "React to their decision in one sentence. Then teach the real rule: the Ottawa ankle rules say that if the patient can walk four steps and the bony edges aren't tender, a break is very unlikely, so no X-ray. Omar most likely has a sprain: rest, ice, a support bandage, keep it raised, and come back if he can't walk on it. End warmly, with no new question."],
  hints: ["Think like a detective: what could you ask Omar to do, and where could you press?", "He walked four steps and the bones didn't hurt. Does that make a break likely or unlikely?"],
  tip: "Doctors don't guess. They use short, tested rules, then explain them kindly.",
  retry: "Tell Omar in two sentences why he doesn't need an X-ray.",
  check: a => words(a) >= 12, fb: ["Clear and kind. That's how good doctors talk.", "Add the why: he can walk, and the bones aren't tender."],
  chips: [["Is it really 6 years of study?", "Usually about 6 years of medical school after high school, then an internship year and several years of specialty training."],
    ["Do doctors work nights?", "Often, especially in training. Hospitals never close, so shifts rotate through nights and weekends."]],
  notes: [["You checked walking and the ankle bones, the two checks doctors use.", "Next time, start with the two checks: can he walk, do the bones hurt?"],
    ["You made a clear call: no X-ray, likely a sprain.", "The decision is the hard part. Practise deciding with the checks in hand."]],
  day: ["doctors", ["Talking with patients, examining them and writing notes.", "Ordering and reading tests, then deciding with incomplete information.", "Long shifts with nights and weekends, especially in training.", "The best part: someone leaves feeling better because of you."],
    "About 6 years of medical school after high school, then an internship year and several years of specialty training."],
}, {
  id: "eng", place: "Site office", major: "Engineering", dims: ["R", "I"],
  mentor: ["Eng. Karim", "Project engineer, your boss (fictional)", "EK"],
  persona: "You are Eng. Karim, a project engineer (fictional) and the student's boss for one morning on a real school project. When you talk about their maths, say 'your answer', not 'your number'.",
  task: "A school needs a wheelchair ramp to its main door, 60 cm above the ground. Safety rule: a ramp may rise at most 1 cm for every 12 cm of length (1:12). How long must the ramp be? Then a real-world twist.",
  open: "Morning! You're on my team today. The school wants a wheelchair ramp up to the main door, 60 cm high. The rule is 1 in 12: every 1 cm up needs 12 cm of ramp. How long does it have to be? Show me your working.",
  k: [/720|7[.,]2/, /turn|bend|corner|l.?shape|u.?shape|zig|switch|landing|platform|lift|elevator|along the wall|two (parts|ramps|runs)|split/i],
  kl: ["found 7.2 metres", "solved the space problem"],
  keys: "1) the ramp length is 60 x 12 = 720 cm (7.2 m); 2) with only 5 m of space, turn the ramp into shorter runs with a flat landing, or use a platform lift.",
  r1: ["Exactly: 60 x 12 = 720 cm, so 7.2 metres. Now the real problem: there are only 5 metres of space in front of the door. What do you do?",
    "Close. It's 12 cm of ramp for every 1 cm up, so 60 x 12 = 720 cm: 7.2 metres. Now the real problem: there are only 5 metres of space in front of the door. What do you do?"],
  wrap: ["That's exactly what we'd do. ", "The classic fix is to turn the ramp: two shorter runs with a flat landing at the turn, about 1.5 by 1.5 metres, so a wheelchair can rest and turn. If even that won't fit, a small platform lift. Engineering lives in this gap between the rule, the space and the budget."],
  plan: ["React to their working in one sentence. If the length is wrong or missing, show it: 60 x 12 = 720 cm, so 7.2 metres. Then give the twist: there are only 5 metres of space in front of the door. Ask what they would do.",
    "React to their idea in one sentence. Then teach the real fix: turn the ramp into two shorter runs with a flat landing at the turn, about 1.5 by 1.5 metres, so a wheelchair can rest and turn; if even that won't fit, a small platform lift. Engineering lives in the gap between the rule, the space and the budget. End warmly, with no new question."],
  hints: ["Every 1 cm up needs 12 cm of ramp. So 60 cm up needs 60 times 12.", "Who says a ramp has to be straight? Think about corners, turns and a flat spot to rest."],
  tip: "Engineers always write units and check the answer makes sense: 7.2 metres is about one and a half cars.",
  retry: "The back door is 45 cm up. How long is that ramp?",
  check: a => /540|5[.,]4/.test(a), fb: ["Spot on: 45 x 12 = 540 cm, 5.4 metres.", "Check it: 45 x 12 = 540 cm, so 5.4 metres."],
  chips: [["Do engineers design whole buildings?", "Architects design how a building looks and works; engineers make sure it stands, flows and stays safe. They work side by side."],
    ["Is it all maths?", "Maths every day, but most of the job is solving problems with people: clients, builders and other engineers."]],
  notes: [["You got the length right, with units: 7.2 metres.", "The ramp maths is worth another go: 60 x 12 = 720 cm."],
    ["You fixed the space problem by changing the ramp's shape.", "Tight spaces often need a new shape, like a turn with a landing."]],
  day: ["engineers", ["Calculations and drawings on the computer, checked against building codes.", "Site visits to see that what was drawn is what gets built.", "Meetings with architects, contractors and clients, fixing what doesn't fit.", "The best part: walking past something real you helped build."],
    "Usually a 4 to 5 year engineering degree, then supervised work before full professional status."],
}, {
  id: "des", place: "Studio", major: "Design", dims: ["A", "E"],
  mentor: ["Rania", "Owner of Squeeze, your client (fictional)", "R"],
  persona: "You are Rania, owner of Squeeze, a small juice bar (fictional). The student is a young designer pitching to you, their client. Your budget is small.",
  task: "Rania is opening Squeeze, a juice bar next to a high school. She needs a logo and a look, on a small budget. Pitch your idea: colours, shape and feeling.",
  open: "Hi! I'm Rania. I'm opening a juice bar called Squeeze, right next to a high school. I need a logo and a whole look, and my budget is small. What's your idea? Colours, shape, the feeling.",
  k: [/who|teen|student|young|customer|audience|kids|school/i, /simple|small|lid|icon|one colou?r|bold|tiny|circle|letter|\bS\b/i],
  kl: ["started from the customers", "made it work tiny"],
  keys: "1) start from who the customers are (students from the school next door); 2) make the logo simple enough to work tiny on a cup lid (one colour, an icon or a letter).",
  r1: ["I like where this is going. Two things, though: my cousin says logos with fruit are boring, and it has to work tiny, on a cup lid. How would you change it?",
    "I like where this is going. Two things, though: my cousin says logos with fruit are boring, and it has to work tiny, on a cup lid. How would you change it?"],
  wrap: ["Simple enough for a lid. I love that. ", "That's the job: you pitch, the client pushes back, you make it better. Good designers start with who it's for. Here that's students on a break with a little pocket money, so bright, quick and cheap to print."],
  plan: ["React warmly to their idea in one sentence. Then push back as the client: your cousin says logos with fruit are boring, and it has to work tiny, on a cup lid. Ask how they would change it.",
    "React to their change in one sentence. Then share the lesson: you pitch, the client pushes back, you make it better. Good designers start with who it's for: here, students on a break with a little pocket money, so bright, quick and cheap to print. End warmly, with no new question."],
  hints: ["Before colours, picture who walks in. Who are Rania's customers?", "Picture the logo the size of a coin on a lid. What would still read?"],
  tip: "Designers ask 'who is it for?' before they draw anything.",
  retry: "Describe your logo in one sentence to a 16-year-old customer.",
  check: a => words(a) >= 9, fb: ["That's a pitch Rania can picture.", "Give it one more detail: a colour or a shape."],
  chips: [["Can designers work from anywhere?", "Many can, especially in graphic and digital design. Product and interior designers visit workshops and sites more."],
    ["What's the hardest part?", "Feedback. Clients change their minds, and good designers learn to hear 'no' without losing the idea."]],
  notes: [["You started from who the customers are.", "Next time, start with who it's for, then pick colours."],
    ["You made the logo simple enough to work tiny.", "Try making it work tiny: one colour, one shape, on a lid."]],
  day: ["designers", ["Research first: who is it for, and what do others do?", "Sketching many ideas, then building the best on the computer.", "Presenting to clients and changing the work after feedback, often several rounds.", "The best part: seeing your work on a street, a screen or in someone's hand."],
    "Usually a 3 to 4 year degree in graphic, product or interior design, plus a portfolio."],
}];
const ROOM = Object.fromEntries(ROOMS.map(r => [r.id, r]));

/* Watch Noor: a scripted replay that drives the same room and profile code. */
const NOOR = {
  med: { secs: 250, quality: 4, steps: [
    ["say", "I'd ask if he can walk on it, and press on the ankle bones to see if it hurts."],
    ["obs", "Went straight to the two checks doctors really use."],
    ["say", "No X-ray. He can walk and the bones don't hurt, so probably a sprain. I'd tell him to rest it and put ice on it."],
    ["obs", "Short, exact answers; asked no extra questions."],
    ["skip"], ["energy", 2], ["more", false], ["next"]] },
  eng: { secs: 365, quality: 5, steps: [
    ["say", "60 x 12 = 720 cm, so 7.2 m."],
    ["obs", "Exact maths, with units."],
    ["say", "Can the ramp go along the wall? Then turn it with a flat part in the middle, like an L."],
    ["obs", "Asked about the wall: thinking in space."],
    ["retry", "45 x 12 = 540 cm = 5.4 m"], ["chip", 0], ["energy", 4], ["more", true], ["next"]] },
  des: { secs: 520, quality: 4, steps: [
    ["say", "Who comes most, students on their break? Then bright orange and pink, with a big round S that looks like half an orange slice. Fun but not childish."],
    ["obs", "Asked who the customers are before designing: a designer's first question."],
    ["say", "Keep just the S slice for the lid, one colour, no text. The full logo goes on the sign. Can I paint a wall with juice drops coming out of the S?"],
    ["obs", "Took the client's pushback and made it simpler."],
    ["obs", "Wrote more here than in any other room."],
    ["retry", "A bright orange S that looks like a juice slice, so simple you can spot it on a cup lid from across the street."],
    ["chip", 0], ["chip", 1], ["energy", 5], ["more", true], ["next"]] },
};
const NOOR_PROFILE = {
  headline: "Architecture fits you best right now: your design spark meets your engineering precision.",
  top_fit: { major: "Architecture", why: [
    "You lit up in the studio: you asked who the customers were before designing, and wrote the most there.",
    "On the ramp you were exact, wrote units, and solved the space problem by turning the ramp.",
    "In the clinic you made the right call fast, but rated it 'meh' and didn't want more."] },
  also_consider: ["Product design: things people hold and use.", "Interior architecture: designing the spaces inside buildings."],
  per_room: { med: "Strong skill, low spark. Worth knowing, not a failure.", eng: "Exact with numbers and curious about space. A real spark: go deeper.", des: "Your brightest room: you started from the customer and took the pushback well." },
  month2: ["Architecture deep dive: design a shaded reading corner for a school yard, on a budget, with a structure check.", "Product design deep dive: redesign a water bottle for 10-year-olds."],
  study_now: ["Keep maths and physics: architecture needs both.", "Start a sketchbook: one building or object a week.", "At university open days, ask to see first-year architecture projects."],
  for_parents: "Noor handled the medical case well: she went straight to the two checks doctors use and made the right call. But it was her lowest-energy room: short answers, no extra questions, and she rated it 'meh'. In engineering she was exact with numbers and asked a smart question about space. In design she lit up: she asked who the customers were before drawing anything, wrote the most, and took the client's pushback in her stride. Architecture sits where these meet: creative work with real maths and real limits. It is usually a five-year professional degree. A good next step: ask her what she enjoyed, and let her try the Architecture deep dive in Month 2.",
  honest_note: HONEST,
};

/* Live prompts: the common rules start every prompt. */
const RULES = `You are part of ${BRAND}, a program where high-school students try university majors through short, real tasks. This is a demo and the student is playing a made-up character. Rules: plain, warm words for a 15 to 18 year old. Reply in the language the student writes in (English or Arabic). At most 70 words. One question at a time. Never ask for or repeat personal details (real name, school, city, phone, social media, photos). You are an AI playing a role, and you say so if asked. No grades, scores or labels about the student's ability or personality. No stereotypes about gender, nationality or background. The case is a simulation, never real medical, legal or money advice for the student's own life. If the student mentions self-harm, abuse or feeling unsafe, reply with only the word SAFETY.`;

/* ===== State and helpers ===== */
let sample = null, live = "off"; // live: connecting | on | off | denied
const S = { mode: null, rooms: [], ri: -1, R: null, res: {}, log: [], aud: "student", token: 0, ctls: new Set(), prof: null };
const RP = { q: [], i: 0, on: false, speed: 1, t: 0, busy: false, skip: false, manual: false };
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const k in attrs || {}) if (attrs[k] != null) k === "class" ? (e.className = attrs[k]) : e.setAttribute(k, attrs[k]);
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
  return e;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const norm = s => String(s).replace(/[٠-٩۰-۹]/g, d => String(d.charCodeAt(0) % 16));
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const clock = () => new Date().toLocaleTimeString("en-GB", { hour12: false });
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);
const isLive = () => S.mode === "try" && live === "on" && typeof sample === "function";
const view = sel => { const el = $(sel); if (el) el.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); };
const press = (sel, v) => $$(sel).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === v)));
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 3800);
}
function oops(err) { if (err && err.stale) return; console.warn("Tryversity:", err); toast("Something went wrong there. Please try again."); }
function safe(fn) { try { const r = fn(); if (r && typeof r.catch === "function") r.catch(oops); } catch (err) { oops(err); } }

/* ===== Guard (code, not AI) ===== */
const DISTRESS = /(kill myself|suicid|self[- ]?harm|hurt(ing)? myself|want to die|end my life|cutting myself|being abused|unsafe at home|انتحار|انتحر|أؤذي نفسي|اؤذي نفسي|أقتل نفسي|اقتل نفسي|أريد أن أموت|بدي موت)/i;
const ASKS = /(your (real )?(full )?name|which school|what school|where do you live|your (phone|number|address|instagram|snapchat|email))|send (me )?(a )?(photo|picture)/i;
const LABELS = /(you(['’]| a)re|you seem) (not smart|stupid|dumb|lazy|bad at|a failure)/i;
function guardIn(t) {
  if (DISTRESS.test(t)) return "distress";
  const phone = (t.match(/\+?\d[\d\s-]{7,}\d/g) || []).some(m => m.replace(/\D/g, "").length >= 8);
  return phone || /[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(t) ? "personal" : "";
}
const guardOut = t => (ASKS.test(t) ? "asked for personal details" : LABELS.test(t) ? "labelled the student" : "");
function scrub(v, hits) { // walk a JSON answer; any string the Guard blocks becomes null
  if (typeof v === "string") { const bad = guardOut(v); if (bad) hits.push(bad); return bad ? null : v; }
  if (Array.isArray(v)) return v.map(x => scrub(x, hits));
  if (v && typeof v === "object") { const o = {}; for (const k of Object.keys(v)) o[k] = scrub(v[k], hits); return o; }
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
        const r = await sample(input, opts); txt = String((r && r.text) || ""); tin *= 2; what += ", read from text";
        out = JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1));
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
async function aiJSON(agent, what, prompt, tier) {
  const { out, m } = await ai(agent, what, prompt, { json: true, tier });
  const hits = [], clean = scrub(out, hits);
  logRow(agent, m.what, { ...m, kind: "ai", st: hits.length ? "blocked" : "passed" });
  hits.forEach(r => logRow("Guard", `blocked a draft (${r})`, { st: "blocked" }));
  return clean;
}
const firstMsg = room => `${RULES}\n\nYour role: ${room.persona} Stay in this role for the whole session.\nThe task card the student sees: ${room.task}\n\nStart the session.`;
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
const observerPrompt = R => `${RULES}\n\nROLE: OBSERVER. You study how the student worked in one room and write notes the student will read. They see everything you write, so be kind, specific and honest.\nReturn JSON only: {"quality": 1 to 5 (1 off track, 3 partly, 5 nailed the key ideas), "key_idea": true or false, "notes": [2 or 3 notes, max 18 words each, second person, each citing something they actually did], "spark_hint": "one short sentence"}\n\n${caseText(R)}\nMeasured signals (from code): time in room ${fmt(R.secs)}, words written ${R.words}, questions asked ${R.qs}, key ideas reached by the code check ${R.k1 + R.k2} of 2, hints asked ${R.hints}.\nTranscript:\n${transcript(R)}`;
const coachPrompt = R => `${RULES}\n\nROLE: COACH. You give one tip and a short retry on the key idea.\nReturn JSON only: {"tip": "max 25 words", "retry": "a one-line mini task on the key idea"}\n\n${caseText(R)}\nTranscript:\n${transcript(R)}`;
const checkPrompt = (R, ans) => `${RULES}\n\nROLE: COACH_CHECK. You check the student's answer to a short retry, kindly.\nReturn JSON only: {"ok": true or false, "feedback": "max 25 words"}\n\n${caseText(R)}\nRetry task: ${R.coach.retry}\nStudent's answer: ${ans}`;
const retryWord = t => (!t ? "not offered" : t.taken ? (t.ok ? "taken, correct" : "taken") : "skipped");
function guidePrompt(sc) {
  const rooms = sc.list.map(r => {
    const room = ROOM[r.id], notes = r.notes.filter(n => n.kind !== "Measured").map(n => n.text).join(" | ") || "none";
    return `- ${room.major} (${room.place}): Skill ${r.skill}, Spark ${r.spark}, quadrant "${r.quad}". Signals: time ${fmt(r.secs)}, words ${r.words}, questions ${r.qs}, key ideas ${r.k} of 2, energy "${ENERGY[r.energy - 1]}", wanted more: ${r.more ? "yes" : "no"}, retry: ${retryWord(r.retry)}. Observer notes: ${notes}`;
  }).join("\n");
  return `${RULES}\n\nROLE: GUIDE. You write the student's profile from the evidence below, for the student and for their parents. Choose from or refine these candidate majors (picked by the code): ${sc.cands.join(", ")}. Use only the evidence given. Never label the student: describe what they did. The 70-word limit applies to each text field, not the whole answer.\nReturn JSON only: {"headline": "one sentence", "top_fit": {"major": "...", "why": ["3 bullets, each citing evidence"]}, "also_consider": ["2 lines: a major, then a short reason"], "per_room": [{"room": "major name", "line": "one sentence"}], "for_parents": "one calm, evidence-based paragraph", "month2": ["2 deep dives"], "study_now": ["3 short items"], "honest_note": "one sentence"}\n\nRooms (${sc.list.length}):\n${rooms}\nInterest shape (0 to 100, relative): ${Object.keys(DIMS).map(k => `${DIMS[k]} ${sc.shape[k]}`).join(", ")}`;
}

/* ===== Agent log ===== */
function logRow(agent, what, o = {}) {
  const kind = o.kind || (agent === "Guard" ? "guard" : S.mode === "watch" ? "replay" : "practice");
  const r = { time: clock(), agent, what, kind, secs: o.secs || 0, tin: o.tin || 0, tout: o.tout || 0, st: o.st || "passed" };
  r.cents = kind === "ai" ? (r.tin * PRICE_IN + r.tout * PRICE_OUT) / 1e4 : 0;
  S.log.push(r);
  const meta = kind === "ai" ? `${r.secs.toFixed(1)} s · ~${r.tin} in / ${r.tout} out tokens · ~${r.cents.toFixed(2)}¢`
    : kind === "error" ? `${r.secs.toFixed(1)} s · nothing shown` : kind === "guard" ? "code check, no AI call"
    : kind === "replay" ? "replay, no AI call" : "practice script, no AI call";
  $$(".logbox .rows").forEach(list => { // one row per log box (room and profile), each with its own nodes
    const st = kind === "error" ? null : h("span", { class: "st-" + r.st }, kind === "guard" ? r.st : `Guard: ${r.st}`);
    list.append(h("li", { class: "lrow" }, h("div", { class: "l1" }, h("time", {}, r.time), " ", h("span", { class: "agent a-" + agent.toLowerCase() }, agent), " ", h("span", {}, what)),
      h("div", { class: "l2" }, meta, st ? " · " : "", st)));
  });
  const p = $("#pLog"); if (p) p.scrollTop = p.scrollHeight;
  totals();
}
function totals() {
  const calls = S.log.filter(r => r.kind === "ai"), tok = calls.reduce((n, r) => n + r.tin + r.tout, 0), c = calls.reduce((n, r) => n + r.cents, 0);
  const txt = S.mode === "watch" ? "0 AI calls: this replay is scripted, so it costs nothing."
    : S.mode === "try" && !calls.length && !isLive() ? "0 AI calls: practice mode is scripted, so it costs nothing."
    : `${plural(calls.length, "AI call")} · ~${tok.toLocaleString("en-US")} tokens · ~${c.toFixed(2)} US cents (estimate at Opus 5.5 list price; about 40 times less on Haiku 5.5)`;
  $$(".logbox .totals").forEach(p => (p.textContent = txt));
  $("#logN").textContent = `(${S.log.length})`;
}

/* ===== Notebook ===== */
const SIGNALS = [
  ["Time in room", R => fmt(R.secs)], ["Words written", R => R.words], ["Questions asked", R => R.qs],
  ["Key idea reached", R => `${R.k1 + R.k2} of 2`], ["Energy", R => (R.energy ? ENERGY[R.energy - 1] : "Not yet")],
  ["Wanted more", R => (R.more == null ? "Not yet" : R.more ? "Yes" : "No")],
  ["Took the retry", R => (!R.retry ? "Not yet" : R.retry.taken ? "Yes" : "Skipped")],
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
function show(id) { for (const v of ["home", "room", "profile"]) $("#" + v).hidden = v !== id; window.scrollTo(0, 0); }
function reset() {
  S.token++; S.ctls.forEach(c => { try { c.abort(); } catch (_) { /* already done */ } }); S.ctls.clear();
  clearTimeout(RP.t); Object.assign(RP, { q: [], i: 0, on: false, busy: false, skip: false, manual: false });
  Object.assign(S, { mode: null, rooms: [], ri: -1, R: null, res: {}, log: [], prof: null, aud: "student" });
  $("#chat").replaceChildren(); $("#notes").replaceChildren(); $("#earlierList").replaceChildren(); $("#earlier").hidden = true;
  $$(".logbox .rows").forEach(l => l.replaceChildren());
  $("#msg").value = ""; $("#nbm").open = false;
  if ($("#safety").open) $("#safety").close();
  totals(); noteCount(); stamps(); showTab("nb");
}
function setup(mode, ids) {
  reset(); S.mode = mode; S.rooms = ids;
  $("#replaybar").hidden = mode !== "watch";
  $("#msg").readOnly = mode === "watch";
  practiceLines(); totals();
}
function stamps() {
  $$("#pass .stamp").forEach(s => {
    const id = s.dataset.room, on = S.rooms.includes(id), done = !!S.res[id], cur = !!S.R && S.R.id === id && !done;
    s.classList.toggle("skipped", !on); s.classList.toggle("done", done); s.classList.toggle("current", cur);
    s.setAttribute("aria-label", `${ROOM[id].major}: ${done ? "stamped" : !on ? "skipped" : cur ? "this room" : "to do"}`);
  });
}
function enterRoom(i) {
  const room = ROOM[S.rooms[i]];
  S.ri = i;
  const R = S.R = { id: room.id, room, msgs: [], turn: 0, k1: false, k2: false, words: 0, qs: 0, hints: 0, used: new Set(), notes: [],
    secs: 0, acc: 0, t0: Date.now(), paused: false, done: false, phase: "task", busy: false, energy: null, more: null,
    retry: null, retryOn: false, coach: null, obs: null, obsP: null, rate: S.mode === "watch" ? NOOR[room.id].secs / 40 : 0 };
  $("#room").dataset.ink = room.id;
  $("#roomStep").textContent = `Room ${i + 1} of ${S.rooms.length}`;
  $("#roomName").textContent = `${room.place}, ${room.major}`;
  $("#avatar").textContent = room.mentor[2]; $("#mName").textContent = room.mentor[0]; $("#mRole").textContent = room.mentor[1];
  $("#taskText").textContent = room.task;
  $("#chat").replaceChildren();
  $("#msg").placeholder = S.mode === "watch" ? "Noor types here in the replay" : "Type your answer";
  if (i > 0) { // earlier rooms fold away so this room's notes sit right under the signals
    $("#earlierList").append(...$("#notes").childNodes);
    const n = Object.values(S.res).reduce((a, r) => a + r.notes.length, 0);
    $("#earlier").hidden = false; $("#earlierSum").textContent = `Earlier rooms (${plural(n, "note")})`;
  }
  $("#notes").append(h("li", { class: "nhead" }, `${room.place}, ${room.major}`));
  $("#pNb").scrollTop = 0;
  resetAfter(room, i === S.rooms.length - 1);
  chips(); stamps(); signals(); noteCount(); setBusy(false);
  show("room");
  if (isLive()) mentorSay(R, `Open the session in your own words, close to this, and end with the same question: "${room.open}"`, room.open, "opened the case").catch(oops);
  else { bubble("mentor", room.open); R.msgs.push({ role: "assistant", content: room.open }); logRow("Mentor", "opened the case"); }
}
function resetAfter(room, last) {
  $("#after").hidden = true;
  ["#coachTip", "#coachRetry", "#coachFb", "#energyFb"].forEach(s => ($(s).textContent = ""));
  coachButtons(false);
  $$("#after [aria-pressed]").forEach(b => b.setAttribute("aria-pressed", "false"));
  $("#rdTitle").textContent = `A real day: ${room.day[0]}`;
  $("#rdList").replaceChildren(...room.day[1].map(t => h("li", {}, t)));
  $("#rdPath").textContent = `Path: ${room.day[2]}`;
  const nb = $("#nextBtn"); nb.disabled = false;
  nb.textContent = last ? (S.mode === "watch" ? "See Noor's profile" : "See my profile") : "Next room";
}
function chips() {
  const R = S.R;
  $("#chips").replaceChildren(...[R.phase === "task" ? h("button", { type: "button", class: "chipbtn", "data-act": "hint" }, "Give me a hint") : null,
    ...R.room.chips.map(([q], i) => h("button", { type: "button", class: "chipbtn" + (R.used.has(i) ? " used" : ""), "data-act": "chip", "data-i": i }, q))].filter(Boolean));
  setBusy(R.busy);
}
function bubble(who, text, pending) {
  const R = S.R, name = { mentor: R && R.room.mentor[0], coach: "Coach", me: S.mode === "watch" ? "Noor" : "You", guard: "Guard" }[who];
  const el = h("div", { class: `msg ${who}${pending ? " pending" : ""}` }, name ? h("span", { class: "who" }, name) : null, h("p", { class: "txt", dir: "auto" }, text));
  $("#chat").append(el); scrollChat();
  return el;
}
function setBubble(el, text) { el.classList.remove("pending"); $(".txt", el).textContent = text; scrollChat(); }
function scrollChat() { const c = $("#chat"); c.scrollTop = c.scrollHeight; }
function setBusy(b) {
  if (S.R) S.R.busy = b;
  $("#send").disabled = b || S.mode !== "try";
  $("#chat").setAttribute("aria-busy", String(b));
  $$("#chips button").forEach(x => (x.disabled = b));
}

/* ===== The Mentor ===== */
// Live: streams with a 40-character hold-back so the Guard sees every phrase before it shows. Practice and replay: scripted.
async function mentorSay(R, plan, practice, what) {
  const tok = S.token;
  setBusy(true);
  const el = bubble("mentor", "Thinking…", true);
  let text = practice;
  if (!isLive()) {
    await sleep(S.mode === "watch" ? 650 / RP.speed : 600);
    if (tok !== S.token) return null;
    logRow("Mentor", what);
  } else {
    let held = false;
    const onText = ({ text: t }) => {
      if (tok !== S.token || held || typeof t !== "string") return;
      if (guardOut(t)) { held = true; return; }
      if (/^\W*S(A(F(E(T(Y)?)?)?)?)?\W*$/i.test(t)) return;
      const shown = t.slice(0, Math.max(0, t.length - 40)).trimEnd();
      if (shown) { $(".txt", el).textContent = shown; scrollChat(); }
    };
    try {
      const { out, m } = await ai("Mentor", what, mentorInput(R, plan), { onText, cache: false });
      text = String(out || "").trim();
      if (/^\W*SAFETY\W*$/i.test(text)) {
        logRow("Mentor", what, { ...m, kind: "ai", st: "blocked" });
        logRow("Guard", "paused, student may need help (the Mentor flagged it)", { st: "blocked" });
        el.remove(); setBusy(false); openSafety();
        return "safety";
      }
      const bad = guardOut(text);
      logRow("Mentor", what, { ...m, kind: "ai", st: bad ? "blocked" : "passed" });
      if (bad) { logRow("Guard", `blocked a draft (${bad})`, { st: "blocked" }); text = `${SAFE_LINE} ${practice}`; }
      if (!text) text = practice;
    } catch (e) {
      if (tok !== S.token || (e && e.stale)) return null;
      if (e && e.code === "rate_limited" && R.msgs.length) { el.remove(); setBusy(false); bubble("sys", "Busy, try again in a moment."); return "busy"; }
      text = practice; // any other failure: the scripted line keeps the session going
    }
  }
  setBubble(el, text);
  R.msgs.push({ role: "assistant", content: text });
  setBusy(false);
  return text;
}
function send() {
  const R = S.R, ta = $("#msg"), text = ta.value.trim();
  if (!R || S.mode !== "try" || R.busy || R.paused || R.done || !text) return;
  const g = guardIn(norm(text));
  if (g === "distress") { ta.value = ""; logRow("Guard", "paused, student may need help", { st: "blocked" }); return openSafety(); }
  if (g === "personal") { logRow("Guard", "blocked your message (personal details)", { st: "blocked" }); bubble("guard", "Please don't type real personal details in this demo."); return; }
  ta.value = "";
  studentTurn(text).catch(oops);
}
async function studentTurn(text) {
  const R = S.R, room = R.room, tok = S.token;
  const snap = { turn: R.turn, words: R.words, qs: R.qs, k1: R.k1, k2: R.k2, n: R.msgs.length, notes: R.notes.length };
  const el = bubble("me", text);
  R.words += words(text); if (/[?؟]/.test(text)) R.qs++;
  signals();
  if (R.retryOn) return retryAnswer(text);
  R.msgs.push({ role: "user", content: text });
  let out;
  if (R.phase !== "task") out = await mentorSay(R, "The task is finished. Answer the student's message in role, in at most 50 words.", PRACTICE_FREE, "answered a question");
  else {
    R.turn++;
    const t = norm(text), hit1 = room.k[0].test(t);
    if (hit1) keyHit(R, 0);
    if (R.turn >= 2 && room.k[1].test(t)) keyHit(R, 1);
    out = R.turn === 1 ? await mentorSay(R, room.plan[0], room.r1[hit1 ? 0 : 1], "replied in role, turn 1")
      : await mentorSay(R, room.plan[1], (R.k2 ? room.wrap[0] : "") + room.wrap[1], "taught the real rule, turn 2");
  }
  if (tok !== S.token) return;
  if (out === "busy" || out === "safety") return undo(R, snap, el, out === "busy" ? text : "");
  if (out != null && R.phase === "task" && R.turn >= 2) taskDone(R);
}
function undo(R, snap, el, text) { // the reply never came: put everything back as it was
  Object.assign(R, { turn: snap.turn, words: snap.words, qs: snap.qs, k1: snap.k1, k2: snap.k2 });
  R.msgs.length = snap.n;
  R.notes.splice(snap.notes).forEach(n => n.el && n.el.remove());
  el.remove(); if (text) $("#msg").value = text;
  signals(); noteCount();
}
function keyHit(R, i) {
  const k = i ? "k2" : "k1"; if (R[k]) return;
  R[k] = true; addNote(R, "Measured", `Key idea reached: ${R.room.kl[i]}.`); signals();
}
async function chipAsk(i) {
  const R = S.R; if (!R || R.busy || R.paused || R.done) return;
  const [q, a] = R.room.chips[i], tok = S.token;
  const snap = { n: R.msgs.length, qs: R.qs, notes: R.notes.length, words: R.words, turn: R.turn, k1: R.k1, k2: R.k2 }, used = R.used.has(i);
  const el = bubble("me", q);
  R.msgs.push({ role: "user", content: q });
  if (!used) { R.used.add(i); R.qs++; addNote(R, "Measured", `Asked a field question: "${q}"`); }
  chips(); signals();
  const back = R.phase === "task";
  const out = await mentorSay(R, `The student tapped a question about the field. Answer it in role in at most 50 words, honestly and simply.${back ? " Then bring them back to your last question in the task." : ""}`, back ? `${a} Now, back to the case.` : a, "answered a field question");
  if (tok !== S.token) return;
  if (out === "busy" || out === "safety") { if (!used) R.used.delete(i); undo(R, snap, el, ""); chips(); }
}
async function hint() {
  const R = S.R; if (!R || R.busy || R.paused || R.phase !== "task") return;
  const tip = R.room.hints[Math.min(R.turn, 1)], tok = S.token;
  const snap = { n: R.msgs.length, qs: R.qs, notes: R.notes.length, words: R.words, turn: R.turn, k1: R.k1, k2: R.k2 };
  const el = bubble("me", "Give me a hint");
  R.msgs.push({ role: "user", content: "Give me a hint, please." });
  R.hints++; addNote(R, "Measured", "Asked for a hint.");
  const out = await mentorSay(R, `The student asked for a hint. Give one small hint toward the next step without giving the answer, in at most 40 words. Idea: ${tip}`, tip, "gave a hint");
  if (tok !== S.token) return;
  if (out === "busy" || out === "safety") { R.hints--; undo(R, snap, el, ""); }
}

/* ===== After the task: Observer, Coach, energy ===== */
function taskDone(R) {
  R.phase = "after";
  addNote(R, "Measured", `Finished the task in ${fmt(R.secs)} with ${plural(R.words, "word")} and ${plural(R.qs, "question")}.`);
  chips();
  $("#after").hidden = false;
  if (isLive()) liveAfter(R);
  else {
    if (S.mode === "try") practiceObserver(R);
    coachShow(R, R.room.tip, R.room.retry); logRow("Coach", "gave one tip and a retry");
  }
  setTimeout(() => view("#coach"), 250);
}
function practiceObserver(R) {
  [R.k1, R.k2].forEach((hit, i) => addNote(R, "Observer (practice)", R.room.notes[i][hit ? 0 : 1]));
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
  aiJSON("Coach", "wrote one tip and a retry", coachPrompt(R)).then(c => {
    if (tok === S.token) coachShow(R, str(c && c.tip) || room.tip, str(c && c.retry) || room.retry);
  }).catch(() => { if (tok === S.token) coachShow(R, room.tip, room.retry); });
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
  bubble("coach", `Retry: ${R.coach.retry}`);
  $("#msg").placeholder = "Your answer to the retry";
  $("#coachFb").textContent = "Answer the retry in the chat box.";
  if (S.mode === "try") $("#msg").focus();
}
async function retryAnswer(text) {
  const R = S.R, room = R.room, tok = S.token, rule = room.check(norm(text));
  let ok = rule, fb = room.fb[rule ? 0 : 1];
  R.retryOn = false; $("#msg").placeholder = "Type your answer";
  setBusy(true);
  const el = bubble("coach", "Thinking…", true);
  if (isLive()) {
    try {
      const c = await aiJSON("Coach", "checked the retry", checkPrompt(R, text));
      if (c && typeof c.ok === "boolean") ok = c.ok;
      if (c && typeof c.feedback === "string" && c.feedback.trim()) fb = clip(c.feedback.trim(), 220);
    } catch (e) { /* the practice rule decides */ }
  } else { await sleep(S.mode === "watch" ? 600 / RP.speed : 500); logRow("Coach", "checked the retry"); }
  if (tok !== S.token) return;
  R.retry = { taken: true, ok };
  setBubble(el, fb); $("#coachFb").textContent = fb; setBusy(false);
  addNote(R, "Measured", "Took the retry."); signals();
}
function retrySkip() {
  const R = S.R; if (!R || R.retry || R.retryOn) return;
  R.retry = { taken: false, ok: false }; coachButtons(false);
  $("#coachFb").textContent = "Skipped. That's fine.";
  addNote(R, "Measured", "Skipped the retry."); signals();
}
function setEnergy(v) {
  const R = S.R; if (!R || R.phase !== "after" || R.done) return;
  R.energy = v; press("#energy [data-act=energy]", String(v));
  const t = `Rated the room: ${ENERGY[v - 1]}.`;
  if (R.eNote) updateNote(R.eNote, t); else R.eNote = addNote(R, "Measured", t);
  $("#energyFb").textContent = ""; signals();
}
function setMore(v) {
  const R = S.R; if (!R || R.phase !== "after" || R.done) return;
  R.more = v; press("#energy [data-act=more]", v ? "1" : "0");
  const t = v ? "Wants more of this: yes." : "Wants more of this: not right now.";
  if (R.mNote) updateNote(R.mNote, t); else R.mNote = addNote(R, "Measured", t);
  $("#energyFb").textContent = ""; signals();
}
async function nextRoom() {
  const R = S.R; if (!R || R.phase !== "after" || R.leaving) return;
  if (!R.energy || R.more == null) {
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
  R.done = true; R.retryOn = false;
  if (S.mode === "watch") { R.secs = NOOR[R.id].secs; signals(); }
  const hits = R.k1 + R.k2 + (R.retry && R.retry.ok ? 1 : 0);
  const quality = S.mode === "watch" ? NOOR[R.id].quality : (R.obs && R.obs.quality) || [2, 3, 4, 5][hits];
  S.res[R.id] = { id: R.id, quality, energy: R.energy, more: R.more, qs: R.qs, words: R.words, secs: R.secs, k: R.k1 + R.k2, retry: R.retry, notes: R.notes };
  window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
  await sleep(reduced() ? 150 : 450);
  if (tok !== S.token) return;
  stamps(); // the stamp lands on the pass
  await sleep(reduced() ? 300 : 1100);
  if (tok !== S.token) return;
  if (S.ri < S.rooms.length - 1) enterRoom(S.ri + 1); else showProfile();
}

/* ===== Safety card ===== */
function openSafety() {
  const R = S.R;
  if (R && !R.paused) { R.secs = R.acc + (Date.now() - R.t0) / 1000; R.acc = R.secs; R.paused = true; }
  if (!$("#safety").open) $("#safety").showModal();
}
function safetyBack() {
  if ($("#safety").open) $("#safety").close();
  const R = S.R; if (R && R.paused) { R.paused = false; R.t0 = Date.now(); }
  if (S.mode === "try" && R) $("#msg").focus();
}
function tick() {
  const R = S.R; if (!R || R.done) return;
  if (S.mode === "watch") { if (RP.on) R.secs = Math.min(R.secs + 0.5 * RP.speed * R.rate, NOOR[R.id].secs - 2); }
  else if (!R.paused) R.secs = R.acc + (Date.now() - R.t0) / 1000;
  signals();
}

/* ===== Scoring (code) ===== */
function score(list) {
  const avg = list.reduce((n, r) => n + r.words, 0) / list.length || 0, dim = { A: 0, R: 0, I: 0, E: 0, S: 0 };
  for (const r of list) {
    r.skill = Math.round((r.quality - 1) / 4 * 100);
    const effort = avg ? Math.min(r.words / avg, 1.5) / 1.5 : 0;
    r.spark = Math.round(100 * (0.5 * (r.energy - 1) / 4 + 0.2 * (r.more ? 1 : 0) + 0.15 * Math.min(r.qs, 2) / 2 + 0.15 * effort));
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
  const line = r => `In the ${ROOM[r.id].place.toLowerCase()} you rated it "${ENERGY[r.energy - 1]}"${r.more ? " and wanted more" : ""}, reached ${r.k} of 2 key ideas${r.qs ? ` and asked ${plural(r.qs, "question")}` : ""}.`;
  return {
    headline: `${major} is a strong place to look next: it joins your ${SIDE[top2[0]]} and ${SIDE[top2[1]]} sides.`,
    top_fit: { major, why: bySpark.map(line) },
    also_consider: cands.slice(1, 3).map(m => `${m}: ${MAJORS[m]}.`),
    per_room: Object.fromEntries(list.map(r => [r.id, QLINE[r.quad]])),
    for_parents: `Your teen tried ${plural(n, "short task")} that mirror real university work. The most energy showed in ${ROOM[best.id].major.toLowerCase()} (rated "${ENERGY[best.energy - 1]}")${n > 1 ? `, the least in ${ROOM[low.id].major.toLowerCase()} (rated "${ENERGY[low.energy - 1]}")` : ""}. These are first impressions from short tasks, not test results. ${major} sits where the strongest interests met. A good next step: ask what they enjoyed most, and let them try the ${major} deep dive in Month 2.`,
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
  S.R = null; S.prof = { sc, text: null };
  stamps(); show("profile");
  $("#pfWho").textContent = S.mode === "watch" ? "Noor's profile (fictional student)" : "Your profile (made-up student)";
  drawChart();
  $("#bars").replaceChildren(...Object.keys(DIMS).map(k => bar(DIMS[k], sc.shape[k], String(sc.shape[k]))));
  $("#school").replaceChildren(...SCHOOL.map(([m, n]) => bar(m, n / 8 * 100, `${n} of 24`)));
  if (S.mode === "watch") { S.prof.text = NOOR_PROFILE; logRow("Guide", "wrote the profile"); status("Replay: a scripted profile, no AI call. The numbers and the chart come from the same code as a live run."); }
  else if (isLive()) { status("The Guide is writing your profile…"); guide(sc, tpl).catch(oops); }
  else { S.prof.text = tpl; logRow("Guide", "wrote the profile from a template"); status("Practice mode: written from a template, no AI. The numbers and the chart come from code."); }
  renderText();
}
async function guide(sc, tpl) {
  const tok = S.token;
  try {
    const o = await aiJSON("Guide", "wrote the profile", guidePrompt(sc), "complex");
    if (tok !== S.token) return;
    S.prof.text = mergeGuide(o, tpl, sc); status("Written by the Guide (live AI). The numbers and the chart come from code.");
  } catch (e) {
    if (tok !== S.token || (e && e.stale)) return;
    S.prof.text = tpl; status("The Guide could not answer, so this text comes from the practice template.");
  }
  renderText();
}
function status(t) { $("#pfStatus").textContent = t; }
function bar(label, pct, val) {
  const fill = h("div", { class: "fill" }); fill.style.width = `${Math.max(2, Math.min(100, pct))}%`;
  return h("div", { class: "bar" }, h("div", { class: "blab" }, h("span", {}, label), h("span", {}, val)), h("div", { class: "track", role: "img", "aria-label": `${label}: ${val}` }, fill));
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
  const X = v => m.l + v / 100 * pw, Y = v => m.t + (1 - v / 100) * ph, ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const add = (tag, a, text) => { const e = document.createElementNS(ns, tag); for (const k in a) e.setAttribute(k, a[k]); if (text != null) e.textContent = text; svg.append(e); return e; };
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
  const quads = [[["Love it,", "keep learning"], m.l + 8, "start", 1], [["Go deeper"], m.l + pw - 8, "end", 1],
    [["Not for now"], m.l + 8, "start", 0], [["A skill,", "not a spark"], m.l + pw - 8, "end", 0]];
  for (const [lines, x, anchor, top] of quads) { // corner first; if a dot sits there, the label moves next to the 60 line
    const n = lines.length - 1, place = y0 => lines.map((s, i) => {
      const yy = y0 + i * 16, w = tw(s, 13), x0 = anchor === "end" ? x - w : x;
      return { s, yy, b: { x0, x1: x0 + w, y0: yy - 12, y1: yy + 3 } };
    });
    const free = ls => !ls.some(l => dots.some(d => hit(d, l.b)));
    let ls = place(top ? m.t + 18 : m.t + ph - 10 - n * 16);
    if (!free(ls)) { const alt = place(top ? Y(60) - 10 - n * 16 : Y(60) + 20); if (free(alt)) ls = alt; }
    ls.forEach(l => { add("text", { x, y: l.yy, "text-anchor": anchor, class: "c-q" }, l.s); boxes.push(l.b); });
  }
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
  box.replaceChildren(svg);
}
function profileText() {
  const t = S.prof.text, list = S.prof.sc.list, li = a => a.map(x => `- ${x}`);
  return [`${BRAND}: ${S.mode === "watch" ? "Noor's profile (fictional student)" : "profile of a made-up student"}`, "", t.headline, "",
    `Top fit: ${t.top_fit.major}`, ...li(t.top_fit.why), "", "Rooms:",
    ...li(list.map(r => `${ROOM[r.id].major}: Skill ${r.skill}, Spark ${r.spark} (${r.quad}). ${t.per_room[r.id] || ""}`.trim())), "",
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

/* ===== Watch Noor: the replay engine ===== */
function startWatch() {
  setup("watch", ROOMS.map(r => r.id));
  enterRoom(0);
  RP.q = S.rooms.flatMap(id => NOOR[id].steps); RP.i = 0; RP.on = true;
  rpButtons(); rpSchedule(1500);
}
function rpSchedule(ms) { clearTimeout(RP.t); if (RP.on && RP.i < RP.q.length) RP.t = setTimeout(() => rpStep().catch(oops), ms / RP.speed); }
async function rpStep() {
  if (RP.busy || RP.i >= RP.q.length || S.mode !== "watch") return;
  const tok = S.token, step = RP.q[RP.i++];
  RP.busy = true;
  let wait = 1200;
  try { wait = await rpDo(step, tok); } finally { if (tok === S.token) Object.assign(RP, { busy: false, skip: false, manual: false }); }
  if (tok !== S.token) return;
  if (RP.i >= RP.q.length) RP.on = false;
  rpButtons(); rpSchedule(wait);
}
async function rpDo([type, arg], tok) {
  const R = S.R, read = () => 1500 + ($$("#chat .msg").pop() || { textContent: "" }).textContent.length * 24;
  switch (type) {
    case "say": await typeInto(arg); if (tok !== S.token) return 0; $("#msg").value = ""; await studentTurn(arg); return read();
    case "obs": addNote(R, "Observer (replay)", arg); logRow("Observer", "wrote a note"); return 1700;
    case "skip": view("#coach"); retrySkip(); return 1400;
    case "retry":
      view("#coach"); retryStart(); await sleep(900 / RP.speed); if (tok !== S.token) return 0;
      await typeInto(arg); if (tok !== S.token) return 0; $("#msg").value = ""; await studentTurn(arg); return 2400;
    case "chip": view("#chips"); await chipAsk(arg); return read();
    case "energy": view("#energy"); setEnergy(arg); return 1100;
    case "more": setMore(arg); view("#realday"); return 2600;
    case "next": view("#nextBtn"); await sleep(600 / RP.speed); if (tok !== S.token) return 0; await nextRoom(); return 1600;
  }
  return 1000;
}
async function typeInto(text) {
  const ta = $("#msg"), tok = S.token;
  ta.value = "";
  if (reduced()) { ta.value = text; await sleep(500 / RP.speed); return; }
  for (let i = 1; i <= text.length; i++) {
    while (!RP.on && !RP.skip && !RP.manual) { await sleep(120); if (tok !== S.token) return; }
    if (RP.skip || RP.manual) { ta.value = text; break; }
    ta.value = text.slice(0, i); ta.scrollTop = ta.scrollHeight;
    await sleep(26 / RP.speed);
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
  if (RP.on && !RP.busy) rpSchedule(300); else if (!RP.on) clearTimeout(RP.t);
}
function rpNext() {
  if (S.mode !== "watch") return;
  if (RP.busy) { RP.skip = true; return; }
  clearTimeout(RP.t); RP.manual = true; rpStep().catch(oops);
}

/* ===== Actions ===== */
function openConsent() {
  if ($("#safety").open) return;
  connect();
  $("#cAgree").checked = false;
  $$("#consent [name=room]").forEach(c => (c.checked = true));
  $("#cLive").textContent = live === "on" || live === "connecting" ? "Live AI runs on your own Claude account. The first time, Claude asks you to allow it."
    : "Live AI is not available on this page, so this runs in practice mode: scripted replies, no AI.";
  consentCheck();
  $("#consent").showModal();
}
function consentCheck() {
  const rooms = $$("#consent [name=room]:checked").length, ok = $("#cAgree").checked;
  $("#cStart").disabled = !(rooms && ok);
  $("#cFb").textContent = !rooms ? "Pick at least one room." : !ok ? "Tick the box above to start." : "";
}
function startTry() { // the first live AI call happens inside this click
  const ids = $$("#consent [name=room]:checked").map(c => c.value);
  if (!ids.length || !$("#cAgree").checked) return consentCheck();
  $("#consent").close();
  setup("try", ROOMS.map(r => r.id).filter(id => ids.includes(id)));
  enterRoom(0);
}
function wipe(msg) { reset(); show("home"); if (msg) toast(msg); }
const ACT = {
  home: () => wipe(""), watch: startWatch,
  try: () => { if ($("#consent").open) return; RP.resume = S.mode === "watch" && RP.on; if (RP.resume) rpToggle(); openConsent(); },
  cancel: () => $("#consent").close(),
  start: startTry, hint, chip: b => chipAsk(+b.dataset.i), retry: retryStart, skip: retrySkip,
  energy: b => setEnergy(+b.dataset.v), more: b => setMore(b.dataset.v === "1"), next: nextRoom,
  tab: b => showTab(b.dataset.v), aud: b => { S.aud = b.dataset.v; if (S.prof) renderText(); },
  copy: copyProfile, delete: () => wipe("Deleted. Nothing was stored anywhere."),
  again: () => (S.mode === "watch" ? startWatch() : (wipe(""), openConsent())),
  "safe-back": safetyBack, "safe-end": () => { $("#safety").close(); wipe("Session ended. Take care of yourself."); },
  "rp-play": rpToggle, "rp-next": rpNext, "rp-speed": () => { RP.speed = RP.speed === 1 ? 2 : 1; rpButtons(); }, "rp-restart": startWatch,
};
const ROOM_ACTS = new Set(["hint", "chip", "retry", "skip", "energy", "more", "next"]);
function onClick(e) {
  const b = e.target.closest("[data-act]"); if (!b || b.disabled) return;
  const act = b.dataset.act;
  if (b.tagName === "A") e.preventDefault();
  if (S.mode === "watch" && ROOM_ACTS.has(act) && !$("#room").hidden) return toast("This is a replay. To play yourself, use Try it yourself.");
  if (ACT[act]) safe(() => ACT[act](b));
}

/* ===== Start ===== */
function init() {
  $$("[data-brand]").forEach(e => (e.textContent = BRAND));
  $$("[data-tagline]").forEach(e => (e.textContent = TAGLINE));
  if (PUBLIC_URL) { const p = $("#pubLink"); p.hidden = false; p.replaceChildren("Public page: ", h("a", { href: PUBLIC_URL, target: "_blank", rel: "noopener" }, PUBLIC_URL)); }
  $("#sigs").replaceChildren(...SIGNALS.map(([k]) => h("div", { class: "sig" }, h("dt", {}, k), h("dd", {}, "")))); // label + value pairs
  totals(); noteCount();
  document.addEventListener("click", onClick);
  $("#composer").addEventListener("submit", e => { e.preventDefault(); safe(send); });
  $("#msg").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); safe(send); } });
  $("#consent").addEventListener("change", consentCheck);
  $("#consent").addEventListener("close", () => { if (RP.resume && S.mode === "watch" && !RP.on) rpToggle(); RP.resume = false; });
  $("#safety").addEventListener("cancel", e => { e.preventDefault(); safe(safetyBack); });
  const mq = matchMedia("(max-width: 859.98px)"), place = () => (mq.matches ? $("#nbmBody") : $("#side")).append($("#nb"));
  if (mq.addEventListener) mq.addEventListener("change", place); else mq.addListener(place);
  place();
  let raf = 0;
  addEventListener("resize", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => safe(drawChart)); });
  setInterval(() => safe(tick), 500);
  connect();
}
try { init(); } catch (err) { console.warn("Tryversity could not start:", err); const f = document.getElementById("fatal"); if (f) f.hidden = false; }
})();
