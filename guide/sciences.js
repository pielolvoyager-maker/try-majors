// Tryversity depth pass: guides for the sciences faculty (plain data)
window.TRY_GUIDE = window.TRY_GUIDE || {};

window.TRY_GUIDE["mathematics"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Calculus: rates of change", h: 2 }, { k: "seminar", t: "Algebra problem class", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Logic: how a proof is built", h: 2 }, { k: "study", t: "Work on the calculus problem sheet", h: 4 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Algebra: groups of numbers", h: 2 }, { k: "seminar", t: "Small group: check each other's proofs", h: 2 }, { k: "study", t: "Rewrite one proof until it is clear", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Calculus: areas under curves", h: 2 }, { k: "lab", t: "Computer lab: plot functions with code", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Present a solution at the board", h: 2 }, { k: "study", t: "Start next week's problem sheet", h: 1 } ] }
  ],
  hard: [
    "Many problems have no method you can copy, so you can stare at one for an hour with no progress.",
    "You must write proofs in exact steps, and a single gap means the proof does not count.",
    "The jump from school maths to proof maths is big, because the question becomes why, not how."
  ],
  enjoy: [
    "You like puzzles and keep trying one after the lesson has ended.",
    "You notice patterns in numbers, dates or game scores without being asked.",
    "You prefer a clear reason over a rule you are told to just accept."
  ],
  notFor: [
    "You like maths only when there is a set method and a quick right answer.",
    "You get very upset when you do not solve something, and you do not want to sit with it."
  ],
  myths: [
    { myth: "Mathematicians are good at fast mental arithmetic.", truth: "Speed with sums matters little. The real skill is thinking clearly and sticking with a hard problem." },
    { myth: "A maths degree only leads to teaching.", truth: "Maths graduates also work with data, code, money and research, because they can think in a careful way." }
  ],
  leads: [
    { job: "Mathematician", day: "You work on a hard problem alone or with a partner, test ideas, write proofs and share them in talks and papers." },
    { job: "Data analyst", day: "You clean data, find patterns with charts and simple models, and explain to a team what the numbers mean." },
    { job: "Teacher", day: "You plan lessons, explain ideas in different ways, mark work and help students who are stuck." },
    { job: "Software developer", day: "You break a problem into small steps, write code, test it, fix bugs and work with other developers." }
  ],
  gate: "Most jobs need no licence. Teaching usually needs a teaching qualification from an education authority. Check the official rules for the route you want.",
  ask: [
    "How many students in the first year are in each problem class, and who marks the work?",
    "How is the first year assessed: exams, problem sheets or both?",
    "Is there help for students who find the jump from school maths hard?",
    "Can students add computing or statistics, and what do graduates do next?"
  ],
  rubric: [
    { k: "general", name: "Works for every case", lo: "Uses a few examples and says that is enough.", mid: "Mixes examples with a general idea.", hi: "Uses a reason that covers every pair of even numbers." },
    { k: "define", name: "Starting from a definition", lo: "Does not say what even means.", mid: "Says what even means but does not use it.", hi: "Writes even numbers as two times a whole number and builds from that." },
    { k: "steps", name: "Clear steps", lo: "Jumps to the answer with no steps.", mid: "Gives steps but one is missing.", hi: "Gives each step in order so a stranger could follow it." }
  ]
};

