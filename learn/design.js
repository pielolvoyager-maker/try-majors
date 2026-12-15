/* Learning missions: design faculty (9 majors x 4 missions). Plain script. */
window.TRY_LEARN = window.TRY_LEARN || {};

window.TRY_LEARN["architecture"] = { v: 1, missions: [
{
  id: "m1", course: "Architectural Design Studio", title: "Start with the brief",
  hook: "A client says: I want a house. Is that enough to start drawing? Not even close.",
  predict: { q: "What should an architect do first?", options: ["Ask what the people need", "Draw the roof", "Pick the colour"], answer: 0,
    reveal: "Every good design starts with listening. The brief lists who will use the building, what they will do there, and limits like budget." },
  ideas: [
    { t: "The brief is the list of needs", d: "It says who will use the building, what they will do in it, and the limits, such as budget and size." },
    { t: "Needs come before looks", d: "Architects ask about people first. Shape, style and materials are chosen after the needs are clear." },
    { t: "Design is a loop", d: "Most designs go round this loop many times.", viz: {"kind":"steps","items":["Listen","Sketch","Show client","Feedback","Improve"]} }
  ],
  play: { type: "order", q: "Put the first steps of a design project in the right order.",
    items: ["Meet the client and write the brief", "Sketch rough ideas", "Show the sketches and get feedback", "Improve the design", "Draw the final plans for builders"],
    why: "You cannot sketch well before you know the needs. Feedback comes before final drawings, because changing a sketch is cheap and changing a built wall is not." },
  stretch: { type: "pick", q: "Real twist: a client wants a school for 200 children, but the plot is small. What does a good architect do first?",
    options: [
      { t: "Check what fits on the plot, then talk with the client about trade-offs", ok: true, fb: "Yes. Facts about the plot go into the brief, and the client helps choose what matters most." },
      { t: "Draw the school as big as the client wishes and fix it later", ok: false, fb: "A design that does not fit the plot wastes everyone's time." },
      { t: "Say it is impossible and stop", ok: false, fb: "Architects solve limits. Maybe taller floors or shared rooms can work." }
    ], why: "Limits like plot size are part of the brief. Good architects test them early and share the trade-offs with the client." },
  rescue: { hint: "Before drawing, an architect needs to know what the people need.",
    play: { type: "pick", q: "Which one belongs in a design brief?",
      options: [
        { t: "How many people will use the building", ok: true, fb: "Yes. The number of users affects size, exits and rooms." },
        { t: "The architect's favourite style", ok: false, fb: "Taste matters later. The brief is about the client's needs." },
        { t: "A photo of a famous tower", ok: false, fb: "Photos can inspire, but they are not needs." }
      ], why: "A brief lists users, activities and limits such as budget. It does not start from style." } },
  recall: { q: "What do you write before you start sketching?", options: ["The brief", "The final plans", "The bill"], answer: 0, why: "The brief collects the needs so the sketches have something to answer." },
  skill: "people", pro: "Architects meet clients, write the brief with them, and check the finished building against it."
},
{
  id: "m2", course: "Drawing and Modelling", title: "Read the scale",
  hook: "A plan is a whole building shrunk onto paper. The scale is the secret code that lets you measure it.",
  predict: { q: "On a 1:50 plan, a wall is 6 cm long. How long is the real wall?", options: ["3 m", "6 m", "30 m"], answer: 0,
    viz: {"kind":"bars","items":[{"t":"On paper","v":6},{"t":"Real wall","v":300}],"unit":"cm","hi":1}, reveal: "1:50 means 1 cm on paper is 50 cm real. So 6 cm is 3 m." },
  ideas: [
    { t: "Scale is a ratio", d: "Both sides use the same unit.", viz: {"kind":"bars","items":[{"t":"Drawing","v":1},{"t":"Real life","v":50}],"hi":1} },
    { t: "A plan is a view from above", d: "Imagine slicing the building at about waist height and looking down. You see walls, doors and windows." },
    { t: "Label everything", d: "A drawing shows its scale, a north arrow and key sizes, so builders never have to guess." }
  ],
  play: { type: "calc", q: "On a 1:100 plan, a living room measures 7.5 cm long. How long is the real room, in metres?",
    given: [{ k: "Scale", v: "1:100" }, { k: "Length on the plan", v: "7.5 cm" }], answer: 7.5, tol: 0.05, unit: "m",
    steps: ["1 cm on the plan is 100 cm in real life", "7.5 times 100 is 750 cm", "750 cm divided by 100 is 7.5 m"],
    why: "Multiply by the scale number, then change centimetres to metres by dividing by 100." },
  stretch: { type: "calc", q: "Real twist: a corridor must be 1.2 m wide. How wide do you draw it on a 1:50 plan, in centimetres?",
    given: [{ k: "Scale", v: "1:50" }, { k: "Real width", v: "1.2 m" }], answer: 2.4, tol: 0.05, unit: "cm",
    steps: ["1.2 m is 120 cm", "Going from real life to paper, divide by the scale number", "120 divided by 50 is 2.4 cm"],
    why: "From paper to real life you multiply. From real life to paper you divide. 120 divided by 50 is 2.4 cm." },
  rescue: { hint: "Multiply the paper length by the scale number.",
    play: { type: "pick", q: "On a 1:10 drawing, a table leg is 7 cm long. How long is the real leg?",
      options: [
        { t: "70 cm", ok: true, fb: "Yes. 7 times 10 is 70 cm." },
        { t: "7 cm", ok: false, fb: "That ignores the scale. 1 cm on paper is 10 cm in real life." },
        { t: "0.7 cm", ok: false, fb: "That divides instead of multiplying. Paper is smaller than real life." }
      ], why: "Paper to real life: multiply by the scale number. 7 times 10 is 70 cm." } },
  recall: { q: "What does a scale of 1:50 mean?", options: ["1 cm on paper is 50 cm in real life", "50 cm on paper is 1 cm in real life", "The building has 50 rooms"], answer: 0, why: "The first number is the drawing, the second is real life." },
  skill: "numbers", pro: "Architects and builders read scaled drawings every day to check that rooms, doors and stairs really fit."
},
{
  id: "m3", course: "Architectural Design Studio", title: "Shade and daylight",
  hook: "A reading corner is lovely in the morning and unbearable at noon. How do you fix a room with only a drawing?",
  predict: { q: "Which cuts more heat from the sun?", options: ["Shade outside the window", "Curtains inside the room"], answer: 0,
    reveal: "Shade outside stops the sun's heat before it gets in. Curtains block light, but the heat has already entered the room." },
  ideas: [
    { t: "The sun moves", d: "Its height and direction change through the day and the year. Designers check how it hits each window." },
    { t: "Overhangs block high sun", d: "A roof edge or a fin above a window shades it from the high midday sun and still lets gentler light in." },
    { t: "Soft light beats harsh light", d: "Light bounced off a wall or filtered through a screen is easier on the eyes than direct sun." }
  ],
  play: { type: "scene", q: "The reading corner gets harsh glare and heat at noon. Tap the best fix.",
    spots: [
      { label: "Wide overhang above window", ok: true, fb: "Yes. It shades the high noon sun and still lets daylight in." },
      { label: "A second window beside it", ok: false, fb: "More glass means more glare and more heat." },
      { label: "Paint the walls black", ok: false, fb: "Dark walls make the room gloomy and do not stop the sun." },
      { label: "Board over the window", ok: false, fb: "That blocks the glare but also all the daylight." }
    ], why: "A good fix cuts direct sun before it enters but keeps soft daylight. An overhang does exactly that." },
  stretch: { type: "pick", q: "Real twist: many buildings in sunny places put a screen with small holes over their windows. Why?",
    options: [
      { t: "It breaks harsh sun into soft light and cuts heat", ok: true, fb: "Yes. The holes let air and gentle light in while the screen takes the heat." },
      { t: "It makes the window larger", ok: false, fb: "The window stays the same size. The screen sits in front of it." },
      { t: "It lets more direct sun in", ok: false, fb: "The opposite. The screen blocks part of the direct sun." }
    ], why: "A screen shades the glass and spreads the light. Designers use it to keep rooms cooler without making them dark." },
  rescue: { hint: "Stop the sun before it comes in, but still let light through.",
    play: { type: "pick", q: "Where is shade best placed to keep a room cool?",
      options: [
        { t: "Outside the window", ok: true, fb: "Yes. The heat is stopped before it reaches the glass." },
        { t: "Inside the window", ok: false, fb: "The sun's heat is already inside by then." },
        { t: "On the floor", ok: false, fb: "That does nothing for the window." }
      ], why: "Shade works best outside, because it blocks the sun before the glass can pass its heat into the room." } },
  recall: { q: "What does an overhang above a window do?", options: ["Shades it from high sun", "Makes the room warmer", "Adds more glass"], answer: 0, why: "It blocks the high midday sun while letting softer light in." },
  skill: "noticing", pro: "Architects test sun and shade in computer models before a wall is built, to save energy and keep rooms comfortable."
},
{
  id: "m4", course: "Architectural Design Studio", title: "Steps at the front door",
  hook: "The design is beautiful. But there are 12 steps at the entrance. Who just got locked out?",
  predict: { q: "Who should be able to use a public library?", options: ["Everyone", "Only people who can climb stairs"], answer: 0,
    reveal: "Public buildings are for everyone, including wheelchair users, parents with prams and people with injuries. Access is planned from the first sketch." },
  ideas: [
    { t: "Access is a design rule", d: "Good architects plan ramps, lifts and wide doors from the start, not as an afterthought." },
    { t: "Trade-offs are normal", d: "Budget, space and looks pull against each other. A designer weighs them and explains the choice." },
    { t: "Be honest with clients", d: "If a client wants something unsafe or unusable, the architect explains why and offers a better option." }
  ],
  play: { type: "decide", q: "The client loves the 12-step entrance for its look.",
    steps: [
      { q: "The client loves the look of the 12 steps. What do you do?", options: [
        { t: "Explain that everyone must be able to enter, and sketch a ramp that fits the style", score: 2, fb: "Best. You protect access and still respect the client's taste." },
        { t: "Keep the steps and add a tiny side door at the back", score: 1, fb: "It works, but it treats some visitors as second class." },
        { t: "Keep the steps, since nobody asked about ramps", score: 0, fb: "Waiting for a complaint is too late. People are shut out from day one." } ] },
      { q: "The ramp needs more space and money. The client says the budget is tight. Next?", options: [
        { t: "Show two options with costs, both with access, and let the client choose", score: 2, fb: "Best. The client decides with clear facts, and access stays." },
        { t: "Pick the cheapest option yourself without telling the client", score: 1, fb: "Cost is the client's decision too. Explain it first." },
        { t: "Drop the ramp to save money", score: 0, fb: "That saves money by shutting people out." } ] }
    ], why: "A good architect protects access, shows real trade-offs and lets the client decide with the facts." },
  stretch: { type: "pick", q: "Real twist: the client wants a bookshelf in front of a fire exit door because the library is short of space. What do you say?",
    options: [
      { t: "The exit must stay clear. Let us find shelf space somewhere else", ok: true, fb: "Yes. Exits must work in an emergency, so you offer another solution." },
      { t: "Fine, a small shelf will not matter", ok: false, fb: "Even a small block can slow people down in an emergency." },
      { t: "Lock the door so nobody uses it", ok: false, fb: "A locked exit is even more dangerous." }
    ], why: "Safety rules protect people when things go wrong. A designer keeps them and works on the space problem another way." },
  rescue: { hint: "Public buildings must work for everyone.",
    play: { type: "pick", q: "A public building has only steps at its entrance. Who is left out?",
      options: [
        { t: "Wheelchair users and parents with prams", ok: true, fb: "Yes. They cannot climb steps easily, so they cannot enter." },
        { t: "Nobody, everyone can climb", ok: false, fb: "Many people cannot, including some with injuries." },
        { t: "Only very tall people", ok: false, fb: "Height is not the problem here." }
      ], why: "Steps block anyone who cannot climb them. A ramp or lift opens the door to everyone." } },
  recall: { q: "Who should a public building work for?", options: ["Everyone", "Only the client", "Only architects"], answer: 0, why: "Public buildings serve the whole community, so access is planned in." },
  skill: "arguing", pro: "Architects explain safety and access rules to clients and balance them against budget on every public project."
}
] };

