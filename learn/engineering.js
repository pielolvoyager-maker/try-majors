/* Engineering missions: civil, mechanical, electrical, chemical, petroleum, biomedical, aerospace, industrial, mechatronics, materials. */
window.TRY_LEARN = window.TRY_LEARN || {};

window.TRY_LEARN["civil-engineering"] = { v: 1, missions: [
{
 id: "m1", course: "Statics", title: "Why the plank holds",
 hook: "You cross a stream on a plank. It does not fall and it does not fly up. Something is pushing back.",
 predict: { q: "A 600 N friend stands in the middle of a plank resting on two rocks. How hard does each rock push up?",
  options: ["600 N on each rock", "300 N on each rock", "Only the nearest rock pushes"], answer: 1,
  reveal: "300 N each. Together the rocks must push up exactly as hard as your friend pushes down, and the middle splits it evenly.", viz: { kind:"bars", unit:"N", items:[{ t:"Friend", v:600 }, { t:"Each rock", v:300 }] } },
 ideas: [
  { t: "Forces must balance", d: "If something sits still, the pushes up equal the pushes down. Engineers call this equilibrium." },
  { t: "Supports push back", d: "A rock under a beam pushes up with a force called a reaction. It matches the load, no more and no less." },
  { t: "Position shares the load", d: "A support carries the load times the load's distance from the OTHER support, divided by the beam length." }
 ],
 play: { type: "calc", q: "A 800 N load sits in the middle of a beam resting on two end supports. How much does each support push up?",
  given: [{ k: "Load", v: "800 N, in the middle" }, { k: "Supports", v: "2, at the ends" }], answer: 400, tol: 1, unit: "N",
  steps: ["Total push up = total push down = 800 N", "The middle load splits evenly between two supports", "800 / 2 = 400 N each"],
  why: "The load is in the exact middle, so both supports share it equally. Together they push up 800 N, matching the load." },
 stretch: { type: "calc", q: "A 900 N load sits 1 m from the left end of a 3 m beam. How hard does the RIGHT support push up?",
  given: [{ k: "Load", v: "900 N" }, { k: "Distance from left support", v: "1 m" }, { k: "Beam length", v: "3 m" }], answer: 300, tol: 1, unit: "N",
  steps: ["Right support = load x distance from the left support / length", "900 N x 1 m / 3 m", "= 300 N (the left support takes the other 600 N)"],
  why: "The load is close to the left support, so the left one works harder (600 N). The right one takes 300 N. Together they still make 900 N." },
 rescue: { hint: "In the exact middle, both supports share equally. Split the load in two.",
  play: { type: "pick", q: "A 1000 N load sits in the middle of a beam on two supports. How much does ONE support push up?",
   options: [{ t: "500 N", ok: true, fb: "Right. Equal share: 1000 / 2." }, { t: "1000 N", ok: false, fb: "That is the whole load. Two supports share it." }, { t: "250 N", ok: false, fb: "That would be a share of four. Here there are only two supports." }],
   why: "Up forces must equal the 1000 N down force. A centred load splits equally, so each support takes 500 N." } },
 recall: { q: "A beam sits still. What must be true about the forces on it?", options: ["Pushes up equal pushes down", "Only gravity acts on it", "The supports push harder than the load"], answer: 0, why: "Still means balanced: total up equals total down. This is equilibrium." },
 skill: "numbers", pro: "Structural engineers check the push on every support of a bridge before a single bolt is ordered."
},
{
 id: "m2", course: "Engineering mechanics", title: "Pulled or squashed",
 hook: "Bend a ruler over a gap. The top face gets shorter and the bottom face gets longer. Every beam does this.",
 predict: { q: "A beam sags in the middle under a load. Which face gets stretched?",
  options: ["The top face", "The bottom face", "Neither, it just moves down"], answer: 1,
  reveal: "The bottom. Sagging makes the bottom longer (tension) and squeezes the top shorter (compression)." },
 ideas: [
  { t: "Tension pulls", d: "Tension stretches a part. Cables and the bottom of a sagging beam feel it." },
  { t: "Compression squashes", d: "Compression squeezes a part. Columns, arches and the top of a sagging beam feel it." },
  { t: "Match the material", d: "Concrete is strong when squashed but weak when pulled. Engineers put steel bars where the concrete would stretch." }
 ],
 play: { type: "sort", q: "Sort each part by what it mostly feels. Pulled is tension, squashed is compression.",
  bins: ["Tension (pulled)", "Compression (squashed)"],
  cards: [{ t: "Cable of a hanging bridge", bin: 0 }, { t: "Brick pillar under a roof", bin: 1 }, { t: "Bottom of a sagging beam", bin: 0 }, { t: "Top of a sagging beam", bin: 1 }, { t: "Rope in a tug of war", bin: 0 }, { t: "Stone in an arch", bin: 1 }],
  why: "Cables and ropes can only pull. Pillars and arch stones carry weight by being pressed. A sagging beam does both: pulled at the bottom, pressed at the top." },
 stretch: { type: "pick", q: "A concrete balcony sticks out from a wall and carries people on its free end. Where do the steel bars go?",
  options: [{ t: "Along the top, near the wall", ok: true, fb: "Right. The free end bends down, so the top is stretched." }, { t: "Along the bottom", ok: false, fb: "That is right for a beam resting on both ends, but a balcony bends the other way." }, { t: "Only in the middle of the slab", ok: false, fb: "The stretched zone is the top face, not the middle." }],
  why: "A balcony is held at one end, so it bends like a diving board. Its top face stretches, and the steel must sit there to hold the concrete together." },
 rescue: { hint: "Picture a diving board bending down at its free end. Which face gets longer?",
  play: { type: "pick", q: "A hanging cable holds up a bridge deck. What does the cable feel?",
   options: [{ t: "Tension", ok: true, fb: "Right. The deck pulls it down and the cable stretches." }, { t: "Compression", ok: false, fb: "A thin cable would buckle if it were squashed." }, { t: "Neither", ok: false, fb: "It carries the whole deck, so it is under strong load." }],
   why: "Cables only work by being pulled. That is why they are great for hanging things and useless as pillars." } },
 recall: { q: "In a sagging beam, which face is in tension?", options: ["The bottom face", "The top face", "Both faces"], answer: 0, why: "Sagging stretches the bottom (tension) and squeezes the top (compression)." },
 skill: "noticing", pro: "Bridge designers place steel or cables exactly where parts get pulled, and thick concrete where they get squashed."
},
{
 id: "m3", course: "Engineering drawing", title: "Reading a scale",
 hook: "A 12 m hall fits on one page. The trick is the scale, and a wrong scale puts a wall in the wrong place.",
 predict: { q: "A plan uses scale 1:100. A wall is 5 cm long on the paper. How long is it for real?",
  options: ["5 m", "50 cm", "5 cm"], answer: 0,
  reveal: "5 m. At 1:100, every 1 cm on paper is 100 cm in real life. 5 cm becomes 500 cm, which is 5 m.", viz: { kind:"bars", unit:"cm", items:[{ t:"Paper", v:5 }, { t:"Real", v:500 }], hi:1 } },
 ideas: [
  { t: "A scale is a ratio", d: "1:100 means 1 unit on paper stands for 100 of the same unit in real life." },
  { t: "Multiply to go real", d: "Paper length x scale number = real length. At 1:50, 3 cm on paper is 150 cm in real life.", viz: { kind:"bars", unit:"cm", items:[{ t:"Paper", v:3 }, { t:"Real", v:150 }], hi:1 } },
  { t: "Divide to draw", d: "Real length / scale number = paper length. A 6 m wall at 1:200 is 600 cm / 200 = 3 cm on paper.", viz: { kind:"bars", unit:"cm", items:[{ t:"Real", v:600 }, { t:"Paper", v:3 }], hi:1 } }
 ],
 play: { type: "calc", q: "A wall measures 12 cm on a plan drawn at 1:50. How long is the real wall in metres?",
  given: [{ k: "Scale", v: "1:50" }, { k: "Drawn length", v: "12 cm" }], answer: 6, tol: 0.05, unit: "m",
  steps: ["Real length = drawn length x 50", "12 cm x 50 = 600 cm", "600 cm = 6 m"],
  why: "At 1:50 each centimetre on paper is 50 cm for real. Always change centimetres to metres last, by dividing by 100." },
 stretch: { type: "calc", q: "A real corridor is 15 m long. At scale 1:200, how long is it on the plan, in centimetres?",
  given: [{ k: "Scale", v: "1:200" }, { k: "Real length", v: "15 m (1500 cm)" }], answer: 7.5, tol: 0.05, unit: "cm",
  steps: ["Put real length in cm: 15 m = 1500 cm", "Drawn length = real length / 200", "1500 / 200 = 7.5 cm"],
  why: "Going from real to paper means dividing by the scale number. A 1:200 plan is small, so a 15 m corridor is only 7.5 cm." },
 rescue: { hint: "At 1:10, one centimetre on paper is ten centimetres in real life. Multiply.",
  play: { type: "pick", q: "A drawing at scale 1:10 shows a table leg 4 cm long. How long is the real leg?",
   options: [{ t: "40 cm", ok: true, fb: "Right. 4 x 10 = 40 cm." }, { t: "4 cm", ok: false, fb: "That would be a scale of 1:1." }, { t: "14 cm", ok: false, fb: "Scale means multiplying, not adding." }],
   why: "Multiply the paper length by the scale number: 4 cm x 10 = 40 cm." } },
 recall: { q: "At scale 1:20, a line is 2 cm on paper. What is the real length?", options: ["40 cm", "22 cm", "10 cm"], answer: 0, why: "Multiply by 20: 2 cm x 20 = 40 cm." },
 skill: "numbers", pro: "Site engineers read plans every day. Checking the scale first stops walls and pipes being built in the wrong place."
},
{
 id: "m4", course: "Introduction to engineering", title: "Pour or wait?",
 hook: "It is 6 a.m., the concrete truck has arrived, and heavy rain is forecast for noon. Pour or wait?",
 predict: { q: "Fresh concrete gets soaked by heavy rain. What is the main risk?",
  options: ["Extra water weakens the surface", "Rain makes it set faster", "Nothing, concrete loves water"], answer: 0,
  reveal: "Extra water on or in fresh concrete weakens it once it hardens, and rain can wash cement from the top layer." },
 ideas: [
  { t: "Water ratio matters", d: "Too much water in the mix leaves tiny holes after drying. The concrete ends up weaker." },
  { t: "Delay costs less than failure", d: "A one day delay costs money. Taking out bad concrete later costs far more and can be unsafe." },
  { t: "Decide with facts", d: "Facts first. Then share and record the decision.", viz: { kind:"steps", items:["Forecast", "Risk", "Cost", "Tell team", "Write it down"] } }
 ],
 play: { type: "decide", q: "Act as the site engineer on this fictional job.",
  steps: [
   { q: "The pour needs 8 hours from 7 a.m. Heavy rain is forecast from noon. What do you do first?",
    options: [{ t: "Pour anyway, delays cost money", score: 0, fb: "You would risk a weak slab for a day of savings." }, { t: "Re-check the forecast and ask what covers you have", score: 2, fb: "Good. Facts first, then a plan." }, { t: "Cancel the pour and tell nobody", score: 0, fb: "The truck is paid for and the team needs to know." }] },
   { q: "Rain starts at 11 and half the slab is poured. Covers are ready. What now?",
    options: [{ t: "Stop at a planned joint and cover the finished part", score: 2, fb: "Right. A joint is a safe place to stop, and covers protect the new concrete." }, { t: "Keep pouring uncovered to finish", score: 0, fb: "Rain would hit the fresh concrete." }, { t: "Leave everything open and go home", score: 1, fb: "Safer than pouring, but an uncovered half slab will still be soaked." }] }
  ],
  why: "Good engineers compare risks, protect the work, and keep the team informed. Cheap now can become very costly later." },
 stretch: { type: "pick", q: "Beam A costs 10% less but has a safety margin of 1.2. Beam B has a margin of 2.0. The code needs at least 1.5. Which do you choose?",
  options: [{ t: "Beam B", ok: true, fb: "Right. It is the only one that meets the required margin." }, { t: "Beam A, since it saves money", ok: false, fb: "1.2 is below the 1.5 limit, so it breaks the rules." }, { t: "Beam A with a warning sign", ok: false, fb: "A sign does not fix a structure." }],
  why: "A safety margin is how many times stronger something is than its expected load. Codes set a minimum, and savings never beat it." },
 rescue: { hint: "The code sets a minimum. Anything below it is not allowed, however cheap.",
  play: { type: "pick", q: "A footbridge needs a safety margin of at least 2. Your design gives 1.7 and is cheaper. What do you do?",
   options: [{ t: "Strengthen it until it reaches 2 or more", ok: true, fb: "Right. The minimum must be met." }, { t: "Build it, 1.7 is close enough", ok: false, fb: "Close is not allowed for safety limits." }, { t: "Remove the safety rule", ok: false, fb: "You cannot ignore rules written to protect people." }],
   why: "Margins cover unknowns like weak spots and heavy crowds. A cheaper design that falls below the minimum is not an option." } },
 recall: { q: "What is a safety margin?", options: ["How many times stronger a part is than its load","The gap between two parts","The price saving of a design"], answer: 0, why: "A margin of 2 means the part can take twice its expected load." },
 skill: "planning", pro: "Site engineers weigh weather, cost and safety every day, and the decision always has to be recorded."
}
]};

