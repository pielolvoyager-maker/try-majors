// Tryversity depth pass: guides for the environment faculty (plain data)
window.TRY_GUIDE = window.TRY_GUIDE || {};

window.TRY_GUIDE["agriculture"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Plant science: roots, stems, leaves", h: 2 }, { k: "lab", t: "Soil lab: testing soil samples", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Intro to agriculture: farm types", h: 2 }, { k: "lecture", t: "Biology and chemistry for farming", h: 2 }, { k: "study", t: "Learn the plant growth stages", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "field", t: "University farm: sow and check seedlings", h: 6 } ] },
    { d: "Thu", blocks: [ { k: "lab", t: "Plant science lab: look at roots", h: 3 }, { k: "seminar", t: "Why rotate crops? Group talk", h: 1 }, { k: "study", t: "Write up soil results", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "Weather and farming", h: 2 }, { k: "study", t: "Read about one crop", h: 1 } ] }
  ],
  hard: [
    "Field days are outdoors for hours, in heat, dust and early starts.",
    "Biology and chemistry come back in almost every subject, so weak basics show up fast.",
    "Plants grow on their own schedule, so you may wait weeks to learn if your plan worked."
  ],
  enjoy: [
    "You like watching something you planted slowly change.",
    "You are happy getting your hands dirty and then writing down what you saw.",
    "You wonder why one patch of ground grows better than the next."
  ],
  notFor: [
    "You want to be indoors at a desk every day, and outdoor work in the sun tires you quickly.",
    "You dislike waiting for results and want to see the answer the same day."
  ],
  myths: [
    { myth: "Agriculture is just farming with a shovel.", truth: "A lot of it is data: soil tests, weather records, sensors and costs. The shovel is only one tool." },
    { myth: "You need a family farm to study it.", truth: "Most students start with no farm. Curiosity about plants, soil and food is enough to begin." }
  ],
  leads: [
    { job: "Agronomist", day: "You walk the fields, test the soil and tell farmers what to plant and when." },
    { job: "Farm manager", day: "You plan the week for the workers, order supplies, watch costs and fix whatever breaks." },
    { job: "Crop adviser", day: "You visit farms, look at struggling plants and suggest a simple fix to the farmer." },
    { job: "Agricultural technician", day: "You take samples, run tests, check equipment and write down the readings." }
  ],
  gate: "Some jobs, such as advising on crop chemicals, may need extra training or registration. Ask a university which paths exist and check the official regulator.",
  ask: [
    "How many hours a week do first-year students spend on a real farm or field site?",
    "What can I do if I am weak in chemistry before I start?",
    "Which crops and growing systems do students work with here?",
    "Do students get a placement with a working farm, and who arranges it?"
  ],
  rubric: [
    { k: "limits", name: "Uses the plant's limits", lo: "Picks amounts at random and ignores how much water tomatoes can take.", mid: "Stays near a sensible amount but forgets the rest days.", hi: "Chooses a water amount and rest days that both fit what roots need." },
    { k: "balance", name: "Balance, not extremes", lo: "Picks the biggest or smallest value because it feels safe.", mid: "Sees that too much and too little both cause harm.", hi: "Explains why a middle setting works and what goes wrong at each end." },
    { k: "check", name: "Checks the plan", lo: "Stops after one try and does not read the feedback.", mid: "Reads the feedback and changes one setting.", hi: "Tests, reads the result, adjusts both settings and can say why." }
  ]
};

