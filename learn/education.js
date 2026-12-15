/* Tryversity v6 learning missions: education faculty (9 majors x 4 missions). Plain script. */
window.TRY_LEARN = window.TRY_LEARN || {};

window.TRY_LEARN["early-childhood-education"] = { v: 1, missions: [
{ id: "m1", course: "Child development", title: "Ages and stages",
  hook: "A 4 year old says 'I runned to the shop.' Is that a mistake, or progress?",
  predict: { q: "A 4 year old says 'I runned fast.' What does that most likely show?", options: ["The child is careless", "The child is learning the -ed rule", "The child cannot hear well"], answer: 1, reveal: "Children learn patterns first and exceptions later. It is growth.", viz: {"kind":"steps","items":["Spots -ed rule","Uses the rule","Says 'runned'"]} },
  ideas: [
    { t: "Stages, not deadlines", d: "Most children reach skills in a similar order but at different ages. A milestone is a range, not a strict date." },
    { t: "Many areas at once", d: "Children grow in movement, language, feelings and thinking. One area can run ahead of another." },
    { t: "Mistakes show thinking", d: "A child who says 'runned' is using a rule. A good teacher looks for the thinking behind an error." } ],
  play: { type: "match", q: "Match each skill to the age when many children first show it.", pairs: [["Says first words", "Around 1 year"], ["Joins two words, like 'more milk'", "Around 2 years"], ["Takes turns in a simple game", "Around 3 years"], ["Tells a short made-up story", "Around 4 years"]], why: "These are typical ranges. A child a few months earlier or later is usually fine. Teachers watch the pattern over time, not one day." },
  stretch: { type: "pick", q: "Lina is 3 and mostly uses single words. Her dad is worried. What should her teacher say first?", options: [
    { t: "Thank you for telling me. I will note what I see. A doctor can check too, if you wish.", ok: true, fb: "Honest and calm. The teacher listens, observes, and points to the right professional." },
    { t: "She will catch up. Please do not worry.", ok: false, fb: "Kind, but a teacher cannot know that. It could delay help she needs." },
    { t: "She is delayed. We should start a special programme.", ok: false, fb: "Too strong. Teachers observe and share. Diagnosing is for specialists." } ],
    why: "Teachers are not doctors. Their power is careful noticing and honest, gentle sharing with families." },
  rescue: { hint: "Think about the word range. Do all children reach each skill on the same day?", play: { type: "fill", q: "Complete the sentence.", text: "Milestones are typical ___ of ages, not strict ___.", blanks: [{ answer: "ranges", options: ["ranges", "tests", "rules"] }, { answer: "deadlines", options: ["deadlines", "ranges", "games"] }], why: "A milestone is a range. Seeing a range keeps teachers fair and stops them from panicking over one late skill." } },
  recall: { q: "What did 'I runned' show about the child?", options: ["A rule is being learned", "Bad hearing", "Carelessness"], answer: 0, why: "The child used the -ed pattern. Spotting patterns is a sign of language growth." },
  skill: "noticing", pro: "Nursery teachers use their knowledge of stages to spot children who might need extra support early." },
{ id: "m2", course: "Play and learning in early years", title: "Learning by playing",
  hook: "Silent worksheets or a mud kitchen? Which one teaches a four year old more?",
  predict: { q: "Four children build a block tower and count the blocks. What are they mostly doing?", options: ["Wasting learning time", "Practising counting and balance"], answer: 1, reveal: "Play is how young children practise number sense, balance and teamwork. It looks like fun because it holds their attention." },
  ideas: [
    { t: "Play is practice", d: "In play, children try ideas safely and repeat them until they master them." },
    { t: "Set the stage", d: "Teachers choose materials like blocks, water and sand that invite counting, talking and trying." },
    { t: "Join, do not take over", d: "Then the child leads.", viz: {"kind":"steps","items":["Ask one question","Step back","Child leads"]} } ],
  play: { type: "scene", q: "Tap the two corners where children are practising early maths through play.", spots: [
    { label: "Block corner, towers", ok: true, fb: "Counting blocks and comparing heights is early number sense." },
    { label: "Water table, filling cups", ok: true, fb: "Full, empty, more and less are the first ideas of measuring." },
    { label: "Empty shelf, nobody there", ok: false, fb: "Nothing is happening here, so nothing is being practised." },
    { label: "Teacher desk, paperwork", ok: false, fb: "Planning matters, but the children are not learning here." },
    { label: "Coat hooks by the door", ok: false, fb: "Useful for routines, not a maths spot." } ],
    why: "Early maths hides inside play: counting, comparing, fitting and measuring. Good teachers know where to look." },
  stretch: { type: "order", q: "Put the teacher's play cycle in the best order.", items: ["Watch what the children are curious about", "Set out materials that fit that interest", "Join in with a question or a new word", "Step back and let the children lead", "Think about what each child learned"], why: "Watching comes first, because the best play follows the children's own interest. Reflection at the end shapes tomorrow." },
  rescue: { hint: "A teacher looks before acting. Which choice starts by watching?", play: { type: "pick", q: "Children keep lining up toy cars along a wall. What is the best first move?", options: [
    { t: "Watch, then add a ramp or number cards nearby", ok: true, fb: "You build on their interest and add a small stretch." },
    { t: "Stop them and hand out worksheets", ok: false, fb: "That ends the play and the motivation with it." },
    { t: "Take the cars and show the right way to play", ok: false, fb: "Taking over turns their idea into your idea." } ],
    why: "Following the child's idea and adding one new thing keeps curiosity alive." } },
  recall: { q: "An adult wants to join a child's play. What is best?", options: ["Ask one question, then step back","Take over and show the right way","Stop the game for a worksheet"], answer: 0, why: "An adult adds one question or word, then lets the child lead." },
  skill: "planning", pro: "Nursery teachers plan each play corner every week so that it has a clear learning aim." },
{ id: "m3", course: "Communicating with children", title: "Questions that open minds",
  hook: "'Is it a dog?' gets one word. 'What do you think he wants?' gets a story.",
  predict: { q: "Which question gets a four year old talking more?", options: ["Is the bear happy?", "Why do you think the bear is hiding?"], answer: 1, reveal: "Open questions have many possible answers, so children must think and use more words. Closed ones need only yes or no." },
  ideas: [
    { t: "Open and closed", d: "A closed question has one short answer, like 'Is it red?'. An open question invites ideas, like 'What do you notice?'." },
    { t: "Get low, wait long", d: "Children need time to think before they speak.", viz: {"kind":"steps","items":["Crouch down","Ask","Wait","Child speaks"]} },
    { t: "Echo and add", d: "Repeat the child's words and add one more. Child: 'big dog'. You: 'Yes, a big brown dog.'" } ],
  play: { type: "sort", q: "Sort each question into the right bin.", bins: ["Open question", "Closed question"], cards: [
    { t: "What could we build with these?", bin: 0 }, { t: "Is this block red?", bin: 1 }, { t: "How did you make it so tall?", bin: 0 },
    { t: "Do you want milk?", bin: 1 }, { t: "What happens if we add water?", bin: 0 }, { t: "Are you finished?", bin: 1 } ],
    why: "Closed questions are useful for quick checks. Open questions grow thinking and vocabulary, so teachers use plenty of them." },
  stretch: { type: "decide", q: "Noor, 4, is quiet at circle time.", steps: [
    { q: "You want Noor to talk. What do you do first?", options: [
      { t: "Ask her to say something in front of everyone", score: 0, fb: "Pressure can make a shy child go even quieter." },
      { t: "Wait until she talks on her own", score: 1, fb: "Patience helps, but she may need a gentle invitation." },
      { t: "Sit near her at play and comment on what she builds", score: 2, fb: "A low pressure start. She hears language and feels safe." } ] },
    { q: "Noor whispers 'house'. What do you say next?", options: [
      { t: "Good. Now say it in a full sentence.", score: 0, fb: "Demanding more right away can shut her down." },
      { t: "Good. Let's move on.", score: 1, fb: "Kind, but you lose the chance to build the talk." },
      { t: "Yes, a tall blue house. Who lives in it?", score: 2, fb: "You echoed, added words and asked an open question." } ] } ],
    why: "Shy children need safety first, then a gentle echo and an open question. Talk grows from trust." },
  rescue: { hint: "An open question cannot be answered with just yes or no.", play: { type: "pick", q: "Which one is the open question?", options: [
    { t: "Is the cat black?", ok: false, fb: "One word answers it: yes or no." },
    { t: "What is the cat doing?", ok: true, fb: "Many answers are possible, so the child must think and describe." },
    { t: "Do you like cats?", ok: false, fb: "Still yes or no." } ],
    why: "Words like what, how and why usually open a question up." } },
  recall: { q: "What makes a question open?", options: ["It can only be answered yes or no","Many different answers are possible","It is asked in a loud voice"], answer: 1, why: "Open questions invite ideas, so children must think and use more words." },
  skill: "words", pro: "Early years teachers use open questions at story time to build children's vocabulary and confidence." },
{ id: "m4", course: "Health and safety in early years", title: "The snack table dilemma",
  hook: "A parent's note says no peanuts. A snack box on the table is full of peanut butter sandwiches.",
  predict: { q: "A child has a food allergy. Which approach protects them best?", options: ["Plan the room so the risk is avoided", "Ask the child to check labels alone"], answer: 0, reveal: "Four year olds cannot manage risk alone. Adults set up the room so the safe choice is the easy choice." },
  ideas: [
    { t: "Adults own safety", d: "Young children cannot judge danger. Adults plan the room, the routines and the supervision." },
    { t: "Know each child", d: "Keep a clear, private list of allergies and medical needs. Share it only with staff who need it." },
    { t: "Act first, then tell", d: "If something goes wrong, make the child safe first. Then tell the family honestly and quickly." } ],
  play: { type: "decide", q: "Sami, 4, has a nut allergy on file.", steps: [
    { q: "A snack box with peanut butter sandwiches arrives. What do you do?", options: [
      { t: "Seat Sami at the far end of the table", score: 0, fb: "Hands and crumbs still travel. Distance is not enough." },
      { t: "Ask Sami to check the label himself", score: 0, fb: "A four year old cannot be his own safety check." },
      { t: "Set the box aside, give a nut-free snack, tell the head teacher", score: 2, fb: "Safe now, and the right person knows." } ] },
    { q: "The other child's parent says, 'It is only a sandwich!' How do you reply?", options: [
      { t: "Explain kindly that a child in the class is at risk, and ask for nut-free snacks", score: 2, fb: "Clear and polite. You do not name the child." },
      { t: "Say Sami's name and his allergy so they understand", score: 0, fb: "Health details are private. Share only what is needed." },
      { t: "Say nothing and avoid the parent", score: 1, fb: "It avoids a fight, but the same risk comes back tomorrow." } ] } ],
    why: "Safety rules protect the child, and privacy rules protect the family. A good teacher keeps both." },
  stretch: { type: "scene", q: "Tap the two things a teacher should fix first.", spots: [
    { label: "Water spill by the door", ok: true, fb: "A slip risk right where children run in." },
    { label: "Low shelf of soft toys", ok: false, fb: "Soft toys at child height are fine." },
    { label: "Open cleaning spray cupboard", ok: true, fb: "Chemicals must be locked away, out of reach." },
    { label: "Child's painting on the wall", ok: false, fb: "No risk here. Display it with pride." } ],
    why: "Teachers scan a room for hazards at a child's height before the day begins." },
  rescue: { hint: "Think about what keeps the child safe and calm at the same time.", play: { type: "pick", q: "A child falls and gets a small scrape on the knee. What is the first step?", options: [
    { t: "Comfort the child and clean the scrape as the school's first aid rule says", ok: true, fb: "Care and the school's rule come together." },
    { t: "Ignore it so the child does not get scared", ok: false, fb: "Skipping care can lead to infection and upset." },
    { t: "Send the child home at once", ok: false, fb: "A small scrape rarely needs that. Follow the first aid rule." } ],
    why: "Follow the school's first aid rule, keep the child calm, then tell the family." } },
  recall: { q: "Who plans the room to keep a child with an allergy safe?", options: ["The child alone","The adults, with plans and routines","The other children"], answer: 1, why: "Young children cannot judge danger, so adults plan the room and routines." },
  skill: "people", pro: "Early years staff keep safety and allergy records current. Families trust them with their children's health." }
] };