window.TRY_LEARN["mechanical-engineering"] = { v: 1, missions: [
{
 id: "m1", course: "Materials", title: "Bend, stay bent, or snap",
 hook: "Snap a ruler and it breaks. Bend a spoon and it stays bent. Same push, three different stories.",
 predict: { q: "You bend a metal paperclip a little and let go, then bend it much further. What happens the second time?",
  options: ["It springs back both times", "It stays bent the second time", "It melts"], answer: 1,
  reveal: "Past a limit, metal changes shape for good. Below that limit it springs back. The limit is called the yield point.", viz: { kind:"steps", items:["Bend a little", "Springs back", "Bend far", "Stays bent"] } },
 ideas: [
  { t: "Elastic or plastic", d: "Elastic springs back. Plastic stays bent. The yield point is the border.", viz: { kind:"steps", items:["Elastic", "Yield point", "Plastic"] } },
  { t: "Strong is not stiff", d: "Strength is how much force a part takes before it yields or breaks. Stiffness is how little it bends under force." },
  { t: "Tough or brittle", d: "Tough materials bend and soak up energy before breaking. Brittle ones, like glass, snap with almost no warning." }
 ],
 play: { type: "match", q: "Match each object to the word that describes how it behaves.",
  pairs: [["Window glass", "Brittle: snaps with no warning"], ["Bent paperclip", "Plastic: stays bent past yield"], ["Rubber band", "Elastic: springs back"], ["Steel beam", "Stiff: bends very little under load"]],
  why: "Glass has almost no plastic stage, so it breaks suddenly. A paperclip passes its yield point and keeps its new shape. Rubber stays elastic over a huge stretch." },
 stretch: { type: "pick", q: "A car bumper should crumple in a crash and absorb energy. Which property do you want?",
  options: [{ t: "Tough: bends and soaks up energy", ok: true, fb: "Right. Energy goes into bending the bumper, not into the passengers." }, { t: "Brittle: shatters into pieces", ok: false, fb: "Shattering throws sharp pieces and absorbs little energy." }, { t: "Perfectly elastic: bounces back", ok: false, fb: "Tempting, but a bouncing bumper returns the energy and throws the car back." }],
  why: "Crumple zones are designed to deform for good. That permanent bending turns crash energy into heat in the metal." },
 rescue: { hint: "Ask: after you let go, should it return to its shape or stay changed?",
  play: { type: "pick", q: "A spring inside a pen must return to its shape every click. Which behaviour does it need?",
   options: [{ t: "Elastic", ok: true, fb: "Right. It must spring back every time." }, { t: "Plastic", ok: false, fb: "It would stay squashed after the first click." }, { t: "Brittle", ok: false, fb: "It would snap." }],
   why: "A spring works because it stays below its yield point, so it returns to its shape." } },
 recall: { q: "A material snaps suddenly with almost no bending. What is it called?", options: ["Brittle", "Tough", "Elastic"], answer: 0, why: "Brittle materials break without warning. Glass and ceramics are examples." },
 skill: "noticing", pro: "Mechanical engineers choose a material for how it behaves under load, because the same shape in glass or steel acts very differently."
},
{
 id: "m2", course: "Physics for engineers", title: "Force makes speed change",
 hook: "A car goes from 0 to 100 km/h in about 5 seconds. What 'push' does that need?",
 predict: { q: "A car speeds up evenly from 0 to 20 m/s in 5 seconds. How much speed does it gain each second?",
  options: ["4 m/s", "20 m/s", "5 m/s"], answer: 0,
  reveal: "4 m/s each second. 20 m/s gained over 5 seconds is 4 m/s per second. That rate is called acceleration.", viz: { kind:"bars", unit:"m/s", items:[{ t:"Start", v:0 }, { t:"After 5 s", v:20 }], hi:1 } },
 ideas: [
  { t: "Acceleration", d: "Acceleration is how fast speed changes: change in speed divided by time. Its unit is m/s per second, written m/s2." },
  { t: "Force = mass x acceleration", d: "Newton's second law: F = m x a. A heavier object needs more force to speed up at the same rate." },
  { t: "The newton", d: "A force of 1 newton (N) gives 1 kg an acceleration of 1 m/s2. Engineers work in newtons every day." }
 ],
 play: { type: "calc", q: "A 1200 kg car speeds up at 3 m/s2. What net force pushes it forward? Ignore friction.",
  given: [{ k: "Mass", v: "1200 kg" }, { k: "Acceleration", v: "3 m/s2" }], answer: 3600, tol: 5, unit: "N",
  steps: ["Use F = m x a", "F = 1200 kg x 3 m/s2", "F = 3600 N"],
  why: "Force is mass times acceleration. Triple the speed gain and you need triple the force, and the same for mass." },
 stretch: { type: "calc", q: "An electric car of 1500 kg goes from 0 to 27 m/s in 9 s at a steady rate. What force does it need? Ignore friction.",
  given: [{ k: "Mass", v: "1500 kg" }, { k: "Speed gained", v: "27 m/s" }, { k: "Time", v: "9 s" }], answer: 4500, tol: 5, unit: "N",
  steps: ["First find acceleration: 27 / 9 = 3 m/s2", "Then F = m x a", "1500 x 3 = 4500 N"],
  why: "Two steps: find acceleration from the speed change, then multiply by mass. Real cars also fight air and tyre drag, so they need more." },
 rescue: { hint: "Use F = m x a. Multiply the mass by the acceleration.",
  play: { type: "pick", q: "A 10 kg cart is pushed with a net force of 20 N. What is its acceleration?",
   options: [{ t: "2 m/s2", ok: true, fb: "Right. 20 N / 10 kg = 2." }, { t: "200 m/s2", ok: false, fb: "You multiplied. Acceleration is force divided by mass." }, { t: "0.5 m/s2", ok: false, fb: "You divided the wrong way round." }],
   why: "From F = m x a, acceleration is F / m = 20 / 10 = 2 m/s2." } },
 recall: { q: "The same force pushes a light cart and a heavy cart. Which speeds up more?", options: ["The light cart", "The heavy cart", "Both the same"], answer: 0, why: "a = F / m. With the same force, less mass gives more acceleration." },
 skill: "numbers", pro: "Engine and brake designers use F = m x a to size motors so a vehicle can speed up and stop in time."
},
{
 id: "m3", course: "Engineering drawing", title: "How close is close enough",
 hook: "No machine part is exactly 20 mm. Engineers decide how far off is still fine, and it can be thinner than a hair.",
 predict: { q: "A shaft is drawn as 20.00 mm with a tolerance of plus or minus 0.05 mm. Which size is allowed?",
  options: ["19.97 mm", "20.08 mm", "Only exactly 20.00 mm"], answer: 0,
  reveal: "19.97 mm. Allowed sizes run from 19.95 to 20.05 mm. 20.08 is too big, and exact sizes are impossible to make.", viz: { kind:"range", min:19.95, max:20.05, lo:19.95, hi:20.05, unit:"mm", mark:19.97, label:"Allowed" } },
 ideas: [
  { t: "Nothing is exact", d: "Every machined part has a small error. A tolerance is the error range the design can live with." },
  { t: "Read the plus and minus", d: "20.00 mm +/- 0.05 means any size from 19.95 to 20.05 mm passes. Outside that, the part is rejected." },
  { t: "Match tool to tolerance", d: "A tape measure reads to about 1 mm. A vernier caliper reads to about 0.02 mm. Tighter tolerances need finer tools.", viz: { kind:"bars", unit:"mm", items:[{ t:"Tape measure", v:1 }, { t:"Caliper", v:0.02 }], hi:1 } }
 ],
 play: { type: "scene", q: "You must check a shaft to within 0.05 mm. Tap the tool that can do it.",
  spots: [{ label: "Vernier caliper", ok: true, fb: "Right. It reads to about 0.02 mm." }, { label: "Tape measure", ok: false, fb: "It reads to about 1 mm, far too coarse." }, { label: "Bathroom scale", ok: false, fb: "That measures weight, not size." }, { label: "Wall ruler", ok: false, fb: "A ruler reads to about 0.5 mm, still too coarse." }],
  why: "The tool must read finer than the tolerance. A caliper at 0.02 mm can tell if a shaft is inside 0.05 mm." },
 stretch: { type: "pick", q: "A bolt must be 12.00 mm +/- 0.10 mm. Your caliper reads 12.13 mm. What do you do?",
  options: [{ t: "Reject it: the limit is 12.10", ok: true, fb: "Right. 12.13 is 0.03 mm over the largest allowed size." }, { t: "Accept it, 0.03 mm is tiny", ok: false, fb: "Tiny is not the test. The limit is the limit." }, { t: "Accept it if it looks fine", ok: false, fb: "Looks cannot tell 0.03 mm. Only measuring can." }],
  why: "A tolerance is a pass or fail line. A bolt even slightly outside the range may not fit its hole, so it is rejected." },
 rescue: { hint: "Add and subtract the tolerance from the size to find the two limits.",
  play: { type: "fill", q: "Fill in the limits.", text: "A part is 30.00 mm +/- 0.10 mm. The smallest allowed size is ___ mm and the largest is ___ mm.",
   blanks: [{ answer: "29.90", options: ["29.90", "29.00", "30.10"] }, { answer: "30.10", options: ["30.01", "30.10", "31.00"] }],
   why: "30.00 minus 0.10 is 29.90, and 30.00 plus 0.10 is 30.10. Anything outside that range fails." } },
 recall: { q: "A part is 50.00 mm +/- 0.02 mm. What is the biggest allowed size?", options: ["50.02 mm", "50.20 mm", "50.00 mm"], answer: 0, why: "Add the tolerance to the size: 50.00 + 0.02 = 50.02 mm." },
 skill: "noticing", pro: "Manufacturing engineers write tolerances on every drawing so parts from different factories fit together."
},
{
 id: "m4", course: "Introduction to engineering", title: "Safe enough to speed up?",
 hook: "A factory wants to run a machine 20 percent faster to make more money. You are the engineer who must say yes or no.",
 predict: { q: "A machine runs 20 percent faster. What happens to the stresses on its parts?",
  options: ["They go up", "They stay the same", "They go down"], answer: 0,
  reveal: "They go up. Faster parts speed up and slow down harder and shake more, so bearings and shafts work harder." },
 ideas: [
  { t: "Safety factor", d: "Safety factor = strength of the part / load it carries. Here, 12,000 / 4,000 = 3.", viz: { kind:"bars", unit:"N", items:[{ t:"Strength", v:12000 }, { t:"Load", v:4000 }] } },
  { t: "Margin has a purpose", d: "Spare strength covers wear, bad batches and surprises. Using it up for speed removes your protection." },
  { t: "Check before you change", d: "Before a change, check the parts, the guards and the stopping time. Then test slowly." }
 ],
 play: { type: "multi", q: "Which TWO checks must you make before saying yes to the faster machine?",
  options: [{ t: "Whether bearings and shafts still have a safe margin", ok: true }, { t: "Whether the safety guards still stop it in time", ok: true }, { t: "Whether the boss is excited about the idea", ok: false }, { t: "Whether rival factories run faster machines", ok: false }, { t: "Whether the machine is still the same colour", ok: false }],
  why: "Engineering decisions rest on loads and stopping safety. Opinions and rivals do not change what a bearing can take." },
 stretch: { type: "calc", q: "A part breaks at 12,000 N. After the speed-up it carries 5,000 N. What is its new safety factor?",
  given: [{ k: "Breaking force", v: "12,000 N" }, { k: "New load", v: "5,000 N" }], answer: 2.4, tol: 0.05, unit: "",
  steps: ["Safety factor = strength / load", "12,000 / 5,000", "= 2.4"],
  why: "It fell from 3.0 at 4,000 N to 2.4. It may still be acceptable, but the engineer must check it against the required minimum." },
 rescue: { hint: "Divide what the part can take by what it actually carries.",
  play: { type: "pick", q: "A rope breaks at 3,000 N and carries 1,000 N. What is its safety factor?",
   options: [{ t: "3", ok: true, fb: "Right. 3,000 / 1,000 = 3." }, { t: "2,000", ok: false, fb: "That is the difference, not the ratio." }, { t: "0.33", ok: false, fb: "You divided the load by the strength." }],
   why: "Strength divided by load gives how many times stronger the part is than its job." } },
 recall: { q: "What is a safety factor?", options: ["Strength divided by load", "Load divided by strength", "Strength plus load"], answer: 0, why: "It shows how many times stronger a part is than the load it carries." },
 skill: "arguing", pro: "Mechanical engineers sign off changes only after checking the safety margin, because a number on paper protects real people."
}
]};

