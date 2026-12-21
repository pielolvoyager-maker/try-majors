/* Tryversity content: the rooms, Dalil's scripts, the map of each major, the explainers and Noor's replay. Data, no app logic.
   Rules for anyone editing: fictional people only; never invent universities, statistics, salaries or links; no em dashes.
   {{key}} or {{key|shown text}} marks a glossary word that Dalil explains (the key is in the room's terms).
   Real-people videos: add verified links only, as { title, channel, length, url }. Until then each list stays empty and the section is hidden. */
window.TRYVERSITY_CONTENT = (() => {
"use strict";

/* ===== Shapes shared by the explainers and the clinic tool (static SVG markup, never AI text) ===== */
const FOOT = "M128 0 L128 146 C124 170 104 186 96 204 C88 222 94 240 116 242 L334 242 C362 242 382 234 386 222 C388 210 378 202 362 198 C322 188 262 174 222 160 C202 152 194 140 192 118 L190 0 Z";
const FL = `<line class="xl" x1="24" y1="304" x2="616" y2="304"/>`;
const body = (x, c, y = 304) => `<circle class="${c}" cx="${x}" cy="${y - 92}" r="17"/><rect class="${c}" x="${x - 22}" y="${y - 72}" width="44" height="56" rx="17"/><rect class="${c}" x="${x - 16}" y="${y - 22}" width="12" height="22" rx="5"/><rect class="${c}" x="${x + 4}" y="${y - 22}" width="12" height="22" rx="5"/>`;
const per = (x, c, d, an = "rise") => `<g class="an ${an}" style="--d:${d}s">${body(x, c)}</g>`;
const bub = (x, y, w, t, d) => `<g class="an pop" style="--d:${d}s"><rect class="xp xo" x="${x}" y="${y}" width="${w}" height="40" rx="14"/><text class="xt" x="${x + w / 2}" y="${y + 26}" text-anchor="middle">${t}</text></g>`;
const pill = (x, y, w, t, d) => `<g class="an pop" style="--d:${d}s"><rect class="xa" x="${x}" y="${y}" width="${w}" height="40" rx="20"/><text class="xta" x="${x + w / 2}" y="${y + 26}" text-anchor="middle">${t}</text></g>`;
const tick = (x, y, d) => `<g class="an pop" style="--d:${d}s"><circle class="xa xo" cx="${x}" cy="${y}" r="22"/><path class="xtk" d="M${x - 10} ${y + 1} l7 7 l13 -15"/></g>`;
const card = (x, title, inner, d) => `<g class="an pop" style="--d:${d}s"><rect class="xp xo" x="${x}" y="92" width="160" height="186" rx="16"/><text class="xt xb" x="${x + 80}" y="128" text-anchor="middle">${title}</text>${inner}</g>`;
const hospital = (x, y) => `<rect class="xp xo" x="${x - 50}" y="${y - 62}" width="100" height="100" rx="6"/><rect class="xk" x="${x - 8}" y="${y - 48}" width="16" height="44" rx="3"/><rect class="xk" x="${x - 22}" y="${y - 34}" width="44" height="16" rx="3"/><rect class="xs xo" x="${x - 14}" y="${y + 10}" width="28" height="28" rx="3"/>`;
const hardhat = (x, y) => `<path class="xa xo" d="M${x - 46} ${y + 8} a46 46 0 0 1 92 0 z"/><rect class="xk" x="${x - 60}" y="${y + 4}" width="120" height="14" rx="7"/>`;
const folder = (x, y) => `<path class="xs xo" d="M${x - 50} ${y - 42} h36 l10 12 h54 v74 h-100 z"/><rect class="xp xo" x="${x - 40}" y="${y - 18}" width="80" height="44" rx="4"/>`;
function years(n, label, icon, endLabel) {
  const x0 = 70, gap = n === 6 ? 66 : 92, xe = x0 + gap * (n - 1);
  let s = `<line class="xl" x1="${x0}" y1="200" x2="${xe}" y2="200"/><text class="xt xb an fade" style="--d:.2s" x="${x0 - 20}" y="150">${label}</text>`;
  for (let i = 0; i < n; i++) s += `<g class="an pop" style="--d:${(.4 + i * .45).toFixed(2)}s"><circle class="xk" cx="${x0 + gap * i}" cy="200" r="20"/><text class="xkt" x="${x0 + gap * i}" y="206" text-anchor="middle">${i + 1}</text></g>`;
  const d = .4 + n * .45;
  s += `<path class="xl an draw" pathLength="1" style="--d:${d.toFixed(2)}s" d="M${xe + 28} 200 H${xe + 66}"/>`;
  return s + `<g class="an pop" style="--d:${(d + .6).toFixed(2)}s">${icon(xe + 130, 200)}<text class="xt xb" x="${xe + 130}" y="276" text-anchor="middle">${endLabel}</text></g>`;
}
const doodle = [
  (x, y) => `<circle class="xk" cx="${x}" cy="${y}" r="26"/>`,
  (x, y) => `<path class="xk" d="M${x} ${y - 28} L${x + 28} ${y + 22} H${x - 28} Z"/>`,
  (x, y) => `<path class="xk2" d="M${x - 34} ${y + 6} q17 -30 34 0 t34 0"/>`,
  (x, y) => `<rect class="xk" x="${x - 24}" y="${y - 24}" width="48" height="48" rx="12"/>`,
  (x, y) => `<text class="xq" x="${x}" y="${y + 24}" text-anchor="middle">S</text>`,
  (x, y) => `<path class="xk" d="M${x} ${y - 30} C${x} ${y - 30} ${x - 22} ${y - 4} ${x - 22} ${y + 8} a22 22 0 0 0 44 0 C${x + 22} ${y - 4} ${x} ${y - 30} ${x} ${y - 30} Z"/>`,
];

const ART = {
  /* Medicine: What doctors really do */
  "med.arrive": FL + `<rect class="xs xo" x="52" y="118" width="100" height="186" rx="8"/><rect class="xp xo" x="64" y="130" width="76" height="174" rx="4"/><circle class="xm" cx="126" cy="222" r="5"/>` +
    per(520, "xf", 1.4) + `<rect class="xs xo" x="392" y="236" width="204" height="30" rx="8"/><rect class="xp xo" x="402" y="216" width="66" height="24" rx="10"/><rect class="xm" x="398" y="266" width="10" height="38"/><rect class="xm" x="580" y="266" width="10" height="38"/>` +
    `<g class="an walk" style="--d:.2s">${body(262, "xk")}<rect class="xa xo" x="266" y="286" width="14" height="12" rx="3"/></g><circle class="xpr an pulse" cx="273" cy="292" r="16" style="--d:2.9s"/>`,
  "med.ask": FL + per(140, "xf", .1) + per(500, "xk", .1) + `<rect class="xa xo" x="504" y="286" width="14" height="12" rx="3"/>` +
    bub(182, 92, 200, "What happened?", .8) + bub(182, 142, 200, "When did it start?", 2.4) + bub(182, 192, 200, "What makes it worse?", 4) + bub(392, 108, 228, "I twisted it at football.", 5.6),
  "med.exam": `<g transform="translate(60 60)"><path class="xs xo" d="${FOOT}"/><ellipse class="xk xsw" cx="206" cy="166" rx="40" ry="24"/><ellipse class="xm" cx="164" cy="150" rx="13" ry="15"/></g>` +
    `<g class="an drop" style="--d:.8s"><rect class="xf" x="190" y="124" width="90" height="40" rx="16"/><rect class="xf" x="194" y="156" width="14" height="40" rx="7"/><rect class="xf" x="212" y="156" width="14" height="46" rx="7"/><rect class="xf" x="230" y="156" width="14" height="40" rx="7"/></g>` +
    `<circle class="xpr an pulse" cx="219" cy="210" r="16" style="--d:1.8s"/>` + pill(470, 96, 120, "Look", 2.6) + pill(470, 148, 120, "Press", 3.6) + pill(470, 200, 120, "Move", 4.6),
  "med.test": `<rect class="xf" x="80" y="96" width="220" height="168" rx="16"/><rect class="xscr" x="100" y="114" width="180" height="114" rx="8"/>` +
    `<g class="an fade" style="--d:.6s"><path class="xbone" d="M150 214 L178 150 M178 150 l-10 -16 M178 150 l14 -8 M212 214 L224 136"/></g><rect class="xm" x="130" y="264" width="120" height="14" rx="4"/>` +
    `<circle class="xp xo" cx="440" cy="160" r="62"/><line class="xl" x1="440" y1="160" x2="440" y2="120"/><line class="xl an spin" x1="440" y1="160" x2="478" y2="160" style="--d:0s;transform-origin:440px 160px"/><circle class="xk" cx="440" cy="160" r="7"/>` +
    `<text class="xt an fade" style="--d:1.4s" x="440" y="250" text-anchor="middle">Every test costs time</text>` + pill(354, 274, 172, "Only when needed", 2.6),
  "med.decide": `<rect class="xp xo" x="64" y="92" width="220" height="200" rx="14"/><text class="xt xb" x="86" y="128">Checklist</text>` +
    [0, 1, 2].map(i => `<rect class="xs xo" x="86" y="${150 + i * 44}" width="24" height="24" rx="5"/><rect class="xs" x="122" y="${156 + i * 44}" width="140" height="12" rx="6"/><path class="xtk2 an draw" pathLength="1" style="--d:${(.6 + i * .9).toFixed(1)}s" d="M90 ${162 + i * 44} l7 7 l12 -15"/>`).join("") +
    `<path class="xl" d="M330 300 C380 250 430 232 450 200"/><path class="xl" d="M450 200 C430 160 400 130 372 112"/><path class="xl" d="M450 200 C480 160 520 130 556 112"/><path class="xk2 an draw" pathLength="1" style="--d:3.8s" d="M330 300 C380 250 430 232 450 200 C480 160 520 130 556 112"/>` +
    `<g class="an pop" style="--d:3s"><rect class="xs xo" x="318" y="72" width="108" height="38" rx="19"/><text class="xt" x="372" y="97" text-anchor="middle">Plan A</text></g>` +
    `<g class="an pop" style="--d:3s"><rect class="xk" x="502" y="72" width="108" height="38" rx="19"/><text class="xkt" x="556" y="97" text-anchor="middle">Plan B</text></g>`,
  "med.explain": FL + per(130, "xf", .1) + per(510, "xk", .1) +
    `<g class="an pop" style="--d:.6s"><rect class="xp xo" x="176" y="70" width="276" height="172" rx="18"/><path class="xp xo" d="M196 241 l-18 26 l40 -26"/></g>` +
    pill(204, 92, 220, "The plan", 1.4) + pill(204, 140, 220, "Why", 2.4) + pill(204, 188, 220, "What to watch for", 3.4) + `<path class="xsm an fade" style="--d:4.6s" d="M501 214 q9 9 18 0"/>`,
  "med.path": years(6, "Medical school", hospital, "Training in hospital"),

  /* Engineering: Engineers turn rules into things that work */
  "eng.problem": FL + `<rect class="xs xo" x="330" y="86" width="280" height="218" rx="6"/><rect class="xf" x="330" y="86" width="280" height="22"/>` +
    `<rect class="xm" x="290" y="292" width="100" height="12"/><rect class="xm" x="310" y="280" width="80" height="12"/><rect class="xm" x="330" y="268" width="60" height="12"/>` +
    `<rect class="xp xo" x="390" y="160" width="64" height="108" rx="4"/><circle class="xm" cx="442" cy="214" r="4"/>` +
    `<g class="an rise" style="--d:.4s"><circle class="xl" cx="150" cy="282" r="22"/><circle class="xk" cx="150" cy="210" r="15"/><rect class="xk" x="134" y="226" width="34" height="44" rx="12"/><rect class="xk" x="160" y="256" width="40" height="12" rx="6"/></g>` +
    `<text class="xq an pop" style="--d:1.8s" x="236" y="200">?</text>`,
  "eng.limits": card(60, "Rules", `<text class="xbig" x="140" y="214" text-anchor="middle">1:12</text>`, .3) +
    card(240, "Space", `<rect class="xa xo" x="262" y="190" width="116" height="34" rx="4"/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<line class="xl" x1="${272 + i * 16}" y1="190" x2="${272 + i * 16}" y2="${i % 2 ? 200 : 208}"/>`).join(""), 1.6) +
    card(420, "Budget", `<circle class="xa xo" cx="478" cy="222" r="20"/><circle class="xa xo" cx="500" cy="204" r="20"/><circle class="xa xo" cx="522" cy="222" r="20"/>`, 2.9),
  "eng.calc": `<path class="xk xsw an fade" style="--d:1s" d="M96 276 L540 240 L540 276 Z"/><path class="xl an draw" pathLength="1" style="--d:.3s" d="M96 276 H540 V240 Z"/>` +
    `<text class="xt an fade" style="--d:1.6s" x="318" y="304" text-anchor="middle">12 cm along</text><text class="xt an fade" style="--d:2.4s" x="550" y="264">1 cm up</text>` +
    pill(236, 116, 168, "1 : 12", 3.4) + `<text class="xt an fade" style="--d:4.4s" x="320" y="196" text-anchor="middle">A rule becomes a real size</text>`,
  "eng.options": card(60, "Beam", `<rect class="xm" x="90" y="196" width="12" height="54"/><rect class="xm" x="178" y="196" width="12" height="54"/><rect class="xk" x="80" y="184" width="120" height="14" rx="3"/>`, .3) +
    card(240, "Arch", `<path class="xk2" d="M262 250 Q320 140 378 250"/><rect class="xk" x="256" y="176" width="128" height="12" rx="3"/>`, 1.4) +
    card(420, "Truss", `<rect class="xk" x="436" y="226" width="128" height="12" rx="3"/><path class="xk2" d="M440 226 L470 180 L500 226 L530 180 L560 226 M470 180 H530"/>`, 2.5) +
    tick(394, 98, 3.6) + pill(232, 290, 176, "Fits the limits", 4.2),
  "eng.build": FL + `<rect class="xm an rise" style="--d:.3s" x="150" y="224" width="40" height="80"/><rect class="xm an rise" style="--d:.9s" x="450" y="224" width="40" height="80"/>` +
    `<rect class="xk an rise" style="--d:1.5s" x="128" y="206" width="384" height="20" rx="4"/><path class="xl an draw" pathLength="1" style="--d:2.1s" d="M136 206 V184 H504 V206"/>` +
    `<g class="an drop" style="--d:3s"><rect class="xf" x="286" y="150" width="68" height="40" rx="6"/><text class="xkt" x="320" y="176" text-anchor="middle">Load</text></g>` +
    tick(560, 120, 4.2) + pill(470, 160, 140, "Tested", 4.6),
  "eng.path": years(4, "Civil engineering", hardhat, "Site experience"),

  /* Design: Design starts with people, not pictures */
  "des.brief": `<g class="an rise" style="--d:.2s"><rect class="xp xo" x="180" y="70" width="240" height="250" rx="10"/><text class="xt xb" x="204" y="110">Brief</text></g>` +
    [0, 1, 2, 3].map(i => `<path class="xl2 an draw" pathLength="1" style="--d:${(.8 + i * .5).toFixed(1)}s" d="M204 ${146 + i * 38} H${i % 2 ? 360 : 396}"/>`).join("") +
    pill(450, 104, 150, "What", 2.8) + pill(450, 156, 150, "Who for", 3.6) + pill(450, 208, 150, "Budget", 4.4),
  "des.who": FL + per(210, "xk", .3, "pop") + per(320, "xf", .9, "pop") + per(430, "xm", 1.5, "pop") + pill(190, 74, 260, "Who is it for?", 2.3) + pill(170, 128, 300, "Students on a break", 3.6),
  "des.sketch": [[160, 120], [320, 120], [480, 120], [160, 244], [320, 244], [480, 244]].map(([x, y], i) =>
    `<g class="an pop" style="--d:${(.3 + i * .55).toFixed(2)}s"><rect class="xp xo" x="${x - 70}" y="${y - 52}" width="140" height="104" rx="10"/>${doodle[i](x, y)}</g>`).join("") +
    `<path class="xk2 an draw" pathLength="1" style="--d:4s" d="M262 80 L378 160 M378 80 L262 160"/><path class="xk2 an draw" pathLength="1" style="--d:4.6s" d="M102 204 L218 284 M218 204 L102 284"/>`,
  "des.choose": `<rect class="xp xo xdim" x="56" y="112" width="120" height="96" rx="10"/><rect class="xp xo xdim" x="464" y="112" width="120" height="96" rx="10"/>` +
    `<g class="an pop" style="--d:.3s"><rect class="xp xo" x="220" y="70" width="200" height="200" rx="16"/><circle class="xk" cx="320" cy="170" r="62"/><circle class="xp" cx="320" cy="170" r="48"/>` +
    [0, 60, 120].map(a => { const r = a * Math.PI / 180, dx = (48 * Math.cos(r)).toFixed(1), dy = (48 * Math.sin(r)).toFixed(1); return `<line class="xk2" x1="${320 - dx}" y1="${170 - dy}" x2="${320 + +dx}" y2="${170 + +dy}"/>`; }).join("") + `</g>` +
    tick(412, 80, 1.6) + pill(220, 290, 200, "The one that fits", 2.6),
  "des.test": `<path class="xp xo" d="M116 112 H264 L248 300 H132 Z"/><rect class="xp xo" x="108" y="96" width="164" height="18" rx="6"/><circle class="xk" cx="190" cy="200" r="36"/>` +
    `<g class="an pop" style="--d:.5s"><circle class="xl" cx="236" cy="106" r="30"/><path class="xl" d="M258 128 l26 26"/></g>` +
    [110, 190, 270].map((y, i) => `<g class="an pop" style="--d:${(1.2 + i * .9).toFixed(1)}s"><circle class="xm" cx="400" cy="${y}" r="24"/><circle class="xp" cx="392" cy="${y - 4}" r="3"/><circle class="xp" cx="408" cy="${y - 4}" r="3"/></g>`).join("") +
    tick(470, 110, 2) + tick(470, 190, 2.9) + `<g class="an pop" style="--d:3.8s"><circle class="xs xo" cx="470" cy="270" r="22"/><text class="xt xb" x="470" y="277" text-anchor="middle">?</text></g>` + pill(500, 250, 120, "Too small", 4.4),
  "des.refine": `<g class="an pop" style="--d:.3s"><circle class="xk" cx="130" cy="170" r="54"/><circle class="xa" cx="130" cy="170" r="36"/><circle class="xf" cx="112" cy="156" r="10"/><circle class="xf" cx="148" cy="184" r="8"/><rect class="xm" x="86" y="236" width="88" height="10" rx="5"/></g>` +
    `<path class="xl an draw" pathLength="1" style="--d:1.2s" d="M200 170 H250 m-12 -10 l12 10 l-12 10"/>` +
    `<g class="an pop" style="--d:1.8s"><circle class="xk" cx="320" cy="170" r="54"/><circle class="xp" cx="320" cy="170" r="36"/></g>` +
    `<path class="xl an draw" pathLength="1" style="--d:2.7s" d="M390 170 H440 m-12 -10 l12 10 l-12 10"/>` +
    `<g class="an pop" style="--d:3.3s"><circle class="xk" cx="510" cy="170" r="54"/></g>` +
    `<text class="xt an fade" style="--d:.8s" x="130" y="272" text-anchor="middle">Busy</text><text class="xt an fade" style="--d:2.2s" x="320" y="272" text-anchor="middle">Better</text><text class="xt an fade" style="--d:3.7s" x="510" y="272" text-anchor="middle">Works anywhere</text>`,
  "des.path": years(4, "Visual communication", folder, "Portfolio"),
};

/* ===== The neighbor major (shown from Design and Engineering) ===== */
const ARCH = {
  name: "Architecture", years: "About 5 years",
  subs: ["A design studio every semester", "Building technology", "Structures", "History of architecture", "Environmental design", "Graduation project"],
  explain: "Architecture is designing buildings and spaces that work for people and stand up safely. You mix drawing and big ideas with maths, materials and building rules. It's like designing a whole house for a family: how it looks, how they move through it, and how it stays cool in summer.",
};

/* ===== The three rooms ===== */
const ROOMS = [{
  id: "med", place: "Clinic", major: "Medicine", dims: ["I", "S"],
  mentor: ["Prof. Hana", "Emergency medicine professor (fictional)", "PH"],
  persona: "You are Prof. Hana, an emergency medicine professor (fictional). The student is your student doctor for one short case.",
  task: "Omar, 24, twisted his ankle playing football an hour ago. It's swollen and he's limping. The X-ray queue is two hours long. Examine his ankle, then decide: does Omar need an X-ray?",
  open: "Welcome to the clinic. I'm Prof. Hana, and you're my student doctor today. Omar is in bed 3 with a swollen ankle. Before anyone goes to X-ray, we examine: press where it matters and see if he can walk. Then you make the call.",
  keys: "1) examine before deciding: press the four bony spots (the back edges of the outer and inner ankle bones, the base of the 5th metatarsal, the navicular) and check that he can walk four steps; 2) decide no X-ray, because he walked and no bony spot hurt (probably a sprain).",
  kl: ["examined before deciding: the bony spots and the walk test", "made the no X-ray call"],
  hints: ["Think like a detective: press the bony edges of the ankle and the foot, on both sides, and see if he can walk.", "He walked four steps and no bony spot hurt. Does that make a break likely or unlikely?"],
  coach: { tip: "Doctors don't guess. They examine first, use short tested rules, then explain them kindly.",
    retry: "New patient: Lina, 31, rolled her foot stepping off a bus. Examine her, then make the call.",
    ok: "Right: the base of the fifth metatarsal hurt, so by the same rules she needs an X-ray.",
    no: "Pressing the base of the fifth metatarsal hurt, and that is one of the four spots. By the rules, that means an X-ray.",
    miss: "One of the four bony spots hurts on Lina. Press all four before you decide." },
  explainer: { title: "What doctors really do", scenes: [
    { id: "arrive", t: "A patient arrives", secs: 8, cap: "A patient arrives. A doctor starts with the person in front of them, not with a machine." },
    { id: "ask", t: "Ask", secs: 9, cap: "First they ask: what happened, when, and what makes it worse? This story is called the history." },
    { id: "exam", t: "Examine", secs: 9, cap: "Then they examine with their hands and eyes: look, press gently, check how it moves." },
    { id: "test", t: "Test only when needed", secs: 9, cap: "Tests like X-rays help, but only when the answer could change what happens next." },
    { id: "decide", t: "Decide", secs: 9, cap: "Then they decide, often with some doubt left. Short, tested rules help them choose well." },
    { id: "explain", t: "Explain", secs: 9, cap: "Last, they explain the plan so the patient understands it and feels safe." },
    { id: "path", t: "The path", secs: 8, cap: "About 6 years of study, then training in hospital." }] },
  map: {
    span: "Usually about 6 years after school in the UAE, then a 1-year {{internship}}, then several years of specialty training.",
    school: ["Biology", "Chemistry", "Physics", "Math", "English"],
    years: [
      { label: "Years 1-2", name: "Foundations", subs: ["anatomy", "physiology", "biochem", "histology", "ethics"] },
      { label: "Year 3", name: "How disease works", subs: ["pathology", "pharma", "micro", "clinical"] },
      { label: "Years 4-6", name: "Hospital {{rotations}}", subs: ["internal", "surgery", "peds", "obgyn", "psych", "emerg", "family"] }],
    after: ["{{licensing|Licensing exam}}", "{{internship|Internship}}", "{{residency|Residency}}"],
    careers: ["Hospital doctor", "Surgeon", "Family doctor", "Emergency doctor", "Researcher", "Public health"],
    neighbor: false },
  subjects: {
    anatomy: { name: "Anatomy", what: "The map of the human body: every bone, muscle, nerve and organ, and where it sits.", do: "You learn the body's structures from models, scans and often dissection, then test yourself on them.", q: "Name the two bones of the lower leg. Which one forms the outer ankle bump?", ex: "It's like learning the street map of a city before you can give anyone directions." },
    physiology: { name: "Physiology", what: "How the body works: how the heart pumps, the lungs breathe and the kidneys clean the blood.", do: "You study how organs work together and measure things like heart rate and breathing in the lab.", q: "Why does your heart beat faster when you run?", ex: "If anatomy is the parts of a car, physiology is how the engine actually runs." },
    biochem: { name: "Biochemistry", what: "The chemistry inside cells: how food turns into energy and how the body builds what it needs.", do: "You learn the main chemical pathways and what happens when one step breaks.", q: "Where does the energy in a banana go after you eat it?", ex: "It's like following a recipe step by step and seeing what happens if one step goes wrong." },
    histology: { name: "Histology", what: "Tissues under the microscope: what healthy skin, muscle and organs look like up close.", do: "You look at thin slices of tissue under a microscope and learn to recognise them.", q: "Under the microscope, how can you tell muscle from skin?", ex: "It's like zooming in on a photo until you can see each pixel." },
    ethics: { name: "Medical ethics and communication", what: "How to do the right thing for patients and how to talk with them clearly and kindly.", do: "You practise conversations with actors, discuss real dilemmas and learn about consent and privacy.", q: "A patient refuses a treatment you think they need. What do you do?", ex: "Think of explaining bad news to a friend: what you say matters, and how you say it matters too." },
    pathology: { name: "Pathology", what: "What goes wrong in disease: how and why tissues and organs get sick.", do: "You link changes in the body to symptoms, often by studying tissue samples.", q: "Why does an infected cut turn red, warm and swollen?", ex: "It's like a mechanic working out why a car broke down, not just that it did." },
    pharma: { name: "Pharmacology", what: "How medicines work, how the body handles them, and why the dose matters.", do: "You learn the main groups of medicines, what they do and their side effects.", q: "Why do some medicines need to be taken three times a day?", ex: "It's like knowing which key opens which lock, and what else that key might open by accident." },
    micro: { name: "Microbiology", what: "Bacteria, viruses and fungi: the germs that cause infections, and how we fight them.", do: "You grow and identify germs in the lab and learn how antibiotics and vaccines work.", q: "Why don't antibiotics work on a cold?", ex: "It's like learning who the troublemakers in a crowd are, and which guard can stop each one." },
    clinical: { name: "Clinical skills", what: "The hands-on skills of a doctor: taking a history, examining patients and simple procedures.", do: "You practise on models and with classmates: listening to hearts, checking blood pressure.", q: "Someone has a headache. What questions would you ask first?", ex: "It's like learning to drive: you know the theory, now you practise until it feels natural." },
    internal: { name: "Internal medicine", what: "Finding and treating illnesses of the body's organs in adults, like the heart, lungs and kidneys.", do: "On the ward you see patients each morning with a team and present their cases.", q: "A patient is breathless and has swollen ankles. Which organs might be involved?", ex: "It's like a detective with many suspects: the clues point to one organ." },
    surgery: { name: "Surgery", what: "Treating problems by operating: fixing, removing or repairing parts of the body.", do: "You join operations, learn to scrub in and hold instruments, and see patients before and after.", q: "Why do surgeons count every swab before they close a wound?", ex: "It's like a careful repair job: plan first, then work with steady hands." },
    peds: { name: "Pediatrics", what: "Medicine for babies, children and teenagers, who are not just small adults.", do: "You examine children, talk with parents and learn how children grow and develop.", q: "How would you examine a scared four-year-old?", ex: "It's like explaining a game to a little cousin: you change how you talk and what you expect." },
    obgyn: { name: "Obstetrics and gynecology", what: "Care for women's health, pregnancy and childbirth.", do: "You follow pregnancy check-ups and learn how babies are delivered safely.", q: "What would you check at a routine pregnancy visit?", ex: "It's like looking after two people at once: the mother and the baby." },
    psych: { name: "Psychiatry", what: "Mental health: understanding and treating conditions like depression and anxiety.", do: "You talk with patients, learn to assess mood and thinking, and see how treatment helps.", q: "How is feeling sad for a day different from depression?", ex: "Think of a doctor for thoughts and feelings, who listens as carefully as others examine." },
    emerg: { name: "Emergency medicine", what: "Treating people who arrive suddenly ill or injured, and deciding who needs help first.", do: "You work shifts in the emergency department and assess new patients quickly.", q: "Three patients arrive at once. Who do you see first, and why?", ex: "It's like sorting a busy queue by who needs help most, not by who came first." },
    family: { name: "Family medicine", what: "Long-term care for people of all ages in the community, from check-ups to ongoing conditions.", do: "You see patients in a clinic, one after another, and follow them over time.", q: "Someone keeps coming back with headaches. What might you look for?", ex: "It's like being the family's go-to person who knows their whole story." } },
  terms: {
    history: ["the history", "In medicine, the history is the patient's story: what happened, when it started, and what makes it better or worse. Doctors often find the answer here before any test. Think of a friend telling you exactly how they fell off their bike."],
    ottawa: ["Ottawa ankle rules", "A short checklist doctors use after an ankle injury. If the patient can take four steps and none of four bony spots hurts when pressed, a break is very unlikely, so no X-ray is needed. It's like checking a phone turns on and charges before sending it for repair."],
    malleolus: ["malleolus", "The bony bump on each side of your ankle. The outer one is the end of the fibula, the inner one the end of the tibia, your shin bone. Touch your own ankle: those two knobs are the malleoli."],
    metatarsal: ["metatarsal", "The five long bones in the middle of your foot, one leading to each toe. The base of the fifth is the bump halfway along the outer edge of your foot. Run a finger along the outside of your foot to find it."],
    navicular: ["navicular", "A small boat-shaped bone on the inner side of your foot, just in front of the ankle. Feel the bump on the inside of your foot, below and in front of your inner ankle bone."],
    sprain: ["sprain", "A sprain is a stretched or torn ligament, the strong band that holds bones together at a joint. It hurts and swells, but the bone is fine. It's like overstretching an elastic band: sore and loose, but not snapped."],
    internship: ["internship", "After medical school, the internship is a year working in hospital as a junior doctor, under supervision, moving between departments. It's like your first job after training, with a senior checking your work."],
    residency: ["residency", "Residency is the training to become a specialist, such as a surgeon or a children's doctor. It takes several years in hospital, learning on the job. It's like an apprenticeship for one type of medicine."],
    licensing: ["licensing exam", "An exam you pass before you're allowed to work as a doctor in a country. It checks that you're safe to treat patients. It's like a driving test, but for medicine."],
    rotations: ["rotations", "In the later years, students rotate through hospital departments for a few weeks each, like surgery or pediatrics. It's like trying each position on a sports team before you pick yours."] },
  dalil: {
    lead: [
      ["Hi, I'm Dalil, your guide. Medicine starts here: a one-minute explainer about what doctors really do.", "Press Play. Turn on Read aloud if you'd like me to narrate."],
      ["This is the whole path through medical school, year by year. Tap any subject to see what you'd actually do in it.", "Open a few subjects that catch your eye, then go to station 3."],
      ["Now you do the work. Prof. Hana will watch you examine Omar's ankle. Press the spots that matter and ask him to walk.", "Examine first, then make the call: X-ray or no X-ray, with one line why."],
      ["Real life: what a doctor's day is actually like. Then tell me honestly how this room felt.", "Read the day, rate your energy, then move on."]],
    done3: ["Nice work. Prof. Hana used the {{ottawa}}, and the Coach has one tip and a short retry with a new patient.", "Try the retry or skip it, then go to station 4."],
    retry: ["New patient, same rules, different findings.", "Examine Lina, choose your call, then press Check my call."],
    quick: ["Quick path: you're in the Clinic, at station 3. Omar hurt his ankle, and you decide if he needs an X-ray.", "Press the numbered spots on his ankle, ask him to walk, then make the call. Stations 1 and 2 are one tap away above."],
    asks: [
      ["Is it really 6 years of study?", "Usually about 6 years of medical school after high school in the UAE, then a 1-year internship, then several years of specialty training. The exact names and years vary by university and country, so check each program.", /year|long|study|how much time/i],
      ["Do doctors work nights?", "Often, especially in training. Hospitals never close, so shifts rotate through nights and weekends. Some paths, like family medicine in a clinic, have more regular hours later on.", /night|shift|weekend|sleep/i],
      ["Which school subjects matter most?", "Biology and Chemistry matter most, with Physics, Math and English close behind. Entry rules vary by university, so check each one. Beyond grades, being curious about people and calm under pressure helps a lot.", /school|subject|grade|biology|chemistry/i]] },
  tool: {
    name: "Ankle exam",
    points: [
      ["latMall", "outer", 37, 58.5, "Back edge of the outer ankle bone", true, "That's the back edge of the {{malleolus|lateral malleolus}}, the outer ankle bone. It's the lower end of the fibula, the thin bone of the lower leg."],
      ["meta5", "outer", 65.5, 87, "Base of the 5th metatarsal", true, "That's the base of the fifth {{metatarsal}}: the bump halfway along the outer edge of the foot."],
      ["front", "outer", 53.5, 65, "Front of the ankle", false, "That's the front of the ankle: soft tissue and ligaments, not bone. Pain here fits a {{sprain}}."],
      ["medMall", "inner", 61, 54.6, "Back edge of the inner ankle bone", true, "That's the back edge of the {{malleolus|medial malleolus}}, the inner ankle bone. It's the lower end of the tibia, your shin bone."],
      ["navic", "inner", 38.5, 72, "Navicular", true, "That's the {{navicular}}, a small boat-shaped bone on the inner side of the foot."],
      ["heel", "inner", 75, 85, "Heel", false, "That's the heel bone, the calcaneus. It's not one of the four spots in the ankle rules."]],
    patients: [
      { name: "Omar", sub: "24, twisted ankle at football", intro: "Omar is on bed 3. His ankle is swollen at the front.", tender: ["front"], walk: "Omar takes four steps, limping, but he does it.", walkShort: "he can, limping",
        says: { latMall: "That's okay. Just pressure.", meta5: "Fine there.", front: "Ow! Yes, that's sore.", medMall: "No, that doesn't hurt.", navic: "Nope, that's fine.", heel: "That's fine." } },
      { name: "Lina", sub: "31, rolled her foot stepping off a bus", intro: "Lina is on bed 5. Her foot is swollen along the outer edge.", tender: ["meta5"], walk: "Lina takes four steps, limping badly, but she does it.", walkShort: "she can, limping",
        says: { latMall: "That's okay.", meta5: "Ah! That really hurts, right there.", front: "A little sore.", medMall: "No pain there.", navic: "That's fine.", heel: "Fine." } }],
    react: {
      firstKey: "Good, you went for the bony edges. There are four spots that matter, on both sides.",
      decoy_front: "Sore at the front, the soft part. That's ligament, which fits a sprain. Does it tell you about a break, though?",
      decoy_heel: "The heel is fine. It's not one of the spots that tells us about a break.",
      allKeys: "All four bony spots checked, and none of them hurt. Can he walk?",
      walk: "Four steps, limping, but he did it. That matters.",
      xrayEarly: "Hold on. The X-ray queue is two hours long. What have you found that makes you want one?",
      xrayLate: "You've examined him. Does he really need it? Make your call below.",
      xrayAgain: "The queue is still two hours. Finish the exam first, then decide.",
      r_sore: "Sore right there, on a bony spot. What do the rules say now?",
      r_walk: "She managed four steps. Weigh that with what you pressed." },
    wrapYes: "That's the call I'd make. ",
    wrapNo: "I see why you'd want to be sure, but let's look at the rule. ",
    wrap: "Doctors use a tested checklist here, the Ottawa ankle rules: if the patient can walk four steps and none of the four bony spots hurts when pressed, a break is very unlikely, so no X-ray. Omar most likely has a sprain: rest, ice, a support bandage, keep it raised, and come back if he can't walk on it.",
    wrapEnd: ["You just saved him two hours in the queue.", "Next time, the rule can save a patient two hours in the queue."],
    rule: "X-ray if one of the four bony spots hurts, or if the patient can't take four steps. Otherwise a break is very unlikely.",
    notes: [["You examined before deciding: the bony spots and the walk test.", "Next time, press all four bony spots and ask him to walk before you decide."],
      ["You made the call with the evidence: no X-ray, likely a sprain.", "The X-ray felt safer, but the exam already answered the question. Trust the tested rule."]] },
  day: ["doctors", ["Talking with patients, examining them and writing notes.", "Ordering and reading tests, then deciding with incomplete information.", "Long shifts with nights and weekends, especially in training.", "The best part: someone leaves feeling better because of you."],
    "About 6 years of medical school after high school, then an internship year and several years of specialty training."],
  videos: [ // official channels, checked with YouTube oEmbed on 8 Dec 2026
    { title: "A Day in the Life of a Med School Student", channel: "Duke University", url: "https://www.youtube.com/watch?v=SgCvEfA4YdI", length: "about 9 min", why: "See one whole med-student day, so you can tell if you could live it.", look: "Count how much of the day is patients, and how much is studying.", ask: "Could you picture yourself in that day?", opts: [["Yes, most of it", 1, "could picture the day"], ["Parts of it", 0, "could picture parts of the day"], ["Not really", -1, "could not picture the day"]] },
  ],
}, {
  id: "eng", place: "Site office", major: "Engineering", dims: ["R", "I"],
  mentor: ["Eng. Karim", "Project engineer, your boss (fictional)", "EK"],
  persona: "You are Eng. Karim, a project engineer (fictional) and the student's boss for one morning on a real school project. When you talk about their maths, say 'your answer', not 'your number'.",
  task: "A school needs a wheelchair ramp to its main door, 60 cm above the ground. Safety rule: a ramp may rise at most 1 cm for every 12 cm of length (1:12). Design the ramp, then deal with a real-world twist.",
  open: "Morning! You're on my team today. The school wants a wheelchair ramp up to the main door, 60 cm high. The rule is 1 in 12: every 1 cm up needs 12 cm of ramp. Set the length in the designer and submit it when you're sure.",
  keys: "1) the ramp length is 60 x 12 = 720 cm (7.2 m); 2) with only 5 m of space, turn the ramp into shorter runs with a flat landing (an L-turn fits), or use a platform lift.",
  kl: ["found the length, about 7.2 metres", "made it fit in 5 metres and still pass 1:12"],
  hints: ["Every 1 cm up needs 12 cm of ramp. So 60 cm up needs 60 times 12.", "Who says a ramp has to be straight? Try the Landing and turn options and watch the plan."],
  coach: { tip: "Engineers always write units and check the answer makes sense: 7.2 metres is about one and a half cars.",
    retry: "The back door is 45 cm up, with the same 5 metres of space. Design that ramp.",
    ok: "Spot on: 45 x 12 = 540 cm, 5.4 metres, and it fits in the space.",
    steep: "Check it: 45 x 12 = 540 cm, so the ramp needs at least 5.4 metres.",
    fit: "It passes 1 in 12, but it doesn't fit in 5 metres. Try a turn with a landing." },
  explainer: { title: "Engineers turn rules into things that work", scenes: [
    { id: "problem", t: "A problem", secs: 9, cap: "It starts with a problem: a school door that a wheelchair cannot reach." },
    { id: "limits", t: "The limits", secs: 9, cap: "Then the limits: safety rules, the space you have, and the budget." },
    { id: "calc", t: "Calculate", secs: 10, cap: "Engineers calculate. A rule like 1 in 12 becomes a real size: how long, how strong, how steep." },
    { id: "options", t: "Options", secs: 9, cap: "There is rarely one answer, so they sketch options and test each one against the limits." },
    { id: "build", t: "Build and test", secs: 10, cap: "Then it gets built and tested in the real world, and they fix what doesn't work." },
    { id: "path", t: "The path", secs: 8, cap: "Civil engineering: usually 4 years of study, then real site experience." }] },
  map: {
    span: "Civil engineering, usually 4 years. Year 1 is shared by most branches of engineering.",
    school: ["Math", "Physics", "Chemistry", "English"],
    years: [
      { label: "Year 1", name: "Shared start", subs: ["calculus", "mechanics", "chem", "prog", "cad"] },
      { label: "Year 2", name: "Forces and data", subs: ["statics", "materials", "dynamics", "survey", "stats"] },
      { label: "Year 3", name: "Civil core", subs: ["structural", "fluids", "soils", "concrete", "transport"] },
      { label: "Year 4", name: "Design and practice", subs: ["steel", "construction", "electives", "capstone", "eintern"] }],
    after: ["{{register|Register as an engineer}} where you work", "Build site experience"],
    careers: ["Structural engineer", "Site or project engineer", "Transport planner", "Water engineer", "Construction manager"],
    neighbor: true },
  subjects: {
    calculus: { name: "Calculus", what: "The maths of change: how things grow, shrink or move, moment by moment.", do: "You solve problems about rates of change and areas, the tools behind most engineering maths.", q: "A tank fills faster and faster. How fast is it filling right now?", ex: "It's like a car's speedometer: it shows how fast you're going right now, not on average." },
    mechanics: { name: "Physics (mechanics)", what: "How forces make things move or stay still.", do: "You solve problems about forces, motion and energy, and test them in labs.", q: "Why does a heavy truck need longer to stop than a car?", ex: "It's like knowing why a football curves or why a moving bike stays upright." },
    chem: { name: "Chemistry", what: "What materials are made of and how they react, for example why steel rusts.", do: "You study reactions and materials in lectures and labs.", q: "Why does salty water make steel rust faster?", ex: "It's like knowing why a cut apple turns brown." },
    prog: { name: "Programming", what: "Writing instructions a computer can follow, to calculate and test designs fast.", do: "You write small programs that solve engineering problems, like checking a beam many times over.", q: "Write the steps to find the tallest of 100 buildings in a list.", ex: "It's like writing a recipe so exact that a robot could cook it." },
    cad: { name: "Engineering drawing (CAD)", what: "Drawing plans precisely on the computer, so anyone can build from them.", do: "You draw parts and buildings in 2D and 3D software with exact measurements.", q: "Draw the plan of a 4 by 5 metre room with one door and one window.", ex: "It's like the instructions in a flat-pack furniture box, but drawn by you." },
    statics: { name: "Statics", what: "Forces on things that don't move, like bridges and shelves, and keeping them balanced.", do: "You draw the forces on structures and calculate whether they stay in balance.", q: "A shelf holds 20 kg in the middle. How much does each bracket carry?", ex: "It's like two friends carrying a heavy box: each takes part of the weight." },
    materials: { name: "Mechanics of materials", what: "How materials stretch, bend and break under load.", do: "You calculate stresses in beams and test samples until they break in the lab.", q: "Why does a ruler bend more easily lying flat than standing on its edge?", ex: "It's like knowing how far you can bend a plastic spoon before it snaps." },
    dynamics: { name: "Dynamics", what: "Forces on things that move: vehicles, machines and buildings that shake.", do: "You calculate motion, speed and impact for moving objects.", q: "How does the force on a barrier change when a car hits it faster?", ex: "It's like knowing why a swing goes higher when you push at the right moment." },
    survey: { name: "Surveying", what: "Measuring land precisely: distances, angles and heights, before anything is built.", do: "You go outside with instruments, measure a site and draw a map of it.", q: "How would you find the height difference between two points on a field?", ex: "It's like measuring your room before buying a sofa, but for a whole site." },
    stats: { name: "Statistics", what: "Making sense of data and uncertainty: what is likely, and how sure you can be.", do: "You analyse test results and learn how confident a conclusion really is.", q: "Ten concrete samples were tested. How sure can you be about the next one?", ex: "It's like reading reviews: one bad review means less than many." },
    structural: { name: "Structural analysis", what: "Working out the forces inside whole structures, like frames, trusses and bridges.", do: "You calculate how loads travel through a structure to the ground, by hand and with software.", q: "How does the weight of a roof reach the ground?", ex: "It's like following water through pipes, but for forces." },
    fluids: { name: "Fluid mechanics", what: "How water and air flow, and the forces they create.", do: "You study flow in pipes and channels and test it in labs.", q: "Why does water speed up when you squeeze the end of a hose?", ex: "It's like pinching a garden hose to make the water shoot further." },
    soils: { name: "Soil mechanics", what: "How the ground behaves under buildings: settling, sliding and holding weight.", do: "You test soil samples and work out how much the ground can safely carry.", q: "Why do some buildings start to lean over time?", ex: "It's like standing on wet sand compared with dry sand: one holds you better." },
    concrete: { name: "Concrete design", what: "Designing beams, slabs and columns in reinforced concrete so they're safe.", do: "You size concrete parts and decide where the steel bars go inside them.", q: "Why do we put steel bars inside concrete?", ex: "It's like adding a spine to something strong but brittle." },
    transport: { name: "Transportation", what: "Planning roads, junctions and public transport so people move safely and smoothly.", do: "You study how traffic flows and design roads and junctions.", q: "When does a roundabout work better than traffic lights?", ex: "It's like planning the fastest way out of a crowded stadium." },
    steel: { name: "Steel design", what: "Designing structures in steel: beams, columns and the connections between them.", do: "You size steel parts and design bolted and welded joints.", q: "Why are many steel beams shaped like the letter I?", ex: "It's like building with a giant metal construction kit, where the joints matter most." },
    construction: { name: "Construction management", what: "Running a building project: time, money, people and safety.", do: "You plan schedules and budgets and learn how real sites are organised.", q: "The concrete arrives late. What else on site can move forward?", ex: "It's like planning a big event where every supplier must turn up on time." },
    electives: { name: "Electives", what: "Courses you choose, to go deeper in an area you like, such as water, roads or structures.", do: "You pick topics and study them in more depth.", q: "Which part of civil engineering would you pick to go deeper, and why?", ex: "It's like choosing your own side quests in a game." },
    capstone: { name: "Capstone project", what: "A big final project where a team designs a realistic project from start to finish.", do: "You work in a team on a full design, then present it to engineers.", q: "Design a small footbridge for a park: what do you need to know first?", ex: "It's like the final level of a game that uses everything you've learned." },
    eintern: { name: "Internship", what: "Working with a real engineering company for a period of time.", do: "You join engineers in an office or on site and help with real tasks.", q: "What would you want to learn in your first week on a building site?", ex: "It's like a trial run of the job before you graduate." } },
  terms: {
    slope: ["1:12", "A slope of 1:12 means the ramp rises 1 cm for every 12 cm along the ground. It's gentle enough for many wheelchair users to push up. A staircase is much steeper. Think of riding a bike up a long, gentle hill instead of a short, steep one."],
    landing: ["landing", "A flat rest area on a ramp, where a wheelchair user can stop or turn. Landings also let a long ramp change direction. It's like the flat part halfway up a staircase where it turns."],
    handrail: ["handrails", "Rails along the ramp to hold on to. They help people with crutches, older people and anyone who might slip. It's like the bar on a bus that you grab when it brakes."],
    constraint: ["constraint", "A constraint is a limit you must design around, like space, money or a safety rule. Engineers treat it as part of the puzzle, not a wall. It's like packing a suitcase that must stay under the weight limit."],
    register: ["register as an engineer", "In many places engineers register with an official body before they can sign off designs on their own. It shows they're qualified and experienced. It's like getting a full driving licence after your learner period."] },
  dalil: {
    lead: [
      ["Welcome to the site office. First, a one-minute explainer: how engineers turn rules into things that work.", "Press Play, then come to the map."],
      ["Here's civil engineering, year by year. Year 1 is shared by most branches, so you can compare. Tap a subject to see what you'd actually do.", "Open a few subjects. Look for Architecture next door, too."],
      ["Now you design for real. Eng. Karim needs a ramp to a door 60 cm up, and the rule is {{slope|1:12}}.", "Set the length with the slider or type it, then submit. Watch the slope."],
      ["Real life: what an engineer's day looks like. Then rate how this room felt.", "Read the day, rate your energy, then move on."]],
    done3: ["Good engineering: you dealt with a {{constraint}}. The Coach has a tip and a retry with a lower door.", "Try the retry or skip it, then go to station 4."],
    retry: ["The back door is only 45 cm up. Same rule, same 5 metres.", "Set the length and the shape, then press Check my ramp."],
    quick: ["Quick path: you're at the site office, station 3. Eng. Karim needs a ramp to a door 60 cm up, and the rule is {{slope|1:12}}.", "Set the length with the slider or type it, then submit. Stations 1 and 2 are one tap away above."],
    mid: ["That's a real {{constraint}}: only 5 metres of space. The rule still holds, so change the shape, not the slope.", "Try a turn with a {{landing}}, think about {{handrail|handrails}}, then explain your design in one line."],
    asks: [
      ["Do engineers design whole buildings?", "Architects design how a building looks and works; engineers make sure it stands, flows and stays safe. They work side by side, from the first sketch to the finished building.", /building|architect|design/i],
      ["Is it all maths?", "Maths every day, but most of the job is solving problems with people: clients, builders and other engineers. Being able to explain your answer matters as much as getting it.", /math|calcul|number/i],
      ["How is civil different from other branches?", "Civil engineers build what we share: roads, bridges, buildings and water systems. Mechanical engineers work on machines, electrical engineers on power and circuits. Year 1 is shared by most branches, so check whether you can choose later. It varies by university.", /civil|branch|mechanical|electrical|differ/i]] },
  tool: {
    name: "Ramp designer",
    rise: [60, 45],
    react: {
      steep: "That's steeper than 1 in 12. A wheelchair user couldn't push up that safely.",
      fitNo: "It still runs past the 5 metres. What could change its shape?",
      wide: "Now it's too wide for the space in front of the school. Shorten that second run.",
      uNo: "So close! A U-turn needs a little more depth than we have. Any other shape?",
      fitYes: "Now it fits in the 5 metres. Is the slope still 1 in 12 or gentler?",
      rails: "Handrails on both sides. Good: people with crutches need them too." },
    twist: ["Exactly: 60 x 12 = 720 cm, so 7.2 metres. Now the real problem: there are only 5 metres of space in front of the door. What do you do?",
      "Close. It's 12 cm of ramp for every 1 cm up, so 60 x 12 = 720 cm: 7.2 metres. Now the real problem: there are only 5 metres of space in front of the door. What do you do?",
      "It passes, but it's longer than it needs to be: 60 x 12 = 720 cm, so 7.2 metres is the shortest. Now the real problem: there are only 5 metres of space in front of the door. What do you do?"],
    wrap: ["That's exactly what we'd do. ", "The classic fix is to turn the ramp: shorter runs with a flat landing at the turn, about 1.5 by 1.5 metres, so a wheelchair can rest and turn. Handrails on both sides. If even that won't fit, a small platform lift. Engineering lives in this gap between the rule, the space and the budget."],
    notes: [["You got the length right, with units: 7.2 metres.", "The ramp maths is worth another go: 60 x 12 = 720 cm."],
      ["You made it fit by changing the shape, not by breaking the rule.", "Tight spaces often need a new shape, like a turn with a landing."]] },
  day: ["engineers", ["Calculations and drawings on the computer, checked against building codes.", "Site visits to see that what was drawn is what gets built.", "Meetings with architects, contractors and clients, fixing what doesn't fit.", "The best part: walking past something real you helped build."],
    "Civil engineering is usually 4 years. Then you register as an engineer where you work and build site experience."],
  videos: [ // official channels, checked with YouTube oEmbed on 8 Dec 2026
    { title: "What Do Civil Engineers Do?", channel: "American Society of Civil Engineers (ASCE)", url: "https://www.youtube.com/watch?v=cJaRjI7K-Lw", length: "about 6 min", why: "Hear what civil engineers say they build, so you can tell if you would want to.", look: "Pick the one project you would want your name on.", ask: "Did any project make you want to build it?", opts: [["Yes, one did", 1, "found a project they wanted to build"], ["Maybe", 0, "was unsure about the projects"], ["No", -1, "did not want to build the projects shown"]] },
  ],
}, {
  id: "des", place: "Studio", major: "Design", dims: ["A", "E"],
  mentor: ["Rania", "Owner of Squeeze, your client (fictional)", "R"],
  persona: "You are Rania, owner of Squeeze, a small juice bar (fictional). The student is a young designer working for you, their client. Your budget is small.",
  task: "Rania is opening Squeeze, a juice bar next to a high school. She needs a logo that works on a shop sign, a cup and a cup lid, on a small budget. Design it, show her, handle her feedback, then pitch it.",
  open: "Hi! I'm Rania. I'm opening a juice bar called Squeeze, right next to a high school. I need a logo for my sign and my cups, and my budget is small. Ask me anything first, then show me what you make.",
  keys: "1) start from who the customers are (students from the school next door); 2) make the logo simple enough to work tiny on a cup lid (strong contrast, the symbol alone or a bold name).",
  kl: ["started from the customers", "made it work on a cup lid"],
  hints: ["Before colors, picture who walks in. Ask Rania about her customers.", "Picture the logo the size of a coin on a lid. What would still read? Try the Flexible layout and strong contrast."],
  coach: { tip: "Designers ask 'who is it for?' before they draw anything.",
    retry: "Rania found cheaper kraft paper cups, light brown. Change your colors so the logo still reads on a brown cup and lid.",
    ok: "Yes: it reads clearly on kraft brown, even on the lid.",
    no: "On kraft brown, that main color fades. Try a light main color, like Cream or Mint.",
    lid: "The color works now, but the lid still needs the symbol alone. Try the Flexible layout." },
  explainer: { title: "Design starts with people, not pictures", scenes: [
    { id: "brief", t: "The brief", secs: 8, cap: "Every project starts with a brief: what the client needs, who it's for, and on what budget." },
    { id: "who", t: "Who is it for?", secs: 9, cap: "Before drawing anything, designers ask who it's for. Here: students on a break." },
    { id: "sketch", t: "Sketches", secs: 9, cap: "Then they sketch lots of ideas, fast. Most get thrown away, and that's the point." },
    { id: "choose", t: "Choose", secs: 8, cap: "They choose the idea that fits the people and the brief best." },
    { id: "test", t: "Test with people", secs: 9, cap: "They test it with real people: can you read it, does it feel right, does it work small?" },
    { id: "refine", t: "Refine", secs: 9, cap: "Then they refine: fewer colors, clearer shapes, better letters, until it works everywhere." },
    { id: "path", t: "The path", secs: 7, cap: "Visual communication: usually 4 years of study, plus a portfolio." }] },
  map: {
    span: "Visual communication, usually 4 years.",
    school: ["Art", "English", "Building a {{portfolio}} (often part of admission)"],
    years: [
      { label: "Year 1", name: "Foundation", subs: ["drawing", "color", "form", "history", "digital"] },
      { label: "Year 2", name: "Type and image", subs: ["type", "brand", "illus", "photo"] },
      { label: "Year 3", name: "Screens and studio", subs: ["ux", "motion", "pack", "studio"] },
      { label: "Year 4", name: "Going professional", subs: ["grad", "portfolio", "dintern", "practice"] }],
    after: ["Your {{portfolio}} is how you show what you can do", "Studio work or freelance projects with real {{brief|briefs}}"],
    careers: ["Brand designer", "UX/UI designer", "Art director", "Motion designer", "Packaging designer"],
    neighbor: true },
  subjects: {
    drawing: { name: "Drawing", what: "Learning to see and draw by hand: shapes, light, people and objects.", do: "You draw a lot, fast and slow, from real life.", q: "Draw your hand in five different poses in ten minutes.", ex: "It's like practising scales on a piano: it trains your eye and your hand." },
    color: { name: "Color theory", what: "How colors work together, and how they make people feel.", do: "You mix, compare and test color combinations for real projects.", q: "Which colors would make a juice bar feel fresh, and why?", ex: "It's like choosing an outfit: some colors clash, some just work." },
    form: { name: "2D and 3D design", what: "Arranging shapes, space and form on a page or in the real world.", do: "You make layouts and small models from paper, card and other materials.", q: "Make a poster with only three shapes that still feels exciting.", ex: "It's like arranging furniture in a room until it feels right." },
    history: { name: "Design history", what: "How design changed over time, and why certain styles appeared.", do: "You study famous posters, products and movements, then discuss them.", q: "Why did old posters use so much hand lettering?", ex: "It's like knowing the old songs that today's music borrows from." },
    digital: { name: "Digital tools", what: "The software designers use for images, layouts and clean vector shapes.", do: "You learn the main design programs through small projects.", q: "Turn a hand sketch into a clean digital logo.", ex: "It's like learning the tools in a kitchen before you cook." },
    type: { name: "Typography", what: "The design of letters, and how to use them so text is clear and has character.", do: "You choose and pair typefaces and set text for posters, books and screens.", q: "Why are road signs written in simple, wide letters?", ex: "It's like handwriting: the same words feel different in different writing." },
    brand: { name: "Branding and identity", what: "Creating a brand's whole look: logo, colors, letters and the rules for using them.", do: "You build an identity for a real or made-up client, with a guide for using it.", q: "Design a logo that works on a sign and on a tiny app icon.", ex: "It's like a person's style: you recognise them even from far away." },
    illus: { name: "Illustration", what: "Drawing pictures that tell a story or explain something.", do: "You create images for books, packaging and campaigns.", q: "Illustrate the idea of 'fresh' without drawing any fruit.", ex: "It's like a picture in a children's book that tells you what's happening without words." },
    photo: { name: "Photography", what: "Taking and editing photos with purpose: light, framing and story.", do: "You shoot and edit photos for projects and learn studio lighting.", q: "Photograph a juice cup so it looks cold and fresh.", ex: "It's like a good selfie, but planned: the light and the angle make the difference." },
    ux: { name: "UX and interface design", what: "Designing apps and websites that are easy and pleasant to use.", do: "You research users, sketch screens, build clickable prototypes and test them.", q: "Design the order screen for a juice app: the fewest taps to buy.", ex: "It's like a well-organised shop where you find everything without asking." },
    motion: { name: "Motion design", what: "Design that moves: animated logos, titles and short explainer videos.", do: "You animate letters and graphics for screens.", q: "Animate the Squeeze logo in three seconds.", ex: "It's like the title sequence before a series starts, or the explainer you just watched." },
    pack: { name: "Packaging", what: "Designing the boxes, bottles and labels that hold products.", do: "You design and build packaging prototypes, thinking about shelves, cost and recycling.", q: "Design a juice bottle label that stands out on a crowded shelf.", ex: "It's like wrapping a gift so people want to open it." },
    studio: { name: "Studio projects with real briefs", what: "Projects for real or realistic clients, with deadlines and feedback.", do: "You work like a studio: brief, research, ideas, presentation, changes.", q: "A client hates your first idea. What do you do next?", ex: "It's like a group project, but the teacher is a client who can say no." },
    grad: { name: "Graduation project", what: "A big final project on a topic you choose, from research to finished design.", do: "You run one project for months and present it at a final show.", q: "Pick a problem in your neighborhood that design could fix.", ex: "It's like a final album that shows who you are as an artist." },
    portfolio: { name: "Portfolio", what: "A collection of your best work, shown in a way that tells your story.", do: "You choose, improve and present your projects.", q: "Which five projects show your best thinking, not just your best pictures?", ex: "It's like a highlight reel for a footballer." },
    dintern: { name: "Internship", what: "Working in a real studio or company for a period of time.", do: "You help on real projects and see how a studio runs day to day.", q: "What would you ask a designer on your first day?", ex: "It's like shadowing someone at work before you take the job." },
    practice: { name: "Professional practice", what: "The business side of design: briefs, contracts and working with clients.", do: "You learn how studios and freelancers find clients and run projects.", q: "How do you agree a brief with a client so you both want the same thing?", ex: "It's like learning the rules of the game, not just how to play." } },
  terms: {
    brief: ["brief", "A brief is the client's instructions: what they need, who it's for, the budget and the deadline. It's like a friend telling you exactly what kind of birthday cake they want before you bake it."],
    contrast: ["contrast", "Contrast is how different two colors look, especially light against dark. High contrast is easy to read, low contrast fades away. Designers often aim for at least 4.5 to 1 for words. Think of white text on a black screen compared with grey on grey."],
    typeface: ["typeface", "A typeface is a style of letters, like bold and round or thin and elegant. The same word feels different in each. It's like handwriting: you can tell a birthday card from a parking ticket by the letters alone."],
    portfolio: ["portfolio", "A portfolio is a collection of your best design work. Design programs often ask for one when you apply, and later employers do too. It's like a highlight reel for a footballer."],
    responsive: ["Flexible", "A flexible logo has a full version for big spaces and a simpler one for small spaces, like an app icon or a cup lid. It's like a nickname: shorter, but everyone still knows it's you."] },
  dalil: {
    lead: [
      ["Welcome to the studio. First, a one-minute explainer: why design starts with people, not pictures.", "Press Play, then come to the map."],
      ["Here's a visual communication degree, year by year. Tap a subject to see what you'd actually do in it.", "Open a few subjects. Architecture is next door, too."],
      ["Now you design for a real client. Rania needs a logo for Squeeze that works on a sign, a cup and a lid.", "Ask Rania a question first, then build your logo and show her."],
      ["Real life: what a designer's day looks like. Then rate how this room felt.", "Read the day, rate your energy, then see your profile."]],
    done3: ["That's the real design loop: brief, idea, pushback, better idea. The Coach has a tip and a retry.", "Try the retry or skip it, then go to station 4."],
    retry: ["New problem: the cups are now kraft paper, light brown, so your colors sit on brown.", "Change your colors until the cup and the lid read, then press Check my logo."],
    quick: ["Quick path: you're in the studio, station 3. Rania needs a logo for her juice bar, Squeeze.", "Ask her a question first, build the logo, then show her. Stations 1 and 2 are one tap away above."],
    mid: ["Rania pushed back. That's normal: real clients do, and the second version is usually better.", "Change the logo so it reads on a lid and doesn't look like medicine, then show her again."],
    asks: [
      ["Can designers work from anywhere?", "Many can, especially in graphic and digital design. Product and interior designers visit workshops and sites more. Most still meet clients and teams often, in person or online.", /anywhere|remote|home|travel/i],
      ["What's the hardest part?", "Feedback. Clients change their minds, and good designers learn to hear 'no' without losing the idea. You'll practise that in studio projects with real briefs.", /hard|difficult|tough|challeng/i],
      ["Do I need to be good at drawing?", "It helps, and you'll draw a lot in Year 1, but design is mostly about ideas and solving problems for people. Programs often ask for a portfolio, so start collecting your best work now. It varies by university.", /draw|sketch|talent|art/i]] },
  tool: {
    name: "Logo maker",
    symbols: [["orange", "Orange"], ["drop", "Drop"], ["leaf", "Leaf"], ["sun", "Sun"], ["cup", "Cup"], ["s", "Letter S"]],
    swatches: [["cream", "Cream", "#FFF4E0"], ["mint", "Mint", "#D3F2E4"], ["yellow", "Yellow", "#FFCE3A"], ["lime", "Lime", "#8CC63F"], ["orange", "Orange", "#F47C20"], ["pink", "Pink", "#E8457C"], ["teal", "Teal", "#0F7173"], ["dark", "Dark", "#1F2933"]],
    kraft: "#8B5E3C",
    fonts: [["round", "Round bold", "Outfit, 'Segoe UI', sans-serif", 800], ["clean", "Clean", "Inter, 'Segoe UI', sans-serif", 600], ["classic", "Classic serif", "Georgia, 'Times New Roman', serif", 700], ["type", "Typewriter", "'Courier New', Courier, monospace", 400]],
    layouts: [["stacked", "Stacked"], ["side", "Side by side"], ["name", "Name only"], ["flex", "Flexible: symbol alone on small things"]],
    questions: [
      ["customers", "Who are your customers?", "Mostly students from the high school next door, on their break, with a little pocket money. Some parents at pickup time too."],
      ["where", "Where exactly is the shop?", "Right by the school gate, on a busy street. People see the sign from across the road."],
      ["feeling", "What feeling should it have?", "Fresh, fun and quick. Not childish, though: teenagers hate looking childish."]],
    react: { three: "Three colors. Pretty, but every color costs more to print on cups." },
    notes: [["You started from who the customers are.", "Next time, ask who it's for before you pick colors."],
      ["You made the logo read at lid size, with strong contrast.", "Try making it work tiny: strong contrast and the symbol alone on the lid."]],
    openers: { orange: "An orange! Fresh.", drop: "A juice drop, nice and simple.", leaf: "A leaf feels healthy.", sun: "A sun, bright and happy.", cup: "A cup, so people know it's drinks.", s: "A big S, bold.", none: "Just the name. Clean, but a bit plain." },
    issues: { contrast: "But I can't read the name from across the street: the colors are too close.", three: "Three colors cost more to print on every cup.", thin: "And the letters look weak from far away.", lid: "On the lid it turns into a tiny smudge." },
    pushback: "Two more things. My cousin says it looks like a medicine bottle. And it must work on a cup lid. How would you change it?",
    approve: "Yes! It reads on the lid and it still feels like Squeeze. Now pitch it to me in one sentence.",
    again: "Better. {issue} Try once more, or pitch it to me as it is.",
    wrap: ["Simple enough for a lid. I love that. ", "That's the job: you pitch, the client pushes back, you make it better. Good designers start with who it's for. Here that's students on a break with a little pocket money, so bright, quick and cheap to print."] },
  day: ["designers", ["Research first: who is it for, and what do others do?", "Sketching many ideas, then building the best on the computer.", "Presenting to clients and changing the work after feedback, often several rounds.", "The best part: seeing your work on a street, a screen or in someone's hand."],
    "Visual communication is usually 4 years, ending with a graduation project, a portfolio and an internship."],
  videos: [ // official channels, checked with YouTube oEmbed on 8 Dec 2026
    { title: "Visual Communication Design | Aalto University", channel: "Aalto University", url: "https://www.youtube.com/watch?v=An0AOHgyNX0", length: "about 4.5 min", why: "See what design students really make, so you can judge if you would enjoy it.", look: "Notice whether you would want to make the work you see.", ask: "Would you enjoy making work like that?", opts: [["Yes, I would", 1, "would enjoy making that work"], ["Maybe, I need to try more", 0, "was unsure about making that work"], ["Not really", -1, "would not enjoy making that work"]] },
    { title: "Communication Design Program Overview Video", channel: "UC DAAP Official", url: "https://www.youtube.com/watch?v=a-PAlJ7dPcc", length: "about 5 min", hidden: "Same job as the Aalto video (see what design students make). A second video adds length, not a new decision." },
  ],
}];

/* ===== Watch Noor: a scripted replay that drives the same rooms, tools and profile code ===== */
const NOOR = {
  med: { secs: 250, quality: 4, replay: 45, steps: [
    ["play", 26, 4], ["st", 1], ["sub", "anatomy"], ["st", 2],
    ["t", "press", "latMall"], ["t", "press", "meta5"], ["t", "view", "inner"], ["t", "press", "medMall"], ["t", "press", "navic"], ["t", "walk"],
    ["obs", "Went straight to the four bony spots, then the walk test."],
    ["t", "decide", "no"], ["say", "No X-ray. He can walk and none of the four bony spots hurt, so probably a sprain."],
    ["obs", "Short, exact answers; asked no extra questions."],
    ["skip"], ["st", 3], ["energy", 2], ["more", false], ["next"]] },
  eng: { secs: 365, quality: 5, replay: 51, steps: [
    ["play", 19, 4], ["st", 1], ["sub", "structural"], ["st", 2],
    ["t", "len", 7.2], ["t", "submitLen"], ["obs", "Found 7.2 m on the first try, with units."],
    ["t", "turn", "U"], ["t", "turn", "L"], ["t", "rails"],
    ["obs", "Tried the U-turn, then the L: thinking in space."],
    ["say", "Turn it into an L: 3.5 m out from the door, a flat landing to turn, then 3.7 m along the building."],
    ["retry"], ["t", "len", 5.4], ["t", "turn", "U"], ["check"],
    ["st", 3], ["energy", 4], ["more", true], ["next"]] },
  des: { secs: 520, quality: 4, replay: 74, steps: [
    ["play", 34, 4], ["st", 1], ["sub", "type"], ["sub", "ux"], ["dq", 2], ["st", 2],
    ["t", "ask", "customers"], ["t", "sym", "orange"], ["t", "main", "orange"], ["t", "acc", "pink"], ["t", "font", "round"], ["t", "lay", "stacked"], ["t", "submit"],
    ["obs", "Asked who the customers are before designing: a designer's first question."],
    ["t", "bg", "dark"], ["t", "acc", "none"], ["t", "lay", "flex"], ["t", "submit"],
    ["obs", "Took the client's pushback and made it simpler."],
    ["say", "A bright orange slice on dark, so students spot it from across the street, and just the slice on every lid."],
    ["obs", "Wrote more here than in any other room."],
    ["retry"], ["t", "main", "cream"], ["check"],
    ["st", 3], ["energy", 5], ["more", true], ["next"]] },
};
const NOOR_PROFILE = {
  headline: "Architecture fits you best right now: your design spark meets your engineering precision.",
  top_fit: { major: "Architecture", why: [
    "You lit up in the studio: you asked Rania who her customers were before designing, then made the logo work on a cup lid.",
    "On the ramp you found 7.2 metres first time and solved the 5 metre problem by turning the ramp.",
    "In the clinic you checked all four bony spots and made the right call, but rated it 'meh' and didn't want more."] },
  also_consider: ["Product design: things people hold and use.", "Interior architecture: designing the spaces inside buildings."],
  per_room: { med: "Strong skill, low spark. Worth knowing, not a failure.", eng: "Exact with numbers and curious about space. A real spark: go deeper.", des: "Your brightest room: you started from the customer and took the pushback well." },
  month2: ["Architecture deep dive: design a shaded reading corner for a school yard, on a budget, with a structure check.", "Product design deep dive: redesign a water bottle for 10-year-olds."],
  study_now: ["Keep maths and physics: architecture needs both.", "Start a sketchbook: one building or object a week.", "At university open days, ask to see first-year architecture projects."],
  for_parents: "Noor handled the medical case well: she pressed all four bony spots, did the walk test and made the right call. But it was her lowest-energy room: short answers, no extra questions, and she rated it 'meh'. In engineering she found the ramp length first time and solved the space problem by turning the ramp. In design she lit up: she asked the client about her customers before designing, took the pushback in her stride and made the logo work on a cup lid. Architecture sits where these meet: creative work with real maths and real limits. It is usually about five years of study. A good next step: ask her what she enjoyed, and let her try the Architecture deep dive in Month 2.",
};

return { ROOMS, NOOR, NOOR_PROFILE, ARCH, ART, FOOT };
})();
