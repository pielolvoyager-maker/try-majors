/* Tryversity v6 learning missions: health faculty. Fictional cases only. Training scenarios, not medical advice. */
window.TRY_LEARN = window.TRY_LEARN || {};

window.TRY_LEARN["medicine"] = { v: 1, missions: [
{
  id: "m1", course: "Human Physiology", title: "Your heart is a pump",
  hook: "Your heart beats about 100,000 times a day. How much blood does it move every single minute?",
  viz: {"kind":"pulse","rate":70,"unit":"beats/min","shape":"beat"},
  predict: { q: "Sitting still, about how much blood does an adult heart pump per minute?",
    options: ["About 5 litres, a big water bottle", "About 50 mL, a spoonful", "About 50 litres, a bathtub"], answer: 0,
    reveal: "About 5 litres. That is roughly all the blood in your body, so your whole supply passes through the heart about once a minute." },
  ideas: [
    { t: "Rate times squeeze", d: "Each beat pushes out some blood, called the stroke volume. Beats per minute times stroke volume gives blood moved per minute." },
    { t: "Resting numbers", d: "At rest an adult heart beats about 70 times a minute and pushes out about 70 mL a beat. That is close to 5 litres a minute." },
    { t: "Exercise turns it up", d: "Running raises both numbers because muscles need more oxygen.", viz: {"kind":"bars","items":[{"t":"At rest","v":5},{"t":"Running","v":15}],"unit":"L/min","hi":1} }
  ],
  play: { type: "calc", q: "A resting adult has 75 beats a minute and a stroke volume of 70 mL. How many litres a minute does the heart pump?",
    given: [{ k: "Heart rate", v: "75 beats per minute" }, { k: "Stroke volume", v: "70 mL per beat" }], answer: 5.25, tol: 0.1, unit: "L/min",
    steps: ["Multiply rate by stroke volume: 75 x 70 = 5,250 mL a minute.", "1,000 mL make 1 litre, so divide by 1,000.", "Result: 5.25 litres a minute."],
    why: "Doctors call this cardiac output. If it drops, organs may not get enough oxygen, so it is a core check in sick patients." },
  stretch: { type: "estimate", q: "Your blood volume is about 5 litres. On a run the heart moves 15 litres a minute. How many full laps does your blood make per minute?",
    min: 0, max: 10, step: 1, unit: "laps a minute", start: 1, answer: [3, 3],
    why: "15 divided by 5 is 3. On a hard run blood can circle the body about three times a minute or more, which keeps the muscles fed with oxygen." },
  rescue: { hint: "Beats per minute times millilitres per beat gives millilitres per minute. The blood must be moved, so multiply.",
    play: { type: "fill", q: "Complete the cardiac output idea.", text: "Blood moved per minute = heart ___ x ___ volume.",
      blanks: [{ answer: "rate", options: ["rate", "size", "colour"] }, { answer: "stroke", options: ["stroke", "lung", "bone"] }],
      why: "Heart rate is how often it beats. Stroke volume is how much leaves with each beat. Together they give the output." } },
  recall: { q: "About how much blood does a resting adult heart pump in a minute?", options: ["About 5 litres", "About 500 mL", "About 50 litres"], answer: 0,
    why: "70 beats x 70 mL is close to 5 litres, about all the blood in the body." },
  skill: "numbers", pro: "Intensive care doctors watch a patient's heart output all night to see if the pump is keeping up with the body."
},
{
  id: "m2", course: "Introduction to Clinical Skills", title: "How a doctor starts a visit",
  hook: "Before any scan or machine, the strongest tool in the room is a question. Which one comes first?",
  predict: { q: "A new patient walks into the clinic. What does the doctor do first?",
    options: ["Greet them and ask what brought them in", "Order a blood test straight away", "Start the physical exam"], answer: 0,
    viz: {"kind":"steps","items":["Story","Exam","Decide"]},
    reveal: "Greeting and listening come first. The patient's own story often points to the cause and helps them relax." },
  ideas: [
    { t: "History first", d: "The history is the patient's story: what hurts, since when, how bad. It tells the doctor which exam and tests to use." },
    { t: "Then examine", d: "The exam follows the story: look, listen with a stethoscope, feel. Doctors clean their hands before touching a patient." },
    { t: "Explain and check", d: "The visit ends with the plan in simple words. The doctor asks the patient to say it back, which catches misunderstandings early." }
  ],
  play: { type: "order", q: "Put a first clinic visit in the right order.",
    items: ["Wash hands and greet the patient", "Ask about the problem and listen", "Examine the patient", "Decide on tests or treatment", "Explain the plan and check it was understood"],
    why: "The story guides the exam, the exam guides the decision, and the explanation comes last because it uses everything before it." },
  stretch: { type: "scene", q: "Tap the two things a doctor does before touching the patient.",
    spots: [{ label: "Hand wash basin", ok: true, fb: "Clean hands protect the patient from germs." },
      { label: "Greeting the patient", ok: true, fb: "A hello and your name build trust before any touch." },
      { label: "Prescription pad", ok: false, fb: "A prescription comes after you know what is wrong." },
      { label: "Scan screen", ok: false, fb: "Scans are ordered after the story and exam, not before." }],
    why: "Clean hands and a friendly introduction come before touching. Prescriptions and scans come later, once the story is clear." },
  rescue: { hint: "Think of a detective: first hear the story, then look for evidence, then decide.",
    play: { type: "pick", q: "What comes right after the doctor has listened to the story?", options: [
      { t: "Examine the patient", ok: true, fb: "Yes. The story tells the doctor where to look." },
      { t: "Hand out medicine", ok: false, fb: "Too early. The cause is not clear yet." },
      { t: "End the visit", ok: false, fb: "The doctor still has to check and explain." }],
      why: "History, then exam, then decision. Each step uses what the one before found." } },
  recall: { q: "What does a doctor do first in a clinic visit?", options: ["Listen to the patient's story", "Order a scan", "Write a prescription"], answer: 0,
    why: "The history is the first step and guides everything after it." },
  skill: "people", pro: "Family doctors, emergency teams and surgeons all start with the patient's story, and good ones listen far more than they talk."
},
{
  id: "m3", course: "Biochemistry: Reading a Blood Test", title: "Is this number normal?",
  hook: "A blood test returns dozens of numbers. One small number can change a doctor's whole plan.",
  predict: { q: "Lab results come with a reference range. What is it?",
    options: ["The span where most healthy people's results fall", "The most dangerous values", "The price range of the test"], answer: 0,
    reveal: "It is the span where most healthy people land. Labs build it from many healthy people, and it can differ by age, sex and lab." },
  ideas: [
    { t: "Range as a ruler", d: "A reference range covers about 95 out of every 100 healthy people. The other 5 fall outside it.", viz: {"kind":"range","min":5,"max":25,"lo":10,"hi":20,"unit":"Test X","label":"Healthy range"} },
    { t: "Out of range is a clue", d: "A result just outside the range may be normal for that person. Doctors look at the patient and often repeat the test.", viz: {"kind":"range","min":5,"max":25,"lo":10,"hi":20,"unit":"Test X","label":"Just over","mark":21} },
    { t: "Direction matters", d: "High and low mean different things. Low haemoglobin can point to anaemia. High fasting glucose can point to diabetes." }
  ],
  play: { type: "sort", q: "Test X has a reference range of 10 to 20. Sort each result.", bins: ["Low", "In range", "High"],
    cards: [{ t: "Result 7", bin: 0 }, { t: "Result 15", bin: 1 }, { t: "Result 25", bin: 2 }, { t: "Result 9", bin: 0 }, { t: "Result 12", bin: 1 }, { t: "Result 31", bin: 2 }],
    why: "Below 10 is low, 10 to 20 is in range, above 20 is high. Sorting is only step one: the doctor then asks what it means for this person." },
  stretch: { type: "pick", q: "Ali's Test X result is 21, just over the range of 10 to 20. He feels fine. What does a careful doctor do?", options: [
    { t: "Start treatment for a serious disease at once", ok: false, fb: "One small result outside the range does not prove a disease." },
    { t: "Look at the whole picture and maybe repeat the test", ok: true, fb: "Yes. A slight miss is a clue, so the doctor checks it again." },
    { t: "Ignore all lab results from now on", ok: false, fb: "Tests are useful. They just need careful reading." }],
    why: "Because 5 in 100 healthy people sit outside the range, a result just over the line is a reason to look closer, not to panic." },
  rescue: { hint: "Is the result below, inside or above the range? Compare it with both ends.",
    play: { type: "pick", q: "A range is 10 to 20 and the result is 5. What is it?", options: [
      { t: "Low", ok: true, fb: "Yes. 5 is below the bottom of the range." },
      { t: "High", ok: false, fb: "High means above 20." },
      { t: "In range", ok: false, fb: "In range means between 10 and 20." }],
      why: "Compare the number with both ends of the range, then think about what it means." } },
  recall: { q: "Out of 100 healthy people, about how many fall inside a reference range?", options: ["About 95", "About 50", "All 100"], answer: 0,
    why: "Ranges cover about 95 percent of healthy people, so a few healthy people fall outside." },
  skill: "numbers", pro: "Doctors, lab scientists and pharmacists read ranges every day to screen for anaemia, infections and kidney problems."
},
{
  id: "m4", course: "Medical Ethics and Professionalism", title: "The secret diagnosis",
  hook: "A son asks you not to tell his grandmother her diagnosis. What does a good doctor do?",
  predict: { q: "Grandma is an adult who can make her own choices. Who decides what she is told?",
    options: ["Grandma herself", "Her eldest son", "The hospital manager"], answer: 0,
    reveal: "Grandma decides. Families are heard, but a patient who can choose owns her own information." },
  ideas: [
    { t: "Autonomy", d: "Autonomy means the patient decides about their own care. Doctors give honest facts and support, not orders." },
    { t: "Ask, do not assume", d: "Families and cultures differ. Some patients want relatives to hear first. The doctor asks: how much do you want to know?" },
    { t: "Care for the family", d: "Family fear is real. A good doctor listens to it and offers to talk together, while keeping the patient at the centre." }
  ],
  play: { type: "decide", q: "Grandma's son does not want her told. Handle the case.", why: "Respecting what the patient wants to know, while staying honest and kind, is the heart of medical ethics.",
    steps: [
      { q: "The son asks you to hide the diagnosis. What is your first move?", options: [
        { t: "Agree and promise silence", score: 0, fb: "You promised before asking Grandma. That takes away her choice." },
        { t: "Tell him you hear his worry, then ask Grandma what she wants to know", score: 2, fb: "Respectful to both. Grandma's wish leads the way." },
        { t: "Tell Grandma everything at once, ignoring him", score: 1, fb: "Honest, but you skipped asking how much she wants to hear." }] },
      { q: "Grandma says: tell my son, I would rather not hear the details. Now what?", options: [
        { t: "Share what she wants and offer more later", score: 2, fb: "She keeps control and can change her mind any time." },
        { t: "Insist she must hear every detail", score: 0, fb: "Forcing facts on her ignores her wish." },
        { t: "Tell the son but write nothing down", score: 1, fb: "Her wish should be recorded so the whole team follows it." }] }] },
  stretch: { type: "pick", q: "A competent 40 year old refuses a treatment you recommend. What do you do?", options: [
    { t: "Explain the risks clearly, check they understood, respect the choice", ok: true, fb: "Yes. Informed choice means the patient decides with full information." },
    { t: "Ask the family to overrule the patient", ok: false, fb: "A competent adult's decision is not the family's to overrule." },
    { t: "Stop seeing the patient", ok: false, fb: "Refusing one treatment does not end your duty of care." }],
    why: "The doctor's job is honest advice and a clear explanation. After that, the choice belongs to the patient." },
  rescue: { hint: "Ask whose body it is. That person leads the decision.",
    play: { type: "pick", q: "What does autonomy mean in medicine?", options: [
      { t: "The patient decides about their own care", ok: true, fb: "Yes, after hearing honest information." },
      { t: "The doctor decides everything", ok: false, fb: "Doctors advise. They do not decide for a capable adult." },
      { t: "The family decides", ok: false, fb: "Family is heard, but the patient leads." }],
      why: "Autonomy puts the patient at the centre, with the doctor as an honest guide." } },
  recall: { q: "Who decides how much a capable adult patient is told?", options: ["The patient", "The doctor alone", "Any relative"], answer: 0,
    why: "Autonomy: capable adults decide about their own information and care." },
  skill: "arguing", pro: "Hospitals have ethics committees where doctors, nurses and lawyers talk through hard cases like this one."
}
] };

