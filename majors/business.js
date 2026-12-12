// Tryversity v3 majors: business (generated, plain data)
TRY_MAJORS.majors.push(
{
 "id": "accounting",
 "name": "Accounting",
 "faculty": "business",
 "riasec": [
  "C",
  "I"
 ],
 "years": "About 4 years",
 "oneLine": "Keeping track of money in and out of a business so owners can see how it is really doing.",
 "whatYouDo": [
  "Record what a business earns and spends",
  "Check that numbers are correct and honest",
  "Prepare reports that guide decisions"
 ],
 "explainer": [
  {
   "t": "Record",
   "say": "Accountants record every sale, bill and payment.",
   "icon": "book"
  },
  {
   "t": "Check",
   "say": "They check numbers match receipts and bank records.",
   "icon": "scales"
  },
  {
   "t": "Report",
   "say": "Clear reports show whether a business is making or losing money.",
   "icon": "chart"
  }
 ],
 "school": [
  "Maths",
  "Business studies",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Financial accounting",
     "what": "Recording money.",
     "do": "You learn debits and credits.",
     "q": "What is an asset?"
    },
    {
     "n": "Business maths",
     "what": "Numbers for business.",
     "do": "You work with fractions and interest in practice sets.",
     "q": "How do you work out a total with tax?"
    },
    {
     "n": "Business law basics",
     "what": "Rules for companies.",
     "do": "You study contracts.",
     "q": "What is a contract?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Management accounting",
     "what": "Numbers for decisions.",
     "do": "You study costs and budgets.",
     "q": "What is a budget?"
    },
    {
     "n": "Auditing",
     "what": "Checking records.",
     "do": "You test records for errors.",
     "q": "Why check a sample?"
    },
    {
     "n": "Taxation basics",
     "what": "Rules about tax.",
     "do": "You study how tax works.",
     "q": "Why do businesses pay tax?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Financial reporting",
     "what": "Annual reports.",
     "do": "You prepare simple reports.",
     "q": "What does a profit line show?"
    },
    {
     "n": "Accounting software",
     "what": "Using tools.",
     "do": "You work with software.",
     "q": "Why use software for records?"
    },
    {
     "n": "Ethics",
     "what": "Honest work.",
     "do": "You discuss cases.",
     "q": "Why is honesty vital in accounting?"
    }
   ]
  }
 ],
 "mentor": [
  "Accountant Hiba",
  "Accountant (fictional)"
 ],
 "task": {
  "type": "build",
  "setup": "You are an accountant checking a fictional shop's monthly plan. Income and spending must leave room for savings.",
  "rule": "Plans must balance. Spending cannot exceed income.",
  "sliders": [
   {
    "id": "rent",
    "label": "Rent and bills",
    "unit": "units",
    "min": 100,
    "max": 900,
    "step": 10,
    "start": 700
   },
   {
    "id": "stock",
    "label": "Stock purchases",
    "unit": "units",
    "min": 100,
    "max": 900,
    "step": 10,
    "start": 600
   }
  ],
  "rules": [
   {
    "slider": "rent",
    "op": "<=",
    "value": 400,
    "ok": "Fixed costs are manageable.",
    "fail": "Rent and bills take too much."
   },
   {
    "slider": "stock",
    "op": "<=",
    "value": 450,
    "ok": "Stock fits within the plan.",
    "fail": "Too much spent on stock."
   }
  ]
 },
 "day": [
  "Check records and receipts",
  "Prepare reports",
  "Meet the business owner"
 ],
 "careers": [
  "Accountant",
  "Auditor",
  "Tax adviser",
  "Financial controller"
 ],
 "next": [
  "finance",
  "business-administration",
  "information-systems"
 ]
},
{
 "id": "finance",
 "name": "Finance",
 "faculty": "business",
 "riasec": [
  "C",
  "I"
 ],
 "years": "About 4 years",
 "oneLine": "Understanding how money is saved, invested and managed by people, companies and banks.",
 "whatYouDo": [
  "Study how money grows and moves",
  "Compare risks and rewards",
  "Plan budgets and investments"
 ],
 "explainer": [
  {
   "t": "Save",
   "say": "Finance studies how saving and interest make money grow over time.",
   "icon": "coins"
  },
  {
   "t": "Compare",
   "say": "It weighs risk against reward before a choice.",
   "icon": "scales"
  },
  {
   "t": "Plan",
   "say": "Plans help people and firms reach goals.",
   "icon": "chart"
  }
 ],
 "school": [
  "Maths",
  "Economics",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Accounting basics",
     "what": "Recording money.",
     "do": "You learn the basics.",
     "q": "What is profit?"
    },
    {
     "n": "Economics",
     "what": "Prices and choices.",
     "do": "You study supply and demand.",
     "q": "Why do prices change?"
    },
    {
     "n": "Maths for finance",
     "what": "Numbers for money.",
     "do": "You study interest.",
     "q": "How does interest grow over time?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Corporate finance",
     "what": "How firms fund themselves.",
     "do": "You study loans and shares.",
     "q": "What is a share?"
    },
    {
     "n": "Markets",
     "what": "How trading works.",
     "do": "You study how markets function.",
     "q": "Why do prices go up and down?"
    },
    {
     "n": "Risk",
     "what": "Planning for the unknown.",
     "do": "You study insurance and safety nets.",
     "q": "Why spread your risk?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Banking",
     "what": "How banks work.",
     "do": "You study loans and deposits.",
     "q": "How does a bank make money?"
    },
    {
     "n": "Personal finance",
     "what": "Planning for life.",
     "do": "You make a budget.",
     "q": "Why save a little each month?"
    },
    {
     "n": "Capstone project",
     "what": "A case study.",
     "do": "You analyse a made-up company.",
     "q": "How do you judge a company's health?"
    }
   ]
  }
 ],
 "mentor": [
  "Analyst Nadim",
  "Financial analyst (fictional)"
 ],
 "task": {
  "type": "code",
  "setup": "You are writing a fictional spreadsheet formula to find interest on savings of 200 at a rate of one tenth (0.10). One line is wrong.",
  "rule": "In spreadsheets, a wrong sign or operation changes the whole answer.",
  "lines": [
   "savings = 200",
   "rate = 0.10",
   "interest = savings + rate",
   "total = savings + interest",
   "show total"
  ],
  "bug": 2,
  "why": "Interest is savings times the rate, not savings plus the rate.",
  "fix": "Change the line to: interest = savings * rate"
 },
 "day": [
  "Study market news",
  "Build and update a spreadsheet",
  "Present advice to a client"
 ],
 "careers": [
  "Financial analyst",
  "Bank officer",
  "Investment researcher",
  "Financial planner"
 ],
 "next": [
  "accounting",
  "economics",
  "data-science"
 ]
},
{
 "id": "marketing",
 "name": "Marketing",
 "faculty": "business",
 "riasec": [
  "E",
  "A"
 ],
 "years": "About 4 years",
 "oneLine": "Understanding what people want and telling them about products in ways that connect.",
 "whatYouDo": [
  "Study customers and what they care about",
  "Plan campaigns and messages",
  "Check results and improve"
 ],
 "explainer": [
  {
   "t": "Listen",
   "say": "Marketers start by asking what customers want and why.",
   "icon": "users"
  },
  {
   "t": "Create",
   "say": "They craft messages, images and offers to match.",
   "icon": "megaphone"
  },
  {
   "t": "Measure",
   "say": "Results show what worked and what did not.",
   "icon": "chart"
  }
 ],
 "school": [
  "Business studies",
  "English",
  "Art or media"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Principles of marketing",
     "what": "The basics.",
     "do": "You learn the main ideas.",
     "q": "What are the four Ps?"
    },
    {
     "n": "Consumer behaviour",
     "what": "Why people buy.",
     "do": "You study choices.",
     "q": "What makes a person try a new product?"
    },
    {
     "n": "Communication",
     "what": "Clear messages.",
     "do": "You write short copy.",
     "q": "What is a clear headline?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Market research",
     "what": "Finding out.",
     "do": "You design surveys.",
     "q": "How do you ask a fair question?"
    },
    {
     "n": "Digital marketing",
     "what": "Online campaigns.",
     "do": "You plan social posts.",
     "q": "What makes a post get shared?"
    },
    {
     "n": "Branding",
     "what": "Names and looks.",
     "do": "You build a brand idea.",
     "q": "What is a brand promise?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Marketing analytics",
     "what": "Reading results.",
     "do": "You study campaign data.",
     "q": "How do you know a campaign worked?"
    },
    {
     "n": "Advertising",
     "what": "Creating ads.",
     "do": "You plan an ad.",
     "q": "What does an ad need to say?"
    },
    {
     "n": "Capstone campaign",
     "what": "A campaign for a client.",
     "do": "You plan and present a campaign.",
     "q": "How do you pitch to a client?"
    }
   ]
  }
 ],
 "mentor": [
  "Manager Dalal",
  "Marketing manager (fictional)"
 ],
 "task": {
  "type": "design",
  "setup": "You are planning a launch for a fictional juice brand aimed at teenagers who play sport.",
  "rule": "Good marketing fits the audience, the product and the message.",
  "client": "Owner Jana, juice start-up (fictional)",
  "groups": [
   {
    "name": "Message",
    "picks": [
     {
      "label": "Fuel your game, no added sugar",
      "good": true,
      "why": "Speaks to sport and healthy habits."
     },
     {
      "label": "The most expensive juice in town",
      "good": false,
      "why": "Does not fit the audience."
     },
     {
      "label": "Buy now or miss out forever",
      "good": false,
      "why": "Pushy and not honest."
     }
    ]
   },
   {
    "name": "Where to show it",
    "picks": [
     {
      "label": "Late-night TV only",
      "good": false,
      "why": "The audience may not be watching."
     },
     {
      "label": "A random billboard far away",
      "good": false,
      "why": "Hard to measure."
     },
     {
      "label": "School sports club posters",
      "good": true,
      "why": "Reaches the right audience."
     }
    ]
   }
  ],
  "pushback": "Jana says: I have only a small budget."
 },
 "day": [
  "Study customer feedback",
  "Plan and post a campaign",
  "Check numbers and adjust"
 ],
 "careers": [
  "Marketing manager",
  "Brand strategist",
  "Social media manager",
  "Market researcher"
 ],
 "next": [
  "advertising",
  "public-relations",
  "business-administration"
 ]
},
{
 "id": "business-administration",
 "name": "Business Administration",
 "faculty": "business",
 "riasec": [
  "E",
  "C"
 ],
 "years": "About 4 years",
 "oneLine": "Learning how companies run: people, money, plans and customers, all working together.",
 "whatYouDo": [
  "Plan and organise teams",
  "Understand money and customers",
  "Make choices that help a business grow"
 ],
 "explainer": [
  {
   "t": "Plan",
   "say": "Managers set goals and plan how to reach them.",
   "icon": "compass"
  },
  {
   "t": "Lead",
   "say": "They organise people and keep teams working together.",
   "icon": "users"
  },
  {
   "t": "Check",
   "say": "They review results and adjust the plan.",
   "icon": "chart"
  }
 ],
 "school": [
  "Business studies",
  "Maths",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Principles of management",
     "what": "The basics.",
     "do": "You learn how teams work.",
     "q": "What does a manager do?"
    },
    {
     "n": "Accounting basics",
     "what": "Money records.",
     "do": "You learn the basics.",
     "q": "What is revenue?"
    },
    {
     "n": "Economics",
     "what": "Prices and choices.",
     "do": "You study markets.",
     "q": "What is demand?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Marketing",
     "what": "Finding customers.",
     "do": "You study campaigns.",
     "q": "What is a target customer?"
    },
    {
     "n": "Operations",
     "what": "Running daily work.",
     "do": "You map processes.",
     "q": "How do you save time in a workflow?"
    },
    {
     "n": "Organisational behaviour",
     "what": "People at work.",
     "do": "You study teams.",
     "q": "What makes a team work well?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Strategy",
     "what": "Planning for the future.",
     "do": "You analyse companies.",
     "q": "What is a strength of a company?"
    },
    {
     "n": "Entrepreneurship",
     "what": "Starting a business.",
     "do": "You write a plan.",
     "q": "What does a customer need?"
    },
    {
     "n": "Capstone project",
     "what": "A business case.",
     "do": "You solve a made-up case.",
     "q": "How do you present a plan?"
    }
   ]
  }
 ],
 "mentor": [
  "Manager Rasha",
  "Operations manager (fictional)"
 ],
 "task": {
  "type": "plan",
  "setup": "You are running a fictional school fair stall with 60 budget points.",
  "rule": "Pay for the things you must have first. Extras only if you have points left.",
  "budget": 60,
  "unit": "points",
  "items": [
   {
    "label": "Balloons",
    "cost": 12,
    "must": false,
    "why": "Cute, but not needed."
   },
   {
    "label": "Table and cloth",
    "cost": 10,
    "must": true,
    "why": "You need a place to sell."
   },
   {
    "label": "Signs and prices",
    "cost": 7,
    "must": true,
    "why": "Customers need to see prices."
   },
   {
    "label": "Cash box and change",
    "cost": 8,
    "must": true,
    "why": "You must be able to give change."
   },
   {
    "label": "Ingredients for the main item",
    "cost": 25,
    "must": true,
    "why": "Without it there is nothing to sell."
   },
   {
    "label": "Loudspeaker",
    "cost": 20,
    "must": false,
    "why": "Not allowed at many fairs."
   }
  ]
 },
 "day": [
  "Plan the week with the team",
  "Check the numbers",
  "Help solve a customer problem"
 ],
 "careers": [
  "Business manager",
  "Project coordinator",
  "Operations manager",
  "Business analyst"
 ],
 "next": [
  "accounting",
  "marketing",
  "human-resources"
 ]
},
{
 "id": "economics",
 "name": "Economics",
 "faculty": "business",
 "riasec": [
  "I",
  "C"
 ],
 "years": "About 4 years",
 "oneLine": "Studying how people, businesses and countries make choices when there is not enough to go around.",
 "whatYouDo": [
  "Study prices, jobs and trade",
  "Read charts and think about cause and effect",
  "Explain why choices have costs"
 ],
 "explainer": [
  {
   "t": "Choice",
   "say": "Every choice has a cost: the next best thing you give up.",
   "icon": "scales"
  },
  {
   "t": "Chart",
   "say": "Economists use charts to see how things change over time.",
   "icon": "chart"
  },
  {
   "t": "Explain",
   "say": "They explain how choices by many people shape a country.",
   "icon": "globe"
  }
 ],
 "school": [
  "Maths",
  "Business studies",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Microeconomics",
     "what": "Choices by people and firms.",
     "do": "You study supply and demand.",
     "q": "What happens to price if everyone wants an item?"
    },
    {
     "n": "Macroeconomics",
     "what": "Whole economies.",
     "do": "You study growth and jobs.",
     "q": "What does an economy include?"
    },
    {
     "n": "Maths for economics",
     "what": "Numbers and graphs.",
     "do": "You read charts.",
     "q": "What does a slope show?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Statistics",
     "what": "Understanding data.",
     "do": "You analyse data sets.",
     "q": "What is an average?"
    },
    {
     "n": "Money and banking",
     "what": "How money works.",
     "do": "You study banks.",
     "q": "What is inflation?"
    },
    {
     "n": "International trade",
     "what": "Buying and selling across borders.",
     "do": "You compare trade ideas.",
     "q": "Why do countries trade?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Development economics",
     "what": "Growth and living standards.",
     "do": "You compare countries.",
     "q": "What helps an economy grow?"
    },
    {
     "n": "Public economics",
     "what": "Government choices.",
     "do": "You study taxes and spending.",
     "q": "Why do governments spend?"
    },
    {
     "n": "Project",
     "what": "A research study.",
     "do": "You analyse a made-up data set.",
     "q": "How do you explain a trend?"
    }
   ]
  }
 ],
 "mentor": [
  "Dr Fadi",
  "Economist (fictional)"
 ],
 "task": {
  "type": "data",
  "setup": "You are an economist looking at a fictional town's monthly bike sales. The numbers are made up for practice.",
  "rule": "Look for the pattern, then ask what might explain it.",
  "chart": {
   "kind": "line",
   "unit": "bikes sold",
   "labels": [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun"
   ],
   "values": [
    20,
    22,
    35,
    52,
    60,
    58
   ]
  },
  "choices": [
   {
    "text": "Sales rose through spring, maybe because of better weather",
    "correct": true,
    "why": "Sales climb as months get warmer, a pattern worth testing."
   },
   {
    "text": "Sales stayed flat",
    "correct": false,
    "why": "The line clearly rises."
   },
   {
    "text": "Sales dropped each month",
    "correct": false,
    "why": "The line rises then levels off."
   }
  ]
 },
 "day": [
  "Read reports and data",
  "Build a chart or model",
  "Explain findings"
 ],
 "careers": [
  "Economist",
  "Policy analyst",
  "Market analyst",
  "Researcher"
 ],
 "next": [
  "finance",
  "statistics",
  "international-business"
 ]
},
{
 "id": "human-resources",
 "name": "Human Resources",
 "faculty": "business",
 "riasec": [
  "S",
  "E"
 ],
 "years": "About 4 years",
 "oneLine": "Helping an organisation hire, support and develop the people who work for it.",
 "whatYouDo": [
  "Find and choose people for jobs",
  "Support staff and solve workplace problems",
  "Keep rules fair and clear"
 ],
 "explainer": [
  {
   "t": "Hire",
   "say": "HR teams write job ads and interview candidates.",
   "icon": "users"
  },
  {
   "t": "Support",
   "say": "They help staff with questions, training and concerns.",
   "icon": "heart"
  },
  {
   "t": "Fair",
   "say": "They make sure rules are applied fairly.",
   "icon": "scales"
  }
 ],
 "school": [
  "English",
  "Business studies",
  "Psychology"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Principles of management",
     "what": "How teams work.",
     "do": "You learn the basics.",
     "q": "What does a manager do?"
    },
    {
     "n": "Psychology basics",
     "what": "How people think.",
     "do": "You learn about motivation.",
     "q": "What motivates people at work?"
    },
    {
     "n": "Communication",
     "what": "Clear messages.",
     "do": "You practise writing.",
     "q": "Why write clear job ads?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Recruitment",
     "what": "Finding people.",
     "do": "You practise interviews.",
     "q": "What makes a fair interview?"
    },
    {
     "n": "Training and development",
     "what": "Helping people grow.",
     "do": "You design a short course.",
     "q": "How do adults learn best?"
    },
    {
     "n": "Employment law basics",
     "what": "Rules at work.",
     "do": "You study rights and duties.",
     "q": "Why have contracts?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Performance management",
     "what": "Giving feedback.",
     "do": "You practise kind, clear feedback.",
     "q": "How do you give feedback kindly?"
    },
    {
     "n": "Workplace wellbeing",
     "what": "Healthy workplaces.",
     "do": "You study stress.",
     "q": "What helps reduce stress at work?"
    },
    {
     "n": "Capstone project",
     "what": "A case study.",
     "do": "You solve a made-up HR case.",
     "q": "How do you handle a conflict?"
    }
   ]
  }
 ],
 "mentor": [
  "Manager Suha",
  "HR manager (fictional)"
 ],
 "task": {
  "type": "argue",
  "setup": "You are choosing which candidate to hire for a fictional receptionist job. Choose the 3 strongest reasons.",
  "rule": "Strong evidence links to the job. Looks, age or a hunch are weak.",
  "evidence": [
   {
    "text": "She wore a nice jacket.",
    "strong": false,
    "why": "Appearance is not job skill."
   },
   {
    "text": "She seems friendly in the corridor.",
    "strong": false,
    "why": "A hunch, not evidence."
   },
   {
    "text": "She answered the phone questions in the practice call clearly and politely.",
    "strong": true,
    "why": "Directly tests the job."
   },
   {
    "text": "He is a friend of the manager.",
    "strong": false,
    "why": "Not a fair reason."
   },
   {
    "text": "She stayed calm when given a tricky customer story.",
    "strong": true,
    "why": "Calm helps with real visitors."
   },
   {
    "text": "Her last employer says she was always on time.",
    "strong": true,
    "why": "Reliability matters for a front desk."
   }
  ],
  "pick": 3
 },
 "day": [
  "Read applications",
  "Interview candidates",
  "Answer staff questions"
 ],
 "careers": [
  "HR officer",
  "Recruiter",
  "Training coordinator",
  "HR manager"
 ],
 "next": [
  "business-administration",
  "psychology",
  "sociology"
 ]
},
{
 "id": "supply-chain-management",
 "name": "Supply Chain Management",
 "faculty": "business",
 "riasec": [
  "C",
  "E"
 ],
 "years": "About 4 years",
 "oneLine": "Making sure products travel from makers to shops and homes at the right time and cost.",
 "whatYouDo": [
  "Plan how goods move",
  "Track stock and orders",
  "Fix delays and reduce waste"
 ],
 "explainer": [
  {
   "t": "Plan",
   "say": "Planners decide what to order and when.",
   "icon": "map"
  },
  {
   "t": "Move",
   "say": "Trucks, ships and planes carry goods around the world.",
   "icon": "truck"
  },
  {
   "t": "Track",
   "say": "Tracking tools show where each order is.",
   "icon": "chart"
  }
 ],
 "school": [
  "Maths",
  "Business studies",
  "Geography"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Business basics",
     "what": "How firms work.",
     "do": "You learn the basics.",
     "q": "What is a supplier?"
    },
    {
     "n": "Maths for logistics",
     "what": "Numbers for moving goods.",
     "do": "You work with units.",
     "q": "How do you split a load?"
    },
    {
     "n": "Economics",
     "what": "Prices and choices.",
     "do": "You study markets.",
     "q": "What is demand?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Operations",
     "what": "Making things.",
     "do": "You map processes.",
     "q": "What is a bottleneck?"
    },
    {
     "n": "Inventory",
     "what": "Stock control.",
     "do": "You plan orders.",
     "q": "Why not hold too much stock?"
    },
    {
     "n": "Transport",
     "what": "Moving goods.",
     "do": "You compare options.",
     "q": "When is a ship better than a plane?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Procurement",
     "what": "Buying well.",
     "do": "You compare suppliers.",
     "q": "How do you pick a supplier?"
    },
    {
     "n": "Technology",
     "what": "Tools for tracking.",
     "do": "You study software.",
     "q": "How does a barcode help?"
    },
    {
     "n": "Capstone project",
     "what": "A case study.",
     "do": "You plan a supply chain.",
     "q": "How do you handle a delay?"
    }
   ]
  }
 ],
 "mentor": [
  "Planner Maher",
  "Supply planner (fictional)"
 ],
 "task": {
  "type": "build",
  "setup": "You are a planner stocking a fictional school canteen. The fridge fits 120 items and sales are about 40 a day.",
  "rule": "Order enough to avoid running out, but not so much that food spoils.",
  "sliders": [
   {
    "id": "order",
    "label": "Items ordered",
    "unit": "items",
    "min": 0,
    "max": 200,
    "step": 10,
    "start": 150
   },
   {
    "id": "days",
    "label": "Days between orders",
    "unit": "days",
    "min": 1,
    "max": 10,
    "step": 1,
    "start": 8
   }
  ],
  "rules": [
   {
    "slider": "order",
    "op": "<=",
    "value": 120,
    "ok": "Fits in the fridge.",
    "fail": "Too many for the fridge."
   },
   {
    "slider": "days",
    "op": "<=",
    "value": 3,
    "ok": "Frequent deliveries keep food fresh.",
    "fail": "Waiting too long risks running out or spoiling."
   }
  ]
 },
 "day": [
  "Check stock and orders",
  "Call suppliers",
  "Plan the next shipment"
 ],
 "careers": [
  "Supply planner",
  "Logistics coordinator",
  "Buyer",
  "Warehouse manager"
 ],
 "next": [
  "industrial-engineering",
  "international-business",
  "aviation-management"
 ]
},
{
 "id": "entrepreneurship",
 "name": "Entrepreneurship",
 "faculty": "business",
 "riasec": [
  "E",
  "A"
 ],
 "years": "About 3 to 4 years",
 "oneLine": "Learning how to turn an idea into a small business and test it with real customers.",
 "whatYouDo": [
  "Spot problems people would pay to solve",
  "Test an idea cheaply",
  "Learn from mistakes and improve"
 ],
 "explainer": [
  {
   "t": "Spot",
   "say": "Entrepreneurs notice problems and ask how to solve them.",
   "icon": "compass"
  },
  {
   "t": "Test",
   "say": "They build a small version and see if people want it.",
   "icon": "flask"
  },
  {
   "t": "Grow",
   "say": "If it works, they improve and grow step by step.",
   "icon": "chart"
  }
 ],
 "school": [
  "Business studies",
  "Maths",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Business basics",
     "what": "How firms work.",
     "do": "You learn the basics.",
     "q": "What does a customer want?"
    },
    {
     "n": "Creative thinking",
     "what": "Coming up with ideas.",
     "do": "You brainstorm ideas.",
     "q": "How do you pick one idea?"
    },
    {
     "n": "Communication",
     "what": "Clear pitching.",
     "do": "You practise short pitches.",
     "q": "What is a good first sentence?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Customer research",
     "what": "Finding out needs.",
     "do": "You interview people.",
     "q": "What do you ask a customer?"
    },
    {
     "n": "Finance for start-ups",
     "what": "Costs and prices.",
     "do": "You build a simple budget.",
     "q": "How do you set a price?"
    },
    {
     "n": "Marketing",
     "what": "Reaching customers.",
     "do": "You plan a first campaign.",
     "q": "Where do your customers spend time?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Venture",
   "subs": [
    {
     "n": "Business models",
     "what": "How a business makes money.",
     "do": "You compare models.",
     "q": "How could a stall earn money?"
    },
    {
     "n": "Legal and ethics",
     "what": "Rules and honesty.",
     "do": "You study basics.",
     "q": "Why be honest with customers?"
    },
    {
     "n": "Venture project",
     "what": "A mini business.",
     "do": "You run a small trial.",
     "q": "What did you learn from the trial?"
    }
   ]
  }
 ],
 "mentor": [
  "Founder Zeina",
  "Small business founder (fictional)"
 ],
 "task": {
  "type": "argue",
  "setup": "You think a fictional school could sell healthy snack boxes. Choose the 3 strongest pieces of evidence that students would buy them.",
  "rule": "Strong evidence comes from real customers acting, not from hopes.",
  "evidence": [
   {
    "text": "Five classmates said they would pay a small price when asked.",
    "strong": true,
    "why": "Customers named a price."
   },
   {
    "text": "My family loves the idea.",
    "strong": false,
    "why": "Family may be too kind."
   },
   {
    "text": "A short survey found many bring snacks from home and wish for variety.",
    "strong": true,
    "why": "Shows a real need."
   },
   {
    "text": "I am excited about it.",
    "strong": false,
    "why": "Your excitement is not proof."
   },
   {
    "text": "30 students signed up for a free test box and 18 came back to ask for more.",
    "strong": true,
    "why": "People acted and returned."
   },
   {
    "text": "Snack boxes are popular online.",
    "strong": false,
    "why": "Not about this school."
   }
  ],
  "pick": 3
 },
 "day": [
  "Talk to customers",
  "Try a small test",
  "Count what happened"
 ],
 "careers": [
  "Founder",
  "Small business owner",
  "Product manager",
  "Business consultant"
 ],
 "next": [
  "marketing",
  "business-administration",
  "real-estate-management"
 ]
},
{
 "id": "international-business",
 "name": "International Business",
 "faculty": "business",
 "riasec": [
  "E",
  "C"
 ],
 "years": "About 4 years",
 "oneLine": "Understanding how companies buy, sell and work across countries and cultures.",
 "whatYouDo": [
  "Learn how trade and exports work",
  "Understand different cultures and rules",
  "Plan products for several countries"
 ],
 "explainer": [
  {
   "t": "Trade",
   "say": "International firms sell goods across borders.",
   "icon": "globe"
  },
  {
   "t": "Culture",
   "say": "They learn local tastes, languages and manners.",
   "icon": "users"
  },
  {
   "t": "Rules",
   "say": "Each country has its own laws, taxes and paperwork.",
   "icon": "book"
  }
 ],
 "school": [
  "Business studies",
  "English",
  "Geography"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Business basics",
     "what": "How firms work.",
     "do": "You learn the basics.",
     "q": "What is an export?"
    },
    {
     "n": "Economics",
     "what": "Prices and choices.",
     "do": "You study markets.",
     "q": "What is trade?"
    },
    {
     "n": "Languages and cultures",
     "what": "Working across cultures.",
     "do": "You study customs.",
     "q": "Why do greetings differ?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "International marketing",
     "what": "Selling in many places.",
     "do": "You adapt a product.",
     "q": "Why change a name for a new country?"
    },
    {
     "n": "Trade and logistics",
     "what": "Moving goods.",
     "do": "You plan shipping.",
     "q": "What is a customs form for?"
    },
    {
     "n": "Global finance",
     "what": "Money across borders.",
     "do": "You study exchange rates.",
     "q": "What does an exchange rate show?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Global strategy",
     "what": "Planning growth.",
     "do": "You study markets.",
     "q": "How do you pick a new market?"
    },
    {
     "n": "Negotiation",
     "what": "Reaching agreement.",
     "do": "You role-play deals.",
     "q": "Why listen first?"
    },
    {
     "n": "Capstone project",
     "what": "A case study.",
     "do": "You plan an export.",
     "q": "What risks would you plan for?"
    }
   ]
  }
 ],
 "mentor": [
  "Manager Haya",
  "Export manager (fictional)"
 ],
 "task": {
  "type": "diagnose",
  "setup": "You are an export manager. A fictional sweets company wants to sell in a new country. Decide what is the main problem.",
  "rule": "Combine clues about the country, product and rules.",
  "clues": [
   {
    "label": "Packaging",
    "finding": "Labels are only in English.",
    "key": true
   },
   {
    "label": "Local rules",
    "finding": "Sweets must list ingredients in the local language.",
    "key": true
   },
   {
    "label": "Customer tastes",
    "finding": "Sweets are popular.",
    "key": false
   },
   {
    "label": "Product",
    "finding": "Contains an ingredient not allowed there.",
    "key": true
   },
   {
    "label": "Shipping",
    "finding": "Fast and cheap by sea.",
    "key": false
   }
  ],
  "choices": [
   {
    "text": "The label and one ingredient break local rules, so fix those first",
    "correct": true,
    "why": "Rules about labels and ingredients are blockers, even if tastes and shipping look good."
   },
   {
    "text": "The shipping is too slow",
    "correct": false,
    "why": "Shipping looks fine."
   },
   {
    "text": "Nobody likes sweets there",
    "correct": false,
    "why": "The clues say they are popular."
   }
  ]
 },
 "day": [
  "Review country reports",
  "Call suppliers abroad",
  "Plan a launch"
 ],
 "careers": [
  "Export manager",
  "Trade analyst",
  "International sales manager",
  "Customs adviser"
 ],
 "next": [
  "economics",
  "supply-chain-management",
  "marketing"
 ]
},
{
 "id": "real-estate-management",
 "name": "Real Estate Management",
 "faculty": "business",
 "riasec": [
  "E",
  "C"
 ],
 "years": "About 3 to 4 years",
 "oneLine": "Looking after and trading buildings and land: homes, shops, offices and new developments.",
 "whatYouDo": [
  "Value and market properties",
  "Care for buildings and tenants",
  "Plan new developments"
 ],
 "explainer": [
  {
   "t": "Value",
   "say": "Property managers compare similar buildings to judge what they are worth.",
   "icon": "building"
  },
  {
   "t": "Care",
   "say": "They organise repairs, cleaning and safety checks.",
   "icon": "gear"
  },
  {
   "t": "Match",
   "say": "They match people with homes and spaces that fit their needs.",
   "icon": "house"
  }
 ],
 "school": [
  "Maths",
  "Business studies",
  "Geography"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Business basics",
     "what": "How firms work.",
     "do": "You learn the basics.",
     "q": "What is an asset?"
    },
    {
     "n": "Property law basics",
     "what": "Rules about property.",
     "do": "You study ownership.",
     "q": "What does a lease do?"
    },
    {
     "n": "Maths",
     "what": "Numbers for property.",
     "do": "You work out areas.",
     "q": "How do you find the area of a room?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Valuation",
     "what": "Working out worth.",
     "do": "You compare listings.",
     "q": "What makes a property worth more?"
    },
    {
     "n": "Property management",
     "what": "Looking after buildings.",
     "do": "You plan repairs.",
     "q": "Why do small repairs matter?"
    },
    {
     "n": "Marketing property",
     "what": "Showing homes.",
     "do": "You write short ads.",
     "q": "What would a buyer want to see?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Development",
     "what": "Planning new buildings.",
     "do": "You study plans.",
     "q": "What does a developer need first?"
    },
    {
     "n": "Finance for property",
     "what": "Paying for property.",
     "do": "You study loans.",
     "q": "What is a deposit?"
    },
    {
     "n": "Capstone project",
     "what": "A property plan.",
     "do": "You plan a made-up project.",
     "q": "How do you present it?"
    }
   ]
  }
 ],
 "mentor": [
  "Manager Fouad",
  "Property manager (fictional)"
 ],
 "task": {
  "type": "design",
  "setup": "You are a property manager choosing how to present a fictional two-bedroom flat to a young family.",
  "rule": "Show what matters to the client, honestly.",
  "client": "The Nasser family, young couple with a child (fictional)",
  "groups": [
   {
    "name": "Photos to highlight",
    "picks": [
     {
      "label": "Bright kitchen and a safe playroom space",
      "good": true,
      "why": "Matches family needs."
     },
     {
      "label": "A photo of the neighbour's flat",
      "good": false,
      "why": "Not the property."
     },
     {
      "label": "Only the front door",
      "good": false,
      "why": "Hides what they care about."
     }
    ]
   },
   {
    "name": "Information to share",
    "picks": [
     {
      "label": "Hide the monthly costs",
      "good": false,
      "why": "Hiding costs is unfair."
     },
     {
      "label": "Nearby school and park, plus monthly costs",
      "good": true,
      "why": "Helps them decide."
     },
     {
      "label": "Say it is the best in the world",
      "good": false,
      "why": "An unfair claim."
     }
    ]
   }
  ],
  "pushback": "The family says: we are worried about noise."
 },
 "day": [
  "Visit properties",
  "Meet clients",
  "Update listings"
 ],
 "careers": [
  "Property manager",
  "Real estate agent",
  "Valuer",
  "Development assistant"
 ],
 "next": [
  "architecture",
  "urban-planning",
  "business-administration"
 ]
}
);