window.TRY_LEARN["primary-education"] = { v: 1, missions: [
{ id: "m1", course: "Child development and learning", title: "Hands first, symbols later",
  hook: "Half a pizza makes sense at once. The symbol 1/2 can look like a secret code.",
  predict: { q: "A 7 year old sees 1/4 as a symbol and as a cut paper circle. Which will most children grasp first?", options: ["The symbol", "The cut paper circle"], answer: 1, reveal: "Most children understand things they can touch before symbols. Teachers move from objects to pictures to symbols." },
  ideas: [
    { t: "Hands first", d: "Children make sense of objects they can touch and move before they understand symbols on a page." },
    { t: "Build in steps", d: "Each step rests on the one before.", viz: {"kind":"steps","items":["Real objects","Drawings","Symbols"]} },
    { t: "Ask them to explain", d: "A right answer can hide a wrong idea. Ask the child to say why, in their own words." } ],
  play: { type: "fill", q: "Complete the teaching path.", text: "Concrete objects first, then ___, then ___.", blanks: [{ answer: "pictures", options: ["pictures", "tests", "songs"] }, { answer: "symbols", options: ["symbols", "homework", "prizes"] }], why: "Objects, then pictures, then symbols lets a child build meaning slowly, so the symbol 1/2 is not a mystery." },
  stretch: { type: "order", q: "Put these steps for teaching one half in the best order.", items: ["Fold a paper strip into two equal parts", "Draw the folded strip and shade one part", "Write 1/2 beside the drawing", "Ask children to explain why the parts must be equal"], why: "Fold, draw, write, explain. The last step shows whether the idea of equal parts really landed." },
  rescue: { hint: "Which comes first for a young child: touching a real thing or reading a symbol?", play: { type: "pick", q: "You introduce halves to 7 year olds. What do you start with?", options: [
    { t: "Folding paper into two equal parts", ok: true, fb: "A real object they can touch and compare." },
    { t: "Writing 1/2 on the board and explaining the rule", ok: false, fb: "That starts at the symbol, the hardest step." },
    { t: "A quiz on fractions", ok: false, fb: "A quiz only tests ideas that are not yet built." } ],
    why: "Real objects give the idea a base. Then the symbol has something to stand for." } },
  recall: { q: "What should a teacher do after a child gives a correct answer?", options: ["Ask them to explain why", "Move on at once", "Give a harder test"], answer: 0, why: "Explaining shows whether the child understands or just guessed." },
  skill: "noticing", pro: "Primary teachers use objects, drawings and symbols in turn so that every child can reach the written idea." },
{ id: "m2", course: "Teaching methods in the classroom", title: "Think, pair, share",
  hook: "Ask a class of 28 one question. How many children get to speak?",
  viz: {"kind":"steps","items":["Think","Pair","Share"]},
  predict: { q: "You ask a question and take one answer from one child. How many children did the thinking out loud?", options: ["Only that one child", "About half of the class"], answer: 0, reveal: "Usually just one, and the rest wait or switch off. Pair talk lets many children speak at once." },
  ideas: [
    { t: "Think first", d: "Give everyone a few seconds of silent thinking time before anyone speaks." },
    { t: "Pair up", d: "Children tell their idea to a partner. Half the class speaks at the same moment." },
    { t: "Then share", d: "Some pairs share with the class. Everyone has already practised their answer, so more are ready." } ],
  play: { type: "calc", q: "Taking one answer at a time from each child, how many minutes does it take for all 28 children to speak?", given: [{ k: "Children in the class", v: "28" }, { k: "Time per child", v: "30 seconds" }], answer: 14, tol: 0, unit: "minutes", steps: ["28 x 30 seconds = 840 seconds", "840 / 60 = 14 minutes"], why: "That is 14 minutes of lesson time. In pairs, all 28 children can speak in about one minute." },
  stretch: { type: "pick", q: "In your class the same three children always put their hands up. What is the best change?", options: [
    { t: "Use think, pair, share so every child has practised an answer", ok: true, fb: "Everyone rehearses, so more children feel ready to speak." },
    { t: "Only ask children with their hands up", ok: false, fb: "That keeps the same voices and leaves quiet children out." },
    { t: "Call on the shyest child in front of everyone", ok: false, fb: "It can shame a child. Rehearsal with a partner is kinder." } ],
    why: "Structure beats luck. A routine gives quiet children a safe way to be heard." },
  rescue: { hint: "Pairs talk at the same time. One at a time takes much longer.", play: { type: "fill", q: "Complete the steps.", text: "First think alone, then talk with a ___, then ___ with the class.", blanks: [{ answer: "partner", options: ["partner", "teacher", "stranger"] }, { answer: "share", options: ["share", "argue", "hide"] }], why: "Think, pair, share: alone, with a partner, then with everyone." } },
  recall: { q: "What happens first in think, pair, share?", options: ["Everyone thinks silently for a few seconds","The teacher gives the answer","Pairs argue loudly"], answer: 0, why: "Silent thinking time comes first, so more children are ready to speak." },
  skill: "numbers", pro: "Primary teachers use quick pair talk to get every child thinking in a few minutes." },
{ id: "m3", course: "Assessment in the classroom", title: "Checking while teaching",
  hook: "A test tells you what a child knew on Friday. How do you know on Tuesday?",
  predict: { q: "Teaching ends in 5 minutes. Which gives you the best information to plan tomorrow?", options: ["A short exit question from every child", "Marking last month's tests"], answer: 0, reveal: "A quick check shows today's understanding. Old tests show what happened long ago." },
  ideas: [
    { t: "Check during, not after", d: "Formative assessment means checking understanding while you teach, so you can change course." },
    { t: "Quick tools", d: "Mini whiteboards, thumbs up or down, and exit tickets give an answer from every child in seconds." },
    { t: "Act on it", d: "Change tomorrow's lesson because of what it shows.", viz: {"kind":"steps","items":["Quick check","See the result","Change lesson"]} } ],
  play: { type: "scene", q: "Tap the two spots where the teacher is checking understanding right now.", spots: [
    { label: "Mini whiteboards held up", ok: true, fb: "Every child answers at once, and the teacher sees all answers." },
    { label: "Marking last month's tests", ok: false, fb: "Too late to change today's teaching." },
    { label: "Children copying the board", ok: false, fb: "Copying shows little about understanding." },
    { label: "Exit tickets by the door", ok: true, fb: "A last question on paper. It shapes tomorrow's lesson." } ],
    why: "The best checks are fast, cover everyone, and change what the teacher does next." },
  stretch: { type: "sort", q: "Sort each assessment into the right bin.", bins: ["During learning", "End of unit"], cards: [
    { t: "Thumbs up or down", bin: 0 }, { t: "Final unit test", bin: 1 }, { t: "Mini whiteboard answers", bin: 0 },
    { t: "End of term report", bin: 1 }, { t: "Exit ticket", bin: 0 }, { t: "Year end exam", bin: 1 } ],
    why: "During learning checks steer the teaching. End checks sum up what was learned. Both have a place." },
  rescue: { hint: "Pick the check that gives an answer from every child, right now.", play: { type: "pick", q: "Which check shows you quickly what all 28 children think?", options: [
    { t: "Ask one volunteer to answer", ok: false, fb: "You learn about one child only." },
    { t: "Everyone shows an answer on a mini whiteboard", ok: true, fb: "All answers at once, in seconds." },
    { t: "Wait for the end of term test", ok: false, fb: "Far too late to change the lesson." } ],
    why: "A fast check from everyone turns guessing into knowing." } },
  recall: { q: "What is formative assessment?", options: ["The final exam of the year","Checking understanding while you teach","The school report card"], answer: 1, why: "It happens during teaching, so the teacher can change the lesson." },
  skill: "noticing", pro: "Primary teachers use quick checks during lessons so they can fix confusion before it grows." },
{ id: "m4", course: "Inclusive teaching basics", title: "Fair is not the same as equal",
  hook: "Two children take the same test. One wears glasses. Would you take them away to be fair?",
  predict: { q: "A child needs extra time to write. Is giving it unfair to the others?", options: ["Yes, everyone must get the same", "No, fair means each child gets what they need"], answer: 1, reveal: "Fair means giving each child what they need to show what they know. Extra time, like glasses, removes a barrier." },
  ideas: [
    { t: "Barriers, not labels", d: "A child may meet a barrier, like slow writing or noise. The teacher's job is to lower the barrier." },
    { t: "Support quietly", d: "Help should not make a child stand out. A quiet word or a tool on every desk is best." },
    { t: "Same goal, different route", d: "All children aim for the same learning. The route and the time can differ." } ],
  play: { type: "decide", q: "Hamza reads slowly but understands well. There is a timed reading quiz.", steps: [
    { q: "What do you do?", options: [
      { t: "Quietly give Hamza extra time", score: 2, fb: "He can show what he knows, and nobody is singled out." },
      { t: "Announce to the class that Hamza gets extra time", score: 0, fb: "It singles him out and may embarrass him." },
      { t: "Keep the quiz timed. He will improve with practice", score: 1, fb: "Practice helps, but today the timer hides what he knows." } ] },
    { q: "Another child asks, 'Why does Hamza get more time?' What do you say?", options: [
      { t: "Everyone gets the help they need, and you can ask for help too", score: 2, fb: "Honest, kind, and it respects Hamza's privacy." },
      { t: "Hamza is slower than you", score: 0, fb: "It hurts Hamza and teaches the class to compare." },
      { t: "That is private. Please get back to work", score: 1, fb: "It protects Hamza but teaches nothing about fairness." } ] } ],
    why: "Fairness means need, not sameness. Dignity and privacy matter as much as the extra time." },
  stretch: { type: "multi", q: "Pick the two ways to support a child without singling them out.", options: [
    { t: "Offer larger print to anyone who wants it", ok: true },
    { t: "Say the child's difficulty out loud to the class", ok: false },
    { t: "Give a quiet check-in at the child's desk", ok: true },
    { t: "Seat the child alone at the back", ok: false },
    { t: "Show the child's reports to the class", ok: false } ],
    why: "Open to all and quiet support keep dignity. Labelling, isolating and sharing reports publicly do the opposite." },
  rescue: { hint: "Which choice protects the child's dignity?", play: { type: "pick", q: "A child needs the worksheet in larger print. What is best?", options: [
    { t: "Put larger print copies in a tray for anyone to take", ok: true, fb: "No one is singled out, and the barrier is gone." },
    { t: "Say 'this one is for the child who can't see well'", ok: false, fb: "That labels the child in front of others." },
    { t: "Hand over the small print and hope for the best", ok: false, fb: "The barrier remains." } ],
    why: "Make support easy to take and invisible to others." } },
  recall: { q: "Which is the best way to support a child without singling them out?", options: ["Say the need out loud to the class","Seat the child alone at the back","Offer quiet help or tools open to everyone"], answer: 2, why: "Quiet help and open tools protect the child's dignity." },
  skill: "people", pro: "Primary teachers adapt tasks quietly so that every child can take part with dignity." }
] };

