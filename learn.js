/* Tryversity v6: the learning engine (Lane M). Plain script, no modules, no build step, stores nothing.
   Station 3 becomes "Learn and try": a path of 4 short missions (from window.TRY_LEARN, written in learn/<faculty>.js)
   and then the v5 real task. app.js owns the room and hands this file a host object with the room tools.
   window.TryLearn = { has, mount, unmount, spot, taskDone, state, reset, peek, level, SKILLS } */
(() => {
"use strict";

const SKILLS = [["noticing", "Noticing"], ["numbers", "Numbers"], ["people", "People"], ["making", "Making"], ["arguing", "Arguing"], ["planning", "Planning"], ["systems", "Systems"], ["words", "Words"]];
const SKILL_NAME = Object.fromEntries(SKILLS);
const LEVELS = [[0, "Curious"], [80, "Explorer"], [200, "Apprentice"], [380, "Trainee"], [620, "Junior pro"], [920, "First-year star"], [1300, "Campus legend"]];
const XP = { guess: 5, guessRight: 5, idea: 2, recall: 5, first: 25, rescued: 12, stretch: 15, task: 30 };
const TYPES = ["pick", "multi", "order", "match", "sort", "estimate", "calc", "spot", "fill", "decide", "scene"];
const RIGHT = ["Spot on.", "Nailed it.", "Exactly right.", "Sharp thinking.", "That is it."];
const NEAR = ["Not quite yet.", "Close. Here is the catch.", "Good try. One thing to fix."];
const STEP_NAMES = { recall: "Recall", predict: "Guess", ideas: "Ideas", play: "Try it", next: "Level up", pro: "Real job" };
const TYPE_HELP = {
  pick: "Tap one, then Check.", multi: "Tap all that fit, then Check.", order: "Move the steps into order.",
  match: "Tap a left card, then its partner.", sort: "Put each card in a group.", estimate: "Slide, then Check.",
  calc: "Type the number, then Check.", spot: "Tap what is wrong, then Check.", fill: "Pick a word for each gap.",
  decide: "Each choice has a result.", scene: "Tap the right thing, then Check.",
};

/* ----- state for the whole session (memory only; reset() clears it) ----- */
const G = { xp: 0, streak: 0, best: 0, skills: {}, done: {}, res: [], lastRecall: null, taskDone: {} };
let H = null;   // the host from app.js
let C = null;   // the open path: { el, id, name, data, mi, step, ... }
const has = id => { const e = window.TRY_LEARN && window.TRY_LEARN[id]; return !!(e && e.v === 1 && Array.isArray(e.missions) && e.missions.length === 4 && e.missions.every(ok4)); };
const ok4 = M => M && M.predict && Array.isArray(M.ideas) && M.ideas.length === 3 && M.play && TYPES.includes(M.play.type) && M.stretch && TYPES.includes(M.stretch.type) && M.rescue && M.rescue.play && TYPES.includes(M.rescue.play.type) && M.recall;

/* ----- tiny DOM helpers ----- */
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v; else if (k === "text") el.textContent = v; else if (k.startsWith("on")) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v === true ? "" : String(v));
  }
  for (const k of kids.flat(9)) if (k != null && k !== false) el.append(k.nodeType ? k : document.createTextNode(String(k)));
  return el;
}
function svgEl(markup, cls) { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false"); if (cls) s.setAttribute("class", cls); s.innerHTML = markup; return s; }
const ICON = {
  flame: '<path d="M12 2.5c.6 3.2 4.8 5.6 4.8 10.4A4.8 4.8 0 0 1 12 17.8a4.8 4.8 0 0 1-4.8-4.9c0-2.1 1-3.5 2.1-4.6.2 1.6 1 2.6 2 3 0-3.4-.4-5.8.7-8.8z"/><path class="in" d="M12 21.5a3 3 0 0 1-3-3c0-1.6 1.2-2.4 1.9-3.6.4 1 1 1.4 1.6 1.6.2-.9.4-1.8.4-2.8 1.3 1.1 2.1 2.6 2.1 4.8a3 3 0 0 1-3 3z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', lock: '<rect x="5.5" y="10.5" width="13" height="10" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  star: '<path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6-4.4-4.1 6-.8z"/>', bolt: '<path d="M13.5 2.5 5 13.5h6l-1 8 8.5-11h-6z"/>',
  up: '<path d="M6 14l6-6 6 6"/>', down: '<path d="M6 10l6 6 6-6"/>', brief: '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M9 7.5V5.5h6v2M3.5 12.5h17"/>',
  bulb: '<path d="M9 17.5h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>', flag: '<path d="M5.5 21V3.5M5.5 4h11l-2.5 4 2.5 4h-11"/>',
};
const ico = (k, cls = "ln-ic") => svgEl(ICON[k] || ICON.star, cls);

/* ----- v7: "why" in one sentence, the rest behind "more" ----- */
function splitWhy(text) {
  const s = String(text || "").trim(), re = /[.!?](?=\s+[A-Z0-9"'(])/g; let m;
  while ((m = re.exec(s))) { const head = s.slice(0, m.index + 1); if (head.split(/\s+/).length >= 3) return [head, s.slice(m.index + 1).trim()]; }
  return [s, ""];
}
// a reveal that opens by repeating the right option ("12 to 20. A rate above...") starts at its second sentence; the option is marked anyway
function dropEcho(text, answer) {
  const norm = t => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(), [a, b] = splitWhy(text);
  return b && norm(a) === norm(answer) ? b : text;
}
function whyBox(text, lead) {
  const [a, b] = splitWhy(text);
  const p = h("p", { class: "ln-why" }, lead ? h("b", {}, lead) : null, a);
  if (!b) return p;
  const rest = h("span", { class: "ln-rest", hidden: true }, " " + b);
  const more = h("button", { type: "button", class: "ln-more", "aria-expanded": "false", onclick: () => { rest.hidden = false; more.remove(); } }, "more");
  p.append(rest, " ", more);
  return p;
}

/* ----- v7: the optional viz on a mission (M.viz, predict.viz, ideas[j].viz). Schema in dev/check-learn.mjs. Site tokens only. ----- */
const pct = (v, lo, hi) => Math.max(0, Math.min(100, ((v - lo) / (hi - lo)) * 100));
const VIZ = {
  range(V) { // a scale with the right band and an optional pin
    const L = pct(V.lo, V.min, V.max), R = pct(V.hi, V.min, V.max), u = V.unit || "";
    const ticks = [];
    if (L > 9) ticks.push([0, fmtNum(V.min)]);
    if (R - L < 14) ticks.push([(L + R) / 2, V.lo === V.hi ? fmtNum(V.lo) : `${fmtNum(V.lo)}-${fmtNum(V.hi)}`]); else ticks.push([L, fmtNum(V.lo)], [R, fmtNum(V.hi)]);
    if (R < 91) ticks.push([100, fmtNum(V.max)]);
    const track = h("div", { class: "lv-track" }, h("span", { class: "lv-band", style: `left:${L}%;width:${Math.max(1.5, R - L)}%` }));
    if (V.mark != null) track.append(h("span", { class: "lv-pin", style: `left:${pct(V.mark, V.min, V.max)}%` }, h("b", {}, fmtNum(V.mark))));
    return h("figure", { class: "lv lv-range", role: "img", "aria-label": `${V.label ? V.label + ": " : ""}${fmtNum(V.lo)} to ${fmtNum(V.hi)} ${u}, on a scale from ${fmtNum(V.min)} to ${fmtNum(V.max)}${V.mark != null ? `, marked at ${fmtNum(V.mark)}` : ""}`.replace(/\s+/g, " ") },
      track, h("div", { class: "lv-ticks", "aria-hidden": "true" }, ticks.map(([x, t]) => h("span", { style: `left:${x}%`, "data-edge": x === 0 ? "l" : x === 100 ? "r" : null }, t))),
      u || V.label ? h("figcaption", { "aria-hidden": "true" }, V.label ? h("em", {}, V.label) : null, h("span", {}, u)) : null);
  },
  steps(V) { // numbered steps joined by a line
    return h("ol", { class: "lv lv-steps", "aria-label": `${V.items.length} steps in order` }, V.items.map((t, i) => h("li", {}, h("i", { "aria-hidden": "true" }, String(i + 1)), h("span", {}, t))));
  },
  bars(V) { // compare bars, one highlighted
    const max = Math.max(...V.items.map(b => b.v)) || 1, u = V.unit ? " " + V.unit : "";
    return h("figure", { class: "lv lv-bars", role: "group", "aria-label": "Compared" },
      V.items.map((b, i) => h("div", { class: "lv-bar", "data-hi": V.hi === i ? "1" : null },
        h("span", { class: "lv-bt" }, b.t), h("span", { class: "lv-bw" }, h("i", { style: `width:${Math.max(2, (b.v / max) * 100)}%` })), h("b", { class: "lv-bv" }, fmtNum(b.v) + u))));
  },
  pulse(V) { // a rhythm line: rate per minute drawn over a short window
    const win = V.window || 10, n = Math.max(1, Math.round((V.rate * win) / 60)), W = 240, base = 34, step = W / n, wave = V.shape === "wave";
    let d = `M0 ${base}`;
    for (let i = 0; i < n; i++) { const x = i * step;
      d += wave ? ` Q${(x + step / 4).toFixed(1)} 8 ${(x + step / 2).toFixed(1)} ${base} T${(x + step).toFixed(1)} ${base}`
                : ` L${(x + step * .35).toFixed(1)} ${base} L${(x + step * .45).toFixed(1)} 6 L${(x + step * .55).toFixed(1)} 50 L${(x + step * .65).toFixed(1)} ${base} L${(x + step).toFixed(1)} ${base}`; }
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", `0 0 ${W} 56`); s.setAttribute("preserveAspectRatio", "none"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "lv-wave");
    s.innerHTML = `<line class="lv-base" x1="0" y1="${base}" x2="${W}" y2="${base}"/><path class="lv-line" d="${d}"/><path class="lv-run" d="${d}" pathLength="100"/>`;
    return h("figure", { class: "lv lv-pulse", role: "img", "aria-label": `${fmtNum(V.rate)} ${V.unit || "a minute"}, drawn over ${win} seconds` }, s,
      h("figcaption", { "aria-hidden": "true" }, h("b", {}, fmtNum(V.rate)), " ", V.unit || "a minute"));
  },
};
function viz(V) { if (!V || !VIZ[V.kind]) return null; const el = call(VIZ[V.kind], V); if (el) el.dataset.kind = V.kind; return el || null; }
/* no viz: a drawn motif per idea slot (what it is, how it works, why it matters), so a card is never empty */
const ART = [
  '<circle cx="60" cy="40" r="30" class="a1"/><circle cx="60" cy="40" r="19" class="a2"/><path class="a3" d="M54 50h12M56 55h8M60 22a11 11 0 0 0-6.6 19.8c1.2 1 2 2.3 2 3.7h9.2c0-1.4.8-2.7 2-3.7A11 11 0 0 0 60 22z"/>',
  '<path class="a1" d="M14 58 C34 58 34 22 60 22 S86 58 106 58"/><circle cx="14" cy="58" r="7" class="a2"/><circle cx="60" cy="22" r="7" class="a2"/><circle cx="106" cy="58" r="9" class="a4"/>',
  '<circle cx="60" cy="40" r="30" class="a1"/><circle cx="60" cy="40" r="20" class="a2"/><circle cx="60" cy="40" r="9" class="a4"/><path class="a3" d="M60 40 92 12M84 12h8v8"/>',
];
function art(i) { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 120 80"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "ln-art"); s.innerHTML = ART[i % 3]; return s; }
const shuffle = (a, keep) => { const b = a.slice(); for (let t = 0; t < 6; t++) { for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } if (!keep || !keep(b)) break; } return b; };
const ORD = new WeakMap(); // one shuffle per content object, kept for re-renders and retries so feedback never jumps
const ordered = (obj, n, keep) => { let o = ORD.get(obj); if (!o || o.length !== n) { o = shuffle([...Array(n).keys()], keep); ORD.set(obj, o); } return o.slice(); };
const pickOne = a => a[Math.floor(Math.random() * a.length)];
const motion = () => { try { return H && H.motion ? H.motion() : (document.documentElement.dataset.motion || "full"); } catch (_) { return "full"; } };
const fmtNum = n => (Math.round(n * 1000) / 1000).toLocaleString("en-US", { maximumFractionDigits: 3 });
const call = (fn, ...a) => { try { return fn ? fn(...a) : undefined; } catch (e) { console.warn("Tryversity learn:", e); return undefined; } };
const hostDo = (name, ...a) => (H && typeof H[name] === "function" ? call(H[name], ...a) : undefined);
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

function levelOf(xp) {
  let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++;
  const lo = LEVELS[i][0], hi = LEVELS[i + 1] ? LEVELS[i + 1][0] : lo + 400;
  return { n: i + 1, name: LEVELS[i][1], lo, hi, next: LEVELS[i + 1] ? LEVELS[i + 1][1] : null, p: Math.min(1, (xp - lo) / (hi - lo)) };
}

/* ===== Plays: each returns { el, ready(), check() -> { ok, lines: [nodes] }, reveal(), lock(), onReady } ===== */
function opt(label, attrs = {}) { return h("button", { type: "button", class: "ln-opt", ...attrs }, h("span", { class: "ln-mark", "aria-hidden": "true" }), h("span", { class: "ln-ot" }, label)); }
function setMark(b, st) { b.dataset.st = st; const m = b.querySelector(".ln-mark"); if (m) m.replaceChildren(st === "good" || st === "right" ? ico("check", "ln-mk") : st === "bad" ? svgEl('<path d="M7 7l10 10M17 7 7 17"/>', "ln-mk") : ""); }
function fbLine(text, st) { return h("p", { class: `ln-fbl ${st || ""}` }, text); }

const PLAY = {
  pick(P, ping) {
    const order = ordered(P, P.options.length); let sel = -1;
    const box = h("div", { class: "ln-opts", role: "radiogroup", "aria-label": "Answers" });
    const btns = order.map(i => opt(P.options[i].t, { role: "radio", "aria-checked": "false", "data-k": i, onclick: () => { if (box.dataset.locked) return; sel = i; btns.forEach(b => b.setAttribute("aria-checked", String(+b.dataset.k === i))); ping(); } }));
    box.append(...btns);
    return { el: box, ready: () => sel >= 0,
      check() { const o = P.options[sel], b = btns.find(x => +x.dataset.k === sel); setMark(b, o.ok ? "good" : "bad"); b.after(fbLine(o.fb, o.ok ? "good" : "bad")); return { ok: !!o.ok, picked: o.t }; },
      reveal() { const i = P.options.findIndex(o => o.ok), b = btns.find(x => +x.dataset.k === i); setMark(b, "right"); b.after(fbLine(P.options[i].fb, "good")); } };
  },
  multi(P, ping) {
    const order = ordered(P, P.options.length), on = new Set();
    const box = h("div", { class: "ln-opts", role: "group", "aria-label": "Answers, choose all that fit" });
    const btns = order.map(i => opt(P.options[i].t, { "aria-pressed": "false", "data-k": i, class: "ln-opt ln-tog", onclick: e => { if (box.dataset.locked) return; on.has(i) ? on.delete(i) : on.add(i); e.currentTarget.setAttribute("aria-pressed", String(on.has(i))); ping(); } }));
    box.append(...btns);
    const need = P.options.filter(o => o.ok).length;
    box.prepend(h("p", { class: "ln-need" }, `${need} fit.`));
    return { el: box, ready: () => on.size > 0,
      check() {
        let found = 0, wrong = 0;
        btns.forEach(b => { const i = +b.dataset.k, o = P.options[i];
          if (on.has(i) && o.ok) { found++; setMark(b, "good"); } else if (on.has(i)) { wrong++; setMark(b, "bad"); if (o.fb) b.after(fbLine(o.fb, "bad")); } });
        const ok = found === need && !wrong;
        return { ok, lines: [fbLine(ok ? `You found all ${need}.` : `You found ${found} of ${need}${wrong ? `, and ${plural(wrong, "pick")} ${wrong === 1 ? "does" : "do"} not fit` : ""}.`, ok ? "good" : "bad")] };
      },
      reveal() { btns.forEach(b => { const o = P.options[+b.dataset.k]; if (o.ok && b.dataset.st !== "good") setMark(b, "right"); }); } };
  },
  order(P, ping) {
    let cur = ordered(P, P.items.length, b => b.every((v, i) => v === i));
    const list = h("ol", { class: "ln-order", "aria-label": "Steps in your order" });
    const draw = focus => {
      list.replaceChildren(...cur.map((k, pos) => h("li", { class: "ln-orow", "data-k": k },
        h("span", { class: "ln-onum", "aria-hidden": "true" }, String(pos + 1)), h("span", { class: "ln-ot" }, P.items[k]),
        h("span", { class: "ln-omv" },
          h("button", { type: "button", class: "ln-mv", "data-mv": "up", "aria-label": `Move up: ${P.items[k]}`, disabled: pos === 0 || list.dataset.locked ? true : null, onclick: () => move(pos, -1, "up") }, ico("up", "ln-mvi")),
          h("button", { type: "button", class: "ln-mv", "data-mv": "down", "aria-label": `Move down: ${P.items[k]}`, disabled: pos === cur.length - 1 || list.dataset.locked ? true : null, onclick: () => move(pos, 1, "down") }, ico("down", "ln-mvi"))))));
      if (focus) { const b = list.querySelector(`[data-k="${focus[0]}"] [data-mv="${focus[1]}"]`); (b && !b.disabled ? b : list.querySelector(`[data-k="${focus[0]}"] .ln-mv:not([disabled])`))?.focus(); }
    };
    const move = (pos, d, dir) => { const j = pos + d; if (j < 0 || j >= cur.length) return; const k = cur[pos]; [cur[pos], cur[j]] = [cur[j], cur[pos]]; draw([k, dir]); ping(); };
    draw();
    return { el: list, ready: () => true,
      check() { draw(); let n = 0; [...list.children].forEach((li, pos) => { const ok = +li.dataset.k === pos; if (ok) n++; li.dataset.st = ok ? "good" : "bad"; });
        return { ok: n === cur.length, lines: [fbLine(n === cur.length ? "Every step is in the right place." : `${n} of ${cur.length} steps are in the right place. The red ones need to move.`, n === cur.length ? "good" : "bad")] }; },
      reveal() { cur = P.items.map((_, i) => i); draw(); [...list.children].forEach(li => (li.dataset.st = "right")); },
      lock() { list.dataset.locked = "1"; draw(); } };
  },
  match(P, ping) {
    const L = P.pairs.map((p, i) => i), R = ordered(P, P.pairs.length, b => b.every((v, i) => v === i));
    const link = {}; let selL = null, selR = null; // link[left] = right index
    const box = h("div", { class: "ln-match" });
    const colL = h("div", { class: "ln-mcol", role: "group", "aria-label": "Left cards" }), colR = h("div", { class: "ln-mcol", role: "group", "aria-label": "Right cards" });
    const bl = L.map(i => h("button", { type: "button", class: "ln-mc", "data-side": "l", "data-k": i, "aria-pressed": "false", onclick: () => tapSide("l", i) }, h("span", { class: "ln-mn", "aria-hidden": "true" }), h("span", { class: "ln-ot" }, P.pairs[i][0])));
    const br = R.map(i => h("button", { type: "button", class: "ln-mc", "data-side": "r", "data-k": i, "aria-pressed": "false", onclick: () => tapSide("r", i) }, h("span", { class: "ln-mn", "aria-hidden": "true" }), h("span", { class: "ln-ot" }, P.pairs[i][1])));
    colL.append(...bl); colR.append(...br); box.append(colL, colR);
    const linkedR = r => Object.keys(link).find(l => link[l] === r);
    function tapSide(side, i) {
      if (box.dataset.locked) return;
      if (side === "l") { if (link[i] != null && selR == null) { delete link[i]; selL = i; } else selL = selL === i ? null : i; }
      else { const l = linkedR(i); if (l != null && selL == null) { delete link[l]; selR = i; } else selR = selR === i ? null : i; }
      if (selL != null && selR != null) { const old = linkedR(selR); if (old != null) delete link[old]; link[selL] = selR; selL = selR = null; }
      paint(); ping();
    }
    function paint() {
      const keys = Object.keys(link).map(Number).sort((a, b) => a - b);
      bl.forEach(b => { const i = +b.dataset.k, n = keys.indexOf(i); b.dataset.pair = n >= 0 ? String(n + 1) : ""; b.querySelector(".ln-mn").textContent = n >= 0 ? String(n + 1) : ""; b.setAttribute("aria-pressed", String(selL === i)); b.setAttribute("aria-label", `${P.pairs[i][0]}${n >= 0 ? `, matched with ${P.pairs[link[i]][1]}` : ""}`); });
      br.forEach(b => { const i = +b.dataset.k, l = linkedR(i), n = l != null ? keys.indexOf(+l) : -1; b.dataset.pair = n >= 0 ? String(n + 1) : ""; b.querySelector(".ln-mn").textContent = n >= 0 ? String(n + 1) : ""; b.setAttribute("aria-pressed", String(selR === i)); });
    }
    paint();
    return { el: box, ready: () => Object.keys(link).length === P.pairs.length,
      check() { let n = 0; bl.forEach(b => { const i = +b.dataset.k, ok = link[i] === i; if (ok) n++; b.dataset.st = ok ? "good" : "bad"; const r = br.find(x => +x.dataset.k === link[i]); if (r) r.dataset.st = ok ? "good" : "bad"; });
        const wrong = bl.filter(b => b.dataset.st === "bad").map(b => `${P.pairs[+b.dataset.k][0]} goes with ${P.pairs[+b.dataset.k][1]}`);
        return { ok: n === 4, lines: [fbLine(n === 4 ? "All four pairs match." : `${n} of 4 pairs match.`, n === 4 ? "good" : "bad")], fix: wrong }; },
      reveal() { L.forEach(i => (link[i] = i)); paint(); [...bl, ...br].forEach(b => (b.dataset.st = "right")); } };
  },
  sort(P, ping) {
    const order = ordered(P, P.cards.length), put = {};
    const box = h("ul", { class: "ln-sort", "aria-label": "Cards to sort" });
    const rows = order.map(i => h("li", { class: "ln-srow", "data-k": i }, h("span", { class: "ln-st" }, P.cards[i].t),
      h("span", { class: "ln-bins", role: "radiogroup", "aria-label": `Group for: ${P.cards[i].t}` }, P.bins.map((bn, b) => h("button", { type: "button", class: "ln-bin", role: "radio", "aria-checked": "false", "data-bin": b, "data-b": b, onclick: e => { if (box.dataset.locked) return; put[i] = b; [...e.currentTarget.parentNode.children].forEach(x => x.setAttribute("aria-checked", String(+x.dataset.bin === b))); ping(); } }, bn)))));
    box.append(...rows);
    return { el: box, ready: () => Object.keys(put).length === P.cards.length,
      check() { let n = 0; const fix = []; rows.forEach(r => { const i = +r.dataset.k, ok = put[i] === P.cards[i].bin; if (ok) n++; else fix.push(`${P.cards[i].t}: ${P.bins[P.cards[i].bin]}`); r.dataset.st = ok ? "good" : "bad"; });
        return { ok: n === 6, lines: [fbLine(n === 6 ? "Every card is in the right group." : `${n} of 6 cards are in the right group.`, n === 6 ? "good" : "bad")], fix }; },
      reveal() { rows.forEach(r => { const i = +r.dataset.k; put[i] = P.cards[i].bin; r.querySelectorAll(".ln-bin").forEach(x => x.setAttribute("aria-checked", String(+x.dataset.bin === put[i]))); r.dataset.st = "right"; }); } };
  },
  estimate(P, ping) {
    let v = P.start, moved = false;
    const id = "lnr" + Math.random().toString(36).slice(2, 7);
    const out = h("output", { class: "ln-big", for: id }, ""), unit = h("span", { class: "ln-unit" }, P.unit || "");
    const rng = h("input", { type: "range", id, class: "ln-range", min: P.min, max: P.max, step: P.step, value: P.start, "aria-label": `${P.q} ${P.unit || ""}`.trim() });
    const set = x => { v = Math.max(P.min, Math.min(P.max, Math.round((x - P.min) / P.step) * P.step + P.min)); v = +v.toFixed(6); rng.value = String(v); out.textContent = fmtNum(v); rng.style.setProperty("--p", `${((v - P.min) / (P.max - P.min)) * 100}%`); moved = true; ping(); };
    rng.addEventListener("input", () => set(+rng.value));
    const big = Math.max(P.step, Math.round((P.max - P.min) / 20 / P.step) * P.step);
    const nudge = (d, lab, cls = "") => h("button", { type: "button", class: `ln-nudge ${cls}`, "aria-label": lab, onclick: () => { if (!box.dataset.locked) set(v + d); } }, d > 0 ? (d > P.step ? "++" : "+") : (d < -P.step ? "--" : "-"));
    const box = h("div", { class: "ln-est" }, h("div", { class: "ln-read" }, out, unit),
      h("div", { class: "ln-rrow" }, nudge(-big, `Down ${fmtNum(big)}`, "ln-far"), nudge(-P.step, `Down ${fmtNum(P.step)}`),
        h("span", { class: "ln-rwrap" }, rng, h("span", { class: "ln-scale", "aria-hidden": "true" }, h("span", {}, fmtNum(P.min)), h("span", {}, fmtNum(P.max)))),
        nudge(P.step, `Up ${fmtNum(P.step)}`), nudge(big, `Up ${fmtNum(big)}`, "ln-far")));
    out.textContent = fmtNum(v); rng.style.setProperty("--p", `${((v - P.min) / (P.max - P.min)) * 100}%`);
    return { el: box, ready: () => moved, set,
      check() { const [lo, hi] = P.answer, ok = v >= lo - 1e-9 && v <= hi + 1e-9; box.dataset.st = ok ? "good" : "bad";
        const band = h("span", { class: "ln-band", style: `left:${((lo - P.min) / (P.max - P.min)) * 100}%;width:${Math.max(1.5, ((hi - lo) / (P.max - P.min)) * 100)}%` });
        box.querySelector(".ln-rwrap").append(band);
        return { ok, lines: [fbLine(ok ? `Inside the range: ${fmtNum(lo)} to ${fmtNum(hi)} ${P.unit || ""}.` : `${v > hi ? "Too high" : "Too low"}. The answer is ${fmtNum(lo)} to ${fmtNum(hi)} ${P.unit || ""}.`, ok ? "good" : "bad")] }; },
      reveal() { set((P.answer[0] + P.answer[1]) / 2); box.dataset.st = "right"; },
      lock() { rng.disabled = true; box.querySelectorAll("button").forEach(b => (b.disabled = true)); } };
  },
  calc(P, ping) {
    const id = "lnc" + Math.random().toString(36).slice(2, 7);
    const inp = h("input", { id, class: "ln-num", type: "text", inputmode: "decimal", autocomplete: "off", maxlength: "14", placeholder: "Your answer", "aria-describedby": id + "u" });
    const val = () => { const s = inp.value.replace(/,/g, "").replace(/[\u2212\u2012\u2013]/g, "-").replace(/\s+/g, "").trim(); return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : NaN; };
    const sign = h("button", { type: "button", class: "ln-sign", "aria-label": "Switch between plus and minus", title: "Plus or minus", onclick: () => { if (inp.readOnly) return; const v = inp.value.trim(); inp.value = v.startsWith("-") ? v.slice(1) : "-" + v; ping(); inp.focus(); } }, "+/-");
    inp.addEventListener("input", ping);
    inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); const b = C && C.el.querySelector(".ln-check:not([disabled])"); if (b) b.click(); } });
    const box = h("div", { class: "ln-calc" },
      h("dl", { class: "ln-given" }, P.given.map(g => h("div", { class: "ln-g" }, h("dt", {}, g.k), h("dd", {}, String(g.v))))),
      h("div", { class: "ln-crow" }, h("label", { for: id, class: "ln-clab" }, "Answer"), sign, inp, h("span", { class: "ln-unit", id: id + "u" }, P.unit || "")));
    return { el: box, ready: () => !Number.isNaN(val()),
      check() {
        const x0 = val(), g = Math.abs(x0 - P.answer) <= P.tol + 1e-9 ? "" : hostDo("guard", inp.value); if (g) { /* a right answer is never blocked, even a long number */ inp.value = ""; return { ok: false, blocked: true, lines: [fbLine("The Guard removed that. Numbers only here.", "bad")] }; }
        const x = val(), ok = Math.abs(x - P.answer) <= P.tol + 1e-9; box.dataset.st = ok ? "good" : "bad"; inp.readOnly = true;
        return { ok, lines: [fbLine(ok ? `${fmtNum(x)} ${P.unit || ""} is right.` : `${fmtNum(x)} ${P.unit || ""} is not it yet.`, ok ? "good" : "bad")], steps: ok ? null : P.steps };
      },
      reveal() { inp.value = fmtNum(P.answer); inp.readOnly = true; box.dataset.st = "right"; },
      lock() { inp.readOnly = true; sign.disabled = true; }, steps: P.steps };
  },
  spot(P, ping) {
    const on = new Set();
    const box = h("div", { class: "ln-opts ln-lines", role: "group", "aria-label": "Lines, tap what is wrong" });
    const btns = P.lines.map((l, i) => opt(l.t, { class: "ln-opt ln-tog ln-line", "aria-pressed": "false", "data-k": i, onclick: e => { if (box.dataset.locked) return; on.has(i) ? on.delete(i) : on.add(i); e.currentTarget.setAttribute("aria-pressed", String(on.has(i))); ping(); } }));
    const nb = P.lines.filter(l => l.bad).length;
    box.append(h("p", { class: "ln-need" }, nb === 1 ? "One is wrong." : "Two are wrong."), ...btns);
    return { el: box, ready: () => on.size > 0,
      check() { let hit = 0, miss = 0; btns.forEach(b => { const i = +b.dataset.k, l = P.lines[i];
          if (on.has(i)) { setMark(b, l.bad ? "good" : "bad"); b.after(fbLine(l.fb, l.bad ? "good" : "bad")); l.bad ? hit++ : miss++; } });
        const ok = hit === nb && !miss; return { ok, lines: [fbLine(ok ? "You caught it." : `You caught ${hit} of ${nb}.`, ok ? "good" : "bad")] }; },
      reveal() { btns.forEach(b => { const l = P.lines[+b.dataset.k]; if (l.bad && b.dataset.st !== "good") { setMark(b, "right"); b.after(fbLine(l.fb, "good")); } }); } };
  },
  fill(P, ping) {
    const ch = P.blanks.map(() => null), parts = String(P.text).split("___");
    const slots = P.blanks.map((b, i) => h("span", { class: "ln-slot", "data-i": i }, "?"));
    const text = h("p", { class: "ln-ftext" }, parts.map((p, i) => [p, i < slots.length ? slots[i] : null]));
    const groups = P.blanks.map((b, i) => { const order = ordered(b, b.options.length);
      return h("div", { class: "ln-fg" }, h("span", { class: "ln-flab" }, P.blanks.length > 1 ? `Gap ${i + 1}` : "Gap"),
        h("span", { class: "ln-fopts", role: "radiogroup", "aria-label": `Choices for gap ${i + 1}` }, order.map(j => h("button", { type: "button", class: "ln-bin", role: "radio", "aria-checked": "false", "data-g": i, "data-o": j, onclick: e => { if (box.dataset.locked) return; ch[i] = j; slots[i].textContent = b.options[j]; slots[i].dataset.on = "1"; [...e.currentTarget.parentNode.children].forEach(x => x.setAttribute("aria-checked", String(+x.dataset.o === j))); ping(); } }, b.options[j])))); });
    const box = h("div", { class: "ln-fill" }, text, ...groups);
    return { el: box, ready: () => ch.every(c => c != null),
      check() { let n = 0; P.blanks.forEach((b, i) => { const ok = b.options[ch[i]] === b.answer; if (ok) n++; slots[i].dataset.st = ok ? "good" : "bad"; });
        return { ok: n === P.blanks.length, lines: [fbLine(n === P.blanks.length ? "Every gap is right." : `${n} of ${P.blanks.length} gaps are right.`, n === P.blanks.length ? "good" : "bad")] }; },
      reveal() { P.blanks.forEach((b, i) => { slots[i].textContent = b.answer; slots[i].dataset.st = "right"; }); } };
  },
  decide(P, ping, done) {
    let si = 0, total = 0, zero = false; const max = P.steps.length * 2;
    const box = h("div", { class: "ln-decide" });
    const meter = h("div", { class: "ln-dmeter", role: "img" }, P.steps.map(() => h("i")));
    function stepView() {
      const s = P.steps[si], order = ordered(s, s.options.length);
      const body = h("div", { class: "ln-dstep" }, h("p", { class: "ln-dq" }, s.q),
        h("div", { class: "ln-opts", role: "group", "aria-label": `Choices for step ${si + 1}` }, order.map(j => opt(s.options[j].t, { "data-k": j, "data-step": si, onclick: e => choose(j, e.currentTarget, body) }))));
      meter.setAttribute("aria-label", `Step ${si + 1} of ${P.steps.length}`); [...meter.children].forEach((x, k) => (x.dataset.cur = k === si ? "1" : ""));
      box.replaceChildren(meter, body); ping();
      const f = body.querySelector(".ln-opt"); if (f && C && C.focusNext) f.focus({ preventScroll: true });
    }
    function choose(j, btn, body) {
      if (body.dataset.done) return; body.dataset.done = "1";
      const o = P.steps[si].options[j]; total += o.score; if (o.score === 0) zero = true;
      body.querySelectorAll(".ln-opt").forEach(b => (b.disabled = b !== btn)); body.querySelector(".ln-opts").dataset.done = "1";
      setMark(btn, o.score === 2 ? "good" : o.score === 1 ? "mid" : "bad"); btn.dataset.st = o.score === 2 ? "good" : o.score === 1 ? "mid" : "bad";
      meter.children[si].dataset.s = String(o.score);
      btn.after(fbLine(`${o.score === 2 ? "Best move. " : o.score === 1 ? "Okay move. " : "Risky move. "}${o.fb}`, o.score === 2 ? "good" : o.score === 1 ? "mid" : "bad"));
      const last = si === P.steps.length - 1;
      body.append(h("div", { class: "ln-actions" }, h("button", { type: "button", class: "btn primary ln-dnext", onclick: () => { if (last) done({ ok: total >= max - 1 && !zero, lines: [fbLine(`You scored ${total} of ${max}.${total >= max - 1 && !zero ? " A calm, safe call." : " One choice put things at risk."}`, total >= max - 1 && !zero ? "good" : "bad")] }); else { si++; stepView(); } } }, last ? "See the result" : "Next step")));
      body.querySelector(".ln-dnext").focus({ preventScroll: true });
    }
    stepView();
    return { el: box, auto: true, ready: () => false, check: () => null,
      reveal() { box.append(h("ul", { class: "ln-best" }, P.steps.map(s => { const b = s.options.find(o => o.score === 2); return h("li", {}, h("b", {}, "Best: "), b.t); }))); } };
  },
  scene(P, ping) {
    const on = new Set(), nb = P.spots.filter(s => s.ok).length;
    const has3d = !!hostDo("spotsSet", P.spots.map((s, i) => ({ id: `ls:${i}`, label: s.label })));
    const box = h("div", { class: "ln-opts ln-scene", role: "group", "aria-label": "Things in the room" });
    const btns = P.spots.map((s, i) => opt(s.label, { class: "ln-opt ln-tog", "aria-pressed": "false", "data-k": i, onclick: () => tap(i) }));
    function tap(i) { if (box.dataset.locked) return; on.has(i) ? on.delete(i) : on.add(i); btns[i].setAttribute("aria-pressed", String(on.has(i))); hostDo("spotMark", `ls:${i}`, on.has(i) ? "seen" : "idle"); ping(); }
    box.append(h("p", { class: "ln-need" }, `${has3d ? "Tap the room or here. " : ""}${nb === 1 ? "One is right." : "Two are right."}`), ...btns);
    return { el: box, ready: () => on.size > 0, tap,
      check() { let hit = 0, miss = 0; btns.forEach((b, i) => { const s = P.spots[i];
          if (on.has(i)) { setMark(b, s.ok ? "good" : "bad"); b.after(fbLine(s.fb, s.ok ? "good" : "bad")); hostDo("spotMark", `ls:${i}`, s.ok ? "good" : "bad"); s.ok ? hit++ : miss++; } });
        const ok = hit === nb && !miss; return { ok, lines: [fbLine(ok ? "Right thing, first look." : `You found ${hit} of ${nb}.`, ok ? "good" : "bad")] }; },
      reveal() { btns.forEach((b, i) => { const s = P.spots[i]; if (s.ok && b.dataset.st !== "good") { setMark(b, "right"); b.after(fbLine(s.fb, "good")); hostDo("spotMark", `ls:${i}`, "key"); } }); },
      off() { hostDo("spotsClear"); } };
  },
};