window.TRY_GUIDE["statistics"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Probability: dice, cards and chance", h: 2 }, { k: "seminar", t: "Probability problem class", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Data basics: averages and spread", h: 2 }, { k: "lab", t: "Computer lab: make charts from a survey", h: 3 }, { k: "study", t: "Finish the chart write-up", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Calculus tools for statistics", h: 2 }, { k: "project", t: "Group task: design a fair survey", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "How big a sample do you need", h: 2 }, { k: "study", t: "Practise reading misleading charts", h: 3 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Spot the bias in a news story", h: 2 }, { k: "study", t: "Quick revision of formulas", h: 1 } ] }
  ],
  hard: [
    "The maths is real from the start: probability, calculus and formulas you must understand, not just use.",
    "You learn to write about uncertainty, and an answer such as it depends is often the right one.",
    "You spend a lot of time on computers, tidying messy data before any analysis."
  ],
  enjoy: [
    "You like asking whether a claim in the news is really true.",
    "You enjoy collecting data about your own life, such as sleep, steps or game scores.",
    "You are happy with an answer that says probably, as long as it is explained."
  ],
  notFor: [
    "You want maths with one neat exact answer every time.",
    "You dislike sitting at a computer for long stretches with spreadsheets and data."
  ],
  myths: [
    { myth: "Statistics is just a way to make numbers say what you want.", truth: "Good statistics does the opposite. It teaches you to spot when a chart or survey is unfair." },
    { myth: "Statistics is the same as maths.", truth: "It uses maths but it is about data and decisions. You work with messy real information, not clean equations." }
  ],
  leads: [
    { job: "Statistician", day: "You plan how to collect data, analyse it with code, check how sure you can be and write up what it means." },
    { job: "Data analyst", day: "You pull data from different sources, clean it, make charts and tell a team which numbers matter." },
    { job: "Market researcher", day: "You design surveys, collect answers from people, find patterns in what they like and report to a company." },
    { job: "Research assistant", day: "You help a research team gather and tidy data, run basic analysis and check the numbers before they are published." }
  ],
  gate: "Most jobs need no licence. Some research and government roles prefer a master's degree. Ask each university what graduates usually do next.",
  ask: [
    "Which programming tools do first-years learn, and how much time is spent on a computer?",
    "Do students work with real data sets or only made-up ones?",
    "Can I switch between statistics, maths and data science in the first year?",
    "What do graduates do in the first year after the degree?"
  ],
  rubric: [
    { k: "read", name: "Reading the chart", lo: "Misreads the labels or the axis.", mid: "Reads the tallest bar but not the next one.", hi: "Reads the labels first and ranks the bars correctly." },
    { k: "compare", name: "Comparing the groups", lo: "Looks at one bar only.", mid: "Compares two bars.", hi: "Compares all bars and says how big the gaps are." },
    { k: "honest", name: "Honest wording", lo: "Says more than the data shows.", mid: "Says what the chart shows but forgets it is a survey.", hi: "Says what the data shows and what it cannot show." }
  ]
};