window.TRY_LEARN["secondary-education"] = { v: 1, missions: [
{ id: "m1", course: "Subject knowledge for teaching", title: "Why students get it wrong",
  hook: "A student says 0.35 is bigger than 0.4. Careless, or is there logic behind it?",
  predict: { q: "A student says 0.35 is bigger than 0.4 because 35 is bigger than 4. Where does the mistake come from?", options: ["Carelessness", "Treating decimals like whole numbers"], answer: 1, reveal: "The error has logic behind it, so a teacher can fix the idea instead of just saying wrong.", viz: {"kind":"bars","items":[{"t":"Reads as 35","v":35},{"t":"Reads as 4","v":4}],"hi":0} },
  ideas: [
    { t: "Know more than the lesson", d: "A teacher must understand the topic deeply, not just the page in the textbook." },
    { t: "Know the usual mistakes", d: "Many students make the same errors. Knowing them lets you plan to prevent them." },
    { t: "Ask why", d: "A wrong answer usually comes from a sensible but flawed idea.", viz: {"kind":"steps","items":["Wrong answer","Find the idea","Repair it"]} } ],
  play: { type: "spot", q: "A teacher explains why 0.4 is bigger than 0.35. Tap the lines that are wrong.", lines: [
    { t: "0.4 means 4 tenths.", bad: false, fb: "Correct. The 4 sits in the tenths place." },
    { t: "0.35 means 3 tenths and 5 hundredths.", bad: false, fb: "Correct." },
    { t: "0.35 is bigger because 35 is bigger than 4.", bad: true, fb: "That treats decimals as whole numbers, which is the mistake." },
    { t: "0.4 is the same as 0.04.", bad: true, fb: "0.4 is 4 tenths. 0.04 is 4 hundredths, ten times smaller." },
    { t: "Write both as hundredths: 0.4 = 40, 0.35 = 35.", bad: false, fb: "A clear trick. 40 hundredths is more than 35 hundredths." } ],
    why: "Both bad lines come from the same confusion about place value. A teacher who knows it can address it directly." },
  stretch: { type: "estimate", q: "Slide to where 0.35 sits on a number line from 0 to 1.", min: 0, max: 1, step: 0.05, unit: "on the line", start: 0.8, answer: [0.3, 0.4], why: "0.35 sits just over a third of the way along, a little before 0.4. It is nowhere near 0.8." },
  rescue: { hint: "Write both numbers with the same number of decimal places, like 0.40 and 0.35.", play: { type: "pick", q: "Which number is bigger?", options: [
    { t: "0.4, because it equals 0.40 and 40 is more than 35", ok: true, fb: "Same places, so you can compare 40 with 35." },
    { t: "0.35, because 35 is more than 4", ok: false, fb: "That compares as whole numbers and ignores place value." },
    { t: "They are equal", ok: false, fb: "0.40 and 0.35 are different." } ],
    why: "Matching decimal places makes the comparison easy and visible." } },
  recall: { q: "What should a teacher do when a student gives a wrong answer?", options: ["Find the idea behind it", "Ignore it", "Move on quickly"], answer: 0, why: "Wrong answers often hide a sensible idea that you can repair." },
  skill: "noticing", pro: "Secondary teachers plan lessons around the mistakes students usually make, so they can head them off." },
{ id: "m2", course: "Educational psychology", title: "Feedback that moves students",
  hook: "'You are not a maths person' or 'You missed fractions, here is how to practise'? One of these stops learning.",
  predict: { q: "A student fails a test. Which feedback helps most?", options: ["You are just not a maths person", "You missed fractions. Here are two ways to practise"], answer: 1, reveal: "Feedback on the task with a next step helps the student improve. Feedback on the person can make them give up." },
  ideas: [
    { t: "Task, not person", d: "Talk about the work and the strategy, not about whether the student is clever or not." },
    { t: "Be specific", d: "Vague feedback like 'good job' or 'try harder' gives nothing to act on." },
    { t: "Give a next step", d: "Say what to do next. Feedback is useful when the student can act on it today." } ],
  play: { type: "sort", q: "Sort each comment into the right bin.", bins: ["Helpful feedback", "Unhelpful feedback"], cards: [
    { t: "Your steps are clear. Check the units in line 3.", bin: 0 }, { t: "You are just bad at this.", bin: 1 },
    { t: "Try adding a diagram next time.", bin: 0 }, { t: "Try harder.", bin: 1 },
    { t: "Good, you checked your answer twice.", bin: 0 }, { t: "Everyone else got it.", bin: 1 } ],
    why: "Helpful feedback names something specific and points forward. Unhelpful feedback judges the person or says nothing useful." },
  stretch: { type: "spot", q: "A teacher writes comments on essays. Tap the comments that will not help.", lines: [
    { t: "Your first paragraph states your argument clearly.", bad: false, fb: "Specific praise shows what to repeat." },
    { t: "You are not a writer.", bad: true, fb: "It judges the person and gives no way forward." },
    { t: "Add one example in paragraph two to support your point.", bad: false, fb: "A clear next step." },
    { t: "Poor.", bad: true, fb: "One word that tells the student nothing to act on." },
    { t: "Read your conclusion aloud. Does it match your argument?", bad: false, fb: "A concrete step the student can do alone." } ],
    why: "Teenagers listen when feedback is specific and kind, and it respects their ability to improve." },
  rescue: { hint: "Good feedback names the work and gives a step.", play: { type: "pick", q: "Which comment would you write on a student's draft?", options: [
    { t: "You must be lazy.", ok: false, fb: "A guess about the person that no student can act on." },
    { t: "Your examples are strong. Add a sentence linking each to your claim.", ok: true, fb: "It praises something real and gives a next step." },
    { t: "Well done.", ok: false, fb: "Kind, but it does not help the student improve." } ],
    why: "Praise one real thing, then point to one next step." } },
  recall: { q: "Which comment gives a student a next step?", options: ["You are just not a maths person","Try harder","Add one example to paragraph two"], answer: 2, why: "A specific step is something the student can act on today." },
  skill: "words", pro: "Secondary teachers write short, specific comments so students know exactly what to do next." },
{ id: "m3", course: "Teaching methods and lesson planning", title: "Planning a 50 minute lesson",
  hook: "A great lesson is a plan with a clock. Where do the 50 minutes go?",
  predict: { q: "Which part of a lesson should usually take the longest?", options: ["Teacher talking", "Student practice"], answer: 1, reveal: "Students learn most by doing. A teacher explains briefly, then students practise with help." },
  ideas: [
    { t: "Start with the goal", d: "Decide what students should be able to do at the end. Plan backwards from there." },
    { t: "Teach, then practise", d: "Hand over the work step by step.", viz: {"kind":"steps","items":["Explain","Do it together","Try alone"]} },
    { t: "End with a check", d: "A short exit question shows who got it, so tomorrow can fit them." } ],
  play: { type: "order", q: "Put this lesson in the best order.", items: ["Starter: recall last lesson", "Teach the new idea with an example", "Guided practice with the teacher", "Independent practice", "Exit check question"], why: "Each stage hands more of the work to the students: recall, explain, practise together, practise alone, check." },
  stretch: { type: "calc", q: "A lesson is 50 minutes. How many minutes are left for independent practice?", given: [{ k: "Starter", v: "5 min" }, { k: "Teaching", v: "15 min" }, { k: "Guided practice", v: "10 min" }, { k: "Exit check", v: "5 min" }], answer: 15, tol: 0, unit: "minutes", steps: ["Add the other parts: 5 + 15 + 10 + 5 = 35", "Subtract from the lesson: 50 - 35 = 15 minutes"], why: "Planning with the clock shows if there is enough time for practice, the stage where most learning happens." },
  rescue: { hint: "Add up the minutes that are used, then take that from 50.", play: { type: "fill", q: "Fill in the lesson plan.", text: "Teach the new idea, then practise ___ with the teacher, then practise ___.", blanks: [{ answer: "together", options: ["together", "never", "later"] }, { answer: "alone", options: ["alone", "together", "silently"] }], why: "Together first, then alone. The teacher's help fades as the students grow." } },
  recall: { q: "What should you decide first when planning a lesson?", options: ["Which slides to use","What students should be able to do at the end","How long you will talk"], answer: 1, why: "Start with the goal and plan backwards from it." },
  skill: "planning", pro: "Secondary teachers plan each lesson with a clock, so practice time is not squeezed out." },
{ id: "m4", course: "Classroom management", title: "The wandering eyes",
  hook: "During a test you see a student glancing at a neighbour's paper. What now?",
  predict: { q: "What matters most when you suspect a student is copying?", options: ["Act calmly and fairly, without a scene", "Shout and make an example"], answer: 0, reveal: "A calm, private response keeps the test fair and keeps the student's dignity. Public shaming rarely helps." },
  ideas: [
    { t: "Be fair to everyone", d: "Rules protect honest students. If copying is ignored, everyone who worked hard loses." },
    { t: "Calm and private", d: "Deal with it quietly during the test, then talk after class. No scene, no guessing." },
    { t: "Listen, then decide", d: "Agree a next step together.", viz: {"kind":"steps","items":["Hear the student","Follow the rule","Agree next step"]} } ],
  play: { type: "decide", q: "You see Karim glancing at his neighbour's answers during a test.", steps: [
    { q: "What do you do right now?", options: [
      { t: "Shout 'Karim is cheating!'", score: 0, fb: "You may be wrong, and it shames him in front of the room." },
      { t: "Quietly move him to a different seat and note what you saw", score: 2, fb: "The test stays fair. No scene and no accusation yet." },
      { t: "Ignore it", score: 1, fb: "Avoids a fuss, but it is unfair to honest students." } ] },
    { q: "After class Karim says, 'Everyone does it.' What do you say?", options: [
      { t: "Listen, explain why the rule protects everyone, and agree a next step", score: 2, fb: "Fair, calm and focused on what happens next." },
      { t: "Give a zero and end the talk", score: 1, fb: "It follows a rule, but he learns nothing from it." },
      { t: "Say it is fine this once", score: 0, fb: "It tells him the rule is optional." } ] } ],
    why: "Good management is fair, calm and private. It aims to change behaviour, not to win an argument." },
  stretch: { type: "scene", q: "Tap the two ways a calm teacher prevents trouble during a task.", spots: [
    { label: "Walking around the room", ok: true, fb: "Presence quietly prevents most problems." },
    { label: "Sitting at the desk, typing", ok: false, fb: "You cannot see what students are doing." },
    { label: "Clear steps on the board", ok: true, fb: "Students who know what to do rarely wander off task." },
    { label: "Back turned, facing board", ok: false, fb: "You cannot see who needs help." } ],
    why: "Prevention beats punishment. Clear tasks and a teacher on the move solve most problems before they start." },
  rescue: { hint: "Think about which response is calm and private.", play: { type: "pick", q: "Two students are whispering during silent work. What is the best first step?", options: [
    { t: "Walk over and quietly check on them", ok: true, fb: "Calm and close. Often that is enough." },
    { t: "Announce their names and punish them", ok: false, fb: "It escalates a small thing and embarrasses them." },
    { t: "Ignore it, whatever happens", ok: false, fb: "Small things can grow. A quiet check is cheap." } ],
    why: "Start small. A calm step close to students solves most problems." } },
  recall: { q: "You suspect a student is copying in a test. What is the best response?", options: ["Call the student out loudly","Stay calm and deal with it privately","Ignore it to avoid trouble"], answer: 1, why: "A calm, private response keeps the test fair and the student's dignity." },
  skill: "people", pro: "Secondary teachers use calm, fair routines so classes can focus and every student gets a fair chance." }
] };