window.TRY_LEARN["interior-design"] = { v: 1, missions: [
{
  id: "m1", course: "Interior Design Basics", title: "Zones in one room",
  hook: "A small studio has one room for sleeping, working and eating. How do you make it feel like three rooms?",
  predict: { q: "What helps most to make one room feel like separate spaces?", options: ["Group furniture into zones", "Paint everything one colour"], answer: 0,
    reveal: "Furniture groups, rugs and lights mark zones, so each part of the room has its own job." },
  ideas: [
    { t: "Zones give a room jobs", d: "A sleep zone, a work zone and an eat zone each gather the furniture and light that activity needs." },
    { t: "Keep paths clear", d: "People must walk through without squeezing past furniture. A main path is often about 90 cm wide or more." },
    { t: "Function comes first", d: "Plan what people do in the room, then choose how it looks. A beautiful desk is no help if you cannot reach it." }
  ],
  play: { type: "sort", q: "Sort each item into the zone where it belongs.", bins: ["Sleep zone", "Work zone", "Eat zone"],
    cards: [{ t: "Bed", bin: 0 }, { t: "Bedside light", bin: 0 }, { t: "Desk", bin: 1 }, { t: "Office chair", bin: 1 }, { t: "Dining table", bin: 2 }, { t: "Stools at a counter", bin: 2 }],
    why: "Each zone gathers the things its activity needs. That is how designers make one room do three jobs." },
  stretch: { type: "calc", q: "Real twist: a 4.2 m wide room has a 2.0 m deep bed on one wall and a 0.6 m deep wardrobe opposite. How wide is the free walkway, in metres?",
    given: [{ k: "Room width", v: "4.2 m" }, { k: "Bed depth", v: "2.0 m" }, { k: "Wardrobe depth", v: "0.6 m" }], answer: 1.6, tol: 0.02, unit: "m",
    steps: ["Add the furniture depths: 2.0 plus 0.6 is 2.6 m", "Subtract from the room width: 4.2 minus 2.6", "The free walkway is 1.6 m"],
    why: "4.2 minus 2.6 is 1.6 m. That is wider than a typical 90 cm path, so people can walk through comfortably." },
  rescue: { hint: "Ask what each item is used for: sleeping, working or eating.",
    play: { type: "pick", q: "Where does an office chair belong?",
      options: [
        { t: "In the work zone", ok: true, fb: "Yes. It goes with the desk." },
        { t: "In the sleep zone", ok: false, fb: "Nobody sleeps on an office chair." },
        { t: "In the eat zone", ok: false, fb: "Dining uses dining chairs, not office chairs." }
      ], why: "Items follow their activity. A work chair belongs where the work happens." } },
  recall: { q: "About how wide should a main walking path be?", options: ["About 90 cm or more", "About 40 cm", "About 10 cm"], answer: 0, why: "A path around 90 cm wide lets people pass without squeezing." },
  skill: "planning", pro: "Interior designers draw furniture plans to check zones and walkways before a client buys anything."
},
{
  id: "m2", course: "Materials for Interiors", title: "Pretty is not enough",
  hook: "Polished marble looks amazing in a bathroom. Until someone steps out of the shower.",
  predict: { q: "Which floor grips best in a wet bathroom?", options: ["Textured tile", "Polished marble"], answer: 0,
    reveal: "Textured tile gives grip when wet. Polished stone can get very slippery." },
  ideas: [
    { t: "A material must do its job", d: "It has to handle water, wear, heat and cleaning in the place where you use it, not just look good." },
    { t: "Match material to room", d: "Kitchens need heat and stain resistance, bathrooms need water and grip, bedrooms can be soft and warm." },
    { t: "Test real samples", d: "Designers hold samples in the room's own light, because screens and shops change how colours look." }
  ],
  play: { type: "match", q: "Match each place to the material quality it needs most.",
    pairs: [["Bathroom floor", "Grip when wet"], ["Kitchen worktop", "Heat and stain resistance"], ["Bedroom floor", "Warm and soft underfoot"], ["Entrance hall", "Hard wearing and easy to wipe"]],
    why: "Each room puts different stress on its materials. Good designers choose for the stress, then for the style." },
  stretch: { type: "multi", q: "Real twist: choose the 2 qualities that matter most for a playroom floor.",
    options: [
      { t: "Easy to wipe clean", ok: true, fb: "Spills and mess are certain." },
      { t: "A little soft underfoot", ok: true, fb: "Children fall and sit on the floor a lot." },
      { t: "Very slippery polish", ok: false, fb: "Running feet need grip." },
      { t: "Sharp decorative stone chips", ok: false, fb: "Sharp edges and children do not mix." },
      { t: "Needs gentle hand polishing every week", ok: false, fb: "Too much work for a busy family." }
    ], why: "A playroom floor must be safe and easy to look after. Softness and wipe-clean surfaces do both." },
  rescue: { hint: "Think about what the room is used for, then what that does to the floor.",
    play: { type: "pick", q: "Which surface suits a kitchen worktop best?",
      options: [
        { t: "A hard surface that resists heat and stains", ok: true, fb: "Yes. Hot pans and spills happen every day." },
        { t: "Soft untreated wood", ok: false, fb: "It stains and scratches quickly." },
        { t: "A thin paper finish", ok: false, fb: "Water would ruin it fast." }
      ], why: "Kitchens are hard on surfaces. Heat and stain resistance matter more than a soft look." } },
  recall: { q: "Which quality matters most for a wet bathroom floor?", options: ["Grip", "Softness", "Shine"], answer: 0, why: "Grip prevents slips when feet and floor are wet." },
  skill: "noticing", pro: "Interior designers keep sample boards and check each material for safety and wear before they order it."
},
{
  id: "m3", course: "Interior Design Basics", title: "Three layers of light",
  hook: "Same room, same furniture. One lamp changes it from a cave to a cafe.",
  predict: { q: "Which is better for reading at a desk?", options: ["A focused desk lamp", "One dim ceiling bulb"], answer: 0,
    reveal: "A lamp puts bright light exactly where you read. One dim bulb leaves your eyes working hard." },
  ideas: [
    { t: "Ambient light fills the room", d: "It is the general light that lets you see and move around safely, like a ceiling light." },
    { t: "Task light helps a job", d: "A desk lamp or a light over the counter shines on the place where you read, cook or write." },
    { t: "Accent light sets the mood", d: "A small spotlight or lit shelf draws the eye to a picture or an object, and warm tones feel cosy." }
  ],
  play: { type: "scene", q: "This study corner has only a dim ceiling light. Tap the best thing to add for reading.",
    spots: [
      { label: "Lamp on the desk", ok: true, fb: "Yes. A task light puts bright light right where you read." },
      { label: "Fairy lights on the curtain", ok: false, fb: "Pretty for mood, but too dim for reading." },
      { label: "Mirror in the corner", ok: false, fb: "A mirror only bounces the little light that is already there." },
      { label: "Candle on the shelf", ok: false, fb: "Too dim, and a flame near papers is a risk." }
    ], why: "Reading needs a task light close to the page. Mood lights and mirrors cannot make a dim room bright enough." },
  stretch: { type: "fill", q: "Real twist: complete the idea.", text: "___ light fills the whole room, ___ light helps with a job like reading, and accent light highlights one ___.",
    blanks: [{ answer: "Ambient", options: ["Ambient", "Task", "Accent"] }, { answer: "task", options: ["task", "ambient", "accent"] }, { answer: "object", options: ["object", "wall", "switch"] }],
    why: "The three layers are ambient, task and accent. Most rooms look best with all three, not only a ceiling light." },
  rescue: { hint: "Task means a job. Which light helps with a job?",
    play: { type: "pick", q: "Which is task lighting?",
      options: [
        { t: "A lamp over a kitchen counter", ok: true, fb: "Yes. It lights the place where you chop food." },
        { t: "A glowing shelf of ornaments", ok: false, fb: "That is accent lighting." },
        { t: "A ceiling light for the whole room", ok: false, fb: "That is ambient lighting." }
      ], why: "Task lights are placed right where the job happens." } },
  recall: { q: "Which light layer helps with a job like reading?", options: ["Task", "Ambient", "Accent"], answer: 0, why: "Task light is aimed at the job." },
  skill: "making", pro: "Lighting plans in homes, shops and cafes mix all three layers so each place feels right and works well."
},
{
  id: "m4", course: "Interior Design Basics", title: "The wrong size sofa",
  hook: "You ordered the sofa. It arrives 20 cm too wide for the wall. Nobody has noticed yet.",
  predict: { q: "What is the best first move after you spot your own mistake?", options: ["Tell the client early", "Hope nobody notices"], answer: 0,
    reveal: "Early honesty gives time to fix the problem. Hiding a mistake usually makes it bigger and costs trust." },
  ideas: [
    { t: "Own your mistakes", d: "Tell the client quickly, say what went wrong and bring a fix. Clients trust people who are straight with them." },
    { t: "Safety beats looks", d: "Exits, smoke alarms and safe wiring stay in the plan, even if they are not pretty." },
    { t: "Trade-offs need a choice", d: "When budget, time and quality clash, show options with their costs and let the client decide." }
  ],
  play: { type: "decide", q: "The sofa is too wide for the wall.",
    steps: [
      { q: "You find the sofa is 20 cm too wide. What do you do?", options: [
        { t: "Tell the client today and offer two ways to fix it", score: 2, fb: "Best. Early honesty leaves time and keeps trust." },
        { t: "Squeeze it in and hope it looks fine", score: 0, fb: "It will block the wall space and the client will see it." },
        { t: "Wait to see if the client asks", score: 1, fb: "Waiting loses time and looks like hiding." } ] },
      { q: "The fixes: return the sofa (2 weeks) or move the lamp and shelf (1 day, small cost). The client wants it fast. Next?", options: [
        { t: "Explain both options clearly and let the client choose", score: 2, fb: "Best. It is their home and their budget." },
        { t: "Choose for them and say nothing", score: 0, fb: "That takes away their choice." },
        { t: "Offer only the option that is cheaper for you", score: 1, fb: "Fair choices include the real alternatives." } ] }
    ], why: "Honest and early beats clever and late. The client stays informed and chooses." },
  stretch: { type: "pick", q: "Real twist: a client wants the smoke alarm removed from the ceiling because it looks ugly. What do you say?",
    options: [
      { t: "It must stay, but we can choose a neat model and place it well", ok: true, fb: "Yes. Safety stays, and you solve the look problem." },
      { t: "Sure, it is your home so I will take it off", ok: false, fb: "A working alarm protects the people living there." },
      { t: "Hide it inside a cupboard", ok: false, fb: "A hidden alarm cannot hear or warn anyone." }
    ], why: "A smoke alarm saves time in an emergency. The designer keeps it and works on how it looks." },
  rescue: { hint: "Tell the client early and bring a fix.",
    play: { type: "pick", q: "You measured a window wrongly before ordering curtains. Best first move?",
      options: [
        { t: "Tell the client and suggest how to fix it", ok: true, fb: "Yes. It shows you are reliable." },
        { t: "Order them anyway and hope", ok: false, fb: "They will not fit, and money is wasted." },
        { t: "Blame the supplier", ok: false, fb: "It was your measurement, so own it." }
      ], why: "Owning a mistake early lets you fix it cheaply and keeps trust." } },
  recall: { q: "Which must stay in a plan even if it is not pretty?", options: ["Smoke alarms and exits", "Matching cushions", "A second lamp"], answer: 0, why: "Safety beats looks, so alarms and exits always stay." },
  skill: "people", pro: "Interior designers stay trusted by being open about costs, delays and mistakes, and by keeping safety in every plan."
}
] };

