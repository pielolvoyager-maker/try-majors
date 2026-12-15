/* Tryversity v6 learning missions: sciences faculty. */
window.TRY_LEARN = window.TRY_LEARN || {};

window.TRY_LEARN["mathematics"] = { v: 1, missions: [
{ id: "m1", course: "Introduction to Algebra", title: "Find the rule", skill: "noticing",
  hook: "Can you know the 100th number in a pattern without counting up to 100?", viz: { kind: "bars", items: [{ t: "Place 1", v: 5 }, { t: "Place 2", v: 8 }, { t: "Place 3", v: 11 }, { t: "Place 4", v: 14 }] },
  predict: { q: "A pattern goes 5, 8, 11, 14. What is the 10th number?", options: ["30", "32", "35"], answer: 1, reveal: "Each step adds 3, so the number at place n is 3n + 2. At place 10 that is 32." },
  ideas: [
    { t: "A pattern has a rule", d: "The jump from one number to the next stays the same, or follows a clear plan. Finding it is the first job." },
    { t: "Use n for the place", d: "Let n be the place in the line. For 5, 8, 11 the rule 3n + 2 gives 5 when n is 1, then 8 when n is 2." },
    { t: "Test your rule", d: "Try the rule on two or three known places. If all match, trust it for place 100.", viz: { kind: "steps", items: ["Pick places", "Use the rule", "Check matches", "Trust it"] } } ],
  play: { type: "calc", q: "The pattern 5, 8, 11, 14 continues. What number is at place 25?", given: [ { k: "Rule", v: "3n + 2" }, { k: "Place", v: "n = 25" } ], answer: 77, tol: 0, unit: "", steps: ["Put 25 in place of n.", "3 x 25 = 75.", "75 + 2 = 77."], why: "Once you have the rule, any place is one quick sum. No counting needed." },
  stretch: { type: "pick", q: "A hall has 14 seats in row 1, and every next row has 2 more seats. Which rule gives the seats in row n?", options: [
    { t: "2n + 12", ok: true, fb: "Right. Row 1 gives 14 and each row adds 2." },
    { t: "2n + 14", ok: false, fb: "Test it: row 1 would have 16 seats, not 14." },
    { t: "14n + 2", ok: false, fb: "That adds 14 seats per row. The step is 2, not 14." } ],
    why: "Always test row 1. The step size goes next to n, and the leftover goes after it." },
  rescue: { hint: "Find the jump between two neighbours first. That jump is the number next to n.", play: { type: "fill", q: "Complete the sentence about 4, 7, 10, 13.", text: "The pattern adds ___ each time, so the next number is ___.", blanks: [ { answer: "3", options: ["2", "3", "4"] }, { answer: "16", options: ["15", "16", "17"] } ], why: "13 + 3 = 16. Spotting the jump comes before any rule." } },
  recall: { q: "How can you find the number at place 100 without counting up?", options: ["Use a rule with n", "Use the last number", "Take the average"], answer: 0, why: "The rule 3n + 2 jumps straight to any place." },
  pro: "Software engineers use patterns like this to predict how much storage or time a program will need as it grows." },
{ id: "m2", course: "Logic and Proof", title: "If this, then that", skill: "arguing",
  hook: "All cats are animals. Does that mean all animals are cats?",
  predict: { q: "All squares are rectangles. Are all rectangles squares?", options: ["Yes", "No"], answer: 1, reveal: "No. A 2 by 5 rectangle is not a square. Flipping an if-then statement often breaks it." },
  ideas: [
    { t: "If-then statements", d: "If A is true, then B is true. 'If it is a square, then it has 4 sides' is true." },
    { t: "The flip can fail", d: "Swapping the parts gives 'If it has 4 sides, then it is a square.' That one is false. A rhombus or rectangle breaks it." },
    { t: "One counterexample is enough", d: "One example that makes the claim false kills it. You do not need a hundred.", viz: { kind: "steps", items: ["Claim", "One example", "It breaks", "Claim fails"] } } ],
  play: { type: "pick", q: "Claim: all prime numbers are odd. Which single example breaks the claim?", options: [
    { t: "9", ok: false, fb: "9 is odd, and it is not prime because 3 x 3 = 9." },
    { t: "2", ok: true, fb: "Yes. 2 is prime and even, so the claim fails." },
    { t: "15", ok: false, fb: "15 is odd and not prime, so it does not test the claim." },
    { t: "1", ok: false, fb: "1 is odd, and it is not counted as prime." } ],
    why: "A counterexample must be a number that fits the first part (prime) and breaks the second (odd)." },
  stretch: { type: "spot", q: "Tap the lines that wrongly flip an if-then statement.", lines: [
    { t: "A multiple of 10 is a multiple of 5. A multiple of 5 is not always a multiple of 10.", bad: false, fb: "This one handles the flip correctly: 15 is a multiple of 5 only." },
    { t: "Every square is a rectangle, so every rectangle is a square.", bad: true, fb: "A 2 by 5 rectangle has unequal sides, so it is not a square." },
    { t: "A multiple of 4 is even. An even number is not always a multiple of 4.", bad: false, fb: "Correct, 6 is even but not a multiple of 4." },
    { t: "Every multiple of 6 is a multiple of 3, so every multiple of 3 is a multiple of 6.", bad: true, fb: "9 is a multiple of 3 but not of 6." },
    { t: "A shape with 3 sides is a triangle, and every triangle has 3 sides.", bad: false, fb: "Both directions are true here." } ],
    why: "Before you flip a statement, test it with one example. If you find a break, the flip is false." },
  rescue: { hint: "Look for one example that fits the first half of the claim but breaks the second half.", play: { type: "fill", q: "Finish the sentence.", text: "A single example that breaks a claim is called a ___.", blanks: [ { answer: "counterexample", options: ["proof", "counterexample", "guess"] } ], why: "One counterexample is enough to show a claim is false." } },
  recall: { q: "What is one example that breaks a claim called?", options: ["A proof", "A counterexample", "A converse"], answer: 1, why: "One counterexample is enough to show a claim is false." },
  pro: "Lawyers, programmers and scientists test claims with counterexamples before they trust them." },
{ id: "m3", course: "Calculus I", title: "How fast, right now?", skill: "numbers",
  hook: "A speedometer shows your speed at one instant. How could you get that from a table of distances?", viz: { kind: "bars", items: [{ t: "At 10 s", v: 100 }, { t: "At 20 s", v: 400 }], unit: "m" },
  predict: { q: "A car is at 100 m after 10 s and 400 m after 20 s. What is its average speed in between?", options: ["20 m/s", "30 m/s", "40 m/s"], answer: 1, reveal: "It travelled 300 m in 10 s, so the average speed is 30 m/s." },
  ideas: [
    { t: "Rate means change over change", d: "Speed is distance change divided by time change. It works for money, heat and growth too.", viz: { kind: "steps", items: ["Distance change", "Time change", "Divide"] } },
    { t: "Shrink the gap", d: "Average speed over 1 second is closer to the speed at one instant than over 10 seconds. Squeeze the gap smaller and smaller." },
    { t: "Rate is slope", d: "On a distance graph, a steeper line means faster. Calculus finds the slope at a single point." } ],
  play: { type: "calc", q: "A runner is 9 m from the start at 3 s and 25 m from the start at 5 s. Average speed between these times?", given: [ { k: "Distance at 3 s", v: "9 m" }, { k: "Distance at 5 s", v: "25 m" } ], answer: 8, tol: 0.01, unit: "m/s", steps: ["Distance covered: 25 - 9 = 16 m.", "Time taken: 5 - 3 = 2 s.", "Speed = 16 / 2 = 8 m/s."], why: "Average rate is change in distance divided by change in time." },
  stretch: { type: "calc", q: "A ball's distance is t x t metres at time t seconds. Find the average speed between t = 3 s and t = 3.1 s.", given: [ { k: "Distance at 3 s", v: "9 m" }, { k: "Distance at 3.1 s", v: "9.61 m" } ], answer: 6.1, tol: 0.05, unit: "m/s", steps: ["Distance gained: 9.61 - 9 = 0.61 m.", "Time gap: 3.1 - 3 = 0.1 s.", "0.61 / 0.1 = 6.1 m/s, which is close to the exact speed of 6 m/s at 3 s."], why: "A smaller gap gives a closer answer. Calculus pushes the gap to zero and lands on 6 m/s exactly." },
  rescue: { hint: "Speed = distance divided by time. Take the distance covered, then divide by the time taken.", play: { type: "estimate", q: "A cyclist covers 60 m in 4 s. What is her speed?", min: 0, max: 40, step: 1, unit: "m/s", start: 5, answer: [14, 16], why: "60 / 4 = 15 m/s." } },
  recall: { q: "How do you find average speed?", options: ["Distance times time", "Time divided by distance", "Distance divided by time"], answer: 2, why: "Speed is the change in distance over the change in time." },
  pro: "Engineers use rates of change to design brakes and bridges. Economists use them to see how fast prices move." },
{ id: "m4", course: "Introduction to Probability", title: "Is the game fair?", skill: "people",
  hook: "Your class runs a dice game at a fair. Players pay 2 coins and hope to win. Is it fair to them?",
  predict: { q: "You roll two dice. What are the chances the total is 7?", options: ["1 in 12", "1 in 6", "1 in 3"], answer: 1, reveal: "6 of the 36 possible pairs make 7, like 1+6, 2+5 and 3+4 and their flips. That is 1 in 6.", viz: { kind: "bars", items: [{ t: "Total 7", v: 6 }, { t: "All pairs", v: 36 }], unit: "pairs", hi: 0 } },
  ideas: [
    { t: "Count the outcomes", d: "Chance = ways to win divided by all equally likely ways. Two dice have 36 pairs." },
    { t: "Average return", d: "A 12 coin prize with a 1 in 6 chance returns 2 coins on average.", viz: { kind: "bars", items: [{ t: "Prize", v: 12 }, { t: "Average return", v: 2 }], unit: "coins", hi: 1 } },
    { t: "Fair means break-even", d: "If average return equals the entry price, the game is fair. If lower, players lose a little each time.", viz: { kind: "bars", items: [{ t: "Entry price", v: 2 }, { t: "Average return", v: 2 }], unit: "coins" } } ],
  play: { type: "decide", q: "A stall charges 2 coins and pays 9 coins when two dice total 7. Players get back 1.5 coins per game on average.", steps: [
    { q: "A teacher asks if the game is fair to players. What do you say?", options: [
      { t: "No. On average players lose 0.5 coin per game.", score: 2, fb: "Honest and exact: 9 x 1/6 = 1.5, and they paid 2." },
      { t: "Yes, because some people do win.", score: 0, fb: "Winning sometimes does not make it fair. Look at the average." },
      { t: "It is fair enough, it is for charity.", score: 1, fb: "The cause is good, but players should still know the real odds." } ] },
    { q: "The money goes to charity. What do you do?", options: [
      { t: "Put up a sign with the odds and let people choose.", score: 2, fb: "Players decide knowing the facts. Fundraising stays honest." },
      { t: "Hide the odds so more people play.", score: 0, fb: "Hiding odds is unfair, even for a good cause." },
      { t: "Make it fair at 1.5 coins entry.", score: 1, fb: "That is fair, though the stall raises less. A sign is a simpler fix." } ] } ],
    why: "A fair game means the average return matches the price. Telling people the odds is part of being honest." },
  stretch: { type: "calc", q: "Entry is 2 coins, the prize is 9 coins, and the chance of winning is 1 in 6. After 120 games, how many coins does the stall expect to keep?", given: [ { k: "Average return per game", v: "9 x 1/6 = 1.5 coins" }, { k: "Entry", v: "2 coins" }, { k: "Games", v: "120" } ], answer: 60, tol: 0.5, unit: "coins", steps: ["Average loss for a player: 2 - 1.5 = 0.5 coin per game.", "Over 120 games: 120 x 0.5 = 60 coins."], why: "Small average edges add up over many games. That is why odds matter." },
  rescue: { hint: "Average return is the prize multiplied by the chance of winning.", play: { type: "fill", q: "Entry is 2 coins. Prize is 6 coins when a die shows 6.", text: "The average return is ___ coin per game, so players lose ___ coin per game.", blanks: [ { answer: "1", options: ["1", "2", "6"] }, { answer: "1", options: ["0", "1", "2"] } ], why: "6 x 1/6 = 1 coin back on average, and 2 - 1 = 1 coin lost." } },
  recall: { q: "A game costs 2 coins and pays 9 coins with a 1 in 6 chance. What is the average return?", options: ["1.5 coins", "2 coins", "9 coins"], answer: 0, why: "9 x 1/6 = 1.5 coins, which is less than the 2 coin price." },
  pro: "Game designers and insurers use average return to price games and policies so that people know what they are agreeing to." }
] };