window.TRY_LEARN["special-education"] = { v: 1, missions: [
{ id: "m1", course: "Introduction to special education", title: "Barriers, not blame",
  hook: "A ramp helps a wheelchair user. Nobody calls the ramp unfair. What is the idea?",
  predict: { q: "Which statement is most accurate?", options: ["A learning difference means a child cannot learn", "A child may learn differently and need other support"], answer: 1, reveal: "Children with different needs can learn very well when the right support is there. The aim is to remove barriers." },
  ideas: [
    { t: "Differences, not deficits", d: "Learning needs are different ways of learning, not a lack of ability." },
    { t: "Many kinds of need", d: "Needs include reading, attention, speech, hearing, sight, movement and feelings. Each child is unique." },
    { t: "Remove the barrier", d: "Glasses, ramps, audio books and extra time do not lower the goal. They help a child reach it." } ],
  play: { type: "match", q: "Match each need to a support that helps.", pairs: [["Trouble reading words", "Audio books and extra time"], ["Hearing loss", "Sit close, and face the child when speaking"], ["Uses a wheelchair", "Ramp and wide doorways"], ["Finds it hard to focus for long", "Short tasks with movement breaks"]], why: "Each support removes a barrier. The child still does the learning, with the path cleared." },
  stretch: { type: "scene", q: "Tap the two things that remove a barrier for a student who uses a wheelchair.", spots: [
    { label: "Ramp at the entrance", ok: true, fb: "It opens the way without any extra help." },
    { label: "Stairs with a warning sign", ok: false, fb: "A sign does not remove the stairs." },
    { label: "Wide aisle between desks", ok: true, fb: "The student can move around freely." },
    { label: "Poster: Walk, don't run", ok: false, fb: "No effect on access." } ],
    why: "Changing the room is better than asking the student to cope. That is the idea of removing barriers." },
  rescue: { hint: "Ask yourself: is it the child, or the room, that needs to change?", play: { type: "fill", q: "Complete the idea.", text: "Support does not lower the ___. It removes the ___.", blanks: [{ answer: "goal", options: ["goal", "child", "teacher"] }, { answer: "barrier", options: ["barrier", "lesson", "answer"] }], why: "The goal stays high. The support clears the path to it." } },
  recall: { q: "What does a ramp or extra time do for a learner?", options: ["It lowers the goal","It removes a barrier to the same goal","It hides the need"], answer: 1, why: "The goal stays the same. The support clears the path to it." },
  skill: "people", pro: "Special educators look for barriers in the room, the task and the tools, then change those first." },
{ id: "m2", course: "Communication with learners", title: "One step at a time",
  hook: "Count the steps in this one instruction.",
  viz: {"kind":"steps","items":["Bag away","Book out","Open page 12"]},
  predict: { q: "A child with attention difficulty remembers only the last part of three instructions. What helps most?", options: ["Say it louder", "Give one step at a time, with a picture"], answer: 1, reveal: "Loud does not help memory. Short steps with a visual cue make each step easy to hold in mind." },
  ideas: [
    { t: "One step", d: "One at a time.", viz: {"kind":"steps","items":["One instruction","Wait until done","Give the next"]} },
    { t: "Show and tell", d: "Pair words with a picture, a gesture or a real object. Two channels are stronger than one." },
    { t: "Check, then praise", d: "Watch for the step to be done and say what went well. It builds confidence." } ],
  play: { type: "order", q: "Put these steps for giving an instruction in the best order.", items: ["Get attention by saying the child's name", "Say one short step and show a picture or gesture", "Wait and watch", "Praise the step done"], why: "Attention first, then one step with a visual cue. Waiting gives thinking time, and praise makes the habit stick." },
  stretch: { type: "fill", q: "Complete the tip for a teacher.", text: "Give one ___ step, pair it with a ___, and allow time to ___.", blanks: [{ answer: "short", options: ["short", "long", "loud"] }, { answer: "picture", options: ["picture", "test", "rule"] }, { answer: "respond", options: ["respond", "guess", "leave"] }], why: "Short, shown and given time. This rule helps many learners, not only those who need it most." },
  rescue: { hint: "Think about the smallest unit of instruction.", play: { type: "pick", q: "How should you tell a child to get ready for art?", options: [
    { t: "Say: coat off, apron on, sit down, take a brush", ok: false, fb: "Four steps in one breath is too much to hold." },
    { t: "Say 'apron on', show the apron, wait, then give the next step", ok: true, fb: "One step, shown, with time." },
    { t: "Say it louder until the child does it", ok: false, fb: "Volume does not help the memory." } ],
    why: "One step at a time works for many children." } },
  recall: { q: "How should you give instructions to a child who forgets steps?", options: ["All at once, loudly","In a long speech","One step at a time, shown"], answer: 2, why: "Short steps with a visual cue are easier to hold in mind." },
  skill: "words", pro: "Learning support teachers break tasks into small steps and use pictures, so that learners can succeed alone." },
{ id: "m3", course: "Assistive technology", title: "A voice for the page",
  hook: "A student understands stories well but struggles to read the words. What helps?",
  predict: { q: "A student understands ideas but struggles to decode words. Which tool helps most?", options: ["Text to speech, which reads the page aloud", "A smaller font"], answer: 0, reveal: "Hearing the words lets the student use their understanding. Smaller print would make decoding harder." },
  ideas: [
    { t: "Tools that read", d: "Text to speech turns written words into speech. Learners follow the text while they listen." },
    { t: "Tools that write", d: "Speech to text turns what you say into text, which helps when writing by hand is hard." },
    { t: "Match the tool to the need", d: "The best tool depends on the barrier.", viz: {"kind":"steps","items":["Ask the student","Try tools","Choose one"]} } ],
  play: { type: "pick", q: "A student with dyslexia understands stories but finds reading words slow. Which tool fits?", options: [
    { t: "Text to speech with the page highlighted", ok: true, fb: "Listening and following the words together builds both skills." },
    { t: "A magnifier for the page", ok: false, fb: "That helps low vision, not decoding." },
    { t: "A hearing aid", ok: false, fb: "That supports hearing, which is not the barrier here." } ],
    why: "A tool must match the barrier. Dyslexia is about decoding words, so audio support fits." },
  stretch: { type: "calc", q: "A text to speech tool reads 150 words per minute. How long does a 600 word passage take?", given: [{ k: "Passage length", v: "600 words" }, { k: "Reading speed", v: "150 words per minute" }], answer: 4, tol: 0, unit: "minutes", steps: ["Divide the words by the speed: 600 / 150", "600 / 150 = 4 minutes"], why: "A teacher estimates time so the whole class can finish the task together. Four minutes is easy to plan." },
  rescue: { hint: "Which tool helps a student who cannot see small print?", play: { type: "pick", q: "A student has low vision. What helps with a worksheet?", options: [
    { t: "Larger print with high contrast", ok: true, fb: "Larger and clearer text removes the barrier." },
    { t: "A smaller font to fit more on the page", ok: false, fb: "It makes the barrier bigger." },
    { t: "A seat far from the board", ok: false, fb: "Distance makes seeing harder." } ],
    why: "Larger print and high contrast are simple, cheap, effective supports." } },
  recall: { q: "What does speech to text do?", options: ["Turns what you say into written text","Reads a page aloud","Makes print larger"], answer: 0, why: "Speech to text writes down what you say. Text to speech reads aloud." },
  skill: "systems", pro: "Support teachers test different tools with the learner to find the one that really helps." },
{ id: "m4", course: "Individual education plans", title: "Whose plan is it?",
  hook: "A support plan holds private details about a child. Who is allowed to read it?",
  predict: { q: "A colleague who does not teach Adam asks to read his support plan out of curiosity. What should you do?", options: ["Share it, they are staff too", "Share only with those who need it to help Adam"], answer: 1, reveal: "Private details are shared only with people who need them to help the child. Curiosity is not a need." },
  ideas: [
    { t: "Need to know", d: "A plan holds private information. Only people who work with the child need to see it." },
    { t: "Strengths and goals", d: "A good plan lists what the child can do, the next goal and the support that helps." },
    { t: "Voices matter", d: "The child and the family help shape the plan. It is done with them, not to them." } ],
  play: { type: "decide", q: "You are Adam's support teacher.", steps: [
    { q: "A teacher from another class asks to read Adam's plan over lunch, just to know more. What do you do?", options: [
      { t: "Share a short summary of what helps in class, only if they will teach Adam", score: 2, fb: "Only what is needed, and only for those who need it." },
      { t: "Hand over the full plan", score: 0, fb: "That shares private details without a need." },
      { t: "Say nothing and leave the room", score: 1, fb: "You protect privacy, but you miss a chance to help." } ] },
    { q: "Another child's parent asks why Adam leaves class with you. What do you say?", options: [
      { t: "Say many children get extra help, and suggest they ask the head teacher", score: 2, fb: "Honest, kind and private." },
      { t: "Explain Adam's difficulties", score: 0, fb: "That shares his private information." },
      { t: "Make up a different reason", score: 1, fb: "It protects Adam, but honesty is better." } ] } ],
    why: "Dignity, honesty and privacy go together. You can be truthful without sharing a child's details." },
  stretch: { type: "spot", q: "Tap the lines that should not be in a support plan.", lines: [
    { t: "Adam works best in 10 minute blocks.", bad: false, fb: "A strength and a helpful fact." },
    { t: "Adam is lazy and refuses to try.", bad: true, fb: "It blames the child and ignores the barrier." },
    { t: "Goal: read a three line paragraph aloud by December.", bad: false, fb: "A clear, measurable goal." },
    { t: "Share this plan with the whole class.", bad: true, fb: "It breaks privacy and may embarrass Adam." },
    { t: "Adam likes diagrams and short written steps.", bad: false, fb: "A strength to build on." } ],
    why: "Good plans are respectful, specific and private. They describe what helps and avoid blame." },
  rescue: { hint: "Think about who truly needs the information.", play: { type: "pick", q: "Who should see Adam's private support plan?", options: [
    { t: "Anyone in the school who is curious", ok: false, fb: "Curiosity is not a need." },
    { t: "The people who work directly with Adam, and his family", ok: true, fb: "They need it to help him." },
    { t: "Parents of the other children", ok: false, fb: "It would share private details." } ],
    why: "Need to know keeps children's information safe." } },
  recall: { q: "What does need to know mean for a support plan?", options: ["Everyone in school may read it","Only people who help the child see it","Only the child's friends see it"], answer: 1, why: "Private details go only to people who need them to help the child." },
  skill: "people", pro: "Learning support teachers write plans with families and keep every child's details private." }
] };

