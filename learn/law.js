/* Learning missions: law faculty (9 majors, 4 missions each). */
window.TRY_LEARN = window.TRY_LEARN || {};

window.TRY_LEARN["law"] = { v: 1, missions: [
{
 id: "m1", course: "Introduction to law", title: "Why rules exist",
 hook: "A football match where every player makes up their own rules. What happens in the first five minutes?",
 predict: { q: "A game has no shared rules at all. What goes wrong first?", options: ["The game gets faster", "Players cannot agree on what is fair"], answer: 1, reveal: "With no shared rules, every dispute becomes a fight. Laws give a society one set of rules that everyone can check." },
 ideas: [
  { t: "Rules are shared", d: "A law is a rule written down for everyone, so people know what to expect before they act." },
  { t: "Rules apply to all", d: "A fair law treats the same case the same way, whoever the person is." },
  { t: "Rules can change", d: "Societies change laws through set steps, so new problems can get new rules." }
 ],
 play: { type: "pick", q: "A school rule says phones stay in bags during lessons. What makes it work like a fair law?", options: [
  { t: "Teachers enforce it only on students they dislike", ok: false, fb: "A rule used on some people and not others is not fair." },
  { t: "It is written, announced and applies to every student", ok: true, fb: "Known in advance and equal for all. That is the core of a fair rule." },
  { t: "Each teacher invents a new version every day", ok: false, fb: "If the rule keeps shifting, nobody can know what to expect." }
 ], why: "A fair rule is known before you act and applies equally. Without those two things it is just someone's mood." },
 stretch: { type: "scene", q: "A school hall is voting on a new rule. Tap what best protects fairness.", spots: [
  { label: "Rule list on notice board", ok: true, fb: "Open and readable: everyone can see the rule before the vote." },
  { label: "Teacher whispers to one kid", ok: false, fb: "Private advice to one person is not equal treatment." },
  { label: "Same sign-up sheet for all", ok: true, fb: "Everyone gets the same chance to speak, so it is fair." },
  { label: "Locked door, secret meeting", ok: false, fb: "Secret decisions cannot be checked or challenged." }
 ], why: "Open information and equal chances to take part are how rules stay fair when many people share them." },
 rescue: { hint: "Ask two questions: can everyone read it, and does it apply to everyone?", play: { type: "pick", q: "Which is closest to a fair law?", options: [
  { t: "A written rule that applies to all students", ok: true, fb: "Written and equal, so people can plan around it." },
  { t: "A secret rule only the captain knows", ok: false, fb: "Nobody else can follow a rule they cannot see." },
  { t: "A rule that changes with the teacher's mood", ok: false, fb: "Moods change, so no one can predict the rule." }
 ], why: "Public and equal are the two checks to use on any rule." } },
 recall: { q: "What makes a rule work like a fair law?", options: ["It is decided in secret", "It never changes", "It is known and applies to everyone"], answer: 2, why: "A fair law is known in advance and applies to everyone the same way." },
 skill: "noticing",
 pro: "Lawyers, judges and officials all start here: a rule must be known, equal and open to fair change."
},
{
 id: "m2", course: "Legal writing", title: "Write it so it cannot be twisted",
 hook: "Two sentences, same facts. One wins a case. The other loses because nobody can tell who must do what.",
 predict: { q: "Which sentence is clearer? A: 'Mistakes were made with the deposit.' B: 'The landlord kept the 200 deposit on 3 May.'", options: ["A", "B"], answer: 1, reveal: "Clear facts leave less room to argue about what was meant.", viz: {"kind":"steps","items":["Who","Did what","How much","When"]} },
 ideas: [
  { t: "Name the actor", d: "Say who did what. Lines like 'it was decided' hide the person responsible." },
  { t: "Use exact facts", d: "Dates, amounts and places beat words like soon, a lot or recently." },
  { t: "One point per sentence", d: "Short sentences are easier to check and harder to misread." }
 ],
 play: { type: "spot", q: "A tenant's letter has some weak lines. Tap the unclear ones.", lines: [
  { t: "The heater was broken on 5 November.", bad: false, fb: "Clear: it states a fact and a date." },
  { t: "Things were not done by someone for a while.", bad: true, fb: "No one is named, no action and no time. It cannot be checked." },
  { t: "I told Mr Nasser by email on 6 November.", bad: false, fb: "Names who, how and when." },
  { t: "It was a bit cold, sort of.", bad: true, fb: "Vague. Give the temperature or what it affected." }
 ], why: "Good legal writing lets a stranger check each statement against a fact. Vague words give the other side room to say 'I never agreed to that.'" },
 stretch: { type: "order", q: "Put a short legal answer in a clear order.", items: ["State the question", "State the rule", "Apply the rule to the facts", "Give the conclusion"], why: "Rule first, then facts, then conclusion lets a reader test each step. It is a common way to build a legal answer." },
 rescue: { hint: "A clear sentence says who did what, and when. Check each blank against that.", play: { type: "fill", q: "Fill the gaps.", text: "Clear writing names who ___ what, and gives exact ___.", blanks: [
  { answer: "did", options: ["did", "hoped", "felt"] },
  { answer: "dates", options: ["dates", "wishes", "opinions"] }
 ], why: "Actions and dates can be checked. Hopes and feelings cannot." } },
 recall: { q: "Which sentence is clearest?", options: ["Something happened to the heater", "The heater stopped working on 5 November", "The heater seems unwell lately"], answer: 1, why: "It has a thing, an event and a date, all of which can be checked." },
 skill: "words",
 pro: "Lawyers, paralegals and clerks write letters, briefs and contracts that a stranger must read exactly as intended."
},
{
 id: "m3", course: "Contract law", title: "What makes a deal binding",
 hook: "A shop and a customer agree on a price and shake hands. Is that already a contract?",
 predict: { q: "What is needed for a simple contract?", options: ["Both sides agree to the same terms", "A lawyer must be in the room"], answer: 0, reveal: "Many simple deals need no lawyer.", viz: {"kind":"steps","items":["Offer","Acceptance","Exchange"]} },
 ideas: [
  { t: "Offer and acceptance", d: "One side offers clear terms. The other says yes to those same terms." },
  { t: "Something is exchanged", d: "In many deals each side gives something of value, like money for a service." },
  { t: "Terms bind both sides", d: "If one side breaks the terms, the other can ask for a fair remedy." }
 ],
 play: { type: "match", q: "Match each term to its meaning.", pairs: [
  ["Offer", "One side proposes clear terms"],
  ["Acceptance", "The other side agrees to those terms"],
  ["Terms", "The details both sides must follow"],
  ["Breach", "Failing to do what the contract says"]
 ], why: "These four words describe nearly every contract story: someone offers, someone accepts, terms set the details, and a breach is a broken promise." },
 stretch: { type: "calc", q: "A phone repair plan costs 85 per month for 6 months plus a one-time 40 setup fee. What is the total?", given: [
  { k: "Monthly price", v: 85 }, { k: "Months", v: 6 }, { k: "One-time setup fee", v: 40 }
 ], answer: 550, tol: 0, unit: "", steps: ["85 x 6 = 510", "510 + 40 = 550"], why: "Read all terms before you agree. The setup fee is easy to miss, and it changes the total you promise to pay." },
 rescue: { hint: "Multiply the monthly price by the months. Only add a fee if there is one.", play: { type: "pick", q: "A contract says pay 50 a month for 4 months. What is the total?", options: [
  { t: "150", ok: false, fb: "That is 3 months. Count all 4." },
  { t: "200", ok: true, fb: "50 x 4 = 200." },
  { t: "250", ok: false, fb: "That is 5 months." }
 ], why: "Total price is the monthly price times the number of months." } },
 recall: { q: "What does acceptance mean in a contract?", options: ["Signing in front of a judge", "Agreeing to the offered terms", "Paying late"], answer: 1, why: "Acceptance is a clear yes to the terms that were offered." },
 skill: "numbers",
 pro: "Lawyers and business owners check every term and number before a deal is signed, because the signed text is what counts."
},
{
 id: "m4", course: "Legal ethics", title: "Keep it private, tell it true",
 hook: "A client tells you something private. Your friend asks what happened. What do you say?",
 predict: { q: "A client tells their lawyer a private worry. What should the lawyer do with it?", options: ["Share it with friends, it is only talk", "Keep it private"], answer: 1, reveal: "Lawyers keep client information private so people can speak freely and get honest advice." },
 ideas: [
  { t: "Confidentiality", d: "What a client tells their lawyer stays private, so people can be fully honest." },
  { t: "Honesty to the court", d: "A lawyer may argue hard, but must never invent facts or lie to a judge." },
  { t: "Client's interest first", d: "Advice must serve the client, not the lawyer's own gain." }
 ],
 play: { type: "decide", q: "You are a fictional junior lawyer helping a shop owner, Omar.", steps: [
  { q: "Your friend asks, 'What is Omar's case about?'", options: [
   { t: "Say you cannot discuss any client's matters", score: 2, fb: "Correct. Even small details can reveal who and what." },
   { t: "Give a hint without his name", score: 1, fb: "A hint can still point to him. It is safer to say nothing." },
   { t: "Tell the whole story, it is exciting", score: 0, fb: "That breaks the client's trust and could hurt his case." }
  ] },
  { q: "Omar asks you to write that he was at the shop at noon. From his own words he was not.", options: [
   { t: "Write 'around noon' to soften it", score: 0, fb: "It is still a false statement, only quieter." },
   { t: "Refuse and stop helping him", score: 1, fb: "You avoid a lie, but explaining honest options would help him more." },
   { t: "Explain you can only write what is true, and work out his real options", score: 2, fb: "Honest and still useful to the client." }
  ] }
 ], why: "Lawyers balance two duties: protect the client's secrets, and never mislead the court. Doing both builds trust on both sides." },
 stretch: { type: "multi", q: "Pick everything a lawyer should do.", options: [
  { t: "Keep client details private", ok: true },
  { t: "Tell the court a made-up fact if it helps", ok: false },
  { t: "Explain choices in plain words", ok: true },
  { t: "Say only what the client wants to hear", ok: false }
 ], why: "Real help means privacy and plain honesty. Pleasing words that are not true leave clients worse off later." },
 rescue: { hint: "Clients must trust you. Courts must trust you. Both need honesty.", play: { type: "pick", q: "A client tells you a secret. Best move?", options: [
  { t: "Keep it private", ok: true, fb: "Right. Trust lets clients speak freely." },
  { t: "Post a hint online without a name", ok: false, fb: "Hints can still reveal who it is." },
  { t: "Tell only your best friend", ok: false, fb: "Sharing it with one person is still sharing." }
 ], why: "A secret stays a secret only if you tell no one." } },
 recall: { q: "Why do lawyers keep client information private?", options: ["So lawyers win faster", "So courts have less work", "So clients can be honest and get good advice"], answer: 2, why: "People tell the full truth only when they trust it stays private." },
 skill: "people",
 pro: "Lawyers, advisers and clerks lose trust the moment they break confidence. Careful honesty is the daily craft."
}
] };

