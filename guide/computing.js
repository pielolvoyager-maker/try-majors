// Tryversity guide: computing (10 majors, plain data)
window.TRY_GUIDE = window.TRY_GUIDE || {};
window.TRY_GUIDE["computer-science"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Programming: loops and functions", h: 2 }, { k: "lecture", t: "Discrete maths: sets and logic", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lab", t: "Coding lab: write and test small programs", h: 3 }, { k: "lecture", t: "Computer basics: how a CPU runs code", h: 2 }, { k: "study", t: "Finish the weekly coding task", h: 3 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Discrete maths tutorial", h: 2 }, { k: "seminar", t: "Trace a program line by line", h: 1 } ] },
    { d: "Thu", blocks: [ { k: "lab", t: "Coding lab: sort a list two ways", h: 3 }, { k: "project", t: "Pair: build a small text game", h: 3 }, { k: "study", t: "Fix the bugs your tests found", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "Computer basics tutorial", h: 2 }, { k: "study", t: "Read a classmate's code", h: 1 } ] }
  ],
  hard: [
    "A program does exactly what you typed, not what you meant, and finding the one wrong line can take an hour.",
    "Discrete maths is abstract. You prove things with logic instead of calculating answers.",
    "Weekly coding tasks pile up if you fall behind, because each one uses the last."
  ],
  enjoy: [
    "You like puzzles and logic games where you must think several steps ahead.",
    "You can stay with a problem for an hour without getting upset.",
    "You wonder how apps, games or search results actually work inside."
  ],
  notFor: [
    "You want to spend most of the day talking with people, not working at a screen.",
    "You get very upset when something does not work and want quick results every time."
  ],
  myths: [
    { myth: "You must already be a great coder to start.", truth: "Most first-years begin from the basics. The course teaches programming from the first week." },
    { myth: "Computer scientists just fix computers.", truth: "They study how to solve problems with code and maths. Repairing machines is a different job." }
  ],
  leads: [
    { job: "Software developer", day: "You write and test code for a product, fix bugs reported by users and meet your team to plan the next feature." },
    { job: "Systems programmer", day: "You write the low-level code that lets a computer manage memory, files and devices, where speed and safety matter most." },
    { job: "Researcher", day: "You test a new idea about how computers can solve a problem, run experiments and write what you found." },
    { job: "Technical lead", day: "You guide a team of developers, decide how a system should be built and review the code others write." }
  ],
  gate: "Software work is usually open to graduates with projects to show. Research or government roles may ask for a master's or checks. Ask what graduates did.",
  ask: [
    "Which programming language do first-years start with, and why that one?",
    "How much of the degree is theory and how much is building real software?",
    "What help is there for students who have never coded before?",
    "Do students build projects for real clients or work placements?"
  ],
  rubric: [
    { k: "read", name: "Reading code exactly", lo: "Skims the lines and guesses.", mid: "Reads every line but pictures what it should do, not what it does.", hi: "Reads each line as written and tracks the values step by step." },
    { k: "find", name: "Finding the fault", lo: "Points to a line that is correct.", mid: "Finds the right area but not the exact line.", hi: "Finds the exact wrong line and says what it does instead." },
    { k: "fix", name: "Fixing and testing", lo: "Changes the line without checking.", mid: "Changes the line and tries one example.", hi: "Changes the line and checks with a simple example you can do by hand." }
  ]
};
window.TRY_GUIDE["software-engineering"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Programming: objects and classes", h: 2 }, { k: "lecture", t: "Maths for computing: logic and sets", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lab", t: "Coding lab: build a small to-do app", h: 3 }, { k: "lecture", t: "Web basics: pages and requests", h: 2 }, { k: "study", t: "Write tests for your to-do app", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "project", t: "Team sprint: plan who builds what", h: 3 }, { k: "seminar", t: "How teams share code safely", h: 1 } ] },
    { d: "Thu", blocks: [ { k: "lab", t: "Review a teammate's code", h: 2 }, { k: "project", t: "Team sprint: build and demo a feature", h: 3 }, { k: "study", t: "Fix the bugs found in the demo", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "Maths for computing tutorial", h: 2 }, { k: "study", t: "Tidy and comment your code", h: 1 } ] }
  ],
  hard: [
    "Team projects are hard because other people's code must fit with yours, and meetings eat time.",
    "Writing code that works is not enough. It must be clear enough for others to read and change.",
    "Bugs found late are much harder to fix, so you must test as you go."
  ],
  enjoy: [
    "You like building a thing that other people can actually use.",
    "You would rather make an app work well than make it look clever.",
    "You do not mind a teammate pointing out a mistake in your work."
  ],
  notFor: [
    "You dislike group work and would rather always decide everything alone.",
    "You want to build only fun, experimental things and find careful testing dull."
  ],
  myths: [
    { myth: "Software engineers sit alone and code all day.", truth: "Much of the day is meetings, planning, reading other people's code and explaining your choices." },
    { myth: "It is the same as computer science.", truth: "Computer science studies the ideas. Software engineering is about building and keeping real software with a team." }
  ],
  leads: [
    { job: "Software engineer", day: "You build features for an app with your team, test them and fix what breaks when users try them." },
    { job: "Mobile app developer", day: "You build apps for phones, test them on real devices and adjust the screens until they feel easy to use." },
    { job: "Quality engineer", day: "You write the tests that catch problems before users meet them and tell the team what must be fixed first." },
    { job: "Product engineer", day: "You work with designers and customers to decide what to build next, then build it with the team." }
  ],
  gate: "Software work is usually open to graduates with a portfolio of real projects. Some sectors, such as health or banking, add extra checks. Ask what graduates did.",
  ask: [
    "Do students work in teams on projects from the first year?",
    "How do you teach testing and code review, and not only writing code?",
    "Is there a placement or an industry project, and who finds it?",
    "Which tools do students use that real companies also use?"
  ],
  rubric: [
    { k: "trace", name: "Following the logic", lo: "Reads the loop as one pass.", mid: "Follows the loop but misses what the reset line does.", hi: "Follows the loop step by step and sees the total reset each time." },
    { k: "cause", name: "Naming the cause", lo: "Says the code is wrong with no reason.", mid: "Says the total is wrong but not why.", hi: "Explains that the line wipes the total on every item." },
    { k: "fix", name: "A clear fix", lo: "Rewrites the whole program.", mid: "Changes a line but breaks something else.", hi: "Makes the smallest change that fixes it and checks with a short cart." }
  ]
};
window.TRY_GUIDE["cybersecurity"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Networks: how data travels", h: 2 }, { k: "lecture", t: "Maths for security: codes and keys", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lab", t: "Lab: read a suspicious email", h: 3 }, { k: "lecture", t: "Programming: simple scripts", h: 2 }, { k: "study", t: "Break a simple cipher by hand", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Networks tutorial", h: 2 }, { k: "lab", t: "Lab: set up a locked-down test network", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "seminar", t: "Law and ethics: where hacking is allowed", h: 2 }, { k: "project", t: "Team: defend a practice system", h: 3 }, { k: "study", t: "Write an incident report", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "Programming tutorial", h: 2 }, { k: "study", t: "Practise spotting scams", h: 1 } ] }
  ],
  hard: [
    "You must learn how systems work in detail before you can find the weak spots.",
    "Attackers keep changing their methods, so you keep learning after the course ends.",
    "Rules about what you may try are strict, and breaking them can end your studies."
  ],
  enjoy: [
    "You notice small details that other people miss, like a wrong letter in a web address.",
    "You like thinking about how someone could trick a system.",
    "You enjoy puzzles where you must work out a hidden cause."
  ],
  notFor: [
    "You want to break into systems for fun, since the course is about permission and rules.",
    "You dislike careful, repeated checking and writing down what you found."
  ],
  myths: [
    { myth: "Cybersecurity experts are hackers in hoodies.", truth: "Most spend time on checking, planning, training staff and writing reports. The work is careful, not dramatic." },
    { myth: "You can learn it all from videos.", truth: "Videos help, but the course gives you safe labs, the legal rules and the theory behind the tricks." }
  ],
  leads: [
    { job: "Security analyst", day: "You watch alerts from a company's systems, decide which are real attacks and raise the alarm when one is." },
    { job: "Penetration tester", day: "You are hired to try to break into a client's system, then write what you found so they can fix it." },
    { job: "Incident responder", day: "You are called when something has gone wrong, find how the attacker got in and help bring the system back." },
    { job: "Security trainer", day: "You teach staff how to spot scams and use safe habits, using short sessions and practice emails." }
  ],
  gate: "Security roles often need extra certificates, and some need background checks. Ask what graduates did and check the official bodies that grant them.",
  ask: [
    "Do students practise on safe test systems, and how are the rules for it enforced?",
    "How much of the course is technical, and how much is law and ethics?",
    "Which extra certificates do graduates usually get, and does the course prepare for them?",
    "Do students take part in team challenges or competitions?"
  ],
  rubric: [
    { k: "clues", name: "Picking the key clues", lo: "Looks only at the logo and greeting.", mid: "Spots one strong clue and misses the others.", hi: "Spots the address, link and rush as the key signs." },
    { k: "choice", name: "Making the safe call", lo: "Clicks the link to check.", mid: "Calls it a scam but does not say what to do next.", hi: "Calls it a scam, does not click and reports it." },
    { k: "explain", name: "Explaining to Karim", lo: "Says it is bad and stops.", mid: "Lists the clues without helping Karim next time.", hi: "Explains each clue in plain words and gives Karim one habit to use." }
  ]
};
window.TRY_GUIDE["data-science"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Statistics: averages and spread", h: 2 }, { k: "lecture", t: "Maths: lines, slopes and sums", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lab", t: "Coding lab: load and clean a data table", h: 3 }, { k: "lecture", t: "Programming: lists and loops", h: 2 }, { k: "study", t: "Practise statistics questions", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lab", t: "Lab: draw charts from real data", h: 3 }, { k: "seminar", t: "Spotting misleading graphs", h: 1 } ] },
    { d: "Thu", blocks: [ { k: "project", t: "Team: answer one question with data", h: 3 }, { k: "lecture", t: "Statistics tutorial", h: 2 }, { k: "study", t: "Write what your charts show", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "Maths tutorial", h: 2 }, { k: "study", t: "Check your numbers by hand", h: 1 } ] }
  ],
  hard: [
    "Real data is messy, with gaps and mistakes, and cleaning it takes more time than you expect.",
    "Statistics asks you to be careful about what a pattern really proves.",
    "You must explain results in plain words to people who do not like numbers."
  ],
  enjoy: [
    "You like looking at a table of numbers and asking what story it tells.",
    "You question claims such as a headline that says one thing causes another.",
    "You enjoy making a clear chart that shows a point."
  ],
  notFor: [
    "You dislike tables, graphs and checking numbers again and again.",
    "You want results that are certain, since data work gives answers with some doubt."
  ],
  myths: [
    { myth: "Data scientists just make charts.", truth: "Charts are the last step. Most time goes on collecting, cleaning and checking the data first." },
    { myth: "More data always gives a better answer.", truth: "Bad or biased data gives bad answers, however much of it you have." }
  ],
  leads: [
    { job: "Data scientist", day: "You take a big question from a team, clean the data, build a model and explain what it can and cannot tell them." },
    { job: "Data analyst", day: "You pull numbers from company systems, build charts and write short reports that help managers choose." },
    { job: "Machine learning engineer", day: "You train a model, test it on new data and build it into a product so it can run for users." },
    { job: "Business analyst", day: "You study how a business is doing in numbers, find where it can improve and explain it to managers." }
  ],
  gate: "Data jobs are often open to graduates with projects to show. Some research or specialist roles ask for a master's. Ask what graduates did after the degree.",
  ask: [
    "How much of the course is statistics and how much is programming?",
    "Do students work with real data, and who provides it?",
    "How do you teach students to explain results to people who are not experts?",
    "Can I specialise later, for example in health, business or sport?"
  ],
  rubric: [
    { k: "test", name: "Testing by hand", lo: "Trusts the program output without checking.", mid: "Checks one number but not the count.", hi: "Works the sum by hand with small numbers and compares it to the program." },
    { k: "find", name: "Finding the wrong value", lo: "Blames the readings.", mid: "Sees the average looks off but picks the wrong line.", hi: "Finds that the count does not match the number of readings." },
    { k: "say", name: "Saying what it means", lo: "Gives a fix with no explanation.", mid: "Explains the fix but not the effect on the average.", hi: "Explains the fix and what the wrong average would have told people." }
  ]
};
window.TRY_GUIDE["artificial-intelligence"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Programming: lists and functions", h: 2 }, { k: "lecture", t: "Maths for AI: vectors and chance", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lab", t: "Lab: train a model to sort pictures", h: 3 }, { k: "lecture", t: "Logic: rules and reasoning", h: 2 }, { k: "study", t: "Work through the probability sheet", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Maths for AI tutorial", h: 2 }, { k: "seminar", t: "When an AI is wrong or unfair", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "lab", t: "Lab: change one setting and compare", h: 3 }, { k: "project", t: "Team: build a spam filter", h: 3 }, { k: "study", t: "Write up how well it worked", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "Programming tutorial", h: 2 }, { k: "study", t: "Read about one model that failed", h: 1 } ] }
  ],
  hard: [
    "The maths is heavier than most people expect, with probability and vectors from early on.",
    "A model can look clever and still be wrong, and you must learn to test it honestly.",
    "AI changes quickly, so what you learn is a base to keep building on."
  ],
  enjoy: [
    "You wonder how a phone recognises a face or a voice.",
    "You like testing an idea by changing one thing and comparing the results.",
    "You can enjoy maths when it is used to build something."
  ],
  notFor: [
    "You want a ready-made tool and do not want to learn the maths behind it.",
    "You do not like being told that your clever idea does not work and must be tested again."
  ],
  myths: [
    { myth: "AI thinks and understands like a person.", truth: "It finds patterns in data. It can be right without understanding anything, and it can be confidently wrong." },
    { myth: "You can just ask an AI to do the degree work.", truth: "You must understand the answers to test them, and exams and projects check that you can." }
  ],
  leads: [
    { job: "AI engineer", day: "You build and connect models into products, test them on new cases and fix them when they make mistakes." },
    { job: "Machine learning engineer", day: "You prepare data, train models and track how well they work, then improve them one change at a time." },
    { job: "Research scientist", day: "You try new ideas for how machines can learn, run careful experiments and write up what you found." },
    { job: "Prompt and product designer", day: "You shape how people talk to an AI product, test the wording and design what the user sees." }
  ],
  gate: "AI jobs are often open to graduates with strong projects. Research roles often ask for a master's or doctorate. Ask what graduates did.",
  ask: [
    "How much of the degree is maths and how much is building models?",
    "How are students taught to test whether an AI is fair and safe?",
    "Do students train models on real data, and what computers do they use?",
    "How does the course change as the field changes?"
  ],
  rubric: [
    { k: "fair", name: "A fair test", lo: "Changes the model and the pictures together.", mid: "Changes only the training pictures but tests on different ones each time.", hi: "Changes only the number of training pictures and tests on the same ones." },
    { k: "measure", name: "Measuring accuracy", lo: "Says it seems better.", mid: "Records accuracy once for each size.", hi: "Records accuracy for each size, ideally repeated, in a clear table." },
    { k: "limits", name: "Honest about limits", lo: "Says more pictures always help.", mid: "Says it helped in this test.", hi: "Says what the test showed and what it cannot show, such as other kinds of pictures." }
  ]
};
window.TRY_GUIDE["computer-engineering"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Circuits: voltage, current, resistors", h: 2 }, { k: "lecture", t: "Maths for engineers", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lab", t: "Lab: wire a light and a switch", h: 3 }, { k: "lecture", t: "Programming: control a small board", h: 2 }, { k: "study", t: "Solve circuit problems by hand", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Digital logic: gates and bits", h: 2 }, { k: "lab", t: "Lab: build a counter from logic gates", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "project", t: "Team: a battery sensor board", h: 4 }, { k: "study", t: "Check the power use of your code", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "Programming tutorial", h: 2 }, { k: "study", t: "Redraw your circuit diagram", h: 1 } ] }
  ],
  hard: [
    "You learn both hardware and software, and each uses a different way of thinking.",
    "Hardware has limits such as power and heat that code alone cannot fix.",
    "When a board does nothing, the fault could be wiring, parts or code, and you must test each in turn."
  ],
  enjoy: [
    "You wonder what is inside a phone, a console or a smart watch.",
    "You like both tinkering with parts and writing code.",
    "You like working inside limits, such as making something work on a small battery."
  ],
  notFor: [
    "You prefer only software and do not want to work with wires and boards.",
    "You dislike equations and circuit diagrams."
  ],
  myths: [
    { myth: "Computer engineering is just computer science.", truth: "Computer science focuses on software. Computer engineering includes the hardware that software runs on." },
    { myth: "It is mostly about building computers.", truth: "It covers the small computers inside cars, watches and appliances, which are far more common." }
  ],
  leads: [
    { job: "Hardware engineer", day: "You design and test circuit boards for a device, fix faults and work with the people who will make it." },
    { job: "Embedded engineer", day: "You write the code that runs on a small chip inside a device, and test that it uses little power." },
    { job: "Chip designer", day: "You plan how thousands of tiny switches fit on a chip, simulate it and check it before it is made." },
    { job: "Test engineer", day: "You build tests for hardware and software, run them on every new version and report what fails." }
  ],
  gate: "Many countries ask engineers to gain a professional title after the degree, with supervised work. Check the official engineering regulator early.",
  ask: [
    "How is the course split between hardware and software?",
    "How many hours a week are in the lab with real boards and parts?",
    "Do students design a working device before graduating?",
    "Can I choose between chip design and software later on?"
  ],
  rubric: [
    { k: "limits", name: "Respecting the limits", lo: "Sets every value to the maximum.", mid: "Fixes one setting and forgets the other.", hi: "Sets both within the battery limits." },
    { k: "trade", name: "Seeing the trade-off", lo: "Does not see that speed costs battery.", mid: "Sees the cost but not how much to give up.", hi: "Explains what you lose by taking fewer readings and why it is acceptable." },
    { k: "check", name: "Checking the result", lo: "Stops after the first try.", mid: "Tests one setting.", hi: "Tests both settings and says whether the board still does its job." }
  ]
};
window.TRY_GUIDE["information-systems"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Business basics: how firms make money", h: 2 }, { k: "lecture", t: "Databases: tables and links", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lab", t: "Lab: build a small customer database", h: 3 }, { k: "lecture", t: "Programming: simple scripts", h: 2 }, { k: "study", t: "Practise writing database queries", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "seminar", t: "Interview a user about a problem", h: 2 }, { k: "project", t: "Team: map how a clinic works", h: 3 } ] },
    { d: "Thu", blocks: [ { k: "lecture", t: "Business basics tutorial", h: 2 }, { k: "project", t: "Team: present a plan to a pretend client", h: 3 }, { k: "study", t: "Write the report for your client", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "Databases tutorial", h: 2 }, { k: "study", t: "Tidy your process maps", h: 1 } ] }
  ],
  hard: [
    "You switch between business ideas and technical skills, and you need to be fair to both.",
    "Clients often do not know what they need, so you must ask good questions.",
    "Reports and presentations are a big part of the marks, not only the technical work."
  ],
  enjoy: [
    "You notice how a shop, clinic or school could run better with a simple tool.",
    "You like both people and technology and want to connect them.",
    "You like explaining things clearly to someone who is not technical."
  ],
  notFor: [
    "You want to spend most of your time writing code alone.",
    "You dislike meetings, reports and explaining your reasons to others."
  ],
  myths: [
    { myth: "Information systems is a softer version of computer science.", truth: "It is different, not softer. It focuses on how organisations use technology, which needs both technical and people skills." },
    { myth: "It is only about databases.", truth: "Databases are one tool. The job is to find the best way for a whole organisation to use information." }
  ],
  leads: [
    { job: "Systems analyst", day: "You talk with staff about what they struggle with, then plan the system that would fix it." },
    { job: "IT consultant", day: "You visit different clients, study how they use technology and advise on what to change and in what order." },
    { job: "Business analyst", day: "You study how a business works in numbers and processes and write what should change and why." },
    { job: "Project coordinator", day: "You keep a technology project on track by planning tasks, tracking progress and talking to everyone involved." }
  ],
  gate: "Most roles are open to graduates, with extra certificates in areas such as project work or data. Government roles may add checks. Ask what graduates did.",
  ask: [
    "How is the degree shared between business and technology?",
    "Do students work with real organisations on projects?",
    "How much programming do I need to do?",
    "Which jobs do graduates usually get in their first year?"
  ],
  rubric: [
    { k: "need", name: "Starting with the need", lo: "Picks the shiny features.", mid: "Picks some needed items and some extras.", hi: "Picks the items that solve what staff actually asked for." },
    { k: "budget", name: "Spending the budget", lo: "Overspends or leaves many points unused.", mid: "Stays inside the budget but spends on extras.", hi: "Fits all the must-have items first, then spends what is left on extras." },
    { k: "explain", name: "Explaining to the client", lo: "Lists the picks only.", mid: "Gives a reason for some picks.", hi: "Gives each pick a reason the clinic would understand, including what you left out." }
  ]
};
window.TRY_GUIDE["game-development"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Programming: movement and score", h: 2 }, { k: "lecture", t: "Game design: what makes a game fun", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lab", t: "Coding lab: make a character jump", h: 3 }, { k: "studio", t: "Digital art: draw a character sheet", h: 3 }, { k: "study", t: "Playtest a classmate's game", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lecture", t: "Game design tutorial", h: 2 }, { k: "seminar", t: "Play and take apart a short game", h: 2 } ] },
    { d: "Thu", blocks: [ { k: "project", t: "Team: build a one-level game", h: 4 }, { k: "studio", t: "Digital art: animate a coin", h: 2 }, { k: "study", t: "Write your game's rules", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "Programming tutorial", h: 2 }, { k: "study", t: "Fix the bugs players found", h: 1 } ] }
  ],
  hard: [
    "A game needs code, art and rules to work together, and weak points in any one spoil the game.",
    "Your favourite idea might not be fun to play, and playtesters will tell you honestly.",
    "Game jam weeks mean long hours and tight deadlines."
  ],
  enjoy: [
    "You change the rules of a game you play to see if it gets better.",
    "You like both drawing or music and logic, or you want to learn both.",
    "You finish what you start, even when part of it is dull."
  ],
  notFor: [
    "You only want to play games, not spend long hours building and testing them.",
    "You find it hard to take feedback on something you made."
  ],
  myths: [
    { myth: "Game development is mostly playing games.", truth: "You play to learn, but most of your time is coding, fixing bugs and testing small changes." },
    { myth: "You need to be an artist and a coder.", truth: "Teams share the work. You need basic skills in each area and strength in at least one." }
  ],
  leads: [
    { job: "Game developer", day: "You code how the game behaves, such as movement and score, test it and fix bugs that players report." },
    { job: "Level designer", day: "You build the places and challenges players move through, then watch people play and adjust the difficulty." },
    { job: "Game artist", day: "You draw or model characters and scenes, and change them until they look right and run well in the game." },
    { job: "Quality tester", day: "You play the same part many times in different ways to find bugs and write exactly how to repeat each one." }
  ],
  gate: "Studios mostly hire from a portfolio of playable games, not only a degree. Build and show finished projects early. Ask what graduates showed.",
  ask: [
    "Do students finish and release small games during the course?",
    "How is the course divided between coding, art and design?",
    "Can I specialise in one area, such as art or code, and when?",
    "What do graduates show in their portfolio to get a first job?"
  ],
  rubric: [
    { k: "trace", name: "Playing it in your head", lo: "Skips the enemy lines.", mid: "Plays most of the lines but misses the enemy rule.", hi: "Plays every line with simple numbers and spots the odd one." },
    { k: "rule", name: "Matching the game's rules", lo: "Does not compare code with the rule.", mid: "Compares for coins but not for enemies.", hi: "Checks each line against what the player should get." },
    { k: "fix", name: "A fix that feels right", lo: "Deletes the line and moves on.", mid: "Changes the line but the game gives no penalty.", hi: "Changes the line so touching an enemy costs the player something." }
  ]
};
window.TRY_GUIDE["network-engineering"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "Networking basics: addresses and routes", h: 2 }, { k: "lecture", t: "Computer basics: how devices connect", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lab", t: "Lab: connect two computers with a cable", h: 3 }, { k: "lecture", t: "Programming: simple scripts", h: 2 }, { k: "study", t: "Draw a network map from memory", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "lab", t: "Lab: set up a Wi-Fi access point", h: 3 }, { k: "seminar", t: "Why networks go down", h: 1 } ] },
    { d: "Thu", blocks: [ { k: "project", t: "Team: design a network for a small office", h: 4 }, { k: "lecture", t: "Networking tutorial", h: 2 }, { k: "study", t: "Write your fault-finding checklist", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "Computer basics tutorial", h: 2 }, { k: "study", t: "Test your cabling labels", h: 1 } ] }
  ],
  hard: [
    "You cannot see data travelling, so you must picture it from diagrams and test results.",
    "Many small settings must all be right, and one wrong address can break the whole link.",
    "When a network fails, people are waiting, so you learn to work calmly under pressure."
  ],
  enjoy: [
    "You wonder what happens between pressing send and the message arriving.",
    "You like fixing the family Wi-Fi or helping a friend whose connection is slow.",
    "You like a method where you test one step at a time to find the fault."
  ],
  notFor: [
    "You dislike a job where the work is mostly invisible and noticed only when it breaks.",
    "You do not enjoy detailed checking and working to a strict method."
  ],
  myths: [
    { myth: "Network engineers just set up Wi-Fi.", truth: "Wi-Fi is a small part. They plan and protect the links between buildings, cloud services and data centres." },
    { myth: "The internet is a cloud and has no machines.", truth: "It is made of real cables, switches and computers, and engineers look after them." }
  ],
  leads: [
    { job: "Network engineer", day: "You plan and set up the links that connect a company's offices and computers, and fix them when they fail." },
    { job: "Systems administrator", day: "You look after servers and user accounts, add new staff, install updates and fix problems when people call." },
    { job: "Cloud engineer", day: "You build and watch services that run in big remote data centres and make sure they stay fast and available." },
    { job: "Security technician", day: "You set up and check the locks on a network, such as firewalls and access rules, and respond to alerts." }
  ],
  gate: "Network roles often use extra industry certificates that employers value. Ask what graduates did and check the official awarding bodies.",
  ask: [
    "How much hands-on lab time with real network equipment is there?",
    "Does the course prepare students for industry certificates?",
    "How much of the degree covers cloud services and security?",
    "Do students look after a real network, such as the campus, as part of a project?"
  ],
  rubric: [
    { k: "step", name: "Testing step by step", lo: "Guesses that the whole network is bad.", mid: "Tests some steps but not in order.", hi: "Tests from the device outward to the internet, in order." },
    { k: "clues", name: "Using the clues", lo: "Focuses on clues that do not matter, such as time of day.", mid: "Uses one strong clue only.", hi: "Combines the weak signal, one floor and fast wired computers." },
    { k: "rule", name: "Ruling out the rest", lo: "Names a cause without checking others.", mid: "Rules out one other cause.", hi: "Explains why the router and the whole company are not the cause." }
  ]
};
window.TRY_GUIDE["web-development"] = {
  v: 1,
  week: [
    { d: "Mon", blocks: [ { k: "lecture", t: "HTML and CSS: page structure and style", h: 2 }, { k: "lecture", t: "Design basics: colour and layout", h: 2 } ] },
    { d: "Tue", blocks: [ { k: "lab", t: "Coding lab: build a personal page", h: 3 }, { k: "lecture", t: "Programming: make a button work", h: 2 }, { k: "study", t: "Make your page work on a phone", h: 2 } ] },
    { d: "Wed", blocks: [ { k: "studio", t: "Design studio: sketch a page layout", h: 3 }, { k: "seminar", t: "Websites people cannot use", h: 1 } ] },
    { d: "Thu", blocks: [ { k: "project", t: "Team: build a website for a local shop", h: 4 }, { k: "lecture", t: "Programming tutorial", h: 2 }, { k: "study", t: "Check your page with a screen reader", h: 2 } ] },
    { d: "Fri", blocks: [ { k: "lecture", t: "Design basics tutorial", h: 2 }, { k: "study", t: "Tidy your page's code", h: 1 } ] }
  ],
  hard: [
    "A page looks different on every screen and browser, so you must test it in many places.",
    "Design and code are two skills, and you need some of each.",
    "The tools change often, so you must keep learning after the course."
  ],
  enjoy: [
    "You notice when a website is hard to use and think of how to fix it.",
    "You like seeing your change on the screen the moment you save.",
    "You care about how things look and how they work."
  ],
  notFor: [
    "You want to work only on invisible code and not on how things look to people.",
    "You do not like small details such as spacing, spelling and small differences between screens."
  ],
  myths: [
    { myth: "Web developers just copy templates.", truth: "Templates help, but real work means building features, fixing bugs and making sites fast and usable for everyone." },
    { myth: "Websites are easy so the degree is easy.", truth: "Modern sites involve programming, data, security and design, and you must also test for people with different needs." }
  ],
  leads: [
    { job: "Front-end developer", day: "You code the part of a website that people see and touch, then test it on phones and laptops." },
    { job: "Full-stack developer", day: "You build both what the user sees and the hidden part that stores data, and connect the two." },
    { job: "Web designer", day: "You plan the look and feel of pages, draw layouts and work with developers so the design is built well." },
    { job: "Accessibility specialist", day: "You test sites with tools such as screen readers and advise how to make them usable for people with different needs." }
  ],
  gate: "Web work is usually open to graduates with a portfolio of real sites. Show finished projects early and ask what graduates did.",
  ask: [
    "Do students build and publish real websites during the course?",
    "How much is design and how much is programming?",
    "Is accessibility taught, so sites work for everyone?",
    "How do you help students keep up when web tools change?"
  ],
  rubric: [
    { k: "read", name: "Reading the condition", lo: "Does not read the if line aloud.", mid: "Reads the condition but not the message.", hi: "Reads the condition and the message together and spots the mismatch." },
    { k: "match", name: "Matching code and goal", lo: "Says the code is wrong in general.", mid: "Notices one message is wrong but names the wrong line.", hi: "Names the line that shows the wrong greeting before twelve." },
    { k: "fix", name: "A clean fix", lo: "Rewrites the whole program.", mid: "Changes the right line but breaks the else part.", hi: "Changes only the one line and checks both morning and afternoon." }
  ]
};