window.TRY_LEARN["english-language-teaching"] = { v: 1, missions: [
{ id: "m1", course: "English grammar for teachers", title: "Spot the pattern",
  hook: "'He go to school' sounds wrong. Can you say exactly why?",
  predict: { q: "A learner says 'He go to school by bus.' What is the grammar problem?", options: ["The verb is missing an -s for he", "The word order is wrong"], answer: 0, reveal: "In the present simple, he, she and it take a verb ending in -s: he goes. Learners often miss it because it is a small sound." },
  ideas: [
    { t: "Grammar is patterns", d: "English has patterns, like the verb ending -s with he, she and it. Learners learn the pattern, not a long list of rules." },
    { t: "Word order matters", d: "'The dog chased the cat' and 'The cat chased the dog' use the same words with a different meaning." },
    { t: "Name the error", d: "A teacher who can say exactly what is wrong gives clear help instead of just saying incorrect." } ],
  play: { type: "spot", q: "Tap the learner sentences with a grammar error.", lines: [
    { t: "She plays tennis on Mondays.", bad: false, fb: "Correct, she plays." },
    { t: "He go to school by bus.", bad: true, fb: "Should be he goes. The ending is missing for he." },
    { t: "I have two brothers.", bad: false, fb: "Correct." },
    { t: "They is happy today.", bad: true, fb: "Should be they are. The verb to be must match they." },
    { t: "We study English every day.", bad: false, fb: "Correct." } ],
    why: "Both errors are about matching the verb to its subject. Seeing the pattern lets a teacher fix many mistakes with one idea." },
  stretch: { type: "pick", q: "A learner says: 'Yesterday I go to the mall.' What is the best feedback?", options: [
    { t: "You need the past: Yesterday I went. Try again with the same story.", ok: true, fb: "Names the point, gives the form and asks for a retry." },
    { t: "Wrong. Check your grammar book.", ok: false, fb: "It names no error and gives no help." },
    { t: "Good try! Nothing to fix.", ok: false, fb: "Kind, but the learner will repeat the error." } ],
    why: "Clear feedback names the error, gives the right form and lets the learner try again." },
  rescue: { hint: "He, she and it take a verb with -s in the present simple.", play: { type: "fill", q: "Complete the pattern.", text: "I play, you play, he ___, they ___.", blanks: [{ answer: "plays", options: ["plays", "play", "playing"] }, { answer: "play", options: ["plays", "play", "playing"] }], why: "Only he, she and it add -s in the present simple. I, you, we and they keep the base form." } },
  recall: { q: "Which verb form goes with 'he' in the present simple?", options: ["go","goes","going"], answer: 1, why: "He, she and it take -s in the present simple: he goes." },
  skill: "words", pro: "English teachers name the pattern behind a mistake so that learners can fix it themselves." },
{ id: "m2", course: "Second language learning", title: "Who does the talking?",
  hook: "In a 40 minute lesson, if the teacher talks most of the time, how much speaking is left for 20 learners?",
  predict: { q: "To get better at speaking, what do learners need most?", options: ["Many chances to speak", "Only to listen to the teacher"], answer: 0, reveal: "You learn a language by using it. Listening matters too, but speaking practice is what builds fluency." },
  ideas: [
    { t: "Understandable input", d: "Learners need lots of English they can mostly understand, like short stories and clear talk." },
    { t: "Output counts", d: "Speaking and writing push learners to find words and fix mistakes. Practice is part of learning." },
    { t: "Less teacher talk", d: "The less the teacher talks, the more time learners have. Counting minutes shows the truth." } ],
  play: { type: "calc", q: "The teacher talks 25 of 40 minutes. The 20 learners speak one at a time and share the rest equally. Seconds each?", given: [{ k: "Lesson length", v: "40 minutes" }, { k: "Teacher talk", v: "25 minutes" }, { k: "Learners", v: "20" }], answer: 45, tol: 0, unit: "seconds", steps: ["Time left: 40 - 25 = 15 minutes", "15 minutes = 15 x 60 = 900 seconds", "900 seconds / 20 learners = 45 seconds each"], why: "Just 45 seconds each in this simple model. Real classes are less even, but cutting teacher talk adds practice fast." },
  stretch: { type: "decide", q: "A learner asks you to explain the past tense again.", steps: [
    { q: "Your explanations already use 25 of 40 minutes. What do you do?", options: [
      { t: "Explain it a fourth time", score: 0, fb: "More talk leaves even less speaking time." },
      { t: "Give a 2 minute summary, then pairs practise by telling a short story", score: 2, fb: "Brief input, then plenty of output." },
      { t: "Skip the past tense", score: 1, fb: "Avoids the talk, but the learner needs it." } ] },
    { q: "The pair task begins. What should you do?", options: [
      { t: "Walk around, listen and note common mistakes", score: 2, fb: "You gather material for a quick review." },
      { t: "Sit at your desk and check emails", score: 0, fb: "You miss mistakes and the chance to support." },
      { t: "Correct every mistake you hear at once", score: 1, fb: "Too much correction can stop speaking." } ] } ],
    why: "Short input, long practice and careful listening make a speaking lesson work." },
  rescue: { hint: "Take the teacher's minutes from the lesson length. What remains?", play: { type: "estimate", q: "The teacher talks 30 of 40 minutes. About how many minutes are left for learners?", min: 0, max: 40, step: 1, unit: "minutes", start: 25, answer: [9, 11], why: "40 - 30 = 10 minutes, shared by every learner. That is not much." } },
  recall: { q: "How can a teacher give learners more speaking time?", options: ["Explain the rule again","Talk less so learners can talk more","Read the text aloud"], answer: 1, why: "Less teacher talk means more minutes for learners to practise." },
  skill: "numbers", pro: "English teachers track talking time so that learners, not teachers, do most of the speaking." },
{ id: "m3", course: "Phonetics for teachers", title: "Sounds, not spelling",
  hook: "'Knight' starts with the sound n. Why does English spell it so strangely?",
  predict: { q: "Why is spelling a poor guide to pronunciation in English?", options: ["Spelling and sound often do not match", "English has no rules"], answer: 0, reveal: "English spelling kept old forms while pronunciation changed. So the same letters can make different sounds." },
  ideas: [
    { t: "Sounds, not letters", d: "Phonetics studies the sounds. 'Phone' starts with the sound f, even though it is written ph." },
    { t: "Minimal pairs", d: "Two words that differ by one sound, like ship and sheep. They help learners hear the difference." },
    { t: "Hear before saying", d: "Learners must first hear a new sound, then say it. Listening games come first." } ],
  play: { type: "match", q: "Match each word to the sound it starts with.", pairs: [["Knight", "The sound n"], ["Phone", "The sound f"], ["Write", "The sound r"], ["Whole", "The sound h"]], why: "Silent letters hide the true first sound. Teachers teach what we say, not just what we write." },
  stretch: { type: "pick", q: "Learners say 'sheep' when they mean 'ship'. Which activity helps first?", options: [
    { t: "A listening game: hold up a card when you hear ship or sheep", ok: true, fb: "Hearing the difference comes before saying it." },
    { t: "A spelling test on both words", ok: false, fb: "Spelling does not tell learners how it sounds." },
    { t: "Tell them to speak more quietly", ok: false, fb: "It does not address the sounds." } ],
    why: "Minimal pair listening trains the ear. The mouth follows once the ear can hear the gap." },
  rescue: { hint: "Think about what comes first, hearing or saying.", play: { type: "fill", q: "Complete the teaching idea.", text: "Learners must ___ a new sound before they can ___ it.", blanks: [{ answer: "hear", options: ["hear", "spell", "write"] }, { answer: "say", options: ["say", "forget", "hide"] }], why: "The ear leads the mouth. If a learner cannot hear the gap, they cannot say it." } },
  recall: { q: "What is a minimal pair?", options: ["Two words with the same meaning","Two words spelled the same","Two words that differ by one sound"], answer: 2, why: "Ship and sheep differ by one sound. Minimal pairs train the ear." },
  skill: "noticing", pro: "English teachers use minimal pair games to train learners' ears before asking them to speak." },
{ id: "m4", course: "Teaching practice", title: "Correct now or later?",
  hook: "A shy learner finally speaks and makes a mistake. Do you stop her?",
  predict: { q: "A shy learner speaks for the first time and makes a small error. What do you do first?", options: ["Let her finish and show you value the message", "Stop her and correct the error"], answer: 0, reveal: "A first brave try needs encouragement. You can fix the mistake later, in a way that does not embarrass her." },
  ideas: [
    { t: "Message before form", d: "In speaking tasks, getting the idea across comes first. Fix accuracy afterwards." },
    { t: "Delay and reuse", d: "Note common errors and review them with the class without names. Or use the right form in your reply." },
    { t: "Share the floor", d: "Some learners talk a lot and others stay silent. Use pairs and turns so that everyone speaks." } ],
  play: { type: "decide", q: "In a speaking task Mira says, 'Yesterday I go to market.'", steps: [
    { q: "What do you do?", options: [
      { t: "Stop her and correct it in front of the class", score: 0, fb: "It may embarrass her and stop her talking." },
      { t: "Reply 'You went to market? What did you buy?' and review common errors later", score: 2, fb: "She hears the right form and keeps talking." },
      { t: "Never correct, so no one feels bad", score: 1, fb: "Kind, but she never learns the right form." } ] },
    { q: "One confident learner answers every question. Others stay quiet. What next?", options: [
      { t: "Use pair work and give each learner a turn", score: 2, fb: "Everyone gets practice, and the quiet ones feel safer." },
      { t: "Tell the confident learner to stop", score: 0, fb: "It discourages a keen learner." },
      { t: "Carry on and hope others join", score: 1, fb: "Hope is not a plan." } ] } ],
    why: "Fair teaching protects confidence and shares speaking time. Correction works best when it is kind and well timed." },
  stretch: { type: "scene", q: "Tap the two spots where learners get the most speaking practice.", spots: [
    { label: "Pairs facing each other", ok: true, fb: "Half the class talks at once." },
    { label: "Rows listening to a lecture", ok: false, fb: "They listen but do not speak." },
    { label: "Learner copying the board", ok: false, fb: "Writing practice, not speaking." },
    { label: "Groups of four, role cards", ok: true, fb: "Each learner has a part to speak." } ],
    why: "Pairs and small groups multiply speaking time. A class of 20 can have 10 speakers at once in pairs." },
  rescue: { hint: "Which choice keeps the shy learner talking?", play: { type: "pick", q: "How should you respond to a small error in a first speaking attempt?", options: [
    { t: "Smile, answer the message and use the right form in your reply", ok: true, fb: "She feels heard and hears the correct form." },
    { t: "Interrupt to correct", ok: false, fb: "It may stop her speaking for good." },
    { t: "Look at the clock", ok: false, fb: "It signals you are not listening." } ],
    why: "Meaning first. You can repair the form without stopping her." } },
  recall: { q: "A shy learner makes a small error in a speaking task. What first?", options: ["Interrupt to correct it","Answer the message, fix the form later","Never correct anything"], answer: 1, why: "Meaning comes first. You can repair the form later, kindly." },
  skill: "people", pro: "English teachers balance kind correction with plenty of speaking time so that learners keep their confidence." }
] };

window.TRY_LEARN["arabic-language"] = { v: 1, missions: [
{ id: "m1", course: "Arabic grammar and morphology", title: "The root family",
  hook: "kataba, kitab, katib, maktaba. Four words, one hidden family. Can you see it?",
  predict: { q: "kataba means 'he wrote'. Which word most likely shares its root k-t-b?", options: ["kitab (book)", "qalam (pen)"], answer: 0, reveal: "kitab, a book, keeps the three letters k-t-b. Many Arabic words grow from a root of three consonants." },
  ideas: [
    { t: "Roots", d: "Many Arabic words grow from a root, often three consonants. The root k-t-b carries the idea of writing." },
    { t: "Patterns", d: "Adding vowels or letters in set patterns gives related meanings: katib is a writer, maktaba is a library." },
    { t: "Guess new words", d: "If you know the root and the pattern, you can often guess a new word's meaning." } ],
  play: { type: "match", q: "Match each word with the root k-t-b to its meaning.", pairs: [["kataba", "He wrote"], ["kitab", "A book"], ["katib", "A writer"], ["maktaba", "A library"]], why: "All four share k-t-b. The pattern changes the meaning from an action to a thing, a person or a place." },
  stretch: { type: "pick", q: "darasa means 'he studied' and mudarris means 'teacher'. Which word probably means 'school'?", options: [
    { t: "madrasa", ok: true, fb: "It keeps d-r-s, and the ma- pattern often marks a place." },
    { t: "maktaba", ok: false, fb: "That keeps k-t-b, so it means library." },
    { t: "kitab", ok: false, fb: "That is the root k-t-b again, so it means book." } ],
    why: "Roots and patterns let you reason about words you have never seen. That is a real skill for learners of Arabic." },
  rescue: { hint: "Look at the three letters that stay the same.", play: { type: "fill", q: "Complete the idea.", text: "Many Arabic words grow from a ___ of usually three ___.", blanks: [{ answer: "root", options: ["root", "song", "page"] }, { answer: "consonants", options: ["consonants", "books", "verbs"] }], why: "The root carries the core meaning. The pattern shapes it into a verb, noun, person or place." } },
  recall: { q: "What do the letters k-t-b carry?", options: ["The idea of writing", "The idea of eating", "The idea of travel"], answer: 0, why: "Words from this root, like book, writer and library, link to writing." },
  skill: "words", pro: "Arabic teachers use roots to help students build vocabulary quickly, one root at a time." },
{ id: "m2", course: "Classical Arabic poetry", title: "The shape of a classical poem",
  hook: "Poems from over 1,400 years ago still follow a pattern you can see.",
  predict: { q: "Each line of a classical Arabic poem ends on the same sound. What is this called?", options: ["qafiya", "bayt"], answer: 0, reveal: "The qafiya is the end rhyme that repeats across the poem. A bayt is one full line of verse." },
  ideas: [
    { t: "Two halves", d: "Two halves make a line. Many lines make a poem.", viz: {"kind":"steps","items":["Shatr: half","Bayt: a line","Qasida: poem"]} },
    { t: "One rhyme", d: "The qafiya is the end sound that repeats at the end of every line in the poem." },
    { t: "A fixed rhythm", d: "Classical poems follow set rhythm patterns, made from long and short sounds, called meters." } ],
  play: { type: "pick", q: "A poem has 20 bayt. How many shatr does it have in all?", options: [
    { t: "40, because each bayt has two shatr", ok: true, fb: "Two halves per line, and 20 x 2 = 40." },
    { t: "20, one for each bayt", ok: false, fb: "A bayt has two halves, so there are more shatr than bayt." },
    { t: "10, because a shatr is two bayt", ok: false, fb: "It is the other way round. A shatr is half a bayt." } ],
    why: "A poem is built from lines (bayt), halves (shatr) and a repeated end sound (qafiya)." },
  stretch: { type: "match", q: "Match each term to what it means.", pairs: [["bayt", "One full line of verse"], ["shatr", "Half a line"], ["qafiya", "The repeated end sound"], ["qasida", "A long, formal poem"]], why: "These four words describe the frame of classical poetry. Knowing them lets you read about any poem." },
  rescue: { hint: "A bayt has two halves. A rhyme repeats at the end.", play: { type: "fill", q: "Complete the facts.", text: "A line has two ___, and every line ends with the same ___.", blanks: [{ answer: "halves", options: ["halves", "poems", "verbs"] }, { answer: "sound", options: ["sound", "word", "page"] }], why: "Two halves and one repeated end sound are the frame." } },
  recall: { q: "How many shatr are in one bayt?", options: ["One","Two","Three"], answer: 1, why: "A bayt is a full line made of two halves. Each half is a shatr." },
  skill: "noticing", pro: "Literature students analyse the shape of a poem first, because form helps them understand what the poet meant." },
{ id: "m3", course: "Rhetoric and imagery", title: "Like, or is?",
  hook: "'Her smile is like sunshine' or 'her smile is sunshine'. One tiny word changes the figure.",
  predict: { q: "What is the main difference between a simile and a metaphor?", options: ["A simile uses like or as; a metaphor does not", "They are the same thing"], answer: 0, reveal: "A simile compares two things openly with a word like 'like'. A metaphor says one thing is another." },
  ideas: [
    { t: "Simile (tashbih)", d: "Compares two things with a link word: brave as a lion, like the moon." },
    { t: "Metaphor (isti'ara)", d: "Says one thing is another: time is a thief. The comparison is hidden." },
    { t: "Why use them", d: "They give the reader a picture. A good image says in a few words what a paragraph cannot." } ],
  play: { type: "sort", q: "Sort each phrase into the right bin.", bins: ["Simile", "Metaphor"], cards: [
    { t: "Her smile is like sunshine.", bin: 0 }, { t: "Time is a thief.", bin: 1 }, { t: "He is brave as a lion.", bin: 0 },
    { t: "The classroom was a beehive.", bin: 1 }, { t: "The road shone like silver.", bin: 0 }, { t: "He is a rock in hard times.", bin: 1 } ],
    why: "Look for like or as. If the link word is missing and one thing simply is the other, it is a metaphor." },
  stretch: { type: "fill", q: "Complete the idea.", text: "A ___ uses 'like' or 'as', and a ___ says one thing is another.", blanks: [{ answer: "simile", options: ["simile", "metaphor", "rhyme"] }, { answer: "metaphor", options: ["simile", "metaphor", "meter"] }], why: "Link word means simile. No link word and one thing is another means metaphor." },
  rescue: { hint: "Look for the word like or as.", play: { type: "pick", q: "Which is a simile?", options: [
    { t: "The night was a black curtain.", ok: false, fb: "No link word. One thing is another, so a metaphor." },
    { t: "The night was as dark as ink.", ok: true, fb: "It uses as to compare two things." },
    { t: "The night is long.", ok: false, fb: "No comparison here." } ],
    why: "A simile always uses a link word like like or as." } },
  recall: { q: "Which phrase is a metaphor?", options: ["The night was as dark as ink","The night was a black curtain","The night was long"], answer: 1, why: "There is no like or as. One thing simply is another." },
  skill: "making", pro: "Writers and speech writers use similes and metaphors to make their ideas vivid and easy to remember." },
{ id: "m4", course: "Teaching Arabic as a language", title: "Standard, or home dialect?",
  hook: "A student answers in her home dialect. The class is learning standard Arabic. Is she wrong?",
  predict: { q: "A student answers in her home dialect. How should a teacher treat it?", options: ["As a valid way of speaking, then show the standard form", "As an error to punish"], answer: 0, reveal: "Dialects are real, rich forms of the language. A teacher welcomes them and teaches the standard form for formal writing." },
  ideas: [
    { t: "Many ways to speak", d: "Arabic is spoken in many dialects. They are part of the language, not mistakes." },
    { t: "Standard for writing", d: "Standard Arabic is used in books, news and school writing. Students learn it as an extra skill." },
    { t: "Respect everyone", d: "Mocking a student's way of speaking harms her and the class. Respect makes learning safe." } ],
  play: { type: "decide", q: "In class, Sara answers in her home dialect.", steps: [
    { q: "The lesson is about standard Arabic. What do you do?", options: [
      { t: "Welcome her answer, then show how to write the same idea in standard Arabic", score: 2, fb: "Her answer counts, and she gains a new skill." },
      { t: "Say 'That is wrong' and ask someone else", score: 0, fb: "It treats her home speech as a mistake and shames her." },
      { t: "Ignore the answer and move on", score: 1, fb: "No harm done, but a chance to learn is lost." } ] },
    { q: "Another student laughs at her accent. What do you do?", options: [
      { t: "Calmly stop it and say every dialect is part of the language family", score: 2, fb: "Clear, calm and kind to everyone." },
      { t: "Laugh along to keep the mood light", score: 0, fb: "It tells Sara the mockery is fine." },
      { t: "Pretend you did not hear", score: 1, fb: "It lets the mockery stand." } ] } ],
    why: "Respect for every dialect and teaching standard Arabic can go together. Students learn best when they feel safe." },
  stretch: { type: "scene", q: "Tap the two things that make a classroom welcoming for every dialect.", spots: [
    { label: "Poster: all dialects count", ok: true, fb: "A visible message of respect." },
    { label: "A chart of accent faults", ok: false, fb: "It treats accents as faults." },
    { label: "Students share local sayings", ok: true, fb: "They see their dialect as an asset." },
    { label: "Seats by how they speak", ok: false, fb: "It divides the class." } ],
    why: "Welcoming rooms treat dialects as strengths. Pride in home speech helps students learn the standard form too." },
  rescue: { hint: "Which choice respects Sara and teaches the lesson?", play: { type: "pick", q: "A student uses a dialect word you do not know. What is best?", options: [
    { t: "Ask her what it means, then link it to the standard word", ok: true, fb: "You learn something, and she feels valued." },
    { t: "Tell her it is not a real word", ok: false, fb: "It is a real word in her dialect." },
    { t: "Tell her not to use it again", ok: false, fb: "It silences her and shuts down learning." } ],
    why: "Curiosity is a teacher's best tool." } },
  recall: { q: "How should a teacher treat a student's home dialect?", options: ["As a mistake to punish","As part of the language, then teach the standard form","As a joke"], answer: 1, why: "Dialects are real. Teach the standard form as an extra skill." },
  skill: "people", pro: "Arabic teachers value students' home dialects while teaching the standard form used in writing." }
] };