window.TRY_GUIDE["physics"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Mechanics: forces and motion", h: 2 }, { k: "seminar", t: "Physics problem class", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Calculus for physics: speed and acceleration", h: 2 }, { k: "study", t: "Work through the mechanics problem sheet", h: 4 } ] },
    { d: "Wed", blocks: [ { k: "lab", t: "Lab skills: measure a falling object", h: 4 }, { k: "lecture", t: "Introduction to waves", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Mechanics: energy and work", h: 2 }, { k: "study", t: "Write up the lab report with graphs", h: 3 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Explain one idea to the group in plain words", h: 2 }, { k: "study", t: "Check the answers to the problem sheet", h: 1 } ] }
  ],
  hard: [
    "Physics problems need maths and an idea together, and you can know one without the other.",
    "You write lab reports with graphs and error bars, and careful write-ups take far longer than the experiment.",
    "Many ideas, such as waves and fields, cannot be seen, so you learn to picture them."
  ],
  enjoy: [
    "You wonder why things move, break or fall, and you test it by trying.",
    "You like taking things apart to see how they work.",
    "You are comfortable drawing a diagram first and doing the sums second."
  ],
  notFor: [
    "You like physics ideas but dislike working through long problems with equations.",
    "You want results from an experiment on the first try and feel annoyed by repeating."
  ],
  myths: [
    { myth: "You must be a genius to study physics.", truth: "It takes steady practice. Most students find it hard at first and get better by doing many problems." },
    { myth: "Physics is only for people who want to work in a lab.", truth: "Physics graduates also go into engineering, data, finance, teaching and technology work." }
  ],
  leads: [
    { job: "Physicist", day: "You plan an experiment or a model, collect the results, check them against theory and share what you found." },
    { job: "Research scientist", day: "You work in a lab or with computer models, test ideas for months, read other work and write up your results." },
    { job: "Engineer", day: "You use physics to design, test and improve a real thing, such as a machine, a circuit or a structure." },
    { job: "Science teacher", day: "You plan lessons, run safe demonstrations, mark work and explain ideas many different ways until they click." }
  ],
  gate: "Most jobs need no licence. Teaching usually needs a teaching qualification, and engineering routes may need professional registration. Check the official rules.",
  ask: [
    "How are the first-year problem classes run, and how much help is there if I get stuck?",
    "How many hours a week are in the lab in the first year?",
    "How strong does my maths need to be on the first day?",
    "Can students move to engineering or maths after the first year?"
  ],
  rubric: [
    { k: "change", name: "One change only", lo: "Changes the string and the weight together.", mid: "Changes only the length but also lets the start angle drift.", hi: "Changes only the string length and says so." },
    { k: "keep", name: "Keeping the rest fixed", lo: "Does not say what must stay the same.", mid: "Names one thing to keep the same.", hi: "Names the weight and the starting angle and explains why." },
    { k: "repeat", name: "Measure and repeat", lo: "Times a single swing once.", mid: "Times ten swings once.", hi: "Times ten swings several times and uses the average." }
  ]
};

window.TRY_GUIDE["chemistry"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "General chemistry: atoms and bonds", h: 2 }, { k: "lab", t: "Lab: safe use of acids and glassware", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Maths for chemistry: moles and amounts", h: 2 }, { k: "seminar", t: "Problem class: balancing equations", h: 2 }, { k: "study", t: "Practise balancing equations", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lab", t: "Lab: make and test a solution", h: 5 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "General chemistry: reactions and heat", h: 2 }, { k: "seminar", t: "Lab safety and risk assessment", h: 1 }, { k: "study", t: "Write your lab report", h: 3 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "Introduction to organic chemistry", h: 2 }, { k: "study", t: "Learn the periodic table groups", h: 1 } ] }
  ],
  hard: [
    "Chemistry has a lot to memorise early, such as groups of the periodic table and the names of compounds.",
    "Lab days are long, and your report must be exact: amounts, steps, mistakes and what you would change.",
    "You must do sums with amounts and units, and a wrong unit gives a wrong answer."
  ],
  enjoy: [
    "You like practicals where you measure carefully and change things on purpose.",
    "You are curious why a recipe, a cleaner or a cooking trick works.",
    "You keep to safety steps even when nobody is watching."
  ],
  notFor: [
    "You find rules for safety and exact steps a nuisance and want to skip them.",
    "You dislike memorising names and formulas, and do not want to practise them."
  ],
  myths: [
    { myth: "Chemists spend all day making explosions.", truth: "Most lab work is slow and careful: measuring, mixing small amounts and writing everything down." },
    { myth: "Chemistry is only about test tubes.", truth: "It also covers food, materials, medicine, the environment and computer models of molecules." }
  ],
  leads: [
    { job: "Chemist", day: "You plan and run experiments, record each result, compare with what you expected and write a report." },
    { job: "Lab analyst", day: "You test samples of water, food or materials, follow set methods exactly and report the amounts you find." },
    { job: "Quality chemist", day: "You check each batch in a factory against its standard, flag any that are off and help find out why." },
    { job: "Science teacher", day: "You plan lessons, run safe demonstrations, mark work and explain ideas many different ways until they click." }
  ],
  gate: "Most jobs need no licence, but some labs ask for safety training or a professional membership. Teaching needs a teaching degree. Check the official rules.",
  ask: [
    "How many hours a week do first-years spend in the lab, and how big are the lab groups?",
    "What safety training do students complete before using the lab?",
    "How much of the first-year maths do I need to be confident with?",
    "What do graduates do after the degree: industry, research or teaching?"
  ],
  rubric: [
    { k: "range", name: "Strength in range", lo: "Leaves the strength far too weak or too strong.", mid: "Gets close to the safe range.", hi: "Sets the strength inside the range that cleans but stays gentle." },
    { k: "rinse", name: "Rinsing long enough", lo: "Skips the rinse.", mid: "Rinses but for a short time.", hi: "Rinses long enough to remove the cleaner and says why." },
    { k: "safe", name: "Safety reasoning", lo: "Does not mention skin or safety.", mid: "Mentions safety in one line.", hi: "Links the limits to skin and says what could go wrong." }
  ]
};

