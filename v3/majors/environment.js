// Tryversity v3 majors: environment (generated, plain data)
TRY_MAJORS.majors.push(
{
 "id": "agriculture",
 "name": "Agriculture",
 "faculty": "environment",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 4 years",
 "oneLine": "Growing crops and raising animals in smart ways so people have food and farms stay healthy.",
 "whatYouDo": [
  "Plan what to plant and when",
  "Look after soil and water",
  "Use tools and data to improve harvests"
 ],
 "explainer": [
  {
   "t": "Plan",
   "say": "Farmers decide what to plant based on soil, weather and demand.",
   "icon": "leaf"
  },
  {
   "t": "Care",
   "say": "Soil, water and plant health are checked often.",
   "icon": "water"
  },
  {
   "t": "Harvest",
   "say": "Good timing and storage keep crops fresh.",
   "icon": "sun"
  }
 ],
 "school": [
  "Biology",
  "Chemistry",
  "Geography"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Plant science",
     "what": "How plants grow.",
     "do": "You study roots and leaves.",
     "q": "What do plants need to grow?"
    },
    {
     "n": "Soil science",
     "what": "What soil is made of.",
     "do": "You test soil samples.",
     "q": "Why do different soils hold different water?"
    },
    {
     "n": "Intro to agriculture",
     "what": "The basics.",
     "do": "You study farm types.",
     "q": "Why rotate crops?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Crop production",
     "what": "Growing crops.",
     "do": "You plan a crop schedule.",
     "q": "How do you plan a planting date?"
    },
    {
     "n": "Irrigation",
     "what": "Giving water.",
     "do": "You compare watering methods.",
     "q": "Why is drip watering efficient?"
    },
    {
     "n": "Pest management",
     "what": "Protecting crops.",
     "do": "You study safe controls.",
     "q": "How can helpful insects protect crops?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Farm management",
     "what": "Running a farm.",
     "do": "You plan costs.",
     "q": "What costs the most on a farm?"
    },
    {
     "n": "Smart farming",
     "what": "Sensors and data.",
     "do": "You study sensors.",
     "q": "How can a sensor save water?"
    },
    {
     "n": "Project",
     "what": "A farm plan.",
     "do": "You plan a made-up farm.",
     "q": "How do you protect the soil long term?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Kamal",
  "Agronomist (fictional)"
 ],
 "task": {
  "type": "build",
  "setup": "You are an agronomist planning drip watering for fictional tomato plants.",
  "rule": "Plants need enough water but not too much, or roots can rot.",
  "sliders": [
   {
    "id": "litres",
    "label": "Water per plant per day",
    "unit": "litres",
    "min": 0,
    "max": 10,
    "step": 0.5,
    "start": 1
   },
   {
    "id": "days",
    "label": "Watering days per week",
    "unit": "days",
    "min": 1,
    "max": 7,
    "step": 1,
    "start": 7
   }
  ],
  "rules": [
   {
    "slider": "litres",
    "op": "between",
    "value": [
     2,
     4
    ],
    "ok": "A healthy amount of water.",
    "fail": "Too little or too much for tomatoes."
   },
   {
    "slider": "days",
    "op": "<=",
    "value": 5,
    "ok": "Roots get a rest between waterings.",
    "fail": "Too often; roots can get soggy."
   }
  ]
 },
 "day": [
  "Check fields and weather",
  "Plan the week's work",
  "Review records"
 ],
 "careers": [
  "Agronomist",
  "Farm manager",
  "Crop adviser",
  "Agricultural technician"
 ],
 "next": [
  "horticulture",
  "water-resources",
  "food-science"
 ]
},
{
 "id": "food-science",
 "name": "Food Science",
 "faculty": "environment",
 "riasec": [
  "I",
  "R"
 ],
 "years": "About 4 years",
 "oneLine": "Understanding what food is made of, how to keep it safe and how to make it better.",
 "whatYouDo": [
  "Test food for safety and quality",
  "Develop new recipes at a small scale",
  "Check labels are clear and true"
 ],
 "explainer": [
  {
   "t": "Test",
   "say": "Food scientists test taste, texture and safety.",
   "icon": "flask"
  },
  {
   "t": "Create",
   "say": "They trial new recipes in a lab kitchen.",
   "icon": "plate"
  },
  {
   "t": "Label",
   "say": "Labels must be clear and honest.",
   "icon": "book"
  }
 ],
 "school": [
  "Chemistry",
  "Biology",
  "Maths"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Food chemistry",
     "what": "What food is made of.",
     "do": "You study sugars and proteins.",
     "q": "What happens when bread bakes?"
    },
    {
     "n": "Microbiology",
     "what": "Germs and food.",
     "do": "You grow microbes safely.",
     "q": "Why does milk go sour?"
    },
    {
     "n": "Nutrition basics",
     "what": "Food and health.",
     "do": "You study nutrients.",
     "q": "Why do we need vitamins?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Food processing",
     "what": "Making food.",
     "do": "You study methods.",
     "q": "Why do we pasteurise milk?"
    },
    {
     "n": "Food safety",
     "what": "Staying safe.",
     "do": "You plan clean routines.",
     "q": "What is cross-contamination?"
    },
    {
     "n": "Sensory science",
     "what": "Taste and texture.",
     "do": "You run taste tests.",
     "q": "How do you run a fair taste test?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Product development",
     "what": "Making new foods.",
     "do": "You create a recipe.",
     "q": "How do you test a new snack?"
    },
    {
     "n": "Packaging",
     "what": "Keeping food fresh.",
     "do": "You study materials.",
     "q": "Why use sealed packs?"
    },
    {
     "n": "Project",
     "what": "A food project.",
     "do": "You develop a made-up product.",
     "q": "How do you keep it safe?"
    }
   ]
  }
 ],
 "mentor": [
  "Scientist Hanan",
  "Food technologist (fictional)"
 ],
 "task": {
  "type": "experiment",
  "setup": "You are testing how storage temperature affects how fast fictional bread goes stale.",
  "rule": "A fair test changes one thing only. Everything else stays the same.",
  "vars": [
   {
    "label": "Storage temperature",
    "role": "change"
   },
   {
    "label": "Days until the bread feels hard",
    "role": "measure"
   },
   {
    "label": "Same bread batch",
    "role": "keep"
   },
   {
    "label": "Same bags",
    "role": "keep"
   },
   {
    "label": "Same humidity",
    "role": "keep"
   }
  ]
 },
 "day": [
  "Test samples in the lab",
  "Try new recipes",
  "Check labels and records"
 ],
 "careers": [
  "Food technologist",
  "Quality controller",
  "Product developer",
  "Food safety officer"
 ],
 "next": [
  "nutrition-dietetics",
  "microbiology",
  "agriculture"
 ]
},
{
 "id": "environmental-science",
 "name": "Environmental Science",
 "faculty": "environment",
 "riasec": [
  "I",
  "R"
 ],
 "years": "About 4 years",
 "oneLine": "Studying nature and how people affect air, water, soil and wildlife, and what can be done about it.",
 "whatYouDo": [
  "Collect samples from air, water and soil",
  "Study how living things depend on each other",
  "Suggest ways to reduce harm"
 ],
 "explainer": [
  {
   "t": "Sample",
   "say": "Scientists take samples and measure what is in them.",
   "icon": "flask"
  },
  {
   "t": "Study",
   "say": "They study how living things depend on air, water and soil.",
   "icon": "leaf"
  },
  {
   "t": "Act",
   "say": "They suggest ways to protect nature.",
   "icon": "shield"
  }
 ],
 "school": [
  "Biology",
  "Chemistry",
  "Geography"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Ecology",
     "what": "Living things and homes.",
     "do": "You study habitats.",
     "q": "What is an ecosystem?"
    },
    {
     "n": "Chemistry",
     "what": "Matter and reactions.",
     "do": "You run simple tests.",
     "q": "What is pH?"
    },
    {
     "n": "Earth systems",
     "what": "How Earth works.",
     "do": "You study air, water and rock.",
     "q": "How does the water cycle work?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Water quality",
     "what": "Clean water.",
     "do": "You test samples.",
     "q": "What can make water unsafe?"
    },
    {
     "n": "Pollution",
     "what": "Harm to nature.",
     "do": "You study sources.",
     "q": "How does litter harm animals?"
    },
    {
     "n": "Data and mapping",
     "what": "Showing results.",
     "do": "You make simple maps.",
     "q": "How do maps help spot problems?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Conservation",
     "what": "Protecting nature.",
     "do": "You plan a project.",
     "q": "How do you protect a habitat?"
    },
    {
     "n": "Environmental policy",
     "what": "Rules and plans.",
     "do": "You study rules.",
     "q": "Why have rules for factories?"
    },
    {
     "n": "Project",
     "what": "A field study.",
     "do": "You study a local area.",
     "q": "How do you share findings?"
    }
   ]
  }
 ],
 "mentor": [
  "Dr Lara",
  "Environmental scientist (fictional)"
 ],
 "task": {
  "type": "data",
  "setup": "You are measuring how clean a fictional river is at five points. Higher scores mean cleaner water. The numbers are made up for practice.",
  "rule": "Compare points along the river to find where something changes.",
  "chart": {
   "kind": "line",
   "unit": "clean score",
   "labels": [
    "Point 1",
    "Point 2",
    "Point 3",
    "Point 4",
    "Point 5"
   ],
   "values": [
    9,
    9,
    8,
    3,
    4
   ]
  },
  "choices": [
   {
    "text": "The river gets cleaner downstream",
    "correct": false,
    "why": "Scores drop, not rise."
   },
   {
    "text": "The river is clean everywhere",
    "correct": false,
    "why": "Scores drop a lot after point 3."
   },
   {
    "text": "Water quality drops after point 3, so look for a source of pollution there",
    "correct": true,
    "why": "The sharp fall between points 3 and 4 suggests something enters the river."
   }
  ]
 },
 "day": [
  "Collect samples in the field",
  "Test in the lab",
  "Write a report"
 ],
 "careers": [
  "Environmental scientist",
  "Conservation officer",
  "Water quality analyst",
  "Sustainability officer"
 ],
 "next": [
  "climate-science",
  "water-resources",
  "geology"
 ]
},
{
 "id": "veterinary-medicine",
 "name": "Veterinary Medicine",
 "faculty": "environment",
 "riasec": [
  "I",
  "S"
 ],
 "years": "About 5 to 6 years",
 "oneLine": "Caring for animals: pets, farm animals and wildlife, and keeping them healthy.",
 "whatYouDo": [
  "Examine animals and listen to their owners",
  "Work out what is wrong",
  "Give care and advice"
 ],
 "explainer": [
  {
   "t": "Look",
   "say": "Vets watch how an animal moves, eats and behaves.",
   "icon": "paw"
  },
  {
   "t": "Check",
   "say": "They check heart, breathing, temperature and more.",
   "icon": "stethoscope"
  },
  {
   "t": "Care",
   "say": "They treat the problem and tell owners what to do.",
   "icon": "heart"
  }
 ],
 "school": [
  "Biology",
  "Chemistry",
  "Maths"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Animal anatomy",
     "what": "Body structure.",
     "do": "You study different animals.",
     "q": "How does a horse's leg differ from a dog's?"
    },
    {
     "n": "Physiology",
     "what": "How animals work.",
     "do": "You study body systems.",
     "q": "How do birds breathe?"
    },
    {
     "n": "Animal behaviour",
     "what": "How animals act.",
     "do": "You observe animals.",
     "q": "What does a wagging tail mean?"
    }
   ]
  },
  {
   "label": "Years 2 to 4",
   "name": "Core",
   "subs": [
    {
     "n": "Pathology",
     "what": "Disease in animals.",
     "do": "You study illness.",
     "q": "What does an infection look like?"
    },
    {
     "n": "Pharmacology",
     "what": "Medicines.",
     "do": "You study how medicines work.",
     "q": "Why do doses depend on weight?"
    },
    {
     "n": "Clinical skills",
     "what": "Examining animals.",
     "do": "You practise on models.",
     "q": "How do you calm a nervous animal?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Practice",
   "subs": [
    {
     "n": "Small animals",
     "what": "Pets.",
     "do": "You assist in clinics.",
     "q": "How do you check a cat's health?"
    },
    {
     "n": "Farm animals",
     "what": "Livestock.",
     "do": "You visit farms.",
     "q": "Why do herds need regular checks?"
    },
    {
     "n": "Public health",
     "what": "Animals and people.",
     "do": "You study how illness spreads.",
     "q": "Why vaccinate animals?"
    }
   ]
  }
 ],
 "mentor": [
  "Dr Sami",
  "Vet (fictional)"
 ],
 "task": {
  "type": "diagnose",
  "setup": "Training scenario, not medical advice. You are a vet. A fictional puppy named Bolt is brought in by his owner. Decide what the clues most likely point to.",
  "rule": "Combine the owner's story with what you see.",
  "clues": [
   {
    "label": "Stomach",
    "finding": "Soft and a little tender.",
    "key": true
   },
   {
    "label": "Coat",
    "finding": "Shiny.",
    "key": false
   },
   {
    "label": "Behaviour",
    "finding": "Quiet and not interested in food.",
    "key": true
   },
   {
    "label": "Age",
    "finding": "Six months.",
    "key": false
   },
   {
    "label": "Owner says",
    "finding": "Bolt ate something from the bin yesterday.",
    "key": true
   }
  ],
  "choices": [
   {
    "text": "Just tired from sun",
    "correct": false,
    "why": "The story points to eating something."
   },
   {
    "text": "An upset stomach, so a vet check and rest are needed",
    "correct": true,
    "why": "Eating from the bin, no appetite and a tender stomach point to a stomach problem."
   },
   {
    "text": "A broken leg",
    "correct": false,
    "why": "Nothing suggests a leg problem."
   }
  ]
 },
 "day": [
  "Check animals in the clinic",
  "Talk to owners",
  "Write notes and plans"
 ],
 "careers": [
  "Veterinarian",
  "Farm vet",
  "Wildlife vet",
  "Animal researcher"
 ],
 "next": [
  "animal-science",
  "agriculture",
  "biology"
 ]
},
{
 "id": "animal-science",
 "name": "Animal Science",
 "faculty": "environment",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 4 years",
 "oneLine": "Studying how to care for, feed and breed animals in farms and centres.",
 "whatYouDo": [
  "Plan feeding and housing",
  "Watch animals' health and growth",
  "Use records to improve care"
 ],
 "explainer": [
  {
   "t": "Feed",
   "say": "Animal scientists plan balanced feed for each animal.",
   "icon": "plate"
  },
  {
   "t": "Watch",
   "say": "They check weight, growth and behaviour.",
   "icon": "paw"
  },
  {
   "t": "Record",
   "say": "Records help them improve care over time.",
   "icon": "chart"
  }
 ],
 "school": [
  "Biology",
  "Chemistry",
  "Maths"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Animal biology",
     "what": "Body systems.",
     "do": "You study digestion.",
     "q": "What does a cow's stomach do?"
    },
    {
     "n": "Nutrition",
     "what": "What animals eat.",
     "do": "You study feed.",
     "q": "Why do animals need protein?"
    },
    {
     "n": "Intro to animal science",
     "what": "The basics.",
     "do": "You study common animals.",
     "q": "What do chickens need?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Genetics",
     "what": "Traits.",
     "do": "You study breeding.",
     "q": "Why do some animals grow faster?"
    },
    {
     "n": "Animal welfare",
     "what": "Caring well.",
     "do": "You study needs.",
     "q": "What does good welfare mean?"
    },
    {
     "n": "Farm management",
     "what": "Running a farm.",
     "do": "You plan housing.",
     "q": "How much space does an animal need?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Feed planning",
     "what": "Balanced diets.",
     "do": "You calculate rations.",
     "q": "How do you balance a ration?"
    },
    {
     "n": "Animal health",
     "what": "Prevention.",
     "do": "You plan routines.",
     "q": "Why check animals daily?"
    },
    {
     "n": "Project",
     "what": "A farm project.",
     "do": "You plan a made-up farm.",
     "q": "How do you track growth?"
    }
   ]
  }
 ],
 "mentor": [
  "Manager Majed",
  "Livestock manager (fictional)"
 ],
 "task": {
  "type": "plan",
  "setup": "You are planning this week's 60 budget points for a fictional small farm with chickens.",
  "rule": "Cover the essentials first. Extras only fit if points remain.",
  "budget": 60,
  "unit": "points",
  "items": [
   {
    "label": "Vet check-up",
    "cost": 12,
    "must": true,
    "why": "Prevention keeps animals healthy."
   },
   {
    "label": "Bigger sign",
    "cost": 12,
    "must": false,
    "why": "Not for the animals."
   },
   {
    "label": "Feed",
    "cost": 25,
    "must": true,
    "why": "Chickens must eat well."
   },
   {
    "label": "Clean water containers",
    "cost": 8,
    "must": true,
    "why": "Fresh water is vital."
   },
   {
    "label": "Clean bedding",
    "cost": 10,
    "must": true,
    "why": "Dry and clean prevents disease."
   },
   {
    "label": "Fancy painted coop",
    "cost": 25,
    "must": false,
    "why": "Looks nice, not needed."
   }
  ]
 },
 "day": [
  "Check animals and feed",
  "Record weights and health",
  "Plan next orders"
 ],
 "careers": [
  "Livestock manager",
  "Animal nutritionist",
  "Farm technician",
  "Breeding assistant"
 ],
 "next": [
  "veterinary-medicine",
  "agriculture",
  "food-science"
 ]
},
{
 "id": "horticulture",
 "name": "Horticulture",
 "faculty": "environment",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 3 to 4 years",
 "oneLine": "Growing fruit, vegetables, flowers and garden plants, and making green spaces thrive.",
 "whatYouDo": [
  "Grow and care for plants",
  "Solve plant problems",
  "Design gardens and growing spaces"
 ],
 "explainer": [
  {
   "t": "Grow",
   "say": "Horticulturists start seeds and care for young plants.",
   "icon": "leaf"
  },
  {
   "t": "Care",
   "say": "They check water, light and soil.",
   "icon": "water"
  },
  {
   "t": "Design",
   "say": "They plan gardens and greenhouses.",
   "icon": "tree"
  }
 ],
 "school": [
  "Biology",
  "Chemistry",
  "Art"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Plant biology",
     "what": "How plants work.",
     "do": "You study roots and leaves.",
     "q": "What does a leaf do?"
    },
    {
     "n": "Soil and nutrients",
     "what": "Healthy soil.",
     "do": "You test soil.",
     "q": "Why add compost?"
    },
    {
     "n": "Intro to horticulture",
     "what": "The basics.",
     "do": "You grow seedlings.",
     "q": "What do seeds need to sprout?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Greenhouse growing",
     "what": "Controlled growth.",
     "do": "You manage a small greenhouse.",
     "q": "Why control temperature?"
    },
    {
     "n": "Plant health",
     "what": "Pests and diseases.",
     "do": "You study signs.",
     "q": "How do you spot a pest?"
    },
    {
     "n": "Garden design",
     "what": "Planning spaces.",
     "do": "You sketch plans.",
     "q": "How do you place tall plants?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Fruit and vegetable production",
     "what": "Growing food.",
     "do": "You plan a crop.",
     "q": "When do you harvest?"
    },
    {
     "n": "Sustainable growing",
     "what": "Reducing harm.",
     "do": "You study composting.",
     "q": "Why use less water?"
    },
    {
     "n": "Project",
     "what": "A growing project.",
     "do": "You grow a crop.",
     "q": "How do you record growth?"
    }
   ]
  }
 ],
 "mentor": [
  "Gardener Najwa",
  "Horticulturist (fictional)"
 ],
 "task": {
  "type": "diagnose",
  "setup": "You are a horticulturist. The leaves of a fictional pot plant are turning yellow. Decide the most likely cause.",
  "rule": "Put the clues together before deciding.",
  "clues": [
   {
    "label": "Leaf texture",
    "finding": "Soft.",
    "key": false
   },
   {
    "label": "Pot",
    "finding": "No drainage holes.",
    "key": true
   },
   {
    "label": "Watering",
    "finding": "Daily.",
    "key": true
   },
   {
    "label": "Light",
    "finding": "Bright window.",
    "key": false
   },
   {
    "label": "Soil",
    "finding": "Wet and heavy.",
    "key": true
   }
  ],
  "choices": [
   {
    "text": "Too much water with no drainage",
    "correct": true,
    "why": "Wet soil, no drainage and daily watering point to overwatering."
   },
   {
    "text": "Too little light",
    "correct": false,
    "why": "The plant sits in a bright window."
   },
   {
    "text": "The plant is too old",
    "correct": false,
    "why": "Age is not suggested."
   }
  ]
 },
 "day": [
  "Water and check plants",
  "Prune and repot",
  "Plan new plantings"
 ],
 "careers": [
  "Horticulturist",
  "Greenhouse manager",
  "Garden designer",
  "Plant technician"
 ],
 "next": [
  "agriculture",
  "landscape-architecture",
  "environmental-science"
 ]
},
{
 "id": "water-resources",
 "name": "Water Resources",
 "faculty": "environment",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 4 years",
 "oneLine": "Managing the water we need: where it comes from, how it is cleaned and how it is shared.",
 "whatYouDo": [
  "Measure rainfall, rivers and groundwater",
  "Plan how to store and share water",
  "Watch for waste and leaks"
 ],
 "explainer": [
  {
   "t": "Measure",
   "say": "Specialists track rain, rivers and wells.",
   "icon": "water"
  },
  {
   "t": "Plan",
   "say": "They plan dams, pipes and water use.",
   "icon": "map"
  },
  {
   "t": "Save",
   "say": "They find leaks and ways to reuse water.",
   "icon": "leaf"
  }
 ],
 "school": [
  "Maths",
  "Geography",
  "Physics"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Hydrology",
     "what": "The water cycle.",
     "do": "You study rain and rivers.",
     "q": "Where does rain go?"
    },
    {
     "n": "Chemistry",
     "what": "Matter and reactions.",
     "do": "You test water.",
     "q": "What is dissolved in water?"
    },
    {
     "n": "Maths",
     "what": "Numbers for water.",
     "do": "You work with volumes.",
     "q": "How many litres are in a cubic metre?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Groundwater",
     "what": "Water underground.",
     "do": "You study wells.",
     "q": "How does groundwater refill?"
    },
    {
     "n": "Water treatment",
     "what": "Cleaning water.",
     "do": "You study steps.",
     "q": "Why filter water?"
    },
    {
     "n": "Irrigation and drainage",
     "what": "Water on farms.",
     "do": "You study methods.",
     "q": "How do you avoid waste?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Water management",
     "what": "Planning supply.",
     "do": "You balance needs.",
     "q": "Who needs water first?"
    },
    {
     "n": "Flood and drought",
     "what": "Extremes.",
     "do": "You study planning.",
     "q": "How do you plan for a dry year?"
    },
    {
     "n": "Project",
     "what": "A water plan.",
     "do": "You plan a made-up town.",
     "q": "How do you cut leaks?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Dalal",
  "Water engineer (fictional)"
 ],
 "task": {
  "type": "build",
  "setup": "You are managing a fictional small reservoir for a village. It must serve homes and farms and still keep a reserve.",
  "rule": "Water plans balance use and a safe reserve.",
  "sliders": [
   {
    "id": "homes",
    "label": "Daily water for homes",
    "unit": "cubic metres",
    "min": 0,
    "max": 200,
    "step": 10,
    "start": 160
   },
   {
    "id": "farm",
    "label": "Daily water for farms",
    "unit": "cubic metres",
    "min": 0,
    "max": 200,
    "step": 10,
    "start": 100
   }
  ],
  "rules": [
   {
    "slider": "homes",
    "op": "between",
    "value": [
     60,
     100
    ],
    "ok": "Covers homes without overusing water.",
    "fail": "Too little or too much for homes."
   },
   {
    "slider": "farm",
    "op": "<=",
    "value": 70,
    "ok": "Farm use leaves a reserve.",
    "fail": "Farms use too much for this reservoir."
   }
  ]
 },
 "day": [
  "Check meters and reservoir levels",
  "Visit pipes and pumps",
  "Plan repairs"
 ],
 "careers": [
  "Water resource engineer",
  "Hydrologist",
  "Irrigation specialist",
  "Water quality officer"
 ],
 "next": [
  "civil-engineering",
  "environmental-science",
  "agriculture"
 ]
},
{
 "id": "renewable-energy",
 "name": "Renewable Energy",
 "faculty": "environment",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 4 years",
 "oneLine": "Making power from the sun, wind and water, and learning how to store and share it.",
 "whatYouDo": [
  "Study how solar, wind and other systems work",
  "Plan and size systems",
  "Monitor and improve performance"
 ],
 "explainer": [
  {
   "t": "Capture",
   "say": "Panels and turbines capture sun and wind.",
   "icon": "sun"
  },
  {
   "t": "Store",
   "say": "Batteries and other tools store power for later.",
   "icon": "bolt"
  },
  {
   "t": "Share",
   "say": "Grids deliver power to homes and businesses.",
   "icon": "gear"
  }
 ],
 "school": [
  "Physics",
  "Maths",
  "Chemistry"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Physics of energy",
     "what": "Forms of energy.",
     "do": "You study heat and light.",
     "q": "How does the sun give energy?"
    },
    {
     "n": "Maths",
     "what": "Numbers for energy.",
     "do": "You calculate power.",
     "q": "What is a kilowatt hour?"
    },
    {
     "n": "Intro to renewable energy",
     "what": "The basics.",
     "do": "You study the main types.",
     "q": "What does renewable mean?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Solar power",
     "what": "Sunlight to electricity.",
     "do": "You study panels.",
     "q": "Why tilt a panel?"
    },
    {
     "n": "Wind power",
     "what": "Wind to electricity.",
     "do": "You study turbines.",
     "q": "Why are turbines tall?"
    },
    {
     "n": "Energy storage",
     "what": "Keeping power.",
     "do": "You study batteries.",
     "q": "Why store energy?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Smart grids",
     "what": "Sharing power.",
     "do": "You study how grids balance.",
     "q": "What happens at night?"
    },
    {
     "n": "Energy efficiency",
     "what": "Using less.",
     "do": "You study buildings.",
     "q": "How can a house waste less?"
    },
    {
     "n": "Project",
     "what": "A system design.",
     "do": "You design a made-up system.",
     "q": "How do you size a system?"
    }
   ]
  }
 ],
 "mentor": [
  "Engineer Jihad",
  "Solar engineer (fictional)"
 ],
 "task": {
  "type": "code",
  "setup": "You are writing a fictional program that adds the power from 3 solar panels. Each panel gives 200 watts. One line is wrong.",
  "rule": "Test your code with small numbers you can check by hand.",
  "lines": [
   "panel1 = 200",
   "panel2 = 200",
   "panel3 = 200",
   "total = panel1 + panel2 - panel3",
   "show total"
  ],
  "bug": 3,
  "why": "The total should add all three panels, not subtract the third.",
  "fix": "Change the line to: total = panel1 + panel2 + panel3"
 },
 "day": [
  "Check system readings",
  "Visit a site",
  "Plan an upgrade"
 ],
 "careers": [
  "Renewable energy engineer",
  "Solar installer",
  "Energy analyst",
  "Energy efficiency adviser"
 ],
 "next": [
  "electrical-engineering",
  "climate-science",
  "environmental-science"
 ]
},
{
 "id": "aquaculture",
 "name": "Aquaculture and Fisheries",
 "faculty": "environment",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 4 years",
 "oneLine": "Raising fish and sea life responsibly and keeping wild fish stocks healthy.",
 "whatYouDo": [
  "Care for fish in tanks and ponds",
  "Check water quality",
  "Plan fishing so stocks last"
 ],
 "explainer": [
  {
   "t": "Raise",
   "say": "Farm workers feed and care for fish.",
   "icon": "water"
  },
  {
   "t": "Check",
   "say": "Oxygen and clean water keep fish healthy.",
   "icon": "flask"
  },
  {
   "t": "Protect",
   "say": "Fishing rules help wild fish last.",
   "icon": "shield"
  }
 ],
 "school": [
  "Biology",
  "Chemistry",
  "Maths"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Fish biology",
     "what": "How fish live.",
     "do": "You study fish bodies.",
     "q": "How do fish breathe?"
    },
    {
     "n": "Water chemistry",
     "what": "Clean water.",
     "do": "You test water.",
     "q": "What does oxygen in water do?"
    },
    {
     "n": "Intro to aquaculture",
     "what": "The basics.",
     "do": "You study fish farms.",
     "q": "What do fish farms need?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Fish nutrition",
     "what": "Feeding fish.",
     "do": "You plan feed.",
     "q": "How often do fish need feed?"
    },
    {
     "n": "Fish health",
     "what": "Preventing disease.",
     "do": "You study routines.",
     "q": "Why keep tanks clean?"
    },
    {
     "n": "Fisheries science",
     "what": "Wild stocks.",
     "do": "You study fish counts.",
     "q": "How do rules protect fish?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Farm design",
     "what": "Tanks and ponds.",
     "do": "You plan a small farm.",
     "q": "How big should a tank be?"
    },
    {
     "n": "Sustainability",
     "what": "Using less harm.",
     "do": "You compare methods.",
     "q": "How can a farm reduce waste?"
    },
    {
     "n": "Project",
     "what": "A fish farm plan.",
     "do": "You plan a made-up farm.",
     "q": "How do you track fish growth?"
    }
   ]
  }
 ],
 "mentor": [
  "Manager Rami",
  "Fish farm manager (fictional)"
 ],
 "task": {
  "type": "experiment",
  "setup": "You are testing how feeding amount changes how fast fictional fish grow in tanks.",
  "rule": "A fair test changes one thing only. Everything else stays the same.",
  "vars": [
   {
    "label": "Amount of feed per day",
    "role": "change"
   },
   {
    "label": "Weight gained after 4 weeks",
    "role": "measure"
   },
   {
    "label": "Same tank size",
    "role": "keep"
   },
   {
    "label": "Same water temperature",
    "role": "keep"
   },
   {
    "label": "Same type and age of fish",
    "role": "keep"
   }
  ]
 },
 "day": [
  "Feed and check tanks",
  "Test water quality",
  "Record growth"
 ],
 "careers": [
  "Aquaculture technician",
  "Fish farm manager",
  "Fisheries officer",
  "Marine researcher"
 ],
 "next": [
  "marine-biology",
  "animal-science",
  "food-science"
 ]
},
{
 "id": "climate-science",
 "name": "Climate Science",
 "faculty": "environment",
 "riasec": [
  "I",
  "R"
 ],
 "years": "About 4 years",
 "oneLine": "Studying weather patterns over long periods and how and why climates change.",
 "whatYouDo": [
  "Study temperature, rain and wind over long periods",
  "Use computer models to explore what might happen",
  "Share findings clearly with the public"
 ],
 "explainer": [
  {
   "t": "Measure",
   "say": "Scientists collect long records of temperature and rain.",
   "icon": "sun"
  },
  {
   "t": "Model",
   "say": "Computer models test what different choices could do.",
   "icon": "chart"
  },
  {
   "t": "Explain",
   "say": "They explain the findings in plain words.",
   "icon": "megaphone"
  }
 ],
 "school": [
  "Physics",
  "Maths",
  "Geography"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Atmospheric science",
     "what": "The air around Earth.",
     "do": "You study layers and weather.",
     "q": "Why does air pressure change?"
    },
    {
     "n": "Maths",
     "what": "Numbers for science.",
     "do": "You read graphs.",
     "q": "What does a trend show?"
    },
    {
     "n": "Physics",
     "what": "Energy and heat.",
     "do": "You study heat transfer.",
     "q": "How does the sun warm Earth?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Core",
   "subs": [
    {
     "n": "Climate systems",
     "what": "How climate works.",
     "do": "You study oceans and air.",
     "q": "How do oceans shape climate?"
    },
    {
     "n": "Data and statistics",
     "what": "Using data.",
     "do": "You analyse records.",
     "q": "How do you spot a long-term trend?"
    },
    {
     "n": "Climate modelling",
     "what": "Computer models.",
     "do": "You run simple models.",
     "q": "Why use a model?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Application",
   "subs": [
    {
     "n": "Adaptation",
     "what": "Living with change.",
     "do": "You study planning.",
     "q": "How can a town prepare for heat?"
    },
    {
     "n": "Communication",
     "what": "Explaining science.",
     "do": "You write for the public.",
     "q": "How do you explain a graph simply?"
    },
    {
     "n": "Dissertation",
     "what": "A research paper.",
     "do": "You analyse data.",
     "q": "How do you show uncertainty?"
    }
   ]
  }
 ],
 "mentor": [
  "Dr Tala",
  "Climate scientist (fictional)"
 ],
 "task": {
  "type": "data",
  "setup": "You are studying the average yearly temperature of a fictional town over six decades. The numbers are made up for practice.",
  "rule": "Look at the direction over a long period, not one year.",
  "chart": {
   "kind": "line",
   "unit": "degrees C",
   "labels": [
    "1960s",
    "1970s",
    "1980s",
    "1990s",
    "2000s",
    "2010s"
   ],
   "values": [
    18,
    18,
    19,
    19,
    20,
    21
   ]
  },
  "choices": [
   {
    "text": "There is no change",
    "correct": false,
    "why": "The values clearly increase."
   },
   {
    "text": "The temperature fell steadily",
    "correct": false,
    "why": "The line rises."
   },
   {
    "text": "The average temperature has risen over time",
    "correct": true,
    "why": "The line goes up across the decades."
   }
  ]
 },
 "day": [
  "Read data and research",
  "Run a simple model",
  "Write and share results"
 ],
 "careers": [
  "Climate scientist",
  "Weather analyst",
  "Environmental consultant",
  "Science communicator"
 ],
 "next": [
  "environmental-science",
  "geography",
  "renewable-energy"
 ]
}
);