window.TRY_LEARN["translation"] = { v: 1, missions: [
{ id: "m1", course: "Language skills for translators", title: "Meaning, not words",
  hook: "'Break a leg' translated word for word would worry the actor. What goes wrong?",
  predict: { q: "A translator turns 'break a leg' into another language word for word. What happens?", options: ["The reader thinks of an injury", "The meaning arrives perfectly"], answer: 0, reveal: "Idioms mean something different from their words. 'Break a leg' means good luck. A word for word version loses it." },
  ideas: [
    { t: "Translate meaning", d: "Translators carry the meaning across, not just the words. Idioms are the clearest case." },
    { t: "Context decides", d: "A word like 'bank' can mean a river side or a place for money. The text around it tells you which." },
    { t: "Know both worlds", d: "A translator must understand both languages and both cultures very well." } ],
  play: { type: "match", q: "Match each English idiom to its real meaning.", pairs: [["Break a leg", "Good luck"], ["Piece of cake", "Very easy"], ["Under the weather", "A little unwell"], ["Spill the beans", "Reveal a secret"]], why: "Idioms never mean what the words say. A translator finds the meaning, then finds an equal phrase in the new language." },
  stretch: { type: "pick", q: "A children's book says 'It is a piece of cake.' What is the best translation approach?", options: [
    { t: "Use a natural phrase in the new language that means very easy", ok: true, fb: "Same meaning and feeling, and it reads naturally." },
    { t: "Translate each word: a slice of cake", ok: false, fb: "The child would be confused about cake." },
    { t: "Leave it in English", ok: false, fb: "The reader may not understand it at all." } ],
    why: "A good translation sounds natural to the new reader and keeps the original's meaning and tone." },
  rescue: { hint: "Idioms are about meaning, not words.", play: { type: "fill", q: "Complete the idea.", text: "Translators carry the ___ across, not only the ___.", blanks: [{ answer: "meaning", options: ["meaning", "spelling", "length"] }, { answer: "words", options: ["words", "meaning", "story"] }], why: "Meaning first. Words are the tool to carry it." } },
  recall: { q: "What does 'break a leg' really mean?", options: ["Good luck", "Be careful", "Run fast"], answer: 0, why: "It is an idiom. Translators carry its meaning, not its words." },
  skill: "words", pro: "Professional translators look for the same meaning and feeling, not a word by word copy." },
{ id: "m2", course: "Introduction to translation", title: "Tone and audience",
  hook: "'Please be seated' and 'Sit down'. The meaning matches but the feeling does not.",
  predict: { q: "A formal notice is translated with casual slang. What is the problem?", options: ["The tone no longer fits the reader", "Nothing, meaning is all that counts"], answer: 0, reveal: "A translation must fit the audience. A formal notice in slang can seem rude or confusing." },
  ideas: [
    { t: "Tone", d: "Formal or casual, friendly or strict. Tone carries a feeling beyond the words." },
    { t: "Audience", d: "Who will read it? A child, a customer or a lawyer each need different language." },
    { t: "Purpose", d: "Is the text meant to inform, persuade or entertain? The translation should do the same job." } ],
  play: { type: "sort", q: "Sort each phrase by tone.", bins: ["Formal", "Casual"], cards: [
    { t: "Kindly be advised that", bin: 0 }, { t: "Hey, what's up?", bin: 1 }, { t: "We regret to inform you", bin: 0 },
    { t: "See you later!", bin: 1 }, { t: "Dear Sir or Madam", bin: 0 }, { t: "No worries, mate", bin: 1 } ],
    why: "Formal phrases keep distance and respect. Casual ones feel friendly. A translator picks the one that suits the text." },
  stretch: { type: "pick", q: "You translate a school welcome message for 12 year olds. Which version suits it best?", options: [
    { t: "Hi everyone! We are so happy you are here.", ok: true, fb: "Warm, simple and right for the readers." },
    { t: "You are hereby notified of your enrolment.", ok: false, fb: "Too formal and cold for children." },
    { t: "Sup. Welcome or whatever.", ok: false, fb: "Too casual and not welcoming." } ],
    why: "Tone should match the audience. A welcome for children should feel warm and clear." },
  rescue: { hint: "Who reads it? What do they expect?", play: { type: "pick", q: "Which phrase fits a formal letter to a client?", options: [
    { t: "Dear Sir or Madam", ok: true, fb: "Formal and polite." },
    { t: "Hey you", ok: false, fb: "Too casual for a client." },
    { t: "What's up", ok: false, fb: "Too casual." } ],
    why: "Formal letters call for formal language." } },
  recall: { q: "What does tone carry in a text?", options: ["The page count","The font","A feeling beyond the words"], answer: 2, why: "Tone is formal or casual, friendly or strict. A translator must match it." },
  skill: "words", pro: "Translators match tone to the reader, so a school text, a legal text and an advert each sound right." },
{ id: "m3", course: "Translation technology", title: "Machine plus human",
  hook: "Machine translation is fast. Why do professionals still check every line?",
  predict: { q: "A machine translates a business contract. What should happen before it is sent?", options: ["A human expert checks it", "Nothing, machines are exact"], answer: 0, reveal: "Machines often miss context, tone and exact terms. In contracts and medical texts, one small error can be costly." },
  ideas: [
    { t: "Fast first draft", d: "A machine can give a quick rough version. Humans then improve it." },
    { t: "Typical machine errors", d: "Wrong word for the context, literal idioms, and mixed up names or numbers." },
    { t: "Human check", d: "A translator compares the draft with the source line by line. Planning the time for it matters." } ],
  play: { type: "spot", q: "A machine translated a text. Tap the lines that need fixing.", lines: [
    { t: "Money text: 'bank' became 'river side'.", bad: true, fb: "Wrong sense of the word. The context is money." },
    { t: "The name Sara stayed Sara.", bad: false, fb: "Names usually stay the same." },
    { t: "'It is raining cats and dogs' became 'cats and dogs are falling'.", bad: true, fb: "A literal idiom. It means heavy rain." },
    { t: "The number 1,200 stayed 1,200.", bad: false, fb: "Numbers must stay exact." },
    { t: "'Dear customer' became a polite greeting.", bad: false, fb: "Right tone for the text." } ],
    why: "Machines miss context and idioms. A human reader catches them, and that is why checks are standard practice." },
  stretch: { type: "calc", q: "A translator checks machine output at 500 words an hour. How many hours does a 3,000 word text need?", given: [{ k: "Text length", v: "3,000 words" }, { k: "Checking speed", v: "500 words per hour" }], answer: 6, tol: 0, unit: "hours", steps: ["Divide the words by the speed: 3,000 / 500", "3,000 / 500 = 6 hours"], why: "Quoting time correctly is part of the job. Six hours is close to a full working day." },
  rescue: { hint: "Check by comparing each line with the original.", play: { type: "fill", q: "Complete the workflow.", text: "A machine gives a ___ draft, and a ___ checks it.", blanks: [{ answer: "rough", options: ["rough", "final", "secret"] }, { answer: "human", options: ["human", "robot", "stranger"] }], why: "The machine speeds up the draft. The human makes it right." } },
  recall: { q: "Which is a typical machine translation error?", options: ["A literal idiom or a wrong sense of a word","Perfect context every time","Being too slow"], answer: 0, why: "Machines often miss context and idioms, so a human checks the draft." },
  skill: "systems", pro: "Translators combine machine drafts with careful human checks, and they time each job in advance." },
{ id: "m4", course: "Ethics for translators", title: "A number that looks wrong",
  hook: "You are translating a doctor's note. The dose looks like a typo. Do you fix it?",
  predict: { q: "A translator thinks a number in the source looks like a typo. What is the right approach?", options: ["Translate it exactly and flag it", "Quietly change it to what seems right"], answer: 0, reveal: "A translator never changes the source on a guess.", viz: {"kind":"steps","items":["Translate as is","Flag the doubt","Author confirms"]} },
  ideas: [
    { t: "Faithful", d: "A translator carries the source as it is, including its mistakes, and never adds or removes facts." },
    { t: "Flag doubts", d: "If something looks wrong, add a note for the client. They can confirm with the author." },
    { t: "Confidential", d: "Client documents are private. A translator never shares what they read." } ],
  play: { type: "decide", q: "A note says 'Medicine A, 5 mg'. You think it should be 0.5 mg.", steps: [
    { q: "What do you do?", options: [
      { t: "Translate 5 mg exactly and add a note asking the client to check with the doctor", score: 2, fb: "Faithful and safe. The right person decides." },
      { t: "Quietly change it to 0.5 mg", score: 0, fb: "You changed the source on a guess. If you are wrong, it can cause harm." },
      { t: "Translate exactly and say nothing", score: 1, fb: "Faithful, but you left a possible danger unflagged." } ] },
    { q: "A friend asks what the note was about. What do you say?", options: [
      { t: "Say translators keep client work private, and change the subject kindly", score: 2, fb: "Polite and firm. Confidentiality is part of the job." },
      { t: "Say it was a routine document", score: 1, fb: "Reveals little, but it still hints at the content." },
      { t: "Tell the story, without any names", score: 0, fb: "A detail can still identify the person." } ] } ],
    why: "Honesty means translating faithfully and speaking up when something looks wrong. Trust depends on keeping secrets." },
  stretch: { type: "scene", q: "Tap the two checks a translator makes before sending a text.", spots: [
    { label: "Compare numbers with source", ok: true, fb: "Numbers must match exactly." },
    { label: "Press send without reading", ok: false, fb: "That skips every check." },
    { label: "Read the text aloud", ok: true, fb: "It helps you catch unnatural phrases." },
    { label: "Paste it in a free web tool", ok: false, fb: "Client texts are private. A public site may keep them." } ],
    why: "A final pass for numbers, names and flow is the translator's last line of defence." },
  rescue: { hint: "Never change the source on a guess.", play: { type: "pick", q: "You are unsure whether a name was spelled correctly in the source. What do you do?", options: [
    { t: "Keep it as written and ask the client to confirm", ok: true, fb: "Faithful and safe." },
    { t: "Change the name to what you think is right", ok: false, fb: "You may be wrong." },
    { t: "Delete the name", ok: false, fb: "Removing facts breaks faithfulness." } ],
    why: "Ask, do not guess." } },
  recall: { q: "A number in the source looks like a typo. What does a translator do?", options: ["Quietly change it","Translate it exactly and flag it","Delete it"], answer: 1, why: "Never change the source on a guess. Flag the doubt for the client." },
  skill: "arguing", pro: "Professional translators follow a code: be faithful, flag doubts and keep clients' documents private." }
] };