window.TRY_GUIDE["biology"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Cell biology: how cells are built", h: 2 }, { k: "lab", t: "Microscope lab: look at plant cells", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Genetics basics: how traits pass on", h: 2 }, { k: "seminar", t: "Genetics problem class", h: 2 }, { k: "study", t: "Draw and label a cell", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Chemistry for biology: water and carbon", h: 2 }, { k: "lab", t: "Lab: test how a plant responds to light", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "field", t: "Field trip: survey plants at the coast", h: 5 }, { k: "study", t: "Write up the survey notes", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Discuss a short study on animal behaviour", h: 2 }, { k: "study", t: "Learn key terms with flashcards", h: 1 } ] }
  ],
  hard: [
    "There is a lot of vocabulary, and you must learn exact terms for cells, genes and systems.",
    "Experiments with living things take time and do not always behave, so results can be messy.",
    "Fieldwork can be hot, early or wet, and you write careful notes even when you are tired."
  ],
  enjoy: [
    "You stop to look at insects, plants or birds and wonder what they are doing.",
    "You like drawing or labelling a diagram until you understand it.",
    "You are happy to repeat a measurement many times to be sure."
  ],
  notFor: [
    "You do not like learning long lists of names and terms.",
    "You dislike being outdoors in heat, mud or early mornings, and also dislike lab work."
  ],
  myths: [
    { myth: "Biology is only memorising facts.", truth: "There is a lot to learn, but the real work is designing fair tests and explaining why living things behave as they do." },
    { myth: "Biology is just a route to becoming a doctor.", truth: "Biology graduates work in research, nature protection, teaching, labs and many other areas." }
  ],
  leads: [
    { job: "Biologist", day: "You study a living thing or system, run tests, record careful data and explain what you found to others." },
    { job: "Research assistant", day: "You prepare samples, run experiments for a research team, record every result and help write up the findings." },
    { job: "Science teacher", day: "You plan lessons, run safe demonstrations, mark work and explain ideas many different ways until they click." },
    { job: "Conservation officer", day: "You survey wild places, count plants and animals, check for damage and advise on how to protect the area." }
  ],
  gate: "Most jobs need no licence, but teaching needs a teaching qualification, and some field jobs ask for safety or species training. Check the official rules.",
  ask: [
    "How many field trips are in the first year, and where do they go?",
    "How much of the first year is lab and how much is lecture?",
    "Can I choose between plants, animals, cells or the sea after the first year?",
    "What do graduates do in the first year after the degree?"
  ],
  rubric: [
    { k: "fair", name: "A fair test", lo: "Changes light and soil together.", mid: "Changes only light but forgets to keep the beans the same.", hi: "Changes only the hours of light and keeps everything else the same." },
    { k: "record", name: "Careful records", lo: "Writes no measurements, or only a final guess.", mid: "Records the height once at the end.", hi: "Records the height at set times and in the same way each time." },
    { k: "conclude", name: "Drawing a conclusion", lo: "Says what you hoped to see.", mid: "Says what the results show but not how sure you are.", hi: "Says what the results show and what could make you wrong." }
  ]
};