window.TRY_LEARN["statistics"] = { v: 1, missions: [
{ id: "m1", course: "Introduction to Statistics", title: "Labels or numbers?", skill: "noticing",
  hook: "Is your shoe size a number or a label? The answer changes which chart you can draw.",
  predict: { q: "Which of these is a category, not a measurement?", options: ["Favourite colour", "Height in cm", "Test score"], answer: 0, reveal: "Colours are labels you can count but not average. Height and score are numbers." },
  ideas: [
    { t: "Categories are labels", d: "Eye colour, favourite subject and bus route are categories. You can count how many in each group." },
    { t: "Numbers are measured or counted", d: "Height, minutes on a phone and pets owned are numbers. You can add them and find an average." },
    { t: "The type picks the chart", d: "Bar charts show category counts. Histograms and line graphs suit measured numbers." } ],
  play: { type: "sort", q: "Sort each item by the kind of data it gives.", bins: ["Category", "Number"], cards: [
    { t: "Eye colour", bin: 0 }, { t: "Height in cm", bin: 1 }, { t: "Favourite subject", bin: 0 }, { t: "Minutes on a phone", bin: 1 }, { t: "Number of pets owned", bin: 1 }, { t: "Bus route name", bin: 0 } ],
    why: "If you can sensibly find an average, it is a number. If you can only count the group, it is a category." },
  stretch: { type: "match", q: "Match each situation with the best chart.", pairs: [
    ["Favourite lunch of 40 students", "Bar chart"], ["Heights of 30 students", "Histogram"], ["Temperature every hour", "Line graph"], ["Share of time on apps", "Pie chart"] ],
    why: "Bars count groups, histograms show spread of measurements, lines show change over time, pies show parts of a whole." },
  rescue: { hint: "Ask: could I work out an average of this? If yes, it is a number.", play: { type: "pick", q: "Which one is a number you can measure?", options: [
    { t: "Hair colour", ok: false, fb: "Hair colour is a label." },
    { t: "Number of siblings", ok: true, fb: "Yes. You can count it and average it." },
    { t: "Favourite game", ok: false, fb: "A favourite is a category." } ], why: "Numbers can be added and averaged. Labels can only be counted by group." } },
  recall: { q: "Which kind of data can you average?", options: ["Colours", "Numbers", "Names"], answer: 1, why: "Only numbers can be added and averaged." },
  pro: "Market researchers pick the chart type first, then build the survey results page around it." },
{ id: "m2", course: "Introduction to Statistics", title: "Which average lies?", skill: "numbers",
  hook: "Five friends compare pocket money. One of them is much richer. Whose number tells the truth?", viz: { kind: "bars", items: [{ t: "Friend A", v: 4 }, { t: "Friend B", v: 5 }, { t: "Friend C", v: 5 }, { t: "Friend D", v: 6 }, { t: "Friend E", v: 40 }], unit: "coins", hi: 4 },
  predict: { q: "Pocket money in coins: 4, 5, 5, 6, 40. Which is a fairer 'typical' value?", options: ["The mean, 12", "The median, 5"], answer: 1, reveal: "One huge value drags the mean up to 12. The middle value, 5, ignores it.", viz: { kind: "bars", items: [{ t: "Mean", v: 12 }, { t: "Median", v: 5 }], unit: "coins", hi: 1 } },
  ideas: [
    { t: "Mean", d: "Add all values and divide by how many there are. Every value pulls on it, even a very large one." },
    { t: "Median", d: "Line the values up in order and take the middle one. A single huge value does not move it." },
    { t: "Outliers", d: "An outlier is a value far from the rest. With outliers, the median often describes a typical case better." } ],
  play: { type: "multi", q: "When is the median a better 'typical value' than the mean?", options: [
    { t: "House prices in a town with one mansion", ok: true, fb: "The mansion pulls the mean up." },
    { t: "Heights of a class", ok: false },
    { t: "Wages in a small firm where the owner earns far more", ok: true, fb: "The owner's pay stretches the mean." },
    { t: "Quiz scores of 7, 8, 8, 9, 9", ok: false },
    { t: "Race times where one runner fell and took an hour", ok: true, fb: "One slow time distorts the mean." } ],
    why: "Use the median when a few extreme values would drag the mean away from a typical case." },
  stretch: { type: "calc", q: "Four students have a mean score of 60. A fifth student scores 100. What is the new mean?", given: [ { k: "Mean of 4 students", v: "60" }, { k: "New score", v: "100" } ], answer: 68, tol: 0.01, unit: "", steps: ["Total of 4 scores: 4 x 60 = 240.", "New total: 240 + 100 = 340.", "New mean: 340 / 5 = 68."], why: "To use a mean, go back to the total. Add the new score, then divide by the new count." },
  rescue: { hint: "Write the numbers in order and pick the one in the middle.", play: { type: "pick", q: "What is the median of 3, 7, 9, 12, 20?", options: [
    { t: "9", ok: true, fb: "Yes. Two values sit below it and two above." },
    { t: "10.2", ok: false, fb: "That is the mean, 51 divided by 5." },
    { t: "12", ok: false, fb: "12 is the fourth value, not the middle." } ], why: "The median is the middle value of an ordered list." } },
  recall: { q: "Which average ignores one huge value?", options: ["The mean", "The total", "The median"], answer: 2, why: "The median is the middle value, so extreme values barely move it." },
  pro: "Government agencies report the median household income because a few very high earners would distort the mean." },
{ id: "m3", course: "Sampling and Survey Methods", title: "Pick a fair sample", skill: "planning",
  hook: "Ask only your friends who the best singer is. Does that tell you what the whole school thinks?",
  predict: { q: "Which sample best shows what the whole school thinks?", options: ["10 close friends", "50 students picked at random", "The first 50 into the canteen"], answer: 1, reveal: "Random picking gives every student the same chance. Friends and canteen queues miss many kinds of students." },
  ideas: [
    { t: "Sample versus population", d: "The population is everyone you care about. A sample is the smaller group you actually ask." },
    { t: "Bias sneaks in", d: "If the way you pick people favours some kinds of students, your answers lean the same way." },
    { t: "Match the groups", d: "If 30 percent of the school is in grade 10, aim for about 30 percent of the sample.", viz: { kind: "bars", items: [{ t: "School", v: 30 }, { t: "Sample", v: 30 }], unit: "% grade 10" } } ],
  play: { type: "spot", q: "Tap the survey plans that will give a biased result.", lines: [
    { t: "Ask only students in the canteen at lunch about canteen food.", bad: true, fb: "Students who skip the canteen are never asked." },
    { t: "Pick names from the full school register using random numbers.", bad: false, fb: "Everyone has the same chance." },
    { t: "Ask every tenth name on the school register.", bad: false, fb: "A fixed, fair rule covers the whole school." },
    { t: "Ask 50 students, a mix of grades picked from each grade list.", bad: false, fb: "Each grade is represented." },
    { t: "Put a poll on one social media group and use whoever answers.", bad: true, fb: "Only people in that group who feel strongly will answer." } ],
    why: "Fair samples are picked by chance and cover each group in the population." },
  stretch: { type: "calc", q: "A school has 600 students: 300 in grade 9, 180 in grade 10 and 120 in grade 11. You sample 50 in proportion. How many from grade 10?", given: [ { k: "Grade 10 students", v: "180 of 600" }, { k: "Sample size", v: "50" } ], answer: 15, tol: 0, unit: "students", steps: ["Grade 10 is 180 / 600 = 0.3 of the school.", "0.3 x 50 = 15 students."], why: "Matching group shares keeps the sample like the school." },
  rescue: { hint: "A good sample reflects the whole group, and you choose people by chance.", play: { type: "fill", q: "Complete the rule.", text: "A sample should be ___ of the whole group, and chosen by ___.", blanks: [ { answer: "typical", options: ["typical", "friendly", "large"] }, { answer: "chance", options: ["chance", "choice", "luck of friends"] } ], why: "Typical and random keeps your survey fair." } },
  recall: { q: "How should a sample be chosen?", options: ["By chance, covering each group", "From your friends", "From volunteers only"], answer: 0, why: "Chance and coverage reduce bias." },
  pro: "Polling companies spend more effort choosing who to ask than on the maths that follows." },
{ id: "m4", course: "Statistics and Society", title: "Honest charts", skill: "arguing",
  hook: "Same numbers, two charts. One makes a tiny rise look huge. Which would you publish?",
  predict: { q: "A bar chart's axis starts at 90, not 0. A rise from 92 to 95 looks like...", options: ["A tiny change", "A huge jump"], answer: 1, reveal: "Cutting off the bottom of the axis makes the bars grow out of proportion. 92 to 95 is only about a 3 percent rise.", viz: { kind: "bars", items: [{ t: "Before", v: 92 }, { t: "After", v: 95 }], hi: 1 } },
  ideas: [
    { t: "Start bars at zero", d: "Bar height should match the number. If you start the axis higher, the picture exaggerates." },
    { t: "Say how many", d: "'Students say' means little if only 8 answered. Report the number you asked." },
    { t: "Do not claim too much", d: "A survey shows what people said, not why. Say what the data can and cannot prove." } ],
  play: { type: "decide", q: "You are reporting a school poll for the newsletter.", steps: [
    { q: "Your chart's axis starts at 90 so a small rise looks big. A friend says it looks better. What do you do?", options: [
      { t: "Start at 0, or mark the axis break clearly.", score: 2, fb: "Readers see the true size of the change." },
      { t: "Keep it. People will work it out.", score: 0, fb: "Most readers glance and trust the picture." },
      { t: "Remove the axis numbers so it is less obvious.", score: 0, fb: "That hides the trick instead of fixing it." } ] },
    { q: "Only 8 students answered. How do you write it?", options: [
      { t: "'8 students answered, so treat this as a hint.'", score: 2, fb: "Honest about size and strength." },
      { t: "'Students say...'", score: 0, fb: "That suggests the whole school agrees." },
      { t: "Leave out the number of answers.", score: 1, fb: "Not a lie, but readers cannot judge the result." } ] } ],
    why: "Honest statistics show true sizes and say how much data stands behind a claim." },
  stretch: { type: "multi", q: "Which habits make a chart honest?", options: [
    { t: "Label axes and units", ok: true, fb: "Readers know what the numbers mean." },
    { t: "Show how many people answered", ok: true, fb: "Readers can judge how much to trust it." },
    { t: "Pick the colour that makes the result look bigger", ok: false },
    { t: "Hide results that do not fit your story", ok: false },
    { t: "Start bar charts at zero", ok: true, fb: "Bars then match the real sizes." } ],
    why: "Honest charts show the full picture, the size of the sample and true scales." },
  rescue: { hint: "Ask: would a quick glance leave the reader with a true idea of the size?", play: { type: "spot", q: "Tap the line that could mislead readers.", lines: [
    { t: "Chart title: 'Lunch choices of 40 students'", bad: false, fb: "Clear and honest." },
    { t: "Axis cut at 90 so a 3 percent rise looks huge", bad: true, fb: "The picture overstates the change." },
    { t: "Axis labelled 'number of students'", bad: false, fb: "Units help readers." },
    { t: "Note: 'asked in March only'", bad: false, fb: "Context helps readers judge." } ], why: "A cut axis exaggerates differences." } },
  recall: { q: "A bar chart's axis starts at 90, not 0. What can happen?", options: ["Big changes look tiny", "Small changes look huge", "Nothing changes"], answer: 1, why: "A cut axis makes bars grow out of proportion." },
  pro: "Data journalists and analysts are trusted because their charts do not exaggerate." }
] };