window.TRY_LEARN["political-science"] = { v: 1, missions: [
{
 id: "m1", course: "Intro to politics", title: "Who does what in government",
 hook: "One person writes the rules, enforces them and judges every complaint. Sounds efficient. What could go wrong?", viz: {"kind":"steps","items":["Write rules","Run rules","Judge disputes"]},
 predict: { q: "Why do many countries split power between different groups?", options: ["So decisions take longer for fun", "So no single group can misuse all the power"], answer: 1, reveal: "When one group holds all power, nobody can check it. Splitting jobs lets groups watch each other." },
 ideas: [
  { t: "Make rules", d: "A parliament or council debates and passes laws." },
  { t: "Carry out rules", d: "Leaders and offices run services and apply the laws." },
  { t: "Settle disputes", d: "Courts decide what a rule means when people disagree." }
 ],
 play: { type: "sort", q: "Sort each action into the job it belongs to.", bins: ["Make rules", "Carry out rules", "Settle disputes"], cards: [
  { t: "Council votes on a bike-lane plan", bin: 0 },
  { t: "Town office issues bike-lane permits", bin: 1 },
  { t: "Court rules a permit was unfair", bin: 2 },
  { t: "Parliament passes a school funding law", bin: 0 },
  { t: "A ministry runs the school funding", bin: 1 },
  { t: "A judge hears a contract dispute", bin: 2 }
 ], why: "Three jobs: write the rule, apply the rule, and judge arguments about the rule. Each can check the others." },
 stretch: { type: "pick", q: "A fictional mayor passes a law, runs it and judges anyone who complains. What is the main risk?", options: [
  { t: "Nobody can check or challenge the mayor's choices", ok: true, fb: "Right. With no outside check, mistakes and favouritism stay hidden." },
  { t: "Too many people get to vote", ok: false, fb: "Voting is not the problem. The problem is no one watching the mayor." },
  { t: "The laws become too clear", ok: false, fb: "Clear laws are good. The risk is who controls them." }
 ], why: "Checks and balances exist because anyone with all the power can make mistakes or favour friends." },
 rescue: { hint: "Think of three questions: who writes, who does, who judges?", play: { type: "pick", q: "A court decides what a rule means. Which job is that?", options: [
  { t: "Make rules", ok: false, fb: "That is the council or parliament." },
  { t: "Carry out rules", ok: false, fb: "That is leaders and offices." },
  { t: "Settle disputes", ok: true, fb: "Yes. Courts settle disagreements about rules." }
 ], why: "Courts judge. Others write and run the rules." } },
 recall: { q: "Why split power between groups?", options: ["To save paper", "So no group holds all the power", "To speed up voting"], answer: 1, why: "Separate groups can check each other, which makes misuse harder." },
 skill: "systems",
 pro: "Civil servants, journalists and campaign staff all work inside this map of who decides what."
},
{
 id: "m2", course: "Political thinking", title: "Spot the pushy question",
 hook: "'Do you agree the awful new homework rule must end?' Which answer is that question hoping for?",
 predict: { q: "Which poll question is fairer?", options: ["Do you support longer lunch breaks?", "Do you support the popular, fair longer lunch break?"], answer: 0, reveal: "The first is neutral. The second tells you it is popular and fair, nudging you to agree." },
 ideas: [
  { t: "Words push answers", d: "Words like awful or popular steer people toward one answer." },
  { t: "Offer balanced options", d: "A fair question allows yes and no with equal wording." },
  { t: "Ask one thing at a time", d: "A question that mixes two things cannot be answered honestly." }
 ],
 play: { type: "spot", q: "Tap the poll questions that push people.", lines: [
  { t: "Do you support a later school start?", bad: false, fb: "Neutral. It asks one thing, with no pushy words." },
  { t: "Do you agree the disastrous early start must end?", bad: true, fb: "'Disastrous' and 'must end' steer the answer." },
  { t: "Should we add a club and cheaper lunch?", bad: true, fb: "Two questions in one. Someone may want only one." },
  { t: "How many hours do you sleep on school nights?", bad: false, fb: "A clear, open question." }
 ], why: "A poll is only useful if the wording does not decide the answer for people." },
 stretch: { type: "pick", q: "Fix this: 'Don't you think everyone loves the new park?'", options: [
  { t: "Is the new park good, great or amazing?", ok: false, fb: "All three options are positive. Add a negative option too." },
  { t: "Everyone loves the new park, right?", ok: false, fb: "That still tells people what to answer." },
  { t: "Do you like the new park?", ok: true, fb: "Neutral, one thing, a clear yes or no." }
 ], why: "Strip out the strong words and ask just one thing. Real life twist: campaigns sometimes use pushy questions on purpose." },
 rescue: { hint: "Remove strong words and ask only one thing.", play: { type: "pick", q: "Which is neutral?", options: [
  { t: "Do you want a school garden?", ok: true, fb: "Simple, one thing, no pressure." },
  { t: "Do you want the wonderful school garden?", ok: false, fb: "'Wonderful' pushes a yes." },
  { t: "Who wouldn't want a garden?", ok: false, fb: "It assumes the answer." }
 ], why: "Neutral questions use plain words and ask one thing." } },
 recall: { q: "What makes a poll question unfair?", options: ["It is short", "It uses pushy words or mixes two questions", "It offers yes and no"], answer: 1, why: "Pushy words and doubled questions change what people answer." },
 skill: "words",
 pro: "Pollsters, journalists and campaign analysts check wording first, since a pushy question can ruin a whole survey."
},
{
 id: "m3", course: "Research methods", title: "Ask a few, learn about many",
 hook: "You cannot ask everyone. So how do pollsters learn what a whole school thinks?", viz: {"kind":"bars","unit":"students","items":[{"t":"Asked","v":50},{"t":"Whole school","v":2000}]},
 predict: { q: "A poll asks only 50 students from the sports team about school lunch. What is wrong?", options: ["Sports teams talk too much", "The group may not match the whole school"], answer: 1, reveal: "A sample must look like the whole group. A team may eat differently from everyone else." },
 ideas: [
  { t: "Sample", d: "A sample is a smaller group picked to stand in for everyone." },
  { t: "Random is fair", d: "Choosing by chance gives every person an equal chance, so no group is favoured." },
  { t: "Scale it up", d: "Sample share times the whole group gives an estimate.", viz: {"kind":"steps","items":["Sample share","Whole group","Estimate"]} }
 ],
 play: { type: "calc", q: "A random sample of 100 students: 62 want a longer lunch. The school has 1,000 students. About how many want it?", given: [
  { k: "Sample size", v: 100 }, { k: "Said yes", v: 62 }, { k: "School size", v: 1000 }
 ], answer: 620, tol: 0, unit: "students", steps: ["62 / 100 = 0.62", "0.62 x 1000 = 620"], why: "An estimate from a good sample is close, not exact. Real polls also say how sure they are." },
 stretch: { type: "estimate", q: "A random sample of 150 from 2,000 students: 45 prefer the new menu. About how many students in the school?", min: 0, max: 2000, step: 50, unit: "students", start: 1000, answer: [550, 650], why: "45 out of 150 is 0.3, and 0.3 x 2,000 = 600. Samples vary, so a range around 600 is fair." },
 rescue: { hint: "Find the share first (sample yes divided by sample size), then multiply by the whole group.", play: { type: "calc", q: "In a random sample of 50, 20 say yes. The school has 500 students. About how many say yes?", given: [
  { k: "Sample size", v: 50 }, { k: "Said yes", v: 20 }, { k: "School size", v: 500 }
 ], answer: 200, tol: 0, unit: "students", steps: ["20 / 50 = 0.4", "0.4 x 500 = 200"], why: "Share in the sample times the whole group." } },
 recall: { q: "Why pick a sample at random?", options: ["It is cheaper", "Each person has an equal chance", "It needs no maths"], answer: 1, why: "Chance gives everyone the same chance, so no group is favoured." },
 skill: "numbers",
 pro: "Pollsters, analysts and government statisticians use samples every day, because asking everyone is rarely possible."
},
{
 id: "m4", course: "Public policy", title: "A fair choice when someone loses",
 hook: "A town can afford a bus line or a sports field, not both. Whoever loses will be upset. How do you decide?",
 predict: { q: "What should a fair decision rely on?", options: ["Whatever the loudest group wants", "Evidence plus listening to affected people"], answer: 1, reveal: "Evidence shows who needs what. Listening gives every group a voice.", viz: {"kind":"bars","unit":"people","hi":0,"items":[{"t":"Bus users","v":300},{"t":"Field users","v":120},{"t":"Loud group","v":20}]} },
 ideas: [
  { t: "Trade-offs", d: "Choosing one thing means giving up another. Good policy names both sides." },
  { t: "Hear affected people", d: "Ask people who will live with the choice, not only the loudest." },
  { t: "Explain the reason", d: "Say why you chose, so people can question it fairly." }
 ],
 play: { type: "decide", q: "A fictional town, Beit Naya, has money for a bus line or a sports field.", steps: [
  { q: "What is your first step?", options: [
   { t: "Collect data on who would use each one", score: 2, fb: "Data shows who is affected and by how much." },
   { t: "Ask only the mayor's friends", score: 0, fb: "A small, friendly group is not the community." },
   { t: "Toss a coin", score: 1, fb: "Equal chance, but it ignores need." }
  ] },
  { q: "Data: 300 people would use the bus to get to work, 120 the field each week. A group of 20 shouts for the field.", options: [
   { t: "Choose the bus line and explain the numbers and reason to the field group", score: 2, fb: "Based on evidence, and the losing group hears why." },
   { t: "Choose the field to quiet the noise", score: 0, fb: "Noise is not need. Many more people would be left out." },
   { t: "Choose the bus line and tell no one why", score: 1, fb: "A sound choice, but silence breeds distrust." }
  ] }
 ], why: "Fair policy mixes data, listening and honest explanation, especially for the group that does not get what it wanted." },
 stretch: { type: "scene", q: "A town meeting room. Tap what helps a fair decision.", spots: [
  { label: "Sign-up list for speakers", ok: true, fb: "Anyone can speak, not only the loudest." },
  { label: "Front seats for supporters", ok: false, fb: "Favours one side before anyone speaks." },
  { label: "Data sheet on each chair", ok: true, fb: "Everyone sees the same facts." },
  { label: "Closed door during the vote", ok: false, fb: "People cannot see how the decision is made." }
 ], why: "Fair rooms share facts, share time, and stay open." },
 rescue: { hint: "Fair means facts, voices and a stated reason.", play: { type: "pick", q: "Which is the fairest first move?", options: [
  { t: "Gather facts and ask those affected", ok: true, fb: "Right. Facts and voices come first." },
  { t: "Pick what you personally like", ok: false, fb: "Your taste is not the town's need." },
  { t: "Pick the cheapest only", ok: false, fb: "Cost matters, but need matters too." }
 ], why: "Start with facts and the people affected." } },
 recall: { q: "What makes a decision fair?", options: ["The loudest voice wins", "Facts, affected voices and a stated reason", "A coin toss every time"], answer: 1, why: "Evidence, listening and an honest explanation make a decision something people can accept." },
 skill: "arguing",
 pro: "Policy advisers, councillors and campaigners weigh trade-offs like this and then have to explain them in public."
}
] };