window.TRY_LEARN["electrical-engineering"] = { v: 1, missions: [
{
 id: "m1", course: "Circuit theory", title: "Push, flow and block",
 hook: "Chargers and sockets give very different pushes. Voltage is the push.", viz: { kind:"bars", unit:"V", items:[{ t:"Phone charger", v:5 }, { t:"Socket (about)", v:230 }], hi:1 },
 predict: { q: "In a water pipe comparison, what does voltage match?",
  options: ["The water pressure pushing the flow", "The length of the pipe", "The water left in the tank"], answer: 0,
  reveal: "Water pressure. Voltage is the push that drives electric charge around a circuit, just as pressure drives water." },
 ideas: [
  { t: "Voltage is the push", d: "Voltage, in volts (V), is the electrical push. A bigger push can drive more current through the same part." },
  { t: "Current is the flow", d: "Current, in amps (A), is how much charge flows past each second. It is like litres of water per second." },
  { t: "Resistance holds back", d: "Resistance, in ohms, limits the flow. Ohm's law: current = voltage / resistance, or I = V / R." }
 ],
 play: { type: "calc", q: "A 6 V battery is connected across a 12 ohm resistor. What current flows?",
  given: [{ k: "Voltage", v: "6 V" }, { k: "Resistance", v: "12 ohms" }], answer: 0.5, tol: 0.01, unit: "A",
  steps: ["Use Ohm's law: I = V / R", "I = 6 / 12", "I = 0.5 A"],
  why: "Current is voltage divided by resistance. Double the resistance and the current halves." },
 stretch: { type: "calc", q: "A heater on a 230 V socket draws 2 A. What is its resistance?",
  given: [{ k: "Voltage", v: "230 V" }, { k: "Current", v: "2 A" }], answer: 115, tol: 0.5, unit: "ohms",
  steps: ["Rearrange Ohm's law: R = V / I", "R = 230 / 2", "R = 115 ohms"],
  why: "Ohm's law works in any direction. Knowing two of voltage, current and resistance gives you the third." },
 rescue: { hint: "Current equals voltage divided by resistance. Divide the top number by the bottom one.",
  play: { type: "pick", q: "A 10 V supply drives a 5 ohm resistor. What current flows?",
   options: [{ t: "2 A", ok: true, fb: "Right. 10 / 5 = 2." }, { t: "50 A", ok: false, fb: "You multiplied. Ohm's law divides volts by ohms." }, { t: "0.5 A", ok: false, fb: "You divided the wrong way round." }],
   why: "I = V / R = 10 / 5 = 2 A." } },
 recall: { q: "What does a resistor do to current?", options: ["It limits it", "It makes it larger", "It stores it"], answer: 0, why: "Resistance holds back the flow. More resistance means less current for the same voltage." },
 skill: "numbers", pro: "Electrical engineers use Ohm's law to pick every wire and resistor in a charger, a car or a power grid."
},
{
 id: "m2", course: "Circuit theory", title: "One path or many",
 hook: "Old festival light strings go dark when one bulb dies. Newer ones keep glowing. The difference is the wiring.",
 predict: { q: "Bulbs are wired one after another in a single loop. One bulb breaks open. What happens?",
  options: ["All the bulbs go out", "Only that bulb goes out"], answer: 0,
  reveal: "All go out. With one path, a break anywhere stops the current for every part, like a gap in a single road." },
 ideas: [
  { t: "Series: one path", d: "In series, the same current flows through every part. A break stops everything. Resistances add: R = R1 + R2." },
  { t: "Parallel: branches", d: "In parallel, each branch gets the full voltage and one can fail. More branches mean less total resistance." },
  { t: "Why homes use parallel", d: "Sockets are wired in parallel so each device gets full voltage and one switched off lamp does not stop the rest." }
 ],
 play: { type: "spot", q: "Tap the statement or statements that are wrong.",
  lines: [{ t: "In series, the same current flows through every part.", bad: false, fb: "True: one path means the same current everywhere." }, { t: "Two 10 ohm resistors in series make 20 ohms.", bad: false, fb: "True: series resistances simply add." }, { t: "In parallel, adding a branch raises the total resistance.", bad: true, fb: "More branches give current more roads, so the total resistance goes down." }, { t: "If one bulb in a parallel set blows, the others go out.", bad: true, fb: "Other branches still have a path, so they keep glowing." }, { t: "Home sockets are wired in parallel.", bad: false, fb: "True: each socket gets the full voltage." }],
  why: "Series is one road: a break stops all. Parallel is many roads: more roads means less total resistance, and one closed road does not stop the others." },
 stretch: { type: "calc", q: "Three resistors of 10, 20 and 30 ohms are in series across a 12 V supply. What current flows?",
  given: [{ k: "Resistors", v: "10, 20 and 30 ohms in series" }, { k: "Supply", v: "12 V" }], answer: 0.2, tol: 0.005, unit: "A",
  steps: ["Series resistances add: 10 + 20 + 30 = 60 ohms", "I = V / R", "I = 12 / 60 = 0.2 A"],
  why: "First combine the resistances, then use Ohm's law. Adding more resistors in series always lowers the current." },
 rescue: { hint: "In series, add the resistors first. Then divide the voltage by the total.",
  play: { type: "pick", q: "Two 5 ohm resistors are in series on a 10 V supply. What current flows?",
   options: [{ t: "1 A", ok: true, fb: "Right. Total 10 ohms, so 10 / 10 = 1 A." }, { t: "2 A", ok: false, fb: "You used one resistor only. Series adds both." }, { t: "4 A", ok: false, fb: "Resistors in series do not divide to give 2.5 ohms. They add." }],
   why: "Series total is 5 + 5 = 10 ohms. Then I = 10 V / 10 ohms = 1 A." } },
 recall: { q: "Which wiring lets other lights keep working when one bulb breaks?", options: ["Parallel", "Series", "Neither"], answer: 0, why: "Each parallel branch is a separate path, so one broken branch leaves the rest working." },
 skill: "systems", pro: "Electricians wire homes in parallel and use series only where one current must pass through every part."
},
{
 id: "m3", course: "Circuit theory lab", title: "Meet the multimeter",
 hook: "A circuit does nothing you can see. Engineers need a tool that shows the invisible numbers.",
 predict: { q: "You want the voltage across a battery. How should the meter connect to it?",
  options: ["Across it, side by side (in parallel)", "In the middle of the wire (in series)", "It does not touch the circuit"], answer: 0,
  reveal: "Across it. Voltage is a difference between two points, so the meter touches both points at once." },
 ideas: [
  { t: "One tool, many jobs", d: "A multimeter measures voltage, current and resistance. A dial picks what it measures." },
  { t: "Voltage: across", d: "To read voltage, touch the probes to the two points you want to compare, without breaking the circuit." },
  { t: "Resistance: power off", d: "To read resistance, switch the circuit off first. The meter sends in its own tiny current to measure." }
 ],
 play: { type: "scene", q: "You need to check the voltage of a 1.5 V AA battery. Tap the right tool in the lab.",
  spots: [{ label: "Multimeter on DC volts", ok: true, fb: "Right. A battery gives direct current, so use the DC volts setting." }, { label: "Ruler", ok: false, fb: "A ruler measures length, not electricity." }, { label: "Soldering iron", ok: false, fb: "That joins wires with heat. It measures nothing." }, { label: "Magnifying lamp", ok: false, fb: "It helps you see small parts, but cannot read voltage." }],
  why: "A multimeter set to DC volts compares the two battery ends. A fresh AA reads close to 1.5 V." },
 stretch: { type: "order", q: "Put these steps in the right order to measure a resistor.",
  items: ["Switch the circuit off", "Turn the dial to ohms", "Touch the probes to both ends of the resistor", "Read the value on the display"],
  why: "Always power off first. Then pick ohms, connect the probes across the resistor, and read the display." },
 rescue: { hint: "Resistance is measured with the circuit off. The meter makes its own tiny current.",
  play: { type: "pick", q: "Before you measure a resistor in a circuit, what must you do first?",
   options: [{ t: "Switch the power off", ok: true, fb: "Right. Live current would give a wrong reading." }, { t: "Turn the dial to amps", ok: false, fb: "Amps measures current, not resistance." }, { t: "Touch both probes together", ok: false, fb: "That only tests the meter. Power off comes first." }],
   why: "Resistance is read with no power in the circuit. Outside power would change the number and could damage the meter." } },
 recall: { q: "To read voltage, a meter goes...", options: ["Across the two points", "In series with the part", "Far away from it"], answer: 0, why: "Voltage compares two points, so the probes touch both." },
 skill: "making", pro: "Technicians use a multimeter every day to find a broken wire or a dead battery in seconds."
},
{
 id: "m4", course: "Electrical engineering basics", title: "Why the fuse blows",
 hook: "The fuse keeps blowing. A rushed worker says: just fit a bigger one. Why is that a terrible idea?",
 predict: { q: "A 2300 W heater runs on 230 V. How much current does it draw?",
  options: ["10 A", "100 A", "1 A"], answer: 0,
  reveal: "10 A. Power = voltage x current, so current = 2300 / 230 = 10 A.", viz: { kind:"steps", items:["2300 W", "Divide by 230", "10 A"] } },
 ideas: [
  { t: "Power = V x I", d: "Power in watts is voltage times current. So current = power / voltage." },
  { t: "A fuse is a weak link", d: "A fuse melts on purpose before the wires behind it get dangerously hot.", viz: { kind:"steps", items:["Current too high", "Fuse melts", "Wires stay safe"] } },
  { t: "Never just upsize it", d: "A bigger fuse lets more current through the same thin wire. The wire overheats first. Fix the load, not the fuse." }
 ],
 play: { type: "decide", q: "A fictional workshop board has a 13 A fuse on a 230 V supply.",
  steps: [
   { q: "The fuse blows whenever two 2000 W heaters run together. Why?",
    options: [{ t: "Together they draw about 17 A, over the 13 A limit", score: 2, fb: "Right. 4000 W / 230 V is about 17.4 A." }, { t: "The fuse is just faulty", score: 0, fb: "It is doing its job. The load is too big." }, { t: "The heaters are too new", score: 0, fb: "Age has nothing to do with it." }] },
   { q: "What is the right fix?",
    options: [{ t: "Run one heater per board, or add a separate circuit", score: 2, fb: "Right. Reduce the load or give it its own correctly sized circuit." }, { t: "Switch one heater off and live with it", score: 1, fb: "Safe, but a proper circuit solves the real problem." }, { t: "Fit a much bigger fuse", score: 0, fb: "The thin wire would overheat before the big fuse ever blew." }] }
  ],
  why: "Fuses protect the wire. The wire sets the safe current, so the answer is a smaller load or a properly rated circuit, never a bigger fuse." },
 stretch: { type: "calc", q: "A kettle is rated 2760 W on 230 V. How much current does it draw?",
  given: [{ k: "Power", v: "2760 W" }, { k: "Voltage", v: "230 V" }], answer: 12, tol: 0.1, unit: "A",
  steps: ["Use I = P / V", "I = 2760 / 230", "I = 12 A"],
  why: "12 A fits under a 13 A fuse, but only just. That is why electricians check the total of everything on one circuit." },
 rescue: { hint: "Current is power divided by voltage.",
  play: { type: "pick", q: "A 1150 W toaster runs on 230 V. What current does it draw?",
   options: [{ t: "5 A", ok: true, fb: "Right. 1150 / 230 = 5." }, { t: "50 A", ok: false, fb: "That is off by a factor of ten." }, { t: "265,000 A", ok: false, fb: "You multiplied volts by watts." }],
   why: "I = P / V = 1150 / 230 = 5 A." } },
 recall: { q: "A heater draws 2300 W on 230 V. How do you find its current?", options: ["Divide power by voltage","Multiply power by voltage","Subtract voltage from power"], answer: 0, why: "Power = V x I, so current = power / voltage: 2300 / 230 = 10 A." },
 skill: "planning", pro: "Electrical engineers add up the load on every circuit so cables and fuses are sized to protect the building."
}
]};

window.TRY_LEARN["chemical-engineering"] = { v: 1, missions: [
{
 id: "m1", course: "Engineering basics", title: "Nothing just vanishes",
 hook: "A factory boils away half the water from a salty tank. Where did the salt go? Engineers always track it.",
 predict: { q: "You boil 100 kg of salty water and 50 kg of steam escapes. How much of the salt is left in the pot?",
  options: ["All of it", "Half of it", "None of it"], answer: 0,
  reveal: "All of it. Steam carries off water only. The salt stays behind, so it just becomes more concentrated.", viz: { kind:"bars", unit:"kg", items:[{ t:"Start", v:100 }, { t:"Steam out", v:50 }] } },
 ideas: [
  { t: "Mass is never lost", d: "Matter cannot appear or vanish in a process. What goes in must come out or stay inside." },
  { t: "Draw a box", d: "Engineers draw a box around the process and write every flow in and out. This is a mass balance." },
  { t: "Track one thing", d: "Pick something that does not change, like salt in boiling, and follow it to solve the unknowns." }
 ],
 play: { type: "calc", q: "100 kg of salty water holds 10 percent salt. You boil off 50 kg of pure water. What percent salt is the remaining liquid?",
  given: [{ k: "Start", v: "100 kg, 10% salt" }, { k: "Water removed", v: "50 kg" }], answer: 20, tol: 0.2, unit: "%",
  steps: ["Salt = 10% of 100 kg = 10 kg (it stays)", "Liquid left = 100 - 50 = 50 kg", "10 / 50 = 20%"],
  why: "The salt mass is unchanged but the liquid is half as big, so the salt share doubles from 10 to 20 percent." },
 stretch: { type: "calc", q: "You mix 40 kg of 5 percent sugar syrup with 10 kg of 30 percent syrup. What percent sugar is the mix?",
  given: [{ k: "Syrup A", v: "40 kg, 5% sugar" }, { k: "Syrup B", v: "10 kg, 30% sugar" }], answer: 10, tol: 0.2, unit: "%",
  steps: ["Sugar A = 0.05 x 40 = 2 kg; sugar B = 0.30 x 10 = 3 kg", "Total sugar = 5 kg; total mix = 50 kg", "5 / 50 = 10%"],
  why: "Add up the sugar from each stream and divide by the total mass. The average sits between 5 and 30, closer to the bigger stream." },
 rescue: { hint: "Percent of a mass is the percent as a decimal times the mass.",
  play: { type: "pick", q: "How many kilograms of salt are in 100 kg of water that is 10 percent salt?",
   options: [{ t: "10 kg", ok: true, fb: "Right. 10% of 100 = 10." }, { t: "1 kg", ok: false, fb: "That would be 1 percent." }, { t: "90 kg", ok: false, fb: "That is the water, not the salt." }],
   why: "10 percent of 100 kg is 10 kg. The rest, 90 kg, is water." } },
 recall: { q: "You boil off water from a salt solution. What happens to the salt amount?", options: ["It stays the same", "It halves", "It disappears"], answer: 0, why: "Only water leaves, so the mass of salt is unchanged." },
 skill: "numbers", pro: "Process engineers run mass balances on every plant to find leaks, losses and the true yield of a product."
},
{
 id: "m2", course: "Engineering basics", title: "Follow the flow",
 hook: "Many coastal cities make drinking water from the sea. Which steps turn salty water into tap water?",
 predict: { q: "A desalination plant removes salt from seawater. Which step comes FIRST?",
  options: ["Filtering out sand and debris", "Collecting the fresh water", "Sending the water to homes"], answer: 0,
  reveal: "Filtering out sand. Solids would clog the fine membranes later.", viz: { kind:"steps", items:["Filter sand", "Remove salt", "Collect water", "Send to homes"] } },
 ideas: [
  { t: "Flow diagrams", d: "A block flow diagram shows a plant as boxes joined by arrows. Each box does one job." },
  { t: "One box, one job", d: "Common jobs are filtering, heating, reacting and separating. Engineers call them unit operations." },
  { t: "Order matters", d: "Protect delicate steps. Rough cleaning goes first, so the finest, most costly equipment sees clean water." }
 ],
 play: { type: "order", q: "Put the steps of a simple reverse osmosis desalination plant in order.",
  items: ["Seawater is pumped in", "Sand and debris are filtered out", "Water is pushed through a membrane at high pressure", "Fresh water is collected"],
  why: "Clean first, then the fine membrane. The membrane lets water through but blocks most salt, which leaves as salty brine." },
 stretch: { type: "match", q: "Match each plant part to its job.",
  pairs: [["Filter", "Separates solids from a liquid"], ["Reactor", "Where chemicals change into new ones"], ["Heat exchanger", "Moves heat from one flow to another"], ["Distillation column", "Splits liquids by boiling point"]],
  why: "These four units appear in almost every plant, from fuel refineries to soft drink factories." },
 rescue: { hint: "Delicate equipment is protected, so rough cleaning comes before fine cleaning.",
  play: { type: "pick", q: "Why filter sand out BEFORE the membrane?",
   options: [{ t: "Sand would block and damage the membrane", ok: true, fb: "Right. Fine membranes clog easily." }, { t: "Sand makes the water taste of salt", ok: false, fb: "Sand and salt are different things." }, { t: "Membranes only work with sand", ok: false, fb: "They work better without it." }],
   why: "The order protects the costly part. Engineers always place rough cleaning before fine separation." } },
 recall: { q: "In a plant, what does a reactor do?", options: ["Changes chemicals into new ones", "Only stores liquid", "Only moves heat"], answer: 0, why: "A reactor is where a chemical reaction makes new substances." },
 skill: "systems", pro: "Chemical engineers draw a flow diagram before building anything, so everyone sees how raw material becomes product."
},
{
 id: "m3", course: "General chemistry", title: "The energy bill of heat",
 hook: "A factory heats a huge tank of water every day. The energy bill is the biggest cost. How do you work it out?",
 predict: { q: "Which needs more energy: warming 1 kg of water by 10 degrees C, or 2 kg of water by 10 degrees C?",
  options: ["2 kg", "1 kg", "The same"], answer: 0,
  reveal: "2 kg. Twice the water holds twice the heat for the same temperature rise.", viz: { kind:"bars", unit:"x heat", items:[{ t:"1 kg", v:1 }, { t:"2 kg", v:2 }], hi:1 } },
 ideas: [
  { t: "Heat formula", d: "Q = m x c x change in temperature. Here Q is energy, m is mass and c is a property of the material." },
  { t: "Water's number", d: "For water, c is about 4.18 kJ per kg per degree C. Warming 1 kg by 1 degree needs about 4.18 kJ." },
  { t: "Water soaks up heat", d: "Water has a large c, so it takes a lot of energy to warm up and holds heat well. It is great for cooling and heating." }
 ],
 play: { type: "calc", q: "How much energy warms 2 kg of water from 20 C to 70 C? Use c = 4.18 kJ per kg per C.",
  given: [{ k: "Mass", v: "2 kg" }, { k: "Temperature rise", v: "50 C (20 to 70)" }, { k: "c of water", v: "4.18 kJ/kg/C" }], answer: 418, tol: 2, unit: "kJ",
  steps: ["Q = m x c x temperature change", "Q = 2 x 4.18 x 50", "Q = 418 kJ"],
  why: "Mass, specific heat and temperature rise multiply together. Doubling any one doubles the energy." },
 stretch: { type: "estimate", q: "About how much energy does it take to heat 1 kg of water from 20 C to boiling at 100 C?",
  min: 0, max: 1000, step: 10, unit: "kJ", start: 100, answer: [320, 350],
  why: "1 x 4.18 x 80 = 334 kJ. Boiling it away completely takes far more, about 2260 kJ per kg, which is why steam costs so much." },
 rescue: { hint: "Multiply: mass x 4.18 x temperature rise.",
  play: { type: "pick", q: "How much energy warms 1 kg of water by 10 C?",
   options: [{ t: "About 41.8 kJ", ok: true, fb: "Right. 1 x 4.18 x 10 = 41.8." }, { t: "About 4.18 kJ", ok: false, fb: "That is for a rise of only 1 degree." }, { t: "About 418 kJ", ok: false, fb: "That is for 100 degrees of rise." }],
   why: "Q = 1 kg x 4.18 x 10 = 41.8 kJ." } },
 recall: { q: "Which formula gives the heat needed to warm water?", options: ["Q = m x c x temperature change","Q = m + c + temperature change","Q = c / m"], answer: 0, why: "Energy is mass x specific heat x temperature change." },
 skill: "numbers", pro: "Process engineers use heat calculations to size heaters and to find where energy can be saved in a plant."
},
{
 id: "m4", course: "Engineering basics", title: "When the tank gets hot",
 hook: "A tank temperature climbs 2 degrees every minute and an alarm sounds. There is a plan, but you have seconds, not hours.",
 predict: { q: "A tank is above its set temperature. What should the controller do?",
  options: ["Open the cooling valve more", "Close the cooling valve", "Wait until the alarm sounds"], answer: 0,
  reveal: "Open the cooling valve more. A controller measures, compares with the set point, and acts to bring the value back." },
 ideas: [
  { t: "Measure, compare, act", d: "A feedback loop reads a sensor, compares it with the set point and fixes the gap.", viz: { kind:"steps", items:["Read sensor", "Compare to set", "Adjust valve"] } },
  { t: "Alarm then trip", d: "A warning alarm tells people to look. A trip shuts the process down automatically at a hard limit.", viz: { kind:"steps", items:["Alarm sounds", "People look", "Hard limit", "Auto shutdown"] } },
  { t: "Fail safe", d: "Design so a failure leads to safety. A cooling valve that opens when power is lost keeps a tank from overheating." }
 ],
 play: { type: "decide", q: "You are the control engineer on a fictional plant.",
  steps: [
   { q: "The temperature rises 2 C every minute and the controller does not respond. What first?",
    options: [{ t: "Use the manual override to open cooling, then investigate", score: 2, fb: "Right. Stabilise first, find the cause after." }, { t: "Wait to see if it settles", score: 0, fb: "A rising temperature is a clear warning. Waiting risks the hard limit." }, { t: "Switch the alarm off, it is too loud", score: 0, fb: "Silencing the alarm hides the problem." }] },
   { q: "The temperature is stable again. A sensor reading looked wrong earlier. What now?",
    options: [{ t: "Test and replace the sensor before restarting normal operation", score: 2, fb: "Right. A faulty sensor can fool the controller." }, { t: "Ignore it, the plant is fine", score: 0, fb: "The same fault could come back." }, { t: "Change the set point to match the sensor", score: 1, fb: "That hides the problem rather than fixing it." }] }
  ],
  why: "Stop the danger first, then find the cause. Controllers are only as good as their sensors, so faulty ones must be fixed." },
 stretch: { type: "spot", q: "Tap the line or lines that break good safe-control practice.",
  lines: [{ t: "A sensor reads the temperature.", bad: false, fb: "Correct: the loop starts with a measurement." }, { t: "The controller compares it with the set point.", bad: false, fb: "Correct: the gap from the set point drives the action." }, { t: "If it is too hot, ignore the reading for ten minutes.", bad: true, fb: "Ignoring a rising temperature is exactly how accidents happen." }, { t: "If it is too hot, open the cooling valve more.", bad: false, fb: "Correct: cooling brings the temperature back down." }, { t: "A trip shuts the plant down at a hard limit.", bad: false, fb: "Correct: a trip is the last safety layer." }],
  why: "A control loop must react quickly to bad readings. Delay lines break the point of a safety system." },
 rescue: { hint: "A fail-safe design goes to a safe state when something fails.",
  play: { type: "pick", q: "Power fails to a hot tank. Which cooling valve design is safest?",
   options: [{ t: "A valve that opens when power is lost", ok: true, fb: "Right. Cooling flows even with no power." }, { t: "A valve that stays shut when power is lost", ok: false, fb: "Cooling would stop exactly when it is needed." }, { t: "A valve that needs a person nearby", ok: false, fb: "A person may not be there in time." }],
   why: "Fail-safe means failures lead to the safe state. For a hot tank, safe means cooling on." } },
 recall: { q: "What does a feedback loop do?", options: ["Measures, compares with the set point, then acts","Only sounds an alarm","Waits for a person to react"], answer: 0, why: "A loop reads a sensor, compares it with the set point and adjusts a valve or heater." },
 skill: "systems", pro: "Control engineers design alarms, trips and fail-safe valves so a plant protects people even when parts fail."
}
]};