window.TRY_LEARN["graphic-design"] = { v: 1, missions: [
{
  id: "m1", course: "Typography", title: "Can you read it from the back?",
  hook: "The photo is stunning. The text is invisible. Spot what is wrong before the printer does.",
  predict: { q: "Which headline is easiest to read from far away?", options: ["Large, simple, dark letters", "Small, curly, pale letters"], answer: 0,
    reveal: "Big, plain, high-contrast letters win. Small, thin or pale letters melt into the background when you stand far away." },
  ideas: [
    { t: "Contrast makes text readable", d: "Dark on light, or light on dark, works well. Pale text on a pale background nearly disappears." },
    { t: "Size shows importance", d: "People read the biggest text first. Make the main message the biggest thing on the page." },
    { t: "Fewer fonts, cleaner look", d: "Two fonts are usually plenty. Many different fonts make a layout look messy and slow to read." }
  ],
  play: { type: "spot", q: "This school poster is hard to read. Tap the 2 things that cause it.",
    lines: [
      { t: "Title in large dark letters on a light background", bad: false, fb: "Strong contrast and size. This part works." },
      { t: "Date and time in clear medium letters under the title", bad: false, fb: "Clear and in a sensible place. This part works." },
      { t: "Details written in pale yellow on a white background", bad: true, fb: "Pale on pale has too little contrast to read." },
      { t: "The title uses four different decorative fonts", bad: true, fb: "Too many fonts make it messy and hard to read." },
      { t: "Plenty of empty space around the text", bad: false, fb: "Empty space helps the eye rest. This part works." }
    ], why: "Low contrast and too many fonts are the two classic readability traps. Fix those and the poster speaks clearly." },
  stretch: { type: "pick", q: "Real twist: the poster hangs in a busy school hall and people walk past quickly. What helps most?",
    options: [
      { t: "Cut it to a short headline and a few key details", ok: true, fb: "Yes. People passing by read a few big words, not paragraphs." },
      { t: "Add more small text so nothing is missing", ok: false, fb: "Small text is skipped by people who walk past." },
      { t: "Use a thin script font for style", ok: false, fb: "Thin letters are hard to read from a distance." }
    ], why: "People passing by give a poster two or three seconds. Short, big and clear wins." },
  rescue: { hint: "Picture reading it from across a hall.",
    play: { type: "pick", q: "Which text colour is easiest to read on a white background?",
      options: [
        { t: "Dark navy", ok: true, fb: "Yes. Dark on light has strong contrast." },
        { t: "Light yellow", ok: false, fb: "Light yellow is too close to white." },
        { t: "Pale grey", ok: false, fb: "Pale grey fades into white." }
      ], why: "Strong contrast between text and background is the first rule of readable design." } },
  recall: { q: "What makes text easiest to read?", options: ["Strong contrast", "Many fonts", "Pale colours"], answer: 0, why: "Contrast separates the letters from the background." },
  skill: "noticing", pro: "Graphic designers check readability on posters, packaging and screens before anything goes to print."
},
{
  id: "m2", course: "Design Basics: Colour", title: "Screen colour, print colour",
  hook: "Your logo glows on screen. On the printed T-shirt it looks dull. Colour works differently in each place.",
  predict: { q: "What does a screen use to make colours?", options: ["Light", "Ink"], answer: 0,
    reveal: "Screens mix red, green and blue light. Printers mix inks, and some very bright screen colours cannot be printed exactly." },
  ideas: [
    { t: "Screens add light", d: "Red, green and blue light mix to make every colour you see. All three at full strength give white." },
    { t: "Print uses ink", d: "Printers mix cyan, magenta, yellow and black ink. Ink takes light away, so more ink makes a darker colour." },
    { t: "Design for where it ends up", d: "Check the colours for the place your design will be seen, and do a test print before a big order." }
  ],
  play: { type: "match", q: "Match each item to what it does.",
    pairs: [["Screen colours", "Mixed from red, green and blue light"], ["Printed colours", "Mixed from cyan, magenta, yellow and black ink"], ["All three lights at full strength", "Make white"], ["More ink on paper", "Makes the colour darker"]],
    why: "Light mixing and ink mixing follow different rules. That is why screen and print can look different." },
  stretch: { type: "pick", q: "Real twist: a bright neon green logo looks dull when printed. What is the smart move?",
    options: [
      { t: "Pick a colour that prints well and check a printed sample", ok: true, fb: "Yes. Designing for print means testing on print." },
      { t: "Turn up the brightness of your screen", ok: false, fb: "That changes your screen, not the paper." },
      { t: "Print it bigger", ok: false, fb: "Size does not change how the ink looks." }
    ], why: "Some screen colours sit outside what ink can make. A test print shows the real result before you pay for hundreds." },
  rescue: { hint: "Printers do not use light. What do they use?",
    play: { type: "pick", q: "Which set does a printer use?",
      options: [
        { t: "Cyan, magenta, yellow and black ink", ok: true, fb: "Yes. This is the standard print set." },
        { t: "Red, green and blue ink", ok: false, fb: "Red, green and blue are the screen's light colours." },
        { t: "Black and white only", ok: false, fb: "Colour printers use more than black and white." }
      ], why: "Print mixes cyan, magenta, yellow and black ink. Screens mix red, green and blue light." } },
  recall: { q: "Which three lights make colour on a screen?", options: ["Red, green and blue", "Cyan, magenta and yellow", "Black, white and grey"], answer: 0, why: "Screens use red, green and blue light." },
  skill: "making", pro: "Designers prepare one logo in screen colours and in print colours, so it looks right on an app and on a T-shirt."
},
{
  id: "m3", course: "Design Basics: Layout", title: "Resize without squashing",
  hook: "You drag a logo corner and it gets wider, but it looks squashed. What did you forget?",
  predict: { q: "To keep a logo's shape when you enlarge it, you scale...", options: ["Width and height by the same amount", "Only the width"], answer: 0,
    reveal: "Both sides must grow by the same factor. If only one side grows, the logo is stretched and looks wrong." },
  ideas: [
    { t: "Keep the aspect ratio", d: "Width to height must stay the same when you resize.", viz: {"kind":"bars","items":[{"t":"Width","v":3},{"t":"Height","v":2}]} },
    { t: "Use the same factor", d: "Multiply both width and height by the same number.", viz: {"kind":"bars","items":[{"t":"Width","v":2.5},{"t":"Height","v":2.5}],"unit":"times"} },
    { t: "Vector or pixels", d: "Vector shapes stay sharp at any size. Photos are made of pixels and look blurry if you enlarge them too much." }
  ],
  play: { type: "calc", q: "A logo is 6 cm wide and 4 cm tall. You enlarge it to 15 cm wide without squashing. How tall is it, in cm?",
    given: [{ k: "Original", v: "6 cm wide, 4 cm tall" }, { k: "New width", v: "15 cm" }], answer: 10, tol: 0.05, unit: "cm",
    steps: ["Factor = new width divided by old width: 15 divided by 6 is 2.5", "Multiply the height by the same factor: 4 times 2.5", "The new height is 10 cm"],
    why: "Find the factor from the side you know, then use it on the other side. 2.5 times 4 is 10 cm." },
  stretch: { type: "calc", q: "Real twist: a banner photo is 1200 pixels wide and 800 pixels tall. You shrink it to 450 pixels wide. How many pixels tall?",
    given: [{ k: "Original", v: "1200 by 800 pixels" }, { k: "New width", v: "450 pixels" }], answer: 300, tol: 1, unit: "pixels",
    steps: ["Factor = 450 divided by 1200 = 0.375", "Height = 800 times 0.375", "The new height is 300 pixels"],
    why: "The same factor applies both ways, even when shrinking. 800 times 0.375 is 300 pixels." },
  rescue: { hint: "Both sides must be multiplied by the same number.",
    play: { type: "pick", q: "A 3 cm by 2 cm logo is doubled in width to 6 cm. What height keeps its shape?",
      options: [
        { t: "4 cm", ok: true, fb: "Yes. Doubling both sides keeps the shape." },
        { t: "2 cm", ok: false, fb: "That squashes the logo flat." },
        { t: "3 cm", ok: false, fb: "That changes the shape, so the logo looks stretched." }
      ], why: "Doubling the width means doubling the height too. 2 cm doubled is 4 cm." } },
  recall: { q: "To keep a logo's shape you scale width and height by...", options: ["The same factor", "Different factors", "Only the height"], answer: 0, why: "The same factor keeps the ratio." },
  skill: "numbers", pro: "Designers resize logos for phones, posters and billboards, and keep the shape right every time."
},
{
  id: "m4", course: "Design Basics: Ethics", title: "The not so true poster",
  hook: "A client asks you to write 'Voted best in the city' on the flyer. Nobody voted.",
  predict: { q: "Should an advert claim something that is not true?", options: ["No, even if it sells more", "Yes, if it sells more"], answer: 0,
    reveal: "Adverts should be honest. False claims mislead people and, once found out, ruin trust in the client and the designer." },
  ideas: [
    { t: "Be honest in your message", d: "Claims should be true and provable. Misleading people is unfair to them, whatever it does for sales." },
    { t: "Designers can speak up", d: "You can politely refuse a false claim and suggest a true line that still sells well." },
    { t: "Respect other people's work", d: "Use pictures you made or have permission to use. Copying someone's artwork is unfair to the artist." }
  ],
  play: { type: "decide", q: "Two choices on one flyer.",
    steps: [
      { q: "The client wants the line 'Voted best in the city', but no vote happened. What do you do?", options: [
        { t: "Explain it is not true and suggest a true line, like 'Fresh every morning'", score: 2, fb: "Best. You protect people and give the client something that works." },
        { t: "Print it in small letters so nobody notices", score: 1, fb: "Small does not make it true. It is still misleading." },
        { t: "Print it, the client is paying", score: 0, fb: "Being paid does not make a false claim fair." } ] },
      { q: "The client loves a picture they found online, made by another artist. Can you use it?", options: [
        { t: "Ask for permission, or use a picture you have the right to use, or make your own", score: 2, fb: "Best. The artist is respected and the flyer is safe." },
        { t: "Use it in the draft only, and swap it before printing", score: 1, fb: "A draft is fine, but you still need the right picture before it goes out." },
        { t: "Use it, nobody will check", score: 0, fb: "Using it without permission is unfair to the artist." } ] }
    ], why: "True claims and fair use of other people's work keep clients safe and keep your name trusted." },
  stretch: { type: "pick", q: "Real twist: the client wants the sales chart to start at 90 instead of 0, so a small rise looks huge. What do you do?",
    options: [
      { t: "Start the bars at zero, or clearly label the cut so it is not misleading", ok: true, fb: "Yes. A fair chart shows the real size of a change." },
      { t: "Do it, it is only a chart", ok: false, fb: "A stretched chart can make people believe something false." },
      { t: "Make the chart bigger instead", ok: false, fb: "Size does not fix the unfair start point." }
    ], why: "A chart should show real sizes. Cutting the axis exaggerates a change and tricks the reader." },
  rescue: { hint: "Pick the line that is true and can be proved.",
    play: { type: "pick", q: "Which line is honest for a new cafe?",
      options: [
        { t: "Open daily from 8 am", ok: true, fb: "Yes. It is a fact the cafe can prove." },
        { t: "The best cafe in the world", ok: false, fb: "Nobody can prove that." },
        { t: "Voted number one by everyone", ok: false, fb: "It is a claim with no vote behind it." }
      ], why: "Honest lines state facts the business can prove." } },
  recall: { q: "What should a claim on an advert be?", options: ["True and provable", "As big as possible", "Loud and exciting"], answer: 0, why: "Honest claims build trust." },
  skill: "arguing", pro: "Designers follow honesty and copyright rules, and push back on clients who ask for misleading adverts."
}
] };