window.TRY_GUIDE["food-science"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Food chemistry: sugars and proteins", h: 2 }, { k: "lab", t: "Lab: what happens when you heat sugar", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Microbiology: germs and food", h: 2 }, { k: "lecture", t: "Nutrition basics: vitamins", h: 2 }, { k: "study", t: "Learn the lab safety rules", h: 1 } ] },
    { d: "Wed", blocks: [ { k: "lab", t: "Microbiology lab: grow microbes safely", h: 4 }, { k: "study", t: "Draw and label what grew", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Maths for food scientists", h: 2 }, { k: "workshop", t: "Pilot kitchen: bake and measure", h: 3 }, { k: "study", t: "Write your lab report", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Reading food labels together", h: 2 }, { k: "study", t: "Revise the week's chemistry", h: 1 } ] }
  ],
  hard: [
    "Chemistry sits under almost everything, and you must learn it in real detail.",
    "Lab reports need exact notes. A missing detail can ruin the whole report.",
    "Microbiology needs very clean, careful habits, every single time."
  ],
  enjoy: [
    "You ask why bread rises or why milk goes sour.",
    "You like following a method step by step and then noticing what changed.",
    "You read the back of a packet just to see what is inside."
  ],
  notFor: [
    "You dislike chemistry or lab work and would not choose it even if it led to something you like.",
    "Strict hygiene rules and writing everything down feel like a burden to you."
  ],
  myths: [
    { myth: "Food science is just cooking.", truth: "Cooking is a small part. You study what food is made of, how germs grow in it and how to measure quality." },
    { myth: "You only work for big factories.", truth: "Food scientists also work in labs, checking bodies, small producers and product teams." }
  ],
  leads: [
    { job: "Food technologist", day: "You adjust a recipe in a test kitchen, taste it, measure it and write down what changed." },
    { job: "Quality controller", day: "You take samples from the production line, test them and decide if the batch passes." },
    { job: "Product developer", day: "You turn an idea for a new snack into a recipe, then test it on small groups of tasters." },
    { job: "Food safety officer", day: "You inspect kitchens and factories, check records and make sure food is handled safely." }
  ],
  gate: "Jobs in food safety and inspection can need extra training or approval from a food authority. Check the official regulator early.",
  ask: [
    "How much of the first year is lab time compared with lectures?",
    "Do students work in a pilot kitchen or a food processing area?",
    "How does the course help students who find chemistry difficult?",
    "Which food companies or labs host student placements, and when do they start?"
  ],
  rubric: [
    { k: "fair", name: "A fair test", lo: "Changes two or three things at once, so the result means nothing.", mid: "Changes one thing but forgets to keep one other thing the same.", hi: "Changes only the temperature and keeps every other thing fixed." },
    { k: "measure", name: "A clear measurement", lo: "Measures something vague, like how the bread looks.", mid: "Measures something real but not very precisely.", hi: "Picks a measure anyone could repeat, like days until the bread feels hard." },
    { k: "reason", name: "Explains the choice", lo: "Gives no reason for what is changed or kept.", mid: "Gives a reason for some choices.", hi: "Says why each item is changed, measured or kept the same." }
  ]
};