/* ===== The HUD and the path ===== */
function hud() {
  const L = levelOf(G.xp), el = C && C.el.querySelector(".ln-hud"); if (!el) return;
  el.querySelector(".ln-lvn").textContent = String(L.n);
  el.querySelector(".ln-lvname").textContent = L.name;
  el.querySelector(".ln-xpt").textContent = L.next ? `${G.xp - L.lo} / ${L.hi - L.lo} XP to ${L.next}` : `${G.xp} XP`;
  el.querySelector(".ln-xpfill").style.width = `${Math.round(L.p * 100)}%`;
  el.querySelector(".ln-xpbar").setAttribute("aria-valuenow", String(Math.round(L.p * 100)));
  const st = el.querySelector(".ln-streak"); st.querySelector("b").textContent = String(G.streak); st.dataset.on = G.streak >= 2 ? "hot" : G.streak ? "1" : "0";
  st.setAttribute("aria-label", `Streak: ${plural(G.streak, "right first time answer")} in a row`);
  el.querySelector(".ln-tot").textContent = `${G.xp} XP`;
  meters(el.querySelector(".ln-meters"));
}
function meters(box, big) {
  if (!box) return;
  box.replaceChildren(...SKILLS.map(([k, n]) => { const v = Math.round(G.skills[k] || 0);
    return h("div", { class: `ln-meter${v ? " on" : ""}`, "data-skill": k }, h("span", { class: "ln-mlab" }, n), h("span", { class: "ln-mtrack", role: "img", "aria-label": `${n}: ${v} of 100` }, h("span", { class: "ln-mfill", style: `width:${Math.max(v ? 4 : 0, v)}%` })), big ? h("span", { class: "ln-mval" }, String(v)) : null); }));
}
function xpPop(n, why) {
  if (!n) return;
  G.xp += n; hud();
  const el = C && C.el.querySelector(".ln-hud"); if (!el) return;
  const p = h("span", { class: "ln-pop", "aria-hidden": "true" }, `+${n} XP`); el.append(p); setTimeout(() => p.remove(), 1400);
  const lv = C.el.querySelector(".ln-lvbadge"); lv.classList.remove("ln-bump"); void lv.offsetWidth; lv.classList.add("ln-bump");
  const L = levelOf(G.xp);
  if (L.n > (C.lastLv || 1)) { C.lastLv = L.n; hostDo("toast", `Level up: ${L.name}`); hostDo("log", "Coach", `level up to ${L.name}`, `XP reached ${L.lo}.`); const live = C.el.querySelector(".ln-live"); if (live) live.textContent = `Level up. You are now ${L.name}.`; }
  if (why) C.xpWhy = why;
}
function pathNodes() {
  const box = C.el.querySelector(".ln-path"), done = G.done[C.id] || new Set(), td = !!G.taskDone[C.id];
  const nodes = C.data.missions.map((M, i) => {
    const isDone = done.has(M.id), open = i === 0 || done.has(C.data.missions[i - 1].id) || isDone, cur = C.view === "learn" && C.mi === i;
    return h("li", { class: "ln-ni" }, h("button", { type: "button", class: "ln-node", "data-node": i, "data-st": isDone ? "done" : open ? "open" : "locked", "aria-current": cur ? "step" : null, disabled: open ? null : true,
      "aria-label": `Mission ${i + 1}: ${M.title}. ${isDone ? "Done" : open ? "Open" : "Locked: finish the mission before it"}`, onclick: () => go(i) },
      h("span", { class: "ln-dot" }, isDone ? ico("check", "ln-ndi") : open ? h("b", {}, String(i + 1)) : ico("lock", "ln-ndi")), h("span", { class: "ln-nlab" }, h("small", {}, `Mission ${i + 1}`), M.title)));
  });
  nodes.push(h("li", { class: "ln-ni" }, h("button", { type: "button", class: "ln-node ln-task", "data-node": "task", id: "lnTask", "data-st": td ? "done" : "open", "aria-current": C.view === "task" ? "step" : null, "aria-label": `The real task${td ? ", done" : ""}. Open any time.`, onclick: () => toTask(true) },
    h("span", { class: "ln-dot" }, td ? ico("check", "ln-ndi") : ico("flag", "ln-ndi")), h("span", { class: "ln-nlab" }, h("small", {}, "Final"), "The real task"))));
  box.replaceChildren(...nodes);
  const n = done.size + (td ? 1 : 0);
  box.style.setProperty("--fill", `${(n / 5) * 100}%`);
  C.el.querySelector(".ln-ptxt").textContent = `${n} of 5 done`;
}