window.TRY_GUIDE["biotechnology"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Cell biology: DNA and proteins", h: 2 }, { k: "lab", t: "Lab skills: clean and sterile methods", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Chemistry: solutions and reactions", h: 2 }, { k: "lab", t: "Lab: grow yeast in a flask", h: 3 }, { k: "study", t: "Record yeast growth in your notebook", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Bioprocess: from flask to tank", h: 2 }, { k: "seminar", t: "Case study: how a useful product is made", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lab", t: "Lab: check the culture and clean the area", h: 4 }, { k: "study", t: "Write up the week's results", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Debate: who decides what is allowed?", h: 2 }, { k: "study", t: "Read a short article on a new product", h: 1 } ] }
  ],
  hard: [
    "Living cultures need care at set times, so you may go to the lab outside class hours to check them.",
    "Experiments often fail because of tiny contamination, and you must start again without losing heart.",
    "You learn biology, chemistry and some engineering together, so topics change quickly."
  ],
  enjoy: [
    "You like cooking, brewing or baking and wonder what is happening inside the dough.",
    "You are careful with cleanliness and happy to follow strict steps.",
    "You enjoy the idea of making a useful thing from living cells."
  ],
  notFor: [
    "You get upset when an experiment fails and you do not want to repeat it.",
    "You want a job that is always outside or always talking with people."
  ],
  myths: [
    { myth: "Biotechnology is all about changing genes.", truth: "Changing genes is one part. Much of the work is growing cells, scaling up and testing products safely." },
    { myth: "It is the same as biology.", truth: "Biology asks how life works. Biotechnology uses that knowledge to make products, and so it includes engineering ideas." }
  ],
  leads: [
    { job: "Biotechnologist", day: "You grow cells or microbes, change one condition at a time, watch how they respond and record how to make more." },
    { job: "Lab technician", day: "You prepare solutions, set up equipment, run routine tests, keep the lab clean and log every result." },
    { job: "Quality assurance analyst", day: "You check records and samples to prove that each batch is safe and pure, and flag anything that is off." },
    { job: "Research assistant", day: "You prepare samples, run experiments for a research team, record every result and help write up the findings." }
  ],
  gate: "Most jobs need no licence, but work with medicines or food often follows strict safety rules and may need extra training. Check the official rules.",
  ask: [
    "How much of the first year is lab work, and which equipment do students use?",
    "Do students visit or train in real production sites?",
    "How does the course teach safety and ethics about changing living things?",
    "Can I move to biology, biochemistry or medical lab science after the first year?"
  ],
  rubric: [
    { k: "musthave", name: "Must-have items first", lo: "Buys an extra before a must-have.", mid: "Buys most must-haves.", hi: "Buys every must-have first, then looks at what is left." },
    { k: "budget", name: "Using the budget", lo: "Goes over the budget.", mid: "Stays inside the budget but wastes some.", hi: "Stays inside the budget and uses what is left wisely." },
    { k: "records", name: "Why records matter", lo: "Does not mention records.", mid: "Includes the notebook with no reason.", hi: "Explains that records prove what you did and let others repeat it." }
  ]
};