window.TRY_GUIDE["environmental-science"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Ecology: living things and habitats", h: 2 }, { k: "lab", t: "Chemistry lab: testing pH", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Earth systems: air, water, rock", h: 2 }, { k: "lecture", t: "Chemistry for environmental science", h: 2 }, { k: "study", t: "Learn the parts of an ecosystem", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "field", t: "Field trip: sample water and soil", h: 6 } ] },
    { d: "Thu", blocks: [ { k: "lab", t: "Lab: test the samples you collected", h: 3 }, { k: "seminar", t: "Who is harmed by pollution? Discussion", h: 1 }, { k: "study", t: "Make a chart of your results", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "workshop", t: "Mapping: show data on a simple map", h: 2 }, { k: "study", t: "Read one short science article", h: 1 } ] }
  ],
  hard: [
    "You need chemistry, biology and maths together, not one at a time.",
    "Field work means long days outdoors, carrying equipment, whatever the weather.",
    "Results are often messy, and you must say honestly what you can and cannot prove."
  ],
  enjoy: [
    "You notice litter, dry streams or changed beaches and want to know why.",
    "You like being outdoors but also like testing things in a lab.",
    "You would rather measure a problem than only complain about it."
  ],
  notFor: [
    "You want clear right answers every time, and uncertain data makes you uncomfortable.",
    "You dislike outdoor work and carrying equipment to remote places."
  ],
  myths: [
    { myth: "Environmental science is just recycling and caring about nature.", truth: "Caring helps, but the work is measuring air, water and soil and showing evidence of what is happening." },
    { myth: "You will spend your career protesting.", truth: "Most graduates test samples, write reports and advise organisations. It is mostly science and clear writing." }
  ],
  leads: [
    { job: "Environmental scientist", day: "You collect samples, test them, study the results and write a report with clear advice." },
    { job: "Conservation officer", day: "You check a protected area, record the wildlife and talk to visitors about caring for it." },
    { job: "Water quality analyst", day: "You test water from rivers, wells and taps, then flag anything that looks unsafe." },
    { job: "Sustainability officer", day: "You help an organisation use less energy and water and make less waste, and you track the progress." }
  ],
  gate: "Some roles, such as signing off environmental assessments, may need professional registration or a master's. Ask what is common and check the official body.",
  ask: [
    "How many field trips do first-year students take, and where do they go?",
    "Which labs and equipment do students get to use themselves?",
    "How much maths and statistics is in the first year?",
    "Do students get to work on real data from local projects?"
  ],
  rubric: [
    { k: "pattern", name: "Finds the pattern", lo: "Reads one point on the chart and ignores the others.", mid: "Sees that something changes but not where.", hi: "Spots exactly where the line drops and says what changes there." },
    { k: "evidence", name: "Uses the evidence", lo: "States an answer with no link to the numbers.", mid: "Mentions the numbers but does not compare them.", hi: "Compares points along the river and uses the gap as proof." },
    { k: "action", name: "Suggests a next step", lo: "Stops at the data and suggests nothing.", mid: "Suggests something general, like cleaning the river.", hi: "Suggests a specific next step, like sampling near the drop to find the source." }
  ]
};

window.TRY_GUIDE["veterinary-medicine"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Animal anatomy: skeletons and muscles", h: 2 }, { k: "lab", t: "Anatomy lab: compare animal bones", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Physiology: how animals work", h: 2 }, { k: "lecture", t: "Animal behaviour: reading body language", h: 2 }, { k: "study", t: "Memorise the names of the bones", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "workshop", t: "Handling animals safely, with a trainer", h: 3 }, { k: "lab", t: "Check a model's heartbeat and breathing", h: 2 }, { k: "study", t: "Write up your handling notes", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Chemistry for veterinary students", h: 2 }, { k: "field", t: "Visit a farm and watch the animals", h: 4 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "How to talk with animal owners", h: 2 }, { k: "study", t: "Quiz yourself on body systems", h: 2 } ] }
  ],
  hard: [
    "There is a huge amount of anatomy to learn, and it changes from species to species.",
    "You learn on animals that cannot tell you where it hurts, so you read small signs.",
    "Some days are sad. Animals get ill, and owners are upset or worried about costs."
  ],
  enjoy: [
    "You stay patient and gentle with animals that are scared or in a bad mood.",
    "You like both science and caring, not only one of them.",
    "You can stay calm when a person near you is upset."
  ],
  notFor: [
    "You cannot imagine being around an animal in pain or watching a hard decision for a pet.",
    "You want a shorter degree and a quick start to work."
  ],
  myths: [
    { myth: "Vets just play with cute animals all day.", truth: "Much of the day is checks, tests, records and talking to worried owners. Some work is tiring or sad." },
    { myth: "A vet only treats cats and dogs.", truth: "Vets also work with farm animals, horses, wildlife, public health and research." }
  ],
  leads: [
    { job: "Veterinarian", day: "You examine animals in a clinic, decide what is wrong, treat them and talk with their owners." },
    { job: "Farm vet", day: "You drive to farms, check herds, treat sick animals and advise farmers on prevention." },
    { job: "Wildlife vet", day: "You care for injured wild animals, help with rescue work and take health samples from the wild." },
    { job: "Animal researcher", day: "You run careful studies on animal health, collect data and write up what you find." }
  ],
  gate: "To treat animals as a vet you usually need a licence from a veterinary regulator. Check the official rules early, because they differ between places.",
  ask: [
    "When do students first handle live animals, and which animals?",
    "Which teaching clinics and farms do students train in?",
    "How is the degree split between science years and clinical years?",
    "What support exists for students who find the amount of learning heavy?"
  ],
  rubric: [
    { k: "clues", name: "Picks the key clues", lo: "Treats every clue as equally important, even the shiny coat.", mid: "Spots some of the useful clues but misses one.", hi: "Picks the stomach, the quiet mood and the bin story, and sets aside the rest." },
    { k: "link", name: "Joins clues together", lo: "Decides from one clue alone.", mid: "Joins two clues but leaves a third unused.", hi: "Joins all three clues into one clear explanation." },
    { k: "plan", name: "Safe next step", lo: "Picks something unrelated to the problem.", mid: "Picks a reasonable step but gives no advice to the owner.", hi: "Picks a vet check and rest and says what the owner should do." }
  ]
};

