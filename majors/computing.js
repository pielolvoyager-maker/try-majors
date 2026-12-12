// Tryversity v3 majors: computing (generated, plain data)
TRY_MAJORS.majors.push(
{
 "id": "computer-science",
 "name": "Computer Science",
 "faculty": "computing",
 "riasec": [
  "I",
  "R"
 ],
 "years": "About 4 years",
 "oneLine": "Learning how computers think, and writing programs that solve problems.",
 "whatYouDo": [
  "Write code that solves problems",
  "Learn how data is stored and searched",
  "Test programs and fix bugs"
 ],
 "explainer": [
  {
   "t": "Think",
   "say": "Computer scientists break big problems into small steps a computer can follow.",
   "icon": "brain"
  },
  {
   "t": "Code",
   "say": "Steps are written as code, line by line.",
   "icon": "code"
  },
  {
   "t": "Debug",
   "say": "Every program has bugs. Finding them is part of the job.",
   "icon": "gear"
  }
 ],
 "school": [
  "Maths",
  "Computer science",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Programming",
     "what": "Writing code.",
     "do": "You write small programs.",
     "q": "What does a loop do?"
    },
    {
     "n": "Discrete maths",
     "what": "Maths for computing.",
     "do": "You study logic and sets.",
     "q": "What does AND mean in logic?"
    },
    {
     "n": "Computer basics",
     "what": "How computers work.",
     "do": "You learn about memory and processors.",
     "q": "What does a processor do?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Data structures",
     "what": "Ways to store data.",
     "do": "You build lists and trees.",
     "q": "Why use a list instead of loose items?"
    },
    {
     "n": "Algorithms",
     "what": "Step-by-step methods.",
     "do": "You compare how fast methods run.",
     "q": "How do you find a name in a sorted list?"
    },
    {
     "n": "Databases",
     "what": "Storing lots of data.",
     "do": "You design tables.",
     "q": "Why use a table for students?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Projects",
   "subs": [
    {
     "n": "Operating systems",
     "what": "How computers share resources.",
     "do": "You study how programs run together.",
     "q": "Why can many apps run at once?"
    },
    {
     "n": "Software projects",
     "what": "Teamwork on code.",
     "do": "You build an app with a team.",
     "q": "How do teams share code?"
    },
    {
     "n": "Special topics",
     "what": "Choose an area like AI or security.",
     "do": "You explore one area deeply.",
     "q": "Which area excites you most?"
    }
   ]
  }
 ],
 "mentor": [
  "Developer Yara",
  "Software developer (fictional)"
 ],
 "task": {
  "type": "code",
  "setup": "You are writing a program that adds up a list of 3 test scores and prints the average. One line is wrong.",
  "rule": "Read each line the way a computer does: exactly as written, in order.",
  "lines": [
   "total = 0",
   "for each score in scores:",
   "  total = total + score",
   "average = total * 3",
   "print average"
  ],
  "bug": 3,
  "why": "The average should divide the total by the number of scores, not multiply.",
  "fix": "Change the line to: average = total / 3"
 },
 "day": [
  "Write and test new code",
  "Fix bugs reported by users",
  "Meet teammates to plan the next step"
 ],
 "careers": [
  "Software developer",
  "Systems programmer",
  "Researcher",
  "Technical lead"
 ],
 "next": [
  "software-engineering",
  "artificial-intelligence",
  "cybersecurity"
 ]
},
{
 "id": "software-engineering",
 "name": "Software Engineering",
 "faculty": "computing",
 "riasec": [
  "I",
  "R"
 ],
 "years": "About 4 years",
 "oneLine": "Building apps and websites that real people use, with teamwork and careful testing.",
 "whatYouDo": [
  "Plan what an app should do",
  "Write and test code with a team",
  "Update the app as users give feedback"
 ],
 "explainer": [
  {
   "t": "Plan",
   "say": "Teams decide what the app should do before they build it.",
   "icon": "book"
  },
  {
   "t": "Build",
   "say": "Developers write code in small pieces and test each one.",
   "icon": "code"
  },
  {
   "t": "Improve",
   "say": "User feedback shapes the next version.",
   "icon": "users"
  }
 ],
 "school": [
  "Maths",
  "Computer science",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Programming",
     "what": "Writing code.",
     "do": "You write small programs.",
     "q": "What is a variable?"
    },
    {
     "n": "Maths for computing",
     "what": "Logic and numbers.",
     "do": "You study sets and logic.",
     "q": "What does IF mean in code?"
    },
    {
     "n": "Web basics",
     "what": "How websites work.",
     "do": "You build a simple page.",
     "q": "What does a browser do?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Software design",
     "what": "Planning how code fits together.",
     "do": "You draw plans for apps.",
     "q": "Why split code into parts?"
    },
    {
     "n": "Testing",
     "what": "Checking code works.",
     "do": "You write tests.",
     "q": "What is a test case?"
    },
    {
     "n": "Databases",
     "what": "Storing data.",
     "do": "You design tables.",
     "q": "How would you store a list of orders?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Team project",
   "subs": [
    {
     "n": "Project management",
     "what": "Working in teams.",
     "do": "You plan sprints.",
     "q": "What is a sprint?"
    },
    {
     "n": "Security basics",
     "what": "Keeping apps safe.",
     "do": "You learn common risks.",
     "q": "Why check user input?"
    },
    {
     "n": "Capstone project",
     "what": "A real app.",
     "do": "You build and release an app.",
     "q": "How do you know the app is ready?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Ali",
  "Lead developer (fictional)"
 ],
 "task": {
  "type": "code",
  "setup": "You are building a shopping cart for a fictional school shop. The cart should add the price of each item. One line is wrong.",
  "rule": "Programs do exactly what you write, even when it is not what you meant.",
  "lines": [
   "total = 0",
   "for each item in cart:",
   "  total = total + item.price",
   "  total = 0",
   "show total"
  ],
  "bug": 3,
  "why": "This line resets the total to zero inside the loop, so only the last item counts.",
  "fix": "Delete the line that sets total to 0 inside the loop"
 },
 "day": [
  "Daily team meeting",
  "Write and review code",
  "Test and release an update"
 ],
 "careers": [
  "Software engineer",
  "Mobile app developer",
  "Quality engineer",
  "Product engineer"
 ],
 "next": [
  "computer-science",
  "web-development",
  "information-systems"
 ]
},
{
 "id": "cybersecurity",
 "name": "Cybersecurity",
 "faculty": "computing",
 "riasec": [
  "I",
  "R"
 ],
 "years": "About 4 years",
 "oneLine": "Protecting people, apps and networks from hackers, scams and mistakes.",
 "whatYouDo": [
  "Look for weak spots before attackers do",
  "Watch systems for odd behaviour",
  "Teach people how to stay safe online"
 ],
 "explainer": [
  {
   "t": "Defend",
   "say": "Security teams protect accounts, files and networks.",
   "icon": "shield"
  },
  {
   "t": "Watch",
   "say": "Alerts and logs show when something odd happens.",
   "icon": "chart"
  },
  {
   "t": "Teach",
   "say": "Many problems start with a person clicking a bad link, so training helps.",
   "icon": "users"
  }
 ],
 "school": [
  "Maths",
  "Computer science",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Programming",
     "what": "Writing code.",
     "do": "You write small programs.",
     "q": "What is a function?"
    },
    {
     "n": "Networks",
     "what": "How devices talk.",
     "do": "You study how data travels.",
     "q": "What does an IP address do?"
    },
    {
     "n": "Maths for security",
     "what": "Logic and codes.",
     "do": "You study simple ciphers.",
     "q": "What is a secret key?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Operating systems",
     "what": "How computers run.",
     "do": "You study users and permissions.",
     "q": "Why give users limited rights?"
    },
    {
     "n": "Cryptography",
     "what": "Secret codes.",
     "do": "You study how data is scrambled.",
     "q": "Why scramble a password?"
    },
    {
     "n": "Network security",
     "what": "Protecting networks.",
     "do": "You set up safe rules.",
     "q": "What does a firewall do?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Practice",
   "subs": [
    {
     "n": "Ethical hacking",
     "what": "Testing with permission.",
     "do": "You test systems in a safe lab.",
     "q": "Why get permission first?"
    },
    {
     "n": "Incident response",
     "what": "Reacting to problems.",
     "do": "You practise a plan.",
     "q": "What do you do first when a problem starts?"
    },
    {
     "n": "Capstone project",
     "what": "A security study.",
     "do": "You protect a made-up network.",
     "q": "How do you rank risks?"
    }
   ]
  }
 ],
 "mentor": [
  "Analyst Mona",
  "Security analyst (fictional)"
 ],
 "task": {
  "type": "diagnose",
  "setup": "You are a security analyst. Karim, a fictional student, got an email asking him to verify his school account. Decide if it is safe.",
  "rule": "Check small details. Scam messages often hide in plain sight.",
  "clues": [
   {
    "label": "Link",
    "finding": "Goes to a different website than the school's.",
    "key": true
   },
   {
    "label": "Greeting",
    "finding": "Uses his name.",
    "key": false
   },
   {
    "label": "Sender address",
    "finding": "Looks like the school but one letter is different.",
    "key": true
   },
   {
    "label": "Logo",
    "finding": "Looks normal.",
    "key": false
   },
   {
    "label": "Message tone",
    "finding": "Urgent, says the account will close today.",
    "key": true
   }
  ],
  "choices": [
   {
    "text": "It is likely a scam, do not click and report it",
    "correct": true,
    "why": "A look-alike address, a rush and a different link are strong signs of a scam."
   },
   {
    "text": "Click the link to check if it is real",
    "correct": false,
    "why": "Clicking can be exactly what the scammer wants."
   },
   {
    "text": "It is safe because it has the logo",
    "correct": false,
    "why": "Logos are easy to copy."
   }
  ]
 },
 "day": [
  "Check alerts from the night",
  "Test an app for weak spots",
  "Run a short training for staff"
 ],
 "careers": [
  "Security analyst",
  "Penetration tester",
  "Incident responder",
  "Security trainer"
 ],
 "next": [
  "network-engineering",
  "computer-science",
  "information-systems"
 ]
},
{
 "id": "data-science",
 "name": "Data Science",
 "faculty": "computing",
 "riasec": [
  "I",
  "C"
 ],
 "years": "About 4 years",
 "oneLine": "Finding patterns in data to answer questions and help people make better choices.",
 "whatYouDo": [
  "Clean and organise data",
  "Look for patterns with charts and simple models",
  "Explain what the data shows in plain words"
 ],
 "explainer": [
  {
   "t": "Collect",
   "say": "Data comes from surveys, sensors and apps.",
   "icon": "chart"
  },
  {
   "t": "Clean",
   "say": "Messy data is fixed so it can be trusted.",
   "icon": "gear"
  },
  {
   "t": "Explain",
   "say": "Clear charts and words help people act on what the data shows.",
   "icon": "megaphone"
  }
 ],
 "school": [
  "Maths",
  "Computer science",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Programming",
     "what": "Writing code.",
     "do": "You write small programs.",
     "q": "What is a list?"
    },
    {
     "n": "Statistics",
     "what": "Understanding data.",
     "do": "You study averages and spread.",
     "q": "What does an average hide?"
    },
    {
     "n": "Maths",
     "what": "Algebra and more.",
     "do": "You solve problems.",
     "q": "What does a graph show?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Data wrangling",
     "what": "Cleaning data.",
     "do": "You fix gaps and errors.",
     "q": "What do you do with a missing value?"
    },
    {
     "n": "Machine learning",
     "what": "Computers that learn patterns.",
     "do": "You train simple models.",
     "q": "Why train on examples?"
    },
    {
     "n": "Visualisation",
     "what": "Drawing data.",
     "do": "You build clear charts.",
     "q": "When does a line chart help?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Projects",
   "subs": [
    {
     "n": "Big data",
     "what": "Large data sets.",
     "do": "You study how to handle huge files.",
     "q": "Why is big data hard?"
    },
    {
     "n": "Ethics",
     "what": "Using data fairly.",
     "do": "You discuss privacy.",
     "q": "Whose data is it?"
    },
    {
     "n": "Capstone project",
     "what": "A data study.",
     "do": "You answer a question with data.",
     "q": "How do you check you answered the question?"
    }
   ]
  }
 ],
 "mentor": [
  "Analyst Reem",
  "Data scientist (fictional)"
 ],
 "task": {
  "type": "code",
  "setup": "You are computing the average temperature from 4 readings in a fictional weather study. One line is wrong.",
  "rule": "Test your code with small numbers you can check by hand.",
  "lines": [
   "readings = [20, 22, 24, 26]",
   "total = sum(readings)",
   "count = 5",
   "average = total / count",
   "print average"
  ],
  "bug": 2,
  "why": "There are 4 readings, so count should be 4.",
  "fix": "Change the line to: count = 4"
 },
 "day": [
  "Clean new data",
  "Build charts and models",
  "Share findings with a team"
 ],
 "careers": [
  "Data scientist",
  "Data analyst",
  "Machine learning engineer",
  "Business analyst"
 ],
 "next": [
  "statistics",
  "artificial-intelligence",
  "information-systems"
 ]
},
{
 "id": "artificial-intelligence",
 "name": "Artificial Intelligence",
 "faculty": "computing",
 "riasec": [
  "I",
  "R"
 ],
 "years": "About 4 years",
 "oneLine": "Teaching computers to spot patterns, understand language and make helpful predictions.",
 "whatYouDo": [
  "Collect and prepare examples",
  "Train and test AI models",
  "Check models for mistakes and unfairness"
 ],
 "explainer": [
  {
   "t": "Examples",
   "say": "AI learns from many examples, like pictures with labels.",
   "icon": "camera"
  },
  {
   "t": "Train",
   "say": "A model adjusts itself to match the patterns in the data.",
   "icon": "brain"
  },
  {
   "t": "Test",
   "say": "The model is tested on new examples it has never seen.",
   "icon": "chart"
  }
 ],
 "school": [
  "Maths",
  "Computer science",
  "Physics"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Programming",
     "what": "Writing code.",
     "do": "You write small programs.",
     "q": "What is a function?"
    },
    {
     "n": "Maths for AI",
     "what": "Algebra and probability.",
     "do": "You study chance and vectors.",
     "q": "What does probability mean?"
    },
    {
     "n": "Logic",
     "what": "Reasoning with rules.",
     "do": "You solve logic puzzles.",
     "q": "What does a rule look like?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Machine learning",
     "what": "Learning from data.",
     "do": "You train simple models.",
     "q": "What is a training set?"
    },
    {
     "n": "Neural networks",
     "what": "Layers that learn.",
     "do": "You build small networks.",
     "q": "Why have many layers?"
    },
    {
     "n": "Language and vision",
     "what": "AI for text and pictures.",
     "do": "You test models.",
     "q": "How does a model read a sentence?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Applied AI",
   "subs": [
    {
     "n": "AI ethics",
     "what": "Fair and safe AI.",
     "do": "You discuss bias.",
     "q": "How can data be unfair?"
    },
    {
     "n": "Robotics and agents",
     "what": "AI that acts.",
     "do": "You build a simple agent.",
     "q": "What does an agent decide?"
    },
    {
     "n": "Capstone project",
     "what": "An AI project.",
     "do": "You build and test a model.",
     "q": "How do you know it works?"
    }
   ]
  }
 ],
 "mentor": [
  "Dr Hind",
  "AI researcher (fictional)"
 ],
 "task": {
  "type": "experiment",
  "setup": "You are testing a fictional AI that tells cats from dogs. You want to know if more training pictures help.",
  "rule": "A fair test changes one thing only. Everything else stays the same.",
  "vars": [
   {
    "label": "Number of training pictures",
    "role": "change"
   },
   {
    "label": "Accuracy on new pictures",
    "role": "measure"
   },
   {
    "label": "Same type of model",
    "role": "keep"
   },
   {
    "label": "Same test pictures",
    "role": "keep"
   }
  ]
 },
 "day": [
  "Prepare data",
  "Train and test a model",
  "Review mistakes with the team"
 ],
 "careers": [
  "AI engineer",
  "Machine learning engineer",
  "Research scientist",
  "Prompt and product designer"
 ],
 "next": [
  "data-science",
  "mechatronics",
  "computer-science"
 ]
},
{
 "id": "computer-engineering",
 "name": "Computer Engineering",
 "faculty": "computing",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 4 to 5 years",
 "oneLine": "Designing the chips, boards and software that make computers and devices work.",
 "whatYouDo": [
  "Design circuits and chips",
  "Write code that controls hardware",
  "Test devices until they work reliably"
 ],
 "explainer": [
  {
   "t": "Chip",
   "say": "Computer engineers design the tiny chips inside phones and laptops.",
   "icon": "chip"
  },
  {
   "t": "Code",
   "say": "Small programs tell the hardware what to do.",
   "icon": "code"
  },
  {
   "t": "Test",
   "say": "Every device is tested for speed, heat and reliability.",
   "icon": "flask"
  }
 ],
 "school": [
  "Maths",
  "Physics",
  "Computer science"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Programming",
     "what": "Writing code.",
     "do": "You write small programs.",
     "q": "What is a variable?"
    },
    {
     "n": "Circuits",
     "what": "Basic electronics.",
     "do": "You build simple circuits.",
     "q": "What does a switch do?"
    },
    {
     "n": "Maths",
     "what": "Algebra and logic.",
     "do": "You solve problems.",
     "q": "What does 1 and 0 mean in logic?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Digital logic",
     "what": "Circuits that decide.",
     "do": "You design simple logic circuits.",
     "q": "How does a circuit add 1 plus 1?"
    },
    {
     "n": "Computer architecture",
     "what": "How computers are built.",
     "do": "You study memory and processors.",
     "q": "Why have different memories?"
    },
    {
     "n": "Embedded systems",
     "what": "Computers inside devices.",
     "do": "You program small boards.",
     "q": "How does code read a button?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Specialisation",
   "subs": [
    {
     "n": "Networks",
     "what": "Linking devices.",
     "do": "You study how data moves.",
     "q": "What is a packet?"
    },
    {
     "n": "Signal processing",
     "what": "Working with signals.",
     "do": "You filter sound and images.",
     "q": "How does noise get removed?"
    },
    {
     "n": "Capstone project",
     "what": "A team build.",
     "do": "You design a device.",
     "q": "How do you test hardware?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Tarek",
  "Hardware engineer (fictional)"
 ],
 "task": {
  "type": "build",
  "setup": "You are a computer engineer setting up a fictional smart-home sensor board that runs on a small battery.",
  "rule": "Hardware has limits. Good settings balance speed and battery life.",
  "sliders": [
   {
    "id": "rate",
    "label": "Readings per minute",
    "unit": "per min",
    "min": 1,
    "max": 60,
    "step": 1,
    "start": 40
   },
   {
    "id": "bright",
    "label": "Screen brightness",
    "unit": "level",
    "min": 1,
    "max": 10,
    "step": 1,
    "start": 9
   }
  ],
  "rules": [
   {
    "slider": "rate",
    "op": "<=",
    "value": 12,
    "ok": "Battery use is within the limit.",
    "fail": "Too many readings drain the battery."
   },
   {
    "slider": "bright",
    "op": "<=",
    "value": 5,
    "ok": "Dim enough to save power.",
    "fail": "Too bright for this battery."
   }
  ]
 },
 "day": [
  "Test a circuit board",
  "Debug firmware",
  "Work with the software team"
 ],
 "careers": [
  "Hardware engineer",
  "Embedded engineer",
  "Chip designer",
  "Test engineer"
 ],
 "next": [
  "electrical-engineering",
  "mechatronics",
  "software-engineering"
 ]
},
{
 "id": "information-systems",
 "name": "Information Systems",
 "faculty": "computing",
 "riasec": [
  "C",
  "E"
 ],
 "years": "About 4 years",
 "oneLine": "Using technology to help organisations run better: the link between business and computers.",
 "whatYouDo": [
  "Find out what a team needs",
  "Choose and set up the right tools",
  "Train people to use them"
 ],
 "explainer": [
  {
   "t": "Ask",
   "say": "Information systems people ask how a team works and where it struggles.",
   "icon": "users"
  },
  {
   "t": "Choose",
   "say": "They compare tools by cost, ease and fit.",
   "icon": "chart"
  },
  {
   "t": "Support",
   "say": "After launch they train staff and fix issues.",
   "icon": "gear"
  }
 ],
 "school": [
  "Maths",
  "Computer science",
  "Business"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Business basics",
     "what": "How companies work.",
     "do": "You learn the main parts.",
     "q": "What does a company sell?"
    },
    {
     "n": "Programming",
     "what": "Writing code.",
     "do": "You write small programs.",
     "q": "What is a loop?"
    },
    {
     "n": "Databases",
     "what": "Storing data.",
     "do": "You design simple tables.",
     "q": "Why use a table?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Systems analysis",
     "what": "Finding needs.",
     "do": "You interview users.",
     "q": "What question would you ask first?"
    },
    {
     "n": "Project management",
     "what": "Planning work.",
     "do": "You plan tasks and time.",
     "q": "What is a milestone?"
    },
    {
     "n": "Business intelligence",
     "what": "Using data in decisions.",
     "do": "You build dashboards.",
     "q": "What is a dashboard?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "IT governance",
     "what": "Rules for technology.",
     "do": "You study risks and rules.",
     "q": "Why have rules for data?"
    },
    {
     "n": "Cloud services",
     "what": "Using shared computers.",
     "do": "You compare services.",
     "q": "What is the cloud?"
    },
    {
     "n": "Capstone project",
     "what": "A consultancy project.",
     "do": "You solve a made-up business problem.",
     "q": "How do you present your solution?"
    }
   ]
  }
 ],
 "mentor": [
  "Consultant Rima",
  "Systems analyst (fictional)"
 ],
 "task": {
  "type": "plan",
  "setup": "You are an analyst choosing upgrades for a fictional clinic. You have 100 budget points to spend.",
  "rule": "Fix what staff need most first. Nice extras come after.",
  "budget": 100,
  "unit": "points",
  "items": [
   {
    "label": "Printer replacement",
    "cost": 10,
    "must": true,
    "why": "The old one breaks daily."
   },
   {
    "label": "Staff training",
    "cost": 20,
    "must": true,
    "why": "Tools only help when people can use them."
   },
   {
    "label": "Appointment booking system",
    "cost": 40,
    "must": true,
    "why": "Patients wait too long on the phone."
   },
   {
    "label": "Animated welcome screen",
    "cost": 30,
    "must": false,
    "why": "Not what staff asked for."
   },
   {
    "label": "New office chairs",
    "cost": 25,
    "must": false,
    "why": "Comfort matters but is not the problem."
   },
   {
    "label": "Backup for patient records",
    "cost": 25,
    "must": true,
    "why": "Losing records would be serious."
   }
  ]
 },
 "day": [
  "Meet staff to learn their needs",
  "Test a new tool",
  "Write a short guide"
 ],
 "careers": [
  "Systems analyst",
  "IT consultant",
  "Business analyst",
  "Project coordinator"
 ],
 "next": [
  "data-science",
  "business-administration",
  "software-engineering"
 ]
},
{
 "id": "game-development",
 "name": "Game Development",
 "faculty": "computing",
 "riasec": [
  "A",
  "R"
 ],
 "years": "About 3 to 4 years",
 "oneLine": "Making video games: the code, the art, the sound and the rules that make them fun.",
 "whatYouDo": [
  "Design how a game plays",
  "Write the code for characters and levels",
  "Test with players and improve"
 ],
 "explainer": [
  {
   "t": "Idea",
   "say": "Games start with a simple idea: jump, race, build or solve.",
   "icon": "brain"
  },
  {
   "t": "Build",
   "say": "Code, art and music are made and joined together.",
   "icon": "code"
  },
  {
   "t": "Play",
   "say": "Players test the game and say what is fun or confusing.",
   "icon": "users"
  }
 ],
 "school": [
  "Maths",
  "Computer science",
  "Art"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Programming",
     "what": "Writing code.",
     "do": "You write small programs.",
     "q": "What is a loop?"
    },
    {
     "n": "Game design",
     "what": "Rules and fun.",
     "do": "You design a small game on paper.",
     "q": "What makes a game fun?"
    },
    {
     "n": "Digital art",
     "what": "Drawing for games.",
     "do": "You make simple sprites.",
     "q": "Why do characters need clear shapes?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Game engines",
     "what": "Tools that run games.",
     "do": "You build levels.",
     "q": "What does an engine do?"
    },
    {
     "n": "Maths for games",
     "what": "Vectors and physics.",
     "do": "You move objects with code.",
     "q": "How do you make a ball bounce?"
    },
    {
     "n": "Sound and story",
     "what": "Music and plot.",
     "do": "You add sound and a story.",
     "q": "How does music change a mood?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Studio project",
   "subs": [
    {
     "n": "Team production",
     "what": "Working in a team.",
     "do": "You plan tasks.",
     "q": "What does a producer do?"
    },
    {
     "n": "Testing",
     "what": "Finding bugs.",
     "do": "You test with players.",
     "q": "How do you ask for honest feedback?"
    },
    {
     "n": "Capstone game",
     "what": "A finished game.",
     "do": "You release a small game.",
     "q": "What would you improve next?"
    }
   ]
  }
 ],
 "mentor": [
  "Designer Jad",
  "Game developer (fictional)"
 ],
 "task": {
  "type": "code",
  "setup": "You are coding a fictional game where a player earns 10 points for each coin. One line is wrong.",
  "rule": "Test your code by playing it in your head with simple numbers.",
  "lines": [
   "score = 0",
   "when player touches coin:",
   "  score = score + 10",
   "when player touches enemy:",
   "  score = score + 10"
  ],
  "bug": 4,
  "why": "Touching an enemy should not give points. It should reduce lives or end the round.",
  "fix": "Change the line to: lives = lives - 1"
 },
 "day": [
  "Playtest a new level",
  "Fix bugs and polish",
  "Plan features with the team"
 ],
 "careers": [
  "Game developer",
  "Level designer",
  "Game artist",
  "Quality tester"
 ],
 "next": [
  "computer-science",
  "animation",
  "ux-design"
 ]
},
{
 "id": "network-engineering",
 "name": "Network Engineering",
 "faculty": "computing",
 "riasec": [
  "R",
  "C"
 ],
 "years": "About 3 to 4 years",
 "oneLine": "Building and caring for the networks that connect computers, phones and the internet.",
 "whatYouDo": [
  "Plan and set up networks",
  "Watch traffic and fix problems",
  "Keep the network secure and fast"
 ],
 "explainer": [
  {
   "t": "Connect",
   "say": "Network engineers link computers with cables, Wi-Fi and routers.",
   "icon": "globe"
  },
  {
   "t": "Watch",
   "say": "Tools show if any link is slow or down.",
   "icon": "chart"
  },
  {
   "t": "Fix",
   "say": "When a problem appears, they trace where it starts.",
   "icon": "gear"
  }
 ],
 "school": [
  "Maths",
  "Computer science",
  "Physics"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Computer basics",
     "what": "How computers work.",
     "do": "You learn the parts.",
     "q": "What is a processor?"
    },
    {
     "n": "Networking basics",
     "what": "How devices talk.",
     "do": "You build a small network.",
     "q": "What does a router do?"
    },
    {
     "n": "Programming",
     "what": "Writing code.",
     "do": "You write small scripts.",
     "q": "What is a script?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Routing and switching",
     "what": "Moving data.",
     "do": "You configure devices.",
     "q": "Why do routers have tables?"
    },
    {
     "n": "Network security",
     "what": "Keeping networks safe.",
     "do": "You set up firewalls.",
     "q": "What does a firewall block?"
    },
    {
     "n": "Wireless",
     "what": "Wi-Fi and mobile.",
     "do": "You study signals.",
     "q": "Why does Wi-Fi get weaker with distance?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Practice",
   "subs": [
    {
     "n": "Cloud networking",
     "what": "Networks in the cloud.",
     "do": "You build virtual networks.",
     "q": "What is a virtual network?"
    },
    {
     "n": "Troubleshooting",
     "what": "Finding faults.",
     "do": "You practise on made-up faults.",
     "q": "Where do you look first?"
    },
    {
     "n": "Capstone project",
     "what": "A network design.",
     "do": "You plan a school network.",
     "q": "How do you plan for growth?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Walid",
  "Network engineer (fictional)"
 ],
 "task": {
  "type": "diagnose",
  "setup": "You are a network engineer. Staff in a fictional office say the internet is slow. Find the likely cause.",
  "rule": "Test step by step from the device to the internet.",
  "clues": [
   {
    "label": "Internet speed at the router",
    "finding": "Normal.",
    "key": false
   },
   {
    "label": "Wi-Fi signal",
    "finding": "Weak signal on the second floor.",
    "key": true
   },
   {
    "label": "One laptop",
    "finding": "Slow only on the second floor.",
    "key": true
   },
   {
    "label": "Time of day",
    "finding": "Slow all day.",
    "key": false
   },
   {
    "label": "Wired computers",
    "finding": "Fast.",
    "key": true
   }
  ],
  "choices": [
   {
    "text": "The Wi-Fi signal on the second floor is weak",
    "correct": true,
    "why": "Wired and router speeds are fine, so the weak spot is wireless on that floor."
   },
   {
    "text": "The internet company has a problem",
    "correct": false,
    "why": "Router speed and wired computers are fine."
   },
   {
    "text": "All computers need replacing",
    "correct": false,
    "why": "Only the second-floor Wi-Fi is slow."
   }
  ]
 },
 "day": [
  "Check network dashboards",
  "Fix a faulty link",
  "Plan a future upgrade"
 ],
 "careers": [
  "Network engineer",
  "Systems administrator",
  "Cloud engineer",
  "Security technician"
 ],
 "next": [
  "cybersecurity",
  "computer-engineering",
  "information-systems"
 ]
},
{
 "id": "web-development",
 "name": "Web Development",
 "faculty": "computing",
 "riasec": [
  "A",
  "C"
 ],
 "years": "About 3 to 4 years",
 "oneLine": "Building websites and web apps that look good, load fast and work for everyone.",
 "whatYouDo": [
  "Turn designs into working pages",
  "Make sites work on phones and computers",
  "Test and fix problems"
 ],
 "explainer": [
  {
   "t": "Design",
   "say": "Web developers start from a design: layout, colours and buttons.",
   "icon": "palette"
  },
  {
   "t": "Build",
   "say": "They use HTML, CSS and code to make pages come alive.",
   "icon": "code"
  },
  {
   "t": "Test",
   "say": "Pages are tested on phones and different browsers.",
   "icon": "shield"
  }
 ],
 "school": [
  "Maths",
  "Computer science",
  "Art"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "HTML and CSS",
     "what": "The look of pages.",
     "do": "You build simple pages.",
     "q": "What does CSS control?"
    },
    {
     "n": "Programming",
     "what": "Writing code.",
     "do": "You write JavaScript.",
     "q": "What is a function?"
    },
    {
     "n": "Design basics",
     "what": "Layout and colour.",
     "do": "You mock up pages.",
     "q": "Why does spacing matter?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Interactive pages",
     "what": "Pages that respond.",
     "do": "You make buttons and forms.",
     "q": "What happens when a user clicks?"
    },
    {
     "n": "Servers and databases",
     "what": "Saving data.",
     "do": "You build a simple back end.",
     "q": "Where does a form send its data?"
    },
    {
     "n": "Accessibility",
     "what": "Sites for everyone.",
     "do": "You test with a screen reader.",
     "q": "Why do images need descriptions?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Projects",
   "subs": [
    {
     "n": "Web security",
     "what": "Keeping sites safe.",
     "do": "You learn common risks.",
     "q": "Why check form input?"
    },
    {
     "n": "Performance",
     "what": "Making pages fast.",
     "do": "You measure load time.",
     "q": "What slows a page?"
    },
    {
     "n": "Capstone project",
     "what": "A real site.",
     "do": "You build a site for a client.",
     "q": "How do you handle a change request?"
    }
   ]
  }
 ],
 "mentor": [
  "Developer Maha",
  "Web developer (fictional)"
 ],
 "task": {
  "type": "code",
  "setup": "You are coding a fictional website that shows a greeting. If the hour is before 12, it should say Good morning. One line is wrong.",
  "rule": "Read the condition out loud. Does it match what you want?",
  "lines": [
   "hour = current hour",
   "if hour < 12:",
   "  say Good evening",
   "else:",
   "  say Good afternoon"
  ],
  "bug": 2,
  "why": "Before 12 it should say Good morning, not Good evening.",
  "fix": "Change the line to: say Good morning"
 },
 "day": [
  "Build a new page from a design",
  "Test on phone and laptop",
  "Fix issues from the client"
 ],
 "careers": [
  "Front-end developer",
  "Full-stack developer",
  "Web designer",
  "Accessibility specialist"
 ],
 "next": [
  "software-engineering",
  "ux-design",
  "graphic-design"
 ]
}
);