window.TRY_LEARN["fashion-design"] = { v: 1, missions: [
{
  id: "m1", course: "Textiles", title: "Why a T-shirt stretches",
  hook: "A T-shirt stretches over your head. A shirt collar does not. Same cotton, different cloth. Why?",
  predict: { q: "Which kind of fabric stretches the most?", options: ["Knitted fabric", "Woven fabric"], answer: 0,
    reveal: "Knitted fabric is made of loops that open up when pulled. Woven fabric has threads crossing at right angles, which hold firm." },
  ideas: [
    { t: "Woven means crossing threads", d: "Threads cross at right angles, like a basket. The cloth is firm and holds its shape, like a shirt." },
    { t: "Knit means loops", d: "A chain of linked loops lets the cloth stretch and spring back, like a T-shirt or a sock." },
    { t: "Fibre is not fabric", d: "Fibres are the raw material, such as cotton from a plant or polyester made in a factory. Weaving or knitting turns them into cloth." }
  ],
  play: { type: "match", q: "Match each word to its meaning.",
    pairs: [["Woven fabric", "Threads cross at right angles, firm"], ["Knitted fabric", "Linked loops, stretchy"], ["Cotton", "Natural fibre from a plant"], ["Polyester", "Man-made fibre"]],
    why: "Fabrics are described by how they are made (woven or knit) and by their fibre (natural or man-made)." },
  stretch: { type: "pick", q: "Real twist: you design a sports top. It must stretch with movement. Which fabric type is the better start?",
    options: [
      { t: "A knitted fabric", ok: true, fb: "Yes. Loops stretch and recover as the body moves." },
      { t: "A stiff woven fabric", ok: false, fb: "It holds its shape but resists stretching, so it can feel tight." },
      { t: "Any fabric, if the colour is nice", ok: false, fb: "Colour does not fix a fabric that fights movement." }
    ], why: "Movement needs stretch. Knits give it without extra tricks, so many sports clothes are knitted." },
  rescue: { hint: "Loops open when you pull them. Crossing threads do not.",
    play: { type: "pick", q: "Which describes a knitted fabric?",
      options: [
        { t: "Made of linked loops", ok: true, fb: "Yes. Loops are why knits stretch." },
        { t: "Threads crossing at right angles", ok: false, fb: "That describes woven fabric." },
        { t: "A solid sheet with no threads", ok: false, fb: "Cloth is made of thread or fibre, not a solid sheet." }
      ], why: "Knits are made of loops. Wovens have crossing threads." } },
  recall: { q: "Which fabric type is made of loops?", options: ["Knitted", "Woven", "Neither"], answer: 0, why: "Knitted fabric is made of linked loops." },
  skill: "noticing", pro: "Fashion designers choose a fabric first, because the cloth decides how a garment hangs, moves and feels."
},
{
  id: "m2", course: "Pattern Cutting", title: "Flat pieces, 3D shape",
  hook: "A dress starts as flat paper shapes. Add a little too little or too much, and it will not fit anyone.",
  predict: { q: "Why do pattern pieces get extra fabric around their edges?", options: ["So the pieces can be stitched together", "To waste fabric"], answer: 0,
    reveal: "That extra strip is the seam allowance. It is stitched inside the garment, so the finished piece keeps its size." },
  ideas: [
    { t: "Flat pieces build a shape", d: "A pattern is a set of flat pieces. Stitched together they curve around a 3D body." },
    { t: "Seam allowance is the extra strip", d: "It sits between the cut edge and the stitching line.", viz: {"kind":"range","min":1,"max":1.5,"lo":1,"hi":1.5,"unit":"cm","label":"Seam allowance"} },
    { t: "Follow the grain", d: "Cut along the thread direction so the garment hangs straight and does not twist." }
  ],
  play: { type: "calc", q: "A panel is 40 cm wide when finished. Add a 1.5 cm seam allowance on each side. How wide do you cut it, in cm?",
    given: [{ k: "Finished width", v: "40 cm" }, { k: "Seam allowance", v: "1.5 cm each side" }], answer: 43, tol: 0.05, unit: "cm",
    steps: ["Two sides, so the extra is 1.5 plus 1.5 = 3 cm", "Add it to the finished width", "40 plus 3 is 43 cm"],
    why: "The allowance is added to both sides. 40 plus 3 is 43 cm." },
  stretch: { type: "calc", q: "Real twist: a dress needs 2.5 m of fabric. You add 10% extra for mistakes. How many metres do you buy?",
    given: [{ k: "Fabric needed", v: "2.5 m" }, { k: "Extra", v: "10%" }], answer: 2.75, tol: 0.01, unit: "m",
    steps: ["10% of 2.5 m is 0.25 m", "Add it to the 2.5 m", "2.5 plus 0.25 is 2.75 m"],
    why: "10% of 2.5 is 0.25. Adding it gives 2.75 m, a small safety margin for errors." },
  rescue: { hint: "The strip goes on both sides, so double it first.",
    play: { type: "pick", q: "A piece is 20 cm wide and gets 1 cm of seam allowance on each side. How wide do you cut it?",
      options: [
        { t: "22 cm", ok: true, fb: "Yes. 1 plus 1 is 2, and 20 plus 2 is 22." },
        { t: "21 cm", ok: false, fb: "That only counts one side." },
        { t: "20 cm", ok: false, fb: "That has no allowance, so the finished piece comes out smaller." }
      ], why: "Seam allowance is added on both edges. 20 plus 2 is 22 cm." } },
  recall: { q: "What is the seam allowance?", options: ["Extra fabric for stitching", "A type of fabric", "The price of cloth"], answer: 0, why: "It is the strip stitched inside the seam." },
  skill: "numbers", pro: "Pattern cutters work in centimetres, and a small error in a pattern is repeated in every garment made from it."
},
{
  id: "m3", course: "Pattern Cutting", title: "Test it in cheap cloth",
  hook: "Cutting the real silk is scary. So designers sew the whole garment once in cheap cloth first.",
  predict: { q: "Why sew a test garment in cheap cloth first?", options: ["To find problems before cutting the real fabric", "Because cheap cloth looks better"], answer: 0,
    reveal: "A test garment, called a toile, shows fit problems early. Fixing it costs a little cloth, not the real fabric." },
  ideas: [
    { t: "A toile is a practice version", d: "It is made in cheap plain cloth, with the same pattern, to check the fit and the shape." },
    { t: "Mark the changes", d: "On the toile you mark what is too tight or too long. Then you fix the paper pattern, not just the toile." },
    { t: "Then cut for real", d: "That saves money and stress.", viz: {"kind":"steps","items":["Sew a toile","Mark changes","Fix pattern","Cut for real"]} }
  ],
  play: { type: "order", q: "Put the steps in the right order.",
    items: ["Draw the design", "Cut the pattern pieces", "Sew a test version in cheap cloth", "Fit it and mark the changes", "Cut the real fabric"],
    why: "The test comes after the pattern but before the real fabric. Mistakes are cheap to fix in plain cloth." },
  stretch: { type: "pick", q: "Real twist: the toile's sleeve is 3 cm too long. What is the best next step?",
    options: [
      { t: "Mark the change, correct the paper pattern, then cut the real fabric", ok: true, fb: "Yes. The pattern is the master copy, so it must carry the fix." },
      { t: "Cut the real sleeve and shorten it later", ok: false, fb: "That risks cutting real fabric twice." },
      { t: "Ignore it, 3 cm will not matter", ok: false, fb: "3 cm on a sleeve is easy to notice and feel." }
    ], why: "Fixing the pattern means every future garment comes out right, not just this one." },
  rescue: { hint: "A test costs a little cloth, a mistake in real fabric costs a lot.",
    play: { type: "pick", q: "Why do designers use cheap cloth for a toile?",
      options: [
        { t: "Mistakes cost less", ok: true, fb: "Yes. The real fabric stays unspoiled." },
        { t: "It is always softer", ok: false, fb: "Softness is not the point." },
        { t: "The client wants to keep it", ok: false, fb: "The toile is a working draft." }
      ], why: "A toile is cheap on purpose, so a mistake costs little." } },
  recall: { q: "What do you do before cutting the real fabric?", options: ["Sew a test in cheap cloth", "Throw the pattern away", "Wash the pattern"], answer: 0, why: "The toile catches problems early." },
  skill: "making", pro: "Fashion studios fit toiles on models many times before a collection is made in the real fabric."
},
{
  id: "m4", course: "Drawing for Fashion", title: "The label must tell the truth",
  hook: "A shop wants the tag to say 100% cotton. The fabric you used is half cotton and half polyester.",
  predict: { q: "What should a clothing label say?", options: ["What the fabric really is", "Whatever sells best"], answer: 0,
    reveal: "Labels help people choose, wash and care for clothes. They must be true." },
  ideas: [
    { t: "Labels must be honest", d: "People rely on them for the fibre, the care and the size. A false label misleads buyers." },
    { t: "Waste is a design choice", d: "Offcuts and unsold stock are a cost and a waste. Designers can plan pieces to use less cloth." },
    { t: "Sizes should fit people", d: "Test sizes on real people and publish a clear size chart, so customers know what to expect." }
  ],
  play: { type: "decide", q: "A shop wants a label that does not match the cloth.",
    steps: [
      { q: "The shop wants '100% cotton' on a half cotton, half polyester top. What do you do?", options: [
        { t: "Write the true fibre mix and explain why to the shop", score: 2, fb: "Best. The label stays honest and the shop avoids trouble." },
        { t: "Write '100% cotton' since they asked", score: 0, fb: "Buyers would be misled about what they wear and how to wash it." },
        { t: "Leave the fibre line empty", score: 1, fb: "Less misleading, but buyers still lose key information." } ] },
      { q: "You have a lot of leftover fabric. What is the better plan?", options: [
        { t: "Plan small items like bags and ties from the offcuts", score: 2, fb: "Best. You turn waste into product." },
        { t: "Throw it all away", score: 0, fb: "It wastes cloth and money." },
        { t: "Keep it in a box forever", score: 1, fb: "At least it is not thrown away, but it is also not used." } ] }
    ], why: "Honest labels and less waste make a brand trusted, and they are easy to build into the design process." },
  stretch: { type: "pick", q: "Real twist: customers say your size M fits very differently from batch to batch. What do you do?",
    options: [
      { t: "Check the pattern, test on different people and publish a clear size chart", ok: true, fb: "Yes. A fair size guide helps everyone choose well." },
      { t: "Add 'one size fits all' to the label", ok: false, fb: "No garment fits every body." },
      { t: "Ignore it, customers can return clothes", ok: false, fb: "Returns waste money and time, and trust drops." }
    ], why: "Consistent sizing starts with a consistent pattern and honest measurements." },
  rescue: { hint: "A label helps the buyer choose and wash the garment.",
    play: { type: "pick", q: "Which belongs on a clothing label?",
      options: [
        { t: "Fibre content and care instructions", ok: true, fb: "Yes. This is information the buyer needs." },
        { t: "The designer's favourite song", ok: false, fb: "Not useful to the buyer." },
        { t: "The price the designer paid for the cloth", ok: false, fb: "That is private business information." }
      ], why: "Labels carry facts buyers can use, like fibre content and care." } },
  recall: { q: "What must a clothing label be?", options: ["True", "Long", "Colourful"], answer: 0, why: "Buyers rely on it." },
  skill: "arguing", pro: "Fashion designers work with makers and shops, and honest labels and sizing keep a brand trusted."
}
] };