window.TRY_GUIDE["animal-science"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Animal biology: how digestion works", h: 2 }, { k: "lab", t: "Lab: look at feed under a microscope", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Nutrition: protein and energy for animals", h: 2 }, { k: "lecture", t: "Intro to animal science: common animals", h: 2 }, { k: "study", t: "Learn what chickens and goats need", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "field", t: "University farm: feed and weigh animals", h: 6 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Chemistry for animal science", h: 2 }, { k: "workshop", t: "Mix a simple feed and check it", h: 3 }, { k: "study", t: "Fill in the weight record sheet", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "What does good animal welfare mean?", h: 2 }, { k: "study", t: "Read one farm record example", h: 1 } ] }
  ],
  hard: [
    "Farm mornings start early and animals need care even on bad days.",
    "Feed planning needs steady maths, with exact amounts and balanced mixes.",
    "You learn to be calm when animals are sick, and sometimes it cannot be fixed."
  ],
  enjoy: [
    "You notice how animals behave and which one is acting differently.",
    "You like tidy records and checking that numbers add up.",
    "You are happy doing the same careful job daily, because animals depend on it."
  ],
  notFor: [
    "You want to treat sick animals as a vet would, since this course is more about feed, housing and breeding.",
    "Early starts and animal smells would make you unhappy every day."
  ],
  myths: [
    { myth: "Animal science is the same as being a vet.", truth: "Vets treat illness. Animal scientists plan feed, housing, breeding and records to keep whole groups healthy." },
    { myth: "You just feed animals.", truth: "You work out exactly what each group needs, track weight and growth and spot problems early from the numbers." }
  ],
  leads: [
    { job: "Livestock manager", day: "You run the daily work on a farm, check the animals, manage staff and keep records." },
    { job: "Animal nutritionist", day: "You work out the right feed mix for a group of animals and change it as they grow." },
    { job: "Farm technician", day: "You feed animals, clean housing, weigh them and write down anything unusual." },
    { job: "Breeding assistant", day: "You keep breeding records, check animals' health and help plan which animals to pair." }
  ],
  gate: "Most roles do not need a licence, but some work with medicine or animal movement may need approval. Check the official regulator for your country.",
  ask: [
    "How much time do first-year students spend on a working farm or centre?",
    "Which animals do students work with, and are they in the same place as lectures?",
    "How much maths is in the feed planning subjects?",
    "Can students move toward veterinary study later, and how?"
  ],
  rubric: [
    { k: "needs", name: "Needs before wants", lo: "Spends points on looks first and runs out of money for the animals.", mid: "Covers some essentials but also picks something unnecessary.", hi: "Covers every essential first and leaves the extras if points are left." },
    { k: "budget", name: "Stays inside the budget", lo: "Goes over the points or leaves many unused.", mid: "Stays inside but spends points on the wrong things.", hi: "Uses the points well, with all essentials covered and no overspend." },
    { k: "why", name: "Explains each choice", lo: "Gives no reason for what was picked.", mid: "Gives reasons for the big choices only.", hi: "Links each choice to the animals' health, food, water or comfort." }
  ]
};

