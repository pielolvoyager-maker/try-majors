// Tryversity depth guides: business (plain data)
window.TRY_GUIDE = window.TRY_GUIDE || {};

window.TRY_GUIDE["accounting"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Financial accounting: debits and credits", h: 2 }, { k: "workshop", t: "Practice set: balance a small ledger", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Business maths: interest and tax", h: 2 }, { k: "study", t: "Redo the ledger until it balances", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Business law basics: contracts", h: 2 }, { k: "seminar", t: "Discuss a case of a missing payment", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lab", t: "Computer lab: record sales in software", h: 3 }, { k: "study", t: "Check receipts against a bank record", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "English for business reports", h: 2 }, { k: "study", t: "Fix errors your tutor marked", h: 1 } ] }
  ],
  hard: [
    "One small slip, such as a swapped digit, throws off a whole page, and you have to hunt it down line by line.",
    "Early lessons repeat the same careful steps again and again before the ideas start to feel interesting.",
    "Exams ask you to follow exact rules, so guessing rarely earns marks."
  ],
  enjoy: [
    "You like it when two sets of numbers finally match.",
    "You keep your own spending or pocket money written down.",
    "You notice a mistake in a list or a receipt and want to fix it."
  ],
  notFor: [
    "Checking the same details more than once makes you restless, and it has not got easier when you try.",
    "You want most of your work to be open ideas with no right answer."
  ],
  myths: [
    { myth: "Accounting is just doing sums all day.", truth: "Software does much of the adding. Accountants explain what the numbers mean and spot what looks wrong." },
    { myth: "Accountants only work in an office with one boss.", truth: "Many advise several clients, work inside banks, shops and factories, or check other firms' records." }
  ],
  leads: [
    { job: "Accountant", day: "You record sales and bills, match them to bank records, and tell the owner whether the business is making money." },
    { job: "Auditor", day: "You visit a company, pick a sample of its records, test them for errors and write down what you found." },
    { job: "Tax adviser", day: "You help people and firms work out what tax they owe, fill in forms, and answer their worried questions." },
    { job: "Financial controller", day: "You lead the money team, check the monthly reports, and tell directors where spending is going wrong." }
  ],
  gate: "Many accounting jobs ask for a qualification from a professional body after the degree, often with supervised work. Check the official regulator early.",
  ask: [
    "Does the degree count towards the exams of a professional body, and which parts could I be excused from?",
    "Do students work with real accounting software from the first year?",
    "Is there a placement or internship with an accounting firm, and who finds it?",
    "What do graduates do in the first year after finishing?"
  ],
  rubric: [
    { k: "balance", name: "Does the plan balance", lo: "Spending is higher than income and the plan does not notice.", mid: "The plan is close but one cost still pushes it over.", hi: "Income covers every cost and a saving is left." },
    { k: "reason", name: "Reasons for each change", lo: "Moves the sliders without saying why.", mid: "Explains some changes but not all of them.", hi: "Gives a short reason for each change, tied to the shop's costs." },
    { k: "honest", name: "Honest reading of numbers", lo: "Makes the numbers fit what the owner hopes.", mid: "Reports the problem but softly.", hi: "States clearly what the numbers show, even if the owner will not like it." }
  ]
};