window.TRY_LEARN["product-design"] = { v: 1, missions: [
{
  id: "m1", course: "Design Thinking", title: "Ask before you sketch",
  hook: "Why do so many gadgets feel awkward in the hand? Often because the designer never watched anyone use them.",
  predict: { q: "What should a designer do before sketching a new product?", options: ["Watch and ask real users", "Guess what people want"], answer: 0,
    reveal: "Watching real people shows problems they do not even mention. Good ideas start from real needs, not guesses." },
  ideas: [
    { t: "Start with people", d: "Watch how people really use things and ask about their problems. Then name the real problem in one sentence." },
    { t: "Many ideas, then one", d: "Brainstorm lots of ideas first, with no judging. Choose the best one afterwards." },
    { t: "Prototype and test", d: "A prototype is a quick, cheap model.", viz: {"kind":"steps","items":["Prototype","Users try it","Learn changes","Build for real"]} }
  ],
  play: { type: "order", q: "Put the design thinking steps in order.",
    items: ["Observe and ask users", "Define the real problem", "Brainstorm many ideas", "Build a quick prototype", "Test it with users"],
    why: "Understanding the problem comes before ideas, and testing comes after the prototype. Then you loop back and improve." },
  stretch: { type: "pick", q: "Real twist: in testing, most users hold your new bottle upside down. What do you do?",
    options: [
      { t: "Learn from it and redesign so the right way up is obvious", ok: true, fb: "Yes. Users show you the problem, so you fix the design." },
      { t: "Tell the users they are holding it wrong", ok: false, fb: "If many people do it, the design is the problem." },
      { t: "Ignore it and keep the design", ok: false, fb: "You would build a product people struggle to use." }
    ], why: "Testing exists to find surprises. When many users make the same mistake, the design should change." },
  rescue: { hint: "What do you do first: sketch or understand the user?",
    play: { type: "pick", q: "What is a prototype?",
      options: [
        { t: "A quick, cheap model to test an idea", ok: true, fb: "Yes. It lets you learn before spending a lot." },
        { t: "The final product in the shop", ok: false, fb: "A prototype comes long before the shop." },
        { t: "A drawing of the company logo", ok: false, fb: "A prototype is for testing the product." }
      ], why: "Prototypes are cheap on purpose, so you can try, fail and improve fast." } },
  recall: { q: "What is the first step in design thinking?", options: ["Observe and ask users", "Build the final product", "Choose the colour"], answer: 0, why: "Understanding users comes first." },
  skill: "people", pro: "Product designers watch people use prototypes and change the design, again and again, before anything is made in large numbers."
},
{
  id: "m2", course: "Materials", title: "Same shape, new material",
  hook: "A bottle made of glass, steel or soft plastic is the same shape but three completely different products.",
  predict: { q: "Which is best for a bottle a child drops often?", options: ["Tough plastic", "Thin glass"], answer: 0,
    reveal: "Tough plastic bounces and does not shatter. Thin glass can break into sharp pieces." },
  ideas: [
    { t: "Properties decide use", d: "Strength, weight, flexibility, heat resistance and safety all help decide which material fits a product." },
    { t: "Trade-offs everywhere", d: "Steel is strong but heavy. Plastic is light but can scratch. No material is best at everything." },
    { t: "Safe for the job", d: "Anything touching food or drink must be a food-safe material. Safety comes before cost and looks." }
  ],
  play: { type: "sort", q: "Sort each material by how it behaves.", bins: ["Flexible", "Rigid"],
    cards: [{ t: "Rubber", bin: 0 }, { t: "Foam", bin: 0 }, { t: "Silicone", bin: 0 }, { t: "Steel", bin: 1 }, { t: "Glass", bin: 1 }, { t: "Hard acrylic", bin: 1 }],
    why: "Rubber, foam and silicone bend and spring back. Steel, glass and hard acrylic hold their shape." },
  stretch: { type: "multi", q: "Real twist: choose the 2 qualities that matter most for a child's drink bottle.",
    options: [
      { t: "Food-safe material", ok: true, fb: "Anything touching a drink must be safe to use." },
      { t: "Does not shatter when dropped", ok: true, fb: "Children drop things. Sharp pieces are a danger." },
      { t: "Looks heavy and expensive", ok: false, fb: "Looks are not a need here, and weight tires small hands." },
      { t: "Cannot be washed", ok: false, fb: "A bottle must be cleaned often." },
      { t: "Gets very hot to touch", ok: false, fb: "That could burn a child." }
    ], why: "For a child's bottle, safety and toughness come first. Style comes after." },
  rescue: { hint: "Think of what the bottle must survive: drops and cleaning.",
    play: { type: "pick", q: "Which material is most likely to shatter into sharp pieces when dropped?",
      options: [
        { t: "Thin glass", ok: true, fb: "Yes. Glass is rigid and brittle." },
        { t: "Rubber", ok: false, fb: "Rubber bends and bounces." },
        { t: "Silicone", ok: false, fb: "Silicone is flexible and does not shatter." }
      ], why: "Brittle materials like thin glass break. Flexible ones absorb a knock." } },
  recall: { q: "Which material property matters most for a child's bottle?", options: ["Safe and tough", "Heavy", "Shiny"], answer: 0, why: "Safe, tough materials suit children." },
  skill: "making", pro: "Product designers test samples of materials for strength and safety before they choose one."
},
{
  id: "m3", course: "Drawing and Making", title: "A handle that fits a hand",
  hook: "Hold a thin pencil for an hour, then a chunky one. Your hand will vote for one of them.",
  predict: { q: "What makes a handle comfortable?", options: ["A shape and size that fits the hand", "A thin, sharp edge"], answer: 0,
    reveal: "Comfort comes from fitting the hand: rounded, a good thickness and no pinch points." },
  ideas: [
    { t: "Ergonomics means fit for people", d: "It is the study of how to shape things so they suit the human body and work well and safely." },
    { t: "Round and sized to the hand", d: "Handles are rounded so they spread the pressure, and sized so fingers can wrap comfortably." },
    { t: "Test, then measure", d: "Let testers rate the design and look at the average score. Numbers show whether a change helped." }
  ],
  play: { type: "scene", q: "A tool handle gives people hand cramps. Tap the best fix.",
    spots: [
      { label: "Rounded, hand-sized handle", ok: true, fb: "Yes. It spreads the pressure and lets fingers wrap comfortably." },
      { label: "Thin handle, sharp ridges", ok: false, fb: "Thin and sharp concentrates the pressure and hurts more." },
      { label: "Make the tool heavier", ok: false, fb: "More weight tires the hand faster." },
      { label: "Make the handle shorter", ok: false, fb: "A shorter handle gives less room for the hand." }
    ], why: "Comfort comes from spreading pressure and fitting the hand. Rounded and well sized is the way." },
  stretch: { type: "calc", q: "Real twist: five testers rate the new handle out of 5: 4, 3, 5, 4 and 4. What is the average score?",
    given: [{ k: "Scores", v: "4, 3, 5, 4, 4" }, { k: "Testers", v: "5" }], answer: 4, tol: 0.01, unit: "out of 5",
    steps: ["Add the scores: 4 + 3 + 5 + 4 + 4 = 20", "Divide by the number of testers: 20 divided by 5", "The average is 4"],
    why: "The average of 20 over 5 testers is 4. Averages help compare two designs fairly." },
  rescue: { hint: "Ergonomics asks: does it fit the person?",
    play: { type: "pick", q: "Which handle shape spreads pressure best?",
      options: [
        { t: "Rounded and wide enough to grip", ok: true, fb: "Yes. Pressure is spread over a larger area." },
        { t: "Thin with a sharp edge", ok: false, fb: "A thin edge digs into the skin." },
        { t: "Square corners that press in", ok: false, fb: "Corners press into the palm." }
      ], why: "Spreading force over a larger rounded area is less painful." } },
  recall: { q: "What is ergonomics about?", options: ["Making things fit people", "Making things cheaper", "Making things heavier"], answer: 0, why: "Ergonomics fits design to the body." },
  skill: "systems", pro: "Product designers test grips, buttons and handles with many different hands before choosing a shape."
},
{
  id: "m4", course: "Design Thinking", title: "The risky little parts",
  hook: "Your client wants the toy cheaper and ready sooner. A tester says a small part came off in her hand.",
  predict: { q: "Which matters more for a toddler's toy?", options: ["Safety", "A lower price"], answer: 0,
    reveal: "Safety comes first. A toy can be cheap and safe, but a cheap toy that is unsafe is never worth it." },
  ideas: [
    { t: "Safety first", d: "Small parts that can come off are a choking risk for young children. Designers avoid them or make parts larger." },
    { t: "Listen to bad news", d: "A tester who finds a problem is helping you.", viz: {"kind":"steps","items":["Problem found","Fix it","Reaches children"]} },
    { t: "Be honest in claims", d: "Only claim what is true, for example a real percentage of recycled material, not a vague promise." }
  ],
  play: { type: "decide", q: "A toy for toddlers has small parts that can come loose.",
    steps: [
      { q: "The toy has small parts that can come off. The client wants to keep them to save money. What do you say?", options: [
        { t: "Explain the choking risk and redesign with larger, fixed parts", score: 2, fb: "Best. You protect children and still offer a solution." },
        { t: "Add a warning label and keep the parts", score: 1, fb: "A label helps, but the risk is still in the toy." },
        { t: "Go with the client's wish", score: 0, fb: "Children are the ones at risk." } ] },
      { q: "The launch date is close. Testing found the lid pinches fingers. What now?", options: [
        { t: "Fix the lid first, even if that moves the launch date", score: 2, fb: "Best. A pinched finger is a real harm." },
        { t: "Launch and fix it in the next version", score: 0, fb: "Children would be hurt in the meantime." },
        { t: "Add a small note to the box and launch", score: 1, fb: "A note is not a fix." } ] }
    ], why: "Safe design takes priority over price and dates. A trusted product is one that is safe first." },
  stretch: { type: "pick", q: "Real twist: marketing wants 'eco friendly' on the box, but only the box is recycled. What do you suggest?",
    options: [
      { t: "State the true fact, like 'Box made from recycled card'", ok: true, fb: "Yes. A specific true claim is honest and believable." },
      { t: "Use 'eco friendly' anyway", ok: false, fb: "It suggests more than is true." },
      { t: "Remove all mention of materials", ok: false, fb: "The true part is worth sharing." }
    ], why: "Honest claims name exactly what is true. Vague claims can mislead buyers." },
  rescue: { hint: "Which choice protects the child?",
    play: { type: "pick", q: "Which is safer for a toddler's toy?",
      options: [
        { t: "Large parts that cannot come off", ok: true, fb: "Yes. They cannot be swallowed or pulled off easily." },
        { t: "Tiny parts held by a little glue", ok: false, fb: "They can detach and be swallowed." },
        { t: "Loose beads inside a thin cover", ok: false, fb: "The cover can tear and release the beads." }
      ], why: "Large, firmly fixed parts reduce the choking risk." } },
  recall: { q: "What comes first for a toddler's toy?", options: ["Safety", "Speed", "Lower cost"], answer: 0, why: "Safety is the first rule." },
  skill: "arguing", pro: "Product designers work with safety testers and follow safety rules for products that children use."
}
] };

window.TRY_LEARN["urban-planning"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Planning", title: "How far is walkable?",
  hook: "Why do people drive 5 minutes to buy milk? Because the shop is just too far to walk.",
  predict: { q: "About how long does it take to walk 400 m at a normal pace?", options: ["About 5 minutes", "About 20 minutes"], answer: 0,
    reveal: "A typical walking pace is about 5 km an hour, so 400 m takes just under 5 minutes. That is why planners talk about a five-minute walk." },
  ideas: [
    { t: "Distance becomes time", d: "A typical walking pace is about 5 km an hour.", viz: {"kind":"bars","items":[{"t":"400 m","v":5},{"t":"1 km","v":12}],"unit":"min","hi":1} },
    { t: "Close things get used", d: "When shops, schools and bus stops are a short walk from homes, more people walk and fewer need a car." },
    { t: "Mix uses together", d: "A neighbourhood with homes, shops and services close together is lively through the day and easier to live in." }
  ],
  play: { type: "estimate", q: "At a normal walking pace of 5 km an hour, how many minutes does 1 km take? Slide to your answer.",
    min: 0, max: 40, step: 1, unit: "minutes", start: 30, answer: [11, 13],
    why: "5 km an hour means 1 km takes 60 divided by 5, which is 12 minutes." },
  stretch: { type: "calc", q: "Real twist: a school is 600 m from home. At 5 km an hour, how many minutes is the walk?",
    given: [{ k: "Distance", v: "600 m" }, { k: "Speed", v: "5 km an hour" }], answer: 7.2, tol: 0.3, unit: "minutes",
    steps: ["600 m is 0.6 km", "Time = distance divided by speed = 0.6 divided by 5 = 0.12 hours", "0.12 hours times 60 is 7.2 minutes"],
    why: "Time is distance over speed. 0.6 divided by 5 is 0.12 hours, which is 7.2 minutes." },
  rescue: { hint: "5 km an hour means 12 minutes for each kilometre.",
    play: { type: "pick", q: "Which trip is most likely to be walked by many people?",
      options: [
        { t: "A shop 300 m away", ok: true, fb: "Yes. About 4 minutes is an easy walk." },
        { t: "A shop 5 km away", ok: false, fb: "That is about an hour on foot." },
        { t: "A shop 3 km away", ok: false, fb: "That is about 36 minutes, too far for a daily trip." }
      ], why: "People walk when it is short. About 5 minutes is the planner's rule of thumb." } },
  recall: { q: "About how many minutes does it take to walk 1 km?", options: ["About 12", "About 2", "About 40"], answer: 0, why: "At 5 km an hour, 1 km takes 12 minutes." },
  skill: "numbers", pro: "Planners draw circles on maps for five and ten minute walks to see which homes lack shops or a bus stop."
},
{
  id: "m2", course: "Introduction to Planning", title: "Land has jobs",
  hook: "A city is a puzzle of land. Each piece has a job: homes, shops, parks. Get the mix wrong and daily life gets harder.",
  predict: { q: "What happens if a neighbourhood has homes but no shops or parks?", options: ["People must travel far for everything", "Everything is closer"], answer: 0,
    reveal: "Without nearby shops and green space, people travel more and the area feels empty. Mixing land uses fixes that." },
  ideas: [
    { t: "Land use means the job of a plot", d: "Plots are used for homes, shops and services, offices, factories, parks and roads. Planners choose where each goes." },
    { t: "Density is people per area", d: "Density = number of people (or homes) divided by area. More density near services means more people can walk to them." },
    { t: "Balance the mix", d: "Too many of one use makes an area quiet at night or crowded at noon. A mix keeps it alive and useful." }
  ],
  play: { type: "sort", q: "Sort each plot into the right kind of land use.", bins: ["Homes", "Shops and services", "Green space"],
    cards: [{ t: "Apartment blocks", bin: 0 }, { t: "Rows of houses", bin: 0 }, { t: "Grocery store", bin: 1 }, { t: "Health clinic", bin: 1 }, { t: "Playground", bin: 2 }, { t: "Park with trees", bin: 2 }],
    why: "Planners group land by use so a neighbourhood has places to live, buy things and rest." },
  stretch: { type: "calc", q: "Real twist: a district has 18,000 people living on 6 square kilometres. What is the density, in people per square kilometre?",
    given: [{ k: "People", v: "18,000" }, { k: "Area", v: "6 km squared" }], answer: 3000, tol: 1, unit: "people per km squared",
    steps: ["Density = people divided by area", "18,000 divided by 6", "= 3,000 people per square kilometre"],
    why: "Divide the number of people by the area. 18,000 divided by 6 is 3,000." },
  rescue: { hint: "Ask what happens on that plot: living, shopping or resting.",
    play: { type: "pick", q: "A park with trees is which land use?",
      options: [
        { t: "Green space", ok: true, fb: "Yes. Parks are places to rest and play." },
        { t: "Homes", ok: false, fb: "Nobody lives in the park." },
        { t: "Shops and services", ok: false, fb: "A park is not for buying things." }
      ], why: "Parks are green space, one of the main land uses." } },
  recall: { q: "How do you work out density?", options: ["People divided by area", "People times area", "Area divided by roads"], answer: 0, why: "Density is a count over an area." },
  skill: "systems", pro: "Planners study density and land use maps to decide where new homes, shops and parks should go."
},
{
  id: "m3", course: "Drawing for Planners", title: "Where does the bus stop go?",
  hook: "A bus stop in the wrong place is just an empty pole. Where would people actually use it?",
  predict: { q: "Where is a bus stop used most?", options: ["Near homes, shops and school", "In an empty field"], answer: 0,
    reveal: "A stop works where people live, learn and shop. A stop in the middle of nowhere has no riders." },
  ideas: [
    { t: "Put stops where people are", d: "Check a map for homes, schools, shops and workplaces. A stop should be a short walk from many of them." },
    { t: "The last 100 metres matters", d: "People also need a safe path to the stop: pavements, lights and a safe crossing." },
    { t: "Read maps in layers", d: "Planners put layers on a map, such as homes, roads and services, to see where needs and gaps are." }
  ],
  play: { type: "scene", q: "Where should the new bus stop go? Tap the best spot.",
    spots: [
      { label: "Near the school and shops", ok: true, fb: "Yes. It serves many people and has pavements and a crossing." },
      { label: "Middle of an empty field", ok: false, fb: "Nobody lives or goes there, so nobody rides." },
      { label: "Behind a high wall", ok: false, fb: "People cannot reach it easily or safely." },
      { label: "On a fast bend with no path", ok: false, fb: "It is unsafe for people waiting or crossing." }
    ], why: "A good stop serves lots of people and has a safe, easy path to reach it." },
  stretch: { type: "pick", q: "Real twist: a map shows homes on the east side of a river, but the only bridge is far south. Where is a stop most useful?",
    options: [
      { t: "On the east side, near the homes, with a link to the bridge", ok: true, fb: "Yes. It serves the people and ties into the route." },
      { t: "On the west side, near empty land", ok: false, fb: "It would be far from the riders." },
      { t: "Next to the bridge only, far from homes", ok: false, fb: "Few people live there, so they would have to walk far." }
    ], why: "Use the map to put the stop where people are, and link it to the route that crosses the barrier." },
  rescue: { hint: "Look for where the people are.",
    play: { type: "pick", q: "Which layer helps you find where people live on a planner's map?",
      options: [
        { t: "A map layer showing homes", ok: true, fb: "Yes. It shows where riders will come from." },
        { t: "A map layer showing only rivers", ok: false, fb: "Rivers do not show where riders live." },
        { t: "A map layer showing only mountains", ok: false, fb: "Mountains do not show where people live." }
      ], why: "To place a stop well, you need a layer showing where people live." } },
  recall: { q: "Where should a bus stop go?", options: ["Where many people live and go", "Anywhere cheap", "Far from homes"], answer: 0, why: "Stops follow people." },
  skill: "planning", pro: "Transport planners use map layers to decide stop positions, routes and how often buses should run."
},
{
  id: "m4", course: "Introduction to Planning", title: "A new road, a worried street",
  hook: "A new road would help traffic across the city. It would also pass right in front of an old neighbourhood.",
  predict: { q: "Who should have a say in a plan that changes a neighbourhood?", options: ["The people who live there", "Only the planners"], answer: 0,
    reveal: "People who live somewhere know it best. Listening early leads to plans that work and are fairer." },
  ideas: [
    { t: "Listen early", d: "Hold meetings, ask questions and share clear maps before the decision, not after." },
    { t: "Look for fairness", d: "Check who gains and who pays the price. Good plans spread benefits and avoid placing burdens on the same groups every time." },
    { t: "Compare options openly", d: "Show different options, with their costs and effects, so people can see why one is chosen." }
  ],
  play: { type: "decide", q: "A new road is planned through an old neighbourhood.",
    steps: [
      { q: "Residents are worried about noise and safety. What is the best first move?", options: [
        { t: "Hold a public meeting, listen, and share the options on a clear map", score: 2, fb: "Best. People can see and shape the plan." },
        { t: "Send a letter after the decision is made", score: 1, fb: "Better than nothing, but too late to change anything." },
        { t: "Say the road is needed, so it is final", score: 0, fb: "Ignoring people weakens trust and the plan." } ] },
      { q: "A check shows most benefits go to one rich area, while the old neighbourhood bears the noise. What next?", options: [
        { t: "Change the plan so that costs and benefits are shared more fairly", score: 2, fb: "Best. Fairness is part of good planning." },
        { t: "Keep the plan, it is cheaper", score: 0, fb: "Cost matters, but so does who pays." },
        { t: "Hide the check from the public", score: 1, fb: "Hiding facts breaks trust. Share them." } ] }
    ], why: "Planning affects real people. Listening, sharing facts and checking fairness make better plans." },
  stretch: { type: "pick", q: "Real twist: older residents say they cannot cross a busy road before the light changes. What do you do?",
    options: [
      { t: "Add a safe crossing with a longer crossing time", ok: true, fb: "Yes. A simple fix helps people who were left out." },
      { t: "Ask them to cross faster", ok: false, fb: "The street should fit people, not the other way round." },
      { t: "Remove the pavement", ok: false, fb: "That makes walking less safe." }
    ], why: "A street should work for slow walkers too. Small design changes include everyone." },
  rescue: { hint: "Who knows the neighbourhood best?",
    play: { type: "pick", q: "Why ask residents before changing a street?",
      options: [
        { t: "They know problems planners may miss", ok: true, fb: "Yes. They live there every day." },
        { t: "It makes the meeting longer", ok: false, fb: "That is not a good reason." },
        { t: "Planners are not sure how maps work", ok: false, fb: "That is not the reason." }
      ], why: "Local knowledge improves the plan and builds trust." } },
  recall: { q: "When should you listen to the people affected by a plan?", options: ["Early, before the decision", "After it is built", "Never"], answer: 0, why: "Early listening can still change the plan." },
  skill: "people", pro: "Planners run public meetings, share options and adjust plans before the council decides."
}
] };

