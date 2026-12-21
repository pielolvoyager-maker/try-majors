/* Tryversity v7 navigation: the top bar, the phone tab bar, breadcrumbs, Mission control counts, the Universities view,
   one search for majors, faculties, universities and programs, the Look choice and the address (#home #map #majors
   #universities #fit). It talks to app.js only through window.TryApp and the "trynav" event. Nothing is stored:
   the Look choice lives in memory only. No timer runs forever: every wait below ends by itself. */
(function () {
  "use strict";
  const A = window.TryApp; if (!A) return;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const PLACES = { home: "#home", map: "#map", majors: "#majors", unis: "#universities", fit: "#fit" };
  const FROM_HASH = { "#home": "home", "#map": "map", "#majors": "majors", "#universities": "unis", "#fit": "fit", "#room": "room" };
  const N = { place: "home", uni: { emirate: null, uni: null }, mounted: false, files: null };
  const safe = fn => { try { return fn(); } catch (e) { console.warn("Tryversity nav:", e); return null; } };
  const el = (tag, attrs, ...kids) => { const e = document.createElement(tag); for (const k in attrs || {}) { const v = attrs[k]; if (v == null || v === false) continue; if (k === "class") e.className = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? "" : v); } for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : String(c)); return e; };
  const phone = matchMedia("(max-width: 899.98px)");
  root.classList.add("tn-on");

  /* ---------- files on demand (same folder as this page; never another host) ---------- */
  const base = (() => { const s = document.currentScript && document.currentScript.src; return s ? new URL(".", s).href : new URL(".", location.href).href; })();
  const loaded = {};
  function script(src, attrs) {
    if (loaded[src]) return loaded[src];
    return (loaded[src] = new Promise(res => { const s = document.createElement("script"); s.src = src; s.async = true; for (const k in attrs || {}) s.setAttribute(k, attrs[k]); s.onload = () => res(true); s.onerror = () => res(false); document.body.append(s); }));
  }
  function css(href) { if (loaded[href]) return; loaded[href] = true; const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; document.head.append(l); }
  // the universities data the way the map gets it (app.js loads uae/data.js from #uaeFiles), plus the small campus index, never the 3D map code
  function wait(test, ms) { return new Promise(res => { if (test()) return res(true); const t0 = Date.now(); const iv = setInterval(() => { if (test()) { clearInterval(iv); res(true); } else if (Date.now() - t0 > ms) { clearInterval(iv); res(false); } }, 150); }); }
  function uniData() {
    if (N.dataP) return N.dataP;
    return (N.dataP = (async () => {
      safe(() => A.data());
      let ok = await wait(() => !!window.TRY_UAE, 1500);
      if (!ok) { const u = safe(() => A.dataUrl()); if (u) await script(u); ok = !!window.TRY_UAE; }
      if (!ok) ok = await wait(() => !!window.TRY_UAE, 8000);
      if (window.TRY_UAE_CAMPUS_INDEX === undefined && !document.querySelector("script[data-ucv-index]")) { const u = safe(() => A.dataUrl()); if (u) await script(new URL("campus-index.js?v=10", u).href, { "data-ucv-index": "1" }); }
      return ok;
    })());
  }
  function unisCode() {
    if (window.TryUnis) return Promise.resolve(true);
    css(base + "unis.css?v=10");
    return script(base + "unis.js?v=10").then(() => !!window.TryUnis);
  }

  /* ---------- the Look (Space or Day), memory only ---------- */
  function lookSet(v, quiet) {
    v = v === "light" ? "light" : "dark";
    const was = root.dataset.theme; root.dataset.theme = v;
    $$("#lookCtl [data-look]").forEach(b => { const on = b.dataset.look === v; b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; });
    if (!quiet && was !== v) { dispatchEvent(new CustomEvent("trylook", { detail: { look: v } })); if (N.mounted && window.TryUnis) remountUnis(); }
  }
  const lc = $("#lookCtl");
  if (lc) {
    lc.addEventListener("click", e => { const b = e.target.closest("[data-look]"); if (b) lookSet(b.dataset.look); });
    lc.addEventListener("keydown", e => { if (!/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return; e.preventDefault(); const bs = $$("[data-look]", lc), i = bs.findIndex(b => b.getAttribute("aria-checked") === "true"), n = bs[(i + (/Right|Down/.test(e.key) ? 1 : bs.length - 1)) % bs.length]; lookSet(n.dataset.look); n.focus(); });
  }
  lookSet(root.dataset.theme || "dark", true);

  /* ---------- places ---------- */
  function scrollToMap() { const h = $("#hero"); if (h) h.scrollIntoView({ block: "start", behavior: "auto" }); }
  function go(place, o = {}) {
    if (place === "dalil") { safe(() => A.dalil()); return; }
    if (place === "fit") {
      if (!safe(() => A.profile())) { safe(() => A.toast("Try one major first. Your fit shows here after that.")); if (!o.push && o.fromHash) go("majors", { replace: true }); return; }
      N.place = "fit"; mark(); hash("fit", o); return;
    }
    if (place === "unis") { N.place = "unis"; if (A.state().view !== "unis") A.show("unis"); else onShow(); hash("unis", o); mark(); return; }
    if (place === "room") place = "home";
    N.place = place;
    const st = A.state();
    if (place === "map") { safe(() => A.mapTo({})); if (st.view !== "home") safe(() => A.show("home")); requestAnimationFrame(scrollToMap); }
    else if (place === "majors") { if (st.view !== "home") A.show("home"); if (A.state().mode !== "list") A.setView("list"); requestAnimationFrame(scrollToMap); }
    else { if (st.view !== "home") A.show("home"); else scrollTo(0, 0); }
    hash(place, o); mark();
  }
  function hash(place, o) {
    const hs = PLACES[place]; if (!hs || o.fromHash) return;
    if (location.hash === hs) return;
    try { if (o.replace) history.replaceState(null, "", hs); else history.pushState(null, "", hs); } catch (_) { /* file: pages */ }
  }
  // which place is current, from the view the app shows and the home's mode
  function current() {
    const st = A.state();
    if (st.view === "room") return "majors";
    if (st.view === "profile") return "fit";
    if (st.view === "unis") return "unis";
    if (N.place === "map" || N.place === "majors") return N.place;
    return "home";
  }
  function mark() {
    const cur = current();
    root.dataset.tnPlace = cur; // CSS reads it: the map place owns the screen, Mission control shows its own title
    $$("[data-place]").forEach(a => { if (a.closest(".tn-mc")) return; if (a.dataset.place === cur) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    crumbs();
  }
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-place]"); if (!a || e.defaultPrevented) return;
    if (a.tagName === "A" && (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1)) return;
    e.preventDefault(); closeRes(); go(a.dataset.place);
  });

  /* ---------- the app tells us what it shows ---------- */
  let lastView = null;
  addEventListener("trynav", e => {
    const why = e.detail && e.detail.why, st = A.state();
    if (why === "show") {
      if (st.view !== "unis" && N.mounted) unmountUnis();
      if (st.view === "unis") onShow();
      if (st.view === "room" && lastView !== "room") { try { history.pushState(null, "", "#room"); } catch (_) { /* file: */ } }
      else if (st.view === "home" && N.place !== "map" && N.place !== "majors" && (location.hash === "#room" || location.hash === "#fit" || location.hash === "#universities")) { N.place = "home"; try { history.replaceState(null, "", "#home"); } catch (_) { /* file: */ } }
      else if (st.view === "profile") N.place = "fit";
      lastView = st.view;
    }
    if (why === "view" && st.view === "home" && N.place !== "home") N.place = st.mode === "uae" ? "map" : "majors";
    if (why === "fac" && st.view === "home" && N.place === "home") N.place = st.mode === "uae" ? "map" : "majors";
    mark();
  });
  // the map says nothing when it flies, so the crumbs read it once after a click or a key inside it, then stop
  let mapT = 0;
  const mapLater = () => { clearTimeout(mapT); mapT = setTimeout(() => { crumbs(); mapT = setTimeout(crumbs, 1600); }, 900); };
  for (const t of ["pointerup", "keyup"]) document.addEventListener(t, e => { if (e.target.closest && e.target.closest("#cuae")) mapLater(); }, true);

  /* ---------- breadcrumbs ---------- */
  function mapStat() { try { const s = window.TryUAE && window.TryUAE.mounted && window.TryUAE.mounted() ? window.TryUAE.stats() : null; return s || null; } catch (_) { return null; } }
  function uniName(id) { const D = window.TRY_UAE, u = D && (D.unis || []).find(x => x.id === id); return u ? (u.short && u.name.length > 34 ? u.short : u.name) : id; }
  function crumbs() {
    const ol = $("#tnCrumbs ol"); if (!ol) return;
    const st = A.state(), cur = current(), list = [{ t: "Mission control", go: () => go("home") }];
    const facs = safe(() => A.faculties()) || [], fac = id => facs.find(f => f.id === id);
    if (cur === "map" && st.view === "home") {
      list.push({ t: "UAE map", go: () => { safe(() => A.mapTo({ home: true })); mapLater(); } });
      const s = mapStat();
      if (s && s.emirate) list.push({ t: s.emirate, go: () => { safe(() => A.mapTo({ emirate: s.emirate })); mapLater(); } });
      if (s && s.mode === "uni" && s.uni) list.push({ t: uniName(s.uni), go: () => { safe(() => A.mapTo({ uni: s.uni })); mapLater(); } });
    } else if (cur === "majors") {
      list.push({ t: "Majors", go: () => { if (st.view === "home" && st.fac) A.closeFac(); go("majors"); } });
      const fid = st.view === "room" ? st.room && st.room.faculty : st.fac, f = fac(fid);
      if (f) list.push({ t: f.name, go: () => { go("majors"); A.openFac(f.id); } });
      if (st.view === "room" && st.room) list.push({ t: st.room.name, go: () => {} });
    } else if (cur === "unis") {
      list.push({ t: "Universities", go: () => { if (window.TryUnis && N.mounted) remountUnis({}); } });
      if (N.uni.emirate) list.push({ t: N.uni.emirate, go: () => { if (N.mounted) remountUnis({ emirate: N.uni.emirate }); } });
      if (N.uni.uni) list.push({ t: uniName(N.uni.uni), go: () => safe(() => window.TryUnis.open(N.uni.uni)) });
    } else if (cur === "fit") list.push({ t: "My fit", go: () => {} });
    const last = list.length - 1;
    const kids = list.map((c, i) => el("li", { class: i === last - 1 ? "tn-keep tn-k1" : i === last ? "tn-keep" : null }, i === last ? el("span", { class: "tn-cur", "aria-current": "location" }, c.t) : el("button", { type: "button", onclick: () => safe(c.go) }, c.t)));
    if (last > 0) kids.unshift(el("li", { class: "tn-back" }, el("button", { type: "button", "aria-label": "Back to " + list[last - 1].t, onclick: () => safe(list[last - 1].go) }, el("span", { "aria-hidden": "true" }, "‹"))));
    ol.replaceChildren(...kids);
    $("#tnCrumbs").classList.toggle("tn-deep", list.length > 2); $("#tnCrumbs").classList.toggle("tn-one", list.length < 2);
  }

  /* ---------- Mission control: counted from the data, never typed ---------- */
  const fmt = n => Number(n).toLocaleString("en-US");
  function counts() {
    const put = (k, v) => { const b = $(`[data-count="${k}"]`); if (b) b.textContent = v == null ? "–" : fmt(v); };
    const majors = safe(() => A.majors().length); put("majors", majors || null);
    const D = window.TRY_UAE;
    if (D && Array.isArray(D.unis)) { let p = 0; for (const u of D.unis) for (const c of u.colleges || []) p += (c.programs || []).length; put("unis", D.unis.length); put("programs", p); }
    else { put("unis", null); put("programs", null); }
    const T = window.TryFacts, c = T && typeof T.coverage === "function" && window.TRY_UAE_FACTS ? safe(() => T.coverage()) : null;
    put("facts", c && c.programsWithFacts ? c.programsWithFacts : null);
    return !!(D && c && c.programsWithFacts);
  }
  counts();
  { let n = 0; const iv = setInterval(() => { if (counts() || ++n > 120) clearInterval(iv); }, 500); } // stops when the facts are counted, or after a minute

  /* ---------- Universities view (drawn by unis.js) ---------- */
  // which university and program a "Try this major" button belongs to (the contract passes only the major), read before unis.js acts
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("#unisMount [data-act=\"try\"]"); if (!b) return; const m = /^Try this major: (.+)$/.exec(b.getAttribute("aria-label") || ""); N.tryCtx = { tryId: b.dataset.try, uni: b.dataset.uni || null, prog: m ? m[1] : null }; }, true);
  function hostOpts(start) {
    return {
      data: window.TRY_UAE, campusIndex: window.TRY_UAE_CAMPUS_INDEX || null,
      facultyOf: id => safe(() => A.facultyOf(id)),
      onCampus: id => safe(() => A.openCampus(id)),
      onTry: id => { const c = N.tryCtx; N.tryCtx = null; safe(() => (c && c.tryId === id && A.tryAt ? A.tryAt(id, c.uni, c.prog) : A.tryMajor(id))); },
      onMap: id => { N.place = "map"; safe(() => A.mapTo({ uni: id })); requestAnimationFrame(scrollToMap); hash("map", {}); mark(); mapLater(); },
      onState: s => { N.uni = { emirate: (s && s.emirate && !/^all$/i.test(s.emirate) && s.emirate) || null, uni: (s && s.uni) || null }; crumbs(); },
      start: start || undefined,
    };
  }
  async function onShow() {
    const box = $("#unisMount"); if (!box) return;
    if (N.mounted) return;
    const tok = (N.tok = (N.tok || 0) + 1);
    const [ok, code] = await Promise.all([uniData(), unisCode()]);
    if (tok !== N.tok || A.state().view !== "unis" || N.mounted) return;
    if (!ok) { box.replaceChildren(el("p", { class: "tn-wait small mute", role: "status" }, "The universities data could not load here. Please refresh.")); return; }
    if (!code) { box.replaceChildren(el("p", { class: "tn-wait small mute", role: "status" }, "The universities list is on its way. Everything else works meanwhile.")); return; }
    box.replaceChildren();
    try { window.TryUnis.mount(box, hostOpts(N.want)); N.mounted = true; } catch (e) { console.warn("Tryversity: universities failed", e); box.replaceChildren(el("p", { class: "tn-wait small mute" }, "The universities list could not open here.")); }
    const w = N.wantUni; N.want = null; N.wantUni = null;
    if (w) safe(() => window.TryUnis.open(w));
    crumbs();
  }
  function unmountUnis() { if (!N.mounted) return; N.mounted = false; safe(() => window.TryUnis.unmount()); N.uni = { emirate: null, uni: null }; const box = $("#unisMount"); if (box) box.replaceChildren(el("p", { class: "tn-wait small mute", role: "status" }, "Loading the universities...")); }
  function remountUnis(start) { const s = start === undefined ? { emirate: N.uni.emirate, uni: N.uni.uni } : start; unmountUnis(); N.want = s; onShow(); }
  function openUni(id) {
    if (N.mounted && window.TryUnis) { safe(() => window.TryUnis.open(id)); return; }
    N.wantUni = id; go("unis");
  }

  /* ---------- search ---------- */
  const inp = $("#tnFind"), res = $("#tnRes");
  let rows = [], act = -1;
  const norm = s => String(s || "").toLowerCase();
  function fallbackUnis(q, lim) { // only while unis.js is not here: plain name, city and emirate matches
    const D = window.TRY_UAE, out = []; if (!D) return out;
    for (const u of D.unis || []) if ([u.name, u.short, u.city, u.emirate].some(s => norm(s).includes(q))) { out.push({ kind: "uni", uni: u.id, label: u.name, sub: [u.city, u.emirate].filter(Boolean).join(", ") }); if (out.length >= lim) break; }
    for (const u of D.unis || []) for (const c of u.colleges || []) for (const p of c.programs || []) if (out.length < lim * 2 && norm(p.name).includes(q)) out.push({ kind: "program", uni: u.id, label: p.name, sub: u.name, tryId: p.tryId || null });
    return out;
  }
  function search(text) {
    const q = norm(text).trim(); rows = []; act = -1;
    if (!q) return closeRes();
    const groups = [];
    const facs = safe(() => A.faculties()) || [], ms = safe(() => A.majors()) || [];
    const fn = Object.fromEntries(facs.map(f => [f.id, f]));
    const mh = ms.filter(m => norm(m.name).includes(q) || norm((fn[m.faculty] || {}).name).includes(q) || norm(m.oneLine).includes(q))
      .sort((a, b) => (norm(b.name).startsWith(q) - norm(a.name).startsWith(q)) || (norm(b.name).includes(q) - norm(a.name).includes(q))).slice(0, 6);
    if (mh.length) groups.push(["Majors", mh.map(m => ({ label: m.name, sub: (fn[m.faculty] || {}).name || "", color: (fn[m.faculty] || {}).color, run: () => { go("majors"); safe(() => A.pickMajor(m.id)); } }))]);
    const fh = facs.filter(f => norm(f.name).includes(q)).slice(0, 4);
    if (fh.length) groups.push(["Faculties", fh.map(f => ({ label: f.name, sub: `${f.n} majors`, color: f.color, run: () => { go("majors"); safe(() => A.openFac(f.id)); } }))]);
    if (window.TRY_UAE) {
      let r = null;
      if (window.TryUnis && typeof window.TryUnis.search === "function") r = safe(() => window.TryUnis.search(window.TRY_UAE, text, 12));
      if (!Array.isArray(r)) r = fallbackUnis(q, 6);
      const us = r.filter(x => x && x.kind === "uni").slice(0, 6), ps = r.filter(x => x && x.kind === "program").slice(0, 6);
      if (us.length) groups.push(["Universities", us.map(x => ({ label: x.label, sub: x.sub || "", run: () => openUni(x.uni) }))]);
      if (ps.length) groups.push(["Programs", ps.map(x => ({ label: x.label, sub: x.sub || "", run: () => openUni(x.uni) }))]);
      if (!window.TryUnis) unisCode().then(ok => { if (ok && inp.value.trim() && norm(inp.value).trim() === q) search(inp.value); });
    } else groups.push(["Universities", [{ label: "Search universities too", sub: "Loads the universities data", more: true, run: () => { inp.focus(); uniData().then(() => unisCode()).then(() => search(inp.value)); } }]]);
    draw(groups);
  }
  function draw(groups) {
    const kids = [];
    let i = 0;
    groups.forEach(([name, list], g) => {
      const hid = "tnG" + g;
      kids.push(el("div", { class: "tn-grp", role: "group", "aria-labelledby": hid }, el("p", { class: "tn-gh", id: hid, role: "presentation" }, name),
        ...list.map(r => { const k = i++; rows.push(r); return el("div", { class: "tn-opt" + (r.more ? " tn-more" : ""), role: "option", id: "tnO" + k, "aria-selected": "false", style: r.color ? `--fc:${r.color}` : null,
          onpointerdown: e => e.preventDefault(), onclick: () => pick(k) }, r.color ? el("span", { class: "tn-dot", "aria-hidden": "true" }) : null, el("span", { class: "tn-ol" }, el("b", {}, r.label), r.sub ? el("small", {}, r.sub) : null)); })));
    });
    if (!rows.length) kids.push(el("p", { class: "tn-none small" }, "Nothing matches that yet. Try another word."));
    res.replaceChildren(...kids); res.hidden = false; inp.setAttribute("aria-expanded", "true"); inp.removeAttribute("aria-activedescendant");
  }
  function hi(k) {
    act = k; $$(".tn-opt", res).forEach((o, j) => o.setAttribute("aria-selected", String(j === k)));
    const o = $("#tnO" + k); if (o) { inp.setAttribute("aria-activedescendant", o.id); o.scrollIntoView({ block: "nearest" }); }
  }
  function pick(k) { const r = rows[k]; if (!r) return; if (!r.more) { closeRes(); inp.value = ""; inp.blur(); } safe(r.run); }
  function closeRes() { if (!res) return; res.hidden = true; inp.setAttribute("aria-expanded", "false"); inp.removeAttribute("aria-activedescendant"); act = -1; }
  if (inp && res) {
    inp.addEventListener("input", () => search(inp.value));
    // Dalil's panel sits over the results list: the top search closes it first
    inp.addEventListener("focus", () => { if (root.classList.contains("sc-open")) safe(() => window.TryScout && window.TryScout.close()); if (inp.value.trim()) search(inp.value); });
    inp.addEventListener("blur", () => setTimeout(() => { if (!res.contains(document.activeElement)) closeRes(); }, 120));
    inp.addEventListener("keydown", e => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (res.hidden) search(inp.value); if (!rows.length) return; hi(e.key === "ArrowDown" ? (act + 1) % rows.length : (act <= 0 ? rows.length - 1 : act - 1)); }
      else if (e.key === "Enter") { e.preventDefault(); if (rows.length) pick(act >= 0 ? act : 0); }
      else if (e.key === "Escape") { if (!res.hidden) { e.preventDefault(); e.stopPropagation(); closeRes(); } else if (inp.value) { inp.value = ""; } }
    });
  }

  /* ---------- the address ---------- */
  function fromHash(push) { const p = FROM_HASH[location.hash]; if (!p) return false; go(p, { fromHash: true }); return true; }
  addEventListener("popstate", () => safe(() => fromHash()));
  const tabs = () => root.classList.toggle("tn-tabs-on", phone.matches);
  if (phone.addEventListener) phone.addEventListener("change", tabs); tabs();
  if (FROM_HASH[location.hash] && location.hash !== "#home") safe(() => fromHash());
  // no hash written on load: a "#home" set before the page finished loading made the browser jump to section#home (107 px down)
  else if (location.hash === "#home") addEventListener("load", () => { if (N.place === "home" && scrollY < 400) scrollTo(0, 0); }, { once: true });
  lastView = A.state().view;
  mark();
  /* ---------- phone: the map panel is a sheet with three clear stops (peek, half, full) ----------
     A tap on the handle goes to the next stop; a drag snaps to the nearest one. uae3d.js only knows peek and full (class
     uae-open); this keeps that class true for "full" and adds data-sheet for the rest. It only listens, in the capture phase,
     on the handle that uae3d.js already draws; on a wide screen or a non-filling map it does nothing. */
  (function sheet() {
    const PCT = { peek: 44, half: 66, full: 86 }, LAB = { peek: "Show more of the panel", half: "Show the whole panel", full: "Show more of the map" };
    const live = g => { const r = g && g.closest(".uae"); return r && r.classList.contains("uae-fill") && r.classList.contains("uae-phone") ? r : null; };
    const stateOf = r => (r.classList.contains("uae-open") ? "full" : r.dataset.sheet === "half" ? "half" : "peek");
    function setSheet(r, g, st) {
      r.classList.toggle("uae-open", st === "full"); r.dataset.sheet = st;
      g.setAttribute("aria-expanded", String(st !== "peek")); g.setAttribute("aria-label", LAB[st]);
      // uae3d.js re-frames the camera when the root changes size: a one pixel nudge after the move asks it to
      clearTimeout(r._l9t); r._l9t = setTimeout(() => { r.style.width = "calc(100% - 1px)"; setTimeout(() => { r.style.width = ""; }, 150); }, 360);
    }
    let drag = null;
    document.addEventListener("click", ev => {
      const g = ev.target.closest && ev.target.closest(".uae-grab"); const r = live(g); if (!r) return;
      ev.stopImmediatePropagation(); ev.preventDefault();
      if (g._l9d && Date.now() - g._l9d < 450) return;
      const st = stateOf(r); setSheet(r, g, st === "peek" ? "half" : st === "half" ? "full" : "peek");
    }, true);
    document.addEventListener("pointerdown", ev => {
      const g = ev.target.closest && ev.target.closest(".uae-grab"); const r = live(g); if (!r) return;
      const p = r.querySelector(".uae-panel"); if (!p) return;
      drag = { g, r, p, y0: ev.clientY, h0: p.getBoundingClientRect().height, moved: false, id: ev.pointerId };
      try { g.setPointerCapture(ev.pointerId); } catch (_) { /* fine */ }
    }, true);
    document.addEventListener("pointermove", ev => {
      if (!drag || ev.pointerId !== drag.id) return; const dy = ev.clientY - drag.y0; if (!drag.moved && Math.abs(dy) < 8) return;
      drag.moved = true; const H = drag.r.clientHeight; drag.p.style.transition = "none"; drag.p.style.height = Math.max(H * 0.3, Math.min(H * 0.9, drag.h0 - dy)) + "px";
    }, true);
    const end = ev => {
      if (!drag || ev.pointerId !== drag.id) return; const d = drag; drag = null; if (!d.moved) return;
      const pct = d.p.getBoundingClientRect().height / d.r.clientHeight * 100; let best = "peek", gap = 1e9;
      for (const k in PCT) { const x = Math.abs(PCT[k] - pct); if (x < gap) { gap = x; best = k; } }
      d.p.style.transition = ""; d.p.style.height = ""; d.g._l9d = Date.now(); setSheet(d.r, d.g, best);
    };
    document.addEventListener("pointerup", end, true); document.addEventListener("pointercancel", end, true);
  })();
  window.TryNav = { go, openUni, state: () => ({ place: current(), uni: N.uni, mounted: N.mounted }), crumbs: () => $$("#tnCrumbs li").map(l => l.textContent.trim()).filter(t => t && t !== "‹") };
})();