window.TRY_LEARN["international-relations"] = { v: 1, missions: [
{
 id: "m1", course: "Intro to IR", title: "Countries as players",
 hook: "Countries rarely fight over everything. Most days they trade, sign deals and send messengers. Who does what?",
 predict: { q: "What is a treaty?", options: ["A law one country passes alone", "A written agreement between countries"], answer: 1, reveal: "A treaty is a written deal that two or more countries agree to follow." },
 ideas: [
  { t: "Countries are actors", d: "States make deals, trade and set borders. Each acts for its own people." },
  { t: "Groups of countries", d: "Organisations let many countries talk and agree rules together." },
  { t: "Tools of influence", d: "Countries use talks, trade deals, aid or limits on trade to shape outcomes." }
 ],
 play: { type: "match", q: "Match each term to its meaning.", pairs: [
  ["Treaty", "A written agreement between countries"],
  ["Embassy", "One country's office in another country"],
  ["Trade deal", "Rules for buying and selling across borders"],
  ["Aid", "Help like food or funds sent to another country"]
 ], why: "These tools are how countries cooperate. Most of IR is about choosing which tool fits which problem." },
 stretch: { type: "scene", q: "A summit hall. Tap the signs of cooperation.", spots: [
  { label: "Both teams sign one paper", ok: true, fb: "One shared document means one shared agreement." },
  { label: "A delegation walks out", ok: false, fb: "Leaving mid-talk ends the cooperation." },
  { label: "Interpreter helps both sides", ok: true, fb: "Understanding each other makes any deal possible." },
  { label: "Delegates ignore each other", ok: false, fb: "No talking means no progress." }
 ], why: "Cooperation is visible in small things: shared documents, shared language and staying at the table." },
 rescue: { hint: "An embassy is one country's office, set up inside another country.", play: { type: "pick", q: "What is an embassy?", options: [
  { t: "A country's office in another country", ok: true, fb: "Yes. It helps its citizens and talks with the host government." },
  { t: "A road between two countries", ok: false, fb: "That is a border crossing." },
  { t: "A trade fair", ok: false, fb: "A fair is an event, not an office." }
 ], why: "Embassies keep a permanent line of talk open between governments." } },
 recall: { q: "What is a treaty?", options: ["A holiday between countries", "A written agreement between countries", "A trade tax"], answer: 1, why: "A treaty is a written deal between countries." },
 skill: "noticing",
 pro: "Diplomats, analysts and aid workers start from this map of who the actors are and what tools they have."
},
{
 id: "m2", course: "Intro to IR: money and trade", title: "Same price, two currencies",
 hook: "A toy costs 70 in one currency. Your cousin abroad pays in another. How do you compare prices?",
 predict: { q: "1 Alpha buys 3 Betas. A snack costs 12 Betas. What does it cost in Alphas?", options: ["4 Alphas", "36 Alphas"], answer: 0, reveal: "Betas to Alphas: divide by the rate. 12 / 3 = 4 Alphas." },
 ideas: [
  { t: "Exchange rate", d: "A rate says how much of one currency buys one unit of another." },
  { t: "Divide or multiply", d: "Beta to Alpha: divide by the rate. Alpha to Beta: multiply." },
  { t: "Rates move", d: "Rates change over time, so costs can rise or fall without any price changing." }
 ],
 play: { type: "calc", q: "1 Alpha = 3.5 Betas. A toy costs 70 Betas. How many Alphas is that?", given: [
  { k: "Rate", v: "1 Alpha = 3.5 Betas" }, { k: "Toy price", v: "70 Betas" }
 ], answer: 20, tol: 0, unit: "Alphas", steps: ["Betas to Alphas means divide by the rate", "70 / 3.5 = 20"], why: "A rate is the bridge between two prices. Always check which currency you are starting from." },
 stretch: { type: "estimate", q: "A seller buys 200 toys at 70 Betas each. Rate: 1 Alpha = 3.5 Betas. About how many Alphas in total?", min: 0, max: 8000, step: 250, unit: "Alphas", start: 1000, answer: [3900, 4100], why: "Each toy is 20 Alphas. 200 x 20 = 4,000. Traders do this check before they sign a deal." },
 rescue: { hint: "Betas to Alphas: divide by the rate.", play: { type: "calc", q: "1 Alpha = 4 Betas. An item costs 20 Betas. How many Alphas?", given: [
  { k: "Rate", v: "1 Alpha = 4 Betas" }, { k: "Price", v: "20 Betas" }
 ], answer: 5, tol: 0, unit: "Alphas", steps: ["Betas to Alphas: divide", "20 / 4 = 5"], why: "Divide by the rate when going to the stronger currency." } },
 recall: { q: "You go from Betas to Alphas. What do you do with the rate?", options: ["Multiply by it", "Add it", "Divide by it"], answer: 2, why: "One Alpha is worth several Betas, so you need fewer Alphas. Divide." },
 skill: "numbers",
 pro: "Trade analysts, importers and bank staff convert prices across currencies every day."
},
{
 id: "m3", course: "Intro to IR: negotiation basics", title: "Ask why, not just what",
 hook: "Two kids both want the last orange. One needs the juice, the other needs the peel for a cake. Do they have to fight?",
 predict: { q: "What should the kids do first?", options: ["Ask why each one wants it", "Race for the orange"], answer: 0, reveal: "Different reasons may fit together. One takes the juice, the other the peel." },
 ideas: [
  { t: "Position vs interest", d: "A position is what you demand. An interest is the reason you want it." },
  { t: "Ask why", d: "Questions uncover needs that may fit together." },
  { t: "Make the pie bigger", d: "Look for options where both sides get something that matters." }
 ],
 play: { type: "pick", q: "Two fictional towns want the same river. Town A needs it for farms on weekdays. Town B needs it for a boat festival at weekends. Best idea?", options: [
  { t: "Farms on weekdays, festival at weekends", ok: true, fb: "Both interests are met because their needs are at different times." },
  { t: "Give it all to the bigger town", ok: false, fb: "That ignores the smaller town's real need." },
  { t: "Split it in half every hour", ok: false, fb: "Neither side could use the river well." }
 ], why: "When you look at interests, many fights stop being zero-sum." },
 stretch: { type: "multi", q: "Which of these are interests, not positions?", options: [
  { t: "We need water for our crops", ok: true },
  { t: "We want the whole river", ok: false },
  { t: "We need the river on festival days", ok: true },
  { t: "We will not talk", ok: false }
 ], why: "Interests answer 'why'. Positions answer 'what do you demand'." },
 rescue: { hint: "Interests live behind the demand. Ask what the demand is for.", play: { type: "pick", q: "Which question helps find interests?", options: [
  { t: "Why do you need it?", ok: true, fb: "It points to the real need." },
  { t: "How loudly can you demand it?", ok: false, fb: "Loudness does not show the need." },
  { t: "Who will give in first?", ok: false, fb: "That treats talks as a contest." }
 ], why: "Why-questions bring needs into the open." } },
 recall: { q: "What is an interest in a negotiation?", options: ["The loudest demand", "A final offer", "The reason behind what you ask for"], answer: 2, why: "Interests are the needs behind the demands." },
 skill: "people",
 pro: "Negotiators in governments, companies and aid groups look for interests first because they open up better deals."
},
{
 id: "m4", course: "World history: shared problems", title: "A lake two countries share",
 hook: "A factory's waste flows into a lake two countries share. Pollution does not stop at passports. Who should act?",
 predict: { q: "In a shared problem, what is a fair first step?", options: ["Blame the smallest country", "Agree on the facts together"], answer: 1, reveal: "Shared facts calm the blame game.", viz: {"kind":"steps","items":["Measure together","Shared facts","Share effort"]} },
 ideas: [
  { t: "Problems cross borders", d: "Pollution, water and disease do not stop at borders, so one country cannot fix them alone." },
  { t: "Different starting points", d: "Countries differ in wealth and needs, so equal rules can feel unequal." },
  { t: "Trade-offs are real", d: "Growth and protection both matter, and plans must weigh them honestly." }
 ],
 play: { type: "decide", q: "Two fictional countries, Zaria and Novo, share a lake that is getting polluted.", steps: [
  { q: "What is your first step?", options: [
   { t: "Measure the pollution together using agreed methods", score: 2, fb: "Shared numbers mean both sides trust the facts." },
   { t: "Zaria blames Novo in the media", score: 0, fb: "Blame hardens positions and slows real action." },
   { t: "Wait and see if it gets worse", score: 0, fb: "Waiting only grows the damage." }
  ] },
  { q: "Novo is poorer and needs its factories to keep jobs. Zaria wants the lake cleaned. Which offer fits both?", options: [
   { t: "Phase in cleaner factories over time, with Zaria helping pay for equipment", score: 2, fb: "Protects the lake and the jobs, with fair sharing of cost." },
   { t: "Demand Novo shut its factories now", score: 0, fb: "It ignores jobs and will probably be refused." },
   { t: "Offer nothing but ask for a promise", score: 1, fb: "A promise without help rarely works." }
  ] }
 ], why: "Shared problems need shared facts and fair sharing of the effort, because the countries start from different places." },
 stretch: { type: "scene", q: "By the lake. Tap the best evidence for settling the dispute.", spots: [
  { label: "Water tests from both sides", ok: true, fb: "Checked by both sides, so both can trust it." },
  { label: "A rumour on a poster", ok: false, fb: "Nobody can check it." },
  { label: "Map of where pipes enter", ok: true, fb: "It shows where the pollution actually comes from." },
  { label: "A shouted accusation", ok: false, fb: "Anger is not evidence." }
 ], why: "Disputes move forward when both sides agree what the evidence is." },
 rescue: { hint: "Start with shared facts, then share the effort fairly.", play: { type: "pick", q: "Which start helps most?", options: [
  { t: "Agree on how to measure the problem", ok: true, fb: "Same measure, same facts." },
  { t: "Announce who is guilty", ok: false, fb: "It stops talks before they start." },
  { t: "Ignore it for now", ok: false, fb: "The problem will not wait." }
 ], why: "A shared way of measuring turns an argument into a plan." } },
 recall: { q: "Why can one country not fix a lake it shares?", options: ["Lakes are small", "The problem crosses the border", "No rules exist anywhere"], answer: 1, why: "A shared lake needs shared action." },
 skill: "systems",
 pro: "Climate negotiators and development officers balance people's needs with the planet's limits across many countries at once."
}
] };

