/* Learning missions: arts faculty */
window.TRY_LEARN = window.TRY_LEARN || {};

window.TRY_LEARN["journalism"] = { v: 1, missions: [
{
  id: "m1", course: "News Writing", title: "The top line wins",
  hook: "A reader gives you 10 seconds before they scroll away. What goes in sentence one?",
  predict: { q: "What should come first in a news story?", options: ["The background history","The most important fact","A joke to warm up"], answer: 1,
    reveal: "News starts with the biggest fact. Readers who stop after one line still know what happened." },
  ideas: [
    { t: "The inverted pyramid", d: "Put the most important facts at the top and the least important at the bottom. The story gets narrower in importance as it goes." },
    { t: "Answer the five Ws", d: "A good first paragraph answers most of them.", viz: {"kind":"steps","items":["Who","What","When","Where","Why"]} },
    { t: "Cut from the bottom", d: "If the story is too long, the editor trims the last paragraphs first. So nothing vital can hide down there." }
  ],
  play: { type: "order", q: "A pipe burst at a fictional pool. Put the story paragraphs in the best news order.",
    items: ["The town pool closed today after a pipe burst", "It will stay shut for about two weeks", "Members can swim at the school pool meanwhile", "The pool opened in 1998 and has 400 members"],
    why: "Lead with what happened, then what it means, then what readers can do. Background goes last because it is the easiest part to cut." },
  stretch: { type: "pick", q: "Real twist: the editor needs two lines cut to fit the page. Which paragraph goes first?",
    options: [
      { t: "The history of when the pool opened", ok: true, fb: "Yes. It is background, so readers lose the least if it goes." },
      { t: "The closing date", ok: false, fb: "No. The date is core news. Cutting it leaves readers confused." },
      { t: "Where members can swim meanwhile", ok: false, fb: "This is useful for readers, so it stays." }
    ], why: "Editors cut from the bottom and from background. Facts readers need to act on stay in." },
  rescue: { hint: "The top of a story holds the biggest fact. The bottom holds the easiest thing to cut.",
    play: { type: "fill", q: "Complete the rule of the inverted pyramid.", text: "Start with the most ___ fact and put the least important detail at the ___.",
      blanks: [ { answer: "important", options: ["important", "funny", "oldest"] }, { answer: "end", options: ["end", "start", "middle"] } ],
      why: "Biggest fact first, smallest detail last. That way a cut never removes the main news." } },
  recall: { q: "Which paragraph does an editor cut first?", options: ["The least important, near the end","The first paragraph","The headline"], answer: 0, why: "The pyramid puts the least important facts last so cuts are safe." },
  skill: "words", pro: "Newsroom reporters write the top line first on every breaking story, often within minutes of an event."
},
{
  id: "m2", course: "Interviewing Skills", title: "Questions that open doors",
  hook: "You ask a runner, 'Did you enjoy the race?' She says 'Yes.' That is your whole interview. What went wrong?",
  predict: { q: "Which question gets the longer answer?", options: ["Did you like the match?","What was it like to score?"], answer: 1,
    reveal: "The second one cannot be answered with yes or no, so people tell you a story." },
  ideas: [
    { t: "Open and closed questions", d: "A closed question has a short answer, like yes or no. An open one starts with how, why or what and invites a story." },
    { t: "Follow up", d: "The best question is often the next one.", viz: {"kind":"steps","items":["Question","Why?","Tell me more"]} },
    { t: "Never lead the witness", d: "A question like 'You were angry, right?' puts your words in their mouth. Let them use their own." }
  ],
  play: { type: "sort", q: "Sort each question: open or closed?", bins: ["Open", "Closed"],
    cards: [ { t: "How did you feel when the bell rang?", bin: 0 }, { t: "Were you nervous?", bin: 1 }, { t: "What happened next?", bin: 0 },
      { t: "Is the shop closing?", bin: 1 }, { t: "Why did you pick this street?", bin: 0 }, { t: "Did your team win?", bin: 1 } ],
    why: "Open questions start with how, what or why and need a full answer. Closed ones can be answered with yes, no or one word." },
  stretch: { type: "multi", q: "Real twist: a shy student answers 'Fine.' Which follow-ups could help? Pick all that fit.",
    options: [ { t: "Can you tell me more about that?", ok: true }, { t: "What was the best moment?", ok: true }, { t: "So you were happy, right?", ok: false },
      { t: "Is that all?", ok: false }, { t: "Describe what you saw next.", ok: true } ],
    why: "Follow-ups that ask for detail get a real answer. 'So you were happy, right?' leads the person, and 'Is that all?' invites a yes." },
  rescue: { hint: "An open question cannot be answered with just yes or no.",
    play: { type: "pick", q: "Which of these is an open question?",
      options: [ { t: "Did you see the accident?", ok: false, fb: "That is closed: yes or no." }, { t: "What did you see when you looked up?", ok: true, fb: "Yes. It asks for a description." }, { t: "Was it loud?", ok: false, fb: "Closed again: yes or no." } ],
      why: "Open questions begin with words like what, how or why, and they ask for a description." } },
  recall: { q: "Which kind of question gets a full story as an answer?", options: ["A closed question","An open question","A yes or no question"], answer: 1, why: "Open questions start with how, what or why and ask for a description." },
  skill: "people", pro: "Radio and TV reporters prepare 5 or 6 open questions before every interview and then follow the answers."
},
{
  id: "m3", course: "Data Journalism", title: "Read the numbers",
  hook: "A headline screams 'Rent doubled!' Before you repeat it, can you check the maths in your head?",
  predict: { q: "A shop sold 50 shirts last week and 75 this week. By how much did sales rise?", options: ["25 percent","75 percent","50 percent"], answer: 2,
    reveal: "It rose by 25 shirts. 25 is half of 50, so sales rose 50 percent.", viz: {"kind":"bars","items":[{"t":"Last week","v":50},{"t":"This week","v":75}],"unit":"shirts","hi":1} },
  ideas: [
    { t: "Percent change", d: "Change = new number minus old number. Then divide the change by the OLD number and multiply by 100." },
    { t: "Start from the old number", d: "The starting point matters.", viz: {"kind":"bars","items":[{"t":"50 to 75","v":50},{"t":"75 to 50","v":33}],"unit":"%","hi":0} },
    { t: "Check the headline", d: "'Doubled' means up 100 percent. If the real rise is smaller, the headline is wrong." }
  ],
  play: { type: "calc", q: "Bus riders were 400 a day last year and 500 a day this year. What is the percent increase?",
    given: [ { k: "Last year", v: "400 riders a day" }, { k: "This year", v: "500 riders a day" } ], answer: 25, tol: 0.5, unit: "percent",
    steps: [ "Change = 500 - 400 = 100 riders.", "Divide by the old number: 100 / 400 = 0.25.", "0.25 x 100 = 25 percent." ],
    why: "Always divide the change by the old number: 100 / 400 = 0.25, which is 25 percent." },
  stretch: { type: "estimate", q: "Real twist: rent went from 800 to 1200 a month. A headline says 'Doubled!' Slide to the real percent rise.",
    min: 0, max: 200, step: 5, unit: "percent", start: 100, answer: [50, 50],
    why: "The rise is 400. 400 / 800 = 0.5, so it is 50 percent. 'Doubled' would be 100 percent, so the headline is wrong." },
  rescue: { hint: "Percent change = (new minus old) divided by old, times 100.",
    play: { type: "match", q: "Match each change to its percent change.",
      pairs: [ ["20 to 30", "50 percent up"], ["100 to 110", "10 percent up"], ["80 to 40", "50 percent down"], ["200 to 250", "25 percent up"] ],
      why: "10 / 20 = 50 percent. 10 / 100 = 10 percent. A drop of 40 from 80 is 50 percent. 50 / 200 = 25 percent." } },
  recall: { q: "Percent change divides the change by what?", options: ["The new number","The biggest number","The old number"], answer: 2, why: "You compare the change with where you started." },
  skill: "numbers", pro: "Data journalists check every figure in a story and show the calculation, so readers can see the story is fair."
},
{
  id: "m4", course: "Media Law and Ethics", title: "Right of reply",
  hook: "Your records suggest a shop owner overcharged people. You have not asked him yet. Do you publish tonight?",
  predict: { q: "Before you publish a serious claim about someone, what is fairest?", options: ["Wait for them to complain","Give them a chance to respond","Ask their rivals"], answer: 1,
    reveal: "Giving the person a chance to reply is basic fairness, and it often makes the story more accurate." },
  ideas: [
    { t: "Hear the other side", d: "When a story accuses someone, ask them for their answer first. Say clearly what you are about to publish." },
    { t: "Say what you could not confirm", d: "If they do not reply, report that they were asked. Do not guess why." },
    { t: "Fix mistakes in the open", d: "If you get a fact wrong, publish a clear correction. Quiet edits damage trust." }
  ],
  play: { type: "decide", q: "A fictional case: you are reporting on Mr Salem's shop.",
    steps: [
      { q: "Your records suggest Mr Salem charged more than the price on the shelf. The deadline is 3 hours away. What do you do?",
        options: [ { t: "Call him, explain the claim and give him time to answer", score: 2, fb: "Best. He gets a fair chance, and you may learn something new." },
          { t: "Publish now and add his side later", score: 0, fb: "The damage is done before he can answer. That is unfair." },
          { t: "Skip him, because he would only deny it", score: 1, fb: "You cannot know that. Asking is part of fair reporting." } ] },
      { q: "He says 'no comment.' What do you write?",
        options: [ { t: "Mr Salem was asked to comment and did not reply", score: 2, fb: "Accurate. You report what happened and add nothing more." },
          { t: "He refused to answer because he is guilty", score: 0, fb: "That is a guess, and it could be unfair. Stick to the facts." },
          { t: "Leave out that you asked him", score: 1, fb: "Readers deserve to know you tried to reach him." } ] },
      { q: "After publishing, you find one date in the story was wrong. What do you do?",
        options: [ { t: "Publish a clear correction", score: 2, fb: "Yes. Open corrections build trust." },
          { t: "Quietly change the date", score: 1, fb: "The fix helps, but readers who saw the first version never learn it was wrong." },
          { t: "Leave it, nobody noticed", score: 0, fb: "A wrong fact stays wrong until you fix it." } ] }
    ],
    why: "Fair reporting means asking, stating exactly what happened and correcting openly. That is how readers learn to trust a newsroom." },
  stretch: { type: "spot", q: "Real twist: a student drafted this report. Tap the line that is unfair.",
    lines: [ { t: "Records show 12 customers paid more than the shelf price.", bad: false, fb: "A checked fact. Fine." },
      { t: "Mr Salem was contacted twice and did not reply.", bad: false, fb: "Accurate and fair." },
      { t: "He clearly does not care about his customers.", bad: true, fb: "This is an opinion about his character, not a fact in the story." },
      { t: "The shop has been open for nine years.", bad: false, fb: "Neutral background. Fine." } ],
    why: "News stories report facts. Opinions about someone's character belong nowhere in a fair report." },
  rescue: { hint: "Before you publish an accusation, ask the person named. Where in the newsroom do you do that?",
    play: { type: "scene", q: "In the newsroom, tap what helps you be fair to Mr Salem.",
      spots: [ { label: "Phone with his number", ok: true, fb: "Yes. A call or message gives him the chance to answer." },
        { label: "Coffee machine", ok: false, fb: "Nice break, but it will not make the story fair." },
        { label: "Clock showing deadline", ok: false, fb: "The deadline is real, but fairness comes first." } ],
      why: "Reaching the person named is the first step of a fair story." } },
  recall: { q: "What should you do before publishing a claim about someone?", options: ["Give them a chance to respond","Wait for a complaint","Ask only their rivals"], answer: 0, why: "Hearing their side first is basic fairness." },
  skill: "arguing", pro: "Editors ask 'Did we ask the person named?' before almost every serious story goes live."
}
] };

