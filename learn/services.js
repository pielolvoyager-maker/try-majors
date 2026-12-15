/* Tryversity v6 learning missions: services faculty (9 majors, 36 missions). */
window.TRY_LEARN = window.TRY_LEARN || {};
window.TRY_LEARN["hospitality-management"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Hospitality", title: "The guest journey",
  hook: "A hotel guest decides if they like you long before they reach the front desk. When does the stay really start?",
  predict: { q: "When does a guest's experience of a hotel begin?", options: ["At check-in", "When they first look or book", "When they get the key"], answer: 1,
    reveal: "It starts at the first look: the website, the booking email, the directions. Check-in is only one step in a longer journey." },
  ideas: [
    { t: "A stay is a journey", d: "Each step is a chance to impress guests or lose them.", viz: { kind: "steps", items: ["Book", "Arrive", "Stay", "Leave", "Tell others"] } },
    { t: "Touchpoints are small moments", d: "A touchpoint is any contact with the hotel: an email, a smile, a clean towel, a bill. Guests remember how they felt at each." },
    { t: "The ends matter most", d: "People remember the start and the end of a trip best. A warm welcome and a smooth goodbye lift the whole stay." }
  ],
  play: { type: "order", q: "Put a guest's journey in the right order.",
    items: ["Guest finds the hotel and books a room", "Guest arrives and checks in", "Guest uses the room, food and services", "Guest checks out and pays the bill", "Guest writes a review for others to read"],
    why: "The journey runs from booking to the review. Each step shapes the next one, and the review is where the whole stay is judged in public." },
  stretch: { type: "scene", q: "Real twist: a tired family arrives late and the lobby is busy. Tap what a manager should fix first.",
    spots: [
      { label: "Long queue at the desk", ok: true, fb: "Yes. Tired guests who wait feel unwelcome right at the start. Open another desk or check them in with a seat." },
      { label: "Flowers on the table", ok: false, fb: "Nice, but flowers do not fix a first moment of waiting." },
      { label: "Poster of the pool hours", ok: false, fb: "Useful later. It is not the first problem a tired guest meets." },
      { label: "Trolley by the door", ok: false, fb: "Worth tidying, but a waiting guest is a bigger problem." }
    ],
    why: "Arrival is a key touchpoint. A long wait at the very start shapes how guests feel for the rest of the stay." },
  rescue: { hint: "Think about the first touchpoint after a long trip. What would you want to happen straight away?",
    play: { type: "pick", q: "Which touchpoint happens after the guest has paid and left?",
      options: [
        { t: "Welcome drink at the door", ok: false, fb: "That happens on arrival, before the stay." },
        { t: "A thank-you email asking for feedback", ok: true, fb: "Yes. It comes after checkout and shows the hotel cares." },
        { t: "Housekeeping tidying the room", ok: false, fb: "That happens during the stay." }
      ],
      why: "Touchpoints exist before, during and after a stay. The follow-up email is an after-stay touchpoint." } },
  recall: { q: "What is a touchpoint in hospitality?", options: ["Any contact a guest has with the hotel", "A price on the menu", "A type of room key"], answer: 0, why: "A touchpoint is any moment of contact, from the website to the goodbye." },
  skill: "noticing", pro: "Hotel managers map the guest journey to find where guests wait or get confused, then fix those moments first."
},
{
  id: "m2", course: "Customer Service", title: "Fix it kindly and fast",
  hook: "A guest storms to the desk: the room is noisy and they are furious. Your first sentence sets the next ten minutes.",
  predict: { q: "A guest is angry. What helps most in the first moment?", options: ["Explain the hotel rules", "Listen and show you care", "Offer a discount"], answer: 1,
    reveal: "People calm down when they feel heard. Rules and discounts come later, once the guest knows you understand the problem." },
  ideas: [
    { t: "Listen first", d: "Let the guest finish. Many people calm down just by being heard.", viz: { kind: "steps", items: ["Listen", "Say sorry", "Fix it", "Follow up"] } },
    { t: "Say sorry, then solve", d: "A short, honest sorry shows respect. Then offer a real fix and say when it will happen." },
    { t: "Follow up", d: "Check later that the fix worked. The follow-up is what turns a complaint into a loyal guest." }
  ],
  play: { type: "spot", q: "A guest says the air conditioning is broken. Tap the reply that makes things worse.",
    lines: [
      { t: "I am sorry about that. Let me fix it now.", bad: false, fb: "Good. A sorry and a clear action." },
      { t: "That cannot be right. It worked yesterday.", bad: true, fb: "This argues with the guest. They feel called a liar." },
      { t: "I can move you to another room in ten minutes.", bad: false, fb: "A real fix with a time. That is helpful." },
      { t: "I will check back with you tonight.", bad: false, fb: "A follow-up shows you care." }
    ],
    why: "Arguing about who is right makes guests angrier. The best replies say sorry, offer a fix, give a time and follow up." },
  stretch: { type: "match", q: "Real twist: match each guest request to the best first move.",
    pairs: [["Wrong room key", "Apologise and issue a new key"], ["Allergy question", "Check with the kitchen, do not guess"], ["Lost phone charger", "Offer one to borrow"], ["Noise from next door", "Listen, then offer a quiet room"]],
    why: "A good reply fits the problem. Safety questions like allergies are never guessed: staff check with the people who know." },
  rescue: { hint: "Pick the reply that starts with sorry and then helps.",
    play: { type: "pick", q: "A guest says breakfast was cold. What is the best reply?",
      options: [
        { t: "Sorry about that. I will bring a hot plate now.", ok: true, fb: "Yes. A sorry and an action at once." },
        { t: "The kitchen is very busy in the mornings.", ok: false, fb: "That is an excuse. It does not fix the plate." },
        { t: "Most guests did not complain.", ok: false, fb: "This ignores the guest in front of you." }
      ],
      why: "Guests want their problem fixed. A sorry plus an action beats an excuse every time." } },
  recall: { q: "What is the best order for handling a complaint?", options: ["Listen, sorry, fix, follow up", "Argue, fix, forget", "Discount, sorry, leave"], answer: 0, why: "Listening first calms the guest, then you fix and check back." },
  skill: "people", pro: "Front desk teams are trained to turn complaints into fixes. A guest who is helped well often returns."
},
{
  id: "m3", course: "Hospitality Finance", title: "How full is the hotel?",
  hook: "Last night 52 of the hotel's 80 rooms were in use. Good night or bad?", viz: { kind: "bars", unit: "rooms", items: [{ t: "In use", v: 52 }, { t: "Available", v: 80 }], hi: 0 },
  predict: { q: "Which number tells you most about how busy a hotel is?", options: ["Number of staff", "Share of rooms in use", "Price of the best suite"], answer: 1,
    reveal: "Occupancy is the share of rooms in use. It shows how well the hotel fills what it has to sell." },
  ideas: [
    { t: "Occupancy is a percentage", d: "Occupancy = rooms used divided by rooms available, times 100. If 40 of 80 rooms are used, it is 50 percent." },
    { t: "Average daily rate", d: "ADR is the average price paid for each room that was used. A high ADR with empty rooms is not a win." },
    { t: "RevPAR joins them", d: "Revenue per available room is ADR times occupancy. It shows how much each room on offer earns on average." }
  ],
  play: { type: "calc", q: "A hotel has 80 rooms. Last night 52 were in use. What is the occupancy in percent?",
    given: [{ k: "Rooms available", v: 80 }, { k: "Rooms in use", v: 52 }], answer: 65, tol: 0.5, unit: "percent",
    steps: ["Occupancy = rooms in use divided by rooms available", "52 divided by 80 = 0.65", "0.65 times 100 = 65 percent"],
    why: "Occupancy compares what was used to what was on offer. 52 out of 80 is 65 percent." },
  stretch: { type: "calc", q: "Real twist: the same 80 rooms. Occupancy was 65 percent and the average rate was $120. What is RevPAR in dollars?",
    given: [{ k: "ADR", v: "$120" }, { k: "Occupancy", v: "65 percent" }], answer: 78, tol: 0.5, unit: "dollars",
    steps: ["RevPAR = ADR times occupancy", "$120 times 0.65 = $78", "Each available room earned $78 on average"],
    why: "RevPAR spreads the money over every available room, empty ones too. 120 times 0.65 is 78." },
  rescue: { hint: "Divide the rooms in use by the rooms available. 45 out of 60 is 3 out of 4.",
    play: { type: "estimate", q: "A hotel has 60 rooms and 45 are in use. Slide to the occupancy in percent.",
      min: 0, max: 100, step: 1, unit: "percent", start: 30, answer: [74, 76],
      why: "45 divided by 60 is 0.75, which is 75 percent." } },
  recall: { q: "How do you work out occupancy?", options: ["Rooms in use divided by rooms available", "Rooms available times price", "Staff divided by guests"], answer: 0, why: "Occupancy compares rooms used with rooms on offer, as a percentage." },
  skill: "numbers", pro: "Revenue managers watch occupancy and rate every day and change prices to fill rooms without selling too cheap."
},
{
  id: "m4", course: "Rooms Division", title: "The double-booked room",
  hook: "A hotel sold the last room twice. Two tired guests are standing at your desk and only one room is ready.",
  predict: { q: "What is the best way to handle a double booking?", options: ["Hide it and hope", "Be honest and find a solution", "Choose the guest who looks richer"], answer: 1,
    reveal: "Honesty and a real solution protect trust. Hiding the problem or choosing by looks is unfair and makes things worse." },
  ideas: [
    { t: "Overbooking is a known risk", d: "Hotels sometimes sell more rooms than they have, because some guests cancel. Sometimes the guess is wrong." },
    { t: "Fairness beats favourites", d: "Use a clear rule, such as who booked first. Never choose by how someone looks, speaks or dresses." },
    { t: "Tell the truth, offer a fix", d: "Say what happened, say sorry, and offer a real solution such as a nearby hotel with paid transport." }
  ],
  play: { type: "decide", q: "Two guests, one room. You must choose how to act.",
    steps: [
      { q: "How do you decide who gets the room?", options: [
        { t: "The guest who booked first keeps it", score: 2, fb: "Fair and easy to explain. A clear rule protects you." },
        { t: "The guest who looks more important", score: 0, fb: "Unfair. Looks are not a rule, and guests notice." },
        { t: "Flip a coin without telling them", score: 1, fb: "Fairer than looks, but it hides the real reason." }
      ] },
      { q: "What do you tell the other guest?", options: [
        { t: "Say sorry, explain, and offer a nearby hotel with a free ride", score: 2, fb: "Honest, kind and practical. They get a real solution." },
        { t: "Say the system is broken and walk away", score: 0, fb: "This avoids the problem and leaves them stuck." },
        { t: "Promise a room will free up soon, without checking", score: 0, fb: "A promise you cannot keep makes things worse later." }
      ] }
    ],
    why: "A fair rule, an honest explanation and a real fix keep trust even when the hotel makes a mistake." },
  stretch: { type: "pick", q: "Real twist: the guest who lost the room says they will leave a bad review unless you move the other guest. What do you do?",
    options: [
      { t: "Stay fair, stay kind, and offer them the best fix you can", ok: true, fb: "Yes. Pressure should not change a fair rule. Offer the best help available." },
      { t: "Give in and move the other guest out", ok: false, fb: "That is unfair to a guest who did nothing wrong." },
      { t: "Ignore the threat and refuse to help", ok: false, fb: "You can stay firm and still be helpful." }
    ],
    why: "Good hospitality managers hold to fair rules even under pressure, and still work hard to help the guest who lost out." },
  rescue: { hint: "Which choice is fair and gives a clear reason to both guests?",
    play: { type: "pick", q: "Which rule is easiest to defend for who keeps the room?",
      options: [
        { t: "Booked first keeps it", ok: true, fb: "Yes. It is clear and anyone can check it." },
        { t: "Whoever complains loudest", ok: false, fb: "This rewards pressure instead of fairness." },
        { t: "Whoever pays most", ok: false, fb: "Both already paid. It is not a fair rule." }
      ],
      why: "A fair rule must be clear and the same for everyone. Booking time is easy to check." } },
  recall: { q: "What is a fair way to settle a double booking?", options: ["A clear rule like booked first", "Pick the richest guest", "Pick the loudest guest"], answer: 0, why: "Clear rules treat everyone the same." },
  skill: "arguing", pro: "Duty managers handle these cases often. Honest talk and fair rules protect the hotel's name."
}
] };
window.TRY_LEARN["tourism-management"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Tourism", title: "Who is a tourist?",
  hook: "A family visits a city for a weekend. Lots of different businesses earn money from them. How many can you name?",
  predict: { q: "Which one is part of the tourism industry?", options: ["Only hotels", "Hotels, transport, food and attractions", "Only airlines"], answer: 1,
    reveal: "Tourism is a chain of businesses. Visitors need to get there, stay, eat and do things, so many jobs depend on them." },
  ideas: [
    { t: "A tourist is a visitor", d: "A tourist travels away from home for leisure, family or work and stays for a short time before going back." },
    { t: "Tourism is a chain", d: "A weak link spoils the trip.", viz: { kind: "steps", items: ["Transport", "Stays", "Food", "Attractions", "Guides"] } },
    { t: "Visitors spend locally", d: "Money a visitor spends supports local jobs, which is why places care about looking after their visitors." }
  ],
  play: { type: "multi", q: "Tap everything that is part of the tourism chain.",
    options: [
      { t: "A tour guide", ok: true }, { t: "A hotel", ok: true }, { t: "A bus company that takes visitors to sights", ok: true },
      { t: "A plumber who only works in local homes", ok: false }, { t: "A school exam office", ok: false }
    ],
    why: "Guides, hotels and transport all serve visitors. Businesses that never serve visitors are outside the tourism chain." },
  stretch: { type: "sort", q: "Real twist: sort what visitors need into the stage of the trip.",
    bins: ["Getting there", "Staying", "Doing"],
    cards: [{ t: "Airport shuttle", bin: 0 }, { t: "Train ticket", bin: 0 }, { t: "Guest house room", bin: 1 }, { t: "Camp site", bin: 1 }, { t: "Museum entry", bin: 2 }, { t: "Boat tour", bin: 2 }],
    why: "Every visitor needs a way to travel, a place to sleep and something to do. A good destination covers all three." },
  rescue: { hint: "A trip needs somewhere to sleep, a way to move and something to see.",
    play: { type: "pick", q: "Which is a visitor attraction?",
      options: [
        { t: "A castle open for tours", ok: true, fb: "Yes. Visitors come to see and do things there." },
        { t: "A bus engine workshop", ok: false, fb: "It helps buses run, but visitors do not come to see it." },
        { t: "A tax office", ok: false, fb: "It is not something visitors travel for." }
      ],
      why: "Attractions are the reason people travel to a place." } },
  recall: { q: "Which best describes the tourism chain?", options: ["Transport, stays, food and attractions linked together", "Only hotels and airlines", "Only tour guides"], answer: 0, why: "Many businesses link together to serve visitors, and a weak link spoils the trip." },
  skill: "systems", pro: "Destination managers study the whole visitor chain and work with hotels, transport and attractions together."
},
{
  id: "m2", course: "Tour Planning", title: "Make the hours fit",
  hook: "A school group has one day to see three places. The clock decides what is possible.", viz: { kind: "bars", unit: "min", items: [{ t: "First stop", v: 40 }, { t: "Second stop", v: 90 }, { t: "Third stop", v: 50 }, { t: "Each bus ride", v: 30 }], hi: 1 },
  predict: { q: "A tour planner mostly makes sure that...", options: ["Every stop is as long as possible", "The plan fits the time and has some spare time", "The bus drives fast"], answer: 1,
    reveal: "A plan must fit the time available, with a buffer. Traffic, queues and toilet stops always add minutes." },
  ideas: [
    { t: "Count every minute", d: "Add visit times and travel times. If the total is bigger than the day, something must go." },
    { t: "Keep a buffer", d: "Add spare time between stops. Delays are normal, so a plan with zero spare time breaks quickly." },
    { t: "Must-dos come first", d: "Put the stops everyone cares about first. Extras go in only if time is left." }
  ],
  play: { type: "calc", q: "A day trip lasts 6 hours. Three stops take 40, 90 and 50 minutes. Two bus rides take 30 minutes each. How many minutes are spare?",
    given: [{ k: "Day length", v: "6 hours" }, { k: "Stops", v: "40 + 90 + 50 minutes" }, { k: "Bus rides", v: "2 x 30 minutes" }], answer: 120, tol: 0, unit: "minutes",
    steps: ["6 hours = 360 minutes", "Stops: 40 + 90 + 50 = 180 minutes", "Bus rides: 2 x 30 = 60 minutes", "Spare: 360 - 180 - 60 = 120 minutes"],
    why: "Total planned time is 240 minutes out of 360, so 120 are left over for meals, delays and extras." },
  stretch: { type: "order", q: "Real twist: a planner builds the day. Put the steps in the best order.",
    items: ["List the stops and how long each takes", "Mark the must-do stops", "Add the travel time between stops", "Add a buffer for delays", "Add extras only if time is left"],
    why: "Start with facts, protect the must-dos, count travel, add a buffer, and only then fill any spare time." },
  rescue: { hint: "Convert hours to minutes first. Then subtract each part.",
    play: { type: "pick", q: "A day has 360 minutes and the planned stops and travel take 300. What is left?",
      options: [
        { t: "60 minutes", ok: true, fb: "Yes. 360 minus 300 is 60." },
        { t: "30 minutes", ok: false, fb: "Check the subtraction: 360 minus 300." },
        { t: "100 minutes", ok: false, fb: "That is too many. 360 minus 300 is 60." }
      ],
      why: "Subtract the planned time from the day. 360 minus 300 is 60 minutes." } },
  recall: { q: "Why do planners add a buffer?", options: ["Delays always happen", "To make the day shorter", "To skip must-dos"], answer: 0, why: "A buffer absorbs delays so one late stop does not ruin the day." },
  skill: "planning", pro: "Tour operators plan every itinerary minute by minute, then keep a buffer for real life."
},
{
  id: "m3", course: "Tourism Marketing", title: "Match the message",
  hook: "The same beach can be sold as a family holiday or as a diving adventure. The words you choose bring different visitors.",
  predict: { q: "Which advert will work best for teenagers?", options: ["Quiet rooms and early dinners", "Waterslides and group activities", "Retirement discounts"], answer: 1,
    reveal: "Marketing starts with who you want. Teenagers care about fun and friends, so the message must speak to that." },
  ideas: [
    { t: "Know your visitor", d: "A target group is the kind of visitor you want: families, divers, students, or older couples." },
    { t: "Speak their language", d: "Each group wants something different. Families want safety, divers want clear water, students want low prices." },
    { t: "Say it with proof", d: "Real photos, honest reviews and clear facts work better than big claims that visitors cannot check." }
  ],
  play: { type: "match", q: "Match each visitor group to the message that suits it best.",
    pairs: [["Families with young kids", "Safe beach, shallow water, kids club"], ["Scuba divers", "Clear water and reef dive trips"], ["Students on a budget", "Shared rooms and cheap bus passes"], ["History lovers", "Guided tours of old ruins"]],
    why: "A message works when it answers what that group cares about. The wrong message to the right visitor still falls flat." },
  stretch: { type: "fill", q: "Real twist: complete the marketing rule.",
    text: "First choose your ___ group, then write a message about what it ___, and back it up with real ___.",
    blanks: [{ answer: "target", options: ["target", "rival", "random"] }, { answer: "wants", options: ["wants", "owns", "fears"] }, { answer: "proof", options: ["proof", "secrets", "rumours"] }],
    why: "Marketing starts with a clear audience, speaks to their wants, and uses proof such as honest photos and reviews." },
  rescue: { hint: "Think about what a group of friends on a budget cares about most.",
    play: { type: "pick", q: "Which message suits students on a tight budget?",
      options: [
        { t: "Luxury spa weekend", ok: false, fb: "Spa weekends cost a lot. Students would skip it." },
        { t: "Cheap shared rooms near the beach", ok: true, fb: "Yes. It speaks to a low budget." },
        { t: "Private guided yacht trip", ok: false, fb: "Too expensive for most students." }
      ],
      why: "A message works when it matches what the group can afford and wants." } },
  recall: { q: "What should you choose before writing a tourism advert?", options: ["The target group", "The longest slogan", "The most colours"], answer: 0, why: "Knowing who the advert is for shapes everything else." },
  skill: "words", pro: "Tourism boards test messages on different groups and keep the ones that bring the right visitors."
},
{
  id: "m4", course: "Sustainable Tourism", title: "Too many visitors",
  hook: "A famous cove is so crowded that the sand wears away and locals cannot park. Do you limit the crowd?",
  predict: { q: "What can happen if too many visitors arrive at a fragile place?", options: ["Nothing changes", "The place can be damaged and lose its charm", "The place always gets better"], answer: 1,
    reveal: "Crowds can wear down paths, disturb wildlife and push out locals. A damaged place is less attractive to visit." },
  ideas: [
    { t: "Places have limits", d: "Carrying capacity is the number of visitors a place can handle before harm or crowding starts." },
    { t: "Trade-offs are real", d: "More visitors means more money, but also more wear, noise and cost to locals. Managers must balance both." },
    { t: "Share the benefits", d: "Good tourism keeps jobs and profit in the local community and protects what visitors came to see." }
  ],
  play: { type: "decide", q: "A fragile cove has too many visitors. You are the manager.",
    steps: [
      { q: "What is your first move?", options: [
        { t: "Count visitors and set a daily limit with booking slots", score: 2, fb: "A limit based on facts protects the place and keeps visits fair." },
        { t: "Ignore it because more visitors means more money", score: 0, fb: "Short-term money, long-term damage. The cove loses its appeal." },
        { t: "Close the cove forever without asking anyone", score: 1, fb: "It protects the place, but locals who earn from it were never asked." }
      ] },
      { q: "Local guides worry the limit will cut their income. What do you do?", options: [
        { t: "Meet them, explain the limit, and spread visits across the day and other sites", score: 2, fb: "Listening and sharing the plan keeps the community on your side." },
        { t: "Tell them the rule is final and leave", score: 0, fb: "Ignoring the people affected makes rules hard to keep." },
        { t: "Let guides ignore the limit", score: 0, fb: "An unfair exception breaks the plan for everyone." }
      ] }
    ],
    why: "Sustainable tourism uses facts to set limits, then works with locals so benefits and costs are shared fairly." },
  stretch: { type: "multi", q: "Real twist: tap two ways to cut crowding without losing visitors.",
    options: [
      { t: "Offer timed entry slots", ok: true, fb: "Spreads people through the day." },
      { t: "Promote quieter nearby sites", ok: true, fb: "Moves some visitors to places with space." },
      { t: "Remove all bins to save money", ok: false, fb: "Litter would grow." },
      { t: "Sell unlimited tickets at the gate", ok: false, fb: "That makes crowding worse." }
    ],
    why: "Timed slots and alternative sites spread visitors out, so the cove stays open and protected." },
  rescue: { hint: "Pick the choice that protects the place and still welcomes people.",
    play: { type: "pick", q: "Which plan protects a fragile path and keeps it open?",
      options: [
        { t: "Mark a clear route and limit group size", ok: true, fb: "Yes. It protects the ground and keeps visits possible." },
        { t: "Let everyone walk anywhere", ok: false, fb: "Walking everywhere wears down the whole area." },
        { t: "Close it with no plan", ok: false, fb: "Closing with no plan loses the visitors and local income." }
      ],
      why: "Good management protects the place and keeps it open, instead of choosing only one side." } },
  recall: { q: "What is carrying capacity?", options: ["How many visitors a place can handle", "The size of a tour bus", "Luggage weight"], answer: 0, why: "Beyond that number, the place starts to suffer." },
  skill: "arguing", pro: "Sustainability officers measure visitor numbers and agree limits with locals, businesses and rangers."
}
] };
window.TRY_LEARN["sports-science"] = { v: 1, missions: [
{
  id: "m1", course: "Anatomy", title: "Muscles work in pairs",
  hook: "To bend your arm a muscle pulls. But what pulls it straight again? Muscles can only pull, never push.",
  predict: { q: "When your biceps bends your elbow, what straightens it?", options: ["The same biceps pushing", "A different muscle on the other side", "Gravity only"], answer: 1,
    reveal: "Muscles only pull. A second muscle on the opposite side of the limb pulls the other way. They work as a pair." },
  ideas: [
    { t: "Muscles only pull", d: "A muscle shortens to pull a bone. It cannot push, so every movement needs a partner muscle pulling back." },
    { t: "Pairs work in opposite", d: "Biceps bend the elbow and triceps straighten it. At the knee, hamstrings bend it and quadriceps straighten it." },
    { t: "Joints are the hinges", d: "Bones move around joints. The muscle pulls a bone across the joint, like a rope pulling a door." }
  ],
  play: { type: "match", q: "Match each movement to the muscle that does it.",
    pairs: [["Bend the elbow", "Biceps"], ["Straighten the elbow", "Triceps"], ["Straighten the knee", "Quadriceps"], ["Bend the knee", "Hamstrings"]],
    why: "Each joint has an opposite pair. One muscle bends the joint and its partner straightens it." },
  stretch: { type: "scene", q: "Real twist: you kick a ball. Tap the muscle group that straightens the knee.",
    spots: [
      { label: "Front of the thigh", ok: true, fb: "Yes. The quadriceps at the front straighten the knee in a kick." },
      { label: "Back of the thigh", ok: false, fb: "Those are the hamstrings. They bend the knee." },
      { label: "Upper arm", ok: false, fb: "The arm does not straighten the knee." },
      { label: "Back of the lower leg", ok: false, fb: "The calf mostly lifts the heel and points the foot." }
    ],
    why: "The quadriceps at the front of the thigh pull to straighten the knee. The hamstrings behind are the opposite partner." },
  rescue: { hint: "Think of the elbow: biceps in front bends it, triceps behind straightens it.",
    play: { type: "pick", q: "Which muscle straightens the elbow?",
      options: [
        { t: "Triceps", ok: true, fb: "Yes. The triceps on the back of the upper arm straighten the elbow." },
        { t: "Biceps", ok: false, fb: "The biceps bend the elbow. Its partner straightens it." },
        { t: "Quadriceps", ok: false, fb: "The quadriceps are in the thigh, not the arm." }
      ],
      why: "Biceps and triceps are a pair. One bends the elbow, the other straightens it." } },
  recall: { q: "Why do muscles come in pairs?", options: ["Muscles can only pull", "Muscles are lazy", "Bones are heavy"], answer: 0, why: "A muscle cannot push, so a partner pulls the opposite way." },
  skill: "noticing", pro: "Physiotherapists and coaches check which muscles of a pair are weak or tight to prevent injury."
},
{
  id: "m2", course: "Physiology of Exercise", title: "Your heart as a gauge",
  hook: "A coach tells you to run at 70 percent effort. How do you know what 70 percent feels like without a coach counting?",
  predict: { q: "When you start running, your heart rate...", options: ["Stays the same", "Rises to bring more oxygen to muscles", "Drops to save energy"], answer: 1,
    reveal: "Working muscles need more oxygen. The heart beats faster to deliver it." },
  ideas: [
    { t: "Heart rate rises with effort", d: "Harder exercise needs more oxygen, so the heart beats faster. Beats per minute is a simple gauge of effort." },
    { t: "A rule of thumb for the maximum", d: "A rough estimate of maximum heart rate is 220 minus your age. It is only a guide, not a test." },
    { t: "Zones guide training", d: "Easy work is around 50 to 70 percent of maximum. Harder work uses higher zones for shorter times." }
  ],
  play: { type: "calc", q: "A 15 year old uses 220 minus age for maximum heart rate. What is 70 percent of that maximum, in beats a minute?",
    given: [{ k: "Age", v: 15 }, { k: "Rule", v: "max = 220 - age" }, { k: "Target", v: "70 percent of max" }], answer: 143.5, tol: 1, unit: "beats a minute",
    steps: ["Maximum = 220 - 15 = 205", "70 percent = 0.7 times 205", "0.7 x 205 = 143.5 beats a minute"],
    why: "Maximum is about 205, and 70 percent of it is 143.5. Because it is a rough rule, 143 or 144 is fine." },
  stretch: { type: "estimate", q: "Real twist: you count 22 beats at your wrist in 15 seconds. Slide to beats per minute.",
    min: 40, max: 160, step: 1, unit: "beats a minute", start: 60, answer: [87, 89],
    why: "15 seconds is a quarter of a minute. 22 times 4 is 88 beats a minute." },
  rescue: { hint: "Count for 15 seconds, then multiply by 4 because 4 x 15 seconds = 1 minute.",
    play: { type: "fill", q: "Complete the pulse method.",
      text: "A pulse counted for 15 seconds is multiplied by ___ to get beats per ___.",
      blanks: [{ answer: "4", options: ["2", "4", "10"] }, { answer: "minute", options: ["second", "minute", "hour"] }],
      why: "There are four 15-second blocks in one minute, so you multiply by 4." } },
  recall: { q: "What is a simple rule of thumb for maximum heart rate?", options: ["220 minus your age", "100 plus your age", "Your height in cm"], answer: 0, why: "It is a rough guide, not a test." },
  skill: "numbers", pro: "Sport scientists use heart rate to set training zones and check recovery between sessions."
},
{
  id: "m3", course: "Training Methods", title: "Stress, then rest",
  hook: "Muscles do not grow during the workout. They grow after it. So what is the secret of getting stronger?",
  predict: { q: "When do your muscles adapt and get stronger?", options: ["During the hardest rep", "During recovery after training", "Only on match day"], answer: 1,
    reveal: "The body adapts during rest and sleep. Without recovery, you do not get stronger.", viz: { kind: "steps", items: ["Train", "Recover", "Stronger"] } },
  ideas: [
    { t: "Progressive overload", d: "To improve, the body needs a bit more than it is used to: slightly more weight, distance or speed." },
    { t: "Small steps", d: "A small, steady increase lets the body adapt. Big jumps raise the risk of injury and tiredness." },
    { t: "Recovery is part of training", d: "Sleep, food and rest days are when the body rebuilds. Skipping them stops progress." }
  ],
  play: { type: "sort", q: "Sort each action into more demand or recovery.",
    bins: ["More demand", "Recovery"],
    cards: [{ t: "Run 5 percent further", bin: 0 }, { t: "Add one extra set", bin: 0 }, { t: "Sleep nine hours", bin: 1 }, { t: "Take a rest day", bin: 1 }, { t: "Lift a slightly heavier weight", bin: 0 }, { t: "Do an easy stretch day", bin: 1 }],
    why: "Training needs both: a little more demand to give the body a reason to change, then recovery so it can rebuild." },
  stretch: { type: "spot", q: "Real twist: a beginner's 4-week plan has a flaw. Tap the part that breaks a good plan.",
    lines: [
      { t: "Week 1: jog 10 minutes, 3 days", bad: false, fb: "A gentle start." },
      { t: "Week 2: jog 11 minutes, 3 days", bad: false, fb: "A small step up. Good." },
      { t: "Week 3: jog 30 minutes, 6 days", bad: true, fb: "A huge jump with almost no rest. Injury risk is high." },
      { t: "Week 4: back to 12 minutes with rest days", bad: false, fb: "A planned easier week helps recovery." }
    ],
    why: "Overload must be small and steady with rest days. Almost tripling the time and doubling the days is too much, too fast." },
  rescue: { hint: "Good plans go up a little, not a lot, and always include rest.",
    play: { type: "pick", q: "Which is the better next step after jogging 10 minutes?",
      options: [
        { t: "Jog 11 minutes", ok: true, fb: "Yes. A small step lets the body adapt." },
        { t: "Jog 30 minutes", ok: false, fb: "That is three times as much. Too big a jump." },
        { t: "Jog 10 minutes every day with no rest", ok: false, fb: "No rest stops the body rebuilding." }
      ],
      why: "A small increase plus rest is the heart of progressive overload." } },
  recall: { q: "What is progressive overload?", options: ["Gradually asking the body for a bit more", "Doing the most you can every day", "Never changing your routine"], answer: 0, why: "Small steady increases let the body adapt safely." },
  skill: "planning", pro: "Strength coaches write week-by-week plans that add load slowly and schedule recovery on purpose."
},
{
  id: "m4", course: "Sport Psychology", title: "Playing through pain",
  hook: "The final is tomorrow. Your teammate says her knee gives sharp pain but she begs you not to tell the coach. What now?",
  predict: { q: "A teammate has sharp pain but wants to keep playing. Best move?", options: ["Keep her secret", "Tell the coach or a trusted adult", "Tell her to just push through"], answer: 1,
    reveal: "Sharp pain is a warning sign. A coach or trained adult can check it. Keeping it secret could let a small problem become a big one." },
  ideas: [
    { t: "Pain is information", d: "Tiredness is normal in sport. Sharp or worsening pain is a signal to stop and get it checked." },
    { t: "Safety beats one match", d: "A missed game can be recovered. A serious injury can last months." },
    { t: "Be kind and honest", d: "Telling a trusted adult is a way to look after a friend, not betray her. Say it kindly and explain why." }
  ],
  play: { type: "decide", q: "Your teammate has sharp knee pain the day before the final.",
    steps: [
      { q: "What do you say to her first?", options: [
        { t: "Say you are worried and want her checked before the final", score: 2, fb: "Kind and honest. It shows care, not blame." },
        { t: "Tell her she is being dramatic", score: 0, fb: "Dismissing pain can lead to a worse injury." },
        { t: "Say nothing and hope it is fine", score: 0, fb: "Staying silent leaves her at risk." }
      ] },
      { q: "She still says no. What do you do?", options: [
        { t: "Tell the coach or physio, and tell her you did it because you care", score: 2, fb: "Safety comes first. Being open with her keeps trust." },
        { t: "Tell the whole team on the group chat", score: 1, fb: "The right idea of speaking up, but too public. Go to the adult responsible." },
        { t: "Keep the secret, she asked you to", score: 0, fb: "A promise should not put someone's health at risk." }
      ] }
    ],
    why: "Safety beats a single match. Tell the right adult, and be open with your friend about why." },
  stretch: { type: "multi", q: "Real twist: tap two things a coach should do when a player reports sharp pain.",
    options: [
      { t: "Take the player out of the game", ok: true, fb: "Stopping prevents more harm." },
      { t: "Get a qualified person to check it", ok: true, fb: "A physio or doctor can tell what it is." },
      { t: "Tell her to run it off", ok: false, fb: "Playing on can make it worse." },
      { t: "Wait to see if it goes away by itself", ok: false, fb: "Waiting while playing risks injury." }
    ],
    why: "Safe sport stops play and gets a proper check, because the cost of a wrong guess is a longer injury." },
  rescue: { hint: "Which choice puts the player's health ahead of the match?",
    play: { type: "pick", q: "A player feels sharp pain halfway through a game. What is the safest step?",
      options: [
        { t: "Stop playing and tell the coach", ok: true, fb: "Yes. Stop and get it checked." },
        { t: "Finish the game and tell no one", ok: false, fb: "That puts her health at risk." },
        { t: "Ask teammates to hide it", ok: false, fb: "Hiding it hides the risk." }
      ],
      why: "Stop first, then tell the right person. The game can wait." } },
  recall: { q: "What should sharp, worsening pain make you do?", options: ["Stop and get it checked", "Play harder", "Ignore it"], answer: 0, why: "Sharp pain is a warning, not a challenge." },
  skill: "people", pro: "Team physios and sport psychologists help players speak up about pain without fear of losing their place."
}
] };
window.TRY_LEARN["physical-education"] = { v: 1, missions: [
{
  id: "m1", course: "Anatomy", title: "Why we warm up",
  hook: "Cars run better once the engine is warm. Your body is the same. But what happens inside you in five minutes of jogging?",
  predict: { q: "What does a good warm-up do?", options: ["Makes you tired before you start", "Wakes up the body for harder movement", "Only makes the lesson shorter"], answer: 1,
    reveal: "A warm-up raises heart rate and gets muscles and joints moving, so the body is ready for harder work." },
  ideas: [
    { t: "Raise the pulse", d: "Light jogging makes the heart beat faster and sends more blood and oxygen to the muscles." },
    { t: "Loosen the joints", d: "Moving arms, hips and knees through their range gets the joints ready to move freely." },
    { t: "Practise the movement", d: "End the warm-up by doing the coming skill slowly. Then the body is ready for full speed." }
  ],
  play: { type: "order", q: "Put a good warm-up in the right order.",
    items: ["Gentle jog to raise the pulse", "Joint circles for shoulders and hips", "Dynamic stretches like leg swings", "Practise the skill slowly", "Start the full-speed game"],
    why: "A warm-up builds up in steps, from general to specific, so the body is ready for full speed by the end." },
  stretch: { type: "scene", q: "Real twist: your class is about to sprint. Tap the best warm-up to do first.",
    spots: [
      { label: "Light jog and leg swings", ok: true, fb: "Yes. It raises the pulse and gets the leg muscles moving." },
      { label: "Sit and chat", ok: false, fb: "A cold body is not ready to sprint." },
      { label: "Sprint at full speed now", ok: false, fb: "Full speed comes last, after the body is ready." },
      { label: "Long cold stretch", ok: false, fb: "Moving stretches suit a warm-up better than a long hold." }
    ],
    why: "Before fast work, raise the pulse and move the joints, then add moving stretches, and finally practise the skill slowly." },
  rescue: { hint: "A warm-up raises two things: the temperature of the body and the pulse.",
    play: { type: "fill", q: "Complete the idea.",
      text: "A warm-up raises body ___ and heart ___ before harder work.",
      blanks: [{ answer: "temperature", options: ["temperature", "weight", "height"] }, { answer: "rate", options: ["rate", "colour", "size"] }],
      why: "Warm muscles move better and a faster heart delivers more oxygen." } },
  recall: { q: "What is a good last part of a warm-up?", options: ["Practise the skill slowly", "A long nap", "Full-speed match"], answer: 0, why: "Slow practice prepares the exact movement." },
  skill: "systems", pro: "PE teachers lead a warm-up at the start of every lesson, to prepare bodies and set the mood."
},
{
  id: "m2", course: "Teaching Basics", title: "Show, say, do",
  hook: "You explain a new skill for three minutes. Then half the class asks, what are we doing? What went wrong?",
  predict: { q: "What helps students learn a new skill fastest?", options: ["A long talk", "A quick demo, then a go", "Reading the rule book"], answer: 1,
    reveal: "Seeing it and trying it beats a long talk, which wastes practice time.", viz: { kind: "steps", items: ["Show", "Say one tip", "Do"] } },
  ideas: [
    { t: "Short and clear", d: "Give one or two instructions at a time. A long list is forgotten by the time students start." },
    { t: "Show it", d: "A demonstration lets students copy what they see. Seeing a skill beats hearing about it." },
    { t: "Check and give feedback", d: "Watch them try, then give quick, kind, specific tips so each person can improve." }
  ],
  play: { type: "spot", q: "A teacher introduces a new throw. Tap the weak teaching move.",
    lines: [
      { t: "Shows the throw once at normal speed and once slowly", bad: false, fb: "A slow demo helps students see each part." },
      { t: "Gives ten instructions in one go", bad: true, fb: "Ten instructions at once is too many to remember." },
      { t: "Lets students try straight away in pairs", bad: false, fb: "More practice time is great." },
      { t: "Gives one clear tip to each pair", bad: false, fb: "Specific tips help students improve." }
    ],
    why: "Short instructions, a demo, quick practice and specific feedback beat a long talk." },
  stretch: { type: "calc", q: "Real twist: 24 minutes of practice are split equally between 4 stations. How many minutes does each station get?",
    given: [{ k: "Practice time", v: "24 minutes" }, { k: "Stations", v: 4 }], answer: 6, tol: 0, unit: "minutes",
    steps: ["Equal time means divide the total by the stations", "24 divided by 4 = 6", "Each group spends 6 minutes at each station"],
    why: "Dividing practice time equally makes sure every group gets the same turn. 24 divided by 4 is 6." },
  rescue: { hint: "Which choice has the demo first and a quick try next?",
    play: { type: "pick", q: "Which is the best way to introduce a new skill?",
      options: [
        { t: "Show it, say one tip, let them try", ok: true, fb: "Yes. See, hear, do." },
        { t: "Read the rules for ten minutes", ok: false, fb: "Students lose interest and have no practice time." },
        { t: "Let them guess with no help", ok: false, fb: "They may practise a wrong habit." }
      ],
      why: "Show, say one tip, then do. That order gives clarity and lots of practice." } },
  recall: { q: "Why give only one or two instructions at a time?", options: ["A long list is forgotten before students start", "Students dislike teachers", "It saves paper"], answer: 0, why: "Short, clear instructions are remembered, so practice time is used well." },
  skill: "words", pro: "Teachers plan every instruction to be short, and they practise saying it clearly."
},
{
  id: "m3", course: "Games and Sports", title: "Change one thing: STEP",
  hook: "Same game, different players. For some it is too easy and for others too hard. A good teacher tweaks, not cancels.",
  predict: { q: "A game is too hard for some students. What is best?", options: ["Stop the game", "Adjust it so more students can succeed", "Send them out"], answer: 1,
    reveal: "Good teachers change the game a little so every student can take part and feel challenged." },
  ideas: [
    { t: "STEP is a checklist", d: "Four simple dials for adapting any game.", viz: { kind: "steps", items: ["Space", "Task", "Equipment", "People"] } },
    { t: "Change one thing", d: "Alter one dial at a time. Then you can see which change helped." },
    { t: "Success feels good", d: "When a task is challenging but doable, students stay keen. Too easy is boring and too hard makes them quit." }
  ],
  play: { type: "match", q: "Match each STEP change to what it means.",
    pairs: [["Space", "Make the court smaller or bigger"], ["Task", "Change the rules or the goal"], ["Equipment", "Use a lighter or bigger ball"], ["People", "Change the group sizes"]],
    why: "STEP gives you four dials: space, task, equipment and people. Change one and watch what happens." },
  stretch: { type: "pick", q: "Real twist: in a catching game most students drop the ball. Which is the best single change?",
    options: [
      { t: "Use a bigger, softer ball", ok: true, fb: "An equipment change makes catching easier right away." },
      { t: "Make the court twice as large and add three rules", ok: false, fb: "Several changes at once makes it hard to know what helped." },
      { t: "Make the throw faster", ok: false, fb: "That makes it harder, not easier." }
    ],
    why: "Change one dial at a time. A softer ball is an equipment change that helps catching straight away." },
  rescue: { hint: "Which dial changes the thing you hold?",
    play: { type: "pick", q: "Which STEP letter is about the ball or racket?",
      options: [
        { t: "E, for Equipment", ok: true, fb: "Yes. Equipment is what you use." },
        { t: "S, for Space", ok: false, fb: "Space is the area you play in." },
        { t: "P, for People", ok: false, fb: "People is about the groups." }
      ],
      why: "Equipment covers balls, rackets and anything students use." } },
  recall: { q: "What do the four letters of STEP stand for?", options: ["Space, Task, Equipment, People", "Sport, Time, Energy, Points", "Speed, Throw, Effort, Play"], answer: 0, why: "Four dials to adjust any game." },
  skill: "making", pro: "Teachers adapt games every lesson so a mixed class can all play and improve."
},
{
  id: "m4", course: "Inclusive PE", title: "Picking teams fairly",
  hook: "Two captains pick teams one by one. The last students left wait, hearing every name but theirs. Is there a better way?",
  predict: { q: "Captains choosing teams aloud usually makes the last students feel...", options: ["Proud", "Left out", "Excited"], answer: 1,
    reveal: "Waiting to be picked last feels bad. Teachers can choose teams so nobody is singled out." },
  ideas: [
    { t: "Everyone belongs", d: "Every student has a right to join in, whatever their skill, size, or confidence." },
    { t: "Teachers pick teams", d: "Mixed teams made by the teacher, by numbers, or at random avoid public ranking." },
    { t: "Praise effort and teamwork", d: "Notice effort, kindness and teamwork, not only winning or being the fastest." }
  ],
  play: { type: "decide", q: "You are the PE teacher before a game.",
    steps: [
      { q: "How do you make the teams?", options: [
        { t: "You make balanced teams quietly, or use random numbers", score: 2, fb: "Nobody is picked last and teams are balanced." },
        { t: "Let the two best players pick", score: 0, fb: "The last students are singled out." },
        { t: "Let friends form their own", score: 1, fb: "Faster, but some students may be left alone." }
      ] },
      { q: "A student with a sore wrist wants to play. What do you do?", options: [
        { t: "Give a role that suits them, like a scorer or a passer, and ask if they are OK", score: 2, fb: "They stay involved and safe." },
        { t: "Make them sit and watch the whole lesson", score: 1, fb: "Safe, but they feel left out when a role could include them." },
        { t: "Tell them to play anyway", score: 0, fb: "Pushing through a sore wrist could make it worse." }
      ] }
    ],
    why: "Teachers include everyone and keep students safe by choosing teams, roles and tasks with care." },
  stretch: { type: "spot", q: "Real twist: tap what a teacher says that can embarrass a student.",
    lines: [
      { t: "Great teamwork, you passed to the open player.", bad: false, fb: "Praise for teamwork encourages everyone." },
      { t: "Try a bigger step on the next throw.", bad: false, fb: "A clear tip helps." },
      { t: "Come on, how are you so bad at this?", bad: true, fb: "Mocking skill hurts confidence and makes students avoid sport." },
      { t: "Nice effort. Let us try that again.", bad: false, fb: "Effort praise keeps students trying." }
    ],
    why: "Teachers shape how students feel about sport. Respectful words keep everyone trying." },
  rescue: { hint: "Pick the way that avoids anyone feeling picked last.",
    play: { type: "pick", q: "Which team-picking method avoids singling anyone out?",
      options: [
        { t: "Teacher-made or random teams", ok: true, fb: "Yes. No one is ranked in public." },
        { t: "Captains pick one by one", ok: false, fb: "The last person is picked in front of everyone." },
        { t: "Fastest runners pick", ok: false, fb: "It ranks students in public." }
      ],
      why: "Private or random picking keeps everyone's dignity." } },
  recall: { q: "Why avoid captains picking teams aloud?", options: ["It can single out students", "It takes too many captains", "It makes games last longer"], answer: 0, why: "Being picked last feels bad and can make students avoid sport." },
  skill: "people", pro: "Inclusive teachers plan roles and teams so every student can join in and feel safe."
}
] };
window.TRY_LEARN["culinary-arts"] = { v: 1, missions: [
{
  id: "m1", course: "Food Safety", title: "The danger zone",
  hook: "Germs can multiply into millions on a warm kitchen counter if food is left out. What stops them?",
  predict: { q: "Bacteria grow fastest at which temperature?", options: ["Fridge cold", "Warm, in the middle range", "Boiling hot"], answer: 1,
    reveal: "Most food bacteria multiply fastest in the warm middle. Cold slows them and high heat kills many of them." },
  ideas: [
    { t: "The danger zone", d: "Between about 5 and 60 degrees Celsius is a rough guide to the danger zone, where bacteria multiply fast. Keep food cold or hot, not in between." },
    { t: "Keep raw and cooked apart", d: "Raw meat can carry germs. Separate boards and knives stop them spreading to food that is not cooked again." },
    { t: "Cook through, chill quickly", d: "Cook food until it is hot all the way through. Put leftovers in the fridge soon, not on the counter." }
  ],
  play: { type: "scene", q: "A student kitchen is busy. Tap the biggest food safety problem.",
    spots: [
      { label: "Raw chicken on salad board", ok: true, fb: "Yes. Germs from raw chicken can spread to a salad that will not be cooked." },
      { label: "A tidy apron on a hook", ok: false, fb: "That is fine." },
      { label: "A timer on the oven", ok: false, fb: "A timer is helpful." },
      { label: "Clean knives in a rack", ok: false, fb: "Clean tools stored safely are good." }
    ],
    why: "Cross-contamination is when germs move from raw food to ready-to-eat food. Separate boards stop it." },
  stretch: { type: "estimate", q: "Real twist: a fridge should keep food at about what temperature or colder, in degrees Celsius?",
    min: -5, max: 20, step: 1, unit: "degrees Celsius", start: 12, answer: [1, 5],
    why: "Fridges are usually kept at about 5 degrees or colder, which slows bacteria. Well below zero would freeze the food." },
  rescue: { hint: "Is cold or warm better for slowing bacteria down?",
    play: { type: "pick", q: "Where should you keep cooked rice you will eat tomorrow?",
      options: [
        { t: "In the fridge, covered", ok: true, fb: "Yes. Cooling it fast and keeping it cold slows bacteria." },
        { t: "On the counter overnight", ok: false, fb: "That is in the danger zone for hours." },
        { t: "Next to the hot oven", ok: false, fb: "A warm spot is ideal for germs to grow." }
      ],
      why: "Keep food cold or hot, not in the warm danger zone." } },
  recall: { q: "What is the danger zone in a kitchen?", options: ["A warm range where bacteria multiply fast", "The corner with the sharp knives", "A label on cooked food"], answer: 0, why: "Keep food cold or hot, not in the warm middle." },
  skill: "noticing", pro: "Head chefs run daily checks of fridge temperatures, labels and boards, because one mistake can make customers ill."
},
{
  id: "m2", course: "Cooking Methods", title: "Wet heat or dry heat",
  hook: "Both a boiled potato and a roast potato start the same. Why do they end up so different?",
  predict: { q: "What makes roast potatoes crisp but boiled ones soft?", options: ["Dry heat versus heat in water", "The colour of the pot", "Salt only"], answer: 0,
    reveal: "Water keeps food near 100 degrees and soft. Dry oven air gets hotter and dries the outside, so it browns and crisps." },
  ideas: [
    { t: "Moist heat", d: "Boiling, steaming and poaching cook with water or steam. Food stays soft and cannot go hotter than the water." },
    { t: "Dry heat", d: "Roasting, baking and grilling use hot air or direct heat. The surface can brown and crisp." },
    { t: "Match method to food", d: "Tough cuts and vegetables suit moist, slow cooking. Tender foods and crisp edges suit dry heat." }
  ],
  play: { type: "match", q: "Match each cooking method to how it works.",
    pairs: [["Boiling", "Food in bubbling water"], ["Steaming", "Food cooked by hot vapour"], ["Roasting", "Hot dry air in an oven"], ["Grilling", "Strong heat from above or below"]],
    why: "Boiling and steaming use water, roasting uses hot air, and grilling uses strong direct heat." },
  stretch: { type: "sort", q: "Real twist: sort each method into moist heat or dry heat.",
    bins: ["Moist heat", "Dry heat"],
    cards: [{ t: "Boiling", bin: 0 }, { t: "Steaming", bin: 0 }, { t: "Poaching", bin: 0 }, { t: "Roasting", bin: 1 }, { t: "Grilling", bin: 1 }, { t: "Baking", bin: 1 }],
    why: "Methods with water or steam are moist heat. Methods with hot air or direct heat are dry heat and can brown the food." },
  rescue: { hint: "Which method has water in it?",
    play: { type: "pick", q: "Which method would give a crisp brown crust on bread?",
      options: [
        { t: "Baking in a hot oven", ok: true, fb: "Yes. Dry heat browns the outside." },
        { t: "Boiling in a pot", ok: false, fb: "Water keeps bread soft and pale." },
        { t: "Steaming", ok: false, fb: "Steam makes food soft, not crisp." }
      ],
      why: "Crisp and brown needs dry heat." } },
  recall: { q: "Which cooking method is moist heat?", options: ["Steaming", "Roasting", "Grilling"], answer: 0, why: "Steam is moist heat. Roasting and grilling are dry." },
  skill: "making", pro: "Chefs choose a method to match each ingredient. A good cook knows why each method changes texture."
},
{
  id: "m3", course: "Kitchen Basics", title: "Scale it and cost it",
  hook: "A recipe for 4 is easy. What about cooking for 10 without wasting food or running out? Maths becomes a cooking tool.",
  predict: { q: "A recipe for 4 needs 300 g of flour. For 8 people you need...", options: ["300 g", "600 g", "800 g"], answer: 1,
    reveal: "8 is double 4, so double the flour: 600 g. Scaling means multiplying every ingredient by the same factor." },
  ideas: [
    { t: "Scale by the same factor", d: "Do this for every ingredient.", viz: { kind: "steps", items: ["Divide servings", "Per person", "Times needed"] } },
    { t: "Cost per portion", d: "Add all ingredient costs and divide by the number of portions. That tells you what each plate costs to make." },
    { t: "Food cost percent", d: "Kitchens keep this low enough to make a profit.", viz: { kind: "steps", items: ["Cost per portion", "Divide by price", "Times 100"] } }
  ],
  play: { type: "calc", q: "A recipe for 4 servings uses 300 g of flour. How many grams for 10 servings?",
    given: [{ k: "Servings in recipe", v: 4 }, { k: "Flour in recipe", v: "300 g" }, { k: "Servings needed", v: 10 }], answer: 750, tol: 0, unit: "grams",
    steps: ["Flour per serving = 300 divided by 4 = 75 g", "Servings needed: 10", "75 x 10 = 750 g"],
    why: "Find the amount per serving, then multiply. 75 g each times 10 is 750 g." },
  stretch: { type: "calc", q: "Real twist: ingredients for 12 portions cost $9. A portion sells for $3. What is the food cost as a percent of the price?",
    given: [{ k: "Ingredient cost", v: "$9 for 12 portions" }, { k: "Selling price", v: "$3 per portion" }], answer: 25, tol: 0.5, unit: "percent",
    steps: ["Cost per portion = 9 divided by 12 = $0.75", "Food cost percent = 0.75 divided by 3 = 0.25", "0.25 times 100 = 25 percent"],
    why: "Each portion costs 75 cents to make and sells for $3, so 25 percent of the price goes on ingredients." },
  rescue: { hint: "Per serving first, then multiply by the new number of servings.",
    play: { type: "fill", q: "Complete the scaling steps.",
      text: "Divide by the old servings to get the amount per ___, then ___ by the new servings.",
      blanks: [{ answer: "serving", options: ["serving", "kitchen", "chef"] }, { answer: "multiply", options: ["multiply", "subtract", "forget"] }],
      why: "Per serving first, then multiply. It works for every ingredient." } },
  recall: { q: "How do you find cost per portion?", options: ["Total cost divided by portions", "Price times portions", "Portions divided by price"], answer: 0, why: "Share the total ingredient cost across the portions." },
  skill: "numbers", pro: "Kitchen managers cost every dish so the menu earns money and prices stay fair."
},
{
  id: "m4", course: "Kitchen Teamwork", title: "The allergy question",
  hook: "A customer says she has a nut allergy and asks if the sauce is safe. You are not sure what is in it. It is a busy night.",
  predict: { q: "A guest asks about an allergy and you are not sure. What do you do?", options: ["Say it is probably fine", "Check with the chef and ingredient list", "Ignore it because it is busy"], answer: 1,
    reveal: "Never guess about allergies. A wrong answer can seriously harm someone. Check, then tell the guest the truth." },
  ideas: [
    { t: "Allergies are serious", d: "For some people, even a tiny trace of an allergen can cause a dangerous reaction. It is more than a preference." },
    { t: "Never guess", d: "If you do not know what is in a dish, say so and find out from the recipe or the chef." },
    { t: "Share the information", d: "Tell the whole team. Use separate tools and clean surfaces so allergens do not spread." }
  ],
  play: { type: "decide", q: "A guest says she has a nut allergy, and you are the server.",
    steps: [
      { q: "She asks if the sauce is safe. What do you say?", options: [
        { t: "I will check with the chef and come back to you", score: 2, fb: "Honest and safe. The chef knows what is inside." },
        { t: "Probably fine, I think there are no nuts", score: 0, fb: "A guess could hurt someone." },
        { t: "Order something else, it is too busy to check", score: 1, fb: "Safe, but you did not even try to help." }
      ] },
      { q: "The chef says the sauce is made on a board used for nuts. What next?", options: [
        { t: "Tell the guest honestly and suggest a dish that is safe", score: 2, fb: "Honesty keeps her safe and she keeps her trust in you." },
        { t: "Wipe the board and serve it", score: 0, fb: "A quick wipe may not remove allergens completely." },
        { t: "Serve it without saying anything", score: 0, fb: "Hiding the information is dangerous." }
      ] }
    ],
    why: "Safety first, honesty always. If you do not know, find out and tell the truth." },
  stretch: { type: "multi", q: "Real twist: tap two steps that help keep an allergy-safe plate safe.",
    options: [
      { t: "Use clean tools and a clean board", ok: true, fb: "Clean tools stop allergens from spreading." },
      { t: "Tell the whole kitchen team about the order", ok: true, fb: "Everyone then takes extra care." },
      { t: "Just remove the nut from the top", ok: false, fb: "Traces can remain in the food." },
      { t: "Use the same spoon as the nut dish", ok: false, fb: "That spreads allergens." }
    ],
    why: "Safe allergen handling uses clean tools and clear communication, not quick fixes." },
  rescue: { hint: "If you do not know the answer to an allergy question, what is the safest thing to say?",
    play: { type: "pick", q: "A customer asks about an allergen you do not know. What is the best reply?",
      options: [
        { t: "I do not know yet. Let me check with the chef.", ok: true, fb: "Yes. It is honest and safe." },
        { t: "It is probably fine.", ok: false, fb: "Guessing about allergies is risky." },
        { t: "Nobody ever has a problem.", ok: false, fb: "That is not a safe answer." }
      ],
      why: "It is always OK to say I will check." } },
  recall: { q: "What do you do when you are unsure about an allergen?", options: ["Check, then tell the truth", "Guess", "Say nothing"], answer: 0, why: "A wrong guess could cause a dangerous reaction." },
  skill: "people", pro: "Restaurant teams train on allergen rules so every guest can eat safely."
}
] };
window.TRY_LEARN["event-management"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Events", title: "Start with the why",
  hook: "A school fair can have the best DJ in town and still flop. Planners ask one question first, and it is not the music.",
  predict: { q: "What should an event planner decide first?", options: ["The decorations", "The purpose of the event", "The music playlist"], answer: 1,
    reveal: "Purpose first. Once you know why the event exists, every other choice, from place to menu, becomes easier." },
  ideas: [
    { t: "Purpose", d: "Why are we doing this? Raise money, celebrate, teach or welcome people. The purpose guides every choice." },
    { t: "Audience", d: "Who is coming and how many? Kids, parents or a mix? Their needs shape the plan." },
    { t: "Basics before extras", d: "Decorations and extras come last.", viz: { kind: "steps", items: ["Purpose", "Audience", "Budget", "Date", "Venue"] } }
  ],
  play: { type: "match", q: "Match each part of an event brief to what it answers.",
    pairs: [["Purpose", "Why the event is happening"], ["Audience", "Who is invited and how many"], ["Budget", "How much money you can spend"], ["Venue", "Where it happens and what it holds"]],
    why: "A short brief with these four answers keeps a team pointed at the same goal." },
  stretch: { type: "scene", q: "Real twist: a team starts planning a school fair. Tap what they must settle first.",
    spots: [
      { label: "The purpose of the fair", ok: true, fb: "Yes. Raising money or building community changes every later choice." },
      { label: "Colour of the balloons", ok: false, fb: "A fun detail, but it comes last." },
      { label: "Name of the music band", ok: false, fb: "Decide this after you know the goal and the budget." },
      { label: "Flavour of the cake", ok: false, fb: "Tasty, but not first." }
    ],
    why: "The purpose decides who comes, what you spend and how you measure success." },
  rescue: { hint: "Which question starts with why?",
    play: { type: "pick", q: "Which is part of an event brief?",
      options: [
        { t: "Who is the audience and how many?", ok: true, fb: "Yes. The audience size affects the venue and budget." },
        { t: "Which font looks coolest?", ok: false, fb: "A design detail for later." },
        { t: "What songs will play at the end?", ok: false, fb: "Details come after the basics." }
      ],
      why: "A brief covers purpose, audience, budget, date and venue." } },
  recall: { q: "What do you decide first when planning an event?", options: ["The purpose", "The decorations", "The cake"], answer: 0, why: "Purpose guides every later choice." },
  skill: "planning", pro: "Event planners start every project with a one-page brief that the whole team agrees on."
},
{
  id: "m2", course: "Budgeting", title: "The break-even line",
  hook: "A club hires a hall for $600 and sells tickets for $8. How many tickets must they sell before they stop losing money?",
  predict: { q: "At the break-even point, the event...", options: ["Makes a big profit", "Earns exactly what it costs", "Loses money"], answer: 1,
    reveal: "Break-even is the point where income equals costs: no profit and no loss. Every ticket after that is profit." },
  ideas: [
    { t: "Fixed costs", d: "Fixed costs do not change with the number of guests, like the hall or the sound system." },
    { t: "Variable costs", d: "Variable costs grow with guests, like food per person. Each guest costs a little extra." },
    { t: "Break-even", d: "Break-even tickets = fixed costs divided by the money each ticket adds after its own costs." }
  ],
  play: { type: "calc", q: "A hall costs $600. Tickets cost $8 each and nothing else is spent per guest. How many tickets must be sold to break even?",
    given: [{ k: "Fixed cost", v: "$600" }, { k: "Ticket price", v: "$8" }], answer: 75, tol: 0, unit: "tickets",
    steps: ["Break-even = fixed cost divided by ticket price", "600 divided by 8 = 75", "At 75 tickets income is $600, equal to the cost"],
    why: "Each ticket brings $8, so 75 tickets bring exactly $600, which matches the hall cost." },
  stretch: { type: "calc", q: "Real twist: each guest also gets a $2 snack. The hall is still $600 and tickets are $8. How many tickets to break even?",
    given: [{ k: "Fixed cost", v: "$600" }, { k: "Ticket price", v: "$8" }, { k: "Snack per guest", v: "$2" }], answer: 100, tol: 0, unit: "tickets",
    steps: ["Each ticket adds 8 - 2 = $6 after the snack", "Break-even = 600 divided by 6", "600 divided by 6 = 100 tickets"],
    why: "The snack costs $2 for every guest, so each ticket only helps by $6. It takes 100 tickets to cover $600." },
  rescue: { hint: "Divide the fixed cost by what each ticket brings in.",
    play: { type: "estimate", q: "A room costs $400 and each ticket is $10. Slide to the number of tickets needed to break even.",
      min: 0, max: 200, step: 1, unit: "tickets", start: 100, answer: [40, 40],
      why: "400 divided by 10 is 40 tickets." } },
  recall: { q: "What is break-even?", options: ["Income equals costs", "Profit is the highest", "No tickets sold"], answer: 0, why: "Above break-even is profit, below it is a loss." },
  skill: "numbers", pro: "Event producers work out break-even before they set a ticket price."
},
{
  id: "m3", course: "Risk and Safety", title: "Spot the risk",
  hook: "A crowd, a stage and some cables. Most events go fine because someone planned for the day it does not.",
  predict: { q: "A risk is something that...", options: ["Has already happened", "Might happen and cause harm", "Is always bad luck"], answer: 1,
    reveal: "A risk is a possible problem. Planners find risks early so they can prevent them or be ready." },
  ideas: [
    { t: "Chance and harm", d: "Rate a risk by how likely it is and how bad it would be. High on both means act first." },
    { t: "Prevent or prepare", d: "Prevent: remove the cause, like covering cables. Prepare: reduce the harm, like having first aid ready." },
    { t: "Everyone must know the plan", d: "Staff need to know exits, who to call and what to do. A plan nobody knows does not help." }
  ],
  play: { type: "sort", q: "Sort each safety step into reducing the chance of harm or reducing the harm itself.",
    bins: ["Reduce the chance", "Reduce the harm"],
    cards: [{ t: "Cover cables on the floor", bin: 0 }, { t: "Put up a wet floor sign", bin: 0 }, { t: "Barrier at the stage edge", bin: 0 }, { t: "First aid station", bin: 1 }, { t: "Fire extinguisher nearby", bin: 1 }, { t: "Rain backup room", bin: 1 }],
    why: "Prevention lowers the chance of a problem. Preparation lowers the harm if it happens anyway." },
  stretch: { type: "spot", q: "Real twist: tap what is wrong with this event safety plan.",
    lines: [
      { t: "Keep all exits clear and clearly signed", bad: false, fb: "Clear exits are essential." },
      { t: "Place stage props in front of the side exit", bad: true, fb: "Blocked exits are dangerous in an emergency." },
      { t: "Brief the staff on emergency steps", bad: false, fb: "Staff must know what to do." },
      { t: "Check the weather and keep a backup room", bad: false, fb: "A backup plan reduces the harm." }
    ],
    why: "Exits must always be clear. Blocking one saves a little space and risks a lot." },
  rescue: { hint: "Prevention stops a problem. Preparation helps after it happens.",
    play: { type: "pick", q: "Which is prevention, not preparation?",
      options: [
        { t: "Taping down a loose cable", ok: true, fb: "Yes. It removes the cause of a trip." },
        { t: "Keeping a first aid kit", ok: false, fb: "Useful, but it helps after something happens." },
        { t: "Writing a phone list", ok: false, fb: "That is preparation for after an incident." }
      ],
      why: "Prevention removes the cause. Preparation limits the harm." } },
  recall: { q: "What two things rate a risk?", options: ["Chance and harm", "Colour and size", "Cost and time"], answer: 0, why: "How likely and how bad. High on both means act first." },
  skill: "noticing", pro: "Event safety officers walk the venue before the doors open and fix every risk they find."
},
{
  id: "m4", course: "Suppliers and Venues", title: "Too many tickets",
  hook: "The money from the tickets is already spent on the band. What now?", viz: { kind: "bars", unit: "people", items: [{ t: "Hall holds", v: 100 }, { t: "Tickets sold", v: 130 }], hi: 1 },
  predict: { q: "Tickets sold exceed the hall's safe limit. What comes first?", options: ["Safety limits", "Extra income", "Keeping quiet"], answer: 0,
    reveal: "A safe capacity is a limit for everyone's safety. Money problems can be solved, but crowd safety cannot be ignored." },
  ideas: [
    { t: "Capacity is a safety rule", d: "A venue's capacity is the number of people it can hold safely. Going over blocks exits and raises danger." },
    { t: "Tell people early", d: "If something goes wrong, tell guests and suppliers soon and honestly. Surprises at the door are worse." },
    { t: "Look for fair fixes", d: "Options include a second session, a bigger venue, or refunds. Choose what is fair to the guests." }
  ],
  play: { type: "decide", q: "You sold 130 tickets for a 100-person hall.",
    steps: [
      { q: "What is your first step?", options: [
        { t: "Stop selling and look for a bigger venue or a second session", score: 2, fb: "Safety first, and you still try to give people what they paid for." },
        { t: "Squeeze everyone in anyway", score: 0, fb: "Overcrowding is dangerous." },
        { t: "Hope that 30 people do not show up", score: 0, fb: "A gamble with safety." }
      ] },
      { q: "What do you tell the ticket holders?", options: [
        { t: "Explain honestly, give choices: a second session or a refund", score: 2, fb: "Honest and fair. People can choose." },
        { t: "Say nothing until the doors open", score: 0, fb: "Last-minute surprises make guests angry and unsafe." },
        { t: "Say the event is cancelled with no reason", score: 1, fb: "Safer, but unclear and unhelpful." }
      ] }
    ],
    why: "Capacity is a safety limit. Honest messages and fair choices keep trust, even after a mistake." },
  stretch: { type: "pick", q: "Real twist: a sponsor offers extra money if you let all 130 in and take no questions. What do you do?",
    options: [
      { t: "Say no. Safety limits cannot be bought.", ok: true, fb: "Yes. Money should never decide a safety limit." },
      { t: "Say yes if the sponsor promises not to tell", ok: false, fb: "A secret does not make the hall safer." },
      { t: "Let in 115 as a compromise", ok: false, fb: "Any number above the limit is still unsafe." }
    ],
    why: "A safety limit is not a bargaining chip. Planners protect guests even when it costs money." },
  rescue: { hint: "What does capacity protect? Think about exits and space.",
    play: { type: "pick", q: "Why does a hall have a capacity limit?",
      options: [
        { t: "So people can move and leave safely", ok: true, fb: "Yes. Space and exits keep people safe." },
        { t: "So tickets cost more", ok: false, fb: "It is about safety, not price." },
        { t: "So the hall looks smart", ok: false, fb: "It is not about looks." }
      ],
      why: "Capacity keeps room to move and to leave quickly." } },
  recall: { q: "What is a venue's capacity?", options: ["How many people it can hold safely", "The hire price", "The number of chairs"], answer: 0, why: "It is a safety limit, not a target to beat." },
  skill: "arguing", pro: "Producers who say no to unsafe plans protect guests and their own team's name."
}
] };
window.TRY_LEARN["aviation-management"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Aviation", title: "The 45-minute turnaround",
  hook: "A plane lands and, in under an hour, it is gone. In between, dozens of people have to do their jobs in the right order.",
  predict: { q: "Between landing and the next take-off, the plane...", options: ["Waits empty", "Gets cleaned, fuelled, loaded and boarded", "Is repainted"], answer: 1,
    reveal: "A turnaround is a fast chain of jobs: unload, clean, fuel, load, board and depart. Airlines mostly earn money while planes are flying." },
  ideas: [
    { t: "Turnaround", d: "A turnaround is everything that happens between one flight landing and the next one taking off." },
    { t: "Jobs depend on each other", d: "One late job pushes every later job back.", viz: { kind: "steps", items: ["Cleaning ends", "Boarding starts", "Later jobs wait"] } },
    { t: "Time is money", d: "A plane that sits on the ground earns nothing. Short, safe turnarounds keep flights on time." }
  ],
  play: { type: "order", q: "Put the plane turnaround in the right order.",
    items: ["Passengers get off the plane", "The cabin is cleaned", "New passengers board", "Doors close and the plane is pushed back", "The plane taxis and takes off"],
    why: "Cleaning waits for the old passengers to leave, boarding waits for a clean cabin, doors close after boarding, and the plane cannot move until the doors are shut." },
  stretch: { type: "scene", q: "Real twist: the airport has a long queue at one place and quiet everywhere else. Tap where extra staff help most.",
    spots: [
      { label: "Security checkpoint queue", ok: true, fb: "Yes. A long queue here delays passengers for every flight behind it." },
      { label: "Empty gift shop", ok: false, fb: "No queue there. Extra staff would not help." },
      { label: "Quiet coffee bar", ok: false, fb: "Quiet and not delaying any flights." },
      { label: "Empty car park shuttle", ok: false, fb: "No passengers waiting there." }
    ],
    why: "Operations managers put people where the bottleneck is. Fixing a queue that delays flights saves the most time." },
  rescue: { hint: "Boarding can only start after the plane is ready for passengers.",
    play: { type: "pick", q: "Which job must happen before new passengers board?",
      options: [
        { t: "Cleaning the cabin", ok: true, fb: "Yes. Passengers board a clean, ready plane." },
        { t: "Taking off", ok: false, fb: "Take-off is last." },
        { t: "Closing the doors", ok: false, fb: "Doors close after boarding." }
      ],
      why: "Cleaning comes before boarding, then doors and departure." } },
  recall: { q: "What is a turnaround?", options: ["The jobs between landing and the next take-off", "A flight route", "A plane model"], answer: 0, why: "It is a chain of tasks that must finish in the right order." },
  skill: "systems", pro: "Airport operations teams track every turnaround job on a screen and chase the one that is late."
},
{
  id: "m2", course: "Business Basics", title: "Filling the seats",
  hook: "A 180-seat plane flies half empty and burns almost the same fuel. How do airlines know a flight pays its way?",
  predict: { q: "A half-empty flight costs the airline...", options: ["Much less", "Almost the same", "A bit more"], answer: 1,
    reveal: "Fuel, crew and landing fees are nearly the same with an empty seat or a full one. That is why airlines need to fill seats." },
  ideas: [
    { t: "Load factor", d: "Load factor = passengers divided by seats, as a percentage. Here it is 80 percent.", viz: { kind: "bars", unit: "seats", items: [{ t: "Seats", v: 180 }, { t: "Passengers", v: 144 }], hi: 1 } },
    { t: "Costs are mostly fixed per flight", d: "The flight costs about the same however many people are on it, so each extra passenger adds income with little extra cost." },
    { t: "Break-even load factor", d: "The load factor where the flight's income equals its cost. Above it, the airline earns money." }
  ],
  play: { type: "calc", q: "A plane has 180 seats and 144 passengers. What is the load factor in percent?",
    given: [{ k: "Seats", v: 180 }, { k: "Passengers", v: 144 }], answer: 80, tol: 0.5, unit: "percent",
    steps: ["Load factor = passengers divided by seats", "144 divided by 180 = 0.8", "0.8 times 100 = 80 percent"],
    why: "144 out of 180 seats is 80 percent." },
  stretch: { type: "calc", q: "Real twist: a flight costs $9,000 to run and the average ticket is $100. On a 180-seat plane, what load factor is break-even, in percent?",
    given: [{ k: "Flight cost", v: "$9,000" }, { k: "Average ticket", v: "$100" }, { k: "Seats", v: 180 }], answer: 50, tol: 0.5, unit: "percent",
    steps: ["Passengers needed = 9,000 divided by 100 = 90", "Load factor = 90 divided by 180 = 0.5", "0.5 times 100 = 50 percent"],
    why: "90 passengers bring $9,000, which covers the cost. That is half of 180 seats, so break-even is 50 percent." },
  rescue: { hint: "Divide passengers by seats, then turn it into a percent. 45 out of 60 is three quarters.",
    play: { type: "estimate", q: "A small plane has 60 seats and 45 passengers. Slide to the load factor in percent.",
      min: 0, max: 100, step: 1, unit: "percent", start: 30, answer: [74, 76],
      why: "45 divided by 60 is 0.75, so 75 percent." } },
  recall: { q: "How do you calculate load factor?", options: ["Passengers divided by seats", "Seats divided by crew", "Fuel divided by seats"], answer: 0, why: "It is the share of seats that are filled." },
  skill: "numbers", pro: "Airline planners watch load factor on every route and add or cut flights to match demand."
},
{
  id: "m3", course: "Aviation Safety Basics", title: "Report the near miss",
  hook: "A baggage tug almost clips a wing. Nobody is hurt, so nobody says anything. Is that a good thing?",
  predict: { q: "After a near miss with no injuries, the best move is to...", options: ["Forget it", "Report it so others can learn", "Blame someone"], answer: 1,
    reveal: "A near miss is a free lesson. Reporting it lets the team fix the cause before someone is hurt." },
  ideas: [
    { t: "Accidents have warnings", d: "Serious accidents are often preceded by many small problems and near misses. Catch those and you prevent big ones." },
    { t: "Report without blame", d: "Safe airlines encourage honest reports and focus on fixing the system, not punishing people for speaking up." },
    { t: "Checklists beat memory", d: "Even experts forget things when they are busy. Checklists make sure no step is skipped." }
  ],
  play: { type: "multi", q: "Tap everything that builds a safe aviation workplace.",
    options: [
      { t: "Report near misses without blame", ok: true }, { t: "Use a checklist every time", ok: true }, { t: "Learn from every report and fix causes", ok: true },
      { t: "Hide small mistakes to avoid trouble", ok: false }, { t: "Skip checks when running late", ok: false }
    ],
    why: "Open reporting, checklists and learning make small errors visible before they grow. Hiding mistakes or skipping checks removes the safety net." },
  stretch: { type: "pick", q: "Real twist: a ground worker reports that he nearly forgot a door latch. The manager's best response is...",
    options: [
      { t: "Thank him and add a check step to the checklist", ok: true, fb: "Yes. Thanks encourages more reports and the new step fixes the cause." },
      { t: "Punish him so nobody makes mistakes again", ok: false, fb: "People then stop reporting, and the real problems stay hidden." },
      { t: "Ignore it because nothing happened", ok: false, fb: "Ignoring a warning wastes the lesson." }
    ],
    why: "Thanking people for honest reports keeps the reports coming, and fixing the cause keeps everyone safer." },
  rescue: { hint: "A near miss is a chance to learn for free.",
    play: { type: "fill", q: "Complete the idea.",
      text: "A near ___ almost caused harm, and reporting it helps ___ a real accident.",
      blanks: [{ answer: "miss", options: ["miss", "fix", "win"] }, { answer: "prevent", options: ["prevent", "cause", "hide"] }],
      why: "Reports let teams fix problems before anyone is hurt." } },
  recall: { q: "Why do aviation teams report near misses?", options: ["To learn and prevent harm", "To find someone to blame", "To save paperwork"], answer: 0, why: "A near miss is a free warning." },
  skill: "systems", pro: "Safety managers read reports every day to find patterns and fix them before they cause harm."
},
{
  id: "m4", course: "Airline Management", title: "Late or safe?",
  hook: "Take-off is 20 minutes away and a warning light shows. Passengers are on board and your boss wants it on time.",
  predict: { q: "A warning light appears before departure. What is the correct move?", options: ["Fly anyway to stay on time", "Have it checked before flying", "Switch off the light"], answer: 1,
    reveal: "Safety is the first rule in aviation. A late flight is annoying, but an unchecked fault can be dangerous." },
  ideas: [
    { t: "Safety is never traded for time", d: "Delays cost money and patience, but an unsafe flight can cost lives. The decision is clear." },
    { t: "Engineers decide", d: "Trained engineers check a fault and say if it is safe. Managers do not overrule them." },
    { t: "Tell passengers honestly", d: "Say what is happening in plain words and give updates. People accept delays better when they are told the truth." }
  ],
  play: { type: "decide", q: "A warning light shows on a plane that is about to depart.",
    steps: [
      { q: "What do you do about the flight?", options: [
        { t: "Hold the flight until the engineers confirm it is safe", score: 2, fb: "Safety first. The engineers decide." },
        { t: "Let it leave and check on arrival", score: 0, fb: "That risks everyone on board." },
        { t: "Ask the pilot to switch off the alarm", score: 0, fb: "Hiding a warning does not fix the fault." }
      ] },
      { q: "Passengers are asking why they are waiting. What do you say?", options: [
        { t: "Explain there is a technical check, say sorry, and give updates every 15 minutes", score: 2, fb: "Honest and regular updates keep trust." },
        { t: "Say nothing until you know more", score: 0, fb: "Silence makes people feel ignored." },
        { t: "Say it is only a small paperwork delay", score: 0, fb: "Not telling the truth damages trust." }
      ] }
    ],
    why: "In aviation, safety is the one thing you never trade for time. Honest updates keep passengers on your side." },
  stretch: { type: "spot", q: "Real twist: tap what is wrong in the manager's messages to the staff.",
    lines: [
      { t: "Engineers decide if the plane is safe.", bad: false, fb: "That is the right rule." },
      { t: "Do whatever it takes to leave on time.", bad: true, fb: "Pressure to hurry can push people to skip safety checks." },
      { t: "Tell me at once if something looks wrong.", bad: false, fb: "A culture where people speak up is safe." },
      { t: "Update the passengers every 15 minutes.", bad: false, fb: "Clear communication matters." }
    ],
    why: "Managers set the tone. Pressure to leave on time at any cost makes unsafe shortcuts more likely." },
  rescue: { hint: "Who has the training to say a plane is safe?",
    play: { type: "pick", q: "Who decides if a plane with a fault is safe to fly?",
      options: [
        { t: "Qualified engineers", ok: true, fb: "Yes. They are trained to judge faults." },
        { t: "The marketing team", ok: false, fb: "They have no technical training." },
        { t: "Passengers, by vote", ok: false, fb: "Safety decisions need expert knowledge." }
      ],
      why: "Experts decide safety questions, not schedules or votes." } },
  recall: { q: "When safety and time clash in aviation, what wins?", options: ["Safety", "Time", "Whichever is cheaper"], answer: 0, why: "A delay can be fixed, an accident cannot." },
  skill: "arguing", pro: "Airline managers back engineers and pilots when they say a plane must wait, and explain it to passengers honestly."
}
] };
window.TRY_LEARN["maritime-studies"] = { v: 1, missions: [
{
  id: "m1", course: "Navigation Basics", title: "Knots and nautical miles",
  hook: "Ships do not use kilometres per hour. They use knots. And a knot is not a rope here. What is it?",
  predict: { q: "A speed of one knot means...", options: ["One nautical mile per hour", "One kilometre per minute", "One rope length per second"], answer: 0,
    reveal: "A knot is one nautical mile per hour. Old sailors measured speed with a rope that had knots tied in it." },
  ideas: [
    { t: "Knots measure speed", d: "One knot is one nautical mile per hour.", viz: { kind: "bars", unit: "km", items: [{ t: "Nautical mile", v: 1.85 }, { t: "Kilometre", v: 1 }], hi: 0 } },
    { t: "Time = distance divided by speed", d: "At 12 knots a ship covers 12 nautical miles in an hour. So 60 nautical miles takes 60 divided by 12 hours." },
    { t: "Currents change the real speed", d: "Moving water can add to your speed or slow you down. Navigators use speed over the ground, not just through the water." }
  ],
  play: { type: "calc", q: "A ship sails at 12 knots. How many hours to cover 60 nautical miles?",
    given: [{ k: "Speed", v: "12 knots" }, { k: "Distance", v: "60 nautical miles" }], answer: 5, tol: 0, unit: "hours",
    steps: ["12 knots means 12 nautical miles each hour", "Time = distance divided by speed", "60 divided by 12 = 5 hours"],
    why: "At 12 nautical miles an hour, 60 nautical miles takes 5 hours." },
  stretch: { type: "calc", q: "Real twist: the ship still does 12 knots through the water, but a current of 2 knots runs against it. Hours to cover 60 nautical miles?",
    given: [{ k: "Speed through water", v: "12 knots" }, { k: "Current against", v: "2 knots" }, { k: "Distance", v: "60 nautical miles" }], answer: 6, tol: 0, unit: "hours",
    steps: ["Speed over the ground = 12 - 2 = 10 knots", "Time = distance divided by speed", "60 divided by 10 = 6 hours"],
    why: "The current takes 2 knots away, leaving 10. At 10 knots, 60 nautical miles takes 6 hours." },
  rescue: { hint: "Time is distance divided by speed. With 10 knots and 30 nautical miles, think how many tens fit in 30.",
    play: { type: "pick", q: "A ship goes 10 knots. How long to sail 30 nautical miles?",
      options: [
        { t: "3 hours", ok: true, fb: "Yes. 30 divided by 10 is 3." },
        { t: "10 hours", ok: false, fb: "That would be if the distance were 100." },
        { t: "300 hours", ok: false, fb: "You multiplied. Divide distance by speed." }
      ],
      why: "Time = distance divided by speed. 30 divided by 10 is 3 hours." } },
  recall: { q: "What is one knot?", options: ["One nautical mile per hour", "One kilometre per hour", "One mile per minute"], answer: 0, why: "Knots measure ship speed in nautical miles per hour." },
  skill: "numbers", pro: "Ship officers work out arrival times from speed, distance and current before they leave port."
},
{
  id: "m2", course: "Ship Basics", title: "Port, starboard, bow, stern",
  hook: "Left and right change when you turn around. So sailors use words that never change, whichever way you face.",
  predict: { q: "Why do ships use port and starboard instead of left and right?", options: ["It sounds fancy", "They stay the same whichever way you face", "Ships have no left"], answer: 1,
    reveal: "Left and right depend on which way you face. Port and starboard are fixed to the ship, so everyone on board agrees." },
  ideas: [
    { t: "Bow and stern", d: "The bow is the front of the ship. The stern is the back." },
    { t: "Port and starboard", d: "Facing the bow, port is the left side and starboard is the right side." },
    { t: "Clear words save lives", d: "In an emergency, a short, exact order like hard to starboard is understood instantly by the whole crew." }
  ],
  play: { type: "match", q: "Match each ship word to its meaning.",
    pairs: [["Bow", "The front of the ship"], ["Stern", "The back of the ship"], ["Port", "Left side, facing the bow"], ["Starboard", "Right side, facing the bow"]],
    why: "The bow is front, stern is back, port is left and starboard is right, always measured facing the bow." },
  stretch: { type: "scene", q: "Real twist: imagine you stand at the stern, facing the bow. Tap the starboard side.",
    spots: [
      { label: "Right side, facing the bow", ok: true, fb: "Yes. Facing forward, starboard is on your right." },
      { label: "Left side, facing the bow", ok: false, fb: "That is port, the left side facing forward." },
      { label: "Behind you (the stern)", ok: false, fb: "Behind you is the stern, the back." },
      { label: "Far ahead (the bow)", ok: false, fb: "Far ahead is the bow, the front." }
    ],
    why: "Always picture yourself facing the bow. Then starboard is right and port is left." },
  rescue: { hint: "Port and left both have four letters. Starboard is right.",
    play: { type: "pick", q: "Facing the front of the ship, which side is port?",
      options: [
        { t: "Left", ok: true, fb: "Yes. Port is left when facing the bow." },
        { t: "Right", ok: false, fb: "Right is starboard." },
        { t: "The back", ok: false, fb: "The back is the stern." }
      ],
      why: "Port is the left side when you face the bow." } },
  recall: { q: "Which side is starboard when facing the bow?", options: ["Right", "Left", "Back"], answer: 0, why: "Starboard is the right-hand side." },
  skill: "words", pro: "Deck officers use exact words like port and starboard so orders cannot be misunderstood in a storm or a busy harbour."
},
{
  id: "m3", course: "Ship Stability", title: "Why ships do not tip",
  hook: "A ship weighing thousands of tonnes floats on water. Yet loaded wrongly, it can lean over. What makes the difference?",
  predict: { q: "Where should heavy cargo go for the best stability?", options: ["Low in the ship", "High on the top deck", "On one side only"], answer: 0,
    reveal: "Weight low down keeps the ship's balance point low, so it swings back upright when waves push it." },
  ideas: [
    { t: "A ship floats by displacement", d: "A floating ship pushes aside water that weighs the same as the ship. Fresh water weighs about 1 tonne per cubic metre." },
    { t: "Low weight is stable", d: "Heavy cargo low in the hull keeps the ship upright. Heavy weight high up makes it top-heavy." },
    { t: "Balance and lashing", d: "Spread weight evenly and tie it down. Loose or lopsided cargo can shift and tip the ship." }
  ],
  play: { type: "sort", q: "Sort each loading choice into helps stability or hurts stability.",
    bins: ["Helps stability", "Hurts stability"],
    cards: [{ t: "Heavy cargo low in the hull", bin: 0 }, { t: "Weight spread evenly side to side", bin: 0 }, { t: "Cargo tied down with lashings", bin: 0 }, { t: "Heavy cargo piled on one side", bin: 1 }, { t: "Loose cargo that can slide", bin: 1 }, { t: "Heaviest boxes stacked at the top", bin: 1 }],
    why: "Low, even and secured weight keeps a ship upright. High, lopsided or loose weight makes it unstable." },
  stretch: { type: "calc", q: "Real twist: a flat barge 10 m long and 4 m wide sinks 2 m into fresh water (1 tonne per cubic metre). How many tonnes does it weigh?",
    given: [{ k: "Length", v: "10 m" }, { k: "Width", v: "4 m" }, { k: "Depth sunk", v: "2 m" }, { k: "Fresh water", v: "1 tonne per cubic metre" }], answer: 80, tol: 0, unit: "tonnes",
    steps: ["Displaced volume = 10 x 4 x 2 = 80 cubic metres", "Water weighs 1 tonne per cubic metre", "Barge weight = 80 tonnes"],
    why: "A floating object weighs as much as the water it pushes aside. 80 cubic metres of fresh water weighs 80 tonnes." },
  rescue: { hint: "Where is the weight in the unstable options: low or high?",
    play: { type: "pick", q: "Which loading plan is the most stable?",
      options: [
        { t: "Heavy boxes low and centred, lighter on top", ok: true, fb: "Yes. Low and centred is best." },
        { t: "Heavy boxes on the top deck", ok: false, fb: "Weight up high makes the ship top-heavy." },
        { t: "All boxes on the left side", ok: false, fb: "Lopsided weight makes the ship lean." }
      ],
      why: "Heavy and low, evenly spread, and lashed down." } },
  recall: { q: "Where should heavy cargo go?", options: ["Low and centred", "High on top", "At one side"], answer: 0, why: "Low weight keeps a ship upright." },
  skill: "systems", pro: "Chief officers draw a load plan before every voyage so weight is low, balanced and tied down."
},
{
  id: "m4", course: "Safety at Sea", title: "Sail or wait?",
  hook: "The company wants the ship to sail tonight, but a storm is forecast halfway. You are the captain.",
  predict: { q: "A captain gets a storm warning. Who decides whether to sail?", options: ["The schedule", "The captain, with safety first", "Whoever shouts loudest"], answer: 1,
    reveal: "A captain is responsible for the ship and everyone on it, and safety comes before the schedule." },
  ideas: [
    { t: "The captain is responsible", d: "A captain has the final say on safety. Crews and companies are expected to respect a cautious decision." },
    { t: "Use facts", d: "Check forecasts, ship limits and the route. Decisions based on information are easier to explain and defend." },
    { t: "Communicate clearly", d: "Tell the company and crew what you decided and why. Look for another plan, like leaving later or choosing a safer route." }
  ],
  play: { type: "decide", q: "A storm is forecast on tonight's route and the company wants you to sail.",
    steps: [
      { q: "What do you do first?", options: [
        { t: "Check the latest forecast and the ship's limits before deciding", score: 2, fb: "Facts first, then decide." },
        { t: "Sail now so the schedule is kept", score: 0, fb: "The schedule is not worth risking people." },
        { t: "Cancel without checking anything", score: 1, fb: "Cautious, but a check could show a safe alternative." }
      ] },
      { q: "The forecast shows heavy seas ahead. The company insists. What do you say?", options: [
        { t: "Explain the facts and the risk, and propose waiting or a safer route", score: 2, fb: "Calm, factual and constructive." },
        { t: "Give in to avoid an argument", score: 0, fb: "Pressure should not override safety." },
        { t: "Refuse and stop talking to them", score: 1, fb: "The decision is right, but communication helps find solutions." }
      ] }
    ],
    why: "Safety comes first. Use facts, stay calm, and offer other solutions so the company understands." },
  stretch: { type: "multi", q: "Real twist: tap two facts that a captain should check before sailing in rough weather.",
    options: [
      { t: "The weather forecast along the route", ok: true, fb: "Yes. It shows what the ship will meet." },
      { t: "The ship's load and balance", ok: true, fb: "A well-loaded ship copes better in waves." },
      { t: "The colour of the hull", ok: false, fb: "Does not change safety." },
      { t: "How many photos the crew has taken", ok: false, fb: "Irrelevant to safety." }
    ],
    why: "Weather and a well-balanced load are two key checks that help the captain decide." },
  rescue: { hint: "Which choice puts safety ahead of the schedule?",
    play: { type: "pick", q: "Strong waves are forecast on the route. What is the wisest first step?",
      options: [
        { t: "Check the forecast and look for a safer plan", ok: true, fb: "Yes. Information, then a decision." },
        { t: "Sail anyway and hope", ok: false, fb: "Hope is not a safety plan." },
        { t: "Skip the safety briefing to save time", ok: false, fb: "Briefings keep the crew prepared." }
      ],
      why: "Gather facts and look for a safer plan before deciding." } },
  recall: { q: "Who has the final say on safety on a ship?", options: ["The captain", "The ticket office", "The cargo owner"], answer: 0, why: "The captain is responsible for the ship and everyone on it." },
  skill: "arguing", pro: "Captains and company managers agree in advance that safety decisions at sea belong to the captain."
}
] };
window.TRY_LEARN["sports-management"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Sports Management", title: "Everyone wants something",
  hook: "On match day fans, players, sponsors and volunteers all want different things. A manager keeps them all happy.",
  predict: { q: "Why does a sports club need sponsors?", options: ["Sponsors pay to reach fans, which funds the club", "Sponsors play the match", "Sponsors only decorate"], answer: 0,
    reveal: "Sponsors give money or goods because they want to be seen by fans. The club uses it to run teams and events." },
  ideas: [
    { t: "Stakeholders", d: "A stakeholder is anyone affected by the club: fans, players, sponsors, volunteers and the neighbours." },
    { t: "Different wants", d: "Fans want fun matches at a fair price, players want good training, sponsors want to be seen by the right people." },
    { t: "Win-win deals", d: "The best deals give each side something real. A sponsor who gets good exposure stays, and the club grows." }
  ],
  play: { type: "match", q: "Match each stakeholder to what they usually want most.",
    pairs: [["Fans", "Exciting matches at a fair price"], ["Players", "Good coaching and a safe pitch"], ["Sponsors", "To be seen by the right audience"], ["Volunteers", "To feel useful and thanked"]],
    why: "Each group wants something different. A manager balances them so the club works for everyone." },
  stretch: { type: "scene", q: "Real twist: a sponsor wants to be seen by fans on match day. Tap the best spot for their banner.",
    spots: [
      { label: "Big screen by the main stand", ok: true, fb: "Yes. Most fans look at it all game." },
      { label: "Locked storage room", ok: false, fb: "Nobody sees a banner in a locked room." },
      { label: "Empty corner of the car park", ok: false, fb: "Few fans pass there." },
      { label: "Back of the changing room", ok: false, fb: "Only the players see it." }
    ],
    why: "A sponsor pays for attention, so the banner belongs where most fans look." },
  rescue: { hint: "Think about what a company wants when it pays a club.",
    play: { type: "pick", q: "What does a sponsor usually want from a club?",
      options: [
        { t: "Visibility to the fans", ok: true, fb: "Yes. They want people to see and remember them." },
        { t: "To pick the team", ok: false, fb: "Sponsors do not run the team." },
        { t: "A free ticket for life", ok: false, fb: "Not a sponsor's aim." }
      ],
      why: "Sponsors fund the club in return for being seen by its audience." } },
  recall: { q: "What is a stakeholder?", options: ["Anyone affected by the club", "A wooden post", "Only the owner"], answer: 0, why: "Fans, players, sponsors and volunteers all count." },
  skill: "people", pro: "Club managers meet each group regularly so the club balances their needs."
},
{
  id: "m2", course: "Sports Finance", title: "What a ticket price does",
  hook: "A club raises the ticket price by one dollar. Will it earn more? Sometimes a higher price means less money overall.",
  predict: { q: "If tickets cost more, the club will...", options: ["Always earn more", "Maybe earn more, maybe less", "Always earn less"], answer: 1,
    reveal: "Higher prices bring more money per ticket, but may bring fewer fans. The result depends on how many people stay away." },
  ideas: [
    { t: "Revenue = seats x fill x price", d: "Multiply all three to get match revenue.", viz: { kind: "steps", items: ["Seats", "Share filled", "Ticket price"] } },
    { t: "Price changes the crowd", d: "When prices rise, some fans stay home. The crowd shrinks, so the gain per ticket can be lost." },
    { t: "Test before you decide", d: "Compare the totals before and after for each price. The best price is the one with the best total." }
  ],
  play: { type: "calc", q: "A stadium has 2,000 seats. 75 percent are filled and tickets cost $10. What is the ticket revenue in dollars?",
    given: [{ k: "Seats", v: 2000 }, { k: "Filled", v: "75 percent" }, { k: "Ticket price", v: "$10" }], answer: 15000, tol: 0, unit: "dollars",
    steps: ["Fans = 2,000 x 0.75 = 1,500", "Revenue = fans x price", "1,500 x $10 = $15,000"],
    why: "1,500 fans paying $10 each bring $15,000." },
  stretch: { type: "calc", q: "Real twist: the price rises to $11 and attendance drops to 65 percent. What is the new revenue in dollars?",
    given: [{ k: "Seats", v: 2000 }, { k: "Filled", v: "65 percent" }, { k: "Ticket price", v: "$11" }], answer: 14300, tol: 0, unit: "dollars",
    steps: ["Fans = 2,000 x 0.65 = 1,300", "Revenue = 1,300 x $11", "1,300 x 11 = $14,300"],
    why: "The higher price brings in $14,300, less than the old $15,000, because too many fans stayed home." },
  rescue: { hint: "Find the fans first, then multiply by the price. 80 percent of 500 is 400.",
    play: { type: "estimate", q: "A small ground has 500 seats, 80 percent full, at $10 a ticket. Slide to the revenue in dollars.",
      min: 0, max: 10000, step: 100, unit: "dollars", start: 2000, answer: [3900, 4100],
      why: "500 x 0.8 = 400 fans, and 400 x $10 = $4,000." } },
  recall: { q: "How do you work out match revenue?", options: ["Fans times ticket price", "Seats divided by price", "Price minus fans"], answer: 0, why: "More fans or a higher price bring more money, but price changes can lower attendance." },
  skill: "numbers", pro: "Club finance staff test ticket prices against attendance to find the best total."
},
{
  id: "m3", course: "Sports Marketing", title: "Ask fans the right way",
  hook: "A club asks fans: Don't you agree our new stand is amazing? Everyone says yes. Did the club learn anything?",
  predict: { q: "A question that pushes people toward one answer is...", options: ["A fair question", "A leading question", "A free ticket"], answer: 1,
    reveal: "A leading question tells people what to say. You get the answer you hoped for, but not the truth." },
  ideas: [
    { t: "Ask, do not lead", d: "Fair questions are neutral. How do you rate the new stand? lets fans give a real opinion." },
    { t: "One thing per question", d: "A question that asks two things at once confuses people and mixes up the answers." },
    { t: "Use what you learn", d: "Good survey results should change something: prices, food, seats or events. Otherwise it is wasted time." }
  ],
  play: { type: "pick", q: "Which survey question is fairest?",
    options: [
      { t: "How would you rate the new stand from 1 to 5?", ok: true, fb: "Yes. It is neutral and measurable." },
      { t: "Don't you agree the new stand is great?", ok: false, fb: "It leads people to agree." },
      { t: "Is the stand and the food great?", ok: false, fb: "It asks two things at once." }
    ],
    why: "A good question is neutral, simple and about one thing, so the answers are honest and clear." },
  stretch: { type: "spot", q: "Real twist: tap the survey question that will give poor answers.",
    lines: [
      { t: "How often do you come to matches?", bad: false, fb: "Clear and neutral." },
      { t: "What would make match days better for you?", bad: false, fb: "Open and fair." },
      { t: "Wouldn't you say our tickets are cheap?", bad: true, fb: "It leads people to say yes." },
      { t: "How easy was it to buy your ticket?", bad: false, fb: "Neutral and measurable." }
    ],
    why: "Questions that push for a yes give a false picture. Neutral questions give real information." },
  rescue: { hint: "A fair question does not say what the answer should be.",
    play: { type: "fill", q: "Complete the rule.",
      text: "A good survey question is ___ and asks about only ___ thing.",
      blanks: [{ answer: "neutral", options: ["neutral", "leading", "secret"] }, { answer: "one", options: ["one", "five", "no"] }],
      why: "Neutral, single-topic questions give honest answers." } },
  recall: { q: "What is a leading question?", options: ["One that pushes toward an answer", "One that is short", "One with a number"], answer: 0, why: "It hides the truth by guiding the answer." },
  skill: "words", pro: "Marketing teams test survey questions before sending them, so the answers can be trusted."
},
{
  id: "m4", course: "Ethics in Sport", title: "Whose logo on the shirt?",
  hook: "A company offers the youth team $5,000 for a shirt logo. Its adverts for a sugary drink are aimed at under-12s.",
  predict: { q: "Should a club accept every sponsor that pays?", options: ["Yes, money is money", "No, it should think about the effect on fans", "Only if it pays the most"], answer: 1,
    reveal: "A club has a duty to its fans, especially children. Some money comes with a cost to the club's name and to the fans." },
  ideas: [
    { t: "Reputation is an asset", d: "A club's good name is worth more than one deal. Sponsors choose clubs that are trusted." },
    { t: "Think about who sees it", d: "Young fans copy their heroes. A message aimed at children needs extra care." },
    { t: "Set clear rules", d: "Clubs can write sponsor rules in advance, so decisions are fair and not made in a rush." }
  ],
  play: { type: "decide", q: "A company whose sugary drink adverts target under-12s offers $5,000 for youth shirt logos.",
    steps: [
      { q: "What is your first step?", options: [
        { t: "Check the club's sponsor rules and think about the effect on young fans", score: 2, fb: "Rules and care for children come before money." },
        { t: "Accept at once because the club needs money", score: 0, fb: "Money matters, but the choice affects children." },
        { t: "Refuse without discussing it", score: 1, fb: "Cautious, but you did not look for a better way." }
      ] },
      { q: "The club still needs money. What do you do?", options: [
        { t: "Look for other sponsors and offer this one a deal that does not target children", score: 2, fb: "You look for money without harming your fans." },
        { t: "Take the money and hide the sponsor's details", score: 0, fb: "Hiding things damages trust." },
        { t: "Cancel the youth team's season", score: 0, fb: "Punishes the children." }
      ] }
    ],
    why: "Good managers look for funding that fits the club's values, and are open about how they decide." },
  stretch: { type: "pick", q: "Real twist: a board member says we need the money, just do it. What is the best answer?",
    options: [
      { t: "We need money, but our sponsor rules and fans come first. Let us look at other options.", ok: true, fb: "Yes. It respects the need and the values." },
      { t: "You are right. Sign today.", ok: false, fb: "Short-term money can cost trust." },
      { t: "We will never take any sponsor.", ok: false, fb: "Too extreme. Many sponsors are a good fit." }
    ],
    why: "Real managers balance money and values with clear rules and calm discussion." },
  rescue: { hint: "Which choice thinks about who sees the logo?",
    play: { type: "pick", q: "Which sponsor suits a children's team best?",
      options: [
        { t: "A local sports shop", ok: true, fb: "Yes. It fits the sport and the audience." },
        { t: "A company whose adverts target under-12s", ok: false, fb: "Adverts aimed at young children need extra care." },
        { t: "A sponsor who wants no rules", ok: false, fb: "Sponsors should accept the club's rules." }
      ],
      why: "A good fit matches the club's values and audience." } },
  recall: { q: "What should come before signing a sponsor?", options: ["Check the club's sponsor rules", "Check the logo colour", "Ask the fastest player"], answer: 0, why: "Rules help decide fairly and calmly." },
  skill: "arguing", pro: "Club boards use written sponsor rules so tough choices are fair and clear."
}
] };