window.TRY_LEARN["physics"] = { v: 1, missions: [
{ id: "m1", course: "Mechanics I", title: "Push, mass, speed up", skill: "noticing",
  hook: "Give a toy trolley and a loaded trolley the same push. Which one leaps ahead?",
  predict: { q: "Two trolleys get the same push. One is twice as heavy. How does its speeding up compare?", options: ["Half as much", "The same", "Twice as much"], answer: 0, reveal: "Same force, double the mass, half the acceleration. Heavy things are harder to speed up." },
  ideas: [
    { t: "Force changes motion", d: "A force is a push or pull. Acceleration is how fast speed changes, so measuring it needs distance and time." },
    { t: "Mass resists", d: "Mass is how much matter an object has. A bigger mass needs a bigger force for the same change in speed." },
    { t: "F = m x a", d: "Force (N) = mass (kg) x acceleration (m/s2).", viz: { kind: "steps", items: ["Force 6 N", "Divide by mass", "Get 3 m/s2"] } } ],
  play: { type: "scene", q: "You want to find a trolley's acceleration on a track. Tap the two tools you need.", spots: [
    { label: "Stopwatch", ok: true, fb: "You need the time taken to reach a speed." },
    { label: "Ruler or track marks", ok: true, fb: "You need distance, to find speeds." },
    { label: "Thermometer", ok: false, fb: "Temperature is not part of this measurement." },
    { label: "Mirror", ok: false, fb: "It would not help measure motion." } ],
    why: "Acceleration comes from how speed changes over time. That needs distance and time." },
  stretch: { type: "calc", q: "A 12 N force pushes a 3 kg trolley. What is its acceleration?", given: [ { k: "Force", v: "12 N" }, { k: "Mass", v: "3 kg" } ], answer: 4, tol: 0.01, unit: "m/s2", steps: ["Use F = m x a, so a = F / m.", "a = 12 / 3 = 4 m/s2."], why: "Divide the force by the mass to get the acceleration." },
  rescue: { hint: "More mass means less acceleration for the same push.", play: { type: "pick", q: "The same force pushes a 1 kg cart and a 4 kg cart. Which speeds up most?", options: [
    { t: "The 1 kg cart", ok: true, fb: "Right. Less mass, more acceleration." },
    { t: "The 4 kg cart", ok: false, fb: "A heavier cart resists more." },
    { t: "Both the same", ok: false, fb: "Mass changes the result." } ], why: "Acceleration = force divided by mass, so smaller mass gives larger acceleration." } },
  recall: { q: "Which equation links force, mass and acceleration?", options: ["F = m + a", "F = m / a", "F = m x a"], answer: 2, why: "Force equals mass times acceleration." },
  pro: "Car designers use F = m x a to work out how strong brakes and engines must be." },
{ id: "m2", course: "Mechanics I", title: "Energy of motion", skill: "numbers",
  hook: "A car at 20 m/s hits a wall. Is it twice as bad as at 10 m/s? It is worse than that.",
  predict: { q: "A car doubles its speed. Its motion energy becomes...", options: ["2 times", "4 times", "8 times"], answer: 1, reveal: "Motion energy depends on speed squared, so double the speed means 4 times the energy.", viz: { kind: "bars", items: [{ t: "Speed x1", v: 1 }, { t: "Speed x2", v: 4 }], unit: "x energy", hi: 1 } },
  ideas: [
    { t: "Kinetic energy", d: "Moving objects carry energy. The formula is half of mass times speed squared, in joules." },
    { t: "Speed counts twice", d: "The speed is squared. Doubling it multiplies the energy by 2 x 2 = 4." },
    { t: "Energy changes form", d: "Brakes turn motion energy into heat. More energy means a longer stopping distance.", viz: { kind: "steps", items: ["Motion energy", "Brakes", "Heat"] } } ],
  play: { type: "calc", q: "A 2 kg ball moves at 3 m/s. Find its kinetic energy using half x mass x speed squared.", given: [ { k: "Mass", v: "2 kg" }, { k: "Speed", v: "3 m/s" } ], answer: 9, tol: 0.01, unit: "J", steps: ["Speed squared: 3 x 3 = 9.", "Half of the mass: 0.5 x 2 = 1.", "Energy = 1 x 9 = 9 J."], why: "Square the speed first, then multiply by half the mass." },
  stretch: { type: "calc", q: "A 1000 kg car moves at 10 m/s, then speeds up to 20 m/s. How many more joules of kinetic energy does it have at 20 m/s?", given: [ { k: "Mass", v: "1000 kg" }, { k: "Speeds", v: "10 and 20 m/s" } ], answer: 150000, tol: 1, unit: "J", steps: ["At 10 m/s: 0.5 x 1000 x 100 = 50,000 J.", "At 20 m/s: 0.5 x 1000 x 400 = 200,000 J.", "Difference: 200,000 - 50,000 = 150,000 J."], why: "Double the speed, 4 times the energy: 50,000 becomes 200,000." },
  rescue: { hint: "Square the speed first. Only then multiply by half the mass.", play: { type: "fill", q: "Finish the idea.", text: "If speed doubles, energy is multiplied by ___ because speed is ___.", blanks: [ { answer: "4", options: ["2", "4", "8"] }, { answer: "squared", options: ["added", "squared", "halved"] } ], why: "Speed squared: 2 x 2 = 4." } },
  recall: { q: "Doubling speed multiplies kinetic energy by...", options: ["4", "2", "8"], answer: 0, why: "Energy depends on speed squared." },
  pro: "Road safety engineers use speed-squared energy to explain why a small speed cut makes crashes much less severe." },
{ id: "m3", course: "Introductory Physics Lab", title: "Measure like a scientist", skill: "noticing",
  hook: "Why do scientists time 10 swings of a pendulum instead of one?",
  predict: { q: "10 swings take 18.4 s. How long is one swing?", options: ["1.84 s", "18.4 s", "184 s"], answer: 0, reveal: "18.4 divided by 10 is 1.84 s. Timing many swings shrinks the effect of your reaction time.", viz: { kind: "steps", items: ["18.4 s total", "Divide by 10", "1.84 s each"] } },
  ideas: [
    { t: "Reaction time errors", d: "Pressing a stopwatch is late by a fraction of a second. On a short event that error is big." },
    { t: "Time many, divide", d: "Time 10 or 20 swings together, then divide. The small error is shared.", viz: { kind: "steps", items: ["Time 10 swings", "Divide by 10", "One swing"] } },
    { t: "Repeat and average", d: "Repeat the whole measurement and take the mean.", viz: { kind: "steps", items: ["Measure", "Repeat", "Take the mean"] } } ],
  play: { type: "spot", q: "Tap the plan steps that make this experiment unfair or unreliable.", lines: [
    { t: "Change the string length and the mass at the same time.", bad: true, fb: "If both change you cannot tell which one caused the result." },
    { t: "Time 10 swings, then divide by 10.", bad: false, fb: "This reduces the effect of your reaction time." },
    { t: "Time only one swing and trust it.", bad: true, fb: "One short timing is mostly reaction error." },
    { t: "Repeat each length three times and use the mean.", bad: false, fb: "Repeats show how reliable a number is." },
    { t: "Keep the swing angle small and the same each time.", bad: false, fb: "Keeping other things fixed makes it fair." } ],
    why: "A fair test changes one thing, repeats readings and measures sensibly." },
  stretch: { type: "calc", q: "20 swings take 31.0 s. What is the time for one swing?", given: [ { k: "Swings", v: "20" }, { k: "Total time", v: "31.0 s" } ], answer: 1.55, tol: 0.005, unit: "s", steps: ["Time for one swing = total time / swings.", "31.0 / 20 = 1.55 s."], why: "Dividing a long measurement keeps the small stopwatch error small." },
  rescue: { hint: "Put the steps of a fair test in the order a scientist would do them.", play: { type: "order", q: "Put the fair-test steps in order.", items: ["Choose one thing to change", "Keep everything else the same", "Measure several times", "Take the mean of the readings", "Compare with your prediction"], why: "Change one thing, hold the rest steady, repeat, average, then compare." } },
  recall: { q: "Why time many swings of a pendulum?", options: ["To get a bigger number", "To shrink the effect of reaction time", "To make the lab longer"], answer: 1, why: "Dividing a long time spreads out the stopwatch error." },
  pro: "Lab technicians in industry repeat and average readings so that a part passes or fails for real reasons, not luck." },
{ id: "m4", course: "Physics Lab Safety and Honesty", title: "The odd reading", skill: "people",
  hook: "One of your five readings is far off. Do you quietly delete it?", viz: { kind: "bars", items: [{ t: "Reading A", v: 1.51 }, { t: "Reading B", v: 1.5 }, { t: "Reading C", v: 1.49 }, { t: "Reading D", v: 1.52 }, { t: "Reading E", v: 1.95 }], unit: "s", hi: 4 },
  predict: { q: "Four readings are 1.51, 1.50, 1.49 and 1.52 s. The fifth is 1.95 s. What should you do first?", options: ["Delete it", "Record it and look for a cause", "Change it to 1.50"], answer: 1, reveal: "Record every reading, mark the odd one, and look for a reason. Then repeat the measurement.", viz: { kind: "steps", items: ["Record all", "Mark odd one", "Find a reason", "Repeat"] } },
  ideas: [
    { t: "Record everything", d: "Never erase or change a reading. Add a note beside it explaining what you think happened." },
    { t: "Look for a cause", d: "Maybe the string slipped or you started late. A reason lets you set the reading aside openly." },
    { t: "Safety is part of the job", d: "Tie back long hair, wear eye protection when asked, and keep bags off walkways." } ],
  play: { type: "decide", q: "You are writing up a pendulum lab with a classmate.", steps: [
    { q: "One reading is far off. What do you do?", options: [
      { t: "Keep it in the table, note the likely cause and repeat that reading.", score: 2, fb: "Open and fair. Others can check your thinking." },
      { t: "Delete it quietly.", score: 0, fb: "Deleting hides what happened and looks like cheating." },
      { t: "Change it to look like the others.", score: 0, fb: "Changing data is dishonest." } ] },
    { q: "Your partner wants to copy your mean without measuring. What do you say?", options: [
      { t: "Offer to share methods and let them do their own readings.", score: 2, fb: "Helping while keeping their work honest." },
      { t: "Say nothing and let them copy.", score: 1, fb: "It avoids a fight, but it does not help them learn." },
      { t: "Hand over your results, then change the table.", score: 0, fb: "Copying and then hiding it is dishonest." } ] } ],
    why: "Honest science keeps all data and explains it. Copying or editing numbers breaks trust." },
  stretch: { type: "scene", q: "Tap the two things that are unsafe in this lab.", spots: [
    { label: "Open bag in the walkway", ok: true, fb: "Someone can trip and drop equipment." },
    { label: "Safety glasses on the bench", ok: false, fb: "They are in the right place to be worn." },
    { label: "Heavy mass over the edge", ok: true, fb: "It can fall on feet. Secure it and keep clear." },
    { label: "Tied-back hair", ok: false, fb: "That is safe practice." } ],
    why: "Spotting hazards before they cause harm is part of lab work." },
  rescue: { hint: "Never edit a result you dislike. Add a note instead.", play: { type: "pick", q: "A reading looks wrong. What is the honest step?", options: [
    { t: "Write it down with a note and repeat it", ok: true, fb: "Honest and useful." },
    { t: "Erase it", ok: false, fb: "That hides evidence." },
    { t: "Ask a friend what number to write", ok: false, fb: "Numbers must come from measuring." } ], why: "Record, note and repeat." } },
  recall: { q: "One reading is far off the others. What is the honest step?", options: ["Delete it quietly", "Change it to match the rest", "Keep it, note a cause, repeat it"], answer: 2, why: "Record every reading and explain it. Never edit data." },
  pro: "In real labs, a record of odd results and how they were handled is checked by colleagues and regulators." }
] };

