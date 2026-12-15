// Tryversity depth pass: guides for the health faculty (plain data)
window.TRY_GUIDE = window.TRY_GUIDE || {};

window.TRY_GUIDE["medicine"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Anatomy: the chest and the heart", h: 2 }, { k: "lab", t: "Anatomy lab: bones and body models", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Physiology: how the kidneys work", h: 2 }, { k: "seminar", t: "Biochemistry tutorial in a small group", h: 2 }, { k: "study", t: "Learn the bones and muscles", h: 3 } ] },
    { d: "Wed", blocks: [ { k: "clinic", t: "Clinical skills: examine a volunteer", h: 3 }, { k: "seminar", t: "Small group: talk through a patient story", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Biochemistry: food into energy", h: 2 }, { k: "lab", t: "Anatomy lab: test yourself on models", h: 2 }, { k: "study", t: "Make flashcards for the week", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Role play: talking with a worried patient", h: 2 }, { k: "study", t: "Read next week's notes", h: 1 } ] }
  ],
  hard: [
    "There is a huge amount of facts to learn, and you must remember them for months, not days.",
    "Exams test detail, so you need a system for revising: flashcards, quizzes and sleep.",
    "You learn to talk with people about worrying things while you are still learning the science yourself."
  ],
  enjoy: [
    "You are happy to learn the same set of facts again and again until they stick.",
    "You ask why when something is explained, and you keep going until it makes sense.",
    "You can listen to a long story from someone without looking at your phone."
  ],
  notFor: [
    "You want to stop learning new facts once you leave university.",
    "You get very upset when you cannot fix a problem, and you find it hard to move on."
  ],
  myths: [
    { myth: "Doctors know the answer straight away.", truth: "Doctors collect clues, test ideas and often change their mind. Careful checking matters more than fast guessing." },
    { myth: "You must be the top of your class to study medicine.", truth: "Strong study habits and steady effort over many years matter. Check what each university asks for." }
  ],
  leads: [
    { job: "Family doctor", day: "You see one patient after another in a clinic, listen, check them, explain a plan and decide who needs a specialist." },
    { job: "Surgeon", day: "You plan an operation with the team, operate with a steady hand, then check on patients and write careful notes." },
    { job: "Hospital specialist", day: "You focus on one area of the body, join ward rounds, review test results and advise other doctors." },
    { job: "Medical researcher", day: "You design a study, work with samples or patient data, read other studies and write up what you found." }
  ],
  gate: "After the degree you usually need supervised training in hospitals, and a licence from a health authority. Rules differ, so check the official regulator early.",
  ask: [
    "From which term do students meet real patients, and how much time is spent in hospitals?",
    "How is the first-year anatomy taught: models, scans, or something else?",
    "What support exists for students who fall behind in the science exams?",
    "Where do graduates do their first training years, and how are places decided?"
  ],
  rubric: [
    { k: "clues", name: "Finding the key clues", lo: "Treats every clue as equally important, or picks one clue only.", mid: "Spots some key clues but misses one that matters.", hi: "Picks out the key clues and says why the others add little." },
    { k: "together", name: "Putting clues together", lo: "Decides from a single clue.", mid: "Joins two clues into an idea.", hi: "Links all the key clues into one cause that fits the patient." },
    { k: "next", name: "Choosing the next step", lo: "Picks a step with no link to the clues.", mid: "Picks a sensible step but does not say why.", hi: "Picks a step, says why, and says what would change your mind." }
  ]
};