window.TRY_LEARN["public-relations"] = { v: 1, missions: [
{
  id: "m1", course: "Principles of Communication", title: "Right message, right door",
  hook: "The school fair moved because of rain. Parents, teens and neighbours all need to know. Same news, three doors.",
  predict: { q: "Which message works best for busy parents?", options: ["A long story with every detail","Short, clear, with the new date"], answer: 1,
    reveal: "Busy people want the key fact fast: what changed and when. Extra detail can come later." },
  ideas: [
    { t: "Start with the audience", d: "Ask who needs to hear this.", viz: {"kind":"steps","items":["Who needs it","What they care","Where they look"]} },
    { t: "One key message", d: "Pick one sentence you want everyone to remember. Everything else supports it." },
    { t: "Match the channel", d: "A message can be perfect and still fail if it goes through a door the audience never opens." }
  ],
  play: { type: "match", q: "Match each audience to the best way to reach them.",
    pairs: [ ["Teens who scroll all day", "A short video post"], ["Parents with busy jobs", "A short text or email"], ["Neighbours without internet", "A printed notice on the door"], ["Journalists", "A press release with key facts"] ],
    why: "PR starts with where the audience already is: teens in videos, parents in quick messages, neighbours at the door, journalists in their inbox." },
  stretch: { type: "pick", q: "Real twist: the fair moved to Sunday 10 a.m. Which line is the strongest message for parents?",
    options: [
      { t: "The school fair is now on Sunday at 10 a.m. because of rain", ok: true, fb: "Yes. What, when and why in one line." },
      { t: "We have some exciting news about a possible change to our event schedule", ok: false, fb: "Vague. Parents still do not know what changed." },
      { t: "Due to unforeseen meteorological circumstances, adjustments were necessary", ok: false, fb: "Hard to read. Plain words work better." }
    ], why: "A strong message is clear, short and gives the key facts: what, when and why." },
  rescue: { hint: "Who is the audience, and where do they already look?",
    play: { type: "fill", q: "Complete the first rule of PR.", text: "Start with the ___ and send one clear ___.",
      blanks: [ { answer: "audience", options: ["audience", "logo", "budget"] }, { answer: "message", options: ["message", "joke", "poster"] } ],
      why: "Know who you are talking to, then say one clear thing in the place they will see it." } },
  recall: { q: "What should every PR message start with?", options: ["A big budget","Who the audience is","A long speech"], answer: 1, why: "The audience decides the words, the length and the channel." },
  skill: "people", pro: "PR officers keep a list of audiences and channels for every campaign, from parents to journalists."
},
{
  id: "m2", course: "Writing for PR", title: "The press release test",
  hook: "A journalist gets 200 emails a day. Yours has about three seconds to look like real news. What does it need?",
  viz: {"kind":"steps","items":["Headline","First paragraph","Quote","Contact"]},
  predict: { q: "What do journalists trust most in a press release?", options: ["Big claims","Exclamation marks","Checkable facts"], answer: 2,
    reveal: "Facts they can check are useful. Big claims and shouting look like advertising." },
  ideas: [
    { t: "Headline and first paragraph", d: "The headline says the news. The first paragraph gives who, what, when and where." },
    { t: "A quote adds a human voice", d: "One short quote from a real person explains why it matters. It should sound like someone talking." },
    { t: "End with a contact", d: "Give a name and a way to reach them, so a journalist can ask a follow-up fast." }
  ],
  play: { type: "spot", q: "Tap the line in this fictional press release that a journalist would not trust.",
    lines: [ { t: "Greenview School will hold a book fair on Saturday, 14 March.", bad: false, fb: "A clear, checkable fact." },
      { t: "It will be the greatest book fair in the history of the world.", bad: true, fb: "Nobody can check this. It sounds like a boast, not news." },
      { t: "Entry is free and 30 stalls will take part.", bad: false, fb: "Specific and checkable." },
      { t: "Contact: Nadia Haddad, school office, 555 0100.", bad: false, fb: "A contact is exactly what journalists need." } ],
    why: "Press releases earn trust with facts. Superlatives like 'the greatest ever' cannot be checked, so they make everything else look doubtful." },
  stretch: { type: "order", q: "Real twist: you only have a few seconds. Put the press release in the best order.",
    items: ["Headline that states the news", "First paragraph: who, what, when, where", "A short quote from the organiser", "Contact name and number"],
    why: "News first, then the human voice, then the contact. If the journalist stops reading early, they still have the story." },
  rescue: { hint: "Which words in a press release can a reader check?",
    play: { type: "pick", q: "Which sentence can a journalist check?",
      options: [ { t: "The fair has 30 stalls", ok: true, fb: "Yes. You can count the stalls." }, { t: "It is the best day ever", ok: false, fb: "That is an opinion." }, { t: "Everyone loves our school", ok: false, fb: "Nobody can prove that." } ],
      why: "Numbers, names and dates can be checked. Big feelings cannot." } },
  recall: { q: "What belongs at the end of a press release?", options: ["A joke","A second headline","A contact name and number"], answer: 2, why: "Journalists need someone to call for more detail." },
  skill: "words", pro: "In-house PR teams write releases for launches, events and announcements and send them to newsrooms every week."
},
{
  id: "m3", course: "Social Media and Analytics", title: "Measure the buzz",
  hook: "Your post got 60 reactions. Your friend's got 45. Who won? Not so fast: look at how many people follow each of you.",
  viz: {"kind":"bars","items":[{"t":"Your post","v":60},{"t":"Friend's","v":45}],"unit":"reactions"},
  predict: { q: "Post A: 60 reactions from 1,500 followers. Post B: 45 from 500 followers. Which did better, relatively?", options: ["Post A","Post B"], answer: 1,
    reveal: "Post B's followers reacted more.", viz: {"kind":"bars","items":[{"t":"Post A","v":4},{"t":"Post B","v":9}],"unit":"%","hi":1} },
  ideas: [
    { t: "Reach and engagement are different", d: "Reach is how many people saw it. Engagement is what they did: like, comment, share or click." },
    { t: "Engagement rate", d: "It lets you compare big and small accounts fairly.", viz: {"kind":"steps","items":["Interactions","Divide followers","Times 100"]} },
    { t: "Numbers guide the next post", d: "Check which posts get the most reaction, then make more like them." }
  ],
  play: { type: "calc", q: "A post got 30 likes, 12 comments and 18 shares. The page has 1,500 followers. What is the engagement rate?",
    given: [ { k: "Likes", v: "30" }, { k: "Comments", v: "12" }, { k: "Shares", v: "18" }, { k: "Followers", v: "1,500" } ], answer: 4, tol: 0.1, unit: "percent",
    steps: [ "Add the interactions: 30 + 12 + 18 = 60.", "Divide by followers: 60 / 1,500 = 0.04.", "0.04 x 100 = 4 percent." ],
    why: "60 interactions out of 1,500 followers is 0.04, which is 4 percent." },
  stretch: { type: "estimate", q: "Real twist: a small page with 500 followers gets 45 interactions on one post. Slide to its engagement rate.",
    min: 0, max: 20, step: 1, unit: "percent", start: 3, answer: [9, 9],
    why: "45 / 500 = 0.09, so the rate is 9 percent. That is more than double the larger page's 4 percent, even with fewer likes in total." },
  rescue: { hint: "Reach is people who saw it. Engagement is what people did.",
    play: { type: "sort", q: "Sort each number: reach or engagement?", bins: ["Reach", "Engagement"],
      cards: [ { t: "People who saw the post", bin: 0 }, { t: "Likes", bin: 1 }, { t: "Replies", bin: 1 }, { t: "Accounts that saw it at least once", bin: 0 }, { t: "Shares", bin: 1 }, { t: "People reached in one city", bin: 0 } ],
      why: "Reach counts who saw the post. Likes, replies and shares are actions people took, which is engagement." } },
  recall: { q: "How do you work out an engagement rate?", options: ["Interactions divided by followers","Followers divided by likes","Likes added to followers"], answer: 0, why: "Interactions / followers x 100 gives a fair rate to compare accounts." },
  skill: "numbers", pro: "Social media managers read engagement reports every week and change what they post based on the numbers."
},
{
  id: "m4", course: "Public Relations Ethics", title: "Honest in a crisis",
  hook: "A fictional gym's lift got stuck with people inside. Reporters are calling. Do you say everything is fine?",
  predict: { q: "What is the best first rule in a crisis?", options: ["Say nothing until it blows over","Say what you know, honestly"], answer: 1,
    reveal: "Silence leaves room for rumours. Honest, simple facts keep trust, even when the news is bad." },
  ideas: [
    { t: "Be fast, be true", d: "Say what you know now, and promise to update. A short honest statement beats a long perfect one that comes too late." },
    { t: "Never hide a risk", d: "If people could be in danger, tell them first. Safety comes before the reputation of the organisation." },
    { t: "Do not guess", d: "If you do not know the cause yet, say so. Wrong guesses have to be corrected later and cost trust." }
  ],
  play: { type: "decide", q: "A fictional case: the lift at Bluewave Gym stopped between floors for 20 minutes. Nobody was hurt.",
    steps: [
      { q: "A reporter calls an hour later. What do you say?",
        options: [ { t: "A lift stopped for about 20 minutes, everyone is safe, and we are checking why", score: 2, fb: "Best. Clear, true and shows you are acting." },
          { t: "Nothing happened here", score: 0, fb: "False. Many people saw it, so you lose trust at once." },
          { t: "No comment", score: 1, fb: "It avoids lies, but leaves the story to rumours." } ] },
      { q: "Staff suspect an old part, but the engineer has not confirmed it. What do you say about the cause?",
        options: [ { t: "We do not know the cause yet. An engineer is checking and we will update you", score: 2, fb: "Honest. You do not guess, and you promise an update." },
          { t: "It was a part that had not been serviced", score: 0, fb: "That is a guess. If it is wrong you must take it back." },
          { t: "It was an unavoidable freak accident", score: 1, fb: "You do not know that either. It sounds like an excuse." } ] }
    ],
    why: "In a crisis, PR officers share facts quickly, avoid guesses and promise updates. Honesty protects trust long after the story ends." },
  stretch: { type: "multi", q: "Real twist: write the update. Which statements help keep trust? Pick all that fit.",
    options: [ { t: "The lift is closed until it passes a safety check", ok: true }, { t: "We will update this page at 5 p.m.", ok: true }, { t: "Nothing like this has ever happened anywhere", ok: false },
      { t: "Anyone affected can contact our team at the front desk", ok: true }, { t: "We are sure it was somebody else's fault", ok: false } ],
    why: "Specific actions, a promised update and a way to get help build trust. Sweeping claims and blaming others do the opposite." },
  rescue: { hint: "You are the person answering the phone. Which things in the room help you give an honest answer?",
    play: { type: "scene", q: "In the PR office, tap the thing that helps you answer honestly.",
      spots: [ { label: "Notes of confirmed facts", ok: true, fb: "Yes. Only say what has been confirmed." },
        { label: "Draft saying 'all fine'", ok: false, fb: "That hides the problem and could be false." },
        { label: "A list of rumours", ok: false, fb: "Rumours are not facts. Do not repeat them." } ],
      why: "A PR officer works from confirmed facts, not from hopes or rumours." } },
  recall: { q: "What should you do if you do not know the cause yet?", options: ["Guess the most likely cause","Say you do not know yet and will update","Blame someone else"], answer: 1, why: "Honest uncertainty with a promise to update is better than a wrong guess." },
  skill: "arguing", pro: "Crisis communicators prepare honest statements ahead of time and update them as soon as new facts are confirmed."
}
] };

