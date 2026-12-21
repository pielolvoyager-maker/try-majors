/* Tryversity: the directory of every university, college and program we hold (window.TRY_UAE).
   Plain DOM, no library. Data text goes in through textContent only. Program rows are drawn when a card opens.
   window.TryUnis = { version, mount(element, opts), unmount(), open(uniId), search(data, text, limit) } */
(function () {
  "use strict";
  const VERSION = "1.0.0";
  const EMIRATES = ["Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain"];
  const ACCENT = ["var(--cy, #45e0ff)", "var(--vi, #9a88ff)", "var(--mg, #ff5fb0)", "var(--am, #ffb84d)", "var(--gr, #6dffb0)", "var(--cy, #45e0ff)", "var(--vi, #9a88ff)"];
  const ACCENT_KEY = ["cy", "vi", "mg", "am", "gr", "cy", "vi"];
  const TYPE = { federal: "Federal university", local: "Local university", private: "Private university", branch: "International branch campus" };
  const TYPE_ORDER = ["federal", "local", "private", "branch"];
  const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const FOLD = 8;
  // v9: colleges.js (counts, clean names, program groups) is fetched the first time the page opens; what is on screen is redrawn once it is here.
  const HERE_SRC = (document.currentScript && document.currentScript.src) || "";
  const LATE = []; let TCP = null;
  function needColleges() {
    if (window.TryColleges || TCP) return;
    TCP = new Promise(res => { try { const sc = document.createElement("script"); sc.src = HERE_SRC ? new URL("colleges.js?v=10", HERE_SRC).href : "colleges.js?v=10"; sc.async = true; sc.onload = () => res(true); sc.onerror = () => { sc.remove(); res(false); }; document.head.append(sc); } catch (e) { res(false); } })
      .then(ok => { if (ok) for (const f of LATE.splice(0)) { try { f(); } catch (e) { /* the page keeps its plain text */ } } });
  }

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : String(v));
    }
    for (const c of kids) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c)));
    return el;
  }
  const plural = (n, one, many) => `${n} ${n === 1 ? one : (many || one + "s")}`;
  const norm = s => String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const words = s => norm(s).split(" ").filter(Boolean);
  const fmtDate = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || "")); return m ? `${+m[3]} ${MONTHS[+m[2] - 1]} ${m[1]}` : String(s || ""); };
  const safeUrl = u => { try { const x = new URL(String(u)); return x.protocol === "https:" || x.protocol === "http:" ? x.href : null; } catch { return null; } };
  const unisOf = data => (data && Array.isArray(data.unis) ? data.unis : []);
  const progCount = u => (u.colleges || []).reduce((a, c) => a + (c.programs || []).length, 0);

  /* ---------- search: rows { kind, uni, label, sub, tryId }, best first ---------- */
  // Score one field against the query words: a whole word 3, a word start 2, inside a word 1, missing 0.
  function fieldScore(fieldWords, q) {
    let best = 0;
    for (const w of fieldWords) {
      if (w === q) return 3;
      if (w.startsWith(q)) best = Math.max(best, 2);
      else if (q.length > 2 && w.includes(q)) best = Math.max(best, 1);
    }
    return best;
  }
  const indexCache = new WeakMap();
  function indexOf(data) {
    let ix = indexCache.get(data);
    if (ix) return ix;
    ix = unisOf(data).map(u => ({
      u, name: words(u.name), short: words(u.short), place: words(`${u.city} ${u.emirate}`),
      progs: (u.colleges || []).flatMap(c => (c.programs || []).map(p => ({ p, c, name: words(p.name), col: words(c.name) })))
    }));
    indexCache.set(data, ix);
    return ix;
  }
  function search(data, text, limit) {
    const qs = words(text);
    const max = Number.isFinite(limit) && limit > 0 ? limit : 10;
    if (!qs.length || !data) return [];
    const rows = [];
    for (const e of indexOf(data)) {
      const u = e.u;
      // A university: every word must hit its name, short name, city or emirate.
      let s = 0, ok = true;
      for (const q of qs) {
        const n = fieldScore(e.name, q) * 10, sh = fieldScore(e.short, q) * 9, pl = fieldScore(e.place, q) * 5;
        const b = Math.max(n, sh, pl);
        if (!b) { ok = false; break; }
        s += b;
      }
      if (ok) rows.push({ score: s + 5 - Math.min(4, e.u.name.length / 30), kind: "uni", uni: u.id, label: u.name, sub: `${u.city === u.emirate ? u.city : `${u.city}, ${u.emirate}`}. ${plural(progCount(u), "program")}`, tryId: null });
      // A program: every word must hit the program, its college or its university.
      const seen = new Set();
      for (const p of e.progs) {
        let ps = 0, pok = true, hitProg = false;
        for (const q of qs) {
          const pn = fieldScore(p.name, q) * 8, pc = fieldScore(p.col, q) * 4, pu = Math.max(fieldScore(e.name, q), fieldScore(e.short, q), fieldScore(e.place, q)) * 3;
          const b = Math.max(pn, pc, pu);
          if (!b) { pok = false; break; }
          if (pn || pc) hitProg = true;
          ps += b;
        }
        if (!pok || !hitProg) continue;
        const key = norm(p.p.name);
        if (seen.has(key)) continue;
        seen.add(key);
        rows.push({ score: ps - Math.min(3, p.p.name.length / 40), kind: "program", uni: u.id, label: p.p.name, sub: `${u.short || u.name}, ${p.c.name}`, tryId: p.p.tryId || null });
      }
    }
    rows.sort((a, b) => b.score - a.score || (a.kind === b.kind ? 0 : a.kind === "uni" ? -1 : 1) || a.label.localeCompare(b.label));
    return rows.slice(0, max).map(({ score, ...r }) => r);
  }

  /* ---------- the screen ---------- */
  let S = null; // the mounted state

  function campusOf(ci, id) {
    if (!ci) return null;
    let main = null, sites = 0, buildings = 0;
    for (const k in ci) {
      const e = ci[k];
      if (!e || e.uni !== id) continue;
      sites++;
      if (Number.isFinite(e.buildings)) buildings += e.buildings;
      if (k === id || !main) main = e;
    }
    return main ? { sites, buildings } : null;
  }

  function mount(element, opts) {
    if (S) unmount();
    if (!element) return;
    opts = opts || {};
    const data = opts.data || window.TRY_UAE || { unis: [] };
    const all = unisOf(data);
    const call = (name, ...a) => { const f = opts[name]; if (typeof f === "function") try { f(...a); } catch (e) { console.error(e); } };
    const facOf = typeof opts.facultyOf === "function" ? opts.facultyOf : null;
    const st = { el: element, data, opts, call, emirate: "All", type: "all", text: "", sort: "name", cards: new Map(), open: new Set() };
    S = st;

    // Precompute per university: counts, filter text, faculty dots, campus.
    const info = new Map();
    for (const u of all) {
      const progs = (u.colleges || []).flatMap(c => c.programs || []);
      const fac = new Map();
      if (facOf) for (const p of progs) if (p.tryId) {
        let f = null; try { f = facOf(p.tryId); } catch { f = null; }
        if (f && f.id && !fac.has(f.id)) fac.set(f.id, f);
      }
      info.set(u.id, {
        progs: progs.length, cols: (u.colleges || []).length,
        hay: norm([u.name, u.short, u.city, u.emirate, ...(u.colleges || []).map(c => c.name), ...progs.map(p => p.name)].join(" ")),
        fac: [...fac.values()], campus: campusOf(opts.campusIndex, u.id)
      });
    }
    const emCount = Object.fromEntries(EMIRATES.map(e => [e, all.filter(u => u.emirate === e).length]));
    const extraEm = [...new Set(all.map(u => u.emirate))].filter(e => !EMIRATES.includes(e));
    const emList = [...EMIRATES.filter(e => emCount[e]), ...extraEm];
    const types = TYPE_ORDER.filter(t => all.some(u => u.type === t)).concat([...new Set(all.map(u => u.type))].filter(t => t && !TYPE_ORDER.includes(t)));
    const nCols = all.reduce((a, u) => a + info.get(u.id).cols, 0), nProgs = all.reduce((a, u) => a + info.get(u.id).progs, 0);
    const nEm = new Set(all.map(u => u.emirate)).size;
    const uid = "tu" + Math.random().toString(36).slice(2, 7);

    // ----- top -----
    const chips = h("div", { class: "tu-chips", role: "group", "aria-label": "Filter by emirate" });
    const chipBtn = (value, label, count, key) => h("button", { type: "button", class: "tu-chip", "data-em": value, "data-ac": key, "aria-pressed": "false" },
      h("span", { class: "tu-chip-l", text: label }), h("span", { class: "tu-chip-n", text: String(count) }));
    chips.append(chipBtn("All", "All", all.length, "all"));
    for (const e of emList) chips.append(chipBtn(e, e, all.filter(u => u.emirate === e).length, ACCENT_KEY[EMIRATES.indexOf(e)] || "cy"));

    const typeSel = types.length > 1 ? h("select", { class: "tu-select", id: uid + "-type" }, h("option", { value: "all", text: "All types" }), ...types.map(t => h("option", { value: t, text: TYPE[t] || t }))) : null;
    const sortSel = h("select", { class: "tu-select", id: uid + "-sort" }, h("option", { value: "name", text: "Name, A to Z" }), h("option", { value: "progs", text: "Most programs" }));
    const field = h("input", { class: "tu-field", id: uid + "-q", type: "search", autocomplete: "off", spellcheck: "false", placeholder: "University, city, college or program" });
    const status = h("p", { class: "tu-status", role: "status", "aria-live": "polite" });

    let headCount = null;
    const headText = nc => `${plural(all.length, "university and campus", "universities and campuses")}, ${plural(nc, "college")}, ${plural(nProgs, "program")} in ${nEm <= 10 ? WORDS[nEm] : nEm} ${nEm === 1 ? "emirate" : "emirates"}`;
    const top = h("header", { class: "tu-top" },
      h("p", { class: "tu-kicker", text: "Directory" }),
      headCount = h("h2", { class: "tu-count", text: headText(nCols) }),
      h("p", { class: "tu-legal", text: `Independent student project. Not affiliated with or endorsed by any university. Facts come from official pages, checked on ${fmtDate(data.checked)}.` }),
      chips,
      h("div", { class: "tu-tools" },
        h("label", { class: "tu-tool tu-tool-q", for: uid + "-q" }, h("span", { class: "tu-tool-l", text: "Filter" }), field),
        typeSel ? h("label", { class: "tu-tool", for: uid + "-type" }, h("span", { class: "tu-tool-l", text: "Type" }), typeSel) : null,
        h("label", { class: "tu-tool", for: uid + "-sort" }, h("span", { class: "tu-tool-l", text: "Sort" }), sortSel)),
      status);

    // ----- cards, grouped by emirate -----
    const groups = new Map();
    const list = h("div", { class: "tu-list" });
    for (const e of emList) {
      const i = EMIRATES.indexOf(e);
      const grid = h("div", { class: "tu-grid" });
      const head = h("h3", { class: "tu-em-h" }, h("span", { class: "tu-em-dot", "aria-hidden": "true" }), h("span", { text: e }), h("span", { class: "tu-em-n" }));
      const sec = h("section", { class: "tu-em", "data-em": e, "aria-label": e }, head, grid);
      sec.style.setProperty("--ac", ACCENT[i >= 0 ? i : 0]);
      groups.set(e, { sec, grid, n: head.querySelector(".tu-em-n") });
      list.append(sec);
    }
    for (const u of all) {
      const card = makeCard(u, info.get(u.id), uid);
      st.cards.set(u.id, card);
      const g = groups.get(u.emirate);
      if (g) g.grid.append(card.el);
    }
    const empty = h("p", { class: "tu-empty", hidden: true, text: "Nothing matches. Try fewer letters or another emirate." });
    const root = h("div", { class: "tu" }, top, list, empty);
    st.root = root; st.groups = groups; st.empty = empty; st.status = status; st.chips = chips; st.field = field; st.info = info;
    element.replaceChildren(root);

    // ----- events -----
    chips.addEventListener("click", ev => { const b = ev.target.closest(".tu-chip"); if (b) { st.emirate = b.dataset.em; apply(); state(); } });
    field.addEventListener("input", () => { st.text = norm(field.value); apply(); });
    if (typeSel) typeSel.addEventListener("change", () => { st.type = typeSel.value; apply(); });
    sortSel.addEventListener("change", () => { st.sort = sortSel.value; order(); });
    root.addEventListener("click", ev => {
      const b = ev.target.closest("[data-act]");
      if (!b || !root.contains(b)) return;
      const id = b.dataset.uni, act = b.dataset.act;
      if (act === "toggle") toggle(id);
      else if (act === "campus") call("onCampus", id);
      else if (act === "map") call("onMap", id);
      else if (act === "try") call("onTry", b.dataset.try);
      else if (act === "more") { const c = st.cards.get(id); if (c) moreRows(c, b); }
    });

    const start = opts.start || {};
    if (start.emirate && (start.emirate === "All" || emList.includes(start.emirate))) st.emirate = start.emirate;
    LATE.push(() => { const T = window.TryColleges; if (headCount && T) headCount.textContent = headText(all.reduce((a, u) => a + (u.colleges || []).filter(c => !T.isGroup(c)).length, 0)); });
    needColleges();
    order();
    apply();
    if (start.uni && st.cards.has(start.uni)) open(start.uni, { focus: false, scroll: false, quiet: true });
  }

  function makeCard(u, inf, uid) {
    const bodyId = `${uid}-${u.id}-body`;
    const place = u.city && u.city !== u.emirate ? `${u.city}, ${u.emirate}` : (u.city || u.emirate || "");
    const toggleBtn = h("button", { type: "button", class: "tu-toggle", "data-act": "toggle", "data-uni": u.id, "aria-expanded": "false", "aria-controls": bodyId },
      h("span", { class: "tu-name", text: u.name }),
      h("span", { class: "tu-chev", "aria-hidden": "true" }));
    const meta = h("p", { class: "tu-meta" },
      h("span", { text: place }), h("span", { class: "tu-sep", "aria-hidden": "true", text: "/" }), h("span", { text: TYPE[u.type] || "University" }));
    const counts = h("p", { class: "tu-counts" });
    const fillCounts = () => {
      const T = window.TryColleges, S = T ? T.summary(u) : null, kids = [];
      if (!S || S.entries > 1 || S.split) { const n = S ? S.entries : inf.cols, unit = S && !S.split ? "program group" : "college"; kids.push(h("span", { class: "tu-big", text: String(n) }), h("span", { text: ` ${n === 1 ? unit : unit + "s"} ` })); }
      kids.push(h("span", { class: "tu-big", text: String(inf.progs) }), h("span", { text: inf.progs === 1 ? " program" : " programs" }));
      counts.replaceChildren(...kids);
    };
    fillCounts(); LATE.push(fillCounts);
    let dots = null;
    if (inf.fac.length) {
      dots = h("ul", { class: "tu-dots", "aria-label": "Tryversity faculties taught here: " + inf.fac.map(f => f.name).join(", ") });
      for (const f of inf.fac) {
        const d = h("li", { class: "tu-dot", title: f.name });
        d.style.setProperty("--fc", f.color || "#93a5cc");
        dots.append(d);
      }
    }
    const acts = h("div", { class: "tu-acts" });
    if (inf.campus) {
      const lab = inf.campus.buildings ? `${plural(inf.campus.buildings, "building")}${inf.campus.sites > 1 ? `, ${inf.campus.sites} sites` : ""}` : "";
      // one or two outlines on the open map are a site, not a whole campus: the button says so
      const small = inf.campus.buildings > 0 && inf.campus.buildings < 3;
      acts.append(h("button", { type: "button", class: "tu-btn tu-btn-main", "data-act": "campus", "data-uni": u.id, "aria-label": `${small ? "See the site of" : "Fly to the campus of"} ${u.name}${lab ? ", " + lab : ""}` },
        h("span", { text: small ? "See the site" : "Fly to campus" }), lab ? h("span", { class: "tu-btn-n", text: lab }) : null));
    } else acts.append(h("span", { class: "tu-soon", text: "3D campus coming" }));
    acts.append(h("button", { type: "button", class: "tu-btn", "data-act": "map", "data-uni": u.id, "aria-label": `Show ${u.name} on the map` }, h("span", { text: "Show on map" })));
    const url = safeUrl(u.url);
    if (url) acts.append(h("a", { class: "tu-link", href: url, target: "_blank", rel: "noopener noreferrer", "aria-label": `Official site of ${u.name} (opens a new tab)`, text: "Official site" }));
    const body = h("div", { class: "tu-body", id: bodyId, hidden: true });
    const el = h("article", { class: "tu-card", "data-uni": u.id, "data-em": u.emirate },
      h("h4", { class: "tu-h" }, toggleBtn), meta, counts, dots, acts, body);
    const i = EMIRATES.indexOf(u.emirate);
    el.style.setProperty("--ac", ACCENT[i >= 0 ? i : 0]);
    return { u, inf, el, btn: toggleBtn, body, drawn: false };
  }

  function progRow(p, u) {
    const bits = [];
    if (Number.isFinite(p.years)) bits.push(plural(p.years, "year"));
    if (Number.isFinite(p.credits)) bits.push(`${p.credits} credits`);
    const li = h("li", { class: "tu-prog" + (p.tryId ? " has-try" : "") },
      h("div", { class: "tu-prog-t" }, h("span", { class: "tu-prog-n", text: p.name }),
        bits.length || (p.tryId && p.exact === false) ? h("span", { class: "tu-prog-m" },
          bits.length ? h("span", { text: bits.join(", ") }) : null,
          p.tryId && p.exact === false ? h("span", { class: "tu-near", text: "closest major here" }) : null) : null));
    const a = h("div", { class: "tu-prog-a" });
    const url = safeUrl(p.url);
    if (url) a.append(h("a", { class: "tu-link tu-link-s", href: url, target: "_blank", rel: "noopener noreferrer", "aria-label": `Official page: ${p.name} (opens a new tab)`, text: "Official page" }));
    if (p.tryId) a.append(h("button", { type: "button", class: "tu-btn tu-btn-try", "data-act": "try", "data-uni": u.id, "data-try": p.tryId, "aria-label": `Try this major: ${p.name}` }, h("span", { text: "Try this major" })));
    li.append(a);
    return li;
  }

  function drawBody(c) {
    if (c.drawn) return;
    c.drawn = true;
    const u = c.u, frag = document.createDocumentFragment();
    const T = window.TryColleges, SS = T ? T.summary(u) : null;
    const sm = (u.colleges || []).length ? (SS ? `${SS.text}.${SS.split ? " Every college is listed below." : ""}` : `${plural(u.colleges.length, "college")}, ${plural(u.colleges.reduce((n, k) => n + (k.programs || []).length, 0), "program")}. Every college is listed below.`) : "";
    if (sm) frag.append(h("p", { class: "tu-sumline", text: sm }));
    for (const col of u.colleges || []) {
      const progs = col.programs || [];
      const ul = h("ul", { class: "tu-progs" });
      progs.slice(0, FOLD).forEach(p => ul.append(progRow(p, u)));
      const box = h("section", { class: "tu-col" }, h("h5", { class: "tu-col-h" }, h("span", { text: T ? T.display(col).name : col.name }), h("span", { class: "tu-col-n", text: plural(progs.length, "program") })), ul);
      if (progs.length > FOLD) {
        const more = h("button", { type: "button", class: "tu-more", "data-act": "more", "data-uni": u.id, "aria-label": `Show all ${progs.length} programs of ${col.name}`, text: `Show all ${progs.length}` });
        more._rest = { ul, progs, u };
        box.append(more);
      }
      frag.append(box);
    }
    if (!(u.colleges || []).length) frag.append(h("p", { class: "tu-soon", text: "No programs listed yet." }));
    c.body.replaceChildren(frag);
  }
  function moreRows(c, btn) {
    const r = btn._rest;
    if (!r) return;
    const rows = r.progs.slice(FOLD).map(p => progRow(p, r.u));
    r.ul.append(...rows);
    const first = rows[0];
    btn.remove();
    const f = first && (first.querySelector("button, a"));
    if (f) f.focus();
  }

  function toggle(id, force) {
    const st = S; if (!st) return;
    const c = st.cards.get(id); if (!c) return;
    const want = force == null ? c.btn.getAttribute("aria-expanded") !== "true" : !!force;
    if (want) drawBody(c);
    c.btn.setAttribute("aria-expanded", String(want));
    c.body.hidden = !want;
    c.el.classList.toggle("is-open", want);
    if (want) st.open.add(id); else st.open.delete(id);
    st.call("onState", { emirate: st.emirate, uni: want ? id : null });
  }

  function state() { if (S) S.call("onState", { emirate: S.emirate, uni: [...S.open].pop() || null }); }

  function order() {
    const st = S; if (!st) return;
    const by = st.sort === "progs" ? (a, b) => st.info.get(b.u.id).progs - st.info.get(a.u.id).progs || a.u.name.localeCompare(b.u.name) : (a, b) => a.u.name.localeCompare(b.u.name);
    for (const [e, g] of st.groups) g.grid.append(...[...st.cards.values()].filter(c => c.u.emirate === e).sort(by).map(c => c.el));
  }

  function apply() {
    const st = S; if (!st) return;
    for (const b of st.chips.children) b.setAttribute("aria-pressed", String(b.dataset.em === st.emirate));
    const qs = st.text ? st.text.split(" ") : [];
    let shown = 0;
    const per = new Map();
    for (const c of st.cards.values()) {
      const u = c.u, inf = st.info.get(u.id);
      const ok = (st.emirate === "All" || u.emirate === st.emirate) && (st.type === "all" || u.type === st.type) && qs.every(q => inf.hay.includes(q));
      c.el.hidden = !ok;
      if (ok) { shown++; per.set(u.emirate, (per.get(u.emirate) || 0) + 1); }
    }
    for (const [e, g] of st.groups) { const n = per.get(e) || 0; g.sec.hidden = !n; g.n.textContent = String(n); }
    st.empty.hidden = shown > 0;
    st.status.textContent = `${plural(shown, "university", "universities")} shown`;
  }

  function open(uniId, o) {
    const st = S; if (!st) return false;
    const c = st.cards.get(uniId); if (!c) return false;
    o = o || {};
    if (c.el.hidden) { st.emirate = "All"; st.type = "all"; st.text = ""; st.field.value = ""; const ts = st.root.querySelector(`select[id$="-type"]`); if (ts) ts.value = "all"; apply(); }
    if (c.btn.getAttribute("aria-expanded") !== "true") toggle(uniId, true);
    else if (!o.quiet) state();
    if (o.scroll !== false) c.el.scrollIntoView({ block: "start", behavior: "auto" });
    if (o.focus !== false) c.btn.focus({ preventScroll: true });
    return true;
  }

  function unmount() {
    if (!S) return;
    if (S.root && S.root.parentNode) S.root.remove();
    S = null;
  }

  window.TryUnis = { version: VERSION, mount, unmount, open: id => open(id), search };
})();