window.TRY_LEARN["criminology"] = { v: 1, missions: [
{
 id: "m1", course: "Intro to criminology", title: "What counts as a crime",
 hook: "Some acts are crimes in one place and fine in another. Who decides which is which?",
 predict: { q: "Why can the same act be a crime in one place but not another?", options: ["Laws differ across places and times", "Nature decides what is a crime"], answer: 0, reveal: "Crime follows the law, and laws differ and change. Criminologists study both the acts and the rules." },
 ideas: [
  { t: "Crime follows laws", d: "An act is a crime when the law says so, and laws differ across places and times." },
  { t: "Causes are many", d: "People, places and situations all play a part. One cause rarely explains it." },
  { t: "Look for patterns", d: "Counting where and when events happen helps find what to change." }
 ],
 play: { type: "pick", q: "A town counts 40 bike thefts. Which fact helps most to find a pattern?", options: [
  { t: "Which streets and hours they happened", ok: true, fb: "Places and times show where to look." },
  { t: "The colour of each bike", ok: false, fb: "Interesting, but it does not show a pattern in where or why." },
  { t: "What the thieves look like", ok: false, fb: "You do not know who they are, and guessing is unfair." }
 ], why: "Patterns in time and place point to what can be changed. Guessing about people can be wrong and unfair." },
 stretch: { type: "spot", q: "Tap the claims that are too simple.", lines: [
  { t: "Crime happens only because of bad people.", bad: true, fb: "Too simple. Places, chances and situations matter too." },
  { t: "Crime counts change by time of day.", bad: false, fb: "A fair claim that can be checked with records." },
  { t: "Poor lighting is the only cause of theft.", bad: true, fb: "'Only' is too strong. Theft has many causes." },
  { t: "Records show where thefts happen most.", bad: false, fb: "A claim you can test with data." }
 ], why: "Good criminology avoids single-cause claims and checks them against data." },
 rescue: { hint: "Ask: does it show where or when, rather than guess who?", play: { type: "pick", q: "Which is the most useful first look?", options: [
  { t: "A map of where thefts happened", ok: true, fb: "A map shows patterns at once." },
  { t: "A guess about who did it", ok: false, fb: "Guesses can be wrong and unfair." },
  { t: "The weather last year", ok: false, fb: "Not linked to these thefts yet." }
 ], why: "Start with data you can check." } },
 recall: { q: "Why do laws matter in criminology?", options: ["Acts become crimes because laws say so", "Laws never change", "Laws are the same everywhere"], answer: 0, why: "What counts as a crime depends on the laws of a place and time." },
 skill: "noticing",
 pro: "Crime analysts, police planners and researchers begin with careful counting before suggesting any fix."
},
{
 id: "m2", course: "Research methods", title: "Correlation is not cause",
 hook: "Ice cream sales and bike thefts both rise in summer. Does ice cream cause theft?",
 predict: { q: "Ice cream sales and bike thefts rise together. What is the best guess?", options: ["Ice cream causes thefts", "Something else, like warm weather, drives both"], answer: 1, reveal: "Warm days mean more ice cream and more bikes outside. A hidden third factor can link two things." },
 ideas: [
  { t: "A link is not a cause", d: "Two things rising together may not mean one causes the other." },
  { t: "Hidden third factor", d: "Something else, like warm weather, can drive both." },
  { t: "Test it", d: "Compare similar places where only one thing is different." }
 ],
 play: { type: "pick", q: "Towns with more police also record more crime. What is the best conclusion?", options: [
  { t: "Police cause crime", ok: false, fb: "A link is not a cause." },
  { t: "Bigger towns may have both more police and more crime", ok: true, fb: "Size is a hidden factor that could drive both." },
  { t: "Crime has no cause", ok: false, fb: "It has many causes. We just need to test them." }
 ], why: "Always ask what else could explain a link before blaming one thing." },
 stretch: { type: "multi", q: "'More umbrellas sold, more traffic jams.' Which could drive both?", options: [
  { t: "Rainy weather", ok: true },
  { t: "The colour of the umbrellas", ok: false },
  { t: "A week of storms in town", ok: true },
  { t: "The number of street lamps", ok: false }
 ], why: "Storms make people buy umbrellas and also slow or crowd the roads. That hidden factor explains the link." },
 rescue: { hint: "A link is not always a cause.", play: { type: "fill", q: "Fill the gaps.", text: "Two things rising together show a ___, not always a ___.", blanks: [
  { answer: "link", options: ["link", "cause", "law"] },
  { answer: "cause", options: ["cause", "rule", "guess"] }
 ], why: "Seeing a link is the start of a question, not the end." } },
 recall: { q: "What is a hidden third factor?", options: ["A second thief", "Something else that drives both things", "A wrong number"], answer: 1, why: "A third thing, like weather, can drive both and create a link." },
 skill: "noticing",
 pro: "Researchers, journalists and police analysts check for hidden factors before they claim that one thing causes another."
},
{
 id: "m3", course: "Crime prevention", title: "Design out the chance",
 hook: "A bike rack in a dark corner is a gift to thieves. A bright, busy one is not. What changed?",
 predict: { q: "Which change makes thefts less likely?", options: ["Put bikes where many people can see them", "Move bikes somewhere hidden"], answer: 0, reveal: "Thieves avoid places where they could be seen. Visibility raises the risk of being caught." },
 ideas: [
  { t: "Opportunity matters", d: "Crimes are likelier when it is easy, hidden and low risk." },
  { t: "Be seen", d: "Good lighting and clear lines of sight make people think twice." },
  { t: "Make it harder", d: "Strong locks and fixed racks raise the effort needed." }
 ],
 play: { type: "scene", q: "This fictional school bike shed has theft problems. Tap the changes that help.", spots: [
  { label: "Bright light over the racks", ok: true, fb: "More light means more chance of being seen." },
  { label: "Wall hiding the racks", ok: false, fb: "A hidden shed lets thieves work unseen." },
  { label: "Fixed racks for locking", ok: true, fb: "Locking the frame to a fixed rack takes more effort." },
  { label: "Remove all locks", ok: false, fb: "That removes the effort needed to steal." }
 ], why: "Preventing crime often means changing places, not just punishing people." },
 stretch: { type: "sort", q: "Sort each change by how it helps.", bins: ["Raises effort", "Raises visibility"], cards: [
  { t: "Strong fixed lock", bin: 0 },
  { t: "Racks bolted to the floor", bin: 0 },
  { t: "Clear glass wall", bin: 1 },
  { t: "Bright lighting", bin: 1 },
  { t: "Window onto the shed", bin: 1 },
  { t: "Double lock", bin: 0 }
 ], why: "Make it harder, or make it seen. Many good designs do both." },
 rescue: { hint: "Ask: does it make stealing harder, or make a thief easier to see?", play: { type: "pick", q: "Which helps most?", options: [
  { t: "Racks in a busy, lit place", ok: true, fb: "Seen and busy, so a thief takes a risk." },
  { t: "Racks in a dark corner", ok: false, fb: "Darkness helps thieves." },
  { t: "Racks with no lock points", ok: false, fb: "Nothing to lock to means easier theft." }
 ], why: "Busy and lit beats hidden." } },
 recall: { q: "Why does good lighting help prevent theft?", options: ["It makes the shed look pretty", "It makes people more likely to be seen", "It scares birds"], answer: 1, why: "Being seen raises the risk of being caught." },
 skill: "planning",
 pro: "Town planners, security designers and police crime-prevention officers use these ideas when shaping streets and buildings."
},
{
 id: "m4", course: "Victim support", title: "What to say after a theft",
 hook: "A fictional student, Lina, had her phone stolen. She is upset and embarrassed. What you say matters.",
 predict: { q: "Which reply helps Lina most?", options: ["That was your fault for carrying it.", "I am sorry. Do you want to tell me what happened?"], answer: 1, reveal: "Listening without blame helps people feel safe to talk and to get help." },
 ideas: [
  { t: "Do not blame", d: "Victims are never at fault for what someone else did." },
  { t: "Listen first", d: "Let the person tell their story at their own pace." },
  { t: "Offer real options", d: "Point to people who can help, and let them choose." }
 ],
 play: { type: "decide", q: "Your fictional classmate Lina has had her phone stolen.", steps: [
  { q: "Lina says: 'I feel stupid. I left it on the table.'", options: [
   { t: "It was not your fault. Someone took what was yours.", score: 2, fb: "Clear support and no blame." },
   { t: "You should have been more careful.", score: 0, fb: "Blame makes people feel worse." },
   { t: "Let's not talk about it.", score: 1, fb: "Kind intent, but it shuts her out." }
  ] },
  { q: "She asks who she can report it to.", options: [
   { t: "Tell her who she can contact and let her decide", score: 2, fb: "She keeps control of what happens next." },
   { t: "Report it yourself without asking her", score: 1, fb: "Helpful, but it takes the choice away from her." },
   { t: "Say it is not worth it", score: 0, fb: "Dismissing it can stop her from getting help." }
  ] }
 ], why: "Victim support means listening, no blame, and letting the person stay in control." },
 stretch: { type: "multi", q: "Pick the things that help someone who was robbed.", options: [
  { t: "Listen without interrupting", ok: true },
  { t: "Ask why they were out so late", ok: false },
  { t: "Share their story with classmates", ok: false },
  { t: "Share contacts for support, and let them choose", ok: true }
 ], why: "Listening and options help. Blame and gossip hurt, and privacy belongs to the person." },
 rescue: { hint: "Listen, do not blame, let her choose.", play: { type: "pick", q: "A friend says: 'I was robbed.' Best first reply?", options: [
  { t: "I am sorry. Do you want to talk?", ok: true, fb: "Opens the door gently." },
  { t: "What did you do wrong?", ok: false, fb: "That blames her for what someone else did." },
  { t: "Everyone gets robbed.", ok: false, fb: "That dismisses how she feels." }
 ], why: "Open with care, not questions that blame." } },
 recall: { q: "What is a good first response to someone who was robbed?", options: ["Listen without blame", "Ask what they did wrong", "Change the subject"], answer: 0, why: "Listening without blame makes it safe to ask for help." },
 skill: "people",
 pro: "Victim-support workers, counsellors and police liaison staff use these habits so people feel heard and stay in control."
}
] };