window.TRY_LEARN["landscape-architecture"] = { v: 1, missions: [
{
  id: "m1", course: "Plants for Landscapes", title: "Right plant, right place",
  hook: "The same tree thrives in one schoolyard and dies in the next. What decides who survives?",
  predict: { q: "A fern is planted in hot, full sun with no extra water. What most likely happens?", options: ["It dries out and struggles", "It grows best of all"], answer: 0,
    reveal: "Ferns evolved in shade and moisture. Full sun with little water makes them wilt and burn." },
  ideas: [
    { t: "Plants have needs", d: "Every plant needs light, water and the right soil. Different plants need different amounts of each." },
    { t: "Match plant to place", d: "Look at the site first: sun or shade, wet or dry, soil type. Then pick plants that already suit those conditions." },
    { t: "Local plants cope better", d: "Plants that grow naturally in the area already handle its weather, so they need less water and care." }
  ],
  play: { type: "sort", q: "Sort each plant by the light it prefers.", bins: ["Full sun", "Shade"],
    cards: [{ t: "Sunflower", bin: 0 }, { t: "Cactus", bin: 0 }, { t: "Lavender", bin: 0 }, { t: "Fern", bin: 1 }, { t: "Hosta", bin: 1 }, { t: "Moss", bin: 1 }],
    why: "Sunflowers, cactus and lavender love bright sun. Ferns, hostas and moss prefer shade and moisture." },
  stretch: { type: "pick", q: "Real twist: a courtyard is shaded by tall walls all day and the soil stays damp. Which plant fits best?",
    options: [
      { t: "A fern", ok: true, fb: "Yes. It likes shade and damp soil." },
      { t: "A cactus", ok: false, fb: "A cactus needs sun and dry soil, and would rot in damp ground." },
      { t: "A sunflower", ok: false, fb: "A sunflower needs bright sun to grow." }
    ], why: "Read the site first: shade and damp soil suit ferns, and do not suit sun lovers." },
  rescue: { hint: "Ask: does the plant like sun or shade?",
    play: { type: "pick", q: "Which plant likes full sun?",
      options: [
        { t: "Sunflower", ok: true, fb: "Yes. It follows the sun." },
        { t: "Fern", ok: false, fb: "Ferns like shade." },
        { t: "Moss", ok: false, fb: "Moss likes shade and damp." }
      ], why: "Sunflowers are a classic sun lover." } },
  recall: { q: "What should you check before choosing plants?", options: ["Sun, water and soil on the site", "Their price only", "Their name"], answer: 0, why: "Site conditions decide which plants can live there." },
  skill: "noticing", pro: "Landscape architects study sun, soil and water on a site before choosing any plant."
},
{
  id: "m2", course: "Landscape Design Studio", title: "How much do we need?",
  hook: "Order too few plants and the bed looks empty. Order too many and the budget is gone. Maths saves the day.",
  predict: { q: "A garden bed is 6 m long and 4 m wide. What is its area?", options: ["24 square metres", "10 square metres"], answer: 0,
    viz: {"kind":"bars","items":[{"t":"6 times 4","v":24},{"t":"6 plus 4","v":10}],"unit":"sq m","hi":0}, reveal: "Area is length times width, not the sides added." },
  ideas: [
    { t: "Area = length times width", d: "For a rectangle, multiply its two sides. The answer is in square metres." },
    { t: "Spacing sets the count", d: "Plants need room to grow.", viz: {"kind":"steps","items":["Find the area","Divide by space","Plants to buy"]} },
    { t: "Volume = area times depth", d: "For soil or mulch, multiply the area by the depth, with the depth in metres." }
  ],
  play: { type: "calc", q: "A bed is 6 m long and 4 m wide. Each plant needs 0.5 square metres. How many plants fit?",
    given: [{ k: "Bed size", v: "6 m by 4 m" }, { k: "Space per plant", v: "0.5 square metres" }], answer: 48, tol: 0.5, unit: "plants",
    steps: ["Area = 6 times 4 = 24 square metres", "Plants = area divided by space per plant", "24 divided by 0.5 is 48 plants"],
    why: "24 square metres with 0.5 each gives 48 plants. Dividing by 0.5 doubles the number." },
  stretch: { type: "calc", q: "Real twist: mulch 5 cm deep covers a 20 square metre bed. How many cubic metres of mulch do you need?",
    given: [{ k: "Area", v: "20 square metres" }, { k: "Depth", v: "5 cm" }], answer: 1, tol: 0.02, unit: "cubic metres",
    steps: ["Change 5 cm to metres: 0.05 m", "Volume = area times depth = 20 times 0.05", "= 1 cubic metre"],
    why: "Always change the depth to metres first. 20 times 0.05 is 1 cubic metre." },
  rescue: { hint: "Multiply the two sides for the area.",
    play: { type: "pick", q: "A path is 10 m long and 2 m wide. What is its area?",
      options: [
        { t: "20 square metres", ok: true, fb: "Yes. 10 times 2 is 20." },
        { t: "12 square metres", ok: false, fb: "That adds the sides instead of multiplying." },
        { t: "24 square metres", ok: false, fb: "That counts the perimeter, not the area." }
      ], why: "Area of a rectangle is length times width." } },
  recall: { q: "How do you find the area of a rectangle?", options: ["Length times width", "Length plus width", "Width divided by length"], answer: 0, why: "Multiply the two sides." },
  skill: "numbers", pro: "Landscape architects work out areas and volumes to order the right amount of turf, soil and plants."
},
{
  id: "m3", course: "Landscape Design Studio", title: "Where does the rain go?",
  hook: "Every storm, a puddle forms at the classroom door. The fix is not a bigger mop.",
  predict: { q: "Where does rain go on a hard paved yard?", options: ["It runs off and pools", "It soaks in everywhere"], answer: 0,
    reveal: "Hard paving does not let water soak in, so it runs along the surface and gathers in low spots." },
  ideas: [
    { t: "Water flows downhill", d: "Surfaces slope so that water moves away from buildings and towards a safe place." },
    { t: "Soil and plants soak it up", d: "Planted areas let water soak in and slow it down. This cuts floods and waters the plants." },
    { t: "A rain garden is a planted dip", d: "It is a shallow planted hollow.", viz: {"kind":"steps","items":["Rain runs off","Dip collects it","Soaks slowly in"]} }
  ],
  play: { type: "scene", q: "Rain pools at the classroom door in every storm. Tap the best fix.",
    spots: [
      { label: "Slope paving to rain garden", ok: true, fb: "Yes. Water flows away from the door and soaks in." },
      { label: "Pave the whole yard flat", ok: false, fb: "More hard flat paving means water pools more." },
      { label: "Plant a big tree at the door", ok: false, fb: "Roots can harm walls, and it does not move the water." },
      { label: "Leave it, it will dry up", ok: false, fb: "The puddle comes back every storm." }
    ], why: "A good fix guides water away from the building and lets it soak into planted soil." },
  stretch: { type: "order", q: "Real twist: put the journey of the rain in the right order.",
    items: ["Rain falls on the paving", "Water runs along the slope", "Water collects in the planted dip", "Water soaks into the soil", "Plants use the water"],
    why: "A rain garden works by slowing the water at each step. By the end, it feeds the plants instead of flooding the door." },
  rescue: { hint: "The water needs somewhere to go that is not the door.",
    play: { type: "pick", q: "Which surface lets rain soak in most easily?",
      options: [
        { t: "Planted soil", ok: true, fb: "Yes. Soil and roots take in water." },
        { t: "Smooth concrete", ok: false, fb: "Water runs across it." },
        { t: "A sheet of metal", ok: false, fb: "Water cannot pass through it." }
      ], why: "Soil takes water in. Hard surfaces make it run off." } },
  recall: { q: "What is a rain garden?", options: ["A planted dip that soaks up runoff", "A fountain", "A roof"], answer: 0, why: "It collects and absorbs runoff." },
  skill: "systems", pro: "Landscape architects shape slopes and plant beds so storm water is slowed, cleaned and soaked in, not just drained away."
},
{
  id: "m4", course: "Landscape Design Studio", title: "The old tree and the car park",
  hook: "The school wants more parking. The plan cuts down the big old tree where children eat lunch.",
  predict: { q: "What can an old tree give a schoolyard?", options: ["Shade and a habitat for wildlife", "Nothing useful"], answer: 0,
    reveal: "Large trees cool the ground, give shade and shelter birds and insects. They take decades to replace." },
  ideas: [
    { t: "Trees are slow to replace", d: "A young tree needs many years to give the same shade, so old trees have special value." },
    { t: "Local plants help nature", d: "Local plants suit the climate and feed local wildlife. Some imported plants spread and crowd them out." },
    { t: "Safety around water", d: "Play areas near water need shallow edges and clear barriers so small children are safe." }
  ],
  play: { type: "decide", q: "A tree and a car park compete for the same space.",
    steps: [
      { q: "The plan removes the old tree for car spaces. What do you do?", options: [
        { t: "Check if the car park can be moved or redrawn around the tree, and explain its value", score: 2, fb: "Best. You test alternatives before losing something that cannot be replaced soon." },
        { t: "Cut it and plant a small tree elsewhere", score: 1, fb: "It helps a little, but the shade will take years to return." },
        { t: "Cut it without asking anyone", score: 0, fb: "The users of the yard deserve a say." } ] },
      { q: "A nursery offers a pretty plant known to spread and crowd out local wild plants. What do you choose?", options: [
        { t: "Local plants that suit the site", score: 2, fb: "Best. They need less care and help wildlife." },
        { t: "Plant it and promise to trim it", score: 1, fb: "Spreading plants are hard to control." },
        { t: "Plant it, it looks great", score: 0, fb: "Looks do not justify harm to local plants." } ] }
    ], why: "Good landscape design weighs lasting value, local nature and the people who use the space." },
  stretch: { type: "pick", q: "Real twist: the park design includes a pond next to a toddler play area. What is the safest approach?",
    options: [
      { t: "Add shallow edges and a barrier of dense planting or a fence", ok: true, fb: "Yes. It makes the pond safe without hiding it." },
      { t: "Leave it open, parents will watch", ok: false, fb: "Small children can reach water quickly." },
      { t: "Make it deep to look dramatic", ok: false, fb: "Deep edges raise the danger." }
    ], why: "Safe design reduces danger by shape and barriers, not only by asking people to be careful." },
  rescue: { hint: "Think about what is hard to replace once it is gone.",
    play: { type: "pick", q: "Why do planners try to keep a healthy old tree?",
      options: [
        { t: "It gives shade and habitat that take decades to replace", ok: true, fb: "Yes. Time is the hard part." },
        { t: "Trees are cheap to move", ok: false, fb: "Old trees are very hard to move." },
        { t: "Trees make cars quieter", ok: false, fb: "That is not the main reason." }
      ], why: "Old trees hold years of growth that cannot be rushed." } },
  recall: { q: "Why are old trees valuable?", options: ["They take decades to replace", "They are cheap", "They block views"], answer: 0, why: "Time cannot be bought." },
  skill: "arguing", pro: "Landscape architects balance parking, play and nature, and often redraw a plan to keep a valuable tree."
}
] };