window.TRY_LEARN["linguistics"] = { v: 1, missions: [
{ id: "m1", course: "Introduction to linguistics", title: "Describe, do not judge",
  hook: "Is 'ain't' wrong? A linguist asks a different question first: who says it, and where?",
  predict: { q: "A linguist hears someone say 'I seen it.' What does the linguist mainly do?", options: ["Describe how and where people speak this way", "Mark it as wrong"], answer: 0, reveal: "Linguists describe how people really speak. They study patterns without judging them, the way a biologist studies an animal." },
  ideas: [
    { t: "Describe, do not judge", d: "Descriptive linguistics records how people really speak. It does not say which way is better." },
    { t: "Every variety has rules", d: "Each dialect follows its own patterns. A pattern can be different from the school rule and still be regular." },
    { t: "Rules about 'correct' use", d: "Prescriptive rules say how people should speak. They are about habit and prestige, not about how language works." } ],
  play: { type: "sort", q: "Is each statement a description, or a rule about correct use?", bins: ["Describes use", "Says what is right"], cards: [
    { t: "People in this town say 'y'all'.", bin: 0 }, { t: "Never end a sentence with a preposition.", bin: 1 },
    { t: "Teens often say 'like' to quote speech.", bin: 0 }, { t: "Do not use 'ain't'.", bin: 1 },
    { t: "Speakers often drop the g in 'running'.", bin: 0 }, { t: "You must say 'whom' here.", bin: 1 } ],
    why: "A description reports what speakers do. A rule about correct use says what they should do. Both exist, and linguists keep them apart." },
  stretch: { type: "pick", q: "A student says a classmate's accent is 'wrong'. How would a linguist respond?", options: [
    { t: "Every accent follows regular patterns, and none is worse than another", ok: true, fb: "Accents differ, but all are rule-governed and complete." },
    { t: "Yes, there is only one correct accent", ok: false, fb: "No accent is linguistically more correct." },
    { t: "Accents do not follow any pattern", ok: false, fb: "Accents are very regular." } ],
    why: "Judging accents is about social attitudes, not language structure. Linguistics studies the structure." },
  rescue: { hint: "Describing means reporting what people do.", play: { type: "fill", q: "Complete the idea.", text: "Linguists ___ how people speak. They do not ___ it.", blanks: [{ answer: "describe", options: ["describe", "punish", "hide"] }, { answer: "judge", options: ["judge", "record", "study"] }], why: "Describe first. Judging belongs to a different job." } },
  recall: { q: "Why do linguists describe speech rather than judge it?", options: ["To record how people really speak", "To rank accents", "To fix all dialects"], answer: 0, why: "Description gives an honest picture of real language use." },
  skill: "noticing", pro: "Linguists record how real people speak, so dictionaries, apps and teachers know what is really used." },
{ id: "m2", course: "Phonetics", title: "Does your throat buzz?",
  hook: "Put a hand on your throat. Say 'sss', then 'zzz'. One of them buzzes.",
  predict: { q: "You say 'sss' and then 'zzz' with a hand on your throat. Which one buzzes?", options: ["zzz", "sss"], answer: 0, reveal: "Your vocal folds vibrate for zzz and stay still for sss. The mouth shape is the same. Only the buzz differs." },
  ideas: [
    { t: "Voiced and voiceless", d: "A voiced sound makes the vocal folds vibrate. A voiceless sound does not." },
    { t: "Pairs", d: "Many sounds come in pairs that differ only by voicing: s and z, p and b, f and v, t and d." },
    { t: "Where and how", d: "Sounds are also described by where the air is blocked and how it flows, like lips together for p and b." } ],
  play: { type: "multi", q: "Which words start with a voiced sound? Pick all three.", options: [
    { t: "zoo", ok: true }, { t: "van", ok: true }, { t: "sun", ok: false }, { t: "fan", ok: false }, { t: "bell", ok: true } ],
    why: "Z, v and b make the vocal folds vibrate. S and f do not. Try them with a hand on your throat." },
  stretch: { type: "match", q: "Match each voiceless sound to its voiced partner.", pairs: [["s as in sip", "z as in zip"], ["p as in pat", "b as in bat"], ["f as in fan", "v as in van"], ["t as in tip", "d as in dip"]], why: "Each pair uses the same mouth position. Only the buzz changes the word." },
  rescue: { hint: "Voiced means the throat buzzes.", play: { type: "pick", q: "Which sound makes your throat buzz?", options: [
    { t: "s as in sip", ok: false, fb: "Voiceless. The vocal folds stay still." },
    { t: "z as in zip", ok: true, fb: "Voiced. The vocal folds vibrate." },
    { t: "p as in pat", ok: false, fb: "Voiceless, with a puff of air." } ],
    why: "Test with a hand on your throat. You can feel the difference." } },
  recall: { q: "Which sound is voiced?", options: ["s as in sun","z as in zoo","f as in fan"], answer: 1, why: "The z in zoo makes the vocal folds vibrate." },
  skill: "noticing", pro: "Phoneticians use these sound features to help speech therapists and to build voice assistants." },
{ id: "m3", course: "Syntax and grammar", title: "Structure behind the words",
  hook: "'Colourless green ideas sleep furiously' is grammatical nonsense. How can that be?",
  predict: { q: "A sentence can follow grammar rules and still make no sense. What does that show?", options: ["Grammar and meaning are separate", "Grammar rules do not matter"], answer: 0, reveal: "Grammar is about structure: the pattern of the words. Meaning is another layer, and the two can come apart." },
  ideas: [
    { t: "Words group", d: "Words join in groups called phrases, like 'the tall student'. A phrase acts like one block." },
    { t: "Order carries meaning", d: "In English, 'dog bites man' and 'man bites dog' have the same words but a different meaning." },
    { t: "Same words, two structures", d: "'I saw the man with the telescope' can mean two things, depending on how the words group." } ],
  play: { type: "order", q: "Order the blocks as a normal English sentence: who, does what, to what, where.", items: ["The tall student", "reads", "a very old book", "in the library"], why: "Subject, verb, object, then place. English depends on word order, so a different order changes the meaning or breaks the sentence." },
  stretch: { type: "pick", q: "'I saw the man with the telescope.' Who has the telescope?", options: [
    { t: "Only me", ok: false, fb: "That is one reading, but not the only one." },
    { t: "Only the man", ok: false, fb: "That is the other reading, but not the only one." },
    { t: "Either one. The sentence can mean both", ok: true, fb: "Right. The words group in two ways, so it is ambiguous." } ],
    why: "Ambiguity shows that structure is invisible but real. Linguists draw trees to show which way the words group." },
  rescue: { hint: "Think about what changes if you swap the order.", play: { type: "fill", q: "Complete the idea.", text: "'Dog bites man' and 'man bites dog' have the same ___ but a different ___.", blanks: [{ answer: "words", options: ["words", "meanings", "sounds"] }, { answer: "meaning", options: ["meaning", "words", "spelling"] }], why: "Word order carries meaning in English." } },
  recall: { q: "What can one sentence with two meanings show?", options: ["Grammar does not exist","Words can group in different ways","The sentence is broken"], answer: 1, why: "Ambiguity shows that structure shapes meaning." },
  skill: "systems", pro: "Linguists use sentence structure to help build search tools, chatbots and grammar checkers." },
{ id: "m4", course: "Sociolinguistics and research methods", title: "Recording people fairly",
  hook: "You want to study accents by recording volunteers. What must you do first?",
  predict: { q: "You plan to record volunteers for an accent study. What comes first?", options: ["Ask permission and explain how the recordings are used", "Record secretly so they act naturally"], answer: 0, reveal: "A voice can identify its owner.", viz: {"kind":"steps","items":["Explain why","Ask permission","Then record"]} },
  ideas: [
    { t: "Voices can identify", d: "A voice, an accent or a rare word can point to one person. Remove names, and also clues like a tiny village or an unusual job." },
    { t: "Consent to record", d: "Tell volunteers what you record, why and who will hear it. They may say no or withdraw later. Children also need a parent to agree." },
    { t: "Respect the speakers", d: "Describe how people speak without calling it lazy or bad. Their way of speaking is part of who they are." } ],
  play: { type: "decide", q: "You recorded teenagers in a small village with a very distinctive accent.", steps: [
    { q: "Your report quotes: 'My uncle, the only baker here, says we drop the last sound.' What do you do?", options: [
      { t: "Quote 'a volunteer (V4)' and remove the clues about the job", score: 2, fb: "The accent example stays, and nobody can be traced." },
      { t: "Keep it. No real name is used", score: 0, fb: "In a small village, the job alone points to one person." },
      { t: "Change only the name and keep the job", score: 1, fb: "Better, but the job still gives him away." } ] },
    { q: "Your draft says 'the villagers speak lazily'. What do you do?", options: [
      { t: "Rewrite: 'many speakers drop the last sound of a word'", score: 2, fb: "A description of the pattern, with no judgement." },
      { t: "Keep it. It is only your opinion", score: 0, fb: "A research report should describe, not insult the speakers." },
      { t: "Delete the pattern from the report", score: 1, fb: "No insult, but you lose a real finding." } ] } ],
    why: "In language research the voice itself is personal data. Hide the clues, describe fairly and ask permission first." },
  stretch: { type: "scene", q: "Tap the two things that best protect volunteers in a language study.", spots: [
    { label: "Voice files named V1, V2", ok: true, fb: "A code replaces the name in every file." },
    { label: "A clip posted online for fun", ok: false, fb: "A voice can identify its owner, so never share it without consent." },
    { label: "Quote naming the only baker", ok: false, fb: "One rare detail can point to one person." },
    { label: "Recordings in locked folder", ok: true, fb: "Only the research team can open them." } ],
    why: "Protect the voice itself: codes for names, removed clues and safe storage." },
  rescue: { hint: "Ask: could anyone in the village tell who said it?", play: { type: "pick", q: "Which quote is safest to print in a report?", options: [
    { t: "A volunteer (V4) says: 'we always say it like that'", ok: true, fb: "A code and no extra clues." },
    { t: "Layla, the only baker in the village, says: 'we say it like that'", ok: false, fb: "Name, job and place point straight to her." },
    { t: "A voice clip labelled with her full name", ok: false, fb: "Voice plus name is the easiest way to identify someone." } ],
    why: "Safe quotes carry a code and no clues." } },
  recall: { q: "Which detail could identify a volunteer in a language study?", options: ["A code like V4","Their rare job and tiny village","Their age group"], answer: 1, why: "A voice, accent or rare detail can point to one person, so remove the clues." },
  skill: "arguing", pro: "Language researchers ask permission to record, hide clues that identify speakers and describe speech fairly." }
] };