window.TRY_GUIDE["dentistry"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Oral anatomy: the layers of a tooth", h: 2 }, { k: "workshop", t: "Carve a tooth from wax", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Dental materials: how fillings set", h: 2 }, { k: "lab", t: "Test the strength of filling materials", h: 3 }, { k: "study", t: "Draw and label every tooth", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Biology of the body: saliva and germs", h: 2 }, { k: "clinic", t: "Simulation clinic: practise on a model head", h: 4 } ] },
    { d: "Thu", blocks: [ { k: "workshop", t: "Hand skills: drilling on model teeth", h: 4 }, { k: "seminar", t: "Infection control and clean routines", h: 2 }, { k: "study", t: "Practise a steady grip at home", h: 1 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Talking with a nervous patient", h: 2 }, { k: "study", t: "Review the week's tooth names", h: 1 } ] }
  ],
  hard: [
    "Your hands must learn very small, exact movements, and you practise the same cut many times before it is right.",
    "You work in a tiny space and look closely for hours, which tires your neck, back and eyes.",
    "You must learn the science of medicine and also the craft of making things by hand."
  ],
  enjoy: [
    "You enjoy detailed hand work like model building, drawing, sewing or painting small things.",
    "You stay patient when a small task goes wrong and you try it again.",
    "You can explain something to a younger child and keep them calm."
  ],
  notFor: [
    "You dislike fine hand work and get frustrated when a small detail does not fit.",
    "You do not want to work close to people's faces and mouths for long periods."
  ],
  myths: [
    { myth: "Dentists only drill and fill.", truth: "Much of the work is prevention: checking, cleaning and teaching people how to keep their teeth healthy." },
    { myth: "Dentistry is easier than medicine.", truth: "It is a different mix. You learn a lot of science and you also train your hands to a very high standard." }
  ],
  leads: [
    { job: "Dentist", day: "You check teeth, fill cavities, repair breaks, explain how to look after the mouth, and keep careful notes on every patient." },
    { job: "Orthodontist", day: "You study how teeth sit, plan how braces will move them, adjust braces at visits and track the small changes." },
    { job: "Oral surgeon", day: "You remove problem teeth, treat injuries of the jaw and mouth, and work with a team in a clean operating room." },
    { job: "Dental researcher", day: "You test new materials or methods in a lab, record results, read other studies and write about what works." }
  ],
  gate: "To treat patients you need a licence from a health authority, and some paths need extra training for a specialist. Check the official regulator early.",
  ask: [
    "How much hands-on practice do first-years get on models before they treat a real patient?",
    "Do students need to show any hand skills or craft work when they apply?",
    "How are the training clinic patients found, and how many does each student treat?",
    "What routes exist to become a specialist after the degree?"
  ],
  rubric: [
    { k: "urgent", name: "Pain and risk first", lo: "Fits in the easy visits and leaves a painful patient waiting.", mid: "Includes the painful patient but puts them late in the day.", hi: "Puts every must-do visit first, with the painful patient early." },
    { k: "time", name: "Using chair time well", lo: "Runs over the time or leaves big gaps.", mid: "Fits the day but wastes some minutes.", hi: "Fills the day with little left over and nothing running late." },
    { k: "reason", name: "Explaining the choices", lo: "Lists the plan with no reasons.", mid: "Gives a reason for the main visits only.", hi: "Gives a reason for every visit, including what you moved and why." }
  ]
};

window.TRY_GUIDE["pharmacy"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Pharmaceutical chemistry: molecules", h: 2 }, { k: "lab", t: "Chemistry lab: make and test a solution", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Anatomy and physiology: the gut", h: 2 }, { k: "seminar", t: "Dose sums in small groups", h: 2 }, { k: "study", t: "Practise unit conversions", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lab", t: "Pharmaceutics: mix a syrup and a cream", h: 4 }, { k: "lecture", t: "Introduction to pharmacy practice", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "How medicines move through the body", h: 2 }, { k: "workshop", t: "Mock pharmacy: check a prescription", h: 3 }, { k: "study", t: "Learn drug groups with a chart", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Explaining a medicine in plain words", h: 2 }, { k: "study", t: "Write up the lab results", h: 1 } ] }
  ],
  hard: [
    "Chemistry sits behind everything, so you must be comfortable with molecules and equations early.",
    "You learn many medicine names and groups, and small differences in a name can matter.",
    "You must be exact with sums and checks, because a small slip in a dose is a real risk."
  ],
  enjoy: [
    "You like chemistry practicals where you follow steps carefully and measure exactly.",
    "You double-check your own work without being asked.",
    "You can explain a hard idea to a family member in simple words."
  ],
  notFor: [
    "You find chemistry dull and would rather not study it every week.",
    "You hate checking and re-checking small details, even when you know it matters."
  ],
  myths: [
    { myth: "Pharmacists just count pills and put them in a bag.", truth: "They check that a medicine is safe for each person, spot mix-ups and give advice. Much of the job is thinking and talking." },
    { myth: "Pharmacy is only about shops.", truth: "Pharmacists also work in hospitals, in quality labs, in medicine safety and in management." }
  ],
  leads: [
    { job: "Community pharmacist", day: "You check prescriptions, answer questions at the counter, spot problems with a medicine and order stock." },
    { job: "Hospital pharmacist", day: "You join ward teams, review patients' medicines, prepare special doses and advise doctors and nurses." },
    { job: "Medicine quality tester", day: "You test samples in a lab, compare them with the label, record every step and report any batch that fails." },
    { job: "Pharmacy manager", day: "You lead the staff, plan the rota, order stock, handle complaints and make sure every record is correct." }
  ],
  gate: "To work as a pharmacist you usually need a licence from a health authority, often after supervised practice. Check the official regulator early.",
  ask: [
    "How much of the first year is chemistry lab work compared with lectures?",
    "When do students first work in a real pharmacy or hospital?",
    "Which paths exist for pharmacists who prefer lab work to the counter?",
    "How do you support students who find the maths or chemistry hard?"
  ],
  rubric: [
    { k: "limits", name: "Staying inside safe limits", lo: "Leaves a setting outside the safe band.", mid: "Gets one setting right and the other nearly right.", hi: "Puts every setting inside its safe limit." },
    { k: "check", name: "Checking each setting", lo: "Changes things and does not read the feedback.", mid: "Reads the feedback and fixes one problem.", hi: "Reads the feedback after each change and settles on the safest setting." },
    { k: "reason", name: "Saying why it matters", lo: "Says only that it is the right answer.", mid: "Says why the temperature matters.", hi: "Explains what goes wrong if the temperature or door time drifts." }
  ]
};