/* ===== Mission flow ===== */
function go(i, o = {}) {
  if (!C) return;
  stopTimer(); offScene();
  C.mi = i; C.view = "learn"; C.step = null; C.first = null; C.stretchOk = null; C.rescued = false; C.gain = 0; C.mlog = { predict: null, first: null, stretch: null, retry: null, recall: null };
  hostDo("view", "learn"); pathNodes();
  const M = C.data.missions[i], prev = i > 0 ? C.data.missions[i - 1] : G.lastRecall && G.lastRecall.major !== C.id ? G.lastRecall.M : null;
  C.steps = [...(prev && !(G.done[C.id] && G.done[C.id].has(M.id)) ? ["recall"] : []), "predict", "ideas", "play", "next", "pro"];
  C.prev = prev;
  hostDo("log", "Mentor", `opened mission ${i + 1}: ${M.title}`, `The path opened mission ${i + 1} (${M.course}).`);
  stepTo(C.steps[0], o);
}
/* v10 purpose: each step opens with one line of why (14 words or fewer in all) and the mission ends with what it tells the student */
const WHY10 = { recall: "To bring last time's idea back so it sticks.", predict: "To find out what you already sense.", ideas: "To get the ideas the task needs.", first: "To use the ideas once, like a student would.", stretch: "To see if it holds up under a twist.", retry: "To prove the idea now sticks.", rescue: "To rebuild the idea from a hint.", pro: "To see where real work uses it." };
function whyKey() { return C.step === "play" ? (C.kind === "retry" ? "retry" : "first") : C.step === "next" ? (C.first ? "stretch" : (C.kind === "rescue" ? "rescue" : "rescue")) : C.step; }
function stage(title, kids, o = {}) {
  const M = C.data.missions[C.mi], st = C.el.querySelector(".ln-stage");
  // v7: the step dots carry their names for screen readers only; the course shows on the first screen of a mission and on its end
  const at = C.steps.indexOf(C.step);
  const dots = h("ol", { class: "ln-steps", role: "img", "aria-label": `Step ${at + 1} of ${C.steps.length}: ${STEP_NAMES[C.step]}` }, C.steps.map((s, k) => h("li", { "data-s": s, "data-st": k === at ? "cur" : k < at ? "done" : "", title: STEP_NAMES[s] }, h("i"))));
  const card = h("article", { class: `ln-card ln-s-${C.step}`, "data-step": C.step, "data-mission": M.id },
    h("header", { class: "ln-chead" }, o.course ? h("p", { class: "ln-course", title: "First-year course" }, ico("brief", "ln-ci"), h("b", {}, M.course)) : null, dots),
    h("h4", { class: `ln-title${o.tcls ? " " + o.tcls : ""}`, tabindex: "-1" }, o.badge || null, title),
    h("p", { class: "ln-purpose" }, h("b", {}, "Why you are doing this: "), WHY10[o.why || whyKey()] || WHY10.ideas), ...kids);
  st.replaceChildren(card);
  card.classList.add(motion() === "off" ? "ln-still" : motion() === "calm" ? "ln-fade" : "ln-in");
  if (o.focus !== false && C.focusNext) { card.querySelector(".ln-title").focus({ preventScroll: true }); }
  if (C.focusNext) hostDo("view_el", card);
  C.focusNext = true;
  return card;
}
const actions = (...b) => h("div", { class: "ln-actions" }, ...b);
const primary = (label, fn, cls = "") => h("button", { type: "button", class: `btn primary ln-go ${cls}`, onclick: () => call(fn) }, label);