window.TRY_GUIDE["geology"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Physical geology: how Earth works", h: 2 }, { k: "lab", t: "Rock lab: sort rocks by hand", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Minerals: what rocks are made of", h: 2 }, { k: "lab", t: "Identify minerals with a hand lens", h: 3 }, { k: "study", t: "Learn the mineral tests", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Chemistry basics for geology", h: 2 }, { k: "seminar", t: "Read a simple geological map", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "field", t: "Field day: sample and sketch a rock face", h: 6 }, { k: "study", t: "Redraw your field sketch neatly", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Present your field notes to the group", h: 2 }, { k: "study", t: "Revise rock types", h: 1 } ] }
  ],
  hard: [
    "Field days are long and outdoors in heat, wind or dust, and you carry gear over rough ground.",
    "You learn to read maps and draw sketches in three dimensions, which takes practice.",
    "Rocks look similar until you know what to check, so identifying them takes many hours of practice."
  ],
  enjoy: [
    "You pick up stones on a walk and wonder how they formed.",
    "You like maps and finding your way, and drawing what you see.",
    "You enjoy being outdoors even when conditions are not perfect."
  ],
  notFor: [
    "You dislike dust, heat and walking over rough ground.",
    "You want all your work indoors in a comfortable place."
  ],
  myths: [
    { myth: "Geology is just about collecting rocks.", truth: "Rocks are clues. The work is reading them to explain how land formed and what lies underground." },
    { myth: "Geologists only work in oil.", truth: "They also work with water, building sites, hazards such as earthquakes, mining and the environment." }
  ],
  leads: [
    { job: "Geologist", day: "You walk the land, record rock layers, take samples, study them in a lab and draw a map of what is below." },
    { job: "Exploration geologist", day: "You search for useful minerals or resources, map the area, take samples and advise where to dig." },
    { job: "Hydrogeologist", day: "You study how water moves through rock and soil, measure wells and advise on safe supplies of water." },
    { job: "Geotechnical technician", day: "You test soil and rock on building sites, record the results and help engineers decide if the ground is safe." }
  ],
  gate: "Some jobs, especially on sites, need safety training or professional registration. Many do not. Ask what graduates need and check the official rules.",
  ask: [
    "How many field days are in the first year, and where do they take place?",
    "What physical demands should students expect on field work, and are there other options?",
    "Which industries do graduates move into after this degree?",
    "Can I add engineering or environmental science modules?"
  ],
  rubric: [
    { k: "clues", name: "Using the key clues", lo: "Relies on the colour or weight, which tell little.", mid: "Uses the texture clue only.", hi: "Uses texture, fossil and layers together." },
    { k: "link", name: "Linking clue to rock type", lo: "Names a rock type without a clue.", mid: "Gives a clue but not how it fits the rock type.", hi: "Explains how each clue points to sedimentary rock." },
    { k: "rule", name: "Ruling other types out", lo: "Does not think of other rock types.", mid: "Names another type but does not rule it out.", hi: "Explains why igneous and metal ore do not fit the clues." }
  ]
};