window.TRY_LEARN["film-production"] = { v: 1, missions: [
{
  id: "m1", course: "Film Language", title: "Shots that talk",
  hook: "A character opens a letter. The camera moves in until we see only her eyes. We know something before she says a word.",
  predict: { q: "Which shot best shows how a character feels?", options: ["A wide shot of the whole street","A close-up of her face"], answer: 1,
    reveal: "A close-up fills the screen with her face, so we read her feelings. A wide shot shows where she is, not how she feels." },
  ideas: [
    { t: "Shot size is a tool", d: "Wide shows the place. Close-ups show feelings. Extreme close-ups show one detail.", viz: {"kind":"steps","items":["Wide","Medium","Close-up","Extreme close-up"]} },
    { t: "Closer means more feeling", d: "The more of the screen a face fills, the closer the audience feels to the character." },
    { t: "Change the size to change the story", d: "Directors switch between wide, medium and close shots to guide where you look." }
  ],
  play: { type: "match", q: "Match each shot to what it does best.",
    pairs: [ ["Wide shot", "Shows where the scene is"], ["Medium shot", "Shows a person from the waist up"], ["Close-up", "Shows the feeling on a face"], ["Extreme close-up", "Shows one small detail, like an eye"] ],
    why: "Each size has a job. Wide shows the place, medium shows people, close-up shows feeling and extreme close-up shows a detail." },
  stretch: { type: "pick", q: "Real twist: a character hears very bad news. Which shot do you use at that moment?",
    options: [
      { t: "A close-up of her face as the news lands", ok: true, fb: "Yes. The audience feels the shock with her." },
      { t: "A wide shot of the empty room", ok: false, fb: "It could work for loneliness later, but it hides her reaction now." },
      { t: "A medium shot of her back", ok: false, fb: "We cannot see her face, so we miss the emotion." }
    ], why: "At key emotional moments directors move close, because faces carry feeling." },
  rescue: { hint: "Which shot fills the screen with a face?",
    play: { type: "fill", q: "Complete the shot rule.", text: "A ___ shows where the scene is. A ___ shows a feeling.",
      blanks: [ { answer: "wide shot", options: ["wide shot", "close-up", "title card"] }, { answer: "close-up", options: ["close-up", "wide shot", "credit"] } ],
      why: "Wide shots set the place. Close-ups show feeling." } },
  recall: { q: "Which shot shows a character's feelings best?", options: ["Wide shot","Extreme wide shot","Close-up"], answer: 2, why: "Close-ups fill the screen with the face." },
  skill: "noticing", pro: "Directors and camera operators plan shot sizes for every scene on a shot list before filming starts."
},
{
  id: "m2", course: "Scriptwriting", title: "One page, one minute",
  hook: "You have 5 minutes of film to make. How many script pages is that? Pros use a handy rule.",
  predict: { q: "Roughly how long is one page of a film script on screen?", options: ["About ten minutes","About one minute","About ten seconds"], answer: 1,
    reveal: "In standard script format, one page is about one minute of screen time. It is a rule of thumb, not exact.", viz: {"kind":"bars","items":[{"t":"1 page","v":1},{"t":"5 pages","v":5}],"unit":"min","hi":1} },
  ideas: [
    { t: "A script has a standard shape", d: "The layout is always the same, so one page takes about a minute.", viz: {"kind":"steps","items":["Scene heading","Action","Dialogue"]} },
    { t: "Write what we can see and hear", d: "Scripts only describe things the camera or microphone can catch. Thoughts have to be shown in action." },
    { t: "Use the rule to plan", d: "Pages tell you how long the film will be and how many days you may need to shoot." }
  ],
  play: { type: "estimate", q: "A fictional short film script is 12 pages long. About how many minutes will the film run?",
    min: 0, max: 40, step: 1, unit: "minutes", start: 5, answer: [11, 13],
    why: "One page is about one minute, so 12 pages is about 12 minutes." },
  stretch: { type: "calc", q: "Real twist: the festival wants a 15-minute short. You have written 9 pages. How many more pages do you need?",
    given: [ { k: "Film length wanted", v: "15 minutes" }, { k: "Pages written", v: "9" }, { k: "Rule", v: "1 page = 1 minute" } ], answer: 6, tol: 0, unit: "pages",
    steps: [ "15 minutes needs about 15 pages.", "Pages left to write: 15 - 9.", "15 - 9 = 6 pages." ],
    why: "At one page a minute you need 15 pages. You have 9, so 6 more." },
  rescue: { hint: "The rule: one page is about one minute.",
    play: { type: "pick", q: "About how long is a 3-page script scene on screen?",
      options: [ { t: "About 3 minutes", ok: true, fb: "Yes. One page is about one minute." }, { t: "About 30 seconds", ok: false, fb: "That would be a very short page." }, { t: "About 30 minutes", ok: false, fb: "That is ten times too long." } ],
      why: "3 pages times 1 minute a page gives about 3 minutes." } },
  recall: { q: "In standard script format, one page lasts about:", options: ["One minute","One second","One hour"], answer: 0, why: "The rule of thumb is a page a minute." },
  skill: "planning", pro: "Producers count pages in a script to estimate the film length and the number of shooting days."
},
{
  id: "m3", course: "Film Editing", title: "Cut on the move",
  hook: "A character reaches for a door handle. Cut. Now the door is already open. Why does your eye not notice the jump?",
  viz: {"kind":"steps","items":["Reach for handle","Cut","Door open"]},
  predict: { q: "Where is the best place to cut between two shots of the same action?", options: ["When everyone stands still","In the middle of the movement"], answer: 1,
    reveal: "Cutting during a movement hides the cut, because your eye follows the action." },
  ideas: [
    { t: "Cut on action", d: "Change shots while something moves, like a hand reaching. The movement carries the viewer across the cut." },
    { t: "Continuity", d: "Props, clothes and positions must match from shot to shot, or viewers feel something is off." },
    { t: "Shot length sets the pace", d: "Short shots feel fast and tense. Long shots feel calm or slow." }
  ],
  play: { type: "spot", q: "Two shots of the same moment at a fictional cafe. Tap the continuity mistake.",
    lines: [ { t: "Shot 1: Lina holds a full glass in her right hand.", bad: false, fb: "This is the starting point for the scene." },
      { t: "Shot 2 (same moment): the glass is half empty.", bad: true, fb: "The drink changed between shots of the same moment." },
      { t: "Shot 3: she is wearing the same blue scarf.", bad: false, fb: "Matches shot 1. Good." },
      { t: "Shot 4: she sets the glass down on the same table.", bad: false, fb: "Consistent with the earlier shots." } ],
    why: "Editors spot things that change between shots. Viewers notice, even if they cannot say why." },
  stretch: { type: "scene", q: "Real twist: in the editing room, tap the best place to cut so the door-opening feels smooth.",
    spots: [ { label: "As the hand turns the handle", ok: true, fb: "Yes. Cutting on the movement hides the join." },
      { label: "After 5 seconds of stillness", ok: false, fb: "A pause before the cut makes it noticeable and slow." },
      { label: "Before she touches the door", ok: false, fb: "You lose the action that connects the shots." } ],
    why: "A cut on action lets the motion carry the viewer's eye across the change." },
  rescue: { hint: "Which spot keeps something moving across the cut?",
    play: { type: "pick", q: "Which shot length feels the most tense in a chase?",
      options: [ { t: "Very short shots, cut quickly", ok: true, fb: "Yes. Fast cuts raise the energy." }, { t: "One long calm shot", ok: false, fb: "That feels slow and steady." }, { t: "A still photo for 10 seconds", ok: false, fb: "That stops the chase." } ],
      why: "Short shots and quick cuts speed up the feel of a scene." } },
  recall: { q: "Where is a good place to cut between two shots of one action?", options: ["After a long pause","During the movement","At the start of the credits"], answer: 1, why: "The motion hides the cut." },
  skill: "making", pro: "Film editors cut hundreds of shots into one story and check continuity again and again."
},
{
  id: "m4", course: "Production Management", title: "Safe sets, strong films",
  hook: "The sun is going down, the director wants one more take and a crew member says the ladder feels loose. What do you do?",
  predict: { q: "Who can stop filming if something looks unsafe?", options: ["Only the director","Anyone on the crew"], answer: 1,
    reveal: "On a good set, anyone can say stop. Safety beats the schedule." },
  ideas: [
    { t: "Safety is a plan, not luck", d: "Crews check these, then write down who does what.", viz: {"kind":"steps","items":["Place","Equipment","Risks","Write roles"]} },
    { t: "Stop is always allowed", d: "Anyone can say 'stop' when they see danger. Nobody gets in trouble for it." },
    { t: "Trade time for safety", d: "A delayed shot can be filmed tomorrow. An injury cannot be undone." }
  ],
  play: { type: "sort", q: "Sort each situation on a fictional set: fine to go ahead, or stop and fix first?", bins: ["Fine", "Stop and fix"],
    cards: [ { t: "Everyone knows where the exits are", bin: 0 }, { t: "Loose cables run across the walkway", bin: 1 }, { t: "Cast and crew get water breaks in the heat", bin: 0 },
      { t: "A ladder wobbles and nobody has checked it", bin: 1 }, { t: "A first aid kit sits near the set", bin: 0 }, { t: "A stunt is planned with no safety plan", bin: 1 } ],
    why: "Good sets prepare exits, water and first aid. Loose cables, wobbly ladders and stunts with no plan have to be fixed first." },
  stretch: { type: "decide", q: "Real twist: it is dusk, the shot is almost done and a crew member says the ladder feels unsafe.",
    steps: [
      { q: "The director says 'one more take, we are losing the light.' What do you do?",
        options: [ { t: "Pause, check the ladder and film once it is safe", score: 2, fb: "Best. A short check protects people and the shot can still be done." },
          { t: "Carry on and hope the ladder holds", score: 0, fb: "Hoping is not a safety plan. Someone could fall." },
          { t: "Ask the crew member to just be careful", score: 1, fb: "It puts the risk on one person instead of fixing the cause." } ] },
      { q: "The light is gone. The shot is not finished. What next?",
        options: [ { t: "Reschedule the shot for tomorrow and tell the cast and crew", score: 2, fb: "The film can wait a day. Telling everyone keeps plans clear." },
          { t: "Film it dark and fix it later on a computer", score: 1, fb: "Poor footage costs more time later, and it may not be fixable." } ] }
    ],
    why: "Production managers protect people first and rearrange the schedule second. A good film is made by a crew that all goes home safe." },
  rescue: { hint: "Which thing in the room is a safety problem that must be fixed first?",
    play: { type: "scene", q: "In the 3D set, tap the thing that needs fixing before filming.",
      spots: [ { label: "Cables across the walkway", ok: true, fb: "Yes. Someone could trip. Tape them down or reroute them." },
        { label: "Water bottle on the table", ok: false, fb: "Fine. Water is good for a long shoot." },
        { label: "Clapperboard on a stand", ok: false, fb: "Normal equipment. No problem here." } ],
      why: "Trip hazards are easy to fix and cause real injuries, so they get dealt with first." } },
  recall: { q: "Who can say stop if something looks unsafe?", options: ["Only the director","Only the producer","Anyone on the crew"], answer: 2, why: "Safety belongs to everyone on the set." },
  skill: "planning", pro: "Production managers and safety officers write the risk plan for every shoot, and update it on the day."
}
] };

window.TRY_LEARN["animation"] = { v: 1, missions: [
{
  id: "m1", course: "Animation Principles", title: "Squash and stretch",
  hook: "A bouncy ball and a bowling ball both hit the floor. Both can look real. What does the animator change?",
  predict: { q: "What makes an animated ball look soft and bouncy?", options: ["It stays a perfect circle","It squashes when it lands"], answer: 1,
    reveal: "A squashing shape shows it is made of something soft. A rigid circle looks like a hard marble." },
  ideas: [
    { t: "Squash and stretch", d: "Shapes squash when they hit something and stretch when they speed up. It shows weight and bounce." },
    { t: "Keep the volume", d: "A ball that squashes wider should get shorter, so it still looks like the same amount of stuff." },
    { t: "Anticipation and follow-through", d: "Dip before a jump. Hair and clothes keep moving after a stop.", viz: {"kind":"steps","items":["Dip down","Jump","Stop","Hair moves"]} }
  ],
  play: { type: "pick", q: "A soft rubber ball hits the ground. Which drawing at the moment of impact looks right?",
    options: [
      { t: "Flattened wider and a bit shorter", ok: true, fb: "Yes. Squashing on impact shows softness and keeps the volume." },
      { t: "A perfect circle, unchanged", ok: false, fb: "That is how a hard marble would look." },
      { t: "Stretched tall and thin", ok: false, fb: "Stretch belongs just before and after impact, when the ball is moving fast." }
    ], why: "At impact a soft ball squashes. In the air, moving fast, it stretches a little along its path." },
  stretch: { type: "match", q: "Real twist: match each principle to what it does.",
    pairs: [ ["Squash and stretch", "Shows weight and softness"], ["Anticipation", "A small move before the big move"], ["Follow-through", "Parts keep moving after the body stops"], ["Keep the volume", "A wider squash needs a shorter shape"] ],
    why: "Each principle gives movement a feeling: weight, a warning, a natural stop and a shape that stays believable." },
  rescue: { hint: "Soft things squash on impact. Which word fits?",
    play: { type: "fill", q: "Complete the rule.", text: "A soft ball ___ when it lands and ___ when it speeds up.",
      blanks: [ { answer: "squashes", options: ["squashes", "freezes", "shrinks away"] }, { answer: "stretches", options: ["stretches", "melts", "spins"] } ],
      why: "Squash on impact and stretch at speed make a soft object feel alive." } },
  recall: { q: "What does squash show in an animation?", options: ["Softness and weight","That the film is finished","The colour of the ball"], answer: 0, why: "A squashed shape tells us the object is soft and heavy." },
  skill: "noticing", pro: "Animators at studios use these principles on every character, from a bouncing ball to a walking hero."
},
{
  id: "m2", course: "2D Animation", title: "Frames and seconds",
  hook: "A film plays 24 pictures every second. Your 3-second jump needs how many drawings? The answer shocks beginners.",
  predict: { q: "At 24 frames a second, how many frames are in one second of film?", options: ["24","12","60"], answer: 0,
    reveal: "24 frames per second means 24 pictures flash by each second." },
  ideas: [
    { t: "Frames per second", d: "Animation is a flipbook. At 24 frames per second (fps), one second of film is 24 pictures." },
    { t: "Frames = fps x seconds", d: "3 x 24 = 72 frames for a 3-second shot.", viz: {"kind":"bars","items":[{"t":"One second","v":24},{"t":"3 seconds","v":72}],"unit":"frames","hi":1} },
    { t: "Animating on twos", d: "Show each picture for 2 frames. It still looks smooth.", viz: {"kind":"bars","items":[{"t":"Every frame","v":24},{"t":"On twos","v":12}],"unit":"drawings","hi":1} }
  ],
  play: { type: "calc", q: "A character's jump lasts 3 seconds at 24 frames per second. How many frames is that?",
    given: [ { k: "Length", v: "3 seconds" }, { k: "Speed", v: "24 frames per second" } ], answer: 72, tol: 0, unit: "frames",
    steps: [ "Frames = frames per second x seconds.", "24 x 3 = 72.", "The jump has 72 frames." ],
    why: "24 frames a second for 3 seconds is 24 x 3 = 72 frames." },
  stretch: { type: "estimate", q: "Real twist: you animate on twos (each drawing is shown for 2 frames). How many drawings do the 72 frames need?",
    min: 0, max: 100, step: 1, unit: "drawings", start: 72, answer: [36, 36],
    why: "Each drawing covers 2 frames, so 72 / 2 = 36 drawings. That is half the work." },
  rescue: { hint: "Multiply frames per second by the number of seconds.",
    play: { type: "pick", q: "How many frames are in 2 seconds at 24 frames per second?",
      options: [ { t: "48", ok: true, fb: "Yes. 24 x 2 = 48." }, { t: "26", ok: false, fb: "That adds 24 + 2. You need to multiply." }, { t: "12", ok: false, fb: "That divides 24 by 2." } ],
      why: "Frames = fps x seconds, so 24 x 2 = 48." } },
  recall: { q: "How many frames are in 3 seconds at 24 fps?", options: ["27","72","8"], answer: 1, why: "24 x 3 = 72." },
  skill: "numbers", pro: "Animators and producers count frames to plan how many drawings a shot needs and how long it takes."
},
{
  id: "m3", course: "Storyboarding", title: "Draw it before you animate it",
  hook: "Animating one second can take days. A storyboard lets you test the story in an afternoon.",
  predict: { q: "Why do animators draw a storyboard first?", options: ["Because it is required by law","To fix story problems before the expensive work"], answer: 1,
    reveal: "Boards are cheap and quick. Mistakes found there cost minutes, not weeks.", viz: {"kind":"steps","items":["Draw board","Fix story","Animate"]} },
  ideas: [
    { t: "A board is a comic of your film", d: "Each panel is one shot, drawn simply, in the order it will be seen." },
    { t: "Notes carry the details", d: "Under each panel write the action, the camera and how long it lasts." },
    { t: "Change it while it is cheap", d: "Moving a panel is easy. Redrawing finished animation is not." }
  ],
  play: { type: "order", q: "Put these storyboard panels for a fictional cat story in the best order.",
    items: ["Wide shot: the cat sits in the kitchen", "Close-up: the cat spots a fish on the top shelf", "The cat crouches, then leaps", "The cat lands with the fish and looks surprised"],
    why: "Set the place, show the want, show the action, then show the result. The audience always knows what is going on." },
  stretch: { type: "multi", q: "Real twist: you are drawing a panel for the leap. Which notes belong under it? Pick all that fit.",
    options: [ { t: "What the cat does: crouch, then jump", ok: true }, { t: "Camera: side view, still", ok: true }, { t: "How long it lasts: about 2 seconds", ok: true },
      { t: "The final colour scheme of the film", ok: false }, { t: "The whole script copied out", ok: false } ],
    why: "A panel note covers the action, the camera and the timing. Colour and the full script live in other documents." },
  rescue: { hint: "A storyboard shows each shot in order, like a comic.",
    play: { type: "pick", q: "Which job does a storyboard do best?",
      options: [ { t: "Test the story and shots cheaply", ok: true, fb: "Yes. Fixing it on paper costs very little." }, { t: "Replace the final animation", ok: false, fb: "It is a plan, not the finished film." }, { t: "Pick the music", ok: false, fb: "Music is a separate job." } ],
      why: "Storyboards let you test the story before the expensive work." } },
  recall: { q: "What do notes under a storyboard panel say?", options: ["Only the title","Nothing","Action, camera and timing"], answer: 2, why: "Notes tell the team what happens in the shot and how long it lasts." },
  skill: "planning", pro: "Storyboard artists at studios draw hundreds of panels and rework them with the director before animators start."
},
{
  id: "m4", course: "Professional Practice", title: "Whose drawing is it?",
  hook: "Your friend loves a famous cartoon character. You drew it into your short film. Is that okay?",
  predict: { q: "Can you put someone else's character into your film just because you can draw it?", options: ["Yes, if you draw it yourself","Not without permission"], answer: 1,
    reveal: "Drawing it yourself does not make the character yours. The creator owns the idea and usually must say yes." },
  ideas: [
    { t: "Ideas have owners", d: "Characters, songs and designs belong to the people or companies who made them. Using them usually needs a yes." },
    { t: "Credit is a habit", d: "Name everyone who helped. Credits are how artists build a reputation." },
    { t: "Make your own", d: "Original work is stronger. You can learn from others, but make your own version." }
  ],
  play: { type: "decide", q: "A fictional case: Kareem is making a short film with two friends.",
    steps: [
      { q: "He wants a famous cartoon character to appear in the film. What is the best move?",
        options: [ { t: "Create his own character inspired by what he likes", score: 2, fb: "Best. He keeps learning, and the character is his own." },
          { t: "Copy the character exactly and hope nobody notices", score: 0, fb: "Copying someone's creation without permission is unfair to the creator." },
          { t: "Ask the owner for permission before using it", score: 1, fb: "Honest, but permission might be slow or refused. Making his own is easier." } ] },
      { q: "His friend Hana drew the background. How does he handle credit?",
        options: [ { t: "Put her name in the credits and tell her", score: 2, fb: "Yes. She did the work and gets named." },
          { t: "Leave her name out to keep the credits short", score: 0, fb: "That is unfair to her and loses trust in the team." } ] }
    ],
    why: "Creators earn trust by crediting people and using what they have the right to use. It also pushes them to make something original." },
  stretch: { type: "spot", q: "Real twist: read this team agreement for a fictional film. Tap the unfair line.",
    lines: [ { t: "Everyone who works on the film is named in the credits.", bad: false, fb: "Fair and normal." },
      { t: "Hana's background drawing can be used by Kareem alone, without asking her.", bad: true, fb: "It is her work. She should agree before it is used elsewhere." },
      { t: "We all agree on the title before sharing.", bad: false, fb: "Good teamwork." },
      { t: "Music we did not make will be checked before use.", bad: false, fb: "Careful and fair." } ],
    why: "A fair team agreement respects who made what. Nobody's work should be used in a new way without their say." },
  rescue: { hint: "Things you made yourself, or that a friend gave you a clear yes for, are fine. Famous things need permission.",
    play: { type: "sort", q: "Sort each item: fine to use, or ask permission first?", bins: ["Fine to use", "Get permission"],
      cards: [ { t: "A drawing you made yourself", bin: 0 }, { t: "A famous film character", bin: 1 }, { t: "A sound you recorded yourself", bin: 0 },
        { t: "A pop song from the radio", bin: 1 }, { t: "A friend's drawing, with their yes", bin: 0 }, { t: "A classmate's design you copied without asking", bin: 1 } ],
      why: "Your own work and work you have a clear yes for are fine. Famous characters, songs and uncredited copies need permission." } },
  recall: { q: "When can you use someone else's character in your film?", options: ["When you have permission","Whenever you can draw it","Never, even a hello"], answer: 0, why: "Creators need to say yes before their work is used in your film." },
  skill: "arguing", pro: "Studio animators sign agreements about who owns what, and credit lists in films are checked carefully."
}
] };