window.TRY_GUIDE["nursing"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Anatomy and physiology: the lungs", h: 2 }, { k: "lab", t: "Skills lab: taking pulse and breathing", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Fundamentals of nursing care", h: 2 }, { k: "seminar", t: "Communication: comforting a worried patient", h: 2 }, { k: "study", t: "Quiz yourself on body systems", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "clinic", t: "Hospital ward, shadowing a nurse", h: 6 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Anatomy: the heart and blood vessels", h: 2 }, { k: "lab", t: "Skills lab: moving a patient safely", h: 3 }, { k: "study", t: "Write up your ward notes", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Role play: handing over to the next shift", h: 2 }, { k: "study", t: "Practise medicine dose sums", h: 1 } ] }
  ],
  hard: [
    "Ward days start early and you are on your feet for hours, so your body gets tired.",
    "You learn the body in detail, and exams ask for exact facts, not general ideas.",
    "You will meet people who are in pain or scared, and you must stay calm and kind."
  ],
  enjoy: [
    "Friends and family come to you when they feel unwell or upset.",
    "You like science more when it is about real people.",
    "You stay steady and keep a clear head when things get busy."
  ],
  notFor: [
    "Blood, needles or hospital smells upset you a lot, and that has not eased with time.",
    "You want work where you are mostly alone and it is quiet."
  ],
  myths: [
    { myth: "Nurses only follow the doctor's orders.", truth: "Nurses check patients all day and decide what to do next. They are often the first to spot that something is wrong." },
    { myth: "Nursing is a job for women.", truth: "Anyone who is careful, calm and kind can be a strong nurse." }
  ],
  leads: [
    { job: "Staff nurse", day: "You look after a group of patients on a ward: checks, medicines, notes, and talking with families." },
    { job: "Charge nurse", day: "You lead the nurses on a ward for a shift, decide who looks after whom, and deal with problems as they come up." },
    { job: "Community nurse", day: "You travel to people's homes and clinics, check wounds and medicines, and teach families how to cope." },
    { job: "Nurse educator", day: "You teach students in a classroom and skills lab, mark their work and visit the wards to see how they get on." }
  ],
  gate: "To work as a nurse you need a licence from a health authority. Each one sets its own exam and rules, so check the official regulator early.",
  ask: [
    "From which term do students spend time on real wards, and how many hours a week?",
    "Which kinds of hospitals and clinics do students train in?",
    "What help is there if I find the science exams hard?",
    "What do most graduates do in the first year after the degree?"
  ],
  rubric: [
    { k: "change", name: "Spotting the change", lo: "Looks at each result alone and misses what changed since yesterday.", mid: "Notices one result that changed.", hi: "Compares every result with yesterday and sees all the ones that moved." },
    { k: "urgent", name: "Judging how urgent", lo: "Waits and sees even though the patient looks worse.", mid: "Sees it is serious but does not act quickly.", hi: "Treats the combined signs as urgent and acts first." },
    { k: "report", name: "Telling the doctor", lo: "Gives a vague message such as he looks bad.", mid: "Names the problem but not the numbers.", hi: "Says what changed, by how much, and what you have already done." }
  ]
};