function stepTo(s, o = {}) {
  C.step = s; const M = C.data.missions[C.mi];
  if (s === "recall") return recallStep(M, o);
  if (s === "predict") return predictStep(M, o);
  if (s === "ideas") return ideasStep(M, o);
  if (s === "play") return playStep(M, M.play, "first", o);
  if (s === "next") return C.first ? stretchStep(M) : rescueStep(M);
  if (s === "pro") return proStep(M);
}
const nextStep = () => { const i = C.steps.indexOf(C.step); stepTo(C.steps[i + 1]); };

let timer = 0;
function stopTimer() { clearInterval(timer); timer = 0; }
function recallStep(M) {
  const R = C.prev.recall, order = ordered(R, R.options.length); let left = 10, done = false;
  const bar = h("div", { class: "ln-timer", role: "timer", "aria-label": "10 seconds" }, h("span", { class: "ln-tfill" })), secs = h("b", { class: "ln-secs" }, "10");
  const fb = h("div", { class: "ln-fb", "aria-live": "polite" });
  const btns = order.map(j => opt(R.options[j], { "data-k": j, onclick: e => answer(j, e.currentTarget) }));
  const go1 = primary("Start", nextStep); go1.hidden = true;
  secs.setAttribute("aria-label", "seconds left");
  stage("Quick recall", [bar, h("p", { class: "ln-q" }, R.q), h("div", { class: "ln-opts", role: "group", "aria-label": "Answers" }, btns), fb, actions(go1, h("button", { type: "button", class: "btn ln-skip", onclick: () => { stopTimer(); nextStep(); } }, "Skip"))], { badge: h("span", { class: "ln-tbadge" }, ico("clock", "ln-ci"), secs) });
  const t0 = Date.now();
  bar.firstChild.style.transitionDuration = motion() === "off" ? "0s" : "10s"; requestAnimationFrame(() => requestAnimationFrame(() => { if (bar.firstChild) bar.firstChild.style.width = "0%"; }));
  timer = setInterval(() => { left = Math.max(0, 10 - Math.floor((Date.now() - t0) / 1000)); secs.textContent = String(left); if (!left) { stopTimer(); answer(-1); } }, 250);
  function answer(j, btn) {
    if (done) return; done = true; stopTimer();
    btns.forEach(b => (b.disabled = true)); btns[0].parentNode.dataset.done = "1"; const sk = C.el.querySelector(".ln-skip"); if (sk) sk.hidden = true;
    const ok = j === R.answer; C.mlog.recall = j < 0 ? "time" : ok ? "right" : "missed";
    const right = btns.find(b => +b.dataset.k === R.answer);
    if (btn) setMark(btn, ok ? "good" : "bad");
    if (!ok) setMark(right, "right");
    fb.replaceChildren(fbLine(j < 0 ? "Time is up." : ok ? pickOne(RIGHT) : "Not quite.", ok ? "good" : "bad"), whyBox(R.why));
    if (ok) xpPop(XP.recall);
    go1.hidden = false; go1.focus({ preventScroll: true });
  }
}
function predictStep(M) {
  const P = M.predict; let done = false;
  const fb = h("div", { class: "ln-fb", "aria-live": "polite" });
  const go1 = primary("See the ideas", nextStep); go1.hidden = true;
  const btns = ordered(P, P.options.length).map(j => opt(P.options[j], { "data-k": j, onclick: e => answer(j, e.currentTarget) }));
  const v = viz(M.viz);
  // v7 poster: the hook beside its picture (or a drawn motif), then the guess. "No points lost" is a chip, not a sentence.
  stage(M.title, [h("div", { class: `ln-hook${v ? " ln-hasviz" : ""}` }, h("p", {}, M.hook), v || h("span", { class: "ln-hmotif", "aria-hidden": "true" }, ico("bolt", "ln-hi"))),
    h("p", { class: "ln-q" }, h("span", { class: "ln-chip" }, "Guess"), " ", P.q), h("div", { class: "ln-opts", role: "group", "aria-label": "Your guess, no points lost" }, btns), fb, actions(go1)], { course: true });
  hostDo("say", M.hook);
  function answer(j, btn) {
    if (done) return; done = true; const ok = j === P.answer; C.mlog.predict = ok;
    btns.forEach(b => (b.disabled = true)); btns[0].parentNode.dataset.done = "1"; const hk = C.el.querySelector(".ln-hook"); if (hk) hk.dataset.done = "1"; setMark(btn, ok ? "good" : "bad"); if (!ok) setMark(btns.find(b => +b.dataset.k === P.answer), "right");
    const pv = viz(P.viz);
    fb.replaceChildren(fbLine(ok ? "Good instinct." : "Interesting guess.", ok ? "good" : "mid"), ...[whyBox(dropEcho(P.reveal, P.options[P.answer])), pv ? h("div", { class: "ln-fbviz" }, pv) : null].filter(Boolean));
    xpPop(XP.guess + (ok ? XP.guessRight : 0)); C.gain += XP.guess + (ok ? XP.guessRight : 0);
    go1.hidden = false; go1.focus({ preventScroll: true });
  }
}
function ideasStep(M) {
  let shown = 0;
  const go1 = primary("Let me try", nextStep); go1.disabled = true;
  // v7 idea card: a title and a picture (its viz, or a drawn motif); the text sits behind the tap. Any order.
  const cards = M.ideas.map((d, j) => { const v = viz(d.viz);
    return h("li", { class: `ln-idea${v ? " ln-hasviz" : ""}`, "data-i": j, "data-on": "0" },
      h("button", { type: "button", class: "ln-ib", "aria-expanded": "false", "aria-label": `Idea ${j + 1}: ${d.t}. Open`, onclick: () => reveal(j) },
        h("span", { class: "ln-ipic" }, v || art(j)),
        h("span", { class: "ln-irow" }, h("span", { class: "ln-inum", "aria-hidden": "true" }, String(j + 1)), h("span", { class: "ln-it" }, d.t), svgEl('<path d="M12 6v12M6 12h12"/>', "ln-iplus"))),
      h("p", { class: "ln-id", hidden: true }, d.d)); });
  const fn = C.focusNext;
  stage("Three ideas", [h("ol", { class: "ln-ideas" }, cards), actions(go1)], { focus: false });
  if (fn) cards[0].querySelector(".ln-ib").focus({ preventScroll: true });
  function reveal(j) {
    const li = cards[j]; if (li.dataset.on === "1") return;
    li.dataset.on = "1"; const b = li.querySelector(".ln-ib"); b.setAttribute("aria-expanded", "true"); b.setAttribute("aria-label", `Idea ${j + 1}: ${M.ideas[j].t}`); li.querySelector(".ln-id").hidden = false;
    hostDo("say", `${M.ideas[j].t}. ${M.ideas[j].d}`);
    shown++; xpPop(XP.idea); C.gain += XP.idea;
    const nxt = cards.find(c => c.dataset.on !== "1");
    if (nxt) nxt.querySelector(".ln-ib").focus({ preventScroll: true });
    if (shown === 3) { go1.disabled = false; go1.focus({ preventScroll: true }); hostDo("log", "Mentor", "explained 3 ideas in the room", "The student opened all three idea cards."); }
  }
}
// kind: first | stretch | rescue | retry
function playStep(M, P, kind) {
  const badges = { first: null, stretch: ["bolt", "Harder twist"], rescue: ["bulb", "Easier one"], retry: ["target", "Second go"] };
  const fb = h("div", { class: "ln-fb", "aria-live": "polite" });
  const check = h("button", { type: "button", class: "btn primary ln-check", disabled: true }, "Check");
  const go1 = primary("Continue", () => after()); go1.hidden = true;
  let comp = null, res = null;
  const ping = () => { if (comp && !comp.auto) check.disabled = !comp.ready(); };
  comp = PLAY[P.type](P, ping, r => finish(r));
  C.comp = comp; C.kind = kind; C.ptype = P.type;
  setTimeout(ping, 0); // a play that starts ready (order) enables Check at once
  const top = [];
  if (kind === "rescue") top.push(h("div", { class: "ln-hint" }, ico("bulb", "ln-ci"), h("p", {}, h("b", {}, "Hint: "), M.rescue.hint)));
  if (kind === "stretch") hostDo("say", "Right first time, so here is a harder one with a real-world twist.");
  // v7: the question is the heading; the how-to line leaves once the answer is in
  const help = h("p", { class: "ln-help" }, TYPE_HELP[P.type]);
  const bd = badges[kind] ? h("span", { class: `ln-chip ln-k-${kind}` }, ico(badges[kind][0], "ln-ci"), badges[kind][1]) : null;
  const card = stage(P.q, [...top, help, h("div", { class: `ln-play ln-t-${P.type}`, "data-type": P.type, "data-kind": kind }, comp.el), fb,
    actions(comp.auto ? null : check, go1)], { tcls: "ln-qt", badge: bd });
  card.dataset.kind = kind; card.dataset.type = P.type;
  check.addEventListener("click", () => { if (check.disabled || res) return; const r = comp.check(); if (r && r.blocked) { fb.replaceChildren(...r.lines); check.disabled = true; return; } finish(r); });
  function finish(r) {
    if (res) return; res = r; check.hidden = true;
    comp.el.dataset.locked = "1"; card.querySelector(".ln-play").dataset.locked = "1"; if (comp.lock) comp.lock();
    if (r.ok) card.querySelector(".ln-play").dataset.solved = "1"; // a right answer folds away the options nobody chose
    comp.el.querySelectorAll(".ln-dnext").forEach(b => { const w = b.closest(".ln-actions"); if (w) w.remove(); });
    comp.el.querySelectorAll("button").forEach(b => (b.disabled = true));
    const ok = !!r.ok, extra = [];
    help.hidden = true;
    if (r.fix && r.fix.length && !ok && kind !== "first" && kind !== "rescue") extra.push(h("ul", { class: "ln-fix" }, r.fix.map(t => h("li", {}, t))));
    if (r.steps && (kind !== "first")) extra.push(h("ol", { class: "ln-worked" }, r.steps.map(t => h("li", {}, t))));
    const head = h("p", { class: `ln-verdict ${ok ? "good" : "bad"}` }, ok ? ico("star", "ln-vi") : ico("target", "ln-vi"), ok ? pickOne(RIGHT) : pickOne(NEAR));
    // the why: shown after any answer, except a first miss, which keeps the answer back for the retry. A right answer needs no count line.
    const why = kind === "first" && !ok ? h("p", { class: "ln-why" }, "Hint and an easier one next, then a second go.") : whyBox(P.why, "Why: ");
    fb.replaceChildren(head, ...(ok ? [] : r.lines || []), ...extra, why);
    record(M, kind, ok);
    go1.textContent = kind === "first" ? (ok ? "Take the twist" : "Get a hint") : kind === "rescue" ? "Retry the first one" : "Finish";
    go1.hidden = false; go1.focus({ preventScroll: true });
    hostDo("react", ok ? "good" : "bad");
    if (H && H.onPlay) call(H.onPlay, { major: C.id, mission: M.id, kind, type: P.type, ok });
  }
  function after() {
    offScene();
    if (kind === "first") nextStep();
    else if (kind === "rescue") playStep(M, M.play, "retry");
    else stepTo("pro");
  }
}
function record(M, kind, ok) {
  if (kind === "first") {
    C.first = ok; C.mlog.first = ok;
    if (ok) { G.streak++; G.best = Math.max(G.best, G.streak); xpPop(XP.first); C.gain += XP.first; }
    else { G.streak = 0; hud(); }
    const why = ok ? "Right first time, so the Coach gives a harder stretch with a real-world twist." : "A miss on the first try, so the Coach gives a hint and an easier rescue, then a retry.";
    hostDo("log", "Coach", ok ? "chose the stretch" : "chose the rescue", why);
  } else if (kind === "stretch") { C.stretchOk = ok; C.mlog.stretch = ok; if (ok) { xpPop(XP.stretch); C.gain += XP.stretch; } }
  else if (kind === "retry") { C.rescued = ok; C.mlog.retry = ok; if (ok) { xpPop(XP.rescued); C.gain += XP.rescued; } else if (C.comp && C.comp.reveal) C.comp.reveal(); }
}
function stretchStep(M) { playStep(M, M.stretch, "stretch"); }
function rescueStep(M) {
  C.step = "next";
  hostDo("say", "One miss is normal. Here is a hint and an easier one, then you try the first one again.");
  const card = stage("One miss is normal", [h("div", { class: "ln-hint" }, ico("bulb", "ln-ci"), h("p", {}, h("b", {}, "Hint: "), M.rescue.hint)), actions(primary("Try the easier one", () => playStep(M, M.rescue.play, "rescue")))]);
  card.dataset.kind = "coach";
}
function proStep(M) {
  C.step = "pro";
  const done = G.done[C.id] = G.done[C.id] || new Set(), fresh = !done.has(M.id);
  done.add(M.id);
  const result = C.first ? (C.stretchOk ? "first+stretch" : "first") : C.rescued ? "rescued" : "shown";
  const gain = result === "first+stretch" ? 40 : result === "first" ? 34 : result === "rescued" ? 22 : 10;
  if (fresh) G.skills[M.skill] = Math.min(100, (G.skills[M.skill] || 0) + gain);
  if (fresh) G.res.push({ major: C.id, name: C.name, mission: M.id, title: M.title, course: M.course, skill: M.skill, result, predict: C.mlog.predict, recall: C.mlog.recall });
  G.lastRecall = { major: C.id, M };
  const last = C.mi === 3, words = { "first+stretch": "right first time, and the harder twist too", first: "right first time", rescued: "right after the hint and the easier one", shown: "worked through with the answer shown" };
  const obs = `${SKILL_NAME[M.skill]}: ${words[result]}. ${result === "first+stretch" ? "Suggests a real strength here." : result === "first" ? "Suggests this comes naturally." : result === "rescued" ? "Suggests it clicks with one worked hint." : "Suggests more practice on this idea."}`;
  if (fresh) { hostDo("note", `Mission ${C.mi + 1}, ${M.title}. ${obs}`); hostDo("log", "Observer", `wrote a note on mission ${C.mi + 1}`, `Skill ${SKILL_NAME[M.skill]}, result: ${words[result]}.`); }
  pathNodes();
  const nextB = last ? primary("Go to the real task", () => toTask(true), "ln-next") : primary("Next mission", () => go(C.mi + 1), "ln-next");
  const freshLine = h("p", { class: "ln-fresh", hidden: true });
  // v7: medal, XP and the one skill that moved; the pro line is the only sentence. All eight meters stay in the HUD under Skills.
  const short = { "first+stretch": "Perfect run", first: "First try", rescued: "After a hint", shown: "Answer shown" };
  const sv = Math.round(G.skills[M.skill] || 0);
  const card = stage("Mission complete", [
    h("div", { class: "ln-win" }, h("div", { class: "ln-medal", "data-r": result, role: "img", "aria-label": `You got it ${words[result]}` }, ico("star", "ln-medi")),
      h("div", { class: "ln-wtxt" }, h("p", { class: "ln-gain" }, `+${C.gain} XP`), h("p", { class: "ln-res" }, short[result])),
      h("div", { class: "ln-meter ln-one ln-up", "data-skill": M.skill }, h("span", { class: "ln-mlab" }, SKILL_NAME[M.skill]),
        h("span", { class: "ln-mtrack", role: "img", "aria-label": `${SKILL_NAME[M.skill]} skill: ${sv} of 100` }, h("span", { class: "ln-mfill", style: `width:${Math.max(sv ? 4 : 0, sv)}%` })))),
    h("div", { class: "ln-pro", role: "note", "aria-label": "Where a pro uses this" }, ico("brief", "ln-ci"), h("p", {}, M.pro)),
    h("p", { class: "ln-tells" }, h("b", {}, `What this tells you about ${C.name}: `), obs),
    freshLine, actions(nextB)], { why: "pro" });
  hostDo("celebrate");
  hostDo("say", M.pro);
  if (fresh && H && H.liveLine) Promise.resolve(call(H.liveLine, { major: C.name, mission: M, result: words[result] })).then(t => { if (t && freshLine.isConnected) { freshLine.hidden = false; freshLine.replaceChildren(h("b", {}, `${(H && H.mentorName) || "Mentor"}: `), t); hostDo("say", t); } }).catch(() => {});
  if (H && H.onMission) call(H.onMission, { major: C.id, mission: M.id, result });
}
function offScene() { if (C && C.comp && C.comp.off) call(C.comp.off); }
function toTask(user) {
  if (!C) return; stopTimer(); offScene();
  C.view = "task"; pathNodes();
  hostDo("view", "task", user);
}