window.TRY_LEARN["dentistry"] = { v: 1, missions: [
{
  id: "m1", course: "Oral Anatomy", title: "Teeth have jobs",
  hook: "You carry chisels, daggers and millstones in your mouth. Why are your teeth not all the same shape?",
  predict: { q: "How many teeth does a full adult set have, wisdom teeth included?",
    options: ["32", "20", "44"], answer: 0,
    reveal: "32: 8 incisors, 4 canines, 8 premolars and 12 molars. Children first grow 20 baby teeth." },
  ideas: [
    { t: "Shape fits the job", d: "Incisors at the front cut like chisels. Canines tear food. Premolars and molars at the back crush and grind." },
    { t: "Three layers", d: "Enamel is the hardest tissue in the body. The soft pulp inside has nerves and blood vessels.", viz: {"kind":"steps","items":["Enamel","Dentine","Pulp"]} },
    { t: "Counting the set", d: "An adult has 32 teeth in all. The baby set has 20 teeth and no premolars.", viz: {"kind":"bars","items":[{"t":"Incisors","v":8},{"t":"Canines","v":4},{"t":"Premolars","v":8},{"t":"Molars","v":12}],"unit":"teeth","hi":3} }
  ],
  play: { type: "match", q: "Match each part of the mouth to its job.",
    pairs: [["Incisors", "Cut food like chisels"], ["Canines", "Tear food"], ["Molars", "Grind food flat"], ["Pulp", "Soft centre with nerves"]],
    why: "Every shape has a job. Dentists learn the jobs because a lost tooth changes how a person bites, speaks and smiles." },
  stretch: { type: "calc", q: "A child has 20 baby teeth: 8 incisors, 4 canines and the rest molars. How many baby molars?",
    given: [{ k: "Baby teeth in total", v: "20" }, { k: "Incisors", v: "8" }, { k: "Canines", v: "4" }], answer: 8, tol: 0, unit: "molars",
    steps: ["Add the teeth you know: 8 + 4 = 12.", "Subtract from the total: 20 - 12 = 8 baby molars."],
    why: "Baby molars are later replaced by premolars. Adults also grow 12 new molars at the back, so 32 teeth in all." },
  rescue: { hint: "Which tooth is wide and flat, made for crushing a nut?",
    play: { type: "pick", q: "Which tooth is best for grinding food?", options: [
      { t: "A molar", ok: true, fb: "Yes. Molars are broad and bumpy for grinding." },
      { t: "An incisor", ok: false, fb: "Incisors are thin and sharp, made for cutting." },
      { t: "A canine", ok: false, fb: "Canines are pointed for tearing." }],
      why: "Shape follows job: thin edges cut, points tear, broad tops grind." } },
  recall: { q: "What is the hardest tissue in the human body?", options: ["Enamel", "Bone", "Dentine"], answer: 0,
    why: "Enamel is harder than bone, and the body cannot regrow it once it is lost." },
  skill: "noticing", pro: "Dentists name every tooth by type and position so each patient's mouth can be recorded on a chart."
},
{
  id: "m2", course: "Preventive Dentistry", title: "How a cavity is born",
  hook: "A cavity is a tiny hole made by tiny living things that eat what you eat. Here is how it happens.",
  predict: { q: "What actually makes the hole in a tooth?",
    options: ["Acid made by bacteria after sugar", "Sugar scratching the tooth", "Cold drinks cracking it"], answer: 0,
    viz: {"kind":"steps","items":["Sugar","Bacteria","Acid","Cavity"]},
    reveal: "Bacteria in plaque turn sugar into acid. The acid dissolves enamel minerals." },
  ideas: [
    { t: "Plaque is a germ film", d: "Plaque is a sticky film of bacteria on the teeth. It starts building up again within hours after brushing." },
    { t: "Sugar becomes acid", d: "Bacteria feed on sugar and make acid. Below about pH 5.5 the acid starts to dissolve enamel." },
    { t: "Time is the enemy", d: "Each sugar hit starts an acid attack of roughly 20 minutes or more, until saliva calms it down. Sipping all day gives teeth no break." }
  ],
  play: { type: "order", q: "Put the story of a cavity in order.",
    items: ["Plaque sits on the tooth", "Sugar arrives in the mouth", "Bacteria turn sugar into acid", "Acid dissolves minerals from the enamel", "A hole forms and grows deeper"],
    why: "No plaque, no sugar or no time means no cavity. Each step is a place where a person can break the chain." },
  stretch: { type: "calc", q: "Each sugar hit means about 20 minutes of acid attack. Sam sips a sweet drink 5 times, hours apart. How many minutes of attack is that?",
    given: [{ k: "Acid attack per sugar hit", v: "20 minutes" }, { k: "Separate sips", v: "5" }], answer: 100, tol: 0, unit: "minutes",
    steps: ["Each sip is a new sugar hit.", "Multiply: 5 x 20 = 100 minutes."],
    why: "The same drink gulped once with a meal would be one attack of about 20 minutes. Sipping all day leaves enamel little time to recover." },
  rescue: { hint: "Plaque plus sugar makes acid. Ask which of the options is the thing that dissolves enamel.",
    play: { type: "pick", q: "Which of these directly dissolves enamel?", options: [
      { t: "Acid", ok: true, fb: "Yes. Bacteria make it from sugar." },
      { t: "Saliva", ok: false, fb: "Saliva actually helps repair enamel." },
      { t: "Plain water", ok: false, fb: "Water does not harm enamel." }],
      why: "Acid is the direct cause. Sugar is the food, bacteria are the factory." } },
  recall: { q: "What do plaque bacteria make from sugar?", options: ["Acid", "Calcium", "Fluoride"], answer: 0,
    why: "Acid from the bacteria dissolves enamel minerals and starts a cavity." },
  skill: "systems", pro: "Dentists and school health teams use this chain to teach patients that fewer sugar hits and good brushing break it."
},
{
  id: "m3", course: "Dental Radiology", title: "Reading a tooth X-ray",
  hook: "An X-ray lets a dentist see a cavity hiding between two teeth. Does a cavity look dark or bright?",
  predict: { q: "On a tooth X-ray, how does a cavity usually look?",
    options: ["Darker than healthy enamel", "Brighter than healthy enamel", "Exactly the same"], answer: 0,
    reveal: "Darker. A cavity has lost minerals, so fewer X-rays are blocked and more reach the sensor." },
  ideas: [
    { t: "Dense is bright", d: "Dense material blocks X-rays and shows white.", viz: {"kind":"steps","items":["Pulp: dark","Dentine","Enamel: white"]} },
    { t: "Lost mineral is dark", d: "A cavity has lost mineral, so it lets more X-rays through and looks darker. Metal fillings block almost all and look very bright." },
    { t: "The bitewing", d: "A bitewing X-ray shows the crowns of upper and lower back teeth together, where cavities between teeth like to hide." }
  ],
  play: { type: "scene", q: "On this bitewing X-ray, tap the spot that most likely shows a cavity.",
    spots: [{ label: "Dark patch between molars", ok: true, fb: "Yes. A darker patch means lost mineral, a likely cavity." },
      { label: "Bright white blob on a molar", ok: false, fb: "A very bright blob is usually a metal filling." },
      { label: "Smooth bright outer edge", ok: false, fb: "That is healthy enamel, the whitest layer." },
      { label: "Gap between top and bottom", ok: false, fb: "That is just the empty space where teeth bite." }],
    why: "The dentist then checks the tooth in the mouth too. The X-ray shows where to look, and the dentist decides what it means." },
  stretch: { type: "spot", q: "A trainee wrote notes about a bitewing X-ray. Tap the line that is wrong.",
    lines: [{ t: "Enamel looks very white", bad: false, fb: "True: enamel is the densest part of a tooth." },
      { t: "Metal fillings look bright white", bad: false, fb: "True: metal blocks almost every X-ray." },
      { t: "Cavities usually look brighter than healthy enamel", bad: true, fb: "Cavities look darker because mineral was lost." },
      { t: "Bitewings show the crowns of back teeth", bad: false, fb: "True: they show the upper and lower crowns together." },
      { t: "Decayed areas let more X-rays through", bad: false, fb: "True: less mineral means less blocking." }],
    why: "Brightness tracks density. Dense things block X-rays and show white. Decay removes density, so it looks darker." },
  rescue: { hint: "More mineral blocks more X-rays and looks brighter. Lost mineral does the opposite.",
    play: { type: "pick", q: "A spot of enamel lost its minerals. On the X-ray it looks:", options: [
      { t: "Darker", ok: true, fb: "Yes. Less mineral blocks fewer X-rays." },
      { t: "Brighter", ok: false, fb: "Brighter means denser, which is the opposite." },
      { t: "Invisible", ok: false, fb: "It stays visible as a darker patch." }],
      why: "Dark equals less dense. That is how dentists spot early decay." } },
  recall: { q: "Why does a cavity look dark on an X-ray?", options: ["It lost mineral so more X-rays pass", "It is full of metal", "It is thicker than enamel"], answer: 0,
    why: "Less mineral blocks fewer X-rays, so more reach the sensor and the spot looks darker." },
  skill: "noticing", pro: "Dentists take bitewing X-rays at regular check-ups because cavities between teeth are hidden from any mirror."
},
{
  id: "m4", course: "Introduction to Dental Practice", title: "The scared patient",
  hook: "A seven year old grips the chair and will not open her mouth. Shouting will not work. What will?",
  predict: { q: "A scared child will not open her mouth. What helps most?",
    options: ["Explain, show the tool, then do it in small steps", "Say it does not hurt and start fast", "Ask the parent to hold her still"], answer: 0,
    reveal: "Small steps build trust. Surprises and force make fear grow and can put a child off dentists for years." },
  ideas: [
    { t: "Tell, show, do", d: "Use simple words, show the tool on a finger or a toy, then go gently. Small steps give control.", viz: {"kind":"steps","items":["Tell","Show","Do"]} },
    { t: "Honest words", d: "Say what they will feel: tickle, pressure, cold. Never promise nothing will happen, or trust breaks the first time it does." },
    { t: "Let them stop", d: "Agree a hand signal to pause. Children who can stop the dentist feel safe and often cooperate more, not less." }
  ],
  play: { type: "decide", q: "Layla, 7, is a fictional patient. Help her through the visit.", why: "Honesty, small steps and a way to pause turn a frightening visit into one the child can handle.",
    steps: [
      { q: "Layla grips the chair. How do you start?", options: [
        { t: "Say it is nothing and start the drill", score: 0, fb: "A surprise proves her fear was right." },
        { t: "Show the mirror on your finger, say what it does, let her touch it", score: 2, fb: "Tell, show, do in action. She meets the tool first." },
        { t: "Tell her to be brave like her brother", score: 1, fb: "Comparing can shame her and explains nothing." }] },
      { q: "Layla asks: will it hurt? What do you say?", options: [
        { t: "You may feel a tickle and pressure. Raise your hand and I will stop", score: 2, fb: "Honest, specific and gives her control." },
        { t: "No, nothing at all", score: 0, fb: "If she feels anything, she stops trusting you." },
        { t: "Do not worry", score: 1, fb: "Too vague. She asked a real question." }] }] },
  stretch: { type: "pick", q: "Midway through, Layla cries and raises her hand to pause. What do you do?", options: [
    { t: "Stop at once, comfort her, then ask if she can continue", ok: true, fb: "Yes. Keeping your promise protects trust for next time." },
    { t: "Finish quickly because it is almost done", ok: false, fb: "Ignoring the signal teaches her it is useless." },
    { t: "End the visit and say she was too difficult", ok: false, fb: "A short pause is usually enough, and blame adds fear." }],
    why: "A promised pause must really pause the work. Kept promises are what make a nervous child brave." },
  rescue: { hint: "The name gives the order: first you say, then you show, then you do.",
    play: { type: "pick", q: "What is the first step of tell, show, do?", options: [
      { t: "Tell the child in simple words", ok: true, fb: "Yes, telling comes first." },
      { t: "Do the treatment", ok: false, fb: "Doing comes last." },
      { t: "Show the drill without a word", ok: false, fb: "Showing is step two, after telling." }],
      why: "Tell, show, do. Predictable order helps a nervous child feel safe." } },
  recall: { q: "In tell, show, do, what comes right after telling?", options: ["Showing the tool", "Starting the drill", "Asking the parent to leave"], answer: 0,
    why: "Tell, then show the tool, then do the treatment." },
  skill: "people", pro: "Children's dentists spend much of their day on this: a calm first visit can create an adult who is happy to see a dentist."
}
] };