window.TRY_LEARN["ux-design"] = { v: 1, missions: [
{
  id: "m1", course: "Design Basics for Interaction", title: "Where would you tap?",
  hook: "You open a new app and freeze. Which button do you press? If you hesitate, the designer made a mistake.",
  predict: { q: "Do most people read every word on a screen?", options: ["No, they scan", "Yes, every word"], answer: 0,
    reveal: "People scan for the thing they need. Screens that need careful reading make people give up." },
  ideas: [
    { t: "People scan, not read", d: "Eyes jump to big, bold and familiar things. Put the most important thing where eyes land first." },
    { t: "One main action per screen", d: "Make one button the clear main choice. Keep risky buttons like Delete apart and clearly marked." },
    { t: "Say it in clear words", d: "Buttons should say what happens, like Send homework. Vague labels such as Go or OK make people guess." }
  ],
  play: { type: "spot", q: "This homework screen confuses students. Tap the 2 problems.",
    lines: [
      { t: "The main button says 'Send homework' in a bold colour", bad: false, fb: "Clear label and clear main action. This works." },
      { t: "Two different buttons are both labelled 'Go'", bad: true, fb: "People cannot tell which does what, so they guess." },
      { t: "The page title says where you are", bad: false, fb: "Titles help people feel oriented. This works." },
      { t: "Delete sits right next to Save and looks identical", bad: true, fb: "It invites a costly slip. Separate and mark the dangerous one." },
      { t: "An error says what went wrong and how to fix it", bad: false, fb: "Helpful messages calm people down. This works." }
    ], why: "Clear labels and safe button placement are basic UX. Confusing labels and risky buttons cause most early mistakes." },
  stretch: { type: "pick", q: "Real twist: students keep tapping 'Back' because they cannot find the Submit button at the bottom of a long page. What is the best fix?",
    options: [
      { t: "Show a clear Submit button where the task ends, in a strong colour", ok: true, fb: "Yes. The main action should be easy to find when it is needed." },
      { t: "Add a long text explaining where Submit is", ok: false, fb: "People will not read it. Fix the design, not the instructions." },
      { t: "Make every button the same colour", ok: false, fb: "It would be harder to tell which is the main one." }
    ], why: "If people cannot find the main action, move or highlight it. Telling them in more words rarely works." },
  rescue: { hint: "Which button label tells you what will happen?",
    play: { type: "pick", q: "Which button label is clearest?",
      options: [
        { t: "Send homework", ok: true, fb: "Yes. It says what happens." },
        { t: "Go", ok: false, fb: "Go where? Vague labels make people guess." },
        { t: "OK", ok: false, fb: "OK to what? It does not say." }
      ], why: "A verb plus a noun tells the person what happens when they tap." } },
  recall: { q: "How do most people use a screen?", options: ["They scan it", "They read every word", "They memorise it"], answer: 0, why: "People scan for what they need." },
  skill: "noticing", pro: "UX designers watch where people hesitate on a screen and fix the labels and layout that caused it."
},
{
  id: "m2", course: "Sketching for Design", title: "Sketch first, code later",
  hook: "A week of coding, or ten minutes with a pen? Smart designers try the pen first.", viz: {"kind":"steps","items":["Sketch","Wireframe","Prototype"]},
  predict: { q: "When is it cheaper to change a design?", options: ["While it is still a paper sketch", "After it is fully built"], answer: 0,
    reveal: "Changing a sketch takes minutes. Changing a finished product can take days or weeks." },
  ideas: [
    { t: "Cheap models first", d: "Sketches and simple layouts let you try many ideas quickly, before anyone writes code." },
    { t: "Wireframes show structure", d: "A wireframe is a plain drawing of a screen that shows where things go, without colours or styling." },
    { t: "Prototypes let people try", d: "A prototype is a clickable model. People tap through it and show you what works and what confuses them." }
  ],
  play: { type: "match", q: "Match each design step to what it is.",
    pairs: [["Sketch", "A quick, cheap drawing of an idea"], ["Wireframe", "A plain layout of a screen"], ["Prototype", "A clickable model people can try"], ["User test", "Watching real people use it"]],
    why: "Each step is more detailed than the last, but still cheaper than building the real thing." },
  stretch: { type: "fill", q: "Real twist: complete the sentence.", text: "A change on a paper ___ takes minutes, but after ___ it can take weeks.",
    blanks: [{ answer: "sketch", options: ["sketch", "bill", "poster"] }, { answer: "coding", options: ["coding", "lunch", "drawing"] }],
    why: "Early mistakes are cheap to fix. The later you find them, the more they cost." },
  rescue: { hint: "Which one can be made in a few minutes with a pen?",
    play: { type: "pick", q: "Which is the quickest and cheapest way to try a new screen idea?",
      options: [
        { t: "A paper sketch", ok: true, fb: "Yes. It costs almost nothing." },
        { t: "A fully coded app", ok: false, fb: "That takes much more time." },
        { t: "A printed poster of the app", ok: false, fb: "That is expensive for an idea you may change." }
      ], why: "Paper sketches are the fastest way to try an idea." } },
  recall: { q: "What is a wireframe?", options: ["A plain layout of a screen", "A type of cable", "A finished app"], answer: 0, why: "Wireframes show structure only." },
  skill: "making", pro: "UX designers sketch many versions on paper before choosing one to build."
},
{
  id: "m3", course: "Psychology Basics for Design", title: "Did it work? Count it",
  hook: "You think the new button is easier to find. Do ten strangers agree? Numbers settle arguments.", viz: {"kind":"bars","items":[{"t":"Tested","v":10},{"t":"Failed","v":3}],"unit":"testers","hi":1},
  predict: { q: "If 3 of 10 testers fail the same step, what does that suggest?", options: ["The step is probably confusing", "The testers did not try hard"], answer: 0,
    reveal: "When several people stumble in the same place, the design is usually the cause, not the people." },
  ideas: [
    { t: "Watch, do not help", d: "In a usability test you let people try the task alone and watch where they get stuck." },
    { t: "Success rate is a percentage", d: "Success rate is a percentage.", viz: {"kind":"steps","items":["Count finishers","Divide by all","Times 100"]} },
    { t: "Fix the common problem first", d: "If many people fail at the same step, fix that first. One odd failure matters less." }
  ],
  play: { type: "calc", q: "10 testers try to find the Homework button. 7 find it without help. What is the success rate, in percent?",
    given: [{ k: "Testers", v: "10" }, { k: "Found it alone", v: "7" }], answer: 70, tol: 0.5, unit: "%",
    steps: ["Success rate = successes divided by testers", "7 divided by 10 = 0.7", "0.7 times 100 = 70%"],
    why: "7 out of 10 is 70%. Percentages let you compare tests with different numbers of testers." },
  stretch: { type: "calc", q: "Real twist: the old design had 12 of 30 testers succeed. The new design had 21 of 30. By how many percentage points did success rise?",
    given: [{ k: "Old design", v: "12 of 30" }, { k: "New design", v: "21 of 30" }], answer: 30, tol: 0.5, unit: "points",
    steps: ["Old rate: 12 divided by 30 = 40%", "New rate: 21 divided by 30 = 70%", "70 minus 40 = 30 percentage points"],
    why: "Work out both rates, then subtract. 70 minus 40 is a rise of 30 percentage points." },
  rescue: { hint: "Divide the successes by the number of testers, then multiply by 100.",
    play: { type: "pick", q: "5 of 10 testers finish the task. What is the success rate?",
      options: [
        { t: "50%", ok: true, fb: "Yes. 5 over 10 is half." },
        { t: "5%", ok: false, fb: "You forgot to scale to 100." },
        { t: "10%", ok: false, fb: "That uses the total as the rate." }
      ], why: "5 divided by 10 is 0.5, which is 50%." } },
  recall: { q: "How do you work out a success rate?", options: ["Successes divided by testers, times 100", "Testers minus successes", "Time times 100"], answer: 0, why: "It is a share of all testers." },
  skill: "numbers", pro: "UX teams measure success rate and time to finish a task before and after every redesign."
},
{
  id: "m4", course: "Psychology Basics for Design", title: "The hidden cancel button",
  hook: "Your boss wants the Cancel button in tiny grey text, so fewer people leave. Is that clever design?",
  predict: { q: "Is it fair to hide a Cancel button so people cannot find it?", options: ["No, it tricks people", "Yes, it is just design"], answer: 0,
    reveal: "Hiding choices to trick people is unfair. Good UX makes the honest choice easy to find." },
  ideas: [
    { t: "Do not trick people", d: "Designs that push people into choices they did not mean to make are called dark patterns. Avoid them." },
    { t: "Collect only what you need", d: "Ask for the least personal information that the feature really needs, and say why you need it." },
    { t: "Real information only", d: "A fake countdown or a made-up 'only 3 left' pressures people. Show true information." }
  ],
  play: { type: "decide", q: "A company wants to keep more users, using a clever design.",
    steps: [
      { q: "Your boss wants Cancel in tiny grey text. What do you say?", options: [
        { t: "Say it tricks people, and suggest a clear Cancel plus a real reason to stay", score: 2, fb: "Best. You protect users and offer a better way to keep them." },
        { t: "Make it slightly bigger and leave it grey", score: 1, fb: "Better, but it still hides the choice." },
        { t: "Do it, bosses decide", score: 0, fb: "You would be building a trap for your own users." } ] },
      { q: "The sign-up form asks for a phone number that the feature does not need. What do you do?", options: [
        { t: "Remove the field, or make it optional and explain why", score: 2, fb: "Best. You respect privacy by collecting less." },
        { t: "Keep it, more data might be useful later", score: 0, fb: "Collecting data you do not need is a privacy risk." },
        { t: "Keep it and hide the reason", score: 1, fb: "Hiding the reason is not fair to users." } ] }
    ], why: "Trust is a design goal. Clear choices and less data collected make products people stay with by choice." },
  stretch: { type: "pick", q: "Real twist: a shop page says 'Only 3 left!' but the number never changes. What should you do?",
    options: [
      { t: "Show real stock numbers, or remove the message", ok: true, fb: "Yes. Pressure built on false information is dishonest." },
      { t: "Keep it, it makes people buy faster", ok: false, fb: "Fake pressure tricks people." },
      { t: "Make it flash in red", ok: false, fb: "That makes the false message more pushy." }
    ], why: "Honest information helps people decide. Fake urgency takes away their fair choice." },
  rescue: { hint: "Which choice is fair to the user?",
    play: { type: "pick", q: "Which Cancel button is fair to users?",
      options: [
        { t: "Clearly visible and easy to read", ok: true, fb: "Yes. People can find it and decide." },
        { t: "Tiny and grey on a grey background", ok: false, fb: "People will miss it on purpose." },
        { t: "Hidden three screens deep", ok: false, fb: "Hard to find means a trap." }
      ], why: "A fair design lets people do what they came to do." } },
  recall: { q: "What is a dark pattern?", options: ["A design that tricks people", "A night mode", "A black logo"], answer: 0, why: "It pushes people to choices they did not mean to make." },
  skill: "arguing", pro: "UX designers raise concerns about tricks and extra data in design reviews, and propose honest alternatives."
}
] };