window.TRY_LEARN["educational-technology"] = { v: 1, missions: [
{ id: "m1", course: "Introduction to educational technology", title: "Goal first, tool second",
  hook: "A shiny app can waste a whole lesson. How do you tell a useful tool from a toy?",
  predict: { q: "A teacher wants to use a new app. What should come first?", options: ["The learning goal", "The app's features"], answer: 0, reveal: "Start with what students should learn. Then pick the tool that helps most, or no tool at all." },
  ideas: [
    { t: "Goal first", d: "Decide what students should learn, then choose the tool. A tool without a goal is only a toy." },
    { t: "Does it add something?", d: "Good tools do what paper cannot: instant feedback, replay, sharing, or practice at each student's pace." },
    { t: "Works for everyone", d: "Check devices, internet, languages and abilities. A tool that only some students can use creates a gap." } ],
  play: { type: "sort", q: "Sort each feature into the right bin.", bins: ["Helps learning", "Mostly decoration"], cards: [
    { t: "Instant feedback on practice questions", bin: 0 }, { t: "A spinning logo on every slide", bin: 1 },
    { t: "A video students can pause and replay", bin: 0 }, { t: "Sound effects on every click", bin: 1 },
    { t: "A chat where students ask questions", bin: 0 }, { t: "An animated border around text", bin: 1 } ],
    why: "Real help gives feedback, repetition or a way to ask. Decoration looks nice but does not teach." },
  stretch: { type: "pick", q: "Half of your class has no internet at home. You planned an online quiz as homework. What is best?", options: [
    { t: "Offer a paper copy or time on a school device", ok: true, fb: "Everyone can take part. The goal stays the same." },
    { t: "Keep it online and mark missing homework as zero", ok: false, fb: "It punishes students for a gap they cannot fix." },
    { t: "Drop homework for the whole class", ok: false, fb: "You lose the practice for everyone." } ],
    why: "A good ed-tech plan has a back-up so that no student is left out." },
  rescue: { hint: "A tool serves a goal.", play: { type: "fill", q: "Complete the rule.", text: "Choose the ___ first, then pick the ___.", blanks: [{ answer: "goal", options: ["goal", "colour", "price"] }, { answer: "tool", options: ["tool", "goal", "logo"] }], why: "Goal first. The tool follows." } },
  recall: { q: "What should come first when choosing a tool?", options: ["The newest device","The learning goal","The brightest app"], answer: 1, why: "Goal first, then tool." },
  skill: "systems", pro: "Education technology staff test tools against a clear learning goal before schools buy them." },
{ id: "m2", course: "Learning theory and design", title: "Too much on the screen",
  hook: "A slide has 120 words, six colours and a narrator reading them out. What happens in your head?",
  predict: { q: "A slide has 120 words and a narrator reads them aloud. What is the likely result?", options: ["Students struggle to follow either one", "Students learn twice as much"], answer: 0, reveal: "Reading and listening to the same words at once overloads the mind. It is better to show a picture and say the words." },
  ideas: [
    { t: "Limited working memory", d: "We can hold only a few new things in mind at once. Too many things on the screen crowd out learning." },
    { t: "One idea per screen", d: "A single clear idea, a short label and a picture beat a wall of text." },
    { t: "Do not repeat on screen what you say", d: "Reading text aloud while students read it too adds load and no value. Use a picture and talk." } ],
  play: { type: "spot", q: "A teacher checks a slide deck. Tap the points that will overload students.", lines: [
    { t: "Each slide teaches one idea.", bad: false, fb: "Good. It limits the load." },
    { t: "Twelve bullet points and a spinning logo on one slide.", bad: true, fb: "Too much at once, and the logo distracts." },
    { t: "The narrator reads the slide text word for word.", bad: true, fb: "Students read and listen to the same words, which overloads them." },
    { t: "Labels sit next to the parts of the diagram.", bad: false, fb: "Words beside the picture help learners connect them." },
    { t: "A short question ends each slide.", bad: false, fb: "A quick check keeps students thinking." } ],
    why: "Less on screen means more in the mind. Good design removes things that do not help learning." },
  stretch: { type: "pick", q: "You must teach the water cycle on one slide. Which design is best?", options: [
    { t: "One labelled diagram with four short words, and you explain aloud", ok: true, fb: "A clear picture, few words and a human voice." },
    { t: "A full paragraph of text and a diagram", ok: false, fb: "Students have to read and look at once." },
    { t: "A long video with music and no pauses", ok: false, fb: "The music and speed add load." } ],
    why: "A simple picture with a few words and a clear voice lets students focus on the idea." },
  rescue: { hint: "Fewer items on screen means less load.", play: { type: "fill", q: "Complete the design rule.", text: "Use one ___ per slide, and add a clear ___.", blanks: [{ answer: "idea", options: ["idea", "colour", "sound"] }, { answer: "picture", options: ["picture", "paragraph", "logo"] }], why: "One idea and one picture is easier to hold in mind than a crowded page." } },
  recall: { q: "What should each slide carry?", options: ["As much text as possible","Three videos","One clear idea"], answer: 2, why: "One idea per screen limits the load on working memory." },
  skill: "making", pro: "Instructional designers cut and simplify slides and videos so that learners can focus on the key idea." },
{ id: "m3", course: "Data in education", title: "What the quiz results say",
  hook: "Is this a good question or a hard topic?",
  viz: {"kind":"bars","unit":"students","items":[{"t":"Got it right","v":18},{"t":"Whole class","v":24}],"hi":0},
  predict: { q: "A quiz question is answered correctly by 18 of 24 students. How should a teacher read it?", options: ["Most students understood this idea", "Most students did not understand it"], answer: 0, reveal: "Three quarters got it right, so the idea mostly landed. Focus on the other quarter." },
  ideas: [
    { t: "Percent correct", d: "Divide the students who got it right by the class total, then multiply by 100." },
    { t: "Below guessing is a clue", d: "On a four option question, random guessing gives about 25 percent. Far below that suggests a confusing question or a wrong answer key." },
    { t: "Use it to act", d: "Data is useful when it changes what you do: re-teach, fix the question or move on." } ],
  play: { type: "calc", q: "18 of 24 students answered Question 3 correctly. What percent is that?", given: [{ k: "Correct answers", v: "18" }, { k: "Students", v: "24" }], answer: 75, tol: 0, unit: "percent", steps: ["Divide: 18 / 24 = 0.75", "Multiply by 100: 0.75 x 100 = 75 percent"], why: "75 percent means the idea mostly landed. The teacher can re-teach just the others." },
  stretch: { type: "pick", q: "Only 3 of 24 students got a four option question right. Guessing gives about 25 percent. What does this suggest?", options: [
    { t: "The question or answer key may be flawed, so check it", ok: true, fb: "Far below guessing is a warning sign about the question." },
    { t: "The students are lazy", ok: false, fb: "A guess about the students, with no evidence." },
    { t: "The topic is easy", ok: false, fb: "Low results do not mean it is easy." } ],
    why: "3 of 24 is 12.5 percent, well below the 25 percent of guessing. That points to a faulty question." },
  rescue: { hint: "Percent is the part divided by the whole, times 100.", play: { type: "fill", q: "Complete the rule.", text: "Percent correct = students correct / ___ x ___.", blanks: [{ answer: "total students", options: ["total students", "number of questions", "minutes"] }, { answer: "100", options: ["100", "10", "50"] }], why: "Divide the correct answers by the total number of students, then multiply by 100." } },
  recall: { q: "On a four option question, about what percent do pure guessers get right?", options: ["50 percent","25 percent","75 percent"], answer: 1, why: "One right option in four is a 25 percent chance." },
  skill: "numbers", pro: "School data teams look at question results to fix unclear quizzes and decide what to re-teach." },
{ id: "m4", course: "Accessibility and responsible use", title: "Whose data is it?",
  hook: "A free quiz app asks every student for a full name, home address and photo. Fine?",
  predict: { q: "A quiz app asks for each student's address and photo. What should the teacher do?", options: ["Check with the school's data lead before using it", "Sign everyone up quickly"], answer: 0, reveal: "Students' personal data is private. The school must decide if an app really needs it and whether it is safe." },
  ideas: [
    { t: "Collect the least", d: "Use tools that need only a nickname or a class code. Never collect more than the task needs." },
    { t: "Check with the school", d: "A data lead or senior teacher checks tools for safety before students use them." },
    { t: "Access for all", d: "Captions, adjustable text size and good contrast help students with different needs, and everyone else too." } ],
  play: { type: "decide", q: "You find a free quiz app that students would love.", steps: [
    { q: "It asks each student for a full name, address and photo. What do you do?", options: [
      { t: "Ask the school's data lead and look for a tool that works with just a nickname", score: 2, fb: "Safe and careful. You protect students first." },
      { t: "Sign everyone up. It is free and quick", score: 0, fb: "Some free tools earn money from data. Students' details are not yours to give." },
      { t: "Ask students to use nicknames and skip the photo", score: 1, fb: "Better, but the school should still check the tool." } ] },
    { q: "One student has no device at home. The homework quiz is online. What do you do?", options: [
      { t: "Offer a paper copy or time on a school device", score: 2, fb: "Fair. The learning counts, not the device." },
      { t: "Mark the quiz as missed", score: 0, fb: "It punishes a gap the student cannot fix." },
      { t: "Cancel the homework for everyone", score: 1, fb: "Fair on paper, but nobody practises." } ] } ],
    why: "Privacy and fairness come before convenience. A good ed-tech teacher protects students and includes everyone." },
  stretch: { type: "scene", q: "Tap the two features that make a learning app easier for everyone.", spots: [
    { label: "Captions on videos", ok: true, fb: "Help students who cannot hear, and anyone in a noisy room." },
    { label: "Tiny grey text on white", ok: false, fb: "Poor contrast is hard for many people to read." },
    { label: "Text size can be enlarged", ok: true, fb: "Helps students with low vision and everyone on small screens." },
    { label: "Red or green as only clue", ok: false, fb: "Some students cannot tell these colours apart." } ],
    why: "Accessible design is simply good design. Features made for some end up helping all." },
  rescue: { hint: "Which choice collects the least data?", play: { type: "pick", q: "Which sign-up is safest for students?", options: [
    { t: "A class code and a nickname", ok: true, fb: "Collects almost nothing personal." },
    { t: "Full name, address and photo", ok: false, fb: "Far more than the task needs." },
    { t: "Phone number and date of birth", ok: false, fb: "Also more than needed." } ],
    why: "Collect the least data that does the job." } },
  recall: { q: "How much student data should a tool collect?", options: ["Anything, if the tool is free","Only what the task needs","Name, address and photo"], answer: 1, why: "Collect the least data that does the job." },
  skill: "people", pro: "Ed-tech specialists check privacy and access before a tool reaches students." }
] };