window.TRY_LEARN["pharmacy"] = { v: 1, missions: [
{
  id: "m1", course: "Pharmaceutics", title: "Milligrams in a spoon",
  hook: "A syrup bottle says 125 mg in every 5 mL. A child needs 250 mg. How much do you pour?",
  viz: {"kind":"bars","items":[{"t":"Syrup, 5 mL","v":125},{"t":"Dose needed","v":250}],"unit":"mg"},
  predict: { q: "A syrup has 125 mg in every 5 mL. How much gives 250 mg?",
    options: ["10 mL", "5 mL", "2.5 mL"], answer: 0,
    reveal: "10 mL. 250 mg is twice 125 mg, so you need twice the 5 mL." },
  ideas: [
    { t: "Concentration", d: "Concentration says how much medicine sits in a volume of liquid, like 125 mg per 5 mL. Every bottle label states it." },
    { t: "Dose over strength", d: "Volume to give = dose wanted divided by mg per mL. A strength of 125 mg per 5 mL is 25 mg in every 1 mL." },
    { t: "Why it matters", d: "The same medicine comes in different bottle strengths. Reading the strength wrongly can give double or half the dose." }
  ],
  play: { type: "calc", q: "A child's dose of Medicine A is 250 mg. The syrup has 125 mg in 5 mL. How many mL do you measure?",
    given: [{ k: "Dose wanted", v: "250 mg" }, { k: "Syrup strength", v: "125 mg per 5 mL" }], answer: 10, tol: 0, unit: "mL",
    steps: ["125 mg per 5 mL means 25 mg in each 1 mL.", "Divide the dose by that: 250 / 25 = 10.", "Measure 10 mL."],
    why: "This conversion from milligrams to millilitres is one of the most common sums in pharmacy, and it is checked by a second person." },
  stretch: { type: "calc", q: "Medicine A is dosed at 15 mg per kg. Rana, a fictional child, weighs 20 kg. The syrup is 125 mg per 5 mL. How many mL?",
    given: [{ k: "Dose rule", v: "15 mg per kg" }, { k: "Child's weight", v: "20 kg" }, { k: "Syrup strength", v: "125 mg per 5 mL" }], answer: 12, tol: 0, unit: "mL",
    steps: ["Find the dose: 15 x 20 = 300 mg.", "Syrup has 25 mg per mL.", "300 / 25 = 12 mL."],
    why: "Children's doses are worked out from body weight. A tiny slip in a step can mean a big error, so pharmacists double-check." },
  rescue: { hint: "First find how many mg are in 1 mL: divide 125 by 5. Then see how many of those fit in the dose.",
    play: { type: "fill", q: "Finish the sum.", text: "125 mg in 5 mL means ___ mg in 1 mL, so 250 mg needs ___ mL.",
      blanks: [{ answer: "25", options: ["25", "5", "625"] }, { answer: "10", options: ["10", "5", "50"] }],
      why: "125 / 5 = 25 mg per mL, and 250 / 25 = 10 mL. Always work out the strength of 1 mL first." } },
  recall: { q: "A syrup has 100 mg in 5 mL. A dose of 200 mg needs how much?", options: ["10 mL", "5 mL", "20 mL"], answer: 0,
    why: "100 mg in 5 mL is 20 mg per mL, and 200 / 20 = 10 mL." },
  skill: "numbers", pro: "Hospital and community pharmacists check children's doses by weight every day, always with a second pair of eyes."
},
{
  id: "m2", course: "Pharmacy Practice Skills", title: "Check the label",
  hook: "A tiny label slip can send the wrong medicine to the wrong person. Can you catch one?",
  predict: { q: "Which check matters most before handing over a medicine?",
    options: ["Name, medicine and dose all match the prescription", "The box looks neat", "The customer is in a hurry"], answer: 0,
    viz: {"kind":"steps","items":["Patient","Medicine","Dose","Directions","Expiry"]},
    reveal: "All three must match. Pharmacists check twice because a mistake here can harm a patient." },
  ideas: [
    { t: "Right person, right medicine", d: "Check the patient's name, ideally with a date of birth too, then the medicine and strength against the prescription." },
    { t: "Right dose and directions", d: "Check the strength, how many, how often and for how long. The directions must be clear to a worried parent." },
    { t: "Expiry and storage", d: "Check the expiry date and whether the medicine needs a fridge. A medicine past its date can be weaker or unsafe." }
  ],
  play: { type: "spot", q: "This is a fictional label check. Tap the line that is a problem.",
    lines: [{ t: "Patient name on the label matches the prescription", bad: false, fb: "A match is what we want." },
      { t: "Label says Medicine A 250 mg, prescription says Medicine A 500 mg", bad: true, fb: "The strengths differ, so the dose is wrong. Stop and check." },
      { t: "Expiry date is next year", bad: false, fb: "Plenty of shelf life left, so no problem." },
      { t: "Directions: 1 tablet, 3 times a day, for 5 days", bad: false, fb: "Clear and complete." }],
    why: "A mismatch in strength is an error even when the medicine name is right. The pharmacist stops and fixes it before it reaches the patient." },
  stretch: { type: "pick", q: "A customer picks Medicine A cold tablets and Medicine B headache tablets. Both contain the same active ingredient. What do you do?", options: [
    { t: "Explain they overlap, risking a double dose, and suggest one", ok: true, fb: "Yes. Catching hidden duplicates is a pharmacist's superpower." },
    { t: "Sell both, they are different brands", ok: false, fb: "Brands differ but the ingredient is the same, so doses add up." },
    { t: "Say nothing and let the customer choose", ok: false, fb: "The customer may not know about the overlap." }],
    why: "Many cold and pain products share ingredients. Taking two can add up to more than the safe daily amount." },
  rescue: { hint: "Compare the label with the prescription. Which detail does not match?",
    play: { type: "pick", q: "The prescription says 500 mg. The box says 250 mg. What do you do?", options: [
      { t: "Stop and check before handing it over", ok: true, fb: "Yes. A mismatch always gets checked." },
      { t: "Hand it over, it is close", ok: false, fb: "Half the strength could mean the treatment fails." },
      { t: "Change the prescription yourself", ok: false, fb: "Only the prescriber can change it." }],
      why: "Mismatch means stop. Fix it with the prescriber, never by guessing." } },
  recall: { q: "Which three details must match the prescription?", options: ["Patient, medicine and dose", "Box colour and price", "Pharmacy name and time"], answer: 0,
    why: "Right patient, right medicine and right dose are the core of every check." },
  skill: "noticing", pro: "Community and hospital pharmacists run these checks on hundreds of items a day, and catch mistakes before patients meet them."
},
{
  id: "m3", course: "Introduction to Pharmacology", title: "Half of it is gone",
  hook: "A medicine fades in your body like a hot drink cools. How long does it last?",
  predict: { q: "Medicine A has a half-life of 4 hours. What does that mean?",
    options: ["Half of what is in the body is cleared every 4 hours", "It works for exactly 4 hours", "Half the tablet is inactive"], answer: 0,
    reveal: "Every 4 hours, half of what is left is cleared. It keeps halving rather than dropping in a straight line." },
  ideas: [
    { t: "What half-life means", d: "Half-life is the time for the amount of medicine in the body to fall by half. Each half-life halves what is left." },
    { t: "Halving again", d: "Each half-life halves what is left, so the drop slows as the amount gets smaller.", viz: {"kind":"bars","items":[{"t":"Start","v":400},{"t":"After 1","v":200},{"t":"After 2","v":100},{"t":"After 3","v":50}],"unit":"mg"} },
    { t: "Dosing plans", d: "Medicines that clear fast are taken more often. Pharmacists use half-life to set how many doses to take in a day." }
  ],
  play: { type: "calc", q: "Medicine A: 400 mg is in the body and the half-life is 4 hours. How many mg remain after 12 hours?",
    given: [{ k: "Amount at start", v: "400 mg" }, { k: "Half-life", v: "4 hours" }, { k: "Time passed", v: "12 hours" }], answer: 50, tol: 0, unit: "mg",
    steps: ["12 hours / 4 hours = 3 half-lives.", "Halve three times: 400, 200, 100, 50.", "50 mg remain."],
    why: "Counting half-lives first makes the sum easy. Three halvings leave one eighth of the original amount." },
  stretch: { type: "estimate", q: "After 3 half-lives, about what percent of the medicine is still in the body?",
    min: 0, max: 100, step: 1, unit: "percent", start: 50, answer: [12, 13],
    why: "1/2, then 1/4, then 1/8, which is 12.5 percent. After 4 or 5 half-lives, almost all of it has gone." },
  rescue: { hint: "Halve the amount once for each half-life that has passed.",
    play: { type: "pick", q: "A medicine has a half-life of 6 hours. You start with 200 mg. How much is left after 6 hours?", options: [
      { t: "100 mg", ok: true, fb: "Yes. One half-life halves 200 to 100." },
      { t: "50 mg", ok: false, fb: "That would be two half-lives." },
      { t: "0 mg", ok: false, fb: "The amount halves but never jumps straight to zero." }],
      why: "One half-life means half is left. Two means a quarter. Three means an eighth." } },
  recall: { q: "After 2 half-lives, what fraction of the medicine remains?", options: ["One quarter", "One half", "None"], answer: 0,
    why: "Half of a half is a quarter." },
  skill: "systems", pro: "Pharmacists and doctors use half-life to decide how often a patient takes a medicine and when the next dose is safe."
},
{
  id: "m4", course: "Ethics in Pharmacy Practice", title: "No antibiotics for a cold",
  hook: "A customer begs for antibiotics for his cold, and they are on your shelf. Do you sell?",
  predict: { q: "Do antibiotics work against the viruses that cause colds?",
    options: ["No, they only work on bacteria", "Yes, they speed up recovery", "Only the strongest ones do"], answer: 0,
    reveal: "No. Antibiotics kill bacteria, not viruses. Using them wrongly helps bacteria become resistant." },
  ideas: [
    { t: "Viruses and bacteria", d: "Colds are caused by viruses. Antibiotics target bacteria, so they do nothing for a cold and can still cause side effects." },
    { t: "Resistance", d: "Each unnecessary use gives bacteria a chance to adapt. Resistant germs make future infections harder to treat for everyone." },
    { t: "Help, do not just refuse", d: "A pharmacist suggests what can help: rest, fluids, relief for symptoms, and when it is time to see a doctor." }
  ],
  play: { type: "decide", q: "Mr Hamad, a fictional customer, wants antibiotics for his cold.", why: "A good pharmacist protects the patient and the community, and still leaves the customer with a plan.",
    steps: [
      { q: "Mr Hamad insists: I need antibiotics for my cold. What do you do first?", options: [
        { t: "Sell them to avoid an argument", score: 0, fb: "They will not help a cold and add to resistance." },
        { t: "Ask about his symptoms, explain colds are viruses and offer what can help", score: 2, fb: "Caring, clear and honest. He leaves with a plan." },
        { t: "Say no and turn away", score: 1, fb: "The answer is right, but he leaves with no help." }] },
      { q: "He adds that he has had a fever and a bad cough for 10 days and feels worse. Now?", options: [
        { t: "Advise him to see a doctor today to be examined", score: 2, fb: "Worsening symptoms for days need an exam, and only a doctor can prescribe." },
        { t: "Sell antibiotics because he is worse", score: 0, fb: "You cannot tell if it is bacterial, so only a doctor should decide." },
        { t: "Tell him to wait another week", score: 1, fb: "It might be fine, but worsening symptoms deserve a check now." }] }] },
  stretch: { type: "pick", q: "A customer was prescribed antibiotics for 7 days. After 3 days she feels fine. What do you advise?", options: [
    { t: "Follow the doctor's instructions and ask the doctor before stopping early", ok: true, fb: "Yes. The doctor chose the plan for a reason." },
    { t: "Stop now since you feel fine", ok: false, fb: "Feeling better does not mean every germ is gone." },
    { t: "Save the rest for the next illness", ok: false, fb: "Leftover antibiotics are never a plan for a new illness." }],
    why: "Treatment plans are set for the infection, not for how you feel. Stopping or saving doses can leave germs behind." },
  rescue: { hint: "Antibiotics are for bacteria. Colds come from a different kind of germ.",
    play: { type: "pick", q: "What causes the common cold?", options: [
      { t: "A virus", ok: true, fb: "Yes, and antibiotics do not act on viruses." },
      { t: "Bacteria", ok: false, fb: "Some infections are bacterial, but colds are not." },
      { t: "Cold weather itself", ok: false, fb: "Cold air does not cause a cold, viruses do." }],
      why: "Know the cause before choosing the treatment." } },
  recall: { q: "Which germs do antibiotics work on?", options: ["Bacteria", "Viruses", "Both equally"], answer: 0,
    why: "Antibiotics work on bacteria only." },
  skill: "arguing", pro: "Pharmacists are often the first health worker people ask, so a kind no with a better plan is a daily skill."
}
] };

window.TRY_LEARN["nursing"] = { v: 1, missions: [
{
  id: "m1", course: "Anatomy and Physiology: Vital Signs", title: "Count the breaths",
  hook: "A nurse can learn a lot by quietly counting your breaths for a minute. What is she looking for?",
  predict: { q: "At rest, about how many breaths a minute does a healthy adult take?",
    options: ["12 to 20", "40 to 60", "2 to 5"], answer: 0,
    viz: {"kind":"range","min":5,"max":40,"lo":12,"hi":20,"unit":"breaths/min","label":"Normal at rest"},
    reveal: "12 to 20. Above 20, the body may be working hard to get oxygen." },
  ideas: [
    { t: "Respiratory rate", d: "Respiratory rate is breaths per minute. A healthy resting adult takes about 12 to 20. One breath is one rise and fall of the chest." },
    { t: "Counting shortcut", d: "Count for 30 seconds and multiply by 2, or count for 20 seconds and multiply by 3. A full minute is the most accurate." },
    { t: "Why nurses care", d: "A rising breathing rate is often one of the first signs a patient is getting worse, sometimes before other numbers change." }
  ],
  play: { type: "calc", q: "You count 9 breaths in 30 seconds. What is the rate per minute?",
    given: [{ k: "Breaths counted", v: "9" }, { k: "Counting time", v: "30 seconds" }], answer: 18, tol: 0, unit: "breaths/min",
    steps: ["A minute is 2 lots of 30 seconds.", "Multiply: 9 x 2 = 18 breaths a minute."],
    why: "18 is inside the normal 12 to 20 range. Nurses write the number on the chart so changes show over time." },
  stretch: { type: "calc", q: "Mr Hadi, a fictional patient, takes 14 breaths in 20 seconds. What is his rate per minute?",
    given: [{ k: "Breaths counted", v: "14" }, { k: "Counting time", v: "20 seconds" }], answer: 42, tol: 0, unit: "breaths/min",
    steps: ["A minute is 3 lots of 20 seconds.", "Multiply: 14 x 3 = 42 breaths a minute."],
    why: "42 is far above 20. A nurse would count a full minute to confirm and tell the senior nurse or doctor straight away." },
  rescue: { hint: "A shorter count must be scaled up to a full minute. How many 30 second blocks fit in one minute?",
    play: { type: "fill", q: "Fill in the shortcut.", text: "A 30 second count is multiplied by ___ and a normal adult rate is 12 to ___.",
      blanks: [{ answer: "2", options: ["2", "3", "30"] }, { answer: "20", options: ["20", "40", "60"] }],
      why: "Two lots of 30 seconds make a minute, and 12 to 20 is the usual resting range." } },
  recall: { q: "What is a normal resting breathing rate for an adult?", options: ["12 to 20 a minute", "40 to 60 a minute", "2 to 5 a minute"], answer: 0,
    why: "Healthy adults at rest take about 12 to 20 breaths a minute." },
  skill: "numbers", pro: "Ward nurses record breathing rate with pulse and temperature on charts, and a rising number is often the first alarm."
},
{
  id: "m2", course: "Fundamentals of Nursing Practice", title: "Clean hands, five moments",
  hook: "Cleaning hands saves more patients than most machines do. But when exactly must a nurse do it?",
  predict: { q: "When should a nurse clean her hands?",
    options: ["At set moments around every patient", "Only when hands look dirty", "Only at the start of a shift"], answer: 0,
    reveal: "At set moments, whether or not hands look dirty. Germs are invisible." },
  ideas: [
    { t: "Five moments", d: "The WHO's 5 moments: before touching a patient, before a clean task, after body fluids, after touching a patient, after touching surroundings.", viz: {"kind":"steps","items":["Before patient","Before task","After fluids","After patient","Surroundings"]} },
    { t: "Gel or soap", d: "Alcohol hand rub is quick and works on hands that are not visibly dirty. Visibly dirty hands need soap and water." },
    { t: "Why it matters", d: "Hands carry germs from one patient to the next. Clean hands protect patients who are already weak." }
  ],
  play: { type: "multi", q: "Which are real moments to clean your hands? Pick all that apply.", options: [
    { t: "Before touching a patient", ok: true }, { t: "After touching a patient", ok: true },
    { t: "After touching the patient's bedside table", ok: true }, { t: "Only when your gloves tear", ok: false },
    { t: "Only at the end of the shift", ok: false }, { t: "Only when hands look dirty", ok: false }],
    why: "Before and after touching a patient, and after touching their surroundings, are three of the five moments. Dirt that you cannot see still carries germs." },
  stretch: { type: "scene", q: "You touched the bed rail and next will dress a wound. Tap what you do first.",
    spots: [{ label: "Hand rub by the bed", ok: true, fb: "Yes. Clean hands come before a clean task like a dressing." },
      { label: "Wound dressing trolley", ok: false, fb: "Clean your hands first, then touch the supplies." },
      { label: "Patient's chart", ok: false, fb: "Paperwork can wait. Hands come first." },
      { label: "Window blind", ok: false, fb: "That is another surface, and not what comes next." }],
    why: "You touched the patient's surroundings, so you need a clean before a clean task. Hand rub takes about 20 seconds." },
  rescue: { hint: "Think of two touches: before you reach the patient and after you leave.",
    play: { type: "pick", q: "Right before you touch a patient, you should:", options: [
      { t: "Clean your hands", ok: true, fb: "Yes. That protects the patient from germs on your hands." },
      { t: "Clean only if they look dirty", ok: false, fb: "Germs cannot be seen, so the rule does not rely on looks." },
      { t: "Skip it if you cleaned an hour ago", ok: false, fb: "Hands touch many things in an hour." }],
      why: "The rule is tied to moments, not to how hands look." } },
  recall: { q: "How many hand hygiene moments does the WHO list?", options: ["5", "2", "10"], answer: 0,
    why: "The WHO calls them the 5 moments for hand hygiene." },
  skill: "systems", pro: "Infection control nurses audit hand cleaning on wards because it is one of the cheapest ways to prevent hospital infections."
},
{
  id: "m3", course: "Fundamentals of Nursing: Medication Safety", title: "The five rights",
  hook: "Nurses give hundreds of doses a week. A five-part check keeps every one of them safe.",
  predict: { q: "Before giving a medicine, what does a nurse check?",
    options: ["Patient, medicine, dose, route and time", "Only the medicine name", "Only the patient's room number"], answer: 0,
    reveal: "All five. They are called the five rights: patient, medicine, dose, route and time." },
  ideas: [
    { t: "Five rights", d: "Five checks before every dose. Route means mouth, drip or injection. Some hospitals add more.", viz: {"kind":"steps","items":["Patient","Medicine","Dose","Route","Time"]} },
    { t: "Check against the chart", d: "Compare the label with the chart each time. Check the wristband and ask the patient to say their name." },
    { t: "Stop if unsure", d: "If anything does not match, stop and ask. A wrong dose can seriously harm, and asking a colleague is always safe." }
  ],
  play: { type: "match", q: "Match each right to the check a nurse makes.",
    pairs: [["Right patient", "Wristband plus ask their name"], ["Right dose", "Amount on label equals the chart"], ["Right route", "Mouth, drip or injection as ordered"], ["Right time", "Given at the planned hour"]],
    why: "Each right is a separate question. Passing all five is what makes a dose safe." },
  stretch: { type: "spot", q: "A trainee describes giving a fictional dose. Tap the unsafe step.",
    lines: [{ t: "I checked the wristband and asked the patient's name", bad: false, fb: "Good: two ways to check the patient." },
      { t: "I read the label against the chart before opening", bad: false, fb: "Good: the label must match the order." },
      { t: "I gave the tablet because it looked like the usual one", bad: true, fb: "Looks can fool you. Always read the label." },
      { t: "I asked the patient about allergies", bad: false, fb: "Good: allergies are part of safe giving." }],
    why: "Look-alike tablets are a known cause of errors. Reading the label every time is the habit that stops them." },
  rescue: { hint: "If the chart and the pack disagree, nothing should be given until it is sorted.",
    play: { type: "pick", q: "The chart says 500 mg but the pack says 250 mg. What do you do?", options: [
      { t: "Stop and check with a colleague or the doctor", ok: true, fb: "Yes. A mismatch means stop." },
      { t: "Give two 250 mg tablets and write a note", ok: false, fb: "That may give the right amount, but the pack does not match the order. Check first." },
      { t: "Give one tablet and say nothing", ok: false, fb: "That is half the dose, and it is hidden." }],
      why: "Even a plausible fix needs to be checked first." } },
  recall: { q: "How many rights are in the basic medication check?", options: ["5", "3", "8"], answer: 0,
    why: "Patient, medicine, dose, route and time make five." },
  skill: "planning", pro: "Nurses run this check each time a drug is given, and many hospitals use barcode scanners that follow the same rights."
},
{
  id: "m4", course: "Communication in Healthcare", title: "I do not want my tablet",
  hook: "Mrs Noura pushes the tablet away and says no. What does a good nurse do next?",
  predict: { q: "A patient refuses her tablet. What is the best first move?",
    options: ["Ask why and really listen", "Insist she takes it", "Leave it and say nothing"], answer: 0,
    reveal: "Ask why. The reason may be pain, fear or a side effect, and each of those can be dealt with." },
  ideas: [
    { t: "Ask, then listen", d: "An open question such as what worries you about it? brings out reasons. Sit at her level and give her time." },
    { t: "Respect and inform", d: "A capable patient may refuse. Explain in simple words what the tablet is for and what could happen without it." },
    { t: "Report it", d: "Write down the refusal and the reason, and tell the team. Others may need to change the plan." }
  ],
  play: { type: "decide", q: "Mrs Noura is a fictional patient. Handle her refusal.", why: "Asking, listening and reporting solve more problems than pressure does, and keep the patient's trust.",
    steps: [
      { q: "Mrs Noura says: I am not taking that tablet. What do you do?", options: [
        { t: "Tell her it is the doctor's order", score: 0, fb: "Pressure closes the conversation and you learn nothing." },
        { t: "Sit down and ask what worries her about it", score: 2, fb: "You show respect and may find the real reason." },
        { t: "Leave the tablet and walk away", score: 1, fb: "She may be afraid, and you missed the chance to find out." }] },
      { q: "She says it makes her feel dizzy. What now?", options: [
        { t: "Thank her, explain what it is for, and tell the doctor about the dizziness", score: 2, fb: "The doctor may change the dose or the medicine." },
        { t: "Write the refusal down but not the dizziness", score: 1, fb: "The dizziness is the key information. Report it too." },
        { t: "Hide the tablet in her food", score: 0, fb: "Never. It breaks trust and ignores her right to refuse." }] }] },
  stretch: { type: "pick", q: "A patient refuses after your explanation, and you disagree. How do you record it?", options: [
    { t: "Write the refusal, her reason and who you told", ok: true, fb: "Yes. Honest notes protect the patient and the team." },
    { t: "Skip the note and tell the next shift by chat", ok: false, fb: "Unwritten information gets lost." },
    { t: "Write that she took it", ok: false, fb: "Never record something that did not happen." }],
    why: "A truthful record lets the doctor act on the real situation. Accurate notes are part of patient safety." },
  rescue: { hint: "Before solving anything, find out what the patient is thinking.",
    play: { type: "pick", q: "What is the best first question to a patient who refuses?", options: [
      { t: "What worries you about it?", ok: true, fb: "Open, kind and aimed at the reason." },
      { t: "Why are you being difficult?", ok: false, fb: "That blames her and ends the talk." },
      { t: "Do you want me to get the doctor to tell you off?", ok: false, fb: "Threats damage trust." }],
      why: "Open questions bring reasons to the surface." } },
  recall: { q: "What should a nurse do first when a patient refuses care?", options: ["Ask why and listen", "Insist", "Leave without a word"], answer: 0,
    why: "Finding the reason is the first step to solving it." },
  skill: "people", pro: "Nurses spend more time with patients than any other team member, so asking why often uncovers things nobody else hears."
}
] };