window.TRY_GUIDE["finance"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Maths for finance: how interest grows", h: 2 }, { k: "lab", t: "Spreadsheet lab: savings over time", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Economics: supply and demand", h: 2 }, { k: "seminar", t: "Why did a price move? Class debate", h: 1 }, { k: "study", t: "Practise interest problems", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Accounting basics: profit and loss", h: 2 }, { k: "workshop", t: "Read a company report together", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lab", t: "Spreadsheet lab: compare two investments", h: 3 }, { k: "study", t: "Fix the formulas that gave odd answers", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Market news: explain one story in a minute", h: 2 }, { k: "study", t: "Write three lines on risk", h: 1 } ] }
  ],
  hard: [
    "The maths builds fast, and a weak spot in algebra from school shows up straight away.",
    "You read dense reports and market news, and it takes time to see what matters in them.",
    "Many ideas are about things you cannot touch, so you need to picture how money moves."
  ],
  enjoy: [
    "You wonder why a price went up and look for the reason.",
    "You like comparing two choices before you decide.",
    "You can follow a formula in a spreadsheet and try changing a number."
  ],
  notFor: [
    "Algebra and graphs make you want to switch off, and extra practice has not helped yet.",
    "You want work with your hands or with people most of the day, not with figures."
  ],
  myths: [
    { myth: "Finance means guessing which share will go up.", truth: "Most of the study is about measuring risk, comparing options and planning. Nobody can predict the market reliably." },
    { myth: "Finance and accounting are the same thing.", truth: "Accounting records what happened. Finance looks forward and asks where money should go next." }
  ],
  leads: [
    { job: "Financial analyst", day: "You study a company's numbers and market news, build a spreadsheet model, and write a short note on whether it looks healthy." },
    { job: "Bank officer", day: "You meet customers about accounts and loans, check their papers, and explain the choices in plain words." },
    { job: "Investment researcher", day: "You read reports on companies and industries, compare them, and tell a team what the risks and rewards look like." },
    { job: "Financial planner", day: "You sit with a person or family, learn their goals, and build a savings plan they can follow month by month." }
  ],
  gate: "Jobs that advise people on investments usually need a licence from a financial authority, and some ask for exams. Check the official regulator early.",
  ask: [
    "How much of the first year is maths, and what support is there if I am behind?",
    "Do students get hands-on practice with market data or a trading simulation?",
    "Which professional exams does the degree help me prepare for?",
    "Do you link students with banks or firms for projects or placements?"
  ],
  rubric: [
    { k: "logic", name: "Finding the wrong step", lo: "Changes lines at random until something looks right.", mid: "Finds the wrong line but cannot say why it is wrong.", hi: "Spots the line and explains what the formula should do." },
    { k: "check", name: "Checking the answer", lo: "Accepts any total that comes out.", mid: "Checks with a rough guess in one place.", hi: "Works one case by hand and confirms the fixed formula matches." },
    { k: "explain", name: "Explaining it to a client", lo: "Uses jargon the client could not follow.", mid: "Explains the fix but not why it matters to savings.", hi: "Tells the client in plain words what went wrong and how much it changes their result." }
  ]
};

window.TRY_GUIDE["marketing"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Principles of marketing: the four Ps", h: 2 }, { k: "workshop", t: "Write three headlines for one product", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Consumer behaviour: why people buy", h: 2 }, { k: "field", t: "Watch shoppers at the mall and take notes", h: 3 }, { k: "study", t: "Write up what you noticed", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "seminar", t: "Communication: pitch to the class", h: 2 }, { k: "project", t: "Team plan for a made-up snack brand", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Communication: clear short copy", h: 2 }, { k: "study", t: "Rewrite your ad until it is shorter", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "workshop", t: "Critique each other's posters", h: 2 }, { k: "study", t: "Collect three ads you liked and say why", h: 1 } ] }
  ],
  hard: [
    "Your ideas get judged out loud, and a pitch can be turned down in front of the class.",
    "Group projects mean agreeing on one idea with people who like other ones.",
    "Creative work still needs evidence, so you have to back every choice with what customers did or said."
  ],
  enjoy: [
    "You notice which ads work on you and why.",
    "You like writing or designing something and then watching how people react.",
    "You can explain a product to a friend so that they want it."
  ],
  notFor: [
    "Presenting in front of others or hearing criticism of your ideas makes you freeze, and you do not want to practise it.",
    "You would rather work from fixed rules than from guesses about what people like."
  ],
  myths: [
    { myth: "Marketing is just tricking people into buying.", truth: "Good marketing finds a real need and tells the truth about the product. Pushy or false claims lose customers." },
    { myth: "You have to be an artist to work in marketing.", truth: "Research, writing, planning and reading results matter as much as design." }
  ],
  leads: [
    { job: "Marketing manager", day: "You set the plan for a product, brief the writers and designers, and check each week what the campaign brought in." },
    { job: "Brand strategist", day: "You study what customers feel about a name or logo and decide what the brand should say and how it should look." },
    { job: "Social media manager", day: "You plan and post content, answer comments, and watch which posts people share." },
    { job: "Market researcher", day: "You write survey questions, collect answers, and turn them into a short report on what customers want." }
  ],
  gate: "Marketing has no single licence, so employers look at your portfolio, your campaign projects and your work experience. Build a small portfolio early.",
  ask: [
    "Do students run a real campaign for a real client, or only made-up ones?",
    "How much of the course is data and analytics, and how much is creative?",
    "Can I build a portfolio during the degree, and who reviews it?",
    "What kinds of internships have students found, and does the university help find them?"
  ],
  rubric: [
    { k: "audience", name: "Fit with the audience", lo: "Picks a message or place the audience would not notice.", mid: "Picks one good choice but misses the other.", hi: "Every choice speaks to the audience where they already are." },
    { k: "honest", name: "Honest message", lo: "Uses pressure or empty claims.", mid: "The message is fine but a little vague.", hi: "The message is true, clear and gives a real reason to try the product." },
    { k: "budget", name: "Works on a small budget", lo: "Ignores the client's worry about money.", mid: "Mentions the budget but changes nothing.", hi: "Picks cheap, reachable options and says why they are enough." }
  ]
};