window.TRY_GUIDE["physiotherapy"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Anatomy: bones, joints and muscles", h: 2 }, { k: "lab", t: "Anatomy lab: find muscles on a partner", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Physiology: how a muscle gets stronger", h: 2 }, { k: "lab", t: "Biomechanics: filming a walking pattern", h: 3 }, { k: "study", t: "Label the joints of the leg", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "workshop", t: "Practical: guide a safe exercise", h: 4 }, { k: "seminar", t: "Talking with a patient who is in pain", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Biomechanics: forces on the knee", h: 2 }, { k: "clinic", t: "Observe in a rehabilitation clinic", h: 4 }, { k: "study", t: "Write a short case note", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "workshop", t: "Practical: lifting and moving safely", h: 2 }, { k: "study", t: "Practise exercises on yourself", h: 1 } ] }
  ],
  hard: [
    "You learn many bones, muscles and joints by name, and you must find them on a real body.",
    "Practical classes are physical, so you spend hours on your feet, bending and demonstrating.",
    "You must be strict about safety while also keeping patients motivated when progress is slow."
  ],
  enjoy: [
    "You like sport or exercise and notice how people move.",
    "You enjoy explaining how to do something and checking it is done right.",
    "You stay encouraging when a friend is struggling with something."
  ],
  notFor: [
    "You dislike touching other people or being close to them during practical work.",
    "You want quick results, and slow week-by-week progress would frustrate you."
  ],
  myths: [
    { myth: "Physios only give people a massage.", truth: "Most of the work is assessing movement, planning exercises and teaching. Hands-on treatment is only one tool." },
    { myth: "Physiotherapy is only for sports injuries.", truth: "Physios also help after strokes, operations, in children and with long-term conditions." }
  ],
  leads: [
    { job: "Physiotherapist", day: "You assess how patients move, guide their exercises, change the plan as they improve, and write progress notes." },
    { job: "Sports physio", day: "You treat injured players, plan their return to training, work with coaches and strap or protect joints on match days." },
    { job: "Rehabilitation specialist", day: "You help people relearn to walk, balance or use their hands after a stroke or accident, over many weeks." },
    { job: "Clinic owner", day: "You treat patients and also run the business: appointments, staff, supplies and making sure patients are happy." }
  ],
  gate: "To work as a physiotherapist you need a licence from a health authority, and sometimes supervised practice. Rules differ, so check the official regulator early.",
  ask: [
    "How many hours of supervised clinical practice do students do, and from which term?",
    "What kinds of patients do students see: sports, children, hospital?",
    "How much of the first year is anatomy by hand rather than from books?",
    "What routes exist to specialise, for example in sport or children?"
  ],
  rubric: [
    { k: "load", name: "Building up slowly", lo: "Chooses a plan that is too hard or too easy for a sprain.", mid: "Chooses a safe amount but with no plan to build.", hi: "Chooses a gentle start and explains how it would increase." },
    { k: "rest", name: "Rest days for healing", lo: "Plans exercise every day.", mid: "Includes some rest days but not enough.", hi: "Leaves enough rest days and says why healing needs them." },
    { k: "adjust", name: "Adjusting the plan", lo: "Keeps the same plan whatever happens.", mid: "Says you would change it if there is pain.", hi: "Says what you would watch for and how you would change the plan." }
  ]
};