window.TRY_LEARN["physiotherapy"] = { v: 1, missions: [
{
  id: "m1", course: "Biomechanics", title: "Why a long arm is heavy",
  hook: "Hold a bag close to your body, then at arm's length. Same bag, much harder. Why?",
  predict: { q: "You hold the same bag at arm's length instead of close to your body. Your shoulder feels:",
    options: ["Much more strain", "The same strain", "Less strain"], answer: 0,
    reveal: "More strain. The farther a load is from the joint, the more turning force the muscles must fight." },
  ideas: [
    { t: "Torque", d: "Torque is turning force: force times distance from the joint. Its unit is the newton metre (N m)." },
    { t: "Weight is a force", d: "Each kilogram pulls down with about 10 newtons on Earth. So a 3 kg bag pulls with about 30 N." },
    { t: "Short lever wins", d: "Halve the distance and you halve the torque. Keep loads close.", viz: {"kind":"bars","items":[{"t":"Arm straight","v":0.4},{"t":"Elbow bent","v":0.2}],"unit":"m","hi":1} }
  ],
  play: { type: "calc", q: "A fictional patient holds a 3 kg bag with a straight arm, 0.4 m from the shoulder. What torque does the shoulder face? Use 10 N per kg.",
    given: [{ k: "Mass", v: "3 kg" }, { k: "Gravity", v: "10 N per kg" }, { k: "Distance to shoulder", v: "0.4 m" }], answer: 12, tol: 0.1, unit: "N m",
    steps: ["Force = 3 x 10 = 30 N.", "Torque = force x distance = 30 x 0.4.", "Result: 12 N m."],
    why: "Physios use this to judge how hard an exercise is for a joint, and to teach patients how to lift safely." },
  stretch: { type: "calc", q: "With the elbow bent, the same 30 N bag is only 0.2 m from the shoulder. What is the torque now?",
    given: [{ k: "Force", v: "30 N" }, { k: "New distance", v: "0.2 m" }], answer: 6, tol: 0.1, unit: "N m",
    steps: ["Torque = force x distance.", "30 x 0.2 = 6 N m, half of before."],
    why: "Bending the elbow halves the distance and the torque. It is why carrying shopping close to the body is easier on the shoulders." },
  rescue: { hint: "Torque is force times distance. A smaller distance gives a smaller torque.",
    play: { type: "pick", q: "Which way of carrying a bag is easier on the shoulder?", options: [
      { t: "Held close to the body", ok: true, fb: "Yes. Short distance, small torque." },
      { t: "Held at arm's length", ok: false, fb: "A long lever means more turning force." },
      { t: "They are the same", ok: false, fb: "They differ because the distance differs." }],
      why: "Distance matters as much as weight." } },
  recall: { q: "A load moves twice as far from a joint. What happens to the torque?", options: ["It doubles", "It halves", "It stays the same"], answer: 0,
    why: "Torque is force times distance, so double the distance means double the torque." },
  skill: "numbers", pro: "Physios use torque ideas to teach safe lifting, set up exercise machines and design rehab moves."
},
{
  id: "m2", course: "Principles of Exercise Therapy", title: "Rebuild in stages",
  hook: "After a sprain, a fast comeback often means a second injury. Rehab has a safe order.",
  predict: { q: "A sprained ankle is a few days old. What comes first in rehab?",
    options: ["Protect it and calm the pain and swelling", "Run to get strength back", "Jump on it to test it"], answer: 0,
    reveal: "Protect and calm it first. Strength and sport come later, once swelling and pain have settled." },
  ideas: [
    { t: "Stages", d: "Five stages, each one harder than the last.", viz: {"kind":"steps","items":["Calm it","Gentle moves","Strength","Balance","Sport drills"]} },
    { t: "Criteria, not calendar", d: "Each stage starts when the last is done well: less pain, more movement, steady control. The date is only a guide." },
    { t: "Load slowly", d: "Tissue heals and adapts when loaded a little more each week. Too much too soon causes setbacks." }
  ],
  play: { type: "order", q: "Put these rehab steps in the right order.",
    items: ["Protect and calm pain and swelling", "Gentle movement in a pain-free range", "Strengthen the muscles around the joint", "Practise balance and control", "Return to sport-style drills"],
    why: "Each step builds on the one before. Jumping ahead puts a healing joint under loads it is not ready for." },
  stretch: { type: "sort", q: "Sort each activity into an early or a later rehab stage.", bins: ["Early stage", "Later stage"],
    cards: [{ t: "Resting and raising the foot", bin: 0 }, { t: "Gentle ankle circles", bin: 0 }, { t: "Ice and a bandage for swelling", bin: 0 },
      { t: "Single-leg hops", bin: 1 }, { t: "Sport-style cutting drills", bin: 1 }, { t: "One-leg balance, eyes closed", bin: 1 }],
    why: "Early work calms and protects. Later work is harder and closer to real sport, so it waits until the joint can cope." },
  rescue: { hint: "Early means calm and protect. Later means harder and more sport-like.",
    play: { type: "pick", q: "What is the best first step for a new sprain?", options: [
      { t: "Protect it and ease the swelling", ok: true, fb: "Yes. The tissue needs calm before it can be loaded." },
      { t: "Hop on it to test it", ok: false, fb: "Hopping is a late-stage test." },
      { t: "Stretch it as hard as possible", ok: false, fb: "Hard stretching can re-injure a fresh sprain." }],
      why: "Start gently and earn each next step." } },
  recall: { q: "What moves a patient to the next rehab stage?", options: ["Doing the current stage well", "A date on the calendar", "Only the patient's wish"], answer: 0,
    why: "Stages are passed by criteria such as pain, movement and control, not by dates." },
  skill: "planning", pro: "Hospital and sports physios plan rehab this way, with checkpoints between every stage."
},
{
  id: "m3", course: "Introduction to Clinical Assessment", title: "Measuring the bend",
  hook: "A physio can measure how far a joint bends with a plastic protractor with two arms.",
  predict: { q: "About how far can a healthy adult knee bend?",
    options: ["About 140 degrees", "About 30 degrees", "About 270 degrees"], answer: 0,
    reveal: "About 140 degrees, enough to bring your heel close to your bottom." },
  ideas: [
    { t: "The goniometer", d: "A goniometer is a protractor with two arms. Line the arms up with the bones above and below the joint, then read the angle." },
    { t: "Compare and track", d: "Compare with the other side and with the last visit. Measuring the same way every time makes changes trustworthy." },
    { t: "Numbers as goals", d: "A goal like 5 more degrees a week turns recovery into numbers the patient can see and feel proud of." }
  ],
  play: { type: "estimate", q: "About how many degrees can a healthy adult knee bend? Slide to your answer.",
    min: 0, max: 200, step: 5, unit: "degrees", start: 40, answer: [130, 150],
    why: "Around 140 degrees. People differ, so the best comparison is the patient's other knee." },
  stretch: { type: "calc", q: "Dina, a fictional patient, bends her knee 70 degrees. Her goal is 140. She gains 5 degrees a week. How many weeks to reach the goal?",
    given: [{ k: "Bend now", v: "70 degrees" }, { k: "Goal", v: "140 degrees" }, { k: "Gain", v: "5 degrees per week" }], answer: 14, tol: 0, unit: "weeks",
    steps: ["The gap is 140 - 70 = 70 degrees.", "70 / 5 = 14 weeks."],
    why: "Real recovery is rarely a straight line, so physios measure again and update the plan every visit." },
  rescue: { hint: "A healthy knee bends well past a right angle (90 degrees): around 140 degrees.",
    play: { type: "pick", q: "Which reading is closest to a healthy knee bend?", options: [
      { t: "About 140 degrees", ok: true, fb: "Yes. That is the typical range." },
      { t: "About 20 degrees", ok: false, fb: "That would be a very stiff knee." },
      { t: "About 300 degrees", ok: false, fb: "A knee cannot bend that far." }],
      why: "A knee bends well past a right angle (90) but far less than a full turn (360)." } },
  recall: { q: "Which tool measures how far a joint bends?", options: ["A goniometer", "A stethoscope", "A thermometer"], answer: 0,
    why: "A goniometer measures the angle at a joint." },
  skill: "numbers", pro: "Physios record joint angles at every visit so patients and doctors can see recovery in numbers."
},
{
  id: "m4", course: "Professional Practice in Physiotherapy", title: "I want to play on Friday",
  hook: "A teen patient feels fine and wants to play Friday's match. Your tests say not yet.",
  predict: { q: "A patient feels better and wants to return to sport early. What is the best first move?",
    options: ["Check what tests show, then explain the risk", "Say yes, he knows his body", "Say no and end the talk"], answer: 0,
    reveal: "Test, then explain. Feeling better does not always mean the tissue is ready, and he needs facts to decide." },
  ideas: [
    { t: "Tests decide", d: "Return-to-sport tests check strength, balance, hopping and pain. Passing them lowers the chance of re-injury." },
    { t: "Explain plainly", d: "Say what could happen, such as re-injury and missing the season, without scare tactics." },
    { t: "Offer a path", d: "Give a plan with goals: what he can do now and the test for the next step. A path beats a flat no." }
  ],
  play: { type: "decide", q: "Yusuf, 16, is a fictional patient who wants to play Friday.", why: "Honest numbers, respect for his goal and a clear path usually win more cooperation than a flat yes or no.",
    steps: [
      { q: "His hop test is 70 percent of the other leg. The return goal is 90 percent. What do you do first?", options: [
        { t: "Say it is fine because he feels good", score: 0, fb: "His test says the leg is not ready." },
        { t: "Show him the numbers and explain the 90 percent goal", score: 2, fb: "Facts he can see help him own the decision." },
        { t: "Tell him sport is too risky for him", score: 1, fb: "Too harsh, and not backed by his numbers." }] },
      { q: "He argues: the coach needs me. What next?", options: [
        { t: "Offer a plan: train in sessions, retest in 2 weeks, talk to the coach together", score: 2, fb: "A clear path with the coach on board is hard to argue with." },
        { t: "Give in so he stays happy", score: 0, fb: "A re-injury would cost him far more." },
        { t: "End the talk since you are the professional", score: 1, fb: "He leaves unheard and may play anyway." }] }] },
  stretch: { type: "pick", q: "Two weeks later he reaches 92 percent on the hop test and has no pain. What do you do?", options: [
    { t: "Agree to a gradual return with a plan", ok: true, fb: "Yes. He met the goal, so he earns the step, in stages." },
    { t: "Keep him out another month to be safe", ok: false, fb: "Ignoring his passed test loses his trust." },
    { t: "Let him play full matches straight away", ok: false, fb: "Even after a pass, minutes should rise gradually." }],
    why: "Passing a test unlocks the next stage, not the final one. Return to full play is built up over weeks." },
  rescue: { hint: "Use numbers, not feelings, and give him a way forward.",
    play: { type: "pick", q: "What helps a teen accept not yet?", options: [
      { t: "A clear plan with goals", ok: true, fb: "Yes. A plan shows how he can get there." },
      { t: "A stern warning", ok: false, fb: "Fear without a plan feels like a wall." },
      { t: "A promise he will play next week", ok: false, fb: "Do not promise what the tests have not shown." }],
      why: "People accept limits better when they can see the road ahead." } },
  recall: { q: "What should guide a return to sport?", options: ["Test results", "How he feels only", "The match date"], answer: 0,
    why: "Tests give an objective check that feelings and fixtures cannot." },
  skill: "people", pro: "Club physios make this call every week, balancing a player's wish with long-term health."
}
] };