window.TRY_LEARN["photography"] = { v: 1, missions: [
{
  id: "m1", course: "Camera Basics", title: "Three dials of light",
  hook: "Same scene, three photos: one too dark, one blurry, one grainy. All came from the same three controls.",
  predict: { q: "To make a photo brighter, you can let in more light. Which control does that?", options: ["Using a smaller lens cap","A wider opening called aperture"], answer: 1,
    reveal: "Aperture is the size of the opening in the lens. A wider opening lets in more light." },
  ideas: [
    { t: "Aperture", d: "The opening in the lens. Wider lets in more light and blurs the background more." },
    { t: "Shutter speed", d: "How long the sensor sees light. A fast shutter freezes motion. A slow one lets in more light but can blur movement." },
    { t: "ISO", d: "How sensitive the sensor is. A higher ISO brightens the photo but adds grain." }
  ],
  play: { type: "match", q: "Match each camera change to its effect.",
    pairs: [ ["Wider aperture", "More light, blurrier background"], ["Faster shutter", "Freezes motion, less light"], ["Higher ISO", "Brighter, but more grain"], ["Slower shutter", "More light, motion can blur"] ],
    why: "Each control trades one thing for another. Photographers choose the trade that suits the shot." },
  stretch: { type: "pick", q: "Real twist: a dim room and a child running. You need a fast shutter to freeze her. What helps the photo stay bright?",
    options: [
      { t: "Raise the ISO", ok: true, fb: "Yes. The photo gets brighter, though you accept some grain." },
      { t: "Slow the shutter down", ok: false, fb: "That would blur the running child." },
      { t: "Make the aperture smaller", ok: false, fb: "A smaller opening lets in less light, so the photo is even darker." }
    ], why: "With a fast shutter and a dim room, you open the aperture wider or raise the ISO to get enough light." },
  rescue: { hint: "Which control makes the sensor more sensitive?",
    play: { type: "fill", q: "Complete the rule.", text: "A wider ___ lets in more light, and a higher ___ makes the photo brighter but grainier.",
      blanks: [ { answer: "aperture", options: ["aperture", "zoom", "flash"] }, { answer: "ISO", options: ["ISO", "shutter", "focus"] } ],
      why: "Aperture controls the opening. ISO controls sensitivity, and brightness from ISO costs grain." } },
  recall: { q: "Which control freezes motion?", options: ["A high ISO","A fast shutter","A wide aperture"], answer: 1, why: "A fast shutter keeps the sensor open for a very short time." },
  skill: "making", pro: "Sports and wildlife photographers change shutter, aperture and ISO constantly as the light changes."
},
{
  id: "m2", course: "Composition", title: "Frame it",
  hook: "Two photos of the same runner. One feels dull. The other feels alive. The difference is where she stands in the frame.",
  predict: { q: "Where does a subject often look best in a photo?", options: ["Always exactly in the centre","Off to one side, near a third line"], answer: 1,
    reveal: "Placing a subject off-centre usually gives a more natural, lively picture." },
  ideas: [
    { t: "The rule of thirds", d: "Imagine two lines across and two lines down, splitting the photo into 9 parts. Put the subject near a line or crossing." },
    { t: "Space to move into", d: "Leave more room in front of a moving or looking person. It feels like they have somewhere to go." },
    { t: "Rules are tools", d: "Break the rules when you have a reason. Centre can work for calm, symmetrical scenes." }
  ],
  play: { type: "scene", q: "In the studio, tap the best place to put the runner on the photo grid so she has room to run.",
    spots: [ { label: "Left third, facing right", ok: true, fb: "Yes. She sits near a line and has space in front of her." },
      { label: "Dead centre", ok: false, fb: "Not wrong, but it feels static for a runner." },
      { label: "Far edge, nearly cut off", ok: false, fb: "She has no room, and part of her could be cropped." } ],
    why: "Off-centre on a third line plus room in front of her gives a photo that feels like movement." },
  stretch: { type: "multi", q: "Real twist: your photo of a friend is flat. Which fixes can help? Pick all that fit.",
    options: [ { t: "Move so your friend is near a third line", ok: true }, { t: "Crouch down for a different angle", ok: true }, { t: "Use the same height for every photo", ok: false },
      { t: "Remove a distracting bin from the background", ok: true }, { t: "Always put them dead centre", ok: false } ],
    why: "Thirds, a new angle and a clean background all improve a picture. Using one height and always centring makes photos repetitive." },
  rescue: { hint: "The grid has 9 boxes. Where do the lines cross?",
    play: { type: "pick", q: "What does the rule of thirds suggest?",
      options: [ { t: "Place the subject near a line or crossing", ok: true, fb: "Yes. That is the idea." }, { t: "Always put the subject in the centre", ok: false, fb: "That is the opposite." }, { t: "Cut off the top of heads", ok: false, fb: "Not part of the rule." } ],
      why: "Thirds help you place subjects in a balanced, natural way." } },
  recall: { q: "In the rule of thirds, where does the subject go?", options: ["Dead centre only","In a corner, cropped","Near a grid line or crossing"], answer: 2, why: "A third line gives balance and energy." },
  skill: "noticing", pro: "Photojournalists and portrait photographers compose a frame in a second, deciding where each person sits."
},
{
  id: "m3", course: "Exposure and Light", title: "Count the stops",
  hook: "Photographers talk about 'stops' of light. One stop doubles or halves the light. What does a faster shutter cost?",
  predict: { q: "If the shutter stays open half as long, how much light reaches the sensor?", options: ["Double","Half","The same"], answer: 1,
    reveal: "Half the time means half the light. That is exactly one stop less." },
  ideas: [
    { t: "A stop is a doubling", d: "One stop more means twice the light. One stop less means half the light." },
    { t: "Count the doublings", d: "Each time is half the last. From 1/60 to 1/240 is two stops.", viz: {"kind":"steps","items":["1/60","1/120","1/240"]} },
    { t: "Trade stops", d: "If you lose a stop in the shutter, you can win it back with a wider aperture or a higher ISO." }
  ],
  play: { type: "calc", q: "You change the shutter from 1/60 to 1/240 second. How many stops of light did you lose?",
    given: [ { k: "Old shutter", v: "1/60 s" }, { k: "New shutter", v: "1/240 s" } ], answer: 2, tol: 0, unit: "stops",
    steps: [ "1/60 to 1/120 is half the time: one stop.", "1/120 to 1/240 is half again: another stop.", "Two halvings means 2 stops." ],
    why: "Each halving of the time is one stop. 60 to 120 to 240 is two doublings, so 2 stops." },
  stretch: { type: "sort", q: "Real twist: sort each change by what it does to the brightness of the photo.", bins: ["Brighter photo", "Darker photo"],
    cards: [ { t: "Wider aperture", bin: 0 }, { t: "Faster shutter", bin: 1 }, { t: "Higher ISO", bin: 0 }, { t: "Smaller aperture", bin: 1 }, { t: "Slower shutter", bin: 0 }, { t: "Lower ISO", bin: 1 } ],
    why: "Wider aperture, higher ISO and slower shutter all brighten the photo. The opposite changes darken it." },
  rescue: { hint: "Each stop is a doubling or halving of the light.",
    play: { type: "pick", q: "The shutter goes from 1/100 to 1/200 second. What happens to the light?",
      options: [ { t: "It is halved", ok: true, fb: "Yes. The shutter is open for half as long." }, { t: "It doubles", ok: false, fb: "A faster shutter lets in less light." }, { t: "It stays the same", ok: false, fb: "Changing the shutter changes the light." } ],
      why: "Half the time means half the light: one stop less." } },
  recall: { q: "What does one stop of light mean?", options: ["Doubling or halving","Adding a little","A photo being finished"], answer: 0, why: "One stop is double or half the light." },
  skill: "numbers", pro: "Photographers in changing light count stops in their head to keep every shot well exposed."
},
{
  id: "m4", course: "Professional Practice", title: "Ask before you share",
  hook: "You took a great photo at the school fair. A classmate is in the front, laughing. Post it or not?",
  predict: { q: "A classmate in your photo asks you not to share it. What do you do?", options: ["Share it anyway, it is a good photo","Respect it and do not share"], answer: 1,
    reveal: "People should have a say in how their picture is shared. A great photo is not worth hurting someone's trust." },
  ideas: [
    { t: "Ask first", d: "Before sharing a photo of a person, ask. Younger people may also need a parent's okay." },
    { t: "Delete if asked", d: "If someone asks you to remove a photo of them, do it. It costs you little and means a lot to them." },
    { t: "Check the background", d: "A photo can show private information like house numbers, school badges or documents." }
  ],
  play: { type: "decide", q: "A fictional case: you photographed a school fair.",
    steps: [
      { q: "A friend, Sami, is clearly visible and laughing. Do you post it?",
        options: [ { t: "Ask Sami first, and post only if he says yes", score: 2, fb: "Best. He gets a say, and trust grows." },
          { t: "Post it, he was in public so it is fine", score: 0, fb: "Being in public does not mean he is happy to be shared online." },
          { t: "Post it but do not tag him", score: 1, fb: "Better than tagging, but he still did not agree." } ] },
      { q: "A week later Sami asks you to take it down. What do you do?",
        options: [ { t: "Take it down and say thanks for telling you", score: 2, fb: "Yes. It respects him and keeps the friendship." },
          { t: "Keep it up, it already got likes", score: 0, fb: "Likes do not matter more than his feelings." } ] }
    ],
    why: "Good photographers earn trust. Asking, listening and removing photos when asked makes people willing to be photographed again." },
  stretch: { type: "spot", q: "Real twist: tap the line that is NOT a good photo habit.",
    lines: [ { t: "Ask before sharing a close-up of someone.", bad: false, fb: "A good habit." },
      { t: "Delete a photo when the person asks.", bad: false, fb: "Respectful." },
      { t: "In public you can post and tag anyone you like.", bad: true, fb: "Tagging pulls people into your post without asking. Always check." },
      { t: "Check the background for private details.", bad: false, fb: "Careful and smart." } ],
    why: "Photographers think about the people in a photo. Being in public does not take away someone's right to say no to being posted." },
  rescue: { hint: "The person in the photo gets a say. Which choice gives it to them?",
    play: { type: "pick", q: "What is the kindest first step before sharing a photo of a friend?",
      options: [ { t: "Ask if they are happy for it to be shared", ok: true, fb: "Yes. Simple and respectful." }, { t: "Post it and see if they mind", ok: false, fb: "That puts them on the spot." }, { t: "Edit their face to look funny", ok: false, fb: "That could embarrass them." } ],
      why: "Asking first keeps friendships and your reputation as a photographer." } },
  recall: { q: "What should you do if someone asks you to remove their photo?", options: ["Keep it up","Remove it","Crop their face and keep it up"], answer: 1, why: "It costs little and shows respect." },
  skill: "people", pro: "Event and news photographers ask for permission, explain how photos will be used and remove photos on request."
}
] };