window.TRY_GUIDE["business-administration"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Principles of management", h: 2 }, { k: "seminar", t: "Case: a team that keeps missing deadlines", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Accounting basics: revenue and costs", h: 2 }, { k: "study", t: "Practise reading a simple profit report", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Economics: demand and prices", h: 2 }, { k: "project", t: "Team project: run a pretend stall", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "workshop", t: "Presentation skills: five minute pitch", h: 2 }, { k: "study", t: "Prepare team slides and notes", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Business news: discuss one company's choice", h: 2 }, { k: "study", t: "Write a short reflection on your team", h: 1 } ] }
  ],
  hard: [
    "The course is wide, so you meet money, people and plans in turn, and none of them is only easy.",
    "Team projects depend on others, and one late teammate affects your whole mark.",
    "Cases have no single right answer, so you must defend your choice with reasons."
  ],
  enjoy: [
    "You are the one who organises a group trip or a school event.",
    "You like working out who should do what.",
    "You want to understand how a shop or a company really runs."
  ],
  notFor: [
    "You prefer going deep into one subject rather than learning a little of many.",
    "You dislike group work and want to work alone on most tasks."
  ],
  myths: [
    { myth: "A business degree means you become a boss quickly.", truth: "Most graduates start in a junior role and learn on the job. The degree helps you grow, not skip steps." },
    { myth: "It is a general degree, so it is easy.", truth: "You still handle money, reports and group work, and you need to argue your choices clearly." }
  ],
  leads: [
    { job: "Business manager", day: "You plan the week with your team, check the numbers, and step in when a customer problem lands on your desk." },
    { job: "Project coordinator", day: "You keep a project on track: who does what, by when, and what has slipped, and you chase people kindly." },
    { job: "Operations manager", day: "You watch how daily work flows, find where it is slow, and change the way the team does it." },
    { job: "Business analyst", day: "You collect facts about how a company works, spot problems, and write a clear proposal to fix them." }
  ],
  gate: null,
  ask: [
    "Can I choose a focus such as marketing, finance or operations, and from which year?",
    "How are group projects marked so one weak teammate does not ruin my grade?",
    "Do you run a real business challenge or an incubator for students?",
    "How many students find internships, and does the university help?"
  ],
  rubric: [
    { k: "musts", name: "Musts before extras", lo: "Spends on something fun and runs out for a must.", mid: "Covers the musts but with little left to spare.", hi: "Pays for every must first and spends leftovers only if they help." },
    { k: "reason", name: "Reason for each choice", lo: "Picks items by feel.", mid: "Gives a reason for some items.", hi: "Gives a short reason for every item, tied to the stall's job." },
    { k: "risk", name: "Thinking ahead about risks", lo: "Plans for the best case only.", mid: "Notices one risk.", hi: "Names a risk, such as running out of cash, and keeps something in reserve." }
  ]
};