window.TRY_LEARN["public-administration"] = { v: 1, missions: [
{
 id: "m1", course: "Intro to public administration", title: "Who pays for the road to school",
 hook: "The road to your school, the clinic, the library. Someone planned and paid for each one. Where did the money come from?",
 predict: { q: "Where does the money for public services mostly come from?", options: ["Pocket money of officials", "Taxes and fees paid by the community"], answer: 1, reveal: "The community pays together through taxes and fees, so shared services like roads and clinics can exist." },
 ideas: [
  { t: "Public services", d: "Roads, schools and clinics serve everyone, so the community funds them together." },
  { t: "Money in, money out", d: "Revenue pays for services. A budget plans both sides.", viz: {"kind":"bars","items":[{"t":"Money in","v":100},{"t":"Money out","v":80}]} },
  { t: "Answer to the public", d: "People who run services must explain their choices." }
 ],
 play: { type: "match", q: "Match each word to its meaning.", pairs: [
  ["Revenue", "Money a government receives"],
  ["Budget", "A plan for earning and spending"],
  ["Service", "Something provided for the public"],
  ["Transparency", "Showing how decisions were made"]
 ], why: "These four words describe how public work is paid for and explained." },
 stretch: { type: "pick", q: "A town expects 500 in revenue and plans to spend 560. What is the problem?", options: [
  { t: "A shortfall of 60: spending is higher than income", ok: true, fb: "560 - 500 = 60 more going out than coming in." },
  { t: "A surplus of 60", ok: false, fb: "A surplus is when income is larger. Here spending is larger." },
  { t: "No problem, the numbers are balanced", ok: false, fb: "Balanced means the two are equal. They are not." }
 ], why: "A budget must balance, or the town must cut spending, raise revenue or borrow and repay." },
 rescue: { hint: "Compare what comes in with what goes out.", play: { type: "pick", q: "Income is 100 and spending is 80. What is it called?", options: [
  { t: "A surplus of 20", ok: true, fb: "Income is more than spending." },
  { t: "A shortfall of 20", ok: false, fb: "That would mean spending is more." },
  { t: "Balanced", ok: false, fb: "Balanced means equal." }
 ], why: "Surplus means income is bigger." } },
 recall: { q: "What is a budget?", options: ["A plan for earning and spending", "A kind of tax", "A public holiday"], answer: 0, why: "A budget plans how money comes in and goes out." },
 skill: "systems",
 pro: "Town managers, clinic administrators and school business officers use budgets to turn goals into services."
},
{
 id: "m2", course: "Economics basics", title: "Slicing a budget",
 hook: "A town has 200,000 for the year. If the library takes 35%, how much is that in plain numbers?", viz: {"kind":"bars","unit":"% of budget","items":[{"t":"Library","v":35},{"t":"Roads","v":25}]},
 predict: { q: "A 200,000 budget gives 25% to roads. About how much is that?", options: ["25,000", "50,000"], answer: 1, reveal: "25% is a quarter. A quarter of 200,000 is 50,000." },
 ideas: [
  { t: "A percent of a total", d: "To find a share, turn the percent into a decimal and multiply." },
  { t: "Shares add to the whole", d: "All shares together should reach 100% of the budget." },
  { t: "Cost per person", d: "Divide a cost by the people served to compare fairly." }
 ],
 play: { type: "calc", q: "The total budget is 200,000 and the library gets 35%. How much does the library get?", given: [
  { k: "Total budget", v: 200000 }, { k: "Library share", v: "35%" }
 ], answer: 70000, tol: 0, unit: "", steps: ["35% = 0.35", "0.35 x 200,000 = 70,000"], why: "Shares turn a big total into numbers you can plan with." },
 stretch: { type: "calc", q: "A clinic costs 240,000 a year and serves 8,000 residents. What does it cost per resident?", given: [
  { k: "Yearly cost", v: 240000 }, { k: "Residents served", v: 8000 }
 ], answer: 30, tol: 0, unit: "per resident", steps: ["Cost per person means cost divided by people", "240,000 / 8,000 = 30"], why: "Cost per person lets you compare a clinic in a big town with one in a small town." },
 rescue: { hint: "Turn the percent into a decimal, then multiply.", play: { type: "calc", q: "A repair budget is 1,000 and 10% goes to repairs. How much is that?", given: [
  { k: "Total", v: 1000 }, { k: "Repairs", v: "10%" }
 ], answer: 100, tol: 0, unit: "", steps: ["10% = 0.10", "0.10 x 1,000 = 100"], why: "10% is one tenth." } },
 recall: { q: "How do you find 20% of a total?", options: ["Add 20", "Multiply by 0.20", "Divide by 20"], answer: 1, why: "20% = 0.20, then multiply by the total." },
 skill: "numbers",
 pro: "Finance officers, school business managers and council analysts share out budgets and compare costs every year."
},
{
 id: "m3", course: "Public policy", title: "The policy cycle",
 hook: "A town has a litter problem. Handing out fines on day one might be a waste. A better way follows steps.",
 predict: { q: "What should come first when fixing a problem?", options: ["Define the problem, then compare options", "Pick a fix first, then find a problem for it"], answer: 0, reveal: "Knowing what is wrong, where and for whom shows which fix fits." },
 ideas: [
  { t: "Define the problem", d: "Use facts to say what is wrong, where and for whom." },
  { t: "Compare options", d: "List several fixes with their costs and likely effects." },
  { t: "Review results", d: "After acting, check whether it worked, then adjust." }
 ],
 play: { type: "order", q: "Put the policy steps in order.", items: ["Name the problem with facts", "List possible options", "Choose one and carry it out", "Review the results"], why: "Skipping a step, especially the review, means repeating mistakes." },
 stretch: { type: "pick", q: "After 3 months, litter counts are the same. What next?", options: [
  { t: "Review why it did not work and adjust", ok: true, fb: "Learning from results is the point of the cycle." },
  { t: "Declare success anyway", ok: false, fb: "Ignoring data hides the problem." },
  { t: "Stop counting litter", ok: false, fb: "No data means no way to improve." }
 ], why: "Honest review is what separates good policy from guessing." },
 rescue: { hint: "Problem first, options second, results at the end.", play: { type: "fill", q: "Fill the gaps.", text: "First define the ___, then compare ___, and later ___ the results.", blanks: [
  { answer: "problem", options: ["problem", "budget", "winner"] },
  { answer: "options", options: ["options", "slogans", "excuses"] },
  { answer: "review", options: ["review", "hide", "ignore"] }
 ], why: "Steps in order: define, compare, review." } },
 recall: { q: "Which step comes after carrying out a policy?", options: ["Forget it", "Review the results", "Name a new slogan"], answer: 1, why: "Reviewing shows whether it worked." },
 skill: "planning",
 pro: "Policy officers and managers in councils and ministries use this cycle for everything from waste to school meals."
},
{
 id: "m4", course: "Ethics in public service", title: "A favour for a friend",
 hook: "A neighbour asks you, an official, to push his permit to the front of the queue. He is kind. What do you do?",
 predict: { q: "What should an official do when a friend asks for a favour?", options: ["Treat the friend like everyone else", "Help, since he is a friend"], answer: 0, reveal: "Public service means equal treatment. A favour for a friend is unfair to everyone else in the queue." },
 ideas: [
  { t: "Equal treatment", d: "Everyone in the same situation gets the same service." },
  { t: "Conflict of interest", d: "When personal ties could sway a decision, step aside or tell others." },
  { t: "Gifts and favours", d: "Accepting gifts for decisions weakens trust in public service." }
 ],
 play: { type: "decide", q: "Fictional officer Rana can approve shop permits.", steps: [
  { q: "Her cousin applies for a permit that Rana would approve.", options: [
   { t: "Tell her manager and hand the file to a colleague", score: 2, fb: "Open and fair: she removes herself from the decision." },
   { t: "Approve it quickly, since he is honest", score: 0, fb: "Even honest family cannot be judged by a relative." },
   { t: "Check his file extra strictly to be safe", score: 1, fb: "Well meant, but still a conflict. Someone else should decide." }
  ] },
  { q: "A shop owner offers Rana a free meal 'to say thanks' for last year's permit.", options: [
   { t: "Politely decline, and report it if the rules say so", score: 2, fb: "Keeps trust in her decisions." },
   { t: "Accept, it is only a meal", score: 0, fb: "It can look like a payment for favours." },
   { t: "Accept but promise to stay fair", score: 1, fb: "Even if fair, it looks like a thank-you for a favour." }
  ] }
 ], why: "Trust is the main asset of public service. Step aside and decline gifts, so no one doubts a decision." },
 stretch: { type: "scene", q: "A service desk. Tap what protects fairness.", spots: [
  { label: "Posted queue rules", ok: true, fb: "Everyone can see how the queue works." },
  { label: "Back door for friends", ok: false, fb: "Friends skip the queue, which is unfair." },
  { label: "Gift basket on the desk", ok: false, fb: "Gifts can look like a payment for favours." },
  { label: "Public log of decisions", ok: true, fb: "Anyone can check that decisions were fair." }
 ], why: "Fair offices make rules public and keep records anyone can check." },
 rescue: { hint: "Same situation, same treatment. Say it openly.", play: { type: "pick", q: "A friend asks you to skip the queue. Best answer?", options: [
  { t: "Sorry, everyone waits in the same queue", ok: true, fb: "Polite, honest and fair." },
  { t: "Okay, just this once", ok: false, fb: "That is unfair to the others waiting." },
  { t: "Do it secretly", ok: false, fb: "Secrecy shows you knew it was wrong." }
 ], why: "Equal treatment is the rule." } },
 recall: { q: "What is a conflict of interest?", options: ["A personal tie that could sway a decision", "A disagreement in a meeting", "A tax rule"], answer: 0, why: "When personal ties could sway a decision, step aside or tell others." },
 skill: "people",
 pro: "Council staff, clinic managers and civil servants face small tests like this daily, and trust depends on how they answer."
}
] };