window.TRY_LEARN["music"] = { v: 1, missions: [
{
  id: "m1", course: "Music Theory", title: "How long is a note?",
  hook: "Music is maths you can dance to. Every note lasts a set number of beats, and every bar adds up exactly.",
  predict: { q: "A whole note lasts 4 beats. How many beats does a half note last?", options: ["1","8","2"], answer: 2,
    reveal: "A half note is half of a whole note, so it lasts 2 beats." },
  ideas: [
    { t: "Beats are the pulse", d: "The beat is the steady pulse you tap your foot to. Notes last a certain number of beats." },
    { t: "Note values halve", d: "Each note is half the one before.", viz: {"kind":"bars","items":[{"t":"Whole","v":4},{"t":"Half","v":2},{"t":"Quarter","v":1}],"unit":"beats","hi":0} },
    { t: "A bar holds a fixed total", d: "In 4/4 time every bar adds up to 4 beats. The notes in the bar must fill exactly 4." }
  ],
  play: { type: "order", q: "Put these notes in order from the longest to the shortest.",
    items: ["Whole note (4 beats)", "Half note (2 beats)", "Quarter note (1 beat)", "Eighth note (half a beat)"],
    why: "Each note is half the length of the one before it: 4, 2, 1 and a half." },
  stretch: { type: "calc", q: "Real twist: a 4/4 bar holds 4 beats. It already has one half note and one quarter note. How many eighth notes fill the rest?",
    given: [ { k: "Beats in the bar", v: "4" }, { k: "Half note", v: "2 beats" }, { k: "Quarter note", v: "1 beat" }, { k: "Eighth note", v: "half a beat" } ], answer: 2, tol: 0, unit: "eighth notes",
    steps: [ "Used so far: 2 + 1 = 3 beats.", "Beats left: 4 - 3 = 1 beat.", "An eighth note is half a beat, so 1 beat holds 2 eighth notes." ],
    why: "The bar has 1 beat left, and 2 eighth notes make 1 beat." },
  rescue: { hint: "Whole 4, half 2, quarter 1, eighth one half.",
    play: { type: "match", q: "Match each note to its beats.",
      pairs: [ ["Whole note", "4 beats"], ["Half note", "2 beats"], ["Quarter note", "1 beat"], ["Eighth note", "Half a beat"] ],
      why: "Each note is half the one before: 4, 2, 1, one half." } },
  recall: { q: "How many beats does a quarter note last?", options: ["2","4","1"], answer: 2, why: "A quarter note gets one beat in 4/4 time." },
  skill: "numbers", pro: "Composers and arrangers count beats in every bar so that parts line up when the band plays."
},
{
  id: "m2", course: "Ear Training", title: "Why high sounds high",
  hook: "A tiny whistle squeaks. A giant drum booms. Your ear is measuring how fast something shakes.",
  predict: { q: "What makes a sound higher in pitch?", options: ["It vibrates slower","It vibrates faster"], answer: 1,
    reveal: "Faster vibrations make a higher pitch. Slower ones make a lower pitch." },
  ideas: [
    { t: "Pitch is vibration speed", d: "Frequency is how many times something vibrates each second, measured in hertz (Hz). More Hz means a higher pitch." },
    { t: "Short and thin is high", d: "Shorter, thinner or tighter strings and smaller pipes vibrate faster, so they sound higher." },
    { t: "An octave doubles it", d: "One octave up vibrates exactly twice as fast.", viz: {"kind":"bars","items":[{"t":"A","v":220},{"t":"Octave up","v":440}],"unit":"Hz","hi":1} }
  ],
  play: { type: "pick", q: "A guitar string is pressed down so its vibrating part is shorter. What happens to the pitch?",
    options: [
      { t: "It gets higher", ok: true, fb: "Yes. A shorter string vibrates faster." },
      { t: "It gets lower", ok: false, fb: "It is the other way. Longer strings sound lower." },
      { t: "It stays the same", ok: false, fb: "Changing the length changes the pitch. That is how guitarists play different notes." }
    ], why: "A shorter vibrating string shakes faster, so the pitch goes up." },
  stretch: { type: "estimate", q: "Real twist: a note has a frequency of 220 Hz. Slide to the frequency of the same note one octave higher.",
    min: 100, max: 1000, step: 10, unit: "Hz", start: 300, answer: [440, 440],
    why: "An octave up doubles the frequency, so 220 x 2 = 440 Hz." },
  rescue: { hint: "Small, short and thin sound high. Big, long and thick sound low.",
    play: { type: "sort", q: "Sort each instrument or part: higher or lower pitch?", bins: ["Higher pitch", "Lower pitch"],
      cards: [ { t: "Short, thin guitar string", bin: 0 }, { t: "Long, thick bass string", bin: 1 }, { t: "Small whistle", bin: 0 }, { t: "Tuba", bin: 1 }, { t: "Piccolo", bin: 0 }, { t: "Large drum", bin: 1 } ],
      why: "Smaller and shorter things vibrate faster and sound higher. Bigger, longer ones are lower." } },
  recall: { q: "What does one octave higher do to the frequency?", options: ["Doubles it","Halves it","Adds 10 Hz"], answer: 0, why: "An octave is a doubling in frequency." },
  skill: "noticing", pro: "Sound engineers and tuners use frequency numbers to tune instruments and balance mixes."
},
{
  id: "m3", course: "Music Technology", title: "Balance the mix",
  hook: "The singer is in the song, but you cannot hear her. Which knob do you turn?",
  predict: { q: "The vocal is buried under the guitar. What is the best first fix?", options: ["Turn everything up as loud as it goes","Turn the guitar down a little"], answer: 1,
    reveal: "Lowering the guitar makes room for the voice. Turning everything up can cause distortion." },
  ideas: [
    { t: "Tracks and layers", d: "Each instrument is recorded on its own track, so you can change its volume and sound without touching the others." },
    { t: "Keep out of the red", d: "Digital meters show the level. If it goes past the top, the sound clips and distorts." },
    { t: "Balance beats loudness", d: "A good mix gives each part its own space. Make the main part clear, and tuck the others around it." }
  ],
  play: { type: "scene", q: "In the studio, tap the best fix for a buried vocal.",
    spots: [ { label: "Guitar fader, turned down", ok: true, fb: "Yes. It opens space for the voice." },
      { label: "Master fader at maximum", ok: false, fb: "Everything gets louder, including the problem, and it can clip." },
      { label: "Mute button on the voice", ok: false, fb: "That removes the very thing you want to hear." } ],
    why: "Mixing is about balance. Turn the loud part down instead of making everything louder." },
  stretch: { type: "spot", q: "Real twist: a student wrote a recording plan. Tap the line that will cause trouble.",
    lines: [ { t: "Record the voice and guitar on separate tracks.", bad: false, fb: "Smart. You can balance them later." },
      { t: "Push the level so the meter sits in the red the whole time.", bad: true, fb: "Red means clipping. The sound distorts and cannot be fixed afterwards." },
      { t: "Listen on headphones to check for noise.", bad: false, fb: "A good habit." },
      { t: "Leave a quiet gap before starting each take.", bad: false, fb: "Helpful. It gives clean room to edit." } ],
    why: "Level the loudest part just below the top of the meter. Clipping cannot be undone." },
  rescue: { hint: "Each instrument on its own track lets you change it alone.",
    play: { type: "fill", q: "Complete the idea.", text: "Each instrument gets its own ___ so you can change its ___.",
      blanks: [ { answer: "track", options: ["track", "cable", "chair"] }, { answer: "volume", options: ["volume", "age", "colour"] } ],
      why: "Separate tracks let you balance, fix and add effects to each part alone." } },
  recall: { q: "What does a red meter usually mean?", options: ["The song is perfect","The sound is clipping","The microphone is off"], answer: 1, why: "Clipping distorts the sound." },
  skill: "making", pro: "Producers spend hours on balance: small volume moves decide whether a song feels clear or muddy."
},
{
  id: "m4", course: "Music Business and Ethics", title: "Who gets the credit?",
  hook: "Your band's song is going online. One person wrote the tune, one the words, one the beat. How do you share the credit?",
  predict: { q: "What should a band agree before sharing a song?", options: ["Nothing, sort it out later","Who did what and how it is credited"], answer: 1,
    reveal: "Agreeing early avoids arguments. Fair credit keeps a band together." },
  ideas: [
    { t: "Name every contribution", d: "Writing, performing, recording and mixing all count. List who did what." },
    { t: "Agree before you share", d: "It is easier to be fair when nobody is yet famous. Write it down and everybody signs off." },
    { t: "Small help still counts", d: "A friend who suggested a rhythm should get a thank-you or a credit, in line with what everyone agrees." }
  ],
  play: { type: "decide", q: "A fictional case: Zain wrote the melody, Layla the lyrics and you made the beat.",
    steps: [
      { q: "The song will go online tomorrow. How do you credit it?",
        options: [ { t: "List all three of you with your roles, agreed by everyone", score: 2, fb: "Best. Clear, fair and agreed." },
          { t: "Put only your name because you uploaded it", score: 0, fb: "Uploading is not writing. It hides what the others did." },
          { t: "Leave credits out so nobody argues", score: 1, fb: "It avoids the talk, but later disputes are worse." } ] },
      { q: "A friend, Omar, clapped a rhythm that you used in the intro. What do you do?",
        options: [ { t: "Tell him, thank him and credit him as agreed with the band", score: 2, fb: "Yes. His idea helped the song." },
          { t: "Say nothing, it was only a clap", score: 0, fb: "He might see it as unfair when he hears it online." } ] }
    ],
    why: "Musicians build trust by crediting honestly. People who feel respected want to work with you again." },
  stretch: { type: "multi", q: "Real twist: which habits help a band stay fair? Pick all that fit.",
    options: [ { t: "Write down who did what", ok: true }, { t: "Agree credits before sharing", ok: true }, { t: "Decide in a private chat without the others", ok: false },
      { t: "Credit helpers by name", ok: true }, { t: "Change the credits secretly later", ok: false } ],
    why: "Fairness comes from writing it down, agreeing together and being open. Secret changes break trust." },
  rescue: { hint: "Which choice includes everyone who helped?",
    play: { type: "pick", q: "Who should be credited on a song?",
      options: [ { t: "Everyone who made a real contribution", ok: true, fb: "Yes. Fair and honest." }, { t: "Only the person who uploaded it", ok: false, fb: "That ignores the work of others." }, { t: "Only the most popular member", ok: false, fb: "Popularity does not decide who did the work." } ],
      why: "Credits should match the actual work." } },
  recall: { q: "When should a band agree credits?", options: ["After it is famous","Never","Before sharing the song"], answer: 2, why: "Early agreement prevents arguments." },
  skill: "arguing", pro: "Music managers and labels draw up credit lists and agreements so every contributor is named correctly."
}
] };

