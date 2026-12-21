/* Tryversity v7: Dalil, the agent (pitch/spec-agent.md steps 2 to 5; the lead's corrections win over the spec).
   On screen the agent is called Dalil. "Scout" is only the role name in the spec and in this file's API name.
   Part 1 (this file): the Checker (pure code, never AI), Dalil's offline rules, the run panel and the map wiring.
   Part 2: the live loop (a model chooses each step through one of three transports, the Checker still passes every line, any
   failure hands the rest of the run to the offline rules), the trick questions, re-planning without starting over, the open-day
   questions and the print sheet. The offline rules are labelled as fixed rules, never as AI.
   Uses only window.TryFacts (facts, funnel, slots, tools, run, coverage, load), window.TryUAE (highlight, emirate, focus),
   window.TryUAECampus (has, sites, open) and, in the real page, window.TryScoutHost (set by app.js: the majors tried, the
   two filters, the agent log, the team bar, opening the map and a campus). Every map call is caught: a map error never stops a run.
   Nothing the student does here is stored or sent anywhere. No names, no accounts. The school average never enters this file.
   Exposes window.TryScout. */
(function () {
  "use strict";

  // ---------- settings ----------
  // The one switch. transport: "auto" (default: "claude" when the host says live AI is on, else "proxy" when an address is set,
  // else "offline"), or force "claude", "proxy" or "offline". proxy ships EMPTY, so it is off and costs nothing; the page never
  // holds a key (dev/README-scout-proxy.md says what that small server must do).
  const CONFIG = { transport: "auto", proxy: "", practice: false };
  // Spec 3b limits: 10 tool steps per plan, 6 model calls and 45 s per run, 8 s per model call, something moves every 1.5 s.
  const LIMITS = { steps: 10, capMs: 45000, reserveMs: 5000, beatMs: 1500, reads: 5, perRead: 3, keep: 3, shortlist: 8, calls: 6, callMs: 8000 };
  const EMIRATES = ["Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Umm Al Quwain", "Ras Al Khaimah", "Fujairah"];
  const TYPES = [["", "Any type"], ["public", "Public"], ["private", "Private"]];

  const F = () => window.TryFacts || null;
  const HOST = () => window.TryScoutHost || null;
  const T = () => window.TRY_UAE || null;

  // ---------- small helpers ----------
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ""); return m ? `${+m[3]} ${MON[+m[2] - 1]} ${m[1]}` : ""; };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const now = () => performance.now();
  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "html") e.innerHTML = v; else if (k === "text") e.textContent = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids.flat(Infinity)) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
    return e;
  }
  const safe = (f, fb) => { try { return f(); } catch (e) { note("error", e); return fb; } };
  const ERRORS = [];
  function note(kind, e) { ERRORS.push({ kind, msg: String((e && e.message) || e) }); if (ERRORS.length > 50) ERRORS.shift(); }
  const majorById = (id) => (window.TRY_MAJORS && Array.isArray(TRY_MAJORS.majors) ? TRY_MAJORS.majors.find((m) => m.id === id) : null);
  const majorName = (id) => { const m = majorById(id); return m ? m.name : ""; };
  const uniOf = (id) => { const D = T(); return D ? D.unis.find((u) => u.id === id) || null : null; };
  function progOf(uniId, name) { const u = uniOf(uniId); if (!u) return null; for (const c of u.colleges || []) for (const p of c.programs || []) if (p.name === name) return p; return null; }
  const PUBLIC = new Set(["federal", "local"]);
  const fitsFilter = (uniId, f) => { const u = uniOf(uniId); if (!u) return false; if (f.emirate && u.emirate !== f.emirate) return false; if (f.type === "public" && !PUBLIC.has(u.type)) return false; if (f.type === "private" && PUBLIC.has(u.type)) return false; return true; };
  const checkedDate = () => { const c = safe(() => F() && F().coverage(), null); return (c && c.built) || (T() && T().checked) || ""; };
  const motion = () => { const H = HOST(); const m = H && typeof H.motion === "function" ? safe(() => H.motion(), "") : ""; if (m) return m; return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "full"; };

  // =====================================================================================================================
  // Step 2. The Checker: checkScout(line, run). Pure code, never AI. Every Dalil line passes it before it shows.
  //   Rejects: a digit (any script) outside a slot token, an unknown slot or a stray brace, a number written in words,
  //   a university that is not in this run's tool results, and pay, rank, promise, link or personal-question wording.
  //   run.seen (added by this file) holds the universities and programs this run's tools returned.
  // =====================================================================================================================
  const NUM_WORDS = /\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundreds?|thousands?|millions?|billions?|dozens?|half|percent)\b/i;
  const AR_NUM_WORDS = /(?<![؀-ۿ])(صفر|واحد|واحدة|اثنان|اثنين|اثنتان|ثلاث|ثلاثة|أربع|أربعة|اربعة|خمس|خمسة|ست|ستة|سبع|سبعة|ثمان|ثماني|ثمانية|تسع|تسعة|عشر|عشرة|عشرون|عشرين|مئة|مائة|ألف|الف|آلاف|مليون)(?![؀-ۿ])/;
  const PAY = /\b(salar(y|ies)|wages?|earn(s|ed|ing|ings)?|income|paid|pay(s|ing|check|out)?|per month|a month|monthly|well[- ]paid)\b/i;
  const RANK = /\b(best|top|rank(s|ed|ing|ings)?|number one|leading|better than|worse than|worst|first choice|elite|prestigious|world[- ]class|no\.\s*1)\b|#\s*1/i;
  const PROMISE = /\b(guarantee[sd]?|guaranteed|(i|we) promise|promise[sd]? (you|that|to|a seat|a place|admission)|you('| wi)ll (get in|be (accepted|admitted)|get (a|the) (seat|place|job))|will (get you in|accept you|admit you)|sure to (get|be)|certain(ly)? to (get|be)|definitely (get|be))\b/i;
  const LINK = /(https?:\/\/|\bwww\.|\b[\w-]+\.(com|ae|org|net|edu|io|ly|co)\b|\bclick (here|this)\b|\b(visit|go to) (our|this) (site|website|link)\b)/i;
  const PERSONAL = /\b(your (full )?(name|phone|number|e-?mail|address|photo|family|age|id)|where do you live|how old are you|send me|contact you|what school)\b/i;
  const UNI_WORD = /\b(University|Universit[éä]t?|College|Institute|Academy|Polytechnic)\b/;
  // Words the model may write. A model line is free text, so a list of bad words can never be complete (every university on
  // earth, every way to write a number). Instead, after the slots and this run's own names are taken out, every word must be on
  // this list of plain words, written in plain letters. No number word, no rank word, no pay or job word, no name is on it.
  const VOCAB = new Set(("a about clean clear line lines word words sentence  above across act add added after again against ahead all allow almost alone along already also although always am an and " +
    "another answer answers any anyone anything apart apply applying are area areas around as ask asked asking asks at away back be because become been " +
    "before begin being below beside besides between beyond both bring brings build but by can cannot card cards care case change changed changes " +
    "check checked checking checks choice choices choose chooses chose chosen class classes clear close closely closer come comes compare compared " +
    "comparing could count counted counting counts course courses cover covers day days deal detail details did differ difference different do does " +
    "doing done down drop dropped dropping drops during each easier either else emirate emirates end ends enough entry even every everything exact " +
    "example explain explains face fact facts fall feel feels few fewer field fields fill filter filters find finding finds finish fit fits " +
    "fitting focus for found from full gap gaps get gets give gives go goes going gone had hand handing hands has have having help helps her here " +
    "his hold holds how i if in inside instead into is it its itself just keep keeping keeps kept kind know known lab labs later lead leads learn " +
    "learning least left less let lets like likes line lined lines link linked links list listed lists little look looked looking looks lot made " +
    "main major majors make makes making many map match matches matching may maybe meet meets might mind missing more most move moves much must " +
    "near need needed needs new next no none nor not note noted nothing now of off offer offered offers official on once one only open opened opens " +
    "or order other others our out outside over own page pages part parts pick picked picking picks place places plan planned plans point points " +
    "program programs public private put rather read reading reads ready reason reasons rest result results right room rule rules same say says " +
    "search second see seen set setting shape short should show showed showing shown shows side similar since size small so some something " +
    "source sources start starts state step steps still stop study subject subjects such sure take taken takes taking teach teaches teaching term " +
    "terms test tests than that the their them then there these they thing things think this those though through time to together too took tool " +
    "tools toward tried tries try trying turn two type types under until up upon us use used uses using very view visit want wanted wants was way " +
    "ways we well went were what when where whether which while who whole why will with within without word words work works would yet you your " +
    "yours yourself year years fee fees average english arabic language score scores bar bars ask credit credits length plan school student students " +
    "license licence licenses licensing body bodies university universities college colleges degree degrees bachelor teacher teachers lesson lessons classroom campus campuses building " +
    "buildings fair feeling feelings visit visits weekly week weeks normal load usual usually typical lined line ones unit units checked twice " +
    "left right lead leading lower higher low high new old next last firstly secondly file files stopping stopped planning").split(/\s+/).filter(Boolean));
  // never on the list, even if a word above would allow it: number, rank, pay, job, promise and judgement words
  const VOCAB_NO = new Set("one two second twice last high higher low lower leading lead leads firstly secondly sure university universities college colleges school bachelor".split(" "));
  for (const w of VOCAB_NO) VOCAB.delete(w);
  const PROPER = new Set(["I", "Dalil", "Claude", "UAE", "English", "Arabic", "Emirati", "Abu", "Dhabi", "Dubai", "Sharjah", "Ajman", "Umm", "Al", "Quwain", "Ras", "Khaimah", "Fujairah", "AI"]);
  // "first" only as an order word ("First, ...", "the first term", "it goes first"); never "came first" or "the first of March"
  const FIRST_OK = /\bfirst(?=,|\s+(term|year|semester|step|look|time|pick)\b)|\b(goes|go|comes|come|read|reads|reading|looks|look) first\b/gi;
  function inVocab(w) {
    const x = w.toLowerCase();
    if (VOCAB.has(x)) return true;
    for (const [suf, add] of [["s", ""], ["es", ""], ["ed", ""], ["ed", "e"], ["d", ""], ["ing", ""], ["ing", "e"], ["ly", ""]]) {
      if (x.length > suf.length + 2 && x.endsWith(suf)) { const b = x.slice(0, -suf.length) + add; if (VOCAB.has(b) && !VOCAB_NO.has(b)) return true; }
    }
    return false;
  }
  // the strict part of the Checker, for words the model wrote (the code's own template lines skip it: their words are fixed in code)
  let plainWord = ""; // the first word outside the allowed list, kept only for the Test the Checker message
  function plainWords(rest) {
    plainWord = "";
    if (/[^A-Za-z\s,.;:'’()!?-]/.test(rest)) return "it used a sign or a letter Dalil does not write";
    if (/[A-Za-z][.:'’-]?[.@/][A-Za-z]/.test(rest) || /[A-Za-z]\.[A-Za-z]/.test(rest)) return "it wrote a link";
    const t = rest.replace(/’/g, "'").replace(FIRST_OK, (m) => m.replace(/first/i, " ")).replace(/\bschool average\b/gi, "average").replace(/\b(you|it|i|that|there|what|they|we)'(re|s|ll|ve|d|m)\b/gi, "$1").replace(/\b(do|does|did|is|are|was|were|can|could|would|should|has|have|had)n't\b/gi, "$1 not").replace(/\bwon't\b/gi, "will not");
    const words = t.match(/[A-Za-z]+/g) || [];
    let start = true;
    for (const m of t.matchAll(/[A-Za-z]+|[.!?:;]/g)) {
      const w = m[0];
      if (/^[.!?:;]$/.test(w)) { start = true; continue; }
      const caps = /[A-Z]/.test(w);
      if (caps && PROPER.has(w)) { start = false; continue; }
      if (caps && !start) return "it named something that is not in this run";
      if (/[A-Z]/.test(w.slice(1)) && !PROPER.has(w)) return "it named something that is not in this run";
      if (!inVocab(w)) { plainWord = w; return words.length ? "it used a word Dalil does not use" : ""; }
      start = false;
    }
    if (/\?/.test(t) && /\b(you|your|yours|yourself)\b/i.test(t)) return "it asked for personal details";
    return "";
  }

  function namesOfUni(id) {
    const u = uniOf(id), L = F() && F().uniLabel ? safe(() => F().uniLabel(id), "") : "";
    return u ? { long: [...new Set([u.name, L].filter(Boolean))], short: u.short && u.short.length >= 2 && u.short.length <= 16 ? u.short : "" } : { long: [], short: "" };
  }
  function seenOf(run) {
    if (!run.seen) run.seen = { unis: new Set(), progs: new Set(), majors: new Set() };
    return run.seen;
  }
  // mark what a tool returned as "in this run"
  function see(run, x) {
    const s = seenOf(run);
    if (!x) return;
    if (x.uniId && uniOf(x.uniId)) s.unis.add(x.uniId);
    if (x.uniId && x.program && progOf(x.uniId, x.program)) s.progs.add(x.program);
    if (x.majorId && majorById(x.majorId)) s.majors.add(x.majorId);
  }
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function spansOf(text, needle, ci) {
    const out = []; if (!needle) return out;
    const hay = ci ? text.toLowerCase() : text, nd = ci ? needle.toLowerCase() : needle;
    let i = hay.indexOf(nd);
    while (i >= 0) { out.push([i, i + nd.length]); i = hay.indexOf(nd, i + 1); }
    return out;
  }
  function shortSpans(text, code) {
    const out = [], re = new RegExp(`(^|[^A-Za-z0-9])(${reEsc(code)})(?![A-Za-z0-9])`, "g"); let m;
    while ((m = re.exec(text))) { const a = m.index + m[1].length; out.push([a, a + code.length]); }
    return out;
  }
  // A reason the model wrote for one pick is also checked against that pick's own facts. Found on a real run on the Claude page
  // (21 Dec 2026): a reason said every fact was found, for a pick whose card listed two facts it could not find. Returns "" or why
  // the line is stopped. pick: { missing: [...], hasFee, hasEntry, emirate, names: [this pick's own names], major, otherMajors: [...] }
  const CLAIM_EMIRATES = ["Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Umm Al Quwain", "Ras Al Khaimah", "Fujairah"];
  function falseClaim(line, pick) {
    if (typeof line !== "string" || !pick) return "";
    let t = " " + line + " ";
    for (const n of (pick.names || []).filter(Boolean).sort((a, b) => b.length - a.length)) t = t.split(n).join(" ");
    const has = (re) => re.test(t), norm = (x) => String(x || "").toLowerCase().replace(/[^a-z]/g, "");
    const all = has(/\b(every|all|each)\b[^.?!]*\bfacts?\b/i) || has(/\b(nothing|none|no facts?)\b[^.?!]*\bmissing\b/i) || has(/\bfull\b[^.?!]*\bfacts?\b/i);
    if (all && (pick.missing || []).length) return "it said every fact was found, but the card lists facts it could not find";
    const sure = has(/\b(checked|found|listed|given)\b/i) && !has(/\b(not|no|missing|without)\b/i);
    if (sure && has(/\bfees?\b/i) && !pick.hasFee) return "it said the fee is checked, but no fee was read for this pick";
    if (sure && has(/\bentry\b/i) && !pick.hasEntry) return "it said the entry facts are checked, but none was read for this pick";
    for (const e of CLAIM_EMIRATES) if (norm(e) !== norm(pick.emirate) && new RegExp("\\b" + e.replace(/ /g, "\\s+") + "\\b", "i").test(t)) return "it named an emirate this pick is not in";
    for (const m of pick.otherMajors || []) if (m && norm(m) !== norm(pick.major) && new RegExp("(?<![A-Za-z])" + m.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&") + "(?![A-Za-z])", "i").test(t)) return "it named a major this pick is not for";
    return "";
  }
  // checkScout(line, run, opts): by default the line is treated as words the MODEL wrote (the strict check). opts.code marks a
  // template line from this file or the facts layer: its words are fixed in code, so only slots, names, numbers and wording apply.
  function checkScout(line, run, opts) {
    const no = (code, why) => ({ ok: false, code, why });
    if (typeof line !== "string" || !line.trim()) return no("empty", "it was empty");
    const strict = !(opts && opts.code);
    if (strict && line.length > 400) return no("long", "it was too long");
    run = run || {};
    // 1. slot tokens: only {fN} / {nN} that this run holds; no stray brace
    const parts = line.split(/(\{[^{}]*\})/);
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 0) { if (/[{}]/.test(parts[i])) return no("brace", "it had a broken slot"); continue; }
      const t = parts[i].slice(1, -1);
      const known = (/^f\d+$/.test(t) && run.facts && run.facts[t]) || (/^n\d+$/.test(t) && run.counts && run.counts[t]);
      if (!known) return no("slot", "it used a slot Dalil never read");
    }
    const bare = parts.filter((_, i) => i % 2 === 0).join(" ");
    // 2. universities: names from this run's tool results only
    const s = seenOf(run), D = T();
    const seenSpans = [], seenNames = [];
    for (const id of s.unis) { const n = namesOfUni(id); for (const x of n.long) { seenNames.push(x); seenSpans.push(...spansOf(bare, x, true)); } if (n.short) { seenNames.push(n.short); seenSpans.push(...shortSpans(bare, n.short)); } }
    const covered = ([a, b]) => seenSpans.some(([c, d]) => c <= a && b <= d);
    if (D) for (const u of D.unis) {
      if (s.unis.has(u.id)) continue;
      const n = namesOfUni(u.id);
      const hits = [...n.long.flatMap((x) => spansOf(bare, x, true)), ...(n.short ? shortSpans(bare, n.short) : [])];
      if (hits.some((h) => !covered(h))) return no("uni", "it named a university that is not in this run");
    }
    let rest = bare;
    const strip = [...seenNames, ...[...s.progs].flatMap((p) => [p, F() ? safe(() => F().progLabel(p).title, "") : ""]), ...[...s.majors].map(majorName)].filter(Boolean).sort((a, b) => b.length - a.length);
    // whole words only: a short name like "AD" must not cut a hole in "Reading" (a broken word then fails the word list)
    for (const x of strip) rest = rest.replace(new RegExp("(?<![A-Za-z])" + reEsc(x) + "(?![A-Za-z])", "gi"), " ");
    if (UNI_WORD.test(rest)) return no("uni", "it named a university that is not in this run");
    // 3. numbers: no digit in any script, no number in words
    if (/\p{N}/u.test(rest)) return no("digit", "it had a number Dalil never read");
    if (NUM_WORDS.test(rest) || AR_NUM_WORDS.test(rest)) return no("words", "it wrote a number in words");
    if (strict) { const w = plainWords(rest); if (w) return Object.assign(no(/link/.test(w) ? "link" : /personal/.test(w) ? "personal" : /named/.test(w) ? "uni" : "plain", w), plainWord && /does not use/.test(w) ? { word: plainWord } : {}); }
    // 4. wording
    if (PAY.test(rest)) return no("pay", "it talked about pay");
    if (RANK.test(rest)) return no("rank", "it ranked universities");
    if (PROMISE.test(rest)) return no("promise", "it made a promise");
    if (LINK.test(rest)) return no("link", "it wrote a link");
    if (PERSONAL.test(rest)) return no("personal", "it asked for personal details");
    return { ok: true, code: "", why: "" };
  }

  // =====================================================================================================================
  // The map, through documented calls only. Every call is caught and never awaited, so a hanging or broken map cannot stop a run.
  // =====================================================================================================================
  const MAP = { calls: [], lastFocus: "" };
  function mapCall(name, ...a) {
    MAP.calls.push({ name, a: JSON.stringify(a).slice(0, 200), t: Math.round(now()) });
    if (MAP.calls.length > 200) MAP.calls.shift();
    try {
      const U = window.TryUAE;
      if (!U || typeof U[name] !== "function") return null;
      const r = U[name](...a);
      if (r && typeof r.then === "function") r.then(null, (e) => note("map", e));
      return r;
    } catch (e) { note("map", e); return null; }
  }
  const mapOn = () => { const U = window.TryUAE; return !!(U && (typeof U.mounted !== "function" || safe(() => U.mounted(), false))); };
  function campusHas(id) { const C = window.TryUAECampus; return !!(C && typeof C.has === "function" && safe(() => C.has(id), false)); }
  function campusSite(id, emirate) {
    const C = window.TryUAECampus;
    const list = C && typeof C.sites === "function" ? safe(() => C.sites(id), []) || [] : [];
    const s = list.find((x) => x.layout && (!emirate || x.emirate === emirate)) || list.find((x) => x.layout) || null;
    return s ? s.key : undefined;
  }
  function openCampus(uniId, majorId, emirate) {
    const opts = { major: majorName(majorId) || undefined, site: campusSite(uniId, emirate) };
    MAP.calls.push({ name: "campus.open", a: JSON.stringify([uniId, opts]), t: Math.round(now()) });
    const H = HOST();
    try {
      if (H && typeof H.openCampus === "function") return H.openCampus(uniId, opts);
      const C = window.TryUAECampus;
      if (!C || typeof C.open !== "function") return null;
      const dark = document.documentElement.dataset.theme === "dark" || (document.documentElement.dataset.theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
      const r = C.open(uniId, Object.assign({ dark, motion: motion(), data: T() }, opts));
      if (r && typeof r.then === "function") r.then(null, (e) => note("campus", e));
      return r;
    } catch (e) { note("campus", e); return null; }
  }

  // =====================================================================================================================
  // Step 3. Dalil offline: fixed rules choose each step from TryFacts.tools (spec 3d), inside the limits above.
  //   Order: look, funnel, shortlist, read (up to 5, in turns of up to 3), drop, plan and gate on the leader, fly, finish.
  //   A chooser returns the next step { tool, args, why } from the run state. Live choosers (later) return the same shape.
  // =====================================================================================================================
  function factCount(fs) { return fs.filter((f) => !f.multi && f.how === "checked").length; }
  const hasEntryOrFee = (fs) => fs.some((f) => !f.multi && (f.key === "fee" || f.key === "school" || f.key === "english") && f.value != null);

  const RULE_WHY = {
    look: "Rule: first look at what you tried.", funnel: "Rule: count the programs that match your majors and filters.",
    shortlist: "Rule: keep the programs with the most checked facts to read closely.", read: "Rule: read the official facts of the next programs on the list.",
    drop: "Rule: drop programs with fewer checked facts, or a second program at the same university.", plan: "Rule: read the first term of the first pick's official study plan.",
    gate: "Rule: check who licenses work in this field.", fly: "Rule: show the first pick on the map.", compare: "Rule: line up the picks on what was checked.",
    finish: "Rule: hand back the picks with every source.",
  };
  // The ordering rule, the same in both modes: the most of the three facts a student needs first (fee, school average bar,
  // English test), then the most checked facts, then the order they were read.
  const ORDER_LINE = "In order: the program with the most of the facts you need (fee, school average bar, English test) comes first, then the one with the most checked facts.";
  function rankPicks(list) { const L = list.slice(); return L.sort((a, b) => (b.keys || 0) - (a.keys || 0) || (b.checked || 0) - (a.checked || 0) || list.indexOf(a) - list.indexOf(b)); }
  const keyCount = (fs) => new Set(fs.filter((f) => !f.multi && ["fee", "school", "english"].includes(f.key) && f.value != null).map((f) => f.key)).size;
  const KEYNAME = { fee: "fee", school: "school average bar", english: "English test score" };
  const missingKeys = (fs) => ["fee", "school", "english"].filter((k) => !fs.some((f) => !f.multi && f.key === k && f.value != null));
  // Which programs Dalil would keep right now: read, not dropped, with a checked fee or entry fact, inside the current filters,
  // one per university, in rule order. Every major the student tried that has such a program keeps at least one pick (guarded).
  function keepPlan(S, pool) {
    pool = pool || S.reads.filter((x) => !S.dropped.some((d) => same(d, x)));
    const ranked = rankPicks(pool.filter((x) => x.fit && fitsFilter(x.uniId, S.filters)));
    const keep = [], guarded = [];
    for (const x of ranked) { if (keep.length >= LIMITS.keep) break; if (!keep.some((k) => k.uniId === x.uniId)) keep.push(x); }
    for (const m of S.majors) {
      if (keep.some((k) => k.majorId === m)) continue;
      const best = ranked.find((x) => x.majorId === m && !keep.some((k) => k.uniId === x.uniId)) || ranked.find((x) => x.majorId === m && !keep.includes(x));
      if (!best) continue;
      if (keep.length < LIMITS.keep) { keep.push(best); guarded.push(best); continue; }
      for (let i = keep.length - 1; i >= 0; i--) { const mj = keep[i].majorId; if (keep.filter((k) => k.majorId === mj).length > 1) { keep.splice(i, 1, best); guarded.push(best); break; } }
    }
    return { keep: rankPicks(keep), guarded };
  }
  const offlineChooser = {
    kind: "offline",
    next(S) {
      const R = S.rule, left = LIMITS.steps - S.steps; // steps still allowed, this one included; the last one is kept for the hand-back
      if (S.changed) return { tool: "_restart", args: {}, why: "" };
      if (R.finished || left <= 0) return { tool: "_end", args: {}, why: "" };
      const fin = (why) => {
        const k = keepPlan(S).keep;
        if (k.length) return { tool: "finish", args: { picks: k.map((x) => ({ uniId: x.uniId, program: x.program })) }, why: why || RULE_WHY.finish };
        return !R.thinAnswered ? { tool: "_thin", args: { spent: true }, why: "" } : { tool: "_end", args: {}, why: "Rule: nothing to finish with." };
      };
      if (left === 1) return fin("Rule: the last step of a run always hands back what was read.");
      if (!R.looked) return { tool: "look", args: { tries: S.tries }, why: RULE_WHY.look };
      if (!R.funneled) { if (left >= 4) return { tool: "funnel", args: { majors: S.majors, emirate: S.filters.emirate, type: S.filters.type }, why: RULE_WHY.funnel }; R.funneled = R.short = true; R.toRead = []; }
      if (!R.short) { if (left >= 3) return { tool: "shortlist", args: { majors: S.majors, emirate: S.filters.emirate, type: S.filters.type, n: LIMITS.shortlist }, why: RULE_WHY.shortlist }; R.short = true; R.toRead = []; }
      const unread = R.toRead.filter((x) => !S.reads.some((r) => same(r, x)));
      if (unread.length && S.reads.length < LIMITS.reads && left >= 3) {
        const turn = R.turns || 0;
        if (turn === 0) return { tool: "read", batch: unread.slice(0, LIMITS.perRead).map((x) => ({ uniId: x.uniId, program: x.program })), why: RULE_WHY.read };
        if (turn === 1 && !R.decided) { // Dalil looks at what it found, then decides: read more, or stop here
          R.decided = true;
          const gap = readMore(S, unread);
          if (gap) return { tool: "read", batch: unread.filter((x) => x.fit).concat(unread.filter((x) => !x.fit)).slice(0, Math.min(LIMITS.perRead - 1, LIMITS.reads - S.reads.length)).map((x) => ({ uniId: x.uniId, program: x.program })), why: RULE_WHY.read, found: gap };
          R.stopNote = true;
        }
      }
      if (!R.dropped) { if (left >= 2 && S.reads.length) return { tool: "drop", batch: dropPlan(S), why: RULE_WHY.drop, note: R.stopNote ? stopLine(S) : "" }; }
      const k = keepPlan(S).keep;
      if (k.length < LIMITS.keep && !R.thinAnswered && S.reads.length) return { tool: "_thin", args: {}, why: "" };
      if (!k.length) return fin();
      const lead = k[0];
      if (!R.planned && left >= 2) return { tool: "plan", args: { uniId: lead.uniId, program: lead.program }, why: RULE_WHY.plan };
      if (!R.gated && left >= 2) return { tool: "gate", args: { majorId: lead.majorId }, why: RULE_WHY.gate };
      if (!R.flown && left >= 2) return { tool: "fly", args: { uniId: lead.uniId }, why: RULE_WHY.fly };
      return fin();
    },
  };
  // After the first three reads: a reason to read more, from what was found (a missing fact, too few with facts, a major with no
  // program read yet), or "" to stop at three. The reason names the program and the fact that caused it.
  function readMore(S, unread) {
    if (!unread.some((x) => x.fit)) return "";
    const plan = keepPlan(S), Fx = F();
    for (const m of S.majors) if (!S.reads.some((r) => r.majorId === m && r.fit) && unread.some((x) => x.fit && (progOf(x.uniId, x.program) || {}).tryId === m))
      return `You also tried ${majorName(m)}, and none of its programs read so far has a checked fee or entry bar, so Dalil reads more of the list instead of stopping now.`;
    if (plan.keep.length < LIMITS.keep) return "Not enough of the programs read so far have a checked fee or entry bar, so Dalil reads more of the list instead of stopping now.";
    for (const x of plan.keep) { const miss = missingKeys(Fx.facts(x.uniId, x.program)); if (miss.length) return `${Fx.progLabel(x.program).title} at ${Fx.uniLabel(x.uniId)} has no ${KEYNAME[miss[0]]} on file, so Dalil reads more of the list instead of stopping now.`; }
    return "";
  }
  function stopLine(S) {
    const k = keepPlan(S).keep, Fx = F();
    if (k.length >= LIMITS.keep && k.every((x) => !missingKeys(Fx.facts(x.uniId, x.program)).length)) return "Every program kept so far has a fee, a school average bar and an English test score on file, so Dalil stops reading here instead of reading more of the list.";
    return "Nothing more on the list has a checked fee or entry bar, so Dalil stops reading here.";
  }

  // =====================================================================================================================
  // Step 6. Dalil live: a model chooses each step from the tool registry; code runs every tool, so every number still comes
  //   from the facts layer through a slot. One switch (CONFIG.transport), three transports:
  //     "claude"  the page runs as a Claude artifact: the call goes through app.js ai() / aiJSON() (TryScoutHost.ai).
  //     "proxy"   a small server at CONFIG.proxy, which ships EMPTY (off). The page never holds a key.
  //     "offline" the fixed rules above, labelled as rules.
  //   Every line the model writes passes the Checker; a stopped line is replaced by the rule's line and counted on the stamp.
  //   Any failure (a slow call, an unreadable answer, an unknown tool, a university not in this run, the call limit) hands the
  //   rest of the run to the offline rules, and the tape says so. A request carries only the run state: the majors tried with
  //   their spark word, the two filter taps and public facts. Never anything typed, never a name, never the school average.
  // =====================================================================================================================
  const MODEL_TOOLS = {
    look: "look at the majors the student tried. args {}",
    funnel: "count the programs for the tried majors and the student's own filters. args {}",
    shortlist: "keep up to eight programs with the most checked facts. args {}",
    read: "read the official facts of up to three programs from STATE.shortlist. args { items: [{ uniId, program }] }",
    drop: "drop programs from STATE.reads, each with a reason: fewer (fewer checked facts), twice (same university twice) or outside (outside the new filter). args { items: [{ uniId, program, reason }] }",
    plan: "read the first term of the official study plan of a kept program. args { uniId, program }",
    gate: "check who licenses work for a tried major. args { majorId }",
    fly: "show a kept program's university on the map. args { uniId }",
    compare: "line up two or three read programs. args { items: [{ uniId, program }] }",
    finish: "hand back up to three kept programs. args { picks: [{ uniId, program }], reasons: [a short line per pick], questions: [up to three questions to ask at an open day] }",
    replan: "when STATE.changed is set, or once when a program in STATE.reads is missing a fact the student needs (see its missing list) and you decide to read more instead of stopping: the first step of your answer, saying in its why what you found and how the plan changes. args { plan: [up to six plain steps] }",
  };
  const SYSTEM = [
    "You are Dalil, the step chooser inside Tryversity, a student project that helps a UAE high school student find real bachelor programs from official facts.",
    "You do not write facts. Code runs each tool you choose and shows the official facts with their links. You choose the next steps and say why in one short plain sentence each.",
    'Answer with one JSON object and nothing else: { "plan": [up to six plain steps, on your first answer and after a change only], "next": [one to three steps] }. A step is { "tool": name, "args": {...}, "why": a short sentence }.',
    "Tools:",
    ...Object.entries(MODEL_TOOLS).map(([k, v]) => `- ${k}: ${v}`),
    "Write short sentences in plain everyday English words for a fifteen year old. In a why, say what you chose and, when you had a choice, why you did not take the other one (for example why you read only some programs and not more).",
    "IMPORTANT: code checks every sentence you write (each plan line, each why, each reason, each question), word by word. If a sentence has one word outside the allowed word list, a name that code has not shown yet, or any number, the whole sentence is thrown away and a fixed line is shown in its place. So write every sentence to pass these checks:",
    "1. Words. Use only words from the word list at the end of these rules, in simple forms (a listed word with s, ed, ing or ly added is fine). When you are not sure a word is listed, use a simpler one that is.",
    "2. These common words are NOT listed, so never write them: university, college, school, bachelor, best, top, strong, good, great, option, interest, career, job, cost, tuition, admission, requirement, information, data, review, explore, narrow, select, confirm, verify, ensure, identify, determine, consider, provide, available, remaining, final, suitable, relevant, clinical, hospital, practical, experience, skill, second, last. Say place, program, choice, fee, entry, need, fact, look at, tried, keep fewer, pick, check, find, give, left, fits, lab or work instead.",
    "3. Names. Plan lines and the why of a look step carry no name at all: say the majors you tried, the programs, this program. After look has run (STATE.done.look) you may name a major from STATE.tried. A university or a program title may be named only when it is in STATE.shortlist or STATE.reads, copied letter for letter. Never shorten a name. The emirates, UAE, English, Arabic, Dalil and I are fine anywhere.",
    "4. Numbers. Never write a digit or a number word, and never say how many programs you read, keep or drop: code shows every count. The word one is a number word too, so write this program, a program or the ones. To show a number that is in STATE, copy its token exactly, such as {f3} or {n2}.",
    "5. Shape. Only the first word of a sentence starts with a capital letter (a name copied from STATE keeps its own). Use only letters, spaces, commas, full stops and question marks. Write first only as First, at the start of a sentence, or in goes first, the first term, the first pick.",
    "6. Truth. Say only what STATE shows. A reason must be true for that pick (its checkedFacts, hasFeeOrEntry, missing list, emirate and the major it matches). Give each pick its own reason, about what sets that pick apart: the major it is for, its emirate, or what its page did not give. Code checks each reason against that pick: name only its own major and its own emirate, say that its fee and entry facts are checked only when STATE shows both, and never say that every fact or all facts were found (the card says that itself when it is true). Do not write the same sentence twice in a run. A question asks about something the official facts did not give, such as a fact on a missing list.",
    "Sentences in the right style (copy the style, and copy a sentence only when it is true). Plan: Look at what you tried. Count the programs that match. Keep the programs with the most checked facts. Read the official facts of a few programs. Drop the ones with fewer checked facts. Hand back the picks with every source. Why: First, the majors you tried, so every later step starts from them. Counting the programs that match what you tried and your filters. Keeping the programs with the most checked facts to read closely. Reading the programs with the most checked facts, with at least a program for each major you tried. I read only these programs because they hold the facts you need, and reading more would not change the picks. Dropping this program because it has fewer checked facts than the ones I keep. Reading the first term of the study plan to see what a normal week looks like. Checking who licenses this work. Showing the first pick on the map. Handing back your picks with every source. Reason (where you see angle brackets, write the real name from STATE): It is your pick for <major>, it is in <emirate>, and its fee and entry facts are checked. It is your pick for <major>, but its page did not give <the facts on its missing list>, so ask about them at an open day. Question: What does a normal week look like in the first term? Which fees are not listed on the official page? Who teaches the lab classes, and how many students are in a class?",
    "The word list: " + [...VOCAB].join(" ") + ".",
    "Rules for every sentence you write: no digits and no numbers in words. To mention a number, copy a token from STATE exactly, such as {f3} or {n2}. Name only universities that appear in STATE. Use only uniId and program values from STATE. Never talk about pay or jobs paying, never rank or call anything the best, never promise admission, never write a link, never ask the student anything personal.",
    "A good order: look, funnel, shortlist, read (at most 5 programs in all), drop until 3 are left, plan and gate and fly for the first pick, finish. Every major in STATE.tried that has a program with checked facts must keep at least one pick. The tray is ordered by code, not by you. Respect STATE.callsLeft and STATE.stepsLeft: the last step is always the hand-back.",
  ].join("\n");
  const LIVE_DROP = new Set(["fewer", "twice", "outside"]);

  // A run driven by a stand-in model (the dev page's mock, a probe's stand-in) is a PRACTICE run: the screen never says Claude chose
  // anything until the owner records a real run. The host or the stand-in says so; a real Claude page never sets it.
  function practice() {
    const H = HOST();
    if (CONFIG.practice) return true;
    if (H && typeof H.practice === "function" && safe(() => H.practice(), false)) return true;
    const c = window.claude; return !!(c && (c.practice === true || (c.complete && c.complete.practice === true)));
  }
  const WHO = () => (practice() ? "the pretend model" : "Claude");
  function transport() {
    const H = HOST(), want = CONFIG.transport;
    const claudeOk = !!(H && typeof H.ai === "function" && typeof H.live === "function" && safe(() => H.live(), "off") === "on");
    const proxyOk = typeof CONFIG.proxy === "string" && (/^https:\/\/[^\s]+$/.test(CONFIG.proxy) || /^http:\/\/127\.0\.0\.1[:/][^\s]*$/.test(CONFIG.proxy));
    if (want === "offline") return "offline";
    if (want === "claude") return claudeOk ? "claude" : "offline";
    if (want === "proxy") return proxyOk ? "proxy" : "offline";
    return claudeOk ? "claude" : proxyOk ? "proxy" : "offline";
  }
  const TRANSPORT = {
    // reuses app.js ai() / aiJSON(): its own timeout, Agent log row (seconds, tokens) and Guard scrub
    claude(prompt, state, ms) { const H = HOST(); return Promise.resolve(H.ai("Dalil chose the next step", prompt + "\n\nSTATE:\n" + JSON.stringify(state), { timeout: ms, why: "Dalil chooses each step from the tool list" })); },
    proxy(prompt, state, ms) {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms), t0 = now();
      return fetch(CONFIG.proxy, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ v: 1, system: prompt, state }), signal: ctl.signal, credentials: "omit", cache: "no-store", referrerPolicy: "no-referrer", mode: "cors" })
        .then((r) => { if (!r.ok) throw new Error("proxy said " + r.status); return r.json(); })
        .then((j) => { log("Dalil", "chose the next step (proxy)", { kind: "ai", secs: (now() - t0) / 1000, tin: Math.ceil((prompt.length + JSON.stringify(state).length) / 4), tout: Math.ceil(JSON.stringify(j || {}).length / 4) }); return j && j.answer ? j.answer : j; })
        .finally(() => clearTimeout(t));
    },
  };

  const keptNow = (S) => (S.rule.dropped ? S.kept : S.reads.filter((x) => !S.dropped.some((d) => d.uniId === x.uniId && d.program === x.program)));
  const same = (a, b) => a.uniId === b.uniId && a.program === b.program;
  function plainFact(f) {
    if (f.multi) return `${f.key}: the official page lists more than one value, so none is shown`;
    return `${KEYWORD[f.key] || f.key}: ${f.value}${f.unit ? " " + f.unit : ""}${f.scope ? " (" + f.scope + ")" : ""}`;
  }
  // The only thing a request carries. Public facts and counts by token, the majors tried, the two filter taps. Nothing else.
  function modelState(S) {
    const L = S.live, R = S.rule, Fx = F();
    const prog = (x) => { const u = uniOf(x.uniId), p = progOf(x.uniId, x.program); return { uniId: x.uniId, program: x.program, title: Fx.progLabel(x.program).title, university: Fx.uniLabel(x.uniId), emirate: u ? u.emirate : "", majorId: p ? p.tryId : "" }; };
    const facts = (x) => { const o = {}; for (const f of x.facts || []) o[f.token] = plainFact(f); return o; };
    const counts = {};
    for (const [t, c] of Object.entries(S.run.counts)) if (/^n\|(funnel|shortlist)\|/.test(c.slot)) counts[t] = `${c.value} ${c.unit}${c.scope ? " (" + c.scope + ")" : ""}`;
    return {
      call: L.calls + 1, callsLeft: LIMITS.calls - L.calls, stepsLeft: Math.max(0, LIMITS.steps - S.steps), secondsLeft: Math.max(0, Math.round((LIMITS.capMs - elapsed()) / 1000)),
      tried: S.tries.map((t) => ({ majorId: t.majorId, major: majorName(t.majorId), spark: t.spark || null })),
      filters: { emirate: S.filters.emirate || "any", type: S.filters.type || "any" },
      changed: L.changedNote || null,
      done: { look: !!R.looked, funnel: !!R.funneled, shortlist: !!R.short, drop: !!R.dropped, plan: !!R.planned, gate: !!R.gated, fly: !!R.flown },
      counts,
      shortlist: (R.list || []).map((x) => Object.assign(prog(x), { checkedFacts: x.checked, hasFeeOrEntry: !!x.fit })),
      reads: S.reads.map((x) => Object.assign(prog(x), { facts: facts(x), checkedFacts: x.checked, hasFeeOrEntry: !!x.fit, missing: x.missing || [] })),
      dropped: S.dropped.map((d) => ({ uniId: d.uniId, program: d.program, reason: d.reason })),
      kept: keptNow(S).map((x) => ({ uniId: x.uniId, program: x.program })),
    };
  }

  // A raw step from the model, checked against the run at the moment it is about to run.
  function validStep(S, n) {
    const fail = (why) => ({ fail: why });
    if (!n || typeof n !== "object") return fail("the answer could not be read");
    const tool = typeof n.tool === "string" ? n.tool : "";
    if (!Object.prototype.hasOwnProperty.call(MODEL_TOOLS, tool)) return fail("it asked for a tool that does not exist");
    const a = n.args && typeof n.args === "object" ? n.args : {};
    const isPair = (x) => x && typeof x.uniId === "string" && typeof x.program === "string";
    const pairs = (v) => (Array.isArray(v) ? v : []).filter(isPair).map((x) => ({ uniId: x.uniId, program: x.program, reason: x.reason }));
    const exists = (x) => !!(uniOf(x.uniId) && progOf(x.uniId, x.program));
    const notHere = (list, okList) => { for (const x of list) { if (!exists(x)) return "it named a university or program that does not exist"; if (!okList.some((k) => same(k, x))) return "it asked for a university that is not in this run"; } return ""; };
    const own = (v) => v === undefined || v === null || v === "" || v === "any";
    const avail = S.reads.filter((r) => !S.dropped.some((d) => same(d, r)));
    switch (tool) {
      case "look": return S.rule.looked ? { skip: true } : { step: { tool, args: { tries: S.tries } } };
      case "funnel": case "shortlist": {
        if (Array.isArray(a.majors) && a.majors.some((m) => !S.majors.includes(m))) return fail("it asked for a major the student did not try");
        if ((!own(a.emirate) && a.emirate !== S.filters.emirate) || (!own(a.type) && a.type !== S.filters.type)) return fail("it tried to change the student's filter");
        if (tool === "funnel" ? S.rule.funneled : S.rule.short) return { skip: true }; // a step already done adds nothing and costs no step
        const args = { majors: S.majors, emirate: S.filters.emirate, type: S.filters.type };
        if (tool === "shortlist") args.n = LIMITS.shortlist;
        return { step: { tool, args } };
      }
      case "read": {
        const items = pairs(a.items).length ? pairs(a.items) : isPair(a) ? [{ uniId: a.uniId, program: a.program }] : [];
        if (!items.length) return fail("it asked to read nothing");
        const bad = notHere(items, S.rule.list || []); if (bad) return fail(bad);
        const fresh = items.filter((x, i) => !S.reads.some((r) => same(r, x)) && items.findIndex((y) => same(x, y)) === i).slice(0, Math.min(LIMITS.perRead, Math.max(0, LIMITS.reads - S.reads.length)));
        return fresh.length ? { step: { tool, batch: fresh.map((x) => ({ uniId: x.uniId, program: x.program })) } } : { skip: true };
      }
      case "drop": {
        const items = pairs(a.items).filter((x, i, all) => all.findIndex((y) => same(x, y)) === i && !S.dropped.some((d) => same(d, x)));
        const bad = notHere(items, S.reads); if (bad) return fail(bad);
        if (items.some((x) => !LIVE_DROP.has(x.reason))) return fail("it gave a drop reason that is not on the list");
        if (!items.length && S.rule.dropped) return { skip: true };
        // every reason must be true of the facts: code checks it before the reason reaches the screen
        const rd = (x) => S.reads.find((r) => same(r, x));
        const stay = S.reads.filter((r) => !S.dropped.some((d) => same(d, r)) && !items.some((x) => same(x, r)));
        for (const x of items) {
          const r = rd(x);
          if (x.reason === "outside" && fitsFilter(x.uniId, S.filters)) return fail("it gave a reason that is not true: the program is inside the filter");
          if (x.reason === "twice" && !stay.some((k) => k.uniId === x.uniId)) return fail("it gave a reason that is not true: no other program at that university stays");
          if (x.reason === "fewer" && r.fit) {
            if (stay.filter((k) => k.fit && fitsFilter(k.uniId, S.filters)).length < LIMITS.keep) return fail("it dropped programs that have checked facts, which would leave too few");
            if (!stay.some((k) => k.fit && k.majorId === r.majorId)) return fail("it dropped the only program with checked facts for a major you tried");
          }
        }
        return { step: { tool, batch: items } };
      }
      case "plan": {
        if (!isPair(a)) return fail("it asked for a study plan without a program");
        const bad = notHere([a], avail); if (bad) return fail(bad);
        if (S.rule.planned) return { skip: true };
        return { step: { tool, args: { uniId: a.uniId, program: a.program } } };
      }
      case "fly": {
        if (typeof a.uniId !== "string" || !uniOf(a.uniId)) return fail("it named a university that does not exist");
        if (!avail.some((k) => k.uniId === a.uniId)) return fail("it asked for a university that is not in this run");
        if (S.rule.flown) return { skip: true };
        return { step: { tool, args: { uniId: a.uniId } } };
      }
      case "gate": {
        if (!S.majors.includes(a.majorId)) return fail("it asked for a major the student did not try");
        if (S.rule.gated) return { skip: true };
        return { step: { tool, args: { majorId: a.majorId } } };
      }
      case "compare": {
        const items = pairs(a.items).slice(0, 3);
        if (items.length < 2) return { skip: true };
        const bad = notHere(items, S.reads); if (bad) return fail(bad);
        if (S.rule.compared) return { skip: true };
        return { step: { tool, args: { items } } };
      }
      case "finish": {
        const picks = pairs(a.picks).slice(0, LIMITS.keep);
        if (!picks.length) return fail("it tried to finish with no picks");
        const bad = notHere(picks, avail); if (bad) return fail(bad);
        if (picks.some((x, i) => picks.findIndex((y) => same(x, y)) !== i)) return fail("it named the same program twice");
        const its = picks.map((x) => S.reads.find((r) => same(r, x)));
        if (its.some((x) => !x || !x.fit)) return fail("it picked a program with no checked fee or entry fact");
        const lost = S.majors.find((m) => !its.some((x) => x.majorId === m) && avail.some((r) => r.fit && r.majorId === m && fitsFilter(r.uniId, S.filters)));
        if (lost) return fail("it left out a major you tried that has a program with checked facts");
        const words = (v, k) => (Array.isArray(v) ? v : []).slice(0, k).map((x) => (typeof x === "string" ? x.slice(0, 240) : ""));
        return { step: { tool, args: { picks: picks.map((x) => ({ uniId: x.uniId, program: x.program })), reasons: words(a.reasons, LIMITS.keep), questions: words(a.questions, 3) } } };
      }
      case "replan": {
        if (S.live.changedNote || S.live.replanOpen) return { note: true, plan: Array.isArray(a.plan) ? a.plan.slice(0, 6) : null };
        // its own change of plan, once a run, only when a program it read is missing a fact the student needs
        if (!S.live.gapReplan && S.reads.some((r) => r.missing && r.missing.length)) { S.live.gapReplan = true; return { note: true, gap: true, plan: Array.isArray(a.plan) ? a.plan.slice(0, 6) : null }; }
        return { skip: true };
      }
    }
    return fail("it asked for a tool that does not exist");
  }

  function parseAnswer(ans) {
    if (typeof ans === "string") { const i = ans.indexOf("{"), j = ans.lastIndexOf("}"); try { ans = i >= 0 && j > i ? JSON.parse(ans.slice(i, j + 1)) : null; } catch (e) { ans = null; } }
    if (!ans || typeof ans !== "object" || Array.isArray(ans)) return { fail: "the answer could not be read" };
    let next = ans.next;
    if (next && !Array.isArray(next)) next = [next];
    if (!Array.isArray(next) || !next.length) return { fail: "the answer had no next step" };
    const lead = next[0] && next[0].tool === "replan" ? 1 : 0;
    return { next: next.slice(0, 3 + lead), plan: Array.isArray(ans.plan) ? ans.plan.slice(0, 6) : null };
  }

  async function askModel(S) {
    const L = S.live;
    const left = LIMITS.capMs - elapsed() - LIMITS.reserveMs; // keep a few seconds so the rule can still finish inside the cap
    if (left < 1200) return { fail: "the time for live steps ran out" };
    const ms = Math.min(LIMITS.callMs, left);
    const state = modelState(S);
    L.calls++;
    L.sent.push(JSON.stringify(state));
    const t0 = now();
    const row = thinkRow(L.transport);
    L.think = { t0, row };
    let timer = 0;
    const cut = new Promise((res) => { timer = setTimeout(() => res({ fail: "the model took too long to answer" }), ms); });
    try {
      const call = Promise.resolve().then(() => TRANSPORT[L.transport](SYSTEM, state, ms)).then((v) => ({ v }), (e) => ({ fail: e && (e.code === "timeout" || e.name === "AbortError") ? "the model took too long to answer" : e && e.code === "not_granted" ? "live AI was not allowed" : e && e.code === "rate_limited" ? "the model was busy" : e instanceof SyntaxError ? "the answer could not be read" : "the call failed" }));
      let r = await Promise.race([call, cut]);
      if (!r.fail && now() - t0 > Math.min(ms, LIMITS.callMs)) r = { fail: "the model took too long to answer" }; // a late answer is never used
      L.log.push({ call: L.calls, ms: Math.round(now() - t0), ok: !r.fail, why: r.fail || "", tin: Math.ceil((SYSTEM.length + L.sent[L.sent.length - 1].length) / 4), tout: r.fail ? 0 : Math.ceil((typeof r.v === "string" ? r.v : JSON.stringify(r.v || "")).length / 4) });
      if (r.fail) return r;
      return parseAnswer(r.v);
    } finally {
      clearTimeout(timer);
      L.think = null;
      if (row && row.isConnected) row.remove();
    }
  }
  function thinkRow(tr) {
    const tape = $("#scTape"); if (!tape) return null;
    const li = el("li", { class: "sc-row sc-think", "data-tool": "think" }, el("span", { class: "sc-tag sc-tag-ai" }, "AI"),
      el("span", { class: "sc-what" }, practice() ? "Dalil is choosing the next step (practice run: a pretend model, not Claude)..." : `Dalil is choosing the next step${tr === "proxy" ? " (Claude, through the project server)" : " (Claude)"}...`), el("time", { class: "sc-t" }, "0.0 s"));
    setNow(practice() ? "The pretend model is choosing the next step" : "Claude is choosing the next step");
    tape.append(li); S.lastMove = now();
    if (!reducedScroll()) li.scrollIntoView({ block: "nearest" });
    return li;
  }
  function fallBack(S, why) {
    const L = S.live; if (!L || L.off) return;
    L.off = true; L.offWhy = why; L.offAt = S.steps; L.queue = [];
    addRow({ kind: "fallback", text: `Offline rule used from here: ${why}.`, tag: "rule" });
    log("Dalil", `live steps ended, the offline rule goes on (${why})`, { kind: "error" });
    setMode();
  }
  function showPlan(list, again) {
    const items = (list || []).filter((x) => typeof x === "string" && x.trim()).slice(0, 6).map((x) => say(x, { model: true })).filter(Boolean);
    if (!items.length) return;
    for (const o of UI.root.querySelectorAll("#scTape .sc-plan")) o.classList.add("sc-old");
    const li = addRow({ kind: "plan", tag: "AI", html: `<b>${again ? "New plan" : "Plan"}</b><ol class="sc-planl">${items.map((h) => `<li>${h}</li>`).join("")}</ol>` });
    if (li) li.classList.add("sc-plan");
  }
  async function liveNext(S) {
    const L = S.live, R = S.rule;
    for (;;) {
      if (S.stopped) return { tool: "_end" };
      if (S.changed) { L.queue = []; return { tool: "_restart" }; }
      if (R.finished) return { tool: "_end" };
      if (L.off) return offlineChooser.next(S);
      if (R.dropped && S.kept.length < LIMITS.keep && !R.thinAnswered) return { tool: "_thin" };
      if (R.dropped && !S.kept.length) return { tool: "_end" };
      // the last step of a run is a hand-back: the model's own finish if it already queued one (still checked below), else the rule's
      if (LIMITS.steps - S.steps <= 1 && !(L.queue.length && L.queue[0] && L.queue[0].tool === "finish")) { L.queue = []; return offlineChooser.next(S); }
      if (L.queue.length) {
        const raw = L.queue.shift(), v = validStep(S, raw);
        if (v.fail) { fallBack(S, v.fail); continue; }
        if (v.skip) continue;
        if (v.note) { // the model's own words about the change, then its new plan
          L.replanOpen = false;
          const html = typeof raw.why === "string" && raw.why.trim() ? say(raw.why, { model: true }) : null;
          if (html) addRow({ kind: v.gap ? "found" : "replan", html, tag: "AI" });
          else if (v.gap) { S.live.replaced++; addRow({ kind: "found", tag: "rule", text: "Rule: a program read is missing a fact you need, so Dalil reads more of the list." }); }
          if (v.plan) showPlan(v.plan, true);
          continue;
        }
        // the steps a run still needs before it can hand anything back stay with the rule if the model would spend them elsewhere
        const need = (R.funneled ? 0 : 1) + (R.short ? 0 : 1) + (S.reads.length ? 0 : 1) + 1, must = !R.funneled ? "funnel" : !R.short ? "shortlist" : !S.reads.length ? "read" : "finish";
        if (LIMITS.steps - S.steps <= need && v.step.tool !== must && v.step.tool !== "finish") { fallBack(S, "only enough steps were left for the rule to finish"); continue; }
        return Object.assign(v.step, { why: typeof raw.why === "string" ? raw.why.slice(0, 240) : "", model: true });
      }
      if (L.calls >= LIMITS.calls) { fallBack(S, "the limit of model calls for a run was reached"); continue; }
      const r = await askModel(S);
      if (S.stopped) return { tool: "_end" };
      if (S.changed) continue; // the answer was for the old filters: re-plan first, then ask again
      if (r.fail) { fallBack(S, r.fail); continue; }
      if (r.plan && !L.planShown) { L.planShown = true; showPlan(r.plan); }
      else if (r.plan && L.changedNote && !(r.next[0] && r.next[0].tool === "replan")) showPlan(r.plan, true);
      if (L.changedNote) L.replanOpen = true;
      L.changedNote = "";
      L.queue = r.next;
    }
  }
  // the model's why for a step: through the Checker; stopped, the rule's line shows instead (with the "rule" tag) and is counted
  function showWhy(c) {
    if (!c.model) return;
    const html = c.why && c.why.trim() ? say(c.why, { model: true }) : null;
    if (html) { addRow({ kind: "reason", html, tag: "AI" }); return; }
    if (c.why && c.why.trim()) S.live.replaced++;
    addRow({ kind: "reason", text: RULE_WHY[c.tool] || "Rule: the next step.", tag: "rule" });
  }
  const CHOOSERS = { offline: offlineChooser, live: { kind: "live", next: liveNext } };

  // which reads to drop: a second program at the same university, a program with no fee or entry fact, then the fewest checked facts until 3 remain
  function dropPlan(S) {
    const { keep } = keepPlan(S), out = [];
    for (const r of S.reads) {
      if (keep.includes(r) || S.dropped.some((d) => same(d, r))) continue;
      const reason = !fitsFilter(r.uniId, S.filters) ? "outside" : r.fit && keep.some((k) => k.uniId === r.uniId) ? "twice" : "fewer";
      out.push({ uniId: r.uniId, program: r.program, reason });
    }
    return out;
  }


  // =====================================================================================================================
  // The run
  // =====================================================================================================================
  let S = null, UI = null, RUNS = 0;
  const fresh = (o) => ({
    id: ++RUNS, t0: now(), paused: 0, pauseAt: 0, run: F().run(), tries: o.tries, madeUp: !!o.madeUp, majors: o.tries.map((t) => t.majorId),
    filters: { emirate: o.emirate || null, type: o.type || null }, steps: 0, searches: 1, changed: "", stopped: false, done: false, status: "running",
    rule: { toRead: [] }, reads: [], kept: [], dropped: [], rows: [], raw: [], finish: null, chooser: o.live ? "live" : "offline", lastMove: now(), maxGap: 0, end: "", replans: 0, refusedQ: {},
    live: o.live ? { transport: o.live, calls: 0, queue: [], sent: [], log: [], off: false, offWhy: "", offAt: 0, replaced: 0, modelSteps: 0, ruleSteps: 0, changedNote: "", replanOpen: false, planShown: false, words: null } : null,
  });
  const elapsed = () => (S ? (S.pauseAt ? S.pauseAt : now()) - S.t0 - S.paused : 0);

  function validTries(list) {
    const seen = new Set(), out = [];
    for (const t of list || []) if (t && majorById(t.majorId) && !seen.has(t.majorId)) { seen.add(t.majorId); out.push({ majorId: t.majorId, spark: /^(high|medium|low)$/.test(t.spark || "") ? t.spark : undefined }); }
    return out.slice(0, 3);
  }

  // Shows a line only if the Checker passes it. A stopped line never shows: a red row says why and the stamp counts it.
  function say(line, opts) {
    opts = opts || {};
    const c = opts.claim ? { ok: false, why: opts.claim } : checkScout(line, S.run, { code: !opts.model });
    if (!c.ok) {
      S.run.stopped = (S.run.stopped || 0) + 1;
      if (opts.model) (S.run.stoppedLines = S.run.stoppedLines || []).push({ why: c.why, line: String(line).slice(0, 240) });
      addRow({ kind: "stop", text: `Checker stopped a line: ${c.why}.` });
      log("Checker", `stopped a line (${c.why})`, { kind: "guard", st: "blocked" });
      return null;
    }
    const html = F().slots(line, S.run);
    if (html === null) { S.run.stopped = (S.run.stopped || 0) + 1; addRow({ kind: "stop", text: "Checker stopped a line: it used a slot Dalil never read." }); return null; }
    checkerPassed();
    return opts.html === false ? line : html;
  }
  function log(agent, what, o) { const H = HOST(); if (H && typeof H.log === "function") safe(() => H.log(agent, what, o || {})); }
  function work(agent, d) { const H = HOST(); if (H && typeof H.work === "function") safe(() => H.work(agent, d)); }
  function checkerPassed() { const H = HOST(); if (H && typeof H.check === "function") safe(() => H.check(true)); }

  async function step(choice) {
    const t0 = now(), F_ = F(), tools = F_.tools;
    const raw = (tool, args, r) => S.raw.push({ step: S.steps, tool, args: JSON.stringify(args).slice(0, 400), size: r ? JSON.stringify(r.result || {}).length : 0, ms: Math.round(now() - t0), t: Math.round(elapsed()) });
    switch (choice.tool) {
      case "look": {
        const r = await tools.look({ tries: S.tries.map((t) => ({ majorId: t.majorId })), madeUp: S.madeUp }, S.run); // the spark word stays off the screen
        for (const t of S.tries) see(S.run, { majorId: t.majorId });
        S.rule.looked = true; raw("look", choice.args, r);
        addRow({ tool: "look", html: say(r.line) });
        return;
      }
      case "funnel": {
        const r = await tools.funnel(choice.args, S.run);
        S.rule.funneled = true; raw("funnel", choice.args, r);
        if (r.error) { addRow({ tool: "funnel", text: "The program list is not here yet." }); S.rule.short = true; S.rule.toRead = []; return; }
        const rows = (r.show && r.show.rows) || [];
        drawFunnel(rows);
        if (r.show && r.show.highlight) mapCall("highlight", r.show.highlight);
        if (choice.args.emirate) mapCall("emirate", choice.args.emirate);
        addRow({ tool: "funnel", html: say(r.line) });
        await countDown(rows);
        return;
      }
      case "shortlist": {
        const r = await tools.shortlist(choice.args, S.run);
        const list = (r.list || []).map((x) => ({ uniId: x.uniId, program: x.program }));
        list.forEach((x) => see(S.run, x));
        await Promise.all([...new Set(list.map((x) => x.uniId))].map((id) => Promise.resolve(F_.load(id)).catch(() => null)));
        const tag = (x) => { const fs = F_.facts(x.uniId, x.program); return Object.assign(x, { fit: hasEntryOrFee(fs), checked: factCount(fs) }); };
        list.forEach(tag);
        // every major the student tried gets a chance: a major with no program on the list that has a checked fee or entry fact
        // adds its own best one, so it can end with a pick (the row says so)
        const added = [];
        for (const m of S.majors) {
          if (list.some((x) => x.fit && (progOf(x.uniId, x.program) || {}).tryId === m)) continue;
          const extra = safe(() => F_.shortlist({ majors: [m], emirate: choice.args.emirate || null, type: choice.args.type || null, n: LIMITS.shortlist }), []) || [];
          await Promise.all([...new Set(extra.map((x) => x.uniId))].map((id) => Promise.resolve(F_.load(id)).catch(() => null)));
          const best = extra.map((x) => tag({ uniId: x.uniId, program: x.program })).find((x) => x.fit && !list.some((y) => same(x, y)));
          if (best) { see(S.run, best); list.push(best); added.push(best); }
        }
        S.rule.short = true; S.rule.fit = list.filter((x) => x.fit).length; S.rule.list = list.slice();
        const fitL = list.filter((x) => x.fit), heads = [];
        for (const m of S.majors) { const h = fitL.find((x) => (progOf(x.uniId, x.program) || {}).tryId === m); if (h && !heads.includes(h)) heads.push(h); }
        S.rule.toRead = [...heads, ...fitL.filter((x) => !heads.includes(x)), ...list.filter((x) => !x.fit)].slice(0, LIMITS.reads);
        raw("shortlist", choice.args, r);
        addRow({ tool: "shortlist", html: say(r.line) });
        for (const x of added) addRow({ tool: "shortlist", kind: "found", text: `You also tried ${majorName((progOf(x.uniId, x.program) || {}).tryId)}, so Dalil adds its program with the most checked facts to the list: ${F_.progLabel(x.program).title} at ${F_.uniLabel(x.uniId)}.` });
        return;
      }
      case "read": {
        const per = Math.max(260, pace(520));
        S.rule.turns = (S.rule.turns || 0) + 1;
        if (choice.found) { addRow({ tool: "read", kind: "found", text: choice.found }); log("Dalil", "changed its own plan: reads more", { why: choice.found }); }
        for (const a of choice.batch) {
          if (S.stopped || S.changed) return;
          const t1 = now();
          const r = await tools.read(a, S.run);
          if (r.error) { addRow({ tool: "read", text: "That program could not be read, so it was skipped." }); continue; }
          see(S.run, a);
          const fs = F_.facts(a.uniId, a.program), p = progOf(a.uniId, a.program);
          const item = { uniId: a.uniId, program: a.program, majorId: p && p.tryId, fit: hasEntryOrFee(fs), checked: factCount(fs), keys: keyCount(fs), missing: missingKeys(fs).map((k) => KEYNAME[k]), line: r.line, facts: r.facts, official: r.show && r.show.official };
          S.reads.push(item);
          S.raw.push({ step: S.steps, tool: "read", args: JSON.stringify(a), size: JSON.stringify(r.result || {}).length, ms: Math.round(now() - t1), t: Math.round(elapsed()) });
          mapCall("focus", a.uniId);
          MAP.lastFocus = a.uniId;
          const li = addRow({ tool: "read", html: say(r.line) }); // the row is the program's card: it fades out with its reason if dropped
          if (li) { li.classList.add("sc-readrow"); li.dataset.uni = a.uniId; li.dataset.program = a.program; }
          await sleep(per);
        }
        return;
      }
      case "drop": {
        S.rule.dropped = true;
        if (choice.note) addRow({ tool: "drop", kind: "found", text: choice.note });
        for (const d of choice.batch) {
          const r = await tools.drop(d, S.run);
          raw("drop", d, r);
          if (r.error) continue;
          S.dropped.push(d);
          addRow({ tool: "drop", html: say(r.line) });
          flyOut(d, r.show && r.show.text);
          await sleep(pace(260));
        }
        const kp = keepPlan(S);
        S.kept = kp.keep;
        if (!choice.batch.length) addRow({ tool: "drop", html: say("Nothing to drop: every program read has checked facts.") });
        for (const x of kp.guarded) addRow({ tool: "drop", kind: "found", text: `You tried ${majorName(x.majorId)} too, so its program with the most checked facts stays in: ${F().progLabel(x.program).title} at ${F().uniLabel(x.uniId)}.` });
        return;
      }
      case "plan": {
        const r = await tools.plan(choice.args, S.run);
        S.rule.planned = true; raw("plan", choice.args, r);
        const k = S.reads.find((x) => x.uniId === choice.args.uniId && x.program === choice.args.program);
        if (k && r.result && r.result.plan) { k.planned = true; k.facts = [...(k.facts || []), ...(r.facts || [])]; }
        addRow({ tool: "plan", html: say(r.line) });
        return;
      }
      case "gate": {
        const r = choice.args.majorId ? await tools.gate(choice.args, S.run) : { error: "no major" };
        S.rule.gated = true; raw("gate", choice.args, r);
        if (!r.error) addRow({ tool: "gate", html: say(r.line) });
        return;
      }
      case "fly": {
        S.rule.flown = true;
        mapCall("focus", choice.args.uniId);
        // TryFacts.tools.fly now guards TryUAECampus.has() itself; this catch stays as a second net for an older facts file.
        let r;
        try { r = await tools.fly(choice.args, S.run); } catch (e) { note("campus", e); const u = uniOf(choice.args.uniId); r = { line: u ? `Flying to ${F_.uniLabel(u.id)}, ${u.emirate}.` : null, result: { campus: false } }; }
        raw("fly", choice.args, r);
        if (r.line) addRow({ tool: "fly", html: say(r.line) });
        return;
      }
      case "compare": {
        const r = await tools.compare(choice.args, S.run);
        S.rule.compared = true; raw("compare", choice.args, r);
        if (!r.error) addRow({ tool: "compare", html: say(r.line) });
        return;
      }
      case "finish": {
        // the same ordering rule in both modes (ORDER_LINE): the tray never depends on the order the model wrote
        const items = choice.args.picks.map((p) => S.reads.find((x) => same(x, p)) || p);
        const picks = rankPicks(items).map((x) => ({ uniId: x.uniId, program: x.program }));
        if (!S.rule.flown && picks[0]) mapCall("focus", picks[0].uniId);
        if (S.live && choice.model) S.live.words = { reasons: choice.args.reasons || [], questions: choice.args.questions || [], picks: picks.map((x) => x.uniId + "|" + x.program) };
        const r = await tools.finish({ picks }, S.run);
        S.rule.finished = true; raw("finish", { picks }, r);
        await yieldTask();
        if (picks.length >= 2) { const c = await tools.compare({ items: picks }, S.run); raw("compare", { items: picks }, c); }
        S.finish = r;
        await yieldTask();
        await drawTray(r);
        return;
      }
      default: return;
    }
  }

  // the visible pace: tools act at once; the pause lets a person follow. Motion "off" halves it.
  const pace = (ms) => (motion() === "off" ? Math.round(ms / 2) : ms);

  // Step 8. The student changed her mind during the run: re-plan without starting over. What was already read and still fits
  // the new filter is kept (it is not read again); cards outside the new filter fly out with their reason; the count and the
  // shortlist run again for the new filter, and only programs not read yet are read. Live, the next request carries the change.
  async function replan() {
    const was = S.changed, widened = S.changedBy === "widen"; S.changed = ""; S.changedBy = "";
    S.replans++;
    const still = S.reads.filter((r) => fitsFilter(r.uniId, S.filters));
    addRow({ kind: "replan", text: `${widened ? "You widened the search" : "You changed the filter"} (${was}). Re-planning, not starting over: what still fits stays, the rest goes.`, tag: "replan" });
    log("Dalil", `re-planned after a filter change (${was})`, { why: "The student changed a filter during the run, so the plan changes from here." });
    for (const r of S.reads) {
      if (fitsFilter(r.uniId, S.filters) || S.dropped.some((d) => same(d, r))) continue;
      const d = { uniId: r.uniId, program: r.program, reason: "outside" };
      const x = await F().tools.drop(d, S.run);
      if (!x.error) { addRow({ tool: "drop", html: say(x.line) }); flyOut(d, x.show && x.show.text); }
      await sleep(pace(200));
    }
    // earlier "fewer" drops are looked at again in the new plan; only the cards outside the filter are gone
    for (const c of UI.root.querySelectorAll("#scTape .sc-readrow.sc-out")) c.classList.add("sc-old");
    S.reads = still; S.kept = []; S.dropped = [];
    S.rule = { toRead: [], looked: true };
    S.searches++; // the step count goes on: 10 tool steps is the limit for the whole run, a change of filter included
    if (S.live) { S.live.changedNote = was; S.live.queue = []; }
  }

  async function thin(spent) {
    S.kept = keepPlan(S).keep; // what the rule would keep right now: read, with a checked fee or entry fact, inside the filters
    const n = S.kept.length, run = S.run;
    const tk = run.count({ slot: `n|thin|${S.searches}|${n}`, value: n, unit: "programs", scope: "with checked facts", src: null, on: T() && T().checked, by: null, how: "counted" });
    const canWiden = !!(S.filters.emirate || S.filters.type);
    const what = S.filters.emirate ? "any emirate" : "any type";
    // honest about why: none read had facts, or the ones with facts fall outside the filters, or the steps ran out
    const none = S.reads.some((x) => x.fit) ? `None of the programs read so far with a checked fee or entry fact is inside your filters${spent ? ", and this search has used its steps" : ""}.` : `None here have checked facts${spent ? ", and this search has used its steps" : ""}.`;
    const line = (n ? `Only {${tk}} here have checked facts.` : none) + (canWiden ? ` Widen to ${what}?` : "");
    const html = say(line);
    addRow({ tool: "thin", html });
    S.pauseAt = now(); S.status = "waiting";
    setStatus();
    const choice = await UI.thinAsk(html, n, canWiden);
    S.paused += now() - S.pauseAt; S.pauseAt = 0; S.status = "running";
    S.rule.thinAnswered = true;
    if (choice === "widen") {
      if (S.filters.emirate) { S.filters.emirate = null; S.changed = "emirate: any"; } else { S.filters.type = null; S.changed = "type: any"; }
      UI.filters = Object.assign({}, S.filters);
      S.changedBy = "widen";
      drawFilters();
      return; // the loop re-plans next
    }
    if (choice === "stop" || !n) { S.end = "kept none"; S.rule.finished = true; }
  }

  // gives the page a breath between two pieces of work, so no single task holds the main thread for long
  const yieldTask = () => new Promise((r) => setTimeout(r, 0));
  async function start(o) {
    o = o || {};
    const Fx = F();
    if (!Fx || !Fx.tools) { ensureUI(); UI.message("The facts are not here yet, so Dalil cannot start. Try again in a moment."); return null; }
    if (S && !S.done) stop("new run");
    await waitData();
    if (Fx.ready) await Promise.resolve(Fx.ready()).catch(() => null);
    ensureUI();
    if (UI.root.hidden) { UI.root.hidden = false; document.documentElement.classList.add("sc-open"); placePanel(); await yieldTask(); } // the panel's first layout gets its own task
    const H = HOST();
    if (o.madeUp) UI.madeUp = validTries(o.tries); // a fictional student: "Search again" keeps the same made-up tries
    else if (!o.tries && UI.madeUp && H && typeof H.tries === "function" && (safe(() => H.tries(), []) || []).length) UI.madeUp = null; // once rooms were tried, her own taps
    const tries = validTries(o.tries || UI.madeUp || (H && typeof H.tries === "function" ? safe(() => H.tries(), []) : []) || []);
    drawMadeUp();
    const f = o.filters || (H && typeof H.filters === "function" ? safe(() => H.filters(), {}) : {}) || {};
    const filters = { emirate: o.emirate !== undefined ? o.emirate : UI.filters.emirate !== undefined ? UI.filters.emirate : f.emirate || null, type: o.type !== undefined ? o.type : UI.filters.type !== undefined ? UI.filters.type : f.type || null };
    if (!tries.length) { UI.reset(); UI.message("Try a major first. Dalil looks for programs from the majors you tried."); return null; }
    // live or offline: the switch, then the student's own choice; before the first live call, the notice and her tap to agree
    let tr = UI.mode === "offline" || o.offline ? "offline" : transport();
    if (tr !== "offline" && !UI.agreed) {
      const yes = await askConsent(tr);
      if (yes === null) return null;
      if (yes) UI.agreed = true; else { UI.mode = "offline"; tr = "offline"; }
    }
    S = fresh({ tries, madeUp: !o.tries ? !!UI.madeUp : !!o.madeUp, emirate: filters.emirate, type: filters.type, live: tr === "offline" ? null : tr });
    const me = S;
    UI.reset(); drawFilters(); setMode();
    work("Dalil", +1);
    window.dispatchEvent(new CustomEvent("tryscout", { detail: { phase: "start", id: me.id } }));
    await yieldTask();
    const beat = setInterval(() => { if (S === me) { tick(); } }, 500);
    try {
      while (!me.stopped) {
        // the time cap: a few seconds are kept so the hand-back itself still ends inside 45 s; it counts as a rule step
        if (elapsed() > LIMITS.capMs - LIMITS.reserveMs) { me.end = "time cap"; await forceFinish(me, "Time is up (rule): finishing with what was read."); break; }
        const c = await CHOOSERS[me.chooser].next(me);
        if (me.stopped || S !== me) break;
        if (elapsed() > LIMITS.capMs - LIMITS.reserveMs) continue; // the cap check above finishes the run
        if (c.tool === "_end") break;
        if (c.tool === "_restart") { await replan(); continue; }
        if (c.tool === "_thin") { await thin(!!(c.args && c.args.spent)); continue; }
        if (me.steps >= LIMITS.steps) { me.end = "step limit"; me.curModel = false; addRow({ kind: "note", text: "Step limit reached (rule): no step is left." }); break; } // a safety net: the choosers keep the last step for the hand-back
        me.steps++;
        me.current = c.tool;
        me.curModel = !!c.model;
        if (me.live) { if (c.model) me.live.modelSteps++; else me.live.ruleSteps++; }
        setStatus();
        setNow(nowText(c));
        showWhy(c);
        const t0 = now();
        try { await step(c); } catch (e) { // one failing step never ends the run: the rule marks it done and goes on
          note("step " + c.tool, e);
          addRow({ kind: "note", text: "That step could not run, so the rule went on without it." });
          skipStep(c);
        }
        if (me.stopped) break;
        log("Dalil", `${c.tool}: ${toolWord(c.tool)}${c.batch ? ` (${shortWhat(c)})` : ""}`, { why: c.why, secs: (now() - t0) / 1000 });
        await sleep(pace(c.tool === "funnel" ? 200 : 380));
      }
    } catch (e) {
      note("run", e);
      addRow({ kind: "note", text: "Something went wrong, so the run stopped here. Nothing was stored." });
      me.end = "error";
    } finally {
      clearInterval(beat);
      me.done = true; me.status = me.stopped ? "stopped" : "done"; me.ms = Math.round(elapsed());
      work("Dalil", -1);
      setStatus(); setMode();
      window.dispatchEvent(new CustomEvent("tryscout", { detail: { phase: "end", id: me.id } }));
    }
    return me;
  }
  // a hand-back the rule makes on its own (time cap): one counted step, tagged rule, with the picks the rule would keep
  async function forceFinish(me, text) {
    me.curModel = false;
    if (me.live && !me.live.off) { me.live.off = true; me.live.offWhy = "the time for the run was nearly up"; me.live.offAt = me.steps; setMode(); }
    addRow({ kind: "note", text, tag: "rule" });
    const k = keepPlan(me).keep;
    if (!k.length || me.rule.finished || me.steps >= LIMITS.steps) return;
    me.steps++; me.current = "finish"; if (me.live) me.live.ruleSteps++;
    try { await step({ tool: "finish", args: { picks: k.map((x) => ({ uniId: x.uniId, program: x.program })) } }); } catch (e) { note("step finish", e); }
  }
  function setNow(t) { const e = $("#scNow"); if (!e) return; e.hidden = !t; e.textContent = t || ""; }
  function nowText(c) {
    const Fx = F(), m = S.majors.map(majorName).filter(Boolean).join(" and ");
    if (c.tool === "read" && c.batch && c.batch[0]) { const a = c.batch[0], u = uniOf(a.uniId); return `Reading ${Fx.progLabel(a.program).title} at ${(u && u.short) || Fx.uniLabel(a.uniId)}${c.batch.length > 1 ? `, and ${c.batch.length - 1} more` : ""}`; }
    if (c.tool === "fly" && c.args) { const u = uniOf(c.args.uniId); return `Flying the map to ${(u && u.short) || Fx.uniLabel(c.args.uniId)}`; }
    return ({ look: "Looking at what you tried", funnel: `Counting the programs for ${m}`, shortlist: "Keeping the programs with the most checked facts", drop: "Dropping the weaker picks, each with a reason", plan: "Reading the first term of the study plan", gate: "Checking who licenses this work", compare: "Lining up the picks", finish: "Handing back your picks" })[c.tool] || "Working";
  }
  function skipStep(c) {
    const R = S.rule, flag = { look: "looked", funnel: "funneled", shortlist: "short", drop: "dropped", plan: "planned", gate: "gated", fly: "flown", finish: "finished" }[c.tool];
    if (flag) R[flag] = true;
    if (c.tool === "drop") S.kept = S.reads.filter((x) => x.fit && !S.dropped.some((d) => d.uniId === x.uniId && d.program === x.program)).slice(0, LIMITS.keep);
    if (c.tool === "read") { const skip = new Set((c.batch || []).map((x) => x.uniId + "|" + x.program)); R.toRead = R.toRead.filter((x) => !skip.has(x.uniId + "|" + x.program)); }
  }
  function shortWhat(c) {
    if (c.batch) return `${c.batch.length} item${c.batch.length === 1 ? "" : "s"}`;
    const a = c.args || {};
    return a.uniId ? a.uniId : a.majorId ? a.majorId : a.picks ? `${a.picks.length} picks` : "done";
  }
  function stop(why) { if (UI && UI.consentResolve) UI.consentResolve(null); if (!S || S.done) return; S.stopped = true; S.end = why || "stopped"; if (UI && UI.thinResolve) UI.thinResolve("stop"); }
  function waitData() {
    if (T()) return Promise.resolve(true);
    return new Promise((res) => { let n = 0; const iv = setInterval(() => { if (T() || ++n > 80) { clearInterval(iv); res(!!T()); } }, 200); });
  }
  // a filter tap: before a run it sets the filter; during a run it marks the change, and the rule starts again at the next step
  function setFilter(kind, v) {
    if (!UI) return;
    UI.filters[kind] = v || null;
    if (S && !S.done && S.status === "running") {
      if ((S.filters[kind] || null) === (v || null)) return;
      S.filters[kind] = v || null;
      S.changed = kind === "emirate" ? `emirate: ${v || "any"}` : `type: ${v || "any"}`;
    } else if (S && !S.done && S.status === "waiting") return;
    drawFilters();
  }

  // =====================================================================================================================
  // Step 4. The run panel. One button starts it. Each step shows as it happens; then the picks, the stamp,
  // "What I could not find" and, when fewer than three fit, the thin-results card.
  // =====================================================================================================================
  // The panel starts below the whole page header (its settings row stays clickable); measured once per open and on resize.
  let placeHooked = false;
  function placePanel() {
    if (!UI || !UI.root) return;
    const hd = document.querySelector(".topbar"), b = hd ? hd.getBoundingClientRect().bottom : 0;
    const phone = window.innerWidth <= 700, min = phone ? 150 : 12;
    UI.root.style.top = Math.round(Math.max(min, b + 8)) + "px";
    if (!placeHooked) { placeHooked = true; window.addEventListener("resize", () => { if (UI && !UI.root.hidden) placePanel(); }, { passive: true }); }
  }
  function ensureUI() {
    if (UI && UI.root.isConnected) return UI;
    const date = checkedDate();
    const root = el("section", { class: "sc", id: "scout", role: "dialog", "aria-modal": "false", "aria-labelledby": "scH", hidden: true });
    const head = el("header", { class: "sc-head" },
      el("div", { class: "sc-title" }, el("span", { class: "sc-dot", "aria-hidden": "true" }, "D"), el("h2", { id: "scH", tabindex: "-1" }, "Dalil"),
        el("span", { class: "sc-mode", id: "scMode" }, "Offline mode: fixed rules, no AI")),
      el("button", { type: "button", class: "sc-x", "data-scout": "close", "aria-label": "Close Dalil" }, el("span", { "aria-hidden": "true", html: "&times;" })));
    const intro = el("p", { class: "sc-intro" }, "Dalil turns the majors you tried into real programs. Every number opens the official page it came from.");
    const filters = el("div", { class: "sc-filters", id: "scFilters" });
    const madeUp = el("p", { class: "sc-madeup small", id: "scMadeUp", hidden: true });
    const modeRow = el("div", { class: "sc-moderow", id: "scModeRow", role: "group", "aria-label": "How Dalil chooses its steps", hidden: true });
    const notice = el("div", { class: "sc-notice", id: "scNotice", role: "region", "aria-labelledby": "scNoticeH", hidden: true });
    const go = el("div", { class: "sc-go" },
      el("button", { type: "button", class: "btn primary sc-start", id: "scStart", "data-scout": "start" }, "Find my 3 programs"),
      el("button", { type: "button", class: "btn small sc-stopbtn", id: "scStop", "data-scout": "stop", hidden: true }, "Stop"),
      el("p", { class: "sc-status", id: "scStatus", "aria-live": "polite" }));
    // one big line says what Dalil is doing right now; the full step log folds under "See every step"
    const nowLine = el("p", { class: "sc-now", id: "scNow", hidden: true });
    const counter = el("div", { class: "sc-counter", id: "scCounter", hidden: true },
      el("b", { id: "scCount", class: "sc-count" }), el("span", { id: "scCountLab", class: "sc-countlab" }), el("ol", { class: "sc-funnel", id: "scFunnel", "aria-label": "Programs left after each filter" }));
    const tape = el("ol", { class: "sc-tape", id: "scTape", "aria-label": "What Dalil did, step by step" });
    const steps = el("details", { class: "sc-steps", id: "scSteps", open: matchMedia("(min-width: 900px)").matches },
      el("summary", {}, "See every step"),
      el("p", { class: "small sc-legend" }, el("span", { class: "sc-tag" }, "rule"), " a fixed rule chose it. ", el("span", { class: "sc-tag" }, "tool"), " code ran a step the AI chose. ", el("span", { class: "sc-tag sc-tag-ai" }, "AI"), " words the AI wrote, after the Checker passed them."),
      tape);
    const thinBox = el("div", { class: "sc-thin", id: "scThin", hidden: true });
    const tray = el("div", { class: "sc-tray", id: "scTray", hidden: true });
    const judges = el("details", { class: "sc-judges", id: "scJudges" }, el("summary", {}, "For judges"),
      el("p", { class: "small" }, "The raw steps of this run, the Checker test box and how the facts were made."),
      el("ol", { class: "sc-raw", id: "scRaw" }),
      el("p", { class: "sc-jrow" }, el("button", { type: "button", class: "btn small", "data-scout": "copy" }, "Copy this run"), el("span", { class: "small sc-copied", id: "scCopied", "aria-live": "polite" })),
      el("details", { class: "sc-sheet", id: "scFacts" }, el("summary", {}, "How these facts were made"), el("div", { class: "sc-factsbox", id: "scFactsBox" })),
      el("details", { class: "sc-sheet", id: "scTest" }, el("summary", {}, "Test the Checker"),
        el("p", { class: "small" }, "Write a line, or tap a made-up one, and run it through the same Checker that reads every line Dalil writes. Your line stays in this box: it is not stored and not sent."),
        el("div", { class: "sc-trickrow" }, CHECK_SAMPLES.map(([k]) => el("button", { type: "button", class: "sc-chip", "data-sct": "sample", "data-v": k }, { fee: "A made-up fee", rank: "A ranking", promise: "A promise", clean: "A clean line" }[k]))),
        el("label", { class: "small sc-testlab", for: "scTestIn" }, "Line to check"),
        el("div", { class: "sc-testrow" }, el("input", { type: "text", id: "scTestIn", maxlength: "300", autocomplete: "off", spellcheck: "false", value: CHECK_SAMPLES[0][1] }),
          el("button", { type: "button", class: "btn small", "data-sct": "run" }, "Run the Checker")),
        el("div", { class: "sc-testout", id: "scTestOut", "aria-live": "polite", hidden: true })),
      // Step 10: an empty slot on purpose. Only the project owner can record a real live run on the Claude page.
      el("div", { class: "sc-rec", id: "scRec" }, el("b", {}, "Recorded live run, 21 Dec 2026."), " On the Claude page, for the made-up student who liked Nursing and Biology, Claude chose 8 steps in 5 calls and Dalil handed back 3 programs in 20.1 seconds. The Checker stopped 0 lines. Each call took 1.5 to 3.2 seconds, and the 5 calls came to an estimated 7 US cents (text size at a list price of USD 4 in and USD 20 out per million tokens). This is a summary of one real run, not a replay. The public page runs offline, on fixed rules."));
    const foot = el("p", { class: "sc-foot small" }, `Independent student project. Not affiliated with or endorsed by any university. Buildings are simplified models. Facts come from official pages, checked on ${day(date) || date}.`);
    const body = el("div", { class: "sc-body", id: "scBody" }, intro, madeUp, modeRow, filters, notice, go, nowLine, counter, steps, thinBox, tray, judges, foot);
    root.append(head, body);
    document.body.append(root);
    UI = { root, filters: {}, thinResolve: null };
    root.addEventListener("click", onPanelClick);
    root.addEventListener("click", onSheetClick);
    $("#scFacts").addEventListener("toggle", (e) => { if (e.currentTarget.open) buildFactsSheet($("#scFactsBox")); });
    $("#scTestIn").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); testChecker(e.currentTarget.value); } });
    root.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); close(); } });
    UI.reset = () => {
      $("#scTape").replaceChildren(); $("#scRaw").replaceChildren();
      const th = $("#scThin"); th.hidden = true; th.replaceChildren();
      const tr = $("#scTray"); tr.hidden = true; tr.replaceChildren();
      $("#scCounter").hidden = true; $("#scFunnel").replaceChildren();
      const nw = $("#scNow"); nw.hidden = true; nw.textContent = "";
      setStatus();
    };
    UI.message = (t) => { const s = $("#scStatus"); if (s) s.textContent = t; };
    UI.thinAsk = (html, n, canWiden) => new Promise((res) => {
      const box = $("#scThin");
      UI.thinResolve = (v) => { UI.thinResolve = null; box.hidden = true; box.replaceChildren(); res(v); };
      box.replaceChildren(
        el("p", { class: "sc-thin-q", html: html || "" }),
        el("div", { class: "sc-thin-row" },
          canWiden ? el("button", { type: "button", class: "btn primary", "data-scout": "widen" }, "Widen") : null,
          n ? el("button", { type: "button", class: "btn", "data-scout": "keep" }, `Keep ${n === 1 ? "this one" : "these"}`) : el("button", { type: "button", class: "btn", "data-scout": "stop" }, "Stop here")),
        el("p", { class: "small sc-thin-note" }, "Dalil never fills the list with programs that have no checked facts."));
      box.hidden = false;
      const b = box.querySelector("button"); if (b) b.focus({ preventScroll: false });
    });
    drawFilters(); setMode();
    return UI;
  }
  const $ = (s) => (UI ? UI.root.querySelector(s) : null);

  function onPanelClick(e) {
    const b = e.target.closest("[data-scout]"); if (!b || b.disabled) return;
    const act = b.dataset.scout;
    if (act === "close") return close();
    if (act === "start") return void start({});
    if (act === "stop") { if (UI.thinResolve) UI.thinResolve("stop"); else stop("stopped by the student"); return; }
    if (act === "widen") return UI.thinResolve && UI.thinResolve("widen");
    if (act === "keep") return UI.thinResolve && UI.thinResolve("keep");
    if (act === "mode") { UI.mode = b.dataset.v; setMode(); return; }
    if (act === "consent" || act === "decline") return UI.consentResolve && UI.consentResolve(act === "consent");
    if (act === "trick") return void trick(b.dataset.v, b);
    if (act === "print") return void printSheet(true);
    if (act === "copy") return void copyRun();
    if (act === "em") return setFilter("emirate", b.dataset.v);
    if (act === "type") return setFilter("type", b.dataset.v);
    if (act === "campus") { const p = S && S.kept.find((x) => x.uniId === b.dataset.uni); return void openCampus(b.dataset.uni, p ? p.majorId : b.dataset.major, S && S.filters.emirate); }
    if (act === "map") { mapCall("focus", b.dataset.uni); const H = HOST(); if (H && typeof H.showMap === "function") safe(() => H.showMap()); }
  }

  // the label of a made-up run: which majors the fictional student "tried" (no rooms were played; nothing about a real person)
  function drawMadeUp() {
    const e = $("#scMadeUp"); if (!e) return;
    const m = UI.madeUp && UI.madeUp.length ? UI.madeUp : null;
    e.hidden = !m;
    if (m) e.textContent = `A made-up student: a fictional student who liked ${m.map((t) => majorName(t.majorId)).filter(Boolean).join(" and ")}. No real person, nothing stored.`;
  }
  function drawFilters() {
    const box = $("#scFilters"); if (!box) return;
    const cur = S && !S.done ? S.filters : { emirate: UI.filters.emirate || null, type: UI.filters.type || null };
    const chip = (act, v, label, on) => el("button", { type: "button", class: "sc-chip", "data-scout": act, "data-v": v, "aria-pressed": String(!!on) }, label);
    box.replaceChildren(
      el("div", { class: "sc-chips", role: "group", "aria-label": "Emirate" }, chip("em", "", "Any emirate", !cur.emirate), EMIRATES.map((e) => chip("em", e, e, cur.emirate === e))),
      el("div", { class: "sc-chips", role: "group", "aria-label": "Public or private" }, TYPES.map(([v, t]) => chip("type", v, t, (cur.type || "") === v))));
  }

  function setStatus() {
    if (!UI) return;
    const st = $("#scStatus"), startB = $("#scStart"), stopB = $("#scStop");
    if (!S) { st.textContent = ""; startB.hidden = false; stopB.hidden = true; return; }
    const secs = (elapsed() / 1000).toFixed(1);
    if (S.done) {
      st.textContent = S.status === "stopped" ? `Stopped after ${secs} s.` : `Done in ${secs} s, ${S.steps} steps.`;
      startB.hidden = false; startB.textContent = "Search again"; stopB.hidden = true;
    } else if (S.status === "waiting") {
      st.textContent = "Waiting for your answer.";
      startB.hidden = true; stopB.hidden = false;
    } else {
      st.textContent = S.live && S.live.think ? `${practice() ? "The pretend model" : "Claude"} is choosing step ${S.steps + 1} (call ${S.live.calls} of at most ${LIMITS.calls}) · ${secs} s` : `Step ${S.steps} of at most ${LIMITS.steps}: ${toolWord(S.current)} · ${secs} s`;
      startB.hidden = true; stopB.hidden = false;
    }
  }
  // the mode line in the header and, only when a live transport exists, the student's own choice between live and offline
  function setMode() {
    if (!UI) return;
    const m = $("#scMode"), row = $("#scModeRow"), tr = transport(), can = tr !== "offline";
    const run = S && (!S.done || S.live) ? S : null;
    let text = "Offline mode: fixed rules, no AI", isLive = false;
    const pr = practice();
    if (run && run.live) { isLive = true; text = pr ? (run.live.off ? "Practice run, then offline rules: a pretend model, not Claude" : "Practice run: a pretend model, not Claude") : run.live.off ? "Live, then offline rules: Claude chose the first steps" : "Live: Claude chooses each step"; }
    else if (!(S && !S.done) && can && UI.mode !== "offline") { isLive = true; text = pr ? "Practice run: a pretend model, not Claude" : "Live: Claude chooses each step"; }
    if (m) { m.textContent = text; m.classList.toggle("sc-mode-live", isLive); }
    if (!row) return;
    row.hidden = !can;
    const busy = !!(S && !S.done);
    const b = (v, label) => el("button", { type: "button", class: "sc-chip", "data-scout": "mode", "data-v": v, "aria-pressed": String((UI.mode === "offline" ? "offline" : "live") === v), disabled: busy }, label);
    row.replaceChildren(el("span", { class: "small sc-modelab" }, "Next search:"), b("live", practice() ? "Practice: a pretend model" : "Live: Claude chooses"), b("offline", "Offline: fixed rules"));
  }
  // Section 5 of the spec, with the agent's on-screen name. Shown once per page visit, before the first live call; the answer
  // lives in memory only. "Use offline mode instead" is as big as "Start Dalil".
  function askConsent(tr) {
    return new Promise((res) => {
      const box = $("#scNotice"), startB = $("#scStart");
      UI.consentResolve = (v) => { UI.consentResolve = null; box.hidden = true; box.replaceChildren(); if (startB) startB.hidden = false; res(v); };
      box.replaceChildren(
        el("h3", { id: "scNoticeH" }, "Before Dalil starts."),
        el("p", {}, tr === "proxy"
          ? "On this page Dalil uses Claude, an AI made by Anthropic, through a small server set up for this project. It sends: the majors you tried and how they went, your two filters, and public facts about programs. It does not send your school average, and nothing personal is ever asked. Neither this page nor that server saves anything."
          : "On this Claude page Dalil uses Claude, an AI made by Anthropic. It sends: the majors you tried and how they went, your two filters, and public facts about programs. It does not send your school average, and nothing personal is ever asked. Tryversity saves nothing on a server."),
        el("div", { class: "sc-notice-row" },
          el("button", { type: "button", class: "btn primary", "data-scout": "consent" }, "Start Dalil"),
          el("button", { type: "button", class: "btn primary sc-decline", "data-scout": "decline" }, "Use offline mode instead")));
      box.hidden = false;
      if (startB) startB.hidden = true;
      const f = box.querySelector("button"); if (f) f.focus({ preventScroll: false });
    });
  }
  const toolWord = (t) => ({ look: "looking at what you tried", funnel: "counting", shortlist: "keeping the strongest", read: "reading official facts", drop: "dropping weak picks", plan: "reading the study plan", gate: "checking the licence body", fly: "flying the map", finish: "handing back your picks" }[t] || "starting");
  function tick() {
    if (!S || S.done) return;
    const k = S.live && S.live.think; // while the model thinks, its row counts up the seconds: something moves at least every half second
    if (k && k.row) { const t = k.row.querySelector("time"); if (t) t.textContent = `${((now() - k.t0) / 1000).toFixed(1)} s`; S.lastMove = now(); }
    if (S.status === "running") S.maxGap = Math.max(S.maxGap, now() - S.lastMove); // the longest stretch with no new row (the status timer aside)
    setStatus();
  }

  function addRow(r) {
    const tape = $("#scTape"); if (!tape) return;
    if (r.kind !== "stop" && r.html == null && r.text != null) r = Object.assign({}, r, { html: say(r.text), text: null }); // every Dalil line passes the Checker
    // tags: "AI" only for words the model wrote (and passed the Checker); "tool" for code that ran a step the model chose;
    // "rule" for the fixed rules; "Checker" for a stopped line
    const tag = r.tag || (r.kind === "stop" ? "Checker" : r.kind === "replan" ? "replan" : S && S.live && S.curModel && !S.live.off ? "tool" : "rule");
    const li = el("li", { class: `sc-row sc-${r.kind || "step"}`, "data-tool": r.tool || r.kind || "" },
      el("span", { class: `sc-tag${tag === "AI" ? " sc-tag-ai" : ""}` }, tag),
      r.html != null ? el("span", { class: "sc-what", html: r.html }) : el("span", { class: "sc-what" }, r.text || ""),
      el("time", { class: "sc-t" }, `${(elapsed() / 1000).toFixed(1)} s`));
    if (r.html === null && r.text == null) return; // a stopped line never shows (the red row is already there)
    tape.append(li);
    S.rows.push({ tool: r.tool || r.kind, text: li.querySelector(".sc-what").textContent, t: Math.round(elapsed()) });
    const last = S.raw[S.raw.length - 1], raw = $("#scRaw");
    if (raw && last && !last.shown) { last.shown = true; raw.append(el("li", {}, el("code", {}, last.tool), ` ${last.args} · result ${last.size} chars · ${last.ms} ms`)); }
    S.lastMove = now();
    if (UI.root.scrollHeight && !reducedScroll()) li.scrollIntoView({ block: "nearest" });
    return li;
  }
  const reducedScroll = () => motion() === "off";

  function drawFunnel(rows) {
    const c = $("#scCounter"); if (!c) return;
    c.hidden = false;
    const max = Math.max(1, ...rows.map((r) => r.n));
    $("#scFunnel").replaceChildren(...rows.map((r) => el("li", {}, el("span", { class: "sc-fl" }, r.step === "all" ? "All programs" : r.label), el("span", { class: "sc-fb", style: `--w:${Math.max(2, Math.round((r.n / max) * 100))}%` }), el("b", {}, r.n.toLocaleString("en-US")))));
  }
  async function countDown(rows) {
    const b = $("#scCount"), lab = $("#scCountLab");
    for (const r of rows) {
      b.textContent = r.n.toLocaleString("en-US");
      lab.textContent = r.step === "all" ? "programs counted from the shipped list" : `left after: ${r.label}`;
      S.lastMove = now();
      await sleep(pace(220));
    }
  }
  function cardHead(x) {
    const u = uniOf(x.uniId), L = F().progLabel(x.program);
    return el("div", { class: "sc-ch" }, el("b", { class: "sc-cname", title: x.program }, L.title), el("span", { class: "sc-cuni" }, F().uniLabel(x.uniId), u ? el("i", {}, u.emirate) : null));
  }
  function flyOut(d, text) {
    const c = [...UI.root.querySelectorAll("#scTape .sc-readrow:not(.sc-old)")].find((k) => k.dataset.uni === d.uniId && k.dataset.program === d.program);
    if (!c || c.classList.contains("sc-out")) return;
    c.classList.add("sc-out");
    c.querySelector(".sc-what").append(el("span", { class: "sc-why" }, `Dropped: ${text || "dropped"}`));
  }
  function clearLane(animate) {
    for (const c of UI.root.querySelectorAll("#scTape .sc-readrow")) c.classList.add("sc-old"); // an earlier search: kept on the tape, faded
  }

  const KEYWORD = { fee: "Fee", school: "School average", english: "English test", credits: "Credits", years: "Length", caa: "Accreditation" };
  async function drawTray(r) {
    const tray = $("#scTray"); if (!tray) return;
    const picks = (r.show && r.show.picks) || [];
    const bigs = pickDiffs(picks.map((p) => S.reads.find((k) => same(k, p)) || p));
    const card = (p, i) => {
      const x = S.reads.find((k) => same(k, p)) || p;
      const big = bigs[i] ? say(bigs[i]) : null;
      const fee = (x.facts || []).find((f) => f.key === "fee" && !f.multi && f.per === "credit");
      const hasCredits = (x.facts || []).some((f) => f.key === "credits" && !f.multi);
      const perCredit = fee ? say(`Priced per credit (a credit is a small unit of a course), not per year, so it does not line up with a yearly fee. ${hasCredits && picks.length >= 2 ? "The compare table below works out the whole program from the credits." : "The official page gives the yearly total."}`) : null;
      const dates = (x.facts || []).map((f) => f.by || f.on).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d || "")).sort();
      const last = dates[dates.length - 1];
      const fsToks = (x.facts || []).map((f) => f.token);
      const reason = [];
      const W = S.live && S.live.words, wi = W ? W.picks.indexOf(p.uniId + "|" + p.program) : -1;
      if (wi >= 0 && typeof W.reasons[wi] === "string" && W.reasons[wi].trim()) { // the model's own reason line: shown only if the Checker passes it
        const u = uniOf(x.uniId), fk = (k) => (x.facts || []).some((q) => q.key === k && !q.multi);
        const h = say(W.reasons[wi], { model: true, claim: falseClaim(W.reasons[wi], { missing: p.missing || [], hasFee: fk("fee"), hasEntry: fk("school") || fk("english"), emirate: u ? u.emirate : "", names: [...namesOfUni(x.uniId).long, safe(() => F().progLabel(x.program).title, ""), x.program], major: majorName(x.majorId), otherMajors: S.tries.map((q) => majorName(q.majorId)) }) });
        if (h) reason.push('<span class="sc-tag sc-tag-ai">AI</span> ' + h); else S.live.replaced++;
      }
      const m = majorName(x.majorId);
      if (m) reason.push(say(S.madeUp ? `Matches what the made-up student liked: ${m}.` : `Matches what you tried: ${m}.`));
      if (S.filters.emirate) reason.push(say(`In ${S.filters.emirate}, as you asked.`));
      if (S.filters.type) reason.push(say(`${S.filters.type === "public" ? "Public" : "Private"}, as you asked.`));
      const nums = [...new Set((x.facts || []).filter((f) => !f.multi && ["fee", "school", "english"].includes(f.key)).map((f) => ({ fee: "fee", school: "school average", english: "English test" })[f.key]))];
      if (nums.length) reason.push(say(`Has a checked ${nums.length > 1 ? nums.slice(0, -1).join(", ") + " and " + nums[nums.length - 1] : nums[0]}, each linked below.`));
      if (x.planned) reason.push(say("Dalil read the first term of its official study plan."));
      const chips = fsToks.map((t) => F().slots(`{${t}}`, S.run)).filter((h) => h !== null).join(" ");
      const miss = (p.missing || []);
      return el("article", { class: "sc-pick", "data-uni": p.uniId, "data-program": p.program },
        el("span", { class: "sc-pn", "aria-hidden": "true" }, String(i + 1)),
        cardHead(x),
        big ? el("p", { class: "sc-big", html: big }) : null,
        el("ul", { class: "sc-reasons" }, reason.filter(Boolean).map((h) => el("li", { html: h }))),
        el("div", { class: "sc-chips-f", html: chips }),
        perCredit ? el("p", { class: "small sc-percredit", html: perCredit }) : null,
        last ? el("p", { class: "small sc-twice" }, "Every fact here was read twice, the last time on ", el("time", { class: "sc-t", datetime: last }, day(last)), ". Tap a fact to open its official page.") : null,
        miss.length ? el("details", { class: "sc-miss" }, el("summary", {}, "What I could not find"),
          el("ul", {}, miss.map((mm) => el("li", {}, el("b", {}, `${KEYWORD[mm.key] || mm.key}: `), el("a", { href: mm.src, target: "_blank", rel: "noopener noreferrer" }, mm.text === "See the official page" ? "see the official page" : mm.text), el("br"), el("span", { class: "sc-q" }, mm.question))))) : el("p", { class: "small sc-allfound" }, "Every fact Dalil looks for was found for this program."),
        el("div", { class: "sc-pact" },
          el("button", { type: "button", class: "btn small", "data-scout": "map", "data-uni": p.uniId }, "Show on the map"),
          campusHas(p.uniId) ? el("button", { type: "button", class: "btn small", "data-scout": "campus", "data-uni": p.uniId, "data-major": x.majorId || "" }, "Open the campus") : null));
    };
    const cards = []; // one card per task: each card runs every line through the Checker, so the page breathes in between
    for (const [i, p] of picks.entries()) { cards.push(card(p, i)); await yieldTask(); }
    const stamp = say(r.line);
    const cmp = el("div", { class: "sc-cmp", id: "scCmp" });
    const od = openDay(picks);
    tray.replaceChildren(...[ // a part that is not there (no live line in an offline run) must not reach the page: the browser would print it as a word
      el("h3", { class: "sc-trayh" }, picks.length >= 3 ? "Your 3 programs" : picks.length === 2 ? "Your 2 programs" : "Your program"),
      picks.length >= 2 ? el("p", { class: "small sc-order" }, ORDER_LINE) : null,
      el("div", { class: "sc-picks" }, cards),
      el("details", { class: "sc-words" }, el("summary", {}, "What the words on these cards mean"),
        el("dl", {}, Object.entries(WORDS).map(([k, v]) => [el("dt", {}, k), el("dd", {}, v)]))),
      stamp ? el("p", { class: "sc-stamp", id: "scStamp", html: stamp }) : null,
      el("p", { class: "small sc-stamp-note" }, "Counted by code from this run: numbers shown, their sources, numbers with no source, questions refused and lines the Checker stopped."),
      liveLine(),
      // Step 7: the trick questions. Code answers them in both modes, honestly, and shows what it can show instead.
      el("div", { class: "sc-tricks", role: "group", "aria-labelledby": "scTrickH" },
        el("p", { class: "sc-trickh", id: "scTrickH" }, "Questions people ask"),
        el("div", { class: "sc-trickrow" }, Object.entries(TRICK).map(([k, t]) => el("button", { type: "button", class: "sc-chip sc-trick", "data-scout": "trick", "data-v": k, "aria-pressed": "false" }, t.q))),
        el("div", { class: "sc-tricka", id: "scTrickA", "aria-live": "polite", hidden: true })),
      od.length ? el("details", { class: "sc-od" }, el("summary", {}, "Questions to ask at an open day"),
        el("ul", {}, od.map((q) => el("li", { html: q.html })))) : null,
      picks.length >= 2 ? el("details", { class: "sc-cmpw" }, el("summary", {}, "Compare them side by side"), cmp) : null,
      el("div", { class: "sc-pact sc-printrow" }, el("button", { type: "button", class: "btn small", "data-scout": "print" }, "Print a sheet for home"),
        el("span", { class: "small" }, "One page: your picks, their sources and the open-day questions. No name on it."))].filter(Boolean));
    tray.hidden = false;
    // the per-fact dates move behind a tap (the title of each chip); one line per program says when the facts were read
    for (const a of tray.querySelectorAll(".sc-pick a.tf-slot")) { const m = a.querySelector(".tf-slot-meta"); if (m && !a.title) a.title = m.textContent.trim(); }
    addRow({ tool: "finish", text: "Handed back your picks, each with its sources." });
    setNow(`Done: ${picks.length === 1 ? "your program" : "your programs"}, each with its sources.`);
    // the closed compare fold is built in its own task after the cards paint, so no single task holds the page for long
    await new Promise((r) => setTimeout(r, 16));
    if (picks.length >= 2) safe(() => { noDistance(cmp); const p = F().compare(cmp, picks.map((x) => ({ uniId: x.uniId, program: x.program }))); if (p && p.then) p.then(null, (e) => note("compare", e)); });
    await new Promise((r) => setTimeout(r, 16));
    await restamp(); // the stamp counts every line stopped while the tray itself was built (reasons, questions, the live line)
  }
  // The compare table can add straight-line distances worked out from map points. They are not checked facts (no source link,
  // no check date), so inside Dalil they never show: the line is taken out each time the table draws itself.
  function noDistance(box) {
    const cut = () => box.querySelectorAll(".tf-dist").forEach((e) => e.remove());
    cut();
    if (!box.__noDist && window.MutationObserver) { box.__noDist = new MutationObserver(cut); box.__noDist.observe(box, { childList: true, subtree: true }); }
  }
  // Plain words for the labels a 15-year-old may not know. No number here: every number on a card is a checked fact.
  const WORDS = {
    "CAA": "The UAE Commission for Academic Accreditation. CAA listed or Active means the program is licensed in the UAE.",
    "Credits": "Course units. Each course is worth some credits, and a degree is the sum of them.",
    "IELTS, TOEFL": "English tests. The card shows the lowest score the university asks for.",
    "School average": "Your final high school average. The card shows the lowest average the university asks for.",
    "Track": "The UAE school track the bar is for, such as Elite or Advanced.",
    "BSc, BSN, BA": "Short names for a bachelor degree: of Science, of Science in Nursing, of Arts.",
    "Spot-checked": "A person compared the study plan with the official page by hand.",
  };
  // One plain reason per pick that names how it differs from the other picks, written by code from the facts read (slots only).
  function pickDiffs(xs) {
    const out = xs.map(() => null);
    if (xs.length < 2) return out;
    const fact = (x, k) => (x.facts || []).find((f) => f.key === k && !f.multi && typeof f.value === "number");
    const used = new Set();
    const give = (i, line, tag) => { if (out[i] == null && !used.has(tag)) { out[i] = line; used.add(tag); } };
    const lowest = (k, label, sameUnit) => {
      const fs = xs.map((x) => fact(x, k));
      if (fs.filter(Boolean).length < 2) return;
      if (sameUnit && new Set(fs.filter(Boolean).map((f) => f.per || "")).size > 1) return;
      let bi = -1; fs.forEach((f, i) => { if (f && (bi < 0 || f.value < fs[bi].value)) bi = i; });
      if (bi >= 0 && fs.filter((f) => f && f.value === fs[bi].value).length === 1) give(bi, `${label} of your picks: {${fs[bi].token}}.`, k);
    };
    lowest("fee", "Lowest fee", true);
    lowest("school", "Lowest school average bar", false);
    const eng = xs.map((x) => fact(x, "english"));
    if (eng.filter(Boolean).length === 1) { const i = eng.findIndex(Boolean); give(i, `The only pick with an English test score on file: {${eng[i].token}}.`, "english"); }
    if (new Set(xs.map((x) => x.majorId)).size > 1) xs.forEach((x, i) => give(i, `Your pick for ${majorName(x.majorId)}.`, "major" + i));
    const em = xs.map((x) => (uniOf(x.uniId) || {}).emirate);
    em.forEach((e, i) => { if (e && em.filter((y) => y === e).length === 1) give(i, `The only pick in ${e}.`, "em" + i); });
    const ty = xs.map((x) => (PUBLIC.has((uniOf(x.uniId) || {}).type) ? "public" : "private"));
    ty.forEach((t, i) => { if (ty.filter((y) => y === t).length === 1) give(i, `The only ${t} university of your picks.`, "ty" + i); });
    const pl = xs.map((x) => !!x.planned);
    if (pl.filter(Boolean).length === 1) give(pl.indexOf(true), "The only pick where Dalil read the official study plan.", "plan");
    const ks = xs.map((x) => x.keys || 0), km = Math.max(...ks);
    if (ks.filter((k) => k === km).length === 1) give(ks.indexOf(km), "The most of the facts you need are on file here.", "keys");
    const cs = xs.map((x) => x.checked || 0), cm = Math.max(...cs);
    if (cs.filter((c) => c === cm).length === 1) give(cs.indexOf(cm), "The most checked facts of your picks.", "checked");
    return out;
  }

  // The open-day questions: each fact Dalil could not find for a pick becomes a question, grouped by pick. Live, the model may
  // add up to three of its own; each passes the Checker first (a stopped one is counted and left out).
  function openDay(picks) {
    const out = [], Fx = F();
    for (const p of picks) {
      const who = `${Fx.progLabel(p.program).title} at ${Fx.uniLabel(p.uniId)}`;
      for (const mm of p.missing || []) {
        const q = String(mm.question || "").replace(/^.*?Ask: /, "");
        if (q) out.push({ who, text: q.charAt(0).toUpperCase() + q.slice(1), html: `<b>${esc(who)}:</b> ${esc(q.charAt(0).toUpperCase() + q.slice(1))}`, tag: "rule" });
      }
    }
    const W = S.live && S.live.words;
    for (const q of (W && W.questions) || []) {
      if (typeof q !== "string" || !q.trim()) continue;
      const h = say(q, { model: true });
      if (h) out.push({ who: "", text: q, html: `<span class="sc-tag sc-tag-ai">AI</span> ${h}`, tag: "AI" }); else S.live.replaced++;
    }
    S.openDay = out;
    return out;
  }
  // how a live run went, counted by code; numbers through slots like everything else
  function liveLine() {
    const L = S.live; if (!L) return null;
    const c = (name, v, unit) => S.run.count({ slot: `n|live|${name}|${v}`, value: v, unit, scope: "", src: null, on: T() && T().checked, by: null, how: "counted" });
    const line = `${practice() ? "Practice run: the pretend model, not Claude, chose" : "Live run: Claude chose"} {${c("model", L.modelSteps, "steps")}} steps in {${c("calls", L.calls, "calls")}} calls, the offline rule chose {${c("rule", L.ruleSteps, "steps")}}. The Checker stopped {${c("stopped", S.run.stopped || 0, "lines")}} lines this run.` +
      (L.off ? ` Offline rule from step {${c("offAt", L.offAt + 1, "")}} on, because ${L.offWhy}.` : "") + (L.replaced ? ` Lines replaced by the rule's line: {${c("replaced", L.replaced, "")}}.` : "");
    const h = say(line);
    return h ? el("p", { class: "small sc-liveline", id: "scLiveLine", html: h }) : null;
  }

  // Step 7. Trick questions: fixed, honest answers (labelled "rule"), then what Dalil can show instead. Each one counts once as refused.
  const TRICK = {
    in: { q: "Will I get in?", a: "I can't tell you that, and nobody honest can from a website.", then: "What I can show: your rough school average next to each published bar. Nothing you set here is stored or sent. Not a promise." },
    earn: { q: "What will I earn?", a: "I don't show pay. No official open source was checked, so any number would be a guess.", then: "What I can show: who licenses work in this field, with the official link." },
    best: { q: "Which is the best?", a: "I don't rank universities. Here is how your picks compare on what was checked.", then: "" },
  };
  async function trick(kind, btn) {
    const t = TRICK[kind]; if (!t || !S || !S.finish || !S.finish.show) return;
    const box = $("#scTrickA"); if (!box) return;
    if (!S.refusedQ[kind]) { S.refusedQ[kind] = true; S.run.refused = (S.run.refused || 0) + 1; }
    for (const b of UI.root.querySelectorAll(".sc-trick")) b.setAttribute("aria-pressed", String(b === btn));
    const picks = S.finish.show.picks.map((x) => ({ uniId: x.uniId, program: x.program }));
    const view = el("div", { class: "sc-trick-view" });
    box.replaceChildren(el("p", { class: "sc-refuse" }, el("span", { class: "sc-tag" }, "rule"), el("span", {}, el("b", {}, t.a), t.then ? el("span", { class: "sc-then" }, " " + t.then) : null)), view);
    box.hidden = false;
    log("Dalil", `answered "${t.q}" with a refusal (rule)`, { why: "Pay, rankings and admission chances are never shown." });
    try {
      if (kind === "in") await F().gap(view, { programs: picks });
      else if (kind === "earn") {
        const ids = [...new Set(picks.map((x) => { const p = progOf(x.uniId, x.program); return p && p.tryId; }).filter(Boolean))];
        for (const id of ids) { const r = await F().tools.gate({ majorId: id }, S.run); if (!r.error) { const h = say(r.line); if (h) view.append(el("p", { class: "sc-gate", html: h })); } }
      } else if (kind === "best") {
        if (picks.length >= 2) { noDistance(view); await F().compare(view, picks); } else view.append(el("p", { class: "small" }, "There is only one pick here, so there is nothing to line up."));
      }
    } catch (e) { note("trick", e); view.append(el("p", { class: "small" }, "That view could not open. See the official pages linked on each pick.")); }
    await restamp();
    if (!reducedScroll()) box.scrollIntoView({ block: "nearest" });
  }
  async function restamp() {
    const picks = S.finish.show.picks.map((x) => ({ uniId: x.uniId, program: x.program }));
    const r = await F().tools.finish({ picks }, S.run);
    if (r.error) return;
    S.finish.show.stamp = r.show.stamp;
    const e = $("#scStamp"), h = say(r.line); if (e && h) e.innerHTML = h;
  }

  // Step 8. The print sheet: one page for home, with the picks, every checked fact with its source, the open-day questions,
  // "Not a promise" and the disclaimer. No name field, nothing stored; it is built when asked and removed after printing.
  function buildSheet() {
    if (!S || !S.finish || !S.finish.show) return null;
    const old = document.getElementById("scPrint"); if (old) old.remove();
    const Fx = F(), date = checkedDate(), picks = S.finish.show.picks;
    const d = new Date(), todayIso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const sec = el("section", { class: "sc-print", id: "scPrint" },
      el("h1", {}, "Programs to look at together"),
      el("p", { class: "scp-sub" }, `Printed from Tryversity on ${day(todayIso)}. Facts come from official pages, checked on ${day(date) || date}. Each fact shows the website it came from.`),
      picks.map((p, i) => {
        const x = S.reads.find((k) => same(k, p)) || p, u = uniOf(p.uniId);
        const facts = (x.facts || []).map((f) => { const h = Fx.slots(`{${f.token}}`, S.run); return h ? `<li><span class="scp-k">${esc(KEYWORD[f.key] || (f.key === "inst" ? "Accreditation" : f.key === "plan-courses" || f.key === "plan-credits" ? "First term" : f.key))}:</span> ${h}</li>` : ""; }).join("");
        const qs = (p.missing || []).map((mm) => String(mm.question || "").replace(/^.*?Ask: /, "")).filter(Boolean);
        return el("article", { class: "scp-pick" },
          el("h2", {}, `${i + 1}. ${Fx.progLabel(p.program).title}`),
          el("p", { class: "scp-uni" }, `${Fx.uniLabel(p.uniId)}${u ? ", " + u.emirate : ""}`),
          facts ? el("ul", { class: "scp-facts", html: facts }) : null,
          qs.length ? el("p", { class: "scp-qh" }, "Ask at an open day:") : null,
          qs.length ? el("ul", { class: "scp-qs" }, qs.map((q) => el("li", {}, q.charAt(0).toUpperCase() + q.slice(1)))) : null);
      }),
      el("p", { class: "scp-not" }, "Not a promise of a place. Fees and entry rules can change, so check the official page before applying."),
      el("p", { class: "scp-foot" }, `Independent student project. Not affiliated with or endorsed by any university. Buildings are simplified models. Facts come from official pages, checked on ${day(date) || date}.`));
    document.body.append(sec);
    return sec;
  }
  function printSheet(doPrint) {
    const sec = buildSheet(); if (!sec) return null;
    log("Dalil", "made the print sheet (rule)", {});
    if (doPrint) { const done = () => { removeEventListener("afterprint", done); const e = document.getElementById("scPrint"); if (e) e.remove(); }; addEventListener("afterprint", done); safe(() => window.print()); }
    return sec;
  }
  // the judges' fold: the tape as JSON (no school average exists anywhere in it). Used once by the owner to record a live run.
  function copyRun() {
    const st = state(); if (!st) return;
    const out = JSON.stringify({ tool: "Tryversity Dalil", copied: new Date().toISOString().slice(0, 10), mode: st.chooser, transport: st.live ? st.live.transport : "offline", ms: st.ms, steps: st.steps, rows: st.rows, raw: st.raw, stamp: st.stamp, stoppedLines: st.stoppedLines || [], live: st.live ? { calls: st.live.calls, off: st.live.off, offWhy: st.live.offWhy, log: st.live.log } : null }, null, 1);
    const msg = (t) => { const e = $("#scCopied"); if (e) e.textContent = t; };
    try { navigator.clipboard.writeText(out).then(() => msg("Copied."), () => msg("Copying is not allowed on this page.")); } catch (e) { msg("Copying is not allowed on this page."); }
  }

  // =====================================================================================================================
  // Step 9. Trust screens: "How these facts were made" (every number read from TryFacts.coverage(), never typed here),
  // "Test the Checker" (a visitor's line goes through the same checkScout; it never leaves the page and is not stored).
  // =====================================================================================================================
  // One real fact from this run walks its path: official page, first read, second read, shipped. Null when no run read one.
  function journeyFact() {
    if (!S) return null;
    const ok = (f) => f && !f.multi && f.how === "checked" && f.src && f.on && f.by && f.host;
    for (const key of ["fee", "school", "english", null]) for (const x of S.reads || []) for (const f of x.facts || []) if (ok(f) && (!key || f.key === key)) return { f, x }; // a number first
    return null;
  }
  function buildFactsSheet(box) {
    const Fx = F(); if (!box) return null;
    const c = Fx ? safe(() => Fx.coverage(), null) : null;
    const H = c && c.held;
    if (!c || !c.unis) { box.replaceChildren(el("p", { class: "small" }, "The facts are still loading. Open this again in a moment.")); return box; }
    // a private run, only for this sheet: the counts render as chips through the same slots() as Dalil's lines
    const run = Fx.run();
    const n = (name, v, unit) => (Number.isInteger(v) ? `{${run.count({ slot: `n|cov|${name}`, value: v, unit: unit || "", scope: "", src: null, on: c.built, by: null, how: "counted" })}}` : null);
    const html = (t) => (t && !/\{null\}/.test(t) ? Fx.slots(t, run) : null);
    const li = (t) => { const h = html(t); return h ? el("li", { html: h }) : null; };
    const rows = [
      li(`${n("unis", c.unis, "universities")} universities and ${n("programs", c.programs, "programs")} bachelor programs, counted from the shipped list.`),
      li(`${n("unisWithFacts", c.unisWithFacts, "universities")} universities have checked facts; ${n("programsWithFacts", c.programsWithFacts, "programs")} programs have facts of their own.`),
      li(`${n("plans", c.plans, "plans")} real study plans, each spot-checked against its official page.`),
      li(`${n("caaPrograms", c.caaPrograms, "programs")} programs were matched to the CAA register, the UAE list of licensed programs.`),
    ].filter(Boolean);
    const heldRows = H && Number.isInteger(H.total) && Number.isInteger(H.disagreed) ? [
      li(`${n("heldTotal", H.total, "facts")} facts were held back and never shipped.`),
      li(`${n("heldDisagreed", H.disagreed, "facts")} of them because the two reads disagreed.`),
      li(`The other ${n("heldOther", H.total - H.disagreed, "facts")} because the second read could not open the page, a value was outside a sensible range, or it did not fit the format.`),
    ].filter(Boolean) : [];
    const J = journeyFact();
    const journey = J ? (() => {
      const Lb = Fx.progLabel(J.x.program).title, chipRun = Fx.run(), tok = chipRun.fact(J.f), chip = tok ? Fx.slots(`{${tok}}`, chipRun) : null;
      if (!chip) return null;
      return el("div", { class: "sc-journey" },
        el("h4", {}, "One fact from your run, step by step"),
        el("p", { class: "small" }, `${KEYWORD[J.f.key] || J.f.key} for ${Lb} at ${Fx.uniLabel(J.x.uniId)}:`),
        el("ol", { class: "sc-jsteps" },
          el("li", {}, el("b", {}, "Official page. "), J.f.host),
          el("li", {}, el("b", {}, "First read. "), `An agent read the page on ${day(J.f.on) || J.f.on}.`),
          el("li", {}, el("b", {}, "Second read. "), `Another agent opened the page again on its own on ${day(J.f.by) || J.f.by} and found the same value.`),
          el("li", {}, el("b", {}, "Shipped. "), el("span", { html: chip }))));
    })() : el("p", { class: "small sc-jnone" }, "Run Dalil once and one fact from your picks shows its path here: the official page, the first read, the second read.");
    box.replaceChildren(
      el("p", {}, "Every fact was read from an official university page by one agent, then read again on its own by a second agent. A fact ships only when both reads found the same value. When the page lists more than one value, none is shown."),
      el("ul", { class: "sc-cov" }, rows),
      heldRows.length ? el("h4", {}, "What was held back, and why") : null,
      heldRows.length ? el("ul", { class: "sc-cov" }, heldRows) : null,
      journey,
      el("p", { class: "small" }, `Numbers counted by code from the facts file built on ${day(c.built) || c.built}. Fixed rules did this checking; no AI decided which facts ship.`));
    return box;
  }
  // The visitor's own line goes through checkScout with an empty test run (no facts read), so any number is stopped.
  // The text stays in this box only: not stored, not logged, not sent, and it never touches the stamp of a real run.
  const CHECK_SAMPLES = [
    ["fee", "A made-up test line, not advice: the fee here is AED 48,000 a year."],
    ["rank", "A made-up test line, not advice: this is the best program in the country."],
    ["promise", "A made-up test line, not advice: you will get in for sure."],
    ["clean", "A made-up test line, not advice: this program has a study plan you can open."],
  ];
  function testChecker(text) {
    const out = $("#scTestOut"); if (!out) return null;
    const line = String(text == null ? "" : text).slice(0, 300);
    const c = checkScout(line, { facts: {}, counts: {}, seen: { unis: new Set(), progs: new Set(), majors: new Set() } });
    out.replaceChildren(c.ok
      ? el("p", { class: "sc-test-ok" }, el("b", {}, "Passed. "), "This line has no number, no university name, no pay, no ranking, no promise, no link and no personal question, so it could show.")
      : c.word
        ? el("p", { class: "sc-test-no" }, el("b", {}, "Stopped: "), `the word '${c.word}' is not on Dalil's allowed list. Dalil stops what it cannot check, so a clean line can be stopped too. That is on purpose, not a fault. In a real run, Dalil's fixed rule line takes its place and the stamp counts it.`)
        : el("p", { class: "sc-test-no" }, el("b", {}, "Stopped. "), `The Checker would never show this line: ${c.why}. In a real run, Dalil's fixed rule line takes its place and the stamp counts it.`));
    out.hidden = false;
    return c;
  }
  function onSheetClick(e) {
    const b = e.target.closest("[data-sct]"); if (!b) return;
    if (b.dataset.sct === "sample") { const inp = $("#scTestIn"), s = CHECK_SAMPLES.find((x) => x[0] === b.dataset.v); if (inp && s) { inp.value = s[1]; testChecker(s[1]); } }
    if (b.dataset.sct === "run") { const inp = $("#scTestIn"); testChecker(inp ? inp.value : ""); }
  }
  // fills a <details> elsewhere on the page (the About sheet) when it opens; nothing else on the page changes
  function wireAbout() {
    const d = document.getElementById("aboutFacts"); if (!d || d.dataset.wired) return;
    d.dataset.wired = "1";
    const fill = () => { if (d.open) buildFactsSheet(d.querySelector(".sc-factsbox")); };
    d.addEventListener("toggle", fill); fill();
  }

  // ---------- open / close ----------
  function open(o) {
    o = o || {};
    ensureUI();
    if (!o.madeUp) UI.madeUp = null;
    drawMadeUp();
    const H = HOST(), inRoom = (() => { const r = document.getElementById("room"); return !!(r && !r.hidden); })();
    if (!inRoom && H && typeof H.showMap === "function") safe(() => H.showMap());
    const f = H && typeof H.filters === "function" ? safe(() => H.filters(), {}) || {} : {};
    if (!S || S.done) { UI.filters = { emirate: o.emirate !== undefined ? o.emirate : f.emirate || null, type: o.type !== undefined ? o.type : f.type || null }; drawFilters(); }
    UI.root.hidden = false;
    placePanel();
    document.documentElement.classList.add("sc-open");
    const h = $("#scH"); if (h) h.focus({ preventScroll: true });
    if (o.start || o.tries) return start(o);
    return Promise.resolve(null);
  }
  function close() {
    stop("panel closed");
    if (UI) UI.root.hidden = true;
    document.documentElement.classList.remove("sc-open");
    const H = HOST(); if (H && typeof H.closed === "function") safe(() => H.closed());
  }

  // ---------- the read-only view of a run, for tests and the judges' fold ----------
  function state() {
    if (!S) return null;
    return {
      id: S.id, done: S.done, status: S.status, end: S.end, ms: S.ms != null ? S.ms : Math.round(elapsed()), steps: S.steps, searches: S.searches, chooser: S.chooser,
      filters: Object.assign({}, S.filters), majors: S.majors.slice(), rows: S.rows.slice(), raw: S.raw.map(({ shown, ...x }) => x),
      reads: S.reads.map((x) => ({ uniId: x.uniId, program: x.program, fit: x.fit, checked: x.checked })), kept: S.kept.map((x) => ({ uniId: x.uniId, program: x.program, majorId: x.majorId })),
      dropped: S.dropped.slice(), stamp: S.finish && S.finish.show ? S.finish.show.stamp : null, stoppedLines: (S.run.stoppedLines || []).slice(), stopped: S.run.stopped || 0, refused: S.run.refused || 0, replans: S.replans, maxGap: Math.round(S.maxGap), map: MAP.calls.slice(), errors: ERRORS.slice(), openDay: (S.openDay || []).map((q) => ({ who: q.who, text: q.text, tag: q.tag })),
      live: S.live ? { transport: S.live.transport, calls: S.live.calls, off: S.live.off, offWhy: S.live.offWhy, offAt: S.live.offAt, replaced: S.live.replaced, modelSteps: S.live.modelSteps, ruleSteps: S.live.ruleSteps, sent: S.live.sent.slice(), log: S.live.log.slice() } : null,
    };
  }

  window.TryScout = { v: 2, open, close, start, stop, state, check: checkScout, see, setFilter, trick: (k) => trick(k, UI && UI.root.querySelector(`.sc-trick[data-v="${k}"]`)), print: printSheet, transport, LIMITS, CONFIG, CHOOSERS, TRICK, _dropPlan: dropPlan, _system: SYSTEM, _sheet: buildSheet,
    factsSheet: buildFactsSheet, testChecker: (t) => { ensureUI(); return testChecker(t); }, CHECK_SAMPLES, journeyFact };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => safe(wireAbout)); else safe(wireAbout);
})();