window.TRY_LEARN["petroleum-engineering"] = { v: 1, missions: [
{
 id: "m1", course: "Geology basics", title: "Oil hides in rock holes",
 hook: "People picture oil as an underground lake. Real oil hides in tiny holes inside solid rock, like water in a sponge.",
 predict: { q: "Where is oil found underground?",
  options: ["Inside tiny holes in rock", "In big open caves", "Inside hollow metal pipes"], answer: 0,
  reveal: "Inside tiny holes called pores in rock, such as sandstone. It is soaked into the rock, not floating in a cave." },
 ideas: [
  { t: "Porosity: room to hold", d: "Porosity is the share of rock that is empty pore space. A rock with 20 percent porosity is 20 percent holes." },
  { t: "Permeability: ability to flow", d: "Permeability tells how easily fluid moves through the rock. It is high when the pores connect to each other." },
  { t: "Trap and seal", d: "Oil rises until a tight cap rock stops it. A bent layer under the cap holds it in place, like an upside down bowl." }
 ],
 play: { type: "fill", q: "Complete the sentences about a reservoir.",
  text: "Oil is held in tiny holes called ___ . It can flow if the holes are joined, which is high ___ . A tight ___ rock on top stops it escaping.",
  blanks: [{ answer: "pores", options: ["pores", "crystals", "fossils"] }, { answer: "permeability", options: ["density", "permeability", "hardness"] }, { answer: "cap", options: ["cap", "sponge", "loose"] }],
  why: "Pores store the oil, connected pores let it move, and a cap rock keeps it from escaping. A good reservoir needs all three." },
 stretch: { type: "pick", q: "A rock is 30 percent holes, but none of the holes are connected. Can you produce oil from it easily?",
  options: [{ t: "No: lots of storage, but the oil cannot flow", ok: true, fb: "Right. High porosity with no permeability traps the oil in place." }, { t: "Yes, 30 percent is a lot of space", ok: false, fb: "Storage is only half the story. Oil must also move to the well." }, { t: "Yes, the oil will force its way out", ok: false, fb: "Without connected pores there is no path to force through." }],
  why: "Porosity says how much a rock holds. Permeability says how much can flow. A producer needs both." },
 rescue: { hint: "A sponge holds water in holes. But can it move fast through a block with sealed holes?",
  play: { type: "pick", q: "Which word means the ability of a rock to let fluid flow through?",
   options: [{ t: "Permeability", ok: true, fb: "Right." }, { t: "Porosity", ok: false, fb: "That is how much empty space the rock has." }, { t: "Density", ok: false, fb: "That is mass per volume." }],
   why: "Permeability is flow. Porosity is storage." } },
 recall: { q: "What do we call the share of a rock that is empty space?", options: ["Porosity", "Permeability", "Pressure"], answer: 0, why: "Porosity is the percent of pore space in the rock." },
 skill: "noticing", pro: "Petroleum geologists and engineers study rock samples to decide if a field can hold and release enough oil to be worth drilling."
},
{
 id: "m2", course: "Physics", title: "Pressure underground",
 hook: "A well is a hole thousands of metres deep. The liquid inside weighs enough to hold back a huge surge from below.",
 predict: { q: "Roughly how much pressure does 10 metres of water add?",
  options: ["About 1 bar", "About 10 bar", "About 0.1 bar"], answer: 0,
  reveal: "About 1 bar. Every 10 m of water adds about 1 bar, roughly the pressure of the air around you." },
 ideas: [
  { t: "Depth means pressure", d: "Pressure = density x g x depth (P = rho x g x h), in pascals (Pa). 100,000 Pa = 1 bar. Deeper means more fluid above you." },
  { t: "A handy rule", d: "For water, every 10 m of depth adds about 1 bar. Heavier fluids add more per metre." },
  { t: "Mud holds the well", d: "Drillers fill a well with heavy mud. Its weight keeps oil and gas from rushing up the hole unexpectedly." }
 ],
 play: { type: "estimate", q: "About how much pressure does a water column add at 1000 m deep?",
  min: 0, max: 300, step: 5, unit: "bar", start: 20, answer: [95, 105],
  why: "1000 m / 10 m per bar is about 100 bar. The exact figure is 9.81 million pascals, about 98 bar, plus the air above." },
 stretch: { type: "calc", q: "Drilling mud has a density of 1200 kg/m3. Find the pressure at the bottom of a 2000 m well, in bar. Use g = 9.81 m/s2 (1 bar = 100,000 Pa).",
  given: [{ k: "Density", v: "1200 kg/m3" }, { k: "Depth", v: "2000 m" }, { k: "g", v: "9.81 m/s2" }], answer: 235.4, tol: 2, unit: "bar",
  steps: ["P = density x g x depth", "P = 1200 x 9.81 x 2000 = 23,544,000 Pa", "23,544,000 / 100,000 = 235.4 bar"],
  why: "Heavier mud gives more pressure at the same depth. Plain water would give about 196 bar here, so mud holds back more." },
 rescue: { hint: "About 1 bar for every 10 m of water.",
  play: { type: "pick", q: "About how much pressure does 500 m of water add?",
   options: [{ t: "About 50 bar", ok: true, fb: "Right. 500 / 10 = 50." }, { t: "About 5 bar", ok: false, fb: "That is for 50 m." }, { t: "About 500 bar", ok: false, fb: "That would be 1 bar per metre." }],
   why: "500 m / 10 m per bar = 50 bar." } },
 recall: { q: "Heavy drilling mud is used in a well. Why?", options: ["Its weight holds back pressure from below","It makes the drill bit heavier","It colours the rock"], answer: 0, why: "Heavier fluid gives more pressure at depth, which keeps oil and gas from rushing up the hole." },
 skill: "numbers", pro: "Drilling engineers choose mud weight so the pressure in the well is just above the pressure in the rock."
},
{
 id: "m3", course: "Introduction to petroleum engineering", title: "Drilling in sections",
 hook: "A well is built like a telescope, one lined section at a time.", viz: { kind:"steps", items:["Drill", "Casing", "Cement", "Test", "Smaller bit"] },
 predict: { q: "A drill bit grinds rock into small chips. What carries them to the surface?",
  options: ["Drilling mud pumped down and up", "The bit throws them upward", "They are left in the hole"], answer: 0,
  reveal: "Drilling mud. It is pumped down the pipe, out at the bit and back up the outside, lifting the rock chips with it.", viz: { kind:"steps", items:["Down the pipe", "Exits at bit", "Up outside", "Chips lifted"] } },
 ideas: [
  { t: "Bit and mud", d: "The bit cuts rock. Mud cools the bit, lifts chips to the surface and holds back underground pressure." },
  { t: "Casing lines the hole", d: "After each section, steel pipe called casing is lowered in. It keeps the hole from collapsing." },
  { t: "Cement seals it", d: "Cement is pumped around the casing to seal gaps. Then the crew tests it and drills deeper with a smaller bit." }
 ],
 play: { type: "order", q: "Put the steps of building one section of a well in order.",
  items: ["Drill a section of hole", "Circulate mud to carry the rock chips up", "Lower steel casing into the hole", "Pump cement around the casing", "Test the seal, then drill deeper"],
  why: "Drill, clean the hole, line it, seal it, then test. Each section is proven safe before the next one starts." },
 stretch: { type: "match", q: "Match each part of a well to its job.",
  pairs: [["Drill bit", "Cuts the rock"], ["Drilling mud", "Lifts chips and holds back pressure"], ["Casing", "Steel pipe that lines the hole"], ["Cement", "Seals the gap behind the casing"]],
  why: "Every part has a job in keeping the well open, clean and sealed. Remove any and the well fails." },
 rescue: { hint: "Think of each section as drill, clean, line, seal.",
  play: { type: "pick", q: "What is cement pumped behind the casing for?",
   options: [{ t: "To seal the gap and hold the casing in place", ok: true, fb: "Right." }, { t: "To cool the drill bit", ok: false, fb: "Mud does that." }, { t: "To lift the rock chips", ok: false, fb: "Mud does that too." }],
   why: "Cement stops fluids from leaking up the gap outside the casing." } },
 recall: { q: "Why is casing lowered into a section of well?", options: ["It keeps the hole from collapsing","It cuts the rock","It lifts the rock chips"], answer: 0, why: "Steel casing lines the hole. Cement then seals the gap behind it." },
 skill: "planning", pro: "Drilling engineers plan every section of a well in advance, because a mistake can cost millions or hurt people."
},
{
 id: "m4", course: "Introduction to petroleum engineering", title: "Gas alarm on the rig",
 hook: "The gas alarm sounds on a rig. In the next 30 seconds, every person has a choice that matters.",
 predict: { q: "Why is a gas leak dangerous on a rig?",
  options: ["It can catch fire or be toxic", "It makes the rig lighter", "It only smells bad"], answer: 0,
  reveal: "It can catch fire or explode, and some gases are toxic. The goal is always to get people to safety first." },
 ideas: [
  { t: "People first", d: "Equipment can be replaced, people cannot. Safety plans start with getting everyone safe." },
  { t: "Two barriers", d: "A well has at least two independent barriers, such as mud weight and a blowout valve, so one failure is not a disaster." },
  { t: "Say it and stop it", d: "Anyone may stop the work. Reporting a near miss is rewarded, because it prevents the next accident." }
 ],
 play: { type: "multi", q: "The gas alarm sounds. Which TWO actions come first?",
  options: [{ t: "Stop the work and alert everyone", ok: true }, { t: "Go to the assembly point, away from the leak", ok: true }, { t: "Walk to the leak to see it yourself", ok: false }, { t: "Finish the current job first", ok: false }, { t: "Take photos for the report", ok: false }],
  why: "Alert and move to the muster point. Checking the leak yourself puts one more person at risk, and the report can wait." },
 stretch: { type: "pick", q: "Why does a well use two independent barriers, like heavy mud and a blowout valve?",
  options: [{ t: "If one fails, the other still protects people", ok: true, fb: "Right. Independent means one failure cannot take out both." }, { t: "It makes the well look more expensive", ok: false, fb: "Barriers are chosen for safety, not appearance." }, { t: "It doubles the oil produced", ok: false, fb: "They protect the well. They do not change output." }],
  why: "Independent barriers mean a single problem cannot cause a disaster. It is a standard rule in the industry." },
 rescue: { hint: "Think of a seat belt AND an airbag: if one fails, the other still helps.",
  play: { type: "pick", q: "A worker spots a small gas smell but is not sure. What is the best choice?",
   options: [{ t: "Report it at once, even if unsure", ok: true, fb: "Right. A false alarm costs little. A missed leak can cost lives." }, { t: "Wait and check again tomorrow", ok: false, fb: "Gas can build up quickly." }, { t: "Ignore it to avoid trouble", ok: false, fb: "Reporting is what safe crews do." }],
   why: "Report early. A quick check costs minutes, and a silent leak can be deadly." } },
 recall: { q: "You smell gas on a rig but are not sure. What do you do?", options: ["Report it at once","Wait and check tomorrow","Ignore it"], answer: 0, why: "A quick report costs minutes. A silent leak can be deadly." },
 skill: "people", pro: "Petroleum engineers write and practise emergency plans so every crew member knows what to do in seconds."
}
]};