window.TRY_GUIDE["economics"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Microeconomics: supply and demand", h: 2 }, { k: "seminar", t: "Problem class: what happens to price?", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Maths for economics: slopes and graphs", h: 2 }, { k: "study", t: "Draw and label six graphs from memory", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Macroeconomics: growth and jobs", h: 2 }, { k: "seminar", t: "Read a news story and explain the cause", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "workshop", t: "Maths workshop: solve with a tutor", h: 2 }, { k: "study", t: "Finish the weekly problem sheet", h: 3 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Debate: should a government control prices?", h: 2 }, { k: "study", t: "Write one paragraph on cause and effect", h: 1 } ] }
  ],
  hard: [
    "Maths is part of nearly every lesson, including graphs, slopes and simple algebra from day one.",
    "Many ideas are models that simplify the world, and you must say what the model leaves out.",
    "Essays ask you to argue both sides before you decide, which feels slow at first."
  ],
  enjoy: [
    "You ask why prices rise in the shop or why a game item is so costly.",
    "You like reading a graph and saying what changed and why.",
    "You enjoy arguing a point with reasons and not just opinion."
  ],
  notFor: [
    "You want clear facts to memorise and dislike ideas that depend on assumptions.",
    "Graphs and algebra make you anxious, and you do not want to practise them."
  ],
  myths: [
    { myth: "Economists can predict the next crisis.", truth: "Economists explain patterns and test ideas with data. Predicting the exact future is very hard, and good ones say so." },
    { myth: "Economics is the same as business.", truth: "Business is about running one firm. Economics looks at choices across whole markets and countries." }
  ],
  leads: [
    { job: "Economist", day: "You read data on jobs, prices or trade, build a model, and write a report that explains what is happening and why." },
    { job: "Policy analyst", day: "You compare options for a government or an agency, weigh costs against benefits, and advise decision makers." },
    { job: "Market analyst", day: "You follow a market, study sales and trends, and tell a company what is likely to change." },
    { job: "Researcher", day: "You ask one question, gather data, test your idea and write up what you found, with your doubts." }
  ],
  gate: "Many research and policy roles ask for a master's degree after the first degree. Ask each university what the usual path to your chosen job is.",
  ask: [
    "How much maths and statistics is in the first two years, and is there a bridge course?",
    "Do students work with real data sets or only textbook examples?",
    "Which skills such as coding or statistics software do graduates learn?",
    "How many graduates go on to a master's, and which jobs do others take?"
  ],
  rubric: [
    { k: "pattern", name: "Reading the pattern", lo: "Describes one point on the line only.", mid: "Says the line rises but not when it levels off.", hi: "Describes the rise, the point it flattens, and the size of the change." },
    { k: "cause", name: "Possible causes", lo: "Gives a cause with no link to the data.", mid: "Offers one cause that fits.", hi: "Offers a cause that fits and says how you would test it." },
    { k: "limits", name: "Honest about limits", lo: "Treats a guess as a fact.", mid: "Says more data would help.", hi: "Says exactly what the data cannot tell you yet." }
  ]
};

window.TRY_GUIDE["human-resources"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Principles of management", h: 2 }, { k: "seminar", t: "Case: a team with two people in conflict", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Psychology basics: motivation at work", h: 2 }, { k: "study", t: "Read a short article and note three points", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "workshop", t: "Communication: write a clear job advert", h: 2 }, { k: "workshop", t: "Role play: mock interview and feedback", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Communication: listening and questions", h: 2 }, { k: "study", t: "Draft interview questions that are fair", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Discuss a staff complaint case", h: 2 }, { k: "study", t: "Reflect on how the role play went", h: 1 } ] }
  ],
  hard: [
    "You deal with real feelings in role plays, such as giving bad news, and it can feel awkward at first.",
    "Fairness is not always clear, so you must justify a choice when two people both have a point.",
    "You must keep private details private, even when a friend asks what you heard."
  ],
  enjoy: [
    "Friends tell you their problems and you listen without telling others.",
    "You notice when someone in a group is left out and try to help.",
    "You like helping a person find a good fit, such as for a club role."
  ],
  notFor: [
    "You dislike difficult talks and would rather avoid conflict than help sort it out.",
    "You want work that is mostly with data or objects and not with people."
  ],
  myths: [
    { myth: "HR is only there to fire people.", truth: "Most HR work is hiring, training, answering questions and helping staff. Hard decisions are a small part." },
    { myth: "HR is just paperwork.", truth: "Paperwork matters, but much of the job is talking, listening and solving problems between people." }
  ],
  leads: [
    { job: "HR officer", day: "You answer staff questions, keep records right, and help managers with hiring and contracts." },
    { job: "Recruiter", day: "You read applications, call candidates, run interviews and tell people clearly where they stand." },
    { job: "Training coordinator", day: "You plan short courses, book rooms and trainers, and ask staff afterwards what helped." },
    { job: "HR manager", day: "You lead the HR team, handle serious cases with care, and work with directors on how the company treats people." }
  ],
  gate: "Some countries and employers ask for a professional HR certificate on top of the degree. Check the official regulator and employers early.",
  ask: [
    "Do students practise real interviews and feedback talks with trained staff?",
    "How much of the course covers employment rules, and who teaches it?",
    "Is there a work placement in an HR team, and when does it happen?",
    "Can the degree lead to a professional HR certificate?"
  ],
  rubric: [
    { k: "evidence", name: "Evidence tied to the job", lo: "Picks reasons about looks or friendship.", mid: "Picks some job reasons and one weak one.", hi: "Every reason tests what the job really needs." },
    { k: "fair", name: "Fairness", lo: "Lets a hunch or a link to the manager decide.", mid: "Avoids obvious bias but does not say so.", hi: "Names what would be unfair and shows each reason would apply to any candidate." },
    { k: "explain", name: "Explaining the choice", lo: "States the choice without reasons.", mid: "Gives reasons but in a jumble.", hi: "Gives a clear order of reasons that a manager could read in a minute." }
  ]
};