window.TRY_LEARN["midwifery"] = { v: 1, missions: [
{
  id: "m1", course: "Fundamentals of Midwifery Care", title: "Weeks and trimesters",
  hook: "A pregnancy lasts about 40 weeks, not a neat nine months. How do midwives keep track?",
  predict: { q: "How many weeks does a full-term pregnancy last, counted from the last period?",
    options: ["About 40", "About 30", "About 52"], answer: 0,
    reveal: "About 40 weeks, or 280 days. The count starts on the first day of the last period." },
  ideas: [
    { t: "Counting weeks", d: "Midwives count from the first day of the last period. A full-term pregnancy is about 40 weeks, which is 280 days." },
    { t: "Three trimesters", d: "First trimester: up to week 13. Second: weeks 14 to 27. Third: week 28 until birth. Each has its own checks.", viz: {"kind":"steps","items":["To week 13","Weeks 14-27","Week 28 on"]} },
    { t: "Due date", d: "The due date is an estimate. Most babies arrive between 37 and 42 weeks, so it is a window, not a promise." }
  ],
  play: { type: "sort", q: "Sort each week of pregnancy into its trimester.", bins: ["First trimester", "Second trimester", "Third trimester"],
    cards: [{ t: "Week 8", bin: 0 }, { t: "Week 12", bin: 0 }, { t: "Week 20", bin: 1 }, { t: "Week 26", bin: 1 }, { t: "Week 30", bin: 2 }, { t: "Week 36", bin: 2 }],
    why: "Up to week 13 is the first trimester, weeks 14 to 27 the second, and week 28 onwards the third." },
  stretch: { type: "calc", q: "A mum is at week 28. A full term is 40 weeks. How many days are left until the due date?",
    given: [{ k: "Due week", v: "40" }, { k: "Now", v: "week 28" }, { k: "Days in a week", v: "7" }], answer: 84, tol: 0, unit: "days",
    steps: ["Weeks left: 40 - 28 = 12.", "Days: 12 x 7 = 84."],
    why: "84 days is the estimate. Babies often come early or late, so the midwife talks about a window of weeks." },
  rescue: { hint: "First find the weeks left, then multiply by 7.",
    play: { type: "fill", q: "Finish the sum.", text: "40 weeks minus 28 weeks leaves ___ weeks, which is ___ days.",
      blanks: [{ answer: "12", options: ["12", "10", "14"] }, { answer: "84", options: ["84", "70", "96"] }],
      why: "12 weeks of 7 days each makes 84 days." } },
  recall: { q: "Which trimester does week 20 fall in?", options: ["Second", "First", "Third"], answer: 0,
    why: "Weeks 14 to 27 are the second trimester." },
  skill: "numbers", pro: "Midwives write the week of pregnancy on every record, because the checks and advice change from week to week."
},
{
  id: "m2", course: "Antenatal Care Basics", title: "What each check tells",
  hook: "At every visit a midwife repeats the same short checks. Each one is a window into two lives.",
  predict: { q: "Why does a midwife check blood pressure at every visit?",
    options: ["High pressure can warn of a pregnancy problem", "To see how tall the baby is", "To hear the baby's heartbeat"], answer: 0,
    reveal: "High blood pressure can be an early sign of pre-eclampsia, a serious condition. Catching it early lets the team act." },
  ideas: [
    { t: "Blood pressure", d: "Rising blood pressure later in pregnancy can warn of pre-eclampsia. That is why it is checked at every visit." },
    { t: "Urine test", d: "A urine dipstick can show protein or sugar. Protein together with high blood pressure is a strong warning sign." },
    { t: "Baby checks", d: "The midwife measures the bump and listens to the heartbeat. A baby's heart normally beats about 110 to 160 times a minute." }
  ],
  play: { type: "match", q: "Match each check to what it tells the midwife.",
    pairs: [["Blood pressure", "Early warning of pre-eclampsia"], ["Urine test", "Looks for protein or sugar"], ["Bump measurement", "Shows if the baby is growing"], ["Baby's heartbeat", "Normally 110 to 160 a minute"]],
    why: "Small, quick checks repeated at each visit make changes easy to spot. Together they build a picture of mum and baby." },
  stretch: { type: "estimate", q: "What is a normal heart rate for a baby before birth? Slide to the range.",
    min: 40, max: 220, step: 5, unit: "beats/min", start: 60, answer: [110, 160],
    why: "A baby's heart beats about twice as fast as an adult's, 110 to 160 times a minute. A number far outside needs a closer look." },
  rescue: { hint: "Match the check to what it looks for. Pressure is about the mother's circulation.",
    play: { type: "pick", q: "Which check helps find high blood pressure?", options: [
      { t: "Measuring blood pressure", ok: true, fb: "Yes, with a cuff on her arm." },
      { t: "Measuring the bump", ok: false, fb: "That shows the baby's growth." },
      { t: "Listening to the heartbeat", ok: false, fb: "That shows the baby's wellbeing." }],
      why: "Each check has its own job." } },
  recall: { q: "Which check can warn of pre-eclampsia?", options: ["Blood pressure", "Bump height only", "The baby's weight"], answer: 0,
    why: "Rising blood pressure is a key warning sign, along with protein in the urine." },
  skill: "noticing", pro: "In clinics everywhere a midwife repeats these checks at each antenatal visit, so small changes stand out."
},
{
  id: "m3", course: "Newborn Care", title: "The one-minute score",
  hook: "One minute after birth, a midwife scores a baby out of 10 with five quick looks.",
  predict: { q: "What is the highest possible Apgar score?",
    options: ["10", "5", "100"], answer: 0,
    reveal: "10: five signs, each scored 0, 1 or 2." },
  ideas: [
    { t: "Five signs", d: "Colour, pulse, reflex, muscle tone and breathing. Each scores 0, 1 or 2.", viz: {"kind":"steps","items":["Appearance","Pulse","Grimace","Activity","Respiration"]} },
    { t: "Two checks", d: "Done at 1 minute and again at 5. A lower score means the baby may need help.", viz: {"kind":"range","min":0,"max":10,"lo":7,"hi":10,"unit":"points","label":"Reassuring"} },
    { t: "A guide, not a verdict", d: "The score helps the team act fast. Many babies with a low first score do well after a little help." }
  ],
  play: { type: "calc", q: "Baby Sama, a fictional newborn, scores pulse 2, breathing 2, muscle tone 1 and reflex 1. Her colour scores 2. What is the total?",
    given: [{ k: "Pulse", v: "2" }, { k: "Breathing", v: "2" }, { k: "Muscle tone", v: "1" }, { k: "Reflex", v: "1" }], answer: 8, tol: 0, unit: "points",
    steps: ["Add the four: 2 + 2 + 1 + 1 = 6.", "Add colour, 2: the total is 8."],
    why: "8 is in the reassuring range of 7 to 10. The midwife still repeats the check at 5 minutes." },
  stretch: { type: "pick", q: "A baby scores 5 at one minute. What does the midwife do?", options: [
    { t: "Give gentle help such as drying and stimulating, then check again at 5 minutes", ok: true, fb: "Yes. Quick support often helps, and the second score shows how it went." },
    { t: "Ignore it because it is only a number", ok: false, fb: "The score is a signal that help is needed." },
    { t: "Stop everything and panic", ok: false, fb: "A calm, quick plan is what helps." }],
    why: "A 5 is below 7, so the baby gets help. The 5 minute score shows whether the help is working." },
  rescue: { hint: "Five signs, each worth up to 2 points. Add them up.",
    play: { type: "pick", q: "A baby scores 2 on every one of the five signs. What is the total?", options: [
      { t: "10", ok: true, fb: "Yes. 5 signs x 2 points is 10." },
      { t: "7", ok: false, fb: "7 would need lower scores on some signs." },
      { t: "5", ok: false, fb: "5 would be 1 on every sign." }],
      why: "Total = sum of five scores, maximum 10." } },
  recall: { q: "At which times is the Apgar score taken?", options: ["1 and 5 minutes", "1 hour and 1 day", "Only once at a week"], answer: 0,
    why: "It is taken at 1 minute and again at 5 minutes." },
  skill: "numbers", pro: "Midwives and doctors in every delivery room record this score within minutes of birth."
},
{
  id: "m4", course: "Community Midwifery Practice", title: "Her choice, her plan",
  hook: "A mum wants to give birth at home, but her notes show a warning sign. What does a midwife do?",
  predict: { q: "A mother wants a home birth but has a risk factor. How does the midwife respond?",
    options: ["Share the facts and options, and respect her choice", "Forbid it", "Agree and never mention the risk"], answer: 0,
    reveal: "Facts and respect. The midwife makes sure she understands the risks and options, then supports her informed choice." },
  ideas: [
    { t: "Informed choice", d: "A woman can choose where to give birth. The midwife gives clear, balanced facts on the benefits and risks of each option." },
    { t: "Know the risk signs", d: "Conditions like high blood pressure raise the chance of complications and change the advice about where is safest." },
    { t: "Safety net", d: "Whatever she chooses, agree a back-up plan: warning signs, who to call and how fast she can reach a hospital." }
  ],
  play: { type: "decide", q: "Hana, a fictional mum, has high blood pressure and wants a home birth.", why: "Honest facts, respect for her wishes and a back-up plan keep mum and baby safe without taking her choice away.",
    steps: [
      { q: "Hana asks for a home birth. What do you do first?", options: [
        { t: "Tell her she cannot, end of story", score: 0, fb: "A flat ban shuts down the talk, and she may hide problems later." },
        { t: "Explain how her blood pressure changes the risks and ask what matters most to her", score: 2, fb: "Facts and listening make the choice truly hers." },
        { t: "Say it is probably fine", score: 1, fb: "Kind, but not honest about her risk." }] },
      { q: "She still prefers home. The hospital is 40 minutes away. What now?", options: [
        { t: "Agree a clear back-up plan: warning signs, who to call, how to get to hospital", score: 2, fb: "A plan turns a risky situation into a safer one." },
        { t: "Drop the subject and hope for the best", score: 0, fb: "Hope is not a plan." },
        { t: "Ask her to sign a form and leave", score: 1, fb: "Paperwork is not a plan." }] }] },
  stretch: { type: "pick", q: "At 38 weeks Hana feels her baby move much less than usual. What should she do?", options: [
    { t: "Contact her midwife or hospital straight away", ok: true, fb: "Yes. Less movement needs checking promptly." },
    { t: "Wait until tomorrow and see", ok: false, fb: "Waiting can lose precious time." },
    { t: "Try a cold drink and wait a few hours", ok: false, fb: "That is a myth. Call for a check." }],
    why: "A big change in the baby's usual movements is a reason to be checked straight away." },
  rescue: { hint: "The mother is the one living with the decision, once she has the facts.",
    play: { type: "pick", q: "Who makes the final choice about where she gives birth?", options: [
      { t: "The mother, after hearing the facts", ok: true, fb: "Yes. That is informed choice." },
      { t: "The midwife alone", ok: false, fb: "The midwife advises and supports." },
      { t: "Her relatives", ok: false, fb: "Family can help but it is her choice." }],
      why: "Informed choice means clear facts and a decision that is hers." } },
  recall: { q: "What does informed choice need?", options: ["Clear facts and respect for her decision", "A signature only", "Silence about risks"], answer: 0,
    why: "She chooses after hearing the real benefits and risks." },
  skill: "arguing", pro: "Community midwives often work alone in people's homes, so explaining risks clearly and planning back-ups is a core skill."
}
] };