window.TRY_LEARN["biomedical-engineering"] = { v: 1, missions: [
{
 id: "m1", course: "Physics for biomedical engineers", title: "Your arm is a lever",
 hook: "Hold a small weight in your hand. Your biceps pulls with far more force than the weight itself. Why?",
 predict: { q: "You hold a 20 N weight in your hand. Does your biceps pull with less than 20 N, exactly 20 N, or more?",
  options: ["Much more than 20 N", "Exactly 20 N", "Less than 20 N"], answer: 0,
  reveal: "Much more. The muscle attaches very close to the elbow, while the weight is far away, so the muscle must pull hard to balance it." },
 ideas: [
  { t: "Turning effect", d: "A force turns something about a pivot. Torque = force x distance from the pivot. Units: newton metres (N m)." },
  { t: "Balance the torques", d: "To hold still, the turning effects must balance: muscle force x its distance = weight x its distance." },
  { t: "Bodies trade force for reach", d: "Muscles attach near joints, so they pull hard to move a hand quickly over a big distance. Prostheses must copy this." }
 ],
 play: { type: "calc", q: "A 20 N weight is held 0.30 m from the elbow. The biceps attaches 0.04 m from the elbow. How hard does the biceps pull?",
  given: [{ k: "Weight", v: "20 N" }, { k: "Weight distance", v: "0.30 m" }, { k: "Muscle distance", v: "0.04 m" }], answer: 150, tol: 1, unit: "N",
  steps: ["Torque from weight = 20 x 0.30 = 6 N m", "Muscle torque must match: F x 0.04 = 6", "F = 6 / 0.04 = 150 N"],
  why: "The muscle is 7.5 times closer to the pivot, so it pulls 7.5 times harder than the weight: 150 N for a 20 N weight." },
 stretch: { type: "calc", q: "A 30 N bag is held 0.25 m from the elbow. The muscle attaches 0.04 m from the elbow. How hard does it pull?",
  given: [{ k: "Weight", v: "30 N" }, { k: "Weight distance", v: "0.25 m" }, { k: "Muscle distance", v: "0.04 m" }], answer: 187.5, tol: 1, unit: "N",
  steps: ["Weight torque = 30 x 0.25 = 7.5 N m", "F x 0.04 = 7.5", "F = 7.5 / 0.04 = 187.5 N"],
  why: "A heavier bag further out needs a bigger muscle force. This is why joints and prosthetic limbs must be strong where the lever is short." },
 rescue: { hint: "Torque is force times distance. Make the two sides equal.",
  play: { type: "pick", q: "A 10 N weight is held 0.20 m from a pivot. What torque does it make?",
   options: [{ t: "2 N m", ok: true, fb: "Right. 10 x 0.20 = 2." }, { t: "50 N m", ok: false, fb: "You divided. Torque multiplies force by distance." }, { t: "10.2 N m", ok: false, fb: "Do not add the numbers. Multiply them." }],
   why: "Torque = force x distance = 10 x 0.20 = 2 N m." } },
 recall: { q: "To hold still, what must be true about turning effects?", options: ["They must balance", "They must be zero", "The bigger one must win"], answer: 0, why: "Clockwise and anticlockwise torques must be equal for no movement." },
 skill: "numbers", pro: "Biomechanics engineers use torque to size joints of artificial limbs so they carry everyday loads."
},
{
 id: "m2", course: "Introduction to biomedical engineering", title: "Reading a heartbeat",
 hook: "Your heart makes tiny electrical signals with each beat. A sensor on your skin can pick them up and draw them.",
 predict: { q: "On a heart trace, the sharp peaks are 0.8 seconds apart. About how many beats in a minute?",
  options: ["About 75", "About 48", "About 120"], answer: 0,
  reveal: "About 75. Beats per minute = 60 / seconds per beat = 60 / 0.8 = 75.", viz: { kind:"pulse", rate:75, unit:"beats/min" } },
 ideas: [
  { t: "Heart signals are electrical", d: "Each beat starts with a small electric pulse of about 1 millivolt. Electrodes on the skin detect it." },
  { t: "Amplify and filter", d: "The signal is far too weak to see. A circuit amplifies it and filters out noise, like muscle twitches and mains hum." },
  { t: "Rate from spacing", d: "Heart rate in beats per minute = 60 / time between peaks, in seconds. Closer peaks mean a faster heart rate." }
 ],
 play: { type: "estimate", q: "Peaks on a fictional heart trace are 0.8 s apart. About how many beats per minute is that?",
  min: 30, max: 200, step: 5, unit: "bpm", start: 120, answer: [72, 78],
  why: "60 / 0.8 = 75 beats per minute. A smaller gap between peaks would give a larger number." },
 stretch: { type: "calc", q: "A trace runs at 25 mm per second. Peaks are 15 mm apart on the paper. What is the heart rate?",
  given: [{ k: "Paper speed", v: "25 mm/s" }, { k: "Peak spacing", v: "15 mm" }], answer: 100, tol: 1, unit: "bpm",
  steps: ["Time between peaks = 15 / 25 = 0.6 s", "Rate = 60 / 0.6", "Rate = 100 beats per minute"],
  why: "First turn distance on paper into time, then turn time into beats per minute. This is exactly how paper traces were read." },
 rescue: { hint: "There are 60 seconds in a minute. Divide 60 by the seconds per beat.",
  play: { type: "pick", q: "Peaks are 1 second apart. What is the rate?",
   options: [{ t: "60 beats per minute", ok: true, fb: "Right. 60 / 1 = 60." }, { t: "1 beat per minute", ok: false, fb: "There are 60 seconds in a minute." }, { t: "120 beats per minute", ok: false, fb: "That would need peaks every 0.5 s." }],
   why: "60 / 1 = 60 bpm." } },
 recall: { q: "Peaks on a heart trace are 0.5 s apart. What is the rate?", options: ["120 per minute","30 per minute","60 per minute"], answer: 0, why: "60 / 0.5 = 120 beats per minute." },
 skill: "numbers", pro: "Biomedical engineers build smartwatch and hospital monitors that turn weak body signals into readable numbers."
},
{
 id: "m3", course: "Introduction to biomedical engineering", title: "Seeing inside the body",
 hook: "A doctor wants to look inside someone without cutting. Three machines do this very differently.",
 predict: { q: "In an X-ray image, bones look white. Why?",
  options: ["Bone absorbs more X-rays than soft tissue", "Bone glows in the dark", "Bone reflects light"], answer: 0,
  reveal: "Bone absorbs more X-rays than soft tissue. Fewer rays reach the detector behind the bone, so the image is white there." },
 ideas: [
  { t: "X-ray", d: "X-rays pass through the body and bones absorb more. Fast and good for broken bones, but it uses a small radiation dose." },
  { t: "Ultrasound", d: "High pitched sound echoes off tissue. No radiation, live pictures, great for babies, hearts and soft tissue." },
  { t: "MRI", d: "A strong magnet and radio waves make detailed pictures of soft tissue like the brain. It is slow, loud and costly." }
 ],
 play: { type: "scene", q: "A fictional patient may have a broken arm bone. Tap the machine that shows bone best, fast and cheaply.",
  spots: [{ label: "X-ray machine", ok: true, fb: "Right. Bones show clearly, and it takes only seconds." }, { label: "Ultrasound probe", ok: false, fb: "Sound does not pass bone well. It is best for soft tissue." }, { label: "Pulse oximeter", ok: false, fb: "It measures blood oxygen through a fingertip, not bones." }, { label: "Hearing test headset", ok: false, fb: "That tests hearing only." }],
  why: "X-ray is the usual first test for broken bones: quick, cheap and clear. Other scanners suit other jobs." },
 stretch: { type: "match", q: "Match each tool to its best use.",
  pairs: [["X-ray", "Check a broken bone in minutes"], ["Ultrasound", "Watch a baby or heart move live"], ["MRI", "Detailed pictures of the brain"], ["Pulse oximeter", "Oxygen level through a fingertip"]],
  why: "Different physics suits different jobs. Choosing the right device is a key part of biomedical engineering." },
 rescue: { hint: "Which one uses sound, not radiation? Think of baby scans.",
  play: { type: "pick", q: "Which scanner uses sound waves and no radiation?",
   options: [{ t: "Ultrasound", ok: true, fb: "Right." }, { t: "X-ray", ok: false, fb: "X-rays are radiation." }, { t: "MRI", ok: false, fb: "MRI uses magnets and radio waves." }],
   why: "Ultrasound uses echoes of high pitched sound, so there is no radiation." } },
 recall: { q: "Which scanner suits a detailed picture of the brain?", options: ["MRI","X-ray","Ultrasound"], answer: 0, why: "MRI gives detailed pictures of soft tissue like the brain." },
 skill: "noticing", pro: "Imaging engineers design scanners that give doctors a clear view with the smallest possible risk."
},
{
 id: "m4", course: "Introduction to biomedical engineering", title: "Who owns your heartbeat",
 hook: "A fictional company can sell the heart data from its teen fitness band to advertisers. Should it?",
 predict: { q: "A band records heart data of teens. Who should decide how that data is used?",
  options: ["The users, with clear permission", "Only the company", "Whoever pays the most"], answer: 0,
  reveal: "The users, with clear permission. Health data is personal, so people must know what is collected and agree." },
 ideas: [
  { t: "Health data is sensitive", d: "Heart rate, sleep and location say a lot about a person. Leaks can hurt people or embarrass them." },
  { t: "Consent must be real", d: "Permission must be clear, simple and optional. Hiding it in long small print is not real consent." },
  { t: "Collect less, protect more", d: "Good engineers gather only what the device needs, store it safely, and let users delete it." }
 ],
 play: { type: "decide", q: "You lead design on the fictional teen fitness band.",
  steps: [
   { q: "Your boss wants to collect location and contacts too, just in case it is useful. What do you do?",
    options: [{ t: "Collect only what the band needs to work", score: 2, fb: "Right. Less data means less risk." }, { t: "Collect everything and decide later", score: 0, fb: "Unneeded data is just risk for the user." }, { t: "Collect it but hide it from users", score: 0, fb: "Hiding it breaks trust and consent." }] },
   { q: "An advertiser offers a lot of money for the heart data. What now?",
    options: [{ t: "Offer users a clear, optional choice. No sharing without a yes", score: 2, fb: "Right. The user decides and can say no." }, { t: "Sell it without names, so it is fine", score: 1, fb: "Removing names helps, but patterns can still identify people." }, { t: "Sell it quietly and say nothing", score: 0, fb: "Secretly selling health data betrays users." }] }
  ],
  why: "Engineers hold a duty to the people who use their devices. Money does not override consent." },
 stretch: { type: "pick", q: "A user asks you to delete all of their heart data. What is the right response?",
  options: [{ t: "Delete it as asked and confirm", ok: true, fb: "Right. It is their data." }, { t: "Keep it for research anyway", ok: false, fb: "That ignores their request." }, { t: "Delete half and keep the rest", ok: false, fb: "Partial deletion does not meet the request." }],
  why: "Trust grows when people control their own data. A good design makes deleting it easy." },
 rescue: { hint: "Whose data is it? The person's. They should decide.",
  play: { type: "pick", q: "Which is the best way to ask permission to share data?",
   options: [{ t: "A short, clear screen with a plain yes or no", ok: true, fb: "Right. People can understand it and say no." }, { t: "A long text with a pre-ticked box", ok: false, fb: "That pushes people to agree without reading." }, { t: "No question, just a note in the app settings", ok: false, fb: "People may never find it." }],
   why: "Consent works only if the choice is clear and free." } },
 recall: { q: "Which is real consent for using a teen's health data?", options: ["A clear, optional yes or no","A box that is already ticked","A note hidden in small print"], answer: 0, why: "Consent must be clear and free, so the user can say no." },
 skill: "people", pro: "Medical device teams include privacy specialists so safe design and respect for patients come before profit."
}
]};