window.TRY_GUIDE["horticulture"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Plant biology: what a leaf does", h: 2 }, { k: "workshop", t: "Seed trays: sow and label seedlings", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Soil and nutrients: why add compost", h: 2 }, { k: "lab", t: "Soil lab: test how well soil drains", h: 3 }, { k: "study", t: "Name ten common garden plants", h: 1 } ] },
    { d: "Wed", blocks: [ { k: "field", t: "Nursery: water, prune and repot plants", h: 5 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Intro to horticulture: growing needs", h: 2 }, { k: "studio", t: "Draw a simple garden layout", h: 3 }, { k: "study", t: "Keep your seedling growth diary", h: 1 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Spot the pest: look at leaf photos", h: 2 }, { k: "study", t: "Revise plant parts", h: 1 } ] }
  ],
  hard: [
    "You must learn many plant names and what each one needs.",
    "Plants can fail even when you did everything right, so patience matters.",
    "Nursery and greenhouse work is warm, damp and physical."
  ],
  enjoy: [
    "You like caring for a pot plant or garden at home and notice when it looks unwell.",
    "You enjoy both growing and designing how a space looks.",
    "You are patient with slow, small progress."
  ],
  notFor: [
    "You want fast results, and waiting weeks for a seed to grow would bore you.",
    "You dislike physical work in heat, soil and water."
  ],
  myths: [
    { myth: "Horticulture is just gardening.", truth: "It includes greenhouses, food crops, plant health, design and how to grow with less water and fewer chemicals." },
    { myth: "There is no science in it.", truth: "You study plant biology, soil chemistry and disease. Good growers rely on tests and records, not only a green thumb." }
  ],
  leads: [
    { job: "Horticulturist", day: "You check plants, test soil, solve growing problems and plan what to grow next." },
    { job: "Greenhouse manager", day: "You control heat, light and water, lead the workers and make sure plants are ready to sell." },
    { job: "Garden designer", day: "You meet a client, sketch a garden, choose plants that suit the place and plan how to build it." },
    { job: "Plant technician", day: "You water, feed, prune and pot plants and record how they are doing." }
  ],
  gate: "Most horticulture jobs have no strict licence. Some, such as using certain pest chemicals, may need approval. Check the official regulator.",
  ask: [
    "Does the university have its own nursery or greenhouse, and how often do first-years use it?",
    "How much of the course is growing and how much is design?",
    "How do students learn to grow well in a hot, dry climate?",
    "What do graduates usually do in their first job?"
  ],
  rubric: [
    { k: "clues", name: "Chooses key clues", lo: "Uses the soft leaves or the bright window and ignores the pot and the soil.", mid: "Spots one or two key clues.", hi: "Uses the drainage, the daily watering and the wet soil together." },
    { k: "reject", name: "Rules out the others", lo: "Does not think about the other causes.", mid: "Rules out one other cause.", hi: "Says why light and age do not fit the facts." },
    { k: "fix", name: "Gives a useful fix", lo: "Names the cause but gives no way to help the plant.", mid: "Suggests watering less.", hi: "Suggests a pot with drainage, drier soil and a clear watering routine." }
  ]
};