window.TRY_LEARN["chemistry"] = { v: 1, missions: [
{ id: "m1", course: "General Chemistry I", title: "Atoms and molecules", skill: "noticing",
  hook: "Everything around you is built from about 100 basic ingredients. How do they combine?",
  predict: { q: "Water is H2O. How many atoms are in one water molecule?", options: ["2", "3", "4"], answer: 1, reveal: "Two hydrogen atoms and one oxygen atom make 3 atoms. The small 2 after H counts the hydrogens.", viz: { kind: "bars", items: [{ t: "Hydrogen", v: 2 }, { t: "Oxygen", v: 1 }], unit: "atoms" } },
  ideas: [
    { t: "Elements", d: "An element is one kind of atom, like oxygen or iron. Each has a symbol, such as O or Fe." },
    { t: "Compounds", d: "A compound joins different elements. Water is hydrogen and oxygen, with different traits from either gas alone." },
    { t: "Read formulas", d: "A small number after a symbol counts atoms. CO2 is carbon and oxygen.", viz: { kind: "bars", items: [{ t: "Carbon", v: 1 }, { t: "Oxygen", v: 2 }], unit: "atoms" } } ],
  play: { type: "match", q: "Match each symbol to its element.", pairs: [ ["Na", "Sodium"], ["Fe", "Iron"], ["O", "Oxygen"], ["Cl", "Chlorine"] ], why: "Some symbols come from older names: Na from natrium, Fe from ferrum." },
  stretch: { type: "sort", q: "Sort each substance as an element or a compound.", bins: ["Element", "Compound"], cards: [
    { t: "Oxygen gas, O2", bin: 0 }, { t: "Water, H2O", bin: 1 }, { t: "Iron, Fe", bin: 0 }, { t: "Table salt, NaCl", bin: 1 }, { t: "Carbon dioxide, CO2", bin: 1 }, { t: "Gold, Au", bin: 0 } ],
    why: "Elements have one kind of atom. Compounds join two or more kinds." },
  rescue: { hint: "The small number after a symbol tells you how many atoms of that element.", play: { type: "pick", q: "How many hydrogen atoms are in H2O?", options: [
    { t: "1", ok: false, fb: "That is the oxygen count." },
    { t: "2", ok: true, fb: "The small 2 after H counts hydrogens." },
    { t: "3", ok: false, fb: "3 is the total atoms." } ], why: "Read the number right after each symbol." } },
  recall: { q: "In H2O, what does the small 2 count?", options: ["Hydrogen atoms", "Oxygen atoms", "Water molecules"], answer: 0, why: "A small number counts atoms of the symbol before it." },
  pro: "Pharmacists and food scientists read formulas daily to know what a product contains." },
{ id: "m2", course: "Maths for Chemistry", title: "How strong is it?", skill: "numbers",
  hook: "Two cups of juice, one watery and one thick. Chemists put a number on that difference.",
  predict: { q: "10 g of salt is in 500 mL of water. How many grams are in each litre of the solution?", options: ["10 g", "20 g", "50 g"], answer: 1, reveal: "500 mL is half a litre, so a full litre holds double: 20 g per litre.", viz: { kind: "bars", items: [{ t: "In 500 mL", v: 10 }, { t: "In 1 L", v: 20 }], unit: "g", hi: 1 } },
  ideas: [
    { t: "Concentration", d: "Concentration tells how much substance is dissolved in a given volume of solution, like grams per litre." },
    { t: "Same units first", d: "Change millilitres to litres before you divide. 1000 mL is 1 L.", viz: { kind: "steps", items: ["Spot mL", "Change to L", "Then divide"] } },
    { t: "Diluting", d: "Adding water lowers concentration but does not change how much substance is dissolved." } ],
  play: { type: "calc", q: "10 g of salt is dissolved to make 500 mL of solution. What is the concentration in g per litre?", given: [ { k: "Mass", v: "10 g" }, { k: "Volume", v: "500 mL" } ], answer: 20, tol: 0.01, unit: "g/L", steps: ["Convert: 500 mL = 0.5 L.", "Concentration = mass / volume = 10 / 0.5.", "10 / 0.5 = 20 g/L."], why: "Always convert to litres first." },
  stretch: { type: "calc", q: "You need 250 mL of a solution that has 4 g of salt per litre. How many grams of salt do you weigh out?", given: [ { k: "Volume", v: "250 mL" }, { k: "Concentration", v: "4 g/L" } ], answer: 1, tol: 0.01, unit: "g", steps: ["250 mL = 0.25 L.", "Mass = concentration x volume = 4 x 0.25.", "4 x 0.25 = 1 g."], why: "Concentration times volume gives the mass needed." },
  rescue: { hint: "Concentration = mass divided by volume, with volume in litres.", play: { type: "fill", q: "Finish the formula.", text: "Concentration = mass divided by ___, measured in ___.", blanks: [ { answer: "volume", options: ["volume", "time", "pressure"] }, { answer: "litres", options: ["kilograms", "litres", "metres"] } ], why: "Grams per litre uses litres for volume." } },
  recall: { q: "What is concentration measured in?", options: ["Metres per second", "Grams per litre", "Degrees"], answer: 1, why: "It is mass dissolved per litre of solution." },
  pro: "Pharmacy and water-treatment labs prepare solutions of exact concentration every day." },
{ id: "m3", course: "Chemistry Lab Skills", title: "Is it acid or base?", skill: "making",
  hook: "Red cabbage juice turns pink in lemon juice and green in soapy water. Why?",
  predict: { q: "Which pH value is the most acidic?", options: ["pH 2", "pH 7", "pH 12"], answer: 0, reveal: "Lower pH means more acidic. 7 is neutral, and above 7 is a base.", viz: { kind: "range", min: 0, max: 14, lo: 0, hi: 7, unit: "pH", mark: 2, label: "Acid below 7" } },
  ideas: [
    { t: "The pH scale", d: "pH runs from 0 to 14. Below 7 is acid, 7 is neutral, above 7 is base.", viz: { kind: "range", min: 0, max: 14, lo: 0, hi: 7, unit: "pH", mark: 7, label: "Acid below 7" } },
    { t: "Indicators show it", d: "Indicator paper or juice changes colour with pH. Match the colour to a chart." },
    { t: "Safe testing", d: "Test only what your teacher says. Never taste or sniff an unknown liquid. Use a tiny drop." } ],
  play: { type: "sort", q: "Sort each liquid by what pH tests usually show.", bins: ["Acid", "Neutral", "Base"], cards: [
    { t: "Lemon juice", bin: 0 }, { t: "Pure water", bin: 1 }, { t: "Soapy water", bin: 2 }, { t: "Vinegar", bin: 0 }, { t: "Baking soda in water", bin: 2 }, { t: "Orange juice", bin: 0 } ],
    why: "Citrus and vinegar are acids. Soap and baking soda solutions are mild bases." },
  stretch: { type: "scene", q: "You must test an unknown clear liquid. Tap the two safe steps.", spots: [
    { label: "Dip pH paper using a dropper", ok: true, fb: "A small drop on paper is safe." },
    { label: "Compare colour to the chart", ok: true, fb: "The chart turns colour into pH." },
    { label: "Taste a drop", ok: false, fb: "Never taste anything in a lab." },
    { label: "Sniff the bottle closely", ok: false, fb: "Fumes can harm you. Waft gently only if told to." } ],
    why: "Safe testing uses small amounts and tools, never taste or close sniffing." },
  rescue: { hint: "7 is the middle. Below is acid, above is base.", play: { type: "pick", q: "A liquid has pH 9. What is it?", options: [
    { t: "A weak base", ok: true, fb: "Right. It is above 7." },
    { t: "An acid", ok: false, fb: "Acids are below 7." },
    { t: "Neutral", ok: false, fb: "Neutral is exactly 7." } ], why: "Above 7 is a base." } },
  recall: { q: "What does a pH below 7 mean?", options: ["Base", "Neutral", "Acid"], answer: 2, why: "Below 7 is acid." },
  pro: "Pool technicians and farmers test pH regularly so water and soil stay in a safe range." },
{ id: "m4", course: "Green Chemistry and Safety", title: "Strong, but safe", skill: "arguing",
  hook: "Your cleaner works brilliantly but stings skin. Do you ship it?",
  predict: { q: "A stronger cleaner is always better. True or false?", options: ["True", "False"], answer: 1, reveal: "False. Stronger often means harsher on skin, surfaces and the environment. Good design balances cleaning with safety." },
  ideas: [
    { t: "Trade-offs", d: "Chemists balance how well it works with safety and cost. The strongest option is rarely the best." },
    { t: "Honest labels", d: "Labels should say what is inside and give warnings. People deserve the facts they need to stay safe." },
    { t: "Reduce waste", d: "Green chemistry aims to use safer ingredients and make less waste." } ],
  play: { type: "decide", q: "Your team tested a new cleaning spray.", steps: [
    { q: "It irritates skin at the current strength. What now?", options: [
      { t: "Dilute it, retest, and add a clear safety label.", score: 2, fb: "You keep what works and cut the harm." },
      { t: "Sell it and fix the label later.", score: 0, fb: "People could get hurt before the fix." },
      { t: "Keep quiet that it irritates skin.", score: 0, fb: "Hiding a known risk is unfair to users." } ] },
    { q: "Leftover test spray remains. Where does it go?", options: [
      { t: "Follow the lab's waste rules.", score: 2, fb: "Waste rules protect people and water." },
      { t: "Mix it with other cleaners to use it up.", score: 0, fb: "Mixing cleaners can make dangerous gases." },
      { t: "Pour it away without checking rules.", score: 1, fb: "Some products should not go down drains." } ] } ],
    why: "Real chemistry includes being honest about risk and handling waste properly." },
  stretch: { type: "multi", q: "Which are good lab safety habits?", options: [
    { t: "Wear safety glasses when told", ok: true, fb: "Eyes are easily harmed." },
    { t: "Label every container", ok: true, fb: "Unlabelled containers cause mistakes." },
    { t: "Mix chemicals to see what happens", ok: false },
    { t: "Read the safety sheet before you start", ok: true, fb: "It lists hazards and first aid." },
    { t: "Eat snacks at the bench", ok: false } ],
    why: "Safe labs depend on planning, labelling and wearing protection." },
  rescue: { hint: "If you know a risk, share it and reduce it.", play: { type: "pick", q: "You find your product can sting skin. What is the best step?", options: [
    { t: "Tell your team, reduce the strength and add a warning", ok: true, fb: "You act on what you know." },
    { t: "Hope no one notices", ok: false, fb: "Ignoring a risk is unsafe." },
    { t: "Sell it only to friends", ok: false, fb: "The risk stays the same." } ], why: "Share risks and fix them." } },
  recall: { q: "Your cleaner works well but irritates skin. What is the best step?", options: ["Reduce strength, retest, add a warning", "Sell it and fix the label later", "Keep the risk quiet"], answer: 0, why: "Act on a known risk and warn the people who use it." },
  pro: "Product safety chemists decide when a formula is safe enough and what warning the label must carry." }
] };

window.TRY_LEARN["biology"] = { v: 1, missions: [
{ id: "m1", course: "Cell Biology", title: "Inside a cell", skill: "noticing",
  hook: "Every living thing is made of cells. What is packed inside one?",
  predict: { q: "Which part holds a cell's instructions (DNA)?", options: ["The nucleus", "The cell wall", "The membrane"], answer: 0, reveal: "The nucleus stores DNA, the instructions for building and running the cell." },
  ideas: [
    { t: "Cells are small units", d: "A cell is the smallest unit of life. Your body has trillions of them working together." },
    { t: "Parts have jobs", d: "The nucleus holds DNA, mitochondria release energy, and the membrane controls what goes in and out." },
    { t: "Plants add extras", d: "Plant cells also have a cell wall for support and chloroplasts that capture light to make food." } ],
  play: { type: "scene", q: "Tap the two parts that plant cells have but animal cells do not.", spots: [
    { label: "Chloroplasts", ok: true, fb: "They capture light for photosynthesis." },
    { label: "Cell wall", ok: true, fb: "It gives the plant cell a firm shape." },
    { label: "Nucleus", ok: false, fb: "Both plant and animal cells have one." },
    { label: "Mitochondria", ok: false, fb: "Both release energy for the cell." } ],
    why: "Chloroplasts and a cell wall are the plant-only extras." },
  stretch: { type: "match", q: "Match each cell part to its job.", pairs: [ ["Nucleus", "Holds the cell's DNA"], ["Mitochondria", "Releases energy"], ["Membrane", "Controls what enters and leaves"], ["Chloroplast", "Captures light to make food"] ], why: "A cell works like a tiny town where every building has a job." },
  rescue: { hint: "Plants make their own food using light. Which part captures it?", play: { type: "pick", q: "Which part captures light in a plant cell?", options: [
    { t: "Chloroplast", ok: true, fb: "Yes, it holds the green pigment." },
    { t: "Nucleus", ok: false, fb: "The nucleus holds DNA." },
    { t: "Membrane", ok: false, fb: "The membrane is the boundary." } ], why: "Chloroplasts power photosynthesis." } },
  recall: { q: "Which part of a cell holds the DNA?", options: ["The membrane", "The nucleus", "The wall"], answer: 1, why: "The nucleus stores DNA." },
  pro: "Lab scientists use microscopes to spot diseased cells in samples." },
{ id: "m2", course: "Genetics Basics", title: "Pass it on", skill: "numbers",
  hook: "Two brown-eyed parents have a blue-eyed child. How can hidden traits skip a generation?",
  predict: { q: "Both parents carry one dominant (B) and one recessive (b) gene. What share of children show the recessive trait?", options: ["1 in 4", "1 in 2", "3 in 4"], answer: 0, reveal: "Each parent passes B or b with equal chance. Only b with b shows the recessive trait: 1 in 4.", viz: { kind: "bars", items: [{ t: "bb box", v: 1 }, { t: "All boxes", v: 4 }], unit: "boxes", hi: 0 } },
  ideas: [
    { t: "Genes come in pairs", d: "You get one version of each gene from each parent. Versions are called alleles." },
    { t: "Dominant and recessive", d: "A dominant allele shows even with one copy. A recessive one shows only with two copies." },
    { t: "Punnett square", d: "A small grid lists every way two parents' alleles can pair. Count the boxes.", viz: { kind: "bars", items: [{ t: "BB", v: 1 }, { t: "Bb", v: 2 }, { t: "bb", v: 1 }], unit: "boxes", hi: 2 } } ],
  play: { type: "calc", q: "Two Bb parents have offspring. In a Punnett square, 1 of 4 boxes is bb. What percent of offspring is expected to show the recessive trait?", given: [ { k: "Boxes in total", v: "4" }, { k: "bb boxes", v: "1" } ], answer: 25, tol: 0.01, unit: "%", steps: ["Boxes are BB, Bb, Bb and bb.", "1 of 4 boxes is bb.", "1 / 4 = 25 percent."], why: "Chance equals favourable boxes over all boxes." },
  stretch: { type: "estimate", q: "A breeder has 400 offspring from many Bb x Bb pairs. About how many do you expect to show the recessive trait?", min: 0, max: 400, step: 10, unit: "offspring", start: 200, answer: [90, 110], why: "400 x 1/4 = 100. Real counts wobble around it." },
  rescue: { hint: "Each parent has one B and one b. Write the 4 pairings.", play: { type: "fill", q: "Complete the sentence.", text: "A recessive trait shows only when the child has ___ copies of the recessive allele.", blanks: [ { answer: "two", options: ["one", "two", "no"] } ], why: "One dominant copy hides a recessive one." } },
  recall: { q: "What share of Bb x Bb children show the recessive trait?", options: ["1 in 2", "3 in 4", "1 in 4"], answer: 2, why: "Only bb shows it, 1 of 4 boxes." },
  pro: "Genetic counsellors use Punnett-style chances to explain family risks in plain language." },
{ id: "m3", course: "Ecology", title: "Who eats whom", skill: "systems",
  hook: "Remove one animal from a habitat and the whole community can change. Why?",
  predict: { q: "In a food chain, where does the energy start?", options: ["In sunlight, captured by plants", "In the top predator", "In the soil's water"], answer: 0, reveal: "Plants capture light energy. Everything else gets it by eating." },
  ideas: [
    { t: "Producers and consumers", d: "Plants are producers. Animals that eat them are consumers, then predators eat consumers." },
    { t: "Arrows show energy", d: "An arrow points from the food to the eater.", viz: { kind: "steps", items: ["Grass", "Grasshopper", "Frog"] } },
    { t: "Energy shrinks", d: "As a rough rule, only about 10 percent passes up each step. The rest is used or lost as heat." } ],
  play: { type: "order", q: "Put this food chain in order, from the energy source up.", items: ["Grass", "Grasshopper", "Frog", "Snake", "Hawk"], why: "Each arrow points from the eaten to the eater." },
  stretch: { type: "calc", q: "Grass holds 10,000 kJ of energy. Assume 10 percent passes on at each step. How much reaches the frog (grass, grasshopper, frog)?", given: [ { k: "Grass", v: "10,000 kJ" }, { k: "Passed on", v: "10% per step" } ], answer: 100, tol: 0.01, unit: "kJ", steps: ["Grasshopper gets 10% of 10,000 = 1,000 kJ.", "Frog gets 10% of 1,000 = 100 kJ."], why: "Each step keeps about one tenth, so food chains stay short." },
  rescue: { hint: "Energy flows from the eaten animal to the eater.", play: { type: "pick", q: "In grass, grasshopper, frog, who is the producer?", options: [
    { t: "Grass", ok: true, fb: "Plants make their own food." },
    { t: "Grasshopper", ok: false, fb: "It eats grass." },
    { t: "Frog", ok: false, fb: "It eats insects." } ], why: "Producers make food using light." } },
  recall: { q: "In a food chain, how much energy passes up each step?", options: ["About one tenth", "All of it", "None"], answer: 0, why: "Each step keeps about 10 percent." },
  pro: "Wildlife managers study food webs to predict how removing one species could affect others." },
{ id: "m4", course: "Field Biology", title: "Study it, do no harm", skill: "people",
  hook: "A rare bird nests near a path. How can you study it without hurting it?",
  predict: { q: "Which is the better way to count nesting birds?", options: ["Watch from a distance", "Walk right up to the nest"], answer: 0, reveal: "Watching from a distance keeps animals calm and your data natural." },
  ideas: [
    { t: "Do no harm", d: "Observe quietly, take only what you need, and leave habitats as you found them." },
    { t: "Ask permission", d: "Many sites have rules or owners. Check what is allowed before you collect or photograph." },
    { t: "Share responsibly", d: "Do not post exact nest locations of rare species. Too many visitors can harm them." } ],
  play: { type: "decide", q: "You and a friend are surveying wildlife at a quiet nature reserve.", steps: [
    { q: "A rare bird has nested. Your friend wants a close photo. What do you suggest?", options: [
      { t: "Use a zoom lens from far away or skip it.", score: 2, fb: "The bird stays undisturbed." },
      { t: "Move closer, just this once.", score: 0, fb: "Stress can make parents abandon a nest." },
      { t: "Clear a few branches for a better view.", score: 0, fb: "Changing the nest area harms it." } ] },
    { q: "Your friend wants to post the exact nest location online. What do you say?", options: [
      { t: "Share the species, not the location.", score: 2, fb: "People enjoy it without crowding the nest." },
      { t: "Post it. More fans means more help.", score: 0, fb: "Crowds can drive the birds away." },
      { t: "Post it but ask people to stay away.", score: 1, fb: "Some people will go anyway." } ] } ],
    why: "Good field biology protects the animals and places it studies." },
  stretch: { type: "multi", q: "Which are good field-study habits?", options: [
    { t: "Take notes on what you see and when", ok: true, fb: "Dated notes are useful data." },
    { t: "Take only photos, leave only footprints", ok: true, fb: "Leave the site as you found it." },
    { t: "Pick flowers to bring home", ok: false },
    { t: "Check site rules before you start", ok: true, fb: "Permission avoids harm and trouble." },
    { t: "Chase animals for a better look", ok: false } ],
    why: "Observe with care, take notes and follow the rules." },
  rescue: { hint: "Think of the animal first.", play: { type: "spot", q: "Tap the line that could harm wildlife.", lines: [
    { t: "Watch from behind a bush with binoculars.", bad: false, fb: "A quiet distance is good." },
    { t: "Walk through the nesting area to count eggs.", bad: true, fb: "Stepping near nests can crush eggs and scare parents." },
    { t: "Write down time, place and weather.", bad: false, fb: "Notes make data useful." },
    { t: "Leave no litter.", bad: false, fb: "Clean sites protect habitat." } ], why: "Keep distance from nests." } },
  recall: { q: "How can you count nesting birds without harming them?", options: ["Walk up to the nest", "Watch from a distance", "Clear branches for a view"], answer: 1, why: "Distance keeps animals calm and nests safe." },
  pro: "Conservation biologists build trust with landowners and communities by studying without disturbing." }
] };