window.TRY_LEARN["public-health"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Public Health", title: "Count or rate?",
  hook: "Which town has the bigger problem? Not so fast.",
  viz: {"kind":"bars","items":[{"t":"Town A","v":30},{"t":"Town B","v":50}],"unit":"cases","hi":1},
  predict: { q: "Town A: 30 cases among 3,000 people. Town B: 50 cases among 10,000. Which has the higher rate?",
    options: ["Town A", "Town B", "They are equal"], answer: 0,
    viz: {"kind":"bars","items":[{"t":"Town A","v":10},{"t":"Town B","v":5}],"unit":"per 1,000","hi":0},
    reveal: "Town A has the higher rate. Town B has more cases but many more people." },
  ideas: [
    { t: "Counts mislead", d: "A count only says how many. A bigger town often has more cases just because it has more people." },
    { t: "Rate", d: "A rate divides cases by people, then scales it, like cases per 1,000. Rates make towns of different sizes fair to compare." },
    { t: "Pick a scale", d: "Use per 1,000 or per 100,000 so numbers are easy to read. 10 per 1,000 is the same as 1,000 per 100,000." }
  ],
  play: { type: "calc", q: "Town A has 30 cases among 3,000 people. How many cases per 1,000 people?",
    given: [{ k: "Cases", v: "30" }, { k: "People", v: "3,000" }], answer: 10, tol: 0, unit: "per 1,000",
    steps: ["3,000 people is 3 lots of 1,000.", "Divide the cases by 3: 30 / 3 = 10 per 1,000."],
    why: "Town A's rate of 10 per 1,000 is double Town B's 5 per 1,000, so Town A needs more attention." },
  stretch: { type: "pick", q: "Town C: 40 cases among 2,000 people. Town D: 60 cases among 6,000 people. Which needs more attention?", options: [
    { t: "Town C: 20 per 1,000, against 10 per 1,000", ok: true, fb: "Yes. C has fewer cases but double the rate." },
    { t: "Town D: it has more cases", ok: false, fb: "More cases, but spread over three times as many people." },
    { t: "Neither, both counts are small", ok: false, fb: "Small counts can still be a high rate." }],
    why: "Comparing rates instead of counts keeps big towns from always looking worse." },
  rescue: { hint: "Divide cases by the number of thousands of people.",
    play: { type: "fill", q: "Fill in the sum.", text: "30 cases among 3,000 people is ___ cases per 1,000 people, which is a ___.",
      blanks: [{ answer: "10", options: ["10", "3", "100"] }, { answer: "rate", options: ["rate", "count", "total"] }],
      why: "Cases divided by the number of thousands gives the rate per 1,000." } },
  recall: { q: "Why use rates instead of counts?", options: ["They compare places of different sizes fairly", "They give bigger numbers", "They need no data"], answer: 0,
    why: "A rate adjusts for how many people live in each place." },
  skill: "numbers", pro: "Health ministries publish rates such as cases per 100,000 so a village and a big city can be compared fairly."
},
{
  id: "m2", course: "Epidemiology", title: "Find the food",
  hook: "40 guests ate at a party and many got sick. Detectives need no lab at first, only arithmetic.",
  predict: { q: "At a party, 18 of 20 who ate the salad got sick, and 2 of 20 who skipped it did. What is the best suspect?",
    options: ["The salad", "The music", "The weather"], answer: 0,
    viz: {"kind":"bars","items":[{"t":"Ate salad","v":18},{"t":"Skipped it","v":2}],"unit":"ill of 20","hi":0},
    reveal: "The salad. The gap between the two groups is huge." },
  ideas: [
    { t: "Attack rate", d: "Attack rate is the share of a group who became ill: number ill divided by group size, times 100." },
    { t: "Compare two groups", d: "Work out the rate for people who ate a food and for those who did not. A big gap points at that food." },
    { t: "A lead, not proof", d: "A gap is a lead. Investigators then test the food and check how it was prepared and stored." }
  ],
  play: { type: "calc", q: "18 of the 20 guests who ate the salad got sick. What is the attack rate for salad eaters, in percent?",
    given: [{ k: "Ill salad eaters", v: "18" }, { k: "All salad eaters", v: "20" }], answer: 90, tol: 0, unit: "percent",
    steps: ["Divide: 18 / 20 = 0.9.", "Multiply by 100: 90 percent."],
    why: "Only 2 of 20 (10 percent) of those who skipped the salad were ill, so a 90 against 10 gap makes the salad the lead suspect." },
  stretch: { type: "pick", q: "Rice: 12 of 20 eaters ill, 8 of 20 non-eaters ill. Salad: 18 of 20 eaters ill, 2 of 20 non-eaters ill. Which is the stronger lead?", options: [
    { t: "Salad: 90 percent against 10 percent", ok: true, fb: "Yes. A gap of 80 points is far bigger than the rice gap." },
    { t: "Rice: 60 percent of eaters were ill", ok: false, fb: "Rice: 60 against 40 percent, a gap of only 20 points." },
    { t: "Neither, they are equal", ok: false, fb: "The gaps are very different." }],
    why: "Compare each food's gap between eaters and non-eaters. The food with the biggest gap is the best lead." },
  rescue: { hint: "Divide the number ill by the group size, then multiply by 100.",
    play: { type: "pick", q: "5 of 10 people in a group are ill. What is the attack rate?", options: [
      { t: "50 percent", ok: true, fb: "Yes. 5 / 10 = 0.5, times 100." },
      { t: "5 percent", ok: false, fb: "That would be 5 ill out of 100." },
      { t: "10 percent", ok: false, fb: "That would be 1 ill out of 10." }],
      why: "Attack rate = ill divided by group size, times 100." } },
  recall: { q: "What does attack rate measure?", options: ["The share of a group who became ill", "How fast a germ spreads", "The age of cases"], answer: 0,
    why: "It is cases divided by the group size." },
  skill: "noticing", pro: "Food safety teams solve outbreaks this way: ask who ate what, compare rates, then test the likely food."
},
{
  id: "m3", course: "Statistics Basics", title: "Can I trust this survey?",
  hook: "A survey says 90 percent of people love a new health app. It asked 20 people at the launch party.",
  predict: { q: "A survey asks 20 people at the app's own launch party. How reliable is the result?",
    options: ["Not very: the group is small and leans one way", "Very reliable, 90 percent is high", "Perfect, all of them answered"], answer: 0,
    reveal: "Not very. Launch guests are fans, and 20 is a small group. A good survey asks a fair mix." },
  ideas: [
    { t: "Sample", d: "A sample is the group that is asked. It should look like the whole population: mixed ages, places and views." },
    { t: "Bias", d: "If the sample leans one way, so does the answer. Asking only fans, or only online people, biases the result." },
    { t: "Size and luck", d: "More people means less luck. For a random sample, the margin of error is roughly 100 divided by the square root of n, in points." }
  ],
  play: { type: "spot", q: "A team plans surveys on how teens exercise. Tap the plan that is badly biased.",
    lines: [{ t: "Ask 400 teens from many districts, chosen at random", bad: false, fb: "Random and wide: a good start." },
      { t: "Ask only members of one gym", bad: true, fb: "Gym members exercise more than most teens, so the answer leans." },
      { t: "Include teens of every age from 13 to 19", bad: false, fb: "A mixed sample is a fairer one." },
      { t: "Say clearly how many were asked", bad: false, fb: "Open reporting helps readers judge it." }],
    why: "A survey is only as fair as who was asked. The gym plan would overestimate how active teens are." },
  stretch: { type: "calc", q: "A survey asks 400 random people. Use margin = 100 / square root of the sample size. What is the margin of error in percent points?",
    given: [{ k: "Sample size", v: "400" }, { k: "Rule", v: "100 / square root of n" }], answer: 5, tol: 0, unit: "percent points",
    steps: ["The square root of 400 is 20.", "100 / 20 = 5 percent points."],
    why: "So a result of 60 percent could really be anywhere from about 55 to 65. To halve the margin you need four times as many people." },
  rescue: { hint: "Ask who was asked, and whether they look like everyone.",
    play: { type: "pick", q: "Which sample is best for studying how teens across a city sleep?", options: [
      { t: "Random teens from many schools", ok: true, fb: "Yes. Wide and random." },
      { t: "Teens at one sports club", ok: false, fb: "Athletes may sleep differently." },
      { t: "Teens who reply to a social media post", ok: false, fb: "People who choose to reply are not typical." }],
      why: "Random and varied samples give fairer answers." } },
  recall: { q: "What does a biased sample mean?", options: ["The group leans one way, so the answer does too", "The group is too large", "The survey is free"], answer: 0,
    why: "Bias comes from who is asked, not from how many." },
  skill: "noticing", pro: "Public health teams plan surveys with statisticians and publish the margin of error so readers know how sure the result is."
},
{
  id: "m4", course: "Health Education and Ethics", title: "Name the sick students?",
  hook: "A flu outbreak hits a school. Parents demand to know who is ill. What do you share?",
  predict: { q: "What should a health officer share with parents during a school outbreak?",
    options: ["Numbers and advice, without naming students", "The names of the sick students", "Nothing at all"], answer: 0,
    reveal: "Numbers and advice. People need facts to protect themselves, but a student's illness is private." },
  ideas: [
    { t: "Privacy", d: "A person's health information is private. Sharing names can lead to stigma and bullying, and makes people hide symptoms." },
    { t: "Share what protects", d: "Share what helps: how many cases, which classes, symptoms to watch, and when to stay home." },
    { t: "Trust is the tool", d: "People who trust officials report illness and follow advice. Honesty with privacy builds that trust." }
  ],
  play: { type: "decide", q: "You are the fictional health officer at a school with a flu outbreak.", why: "Sharing facts that protect people, while keeping individuals private, keeps both safety and trust.",
    steps: [
      { q: "Parents ask: who are the sick students? What do you say?", options: [
        { t: "Read out the names on the school app", score: 0, fb: "That exposes children and may lead to bullying." },
        { t: "Explain you protect privacy, and share the numbers and symptoms to watch", score: 2, fb: "Parents get what they need to protect their children." },
        { t: "Refuse to say anything", score: 1, fb: "Parents then guess and rumours spread." }] },
      { q: "A rumour blames one girl as the first case. What now?", options: [
        { t: "Quietly confirm to parents that it is her", score: 0, fb: "That harms her and proves nothing about how it spread." },
        { t: "Correct the rumour with facts: flu spreads in many ways and nobody is to blame", score: 2, fb: "Facts calm fear and protect her." },
        { t: "Ignore it", score: 1, fb: "Rumours usually grow if nobody answers them." }] }] },
  stretch: { type: "pick", q: "Which notice helps most to slow the outbreak?", options: [
    { t: "Symptoms to watch, stay-home advice and hand-washing tips", ok: true, fb: "Yes. Actions people can take protect everyone." },
    { t: "A list of the names of those ill", ok: false, fb: "Names do not stop germs spreading." },
    { t: "A request to keep quiet about it", ok: false, fb: "Silence leaves parents unprepared." }],
    why: "Advice people can act on, shared early, is what protects the school." },
  rescue: { hint: "Ask: does this detail protect people, or only expose one person?",
    play: { type: "pick", q: "Which detail is safe to share?", options: [
      { t: "The number of cases in each class", ok: true, fb: "Yes. It helps and names no one." },
      { t: "A student's name", ok: false, fb: "Names are private." },
      { t: "A student's home address", ok: false, fb: "Never. Addresses can put a child at risk." }],
      why: "Share group facts, not personal details." } },
  recall: { q: "Why avoid naming sick students?", options: ["It protects privacy and trust", "Names are hard to spell", "Parents never ask"], answer: 0,
    why: "Privacy prevents stigma and keeps people willing to report illness." },
  skill: "arguing", pro: "Health officers weigh public safety against personal privacy in every outbreak, and trust is what makes people follow advice."
}
] };