window.TRY_GUIDE["supply-chain-management"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Business basics: suppliers and customers", h: 2 }, { k: "lab", t: "Maths lab: split loads and units", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Maths for logistics: units and rates", h: 2 }, { k: "study", t: "Work out how many boxes fit on a pallet", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "field", t: "Visit a warehouse and follow one order", h: 5 }, { k: "study", t: "Draw the route of that order", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Economics: demand and supply", h: 2 }, { k: "workshop", t: "Game: order stock and avoid running out", h: 3 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Case: a late ship and angry shops", h: 2 }, { k: "study", t: "Note two ways to avoid the delay", h: 1 } ] }
  ],
  hard: [
    "Small errors in counts or dates grow along the chain, so you must check each number twice.",
    "Everything depends on other people and events, such as late trucks, so plans must change fast.",
    "You will tie together maths, money and geography, and each week jumps between them."
  ],
  enjoy: [
    "You like working out the quickest or cheapest way to get something there.",
    "You notice queues, shelves and delivery vans and wonder how they work.",
    "You are happy when a messy plan becomes tidy and on time."
  ],
  notFor: [
    "You dislike working to fixed deadlines where one late item affects many people.",
    "You want most of your work to be creative and not based on counting and planning."
  ],
  myths: [
    { myth: "Supply chain is just driving trucks and stacking boxes.", truth: "The degree is about planning, data and buying. Planners decide what to order and when, long before anything moves." },
    { myth: "It only matters for big shipping firms.", truth: "Every shop, hospital and school needs the right things at the right time, so the skills fit almost any sector." }
  ],
  leads: [
    { job: "Supply planner", day: "You look at past sales, predict what will be needed, and set how much to order and when." },
    { job: "Logistics coordinator", day: "You book transport, track shipments, and call people when a delivery is late." },
    { job: "Buyer", day: "You compare suppliers on price, quality and speed, and negotiate the best deal for your company." },
    { job: "Warehouse manager", day: "You lead a team that receives, stores and sends out goods, and keep the space safe and organised." }
  ],
  gate: "Planning roles rarely need one licence, but some jobs such as customs or transport ask for permits or short courses. Check the official regulator.",
  ask: [
    "Do students visit warehouses, ports or airports during the course?",
    "Which planning software do students learn to use?",
    "Is there a simulation or game where we run a supply chain?",
    "Which companies hire your graduates, and into what roles?"
  ],
  rubric: [
    { k: "limits", name: "Respecting the limits", lo: "Orders more than the fridge can hold.", mid: "Fits the fridge but the order rhythm is off.", hi: "Fits the fridge and the delivery gap together." },
    { k: "demand", name: "Matching demand", lo: "Ignores how many items sell each day.", mid: "Uses daily sales for the amount but not the gap.", hi: "Links order size and days between orders to daily sales." },
    { k: "waste", name: "Avoiding waste and gaps", lo: "Risks both spoiled food and empty shelves.", mid: "Avoids one of them.", hi: "Explains how the plan avoids both." }
  ]
};