window.TRY_LEARN["diplomacy"] = { v: 1, missions: [
{
 id: "m1", course: "Intro to diplomacy", title: "Talking before trouble",
 hook: "When two countries disagree, a calm phone call can fix it before anything breaks. Who makes that call?",
 predict: { q: "Who is trained to speak for a country in tense talks?", options: ["Diplomats", "Anyone who is loud"], answer: 0, reveal: "Diplomats are trained to listen, speak clearly and keep talks calm." },
 ideas: [
  { t: "Speak for a country", d: "A diplomat shares their government's views clearly and calmly." },
  { t: "Listen and report", d: "They learn what others want and tell their own government." },
  { t: "Build trust", d: "Keeping small promises makes bigger agreements possible." }
 ],
 play: { type: "fill", q: "Fill the gaps.", text: "A diplomat speaks for their ___, listens to the other side, and builds ___.", blanks: [
  { answer: "country", options: ["country", "family", "school"] },
  { answer: "trust", options: ["trust", "rivals", "noise"] }
 ], why: "Speaking, listening and trust are the three habits of every diplomat." },
 stretch: { type: "pick", q: "A diplomat hears a surprising demand from the other side. What is the best first reaction?", options: [
  { t: "Reject it loudly", ok: false, fb: "A loud no ends talks before they start." },
  { t: "Stay calm, ask questions and report back", ok: true, fb: "Questions reveal what the demand is really about." },
  { t: "Agree to be polite", ok: false, fb: "Agreeing without checking can commit your country to something it did not choose." }
 ], why: "Calm questions buy time and understanding. Both matter when the topic is serious." },
 rescue: { hint: "A good first reaction is calm and curious.", play: { type: "pick", q: "Which habit helps a diplomat most?", options: [
  { t: "Listening carefully", ok: true, fb: "You cannot solve what you do not understand." },
  { t: "Interrupting", ok: false, fb: "It raises tension." },
  { t: "Guessing what they want", ok: false, fb: "Guesses can be wrong." }
 ], why: "Listening gives you facts to work with." } },
 recall: { q: "What does a diplomat do?", options: ["Speaks only", "Speaks, listens and builds trust", "Waits quietly"], answer: 1, why: "A diplomat both speaks and listens." },
 skill: "words",
 pro: "Diplomats, embassy staff and international organisation officers keep channels of talk open so small problems stay small."
},
{
 id: "m2", course: "Protocol and etiquette", title: "Seating a summit",
 hook: "Seat a delegate wrongly or mix up a flag, and talks can sour before they start.",
 predict: { q: "At a summit, how should hosts treat two delegations?", options: ["Give the bigger side the better seat", "Show equal respect to both"], answer: 1, reveal: "Small signs like seating tell each side it is valued. Equal treatment keeps talks open." },
 ideas: [
  { t: "Equal respect", d: "Seating and greetings tell each side that it is valued." },
  { t: "Know the customs", d: "Learn the greetings and manners of your guests, and ask when unsure." },
  { t: "Prepare the details", d: "Names, titles and flags are checked early because mistakes are hard to undo." }
 ],
 play: { type: "scene", q: "You set up a fictional summit hall. Tap the setup that treats both delegations fairly.", spots: [
  { label: "Same chairs at a round table", ok: true, fb: "No head of the table, no one above the other." },
  { label: "Flags checked by both teams", ok: true, fb: "Checking with both avoids embarrassing mistakes." },
  { label: "One team seated at the back", ok: false, fb: "It signals that one side matters less." },
  { label: "Bigger welcome sign for one", ok: false, fb: "Unequal signs create tension at once." }
 ], why: "Protocol sounds fussy, but it makes sure no one feels disrespected." },
 stretch: { type: "pick", q: "A guest delegation greets with a custom you do not know. What do you do?", options: [
  { t: "Politely ask your guide or the guest what is expected", ok: true, fb: "Asking shows respect and avoids mistakes." },
  { t: "Ignore it and continue", ok: false, fb: "It may look cold or rude." },
  { t: "Laugh and copy it wrongly", ok: false, fb: "Mockery is the opposite of respect." }
 ], why: "Respectful curiosity is always safe. Guessing can cause offence." },
 rescue: { hint: "Equal means equal seats, equal signs, equal time.", play: { type: "pick", q: "Which setup is fairest?", options: [
  { t: "Round table, equal seats", ok: true, fb: "No one sits above the others." },
  { t: "One long table with one head seat", ok: false, fb: "A head seat gives one side more status." },
  { t: "Guests seated by size of country", ok: false, fb: "That ranks countries, which causes offence." }
 ], why: "Fair seating avoids ranking." } },
 recall: { q: "Why does protocol matter?", options: ["It shows equal respect", "It makes meetings longer", "It is only decoration"], answer: 0, why: "Small signs of respect keep talks open." },
 skill: "noticing",
 pro: "Protocol officers and event teams at embassies and summits plan every seat and greeting so talks can focus on the real issues."
},
{
 id: "m3", course: "Negotiation basics", title: "How much room is there?",
 hook: "Two towns share river water, and each needs a minimum. How much is left to bargain over?", viz: {"kind":"bars","unit":"units","items":[{"t":"River total","v":120},{"t":"Town A needs","v":50},{"t":"Town B needs","v":40}]},
 predict: { q: "Total 120 units. Town A needs at least 50 and Town B at least 40. What is left to bargain over?", options: ["30 units", "80 units"], answer: 0, reveal: "50 + 40 = 90 are already needed. 120 - 90 = 30 left to share." },
 ideas: [
  { t: "Bottom lines", d: "Each side has a minimum it needs. Below it, the deal fails." },
  { t: "Room to bargain", d: "What is left after both minimums is the space where a deal can be made." },
  { t: "Trade what you value less", d: "Swap extra units for things each side values most." }
 ],
 play: { type: "calc", q: "The river gives 120 units. Town A needs at least 50 and Town B at least 40. How many units are left to bargain over?", given: [
  { k: "Total water", v: 120 }, { k: "Town A minimum", v: 50 }, { k: "Town B minimum", v: 40 }
 ], answer: 30, tol: 0, unit: "units", steps: ["50 + 40 = 90", "120 - 90 = 30"], why: "Negotiators work out the bargaining room before they start. If it is zero or less, no deal exists." },
 stretch: { type: "pick", q: "A dry year gives only 85 units. The minimums are still 50 and 40. What does it mean?", options: [
  { t: "Town A still has 30 extra", ok: false, fb: "The minimums already add up to 90, which is more than 85." },
  { t: "No deal fits. They need more water or smaller needs", ok: true, fb: "90 is needed and only 85 exists, so both cannot be satisfied." },
  { t: "Town B can take everything", ok: false, fb: "That would leave Town A with nothing." }
 ], why: "When the bargaining room is negative, the talks must change the problem: find extra water, cut demand or share the shortage." },
 rescue: { hint: "Add the minimums, then subtract from the total.", play: { type: "calc", q: "The total is 60. A needs 20 and B needs 25. How many are left?", given: [
  { k: "Total", v: 60 }, { k: "A minimum", v: 20 }, { k: "B minimum", v: 25 }
 ], answer: 15, tol: 0, unit: "units", steps: ["20 + 25 = 45", "60 - 45 = 15"], why: "Left over = total minus both minimums." } },
 recall: { q: "What is a bottom line in a negotiation?", options: ["The minimum a side needs", "The final price tag", "The start of talks"], answer: 0, why: "A bottom line is the least a side can accept." },
 skill: "numbers",
 pro: "Negotiators in trade, water and border talks calculate the room for a deal before they walk in."
},
{
 id: "m4", course: "Conflict resolution", title: "The neutral helper",
 hook: "Two classmates shout about a lost bag. You step between them. Do you pick a winner?",
 predict: { q: "What should a helper do first?", options: ["Pick the person you like", "Let each person speak, then check facts"], answer: 1, reveal: "People calm down when they feel heard, and facts are easier to find in calm." },
 ideas: [
  { t: "Stay neutral", d: "A helper treats both sides fairly and does not take a side." },
  { t: "Let both speak", d: "People calm down when they feel heard." },
  { t: "Agree on next steps", d: "End with a clear, small step both sides accept." }
 ],
 play: { type: "decide", q: "Fictional classmates Sami and Dina argue over a lost bag. You help.", steps: [
  { q: "How do you start?", options: [
   { t: "Ask each to explain without interrupting", score: 2, fb: "Both feel heard and the facts come out." },
   { t: "Tell the louder one to be quiet", score: 0, fb: "That takes sides and raises tension." },
   { t: "Decide at once who is lying", score: 1, fb: "Quick judging often gets facts wrong." }
  ] },
  { q: "The bag turns out to be with a third student.", options: [
   { t: "Help them agree on a small step, like asking the third student kindly", score: 2, fb: "A shared next step ends the argument." },
   { t: "Announce who was wrong in front of the class", score: 0, fb: "Public blame creates new conflict." },
   { t: "Leave without any follow-up", score: 1, fb: "The conflict may flare again." }
  ] }
 ], why: "Mediation works when both sides feel heard and end with a small, shared next step." },
 stretch: { type: "multi", q: "Pick the habits that keep a helper neutral.", options: [
  { t: "Give each side equal time", ok: true },
  { t: "Agree with whoever is more upset", ok: false },
  { t: "Repeat what you heard to check you understood", ok: true },
  { t: "Tell one side's secrets to the other", ok: false }
 ], why: "Equal time and checking what you heard show fairness. Taking sides or telling secrets breaks trust." },
 rescue: { hint: "Fair means equal time and no side-taking.", play: { type: "pick", q: "Which is neutral?", options: [
  { t: "Give each person two minutes to speak", ok: true, fb: "Equal and fair." },
  { t: "Let the louder student go first and longest", ok: false, fb: "Loudness is not fairness." },
  { t: "Ask only your friend what happened", ok: false, fb: "That takes sides." }
 ], why: "Equal time is the simplest sign of neutrality." } },
 recall: { q: "What does a neutral helper do?", options: ["Takes the stronger side", "Treats both sides fairly", "Stays away"], answer: 1, why: "Neutral means fair to both sides." },
 skill: "people",
 pro: "Mediators, school counsellors and diplomats use the same steps: hear both, check facts, agree a small next step."
}
] };

window.TRY_LEARN["human-rights"] = { v: 1, missions: [
{
 id: "m1", course: "Intro to human rights", title: "Rights you never have to earn",
 hook: "Some things belong to you simply because you are a person, like being safe and treated fairly. Who gave you those?",
 predict: { q: "Who holds basic human rights?", options: ["Only people who behave well", "Every person"], answer: 1, reveal: "Human rights belong to every person, everywhere. They are not prizes for good behaviour." },
 ideas: [
  { t: "Universal", d: "Human rights belong to every person, everywhere." },
  { t: "Equal", d: "No one has fewer rights because of who they are." },
  { t: "A limit on power", d: "Rights protect people from being treated unfairly by those in power." }
 ],
 play: { type: "multi", q: "Pick the three that are basic human rights.", options: [
  { t: "Safety from harm", ok: true },
  { t: "A free phone upgrade", ok: false },
  { t: "Fair treatment", ok: true },
  { t: "The newest sneakers", ok: false },
  { t: "Education", ok: true }
 ], why: "Rights protect basic needs and dignity. Things you want are different from things you need to live and be treated fairly." },
 stretch: { type: "pick", q: "A fictional school bans a student from class because of her family background. Which idea does this break?", options: [
  { t: "Equal: no one gets fewer rights because of who they are", ok: true, fb: "Right. Family background is not a reason to deny education." },
  { t: "Limit on power: schools can never make rules", ok: false, fb: "Schools can make fair rules for everyone. The problem is the unequal treatment." },
  { t: "Nothing, schools can ban anyone", ok: false, fb: "Banning someone for who they are is unfair treatment." }
 ], why: "Equality means the same rights for everyone, whatever their background." },
 rescue: { hint: "Basic rights are about needs and dignity, not wants.", play: { type: "pick", q: "Which is a basic right?", options: [
  { t: "Being safe from harm", ok: true, fb: "A basic need for every person." },
  { t: "Owning the newest gadget", ok: false, fb: "A want, not a basic right." },
  { t: "Winning every game", ok: false, fb: "No one can promise wins." }
 ], why: "Rights protect basic needs." } },
 recall: { q: "Who has human rights?", options: ["Only adults", "Every person", "Only citizens who vote"], answer: 1, why: "Human rights are universal." },
 skill: "noticing",
 pro: "Human rights officers, aid workers and journalists start from this idea whenever they ask whether someone was treated fairly."
},
{
 id: "m2", course: "Children's rights", title: "Rights for people still growing",
 hook: "Children have special rights because they are still growing and depend on adults. How many can you name?",
 predict: { q: "Do children have rights of their own?", options: ["Yes, special ones for growing up", "No, only adults do"], answer: 0, reveal: "Children have rights such as education and safety, and a say in matters that affect them." },
 ideas: [
  { t: "Special care", d: "Children need extra protection and support while they grow." },
  { t: "A voice", d: "Children should be listened to on matters that affect them." },
  { t: "Best interests", d: "Adults should think first about what is best for the child." }
 ],
 play: { type: "match", q: "Match each right to what it means.", pairs: [
  ["Education", "Going to school and learning"],
  ["Safety", "Protection from harm"],
  ["A voice", "Being listened to on things that affect you"],
  ["Rest and play", "Time to relax and have fun"]
 ], why: "Four examples from the wider set of children's rights. Together they cover learning, safety, being heard and enjoying childhood." },
 stretch: { type: "pick", q: "A council plans a new playground. Which action respects children's right to be heard?", options: [
  { t: "Ask local children for ideas and listen", ok: true, fb: "Children use playgrounds, so their ideas matter." },
  { t: "Ask only adults", ok: false, fb: "Adults miss what children really want." },
  { t: "Decide first, then tell the children", ok: false, fb: "That informs but does not listen." }
 ], why: "Being heard means being asked before the decision, not told after." },
 rescue: { hint: "A voice means being asked, not told.", play: { type: "pick", q: "Which shows a child is being heard?", options: [
  { t: "They are asked and their answer is taken seriously", ok: true, fb: "Asking and listening is real hearing." },
  { t: "They are told what to think", ok: false, fb: "That is not being heard." },
  { t: "They are ignored", ok: false, fb: "That is the opposite of being heard." }
 ], why: "A voice needs both asking and listening." } },
 recall: { q: "What does 'a voice' mean for a child?", options: ["Singing in school", "Being listened to on things that affect them", "Winning every vote"], answer: 1, why: "A voice is the right to be heard on matters that affect you." },
 skill: "people",
 pro: "Child-rights officers, teachers and youth workers work out how children can be heard before adults decide."
},
{
 id: "m3", course: "Research methods", title: "Check before you share",
 hook: "A post says 90 percent of schools break children's rights. Before you share it, what do you check?",
 predict: { q: "What is the first thing to check about a big claim?", options: ["Where the claim came from", "How many likes it has"], answer: 0, reveal: "Likes show popularity, not truth. The source and method show whether to trust it." },
 ideas: [
  { t: "Check the source", d: "Who made the claim, and can you find the original?" },
  { t: "Look for a method", d: "How many people were asked, and how were they chosen?" },
  { t: "Two sources are better", d: "Facts that match across independent sources are stronger." }
 ],
 play: { type: "spot", q: "Tap the weak pieces of evidence.", lines: [
  { t: "A report names its source and sample size.", bad: false, fb: "You can check it." },
  { t: "A post says 'everyone knows' with no source.", bad: true, fb: "No source, no way to check." },
  { t: "A chart with no numbers on its axis.", bad: true, fb: "Without numbers, the picture can mislead." },
  { t: "A dated school record with a signature.", bad: false, fb: "Dated and signed, so it can be checked." }
 ], why: "Strong evidence can be traced and checked. Weak evidence asks you to just trust it." },
 stretch: { type: "sort", q: "Sort each item.", bins: ["Strong evidence", "Weak evidence"], cards: [
  { t: "Official record with date", bin: 0 },
  { t: "Survey with method described", bin: 0 },
  { t: "Rumour passed on by friends", bin: 1 },
  { t: "Photo with no date or place", bin: 1 },
  { t: "Two independent reports agree", bin: 0 },
  { t: "A post saying 'trust me'", bin: 1 }
 ], why: "Strong items show where they came from and how they were made. Weak items ask for blind trust." },
 rescue: { hint: "Strong evidence shows its source and method.", play: { type: "fill", q: "Fill the gaps.", text: "Strong evidence has a clear ___ and a described ___.", blanks: [
  { answer: "source", options: ["source", "mood", "likes"] },
  { answer: "method", options: ["method", "colour", "length"] }
 ], why: "Source and method let others check the claim." } },
 recall: { q: "What makes evidence strong?", options: ["It has many likes", "It shows its source and method", "It is shocking"], answer: 1, why: "A checkable source and method make evidence strong." },
 skill: "noticing",
 pro: "Researchers and journalists at rights groups check every claim before they publish, because a wrong claim can hurt people."
},
{
 id: "m4", course: "Advocacy", title: "Persuade without exaggerating",
 hook: "You want your school to add a quiet study room. You could exaggerate to win. Should you?",
 predict: { q: "What persuades people for longer?", options: ["Big claims that win fast", "Honest facts"], answer: 1, reveal: "Exaggeration works until someone checks. Honest facts keep your cause credible." },
 ideas: [
  { t: "Be honest", d: "Exaggeration wins a moment and loses trust when it is found out." },
  { t: "Know your audience", d: "Choose reasons the decision-maker cares about." },
  { t: "Ask for something clear", d: "Say exactly what you want changed." }
 ],
 play: { type: "decide", q: "Fictional student Yara campaigns for a quiet study room.", steps: [
  { q: "What is her first move?", options: [
   { t: "Run a short survey on who lacks a quiet place", score: 2, fb: "Real numbers make her case stronger." },
   { t: "Say that everyone fails because of the noise", score: 0, fb: "An exaggeration that will not hold up." },
   { t: "Wait for someone else to act", score: 1, fb: "Nothing changes unless someone speaks up." }
  ] },
  { q: "The survey shows 40 of 100 students asked lack a quiet place. She presents to the principal.", options: [
   { t: "Say 'Four in ten of the students we asked lack a quiet place'", score: 2, fb: "True and clear." },
   { t: "Say 'Almost everyone has no place'", score: 0, fb: "It overstates her own result." },
   { t: "Say 'Many students might maybe have trouble'", score: 1, fb: "Too vague to persuade." }
  ] }
 ], why: "Honest numbers and a clear request make an advocate more convincing, not less." },
 stretch: { type: "multi", q: "Pick the parts of an honest campaign.", options: [
  { t: "Show real survey numbers", ok: true },
  { t: "Invent a shocking story", ok: false },
  { t: "Say clearly what change you want", ok: true },
  { t: "Insult the principal", ok: false }
 ], why: "Facts and a clear request persuade. Made-up stories and insults lose trust." },
 rescue: { hint: "Use your real numbers and ask for one clear change.", play: { type: "pick", q: "Which sentence is most honest and clear?", options: [
  { t: "Four in ten of the students we asked have no quiet place", ok: true, fb: "A real number and a real group." },
  { t: "Everyone is failing because of noise", ok: false, fb: "It overstates." },
  { t: "Things are bad", ok: false, fb: "Too vague." }
 ], why: "Say what you found, no more and no less." } },
 recall: { q: "Why avoid exaggeration in a campaign?", options: ["It loses trust when it is found out", "It is too short", "It costs money"], answer: 0, why: "A found exaggeration hurts the cause and the person who made it." },
 skill: "arguing",
 pro: "Advocates at charities and rights groups win change with clear facts and one clear request."
}
] };