window.TRY_LEARN["biotechnology"] = { v: 1, missions: [
{ id: "m1", course: "Cell Biology for Biotechnology", title: "Cells as tiny factories", skill: "noticing",
  hook: "Bread rises because tiny yeast cells are working inside the dough.",
  predict: { q: "What gas from yeast makes bread dough rise?", options: ["Oxygen", "Carbon dioxide", "Hydrogen"], answer: 1, reveal: "Yeast eats sugar and releases carbon dioxide. The gas bubbles stretch the dough.", viz: { kind: "steps", items: ["Yeast eats sugar", "Releases CO2", "Dough rises"] } },
  ideas: [
    { t: "Cells do chemistry", d: "Living cells turn food into energy and useful chemicals all the time." },
    { t: "We put them to work", d: "Biotechnology picks the right cells and gives them the right food and conditions." },
    { t: "Old and new", d: "Bread and yoghurt are old examples. New ones include enzymes in washing powder and fuels from algae." } ],
  play: { type: "match", q: "Match each living helper to what it does.", pairs: [ ["Yeast", "Makes dough rise"], ["Yoghurt bacteria", "Thicken milk"], ["Enzymes in washing powder", "Break down stains"], ["Algae", "Can be grown for biofuel"] ], why: "Different cells and their molecules do different jobs." },
  stretch: { type: "pick", q: "A brewery wants yeast to grow faster. Which change helps most?", options: [
    { t: "Give it food and the right warmth", ok: true, fb: "Yeast grows well with sugar and moderate warmth." },
    { t: "Boil the mixture", ok: false, fb: "Too much heat kills yeast." },
    { t: "Take away all the food", ok: false, fb: "No food means no growth." } ],
    why: "Right food and right conditions keep cells working." },
  rescue: { hint: "Yeast needs food and the right warmth.", play: { type: "fill", q: "Finish the sentence.", text: "Yeast eats ___ and releases ___ gas, which makes dough rise.", blanks: [ { answer: "sugar", options: ["sugar", "salt", "metal"] }, { answer: "carbon dioxide", options: ["carbon dioxide", "helium", "chlorine"] } ], why: "Sugar in, gas out." } },
  recall: { q: "Which gas makes dough rise?", options: ["Oxygen", "Neon", "Carbon dioxide"], answer: 2, why: "Yeast releases CO2." },
  pro: "Food and brewing technologists choose and tune microbes to make bread, cheese and drinks the same every time." },
{ id: "m2", course: "Microbiology Basics", title: "Doubling fast", skill: "numbers",
  hook: "One bacterium can become millions in a day. How is that possible?",
  predict: { q: "Bacteria double every 20 minutes. Starting from 1, how many are there after 1 hour?", options: ["3", "6", "8"], answer: 2, reveal: "3 doublings in an hour: 1, 2, 4, 8. That is 2 x 2 x 2 = 8.", viz: { kind: "bars", items: [{ t: "Start", v: 1 }, { t: "1 doubling", v: 2 }, { t: "2 doublings", v: 4 }, { t: "3 doublings", v: 8 }], hi: 3 } },
  ideas: [
    { t: "Splitting in two", d: "A bacterium grows and splits in two. Each half splits again.", viz: { kind: "steps", items: ["Cell grows", "Splits in two", "Splits again"] } },
    { t: "Doubling is powerful", d: "Doublings multiply: after n doublings you have 2 multiplied by itself n times." },
    { t: "Growth needs care", d: "Food, warmth and space limit growth. Labs control these to grow the right amount." } ],
  play: { type: "calc", q: "A flask starts with 1,000 bacteria that double every 20 minutes. How many are there after 2 hours?", given: [ { k: "Start", v: "1,000" }, { k: "Doubling time", v: "20 min" }, { k: "Time", v: "120 min" } ], answer: 64000, tol: 1, unit: "bacteria", steps: ["120 / 20 = 6 doublings.", "2 x 2 x 2 x 2 x 2 x 2 = 64.", "1,000 x 64 = 64,000."], why: "Count doublings, then multiply." },
  stretch: { type: "calc", q: "One bacterium doubles every 20 minutes and has plenty of food. How many bacteria are there after 4 hours?", given: [ { k: "Start", v: "1 bacterium" }, { k: "Doubling time", v: "20 min" }, { k: "Time", v: "4 hours" } ], answer: 4096, tol: 0, unit: "bacteria", steps: ["4 hours = 240 min, and 240 / 20 = 12 doublings.", "2 multiplied by itself 12 times = 4,096."], why: "Count the doublings, then multiply by 2 that many times. Real flasks slow down when food runs low." },
  rescue: { hint: "Each doubling multiplies by 2.", play: { type: "pick", q: "100 bacteria double 3 times. How many now?", options: [
    { t: "800", ok: true, fb: "100 becomes 200, 400, then 800." },
    { t: "300", ok: false, fb: "That adds 100 three times. Doubling multiplies." },
    { t: "600", ok: false, fb: "Check each doubling." } ], why: "Multiply by 2 each time." } },
  recall: { q: "100 bacteria double 3 times. How many?", options: ["800", "300", "600"], answer: 0, why: "100 x 2 x 2 x 2 = 800." },
  pro: "Hospital labs count bacteria growth to check how strong a sample is." },
{ id: "m3", course: "Bioprocess Fundamentals", title: "Run the tank", skill: "planning",
  hook: "Making a product with cells in a big tank takes planning. What happens, and in what order?",
  predict: { q: "What comes first in a tank run?", options: ["Add starter cells", "Prepare a clean tank and food", "Collect the product"], answer: 1, reveal: "A clean tank with the right food comes first. Without it, unwanted microbes can take over.", viz: { kind: "steps", items: ["Clean and feed", "Add cells", "Hold steady", "Purify"] } },
  ideas: [
    { t: "Clean and feed", d: "The tank is cleaned and filled with nutrients so only the chosen cells grow." },
    { t: "Hold steady", d: "Sensors keep temperature, acidity and mixing steady so cells stay productive." },
    { t: "Finish and purify", d: "After growth, the product is separated and cleaned before use." } ],
  play: { type: "order", q: "Put a tank run in order.", items: ["Prepare the clean tank and food", "Add the starter cells", "Hold temperature steady and mix", "Watch sensors and take samples", "Collect and purify the product"], why: "Preparing and monitoring make runs repeatable." },
  stretch: { type: "scene", q: "Tap the two sensors a team watches to keep yeast healthy.", spots: [
    { label: "Temperature probe", ok: true, fb: "Too hot or too cold slows or kills yeast." },
    { label: "pH probe", ok: true, fb: "Acidity affects growth." },
    { label: "Snack bag", ok: false, fb: "Food and drink stay out of labs." },
    { label: "Door handle", ok: false, fb: "Not a process sensor." } ],
    why: "Healthy cells need steady temperature and acidity." },
  rescue: { hint: "Prepare first, harvest last.", play: { type: "pick", q: "What comes last in a tank run?", options: [
    { t: "Collect and purify the product", ok: true, fb: "Yes, harvest at the end." },
    { t: "Add the starter cells", ok: false, fb: "Cells go in early." },
    { t: "Clean the tank", ok: false, fb: "Cleaning happens before." } ], why: "Product collection is the end." } },
  recall: { q: "What is the last step of a tank run?", options: ["Clean the tank", "Collect and purify", "Add cells"], answer: 1, why: "The product is collected at the end." },
  pro: "Process engineers in pharmaceutical and food plants write step lists like this so every batch is the same." },
{ id: "m4", course: "Bioethics", title: "Label it honestly", skill: "people",
  hook: "Your team made a vitamin using modified yeast. Do buyers deserve to know?",
  predict: { q: "Which is more trustworthy for a company?", options: ["Tell buyers clearly how it is made", "Say as little as possible"], answer: 0, reveal: "Clear information builds trust and lets people choose for themselves." },
  ideas: [
    { t: "Be open", d: "People like to know how products are made, especially for food and health." },
    { t: "Test before selling", d: "Check every batch for safety. A failed test must stop the batch." },
    { t: "Do not oversell", d: "Claims must match the evidence. 'Helps with X' needs proof." } ],
  play: { type: "decide", q: "Your team makes a vitamin from a harmless modified yeast.", steps: [
    { q: "Do you tell buyers how it is made?", options: [
      { t: "Yes, state it clearly on the label.", score: 2, fb: "People can choose." },
      { t: "Only if someone asks.", score: 1, fb: "Better than hiding, but most never ask." },
      { t: "No, it might scare people.", score: 0, fb: "Hiding it can break trust later." } ] },
    { q: "1 of 20 test batches shows contamination. What next?", options: [
      { t: "Stop sale, find the cause, tell customers.", score: 2, fb: "Safety and honesty come first." },
      { t: "Sell the 19 good batches and hush it up.", score: 0, fb: "Customers deserve to know." },
      { t: "Mix the bad batch into others.", score: 0, fb: "That spreads the problem." } ] } ],
    why: "Trust grows when companies are open and put safety before sales." },
  stretch: { type: "spot", q: "Tap the claim that is too strong for the evidence.", lines: [
    { t: "Tested in 3 batches. More tests are planned.", bad: false, fb: "Honest about the limit." },
    { t: "This yeast product cures all diseases.", bad: true, fb: "No product does that, and nobody tested it." },
    { t: "Contains a vitamin made by yeast cells.", bad: false, fb: "Factual and clear." },
    { t: "Store in a cool, dry place.", bad: false, fb: "Useful storage advice." } ],
    why: "Claims should be modest and backed by testing." },
  rescue: { hint: "If you cannot show proof, do not claim it.", play: { type: "pick", q: "Which label line is best?", options: [
    { t: "Made with modified yeast. Tested in the lab.", ok: true, fb: "Clear and checkable." },
    { t: "The only product you will ever need", ok: false, fb: "That is an overclaim." },
    { t: "Do not ask how it is made", ok: false, fb: "That avoids honest information." } ], why: "Honest labels state facts you can check." } },
  recall: { q: "A test batch fails a safety check. What must happen?", options: ["It is sold anyway", "It is mixed into good batches", "It is stopped and checked"], answer: 2, why: "A failed test must stop the batch before it reaches anyone." },
  pro: "Bioethics committees and regulators review claims and safety before products reach shops." }
] };

