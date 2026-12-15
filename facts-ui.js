// Tryversity v7: window.TryFacts, the only reader of the raw facts files (uae/facts.js, uae/facts/<uniId>.js, uae/plans/<uniId>.js).
// Contract: pitch/spec-v7.md 3c and section 8. Real facts only: a value nobody read on an official page stays missing and the
// screen says "See the official page". Nothing typed is stored or sent. The school average slider (gap view) lives in memory only.
// Every screen still works when a fact, a file or the whole facts layer is missing.
(function () {
  "use strict";
  if (window.TryFacts) return;

  // ---------- loading ----------
  const ME = document.currentScript && document.currentScript.src;
  const BASE = (ME || location.href).replace(/[?#].*$/, "").replace(/[^/]*$/, "");
  const loads = {};
  function loadScript(url) {
    if (loads[url]) return loads[url];
    return (loads[url] = new Promise((ok) => {
      const s = document.createElement("script");
      s.src = url; s.async = true;
      s.onload = () => ok(true);
      s.onerror = () => { delete loads[url]; ok(false); };
      document.head.appendChild(s);
    }));
  }
  (function css() {
    if ([...document.querySelectorAll("link[rel=stylesheet]")].some((l) => /facts-ui\.css/.test(l.href))) return;
    const l = document.createElement("link"); l.rel = "stylesheet"; l.href = BASE + "facts-ui.css"; document.head.appendChild(l);
  })();

  const IDX = () => { const F = window.TRY_UAE_FACTS; return F && (F.v === 2 || F.v === 1) ? F : null; };
  let readyP = null;
  function ready() {
    if (IDX()) return Promise.resolve(true);
    return (readyP = readyP || loadScript(BASE + "uae/facts.js").then(() => !!IDX()));
  }
  function load(uniId) {
    return ready().then(() => {
      const I = IDX(); if (!I) return false;
      if (I.v === 1) return true;
      const U = I.unis && I.unis[uniId];
      if (!U || !U.f) return true;
      if (window.TRY_UAE_FACTS_U && window.TRY_UAE_FACTS_U[uniId]) return true;
      return loadScript(BASE + "uae/facts/" + encodeURIComponent(uniId) + ".js").then(() => !!(window.TRY_UAE_FACTS_U && window.TRY_UAE_FACTS_U[uniId]));
    });
  }
  function hasPlans(uniId, name) {
    const I = IDX(); if (!I || I.v !== 2) return true; // unknown: try the file
    const p = (I.unis && I.unis[uniId] && I.unis[uniId].p) || {};
    return name ? Array.isArray(p[name]) : Object.values(p).some(Array.isArray);
  }
  function loadPlans(uniId, name) {
    if (window.TRY_UAE_PLANS && window.TRY_UAE_PLANS[uniId]) return Promise.resolve(true);
    if (!hasPlans(uniId, name)) return Promise.resolve(false);
    return loadScript(BASE + "uae/plans/" + encodeURIComponent(uniId) + ".js").then(() => !!(window.TRY_UAE_PLANS && window.TRY_UAE_PLANS[uniId]));
  }

  // ---------- unpacking (same rules as dev/check-facts.mjs) ----------
  const DEF_ALL = { tuition: ["scope"], entry: ["scope", "who"] };
  function srcAt(file, i) {
    const u = file.src && file.src[i];
    if (typeof u !== "string") return undefined;
    const m = u.match(/^(\d+):([\s\S]*)$/);
    return m ? (file.hosts || [])[+m[1]] + m[2] : u;
  }
  function unpack(F, file, kind) {
    if (Array.isArray(F)) return F.map((x) => unpack(x, file, kind));
    if (!F || typeof F !== "object") return F;
    if (file.v === 1) return Object.assign({}, F);
    const o = {};
    for (const k in F) { if (k === "s") o.src = srcAt(file, F.s); else o[k] = F[k]; }
    if (o.on === undefined && file.on) o.on = file.on;
    if (o.by === undefined && file.by) o.by = file.by;
    for (const k of DEF_ALL[kind] || []) if (o[k] === undefined) o[k] = "all";
    return o;
  }

  // ---------- real data from TRY_UAE ----------
  const TRY = () => window.TRY_UAE || null;
  let uniMap = null, uniMapOf = null;
  function tryUni(id) {
    const T = TRY(); if (!T) return null;
    if (uniMapOf !== T) { uniMap = new Map(T.unis.map((u) => [u.id, u])); uniMapOf = T; }
    return uniMap.get(id) || null;
  }
  function tryProg(id, name) {
    const u = tryUni(id); if (!u) return null;
    for (const c of u.colleges || []) for (const p of c.programs || []) if (p.name === name) return { p, college: c.name, u };
    return null;
  }
  const majorName = (id) => { const M = window.TRY_MAJORS; const m = M && M.majors && M.majors.find((x) => x.id === id); return m ? m.name : id; };

  // ---------- public data API ----------
  function uni(uniId) {
    const I = IDX(); const U = I && I.unis && I.unis[uniId];
    if (!U) return null;
    const o = { id: uniId };
    for (const k of ["caa", "tuition", "entry", "apply"]) if (U[k]) o[k] = unpack(U[k], I, k);
    if (I.v === 2) {
      o.programs = {};
      for (const [n, v] of Object.entries(U.p || {})) {
        const fl = Array.isArray(v) ? v[0] : v;
        o.programs[n] = { flags: fl, plan: Array.isArray(v) ? { src: srcAt(I, v[1]), shape: v[2], total: v[3] } : null };
      }
    }
    return o;
  }
  function program(uniId, name) {
    const I = IDX(); if (!I) return null;
    let Pg = null, file = null;
    if (I.v === 1) { Pg = I.unis && I.unis[uniId] && I.unis[uniId].programs && I.unis[uniId].programs[name]; file = I; }
    else { file = window.TRY_UAE_FACTS_U && window.TRY_UAE_FACTS_U[uniId]; Pg = file && file.programs && file.programs[name]; }
    if (!Pg) return null;
    const o = {};
    for (const k in Pg) o[k] = unpack(Pg[k], file, k);
    return o;
  }
  function gates(majorId) { const I = IDX(); const l = I && I.gates && I.gates[majorId]; return l ? unpack(l, I, "gate") : []; }
  function stats() { const I = IDX(); return I && I.stats ? unpack(I.stats, I, "stat") : []; }
  function coverage() {
    const I = IDX(), T = TRY();
    const c = { built: I ? I.built : null, unis: T ? T.unis.length : 0, programs: 0, unisWithFacts: 0, tuition: 0, entry: 0, caa: 0, programsWithFacts: 0, plans: 0, caaPrograms: 0 };
    if (T) for (const u of T.unis) for (const col of u.colleges || []) c.programs += (col.programs || []).length;
    if (!I) return c;
    c.held = held(); // the build's own held-back totals (dev/build-facts.mjs writes them from its run; never typed)
    for (const U of Object.values(I.unis || {})) {
      c.unisWithFacts++;
      if (U.caa) c.caa++;
      const pv = Object.values(U.p || {}), fl = pv.map((v) => (Array.isArray(v) ? v[0] : v));
      if (U.tuition || fl.some((f) => f.includes("t"))) c.tuition++;
      if (U.entry || fl.some((f) => f.includes("e"))) c.entry++;
      c.programsWithFacts += pv.length;
      c.plans += pv.filter(Array.isArray).length;
      c.caaPrograms += fl.filter((f) => f[0] !== "-").length;
    }
    return c;
  }

  // ---------- small helpers ----------
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ""); return m ? `${+m[3]} ${MON[+m[2] - 1]} ${m[1]}` : ""; };
  const num = (v) => (typeof v === "number" ? v.toLocaleString("en-US", { maximumFractionDigits: 2 }) : esc(v));
  const safeUrl = (u) => (/^https?:\/\//.test(u || "") ? u : null);
  const linkAttrs = (u) => `href="${esc(u)}" target="_blank" rel="noopener noreferrer"`;
  const uniName = (id) => { const u = tryUni(id); return u ? u.name : id; };
  // The university's own name, short enough for a card: "Heriot-Watt University, Dubai" -> "Heriot-Watt University Dubai". Never a bare code.
  const NAME_SHORT = { "bits-pilani-dubai": "BITS Pilani, Dubai Campus", ku: "Khalifa University", rakmhsu: "RAK Medical and Health Sciences University" };
  function uniLabel(id) {
    const u = tryUni(id); if (!u) return id;
    if (NAME_SHORT[id]) return NAME_SHORT[id];
    return String(u.name).replace(/\s*\(([^)]*)\)/g, " $1").replace(/\s*(,| - )\s*/g, " ").replace(/\s+/g, " ").trim();
  }
  const uniCode = (id) => { const u = tryUni(id); return u && u.short && u.short.length <= 16 && u.short !== uniLabel(id) ? u.short : ""; };
  const uniTag = (id) => (uniCode(id) ? ` <i class="tf-tag">${esc(uniCode(id))}</i>` : "");
  // "Bachelor of Science in Nursing (BSN)" -> { title: "Nursing", degree: "Bachelor of Science (BSN)" }. The words are the official name's own, only moved.
  function progLabel(name) {
    const full = String(name || "").trim();
    let deg = "", title = full, tail = [];
    const m = /^(.*?\b(?:Bachelors?|Doctor|BSc|BA|BBA|BEng|BArch)\b.*?)\s+in\s+(.+)$/.exec(full) || /^(.*?\bBachelor),\s+(.+)$/.exec(full) || /^(.*?\b(?:Bachelor|Doctor)(?:'s)?)\s+of\s+(.+)$/.exec(full) || /^(B[A-Z][A-Za-z]*\.?(?:\s*\(Hons\))?)\s+(.+)$/.exec(full);
    if (m && m[2].length > 2) { deg = m[1].replace(/\s+-\s+/g, " ").trim(); title = m[2].trim(); }
    let t;
    while ((t = /\s+-\s+([^-]{1,24})$/.exec(title)) || (t = /\s*\(([^()\s]{1,10})\)$/.exec(title))) { tail.unshift(t[0].includes("(") ? `(${t[1]})` : ", " + t[1]); title = title.slice(0, t.index).trim(); }
    if (!title) return { title: full, degree: "" };
    return { title, degree: [deg, ...tail].filter(Boolean).join(" ").replace(/\s+,/g, ",").replace(/^,\s*/, "") };
  }
  const officialUrl = (uniId, name) => { const tp = name ? tryProg(uniId, name) : null; return safeUrl(tp && tp.p.url) || safeUrl(tryUni(uniId) && tryUni(uniId).url); };
  function setHTML(el, html) { if (el) el.innerHTML = html; return el; }
  const STOP = new Set("program programs all the of and in for with college school faculty bachelor bachelors degree degrees students student courses course most some taught english arabic undergraduate".split(" "));
  function scopeMatches(scope, hay) {
    const toks = String(scope).toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter((t) => t.length > 3 && !STOP.has(t));
    if (!toks.length) return false;
    const h = hay.toLowerCase();
    return toks.every((t) => h.includes(t));
  }
  // The facts that belong to this program: its own first, else university facts whose scope names the program or its college, else facts for everyone.
  // Among those, a fact for every applicant wins, then one for UAE school leavers (the users), then page order. "others" counts the rows for other groups.
  function pickAll(own, uniList, test, hay) {
    const a = (own || []).filter(test);
    let tier = a.length ? a.map((F) => Object.assign({}, F, { _own: true })) : null;
    if (!tier) {
      const b = (uniList || []).filter(test);
      const spec = b.filter((F) => F.scope !== "all" && scopeMatches(F.scope, hay)), all = b.filter((F) => F.scope === "all");
      tier = spec.length ? spec.concat(all) : all;
    }
    if (!tier.length) return { F: null, others: 0, rank: 9 };
    const r = tier.map(whoRank), best = Math.min(...r), F = tier[r.indexOf(best)];
    const others = new Set(tier.filter((x) => x !== F && x.who && x.who !== F.who).map((x) => x.who)).size;
    return { F, others, rank: best };
  }
  // Who a fact is for: 0 every applicant, 1 UAE school leavers (UAE curriculum, MoE tracks, Tawjihiyya, UAE nationals), 2 any other group.
  const ALL_WHO = /^all(?: applicants| candidates)?(?: to the program)?$|^all \(/i;
  const UAE_WHO = /\bUAE\b|Emirati|Tawjih|Thanaw|\bMoE\b|\bMOE\b|Ministry of Education|\b(?:Elite|Advanced?|General|Applied)\s+(?:track|stream)\b/i;
  const NOT_UAE = /\bnon\b|non-|outside|International|\bnot\b/i;
  function whoRank(F) {
    const w = String((F && F.who) || "").trim();
    if (!w || w === "all" || ALL_WHO.test(w)) return 0;
    return UAE_WHO.test(w) && !NOT_UAE.test(w) ? 1 : 2;
  }
  const pick = (own, uniList, test, hay) => pickAll(own, uniList, test, hay).F;
  const PER = { year: "/ year", semester: "/ semester", credit: "/ credit" };
  const isOld = (yr) => typeof yr === "string" && /^\d{4}-\d{2}$/.test(yr) && yr < "2025-26";

  // ---------- the facts of one program, as chips ----------
  // Each chip: { key, label, unit, scope, src, date, how } . how: "checked" (two reads) | "spot-checked" (a plan) | "read" (one read, TRY_UAE)
  function chipList(uniId, name) {
    const U = uni(uniId) || {}, Pg = (name && program(uniId, name)) || {}, tp = name ? tryProg(uniId, name) : null, T = TRY();
    const hay = [name || "", tp ? tp.college : ""].join(" ");
    const out = [];
    // A fact for a group that is neither every applicant nor UAE school leavers says so: "For <the page's own group name>".
    const scopeOf = (F) => [F.scope && F.scope !== "all" && !F._own && !scopeMatches(F.scope, name || "") ? F.scope : "", F.who && F.who !== "all" ? (whoRank(F) === 2 ? "For " : "") + F.who : ""].filter(Boolean).join(", ");
    const whoOf = (F) => (whoRank(F) === 0 ? "" : (whoRank(F) === 1 ? "uae:" : "") + F.who);
    const fp = pickAll(Pg.tuition, U.tuition, () => true, hay), fee = fp.F;
    if (fee) out.push({ key: "fee", label: `AED ${num(fee.v)}`, unit: PER[fee.per] || "", v: fee.v, per: fee.per, yr: fee.yr || null, old: isOld(fee.yr), scope: scopeOf(fee), who: whoOf(fee), others: fp.others, src: fee.src, date: fee.by, how: "checked", note: fee.note });
    const sp = pickAll(Pg.entry, U.entry, (F) => F.k === "school", hay), school = sp.F;
    if (school) out.push({ key: "school", label: `School ${num(school.v)}%`, v: school.v, scope: scopeOf(school), who: whoOf(school), others: sp.others, src: school.src, date: school.by, how: "checked", note: school.note });
    // English: IELTS or TOEFL iBT, whichever is for the closer group; IELTS when both are.
    const ei = pickAll(Pg.entry, U.entry, (F) => F.k === "ielts", hay), et = pickAll(Pg.entry, U.entry, (F) => F.k === "toefl-ibt", hay);
    const ep = ei.F && (!et.F || ei.rank <= et.rank) ? ei : et, eng = ep.F;
    if (eng) out.push({ key: "english", label: `${eng.k === "ielts" ? "IELTS" : "TOEFL iBT"} ${num(eng.v)}`, scope: scopeOf(eng), who: whoOf(eng), others: ep.others, src: eng.src, date: eng.by, how: "checked", note: eng.note });
    if (tp && typeof tp.p.credits === "number" && safeUrl(tp.p.url)) out.push({ key: "credits", label: `${tp.p.credits} credits`, n: tp.p.credits, src: tp.p.url, date: T && T.checked, how: "read" });
    else if (Pg.credits) { const ects = Pg.credits.u && /ects/i.test(Pg.credits.u); out.push({ key: "credits", label: `${num(Pg.credits.v)} ${ects ? "ECTS" : "credits"}`, n: ects ? null : Pg.credits.v, src: Pg.credits.src, date: Pg.credits.by, how: "checked", note: Pg.credits.note }); }
    else if (Pg.plan && typeof Pg.plan.total === "number") out.push({ key: "credits", label: `${Pg.plan.total} credits`, n: Pg.plan.total, src: Pg.plan.src, date: Pg.plan.by, how: "spot-checked" });
    if (tp && typeof tp.p.years === "number" && safeUrl(tp.p.url)) out.push({ key: "years", label: `${tp.p.years} years`, src: tp.p.url, date: T && T.checked, how: "read" });
    else if (Pg.years) out.push({ key: "years", label: `${num(Pg.years.v)} years`, src: Pg.years.src, date: Pg.years.by, how: "checked", note: Pg.years.note });
    // A program chip only when the register row matched. Otherwise the university's own row: every institution here is on the register.
    if (Pg.caa && CAA_OK.test(Pg.caa.v)) out.push({ key: "caa", label: `CAA ${Pg.caa.v}`, src: Pg.caa.src, date: Pg.caa.by, how: "checked", note: Pg.caa.as && Pg.caa.as !== name ? `Register name: ${Pg.caa.as}` : "" });
    else if (U.caa) out.push(instChip(U));
    return out.filter((c) => safeUrl(c.src));
  }
  const CAA_OK = /^(Active|In teach-out|Inactive)$/i;
  const instChip = (U) => ({ key: "inst", label: "CAA listed", scope: "university", note: "The university is listed in the CAA register", src: U.caa.src, date: U.caa.by, how: "checked" });
  const factCount = (list) => list.filter((c) => c.key !== "inst").length;
  // Tuition for the whole program, only when the fee is per credit and the credits were read too: the exact product, no rounding.
  function feeTotal(list) {
    const f = list.find((c) => c.key === "fee"), cr = list.find((c) => c.key === "credits");
    if (!f || f.per !== "credit" || !cr || typeof cr.n !== "number" || typeof f.v !== "number") return null;
    return { v: Math.round(f.v * cr.n * 100) / 100, n: cr.n, per: f.v };
  }
  const ALL_KEYS = ["fee", "school", "english", "credits", "years", "caa"];  const HOW = { checked: "checked", "spot-checked": "spot-checked", read: "read" };
  const othersText = (n) => `${n} other ${n === 1 ? "group" : "groups"} on the page`;
  // The fee, school and English facts shown together are for more than one applicant group (e.g. a fee for international students next to bars for UAE nationals).
  const groupsDiffer = (list) => { const w = new Set(list.filter((c) => /^(fee|school|english)$/.test(c.key) && c.who).map((c) => (/^uae:/.test(c.who) ? "uae" : c.who))); return w.size > 1; };
  const DIFF_GROUPS = `<small class="tf-groupnote">Facts are for different groups</small>`;
  function chipHTML(c) {
    const title = [c.label + (c.unit ? " " + c.unit : ""), c.yr ? `academic year ${c.yr}` : c.key === "fee" ? "academic year not stated on the page" : "", c.scope, c.note, `${HOW[c.how]} ${day(c.date)}`].filter(Boolean).join(". ");
    return `<a class="tf-chip tf-k-${c.key}${c.old ? " tf-old" : ""}" ${linkAttrs(c.src)} title="${esc(title)}" data-tf-chip>` +
      `<b>${esc(c.label)}${c.unit ? ` <span class="tf-unit">${esc(c.unit)}</span>` : ""}</b>` +
      `${c.old ? `<small class="tf-oldtag">old fee, ${esc(c.yr)}</small>` : ""}` +
      `${c.scope ? `<small class="tf-scope">${esc(c.scope)}</small>` : ""}` +
      `${c.others ? `<small class="tf-others">${othersText(c.others)}</small>` : ""}` +
      `<span class="tf-when">${esc(HOW[c.how])} ${esc(day(c.date))}</span></a>`;
  }
  // A tap on a touch screen first shows "checked <date>"; the next tap opens the official page. A mouse shows it on hover.
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("[data-tf-chip]");
    if (!a) return;
    if (window.matchMedia && matchMedia("(hover: hover)").matches) return;
    if (!a.classList.contains("tf-open")) { e.preventDefault(); document.querySelectorAll(".tf-chip.tf-open").forEach((x) => x.classList.remove("tf-open")); a.classList.add("tf-open"); }
  }, true);
  const missingLink = (uniId, name, list, max) => {
    const u = officialUrl(uniId, name);
    const missing = list.length < Math.min(max || ALL_KEYS.length, ALL_KEYS.length);
    return u && missing ? `<a class="tf-official" ${linkAttrs(u)}>See the official page</a>` : "";
  };
  function chips(el, o) {
    o = o || {};
    const draw = () => {
      const list = chipList(o.uniId, o.program).slice(0, o.max || 6);
      setHTML(el, `<div class="tf-chips">${list.map(chipHTML).join("")}${missingLink(o.uniId, o.program, list, o.max)}</div>`);
      return list.length;
    };
    return load(o.uniId).then(draw, draw);
  }
  // Why a program is on the list: the student's own picks (major, emirate, public or private) and whether a real study plan ships.
  // It never repeats a fact the chips under it already show.
  const lineOf = (rs) => {
    const g = (f) => (rs || []).find((r) => r && r.field === f && r.text);
    const picks = ["major", "emirate", "type"].map(g).filter(Boolean).map((r) => r.text);
    if (!picks.length) return "";
    return `Fits your picks: ${picks.join(", ")}. ${g("plan") ? "Has a real study plan" : "Study plan on the official page"}`;
  };
  // One reason line on a card: o.reason (text) or o.reasons (from shortlist), the first four joined.
  const reasonLine = (o) => {
    const t = typeof o.reason === "string" ? o.reason : Array.isArray(o.reasons) ? lineOf(o.reasons) : "";
    return t ? `<p class="tf-why">${esc(t.charAt(0).toUpperCase() + t.slice(1))}</p>` : "";
  };
  function card(el, o) {
    o = o || {};
    const draw = () => {
      const tp = tryProg(o.uniId, o.program), u = tryUni(o.uniId);
      if (!u) { setHTML(el, ""); return false; }
      const list = chipList(o.uniId, o.program), L = progLabel(tp ? tp.p.name : "");
      // One fact or none: a compact card, the chips and the official link on one row, no empty height.
      const compact = factCount(list) <= 1;
      const u2 = officialUrl(o.uniId, o.program), link = u2 ? `<a class="tf-official" ${linkAttrs(u2)}>See the official page</a>` : "";      setHTML(el, `<div class="tf-card${compact ? " tf-card-compact" : ""}"><div class="tf-card-h">` +
        `<b class="tf-card-name" title="${esc(tp ? tp.p.name : u.name)}">${esc(tp ? L.title : uniLabel(o.uniId))}</b>` +
        (tp && L.degree ? `<span class="tf-card-deg">${esc(L.degree)}</span>` : "") +
        `<span class="tf-card-uni" title="${esc(u.name)}">${esc(uniLabel(o.uniId))}${uniTag(o.uniId)}<span class="tf-card-em">${esc(u.emirate)}</span></span></div>` +
        reasonLine(o) + (groupsDiffer(list) ? DIFF_GROUPS : "") +
        (compact ? `<div class="tf-chips">${list.map(chipHTML).join("")}${link}</div></div>`
          : `<div class="tf-chips">${list.map(chipHTML).join("")}</div>${missingLink(o.uniId, o.program, list)}</div>`));
      return true;
    };
    return load(o.uniId).then(draw, draw);
  }

  // ---------- the real study plan ----------
  const GROUPS = ["core", "science", "practice", "project", "language", "general", "elective"];
  const GLABEL = { core: "Core", science: "Science", practice: "Practice", project: "Project", language: "Language", general: "General", elective: "Elective" };
  const sumCr = (courses) => courses.reduce((a, c) => a + (typeof c.cr === "number" ? c.cr : 0), 0);
  const allCr = (courses) => courses.length > 0 && courses.every((c) => typeof c.cr === "number");
  const anyCr = (courses) => courses.some((c) => typeof c.cr === "number" && c.cr > 0);
  // A part that lists options to choose from has no credit sum of its own: only the number the page states counts.
  const CHOICE = /choose|option|elective|pick|select/i;
  function partCredits(pt) { return typeof pt.cr === "number" ? pt.cr : !CHOICE.test(pt.name) && allCr(pt.courses) ? sumCr(pt.courses) : null; }
  // Tiles are sized by credits relative to the plan's usual course (UK modules of 15 and US courses of 3 both read as one unit).
  let unit = 3;
  function setUnit(courses) {
    const c = courses.map((x) => x.cr).filter((x) => typeof x === "number" && x > 0).sort((a, b) => a - b);
    unit = c.length ? c[Math.floor(c.length / 2)] : 3;
  }
  // UK universities count in UK credits (modules of 15 or 30), a different scale from US credit hours. Their plans say so in every label.
  const UK_CREDITS = new Set(["hwu-dubai", "mdx-dubai", "uob-dubai", "de-montfort-university-dubai"]);
  let crWord = "credits";
  const setWord = (uniId) => { crWord = UK_CREDITS.has(uniId) ? "UK credits" : "credits"; };
  function yearOf(name) {
    const m = /\bYear\s*(\d+|VI|IV|V|I{1,3})\b/i.exec(name) || /\b(First|Second|Third|Fourth|Fifth|Sixth)\s+Year\b/i.exec(name);
    if (!m) return null;
    const w = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6 }[String(m[1]).toLowerCase()];
    return w || +m[1];
  }
  // Columns in page order: parts that name a year join that year; any other part is its own column, named as the page names it.
  function columns(plan) {
    const cols = [];
    const byYear = new Map();
    for (const pt of plan.parts) {
      const y = yearOf(pt.name);
      if (y) {
        if (!byYear.has(y)) { const c = { label: `Year ${y}`, parts: [] }; byYear.set(y, c); cols.push(c); }
        byYear.get(y).parts.push(pt);
      } else cols.push({ label: pt.name, parts: [pt] });
    }
    return cols;
  }
  // Credits by colour group. No credits on the page: no bar at all (an empty bar reads as "not loaded").
  function stackBar(courses, pageOrder) {
    const by = {}; let known = 0;
    for (const c of courses) if (typeof c.cr === "number" && c.cr > 0) { by[c.g] = (by[c.g] || 0) + c.cr; known += c.cr; }
    if (!known) return "";
    // pageOrder: one segment per course, in the same order as the tiles below, coloured by group
    if (pageOrder) return `<div class="tf-stack tf-stack-seq" role="img" aria-label="${esc(courses.filter((c) => c.cr > 0).map((c) => `${c.t} ${c.cr}`).join(", "))}">` +
      courses.filter((c) => typeof c.cr === "number" && c.cr > 0).map((c) => `<i class="tf-g-${esc(c.g)}" style="flex:${c.cr}" title="${esc(`${c.t}: ${c.cr} ${crWord}`)}"></i>`).join("") + `</div>`;
    const order = GROUPS.filter((g) => by[g]);
    return `<div class="tf-stack" role="img" aria-label="${esc(order.map((g) => `${GLABEL[g] || g} ${by[g]}`).join(", "))}">` +
      order.map((g) => `<i class="tf-g-${g}" style="flex:${by[g]}" title="${esc(GLABEL[g])}: ${by[g]} ${crWord}"></i>`).join("") + `</div>`;
  }
  function tile(c, showCr) {
    const w = typeof c.cr === "number" && c.cr > 0 ? Math.round((30 * c.cr) / unit) / 10 : 3;
    const tip = [c.c, c.t, typeof c.cr === "number" ? `${c.cr} ${crWord}` : "credits not published", `group: ${GLABEL[c.g] || c.g}`].filter(Boolean).join(" . ");
    return `<span class="tf-tile tf-g-${esc(c.g)}" style="--w:${Math.min(w, 12)}" title="${esc(tip)}" tabindex="0"><span>${esc(c.t)}</span>${showCr && typeof c.cr === "number" ? `<b class="tf-tcr">${c.cr} cr</b>` : ""}</span>`;
  }
  function legend(courses, extra, pageOrder) {
    const has = new Set(courses.map((c) => c.g));
    const order = pageOrder ? [...has].filter((g) => GLABEL[g]) : GROUPS.filter((g) => has.has(g));
    return `<div class="tf-legend">${order.map((g) => `<span><i class="tf-g-${g}"></i>${GLABEL[g]}</span>`).join("")}${extra || ""}</div>`;
  }
  function sourceLine(uniId, plan) {
    return `<p class="tf-src">From <a ${linkAttrs(plan.src)}>${esc(uniLabel(uniId))}'s official study plan</a>, spot-checked ${esc(day(plan.by))}</p>`;
  }
  const NOCR = `<span class="tf-nocr-note">Credits per course not published</span>`;
  function yearsView(plan, onlyFirst) {
    let cols = columns(plan);
    if (onlyFirst) cols = cols.slice(0, 1);
    // One unit on every column: credits when every column has some stated credits (parts to choose from add "+ options"), else courses on every column.
    const info = cols.map((col) => {
      const crs = col.parts.map(partCredits), known = crs.filter((x) => typeof x === "number");
      const open = col.parts.filter((p, i) => typeof crs[i] !== "number");
      return { known: known.reduce((a, b) => a + b, 0), has: known.length > 0, open: open.length, choice: open.length > 0 && open.every((p) => CHOICE.test(p.name)) };
    });
    const credMode = info.every((x) => x.has && x.known > 0);
    return `<div class="tf-metro" style="--n:${Math.min(cols.length, 6)}">` + cols.map((col, ci) => {
      const courses = col.parts.flatMap((p) => p.courses), f = info[ci];
      const amount = credMode ? `${f.known} ${crWord}${f.open ? (f.choice ? " + options" : " + more courses") : ""}` : `${courses.length} courses`;
      return `<section class="tf-col"><header class="tf-station"><i class="tf-dot"></i><b>${esc(col.label)}</b><span>${amount}</span></header>${stackBar(courses)}` +
        col.parts.map((pt) => `<div class="tf-part" title="${esc(pt.name)}${typeof pt.cr === "number" ? ` . ${pt.cr} ${crWord}` : ""}">` +
          (pt.courses.length ? pt.courses.map((c) => tile(c)).join("") : `<span class="tf-tile tf-empty"><span>${esc(pt.name)}</span></span>`) + `</div>`).join("") + `</section>`;
    }).join("") + `</div>`;
  }
  function categoryView(plan) {
    const crs = plan.parts.map(partCredits), max = Math.max(1, ...crs.filter((x) => typeof x === "number"));
    return `<div class="tf-cats">` + plan.parts.map((pt, i) => {
      const cr = crs[i];
      return `<section class="tf-cat"><header><b>${esc(pt.name)}</b>${cr ? `<span>${cr} ${crWord}</span>` : pt.courses.length ? `<span>${pt.courses.length} courses</span>` : ""}</header>` +
        (cr ? `<div class="tf-catbar"><div style="width:${(100 * cr) / max}%">${stackBar(pt.courses.length && allCr(pt.courses) ? pt.courses : [{ g: "general", cr }])}</div></div>` : "") +
        (pt.courses.length ? `<div class="tf-part tf-strip">${pt.courses.map((c) => tile(c)).join("")}</div>` : "") + `</section>`;
    }).join("") + `</div>`;
  }
  function getPlan(uniId, name) { const PF = window.TRY_UAE_PLANS && window.TRY_UAE_PLANS[uniId]; return (PF && PF.plans && PF.plans[name]) || null; }
  // The plan's total: the one the plan page states, else the credits the program page states (the same number the card shows).
  function planTotal(o, P) {
    if (typeof P.total === "number") return P.total;
    const c = chipList(o.uniId, o.program).find((x) => x.key === "credits");
    return c && typeof c.n === "number" ? c.n : null;
  }
  function plan(el, o) {
    o = o || {};
    return ready().then(() => Promise.all([loadPlans(o.uniId, o.program), load(o.uniId)])).then(() => {
      const P = getPlan(o.uniId, o.program);
      if (!P || !safeUrl(P.src) || !P.parts || !P.parts.length) return false;
      const courses = P.parts.flatMap((p) => p.courses);
      setUnit(courses); setWord(o.uniId);
      const tot = planTotal(o, P), noCr = !anyCr(courses);
      const ukTag = crWord !== "credits" && !noCr ? `<small class="tf-uktag">UK credit scale, not US credit hours</small>` : "";
      const head = `<div class="tf-plan-h"><b>${courses.length} real courses</b>${tot ? `<span>${tot} ${crWord} in total</span>` : ""}${noCr ? NOCR : ""}${ukTag}</div>`;
      let body;
      if (P.shape === "category") body = categoryView(P);
      else if (P.shape === "year1") body = yearsView(P, true) + `<p class="tf-more"><a ${linkAttrs(P.src)}>See the official page</a> for the later years</p>`;
      else body = yearsView(P, false);
      setHTML(el, `<div class="tf-plan tf-shape-${esc(P.shape)}${noCr ? " tf-plan-nocr" : ""}">${head}${body}${legend(courses)}${sourceLine(o.uniId, P)}</div>`);
      return true;
    }, () => false);
  }
  function firstSemester(el, o) {
    o = o || {};
    return ready().then(() => loadPlans(o.uniId, o.program)).then(() => {
      const P = getPlan(o.uniId, o.program);
      if (!P || P.shape === "category" || !safeUrl(P.src)) return false;
      const pt = P.parts.find((p) => p.courses.length);
      if (!pt) return false;
      const cr = partCredits(pt);
      setUnit(P.parts.flatMap((p) => p.courses)); setWord(o.uniId);
      setHTML(el, `<div class="tf-first"><div class="tf-plan-h"><b>${esc(pt.name)}</b>${cr ? `<span>${cr} ${crWord}</span>` : anyCr(pt.courses) ? "" : NOCR}</div>` +
        `${stackBar(pt.courses, true)}${legend(pt.courses, "", true)}<div class="tf-part tf-strip">${pt.courses.map((c) => tile(c, true)).join("")}</div>${sourceLine(o.uniId, P)}</div>`);
      return true;
    }, () => false);
  }

  // ---------- compare ----------
  function campusPoint(uniId) {
    const CI = window.TRY_UAE_CAMPUS_INDEX && window.TRY_UAE_CAMPUS_INDEX[uniId];
    if (CI && CI.mode === "campus" && typeof CI.lat === "number") return { lat: CI.lat, lon: CI.lon };
    const u = tryUni(uniId);
    if (u && /^(campus|building|address)$/.test(u.loc || "") && typeof u.lat === "number") return { lat: u.lat, lon: u.lon };
    return null;
  }
  function km(a, b) {
    const R = 6371.0088, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  const kmText = (d) => (d < 1 ? `${Math.round(d * 1000 / 10) * 10} m` : `${d.toFixed(1)} km`);
  // A value we have not read stays missing and points to the official page (it may be there; we do not claim it is not).
  const NP = (u) => (u ? `<a class="tf-np" ${linkAttrs(u)}>See the official page</a>` : `<span class="tf-np">See the official page</span>`);
  function cellChip(c, u) {
    if (!c) return NP(u);
    return `<a class="tf-cell${c.old ? " tf-old" : ""}" data-key="${esc(c.key || "")}" ${linkAttrs(c.src)} title="${esc(`${HOW[c.how]} ${day(c.date)}${c.note ? ". " + c.note : ""}`)}">${esc(c.label)}${c.unit ? ` <span class="tf-unit">${esc(c.unit)}</span>` : ""}</a>` +
      (c.old ? `<small class="tf-oldtag">old fee, ${esc(c.yr)}</small>` : "") +
      (c.scope ? `<small class="tf-cscope">${esc(c.scope)}</small>` : "") +
      (c.others ? `<small class="tf-cscope">${c.others} other ${c.others === 1 ? "group" : "groups"} on the page</small>` : "");
  }
  function compare(el, items, opt) {
    opt = opt || {};
    items = (items || []).filter((x) => x && tryProg(x.uniId, x.program)).slice(0, 3);
    if (!items.length) { setHTML(el, ""); return Promise.resolve(false); }
    return Promise.all(items.map((x) => Promise.all([load(x.uniId), ready().then(() => loadPlans(x.uniId, x.program))]))).then(() => {
      const rows = [["Fee", "fee"], ["School", "school"], ["English", "english"], ["Credits", "credits"], ["Years", "years"], ["CAA", "caa"]];
      const lists = items.map((x) => chipList(x.uniId, x.program));
      const data = lists.map((l) => { const m = {}; for (const c of l) m[c.key] = c; return m; });
      const totals = lists.map(feeTotal);
      const plans = items.map((x) => getPlan(x.uniId, x.program));
      const SHORT = { school: (l) => l.replace(/^School /, ""), credits: (l) => l.replace(/ credits$/, ""), years: (l) => l.replace(/ years$/, ""), caa: (l) => l.replace(/^CAA ?/, "") };
      for (const m of data) for (const k in m) if (SHORT[k]) m[k] = Object.assign({}, m[k], { label: SHORT[k](m[k].label) });
      for (const m of data) if (!m.caa && m.inst) m.caa = m.inst; // the row shows the university's register row when the program's did not match
      const val = (r, i) => { const c = data[i][r[1]]; return c ? [c.label, c.unit, c.scope].filter(Boolean).join(" ") : ""; };
      const head = items.map((x) => { const tp = tryProg(x.uniId, x.program); return { id: x.uniId, uni: uniLabel(x.uniId), name: tp.p.name, url: officialUrl(x.uniId, x.program) }; });
      const oneName = head.every((h) => progLabel(h.name).title === progLabel(head[0].name).title) ? progLabel(head[0].name).title : null;
      const campusOk = items.map((x) => !!(window.TRY_UAE_CAMPUS_INDEX && window.TRY_UAE_CAMPUS_INDEX[x.uniId]));
      const pts = items.map((x) => campusPoint(x.uniId));
      const dist = [];
      for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) if (items[i].uniId !== items[j].uniId && pts[i] && pts[j]) dist.push({ i, j, d: km(pts[i], pts[j]) });
      const same = [], diff = [];
      for (const r of rows) {
        const vs = items.map((_, i) => val(r, i));
        const plansHere = r[1] === "credits" && plans.some(Boolean);
        if (vs.every((v) => v && v === vs[0]) && !plansHere && items.length > 1) same.push(`${r[0]} ${vs[0]}`);
        else if (vs.some(Boolean) || r[1] === "fee") diff.push(r);
      }
      // Fees: a per-credit fee with read credits becomes a whole-program tuition (exact product). Units that still differ get one grey line.
      const feeUnit = (i) => (totals[i] ? "program" : data[i].fee ? data[i].fee.per || "?" : null);
      const units = new Set(items.map((_, i) => feeUnit(i)).filter(Boolean));
      const feeNote = units.size > 1 ? `<small class="tf-unitnote">different units</small>` : "";
      const rowHead = (r) => `${r[0]}${r[1] === "fee" ? feeNote : ""}`;
      // Distance: one line under the table, each pair once ("AURAK to AUS 73.2 km"), never the same number in every column.
      const shortName = (i) => uniCode(items[i].uniId) || head[i].uni;
      const distLine = dist.length ? `<p class="tf-dist"><b>Distance</b> <small>straight line</small> ${dist.map((d) => `<span>${esc(shortName(d.i))} to ${esc(shortName(d.j))} <b>${kmText(d.d)}</b></span>`).join("")}</p>` : "";
      const phone = (el.clientWidth || window.innerWidth) < 640;
      const allCourses = plans.filter(Boolean).flatMap((P) => P.parts.flatMap((p) => p.courses));
      const credCell = (i) => { const P = plans[i]; return cellChip(data[i].credits, head[i].url) + (P ? stackBar(P.parts.flatMap((p) => p.courses)) : ""); };
      const feeCell = (i) => { const t = totals[i]; return cellChip(data[i].fee, head[i].url) + (t ? `<span class="tf-ctot"><b>AED ${num(t.v)}</b> tuition only, ${t.n} x AED ${num(t.per)}</span>` : ""); };
      const cell = (r, i) => (r[1] === "credits" ? credCell(i) : r[1] === "fee" ? feeCell(i) : cellChip(data[i][r[1]], head[i].url));
      const rowExtra = (r) => (r[1] === "credits" && allCourses.length && anyCr(allCourses) ? legend(allCourses) : "");
      const campusBtn = (i) => (campusOk[i] ? `<button type="button" class="tf-campus" data-uni="${esc(items[i].uniId)}" aria-label="Open the ${esc(head[i].uni)} campus">Open the campus</button>` : `<span class="tf-np">No 3D campus yet</span>`);
      const sameLine = same.length ? `<p class="tf-same">Same: ${same.map(esc).join(", ")}</p>` : "";
      // Every column header carries its official link.
      const headHTML = (h, i) => `<b>${esc(h.uni)}</b>${uniTag(h.id)}${oneName ? "" : `<span>${esc(progLabel(h.name).title)}</span>`}` +
        (groupsDiffer(lists[i]) ? `<small class="tf-unitnote">Rows are for different groups</small>` : "") +
        (h.url ? `<a class="tf-official" ${linkAttrs(h.url)}>See the official page</a>` : "");
      let html;
      if (!phone) {
        html = `<table class="tf-cmp"><thead><tr><th></th>${head.map((h, i) => `<th scope="col">${headHTML(h, i)}</th>`).join("")}</tr></thead><tbody>` +
          diff.map((r) => `<tr><th scope="row">${rowHead(r)}</th>${items.map((_, i) => `<td>${cell(r, i)}</td>`).join("")}</tr>` +
            (rowExtra(r) ? `<tr class="tf-rowx"><td></td><td colspan="${items.length}">${rowExtra(r)}</td></tr>` : "")).join("") +
          (campusOk.some(Boolean) ? `<tr><th scope="row">Campus</th>${items.map((_, i) => `<td>${campusBtn(i)}</td>`).join("")}</tr>` : "") +
          `</tbody></table>`;
      } else {
        html = `<div class="tf-cmp-cards">${items.map((x, i) => `<section class="tf-cmp-card"><header>${headHTML(head[i], i)}</header>` +
          `<dl>${diff.map((r) => `<dt>${rowHead(r)}</dt><dd>${cell(r, i)}</dd>`).join("")}</dl>${campusOk.some(Boolean) ? campusBtn(i) : ""}</section>`).join("")}</div>` +
          (allCourses.length && anyCr(allCourses) ? legend(allCourses) : "");
      }
      setHTML(el, `<div class="tf-compare">${oneName ? `<p class="tf-cmp-name">${esc(oneName)}</p>` : ""}${html}${distLine}${sameLine}</div>`);
      el.querySelectorAll(".tf-campus").forEach((b) => b.addEventListener("click", () => {
        const id = b.getAttribute("data-uni");
        if (typeof opt.onCampus === "function") opt.onCampus(id);
        else el.dispatchEvent(new CustomEvent("tryfacts:campus", { bubbles: true, detail: { uniId: id } }));
      }));
      if (window.ResizeObserver && !el.__tfRO) {
        let last = phone;
        el.__tfRO = new ResizeObserver(() => { const now = el.clientWidth < 640; if (now !== last) { last = now; compare(el, items, opt); } });
        el.__tfRO.observe(el);
      }
      return true;
    });
  }

  // ---------- the UAE at a glance ----------
  const PUBLIC = new Set(["federal", "local"]);
  // Where each city's label sits so the coast cluster (Dubai to Ras Al Khaimah) does not overlap: a column out in the Gulf with a leader line.
  const LABEL_AT = {
    "Ras Al Khaimah": { col: 22 }, "Umm Al Quwain": { col: 36 }, "Ajman": { col: 50 }, "Sharjah": { col: 64 }, "Dubai": { col: 80 },
    "Abu Dhabi": { dx: -6, dy: 16, a: "end" }, "Al Ain": { dx: 0, dy: 20, a: "middle" }, "Fujairah": { dx: 10, dy: 14, a: "start" }, "Khorfakkan": { dx: 10, dy: -10, a: "start" },
  };
  function glance(el) {
    const T = TRY();
    if (!T) { setHTML(el, ""); return Promise.resolve(false); }
    return ready().then(() => {
      const unis = T.unis;
      const progs = []; for (const u of unis) for (const c of u.colleges || []) for (const p of c.programs || []) progs.push({ u, p });
      const emirates = new Set(unis.map((u) => u.emirate));
      const pub = unis.filter((u) => PUBLIC.has(u.type)).length;
      const per = new Map();
      for (const { u, p } of progs) { if (!p.tryId) continue; const m = per.get(p.tryId) || { n: 0, unis: new Set() }; m.n++; m.unis.add(u.id); per.set(p.tryId, m); }
      const top = [...per].sort((a, b) => b[1].n - a[1].n || a[0].localeCompare(b[0])).slice(0, 15);
      const one = [...per].filter(([, m]) => m.unis.size === 1);
      // mini map: bachelor programs per city, every bubble labelled
      const groups = new Map();
      for (const u of unis) {
        const pt = campusPoint(u.id) || (typeof u.lat === "number" ? { lat: u.lat, lon: u.lon } : null);
        if (!pt) continue;
        const g = groups.get(u.city) || { label: u.city, emirate: u.emirate, n: 0, unis: 0, lat: 0, lon: 0 };
        g.n += (u.colleges || []).reduce((a, c) => a + (c.programs || []).length, 0); g.unis++; g.lat += pt.lat; g.lon += pt.lon; groups.set(u.city, g);
      }
      const box = [51.4, 22.5, 57.7, 26.4], H = 220, W = Math.round((H * (box[2] - box[0])) / (box[3] - box[1]) * 0.94);
      const X = (lon) => ((lon - box[0]) / (box[2] - box[0])) * W, Y = (lat) => H - ((lat - box[1]) / (box[3] - box[1])) * H;
      let land = "";
      const C = window.TRY_UAE_COUNTRY;
      if (C && Array.isArray(C.land)) {
        land = C.land.map((ring) => { let d = ""; const step = Math.max(2, Math.floor(ring.length / 2 / 300)) * 2; for (let i = 0; i < ring.length; i += step) d += (i ? "L" : "M") + X(ring[i]).toFixed(1) + " " + Y(ring[i + 1]).toFixed(1); return d + "Z"; }).filter((d) => d.length > 30).map((d) => `<path d="${d}"/>`).join("");
      }
      const emTot = new Map(); for (const u of unis) emTot.set(u.emirate, (emTot.get(u.emirate) || 0) + (u.colleges || []).reduce((a, c) => a + (c.programs || []).length, 0));
      const gl = [...groups.values()].map((g) => ({ ...g, lat: g.lat / g.unis, lon: g.lon / g.unis })).sort((a, b) => b.n - a.n);
      const maxN = Math.max(1, ...gl.map((g) => g.n));
      const rad = (g) => 2.5 + 11 * Math.sqrt(g.n / maxN);
      const dots = gl.map((g) => `<circle cx="${X(g.lon).toFixed(1)}" cy="${Y(g.lat).toFixed(1)}" r="${rad(g).toFixed(1)}"><title>${esc(g.label)}${g.label === g.emirate && g.n !== emTot.get(g.emirate) ? " city" : ""}: ${g.n} programs at ${g.unis} ${g.unis === 1 ? "university" : "universities"}</title></circle>`).join("");
      const colX = Math.min(...gl.filter((g) => LABEL_AT[g.label] && LABEL_AT[g.label].col).map((g) => X(g.lon) - rad(g)), W) - 10;
      const lab = gl.map((g) => {
        const x = X(g.lon), y = Y(g.lat), L = LABEL_AT[g.label] || { dx: rad(g) + 4, dy: 4, a: "start" };
        // a city that is not its emirate's namesake is marked: muted, with its emirate in brackets
        const city = g.label !== g.emirate;
        const tx = L.col ? colX : x + L.dx;
        const part = !city && g.n !== emTot.get(g.emirate);
        const t = `${esc(g.label)}${part ? " city" : ""} <tspan>${g.n}</tspan>` + (city ? `<tspan class="tf-cityl" x="${tx.toFixed(1)}" dy="9">city in ${esc(g.emirate)}</tspan>` : "");
        if (L.col) return `<line x1="${(colX + 2).toFixed(1)}" y1="${L.col - 3}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/><text x="${colX.toFixed(1)}" y="${L.col}" text-anchor="end">${t}</text>`;
        return `<text class="${city ? "tf-city" : ""}" x="${tx.toFixed(1)}" y="${(y + L.dy).toFixed(1)}" text-anchor="${L.a}">${t}</text>`;
      }).join("");
      const maxM = top.length ? top[0][1].n : 1;
      const bar = ([id, m]) => `<li><span>${esc(majorName(id))}</span><i style="width:${((100 * m.n) / maxM).toFixed(1)}%"></i><b>${m.n}</b></li>`;
      // programs per emirate; a city that is not the emirate's namesake is nested under its emirate
      const byEm = new Map();
      for (const u of unis) {
        const n = (u.colleges || []).reduce((a, c) => a + (c.programs || []).length, 0);
        const e = byEm.get(u.emirate) || { n: 0, cities: new Map() }; e.n += n;
        if (u.city && u.city !== u.emirate) e.cities.set(u.city, (e.cities.get(u.city) || 0) + n);
        byEm.set(u.emirate, e);
      }
      const ems = [...byEm].sort((a, b) => b[1].n - a[1].n || a[0].localeCompare(b[0])), maxE = ems.length ? ems[0][1].n : 1;
      const emList = ems.map(([name, e]) => `<li><span>${esc(name)}</span><i style="width:${((100 * e.n) / maxE).toFixed(1)}%"></i><b>${e.n}</b></li>` +
        [...e.cities].map(([c, n]) => `<li class="tf-sub"><span>${esc(c)}</span><i style="width:${((100 * n) / maxE).toFixed(1)}%"></i><b>${n}</b></li>`).join("")).join("");
      const S = stats();
      const want = ["private-he-institutions", "private-he-students", "private-he-programmes"];
      const dub = want.map((k) => S.find((s) => s.k === k && s.yr === "2024-25" && s.area === "Dubai")).filter(Boolean);
      const DU = { "private-he-institutions": "institutions", "private-he-students": "students", "private-he-programmes": "programs" };
      setHTML(el, `<div class="tf-glance">` +
        `<div class="tf-big"><span><b>${emirates.size}</b> emirates</span><span><b>${unis.length}</b> universities</span><span><b>${progs.length}</b> bachelor programs</span></div>` +
        `<div class="tf-glance-grid">` +
        `<figure class="tf-mini"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bachelor programs per city on a map of the UAE"><g class="tf-land">${land}</g><g class="tf-dots">${dots}</g><g class="tf-lab">${lab}</g></svg>` +
        `<div class="tf-pp" title="Public: federal and emirate universities. Private: private universities and international branch campuses."><div class="tf-ppbar"><i style="flex:${pub}"></i><i style="flex:${unis.length - pub}"></i></div><span>Public ${pub}</span><span>Private ${unis.length - pub}</span></div></figure>` +
        `<div class="tf-top"><h4>Most offered majors <small>programs</small></h4><ol>${top.slice(0, 10).map(bar).join("")}</ol>` +
        `<p class="tf-one"><b>${one.length}</b> majors at one university only</p></div>` +
        `<div class="tf-top tf-em"><h4>Programs per emirate</h4><ol>${emList}</ol></div>` +
        `</div>` +
        (dub.length ? `<div class="tf-dubai"><h4>Dubai private universities only (KHDA ${esc(dub[0].yr)})</h4><div>${dub.map((s) => `<a ${linkAttrs(s.src)} title="${esc(`${s.note || ""}. checked ${day(s.by)}`)}"><b>${num(s.v)}</b> ${esc(DU[s.k])}</a>`).join("")}` +
          `</div><small>Ours are bachelors only. <a class="tf-srcl" ${linkAttrs(dub[0].src)}>Source</a></small></div>` : "") +
        `</div>`);
      return true;
    });
  }

  // ---------- the gap view: two numbers side by side, no verdict ----------
  let gapValue = 75; // memory only: never stored, never in a link, never sent
  function gap(el, o) {
    o = o || {};
    const items = (o.programs || []).filter((x) => x && tryProg(x.uniId, x.program)).slice(0, 6);
    return Promise.all(items.map((x) => load(x.uniId))).then(() => {
      const rows = items.map((x) => {
        const c = chipList(x.uniId, x.program).find((k) => k.key === "school");
        const tp = tryProg(x.uniId, x.program);
        return { x, c, name: tp.p.name, title: progLabel(tp.p.name).title, uni: uniLabel(x.uniId) };
      });
      const pos = (v) => ((Math.max(50, Math.min(100, v)) - 50) / 50) * 100;
      const label = (r) => `<span class="tf-gname" title="${esc(r.name + ", " + uniName(r.x.uniId))}"><b>${esc(r.title)}</b><small>${esc(r.uni)}</small></span>`;
      const axisHead = `<li class="tf-gaxis" aria-hidden="true"><span></span><span class="tf-ticks">${[50, 60, 70, 80, 90, 100].map((t) => `<i style="left:${pos(t)}%">${t}</i>`).join("")}</span><span></span></li>`;
      const draw = () => axisHead + rows.map((r) => r.c
        ? `<li>${label(r)}<span class="tf-axis"><i class="tf-ask" style="left:${pos(r.c.v)}%"></i><i class="tf-you" style="left:${pos(gapValue)}%"></i></span>` +
          `<span class="tf-nums"><span>You <b>${gapValue}%</b></span><a ${linkAttrs(r.c.src)} title="${esc(`checked ${day(r.c.date)}${r.c.note ? ". " + r.c.note : ""}`)}">Asks <b>${num(r.c.v)}%</b>` +
          `${r.c.scope ? `<small>${esc(r.c.scope)}</small>` : `<small>every applicant</small>`}${r.c.others ? `<small>${r.c.others} other ${r.c.others === 1 ? "group" : "groups"} on the page</small>` : ""}</a></span></li>`
        : `<li>${label(r)}<span class="tf-axis"><i class="tf-you" style="left:${pos(gapValue)}%"></i></span><span class="tf-nums"><span>You <b>${gapValue}%</b></span>${officialUrl(r.x.uniId, r.x.program) ? `<a class="tf-official" ${linkAttrs(officialUrl(r.x.uniId, r.x.program))}>See the official page</a>` : ""}</span></li>`).join("");
      setHTML(el, `<div class="tf-gap"><label class="tf-slide"><span>Your rough school average</span><input type="range" min="50" max="100" step="1" value="${gapValue}" autocomplete="off" aria-label="Your rough school average, 50 to 100 percent"><b>${gapValue}%</b></label>` +
        `<ul>${draw()}</ul><p class="tf-foot"><i class="tf-ask"></i> published bar <i class="tf-you"></i> you. Not a promise.</p></div>`);
      const inp = el.querySelector("input[type=range]"), ul = el.querySelector("ul"), out = el.querySelector(".tf-slide b");
      inp.addEventListener("input", () => { gapValue = +inp.value; out.textContent = gapValue + "%"; ul.innerHTML = draw(); });
      return rows.some((r) => r.c);
    });
  }

  // ---------- shortlist: rules over real data only ----------
  // Each result carries reasons that quote fact fields, the student's own filter first, then what tells the programs apart
  // (the school bar with its group, the fee with its unit, the credits). "CAA register: Active" comes last: nearly every program has it.
  function shortlist(o) {
    o = o || {};
    const T = TRY();
    if (!T) return [];
    const majors = new Set(o.majors || []), n = o.n || 3;
    const typeOk = (u) => !o.type || (o.type === "public" ? PUBLIC.has(u.type) : o.type === "private" ? !PUBLIC.has(u.type) : u.type === o.type);
    const cand = [];
    for (const u of T.unis) {
      if (o.emirate && u.emirate !== o.emirate) continue;
      if (!typeOk(u)) continue;
      const U = uni(u.id);
      for (const c of u.colleges || []) for (const p of c.programs || []) {
        if (!majors.has(p.tryId)) continue;
        const info = (U && U.programs && U.programs[p.name]) || { flags: "-", plan: null };
        const hay = [p.name, c.name].join(" ");
        const reasons = [{ field: "major", text: majorName(p.tryId), src: safeUrl(p.url) || safeUrl(u.url) }];
        if (o.emirate) reasons.push({ field: "emirate", text: `in ${u.emirate}`, src: safeUrl(u.url) });
        if (o.type) reasons.push({ field: "type", text: PUBLIC.has(u.type) ? "public" : "private", src: safeUrl(u.url) });
        const sp = U ? pickAll(null, U.entry, (f) => f.k === "school", hay) : { F: null }, sch = sp.F;
        if (sch) reasons.push({ field: "entry", text: `asks ${num(sch.v)}%${sch.who && sch.who !== "all" ? ` for ${sch.who}` : ""}`, src: sch.src });
        const fee = U && pick(null, U.tuition, () => true, hay);
        if (fee) reasons.push({ field: "tuition", text: `AED ${num(fee.v)} ${PER[fee.per] || ""}`.trim(), src: fee.src });
        if (typeof p.credits === "number" && safeUrl(p.url)) reasons.push({ field: "credits", text: `${p.credits} credits`, src: p.url });
        else if (info.plan && typeof info.plan.total === "number") reasons.push({ field: "credits", text: `${info.plan.total} credits`, src: info.plan.src });
        if (info.plan && info.plan.src) reasons.push({ field: "plan", text: "real study plan", src: info.plan.src });
        if (info.flags[0] === "A" && U.caa) reasons.push({ field: "caa", text: "CAA register: Active", src: U.caa.src });
        const score = (info.flags[0] === "A" ? 4 : 0) + (info.plan ? 3 : 0) + (fee || info.flags.includes("t") ? 2 : 0) + (sch || info.flags.includes("e") ? 2 : 0) + (p.exact ? 1 : 0);
        cand.push({ uniId: u.id, program: p.name, score, reasons: reasons.filter((r) => safeUrl(r.src)) });
      }
    }
    cand.sort((a, b) => b.score - a.score || a.uniId.localeCompare(b.uniId) || a.program.localeCompare(b.program));
    const out = [], used = new Set();
    for (const c of cand) { if (out.length >= n) break; if (used.has(c.uniId)) continue; used.add(c.uniId); out.push(c); }
    for (const c of cand) { if (out.length >= n) break; if (!out.includes(c)) out.push(c); }
    return out.map(({ uniId, program, reasons }) => ({ uniId, program, reasons, line: lineOf(reasons) }));
  }

  // =====================================================================================================================
  // Agent layer, step 1 (pitch/spec-agent.md 3b, 3e; the lead's corrections win). Pure additions: no function above changes
  // what it returns or draws (coverage() only gains .held). On screen the agent is called Dalil. Nothing here touches the DOM
  // except slots(), which returns an HTML string, and nothing here stores or sends anything.
  // =====================================================================================================================

  // ---------- held-back totals: written into the facts index by dev/build-facts.mjs from its own run ----------
  function held() {
    const I = IDX(), H = I && I.held;
    return H && Number.isInteger(H.total) ? { total: H.total, disagreed: H.disagreed, conflicts: H.conflicts, built: H.built } : null;
  }

  // ---------- facts(uniId, program): every chip as data ----------
  // Each fact: { slot "uniId|program|key", key, label, value, unit, scope, src, host, on, by, how, cp }.
  // how: "checked" (two reads: on = first read, by = second read), "spot-checked" (a study plan), "read" (the program list, checked on its date).
  // A fact the official page gives more than one value for has value null, multi true and the text below, with the link. Nothing else.
  const MULTI_TEXT = "The official page lists more than one value, so none is shown here";
  const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } };
  function multiList() { const I = IDX(); return I && Array.isArray(I.multi) ? unpack(I.multi, I, "multi") : []; }
  function facts(uniId, name) {
    const u = tryUni(uniId), tp = name ? tryProg(uniId, name) : null, T = TRY();
    if (!u || (name && !tp)) return [];
    const list = chipList(uniId, name);
    // The origin of each chip, picked by the same calls chipList makes (so dates and check paths come from the fact itself).
    const U = uni(uniId) || {}, Pg = (name && program(uniId, name)) || {}, hay = [name || "", tp ? tp.college : ""].join(" ");
    const ei = pickAll(Pg.entry, U.entry, (F) => F.k === "ielts", hay), et = pickAll(Pg.entry, U.entry, (F) => F.k === "toefl-ibt", hay);
    const origin = {
      fee: pickAll(Pg.tuition, U.tuition, () => true, hay).F,
      school: pickAll(Pg.entry, U.entry, (F) => F.k === "school", hay).F,
      english: (ei.F && (!et.F || ei.rank <= et.rank) ? ei : et).F,
      caa: Pg.caa || null, inst: U.caa || null,
      credits: Pg.credits || Pg.plan || null, years: Pg.years || null,
    };
    const readOnce = (c) => c.how === "read";
    const out = list.map((c) => {
      const F = readOnce(c) ? null : origin[c.key];
      const sameSrc = F && F.src === c.src;
      let value = c.v !== undefined ? c.v : null, unit = c.unit || "";
      if (c.key === "english") { value = F ? F.v : null; unit = F && F.k === "ielts" ? "IELTS" : "TOEFL iBT"; }
      else if (c.key === "school") unit = "%";
      else if (c.key === "fee") unit = "AED " + (PER[c.per] || "").trim();
      else if (c.key === "credits") { value = typeof c.n === "number" ? c.n : F ? F.v : tp && tp.p.credits; unit = /ECTS/.test(c.label) ? "ECTS" : UK_CREDITS.has(uniId) ? "UK credits" : "credits"; }
      else if (c.key === "years") { value = readOnce(c) ? tp.p.years : F ? F.v : null; unit = "years"; }
      else if (c.key === "caa") { value = F ? F.v : c.label.replace(/^CAA /, ""); unit = ""; }
      else if (c.key === "inst") { value = "Listed in the CAA register"; unit = ""; }
      return {
        slot: `${uniId}|${name || ""}|${c.key}`, key: c.key, label: c.label, value, unit: unit.trim(), scope: c.scope || "",
        test: c.key === "english" && F ? F.k : undefined, own: !!(F && F._own) || readOnce(c) || c.key === "caa" || c.key === "credits" || c.key === "years",
        yr: c.yr || null, per: c.per || null, old: !!c.old, note: c.note || "",
        src: c.src, host: hostOf(c.src),
        on: readOnce(c) ? T && T.checked : sameSrc ? F.on : null, by: readOnce(c) ? T && T.checked : c.date,
        how: c.how, cp: sameSrc ? F.cp || null : null,
      };
    });
    // More than one value on the official page: the program's own entry first, then a university-wide one that only replaces a
    // university-level value (a program's own page wins over a university page).
    for (const m of multiList()) {
      if (m.u !== uniId || (m.p && m.p !== name) || !safeUrl(m.src)) continue;
      const i = out.findIndex((f) => f.key === m.key);
      if (i >= 0 && m.k && out[i].test && out[i].test !== m.k) continue; // another English test has a single value: it stays
      if (i >= 0 && !m.p && out[i].own) continue;
      const f = { slot: `${uniId}|${name || ""}|${m.key}`, key: m.key, label: MULTI_TEXT, value: null, unit: "", scope: "", multi: true, text: MULTI_TEXT,
        src: m.src, host: hostOf(m.src), on: m.on || null, by: m.by || null, how: "read", cp: null };
      if (i >= 0) out[i] = f; else out.push(f);
    }
    // Accreditation first. It never says "not found": a matched program shows its status, otherwise the institution chip.
    const rank = (f) => (f.key === "caa" || f.key === "inst" ? 0 : 1);
    return out.map((f, i) => [f, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(([f]) => f);
  }

  // ---------- funnel(o): counts over TRY_UAE after each filter, computed here, never typed ----------
  const typeOkOf = (type) => (u) => !type || (type === "public" ? PUBLIC.has(u.type) : type === "private" ? !PUBLIC.has(u.type) : u.type === type);
  function allPrograms() { const T = TRY(), a = []; if (T) for (const u of T.unis) for (const c of u.colleges || []) for (const p of c.programs || []) a.push({ u, p }); return a; }
  function funnel(o) {
    o = o || {};
    const T = TRY(); if (!T) return [];
    const row = (step, label, list) => ({ step, label, n: list.length, unis: new Set(list.map((x) => x.u.id)).size, uniIds: [...new Set(list.map((x) => x.u.id))] });
    let cur = allPrograms();
    const rows = [row("all", "All programs", cur)];
    const majors = (o.majors || []).filter(Boolean);
    if (majors.length) { const s = new Set(majors); cur = cur.filter((x) => s.has(x.p.tryId)); rows.push(Object.assign(row("major", majors.map(majorName).join(", "), cur), { tryIds: majors })); }
    if (o.emirate) { cur = cur.filter((x) => x.u.emirate === o.emirate); rows.push(row("emirate", `in ${o.emirate}`, cur)); }
    if (o.type) { const ok = typeOkOf(o.type); cur = cur.filter((x) => ok(x.u)); rows.push(row("type", o.type === "public" ? "public" : o.type === "private" ? "private" : o.type, cur)); }
    return rows;
  }

  // ---------- a run: the facts and counts one agent run may quote, by token ({f1}, {n1}) ----------
  function newRun() {
    const r = { facts: {}, counts: {}, bySlot: {}, refused: 0, stopped: 0 };
    r.fact = (f) => { if (!f || !f.slot) return null; if (r.bySlot[f.slot]) return r.bySlot[f.slot]; const t = "f" + (Object.keys(r.facts).length + 1); r.facts[t] = f; r.bySlot[f.slot] = t; return t; };
    r.count = (c) => { if (!c || !c.slot) return null; if (r.bySlot[c.slot]) return r.bySlot[c.slot]; const t = "n" + (Object.keys(r.counts).length + 1); r.counts[t] = c; r.bySlot[c.slot] = t; return t; };
    return r;
  }
  const countOf = (slot, value, unit, scope) => { const T = TRY(); return { slot, value, unit, scope: scope || "", src: null, on: T && T.checked, by: null, how: "counted" }; };

  // ---------- slots(text, run): slot tokens to chips; null if any token is not in this run ----------
  const meta = (f) => (f.how === "checked" ? `read ${day(f.on) || day(f.by)}, re-read by a second agent ${day(f.by)}` : f.how === "spot-checked" ? `spot-checked ${day(f.by)}` : `checked ${day(f.by || f.on)}`);
  const valText = (f) => (f.key === "fee" ? `AED ${num(f.value)}${f.per ? " " + esc(PER[f.per] || "") : ""}` : f.key === "school" ? `${num(f.value)}%` : f.key === "english" ? `${esc(f.unit)} ${num(f.value)}` : f.key === "caa" ? `CAA ${esc(f.value)}` : typeof f.value === "number" ? `${num(f.value)}${f.unit ? " " + esc(f.unit) : ""}` : esc(f.value));
  function slotHTML(f) {
    if (f.how === "counted") return `<span class="tf-slot tf-slot-count" title="${esc(`Counted from the shipped list, ${day(f.on)}`)}"><b>${num(f.value)}</b></span>`;
    if (!safeUrl(f.src)) return null;
    if (f.multi) return `<a class="tf-slot tf-slot-multi" ${linkAttrs(f.src)}><b>${esc(f.text)}</b><small>${esc(f.host)}</small></a>`;
    const tip = [valText(f).replace(/&amp;/g, "&"), f.scope, f.yr ? `academic year ${f.yr}` : "", meta(f), f.host].filter(Boolean).join(". ");
    return `<a class="tf-slot tf-slot-${esc(f.key)}" ${linkAttrs(f.src)} title="${esc(tip)}"><b>${valText(f)}</b>${f.scope ? `<small class="tf-slot-scope">${esc(f.scope)}</small>` : ""}<small class="tf-slot-meta">${esc(meta(f))}, ${esc(f.host)}</small></a>`;
  }
  function slots(text, run) {
    if (typeof text !== "string") return null;
    run = run || {};
    let bad = false;
    const html = text.split(/(\{[^{}]*\})/).map((part, i) => {
      if (i % 2 === 0) { if (/[{}]/.test(part)) bad = true; return esc(part); }
      const t = part.slice(1, -1);
      const f = /^f\d+$/.test(t) ? run.facts && run.facts[t] : /^n\d+$/.test(t) ? run.counts && run.counts[t] : (run.bySlot && run.bySlot[t] && ((run.facts || {})[run.bySlot[t]] || (run.counts || {})[run.bySlot[t]])) || null;
      const h = f ? slotHTML(f) : null;
      if (!h) bad = true;
      return h || "";
    }).join("");
    return bad ? null : html;
  }

  // ---------- firstSemesterData(o): what firstSemester draws, as data ----------
  function firstSemesterData(o) {
    o = o || {};
    return ready().then(() => loadPlans(o.uniId, o.program)).then(() => {
      const P = getPlan(o.uniId, o.program);
      if (!P || P.shape === "category" || !safeUrl(P.src)) return null;
      const pt = P.parts.find((p) => p.courses.length);
      if (!pt) return null;
      return {
        uniId: o.uniId, program: o.program, part: pt.name, credits: partCredits(pt), creditWord: UK_CREDITS.has(o.uniId) ? "UK credits" : "credits",
        courses: pt.courses.map((c) => ({ code: c.c || null, title: c.t, credits: typeof c.cr === "number" ? c.cr : null, group: c.g })),
        src: P.src, host: hostOf(P.src), on: P.on || null, by: P.by || null, chk: P.chk || null, shape: P.shape,
      };
    }, () => null);
  }

  // ---------- tools: the agent's registry (spec 3b). Each returns a promise of { line, facts, counts, show } ----------
  // line: plain English with slot tokens for every number (no digit outside a token). facts / counts: what the tokens point to.
  // show: what the page should play (app.js plays it; nothing here calls the map). result: the small summary an agent may see.
  // A bad argument returns { error } and no line. The school average never enters any tool.
  const DROP = { fewer: "fewer checked facts", twice: "same university twice", outside: "outside your new filter" };
  const KEYWORD = { fee: "fee", school: "school average", english: "English test", credits: "credits", years: "length", caa: "accreditation", inst: "accreditation" };
  const QUESTION = {
    fee: "No fee was checked for this program. Ask: what is the fee per year, and what else is charged?",
    school: "No school average bar was checked. Ask: what average do you need for this program?",
    english: "No English test score was checked. Ask: which English test and score do you accept?",
    credits: "The credits were not checked. Ask: how many credits is the program?",
    years: "The length was not checked. Ask: how many years does it take?",
    caa: "Ask: is this program listed in the CAA register?",
  };
  const MULTI_Q = "The official page lists more than one value. Ask: which one applies to you?";
  const listJoin = (a) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);
  const okProg = (x) => x && typeof x.uniId === "string" && typeof x.program === "string" && !!tryProg(x.uniId, x.program);
  const progTitle = (x) => progLabel(x.program).title;
  const pack = (run, line, show, result, extra) => Object.assign({ line, facts: [], counts: [], show, result: result || {} }, extra || {}, {
    facts: Object.entries(run.facts).filter(([t]) => line && line.includes(`{${t}}`)).map(([t, f]) => Object.assign({ token: t }, f)),
    counts: Object.entries(run.counts).filter(([t]) => line && line.includes(`{${t}}`)).map(([t, c]) => Object.assign({ token: t }, c)),
  });
  const err = (e) => Promise.resolve({ error: e, line: null, facts: [], counts: [], show: null });
  // The keys a pick is missing, each with the official link and an open-day question. Accreditation is asked about, never "not found".
  function missingOf(uniId, name, fs) {
    const have = new Set(fs.filter((f) => !f.multi).map((f) => (f.key === "inst" ? "caa" : f.key)));
    const url = officialUrl(uniId, name);
    const out = fs.filter((f) => f.multi).map((f) => ({ key: f.key, text: MULTI_TEXT, question: MULTI_Q, src: f.src }));
    for (const k of ["fee", "school", "english", "credits", "years", "caa"]) if (!have.has(k) && !out.some((m) => m.key === k)) out.push({ key: k, text: "See the official page", question: QUESTION[k], src: url });
    return out;
  }
  const tools = {
    look(a, run) {
      run = run || newRun();
      const tries = ((a && a.tries) || []).filter((t) => t && typeof t.majorId === "string" && window.TRY_MAJORS && TRY_MAJORS.majors && TRY_MAJORS.majors.some((m) => m.id === t.majorId));
      const WORD = /^(high|medium|low|some|none)$/i;
      const bits = tries.map((t) => majorName(t.majorId) + (t.spark && WORD.test(t.spark) ? ` (spark ${String(t.spark).toLowerCase()})` : ""));
      const line = bits.length ? `${a && a.madeUp ? "Looked at what the made-up student liked" : "Looked at what you tried"}: ${listJoin(bits)}.` : "Nothing tried yet. Try a major first.";
      return Promise.resolve(pack(run, line, { do: "glow", majors: tries.map((t) => t.majorId) }, { majors: tries.map((t) => t.majorId) }));
    },
    funnel(a, run) {
      run = run || newRun(); a = a || {};
      const majors = (a.majors || []).filter((m) => typeof m === "string");
      const rows = funnel({ majors, emirate: a.emirate || null, type: a.type || null });
      if (!rows.length) return err("no program list");
      const tok = rows.map((r) => run.count(countOf(`n|funnel|${r.step}|${r.label}`, r.n, "programs", r.label)));
      const words = rows.map((r, i) => (i === 0 ? `Counted {${tok[i]}} programs` : r.step === "major" ? `{${tok[i]}} for ${r.label}` : `{${tok[i]}} ${r.label}`));
      const last = rows[rows.length - 1];
      const line = words.join(", ") + (rows.length > 1 && last.n === 0 ? ". None left after your filters." : ".");
      const major = rows.find((r) => r.step === "major");
      return Promise.resolve(pack(run, line, { do: "funnel", rows: rows.map((r) => ({ step: r.step, label: r.label, n: r.n })), highlight: major ? { tryIds: major.tryIds, label: major.label } : null, emirate: a.emirate || null, uniIds: last.uniIds },
        { counts: rows.map((r, i) => ({ step: r.step, token: tok[i] })) }));
    },
    shortlist(a, run) {
      run = run || newRun(); a = a || {};
      const n = Math.max(1, Math.min(8, a.n || 8));
      const list = shortlist({ majors: a.majors || [], emirate: a.emirate || null, type: a.type || null, n });
      const nu = new Set(list.map((x) => x.uniId)).size;
      const t1 = run.count(countOf(`n|shortlist|programs|${list.map((x) => x.uniId + ":" + x.program).join(",")}`, list.length, "programs")), t2 = run.count(countOf(`n|shortlist|unis|${list.map((x) => x.uniId).join(",")}`, nu, "universities"));
      const line = list.length ? `Kept {${t1}} programs to read closely, at {${t2}} universities.` : "No program fits these picks.";
      return Promise.resolve(pack(run, line, { do: "shortlist", keep: list.map((x) => ({ uniId: x.uniId, program: x.program })), uniIds: [...new Set(list.map((x) => x.uniId))] },
        { picks: list.map((x) => ({ uniId: x.uniId, program: x.program })) }, { list }));
    },
    read(a, run) {
      run = run || newRun();
      if (!okProg(a)) return err("unknown university or program");
      return load(a.uniId).then(() => {
        const fs = facts(a.uniId, a.program);
        const parts = fs.map((f) => `${KEYWORD[f.key]} {${run.fact(f)}}`);
        const miss = missingOf(a.uniId, a.program, fs).filter((m) => m.text !== MULTI_TEXT).map((m) => KEYWORD[m.key]);
        const line = `${progTitle(a)} at ${uniLabel(a.uniId)}: ` + (parts.length ? listJoin(parts) + "." : "nothing checked yet.") + (miss.length ? ` Not checked: ${listJoin(miss)}, see the official page.` : "");
        return pack(run, line, { do: "card", uniId: a.uniId, program: a.program, official: officialUrl(a.uniId, a.program) },
          { slots: fs.map((f) => f.slot), missing: miss.length });
      });
    },
    plan(a, run) {
      run = run || newRun();
      if (!okProg(a)) return err("unknown university or program");
      return firstSemesterData(a).then((d) => {
        if (!d) return pack(run, `No checked study plan for ${progTitle(a)} at ${uniLabel(a.uniId)}. See the official page.`, { do: "plan", uniId: a.uniId, program: a.program, none: true }, { plan: false });
        const base = { src: d.src, host: d.host, on: d.on, by: d.by, how: "spot-checked", scope: d.part, cp: null };
        const t1 = run.fact(Object.assign({ slot: `${a.uniId}|${a.program}|plan-courses`, key: "plan-courses", label: `${d.courses.length} courses`, value: d.courses.length, unit: "courses" }, base));
        const t2 = typeof d.credits === "number" ? run.fact(Object.assign({ slot: `${a.uniId}|${a.program}|plan-credits`, key: "plan-credits", label: `${d.credits} ${d.creditWord}`, value: d.credits, unit: d.creditWord }, base)) : null;
        const line = `First term from the official study plan: {${t1}}${t2 ? `, {${t2}}` : ""}.`;
        return pack(run, line, { do: "plan", uniId: a.uniId, program: a.program }, { plan: true });
      });
    },
    gate(a, run) {
      run = run || newRun();
      const id = a && a.majorId;
      if (!(window.TRY_MAJORS && TRY_MAJORS.majors && TRY_MAJORS.majors.some((m) => m.id === id))) return err("unknown major");
      return ready().then(() => {
        const g = gates(id).filter((F) => safeUrl(F.src));
        if (!g.length) return pack(run, `No licensing body was checked for ${majorName(id)}.`, { do: "gate", majorId: id, none: true }, { gates: 0 });
        const toks = g.map((F, i) => run.fact({ slot: `gate|${id}|${i}`, key: "gate", label: F.v, value: F.v, unit: "", scope: F.area && F.area !== "federal" ? F.area : F.area === "federal" ? "all emirates" : "", src: F.src, host: hostOf(F.src), on: F.on, by: F.by, how: "checked", cp: F.cp || null }));
        return pack(run, `To work in ${majorName(id)} you deal with: ${listJoin(toks.map((t) => `{${t}}`))}.`, { do: "gate", majorId: id }, { gates: toks.length });
      });
    },
    fly(a, run) {
      run = run || newRun();
      const u = a && tryUni(a.uniId);
      if (!u) return err("unknown university");
      // a broken campus module must never make this tool throw: no campus, the line still goes out
      const C = window.TryUAECampus; let campus = false;
      try { campus = !!(C && typeof C.has === "function" && C.has(u.id)); } catch (e) { campus = false; }
      return Promise.resolve(pack(run, `Flying to ${uniLabel(u.id)}, ${u.emirate}.`, { do: "fly", uniId: u.id, campus }, { campus }));
    },
    drop(a, run) {
      run = run || newRun();
      if (!okProg(a)) return err("unknown university or program");
      if (!DROP[a.reason]) return err("unknown reason");
      return Promise.resolve(pack(run, `Dropped ${progTitle(a)} at ${uniLabel(a.uniId)}: ${DROP[a.reason]}.`, { do: "drop", uniId: a.uniId, program: a.program, reason: a.reason, text: DROP[a.reason] }, { dropped: true }));
    },
    compare(a, run) {
      run = run || newRun();
      const items = ((a && a.items) || []).filter(okProg).slice(0, 3);
      if (items.length < 2) return err("compare needs two or three programs");
      return Promise.resolve(pack(run, `Lined up ${items.length === 2 ? "both" : "all three"} picks on what was checked. Rows that are the same fold away.`, { do: "compare", items: items.map((x) => ({ uniId: x.uniId, program: x.program })) }, { compared: true }));
    },
    gap(a, run) {
      run = run || newRun();
      const items = ((a && a.items) || []).filter(okProg).slice(0, 6);
      if (!items.length) return err("no programs");
      return Promise.resolve(pack(run, "Your rough average next to each published bar. Not a promise.", { do: "gap", items: items.map((x) => ({ uniId: x.uniId, program: x.program })) }, { gapShown: true }));
    },
    finish(a, run) {
      run = run || newRun();
      const picks = ((a && a.picks) || []).filter(okProg).slice(0, 3);
      if (!picks.length) return err("no picks");
      return Promise.all(picks.map((x) => load(x.uniId))).then(() => {
        const tray = picks.map((x) => { const fs = facts(x.uniId, x.program); return { uniId: x.uniId, program: x.program, slots: fs.map((f) => f.slot), missing: missingOf(x.uniId, x.program, fs) }; });
        // The stamp, all counted from this run: numbers shown (facts with a numeric value), their distinct sources, numbers with no source (guesses).
        const shown = Object.values(run.facts).filter((f) => typeof f.value === "number");
        const st = { numbers: shown.length, sources: new Set(shown.map((f) => f.src).filter(Boolean)).size, guesses: shown.filter((f) => !safeUrl(f.src)).length, refused: run.refused || 0, stopped: run.stopped || 0 };
        const k = (name, v, unit) => run.count(countOf(`n|stamp|${name}|${v}`, v, unit));
        const line = `{${k("numbers", st.numbers, "numbers")}} numbers, {${k("sources", st.sources, "sources")}} sources, {${k("guesses", st.guesses, "guesses")}} guesses, {${k("refused", st.refused, "refused")}} refused, {${k("stopped", st.stopped, "lines stopped")}} lines stopped.`;
        return pack(run, line, { do: "tray", picks: tray, stamp: st }, { finished: true, picks: picks.length });
      });
    },
  };

  window.TryFacts = { v: 2, ready, load, uni, program, gates, stats, coverage, chips, card, plan, firstSemester, compare, glance, gap, shortlist, uniLabel, progLabel, _chipList: chipList,
    facts, funnel, slots, tools, run: newRun, held, firstSemesterData, MULTI_TEXT };
})();