window.TRY_LEARN["paralegal-studies"] = { v: 1, missions: [
{
 id: "m1", course: "Legal basics", title: "Read the paper before the details",
 hook: "A paralegal gets a pile of papers on day one. What matters first: who is involved and what the paper is for.",
 predict: { q: "Which do you check first on a new legal paper?", options: ["The font and colour", "Who is involved and the date"], answer: 1, reveal: "Parties and dates decide who is bound and by when. Style comes last." },
 ideas: [
  { t: "Parties", d: "Parties are the people or groups named in a legal document." },
  { t: "Dates and deadlines", d: "A missed date can end a case, so dates are checked twice." },
  { t: "Kinds of documents", d: "Contracts, letters and forms each do a different job." }
 ],
 play: { type: "fill", q: "Fill the gaps.", text: "A contract names the ___, the date, and what each side will ___.", blanks: [
  { answer: "parties", options: ["parties", "fonts", "colours"] },
  { answer: "do", options: ["do", "wish", "guess"] }
 ], why: "Who, when and what each must do are the three things to find first." },
 stretch: { type: "pick", q: "A letter says 'by the 5th' but does not say which month. What do you do?", options: [
  { t: "Ask the lawyer to confirm the exact date", ok: true, fb: "A missing month could mean a missed deadline." },
  { t: "Assume it means this month", ok: false, fb: "A guess here can cost a case." },
  { t: "Ignore the line", ok: false, fb: "Deadlines are the most important lines." }
 ], why: "When a date is unclear, never guess. Ask." },
 rescue: { hint: "Look for who, when and what.", play: { type: "pick", q: "Which is most important to find on a new contract?", options: [
  { t: "The names of the parties", ok: true, fb: "Who is bound comes first." },
  { t: "The paper colour", ok: false, fb: "It does not matter." },
  { t: "The font size", ok: false, fb: "It does not matter." }
 ], why: "Start with who is involved." } },
 recall: { q: "What are the parties in a contract?", options: ["The people or groups named in it", "The dates", "The headings"], answer: 0, why: "Parties are the people or groups who sign or are named." },
 skill: "noticing",
 pro: "Paralegals read new papers for parties, dates and deadlines before anything else, because a lawyer relies on those details."
},
{
 id: "m2", course: "Research skills", title: "The filing chain",
 hook: "A missing page can sink a case. Careful filing is a paralegal's quiet superpower.",
 predict: { q: "A new paper arrives. What is the best habit?", options: ["Keep it in one big pile", "Label and file it at once"], answer: 1, reveal: "A pile hides papers. Labelled pages are found in seconds.", viz: {"kind":"steps","items":["Label it","File it","Log it"]} },
 ideas: [
  { t: "Label everything", d: "Add name, date and case number to every page." },
  { t: "One place per paper", d: "A fixed folder system lets anyone find a page in seconds." },
  { t: "Keep a log", d: "Record what came in and when." }
 ],
 play: { type: "order", q: "Put the filing steps in order.", items: ["Receive the paper", "Check date and parties", "Label it with case name and date", "File it in the right folder", "Log that it is filed, and where"], why: "Checking before labelling stops wrong labels. Logging last gives a record of what was done." },
 stretch: { type: "scene", q: "A fictional file room. Tap the mistakes.", spots: [
  { label: "Unlabelled stack on a chair", ok: true, fb: "Nothing can be found, and papers may be lost." },
  { label: "Folders in case number order", ok: false, fb: "That is a good habit, not a mistake." },
  { label: "Open file on the lobby table", ok: true, fb: "Visitors could read private papers." },
  { label: "Locked cabinet and log sheet", ok: false, fb: "That is a good habit, not a mistake." }
 ], why: "A tidy room protects both the case and the client's privacy." },
 rescue: { hint: "Can a stranger find it in ten seconds?", play: { type: "pick", q: "Which filing habit is best?", options: [
  { t: "Label, file and log each paper at once", ok: true, fb: "Nothing gets lost." },
  { t: "Pile papers and sort on Friday", ok: false, fb: "Papers are lost in piles." },
  { t: "Keep papers in your bag", ok: false, fb: "Others cannot find them, and they may be lost." }
 ], why: "Do it at once, in the same way each time." } },
 recall: { q: "What should every page have?", options: ["Name, date and case number", "A drawing", "A nickname"], answer: 0, why: "Name, date and case number make a page easy to find." },
 skill: "planning",
 pro: "Paralegals and legal assistants keep case files that a lawyer can open and trust at any moment."
},
{
 id: "m3", course: "Contracts", title: "Counting days exactly",
 hook: "A lease needs 14 days notice. Notice is given on 10 March. On which day does it end?",
 predict: { q: "Notice is given on 10 March for 14 days, counting from the next day. Which day is the end?", options: ["24 March", "14 March"], answer: 0, reveal: "If the contract counts this way, it ends on 24 March.", viz: {"kind":"range","min":10,"max":24,"lo":11,"hi":24,"mark":24,"unit":"March","label":"14 days"} },
 ideas: [
  { t: "Count exactly", d: "Add the days to the start date. Many notices count day 1 as the next day, but check the contract." },
  { t: "Check the clause", d: "Each contract says how notice must be given." },
  { t: "Double-check dates", d: "A second reader catches slips." }
 ],
 play: { type: "calc", q: "A fictional lease needs 14 days notice, given on 10 March. Day 1 is 11 March. Which day of March does it end?", given: [
  { k: "Notice given", v: "10 March" }, { k: "Days of notice", v: 14 }
 ], answer: 24, tol: 0, unit: "March", steps: ["Day 1 is the 11th, so add 14 days to the 10th", "10 + 14 = 24"], why: "Always check the clause, since some contracts count from the next day or skip weekends." },
 stretch: { type: "calc", q: "A 30-day notice is given on 5 March. Day 1 is 6 March. March has 31 days. Which day of April does it end?", given: [
  { k: "Notice given", v: "5 March" }, { k: "Days of notice", v: 30 }, { k: "Days in March", v: 31 }
 ], answer: 4, tol: 0, unit: "April", steps: ["5 + 30 = 35", "35 - 31 = 4, so it is day 4 of April"], why: "Month ends are where counting mistakes happen. Write the dates out when unsure." },
 rescue: { hint: "Add the days to the start day.", play: { type: "calc", q: "Notice is given on 2 March for 10 days. Day 1 is 3 March. Which day of March does it end?", given: [
  { k: "Notice given", v: "2 March" }, { k: "Days", v: 10 }
 ], answer: 12, tol: 0, unit: "March", steps: ["Day 1 is the 3rd, so add 10 days to the 2nd", "2 + 10 = 12"], why: "A start day plus the number of days." } },
 recall: { q: "Why check the clause about notice?", options: ["It shows how days are counted", "It chooses the font", "It names the judge"], answer: 0, why: "The clause says exactly how notice must be given and counted." },
 skill: "numbers",
 pro: "Paralegals work out deadlines for notices, filings and court dates, and a lawyer signs off after a second check."
},
{
 id: "m4", course: "Ethics", title: "Know your limits",
 hook: "A friend asks you, a paralegal, 'Is my contract fair? Just tell me what to do.' You are not a lawyer.",
 predict: { q: "A friend asks for legal advice. What is the right response?", options: ["Pass it to a lawyer, you cannot give legal advice", "Tell them what you would do"], answer: 0, reveal: "In many places paralegals support lawyers and may not give legal advice on their own. A lawyer is the right person." },
 ideas: [
  { t: "Know your limits", d: "In many places paralegals support lawyers and may not give legal advice on their own." },
  { t: "Keep files private", d: "Documents stay within the team." },
  { t: "Own your mistakes", d: "Report errors quickly so they can be fixed." }
 ],
 play: { type: "decide", q: "Fictional paralegal Karim works on a client file.", steps: [
  { q: "He spots a wrong date that he typed in a letter already filed.", options: [
   { t: "Tell the lawyer at once", score: 2, fb: "Quick honesty lets the error be fixed." },
   { t: "Hope no one notices", score: 0, fb: "A hidden error can grow into a bigger one." },
   { t: "Quietly change it with no record", score: 1, fb: "Fixing is good, but hiding it leaves a gap in the record." }
  ] },
  { q: "A friend asks what is in a client's file 'out of curiosity'.", options: [
   { t: "Say you cannot share anything about clients", score: 2, fb: "Clear and polite." },
   { t: "Share one small detail", score: 0, fb: "Small details can still identify someone." },
   { t: "Show only the first page", score: 1, fb: "Still sharing private papers." }
  ] }
 ], why: "Honesty about mistakes and privacy for clients are the two habits that make a legal team trusted." },
 stretch: { type: "multi", q: "Pick the safe habits.", options: [
  { t: "Close files when you leave your desk", ok: true },
  { t: "Text photos of files to a friend", ok: false },
  { t: "Report your own mistakes quickly", ok: true },
  { t: "Fix a mistake without telling anyone", ok: false }
 ], why: "Closing files and honesty protect clients and the team. Sharing and hiding both break trust." },
 rescue: { hint: "Private stays private. Mistakes get reported.", play: { type: "pick", q: "You made a typing error in a filed letter. Best move?", options: [
  { t: "Tell the lawyer right away", ok: true, fb: "Quick reporting limits the damage." },
  { t: "Wait to see if it matters", ok: false, fb: "Deadlines may pass while you wait." },
  { t: "Change it and say nothing", ok: false, fb: "Hidden fixes leave a gap in the record." }
 ], why: "Report errors at once." } },
 recall: { q: "Can a paralegal give legal advice on their own?", options: ["Yes, if they know the law", "No, a lawyer should give it", "Only to friends"], answer: 1, why: "In many places paralegals support lawyers and may not give legal advice on their own." },
 skill: "people",
 pro: "Paralegals earn the lawyer's trust by keeping client matters private and reporting mistakes at once."
}
] };