window.TRY_LEARN["textile-design"] = { v: 1, missions: [
{
  id: "m1", course: "Fibres", title: "Where does cloth begin?",
  hook: "Your jumper is wool and your rain jacket is nylon. Same job, different start. Where does each one come from?",
  predict: { q: "Where does wool come from?", options: ["Sheep and other animals", "Oil and chemicals"], answer: 0,
    reveal: "Wool is a natural fibre from animals like sheep. Fibres like nylon are made in factories." },
  ideas: [
    { t: "Natural fibres", d: "They come from plants or animals: cotton from a plant, wool from sheep, silk from silkworms." },
    { t: "Man-made fibres", d: "They are made in factories, like polyester, nylon and acrylic. They are often strong and dry quickly." },
    { t: "Blends mix the good parts", d: "Mixing fibres, like cotton with polyester, can add strength or easier care to the cloth." }
  ],
  play: { type: "sort", q: "Sort each fibre by where it comes from.", bins: ["Natural", "Man-made"],
    cards: [{ t: "Cotton", bin: 0 }, { t: "Wool", bin: 0 }, { t: "Silk", bin: 0 }, { t: "Polyester", bin: 1 }, { t: "Nylon", bin: 1 }, { t: "Acrylic", bin: 1 }],
    why: "Cotton, wool and silk come from plants and animals. Polyester, nylon and acrylic are made in factories." },
  stretch: { type: "pick", q: "Real twist: you design a rain jacket. Which fibre helps it dry fast after a shower?",
    options: [
      { t: "Nylon or polyester", ok: true, fb: "Yes. They take in very little water, so they dry fast." },
      { t: "Cotton", ok: false, fb: "Cotton soaks up water and stays wet for a long time." },
      { t: "It does not matter", ok: false, fb: "The fibre changes how the jacket behaves in rain." }
    ], why: "Man-made fibres like nylon and polyester absorb little water, which suits rain jackets." },
  rescue: { hint: "Natural comes from plants or animals.",
    play: { type: "pick", q: "Which fibre is natural?",
      options: [
        { t: "Cotton", ok: true, fb: "Yes. It grows on a plant." },
        { t: "Nylon", ok: false, fb: "Nylon is made in a factory." },
        { t: "Acrylic", ok: false, fb: "Acrylic is man-made." }
      ], why: "Cotton comes from the cotton plant." } },
  recall: { q: "Which is a natural fibre?", options: ["Wool", "Nylon", "Polyester"], answer: 0, why: "Wool comes from animals." },
  skill: "noticing", pro: "Textile designers choose fibres to match a fabric's job, like warmth, strength or fast drying."
},
{
  id: "m2", course: "Colour for Textiles", title: "Colours that shout, colours that whisper",
  hook: "Same pattern, two colour sets. One whispers and the other shouts. How do designers decide?",
  predict: { q: "Which pair makes the strongest contrast?", options: ["Blue and orange", "Blue and green"], answer: 0,
    reveal: "Blue and orange sit opposite each other on the colour wheel, so they contrast strongly. Blue and green are neighbours and blend." },
  ideas: [
    { t: "Warm and cool", d: "Reds, oranges and yellows feel warm. Blues, greens and teals feel cool. Mixing them sets the mood." },
    { t: "Opposites pop", d: "On the artist's colour wheel, opposites like blue and orange or red and green make each other look brighter." },
    { t: "Neighbours blend", d: "Colours next to each other, like blue and green, feel calm and smooth together." }
  ],
  play: { type: "sort", q: "Sort each colour into warm or cool.", bins: ["Warm", "Cool"],
    cards: [{ t: "Red", bin: 0 }, { t: "Orange", bin: 0 }, { t: "Yellow", bin: 0 }, { t: "Blue", bin: 1 }, { t: "Green", bin: 1 }, { t: "Teal", bin: 1 }],
    why: "Red, orange and yellow feel like fire and sun, so they are warm. Blue, green and teal feel like water and leaves, so they are cool." },
  stretch: { type: "pick", q: "Real twist: you want a bold, energetic pattern for a sports scarf. Which colour pair fits best?",
    options: [
      { t: "Blue with orange", ok: true, fb: "Yes. Opposites on the wheel look lively and strong." },
      { t: "Blue with a slightly different blue", ok: false, fb: "That is calm, not energetic." },
      { t: "Green with a slightly different green", ok: false, fb: "That whispers instead of shouting." }
    ], why: "Strong contrast gives energy. Close neighbours give calm." },
  rescue: { hint: "Opposites on the wheel contrast most.",
    play: { type: "pick", q: "On the artist's colour wheel, which colour is opposite blue?",
      options: [
        { t: "Orange", ok: true, fb: "Yes. Blue and orange are opposites." },
        { t: "Green", ok: false, fb: "Green is next to blue." },
        { t: "Purple", ok: false, fb: "Purple is next to blue, on the other side." }
      ], why: "Orange is opposite blue." } },
  recall: { q: "Which colours feel warm?", options: ["Red, orange, yellow", "Blue, green, teal", "Grey, black, white"], answer: 0, why: "Warm colours are like fire and sun." },
  skill: "making", pro: "Textile designers test several colour sets for the same pattern to match a mood or a season."
},
{
  id: "m3", course: "Drawing for Textiles", title: "A pattern that repeats",
  hook: "A bolt of fabric can be 50 metres long, but the artist drew only one tile of the design. How does that work?",
  predict: { q: "What is a pattern repeat?", options: ["One unit that tiles again and again", "A pattern drawn once"], answer: 0,
    reveal: "A repeat is a unit designed so that when copied side by side, the edges join with no visible gap." },
  ideas: [
    { t: "One tile, many copies", d: "Divide the cloth size by the repeat size to count repeats.", viz: {"kind":"steps","items":["Draw one unit","Copy across","Copy down"]} },
    { t: "Edges must match", d: "A shape that leaves one edge must come back in on the opposite edge, so the joins look seamless." },
    { t: "Repeat size sets the cost", d: "The size of the repeat tells you how much cloth a design needs, including some waste to line up the pattern." }
  ],
  play: { type: "calc", q: "A fabric is 144 cm wide. The pattern repeat is 24 cm wide. How many repeats fit across?",
    given: [{ k: "Fabric width", v: "144 cm" }, { k: "Repeat width", v: "24 cm" }], answer: 6, tol: 0.01, unit: "repeats",
    steps: ["Divide the fabric width by the repeat width", "144 divided by 24", "= 6 repeats"],
    why: "How many times 24 fits into 144? 24 times 6 is 144, so 6 repeats fit exactly." },
  stretch: { type: "calc", q: "Real twist: a curtain is 3.6 m long and the repeat is 45 cm tall. How many repeats fit down its length?",
    given: [{ k: "Length", v: "3.6 m" }, { k: "Repeat height", v: "45 cm" }], answer: 8, tol: 0.01, unit: "repeats",
    steps: ["Change 3.6 m to centimetres: 360 cm", "Divide by the repeat height: 360 divided by 45", "= 8 repeats"],
    why: "Use the same unit first. 360 cm divided by 45 cm is 8." },
  rescue: { hint: "Fabric width divided by repeat width gives the number of repeats.",
    play: { type: "pick", q: "A fabric is 100 cm wide and a repeat is 25 cm wide. How many repeats fit across?",
      options: [
        { t: "4", ok: true, fb: "Yes. 100 divided by 25 is 4." },
        { t: "25", ok: false, fb: "That is the repeat width, not how many." },
        { t: "125", ok: false, fb: "That adds instead of dividing." }
      ], why: "Divide the width of the cloth by the width of one repeat." } },
  recall: { q: "What is a repeat?", options: ["One unit that tiles", "A coloured stripe", "A type of dye"], answer: 0, why: "The unit is copied again and again." },
  skill: "numbers", pro: "Textile designers work out repeat size so the print lines up across the whole roll."
},
{
  id: "m4", course: "Fibres and Colour", title: "Original, safe, honest",
  hook: "A client shows you a famous print and says: make me one just like it. Where is the line between inspired and copied?",
  predict: { q: "Is it fair to copy another designer's print almost exactly?", options: ["No, make your own", "Yes, if the client asks"], answer: 0,
    reveal: "Designers draw inspiration, but an almost exact copy takes credit for another person's work." },
  ideas: [
    { t: "Be inspired, not a copier", d: "Study what you like, then make something new in your own way. Copying closely is unfair to the original artist." },
    { t: "Test the colour", d: "Dye that rubs off on skin or fades quickly lets customers down. Test before you sell." },
    { t: "Care about the water", d: "Dyeing uses a lot of water. Treat or reuse dye water properly and follow the safety rules for chemicals." }
  ],
  play: { type: "decide", q: "A client asks for a close copy of a famous print.",
    steps: [
      { q: "The client wants an almost exact copy of another designer's print. What do you do?", options: [
        { t: "Offer a new design inspired by the style, and credit your inspiration", score: 2, fb: "Best. The client gets a design and the original artist is respected." },
        { t: "Change one colour and call it new", score: 1, fb: "It is still mostly a copy." },
        { t: "Copy it exactly, the client asked", score: 0, fb: "You would be taking another artist's work." } ] },
      { q: "A cheaper dye releases untreated dye water into a stream. What is the better choice?", options: [
        { t: "Choose a lower-impact dye and treat the water properly, even if it costs more", score: 2, fb: "Best. A stream is shared by everyone downstream." },
        { t: "Use the cheaper dye and hope nobody notices", score: 0, fb: "Harm to a stream cannot be hidden for long." },
        { t: "Use it only on small batches", score: 1, fb: "Smaller batches still pollute." } ] }
    ], why: "Original designs and careful dyeing protect artists, customers and the places downstream." },
  stretch: { type: "pick", q: "Real twist: a test shows the dye rubs off onto a white cloth. What do you do?",
    options: [
      { t: "Fix the dye process and retest before selling", ok: true, fb: "Yes. A product must stay safe and keep its colour." },
      { t: "Sell it, most people will not rub it", ok: false, fb: "Customers will find out, and their clothes could be stained." },
      { t: "Give it a nicer name", ok: false, fb: "A name does not fix the dye." }
    ], why: "Colour that rubs off is a real fault. Testing catches it before customers do." },
  rescue: { hint: "Inspired is not the same as copied.",
    play: { type: "pick", q: "Which is the fairest use of a famous print?",
      options: [
        { t: "Learn from it and make a new design", ok: true, fb: "Yes. You made something new." },
        { t: "Scan it and print it as yours", ok: false, fb: "That takes credit for another person's work." },
        { t: "Trace it and change one colour", ok: false, fb: "It is still mostly a copy." }
      ], why: "Learning from others is normal. Presenting their work as yours is not." } },
  recall: { q: "What should you do with a design you admire?", options: ["Be inspired and make your own", "Copy it exactly", "Hide it"], answer: 0, why: "Original work respects other artists." },
  skill: "arguing", pro: "Textile designers test dyes for safety and keep records of where their ideas came from."
}
] };