window.TRY_LEARN["geology"] = { v: 1, missions: [
{ id: "m1", course: "Physical Geology", title: "The rock cycle", skill: "systems",
  hook: "Rocks are never finished. Mountains wear down and new rock forms. How?",
  predict: { q: "Which rock forms when molten rock cools?", options: ["Igneous", "Sedimentary", "Metamorphic"], answer: 0, reveal: "Igneous rock forms when magma or lava cools and hardens.", viz: { kind: "steps", items: ["Molten rock", "Cools", "Igneous rock"] } },
  ideas: [
    { t: "Three families", d: "Igneous rocks cool from molten rock. Sedimentary rocks form from pressed layers. Metamorphic rocks are changed by heat and pressure." },
    { t: "Rocks recycle", d: "Any rock can be weathered, buried, heated or melted into another type over millions of years." },
    { t: "Clues in rocks", d: "Crystals, layers and fossils tell the story of how a rock formed." } ],
  play: { type: "order", q: "Put one path round the rock cycle in order.", items: ["Magma cools into igneous rock", "Weathering breaks rock into sediment", "Sediment is buried and pressed into rock", "Heat and pressure change it into metamorphic rock", "It melts and becomes magma again"], why: "The cycle is slow and has many shortcuts." },
  stretch: { type: "sort", q: "Sort each rock into its family.", bins: ["Igneous", "Sedimentary", "Metamorphic"], cards: [
    { t: "Granite", bin: 0 }, { t: "Basalt", bin: 0 }, { t: "Sandstone", bin: 1 }, { t: "Limestone", bin: 1 }, { t: "Marble", bin: 2 }, { t: "Slate", bin: 2 } ],
    why: "Marble is changed limestone and slate is changed shale." },
  rescue: { hint: "Igneous comes from the Latin word for fire.", play: { type: "pick", q: "Which rock forms from cooled lava?", options: [
    { t: "Basalt", ok: true, fb: "Yes, an igneous rock." },
    { t: "Limestone", ok: false, fb: "That forms from layers of sediment." },
    { t: "Marble", ok: false, fb: "That is changed by heat and pressure." } ], why: "Cooled lava forms igneous rock such as basalt." } },
  recall: { q: "Which rock family forms by cooling magma?", options: ["Igneous", "Sedimentary", "Metamorphic"], answer: 0, why: "Cooling magma forms igneous rock." },
  pro: "Mining and construction geologists identify rocks to decide where to dig and what to build on." },
{ id: "m2", course: "Mineralogy", title: "The scratch test", skill: "noticing",
  hook: "A hard mineral can scratch a softer one. Geologists use this to name unknown minerals.",
  predict: { q: "Quartz has hardness 7 and calcite has 3. Which scratches the other?", options: ["Quartz scratches calcite", "Calcite scratches quartz", "Neither"], answer: 0, reveal: "A harder mineral scratches a softer one. Quartz at 7 beats calcite at 3.", viz: { kind: "bars", items: [{ t: "Calcite", v: 3 }, { t: "Quartz", v: 7 }], unit: "Mohs", hi: 1 } },
  ideas: [
    { t: "Mohs scale", d: "Minerals are ranked 1 (talc, softest) to 10 (diamond, hardest).", viz: { kind: "bars", items: [{ t: "Talc", v: 1 }, { t: "Diamond", v: 10 }], unit: "Mohs", hi: 1 } },
    { t: "Everyday tools", d: "A fingernail is about 2.5 and a steel nail about 5.5. They help bracket a hardness.", viz: { kind: "bars", items: [{ t: "Fingernail", v: 2.5 }, { t: "Steel nail", v: 5.5 }], unit: "Mohs" } },
    { t: "Use many clues", d: "Hardness, colour, shine and how it breaks are checked together before naming a mineral." } ],
  play: { type: "match", q: "Match each mineral to its Mohs hardness.", pairs: [ ["Talc", "1"], ["Calcite", "3"], ["Quartz", "7"], ["Diamond", "10"] ], why: "Remember: talc is the softest and diamond the hardest." },
  stretch: { type: "pick", q: "A mineral scratches calcite (3), but a steel nail (5.5) scratches it. What is its hardness?", options: [
    { t: "Between 3 and 5.5", ok: true, fb: "It is harder than calcite and softer than steel." },
    { t: "Below 3", ok: false, fb: "It scratched calcite, so it is harder than 3." },
    { t: "Above 7", ok: false, fb: "A steel nail scratches it, so it is under 5.5." } ],
    why: "Bracket the number between what it scratches and what scratches it." },
  rescue: { hint: "The harder mineral leaves the scratch.", play: { type: "fill", q: "Finish the rule.", text: "A harder mineral ___ a softer one, and diamond is number ___ on the scale.", blanks: [ { answer: "scratches", options: ["scratches", "melts", "colours"] }, { answer: "10", options: ["1", "7", "10"] } ], why: "Hardness is about scratching." } },
  recall: { q: "A harder mineral does what to a softer one?", options: ["Melts it", "Scratches it", "Colours it"], answer: 1, why: "A harder mineral scratches a softer one." },
  pro: "Gem experts and mining teams use scratch and shine tests for quick field checks before lab analysis." },
{ id: "m3", course: "Field Mapping", title: "Read the map", skill: "planning",
  hook: "A geologist walks into the hills with a map, a compass and a hammer. How do they measure what they see?",
  predict: { q: "On a 1 to 50,000 map, 4 cm is how far in real life?", options: ["200 m", "2 km", "20 km"], answer: 1, reveal: "4 cm x 50,000 = 200,000 cm, which is 2 km.", viz: { kind: "steps", items: ["4 cm", "x 50,000", "200,000 cm", "2 km"] } },
  ideas: [
    { t: "Scale", d: "A scale of 1 to 50,000 means 1 cm on paper is 50,000 cm, or 500 m, on the ground." },
    { t: "Contour lines", d: "Lines join points of equal height. Close lines mean a steep slope." },
    { t: "Field kit", d: "A compass-clinometer measures direction and tilt of layers. A hand lens shows tiny crystals." } ],
  play: { type: "scene", q: "Tap the two tools a field geologist uses to record rock layers.", spots: [
    { label: "Compass-clinometer", ok: true, fb: "It measures direction and tilt." },
    { label: "Notebook and map", ok: true, fb: "Records go on the map with notes." },
    { label: "Ice cream scoop", ok: false, fb: "It is not a geology tool." },
    { label: "Fishing rod", ok: false, fb: "Not for mapping." } ],
    why: "Field geology depends on measuring and recording." },
  stretch: { type: "calc", q: "A hill rises from 100 m to 340 m. Measured on the map, its horizontal distance is 1,200 m. What is the average slope as a percent?", given: [ { k: "Rise (height gained)", v: "340 - 100 = 240 m" }, { k: "Run (horizontal distance)", v: "1,200 m" }, { k: "Percent slope", v: "rise / run x 100" } ], answer: 20, tol: 0.1, unit: "%", steps: ["Slope = rise / run = 240 / 1,200.", "240 / 1,200 = 0.2.", "0.2 x 100 = 20 percent."], why: "Percent slope is rise divided by run, times 100." },
  rescue: { hint: "Multiply the map distance by the scale number.", play: { type: "pick", q: "On a 1 to 10,000 map, 5 cm is how far on the ground?", options: [
    { t: "500 m", ok: true, fb: "5 x 10,000 = 50,000 cm = 500 m." },
    { t: "50 m", ok: false, fb: "Too small by 10 times." },
    { t: "5 km", ok: false, fb: "Too large by 10 times." } ], why: "Convert centimetres to metres by dividing by 100." } },
  recall: { q: "On a 1 to 50,000 map, 1 cm stands for...", options: ["50 m", "5 km", "500 m"], answer: 2, why: "50,000 cm is 500 m." },
  pro: "Geological surveys and mining companies make maps like these to plan roads, tunnels and mines." },
{ id: "m4", course: "Earth Hazards", title: "Warn without panic", skill: "people",
  hook: "Your instruments show a hillside moving 2 cm a week. What do you tell people?",
  predict: { q: "Who should hear first about a worrying measurement?", options: ["Safety authorities and the local community", "Only your classmates"], answer: 0, reveal: "People who can act and those who may be affected should be told early, with clear facts." },
  ideas: [
    { t: "Measure and monitor", d: "Hazards such as landslides give signs. Repeated measurements show whether a slope is speeding up." },
    { t: "Be clear about certainty", d: "Say what you know and what you do not. Over-claiming causes panic and under-claiming causes harm." },
    { t: "Plans save lives", d: "Warning, evacuation routes and practice drills matter as much as the science." } ],
  play: { type: "decide", q: "You are a junior geologist monitoring a steep hillside above a village.", steps: [
    { q: "Readings show the slope moving faster each week. What do you do first?", options: [
      { t: "Report it to your team lead and the authorities with the data.", score: 2, fb: "Experts and officials can act." },
      { t: "Wait a month to be completely sure.", score: 0, fb: "Delay can cost safety." },
      { t: "Post a scary warning online.", score: 0, fb: "Unchecked posts can cause panic." } ] },
    { q: "Locals ask if they must leave tonight. What do you say?", options: [
      { t: "Share what is measured and what is uncertain, and follow official advice.", score: 2, fb: "Clear, honest and calm." },
      { t: "Say there is nothing to worry about.", score: 0, fb: "You do not know that." },
      { t: "Say a disaster is certain tonight.", score: 0, fb: "Overclaiming causes panic." } ] } ],
    why: "Good hazard work is fast, factual and honest about uncertainty." },
  stretch: { type: "multi", q: "Which are signs a slope may be unstable?", options: [
    { t: "New cracks in the ground or walls", ok: true, fb: "Ground movement can crack things." },
    { t: "Trees tilting downhill", ok: true, fb: "A sign that the ground may be creeping." },
    { t: "A clear sunny sky", ok: false },
    { t: "Fresh seepage of water on the slope", ok: true, fb: "Extra water adds weight and weakens soil." },
    { t: "A flat field far from any hill", ok: false } ],
    why: "Geologists look for several signs together." },
  rescue: { hint: "Share facts with the people who can act.", play: { type: "pick", q: "You see fresh cracks in a hillside above homes. Best step?", options: [
    { t: "Report to the authorities with photos and measurements", ok: true, fb: "Clear evidence helps officials act." },
    { t: "Do nothing", ok: false, fb: "The risk stays." },
    { t: "Dig into the slope to see why", ok: false, fb: "That could make it worse." } ], why: "Report calmly with evidence." } },
  recall: { q: "Cracks and tilting trees appear on a slope above homes. First step?", options: ["Report to the authorities with data", "Wait a month to be sure", "Post a scary warning online"], answer: 0, why: "Share facts quickly with the people who can act." },
  pro: "Hazard geologists give early warnings that help communities prepare for landslides and quakes." }
] };