window.TRY_LEARN["forensic-science"] = { v: 1, missions: [
{
 id: "m1", course: "Lab skills", title: "A fair test",
 hook: "Two soaps, one stain. The test only means something if you change just one thing.",
 predict: { q: "To test two soaps on stains, what should stay the same?", options: ["The cloth and the stain size", "Nothing, vary everything"], answer: 0, reveal: "If the cloth and stain also differ, you cannot tell which change did the work." },
 ideas: [
  { t: "Change one thing", d: "Only the thing you are testing should differ between samples." },
  { t: "Keep the rest the same", d: "Same cloth, same time, same amount: these are your controls." },
  { t: "Repeat it", d: "Run the test three times so one odd result does not mislead." }
 ],
 play: { type: "spot", q: "A student tests which soap removes a stain best. Tap what makes it unfair.", lines: [
  { t: "Same cloth and stain size for each soap", bad: false, fb: "Fair: these are controlled." },
  { t: "One soap used warm water, the other cold", bad: true, fb: "Two things differ, so the result is unclear." },
  { t: "Each rinse lasts 30 seconds", bad: false, fb: "Same time for both, so it is fair." },
  { t: "Soap A was tried on a different cloth type", bad: true, fb: "Cloth also changed, so you cannot tell what caused the result." }
 ], why: "A fair test changes one thing at a time. Anything else that differs can fake the result." },
 stretch: { type: "order", q: "Put a fair test in order.", items: ["Pick the one thing to change", "Keep everything else the same", "Run the test", "Repeat and compare results"], why: "Plan first, then test, then repeat. Repeating shows whether the result holds." },
 rescue: { hint: "Only one thing should differ.", play: { type: "pick", q: "Which setup is a fair test of two soaps?", options: [
  { t: "Same cloth, stain and water, different soap", ok: true, fb: "Only the soap differs." },
  { t: "Different cloth and different soap", ok: false, fb: "Two things differ." },
  { t: "Different water and different soap", ok: false, fb: "Two things differ." }
 ], why: "One change per test." } },
 recall: { q: "In a fair test, how many things should you change?", options: ["Two", "As many as possible", "One"], answer: 2, why: "Changing one thing shows what caused the result." },
 skill: "noticing",
 pro: "Forensic lab staff run fair, repeatable tests, so results can be checked by anyone."
},
{
 id: "m2", course: "Trace evidence", title: "Common or one of a kind",
 hook: "A single thread can link two places, but only if you know how rare it is.",
 predict: { q: "A common blue cotton thread is found at a scene. How strong is it alone?", options: ["Weak alone, since many items match", "Proof of who was there"], answer: 0, reveal: "Common items match many sources. Rare or unique ones point to one." },
 ideas: [
  { t: "Shared by many", d: "Evidence such as a common fabric colour fits thousands of sources." },
  { t: "Points to one source", d: "Pieces that fit together, like a torn edge, link to one item." },
  { t: "Add clues", d: "Several weak clues together can be stronger than one." }
 ],
 play: { type: "sort", q: "Sort each clue by how well it points to one source.", bins: ["Shared by many", "Points to one source"], cards: [
  { t: "A blue cotton fibre", bin: 0 },
  { t: "A common shoe size", bin: 0 },
  { t: "Torn edges that fit together", bin: 1 },
  { t: "Plain white paint", bin: 0 },
  { t: "A broken key tip that fits the key", bin: 1 },
  { t: "A black pen colour", bin: 0 }
 ], why: "Fitting pieces point to one source. Common colours and sizes do not." },
 stretch: { type: "pick", q: "A scene has a common blue fibre AND a torn glove piece that fits a suspect's torn glove exactly. Which is stronger?", options: [
  { t: "The glove piece, because it fits only one glove", ok: true, fb: "A match that fits exactly points to one source." },
  { t: "The blue fibre, because it is blue", ok: false, fb: "Many items are blue." },
  { t: "They are equal", ok: false, fb: "The glove piece is far more specific." }
 ], why: "Specific matches beat common ones. Add them up for the full picture." },
 rescue: { hint: "Think: how many things could it come from?", play: { type: "pick", q: "Which clue is rarer?", options: [
  { t: "A broken piece that fits one object exactly", ok: true, fb: "Specific, so rare." },
  { t: "A white thread", ok: false, fb: "White thread is everywhere." },
  { t: "A common shoe size", ok: false, fb: "Many people share it." }
 ], why: "Rare means few possible sources." } },
 recall: { q: "Which kind of evidence points to one source?", options: ["A common colour", "A piece that fits exactly", "A common shoe size"], answer: 1, why: "A matching break fits only one object." },
 skill: "noticing",
 pro: "Trace-evidence examiners compare fibres, paint and tool marks and report how strong each match is."
},
{
 id: "m3", course: "Statistics", title: "How rare are two clues together",
 hook: "A clue seen in 1 of 50 people sounds rare. Two such clues together are even rarer.",
 predict: { q: "A feature is in 1 of 10 people. Another unrelated feature is in 1 of 10. How common is having both?", options: ["1 in 100", "1 in 20"], answer: 0, reveal: "For unrelated features you multiply the chances.", viz: {"kind":"bars","unit":"1 in N","hi":2,"items":[{"t":"Feature A","v":10},{"t":"Feature B","v":10},{"t":"Both","v":100}]} },
 ideas: [
  { t: "Read the odds", d: "'1 in 50' means about 2 people in 100 have it." },
  { t: "Multiply for both", d: "If the features are unrelated, multiply the 'in' numbers to find the share with both." },
  { t: "Rare is not proof", d: "In a big group, even rare matches can happen by chance." }
 ],
 play: { type: "calc", q: "Feature A is in 1 of 50 people and feature B in 1 of 20, unrelated. Both together are 1 in how many?", given: [
  { k: "Feature A", v: "1 in 50" }, { k: "Feature B", v: "1 in 20" }
 ], answer: 1000, tol: 0, unit: "people", steps: ["Unrelated features: multiply", "50 x 20 = 1,000"], why: "Combining clues makes a match much rarer, but still not unique." },
 stretch: { type: "calc", q: "In a city of 5,000 people, about how many would have both A and B (1 in 1,000)?", given: [
  { k: "City size", v: 5000 }, { k: "Chance of both", v: "1 in 1,000" }
 ], answer: 5, tol: 0, unit: "people", steps: ["Chance of both is 1 in 1,000", "5,000 / 1,000 = 5"], why: "Even a 1-in-1,000 match is shared by about 5 people in this city. That is why one match alone is not treated as proof." },
 rescue: { hint: "Multiply the two 'in' numbers.", play: { type: "calc", q: "Feature A is 1 in 4 and feature B is 1 in 5, unrelated. Both together are 1 in how many?", given: [
  { k: "Feature A", v: "1 in 4" }, { k: "Feature B", v: "1 in 5" }
 ], answer: 20, tol: 0, unit: "people", steps: ["Unrelated features: multiply", "4 x 5 = 20"], why: "Multiply the numbers for unrelated features." } },
 recall: { q: "For unrelated features, how do you find how common both are?", options: ["Add the numbers", "Multiply the 'in' numbers", "Subtract them"], answer: 1, why: "Multiplying gives the chance of both." },
 skill: "numbers",
 pro: "Forensic scientists and statisticians say how often a match would happen by chance, so courts can weigh it fairly."
},
{
 id: "m4", course: "Court and ethics", title: "Report what you actually find",
 hook: "A test result does not support what the detective hoped. Do you report it?",
 predict: { q: "A test result disappoints the detective. What should the examiner do?", options: ["Leave it out", "Report it as it is"], answer: 1, reveal: "Findings serve the truth, not either side. Leaving out inconvenient results can lead to wrong decisions." },
 ideas: [
  { t: "Report all results", d: "Include findings that help and findings that do not." },
  { t: "Say what you cannot tell", d: "A good report says what the evidence cannot show." },
  { t: "Stay neutral", d: "Findings serve the truth, not either side." }
 ],
 play: { type: "decide", q: "Fictional examiner Noor has finished a lab test.", steps: [
  { q: "The result does not match the suspect's sample as the detective hoped.", options: [
   { t: "Report the result as it is", score: 2, fb: "Honest results protect both the suspect and the case." },
   { t: "Redo the test until it matches", score: 0, fb: "Repeating until you get the wanted answer is cheating." },
   { t: "Leave that test out of the report", score: 0, fb: "Hiding results can hide the truth." }
  ] },
  { q: "In court, a lawyer asks if the evidence proves who did it. Noor's test shows only a partial match.", options: [
   { t: "Explain exactly what the match does and does not show", score: 2, fb: "Clear and honest, so the court can weigh it." },
   { t: "Say yes to end the questions", score: 0, fb: "That overstates the evidence." },
   { t: "Say no comment", score: 1, fb: "Safe, but the court needs your explanation." }
  ] }
 ], why: "A forensic scientist's value is trust. That means honest results and honest limits." },
 stretch: { type: "scene", q: "An evidence table in a fictional lab. Tap what protects the evidence.", spots: [
  { label: "Sealed, labelled, dated bag", ok: true, fb: "Sealed and labelled, so it can be tracked." },
  { label: "Loose items in an open box", ok: false, fb: "Items can mix or get lost." },
  { label: "Fresh gloves for each item", ok: true, fb: "Stops transfer between items." },
  { label: "Snack on the evidence table", ok: false, fb: "Food can contaminate evidence." }
 ], why: "Clean handling keeps evidence reliable, so the results can be trusted." },
 rescue: { hint: "Honest results, honest limits.", play: { type: "pick", q: "A result is not what you hoped. What do you do?", options: [
  { t: "Report it as it is", ok: true, fb: "Honesty first." },
  { t: "Retest until it changes", ok: false, fb: "That bends the answer." },
  { t: "Skip it", ok: false, fb: "That hides facts." }
 ], why: "The result is the result." } },
 recall: { q: "What should a forensic report include?", options: ["Only results that help one side", "All results and their limits", "Only the final guess"], answer: 1, why: "A trusted report includes all results and says what they cannot show." },
 skill: "arguing",
 pro: "Forensic scientists explain their findings in court, so honest and careful reports matter as much as lab skill."
}
] };