window.TRY_GUIDE["midwifery"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Anatomy: how the body changes in pregnancy", h: 2 }, { k: "lab", t: "Skills lab: listening and measuring", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Fundamentals of care", h: 2 }, { k: "seminar", t: "Communication: explaining a check kindly", h: 2 }, { k: "study", t: "Learn the stages of pregnancy", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "clinic", t: "Antenatal clinic: observe a check-up", h: 5 }, { k: "seminar", t: "Talk through what you saw", h: 1 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Newborn care in the first days", h: 2 }, { k: "workshop", t: "Practise handling a newborn doll safely", h: 3 }, { k: "study", t: "Write your reflection notes", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Role play: supporting a worried parent", h: 2 }, { k: "study", t: "Review the warning signs list", h: 1 } ] }
  ],
  hard: [
    "You deal with big moments in people's lives, and some births do not go as hoped.",
    "Hours can be long and unpredictable, because babies do not follow a timetable.",
    "You learn a lot of exact detail about pregnancy and birth, and you must also learn to stay calm and kind."
  ],
  enjoy: [
    "You like caring for young children or helping people through a big event.",
    "You stay calm when someone around you is worried.",
    "You enjoy explaining things in a kind and simple way."
  ],
  notFor: [
    "You need a regular timetable with fixed finish times every day.",
    "You find it very hard to be near strong emotions, worry or pain."
  ],
  myths: [
    { myth: "Midwives only help at the moment of birth.", truth: "Much of the work is before and after: check-ups, teaching, feeding support and home visits." },
    { myth: "Midwifery is just nursing for babies.", truth: "It is its own subject. Midwives lead the care of healthy pregnancies and know when to call a doctor." }
  ],
  leads: [
    { job: "Midwife", day: "You check mothers and babies, support women during labour, watch for warning signs and call the doctor if needed." },
    { job: "Community midwife", day: "You visit families at home and in clinics, weigh babies, check mothers' health and answer new parents' questions." },
    { job: "Antenatal educator", day: "You run classes for expecting parents, explain birth and early care, and answer their worries in plain words." },
    { job: "Lactation consultant", day: "You help mothers and babies with feeding, watch how they manage, fix small problems and calm worries." }
  ],
  gate: "To work as a midwife you need a licence from a health authority, and often a nursing or midwifery registration. Check the official regulator early.",
  ask: [
    "From which term do students attend real births and clinics, and how many do they see?",
    "Is the degree direct entry, or do students study nursing first?",
    "How are students supported when a placement is emotionally hard?",
    "What hours and on-call shifts should students expect on placement?"
  ],
  rubric: [
    { k: "musthave", name: "Must-haves in the bag", lo: "Leaves out a must-have such as the scale or monitor.", mid: "Packs most must-haves but forgets one.", hi: "Packs every must-have first." },
    { k: "space", name: "Using the space", lo: "Packs more than the bag holds.", mid: "Fits the bag but leaves wasted space.", hi: "Fits the bag and uses extra room only on useful things." },
    { k: "reason", name: "Reasons for each item", lo: "Gives no reasons.", mid: "Explains the main items only.", hi: "Explains each item and why you left the extras out." }
  ]
};