window.TRY_GUIDE["water-resources"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Hydrology: rain, rivers and runoff", h: 2 }, { k: "lecture", t: "Maths: volumes and flow", h: 2 }, { k: "study", t: "Practise litre and cubic metre sums", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lab", t: "Chemistry lab: test what is in water", h: 3 }, { k: "lecture", t: "Chemistry for water scientists", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "field", t: "Site visit: pumps, pipes and a reservoir", h: 5 }, { k: "study", t: "Write field notes with a sketch", h: 1 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Maths: graphs and averages", h: 2 }, { k: "workshop", t: "Build a small flow channel", h: 3 }, { k: "study", t: "Work out the flow in your model", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Who gets water first? Class debate", h: 2 }, { k: "study", t: "Read a short case about a dry town", h: 1 } ] }
  ],
  hard: [
    "Maths comes up in nearly every subject, from volumes to flow rates.",
    "Water problems have many people involved, so there is rarely a perfect answer.",
    "Site visits can mean heat, noise and walking around large machines."
  ],
  enjoy: [
    "You like working out how much of something there is and where it goes.",
    "You are curious about what happens to water after the tap.",
    "You like problems with limits, where you must share something fairly."
  ],
  notFor: [
    "You dislike maths and graphs, and would not enjoy them even in a subject you like.",
    "You want clear rules with one right answer, and trade-offs frustrate you."
  ],
  myths: [
    { myth: "Water engineering is only about plumbing.", truth: "It covers rainfall, rivers, wells, storage and cleaning. Pipes are one part of a bigger system." },
    { myth: "A desert country has no work in water.", truth: "Where water is short, careful planning and saving matter even more, so there is plenty to study." }
  ],
  leads: [
    { job: "Water resource engineer", day: "You design pipes, tanks or channels and check by calculation that they carry enough water." },
    { job: "Hydrologist", day: "You study rain, rivers and groundwater, read measuring equipment and predict how much water there will be." },
    { job: "Irrigation specialist", day: "You help farms water their crops with the least waste, checking pipes, timers and soil." },
    { job: "Water quality officer", day: "You take water samples, test them and report if anything is unsafe to drink or use." }
  ],
  gate: "Engineering roles can need professional registration, which may involve supervised work years and an exam. Check the official engineering regulator early.",
  ask: [
    "Is this degree taught as science or as engineering, and does that change the job paths?",
    "How much calculation and modelling is in the first year?",
    "Do students visit real treatment plants, reservoirs or farms?",
    "What registration steps do graduates usually take after the degree?"
  ],
  rubric: [
    { k: "limits", name: "Respects the limits", lo: "Sets use above what the reservoir can give.", mid: "Stays under the limit for one group but not the other.", hi: "Keeps both homes and farms inside safe limits." },
    { k: "share", name: "Shares fairly", lo: "Gives almost all the water to one group.", mid: "Shares water, but one group gets too little.", hi: "Covers homes first, then farms, and keeps a reserve." },
    { k: "reasons", name: "Explains the trade-off", lo: "Gives numbers with no reason.", mid: "Gives a reason for one setting.", hi: "Explains what is given up when one group gets more." }
  ]
};

window.TRY_GUIDE["renewable-energy"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Physics of energy: heat and light", h: 2 }, { k: "lecture", t: "Maths: power and energy sums", h: 2 }, { k: "study", t: "Practise watt and kilowatt hour sums", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Intro to renewable energy: main types", h: 2 }, { k: "lab", t: "Lab: measure a small solar panel", h: 3 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Chemistry for batteries", h: 2 }, { k: "workshop", t: "Wire a simple circuit", h: 3 }, { k: "study", t: "Write up your circuit readings", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lab", t: "Lab: tilt a panel, record the power", h: 3 }, { k: "project", t: "Group task: size a small system", h: 3 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Does the wind blow when we need it?", h: 2 }, { k: "study", t: "Read about one real solar site", h: 1 } ] }
  ],
  hard: [
    "Physics and maths are in every subject, and you must be comfortable with formulas.",
    "Sun and wind change all the time, so you learn to work with data that moves.",
    "Practical wiring needs safe habits, and shortcuts are not allowed."
  ],
  enjoy: [
    "You like working out how a machine or circuit does its job.",
    "You enjoy a small experiment where you change one thing and read the number.",
    "You like the idea that a useful system can come from an ordinary resource like sunlight."
  ],
  notFor: [
    "You do not enjoy physics or maths and would find formulas a daily struggle.",
    "You want a job with no outdoor sites, rooftops or hot weather."
  ],
  myths: [
    { myth: "Renewable energy is only about solar panels.", truth: "It also covers wind, water, storage, power grids and using less energy. Solar is one part." },
    { myth: "You just install equipment.", truth: "Installing is one job. Others involve calculating, planning, reading data and improving systems." }
  ],
  leads: [
    { job: "Renewable energy engineer", day: "You design solar or wind systems, run calculations and check that the plan works on paper first." },
    { job: "Solar installer", day: "You fit panels on roofs, wire them safely and test that they send power correctly." },
    { job: "Energy analyst", day: "You study energy data, find patterns and tell a company where it can save power." },
    { job: "Energy efficiency adviser", day: "You visit buildings, find where energy is wasted and suggest simple fixes." }
  ],
  gate: "Electrical and engineering work can need a licence or professional registration, with supervised work years. Check the official regulators early.",
  ask: [
    "How much physics and maths do students need in the first year, and is there support?",
    "Which equipment can students use: solar panels, small turbines, batteries?",
    "Is the course closer to engineering or to science and policy?",
    "Do students do projects with real energy companies or sites?"
  ],
  rubric: [
    { k: "test", name: "Tests with easy numbers", lo: "Looks at the code and guesses without running it.", mid: "Tries one number but does not compare it with the expected answer.", hi: "Checks the result by hand and sees it does not match." },
    { k: "find", name: "Finds the exact line", lo: "Says the whole program is wrong.", mid: "Narrows it to a few lines.", hi: "Points to the one line and says what it does wrong." },
    { k: "fix", name: "Fixes and checks", lo: "Changes lines at random.", mid: "Fixes the line but does not test again.", hi: "Fixes it and tests that the total is now what you expect." }
  ]
};