window.TRY_LEARN["advertising"] = { v: 1, missions: [
{
  id: "m1", course: "Principles of Advertising", title: "From a glance to a yes",
  hook: "A good ad has seconds to turn a glance into an action. It follows four steps that never change.",
  predict: { q: "What must an ad win first?", options: ["A purchase","Attention","A prize"], answer: 1,
    reveal: "If nobody looks, nothing else works. Attention comes first.", viz: {"kind":"steps","items":["Attention","Interest","Desire","Action"]} },
  ideas: [
    { t: "Attention", d: "A big image, a surprise or a bold line makes people stop and look." },
    { t: "Interest and desire", d: "Give a reason to care, then show how it helps the person. Make them want it." },
    { t: "Action", d: "Tell them exactly what to do next and when. Without a next step, the ad fades away." }
  ],
  play: { type: "order", q: "A fictional bake sale ad. Put the steps in the best order.",
    items: ["Attention: a big photo of a cake", "Interest: every sale buys library books", "Desire: soft, fresh and still warm", "Action: come Friday at 1 p.m."],
    why: "Attention, interest, desire, action. Each step leads to the next." },
  stretch: { type: "pick", q: "Real twist: which line is the best 'action' for the ad?",
    options: [
      { t: "Come to the school hall on Friday at 1 p.m.", ok: true, fb: "Yes. It says where and when." },
      { t: "Cakes are lovely", ok: false, fb: "A feeling, not a next step." },
      { t: "You might consider visiting at some point", ok: false, fb: "Too vague. People do nothing." }
    ], why: "A good action is specific: where, when and what to do." },
  rescue: { hint: "The four steps are attention, interest, desire, action.",
    play: { type: "fill", q: "Complete the steps.", text: "Attention, ___, desire, ___.",
      blanks: [ { answer: "interest", options: ["interest", "anger", "silence"] }, { answer: "action", options: ["action", "rest", "price"] } ],
      why: "Interest builds on attention. Action follows desire." } },
  recall: { q: "What does a good ad win first?", options: ["Attention","Action","Awards"], answer: 0, why: "People must look before they care." },
  skill: "planning", pro: "Creative teams check every ad against these four steps before it goes out."
},
{
  id: "m2", course: "Copywriting", title: "Features sell less than benefits",
  hook: "'Battery lasts 12 hours' is a fact. 'Watch films all day without a charger' makes you want it.",
  predict: { q: "Which sells better?", options: ["A list of its parts","What it does for you"], answer: 1,
    reveal: "People buy what helps them. A part list is only useful when it shows a benefit." },
  ideas: [
    { t: "A feature is what it has", d: "Size, material, battery, speed. Features are facts about the product." },
    { t: "A benefit is what you gain", d: "A benefit is the result for the person: saves time, feels good, keeps them safe." },
    { t: "Turn features into benefits", d: "Ask 'so what?' until a person would care.", viz: {"kind":"steps","items":["Feature","So what?","Benefit"]} }
  ],
  play: { type: "sort", q: "Sort each line: feature or benefit?", bins: ["Feature", "Benefit"],
    cards: [ { t: "Battery lasts 12 hours", bin: 0 }, { t: "Watch films all day without a charger", bin: 1 }, { t: "Waterproof to 5 metres", bin: 0 },
      { t: "Take it swimming without worry", bin: 1 }, { t: "Weighs 200 grams", bin: 0 }, { t: "Easy to carry all day", bin: 1 } ],
    why: "Features are facts about the product. Benefits show what changes for the customer." },
  stretch: { type: "pick", q: "Real twist: a backpack holds 30 litres and has padded straps. Which headline sells best?",
    options: [
      { t: "Carry everything for school, and keep your shoulders happy", ok: true, fb: "Yes. It turns both features into benefits." },
      { t: "30 litres, padded straps", ok: false, fb: "These are just features." },
      { t: "A backpack made of strong materials", ok: false, fb: "Vague, and still a feature." }
    ], why: "The best headlines say what the customer gains." },
  rescue: { hint: "Ask: so what does that give the customer?",
    play: { type: "match", q: "Match each feature to a benefit.",
      pairs: [ ["Padded straps", "Comfortable on long walks"], ["Reflective stripe", "Easier to see at night"], ["Many pockets", "Find things fast"], ["Bottle holder", "Drink without stopping"] ],
      why: "Each benefit is what the feature does for the person using it." } },
  recall: { q: "What is a benefit?", options: ["A fact about size","What the customer gains","The price"], answer: 1, why: "Benefits are the results for the person." },
  skill: "words", pro: "Copywriters rewrite product lists into benefit lines for packaging, posters and websites."
},
{
  id: "m3", course: "Media Planning", title: "Make the budget work",
  hook: "You have 120 to spend on ads. Which ad gives the most clicks for each coin? A little division finds out.",
  predict: { q: "Ad A cost 100 for 200 clicks. Ad B cost 100 for 400 clicks. Which is cheaper per click?", options: ["Ad A","Ad B"], answer: 1,
    reveal: "Ad B is twice as efficient.", viz: {"kind":"bars","items":[{"t":"Ad A","v":0.5},{"t":"Ad B","v":0.25}],"unit":"per click","hi":1} },
  ideas: [
    { t: "Cost per click", d: "A lower number means you pay less for each visitor.", viz: {"kind":"steps","items":["Money spent","Divide by clicks","Cost per click"]} },
    { t: "Cost per thousand", d: "To compare reach, advertisers use cost per 1,000 people reached. It lets you compare big and small audiences." },
    { t: "Test small, then scale", d: "Try two ads on a small budget. Spend the rest on whichever costs less per result." }
  ],
  play: { type: "calc", q: "A fictional ad cost 120 and got 300 clicks. What was the cost per click?",
    given: [ { k: "Money spent", v: "120" }, { k: "Clicks", v: "300" } ], answer: 0.4, tol: 0.01, unit: "per click",
    steps: [ "Cost per click = money spent / clicks.", "120 / 300 = 0.4.", "Each click cost 0.40." ],
    why: "120 divided by 300 is 0.4, so each click cost 0.40." },
  stretch: { type: "estimate", q: "Real twist: you spent 50 to reach 25,000 people. Slide to the cost per 1,000 people reached.",
    min: 0, max: 20, step: 1, unit: "per 1,000", start: 8, answer: [2, 2],
    why: "25,000 people is 25 thousands. 50 / 25 = 2, so each thousand people cost 2." },
  rescue: { hint: "Cost per click = money spent divided by clicks.",
    play: { type: "fill", q: "Complete the formula.", text: "Cost per click = ___ divided by ___.",
      blanks: [ { answer: "money spent", options: ["money spent", "clicks", "days"] }, { answer: "clicks", options: ["clicks", "days", "colours"] } ],
      why: "Cost per click divides the money spent by the number of clicks." } },
  recall: { q: "A lower cost per click means:", options: ["The ad is bad","The ad was seen less","You pay less for each visitor"], answer: 2, why: "Lower is better value." },
  skill: "numbers", pro: "Media planners compare cost per click across ads every week and move budget toward what works."
},
{
  id: "m4", course: "Advertising Ethics", title: "Is the ad honest?",
  hook: "An ad says the juice makes kids grow taller overnight. Could it be true? Who checks?",
  predict: { q: "Should an ad claim something the maker cannot prove?", options: ["Yes, if it sounds good","No"], answer: 1,
    reveal: "Honest ads only claim what the maker can back up." },
  ideas: [
    { t: "Claims need proof", d: "If an ad says '8 out of 10', the advertiser should have the survey that shows it." },
    { t: "Do not mislead", d: "A true sentence can still mislead, for example 'Only 3 left!' when the shop has hundreds." },
    { t: "Care with young people", d: "Ads aimed at young people should be extra careful. Never pressure them or make false promises." }
  ],
  play: { type: "spot", q: "Tap the claim in this fictional juice ad that is misleading.",
    lines: [ { t: "Made from real orange juice.", bad: false, fb: "Fine if it is true." },
      { t: "Drink this and you will grow taller overnight!", bad: true, fb: "Impossible to prove, and it promises something that cannot happen." },
      { t: "Sold in 250 ml bottles.", bad: false, fb: "A simple fact." },
      { t: "8 of 10 students surveyed liked the taste.", bad: false, fb: "Fine, if the survey is real." } ],
    why: "Ad claims must be true and checkable. A promise of overnight growth cannot be backed up." },
  stretch: { type: "decide", q: "Real twist: you are the planner for a fictional snack brand with a very sugary snack.",
    steps: [
      { q: "The client wants the ad to say 'the healthy choice'. What do you do?",
        options: [ { t: "Say it is a tasty treat, and not call it healthy", score: 2, fb: "Honest and still attractive." },
          { t: "Say it is healthy because it has a bit of fruit flavour", score: 0, fb: "Fruit flavour does not make it healthy. That misleads people." },
          { t: "Say nothing about health and hide the sugar", score: 1, fb: "Not a lie, but hiding facts is poor practice." } ] },
      { q: "The ad is placed in a kids' video channel. Which line is more responsible?",
        options: [ { t: "A fun picture and the price, without pressuring anyone", score: 2, fb: "Clear and fair to a young audience." },
          { t: "Tell kids to beg their parents to buy it now", score: 0, fb: "Pressure is not fair to children." } ] }
    ],
    why: "Good advertisers sell with honesty. Trust makes people come back, and rules protect young audiences." },
  rescue: { hint: "Which thing in the room can the ad team prove?",
    play: { type: "scene", q: "In the ad studio, tap the claim the team can back up with proof.",
      spots: [ { label: "Survey: 8 of 10 liked it", ok: true, fb: "Yes. It is checkable if the survey exists." },
        { label: "Poster: Best in the world!", ok: false, fb: "Nobody can prove 'best in the world'." },
        { label: "Sticker: cures everything", ok: false, fb: "A false promise, and potentially dangerous." } ],
      why: "A claim with evidence behind it can stay in the ad." } },
  recall: { q: "What should a claim in an ad have?", options: ["Proof behind it","Big letters","A star"], answer: 0, why: "Honest advertising only claims what can be backed up." },
  skill: "arguing", pro: "Advertising teams keep proof files for every claim, so they can answer if someone questions an ad."
}
] };