window.TRY_GUIDE["public-health"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Introduction to public health", h: 2 }, { k: "seminar", t: "Debate: who should pay for vaccines?", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Biology of disease: how germs spread", h: 2 }, { k: "lab", t: "Computer lab: make charts from case data", h: 3 }, { k: "study", t: "Practise reading graphs", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Statistics basics: averages and spread", h: 2 }, { k: "workshop", t: "Design a poster for a health campaign", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "field", t: "Visit a local clinic or community centre", h: 4 }, { k: "study", t: "Write a one page report on the visit", h: 3 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Group project planning", h: 2 }, { k: "study", t: "Read a short report on a local health issue", h: 1 } ] }
  ],
  hard: [
    "You use statistics from the first term, so you need to be at ease with numbers and charts.",
    "You write a lot, because reports, plans and essays are how you show your thinking.",
    "Change in a community is slow, and you do not often see one clear result."
  ],
  enjoy: [
    "You wonder why one group of people stays healthy and another does not.",
    "You like using a chart to find out what is really going on.",
    "You enjoy working in a group to plan something for other people."
  ],
  notFor: [
    "You want to treat one patient at a time and see them get better in front of you.",
    "You dislike writing, reading reports and working with numbers."
  ],
  myths: [
    { myth: "Public health is only about hospitals and doctors.", truth: "It is also about water, food, air, schools and rules that keep whole communities healthy." },
    { myth: "It is all numbers and no people.", truth: "Numbers show a pattern, but you work with real communities to understand it and to change things." }
  ],
  leads: [
    { job: "Public health officer", day: "You read clinic reports, spot unusual patterns, meet community leaders and plan the response to a health problem." },
    { job: "Epidemiologist", day: "You study data to find out why an illness is spreading, who is at risk, and what might slow it down." },
    { job: "Health educator", day: "You design talks, posters and workshops that help people in schools and communities make healthier choices." },
    { job: "Policy analyst", day: "You read research, compare ideas, write reports for decision makers and explain what a rule would change." }
  ],
  gate: "Some jobs need a master's degree or a registration with a health authority, and some do not. Ask each university about the usual route.",
  ask: [
    "How much statistics and computer work is in the first year?",
    "Do students work with real communities or organisations, and from which year?",
    "Can students switch to nursing, nutrition or another health degree after the first year?",
    "What do graduates do: government, hospitals, charities or research?"
  ],
  rubric: [
    { k: "pattern", name: "Reading the pattern", lo: "Says the numbers are normal or falling.", mid: "Sees the jump but not where it ends.", hi: "Describes the jump, when it started and when it fell." },
    { k: "cause", name: "Asking what changed", lo: "Gives no idea about the cause.", mid: "Guesses a cause with no link to the data.", hi: "Names events in those weeks to check, such as food or water." },
    { k: "action", name: "Choosing the next step", lo: "Suggests nothing or something unrelated.", mid: "Suggests checking more data.", hi: "Suggests who to ask, what to check and what to tell the community." }
  ]
};