window.TRY_GUIDE["aquaculture"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Fish biology: gills, fins and growth", h: 2 }, { k: "lab", t: "Lab: look at fish anatomy", h: 3 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Water chemistry: oxygen and pH", h: 2 }, { k: "lab", t: "Test water from the practice tanks", h: 3 }, { k: "study", t: "Learn how oxygen gets into water", h: 1 } ] },
    { d: "Wed", blocks: [ { k: "field", t: "Fish farm visit: feed and check tanks", h: 6 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Intro to aquaculture: types of farms", h: 2 }, { k: "workshop", t: "Set up a small tank and record it", h: 3 }, { k: "study", t: "Fill in your tank record sheet", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "How do fishing rules protect wild fish?", h: 2 }, { k: "study", t: "Read about one farmed species", h: 1 } ] }
  ],
  hard: [
    "Fish cannot tell you they are unwell, so you read water tests and tiny changes in behaviour.",
    "Tanks need checking even at odd hours, because oxygen can drop fast.",
    "You need chemistry and biology together, and both go into detail."
  ],
  enjoy: [
    "You like watching animals for a long time and noticing small changes.",
    "You enjoy being careful with measuring and routine checks.",
    "You are curious about how seafood gets to a plate, and what it costs the sea."
  ],
  notFor: [
    "You dislike wet, smelly and early-morning work around water and fish.",
    "You want a desk job, and daily practical routine would tire you."
  ],
  myths: [
    { myth: "Fish farming is bad for the sea.", truth: "Done badly it can be. Done well, it cuts pressure on wild fish. You learn how to tell the two apart." },
    { myth: "Fish are easy because they live in water.", truth: "Water quality is the whole job. Small changes in oxygen or cleanliness can harm a whole tank." }
  ],
  leads: [
    { job: "Aquaculture technician", day: "You feed fish, test the water, clean tanks and write down growth and health notes." },
    { job: "Fish farm manager", day: "You plan feeding and staff, watch the costs and make sure the farm stays healthy and clean." },
    { job: "Fisheries officer", day: "You check catches, count fish, explain fishing rules and report on how healthy the stocks are." },
    { job: "Marine researcher", day: "You collect samples or data from the sea or tanks and study how sea life behaves and grows." }
  ],
  gate: "Most farm jobs have no licence, but some roles with fisheries rules, diving or boats need extra training or approval. Check the official regulator.",
  ask: [
    "Does the university have its own tanks or a partner fish farm for students?",
    "What species do students work with, and are they suited to local waters?",
    "Is there boat or diving training, and is it part of the degree?",
    "How do graduates find work in fisheries or in farming?"
  ],
  rubric: [
    { k: "fair", name: "A fair test", lo: "Changes feed and tank size together.", mid: "Changes feed only but forgets to keep the fish the same.", hi: "Changes only the feed amount and keeps the tank, temperature and fish the same." },
    { k: "measure", name: "Useful measurement", lo: "Measures how the fish look.", mid: "Measures growth but at an unclear time.", hi: "Measures weight gained after a fixed number of weeks." },
    { k: "trust", name: "Trusting the result", lo: "Says the result is true after one tank.", mid: "Mentions that more tanks would help.", hi: "Says to repeat the test so one odd tank does not mislead you." }
  ]
};

window.TRY_GUIDE["climate-science"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Atmospheric science: layers and weather", h: 2 }, { k: "lecture", t: "Maths: reading graphs and trends", h: 2 }, { k: "study", t: "Practise drawing trend lines", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Physics: how heat moves", h: 2 }, { k: "lab", t: "Lab: measure heat with a lamp and a tray", h: 3 } ] },
    { d: "Wed", blocks: [ { k: "workshop", t: "Computer lab: plot temperature records", h: 3 }, { k: "lecture", t: "Data and statistics: averages", h: 2 }, { k: "study", t: "Fix errors in your chart", h: 1 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Climate systems: oceans and air", h: 2 }, { k: "seminar", t: "Weather or climate? Group debate", h: 1 }, { k: "study", t: "Write a plain-words explainer", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "workshop", t: "Run a simple climate model", h: 3 } ] }
  ],
  hard: [
    "Maths and statistics are at the centre of the degree, with graphs and computer work every week.",
    "Climate is about long patterns, and one hot day proves nothing, so you learn to be careful about claims.",
    "You will have to explain uncertain results clearly without sounding too sure or too vague."
  ],
  enjoy: [
    "You like looking at a graph and asking what is really going on.",
    "You enjoy computers, spreadsheets or coding, or want to learn them.",
    "You like explaining a hard idea in simple words."
  ],
  notFor: [
    "You prefer hands-on outdoor work over computers, graphs and statistics.",
    "You want clear yes or no answers, and the word probably frustrates you."
  ],
  myths: [
    { myth: "Climate science is about predicting tomorrow's weather.", truth: "Weather is short-term. Climate is the pattern over many years, so you study long records and models." },
    { myth: "It is mostly opinion and politics.", truth: "The work is measuring, testing and showing evidence. Politics begins when people decide what to do about it." }
  ],
  leads: [
    { job: "Climate scientist", day: "You work with long records and computer models, then write up what they show and how sure you are." },
    { job: "Weather analyst", day: "You read forecast data, compare it with what happens and warn people about storms or heat." },
    { job: "Environmental consultant", day: "You help a company understand how weather and climate will affect it and what to change." },
    { job: "Science communicator", day: "You turn research into clear videos, articles or talks that the public can understand." }
  ],
  gate: "Research and senior science roles often need a master's or a doctorate. Ask what graduates usually do next, and check any official body for your path.",
  ask: [
    "How much programming and statistics do first-year students learn?",
    "Do students use real climate data, and can they run models themselves?",
    "Is there a placement with a weather service, research centre or company?",
    "How does the course help students learn to explain science to the public?"
  ],
  rubric: [
    { k: "trend", name: "Reads the long trend", lo: "Looks at one decade only.", mid: "Notices a rise but does not describe how steady it is.", hi: "Sees a steady rise across the decades and says so." },
    { k: "wording", name: "Careful wording", lo: "Claims more than the data can show.", mid: "States the trend but forgets that the data is made up.", hi: "Says what the data shows and notes the limits." },
    { k: "explain", name: "Explains it simply", lo: "Uses hard words and skips the point.", mid: "Explains the answer but not the reason.", hi: "Explains the answer and the reason in words a younger student could follow." }
  ]
};
