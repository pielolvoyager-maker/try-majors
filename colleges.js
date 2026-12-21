/* Tryversity: colleges everywhere (v9).
   One small helper used by the UAE map panel, the 3D campus and the Universities page.
   - summary(u):      how many colleges and programs a university has, from the data file only
   - list(u, opts):   a compact list of ALL its colleges (name, program count); tap one to see its programs
   - pinIndex(...):   which college a building belongs to, ONLY when the building's open-map name plainly says so
   Nothing here makes a claim the data file does not make. */
(function () {
  "use strict";
  if (window.TryColleges) return;

  const plural = (n, a, b) => `${n} ${n === 1 ? a : (b || a + "s")}`;
  const noDash = s => String(s == null ? "" : s).replace(/[\u2013\u2014]/g, "-");

  // ---- the building-to-college rule -------------------------------------------------------------------------------
  // Normalise both names (case, punctuation, "&" and "and", "College of", "Faculty of", "School of", plain plurals), drop the
  // university's own name, and require the two sets of distinctive words to be the same. Anything less pins nothing.
  const GENERIC = new Set("of the and for in at a an college colleges faculty faculties school schools department departments institute building buildings block blocks centre center campus subject area programs programmes program programme university universities".split(" "));
  const stem = w => (w.length > 4 && w.endsWith("ies") ? w.slice(0, -3) + "y" : w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);
  function words(s) {
    return String(s || "").toLowerCase().normalize("NFKD").replace(/&/g, " and ").replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean).map(stem).filter(w => !GENERIC.has(w));
  }
  function ownWords(u) { return new Set(u ? words(`${u.name || ""} ${u.short || ""}`) : []); }
  function key(s, own) { return [...new Set(words(s).filter(w => !own.has(w)))].sort(); }
  function same(a, b) { return a.length > 0 && a.length === b.length && a.every((w, i) => w === b[i]); }

  function match(buildingName, collegeName, u) {
    if (!buildingName || !collegeName) return false;
    const own = ownWords(u);
    return same(key(buildingName, own), key(collegeName, own));
  }
  // the one college a building belongs to, or -1 (no match, or two colleges would match: then it is not pinned)
  function pinIndex(buildingName, colleges, u) {
    if (!buildingName || !colleges || !colleges.length) return -1;
    const own = ownWords(u), bk = key(buildingName, own);
    if (!bk.length) return -1;
    let hit = -1;
    for (let i = 0; i < colleges.length; i++) if (!isGroup(colleges[i]) && same(bk, key(colleges[i].name, own))) { if (hit >= 0) return -1; hit = i; }
    return hit;
  }
  // for a loaded campus layout: { collegeIndex: [building names] }
  function pinsFor(u, layout) {
    const out = {}, cs = (u && u.colleges) || [];
    for (const b of (layout && layout.buildings) || []) {
      const ci = pinIndex(b && b.n, cs, u);
      if (ci >= 0) (out[ci] = out[ci] || []).push(noDash(b.n));
    }
    return out;
  }

  // ---- placeholder groupings -------------------------------------------------------------------------------------
  // Some universities are listed in our data without a college structure ("Bachelor programs (no colleges; one institution)",
  // "Business (subject area)"). Those are groups of programs, not colleges, and the screen must not call them colleges.
  const GROUP_RE = /no colleges|no faculties|not shown|subject area|school grouping|listed by subject/i, GROUP_END = /(^|\s)(programs?|programmes?|courses)$/i;
  function isGroup(c) { const n = String((c && c.name) || ""); return GROUP_RE.test(n) || GROUP_END.test(n.replace(/\s*\([^)]*\)\s*$/, "")); }
  // a clean name for the screen: no raw brackets. The note in brackets (if it is a real note) becomes a small caption.
  function display(c) {
    const raw = noDash(c && c.name), m = raw.match(/^(.*?)\s*\(([^)]*)\)\s*$/), base = m ? m[1] : raw, inner = m ? m[2] : "";
    if (isGroup(c)) return { name: /subject area/i.test(inner) && base ? base : "All programs", note: "", group: true };
    const note = inner ? inner.charAt(0).toUpperCase() + inner.slice(1) : "";
    return { name: base || raw, note, group: false };
  }

  // ---- counts -----------------------------------------------------------------------------------------------------
  // split: the data has real colleges. Otherwise the entries are program groups (one group = no split at all).
  function summary(u) {
    const cs = (u && u.colleges) || [];
    const programs = cs.reduce((a, c) => a + ((c.programs || []).length), 0);
    const split = cs.some(c => !isGroup(c)), n = cs.length;
    const lead = split ? plural(n, "college") : n > 1 ? plural(n, "program group") : "";
    const text = split ? `${lead}, ${plural(programs, "program")}` : n > 1 ? `${lead}, ${plural(programs, "program")}` : `${plural(programs, "program")}, not split into colleges in our data`;
    return { entries: n, colleges: split ? n : 0, split, lead, programs, text };
  }

  // ---- the list ---------------------------------------------------------------------------------------------------
  function h(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const k in attrs || {}) { if (k === "text") n.textContent = attrs[k]; else if (k === "onclick") n.addEventListener("click", attrs[k]); else if (attrs[k] != null) n.setAttribute(k, attrs[k]); }
    for (const c of kids) if (c != null) n.append(c);
    return n;
  }
  let seq = 0;
  /* opts: progRow(college, program) -> <li> (the host's own program row, with all its actions)
           pins: { collegeIndex: [names] } or null     onShow(collegeIndex)     campus: "built" | "none" | null  */
  function list(u, opts) {
    const o = opts || {}, cs = (u && u.colleges) || [], S = summary(u), uid = "tc" + (++seq);
    const root = h("section", { class: "tc", "aria-label": `Colleges of ${noDash(u.name)}` });
    const unit = S.split ? "college" : "program group";
    root.append(h("p", { class: "tc-sum" }, ...(S.entries > 1 || S.split ? [h("b", { text: String(S.entries) }), ` ${S.entries === 1 ? unit : unit + "s"}, `] : []), h("b", { text: String(S.programs) }), ` ${S.programs === 1 ? "program" : "programs"}`));
    if (!S.split && S.entries === 1) root.append(h("p", { class: "tc-note", text: "Our data does not split this university into colleges." }));
    if (o.campus === "none") root.append(h("p", { class: "tc-camp", text: "3D campus not built yet. The list below is complete." }));
    if (!cs.length) { root.append(h("p", { class: "tc-none", text: "No college list in our data for this university yet." })); return root; }
    const ul = h("ul", { class: "tc-list" });
    cs.forEach((c, ci) => {
      const D = display(c), progs = c.programs || [], id = `${uid}-${ci}`, pinned = o.pins && o.pins[ci] && o.pins[ci].length;
      const li = h("li", { class: "tc-row" });
      const btn = h("button", { type: "button", class: "tc-head", "aria-expanded": "false", "aria-controls": id },
        h("span", { class: "tc-name", text: D.name }),
        h("span", { class: "tc-n", text: plural(progs.length, "program") }),
        pinned ? h("span", { class: "tc-pin", text: "On campus" }) : null,
        h("span", { class: "tc-chev", "aria-hidden": "true" }));
      const body = h("div", { class: "tc-body", id, hidden: "" });
      let filled = false;
      const fill = () => {
        if (filled) return; filled = true;
        if (D.note) body.append(h("p", { class: "tc-where tc-soft", text: D.note }));
        if (o.pins && !D.group) {
          if (pinned) body.append(h("div", { class: "tc-where" }, h("span", { text: o.pins[ci].length === 1 ? `Building on the open map: ${o.pins[ci][0]}` : `${o.pins[ci].length} buildings on the open map` }), o.onShow ? h("button", { type: "button", class: "tc-show", text: "Show on campus", onclick: () => o.onShow(ci) }) : null));
          else body.append(h("p", { class: "tc-where tc-soft", text: "Building not confirmed on the open map" }));
        }
        const pl = h("ul", { class: "tc-progs" });
        for (const p of progs) pl.append(o.progRow ? o.progRow(c, p) : h("li", { class: "tc-prog", text: noDash(p.name) }));
        body.append(pl);
      };
      const toggle = open => { btn.setAttribute("aria-expanded", open ? "true" : "false"); body.hidden = !open; li.classList.toggle("tc-open", open); if (open) fill(); };
      btn.addEventListener("click", () => toggle(btn.getAttribute("aria-expanded") !== "true"));
      li.append(btn, body);
      if (cs.length === 1) toggle(true);
      ul.append(li);
    });
    root.append(ul);
    return root;
  }

  // the stylesheet comes with the script, only when a student first opens a list
  function css() {
    if (document.querySelector("link[data-tc-css]")) return;
    const here = (document.currentScript && document.currentScript.src) || "";
    const l = document.createElement("link"); l.rel = "stylesheet"; l.dataset.tcCss = "1";
    l.href = here ? new URL("colleges.css?v=10", here).href : "colleges.css?v=10";
    document.head.appendChild(l);
  }
  css();

  window.TryColleges = { version: 2, summary, list, display, isGroup, match, pinIndex, pinsFor, words };
})();