window.TRY_GUIDE["medical-lab-science"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Laboratory safety and clean routines", h: 2 }, { k: "lab", t: "Lab: label, store and log samples", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Biochemistry: chemicals in blood", h: 2 }, { k: "lab", t: "Lab: measure sugar in practice samples", h: 4 }, { k: "study", t: "Write up your lab results", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Anatomy and physiology: where blood is made", h: 2 }, { k: "lab", t: "Microscope lab: look at blood cells", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Maths for the lab: dilutions", h: 2 }, { k: "lab", t: "Lab: dilutions and pipetting practice", h: 3 }, { k: "study", t: "Practise dilution sums", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Why one mix-up can harm a patient", h: 2 }, { k: "study", t: "Tidy your lab notebook", h: 1 } ] }
  ],
  hard: [
    "You repeat the same careful steps again and again, and one small slip can spoil a whole result.",
    "You write detailed lab records, and a missing note can mean you must do the work again.",
    "You have to be comfortable with maths, such as dilutions and units, from the very start."
  ],
  enjoy: [
    "You like science practicals where you follow steps exactly and get a measured answer.",
    "You keep a neat notebook and can find a thing again a week later.",
    "You are happy to work quietly and carefully for a long time."
  ],
  notFor: [
    "You want a job where you talk with many people all day.",
    "You get bored when a task is repeated, even when it must be exact."
  ],
  myths: [
    { myth: "Lab scientists just push buttons on machines.", truth: "Machines help, but you check they are working, spot results that look wrong and decide when to repeat a test." },
    { myth: "You never meet patients, so it does not help anyone.", truth: "Doctors rely on your results for many of their choices. Your work shapes care even if you never meet the patient." }
  ],
  leads: [
    { job: "Laboratory scientist", day: "You run tests on blood and other samples, check the controls, spot odd results and send them to the care team." },
    { job: "Blood bank technician", day: "You match donated blood to patients, test it, store it safely and prepare it fast when a hospital needs it." },
    { job: "Quality officer", day: "You check that the lab follows its rules, review records, audit the machines and fix anything that is off." },
    { job: "Research assistant", day: "You prepare samples, run experiments for a research team, record every result and help write up the findings." }
  ],
  gate: "Many labs need a licence or registration from a health authority before you run patient tests. Rules differ, so check the official regulator early.",
  ask: [
    "How many hours a week do first-years spend in real lab practicals?",
    "Which hospital or private labs do students train in, and for how long?",
    "Can students move into research or a master's degree after this one?",
    "How are students judged: lab notebooks, exams, practical tests?"
  ],
  rubric: [
    { k: "change", name: "One thing changed", lo: "Changes more than one thing at once.", mid: "Changes one thing but names it vaguely.", hi: "Changes only the storage time and names it clearly." },
    { k: "keep", name: "Keeping the rest the same", lo: "Forgets to keep the donor or the machine the same.", mid: "Keeps one thing the same.", hi: "Keeps the donor and the machine the same, and says why." },
    { k: "measure", name: "Measuring fairly", lo: "Takes a single reading or no reading.", mid: "Takes readings but at uneven times.", hi: "Measures the result at planned times and repeats where it matters." }
  ]
};

window.TRY_GUIDE["nutrition-dietetics"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Human nutrition: what nutrients do", h: 2 }, { k: "lab", t: "Food lab: test simple recipes", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Biochemistry: food into energy", h: 2 }, { k: "seminar", t: "Plan a day of meals for a teenager", h: 2 }, { k: "study", t: "Keep a food diary for three days", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Food science: why heat changes food", h: 2 }, { k: "workshop", t: "Kitchen practical: cook a balanced meal", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "seminar", t: "Role play: coaching a client", h: 2 }, { k: "lab", t: "Weigh and measure portions", h: 2 }, { k: "study", t: "Work out the nutrients in a menu", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Reading a food label together", h: 2 }, { k: "study", t: "Read one short nutrition study", h: 1 } ] }
  ],
  hard: [
    "You study biochemistry and chemistry, so food science is also real science with formulas.",
    "Advice is not black and white, and you must read research carefully before you trust a claim.",
    "People often do not want to change, so you need patience and tact."
  ],
  enjoy: [
    "You notice what people eat and wonder why it makes them feel the way it does.",
    "You like cooking and trying to improve a recipe.",
    "You can encourage a friend to try something new without nagging."
  ],
  notFor: [
    "You think there is one perfect diet that works for everyone.",
    "You do not want to study chemistry and biology in depth."
  ],
  myths: [
    { myth: "Dietitians just tell people to eat less.", truth: "They fit food to the person: age, sport, illness, culture and routine. Many clients need to eat more, or differently." },
    { myth: "Nutritionist and dietitian are the same.", truth: "In many places the titles mean different things, and a dietitian may need a licence. Check what applies." }
  ],
  leads: [
    { job: "Dietitian", day: "You meet patients or clients, ask about their food, plan meals for their health, and follow up on how they are doing." },
    { job: "Sports nutritionist", day: "You plan eating for players around training and matches, test what works and adjust as the season changes." },
    { job: "Food policy adviser", day: "You study how rules on labels, school meals and ingredients affect people, and write advice for decision makers." },
    { job: "Health coach", day: "You help people set small goals, check in every week and keep them motivated when habits slip." }
  ],
  gate: "To work as a dietitian in a hospital you usually need a licence or registration from a health authority, and a placement. Check the official regulator early.",
  ask: [
    "Does the degree lead to a licence, and does it include a placement in a hospital?",
    "How much of the first year is chemistry and biochemistry?",
    "Which groups do students work with: children, athletes, patients?",
    "What work do graduates do in the first year after the degree?"
  ],
  rubric: [
    { k: "fit", name: "Fit to the person", lo: "Picks choices that ignore the client's sport and day.", mid: "Fits the client in some meals.", hi: "Fits every pick to the client's sport, taste and energy." },
    { k: "swap", name: "Handling pushback", lo: "Ignores the client's problem with cooking.", mid: "Offers one quick option.", hi: "Offers quick options that still give the same benefit and checks the client likes them." },
    { k: "reason", name: "Explaining in plain words", lo: "Uses hard words or gives no reason.", mid: "Gives a reason but in long words.", hi: "Gives short reasons the client can repeat." }
  ]
};