window.TRY_GUIDE["entrepreneurship"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Business basics: what a customer wants", h: 2 }, { k: "workshop", t: "Brainstorm ten ideas and pick one", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "workshop", t: "Creative thinking: sketch a product", h: 2 }, { k: "study", t: "Ask five people about your idea", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "project", t: "Venture lab: build a first test version", h: 5 }, { k: "seminar", t: "Share what you learned from customers", h: 1 } ] },
    { d: "Thu", blocks: [ { k: "workshop", t: "Communication: a one minute pitch", h: 2 }, { k: "study", t: "Write a simple budget for your test", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Guest founder talks about a failed idea", h: 2 }, { k: "study", t: "Note one change to your idea", h: 1 } ] }
  ],
  hard: [
    "Your first idea will probably not work, and you have to hear that from real customers.",
    "You are marked on what you learn from a test, not only on a good result, which feels odd at first.",
    "You juggle many small jobs at once, such as selling, counting and building, with no one telling you what to do next."
  ],
  enjoy: [
    "You have already tried selling something, even small, such as baked goods or edited photos.",
    "You like fixing a problem you noticed and see if it helps others.",
    "You are not upset when an experiment fails and want to try a better version."
  ],
  notFor: [
    "You like clear steps and instructions and feel stressed when no one says what to do.",
    "You want a steady, predictable week more than a chance of a big result."
  ],
  myths: [
    { myth: "You need a brilliant, original idea to start.", truth: "Many founders begin with a small, plain problem and improve it through feedback from customers." },
    { myth: "Entrepreneurs must start a company straight after the degree.", truth: "Many first work for others to learn. The degree trains skills that also suit jobs inside companies." }
  ],
  leads: [
    { job: "Founder", day: "You talk to customers, try small tests, count what happened, and decide what to change next." },
    { job: "Small business owner", day: "You serve customers, order stock, keep records and deal with whatever goes wrong that day." },
    { job: "Product manager", day: "You listen to users and engineers, decide what to build next, and keep the team focused on the customer's problem." },
    { job: "Business consultant", day: "You study a client's business, find where it loses time or money, and present clear steps to improve it." }
  ],
  gate: "Starting a business often needs a trade licence or registration from a business authority, and some trades have extra rules. Check the official regulator early.",
  ask: [
    "Do students run a real small business or only write a plan?",
    "Is there an incubator, mentors or a place to test ideas, and who can join?",
    "Who owns the idea if I start a business while I study?",
    "What have past students started, and what did they learn when it did not work?"
  ],
  rubric: [
    { k: "proof", name: "Proof from real customers", lo: "Picks hopes and opinions as evidence.", mid: "Picks one real action and one hope.", hi: "Picks only evidence where people said or did something." },
    { k: "bias", name: "Spotting friendly bias", lo: "Counts what family says as proof.", mid: "Doubts family but cannot say why.", hi: "Explains that friends and family are too kind to be a fair test." },
    { k: "next", name: "Choosing the next test", lo: "Plans to launch big at once.", mid: "Suggests a small test but with no measure.", hi: "Suggests a small test and says what result would mean yes or no." }
  ]
};

window.TRY_GUIDE["international-business"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Business basics: exports and imports", h: 2 }, { k: "seminar", t: "Cultures: why greetings differ", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lecture", t: "Economics: why countries trade", h: 2 }, { k: "study", t: "Read a short report on one trade route", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "workshop", t: "Language practice: speaking in pairs", h: 2 }, { k: "project", t: "Team: choose a country for a snack brand", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Languages and cultures: business manners", h: 2 }, { k: "study", t: "Write a country profile in one page", h: 3 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Role play: first meeting with a buyer abroad", h: 2 }, { k: "study", t: "Practise a polite opening in a new language", h: 1 } ] }
  ],
  hard: [
    "You study many countries at once, and facts such as rules and customs are easy to mix up.",
    "A new language is part of the course, and you need to keep practising it each week.",
    "Rules about shipping and labels change, so you learn to check sources and not trust old notes."
  ],
  enjoy: [
    "You look up how something is different in another country, such as a snack or a greeting.",
    "You are happy to practise a language even when you make mistakes.",
    "You like working out what a customer far away needs."
  ],
  notFor: [
    "You dislike learning languages and customs and want to work in one familiar place.",
    "You get frustrated by paperwork and rules that you must follow exactly."
  ],
  myths: [
    { myth: "International business means travelling all the time.", truth: "Much of it is done by calls, email and paperwork. Travel happens, but not every week." },
    { myth: "If a product sells at home, it will sell anywhere.", truth: "Tastes, rules and packaging differ. Many launches fail because of a label or an ingredient." }
  ],
  leads: [
    { job: "Export manager", day: "You find buyers abroad, check that the product meets their rules, and organise the shipping and papers." },
    { job: "Trade analyst", day: "You study trade figures and country reports, and tell your company which markets look promising or risky." },
    { job: "International sales manager", day: "You lead a sales team across countries, join calls at odd hours, and adapt the offer to each market." },
    { job: "Customs adviser", day: "You help firms fill in customs forms, classify goods, and avoid delays at the border." }
  ],
  gate: "Jobs that deal with customs or trade papers may need a licence or accreditation from a trade or customs authority. Check the official regulator early.",
  ask: [
    "Which languages can I study, and is there a semester or exchange abroad?",
    "Do students work on real export cases with companies?",
    "How much of the degree is about rules and paperwork, and how much about strategy?",
    "Which industries hire your graduates, and in which countries?"
  ],
  rubric: [
    { k: "clues", name: "Using all the clues", lo: "Picks one clue and ignores the rest.", mid: "Uses two clues but misses a blocker.", hi: "Joins the clues about labels, ingredients and rules into one cause." },
    { k: "blocker", name: "Blockers before extras", lo: "Treats good shipping as the main point.", mid: "Sees the blocker but ranks it level with the good news.", hi: "Puts the rule problems first and says good news cannot fix them." },
    { k: "action", name: "A clear next step", lo: "Gives no next step.", mid: "Suggests a step with no order.", hi: "Lists what to fix first, who must do it, and what to check afterwards." }
  ]
};