window.TRY_GUIDE["biochemistry"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "General chemistry: atoms and bonds", h: 2 }, { k: "lab", t: "Lab skills: make a buffer solution", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Cell biology: what a mitochondrion does", h: 2 }, { k: "seminar", t: "Problem class: chemistry sums", h: 2 }, { k: "study", t: "Practise drawing molecules", h: 3 } ] },
    { d: "Wed", blocks: [ { k: "lab", t: "Lab: test how an enzyme reacts", h: 4 }, { k: "lecture", t: "Introduction to proteins", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "How food turns into energy in cells", h: 2 }, { k: "seminar", t: "Explain a pathway on a whiteboard", h: 2 }, { k: "study", t: "Write the enzyme lab report", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Read a short research article together", h: 2 }, { k: "study", t: "Revise the molecule shapes", h: 1 } ] }
  ],
  hard: [
    "You must hold chemistry and biology in your head together, and some topics need both at once.",
    "Pathways have many steps with long names, and you must learn the order and why each step happens.",
    "Experiments with enzymes are sensitive, so a small change in temperature or timing can spoil a result."
  ],
  enjoy: [
    "You like asking what is happening inside the body when you run, eat or sleep.",
    "You like both your chemistry and biology lessons, and see how they link.",
    "You are happy to draw a diagram many times until it makes sense."
  ],
  notFor: [
    "You like biology but dislike chemistry, or the other way round.",
    "You dislike learning step-by-step processes with long names."
  ],
  myths: [
    { myth: "Biochemistry is just biology with a hard name.", truth: "It is chemistry applied to life. You think about atoms, bonds and reactions inside cells." },
    { myth: "It only leads to a job in a lab.", truth: "Graduates also work in food, health, testing, teaching and further study." }
  ],
  leads: [
    { job: "Biochemist", day: "You study the molecules inside cells, run tests on samples, record the data and work out how the cell uses them." },
    { job: "Clinical lab scientist", day: "You test blood and other samples, check the results for accuracy and send them to doctors to help with care." },
    { job: "Food scientist", day: "You test how food changes when you cook, store or add ingredients, and work out how to make it safe and tasty." },
    { job: "Research assistant", day: "You prepare samples, run experiments for a research team, record every result and help write up the findings." }
  ],
  gate: "Clinical lab work often needs a licence or registration from a health authority. Many other jobs do not. Check the official regulator early.",
  ask: [
    "How is the chemistry and the biology balanced in the first year?",
    "How much time is in the lab each week, and who supervises it?",
    "Can students move to medical lab science, biotechnology or nutrition?",
    "What do graduates do in the first year after the degree?"
  ],
  rubric: [
    { k: "repeat", name: "Repeated results", lo: "Picks evidence from a single test.", mid: "Picks repeated tests but at one temperature.", hi: "Picks the evidence that repeated each temperature." },
    { k: "fair", name: "A fair test", lo: "Picks a claim with no sign of control.", mid: "Picks a claim that changed two things.", hi: "Picks the evidence that changed only temperature." },
    { k: "measured", name: "Measured, not felt", lo: "Picks feelings or opinions.", mid: "Picks a measurement but with no pattern.", hi: "Picks measurements across several temperatures that show a pattern." }
  ]
};

window.TRY_GUIDE["microbiology"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Cell biology: how a bacterial cell is built", h: 2 }, { k: "lab", t: "Lab skills: clean technique and gloves", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Chemistry: pH and acids", h: 2 }, { k: "lab", t: "Lab: streak a dish and label it", h: 3 }, { k: "study", t: "Draw the shapes of bacteria", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lab", t: "Microscope lab: stain and look at a slide", h: 4 }, { k: "lecture", t: "Introduction to bacteria", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lab", t: "Lab: read your dishes and count colonies", h: 3 }, { k: "seminar", t: "Why safe disposal matters", h: 1 }, { k: "study", t: "Write the practical report", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Case study: a food safety problem", h: 2 }, { k: "study", t: "Review the week's staining steps", h: 1 } ] }
  ],
  hard: [
    "Microbes grow on their own timetable, so you may have to return to the lab at odd times to check a dish.",
    "Clean technique must be perfect every time, because one touch can spoil a whole experiment.",
    "You cannot see most of what you study, so you learn to trust stains, tests and careful notes."
  ],
  enjoy: [
    "You are curious about what is on your phone, a sponge or a door handle.",
    "You like following exact steps and are happy to wash your hands often.",
    "You like to find out why one thing went wrong and the other did not."
  ],
  notFor: [
    "You are very uncomfortable with germs, mould or smells, and that does not ease when you learn more.",
    "You find it hard to follow strict hygiene rules every time."
  ],
  myths: [
    { myth: "Microbes are all bad.", truth: "Most are harmless and many are useful. They help make yoghurt, bread and medicines, and keep our gut working." },
    { myth: "Microbiology is only about disease.", truth: "It also covers food, water, soil, industry and the environment." }
  ],
  leads: [
    { job: "Microbiologist", day: "You grow microbes in dishes, identify them with stains and tests, record what you see and report what they could do." },
    { job: "Food safety officer", day: "You visit kitchens and factories, take swabs and samples, check the records and tell staff how to stay safe." },
    { job: "Lab technician", day: "You prepare dishes and solutions, run routine tests, keep the lab clean and log every result." },
    { job: "Research assistant", day: "You prepare samples, run experiments for a research team, record every result and help write up the findings." }
  ],
  gate: "Some lab and food safety roles need training or a licence from an authority. Others do not. Ask what graduates need and check the official rules.",
  ask: [
    "How much of the first year is practical lab time, and how are the labs kept safe?",
    "Do students work with real food, water or clinical samples, and when?",
    "Can I move to biotechnology or medical lab science after the first year?",
    "What do graduates do in the first year after the degree?"
  ],
  rubric: [
    { k: "together", name: "Clues together", lo: "Decides from one clue.", mid: "Joins two clues.", hi: "Joins shape, stain and colony look into one answer." },
    { k: "ruleout", name: "Ruling others out", lo: "Does not think of other options.", mid: "Names another option but does not test it.", hi: "Explains why a virus or fungus does not fit the clues." },
    { k: "careful", name: "Careful wording", lo: "Says it is definitely this one.", mid: "Says it is likely but not why.", hi: "Says it is most likely this group, and what test would confirm it." }
  ]
};

window.TRY_GUIDE["marine-biology"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Biology: how fish breathe and swim", h: 2 }, { k: "lab", t: "Lab: look at plankton under a microscope", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Ocean science: tides and currents", h: 2 }, { k: "seminar", t: "Chemistry of salt water in small groups", h: 2 }, { k: "study", t: "Make notes on ocean layers", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Introduction to marine ecology", h: 2 }, { k: "workshop", t: "Practise a snorkel or dive safety drill", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "field", t: "Boat or shore survey: count sea life", h: 6 }, { k: "study", t: "Enter the survey counts on a computer", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Plan a fair way to count fish", h: 2 }, { k: "study", t: "Read a short study on coral reefs", h: 1 } ] }
  ],
  hard: [
    "Fieldwork depends on weather and tides, so plans change and days are long, hot and tiring.",
    "You need to be a confident swimmer and learn water safety, and some tasks need diving training.",
    "Much of the work is counting and entering data, which is slow and careful, not just watching animals."
  ],
  enjoy: [
    "You are happy in or near the sea and feel at ease in the water.",
    "You like counting or recording things in a neat way until the pattern shows.",
    "You care about animals and places, and read about them without being asked."
  ],
  notFor: [
    "You are afraid of deep water and do not want to build confidence in it.",
    "You imagine daily dives with dolphins and do not want to spend hours on data and reports."
  ],
  myths: [
    { myth: "Marine biologists spend all day swimming with dolphins.", truth: "Most days involve samples, counting, data entry and writing. Days in the water are special and need careful planning." },
    { myth: "You can only study marine biology if you live by the sea.", truth: "Many degrees run coastal trips and labs. Look at how often students actually reach the sea." }
  ],
  leads: [
    { job: "Marine biologist", day: "You survey sea life on trips, count and measure animals, study samples back on land and write up what the data shows." },
    { job: "Conservation officer", day: "You check protected areas, record damage and wildlife, talk to visitors and advise on how to protect the area." },
    { job: "Aquarium scientist", day: "You care for the animals in a large tank, check the water, record their health and teach visitors about them." },
    { job: "Fisheries technician", day: "You measure and count the fish that boats bring in, record the data and help managers decide how many can be caught." }
  ],
  gate: "Diving or boat work often needs extra safety certificates, and some jobs need a master's degree. Ask the university and check the official rules.",
  ask: [
    "How many days a year do first-years actually spend at sea or on the shore?",
    "Do students need to swim or dive, and is there training included?",
    "Which research projects or partners offer placements?",
    "What do graduates do, since jobs for marine biologists can be hard to find?"
  ],
  rubric: [
    { k: "odd", name: "Spotting the odd one", lo: "Says all dives were the same.", mid: "Notices dive four is different.", hi: "Notices dive four is far lower than the steady others." },
    { k: "cause", name: "Asking why", lo: "Ignores the low count.", mid: "Guesses a cause with no link to the data.", hi: "Names things to check such as weather, place or time of day." },
    { k: "plan", name: "Planning the next survey", lo: "Suggests nothing new.", mid: "Suggests another dive.", hi: "Suggests keeping place, time and method the same, and recording conditions." }
  ]
};
