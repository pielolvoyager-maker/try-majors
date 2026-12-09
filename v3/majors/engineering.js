// Tryversity v3 majors: engineering (generated, plain data)
TRY_MAJORS.majors.push(
{
 "id": "civil-engineering",
 "name": "Civil Engineering",
 "faculty": "engineering",
 "flagship": "eng",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 4 to 5 years",
 "oneLine": "Designing and building the things everyone uses: roads, bridges, buildings, water systems.",
 "whatYouDo": [
  "Plan structures that stay safe under load",
  "Check the ground, materials and costs",
  "Visit sites and make sure work follows the design"
 ],
 "explainer": [
  {
   "t": "Plan",
   "say": "Civil engineers plan bridges, roads and buildings long before any work begins.",
   "icon": "ruler"
  },
  {
   "t": "Test",
   "say": "Calculations and tests show whether a design can carry its load.",
   "icon": "bridge"
  },
  {
   "t": "Build",
   "say": "On site, teams turn drawings into real structures.",
   "icon": "building"
  }
 ],
 "school": [
  "Maths",
  "Physics",
  "Technical drawing"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Calculus",
     "what": "Maths of change.",
     "do": "You learn tools used in every design.",
     "q": "What does a slope tell you?"
    },
    {
     "n": "Statics",
     "what": "Forces that do not move things.",
     "do": "You study how loads are held.",
     "q": "Why does a beam not fall when loaded?"
    },
    {
     "n": "Engineering drawing",
     "what": "Drawing designs.",
     "do": "You sketch and use software.",
     "q": "What does a scale tell you?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core civil",
   "subs": [
    {
     "n": "Structural analysis",
     "what": "How structures carry loads.",
     "do": "You calculate forces in beams and frames.",
     "q": "Where does a bridge feel the most stress?"
    },
    {
     "n": "Soil mechanics",
     "what": "How the ground behaves.",
     "do": "You test soil samples.",
     "q": "Why can wet soil be weaker?"
    },
    {
     "n": "Hydraulics",
     "what": "Water in pipes and channels.",
     "do": "You study flow and pressure.",
     "q": "Why does water speed up in a narrow pipe?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Design and site",
   "subs": [
    {
     "n": "Construction management",
     "what": "Running a site.",
     "do": "You plan time and cost.",
     "q": "What can delay a project?"
    },
    {
     "n": "Transport engineering",
     "what": "Roads and traffic.",
     "do": "You design simple junctions.",
     "q": "How do you reduce queues?"
    },
    {
     "n": "Capstone project",
     "what": "A team design.",
     "do": "You design a structure from start to finish.",
     "q": "How do you choose between two designs?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Basel",
  "Site engineer (fictional)"
 ],
 "task": {
  "type": "build",
  "setup": "You are a site engineer checking a fictional footbridge beam. Your goal is a design that is strong enough but not wasteful.",
  "rule": "Designs must meet a safe limit without using more material than needed.",
  "sliders": [
   {
    "id": "depth",
    "label": "Beam depth",
    "unit": "cm",
    "min": 10,
    "max": 60,
    "step": 2,
    "start": 20
   },
   {
    "id": "span",
    "label": "Support spacing",
    "unit": "m",
    "min": 2,
    "max": 12,
    "step": 1,
    "start": 10
   }
  ],
  "rules": [
   {
    "slider": "depth",
    "op": ">=",
    "value": 30,
    "ok": "Beam is deep enough to resist bending.",
    "fail": "Too shallow, it may bend too far."
   },
   {
    "slider": "span",
    "op": "<=",
    "value": 6,
    "ok": "Support spacing is short enough.",
    "fail": "Supports too far apart for this beam."
   }
  ]
 },
 "day": [
  "Early meeting with the site team",
  "Check measurements and progress",
  "Update drawings and reports"
 ],
 "careers": [
  "Structural engineer",
  "Site engineer",
  "Transport planner",
  "Project manager"
 ],
 "next": [
  "architecture",
  "water-resources",
  "urban-planning"
 ]
},
{
 "id": "mechanical-engineering",
 "name": "Mechanical Engineering",
 "faculty": "engineering",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 4 to 5 years",
 "oneLine": "Designing and improving machines, engines and anything with moving parts.",
 "whatYouDo": [
  "Design parts that move and carry force",
  "Test how machines behave",
  "Improve designs to work better and last longer"
 ],
 "explainer": [
  {
   "t": "Design",
   "say": "Mechanical engineers sketch parts like gears and levers that work together.",
   "icon": "gear"
  },
  {
   "t": "Test",
   "say": "Prototypes are tested to see how they move, heat up and wear.",
   "icon": "flask"
  },
  {
   "t": "Improve",
   "say": "Small changes can make a machine smoother and more efficient.",
   "icon": "chart"
  }
 ],
 "school": [
  "Maths",
  "Physics",
  "Technical drawing"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Statics",
     "what": "Forces that balance.",
     "do": "You calculate loads on simple parts.",
     "q": "Why does a bridge of struts hold weight?"
    },
    {
     "n": "Materials",
     "what": "What materials are made of.",
     "do": "You compare metals and plastics.",
     "q": "Why is steel used for tools?"
    },
    {
     "n": "Engineering drawing",
     "what": "Drawing parts.",
     "do": "You sketch and use software.",
     "q": "What does a section view show?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core mechanical",
   "subs": [
    {
     "n": "Dynamics",
     "what": "Motion and forces.",
     "do": "You model how parts move.",
     "q": "What makes a car slow down?"
    },
    {
     "n": "Thermodynamics",
     "what": "Heat and energy.",
     "do": "You study engines and cooling.",
     "q": "Why does an engine need cooling?"
    },
    {
     "n": "Fluid mechanics",
     "what": "Air and liquids in motion.",
     "do": "You study flow in pipes.",
     "q": "Why do cars have curved shapes?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Design",
   "subs": [
    {
     "n": "Machine design",
     "what": "Designing parts.",
     "do": "You pick sizes and materials.",
     "q": "How do you pick a safe size?"
    },
    {
     "n": "Manufacturing",
     "what": "Making parts.",
     "do": "You compare methods like casting.",
     "q": "Which method makes 1000 identical parts?"
    },
    {
     "n": "Capstone project",
     "what": "A team build.",
     "do": "You design and test a device.",
     "q": "How do you test if a part is strong?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Zaid",
  "Design engineer (fictional)"
 ],
 "task": {
  "type": "experiment",
  "setup": "You are a design engineer testing how gear size affects how fast a fictional model car moves.",
  "rule": "A fair test changes one thing only. Everything else stays the same.",
  "vars": [
   {
    "label": "Gear size",
    "role": "change"
   },
   {
    "label": "Top speed over 5 metres",
    "role": "measure"
   },
   {
    "label": "Same motor",
    "role": "keep"
   },
   {
    "label": "Same track",
    "role": "keep"
   },
   {
    "label": "Same car weight",
    "role": "keep"
   }
  ]
 },
 "day": [
  "Review designs on screen",
  "Test a prototype in the workshop",
  "Meet suppliers or the production team"
 ],
 "careers": [
  "Design engineer",
  "Maintenance engineer",
  "Manufacturing engineer",
  "Automotive engineer"
 ],
 "next": [
  "mechatronics",
  "aerospace-engineering",
  "industrial-engineering"
 ]
},
{
 "id": "electrical-engineering",
 "name": "Electrical Engineering",
 "faculty": "engineering",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 4 to 5 years",
 "oneLine": "Working with electricity: how it is made, moved, controlled and used safely.",
 "whatYouDo": [
  "Design circuits and power systems",
  "Test that equipment is safe",
  "Fix faults and improve efficiency"
 ],
 "explainer": [
  {
   "t": "Power",
   "say": "Electrical engineers help make and carry electricity to homes and factories.",
   "icon": "bolt"
  },
  {
   "t": "Circuit",
   "say": "Circuits link parts so current flows where it is needed.",
   "icon": "chip"
  },
  {
   "t": "Safe",
   "say": "Fuses and breakers protect people and equipment.",
   "icon": "shield"
  }
 ],
 "school": [
  "Maths",
  "Physics",
  "Technical drawing"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Circuit theory",
     "what": "How current flows.",
     "do": "You analyse simple circuits.",
     "q": "What does a resistor do?"
    },
    {
     "n": "Calculus",
     "what": "Maths of change.",
     "do": "You learn tools for analysis.",
     "q": "What does a rate of change show?"
    },
    {
     "n": "Programming basics",
     "what": "Simple code.",
     "do": "You write small programs.",
     "q": "How can code control a light?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core electrical",
   "subs": [
    {
     "n": "Electronics",
     "what": "Circuits with small parts.",
     "do": "You build amplifiers and switches.",
     "q": "Why use a transistor?"
    },
    {
     "n": "Power systems",
     "what": "Electricity grids.",
     "do": "You study how power travels.",
     "q": "Why are power lines high above the ground?"
    },
    {
     "n": "Signals",
     "what": "Waves that carry information.",
     "do": "You study sound and radio.",
     "q": "How does a radio find a station?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Specialisation",
   "subs": [
    {
     "n": "Control systems",
     "what": "Keeping machines steady.",
     "do": "You model feedback loops.",
     "q": "How does a thermostat decide?"
    },
    {
     "n": "Renewable energy",
     "what": "Clean power.",
     "do": "You study solar and wind.",
     "q": "What makes a solar panel work?"
    },
    {
     "n": "Capstone project",
     "what": "A team build.",
     "do": "You design and test a system.",
     "q": "How do you check it is safe?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Dina",
  "Power engineer (fictional)"
 ],
 "task": {
  "type": "build",
  "setup": "You are an electrical engineer sizing a fictional LED strip circuit with a 12 volt supply.",
  "rule": "Circuits need enough current to work but not so much that parts overheat.",
  "sliders": [
   {
    "id": "res",
    "label": "Resistor value",
    "unit": "ohms",
    "min": 50,
    "max": 500,
    "step": 10,
    "start": 60
   },
   {
    "id": "parts",
    "label": "Number of LED strips",
    "unit": "strips",
    "min": 1,
    "max": 8,
    "step": 1,
    "start": 7
   }
  ],
  "rules": [
   {
    "slider": "res",
    "op": ">=",
    "value": 120,
    "ok": "The resistor limits current to a safe level.",
    "fail": "Too little resistance, the strip may overheat."
   },
   {
    "slider": "parts",
    "op": "<=",
    "value": 4,
    "ok": "The supply can power this many strips.",
    "fail": "Too many strips for this power supply."
   }
  ]
 },
 "day": [
  "Check electrical drawings and plans",
  "Test equipment on site",
  "Write reports on safety and energy use"
 ],
 "careers": [
  "Power engineer",
  "Electronics designer",
  "Control engineer",
  "Energy auditor"
 ],
 "next": [
  "computer-engineering",
  "mechatronics",
  "renewable-energy"
 ]
},
{
 "id": "chemical-engineering",
 "name": "Chemical Engineering",
 "faculty": "engineering",
 "riasec": [
  "I",
  "R"
 ],
 "years": "About 4 to 5 years",
 "oneLine": "Turning raw materials into useful products like fuels, plastics, medicines and food.",
 "whatYouDo": [
  "Design processes in large plants",
  "Control temperature, pressure and flow",
  "Keep production safe and efficient"
 ],
 "explainer": [
  {
   "t": "Mix",
   "say": "Chemical engineers design how ingredients are mixed and heated at large scale.",
   "icon": "flask"
  },
  {
   "t": "Control",
   "say": "Sensors keep temperature and pressure in a safe range.",
   "icon": "gear"
  },
  {
   "t": "Improve",
   "say": "Better processes use less energy and waste less.",
   "icon": "leaf"
  }
 ],
 "school": [
  "Chemistry",
  "Maths",
  "Physics"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "General chemistry",
     "what": "Chemicals and reactions.",
     "do": "You study how substances combine.",
     "q": "What happens when two chemicals react?"
    },
    {
     "n": "Calculus",
     "what": "Maths of change.",
     "do": "You learn tools for design.",
     "q": "Why does rate matter?"
    },
    {
     "n": "Engineering basics",
     "what": "Intro to design.",
     "do": "You solve simple problems.",
     "q": "How do you read a flow diagram?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core process",
   "subs": [
    {
     "n": "Mass and energy balance",
     "what": "Tracking what goes in and out.",
     "do": "You calculate amounts in a process.",
     "q": "Where does the heat go?"
    },
    {
     "n": "Thermodynamics",
     "what": "Heat and energy.",
     "do": "You study how energy moves.",
     "q": "Why does a reaction release heat?"
    },
    {
     "n": "Fluid mechanics",
     "what": "Liquids in motion.",
     "do": "You study pumps and pipes.",
     "q": "How do you choose a pump?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Plant design",
   "subs": [
    {
     "n": "Reaction engineering",
     "what": "Designing reactors.",
     "do": "You model how fast reactions go.",
     "q": "Why heat a reaction?"
    },
    {
     "n": "Process control",
     "what": "Keeping things steady.",
     "do": "You study sensors and alarms.",
     "q": "What happens if pressure rises too far?"
    },
    {
     "n": "Plant design project",
     "what": "Design a plant.",
     "do": "You plan a small plant.",
     "q": "How do you reduce waste?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Hala",
  "Process engineer (fictional)"
 ],
 "task": {
  "type": "experiment",
  "setup": "You are a process engineer testing how temperature changes how fast a fictional cleaning liquid dissolves a sample.",
  "rule": "A fair test changes one thing only. Everything else stays the same.",
  "vars": [
   {
    "label": "Water temperature",
    "role": "change"
   },
   {
    "label": "Time to dissolve the sample",
    "role": "measure"
   },
   {
    "label": "Same sample size",
    "role": "keep"
   },
   {
    "label": "Same amount of liquid",
    "role": "keep"
   },
   {
    "label": "Same stirring speed",
    "role": "keep"
   }
  ]
 },
 "day": [
  "Review plant readings",
  "Meet operators about a change",
  "Plan a small trial"
 ],
 "careers": [
  "Process engineer",
  "Plant manager",
  "Safety engineer",
  "Quality engineer"
 ],
 "next": [
  "petroleum-engineering",
  "materials-engineering",
  "environmental-science"
 ]
},
{
 "id": "petroleum-engineering",
 "name": "Petroleum Engineering",
 "faculty": "engineering",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 4 years",
 "oneLine": "Studying how oil and gas are found and brought to the surface safely and efficiently.",
 "whatYouDo": [
  "Study rock layers to find resources",
  "Plan and monitor wells",
  "Keep operations safe and reduce harm to the environment"
 ],
 "explainer": [
  {
   "t": "Find",
   "say": "Petroleum engineers work with geologists to understand rock layers under the ground.",
   "icon": "mountain"
  },
  {
   "t": "Drill",
   "say": "Wells are planned carefully to reach resources safely.",
   "icon": "gear"
  },
  {
   "t": "Monitor",
   "say": "Sensors track pressure and flow around the clock.",
   "icon": "chart"
  }
 ],
 "school": [
  "Maths",
  "Physics",
  "Chemistry"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Calculus",
     "what": "Maths of change.",
     "do": "You learn the tools of design.",
     "q": "What does a gradient show?"
    },
    {
     "n": "Physics",
     "what": "Forces and energy.",
     "do": "You study pressure and flow.",
     "q": "How does pressure change with depth?"
    },
    {
     "n": "Geology basics",
     "what": "How Earth is built.",
     "do": "You study rock layers.",
     "q": "What makes a rock porous?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Reservoir engineering",
     "what": "How fluids sit in rock.",
     "do": "You model how fluids move.",
     "q": "Why does flow slow over time?"
    },
    {
     "n": "Drilling engineering",
     "what": "Planning wells.",
     "do": "You study equipment and safety.",
     "q": "What does drilling mud do?"
    },
    {
     "n": "Fluid properties",
     "what": "Behaviour of oil and gas.",
     "do": "You study how they change.",
     "q": "Why is gas lighter than oil?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Application",
   "subs": [
    {
     "n": "Production engineering",
     "what": "Getting resources out.",
     "do": "You balance flow and cost.",
     "q": "How do you keep a well steady?"
    },
    {
     "n": "Safety and environment",
     "what": "Protecting people and nature.",
     "do": "You study risk.",
     "q": "Why rehearse emergency plans?"
    },
    {
     "n": "Capstone project",
     "what": "A field plan.",
     "do": "You plan a made-up field.",
     "q": "How do you compare two plans?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Fares",
  "Production engineer (fictional)"
 ],
 "task": {
  "type": "data",
  "setup": "You are monitoring a fictional well. Daily output over six days is shown below. The numbers are made up for practice.",
  "rule": "A steady drop can be normal. A sudden drop needs a check.",
  "chart": {
   "kind": "line",
   "unit": "units per day",
   "labels": [
    "Day 1",
    "Day 2",
    "Day 3",
    "Day 4",
    "Day 5",
    "Day 6"
   ],
   "values": [
    100,
    98,
    96,
    94,
    60,
    58
   ]
  },
  "choices": [
   {
    "text": "Output is rising",
    "correct": false,
    "why": "The numbers go down overall."
   },
   {
    "text": "The well is working perfectly",
    "correct": false,
    "why": "The sharp drop breaks the steady pattern."
   },
   {
    "text": "Output fell suddenly on day 5, so check for a problem there",
    "correct": true,
    "why": "A slow slide is expected, but a sharp drop suggests something changed."
   }
  ]
 },
 "day": [
  "Review sensor data",
  "Meet the operations team",
  "Plan maintenance"
 ],
 "careers": [
  "Production engineer",
  "Reservoir engineer",
  "Drilling engineer",
  "Safety adviser"
 ],
 "next": [
  "chemical-engineering",
  "renewable-energy",
  "mechanical-engineering"
 ]
},
{
 "id": "biomedical-engineering",
 "name": "Biomedical Engineering",
 "faculty": "engineering",
 "riasec": [
  "I",
  "R"
 ],
 "years": "About 4 to 5 years",
 "oneLine": "Using engineering to design devices that help people, like prosthetics, monitors and scanners.",
 "whatYouDo": [
  "Design medical devices",
  "Test that devices are safe and comfortable",
  "Work with doctors and patients"
 ],
 "explainer": [
  {
   "t": "Listen",
   "say": "Biomedical engineers start by learning what patients and doctors really need.",
   "icon": "users"
  },
  {
   "t": "Build",
   "say": "Prototypes are built from safe materials and tested.",
   "icon": "gear"
  },
  {
   "t": "Check",
   "say": "Every device is tested for safety before it is used.",
   "icon": "shield"
  }
 ],
 "school": [
  "Biology",
  "Maths",
  "Physics"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Biology for engineers",
     "what": "How the body works.",
     "do": "You study cells and organs.",
     "q": "What does a muscle do?"
    },
    {
     "n": "Calculus",
     "what": "Maths of change.",
     "do": "You learn tools for analysis.",
     "q": "What is a rate?"
    },
    {
     "n": "Programming",
     "what": "Simple code.",
     "do": "You write small programs.",
     "q": "How can code read a sensor?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Biomechanics",
     "what": "Forces in the body.",
     "do": "You study joints and loads.",
     "q": "How much force does a knee take when running?"
    },
    {
     "n": "Electronics",
     "what": "Circuits.",
     "do": "You build simple sensors.",
     "q": "How can a sensor measure heartbeat?"
    },
    {
     "n": "Biomaterials",
     "what": "Materials that touch the body.",
     "do": "You compare safe materials.",
     "q": "Why must implants be safe for the body?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Design",
   "subs": [
    {
     "n": "Medical imaging",
     "what": "How scans work.",
     "do": "You study X-ray and ultrasound.",
     "q": "How can sound make a picture?"
    },
    {
     "n": "Device design",
     "what": "Planning a product.",
     "do": "You follow safety rules.",
     "q": "Why test a device many times?"
    },
    {
     "n": "Capstone project",
     "what": "A team design.",
     "do": "You build a prototype.",
     "q": "How do you ask users for feedback?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Reem",
  "Biomedical engineer (fictional)"
 ],
 "task": {
  "type": "design",
  "setup": "You are designing a lightweight hand prosthesis for Maya, a fictional student who plays the piano.",
  "rule": "Good design follows the user's needs first.",
  "client": "Maya, 15, pianist (fictional)",
  "groups": [
   {
    "name": "Fingers",
    "picks": [
     {
      "label": "Heavy metal fingers",
      "good": false,
      "why": "Too heavy for long play."
     },
     {
      "label": "One rigid block",
      "good": false,
      "why": "Cannot press keys separately."
     },
     {
      "label": "Flexible joints that bend",
      "good": true,
      "why": "Piano needs finger movement."
     }
    ]
   },
   {
    "name": "Strap",
    "picks": [
     {
      "label": "Very loose strap",
      "good": false,
      "why": "Would slip while playing."
     },
     {
      "label": "Hard plastic edge",
      "good": false,
      "why": "Could rub her skin."
     },
     {
      "label": "Soft padded strap",
      "good": true,
      "why": "Comfortable for long practice."
     }
    ]
   }
  ],
  "pushback": "Maya says: I need it to feel light and look nice."
 },
 "day": [
  "Meet doctors to understand a problem",
  "Build and test a prototype",
  "Write safety notes"
 ],
 "careers": [
  "Biomedical engineer",
  "Medical device designer",
  "Rehabilitation engineer",
  "Clinical engineer"
 ],
 "next": [
  "mechatronics",
  "medicine",
  "radiography"
 ]
},
{
 "id": "aerospace-engineering",
 "name": "Aerospace Engineering",
 "faculty": "engineering",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 4 to 5 years",
 "oneLine": "Designing aircraft and spacecraft: how they fly, stay safe and use fuel well.",
 "whatYouDo": [
  "Shape wings and bodies that fly well",
  "Test designs on computers and in wind tunnels",
  "Keep every part light and strong"
 ],
 "explainer": [
  {
   "t": "Shape",
   "say": "Wing shape decides how much lift a plane gets.",
   "icon": "plane"
  },
  {
   "t": "Test",
   "say": "Wind tunnels and computer models show how air moves.",
   "icon": "flask"
  },
  {
   "t": "Light",
   "say": "Every extra kilogram costs fuel, so parts are made light and strong.",
   "icon": "gear"
  }
 ],
 "school": [
  "Maths",
  "Physics",
  "Technical drawing"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Calculus",
     "what": "Maths of change.",
     "do": "You learn tools for design.",
     "q": "What does acceleration mean?"
    },
    {
     "n": "Physics",
     "what": "Forces and motion.",
     "do": "You solve problems about flight.",
     "q": "What forces act on a plane?"
    },
    {
     "n": "Engineering drawing",
     "what": "Drawing parts.",
     "do": "You sketch and use software.",
     "q": "What does a side view show?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Aerodynamics",
     "what": "Air in motion.",
     "do": "You study lift and drag.",
     "q": "Why does a wing lift a plane?"
    },
    {
     "n": "Structures",
     "what": "Strong and light parts.",
     "do": "You calculate loads.",
     "q": "Why use hollow tubes?"
    },
    {
     "n": "Propulsion",
     "what": "Engines and rockets.",
     "do": "You study thrust.",
     "q": "How does a jet produce thrust?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Design",
   "subs": [
    {
     "n": "Flight dynamics",
     "what": "How craft are controlled.",
     "do": "You study stability.",
     "q": "Why does a plane have a tail?"
    },
    {
     "n": "Materials",
     "what": "Special materials.",
     "do": "You compare light metals.",
     "q": "Why use light but strong materials?"
    },
    {
     "n": "Capstone project",
     "what": "A team design.",
     "do": "You design a model aircraft.",
     "q": "How do you test a wing?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Karim",
  "Aircraft designer (fictional)"
 ],
 "task": {
  "type": "build",
  "setup": "You are an engineer setting up a fictional model glider wing so it lifts well and stays stable.",
  "rule": "Good designs balance several limits at once.",
  "sliders": [
   {
    "id": "angle",
    "label": "Wing angle",
    "unit": "degrees",
    "min": 0,
    "max": 25,
    "step": 1,
    "start": 2
   },
   {
    "id": "span",
    "label": "Wing span",
    "unit": "cm",
    "min": 20,
    "max": 80,
    "step": 2,
    "start": 30
   }
  ],
  "rules": [
   {
    "slider": "angle",
    "op": "between",
    "value": [
     4,
     12
    ],
    "ok": "A gentle angle gives lift without stalling.",
    "fail": "Too flat or too steep for steady flight."
   },
   {
    "slider": "span",
    "op": ">=",
    "value": 40,
    "ok": "Wide enough wings give good lift.",
    "fail": "Wings are too short for lift."
   }
  ]
 },
 "day": [
  "Study wind tunnel results",
  "Update design drawings",
  "Meet the testing team"
 ],
 "careers": [
  "Aircraft designer",
  "Flight test engineer",
  "Spacecraft engineer",
  "Maintenance planner"
 ],
 "next": [
  "mechanical-engineering",
  "materials-engineering",
  "artificial-intelligence"
 ]
},
{
 "id": "industrial-engineering",
 "name": "Industrial Engineering",
 "faculty": "engineering",
 "riasec": [
  "C",
  "R"
 ],
 "years": "About 4 years",
 "oneLine": "Making systems work better: factories, hospitals and warehouses that save time and waste less.",
 "whatYouDo": [
  "Study how work flows through a place",
  "Find slow spots and waste",
  "Redesign steps to save time and effort"
 ],
 "explainer": [
  {
   "t": "Watch",
   "say": "Industrial engineers watch how work moves from start to finish.",
   "icon": "map"
  },
  {
   "t": "Find",
   "say": "They look for waiting, walking and mistakes that waste time.",
   "icon": "ruler"
  },
  {
   "t": "Fix",
   "say": "A better layout or schedule can help everyone.",
   "icon": "gear"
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
     "n": "Calculus",
     "what": "Maths of change.",
     "do": "You learn tools for analysis.",
     "q": "What does a rate show?"
    },
    {
     "n": "Statistics",
     "what": "Understanding data.",
     "do": "You analyse made-up samples.",
     "q": "What does an average tell you?"
    },
    {
     "n": "Programming",
     "what": "Simple code.",
     "do": "You write small programs.",
     "q": "How can code count items?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Operations research",
     "what": "Finding the best choice.",
     "do": "You model schedules.",
     "q": "How do you pick the best route?"
    },
    {
     "n": "Work study",
     "what": "Studying tasks.",
     "do": "You time tasks and design steps.",
     "q": "Why measure how long a task takes?"
    },
    {
     "n": "Quality",
     "what": "Making things right.",
     "do": "You study defects.",
     "q": "How do you spot where mistakes start?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Systems",
   "subs": [
    {
     "n": "Supply chains",
     "what": "Moving goods.",
     "do": "You plan flows.",
     "q": "Why do shelves run out?"
    },
    {
     "n": "Simulation",
     "what": "Testing ideas on a computer.",
     "do": "You model a factory.",
     "q": "How do you test a change safely?"
    },
    {
     "n": "Capstone project",
     "what": "A team study.",
     "do": "You improve a made-up process.",
     "q": "How do you measure improvement?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Lara",
  "Process improvement engineer (fictional)"
 ],
 "task": {
  "type": "plan",
  "setup": "You are improving a fictional bakery. You have 30 hours of improvement work to spend this month.",
  "rule": "Fix the biggest problems first. Extra jobs fit only if hours are left.",
  "budget": 30,
  "unit": "hours",
  "items": [
   {
    "label": "Repaint the shop",
    "cost": 12,
    "must": false,
    "why": "Looks nice but does not fix the flow."
   },
   {
    "label": "Fix the oven timer",
    "cost": 4,
    "must": true,
    "why": "Burnt batches waste money."
   },
   {
    "label": "Reorganise the ingredients shelf",
    "cost": 8,
    "must": true,
    "why": "Staff waste time searching."
   },
   {
    "label": "Train staff on a faster routine",
    "cost": 10,
    "must": true,
    "why": "People need to know the change."
   },
   {
    "label": "Label trays clearly",
    "cost": 4,
    "must": true,
    "why": "Mix-ups cause mistakes."
   },
   {
    "label": "New sign",
    "cost": 8,
    "must": false,
    "why": "Not part of the problem."
   }
  ]
 },
 "day": [
  "Walk through the factory floor",
  "Time tasks and note delays",
  "Present improvement ideas"
 ],
 "careers": [
  "Process improvement engineer",
  "Operations analyst",
  "Quality manager",
  "Logistics planner"
 ],
 "next": [
  "supply-chain-management",
  "mechanical-engineering",
  "data-science"
 ]
},
{
 "id": "mechatronics",
 "name": "Mechatronics Engineering",
 "faculty": "engineering",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 4 to 5 years",
 "oneLine": "Combining mechanics, electronics and code to build smart machines and robots.",
 "whatYouDo": [
  "Design machines with sensors and motors",
  "Write the code that tells them what to do",
  "Test and fix until they work smoothly"
 ],
 "explainer": [
  {
   "t": "Sense",
   "say": "Sensors let a machine see, touch and measure.",
   "icon": "chip"
  },
  {
   "t": "Think",
   "say": "Code decides what to do with what the sensors find.",
   "icon": "code"
  },
  {
   "t": "Move",
   "say": "Motors turn the decision into movement.",
   "icon": "robot"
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
     "n": "Calculus",
     "what": "Maths of change.",
     "do": "You learn tools for design.",
     "q": "What is a rate?"
    },
    {
     "n": "Programming",
     "what": "Writing code.",
     "do": "You write small programs.",
     "q": "How does a loop work?"
    },
    {
     "n": "Electric circuits",
     "what": "Basic electronics.",
     "do": "You build simple circuits.",
     "q": "What does a switch do?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Sensors",
     "what": "Measuring the world.",
     "do": "You wire up distance and light sensors.",
     "q": "How does a distance sensor work?"
    },
    {
     "n": "Mechanisms",
     "what": "Gears and linkages.",
     "do": "You study how parts move.",
     "q": "Why use gears?"
    },
    {
     "n": "Control systems",
     "what": "Keeping motion steady.",
     "do": "You tune feedback loops.",
     "q": "How does a robot stop at a line?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Robots",
   "subs": [
    {
     "n": "Robotics",
     "what": "Building robots.",
     "do": "You design a robot arm.",
     "q": "How does a robot know where its arm is?"
    },
    {
     "n": "Embedded systems",
     "what": "Small computers inside machines.",
     "do": "You code a small board.",
     "q": "Why keep code small?"
    },
    {
     "n": "Capstone project",
     "what": "A team robot.",
     "do": "You build and test a robot.",
     "q": "How do you debug a robot?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Sami",
  "Robotics engineer (fictional)"
 ],
 "task": {
  "type": "code",
  "setup": "You are programming a fictional robot to stop 10 cm in front of a wall. One line is wrong.",
  "rule": "When a machine acts wrong, check each line against what you want it to do.",
  "lines": [
   "read distance from sensor",
   "if distance > 10 then",
   "  drive forward",
   "if distance < 10 then",
   "  drive forward"
  ],
  "bug": 4,
  "why": "The robot should stop when it is close, but this line keeps it driving.",
  "fix": "Change the last line to: stop motors"
 },
 "day": [
  "Test the robot on the bench",
  "Fix code and wiring",
  "Show the demo to the team"
 ],
 "careers": [
  "Robotics engineer",
  "Automation engineer",
  "Embedded systems engineer",
  "Maintenance technician"
 ],
 "next": [
  "electrical-engineering",
  "computer-engineering",
  "biomedical-engineering"
 ]
},
{
 "id": "materials-engineering",
 "name": "Materials Engineering",
 "faculty": "engineering",
 "riasec": [
  "I",
  "R"
 ],
 "years": "About 4 years",
 "oneLine": "Studying what things are made of and designing better materials for products.",
 "whatYouDo": [
  "Test how materials bend, heat and wear",
  "Pick the right material for a job",
  "Help invent stronger or lighter materials"
 ],
 "explainer": [
  {
   "t": "Test",
   "say": "Materials engineers bend, stretch and heat samples to see how they behave.",
   "icon": "flask"
  },
  {
   "t": "Choose",
   "say": "Each job needs a material with the right strength, weight and cost.",
   "icon": "gear"
  },
  {
   "t": "Invent",
   "say": "New materials make lighter planes and longer-lasting products.",
   "icon": "atom"
  }
 ],
 "school": [
  "Chemistry",
  "Physics",
  "Maths"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Chemistry",
     "what": "Matter and reactions.",
     "do": "You study atoms and bonds.",
     "q": "What holds atoms together?"
    },
    {
     "n": "Physics",
     "what": "Forces and energy.",
     "do": "You solve problems.",
     "q": "What is stress?"
    },
    {
     "n": "Calculus",
     "what": "Maths of change.",
     "do": "You learn tools.",
     "q": "What does a graph show?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Metals",
     "what": "Behaviour of metals.",
     "do": "You test samples.",
     "q": "Why do metals conduct heat?"
    },
    {
     "n": "Polymers",
     "what": "Plastics and rubbers.",
     "do": "You compare types.",
     "q": "Why does plastic melt at low heat?"
    },
    {
     "n": "Ceramics and glass",
     "what": "Hard materials.",
     "do": "You study how they break.",
     "q": "Why does glass shatter?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Application",
   "subs": [
    {
     "n": "Failure analysis",
     "what": "Why parts break.",
     "do": "You examine broken samples.",
     "q": "How do cracks grow?"
    },
    {
     "n": "Sustainable materials",
     "what": "Recycling and reuse.",
     "do": "You study life cycles.",
     "q": "Can this material be reused?"
    },
    {
     "n": "Capstone project",
     "what": "A material study.",
     "do": "You choose a material for a product.",
     "q": "How do you weigh cost against strength?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Noura",
  "Materials scientist (fictional)"
 ],
 "task": {
  "type": "argue",
  "setup": "You are advising on the best material for a fictional footbridge handrail. You must pick the 3 strongest reasons.",
  "rule": "Strong evidence matches the job: strength, weather and safety. Looks or trends matter less.",
  "evidence": [
   {
    "text": "The material resists rust in rain.",
    "strong": true,
    "why": "Handrails live outdoors, so weather matters."
   },
   {
    "text": "It stays cool or warm to touch in the sun.",
    "strong": true,
    "why": "Comfort matters for a rail people grip."
   },
   {
    "text": "It is strong enough to hold a person leaning on it.",
    "strong": true,
    "why": "Safety is the key job of a handrail."
   },
   {
    "text": "It comes in many colours.",
    "strong": false,
    "why": "Colour is a nice extra but not a job need."
   },
   {
    "text": "It is the newest material on the market.",
    "strong": false,
    "why": "New is not the same as right."
   },
   {
    "text": "A famous company uses it.",
    "strong": false,
    "why": "A brand does not prove it works here."
   }
  ],
  "pick": 3
 },
 "day": [
  "Test samples in the lab",
  "Study results and write reports",
  "Meet product designers"
 ],
 "careers": [
  "Materials engineer",
  "Quality engineer",
  "Failure analyst",
  "Research technician"
 ],
 "next": [
  "chemical-engineering",
  "aerospace-engineering",
  "product-design"
 ]
}
);