/* ===== Mount ===== */
function mount(el, ctx) {
  unmount();
  if (!el || !ctx || !has(ctx.id)) { if (el) { el.hidden = true; el.replaceChildren(); } return false; }
  H = ctx.host || H;
  C = { el, id: ctx.id, name: ctx.name, data: window.TRY_LEARN[ctx.id], mi: 0, view: "learn", focusNext: false, lastLv: levelOf(G.xp).n };
  el.hidden = false;
  el.replaceChildren(
    h("div", { class: "ln-hud" },
      h("div", { class: "ln-lv" }, h("span", { class: "ln-lvbadge", "aria-hidden": "true" }, ico("star", "ln-lvs"), h("b", { class: "ln-lvn" }, "1")),
        h("div", { class: "ln-lvtxt" }, h("p", { class: "ln-lvname" }), h("div", { class: "ln-xpbar", role: "progressbar", "aria-label": "Progress to the next level", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": "0" }, h("span", { class: "ln-xpfill" })), h("p", { class: "ln-xpt" }))),
      h("div", { class: "ln-chips" }, h("span", { class: "ln-streak", role: "img" }, ico("flame", "ln-fl"), h("b", {}, "0"), h("span", { class: "ln-sl" }, "streak")), h("span", { class: "ln-tot" }, "0 XP"),
        h("details", { class: "ln-skills" }, h("summary", {}, "Skills"), h("div", { class: "ln-meters" })))),
    h("div", { class: "ln-pathwrap" }, h("p", { class: "ln-ph" }, h("b", {}, "Your path"), h("span", { class: "ln-ptxt" })), h("ol", { class: "ln-path", "aria-label": "Missions in this major" })),
    h("div", { class: "ln-stage" }),
    h("p", { class: "sr ln-live", "aria-live": "polite" }));
  hud();
  const done = G.done[ctx.id] || new Set(), first = C.data.missions.findIndex(M => !done.has(M.id));
  if (ctx.view === "task" || first < 0) { C.mi = Math.max(0, first); toTask(false); }
  else go(first);
  return true;
}
function unmount() { stopTimer(); offScene(); if (C && C.el) { C.el.replaceChildren(); C.el.hidden = true; } C = null; }
function spot(id) { const m = /^ls:(\d+)$/.exec(String(id)); if (!m || !C || !C.comp || !C.comp.tap || C.comp.el.dataset.locked) return false; C.comp.tap(+m[1]); return true; }
function taskDone(id) { if (G.taskDone[id]) return; G.taskDone[id] = true; if (C && C.id === id) { xpPop(XP.task); pathNodes(); } else G.xp += XP.task; }
function reset() { unmount(); Object.assign(G, { xp: 0, streak: 0, best: 0, skills: {}, done: {}, res: [], lastRecall: null, taskDone: {} }); }
function state() {
  const L = levelOf(G.xp);
  return { xp: G.xp, level: L.name, levelN: L.n, streak: G.streak, best: G.best, skills: SKILLS.map(([k, n]) => ({ k, n, v: Math.round(G.skills[k] || 0) })), results: G.res.slice(), missions: G.res.length };
}
function peek() { return C ? { major: C.id, mi: C.mi, mission: C.data.missions[C.mi].id, view: C.view, step: C.step, kind: C.kind || null, type: C.ptype || null, first: C.first } : null; }

window.TryLearn = { version: 1, has, mount, unmount, spot, taskDone, state, reset, peek, levelOf, SKILLS, meters: (box) => meters(box, true), go: i => go(i), toTask: () => toTask(true) };
})();
