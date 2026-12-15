/* Tryversity v6 learning missions: social sciences and humanities faculty. */
window.TRY_LEARN = window.TRY_LEARN || {};
window.TRY_LEARN["psychology"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Psychology", title: "See it to study it",
  hook: "Nobody can see stress. So how do psychologists measure it?",
  predict: { q: "Which could a researcher really count to study being nervous?", options: ["Nail biting in one minute", "How kind the person is", "Their favourite colour"], answer: 0,
    reveal: "Nail biting can be seen and counted.", viz: {kind:"steps",items:["Hidden feeling","Visible sign","Count it"]} },
  ideas: [
    { t: "Behaviour is what you can observe", d: "Talking, moving, blinking and choosing are all behaviour. A researcher can watch and count them." },
    { t: "Hidden things need a visible sign", d: "Feelings like stress or focus are inside a person. A researcher picks a sign that can be seen, such as fidgeting." },
    { t: "Say exactly what counts", d: "A clear rule, like 'looks away from the page for 5 seconds', lets two people count the same way and get the same answer." }
  ],
  play: { type: "pick", q: "A researcher studies focus in a class. Which is the clearest way to measure it?",
    options: [
      { t: "Count how many times each student looks away in 10 minutes", ok: true, fb: "Yes. It is visible, countable and the same for every student." },
      { t: "Ask the teacher who seems clever", ok: false, fb: "Clever is not the same as focused, and it is only a guess." },
      { t: "Note who sits at the front", ok: false, fb: "Seat position might link to focus, but it is not focus itself." }
    ], why: "A good measure is visible, countable and defined clearly, so a different researcher could repeat it." },
  stretch: { type: "sort", q: "Real twist: sort each item into what you can count directly and what needs a measure first.",
    bins: ["Can count directly", "Needs a measure first"],
    cards: [ { t: "Words said in one minute", bin: 0 }, { t: "How happy someone is", bin: 1 }, { t: "Minutes spent on homework", bin: 0 }, { t: "How confident someone feels", bin: 1 }, { t: "Hand raises in a lesson", bin: 0 }, { t: "How much someone trusts friends", bin: 1 } ],
    why: "Words, minutes and hand raises can be counted straight away. Happiness, confidence and trust are inside people, so you need a sign you can see or a question to ask." },
  rescue: { hint: "Can you see it or count it right now? If not, it needs a measure.",
    play: { type: "fill", q: "Complete the idea.", text: "Stress cannot be seen, so researchers count a ___ sign, such as fidgets in a ___.",
      blanks: [ { answer: "visible", options: ["visible", "secret", "lucky"] }, { answer: "minute", options: ["minute", "colour", "mood"] } ],
      why: "A visible sign counted over a set time turns a hidden feeling into numbers you can compare." } },
  recall: { q: "What does a hidden feeling need before it can be measured?", options: ["A visible sign to count", "More time to guess", "A bigger room"], answer: 0, why: "A clear, visible sign turns a hidden feeling into something countable." },
  skill: "noticing", pro: "Clinical psychologists and user researchers turn feelings like stress into counts they can compare over time."
},
{
  id: "m2", course: "Research Methods", title: "Who gets asked?",
  hook: "You ask only your friends about school lunch. Is that fair to the whole school?",
  viz: {kind:"bars",items:[{t:"Whole school",v:300},{t:"Sample",v:30}],unit:"students",hi:1},
  predict: { q: "To learn what the whole school thinks, whom should you ask?", options: ["A random mix of students", "Only my friends", "Only the loudest students"], answer: 0,
    reveal: "A mix chosen by chance gives everyone an equal turn. Friends are alike, so they would hide other views." },
  ideas: [
    { t: "Population and sample", d: "The whole group you care about is the population. The people you actually ask are the sample.", viz: {kind:"steps",items:["Whole school","Draw names","Ask sample"]} },
    { t: "Chance beats convenience", d: "Drawing names gives everyone an equal chance. Asking whoever is nearby adds bias, a push that leaves some people out." },
    { t: "Bigger helps, but only a little", d: "More people reduce the effect of luck. A huge sample that is biased is still biased." }
  ],
  play: { type: "scene", q: "Tap the best way to pick 30 students from a school of 300 to ask about lunch.",
    spots: [
      { label: "Names drawn from full list", ok: true, fb: "Yes. Every student has the same chance of being picked." },
      { label: "Queue at the canteen", ok: false, fb: "Only people who buy lunch are there, so others are left out." },
      { label: "My own friends", ok: false, fb: "Friends are similar to you, so you would miss other views." },
      { label: "Whoever waves first", ok: false, fb: "Confident students wave first, so quiet students would be missed." }
    ], why: "A random draw from the full list is fair because nobody is favoured and nobody is left out by design." },
  stretch: { type: "pick", q: "Real twist: 100 chess club members all say 'students love chess'. What is the problem?",
    options: [
      { t: "The sample is biased: chess club members are not typical students", ok: true, fb: "Yes. They chose chess already, so they cannot speak for everyone." },
      { t: "100 is too small to learn anything", ok: false, fb: "The size is fine. The problem is who was asked." },
      { t: "Nothing is wrong: more people always means more truth", ok: false, fb: "A big sample cannot fix a biased group." }
    ], why: "A sample must look like the population. A big biased sample only repeats the same bias louder." },
  rescue: { hint: "The population is everyone. The sample is only the people you ask.",
    play: { type: "match", q: "Match each word to its meaning.", pairs: [ ["Population", "The whole group you care about"], ["Sample", "The people you actually ask"], ["Random pick", "Everyone has an equal chance"], ["Bias", "A push that leaves some people out"] ],
      why: "Pick a sample by chance from the population, and bias has far less room to creep in." } },
  recall: { q: "What does a random pick give every person?", options: ["An equal chance", "A prize", "A harder question"], answer: 0, why: "Random means each person has the same chance of being chosen." },
  skill: "planning", pro: "Health surveys and market researchers draw random samples so a few hundred answers can speak for a whole country."
},
{
  id: "m3", course: "Statistics for Psychology", title: "Average, but which one?",
  hook: "Five quiz scores, and one lucky 10. Does the average still tell the truth?",
  predict: { q: "Four students score 5 and one scores 25. Which is higher, the mean or the median?", options: ["The mean", "The median", "They are equal"], answer: 0,
    reveal: "The big 25 pulls the mean up to 9. The median stays at 5, the middle score.", viz: {kind:"bars",items:[{t:"Mean",v:9},{t:"Median",v:5}],hi:0} },
  ideas: [
    { t: "Mean: add up and share", d: "Add all the scores, then divide by how many there are. It uses every score, so one huge score drags it." },
    { t: "Median: the middle score", d: "Line the scores up in order and pick the middle one. One extreme score barely moves it." },
    { t: "Same mean, different story", d: "Two classes can share a mean while one has similar scores and the other has scores all over the place." }
  ],
  play: { type: "calc", q: "Find the mean of the five quiz scores.", given: [ { k: "Quiz scores", v: "4, 5, 5, 6, 10" }, { k: "Find", v: "The mean" } ], answer: 6, tol: 0, unit: "points",
    steps: ["Add the scores: 4 + 5 + 5 + 6 + 10 = 30", "Count the scores: there are 5", "Divide: 30 / 5 = 6"],
    why: "The mean is the total shared out evenly: 30 shared by 5 students is 6 each." },
  stretch: { type: "pick", q: "Real twist: scores are 5, 5, 5, 5 and 25. Which number best shows a typical student?",
    options: [
      { t: "The median, 5", ok: true, fb: "Yes. Four of five students scored exactly 5." },
      { t: "The mean, 9", ok: false, fb: "No student scored 9. The one big score pulled it up." },
      { t: "The total, 45", ok: false, fb: "A total says nothing about a typical student." }
    ], why: "With an extreme score in the data, the median describes the typical case more honestly than the mean." },
  rescue: { hint: "Add the scores first, then divide by how many scores there are.",
    play: { type: "calc", q: "Find the mean of these three scores.", given: [ { k: "Scores", v: "2, 4, 6" }, { k: "Find", v: "The mean" } ], answer: 4, tol: 0, unit: "points",
      steps: ["Add: 2 + 4 + 6 = 12", "Divide by 3: 12 / 3 = 4"], why: "12 shared across 3 scores is 4 each." } },
  recall: { q: "Which average stays steady when one score is extreme?", options: ["The median", "The mean", "The total"], answer: 0, why: "The median is the middle score, so a single extreme value hardly moves it." },
  skill: "numbers", pro: "Researchers report the median when a few extreme scores would make the mean misleading."
},
{
  id: "m4", course: "Research Methods", title: "Protect the people in a study",
  hook: "A study wants to film students at lunch to see who sits alone. Should it just go ahead?",
  predict: { q: "Before a study begins, what should people be told?", options: ["What happens, and that they can say no", "Nothing, so results stay natural", "Only the good parts"], answer: 0,
    reveal: "People have the right to know what they are joining and to refuse. This is called informed consent." },
  ideas: [
    { t: "Informed consent", d: "People agree only after they understand what will happen. For young people, a parent or guardian agrees too.", viz: {kind:"steps",items:["Explain","Understand","Agree"]} },
    { t: "Protect privacy", d: "Replace names with codes, keep files locked and share only group results." },
    { t: "The right to leave", d: "Anyone can stop at any time, with no penalty and no pressure to explain.", viz: {kind:"steps",items:["Replace names","Lock files","Share groups"]} }
  ],
  play: { type: "decide", q: "You run a fictional lunch study. Make the careful choice at each step.",
    steps: [
      { q: "A student says they feel uneasy about being filmed. What do you do first?", options: [
        { t: "Explain the study again and let them opt out", score: 2, fb: "Right. Consent is only real if people can say no." },
        { t: "Skip them without saying why", score: 1, fb: "They are safe, but they are left confused. Always explain." },
        { t: "Say it is only a short video and carry on", score: 0, fb: "Pressure means there is no real consent." } ] },
      { q: "The recordings show names and faces. How do you store them?", options: [
        { t: "Use codes instead of names and keep files locked", score: 2, fb: "Right. Codes protect people if files are ever seen by mistake." },
        { t: "Delete everything and lose the study", score: 1, fb: "Safe, but you do not need to throw away the work." },
        { t: "Leave them on a shared drive for the team", score: 0, fb: "Too many people could see them." } ] }
    ], why: "Good researchers explain, ask, protect and let people leave. The study is only worth running if the people in it are safe." },
  stretch: { type: "spot", q: "Real twist: tap the line in this consent form that is unfair.",
    lines: [ { t: "You may stop at any time.", bad: false, fb: "This protects the person." },
      { t: "Your name will be replaced with a code.", bad: false, fb: "This protects privacy." },
      { t: "Everyone must finish or lose their prize.", bad: true, fb: "Punishing people for leaving takes away the right to stop." },
      { t: "We will explain the results afterwards.", bad: false, fb: "Sharing results is respectful." },
      { t: "Your data is kept locked.", bad: false, fb: "This protects privacy." } ],
    why: "People must be free to leave. A penalty for stopping turns a choice into pressure." },
  rescue: { hint: "Think about what a person needs to know before they say yes.",
    play: { type: "order", q: "Put these steps of an ethical study in order.", items: ["Explain the study clearly", "Ask for a clear yes", "Run the study", "Explain the results afterwards"],
      why: "Explain first, ask for agreement, then run the study, then share what you found." } },
  recall: { q: "What can a person in a study do at any time?", options: ["Stop without penalty", "Change the results", "Read everyone's data"], answer: 0, why: "The right to leave at any time protects people in every study." },
  skill: "people", pro: "University ethics committees read every study plan before any person is asked to take part."
}
] };
window.TRY_LEARN["sociology"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Sociology", title: "The rules nobody wrote",
  hook: "Nobody wrote a law about queuing, yet almost everyone waits their turn. Why?",
  predict: { q: "Why do most people queue instead of pushing in?", options: ["A shared unwritten rule", "A law for every queue", "Pure chance"], answer: 0,
    reveal: "Queuing is a norm: a shared rule people follow without anyone writing it down." },
  ideas: [
    { t: "Norms are unwritten rules", d: "A norm is what a group expects, like waiting your turn, greeting an elder or lowering your voice in a library." },
    { t: "Sanctions keep norms alive", d: "People reward following a norm with smiles and react to breaking it with stares, jokes or complaints." },
    { t: "Norms change by place and time", d: "What is polite in one country or one decade can seem odd in another. Norms are learned, not born in us." }
  ],
  play: { type: "match", q: "Match each sociology word to its meaning.", pairs: [ ["Norm", "An unwritten rule a group expects"], ["Sanction", "A reaction to following or breaking a norm"], ["Role", "Behaviour expected from a position, like student"], ["Value", "Something a group thinks is important"] ],
    why: "Values say what matters, norms turn values into everyday rules, roles apply them to positions, and sanctions keep them going." },
  stretch: { type: "sort", q: "Real twist: sort each item into norm or not a norm.", bins: ["Norm", "Not a norm"],
    cards: [ { t: "Staying quiet in a lift", bin: 0 }, { t: "Having brown eyes", bin: 1 }, { t: "Wearing uniform on school days", bin: 0 }, { t: "Being 15 years old", bin: 1 }, { t: "Taking turns to speak in class", bin: 0 }, { t: "Rain on a Monday", bin: 1 } ],
    why: "A norm is a shared expectation about behaviour. Eye colour, age and weather are facts, not expectations." },
  rescue: { hint: "A norm is something a group expects people to do.",
    play: { type: "pick", q: "Which one is a norm?", options: [ { t: "Saying thank you when someone holds a door", ok: true, fb: "Yes. It is a shared expectation about polite behaviour." }, { t: "It is hot in summer", ok: false, fb: "That is a fact about weather, not a rule people follow." }, { t: "A bus has four wheels", ok: false, fb: "That is a fact about an object, not behaviour." } ],
      why: "Norms are about how people are expected to act, not facts about the world." } },
  recall: { q: "What is a norm?", options: ["An unwritten rule a group expects", "A written law", "A type of survey"], answer: 0, why: "Norms are shared expectations about behaviour that nobody has to write down." },
  skill: "noticing", pro: "Planners and brand teams study norms to understand why people in a place act the way they do."
},
{
  id: "m2", course: "Research Methods", title: "One word changes the answer",
  hook: "Two surveys ask about the same thing and get opposite answers. The only difference was wording.",
  predict: { q: "Which question is fairer?", options: ["How do you rate the canteen, 1 to 5?", "Don't you agree the awful canteen should close?"], answer: 0,
    reveal: "The first lets people answer freely. The second pushes them toward one answer with the word 'awful'." },
  ideas: [
    { t: "Leading questions push", d: "Words like 'awful' or 'don't you agree' tell people what to say. A fair question stays neutral." },
    { t: "One question, one idea", d: "Asking about two things at once, like food and prices, leaves people unsure what their answer means." },
    { t: "Give a full set of answers", d: "Include a middle option and 'other', so nobody is forced to pick an answer that is not true for them." }
  ],
  play: { type: "spot", q: "Tap the question that is a leading question.",
    lines: [ { t: "How do you usually travel to school?", bad: false, fb: "Neutral and open." },
      { t: "Don't you agree buses are far too slow?", bad: true, fb: "It pushes you toward 'yes' and uses a loaded word." },
      { t: "How many days a week do you walk to school?", bad: false, fb: "A clear and neutral count." },
      { t: "Which way of travelling do you use most?", bad: false, fb: "Fair, with room for any answer." } ],
    why: "A leading question tells people the answer you want. Fair surveys keep the wording neutral." },
  stretch: { type: "pick", q: "Real twist: which question mixes two ideas into one?",
    options: [ { t: "Are the teachers friendly and the lessons short?", ok: true, fb: "Yes. Someone could say yes to one part and no to the other." }, { t: "How long is your bus ride, in minutes?", ok: false, fb: "One idea, one clear answer." }, { t: "Rate the lessons from 1 to 5.", ok: false, fb: "One idea on a clear scale." } ],
    why: "Split mixed questions into two so each answer means one thing." },
  rescue: { hint: "A neutral question does not hint at which answer is right.",
    play: { type: "fill", q: "Complete the rule.", text: "A fair question stays ___ and asks about only ___ idea at a time.",
      blanks: [ { answer: "neutral", options: ["neutral", "loud", "long"] }, { answer: "one", options: ["one", "three", "no"] } ],
      why: "Neutral wording and a single idea make answers honest and easy to read." } },
  recall: { q: "What does a leading question do?", options: ["Pushes people to one answer", "Makes answers shorter", "Hides the topic"], answer: 0, why: "Leading questions steer people toward the answer the writer wants." },
  skill: "words", pro: "Polling teams test every question on a small group first, because one word can change the answers."
},
{
  id: "m3", course: "Data Skills for Social Science", title: "Counts can mislead",
  hook: "School A has 60 walkers. School B has 90. Which school walks more?",
  viz: {kind:"bars",items:[{t:"School A",v:60},{t:"School B",v:90}],unit:"walkers",hi:1},
  predict: { q: "School A: 60 of 200 students walk. School B: 90 of 450 walk. Which has the bigger share who walk?", options: ["School A", "School B", "Same share"], answer: 0,
    reveal: "A is 30 percent. B is 20 percent. B has more walkers, but a smaller share, because B is a bigger school.", viz: {kind:"bars",items:[{t:"School A",v:30},{t:"School B",v:20}],unit:"%",hi:0} },
  ideas: [
    { t: "Counts hide the size of the group", d: "90 walkers sounds like more than 60, but it depends how many students there are in total." },
    { t: "A percent is a part of 100", d: "Divide the part by the whole, then multiply by 100. That turns any group into the same scale.", viz: {kind:"steps",items:["Part","Divide by whole","Times 100"]} },
    { t: "Compare shares, not totals", d: "Percents let you compare groups of different sizes fairly." }
  ],
  play: { type: "calc", q: "School A: 60 of 200 students walk. What percent walk?", given: [ { k: "Students who walk", v: "60" }, { k: "All students", v: "200" } ], answer: 30, tol: 0, unit: "percent",
    steps: ["Part divided by whole: 60 / 200 = 0.3", "Multiply by 100: 0.3 x 100 = 30 percent"], why: "60 out of 200 is the same as 30 out of 100, so 30 percent." },
  stretch: { type: "estimate", q: "Real twist: School B has 90 walkers out of 450 students. Slide to the percent who walk.", min: 0, max: 100, step: 1, unit: "percent", start: 50, answer: [19, 21],
    why: "90 / 450 = 0.2, and 0.2 x 100 = 20 percent. School A has the higher share at 30 percent." },
  rescue: { hint: "The order is: find the part, find the whole, divide, then multiply by 100.",
    play: { type: "order", q: "Put the steps for finding a percent in order.", items: ["Find the part", "Find the whole", "Divide the part by the whole", "Multiply by 100"],
      why: "Divide part by whole to get a share between 0 and 1, then multiply by 100 to get a percent." } },
  recall: { q: "How do you turn a part and a whole into a percent?", options: ["Divide part by whole, then times 100", "Add them together", "Subtract the part from the whole"], answer: 0, why: "Percent equals part divided by whole, times 100." },
  skill: "numbers", pro: "City planners and charities report shares and percents so towns of different sizes can be compared fairly."
},
{
  id: "m4", course: "Social Theory and Ethics", title: "Whose answers are these?",
  hook: "Your survey asks students about money at home. A newspaper asks for the full answers. Do you hand them over?",
  predict: { q: "What should happen to names and answers in a private survey?", options: ["Never share them together", "Share everything, it is public interest", "Share if they ask politely"], answer: 0,
    reveal: "If you promised privacy, names and answers must stay apart. Results are shared as group totals." },
  ideas: [
    { t: "Share group results", d: "Totals for large groups tell the story without exposing any one person." },
    { t: "Keep your promise", d: "If you told people their answers were private, privacy is the rule, even when someone important asks." },
    { t: "Small groups can point to people", d: "If only one student is in a group, even a total reveals who it is. Combine small groups or leave them out." }
  ],
  play: { type: "scene", q: "Tap the item that is safe to publish from the survey.",
    spots: [ { label: "Totals for all 300 students", ok: true, fb: "Yes. A large group total does not point to anyone." },
      { label: "Names beside their answers", ok: false, fb: "This exposes exactly who said what." },
      { label: "One student's answers", ok: false, fb: "With one student in the group, everyone can tell who it is." },
      { label: "List of home addresses", ok: false, fb: "Addresses are personal and were never needed for the results." } ],
    why: "Publish totals from groups large enough that nobody can be picked out." },
  stretch: { type: "decide", q: "Real twist: handle two requests as the researcher.",
    steps: [ { q: "A newspaper asks for a few student quotes. What do you do?", options: [
        { t: "Share quotes with no name or identifying detail, only if students agreed", score: 2, fb: "Right. This respects consent and privacy." },
        { t: "Share quotes without names but keep class and hobby", score: 1, fb: "Details like class and hobby can still point to someone." },
        { t: "Send the whole spreadsheet", score: 0, fb: "This breaks the privacy promise." } ] },
      { q: "A teacher asks who wrote a rude answer. What do you say?", options: [
        { t: "Answers were promised private, so I cannot say", score: 2, fb: "Right. Promises matter most when it is hard to keep them." },
        { t: "Say it was one of three students", score: 1, fb: "This narrows it down and still breaks the promise." },
        { t: "Tell them quietly", score: 0, fb: "A private promise broken in private is still broken." } ] } ],
    why: "A privacy promise is only worth something if it holds when someone with power asks you to break it." },
  rescue: { hint: "Which choice would still be safe even if everyone read it?",
    play: { type: "pick", q: "What is the safest way to share results?", options: [ { t: "Group totals with no names", ok: true, fb: "Yes. No one can be picked out." }, { t: "A list of names and answers", ok: false, fb: "This exposes people." }, { t: "Photos of the survey forms", ok: false, fb: "Handwriting and names could be visible." } ],
      why: "Totals without names protect everyone in the study." } },
  recall: { q: "Why can a small group be risky to report?", options: ["It can point to one person", "It makes the chart too big", "It changes the average"], answer: 0, why: "When a group is tiny, readers can work out who is inside it." },
  skill: "people", pro: "Data teams in schools and councils remove or merge small groups before publishing any survey."
}
] };
window.TRY_LEARN["history"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to History", title: "Who was there?",
  hook: "A sailor's diary and a school textbook describe the same voyage. Which one do historians trust first?",
  predict: { q: "Which one counts as a primary source?", options: ["A letter by someone who was there", "A textbook written 100 years later", "A film made this year"], answer: 0,
    reveal: "A primary source comes from the time itself, made by people who lived it. The other two look back afterwards." },
  ideas: [
    { t: "Primary sources come from the time", d: "Diaries, letters, coins, photos and receipts were made then, by people living through the events." },
    { t: "Secondary sources look back", d: "Textbooks, documentaries and articles are written later. They explain and connect, but they were not there." },
    { t: "Historians use both", d: "A primary source shows what people thought at the time. A secondary source gives the wider picture around it." }
  ],
  play: { type: "sort", q: "Sort each item into primary or secondary.", bins: ["Primary", "Secondary"],
    cards: [ { t: "A sailor's diary from the voyage", bin: 0 }, { t: "A museum guidebook written this year", bin: 1 }, { t: "A coin made in the period", bin: 0 }, { t: "A documentary made last year", bin: 1 }, { t: "A shop receipt from that time", bin: 0 }, { t: "A school textbook chapter", bin: 1 } ],
    why: "If it was made at the time by someone living it, it is primary. If it explains the past afterwards, it is secondary." },
  stretch: { type: "pick", q: "Real twist: a servant's letter says the ruler was loved by everyone. What should a historian ask first?",
    options: [ { t: "Who wrote it, and why would they say this?", ok: true, fb: "Yes. A servant might feel pressure to praise the ruler." }, { t: "Is it handwritten, so it must be true?", ok: false, fb: "Handwriting says nothing about honesty." }, { t: "Is it old enough to be fully reliable?", ok: false, fb: "Old does not mean reliable." } ],
    why: "Even a primary source has an author with a reason for writing. Always ask who and why." },
  rescue: { hint: "Primary means made at the time. Which one fits?",
    play: { type: "pick", q: "Which is a primary source about a village market long ago?", options: [ { t: "A trader's receipt from that market", ok: true, fb: "Yes. It was made then, by someone there." }, { t: "A textbook about trade", ok: false, fb: "This looks back afterwards, so it is secondary." }, { t: "A modern film about markets", ok: false, fb: "This was made today, so it is secondary." } ],
      why: "The receipt was created during the events it records." } },
  recall: { q: "What makes a source primary?", options: ["It was made at the time", "It is very old", "It is written in a book"], answer: 0, why: "Primary sources come from the time being studied, made by people living it." },
  skill: "noticing", pro: "Archive researchers and museum curators sort sources like this before building any exhibition."
},
{
  id: "m2", course: "Ancient Worlds", title: "Time that counts backward",
  hook: "In 500 BCE the numbers go down as time moves forward. Confusing, right?",
  predict: { q: "Which came first, 500 BCE or 200 BCE?", options: ["500 BCE", "200 BCE"], answer: 0,
    reveal: "BCE years count down toward the year 1. So 500 BCE is earlier than 200 BCE, which is 300 years closer to us.", viz: {kind:"bars",items:[{t:"500 BCE",v:500},{t:"200 BCE",v:200}],unit:"years",hi:0} },
  ideas: [
    { t: "BCE counts backward", d: "Before the year 1, years count down. 500 BCE is further in the past than 200 BCE." },
    { t: "CE counts forward", d: "From the year 1 on, bigger numbers are later. 700 CE is after 300 CE." },
    { t: "Timelines show cause and gaps", d: "Putting events in order shows what could cause what, and how long people waited between them." }
  ],
  play: { type: "order", q: "Put these events from a fictional ancient town in order, earliest first.", items: ["Town founded in 800 BCE", "Walls built in 600 BCE", "Harbour opened in 400 BCE", "Town joins an empire in 100 BCE"],
    why: "In BCE years the bigger number is older: 800, then 600, then 400, then 100." },
  stretch: { type: "calc", q: "Real twist: how many years passed between the founding and the town joining the empire?", given: [ { k: "Town founded", v: "800 BCE" }, { k: "Town joins the empire", v: "100 BCE" } ], answer: 700, tol: 0, unit: "years",
    steps: ["Both dates are BCE, so subtract: 800 - 100", "The answer is 700 years"], why: "When both dates are BCE, subtract the smaller number from the bigger. That gives 700 years." },
  rescue: { hint: "In BCE, the bigger number is further in the past.",
    play: { type: "pick", q: "Which is earlier?", options: [ { t: "300 BCE", ok: true, fb: "Yes. 300 BCE is further back than 100 BCE." }, { t: "100 BCE", ok: false, fb: "This is 200 years closer to us." }, { t: "They are the same year", ok: false, fb: "The numbers are different, so the years are too." } ],
      why: "BCE years run down toward 1, so a bigger BCE number means earlier." } },
  recall: { q: "Which year is earlier?", options: ["600 BCE", "200 BCE", "100 CE"], answer: 0, why: "BCE counts backward, so 600 BCE is the furthest in the past of these." },
  skill: "planning", pro: "Museum and heritage teams build timelines so visitors can see what came before what."
},
{
  id: "m3", course: "Historical Methods", title: "Who wrote it, and why?",
  hook: "A king's own record says he never lost a battle. Would you believe it?",
  predict: { q: "What should a historian suspect first about the king's record?", options: ["He wanted to look strong", "It must be true, kings know best", "Records never matter"], answer: 0,
    reveal: "Records written by rulers often serve the ruler. That is a reason to check, not a reason to throw it away." },
  ideas: [
    { t: "Ask who, when and why", d: "Every source has an author, a date and a reason it was made. These shape what it says.", viz: {kind:"steps",items:["Who wrote it","When","Why"]} },
    { t: "Purpose shapes the story", d: "A ruler's record is made to impress. A private letter is made to inform one reader. They tell different stories." },
    { t: "Read the gaps", d: "What a source leaves out can matter as much as what it says." }
  ],
  play: { type: "scene", q: "A letter lies in a museum room. Tap the two things to check first.",
    spots: [ { label: "Author's name on the letter", ok: true, fb: "Yes. Who wrote it shapes what they say." },
      { label: "Date at the top", ok: true, fb: "Yes. When it was written shows how close the author was to events." },
      { label: "The museum price tag", ok: false, fb: "The tag shows what it costs, not what it can prove." },
      { label: "The glass case", ok: false, fb: "The case protects it. It says nothing about the content." } ],
    why: "Author and date come first, because they help you judge how reliable the content is." },
  stretch: { type: "spot", q: "Real twist: tap the line that treats a biased source as simple proof.",
    lines: [ { t: "The king's record says he won, and I checked other records for a match.", bad: false, fb: "This compares sources, which is good method." },
      { t: "The record is from the king, so it proves he won.", bad: true, fb: "The king had a reason to look strong. One source is not proof." },
      { t: "The letter was private, so it may show real feelings.", bad: false, fb: "Reasonable, though it should still be checked." },
      { t: "The enemy report blames the king, so I read it with care too.", bad: false, fb: "Treating both sides carefully is good method." } ],
    why: "A source is evidence to weigh, not proof to accept. Weigh it by who made it and why." },
  rescue: { hint: "Look for the line that asks no questions about who wrote it.",
    play: { type: "pick", q: "What is the first question to ask about any source?", options: [ { t: "Who made it and why?", ok: true, fb: "Yes. Author and purpose guide everything else." }, { t: "How old does it look?", ok: false, fb: "Looks can be faked and tell little." }, { t: "How much is it worth?", ok: false, fb: "Value in money is not evidence." } ],
      why: "Author and purpose shape what any source says." } },
  recall: { q: "What shapes the story a source tells?", options: ["Who made it and why", "The colour of the paper", "Its price"], answer: 0, why: "The author and purpose shape what a source includes and leaves out." },
  skill: "arguing", pro: "Journalists and historians ask who made a source and why before they trust a word of it."
},
{
  id: "m4", course: "History Skills Seminar", title: "Telling a hard story fairly",
  hook: "A museum plans an exhibit about a flood that hurt one town. Whose story gets told?",
  predict: { q: "Only one family's diary survives from the flood. How should the museum use it?", options: ["Show it as one family's view", "Present it as what everyone felt", "Leave it out"], answer: 0,
    reveal: "One diary is one voice. A fair exhibit shows it honestly as one view and says other voices are missing." },
  ideas: [
    { t: "One voice is not everyone", d: "A single diary shows one person's experience. Say so, instead of treating it as the whole story." },
    { t: "Admit what is missing", d: "Saying which voices are not recorded is honest, and invites visitors to ask why." },
    { t: "Check, then tell the truth", d: "If new evidence shows something uncomfortable, a fair historian checks it carefully and then shares it." }
  ],
  play: { type: "decide", q: "You are the exhibit historian. Make the fair choice at each step.",
    steps: [ { q: "Only one family's diary survives. How do you present it?", options: [
        { t: "Show it as one family's view and note whose voices are missing", score: 2, fb: "Right. Honest about what it is and what is missing." },
        { t: "Leave it out because it is only one view", score: 1, fb: "You lose the only voice you have. Better to use it with care." },
        { t: "Present it as what everyone felt", score: 0, fb: "That claims more than one diary can prove." } ] },
      { q: "A new record shows the town leader ignored an early warning. The town loves him. What do you do?", options: [
        { t: "Check the record carefully, then show it and explain how you checked", score: 2, fb: "Right. Truth with careful method." },
        { t: "Show it at once with no checking, to shock people", score: 1, fb: "It may be true, but unchecked claims are unfair to everyone." },
        { t: "Hide it so nobody is upset", score: 0, fb: "Hiding evidence is not fair to the people who lived it." } ] } ],
    why: "Fair history uses the evidence it has, says what it cannot know, and checks hard facts before sharing them." },
  stretch: { type: "multi", q: "Real twist: which choices make an exhibit fair? Pick all that fit.",
    options: [ { t: "Show more than one voice where possible", ok: true }, { t: "Explain how each source was checked", ok: true }, { t: "Only use sources that match the town's pride", ok: false }, { t: "Say clearly when evidence is missing", ok: true }, { t: "Remove anything that could upset a visitor", ok: false } ],
    why: "Fair exhibits include several voices, show their checking, and are honest about gaps. Hiding the uncomfortable is not fair." },
  rescue: { hint: "A single source is one voice. What is the honest way to use it?",
    play: { type: "pick", q: "How should an exhibit use one surviving diary?", options: [ { t: "Show it as one person's view", ok: true, fb: "Yes. That is exactly what it is." }, { t: "Say it speaks for the whole town", ok: false, fb: "One diary cannot speak for everyone." }, { t: "Hide it so nobody argues", ok: false, fb: "It is real evidence, so use it with care." } ],
      why: "Name a source for what it is: one voice, from one place, at one time." } },
  recall: { q: "How should one diary be shown?", options: ["As one person's view", "As proof of what all felt", "Not at all"], answer: 0, why: "A diary is one voice. Label it honestly and note missing voices." },
  skill: "people", pro: "Public historians and museum teams plan exhibits so visitors see evidence, not just a neat story."
}
] };
window.TRY_LEARN["philosophy"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Philosophy", title: "Reasons and claims",
  hook: "'Everyone says so' feels convincing. But is it a reason, or just noise?",
  predict: { q: "In 'It is raining, so take an umbrella', which part is the conclusion?", options: ["Take an umbrella", "It is raining", "Both parts"], answer: 0,
    reveal: "The conclusion is the claim being supported. 'It is raining' is the reason that supports it." },
  ideas: [
    { t: "An argument is reasons plus a claim", d: "In philosophy an argument is not a fight. It is a set of reasons that aim to show a claim is true." },
    { t: "Premises are the reasons", d: "Premises are the starting points. The conclusion is the claim they are meant to support." },
    { t: "Good arguments have two things", d: "The premises should be true, and they should actually support the conclusion. Missing either one is a weakness." }
  ],
  play: { type: "fill", q: "Complete the definition.", text: "In an argument, the ___ are the reasons and the ___ is the claim they support.",
    blanks: [ { answer: "premises", options: ["premises", "titles", "questions"] }, { answer: "conclusion", options: ["conclusion", "opinion", "heading"] } ],
    why: "Premises go in, a conclusion comes out. Spotting which is which is the first skill of philosophy." },
  stretch: { type: "pick", q: "Real twist: 'All students need sleep. Teenagers are students. So teenagers need sleep.' What is the conclusion?",
    options: [ { t: "So teenagers need sleep", ok: true, fb: "Yes. It is the claim, and the first two sentences support it." }, { t: "All students need sleep", ok: false, fb: "This is a premise: a reason given up front." }, { t: "Teenagers are students", ok: false, fb: "This is also a premise." } ],
    why: "Words like 'so' and 'therefore' often point to the conclusion. The sentences before them are the premises." },
  rescue: { hint: "A reason supports. A claim is what the reasons support.",
    play: { type: "sort", q: "Sort each sentence: is it a reason or the claim?", bins: ["Reason", "Claim"],
      cards: [ { t: "The road is flooded", bin: 0 }, { t: "So we should take the other road", bin: 1 }, { t: "The other road is dry", bin: 0 }, { t: "Therefore the bus will be late", bin: 1 }, { t: "The bus must use the flooded road", bin: 0 }, { t: "So the match should start later", bin: 1 } ],
      why: "Reasons give facts. Claims, often starting with 'so' or 'therefore', say what follows from them." } },
  recall: { q: "What do premises do?", options: ["Give reasons for a claim", "End the argument", "Change the topic"], answer: 0, why: "Premises are the reasons that support the conclusion." },
  skill: "words", pro: "Lawyers, writers and engineers break writing into reasons and claims to test whether the case holds up."
},
{
  id: "m2", course: "Logic and Critical Thinking", title: "Does it follow?",
  hook: "If it rains, the ground gets wet. The ground is wet. So it rained. Sounds right, but is it?",
  predict: { q: "The ground is wet. Must it have rained?", options: ["No, a hose could do it", "Yes, always", "Only in winter"], answer: 0,
    reveal: "Rain makes the ground wet, but other things can too. Wet ground does not prove rain." },
  ideas: [
    { t: "If-then claims run one way", d: "'If it rains, the ground is wet' does not mean 'if the ground is wet, it rained'. Reversing it is a common mistake." },
    { t: "Valid means the conclusion must follow", d: "In a valid argument, if the premises are true, the conclusion has to be true. No gap is left." },
    { t: "Valid is not the same as true", d: "A valid argument can still start from a false premise. Check both the logic and the facts." }
  ],
  play: { type: "spot", q: "Tap the argument that does not follow.",
    lines: [ { t: "If it rains, the street is wet. It rains. So the street is wet.", bad: false, fb: "This follows: the premises force the conclusion." },
      { t: "If you win, you get a medal. You got a medal. So you won.", bad: true, fb: "Other people can get medals too, like for taking part." },
      { t: "All cats are animals. Tom is a cat. So Tom is an animal.", bad: false, fb: "This follows." },
      { t: "No fish can fly. A trout is a fish. So a trout cannot fly.", bad: false, fb: "This follows." } ],
    why: "The medal argument reverses an if-then claim. Getting a medal does not prove you won." },
  stretch: { type: "multi", q: "Real twist: which of these arguments follow? Pick all that do.",
    options: [ { t: "If the bell rings, class starts. The bell rings. So class starts.", ok: true }, { t: "If it is Friday, the shop is open. The shop is open. So it is Friday.", ok: false }, { t: "All squares have four sides. This is a square. So it has four sides.", ok: true }, { t: "All dogs bark. Rex barks. So Rex is a dog.", ok: false }, { t: "No snakes have legs. A cobra is a snake. So a cobra has no legs.", ok: true } ],
    why: "The shop and Rex arguments reverse the claim. The shop could be open on other days, and other animals bark." },
  rescue: { hint: "Ask: could another cause give the same result?",
    play: { type: "pick", q: "The grass is wet. Which conclusion is safest?", options: [ { t: "Something made the grass wet", ok: true, fb: "Yes. It is the only claim that must be true." }, { t: "It rained last night", ok: false, fb: "A sprinkler or dew could do it too." }, { t: "The sprinkler was on", ok: false, fb: "Rain could do it too." } ],
      why: "With one clue and many possible causes, only the broad claim must be true." } },
  recall: { q: "Why does 'wet ground, so it rained' fail?", options: ["Other things can make ground wet", "Rain is too rare", "Ground is never wet"], answer: 0, why: "A result can have more than one cause, so you cannot go backward from it." },
  skill: "arguing", pro: "Software testers and lawyers check that each step follows, because one reversed claim can sink a whole case."
},
{
  id: "m3", course: "Logic and Critical Thinking", title: "Break the claim",
  hook: "'All swans are white' stood for centuries. Then someone found a black one.",
  predict: { q: "Which single finding would break 'All swans are white'?", options: ["One black swan", "Ten more white swans", "A long debate"], answer: 0,
    reveal: "A claim about 'all' fails with just one counterexample. Ten more white swans never prove it." },
  ideas: [
    { t: "'All' claims are fragile", d: "'Every' and 'all' are strong words. One exception is enough to break them." },
    { t: "A counterexample is a test", d: "To test a claim, hunt for a single case that breaks it. Philosophers do this on purpose." },
    { t: "Then repair the claim", d: "If the claim breaks, narrow it, for example from 'all birds fly' to 'most birds fly', and test the new claim.", viz: {kind:"steps",items:["Claim breaks","Narrow it","Test again"]} }
  ],
  play: { type: "match", q: "Match each claim to the counterexample that breaks it.", pairs: [ ["Every bird can fly", "A penguin"], ["All prime numbers are odd", "The number 2"], ["Every metal is solid in a room", "Mercury"], ["Every triangle has a right angle", "An equilateral triangle"] ],
    why: "Each right-hand item is a single case that breaks a claim about 'every' or 'all'." },
  stretch: { type: "order", q: "Real twist: put the steps for testing a claim in order.", items: ["State the claim clearly", "Look for one case that breaks it", "If found, narrow the claim", "Test the new claim again"],
    why: "State, attack, repair, test again. Philosophers keep going until the claim survives every case they can think of." },
  rescue: { hint: "One exception is enough. Which finding is an exception?",
    play: { type: "pick", q: "Claim: all fruits are sweet. Which finding breaks it?", options: [ { t: "A lemon, which is sour", ok: true, fb: "Yes. A fruit that is not sweet breaks 'all fruits are sweet'." }, { t: "A mango, which is sweet", ok: false, fb: "This fits the claim, so it does not break it." }, { t: "An apple, which is sweet", ok: false, fb: "This also fits the claim." } ],
      why: "A counterexample must contradict the claim, not agree with it." } },
  recall: { q: "How many counterexamples break an 'all' claim?", options: ["Just one", "At least ten", "None can"], answer: 0, why: "One valid exception is enough to show an 'all' claim is false." },
  skill: "systems", pro: "Scientists and software testers hunt for the one case that breaks a rule, to find weak spots early."
},
{
  id: "m4", course: "Ethics", title: "Is it fair?",
  hook: "Who should get the trip tickets?",
  viz: {kind:"bars",items:[{t:"Tickets",v:10},{t:"Students",v:14}]},
  predict: { q: "Which rule would you accept without knowing whether you would get a ticket?", options: ["A fair draw", "Teacher's favourites first", "Whoever asks first"], answer: 0,
    reveal: "If you do not know your place in the line, you pick a rule that treats everyone alike. That is a test of fairness." },
  ideas: [
    { t: "Equal chances", d: "A draw gives everyone the same chance. It is simple, but it ignores who needs the trip most." },
    { t: "Need and effort", d: "Some rules look at need, like who cannot pay, or at effort. Each rule favours different people." },
    { t: "Pick the rule before your seat", d: "Imagine choosing without knowing if you will get a ticket. You would likely choose a rule that protects everyone." }
  ],
  play: { type: "decide", q: "You decide how to share the 10 tickets. Pick the fairest option at each step.",
    steps: [ { q: "How do you choose who gets a ticket?", options: [
        { t: "A draw, so everyone has an equal chance", score: 2, fb: "Right. It treats students alike and cannot be bent for favourites." },
        { t: "First to ask gets one", score: 1, fb: "It looks equal, but people who ask late are left out." },
        { t: "The teacher picks favourites", score: 0, fb: "This is unfair to everyone not picked." } ] },
      { q: "Two students cannot afford the trip. What now?", options: [
        { t: "Keep the draw, and look for help with the cost", score: 2, fb: "Right. The draw stays fair and money stops being a barrier." },
        { t: "Cancel the trip for all", score: 1, fb: "Equal, but everybody loses." },
        { t: "Remove them from the draw", score: 0, fb: "This punishes them for something they cannot control." } ] } ],
    why: "A fair rule is chosen before you know who benefits, and it should not shut people out for reasons they cannot control." },
  stretch: { type: "pick", q: "Real twist: you do not know your seat in the line. Which rule would you choose?",
    options: [ { t: "A rule that treats everyone alike and helps those in need", ok: true, fb: "Yes. It protects you whichever person you turn out to be." }, { t: "A rule that favours the first 10 students", ok: false, fb: "You could be number 11." }, { t: "A rule that favours the loudest students", ok: false, fb: "You might be the quiet one." } ],
    why: "Choosing a rule before knowing your place pushes you to pick one that is fair to everybody." },
  rescue: { hint: "Fair means the rule does not depend on who you are.",
    play: { type: "fill", q: "Complete the idea.", text: "A fair rule treats people ___, and you choose it before you know your ___ in the line.",
      blanks: [ { answer: "alike", options: ["alike", "badly", "secretly"] }, { answer: "place", options: ["place", "name", "age"] } ],
      why: "A fair rule treats like cases alike and is picked without knowing who will gain." } },
  recall: { q: "What makes a rule fair in this test?", options: ["You would accept it without knowing your place", "It benefits the person who made it", "It is the oldest rule"], answer: 0, why: "A rule you would accept without knowing your place is likely to treat everyone fairly." },
  skill: "arguing", pro: "Ethics boards, school councils and referees use fair-rule thinking whenever places or prizes are limited."
}
] };
window.TRY_LEARN["anthropology"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Anthropology", title: "Strange or just different?",
  hook: "A kiss, a bow or a handshake: three ways to say hello. Which one is the normal one?",
  predict: { q: "Which greeting is the normal one?", options: ["All of them, each in its own place", "Only the handshake", "Only the bow"], answer: 0,
    reveal: "Each greeting is normal where people use it. 'Normal' depends on the culture, not on which one you grew up with." },
  ideas: [
    { t: "Culture is learned and shared", d: "Food, greetings, clothes and celebrations are learned from the people around us. Nobody is born knowing them." },
    { t: "Ethnocentrism judges by your own ways", d: "Thinking your own customs are the 'right' ones, and others are strange or wrong, is called ethnocentrism." },
    { t: "Understand first, then compare", d: "Anthropologists ask what a custom means to the people who practise it. Only then do they compare." }
  ],
  play: { type: "sort", q: "Sort each thought: does it judge by your own ways, or try to understand?", bins: ["Judges by own ways", "Tries to understand"],
    cards: [ { t: "That food is disgusting, nobody should eat it", bin: 0 }, { t: "Why do people eat this at festivals?", bin: 1 }, { t: "Their greeting is rude, mine is correct", bin: 0 }, { t: "What does this greeting show about respect here?", bin: 1 }, { t: "Their clothes are backward", bin: 0 }, { t: "How did this custom begin?", bin: 1 } ],
    why: "Judging says 'different means wrong'. Understanding asks what a custom means to the people who practise it." },
  stretch: { type: "pick", q: "Real twist: in a visitor's home, everyone removes their shoes. You have never seen this. What would an anthropologist do?",
    options: [ { t: "Copy the hosts and ask politely what it means", ok: true, fb: "Yes. Joining in respectfully is how you learn." }, { t: "Keep shoes on to show you are independent", ok: false, fb: "It would likely seem disrespectful in their home." }, { t: "Laugh and say it is strange", ok: false, fb: "Laughing judges the custom before understanding it." } ],
    why: "Anthropologists follow local customs as guests, and ask what they mean instead of deciding they are odd." },
  rescue: { hint: "Understanding starts with a question, not a verdict.",
    play: { type: "fill", q: "Complete the idea.", text: "Judging a custom by your own ways is called ___. Anthropologists first try to ___ it.",
      blanks: [ { answer: "ethnocentrism", options: ["ethnocentrism", "geography", "migration"] }, { answer: "understand", options: ["understand", "ban", "copy"] } ],
      why: "Ethnocentrism is judging others by your own customs. The anthropologist's answer is to understand first." } },
  recall: { q: "What does an anthropologist ask about a custom first?", options: ["What it means to the people who do it", "Whether it is right or wrong", "How to stop it"], answer: 0, why: "Understanding the meaning comes before any comparison or judgment." },
  skill: "noticing", pro: "Anthropologists and UX researchers watch how real people live before designing anything for them."
},
{
  id: "m2", course: "Research Methods", title: "Watch like a guest",
  hook: "To learn how a village makes bread, would you send a survey or sit in the kitchen?",
  predict: { q: "How do anthropologists often learn about daily life?", options: ["Join in and watch for a long time", "A five minute survey", "Read one book"], answer: 0,
    reveal: "This is called participant observation. Living alongside people shows what they do, not just what they say." },
  ideas: [
    { t: "Participant observation", d: "Spend time with people, join their daily life and watch carefully. People may say one thing and do another." },
    { t: "Write what you see first", d: "Field notes record facts like 'three people bowed'. Opinions, like 'they are shy', come later and are kept apart." },
    { t: "Be a guest, not a judge", d: "Ask permission, listen and be willing to be wrong. Trust takes time to build." }
  ],
  play: { type: "spot", q: "Tap the field notes that mix in opinion instead of recording what happened.",
    lines: [ { t: "Two women lit lamps at 6 pm.", bad: false, fb: "A clear, observed fact." },
      { t: "They are clearly superstitious.", bad: true, fb: "This is a judgment, not something observed." },
      { t: "The market opened at dawn.", bad: false, fb: "A clear, observed fact." },
      { t: "A man sold bread for coins.", bad: false, fb: "A clear, observed fact." },
      { t: "Everyone looked bored.", bad: true, fb: "Boredom is a guess about feelings. Write what faces and actions you saw." } ],
    why: "Notes should say what you saw and heard. Your interpretations go in a separate place." },
  stretch: { type: "order", q: "Real twist: put the steps of a first week in a village in order.", items: ["Greet people and say why you are there", "Ask for permission to watch and take notes", "Join in daily tasks and observe", "Write field notes each evening", "Share what you learned with the community"],
    why: "Introduce yourself, get permission, take part and record. The most respectful step is sharing back." },
  rescue: { hint: "Notes should state what happened, not what you think it means.",
    play: { type: "pick", q: "Which is the better field note?", options: [ { t: "Three people bowed when the elder arrived", ok: true, fb: "Yes. It says exactly what was seen." }, { t: "They obviously fear their elder", ok: false, fb: "Fear is a guess. The bow could mean respect or habit." }, { t: "The people are very polite", ok: false, fb: "This is a general verdict, not an observation." } ],
      why: "A good note is specific and factual, so someone else could check it." } },
  recall: { q: "Why keep facts and opinions apart in field notes?", options: ["Opinions can be wrong and facts can be checked", "Opinions are always rude", "Facts are always longer"], answer: 0, why: "Facts can be checked later. Mixing in opinions makes the notes unreliable." },
  skill: "noticing", pro: "Product designers and aid teams use participant observation to see how people really use things."
},
{
  id: "m3", course: "Language and Culture", title: "Ask open questions",
  hook: "'Did you like the festival?' gets 'yes'. How do you get a story instead?",
  predict: { q: "Which question usually gets a longer, richer answer?", options: ["Tell me about the festival", "Did you like the festival?"], answer: 0,
    reveal: "An open question invites a story. A closed question can be answered with one word." },
  ideas: [
    { t: "Closed questions get short answers", d: "Questions that start with 'Did', 'Is' or 'Are' are often answered with yes or no." },
    { t: "Open questions invite stories", d: "Starting with 'Tell me about', 'How' or 'What was it like' lets people choose what matters to them." },
    { t: "Silence is allowed", d: "Waiting a moment gives people time to think. Do not rush to fill the gap." }
  ],
  play: { type: "multi", q: "Which of these are open questions? Pick all that are.",
    options: [ { t: "Tell me about your festival", ok: true }, { t: "Do you like it, yes or no?", ok: false }, { t: "How did you learn this recipe?", ok: true }, { t: "Is it held in spring?", ok: false }, { t: "What does this song mean to you?", ok: true } ],
    why: "Open questions invite explanation. 'Do you like it' and 'is it in spring' can be answered in a word." },
  stretch: { type: "pick", q: "Real twist: your interviewee goes quiet after a question. What do you do?",
    options: [ { t: "Wait calmly, then gently ask again in a new way", ok: true, fb: "Yes. Quiet can mean thinking, and kindness makes space." }, { t: "Fire three new questions straight away", ok: false, fb: "This can overwhelm the person." }, { t: "Change the subject at once", ok: false, fb: "You may miss the most important part." } ],
    why: "Patience and a gentle rephrase often bring out the best answers." },
  rescue: { hint: "Closed questions end in yes or no. Open questions invite a story.",
    play: { type: "fill", q: "Complete the idea.", text: "A closed question gets a yes or ___. An open question invites a ___.",
      blanks: [ { answer: "no", options: ["no", "maybe", "wait"] }, { answer: "story", options: ["story", "number", "silence"] } ],
      why: "Closed questions give one-word answers. Open ones give stories, which is where anthropologists learn the most." } },
  recall: { q: "Which is an open question?", options: ["How did you learn this recipe?", "Is the recipe old?", "Do you cook daily?"], answer: 0, why: "It starts with 'how' and cannot be answered with yes or no." },
  skill: "words", pro: "Interviewers, doctors and journalists use open questions to hear stories, not just yes or no."
},
{
  id: "m4", course: "Ethics in Research", title: "Whose story is it?",
  hook: "You finish a project about a village's weaving. Who should see it first?",
  predict: { q: "Who should see the project first?", options: ["The village community", "Only the university", "Only the press"], answer: 0,
    reveal: "It is about their lives and craft. Sharing back first respects them and lets them correct mistakes." },
  ideas: [
    { t: "Ask before you share", d: "Some things are private or sacred to a community. They decide whether to share them, not the visitor." },
    { t: "Share back", d: "Giving results to the people you studied shows respect, and they may correct errors." },
    { t: "Protect when asked", d: "Names, faces or places can be hidden if people ask. Their wishes come before the researcher's." }
  ],
  play: { type: "scene", q: "Tap the two things to check with the community before you publish.",
    spots: [ { label: "Photo of the village elder", ok: true, fb: "Yes. Faces need clear permission." },
      { label: "Map of the sacred spring", ok: true, fb: "Yes. Sacred places may need to stay private." },
      { label: "Count of looms", ok: false, fb: "A simple count is unlikely to harm anyone, though sharing back is still polite." },
      { label: "Notes on thread colours", ok: false, fb: "General craft details are low risk, but sharing back is still polite." } ],
    why: "People and sacred places need permission before they are published. A simple count of looms is low risk." },
  stretch: { type: "decide", q: "Real twist: make two careful choices.",
    steps: [ { q: "A magazine wants your photos of a ceremony. The community did not agree to photos. What do you do?", options: [
        { t: "Decline, and tell the magazine permission is needed first", score: 2, fb: "Right. No permission, no publication." },
        { t: "Send only the less obvious ones", score: 1, fb: "Still shares what was not agreed." },
        { t: "Send them, the magazine will credit you", score: 0, fb: "Credit for you is not consent from them." } ] },
      { q: "A villager says one detail in your report is wrong. What do you do?", options: [
        { t: "Thank them, check it and fix the report", score: 2, fb: "Right. Listening is part of the method." },
        { t: "Keep it, you are the expert", score: 0, fb: "They know their own lives best." },
        { t: "Delete the whole section", score: 1, fb: "You may lose useful work. Fix the detail instead." } ] } ],
    why: "Researchers work with a community, not on it. Permission and correction are part of honest work." },
  rescue: { hint: "Who owns the story? The people in it.",
    play: { type: "pick", q: "Who should check a report about a community first?", options: [ { t: "People from that community", ok: true, fb: "Yes. They can spot mistakes and sensitive details." }, { t: "Only other researchers", ok: false, fb: "Researchers are not the people in the story." }, { t: "Nobody, it is finished", ok: false, fb: "A report about people should be checked with them." } ],
      why: "The community can correct errors and protect what must stay private." } },
  recall: { q: "What should come before publishing photos of a ceremony?", options: ["Permission from the community", "A caption", "A good camera"], answer: 0, why: "Clear permission comes first, especially for faces and sacred events." },
  skill: "people", pro: "Museums and aid groups now agree with communities on what is shared, before anything is published."
}
] };
window.TRY_LEARN["geography"] = { v: 1, missions: [
{
  id: "m1", course: "Physical Geography", title: "Why the poles are cold",
  hook: "It is the same sun everywhere. So why is the equator hot and the pole frozen?",
  predict: { q: "Why is it colder near the poles?", options: ["Sunlight spreads over more ground", "The poles are millions of km farther from the sun", "The sun does not shine there"], answer: 0,
    reveal: "Near the poles the same beam of light is spread over more ground.", viz: {kind:"steps",items:["Curved Earth","Slanted beam","Spreads wider","Less heat"]} },
  ideas: [
    { t: "A curved Earth spreads light", d: "At the equator the sun shines almost straight down. Near the poles it hits at a slant, so the same light covers more ground." },
    { t: "The tilt makes seasons", d: "Earth is tilted by about 23 degrees. As it travels round the sun, each place gets more or less direct light across the year." },
    { t: "Direct light means more heat", d: "The more directly the sun shines, the more heat each patch of ground gets." }
  ],
  play: { type: "scene", q: "A globe stands in the room. Tap the place that gets the most direct sunlight over a whole year.",
    spots: [ { label: "The equator", ok: true, fb: "Yes. The sun is closest to overhead there most of the year." },
      { label: "The North Pole", ok: false, fb: "Light arrives at a slant, so it spreads thin and it is dark for months." },
      { label: "The South Pole", ok: false, fb: "Light arrives at a steep slant, so it spreads thin and it is dark for months." },
      { label: "Halfway to the pole", ok: false, fb: "Good light in summer, but the angle is weaker over the year." } ],
    why: "Near the equator sunlight is closest to overhead, so it is hot all year. Towards the poles it spreads over more ground." },
  stretch: { type: "estimate", q: "Real twist: the Tropic of Cancer marks the farthest north the sun is ever directly overhead. Slide to its latitude, to the nearest degree.", min: 0, max: 90, step: 1, unit: "degrees north", start: 60, answer: [23, 24],
    why: "It is about 23.4 degrees north, matching Earth's tilt. Beyond it, the sun is never directly overhead." },
  rescue: { hint: "More direct light means more heat per patch of ground.",
    play: { type: "pick", q: "Where is the sun closest to straight overhead at noon on most days of the year?", options: [ { t: "Near the equator", ok: true, fb: "Yes. It is the place with the most direct light." }, { t: "Near the North Pole", ok: false, fb: "The sun is low and slanted there." }, { t: "Near the South Pole", ok: false, fb: "The sun is low and slanted there too." } ],
      why: "The equator gets the most direct light, which is why it is warmest." } },
  recall: { q: "Why are the poles colder than the equator?", options: ["Light spreads over more ground", "They are made of ice", "The sun is switched off"], answer: 0, why: "Slanting light covers more area, so each patch gets less heat." },
  skill: "systems", pro: "Solar energy planners use the angle of sunlight to choose where panels will work best."
},
{
  id: "m2", course: "Human Geography", title: "How crowded is it?",
  hook: "One town has 600 people on 2 square km. Another has 900 on 5. Which feels more crowded?",
  viz: {kind:"bars",items:[{t:"Town A",v:600},{t:"Town B",v:900}],unit:"people",hi:1},
  predict: { q: "600 people in 2 square km, or 900 people in 5 square km. Which is more crowded?", options: ["The 600 in 2 sq km", "The 900 in 5 sq km", "Same"], answer: 0,
    reveal: "The first has 300 people per sq km. The second has 180. A smaller area with fewer people can still be more crowded.", viz: {kind:"bars",items:[{t:"First town",v:300},{t:"Second town",v:180}],unit:"per sq km",hi:0} },
  ideas: [
    { t: "Density is people per area", d: "Divide the number of people by the area they live on. The result is people per square kilometre." },
    { t: "Cities start near water and trade", d: "Rivers, ports, flat land and crossroads help people live, farm and trade. Cities grow where life is easiest." },
    { t: "Density shapes daily life", d: "Dense places can support metros and shops nearby. Thin places usually need cars and long trips." }
  ],
  play: { type: "calc", q: "A city district has 12,000 people on 4 square km. Find the density.", given: [ { k: "People", v: "12,000" }, { k: "Area", v: "4 square km" } ], answer: 3000, tol: 0, unit: "people per sq km",
    steps: ["Density = people / area", "12,000 / 4 = 3,000"], why: "12,000 people shared across 4 sq km is 3,000 per sq km." },
  stretch: { type: "estimate", q: "Real twist: a town has 10,000 people on 2.5 square km. Slide to the density.", min: 0, max: 10000, step: 100, unit: "people per sq km", start: 1000, answer: [3900, 4100],
    why: "10,000 / 2.5 = 4,000 people per square km." },
  rescue: { hint: "Density is people divided by area. More people on the same land means higher density.",
    play: { type: "fill", q: "Complete the idea.", text: "Density is people divided by ___. More people on the same land means ___ density.",
      blanks: [ { answer: "area", options: ["area", "height", "weather"] }, { answer: "higher", options: ["higher", "lower", "no"] } ],
      why: "Density is the number of people for each unit of area." } },
  recall: { q: "How do you find population density?", options: ["People divided by area", "Area divided by people", "People plus area"], answer: 0, why: "Density is people per unit of area, so divide people by area." },
  skill: "numbers", pro: "Transport planners use density to decide where a new bus or metro line is worth building."
},
{
  id: "m3", course: "Geographic Information Systems", title: "Stack the map layers",
  hook: "A map can answer 'where do we build a new clinic?' by stacking layers of facts.",
  predict: { q: "Which two layers help you place a clinic?", options: ["Where people live and where clinics are", "Roof colours and street names", "Moon phases"], answer: 0,
    reveal: "Put people and existing clinics on one map and you can see where many people live far from help.", viz: {kind:"steps",items:["People layer","Clinic layer","Stack them","Find gaps"]} },
  ideas: [
    { t: "A layer holds one kind of fact", d: "One layer might hold roads, another rivers, another where people live. Each can be switched on or off." },
    { t: "Overlay to find answers", d: "Stacking layers shows patterns that one map cannot, like crowded areas far from a clinic." },
    { t: "Same place, many questions", d: "The same map can help plan buses, spot flood risk or choose a school site, just by changing the layers." }
  ],
  play: { type: "match", q: "Match each map layer to the question it helps answer.", pairs: [ ["Roads layer", "How do people get there?"], ["Population layer", "How many people live nearby?"], ["Rivers layer", "Where is flood risk?"], ["Schools layer", "Which areas lack a school?"] ],
    why: "Each layer answers a different question. Planners switch them on to match the problem." },
  stretch: { type: "multi", q: "Real twist: you plan a flood warning for a valley. Which layers matter most? Pick all that fit.",
    options: [ { t: "River layer", ok: true }, { t: "Height of the land", ok: true }, { t: "Where people live", ok: true }, { t: "Favourite colours", ok: false }, { t: "Bus fares", ok: false } ],
    why: "Rivers, height and where people live show where water will go and who it affects. Colours and fares do not." },
  rescue: { hint: "A layer holds one kind of fact. Which fact does the question need?",
    play: { type: "pick", q: "Which layer would you switch on to find where floods could reach?", options: [ { t: "Rivers and land height", ok: true, fb: "Yes. Water flows from high to low land." }, { t: "Ice cream shops", ok: false, fb: "They have nothing to do with flooding." }, { t: "Bus stops", ok: false, fb: "Useful for travel, not for water." } ],
      why: "Pick the layer that holds the facts the question needs." } },
  recall: { q: "What does a map layer hold?", options: ["One kind of fact", "All facts at once", "Only roads"], answer: 0, why: "Each layer holds one kind of fact, so you can combine them to answer questions." },
  skill: "making", pro: "Emergency services and councils use map layers to plan flood warnings, clinics and bus routes."
},
{
  id: "m4", course: "Development Geography", title: "One plot, three wishes",
  hook: "A town has one empty plot. One group wants a car park, one a park and one flats. Who decides?",
  predict: { q: "What is the fairest way to start deciding?", options: ["Gather data and hear every group", "Choose whoever shouts loudest", "Pick the cheapest option"], answer: 0,
    reveal: "Good planners gather facts and hear all groups before choosing. Loudest or cheapest can be unfair or unsafe." },
  ideas: [
    { t: "Every choice has a cost", d: "A car park helps drivers, a park helps health and play, flats help people who need homes. Not all fit on one plot." },
    { t: "Use facts, not just opinions", d: "Data on risk, need and cost show what a plot can really handle, such as a flood risk." },
    { t: "Look after people who are not in the room", d: "Children, older people and future residents also use a place, even if they do not speak at meetings." }
  ],
  play: { type: "decide", q: "You are the town planner. Make a fair choice at each step.",
    steps: [ { q: "Three groups want three different uses. How do you start?", options: [
        { t: "Collect data on needs and hear every group", score: 2, fb: "Right. Facts and fairness first." },
        { t: "Pick the cheapest option", score: 1, fb: "Cost matters, but it should not be the only thing." },
        { t: "Choose the loudest group", score: 0, fb: "Loud is not the same as right." } ] },
      { q: "Maps show the plot floods every few years. Someone still wants flats there. What do you do?", options: [
        { t: "Choose a use that handles flooding, like a park that can flood safely", score: 2, fb: "Right. The plot's risk guides its use." },
        { t: "Delay for years", score: 1, fb: "Safe, but the town loses the plot's value." },
        { t: "Build flats anyway", score: 0, fb: "This puts people at known risk." } ] } ],
    why: "Good planning weighs several needs, uses facts about the land and protects people from known risks." },
  stretch: { type: "sort", q: "Real twist: sort each action into fair or unfair planning.", bins: ["Fair process", "Unfair process"],
    cards: [ { t: "Ask children and older people too", bin: 0 }, { t: "Only listen to the biggest company", bin: 1 }, { t: "Publish the flood map", bin: 0 }, { t: "Hide the survey results", bin: 1 }, { t: "Explain why one option won", bin: 0 }, { t: "Decide before asking anyone", bin: 1 } ],
    why: "Fair planning listens widely, shares the facts and explains decisions." },
  rescue: { hint: "Who should be heard when deciding about shared land?",
    play: { type: "pick", q: "Which group should be heard when planning a shared plot?", options: [ { t: "Everyone who will use or be affected by it", ok: true, fb: "Yes. Shared land belongs to many people." }, { t: "Only the group that pays the most", ok: false, fb: "Money is one factor, not the only voice." }, { t: "Only the planner", ok: false, fb: "A planner serves the community." } ],
      why: "Shared places should reflect everyone who uses or is affected by them." } },
  recall: { q: "What should guide the choice for a plot that floods?", options: ["Facts about the flood risk", "Whoever is loudest", "The cheapest plan"], answer: 0, why: "The land's real risk should guide how it is used." },
  skill: "planning", pro: "Town planners weigh needs, costs and risks like this before any plot is built on."
}
] };
window.TRY_LEARN["archaeology"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Archaeology", title: "Context is everything",
  hook: "Two identical coins. One sat in a shop. One lay sealed in a grave. Which one tells a story?",
  predict: { q: "Which coin tells archaeologists more?", options: ["The one found in the grave", "The one from the shop", "Both tell the same"], answer: 0,
    reveal: "The grave shows who owned it, what it sat beside and when it was buried. Where something is found is part of the evidence." },
  ideas: [
    { t: "Context is where and with what", d: "An object's place in the ground, and what lies next to it, tells you how it was used and by whom." },
    { t: "Digging cannot be undone", d: "Once soil is removed, it cannot be put back. So archaeologists record everything as they go." },
    { t: "Lower layers are usually older", d: "Soil builds up over time, so deeper layers are usually older than the ones above them.", viz: {kind:"steps",items:["Dig top layer","Dig deeper","Older finds"]} }
  ],
  play: { type: "order", q: "In a fictional trench, you meet the newest layer first. Put the layers in the order you dig down.", items: ["Topsoil with a modern bottle cap", "A layer of broken roof tiles", "A layer with a clay floor", "A burned hearth at the bottom"],
    why: "Soil builds up on top of older soil, so digging down takes you back in time." },
  stretch: { type: "scene", q: "Real twist: tap the object most likely to be the oldest in the trench.",
    spots: [ { label: "Bottle cap in topsoil", ok: false, fb: "It sits in the top layer, so it is the newest." },
      { label: "Tile in the middle layer", ok: false, fb: "It is older than the cap, but newer than the bottom." },
      { label: "Hearth stones, lowest layer", ok: true, fb: "Yes. The deepest layer is usually the oldest." },
      { label: "Plastic bag, top layer", ok: false, fb: "It is in the newest layer." } ],
    why: "Digging down goes back in time, so the lowest finds are usually the oldest." },
  rescue: { hint: "Soil piles up over time. What does that mean for the bottom layer?",
    play: { type: "fill", q: "Complete the idea.", text: "Deeper layers are usually ___ than layers above them, because soil builds up over ___.",
      blanks: [ { answer: "older", options: ["older", "newer", "wetter"] }, { answer: "time", options: ["time", "water", "colour"] } ],
      why: "New soil settles on top of old soil, so depth usually means age." } },
  recall: { q: "Why does an object's context matter?", options: ["Its place shows how it was used", "It makes the object shiny", "It is cheaper to dig"], answer: 0, why: "Where something lies, and what is beside it, is part of the evidence." },
  skill: "noticing", pro: "Field archaeologists draw and photograph every layer before it is removed, because digging can never be undone."
},
{
  id: "m2", course: "Scientific Methods in Archaeology", title: "A clock inside old bones",
  hook: "Living things take in a special carbon. When they die, it slowly fades at a steady rate. That fading is a clock.",
  predict: { q: "After one half-life, how much of the special carbon is left?", options: ["Half", "None", "All"], answer: 0,
    reveal: "Half-life means the time it takes for half to be gone. After one half-life, half is left.", viz: {kind:"bars",items:[{t:"Start",v:100},{t:"1 half-life",v:50}],unit:"%",hi:1} },
  ideas: [
    { t: "Half-life is a steady clock", d: "Carbon-14 has a half-life of about 5,730 years. Every 5,730 years, half of what remains disappears." },
    { t: "It works on once-living things", d: "Wood, bone, seeds and cloth took in carbon while alive. A stone axe never did, so this clock cannot date it." },
    { t: "The clock starts at death", d: "The amount left tells you how many half-lives passed since the plant or animal died.", viz: {kind:"steps",items:["Dies","Carbon fades","Measure left","Count half-lives"]} }
  ],
  play: { type: "calc", q: "A fictional bone has 25 percent of its carbon-14 left. Using the half-life alone, how old is it, in years?", given: [ { k: "Half-life of carbon-14", v: "5,730 years" }, { k: "Carbon-14 left", v: "25 percent" } ], answer: 11460, tol: 0, unit: "years",
    steps: ["Start at 100 percent. After 1 half-life: 50 percent", "After 2 half-lives: 25 percent", "2 x 5,730 = 11,460 years"], why: "25 percent is two halvings from 100 percent, so two half-lives, which is 11,460 years. Real labs also adjust results, but the halving idea is the same." },
  stretch: { type: "pick", q: "Real twist: which find could be dated with carbon-14?",
    options: [ { t: "A wooden spoon", ok: true, fb: "Yes. Wood came from a living tree." }, { t: "A stone axe", ok: false, fb: "Stone never lived, so it holds no carbon clock." }, { t: "A clay pot, by the clay itself", ok: false, fb: "Clay never lived. Only food residue left inside could be dated." } ],
    why: "Carbon-14 dating only works on things that were once alive." },
  rescue: { hint: "Half-life means half is gone. Start at 100 and halve it.",
    play: { type: "fill", q: "Complete the idea.", text: "After one half-life, ___ of the carbon-14 is left. After two half-lives, one ___ is left.",
      blanks: [ { answer: "half", options: ["half", "all", "none"] }, { answer: "quarter", options: ["quarter", "half", "third"] } ],
      why: "Each half-life halves what is left: 100, 50, 25." } },
  recall: { q: "Which can carbon-14 dating be used on?", options: ["A wooden beam", "A stone axe", "A gold ring"], answer: 0, why: "Only things that were once alive took in carbon-14." },
  skill: "numbers", pro: "Laboratories date seeds, wood and bone for museums and digs using the carbon-14 clock."
},
{
  id: "m3", course: "Fieldwork Basics", title: "The right tool, the right job",
  hook: "A trowel, a sieve, a brush and a tape. Each one saves a different kind of clue.",
  predict: { q: "Why do archaeologists scrape soil in thin layers?", options: ["To spot objects without breaking them", "To dig faster", "To make piles look neat"], answer: 0,
    reveal: "Thin scrapes expose objects gently and show changes in the soil. A big dig can smash things and hide clues." },
  ideas: [
    { t: "Gentle tools save fragile things", d: "Trowels and brushes remove soil in small amounts, so pottery, bone and beads are not broken." },
    { t: "Sieves catch what the eye misses", d: "Loose soil is shaken through a mesh. Beads, seeds and tiny fragments stay on top." },
    { t: "Measure every find", d: "A grid, a tape and a depth reading say exactly where each find lay. Without that, the find loses its story." }
  ],
  play: { type: "match", q: "Match each tool to its job on a dig.", pairs: [ ["Trowel", "Scrape soil in thin layers"], ["Sieve", "Catch small finds in loose soil"], ["Tape and grid", "Record exactly where each find lies"], ["Soft brush", "Clean a delicate find"] ],
    why: "Each tool protects the evidence in a different way." },
  stretch: { type: "spot", q: "Real twist: tap the find-log lines that are not good enough.",
    lines: [ { t: "Find 7: bead, square B3, depth 40 cm", bad: false, fb: "Complete: what, where and how deep." },
      { t: "Find 8: bone, square B3, depth not noted", bad: true, fb: "Without depth, the layer is unknown." },
      { t: "Find 9: coin, square B4, depth 35 cm", bad: false, fb: "Complete." },
      { t: "Find 10: shell, somewhere near the tree", bad: true, fb: "'Near the tree' cannot be mapped or checked." } ],
    why: "Every find needs its square and its depth. A vague place means a lost story." },
  rescue: { hint: "Which tool is gentle enough for a fragile find?",
    play: { type: "pick", q: "Which tool cleans a delicate find?", options: [ { t: "A soft brush", ok: true, fb: "Yes. It lifts dirt without scratching." }, { t: "A sieve", ok: false, fb: "A sieve sorts loose soil, it does not clean a find." }, { t: "A tape measure", ok: false, fb: "A tape measures place, it does not clean." } ],
      why: "A soft brush cleans without damage." } },
  recall: { q: "What two things should every find log have?", options: ["Square and depth", "Colour and price", "Weight and name"], answer: 0, why: "The square and the depth say exactly where a find lay." },
  skill: "making", pro: "Dig teams log every find with its square and depth so the site can be rebuilt on paper later."
},
{
  id: "m4", course: "Heritage and Archaeology Ethics", title: "Dig or build?",
  hook: "Builders find old pottery under a planned school playground. Build on time or stop?",
  predict: { q: "What should happen when workers find old pottery?", options: ["Pause and call experts", "Keep digging quickly", "Hide it"], answer: 0,
    reveal: "Stopping protects the find and its context. Experts can record it before anything is moved." },
  ideas: [
    { t: "A site can only be dug once", d: "Digging removes the evidence. Old places cannot be replaced, so care comes first." },
    { t: "Experts record before moving", d: "They draw, photograph and measure first. A recorded site still tells its story, even if the place changes.", viz: {kind:"steps",items:["Draw","Photograph","Measure","Then move it"]} },
    { t: "Trade-offs are real", d: "Schools and roads matter too. Options like recording, protecting or redesigning help both sides." }
  ],
  play: { type: "decide", q: "You are the site manager. Pick the best response at each step.",
    steps: [ { q: "Workers find pottery in the soil. What is the first step?", options: [
        { t: "Stop work in that spot and tell the manager", score: 2, fb: "Right. Protect the find and the place first." },
        { t: "Keep going and decide later", score: 1, fb: "More digging may destroy the evidence." },
        { t: "Pick up pieces as souvenirs", score: 0, fb: "Moving pieces loses their place and their story." } ] },
      { q: "Experts say the site is small but important. The school needs space. What now?", options: [
        { t: "Record it carefully, then adjust the plan or protect the key area", score: 2, fb: "Right. This respects both the past and the school." },
        { t: "Cancel the school for good", score: 1, fb: "This may be too much if other options exist." },
        { t: "Cover it up and say nothing", score: 0, fb: "Hiding the find is dishonest." } ] } ],
    why: "Protect, record, then look for a solution that respects the past and present." },
  stretch: { type: "multi", q: "Real twist: which actions protect a find? Pick all that do.",
    options: [ { t: "Leave it where it lies until it is recorded", ok: true }, { t: "Photograph it with a scale", ok: true }, { t: "Scrub it with a hard brush", ok: false }, { t: "Take it home to study", ok: false }, { t: "Note the exact spot", ok: true } ],
    why: "Leave, photograph and note the spot. Scrubbing or taking things away destroys the context." },
  rescue: { hint: "The first step is to stop and protect, not to dig more.",
    play: { type: "pick", q: "You see an old pot sticking out of the soil. What first?", options: [ { t: "Stop and tell the person in charge", ok: true, fb: "Yes. They can bring the right experts." }, { t: "Pull it out to see it better", ok: false, fb: "Pulling can break it and lose its context." }, { t: "Cover it again and forget it", ok: false, fb: "It should be reported, not hidden." } ],
      why: "Stop, protect and tell someone who can bring experts." } },
  recall: { q: "What should you do first when you find something old?", options: ["Stop and tell someone", "Dig it out fast", "Clean it with water"], answer: 0, why: "Stopping protects the find and its place for experts to record." },
  skill: "planning", pro: "Heritage officers and builders often work together so new buildings and old sites can both be protected."
}
] };
window.TRY_LEARN["social-work"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Social Work", title: "Start with strengths",
  hook: "A family has a hard month. Do you start with what is wrong, or with what they can already do?",
  predict: { q: "Where does a social worker begin?", options: ["With the family's strengths and goals", "With a list of faults", "By deciding for them"], answer: 0,
    reveal: "People grow from what they can already do. Starting with strengths builds trust and finds help already nearby." },
  ideas: [
    { t: "Strengths come first", d: "Skills, friends, neighbours and hopes are all strengths. Support builds on them instead of ignoring them." },
    { t: "The person is the expert on their life", d: "Ask what they want. A plan they chose is more likely to work than one handed to them." },
    { t: "Basic needs come before big plans", d: "Food, safe housing and health come first. Hard to plan a future while the heating is off." }
  ],
  play: { type: "sort", q: "Sort each item for a fictional family: strength or need?", bins: ["Strength", "Need"],
    cards: [ { t: "Neighbours who help with childcare", bin: 0 }, { t: "Safe heating for winter", bin: 1 }, { t: "Mum is good at organising", bin: 0 }, { t: "Food for this week", bin: 1 }, { t: "A teen who coaches young footballers", bin: 0 }, { t: "A school place for the youngest", bin: 1 } ],
    why: "Strengths are what the family can already draw on. Needs are what support must help with." },
  stretch: { type: "pick", q: "Real twist: a father says he wants a job more than anything. What does a social worker do first?",
    options: [ { t: "Ask what skills he has and what kind of work he wants", ok: true, fb: "Yes. His goals and strengths lead the plan." }, { t: "Choose a job for him and book it", ok: false, fb: "The plan should be his, not handed to him." }, { t: "Tell him jobs are hard to find", ok: false, fb: "This takes hope away and helps nobody." } ],
    why: "Good support starts with the person's goals and what they can already do." },
  rescue: { hint: "Start with what the family wants, not with what you have decided.",
    play: { type: "fill", q: "Complete the idea.", text: "Start by asking what the family ___, and build on what they can already ___.",
      blanks: [ { answer: "wants", options: ["wants", "owes", "hides"] }, { answer: "do", options: ["do", "buy", "avoid"] } ],
      why: "A plan built on their goals and strengths is more likely to work." } },
  recall: { q: "Where does good support begin?", options: ["With strengths and goals", "With a list of mistakes", "With a ready-made plan"], answer: 0, why: "Strengths and goals give a plan the person owns." },
  skill: "people", pro: "Social workers in schools, hospitals and councils begin by asking people what they want and what already works."
},
{
  id: "m2", course: "Communication Skills", title: "Listening well",
  hook: "A teen sits silent in your office. What you say in the first minute decides if they talk at all.",
  predict: { q: "What helps most when someone does not want to talk?", options: ["Calm listening and open questions", "A list of rules", "Telling them what to do"], answer: 0,
    reveal: "Calm listening shows you care. Open questions give them space to start in their own way." },
  ideas: [
    { t: "Open questions invite stories", d: "'What has this week been like?' gets more than 'Are you okay?'. People can answer in their own way." },
    { t: "Reflect back what you heard", d: "Say it in your own words, such as 'It sounds like mornings are hard'. It shows you were listening." },
    { t: "Give silence room", d: "A pause is not empty. People often say the most important thing after a quiet moment." }
  ],
  play: { type: "order", q: "Put a good first conversation in order.", items: ["Greet and say who you are", "Explain why you are here and what stays private", "Ask an open question and listen", "Say back what you heard", "Agree the next step together"],
    why: "Trust first, then listening, then a shared plan. Skipping straight to advice often shuts the person down." },
  stretch: { type: "pick", q: "Real twist: a teen says 'Nothing is working at home.' Which reply shows real listening?",
    options: [ { t: "That sounds heavy. What has been the hardest part?", ok: true, fb: "Yes. It reflects the feeling and invites more." }, { t: "Everyone has problems. Cheer up.", ok: false, fb: "It dismisses what they said." }, { t: "Here is what you should do, step one...", ok: false, fb: "Advice too early closes the person down." } ],
    why: "Reflect the feeling, then ask an open question." },
  rescue: { hint: "Each skill has one job. Match the skill with its job.",
    play: { type: "match", q: "Match each listening skill to what it does.", pairs: [ ["Open question", "Invites a full answer"], ["Reflecting", "Says back what you heard"], ["Silence", "Gives time to think"], ["Early advice", "Can close the person down"] ],
      why: "Open questions, reflecting and silence build trust. Early advice breaks it." } },
  recall: { q: "What does reflecting do?", options: ["Shows you heard them", "Changes the subject", "Ends the chat"], answer: 0, why: "Saying back what you heard shows the person they were listened to." },
  skill: "words", pro: "Counsellors, nurses and teachers use reflecting and open questions every day to build trust fast."
},
{
  id: "m3", course: "Practice Skills for Social Work", title: "Make the budget add up",
  hook: "A family earns 900 a month. Rent, food and bills come first. How much is left for shoes?",
  predict: { q: "Costs add up to more than income. What is true?", options: ["There is a gap to solve", "Everything is fine", "Income can be ignored"], answer: 0,
    reveal: "When costs exceed income there is a gap. A plan looks for support or ways to close it." },
  ideas: [
    { t: "Count income and must-pay costs", d: "Add income. Then add costs that must be paid, like rent, food and bills. Everything else comes after." },
    { t: "Find the gap or the spare", d: "Income minus costs is what is left. If it is negative, there is a gap that needs a plan.", viz: {kind:"steps",items:["Income","Minus costs","What is left"]} },
    { t: "Plan around the gap", d: "Support services, repayment plans or cheaper options can close a gap. Choose with the family, not for them." }
  ],
  play: { type: "calc", q: "A fictional family earns 900 a month. Find what is left after the must-pay costs.", given: [ { k: "Income", v: "900" }, { k: "Rent", v: "400" }, { k: "Food", v: "250" }, { k: "Bills", v: "120" } ], answer: 130, tol: 0, unit: "per month",
    steps: ["Add the costs: 400 + 250 + 120 = 770", "Income minus costs: 900 - 770 = 130"], why: "770 goes on must-pay costs, so 130 is left for everything else." },
  stretch: { type: "estimate", q: "Real twist: costs rise to 980 a month and income stays 900. Slide to the monthly gap.", min: 0, max: 300, step: 10, unit: "per month", start: 150, answer: [80, 80],
    why: "980 - 900 = 80. The family is 80 short each month and needs a plan." },
  rescue: { hint: "Add the costs first, then subtract them from income.",
    play: { type: "pick", q: "Income is 500 and costs are 450. What is left?", options: [ { t: "50", ok: true, fb: "Yes. 500 - 450 = 50." }, { t: "950", ok: false, fb: "That adds the numbers. You need to subtract." }, { t: "450", ok: false, fb: "That is the cost, not the amount left." } ],
      why: "What is left is income minus costs." } },
  recall: { q: "How do you find what is left each month?", options: ["Income minus costs", "Costs minus rent", "Income plus costs"], answer: 0, why: "Subtract the must-pay costs from income to see what is left." },
  skill: "numbers", pro: "Debt advisers and support workers use simple budgets like this to find where help is needed."
},
{
  id: "m4", course: "Practice Skills for Social Work", title: "Privacy and trust",
  hook: "A parent asks what their teen told you. Do you tell them?",
  predict: { q: "What makes a teen trust a helper with their story?", options: ["Clear, honest rules about privacy", "Promises that nothing is ever shared", "Telling their parents everything"], answer: 0,
    reveal: "Honest rules build trust. A promise you may need to break, like 'never share', is not honest." },
  ideas: [
    { t: "Say the privacy rules early", d: "Explain that what is said stays private, except when someone could be in serious danger. People can then choose what to share." },
    { t: "Do not promise what you cannot keep", d: "'Everything stays secret, always' is a promise a helper may have to break. Honest limits are better than false comfort." },
    { t: "Include the person in decisions", d: "If something must be shared, tell the person first and explain why. Their voice still matters.", viz: {kind:"steps",items:["Tell them first","Explain why","Then share"]} }
  ],
  play: { type: "decide", q: "You are a school social worker. Choose the best words at each step.",
    steps: [ { q: "You start with a new student. How do you explain privacy?", options: [
        { t: "Private, unless someone is in serious danger, and I will tell you first", score: 2, fb: "Right. Clear, honest and kind." },
        { t: "I will tell your parents everything", score: 1, fb: "Honest, but it stops teens from talking at all." },
        { t: "Everything is totally secret, always", score: 0, fb: "You might have to break it, and that breaks trust." } ] },
      { q: "A parent asks what the student said about school. What do you say?", options: [
        { t: "I follow the privacy rules, and I can set up a meeting with your teen there", score: 2, fb: "Right. Private by default, with a path to talk together." },
        { t: "Give a short version, it seems harmless", score: 0, fb: "Even small details break the promise." },
        { t: "Say nothing and walk off", score: 1, fb: "Private, but unkind and it leaves the parent in the dark." } ] } ],
    why: "Clear rules at the start, and a kind refusal later, keep trust and keep people safe." },
  stretch: { type: "spot", q: "Real twist: tap the lines that are poor promises for a helper to make.",
    lines: [ { t: "What you tell me stays private, with a few clear exceptions.", bad: false, fb: "Honest about limits." },
      { t: "I will never tell anyone, whatever happens.", bad: true, fb: "A helper cannot promise this if someone is in serious danger." },
      { t: "If I must share something, I will tell you first.", bad: false, fb: "This respects the person." },
      { t: "I will explain who I would tell and why.", bad: false, fb: "This is clear and fair." } ],
    why: "A promise should be one you can keep. Honest limits build lasting trust." },
  rescue: { hint: "Which promise is honest about its limits?",
    play: { type: "pick", q: "Which sentence is the most honest about privacy?", options: [ { t: "This stays private unless someone is in serious danger", ok: true, fb: "Yes. It names the limit clearly." }, { t: "I will never tell a soul", ok: false, fb: "A promise that may need to be broken." }, { t: "I cannot say what happens", ok: false, fb: "Too vague to build trust." } ],
      why: "State the limits clearly and kindly at the start." } },
  recall: { q: "Why not promise total secrecy?", options: ["You may have to break it", "It is too slow", "It costs money"], answer: 0, why: "A promise you may need to break harms trust more than an honest limit." },
  skill: "people", pro: "School and hospital social workers explain privacy limits at the first meeting so trust holds later."
}
] };
window.TRY_LEARN["islamic-studies"] = { v: 1, missions: [
{
  id: "m1", course: "Arabic Language", title: "Roots that unlock words",
  hook: "Kitab, katib, maktaba. Three words, one hidden pattern. Can you spot it?",
  predict: { q: "The root k-t-b is about writing. What might 'maktaba' mean?", options: ["A library, a place for books", "A river", "A kind of fruit"], answer: 0,
    reveal: "Maktaba means a library or bookshop. The root k-t-b gives the idea of writing, and the pattern adds 'a place for it'." },
  ideas: [
    { t: "Many words grow from a root", d: "Arabic words are often built on three consonants that carry the core meaning, like k-t-b for writing." },
    { t: "Patterns add the role", d: "Katib is a writer, kitab is a book and maktab is an office or desk. The pattern around the root changes the job of the word." },
    { t: "Learn one root, unlock many words", d: "Once you know a root, new words that share it stop feeling brand new." }
  ],
  play: { type: "match", q: "These words all come from the root k-t-b (writing). Match each word to its meaning.", pairs: [ ["kitab", "book"], ["katib", "writer"], ["maktaba", "library"], ["maktab", "office or desk"] ],
    why: "One root, four jobs: the thing written, the person who writes, the place of books and the place of writing." },
  stretch: { type: "pick", q: "Real twist: the root d-r-s is about studying. What does 'madrasa' most likely mean?",
    options: [ { t: "A place of study, a school", ok: true, fb: "Yes. The pattern 'ma-' adds 'a place for', like in maktab." }, { t: "A kind of fruit", ok: false, fb: "Nothing in the root points to food." }, { t: "A journey", ok: false, fb: "Journeys come from a different root." } ],
    why: "Know the root and the pattern, and you can often guess a new word's meaning." },
  rescue: { hint: "Words from one root share one core idea.",
    play: { type: "fill", q: "Complete the idea.", text: "Words that share a ___ share a core ___.",
      blanks: [ { answer: "root", options: ["root", "colour", "page"] }, { answer: "meaning", options: ["meaning", "sound", "size"] } ],
      why: "A root carries the core meaning. Patterns decide the role of the word." } },
  recall: { q: "What does the root k-t-b stand for?", options: ["Writing", "Travelling", "Eating"], answer: 0, why: "K-t-b is the root of writing, which gives kitab, katib and maktaba." },
  skill: "words", pro: "Translators and language teachers use roots to guess new words and to see how related words connect."
},
{
  id: "m2", course: "Islamic History", title: "Year 1 of the calendar",
  hook: "The Islamic calendar starts at year 1. What happened then, and when is that on a CE timeline?",
  predict: { q: "What event marks year 1 of the Hijri calendar?", options: ["The Hijra, the move from Mecca to Medina", "The founding of Baghdad", "A great battle"], answer: 0,
    reveal: "The Hijri calendar starts with the Hijra, in 622 CE. It is counted from that move to Medina." },
  ideas: [
    { t: "The Hijri calendar starts with the Hijra", d: "Year 1 of the Hijri calendar began in 622 CE. It counts from the move of the early Muslim community to Medina." },
    { t: "Dated events are anchors", d: "Historians place events on a timeline using dates like 622 CE or 750 CE, then ask what led to what." },
    { t: "Periods follow one another", d: "The early Muslim community, then the Umayyad dynasty from 661 CE, then the Abbasid dynasty from 750 CE.", viz: {kind:"steps",items:["Hijra 622 CE","Umayyad 661 CE","Abbasid 750 CE"]} }
  ],
  play: { type: "order", q: "Put these events in order, earliest first.", items: ["The Hijra to Medina, 622 CE", "The Umayyad dynasty begins, 661 CE", "The Abbasid dynasty begins, 750 CE", "Baghdad grows as a centre of learning, 9th century"],
    why: "622 CE, 661 CE, 750 CE and then the 9th century. Placing events in order shows how each period led to the next." },
  stretch: { type: "calc", q: "Real twist: how many years passed between the Hijra and the start of the Abbasid dynasty?", given: [ { k: "The Hijra", v: "622 CE" }, { k: "Abbasid dynasty begins", v: "750 CE" } ], answer: 128, tol: 0, unit: "years",
    steps: ["Both dates are CE, so subtract", "750 - 622 = 128"], why: "750 - 622 gives 128 years between the two dates." },
  rescue: { hint: "In CE, bigger numbers are later.",
    play: { type: "pick", q: "Which came first?", options: [ { t: "622 CE", ok: true, fb: "Yes. It has the smaller number, so it is earlier." }, { t: "750 CE", ok: false, fb: "This is 128 years after 622 CE." }, { t: "They were the same year", ok: false, fb: "The numbers are different." } ],
      why: "In CE, a smaller number is earlier." } },
  recall: { q: "Which year does the Hijri calendar start from?", options: ["622 CE", "750 CE", "1 CE"], answer: 0, why: "The Hijri calendar is counted from the Hijra, in 622 CE." },
  skill: "planning", pro: "Historians, museum curators and teachers use timelines like this to explain how one period led to the next."
},
{
  id: "m3", course: "Islamic Texts and Interpretation", title: "Read the whole passage",
  hook: "Cut one sentence out of a long speech and it can seem to mean the opposite.",
  predict: { q: "What helps most when you read a quoted line?", options: ["Reading what comes before and after", "Using only that sentence", "Asking a stranger online"], answer: 0,
    reveal: "The surrounding text shows what the line is about. A sentence alone can be misread." },
  ideas: [
    { t: "Context is who, when and to whom", d: "A line belongs to a situation. Knowing who spoke, when and to whom changes what it means.", viz: {kind:"steps",items:["Who spoke","When","To whom"]} },
    { t: "Language matters", d: "A word can have more than one meaning. Scholars study the original language and compare careful translations." },
    { t: "Learn from qualified teachers", d: "Careful readers check with trained teachers and reliable sources. A post online is not enough." }
  ],
  play: { type: "multi", q: "Which help you read a text carefully? Pick all that do.",
    options: [ { t: "What comes before and after the line", ok: true }, { t: "The language it was written in", ok: true }, { t: "The first meaning that comes to mind", ok: false }, { t: "How popular the post is", ok: false }, { t: "Who it was said to, and when", ok: true } ],
    why: "Context, language and audience guide a careful reading. Popularity and first impressions do not." },
  stretch: { type: "spot", q: "Real twist: tap the line that shows careless reading.",
    lines: [ { t: "I checked the full passage before I judged it.", bad: false, fb: "This is careful reading." },
      { t: "I only read one sentence on a meme.", bad: true, fb: "A meme cuts out the context, so it can mislead." },
      { t: "I asked what the word meant in that period.", bad: false, fb: "This checks the language." },
      { t: "I compared two careful translations.", bad: false, fb: "This guards against mistakes." } ],
    why: "A meme or a cut line leaves out the context, which is where the meaning lives." },
  rescue: { hint: "Where does a line get its meaning? From what surrounds it.",
    play: { type: "pick", q: "Why read the whole passage?", options: [ { t: "The surrounding text shows what a line means", ok: true, fb: "Yes. Meaning lives in context." }, { t: "Short lines are always wrong", ok: false, fb: "Short lines can be right, but they need context." }, { t: "Long text is more correct", ok: false, fb: "Length does not make something correct." } ],
      why: "Context shows what a line is about." } },
  recall: { q: "What do careful readers check before judging a line?", options: ["The context", "The font", "The likes"], answer: 0, why: "The context shows what a line was about and who it was for." },
  skill: "noticing", pro: "Teachers and researchers who study religious texts always check the full passage and the original language."
},
{
  id: "m4", course: "Comparative Religion", title: "Check before you share",
  hook: "A friend shares a dramatic post that claims to quote a scholar. Do you forward it?",
  predict: { q: "What is a good first move with a dramatic quote?", options: ["Check a reliable source first", "Share it fast, it feels true", "Ignore all quotes"], answer: 0,
    reveal: "A quick check takes a minute and can stop a false claim from spreading. Feeling true is not the same as being true." },
  ideas: [
    { t: "Pause before sharing", d: "Strong feelings make us share fast. A short pause to check a source is respectful to everyone who reads it.", viz: {kind:"steps",items:["Pause","Check a source","Then share"]} },
    { t: "Reliable sources have names", d: "Look for books, scholars and institutions that give their sources. Posts with no author are weak evidence." },
    { t: "Correct kindly", d: "If a friend shares something false, explain with a source and ask them to remove it. Shaming them does not help." }
  ],
  play: { type: "decide", q: "A friend shares a dramatic quote in a group chat. Make good choices.",
    steps: [ { q: "The quote has no source and feels very powerful. What do you do first?", options: [
        { t: "Ask where it comes from and check a reliable source", score: 2, fb: "Right. Check before you pass it on." },
        { t: "Say it is fake without checking", score: 1, fb: "You might be right, but you did not check." },
        { t: "Share it too, it feels true", score: 0, fb: "A feeling is not evidence." } ] },
      { q: "You find that the quote is wrong. How do you tell your friend?", options: [
        { t: "Kindly share the source and suggest removing the post", score: 2, fb: "Right. Clear, kind and useful." },
        { t: "Say nothing", score: 1, fb: "The false post stays up and keeps spreading." },
        { t: "Shame them in the group chat", score: 0, fb: "Public shaming hurts people and makes them defensive." } ] } ],
    why: "Check first, then correct with kindness and a source. Both are part of being respectful and honest." },
  stretch: { type: "scene", q: "Real twist: tap the two best places to check a claim about Islamic history.",
    spots: [ { label: "Scholarly book on the shelf", ok: true, fb: "Yes. It names its sources and was reviewed." },
      { label: "An anonymous post on a phone", ok: false, fb: "No author, no source, no way to check." },
      { label: "A poster with no author", ok: false, fb: "A poster with nobody behind it is weak evidence." },
      { label: "A teacher in the office", ok: true, fb: "Yes. A trained teacher can guide you to reliable sources." } ],
    why: "Look for named authors, sources and trained guidance. Anonymous posts and posters are weak evidence." },
  rescue: { hint: "What is better evidence: a named book or a post with no author?",
    play: { type: "pick", q: "Which is the strongest source to check a quote?", options: [ { t: "A book that names its sources", ok: true, fb: "Yes. You can follow its sources." }, { t: "A post with many likes", ok: false, fb: "Likes measure attention, not truth." }, { t: "A post with no author", ok: false, fb: "No author means nobody is responsible." } ],
      why: "Named sources let others check the claim." } },
  recall: { q: "What is a good first step before sharing a quote?", options: ["Check a reliable source", "Add a caption", "Delete the chat"], answer: 0, why: "A quick check stops false claims from spreading." },
  skill: "arguing", pro: "Journalists, teachers and librarians check a quote's source before they share it."
}
] };
window.TRY_LEARN["library-science"] = { v: 1, missions: [
{
  id: "m1", course: "Introduction to Information Science", title: "From data to knowledge",
  hook: "'37' is just a number. 'The bus takes 37 minutes' is useful. What changed?",
  predict: { q: "What turns the number 37 into something useful?", options: ["Context that gives it meaning", "A bigger font", "More digits"], answer: 0,
    reveal: "Context tells you what the number means. 37 minutes on a bus is information. 37 alone is only data.", viz: {kind:"steps",items:["Data","Context","Information","Knowledge"]} },
  ideas: [
    { t: "Data is raw facts", d: "Numbers, words and dates on their own are data. They are the raw material." },
    { t: "Information is data with meaning", d: "Add context, like what was measured and for what, and data becomes information people can use." },
    { t: "Knowledge is knowing what to do", d: "Knowledge uses information to decide. 'The bus takes 37 minutes, so I leave 40 minutes early.'" }
  ],
  play: { type: "match", q: "Match each word to its meaning.", pairs: [ ["Data", "37"], ["Information", "The bus takes 37 minutes"], ["Knowledge", "Leave 40 minutes early to arrive on time"], ["Metadata", "Data about data, like when a file was made"] ],
    why: "Raw facts become information with context, then knowledge when you act on them. Metadata describes the data itself." },
  stretch: { type: "sort", q: "Real twist: sort each item into raw data or information.", bins: ["Data", "Information"],
    cards: [ { t: "42", bin: 0 }, { t: "Class 9B has 42 students", bin: 1 }, { t: "12 June", bin: 0 }, { t: "The library closes on 12 June", bin: 1 }, { t: "850", bin: 0 }, { t: "The book is on shelf 850", bin: 1 } ],
    why: "A bare number or date is data. Adding what it measures or what it is for turns it into information." },
  rescue: { hint: "Information answers 'what does this number mean?'",
    play: { type: "pick", q: "Which one is information, not just data?", options: [ { t: "The library opens at 9 am", ok: true, fb: "Yes. It says what the number is about." }, { t: "9", ok: false, fb: "A bare number has no meaning yet." }, { t: "am", ok: false, fb: "A fragment with no context." } ],
      why: "Context turns data into information." } },
  recall: { q: "What turns data into information?", options: ["Context and meaning", "More numbers", "A bigger screen"], answer: 0, why: "Meaning and context make raw data useful to a reader." },
  skill: "systems", pro: "Librarians and data teams turn raw records into information people can search, trust and use."
},
{
  id: "m2", course: "Cataloguing and Classification", title: "Same topic, same shelf",
  hook: "A library holds 50,000 books. How does anyone find the one on volcanoes?",
  predict: { q: "Why give every book a classification number?", options: ["So books on one topic sit together", "So the newest books are always first", "So every book gets its own colour"], answer: 0,
    reveal: "Books on the same topic get nearby numbers, so they sit side by side on the shelf and are easy to find." },
  ideas: [
    { t: "Numbers group topics", d: "A classification system gives each subject a code. Books on the same subject get similar codes and sit near each other." },
    { t: "Big groups, then small groups", d: "In the Dewey system, 500s are science and maths, 700s are arts, 800s are literature and 900s are history and geography." },
    { t: "Same rule everywhere", d: "If every library uses the same system, readers can find books in any library without learning a new map." }
  ],
  play: { type: "match", q: "Match each subject to its Dewey group.", pairs: [ ["Maths and chemistry", "The 500s"], ["Painting and music", "The 700s"], ["Poetry and novels", "The 800s"], ["History and travel", "The 900s"] ],
    why: "Maths and chemistry are 500s, arts are 700s, literature is 800s and history and travel are 900s." },
  stretch: { type: "pick", q: "Real twist: a book on building robots arrives. Which Dewey group is the best fit?",
    options: [ { t: "The 600s, technology", ok: true, fb: "Yes. Building machines is applied technology." }, { t: "The 800s, literature", ok: false, fb: "Literature is poems, plays and novels." }, { t: "The 900s, history and geography", ok: false, fb: "The book is not about past events or places." } ],
    why: "Classification follows the main subject of the book, and building machines belongs to technology." },
  rescue: { hint: "Same topic means nearby numbers.",
    play: { type: "fill", q: "Complete the idea.", text: "Books on the same topic get nearby ___, so they sit ___ on the shelf.",
      blanks: [ { answer: "numbers", options: ["numbers", "colours", "prices"] }, { answer: "together", options: ["together", "apart", "high"] } ],
      why: "A shared system puts related books side by side." } },
  recall: { q: "Why do libraries classify books?", options: ["To shelve related books together", "To make books heavier", "To hide old books"], answer: 0, why: "Classification groups books by topic so readers find them fast." },
  skill: "planning", pro: "Librarians in schools and universities classify new books the same way so readers find them quickly."
},
{
  id: "m3", course: "Information Skills and Databases", title: "Search like a pro",
  hook: "A search for 'cats and dogs' gives you pages. A smarter search gives you the right ones.",
  predict: { q: "Which search gives the fewest results: cats AND dogs, or cats OR dogs?", options: ["cats AND dogs", "cats OR dogs"], answer: 0,
    reveal: "AND needs both words on the page, so fewer pages match. OR accepts either word, so more pages match." },
  ideas: [
    { t: "AND narrows", d: "'cats AND dogs' finds only pages with both words. Each extra AND word gives fewer, tighter results.", viz: {kind:"bars",items:[{t:"Cats",v:40},{t:"Dogs",v:30},{t:"Both",v:10}],unit:"pages",hi:2} },
    { t: "OR widens", d: "'cats OR dogs' finds pages with either word. It is useful when words mean the same thing." },
    { t: "NOT removes", d: "'cats NOT dogs' removes pages that mention dogs. Use it to cut out a topic you do not want." }
  ],
  play: { type: "calc", q: "40 pages mention cats and 30 mention dogs. 10 of the pages mention both. How many pages match cats OR dogs?", given: [ { k: "Pages that mention cats", v: "40" }, { k: "Pages that mention dogs", v: "30" }, { k: "Pages that mention both", v: "10" } ], answer: 60, tol: 0, unit: "pages",
    steps: ["Add cats and dogs: 40 + 30 = 70", "The 10 pages about both were counted twice, so subtract: 70 - 10 = 60"], why: "OR counts every page with either word once, so 60 pages match." },
  stretch: { type: "pick", q: "Real twist: with the same numbers, how many pages match cats NOT dogs?",
    options: [ { t: "30", ok: true, fb: "Yes. 40 cat pages minus the 10 that also mention dogs is 30." }, { t: "40", ok: false, fb: "That counts the 10 pages that mention dogs too." }, { t: "10", ok: false, fb: "10 is the pages about both, which NOT removes." } ],
    why: "NOT removes the overlap, so 40 - 10 = 30 pages." },
  rescue: { hint: "AND is both, OR is either, NOT is removing.",
    play: { type: "match", q: "Match each search word to what it does.", pairs: [ ["AND", "Both words must appear"], ["OR", "Either word can appear"], ["NOT", "Removes pages with that word"], ["Quote marks", "Match an exact phrase"] ],
      why: "These four tools are the core of smart searching." } },
  recall: { q: "Which word narrows a search?", options: ["AND", "OR", "Also"], answer: 0, why: "AND needs both words, so it returns fewer, tighter results." },
  skill: "numbers", pro: "Researchers and librarians use search operators every day to find the right articles among millions."
},
{
  id: "m4", course: "Information Ethics", title: "Who gets to know?",
  hook: "A relative asks the librarian which books you borrowed. Should the librarian say?",
  predict: { q: "Who may see a reader's borrowing history?", options: ["Only the reader, unless they agree", "Any relative who asks", "Anyone in the library"], answer: 0,
    reveal: "What someone reads is private. Libraries protect it so people can explore ideas freely." },
  ideas: [
    { t: "Reading is private", d: "If people feared being watched, they would avoid books on health, beliefs or problems they need. Privacy protects curiosity." },
    { t: "Offer many views", d: "A balanced collection offers different views, within the library's rules. Choose books by fit and quality, not personal dislike." },
    { t: "Protect personal records", d: "Names, ID numbers and borrowing lists are personal. Keep them locked and share only what is needed." }
  ],
  play: { type: "decide", q: "You are the librarian. Choose the best response at each step.",
    steps: [ { q: "A relative asks what a reader borrowed. What do you say?", options: [
        { t: "Borrowing records are private. I cannot share them.", score: 2, fb: "Right. The reader's privacy comes first." },
        { t: "Hint with a wink", score: 1, fb: "A hint still shares the answer." },
        { t: "Tell them, since they are family", score: 0, fb: "Family is not the reader's permission." } ] },
      { q: "A student asks for a book with a view you disagree with. It fits the library's rules. What do you do?", options: [
        { t: "Keep it available and add other views beside it", score: 2, fb: "Right. Readers can compare and choose." },
        { t: "Put it on a high shelf", score: 1, fb: "It is still a quiet way of limiting access." },
        { t: "Remove it because you disagree", score: 0, fb: "Personal dislike is not a fair reason to take a book from readers." } ] } ],
    why: "Protect what people read and offer balanced views within the library's rules. Readers can then think for themselves." },
  stretch: { type: "scene", q: "Real twist: tap the two items the library must keep private.",
    spots: [ { label: "A reader's borrowing history", ok: true, fb: "Yes. What someone reads is private." },
      { label: "The opening hours poster", ok: false, fb: "This is public information for everyone." },
      { label: "Member cards with names", ok: true, fb: "Yes. Names and ID numbers are personal." },
      { label: "The new books display", ok: false, fb: "This is public." } ],
    why: "Personal records stay private. Public notices and displays are for everyone." },
  rescue: { hint: "Would the reader want others to see this? If not, it stays private.",
    play: { type: "pick", q: "Which is private library information?", options: [ { t: "A reader's list of borrowed books", ok: true, fb: "Yes. It shows what a person reads." }, { t: "The library's opening hours", ok: false, fb: "Public by design." }, { t: "The name of the library", ok: false, fb: "Public." } ],
      why: "Personal records are private. Public information is open." } },
  recall: { q: "Who may see a reader's borrowing history?", options: ["Only the reader, unless they agree", "Anyone who asks", "All other readers"], answer: 0, why: "Borrowing records belong to the reader." },
  skill: "people", pro: "Librarians in schools and cities protect reader privacy as a core duty of the job."
}
] };
