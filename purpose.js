/* Tryversity v10 purpose pass. Loads lazily (purpose.js?v=10) when the first room opens.
   Every block says why the student is doing it and closes by recording what it tells them. A video is a card with one job.
   No request is made here: the video address only sits in a link that opens in a new tab when the student taps it. */
window.TryPurpose = (() => {
"use strict";
let H = null;
const el = (tag, attrs, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs || {})) { if (v == null || v === false) continue; if (k === "onclick") e.addEventListener("click", v); else e.setAttribute(k, v === true ? "" : v); } for (const k of kids.flat()) if (k != null && k !== false) e.append(k); return e; };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const words = t => String(t).trim().split(/\s+/).filter(Boolean).length;
const LABEL = "Why you are doing this";
const clipWhy = t => (words(`${LABEL}: ${t}`) <= 14 ? t : String(t).split(/\s+/).slice(0, 9).join(" "));

/* the lines, built from fields the room already has (never new long text) */
const WHY = {
  0: () => "To see the real work before you choose.",
  1: () => "To see which years excite or worry you.",
  2: () => "To test the work yourself, not just read.",
  3: () => "To check the work against real life.",
};
const STEPS = [ // the path: where the student is, and what each step is for (6 words or fewer)
  { st: 0, name: "See the work", for: "What you would do all day" },
  { st: 1, name: "Walk the years", for: "What each year asks of you" },
  { st: 2, name: "Learn the idea", for: "One idea the work runs on" },
  { st: 2, name: "Try the work", for: "Do it once, then judge it" },
  { st: 3, name: "See a real person", for: "Check the work against real life" },
  { st: 3, name: "Real universities", for: "Find where it is taught" },
];
function tells(R, st) { // what the student's own signals say, from data the room already holds; null = nothing yet
  const maj = R.room.major;
  if (st === 0) {
    const X = R.ex; if (!X || !X.started) return null;
    const p = Math.round(100 * X.cov.size / X.total);
    return `you stayed for ${p}% of the intro. ${p >= 60 ? "That is a sign of real curiosity." : p >= 30 ? "A mild pull so far." : "It did not hold you yet, which is useful to know."}`;
  }
  if (st === 1) {
    const n = R.subs.size, tot = Object.keys(R.room.subjects || {}).length; if (!n) return null;
    const names = [...R.subs].slice(0, 2).map(k => (R.room.subjects[k] || {}).name).filter(Boolean);
    return `you opened ${n} of ${tot} subjects${names.length ? `, starting with ${names.join(" and ")}` : ""}. What you open is your first interest signal.`;
  }
  if (st === 2) {
    if (R.phase !== "after") return null;
    const k = (R.k1 ? 1 : 0) + (R.k2 ? 1 : 0);
    return `you reached ${k} of 2 key ideas. ${k === 2 ? "The way of thinking came naturally." : k === 1 ? "It half clicked, which is normal for a first try." : "It did not click yet, so try the retry."}`;
  }
  if (st === 3) {
    const b = R.energy ? $(`#energy [data-act=energy][data-v="${R.energy}"]`) : null; if (!b) return null;
    const more = R.more == null ? "" : R.more ? ", and you want more of it" : ", and you do not want more yet";
    return `it felt "${b.textContent.trim()}"${more}${R.vid ? `. After the video you said: ${R.vid.say}` : ""}. Work that drains you is a warning, work that wakes you up is a clue.`;
  }
  return null;
}
function ensure(R) { // the why and tells lines of the four stations, made once and re-worded per room
  for (let st = 0; st < 4; st++) {
    const S = $(`#st${st}`); if (!S) continue;
    let w = $(".pp-why", S), t = $(".pp-tells", S);
    if (!w) { w = el("p", { class: "pp-why" }); const hd = $(".sthead", S); hd ? hd.after(w) : S.prepend(w); }
    if (!t) { t = el("p", { class: "pp-tells", "aria-live": "polite" }); const nx = $(":scope > .stnext", S) || $(":scope > .endrow, :scope > #endrow", S); nx ? nx.before(t) : S.append(t); }
    const wt = clipWhy(WHY[st](R)); if (w.dataset.t !== wt) { w.dataset.t = wt; w.replaceChildren(el("b", {}, LABEL + ": "), wt); }
  }
}
function paintTells(R) {
  for (let st = 0; st < 4; st++) {
    const t = $(`#st${st} .pp-tells`); if (!t) continue;
    const x = tells(R, st), key = (x || "") + "|" + R.room.major;
    if (t.dataset.k === key) continue; t.dataset.k = key;
    t.classList.toggle("pp-none", !x);
    t.replaceChildren(el("b", {}, `What this tells you about ${R.room.major}: `), x || "nothing yet. Do this step and it fills in.");
    if (x && (st === 2 || st === 3)) recordLeft(R, st); // these two have no "leave" moment worth waiting for, so they record when the signal exists
  }
}
function recordLeft(R, st) { // leaving a station writes (or updates) one note: the signal it gave
  const x = tells(R, st); if (x) H.noteSet(R, "pp" + st, `What this tells you about ${R.room.major}: ${x}`);
}