window.TRY_LEARN["biochemistry"] = { v: 1, missions: [
{ id: "m1", course: "General Chemistry for Life Sciences", title: "Molecules of life", skill: "noticing",
  hook: "Your body is built from just a few kinds of big molecules. Which ones?",
  predict: { q: "Which kind of molecule are enzymes?", options: ["Proteins", "Fats", "Sugars"], answer: 0, reveal: "Enzymes are proteins. They speed up chemical reactions in cells." },
  ideas: [
    { t: "Carbohydrates", d: "Sugars and starches are made from glucose units. They are quick fuel for cells." },
    { t: "Proteins", d: "Proteins are chains of amino acids. They build muscle and work as enzymes." },
    { t: "Fats", d: "Fats, also called lipids, store energy and help form cell membranes. Olive oil and butter are mostly fats." } ],
  play: { type: "sort", q: "Sort each item by the main molecule type in it.", bins: ["Carbohydrates", "Proteins", "Fats"], cards: [
    { t: "Glucose", bin: 0 }, { t: "Starch in rice", bin: 0 }, { t: "Egg white", bin: 1 }, { t: "Enzymes", bin: 1 }, { t: "Olive oil", bin: 2 }, { t: "Butter", bin: 2 } ],
    why: "Each family has its own building blocks and its own job." },
  stretch: { type: "match", q: "Match each large molecule to its building blocks.", pairs: [ ["Protein", "Amino acids"], ["Starch", "Glucose units"], ["Fat", "Fatty acids and glycerol"], ["DNA", "Nucleotides"] ], why: "Big molecules are made by linking many small units." },
  rescue: { hint: "Think about which family builds muscle.", play: { type: "pick", q: "Which molecule type are muscle fibres mostly made of?", options: [
    { t: "Proteins", ok: true, fb: "Yes, made of amino acids." },
    { t: "Starches", ok: false, fb: "Starch is stored fuel." },
    { t: "Fats", ok: false, fb: "Fats store energy and form membranes." } ], why: "Muscle is protein rich." } },
  recall: { q: "Which molecule type are enzymes?", options: ["Fats", "Proteins", "Sugars"], answer: 1, why: "Enzymes are proteins." },
  pro: "Food scientists measure the amounts of each type in a food to write nutrition labels." },
{ id: "m2", course: "Cell Biology and Enzymes", title: "Lock and key", skill: "systems",
  hook: "An enzyme can do in a second what would take years alone. How?",
  predict: { q: "After an enzyme helps a reaction, what happens to the enzyme?", options: ["It is used up", "It is ready to work again"], answer: 1, reveal: "Enzymes are not used up. One enzyme can work on thousands of molecules." },
  ideas: [
    { t: "Active site", d: "An enzyme has a special pocket called the active site. Only a matching molecule, the substrate, fits." },
    { t: "Speed up", d: "Enzymes make reactions happen faster, so cells can do chemistry quickly." },
    { t: "Reusable", d: "The product leaves and the enzyme is free to work again.", viz: { kind: "steps", items: ["Substrate fits", "Reaction runs", "Product leaves", "Enzyme reused"] } } ],
  play: { type: "fill", q: "Complete the model.", text: "An enzyme's ___ fits only its substrate, like a key in a lock. After the reaction, the enzyme is ___.", blanks: [ { answer: "active site", options: ["active site", "skin", "nucleus"] }, { answer: "reusable", options: ["reusable", "used up", "destroyed"] } ], why: "Matching shape gives the enzyme its specific job." },
  stretch: { type: "spot", q: "Tap the two lines that are false about enzymes.", lines: [
    { t: "Each enzyme usually works on one kind of substrate.", bad: false, fb: "Shape matching makes them specific." },
    { t: "An enzyme is used up in every reaction.", bad: true, fb: "Enzymes are reused." },
    { t: "Enzymes speed up reactions in cells.", bad: false, fb: "That is their job." },
    { t: "Any enzyme can work on any molecule.", bad: true, fb: "The active site only fits a matching molecule." },
    { t: "Enzymes are proteins.", bad: false, fb: "True." } ],
    why: "Specific shape and reuse are key enzyme features." },
  rescue: { hint: "Key and lock: only the right key fits.", play: { type: "pick", q: "In the lock and key model, the substrate is like...", options: [
    { t: "The key that fits the lock", ok: true, fb: "The substrate fits the active site." },
    { t: "The whole lock", ok: false, fb: "The enzyme is the lock." },
    { t: "The door", ok: false, fb: "Not part of the model." } ], why: "Enzyme is the lock, substrate is the key." } },
  recall: { q: "What is the active site of an enzyme?", options: ["Where it is stored", "Its colour", "Where the substrate fits"], answer: 2, why: "It is the pocket that fits the substrate." },
  pro: "Pharma and food companies use enzymes in products from lactose-free milk to stain removers." },
{ id: "m3", course: "Biochemistry Lab Skills", title: "Dilute with care", skill: "numbers",
  hook: "A lab has a strong stock solution. How do you make a weaker one exactly?",
  predict: { q: "You add water to a solution. What happens to its concentration?", options: ["It goes down", "It goes up", "It stays the same"], answer: 0, reveal: "The same amount of substance now sits in more liquid, so the concentration goes down." },
  ideas: [
    { t: "Stock and dilution", d: "Labs keep a strong stock solution and dilute it to the strength they need." },
    { t: "C1 x V1 = C2 x V2", d: "Adding water does not change the amount of substance. Concentration (such as M) times volume matches before and after." },
    { t: "Mix carefully", d: "Measure the stock exactly, then add water up to the mark. Follow your lab's safety rules.", viz: { kind: "steps", items: ["Measure stock", "Add water", "Fill to mark"] } } ],
  play: { type: "calc", q: "10 mL of a 1 M stock is diluted to a total of 100 mL. What is the new concentration in M?", given: [ { k: "Stock", v: "1 M, 10 mL" }, { k: "Final volume", v: "100 mL" } ], answer: 0.1, tol: 0.001, unit: "M", steps: ["Use C1 x V1 = C2 x V2.", "1 x 10 = C2 x 100.", "C2 = 10 / 100 = 0.1 M."], why: "Ten times more volume gives one tenth of the strength." },
  stretch: { type: "calc", q: "You need 50 mL of 0.2 M solution from a 1 M stock. How many mL of stock do you use?", given: [ { k: "Stock", v: "1 M" }, { k: "Target", v: "0.2 M, 50 mL" } ], answer: 10, tol: 0.01, unit: "mL", steps: ["1 x V1 = 0.2 x 50.", "V1 = 10 / 1.", "V1 = 10 mL of stock, then add water to 50 mL."], why: "Work out the amount you need, then divide by the stock strength." },
  rescue: { hint: "Adding water spreads the same substance in more liquid.", play: { type: "pick", q: "You dilute 20 mL of stock to 40 mL. The concentration becomes...", options: [
    { t: "Half", ok: true, fb: "Volume doubled, so concentration halves." },
    { t: "Double", ok: false, fb: "Adding water lowers it." },
    { t: "The same", ok: false, fb: "It changes when you add water." } ], why: "Double volume, half concentration." } },
  recall: { q: "Adding water to a solution makes its concentration...", options: ["Lower", "Higher", "The same"], answer: 0, why: "More liquid, same substance." },
  pro: "Hospital and research labs prepare dilutions from stock solutions many times a day." },
{ id: "m4", course: "Nutrition Science", title: "Test the miracle claim", skill: "arguing",
  hook: "An advert says a powder 'boosts your health in a week'. Is that proven?",
  predict: { q: "Which evidence is stronger for a health claim?", options: ["A large fair trial", "A friend's story"], answer: 0, reveal: "A large, fair trial compares groups and reduces chance. A single story cannot show cause." },
  ideas: [
    { t: "Ask for evidence", d: "A claim needs a fair test with enough people and a comparison group." },
    { t: "Small numbers mislead", d: "A result from 5 people over a week can be chance. Larger trials are more reliable." },
    { t: "Food is varied", d: "Most people get what they need from varied food. Talk to a doctor or parent before big changes." } ],
  play: { type: "decide", q: "A classmate sells a powder with big health claims.", steps: [
    { q: "The advert is based on 5 people for 1 week. What do you say?", options: [
      { t: "That is too small to tell. Ask for a bigger, fair trial.", score: 2, fb: "You judge the evidence, not the hype." },
      { t: "Sounds great, share it.", score: 0, fb: "Small tests can be chance." },
      { t: "It must work because many people like it.", score: 0, fb: "Popular does not mean proven." } ] },
    { q: "A friend asks if they should stop normal meals and use it. What do you say?", options: [
      { t: "Talk to a doctor or parent first. Varied food matters.", score: 2, fb: "A safe, caring answer." },
      { t: "Sure, try it.", score: 0, fb: "Skipping meals can be harmful." },
      { t: "Take extra to be safe.", score: 0, fb: "More is not always safer." } ] } ],
    why: "Check evidence before you share health claims, and be careful with friends' health." },
  stretch: { type: "multi", q: "Which make a health claim more trustworthy?", options: [
    { t: "A large number of participants", ok: true, fb: "Reduces chance." },
    { t: "A comparison group that did not take it", ok: true, fb: "Shows what happens without it." },
    { t: "A famous person says it works", ok: false },
    { t: "Results checked by independent scientists", ok: true, fb: "Others can spot errors." },
    { t: "Before and after photos only", ok: false } ],
    why: "Size, comparison and independent checks build trust." },
  rescue: { hint: "Ask how many people and whether there was a comparison.", play: { type: "spot", q: "Tap the weakest piece of evidence.", lines: [
    { t: "A trial with 2,000 people and a comparison group.", bad: false, fb: "Strong." },
    { t: "One friend says it worked for him.", bad: true, fb: "One story proves little." },
    { t: "Independent scientists reviewed the results.", bad: false, fb: "Good practice." },
    { t: "Results published with the methods.", bad: false, fb: "Transparent." } ], why: "One story is not evidence." } },
  recall: { q: "Which is the strongest evidence for a health claim?", options: ["One friend's story", "A large fair trial with a comparison group", "A famous person's opinion"], answer: 1, why: "Size and a comparison group reduce the role of chance." },
  pro: "Dietitians and health reporters check the evidence behind claims before telling the public." }
] };

window.TRY_LEARN["microbiology"] = { v: 1, missions: [
{ id: "m1", course: "Cell Biology and Microbes", title: "Meet the microbes", skill: "noticing",
  hook: "A kitchen sponge holds millions of living things too small to see. Who are they?",
  predict: { q: "Which of these cannot multiply on its own, outside a host cell?", options: ["Bacteria", "Yeast", "Viruses"], answer: 2, reveal: "Viruses need a host cell to copy themselves. Bacteria and yeast can multiply by themselves." },
  ideas: [
    { t: "Bacteria", d: "Single cells with no nucleus. Most are harmless or helpful, and a few cause illness." },
    { t: "Fungi", d: "Yeasts and moulds have cells with a nucleus. Yeast makes bread rise and mould grows on old food." },
    { t: "Viruses", d: "Much smaller than bacteria. They are not cells and need a host cell to multiply." } ],
  play: { type: "match", q: "Match each microbe to a fact.", pairs: [ ["Bacteria", "Single cells with no nucleus"], ["Yeast", "A fungus used in baking"], ["Virus", "Needs a host cell to multiply"], ["Mould", "A fungus that grows on old food"] ], why: "Microbes come in many types with different features." },
  stretch: { type: "pick", q: "Which statement about microbes is true?", options: [
    { t: "Most bacteria are harmless or helpful", ok: true, fb: "Many help digestion and food making." },
    { t: "All microbes cause disease", ok: false, fb: "Only a small share do." },
    { t: "Viruses are the same as bacteria", ok: false, fb: "They are different in size and how they multiply." } ],
    why: "Only a few microbes harm us." },
  rescue: { hint: "Think about which of the three needs a host cell.", play: { type: "fill", q: "Finish the sentence.", text: "A virus is much ___ than a bacterium and needs a ___ cell to multiply.", blanks: [ { answer: "smaller", options: ["smaller", "larger", "older"] }, { answer: "host", options: ["host", "nearby", "dead"] } ], why: "Viruses are tiny and depend on host cells." } },
  recall: { q: "Which one needs a host cell to multiply?", options: ["Yeast", "Bacteria", "A virus"], answer: 2, why: "Viruses cannot multiply on their own." },
  pro: "Hospital microbiologists identify which microbe is in a sample so the right treatment can be chosen." },
{ id: "m2", course: "Microbiology Lab Skills", title: "Keep it sterile", skill: "making",
  hook: "One stray microbe on your finger can ruin a whole experiment. How do labs stop that?",
  predict: { q: "Why does a microbiologist keep a dish lid mostly closed?", options: ["To keep stray microbes out", "To keep the dish warm", "To save the lid"], answer: 0, reveal: "The air and your hands carry microbes. A closed lid keeps unwanted ones out and your sample pure." },
  ideas: [
    { t: "Sterile means microbe-free", d: "Tools and dishes are cleaned with heat or chemicals so only your sample grows." },
    { t: "Work cleanly", d: "Wash hands, wipe the bench, open dishes only briefly and keep them near a flame or cabinet if told to." },
    { t: "Label and incubate", d: "Label every dish with date and sample, then keep it in the incubator.", viz: { kind: "steps", items: ["Write date", "Write sample", "Incubate"] } } ],
  play: { type: "order", q: "Put the steps of safe plating in order.", items: ["Wash hands and wipe the bench", "Sterilise the tools", "Open the dish only briefly", "Spread the sample", "Close, label and incubate the dish"], why: "Clean start, brief opening, labelled finish." },
  stretch: { type: "spot", q: "Tap the two steps that risk contamination.", lines: [
    { t: "Leave the dish lid off while you chat.", bad: true, fb: "Microbes from the air can land on the dish." },
    { t: "Wipe the bench before you start.", bad: false, fb: "A clean surface helps." },
    { t: "Touch the inside of the dish with your fingers.", bad: true, fb: "Hands carry many microbes." },
    { t: "Label the dish with date and sample.", bad: false, fb: "Labels prevent mix-ups." },
    { t: "Wash your hands when you finish.", bad: false, fb: "Protects you and others." } ],
    why: "Clean technique protects your results and your health." },
  rescue: { hint: "Keep unwanted microbes out and know what is what.", play: { type: "pick", q: "Why label every dish with the date and sample?", options: [
    { t: "So results are not mixed up", ok: true, fb: "Labels link each dish to its sample." },
    { t: "To make the dish look nicer", ok: false, fb: "Labels are for tracking." },
    { t: "To stop growth", ok: false, fb: "Labels do not affect microbes." } ], why: "Labels prevent errors." } },
  recall: { q: "Why label every dish?", options: ["So results are not mixed up", "To stop microbes", "To warm the dish"], answer: 0, why: "Labels prevent mix-ups." },
  pro: "Food-safety labs follow the same sterile steps to test products without contaminating samples." },
{ id: "m3", course: "Bacteriology", title: "Count the colonies", skill: "numbers",
  hook: "One microbe grows into a visible dot called a colony. Count the dots and you can count the microbes.",
  predict: { q: "Which dish is best for counting: 8 colonies, 56 colonies, or 400 colonies?", options: ["8 colonies", "56 colonies", "400 colonies"], answer: 1, reveal: "A count is most reliable between about 30 and 300 colonies. 8 is too few and 400 are crowded together.", viz: { kind: "range", min: 8, max: 400, lo: 30, hi: 300, unit: "colonies", mark: 56, label: "Reliable count" } },
  ideas: [
    { t: "One colony, one start", d: "Each colony usually grew from a single cell or small clump, so counting colonies estimates cells." },
    { t: "Dilute to count", d: "Samples are often too crowded to count, so they are diluted first. A 1 in 1,000 dilution has 1,000 times fewer microbes." },
    { t: "Work back", d: "Count colonies, adjust for the volume plated, then multiply by the dilution.", viz: { kind: "steps", items: ["Count colonies", "Adjust volume", "Times dilution", "Per mL"] } } ],
  play: { type: "pick", q: "Which dish should you use to count colonies?", options: [
    { t: "A dish with 56 colonies", ok: true, fb: "Inside the 30 to 300 range." },
    { t: "A dish with 8 colonies", ok: false, fb: "Too few. Chance matters too much." },
    { t: "A dish with 400 colonies", ok: false, fb: "Colonies overlap and are hard to count." },
    { t: "A dish with no colonies", ok: false, fb: "Nothing to count." } ],
    why: "Aim for 30 to 300 colonies. Choose the dilution that gives that." },
  stretch: { type: "calc", q: "You plate 0.1 mL of a 1 in 1,000 dilution and count 45 colonies. How many microbes per mL were in the original sample?", given: [ { k: "Colonies", v: "45" }, { k: "Plated", v: "0.1 mL" }, { k: "Dilution", v: "1 in 1,000" } ], answer: 450000, tol: 1, unit: "per mL", steps: ["Per mL of the diluted sample: 45 / 0.1 = 450.", "Undo the dilution: 450 x 1,000.", "= 450,000 per mL."], why: "Divide by the volume plated, then multiply by the dilution." },
  rescue: { hint: "Aim for a dish that has neither too few nor too many colonies.", play: { type: "fill", q: "Finish the rule.", text: "For a reliable count, use a dish with about 30 to ___ colonies, and one colony is a ___ cell or clump.", blanks: [ { answer: "300", options: ["30", "300", "3,000"] }, { answer: "single", options: ["single", "thousand", "million"] } ], why: "30 to 300 is the standard range." } },
  recall: { q: "Colonies from a single dish are best counted when there are about...", options: ["1 to 5", "30 to 300", "1,000 or more"], answer: 1, why: "30 to 300 is the reliable range." },
  pro: "Water-quality labs count colonies in samples to decide whether water is safe to use." },
{ id: "m4", course: "Food Microbiology", title: "Is it safe to eat?", skill: "people",
  hook: "A cook says 'it smells fine, so it is fine'. Is smell enough?",
  predict: { q: "Can you always tell by smell if food has harmful bacteria?", options: ["Yes", "No"], answer: 1, reveal: "No. Some harmful microbes do not change smell, taste or look." },
  ideas: [
    { t: "Keep hot food hot, cold food cold", d: "Microbes multiply fastest at in-between warmth. Chilling slows them, thorough cooking kills many." },
    { t: "Do not cross-contaminate", d: "Raw meat juices can spread microbes to food that is not cooked after. Use separate boards and wash hands." },
    { t: "Follow the dates", d: "Use-by dates and storage notes are there because safety cannot be seen." } ],
  play: { type: "decide", q: "You are helping in a school kitchen.", steps: [
    { q: "A cook says leftovers are fine if they smell okay. What do you say?", options: [
      { t: "Smell is not a safety test. Chill leftovers and use them soon.", score: 2, fb: "Safe storage matters more than smell." },
      { t: "Agree. The nose knows.", score: 0, fb: "Harmful microbes often have no smell." },
      { t: "Throw away all food just in case.", score: 1, fb: "Too wasteful. Good storage keeps food safe." } ] },
    { q: "You notice raw chicken was cut on the board used for salad. What do you do?", options: [
      { t: "Stop, tell the cook, wash the board and hands, and swap boards.", score: 2, fb: "You prevent the spread." },
      { t: "Quickly rinse the board with water.", score: 1, fb: "Water alone often does not remove germs." },
      { t: "Say nothing. It is probably fine.", score: 0, fb: "Raw chicken can carry harmful bacteria." } ] } ],
    why: "Food safety depends on habits, not just on how food smells or looks." },
  stretch: { type: "multi", q: "Which habits keep food safer?", options: [
    { t: "Wash hands before handling food", ok: true, fb: "Hands carry microbes." },
    { t: "Use separate boards for raw meat and ready foods", ok: true, fb: "Stops cross-contamination." },
    { t: "Leave cooked food out all day", ok: false },
    { t: "Chill leftovers soon after a meal", ok: true, fb: "Slows microbe growth." },
    { t: "Rely on smell alone", ok: false } ],
    why: "Small habits prevent most food illness." },
  rescue: { hint: "Look for the risk in the kitchen picture.", play: { type: "scene", q: "Tap the two food-safety risks in this kitchen.", spots: [
    { label: "Raw chicken beside salad", ok: true, fb: "Juices can spread bacteria." },
    { label: "Cloth used on every surface", ok: true, fb: "A dirty cloth spreads microbes." },
    { label: "Hand-wash sink", ok: false, fb: "That is a good thing." },
    { label: "Fridge with a closed door", ok: false, fb: "Cold storage is good." } ], why: "Separate raw food and keep cloths clean." } },
  recall: { q: "Can you tell by smell whether food is safe?", options: ["Yes, bad food always smells", "Yes, if it also looks fine", "No, harmful microbes may have no smell"], answer: 2, why: "Some harmful microbes do not change smell, taste or look." },
  pro: "Food-safety inspectors and restaurant managers use these rules to prevent outbreaks." }
] };

