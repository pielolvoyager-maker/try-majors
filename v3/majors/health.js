// Tryversity v3 majors: health (generated, plain data)
TRY_MAJORS.majors.push(
{
 "id": "medicine",
 "name": "Medicine",
 "faculty": "health",
 "flagship": "med",
 "riasec": [
  "I",
  "S"
 ],
 "years": "About 6 years",
 "oneLine": "Learning how the body works and how doctors find out what is wrong and help patients get better.",
 "whatYouDo": [
  "Listen to patients and examine them",
  "Work out what might be causing the problem",
  "Explain the plan clearly and check how the patient is doing"
 ],
 "explainer": [
  {
   "t": "Listen",
   "say": "A doctor starts by listening. The story a patient tells often points to the answer.",
   "icon": "users"
  },
  {
   "t": "Check",
   "say": "Then comes a careful check: temperature, heartbeat, throat, and more.",
   "icon": "stethoscope"
  },
  {
   "t": "Decide",
   "say": "Clues are put together to choose the most likely cause and the next step.",
   "icon": "brain"
  }
 ],
 "school": [
  "Biology",
  "Chemistry",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Anatomy",
     "what": "The structure of the human body.",
     "do": "You learn the parts and where they sit.",
     "q": "Which organ sits behind the ribs on the left?"
    },
    {
     "n": "Physiology",
     "what": "How the body works when healthy.",
     "do": "You study how the heart, lungs and kidneys cooperate.",
     "q": "Why does your heart beat faster when you run?"
    },
    {
     "n": "Biochemistry",
     "what": "The chemistry inside living cells.",
     "do": "You follow how food becomes energy.",
     "q": "What does the body do with sugar?"
    }
   ]
  },
  {
   "label": "Years 2 to 4",
   "name": "Body systems and illness",
   "subs": [
    {
     "n": "Pathology",
     "what": "What goes wrong in disease.",
     "do": "You compare healthy and unhealthy tissue.",
     "q": "What changes in a lung with an infection?"
    },
    {
     "n": "Pharmacology",
     "what": "How medicines act on the body.",
     "do": "You learn why a medicine helps and what it can affect.",
     "q": "Why do some medicines need to be taken with food?"
    },
    {
     "n": "Clinical skills",
     "what": "The basics of examining a patient.",
     "do": "You practise on models and trained volunteers.",
     "q": "What do you check first on a child with a fever?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Hospital training",
   "subs": [
    {
     "n": "Internal medicine",
     "what": "Care of adults with many kinds of illness.",
     "do": "You join ward rounds and follow patients.",
     "q": "How do you tell a new problem from an old one?"
    },
    {
     "n": "Paediatrics",
     "what": "Care of babies and children.",
     "do": "You learn how children differ from adults.",
     "q": "Why is a child's dose not simply smaller?"
    },
    {
     "n": "Medical ethics",
     "what": "Doing the right thing for patients.",
     "do": "You discuss hard cases with teachers.",
     "q": "What does informed choice mean?"
    }
   ]
  }
 ],
 "mentor": [
  "Dr Rania",
  "Family doctor (fictional)"
 ],
 "task": {
  "type": "diagnose",
  "setup": "Training scenario, not medical advice. You are a junior doctor in a family clinic. Sami, 9, a fictional patient, has been feeling unwell for two days.",
  "rule": "Several clues together point to a likely cause. One clue alone rarely decides.",
  "clues": [
   {
    "label": "Appetite",
    "finding": "Eating less than usual.",
    "key": false
   },
   {
    "label": "Cough",
    "finding": "No cough at all.",
    "key": true
   },
   {
    "label": "Temperature",
    "finding": "38.6 degrees, a fever.",
    "key": true
   },
   {
    "label": "Ears",
    "finding": "Look normal.",
    "key": false
   },
   {
    "label": "Throat",
    "finding": "Red, with white spots at the back.",
    "key": true
   }
  ],
  "choices": [
   {
    "text": "A reaction to dust only",
    "correct": false,
    "why": "Fever and white spots are not typical of dust allergy."
   },
   {
    "text": "A throat infection that a doctor would test and treat",
    "correct": true,
    "why": "Fever, spots and no cough fit a throat infection. A swab test would confirm it."
   },
   {
    "text": "A broken bone",
    "correct": false,
    "why": "Nothing here points to a bone."
   }
  ]
 },
 "day": [
  "Morning ward round with the team",
  "Seeing patients and writing careful notes",
  "Teaching younger students after lunch"
 ],
 "careers": [
  "Family doctor",
  "Surgeon",
  "Hospital specialist",
  "Medical researcher"
 ],
 "next": [
  "nursing",
  "public-health",
  "dentistry"
 ]
},
{
 "id": "dentistry",
 "name": "Dentistry",
 "faculty": "health",
 "riasec": [
  "I",
  "R"
 ],
 "years": "About 5 years",
 "oneLine": "Looking after teeth and gums, from check-ups and fillings to fixing smiles.",
 "whatYouDo": [
  "Check teeth and gums for problems",
  "Fix cavities and repair broken teeth",
  "Teach patients how to keep their mouths healthy"
 ],
 "explainer": [
  {
   "t": "Look",
   "say": "A dentist looks closely at every tooth, using a small mirror and a bright light.",
   "icon": "tooth"
  },
  {
   "t": "Treat",
   "say": "Cavities are cleaned out and filled, with skilled and steady hands.",
   "icon": "gear"
  },
  {
   "t": "Prevent",
   "say": "Good advice on brushing and food helps problems from coming back.",
   "icon": "shield"
  }
 ],
 "school": [
  "Biology",
  "Chemistry",
  "Art or craft"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Oral anatomy",
     "what": "The parts of the mouth and teeth.",
     "do": "You study models and drawings of every tooth.",
     "q": "How many layers does a tooth have?"
    },
    {
     "n": "Dental materials",
     "what": "What fillings are made from.",
     "do": "You test how materials set and hold.",
     "q": "Why must a filling be strong?"
    },
    {
     "n": "Biology of the body",
     "what": "General human biology.",
     "do": "You learn the basics shared with medicine.",
     "q": "How does saliva protect teeth?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Practice on models",
   "subs": [
    {
     "n": "Operative dentistry",
     "what": "Repairing damaged teeth.",
     "do": "You shape fillings on model teeth.",
     "q": "What makes a cavity form?"
    },
    {
     "n": "Periodontology",
     "what": "The study of gums.",
     "do": "You learn to spot early gum problems.",
     "q": "Why do gums sometimes bleed?"
    },
    {
     "n": "Radiology",
     "what": "Reading dental X-ray pictures.",
     "do": "You practise spotting hidden problems.",
     "q": "What can an X-ray show that eyes cannot?"
    }
   ]
  },
  {
   "label": "Final years",
   "name": "Clinic",
   "subs": [
    {
     "n": "Oral surgery",
     "what": "Simple surgical care of the mouth.",
     "do": "You assist and learn safe steps.",
     "q": "Why is a clean workspace so important?"
    },
    {
     "n": "Orthodontics",
     "what": "Moving teeth into better positions.",
     "do": "You study how braces guide teeth.",
     "q": "Why do braces take a long time?"
    },
    {
     "n": "Child dentistry",
     "what": "Caring for young patients.",
     "do": "You learn to make children feel calm.",
     "q": "How would you explain a check-up to a six year old?"
    }
   ]
  }
 ],
 "mentor": [
  "Dr Hana",
  "Dentist (fictional)"
 ],
 "task": {
  "type": "plan",
  "setup": "Training scenario, not medical advice. You are planning a busy day at a dental clinic. You have 240 minutes of chair time for fictional patients.",
  "rule": "Must-do visits come first. Extra visits only fit if time is left.",
  "budget": 240,
  "unit": "minutes",
  "items": [
   {
    "label": "Braces adjustment",
    "cost": 30,
    "must": false,
    "why": "Can be moved to another day."
   },
   {
    "label": "Check-up and clean",
    "cost": 30,
    "must": true,
    "why": "Regular check-ups catch problems early."
   },
   {
    "label": "Whitening session",
    "cost": 60,
    "must": false,
    "why": "Nice to have, but not urgent."
   },
   {
    "label": "Filling for a cavity",
    "cost": 60,
    "must": true,
    "why": "A found cavity should be treated soon."
   },
   {
    "label": "Broken tooth repair",
    "cost": 50,
    "must": true,
    "why": "A broken tooth can hurt and get worse."
   },
   {
    "label": "Child with a painful tooth",
    "cost": 40,
    "must": true,
    "why": "Pain cannot wait."
   }
  ]
 },
 "day": [
  "First patients arrive with a check-up",
  "Midday filling and repair appointments",
  "Writing notes and cleaning tools at the end"
 ],
 "careers": [
  "Dentist",
  "Orthodontist",
  "Oral surgeon",
  "Dental researcher"
 ],
 "next": [
  "medicine",
  "pharmacy",
  "radiography"
 ]
},
{
 "id": "pharmacy",
 "name": "Pharmacy",
 "faculty": "health",
 "riasec": [
  "I",
  "C"
 ],
 "years": "About 5 years",
 "oneLine": "Knowing medicines inside out: how they work, how they are made and how to use them safely.",
 "whatYouDo": [
  "Check that each medicine fits the patient",
  "Explain how and when to take a medicine",
  "Keep medicines stored and recorded safely"
 ],
 "explainer": [
  {
   "t": "Read",
   "say": "A pharmacist reads each prescription carefully before anything is handed out.",
   "icon": "book"
  },
  {
   "t": "Check",
   "say": "They check the medicine, the amount and anything that might not mix well.",
   "icon": "pill"
  },
  {
   "t": "Explain",
   "say": "Clear advice helps people take their medicine the right way.",
   "icon": "users"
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
     "n": "Pharmaceutical chemistry",
     "what": "The chemistry of medicines.",
     "do": "You study how molecules are built.",
     "q": "Why do small changes in a molecule matter?"
    },
    {
     "n": "Anatomy and physiology",
     "what": "How the body works.",
     "do": "You learn where medicines travel.",
     "q": "How does a tablet reach the blood?"
    },
    {
     "n": "Pharmaceutics",
     "what": "How medicines are made into tablets and liquids.",
     "do": "You prepare simple mixtures.",
     "q": "Why do some medicines come as syrups?"
    }
   ]
  },
  {
   "label": "Years 2 to 4",
   "name": "Medicines and the body",
   "subs": [
    {
     "n": "Pharmacology",
     "what": "How medicines act.",
     "do": "You learn what each type of medicine targets.",
     "q": "What does a painkiller do?"
    },
    {
     "n": "Microbiology",
     "what": "Tiny living things that cause infection.",
     "do": "You grow samples in a lab.",
     "q": "Why do germs need warmth?"
    },
    {
     "n": "Pharmacy practice",
     "what": "Working in a pharmacy.",
     "do": "You practise checking prescriptions.",
     "q": "What do you check before giving a medicine?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Training",
   "subs": [
    {
     "n": "Clinical pharmacy",
     "what": "Medicines for patients in hospital.",
     "do": "You join a care team.",
     "q": "How is a medicine plan reviewed?"
    },
    {
     "n": "Drug safety",
     "what": "Spotting and reporting problems.",
     "do": "You study how risks are tracked.",
     "q": "Why is reporting a side effect useful?"
    },
    {
     "n": "Quality control",
     "what": "Testing that medicines are right.",
     "do": "You test samples for purity.",
     "q": "Why must each tablet match its label?"
    }
   ]
  }
 ],
 "mentor": [
  "Pharmacist Omar",
  "Community pharmacist (fictional)"
 ],
 "task": {
  "type": "build",
  "setup": "Training scenario, not medical advice. You are a pharmacist storing a fictional vaccine-style product. The storage fridge must stay in a safe band.",
  "rule": "Some products need a narrow temperature range to stay good.",
  "sliders": [
   {
    "id": "temp",
    "label": "Fridge temperature",
    "unit": "degrees C",
    "min": -5,
    "max": 15,
    "step": 1,
    "start": 10
   },
   {
    "id": "door",
    "label": "Door open time",
    "unit": "minutes",
    "min": 0,
    "max": 30,
    "step": 1,
    "start": 15
   }
  ],
  "rules": [
   {
    "slider": "temp",
    "op": "between",
    "value": [
     2,
     8
    ],
    "ok": "Temperature is in the safe band.",
    "fail": "Too warm or too cold for this product."
   },
   {
    "slider": "door",
    "op": "<=",
    "value": 5,
    "ok": "Door time is short, which keeps the fridge steady.",
    "fail": "The door is open too long."
   }
  ]
 },
 "day": [
  "Check prescriptions and stock",
  "Answer questions at the counter",
  "Order supplies and keep clear records"
 ],
 "careers": [
  "Community pharmacist",
  "Hospital pharmacist",
  "Medicine quality tester",
  "Pharmacy manager"
 ],
 "next": [
  "nursing",
  "medical-lab-science",
  "nutrition-dietetics"
 ]
},
{
 "id": "nursing",
 "name": "Nursing",
 "faculty": "health",
 "riasec": [
  "S",
  "I"
 ],
 "years": "About 4 years",
 "oneLine": "Caring for patients day to day and spotting early when something is not right.",
 "whatYouDo": [
  "Check pulse, breathing and comfort",
  "Give care and support to patients",
  "Pass on important changes to the doctors"
 ],
 "explainer": [
  {
   "t": "Check",
   "say": "Nurses check patients many times a day: pulse, breathing, pain and comfort.",
   "icon": "stethoscope"
  },
  {
   "t": "Care",
   "say": "They help patients move, eat and feel safe, and listen to their worries.",
   "icon": "heart"
  },
  {
   "t": "Alert",
   "say": "If something changes, they tell the team quickly and clearly.",
   "icon": "shield"
  }
 ],
 "school": [
  "Biology",
  "Chemistry",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Anatomy and physiology",
     "what": "The body and how it works.",
     "do": "You learn the systems of the body.",
     "q": "What does the heart do?"
    },
    {
     "n": "Fundamentals of nursing",
     "what": "Basic patient care.",
     "do": "You practise skills on models.",
     "q": "How do you help a patient sit up safely?"
    },
    {
     "n": "Communication",
     "what": "Talking with patients and families.",
     "do": "You role-play caring conversations.",
     "q": "How do you comfort a worried patient?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Clinical areas",
   "subs": [
    {
     "n": "Adult nursing",
     "what": "Caring for adults in hospital.",
     "do": "You learn to watch for changes.",
     "q": "What signs show a patient is getting worse?"
    },
    {
     "n": "Pharmacology for nurses",
     "what": "How medicines are given safely.",
     "do": "You practise checking the right patient, medicine and time.",
     "q": "Why check three times before giving a medicine?"
    },
    {
     "n": "Child health",
     "what": "Nursing children.",
     "do": "You learn to care for young patients.",
     "q": "How is a child's check different?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Placements",
   "subs": [
    {
     "n": "Community health",
     "what": "Care outside hospital.",
     "do": "You visit people at home with a mentor.",
     "q": "Why is home care helpful?"
    },
    {
     "n": "Mental health nursing",
     "what": "Supporting emotional wellbeing.",
     "do": "You learn to listen and stay calm.",
     "q": "What helps someone who feels very anxious?"
    },
    {
     "n": "Leadership",
     "what": "Leading a small care team.",
     "do": "You practise handing over to the next shift.",
     "q": "What must a handover include?"
    }
   ]
  }
 ],
 "mentor": [
  "Nurse Leila",
  "Charge nurse (fictional)"
 ],
 "task": {
  "type": "diagnose",
  "setup": "Training scenario, not medical advice. You are a nurse on a ward doing your morning checks on Mr Karim, a fictional patient who came in with a chest infection.",
  "rule": "Look at the full picture. A change from yesterday is often the most important clue.",
  "clues": [
   {
    "label": "Appetite",
    "finding": "Ate breakfast well.",
    "key": false
   },
   {
    "label": "Temperature",
    "finding": "Same as yesterday.",
    "key": false
   },
   {
    "label": "Oxygen level",
    "finding": "Lower than yesterday.",
    "key": true
   },
   {
    "label": "Breathing",
    "finding": "Faster than yesterday.",
    "key": true
   },
   {
    "label": "Colour",
    "finding": "Lips look a little pale.",
    "key": true
   }
  ],
  "choices": [
   {
    "text": "Do nothing, his appetite is fine",
    "correct": false,
    "why": "One good sign does not cancel three worrying ones."
   },
   {
    "text": "Note it and check again tomorrow",
    "correct": false,
    "why": "Waiting could miss a patient who is getting worse."
   },
   {
    "text": "Tell the doctor now, he looks worse",
    "correct": true,
    "why": "Breathing, oxygen and colour all moved the wrong way. The doctor should know quickly."
   }
  ]
 },
 "day": [
  "Handover from the night team",
  "Checks, medicines and helping patients",
  "Writing notes and handing over again"
 ],
 "careers": [
  "Staff nurse",
  "Charge nurse",
  "Community nurse",
  "Nurse educator"
 ],
 "next": [
  "midwifery",
  "physiotherapy",
  "public-health"
 ]
},
{
 "id": "physiotherapy",
 "name": "Physiotherapy",
 "faculty": "health",
 "riasec": [
  "S",
  "R"
 ],
 "years": "About 4 years",
 "oneLine": "Helping people move better after injury or illness using exercise, touch and advice.",
 "whatYouDo": [
  "Assess how a person moves",
  "Plan exercises that build strength safely",
  "Track progress and adjust the plan"
 ],
 "explainer": [
  {
   "t": "Assess",
   "say": "A physio watches how you walk, bend and lift to find what is stiff or weak.",
   "icon": "ruler"
  },
  {
   "t": "Plan",
   "say": "Exercises are chosen to fit the person and gently increase.",
   "icon": "heart"
  },
  {
   "t": "Progress",
   "say": "Small wins are measured week by week.",
   "icon": "chart"
  }
 ],
 "school": [
  "Biology",
  "Physics",
  "PE"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Anatomy",
     "what": "Bones, muscles and joints.",
     "do": "You learn how they connect.",
     "q": "What does the knee joint allow?"
    },
    {
     "n": "Physiology",
     "what": "How muscles and nerves work.",
     "do": "You study movement.",
     "q": "What makes a muscle stronger?"
    },
    {
     "n": "Biomechanics",
     "what": "The physics of movement.",
     "do": "You analyse walking and lifting.",
     "q": "Why does bending the knees help when lifting?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Treatment",
   "subs": [
    {
     "n": "Exercise therapy",
     "what": "Using exercise to heal.",
     "do": "You design simple routines.",
     "q": "How do you choose the right exercise?"
    },
    {
     "n": "Musculoskeletal care",
     "what": "Problems of bones and muscles.",
     "do": "You assess movement.",
     "q": "Why do muscles tighten after injury?"
    },
    {
     "n": "Neurological care",
     "what": "Helping after nerve problems.",
     "do": "You practise safe support.",
     "q": "Why is repeating a movement useful?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Clinic",
   "subs": [
    {
     "n": "Sports rehabilitation",
     "what": "Getting athletes back to training.",
     "do": "You build return plans.",
     "q": "How do you know a player is ready?"
    },
    {
     "n": "Children's physio",
     "what": "Helping young people move.",
     "do": "You use play in therapy.",
     "q": "How do games help therapy?"
    },
    {
     "n": "Professional practice",
     "what": "Notes and safe care.",
     "do": "You write clear records.",
     "q": "Why must notes be exact?"
    }
   ]
  }
 ],
 "mentor": [
  "Physio Dalia",
  "Physiotherapist (fictional)"
 ],
 "task": {
  "type": "build",
  "setup": "Training scenario, not medical advice. You are building a safe weekly exercise plan for Yusuf, a fictional teenager recovering from a mild ankle sprain.",
  "rule": "Recovery plans increase slowly: enough to build strength, not enough to cause harm.",
  "sliders": [
   {
    "id": "sets",
    "label": "Sets per session",
    "unit": "sets",
    "min": 0,
    "max": 10,
    "step": 1,
    "start": 2
   },
   {
    "id": "days",
    "label": "Sessions per week",
    "unit": "days",
    "min": 0,
    "max": 7,
    "step": 1,
    "start": 7
   }
  ],
  "rules": [
   {
    "slider": "sets",
    "op": "between",
    "value": [
     2,
     4
    ],
    "ok": "A gentle set count to build strength.",
    "fail": "Too few does little, too many risks overload."
   },
   {
    "slider": "days",
    "op": "<=",
    "value": 4,
    "ok": "Rest days allow healing.",
    "fail": "No rest days; the ankle needs recovery time."
   }
  ]
 },
 "day": [
  "Meeting patients and checking movement",
  "Showing and guiding exercises",
  "Writing progress notes"
 ],
 "careers": [
  "Physiotherapist",
  "Sports physio",
  "Rehabilitation specialist",
  "Clinic owner"
 ],
 "next": [
  "sports-science",
  "nursing",
  "radiography"
 ]
},
{
 "id": "midwifery",
 "name": "Midwifery",
 "faculty": "health",
 "riasec": [
  "S",
  "C"
 ],
 "years": "About 4 years",
 "oneLine": "Supporting women and babies through pregnancy, birth and the first weeks of life.",
 "whatYouDo": [
  "Check the health of mother and baby",
  "Support families during birth",
  "Teach new parents about feeding and care"
 ],
 "explainer": [
  {
   "t": "Check",
   "say": "Midwives follow pregnancy check-ups and watch for early warning signs.",
   "icon": "heart"
  },
  {
   "t": "Support",
   "say": "They guide and calm families during birth.",
   "icon": "users"
  },
  {
   "t": "Teach",
   "say": "New parents learn about feeding, sleep and safety.",
   "icon": "child"
  }
 ],
 "school": [
  "Biology",
  "Chemistry",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Anatomy",
     "what": "The body and how it changes.",
     "do": "You learn the systems.",
     "q": "What changes in the body during pregnancy?"
    },
    {
     "n": "Fundamentals of care",
     "what": "Basic patient care.",
     "do": "You practise skills.",
     "q": "How do you help someone feel at ease?"
    },
    {
     "n": "Communication",
     "what": "Talking with families.",
     "do": "You role-play conversations.",
     "q": "How do you explain a check kindly?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Pregnancy and birth",
   "subs": [
    {
     "n": "Antenatal care",
     "what": "Care before birth.",
     "do": "You learn the routine check-ups.",
     "q": "Why do check-ups matter?"
    },
    {
     "n": "Labour and birth",
     "what": "The stages of birth.",
     "do": "You study the process with models.",
     "q": "What does a midwife watch for?"
    },
    {
     "n": "Newborn care",
     "what": "The first days of a baby.",
     "do": "You practise safe handling.",
     "q": "How do you keep a newborn warm?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Placements",
   "subs": [
    {
     "n": "Postnatal care",
     "what": "Care after birth.",
     "do": "You support new families.",
     "q": "What do new parents often worry about?"
    },
    {
     "n": "Emergency skills",
     "what": "Acting fast in rare problems.",
     "do": "You train in simulations.",
     "q": "Why do teams practise together?"
    },
    {
     "n": "Community midwifery",
     "what": "Care outside hospital.",
     "do": "You visit families.",
     "q": "Why visit at home?"
    }
   ]
  }
 ],
 "mentor": [
  "Midwife Salma",
  "Midwife (fictional)"
 ],
 "task": {
  "type": "plan",
  "setup": "Training scenario, not medical advice. You are packing a midwife's home-visit bag with limited space. The bag holds 20 space units.",
  "rule": "Pack the must-haves first, then add extras only if room is left.",
  "budget": 20,
  "unit": "space units",
  "items": [
   {
    "label": "Notes and pens",
    "cost": 2,
    "must": true,
    "why": "Careful records for the next visit."
   },
   {
    "label": "Spare blankets",
    "cost": 5,
    "must": false,
    "why": "Useful but families usually have their own."
   },
   {
    "label": "Snack box",
    "cost": 3,
    "must": false,
    "why": "Nice, but not essential."
   },
   {
    "label": "Blood pressure monitor",
    "cost": 4,
    "must": true,
    "why": "A basic check at every visit."
   },
   {
    "label": "Thermometer",
    "cost": 1,
    "must": true,
    "why": "Needed to check temperature."
   },
   {
    "label": "Gloves and wipes",
    "cost": 3,
    "must": true,
    "why": "Cleanliness protects mother and baby."
   },
   {
    "label": "Baby scale",
    "cost": 6,
    "must": true,
    "why": "Weight shows how a baby is feeding."
   }
  ]
 },
 "day": [
  "Visits and check-ups in the morning",
  "On-call support at the hospital",
  "Teaching classes for expecting parents"
 ],
 "careers": [
  "Midwife",
  "Community midwife",
  "Antenatal educator",
  "Lactation consultant"
 ],
 "next": [
  "nursing",
  "public-health",
  "nutrition-dietetics"
 ]
},
{
 "id": "public-health",
 "name": "Public Health",
 "faculty": "health",
 "riasec": [
  "S",
  "I"
 ],
 "years": "About 4 years",
 "oneLine": "Protecting the health of whole communities by studying patterns and preventing illness.",
 "whatYouDo": [
  "Study how illness spreads and why",
  "Plan campaigns to keep people healthy",
  "Look at data to see what works"
 ],
 "explainer": [
  {
   "t": "Notice",
   "say": "Public health teams notice patterns, like illness appearing in one area.",
   "icon": "map"
  },
  {
   "t": "Study",
   "say": "They ask questions and study data to find causes.",
   "icon": "chart"
  },
  {
   "t": "Act",
   "say": "Campaigns on clean water, food or vaccines help whole communities.",
   "icon": "shield"
  }
 ],
 "school": [
  "Biology",
  "Maths",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Introduction to public health",
     "what": "What the field covers.",
     "do": "You learn the big ideas.",
     "q": "What is the difference between care for one person and for a community?"
    },
    {
     "n": "Biology of disease",
     "what": "How illness works.",
     "do": "You study germs and the body.",
     "q": "How does a germ spread?"
    },
    {
     "n": "Statistics basics",
     "what": "Making sense of numbers.",
     "do": "You read simple charts.",
     "q": "What does an average show?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Methods",
   "subs": [
    {
     "n": "Epidemiology",
     "what": "The study of patterns of illness.",
     "do": "You analyse made-up case data.",
     "q": "How do you spot a cluster of cases?"
    },
    {
     "n": "Environmental health",
     "what": "How surroundings affect health.",
     "do": "You study water, air and food.",
     "q": "How can dirty water cause illness?"
    },
    {
     "n": "Health education",
     "what": "Teaching healthy habits.",
     "do": "You design a campaign.",
     "q": "What makes a poster work?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Field project",
   "subs": [
    {
     "n": "Health policy",
     "what": "How rules support health.",
     "do": "You compare ideas.",
     "q": "Why do rules on food labels matter?"
    },
    {
     "n": "Research methods",
     "what": "Asking good questions.",
     "do": "You plan a small study.",
     "q": "How do you pick a fair sample?"
    },
    {
     "n": "Community project",
     "what": "Working with a group.",
     "do": "You design a project in a local area.",
     "q": "Who should you ask first?"
    }
   ]
  }
 ],
 "mentor": [
  "Dr Tamer",
  "Public health officer (fictional)"
 ],
 "task": {
  "type": "data",
  "setup": "Training scenario, not medical advice. You are a public health officer in a fictional town. Weekly cases of a mild stomach illness are shown below. The numbers are made up for practice.",
  "rule": "Always compare the trend to events. A jump needs a question: what changed?",
  "chart": {
   "kind": "line",
   "unit": "cases per week",
   "labels": [
    "Wk 1",
    "Wk 2",
    "Wk 3",
    "Wk 4",
    "Wk 5",
    "Wk 6"
   ],
   "values": [
    4,
    5,
    4,
    19,
    22,
    8
   ]
  },
  "choices": [
   {
    "text": "Cases jumped in weeks 4 and 5 and then fell, so check what happened then",
    "correct": true,
    "why": "The jump has a start and an end, which often means an event. It is worth asking about food or water in that period."
   },
   {
    "text": "The illness is going away steadily",
    "correct": false,
    "why": "The line jumps up before it falls."
   },
   {
    "text": "Nothing happened, the numbers are normal",
    "correct": false,
    "why": "Weeks 4 and 5 are far higher than the rest."
   }
  ]
 },
 "day": [
  "Reviewing reports from clinics",
  "Meeting community leaders",
  "Planning a campaign"
 ],
 "careers": [
  "Public health officer",
  "Epidemiologist",
  "Health educator",
  "Policy analyst"
 ],
 "next": [
  "nursing",
  "nutrition-dietetics",
  "environmental-science"
 ]
},
{
 "id": "medical-lab-science",
 "name": "Medical Laboratory Science",
 "faculty": "health",
 "riasec": [
  "I",
  "R"
 ],
 "years": "About 4 years",
 "oneLine": "Testing blood and samples to give doctors the answers they need to treat patients.",
 "whatYouDo": [
  "Run tests on samples",
  "Check that results are accurate",
  "Report findings to the care team"
 ],
 "explainer": [
  {
   "t": "Receive",
   "say": "Labs receive samples of blood or other fluids, each one carefully labelled.",
   "icon": "flask"
  },
  {
   "t": "Test",
   "say": "Machines and microscopes measure what is in each sample.",
   "icon": "microscope"
  },
  {
   "t": "Report",
   "say": "Clear results help doctors choose what to do next.",
   "icon": "chart"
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
     "n": "Laboratory safety",
     "what": "Working safely.",
     "do": "You learn clean routines.",
     "q": "Why do labs use gloves and labels?"
    },
    {
     "n": "Biochemistry",
     "what": "Chemistry of the body.",
     "do": "You measure chemicals in samples.",
     "q": "What does sugar in blood show?"
    },
    {
     "n": "Anatomy and physiology",
     "what": "How the body works.",
     "do": "You learn the systems.",
     "q": "Where is blood made?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Lab areas",
   "subs": [
    {
     "n": "Haematology",
     "what": "The study of blood.",
     "do": "You count and examine blood cells.",
     "q": "What do red cells carry?"
    },
    {
     "n": "Microbiology",
     "what": "Germs and infection.",
     "do": "You grow and identify samples.",
     "q": "How do you tell two germs apart?"
    },
    {
     "n": "Immunology",
     "what": "How the body defends itself.",
     "do": "You study how the body fights germs.",
     "q": "What is an antibody?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Lab placement",
   "subs": [
    {
     "n": "Quality control",
     "what": "Checking test accuracy.",
     "do": "You track results over time.",
     "q": "Why repeat a test on a known sample?"
    },
    {
     "n": "Laboratory management",
     "what": "Running a lab.",
     "do": "You plan workflow.",
     "q": "How do you avoid sample mix-ups?"
    },
    {
     "n": "Research project",
     "what": "A small lab study.",
     "do": "You plan and run a test.",
     "q": "What would make your result trustworthy?"
    }
   ]
  }
 ],
 "mentor": [
  "Scientist Maya",
  "Lab scientist (fictional)"
 ],
 "task": {
  "type": "experiment",
  "setup": "Training scenario, not medical advice. You are a lab scientist testing whether storage time changes the result of a fictional blood test.",
  "rule": "A fair test changes one thing and measures one thing. Everything else stays the same.",
  "vars": [
   {
    "label": "Hours the sample is stored",
    "role": "change"
   },
   {
    "label": "Test result reading",
    "role": "measure"
   },
   {
    "label": "Same blood donor",
    "role": "keep"
   },
   {
    "label": "Same test machine",
    "role": "keep"
   }
  ]
 },
 "day": [
  "Receive and label samples",
  "Run tests and check controls",
  "Write and send results"
 ],
 "careers": [
  "Laboratory scientist",
  "Blood bank technician",
  "Quality officer",
  "Research assistant"
 ],
 "next": [
  "biochemistry",
  "microbiology",
  "pharmacy"
 ]
},
{
 "id": "nutrition-dietetics",
 "name": "Nutrition and Dietetics",
 "faculty": "health",
 "riasec": [
  "S",
  "I"
 ],
 "years": "About 4 years",
 "oneLine": "Understanding food and the body to help people eat well for health and energy.",
 "whatYouDo": [
  "Learn about nutrients and what the body needs",
  "Plan meals for different people",
  "Help clients build lasting healthy habits"
 ],
 "explainer": [
  {
   "t": "Learn",
   "say": "Food contains protein, carbohydrates, fats, vitamins and minerals.",
   "icon": "plate"
  },
  {
   "t": "Plan",
   "say": "A good plan fits a person's age, activity, tastes and health.",
   "icon": "book"
  },
  {
   "t": "Coach",
   "say": "Small steady changes often work better than strict rules.",
   "icon": "users"
  }
 ],
 "school": [
  "Biology",
  "Chemistry",
  "English"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Human nutrition",
     "what": "What nutrients do.",
     "do": "You study food groups.",
     "q": "Why do we need protein?"
    },
    {
     "n": "Biochemistry",
     "what": "Chemistry of food.",
     "do": "You follow how food is used.",
     "q": "How does the body turn bread into energy?"
    },
    {
     "n": "Food science basics",
     "what": "How food behaves.",
     "do": "You test simple recipes.",
     "q": "Why does heat change food?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Diet and health",
   "subs": [
    {
     "n": "Life stage nutrition",
     "what": "Food for each age.",
     "do": "You plan menus for children and adults.",
     "q": "How do needs change as we grow?"
    },
    {
     "n": "Clinical nutrition",
     "what": "Food and health conditions.",
     "do": "You study special diets.",
     "q": "Why might someone need less salt?"
    },
    {
     "n": "Community nutrition",
     "what": "Helping groups eat well.",
     "do": "You design a project.",
     "q": "How do you teach a class about breakfast?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Practice",
   "subs": [
    {
     "n": "Counselling skills",
     "what": "Listening and coaching.",
     "do": "You practise client talks.",
     "q": "How do you keep someone motivated?"
    },
    {
     "n": "Food policy",
     "what": "Rules about food.",
     "do": "You compare approaches.",
     "q": "Why do labels help?"
    },
    {
     "n": "Placement",
     "what": "Hospital or clinic work.",
     "do": "You assist qualified staff.",
     "q": "What does a food diary show?"
    }
   ]
  }
 ],
 "mentor": [
  "Dietitian Lina",
  "Dietitian (fictional)"
 ],
 "task": {
  "type": "design",
  "setup": "Training scenario, not medical advice. You are a dietitian helping Rami, 16, a fictional student who plays football three times a week and wants steady energy.",
  "rule": "Good plans match the person: energy, taste and routine.",
  "client": "Rami, school footballer (fictional)",
  "groups": [
   {
    "name": "Breakfast",
    "picks": [
     {
      "label": "Skipped",
      "good": false,
      "why": "Starts the day with no fuel."
     },
     {
      "label": "Sugary drink only",
      "good": false,
      "why": "Quick spike and a crash."
     },
     {
      "label": "Oats with fruit and milk",
      "good": true,
      "why": "Slow energy and some protein."
     }
    ]
   },
   {
    "name": "After training",
    "picks": [
     {
      "label": "Large soda",
      "good": false,
      "why": "Little nutrition for recovery."
     },
     {
      "label": "Nothing",
      "good": false,
      "why": "Misses the recovery window."
     },
     {
      "label": "Yoghurt and a banana",
      "good": true,
      "why": "Protein and carbohydrates help recovery."
     }
    ]
   }
  ],
  "pushback": "Rami says: I do not have time to cook."
 },
 "day": [
  "Meeting clients and listening",
  "Planning meals and shopping lists",
  "Reviewing progress"
 ],
 "careers": [
  "Dietitian",
  "Sports nutritionist",
  "Food policy adviser",
  "Health coach"
 ],
 "next": [
  "sports-science",
  "food-science",
  "public-health"
 ]
},
{
 "id": "radiography",
 "name": "Radiography",
 "faculty": "health",
 "riasec": [
  "R",
  "I"
 ],
 "years": "About 4 years",
 "oneLine": "Using X-rays, scans and imaging machines to see inside the body and help doctors.",
 "whatYouDo": [
  "Position patients so images are clear",
  "Run imaging machines safely",
  "Check that pictures are good enough to read"
 ],
 "explainer": [
  {
   "t": "Prepare",
   "say": "Radiographers explain the scan and help patients get comfortable.",
   "icon": "users"
  },
  {
   "t": "Scan",
   "say": "Machines make pictures of bones and organs without any cutting.",
   "icon": "chip"
  },
  {
   "t": "Check",
   "say": "Each image is checked so doctors have clear pictures.",
   "icon": "microscope"
  }
 ],
 "school": [
  "Physics",
  "Biology",
  "Maths"
 ],
 "program": [
  {
   "label": "Year 1",
   "name": "Foundations",
   "subs": [
    {
     "n": "Anatomy",
     "what": "Body structure.",
     "do": "You learn bones and organs.",
     "q": "Which bones protect the brain?"
    },
    {
     "n": "Physics of imaging",
     "what": "How images are made.",
     "do": "You study X-rays and waves.",
     "q": "How do X-rays pass through the body?"
    },
    {
     "n": "Patient care",
     "what": "Looking after people.",
     "do": "You practise communication.",
     "q": "How do you calm a nervous patient?"
    }
   ]
  },
  {
   "label": "Years 2 and 3",
   "name": "Imaging methods",
   "subs": [
    {
     "n": "X-ray imaging",
     "what": "Standard pictures.",
     "do": "You practise positioning on models.",
     "q": "Why is position so important?"
    },
    {
     "n": "CT and MRI",
     "what": "Detailed scans.",
     "do": "You learn how each machine works.",
     "q": "What makes an MRI different from an X-ray?"
    },
    {
     "n": "Radiation safety",
     "what": "Staying safe.",
     "do": "You learn rules for staff and patients.",
     "q": "How do you reduce unneeded exposure?"
    }
   ]
  },
  {
   "label": "Final year",
   "name": "Hospital placement",
   "subs": [
    {
     "n": "Image evaluation",
     "what": "Judging picture quality.",
     "do": "You review sample images.",
     "q": "What makes an image unclear?"
    },
    {
     "n": "Ultrasound",
     "what": "Imaging with sound.",
     "do": "You practise basics.",
     "q": "Why is ultrasound used for pregnancy?"
    },
    {
     "n": "Professional practice",
     "what": "Working in a team.",
     "do": "You join hospital teams.",
     "q": "Why does the team need clear pictures?"
    }
   ]
  }
 ],
 "mentor": [
  "Radiographer Nour",
  "Radiographer (fictional)"
 ],
 "task": {
  "type": "diagnose",
  "setup": "Training scenario, not medical advice. You are a radiographer reviewing an X-ray of Hadi, a fictional patient who fell on his wrist.",
  "rule": "Look for clues in the picture and the story. If the image is unclear, retake rather than guess.",
  "clues": [
   {
    "label": "Image brightness",
    "finding": "Good.",
    "key": false
   },
   {
    "label": "Image detail",
    "finding": "Edge of the bone is hard to see.",
    "key": true
   },
   {
    "label": "Patient story",
    "finding": "Pain and swelling after a fall.",
    "key": true
   },
   {
    "label": "Image position",
    "finding": "Wrist was turned, bones overlap.",
    "key": true
   },
   {
    "label": "Patient comfort",
    "finding": "Willing to repeat the picture.",
    "key": false
   }
  ],
  "choices": [
   {
    "text": "Send it as it is",
    "correct": false,
    "why": "A doctor cannot read an unclear picture reliably."
   },
   {
    "text": "Stop the scan, he is fine",
    "correct": false,
    "why": "The pain and swelling still need a clear picture."
   },
   {
    "text": "Repeat the picture with better positioning",
    "correct": true,
    "why": "Overlapping bones hide detail. A clear retake helps the doctor."
   }
  ]
 },
 "day": [
  "Prepare patients and equipment",
  "Take images and check quality",
  "Write simple reports for the team"
 ],
 "careers": [
  "Radiographer",
  "CT technologist",
  "Ultrasound technician",
  "Imaging manager"
 ],
 "next": [
  "medicine",
  "medical-lab-science",
  "biomedical-engineering"
 ]
}
);