window.TRY_LEARN["broadcast-media"] = { v: 1, missions: [
{
  id: "m1", course: "Media Writing", title: "Write for the ear",
  hook: "A reader can go back and re-read. A listener cannot. Radio writing has to land the first time.",
  predict: { q: "For radio, which sentence works better?", options: ["Long, with many side points","Short, with one idea"], answer: 1,
    reveal: "Listeners hear it once. Short sentences with one idea are easy to follow." },
  ideas: [
    { t: "One idea per sentence", d: "Keep sentences short. If you run out of breath reading it, it is too long." },
    { t: "Read it aloud", d: "Say the script out loud. Anything you trip over, a listener will not follow either." },
    { t: "Round the numbers", d: "Say 'nearly 5,000' instead of '4,862'. Round numbers are easier to hear and remember." }
  ],
  play: { type: "spot", q: "Tap the line in this fictional radio script that is hardest to follow by ear.",
    lines: [ { t: "Fire crews rescued a cat from a tree in Park Road today.", bad: false, fb: "Short and clear." },
      { t: "The cat, stuck since a bird landed near the wall where it climbed, was freed.", bad: true, fb: "Too many side ideas in one sentence. A listener will lose the thread." },
      { t: "Nobody was hurt.", bad: false, fb: "Very easy to hear." },
      { t: "The cat is back home.", bad: false, fb: "Short, simple and a good ending." } ],
    why: "Radio lines should have one idea each. A long sentence with side ideas is easy to read but hard to hear." },
  stretch: { type: "pick", q: "Real twist: you must say that 4,862 people came to a fair. Which version sounds best on air?",
    options: [
      { t: "Nearly 5,000 people came to the fair", ok: true, fb: "Yes. It is close and easy to hear." },
      { t: "Four thousand eight hundred and sixty-two people came", ok: false, fb: "Precise but hard to hear and remember." },
      { t: "A lot of people came, probably", ok: false, fb: "Too vague. A number helps." }
    ], why: "On air, round numbers are clearer. Listeners remember 'nearly 5,000' much better than 4,862." },
  rescue: { hint: "Short sentences, one idea each, read aloud.",
    play: { type: "fill", q: "Complete the radio rule.", text: "Write short sentences with one ___ each, and read them ___.",
      blanks: [ { answer: "idea", options: ["idea", "joke", "number"] }, { answer: "aloud", options: ["aloud", "twice silently", "backwards"] } ],
      why: "One idea per sentence and a read-aloud check keep radio clear." } },
  recall: { q: "Why round numbers in a radio script?", options: ["Rounding is always more exact","They are easier to hear and remember","The microphone cannot say digits"], answer: 1, why: "Listeners only hear it once." },
  skill: "words", pro: "Radio and podcast writers read every script aloud and shorten the lines they trip over."
},
{
  id: "m2", course: "Audio Production", title: "Catch the voice",
  hook: "The guest sounds thin, far away and hissy. The words are great, but nobody wants to listen. What would you fix?",
  predict: { q: "A voice sounds far away and thin. What is the first thing to check?", options: ["The colour of the mic","How close the mic is to the mouth"], answer: 1,
    reveal: "Distance changes the sound a lot. Closer usually means a fuller, clearer voice." },
  ideas: [
    { t: "Mic position", d: "Place the mic about a hand-width from the mouth, a little to the side, so breaths do not pop." },
    { t: "Set the level while they talk", d: "Ask the guest to speak normally and set the level so it peaks safely below the top." },
    { t: "Listen for noise", d: "Turn off the noise, then record a short test before the real thing.", viz: {"kind":"steps","items":["Switch off fans","Record a test","Record for real"]} }
  ],
  play: { type: "scene", q: "In the studio, a guest sounds thin and hissy. Tap the best first fix.",
    spots: [ { label: "Move the mic closer", ok: true, fb: "Yes. A closer mic gives a stronger voice and less room noise." },
      { label: "Fan next to the mic", ok: false, fb: "A fan adds noise, which makes the hiss worse." },
      { label: "Master volume at maximum", ok: false, fb: "Making it louder raises the noise too." } ],
    why: "Fix the source first: a closer mic gives a stronger signal and less room noise." },
  stretch: { type: "order", q: "Real twist: put the setup of a recording in the right order.",
    items: ["Place the mic a hand-width from the mouth", "Set the level while the guest talks", "Record a short test", "Listen back and check for noise", "Start the real interview"],
    why: "Place, set, test, check and then record. A one-minute test saves you from a ruined interview." },
  rescue: { hint: "Where does the sound come from? Start there.",
    play: { type: "pick", q: "What should you do before the real interview starts?",
      options: [ { t: "Record a short test and listen back", ok: true, fb: "Yes. It catches problems early." }, { t: "Hope it sounds good", ok: false, fb: "Hope does not fix hiss." }, { t: "Skip the check to save time", ok: false, fb: "It might cost you the whole interview." } ],
      why: "A test recording is the cheapest insurance in audio." } },
  recall: { q: "What do you check before the real recording?", options: ["The mic's price","The tea","A short test"], answer: 2, why: "A test shows noise problems while you can still fix them." },
  skill: "making", pro: "Radio and podcast producers record a test with every guest before starting the real take."
},
{
  id: "m3", course: "Broadcast Production", title: "Time the show",
  hook: "A live show has 30 minutes exactly. Not 29, not 31. The clock is the boss, and you are doing the maths.",
  predict: { q: "A 30-minute show has 19 minutes planned. How many minutes are left to fill?", options: ["19","11","49"], answer: 1,
    reveal: "30 minus 19 is 11.", viz: {"kind":"bars","items":[{"t":"Show","v":30},{"t":"Planned","v":19},{"t":"Left to fill","v":11}],"unit":"min","hi":2} },
  ideas: [
    { t: "Build a run-down", d: "A run-down is a list of every item and how long it lasts. Add them up and compare to the show length." },
    { t: "Speech takes time too", d: "Clear speech is about 150 words a minute. A 450-word script takes about 3 minutes." },
    { t: "Leave a little slack", d: "Plan a little less than the full time. Live shows often run over, and slack lets you finish on time." }
  ],
  play: { type: "calc", q: "A 30-minute show has an intro of 2 minutes, three songs of 4 minutes each and 5 minutes of news. How many minutes are left?",
    given: [ { k: "Show length", v: "30 minutes" }, { k: "Intro", v: "2 minutes" }, { k: "Songs", v: "3 x 4 minutes" }, { k: "News", v: "5 minutes" } ], answer: 11, tol: 0, unit: "minutes",
    steps: [ "Songs: 3 x 4 = 12 minutes.", "Planned: 2 + 12 + 5 = 19 minutes.", "Left: 30 - 19 = 11 minutes." ],
    why: "The planned items add up to 19 minutes, so 30 - 19 leaves 11 minutes." },
  stretch: { type: "estimate", q: "Real twist: you read a 450-word script at 150 words a minute. Slide to how many seconds it takes.",
    min: 0, max: 400, step: 10, unit: "seconds", start: 300, answer: [180, 180],
    why: "450 / 150 = 3 minutes. 3 minutes is 180 seconds." },
  rescue: { hint: "150 words take one minute. Double the words, double the time.",
    play: { type: "match", q: "Match each script length to its reading time at 150 words a minute.",
      pairs: [ ["75 words", "30 seconds"], ["150 words", "1 minute"], ["300 words", "2 minutes"], ["450 words", "3 minutes"] ],
      why: "150 words take a minute. Half that takes 30 seconds. 300 takes 2 minutes and 450 takes 3." } },
  recall: { q: "About how many words a minute is clear speech?", options: ["About 150","About 15","About 1,500"], answer: 0, why: "Around 150 words a minute is a comfortable pace." },
  skill: "numbers", pro: "Show producers keep a run-down with timings and tell the presenter how many seconds remain."
},
{
  id: "m4", course: "Broadcast Ethics", title: "Live means no second take",
  hook: "A caller on your live show says a named shop owner steals. The microphone is open. What now?",
  predict: { q: "A live caller accuses a named person of a crime. What should the host do?", options: ["Ask for more details about the accusation","Stop it and not repeat the claim"], answer: 1,
    reveal: "Repeating an unproven claim about a named person is unfair and risky. Stop it quickly and move on." },
  ideas: [
    { t: "Live has no undo", d: "Once it is on air, it is out. So the team prepares rules and tools before the show." },
    { t: "Check before you air", d: "Claims about named people, health or safety need checking first, or they stay off the air." },
    { t: "Correct on air", d: "If something wrong goes out, say so clearly and early. Do not hide it." }
  ],
  play: { type: "decide", q: "A fictional case: you host a live phone-in show for teens.",
    steps: [
      { q: "A caller starts saying a named shop owner steals from customers. What do you do?",
        options: [ { t: "Politely stop the caller and say we cannot air unproven claims", score: 2, fb: "Best. It protects the person and keeps the show fair." },
          { t: "Let them finish, it makes good radio", score: 0, fb: "Entertainment does not justify an unproven accusation." },
          { t: "Ask the caller for proof live on air", score: 1, fb: "Not terrible, but it keeps the claim on air longer." } ] },
      { q: "After the call, a listener texts that the shop owner is innocent. What do you do?",
        options: [ { t: "Say on air that the claim was not checked and should not have been aired", score: 2, fb: "Honest and quick. It repairs the harm." },
          { t: "Say nothing and hope it is forgotten", score: 0, fb: "Listeners still heard it, and the owner is still harmed." } ] }
    ],
    why: "Broadcasters balance freedom with responsibility. Quick, honest corrections protect people and the trust listeners give you." },
  stretch: { type: "sort", q: "Real twist: sort each call as OK to air, or check first.", bins: ["OK to air", "Check first"],
    cards: [ { t: "A birthday shout-out using a first name", bin: 0 }, { t: "A caller says a named shop owner steals", bin: 1 }, { t: "A caller says they love the new playground", bin: 0 },
      { t: "A caller claims a medicine cures an illness", bin: 1 }, { t: "The weather from the official forecast", bin: 0 }, { t: "An unconfirmed rumour that school closes tomorrow", bin: 1 } ],
    why: "Opinions, greetings and official facts are fine. Accusations, health claims and rumours need checking before they go out." },
  rescue: { hint: "Live shows use a short delay so someone can stop a harmful clip before it airs.",
    play: { type: "scene", q: "In the control room, tap the tool that stops harmful words from airing live.",
      spots: [ { label: "Delay and dump button", ok: true, fb: "Yes. A short delay lets the producer remove harmful words before they air." },
        { label: "Jingle button", ok: false, fb: "A jingle will not hide the claim." },
        { label: "Presenter's volume up", ok: false, fb: "Louder makes it worse." } ],
      why: "A short broadcast delay gives the team a few seconds to stop harmful content." } },
  recall: { q: "What should you do with an unchecked accusation on a live show?", options: ["Air it first and check later","Not air it","Ask others to repeat it"], answer: 1, why: "Unproven claims about named people stay off the air." },
  skill: "arguing", pro: "Live producers run delay systems and decide in seconds whether something can go out."
}
] };

window.TRY_LEARN["creative-writing"] = { v: 1, missions: [
{
  id: "m1", course: "Story Basics", title: "Show, do not tell",
  hook: "'Maya was nervous.' Okay. But what if the reader could feel her hands shake instead?",
  predict: { q: "Which line pulls you in more?", options: ["She was nervous","Her hands shook as she tied her shoe twice"], answer: 1,
    reveal: "Details we can see and hear let the reader work it out. That feels more real than being told." },
  ideas: [
    { t: "Telling names the feeling", d: "'He was angry' tells us the label. It is quick but gives nothing to picture." },
    { t: "Showing gives evidence", d: "A slammed door, shaking hands or a clenched jaw let the reader decide for themselves." },
    { t: "Use both", d: "Showing is powerful for key moments. Telling is useful to move quickly through less important parts." }
  ],
  play: { type: "sort", q: "Sort each line: telling or showing?", bins: ["Telling", "Showing"],
    cards: [ { t: "Maya was nervous", bin: 0 }, { t: "Maya's hands shook as she tied her shoe twice", bin: 1 }, { t: "He was angry", bin: 0 },
      { t: "He slammed the door so hard a picture fell", bin: 1 }, { t: "The room was scary", bin: 0 }, { t: "The curtain stirred, though every window was shut", bin: 1 } ],
    why: "Telling names a feeling. Showing gives a detail we can see or hear and lets the reader feel it." },
  stretch: { type: "pick", q: "Real twist: rewrite 'Sam was tired' so it shows. Which version works best?",
    options: [
      { t: "Sam's eyelids drooped, and his pen slid off the desk", ok: true, fb: "Yes. Two clear pictures prove he is tired." },
      { t: "Sam felt very, very tired indeed", ok: false, fb: "Still telling, just louder." },
      { t: "Sam was extremely exhausted", ok: false, fb: "A stronger label, but still a label." }
    ], why: "Showing picks details we can picture. Adding more adjectives only makes the label bigger." },
  rescue: { hint: "Showing gives a detail you could see or hear.",
    play: { type: "fill", q: "Complete the rule.", text: "Telling names the ___. Showing gives a ___ the reader can picture.",
      blanks: [ { answer: "feeling", options: ["feeling", "ending", "title"] }, { answer: "detail", options: ["detail", "label", "rule"] } ],
      why: "Details let readers feel the emotion without being told." } },
  recall: { q: "Which line is showing?", options: ["She was nervous","She felt bad","Her hands shook as she tied her shoe"], answer: 2, why: "A detail we can see beats a label." },
  skill: "words", pro: "Novelists and screenwriters turn feelings into actions and objects, because readers believe what they can picture."
},
{
  id: "m2", course: "Reading as a Writer", title: "Who is telling the story?",
  hook: "Same event, two tellers: 'I ran for the bus' feels very different from 'She ran for the bus.'",
  predict: { q: "In 'I opened the door', who is the narrator?", options: ["An outside observer","The person who opens the door"], answer: 1,
    reveal: "The word 'I' means a character is telling their own story. That is first person." },
  ideas: [
    { t: "Point of view", d: "Point of view is who tells the story.", viz: {"kind":"steps","items":["First: I, we","Second: you","Third: he, she"]} },
    { t: "A narrator knows only so much", d: "A first-person narrator knows only what they see and think. They cannot read other minds." },
    { t: "Pick the view that fits", d: "First person feels close and personal. Third person can show more of the world." }
  ],
  play: { type: "match", q: "Match each sentence to its point of view.",
    pairs: [ ["I ran to the bus stop", "First person (I)"], ["You run to the bus stop", "Second person (you)"], ["He ran to the bus stop", "Third person (he or she)"], ["We ran to the bus stop", "First person (we)"] ],
    why: "The pronoun tells the point of view: I or we, you, or he and she." },
  stretch: { type: "spot", q: "Real twist: Sam tells this story in first person. Tap the line Sam could not know.",
    lines: [ { t: "I saw Mona wait by the gate.", bad: false, fb: "Sam saw this himself." },
      { t: "I felt my stomach drop when she looked at me.", bad: false, fb: "A narrator can share his own feelings." },
      { t: "Mona smiled, secretly planning to leave town for good.", bad: true, fb: "Sam cannot read Mona's secret thoughts. He could only guess." },
      { t: "I asked her what was wrong.", bad: false, fb: "A normal action for the narrator." } ],
    why: "A first-person narrator only knows what they see, hear and feel. Jumping into someone's secret thoughts breaks the view." },
  rescue: { hint: "'I' means first person.",
    play: { type: "pick", q: "Which pronoun is the clue for first person?",
      options: [ { t: "I", ok: true, fb: "Yes. The narrator is a character telling their own story." }, { t: "They", ok: false, fb: "That is third person." }, { t: "You", ok: false, fb: "That is second person." } ],
      why: "I and we are first person." } },
  recall: { q: "What does a first-person narrator know?", options: ["Only what they see and feel","Everyone's thoughts","The future"], answer: 0, why: "They are inside one person's head." },
  skill: "noticing", pro: "Authors choose the point of view for each story, because it controls what the reader can know."
},
{
  id: "m3", course: "Editing and Revising", title: "Cut the clutter",
  hook: "Your story is 250 words. The contest says 200. Which 50 words will you lose?",
  viz: {"kind":"bars","items":[{"t":"Draft","v":250},{"t":"Limit","v":200}],"unit":"words","hi":0},
  predict: { q: "When you cut a draft, which words go first?", options: ["The best sentences","Words that do no work"], answer: 1,
    reveal: "Cut words that repeat or add nothing. The story gets stronger when it is lean." },
  ideas: [
    { t: "Revise in rounds", d: "Do not try to fix everything at once.", viz: {"kind":"steps","items":["Draft","Read aloud","Mark","Cut"]} },
    { t: "Hunt for filler", d: "Words like very, really, just and in order to can usually go, and the sentence stays the same." },
    { t: "Percent cut", d: "To know how much to trim.", viz: {"kind":"steps","items":["Words over limit","Divide by yours","Times 100"]} }
  ],
  play: { type: "calc", q: "Your draft has 250 words and the limit is 200. What percent of the draft must you cut?",
    given: [ { k: "Draft", v: "250 words" }, { k: "Limit", v: "200 words" } ], answer: 20, tol: 0.5, unit: "percent",
    steps: [ "Words to cut: 250 - 200 = 50.", "Divide by the draft: 50 / 250 = 0.2.", "0.2 x 100 = 20 percent." ],
    why: "You must cut 50 of 250 words. 50 / 250 = 0.2, which is 20 percent." },
  stretch: { type: "spot", q: "Real twist: tap the line with the most clutter.",
    lines: [ { t: "The door creaked open.", bad: false, fb: "Short and sharp." },
      { t: "He walked very slowly and in a really slow manner.", bad: true, fb: "Slowly, very, really and slow all say the same thing. Keep one." },
      { t: "Rain tapped the glass.", bad: false, fb: "Lean and clear." },
      { t: "Nobody answered.", bad: false, fb: "Strong and simple." } ],
    why: "Repeated words add length without adding meaning. Editors keep the strongest one." },
  rescue: { hint: "Read aloud, mark weak words, cut, then read again.",
    play: { type: "order", q: "Put the revision steps in order.",
      items: ["Read your draft aloud", "Mark words that do no work", "Cut or replace them", "Read it again to check the flow"],
      why: "Reading aloud shows the weak spots. Then mark, cut and check again." } },
  recall: { q: "Which words should you cut first?", options: ["The title","Filler that adds nothing","The ending"], answer: 1, why: "Cutting filler keeps the meaning and shortens the text." },
  skill: "numbers", pro: "Editors trim manuscripts to fit page counts, cutting repeated words and weaker lines first."
},
{
  id: "m4", course: "Fiction Workshop", title: "Feedback that helps",
  hook: "A classmate reads out their story. It is not great yet. What do you say that helps, without crushing them?",
  predict: { q: "Which comment helps a writer most?", options: ["This is boring","I loved the opening, but the middle felt slow"], answer: 1,
    reveal: "Specific, kind feedback shows what works and what to fix. 'Boring' gives nothing to act on." },
  ideas: [
    { t: "Name what works", d: "Start with a real strength. It shows the writer what to keep." },
    { t: "Be specific about the problem", d: "Point to the moment and say how it felt. 'The middle felt slow' is more helpful than 'it is bad'." },
    { t: "Critique the writing, not the writer", d: "Talk about the story, never the person. The writer decides what to change." }
  ],
  play: { type: "decide", q: "A fictional case: Dana reads her story to the group.",
    steps: [
      { q: "You think the ending is rushed. What do you say?",
        options: [ { t: "I loved the dragon scene. The ending felt quick, could we see more of how she feels?", score: 2, fb: "Strength first, then a specific, kind suggestion." },
          { t: "The ending is bad", score: 0, fb: "It gives Dana nothing to work with." },
          { t: "Nothing, I do not want to upset her", score: 1, fb: "Kind but unhelpful. She cannot improve without honest notes." } ] },
      { q: "A classmate laughs and says 'This is the worst story ever.' What do you do?",
        options: [ { t: "Say we should talk about the story, not mock it, and offer a useful note", score: 2, fb: "You protect Dana and move the group to helpful feedback." },
          { t: "Laugh along so you fit in", score: 0, fb: "Making fun of someone's work hurts, and no one learns." } ] }
    ],
    why: "A good workshop is safe and honest. Specific notes help writers improve and keep them wanting to share." },
  stretch: { type: "multi", q: "Real twist: which habits make feedback useful? Pick all that fit.",
    options: [ { t: "Say what you liked first", ok: true }, { t: "Point to a specific moment", ok: true }, { t: "Rewrite their story your way", ok: false },
      { t: "Ask what they were trying to do", ok: true }, { t: "Judge the writer, not the story", ok: false } ],
    why: "Specific, kind notes and good questions help. Rewriting their story or judging the person does not." },
  rescue: { hint: "Which note names something real and gives the writer a next step?",
    play: { type: "scene", q: "In the workshop, tap the note that will help the writer most.",
      spots: [ { label: "Kind, specific note", ok: true, fb: "Yes. The writer knows what to keep and what to try." },
        { label: "Note: this is boring", ok: false, fb: "It gives nothing to act on." },
        { label: "Note: just write like me", ok: false, fb: "It ignores the writer's own voice." } ],
      why: "Helpful feedback is kind, specific and about the story." } },
  recall: { q: "What makes feedback useful?", options: ["It is as short as possible","It is only about mistakes","It is specific and kind"], answer: 2, why: "Specific notes show what to keep and what to change." },
  skill: "people", pro: "Published authors share drafts with editors and writing groups, and good notes can shape a whole book."
}
] };