window.TRY_LEARN["aerospace-engineering"] = { v: 1, missions: [
{
 id: "m1", course: "Physics", title: "Four forces in flight",
 hook: "A plane weighs hundreds of tonnes yet floats on air. Four forces fight over every flight.",
 predict: { q: "A plane flies level at a steady speed. How do lift and weight compare?",
  options: ["Lift equals weight", "Lift is bigger", "Weight is zero in the air"], answer: 0,
  reveal: "Lift equals weight. If lift were bigger the plane would climb, and if smaller it would sink. Steady level flight means balance." },
 ideas: [
  { t: "Four forces", d: "Lift pushes up, weight pulls down, thrust pushes forward, drag pulls back." },
  { t: "Balance means steady", d: "In steady level flight, lift = weight and thrust = drag. Changing one gives a climb, a dive or a speed change." },
  { t: "Weight from mass", d: "Weight in newtons = mass in kg x gravity. With g = 9.8 m/s2, a 1 kg object weighs 9.8 N." }
 ],
 play: { type: "match", q: "Match each force to what it does.",
  pairs: [["Lift", "Pushes the plane up"], ["Weight", "Pulls it toward the Earth"], ["Thrust", "Pushes it forward"], ["Drag", "Air resistance holding it back"]],
  why: "Engines make thrust, wings make lift, gravity makes weight, and air makes drag. Designers tune all four." },
 stretch: { type: "calc", q: "An airliner has a mass of 300,000 kg and flies level at steady speed. How much lift must it make, in meganewtons (MN)? Use g = 9.8 m/s2.",
  given: [{ k: "Mass", v: "300,000 kg" }, { k: "g", v: "9.8 m/s2" }], answer: 2.94, tol: 0.02, unit: "MN",
  steps: ["Lift = weight in steady level flight", "Weight = 300,000 x 9.8 = 2,940,000 N", "2,940,000 N = 2.94 MN"],
  why: "Lift must equal weight. That is the weight of about 300 tonnes pulling down, and the wings must hold it up." },
 rescue: { hint: "Steady level flight means no change, so the up force equals the down force.",
  play: { type: "pick", q: "A drone of 2 kg hovers still. What upward force do its rotors make? Use g = 9.8 m/s2.",
   options: [{ t: "19.6 N", ok: true, fb: "Right. 2 x 9.8 = 19.6." }, { t: "2 N", ok: false, fb: "That uses mass as if it were force." }, { t: "0 N", ok: false, fb: "Hovering means rotors balance the weight." }],
   why: "Hovering means upward thrust equals weight: 2 x 9.8 = 19.6 N." } },
 recall: { q: "In steady level flight, thrust equals what?", options: ["Drag", "Lift", "Weight"], answer: 0, why: "Thrust balances drag along the flight path. Lift balances weight up and down." },
 skill: "systems", pro: "Aerospace engineers balance lift, weight, thrust and drag in every aircraft they design."
},
{
 id: "m2", course: "Introduction to flight", title: "Speed makes lift",
 hook: "A small plane lifts off at 100 km/h. Double your speed over the wing and the lift does not double. It quadruples.",
 predict: { q: "A glider makes 50 N of lift at 10 m/s. What does it make at 20 m/s?",
  options: ["About 200 N", "About 100 N", "About 50 N"], answer: 0,
  reveal: "About 200 N. Lift grows with the square of speed, so doubling speed gives four times the lift.", viz: { kind:"bars", unit:"N", items:[{ t:"At 10 m/s", v:50 }, { t:"At 20 m/s", v:200 }], hi:1 } },
 ideas: [
  { t: "Lift scales with speed squared", d: "Double the speed and lift becomes 4 times bigger. Triple it and lift is 9 times bigger.", viz: { kind:"bars", unit:"x lift", items:[{ t:"Double", v:4 }, { t:"Triple", v:9 }] } },
  { t: "Thin air, less lift", d: "Lift is proportional to air density x speed squared. At 11 km, air is only about 30 percent as dense as at sea level.", viz: { kind:"bars", unit:"% density", items:[{ t:"Sea level", v:100 }, { t:"At 11 km", v:30 }], hi:1 } },
  { t: "Trade speed for density", d: "To get the same lift in thinner air, a plane must fly faster. This is why jets cruise at high speed." }
 ],
 play: { type: "calc", q: "A glider makes 50 N of lift at 10 m/s. How much lift at 15 m/s with the same wing and air?",
  given: [{ k: "Lift at 10 m/s", v: "50 N" }, { k: "New speed", v: "15 m/s" }], answer: 112.5, tol: 1, unit: "N",
  steps: ["Speed ratio = 15 / 10 = 1.5", "Lift scales with speed squared: 1.5 x 1.5 = 2.25", "50 x 2.25 = 112.5 N"],
  why: "A 50 percent speed increase gives 125 percent more lift because speed is squared." },
 stretch: { type: "estimate", q: "A plane gets enough lift at 60 m/s at sea level. In air one quarter as dense, about what speed gives the same lift?",
  min: 0, max: 250, step: 5, unit: "m/s", start: 60, answer: [115, 125],
  why: "Lift needs density x speed squared to stay the same. A quarter of the density needs 4 times the speed squared, so the speed must double: 120 m/s." },
 rescue: { hint: "Square the speed ratio. At twice the speed, 2 x 2 = 4 times the lift.",
  play: { type: "pick", q: "A wing makes 10 N at 5 m/s. What does it make at 10 m/s?",
   options: [{ t: "40 N", ok: true, fb: "Right. Double speed means four times the lift." }, { t: "20 N", ok: false, fb: "That treats lift as growing in step with speed. It grows with its square." }, { t: "100 N", ok: false, fb: "That squares the lift number instead of the speed." }],
   why: "Speed doubles, so lift is multiplied by 2 squared = 4: 10 x 4 = 40 N." } },
 recall: { q: "Lift at 5 m/s is 10 N. What does 3 times the speed give?", options: ["90 N", "30 N", "60 N"], answer: 0, why: "Triple speed means 9 times the lift: 10 x 9 = 90 N." },
 skill: "numbers", pro: "Aerodynamicists predict lift at every speed and height so a wing works from take-off to cruise."
},
{
 id: "m3", course: "Physics", title: "Throw it backward",
 hook: "A rocket in empty space has nothing to push against. Yet it accelerates. How?",
 predict: { q: "A rocket works in space with no air. What does it push against?",
  options: ["Its own exhaust, thrown backward", "The air behind it", "The Earth far below"], answer: 0,
  reveal: "Its own exhaust. The rocket throws gas backward, and by Newton's third law the gas pushes the rocket forward.", viz: { kind:"steps", items:["Gas goes back", "Gas pushes it", "Rocket moves"] } },
 ideas: [
  { t: "Action and reaction", d: "Newton's third law: when something pushes on a thing, that thing pushes back equally in the opposite direction." },
  { t: "Thrust from exhaust", d: "Thrust = mass of gas thrown per second x its speed. More gas or faster gas means more thrust." },
  { t: "Jets versus rockets", d: "Jet engines take oxygen from the air, so they need air. Rockets carry their own oxygen, so they work in space." }
 ],
 play: { type: "multi", q: "Tap the TRUE statements.",
  options: [{ t: "A rocket works in space by throwing exhaust backward", ok: true }, { t: "A jet engine takes oxygen from the air", ok: true }, { t: "A rocket needs air to push against", ok: false }, { t: "A jet engine works the same way in space", ok: false }, { t: "Doubling exhaust speed doubles thrust for the same gas flow", ok: true }],
  why: "A rocket pushes on its own exhaust, so no air is needed. Jets need air for oxygen. With thrust = flow x speed, doubling the speed doubles the thrust." },
 stretch: { type: "calc", q: "A rocket engine throws out 2 kg of gas every second at 3000 m/s. What thrust does it produce?",
  given: [{ k: "Gas per second", v: "2 kg/s" }, { k: "Exhaust speed", v: "3000 m/s" }], answer: 6000, tol: 10, unit: "N",
  steps: ["Thrust = gas per second x exhaust speed", "2 x 3000", "= 6000 N"],
  why: "This is a small engine, about the force needed to lift a 600 kg weight. Big rockets throw out tonnes of gas every second." },
 rescue: { hint: "Multiply the gas thrown each second by the speed it leaves at.",
  play: { type: "pick", q: "An engine throws 1 kg of gas per second at 2000 m/s. What is the thrust?",
   options: [{ t: "2000 N", ok: true, fb: "Right. 1 x 2000 = 2000." }, { t: "2 N", ok: false, fb: "You divided. Thrust multiplies flow and speed." }, { t: "1 N", ok: false, fb: "You used only the mass flow." }],
   why: "Thrust = 1 x 2000 = 2000 N." } },
 recall: { q: "What does thrust equal in a rocket engine?", options: ["Gas per second x gas speed", "Gas speed / gas per second", "Mass of the rocket x 9.8"], answer: 0, why: "Thrust = mass flow x exhaust speed." },
 skill: "noticing", pro: "Propulsion engineers design engines by choosing how much gas to throw and how fast."
},
{
 id: "m4", course: "Introduction to aerospace engineering", title: "The crack and the clock",
 hook: "Pre-flight inspection finds a thin crack in a wing fitting of a fictional cargo plane. The flight is already late.",
 predict: { q: "A tiny crack in a metal part meets repeated flights. What usually happens?",
  options: ["It slowly grows with each flight", "It heals itself", "It stays exactly the same forever"], answer: 0,
  reveal: "It slowly grows. Each flight loads and unloads the metal, and cracks lengthen until the part can fail. This is fatigue.", viz: { kind:"steps", items:["Load", "Unload", "Crack grows", "Part can fail"] } },
 ideas: [
  { t: "Fatigue", d: "Metal can fail after many small repeated loads, even loads far below its breaking strength." },
  { t: "Inspect and sign off", d: "Aircraft have scheduled inspections. A qualified engineer decides if a flaw is safe. Nobody guesses.", viz: { kind:"steps", items:["Inspect", "Engineer decides", "Sign off"] } },
  { t: "Report, never hide", d: "A culture where anyone can report a flaw without blame keeps planes safe. Hiding a crack risks lives." }
 ],
 play: { type: "decide", q: "You are the engineer on the fictional ramp.",
  steps: [
   { q: "You find the crack and the plane is due to leave in 30 minutes. What do you do first?",
    options: [{ t: "Stop the flight and report it", score: 2, fb: "Right. Safety comes before schedules." }, { t: "Let it fly, inspect it after landing", score: 0, fb: "A crack can grow during the flight." }, { t: "Cover it with tape and say nothing", score: 0, fb: "Hiding a crack is dangerous and dishonest." }] },
   { q: "A manager says the crack is tiny and costs are high. How do you respond?",
    options: [{ t: "Show the data and ask a structures specialist to measure and decide", score: 2, fb: "Right. A specialist decides using agreed limits." }, { t: "Agree, to avoid a fight", score: 0, fb: "Giving in puts people at risk." }, { t: "Fix it with your own method now", score: 1, fb: "Repairs must follow approved procedures, not guesses." }] }
  ],
  why: "Aircraft safety depends on honest reports and specialist decisions. A delay costs a day. A failure costs lives." },
 stretch: { type: "pick", q: "Inspectors find the crack is within the allowed limit in the maintenance manual. What is the best next step?",
  options: [{ t: "Record it and schedule a recheck at the stated interval", ok: true, fb: "Right. A flaw within limits is monitored, not ignored." }, { t: "Forget it, it passed", ok: false, fb: "Cracks can grow, so it needs rechecking." }, { t: "Ground the plane forever", ok: false, fb: "It is allowed to fly within limits. That would be wasteful." }],
  why: "Safe does not mean forget. Regular rechecks track whether a flaw is growing." },
 rescue: { hint: "Who decides if a flaw is safe: the loudest voice, or a trained specialist with limits?",
  play: { type: "pick", q: "Who should decide if a crack is safe to fly with?",
   options: [{ t: "A qualified engineer using approved limits", ok: true, fb: "Right." }, { t: "Whoever is in the biggest hurry", ok: false, fb: "Schedules do not decide safety." }, { t: "The cheapest option wins", ok: false, fb: "Cost cannot override safety." }],
   why: "Approved limits and qualified people make safe, repeatable decisions." } },
 recall: { q: "A metal part fails after many small repeated loads. What is this called?", options: ["Fatigue","Stretching","Melting"], answer: 0, why: "Fatigue: repeated loads, even far below breaking strength, can grow a crack until the part fails." },
 skill: "people", pro: "Aircraft engineers and inspectors keep logs of every flaw, so each plane is flown only when it is proven safe."
}
]};