window.TRY_LEARN["medical-lab-science"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Laboratory Science", title: "Diluting a sample",
  hook: "A sample is too strong to measure. Lab scientists weaken it on purpose, with exact maths.",
  viz: {"kind":"bars","items":[{"t":"Sample","v":10},{"t":"Water","v":90}],"unit":"mL"},
  predict: { q: "10 mL of sample is mixed with 90 mL of water. How many times weaker is the mix?",
    options: ["10 times", "9 times", "90 times"], answer: 0,
    reveal: "10 times. The sample is now 10 mL in a total of 100 mL, which is a 1 in 10 dilution." },
  ideas: [
    { t: "Dilution factor", d: "Dilution factor = total volume divided by sample volume. A 10 mL sample in 100 mL total gives a factor of 10." },
    { t: "Concentration drops", d: "Divide the starting concentration by the factor.", viz: {"kind":"bars","items":[{"t":"Start","v":500},{"t":"Diluted by 10","v":50}],"unit":"units/mL"} },
    { t: "Multiply back", d: "The machine reads the diluted sample. The scientist multiplies the reading by the factor to get the true value." }
  ],
  play: { type: "calc", q: "A sample has 500 units per mL. You put 10 mL of it into a 100 mL total volume. What is the concentration of the diluted sample?",
    given: [{ k: "Starting concentration", v: "500 units/mL" }, { k: "Sample volume", v: "10 mL" }, { k: "Total volume", v: "100 mL" }], answer: 50, tol: 0, unit: "units/mL",
    steps: ["Dilution factor = 100 / 10 = 10.", "Concentration = 500 / 10 = 50 units per mL."],
    why: "Diluting brings a strong sample into the range the machine can measure accurately." },
  stretch: { type: "calc", q: "You dilute a sample twice, each time 1 in 10, so 100 times in all. The machine reads 3 units per mL. What was the original concentration?",
    given: [{ k: "Dilution step 1", v: "1 in 10" }, { k: "Dilution step 2", v: "1 in 10" }, { k: "Machine reading", v: "3 units/mL" }], answer: 300, tol: 0, unit: "units/mL",
    steps: ["Total factor = 10 x 10 = 100.", "Multiply the reading back: 3 x 100 = 300 units per mL."],
    why: "Serial dilutions multiply. Forgetting a step would give a result 10 times too low and could mislead a doctor." },
  rescue: { hint: "Dilution factor is the total volume divided by the sample volume.",
    play: { type: "fill", q: "Finish the sum.", text: "10 mL in 100 mL total gives a dilution factor of ___, so 500 becomes ___.",
      blanks: [{ answer: "10", options: ["10", "9", "100"] }, { answer: "50", options: ["50", "5", "490"] }],
      why: "100 / 10 = 10, and 500 / 10 = 50." } },
  recall: { q: "A sample is diluted 1 in 5 and reads 20. What was the original?", options: ["100", "4", "25"], answer: 0,
    why: "Multiply the reading by the factor: 20 x 5 = 100." },
  skill: "numbers", pro: "Lab scientists dilute samples every day, from blood tests to water quality, then multiply back to report the true value."
},
{
  id: "m2", course: "Haematology Basics", title: "Blood in layers",
  hook: "Spin blood fast enough and it separates into three layers. Each layer tells a story.",
  predict: { q: "A tube of blood is spun in a centrifuge. What ends up on top?",
    options: ["Pale yellow plasma", "Red cells", "White cells"], answer: 0,
    reveal: "Plasma, the pale yellow liquid, floats on top. Red cells are the heaviest and sink to the bottom." },
  ideas: [
    { t: "Three layers", d: "A thin middle layer holds white cells and platelets.", viz: {"kind":"steps","items":["Plasma: top","White: middle","Red: bottom"]} },
    { t: "Haematocrit", d: "Haematocrit is the percent of the blood that is red cells. In adults it is roughly 35 to 50 percent." },
    { t: "Reading it", d: "Measure the red layer and the whole column, then divide. A low value can point to anaemia, a high one to dehydration." }
  ],
  play: { type: "order", q: "Put the blood-spinning steps in order.",
    items: ["Draw blood into a tube", "Spin the tube in the centrifuge", "Layers settle by weight, red cells lowest", "Measure the red layer and the whole column", "Divide red layer by whole column for haematocrit"],
    why: "Spinning acts like much stronger gravity, so the heaviest part (red cells) packs at the bottom and plasma stays on top. Then you measure and divide." },
  stretch: { type: "estimate", q: "A spun tube column is 10 cm tall and the red layer is 4.5 cm. What is the haematocrit, in percent?",
    min: 0, max: 100, step: 1, unit: "percent", start: 20, answer: [44, 46],
    why: "4.5 divided by 10 is 0.45, which is 45 percent. That is inside the usual adult range." },
  rescue: { hint: "Red cells are the heaviest part of blood, so gravity pulls them down.",
    play: { type: "pick", q: "Which layer sits at the bottom of a spun tube?", options: [
      { t: "Red cells", ok: true, fb: "Yes. They are the densest part of blood." },
      { t: "Plasma", ok: false, fb: "Plasma is a light liquid that floats on top." },
      { t: "The white layer", ok: false, fb: "That thin layer sits between the other two." }],
      why: "Heaviest at the bottom, lightest on top." } },
  recall: { q: "What does haematocrit measure?", options: ["The percent of blood that is red cells", "The total blood volume", "The white cell count"], answer: 0,
    why: "It is the red layer divided by the whole column, as a percent." },
  skill: "noticing", pro: "Haematology scientists check haematocrit on many samples a day, because it is a quick screen for anaemia."
},
{
  id: "m3", course: "Medical Microbiology", title: "Purple or pink?",
  hook: "In 1884 a scientist found a stain that sorts bacteria into two colours. Labs still use it today.",
  predict: { q: "A Gram stain sorts bacteria into which two groups by colour?",
    options: ["Purple and pink", "Green and yellow", "Black and white"], answer: 0,
    reveal: "Purple (Gram-positive) and pink (Gram-negative). The colour depends on the wall around each bacterium." },
  ideas: [
    { t: "The stain", d: "A smear on a slide is dyed, then washed. Thick-walled bacteria keep the purple dye (Gram-positive). Others lose it and look pink (Gram-negative)." },
    { t: "Shapes too", d: "Under the microscope, round bacteria are cocci and rod-shaped ones are bacilli. Colour plus shape narrows down the suspect." },
    { t: "A fast first clue", d: "A Gram stain takes minutes. It helps doctors choose a first treatment while slower culture tests are still running." }
  ],
  play: { type: "match", q: "Match each Gram stain term to its meaning.",
    pairs: [["Gram-positive", "Stains purple"], ["Gram-negative", "Stains pink"], ["Cocci", "Round bacteria"], ["Bacilli", "Rod-shaped bacteria"]],
    why: "Colour and shape together give a quick first description, such as purple cocci, before slower tests name the exact germ." },
  stretch: { type: "scene", q: "Tap the machine that keeps cultures warm, near body temperature, so bacteria can grow.",
    spots: [{ label: "Incubator", ok: true, fb: "Yes. Germs that infect people grow best at about 37 degrees C." },
      { label: "Centrifuge", ok: false, fb: "A centrifuge spins samples to separate them." },
      { label: "Microscope", ok: false, fb: "A microscope looks at samples, it does not grow them." },
      { label: "Lab fridge", ok: false, fb: "Cold slows growth, the opposite of what you want here." }],
    why: "Bacteria multiply in an incubator until there are enough to identify and test against medicines." },
  rescue: { hint: "Gram-positive keeps the purple dye. The other kind turns pink.",
    play: { type: "pick", q: "A bacterium turns pink after the Gram stain. It is:", options: [
      { t: "Gram-negative", ok: true, fb: "Yes. It lost the purple dye." },
      { t: "Gram-positive", ok: false, fb: "Gram-positive bacteria stay purple." },
      { t: "Not a living thing", ok: false, fb: "Both types are living bacteria." }],
      why: "Pink means Gram-negative." } },
  recall: { q: "What is a rod-shaped bacterium called?", options: ["A bacillus", "A coccus", "A spore"], answer: 0,
    why: "Rods are bacilli (plural), and round ones are cocci." },
  skill: "noticing", pro: "Hospital microbiology scientists read Gram stains within an hour so doctors can start suitable treatment sooner."
},
{
  id: "m4", course: "Laboratory Safety and Quality", title: "The control is off",
  hook: "This morning's quality control came out wrong, and 12 patient results are waiting. Do you release them?",
  predict: { q: "A quality control sample reads outside its allowed range. What does that suggest?",
    options: ["The test may be wrong, so patient results are unsafe", "Nothing, the patients are fine", "The patients are all unwell"], answer: 0,
    reveal: "The test itself may be faulty. Until it is fixed and re-checked, results from that run cannot be trusted." },
  ideas: [
    { t: "Controls", d: "A control is a sample with a known answer, run alongside patients. If the control is right, the test is working." },
    { t: "Allowed range", d: "Each control has a target and an allowed range based on past results. Outside the range means stop." },
    { t: "Stop, fix, repeat", d: "Stop reporting, find the cause such as old reagent or a machine fault, fix it, rerun the control and repeat the patient samples." }
  ],
  play: { type: "decide", q: "You are the fictional scientist on the morning shift.", why: "Patients depend on the numbers. Honest holding, fixing and repeating protect them better than speed.",
    steps: [
      { q: "The control reads 9.4 but its allowed range is 4.0 to 6.0. Twelve results wait. What do you do?", options: [
        { t: "Release them, patients are waiting", score: 0, fb: "Wrong results could lead to wrong treatment." },
        { t: "Hold the results, tell your supervisor and investigate", score: 2, fb: "Safe, honest and the right order." },
        { t: "Release only the ones that look normal", score: 1, fb: "Normal-looking results from a faulty test can still be wrong." }] },
      { q: "You find the reagent expired last week. What now?", options: [
        { t: "Replace it, rerun the control, then repeat the 12 samples", score: 2, fb: "The control must pass before any patient result counts." },
        { t: "Replace it but keep the old results", score: 1, fb: "The old results came from a faulty run." },
        { t: "Say nothing so no one gets in trouble", score: 0, fb: "Hiding errors puts patients at risk and stops fixes." }] }] },
  stretch: { type: "pick", q: "A doctor phones for an urgent patient's result while the test is on hold. What do you do?", options: [
    { t: "Run the sample on a working backup method and explain the short delay", ok: true, fb: "Yes. Urgent care continues while the faulty test is fixed." },
    { t: "Give the held result since it is urgent", ok: false, fb: "An urgent patient needs a correct result even more." },
    { t: "Say it is impossible and hang up", ok: false, fb: "A backup route usually exists, and the doctor needs an answer." }],
    why: "Quality rules protect patients, so labs keep backup methods for urgent cases." },
  rescue: { hint: "If the control is wrong, the test cannot be trusted.",
    play: { type: "pick", q: "What does an out-of-range control tell you?", options: [
      { t: "The test may be unreliable", ok: true, fb: "Yes. Stop and investigate." },
      { t: "The patients are sick", ok: false, fb: "The control has nothing to do with the patients." },
      { t: "The control is always the one at fault", ok: false, fb: "It could be the control or the test, so check both." }],
      why: "Controls check the test. When they fail, the test is in doubt." } },
  recall: { q: "What do you do when a control is out of range?", options: ["Hold patient results and investigate", "Release them anyway", "Change the control number"], answer: 0,
    why: "Patient results from that run are held until the problem is fixed and the control passes." },
  skill: "systems", pro: "Every accredited lab runs controls each day and keeps a record of each problem and its fix."
}
] };

window.TRY_LEARN["nutrition-dietetics"] = { v: 1, missions: [
{
  id: "m1", course: "Human Nutrition", title: "Calories from three sources",
  hook: "A snack label lists three numbers. From them you can work out its energy yourself.",
  predict: { q: "Gram for gram, which nutrient gives the most energy?",
    options: ["Fat", "Protein", "Carbohydrate"], answer: 0,
    reveal: "Fat gives about 9 kcal per gram. Carbohydrate and protein give about 4 each." },
  ideas: [
    { t: "Energy per gram", d: "Each fuel packs a different amount of energy.", viz: {"kind":"bars","items":[{"t":"Carbohydrate","v":4},{"t":"Protein","v":4},{"t":"Fat","v":9}],"unit":"kcal/g","hi":2} },
    { t: "Add them up", d: "Multiply each nutrient's grams by its value, then add. That total is the energy in kcal." },
    { t: "Quality counts too", d: "The same 300 kcal from fruit and from sweets differ in fullness, vitamins and fibre. Energy is only one side." }
  ],
  play: { type: "calc", q: "A bar has 50 g carbohydrate, 20 g protein and 10 g fat. How many kcal does it hold?",
    given: [{ k: "Carbohydrate", v: "50 g at 4 kcal per g" }, { k: "Protein", v: "20 g at 4 kcal per g" }, { k: "Fat", v: "10 g at 9 kcal per g" }], answer: 370, tol: 0, unit: "kcal",
    steps: ["Carbohydrate: 50 x 4 = 200.", "Protein: 20 x 4 = 80. Fat: 10 x 9 = 90.", "Total: 200 + 80 + 90 = 370 kcal."],
    why: "Food labels are worked out this way. Fat packs the most energy in the least weight." },
  stretch: { type: "estimate", q: "A snack has 30 g carbohydrate, 10 g protein and 15 g fat. About what percent of its energy comes from fat?",
    min: 0, max: 100, step: 1, unit: "percent", start: 20, answer: [45, 47],
    why: "Carbs 120 kcal, protein 40, fat 135: total 295 kcal. Fat is 135 / 295, about 46 percent, nearly half." },
  rescue: { hint: "Fat is 9 per gram. Carbohydrate and protein are 4 per gram.",
    play: { type: "fill", q: "Fill in the energy values.", text: "Fat gives ___ kcal per gram, while carbohydrate and protein give about ___.",
      blanks: [{ answer: "9", options: ["9", "4", "7"] }, { answer: "4", options: ["4", "9", "2"] }],
      why: "Fat is the most energy dense nutrient, at about 9 kcal per gram." } },
  recall: { q: "How many kcal per gram does fat give?", options: ["About 9", "About 4", "About 2"], answer: 0,
    why: "Fat is about 9 kcal per gram, more than twice carbohydrate or protein." },
  skill: "numbers", pro: "Dietitians and food scientists use these values to check labels and plan menus."
},
{
  id: "m2", course: "Food Science Basics", title: "Read the label like a pro",
  hook: "Two cereals both say healthy on the box. The label underneath tells the real story.",
  predict: { q: "On an ingredient list, what does the first ingredient tell you?",
    options: ["It is the biggest part by weight", "It is the most expensive", "It is the healthiest"], answer: 0,
    reveal: "Ingredients are listed from most to least by weight, so the first one is the biggest part." },
  ideas: [
    { t: "Order matters", d: "Ingredients go from heaviest to lightest. If sugar comes first, the food is mostly sugar." },
    { t: "Compare per 100 g", d: "Use the per 100 g column to compare products fairly, because pack and serving sizes differ between brands." },
    { t: "Claims need a check", d: "Words like natural or low fat tell only part of the story. A low fat food can still be high in sugar." }
  ],
  play: { type: "spot", q: "A student wrote notes about food labels. Tap the two wrong lines.",
    lines: [{ t: "Ingredients are listed from smallest to largest amount", bad: true, fb: "They go from the largest amount to the smallest." },
      { t: "The per 100 g column lets you compare two products fairly", bad: false, fb: "Correct: it puts them on the same scale." },
      { t: "A box that says low fat is always healthy", bad: true, fb: "Low fat foods can still be high in sugar or salt." },
      { t: "Serving sizes can differ between brands", bad: false, fb: "Correct, so compare per 100 g." }],
    why: "Two quick habits: check the order of ingredients and compare using the per 100 g column." },
  stretch: { type: "calc", q: "A cereal has 20 g of sugar per 100 g. You eat a 40 g bowl. How many grams of sugar is that?",
    given: [{ k: "Sugar", v: "20 g per 100 g" }, { k: "Bowl", v: "40 g" }], answer: 8, tol: 0, unit: "g",
    steps: ["40 g is 0.4 of 100 g.", "20 x 0.4 = 8 g of sugar."],
    why: "8 g is about 2 teaspoons of sugar, at roughly 4 g a teaspoon. Doing this sum shows what a bowl really contains." },
  rescue: { hint: "The first ingredient is the biggest part. Look at the order.",
    play: { type: "pick", q: "An ingredient list begins: sugar, wheat flour, oil, salt. What is the biggest part?", options: [
      { t: "Sugar", ok: true, fb: "Yes. It is listed first, so it weighs the most." },
      { t: "Salt", ok: false, fb: "Salt is last, so it is the smallest part." },
      { t: "Oil", ok: false, fb: "Oil comes third." }],
      why: "First listed means largest by weight." } },
  recall: { q: "How are ingredients ordered on a label?", options: ["By weight, largest first", "By price", "By alphabet"], answer: 0,
    why: "Heaviest ingredient first, lightest last." },
  skill: "noticing", pro: "Dietitians and food regulators read labels critically, and misleading claims can be reported and changed."
},
{
  id: "m3", course: "Human Nutrition: Protein and Fuel", title: "Fuel by food group",
  hook: "Rice, chicken, dates, olive oil: each one is mostly a single type of fuel.",
  predict: { q: "Which of these foods is mostly protein?",
    options: ["Grilled chicken breast", "Rice", "Olive oil"], answer: 0,
    reveal: "Chicken breast is mostly protein with almost no carbohydrate. Rice is mostly carbohydrate, and olive oil is almost pure fat." },
  ideas: [
    { t: "Three fuel groups", d: "Carbohydrates give quick fuel, protein builds and repairs muscle, and fat stores energy and helps absorb some vitamins." },
    { t: "Foods lean one way", d: "Most foods mix them but one dominates: rice and dates lean carbohydrate, chicken and tuna lean protein, oils and butter lean fat." },
    { t: "Needs differ", d: "Adults need about 0.8 g of protein per kg of body weight a day. People who train hard may need 1.2 to 2.0 g per kg." }
  ],
  play: { type: "sort", q: "Sort each food by the nutrient it mostly gives.", bins: ["Mostly protein", "Mostly carbs", "Mostly fat"],
    cards: [{ t: "Tuna in water", bin: 0 }, { t: "Chicken breast", bin: 0 }, { t: "Dates", bin: 1 }, { t: "Rice", bin: 1 }, { t: "Olive oil", bin: 2 }, { t: "Butter", bin: 2 }],
    why: "Real meals mix groups, but knowing which way a food leans helps a dietitian balance a plate." },
  stretch: { type: "calc", q: "Dana, a fictional athlete, weighs 50 kg and aims for 1.6 g of protein per kg a day. How many grams of protein is that?",
    given: [{ k: "Body weight", v: "50 kg" }, { k: "Target", v: "1.6 g per kg" }], answer: 80, tol: 0, unit: "g",
    steps: ["Multiply weight by the target: 50 x 1.6.", "50 x 1 = 50, and 50 x 0.6 = 30.", "50 + 30 = 80 g a day."],
    why: "A 100 g cooked chicken breast gives about 30 g of protein, so 80 g is spread over several meals and snacks." },
  rescue: { hint: "Think about what each food is mainly made of.",
    play: { type: "pick", q: "Which of these is mostly carbohydrate?", options: [
      { t: "Rice", ok: true, fb: "Yes. Rice is mostly starch, a carbohydrate." },
      { t: "Butter", ok: false, fb: "Butter is mostly fat." },
      { t: "Tuna in water", ok: false, fb: "Tuna is mostly protein." }],
      why: "Starchy foods like rice, bread and dates are mostly carbohydrate." } },
  recall: { q: "Which nutrient builds and repairs muscle?", options: ["Protein", "Water", "Salt"], answer: 0,
    why: "Protein supplies the building blocks for muscle repair." },
  skill: "systems", pro: "Sports dietitians set protein targets like this for athletes, then turn the grams into meals people enjoy."
},
{
  id: "m4", course: "Counselling Skills for Dietitians", title: "Cut out all carbs?",
  hook: "A teen client says he will stop eating all carbohydrates because of a video. What does a good dietitian say?",
  predict: { q: "A teen wants to cut out a whole food group after an online video. Best first reply?",
    options: ["Ask what he saw and what he hopes to gain", "Tell him the video is rubbish", "Write him a strict no-carb plan"], answer: 0,
    reveal: "Ask first. His goal and his source decide what advice helps, and he keeps talking when he feels heard." },
  ideas: [
    { t: "Listen first", d: "Ask open questions: what did you see, what do you hope for? Knowing the real goal, like more energy or a sports team, shapes the advice." },
    { t: "Explain, do not lecture", d: "Carbohydrates are the body's quick fuel. Cutting out a whole fuel group can leave a growing teen tired and hungry." },
    { t: "Check the source", d: "Ask who made the claim and what proof they show. Someone selling a product or with no training is a weak source." }
  ],
  play: { type: "decide", q: "Karim, 16, is a fictional client who wants to cut all carbs.", why: "Listening first, linking advice to his own goal and being kind about the video keeps a teen talking and gets him a plan that works.",
    steps: [
      { q: "Karim says he will cut all carbs after a video. What do you do first?", options: [
        { t: "Agree and hand him a strict no-carb plan", score: 0, fb: "You never learned his goal, and the plan could leave him tired." },
        { t: "Ask what he saw and what he hopes to gain", score: 2, fb: "He is heard, and you learn what he really wants." },
        { t: "Tell him the video is nonsense", score: 1, fb: "You may be right, but he stops listening." }] },
      { q: "He says he wants more energy for football. What now?", options: [
        { t: "Explain that carbs are football fuel and suggest balanced meals with rice, oats or bread", score: 2, fb: "The advice is tied to his own goal." },
        { t: "Tell him to eat whatever he likes", score: 1, fb: "Too vague to help him." },
        { t: "Repeat that the video was wrong", score: 0, fb: "That ignores his goal and ends the talk." }] }] },
  stretch: { type: "pick", q: "Karim says: but a famous athlete swears by it. What do you say?", options: [
    { t: "Ask what proof the athlete shows, and what suits a growing teen who plays football", ok: true, fb: "Respectful and it teaches him to check sources." },
    { t: "Say athletes know nothing about food", ok: false, fb: "That is untrue and he stops listening." },
    { t: "Agree because the athlete is famous", ok: false, fb: "Fame is not proof, and his needs differ." }],
    why: "A good answer respects his interest, checks the source together and brings the talk back to his own needs." },
  rescue: { hint: "First understand the person, then advise.",
    play: { type: "pick", q: "Which opening question works best?", options: [
      { t: "What did you see, and what do you hope to change?", ok: true, fb: "Open and caring." },
      { t: "What is your target weight?", ok: false, fb: "A number alone does not explain his goal." },
      { t: "Why would you believe a video?", ok: false, fb: "It judges him and shuts the talk down." }],
      why: "Open questions invite the real story." } },
  recall: { q: "What should a dietitian do first when a teen wants to cut out a food group?", options: ["Ask what he saw and what he wants", "Hand over a strict plan", "Refuse to talk"], answer: 0,
    why: "Understanding the person comes before any advice." },
  skill: "people", pro: "Dietitians in clinics and schools spend much of their time listening, because lasting change starts with understanding the person."
}
] };