window.TRY_GUIDE["real-estate-management"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Business basics: assets and value", h: 2 }, { k: "lecture", t: "Property law basics: ownership and leases", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "workshop", t: "Maths: areas of rooms and floors", h: 2 }, { k: "study", t: "Measure rooms at home and work out areas", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "field", t: "Site visit: note repairs in a building", h: 4 }, { k: "study", t: "Write the repair list in order of urgency", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Maths: simple loans and monthly costs", h: 2 }, { k: "workshop", t: "Write a short listing for a flat", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "seminar", t: "Role play: show a flat to a family", h: 2 }, { k: "study", t: "Note what the family asked about", h: 1 } ] }
  ],
  hard: [
    "You need good maths for areas, loans and costs, and mistakes there change the value of a deal.",
    "You must stay honest with clients even when a sale would be easier if you skipped a fault.",
    "You work with rules about property and people, so you read contracts and leases carefully."
  ],
  enjoy: [
    "You like walking through a building and noticing what is good or poor about it.",
    "You can talk to different kinds of people and stay polite.",
    "You like comparing two places and saying which suits a person better."
  ],
  notFor: [
    "You do not like meeting new people or negotiating, and you want to avoid it.",
    "You dislike reading contracts and details where a small mistake costs a lot."
  ],
  myths: [
    { myth: "Real estate is just selling houses and earning a big commission.", truth: "Much of the work is managing, valuing, repairs, paperwork and keeping tenants happy. Sales can be slow." },
    { myth: "The degree is only for people who want to be agents.", truth: "It also leads to valuing, building management, and working with developers and banks." }
  ],
  leads: [
    { job: "Property manager", day: "You look after buildings and tenants: arrange repairs, answer complaints, and collect rent on time." },
    { job: "Real estate agent", day: "You show homes to buyers or tenants, explain costs honestly, and handle the papers for a deal." },
    { job: "Valuer", day: "You inspect a property, compare it with similar ones, and write a report on what it is worth." },
    { job: "Development assistant", day: "You support a developer with plans, costs and permits, and chase the people who must sign things off." }
  ],
  gate: "Agents, valuers and some other property jobs usually need a licence or registration from a real estate regulator. Check the official regulator early.",
  ask: [
    "Does the degree help me meet the requirements for a property licence?",
    "Do students visit and work on real buildings, or only study plans?",
    "Which skills such as valuation or software are taught in the first two years?",
    "Which companies offer placements, and when do they happen?"
  ],
  rubric: [
    { k: "needs", name: "Matching the client's needs", lo: "Shows features the family does not care about.", mid: "Shows one thing they need and some filler.", hi: "Every photo and fact answers a family need, including noise." },
    { k: "honest", name: "Honest information", lo: "Hides costs or makes big claims.", mid: "Shares costs but skips the fault the family worries about.", hi: "Shares costs and faults plainly, and says what you can check for them." },
    { k: "listen", name: "Answering the worry", lo: "Ignores the noise worry.", mid: "Says it is quiet without proof.", hi: "Offers a way to check, such as a visit at busy times." }
  ]
};