window.TRY_LEARN["industrial-engineering"] = { v: 1, missions: [
{
 id: "m1", course: "Statistics", title: "The average can lie",
 hook: "A clinic says patients wait 8 minutes on average. Most patients wait 3. Both can be true.", viz: { kind:"bars", unit:"min", items:[{ t:"Average", v:8 }, { t:"Most patients", v:3 }], hi:0 },
 predict: { q: "A clinic's waits are 2, 3, 3, 4 and 28 minutes. Is the average a fair picture of a typical wait?",
  options: ["No, the 28 pulls it up a lot", "Yes, an average is always fair"], answer: 0,
  reveal: "No. The average is 8 minutes, but four of five waited 4 minutes or less. One long wait drags it up.", viz: { kind:"bars", unit:"min", items:[{ t:"Patient 1", v:2 }, { t:"Patient 2", v:3 }, { t:"Patient 3", v:3 }, { t:"Patient 4", v:4 }, { t:"Patient 5", v:28 }], hi:4 } },
 ideas: [
  { t: "Mean", d: "Add all the values and divide by how many there are. It uses every number, so one huge value pulls it." },
  { t: "Median", d: "Sort the values and take the middle one. One extreme value hardly moves it, so it shows a typical case." },
  { t: "Look at the spread", d: "Check the lowest, highest and middle values before trusting one number. Spread also shows the worst cases." }
 ],
 play: { type: "calc", q: "Five customers waited 4, 6, 5, 9 and 6 minutes. What is the mean wait?",
  given: [{ k: "Waits", v: "4, 6, 5, 9, 6 minutes" }, { k: "Customers", v: "5" }], answer: 6, tol: 0.05, unit: "min",
  steps: ["Add them: 4 + 6 + 5 + 9 + 6 = 30", "Count them: 5 customers", "30 / 5 = 6 minutes"],
  why: "Mean is the total divided by the count. Here nothing is extreme, so 6 minutes is a fair summary." },
 stretch: { type: "pick", q: "Waits are 3, 4, 4, 5 and 30 minutes. Which single number best shows the typical wait?",
  options: [{ t: "The median: 4 minutes", ok: true, fb: "Right. The middle value ignores the one extreme wait." }, { t: "The mean: 9.2 minutes", ok: false, fb: "The 30 pulls the mean up. Most people wait about 4." }, { t: "The highest: 30 minutes", ok: false, fb: "That is the worst case, not the typical case." }],
  why: "With extreme values, the median is more honest about a typical case. The 30 minute wait still deserves its own look: why did it happen?" },
 rescue: { hint: "Sorted: 2, 3, 3, 4, 28. The median is the one in the middle.",
  play: { type: "pick", q: "What is the median of 2, 3, 3, 4 and 28?",
   options: [{ t: "3", ok: true, fb: "Right. It is the middle value after sorting." }, { t: "8", ok: false, fb: "That is the mean, not the median." }, { t: "28", ok: false, fb: "That is the largest value." }],
   why: "Sort the values and take the middle one. Five values have the 3rd as the median, which is 3." } },
 recall: { q: "Which value shrugs off one extreme number?", options: ["The median", "The mean", "The maximum"], answer: 0, why: "The median is the middle value, so one extreme number hardly moves it." },
 skill: "numbers", pro: "Industrial engineers collect data before changing a process, and they check for extreme values before trusting an average."
},
{
 id: "m2", course: "Introduction to industrial engineering", title: "Spot the waste",
 hook: "Watch a pizza kitchen for 5 minutes. Much of the time goes on things the customer never pays for.",
 predict: { q: "In a pizza kitchen, which of these does the customer actually pay for?",
  options: ["Cooking the pizza", "Walking to a far fridge", "Remaking a pizza after a mistake"], answer: 0,
  reveal: "Cooking the pizza. Walking and remaking use time and money but add nothing the customer values." },
 ideas: [
  { t: "Value or waste", d: "A step adds value if the customer would pay for it. Everything else is waste to reduce or remove." },
  { t: "Common wastes", d: "Waiting, extra movement, mistakes that need redoing, and making things nobody ordered are classic wastes." },
  { t: "Map, then cut", d: "Draw each step of the process, mark the waste, and remove the biggest first. Walk it yourself and time it.", viz: { kind:"steps", items:["Draw each step", "Mark the waste", "Cut the biggest"] } }
 ],
 play: { type: "sort", q: "Sort each activity in the pizza kitchen.",
  bins: ["Customer pays for it", "Waste to cut"],
  cards: [{ t: "Adding toppings", bin: 0 }, { t: "Baking in the oven", bin: 0 }, { t: "Boxing it for the customer", bin: 0 }, { t: "Walking to a far fridge for cheese", bin: 1 }, { t: "Finished pizzas going cold on the counter", bin: 1 }, { t: "Remaking a pizza after a mistake", bin: 1 }],
  why: "The customer pays for a hot pizza made as ordered. Walking, waiting and redoing make it slower and costlier without improving it." },
 stretch: { type: "multi", q: "Which TWO changes would cut waste in the pizza kitchen?",
  options: [{ t: "Put the cheese fridge next to the prep table", ok: true }, { t: "Check each base before baking to catch mistakes early", ok: true }, { t: "Hire extra people to carry cheese", ok: false }, { t: "Make 100 pizzas in advance, just in case", ok: false }, { t: "Repaint the kitchen", ok: false }],
  why: "Moving things closer removes walking. Catching mistakes early avoids redoing. Making pizzas nobody ordered adds more waste." },
 rescue: { hint: "Ask: would the customer pay extra for this step?",
  play: { type: "pick", q: "Which is waste?",
   options: [{ t: "Staff searching for a missing tool", ok: true, fb: "Right. Searching adds no value." }, { t: "Cooking the order", ok: false, fb: "That is what the customer pays for." }, { t: "Adding the sauce", ok: false, fb: "That is part of making the pizza." }],
   why: "Searching, waiting and redoing are waste. Making the product is value." } },
 recall: { q: "Which one is waste in a pizza kitchen?", options: ["Walking to a far fridge", "Baking the order", "Adding toppings"], answer: 0, why: "Walking adds time but nothing the customer pays for." },
 skill: "noticing", pro: "Industrial engineers time and map real work, then remove the steps nobody would pay for."
},
{
 id: "m3", course: "Introduction to industrial engineering", title: "Find the bottleneck",
 hook: "A factory spends a million on a faster machine, and output barely changes. They upgraded the wrong step.",
 predict: { q: "A highway narrows from 3 lanes to 1 lane. What decides how many cars per hour pass through?",
  options: ["The narrow 1 lane", "The wide 3 lane part", "The average of both"], answer: 0,
  reveal: "The narrow part. Cars cannot pass faster than the tightest stretch lets them, whatever the wide parts allow.", viz: { kind:"bars", unit:"lanes", items:[{ t:"Wide part", v:3 }, { t:"Narrow part", v:1 }], hi:1 } },
 ideas: [
  { t: "Bottleneck sets the pace", d: "In a line of steps, the slowest step sets the output of the whole line." },
  { t: "Speeding others is useless", d: "Making a step that is not the bottleneck faster does not raise output. Items just pile up before the slow step." },
  { t: "The bottleneck moves", d: "Once you fix the slowest step, the next slowest becomes the new limit. Keep checking the numbers." }
 ],
 play: { type: "calc", q: "Three stations in a line can do 40, 25 and 30 items per hour. How many items per hour does the whole line finish?",
  given: [{ k: "Cutting", v: "40 per hour" }, { k: "Painting", v: "25 per hour" }, { k: "Packing", v: "30 per hour" }], answer: 25, tol: 0.1, unit: "per hour",
  steps: ["The line can go no faster than its slowest step", "Slowest = painting at 25 per hour", "Output = 25 items per hour"],
  why: "Painting is the bottleneck. Cutting and packing can do more, but extra items just wait in a pile." },
 stretch: { type: "calc", q: "You upgrade painting to 35 items per hour. Cutting stays at 40 and packing at 30. What is the new line output?",
  given: [{ k: "Cutting", v: "40 per hour" }, { k: "Painting", v: "35 per hour (upgraded)" }, { k: "Packing", v: "30 per hour" }], answer: 30, tol: 0.1, unit: "per hour",
  steps: ["Find the new slowest step", "Packing at 30 is now the slowest", "Output = 30 items per hour"],
  why: "Output rose from 25 to 30, not to 35. Packing is the new bottleneck, so the next improvement belongs there." },
 rescue: { hint: "Find the smallest number. That step limits the whole line.",
  play: { type: "pick", q: "Steps can do 10, 6 and 8 items per hour. What is the line output?",
   options: [{ t: "6 per hour", ok: true, fb: "Right. The slowest step wins." }, { t: "10 per hour", ok: false, fb: "That is the fastest step, not the limit." }, { t: "8 per hour", ok: false, fb: "That is the middle step, not the slowest." }],
   why: "A line is only as fast as its slowest step." } },
 recall: { q: "In a line of steps, what decides total output?", options: ["The slowest step", "The fastest step", "The average step"], answer: 0, why: "The bottleneck, the slowest step, limits the whole line." },
 skill: "systems", pro: "Operations engineers measure every step and put improvement money on the bottleneck, not on whatever is easiest."
},
{
 id: "m4", course: "Introduction to industrial engineering", title: "Cut the clinic queue",
 hook: "A clinic's patients wait 50 minutes. A manager says: just cut the nurses' breaks. You are the engineer.",
 predict: { q: "Before changing a queue, what should you do first?",
  options: ["Measure where and when the queue builds", "Copy what another clinic did", "Cut staff breaks"], answer: 0,
  reveal: "Measure where and when it builds. Fixing the wrong step wastes effort and can make things worse." },
 ideas: [
  { t: "Data before fixes", d: "Time each step and note when queues are longest. The problem is often at one place and one time of day." },
  { t: "People are part of it", d: "Systems run on people. A plan that burns out staff will fail even if the numbers look good on paper." },
  { t: "Test, then keep or drop", d: "Try a change for a week, measure again, and compare with before. Keep it only if it truly helped.", viz: { kind:"steps", items:["Try a week", "Measure again", "Compare", "Keep or drop"] } }
 ],
 play: { type: "decide", q: "You are the engineer on a fictional clinic.",
  steps: [
   { q: "The manager asks you to cut the nurses' breaks to speed things up. What do you do?",
    options: [{ t: "Measure first: where do patients wait, and when?", score: 2, fb: "Right. Evidence first." }, { t: "Cut the breaks, it is quick and free", score: 0, fb: "Not free. Tired staff make mistakes, and nothing shows breaks cause the queue." }, { t: "Tell patients to arrive later", score: 1, fb: "It may shift the queue, but it does not fix the cause." }] },
   { q: "Data shows one clerk handles check-in and the queue peaks 10 to 12. What now?",
    options: [{ t: "Add a second clerk during the peak and test it for a week", score: 2, fb: "Right. Targeted, small, and measured." }, { t: "Hire five more nurses all day", score: 0, fb: "That is costly and does not tackle check-in." }, { t: "Do nothing, queues are normal", score: 0, fb: "A 50 minute wait has a fixable cause." }] }
  ],
  why: "Find the real bottleneck, target the fix to the time it happens, and test it. Care for staff is part of a good system." },
 stretch: { type: "pick", q: "After the change, the average wait fell from 50 to 35 minutes, but one busy Monday had no data. How do you judge the result?",
  options: [{ t: "Compare similar days before and after, and keep measuring", ok: true, fb: "Right. Fair comparisons and more data." }, { t: "Declare success right away", ok: false, fb: "One summary number hides the missing day." }, { t: "Throw away the result", ok: false, fb: "It is still useful, just not complete." }],
  why: "Judge changes using like-for-like data. Missing days can hide a problem or fake an improvement." },
 rescue: { hint: "The fix must target the place where patients really wait.",
  play: { type: "pick", q: "Patients mostly wait at check-in. Where should you spend improvement effort?",
   options: [{ t: "At check-in", ok: true, fb: "Right. That is where the time is lost." }, { t: "In the waiting room decoration", ok: false, fb: "It would not shorten the wait." }, { t: "In the pharmacy", ok: false, fb: "It is not where the queue is." }],
   why: "Put the effort where the data says time is lost." } },
 recall: { q: "A change was tested for a week. How do you judge it?", options: ["Compare with before, using like-for-like data","Trust the first good day","Ask who liked it"], answer: 0, why: "Test, measure and compare. Keep a change only if it truly helped." },
 skill: "planning", pro: "Hospital and airport engineers test small changes and measure results before rolling them out."
}
]};

window.TRY_LEARN["mechatronics"] = { v: 1, missions: [
{
 id: "m1", course: "Programming", title: "Sense, think, act",
 hook: "A robot vacuum never sees the wall it stops at. It just repeats these, hundreds of times a second.", viz: { kind:"steps", items:["Sense", "Think", "Act"] },
 predict: { q: "A robot checks its sensor 10 times a second and drives at 1 m/s. How far does it move between two checks?",
  options: ["10 cm", "1 m", "1 cm"], answer: 0,
  reveal: "10 cm. In 1/10 of a second at 1 m/s (100 cm/s) the robot moves 100 / 10 = 10 cm before it can check again." },
 ideas: [
  { t: "Sense, think, act", d: "A robot reads sensors, decides with code, then drives motors. Then it does it all again, in a loop." },
  { t: "Conditions decide", d: "Code uses tests like: if distance < 30 then stop. The test is true or false, and that picks the action." },
  { t: "Loop speed matters", d: "How often the loop runs sets how far a robot moves blind. Faster loops notice problems sooner." }
 ],
 play: { type: "order", q: "Put one round of the robot's loop in order.",
  items: ["Sensor reads the distance", "Controller compares it with the limit", "Controller picks stop or drive", "Motors carry out the action", "The loop starts again"],
  why: "Read, compare, decide, act, repeat. Every robot from a toy to a factory arm runs a loop like this." },
 stretch: { type: "calc", q: "A robot drives at 2 m/s and its loop runs 40 times a second. How far does it move between two checks, in centimetres?",
  given: [{ k: "Speed", v: "2 m/s = 200 cm/s" }, { k: "Loop rate", v: "40 per second" }], answer: 5, tol: 0.1, unit: "cm",
  steps: ["Distance per second = 200 cm", "Divide by 40 checks per second", "200 / 40 = 5 cm per check"],
  why: "Between checks the robot is blind for 5 cm. If it must stop within 3 cm of a wall, this loop is too slow or it must drive slower." },
 rescue: { hint: "Distance per check = speed divided by checks per second.",
  play: { type: "pick", q: "A robot drives at 0.5 m/s and checks 5 times a second. How far between checks?",
   options: [{ t: "10 cm", ok: true, fb: "Right. 50 cm per second / 5 = 10 cm." }, { t: "2.5 m", ok: false, fb: "You multiplied. Divide the speed by the loop rate." }, { t: "1 cm", ok: false, fb: "Check your units: 0.5 m/s is 50 cm/s." }],
   why: "0.5 m/s is 50 cm/s. Divided by 5 checks per second gives 10 cm." } },
 recall: { q: "What are the three steps of a robot's loop?", options: ["Sense, think, act", "Build, paint, ship", "Charge, wait, sleep"], answer: 0, why: "Robots read sensors, decide in code, and drive motors, over and over." },
 skill: "systems", pro: "Robotics engineers tune loop speed so a robot reacts before anything goes wrong."
},
{
 id: "m2", course: "Introduction to mechatronics", title: "Echo ranging",
 hook: "A bat finds a wall in total darkness by shouting and listening. Cheap robot sensors copy the trick.",
 predict: { q: "A sensor sends a click and hears the echo 0.01 s later. Did the click go to the wall once, or there and back?",
  options: ["There and back", "To the wall once"], answer: 0,
  reveal: "There and back. The echo is the click bouncing off the wall, so the time covers the distance twice.", viz: { kind:"steps", items:["Click goes out", "Hits the wall", "Echo returns", "Halve the trip"] } },
 ideas: [
  { t: "Time of flight", d: "The sensor sends a pulse of sound too high to hear and times how long the echo takes to return." },
  { t: "Halve the trip", d: "Distance = speed of sound x time / 2. The pulse goes there and back, so divide by two." },
  { t: "Speed of sound", d: "In air at about 20 C, sound travels at about 343 m/s. In water it is much faster, so sonar uses other numbers." }
 ],
 play: { type: "calc", q: "The echo returns after 0.01 s. Sound travels at 343 m/s. How far away is the wall?",
  given: [{ k: "Echo time", v: "0.01 s" }, { k: "Speed of sound", v: "343 m/s" }], answer: 1.715, tol: 0.02, unit: "m",
  steps: ["Total trip = 343 x 0.01 = 3.43 m", "That is there and back, so divide by 2", "3.43 / 2 = 1.715 m"],
  why: "The pulse travelled 3.43 m in total, but the wall is only half that far: 1.715 m." },
 stretch: { type: "estimate", q: "An echo returns after 3 milliseconds (0.003 s). About how far away is the object, in centimetres?",
  min: 0, max: 200, step: 1, unit: "cm", start: 100, answer: [50, 53],
  why: "343 x 0.003 = 1.029 m there and back. Half of that is 0.5145 m, about 51 cm." },
 rescue: { hint: "Find the full trip, then halve it because the sound went there and back.",
  play: { type: "pick", q: "A sound pulse travels 2 m in total there and back. How far is the wall?",
   options: [{ t: "1 m", ok: true, fb: "Right. Halve the full trip." }, { t: "2 m", ok: false, fb: "That is the whole trip, there and back." }, { t: "4 m", ok: false, fb: "You doubled instead of halving." }],
   why: "The wall is half the total distance the pulse travelled." } },
 recall: { q: "Why divide an echo trip by 2 to find distance?", options: ["It goes there and back", "Sound slows down", "The sensor has two parts"], answer: 0, why: "The echo time covers the trip to the object and back." },
 skill: "numbers", pro: "Mechatronics engineers use echo ranging in car parking sensors and robot vacuums."
},
{
 id: "m3", course: "Introduction to mechatronics", title: "Pick the right sensor",
 hook: "A line-following robot, a phone and a thermostat all feel the world differently. Each uses a different sensor.",
 predict: { q: "A sensor turns a physical thing, like light or heat, into what the controller can read?",
  options: ["A voltage signal", "A smell", "A printed note"], answer: 0,
  reveal: "A voltage signal. The controller reads electrical values, and sensors convert the real world into them." },
 ideas: [
  { t: "Match sensor to job", d: "Distance uses ultrasonic or infrared. Light and lines use light sensors. Heat uses a temperature sensor. Turning uses a gyroscope." },
  { t: "Range and accuracy", d: "Every sensor has a range it can sense and an error. A sensor for 5 metres may be useless at 5 centimetres." },
  { t: "Sensors can fail", d: "Noise, dirt and sunlight disturb readings. Good designs check and average readings rather than trust one value." }
 ],
 play: { type: "scene", q: "A fictional robot must follow a black line on a white floor. Tap the sensor it needs.",
  spots: [{ label: "Infrared line sensor", ok: true, fb: "Right. Black reflects less light than white, so the robot can tell them apart." }, { label: "Temperature sensor", ok: false, fb: "It measures heat, not floor colour." }, { label: "Microphone", ok: false, fb: "Sound does not tell dark from light." }, { label: "Gyroscope", ok: false, fb: "It senses turning, not what the floor looks like." }],
  why: "A line sensor shines light at the floor and measures how much comes back. A black line returns less, which tells the robot where it is." },
 stretch: { type: "match", q: "Match each job to the sensor that does it.",
  pairs: [["Avoid a wall", "Ultrasonic distance sensor"], ["Follow a line", "Infrared line sensor"], ["Know it has tipped over", "Gyroscope or accelerometer"], ["Switch on a fan when hot", "Temperature sensor"]],
  why: "A mechatronics engineer picks the sensor that measures the exact thing the job depends on." },
 rescue: { hint: "Ask: what exact thing must the robot know about?",
  play: { type: "pick", q: "A robot must know if it is about to fall down stairs. Which sensor fits best?",
   options: [{ t: "A downward distance sensor", ok: true, fb: "Right. A sudden big distance means a drop." }, { t: "A microphone", ok: false, fb: "Sound does not show a drop." }, { t: "A temperature sensor", ok: false, fb: "Heat does not show a drop." }],
   why: "Cliff sensors measure the floor distance. A sudden jump in distance means a drop and the robot stops." } },
 recall: { q: "Which sensor finds a black line on a white floor?", options: ["Infrared line sensor", "Microphone", "Gyroscope"], answer: 0, why: "It measures how much light the floor sends back." },
 skill: "making", pro: "Robot designers choose sensors by asking exactly what must be known and how precisely."
},
{
 id: "m4", course: "Introduction to mechatronics", title: "Keeping a robot arm safe",
 hook: "A fictional factory arm swings fast around a workbench. Someone walks into its zone. What should the design do?",
 predict: { q: "A person steps into a fast robot arm's zone. What should happen first?",
  options: ["The arm stops or slows at once", "The arm finishes its move", "Nothing, people should know better"], answer: 0,
  reveal: "The arm stops or slows at once. Safe designs never rely on people never making a mistake." },
 ideas: [
  { t: "Layers of safety", d: "Use several protections together: guards, sensors and a big red emergency stop." },
  { t: "Fail safe", d: "If a sensor or power fails, the robot should stop, not carry on. Stopped is the safe state." },
  { t: "Safety beats speed", d: "A slower, safer cell is better than a faster one that hurts someone. Safety rules are set before the speed targets." }
 ],
 play: { type: "decide", q: "You design the safety for a fictional robot arm.",
  steps: [
   { q: "The cell needs a way to protect a person who enters its zone. What do you choose?",
    options: [{ t: "A zone sensor that stops the arm, plus an emergency stop button", score: 2, fb: "Right. Automatic and manual protection together." }, { t: "A sign saying keep out", score: 0, fb: "Signs do not stop machines." }, { t: "Only an emergency stop that a person must press", score: 1, fb: "Useful, but it fails if nobody is close enough to press it." }] },
   { q: "The line manager wants the arm 30 percent faster. How do you respond?",
    options: [{ t: "Test that it still stops in time at the new speed, then decide", score: 2, fb: "Right. Faster means more stopping distance." }, { t: "Agree, speed is always good", score: 0, fb: "Stopping distance grows with speed." }, { t: "Refuse without looking at data", score: 1, fb: "Safe, but check the data. It may be possible." }] }
  ],
  why: "Safety must work even when people make mistakes. Speed changes must be checked against stopping distance before they are approved." },
 stretch: { type: "multi", q: "Which TWO features make the robot arm fail safe?",
  options: [{ t: "Power loss makes the brakes lock the arm", ok: true }, { t: "A broken zone sensor stops the arm", ok: true }, { t: "A sign that says stay away", ok: false }, { t: "A faster motor", ok: false }, { t: "A password on the code", ok: false }],
  why: "Fail safe means that when a part fails, the robot goes to a safe state. Signs, speed and passwords do not do that." },
 rescue: { hint: "Fail safe means that when something breaks, the machine ends up stopped.",
  play: { type: "pick", q: "The safety sensor wire is cut. What should the robot do?",
   options: [{ t: "Stop and report a fault", ok: true, fb: "Right. No signal is treated as danger." }, { t: "Carry on as normal", ok: false, fb: "It would be blind to people nearby." }, { t: "Speed up to finish the job", ok: false, fb: "That raises danger." }],
   why: "A silent sensor must count as danger, so the system stops." } },
 recall: { q: "What does fail safe mean for a robot?", options: ["A failure leads to the stopped, safe state","The robot never fails","The robot carries on at half speed"], answer: 0, why: "If a sensor or power fails, the robot stops. Stopped is the safe state." },
 skill: "arguing", pro: "Robot safety engineers test stopping times and fail-safe behaviour before a machine ever works near people."
}
]};