window.TRY_LEARN["marine-biology"] = { v: 1, missions: [
{ id: "m1", course: "Introduction to Ocean Science", title: "Layers of the sea", skill: "noticing",
  hook: "Dive down and the sea gets darker, colder and heavier on your ears. What lives where?",
  predict: { q: "About how much of Earth's surface is covered by ocean?", options: ["About 30 percent", "About 70 percent", "About 95 percent"], answer: 1, reveal: "Around 71 percent of Earth's surface is ocean." },
  ideas: [
    { t: "Light zones", d: "The sunlit zone reaches about 200 m. Below it is the twilight zone, then the dark midnight zone.", viz: { kind: "steps", items: ["Sunlit zone", "Twilight zone", "Midnight zone"] } },
    { t: "Plants need light", d: "Algae and plants that use light live only in the sunlit zone. Most ocean life is near the top." },
    { t: "Pressure rises", d: "Water presses harder the deeper you go. Deep animals have bodies built for it." } ],
  play: { type: "order", q: "Put the ocean zones in order from the surface down.", items: ["Sunlit zone", "Twilight zone", "Midnight zone", "Deep trenches"], why: "Light fades as you go deeper." },
  stretch: { type: "estimate", q: "Sunlight is strong enough for algae to grow down to about how many metres?", min: 0, max: 2000, step: 10, unit: "m", start: 1000, answer: [150, 250], why: "About 200 m. Below that, algae cannot get enough light." },
  rescue: { hint: "The zone with light is the one near the surface.", play: { type: "pick", q: "Where do most ocean algae live?", options: [
    { t: "Near the surface where there is light", ok: true, fb: "They need sunlight to make food." },
    { t: "In the darkest deep", ok: false, fb: "No light means no photosynthesis." },
    { t: "On the sea floor in trenches", ok: false, fb: "Also dark." } ], why: "Algae live where light reaches." } },
  recall: { q: "About how deep does sunlight reach for algae?", options: ["About 200 m", "About 2 m", "About 2,000 m"], answer: 0, why: "The sunlit zone is about 200 m deep." },
  pro: "Oceanographers use sensors to map light, temperature and pressure at different depths." },
{ id: "m2", course: "Marine Ecology", title: "Coral and its partners", skill: "systems",
  hook: "Coral looks like rock, but it is an animal living with tiny algae partners.",
  predict: { q: "When ocean water gets too warm, corals can turn white. What do they lose?", options: ["Their algae partners", "Their skeleton", "Their water"], answer: 0, reveal: "Stressed corals push out the algae that live inside them and give them colour and food. This is called bleaching.", viz: { kind: "steps", items: ["Heat stress", "Algae pushed out", "Turns white"] } },
  ideas: [
    { t: "Coral animals", d: "Corals are tiny animals called polyps that build hard skeletons. Together they form reefs." },
    { t: "A partnership", d: "Algae inside coral use light to make food and share it. The coral gives them shelter.", viz: { kind: "steps", items: ["Algae use light", "Food is made", "Coral gets food"] } },
    { t: "Sensitive homes", d: "Corals do best in clear, warm shallow water. Murky water, pollution or heat stress can harm them." } ],
  play: { type: "multi", q: "Which conditions help a coral reef stay healthy?", options: [
    { t: "Clear water that lets light through", ok: true, fb: "Algae partners need light." },
    { t: "Water that stays in the usual warm range", ok: true, fb: "Corals are stressed if it gets too hot." },
    { t: "Lots of mud washing onto the reef", ok: false },
    { t: "Healthy fish that graze algae", ok: true, fb: "Grazers keep the reef from being smothered." },
    { t: "Heavy pollution", ok: false } ],
    why: "Light, steady warmth and balance keep reefs healthy." },
  stretch: { type: "pick", q: "A reef turns pale after a long hot spell. What is the best explanation?", options: [
    { t: "Heat stress made corals lose their algae", ok: true, fb: "That is bleaching." },
    { t: "The corals ate too much", ok: false, fb: "Not the cause of bleaching." },
    { t: "The reef is sleeping", ok: false, fb: "Corals do not sleep like that." } ],
    why: "Bleached corals can recover if conditions improve soon enough." },
  rescue: { hint: "Corals live with algae that give them colour and food.", play: { type: "fill", q: "Finish the sentence.", text: "Coral polyps live with tiny ___ that use ___ to make food.", blanks: [ { answer: "algae", options: ["algae", "sharks", "crabs"] }, { answer: "light", options: ["light", "sand", "noise"] } ], why: "The partnership runs on light." } },
  recall: { q: "What do bleached corals lose?", options: ["Their skeleton", "Their algae partners", "Their water"], answer: 1, why: "They push out the algae." },
  pro: "Reef scientists compare photographs over time to spot bleaching early." },
{ id: "m3", course: "Marine Research Methods", title: "Count the reef fish", skill: "planning",
  hook: "You cannot count every fish on a reef. So divers count a small strip and scale up.",
  predict: { q: "Why do divers count along a measured line rather than guess?", options: ["To compare reefs and years fairly", "To scare fish away", "To swim faster"], answer: 0, reveal: "The same line length and width each time makes counts comparable between places and over years." },
  ideas: [
    { t: "Transects", d: "A transect is a fixed line, like a measuring tape. Divers count everything within a set width of it." },
    { t: "Density", d: "Fish per square metre = fish counted divided by the area counted.", viz: { kind: "steps", items: ["Fish counted", "Divide by area", "Fish per m2"] } },
    { t: "Scale up", d: "Multiply the density by the reef area. It is an estimate, not an exact count.", viz: { kind: "steps", items: ["Find density", "x reef area", "Estimate"] } } ],
  play: { type: "calc", q: "Divers count 36 fish in a total survey area of 100 square metres. The reef covers 2,000 square metres. Estimate the fish on the reef.", given: [ { k: "Counted", v: "36 fish" }, { k: "Surveyed", v: "100 m2" }, { k: "Reef", v: "2,000 m2" } ], answer: 720, tol: 1, unit: "fish", steps: ["Density = 36 / 100 = 0.36 fish per m2.", "Reef area is 2,000 m2.", "0.36 x 2,000 = 720 fish."], why: "Scale up using density." },
  stretch: { type: "scene", q: "Tap the two tools divers use for a fish survey.", spots: [
    { label: "Transect tape line", ok: true, fb: "Marks the strip to count." },
    { label: "Waterproof slate and pencil", ok: true, fb: "Records the count." },
    { label: "Breaking off coral", ok: false, fb: "That damages the reef." },
    { label: "Chasing fish to count them", ok: false, fb: "It scares fish and spoils counts." } ],
    why: "Careful surveys cause little disturbance." },
  rescue: { hint: "Density is fish divided by area.", play: { type: "pick", q: "20 fish in 50 square metres. What is the density?", options: [
    { t: "0.4 fish per m2", ok: true, fb: "20 / 50 = 0.4." },
    { t: "2.5 fish per m2", ok: false, fb: "That is 50 / 20 upside down." },
    { t: "70 fish per m2", ok: false, fb: "You added instead of dividing." } ], why: "Divide the count by the area." } },
  recall: { q: "Density equals fish counted divided by what?", options: ["The depth", "The time", "The area counted"], answer: 2, why: "Density is count over area." },
  pro: "Reef monitoring teams repeat counts along the same lines each year to track recovery." },
{ id: "m4", course: "Marine Conservation", title: "Reef and people", skill: "people",
  hook: "A reef brings tourists and jobs. Too many visitors can hurt it. What do you decide?",
  predict: { q: "Which action helps a reef most in the long run?", options: ["Limit damage and visitor numbers", "Allow unlimited visits", "Ignore the reef"], answer: 0, reveal: "A healthy reef keeps bringing visitors and fish. Careful limits protect both reef and livelihoods." },
  ideas: [
    { t: "Trade-offs", d: "Reefs give food, jobs and protection from waves. Using them wisely keeps those benefits." },
    { t: "Simple rules help", d: "Do not touch or stand on coral, cover up with a rash shirt, and keep boats off the reef." },
    { t: "Local voices matter", d: "People who live by the reef know it best. Good plans involve them." } ],
  play: { type: "decide", q: "You advise a small seaside town on its busy reef.", steps: [
    { q: "Boat tours are damaging coral near the shore. What do you suggest?", options: [
      { t: "Set mooring buoys and a daily visitor limit, agreed with local boat owners.", score: 2, fb: "Protects the reef and keeps work." },
      { t: "Ban everyone immediately without talking to anyone.", score: 1, fb: "Protects the reef, but people lose income and may not follow it." },
      { t: "Do nothing. Tourists bring money.", score: 0, fb: "A damaged reef eventually brings fewer tourists." } ] },
    { q: "A visitor wants to take a small coral piece home. What do you say?", options: [
      { t: "Politely explain why it should stay and offer a photo spot.", score: 2, fb: "Kind and clear." },
      { t: "Let it go. It is small.", score: 0, fb: "Many small takes add up." },
      { t: "Tell the guide later and leave it to them.", score: 1, fb: "Fair, but a quick friendly word at the time works best." } ] } ],
    why: "Conservation works best when it protects nature and treats people fairly." },
  stretch: { type: "multi", q: "Which are good ways to protect a reef?", options: [
    { t: "Look but do not touch the coral", ok: true, fb: "Touching can damage polyps." },
    { t: "Use boats on marked moorings, not anchors on coral", ok: true, fb: "Anchors break coral." },
    { t: "Collect shells and coral as souvenirs", ok: false },
    { t: "Take your rubbish home", ok: true, fb: "Litter harms marine life." },
    { t: "Feed the fish bread", ok: false } ],
    why: "Small habits protect fragile life." },
  rescue: { hint: "Think about what harms coral directly.", play: { type: "spot", q: "Tap the action that harms the reef.", lines: [
    { t: "Photograph the coral from a distance.", bad: false, fb: "No harm." },
    { t: "Stand on coral to take a photo.", bad: true, fb: "Standing breaks and kills coral." },
    { t: "Take your rubbish with you.", bad: false, fb: "Good habit." },
    { t: "Follow the guide's rules.", bad: false, fb: "Rules protect the reef." } ], why: "Never stand on coral." } },
  recall: { q: "Which action harms a coral reef?", options: ["Standing on or touching the coral", "Photographing it from a distance", "Taking your rubbish home"], answer: 0, why: "Standing on or touching coral can break and kill it." },
  pro: "Marine park managers set limits and rules with local communities to keep reefs healthy and open for visitors." }
] };