window.TRY_LEARN["fine-arts"] = { v: 1, missions: [
{
  id: "m1", course: "Colour Theory", title: "The colour wheel",
  hook: "Artists use a wheel to decide which colours calm, which clash and which make each other pop.",
  predict: { q: "Which colour makes a blue door stand out most?", options: ["A different blue","Orange"], answer: 1,
    reveal: "Orange is opposite blue on the colour wheel, so the two make each other look stronger." },
  ideas: [
    { t: "Primary colours", d: "Red, yellow and blue are the primary colours in traditional paint mixing. You mix them to get others." },
    { t: "Opposites pop", d: "Colours opposite each other on the wheel, like blue and orange, make a strong contrast." },
    { t: "Warm and cool", d: "Reds, oranges and yellows feel warm. Blues, greens and purples feel cool." }
  ],
  play: { type: "match", q: "Match each colour term to its meaning.",
    pairs: [ ["Primary colours", "Red, yellow and blue"], ["Complementary colours", "Opposite on the colour wheel"], ["Warm colours", "Reds, oranges and yellows"], ["Cool colours", "Blues, greens and purples"] ],
    why: "These four terms are the base of colour planning in painting and design." },
  stretch: { type: "pick", q: "Real twist: you paint a blue boat and want it to pop against the background. Which wall colour works best?",
    options: [
      { t: "Warm orange", ok: true, fb: "Yes. Orange is opposite blue, so the boat stands out." },
      { t: "A slightly different blue", ok: false, fb: "Similar colours blend together, so the boat would fade." },
      { t: "Grey-blue", ok: false, fb: "It sits close to blue and does not contrast." }
    ], why: "Opposite colours create the strongest contrast, which is how artists make a subject stand out." },
  rescue: { hint: "Opposites on the colour wheel make each other pop.",
    play: { type: "fill", q: "Complete the rule.", text: "Blue and ___ are opposites, so they make each other ___.",
      blanks: [ { answer: "orange", options: ["orange", "green", "purple"] }, { answer: "stand out", options: ["stand out", "fade", "melt"] } ],
      why: "Complementary colours sit opposite on the wheel and boost each other's contrast." } },
  recall: { q: "Which colour is opposite blue?", options: ["Orange","Green","Purple"], answer: 0, why: "Blue and orange are complementary." },
  skill: "noticing", pro: "Painters, illustrators and designers choose colour schemes this way for posters, murals and packaging."
},
{
  id: "m2", course: "Drawing", title: "Make it bigger without breaking it",
  hook: "A tiny sketch becomes a wall-sized mural. If you get the scale wrong, everything looks stretched. How do artists do it?",
  predict: { q: "To enlarge a sketch to a wall, what must stay the same?", options: ["The paper size","The proportions between parts"], answer: 1,
    reveal: "Proportions are the sizes of parts compared to each other. Keep them, and the enlargement looks right." },
  ideas: [
    { t: "Scale is a ratio", d: "Every part grows by 20 times.", viz: {"kind":"bars","items":[{"t":"Sketch","v":1},{"t":"Wall","v":20}],"unit":"cm","hi":1} },
    { t: "Use a grid", d: "Copy square by square.", viz: {"kind":"steps","items":["Grid the sketch","Grid the wall","Copy squares"]} },
    { t: "See big shapes first", d: "Squint to see the big shapes before details. If they are right, the details can follow." }
  ],
  play: { type: "calc", q: "Your sketch is 30 cm wide. Each 1 cm becomes 20 cm on the wall. How wide is the mural in metres?",
    given: [ { k: "Sketch width", v: "30 cm" }, { k: "Scale", v: "1 cm becomes 20 cm" } ], answer: 6, tol: 0, unit: "metres",
    steps: [ "Multiply by the scale: 30 x 20 = 600 cm.", "100 cm make 1 metre.", "600 / 100 = 6 metres." ],
    why: "30 cm times 20 is 600 cm, which is 6 metres." },
  stretch: { type: "multi", q: "Real twist: which methods help you keep the proportions when you enlarge? Pick all that fit.",
    options: [ { t: "Draw a matching grid on the sketch and on the wall", ok: true }, { t: "Measure key points and use the same scale", ok: true }, { t: "Squint to see the big shapes first", ok: true },
      { t: "Start with the tiniest detail", ok: false }, { t: "Guess each part without checking", ok: false } ],
    why: "Grids, measurements and big-shape checks keep everything in proportion. Starting small or guessing lets mistakes pile up." },
  rescue: { hint: "Multiply the sketch size by the scale.",
    play: { type: "pick", q: "1 cm on the sketch equals 10 cm on the wall. How wide is a 5 cm shape on the wall?",
      options: [ { t: "50 cm", ok: true, fb: "Yes. 5 x 10 = 50 cm." }, { t: "15 cm", ok: false, fb: "That adds 5 + 10. You need to multiply." }, { t: "2 cm", ok: false, fb: "That divides 10 by 5. You need to multiply." } ],
      why: "Scale multiplies every length by the same number." } },
  recall: { q: "What is scale?", options: ["A kind of brush","A ratio that enlarges every part equally","A type of paint"], answer: 1, why: "The same multiplier keeps proportions correct." },
  skill: "numbers", pro: "Mural artists use grids and projectors to scale a sketch up to a wall without distortion."
},
{
  id: "m3", course: "Painting", title: "Where does the shadow fall?",
  hook: "A flat circle becomes a ball when you add light and shade. Get the shadow wrong, and the illusion breaks.",
  predict: { q: "A lamp shines on a ball from the left. Where does the ball's shadow fall?", options: ["To the left","To the right"], answer: 1,
    reveal: "Shadows fall away from the light source. A lamp on the left throws the shadow right." },
  ideas: [
    { t: "Pick one light source", d: "Decide where the light comes from and keep it the same across the painting." },
    { t: "Light side, dark side", d: "The side facing the light is brightest. The side facing away is darkest." },
    { t: "Cast shadows", d: "The shadow on the ground falls away from the light and is darkest next to the object." }
  ],
  play: { type: "scene", q: "A lamp is on the left of a ball on a table. Tap where the cast shadow goes.",
    spots: [ { label: "Right of the ball", ok: true, fb: "Yes. Shadows fall away from the light." },
      { label: "Left of the ball", ok: false, fb: "That would put the shadow toward the lamp." },
      { label: "Above the ball", ok: false, fb: "A shadow on a table lies on the table, not above." } ],
    why: "Cast shadows fall on the side opposite the light." },
  stretch: { type: "spot", q: "Real twist: a student planned a still life lit from the left window. Tap the mistake.",
    lines: [ { t: "The left side of each object is lighter.", bad: false, fb: "Correct, it faces the light." },
      { t: "The darkest part is on the side away from the window.", bad: false, fb: "Correct." },
      { t: "The vase casts its shadow to the left, toward the window.", bad: true, fb: "Shadows fall away from the light, so it should fall right." },
      { t: "All objects use the same light direction.", bad: false, fb: "Good, that keeps it believable." } ],
    why: "Consistent light makes a painting believable. A shadow toward the light breaks it." },
  rescue: { hint: "The side facing away from the light is the darkest.",
    play: { type: "pick", q: "A ball is lit from the left. Where is the darkest part of the ball?",
      options: [ { t: "On the right side", ok: true, fb: "Yes. It faces away from the light." }, { t: "On the left side", ok: false, fb: "That is the brightest side." }, { t: "Evenly all around", ok: false, fb: "A lit ball has a light and a dark side." } ],
      why: "The side turned away from the light is the darkest." } },
  recall: { q: "Where does a shadow fall?", options: ["Toward the light","Straight up","Away from the light"], answer: 2, why: "Light travels in straight lines and is blocked by the object." },
  skill: "noticing", pro: "Painters and illustrators check the light direction on every object so scenes look real."
},
{
  id: "m4", course: "Critique and Contemporary Art", title: "Inspired, not copied",
  hook: "You love a traditional pattern from another culture and want it on your mural. How do you use it with respect?",
  predict: { q: "Using a pattern from another culture, what is the respectful move?", options: ["Use it for the look only","Learn what it means and credit it"], answer: 1,
    reveal: "Patterns often carry meaning for a community. Learning and crediting shows respect.", viz: {"kind":"steps","items":["Learn","Credit","Make it yours"]} },
  ideas: [
    { t: "Learn before you borrow", d: "Find out where a pattern comes from and what it means to the people who made it." },
    { t: "Credit and invite", d: "Name your sources, and where you can, ask people from that tradition to look at your work." },
    { t: "Make it yours", d: "Be inspired, then add your own ideas. Copying line for line is not creating." }
  ],
  play: { type: "decide", q: "A fictional case: Rania wants a traditional woven pattern on her mural.",
    steps: [
      { q: "She does not know what the pattern means. What does she do first?",
        options: [ { t: "Research its meaning and where it comes from", score: 2, fb: "Best. Understanding the pattern prevents mistakes." },
          { t: "Use it anyway, it just looks nice", score: 0, fb: "It may have a meaning she is missing." },
          { t: "Change it a bit so nobody recognises it", score: 1, fb: "That hides the source, which is not honest." } ] },
      { q: "A classmate whose family tradition it comes from says one part has a special meaning there. What does she do?",
        options: [ { t: "Thank them, listen and adjust the design", score: 2, fb: "Listening is respectful and the result is better." },
          { t: "Say it is just a design and keep it", score: 0, fb: "She ignores the people the pattern belongs to." } ] }
    ],
    why: "Artists are inspired by everything, but good ones learn, credit and listen. Respect also makes the art richer." },
  stretch: { type: "multi", q: "Real twist: which habits help you use inspiration respectfully? Pick all that fit.",
    options: [ { t: "Research where it comes from", ok: true }, { t: "Credit your sources", ok: true }, { t: "Ask people from that tradition for feedback", ok: true },
      { t: "Copy it exactly and call it yours", ok: false }, { t: "Hide where you found it", ok: false } ],
    why: "Research, credit and feedback all show respect. Copying and hiding the source do not." },
  rescue: { hint: "What makes it honest?",
    play: { type: "pick", q: "What should you do when a design is inspired by someone else's work?",
      options: [ { t: "Credit them", ok: true, fb: "Yes. It is honest and kind." }, { t: "Hide where it came from", ok: false, fb: "That is not honest." }, { t: "Claim it as your own invention", ok: false, fb: "That is unfair to the original artist." } ],
      why: "Crediting inspiration keeps art honest." } },
  recall: { q: "What should you do before using a traditional pattern?", options: ["Learn what it means","Change the colours only","Ignore its origin"], answer: 0, why: "Understanding comes first." },
  skill: "arguing", pro: "Public artists and designers consult communities before using their symbols and patterns."
}
] };