/* the path thread (phone only, see purpose.css) */
function thread(R) {
  let ol = $("#ppThread");
  if (!ol) { ol = el("ol", { class: "pp-thread", id: "ppThread", "aria-label": "Your path through this major" }); const s = $("#stepper"); s && s.after(ol); }
  const cur = R.st;
  const hasVid = !!(R.ppVids && R.ppVids.length);
  ol.replaceChildren(...STEPS.map(s0 => {
    const s = (!hasVid && s0.name === "See a real person") ? { st: 3, name: "Read a real day", for: "What the job feels like" } : s0;
    return el("li", { class: "pp-step" + (s.st === cur ? " cur" : s.st < cur ? " done" : ""), "aria-current": s.st === cur ? "step" : null },
      el("b", {}, s.name), el("span", {}, s.for));
  }));
}

/* the real day: reading becomes a choice */
function dayPick(R) {
  const ul = $("#rdList"); if (!ul) return;
  let p = $("#rdAsk"); if (!p) { p = el("p", { class: "pp-ask", id: "rdAsk" }, "Tap the line you would enjoy most."); ul.before(p); }
  R.dayPick = R.dayPick || null;
  $$("li", ul).forEach(li => {
    if (li.dataset.pp) return; li.dataset.pp = "1"; const txt = li.textContent;
    const b = el("button", { type: "button", class: "pp-pick", "aria-pressed": "false" }, txt);
    b.addEventListener("click", () => {
      $$(".pp-pick", ul).forEach(x => x.setAttribute("aria-pressed", String(x === b))); R.dayPick = txt;
      H.noteSet(R, "ppday", `From the real day, you picked: "${txt.replace(/\.$/, "")}".`);
    });
    li.replaceChildren(b);
  });
}

/* the video card: one job, one question, saved as a signal */
function videoCard(R) {
  let box = $("#ppVid"); if (box) box.remove();
  const vids = (R.room.videos || []).filter(v => v && !v.hidden && /^https:\/\//.test(v.url || "") && v.why && v.look && v.ask && Array.isArray(v.opts) && v.opts.length >= 2);
  R.ppVids = vids; if (!vids.length) return;
  const v = vids[0];
  box = el("section", { class: "card pp-vcard", id: "ppVid", "aria-labelledby": "ppVidH", hidden: true });
  const q = el("div", { class: "pp-vq", hidden: true },
    el("p", { class: "pp-vask", id: "ppVidQ" }, v.ask),
    el("div", { class: "pp-vopts", role: "group", "aria-labelledby": "ppVidQ" }, v.opts.map((o, i) => el("button", { type: "button", class: "btn pp-vopt", "data-pp-opt": i, "aria-pressed": "false", onclick: e => pick(R, v, i, e.currentTarget) }, o[0]))),
    el("p", { class: "pp-said small", hidden: true, "aria-live": "polite" }));
  const go = el("a", { class: "btn primary pp-vgo", href: v.url, target: "_blank", rel: "noopener noreferrer", onclick: () => { q.hidden = false; $(".pp-vwait", box).hidden = false; } }, `Watch, ${v.length || "short"}`);
  box.append(
    el("h4", { id: "ppVidH" }, "Watch a real person"),
    el("p", { class: "pp-vwhy" }, v.why),
    el("p", { class: "pp-vlook" }, el("b", {}, "Look for: "), v.look),
    el("p", { class: "pp-vmeta small" }, `Channel: ${v.channel || "official"}. Opens on another site, in a new tab.`),
    go,
    el("p", { class: "pp-vwait small", hidden: true }, "Back from the video? One question, one tap."),
    q);
  const day = $("#realday"); day ? day.before(box) : $("#st3").append(box);
  box.hidden = !(R.phase === "after" || R.ppUnlocked);
  if (R.vid) { const b = $(`[data-pp-opt="${R.vid.i}"]`, box); if (b) pick(R, v, R.vid.i, b, true); }
}
function pick(R, v, i, btn, quiet) {
  const box = btn.closest(".pp-vcard"); $$(".pp-vopt", box).forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
  const o = v.opts[i]; R.vid = { i, say: `"${o[0]}"`, lean: o[1] };
  const said = $(".pp-said", box); said.hidden = false; said.textContent = "Saved to your notes as a signal about " + R.room.major + ".";
  $(".pp-vq", box).hidden = false;
  H.noteSet(R, "ppvid", `After the video "${v.title}": you answered "${o[0]}" to: ${v.ask}`);
  H.signals(); paintTells(R);
}

function depthWhy(R) { // the guide's week and real-job blocks come from depth.js: one line above each
  [["dWeek", "To feel a normal week, not the brochure."], ["dReal", "To see the real job and where it leads."]].forEach(([id, t]) => {
    const e = document.getElementById(id); if (!e) return;
    let w = e.previousElementSibling; if (!w || !w.classList.contains("pp-why")) { w = el("p", { class: "pp-why pp-sec", "data-for": id }); e.before(w); w.replaceChildren(el("b", {}, LABEL + ": "), t); }
    w.hidden = e.hidden;
  });
}

const api = {
  host(h) { H = h; },
  room(R) { R.pp = R.pp || {}; ensure(R); dayPick(R); videoCard(R); thread(R); depthWhy(R); paintTells(R); R.ppSt = R.st; },
  station(R, i) { if (!H) return; const prev = R.ppSt; if (prev != null && prev !== i) recordLeft(R, prev); R.ppSt = i; ensure(R); thread(R); paintTells(R); depthWhy(R); },
  tick(R) { if (!H || !R || R.ppSt == null) return; paintTells(R); },
  after(R) { const b = $("#ppVid"); if (b) b.hidden = false; paintTells(R); },
  depth(R) { depthWhy(R); },
  unlock() { const R = H && H.pass().R; if (!R) return; R.ppUnlocked = true; const b = $("#ppVid"); if (b) b.hidden = false; },
};
return api;
})();