window.TRY_GUIDE["radiography"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Anatomy: the bones of the arm and wrist", h: 2 }, { k: "lab", t: "Anatomy lab: find bones on a model", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Physics of imaging: how X-rays pass through", h: 2 }, { k: "seminar", t: "Physics problems in small groups", h: 2 }, { k: "study", t: "Revise units and waves", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "workshop", t: "Imaging suite: position a model patient", h: 4 }, { k: "seminar", t: "Patient care: calming a nervous patient", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Radiation safety for patients and staff", h: 2 }, { k: "lab", t: "Review sample pictures for clarity", h: 3 }, { k: "study", t: "Learn the positions for each bone", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Role play: explaining a scan to a patient", h: 2 }, { k: "study", t: "Revise positioning notes", h: 1 } ] }
  ],
  hard: [
    "You need physics in the first term, such as waves and how energy passes through the body.",
    "You learn the exact position for every picture, and a small turn of a hand can ruin the image.",
    "You work with patients who are in pain and nervous, while you also watch a machine and a screen."
  ],
  enjoy: [
    "You like technology and want to know how a machine works inside.",
    "You notice small details in a picture that others miss.",
    "You stay patient and clear when you have to explain something to a worried person."
  ],
  notFor: [
    "You dislike physics and would rather not study it at university.",
    "You want a job with no contact with unwell or frightened people."
  ],
  myths: [
    { myth: "Radiographers only press a button.", truth: "They position the patient, choose the settings, keep everyone safe and decide whether the picture is good enough." },
    { myth: "Radiographers read the scans and give the diagnosis.", truth: "In most places a doctor reads and reports the scan. The radiographer's skill is making a clear, safe picture." }
  ],
  leads: [
    { job: "Radiographer", day: "You prepare patients, position them for X-rays, take the pictures, check they are clear and keep everyone safe." },
    { job: "CT technologist", day: "You run a large scanner, help patients lie still, set up the scan and check the images before the doctor reads them." },
    { job: "Ultrasound technician", day: "You use a hand probe to make live pictures on a screen, talk with the patient and record the key images." },
    { job: "Imaging manager", day: "You run the imaging department, plan the staff rota, keep the machines serviced and check safety records." }
  ],
  gate: "To work as a radiographer you usually need a licence from a health authority, and imaging work has strict safety rules. Check the official regulator early.",
  ask: [
    "How much of the first year is physics, and what support is there for students who struggle with it?",
    "When do students first practise on real patients in a hospital?",
    "Which scanners can students use, and are they on campus or in hospitals?",
    "Can students later move into ultrasound or other specialist imaging?"
  ],
  rubric: [
    { k: "clues", name: "Reading the picture", lo: "Says the picture is fine without looking at the bone edge.", mid: "Notices the edge is unclear.", hi: "Notices the unclear edge and the overlapping bones, and links them to the turned wrist." },
    { k: "decide", name: "Retake or send", lo: "Sends the picture even though it is unclear.", mid: "Chooses to retake but gives no reason.", hi: "Chooses to retake and says a doctor cannot read an unclear picture." },
    { k: "patient", name: "Looking after the patient", lo: "Ignores the pain and swelling.", mid: "Mentions the patient but not how to help.", hi: "Plans how to position the wrist gently and tells the patient what is happening." }
  ]
};