window.TRY_LEARN["radiography"] = { v: 1, missions: [
{
  id: "m1", course: "Physics of Imaging", title: "Why bones are white",
  hook: "An X-ray is not a photo of light but a picture of shadows. Which parts cast the darkest shadow?",
  predict: { q: "On an X-ray, why do bones look white?",
    options: ["Bone blocks more X-rays than soft tissue", "Bone glows", "Bone reflects X-rays like a mirror"], answer: 0,
    reveal: "Dense bone absorbs more X-rays, so fewer reach the detector behind it, and that area looks white." },
  ideas: [
    { t: "A shadow picture", d: "X-rays pass through the body to a detector. Dense parts block more and look whiter. Less dense parts let more through and look darker." },
    { t: "Order of density", d: "Darkest to whitest, in order.", viz: {"kind":"steps","items":["Air","Fat","Soft tissue","Bone","Metal"]} },
    { t: "Dark lungs", d: "Healthy lungs are mostly air, so they look dark. Something denser than air in the lung, like fluid, shows as a lighter patch." }
  ],
  play: { type: "order", q: "Order these from darkest to whitest on an X-ray.",
    items: ["Air in the lungs", "Fat", "Muscle", "Bone", "Metal implant"],
    why: "The denser the material, the more X-rays it blocks and the whiter it looks. Air blocks almost none, metal blocks almost all." },
  stretch: { type: "pick", q: "On a fictional chest X-ray, a lung has a hazy white patch where it should be dark. What does that suggest?", options: [
    { t: "Something denser than air is in that part of the lung", ok: true, fb: "Yes. Denser material blocks more X-rays and looks lighter." },
    { t: "That part of the lung has no tissue at all", ok: false, fb: "Empty space would look even darker." },
    { t: "The film is upside down", ok: false, fb: "A flipped image changes sides, not shades." }],
    why: "Radiographers do not diagnose, but noticing an unusual patch tells the team to look closer." },
  rescue: { hint: "Dense means white. Air is the least dense of everything on the list.",
    play: { type: "pick", q: "Which of these looks darkest on an X-ray?", options: [
      { t: "Air in the lungs", ok: true, fb: "Yes. Air blocks almost no X-rays." },
      { t: "Bone", ok: false, fb: "Bone is dense, so it looks white." },
      { t: "A metal implant", ok: false, fb: "Metal is the densest, so it is the whitest." }],
      why: "Less dense means darker on the picture." } },
  recall: { q: "Which of these looks whitest on an X-ray?", options: ["A metal implant", "Muscle", "Air in the lungs"], answer: 0,
    why: "Metal is the densest, so it blocks nearly every X-ray." },
  skill: "noticing", pro: "Radiographers set the X-ray strength by how dense the body part is, so the picture shows the right shades."
},
{
  id: "m2", course: "Radiation Safety Basics", title: "Distance is your shield",
  hook: "Radiographers take hundreds of X-rays a week and stay safe. Their trick is simple geometry.",
  predict: { q: "You step twice as far from an X-ray source. How does your dose change?",
    options: ["It falls to a quarter", "It halves", "It stays the same"], answer: 0,
    reveal: "A quarter. Radiation spreads out as it travels, so the dose falls with the square of the distance." },
  ideas: [
    { t: "Time, distance, shield", d: "Three ways to cut exposure: spend less time near the source, stand farther away, and use shielding such as lead." },
    { t: "Inverse square", d: "Double the distance and the dose drops to one quarter. Triple it and it drops to one ninth." },
    { t: "ALARA", d: "ALARA means as low as reasonably achievable. Every scan must be needed, and must use the smallest dose that gives a clear image." }
  ],
  play: { type: "calc", q: "At 1 m from a source the dose rate is 80 units. What is it at 4 m?",
    given: [{ k: "Dose rate at 1 m", v: "80 units" }, { k: "New distance", v: "4 m" }], answer: 5, tol: 0, unit: "units",
    steps: ["4 m is 4 times farther away.", "The dose falls by 4 x 4 = 16 times.", "80 / 16 = 5 units."],
    why: "A few steps back cut the dose a lot. That is why staff step behind a screen during an exposure." },
  stretch: { type: "multi", q: "Which actions lower a radiographer's exposure? Pick all that apply.", options: [
    { t: "Stand behind the shielded screen", ok: true }, { t: "Stand farther from the tube", ok: true },
    { t: "Wear a lead apron if you must stay in the room", ok: true }, { t: "Stay close to watch the patient", ok: false },
    { t: "Take extra images just in case", ok: false }, { t: "Stand at the tube to work faster", ok: false }],
    why: "Shielding, distance and protective wear all lower exposure. Extra images add dose for the patient and the staff, which ALARA forbids." },
  rescue: { hint: "Twice as far means one quarter. Square the distance factor.",
    play: { type: "fill", q: "Complete the rule.", text: "Doubling the distance cuts the dose to ___. Tripling it cuts it to ___.",
      blanks: [{ answer: "one quarter", options: ["one quarter", "one half", "one third"] }, { answer: "one ninth", options: ["one ninth", "one sixth", "one third"] }],
      why: "2 x 2 = 4 gives one quarter, and 3 x 3 = 9 gives one ninth." } },
  recall: { q: "What does ALARA mean?", options: ["Keep doses as low as reasonably achievable", "Allow large radiation amounts always", "Always leave the room"], answer: 0,
    why: "ALARA is the guiding rule of radiation safety." },
  skill: "numbers", pro: "Hospitals give staff radiation badges and check them regularly, so distance and shielding are part of every shift."
},
{
  id: "m3", course: "Introduction to Imaging Methods", title: "Right machine, right question",
  hook: "X-ray, ultrasound, CT and MRI: four machines, four strengths. Which one for which problem?",
  predict: { q: "Which scan uses sound waves and no radiation?",
    options: ["Ultrasound", "CT", "X-ray"], answer: 0,
    reveal: "Ultrasound. It sends sound waves into the body and listens to the echoes." },
  ideas: [
    { t: "Radiation or not", d: "X-ray and CT use X-rays. Ultrasound uses sound waves. MRI uses a strong magnet and radio waves." },
    { t: "Strengths", d: "X-ray is quick for bones. CT gives detailed slices in seconds. MRI shows soft tissue such as brain. Ultrasound shows moving organs and babies." },
    { t: "Choose wisely", d: "The team picks the method that answers the question with the least risk and waiting. Not every problem needs the biggest machine." }
  ],
  play: { type: "match", q: "Match each scan to the problem it suits best.",
    pairs: [["X-ray", "Quick check for a broken bone"], ["Ultrasound", "Safe view of a baby before birth"], ["MRI", "Detail of brain and ligaments"], ["CT", "Fast slices after a serious accident"]],
    why: "Each method has its own superpower. A radiographer learns all of them and picks the one that answers the question." },
  stretch: { type: "scene", q: "A fictional mum-to-be needs a safe look at her baby. Tap the machine to use.",
    spots: [{ label: "Ultrasound probe", ok: true, fb: "Yes. Sound waves, no radiation, shows the baby moving." },
      { label: "CT scanner", ok: false, fb: "CT uses X-rays, and is avoided for routine baby checks." },
      { label: "Chest X-ray stand", ok: false, fb: "That is for chest pictures, not babies." },
      { label: "MRI tunnel", ok: false, fb: "MRI is kept for special cases, not routine baby checks." }],
    why: "Ultrasound is the everyday choice for pregnancy because it uses no radiation and shows live movement." },
  rescue: { hint: "Which machine uses no radiation and is used for babies?",
    play: { type: "pick", q: "Which scan is routinely used to look at a baby before birth?", options: [
      { t: "Ultrasound", ok: true, fb: "Yes. It uses sound waves, not radiation." },
      { t: "CT", ok: false, fb: "CT uses X-rays and is not routine for babies." },
      { t: "Plain X-ray", ok: false, fb: "X-rays use radiation, so they are not the routine choice for babies." }],
      why: "Sound waves are the safe, standard tool for pregnancy checks." } },
  recall: { q: "Which scan uses a strong magnet?", options: ["MRI", "Ultrasound", "X-ray"], answer: 0,
    why: "MRI stands for magnetic resonance imaging, and uses magnets and radio waves." },
  skill: "systems", pro: "Radiographers and radiologists decide together which scan best answers a doctor's question while keeping radiation low."
},
{
  id: "m4", course: "Patient Care in Radiography", title: "Could she be pregnant?",
  hook: "A young woman is about to have an X-ray of her belly. She says she might be pregnant. What now?",
  predict: { q: "A patient says she might be pregnant before an abdomen X-ray. What do you do?",
    options: ["Pause and check with the radiologist", "Scan anyway, she is not sure", "Send her home with no help"], answer: 0,
    reveal: "Pause and check. X-rays near an unborn baby need a strong reason, and sometimes a safer scan like ultrasound is used." },
  ideas: [
    { t: "Always ask", d: "Radiographers ask about pregnancy before scans of the belly and pelvis. It is routine, and every patient is asked politely." },
    { t: "Weigh benefit and risk", d: "Sometimes the scan is urgent and worth it. Sometimes another method or waiting is better. The radiologist decides." },
    { t: "Explain kindly", d: "Say why you ask, do not judge, and keep her information private. People tell you more when they feel safe." }
  ],
  play: { type: "decide", q: "Amal, 24, is a fictional patient who is not sure whether she is pregnant.", why: "Pausing, asking the radiologist and explaining kindly protects a baby who may exist and keeps the patient's trust.",
    steps: [
      { q: "Her doctor wants an abdomen X-ray today. Amal says she might be pregnant. What is your first step?", options: [
        { t: "Go ahead, the dose is small", score: 0, fb: "Small is not zero, and the team must decide, not you alone." },
        { t: "Pause, tell the radiologist and explain to Amal that you are checking the safest option", score: 2, fb: "Safe, open and respectful." },
        { t: "Send her home and ask her to come back in a month", score: 1, fb: "She may need the scan sooner, and the doctor is not told." }] },
      { q: "The radiologist suggests an ultrasound instead. Amal asks why. What do you say?", options: [
        { t: "Ultrasound uses sound waves, not radiation, so it is a safer first look", score: 2, fb: "A clear answer in plain words." },
        { t: "Do not worry, it is nothing", score: 1, fb: "She asked a real question and deserves a real answer." },
        { t: "That is the rule, please do not ask", score: 0, fb: "That shuts her out and builds fear." }] }] },
  stretch: { type: "pick", q: "A relative in the waiting room asks whether Amal is pregnant. What do you say?", options: [
    { t: "Say you cannot discuss patients and suggest they ask her", ok: true, fb: "Yes. Her health information is hers to share." },
    { t: "Tell them yes, she said she might be", ok: false, fb: "That breaks her privacy." },
    { t: "Hint with a smile so they guess", ok: false, fb: "A hint tells them just as much." }],
    why: "Patients trust radiographers with private facts. Keeping that trust is part of the job." },
  rescue: { hint: "Pause, ask the radiologist and keep her information private.",
    play: { type: "pick", q: "What is the safest first step when a patient may be pregnant?", options: [
      { t: "Pause and check with the radiologist", ok: true, fb: "Yes. Someone qualified weighs the benefit and risk." },
      { t: "Scan quickly to finish the list", ok: false, fb: "Speed should not outrank safety." },
      { t: "Ignore it since she is unsure", ok: false, fb: "Unsure is a reason to check." }],
      why: "When in doubt, pause and ask." } },
  recall: { q: "Why do radiographers ask about pregnancy before belly X-rays?", options: ["To protect an unborn baby from unneeded radiation", "To fill in paperwork", "To guess the due date"], answer: 0,
    why: "It lets the team choose the safest method for mum and baby." },
  skill: "people", pro: "Radiographers ask this every day, and handle it so each patient feels respected and safe."
}
] };