window.TRY_LEARN["materials-engineering"] = { v: 1, missions: [
{
 id: "m1", course: "Chemistry", title: "Three families of stuff",
 hook: "Why is copper wire a conductor, a plate hard and brittle, and a bag stretchy? It starts inside the material.",
 predict: { q: "Why does a copper wire carry electricity so well?",
  options: ["Some of its electrons move freely", "It is heavy", "It is shiny"], answer: 0,
  reveal: "Some of its electrons move freely. Metal atoms share a sea of loose electrons, which carry current and heat easily." },
 ideas: [
  { t: "Metals", d: "Metal atoms share free electrons. So metals conduct, can be bent into shapes, and are usually strong and tough." },
  { t: "Ceramics and glass", d: "Very strong bonds make them hard and good with heat, but brittle. They are poor conductors, so plates and tiles are made of them." },
  { t: "Polymers", d: "Plastics are long chain molecules. They are light, cheap and flexible, poor conductors, and soften when warm." }
 ],
 play: { type: "sort", q: "Sort each object by its material family.",
  bins: ["Metal", "Ceramic or glass", "Polymer"],
  cards: [{ t: "Copper wire", bin: 0 }, { t: "Steel nail", bin: 0 }, { t: "Window glass", bin: 1 }, { t: "Bathroom tile", bin: 1 }, { t: "Plastic carrier bag", bin: 2 }, { t: "Nylon rope", bin: 2 }],
  why: "Copper and steel are metals. Glass and tile are ceramics. Plastic bags and nylon are polymers made of long chains." },
 stretch: { type: "pick", q: "A kettle handle must be light, easy to mould and must not get too hot to hold. Which family fits best?",
  options: [{ t: "A polymer", ok: true, fb: "Right. Light, shapeable and a poor conductor of heat." }, { t: "A metal like steel", ok: false, fb: "Strong, but it would conduct heat straight into your hand." }, { t: "A ceramic", ok: false, fb: "It resists heat but is brittle and heavy for a handle." }],
  why: "Each family has strengths. A poor heat conductor that can be moulded cheaply makes a polymer the usual choice." },
 rescue: { hint: "Glass is hard, tolerates heat and shatters instead of bending.",
  play: { type: "pick", q: "Which family does window glass belong to?",
   options: [{ t: "Ceramics and glass", ok: true, fb: "Right." }, { t: "Metals", ok: false, fb: "Metals bend and conduct, glass does not." }, { t: "Polymers", ok: false, fb: "Glass is not made of long chain molecules." }],
   why: "Glass is a brittle, hard material in the ceramics and glass family." } },
 recall: { q: "Which family is made of long chain molecules?", options: ["Polymers", "Metals", "Ceramics"], answer: 0, why: "Polymers, such as plastics, are chains of small repeating units." },
 skill: "noticing", pro: "Materials engineers choose a family first, then fine tune the exact material for the product."
},
{
 id: "m2", course: "Physics", title: "Force per area",
 hook: "A high heel can dent a wooden floor that an elephant does not. Same idea: force squeezed into a tiny area.",
 predict: { q: "The same 1000 N pull hits a thick rod and a thin rod of the same metal. Which is more likely to break?",
  options: ["The thin rod", "The thick rod", "Both equally"], answer: 0,
  reveal: "The thin rod. The same force is squeezed into less area, so every part of the metal works harder." },
 ideas: [
  { t: "Stress", d: "Stress = force / area. It tells how hard each bit of material is working. A common unit is MPa, which is newtons per square millimetre." },
  { t: "Compare with strength", d: "Every material has a yield stress. Mild steel yields at about 250 MPa. Stress above that means permanent bending." },
  { t: "More area, less stress", d: "Doubling the area halves the stress. That is why cables, bolts and ropes are made thicker for heavier loads." }
 ],
 play: { type: "calc", q: "A rod of 50 mm2 cross section is pulled with 10,000 N. What stress is in it, in MPa (N per mm2)?",
  given: [{ k: "Force", v: "10,000 N" }, { k: "Area", v: "50 mm2" }], answer: 200, tol: 1, unit: "MPa",
  steps: ["Stress = force / area", "10,000 N / 50 mm2", "= 200 N per mm2 = 200 MPa"],
  why: "200 MPa is below mild steel's yield of about 250 MPa, so the rod survives with some margin." },
 stretch: { type: "pick", q: "Bar A has 40 mm2 and bar B has 80 mm2. Both carry 12,000 N. Steel yields at 250 MPa. Which bar yields?",
  options: [{ t: "Bar A: 300 MPa is over 250", ok: true, fb: "Right. 12,000 / 40 = 300 MPa, above the 250 MPa limit." }, { t: "Bar B: it is bigger", ok: false, fb: "Bar B has 150 MPa, well within the limit." }, { t: "Both, they carry the same load", ok: false, fb: "Different areas give different stresses." }],
  why: "Same force, different area, different stress. Bar B at 150 MPa is safe, but bar A is stressed beyond its yield." },
 rescue: { hint: "Double the area, halve the stress.",
  play: { type: "pick", q: "A rod has 100 MPa stress. You swap it for a rod with twice the area. What is the new stress?",
   options: [{ t: "50 MPa", ok: true, fb: "Right. Twice the area, half the stress." }, { t: "200 MPa", ok: false, fb: "More area spreads the load, so stress falls." }, { t: "100 MPa", ok: false, fb: "Stress depends on area, so it changes." }],
   why: "Stress = force / area. Doubling the area halves it." } },
 recall: { q: "Stress is force divided by what?", options: ["Area","Length","Mass"], answer: 0, why: "Stress = force / area. More area means less stress." },
 skill: "numbers", pro: "Engineers compare the stress in a part with the material's yield stress to decide how thick the part must be."
},
{
 id: "m3", course: "Introduction to materials engineering", title: "Stiffness from a test",
 hook: "A lab pulls a metal strip until it snaps and records every number. That graph is a material's fingerprint.",
 predict: { q: "The same load pulls a steel wire and an aluminium wire of equal size. Which stretches more?",
  options: ["The aluminium wire", "The steel wire", "Both the same"], answer: 0,
  reveal: "Aluminium. It is about three times less stiff than steel, so it stretches about three times as much.", viz: { kind:"bars", unit:"x stretch", items:[{ t:"Steel", v:1 }, { t:"Aluminium", v:3 }], hi:1 } },
 ideas: [
  { t: "Tensile test", d: "A machine pulls a sample slowly while recording force and stretch. Stress is force/area, strain is extension/original length." },
  { t: "Stiffness number", d: "E = stress / strain on the straight part of the graph. Steel is about 200 GPa and aluminium about 70 GPa.", viz: { kind:"bars", unit:"GPa", items:[{ t:"Steel", v:200 }, { t:"Aluminium", v:70 }], hi:0 } },
  { t: "Steep means stiff", d: "A steeper straight line means a stiffer material. After the straight part come yield, then fracture.", viz: { kind:"steps", items:["Straight line", "Yield", "Fracture"] } }
 ],
 play: { type: "calc", q: "In a test, 100 MPa of stress gives a strain of 0.0005. Find the stiffness E in GPa. (1 GPa = 1000 MPa)",
  given: [{ k: "Stress", v: "100 MPa" }, { k: "Strain", v: "0.0005" }], answer: 200, tol: 1, unit: "GPa",
  steps: ["E = stress / strain", "100 / 0.0005 = 200,000 MPa", "200,000 MPa = 200 GPa"],
  why: "That matches steel, about 200 GPa. A lab can identify a mystery metal from this number." },
 stretch: { type: "calc", q: "A 2 m aluminium bar (E = 70 GPa = 70,000 MPa) carries 140 MPa. By how many millimetres does it stretch?",
  given: [{ k: "Stress", v: "140 MPa" }, { k: "E", v: "70,000 MPa" }, { k: "Length", v: "2000 mm" }], answer: 4, tol: 0.05, unit: "mm",
  steps: ["Strain = stress / E = 140 / 70,000 = 0.002", "Extension = strain x length", "0.002 x 2000 mm = 4 mm"],
  why: "Strain 0.002 means 0.2 percent longer. Over 2 metres that is 4 mm, which could matter in a precise machine." },
 rescue: { hint: "Strain is a ratio, so it has no unit. Multiply it by the original length for the stretch.",
  play: { type: "pick", q: "A 1000 mm wire has a strain of 0.001. How much does it stretch?",
   options: [{ t: "1 mm", ok: true, fb: "Right. 0.001 x 1000 = 1." }, { t: "0.001 mm", ok: false, fb: "You forgot to multiply by the length." }, { t: "1000 mm", ok: false, fb: "Strain is a tiny fraction, not the whole length." }],
   why: "Extension = strain x original length = 0.001 x 1000 mm = 1 mm." } },
 recall: { q: "Which is stiffer, steel or aluminium?", options: ["Steel","Aluminium","They are equal"], answer: 0, why: "Steel's E is about 200 GPa, aluminium's about 70 GPa." },
 skill: "making", pro: "Materials testing labs run tensile tests to certify that steel and aluminium deliveries meet their specifications."
},
{
 id: "m4", course: "Introduction to materials engineering", title: "New or recycled?",
 hook: "A company wants an eco-friendly bike frame. Recycled aluminium sounds green, but is it really?",
 predict: { q: "Recycling aluminium needs roughly what share of the energy used to make new aluminium from ore?",
  options: ["About 5 percent", "About 50 percent", "About 95 percent"], answer: 0,
  reveal: "About 5 percent. Melting scrap takes far less energy than extracting it from ore.", viz: { kind:"bars", unit:"% energy", items:[{ t:"New from ore", v:100 }, { t:"Recycled", v:5 }], hi:1 } },
 ideas: [
  { t: "Whole life cost", d: "Judge a material from mining to disposal: making it, using it, and what happens at the end." },
  { t: "Aluminium recycles well", d: "It can be melted and reused again and again with little loss of quality, saving about 95 percent of the energy." },
  { t: "Look for trade-offs", d: "Recycling needs collection and sorting, and mixed materials are hard to separate. Be honest about the limits." }
 ],
 play: { type: "multi", q: "Which TWO are the strongest reasons for choosing recycled aluminium for a bike frame?",
  options: [{ t: "It uses about 5 percent of the energy of making new", ok: true }, { t: "It can be recycled again with little loss of quality", ok: true }, { t: "Recycled metal is always lighter", ok: false }, { t: "It sounds green in adverts", ok: false }, { t: "It never needs testing", ok: false }],
  why: "Energy saving and reusability are facts a designer can check. Advertising value and skipping tests are not engineering reasons." },
 stretch: { type: "calc", q: "Suppose new aluminium takes 15 kWh per kg (a round example). Recycled takes 5 percent of that. For 20 kg, how many kWh are saved?",
  given: [{ k: "New", v: "15 kWh per kg (example)" }, { k: "Recycled", v: "5 percent of that" }, { k: "Batch", v: "20 kg" }], answer: 285, tol: 2, unit: "kWh",
  steps: ["New: 20 x 15 = 300 kWh", "Recycled: 5 percent of 300 = 15 kWh", "Saved: 300 - 15 = 285 kWh"],
  why: "That is 95 percent of 300 kWh. Recycling saves almost all of the energy." },
 rescue: { hint: "Saving = new energy minus recycled energy. Recycled is 5 percent of new.",
  play: { type: "pick", q: "Making an item new costs 100 units of energy. Recycling costs 5 percent of that. How much is saved?",
   options: [{ t: "95 units", ok: true, fb: "Right. 100 - 5 = 95." }, { t: "5 units", ok: false, fb: "That is the recycled cost, not the saving." }, { t: "50 units", ok: false, fb: "5 percent is far less than half." }],
   why: "Recycling costs 5, so the saving is 100 - 5 = 95 units." } },
 recall: { q: "How should a designer compare materials fairly?", options: ["Over their whole life, from making to disposal","By price only","By colour"], answer: 0, why: "A whole life view covers making, using and disposing of the material." },
 skill: "planning", pro: "Materials engineers do life-cycle assessments to compare products honestly from raw material to disposal."
}
]};
